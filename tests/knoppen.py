"""Een speler probeert alle knoppen uit: dat mag niets stukmaken en nooit voortgang kosten."""
import json, random, time
from hulp import SPEL, kies, start
from playwright.sync_api import sync_playwright

OK = {"v": [], "ok": True}
st = lambda klaar, **x: {"naam": "Vos", "klaar": klaar, "open": 0, "v": [[]] * 5, "rij": None, "m": {}, **x}
MIDDEN = st(3, bk4=True, bk=True, g={"won": 2, "fout": {}, "tempo": [1] * 5, "stil": True})
VOL = st(5, bk=True, bk2=True, bk3=True, bk4=True, bk5=True, m={str(i): OK for i in range(10, 17)}, g={"won": 5, "fout": {}, "tempo": [1] * 5, "stil": True})
TABS = ["tmissies", "twacht", "kast"]

with sync_playwright() as p:
    b = start(p); fouten = []

    def nieuw(s=None, breed=1366, hoog=650):
        c = b.new_context(viewport={"width": breed, "height": hoog}); c.set_default_timeout(4000); g = c.new_page()
        g.on("pageerror", lambda e: fouten.append(str(e))); g.add_init_script("window.print=function(){}")
        g.goto(SPEL)
        # pas klaarzetten als de pagina er is: eerder geeft bij een los bestand soms een leeg browsergeheugen
        if s: g.evaluate("s=>{localStorage['ninja-dojo']=s}", json.dumps(s)); g.reload()
        g.wait_for_timeout(200); return g
    lees = lambda g: json.loads(g.evaluate("localStorage['ninja-dojo']||'{}'"))
    zicht = lambda g: [t for t in TABS if g.is_visible(f"#{t}")]

    # de missie staat meteen in beeld, ook op een laag laptopscherm
    g = nieuw(MIDDEN)
    assert g.inner_text("#groet") == "Hoi Vos!" and zicht(g) == ["tmissies"]
    kop = g.locator("#kop").bounding_box(); assert kop["y"] < 460, kop
    assert g.locator(".steps li").first.bounding_box()["y"] < 600
    # tabs: steeds een deel in beeld
    for t in TABS: g.click(f'.tabs [data-t="{t}"]'); assert zicht(g) == [t]; assert g.locator(".tabs [aria-current=true]").count() == 1
    # hulp gaat open en weer dicht, ook met Escape
    for dicht in (lambda: g.click("#hulpdicht"), lambda: g.keyboard.press("Escape")):
        g.click("#hulpknop"); assert "Stop." in g.inner_text("#hulp"); dicht(); assert g.is_hidden("#hulp")
    # een band op slot zegt wat je moet doen
    g.click('.tabs [data-t="tmissies"]'); r = g.locator('.belt[data-i="4"]').bounding_box(); g.mouse.click(r["x"] + 20, r["y"] + 15)
    assert "bruin" in g.inner_text("#meld"), g.inner_text("#meld")

    # opnieuw beginnen: dubbelklikken wist niets, twee losse klikken wel, en alles kan terug
    g.dblclick("#reset"); assert lees(g).get("klaar", 3) == 3 and g.locator("#belts i").count() == 3
    g.wait_for_timeout(800); g.click("#reset"); assert g.locator("#belts i").count() == 0
    g.locator(".steps input").first.check(); g.click("#reset"); g.wait_for_timeout(800); g.click("#reset")  # nog een keer wissen gooit de volle voortgang niet weg
    g.reload(); g.wait_for_timeout(300); g.click("#terugzet")
    s = lees(g); assert s["klaar"] == 3 and s["naam"] == "Vos" and s["bk4"] and s["g"]["won"] == 2, s
    assert g.is_hidden("#terugzet")

    # na een band: door naar de Nachtwacht
    g = nieuw(); [x.check() for x in g.query_selector_all(".steps input")]; g.click("#klaar"); assert g.locator("#volg").count() == 1 and g.locator("#levels > button").count() == 0; g.click('#card [data-f="wacht"]'); assert zicht(g) == ["twacht"]

    # willekeurig klikken, steeds met dezelfde reeks zodat een fout te herhalen is
    def waarde(s): return s.get("klaar", 0) + sum(bool(s.get(k)) for k in ("bk", "bk2", "bk3", "bk4", "bk5")) + sum(q["ok"] for q in s.get("m", {}).values())
    for zaad, (s, breed) in enumerate(((None, 1366), (MIDDEN, 390), (VOL, 1366))):
        r = random.Random(zaad); g = nieuw(s, breed); hoogste = waarde(s or {}); n = 0; eind = time.time() + 12
        while time.time() < eind and n < 220:
            gedaan = g.evaluate("""k=>{var d=document.querySelector('dialog[open]')||[...document.querySelectorAll('#spel,#spiekbrief')].filter(e=>!e.hidden)[0]||document,
              l=[...d.querySelectorAll('button,input[type=checkbox]')].filter(e=>e.offsetParent!==null||e.closest('dialog[open],#spel,#spiekbrief')).filter(e=>!e.disabled&&!e.closest('[hidden]')&&!/^(laad|bewaar|reset|terugzet)$/.test(e.id)&&!/^(terug|rol)$/.test(e.dataset.f||'')&&e.dataset.a!=='schat');
              if(!l.length)return null;var e=l[Math.floor(k*l.length)];e.click();return e.id||e.textContent.slice(0,30)||'vink'}""", r.random())
            assert gedaan is not None, (zaad, n, "vastgelopen: geen knop meer om op te klikken")
            n += 1
            if n % 10 == 0:
                nu = waarde(lees(g)); assert nu >= hoogste, (zaad, n, gedaan); hoogste = nu
                assert len(zicht(g)) == 1 and g.evaluate("document.documentElement.scrollWidth") == breed, (zaad, n, gedaan)
            assert not fouten, (zaad, n, gedaan, fouten)
        print("reeks", zaad, "klikken", n, "voortgang", hoogste); assert n >= 50
    assert not fouten, fouten
    print("alles goed")
