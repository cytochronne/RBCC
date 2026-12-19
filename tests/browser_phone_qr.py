"""From the repository root: python tests/browser_phone_qr.py (no real tunnels or model costs)."""
from pathlib import Path
import shutil
import sys
from unittest.mock import patch
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright
import httpx

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from test_phone_web import ORIGIN,CONFIG,READING,PhoneDemo
from backend import vision
from deploy import expo
from deploy.phone import assets, SITE


def run(device,browser,direct=False):
    fixture=PhoneDemo()
    fixture.setUp()
    context=browser.new_context(**device,service_workers="block")
    page=context.new_page()
    page.set_default_timeout(6000)
    captured,errors=[],[]
    page.on("pageerror",lambda error:errors.append(str(error)))
    page.on("console",lambda msg:errors.append(msg.text[:200]) if msg.type=='error' else None)
    files=assets()
    def intercept(route):
        req=route.request
        url=req.url
        if direct and url == fixture.url:
            return route.fulfill(body=files["index.html"],content_type="text/html")
        if direct and url.split("?")[0] == ORIGIN+"/session.json":
            return route.fulfill(json=fixture.room)
        if direct and url.startswith(ORIGIN+"/") and req.method=="GET":
            return route.fulfill(status=200,body=b"")
        if url.startswith(SITE):
            path=url[len(SITE):].split("?")[0] or "index.html"
            return route.fulfill(body=files.get(path,b''),content_type='text/html' if path=='index.html' else 'image/png')
        if url.startswith('https://raw.githubusercontent.com/panzersaikou/model_T2/gh-pages/session.json?'):
            return route.fulfill(json=fixture.room,headers={'Access-Control-Allow-Origin':'*'})
        if url.startswith(ORIGIN+'/'):
            path=urlsplit(url).path
            headers={k:v for k,v in req.all_headers().items() if k.lower() in ('origin','content-type','x-yuntu-session','access-control-request-method','access-control-request-headers')}
            if req.method=="POST":
                assert headers.get("origin")== (ORIGIN if direct else SITE.split("/model_T2/")[0]), headers.get("origin")
            captured.append((req.method,path))
            result=fixture.c.request(req.method,path,content=req.post_data_buffer,headers=headers)
            return route.fulfill(status=result.status_code,body=result.content,headers=dict(result.headers))
        errors.append('unexpected destination '+url[:100])
        return route.abort()

    page.route("**/*",intercept)
    def tap(text):
        page.get_by_text(text,exact=True).last.tap()
    try:
        with patch.object(vision,"extract",return_value=READING) as scan, patch.object(
            expo.httpx, "post", return_value=httpx.Response(200,request=httpx.Request("POST",CONFIG[0]),
            json={"choices":[{"message":{"content":"Ask your airline about priority boarding."}}]})) as chat:
            page.goto(fixture.url if direct else SITE)
            tap('Continue')
            page.get_by_text('Scan a ticket or boarding pass',exact=True).wait_for()
            assert not page.locator('input[type=password]').count()
            page.locator('input[type=file]').set_input_files(str(ROOT/'frontend/public/app/icon-192.png'))
            page.get_by_text('Agree and send to OpenAI',exact=True).wait_for()
            scan.assert_not_called()
            tap('Agree and send to OpenAI')
            page.get_by_text('Use these details',exact=True).wait_for()
            assert scan.call_count==1
            tap('Use these details')
            assert 'GM8822' in page.locator('input').evaluate_all('(items)=>items.map(el=>el.value)')
            tap('Use demo')
            page.locator('#tabs button').nth(2).tap()
            page.get_by_text('AI on',exact=True).wait_for()
            page.locator('.composer input').fill('Explain priority boarding')
            page.locator('.composer button').tap()
            page.get_by_text('Ask your airline about priority boarding.').wait_for()
            assert chat.call_count==1
            tap('I need a restroom now')
            page.get_by_text('Confirm change',exact=True).wait_for()
            assert chat.call_count==1
            fixture.room["live"]=False
            page.evaluate("window.yuntuService.retry()")
            page.locator('button.tag').filter(has_text='Local guide').wait_for()
            assert not page.get_by_text('AI on',exact=True).count()
            tap('Do I have time for coffee?')
            page.get_by_text('Skip',exact=True).wait_for()
            assert not errors, errors
            assert ('POST','/open') in captured and ('POST','/ask') in captured and ('POST','/scan') in captured
            assert CONFIG[-1] not in page.content()
            print("OK",device["viewport"],captured,flush=True)
    except Exception:
        print(errors,captured,page.locator('body').inner_text()[:850])
        raise
    finally:
        context.close()
        fixture.doCleanups()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=shutil.which("chromium"),args=['--no-sandbox'])
        for agent in ['iPhone 13','Pixel 5']:
            run(pw.devices[agent],browser)
        run(pw.devices['iPhone SE'],browser,direct=True)
        browser.close()
