"""Offline browser checks for private travel preferences and ticket stop choices."""

import os
import re
import shutil
from pathlib import Path

from browser_equipment import service
from playwright.sync_api import expect, sync_playwright


def check_route(result, speed):
    stages = result["stages"]
    assert stages[-1]["kind"] == "gate"
    walks = [s for s in stages if s["distance_m"] > 0]
    assert walks
    for stage in walks:
        # Each leg rounds up to a second. Allow for rounded map distances.
        delta = stage["walk_s"] - stage["distance_m"] / speed
        assert -0.02 <= delta <= 1.02, (stage["name"], stage["walk_s"], stage["distance_m"], speed)


def check(page, url, width):
    page.set_default_timeout(30000)
    errors, writes = [], []
    profile = url + "/api/account/travel-profile"
    plan = url + "/api/v2/t2/plan"
    page.on("pageerror", lambda exc: errors.append(str(exc)))

    def offline(route):
        req = route.request
        if not req.url.startswith(url + "/"):
            errors.append("Unexpected external request")
            route.abort()
            return
        if req.method == "POST" and req.url == profile:
            writes.append(req)
        route.continue_()

    page.route("**/*", offline)

    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def capture(name):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        if folder := os.getenv("RBCC_CAPTURE"):
            path = Path(folder)
            path.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=path / f"preferences-{width}-{name}.png", animations="disabled")

    def home():
        page.goto(url)
        button("2D").click()
        if button("展开行程").is_visible():
            button("展开行程").click()
        expect(button("设置出行偏好")).to_be_visible()
        expect(button("试跑全程")).to_be_enabled()

    def submit(endpoint, name):
        with page.expect_response(endpoint) as event:
            button(name).click()
        reply = event.value
        assert reply.request.method == "POST" and reply.ok, reply.text()
        return reply

    def itinerary(name, gate, speed):
        reply = submit(plan, name)
        trip = reply.request.post_data_json
        assert trip["gate"] == gate and trip["origin"] == "3F"
        for key in ("age", "age_group", "wheelchair", "walk_mps", "support", "travel_profile"):
            assert f'"{key}"' not in reply.request.post_data, f"Private field in plan: {key}"
        result = reply.json()
        check_route(result, speed)
        expect(button("开始 Live")).to_be_enabled()
        return trip, result

    def assisted(result):
        assert result["step_free"]
        assert not any(s["kind"] in ("stairs", "escalator") for s in result["stages"])
        assert all(s["kind"] == "lift" for s in result["stages"] if s["next_floor"])

    # No profile is required. An untouched ticket keeps the familiar direct demo.
    home()
    capture("home")
    button("设置出行偏好").click()
    dialog = page.get_by_role("dialog", name="出行偏好", exact=True)
    expect(dialog).to_be_visible()
    capture("profile")
    expect(button("保存偏好")).to_be_disabled()
    button("跳过").click()
    expect(dialog).not_to_be_visible()
    original, direct = itinerary("试跑全程", "B268", 68 / 60)
    assert not writes and not original.get("stops") and not original.get("shops")
    assert not direct["step_free"]

    home()
    button("设置出行偏好").click()
    expect(dialog).to_be_visible()
    dialog.get_by_role("spinbutton", name="年龄（岁）").fill("73")
    expect(dialog.get_by_role("spinbutton")).to_have_count(1)
    expect(dialog).to_contain_text("自动估算")
    button("需要轮椅").click()
    capture("dialog")
    saved = submit(profile, "保存偏好")
    assert saved.request.post_data_json == {"age": 73, "walk_mps": None, "wheelchair": True}
    assert saved.json() == {"configured": True}
    assert len(writes) == 1
    expect(dialog).not_to_be_visible()
    ticket = page.locator(".t2-new")
    expect(ticket).to_be_visible()
    expect(ticket).not_to_contain_text("轮椅")
    expect(ticket).not_to_contain_text(re.compile(r"(?<!\d)73(?!\d)"))

    # Duty-free shopping can be requested before a gate is known.
    for name in ("喝咖啡", "用餐", "逛免税店"):
        button(name).click()
        expect(button(name)).to_have_attribute("aria-pressed", "true")
    page.get_by_role("combobox", name="喝咖啡停留时间").select_option("15")
    page.get_by_role("combobox", name="登机口", exact=True).select_option("A145")
    page.get_by_label("登机截止", exact=True).fill("2027-03-13T17:30")
    capture("ticket")
    button("下一步 · 前往机场").click()
    button("自行填写到达时间").click()
    page.get_by_role("combobox", name="室内起点").select_option("3F")
    page.get_by_label("到达室内起点").fill("2027-03-13T14:00")
    international, route = itinerary("规划至登机口", "A145", 0.8)
    assisted(route)
    assert international["shops"] and {"food", "cafe"} <= {s["kind"] for s in international["stops"]}
    stages = route["stages"]
    assert any(s["kind"] == "cafe" and s["service_s"] == 900 for s in stages)
    assert any(s["kind"] == "food" and s["floor"] == "4F" for s in stages)
    assert [s["next_floor"] for s in stages if s["next_floor"]] == ["4F", "3F"]
    assert {"shop", "security"} <= {s["kind"] for s in stages}
    assert any(v["node"] == "duty" for v in route["schedule"]["visits"])
    capture("international")

    # The same guest's private preferences survive a reload. A coffee request
    # alone keeps the domestic sample and never adds duty-free shopping.
    home()
    button("喝咖啡").click()
    domestic, route = itinerary("试跑全程", "B268", 0.8)
    assisted(route)
    assert not domestic["shops"] and not any(s["kind"] == "shop" for s in route["stages"])
    assert any(s["kind"] == "cafe" for s in route["stages"])
    assert any(s["kind"] == "lift" and s["next_floor"] == "2F" for s in route["stages"])
    visits = page.get_by_label("计划停留", exact=True)
    expect(visits).to_contain_text("10 分钟")
    expect(visits).to_contain_text(next(s["name"] for s in route["stages"] if s["kind"] == "cafe"))
    capture("domestic")

    # Choosing duty-free shopping without a ticket selects an international demo.
    home()
    button("逛免税店").click()
    sample, route = itinerary("试跑全程", "A145", 0.8)
    assert sample["shops"] and any(s["kind"] == "shop" for s in route["stages"])

    # The earlier departure in the international sample leaves room for
    # all three default visits, including accessible dining on another floor.
    home()
    for name in ("用餐", "喝咖啡", "逛免税店"):
        button(name).click()
    _, combined = itinerary("试跑全程", "A145", 0.8)
    assisted(combined)
    assert combined["schedule"]["status"] == "ok"
    assert len(combined["schedule"]["visits"]) == 3
    expect(visits).to_contain_text("45 分钟")
    capture("combined")

    # Changing assistance retains the age and uses the automatic estimate.
    home()
    button("设置出行偏好").click()
    expect(dialog.get_by_role("spinbutton", name="年龄（岁）")).to_have_value("")
    expect(button("需要轮椅")).to_have_attribute("aria-pressed", "false")
    button("不需要").click()
    estimate = submit(profile, "保存偏好").request.post_data_json
    assert estimate == {"walk_mps": None, "wheelchair": False} and len(writes) == 2
    expect(dialog).not_to_be_visible()
    button("喝咖啡").click()
    _, route = itinerary("试跑全程", "B268", 54 / 60)
    assert not route["step_free"]
    assert any(s["kind"] == "cafe" for s in route["stages"])
    # The same private settings are reachable after planning. Clearing from
    # the account dialog recalculates the trip without discarding the cafe.
    button("个人需求").click()
    account = page.get_by_role("dialog", name="个人需求", exact=True)
    account.get_by_role("button", name="设置出行偏好").click()
    button("清除偏好").click()
    with page.expect_response(plan) as event:
        reply = submit(profile, "确认清除")
    assert reply.json() == {"configured": False}
    cleared = event.value.json()
    check_route(cleared, 68 / 60)
    assert not cleared["step_free"] and any(s["kind"] == "cafe" for s in cleared["stages"])
    expect(account).to_be_visible()
    button("关闭旅客设置").click()

    # Overlong optional stops can be dropped without editing the flight.
    home()
    button("用餐").click()
    page.get_by_role("combobox", name="用餐停留时间").select_option("120")
    _, late = itinerary("试跑全程", "B268", 68 / 60)
    assert late["schedule"]["status"] == "late"
    capture("late")
    trip, short = itinerary("取消餐饮和免税停留", "B268", 68 / 60)
    assert not trip.get("stops") and short["schedule"]["status"] == "ok"
    expect(visits).to_have_count(0)
    assert not errors, errors


if __name__ == "__main__":
    expect.set_options(timeout=15000)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("RBCC_TEST_CHROMIUM") or shutil.which("chromium"),
            args=["--disable-webgl", "--disable-background-networking"],
        )
        for width, height in [(1440, 900), (390, 844)]:
            with service() as base:
                page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
                try:
                    check(page, base, width)
                    print("Passed private travel preferences:", width, flush=True)
                finally:
                    page.close()
        browser.close()
