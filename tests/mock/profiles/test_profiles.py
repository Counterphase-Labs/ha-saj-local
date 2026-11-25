from types import SimpleNamespace

import pytest

from saj_local_mock import profiles
from tests.mock.builders import make_scenario


@pytest.fixture(autouse=True)
def stubbed_models(monkeypatch):
    for name in ("hs3", "h2"):
        monkeypatch.setattr(
            profiles,
            name,
            SimpleNamespace(
                build_blocks=lambda *, scenario, name=name: (name, scenario),
                OVERRUN_CODE=f"{name}-overrun",
            ),
        )


MODEL_FAMILIES = [("hs3", "hs3"), ("hs3-one-phase", "hs3"), ("h2", "h2")]


@pytest.mark.parametrize(("model", "family"), MODEL_FAMILIES)
def test_blocks_are_built_by_the_profile_of_the_scenarios_model_family(model, family):
    scenario = make_scenario(model=model)

    assert profiles.build_blocks(scenario=scenario) == (family, scenario)


@pytest.mark.parametrize(("model", "family"), MODEL_FAMILIES)
def test_the_overrun_exception_belongs_to_the_model_family(model, family):
    assert (
        profiles.overrun_code(scenario=make_scenario(model=model))
        == f"{family}-overrun"
    )
