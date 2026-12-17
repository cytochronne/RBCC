"""Amap Web Service driving v5. Never pass raw response bodies, URLs or keys to clients."""

import logging
import os

import httpx
from fastapi import HTTPException

from .models import Geo, OutdoorLeg

ENDPOINT = "https://restapi.amap.com/v5/direction/driving"


def _hide_coordinates(record):
    # httpx at INFO logs the full query string, including the key and addresses.
    return ENDPOINT not in record.getMessage()


logging.getLogger("httpx").addFilter(_hide_coordinates)


def configured():
    return os.getenv("RBCC_OFFLINE") != "1" and bool(os.getenv("AMAP_WEB_SERVICE_KEY", "").strip())


def coordinate(point):
    return f"{point.lng:.6f},{point.lat:.6f}"


def parse(data):
    if data["status"] != "1":
        raise HTTPException(502, "Amap rejected the request. Check the Web Service key and quota.")
    paths = data["route"]["paths"]
    if not isinstance(paths, list):
        raise TypeError("Expected a path array.")
    if not paths:
        raise HTTPException(422, "No driving route found for these points.")
    path = paths[0]
    distance, duration = int(path["distance"]), int(path["cost"]["duration"])
    points = []
    for step in path["steps"]:
        for pair in step["polyline"].split(";"):
            lng, lat = pair.split(",")
            p = Geo(lng=float(lng), lat=float(lat))
            if not points or p != points[-1]:
                points.append(p)
    if len(points) < 2 or duration <= 0 or distance <= 0 or duration > 7 * 86400:
        raise ValueError("Invalid route geometry or duration.")
    return OutdoorLeg(distance_m=distance, duration_s=duration, polyline=points)


def driving(origin: Geo, destination: Geo) -> OutdoorLeg:
    if not configured():
        raise HTTPException(503, "Amap unavailable. Check AMAP_WEB_SERVICE_KEY and RBCC_OFFLINE.")
    try:
        response = httpx.get(
            ENDPOINT,
            params={
                "origin": coordinate(origin),
                "destination": coordinate(destination),
                "key": os.environ["AMAP_WEB_SERVICE_KEY"].strip(),
                "show_fields": "cost,polyline",
            },
            timeout=8,
            follow_redirects=False,
        )
        response.raise_for_status()
        return parse(response.json())
    except httpx.TimeoutException:
        raise HTTPException(504, "Amap timed out. Please try again.") from None
    except (httpx.HTTPError, TypeError, ValueError, KeyError, AttributeError, OverflowError):
        raise HTTPException(502, "Amap did not return a usable driving route.") from None
