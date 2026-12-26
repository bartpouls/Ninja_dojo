# Ninja-dojo

Een pixelgame waarmee een beginner (ongeveer 11 tot 14 jaar) zijn eerste Windows-laptop leert gebruiken: mappen, opslaan, typen, sneltoetsen, veilig omgaan met accounts en een eerste eigen game in Scratch.

Elke missie eindigt met een handeling op de echte laptop, niet alleen in het spel.

## Spelen

**[Speel in je browser](https://bartpouls.github.io/Ninja_dojo/)** of [kijk eerst rond](https://bartpouls.github.io/Ninja_dojo/#rondkijken), met alles open en zonder dat er iets wordt bewaard.

Liever zonder internet? Download [`ninja-dojo.html`](ninja-dojo.html) en dubbelklik erop. Alleen de missies met Scratch hebben internet nodig.

## Privacy

Geen account, geen cookies, geen tracking. De voortgang blijft in de browser van de speler. Met **Voortgang bewaren** maak je een kopie als bestand.

## Aanpassen

| Map | Wat |
|---|---|
| `src/js/01-missies.js` | De teksten van alle missies |
| `src/js/` | De spelonderdelen, in volgorde van nummer |
| `src/stijl.css`, `src/pagina.html` | Vormgeving en opbouw van de pagina |
| `middelen/` | Logo en lettertype |

Daarna `python bouw.py` uitvoeren en testen met `python tests/alles.py`. Pas `ninja-dojo.html` niet met de hand aan: dat bestand wordt overschreven.

## Licentie

De code en teksten vallen onder de [MIT-licentie](LICENSE). Uitzonderingen:

- Het logo (`middelen/logo.svg`) is van Bart Pouls en valt niet onder deze licentie. Vervang het in je eigen versie.
- Het lettertype Press Start 2P valt onder de [SIL Open Font License](middelen/press-start-2p-OFL.txt).

## Gemaakt door

Ontwerp: Bart Pouls. Gemaakt met hulp van AI (Claude).
