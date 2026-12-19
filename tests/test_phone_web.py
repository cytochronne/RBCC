"""The public Pages demo must remain separate from Expo pairing and ticket data."""
import base64
import json
import os
from pathlib import Path
import secrets
import sqlite3
import subprocess
import tempfile
import time
import unittest
from unittest.mock import patch

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec, utils
from fastapi.testclient import TestClient
import httpx

from backend import deepseek, vision
from backend.ticket_fields import Reading
from deploy import expo
from deploy.phone import server, publish

ORIGIN = "https://demo-only.trycloudflare.com"
HEADERS = {"Origin": server.PAGE_ORIGIN, "CF-Connecting-IP": "192.0.2.10", "X-Forwarded-Proto": "https"}
CONFIG = (deepseek.OPENAI, "fake-chat", "fake-private-key-only-on-server")
QUESTION = dict(language="en", question="Explain boarding groups", gate="B268", floor="3F",
                stage="planned", mode="taxi", checked_in=False, bag_drop=True, live=False,
                clock="11:30", eta="13:21", cutoff="14:45", margin_min=84, buffer_min=10)
READING = Reading.model_validate(dict(status="single", fields=dict(
    flight_number="GM8822", flight_date="2027-05-24", origin="CAN", destination="PKX",
    terminal="T2", gate="B267", seat=None, boarding_time="14:20", departure_time="15:00", cutoff_time=None)))


class PhoneDemo(unittest.TestCase):
    def setUp(self):
        self.folder = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.enterContext(patch.dict(os.environ, {"RBCC_CAMPUS":"1", "OPENAI_API_KEY":CONFIG[-1]}, clear=True))
        self.enterContext(patch.object(expo, "connect", lambda: sqlite3.connect(self.folder / "test.sqlite")))
        app, self.room, self.url = server.build(ORIGIN, CONFIG)
        self.c = self.enterContext(TestClient(app, base_url=ORIGIN.replace("https:", "http:"),
                                             client=("127.0.0.1", 5555), headers=HEADERS))

    def join(self):
        challenge = secrets.token_bytes(32)
        response = self.c.post("/open", json={"challenge":base64.b64encode(challenge).decode()})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers["access-control-allow-origin"], server.PAGE_ORIGIN)
        data = response.json()
        self.assertTrue(data["chat"] and data["scan"])
        self.assertNotIn(CONFIG[-1],response.text)
        signature = base64.b64decode(data["signature"])
        key = serialization.load_der_public_key(base64.b64decode(self.room["public"]))
        key.verify(utils.encode_dss_signature(int.from_bytes(signature[:32],"big"),
                   int.from_bytes(signature[32:],"big")),challenge,ec.ECDSA(hashes.SHA256()))
        self.c.headers["x-yuntu-session"] = data["session"]

    def test_session_guards(self):
        self.assertEqual(self.c.post("/ask",json=QUESTION).status_code,403)
        self.assertEqual(self.c.post("/open",json={},headers={"origin":"https://unrelated.example"}).status_code,403)
        self.assertEqual(self.c.post("/open",json={"huge":"*"*300}).status_code,413)
        self.assertEqual(self.c.post("/open",json={},headers={"CF-Connecting-IP":"bad"}).status_code,403)
        self.join()
        for route in ["/connect","/_yuntu/scan","/api/v2/t2/ask"]:
            self.assertEqual(self.c.post(route,json={}).status_code,403)
        self.assertEqual(self.c.post("/scan",json={"image":"abcd"}).status_code,403)
        self.assertEqual(self.c.post("/ask",json={**QUESTION,"injected":"***"}).status_code,422)
        self.assertEqual(self.c.get("/.env").status_code,404)
        self.assertEqual(self.c.get("/session.json").json(),self.room)
        self.assertNotIn(CONFIG[-1],self.c.get("/index.html").text)
        self.assertTrue(self.c.get(self.url[len(ORIGIN):]).is_success)
        self.room['expires']=int(time.time())-1
        self.assertEqual(self.c.post("/ask",json=QUESTION).status_code,403)

    def test_cors_chat_ticket_and_budget(self):
        os.environ["RBCC_CHAT_DAILY_LIMIT"]="1"
        req=self.c.options("/ask",headers={"Access-Control-Request-Method":"POST",
            "Access-Control-Request-Headers":"content-type,x-yuntu-session"})
        self.assertEqual(req.status_code,200)
        self.join()
        with patch.object(expo.httpx, "post",return_value=httpx.Response(200,request=httpx.Request("POST",CONFIG[0]),
                         json={"choices":[{"message":{"content":"Check your boarding group."}}]})) as chat:
            self.assertEqual(self.c.post("/ask",json=QUESTION).json(),{"answer":"Check your boarding group."})
            self.assertEqual(self.c.post("/ask",json=QUESTION).status_code,429)
            self.assertEqual(chat.call_count,1)
            self.assertNotIn(CONFIG[-1],str(chat.call_args.kwargs["json"]))
        with patch.object(vision, "extract", return_value=READING) as scan:
            image=base64.b64encode(b"\xff\xd8\xff\xe0"+b"\x00"*30).decode()
            self.assertEqual(self.c.post("/scan",json={"consent":False,"image":image}).status_code,403)
            scan.assert_not_called()
            result=self.c.post("/scan",json={"consent":True,"image":image})
            self.assertEqual(result.status_code,200,result.text)
            self.assertEqual(result.json()["gate_ref"],"B267")
            self.assertEqual(result.json()["cutoff_at"],"2027-05-24T14:45")
            self.assertEqual(result.headers["cache-control"],"no-store")

    def test_guests_on_shared_wifi_have_separate_limits(self):
        os.environ["RBCC_CHAT_USER_MINUTE_LIMIT"] = "1"
        self.join()
        with patch.object(expo.httpx, "post", return_value=httpx.Response(
            200, request=httpx.Request("POST", CONFIG[0]),
            json={"choices": [{"message": {"content": "Priority boarding"}}]},
        )):
            self.assertEqual(self.c.post("/ask", json=QUESTION).status_code, 200)
            self.assertEqual(self.c.post("/ask", json=QUESTION).status_code, 429)
            del self.c.headers["x-yuntu-session"]
            self.join()
            self.assertEqual(self.c.post("/ask", json=QUESTION).status_code, 200)

    def test_expo_still_requires_code(self):
        client=self.enterContext(TestClient(expo.make_app("123456",CONFIG)))
        self.assertEqual(client.post("/ask",json=QUESTION).status_code,403)
        self.assertEqual(client.post("/connect",headers={"x-yuntu-code":"123456"}).status_code,200)

    def test_updates_do_not_overwrite_newer_presenter(self):
        repo=self.folder / "pages"
        repo.mkdir()
        subprocess.run(["git","init","-b","gh-pages"],cwd=repo,check=True,capture_output=True)
        (repo/"session.json").write_text('{"live":false}')
        (repo/"index.html").write_text("unchanged")
        publish.git(repo,"add","index.html","session.json")
        publish.git(repo,"commit","-m","Initial")
        remote=self.folder / "repo.git"
        publish.git(repo,"clone","--bare",str(repo),str(remote))
        def stored():
            return json.loads(publish.git(remote,"show","gh-pages:session.json"))
        publish.update(self.folder,str(remote),dict(self.room,secret="must not be published"))
        self.assertEqual(stored(),self.room)
        newer=dict(self.room,public="another presenter")
        publish.update(self.folder,str(remote),newer)
        publish.update(self.folder,str(remote),self.room,closing=True)
        self.assertEqual(stored(),newer)
        publish.update(self.folder,str(remote),newer,closing=True)
        self.assertEqual(stored(),{"live":False})
        self.assertEqual(publish.git(remote,"show","gh-pages:index.html"),"unchanged")
