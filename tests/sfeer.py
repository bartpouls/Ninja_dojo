"""De schil: met andere sfeerwoorden blijft de inhoud letterlijk gelijk.

Elk sfeerwoord wordt een nepwoord. Daarna zetten we die terug en moet er precies hetzelfde staan als in het echte spel.
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path
from hulp import HOOFD, LIJN, SPEL, kies, start
from playwright.sync_api import sync_playwright

T = Path(tempfile.mkdtemp()); ECHT = json.loads((HOOFD / "src/sfeer/ninja.json").read_text(encoding="utf8"))
letters = lambda n: "".join("abcdefghij"[int(c)] for c in f"{n:02d}")
NEP = {k: "qz" + letters(i) + "x" for i, k in enumerate(ECHT)}
(T / "nep.json").write_text(json.dumps(NEP))
bouw = lambda *a: subprocess.run([sys.executable, str(HOOFD / "bouw.py"), *map(str, a)], capture_output=True, text=True)
r = bouw(T / "nep.json", T / "nep.html"); assert r.returncode == 0, r.stderr
fout = dict(NEP); fout.pop("held"); (T / "fout.json").write_text(json.dumps(fout))
assert "held" in bouw(T / "fout.json", T / "x.html").stderr, "een vergeten woord moet opvallen"

# 1. geen ninjawoord dat buiten de woordenlijst om in een tekst staat
bron = re.sub(r"/\*.*?\*/|<!--.*?-->", "", (T / "nep.html").read_text(encoding="utf8"), flags=re.S)
bron = re.sub(r'(class|id|data-\w+)="[^"]*"', "", bron).replace('KEY="ninja-dojo"', "").replace('$("spninja")', "")
teksten = re.findall(r'"(?:\\.|[^"\\\n])*"|\'(?:\\.|[^\'\\\n])*\'', bron) + re.findall(r">([^<>]+)<", bron.split("<body>")[1].split("<script>")[0])
STAM = r"ninja|dojo|sensei|\bschim|werpster|vervalser|vesting|nachtwacht|orakel|schuilplaats|rookbom|wasbeer|goudstuk"
vergeten = [t[:90] for t in teksten if re.search(STAM, t, re.I)]
assert not vergeten, vergeten

# een merk midden in een gewoon woord (Diagram met "ram") hoort daar niet; echte samenstellingen staan in de lijst
ruw = "".join(f.read_text(encoding="utf8") for f in [*(HOOFD / "src/js").glob("*.js"), HOOFD / "src/pagina.html"])
midden = set(re.findall(r"([A-Za-z]+)\{\{\w+\}\}", ruw)) - {"poster", "pixel", "storm", "game"}
assert not midden, midden

# 2. woorden terugzetten: dan is elke missie gelijk
code = lambda w: "".join(chr((ord(c) - 65 + 3) % 26 + 65) for c in w.upper())  # het geheimschrift met sleutel 3
def terug(t):
    t = t.replace(code(NEP["held"]), code(ECHT["held"]))
    for k, n in NEP.items():
        w = ECHT[k]; t = t.replace(n, w).replace(n.upper(), w.upper()).replace(n[0].upper() + n[1:], w[0].upper() + w[1:])
    return t

with sync_playwright() as p:
    b = start(p); fouten = []
    def open_(url):
        g = b.new_page(viewport={"width": 1100, "height": 900}); g.on("pageerror", lambda e: fouten.append(str(e)))
        g.goto(url); g.wait_for_timeout(300); return g
    def alles(url):
        g = open_(url + "#rondkijken"); uit = {}
        for een, twee, _ in LIJN:
            for i in [een] + twee:
                kies(g, i)
                for keuze in ("l", "w"):
                    if g.query_selector(f'[data-w="{keuze}"]'): g.click(f'[data-w="{keuze}"]')
                    uit[i, keuze] = g.inner_text("#levels") + g.inner_text("#card") + str([k.inner_text() for k in g.locator("#card kbd").all()])
        uit["pagina"] = g.inner_text("main")
        for t in ("twacht", "kast"): g.click(f'.tabs [data-t="{t}"]'); uit["pagina"] += g.inner_text("main")
        g.click("#hulpknop"); uit["pagina"] += g.inner_text("#hulp"); g.click("#hulpdicht"); return uit
    nep = (T / "nep.html").as_uri(); echt, ander = alles(SPEL), alles(nep)
    for k in echt:
        assert echt[k] != ander[k] or "ninja" not in echt[k], k
        assert echt[k] == terug(ander[k]), (k, echt[k][:400], terug(ander[k])[:400])

    # 3. de opdrachten waarin een sfeerwoord meespeelt, werken nog
    g = open_(nep)
    g.evaluate("s=>localStorage.setItem('ninja-dojo',s)", json.dumps({"naam": "", "klaar": 5, "open": 0, "v": [[]] * 5, "rij": [], "m": {"12": {"v": [], "s": 2}, "15": {"v": [], "s": 2}}}))
    g.reload(); g.wait_for_timeout(300); knop = lambda a: g.click(f'[data-f="{a}"]')
    kies(g, 11); [knop("cplus") for _ in range(3)]; g.fill("#cin", NEP["held"]); knop("pverder")
    kies(g, 12)
    for _ in range(8):
        if not g.query_selector("#oin"): break
        g.fill("#oin", f"de {NEP['dier2']} leest de {NEP['dier2']}"); g.keyboard.press("Enter")
    knop("pverder"); kies(g, 15)
    while g.query_selector('[data-f="lijm1"]'): knop("lijm1")
    assert NEP["plek"] in g.inner_text("#pz"); knop("pverder")
    assert not fouten, fouten
    print("alles goed,", len(NEP), "sfeerwoorden")
