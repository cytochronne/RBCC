"""On-host ticket OCR. Never return, log or persist the image or full text."""

import re
import unicodedata
from calendar import month_abbr
from datetime import date
from functools import lru_cache
from io import BytesIO
from threading import Lock

from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import JSONResponse
from starlette.concurrency import run_in_threadpool

router = APIRouter()
MAX_BYTES = 8 * 1024 * 1024
lock = Lock()


def parse_ticket(lines):
    lines = [unicodedata.normalize("NFKC", line).strip().upper() for line in lines]
    text = " ".join(" ".join(lines).split())
    fields = {}

    def match(pattern):
        m = re.search(pattern, text)
        return m[1].replace(" ", "") if m else ""

    flight = match(
        r"(?:航班号?|FLIGHT|FLT)(?:[\s/]*(?:NO\.?|航班号?|FLIGHT))?[\s:/]*"
        r"((?:[A-Z][A-Z0-9]|\d[A-Z])[ -]?\d{1,4}[A-Z]?)(?![A-Z0-9])"
    )
    if not flight:
        flight = match(
            r"(?<![A-Z0-9])((?:CZ|MU|CA|HU|ZH|HO|MF|SC|FM|KN|JD|9C|3U|GX|CX|SQ|EK)"
            r" ?\d{2,4})(?![A-Z0-9])"
        )
    if flight:
        fields["number"] = flight.replace("-", "")
    gate = match(
        r"(?:登机口|GATE)(?:\s*/?\s*(?:登机口|GATE))?[\s:]*([A-Z]? ?\d{1,3}[A-Z]?)(?![A-Z0-9:])"
    )
    if gate:
        fields["gate"] = gate
    terminal = match(
        r"(?:CAN\s*T|广州白云\s*T|白云机场\s*T|(?:航站楼|TERMINAL)\s*:?\s*T?)\s*([123])(?!\d)"
    )
    if not terminal:
        terminal = match(r"(?<![A-Z0-9])T([123])(?!\d)")
    if terminal:
        fields["terminal"] = "T" + terminal
    departure = match(
        r"(?:起飞时间|起飞|DEPARTURE|DEPARTS?|STD)(?:\s*/?\s*(?:TIME|DEPARTURE|起飞时间))?"
        r"[\s:]*((?:[01]?\d|2[0-3])\s*:\s*[0-5]\d)(?!\d)"
    )
    if departure:
        fields["departure"] = departure.zfill(5)
    d = re.search(r"(?<!\d)(20\d\d)\s*[年./-]\s*(\d{1,2})\s*[月./-]\s*(\d{1,2})(?!\d)", text)
    # Do not guess the year from a short boarding-pass date.
    try:
        if d:
            fields["date"] = date(*map(int, d.groups())).isoformat()
        elif d := re.search(r"(?<!\d)(\d{1,2})[ -]?([A-Z]{3})[ -]?(20\d\d)(?!\d)", text):
            month = list(month_abbr).index(d[2].title())
            fields["date"] = date(int(d[3]), month, int(d[1])).isoformat()
    except ValueError:
        pass
    # An explicit destination label or a known route, never a passenger name.
    dest = match(r"(?:\bTO\b|目的地|到达站|\bCAN\b\s*[-→>]+)\s*:?\s*([A-Z]{3})(?![A-Z])")
    if dest:
        fields["destination"] = dest
    for city, code in (
        ("上海虹桥", "SHA"),
        ("北京首都", "PEK"),
        ("北京大兴", "PKX"),
        ("上海浦东", "PVG"),
        ("成都天府", "TFU"),
        ("东京羽田", "HND"),
        ("深圳宝安", "SZX"),
        ("杭州萧山", "HGH"),
    ):
        if city in text or re.search(rf"\b{code}\b", text):
            fields.setdefault("destination", code)
    return fields


@lru_cache(maxsize=1)
def engine():
    from rapidocr_onnxruntime import RapidOCR

    return RapidOCR(intra_op_num_threads=2, inter_op_num_threads=1)


def recognize(data):
    from PIL import Image, ImageOps

    try:
        with Image.open(BytesIO(data), formats=["JPEG", "PNG"]) as image:
            if image.width * image.height > 16_000_000 or max(image.size) > 6000:
                raise HTTPException(413, "请先缩小图片尺寸")
            image = ImageOps.exif_transpose(image).convert("RGB")
            image.thumbnail((2000, 2000))
    except (OSError, ValueError, Image.DecompressionBombError):
        raise HTTPException(422, "无法读取机票，请上传清晰的 JPG 或 PNG") from None
    with lock:
        result, _ = engine()(image)
    return parse_ticket([text for _, text, confidence in result or [] if confidence >= 0.6])


@router.post("/api/tickets/recognize")
async def read_ticket(request: Request):
    if request.headers.get("content-type") not in ("image/jpeg", "image/png"):
        raise HTTPException(415, "仅支持 JPG 或 PNG 图片")
    data = bytearray()
    async for chunk in request.stream():
        if len(data) + len(chunk) > MAX_BYTES:
            raise HTTPException(413, "图片大小请控制在 8 MB 以内")
        data.extend(chunk)
    try:
        fields = await run_in_threadpool(recognize, data)
    except ImportError:
        raise HTTPException(503, "本地识别依赖未安装，请更新 requirements.txt 或手动输入") from None
    if not fields:
        raise HTTPException(422, "未能识别航班信息，请换一张清晰图片或手动输入")
    return JSONResponse(fields, headers={"Cache-Control": "no-store"})
