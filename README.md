# Ninja-dojo

Een pixelgame waarmee een beginner (ongeveer 11 tot 14 jaar) zijn eerste Windows-laptop leert gebruiken: mappen, opslaan, typen, sneltoetsen, veilig omgaan met accounts en een eerste eigen game in Scratch.

Elke missie eindigt met een handeling op de echte laptop, niet alleen in het spel.

## De basis: zeven banden, twee levels

Elke band staat voor één ding dat je zelf kunt. In level 1 leer je het, in level 2 ga je verder met dezelfde vaardigheid. Een hogere band is dus een ander onderwerp, geen moeilijker niveau.

| Band | De speler kan zeggen | Level 1 | Level 2 |
|---|---|---|---|
| **Wit** | Ik bewaar mijn werk en vind het terug | De geheime schuilplaats | De geheime rol |
| **Geel** | Ik maak iets voor een ander | Het ninjadossier | De ninjaposter |
| **Oranje** | Ik zie wat te vertrouwen is en bescherm mijn accounts | Ontmasker de vervalser | De vesting, Het spoor zoeken |
| **Groen** | Ik geef de computer opdrachten en verbeter ze | Bouw je eigen ninjagame | De sterrenjacht, De schatkist |
| **Blauw** | Ik pas werk aan en herstel fouten | De verdwijntruc | De schaduwkopie |
| **Bruin** | Ik leg uit hoe een laptop en een AI met tekst omgaan | De taal van je laptop | Het orakel, De geheime code |
| **Zwart** | Ik leer het een ander | Word de sensei | De postduif |

Daarnaast is er de schaduwwereld: in de Nachtwacht oefen je typen en sneltoetsen. Die heb je bij alle missies nodig.

## Spelen

**[Speel in je browser](https://bartpouls.github.io/Ninja_dojo/)** of [kijk eerst rond](https://bartpouls.github.io/Ninja_dojo/#rondkijken), met alles open en zonder dat er iets wordt bewaard.

Liever zonder internet? Download [`ninja-dojo.html`](ninja-dojo.html) en dubbelklik erop. Alleen de missies met Scratch hebben internet nodig.

## Privacy

Geen account, geen cookies, geen tracking. De voortgang blijft in de browser van de speler. Met **Voortgang bewaren** maak je een kopie als bestand.

## Aanpassen

| Map | Wat |
|---|---|
| `src/js/02-leerlijn.js` | De basis: welke band waarvoor staat en welke missies erbij horen |
| `src/js/01-missies.js` | De teksten van alle missies |
| `src/sfeer/ninja.json` | De schil: alle sfeerwoorden, zoals ninja en dojo |
| `src/js/` | De spelonderdelen, in volgorde van nummer |
| `src/stijl.css`, `src/pagina.html` | Vormgeving en opbouw van de pagina |
| `middelen/` | Logo en lettertype |

Een andere sfeer met dezelfde inhoud: kopieer `ninja.json`, vul andere woorden in en bouw met `python bouw.py src/sfeer/nieuw.json nieuw.html`. De tekeningen veranderen dan nog niet mee.

Daarna `python bouw.py` uitvoeren en testen met `python tests/alles.py`. Pas `ninja-dojo.html` niet met de hand aan: dat bestand wordt overschreven.

## Hergebruik

Je mag Ninja-dojo gebruiken, delen en verbouwen.

- **Code:** [MIT-licentie](LICENSE).
- **Teksten, missies, leerlijn, beeld en geluid:** [CC BY 4.0](LICENSE-CONTENT.md), met naamsvermelding.
- **Uitgezonderd:** het logo van Bart Pouls en het lettertype Press Start 2P ([eigen licentie](middelen/press-start-2p-OFL.txt)).

## Gemaakt door

Ontwerp: Bart Pouls. Gemaakt met hulp van AI (Claude).
