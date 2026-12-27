/* ===== De basis: waar elke band voor staat =====
   een = missie van level 1, twee = missies van level 2 (nummers uit M), kan = wat de speler daarna kan.
   Dit is de inhoud. De sfeer staat in src/sfeer/. Dezelfde tabel staat in README.md; tests/leerlijn.py vergelijkt ze. */
var LIJN=[
{een:0,twee:[8],kan:"Ik bewaar mijn werk en vind het terug"},
{een:1,twee:[5],kan:"Ik maak iets voor een ander"},
{een:2,twee:[7,6],kan:"Ik zie wat te vertrouwen is en bescherm mijn accounts"},
{een:3,twee:[10,13],kan:"Ik geef de computer opdrachten en verbeter ze"},
{een:14,twee:[9],kan:"Ik pas werk aan en herstel fouten"},
{een:15,twee:[12,11],kan:"Ik leg uit hoe een laptop en een AI met tekst omgaan"},
{een:4,twee:[16],kan:"Ik leer het een ander"}];
/* vanaf hoeveel banden een missie van level 2 open is: nooit later dan zijn eigen band, soms eerder */
var VANAF={5:2,6:3,7:1,8:1,9:1,10:4,11:4,12:4,13:4,16:5};
function lijnVan(i){return LIJN.filter(function(b){return b.een===i||b.twee.indexOf(i)>=0})[0]}
function missieOpen(i){return isBand(i)?bandOpen(i):st.klaar>=VANAF[i]}
