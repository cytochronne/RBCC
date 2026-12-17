"""Exercise the self-contained T2 model with Chromium and a running demo."""
import os
from playwright.sync_api import sync_playwright, expect


def run(page):
    errors, external = [], []
    page.on("pageerror", lambda err: errors.append(str(err)))
    url = "http://127.0.0.1:8766/assets/indoor.html"
    page.on("request", lambda req: external.append(req.url)
            if req.url.startswith("http") and not req.url.startswith(url) else None)
    page.set_default_timeout(60000)
    expect.set_options(timeout=30000)

    def click(label):
        page.get_by_role("button", name=label, exact=True).first.click()

    def check(selector, label):
        expect(page.locator(selector)).to_contain_text(label)

    page.goto(url + "#gate=B211&origin=3F&bag=0&online=1&accessible=1")
    check("article", "B211")
    page.get_by_placeholder("输入登机口编号").fill("B250")
    click("预演前往 B250 的行程")
    check(".ticket", "国内出发")
    check(".steps", "无障碍通道")
    expect(page.locator(".steps")).not_to_contain_text("边检")
    expect(page.locator(".steps")).not_to_contain_text("托运")
    page.locator(".prefs").click()
    click("L3")
    click("更新路线")
    check(".steps", "直梯 L4")
    page.locator(".prefs").click()
    click("L4")
    click("更新路线")
    check(".blocked", "直梯已停用")
    page.locator(".blocked").click()
    click("L4")
    click("更新路线")
    click("更换登机口")
    page.get_by_placeholder("输入登机口编号").fill("A152")
    click("预演前往 A152 的行程")
    check(".steps", "出境边检")
    check(".steps", "证件核验")
    click("找设施")
    check(".directory", "按新增步行距离排序")
    page.get_by_placeholder("搜索咖啡、母婴室、C02、电梯…").fill("国际免税店")
    page.locator(".result").click()
    check(".detail", "绕行约")
    page.locator(".detail .primary").click()
    check(".steps", "国际免税店")
    click("找设施")
    page.get_by_placeholder("搜索咖啡、母婴室、C02、电梯…").fill("D01")
    page.locator(".result").click()
    click("D02")
    click("选择窗口 D02")
    check(".steps", "D02")
    page.locator(".play button").click()
    check(".play", "暂停预演")
    page.locator(".play button").click()
    assert not external, external
    assert not errors, errors
    print("Gate selection, wheelchair routes, outages, shops, counters and playback passed.")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),
            args=["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader"])
        run(browser.new_page(viewport={"width": 1366, "height": 825}))
        browser.close()
