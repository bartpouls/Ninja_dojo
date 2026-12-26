/* voortgang meenemen */
$("bewaar").addEventListener("click",function(){if(st.klaar&&!heb(8)){vk(8)[0]=true;if(st.open===8&&!gevierd)alles()}save();var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(st)],{type:"application/json"}));a.download="{{held}}-voortgang.json";a.click();melding("Bewaard als {{held}}-voortgang in je map Downloads. Verhuis hem naar je map {{Plek}}.")});
$("laad").addEventListener("click",function(){$("lbestand").click()});
$("lbestand").addEventListener("change",function(){var f=this.files[0];this.value="";if(!f)return;f.text().then(function(t2){var o=null;try{o=netjes(JSON.parse(t2))}catch(e){}if(!o){melding("Dit is geen voortgang van de {{plek}}. Kies het bestand {{held}}-voortgang.");return}
 /* samenvoegen: laden kan nooit iets afpakken wat je al had */
 var nu2=st,rol=nu2.klaar&&!heb(8)&&o.klaar;o.klaar=Math.max(o.klaar,nu2.klaar);o.naam=o.naam||nu2.naam;o.a=o.a||nu2.a;o.w=nu2.w||o.w;o.m=mpSamen(o.m,nu2.m);o.v=o.v.map(function(q,i){return [0,1,2,3,4,5,6].map(function(j){return !!(q[j]||nu2.v[i][j])})});["bk","bk2","bk3","bk4","bk5"].forEach(function(q){o[q]=!!(o[q]||nu2[q])});["b","b2","b3","b4","b5"].forEach(function(q){var a2=nu2[q]||[];if(a2.filter(Boolean).length>o[q].filter(Boolean).length)o[q]=a2});o.z=Math.max(o.z,nu2.z|0);o.k=Math.max(o.k,nu2.k|0);if(nu2.g){if(o.g)o.g.won=Math.max(o.g.won,nu2.g.won);else o.g=nu2.g}if(nu2.v[2][0]||(nu2.rij&&!nu2.rij.length))o.rij=[];
 var bij8=nu2.open===8||(o.b4[0]&&!o.bk4);st=o;st.open=verder2();if(bij8&&!st.bk4){st.b4=[true,true,true,true,true,true];st.open=8}
 gevierd=false;fb=null;vlieg=[];$("naam").value=st.naam;alles();melding("Welkom terug"+(st.naam?", "+st.naam:"")+"! Alles staat er weer.")})});
function melding(s2){$("meld").textContent=s2}
$("naam").value=st.naam;
$("naam").addEventListener("input",function(){st.naam=this.value.trim();save();if(gevierd)card()});
var zeker=false;
$("reset").addEventListener("click",function(){if(!zeker){zeker=true;this.textContent="Zeker weten? Klik nog een keer, dan is alles weg.";return}
 zeker=false;this.textContent="Opnieuw beginnen";st={naam:"",klaar:0,open:0,v:[[],[],[],[],[]],rij:null};zk=null;LAMP={aan:[],goed:false,lijm:[]};pz="";vs=0;lijn=[];vol=false;gevierd=false;fb=null;vlieg=[];$("naam").value="";alles()});
$("reset").addEventListener("blur",function(){zeker=false;this.textContent="Opnieuw beginnen"});

