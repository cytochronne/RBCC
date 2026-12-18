"""Serve the original, pinned model_T2 export on demand, without vendoring it."""

import hashlib
import os
import stat
import tempfile
import threading
import time
from functools import lru_cache
from pathlib import Path

import httpx
from fastapi import APIRouter, HTTPException, Request, Response
from fastapi.responses import StreamingResponse

ROOT = Path(__file__).resolve().parents[2]
COMMIT = "358ee06e2b3035b556f1b6c06b95993e8915f1aa"
ASSET = Path("assets/T2-interior.glb")
URL = f"https://raw.githubusercontent.com/panzersaikou/model_T2/{COMMIT}/{ASSET.as_posix()}"
SHA256 = "1101946b02316d03cc19b3260d2fecda88099163beb3b6777d2b172f00829fc4"
SIZE = 50_579_724
CHUNK = 512 * 1024
_lock = threading.Lock()
router = APIRouter(prefix="/api/v2/walk", tags=["Baiyun T2"])


@lru_cache(maxsize=1)
def _verified(path, fingerprint):
    # Cache one immutable, verified snapshot. Never reopen a checked pathname to
    # serve it, since another process could have replaced it in the meantime.
    with path.open("rb") as source:
        content = source.read(SIZE + 1)
    if len(content) != SIZE or hashlib.sha256(content).hexdigest() != SHA256:
        raise ValueError("Invalid model.")
    return content


def _read(path):
    if path.parent.is_symlink() or path.parent.parent.is_symlink():
        raise ValueError("Invalid model directory.")
    info = path.lstat()
    if not stat.S_ISREG(info.st_mode) or info.st_size != SIZE:
        raise ValueError("Invalid model file.")
    return _verified(path, (info.st_dev, info.st_ino, info.st_mtime_ns, info.st_ctime_ns, info.st_size))


def _download(path):
    # Keep all writes under the ignored project cache. The configured checkout
    # and sibling checkout are read-only sources even when their files are bad.
    for directory in (path.parents[2], path.parents[1], path.parent):
        if directory.is_symlink():
            raise ValueError("Invalid cache directory.")
        directory.mkdir(mode=0o700, exist_ok=True)
    deadline = time.monotonic() + 90
    temp = None
    try:
        with httpx.stream(
            "GET", URL, headers={"Accept-Encoding": "identity"}, trust_env=False,
            timeout=httpx.Timeout(15, connect=8), follow_redirects=False,
        ) as result:
            if result.status_code != 200 or result.headers.get("content-encoding", "identity") != "identity":
                raise ValueError("Unexpected model response.")
            length = result.headers.get("content-length")
            if length is not None and length != str(SIZE):
                raise ValueError("Wrong model size.")
            digest = hashlib.sha256()
            total = 0
            with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as out:
                temp = Path(out.name)
                for piece in result.iter_raw():
                    total += len(piece)
                    if total > SIZE or time.monotonic() >= deadline:
                        raise ValueError("Model download exceeded its limit.")
                    digest.update(piece)
                    out.write(piece)
            if total != SIZE or digest.hexdigest() != SHA256:
                raise ValueError("Invalid model download.")
        temp.replace(path)
    finally:
        if temp is not None:
            temp.unlink(missing_ok=True)


def _load():
    cache = ROOT / ".rbcc" / "model_T2" / ASSET
    configured = os.getenv("GATEMATE_MODEL_T2_DIR", "").strip()
    sources = [ROOT.parent / "model_T2" / ASSET]
    if configured:
        sources.insert(0, ROOT / Path(configured).expanduser() / ASSET)
    if not (ROOT / ".rbcc").is_symlink():
        sources.append(cache)
    with _lock:
        for source in sources:
            try:
                return _read(source)
            except (OSError, ValueError):
                continue
        if os.getenv("RBCC_OFFLINE") == "1":
            raise ValueError("Offline.")
        _download(cache)
        return _read(cache)


@router.get("/model.glb", response_class=StreamingResponse)
def model(request: Request):
    try:
        content = _load()
    except (OSError, ValueError, RuntimeError, httpx.HTTPError, httpx.InvalidURL):
        raise HTTPException(
            503, "T2 模型暂不可用。请打开原始 T2-interior.glb 文件，或检查模型目录后重试。"
        ) from None
    headers = {"ETag": f'"{SHA256}"', "Cache-Control": "private, no-cache"}
    if request.headers.get("if-none-match") == headers["ETag"]:
        return Response(status_code=304, headers=headers)
    headers["Content-Length"] = str(SIZE)
    return StreamingResponse(
        (content[i:i + CHUNK] for i in range(0, SIZE, CHUNK)),
        media_type="model/gltf-binary", headers=headers,
    )
