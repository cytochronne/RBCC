"""Ticket parsing, real offline OCR and the browser's multipart upload contract."""

import tempfile
import unittest
from io import BytesIO
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from PIL import Image, ImageDraw, ImageFont

from backend import main, tickets
from backend.ticket_fields import Box, normalize, review

PATH = "/api/v2/t2/ticket/scan"


def read(*rows):
    return review(
        [
            Box(x * 280, y * 55, 180, 24, normalize(value))
            for y, row in enumerate(rows)
            for x, value in enumerate(row if isinstance(row, tuple) else (row,))
        ]
    )


class TicketParsing(unittest.TestCase):
    def test_aligned_bilingual_columns(self):
        result = read(
            "电子登机牌 BOARDING PASS",
            ("广州白云 CAN", "上海虹桥 SHA"),
            ("航班 Flight", "日期 Date", "座位 Seat"),
            ("ＣＺ ３１０１", "2026年12月19日", "12A"),
            ("航站楼 Terminal", "登机口 Gate", "登机时间 Boarding"),
            ("T2", "B256", "12:30"),
            ("登机口关闭时间 12:50", "预计起飞 13:05"),
            "机票号 1234567890123",
            "乘机人：测试姓名",
            "PNR:AB1234",
        )
        self.assertEqual(result.status, "review")
        self.assertEqual(
            result.fields.model_dump(),
            {
                "origin": "CAN",
                "destination": "SHA",
                "flight_number": "CZ3101",
                "flight_date": "2026-12-19",
                "seat": "12A",
                "gate": "B256",
                "terminal": "T2",
                "boarding_time": "12:30",
                "departure_time": "13:05",
                "cutoff_time": "12:50",
            },
        )
        self.assertEqual(result.gate_ref, "B255,B256")
        self.assertEqual(result.cutoff_at, "2026-12-19T12:50")
        self.assertEqual(result.warnings, [])

    def test_english_and_shared_gate(self):
        result = read(
            "FROM CAN",
            "TO HKG",
            "FLIGHT NO. CZ123",
            "DATE 21 JUL 2027",
            "TERMINAL 2",
            "GATE B270",
            "SEAT 26A",
            "BOARDING 8:45 PM",
            "GATE CLOSES AT 2105",
            "DEPARTURE 21:20",
        )
        self.assertEqual(result.gate_ref, "B269,270")
        self.assertEqual(result.fields.boarding_time, "20:45")
        self.assertEqual(result.fields.destination, "HKG")
        self.assertEqual(result.cutoff_at, "2027-07-21T21:05")

    def test_no_guesses_for_missing_and_conflicting_times(self):
        for rows in [
            ("日期 2026-08-30", "登机时间 12:00", "值机截止 11:45", "起飞 12:30"),
            ("出票日期 2026-08-30", "登机截止 12:00"),
            ("DATE 12DEC", "GATE CLOSES 12:00"),
            ("DATE 2026-02-29", "GATE CLOSES 12:00"),
            ("DATE 2026-03-02", "GATE CLOSES 23:55", "DEPARTURE 00:10"),
            ("DATE 2026-03-02", "BOARDING 12:10", "GATE CLOSES 12:00"),
            ("DATE 2026-03-02", "GATE CLOSES 12:10", "GATE CLOSES 12:15"),
        ]:
            with self.subTest(rows=rows):
                result = read("CZ3101", "登机口 B253", *rows)
                self.assertIsNone(result.cutoff_at)
                self.assertEqual(result.gate_ref, "B253")
                self.assertTrue(result.warnings)

    def test_out_of_scope_or_ambiguous_ticket(self):
        for extra in [
            "FROM SZX",
            "TO CAN",
            "广州白云国际机场 T3",
            "Terminal 1",
            "FROM CAN T3",
            "CAN → CAN",
            "FLIGHT MU1234",
            "GATE A152",
        ]:
            with self.subTest(extra=extra):
                result = read("CZ3101", "GATE B251", "2026-06-15", "登机截止 11:05", extra)
                self.assertNotEqual(result.status, "review")
                self.assertIsNone(result.gate_ref)
                self.assertIsNone(result.cutoff_at)
        unknown = read("GATE Z999")
        self.assertEqual(unknown.fields.gate, "Z999")
        self.assertIsNone(unknown.gate_ref)


def image_bytes(kind="PNG", text=False):
    image = Image.new("RGB", (850, 480), "white")
    if text:
        draw = ImageDraw.Draw(image)
        font = ImageFont.load_default(size=46)
        for i, line in enumerate(
            [
                "FLIGHT CZ3101",
                "DATE 19 DEC 2026",
                "GATE B251",
                "GATE CLOSES 12:50",
                "DEPARTURE 13:05",
            ]
        ):
            draw.text((40, 30 + 85 * i), line, font=font, fill="black")
    buf = BytesIO()
    image.save(buf, format=kind)
    return buf.getvalue()


class TicketUpload(unittest.TestCase):
    def setUp(self):
        root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.enterContext(patch.object(main, "DB", root / "test.sqlite"))
        self.client = self.enterContext(TestClient(main.app))
        self.client.post("/api/auth/guest", json={}).raise_for_status()

    def upload(self, data):
        response = self.client.post(PATH, files={"file": ("private.png", data, "image/png")})
        self.assertEqual(response.headers["cache-control"], "no-store")
        self.assertNotIn("private.png", response.text)
        return response

    def test_real_ocr_and_plan(self):
        response = self.upload(image_bytes(text=True))
        self.assertEqual(response.status_code, 200, response.text)
        result = response.json()
        self.assertEqual(result["fields"]["flight_number"], "CZ3101")
        self.assertEqual(result["gate_ref"], "B251")
        self.assertEqual(result["cutoff_at"], "2026-12-19T12:50")
        plan = self.client.post(
            "/api/v2/t2/plan",
            json={
                "gate": result["gate_ref"],
                "origin": "3F",
                "start_at": "2026-12-19T10:00:00+08:00",
                "cutoff_at": result["cutoff_at"] + "+08:00",
            },
        )
        self.assertTrue(plan.is_success, plan.text[:200])

    def test_session_and_content_limits(self):
        self.assertEqual(self.client.post(PATH, json={}).status_code, 415)
        self.assertEqual(self.upload(b"").status_code, 422)
        self.assertEqual(self.upload(b"fake png").status_code, 415)
        self.assertEqual(self.client.post(PATH, files={"other": b"1"}).status_code, 422)
        self.assertEqual(
            self.client.post(PATH, files={"file": b"1", "extra": b"2"}).status_code, 400
        )
        with patch.object(tickets, "MAX_BYTES", 500):
            self.assertEqual(self.upload(b"a" * 501).status_code, 413)
        with patch.object(tickets, "MAX_BODY", 500):
            self.assertEqual(self.upload(b"a" * 501).status_code, 413)
        with patch.object(tickets, "MAX_PIXELS", 100):
            self.assertEqual(self.upload(image_bytes()).status_code, 413)
        self.client.cookies.clear()
        self.assertEqual(self.upload(b"private").status_code, 401)

    def test_private_text_and_unreadable_photos(self):
        raw = ["Passenger: Alicia", "PNR:AB1234", "Ticket No. 1234567890123"]
        mock = self.enterContext(patch.object(tickets, "engine"))
        mock.return_value.return_value = (
            [([(0, 0), (100, 0), (100, 20), (0, 20)], value, 0.99) for value in raw],
            None,
        )
        self.assertEqual(self.upload(image_bytes()).status_code, 422)
        mock.return_value.return_value[0].append(([(0, 50), (100, 70)], "FLIGHT CZ123", 0.99))
        mock.return_value.return_value[0].append(([(0, 80), (100, 100)], "GATE A60", 0.4))
        result = self.upload(image_bytes())
        self.assertEqual(result.status_code, 200)
        self.assertIsNone(result.json()["gate_ref"])
        for value in ["Alicia", "AB1234", "1234567890123"]:
            self.assertNotIn(value, result.text)
            self.assertNotIn(value.encode(), main.DB.read_bytes())

    def test_supported_containers(self):
        for kind in ["HEIF", "JPEG", "PNG", "WEBP"]:
            with self.subTest(kind=kind), tickets.decode(image_bytes(kind)) as image:
                self.assertEqual(image.mode, "RGB")
                self.assertEqual(image.size, (850, 480))
