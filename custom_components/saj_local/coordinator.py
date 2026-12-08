import asyncio
import logging
import math
from contextlib import asynccontextmanager, suppress
from dataclasses import dataclass
from datetime import timedelta
from typing import TYPE_CHECKING, NoReturn

from homeassistant.core import callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import (
    async_call_later,
    async_track_entity_registry_updated_event,
    async_track_state_change_event,
    async_track_time_interval,
)
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import (
    DataUpdateCoordinator,
    UpdateFailed,
)

from .availability import EXPIRY_SLACK_SECONDS, Availability
from .battery import BatteryEstimates
from .const import (
    CONF_ALLOW_CONTROL,
    CONF_EMS_HEARTBEAT,
    CONF_MODEL,
    CONF_SCAN_INTERVAL,
    DEFAULT_SCAN_INTERVAL,
    DOMAIN,
    EMS_RELEASE_TIMEOUT,
    POWER_STORAGE_VERSION,
    SCHEDULE_ON,
    SCHEDULE_POWER_ATTRIBUTE,
    STORED_MODES,
    STORED_TARGETS,
    ControlReason,
    control_reason,
    enabled_entity_keys,
    enabled_power_keys,
    group_cadences,
    power_schedules,
)
from .errors import (
    WRITE_ERRORS,
    WriteError,
    WriteOutcome,
    has_safe_message,
    read_back_values,
    rejection_code,
    translate_error,
    write_outcome,
)
from .issues import (
    check_unreachable,
    clear_model_issues,
    clear_unreachable,
    model_finding,
    open_refusals,
    raise_model_issue,
    sync_refusals,
)
from .label import entry_label, entry_logger
from .saj.budget import BUDGET_PER_MINUTE
from .saj.catalogue import device_keys, device_registers, hidden_sources
from .saj.client import ConnectionReason, ModbusError, ModbusTcpClient
from .saj.definitions import Quantity
from .saj.ems import (
    DEFAULT_HEARTBEAT_INTERVAL,
    EmsOwnership,
    switch_changes,
    timeout_check,
    timeout_inspection,
)
from .saj.faults import FaultWatch
from .saj.health import ReadHealth, tracked_refusals
from .saj.models import PowerFunction, ems_rows
from .saj.poller import (
    CycleFailedError,
    CycleResult,
    IdentityChangedError,
    Poller,
    Services,
    Target,
    Tracking,
)
from .saj.power_control import (
    Action,
    ActionKind,
    Blocker,
    Situation,
    Wish,
    decide,
    power_controls,
    power_functions,
    require_none_running,
    require_target,
)
from .saj.schedule import Schedule, build_cadences
from .saj.telemetry import Telemetry

if TYPE_CHECKING:
    from collections.abc import (
        AsyncIterator,
        Awaitable,
        Callable,
        Collection,
        Mapping,
    )
    from datetime import datetime

    from homeassistant.config_entries import ConfigEntry
    from homeassistant.core import Event, EventStateChangedData, HomeAssistant
    from homeassistant.helpers.entity_registry import EventEntityRegistryUpdatedData

    from .const import PowerSchedule
    from .saj.codec import Range, Value
    from .saj.control import Control, Inspection, Write, WriteResult
    from .saj.device import Device
    from .saj.guard import EndpointGuard
    from .saj.models import PowerMethod
    from .saj.power_control import FunctionControl
    from .saj.schedule import Cadence

_LOGGER = logging.getLogger(__name__)
BLOCKER_MESSAGES: dict[Blocker | None, str] = {
    Blocker.NO_TARGET: "no power has been set and the schedule block has none",
    Blocker.ANOTHER_RUNNING: "another power control function is running",
    Blocker.UNUSABLE_POWER: "the schedule block's power is not a whole number in range",
}


@dataclass(frozen=True)
class LastWrite:
    key: str
    outcome: WriteOutcome
    exception_code: int | None


@dataclass
class WriteStatistics:
    acknowledged: int = 0
    rejected: int = 0
    unconfirmed: int = 0
    last: LastWrite | None = None
    beats_sent: int = 0
    beats_dropped: int = 0


def power_control_store(
    *, hass: HomeAssistant, entry_id: str
) -> Store[dict[str, dict[str, int]]]:
    return Store(hass, POWER_STORAGE_VERSION, f"{DOMAIN}.power_control.{entry_id}")


def wakeup_delay(*, target: float, now: float) -> timedelta:
    # Home Assistant schedules from the whole second of the moment it schedules,
    # so rounding the distance up from that second lands on or after the target.
    # A zero interval would mean no schedule at all, hence the one second floor.
    return timedelta(seconds=max(1, math.ceil(target - math.floor(now))))


@dataclass(frozen=True)
class Installation:
    client: ModbusTcpClient
    device: Device
    guard: EndpointGuard
    control: Control


def _scan_interval(*, entry: ConfigEntry) -> int:
    return entry.options.get(CONF_SCAN_INTERVAL, DEFAULT_SCAN_INTERVAL)


def _build_cadences(*, entry: ConfigEntry, device: Device) -> tuple[Cadence, ...]:
    return build_cadences(
        default_interval=_scan_interval(entry=entry),
        groups=group_cadences(entry=entry),
        supported=device_keys(fit=device.fit),
    )


class SajCoordinator(DataUpdateCoordinator[Telemetry]):
    _stop_expiry: Callable[[], None] | None = None

    def __init__(
        self,
        hass: HomeAssistant,
        installation: Installation,
        entry: ConfigEntry,
    ) -> None:
        label = entry_label(entry=entry)
        super().__init__(hass=hass, logger=_LOGGER, name=label)
        self._log = entry_logger(logger=_LOGGER, entry=entry)
        client = installation.client
        device = installation.device
        guard = installation.guard
        self.client = client
        self.device = device
        self.guard = guard
        self.control = installation.control
        self.heartbeat_interval: int = entry.options.get(
            CONF_EMS_HEARTBEAT, DEFAULT_HEARTBEAT_INTERVAL
        )
        self.ems = EmsOwnership()
        self.ems_rows = ems_rows(profile=device.profile)
        self.power_controls = power_controls(device=device)
        self.power_offered = power_functions(fit=device.fit)
        self.power_targets: dict[PowerFunction, int] = {}
        self.remembered_modes: dict[PowerFunction, int] = {}
        self.schedules: tuple[PowerSchedule, ...] = power_schedules(entry=entry)
        self.allow_control: bool = bool(entry.options.get(CONF_ALLOW_CONTROL, False))
        self.control_reason = control_reason(
            allow_control=self.allow_control, verified=device.detected
        )
        self.control_allowed: bool = self.control_reason is ControlReason.ALLOWED
        self.outstanding: dict[PowerFunction, str] = {}
        self._started: dict[PowerFunction, int | None] = {}
        self._stopping: set[PowerFunction] = set()
        self._closed = False
        self.schedule_entities: dict[PowerFunction, str] = {}
        self._schedule_trackers: list[Callable[[], None]] = []
        self._stop_retry: Callable[[], None] | None = None
        self._store = power_control_store(hass=hass, entry_id=entry.entry_id)
        self.writes = WriteStatistics()
        self.assumed: dict[str, Value] = {}
        self.changed_keys: frozenset[str] = frozenset()
        self._stop_heartbeat: Callable[[], None] | None = None
        self.model_selection = entry.data[CONF_MODEL]
        self.entry_id = entry.entry_id
        self._entry = entry
        self._faults = FaultWatch(fault_map=device.profile.faults)
        self._packs_on: frozenset[str] = frozenset()
        self.last_error: dict[str, int | str | None] | None = None
        self.last_read: frozenset[str] = frozenset()
        self.unavailable_keys: frozenset[str] = frozenset()
        self._initial_refresh = True
        cadences = _build_cadences(entry=entry, device=device)
        self.poller = Poller(
            target=Target(client=client, device=device, selection=self.model_selection),
            tracking=Tracking(
                schedule=Schedule(cadences=cadences, origin=hass.loop.time()),
                health=ReadHealth(),
                guard=guard,
            ),
            services=Services(clock=hass.loop.time, bound=asyncio.wait_for),
            enabled=self.enabled_keys,
            label=label,
        )
        self._values: dict[str, Value] = {}
        self.battery = BatteryEstimates(
            hass=hass, entry_id=entry.entry_id, device=device, log=self._log
        )
        self.availability = Availability(
            cadences=cadences,
            default_interval=_scan_interval(entry=entry),
            estimate_keys=self.battery.keys,
        )
        self._cycle_lock = asyncio.Lock()
        self._update_task: asyncio.Task[object] | None = None
        self._log_plan()

    def _log_plan(self) -> None:
        plans = self.poller.cadence_plans()
        for plan in plans:
            self._log.debug(
                "Cadence every %s s reads %s as %s%s",
                plan.interval,
                sorted(plan.keys),
                [f"{address:#06x}+{count}" for address, count in plan.ranges],
                " (default)" if plan.default else "",
            )
        load = self.poller.planned_load()
        if load > BUDGET_PER_MINUTE:
            self._log.warning(
                "Cadences plan %.1f requests per minute, above the budget of %.0f;"
                " they will run slower than configured",
                load,
                BUDGET_PER_MINUTE,
            )

    @asynccontextmanager
    async def async_validation_session(self) -> AsyncIterator[ModbusTcpClient]:
        try:
            async with self._cycle_lock:
                try:
                    with self.client.unremembered():
                        yield self.client
                finally:
                    await self.client.close(reason=ConnectionReason.VALIDATION)
        finally:
            self.hass.async_create_task(
                self.async_request_refresh(), name="SAJ refresh after validation"
            )

    async def _async_update_data(self) -> Telemetry:
        async with self._cycle_lock:
            self._update_task = asyncio.current_task()
            self.always_update = True
            try:
                enabled = self.enabled_keys
                try:
                    result = await self.poller.run(enabled=enabled)
                except CycleFailedError as failure:
                    return self._failed(failure=failure)
                telemetry = self._publish(result=result, enabled=enabled)
                await self._release_switched_off(fresh=result.values)
                await self.battery.async_save()
                return telemetry
            finally:
                self._update_task = None

    def _failed(self, *, failure: CycleFailedError) -> Telemetry:
        err = failure.cause
        now = self.hass.loop.time()
        self._record_error(err=err)
        finding = model_finding(error=err)
        if finding is not None:
            raise_model_issue(hass=self.hass, entry=self._entry, finding=finding)
        check_unreachable(hass=self.hass, entry=self._entry, guard=self.guard, now=now)
        self._schedule_wakeup(target=failure.next_wakeup)
        if finding is not None or not self.availability.has_good_poll:
            self._discard_values()
            _raise_update_failed(err)
        self.availability.failed(attempted=failure.attempted)
        self.last_read = frozenset()
        self.always_update = False
        if self._sync_expiry(now=now):
            self.data = Telemetry(values=dict(self._values))
            self.async_update_listeners()
        return self.data

    def _discard_values(self) -> None:
        self._values = {}
        self.last_read = frozenset()
        self.availability.reset()
        self._cancel_expiry()

    @property
    def expired_keys(self) -> frozenset[str]:
        return self.availability.expired

    @property
    def system_expired(self) -> bool:
        return self.availability.system_expired

    def _sync_expiry(self, *, now: float) -> bool:
        before = (self.expired_keys, self.system_expired)
        self.availability.evaluate(now=now)
        changed = before != (self.expired_keys, self.system_expired)
        self._values = {
            key: value
            for key, value in self._values.items()
            if key not in self.expired_keys
        }
        self._cancel_expiry()
        deadline = self.availability.next_expiry(now=now)
        if deadline is not None:
            self._stop_expiry = async_call_later(
                self.hass,
                deadline - now + EXPIRY_SLACK_SECONDS,
                self._expire_between_attempts,
            )
        return changed

    def _cancel_expiry(self) -> None:
        if self._stop_expiry is not None:
            self._stop_expiry()
            self._stop_expiry = None

    @callback
    def _expire_between_attempts(self, now: datetime) -> None:
        del now
        self._stop_expiry = None
        if self._sync_expiry(now=self.hass.loop.time()):
            self.data = Telemetry(values=dict(self._values))
            self.async_update_listeners()

    def _record_error(self, *, err: Exception) -> None:
        error = {
            "type": type(err).__name__,
            "reason": str(err)
            if isinstance(err, IdentityChangedError) or has_safe_message(error=err)
            else "Device read failed",
            "exception_code": err.exception_code
            if isinstance(err, ModbusError)
            else None,
        }
        if self.last_error != error:
            self._log.warning("Update failed (%s): %s", error["type"], error["reason"])
        self.last_error = error

    def _publish(self, *, result: CycleResult, enabled: Collection[str]) -> Telemetry:
        now = self.hass.loop.time()
        if self.last_error is not None:
            self._log.info("Connection restored for configured device")
        self.last_error = None
        self._initial_refresh = False
        self.availability.succeeded(now=now, read=result.read)
        merged = {**self._values, **result.values}
        estimated = self.battery.update(
            read=result.read, values=merged, enabled=enabled
        )
        merged.update(estimated)
        self._values = {
            key: value
            for key, value in merged.items()
            if key in enabled and key not in result.unavailable
        }
        self.last_read = result.read | estimated.keys()
        self.unavailable_keys = result.unavailable
        self._sync_expiry(now=now)
        self._sync_issues(result=result, enabled=enabled)
        self._log_faults()
        self._schedule_wakeup(target=result.next_wakeup)
        return Telemetry(values=dict(self._values))

    def _sync_issues(self, *, result: CycleResult, enabled: Collection[str]) -> None:
        clear_unreachable(hass=self.hass, entry=self._entry)
        clear_model_issues(hass=self.hass, entry=self._entry)
        tracked = open_refusals(hass=self.hass, entry=self._entry)
        hidden = {
            register.key
            for register in device_registers(fit=self.device.fit)
            if not register.exposed
        }
        updated = (
            tracked_refusals(
                tracked=tracked,
                suspended=result.suspended - hidden,
                enabled=enabled,
                answered=result.read,
            )
            - hidden
        )
        if updated != tracked:
            sync_refusals(hass=self.hass, entry=self._entry, keys=updated)

    def _log_faults(self) -> None:
        words = self.device.profile.faults.registers_of(values=self._values)
        transition = self._faults.observe(words=words)
        for fault in sorted(transition.raised):
            self._log.warning("Fault %s is on", fault)
        for fault in sorted(transition.cleared):
            self._log.info("Fault %s cleared", fault)
        for source in transition.unrecognised_raised:
            self._log.warning("Unrecognised fault bit %s is set", source)
        for source in transition.unrecognised_cleared:
            self._log.info("Unrecognised fault bit %s cleared", source)
        self._log_pack_faults()

    def _log_pack_faults(self) -> None:
        seen = {
            register.key: bool(self._values[register.key])
            for register in device_registers(fit=self.device.fit)
            if register.quantity is Quantity.PROBLEM
            and register.combination is None
            and isinstance(self._values.get(register.key), int | float)
        }
        on = frozenset(key for key, value in seen.items() if value) | (
            self._packs_on - seen.keys()
        )
        for key in sorted(on - self._packs_on):
            self._log.warning("Fault %s is on", key)
        for key in sorted(self._packs_on - on):
            self._log.info("Fault %s cleared", key)
        self._packs_on = on

    def _schedule_wakeup(self, *, target: float | None) -> None:
        self.update_interval = (
            None
            if target is None
            else wakeup_delay(target=target, now=self.hass.loop.time())
        )

    async def write(
        self, *, key: str, value: Value, also: Mapping[str, Value] | None = None
    ) -> None:
        companions, inspection, check = self._ems_request(key=key, value=value)
        changes = {key: value, **companions, **(also or {})}
        async with self._cycle_lock:
            await self._settle(
                key=key,
                changes=changes,
                send=lambda: self.control.write(
                    key=key,
                    value=value,
                    also={name: sent for name, sent in changes.items() if name != key},
                    inspection=inspection,
                    check=check,
                ),
            )

    async def _settle(
        self,
        *,
        key: str,
        changes: Mapping[str, Value],
        send: Callable[[], Awaitable[WriteResult]],
    ) -> None:
        try:
            result = await send()
        except WRITE_ERRORS as error:
            await self._write_failed(key=key, error=error)
            raise
        self._write_succeeded(key=key, changes=changes, result=result)

    def _ems_request(
        self, *, key: str, value: Value
    ) -> tuple[dict[str, Value], Inspection | None, Callable[[Value], None] | None]:
        if key in self.ems_rows.timeouts:
            return {}, None, timeout_check(interval=self.heartbeat_interval)
        if key not in self.ems_rows.functions:
            return {}, None, None
        on = bool(value)
        companions: dict[str, Value] = {
            name: sent
            for name, sent in switch_changes(rows=self.ems_rows, key=key, on=on).items()
            if name != key
        }
        inspection = (
            timeout_inspection(interval=self.heartbeat_interval) if on else None
        )
        return companions, inspection, None

    def _write_succeeded(
        self, *, key: str, changes: Mapping[str, Value], result: WriteResult
    ) -> None:
        self._apply_written(values=result.values, assumed=result.assumed)
        if result.written:
            self.writes.acknowledged += 1
            self.writes.last = LastWrite(
                key=key, outcome=WriteOutcome.ACKNOWLEDGED, exception_code=None
            )
            if result.assumed and not result.values:
                self._log.info("Command %s acknowledged", key)
        self._track_ownership(changes=changes, result=result)

    async def _write_failed(self, *, key: str, error: WriteError) -> None:
        outcome = write_outcome(error=error)
        if outcome is not None:
            self._record_failure(key=key, error=error, outcome=outcome)
        if error.link_failed:
            await self._link_lost()

    def _record_failure(
        self, *, key: str, error: WriteError, outcome: WriteOutcome
    ) -> None:
        if outcome is WriteOutcome.REJECTED:
            self.writes.rejected += 1
        elif outcome is WriteOutcome.UNCONFIRMED:
            self.writes.unconfirmed += 1
            self._log.warning("Write to %s was not confirmed by the inverter", key)
        else:
            self.writes.acknowledged += 1
            self._log.warning(
                "Write to %s was acknowledged but the inverter holds a different value",
                key,
            )
            self._apply_written(values=read_back_values(error=error), assumed=False)
        self.writes.last = LastWrite(
            key=key, outcome=outcome, exception_code=rejection_code(error=error)
        )

    async def _link_lost(self) -> None:
        self._schedule_wakeup(target=await self.poller.link_failed())
        self._schedule_refresh()

    def _apply_written(self, *, values: Mapping[str, Value], assumed: bool) -> None:
        known = self.assumed if assumed else self._values
        wanted = (
            values
            if assumed
            else {k: v for k, v in values.items() if k in self.enabled_keys}
        )
        changed = frozenset(k for k, v in wanted.items() if known.get(k) != v)
        known.update(wanted)
        if not changed:
            return
        self.data = Telemetry(values=dict(self._values))
        self.changed_keys = changed
        self.async_update_listeners()
        self.changed_keys = frozenset()

    def _track_ownership(
        self, *, changes: Mapping[str, Value], result: WriteResult
    ) -> None:
        for name, sent in changes.items():
            function = self.ems_rows.functions.get(name)
            if function is None or not (result.written or not sent):
                continue
            if sent:
                self.ems.acquire(function=function, key=name)
            else:
                self.ems.release_function(function=function, key=name)
        self._sync_heartbeat()

    async def _release_switched_off(self, *, fresh: Mapping[str, Value]) -> None:
        states: dict[PowerFunction, bool | None] = {}
        if self.ems.owned:
            values = {**self.power_values, **fresh}
            for function in self.ems.owned:
                control = self.power_controls[function]
                if not control.state_keys.isdisjoint(fresh):
                    states[function] = control.running(values=values)
        released = sorted(self.ems.found_off(states=states))
        for function in released:
            self._log.info(
                "Power control function %s was found switched off in the"
                " inverter; it is no longer owned",
                function,
            )
            self._stopping.discard(function)
            self.outstanding.pop(function, None)
        forgotten = [
            function
            for function in released
            if self.remembered_modes.pop(function, None) is not None
        ]
        self._sync_heartbeat()
        self._sync_retry()
        if forgotten:
            await self._save_power_state()

    def _end_ownership(self) -> None:
        self.ems.release()
        self._started = {}
        self._stopping.clear()
        self._cancel_heartbeat()

    def _sync_heartbeat(self) -> None:
        if not self._beat_targets():
            self._cancel_heartbeat()
        elif self._stop_heartbeat is None:
            self._stop_heartbeat = async_track_time_interval(
                self.hass,
                self._beat,
                timedelta(seconds=self.heartbeat_interval),
                name="SAJ EMS heartbeat",
            )

    def _beat_targets(self) -> dict[PowerFunction, str]:
        return {
            function: control.beat_key
            for function, control in self.power_controls.items()
            if function in self.ems.owned
            and function not in self._stopping
            and control.beat_key is not None
        }

    def _cancel_heartbeat(self) -> None:
        if self._stop_heartbeat is not None:
            self._stop_heartbeat()
            self._stop_heartbeat = None

    async def _beat(self, now: datetime) -> None:
        del now
        async with self._cycle_lock:
            keys = self.ems.beat_keys(targets=self._beat_targets())
            for key in keys:
                try:
                    value = await self.control.keep_alive_read_ems(key=key)
                except WRITE_ERRORS as error:
                    self._beat_dropped(key=key, error=error)
                    if error.link_failed:
                        await self._link_lost()
                        return
                else:
                    self.writes.beats_sent += 1
                    self._log.debug(
                        "EMS beat for %s read back %s",
                        self.ems_rows.target_functions[key],
                        key,
                    )
                    if self.ems.beat_succeeded(
                        function=self.ems_rows.target_functions[key]
                    ):
                        self._log.info("EMS heartbeat for %s recovered", key)
                    self._apply_written(values={key: value}, assumed=True)
            if keys:
                await self._read_limits()

    async def _read_limits(self) -> None:
        try:
            values = await self.control.read_ems_limits()
        except WRITE_ERRORS as error:
            self._log.debug("EMS limits were not read: %s", error)
            if error.link_failed:
                await self._link_lost()
            return
        self._apply_written(values=values, assumed=True)

    def _beat_dropped(self, *, key: str, error: WriteError) -> None:
        self.writes.beats_dropped += 1
        if self.ems.beat_dropped(function=self.ems_rows.target_functions[key]):
            self._log.warning(
                "EMS heartbeat for %s dropped: %s; the inverter's EMS timeout"
                " will end the function if beats keep failing",
                key,
                error,
            )
        else:
            self._log.debug("EMS heartbeat for %s dropped: %s", key, error)

    @property
    def power_values(self) -> dict[str, Value]:
        return {**self.assumed, **self._values}

    def power_running(self, *, function: PowerFunction) -> bool | None:
        return self.power_controls[function].running(values=self.power_values)

    def power_target_shown(self, *, function: PowerFunction) -> int | None:
        if self.power_running(function=function):
            held = self.power_controls[function].held(values=self.power_values)
            if held is not None:
                return held
        return self.power_targets.get(function)

    def power_range(self, *, function: PowerFunction) -> Range:
        return self.power_controls[function].target_range

    def _running_functions(self) -> frozenset[PowerFunction]:
        return frozenset(
            function
            for function in self.power_controls
            if self.power_running(function=function)
        )

    async def async_load_stored_state(self) -> None:
        await self.async_load_power_state()
        await self.battery.async_load()

    async def async_load_power_state(self) -> None:
        stored = await self._store.async_load() or {}
        self.power_targets = {
            function: int(watts)
            for name, watts in stored.get(STORED_TARGETS, {}).items()
            if (function := PowerFunction(name)) in self.power_controls
        }
        self.remembered_modes = {
            function: int(mode)
            for name, mode in stored.get(STORED_MODES, {}).items()
            if (function := PowerFunction(name)) in self.power_controls
        }

    async def _save_power_state(self) -> None:
        await self._store.async_save(
            {
                STORED_TARGETS: {
                    function.value: watts
                    for function, watts in self.power_targets.items()
                },
                STORED_MODES: {
                    function.value: mode
                    for function, mode in self.remembered_modes.items()
                },
            }
        )

    async def async_power_on(self, *, function: PowerFunction) -> None:
        async with self._cycle_lock:
            self.control.require_admitted()
            watts = require_target(function=function, targets=self.power_targets)
            await self._start(function=function, watts=watts)

    async def async_power_off(self, *, function: PowerFunction) -> None:
        async with self._cycle_lock:
            await self._stop(function=function)

    async def async_set_power_target(
        self, *, function: PowerFunction, raw: float
    ) -> None:
        watts = self.power_controls[function].require_usable(raw=raw)
        async with self._cycle_lock:
            if self.power_running(function=function):
                await self._change(function=function, watts=watts)
            self.power_targets[function] = watts
            await self._save_power_state()
        self.async_update_listeners()

    async def _start(self, *, function: PowerFunction, watts: int) -> None:
        control = self.power_controls[function]
        await self._require_others_idle(function=function)
        prior = await self._read_prior(control=control)
        plan = control.start(watts=watts, prior=prior)
        previous = self.remembered_modes.get(function)
        if plan.remember is not None:
            self.remembered_modes[function] = plan.remember
        sent = 0
        try:
            for write in plan.writes:
                await self._send(write=write)
                sent += 1
        except WRITE_ERRORS:
            await self._undo_start(function=function, sent=sent, previous=previous)
            raise
        self.ems.acquire(function=function)
        self._sync_heartbeat()
        await self._save_power_state()
        self.async_update_listeners()
        self._log.info("Power control function %s started", function)

    async def _require_others_idle(self, *, function: PowerFunction) -> None:
        others = {
            other: control
            for other, control in self.power_controls.items()
            if other != function
        }
        keys = frozenset().union(*(control.state_keys for control in others.values()))
        running: set[PowerFunction] = set()
        if keys:
            fresh = await self._read_guarded(
                key=min(keys), read=lambda: self.control.read_states(keys=keys)
            )
            self._apply_written(values=fresh, assumed=False)
            running = {
                other
                for other, control in others.items()
                if control.running(values=fresh)
            }
        require_none_running(function=function, running=running)

    async def _read_prior(self, *, control: FunctionControl[PowerMethod]) -> Value:
        key = control.prior_key
        if key is None:
            return None
        return await self._read_guarded(
            key=key, read=lambda: self.control.read_setting(key=key)
        )

    async def _read_guarded[Read](
        self, *, key: str, read: Callable[[], Awaitable[Read]]
    ) -> Read:
        try:
            return await read()
        except WRITE_ERRORS as error:
            await self._write_failed(key=key, error=error)
            raise

    async def _undo_start(
        self, *, function: PowerFunction, sent: int, previous: int | None
    ) -> None:
        if sent:
            try:
                await self._stop(function=function)
            except WRITE_ERRORS as error:
                self._log.warning(
                    "Could not undo the partial start of %s: %s;"
                    " its stop is outstanding",
                    function,
                    error,
                )
                await self._leave_stop_outstanding(function=function)
            return
        if previous is None:
            self.remembered_modes.pop(function, None)
        else:
            self.remembered_modes[function] = previous

    async def _leave_stop_outstanding(self, *, function: PowerFunction) -> None:
        self.ems.acquire(function=function)
        self._stopping.add(function)
        self.outstanding[function] = str(ActionKind.STOP)
        self._sync_heartbeat()
        self._sync_retry()
        await self._save_power_state()
        self.async_update_listeners()

    async def _change(self, *, function: PowerFunction, watts: int) -> None:
        writes = self.power_controls[function].change(
            watts=watts, values=self.power_values
        )
        for write in writes:
            await self._send(write=write)
        self.async_update_listeners()

    async def _stop(self, *, function: PowerFunction) -> None:
        writes = self.power_controls[function].stop(
            remembered=self.remembered_modes.get(function)
        )
        for write in writes:
            await self._switch_off(write=write)
        self.remembered_modes.pop(function, None)
        self._stopping.discard(function)
        self.ems.release_function(function=function)
        self._sync_heartbeat()
        await self._save_power_state()
        self.async_update_listeners()
        self._log.info("Power control function %s stopped", function)

    async def _send(self, *, write: Write) -> None:
        inspection = (
            timeout_inspection(interval=self.heartbeat_interval)
            if write.inspect_timeout
            else None
        )
        changes = {write.key: write.value, **write.also}
        await self._settle(
            key=write.key,
            changes=changes,
            send=lambda: self.control.write(
                key=write.key,
                value=write.value,
                also=write.also,
                inspection=inspection,
            ),
        )

    async def _switch_off(self, *, write: Write) -> None:
        await self._settle(
            key=write.key,
            changes={write.key: write.value, **write.also},
            send=lambda: self.control.switch_off(write=write),
        )

    async def async_follow_schedules(self) -> None:
        if not self.schedules:
            return
        self._track_schedules()
        await self._follow()

    def _track_schedules(self) -> None:
        self._untrack_schedules()
        registry = er.async_get(self.hass)
        self.schedule_entities = {
            schedule.function: entry.entity_id
            for schedule in self.schedules
            if (entry := registry.async_get(schedule.registry_id)) is not None
        }
        entity_ids = list(self.schedule_entities.values())
        self._schedule_trackers = [
            async_track_state_change_event(
                self.hass, entity_ids, self._schedule_changed
            ),
            async_track_entity_registry_updated_event(
                self.hass, entity_ids, self._schedule_entity_updated
            ),
        ]

    def _untrack_schedules(self) -> None:
        for stop in self._schedule_trackers:
            stop()
        self._schedule_trackers = []

    @callback
    def _schedule_entity_updated(
        self, event: Event[EventEntityRegistryUpdatedData]
    ) -> None:
        if event.data["action"] == "update" and "old_entity_id" not in event.data:
            return
        self._log.debug("Schedule helper registry entry %s", event.data["action"])
        self._track_schedules()
        self.hass.async_create_task(self._follow(), name="SAJ power control schedule")

    @callback
    def _schedule_changed(self, event: Event[EventStateChangedData]) -> None:
        state = event.data["new_state"]
        self._log.debug(
            "Schedule helper for %s changed to %s",
            next(
                function
                for function, entity_id in self.schedule_entities.items()
                if entity_id == event.data["entity_id"]
            ),
            "removed" if state is None else state.state,
        )
        self.hass.async_create_task(self._follow(), name="SAJ power control schedule")

    def _wishes(self) -> dict[PowerFunction, Wish]:
        wishes: dict[PowerFunction, Wish] = {}
        for schedule in self.schedules:
            entity_id = self.schedule_entities.get(schedule.function)
            state = None if entity_id is None else self.hass.states.get(entity_id)
            on = state is not None and state.state == SCHEDULE_ON
            wishes[schedule.function] = Wish(
                on=on,
                power=state.attributes.get(SCHEDULE_POWER_ATTRIBUTE)
                if on and state is not None
                else None,
            )
        return wishes

    async def _follow(self, now: datetime | None = None) -> None:
        del now
        async with self._cycle_lock:
            if self._closed:
                return
            previous = self.outstanding
            self.outstanding = {}
            await self._finish_stops(previous=previous)
            if self.schedules and self.control_allowed:
                await self._follow_schedules(previous=previous)
            self.outstanding.update(dict.fromkeys(self._stopping, str(ActionKind.STOP)))
            self._sync_retry()

    async def _finish_stops(self, *, previous: Mapping[PowerFunction, str]) -> None:
        for function in sorted(self._stopping):
            try:
                await self._stop(function=function)
            except WRITE_ERRORS as error:
                label = str(ActionKind.STOP)
                self.outstanding[function] = label
                level = (
                    logging.DEBUG
                    if previous.get(function) == label
                    else logging.WARNING
                )
                self._log.log(
                    level,
                    "Power control function %s could not be stopped: %s",
                    function,
                    error,
                )

    async def _follow_schedules(self, *, previous: Mapping[PowerFunction, str]) -> None:
        wishes = {
            function: wish
            for function, wish in self._wishes().items()
            if function not in self._stopping
        }
        actions = decide(
            wishes=wishes,
            situation=Situation(
                controls={
                    function: self.power_controls[function]
                    for function in self.power_offered
                },
                running=self._running_functions(),
                owned=self.ems.owned,
                started=self._started,
                targets=self.power_targets,
            ),
        )
        for action in actions:
            await self._act(action=action, previous=previous)

    async def _act(
        self, *, action: Action, previous: Mapping[PowerFunction, str]
    ) -> None:
        if action.kind is ActionKind.BLOCKED:
            self._attempt_failed(action=action, previous=previous, error=None)
            return
        try:
            await self._performers[action.kind](action)
        except WRITE_ERRORS as error:
            self._attempt_failed(action=action, previous=previous, error=error)
            return
        if action.function in previous:
            self._log.info(
                "Power control schedule action for %s succeeded", action.function
            )

    async def _forget(self, action: Action) -> None:
        self._started.pop(action.function, None)

    async def _schedule_stop(self, action: Action) -> None:
        await self._stop(function=action.function)
        self._started.pop(action.function, None)

    async def _apply_change(self, action: Action) -> None:
        watts = action.watts
        if watts is None:
            return
        await self._change(function=action.function, watts=watts)
        self.power_targets[action.function] = watts

    async def _schedule_change(self, action: Action) -> None:
        await self._apply_change(action)
        self._started[action.function] = action.watts

    async def _schedule_take_over(self, action: Action) -> None:
        await self._apply_change(action)
        self.ems.acquire(function=action.function)
        self._sync_heartbeat()
        self._started[action.function] = action.watts

    async def _schedule_start(self, action: Action) -> None:
        function = action.function
        if action.watts is not None:
            self.power_targets[function] = action.watts
        await self._start(function=function, watts=self.power_targets[function])
        self._started[function] = action.watts

    @property
    def _performers(self) -> dict[ActionKind, Callable[[Action], Awaitable[None]]]:
        return {
            ActionKind.FORGET: self._forget,
            ActionKind.STOP: self._schedule_stop,
            ActionKind.CHANGE_POWER: self._schedule_change,
            ActionKind.TAKE_OVER: self._schedule_take_over,
            ActionKind.START: self._schedule_start,
        }

    def _attempt_failed(
        self,
        *,
        action: Action,
        previous: Mapping[PowerFunction, str],
        error: Exception | None,
    ) -> None:
        function = action.function
        label = str(action.blocker or action.kind)
        self.outstanding[function] = label
        level = logging.DEBUG if previous.get(function) == label else logging.WARNING
        reason = BLOCKER_MESSAGES[action.blocker] if error is None else str(error)
        self._log.log(
            level,
            "Power control schedule action %s for %s did not complete: %s",
            label,
            function,
            reason,
        )

    def _sync_retry(self) -> None:
        if not (self.outstanding or self._stopping):
            if self._stop_retry is not None:
                self._stop_retry()
                self._stop_retry = None
        elif self._stop_retry is None:
            self._stop_retry = async_track_time_interval(
                self.hass,
                self._follow,
                timedelta(seconds=self.heartbeat_interval),
                name="SAJ power control retry",
            )

    def _stop_following(self) -> None:
        self._closed = True
        self._untrack_schedules()
        if self._stop_retry is not None:
            self._stop_retry()
            self._stop_retry = None

    async def async_release_power_control(self) -> None:
        self._stop_following()
        owned = sorted(self.ems.owned)
        if not owned:
            return
        async with self._cycle_lock:
            try:
                async with asyncio.timeout(EMS_RELEASE_TIMEOUT):
                    for function in owned:
                        await self._release_function(function=function)
            except TimeoutError:
                self._log.warning(
                    "Ran out of time switching off the power control functions it owns"
                )
            finally:
                self._end_ownership()

    async def _release_function(self, *, function: PowerFunction) -> None:
        try:
            await self._stop(function=function)
        except WRITE_ERRORS as error:
            self._log.warning(
                "Could not switch off the %s power control function it owns (%s)",
                function,
                type(error).__name__,
            )

    async def async_save_battery(self) -> None:
        await self.battery.async_save(force=True)

    async def async_shutdown(self) -> None:
        self._stop_following()
        self._cancel_heartbeat()
        self._cancel_expiry()
        await self.async_save_battery()
        await super().async_shutdown()
        task = self._update_task
        if task is not None and task is not asyncio.current_task():
            task.cancel()
            with suppress(asyncio.CancelledError):
                await task
        await self.client.close(reason=ConnectionReason.UNLOAD)

    @property
    def enabled_keys(self) -> set[str]:
        entity_keys = self._power_entity_keys()
        if self._initial_refresh:
            wanted = set(
                enabled_entity_keys(
                    hass=self.hass,
                    entry_id=self.entry_id,
                    registers=device_registers(fit=self.device.fit),
                )
            ) | enabled_power_keys(
                hass=self.hass, entry_id=self.entry_id, keys=entity_keys
            )
        else:
            wanted = {str(context) for context in self.async_contexts()}
        return (
            (wanted - entity_keys)
            | self._power_state_keys(wanted=wanted)
            | hidden_sources(fit=self.device.fit, keys=wanted)
        )

    def _power_entity_keys(self) -> frozenset[str]:
        return frozenset(
            key
            for function in self.power_offered
            for key in (function.switch_key, function.target_key)
        )

    def _power_state_keys(self, *, wanted: Collection[str]) -> set[str]:
        scheduled = {schedule.function for schedule in self.schedules}
        followed = {
            function
            for function in self.power_offered
            if function in scheduled
            or function.switch_key in wanted
            or function.target_key in wanted
        }
        return {
            key
            for function in followed | self.ems.owned
            for key in self.power_controls[function].state_keys
        }


def _raise_update_failed(error: Exception) -> NoReturn:
    if isinstance(error, IdentityChangedError):
        raise UpdateFailed(
            translation_domain=DOMAIN, translation_key="identity_mismatch"
        ) from error
    translation = translate_error(error=error)
    raise UpdateFailed(
        translation_domain=DOMAIN,
        translation_key=translation.key,
        translation_placeholders=translation.placeholders,
    ) from error
