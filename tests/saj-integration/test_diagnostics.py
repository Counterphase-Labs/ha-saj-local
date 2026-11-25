import json
from types import SimpleNamespace

import pytest

from custom_components.saj_local import diagnostics as diagnostics_module
from custom_components.saj_local.const import PowerSchedule
from custom_components.saj_local.coordinator import LastWrite, WriteStatistics
from custom_components.saj_local.diagnostics import async_get_config_entry_diagnostics
from custom_components.saj_local.equipment import (
    EquipmentReport,
    PackReport,
    report_summary,
)
from custom_components.saj_local.errors import WriteOutcome
from custom_components.saj_local.saj.budget import BUDGET_PER_MINUTE
from custom_components.saj_local.saj.catalogue import (
    SERIAL_ADDRESS,
    SERIAL_WORD_COUNT,
    Row,
    device_registers,
)
from custom_components.saj_local.saj.device import Device
from custom_components.saj_local.saj.ems import EmsOwnership
from custom_components.saj_local.saj.equipment import Detection, Setting
from custom_components.saj_local.saj.health import Break, Refusal, Region
from custom_components.saj_local.saj.memory import FailureOutcome, RegisterMemory
from custom_components.saj_local.saj.models import (
    Equipment,
    FunctionCode,
    PowerFunction,
)
from custom_components.saj_local.saj.models.hs3 import PROFILE as HS3
from custom_components.saj_local.saj.poller import CadencePlan
from custom_components.saj_local.saj.telemetry import Telemetry
from tests.profiles import profile

PRIVATE_KEYS = (
    "product_code",
    "ethernet_mac_address",
    "ethernet_ip_address",
    "ethernet_subnet_mask",
    "ethernet_gateway",
    "ethernet_dns_primary",
    "ethernet_dns_secondary",
    "ev_serial_number",
)
PROFILE = profile(
    base=HS3,
    key="alpha",
    device_types={0x1610},
    keys={"operating_mode", "ethernet_mode", "pv_power", *PRIVATE_KEYS},
    hand_verified=False,
)
DEVICE = Device("PRIVATE-SERIAL", 0x1610, 12000, PROFILE, detected=True)


NOW = 5000.0
SCHEDULE_STATES: dict[str, SimpleNamespace] = {}
HASS = SimpleNamespace(
    loop=SimpleNamespace(time=lambda: NOW),
    states=SimpleNamespace(get=SCHEDULE_STATES.get),
)


class OpenIssues:
    def __init__(self) -> None:
        self.keys: list[str] = []
        self.refused: frozenset[str] = frozenset()


@pytest.fixture(autouse=True)
def open_issues(monkeypatch) -> OpenIssues:
    opened = OpenIssues()
    monkeypatch.setattr(
        diagnostics_module, "open_issue_keys", lambda **_: list(opened.keys)
    )
    monkeypatch.setattr(diagnostics_module, "open_refusals", lambda **_: opened.refused)
    return opened


class FakeClient:
    late_frames_discarded = 0

    def __init__(self) -> None:
        self.now = NOW
        self.memory = RegisterMemory(clock=lambda: self.now)

    def is_connected(self) -> bool:
        return True


class FakePoller:
    stale_reconnects = 0
    consecutive_failures = 0
    backoff_seconds = 0.0

    def __init__(self) -> None:
        self.refusals = {}
        self.narrowing = ()
        self.breaks = frozenset()
        self.plans = ()
        self.load = 0.0

    def cadence_plans(self):
        return self.plans

    def planned_load(self):
        return self.load


class FakeAllowance:
    limit = 10
    window = 60.0

    def used(self, *, now):
        assert now == NOW
        return 4


class FakeCoordinator:
    def __init__(self, contexts, telemetry) -> None:
        self._contexts = contexts
        self.data = telemetry
        self.last_update_success = True
        self.last_error = None
        self.last_read = frozenset()
        self.device = DEVICE
        self.poller = FakePoller()
        self.guard = SimpleNamespace(
            allowance=FakeAllowance(), failing_for=self.failing_for
        )
        self.failing = None
        self.writes = WriteStatistics()
        self.ems = EmsOwnership()
        self.heartbeat_interval = 60
        self.power_offered = ()
        self.power_controls = {}
        self.power_state = {}
        self.schedules = ()
        self.schedule_entities = {}
        self.outstanding = {}

    def failing_for(self, *, now):
        assert now == NOW
        return self.failing

    def power_running(self, *, function):
        return self.power_state.get(function)

    def async_contexts(self):
        return iter(self._contexts)

    @property
    def enabled_keys(self):
        return set(self._contexts)


@pytest.mark.parametrize(
    ("contexts", "telemetry", "expected_keys"),
    [
        (
            {"pv_power", "grid_power"},
            Telemetry(values={"operating_mode": 2}),
            ["grid_power", "pv_power"],
        ),
        (set(), Telemetry(values={"operating_mode": 31}), []),
        ({"battery_soc", "ev_mode"}, Telemetry(values={}), ["battery_soc", "ev_mode"]),
    ],
)
async def test_diagnostics_report_status_and_omit_endpoint_identity(
    contexts, telemetry, expected_keys
):
    entry = SimpleNamespace(
        data={"host": "private-host", "port": 502, "unit_id": 1, "model": "automatic"},
        options={"scan_interval": 60},
        unique_id="PRIVATE-SERIAL",
        runtime_data=SimpleNamespace(
            device=DEVICE,
            client=FakeClient(),
            equipment={},
            packs=PackReport(count_read=None, limit=None),
            coordinator=FakeCoordinator(contexts, telemetry),
        ),
    )

    result = await async_get_config_entry_diagnostics(HASS, entry)

    assert result["model_selection"] == "automatic"
    assert result["profile"] == "alpha"
    assert result["profile_detected"] is True
    assert result["profile_hand_verified"] is False
    assert result["device_type"] == 0x1610
    assert result["rated_power_w"] == 12000
    assert result["poll_interval_seconds"] == 60
    assert result["enabled_keys"] == expected_keys
    assert result["connected"] is True
    assert result["last_update_success"] is True
    assert "private-host" not in str(result)
    assert "PRIVATE-SERIAL" not in str(result)


@pytest.mark.parametrize(
    ("selection", "detected"), [("alpha", False), ("automatic", True)]
)
async def test_diagnostics_report_selection_and_whether_profile_was_assumed(
    selection, detected
):
    entry = SimpleNamespace(
        data={"host": "private-host", "port": 502, "unit_id": 1, "model": selection},
        options={},
        runtime_data=_runtime(
            coordinator=FakeCoordinator(set(), None),
            device=Device("PRIVATE-SERIAL", 0x1610, 12000, PROFILE, detected=detected),
        ),
    )

    result = await async_get_config_entry_diagnostics(HASS, entry)

    assert result["model_selection"] == selection
    assert result["profile_detected"] is detected


def _entry(coordinator, client=None):
    return SimpleNamespace(
        data={"host": "private-host", "port": 502, "unit_id": 1, "model": "automatic"},
        options={},
        subentries={
            "id-1": SimpleNamespace(title="Private group name", data={}),
        },
        runtime_data=SimpleNamespace(
            device=DEVICE,
            client=client or FakeClient(),
            equipment={},
            packs=PackReport(count_read=None, limit=None),
            coordinator=coordinator,
        ),
    )


async def test_diagnostics_report_cadences_and_planned_load_against_the_budget():
    coordinator = FakeCoordinator(set(), None)
    coordinator.poller.plans = (
        CadencePlan(
            interval=60,
            keys=frozenset({"pv_power", "grid_power"}),
            ranges=((0x4004, 1), (0x40A5, 3)),
            default=True,
        ),
        CadencePlan(
            interval=10,
            keys=frozenset({"battery_soc"}),
            ranges=((0x406F, 1),),
            default=False,
        ),
    )
    coordinator.poller.load = 8.0
    coordinator.last_read = frozenset({"pv_power", "battery_soc"})

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator))

    assert result["cadences"] == [
        {
            "default": True,
            "interval_seconds": 60,
            "keys": ["grid_power", "pv_power"],
            "requests_per_read": 2,
        },
        {
            "default": False,
            "interval_seconds": 10,
            "keys": ["battery_soc"],
            "requests_per_read": 1,
        },
    ]
    assert result["planned_requests_per_minute"] == 8.0
    assert result["request_budget_per_minute"] == BUDGET_PER_MINUTE
    assert result["last_cycle_read"] == ["battery_soc", "pv_power"]


async def test_diagnostics_report_refused_and_suspended_keys_with_retest_timing():
    coordinator = FakeCoordinator(set(), None)
    coordinator.poller.refusals = {
        "pv_power": Refusal(count=1, code=2, retest_at=None),
        "grid_power": Refusal(count=3, code=0, retest_at=NOW + 600),
        "battery_soc": Refusal(
            count=7, code=11, retest_at=NOW - 5, function=FunctionCode.INPUT
        ),
    }

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator))

    assert result["refused_keys"] == {
        "pv_power": {
            "function_code": 3,
            "exception_code": 2,
            "consecutive_refusals": 1,
            "suspended": False,
            "next_retest_in_seconds": None,
        },
        "grid_power": {
            "function_code": 3,
            "exception_code": 0,
            "consecutive_refusals": 3,
            "suspended": True,
            "next_retest_in_seconds": 600,
        },
        "battery_soc": {
            "function_code": 4,
            "exception_code": 11,
            "consecutive_refusals": 7,
            "suspended": True,
            "next_retest_in_seconds": 0,
        },
    }


async def test_diagnostics_report_backoff_state_and_link_counters():
    coordinator = FakeCoordinator(set(), None)
    coordinator.poller.consecutive_failures = 3
    coordinator.poller.backoff_seconds = 40.0
    coordinator.poller.stale_reconnects = 2
    client = FakeClient()
    client.late_frames_discarded = 5

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator, client))

    assert result["consecutive_failed_cycles"] == 3
    assert result["backoff_seconds"] == 40.0
    assert result["late_frames_discarded"] == 5
    assert result["stale_reconnects"] == 2


async def test_diagnostics_omit_group_names_host_and_serial():
    coordinator = FakeCoordinator({"pv_power"}, None)
    coordinator.poller.refusals = {"pv_power": Refusal(count=1, code=2, retest_at=None)}

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator))

    assert "Private group name" not in str(result)
    assert "private-host" not in str(result)
    assert "PRIVATE-SERIAL" not in str(result)


@pytest.mark.parametrize(
    ("options", "pattern"),
    [
        ({"prefix": "private-house"}, "<domain>.saj_[redacted]_<key>"),
        ({"prefix": ""}, "<domain>.saj_<key>"),
        ({}, "<domain>.saj_<key>"),
    ],
)
async def test_diagnostics_show_whether_a_prefix_is_set_without_revealing_it(
    options, pattern
):
    entry = _entry_of(FakeCoordinator(set(), None), **options)

    result = await async_get_config_entry_diagnostics(HASS, entry)

    assert result["entity_id_pattern"] == pattern
    assert "private-house" not in str(result)


@pytest.mark.parametrize(
    ("values", "expected"),
    [
        ({"operating_mode": 31}, {"operating_mode": 31}),
        ({"operating_mode": 2}, {}),
        (
            {"operating_mode": 31.0, "ethernet_mode": 9},
            {"operating_mode": 31.0, "ethernet_mode": 9},
        ),
        ({"operating_mode": None, "pv_power": 99999}, {}),
        ({"operating_mode": "text"}, {}),
    ],
)
async def test_diagnostics_report_the_unknown_codes_of_enumerated_rows_by_key(
    values, expected
):
    coordinator = FakeCoordinator(set(), Telemetry(values=values))

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator))

    assert result["unknown_codes"] == expected


async def test_diagnostics_report_no_unknown_codes_before_any_data_was_read():
    result = await async_get_config_entry_diagnostics(
        HASS, _entry(FakeCoordinator(set(), None))
    )

    assert result["unknown_codes"] == {}


async def test_diagnostics_report_the_breaks_found_in_address_order():
    coordinator = FakeCoordinator(set(), None)
    coordinator.poller.breaks = frozenset(
        {Break(before=0x4100, after=0x4104), Break(before=0x4010, after=0x4012)}
    )

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator))

    assert result["breaks"] == [
        {"before": "0x4010", "after": "0x4012"},
        {"before": "0x4100", "after": "0x4104"},
    ]


async def test_diagnostics_report_the_requests_being_narrowed():
    coordinator = FakeCoordinator(set(), None)
    coordinator.poller.narrowing = (
        Region(
            rows=(
                Row(address=0x4000, words=2, function=FunctionCode.INPUT),
                Row(address=0x4005, words=1, function=FunctionCode.INPUT),
            )
        ),
    )

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator))

    assert result["narrowing"] == [
        {"before": "0x4000", "after": "0x4006", "function_code": 4, "rows": 2}
    ]


async def test_diagnostics_report_no_breaks_or_narrowing_when_there_are_none():
    result = await async_get_config_entry_diagnostics(
        HASS, _entry(FakeCoordinator(set(), None))
    )

    assert result["breaks"] == []
    assert result["narrowing"] == []


PRIVATE_VALUES = {
    "product_code": "PRIVATE-PRODUCT",
    "ethernet_mac_address": "AA:BB:CC:DD:EE:FF",
    "ethernet_ip_address": "192.0.2.10",
    "ethernet_subnet_mask": "255.255.255.0",
    "ethernet_gateway": "192.0.2.1",
    "ethernet_dns_primary": "198.51.100.1",
    "ethernet_dns_secondary": "198.51.100.2",
    "ev_serial_number": "PRIVATE-EV-SERIAL",
}


@pytest.mark.parametrize("key", sorted(PRIVATE_VALUES))
async def test_diagnostics_never_include_the_value_of_a_private_row(key):
    coordinator = FakeCoordinator(
        set(PRIVATE_VALUES), Telemetry(values={**PRIVATE_VALUES, "operating_mode": 31})
    )
    coordinator.last_read = frozenset(PRIVATE_VALUES)

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator))

    assert PRIVATE_VALUES[key] not in str(result)
    assert "PRIVATE-SERIAL" not in str(result)


def _runtime(*, coordinator, device=DEVICE):
    return SimpleNamespace(
        device=device,
        client=FakeClient(),
        equipment={},
        packs=PackReport(count_read=None, limit=None),
        coordinator=coordinator,
    )


def _entry_of(coordinator, **options):
    return SimpleNamespace(
        data={"host": "private-host", "port": 502, "unit_id": 1, "model": "automatic"},
        options=options,
        runtime_data=_runtime(coordinator=coordinator),
    )


@pytest.mark.parametrize("allowed", [True, False])
async def test_diagnostics_say_whether_control_is_on_and_how_much_allowance_is_used(
    *, allowed
):
    coordinator = FakeCoordinator(set(), None)

    result = await async_get_config_entry_diagnostics(
        HASS, _entry_of(coordinator, allow_control=allowed)
    )

    assert result["control_enabled"] is allowed
    assert result["write_allowance"] == {
        "limit": 10,
        "window_seconds": 60.0,
        "used": 4,
    }


async def test_diagnostics_default_to_control_off_and_no_write_history():
    result = await async_get_config_entry_diagnostics(
        HASS, _entry_of(FakeCoordinator(set(), None))
    )

    assert result["control_enabled"] is False
    assert result["last_write"] is None
    assert result["writes_acknowledged"] == 0
    assert result["ems_functions_owned"] == []


async def test_diagnostics_count_writes_beats_and_name_the_last_write_without_a_value():
    coordinator = FakeCoordinator(set(), None)
    coordinator.writes = WriteStatistics(
        acknowledged=5,
        rejected=2,
        unconfirmed=1,
        last=LastWrite(
            key="backup_reserve_soc",
            outcome=WriteOutcome.REJECTED,
            exception_code=3,
        ),
        beats_sent=7,
        beats_dropped=1,
    )
    coordinator.heartbeat_interval = 90
    coordinator.ems.acquire(function=PowerFunction.GRID)
    coordinator.ems.acquire(function=PowerFunction.BATTERY)

    result = await async_get_config_entry_diagnostics(
        HASS, _entry_of(coordinator, allow_control=True)
    )

    assert result["writes_acknowledged"] == 5
    assert result["writes_rejected"] == 2
    assert result["writes_unconfirmed"] == 1
    assert result["last_write"] == {
        "key": "backup_reserve_soc",
        "outcome": "rejected",
        "exception_code": 3,
    }
    assert result["ems_heartbeat_interval_seconds"] == 90
    assert result["ems_functions_owned"] == ["battery", "grid"]
    assert result["ems_beats_sent"] == 7
    assert result["ems_beats_dropped"] == 1


async def test_diagnostics_report_each_equipment_with_its_probe_values_and_result():
    entry = SimpleNamespace(
        data={"host": "private-host", "port": 502, "unit_id": 1, "model": "automatic"},
        options={},
        unique_id="PRIVATE-SERIAL",
        runtime_data=SimpleNamespace(
            device=DEVICE,
            client=FakeClient(),
            equipment={
                Equipment.BATTERY: EquipmentReport(
                    setting=Setting.AUTOMATIC,
                    detection=Detection(
                        equipment=Equipment.BATTERY,
                        fitted=True,
                        answered=True,
                        values={"battery_protocol": 24},
                    ),
                    remembered=True,
                    lapsed=False,
                    fitted=True,
                ),
                Equipment.METER_B: EquipmentReport(
                    setting=Setting.FITTED,
                    detection=None,
                    remembered=False,
                    lapsed=False,
                    fitted=True,
                ),
            },
            packs=PackReport(count_read=3, limit=2),
            coordinator=FakeCoordinator(set(), None),
        ),
    )

    result = await async_get_config_entry_diagnostics(HASS, entry)

    assert result["battery_packs"] == {"count_read": 3, "limit_in_use": 2}
    assert result["equipment"] == report_summary(reports=entry.runtime_data.equipment)
    assert result["equipment"]["battery"]["probe_values"] == {"battery_protocol": 24}
    assert result["equipment"]["meter_b"]["probe_values"] is None


class FakeMethod:
    def __init__(self, name: str) -> None:
        self.method_name = name


@pytest.fixture
def schedule_states():
    SCHEDULE_STATES.clear()
    yield SCHEDULE_STATES
    SCHEDULE_STATES.clear()


async def test_diagnostics_list_power_control_functions_schedules_and_outstanding(
    schedule_states,
):
    coordinator = FakeCoordinator(set(), Telemetry(values={}))
    coordinator.power_offered = (PowerFunction.BATTERY, PowerFunction.GRID)
    coordinator.power_controls = {
        PowerFunction.BATTERY: FakeMethod("operating_mode"),
        PowerFunction.GRID: FakeMethod("enable_bit"),
    }
    coordinator.power_state = {PowerFunction.BATTERY: True, PowerFunction.GRID: None}
    coordinator.ems.acquire(function=PowerFunction.BATTERY)
    coordinator.schedules = (
        PowerSchedule(function=PowerFunction.BATTERY, registry_id="registry-night"),
        PowerSchedule(function=PowerFunction.GRID, registry_id="registry-gone"),
    )
    coordinator.schedule_entities = {PowerFunction.BATTERY: "schedule.night"}
    coordinator.outstanding = {PowerFunction.GRID: "no_target"}
    schedule_states["schedule.night"] = SimpleNamespace(state="on")

    result = await async_get_config_entry_diagnostics(HASS, _entry_for(coordinator))

    assert result["power_control"] == {
        "functions": {
            "battery": {"method": "operating_mode", "running": True, "owned": True},
            "grid": {"method": "enable_bit", "running": None, "owned": False},
        },
        "schedules": [
            {
                "function": "battery",
                "schedule": "schedule.night",
                "on": True,
                "outstanding": None,
            },
            {
                "function": "grid",
                "schedule": None,
                "on": False,
                "outstanding": "no_target",
            },
        ],
    }


async def test_diagnostics_have_no_power_control_where_a_system_has_none():
    coordinator = FakeCoordinator(set(), Telemetry(values={}))

    result = await async_get_config_entry_diagnostics(HASS, _entry_for(coordinator))

    assert result["power_control"] == {"functions": {}, "schedules": []}


def _entry_for(coordinator):
    return SimpleNamespace(
        data={"model": "automatic"},
        options={},
        unique_id="PRIVATE-SERIAL",
        runtime_data=SimpleNamespace(
            device=DEVICE,
            client=FakeClient(),
            equipment={},
            packs=PackReport(count_read=None, limit=None),
            coordinator=coordinator,
        ),
    )


HS3_DEVICE = Device("PRIVATE-SERIAL", 0x1610, 12000, HS3, detected=True)
GRID_LOST_WORDS = {
    "inverter_fault_word_1": 1 << 23,
    "inverter_fault_word_3": (1 << 23) | (1 << 31),
    "inverter_fault_word_2": 0b100,
    "battery_fault_word_1": 0,
}


async def test_diagnostics_list_the_fault_words_active_faults_and_unrecognised_bits():
    coordinator = FakeCoordinator(set(), Telemetry(values=GRID_LOST_WORDS))
    coordinator.device = HS3_DEVICE

    result = await async_get_config_entry_diagnostics(HASS, _entry_of(coordinator))

    assert result["faults"]["inverter"] == {
        "words": {
            "0x4005": "0x00800000",
            "0x4007": "0x00000004",
            "0x4009": "0x80800000",
        },
        "active": ["inverter_fault_bus_imbalance", "inverter_fault_grid_lost"],
        "unrecognised": ["0x4007:2"],
    }
    assert result["faults"]["battery"] == {
        "words": {"0x400b": "0x00000000"},
        "active": [],
        "unrecognised": [],
    }
    assert result["faults"]["ev_charger"]["words"] == {}


async def test_diagnostics_show_the_codes_of_the_battery_pack_words():
    coordinator = FakeCoordinator(
        set(),
        Telemetry(values={"battery_pack1_fault": 0, "battery_pack1_warning": 5}),
    )
    coordinator.device = HS3_DEVICE

    result = await async_get_config_entry_diagnostics(HASS, _entry_of(coordinator))

    assert result["faults"]["pack_codes"] == {
        "battery_pack1_fault": 0,
        "battery_pack1_warning": 5,
    }


async def test_diagnostics_without_data_report_no_fault_words():
    coordinator = FakeCoordinator(set(), None)
    coordinator.device = HS3_DEVICE

    result = await async_get_config_entry_diagnostics(HASS, _entry_of(coordinator))

    assert all(
        equipment["words"] == {}
        for name, equipment in result["faults"].items()
        if name != "pack_codes"
    )
    assert result["faults"]["pack_codes"] == {}


@pytest.mark.parametrize("failing", [None, 421.5])
async def test_diagnostics_report_how_long_the_endpoint_has_been_failing(failing):
    coordinator = FakeCoordinator(set(), Telemetry(values={}))
    coordinator.failing = failing

    result = await async_get_config_entry_diagnostics(HASS, _entry_of(coordinator))

    assert result["failing_for_seconds"] == failing


async def test_diagnostics_list_the_open_issues_and_the_keys_of_the_refusal_issue(
    open_issues,
):
    open_issues.keys = ["registers_refused"]
    open_issues.refused = frozenset({"pv_power", "battery_soc"})
    coordinator = FakeCoordinator(set(), Telemetry(values={}))

    result = await async_get_config_entry_diagnostics(HASS, _entry_of(coordinator))

    assert result["repair_issues"] == {
        "open": ["registers_refused"],
        "refused_keys": ["battery_soc", "pv_power"],
    }


REGISTER_AGE = 5.0
PRIVATE_WORD_BASE = 0xA000
SERIAL_TEXT = "PRIVATE-SERIAL"
MAC_TEXT = "aa:bb:cc:dd:ee:ff"
ADDRESS_TEXT = "192.168.1.50"
EV_SERIAL_TEXT = "EVSERIAL0001"


def _row(key: str) -> Row:
    register = next(
        register for register in device_registers(fit=DEVICE.fit) if register.key == key
    )
    return register.row


def _remembered_client() -> tuple[FakeClient, list[int]]:
    client = FakeClient()
    client.now = NOW - REGISTER_AGE
    private_words: list[int] = []
    for key in (
        "ethernet_mac_address",
        "ethernet_ip_address",
        "ethernet_gateway",
        "ev_serial_number",
    ):
        row = _row(key)
        words = [PRIVATE_WORD_BASE + len(private_words) + n for n in range(row.words)]
        private_words.extend(words)
        client.memory.record_answer(address=row.address, words=words)
    serial_words = [PRIVATE_WORD_BASE + 0x100 + n for n in range(SERIAL_WORD_COUNT)]
    private_words.extend(serial_words)
    client.memory.record_answer(address=SERIAL_ADDRESS, words=serial_words)
    mode = _row("operating_mode")
    client.memory.record_answer(address=mode.address, words=[2])
    client.memory.record_answer(address=0x7001, words=[0x0102])
    client.now = NOW - REGISTER_AGE + 1
    client.memory.record_failure(
        address=0x3024,
        count=32,
        function=FunctionCode.INPUT,
        outcome=FailureOutcome.EXCEPTION,
        exception_code=48,
    )
    client.memory.record_failure(
        address=0xA03C, count=32, outcome=FailureOutcome.TIMEOUT
    )
    client.now = NOW
    return client, private_words


async def test_diagnostics_show_the_serial_only_masked():
    coordinator = FakeCoordinator(set(), None)

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator))

    assert result["serial"] == "xxxxxIAL"


async def test_diagnostics_list_remembered_registers_by_key_and_failed_requests():
    client, _ = _remembered_client()
    coordinator = FakeCoordinator(set(), None)

    result = await async_get_config_entry_diagnostics(HASS, _entry(coordinator, client))

    snapshot = result["register_snapshot"]
    addresses = [int(entry["address"], 16) for entry in snapshot["registers"]]
    assert addresses == sorted(addresses)
    by_key = {entry["key"]: entry for entry in snapshot["registers"]}
    mode = _row("operating_mode")
    assert by_key["operating_mode"] == {
        "address": format(mode.address, "#06x"),
        "key": "operating_mode",
        "words": ["0x0002"],
        "age_seconds": REGISTER_AGE,
    }
    assert {
        "address": "0x7001",
        "key": None,
        "words": ["0x0102"],
        "age_seconds": REGISTER_AGE,
    } in snapshot["registers"]
    assert by_key["ethernet_mac_address"]["words"] == "**REDACTED**"
    assert by_key["ethernet_mac_address"]["address"] == format(
        _row("ethernet_mac_address").address, "#06x"
    )
    assert snapshot["failed"] == [
        {
            "address": "0x3024",
            "count": 32,
            "function_code": 4,
            "outcome": "exception",
            "exception_code": 48,
            "age_seconds": REGISTER_AGE - 1,
        },
        {
            "address": "0xa03c",
            "count": 32,
            "function_code": 3,
            "outcome": "timeout",
            "exception_code": None,
            "age_seconds": REGISTER_AGE - 1,
        },
    ]


PRODUCT_CODE = b"1020186900EU087700"
VERSION_WORDS = [0x0101, 0x0102, 0x0103, 0x0104, 0x0105, 0x0106]
VERSION_KEYS = [
    "display_software_version",
    "master_software_version",
    "slave_software_version",
    "display_hardware_version",
    "control_hardware_version",
    "power_hardware_version",
]


async def test_diagnostics_show_the_versions_in_full_and_the_product_code_masked():
    client = FakeClient()
    padded = PRODUCT_CODE.ljust(20, b"\0")
    product_code_words = [
        int.from_bytes(padded[index : index + 2], "big") for index in range(0, 20, 2)
    ]
    client.memory.record_answer(
        address=0x8F0D, words=[*product_code_words, *VERSION_WORDS]
    )
    coordinator = FakeCoordinator(set(), None)
    coordinator.device = HS3_DEVICE
    entry = _entry(coordinator, client)
    entry.runtime_data.device = HS3_DEVICE

    result = await async_get_config_entry_diagnostics(HASS, entry)

    by_key = {entry["key"]: entry for entry in result["register_snapshot"]["registers"]}
    assert by_key["product_code"]["words"] == "xxxxx700"
    assert [by_key[key]["words"] for key in VERSION_KEYS] == [
        [format(word, "#06x")] for word in VERSION_WORDS
    ]
    assert PRODUCT_CODE.decode() not in json.dumps(result)


async def test_diagnostics_list_a_refused_identity_block_among_the_failed_requests():
    client = FakeClient()
    client.memory.record_failure(
        address=0x8F0D, count=16, outcome=FailureOutcome.EXCEPTION, exception_code=2
    )

    result = await async_get_config_entry_diagnostics(
        HASS, _entry(FakeCoordinator(set(), None), client)
    )

    assert [
        (entry["address"], entry["count"], entry["exception_code"])
        for entry in result["register_snapshot"]["failed"]
    ] == [("0x8f0d", 16, 2)]


@pytest.mark.parametrize(
    "forbidden",
    [
        "private-host",
        SERIAL_TEXT,
        MAC_TEXT,
        ADDRESS_TEXT,
        EV_SERIAL_TEXT,
        "private-house",
        "Private group name",
    ],
)
async def test_nothing_that_identifies_the_system_is_in_the_whole_dump(forbidden):
    client, _ = _remembered_client()
    telemetry = Telemetry(
        values={
            "ethernet_mac_address": MAC_TEXT,
            "ethernet_ip_address": ADDRESS_TEXT,
            "ev_serial_number": EV_SERIAL_TEXT,
            "product_code": SERIAL_TEXT,
        }
    )
    entry = _entry(FakeCoordinator(set(), telemetry), client)
    entry.options = {"prefix": "private-house"}

    result = await async_get_config_entry_diagnostics(HASS, entry)

    assert forbidden.lower() not in json.dumps(result).lower()


async def test_no_word_of_a_private_register_or_the_serial_is_in_the_whole_dump():
    client, private_words = _remembered_client()

    result = await async_get_config_entry_diagnostics(
        HASS, _entry(FakeCoordinator(set(), None), client)
    )

    dump = json.dumps(result).lower()
    assert [
        format(word, "#06x") for word in private_words if format(word, "#06x") in dump
    ] == []
