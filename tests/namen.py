"""Alle bestanden in src/js delen dezelfde namen. Deze test meldt een naam die twee keer wordt gebruikt."""
import collections, re
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent / "src" / "js"
waar = collections.defaultdict(list)
for f in sorted(SRC.glob("*.js")):
    for r in f.read_text(encoding="utf8").split("\n"):
        m = re.match(r"function (\w+)", r)
        if m:
            waar[m[1]].append(f.name)
        elif re.match(r"(var )", r):
            # splits alleen op komma's buiten haakjes en tekst
            r = re.sub(r'"(\\.|[^"\\])*"|\'(\\.|[^\'\\])*\'', '""', r[4:]); diep = 0; stuk = ""
            for c in r + ",":
                diep += (c in "([{") - (c in ")]}")
                if c == ";" and diep <= 0: c = ","; einde = True
                else: einde = False
                if c == "," and diep <= 0:
                    n = re.match(r"\s*(\w+)\s*(=|$)", stuk)
                    if n: waar[n[1]].append(f.name)
                    stuk = ""
                    if einde: break
                else: stuk += c
dubbel = {n: f for n, f in waar.items() if len(f) > 1}
assert len(waar) > 100, "te weinig namen gevonden"
assert not dubbel, dubbel
print("alles goed,", len(waar), "namen")
