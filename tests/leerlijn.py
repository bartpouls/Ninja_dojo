"""De basis: elke missie hoort bij precies een band en level, en README, leerlijn en scherm zeggen hetzelfde."""
import json, re, sys, tempfile
from pathlib import Path
from hulp import HOOFD, LIJN, SPEL, kies, start
from playwright.sync_api import sync_playwright

UIT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.mkdtemp())
missies = [i for e, t, _ in LIJN for i in [e] + t]
assert len(LIJN) == 7 and sorted(missies) == list(range(17)), missies
readme = (HOOFD / "README.md").read_text(encoding="utf8")
rijen = [[c.strip().strip("*") for c in r.strip("|").split("|")] for r in readme.split("\n") if re.match(r"\| \*\*", r)]

with sync_playwright() as p:
    b = start(p); fouten = []
    g = b.new_page(viewport={"width": 1100, "height": 900}); g.on("pageerror", lambda e: fouten.append(str(e)))
    g.goto(SPEL + "#rondkijken"); g.wait_for_timeout(300)
    for (een, twee, kan), rij in zip(LIJN, rijen, strict=True):
        g.click(f'.belt[data-i="{een}"]'); kop = g.inner_text("#levels h3")
        band = kop.split(":")[0]; titels = [x.inner_text() for x in g.locator("#levels .bonus b").all()]
        assert kop == f"{band}: {kan}", kop
        assert rij[:3] == [band, kan, titels[0]] and rij[3] == (", ".join(titels[1:]) or "-"), (rij, titels)
        for i in [een] + twee:
            kies(g, i); assert g.locator("#levels .bonus[aria-current=true]").get_attribute("data-p") == str(i)
    # beginner: alleen wit is open, geen level 2
    n = b.new_page(viewport={"width": 390, "height": 800}); n.goto(SPEL); n.wait_for_timeout(300)
    assert n.locator("#belts button:not(:disabled)").count() == 1 and n.locator("#levels .bonus:disabled").count() == 1
    # wat al open was, blijft open: na wit de vesting, de geheime rol en de schaduwkopie
    n.evaluate("s=>localStorage.setItem('ninja-dojo',s)", json.dumps({"naam": "", "klaar": 1, "open": 1, "v": [[]] * 5, "rij": None})); n.reload(); n.wait_for_timeout(400)
    for i in (7, 8, 9): kies(n, i)
    n.click('.belt[data-i="14"]'); assert n.inner_text("#kop") == n.inner_text('#levels [data-p="9"] b'), "band op slot, level 2 al open"
    n.screenshot(path=UIT / "leerlijn-smal.png", full_page=True)
    n.click("#levels > button"); assert n.get_attribute("#levels .bonus[aria-current=true]", "data-p") == "1", "verder met je missie"
    assert n.evaluate("document.documentElement.scrollWidth") == 390
    kies(g, 0); g.screenshot(path=UIT / "leerlijn.png", full_page=True)
    assert not fouten, fouten
    print("alles goed")
