"""Read only trip fields from OCR boxes. Never return raw OCR or passenger identifiers."""

import re
import unicodedata
from dataclasses import dataclass
from datetime import date
from typing import Literal

from pydantic import BaseModel

from .navigation.t2 import graph


class TicketFields(BaseModel):
    flight_number: str | None = None
    flight_date: str | None = None
    origin: str | None = None
    destination: str | None = None
    terminal: str | None = None
    gate: str | None = None
    seat: str | None = None
    boarding_time: str | None = None
    departure_time: str | None = None
    cutoff_time: str | None = None


class ScanResult(BaseModel):
    fields: TicketFields
    gate_ref: str | None
    cutoff_at: str | None
    warnings: list[str]
    status: Literal["review", "incompatible", "ambiguous"]


@dataclass(frozen=True)
class Box:
    x: float
    y: float
    width: float
    height: float
    text: str


def normalize(value: str) -> str:
    return re.sub(r"\s+", "", unicodedata.normalize("NFKC", value).upper())


# Match specific labels before shorter ones ("GATE CLOSES" before "GATE").
LABELS = {
    "cutoff_time": (
        r"登机口?(?:截止|结束|关闭|最晚)(?:时间)?|(?:截止|最晚)登机(?:时间)?"
        r"|GATECLOS(?:ES|ING|E)(?:AT|TIME)?|BOARDING(?:CLOSES|ENDS|CUTOFF|DEADLINE)(?:AT|TIME)?"
    ),
    "boarding_time": r"登机(?:时间|时刻)|开始登机|BOARDING(?:TIME|AT)?(?!PASS)",
    "departure_time": r"(?:计划|预计)?起飞(?:时间|时刻)?|出发时间|DEPARTURE(?:TIME)?|DEPARTS|DEPTIME|STD",
    "flight_date": r"(?:出发|乘机|航班)?日期|(?:FLIGHT|TRAVEL)?DATE",
    "flight_number": r"航班(?:号码|编号|号)?|FLIGHT(?:NO\.?|NUMBER)?|FLT(?:NO\.?)?",
    "terminal": r"出发航站楼|航站楼|TERMINAL|TERM\b",
    "gate": r"登机口(?:号)?|GATE(?:NO\.?)?",
    "seat": r"座位(?:号)?|SEAT(?:NO\.?)?",
    "origin": r"出发地|始发地|出发机场|FROM|ORIGIN",
    "destination": r"目的地|到达机场|DESTINATION|TO",
}
LABEL = re.compile("|".join(f"(?P<{key}>{value})" for key, value in LABELS.items()))
CLOCK = re.compile(
    r"([01]?\d|2[0-3])[:.点时]([0-5]\d)分?(AM|PM)?(?!\d)|([01]\d|2[0-3])([0-5]\d)(?!\d)"
)
FLIGHT = re.compile(r"(?<![A-Z0-9])([A-Z]{2}|[0-9][A-Z])(\d{2,4})(?![A-Z0-9])")
GATE = re.compile(r"[A-Z]{1,2}\d{1,3}[A-Z]?(?![0-9A-Z])")
TERMINAL = re.compile(r"T([1-9])(?!\d)")
MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
DATE = re.compile(
    r"(?<!\d)(20\d{2})[-./年](\d{1,2})[-./月](\d{1,2})日?(?!\d)"
    r"|(?<!\d)(20\d{2})(\d\d)(\d\d)(?!\d)"
    r"|(?<!\d)(\d{1,2})[-/]?(" + "|".join(MONTHS) + r")(?:[-/,]?(20\d{2}))?(?!\d)"
    r"|(?<!\d)(\d{1,2})月(\d{1,2})日"
)
AIRPORTS = {
    "广州白云": "CAN",
    "上海虹桥": "SHA",
    "上海浦东": "PVG",
    "北京首都": "PEK",
    "北京大兴": "PKX",
    "深圳宝安": "SZX",
    "成都天府": "TFU",
    "杭州萧山": "HGH",
    "GUANGZHOUBAIYUN": "CAN",
}


def flight_date(text):
    m = DATE.search(text)
    if not m:
        return None
    year, month, day, y, mo, d, eng_day, eng_month, eng_year, cn_month, cn_day = m.groups()
    if y:
        year, month, day = y, mo, d
    elif eng_day:
        year, month, day = eng_year, MONTHS.index(eng_month) + 1, eng_day
    elif cn_month:
        month, day = cn_month, cn_day
    try:
        result = date(int(year or 2000), int(month), int(day)).isoformat()
        return result if year else result[5:]
    except ValueError:
        return None


def field_value(key, text):
    text = text.lstrip(":：.-#|/·")
    if key.endswith("_time"):
        if DATE.match(text):
            return None
        m = CLOCK.match(text)
        if m:
            hour, minute, period, hh, mm = m.groups()
            h = int(hour or hh)
            if period:
                if not 1 <= h <= 12:
                    return None
                h = h % 12 + (12 if period == "PM" else 0)
            return f"{h:02}:{minute or mm}"
    if key == "flight_date":
        return flight_date(text)
    if key in {"origin", "destination"}:
        for name, code in AIRPORTS.items():
            if name in text:
                return code
        m = re.match(r"([A-Z]{3})(?:T\d)?(?:$|[^A-Z])", text)
        if m:
            return m[1]
    if key == "terminal":
        m = re.match(r"T?([1-9])(?!\d)", text)
        if m:
            return "T" + m[1]
    if key == "seat":
        m = re.match(r"\d{1,3}[A-K]\b", text)
        if m:
            return m[0]
    if key == "gate":
        m = GATE.match(text)
        if m:
            return m[0]
    if key == "flight_number":
        m = re.match(r"(?:[A-Z][A-Z0-9]|\d[A-Z])\d{1,4}(?!\d)", text)
        if m:
            return m[0]
    return None


def adjacent(label, boxes, key):
    """Allow aligned value cells below or beside a label, never skip a nearer row."""
    candidates = []
    for cell in boxes:
        if cell is label:
            continue
        h = max(label.height, cell.height, 1)
        dy = (cell.y - label.y) / h
        gap = (cell.x - label.x - label.width) / h
        dx = (
            min(abs(cell.x - label.x), abs(cell.x + cell.width / 2 - label.x - label.width / 2)) / h
        )
        if 0.55 < dy <= 3.6 and dx < 1.55:
            candidates.append((dy + dx, cell.text))
        elif abs(dy) < 0.48 and -0.15 <= gap <= 3.5:
            candidates.append((gap + abs(dy), cell.text))
    if candidates:
        return field_value(key, min(candidates)[1])
    return None


def extract(boxes: list[Box]) -> TicketFields:
    found = {key: set() for key in LABELS}
    dates, flights, terminals, airports = set(), set(), set(), []
    for cell in sorted(boxes, key=lambda b: (round(b.y / 25), b.x)):
        text = cell.text
        if re.search(
            r"乘机人|姓名|证件|机票号|票号|订单号|PASSENGER|TICKETNO|PNR|BOOKINGREF", text
        ):
            continue
        other_date = re.search(r"出票|签发|打印|购买|ISSUE|PRINT|BIRTH|到达日期|ARRIVAL", text)
        labels = list(LABEL.finditer(text))
        for i, match in enumerate(labels):
            key = match.lastgroup
            if key == "flight_date" and other_date:
                continue
            tail = text[match.end() : labels[i + 1].start() if i + 1 < len(labels) else None]
            value = field_value(key, tail)
            if not value and not tail.strip(":.-#|/·") and i == len(labels) - 1:
                value = adjacent(cell, boxes, key)
            if value:
                found[key].add(value)
                if key == "origin" and (terminal := TERMINAL.search(tail)):
                    found["terminal"].add(terminal[0])
        # Unlabelled flight numbers and dates occur on mobile itinerary screenshots.
        if not other_date and (day := flight_date(text)):
            dates.add(day)
        if not labels:
            for m in FLIGHT.finditer(text):
                flights.add(m[0])
            if m := re.fullmatch(r"T[1-9]", text):
                terminals.add(m[0])
            for name, code in AIRPORTS.items():
                if name in text:
                    airports.append((cell, code))
                    break
            else:
                if re.fullmatch(r"[A-Z]{3}(?:T[1-9])?", text) and text not in MONTHS:
                    airports.append((cell, text[:3]))
            pair = re.fullmatch(r"([A-Z]{3})(?:→|->|[-–—])([A-Z]{3})", text)
            if pair:
                found["origin"].add(pair[1])
                found["destination"].add(pair[2])
    if len(airports) == 1 and (terminal := TERMINAL.search(airports[0][0].text)):
        terminals.add(terminal[0])
    if len(airports) == 2:
        first, second = airports
        if abs(first[0].y - second[0].y) < max(first[0].height, second[0].height):
            first, second = sorted(airports, key=lambda entry: entry[0].x)
        found["origin"].add(first[1])
        found["destination"].add(second[1])
        if match := TERMINAL.search(first[0].text):
            found["terminal"].add(match[0])
    found["flight_number"] |= flights
    found["flight_date"] = found["flight_date"] or dates
    found["terminal"] = found["terminal"] or terminals
    if any(
        len(found[key]) > 1
        for key in ("flight_number", "gate", "terminal", "origin", "destination")
    ):
        raise ValueError("multiple tickets")
    return TicketFields(
        **{key: next(iter(values)) if len(values) == 1 else None for key, values in found.items()}
    )


def review(boxes: list[Box]) -> ScanResult:
    try:
        fields = extract(boxes)
    except ValueError:
        return ScanResult(
            fields=TicketFields(),
            gate_ref=None,
            cutoff_at=None,
            status="ambiguous",
            warnings=["票面航段信息有冲突，请裁剪到同一航段再上传。"],
        )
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
        for pier in graph()["piers"]:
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
