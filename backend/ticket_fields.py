"""Validate a structured vision response before proposing any form values."""

import re
import unicodedata
from collections.abc import Iterable
from datetime import date
from typing import Literal

from pydantic import BaseModel, ConfigDict, ValidationInfo, field_validator

# The model must supply every key, using null for anything it cannot read.
# Constrain the returned values to flight data, even if an image contains instructions.
CODES = {
    "flight_number": r"(?:[A-Z][A-Z0-9]|[0-9][A-Z])[0-9]{1,4}",
    "origin": r"[A-Z]{3}",
    "destination": r"[A-Z]{3}",
    "terminal": r"T[1-9][0-9]?[A-Z]?",
    "gate": r"[A-Z]{1,2}[0-9]{1,3}[A-Z]?",
    "seat": r"[0-9]{1,3}[A-Z]",
}


class TicketFields(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)

    flight_number: str | None
    flight_date: str | None
    origin: str | None
    destination: str | None
    terminal: str | None
    gate: str | None
    seat: str | None
    boarding_time: str | None
    departure_time: str | None
    cutoff_time: str | None

    @field_validator("*")
    @classmethod
    def clean(cls, value: str | None, info: ValidationInfo) -> str | None:
        if value is None:
            return None
        value = "".join(unicodedata.normalize("NFKC", value).upper().split())
        key = info.field_name
        if key == "flight_date":
            if not re.fullmatch(r"(?:20[0-9]{2}-)?[0-9]{2}-[0-9]{2}", value):
                return None
            try:
                date.fromisoformat("2000-" + value if len(value) == 5 else value)
            except ValueError:
                return None
            return value
        if key.endswith("_time"):
            return value if re.fullmatch(r"(?:[01][0-9]|2[0-3]):[0-5][0-9]", value) else None
        if key == "terminal" and value.isdigit():
            value = "T" + value
        if not re.fullmatch(CODES[key], value):
            if key in {"origin", "destination", "terminal"}:
                # Don't treat an invalid departure as a missing one and suggest a T2 route.
                raise ValueError("Invalid airport or terminal")
            return None
        return value


class Reading(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)

    status: Literal["single", "ambiguous", "unreadable"]
    fields: TicketFields


class ScanResult(BaseModel):
    fields: TicketFields
    gate_ref: str | None
    cutoff_at: str | None
    warnings: list[str]
    status: Literal["review", "incompatible", "ambiguous"]


def review(reading: Reading, piers: Iterable[str]) -> ScanResult | None:
    if reading.status == "ambiguous":
        return ScanResult(
            fields=TicketFields(**dict.fromkeys(TicketFields.model_fields)),
            gate_ref=None,
            cutoff_at=None,
            status="ambiguous",
            warnings=["票面航段信息有冲突，请裁剪到同一航段再上传。"],
        )
    fields = reading.fields
    if reading.status == "unreadable" or not (
        fields.flight_number
        or fields.gate
        or fields.cutoff_time
        or (fields.flight_date and (fields.origin or fields.departure_time or fields.boarding_time))
    ):
        return None
    warnings = []
    mismatch = (
        (fields.origin and fields.origin != "CAN")
        or (fields.terminal and fields.terminal != "T2")
        or fields.destination == "CAN"
    )
    if mismatch:
        warnings.append("票面可能不是广州白云 T2 出发，请核对出发机场和航站楼。未自动填入。")
    elif not fields.origin or not fields.terminal:
        warnings.append("请确认从广州白云 T2 出发。")
    gate_ref = None
    if fields.gate:
        for pier in piers:
            ref = pier.split("/")[0]
            if fields.gate in {
                part if not part.isdigit() else ref[0] + part for part in ref.split(",")
            }:
                gate_ref = ref
                break
    if not gate_ref:
        warnings.append("登机口未识别或未收录，请按机场航班屏核对。")
    cutoff = None
    day = fields.flight_date
    if not fields.cutoff_time:
        warnings.append("请补填登机截止时间，登机时间和起飞时间不能代替。")
    elif (
        not day
        or len(day) != 10
        or (fields.departure_time and fields.cutoff_time > fields.departure_time)
        or (fields.boarding_time and fields.cutoff_time < fields.boarding_time)
    ):
        warnings.append("日期不完整或时间顺序异常，请核实截止日期和时间。")
    else:
        cutoff = day + "T" + fields.cutoff_time
    return ScanResult(
        fields=fields,
        warnings=warnings,
        gate_ref=None if mismatch else gate_ref,
        cutoff_at=None if mismatch else cutoff,
        status="incompatible" if mismatch else "review",
    )
