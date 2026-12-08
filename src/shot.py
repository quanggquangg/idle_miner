import sys, asyncio
from playwright.sync_api import sync_playwright
url='file:///home/claude/crystal-mine/index.html?paused=1&t='+(sys.argv[1] if len(sys.argv)>1 else '20')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1180,'height':740})
    msgs=[]; pg.on('console',lambda m: msgs.append(m.type+': '+m.text)); pg.on('pageerror',lambda e: msgs.append('ERR '+str(e)))
    pg.goto(url); pg.wait_for_timeout(300)
    pg.locator('#view').screenshot(path='/tmp/s_light.png')
    pg.evaluate('__demo.setLights(false)')
    pg.locator('#view').screenshot(path='/tmp/s_dark.png')
    print(msgs); print(pg.evaluate('JSON.stringify(__demo.state)'))
    b.close()
