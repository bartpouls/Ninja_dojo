"""De schaduwkopie en de spiekbrief."""
from hulp import PAD, SPEL, start
AV = '{"naam":"Vos","klaar":3,"open":3,"v":[[false,false,false,false,false,false,false],[false,false,false,false,false,false,false],[false,false,false,false,false,false,false],[false,false,false,false,false,false,false],[false,false,false,false,false,false,false]],"rij":[],"b":[],"bk":true,"b2":[],"bk2":false,"b3":[],"bk3":false,"b4":[],"bk4":true,"z":0,"g":{"won":3,"fout":{},"tempo":[1,1,1,1,1],"stil":true},"n":1798269377330,"a":{"p":2,"h":3,"k":1,"o":1,"r":1}}'
from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=start(p); g=b.new_page(viewport={'width':1366,'height':1000}); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    U=SPEL; g.goto(U); open('av.json','w').write(AV); g.set_input_files('#lbestand','av.json'); g.wait_for_timeout(300); g.reload(); g.wait_for_timeout(700)
    print('oud:',g.locator('#belts small',has_text='verdiend').count(),'spiekknop dicht:',g.is_hidden('#spiekknop')); g.click('#bonus5')
    P=g.keyboard.press; z=lambda:g.wait_for_timeout(120); K=lambda a:g.click(f'[data-f="{a}"]')
    g.click('#vr'); g.keyboard.type('schaduw'); z(); print('getypt:',g.inner_text('#kz')); K('kopnieuw')
    g.dblclick('#vl',position={'x':40,'y':25}); P('Control+c'); g.click('#vr'); P('Control+v'); z(); print('1',g.inner_text('#kz')); g.screenshot(path='k1.png'); K('kverder')
    g.click('#vl'); P('Control+a'); P('Control+c'); g.click('#vr'); P('Control+v'); z(); print('2',g.inner_text('#kz')); K('kverder')
    g.click('#vl'); P('Control+a'); P('Control+c'); g.click('#vr'); P('Control+v'); z(); print('3 fout',g.inner_text('#kz')); K('kopnieuw'); g.click('#vl'); P('Control+a'); P('Control+x'); g.click('#vr'); P('Control+v'); z(); print('3',g.inner_text('#kz')); K('kverder')
    g.click('#vl'); P('Control+a'); P('Delete'); z(); print('4a',g.inner_text('#kz')); P('Control+z'); z(); print('4',g.inner_text('#kz')); K('kverder')
    PASTE='''(img)=>{var d=new DataTransfer();if(img){var c=document.getElementById('scene');return new Promise(r=>c.toBlob(b=>{d.items.add(new File([b],'a.png',{type:'image/png'}));document.getElementById('vl').dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}));r()}))}document.getElementById('vl').dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))}'''
    g.evaluate(PASTE,False); print('5 leeg',g.inner_text('#kz')); g.evaluate(PASTE,True); g.wait_for_timeout(300); print('5',g.inner_text('#kz')); g.screenshot(path='k3.png'); g.click('[data-f=kverder] >> nth=0')
    W="(w)=>{Object.defineProperty(window,'outerWidth',{value:w*screen.availWidth,configurable:true});dispatchEvent(new Event('resize'))}"
    g.evaluate(W,1); print('6a',repr(g.inner_text('#kz'))); g.evaluate(W,.5); print('6b',g.inner_text('#kz')); g.evaluate(W,1); print('6',g.inner_text('#kz')); g.click('[data-f=kverder] >> nth=0')
    for x in g.query_selector_all('.steps input:not(:disabled)'): x.check()
    g.click('#klaar'); K('spiek'); z(); g.screenshot(path='k2.png'); g.pdf(path='spiek.pdf',prefer_css_page_size=True,print_background=True); P('Escape'); print('dicht',g.is_hidden('#spiekbrief')); g.reload(); g.wait_for_timeout(700); print('na herladen knop:',g.is_visible('#spiekknop')); g.set_viewport_size({'width':390,'height':800}); g.click('#spiekknop'); print('breedte',g.evaluate('document.documentElement.scrollWidth')); assert not er, er
