"""Plakt alles uit src/ en middelen/ samen tot een los bestand: ninja-dojo.html

De inhoud staat in src/js, de sfeerwoorden in src/sfeer/ninja.json. In de teksten staat {{held}} waar het spel "ninja" zegt.
{{Held}} begint met een hoofdletter, {{HELD}} is helemaal in hoofdletters.

Gebruik: python bouw.py
         python bouw.py andere-sfeer.json uitvoer.html     hetzelfde spel met andere woorden
"""
import base64, json, re, sys
from pathlib import Path

HIER = Path(__file__).parent
SRC, MID = HIER / "src", HIER / "middelen"

lees = lambda pad: pad.read_text(encoding="utf8")
sfeerpad = Path(sys.argv[1]) if len(sys.argv) > 1 else SRC / "sfeer" / "ninja.json"
uitvoer = Path(sys.argv[2]) if len(sys.argv) > 2 else HIER / "ninja-dojo.html"
if len(sys.argv) == 2:
    sys.exit("Geef ook een naam voor de uitvoer, anders overschrijf je het echte spel.")
sfeer = json.loads(lees(sfeerpad))
mist = set(json.loads(lees(SRC / "sfeer" / "ninja.json"))) ^ set(sfeer)
if mist:
    sys.exit(f"Deze sfeerwoorden ontbreken of zijn te veel: {sorted(mist)}")
for k, w in sfeer.items():
    if not w or re.search(r"[\"'<>\\\n{}]", w):
        sys.exit(f"Dit teken mag niet in een sfeerwoord: {k} = {w}")
    if k in ("held", "plek", "prijs", "dier1", "dier2", "dier3", "hemellicht") and not re.fullmatch("[a-z]+", w):
        sys.exit(f"{k} moet uit gewone kleine letters bestaan, want de speler typt het: {w}")


def kleed(tekst):
    """Zet op elke {{plek}} het woord van de gekozen sfeer."""
    def woord(m):
        w = sfeer[m[1].lower()]
        return w.upper() if len(m[1]) > 1 and m[1].isupper() else w[0].upper() + w[1:] if m[1][0].isupper() else w
    return re.sub(r"\{\{(\w+)\}\}", woord, tekst)


logo = lees(MID / "logo.svg").strip()
lettertype = base64.b64encode((MID / "press-start-2p-latin-400-normal.woff2").read_bytes()).decode()
# de bestanden in src/js horen bij elkaar en worden op naam (nummer) achter elkaar gezet
js = "".join(lees(p) for p in sorted((SRC / "js").glob("*.js")))

pagina = lees(SRC / "pagina.html")
pagina = kleed(pagina.replace("@@CSS@@\n", lees(SRC / "stijl.css")).replace("@@JS@@\n", js))
pagina = pagina.replace("@@FONT@@", lettertype).replace("@@LOGO@@", logo).replace("@@LOGO2@@", logo)
# de licentie van het lettertype moet compleet meereizen, ook als iemand alleen het spelbestand downloadt
ofl = lees(MID / "press-start-2p-OFL.txt").strip()
pagina = pagina.replace("<style>", f"<!-- Licentie van het lettertype Press Start 2P:\n\n{ofl}\n-->\n<style>", 1)
eigen = "Ninja-dojo, Copyright (c) 2026 Bart Pouls. Code: MIT. Inhoud: CC BY 4.0. Logo uitgezonderd. Zie https://github.com/bartpouls/Ninja_dojo"
pagina = pagina.replace("<!-- Licentie van", f"<!-- {eigen} -->\n<!-- Licentie van", 1)
uitvoer.write_bytes(pagina.encode("utf8"))
print(uitvoer.name, len(pagina) // 1024, "kB")
