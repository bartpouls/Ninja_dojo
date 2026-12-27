# Ninja-dojo: werkafspraken

Pixelgame waarmee een beginner (11 tot 14 jaar) zijn eerste Windows-laptop leert gebruiken. Praat en schrijf Nederlands. De eigenaar is geen programmeur: leg uit in gewone taal, met exacte klikstappen.

## Hoe het in elkaar zit

- `ninja-dojo.html` wordt gemaakt door `bouw.py`. Nooit met de hand aanpassen. Wijzig in `src/` en bouw opnieuw.
- `src/js/` wordt op bestandsnaam achter elkaar geplakt tot één script. Alles deelt dezelfde variabelen, er zijn geen modules of losse pakketten.
- Het scherm heeft drie tabs (`tab()` in `03-bord.js`): missies, Nachtwacht en kleedkamer. Er is er steeds één in beeld. Hulp is een venster. Houd de missie bovenaan: `tests/knoppen.py` controleert dat hij op een laag laptopscherm meteen te zien is.
- Spelers proberen alle knoppen uit. Een knop mag dus nooit voortgang kosten. `tests/knoppen.py` klikt willekeurig rond. Opnieuw beginnen legt de oude voortgang klaar in `KEY+"-oud"`.
- Het resultaat is één bestand dat zonder internet werkt. Dus geen externe scripts, lettertypen of afbeeldingen.
- `index.html` stuurt alleen door naar `ninja-dojo.html`. De website is GitHub Pages vanaf `main`: wat je pusht, staat binnen een paar minuten live bij spelers.

## De basis en de schil

- **De basis** is de leerlijn: `src/js/02-leerlijn.js`. Zeven banden, elk met één zin "wat kan ik", en missies van level 1 en level 2. Een band is een onderwerp, een level is de diepgang. Dezelfde tabel staat in `README.md`; `tests/leerlijn.py` vergelijkt ze.
- **De schil** is de sfeer: `src/sfeer/ninja.json`. Schrijf in teksten dus `{{held}}` en niet "ninja", `{{Plek}}` en niet "Dojo". `tests/sfeer.py` vervangt alle sfeerwoorden door nepwoorden en controleert dat de rest letterlijk gelijk blijft.
- Vraagt iemand om een andere sfeer: maak een nieuw bestand naast `ninja.json` met dezelfde sleutels en bouw met `python bouw.py src/sfeer/nieuw.json nieuw.html`. Verander de missies niet. Kies woorden met hetzelfde lidwoord (de of het). De tekeningen horen ook bij de schil, maar staan nog in de code (`06`, `07`, `09` en `99`).
- De figuur groeit mee met de banden. Zonder band tekent `figuur()` in `07-kleedkamer.js` de grove versie, vanaf wit tekent `07-ninja-fijn.js` hem twee keer zo fijn. `trap()` bepaalt de stap uit de band, er wordt niets voor bewaard. Een kledingstuk dat je zonder band kunt dragen, teken je dus twee keer: grof en fijn. Verdien je het met een missie van level 2, dan is fijn genoeg.
- Kleding staat in `KEUS` in `07-kleedkamer.js`. Zet een nieuw stuk altijd achteraan in zijn rij, want de keuze wordt als nummer bewaard. Rij `x` (Extra) is een optelsom, zodat je meer dingen tegelijk kunt dragen. `NIEUW` koppelt een missie aan het stuk dat je ermee verdient.
- Namen van programma's en knoppen zijn geen sfeer. Die staan gewoon in de tekst, of als `[LibreOffice-tekst, Word-tekst]`.

## Voortgang van spelers: nooit stukmaken

Spelers hebben al voortgang staan in hun browser en in `ninja-voortgang.json`.

- `st.klaar` is het aantal banden, `st.v[0..4]` de vinkjes. Bonusmissies 5 tot en met 9 hebben eigen velden (`b`, `bk` en verder). Missies vanaf 10 staan in `st.m[nummer]`.
- De volgorde van de banden staat in `LIJN` in `02-leerlijn.js`. Blauw en bruin (missies 14 en 15) kwamen later en staan in `st.m`. `st.klaar` telt dus alleen wit, geel, oranje, groen en zwart. Wie zwart al had, houdt zwart.
- `st.w` is de keuze tussen Word (`w`) en LibreOffice (`l`). Zit er verschil in knoppen, schrijf een stap dan als `[LibreOffice-tekst, Word-tekst]`. Noem nooit één vaste browser.
- Een vinkje hoort bij het volgnummer van een stap. Voeg nieuwe stappen dus achteraan toe en verander het aantal of de volgorde van bestaande stappen niet.
- Een nieuw veld moet ook in `netjes()` (controleert geladen bestanden) en in het samenvoegen in `05-bewaren-en-laden.js`. Laden mag nooit iets afpakken.
- Verander `KEY` niet.

## Een missie toevoegen

1. Zet de missie achteraan in `M` in `01-missies.js`, met `band`, `kleur`, `titel`, `kort`, `doel` en `stappen`.
2. Zet het nummer in `PROEF` in `10-meesterproeven.js`. Zet het ook in `LIJN` en `VANAF` in `02-leerlijn.js`, en in de tabel van `README.md`. De tegel, het bewaren en de gouden streep volgen dan vanzelf. Let op: de kroon vraagt om alle proeven, dus wie hem al had raakt hem kwijt. Los dat op. Telt de missie niet mee voor de kroon (zoals 16), zet het nummer dan in `INM` in plaats van `PROEF`, en regel de tekst op de tegel (`LOON`) en na afloop (`card()`) in `03-bord.js`. Wordt het geen proef maar een band, zet het nummer dan in `INM` en regel in `bandOpen()` wanneer hij opengaat.
3. Is er een spelonderdeel bij, volg dan het patroon van `codePan` of `orakelPan`.

## Regels voor de inhoud

- Eerst het probleem: wat kan de speler na deze missie op zijn eigen laptop? Elke missie eindigt met een echte handeling, niet alleen in het spel.
- Eén thema per missie. Korte zinnen, je-vorm, geen jargon zonder uitleg. Geen straf of angst.
- Bij een fout: zeg wat er misging en laat opnieuw proberen.
- Vraag nooit om een echt wachtwoord, een echte naam of andere persoonsgegevens.
- Controleer namen van knoppen bij de bron. Scratch: het npm-pakket `scratch-l10n`, bestand `editor/blocks/nl.json`. Kun je het niet controleren, zeg dat dan.
- Deze repo is openbaar. Zet er niets in over echte spelers, hun school of familie.
- Geen datum in het spel. Het logo komt uit `middelen/logo.svg` en wordt niet nagetekend.

## Werkwijze

1. Kijk bij iets nieuws eerst op GitHub wat er al is en meld kort wat bruikbaar is.
2. Stel de kleinste versie voor en wacht op akkoord voordat je bouwt.
3. Bouw: `python bouw.py`
4. Test: `python tests/alles.py snel`, en zonder `snel` als je aan `06-nachtwacht.js` of `07-kleedkamer.js` zat. Breid de test uit voor wat je toevoegt.
5. Bekijk een schermfoto, ook op 390 pixels breed.
6. Vraag akkoord voordat je naar `main` pusht.
