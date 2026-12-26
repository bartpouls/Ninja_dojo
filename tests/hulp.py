"""Gedeeld door alle tests: waar het spel staat en hoe de browser start."""
from pathlib import Path

PAD = Path(__file__).resolve().parent.parent / "ninja-dojo.html"
SPEL = PAD.as_uri()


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
