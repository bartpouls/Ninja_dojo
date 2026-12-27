"""Draait alle tests en meldt per onderdeel goed of fout.

Eenmalig nodig: pip install playwright
Gebruik:  python tests/alles.py          alles, een paar minuten
          python tests/alles.py snel     zonder de Nachtwacht
"""
import os, subprocess, sys, tempfile
from pathlib import Path

HIER = Path(__file__).resolve().parent
TESTS = ["namen", "leerlijn", "sfeer", "banden", "figuur", "knoppen", "geheime_rol", "sneltoetsen", "vesting", "meesterproeven", "nieuwe_banden", "programma", "versturen"]
if "snel" not in sys.argv:
    TESTS.append("nachtwacht")

mis = 0
for naam in TESTS:
    env = {**os.environ, "PYTHONPATH": str(HIER), "PYTHONIOENCODING": "utf-8"}
    r = subprocess.run([sys.executable, str(HIER / f"{naam}.py")], cwd=tempfile.mkdtemp(), env=env, capture_output=True, text=True, encoding="utf-8")
    print("goed" if r.returncode == 0 else "FOUT", naam, flush=True)
    if r.returncode:
        mis += 1
        print(r.stdout[-800:], r.stderr[-1500:])
sys.exit(mis)
