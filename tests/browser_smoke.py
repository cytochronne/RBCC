"""Optional end-to-end check against a running local demo with Playwright Chromium."""

import os

from playwright.sync_api import sync_playwright, expect


def run(page):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto("http://127.0.0.1:8766/")

    def click(name):
        page.get_by_role("button", name=name, exact=True).click()

    def contains(selector, text):
        expect(page.locator(selector)).to_contain_text(text)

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
