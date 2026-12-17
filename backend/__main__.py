"""Launch the local demo and open it when ready."""

import argparse
import threading
import time
import webbrowser
from urllib.request import urlopen

import uvicorn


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


def main():
    cli = argparse.ArgumentParser()
    cli.add_argument("--port", type=int, default=8766)
    cli.add_argument("--no-browser", action="store_true")
    args = cli.parse_args()
    url = f"http://127.0.0.1:{args.port}/"
    print(f"RBCC demo   {url}", flush=True)
    if ready(url):
        if not args.no_browser:
            webbrowser.open(url)
        return
    if not args.no_browser:
        threading.Thread(target=open_when_ready, args=(url,), daemon=True).start()
    uvicorn.run("backend.main:app", host="127.0.0.1", port=args.port)


if __name__ == "__main__":
    main()
