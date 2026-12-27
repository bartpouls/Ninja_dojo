"""De postduif, level 2 van zwart: wanneer hij opengaat, bewaren, laden, en wat er niet door verandert."""
import json, sys, tempfile
from pathlib import Path
from hulp import SPEL, kies, start
from playwright.sync_api import sync_playwright

UIT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.mkdtemp())
OK = {"v": [], "ok": True}
ZWART = {"naam": "Vos", "klaar": 5, "open": 4, "rij": [], "bk4": True, "v": [[]] * 5, "m": {str(i): OK for i in range(10, 16)}}
with sync_playwright() as p:
    b = start(p); fouten = []

    def nieuw(st):
        g = b.new_context(viewport={"width": 1100, "height": 900}).new_page(); g.on("pageerror", lambda e: fouten.append(str(e)))
        g.goto(SPEL); g.evaluate("s=>localStorage.setItem('ninja-dojo',s)", json.dumps(st)); g.reload(); g.wait_for_timeout(400); return g
    kroon = lambda g: g.locator("#rijen button:not(:disabled)").filter(has_text="kroon").count()

    # nog bezig met zwart: op slot. Zwart gehaald: open, en zwart en de kroon blijven
    g = nieuw({**ZWART, "klaar": 4, "v": [[], [], [], [], [True]]}); assert g.is_disabled('#levels [data-p="16"]')
    g = nieuw(ZWART); g.click("#kleed"); assert kroon(g) == 1, "wie de kroon had, houdt hem"; g.click("#dicht")
    assert "verdiend" in g.inner_text('.belt[data-i="4"]')
    kies(g, 16); assert g.locator(".steps input").count() == 7 and g.is_disabled("#klaar")
    g.screenshot(path=UIT / "versturen.png", full_page=True)
    g.set_viewport_size({"width": 390, "height": 800}); assert g.evaluate("document.documentElement.scrollWidth") == 390
    g.screenshot(path=UIT / "versturen-smal.png", full_page=True)
    for x in g.query_selector_all(".steps input")[:3]: x.check()
    g.reload(); g.wait_for_timeout(400); kies(g, 16); assert g.locator(".steps input:checked").count() == 3, "vinkjes kwijt na herladen"
    for x in g.query_selector_all(".steps input"): x.check()
    g.click("#klaar"); assert "aangekomen" in g.inner_text("#kop") and "streep" not in g.inner_text("#card")
    assert g.inner_text('#levels [data-p="16"] small') == "gehaald"
    with g.expect_download() as d: g.click("#bewaar")
    rol = json.loads(Path(d.value.path()).read_text(encoding="utf8")); assert rol["m"]["16"]["ok"] and rol["klaar"] == 5
    # de rol laden zet hem terug, een oude rol erna pakt niets af
    n = nieuw({"naam": "", "klaar": 0, "open": 0, "rij": None, "v": [[]] * 5})
    for st in (rol, ZWART):
        f = UIT / "rol.json"; f.write_text(json.dumps(st), encoding="utf8"); n.set_input_files("#lbestand", f); n.wait_for_timeout(300)
        kies(n, 16); assert "gehaald" in n.inner_text("#card"), "missie kwijt na laden"
    n.click("#kleed"); assert kroon(n) == 1
    assert not fouten, fouten
    print("alles goed")
