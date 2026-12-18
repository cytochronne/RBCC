"""Estimate walking access to equipment on the illustrative T2 model."""

from typing import Literal


def zone(floor: str, x: float, z: float) -> Literal["public", "domestic", "international"]:
    """A passenger at the 3F security checkpoint is still on the public side."""
    if floor == "3F" and z < -32:
        return "domestic" if x < 0 else "international"
    if floor == "2F":
        return "domestic"
    if floor == "4F":
        return "international"
    return "public"


def _barriers(data: dict) -> dict:
    # (z, permitted x positions), in increasing z. These are the main openings
    # from indoor/plan.ts and terminal.ts, not a survey of every obstruction.
    splits = data["equipment_splits"]
    aisles = [19 * (i + 0.5) for i in range(-7, 7)]
    shops = [-122, -92, -62, -33, 0, 33, 62, 92, 122]
    piers = [(-43, [-120, 120]), (-4, [-108, -78, -30, 0, 81, 112]), (60, [-119, 125])]
    return {
        "B2": [(50, [-96, 96])],
        "B1": [(-13, [0]), (32, shops)],
        "1F": [(32, shops), (100, [0])],
        "3F": [
            (5, [-x for x in splits] + splits),
            (20, aisles),
            (58, aisles),
            (86, [-112, -64, 0, 64, 112]),
            (101, data["equipment_doors"]),
        ],
        "2F": piers,
        "4F": piers,
    }


def _walk(a: dict, b: dict, barriers: dict) -> float:
    """Shortest rectilinear estimate crossing each intervening row once."""
    if a["z"] > b["z"]:
        a, b = b, a
    costs = {a["x"]: 0.0}
    for z, openings in barriers[a["floor"]]:
        if a["z"] < z < b["z"]:
            # From a counter, first join its own aisle, not the opposite side
            # of the same island. No equipment is placed inside an island.
            if a["floor"] == "3F" and z in (20, 58):
                for point in (a, b):
                    if 20 <= point["z"] <= 58:
                        openings = [min(openings, key=lambda x: abs(x - point["x"]))]
            costs = {
                x: min(cost + abs(x - start) for start, cost in costs.items()) for x in openings
            }
    return b["z"] - a["z"] + min(cost + abs(b["x"] - x) for x, cost in costs.items())


def nearest(
    stations: list[dict], kind: str, position: dict, returning: bool = False
) -> dict | None:
    """Choose one reachable station, including empty ones only for returns."""
    from .t2 import SCALE, graph

    floor = position["floor"]
    region = zone(floor, position["x"], position["z"])
    if kind not in ("wheelchair", "trolley") or (kind == "trolley" and region != "public"):
        return None
    data = graph()
    barriers = _barriers(data)
    lifts = {
        (p["floor"], p["group"]): p
        for p in data["equipment_lifts"]
        if zone(p["floor"], p["x"], p["z"]) == region
    }
    # Rank with a lift time allowance at 48 m/min. Only actual walking legs
    # contribute to the displayed distance.
    transfer = (1.5 if region == "public" else 1.4) * 48
    options = []
    for station in stations:
        if station["kind"] != kind or (not returning and station["available"] <= 0):
            continue
        target = station["floor"]
        if zone(target, station["x"], station["z"]) != region:
            continue
        if floor == target:
            distance = _walk(position, station, barriers) / SCALE
            options.append((distance, False, station["id"], "同层", distance))
            continue
        for (level, group), start in lifts.items():
            end = lifts.get((target, group))
            if level != floor or not end:
                continue
            distance = (_walk(position, start, barriers) + _walk(end, station, barriers)) / SCALE
            via = f"经 {group} 直梯至 {target}"
            options.append((distance + transfer, True, station["id"], via, distance))
    if not options:
        return None
    _, _, station_id, via, distance = min(options)
    return {"station_id": station_id, "distance_m": round(distance), "via": via}
