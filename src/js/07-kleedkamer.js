/* ===== Kleedkamer: lagen over een basisfiguur ===== */
var PAK=[["blauw","#4456a6","#6c80d0"],["rood","#a5332d","#d4625a"],["groen","#2f7a48","#58aa70"],["paars","#6b3f94","#9a6cc4"],["grijs","#4a5060","#767e92"],["wit","#c9d2e4","#f2f6ff"],["goud","#c8921f","#ffd65c",function(){return st.klaar>=5},"zwarte {{band}}"],["schaduw","#3a3358","#6a5fa0",function(){return !!st.bk5},"{{titel_sneltoetsen}}"]];
var HUID=["#ffdcc0","#eab488","#c98a5a","#94603a","#5f3b25"];
var KEUS=[
 ["p","Pak",PAK.map(function(q){return [q[0],q[3],q[4]]})],
 ["h","Huid",[["1"],["2"],["3"],["4"],["5"]]],
 ["k","Hoofd",[["kap"],["strohoed"],["staart"],["hoorns",function(){return G().won>=3},"{{ronde}} 3"],["kattenoren",function(){return !!st.bk},"{{held}}poster"],["{{kroon}}",function(){return strepen()===PROEF.length},"4 {{strepen}}"]]],
 ["o","Ogen",[["gewoon"],["streng"],["vizier",function(){return !!st.bk2},"spoor zoeken"],["gloed",function(){return G().won>=5},"{{ronde}} 5"]]],
 ["r","Rug",[["niets"],["{{voorwerp}}"],["stok"],["cape",function(){return !!st.bk3},"de {{burcht}}"],["{{rol}}koker",function(){return !!st.bk4},"{{titel_verhuizen}}"]]],
 ["x","Extra (draag er zoveel je wilt)",[["{{wapens}}",function(){return proefOk(10)},"{{titel_verbeteren}}"],["geheime tekens",function(){return proefOk(11)},"{{titel_versleutelen}}"],["amulet",function(){return proefOk(12)},"{{titel_ai}}"],["gouden handschoenen",function(){return proefOk(13)},"{{titel_rekenen}}"]]]];
/* Rij x is een optelsom: 1 riem, 2 tekens, 4 amulet, 8 handschoenen. Bij de andere rijen kies je er een.
   NIEUW: wat je met een missie verdient, als [rij, keuze]. Dat staat op het scherm als de missie gehaald is. */
var NIEUW={5:["k",4],6:["o",2],7:["r",3],8:["r",4],9:["p",7],10:["x",0],11:["x",1],12:["x",2],13:["x",3]};
function proefOk(i){return !!(st.m&&st.m[i]&&st.m[i].ok)}
function keusNaam(i){var n=NIEUW[i],q=KEUS.filter(function(k){return k[0]===n[0]})[0];return (n[0]==="p"?"het pak ":"")+q[2][n[1]][0]}
function draagt(a,r,i){return r==="x"?!!((a.x|0)>>i&1):a[r]===i}
var AV0={p:0,h:1,k:0,o:0,r:0,x:0};
function av(){return st.a||AV0}
function huid(){return HUID[av().h]}
function mag2(o){return !o[1]||rond||o[1]()}
function avNet(a){var u={};KEUS.forEach(function(q){var v=a&&a[q[0]];u[q[0]]=v>=0&&v<(q[0]==="x"?16:q[2].length)&&v%1===0?v:AV0[q[0]]});return u}
function figuur(q,x,y,band,s,glans,a,knip){a=a||av();var tr=trap();if(tr){figuurFijn(q,x,y,band,s,glans,a,knip,tr);return}var P=PAK[a.p],K=P[1],k=P[2],O="#140f22",H=HUID[a.h],i,j,wap=Math.floor(Date.now()/280)%2;
 function z(cx,cy,f,w,h){q(x+cx*s,y+cy*s,s*(w||1),s*(h||1),glans||f)}
 if(a.r===3)for(j=0;j<9;j++){var br=3+Math.floor(j*.6)+(j>5?wap:0);z(5-br,10+j,a.p===1?"#2b2f55":"#a5232b",br+2);z(5-br,10+j,a.p===1?"#454b80":"#d4484f")}
 if(a.r===1||a.r===2)for(i=0;i<20;i++){var lx=-2+i,ly=19-Math.round(i*.62);if(a.r===2)z(lx,ly,i%5?"#8a5a34":"#5b3a24",1,2);else z(lx,ly,i<14?"#2a2030":i===14?"#e8b93a":i%2?"#d9d2e8":"#8c1f28",1,i===14?3:2)}
 if(a.k===2){[[3,1,2],[1,2,3],[0,3,3],[-1,4,2],[-1,5,2],[-2,6,2],[-2,7,2],[-1,8+wap,1]].forEach(function(p){z(p[0],p[1],"#5b3323",p[2]);z(p[0],p[1],"#83502f")})}
 if(a.k===4)[4,12].forEach(function(b){z(b+1,-2,O,2);z(b,-1,O,4);z(b+1,-1,K,2);z(b,0,O,4);z(b+1,0,"#ef9bb0",2);z(b,1,K,4)});
 for(j=0;j<N.length;j++)for(i=0;i<18;i++){var p=N[j][i];if(p===".")continue;var f=p==="B"?band:p==="K"?K:p==="k"?k:p==="S"?H:p==="W"?"#ffffff":O;
  if((p==="W"||p==="E")&&a.o!==2){if(j===6&&knip)f=H;else if(j===6&&a.o===1)f=O;else if(a.o===3)f=p==="W"?"#fff2a0":"#ff5a2a"}z(i,j,f)}
 if(a.o===2){z(6,6,O,9,2);z(7,6,"#3fd0e0",7);z(7,7,"#1f8a9e",7);z(8+Math.floor(Date.now()/420)%6,6,"#d9fbff")}
 if(a.k===3)[[4,1],[13,-1]].forEach(function(b){var d=b[1],m=b[0];z(m,0,"#f3e6cb",2);z(m-(d>0?1:-1)*(d>0?1:1)+(d>0?1:0),-1,"#f3e6cb",1);z(d>0?m-1:m+2,-1,"#f3e6cb");z(d>0?m-1:m+2,-2,"#d9b98a");z(m,1,"#c79a66",2)});
 if(!glans)for(i=0;i<strepen();i++)z(8+i,14,"#ffd65c",1,1),z(8+i,15,"#a87414",1,1);
 if(a.k===5){z(4,1,"#a87414",12);z(4,0,"#ffd65c",12);[4,7,11,14].forEach(function(b){z(b,-2,"#ffd65c",2,2)});z(9,-1,"#ffd65c",2);z(9,-3,"#e2574c",2);z(9,-2,"#ffd65c",2)}
 if(a.k===1){z(9,-4,"#8f6a2c",2);z(7,-3,"#d9ac55",6);z(5,-2,"#e8c06c",10);z(3,-1,"#d9ac55",14);z(1,0,"#e8c06c",18);z(-1,1,"#d9ac55",22);z(0,2,"#8f6a2c",20);for(i=0;i<5;i++)z(2+i*4,i%2,"#b98a3c")}}
function kast(){var e=$("kast");if(e.hidden)return;var a=av();
 $("rijen").innerHTML=KEUS.map(function(q){return '<fieldset><legend>'+q[1]+'</legend><div class="opt">'+q[2].map(function(o,i){var ok=mag2(o);return '<button type="button" data-a="'+q[0]+i+'" aria-pressed="'+draagt(a,q[0],i)+'"'+(ok?"":" disabled")+' aria-label="'+q[1]+" "+o[0]+(ok?"":", krijg je met "+o[2])+'"><canvas width="64" height="64"></canvas>'+(q[0]==="h"?"":'<small>'+(ok?o[0]:o[2])+'</small>')+'</button>'}).join("")+'</div></fieldset>'}).join("");
 var bd=bandKleur();
 $("rijen").querySelectorAll("button").forEach(function(b){var x=b.querySelector("canvas").getContext("2d"),c2={};for(var w in a)c2[w]=a[w];var rw=b.dataset.a[0],nr=+b.dataset.a.slice(1);c2[rw]=rw==="x"?(a.x|0)|1<<nr:nr;figuur(function(X,Y,W,H,f){x.fillStyle=f;x.fillRect(X,Y,W,H)},14,14,bd,2,b.disabled?"#b9ab92":"",c2)})}
function spiegel(){var k=$("spiegel");if(!k||$("kast").hidden)return;var x=k.getContext("2d"),bd=bandKleur(),n=Date.now();function q(X,Y,W,H,f){x.fillStyle=f;x.fillRect(X,Y,W,H)}
 q(0,0,200,220,"#8a3560");q(0,60,200,60,"#bd4a55");q(0,120,200,50,"#e36f48");for(var i=-46;i<=46;i+=4){var w=Math.floor(Math.sqrt(2116-i*i)/4)*4;q(104-w,90+i,w*2,4,"#ffdf9a")}q(0,184,200,36,"#2c1b38");q(0,184,200,4,"#7c4a44");
 if(st.bk4&&av().r!==4){q(24,120,44,18,"#f3e6cb");q(24,120,6,18,"#b3341f");q(62,120,6,18,"#b3341f")}
 figuur(q,46,64+(n%900<450||rustig?0:3),bd,6,"",null,n%3300<150)}
