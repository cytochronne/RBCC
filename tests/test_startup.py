"""Check the opt-in launch guard without network traffic or stored credentials."""

import unittest
from unittest.mock import patch

import httpx

from backend import __main__ as launcher, deepseek


class DeepSeekStartup(unittest.TestCase):
    def setUp(self):
        self.enterContext(patch("sys.argv", ["backend", "--require-deepseek", "--no-browser"]))
        self.ready = self.enterContext(patch.object(launcher, "ready", return_value=False))
        self.server = self.enterContext(patch.object(launcher, "run_server"))
        self.config = self.enterContext(patch.object(deepseek, "config"))
        self.config.return_value = (deepseek.ENDPOINT, "deepseek-flash", "test-only")
        self.post = self.enterContext(patch.object(httpx, "post"))

    def test_requires_real_provider_and_free_port(self):
        for config in (None, ("https://example.invalid", "other", "other-key")):
            self.config.return_value = config
            with self.assertRaises(SystemExit):
                launcher.main()
        self.ready.return_value = True
        with self.assertRaises(SystemExit):
            launcher.main()
        self.post.assert_not_called()
        self.server.assert_not_called()

    def test_no_offline_fallback_on_failure(self):
        for status in (401, 402, 503, 200):
            self.post.return_value = httpx.Response(
                status, request=httpx.Request("POST", deepseek.ENDPOINT), json={}
            )
            with self.assertRaises(SystemExit):
                launcher.main()
        self.server.assert_not_called()

    def test_launch_after_response(self):
        self.post.return_value = httpx.Response(
            200,
            request=httpx.Request("POST", deepseek.ENDPOINT),
            json={"choices": [{"message": {"content": "Hello!"}}]},
        )
        launcher.main()
        self.assertEqual(self.post.call_args.args[0], deepseek.ENDPOINT)
        self.server.assert_called_once_with(8766)
