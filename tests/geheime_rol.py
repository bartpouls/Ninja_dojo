"""Voortgang bewaren, bestanden verhuizen, laden, ook op een schone computer."""
from hulp import PAD, SPEL, start
from playwright.sync_api import sync_playwright
import tempfile,shutil,os,json
with sync_playwright() as p:
    d=tempfile.mkdtemp(); A=d+'/Downloads/ninja-dojo.html'; os.makedirs(d+'/Downloads'); os.makedirs(d+'/Dojo'); shutil.copy(PAD,A); er=[]
    def op(f):
        c=start(p,d+'/prof',accept_downloads=True,viewport={'width':1366,'height':900}); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e))); g.goto('file://'+f); g.wait_for_timeout(700); return c,g
    c,g=op(A); g.click('#kleed'); g.fill('#naam','Vos'); g.click('#dicht')
    for x in g.query_selector_all('.steps input:not(:disabled)'): x.check()
    g.click('#klaar'); g.click('#volg'); print('na wit volgt:',g.inner_text('#kop'))
    with g.expect_download() as dl: g.click('[data-f=rol]')
    dl.value.save_as(d+'/Dojo/ninja-voortgang.json'); print('stap 1 vink:',g.is_checked('[data-j="0"]')); g.screenshot(path='r1.png',full_page=True); g.wait_for_timeout(500); c.close()
    shutil.move(A,d+'/Dojo/ninja-dojo.html'); c,g=op(d+'/Dojo/ninja-dojo.html'); print('na verhuizen uit zichzelf bewaard:',repr(g.input_value('#naam')))
    g.set_input_files('#lbestand',d+'/Dojo/ninja-voortgang.json'); g.wait_for_timeout(300); print(g.inner_text('#kop'),'| vinkjes',g.locator('.steps input:checked').count(),'|',g.inner_text('#meld')); g.click('#klaar'); g.wait_for_timeout(900); g.screenshot(path='r2.png'); g.click('#volg'); print('daarna:',g.inner_text('#kop'))
    for x in g.query_selector_all('.steps input:not(:disabled)'): x.check()
    g.click('#klaar'); g.set_input_files('#lbestand',d+'/Dojo/ninja-voortgang.json'); g.wait_for_timeout(300); print('oude rol laden pakt niets af:',g.locator('#belts small',has_text='verdiend').count(),'banden'); c.close()
    # schone computer
    shutil.rmtree(d+'/prof'); c,g=op(d+'/Dojo/ninja-dojo.html'); g.set_input_files('#lbestand',d+'/Dojo/ninja-voortgang.json'); g.wait_for_timeout(300); print('andere computer:',g.input_value('#naam'),g.inner_text('#kop')); c.close(); assert not er, er
