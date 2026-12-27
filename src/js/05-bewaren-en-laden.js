/* voortgang meenemen */
$("bewaar").addEventListener("click",function(){if(st.klaar&&!heb(8)){vk(8)[0]=true;if(st.open===8&&!gevierd)alles()}save();var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(st)],{type:"application/json"}));a.download="{{held}}-voortgang.json";a.click();melding("Bewaard als {{held}}-voortgang in je map Downloads. Verhuis hem naar je map {{Plek}}.")});
function samen(o){
 /* samenvoegen: laden kan nooit iets afpakken wat je al had */
 var nu2=st,rol=nu2.klaar&&!heb(8)&&o.klaar;o.klaar=Math.max(o.klaar,nu2.klaar);o.naam=o.naam||nu2.naam;o.a=o.a||nu2.a;o.w=nu2.w||o.w;o.m=mpSamen(o.m,nu2.m);o.v=o.v.map(function(q,i){return [0,1,2,3,4,5,6].map(function(j){return !!(q[j]||nu2.v[i][j])})});["bk","bk2","bk3","bk4","bk5"].forEach(function(q){o[q]=!!(o[q]||nu2[q])});["b","b2","b3","b4","b5"].forEach(function(q){var a2=nu2[q]||[];if(a2.filter(Boolean).length>o[q].filter(Boolean).length)o[q]=a2});o.z=Math.max(o.z,nu2.z|0);o.k=Math.max(o.k,nu2.k|0);if(nu2.g){if(o.g)o.g.won=Math.max(o.g.won,nu2.g.won);else o.g=nu2.g}if(nu2.v[2][0]||(nu2.rij&&!nu2.rij.length))o.rij=[];
 var bij8=nu2.open===8||(o.b4[0]&&!o.bk4);st=o;st.open=verder2();if(bij8&&!st.bk4){st.b4=[true,true,true,true,true,true];st.open=8}
}
$("laad").addEventListener("click",function(){$("lbestand").click()});
$("lbestand").addEventListener("change",function(){var f=this.files[0];this.value="";if(!f)return;f.text().then(function(t2){var o=null;try{o=netjes(JSON.parse(t2))}catch(e){}if(!o){melding("Dit is geen voortgang van de {{plek}}. Kies het bestand {{held}}-voortgang.");return}
 samen(o);gevierd=false;fb=null;vlieg=[];$("naam").value=st.naam;alles();melding("Welkom terug"+(st.naam?", "+st.naam:"")+"! Alles staat er weer.")})});
var mt=0;function melding(s2){clearTimeout(mt);$("meld").textContent=s2;if(s2)mt=setTimeout(function(){$("meld").textContent=""},8000)}
$("naam").value=st.naam;
$("naam").addEventListener("input",function(){st.naam=this.value.trim();save();groet();if(gevierd)card()});
/* Opnieuw beginnen vraagt twee losse klikken, en de oude voortgang blijft klaarliggen.
   Een bijna lege voortgang overschrijft nooit een volle. */
var zeker=0,OUD=KEY+"-oud",oud2=null;
function telAlles(o){return M.reduce(function(s,_,i){return s+(i<5?(i<o.klaar?10:(o.v[i]||[]).filter(Boolean).length):0)},0)+["bk","bk2","bk3","bk4","bk5"].filter(function(k){return o[k]}).length*10+["b","b2","b3","b4","b5"].reduce(function(s,k){return s+(o[k]||[]).filter(Boolean).length},0)+INM.reduce(function(s,i){var q=o.m&&o.m[i];return s+(q?(q.ok?10:0)+(q.v||[]).filter(Boolean).length:0)},0)+(o.g?o.g.won*10:0)}
function oudLees(){try{oud2=netjes(JSON.parse(localStorage.getItem(OUD)))||oud2}catch(e){}return oud2}
function oudKnop(){$("terugzet").hidden=rond||!oudLees()}
$("reset").addEventListener("click",function(){var nu=Date.now();if(!zeker){zeker=nu;this.textContent="Zeker weten? Klik nog een keer.";return}if(nu-zeker<700)return;
 var o=oudLees(),n=telAlles(st);if(!rond&&n&&(!o||n>=telAlles(o))){oud2=netjes(JSON.parse(JSON.stringify(st)));try{localStorage.setItem(OUD,JSON.stringify(st))}catch(e){}}
 zeker=0;this.textContent="Opnieuw beginnen";st={naam:"",klaar:0,open:0,v:[[],[],[],[],[]],rij:null};zk=null;LAMP={aan:[],goed:false,lijm:[]};pz="";vs=0;lijn=[];vol=false;gevierd=false;fb=null;vlieg=[];$("naam").value="";alles();tab("tmissies");oudKnop();
 if(!$("terugzet").hidden)melding("Je begint opnieuw. Spijt? Klik onderaan op: Oude voortgang terugzetten.")});
$("terugzet").addEventListener("click",function(){var o=oudLees();if(!o)return;samen(o);oud2=null;try{localStorage.removeItem(OUD)}catch(e){}gevierd=false;fb=null;vlieg=[];$("naam").value=st.naam;alles();oudKnop();melding("Alles staat er weer.")});
$("reset").addEventListener("blur",function(){zeker=0;this.textContent="Opnieuw beginnen"});

