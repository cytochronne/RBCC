"""Optional end-to-end check against a running local demo with Playwright Chromium."""

import os

from playwright.sync_api import sync_playwright, expect


def run(page):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(os.getenv("RBCC_TEST_URL", "http://127.0.0.1:8766/"))

    def click(name):
        page.get_by_role("button", name=name, exact=True).click()

    def contains(selector, text):
        expect(page.locator(selector)).to_contain_text(text)

    def ask(text):
        count = page.locator(".bubble.assistant").count()
        page.get_by_label("向云途助手提问").fill(text)
        click("发送")
        expect(page.locator(".bubble.assistant")).to_have_count(count + 1, timeout=35000)

    contains(".summary", "13:28")
    connected = "未连接模型" not in page.locator(".agentHead").inner_text()
    if connected:
        ask("我坐 FL001 去东京，要检查护照吗？我妈妈需要轮椅，在哪里咨询？")
        for term in ("YG-003", "YG-006", "ASST01", "IM01"):
            contains(".feed", term)
        contains(".summary", "13:28")
        ask("如果全程不走楼梯，还能喝咖啡吗？")
        ask("11:30 从地铁站出发，请试算")
        contains(".summary", "13:23")
        click("返回原计划")
    else:
        page.get_by_label("向云途助手提问").fill("我不需要托运")
        click("发送")
        contains(".toast", "需要连接大模型")
        expect(page.locator(".bubble.assistant")).to_have_count(0)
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
    if connected:
        ask("如果咖啡只喝5分钟呢？")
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
    assert not errors, errors
    print("Browser smoke passed")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        try:
            run(browser.new_page(viewport={"width": 1366, "height": 768}))
        finally:
            browser.close()
