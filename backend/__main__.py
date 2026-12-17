"""Launch the local demo and open it when ready."""

import argparse
import asyncio
import sys
import threading
import time
import webbrowser
from urllib.request import urlopen

import httpx
import uvicorn


def verify_deepseek():
    """Run one synthetic turn before binding a socket, without a user session or fallback."""
    from . import deepseek
    from .journey import fresh
    from .runtime import ModelError, model_turn
    from .tools import Tools

    settings = deepseek.config()
    if not settings or settings[0] != deepseek.ENDPOINT:
        raise SystemExit(
            "DeepSeek is unavailable. Use the Windows account that saved the key, "
            "check offline settings or run .venv\\Scripts\\python.exe -m backend.deepseek."
        )
    print(f"Checking DeepSeek ({settings[1]}) with a synthetic request...", flush=True)
    probe = Tools(fresh("startup", revision=1))
    try:
        model_turn(probe, "Please say hello in a few words.", settings, httpx.post)
    except httpx.HTTPStatusError as exc:
        raise SystemExit(
            f"DeepSeek returned HTTP {exc.response.status_code}. Demo not started."
        ) from None
    except (
        ModelError,
        httpx.HTTPError,
        OSError,
        ValueError,
        TypeError,
        KeyError,
        IndexError,
        AttributeError,
    ) as exc:
        raise SystemExit(
            f"DeepSeek check failed ({type(exc).__name__}). Demo not started."
        ) from None
    print("DeepSeek responded successfully.", flush=True)


def ready(url):
    try:
        with urlopen(url + "openapi.json", timeout=0.5) as response:
            return b'"/api/journeys"' in response.read()
    except OSError:
        return False


def open_when_ready(url):
    for _ in range(50):
        if ready(url):
            webbrowser.open(url)
            return
        time.sleep(0.2)


def run_server(port):
    config = uvicorn.Config("backend.main:app", host="127.0.0.1", port=port)
    server = uvicorn.Server(config)
    if sys.platform == "win32":
        # Seeking cancels in-flight video ranges. The Windows proactor can raise
        # WinError 10054 on shutdown of those sockets even after successful seeks.
        with asyncio.Runner(loop_factory=asyncio.SelectorEventLoop) as runner:
            runner.run(server.serve())
    else:
        server.run()


def main():
    cli = argparse.ArgumentParser()
    cli.add_argument("--port", type=int, default=8766)
    cli.add_argument("--no-browser", action="store_true")
    cli.add_argument("--require-deepseek", action="store_true")
    args = cli.parse_args()
    url = f"http://127.0.0.1:{args.port}/"
    print(f"RBCC demo   {url}", flush=True)
    if ready(url):
        if args.require_deepseek:
            raise SystemExit(f"Port {args.port} already has a demo. Close it before restarting.")
        if not args.no_browser:
            webbrowser.open(url)
        return
    if args.require_deepseek:
        verify_deepseek()
    if not args.no_browser:
        threading.Thread(target=open_when_ready, args=(url,), daemon=True).start()
    run_server(args.port)


if __name__ == "__main__":
    main()
