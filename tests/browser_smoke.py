"""Optional end-to-end check against a running local demo with Playwright Chromium."""

import os

from playwright.sync_api import sync_playwright, expect


def check_reply_layout(page):
    """Render deterministic saved messages, independent of the model's wording."""
    messages = [
        {"role": "assistant", "text": "可以。"},
        {"role": "assistant", "text": "**保留原计划。**\n" + "这是一段来自旧版的说明。" * 12},
        {"role": "assistant", "text": "先看结论。" + "很长的补充说明。" * 14 + "\n## 依据\n- 原文"},
        {"role": "user", "text": "我想看 **时间** 和依据"},
        {
            "role": "assistant",
            "text": "**可以按时到。** 请在 13:17 前离开。\n\n"
            "## 时间依据\n- 预计 **13:28** 检票。\n- 检票截止 13:40。\n\n"
            "## 备选方案\n- 可先去登机口。",
        },
    ]

    def saved_messages(route):
        response = route.fetch()
        route.fulfill(response=response, json={**response.json(), "messages": messages})

    page.route("**/api/journeys/*", saved_messages)
    page.reload()
    replies = page.locator(".bubble.assistant")
    expect(replies).to_have_count(4)
    expect(replies.first.locator("details")).to_have_count(0)
    expect(replies.nth(1).locator("strong")).to_have_text("保留原计划。")
    expect(replies.nth(1).locator("summary")).to_have_text("查看详情")
    expect(replies.nth(2).locator(".replyLead")).to_have_text("先看结论。")
    expect(replies.nth(2).locator("summary")).to_have_text(["补充说明", "依据"])
    expect(page.locator(".bubble.user")).to_have_text(messages[-2]["text"])
    latest = replies.last
    expect(latest.locator(".replyLead strong")).to_have_text("可以按时到。")
    expect(latest.locator("summary")).to_have_text(["时间依据", "备选方案"])
    expect(latest.locator("details[open]")).to_have_count(0)
    latest.locator("summary").first.press("Enter")
    expect(latest.locator("li strong")).to_be_visible()
    expect(latest.locator("li strong")).to_have_text("13:28")
    expect(latest.locator("details[open]")).to_have_count(1)
    latest.locator("summary").last.click()
    expect(latest.locator("details[open]")).to_have_count(2)
    latest.locator("summary").first.click()
    expect(latest.locator("li strong")).to_be_hidden()
    expect(latest.locator("li").last).to_be_visible()
    assert latest.evaluate("el => el.scrollWidth <= el.clientWidth")
    page.unroute("**/api/journeys/*", saved_messages)


def run(page):
    page.set_default_timeout(5500)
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

    contains(".summary", "完成检票")
    contains(".ticket", "MOCK123")
    connected = "未连接模型" not in page.locator(".agentHead").inner_text()
    if connected:
        ask("帮我试算过安检后充电15分钟再去登机。")
        contains(".track", "充电区")
        click("返回原计划")
    else:
        page.get_by_label("向云途助手提问").fill("我不需要托运")
        click("发送")
        contains(".toast", "需要连接大模型")
        expect(page.locator(".bubble.assistant")).to_have_count(0)
    click("调整行程")
    page.get_by_role("combobox", name="航班").select_option("FL006")
    page.get_by_label("需要托运行李").uncheck()
    click("＋ 添加活动")
    page.get_by_role("combobox", name="服务点").select_option("CH02")
    page.get_by_label("停留（分钟）", exact=True).fill("15")
    page.locator(".activity summary").click()
    page.get_by_role("combobox", name="安排在此任务之后").select_option("security")
    click("更新计划")
    contains(".ticket", "HC612")
    contains(".track", "充电区")
    expect(page.locator(".track")).not_to_contain_text("行李托运")
    contains(".tip", "停留 15 分钟")
    click("充电区 CH02")
    contains(".details", "停留 15 分钟")
    click("关闭详情")
    click("开始预演")
    page.get_by_label("速度", exact=True).select_option("600")
    expect(page.locator(".playback")).to_contain_text("预演结束", timeout=24000)
    click("晚到 20 分钟")
    click("返回原计划")
    contains(".track", "充电区")
    click("现场引导")
    page.get_by_label("模拟换口").select_option("G04")
    contains(".ticket", "G04")
    page.reload()
    contains(".ticket", "G04")
    click("下一站")
    expect(page.locator(".track .past")).to_have_count(2)
    click("下一站")
    contains(".feed", "请离开充电区")
    click("下一站")
    expect(page.locator(".track .past")).to_have_count(4)
    click("下一站")
    contains(".notice", "已完成登机")
    click("重置")
    contains(".ticket", "MOCK123")
    contains(".track", "行李托运")
    check_reply_layout(page)
    page.set_viewport_size({"width": 390, "height": 844})
    check_reply_layout(page)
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
