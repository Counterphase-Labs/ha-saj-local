import logging
from types import SimpleNamespace

import pytest

from custom_components.saj_local import phases as phases_module
from custom_components.saj_local.phases import remove_phase_entities

DEVICE = SimpleNamespace(fit="the fit")
ENTRY = SimpleNamespace(entry_id="entry-1", title="Roof inverter", unique_id="SERIAL-1")
LABEL = "Roof inverter (xxxxxL-1)"


class FakeRegistry:
    def __init__(self, *, failing: frozenset[str] = frozenset()) -> None:
        self.removed: list[str] = []
        self.failing = failing

    def async_remove(self, entity_id: str) -> None:
        if entity_id in self.failing:
            message = "refused"
            raise KeyError(message)
        self.removed.append(entity_id)


def _registered(*keys: str) -> dict[str, SimpleNamespace]:
    return {key: SimpleNamespace(entity_id=f"sensor.saj_{key}") for key in keys}


def _install(
    monkeypatch, *, registry: FakeRegistry, registered: dict, absent: frozenset[str]
) -> None:
    monkeypatch.setattr(
        phases_module, "er", SimpleNamespace(async_get=lambda _hass: registry)
    )
    monkeypatch.setattr(
        phases_module, "installation_entities", lambda **_: dict(registered)
    )

    def phase_absent_keys(*, fit):
        assert fit == DEVICE.fit
        return absent

    monkeypatch.setattr(phases_module, "phase_absent_keys", phase_absent_keys)


def test_only_the_registered_entities_of_missing_phases_are_removed(monkeypatch):
    registry = FakeRegistry()
    _install(
        monkeypatch,
        registry=registry,
        registered=_registered("grid_l1_power", "grid_l2_power", "grid_l3_power"),
        absent=frozenset({"grid_l2_power", "grid_l3_power", "grid_l2_never_added"}),
    )

    remove_phase_entities(hass=None, entry=ENTRY, device=DEVICE)

    assert sorted(registry.removed) == [
        "sensor.saj_grid_l2_power",
        "sensor.saj_grid_l3_power",
    ]


def test_nothing_is_removed_when_the_device_has_every_phase(monkeypatch):
    registry = FakeRegistry()
    _install(
        monkeypatch,
        registry=registry,
        registered=_registered("grid_l1_power", "grid_l2_power"),
        absent=frozenset(),
    )

    remove_phase_entities(hass=None, entry=ENTRY, device=DEVICE)

    assert registry.removed == []


@pytest.mark.parametrize("failing", ["sensor.saj_grid_l2_power"])
def test_a_failed_removal_is_logged_with_the_entity_and_the_others_go_on(
    monkeypatch, caplog, failing
):
    registry = FakeRegistry(failing=frozenset({failing}))
    _install(
        monkeypatch,
        registry=registry,
        registered=_registered("grid_l2_power", "grid_l3_power"),
        absent=frozenset({"grid_l2_power", "grid_l3_power"}),
    )

    with caplog.at_level(logging.DEBUG, logger=phases_module.__name__):
        remove_phase_entities(hass=None, entry=ENTRY, device=DEVICE)

    assert registry.removed == ["sensor.saj_grid_l3_power"]
    assert [record.getMessage() for record in caplog.records] == [
        (
            f"{LABEL}: Entity {failing} of a phase this inverter does not have "
            "could not be removed"
        )
    ]
