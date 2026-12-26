/* oefenvel */
var vs=0,lijn=[],nu=null,vol=false;
function vel(){return '<div class="vel"><canvas id="vel" width="800" height="800" role="img" aria-label="Oefenvel: trek de stippellijn over met je muis"></canvas><div><h3 id="vt"></h3><p id="vu"></p><p class="tip">Trek de rode stippellijn over met je muis. Foutje? Wis het. In Krita doe je dat met <kbd>Ctrl</kbd> + <kbd>Z</kbd>.</p><p class="nb"><b>Let op:</b> in jouw Krita kan een knop anders heten of ergens anders zitten. Zoek iets wat erop lijkt en probeer het uit. Dat hoort erbij.</p><div class="foot"><button type="button" class="btn alt" data-vel="terug">Terug</button><button type="button" class="btn alt" data-vel="wis">Wis</button><button type="button" class="btn" data-vel="verder">Verder</button></div></div></div>'}
function velKnop(k){if(k==="wis"){lijn=[];vol=false}else{vs=k==="terug"?Math.max(0,vs-1):vs>=7?0:vs+1;lijn=[];vol=false}velTeken()}
function vorm(x,n,vul){function el(a,b,c2,d,f){x.beginPath();x.ellipse(a,b,c2,d,0,0,7);if(f){x.fillStyle=f;x.fill()}x.stroke()}function re(a,b,w,h,f){x.beginPath();x.rect(a,b,w,h);if(f){x.fillStyle=f;x.fill()}x.stroke()}
 if(n===0)el(200,140,108,108,vul&&"#4456a6");
 if(n===1)el(200,145,84,36,vul&&"#eab488");
 if(n===3){el(166,147,13,13,vul&&"#15111d");el(234,147,13,13,vul&&"#15111d");if(vul){x.fillStyle="#fff";[170,238].forEach(function(q){x.beginPath();x.arc(q,142,4,0,7);x.fill()})}}
 if(n===4){[[136,112,186,130],[264,112,214,130]].forEach(function(q){x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.stroke()})}
 if(n===5){el(166,366,32,14,vul&&"#2c3a7a");el(234,366,32,14,vul&&"#2c3a7a");re(140,249,120,112,vul&&"#4456a6");re(140,296,120,22,vul&&"#d9a62e")}
 if(n===6){var lw=x.lineWidth;[[303,112,340,60,358,122,388,84],[303,124,340,108,350,168,384,150]].forEach(function(q){x.beginPath();x.moveTo(q[0],q[1]);x.bezierCurveTo(q[2],q[3],q[4],q[5],q[6],q[7]);if(vul){x.lineWidth=11;x.stroke();x.strokeStyle="#d9a62e";x.lineWidth=5;x.stroke();x.strokeStyle="#15111d";x.lineWidth=lw}else x.stroke()})}}
function velTeken(){var k=$("vel");if(!k)return;var x=k.getContext("2d"),i;x.setTransform(2,0,0,2,0,0);x.fillStyle="#fff";x.fillRect(0,0,400,400);x.lineCap=x.lineJoin="round";x.lineWidth=6;x.strokeStyle="#15111d";x.setLineDash([]);
 var kl2=vs>2||vol;if(vs>6)vorm(x,6,true);for(i=0;i<vs&&i<6;i++)vorm(x,i,i<2?kl2:true);
 if(vs<7&&vs!==2){x.setLineDash([2,10]);x.strokeStyle="#c4261c";x.lineWidth=4;vorm(x,vs,false);x.setLineDash([])}
 x.strokeStyle="#1d6b62";x.lineWidth=6;lijn.forEach(function(l){x.beginPath();x.moveTo(l[0][0],l[0][1]);l.forEach(function(p){x.lineTo(p[0],p[1])});x.stroke()});
 $("vt").textContent=vs<7?(vs+1)+" van 7: "+T7[vs][0]:"Daar staat hij!";$("vu").innerHTML=vs<7?T7[vs][1]:"Jij kunt nu een {{held}} tekenen met je muis. Op naar Krita!";
 var b=document.querySelectorAll("[data-vel]");b[0].disabled=!vs;b[1].disabled=vs>6;b[2].textContent=vs<7?"Verder":"Opnieuw"}
function velStart(){velTeken();var k=$("vel");function pt(e){var r3=k.getBoundingClientRect();return [(e.clientX-r3.left)*400/r3.width,(e.clientY-r3.top)*400/r3.height]}
 k.onpointerdown=function(e){if(vs>6)return;if(vs===2){vol=true;velTeken();return}e.preventDefault();k.setPointerCapture(e.pointerId);nu=pt(e);lijn.push([nu,nu]);velTeken()};
 k.onpointermove=function(e){if(!nu)return;var p=pt(e);nu=[nu[0]+(p[0]-nu[0])*.35,nu[1]+(p[1]-nu[1])*.35];lijn[lijn.length-1].push(nu);velTeken()};
 k.onpointerup=k.onpointercancel=function(e){if(nu&&e.type==="pointerup")lijn[lijn.length-1].push(pt(e));nu=null;velTeken()}}
