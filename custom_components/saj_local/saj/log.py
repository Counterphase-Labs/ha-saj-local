from __future__ import annotations

import logging
import re
from typing import TYPE_CHECKING, Any

if TYPE_CHECKING:
    from collections.abc import Sequence

PRODUCT_CODE_KEY = "product_code"
WORD_BYTES = 2
SERIAL_MASK = "xxxxx"
SERIAL_VISIBLE_CHARACTERS = 3
LOG_CALLER_STACKLEVEL = 2


def mask_serial(*, serial: str) -> str:
    if len(serial) <= SERIAL_VISIBLE_CHARACTERS:
        return SERIAL_MASK
    return SERIAL_MASK + serial[-SERIAL_VISIBLE_CHARACTERS:]


def mask_product_code(*, words: Sequence[int]) -> str:
    raw = b"".join(word.to_bytes(WORD_BYTES, "big") for word in words)
    return mask_serial(serial=raw.rstrip(b"\x00").decode("ascii", errors="replace"))


def system_label(*, title: str, serial: str | None) -> str:
    if not serial:
        return title
    masked = mask_serial(serial=serial)
    in_title = re.compile(re.escape(serial), re.IGNORECASE)
    if in_title.search(title):
        return in_title.sub(masked, title)
    return f"{title} ({masked})" if title else masked


class LabelledLogger(logging.LoggerAdapter[logging.Logger]):
    def __init__(self, *, logger: logging.Logger, label: str) -> None:
        super().__init__(logger, {})
        self.prefix = f"{label}: "
        self._escaped_prefix = self.prefix.replace("%", "%%")

    def log(self, level: int, msg: object, *args: object, **kwargs: Any) -> None:
        if not self.isEnabledFor(level):
            return
        prefix = self._escaped_prefix if args else self.prefix
        kwargs.setdefault("stacklevel", LOG_CALLER_STACKLEVEL)
        labelled = prefix + str(msg)
        self.logger.log(level, labelled, *args, **kwargs)
