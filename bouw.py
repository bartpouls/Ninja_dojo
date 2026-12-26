"""Plakt alles uit src/ en middelen/ samen tot een los bestand: ninja-dojo.html

Gebruik: python3 bouw.py
"""
import base64
from pathlib import Path

HIER = Path(__file__).parent
SRC, MID = HIER / "src", HIER / "middelen"

lees = lambda pad: pad.read_text(encoding="utf8")
logo = lees(MID / "logo.svg").strip()
lettertype = base64.b64encode((MID / "press-start-2p-latin-400-normal.woff2").read_bytes()).decode()
# de bestanden in src/js horen bij elkaar en worden op naam (nummer) achter elkaar gezet
js = "".join(lees(p) for p in sorted((SRC / "js").glob("*.js")))

pagina = lees(SRC / "pagina.html")
pagina = pagina.replace("@@CSS@@\n", lees(SRC / "stijl.css")).replace("@@JS@@\n", js)
pagina = pagina.replace("@@FONT@@", lettertype).replace("@@LOGO@@", logo).replace("@@LOGO2@@", logo)
pagina = pagina.replace(
    "<style>",
    '<!-- Lettertype Press Start 2P: Copyright 2012 The Press Start 2P Project Authors (cody@zone38.net), '
    'with Reserved Font Name "Press Start 2P"., SIL Open Font License 1.1 -->\n<style>',
    1,
)
(HIER / "ninja-dojo.html").write_text(pagina, encoding="utf8")
print("ninja-dojo.html", len(pagina) // 1024, "kB")
