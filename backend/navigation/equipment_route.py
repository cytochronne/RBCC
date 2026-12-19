"""Walk to a T2 equipment bank before changing shared inventory."""

from dataclasses import replace
from math import dist

from fastapi import HTTPException
from pydantic import Field

from . import paths, proposals, replan, t2
from .models import Data, Id


class Pickup(Data):
    # The station at door 42 has a decimal coordinate in its model ID.
    station_id: str = Field(min_length=1, max_length=80)
    trip: t2.Trip | None = None
    progress: t2.Cursor | None = None


class Return(Pickup):
    loan_id: Id


def verify_arrival(db, request, owner, body: Pickup, station: dict):
    """The reported pin alone cannot establish proximity to a station."""
    trip, cursor = body.trip, body.progress
    if trip is None and cursor is None:
        return  # Legacy inventory-only clients have no Live route.
    if trip is None or cursor is None:
        raise HTTPException(422, "请同时提供当前行程和行走进度。")
    t2.live_planner(db, request, owner).validate(trip, cursor)
    remaining = cursor.spent_s
    for stage in cursor.stages:
        if remaining < stage.walk_s:
            position = replan._split(stage, remaining, cursor.position)[0][-1]
            break
        if remaining < stage.walk_s + stage.service_s:
            position = stage.path_xz[-1]
            break
        remaining -= stage.walk_s + stage.service_s
    else:
        if remaining:
            raise HTTPException(422, "行程进度超出路线范围。")
        stage = cursor.stages[-1]
        position = stage.path_xz[-1]
    target = [station["x"], station["z"]]
    if (stage.floor != station["floor"] or dist(position, target) > 3 * t2.SCALE
            or cursor.position and dist(cursor.position, target) > 3 * t2.SCALE):
        raise HTTPException(409, "请先步行到所选取还点，再确认借还。")


def _signed(session, trip, base, stages, spent, delay, excluded):
    if len(stages) > 256:
        raise HTTPException(422, "调整次数过多，请重新开始行程。")
    progress = replan.Progress(stages=stages, spent_s=spent, delay_s=delay)
    result = replan._schedule(trip, base, stages, progress, excluded)
    result.route_sig = proposals.signature(
        session.owner, trip, stages, profile=session._profile(), secret=session.secret,
    )
    return result


def retain_station(session, trip, cursor, result):
    """A gate change cannot silently cancel a pending equipment handoff."""
    if not cursor:
        return result
    elapsed = 0
    for i, stage in enumerate(cursor.stages):
        elapsed += stage.walk_s + stage.service_s
        if stage.kind not in ("wheelchair", "trolley") or elapsed < cursor.spent_s:
            continue
        if stage.kind == "wheelchair":
            session = replace(session, assisted=True)
        # Plan the suffix from the bank. Restore the exact approach, including
        # the zero-dwell stop which is still waiting for confirmation at equality.
        arrival = cursor.model_copy(update={"spent_s": elapsed, "position": stage.path_xz[-1]})
        base = session.build(trip, arrival)
        stages = cursor.stages[:i + 1] + base.stages[i + 1:]
        return _signed(session, trip, base, stages, cursor.spent_s, cursor.delay_s, [])
    return result


def via_station(session, trip: t2.Trip, cursor: t2.Cursor | None, stock, station_id):
    """Splice at the earliest reachable point, respecting uncompleted controls."""
    station = next((s for s in stock["stations"] if s["id"] == station_id), None)
    if not station:
        raise HTTPException(422, "未找到该取还点，请刷新地图。")
    if stock["held"]:
        if stock["held"]["kind"] != station["kind"]:
            raise HTTPException(422, "请先在同类设备取还点归还借用的设备。")
    elif not station["available"]:
        raise HTTPException(409, "此处暂时没有可借设备，请选择其他取还点。")

    # The approach to a wheelchair must itself be step-free. No reservation or
    # inventory change occurs until the separate, confirmed pickup/return.
    if station["kind"] == "wheelchair":
        session = replace(session, assisted=True)
    base = session.build(trip, cursor)
    speed = session.speed(trip)
    spent = cursor.spent_s if cursor else 0
    delay = cursor.delay_s if cursor else 0
    floor = station["floor"]
    target = [station["x"], station["z"]]
    region = paths._floor(floor).zones(tuple(target))
    # The route planner has already split any walk exactly at the Live pin.
    # An ongoing procedure remains committed. At its endpoint the geometry
    # can touch both zones, but completed controls only allow forward travel.
    elapsed = 0
    cleared = set()
    for i, stage in enumerate(base.stages):
        # A trolley blocks Live at the start of customs/security service.
        # Preserve the walk to that line, not the yet-to-start clearance.
        at_line = stage.kind in ("security", "customs") and elapsed + stage.walk_s == spent
        if (elapsed >= spent or at_line) and stage.floor == floor:
            if "security" in cleared:
                zone = "international" if trip.gate.startswith("A") else "domestic"
            elif "customs" in cleared:
                zone = None
            else:
                zone = "hall" if "screen" in cleared else "outside"
            if zone in region:
                break
        elapsed += stage.walk_s + stage.service_s
        cleared.add(stage.kind)
    else:
        raise HTTPException(422, "该取还点不在剩余行程可达的区域，请选择沿途的取还点。")

    prefix, onward = base.stages[:i], base.stages[i:]
    start = stage.path_xz[0]
    if at_line:
        if stage.walk_s:
            prefix.append(replan._history(floor, stage.path_xz, stage.walk_s))
        start = stage.path_xz[-1]
    route = paths.walk(floor, start, target)
    handoff = t2.Stage(
        name=station["name"], kind=station["kind"], stop_id=station_id, floor=floor,
        desc="到达后确认归还设备。" if stock["held"] else "到达后确认领取设备。",
        path_xz=route, walk_s=0, service_s=0, distance_m=0,
    )
    replan._join(onward, target, speed)
    onward.insert(0, replan._leg(handoff, route, speed))
    excluded = replan._retime_shops(trip, prefix, onward, delay)
    return _signed(session, trip, base, prefix + onward, spent, delay, excluded)
