"""Optional end-to-end check against a running local demo with Playwright Chromium."""

import os
import re

from playwright.sync_api import sync_playwright, expect


def check_reply_layout(page):
    """Render deterministic saved messages, independent of the model's wording."""
    messages = [
        {"role": "assistant", "text": "Yes."},
        {
            "role": "assistant",
            "text": "**Keep the original plan.**\n" + "Extra details about the saved route. " * 12,
        },
        {
            "role": "assistant",
            "text": "Here is the result. "
            + "Additional context. " * 14
            + "\n## Evidence\n- Original",
        },
        {"role": "user", "text": "Show the **timing** and evidence"},
        {
            "role": "assistant",
            "text": "**You have time.** Leave by 13:17.\n\n"
            "## Schedule\n- Gate scan at **13:28**.\n- Gate closes at 13:40.\n\n"
            "## Alternative\n- Go straight to the gate.",
        },
    ]

    def saved_messages(route):
        response = route.fetch()
        route.fulfill(response=response, json={**response.json(), "messages": messages})

    page.route("**/api/journeys/*", saved_messages)
    page.reload()
    expect(page.locator(".ticket")).to_be_visible()
    if not page.locator(".guidance").is_visible():
        page.get_by_role("button", name="Assistant", exact=True).click()
    replies = page.locator(".bubble.assistant")
    expect(replies).to_have_count(4)
    expect(replies.first.locator("details")).to_have_count(0)
    expect(replies.nth(1).locator("strong")).to_have_text("Keep the original plan.")
    expect(replies.nth(1).locator("summary")).to_have_text("View details")
    expect(replies.nth(2).locator(".replyLead")).to_have_text("Here is the result.")
    expect(replies.nth(2).locator("summary")).to_have_text(["More information", "Evidence"])
    expect(page.locator(".bubble.user")).to_have_text(messages[-2]["text"])
    latest = replies.last
    expect(latest.locator(".replyLead strong")).to_have_text("You have time.")
    expect(latest.locator("summary")).to_have_text(["Schedule", "Alternative"])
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
    page.set_default_timeout(11000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(os.getenv("RBCC_TEST_URL", "http://127.0.0.1:8766/"))

    def click(name):
        page.get_by_role("button", name=name, exact=True).click()

    def assistant():
        if not page.locator(".guidance").is_visible():
            click("Assistant")

    def hide_assistant():
        if page.locator(".guidance").is_visible():
            click("Collapse assistant")

    def tools():
        if not page.locator("#simulation-tools").is_visible():
            click("Simulation tools")

    def close_tools():
        if page.locator("#simulation-tools").is_visible():
            click("Close simulation tools")

    def contains(selector, text):
        expect(page.locator(selector)).to_contain_text(text)

    def ask(text):
        count = page.locator(".bubble.assistant").count()
        page.get_by_label("Ask GateMate").fill(text)
        click("Send")
        expect(page.locator(".bubble.assistant")).to_have_count(count + 1, timeout=35000)

    click("Try the demo as a guest")
    click("Open my trip")
    contains(".ticket", "MOCK123")
    contains(".track", "Check-in A + Bag drop")
    expect(page.locator("#flight-details")).to_have_count(0)
    click("Expand flight details")
    expect(page.locator("#flight-details")).to_be_visible()
    click("Collapse flight details")
    expect(page.locator("#flight-details")).to_have_count(0)
    assistant()
    size_before = page.locator(".map").bounding_box()["width"]
    hide_assistant()
    assert page.locator(".map").bounding_box()["width"] > size_before + 200
    expect(page.locator(".timeline")).to_be_visible()
    assert page.locator(".timeline").bounding_box()["y"] > page.locator(".map").bounding_box()["y"]
    click("View route on map")
    expect(page.locator(".details")).to_be_visible()
    contains(".details", "Check-in A")
    click("Close details")
    click("Start preview")
    expect(page.get_by_role("button", name="Route preview", exact=True)).to_have_attribute("aria-pressed", "true")
    click("Plan trip")
    assistant()
    contains(".summary", "pass to be scanned")
    for floor in ("B1", "L1", "L2"):
        click(floor)
        assert not re.search(r"[一-鿿]", page.locator("body").text_content())
    connected = "Offline" not in page.locator(".agentHead").inner_text()
    if connected:
        ask("Preview a 15-minute charging stop after security and before boarding.")
        contains(".track", "Charging")
        click("Back to plan")
    else:
        page.get_by_label("Ask GateMate").fill("I have no checked luggage.")
        click("Send")
        contains(".toast", "Chat needs a model connection")
        expect(page.locator(".bubble.assistant")).to_have_count(0)
    click("Edit trip")
    page.get_by_role("combobox", name="Flight").select_option("FL006")
    page.get_by_label("Checked in online").check()
    page.get_by_label("Checking a bag").uncheck()
    click("+ Add stop")
    page.get_by_role("combobox", name="Location").select_option("CH02")
    page.get_by_label("Stay (min)", exact=True).fill("15")
    page.locator(".activity summary").click()
    page.get_by_role("combobox", name="After").select_option("security")
    click("Update plan")
    contains(".ticket", "HC612")
    contains(".track", "Charging")
    expect(page.locator(".track")).not_to_contain_text("Bag drop")
    assistant()
    contains(".tip", "15 min stay")
    click("Charging CH02")
    contains(".details", "Stay 15 min")
    click("Close details")
    click("Start preview")
    page.get_by_label("Speed", exact=True).select_option("600")
    expect(page.locator(".playback")).to_contain_text("Preview complete", timeout=45000)
    tools()
    click("20 min late")
    close_tools()
    click("Back to plan")
    contains(".track", "Charging")
    click("Live guidance")
    click("Start Live")
    expect(page.locator(".live-clock")).to_be_visible()
    tools()
    page.get_by_label("Change gate").select_option("G04")
    close_tools()
    contains(".ticket", "G04")
    page.reload()
    contains(".ticket", "G04")
    click("Next stop")
    expect(page.locator(".track .past")).to_have_count(2)
    click("Next stop")
    assistant()
    expect(page.locator(".track .past")).to_have_count(3)
    expect(page.locator(".feed")).not_to_contain_text("Leave Charging now")
    click("Next stop")
    expect(page.locator(".track .past")).to_have_count(4)
    click("Next stop")
    assistant()
    contains(".notice", "You're on board")
    tools()
    click("Reset")
    expect(page.locator(".live-clock")).to_have_count(0)
    contains(".ticket", "MOCK123")
    contains(".track", "Bag drop")
    click("Airport help")
    expect(page.locator(".facility-card").first).to_be_visible()
    page.locator(".facility-card").first.click()
    expect(page.locator(".details")).to_be_visible()
    check_reply_layout(page)
    page.set_viewport_size({"width": 390, "height": 844})
    check_reply_layout(page)
    hide_assistant()
    assert page.evaluate("document.body.scrollWidth <= window.innerWidth")
    click("Expand flight details")
    expect(page.locator("#flight-details")).to_be_visible()
    click("Collapse flight details")
    click("Airport help")
    expect(page.get_by_role("dialog", name="Airport services")).to_be_visible()
    click("Close airport help")
    assert page.evaluate("document.body.scrollWidth <= window.innerWidth")
    click("Route preview")
    expect(page.get_by_label("Preview time")).to_be_visible()
    expect(page.locator(".live-dot")).to_have_count(0)
    click("Plan trip")
    assert "wheelchair" not in page.locator("body").inner_text().lower()
    click("Edit trip")
    expect(page.get_by_label("Wheelchair")).to_have_count(0)
    click("Cancel")
    click("Live guidance")
    click("Start Live")
    expect(page.locator(".live-clock")).to_be_visible()
    dot = page.locator(".live-dot")
    expect(dot).to_be_visible()
    expect(page.get_by_role("button", name="Pause clock")).to_be_visible()
    expect(page.get_by_label("Preview time")).to_have_count(0)
    page.wait_for_function("document.querySelector('.playback progress').value > 0")
    click("Pause clock")
    assert page.evaluate("document.body.scrollWidth <= window.innerWidth")
    tools()
    facilities = page.get_by_label("Facilities", exact=True)
    facilities.select_option("E2")
    expect(page.locator(".poi[aria-label='West lift E2'] title")).to_contain_text("Unavailable")
    facilities.select_option("E1")
    contains(".timeline", "No route available")
    expect(page.get_by_role("button", name="Next stop")).to_be_disabled()
    facilities.select_option("E2")
    close_tools()
    expect(dot).to_be_visible()
    click("Next stop")
    contains(".mapHead", "Departures")
    def drag_to(node):
        page.locator(".map.section").evaluate("el => el.scrollIntoView({block:'center', behavior:'instant'})")
        z = dot.bounding_box()
        dst = page.locator(f'.poi[aria-label$=" {node}"]').evaluate(
            'el => new DOMPoint(0, 0).matrixTransform(el.getScreenCTM()).toJSON()'
        )
        page.mouse.move(z["x"] + z["width"] / 2, z["y"] + z["height"] / 2)
        page.mouse.down()
        page.mouse.move(dst["x"], dst["y"], steps=5)
        with page.expect_response(lambda r: r.url.endswith("/commands")
                                  and r.request.post_data_json.get("action") == "move") as resp:
            page.mouse.up()
        data = resp.value.json()
        return data

    data = drag_to("WC01")
    assert data["active"]["src"] == "WC01" and data["done"] == ["checkin", "bag"]
    assert data["stationary"]["label"] == "Short break"
    contains(".track .current", "Short break")
    expect(page.locator(".track")).not_to_contain_text("Restroom")
    assert "wheelchair" not in str(data).lower()
    click("Ask on map")
    expect(page.get_by_label("Ask GateMate")).to_be_visible()
    expect(dot).to_be_visible()
    hide_assistant()
    before = dot.get_attribute("transform")
    click("Resume clock")
    expect(page.get_by_role("button", name="Pause clock")).to_be_visible()
    expect(page.locator(".track .current b")).not_to_have_text("0m 00s")
    assert before == dot.get_attribute("transform")
    page.locator(".person-control").click()
    expect(page.get_by_role("button", name="Stop here")).to_be_visible()
    tools()
    click("Reset")
    expect(page.locator(".live-clock")).to_have_count(0)
    contains(".track", "Check-in A")
    click("Live guidance")
    page.get_by_label("Start time", exact=True).fill("12:49")
    page.get_by_label("Clock speed").select_option("1")
    click("Start Live")
    expect(page.locator(".live-clock")).to_contain_text("12:50")
    expect(page.locator(".journey-alert")).to_contain_text("at risk")
    click("Pause clock")
    data = drag_to("T1")
    assert data["missed"]["task"] == "checkin" and not data["boarded"]
    expect(page.locator(".live-clock")).to_contain_text("closed")
    data = drag_to("M1")
    assert data["missed"]["node"] == "M1"
    page.get_by_label("Live speed", exact=True).select_option("600")
    click("Resume clock")
    expect(page.get_by_role("button", name="Pause clock")).to_be_visible()
    # Pause between network ticks. A fast clock must not roll back on pause.
    initial = page.locator(".live-clock button").inner_text()
    paused = page.wait_for_function("""initial => {
        const clock = document.querySelector('.live-clock button');
        if (clock.textContent === initial) return false;
        const before = clock.textContent;
        document.querySelector('[aria-label="Pause clock"]').click();
        return before;
    }""", arg=initial).json_value()
    expect(page.get_by_role("button", name="Resume clock")).to_be_visible()
    assert page.locator(".live-clock button").inner_text() >= paused
    page.get_by_label("Live speed", exact=True).select_option("1")
    click("Try another time")
    page.get_by_label("Start from").select_option("desk")
    page.get_by_label("Start time", exact=True).fill("13:05")
    click("Restart Live")
    expect(page.locator(".live-clock")).to_contain_text("Gate scan")
    click("Walk faster")
    expect(page.locator(".ticket .buffer b")).not_to_contain_text("-")
    tools()
    click("Reset")
    expect(page.locator(".live-clock")).to_have_count(0)
    contains(".track", "Check-in A")
    click("Airport help")
    expect(page.locator(".lift-card")).to_have_count(4)
    click("Show E4 on L2")
    contains(".details", "East lift · E4")
    click("Airport help")
    page.get_by_role("button", name=re.compile("Assistance desk")).click()
    contains(".details", "ASST01")
    assert page.evaluate("document.body.scrollWidth <= window.innerWidth")
    tools()
    click("Gate at risk")
    contains(".track .current", "Shopping")
    contains(".live-clock", "13:28:00")
    click("Skip food & coffee")
    expect(page.locator(".track")).not_to_contain_text("Cloud Café")
    contains(".ticket .buffer", "+9.9")
    page.get_by_label("Walking speed").select_option("1.8")
    expect(page.get_by_label("Walking speed")).to_have_value("1.8")
    page.locator(".person-control").click()
    expect(page.get_by_role("button", name="Pause clock")).to_be_visible()
    click("Stop here")
    expect(page.locator(".person-control")).to_contain_text("Resume walk")
    assert page.evaluate("document.body.scrollWidth <= window.innerWidth")
    tools()
    page.get_by_role("link", name="Watch video").click()
    page.wait_for_function("document.querySelector('video').readyState >= 1")
    expect(page.locator("#lines button")).to_have_count(23)
    assert page.locator("video").evaluate("v => v.videoWidth === 1920 && v.duration > 100")
    assert page.evaluate("document.body.scrollWidth <= window.innerWidth")
    page.get_by_text("Test a delay").click()
    page.wait_for_function("document.querySelector('video').currentTime > 59.5")
    page.get_by_role("button", name="Pause", exact=True).click()
    expect(page.locator("[aria-current] b")).to_have_text("Test a delay")
    page.locator("summary").click()
    page.locator("#lines button").last.click()
    page.wait_for_function("document.querySelector('video').currentTime > 97")
    expect(page.locator("[aria-current] b")).to_have_text("Live guidance")
    page.get_by_role("link", name="Open trip planner").click()
    contains(".ticket", "MOCK123")
    assert not errors, errors
    print("Browser smoke passed")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("RBCC_TEST_CHROMIUM") or None)
        try:
            run(browser.new_page(viewport={"width": 1366, "height": 768}))
        finally:
            browser.close()
