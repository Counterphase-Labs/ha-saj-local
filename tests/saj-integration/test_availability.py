import pytest

from custom_components.saj_local.availability import (
    AGE_LIMIT_INTERVALS,
    Availability,
)
from custom_components.saj_local.saj.schedule import MIN_INTERVAL, Cadence

START = 1000.0
FAST_INTERVAL = 10
SLOW_INTERVAL = 60
DEFAULT_INTERVAL = 30
FAST = "fast_reading"
SLOW = "slow_reading"
UNGROUPED = "ungrouped_reading"
BATTERY_POWER = "battery_power"
ESTIMATE = "battery_time_to_full"
FAST_LIMIT = AGE_LIMIT_INTERVALS * FAST_INTERVAL
SLOW_LIMIT = AGE_LIMIT_INTERVALS * SLOW_INTERVAL
DEFAULT_LIMIT = AGE_LIMIT_INTERVALS * DEFAULT_INTERVAL


def _availability() -> Availability:
    return Availability(
        cadences=(
            Cadence(interval=FAST_INTERVAL, keys=frozenset({FAST, BATTERY_POWER})),
            Cadence(interval=SLOW_INTERVAL, keys=frozenset({SLOW})),
        ),
        default_interval=DEFAULT_INTERVAL,
        estimate_keys={ESTIMATE},
    )


def _after_a_good_poll(*, read=(FAST, SLOW, UNGROUPED, BATTERY_POWER)):
    availability = _availability()
    availability.succeeded(now=START, read=read)
    return availability


def _fail(availability: Availability, *, at: float, attempted, times: int = 1) -> None:
    for _ in range(times):
        availability.failed(attempted=attempted)
    availability.evaluate(now=at)


def test_nothing_is_expired_before_any_poll_and_there_is_no_good_poll():
    availability = _availability()
    availability.evaluate(now=START)

    assert not availability.has_good_poll
    assert availability.expired == frozenset()
    assert availability.system_expired is False
    assert availability.next_expiry(now=START) is None


def test_a_good_poll_is_remembered_and_expires_nothing():
    availability = _after_a_good_poll()
    availability.evaluate(now=START + 10_000)

    assert availability.has_good_poll
    assert availability.expired == frozenset()
    assert availability.system_expired is False


@pytest.mark.parametrize(
    ("failed_attempts", "age", "expired"),
    [
        (1, FAST_LIMIT + 100, False),
        (2, FAST_LIMIT - 1, False),
        (2, FAST_LIMIT, False),
        (2, FAST_LIMIT + 1, True),
        (5, FAST_LIMIT + 1, True),
    ],
)
def test_a_reading_expires_only_when_it_is_old_and_attempts_failed_twice(
    failed_attempts, age, expired
):
    availability = _after_a_good_poll()

    _fail(availability, at=START + age, attempted={FAST}, times=failed_attempts)

    assert (FAST in availability.expired) is expired


@pytest.mark.parametrize(
    ("key", "limit"),
    [(FAST, FAST_LIMIT), (SLOW, SLOW_LIMIT), (UNGROUPED, DEFAULT_LIMIT)],
)
def test_the_age_limit_is_two_of_the_intervals_of_the_group_or_the_default(key, limit):
    availability = _after_a_good_poll()

    _fail(availability, at=START + limit, attempted={key}, times=2)
    assert key not in availability.expired
    availability.evaluate(now=START + limit + 1)

    assert key in availability.expired


def test_a_failed_attempt_counts_only_for_the_keys_it_included():
    availability = _after_a_good_poll()

    _fail(availability, at=START + SLOW_LIMIT + 1, attempted={FAST}, times=3)

    assert availability.expired == frozenset({FAST})


def test_the_estimates_follow_the_battery_power_reading():
    availability = _after_a_good_poll()

    _fail(availability, at=START + FAST_LIMIT + 1, attempted={BATTERY_POWER}, times=2)

    assert availability.expired == frozenset({BATTERY_POWER, ESTIMATE})


def test_the_estimates_stay_while_the_battery_power_reading_is_inside_its_limit():
    availability = _after_a_good_poll()

    _fail(availability, at=START + FAST_LIMIT - 1, attempted={BATTERY_POWER}, times=2)

    assert availability.expired == frozenset()


def test_the_estimates_are_not_tracked_before_the_battery_power_was_read():
    availability = _after_a_good_poll(read={FAST})

    _fail(availability, at=START + 1_000, attempted={FAST, BATTERY_POWER}, times=2)

    assert availability.expired == frozenset({FAST})


@pytest.mark.parametrize(
    ("failed_polls", "age", "expired"),
    [
        (1, FAST_LIMIT + 100, False),
        (2, FAST_LIMIT, False),
        (2, FAST_LIMIT + 1, True),
    ],
)
def test_the_system_rule_uses_the_shortest_interval_and_two_failed_polls(
    failed_polls, age, expired
):
    availability = _after_a_good_poll()

    _fail(availability, at=START + age, attempted=(), times=failed_polls)

    assert availability.system_expired is expired


def test_the_system_rule_falls_back_to_the_minimum_interval_without_cadences():
    availability = Availability(cadences=(), default_interval=60, estimate_keys=())
    availability.succeeded(now=START, read=())

    _fail(
        availability,
        at=START + AGE_LIMIT_INTERVALS * MIN_INTERVAL + 1,
        attempted=(),
        times=2,
    )

    assert availability.system_expired is True


def test_a_good_poll_restores_what_expired_and_resets_the_counts():
    availability = _after_a_good_poll()
    _fail(availability, at=START + 500, attempted={FAST, BATTERY_POWER}, times=2)
    assert availability.expired
    assert availability.system_expired

    availability.succeeded(now=START + 510, read={FAST, BATTERY_POWER})
    availability.evaluate(now=START + 510)
    _fail(availability, at=START + 600, attempted={FAST, BATTERY_POWER})

    assert availability.expired == frozenset()
    assert availability.system_expired is False


def test_a_good_poll_does_not_restore_a_reading_it_did_not_read():
    availability = _after_a_good_poll()
    _fail(availability, at=START + 500, attempted={FAST, SLOW}, times=2)

    availability.succeeded(now=START + 510, read={FAST})
    availability.evaluate(now=START + 510)

    assert availability.expired == frozenset({SLOW})


def test_reset_forgets_every_reading_and_the_good_poll():
    availability = _after_a_good_poll()
    _fail(availability, at=START + 500, attempted={FAST}, times=2)

    availability.reset()

    assert not availability.has_good_poll
    assert availability.expired == frozenset()
    assert availability.system_expired is False
    assert availability.next_expiry(now=START + 500) is None


def test_the_next_expiry_is_the_earliest_deadline_of_a_reading_with_two_failures():
    availability = _after_a_good_poll()

    _fail(availability, at=START + 1, attempted={FAST, SLOW}, times=2)

    assert availability.next_expiry(now=START + 1) == START + FAST_LIMIT


def test_a_reading_with_one_failed_attempt_has_no_expiry_yet():
    availability = _after_a_good_poll()

    _fail(availability, at=START + 1, attempted={FAST, SLOW})

    assert availability.next_expiry(now=START + 1) is None


def test_the_next_expiry_includes_the_system_rule_and_skips_passed_deadlines():
    availability = _after_a_good_poll(read={FAST, SLOW})
    _fail(availability, at=START + 1, attempted={SLOW}, times=2)
    availability.evaluate(now=START + FAST_LIMIT)

    assert availability.next_expiry(now=START + FAST_LIMIT) == START + FAST_LIMIT
    assert availability.next_expiry(now=START + FAST_LIMIT + 1) == START + SLOW_LIMIT
    assert availability.next_expiry(now=START + SLOW_LIMIT + 1) is None
