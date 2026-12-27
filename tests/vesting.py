"""De vesting, oude voortgang en de stand #rondkijken."""
from hulp import PAD, SPEL, kies, start
from playwright.sync_api import sync_playwright
import json
U=SPEL
OUD={"naam":"Vos","klaar":3,"open":3,"v":[[],[],[],[True],[]],"rij":[],"b":[True],"bk":True,"n":1,"g":{"won":2,"fout":{"d":1},"tempo":[1.2,1,1,1,1],"stil":True}}
with sync_playwright() as p:
    b=start(p); g=b.new_page(viewport={'width':1366,'height':1000}); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(U); json.dump(OUD,open('oud.json','w')); g.set_input_files('#lbestand','oud.json'); g.wait_for_timeout(300)
    g.reload(); g.wait_for_timeout(700); print('oud behouden:',g.input_value('#naam'),g.locator('#belts small',has_text='verdiend').count(),g.locator('.nacht:not(:disabled)').count())
    kies(g,5); assert 'dojokat' in g.inner_text('#levels'); kies(g,7); K=lambda a:g.click(f'[data-f="{a}"]')
    def shot(n): g.locator('.vest').screenshot(path=f'f{n}.png')
    W=lambda a:g.wait_for_selector(f'[data-f="{a}"]',timeout=9000)
    K('z1'); g.wait_for_timeout(1500); shot(0); W('woord'); print(g.inner_text('#vpan p'))
    K('woord');K('ram');W('woord');print(g.inner_text('#vpan p'));K('woord');K('woord');K('woord');g.wait_for_timeout(200);shot(1);K('ram');g.wait_for_timeout(2300);shot(2);W('door');print(g.inner_text('#vpan p'));K('door')
    K('dief');g.wait_for_timeout(2700);shot(3);W('s0');print(g.inner_text('#vpan p'));K('s0');K('s2');K('s2');K('dief');W('door');shot(4);print(g.inner_text('#vpan p'));K('door')
    K('c0');g.wait_for_timeout(1500);W('c1');K('c1');g.wait_for_timeout(600);shot(5);W('door');shot(6);K('door')
    K('e0');K('e1');shot(7);K('eed');g.wait_for_timeout(400);shot(8)
    for x in g.query_selector_all('.steps input:not(:disabled)'): x.check()
    g.click('#klaar'); g.wait_for_timeout(1200); g.screenshot(path='f9.png')
    g.click('.tabs [data-t="twacht"]'); g.click('.nacht[data-n="1"]'); g.click('[data-a=start]')
    for _ in range(300):
        g.wait_for_timeout(100)
        if g.evaluate("1") and _>95 and _%4==0: g.screenshot(path='fd.png')
        if _>118: break
    g.click('#menu'); kies(g,5); g.locator('.vel').screenshot(path='fk.png')
    h=b.new_page(viewport={'width':390,'height':800}); h.on('pageerror',lambda e:er.append(str(e))); h.goto(U+'#rondkijken'); h.wait_for_timeout(300); kies(h,7); print('rondkijken: nachten',h.locator('.nacht:not(:disabled)').count(),'breedte',h.evaluate('document.documentElement.scrollWidth'),h.is_visible('#rond')); h.click('#rond a'); h.wait_for_timeout(900); print('daarna zelf:',repr(h.input_value('#naam')),h.locator('.belt:disabled').count()); assert not er, er
