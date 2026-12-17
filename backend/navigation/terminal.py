"""A local terminal pack connects geo anchors, directed routing nodes and GLB floors."""

import hashlib
import json
import os
import struct
from functools import lru_cache
from pathlib import Path

from fastapi import HTTPException

from .models import Manifest

ROOT = Path(__file__).resolve().parents[2]


def location():
    return (ROOT / (os.getenv("GATEMATE_TERMINAL_DIR") or ".rbcc/terminal")).resolve()


def floor_file(directory, floor):
    # Floor IDs are validated by the manifest, never built from a user URL.
    path = directory / (floor.id + ".glb")
    if path.is_symlink() or not path.is_file():
        raise ValueError("Missing floor model.")
    return path


def checked_glb(path, expected):
    raw = path.read_bytes()
    if hashlib.sha256(raw).hexdigest() != expected or len(raw) < 20:
        raise ValueError("GLB checksum or size mismatch.")
    magic, version, size, length, kind = struct.unpack_from("<4sIII4s", raw)
    if (magic, version, size, kind) != (b"glTF", 2, len(raw), b"JSON") or 20 + length > size:
        raise ValueError("Invalid GLB header.")
    doc = json.loads(raw[20 : 20 + length])
    if not isinstance(doc, dict) or not doc.get("scenes") or not doc.get("meshes"):
        raise ValueError("Missing scene geometry.")

    def check(value):
        if isinstance(value, dict):
            if "uri" in value:
                raise ValueError("Only self-contained models are supported.")
            for child in value.values():
                check(child)
        elif isinstance(value, list):
            for child in value:
                check(child)

    check(doc)
    return raw


@lru_cache(maxsize=4)
def parse_manifest(raw):
    return Manifest.model_validate_json(raw), hashlib.sha256(raw).hexdigest()


@lru_cache(maxsize=32)
def validate_asset(path, sha, mtime_ns, size):
    checked_glb(path, sha)


def load_pack():
    folder = location()
    manifest = folder / "terminal.json"
    if not manifest.exists():
        return None
    pack, version = parse_manifest(manifest.read_bytes())
    for floor in pack.floors:
        path = floor_file(folder, floor)
        stat = path.stat()
        validate_asset(path, floor.model_sha256, stat.st_mtime_ns, stat.st_size)
    return pack, version


def require_pack(version):
    try:
        result = load_pack()
    except (OSError, ValueError, RecursionError):
        raise HTTPException(503, "Terminal data failed validation.") from None
    if not result:
        raise HTTPException(503, "No terminal data installed.")
    if result[1] != version:
        raise HTTPException(409, "The terminal map changed. Reopen the planner.")
    return result[0]


if __name__ == "__main__":
    result = load_pack()
    if not result:
        raise SystemExit("No terminal.json in the configured directory.")
    pack, version = result
    print(pack.airport, pack.terminal, pack.source, version)
    print(len(pack.floors), "floors,", len(pack.nodes), "nodes,", len(pack.edges), "edges")
