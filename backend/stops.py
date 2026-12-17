"""Live stops advance airport time without advancing the traveler's itinerary."""

from algorithms.replanning import completed

from .airport import FAC

LABELS = {
    "coffee": "Coffee break",
    "food": "Meal break",
    "shop": "Shopping",
    "wc": "Short break",
    "family": "Short break",
    "seat": "Rest break",
    "charge": "Charging",
}
TRANSIT = {"elevator", "escalator", "stairs", "bridge", "bus"}


def current(s):
    now = s["now"]
    return next((e for e in s["plan"]["events"] if e["start"] <= now < e["end"]), None)


def status(node, since):
    kind = FAC.get(node, {}).get("type")
    return {"node": node, "since": since, "label": LABELS.get(kind, "Stopped")}


def begin(s, node=None):
    event = current(s)
    if (
        s["mode"] != "live"
        or s.get("alert")
        or s.get("proposal")
        or s.get("live_trial")
        or "scan" in s["done"]
        or not event
        or event.get("type") in TRANSIT
        and node is None
    ):
        raise ValueError("Stop at the next walkable point.")
    if s.get("stationary"):
        return
    # The current segment retains its elapsed fraction, including between two map nodes.
    location = node or event["src"]
    pause = status(location, s["now"])
    if not node and event["kind"] == "move" and event["start"] < s["now"]:
        pause["label"] = "Stopped"
    s["stationary"] = pause


def record(s, pause):
    if pause["since"] < s["now"]:
        s.setdefault("breaks", []).append({**pause, "until": s["now"]})


def finish(s):
    pause = s.pop("stationary", None)
    if pause:
        record(s, pause)


def delay(s, target):
    """Move the unfinished schedule forward before solving again at the new clock.

    Keep the elapsed portion of the current edge, queue or service unchanged.
    Fold consecutive ticks into one idle interval, not one record per tick.
    """
    now = s["now"]
    dt = target - now
    if not dt:
        return
    plan = s["plan"]
    event = current(s)
    index = plan["events"].index(event)
    start = event["start"]
    for e in plan["events"][index:]:
        e["start"] += dt
        e["end"] += dt
    previous = plan["events"][index - 1] if index else None
    if previous and previous["kind"] == "idle" and previous["end"] == start:
        previous["end"] += dt
        previous["duration_s"] += dt
    else:
        plan["events"].insert(
            index,
            {
                "task": "idle",
                "kind": "idle",
                "label": s["stationary"]["label"],
                "start": start,
                "end": start + dt,
                "src": event["src"],
                "dst": event["src"],
                "duration_s": dt,
            },
        )
    for step in plan["steps"]:
        if step["end"] > now:
            if step["arrival"] > now:
                step["arrival"] += dt
            step["end"] += dt
    s["now"] = target


def leave(s, meals):
    """Drop only explicitly selected visits. Keep completed work and elapsed time."""
    plan, now = s["plan"], s["now"]
    remove = {
        a["id"]
        for a in s["profile"]["activities"]
        if meals and a["type"] in {"coffee", "food"} and a["id"] not in s["done"]
    }
    visit = next(
        (
            step
            for step in plan["steps"]
            if step["activity_ids"] and step["arrival"] <= now < step["end"]
        ),
        None,
    )
    position = None
    if visit and (not meals or remove.intersection(visit["activity_ids"])):
        # A shared visit can include unrelated activities. Never discard those.
        if meals and set(visit["activity_ids"]) - remove:
            raise ValueError("This stop includes another activity. Finish this stop first.")
        remove.update(visit["activity_ids"])
        event = current(s)
        history = [step for step in plan["steps"] if step["end"] <= now]
        prefix = [e for e in plan["events"] if e["end"] <= now]
        if event["start"] < now:
            prefix.append(dict(event, end=now, duration_s=now - event["start"]))
        pause = status(visit["dst"], visit["arrival"])
        if s.get("stationary"):
            s["stationary"] = pause
        else:
            record(s, pause)
        position = {
            "pos": visit["dst"],
            "at_s": now,
            "done": completed(history),
            "history": history,
            "prefix": prefix,
            "active": None,
            "partial": None,
        }
    if not remove:
        raise ValueError("There are no remaining stops to skip.")
    return sorted(remove), position
