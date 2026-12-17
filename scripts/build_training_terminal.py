"""Build a two-floor, coordinate-free training pack. No API calls or real airport data."""

import hashlib
import json
import struct
import sys
from pathlib import Path


def model(boxes):
    """A minimal self-contained GLB with one vertex-coloured triangle mesh."""
    pos, colors = [], []
    for (x, y, z), (w, h, d), color in boxes:
        corners = [
            (x + (i % 2 - 0.5) * w, y + (i // 2 % 2 - 0.5) * h, z + (i // 4 - 0.5) * d)
            for i in range(8)
        ]
        for side, (a, b, c, e) in enumerate(
            [(0, 2, 3, 1), (4, 5, 7, 6), (0, 4, 6, 2), (1, 3, 7, 5), (0, 1, 5, 4), (2, 6, 7, 3)]
        ):
            for i in [a, b, c, a, c, e]:
                pos.append(corners[i])
                colors.append([v * (0.65 if side < 5 else 1) for v in color])
    binary = b"".join(struct.pack("<3f", *p) for p in pos + colors)
    length = len(binary) // 2
    doc = {
        "asset": {"version": "2.0"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"mesh": 0}],
        "meshes": [{"primitives": [{"attributes": {"POSITION": 0, "COLOR_0": 1}, "material": 0}]}],
        "materials": [{"pbrMetallicRoughness": {"metallicFactor": 0.0, "roughnessFactor": 1.0}}],
        "buffers": [{"byteLength": len(binary)}],
        "bufferViews": [{"buffer": 0, "byteOffset": i * length, "byteLength": length} for i in (0, 1)],
        "accessors": [
            {"bufferView": i, "componentType": 5126, "count": len(pos), "type": "VEC3"} for i in (0, 1)
        ],
    }
    doc["accessors"][0].update(min=list(map(min, zip(*pos))), max=list(map(max, zip(*pos))))
    header = json.dumps(doc).encode()
    header += b" " * (-len(header) % 4)
    return (
        struct.pack("<4sIII4s", b"glTF", 2, 28 + len(header) + len(binary), len(header), b"JSON")
        + header
        + struct.pack("<I4s", len(binary), b"BIN\0")
        + binary
    )


def build(folder):
    folder.mkdir(parents=True, exist_ok=False)
    ivory, blue, glass = (0.85, 0.84, 0.77), (0.16, 0.33, 0.57), (0.51, 0.68, 0.78)
    floors = []
    for level, name, y in [("L1", "Departures", 0), ("L2", "Gates", 6)]:
        boxes = [
            ((0, y - 0.3, 0), (60, 0.6, 32), ivory),
            ((0, y + 0.8, -15.7), (60, 1.6, 0.4), glass),
            ((-29.7, y + 0.8, 0), (0.4, 1.6, 32), glass),
            ((20, y + 1.6, -4), (4, 3.2, 4), blue),
            ((6, y + 0.25, 4), (5, 0.5, 3), glass),
        ]
        for x in (-23, -15, -7, 1, 9, 17, 25):
            boxes.append(((x, y + 1.5, -14), (0.6, 3, 0.6), blue))
            boxes.append(((x, y + 0.8, -10), (6, 1.6, 3), blue if level == "L2" else glass))
        for x in (-14, -9, -4, 1, 6, 11):
            boxes.append(((x, y + 0.5, 10), (4, 1, 2), glass))
        for i in range(6):
            boxes.append(((5 + 0.4 * i, y + 0.1 * i, 4), (0.4, 0.2 * i + 0.2, 2.8), ivory))
        data = model(boxes)
        (folder / f"{level}.glb").write_bytes(data)
        floors.append({"id": level, "name": name, "model_sha256": hashlib.sha256(data).hexdigest()})
    nodes = {
        key: {"floor": "L2" if y else "L1", "xyz_m": [x, y, z]}
        for key, x, y, z in [
            ("door", -24, 0, 12),
            ("desk", -9, 0, 0),
            ("lift_1", 20, 0, 0),
            ("lift_2", 20, 6, 0),
            ("stairs_1", 6, 0, 2),
            ("stairs_2", 6, 6, 2),
            ("screen", -6, 6, 0),
            ("gate", -23, 6, -7),
        ]
    }
    edges = [
        {
            "id": f"edge{i}",
            "src": a,
            "dst": b,
            "kind": kind,
            "via_m": via,
            "distance_m": d,
            "extra_s": wait,
            "step_free": kind != "stairs",
        }
        for i, (a, b, kind, d, wait, via) in enumerate(
            [
                ("door", "desk", "walk", 27, 0, [[-24, 0, 0]]),
                ("desk", "lift_1", "walk", 29, 0, []),
                ("lift_1", "lift_2", "elevator", 0, 42, []),
                ("lift_2", "screen", "walk", 26, 0, []),
                ("desk", "stairs_1", "walk", 16, 0, []),
                ("stairs_1", "stairs_2", "stairs", 12, 8, []),
                ("stairs_2", "screen", "walk", 13, 0, []),
                ("screen", "gate", "walk", 24, 0, [[-23, 6, 0]]),
            ]
        )
    ]
    manifest = {
        "schema_version": 1,
        "source": "training",
        "airport": "TEST",
        "terminal": "T1",
        "frame": "glTF-m-Y-up",
        "floors": floors,
        "nodes": nodes,
        "edges": edges,
        "entries": [{"id": "west", "name": "West entrance", "node": "door", "transfer_s": 90}],
        "gates": [{"id": "A1", "name": "Gate A1", "node": "gate", "checkpoints": ["desk", "screen"]}],
    }
    (folder / "terminal.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf8")


if __name__ == "__main__":
    folder = Path(sys.argv[1] if len(sys.argv) > 1 else ".rbcc/training-terminal")
    build(folder)
    print(f"Training pack created. Set GATEMATE_TERMINAL_DIR={folder} and restart.")
