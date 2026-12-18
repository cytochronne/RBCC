"""Run with GATEMATE_MODEL_T2_DIR pointing at a checkout of model_T2."""

import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(os.getenv("GATEMATE_MODEL_T2_DIR", ROOT.parent / "model_T2")).resolve()
GLB = SOURCE / "assets/T2-interior.glb"
HTML = SOURCE / "GateMate-T2-Walk.html"
URL = "http://127.0.0.1:8770"
MODEL = "/api/v2/walk/model.glb"
HARNESS = """
<meta charset="utf-8"><small id="progress"></small>
<script type="module">
  import {loadModel} from '/asset.js'
  const raw = await loadModel(document.querySelector('#progress'))
  document.title = new TextDecoder().decode(raw.slice(0, 4)) + ':' + raw.byteLength
</script>
"""


def check(page):
    errors = []
    pending = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    mode = "offline"

    def serve(route):
        request = route.request
        assert request.method == "GET" and not request.post_data
        if request.url == URL + "/":
            route.fulfill(content_type="text/html", body=HARNESS)
        elif request.url == URL + "/asset.js":
            route.fulfill(content_type="text/javascript", path=ROOT / "frontend/src/walk/asset.js")
        elif request.url == URL + MODEL:
            if mode == "offline":
                route.fulfill(status=503)
            elif mode == "online":
                route.fulfill(path=GLB, content_type="model/gltf-binary")
            else:
                pending.append(route)  # Simulate a stalled download.
        else:
            errors.append(request.url)
            route.abort()

    page.route("**/*", serve)
    status = page.get_by_role("status")
    retry = page.get_by_role("button", name="重新加载")
    open_button = page.get_by_role("button", name="打开本地模型")
    page.goto(URL, wait_until="domcontentloaded")
    expect(status).to_contain_text("暂时无法加载")
    with page.expect_file_chooser() as picker:
        open_button.click()
    picker.value.set_files({
        "name": "other.html", "mimeType": "text/html",
        "buffer": b"<script>window.executed=true</script>",
    })
    expect(status).to_contain_text("无法校验")
    assert not page.evaluate("!!window.executed")
    page.locator("input").evaluate("""input => {
        const files = new DataTransfer()
        files.items.add(new File([new Uint8Array(50579724)], 'wrong.glb'))
        input.files = files.files
        input.dispatchEvent(new Event('change'))
    }""")
    expect(retry).to_be_visible()
    expect(status).to_contain_text("无法校验")
    mode = "online"
    retry.click()
    expect(page).to_have_title("glTF:50579724", timeout=30000)

    mode = "stalled"
    for source in (GLB, HTML):
        page.goto(URL, wait_until="domcontentloaded")
        expect(status).to_contain_text("正在加载")
        with page.expect_file_chooser() as picker:
            open_button.click()
        picker.value.set_files(source)
        expect(page).to_have_title("glTF:50579724", timeout=30000)
        expect(open_button).to_have_count(0)
        pending.pop().abort()
    assert not errors, errors


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("RBCC_TEST_CHROMIUM") or None)
        check(browser.new_page(viewport={"width": 390, "height": 844}))
        browser.close()
        print("Passed original model download, retry and GLB/HTML local fallback")
