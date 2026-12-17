"""Arrival-time lookup on the simulator forecast visible to this plan."""

from .routing import Blocked, closed


class Missing(Exception):
    pass


def predict_wait(env, station, arrival):
    if closed(env, station, arrival):
        raise Blocked(station)
    if not env["facilities"][station]["has_queue"]:
        return 0
    slot = arrival // env["step_s"] * env["step_s"]
    value = env["table"].get(station, {}).get(slot)
    if value is None:
        raise Missing(station)
    return value
