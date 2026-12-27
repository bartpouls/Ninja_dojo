(function(){
"use strict";
function BB(b){return '<span class="blok '+b[0]+'">'+b[1]+'</span>'+(b[2]?'<span class="bek '+b[0]+'">'+b[2].map(BB).join("")+'</span><span class="blok '+b[0]+' dicht"></span>':"")}
function BL(){return '<span class="stapels">'+[].map.call(arguments,function(g){return '<span class="stapel">'+g.map(BB).join("")+'</span>'}).join("")+'</span>'}
/* Een stap met twee teksten: [LibreOffice, Word]. De speler kiest zelf, zie kiezer() in 03-bord.js. */
var M=[
{band:"Wit",kleur:"#ffffff",titel:"{{titel_bewaren}}",doel:"Je maakt een map, bewaart er iets in en vindt het terug.",stappen:[
 "Klik met de <b>rechter</b>muisknop op een leeg stuk bureaublad. Kies <b>Nieuw</b> en dan <b>Map</b>.",
 "Typ als naam <b>{{Plek}}</b> en druk op <kbd>Enter</kbd>. Dit is jouw {{bergplek}}.",
 "Druk op de <kbd>Windows</kbd>-toets, typ <b>Paint</b> en druk op <kbd>Enter</kbd>. Teken een {{wapen}}.",
 "Houd <kbd>Ctrl</kbd> ingedrukt en druk op <kbd>S</kbd>. Kies links <b>Bureaublad</b>, open de map <b>{{Plek}}</b>, noem je tekening <b>{{prijs}}</b> en klik op <b>Opslaan</b>.",
 "Sluit alles af. Kun je je {{prijs}} terugvinden en openen?"]},
{band:"Geel",kleur:"#ffce3a",titel:"{{titel_maken}}",doel:"Je maakt een verslag met tekst en een tekening.",stappen:[
 "Teken in Paint je eigen {{held}}. Foutje? Met <kbd>Ctrl</kbd> + <kbd>Z</kbd> draai je het terug.",
 "Bewaar hem als <b>{{held}}</b> in je map {{Plek}}.",
 ["Open <b>LibreOffice Writer</b>. Typ drie zinnen: hoe je {{held}} heet, wat hij goed kan en waar hij bang voor is.",
  "Open <b>Word</b>. Kies een <b>leeg document</b> en typ drie zinnen: hoe je {{held}} heet, wat hij goed kan en waar hij bang voor is."],
 ["Klik bovenaan op <b>Invoegen</b> en dan <b>Afbeelding</b>. Er gaat een venster open, meestal bij je afbeeldingen. Klik links op <b>Bureaublad</b>, open je map <b>{{Plek}}</b> en kies je {{held}}.",
  "Klik bovenaan op <b>Invoegen</b> en dan <b>Afbeeldingen</b>. Kies <b>Dit apparaat</b>. Er gaat een venster open, meestal bij je afbeeldingen. Klik links op <b>Bureaublad</b>, open je map <b>{{Plek}}</b> en kies je {{held}}."],
 "Bewaar het verslag als <b>dossier</b> in je map {{Plek}}."]},
{band:"Oranje",kleur:"#f07a1c",titel:"{{titel_vertrouwen}}",doel:"Je herkent berichten die je willen foppen.",spel:true,stappen:[
 "Bekijk de zes berichten hieronder. Zijn ze te vertrouwen of vals?",
 "Vertel iemand aan welke drie dingen jij een vals bericht herkent."]},
{band:"Groen",kleur:"#3f9b4b",titel:"{{titel_programmeren}}",doel:"Je programmeert een figuur die een {{prijs}} kan pakken.",stappen:[
 "Ga naar <a href='https://scratch.mit.edu/projects/editor/' target='_blank' rel='noopener'>Scratch</a>. Je hebt geen account nodig. Is het in het Engels? Klik linksboven op de wereldbol.",
 "Kies rechtsonder een figuur die jij stoer vindt. Voeg daarna nog een figuur toe: een {{prijs}}. De kat mag je weggooien.",
 "Klik rechtsonder op je <b>eerste figuur</b>. Sleep deze blokken naar het midden en klik ze aan elkaar. De kleur helpt je zoeken."+BL([["g","wanneer <u>pijltje rechts</u> is ingedrukt"],["b","verander x met <u>10</u>"]],[["g","wanneer <u>pijltje links</u> is ingedrukt"],["b","verander x met <u>-10</u>"]]),
 "Geef dezelfde figuur een startplek aan de linkerkant."+BL([["g","wanneer op <i class='vlag'></i> wordt geklikt"],["b","ga naar x: <u>-150</u> y: <u>0</u>"]]),
 "Klik nu rechtsonder op de <b>{{prijs}}</b>. Die krijgt zijn eigen blokken en zijn eigen startplek, rechts."+BL([["g","wanneer op <i class='vlag'></i> wordt geklikt"],["b","ga naar x: <u>150</u> y: <u>0</u>"],["p","verschijn"],["o","wacht tot <em>raak ik <u>jouw figuur</u>?</em>"],["p","verdwijn"]])+"<span class='bij'>Het lichtblauwe blok past in het gat van <b>wacht tot</b>. Kies daarin je eerste figuur.</span>",
 "Klik op de groene vlag en pak de {{prijs}}! Zie je geen {{prijs}}? Kijk of de blokken bij de <b>{{prijs}}</b> staan en of beide startplekken kloppen.",
 "Klik op <b>Bestand</b> en dan <b>Opslaan op je computer</b>. Zet je game in je map {{Plek}} en maak een kopie op een usb-stick."]},
{band:"Zwart",kleur:"#15111d",titel:"{{titel_uitleggen}}",doel:"Je leert iemand anders wat jij nu kunt.",stappen:[
 "Kies de missie die jij het leukst vond.",
 "Zoek een leerling: je vader, moeder, oom, oma of een vriend.",
 "Leg de missie uit. Jouw leerling bedient de muis. Jij komt er niet aan!",
 "Bedenk zelf een nieuwe missie voor je leerling."]},
{band:"Bonus",kleur:"#d9a62e",titel:"{{titel_tekenen}}",kort:"teken een {{held}} met je muis",doel:"Je tekent met de muis een {{held}} en maakt er een poster van.",stappen:[
 "Teken de {{held}} eerst na op het oefenvel hierboven. Zeven kleine stappen, dan staat hij er.",
 "Open <b>Krita</b>. Kies <b>Bestand</b> en dan <b>Nieuw</b>. Maak hem 2000 pixels breed en 2000 pixels hoog.",
 "Zet Krita en dit vel naast elkaar: klik op Krita, houd <kbd>Windows</kbd> ingedrukt en druk op het <b>pijltje rechts</b>. Kies daarna dit venster voor links.",
 "Teken je {{held}} in Krita, met dezelfde zeven stappen. Verzin zelf iets erbij: een {{voorwerp}}, een litteken, een kat.",
 "Druk op <kbd>Ctrl</kbd> + <kbd>S</kbd> en bewaar hem als <b>poster{{held}}</b> in je map {{Plek}}. Hierin kun je later verder tekenen.",
 "Kies nu <b>Bestand</b> en dan <b>Exporteren</b>. Kies <b>PNG</b> en weer je map {{Plek}}. Dit is het plaatje dat andere programma's kunnen openen.",
 ["Open <b>LibreOffice Impress</b>. Zet je PNG op een lege dia met <b>Invoegen</b> en dan <b>Afbeelding</b>. Hij staat in je map {{Plek}}. Maak er een grote titel en \u00e9\u00e9n korte zin bij.",
  "Open <b>PowerPoint</b> en kies een <b>lege presentatie</b>. Zet je PNG op de dia met <b>Invoegen</b>, <b>Afbeeldingen</b> en <b>Dit apparaat</b>. Hij staat in je map {{Plek}}. Maak er een grote titel en \u00e9\u00e9n korte zin bij."],
 "Bewaar hem als <b>poster</b> in je map {{Plek}}. Loop drie grote stappen achteruit. Kun je alles nog lezen?"]},
{band:"Bonus",kleur:"#d9a62e",titel:"{{titel_zoeken}}",kort:"vind iets dat echt klopt",doel:"Je vindt een antwoord op internet en controleert of het klopt.",stappen:[
 "Volg eerst het spoor hieronder. Vier vragen.",
 "Bedenk iets wat je altijd al wilde weten. Typ drie of vier zoekwoorden bovenin je browser en druk op <kbd>Enter</kbd>.",
 "Bekijk eerst de hele lijst voordat je klikt. Sla advertenties over. Van wie is de website?",
 "Zoek hetzelfde antwoord op <b>twee</b> websites. Zeggen ze hetzelfde? Zo niet, zoek er een derde bij.",
 ["Schrijf je antwoord op in <b>LibreOffice Writer</b>, met de namen van de websites eronder. Bewaar het als <b>spoor</b> in je map {{Plek}}.",
  "Schrijf je antwoord op in <b>Word</b>, met de namen van de websites eronder. Bewaar het als <b>spoor</b> in je map {{Plek}}."]]},
{band:"Bonus",kleur:"#d9a62e",titel:"{{titel_beschermen}}",kort:"bescherm je accounts",doel:"Je verdedigt je accounts. Eerst in het spel, daarna in het echt.",stappen:[
 "Sla de drie aanvallen hierboven af en leg de eed af.",
 "Nu in het echt. Schrijf op papier voor welke drie accounts jij een sleutel hebt. Bijvoorbeeld je mail, je game en school. Schrijf er <b>geen</b> wachtwoorden bij.",
 "Je mail is de belangrijkste {{toren}}: daarmee kun je andere wachtwoorden opnieuw instellen. Bedenk er samen met je vader of moeder een eigen wachtzin voor van minstens vier woorden. Bewaar hem op een veilige plek thuis.",
 "Zet samen <b>tweestapsverificatie</b> aan voor je mail.",
 "Haal de {{brug}} op als je wegloopt: houd <kbd>Windows</kbd> ingedrukt en druk op <kbd>L</kbd>. Je laptop zit meteen op slot.",
 "Laat iemand thuis de belegering spelen. Hoeveel aanvallen slaat die in \u00e9\u00e9n keer af? Leg uit wat er misging."]},
{band:"Start",kleur:"#d9a62e",titel:"{{titel_verhuizen}}",kort:"bewaar je voortgang",doel:"Je bewaart je voortgang in je eigen map, zodat je altijd verder kunt.",stappen:[
 'Klik op <button type="button" class="btn alt klein" data-f="rol">Voortgang bewaren</button> Je browser zet nu een bestand op je laptop: <b>{{held}}-voortgang</b>.',
 "Houd <kbd>Windows</kbd> ingedrukt en druk op <kbd>E</kbd>. Klik links op <b>Downloads</b>. Zie je {{held}}-voortgang? Staan er meer, neem dan de nieuwste.",
 "Klik het bestand \u00e9\u00e9n keer aan en knip het met <kbd>Ctrl</kbd> + <kbd>X</kbd>. Ga naar je <b>Bureaublad</b>, open je map <b>{{Plek}}</b> en plak het met <kbd>Ctrl</kbd> + <kbd>V</kbd>.",
 "Zoek nu het bestand van dit spel: <b>{{held}}-{{plek}}</b>. Kijk op je bureaublad of in Downloads. Verhuis het op dezelfde manier naar je map {{Plek}}. Staat het er al? Mooi, dan ben je klaar.",
 "Sluit dit venster helemaal. Open je map {{Plek}} en dubbelklik op <b>{{held}}-{{plek}}</b>. Je bent terug!",
 'Klik op <button type="button" class="btn alt klein" data-f="terug">Voortgang laden</button> Kies in je map {{Plek}} het bestand <b>{{held}}-voortgang</b>. Lukt dat, dan gaan alle vinkjes vanzelf aan.']},
{band:"Bonus",kleur:"#d9a62e",titel:"{{titel_sneltoetsen}}",kort:"leer handige sneltoetsen",doel:"Je leert de sneltoetsen die je elke dag gebruikt.",stappen:[
 "Doe de zes oefeningen hierboven.",
 "Nu met een echt bestand. Open je map {{Plek}}, klik \u00e9\u00e9n keer op je tekening <b>{{prijs}}</b> en druk op <kbd>Ctrl</kbd> + <kbd>C</kbd> en daarna op <kbd>Ctrl</kbd> + <kbd>V</kbd>. Je hebt nu een reservekopie.",
 "Spring tussen je vensters: houd <kbd>Alt</kbd> vast en tik op <kbd>Tab</kbd>. Laat los bij het venster dat je wilt.",
 "Open je tekening <b>{{prijs}}</b> in Paint, teken er iets bij en druk op <kbd>Ctrl</kbd> + <kbd>S</kbd>. Hij bewaart meteen, zonder iets te vragen. Doe dit elke keer als je iets af hebt wat je niet kwijt wilt.",
 "Druk op <kbd>Windows</kbd> + <kbd>L</kbd>. Je laptop zit op slot. Open hem weer met je pincode. Doe dit altijd als je wegloopt."]},
/* --- meesterproeven (10 en hoger), zie 10-meesterproeven.js --- */
{band:"Proef",kleur:"#d9a62e",titel:"{{titel_verbeteren}}",kort:"maak je game beter",doel:"Je geeft je game punten, tijd en een echt einde.",stappen:[
 "Open <a href='https://scratch.mit.edu/projects/editor/' target='_blank' rel='noopener'>Scratch</a>. Klik op <b>Bestand</b> en kies de regel om te laden vanaf je computer. Zoek je game in je map {{Plek}}.",
 "Klik op je <b>figuur</b>. Hij kan al naar links en rechts. Laat hem nu ook omhoog en omlaag lopen."+BL([["g","wanneer <u>pijltje omhoog</u> is ingedrukt"],["b","verander y met <u>10</u>"]],[["g","wanneer <u>pijltje omlaag</u> is ingedrukt"],["b","verander y met <u>-10</u>"]]),
 "Maak een teller. Klik links op <b>Variabelen</b> en dan op <b>Maak een variabele</b>. Noem hem <b>punten</b>.",
 "Klik op de <b>{{prijs}}</b> en haal de oude blokken weg. Bouw dit. De blokken in het midden passen in de bek van <b>herhaal</b>."+BL([["g","wanneer op <i class='vlag'></i> wordt geklikt"],["r","maak <u>punten</u> <u>0</u>"],["p","verschijn"],["o","herhaal",[["b","ga naar <u>willekeurige positie</u>"],["o","wacht tot <em>raak ik <u>jouw figuur</u>?</em>"],["r","verander <u>punten</u> met <u>1</u>"]]]]),
 "Een game heeft een einde nodig. Klik op je <b>figuur</b> en maak het stapeltje onder de vlag langer."+BL([["g","wanneer op <i class='vlag'></i> wordt geklikt"],["b","ga naar x: <u>-150</u> y: <u>0</u>"],["o","wacht <u>30</u> sec."],["p","zeg <u>Tijd!</u> <u>2</u> sec."],["o","stop <u>alle</u>"]]),
 "Speel je game drie keer. Wat is te makkelijk of te saai? Verander <b>\u00e9\u00e9n</b> ding en speel opnieuw.",
 "Typ bovenin de naam <b>{{spelbestand}}</b>. Klik op <b>Bestand</b>, <b>Opslaan op je computer</b> en zet hem in je map {{Plek}}. Laat iemand jouw score verbreken."]},
{band:"Proef",kleur:"#d9a62e",titel:"{{titel_versleutelen}}",kort:"kraak en maak geheimschrift",doel:"Je leest, kraakt en maakt een geheim bericht.",stappen:[
 "Doe de drie opdrachten met het codewiel hierboven.",
 ["Maak een geheim bericht voor iemand thuis. Plak het in <b>LibreOffice Writer</b> en druk het af, of schrijf het over op papier.",
  "Maak een geheim bericht voor iemand thuis. Plak het in <b>Word</b> en druk het af, of schrijf het over op papier."],
 "Geef de sleutel apart, dus niet op hetzelfde papier. Waarom is dat slim?",
 "Laat de ander het bericht ontcijferen met het wiel. Lukt het zonder jouw hulp?",
 "Open een website en kijk naar het slotje bij het adres. Dat betekent dat jullie berichten onderweg in geheimschrift gaan. Let op: ook een valse website kan een slotje hebben."]},
{band:"Proef",kleur:"#d9a62e",titel:"{{titel_ai}}",kort:"ontdek hoe AI praat",doel:"Je ontdekt waarom AI soms onzin vertelt.",stappen:[
 "Doe de drie opdrachten met het {{waarzegger}} hierboven.",
 "Een AI-chatbot werkt in de kern ook zo: hij kiest steeds een stukje tekst dat goed past. Alleen heeft hij veel meer gelezen. Leg aan iemand uit waarom hij dan toch onzin kan vertellen.",
 "Vraag samen met een volwassene, op hun account, iets aan een chatbot waar <b>jij</b> veel van weet. Controleer het antwoord. Klopt alles? Wat mist er?",
 "Schrijf drie dingen op die je nooit aan een chatbot vertelt. Denk aan je adres, wachtwoorden en geheimen van anderen.",
 "Bespreek thuis wanneer AI mag helpen met schoolwerk en wanneer je het zelf doet. Vraag ook wat je school ervan vindt."]},
{band:"Proef",kleur:"#d9a62e",titel:"{{titel_rekenen}}",kort:"laat je laptop rekenen",doel:"Je maakt een lijst die zelf rekent en een grafiek tekent.",stappen:[
 ["Open <b>LibreOffice Calc</b>. Typ in vak A1 <b>{{Schat}}</b> en in vak B1 <b>{{Munten}}</b>.",
  "Open <b>Excel</b> en kies een <b>lege werkmap</b>. Typ in vak A1 <b>{{Schat}}</b> en in vak B1 <b>{{Munten}}</b>."],
 "Verzin vijf {{schatten}}. Zet ze onder elkaar in A2 tot en met A6. Typ in kolom B hoeveel {{munten}} ze waard zijn.",
 ["Klik op vak B7, typ <b>=SOM(B2:B6)</b> en druk op <kbd>Enter</kbd>. Calc telt alles voor je op. Zie je een fout? Probeer dan SUM in plaats van SOM.",
  "Klik op vak B7, typ <b>=SOM(B2:B6)</b> en druk op <kbd>Enter</kbd>. Excel telt alles voor je op. Zie je een fout? Probeer dan SUM in plaats van SOM."],
 "Verander \u00e9\u00e9n getal en kijk naar B7. Daarom gebruik je een formule en typ je het antwoord niet zelf.",
 ["Sleep met je muis van A1 naar B6. Klik op <b>Invoegen</b>, dan <b>Diagram</b> en dan <b>Voltooien</b>. Welke {{schat}} is het hoogst?",
  "Sleep met je muis van A1 naar B6. Klik op <b>Invoegen</b>, dan <b>Aanbevolen grafieken</b> en dan <b>OK</b>. Staat dat er niet? Druk op <kbd>Alt</kbd> + <kbd>F1</kbd>. Welke {{schat}} is het hoogst?"],
 "Bewaar hem als <b>{{schatbestand}}</b> in je map {{Plek}}.",
 "Maak nu een lijst die je echt kunt gebruiken. Sparen voor iets? Scores van een game? Jij kiest."]},
/* --- banden 5 en 6 van de reeks, zie BAND in 02-voortgang.js --- */
{band:"Blauw",kleur:"#3f86d6",titel:"{{titel_herstellen}}",doel:"Je past oud werk aan zonder het kwijt te raken, en haalt terug wat weg lijkt.",stappen:[
 ["Je {{held}} heeft iets nieuws geleerd. Open in je map {{Plek}} je verslag <b>dossier</b>. Klik op <b>Bestand</b> en dan <b>Opslaan als</b>, en noem het <b>dossier2</b>. Het oude dossier blijft zo veilig.",
  "Je {{held}} heeft iets nieuws geleerd. Open in je map {{Plek}} je verslag <b>dossier</b>. Klik op <b>Bestand</b> en dan <b>Opslaan als</b> of <b>Een kopie opslaan</b>, en noem het <b>dossier2</b>. Kijk of bovenaan nu dossier2 staat. Het oude dossier blijft zo veilig."],
 "Schrijf \u00e9\u00e9n nieuwe zin over je {{held}} en haal er \u00e9\u00e9n weg. Druk op <kbd>Ctrl</kbd> + <kbd>S</kbd>. Je hebt dossier2 nu <b>overschreven</b>: de vorige versie is vervangen.",
 "Open <b>dossier</b> en <b>dossier2</b> allebei. Wat is er anders? Sluit ze daarna weer.",
 "Nu de truc. Klik in je map {{Plek}} \u00e9\u00e9n keer op <b>dossier2</b> en druk op <kbd>Delete</kbd>. Weg! Open de <b>Prullenbak</b> op je bureaublad, klik met de <b>rechter</b>muisknop op dossier2 en kies <b>Terugzetten</b>. Soms heet dat <b>Herstellen</b>.",
 "Kijk in je map {{Plek}} en open <b>dossier2</b>. Staat je nieuwe zin er nog? Doe de truc voor aan iemand thuis."]},
{band:"Bruin",kleur:"#8a5530",titel:"{{titel_bytes}}",doel:"Je ontdekt hoe je laptop en een AI tekst lezen, en hoe groot een bestand is.",stappen:[
 "Doe de drie opdrachten hierboven.",
 "Open <b>Kladblok</b>. Typ precies deze tien letters: <b>ABCDEFGHIJ</b>. Druk niet op Enter. Bewaar het als <b>tien</b> in je map {{Plek}}.",
 "Klik in je map {{Plek}} met de <b>rechter</b>muisknop op <b>tien</b> en kies <b>Eigenschappen</b>. Kijk bij <b>Grootte</b>, niet bij Grootte op schijf. Hoeveel bytes zijn het?",
 "Zet er in Kladblok een emoji achter met <kbd>Windows</kbd> + <kbd>.</kbd> (de punt) en druk op <kbd>Ctrl</kbd> + <kbd>S</kbd>. Kijk weer bij Eigenschappen. Hoeveel bytes kost een emoji?",
 "Bekijk zo ook je tekening <b>{{prijs}}</b> en je verslag <b>dossier</b>. Welke is het grootst? <b>kB</b> is ongeveer duizend bytes, <b>MB</b> een miljoen en <b>GB</b> een miljard.",
 "Druk op <kbd>Windows</kbd> + <kbd>E</kbd> en klik links op <b>Deze pc</b>. Hoeveel GB heb je nog vrij? Leg aan iemand uit wat het verschil is tussen een byte en een token."]},
/* --- level 2 van zwart: geen spelonderdeel en geen gouden streep, zie LOON in 03-bord.js --- */
{band:"Zwart",kleur:"#15111d",titel:"{{titel_versturen}}",kort:"stuur een bestand op",doel:"Je leert iemand op afstand iets, met een mail en een bestand erbij.",stappen:[
 "Kies iemand die je kent en vraag of je een mail mag sturen. Heb je zelf geen mail? Doe het dan samen met een volwassene, op hun account.",
 "Maak in je mail een nieuw bericht. Typ bij <b>Aan</b> het mailadres en kijk het letter voor letter na. E\u00e9n foute letter en je bericht komt niet aan, of bij een vreemde.",
 "Typ bij <b>Onderwerp</b> in een paar woorden waar het over gaat. Schrijf in het bericht een groet en leg in drie korte stappen uit hoe jij je {{prijs}} hebt getekend en bewaard. Zet eronder van wie het komt.",
 "Klik op de <b>paperclip</b>. Soms staat er <b>Bijvoegen</b> of <b>Toevoegen</b>. Kies in je map {{Plek}} je tekening <b>{{prijs}}</b>. Wacht tot je de naam van het bestand bij je bericht ziet staan. Zo\u2019n meegestuurd bestand heet een <b>bijlage</b>.",
 "Lees alles nog \u00e9\u00e9n keer rustig na. Klopt het adres? Zit de bijlage erbij? Klinkt het vriendelijk als je het hardop leest? Klik dan pas op <b>Verzenden</b>.",
 "Vraag of je bericht er is, of de bijlage opengaat en of je uitleg te volgen is. Ging er iets mis? Zoek je bericht op bij <b>Verzonden</b> of <b>Verzonden items</b>, kijk wat er fout ging en stuur een betere.",
 "Vertel iemand welke drie dingen jij controleert voordat je iets verstuurt. Dat komt straks op de middelbare school goed van pas."]}
];
/* staat het spel op een website, dan verhuis je geen bestand maar maak je een bladwijzer */
if(location.protocol==="https:"){M[8].stappen[3]="Maak een bladwijzer van dit spel: houd <kbd>Ctrl</kbd> vast, druk op <kbd>D</kbd> en dan op <kbd>Enter</kbd>.";M[8].stappen[4]="Sluit dit venster helemaal. Open je browser opnieuw en klik op je bladwijzer. Je bent terug!"}
var Z=[
{v:"Je wilt weten hoe hard een kat kan rennen. Wat typ je?",o:[["kat","Dan krijg je alles over katten. Voeg toe wat je precies wilt weten."],["hoe snel rent een kat",""],["ik moet voor school iets weten over een kat help","Te veel woorden die er niet toe doen. Houd alleen de belangrijke over."]],g:1,w:"Kort, en precies wat je wilt weten."},
{v:"Dit zijn de resultaten. Waar klik je als eerste op?",o:[["Advertentie: het snelste kattenspeelgoed, nu goedkoop!","Dit is reclame. Iemand betaalt om bovenaan te staan."],["10 katten die SNELLER zijn dan een auto! Nummer 4 is gek!","Dit wil vooral dat jij klikt. Hoofdletters en uitroeptekens zijn geen bewijs."],["Forum: mijn kat Snorrie is de snelste van het dorp","Leuk, maar dit is wat \u00e9\u00e9n persoon vindt."],["Dierenencyclopedie: de huiskat, lichaam en snelheid",""]],g:3,w:"Deze site gaat over jouw vraag en wil uitleggen, niet verkopen."},
{v:"De ene site zegt 48 kilometer per uur, de andere 300. Wat nu?",o:[["Ik kies het hoogste getal","Spannender is niet hetzelfde als waar."],["Ik zoek er een derde site bij",""],["Ik kies de site die er het mooist uitziet","Een mooie site kan ook onzin vertellen."]],g:1,w:"Zeggen meer goede bronnen hetzelfde, dan kun je het beter vertrouwen. En denk na: 300 is zo hard als een snelle trein."},
{v:"Je vindt een mooie foto van een kat. Mag die op je poster?",o:[["Ja, alles op internet is gratis","Nee. Een foto is van de maker, ook op internet."],["Alleen als de maker het goedvindt, en ik zet zijn naam erbij",""],["Ja, als ik hem een beetje verander","Dan is het nog steeds het werk van iemand anders."]],g:1,w:"Een eigen tekening mag altijd. Daarom is je eigen {{held}} zo handig!"}];
var T7=[
["Het hoofd","Kies in Krita links het <b>rondje</b>. Houd <kbd>Shift</kbd> ingedrukt en sleep van linksboven naar rechtsonder. Dan wordt het een echte cirkel."],
["De kijkspleet","Weer het rondje, nu zonder Shift. Sleep een platte ovaal midden in het hoofd."],
["Kleur","Kies een kleur en druk op <kbd>F</kbd> voor het emmertje. Klik in het hoofd. Kies daarna een huidskleur en klik in de kijkspleet. <b>Klik hier op het vel om het te proberen.</b>"],
["De ogen","Twee kleine cirkels, met Shift. Vul ze zwart. Druk op <kbd>B</kbd> voor je penseel en zet in elk oog een wit puntje."],
["Boze wenkbrauwen","Kies het <b>rechte lijntje</b>. Trek twee schuine strepen, van boven aan de buitenkant naar beneden bij de neus. Nu kijkt hij gevaarlijk."],
["Het lijf","Kies de <b>rechthoek</b> voor het lijf en voor de band om zijn middel. Twee platte ovalen zijn de voeten. Vul alles met het emmertje."],
["De slierten","Druk op <kbd>B</kbd>. Zoek bij de opties van het penseel naar <b>Vloeiend maken</b> en kies <b>Stabilisator</b>. Trek elke sliert langzaam, in \u00e9\u00e9n beweging. De lijn wordt vanzelf mooi."]];
var B=[
{van:"Pakketdienst Snel <info@pakje-snel-8841.xyz>",t:"Je pakket wacht! Betaal binnen 1 uur 1,95 euro, anders gaat het terug. KLIK HIER",vals:true,w:"Je moet haast maken, je moet betalen en het adres is raar. Verwacht je echt een pakket? Kijk dan zelf op de website van de winkel."},
{van:"Bibliotheek",t:"Het boek dat je leende moet vrijdag terug zijn. Je kunt het inleveren bij de balie.",vals:false,w:"Geen haast, geen link en niemand vraagt om geld of een wachtwoord. Twijfel je toch? Vraag het aan de balie."},
{van:"Venster op een website",t:"PAS OP! Je laptop heeft 5 virussen! Bel nu dit nummer!",vals:true,w:"Een website kan niet zien of jij een virus hebt. Dit is bangmakerij. Sluit het tabblad en bel niet."},
{van:"Chat in een game",t:"Wil je 10.000 gratis munten? Stuur me je wachtwoord, dan zet ik ze erop.",vals:true,w:"Je wachtwoord geef je nooit aan iemand in een chat. Gratis munten zijn het lokaas."},
{van:"Gymleraar, via de schoolapp",t:"Morgen gymmen we buiten. Neem je sportschoenen mee.",vals:false,w:"Het komt via de schoolapp, het past bij school en er wordt niets geheims gevraagd."},
{van:"Onbekend nummer",t:"Hoi, met mij, dit is mijn nieuwe nummer! Je krijgt zo een code. Stuur die snel door!",vals:true,w:"Zo'n code is een sleutel, vaak van jouw account. Stuur hem nooit door. Bel je vriend op het oude nummer."}
];
