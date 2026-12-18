"""V2 navigation: isolated local data, deterministic Amap replies and no paid calls."""

import json
import os
import tempfile
import unittest
from datetime import datetime
from pathlib import Path
from unittest.mock import patch

import httpx
from fastapi.testclient import TestClient

from backend import deepseek, load_local_settings, main
from backend.navigation import amap
from scripts.build_training_terminal import build


class NavigationTest(unittest.TestCase):
    def setUp(self):
        root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.root = root
        self.folder = root / "terminal"
        build(self.folder)
        self.file = self.folder / "terminal.json"
        self.pack = json.loads(self.file.read_text())
        self.enterContext(patch.object(main, "DB", root / "nav.sqlite"))
        self.enterContext(
            patch.dict(
                os.environ,
                {
                    "GATEMATE_TERMINAL_DIR": str(self.folder),
                    "AMAP_WEB_SERVICE_KEY": "unlisted-test-key",
                },
                clear=True,
            )
        )
        self.http = self.enterContext(patch.object(amap.httpx, "get"))
        self.client = self.enterContext(TestClient(main.app))
        self.client.post("/api/auth/guest", json={}).raise_for_status()
        self.query = {
            "kind": "indoor",
            "map_version": self.catalog()["map_version"],
            "entry_id": "west",
            "gate_id": "A1",
        }
        self.drive = {
            "origin": {"lng": 112.3456789, "lat": 23.21},
            "crs": "GCJ-02",
            "share_with_amap": True,
        }
        self.reply = {
            "status": "1",
            "route": {
                "paths": [
                    {
                        "distance": "4050",
                        "cost": {"duration": "417"},
                        "steps": [
                            {"polyline": "112.345679,23.21;112.35,23.22"},
                            {"polyline": "112.35,23.22;112.36,23.23"},
                        ],
                    }
                ]
            },
        }
        self.response(self.reply)

    def response(self, data):
        self.http.return_value = httpx.Response(
            200, json=data, request=httpx.Request("GET", amap.ENDPOINT)
        )

    def catalog(self):
        return self.client.get("/api/v2/navigation").raise_for_status().json()

    def save(self):
        self.file.write_text(json.dumps(self.pack))
        self.query["map_version"] = self.catalog()["map_version"]

    def combined(self):
        self.pack.update(source="surveyed", verified_by="unit test only")
        self.pack["entries"][0].update(
            dropoff={"lng": 112.36, "lat": 23.23}, handoff_radius_m=30, step_free_transfer=True
        )
        self.save()
        return {**self.query, **self.drive, "kind": "door_to_gate"}

    def post(self, query, code=200):
        res = self.client.post("/api/v2/routes", json=query)
        self.assertEqual(res.status_code, code, res.text[:200])
        self.assertNotIn("unlisted-test-key", res.text)
        self.assertIn("no-store", res.headers["cache-control"])
        return res.json()

    def test_load_local_env_without_overriding_process(self):
        file = self.root / ".env"
        file.write_text(
            'export DEEPSEEK_API_KEY="test-key"\nAMAP_WEB_SERVICE_KEY=unused\nRBCC_LLM_URL=https://invalid\n'
        )
        load_local_settings(file)
        self.assertEqual(deepseek.config(), (deepseek.ENDPOINT, deepseek.DEFAULT_MODEL, "test-key"))
        self.assertEqual(os.environ["AMAP_WEB_SERVICE_KEY"], "unlisted-test-key")
        self.assertNotIn("RBCC_LLM_URL", os.environ)

    def test_no_session(self):
        self.client.cookies.clear()
        self.assertEqual(self.client.get("/api/v2/navigation").status_code, 401)
        self.post(self.query, 401)
        self.http.assert_not_called()

    def test_indoor_training_and_step_free(self):
        data = self.post(self.query)
        self.assertEqual(data["indoor"]["source"], "training")
        self.assertEqual(data["handoff"]["transfer_s"], 0)
        self.assertIsNone(data["outdoor"])
        self.assertIn("stairs", [s["kind"] for s in data["indoor"]["segments"]])
        moves = self.post(self.query | {"step_free": True})["indoor"]["segments"]
        self.assertEqual([s["dst"] for s in moves], ["desk", "lift_1", "lift_2", "screen", "gate"])
        self.assertEqual((moves[2]["from_floor"], moves[2]["to_floor"]), ("L1", "L2"))
        self.assertEqual(moves[0]["points_m"][1], [-24, 0, 0])
        self.http.assert_not_called()

    def test_registered_mobility_constraint_is_enforced(self):
        self.client.post(
            "/api/auth/register",
            json={
                "user_id": "passenger",
                "password": "example-pass-123",
                "support": {"wheelchair": True},
            },
        ).raise_for_status()
        data = self.post(self.query | {"step_free": False})
        self.assertIn("elevator", [s["kind"] for s in data["indoor"]["segments"]])
        self.assertNotIn("wheelchair", json.dumps(data))
        self.pack["edges"][2]["open"] = False
        self.save()
        self.post(self.query, 422)

    def test_no_synthetic_handoff_or_unvalidated_transfer(self):
        self.post(self.query | self.drive | {"kind": "door_to_gate"}, 422)
        self.combined()
        self.pack["entries"][0]["step_free_transfer"] = False
        self.save()
        self.post(self.query | self.drive | {"kind": "door_to_gate", "step_free": True}, 422)
        self.http.assert_not_called()

    def test_combined_route_reuses_trip_without_mutating_it(self):
        trip = self.client.post("/api/journeys", json={}).raise_for_status().json()
        data = self.post(self.combined())
        start = datetime.fromisoformat(data["calculated_at"])
        arrival = datetime.fromisoformat(data["handoff"]["indoor_start"])
        end = datetime.fromisoformat(data["movement_end"])
        self.assertEqual((arrival - start).total_seconds(), 417 + 90)
        self.assertEqual((end - arrival).total_seconds(), data["indoor"]["duration_s"])
        self.assertFalse(data["includes_service_time"])
        self.assertEqual(len(data["outdoor"]["polyline"]), 3)
        self.http.assert_called_once()
        self.assertEqual(self.http.call_args.args, (amap.ENDPOINT,))
        params = self.http.call_args.kwargs["params"]
        self.assertEqual(params["origin"], "112.345679,23.210000")
        self.assertEqual(params["destination"], "112.360000,23.230000")
        self.assertEqual(params["show_fields"], "cost,polyline")
        self.assertEqual(self.client.get("/api/journeys/" + trip["id"]).json(), trip)

    def test_different_dropoff_does_not_connect(self):
        req = self.combined()
        self.reply["route"]["paths"][0]["steps"][-1]["polyline"] = "112.35,23.22;112.36,23.24"
        self.response(self.reply)
        self.assertIn("outside", self.post(req, 422)["detail"])

    def test_no_implicit_consent_or_invalid_origin(self):
        req = self.combined()
        for changes in ({"share_with_amap": v} for v in (False, 1, "true", None)):
            self.post(req | changes, 422)
        for changes in (
            {"crs": "WGS84"},
            {"origin": {"lng": 200, "lat": 0}},
            {"destination": {"lng": 0, "lat": 0}},
            {"entry_id": "missing"},
        ):
            self.post(req | changes, 422)
        self.http.assert_not_called()

    def test_drive_without_indoor_data_and_disabled_provider(self):
        self.file.unlink()
        self.assertEqual(self.catalog()["status"], "not_configured")
        req = self.drive | {"kind": "driving", "destination": {"lng": 112.36, "lat": 23.23}}
        self.assertIsNone(self.post(req)["indoor"])
        self.http.reset_mock()
        os.environ["RBCC_OFFLINE"] = "1"
        self.post(req, 503)
        os.environ.pop("RBCC_OFFLINE")
        os.environ.pop("AMAP_WEB_SERVICE_KEY")
        self.post(req, 503)
        self.http.assert_not_called()

    def test_provider_failures_and_no_secret_echo(self):
        query = self.combined()
        for data, status in [
            ({"status": "0", "info": "unlisted-test-key"}, 502),
            ({"status": "1", "route": {"paths": []}}, 422),
            ({"status": "1", "route": {"paths": [{}]}}, 502),
        ]:
            self.response(data)
            self.post(query, status)
        self.http.side_effect = httpx.ReadTimeout("unlisted-test-key")
        self.post(query, 504)

    def test_model_digest_and_stale_version(self):
        version = self.query["map_version"]
        url = f"/api/v2/maps/{version}/L1.glb"
        self.assertEqual(self.client.get(url).content[:4], b"glTF")
        self.assertEqual(self.client.get(url.replace("L1", "B5")).status_code, 404)
        self.pack["edges"][2]["open"] = False
        self.save()
        self.post(self.query | {"map_version": version}, 409)
        self.assertEqual(self.client.get(url).status_code, 409)
        (self.folder / "L1.glb").write_bytes(b"broken")
        self.assertEqual(self.catalog()["status"], "invalid")
        self.post(self.query, 503)
        self.http.assert_not_called()

    def test_invalid_manifest(self):
        for patch_data in ({"dst": "missing"}, {"kind": "stairs", "step_free": True}):
            self.pack["edges"][0].update(patch_data)
            self.file.write_text(json.dumps(self.pack))
            self.assertEqual(self.catalog()["status"], "invalid")
            self.pack["edges"][0]["dst"] = "desk"

    def test_schema_exposes_three_entry_modes(self):
        schema = main.app.openapi()["paths"]["/api/v2/routes"]["post"]
        body = schema["requestBody"]["content"]["application/json"]["schema"]
        self.assertEqual(set(body["discriminator"]["mapping"]), {"driving", "indoor", "door_to_gate"})
