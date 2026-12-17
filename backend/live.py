"""Deadline transitions for the simulated journey clock. No model call is needed."""

from .airport import FLIGHTS, hhmm, seconds
from .movement import missed_location
from .simulation import note
from .stops import finish

NAMES = {"checkin": "Check-in", "bag": "Bag drop", "scan": "Gate scan"}


def deadlines(s):
    flight = FLIGHTS[s["profile"]["flight"]]
    for key, margin in s["plan"]["margins_s"].items():
        if key not in s["done"]:
            yield (seconds(flight[key]), key, margin)


def first_miss(s):
    """Never let a large time step cross an unmet mandatory deadline."""
    return min((d for d in deadlines(s) if d[2] < 0), default=None, key=lambda d: d[0])


def timing(s):
    if s.get("missed") or s.get("alert") or s["mode"] != "live":
        return None
    active = list(deadlines(s))
    if not active:
        return None
    # Show the next counter deadline, unless a later stage is already at risk.
    threshold = max(300, s["profile"]["buffer"] * 60)
    at, key, margin = min(active, key=lambda d: d[0])
    if margin >= threshold:
        at, key, margin = min(
            (d for d in active if d[2] < threshold), default=(at, key, margin), key=lambda d: d[0]
        )
    level = "late" if margin < 0 else "tight" if margin < threshold else "ok"
    return {"task": key, "label": NAMES[key], "cutoff": at, "margin": margin, "level": level}


def mark_missed(s, deadline, node=None):
    at, key, _ = deadline
    finish(s)
    if node is None:
        node = missed_location(s)
    s["missed"] = {"task": key, "label": NAMES[key], "at": at, "node": node}
    s.pop("live_trial", None)
    s["proposal"] = None
    s["urgency"] = (
        f"{NAMES[key]} closed at {hhmm(at)}. Contact {FLIGHTS[s['profile']['flight']]['airline']} "
        "now to ask about rebooking. No flight change has been made."
    )
    note(s, s["urgency"])


def refresh(s, node=None):
    if s["mode"] != "live" or s.get("missed") or s.get("alert"):
        return
    missed = first_miss(s)
    if missed and s["now"] >= missed[0]:
        mark_missed(s, missed, node)
        return
    info = timing(s)
    if not info or info["level"] == "ok":
        s.pop("_warned", None)
        s.pop("urgency", None)
        return
    key = info["task"]
    cutoff = hhmm(info["cutoff"])
    eta = s["plan"]["times"][key]
    meals = any(
        a["type"] in ("coffee", "food") and a["id"] not in s["done"]
        for a in s["profile"]["activities"]
    )
    if info["level"] == "late":
        advice = (
            "Skip food and coffee to save time. Check the new estimate before leaving."
            if meals else "Ask airline staff for help now or check rebooking options."
        )
        text = (
            f"{info['label']} is at risk. Estimated finish {eta}, cutoff {cutoff}. {advice}"
        )
    else:
        advice = "Skip food and coffee to save time." if meals else (
            "Resume walking now." if s.get("stationary") else "Head there now."
        )
        text = f"{info['label']} closes at {cutoff}. Estimated finish {eta}. {advice}"
    s["urgency"] = text
    # Keep one up-to-date reminder per at-risk stage while dragging. Do not
    # overwrite conversation history once the passenger has replied.
    last = s["messages"][-1] if s["messages"] else None
    if s.get("_warned") != key:
        note(s, text)
        s["_warned"] = key
    elif last and last["role"] == "assistant" and last["text"] == s.get("_warning_text"):
        last.update(text=text, version=s["plan"]["plan_version"])
    s["_warning_text"] = text
