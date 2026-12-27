"""Controleert dat de figuur met elke band een stap verder is getekend, en dat alle kleding op elke stap werkt.

Gebruik: python tests/figuur.py [map voor schermfoto's]
"""
import json, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
from hulp import SPEL, kies, start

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
        for soort in "phkorx":
            platen = []
            for i in range(g.locator(f'.opt [data-a^="{soort}"]').count()):
                knop = g.locator(f'[data-a="{soort}{i}"]')
                if knop.is_enabled():
                    knop.click()
                    platen.append(beeld(g))
            assert len(set(platen)) == len(platen) and (len(platen) > 1 or soort == "x"), (naam, soort)
            if soort != "x": g.click(f'[data-a="{soort}0"]')
        bewaard = json.loads(g.evaluate("localStorage['ninja-dojo']"))
        assert set(bewaard) <= set(st) | {"a", "n", "g"}, "de tekening mag geen nieuw veld in de voortgang zetten"
        assert not g.fouten, g.fouten
        g.context.close()
    assert len(set(gezien.values())) == 8, "elke band moet er anders uitzien"

    # wie zwart haalde voordat blauw en bruin bestonden, krijgt meteen de zwarte figuur
    g = open_kast(stand(5))
    assert beeld(g) == gezien["zwart"]
    g.context.close()

    # level 2-kleding: open na de missie, los te dragen of samen, en bewaard
    alles = lambda k, *m: {**stand(k, *m), **{q: True for q in ("bk", "bk2", "bk3", "bk4", "bk5")}}
    for naam, st in (("wit", alles(1, 10, 11, 12, 13)), ("groen", alles(4, 10, 11, 12, 13)), ("zwart", alles(5, 10, 11, 12, 13, 14, 15))):
        g = open_kast(st)
        platen = [beeld(g)]
        for knop in ("r4", "p7", "x0", "x1", "x2", "x3"):
            g.click(f'[data-a="{knop}"]')
            platen.append(beeld(g))
        assert len(set(platen)) == 7, naam
        g.screenshot(path=UIT / f"extra-{naam}.png")
        g.reload()
        g.click("#kleed")
        assert beeld(g) == platen[-1], "de kleding moet na herladen hetzelfde zijn"
        assert g.locator('[data-a^="x"][aria-pressed="true"]').count() == 4
        g.click('[data-a="x3"]')
        assert beeld(g) == platen[-2], "een extra kun je weer uitdoen"
        for _ in range(5): g.click("#gooi")
        assert not g.fouten, g.fouten
        g.context.close()

    # nog niets verdiend: alle nieuwe stukken zitten op slot
    g = open_kast(stand(5))
    assert all(g.is_disabled(f'[data-a="{k}"]') for k in ("r4", "p7", "x0", "x1", "x2", "x3"))
    g.context.close()

    # een missie halen meldt wat je verdient, en de knop brengt je erheen
    g = open_kast({**stand(1), "open": 0, "b4": [True] * 6})
    g.click("#dicht")
    kies(g, 8)
    g.click("#klaar")
    assert "rolkoker" in g.inner_text("#nieuw")
    g.click('#card [data-f="kast"]')
    assert g.is_visible("#kast") and g.is_enabled('[data-a="r4"]')
    assert not g.fouten, g.fouten
    b.close()
print("alles goed")
