"""Optional browser test. Run python tests/browser_access.py after building frontend/dist.

Use the actual passenger API, planning engine and browser bundle. Both external
providers return synthetic responses. No local key or live service needed.
"""

import os
import socket
import sys
import tempfile
import threading
import time
from contextlib import contextmanager
from datetime import datetime, timedelta
from pathlib import Path
from unittest.mock import patch

import httpx
import uvicorn
from playwright.sync_api import expect, sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from backend import main
from backend.navigation import access, amap
from test_access import END, KEY, START, VIA, drive, poi, transit, walking

ORIGIN = "广州测试起点"
DROP_OFF = "广州白云国际机场T2航站楼国际出发层"
STATION = "机场北(地铁站)"


def upstream(endpoint, *, params, **kwargs):
    assert params["key"] == KEY
    if endpoint == access.PLACES:
        places = {
            ORIGIN: [poi(ORIGIN)],
            "广州白云国际机场T2航站楼出发层": [
                poi("广州白云国际机场T3航站楼出发层", "T3", location=END),
                poi("白云机场T2航站楼国内出发层", "DOM", location=END),
                poi(DROP_OFF, "INT", location=END),
            ],
            "机场北地铁站": [
                poi("白云机场北站", "RAIL", location=END),
                poi(STATION, "METRO", location=END),
            ],
        }
        data = {"pois": places[params["keywords"]]}
    else:
        assert endpoint in access.ENDPOINTS.values()
        for name, expected in [("origin", START), ("destination", END)]:
            assert list(map(float, params[name].split(","))) == list(map(float, expected.split(",")))
        if endpoint == access.ENDPOINTS["walking"]:
            data = {"route": {"paths": [{
                "distance": "1800", "duration": "1380",
                "steps": [walking(START, VIA), walking(VIA, END)],
            }]}}
        else:
            data = {"route": {"paths": [drive()]} if endpoint == amap.ENDPOINT else {"transits": [transit()]}}
    return httpx.Response(200, json={"status": "1", **data}, request=httpx.Request("GET", endpoint))


@contextmanager
def service():
    env = {"AMAP_WEB_SERVICE_KEY": KEY, "RBCC_OFFLINE": "0", "DEEPSEEK_API_KEY": "test-model"}
    def answer(url, **kwargs):
        messages = kwargs["json"]["messages"]
        assert "A152" in messages[0]["content"] and ORIGIN not in str(messages)
        assert messages[1]["content"] == "我的登机口是哪个？"
        return httpx.Response(
            200, json={"choices": [{"message": {"content": "前往 A152 登机口。"}}]},
            request=httpx.Request("POST", url),
        )
    with (
        tempfile.TemporaryDirectory() as folder,
        patch.object(main, "DB", Path(folder) / "browser.sqlite"),
        patch.dict(os.environ, env, clear=True),
        patch.object(amap.httpx, "post", side_effect=answer),
        patch.object(amap.httpx, "get", side_effect=upstream) as calls,
        socket.socket() as sock,
    ):
        sock.bind(("127.0.0.1", 0))
        server = uvicorn.Server(uvicorn.Config(main.app, log_level="error"))
        thread = threading.Thread(target=server.run, kwargs={"sockets": [sock]}, daemon=True)
        thread.start()
        try:
            deadline = time.monotonic() + 10
            while thread.is_alive() and not server.started and time.monotonic() < deadline:
                time.sleep(0.02)
            assert server.started, "Local server failed to start"
            yield f"http://127.0.0.1:{sock.getsockname()[1]}/", calls
        finally:
            server.should_exit = True
            thread.join(10)
            assert not thread.is_alive(), "Local server failed to stop"


def check(page, url, calls, mode):
    # Inspect external map handoff without ever sending fixture data to Amap.
    from urllib.parse import urlparse, parse_qs
    page.route("https://www.amap.com/**", lambda route: route.fulfill(
        status=200, content_type="text/html", body="<body>map</body>"
    ))
    page.set_default_timeout(35000)
    errors, access_requests = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def observe(request):
        if "/api/v2/access/" in request.url:
            access_requests.append(request)

    page.on("request", observe)
    calls.reset_mock()
    page.goto(url)
    page.get_by_role("button", name="2D", exact=True).click()
    cutoff = datetime.now(access.CHINA).replace(second=0, microsecond=0) + timedelta(hours=3)
    page.get_by_role("combobox", name="登机口").select_option("A152")
    page.get_by_label("登机截止").fill(cutoff.strftime("%Y-%m-%dT%H:%M"))
    page.get_by_role("button", name="下一步 · 前往机场").click()
    panel = page.locator(".t2-access")
    consent = panel.get_by_role("checkbox", name="同意将搜索词和起终点坐标发送至高德地图")
    field = panel.get_by_role("textbox", name="出发地点")
    search = panel.get_by_role("button", name="搜索起点")
    plan = panel.get_by_role("button", name="规划到机场路线")
    origin = panel.get_by_role("button", name=ORIGIN)
    target = STATION if mode == "transit" else DROP_OFF
    destination = panel.get_by_role("button", name=target)
    if mode != "driving":
        panel.get_by_role("button", name="公交" if mode == "transit" else "步行").click()
    if mode == "transit":
        departure = cutoff - timedelta(hours=2)
        panel.get_by_label("计划出发时间").fill(departure.strftime("%Y-%m-%dT%H:%M"))
    expect(consent).not_to_be_checked()
    field.fill(ORIGIN)
    field.press("Enter")
    expect(search).to_be_disabled()
    assert not access_requests
    calls.assert_not_called()
    consent.check()
    search.click()
    origin.click()
    expect(destination).to_be_visible()
    expect(panel.locator(".access-places button")).to_have_count(1)
    destination.click()
    expect(plan).to_be_enabled()

    # Changing the start must invalidate the old destination and pending plan.
    panel.get_by_role("button", name="更换起点").click()
    expect(plan).to_have_count(0)
    expect(panel.get_by_role("button", name="更换终点")).to_have_count(0)
    field.fill(ORIGIN)
    search.click()
    origin.click()
    destination.click()
    with page.expect_response("**/api/v2/t2/plan") as inside:
        with page.expect_response("**/api/v2/access/route") as road:
            plan.click()
        response = road.value
        assert response.ok, response.text()
        leg = response.json()
        assert leg["mode"] == mode and leg["provider"] == "amap"
        if mode == "transit":
            assert datetime.fromisoformat(leg["departure_at"]) == departure
        arrival = datetime.fromisoformat(leg["arrival_at"])
        expect(panel.locator(".access-estimate")).to_contain_text(arrival.strftime("%H:%M"))
        expect(panel.locator(".access-pair")).to_contain_text(target)
        route = page.locator(".t2-access-map")
        expect(route.locator("polyline")).to_have_count(len(leg["steps"]))
        route.get_by_role("button", name="下一段").click()
        expect(route).to_contain_text(leg["steps"][0]["instruction"])
        expect(route.locator("polyline")).to_have_count(1)
        route.get_by_role("button", name="全程").click()
        expect(route.locator("polyline")).to_have_count(len(leg["steps"]))
        assert page.evaluate("document.body.scrollWidth <= window.innerWidth")
        target_mode = {"transit": "bus", "walking": "walk", "driving": "car"}[mode]
        link = urlparse(panel.get_by_role("link", name="在高德打开导航").get_attribute("href"))
        assert link.hostname == "uri.amap.com" and parse_qs(link.query)["mode"] == [target_mode]
        expect(route.locator("iframe")).to_have_count(0)
        route.get_by_role("button", name="加载高德地图").click()
        external = urlparse(route.locator("iframe").get_attribute("src"))
        params = parse_qs(external.query)
        assert external.hostname == "www.amap.com" and params["type"] == [target_mode]
        assert params["platform"] == ["pc"] and "key" not in params
        assert params["from"] == parse_qs(link.query)["from"]
        assert ORIGIN not in params["from"][0]
        route.get_by_role("button", name="返回路线示意").click()
        expect(route.locator("iframe")).to_have_count(0)
        panel.get_by_role("button", name="查看航站楼路线").click()
    indoor = inside.value
    assert indoor.ok, indoor.text()
    trip = indoor.request.post_data_json
    start = datetime.fromisoformat(trip["start_at"])
    assert (start - arrival).total_seconds() == 5 * 60, (start, arrival)
    assert trip["origin"] == ("B1" if mode == "transit" else "3F")
    assert trip["gate"] == "A152"
    assert datetime.fromisoformat(trip["cutoff_at"]) == cutoff
    result = indoor.json()
    assert result["schedule"]["solver"] == "PAJP" and result["stages"]
    assert result["stages"][0]["floor"] == trip["origin"]
    expect(panel).to_be_hidden()
    expect(page.locator(".t2-stages")).to_contain_text(trip["origin"])
    expect(page.locator(".t2-linkout").first).to_contain_text(arrival.strftime("%H:%M"))
    page.get_by_role("button", name="行程设置", exact=True).click()
    dialog = page.get_by_role("dialog", name="行程设置")
    dialog.get_by_label("下车至室内起点预留（分钟）").fill("9")
    with page.expect_response("**/api/v2/t2/plan") as updated:
        dialog.get_by_role("button", name="更新行程").click()
    assert updated.value.ok, updated.value.text()
    revised = datetime.fromisoformat(updated.value.request.post_data_json["start_at"])
    assert (revised - arrival).total_seconds() == 9 * 60
    expect(page.locator(".t2-strip")).to_contain_text("抵达机场")
    page.get_by_role("button", name="行程助手", exact=True).click()
    field = page.get_by_label("询问行程")
    field.fill("我的登机口是哪个？")
    with page.expect_response("**/api/v2/t2/ask") as answer:
        field.press("Enter")
    assert answer.value.ok and ORIGIN not in answer.value.request.post_data
    expect(page.locator(".t2-question")).to_contain_text("前往 A152 登机口。")
    assert all(r.post_data_json["share_with_amap"] is True for r in access_requests)
    assert all(KEY not in r.url + (r.post_data or "") for r in access_requests)
    assert calls.call_count == len(access_requests) == 5
    assert not errors, errors


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("RBCC_TEST_CHROMIUM") or None,
            args=["--enable-unsafe-swiftshader"],
        )
        for width, height, mode in [(1440, 900, "driving"), (390, 844, "transit"), (768, 1024, "walking")]:
            page = browser.new_page(viewport={"width": width, "height": height})
            try:
                # Per-case database so each independent visitor has a fresh IP quota.
                with service() as (url, calls):
                    check(page, url, calls, mode)
                print("Passed:", mode, width, flush=True)
            except Exception:
                print(page.locator("body").inner_text()[-1500:])
                raise
            finally:
                page.close()
        browser.close()
