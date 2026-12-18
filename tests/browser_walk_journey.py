"""Exercise T2 navigation and purchases through the running viewer's real controls.

Start the backend with GATEMATE_MODEL_T2_DIR pointing at the original model_T2.
RBCC_TEST_URL sets the base URL, RBCC_TEST_CHROMIUM selects an installed browser
and RBCC_WALK_DPR can reduce raster cost when using software WebGL. Set
RBCC_WALK_FULL=1 to auto-walk the long stretches instead of using the ticket's
next-stop shortcut after the initial 16× walks.
"""

import os

from playwright.sync_api import expect, sync_playwright


def check(page, url):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(30000)
    expect.set_options(timeout=20000)
    page.goto(url, wait_until="domcontentloaded", timeout=60000)
    el = page.locator
    expect(el("#view[data-ready=yes]")).to_be_visible(timeout=120000)
    expect(el("#loc")).to_contain_text("3F")
    auto, target, focus = el("#autowalk"), el("#target"), el("#focus")
    panel = el("#panel")

    def arrive(name):
        # Walking must stop at the actual interactable, without silently
        # checking in, shopping or boarding on the traveller's behalf.
        expect(target.locator(".wf-stop")).to_contain_text(name)
        expect(target).to_contain_text("已到达", timeout=90000)
        expect(auto).to_have_attribute("aria-pressed", "false")
        expect(focus).to_be_visible()
        expect(panel).to_be_hidden()

    speed = el('button[data-rate="16"]')
    speed.click()
    expect(speed).to_have_attribute("aria-pressed", "true")
    with page.expect_response("**/api/v2/walk/plan") as initial:
        auto.click()
    assert initial.value.ok, initial.value.status
    origin = initial.value.request.post_data_json
    assert (origin["floor"], origin["x"], origin["y"]) == (3, -49, 161.9)
    assert origin["speed"] == 1.2, "Playback speed changed the PAJP walking estimate"
    arrive("H 岛")
    expect(focus).to_contain_text("值机")
    print("44 号门 → H 岛 · 16×", flush=True)

    el("#route-plan").click()
    el("#walk-entry").select_option("p878")
    el("#walk-gate").select_option("B238")
    el("#walk-time").fill("180")
    el("#use-belts").check()
    el("#walk-stop").select_option("p895")
    el("#plus-stop").click()
    el("#walk-stop").select_option("p940")
    with page.expect_response(
        lambda r: r.url.endswith("/api/v2/walk/plan")
        and r.request.post_data_json.get("stops") == ["p895", "p940"]
    ) as planned:
        el("#plus-stop").click()
    response = planned.value
    assert response.ok, response.status
    query = response.request.post_data_json
    assert (query["floor"], query["x"], query["y"]) == (3, -14, 161.9)
    plan = response.json()
    assert plan["schedule"]["solver"] == "PAJP"
    assert [s["kind"] for s in plan["steps"]] == [
        "check", "shop", "sec", "lift", "shop", "walkway", "walkway", "walkway", "gate",
    ]
    expect(el("#walk-from")).to_contain_text("45 号门")
    preview = el("#plan-result")
    for text in ["PAJP", "时序腕表", "国内安检", "竹升面馆", "B238"]:
        expect(preview).to_contain_text(text)
    expect(preview.locator('li[data-kind="walkway"]')).to_have_count(3)
    el("#begin-guide").click()
    expect(panel).to_be_hidden()
    expect(target).to_contain_text("H 岛")

    # Search another floor by a menu item, then inspect the selected POIs.
    el("#open").click()
    el("#atlas-search").fill("鲜虾云吞面")
    el('#atlas-results [data-poi="p940"] .atlas-item').click()
    expect(el("#atlas-detail")).to_contain_text("竹升面馆")
    expect(el("#atlas-detail")).to_contain_text("2F")
    expect(el("#atlas-detail .atlas-choose")).to_have_text("移出路线")
    el("#atlas-stops").click()
    expect(el("#atlas-results .atlas-row")).to_have_count(2)
    el("#picker .close").click()
    expect(el("#picker")).to_be_hidden()
    expect(el("#loc")).to_contain_text("3F")
    print("45 号门 → B238 · PAJP, two shops, three belts and cross-floor map search", flush=True)

    page.keyboard.press("Space")
    arrive("H 岛")
    expect(focus).to_contain_text("值机")
    page.keyboard.press("e")
    panel.get_by_role("button", name="确认值机", exact=True).click()
    expect(panel).to_contain_text("已值机")
    expect(el("#journal")).to_contain_text("办理值机")
    panel.locator(".close").click()

    def interact(name, *, short=False):
        expect(target.locator(".wf-stop")).to_contain_text(name)
        if short or os.getenv("RBCC_WALK_FULL") == "1":
            auto.click()
        else:
            el("#ticket").click()
            panel.locator("#actions button").filter(has_text="前往").click()
        arrive(name)
        page.keyboard.press("e")
        expect(panel).to_be_visible()

    def buy(shop, product, remaining):
        interact(shop)
        expect(panel).to_contain_text(shop)
        item = el("#shop-items .purchase-row").first
        expect(item).to_contain_text(product)
        with page.expect_response("**/api/v2/walk/plan") as updated:
            item.click()
        assert updated.value.ok, updated.value.status
        assert updated.value.request.post_data_json["stops"] == remaining
        expect(el("#receipt")).to_contain_text(product)
        expect(panel).to_be_hidden()

    buy("时序腕表", "星盘机械腕表", ["p940"])
    interact("国内安检")
    panel.get_by_role("button", name="模拟核验", exact=True).click()
    expect(panel).to_contain_text("已完成安检")
    expect(panel).to_contain_text("核验通过")
    expect(el("#journal")).to_contain_text("星盘机械腕表")
    panel.locator(".close").click()
    print("Check-in, watch purchase, stop removal and security passed", flush=True)

    interact("国内候机区电梯")
    expect(panel.get_by_role("button", name="体验模拟扶梯")).to_be_visible()
    panel.get_by_role("button", name="乘梯至 2F", exact=True).click()
    expect(el("#loc")).to_contain_text("2F")
    buy("竹升面馆", "鲜虾云吞面", [])
    for i in range(3):
        interact("自动步道", short=i > 0)
        expect(panel).to_contain_text("74 米")
        with page.expect_response("**/api/v2/walk/plan") as updated:
            panel.get_by_role("button", name="踏上自动步道").click()
        assert updated.value.ok, updated.value.status
        remaining = updated.value.json()["steps"]
        assert sum(step["kind"] == "walkway" for step in remaining) == 2 - i
    print("2F lift, food purchase and all three moving walkways passed", flush=True)

    interact("B238")
    panel.get_by_role("button", name="扫描登机牌", exact=True).click()
    expect(panel).to_contain_text("已完成登机")
    journal = el("#journal")
    expect(journal).to_contain_text("星盘机械腕表")
    expect(journal).to_contain_text("鲜虾云吞面")
    expect(journal).to_contain_text("¥3619")
    expect(journal.locator(".journal-row").filter(has_text="自动步道")).to_have_count(3)
    expect(target).to_be_empty()

    # A link starts over at the door, without inheriting completed actions.
    with page.expect_response("**/api/v2/walk/plan", timeout=120000) as shared:
        page.goto(url + "?entry=45&gate=B238&stops=p895,p940&minutes=180", wait_until="domcontentloaded")
    assert shared.value.ok
    assert shared.value.request.post_data_json == query
    expect(el("#view[data-ready=yes]")).to_be_visible(timeout=120000)
    expect(target).to_contain_text("H 岛")
    expect(auto).to_have_attribute("aria-pressed", "false")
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
                viewport={"width": 1000, "height": 690},
                device_scale_factor=float(os.getenv("RBCC_WALK_DPR", "1")),
                reduced_motion="reduce",
            )
            check(page, base + "/t2")
            print("Passed first-person T2 journey", flush=True)
        finally:
            browser.close()
