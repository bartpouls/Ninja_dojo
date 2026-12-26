"""Speelt de meesterproeven door en controleert dat oude voortgang blijft staan.

Nodig: pip install playwright, en Chrome. Gebruik: python3 tests/speel.py [map voor schermfoto's]
"""
import json, re, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

SPEL = (Path(__file__).parent.parent / "ninja-dojo.html").resolve().as_uri()
UIT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.mkdtemp())
OUD = {"naam": "Vos", "klaar": 4, "v": [[], [], [], [], [True]], "rij": [], "bk": True, "bk4": True, "a": {"p": 2, "h": 1, "k": 1, "o": 0, "r": 1},
       "g": {"won": 2, "fout": {}, "tempo": [1, 1, 1, 1, 1], "stil": True}}

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    g = b.new_page(viewport={"width": 1366, "height": 1000})
    fouten = []
    g.on("pageerror", lambda e: fouten.append(str(e)))
    foto = lambda n: g.screenshot(path=UIT / f"{n}.png", full_page=True)
    knop = lambda a: g.click(f'[data-f="{a}"]')
    g.goto(SPEL)
    assert g.locator("#proeven button:disabled").count() == 4
    oud = UIT / "oud.json"
    oud.write_text(json.dumps(OUD))
    g.set_input_files("#lbestand", oud)
    g.reload(); g.wait_for_timeout(700)
    assert g.locator("#belts small", has_text="verdiend").count() == 4 and g.input_value("#naam") == "Vos"
    assert g.locator('#card .steps input:checked').count() == 1, "vinkje van de zwarte band kwijt"

    def afronden():
        for x in g.query_selector_all(".steps input:not(:disabled)"):
            x.check()
        g.click("#klaar")

    g.click('[data-p="10"]'); foto("sterrenjacht"); afronden()

    g.click('[data-p="11"]'); assert g.is_disabled("#klaar")
    for _ in range(3): knop("cplus")
    foto("code1"); g.fill("#cin", "ninja"); knop("pverder")
    for _ in range(26):
        if g.inner_text("#cuit").startswith("DE DRAAK"): break
        knop("cplus")
    knop("cles"); foto("code2"); knop("pverder")
    g.fill("#cbron", "Kom om acht uur"); assert g.input_value("#cdoel") != "KOM OM ACHT UUR"
    knop("pverder"); afronden()

    g.click('[data-p="12"]')
    while g.query_selector('[data-f="owoord"]'): knop("owoord")
    foto("orakel1"); knop("pverder")
    for _ in range(200):
        if not g.query_selector('[data-f="ozin"]'): break
        knop("ozin")
    foto("orakel2"); knop("pverder")
    for _ in range(5):
        if not g.query_selector("#oin"): break
        g.fill("#oin", "de uil <b>leest</b> de uil"); g.keyboard.press("Enter")
    foto("orakel3"); knop("pverder"); afronden()

    g.click('[data-p="13"]'); afronden(); foto("einde")
    g.reload(); g.wait_for_timeout(700)
    assert g.locator("#proeven small", has_text="gehaald").count() == 4
    g.click("#kleed"); g.click('.opt [data-a="k5"]'); g.wait_for_timeout(200); g.locator("#kast").screenshot(path=UIT / "kroon.png")
    with g.expect_download() as d: g.click("#bewaar")
    assert all(json.loads(Path(d.value.path()).read_text())["m"][str(i)]["ok"] for i in range(10, 14))
    g.set_viewport_size({"width": 390, "height": 800})
    for i in range(10, 14):
        g.click(f'[data-p="{i}"]'); assert g.evaluate("document.documentElement.scrollWidth") == 390, i
    assert not fouten, fouten
    print("alles goed, schermfoto's in", UIT)
