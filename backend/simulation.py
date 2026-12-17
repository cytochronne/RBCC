"""Event boundaries and observations for the simulated airport clock."""

from .airport import CAT, seconds

GATE_CHANGE = seconds("13:03")


def publications(profile, after, until):
    """Return only conditions that have been announced by the simulated time."""
    for event in CAT["events"][profile["scenario"]]:
        at = seconds(event["published_at"])
        if not after < at <= until or not event["payload"]:
            continue
        if event["until"] and seconds(event["until"]) <= after:
            continue
        yield at, event


def boundary(state, target, inject):
    """Stop the clock at the first reminder, announcement or manual gate change."""
    now = state["now"]
    events = [(target, 3, "tick", "")]
    if inject:
        events.append((target, 0, "gate", ""))
    if not state["reminder"]:
        for step in state["plan"]["steps"]:
            if step["task"] == "sit" and now < step["end"] <= target:
                events.append((step["end"], 2, "leave", ""))
    if state.get("t2"):
        t, _, kind, message = min(events)
        return t, kind, message
    for at, event in publications(state["profile"], now, target):
        if event["event_type"] == "GATE_CHANGE":
            if state["gate"] == "G01":
                events.append((at, 0, "gate", ""))
        else:
            events.append((at, 1, "notice", event["title"]))
    t, _, kind, message = min(events)
    return t, kind, message


def observation(plan, t):
    current = next((e for e in plan["events"] if e["start"] <= t < e["end"]), None)
    if not current:
        return None
    return dict(
        task=current["task"],
        label=current["label"],
        kind=current["kind"],
        src=current["src"],
        dst=current["dst"],
        edge_id=current.get("edge_id"),
        elapsed_s=t - current["start"],
        remaining_s=current["end"] - t,
    )


def note(state, text, role="assistant"):
    message = dict(role=role, text=text, version=state["plan"]["plan_version"])
    state["messages"] = (state["messages"] + [message])[-24:]
