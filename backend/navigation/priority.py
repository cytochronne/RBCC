"""Handle immediate needs locally, even when cloud chat is enabled.

Use signed playback state and the planner's actual entrance. Never turn a request
for assistance into a change to queue times or an automatic itinerary update.
"""

import math

from fastapi import HTTPException

from . import intent
from .t2 import Stop

LABELS = {
    "wc": "卫生间",
    "pharmacy": "急救",
    "family": "母婴室",
    "water": "饮水",
    "access": "特殊旅客服务",
    "info": "问询",
    "charge": "充电",
}
AID = "受伤请先向身边的机场工作人员求助。情况紧急请立即拨打 120，别等导航。"
EN_AID = "Ask airport staff for help now. In a medical emergency, call 120 immediately. Don't wait for directions. "
EN_LABELS = {
    "wc": "restroom", "pharmacy": "first aid", "family": "family room",
    "water": "drinking water", "access": "assistance desk", "info": "information desk",
    "charge": "charging point",
}


def _details(point, distance, walk, minutes):
    return {
        **{key: point[key] for key in ("id", "kind", "floor", "name")},
        "distance_m": round(distance),
        "walk_s": walk,
        "minutes": minutes,
    }


def destination(result, spent, kind):
    """Report the next stop from the new route, excluding the already walked prefix."""
    elapsed = distance = walk = 0
    for stage in result.stages:
        begin = elapsed
        elapsed += stage.walk_s + stage.service_s
        if elapsed <= spent:
            continue
        left = max(0, stage.walk_s - max(0, spent - begin))
        distance += stage.distance_m * left / max(1, stage.walk_s)
        walk += left
        if stage.stop_id and stage.kind == kind:
            point = {
                "id": stage.stop_id,
                "name": stage.name,
                "floor": stage.floor,
                "kind": kind,
            }
            return _details(point, distance, walk, stage.service_s // 60)
    raise HTTPException(422, "当前路线没有可达的该类设施，请就近联系现场工作人员。")


def _finished(cursor):
    counts = {}
    if cursor:
        left = cursor.spent_s
        for stage in cursor.stages:
            left -= stage.walk_s + stage.service_s
            if left < 0:
                break
            if stage.stop_id:
                counts[stage.kind] = counts.get(stage.kind, 0) + 1
    return counts


def _location(info, english=False):
    if english:
        label = EN_LABELS[info["kind"]]
        if info["kind"] == "wc" and "无障碍" in info["name"]:
            label = "accessible restroom"
        floor, seconds = info["floor"], info["walk_s"]
        if not seconds:
            return f"You're near the {label} on {floor}. "
        duration = f"{seconds} sec" if seconds < 60 else f"{math.ceil(seconds / 60)} min"
        return f"The {label} on {floor} is about {info['distance_m']} m away, a {duration} walk. "
    name = f"{info['floor']} {info['name']}"
    if not info["walk_s"]:
        return f"你已在{name}附近。"
    seconds = info["walk_s"]
    duration = f"{seconds} 秒" if seconds < 60 else f"{math.ceil(seconds / 60)} 分钟"
    return f"{name}，沿可走路线约 {info['distance_m']} 米，步行约 {duration}。"


def _lookup(query, stop, response, speed):
    from . import replan

    position = query.position
    en = query.locale == "en"
    if position and (
        not query.road or query.live and query.live.stage == "已到达登机口"
    ):
        try:
            match = replan.nearest(position.floor, [position.x, position.z], stop)
        except HTTPException:
            match = None
        if match:
            point, path = match
            distance = replan._length(path)
            info = _details(
                point, distance, math.ceil(distance / speed - 1e-9), stop.minutes
            )
            return {
                **response,
                "priority": info,
                "answer": response["answer"] + ("From the selected spot. " if en else "按地图所选位置，") + _location(info, en),
            }
    return {
        **response,
        "answer": response["answer"]
        + ("I don't have an indoor position for you yet. Please ask nearby staff for directions."
           if en else "还没有可用的室内位置，无法确定最近入口。请就近询问工作人员。"),
    }


def respond(session):
    from .proposals import STOPS

    query, trip = session.query, session.saved
    # A preview is only a candidate. Inherit proposed stops, never a pending
    # gate, queue or baggage change when the user just asks for a restroom.
    chosen = session.choices.get(session.selected, {})
    stops = trip.stops if trip else []
    if "stops" in chosen.get("fields", {}):
        stops = [Stop.model_validate(item) for item in chosen["fields"]["stops"]]
    done = _finished(query.progress)
    context = next(
        (s.kind for s in stops if s.urgent and s.occurrence > done.get(s.kind, 0)), None
    )
    topic = intent.urgent(query.question, context)
    if not topic:
        return None

    kind, asked = topic
    aid = kind == "pharmacy"
    en = query.locale == "en"
    notice = (EN_AID if en else AID) if aid else ""
    response = {"local": True, "answer": notice, "facility": LABELS[kind]}
    prior = next(
        (s for s in stops if s.kind == kind and s.occurrence > done.get(kind, 0)), None
    )
    if aid and prior and not prior.urgent:
        # A planned pharmacy purchase is not an estimate of treatment time.
        prior = None
    minutes = (
        prior.minutes if prior and prior.minutes else (15 if aid else STOPS[kind][1])
    )
    if asked == -1:
        minutes = min(120, max(15, minutes + 5))
    elif asked is not None:
        minutes = max(1, asked)
    stop = Stop(
        kind=kind, urgent=True, minutes=minutes, occurrence=done.get(kind, 0) + 1
    )
    if not trip or (
        query.live and not query.progress and query.live.stage == "已到达登机口"
    ):
        return _lookup(query, stop, {**response, "dismissed": True}, session.planner.speed(trip))
    if (
        query.live
        and not query.progress
        and (
            query.live.stage.endswith("前往白云机场 T2")
            or query.live.stage.startswith("已抵达机场")
        )
    ):
        return {
            **response,
            "dismissed": True,
            "answer": notice + ("You're still outside the terminal. Ask a staff member or your driver for help."
                                if en else "你还没进入航站楼，请先向身边的工作人员或司机求助。"),
        }

    # Always compute the first leg from the actual cursor, including on
    # confirmation. The displayed POI is a result, never a forced waypoint.
    ordered = [stop, *(s for s in stops if s.kind != kind)]
    label = f"先去{LABELS[kind]} · 预留 {minutes} 分钟"
    try:
        card = session.propose(
            {"stops": [s.model_dump() for s in ordered]}, label, priority_kind=kind
        )
    except HTTPException as exc:
        # Never leave the previous meal's confirmation button under a failed
        # medical or restroom request.
        guidance = "I couldn't plan a reachable stop. Please ask nearby staff for help." if en else str(exc.detail)
        return {**response, "dismissed": True, "answer": notice + guidance}
    # A duration correction updates this urgent request in place. Keep
    # unrelated alternatives, not four copies of the same bathroom route.
    for key in list(session.choices):
        if (
            key != session.selected
            and session.choices[key].get("priority_kind") == kind
        ):
            del session.choices[key], session.cards[key]
    info = card["priority"]
    before = []
    for stage in card["stages"]:
        if info["name"] in stage:
            break
        before.append(stage)
    if en:
        notice += _location(info, True)
        if before:
            notice += "Follow the required entrance or transfer steps shown on the map first. "
        notice += f"Allow {minutes} min there. You can adjust the time or leave early. "
        if aid:
            notice += "The first-aid point is simulated. Follow staff instructions. "
        if card["margin_s"] <= 0:
            notice += "You may miss boarding. Ask staff to contact your airline. "
        notice += "Confirm the proposed route to go there."
        return {**response, **session.response(), "answer": notice, "priority": info}
    if before:
        notice += "需先经过" + "、".join(before) + "，然后去"
    elif info["walk_s"]:
        notice += "先去"
    notice += _location(info)
    notice += f"暂估停留 {minutes} 分钟，可以改时长或提前结束。"
    if aid:
        notice += "这是演示急救点，请以现场指引为准。"
    if card["margin_s"] <= 0:
        notice += "预计会错过登机截止，请联系航司。"
    notice += "点「确认更新」后改走新路线。"
    return {**response, **session.response(), "answer": notice, "priority": info}
