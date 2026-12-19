"""Browser host for the mobile document. Serve only explicitly named public assets."""

import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).parent
SITE = "https://panzersaikou.github.io/model_T2/"
OFF = {"live": False}


def assets():
    bundle = ROOT / "mobile/bundle"
    public = ROOT / "frontend/public/app"
    phone = json.loads((bundle / "phone.json").read_text(encoding="utf8"))["html"]
    shell = (HERE / "shell.html").read_text(encoding="utf8")
    shell = shell.replace("{{service}}", (HERE / "online.js").read_text(encoding="utf8"))
    for tag, placeholder in [("style", "{{style}}"), ("script", "{{app}}")]:
        start, end = f"<{tag}>", f"</{tag}>"
        content = phone[phone.index(start):phone.rindex(end) + len(end)]
        shell = shell.replace(placeholder, content, 1)
    files = {name: (public / name).read_bytes() for name in (
        "apple-touch-icon.png", "icon-192.png", "icon-512.png", "maskable-512.png",
    )}
    files["index.html"] = shell.encode()
    files["airport.bin"] = (public / "t2.glb.gz").read_bytes()
    files["manifest.webmanifest"] = (HERE / "manifest.webmanifest").read_bytes()
    files["three.LICENSE.txt"] = (bundle / "three.LICENSE.txt").read_bytes()
    worker = (HERE / "worker.js").read_bytes()
    version = hashlib.sha256(worker)
    for data in files.values():
        version.update(data)
    files["worker.js"] = worker.replace(b"{{version}}", version.hexdigest()[:16].encode())
    return files
