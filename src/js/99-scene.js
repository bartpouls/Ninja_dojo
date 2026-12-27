/* pixelscene */
var c=$("scene").getContext("2d"),t=0,sprong=0,vlieg=[],worp=0,rustig=matchMedia("(prefers-reduced-motion: reduce)").matches;
var N=["......OOOOOOOO....",".....OKkkKKKKKO...","....OKkKKKKKKKKO..","BB..BBBBBBBBBBBB..",".BBBBBBBBBBBBBBB..","B...OSSSSSSSSSSO..","....OSSSWESSWESO..","....OSSSWESSWESO..","....OKKKKKKKKKKO..",".....OKKKKKKKKO...","......OKKKKKKO....",".....OKkKKKKKKO...","....OKKkKKKKKKKO..","....OKOKKKKKKOKO..","....OSOBBBBBBOSO..","......OBBBBBBO....","......OKKBBKKO....","......OKKOOKKO....",".....OKKKOOKKKO...",".....OOOOOOOOOO..."];
var kl={O:"#140f22",K:"#4456a6",k:"#6c80d0",S:"#eab488",W:"#ffffff",E:"#140f22"};
function r(x,y,w,h,f){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
function ninja(x,y,band){figuur(r,x,y,band,2,"",null,t%200<8)}
/* staal met een donkere rand, zodat je hem ziet op rood, op wit en in de lucht */
var STERREN=[[".....O.....","....OWO....","....OWO....","...OWWSO...",".OOWWWSSOO.","OWWWWOSSSSO",".OOWWSSSOO.","...OSSSO...","....OSO....","....OSO....",".....O....."],["OO.....OO","OWO...OWO",".OWO.OWO.","..OWWSO..","..OWOSO..","..OWSSO..",".OSO.OSO.","OSO...OSO","OO.....OO"]];
function ster(x,y,d){STERREN[d%2].forEach(function(rij,j){var h=rij.length>>1;for(var i=0;i<rij.length;i++)if(rij[i]!==".")r(x-h+i,y-h+j,1,1,{O:"#140f22",W:"#ffffff",S:"#a9b8d0"}[rij[i]])})}
/* de eerste in de roos, de volgende zeven eromheen: geen missie heeft meer dan acht stappen */
function plek(n){return [[389,64],[389,50],[395,77],[378,55],[403,67],[383,77],[400,55],[375,67]][n%8]}
var KAT=["K..K......KK","KKKK......K.","KEKE.....KK.","KKKKKKKKKK..",".KKKKKKKKK..",".KKKKKKKKK..",".K.K...K.K.."];
function kat(q,x,y){KAT.forEach(function(rij,j){for(var i=0;i<12;i++){var p=rij[i];if(p===".")continue;var dx=j<2&&i>8&&Math.floor(Date.now()/500)%2?1:0;q(x+(i+dx)*2,y+j*2,2,2,p==="E"?(Date.now()%3700<160?"#15111d":"#ffce3a"):"#15111d")}})}
var UIL=["K......K","KKKKKKKK","KEEKKEEK","KEKKKKEK","KKKYYKKK","KBBBBBBK","KBKBBKBK","KBBBBBBK",".KBBBBK.","..Y..Y.."];
function uil(q,x,y){var d=Date.now()%4300<170;UIL.forEach(function(rij,j){for(var i=0;i<8;i++){var p=rij[i];if(p!==".")q(x+i*2,y+j*2,2,2,p==="E"?(d?"#5b3a2a":"#ffce3a"):p==="Y"?"#f0913a":p==="B"?"#c99a6b":"#5b3a2a")}})}
function gooi(){if(rustig)return;worp=14;vlieg.push({x:232,y:66})}
function berg(b,h,f){for(var i=0;i<h;i+=2)r(b-i*2,90-h+i,i*4+2,2,f)}
function teken(){
 var i;["#3a2150","#5a2a5e","#8a3560","#bd4a55","#e36f48","#f49a4c"].forEach(function(f,k){r(0,k*16,480,16,f)});
 [[40,10],[92,22],[150,8],[262,14],[330,6],[440,20],[205,26]].forEach(function(s,k){if((t+k*37)%160>14)r(s[0],s[1],2,2,"#ffe9c2")});
 for(i=-17;i<=17;i++){var w=Math.floor(Math.sqrt(17*17-i*i));r(300-w,42+i,w*2,1,"#ffdf9a")}
 berg(90,46,"#6b2f5c");berg(190,34,"#6b2f5c");berg(420,52,"#6b2f5c");
 /* dojo */
 r(26,62,84,34,"#3b1f3f");r(32,68,72,28,"#f6d08a");for(i=0;i<5;i++)r(32+i*17,68,3,28,"#3b1f3f");r(32,80,72,2,"#3b1f3f");
 for(i=0;i<7;i++)r(34-i*4+8,48+i*2,68+i*8-16,2,"#231a33");r(12,58,6,4,"#231a33");r(118,58,6,4,"#231a33");r(48,42,40,6,"#231a33");
 r(0,96,480,24,"#2c1b38");r(0,96,480,3,"#7c4a44");for(i=0;i<480;i+=40)r(i+(i%80?12:0),106,20,2,"#40294d");
 /* doel */
 r(385,80,7,18,"#5b3226");for(i=-23;i<=23;i++){[[23,"#231a33"],[21,"#f3e6cb"],[15,"#b3341f"],[8,"#f3e6cb"],[3,"#b3341f"]].forEach(function(q){if(Math.abs(i)<=q[0]){var w=Math.floor(Math.sqrt(q[0]*q[0]-i*i));r(389-w,64+i,w*2+1,1,q[1])}})}
 var vast=gevierd?M[st.open].stappen.length:tel(st.open)-vlieg.length;for(i=0;i<vast;i++){var p=plek(i);ster(p[0],p[1],0)}
 vlieg.forEach(function(s){ster(s.x,s.y,Math.floor(t/3))});
 var hop=sprong>0?Math.abs(Math.sin(sprong/60*Math.PI*2))*14:0,adem=!hop&&t%80<40?1:0;
 var band=bandKleur();
 if(st.bk)kat(r,152,82);if(st.bk2)uil(r,246,76);if(st.bk3)draak(r,290+Math.sin(t/60)*8,60+Math.sin(t/35)*4);r(196,96,32,2,"#1d1128");if(st.bk4&&av().r!==4){r(192,78-hop,14,7,"#f3e6cb");r(192,78-hop,2,7,"#b3341f");r(204,78-hop,2,7,"#b3341f")}ninja(194+(worp>0?5:0),57-hop+(hop?0:adem-1),band)}
function lus(){if(spelOpen){requestAnimationFrame(lus);return}t++;if(sprong>0)sprong--;if(worp>0)worp--;vlieg.forEach(function(s){s.x+=7});vlieg=vlieg.filter(function(s){return s.x<384});if(t%2===0||vlieg.length)teken();requestAnimationFrame(lus)}
alles(null,true);oudKnop();
$("rond").hidden=!rond;addEventListener("hashchange",function(){location.reload()});
requestAnimationFrame(vLus);
openDb();
if(rustig){t=20;teken();setInterval(function(){sprong=0;teken()},300)}else lus();
})();
