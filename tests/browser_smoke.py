"""Optional end-to-end check against a running local demo with Playwright Chromium."""

import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def run(page):
    errors = []
    page.set_default_timeout(8000)
    page.on("pageerror", lambda error: errors.append(str(error)))
    url = "http://127.0.0.1:8766/"
    external = []
    page.on(
        "request",
        lambda r: (
            external.append(r.url)
            if r.url.startswith("http") and not r.url.startswith(url)
            else None
        ),
    )
    page.goto(url + "assets/flight.html")

    def click(name):
        page.get_by_role("button", name=name, exact=True).click()

    def contains(selector, text):
        expect(page.locator(selector)).to_contain_text(text)

    expect(page.locator("iframe")).to_have_count(0)
    page.get_by_placeholder("例如 CZ3531").fill("bad")
    click("下一步")
    contains('[role="alert"]', "完整航班号")
    page.get_by_placeholder("例如 CZ3531").fill("mu-4567")
    click("下一步")
    contains(".reviewInfo", "模拟值")
    page.get_by_role("combobox", name="航站楼").select_option("T1")
    click("确认并规划路线")
    contains('[role="alert"]', "仅支持 T2")
    page.get_by_role("combobox", name="航站楼").select_option("T2")
    page.get_by_label("模拟登机口").select_option("A152")
    page.get_by_label("目的地三字码").fill("HND")
    click("确认并规划路线")
    contains(".flight", "MU4567")
    contains(".ticket", "A152")
    contains(".track", "出境检查")
    page.get_by_role("link", name="换航班").click()
    page.set_viewport_size({"width": 390, "height": 844})
    expect(page.get_by_role("button", name="下一步")).to_be_in_viewport()
    click("识别机票")
    sample = Path(__file__).resolve().parents[1] / "demo" / "sample-ticket.png"
    with page.expect_response("**/api/tickets/recognize", timeout=45000) as response:
        page.locator("input[type=file]").set_input_files(sample)
    assert response.value.headers["cache-control"] == "no-store"
    expect(page.get_by_label("出发日期")).to_have_value("2026-12-17")
    expect(page.get_by_label("目的地三字码")).to_have_value("SHA")
    expect(page.get_by_label("起飞时间")).to_have_value("14:00")
    expect(page.get_by_label("模拟登机口")).to_have_value("B211")
    expect(page.get_by_role("combobox", name="航站楼")).to_have_value("T2")
    expect(page.get_by_placeholder("例如 CZ3531")).to_have_value("CZ3531")
    page.get_by_label("起飞时间").fill("15:25")
    with page.expect_request("**/api/journeys") as create:
        click("确认并规划路线")
    assert create.value.post_data_json == {"gate": "B211", "departure": "15:25"}
    contains(".ticket", "B211")
    contains(".ticket", "15:25")
    assert page.evaluate("localStorage.length === 0 && sessionStorage.length === 0")
    assert page.evaluate("document.body.scrollWidth <= window.innerWidth")
    click("B1")
    for level in ["1F", "3F", "2F"]:
        contains(".transferHint", level)
        page.locator(".transferHint").click()
        expect(page.locator(".levels .selected")).to_have_text(level)
    click("查找设施")
    page.get_by_label("搜索设施").fill("轮椅")
    page.locator(".results button").filter(has_text="ASST02").click()
    contains(".mapHead", "出发大厅")
    contains(".details", "轮椅服务")
    click("关闭详情")
    page.set_viewport_size({"width": 1366, "height": 768})
    click("模拟换口")
    contains(".ticket", "B221")
    contains(".flight", "CZ3531")
    click("重置")
    contains(".ticket", "B211")
    page.reload()
    expect(page.get_by_placeholder("例如 CZ3531")).to_have_value("")
    assert not external, external
    print("T2 entry, OCR, corrections, floor transfers and gate change passed")
    page.get_by_role("link", name="原版调试").click()
    contains(".summary", "13:28")
    click("L1")
    click("行李托运 B01-B03")
    contains(".details", "12:26")
    click("关闭详情")
    click("调整行程")
    page.get_by_label("需要托运行李").uncheck()
    click("更新计划")
    expect(page.locator(".track")).not_to_contain_text("行李托运")
    click("重置")
    contains(".track", "行李托运")
    click("开始预演")
    page.get_by_label("速度", exact=True).select_option("600")
    expect(page.locator(".playback")).to_contain_text("预演结束", timeout=18000)
    click("晚到 20 分钟")
    contains(".notice", "托运超时")
    contains(".ticket", "-10")
    click("返回原计划")
    contains(".ticket", "+12")
    click("现场引导")
    contains(".playback", "12:20:00")
    click("模拟换口")
    contains(".proposal", "13:09")
    contains(".ticket", "G04")
    click("采纳建议")
    contains(".track", "13:30")
    page.reload()
    contains(".track", "13:33")
    click("播放")
    contains(".feed", "现在是 13:09")
    click("下一站")
    contains(".playback", "13:30:00")
    click("下一站")
    contains(".notice", "已完成登机")
    click("重置")
    contains(".ticket", "G01")
    page.set_viewport_size({"width": 390, "height": 844})
    assert page.evaluate("document.body.scrollWidth <= window.innerWidth")
    expect(page.locator(".playback .primary")).to_be_in_viewport()
    click("查找设施")
    click("母婴室")
    page.locator(".results button").filter(has_text="WC04").click()
    contains(".details", "母婴室")
    click("关闭详情")
    page.locator(".track button").filter(has_text="行李托运").click()
    contains(".mapHead", "出发大厅")
    contains(".details", "12:26")
    click("关闭详情")
    click("现场引导")
    contains(".currentTask", "行李托运")
    playback = page.locator(".playback").bounding_box()
    assert playback["y"] + playback["height"] <= page.locator("nav").bounding_box()["y"]
    click("云途助手")
    expect(page.locator(".guidance")).to_be_visible()
    click("模拟换口")
    contains(".proposal", "13:09")
    click("采纳建议")
    contains(".currentTask", "G04")
    expect(page.locator(".guidance")).to_be_hidden()
    click("重置")
    expect(page.locator(".sky")).to_be_visible()
    assert not errors, errors
    print("Browser smoke passed")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        try:
            run(browser.new_page(viewport={"width": 1366, "height": 768}))
        finally:
            browser.close()
