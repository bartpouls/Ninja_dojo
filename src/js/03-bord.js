var fb=null,gevierd=false;

function beltSvg(c){return '<svg viewBox="0 0 32 14" aria-hidden="true"><g fill="#231a33"><path d="M0 1h32v7H0z"/><path d="M12 0h8v9h-8zM9 7h6v7H9zM17 7h6v7h-6z"/></g><g fill="'+c+'"><path d="M1 2h30v5H1z"/><path d="M10 8h4v5h-4zM18 8h4v5h-4z"/></g><path d="M12 1h8v7h-8z" fill="#231a33"/><path d="M13 2h6v5h-6z" fill="'+c+'"/>'+(c==="#15111d"?'<path d="M1 4h11v1H1zM20 4h11v1H20z" fill="#d9a62e"/>':'')+'</svg>'}
function belts(){
 if(isBand(st.open)&&!bandOpen(st.open))st.open=verder2();
 var hier=lijnVan(st.open);
 $("belts").innerHTML=LIJN.map(function(b){
  var i=b.een,m=M[i],o=bandOpen(i),kijk=!o&&b.twee.some(missieOpen),s=heb(i)?"verdiend":o?(st.klaar>4?"nieuw":"nu bezig"):kijk?"kijk vast":"op slot";
  return '<li><button type="button" class="belt'+(kijk?" kijk":"")+'" data-i="'+i+'"'+(o||kijk?"":" disabled")+' aria-current="'+(b===hier)+'">'+beltSvg(m.kleur)+m.band+(heb(i)?'<i aria-hidden="true">\u2713</i>':"")+'<small>'+s+'</small></button></li>'}).join("");
 var v=volgende();
 $("levels").innerHTML='<h3>'+M[hier.een].band+': '+hier.kan+'</h3><div class="levels">'+[[1,[hier.een]],[2,hier.twee]].map(function(q){return q[1].map(function(i){return tegel(i,q[0])}).join("")}).join("")+'</div>'+(v===null||v===st.open||gevierd&&(isBand(st.open)||st.open===8)?"":'<button type="button" class="btn klein" data-p="'+v+'">Verder: '+M[v].titel+'</button>');
 $("spiekknop").hidden=!(st.bk5||rond);groet();nachten();kast()}
var LOON={5:"verdiend: de {{plek}}{{dier1}}",6:"verdiend: de {{ronde}}{{dier2}}",7:"verdiend: de {{burcht}}{{dier3}}",8:"verdiend: je voortgang is veilig",9:"verdiend: je spiekbrief",16:"gehaald"};
function tegel(i,lv){var o=missieOpen(i);
 return '<button type="button" class="belt bonus'+(o?" vrij":"")+'" data-p="'+i+'"'+(o?"":" disabled")+' aria-current="'+(i===st.open)+'"><span>Level '+lv+'</span> <b>'+M[i].titel+'</b> '+(heb(i)?'<i aria-hidden="true">\u2713</i> ':"")+'<small>'+(heb(i)?LOON[i]||(isBand(i)?"verdiend":"gehaald: gouden {{streep}}"):o?M[i].kort||"begin hier":isBand(i)?"haal eerst de vorige {{band}}":"haal eerst level 1")+'</small></button>'}
var zk=null;
function speur(){var q=Z[st.z|0];if(!q)return '<div class="msg"><b>Spoor gevolgd! Nu met een echte vraag van jou.</b></div>';var ok=zk===q.g;
 return '<div class="msg"><p><b>'+((st.z|0)+1)+' van 4.</b> '+q.v+'</p><div class="keuze">'+q.o.map(function(o,j){return '<button type="button" data-z="'+j+'"'+(ok?" disabled":"")+' class="'+(zk===j?(ok?"goed":"fout"):"")+'">'+o[0]+'</button>'}).join("")+'</div>'+(zk===null?"":'<p role="status">'+(ok?"<b>Goed gespeurd!</b> "+q.w:q.o[zk][1]+" Probeer het nog eens.")+'</p>')+(ok?'<button type="button" class="btn alt" id="zv">Verder</button>':"")+'</div>'}
function spel(){
 if(!st.rij)st.rij=[0,1,2,3,4,5];
 if(fb!==null){var b=B[fb.i];return '<div class="msg"><p><b>'+(fb.goed?"Raak!":"Mis!")+' Dit bericht is '+(b.vals?"vals":"te vertrouwen")+'.</b> '+b.w+(fb.goed?"":" Je krijgt dit bericht straks nog een keer.")+'</p><button type="button" class="btn alt" id="verder">Verder</button></div>'}
 if(!st.rij.length)return '<div class="msg"><b>Alle zes ontmaskerd!</b></div>';
 var m=B[st.rij[0]];
 return '<div class="msg"><div class="from">Van: '+esc(m.van)+'</div><p>'+esc(m.t)+'</p><div class="foot"><button type="button" class="btn alt" data-k="0">Te vertrouwen</button><button type="button" class="btn" data-k="1">Vals</button><span>Nog '+st.rij.length+'</span></div></div>'}
/* Word of LibreOffice: st.w is "w", "l" of leeg (dan LibreOffice) */
function stapTekst(s){return typeof s==="string"?s:s[st.w==="w"?1:0]}
function kiezer(m){if(!m.stappen.some(Array.isArray))return "";
 return '<div class="kiezer" role="group" aria-label="Welk programma heb jij?"><b>Welk programma heb jij?</b><button type="button" data-w="w" aria-pressed="'+(st.w==="w")+'">Word</button><button type="button" data-w="l" aria-pressed="'+(st.w==="l")+'">LibreOffice</button>'+(st.w?"":'<span>Weet je het niet? Druk op de <kbd>Windows</kbd>-toets en typ <b>Word</b>. Staat het er niet? Typ dan <b>LibreOffice</b>.</span>')+'</div>'}
function card(){
 var i=st.open,m=M[i],v=vk(i),af=heb(i),h;
 if(gevierd){
  var n=st.naam?esc(st.naam):"{{Held}}",laatste=i===4;
  if(i===16)h='<h2 tabindex="-1" id="kop">'+n+', je bericht is aangekomen!</h2><p class="goal">Adres, bijlage, toon: jij kijkt het na voordat je verstuurt. Zo leer je iemand iets, ook als die ver weg is.</p>';else if(i>9&&!isBand(i))h=proefKlaar(n);else if(i===9)h='<h2 tabindex="-1" id="kop">'+n+', hier is je spiekbrief!</h2><p class="goal">Alle handige sneltoetsen op \u00e9\u00e9n blad. Druk hem af en leg hem naast je laptop. Echte {{helden}} spieken tot ze het niet meer nodig hebben.</p><button type="button" class="btn" data-f="spiek">Open mijn spiekbrief</button>';else if(i===8)h='<h2 tabindex="-1" id="kop">'+n+', de geheime {{rol}} is van jou!</h2><p class="goal">Je draagt hem nu op je rug. Heb je een nieuwe {{band}} verdiend? Bewaar dan weer een nieuwe {{rol}}. De knop staat altijd onderaan.</p><button type="button" class="btn" id="volg">Naar de volgende missie</button>';else if(i===7)h='<h2 tabindex="-1" id="kop">'+n+', de {{burcht}}{{dier3}} hoort nu bij jou!</h2><p class="goal">Hij vliegt mee in de {{spel}}. Glipt er een {{vijand}} langs je heen? Dan helpt hij je, \u00e9\u00e9n keer per {{ronde}}.</p>';else if(i===6)h='<h2 tabindex="-1" id="kop">'+n+', de {{ronde}}{{dier2}} waakt nu met je mee!</h2><p class="goal">Uilen zien alles wat niet klopt. Jij nu ook.</p>';else if(i===5)h='<h2 tabindex="-1" id="kop">'+n+', de {{plek}}{{dier1}} heeft je gekozen!</h2><p class="goal">Ze zag je poster en blijft voortaan bij je. Kijk maar eens goed, ook tijdens de {{spel}}.</p>';else
  h='<h2 tabindex="-1" id="kop">'+n+', je hebt de '+(laatste?"zwarte":{0:"witte",1:"gele",2:"oranje",3:"groene",14:"blauwe",15:"bruine"}[i])+' {{band}}!</h2><p class="goal">'+(laatste?(volgende()===null?"Alle zeven de missies zijn klaar. ":"")+"Vanaf nu ben jij de {{meester}}.":i===14?"Overschrijven, weggooien, terughalen: jij kunt het. Ook een AI die je laptop bedient kan iets weggooien of overschrijven. Jij weet nu hoe je dat controleert en herstelt.":"Laat iemand zien wat je gemaakt of geleerd hebt.")+'</p>'+(volgende()===null?"":'<button type="button" class="btn" id="volg">Naar de volgende missie</button>');
  if(isBand(i)&&i!==4)h+='<p class="goal">Even iets anders? Bewaak de {{plek}} met je toetsenbord.</p><button type="button" class="btn alt" data-f="wacht">Naar de {{spel}}</button>';
  if(NIEUW[i])h+='<p class="goal" id="nieuw">Nieuw in de kleedkamer: <b>'+keusNaam(i)+'</b>.</p><button type="button" class="btn alt" data-f="kast">Kleed je {{held}} aan</button>';
 }else{
  h='<h2 tabindex="-1" id="kop">'+m.titel+'</h2><p class="goal">'+m.doel+'</p>'+(i===5?vel():i===7?vest():i===9?kopie():proefVel(i))+kiezer(m)+'<ol class="steps">'+m.stappen.map(function(s,j){
   var auto=(m.spel||i===6||i===7||i===9||i===11||i===12||i===15)&&j===0;
   return '<li><label><input type="checkbox" data-j="'+j+'"'+(v[j]||af?" checked":"")+(auto||af?" disabled":"")+'><span>'+stapTekst(s)+'</span></label>'+(auto&&!af?(i>6?"":i===6?speur():spel()):"")+'</li>'}).join("")+'</ol>';
  h+='<div class="foot">'+(af?(i===5?"<b>De {{dier1}} is al van jou.</b>":i===6?"<b>De {{dier2}} is al van jou.</b>":i===7?"<b>De {{dier3}} is al van jou.</b>":i===8?"<b>De {{rol}} is al van jou.</b>":i===9?"<b>De spiekbrief is al van jou.</b>":i>9&&!isBand(i)?"<b>Deze missie heb je gehaald.</b>":"<b>Deze {{band}} heb je al.</b>"):'<button type="button" class="btn" id="klaar"'+(tel(i)<m.stappen.length?" disabled":"")+'>'+(i===5?"Poster klaar!":i===6?"Spoor gevonden!":i===7?"{{Burcht}} veilig!":i===8?"{{Rol}} veilig!":i===9?"Geef mij die spiekbrief!":i>9&&!isBand(i)?"Missie afronden":"{{Band}} verdienen")+'</button><span>'+(tel(i)<m.stappen.length?"Vink eerst alle stappen af.":"Alles raak!")+'</span>')+'</div>';
 }
 $("card").innerHTML=h;if(i===5&&!gevierd)velStart();if(i===7&&!gevierd)vPan();if(i===9&&!gevierd)kPan();if(i>9&&!gevierd)pPan()}
function tel(i){return heb(i)?M[i].stappen.length:M[i].stappen.filter(function(_,j){return vk(i)[j]}).length}
function alles(focus,stil){belts();card();if(!stil)save();if(focus){var e=$(focus);if(e)e.focus({preventScroll:true})}}

function ga(i){st.open=i;gevierd=false;fb=null;zk=null;vlieg=[];alles("kop")}
$("belts").addEventListener("click",function(e){var b=e.target.closest("button");if(!b||b.disabled)return;var i=+b.dataset.i;ga(bandOpen(i)?i:lijnVan(i).twee.filter(missieOpen)[0])});
$("levels").addEventListener("click",function(e){var b=e.target.closest("button");if(b&&!b.disabled)ga(+b.dataset.p)});
$("card").addEventListener("change",function(e){var j=e.target.dataset.j;if(j===undefined)return;vk(st.open)[j]=e.target.checked;if(e.target.checked)gooi();belts();save();
 var n=tel(st.open)<M[st.open].stappen.length,k=$("klaar");k.disabled=n;k.nextSibling.textContent=n?"Vink eerst alle stappen af.":"Alles raak!"});
$("card").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
 if(b.dataset.k!==undefined){var i=st.rij.shift(),goed=B[i].vals===(b.dataset.k==="1");if(!goed)st.rij.push(i);if(!st.rij.length)st.v[2][0]=true;fb={i:i,goed:goed};if(goed)gooi();alles("verder")}
 else if(b.dataset.w){st.w=b.dataset.w;alles();document.querySelector('[data-w="'+st.w+'"]').focus({preventScroll:true})}
 else if(b.id==="verder"){fb=null;alles();var q=document.querySelector("[data-k]");if(q)q.focus({preventScroll:true})}
 else if(b.dataset.z!==undefined){zk=+b.dataset.z;alles(zk===Z[st.z|0].g?"zv":null);if(zk!==Z[st.z|0].g){var zb=document.querySelector('[data-z="'+zk+'"]');if(zb)zb.focus({preventScroll:true})}else gooi()}
 else if(b.id==="zv"){st.z=(st.z|0)+1;zk=null;if(st.z>=Z.length)vk(6)[0]=true;alles();var zq=document.querySelector("[data-z]");if(zq)zq.focus({preventScroll:true})}
 else if(b.dataset.f==="rol"){e.preventDefault();$("bewaar").click()}
 else if(/^(c(plus|min|les)|o(woord|zin)|pverder|bit\d|lijm\d)$/.test(b.dataset.f||"")){try{A=A||new (window.AudioContext||window.webkitAudioContext)()}catch(x){}pKnop(b.dataset.f)}
 else if(b.dataset.f==="spiek")spiek(true);
 else if(b.dataset.f==="kopnieuw")kPan(true);
 else if(b.dataset.f==="kast"){tab("kast");$("kleed").focus({preventScroll:true});scrollTo(0,0)}
 else if(b.dataset.f==="wacht"){tab("twacht");document.querySelector(".tabs [data-t=twacht]").focus({preventScroll:true});scrollTo(0,0)}
 else if(b.dataset.f==="kweer"){st.k=0;save();kPan(true)}
 else if(b.dataset.f==="kverder"){st.k=(st.k|0)+1;if(st.k>=KO.length&&!heb(9)){vk(9)[0]=true;alles()}else save();kPan(true)}
 else if(b.dataset.f==="terug"){e.preventDefault();$("lbestand").click()}
 else if(b.dataset.f){try{A=A||new (window.AudioContext||window.webkitAudioContext)()}catch(x){}vKnop(b.dataset.f)}
 else if(b.dataset.vel)velKnop(b.dataset.vel);
 else if(b.id==="klaar"){if(st.open===5)st.bk=true;else if(st.open===6)st.bk2=true;else if(st.open===7)st.bk3=true;else if(st.open===8)st.bk4=true;else if(st.open===9)st.bk5=true;else if(st.open>9)mp(st.open).ok=true;else st.klaar=Math.max(st.klaar,st.open+1);gevierd=true;sprong=60;alles("kop");scrollTo(0,0)}
 else if(b.id==="volg"){st.open=st.open===0&&!st.bk4?8:verder2();gevierd=false;vlieg=[];alles("kop");scrollTo(0,0)}});
$("spiekknop").addEventListener("click",function(){spiek(true)});$("spdicht").addEventListener("click",function(){spiek(false)});$("spprint").addEventListener("click",function(){print()});
$("spiekbrief").addEventListener("keydown",function(e){if(e.key==="Escape")spiek(false);else if(e.key==="Tab"){e.preventDefault();($("spprint")===document.activeElement?$("spdicht"):$("spprint")).focus()}});
/* tabs: er is steeds een deel in beeld */
function tab(t2){["tmissies","twacht","kast"].forEach(function(i){$(i).hidden=i!==t2;document.querySelector('.tabs [data-t="'+i+'"]').setAttribute("aria-current",i===t2)});kast();spiegel()}
document.querySelector(".tabs").addEventListener("click",function(e){var b=e.target.closest("[data-t]");if(b)tab(b.dataset.t)});
$("dicht").addEventListener("click",function(){tab("tmissies");document.querySelector(".tabs button").focus()});
$("hulpknop").addEventListener("click",function(){$("hulp").showModal()});
$("hulpdicht").addEventListener("click",function(){$("hulp").close()});
function groet(){$("groet").textContent="Hoi "+(st.naam||"{{held}}")+"!"}
/* een {{band}} op slot geeft antwoord: het vakje eromheen vangt de klik */
$("belts").addEventListener("click",function(e){var l=e.target.closest("li"),b=l&&l.querySelector("button");if(!b||!b.disabled)return;var n=BAND.indexOf(+b.dataset.i);melding("Nog op slot! Verdien eerst de {{band}} ervoor: "+M[BAND[n-1]].band.toLowerCase()+".")});
$("rijen").addEventListener("click",function(e){var b=e.target.closest("button");if(!b||b.disabled)return;var a=avNet(st.a);var rw=b.dataset.a[0],nr=+b.dataset.a.slice(1);a[rw]=rw==="x"?a.x^1<<nr:nr;st.a=a;save();kast();document.querySelector('[data-a="'+b.dataset.a+'"]').focus({preventScroll:true});spiegel()});
$("gooi").addEventListener("click",function(){var a={};KEUS.forEach(function(q){var l=q[2].map(function(o,i){return i}).filter(function(i){return mag2(q[2][i])});a[q[0]]=q[0]==="x"?l.reduce(function(s,i){return s+(Math.random()<.5?1<<i:0)},0):l[Math.floor(Math.random()*l.length)]});st.a=a;save();kast();spiegel()});
