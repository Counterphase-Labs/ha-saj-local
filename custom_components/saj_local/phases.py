import logging
from typing import TYPE_CHECKING

from homeassistant.helpers import entity_registry as er

from .const import installation_entities
from .label import entry_logger
from .saj.catalogue import phase_absent_keys

if TYPE_CHECKING:
    from homeassistant.config_entries import ConfigEntry
    from homeassistant.core import HomeAssistant

    from .saj.device import Device

_LOGGER = logging.getLogger(__name__)


def remove_phase_entities(
    *, hass: HomeAssistant, entry: ConfigEntry, device: Device
) -> None:
    absent = phase_absent_keys(fit=device.fit)
    registry = er.async_get(hass)
    log = entry_logger(logger=_LOGGER, entry=entry)
    for key, registered in installation_entities(
        hass=hass, entry_id=entry.entry_id
    ).items():
        if key not in absent:
            continue
        try:
            registry.async_remove(registered.entity_id)
        except Exception:
            log.debug(
                "Entity %s of a phase this inverter does not have could not be removed",
                registered.entity_id,
                exc_info=True,
            )
