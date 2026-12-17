"""Headless Web smoke test. The GLB probe is one triangle with an agreed point ID."""
import json
import os
import struct
from playwright.sync_api import sync_playwright, expect


def glb():
    model = {
        "asset": {"version": "2.0"}, "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"name": "probe", "extras": {"pointId": "T3-hub"}, "mesh": 0}],
        "meshes": [{"primitives": [{"attributes": {"POSITION": 0}}]}],
        "buffers": [{"byteLength": 36}],
        "bufferViews": [{"buffer": 0, "byteLength": 36}],
        "accessors": [{"bufferView": 0, "componentType": 5126, "count": 3,
                       "type": "VEC3", "min": [0, 0, 0], "max": [1, 1, 0]}],
    }
    js = json.dumps(model).encode()
    js += b" " * (-len(js) % 4)
    binary = struct.pack("<9f", 0, 0, 0, 1, 0, 0, 0, 1, 0)
    return (struct.pack("<4sIII4s", b"glTF", 2, len(js)+64, len(js), b"JSON")+js
            +struct.pack("<I4s", 36, b"BIN\x00")+binary)


def run(page):
    errors, external = [], []
    page.emulate_media(reduced_motion="reduce")
    page.set_default_timeout(20000)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: external.append(r.url)
            if r.url.startswith("http") and r.url != "http://127.0.0.1:8766/" else None)
    page.goto("http://127.0.0.1:8766/")

    def click(name):
        print("Testing",name)
        page.get_by_role("button", name=name, exact=True).first.click()

    def check(selector, text):
        expect(page.locator(selector)).to_contain_text(text)

    def shut():
        page.get_by_title("关闭", exact=True).click()

    check(".timeline", "接驳巴士至 T3")
    click("T1 已停用")
    check("article", "暂停旅客服务")
    shut()
    click("行程设置")
    click("城际列车")
    click("更新路线")
    check(".timeline", "城际至白云机场东")
    click("无台阶")
    check(".timeline", "直梯")
    expect(page.locator(".timeline")).not_to_contain_text("扶梯")
    click("联调台")
    for i in range(1, 4):
        click(f"T3-L{i} · 运行")
    check(".blocked", "暂无可行路线")
    click("恢复所有设备")
    shut()
    click("重置")
    click("T3")
    page.locator('[data-id="T3-K"]').click()
    click("K03")
    click("选用 K03 号窗口")
    check(".timeline", "K03")
    click("添加途经点")
    page.locator(".search input").fill("T3 免税店")
    page.locator(".results button").first.click()
    check(".timeline", "东区免税店")
    click("预演")
    expect(page.locator(".banner")).to_be_visible()
    click("暂停")
    click("问云途")
    click("最近的无障碍卫生间")
    check(".answer", "无障碍卫生间")
    shut()
    click("联调台")
    click("3D 模型")
    page.locator("input[type=file]").set_input_files(
        {"name":"anchor.glb", "mimeType":"model/gltf-binary", "buffer":glb()})
    expect(page.locator("article")).to_contain_text("1 个点位匹配", timeout=30000)
    page.locator("article .row").first.click()
    check(".placePane", "T3-hub")
    page.get_by_title("关闭点位").click()
    assert page.evaluate('window.GateMateAtlas.search("自动步道").length') == 8
    click("到达打车")
    check(".timeline", "提取行李")
    click("全场总览")
    for width in [1440, 1024, 390]:
        page.set_viewport_size({"width":width, "height":850})
        assert page.evaluate("document.body.scrollWidth <= innerWidth")
        for t in ["T2", "T3"]:
            click(t)
            for layer in ["综合交通", "到达提取", "值机安检", "候机指廊"]:
                click(layer)
                clashes = page.evaluate("""()=>{
                  const boxes = [...document.querySelectorAll('.mark')].map(g=>g.getBoundingClientRect());
                  return boxes.some((a,i)=>boxes.slice(0,i).some(b=>
                    Math.min(a.right,b.right)-Math.max(a.left,b.left)>2 &&
                    Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>3))
                }""")
                assert not clashes, (t,layer,width)
    assert not errors, errors
    assert not external, external
    print("Atlas browser checks passed, including offline GLB matching and three viewport sizes.")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("CHROMIUM_PATH"),
            args=["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader"],
        )
        run(browser.new_page(viewport={"width":1440, "height":900}))
        browser.close()
