import pytest

from saj_local_mock.models import H2, HS3, HS3_ONE_PHASE, MODELS


def test_the_one_phase_hs3_reports_type_0x1410_at_5000_w_on_one_phase_and_two_strings():
    spec = MODELS[HS3_ONE_PHASE]

    assert spec.device_type == 0x1410
    assert spec.rated_powers_w == (5000,)
    assert spec.default_rated_power_w == 5000
    assert spec.phases == 1
    assert spec.max_pv_strings == 2


def test_the_three_phase_hs3_keeps_type_0x1610_and_the_h2_its_own_type():
    assert MODELS[HS3].device_type == 0x1610
    assert MODELS[HS3].phases == 3
    assert MODELS[H2].device_type == 0x005A


def test_both_hs3_models_belong_to_the_hs3_family():
    assert MODELS[HS3].family == MODELS[HS3_ONE_PHASE].family == HS3
    assert MODELS[H2].family == H2


@pytest.mark.parametrize("name", [HS3, HS3_ONE_PHASE, H2])
def test_each_model_exists_under_its_own_name_with_a_rating_it_supports(name):
    spec = MODELS[name]

    assert spec.name == name
    assert spec.default_rated_power_w in spec.rated_powers_w
    assert spec.phases in {1, 3}


def test_only_the_three_phase_model_supports_the_ev_charger():
    assert MODELS[HS3].supports_ev_charger
    assert not MODELS[H2].supports_ev_charger


def test_the_models_have_distinct_device_types_and_serials():
    assert len({spec.device_type for spec in MODELS.values()}) == len(MODELS)
    assert len({spec.default_serial_number for spec in MODELS.values()}) == len(MODELS)
