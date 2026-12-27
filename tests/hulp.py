"""Gedeeld door alle tests: waar het spel staat en hoe de browser start."""
import os, re
from pathlib import Path

HOOFD = Path(__file__).resolve().parent.parent
PAD = Path(os.environ.get("SPEL") or HOOFD / "ninja-dojo.html")
SPEL = PAD.as_uri()
LIJN = [(int(e), [int(x) for x in t.split(",") if x], k) for e, t, k in
        re.findall(r'\{een:(\d+),twee:\[([\d,]*)\],kan:"([^"]+)"', (HOOFD / "src/js/02-leerlijn.js").read_text(encoding="utf8"))]


def kies(g, i):
    """Opent missie i zoals een speler dat doet: eerst de band, dan de missie."""
    g.click('.tabs [data-t="tmissies"]')
    band = next(e for e, t, _ in LIJN if i == e or i in t)
    g.click(f'.belt[data-i="{band}"]')
    g.click(f'#levels .bonus[data-p="{i}"]')


def start(p, profiel=None, **opties):
    """Start Chrome, anders Edge, anders de browser van Playwright."""
    fout = None
    for kanaal in ("chrome", "msedge", None):
        try:
            if profiel:
                return p.chromium.launch_persistent_context(profiel, channel=kanaal, headless=True, **opties)
            return p.chromium.launch(channel=kanaal)
        except Exception as e:
            fout = e
    raise fout


def bits(g, foto=lambda naam: None):
    """Speelt de drie opdrachten van 'De taal van je laptop', met onderweg een fout."""
    knop = lambda a: g.click(f'[data-f="{a}"]')
    assert g.is_disabled("#klaar") and g.is_disabled('[data-f="pverder"]')
    knop("bit2"); knop("bit3"); assert "te veel" in g.inner_text("#pz")
    knop("bit2"); knop("bit1"); knop("bit0"); foto("bits"); knop("pverder")
    for i in (6, 3, 1): knop(f"bit{i}")
    assert "= J" in g.inner_text(".geheim"); knop("bit0"); foto("byte"); knop("pverder")
    knop("lijm0"); assert "een keer" in g.inner_text("#pz").replace("\u00e9", "e")
    for i in range(3): knop("lijm1")
    assert "14 stukjes" in g.inner_text("#proef"); foto("tokens"); knop("pverder")
