"""Regression checks against the supplied model_T2 walk.json and viewer.js."""

import json
import unittest
from concurrent.futures import ThreadPoolExecutor
from itertools import pairwise
from math import ceil, cos, dist, nan, pi, sin
from pathlib import Path

from backend.navigation.walkmesh import WalkMesh


def square(size):
    return [(-size, -size), (size, -size), (size, size), (-size, size)]


def fixture(*obstacles, holes=()):
    return WalkMesh({
        "maps": {"1": [[square(10), *holes]]},
        "obstacles": {"1": obstacles},
    })


class WalkGeometryTest(unittest.TestCase):
    def test_direct_segment_stationary_point_and_rejected_endpoints(self):
        mesh = fixture()
        a, b = (0, 0), (8, 8)
        self.assertTrue(mesh.clear(1, a, a))
        self.assertEqual(mesh.path(1, a, b), [a, b])
        self.assertFalse(mesh.valid(99, a))
        self.assertIsNone(mesh.path(99, a, b))
        for invalid in [(11, 0), (nan, 0), (0, float("inf"))]:
            self.assertFalse(mesh.valid(1, invalid))
            self.assertFalse(mesh.clear(1, invalid, b))
            self.assertIsNone(mesh.path(1, a, invalid))

    def test_rotated_box_inflates_both_local_half_extents(self):
        angle = pi / 4
        mesh = fixture((0, 0, 8, 1, angle))
        def rotate(x, y):
            return x * cos(angle) - y * sin(angle), x * sin(angle) + y * cos(angle)
        self.assertFalse(mesh.valid(1, rotate(4.24, 0.74)))
        self.assertTrue(mesh.valid(1, rotate(4.26, 0.74)))
        self.assertTrue(mesh.valid(1, rotate(4.24, 0.76)))
        a, b = rotate(4.24, -4), rotate(4.24, 4)
        self.assertFalse(mesh.clear(1, a, b))
        path = mesh.path(1, a, b)
        self.assertGreater(len(path), 2)
        self.assertTrue(all(mesh.clear(1, p, q) for p, q in pairwise(path)))
        self.assertIsNone(mesh.path(1, (0, 0), b))

    def test_holes_and_narrow_openings(self):
        a, b = (-8, 0), (8, 0)
        # A 2 cm gap between inflated boxes is narrower than a raster cell.
        mesh = fixture((0, -5.26, 1, 10, 0), (0, 5.26, 1, 10, 0))
        self.assertTrue(mesh.clear(1, a, b))
        self.assertFalse(mesh.clear(1, (-8, 0.02), (8, 0.02)))
        self.assertIsNotNone(mesh.path(1, (-8, 1), (8, 1)))
        mesh = fixture(holes=[square(2)])
        self.assertFalse(mesh.valid(1, (0, 0)))
        self.assertFalse(mesh.clear(1, a, b))
        path = mesh.path(1, a, b)
        self.assertGreater(len(path), 2)
        self.assertTrue(all(mesh.clear(1, p, q) for p, q in pairwise(path)))
        self.assertIsNone(fixture((0, 0, 1, 20, 0)).path(1, a, b))

    def test_shared_mesh_concurrent_search_and_caller_owned_result(self):
        mesh = fixture((0, 0, 2, 7, pi / 6))
        pairs = [((-7, i), (7, -i)) for i in range(-6, 7)] * 4
        with ThreadPoolExecutor(max_workers=6) as workers:
            routes = list(workers.map(lambda pair: mesh.path(1, *pair), pairs))
        for (a, b), path in zip(pairs, routes):
            self.assertEqual((path[0], path[-1]), (a, b))
            self.assertEqual(path[::-1], mesh.path(1, b, a))
            self.assertTrue(all(mesh.clear(1, p, q) for p, q in pairwise(path)))
        routes[0].clear()
        self.assertEqual(mesh.path(1, *pairs[0]), routes[13])


class WalkModelTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data = Path(__file__).resolve().parents[1] / "backend/navigation/walk.json"
        cls.data = json.loads(data.read_bytes())
        cls.mesh = WalkMesh(cls.data)

    def test_four_original_viewer_journeys(self):
        # The same approaches and post-security position as validate.mjs.
        for floor, a, b in [
            (3, (-49, 146), (-35.65, 131.95)),
            (3, (-35.65, 131.95), (-111, -40.3)),
            (3, (-111, -49), (-270, -97)),
            (2, (-270, -97), (-511, 175.6)),
        ]:
            with self.subTest(floor=floor, origin=a):
                path = self.mesh.path(floor, a, b)
                self.assertEqual((path[0], path[-1]), (a, b))
                self.assertTrue(all(self.mesh.clear(floor, p, q) for p, q in pairwise(path)))
                self.assertLess(sum(dist(p, q) for p, q in pairwise(path)), 1.3 * dist(a, b))
                if a == (-111, -49):
                    self.assertTrue(all(y < -48 for _, y in path))
                self.check_viewer(floor, path)

    def check_viewer(self, floor, path):
        # Independent parity and rotated-box tests at the viewer's six samples/m.
        rings = [ring for poly in self.data["maps"][str(floor)] for ring in poly]
        edges = [(u, v) for ring in rings for u, v in pairwise([*ring, ring[0]])]
        boxes = [
            (a, b, w / 2 + 0.25, h / 2 + 0.25, cos(r), sin(r))
            for a, b, w, h, r in self.data["obstacles"][str(floor)]
        ]
        for p, q in pairwise(path):
            steps = max(1, ceil(dist(p, q) * 6))
            for i in range(steps + 1):
                x = p[0] + (q[0] - p[0]) * i / steps
                y = p[1] + (q[1] - p[1]) * i / steps
                crossings = sum(
                    (v > y) != (b > y) and x < u + (a - u) * (y - v) / (b - v)
                    for (u, v), (a, b) in edges
                )
                self.assertEqual(crossings % 2, 1, (floor, x, y))
                for a, b, w, h, c, s in boxes:
                    dx, dy = x - a, y - b
                    if abs(dx) > w + h or abs(dy) > w + h:
                        continue
                    if abs(dx * c + dy * s) < w and abs(dy * c - dx * s) < h:
                        self.fail(f"Viewer collision at {floor}F ({x}, {y})")

    def test_gate_and_lift_approaches_and_isolated_arrival_piers(self):
        lifts, gates = [], []
        for spot in self.data["spots"]:
            if spot["t"] not in ("lift", "gate"):
                continue
            point = (spot["x"] - 3.74 * sin(spot["a"]), spot["y"] + 3.74 * cos(spot["a"]))
            self.assertTrue(self.mesh.valid(spot["f"], point), spot["n"])
            (lifts if spot["t"] == "lift" else gates).append((spot["f"], point))
        self.assertEqual((len(lifts), len(gates)), (16, 89))
        for floor, gate in gates:
            self.assertTrue(any(
                level == floor and self.mesh.path(floor, lift, gate)
                for level, lift in lifts
            ), (floor, gate))
        for floor, gate in gates:
            if floor == 1:
                self.assertIsNone(self.mesh.path(1, (-35, 73), gate))
