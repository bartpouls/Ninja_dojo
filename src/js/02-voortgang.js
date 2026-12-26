var KEY="ninja-dojo",st={naam:"",klaar:0,open:0,v:[[],[],[],[],[]],rij:null};
var bezig=false,db=null;
function geldig(o){return o&&o.v&&o.v.length===5}
function laad(){try{var o=JSON.parse(localStorage.getItem(KEY));if(geldig(o)){st=o;return true}}catch(e){}return false}
var rond=location.hash==="#rondkijken",gevonden=rond||laad();if(rond)st={naam:"",klaar:5,open:0,v:[[],[],[],[],[]],rij:null,g:{won:5,fout:{},tempo:[1,1,1,1,1],stil:false}};
/* Tweede bewaarplek: bij een los geopend bestand is localStorage niet altijd betrouwbaar. */
function schrijfDb(){if(db)try{db.transaction("s","readwrite").objectStore("s").put(JSON.stringify(st),1)}catch(e){}}
function openDb(){if(rond)return;try{var q=indexedDB.open(KEY,1);
 q.onupgradeneeded=function(){q.result.createObjectStore("s")};
 q.onsuccess=function(){db=q.result;if(bezig){schrijfDb();return}
  var g=db.transaction("s").objectStore("s").get(1);
  g.onsuccess=function(){try{var o=JSON.parse(g.result||"null");if(!bezig&&geldig(o)&&(!gevonden||(o.n||0)>(st.n||0))){st=o;gevonden=true;$("naam").value=st.naam;alles(null,true)}}catch(e){}}}}catch(e){}}
function save(){if(rond)return;bezig=true;st.n=Date.now();try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}schrijfDb()}
function vk(i){return i>9?mp(i).v:i===5?(st.b=st.b||[]):i===6?(st.b2=st.b2||[]):i===7?(st.b3=st.b3||[]):i===8?(st.b4=st.b4||[]):i===9?(st.b5=st.b5||[]):st.v[i]}
/* De banden op volgorde. st.klaar telt alleen de eerste vijf missies (wit, geel, oranje, groen, zwart).
   Blauw (14) en bruin (15) kwamen er later bij en staan in st.m, zodat oude voortgang blijft kloppen. */
var BAND=LIJN.map(function(b){return b.een});
function isBand(i){return BAND.indexOf(i)>=0}
function bandOpen(i){return heb(i)||(i<4?i<=st.klaar:i===14?st.klaar>=4:i===15?heb(14)||st.klaar>=5:(heb(14)&&heb(15))||(st.v[4]||[]).some(Boolean))}
function volgende(){if(!heb(4)&&(st.v[4]||[]).some(Boolean))return 4;var l=BAND.filter(function(i){return !heb(i)});return l.length?l[0]:null}
function verder2(){var i=volgende();return i===null?4:i}
function bandKleur(){return st.klaar>4?M[4].kleur:heb(15)?M[15].kleur:heb(14)?M[14].kleur:st.klaar?M[st.klaar-1].kleur:"#9a8f86"}
function heb(i){return i>9?mp(i).ok:i===5?!!st.bk:i===6?!!st.bk2:i===7?!!st.bk3:i===8?!!st.bk4:i===9?!!st.bk5:i<st.klaar}
function netjes(o){if(!geldig(o))return null;var u={w:o.w==="w"||o.w==="l"?o.w:null,naam:String(o.naam||"").slice(0,16),klaar:Math.max(0,Math.min(5,o.klaar|0)),open:0,v:[0,1,2,3,4].map(function(i){return (Array.isArray(o.v[i])?o.v[i]:[]).map(Boolean)}),rij:Array.isArray(o.rij)?o.rij.filter(function(x){return x>=0&&x<6&&x%1===0}):null,b:(Array.isArray(o.b)?o.b:[]).map(Boolean),bk:!!o.bk,b2:(Array.isArray(o.b2)?o.b2:[]).map(Boolean),bk2:!!o.bk2,b3:(Array.isArray(o.b3)?o.b3:[]).map(Boolean),bk3:!!o.bk3,a:o.a?avNet(o.a):null,m:mpNet(o.m),b4:(Array.isArray(o.b4)?o.b4:[]).map(Boolean),bk4:!!o.bk4,b5:(Array.isArray(o.b5)?o.b5:[]).map(Boolean),bk5:!!o.bk5,k:Math.max(0,Math.min(6,o.k|0)),z:Math.max(0,Math.min(4,o.z|0))};
 u.open=Math.min(4,u.klaar);if(o.g){var f={};Object.keys(o.g.fout||{}).forEach(function(k){if(/^[a-z]$/.test(k))f[k]=Math.min(4,+o.g.fout[k]||0)});u.g={won:Math.max(0,Math.min(5,o.g.won|0)),fout:f,tempo:[0,1,2,3,4].map(function(i){return Math.max(.5,Math.min(2.6,+((o.g.tempo||[])[i])||1))}),stil:!!o.g.stil}}return u}
function $(i){return document.getElementById(i)}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
