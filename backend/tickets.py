"""On-device OCR for a single uploaded ticket. Only selected travel fields leave this module."""

from contextlib import closing
from functools import lru_cache
from io import BytesIO
from threading import Lock

from fastapi import APIRouter, HTTPException, Request
from PIL import Image, ImageOps, UnidentifiedImageError
from pillow_heif import register_heif_opener
from python_multipart.exceptions import FormParserError
from starlette.concurrency import run_in_threadpool
from starlette.datastructures import UploadFile
from starlette.formparsers import MultiPartException, MultiPartParser

from . import accounts
from .ticket_fields import Box, ScanResult, normalize, review

register_heif_opener()
MAX_BYTES = 10 * 1024 * 1024
MAX_BODY = MAX_BYTES + 64 * 1024
MAX_PIXELS = 24_000_000
OCR_LOCK = Lock()
FILE_SCHEMA = {
    "type": "object",
    "required": ["file"],
    "properties": {"file": {"type": "string", "format": "binary"}},
}


async def read_image(request):
    # Bound the actual stream, including chunked requests. Keep the single file in RAM.
    if (
        request.headers.get("content-type", "").split(";")[0].strip().lower()
        != "multipart/form-data"
    ):
        raise HTTPException(415, "请使用 multipart/form-data 上传图片。")

    async def limited():
        total = 0
        async for chunk in request.stream():
            total += len(chunk)
            if total > MAX_BODY:
                raise HTTPException(413, "请上传 10 MB 以内的图片。")
            yield chunk

    parser = MultiPartParser(request.headers, limited(), max_files=1, max_fields=0)
    parser.spool_max_size = MAX_BODY
    parser.max_file_size = MAX_BODY  # Starlette < 0.46
    try:
        form = await parser.parse()
    except (MultiPartException, FormParserError, ValueError):
        raise HTTPException(400, "请仅上传一张机票图片。") from None
    try:
        file = form.get("file")
        if not isinstance(file, UploadFile) or not file.size:
            raise HTTPException(422, "请在 file 字段中上传一张图片。")
        if file.size > MAX_BYTES:
            raise HTTPException(413, "请上传 10 MB 以内的图片。")
        return await file.read()
    finally:
        await form.close()


@lru_cache(maxsize=1)
def engine():
    # Defer loading the bundled Chinese + English models until the first request.
    import onnxruntime

    onnxruntime.disable_telemetry_events()
    from rapidocr_onnxruntime import RapidOCR

    return RapidOCR(intra_op_num_threads=2, inter_op_num_threads=1)


def decode(data):
    try:
        with Image.open(BytesIO(data), formats=("JPEG", "PNG", "WEBP", "HEIF")) as image:
            w, h = image.size
            if w * h > MAX_PIXELS:
                raise HTTPException(413, "图片超过 2400 万像素，请裁剪到机票区域。")
            if min(w, h) < 32 or max(w, h) > min(w, h) * 12 or getattr(image, "n_frames", 1) != 1:
                raise HTTPException(422, "请使用清晰的单张静态机票图片。")
            image.thumbnail((1800, 1800))
            image = ImageOps.exif_transpose(image)
            if "A" in image.getbands() or "transparency" in image.info:
                rgba = image.convert("RGBA")
                image = Image.new("RGB", rgba.size, "white")
                image.paste(rgba, mask=rgba.getchannel("A"))
            return image.convert("RGB")
    except Image.DecompressionBombError:
        raise HTTPException(413, "图片像素过高，请裁剪到机票区域。") from None
    except (UnidentifiedImageError, OSError, ValueError, SyntaxError, EOFError):
        raise HTTPException(415, "无法读取图片，请使用 JPG、PNG、WebP 或 HEIC。") from None


def scan(data: bytes) -> ScanResult:
    if not OCR_LOCK.acquire(blocking=False):
        raise HTTPException(429, "正在识别另一张机票，请稍后重试。")
    try:
        with decode(data) as image:
            try:
                results, _ = engine()(image)
            # Native OCR libraries use several exception types and may include input in errors.
            except Exception:  # noqa: BLE001
                raise HTTPException(503, "本地识别服务不可用，请稍后重试或手动填写。") from None
        boxes = []
        for points, text, score in results or []:
            if score < 0.65:
                continue
            xs, ys = zip(*points)
            boxes.append(
                Box(min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys), normalize(text))
            )
        result = review(boxes)
        fields = result.fields
        if result.status == "review" and not (
            fields.flight_number
            or fields.gate
            or fields.cutoff_time
            or (
                fields.flight_date
                and (fields.origin or fields.departure_time or fields.boarding_time)
            )
        ):
            raise HTTPException(
                422, "未识别到机票信息，请裁剪到单个航段并保持文字清晰，或手动填写。"
            )
        return result
    finally:
        OCR_LOCK.release()


def routes(connect):
    router = APIRouter()

    @router.post(
        "/api/v2/t2/ticket/scan",
        response_model=ScanResult,
        openapi_extra={
            "requestBody": {
                "required": True,
                "content": {
                    "multipart/form-data": {"schema": FILE_SCHEMA},
                },
            }
        },
    )
    async def scan_ticket(request: Request):
        """Read a ticket image locally. Review the extracted fields before planning."""
        with closing(connect()) as db:
            if not accounts.current(db, request):
                raise HTTPException(401, "会话已过期，请刷新后再试。")
            accounts.limit(db, request, "ticket-scan")
        return await run_in_threadpool(scan, await read_image(request))

    return router
