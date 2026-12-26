"""Kiezen tussen Word en LibreOffice: juiste teksten, bewaren, laden en oude voortgang."""
import json, sys, tempfile
from pathlib import Path
from hulp import SPEL, start
from playwright.sync_api import sync_playwright

UIT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.mkdtemp())
OUD = {"naam": "Vos", "klaar": 4, "open": 1, "v": [[], [True], [], [], []], "rij": [], "bk4": True}
LIBRE, MS = ("LibreOffice Writer", "LibreOffice Impress", "LibreOffice Calc", "Calc telt", "Diagram"), ("Word", "PowerPoint", "Excel", "Dit apparaat", "Aanbevolen")
with sync_playwright() as p:
    b = start(p); fouten = []
    g = b.new_page(viewport={"width": 1100, "height": 900}); g.on("pageerror", lambda e: fouten.append(str(e)))
    g.goto(SPEL)
    assert not g.query_selector(".kiezer"), "wit heeft geen keuze nodig"
    (UIT / "oud.json").write_text(json.dumps(OUD)); g.set_input_files("#lbestand", UIT / "oud.json"); g.wait_for_timeout(300)
    KNOP = ['.belt[data-i="1"]', '.belt[data-i="14"]', "#bonus", "#bonus2", '[data-p="11"]', '[data-p="13"]']
    def lees():
        t = ""
        for k in KNOP:
            g.click(k); assert g.query_selector(".kiezer"), k
            t += g.inner_text("ol.steps")
        return t
    t = lees(); assert all(x in t for x in LIBRE) and not any(x in t for x in MS), "zonder keuze blijft het zoals het was"
    g.click(KNOP[0]); g.screenshot(path=UIT / "kiezer-leeg.png", full_page=True)
    g.click('[data-w="w"]'); assert g.get_attribute('[data-w="w"]', "aria-pressed") == "true"
    t = lees(); assert all(x in t for x in MS) and not any(x in t for x in LIBRE), t
    g.reload(); g.wait_for_timeout(500); g.click(KNOP[0]); assert "Open Word" in g.inner_text("ol.steps"), "keuze kwijt na herladen"
    with g.expect_download() as d: g.click("#bewaar")
    rol = Path(d.value.path()).read_text(); assert json.loads(rol)["w"] == "w"
    # oude rol zonder keuze laden: de keuze blijft
    g.set_input_files("#lbestand", UIT / "oud.json"); g.wait_for_timeout(300); g.click(KNOP[0]); assert "Open Word" in g.inner_text("ol.steps")
    # rol met keuze op een schone computer
    s = b.new_context().new_page(); s.goto(SPEL); (UIT / "rol.json").write_text(rol); s.set_input_files("#lbestand", UIT / "rol.json"); s.wait_for_timeout(300)
    s.click(KNOP[0]); assert "Open Word" in s.inner_text("ol.steps")
    s.click('[data-w="l"]'); assert "LibreOffice Writer" in s.inner_text("ol.steps")
    s.click("#reset"); s.click("#reset"); assert s.evaluate("JSON.parse(localStorage.getItem('ninja-dojo')).w") is None
    g.set_viewport_size({"width": 390, "height": 800})
    for k in KNOP:
        g.click(k); assert g.evaluate("document.documentElement.scrollWidth") == 390, k
    g.click(KNOP[5]); g.screenshot(path=UIT / "kiezer-smal.png", full_page=True)
    assert "Vivaldi" not in g.content()
    assert not fouten, fouten
    print("alles goed, schermfoto's in", UIT)
