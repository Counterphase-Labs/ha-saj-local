from __future__ import annotations

from typing import TYPE_CHECKING

from .saj.estimator import BATTERY_POWER
from .saj.schedule import MIN_INTERVAL

if TYPE_CHECKING:
    from collections.abc import Collection, Iterable

    from .saj.schedule import Cadence

AGE_LIMIT_INTERVALS = 2
FAILED_ATTEMPTS_LIMIT = 2
EXPIRY_SLACK_SECONDS = 0.01


class Availability:
    def __init__(
        self,
        *,
        cadences: Iterable[Cadence],
        default_interval: int,
        estimate_keys: Collection[str],
    ) -> None:
        cadences = tuple(cadences)
        self._intervals = {
            key: cadence.interval for cadence in cadences for key in cadence.keys
        }
        self._default_interval = default_interval
        self._shortest_interval = min(
            (cadence.interval for cadence in cadences), default=MIN_INTERVAL
        )
        self._estimate_keys = frozenset(estimate_keys)
        self._read_at: dict[str, float] = {}
        self._failed_attempts: dict[str, int] = {}
        self._poll_read_at: float | None = None
        self._failed_polls = 0
        self.expired: frozenset[str] = frozenset()
        self.system_expired = False

    @property
    def has_good_poll(self) -> bool:
        return self._poll_read_at is not None

    def succeeded(self, *, now: float, read: Collection[str]) -> None:
        self._poll_read_at = now
        self._failed_polls = 0
        for key in read:
            self._read_at[key] = now
            self._failed_attempts[key] = 0

    def failed(self, *, attempted: Collection[str]) -> None:
        self._failed_polls += 1
        for key in attempted:
            self._failed_attempts[key] = self._failed_attempts.get(key, 0) + 1

    def reset(self) -> None:
        self._read_at = {}
        self._failed_attempts = {}
        self._poll_read_at = None
        self._failed_polls = 0
        self.expired = frozenset()
        self.system_expired = False

    def evaluate(self, *, now: float) -> None:
        self.expired = frozenset(
            key
            for key in self._tracked()
            if self._is_late(deadline=self._deadline(key=key), now=now)
        )
        self.system_expired = self._is_late(deadline=self._system_deadline(), now=now)

    def next_expiry(self, *, now: float) -> float | None:
        deadlines = (
            *(self._deadline(key=key) for key in self._read_at),
            self._system_deadline(),
        )
        return min(
            (
                deadline
                for deadline in deadlines
                if deadline is not None and deadline >= now
            ),
            default=None,
        )

    def _tracked(self) -> Iterable[str]:
        if BATTERY_POWER in self._read_at:
            return (*self._read_at, *self._estimate_keys)
        return tuple(self._read_at)

    def _deadline(self, *, key: str) -> float | None:
        source = BATTERY_POWER if key in self._estimate_keys else key
        if self._failed_attempts.get(source, 0) < FAILED_ATTEMPTS_LIMIT:
            return None
        interval = self._intervals.get(source, self._default_interval)
        return self._read_at[source] + AGE_LIMIT_INTERVALS * interval

    def _system_deadline(self) -> float | None:
        if self._poll_read_at is None or self._failed_polls < FAILED_ATTEMPTS_LIMIT:
            return None
        return self._poll_read_at + AGE_LIMIT_INTERVALS * self._shortest_interval

    @staticmethod
    def _is_late(*, deadline: float | None, now: float) -> bool:
        return deadline is not None and now > deadline
