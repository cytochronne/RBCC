"""Reproducible starting points for the local MOCK123 presentation."""

from .journey import execute
from .live import refresh


def load_scene(state, scene):
    # Replay ordinary actions before saving the new journey. All times, route
    # geometry and warnings are produced by the same solver as normal Live.
    def act(action, **args):
        execute(state, action, args)
        refresh(state)

    act("live", start="11:30")
    act("jump", time="12:02")
    if scene == "bag":
        return
    act("next")
    act("lane", lane="SEC-B")
    act("jump", time="12:18")
    if scene == "security":
        return
    act("next")
    act("next")
    act("profile", speed=1.3)
    act("gate", gate="G03")
    act(
        "profile",
        upsert_activities=[
            {"id": "coffee", "type": "coffee", "duration_min": 10, "after": ["security"]}
        ],
    )
    act("move", node="DF01", stay=True)
    if scene == "risk":
        act("jump", time="13:28")
