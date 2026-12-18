"""Exercise the pinned GLB adapter without network calls or a model checkout."""

import hashlib
import os
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest.mock import patch

import httpx
from fastapi import FastAPI
from fastapi.testclient import TestClient

from backend.navigation import walk_asset as asset

ENDPOINT = "/api/v2/walk/model.glb"
CONTENT = b"glTF-tiny-test-model"
CHECKSUM = hashlib.sha256(CONTENT).hexdigest()


class Pieces(httpx.SyncByteStream):
    def __init__(self, parts):
        self.parts = parts

    def __iter__(self):
        yield from self.parts


class WalkAssetTest(unittest.TestCase):
    def setUp(self):
        base = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.root = base / "RBCC"
        self.root.mkdir()
        self.sibling = base / "model_T2" / asset.ASSET
        self.configured = base / "user-model" / asset.ASSET
        self.cache = self.root / ".rbcc" / "model_T2" / asset.ASSET
        self.enterContext(patch.dict(os.environ, {
            "RBCC_OFFLINE": "1", "GITHUB_TOKEN": "secret-test-token",
        }, clear=True))
        self.enterContext(patch.object(asset, "ROOT", self.root))
        self.enterContext(patch.object(asset, "SHA256", CHECKSUM))
        self.enterContext(patch.object(asset, "SIZE", len(CONTENT)))
        self.enterContext(patch.object(asset, "CHUNK", 4))
        self.stream = self.enterContext(patch.object(asset.httpx, "stream"))
        asset._verified.cache_clear()
        self.addCleanup(asset._verified.cache_clear)
        app = FastAPI()
        app.include_router(asset.router)
        self.client = self.enterContext(TestClient(app))

    def upstream(self, parts=(CONTENT,), status=200, **headers):
        os.environ["RBCC_OFFLINE"] = "0"
        result = httpx.Response(status, headers=headers, stream=Pieces(parts))
        self.stream.return_value.__enter__.return_value = result

    def success(self, path=ENDPOINT):
        response = self.client.get(path)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.content, CONTENT)
        self.assertEqual(response.headers["content-type"], "model/gltf-binary")
        self.assertEqual(response.headers["etag"], f'"{CHECKSUM}"')
        self.assertEqual(response.headers["content-length"], str(len(CONTENT)))

    def unavailable(self):
        response = self.client.get(ENDPOINT)
        self.assertEqual(response.status_code, 503, response.text)
        self.assertNotIn("secret-test-token", response.text)
        self.assertNotIn(str(self.root.parent), response.text)
        self.assertNotIn(asset.URL, response.text)
        self.assertEqual(list(self.cache.parent.glob("*")), [self.cache] if self.cache.exists() else [])

    def install(self, path, content=CONTENT):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(content)

    def test_explicit_directory_read_only_and_conditional_request(self):
        self.install(self.configured)
        os.environ["GATEMATE_MODEL_T2_DIR"] = str(self.configured.parents[1])
        self.success()
        self.success()
        self.assertEqual(asset._verified.cache_info().misses, 1)
        response = self.client.get(ENDPOINT, headers={"If-None-Match": f'"{CHECKSUM}"'})
        self.assertEqual(response.status_code, 304)
        self.assertEqual(response.content, b"")
        self.assertFalse(self.cache.exists())
        self.stream.assert_not_called()

    def test_sibling_and_changed_file_invalidates_cached_verification(self):
        self.install(self.sibling)
        self.success()
        replacement = self.sibling.with_suffix(".tmp")
        replacement.write_bytes(b"x" * len(CONTENT))
        replacement.replace(self.sibling)
        self.unavailable()
        self.assertEqual(self.sibling.read_bytes(), b"x" * len(CONTENT))
        self.stream.assert_not_called()

    def test_offline_missing_and_invalid_models_never_download(self):
        self.unavailable()
        self.install(self.cache, b"truncated")
        self.install(self.sibling, b"x" * len(CONTENT))
        self.unavailable()
        self.stream.assert_not_called()

    def test_fetch_is_pinned_lazy_and_cached_across_restarts(self):
        self.upstream([CONTENT[:5], CONTENT[5:]], **{"Content-Length": str(len(CONTENT))})
        self.client.get("/openapi.json").raise_for_status()
        self.assertEqual(self.client.get("/api/v2/walk/other.glb").status_code, 404)
        self.stream.assert_not_called()
        self.success(ENDPOINT + "?url=https://example.invalid/&file=../other.glb")
        self.stream.assert_called_once()
        method, url = self.stream.call_args.args
        self.assertEqual(method, "GET")
        self.assertEqual(url, "https://raw.githubusercontent.com/panzersaikou/model_T2/"
                              "358ee06e2b3035b556f1b6c06b95993e8915f1aa/assets/T2-interior.glb")
        options = self.stream.call_args.kwargs
        self.assertEqual(options["headers"], {"Accept-Encoding": "identity"})
        self.assertFalse(options["trust_env"])
        self.assertFalse(options["follow_redirects"])
        self.assertIsNotNone(options["timeout"].read)
        self.assertNotIn("secret-test-token", str(self.stream.call_args))
        self.assertEqual(self.cache.read_bytes(), CONTENT)
        asset._verified.cache_clear()
        os.environ["RBCC_OFFLINE"] = "1"
        self.success()
        self.stream.assert_called_once()

    def test_corrupt_or_partial_response_does_not_replace_old_cache(self):
        self.install(self.cache, b"corrupt")
        for parts in [[CONTENT[:-1]], [b"x" * len(CONTENT)], [CONTENT, b"excess"]]:
            self.upstream(parts)
            self.unavailable()
            self.assertEqual(self.cache.read_bytes(), b"corrupt")
        self.upstream()
        self.success()
        self.assertEqual(self.cache.read_bytes(), CONTENT)

    def test_reject_redirect_wrong_length_and_encoded_content_before_reading(self):
        def forbidden():
            self.fail("Untrusted body should not be read.")
            yield b""

        for status, headers in [
            (302, {"location": "https://example.invalid/"}),
            (404, {}),
            (206, {}),
            (200, {"content-length": "123456789"}),
            (200, {"content-encoding": "gzip"}),
        ]:
            self.upstream(forbidden(), status, **headers)
            self.unavailable()

    def test_transport_timeout_cleanup_and_retry(self):
        def interrupted():
            yield CONTENT[:2]
            raise httpx.ReadTimeout("secret-test-token " + asset.URL)

        self.upstream(interrupted())
        self.unavailable()
        self.upstream()
        self.success()

    def test_wall_clock_limit_for_slow_responses(self):
        self.upstream()
        with patch.object(asset, "time") as clock:
            clock.monotonic.side_effect = [0, 120]
            self.unavailable()

    def test_concurrent_requests_share_a_single_download(self):
        self.upstream()
        with ThreadPoolExecutor(max_workers=4) as pool:
            list(pool.map(self.success, [ENDPOINT] * 4))
        self.stream.assert_called_once()

    def test_cache_directory_and_input_symlinks_rejected(self):
        self.install(self.configured)
        self.sibling.parent.mkdir(parents=True)
        try:
            self.sibling.symlink_to(self.configured)
            (self.root / ".rbcc").symlink_to(self.root.parent, target_is_directory=True)
        except OSError as error:
            self.skipTest(f"Directory links unavailable on this system ({error.errno})")
        self.upstream()
        response = self.client.get(ENDPOINT)
        self.assertEqual(response.status_code, 503)
        self.stream.assert_not_called()
        self.assertEqual(self.configured.read_bytes(), CONTENT)
