"""Controleert dat de figuur met elke band een stap verder is getekend, en dat alle kleding op elke stap werkt.

Gebruik: python tests/figuur.py [map voor schermfoto's]
"""
import json, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
from hulp import SPEL, start

UIT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.mkdtemp())
NAMEN = ["start", "wit", "geel", "oranje", "groen", "blauw", "bruin", "zwart"]


def stand(klaar, *extra):
    return {"naam": "Vos", "klaar": klaar, "open": 0, "v": [[], [], [], [], []], "rij": None, "m": {str(i): {"v": [], "ok": True} for i in extra}}


STANDEN = [stand(0), stand(1), stand(2), stand(3), stand(4), stand(4, 14), stand(4, 14, 15), stand(5, 14, 15)]

with sync_playwright() as p:
    b = start(p)

    def open_kast(st):
        c = b.new_context(viewport={"width": 1200, "height": 1000}, reduced_motion="reduce")
        g = c.new_page()
        g.fouten = []
        g.on("pageerror", lambda e: g.fouten.append(str(e)))
        g.clock.set_fixed_time(1_800_000_001_000)
        g.add_init_script(f"if(!localStorage['ninja-dojo'])localStorage['ninja-dojo']={json.dumps(json.dumps(st))}")
        g.goto(SPEL)
        g.click("#kleed")
        return g

    beeld = lambda g: (g.evaluate("new Promise(k=>setTimeout(k,50))"), g.evaluate("document.getElementById('spiegel').toDataURL()"))[1]
    gezien = {}
    for naam, st in zip(NAMEN, STANDEN):
        g = open_kast(st)
        gezien[naam] = beeld(g)
        g.screenshot(path=UIT / f"figuur-{naam}.png")
        # elk kledingstuk dat open is moet de tekening veranderen, zonder fouten
        for soort in "phkor":
            platen = []
            for i in range(g.locator(f'.opt [data-a^="{soort}"]').count()):
                knop = g.locator(f'[data-a="{soort}{i}"]')
                if knop.is_enabled():
                    knop.click()
                    platen.append(beeld(g))
            assert len(set(platen)) == len(platen) > 1, (naam, soort)
            g.click(f'[data-a="{soort}0"]')
        bewaard = json.loads(g.evaluate("localStorage['ninja-dojo']"))
        assert set(bewaard) <= set(st) | {"a", "n", "g"}, "de tekening mag geen nieuw veld in de voortgang zetten"
        assert not g.fouten, g.fouten
        g.context.close()
    assert len(set(gezien.values())) == 8, "elke band moet er anders uitzien"

    # wie zwart haalde voordat blauw en bruin bestonden, krijgt meteen de zwarte figuur
    g = open_kast(stand(5))
    assert beeld(g) == gezien["zwart"]
    b.close()
print("alles goed")
