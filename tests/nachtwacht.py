"""Alle vijf nachten van de Nachtwacht, winnen en verliezen. Duurt een paar minuten."""
from hulp import PAD, SPEL, start
from playwright.sync_api import sync_playwright
import json,sys
with sync_playwright() as p:
    b=start(p); g=b.new_page(viewport={'width':1366,'height':650}); er=[]
    g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(SPEL); g.wait_for_timeout(500)
    # bestaande voortgang uit versie 1 (zonder g)
    g.evaluate("""new Promise(r=>{var s=JSON.stringify({naam:'Vos',klaar:5,open:4,v:[[],[],[],[],[]],rij:[],n:Date.now()+5000});localStorage.setItem('ninja-dojo',s);var q=indexedDB.open('ninja-dojo',1);q.onsuccess=()=>{var t=q.result.transaction('s','readwrite');t.objectStore('s').put(s,1);t.oncomplete=r}})""")
    g.reload(); g.wait_for_timeout(900); print('oude voortgang:',g.input_value('#naam'),g.locator('.belt:disabled').count()); g.screenshot(path='g0.png',full_page=True)
    g.click('.tabs [data-t="twacht"]'); g.click('.nacht[data-n="0"]')
    for n in range(5):
        g.wait_for_timeout(400); 
        if n in(0,4): g.screenshot(path=f'gi{n}.png')
        g.click('[data-a=start]'); k=0
        for step in range(1500):
            if g.query_selector('[data-a=weer]'): break
            d=g.get_attribute('#spel','data-doel') or ''
            if d:
                if k==5 and n==0: g.keyboard.press('q' if d!='q' else 'p')
                g.keyboard.press('Control+'+d[1] if d[0]=='^' else ('Space' if d==' ' else d)); k+=1
            if k==(12 if n!=4 else 14): g.wait_for_timeout(30); g.screenshot(path=f'g{n+1}.png')
            if n==4 and k==52: g.screenshot(path='gz.png')
            g.wait_for_timeout(110)
            if n==4 and k>=70 and not d: pass
        print('nacht',n+1,'toetsen',k,'|',g.inner_text('#pin')[:150].replace('\n',' '))
        g.screenshot(path=f'ge{n}.png')
        if n<4: g.click('[data-a=volgende]')
    with g.expect_download() as d: g.click('[data-a=schat]')
    d.value.save_as('schat.png'); g.click('[data-a=stop]')
    # verlies
    g.click('.nacht[data-n="0"]'); g.click('[data-a=start]'); g.wait_for_selector('[data-a=weer]',timeout=90000); print('verlies:',g.inner_text('#pin')[:60]); g.keyboard.press('Escape'); print('dicht',g.is_hidden('#spel')); g.reload(); g.wait_for_timeout(900); print('open nachten na herladen',g.locator('.nacht:not(:disabled)').count()); assert not er, er
