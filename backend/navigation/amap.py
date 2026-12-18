"""Amap Web Service transport and the original v5 driving preview."""

import logging
import os

import httpx
from fastapi import HTTPException

from .models import Geo, OutdoorLeg

ENDPOINT = "https://restapi.amap.com/v5/direction/driving"
# Amap reports quota and routing failures in HTTP 200 responses as well.
QUOTA_CODES = {"10003", "10004", "10010", "10014", "10019", "10020", "10021", "10044"}
NO_ROUTE_CODES = {"20800", "20801", "20802", "20803"}


def _hide_coordinates(record):
    # httpx at INFO logs the full query string, including the key and addresses.
    return "https://restapi.amap.com/" not in record.getMessage()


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


def fetch(endpoint: str, params: dict) -> dict:
    """Only server-selected endpoints receive the Web Service key."""
    if not configured():
        raise HTTPException(503, "Amap unavailable. Check AMAP_WEB_SERVICE_KEY and RBCC_OFFLINE.")
    try:
        response = httpx.get(
            endpoint,
            params={**params, "key": os.environ["AMAP_WEB_SERVICE_KEY"].strip()},
            timeout=8,
            follow_redirects=False,
        )
        if response.status_code == 429:
            raise HTTPException(429, "Amap request limit reached. Please try again later.")
        response.raise_for_status()
        data = response.json()
    except ImportError:
        raise HTTPException(503, "Amap proxy transport unavailable.") from None
    except httpx.TimeoutException:
        raise HTTPException(504, "Amap timed out. Please try again.") from None
    except (httpx.HTTPError, httpx.InvalidURL, TypeError, ValueError, KeyError, RecursionError):
        raise HTTPException(502, "Amap did not return a usable response.") from None
    if not isinstance(data, dict):
        raise HTTPException(502, "Amap did not return a usable response.")
    code = str(data.get("infocode", "10000"))
    if code in QUOTA_CODES:
        raise HTTPException(429, "Amap request limit reached. Please try again later.")
    if code in NO_ROUTE_CODES:
        raise HTTPException(422, "No route found. Try different points or another travel mode.")
    if data.get("status") != "1" or code != "10000":
        raise HTTPException(502, "Amap rejected the request. Check the Web Service key and quota.")
    return data


def driving(origin: Geo, destination: Geo) -> OutdoorLeg:
    data = fetch(ENDPOINT, {
        "origin": coordinate(origin),
        "destination": coordinate(destination),
        "show_fields": "cost,polyline",
    })
    try:
        return parse(data)
    except (TypeError, ValueError, KeyError, AttributeError, OverflowError):
        raise HTTPException(502, "Amap did not return a usable driving route.") from None
