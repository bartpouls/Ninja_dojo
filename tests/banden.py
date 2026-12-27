"""Speelt de zeven banden, het valse-berichtenspel en opnieuw beginnen."""
from hulp import PAD, SPEL, bits, start
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    b=start(p); g=b.new_page(viewport={'width':1366,'height':768}); er=[]
    g.on('pageerror',lambda e:er.append(str(e))); g.on('console',lambda m:er.append(m.text) if m.type=='error' else None)
    g.goto(SPEL); g.wait_for_timeout(500); g.screenshot(path='1.png')
    g.click('#kleed'); g.fill('#naam','Schaduwvos'); g.click('#dicht')
    def doe():
        for c in g.query_selector_all('.steps input:not(:disabled)'): c.check()
        g.wait_for_timeout(700)
    assert g.is_disabled('#klaar'); doe(); g.screenshot(path='2.png'); g.click('#klaar'); g.wait_for_timeout(250); g.screenshot(path='3.png'); g.click('#volg'); doe(); g.click('#klaar'); g.click('#volg'); doe()
    g.reload(); g.wait_for_timeout(800); assert g.input_value('#naam')=='Schaduwvos'; g.click('#klaar'); g.click('#volg')
    n=0
    # eerst alles 'vals' -> 2 fout, die komen terug
    g.screenshot(path='4.png',full_page=True)
    while g.query_selector('[data-k]'):
        t=g.inner_text('.msg p'); echt='boek' in t or 'gymmen' in t
        k='0' if echt and n>=6 else '1'
        g.click(f'[data-k="{k}"]'); n+=1
        if n==2: g.screenshot(path='5.png',full_page=True)
        g.click('#verder')
    print('beurten',n); doe(); g.click('#klaar'); g.click('#volg'); g.screenshot(path='6.png',full_page=True); doe(); g.click('#klaar'); g.click('#volg')
    assert g.inner_text('#kop')=='De verdwijntruc'; doe(); g.click('#klaar'); assert 'blauwe band' in g.inner_text('#kop'); g.click('#volg'); assert g.inner_text('#kop')=='De taal van je laptop'; bits(g); doe(); g.click('#klaar'); assert 'bruine band' in g.inner_text('#kop'); g.click('#volg'); assert g.inner_text('#kop')=='Word de sensei'
    doe(); g.click('#klaar'); assert 'Alle zeven' in g.inner_text('#card') and not g.query_selector('#volg'); g.wait_for_timeout(1500); g.screenshot(path='7.png')
    g.click('.belt[data-i="2"]'); print(g.inner_text('.card')[:300])
    g.click('#reset'); g.wait_for_timeout(800); g.click('#reset'); assert g.input_value('#naam')=='' and g.is_disabled('.belt[data-i="1"]')
    g.set_viewport_size({'width':390,'height':800}); print('overflow',g.evaluate('document.documentElement.scrollWidth')); assert not er, er
