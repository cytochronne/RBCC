"""Exercise the original first-person T2 experience against a running GateMate server.

Run python tests/browser_walk.py with RBCC_TEST_URL set to the server base URL.
For offline runs start the server with GATEMATE_MODEL_T2_DIR pointing at model_T2.
On a software renderer RBCC_WALK_DPR=0.4 lowers raster cost without changing
the viewport, model, animation clock or collision checks.
"""

import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


CHAPTERS = [
    "T2 出发大厅",
    "H 岛 国内值机",
    "天空舞台",
    "45 号门 雨夜",
    "四层 餐饮平台",
    "到达 行李提取",
    "西五指廊 B253",
]


def check_tour(page):
    # Observe actual chapter changes. Polling from Python can miss a short
    # chapter during rendering, especially on machines without a GPU.
    page.evaluate(
        """() => {
            const cinema = document.querySelector('#cinema');
            const chapter = document.querySelector('#chapter');
            const run = window.walkCheck = { chapters: [] };
            const observer = new MutationObserver(() => {
                if (cinema.style.display === 'block') {
                    run.start ??= performance.now();
                    const title = chapter.textContent.trim();
                    if (title && run.chapters.at(-1) !== title) run.chapters.push(title);
                } else if (run.start != null) {
                    run.seconds = (performance.now() - run.start) / 1000;
                    observer.disconnect();
                }
            });
            observer.observe(cinema, {attributes: true, attributeFilter: ['style']});
            observer.observe(chapter, {childList: true});
        }"""
    )
    page.keyboard.press("t")
    expect(page.locator("#cinema")).to_be_visible()
    expect(page.locator(".hud")).to_be_hidden()
    page.wait_for_function("window.walkCheck.seconds > 0", polling=250, timeout=50000)
    result = page.evaluate("window.walkCheck")
    assert [" ".join(name.split()) for name in result["chapters"]] == CHAPTERS, result
    # The display restores on the first frame at or after the 35 s boundary.
    assert 34.8 <= result["seconds"] < 42, result
    expect(page.locator(".hud")).to_be_visible()
    expect(page.locator("#loc")).to_contain_text("3F")
    print(f"Tour passed: 7 chapters in {result['seconds']:.2f} s", flush=True)


def start_guidance(page):
    """Compare the browser's live request and displayed guidance with the PAJP plan."""
    target = page.locator("#target")
    with page.expect_response("**/api/v2/walk/plan") as planned:
        page.keyboard.press("g")
    response = planned.value
    assert response.ok, response.status
    body = response.request.post_data_json
    assert (body["floor"], body["stage"], body["gate"]) == (3, 0, "B253")
    assert (body["x"], body["y"]) == (-49, 161.9), "Tour did not restore the spawn point"
    result = response.json()
    assert result["version"] == "T2Walk-358ee06"
    assert result["schedule"]["solver"] == "PAJP" and result["distance_m"] > 0
    steps = result["steps"]
    assert [s["kind"] for s in steps if s["kind"] != "shop"] == ["check", "sec", "lift", "gate"]
    assert steps[0]["floor"] == 3 and len(steps[0]["path_xy"]) > 1
    assert steps[-1]["floor"] == 2 and "B253" in steps[-1]["name"]
    expect(target).to_contain_text("H 岛")
    page.keyboard.press("g")
    expect(target).to_be_empty()

    # Both dialogs use the same node. A queued close event from the ticket
    # must not cancel a newly opened route preview.
    panel = page.locator("#panel")
    page.locator("#ticket").click()
    panel.get_by_role("button", name="路线规划", exact=True).click()
    expect(page.locator("#plan-result")).to_contain_text("PAJP")
    panel.locator(".close").click()
    page.locator("#route-plan").click()
    select = page.locator("#walk-gate")
    preview = page.locator("#plan-result")
    coffee = page.locator("#walk-coffee")
    minutes = page.locator("#walk-time")
    expect(select).to_have_value("B253")
    expect(preview).to_contain_text("PAJP")
    select.select_option("A168")
    expect(preview).to_contain_text("国际联检")
    expect(preview).to_contain_text("A168")
    select.select_option("B253")
    expect(preview).to_contain_text("国内安检")
    coffee.check()
    expect(preview).to_contain_text("云间咖啡")
    minutes.fill("1")
    expect(preview).to_contain_text("已略过咖啡停留")
    expect(preview).to_contain_text("预计晚到")
    minutes.fill("90")
    coffee.uncheck()
    expect(preview).to_contain_text("PAJP")
    expect(preview).not_to_contain_text("云间咖啡")
    page.locator("#begin-guide").click()
    expect(page.locator("#panel")).to_be_hidden()
    expect(target).to_contain_text("H 岛")


def check(page, url):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(30000)
    expect.set_options(timeout=15000)
    with page.expect_response("**/api/v2/walk/model.glb", timeout=120000) as model:
        page.goto(url, wait_until="domcontentloaded", timeout=60000)
    assert model.value.ok, f"Model download failed: {model.value.status}"
    assert model.value.headers.get("content-length") == "50579724"
    expect(page.locator("#view[data-ready=yes]")).to_be_visible(timeout=60000)
    loc, hud = page.locator("#loc"), page.locator(".hud")
    panel, picker = page.locator("#panel"), page.locator("#picker")
    target = page.locator("#target")
    key = page.keyboard.press

    def capture(name):
        if folder := os.getenv("RBCC_CAPTURE"):
            page.screenshot(path=str(Path(folder) / f"walk-{name}.jpg"), quality=92)

    def act(label):
        panel.get_by_role("button", name=label, exact=True).click()

    def go(floor, name):
        key("m")
        picker.get_by_role("button", name=f"{floor}F", exact=True).click()
        picker.get_by_role("button", name=name, exact=True).click()
        expect(picker).to_be_hidden()
        expect(loc).to_contain_text(f"{floor}F")

    def interact(label):
        focus = page.locator("#focus")
        expect(focus).to_be_visible()
        expect(focus).to_contain_text(label)
        key("e")

    expect(loc).to_contain_text("3F · 出发大厅")
    expect(page.locator("#stage-title")).to_contain_text("44 号门")
    expect(page.locator("#step")).to_contain_text("GM 201")
    expect(page.locator("#radar")).to_be_visible()
    capture("spawn")
    key("h")
    expect(hud).to_be_hidden()
    key("h")
    expect(hud).to_be_visible()
    night = page.locator("#night")
    expect(night).to_have_text("日间")
    night.click()
    expect(night).to_have_text("雨夜")
    night.click()
    expect(night).to_have_text("日间")
    check_tour(page)

    start_guidance(page)
    # The radar rotates and moves with the actual player pose.
    radar = page.locator("#radar")
    before = radar.evaluate("canvas => canvas.toDataURL()")
    page.keyboard.down("w")
    try:
        page.wait_for_function(
            "image => document.querySelector('#radar').toDataURL() !== image", arg=before
        )
    finally:
        page.keyboard.up("w")
    go(3, "H 岛自助值机")
    interact("办理值机")
    expect(panel).to_contain_text("GM 201")
    expect(panel).to_contain_text("B253")
    act("确认值机")
    expect(panel.locator(".ticket")).to_contain_text("B253")
    capture("ticket")
    act("前往国内安检")
    interact("核验")
    act("模拟核验")
    expect(panel).to_contain_text("已完成安检")
    act("前往换乘 2F 电梯")
    interact("乘梯")
    act("乘梯至 2F")
    expect(loc).to_contain_text("2F")
    expect(target).to_contain_text("B253")

    go(2, "B253 登机口")
    interact("B253")
    act("扫描登机牌")
    expect(panel).to_contain_text("已完成登机")
    act("前往 35 号转盘")
    expect(loc).to_contain_text("1F")
    interact("查找行李")
    act("确认提取")
    expect(page.locator("#notice")).to_contain_text("行李已领取")

    go(4, "云间咖啡")
    interact("选购")
    act("拿铁")
    page.locator("#ticket").click()
    expect(panel).to_contain_text("拿铁")
    expect(panel).to_contain_text("橙色行李箱")
    panel.locator(".close").click()
    # Exercise the actual animated transitions, including a manual skip.
    go(3, "餐饮层电梯")
    interact("乘梯")
    act("体验模拟扶梯")
    skip = page.locator("#ride-skip")
    expect(skip).to_be_visible()
    expect(skip).to_be_hidden(timeout=30000)
    expect(loc).to_contain_text("4F")
    expect(page.locator("#receipt")).to_contain_text("模拟扶梯")
    go(4, "下行至出发厅")
    interact("乘梯")
    act("乘梯至 3F")
    expect(skip).to_be_visible()
    key("Escape")
    expect(loc).to_contain_text("3F")
    go(2, "自动步道")
    interact("乘坐")
    act("踏上自动步道")
    expect(skip).to_be_visible()
    expect(skip).to_be_hidden(timeout=60000)
    expect(page.locator("#receipt")).to_contain_text("74 米")
    go(3, "45 号门")
    expect(page.locator("#focus")).to_contain_text("入口")
    night.click()
    expect(night).to_have_text("雨夜")
    capture("rain")
    assert not errors, errors


if __name__ == "__main__":
    base = os.getenv("RBCC_TEST_URL", "http://127.0.0.1:8770").rstrip("/")
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("RBCC_TEST_CHROMIUM") or None,
            args=["--enable-unsafe-swiftshader"],
        )
        try:
            page = browser.new_page(
                viewport={"width": 1366, "height": 800},
                device_scale_factor=float(os.getenv("RBCC_WALK_DPR", "1")),
            )
            check(page, base + "/t2")
            print("Passed T2 first-person walk", flush=True)
        finally:
            browser.close()
