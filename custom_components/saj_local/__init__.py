import asyncio
import logging
from dataclasses import dataclass
from typing import TYPE_CHECKING, Any

from homeassistant.const import CONF_HOST, CONF_PORT, EVENT_HOMEASSISTANT_STOP
from homeassistant.exceptions import ConfigEntryError, ConfigEntryNotReady
from homeassistant.helpers import config_validation as cv

from .battery import battery_store
from .const import (
    CONF_ALLOW_CONTROL,
    CONF_MODEL,
    CONF_SCAN_INTERVAL,
    CONF_UNIT_ID,
    DEFAULT_PORT,
    DEFAULT_SCAN_INTERVAL,
    DEFAULT_UNIT_ID,
    DOMAIN,
    PLATFORMS,
    REQUEST_TIMEOUT,
    SUBENTRY_POLLING_GROUP,
    ControlReason,
    endpoint_guard,
)
from .controls import apply_control_set, start_control_listener
from .coordinator import Installation, SajCoordinator, power_control_store
from .equipment import (
    EquipmentReport,
    PackReport,
    settle_equipment,
)
from .errors import HANDLED_ERRORS, translate_error
from .frontend import async_register_frontend
from .issues import (
    check_unreachable,
    clear_model_issues,
    model_finding,
    raise_identity_issue,
    raise_model_issue,
    remove_issues,
    sync_locked_control,
)
from .label import entry_label, entry_logger
from .phases import remove_phase_entities
from .saj.client import (
    ClientEnvironment,
    ConnectionReason,
    ModbusError,
    ModbusTcpClient,
)
from .saj.control import Control, ControlEnvironment
from .saj.device import Device, identify, read_identity_block

if TYPE_CHECKING:
    from collections.abc import Callable, Coroutine

    from homeassistant.config_entries import ConfigEntry
    from homeassistant.core import Event, HomeAssistant
    from homeassistant.helpers.typing import ConfigType

    from .saj.models import Equipment

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


@dataclass
class SajRuntimeData:
    client: ModbusTcpClient
    device: Device
    coordinator: SajCoordinator
    equipment: dict[Equipment, EquipmentReport]
    packs: PackReport


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    del config
    await async_register_frontend(hass=hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    model_selection = entry.data[CONF_MODEL]
    guard = endpoint_guard(
        hass=hass,
        host=entry.data[CONF_HOST],
        port=entry.data.get(CONF_PORT, DEFAULT_PORT),
    )
    check_unreachable(hass=hass, entry=entry, guard=guard, now=hass.loop.time())
    if guard.retry_in(now=hass.loop.time()) > 0:
        raise ConfigEntryNotReady(
            translation_domain=DOMAIN, translation_key="backing_off"
        )
    label = entry_label(entry=entry)
    client = ModbusTcpClient(
        host=entry.data[CONF_HOST],
        port=entry.data.get(CONF_PORT, DEFAULT_PORT),
        unit_id=entry.data.get(CONF_UNIT_ID, DEFAULT_UNIT_ID),
        timeout=REQUEST_TIMEOUT,
        environment=ClientEnvironment(label=label, budget=guard.budget),
    )
    try:
        device = await identify(client=client, selection=model_selection)
        entry_logger(logger=_LOGGER, entry=entry).debug(
            "Identity read: %s", device.description
        )
        _validate_identity(hass=hass, entry=entry, device=device)
        device, equipment, packs = await settle_equipment(
            hass=hass, entry=entry, client=client, device=device
        )
        remove_phase_entities(hass=hass, entry=entry, device=device)
        await _read_identity_block(client=client, entry=entry)
        coordinator = SajCoordinator(
            hass=hass,
            installation=Installation(
                client=client,
                device=device,
                guard=guard,
                control=Control(
                    link=client,
                    device=device,
                    guard=guard,
                    enabled=entry.options.get(CONF_ALLOW_CONTROL, False),
                    environment=ControlEnvironment(clock=hass.loop.time, label=label),
                ),
            ),
            entry=entry,
        )
        await coordinator.async_load_stored_state()
        await coordinator.async_config_entry_first_refresh()
    except HANDLED_ERRORS as err:
        await client.close(reason=ConnectionReason.SETUP)
        finding = model_finding(error=err)
        if finding is not None:
            raise_model_issue(hass=hass, entry=entry, finding=finding)
        if isinstance(err, ModbusError):
            guard.failed(
                now=hass.loop.time(), base_delay=_shortest_interval(entry=entry)
            )
            check_unreachable(hass=hass, entry=entry, guard=guard, now=hass.loop.time())
        translation = translate_error(error=err)
        failure = (
            ConfigEntryNotReady if isinstance(err, ModbusError) else ConfigEntryError
        )
        raise failure(
            translation_domain=DOMAIN,
            translation_key=translation.key,
            translation_placeholders=translation.placeholders,
        ) from err
    except asyncio.CancelledError:
        await client.close(reason=ConnectionReason.SETUP)
        raise
    except Exception:
        await client.close(reason=ConnectionReason.SETUP)
        raise
    entry.runtime_data = SajRuntimeData(
        client=client,
        device=device,
        coordinator=coordinator,
        equipment=equipment,
        packs=packs,
    )
    try:
        await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
        await coordinator.async_follow_schedules()
    except asyncio.CancelledError:
        await coordinator.async_shutdown()
        await client.close(reason=ConnectionReason.UNLOAD)
        raise
    except Exception:
        await coordinator.async_shutdown()
        await client.close(reason=ConnectionReason.UNLOAD)
        raise
    _settle_control(hass=hass, entry=entry, coordinator=coordinator, device=device)
    _follow_home_assistant_stop(hass=hass, entry=entry, coordinator=coordinator)
    return True


async def _read_identity_block(*, client: ModbusTcpClient, entry: ConfigEntry) -> None:
    if not await read_identity_block(client=client):
        entry_logger(logger=_LOGGER, entry=entry).debug(
            "The identity block could not be read"
        )


def _settle_control(
    *,
    hass: HomeAssistant,
    entry: ConfigEntry,
    coordinator: SajCoordinator,
    device: Device,
) -> None:
    apply_control_set(
        hass=hass,
        entry=entry,
        fit=device.fit,
        allowed=coordinator.allow_control,
    )
    sync_locked_control(
        hass=hass,
        entry=entry,
        locked=coordinator.control_reason is ControlReason.MODEL_UNVERIFIED,
    )
    entry.async_on_unload(start_control_listener(hass=hass, entry=entry))
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        await entry.runtime_data.coordinator.async_release_power_control()
        await entry.runtime_data.coordinator.async_shutdown()
        await entry.runtime_data.client.close(reason=ConnectionReason.UNLOAD)
    return unloaded


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    remove_issues(hass=hass, entry=entry)
    await power_control_store(hass=hass, entry_id=entry.entry_id).async_remove()
    await battery_store(hass=hass, entry_id=entry.entry_id).async_remove()


def _follow_home_assistant_stop(
    *, hass: HomeAssistant, entry: ConfigEntry, coordinator: SajCoordinator
) -> None:
    for on_stop in (
        _release_power_control_on_stop(coordinator=coordinator),
        _save_battery_on_stop(coordinator=coordinator),
    ):
        entry.async_on_unload(
            hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, on_stop)
        )


def _release_power_control_on_stop(
    *, coordinator: SajCoordinator
) -> Callable[[Event], Coroutine[Any, Any, None]]:
    async def release(event: Event) -> None:
        del event
        await coordinator.async_release_power_control()

    return release


def _save_battery_on_stop(
    *, coordinator: SajCoordinator
) -> Callable[[Event], Coroutine[Any, Any, None]]:
    async def save(event: Event) -> None:
        del event
        await coordinator.async_save_battery()

    return save


async def _async_options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


def _shortest_interval(*, entry: ConfigEntry) -> int:
    return min(
        [
            entry.options.get(CONF_SCAN_INTERVAL, DEFAULT_SCAN_INTERVAL),
            *(
                subentry.data[CONF_SCAN_INTERVAL]
                for subentry in entry.subentries.values()
                if subentry.subentry_type == SUBENTRY_POLLING_GROUP
            ),
        ]
    )


def _validate_identity(
    *, hass: HomeAssistant, entry: ConfigEntry, device: Device
) -> None:
    if device.serial != entry.unique_id:
        raise_identity_issue(hass=hass, entry=entry, serial=device.serial)
        raise ConfigEntryError(
            translation_domain=DOMAIN, translation_key="identity_mismatch"
        )
    clear_model_issues(hass=hass, entry=entry)
