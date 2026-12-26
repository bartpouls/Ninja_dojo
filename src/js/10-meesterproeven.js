/* ===== Meesterproeven: open met de groene band =====
   Missie 10 en hoger. Voortgang staat in st.m[nummer] = {v:[vinkjes], ok:gehaald} */
var PROEF=[10,11,12,13],INM=PROEF.concat([14,15]); /* INM: alles wat in st.m staat, ook de blauwe en bruine band */
function mp(i){st.m=st.m||{};return st.m[i]=st.m[i]||{v:[],ok:false}}
function strepen(){return PROEF.filter(function(i){return st.m&&st.m[i]&&st.m[i].ok}).length}
function mpNet(m){var u={};INM.forEach(function(i){var q=m&&m[i];u[i]={v:q&&Array.isArray(q.v)?q.v.map(Boolean):[],ok:!!(q&&q.ok),s:Math.max(0,Math.min(3,q&&q.s|0))}});return u}
function mpSamen(a,b){a=mpNet(a);b=mpNet(b);INM.forEach(function(i){a[i].ok=a[i].ok||b[i].ok;a[i].s=Math.max(a[i].s,b[i].s);if(b[i].v.filter(Boolean).length>a[i].v.filter(Boolean).length)a[i].v=b[i].v});return a}
function proeven(){var x=st.klaar>=4;$("proeven").innerHTML=PROEF.map(function(i){return '<button type="button" class="belt bonus" data-p="'+i+'"'+(x?"":" disabled")+' aria-current="'+(st.open===i)+'"><b>'+M[i].titel+'</b><small>'+(heb(i)?"gehaald: gouden streep":x?M[i].kort:"open met de groene band")+'</small></button>'}).join("")}
$("proeven").addEventListener("click",function(e){var b=e.target.closest("button");if(!b||b.disabled)return;st.open=+b.dataset.p;gevierd=false;fb=null;vlieg=[];alles("kop")});
function proefKlaar(n){var s=strepen(),r2=PROEF.length-s;return '<h2 tabindex="-1" id="kop">'+n+', proef gehaald!</h2><p class="goal">Er staat een nieuwe gouden streep op je band. '+(r2?"Nog "+r2+" te gaan voor de kroon.":"Alle vier! De gouden kroon ligt klaar in de kleedkamer.")+'</p>'}
function proefVel(i){return i===11||i===12||i===15?'<div class="vest" id="proef"></div>':""}
function pPan(focus){var i=st.open,e=$("proef");if(!e)return;if(i===11)codePan(e);else if(i===15)bitPan(e);else orakelPan(e);if(focus){var b=e.querySelector("input,textarea:not([readonly]),button:not(:disabled)");if(b)b.focus({preventScroll:true})}}
function pVerder(){var q=mp(st.open);q.s=(q.s|0)+1;if(q.s>=3)q.v[0]=true;pz="";C.goed=false;O.zin=[];O.goed=false;LAMP.aan=[];LAMP.goed=false;LAMP.lijm=[];alles();pPan(true)}
var pz="";
function pBalk(s){return '<h3>'+(s+1)+' van 3: '+(st.open===11?["Lees het geheim","Kraak de code","Maak je eigen geheim"]:st.open===15?["Lampjes","Een letter is een byte","AI leest in tokens"]:["Laat hem raden","Betrap het orakel","Voer het orakel"])[s]+'</h3>'}
function raakP(t2){toon(900,.1,"square",.04,1400);gooi();pz="<b>Raak!</b> "+t2}

/* --- De geheime code: het codewiel --- */
var ABC="ABCDEFGHIJKLMNOPQRSTUVWXYZ",C={k:0,geheim:0,goed:false,pog:0,eigen:""},CZ="DE DRAAK BEWAAKT DE MAAN";
function schuif(t2,k){return t2.toUpperCase().split("").map(function(l){var i=ABC.indexOf(l);return i<0?l:ABC[(i+k+26)%26]}).join("")}
function wiel(){var k=$("wiel");if(!k)return;var x=k.getContext("2d"),i,h;x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,300,300);x.textAlign="center";x.textBaseline="middle";
 function schijf(r2,f){x.beginPath();x.arc(150,150,r2,0,7);x.fillStyle=f;x.fill();x.lineWidth=3;x.strokeStyle="#231a33";x.stroke()}
 schijf(146,"#fffaf0");schijf(112,"#ffd98a");schijf(78,"#b3341f");
 for(i=0;i<26;i++){h=i/26*2*Math.PI-Math.PI/2;x.fillStyle="#231a33";x.font="700 15px Verdana,sans-serif";x.fillText(ABC[i],150+Math.cos(h)*129,150+Math.sin(h)*129);x.fillStyle="#8c2614";x.fillText(ABC[(i+C.k)%26],150+Math.cos(h)*95,150+Math.sin(h)*95)}
 x.fillStyle="#fff";x.font="13px Verdana,sans-serif";x.fillText("sleutel",150,132);x.font="34px Pixel,sans-serif";x.fillText(C.k,152,164)}
function codePan(e){var s=mp(11).s|0,h;
 if(s>2){e.innerHTML='<h3>Jij bent een codekraker</h3><p>Doe hieronder de rest van de proef. Het wiel blijft hier staan.</p><div class="code"><canvas id="wiel" width="600" height="600" role="img" aria-label="Codewiel"></canvas><div>'+draai()+eigen()+'</div></div>';eigenAan();wiel();return}
 if(s===1&&!C.geheim)C.geheim=5+Math.floor(Math.random()*16);
 h=s===0?'<p>Buiten staan de gewone letters, binnen de geheime. Zet de sleutel op <b>3</b>. Zoek elke geheime letter in de binnenste ring en lees de letter erbuiten.</p><p class="geheim">'+schuif("NINJA",3)+'</p><label>Wat staat er? <input id="cin" maxlength="8" autocomplete="off" spellcheck="false"></label>'
 :s===1?'<p>Nu weet je de sleutel niet. Draai tot je hier een echte zin leest:</p><p class="geheim" id="cuit">'+schuif(schuif(CZ,C.geheim),-C.k)+'</p><button type="button" class="btn" data-f="cles"'+(C.goed?" disabled":"")+'>Dit kan ik lezen!</button>'
 :eigen();
 e.innerHTML=pBalk(s)+'<div class="code"><canvas id="wiel" width="600" height="600" role="img" aria-label="Codewiel met sleutel '+C.k+'"></canvas><div>'+draai()+h+'<p id="pz" role="status">'+pz+'</p><button type="button" class="btn" data-f="pverder"'+(C.goed?"":" disabled")+'>Verder</button></div></div>';wiel();
 var i=$("cin");if(i)i.addEventListener("input",function(){if(!C.goed&&i.value.trim().toUpperCase()==="NINJA"){C.goed=true;raakP("Zo stuurde de Romeinse leider Caesar al geheime berichten.");codePan(e);$("cin").value="NINJA"}});eigenAan()}
function draai(){return '<div class="foot draai"><button type="button" class="btn alt" data-f="cmin" aria-label="Sleutel lager">Sleutel - 1</button><button type="button" class="btn alt" data-f="cplus" aria-label="Sleutel hoger">Sleutel + 1</button></div>'}
function eigen(){return '<p>Typ een bericht en kies een sleutel. Kopieer het geheim met <kbd>Ctrl</kbd> + <kbd>A</kbd> en <kbd>Ctrl</kbd> + <kbd>C</kbd>.</p><textarea id="cbron" rows="2" maxlength="120" spellcheck="false" aria-label="Jouw bericht" placeholder="Jouw bericht">'+esc(C.eigen)+'</textarea><textarea id="cdoel" rows="2" readonly aria-label="Geheim bericht">'+esc(schuif(C.eigen,C.k))+'</textarea>'}
function eigenAan(){var b=$("cbron");if(!b)return;b.addEventListener("input",function(){C.eigen=b.value;cBij()})}
function cBij(){wiel();var s=mp(11).s|0,u=$("cuit");if(u)u.textContent=schuif(schuif(CZ,C.geheim),-C.k);if($("cdoel")){$("cdoel").value=schuif(C.eigen,C.k);if(s===2&&!C.goed&&C.k&&C.eigen.replace(/[^a-z]/gi,"").length>7){C.goed=true;raakP("Zonder sleutel leest niemand dit zomaar.");$("pz").innerHTML=pz;document.querySelector('[data-f="pverder"]').disabled=false}}}

/* --- Het orakel: een heel klein taalmodel dat alleen telt welk woord na welk woord komt --- */
var BOEK=["de kat slaapt in de dojo","de kat eet een vis","de draak slaapt in de grot","de draak eet een taart","de uil ziet alles","de ninja traint in de dojo"],O={extra:[],zin:[],goed:false};
function tel2(na){var t2={},n=0;BOEK.concat(O.extra).forEach(function(z){var w=[""].concat(z.split(" "),["."]);for(var i=0;i<w.length-1;i++)if(w[i]===na){t2[w[i+1]]=(t2[w[i+1]]||0)+1;n++}});return Object.keys(t2).map(function(w){return [w,t2[w]/n]}).sort(function(a,b){return b[1]-a[1]})}
function oWoord(){var na=O.zin.length?O.zin[O.zin.length-1]:"",l=tel2(na),r2=Math.random(),i=0;if(O.zin.length>11){O.zin.push(".");return}while(i<l.length-1&&(r2-=l[i][1])>0)i++;O.zin.push(l[i][0])}
function balken(l){return '<div class="kansen">'+l.slice(0,6).map(function(q){return '<div><span>'+(q[0]==="."?"(einde)":esc(q[0]))+'</span><i style="width:'+Math.round(q[1]*100)+'%"></i><b>'+Math.round(q[1]*100)+'%</b></div>'}).join("")+'</div>'}
function orakelPan(e){var s=mp(12).s|0,af=O.zin[O.zin.length-1]===".",z=O.zin.filter(function(w){return w!=="."}).join(" "),l=s===2?tel2("de"):af?[]:tel2(O.zin.length?O.zin[O.zin.length-1]:""),h;
 var boek='<div class="boek"><b>Dit heeft het orakel gelezen:</b><ul>'+BOEK.concat(O.extra).map(function(q,i){return '<li'+(i>=BOEK.length?' class="nw"':"")+'>'+esc(q)+'</li>'}).join("")+'</ul></div>';
 if(s>2){e.innerHTML='<h3>Je hebt het orakel door</h3><p>Hij weet niets. Hij telt welk woord vaak na een ander woord komt. Doe hieronder de rest van de proef.</p>';return}
 h=s===0?'<p>Het orakel praat. Maar wat doet hij echt? Laat hem woord voor woord een zin maken en kijk naar de balken.</p>':s===1?'<p>Laat hem zinnen maken tot hij iets zegt wat <b>in geen enkel boek</b> staat.</p>':'<p>Na het woord <b>de</b> zegt hij nu het vaakst kat, draak of dojo. Geef hem nieuwe zinnen, zodat <b>uil</b> bovenaan komt.</p>';
 if(s<2)h+='<p class="geheim klein2" aria-live="polite">'+(z?esc(z)+(af?".":" ..."):"...")+'</p>'+(af?"":balken(l))+'<div class="foot">'+(O.goed?"":s===0?(af?"":'<button type="button" class="btn alt" data-f="owoord">Volgende woord</button>'):'<button type="button" class="btn alt" data-f="ozin">Maak een zin</button>')+'</div>';
 else h+=balken(l)+(O.goed?"":'<form id="oform" class="foot"><input id="oin" maxlength="50" autocomplete="off" spellcheck="false" aria-label="Nieuwe zin" placeholder="de uil ..."><button class="btn alt">Geef hem dit te lezen</button></form>');
 e.innerHTML=pBalk(s)+'<div class="orakel"><div>'+h+'<p id="pz" role="status">'+pz+'</p><button type="button" class="btn" data-f="pverder"'+(O.goed?"":" disabled")+'>Verder</button></div>'+boek+'</div>';
 var f=$("oform");if(f)f.addEventListener("submit",function(v){v.preventDefault();var t2=$("oin").value.toLowerCase().replace(/[^a-z\u00e0-\u00ff ]/g," ").replace(/\s+/g," ").trim();if(t2.split(" ").length<2)pz="Geef hem een zin van minstens twee woorden.";else if(O.extra.length>11)pz="Zijn boekenkast is vol.";else{O.extra.push(t2);pz="Gelezen. Kijk wat er met de balken gebeurt.";var q=tel2("de");if(q[0][0]==="uil"&&(!q[1]||q[0][1]>q[1][1])){O.goed=true;raakP("Wat hij vaak leest, zegt hij vaak. Ook als het onzin is. Dus het maakt uit wat zo\u2019n systeem te lezen krijgt.")}}orakelPan(e);if($("oin"))$("oin").focus()})}
function pKnop(a){var e=$("proef");
 if(a==="cplus"||a==="cmin"){C.k=(C.k+(a==="cplus"?1:25))%26;C.pog++;cBij()}
 else if(a==="cles"){if(C.k===C.geheim){C.goed=true;raakP("De sleutel was "+C.geheim+". Er zijn maar 25 sleutels, dus dit slot is zwak. Daarom moet een echt wachtwoord veel meer mogelijkheden hebben.")}else pz="Lees nog eens goed. Staan er echte woorden?";codePan(e)}
 else if(a==="owoord"){oWoord();if(O.zin[O.zin.length-1]==="."){O.goed=true;raakP("Zag je dat? Hij denkt niet na over de dojo. Hij kiest steeds een woord dat vaak volgt.")}orakelPan(e);var b=e.querySelector('[data-f="owoord"]')||e.querySelector('[data-f="pverder"]');b.focus({preventScroll:true})}
 else if(a==="ozin"){O.zin=[];do oWoord();while(O.zin[O.zin.length-1]!==".");var z=O.zin.slice(0,-1).join(" ");if(BOEK.concat(O.extra).indexOf(z)>=0)pz="Deze zin staat letterlijk in zijn boeken. Probeer nog eens.";else{O.goed=true;raakP("Dit staat nergens! Toch zegt hij het alsof het waar is. Hij liegt niet: hij weet gewoon niet wat waar is.")}orakelPan(e);(e.querySelector('[data-f="ozin"]')||e.querySelector('[data-f="pverder"]')).focus({preventScroll:true})}
 else if(/^(bit|lijm)/.test(a))bitKnop(a,e);
 else if(a==="pverder")pVerder()}
