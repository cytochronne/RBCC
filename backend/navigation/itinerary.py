"""Translate a terminal graph into PAJP tasks, then map its events back to GLB legs.

Checkpoints are mandatory visits with zero dwell. The manifest supplies geometry
and traversal costs, not queue estimates, security processing or boarding times.
"""

from collections.abc import Sequence
from datetime import UTC, datetime, timedelta, timezone
from itertools import product
from math import floor
from typing import Literal

from fastapi import HTTPException
from pydantic import Field, model_validator

from algorithms import handoff
from algorithms.optimizer import seconds

from .models import Data, Entry, Gate, Id, IndoorLeg, Label, Leg, Manifest

_LOCAL = timezone(timedelta(hours=8))  # Guangzhou operating hours
_DAY = 24 * 3600


class ShopStop(Data):
    """A server-resolved selection. Clients cannot supply shop nodes or hours."""

    id: Id
    name: Label
    node: Id
    duration_min: int = Field(ge=1, le=180)
    required: bool = False
    # A shop on the public side belongs between two controls. A dedicated
    # service pose must not become a shortcut through an unselected visit.
    before_checkpoint: Id | None = None
    visit_only: bool = False
    opens: str = Field(default="00:00", pattern=r"^(?:[01][0-9]|2[0-3]):[0-5][0-9]$")
    closes: str = Field(default="24:00", pattern=r"^(?:(?:[01][0-9]|2[0-3]):[0-5][0-9]|24:00)$")
    open: bool = True

    @model_validator(mode="after")
    def check_window(self):
        if self.opens == self.closes:
            raise ValueError("Use 00:00–24:00 for all-day availability.")
        return self


class Visit(Data):
    id: Id
    name: Label
    node: Id
    required: bool
    arrival_at: datetime
    start_at: datetime
    end_at: datetime
    duration_s: int


class Excluded(Data):
    id: Id
    reason: str


class Schedule(Data):
    solver: Literal["PAJP"] = "PAJP"
    status: Literal["ok", "tight", "late"]
    plan_version: str
    search_limited: bool
    arrival_at: datetime
    margin_s: int | None
    elapsed_s: int
    dwell_s: int
    opening_wait_s: int
    visits: list[Visit]
    excluded: list[Excluded]


def _edges(edges, controlled):
    # Router guards service edges by destination. Split both-way edges so a
    # guard on entry never prevents leaving the just-completed checkpoint.
    for edge in edges:
        if not edge.open:
            continue
        directions = [(edge.src, edge.dst)]
        if edge.both:
            directions.append((edge.dst, edge.src))
        for src, dst in directions:
            yield dict(
                id=edge.id, src=src, dst=dst, metres=edge.distance_m, extra=edge.extra_s,
                kind="service" if dst in controlled else edge.kind,
                guard=dst if dst in controlled else None, step_free=edge.step_free,
                condition=None, both=False,
            )


def _windows(stop, start_s, deadline):
    """PAJP accepts one interval per activity. A 24h trip can span two openings."""
    if stop.opens == "00:00" and stop.closes == "24:00":
        return [None]

    def stamp(s):
        return f"{s // 3600:02}:{s // 60 % 60:02}"

    opening, closing = seconds(stop.opens), seconds(stop.closes)
    if closing < opening:
        if start_s < closing:
            opening -= _DAY  # Already open since yesterday.
        else:
            closing += _DAY
    windows = [{"start": stamp(max(0, opening)), "end": stamp(closing)}]
    if deadline is not None and opening + _DAY < deadline:
        if start_s + stop.duration_min * 60 > closing:
            windows.clear()
        windows.append({"start": stamp(opening + _DAY), "end": stamp(closing + _DAY)})
    return windows


def _solve_windows(request, windows):
    """Keep the original deadline/buffer, utility, then ETA ranking across days."""
    profile = request["journey"]["profile"]
    activities = profile["activities"]
    choices = {a["id"]: windows[a["id"]] for a in activities if a["id"] in windows}

    def rank(plan):
        if plan["status"] in {"blocked", "needs_info"}:
            return (1,)
        return (
            0, plan["buffer_gap_s"], len(plan["excluded_activities"]),
            plan["steps"][-1]["end"], plan["walk_m"],
            sum(x["reason"] == "NO_FEASIBLE_ROUTE" for x in plan["excluded_activities"]),
        )

    best = None
    next_opening = min(
        (seconds(periods[1]["start"]) for periods in choices.values() if len(periods) > 1),
        default=float("inf"),
    )
    seen = set()
    # At most two choices per shop (five shops maximum). Try today's hours
    # first. Most plans fit without needing any second-day search.
    for option in product(*choices.values()):
        periods = dict(zip(choices, option))
        # Equal visits at one waypoint are interchangeable. With five identical
        # requests only six splits (0–5 visits today) need a PAJP solve.
        if next_opening < float("inf"):
            signature = tuple(sorted(
                (a["facility_id"], a["required"], a["duration_min"], window["start"], window["end"])
                for a in activities if (window := periods.get(a["id"]))
            ))
            if signature in seen:
                continue
            seen.add(signature)
        profile["activities"] = [dict(a, time_window=periods.get(a["id"])) for a in activities]
        candidate = handoff.solve(request)
        if best is None or rank(candidate) < rank(best):
            best = candidate
        if (
            candidate["status"] == "ok" and not candidate["excluded_activities"]
            and candidate["steps"][-1]["end"] <= next_opening
        ):
            break
    return best


def _activity(key, kind, node, previous, *, minutes=0, required=True):
    return dict(
        id=key, type=kind, facility_id=node, required=required,
        duration_min=minutes, min_duration_min=minutes, priority=1,
        after=[previous] if previous else [], before=[], can_overlap=False,
    )


def _segments(pack, events):
    edges = {edge.id: edge for edge in pack.edges}
    for event in events:
        if event["kind"] != "move":
            continue
        edge = edges[event["edge_id"]]
        src, dst = event["src"], event["dst"]
        a, b = pack.nodes[src], pack.nodes[dst]
        via = edge.via_m if src == edge.src else reversed(edge.via_m)
        yield Leg(
            edge_id=edge.id, src=src, dst=dst, kind=edge.kind,
            from_floor=a.floor, to_floor=b.floor, points_m=[a.xyz_m, *via, b.xyz_m],
            distance_m=edge.distance_m, duration_s=event["duration_s"],
        )


def solve_itinerary(
    pack: Manifest, version: str, entry: Entry, gate: Gate, step_free: bool, speed: float,
    *, start: datetime, cutoff: datetime | None = None, stops: Sequence[ShopStop] = (),
    buffer_min: int = 0,
) -> tuple[IndoorLeg, Schedule]:
    """Solve for one entrance, ordered controls, requested visits and a gate.

    The journey clock uses seconds since local midnight, including times beyond
    24:00. The time horizon bounds PAJP's minute-by-minute suffix verification.
    """
    if start.utcoffset() is None or (cutoff is not None and cutoff.utcoffset() is None):
        raise HTTPException(422, "Route times must include a UTC offset.")
    if not 0.5 <= speed <= 2 or not 0 <= buffer_min <= 120:
        raise HTTPException(422, "Invalid speed or gate buffer.")
    if len(stops) > 5 or len(gate.checkpoints) > 24:
        raise HTTPException(422, "At most 5 visits and 24 checkpoints are supported.")
    if len({stop.id for stop in stops}) != len(stops):
        raise HTTPException(422, "Select each shop at most once.")

    local = start.astimezone(_LOCAL)
    midnight = local.replace(hour=0, minute=0, second=0, microsecond=0)
    start_s = (local - midnight).seconds
    horizon = start_s + _DAY
    deadline = None
    if cutoff is not None:
        remaining = (cutoff - start.astimezone(UTC)).total_seconds()
        if abs(remaining) > _DAY:
            raise HTTPException(422, "Gate cutoff must be within 24 hours of terminal arrival.")
        deadline = start_s + floor(remaining)

    controlled = {node for g in pack.gates for node in [*g.checkpoints, g.node]}
    activities, selected, excluded, windows = [], {}, [], {}
    previous = None
    for i, node in enumerate(gate.checkpoints):
        key = f"checkpoint_{i}"
        activities.append(_activity(key, "checkpoint", node, previous))
        previous = key
    for stop in stops:
        if stop.node not in pack.nodes or stop.node in controlled:
            raise HTTPException(422, "A shop requires its own accessible waypoint.")
        if not stop.open:
            if stop.required:
                raise HTTPException(422, f"Required shop {stop.id} is closed.")
            excluded.append(Excluded(id=stop.id, reason="CLOSED"))
            continue
        key = f"shop_{stop.id}"
        selected[key] = stop
        # Keep windows on activities, not on facilities. Two stores may share
        # the same corridor waypoint but have independent operating hours.
        windows[key] = _windows(stop, start_s, deadline)
        index = len(gate.checkpoints)
        if stop.before_checkpoint is not None:
            if stop.before_checkpoint not in gate.checkpoints:
                raise HTTPException(422, "Unknown checkpoint for shop.")
            index = gate.checkpoints.index(stop.before_checkpoint)
        activity = _activity(
            key, "shopping", stop.node, f"checkpoint_{index - 1}" if index else None,
            minutes=stop.duration_min, required=stop.required,
        )
        if index < len(gate.checkpoints):
            activity["before"] = [f"checkpoint_{index}"]
        activities.append(activity)

    controlled.update(stop.node for stop in stops if stop.visit_only)
    stations = {a["facility_id"]: {"type": a["type"]} for a in activities}
    facilities = {
        node: dict(name=node, opens=0, closes=horizon + 1, has_queue=False, processing_min=0)
        for node in [*stations, gate.node]
    }
    profile = dict(
        speed=speed, step_free=step_free, activities=activities, prefer="time",
        buffer=buffer_min if cutoff is not None else 0, strict_buffer=False,
    )
    flight = dict(
        process=["gate"], gate=gate.node, international=False, boarding_start=0,
        scan=deadline if deadline is not None else horizon,
    )
    request = dict(
        journey_id="terminal", revision=0, data_version=version, source=pack.source,
        journey=dict(
            profile=profile, flight=flight, at_s=start_s, pos=entry.node, mode="plan",
            day=local.date().isoformat(), timezone="Asia/Shanghai",
        ),
        airport=dict(
            facilities=facilities, stops=stations, edges=list(_edges(pack.edges, controlled)),
            notices=[], closed=[],
        ),
    )
    result = _solve_windows(request, windows)
    # PAJP can fit a discretionary visit inside a mandatory opening wait at
    # no cost to the ETA. Do not suggest shopping if the gate buffer is lost.
    optional = {key for key, stop in selected.items() if not stop.required}
    if result["status"] in {"tight", "late"} and any(
        step["task"] in optional for step in result["steps"]
    ):
        reason = "DEADLINE" if result["status"] == "late" else "BUFFER"
        exclusions = {item["id"]: item["reason"] for item in result["excluded_activities"]}
        excluded.extend(
            Excluded(id=selected[key].id, reason=exclusions.get(key, reason))
            for key in sorted(optional)
        )
        profile["activities"] = [a for a in activities if a["required"]]
        result = _solve_windows(request, windows)
    if result["status"] in {"blocked", "needs_info"}:
        if "SEARCH_LIMIT" in result["reason_codes"]:
            raise HTTPException(422, "Route search limit reached. Reduce the number of visits.")
        raise HTTPException(422, "No usable path through all checkpoints and required visits within 24 hours.")

    def at(t):
        return start.astimezone(UTC) + timedelta(seconds=t - start_s)

    segments = list(_segments(pack, result["events"]))
    indoor = IndoorLeg(
        airport=pack.airport, terminal=pack.terminal, map_version=version, source=pack.source,
        distance_m=result["walk_m"], duration_s=sum(s.duration_s for s in segments),
        segments=segments,
    )
    visits = []
    for step in result["steps"]:
        stop = selected.get(step["task"])
        if stop is not None:
            visits.append(Visit(
                id=stop.id, name=stop.name, node=stop.node, required=stop.required,
                arrival_at=at(step["arrival"]), start_at=at(step["end"] - step["stay"]),
                end_at=at(step["end"]), duration_s=step["stay"],
            ))
    for omitted in result["excluded_activities"]:
        excluded.append(Excluded(id=selected[omitted["id"]].id, reason=omitted["reason"]))
    end = result["steps"][-1]["end"]
    return indoor, Schedule(
        status=result["status"], plan_version=result["plan_version"],
        search_limited=result["search"]["limited"], arrival_at=at(end),
        margin_s=result["margins_s"]["scan"] if cutoff is not None else None,
        elapsed_s=end - start_s, dwell_s=sum(v.duration_s for v in visits),
        opening_wait_s=sum(e["duration_s"] for e in result["events"] if e["kind"] == "opening"),
        visits=visits, excluded=excluded,
    )
