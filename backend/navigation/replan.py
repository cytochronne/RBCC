"""Preserve a played T2 route, then join its current position to a new PAJP itinerary."""

import math
from datetime import UTC, timedelta, timezone
from itertools import pairwise
from typing import Annotated

from fastapi import HTTPException
from pydantic import Field, model_validator

from . import paths, t2
from .itinerary import Excluded, Visit
from .models import Data

Point = Annotated[list[float], Field(min_length=2, max_length=2)]
# Public escalators can have an intermediate landing; the lift can skip it.
LEVEL = {"B2": 0, "B1": 1, "1F": 2, "3F": 3, "2F": 4, "4F": 4}
CONTROLS = {"screen", "checkin", "bag", "customs", "border", "security"}
SHOPS = {shop.name: shop for shop in t2.SHOPS}
GUANGZHOU = timezone(timedelta(hours=8))


class Progress(Data):
    stages: list[t2.Stage] = Field(min_length=1, max_length=256)
    spent_s: int = Field(ge=0, le=604800)
    delay_s: int = Field(default=0, ge=0, le=604800)
    position: Point | None = None
    drop: Point | None = None
    queue_s: int | None = Field(default=None, ge=0, le=7200)

    @model_validator(mode="after")
    def check_route(self):
        if self.drop and self.queue_s is not None:
            raise ValueError("请分别调整当前位置与办理时间。")
        for stage in self.stages:
            if (
                stage.floor not in LEVEL or not 1 <= len(stage.path_xz) <= 512
                or not 0 <= stage.walk_s <= 86400 or not 0 <= stage.service_s <= 86400
                or any(len(p) != 2 or max(map(abs, p)) > 500 for p in stage.path_xz)
            ):
                raise ValueError("行程阶段无效。")
        for a, b in pairwise(self.stages):
            if (a.next_floor or a.floor) != b.floor or a.path_xz[-1] != b.path_xz[0]:
                raise ValueError("行程阶段不连续。")
        if self.spent_s > sum(s.walk_s + s.service_s for s in self.stages):
            raise ValueError("当前时间超出行程范围。")
        return self


def _length(path):
    return sum(math.dist(a, b) for a, b in pairwise(path)) / t2.SCALE


def _split(stage, elapsed, position):
    """Interpolate by length, as in motion.ts. Preserve sub-second browser positions."""
    path = stage.path_xz
    left = _length(path) * t2.SCALE * elapsed / stage.walk_s
    for i, (a, b) in enumerate(pairwise(path)):
        length = math.dist(a, b)
        if position is not None:
            # The fractional second can round across a bend. Match the actual
            # segment so that neither side of the split cuts through the corner.
            offset = math.dist(a, position)
            if abs(offset - left) <= 1.5 * t2.SCALE and abs(
                offset + math.dist(position, b) - length
            ) < 1e-7:
                return [*path[:i + 1], position], [position, *path[i + 1:]]
        elif left < length:
            point = [x + (y - x) * left / length for x, y in zip(a, b)]
            return [*path[:i + 1], point], [point, *path[i + 1:]]
        left -= length
    if position is not None:
        raise HTTPException(422, "当前位置与行程进度不一致，请刷新后重试。")
    return path, path[-1:]


def _history(floor, path, walk, service=0, *, drag=False):
    # A partial walk does not complete its target (e.g. the security queue).
    # A manual location correction takes no time and adds no travelled distance.
    return t2.Stage(
        name="调整位置" if drag else "已走路段", kind="relocate" if drag else "walk", floor=floor,
        desc="已按模拟位置重新定位。" if drag else "已走过的路段与已用时间。",
        path_xz=path, distance_m=0.0 if drag else _length(path), walk_s=walk, service_s=service,
    )


def _played(progress, stops, shops):
    """Return the fixed prefix and any unwalked tail of the interrupted stage."""
    prefix = []
    seconds = progress.spent_s
    for stage in progress.stages:
        duration = stage.walk_s + stage.service_s
        if seconds >= duration:
            prefix.append(stage)
            seconds -= duration
            continue
        if not seconds and stage.next_floor and not stage.walk_s and not progress.drop:
            # A zero-walk connecting stair starts on the landing itself. At the
            # exact arrival instant the passenger can still choose the lift.
            return prefix, None
        tail = None
        if seconds < stage.walk_s:
            if progress.queue_s is not None:
                raise HTTPException(422, "到达办理点后才能调整排队时间。")
            walked, tail = _split(stage, seconds, progress.position)
            if seconds or walked[0] != walked[-1]:
                prefix.append(_history(stage.floor, walked, seconds))
            anchor = walked[-1]
        else:
            anchor = stage.path_xz[-1]
            used = seconds - stage.walk_s
            service = stage.service_s
            if stage.stop_id:
                service = max(used, stops[stage.kind].minutes * 60) if stage.kind in stops else used
            elif stage.kind == "shop" and stage.name not in shops:
                service = used
            if progress.queue_s is not None:
                service = used + progress.queue_s
            if progress.drop and not stage.stop_id and stage.kind != "shop":
                if stage.next_floor:
                    raise HTTPException(422, "正在换层，请到达后再调整位置。")
                prefix.append(_history(stage.floor, stage.path_xz, stage.walk_s, used))
            else:
                updated = stage.model_copy(update={"service_s": used if progress.drop else service})
                if (stage.stop_id or stage.kind == "shop") and updated.service_s != stage.service_s:
                    minutes, seconds = divmod(updated.service_s, 60)
                    updated.desc = f"停留时长已调整为 {minutes} 分 {seconds} 秒。"
                prefix.append(updated)
        if progress.drop:
            # At a checkpoint itself the geometry admits both directions. Only
            # a completed procedure unlocks its far side, and it is one-way.
            for control in progress.stages:
                if (control.floor == stage.floor and control.path_xz[-1] == anchor
                        and control.kind in {"screen", "customs", "border", "security"}):
                    direction = 1 if stage.floor in {"B1", "B2"} else -1
                    ahead = (progress.drop[1] - anchor[1]) * direction > 0
                    if ahead != any(s.kind == control.kind for s in prefix):
                        raise HTTPException(422, "不能越过检查点调整位置。")
            paths.validate_drag(stage.floor, anchor, progress.drop)
            prefix.append(_history(stage.floor, [anchor, progress.drop], 0, drag=True))
            tail = None
        return prefix, tail
    if progress.drop or progress.queue_s is not None:
        raise HTTPException(422, "已到达登机口，请重新开始行程。")
    return prefix, None


def _key(stage):
    if stage.kind in ("checkin", "bag"):
        return "desk"
    if stage.kind in CONTROLS or stage.kind == "duty":
        return stage.kind
    return stage.floor, stage.name


def _remaining(q, base, prefix, lifts_only, previous):
    """Keep completed procedures even if the preferred desk, gate or transfer changes."""
    if not prefix:
        return list(base.stages)
    last = prefix[-1]
    floor = last.next_floor or last.floor
    done = {_key(s) for s in prefix if not s.stop_id}
    source = base.stages
    if floor == "1F" and not any(s.floor == floor for s in source):
        # Already changed floors once. Board a new direct lift here, not at B1/B2.
        transfer = q.model_copy(update={"origin": "1F"})
        source = t2.plan(transfer, lifts_only=lifts_only).stages
        source = source[next(i for i, s in enumerate(source) if s.next_floor):]
    remaining = [s for s in source if LEVEL[s.floor] >= LEVEL[floor] and _key(s) not in done]
    # Once in a lane, stay in it until security is cleared, even on a gate change.
    if "customs" in done and "security" not in done:
        lane = {s.kind: s for s in previous if s.kind in {"border", "security"}}
        remaining = [lane.get(s.kind, s) for s in remaining]
    desks = [s for s in prefix if not s.stop_id and s.kind in ("checkin", "bag")]
    extra_bag = q.bag and desks and not any(s.kind == "bag" or "托运" in s.name for s in desks)
    needs_desk = not desks and any(s.kind in ("checkin", "bag") for s in source)
    if (extra_bag or needs_desk) and ("security" in done or "customs" in done):
        raise HTTPException(422, "已通过查验，不能返回值机区办理业务。")
    if extra_bag:
        # A passenger who checked in without a bag now needs a separate drop-off.
        counters = [p for p in t2.graph()["walk_points"]
                    if p["kind"] == "bag" and p["group"] == desks[-1].name[0]]
        if not counters:
            raise HTTPException(422, "当前值机岛没有可用的托运柜台，请联系工作人员。")
        desk = min(counters, key=lambda p: math.dist(last.path_xz[-1], [p["x"], p["z"]]))
        remaining.insert(0, t2.Stage(
            name=desk["name"], desc="完成值机后补办行李托运。", floor="3F", kind="bag",
            path_xz=[[desk["x"], desk["z"]]], distance_m=0, walk_s=0, service_s=desk["minutes"] * 60,
        ))
    return remaining


def _leg(stage, path, speed):
    distance = _length(path)
    # Graph vertices may be JSON integers. Validate to get canonical doubles
    # before the route is signed and sent through the browser.
    return t2.Stage.model_validate({
        **stage.model_dump(),
        "path_xz": path, "distance_m": distance,
        "walk_s": math.ceil(distance * 60 / speed - 1e-9),
    })


def _join(stages, start, speed, tail=None):
    for i, stage in enumerate(stages):
        target = stage.path_xz[-1]
        if stage.path_xz[0] != start:
            path = tail if tail and tail[-1] == target else paths.walk(stage.floor, start, target)
            stages[i] = _leg(stage, path, speed)
        start, tail = target, None


def _insert(stages, stop, speed, earliest, start_index):
    """Find a legal insertion without skipping or reordering a checkpoint."""
    points = [
        p for p in t2.graph()["amenities"]
        if p["kind"] == stop.kind and (stop.id is None or p["id"] == stop.id)
    ]
    candidates = []
    for index, stage in enumerate(stages):
        if index < start_index:
            continue
        # Only public areas before the control lanes, and the selected airside floor.
        if not (stage.next_floor and stage.floor != "3F" or stage.kind in {
            "checkin", "bag", "customs", "security", "wait", "gate",
        } or stage.stop_id):
            continue
        if stage.kind == "security" and stage.path_xz[-1][0] > 0:
            continue  # International: the public side ends at customs, not security.
        a, b = stage.path_xz[0], stage.path_xz[-1]
        for point in points:
            if point["floor"] != stage.floor:
                continue
            via = [point["x"], point["z"]]
            # Lower bound. Only resolve additional candidates if they can still win.
            added = _length([a, via, b]) - stage.distance_m
            candidates.append(((index if earliest else 0, added, index, point["id"]), point, via))
    best = None
    for bound, point, via in sorted(candidates):
        if best and bound >= best[0]:
            break
        rank, _, index, code = bound
        stage = stages[index]
        try:
            before = paths.walk(stage.floor, stage.path_xz[0], via)
            after = paths.walk(stage.floor, via, stage.path_xz[-1])
        except HTTPException as exc:
            if exc.status_code != 422:
                raise
            continue
        added = _length(before) + _length(after) - stage.distance_m
        key = (rank, added, index, code)
        if not best or key < best[0]:
            best = key, point, before, after
    if not best:
        raise HTTPException(422, "剩余路线没有可达的该类设施，请选择其他站点或取消此停留。")
    (_, _, index, code), point, before, after = best
    visit = t2.Stage(
        stop_id=code, kind=point["kind"], name=point["name"], floor=point["floor"],
        desc=f"在此停留 {stop.minutes} 分钟。", path_xz=before, walk_s=0,
        service_s=stop.minutes * 60, distance_m=0,
    )
    stages[index:index + 1] = [_leg(visit, before, speed), _leg(stages[index], after, speed)]
    return index + 1


def _opening_wait(shop, arrival, duration):
    if shop.opens == "00:00" and shop.closes == "24:00":
        return 0

    def clock(value):
        hour, minute = map(int, value.split(":"))
        return hour * 3600 + minute * 60

    local = arrival.astimezone(GUANGZHOU)
    seconds = local.hour * 3600 + local.minute * 60 + local.second
    opening = clock(shop.opens)
    if seconds + duration > clock(shop.closes):
        opening += 86400
    return max(0, opening - seconds)


def _retime_shops(q, prefix, stages, delay, speed):
    """PAJP chose the visits on the base route. Recheck them after a diversion or hold."""
    selections = {item.id: item.minutes * 60 for item in q.shops}
    if not selections:
        return []
    elapsed = delay + sum(s.walk_s + s.service_s for s in prefix)
    deadline = (q.cutoff_at.astimezone(UTC) - q.start_at.astimezone(UTC)).total_seconds()
    gate_eta = elapsed + sum(
        s.walk_s + s.service_s for s in stages if s.stop_id or s.kind != "shop"
    )
    kept, excluded = [], []
    for stage in stages:
        elapsed += stage.walk_s
        if stage.kind == "shop" and not stage.stop_id:
            shop = SHOPS[stage.name]
            duration = selections[shop.id]
            wait = _opening_wait(shop, q.start_at.astimezone(UTC) + timedelta(seconds=elapsed), duration)
            projected = gate_eta + wait + duration
            if projected > deadline - q.buffer_min * 60:
                reason = "DEADLINE" if projected > deadline else "BUFFER"
                excluded.append(Excluded(id=shop.id, reason=reason))
                continue
            gate_eta = projected
            desc = f"免税集中区内停留 {duration // 60} 分钟。"
            if wait:
                desc += f"预计等候开店 {math.ceil(wait / 60)} 分钟。"
            stage = stage.model_copy(update={"service_s": duration + wait, "desc": desc})
        elapsed += stage.service_s
        kept.append(stage)
    if not any(s.kind == "shop" and not s.stop_id for s in kept):
        for i, stage in enumerate(kept):
            if stage.kind == "duty":
                kept.pop(i)
                onward = kept[i:]
                _join(onward, stage.path_xz[0], speed)
                kept[i:] = onward
                break
    stages[:] = kept
    return excluded


def _schedule(q, base, stages, progress, excluded):
    """Keep playback duration separate from wall time spent standing still."""
    spent = progress.spent_s if progress else 0
    delay = progress.delay_s if progress else 0
    elapsed = wait = 0
    visits = []
    start = q.start_at.astimezone(UTC)
    for stage in stages:
        elapsed += stage.walk_s
        if stage.stop_id or stage.kind == "shop":
            arrival = start + timedelta(seconds=elapsed + (delay if elapsed >= spent else 0))
            if stage.stop_id:
                code, node, opening = stage.kind, "amenity", 0
            else:
                code, node = SHOPS[stage.name].id, "duty"
                selected = next((s for s in q.shops if s.id == code), None)
                opening = max(0, stage.service_s - selected.minutes * 60) if selected else 0
            wait += opening
            visits.append(Visit(
                id=code, node=node, name=stage.name, required=False,
                arrival_at=arrival, start_at=arrival + timedelta(seconds=opening),
                end_at=arrival + timedelta(seconds=stage.service_s),
                duration_s=stage.service_s - opening,
            ))
        elapsed += stage.service_s
    arrival = start + timedelta(seconds=elapsed + delay)
    margin = math.floor((q.cutoff_at - arrival).total_seconds())
    visited = {v.id for v in visits if v.node == "duty"}
    omitted = {e.id: e for e in base.schedule.excluded + excluded}
    schedule = base.schedule.model_copy(update={
        "visits": visits, "dwell_s": sum(v.duration_s for v in visits), "opening_wait_s": wait,
        "excluded": [omitted.get(s.id, Excluded(id=s.id, reason="NO_FEASIBLE_ROUTE"))
                     for s in q.shops if s.id not in visited],
        "arrival_at": arrival, "elapsed_s": elapsed, "margin_s": margin,
        "status": "late" if margin < 0 else "tight" if margin < q.buffer_min * 60 else "ok",
    })
    return base.model_copy(update={
        "stages": stages, "schedule": schedule,
        "distance_m": round(sum(s.distance_m for s in stages), 2),
    })


def build(q: t2.Trip, *, lifts_only=False, progress: Progress | None = None) -> t2.Result:
    base = t2.plan(q, lifts_only=lifts_only)
    if not progress and not q.stops:
        return base
    stops = {stop.kind: stop for stop in q.stops}
    if len(stops) != len(q.stops):
        raise HTTPException(422, "同一类停留只能选择一次。")
    prefix, tail, previous = [], None, []
    if progress:
        previous = progress.stages
        if (previous[0].floor != q.origin or previous[-1].floor != base.stages[-1].floor
                or previous[-1].kind != "gate"):
            raise HTTPException(422, "途中不能切换起点或出发区域，请重新规划。")
        shops = {shop.name for shop in t2.SHOPS if any(s.id == shop.id for s in q.shops)}
        prefix, tail = _played(progress, stops, shops)
        if previous[-1].name != base.stages[-1].name:
            prefix = [_history(s.floor, s.path_xz, s.walk_s, s.service_s)
                      if s.kind in ("wait", "gate") else s for s in prefix]
    stages = _remaining(q, base, prefix, lifts_only, previous)
    speed = 48 if q.step_free else 68
    if prefix:
        _join(stages, prefix[-1].path_xz[-1], speed, tail)
    done = {s.kind for s in prefix if s.stop_id}
    index = 0
    for stop in q.stops:
        if stop.kind not in done:
            index = _insert(stages, stop, speed, bool(progress) or len(q.stops) > 1, index)
    excluded = _retime_shops(q, prefix, stages, progress.delay_s if progress else 0, speed)
    if len(prefix) + len(stages) > 256:
        raise HTTPException(422, "调整次数过多，请重新开始行程。")
    return _schedule(q, base, prefix + stages, progress, excluded)
