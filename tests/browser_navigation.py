"""Run with the generated training pack, RBCC_OFFLINE=1 and a fresh local service."""

import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def check(page, width):
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(os.getenv("RBCC_TEST_URL", "http://127.0.0.1:8770/"))

    def click(name):
        page.get_by_role("button", name=name, exact=True).click()

    def capture(name):
        if os.getenv("RBCC_CAPTURE"):
            page.screenshot(path=str(Path(os.environ["RBCC_CAPTURE"]) / f"{name}-{width}.png"))
        assert page.evaluate("document.body.scrollWidth <= window.innerWidth")

    click("Try the demo as a guest")
    click("Plan a route from home")
    expect(page.get_by_role("dialog")).to_contain_text("Training model")
    click("Plan route")
    expect(page.locator(".planner-model canvas")).to_be_visible(timeout=12000)
    click("Close route planner")
    expect(page.get_by_role("heading", name="Before you go")).to_be_visible()
    click("Open my trip")
    expect(page.locator(".airport")).to_be_visible()
    click("3D")
    expect(page.locator(".scene-host canvas")).to_be_visible(timeout=12000)
    expect(page.locator(".scene-pin").first).to_be_attached()
    capture("3d")
    click("L1")
    expect(page.locator(".scene-pin", has_text="Check-in A")).to_be_visible()
    page.locator(".scene-pin", has_text="Check-in A").first.click()
    expect(page.locator(".details")).to_be_visible()
    click("Close details")
    click("B1")
    expect(page.locator(".scene-pin", has_text="Airport Metro")).to_be_visible()
    click("2D")
    expect(page.locator(".airport")).to_be_visible()
    click("From home")
    dialog = page.get_by_role("dialog", name="Route planner")
    expect(dialog).to_contain_text("Training model")
    dialog.get_by_label("Step-free route").check()
    click("Plan route")
    expect(dialog.locator("canvas")).to_be_visible()
    expect(dialog).to_contain_text("elevator")
    capture("planner")
    click("L2 · Gates")
    expect(dialog).to_contain_text("Gate A1")
    expect(dialog.locator("canvas")).to_be_visible()
    expect(dialog.locator(".scene-pin", has_text="Gate A1")).to_be_visible()
    dialog.get_by_role("button", name="From home").click()
    expect(dialog).to_contain_text("AMAP_WEB_SERVICE_KEY")
    expect(dialog.get_by_role("button", name="Plan route")).to_be_disabled()
    click("Close route planner")
    expect(page.locator(".ticket")).to_contain_text("MOCK123")
    assert not errors, errors


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("RBCC_TEST_CHROMIUM") or None,
            args=["--enable-unsafe-swiftshader"],
        )
        for width, height in [(1440, 900), (390, 844)]:
            page = browser.new_page(viewport={"width": width, "height": height})
            try:
                check(page, width)
                print("Passed:", width, flush=True)
            except Exception:
                print(page.locator("body").inner_text()[-1000:])
                raise
            finally:
                page.close()
        browser.close()
