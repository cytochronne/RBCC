"""A3. P0 never consumes future realized waits."""

from .routing import Blocked, closed


class Missing(Exception):
    pass


def predict_wait(env, station, arrival):
    if closed(env, station, arrival):
        raise Blocked(station)
    facility = env["facilities"][station]
    if not facility["has_queue"]:
        return 0
    value = env["table"].get(station, {}).get(arrival // 300 * 300)
    if value is None:
        raise Missing(station)
    if env["peak"]:
        value = round(value / 60 * 1.35) * 60
    for event in env["notices"]:
        if event["station"] == station and event["start"] <= arrival < event["end"]:
            value += event.get("extra_min", 0) * 60
    return value
