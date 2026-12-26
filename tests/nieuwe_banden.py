"""Blauwe en bruine band: spelen, bewaren, en oude voortgang die blijft kloppen."""
import json, sys, tempfile
from pathlib import Path
from hulp import SPEL, bits, start
from playwright.sync_api import sync_playwright

UIT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.mkdtemp())
LEEG = {"naam": "Vos", "open": 4, "rij": [], "bk4": True}
with sync_playwright() as p:
    b = start(p); fouten = []

    def nieuw(st, via):
        g = b.new_context(viewport={"width": 1366, "height": 900}).new_page(); g.on("pageerror", lambda e: fouten.append(str(e)))
        g.goto(SPEL)
        if via == "browser":
            g.evaluate("s=>localStorage.setItem('ninja-dojo',s)", json.dumps(st)); g.reload()
        else:
            f = UIT / "oud.json"; f.write_text(json.dumps(st)); g.set_input_files("#lbestand", f)
        g.wait_for_timeout(500); return g
    staat = lambda g: [x.split("\n")[-1] for x in g.locator("#belts button").all_inner_texts()]
    kop = lambda g: g.inner_text("#kop")

    for via in ("browser", "bestand"):
        # had zwart al: houdt zwart, en kan de twee nieuwe banden alsnog halen
        g = nieuw({**LEEG, "klaar": 5, "v": [[], [], [], [], []]}, via)
        assert staat(g) == ["verdiend"] * 4 + ["nieuw", "nieuw", "verdiend"], staat(g)
        # was bezig met zwart: kan daar gewoon verder, vinkje blijft staan
        g = nieuw({**LEEG, "klaar": 4, "v": [[], [], [], [], [True]]}, via)
        assert staat(g)[4:] == ["nu bezig", "kijk vast", "nu bezig"], staat(g)
        if via == "bestand": assert kop(g) == "Word de sensei"
        g.click('.belt[data-i="4"]'); assert g.is_checked('[data-j="0"]')
        # had net groen: gaat verder met blauw
        g = nieuw({**LEEG, "klaar": 4, "v": [[], [], [], [], []]}, via)
        assert kop(g) == "De verdwijntruc" and staat(g)[4:] == ["nu bezig", "kijk vast", "op slot"], staat(g)
        # nog bezig met groen: niets veranderd
        g3 = nieuw({**LEEG, "open": 3, "klaar": 3, "v": [[], [], [], [True], []]}, via)
        assert kop(g3) == "Bouw je eigen ninjagame" and g3.is_checked('[data-j="0"]')

    foto = lambda n: g.screenshot(path=UIT / f"{n}.png", full_page=True)
    def vink():
        for x in g.query_selector_all(".steps input:not(:disabled)"): x.check()
    foto("verdwijntruc"); vink(); g.click("#klaar"); assert "AI" in g.inner_text(".goal"); g.click("#volg")
    bits(g, foto); vink()
    g.reload(); g.wait_for_timeout(500); assert kop(g) == "De taal van je laptop" and g.is_enabled("#klaar"), "vinkjes kwijt na herladen"
    g.click("#klaar")
    with g.expect_download() as d: g.click("#bewaar")
    rol = json.loads(Path(d.value.path()).read_text()); assert rol["klaar"] == 4 and rol["m"]["14"]["ok"] and rol["m"]["15"]["ok"]
    schoon = nieuw(rol, "bestand"); assert staat(schoon)[4:] == ["verdiend", "verdiend", "nu bezig"] and kop(schoon) == "Word de sensei"
    # een oude rol laden pakt de nieuwe banden niet af
    schoon.set_input_files("#lbestand", UIT / "oud.json"); (UIT / "oud.json").write_text(json.dumps({**LEEG, "klaar": 2, "v": [[]] * 5}))
    schoon.set_input_files("#lbestand", UIT / "oud.json"); schoon.wait_for_timeout(300); assert staat(schoon)[4:6] == ["verdiend"] * 2
    g.click("#volg"); g.set_viewport_size({"width": 390, "height": 800})
    for i in (14, 15, 4):
        g.click(f'.belt[data-i="{i}"]'); assert g.evaluate("document.documentElement.scrollWidth") == 390, i
    m = nieuw({**LEEG, "klaar": 4, "v": [[]] * 5, "m": {"14": {"v": [], "ok": True}}}, "browser"); m.set_viewport_size({"width": 390, "height": 800})
    bits(m, lambda n: (m.wait_for_timeout(100), m.evaluate("document.documentElement.scrollWidth") == 390 or fouten.append(n), m.screenshot(path=UIT / f"smal-{n}.png", full_page=True)))
    assert not fouten, fouten
    print("alles goed, schermfoto's in", UIT)
