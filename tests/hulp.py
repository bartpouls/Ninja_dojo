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
