/* ===== De Nachtwacht ===== */
var NA=[
{naam:"{{ronde1}}",uitleg:"Leg je linker wijsvinger op de <b>F</b> en je rechter op de <b>J</b>. Voel je de streepjes? Kijk zo min mogelijk naar je handen. Typ de letter die de {{vijand}} draagt.",aantal:18,sec:11,
 lucht:["#10173a","#1b2452","#2c3570","#47498a","#6b5f9e"],maan:"#f4efcf",ver:"#262e66",mid:"#171c42",grond:"#0d1029",rand:"#4f62b5",weer:"vuur",lijf:"#0b0d1f",rim:"#8fb4ff",oog:"#ffe27a"},
{naam:"{{ronde2}}",uitleg:"Nu doen alle letters mee. Weet je een letter niet te vinden? Wacht even, dan licht de toets op.",aantal:24,sec:10,
 lucht:["#06231f","#0b3a33","#145247","#2a7360","#5b9b78"],maan:"#e7f7c9",ver:"#0f463c",mid:"#08302a",grond:"#041713",rand:"#4fa67e",weer:"blad",lijf:"#04140f",rim:"#9bf0b4",oog:"#ffb84d"},
{naam:"{{ronde3}}",uitleg:"De {{vijanden}} dragen hele woorden. Typ ze letter voor letter. Elke letter is een {{wapen}}.",aantal:14,sec:19,
 lucht:["#141a24","#222c3b","#344256","#4c5f74","#6d8092"],maan:"#cfdbe6",ver:"#2b3747",mid:"#1b2330",grond:"#0c1118",rand:"#7d98b3",weer:"regen",lijf:"#080b10",rim:"#b5d3f0",oog:"#7ff0ff"},
{naam:"{{ronde4}}",uitleg:"Geheime combinaties! Houd <b>Ctrl</b> ingedrukt en druk op de letter. <b>C</b> is kopi\u00ebren, <b>X</b> is knippen, <b>V</b> is plakken, <b>Z</b> is terugdraaien en <b>A</b> is alles kiezen.",aantal:16,sec:14,
 lucht:["#1a1740","#2f2a66","#54479a","#8770bd","#c3a3d4"],maan:"#fff6ff",ver:"#6a5ba6",mid:"#3a327a",grond:"#cfd8f0",rand:"#ffffff",weer:"sneeuw",lijf:"#120e30",rim:"#e8dcff",oog:"#ff8fb3"},
{naam:"De {{Bedrieger}}",uitleg:"Hij stuurt valse berichten naar de {{plek}}. Sla ze weg met alles wat je hebt geleerd. En kijk goed wie er achter dat {{masker}} zit.",aantal:11,sec:32,
 lucht:["#1d0510","#3d0a1a","#6e1424","#a8282c","#d9583a"],maan:"#ffb08a",ver:"#4a0f20",mid:"#2b0814",grond:"#140309",rand:"#e0663f",weer:"vonk",lijf:"#0e0206",rim:"#ff9a76",oog:"#ffe27a"}];
var WD="map muis {{prijs}} {{plek}} scherm toets {{held}} bestand venster opslaan kopie laptop zoeken pijl klik rechts tekst plaatje usb game vinger hoek wissen enter internet".split(" ");
var LOK=["gratis","snel","klik","prijs","betaal","winnaar"],SC=[["kopi\u00ebren","c"],["plakken","v"],["knippen","x"],["terugdraaien","z"],["alles kiezen","a"]],ZIN="mijn wachtwoord deel ik nooit";
var VI={};[["qaz","linker pink","#e2574c"],["wsx","linker ringvinger","#f0913a"],["edc","linker middelvinger","#e8c93c"],["rfvtgb","linker wijsvinger","#58b368"],["yhnujm","rechter wijsvinger","#3fa7b5"],["ik","rechter middelvinger","#5b7fe0"],["ol","rechter ringvinger","#9a6fe0"],["p","rechter pink","#d667b0"]].forEach(function(v){v[0].split("").forEach(function(l){VI[l]=v})});
var SCH=["....DDDDDD....","..DDDDDDDDDD..",".DDDDDDDDDDDD.",".DDDDDDDDDDDD.","DDEEDDDDEEDDDD","DDEEDDDDEEDDDD","DDDDDDDDDDDDDD","DDDDDDDDDDDDDD",".DDDDDDDDDDDD.","DDDDDDDDDDDDDD","DDDDDDDDDDDDDD","DD.DDD.DDD.DDD","D...DD..DD...D","....D....D...."];
var BRF=["RRRRRRRRRRRRRR","RWWWWWWWWWWWWR","RRWWWWWWWWWWRR","RWRWWWWWWWWRWR","RWWRWWWWWWRWWR","RWWWRWWWWRWWWR","RWWWWRRRRWWWWR","RWWWWWWWWWWWWR","RWWWWWWWWWWWWR","RRRRRRRRRRRRRR"];
var MSK=["RR..............RR","RRR............RRR",".RWW..........WWR.",".WWWWWWWWWWWWWWWW.",".WWWWWWWWWWWWWWWW.","WWWRRWWWWWWWWRRWWW","WWRRRRWWWWWWRRRRWW","WWWXXXWWWWWWXXXWWW","WWWXXWWWWWWWWXXWWW","WWWWWWWWXXWWWWWWWW",".WWWWWWWXXWWWWWWW.",".WWRWWWWWWWWWWRWW.","..WRRWWWWWWWWRRW..","...WRRRRRRRRRRW...","....WWWWWWWWWW....","......WWWWWW......"];
var TAN=["..BB......BB..",".BTTB....BTTB.",".BTTTBBBBTTTB.",".BTTTTTTTTTTB.","BTKKKTTTTKKKTB","BTKWKKTTKKWKTB","BTTKKTKKTKKTTB","BTTTTTKKTTTTTB",".BTTTTTTTTTTB.","..BBTTTTTTBB..",".BTTTLLLLTTTB.",".BTTLLLLLLTTB.","..BBB.BB.BBB.."];
var spelOpen=false,S=null,lo=document.createElement("canvas"),L=lo.getContext("2d"),hi=$("wereld").getContext("2d"),bg=null;
function G(){return st.g||(st.g={won:0,fout:{},tempo:[1,1,1,1,1],stil:false})}
function mag(i){return st.klaar>=i&&G().won>=i}
function nachten(){
 $("nachten").innerHTML=NA.map(function(n,i){var ok=mag(i),won=i<G().won;
  return '<li><button type="button" class="nacht" data-n="'+i+'"'+(ok?"":" disabled")+'><canvas width="24" height="24" aria-hidden="true"></canvas><b>'+(ok?n.naam:"{{Ronde}} "+(i+1))+'</b>'+(won?"bewaakt":ok?"speel":st.klaar<i?"open met de "+["","witte","gele","oranje","groene"][i]+" {{band}}":"eerst {{ronde}} "+i)+'</button></li>'}).join("");
 $("nachten").querySelectorAll("canvas").forEach(function(k,i){var x=k.getContext("2d"),q;for(q=-10;q<=10;q++){var w=Math.floor(Math.sqrt(100-q*q));x.fillStyle=mag(i)?NA[i].maan:"#4a5390";x.fillRect(12-w,12+q,w*2,1)}
  x.fillStyle="rgba(20,26,63,.22)";[[7,8,4,3],[14,6,3,2],[13,14,5,4],[6,16,3,2]].forEach(function(p){x.fillRect(p[0],p[1],p[2],p[3])});if(i<G().won){x.fillStyle="#b3341f";[[7,12],[8,13],[9,14],[10,15],[11,14],[12,13],[13,12],[14,11],[15,10],[16,9]].forEach(function(p){x.fillRect(p[0],p[1],2,3)})}})}
/* geluid: alles wordt ter plekke gemaakt */
var A=null,stap=0,straks=0,wijs=[];
function toon(f,d,ty,v,to,wacht){if(!A||G().stil)return;var o=A.createOscillator(),g=A.createGain(),s=A.currentTime+(wacht||0);o.type=ty;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(A.destination);o.start(s);o.stop(s+d)}
function hz(m){return 440*Math.pow(2,(m-69)/12)}
function componeer(n){var z=n*97+13,sc=[62,63,67,69,70,74,75,79],p=3;function rnd(){z=(z*1103515245+12345)%2147483648;return z/2147483648}wijs=[];for(var i=0;i<64;i++){p=Math.max(0,Math.min(7,p+Math.floor(rnd()*5)-2));wijs.push(rnd()<(i%4===0?.85:.42)?sc[p]:0)}for(i=32;i<48;i++)wijs[i]=wijs[i-32];stap=0;straks=0}
function muziek(){if(!A||!S||S.fase!=="spel"||S.pauze)return;if(straks<A.currentTime)straks=A.currentTime+.05;while(straks<A.currentTime+.15){var w=straks-A.currentTime,m=wijs[stap%64];if(m)toon(hz(m),.28,"square",.022,0,w);if(stap%8===0)toon(hz([38,38,34,33][Math.floor(stap/16)%4]),.6,"triangle",.09,0,w);if(stap%4===2)toon(1800,.03,"square",.006,900,w);stap++;straks+=S.n===4?.14:.185-S.n*.01}}
/* tekenen */
function px(x,y,w,h,f){L.fillStyle=f;L.fillRect(Math.round(x),Math.round(y),w,h)}
function plaat(R,k,s,flits){var e=document.createElement("canvas");e.width=R[0].length*s;e.height=R.length*s;var x=e.getContext("2d");R.forEach(function(rij,j){for(var i=0;i<rij.length;i++){var c=rij[i];if(c===".")continue;var rand=c==="D"&&(i===0||rij[i-1]==="."||!R[j-1]||R[j-1][i]===".");x.fillStyle=flits||(rand?k.rim:k[c]);x.fillRect(i*s,j*s,s,s)}});return e}
function pagode(x,y,n,b,f,licht){for(var i=0;i<n;i++){var w=b-i*8,h=14;for(var j=0;j<6;j++)px(x-w/2-6+j*2,y-h-j,w+12-j*4,1,f);px(x-w/2-8,y-h-2,3,2,f);px(x+w/2+5,y-h-2,3,2,f);px(x-w/2,y-h,w,h,f);if(licht)for(j=-1;j<2;j++)px(x+j*8-1,y-h+5,3,5,licht);y-=h+5}px(x-1,y-9,2,10,f)}
function decor(n,W,H,P){
 var b=document.createElement("canvas"),oud=L,i,j,g=H-24;b.width=W;b.height=H;L=b.getContext("2d");var bh=g/P.lucht.length;
 P.lucht.forEach(function(f,k){px(0,Math.floor(k*bh),W,Math.ceil(bh)+1,f);if(k)for(i=0;i<W;i+=2){px(i+(k%2),Math.floor(k*bh)-1,1,1,f);px(i+1-(k%2),Math.floor(k*bh)-3,i%4?1:0,1,f)}});
 for(i=0;i<90;i++)px(Math.abs(Math.sin(i*12.9898+n)*43758.5453)%1*W,Math.abs(Math.sin(i*78.233+n)*24634.6345)%1*g*.6,1,1,i%5?"rgba(255,255,255,.45)":"#fff");
 var mr=n===4?34:24,mx=Math.round(W*.6),my=Math.round(g*.36);[[mr+9,.08],[mr+5,.13],[mr+2,.2]].forEach(function(q){L.globalAlpha=q[1];for(i=-q[0];i<=q[0];i++){var w=Math.floor(Math.sqrt(q[0]*q[0]-i*i));px(mx-w,my+i,w*2,1,P.maan)}});L.globalAlpha=1;
 for(i=-mr;i<=mr;i++){var w=Math.floor(Math.sqrt(mr*mr-i*i));px(mx-w,my+i,w*2,1,P.maan)}
 L.globalAlpha=.13;[[-12,-9,9,6],[4,-14,6,4],[3,4,11,8],[-15,7,6,5],[-3,-1,4,3]].forEach(function(q){px(mx+q[0],my+q[1],q[2],q[3],"#201838")});L.globalAlpha=1;
 for(i=0;i<W;i++){var h=Math.abs(Math.sin(i*.013+n)*26+Math.sin(i*.041+n*2)*9)+16;px(i,g-Math.round(h/2)*2,1,h+2,P.ver)}
 if(n===1)for(i=0;i<W/13;i++){var bx=i*13+(i*7)%5,bw=2+i%3;px(bx,0,bw,g,i%2?P.mid:"#0c3f35");for(j=(i*11)%17;j<g;j+=17)px(bx-1,j,bw+2,1,P.grond);px(bx+bw,(i*29)%Math.floor(g*.7),7,1,P.mid);px(bx+bw+2,(i*29)%Math.floor(g*.7)+1,7,1,P.mid)}
 else{pagode(W*.33,g,3,46,P.mid,"#ffce6a");pagode(W*.86,g,n===2?2:4,40,P.mid,n===4?"#ff7a4a":"#ffce6a")}
 if(n===2||n===0){var tx=W*.5;px(tx-26,g-46,5,46,"#7a2a28");px(tx+22,g-46,5,46,"#7a2a28");px(tx-36,g-52,73,5,"#7a2a28");px(tx-40,g-54,81,2,"#4a1820");px(tx-28,g-40,57,3,"#7a2a28")}
 px(0,g,W,H-g,P.grond);px(0,g,W,2,P.rand);for(i=0;i<W;i+=9)px(i+(i*7)%6,g+5+(i*13)%14,3,1,P.rand);
 L=oud;return b}
function ninja2(x,y,band,s,glans){figuur(px,x,y,band,s,glans)}
function lamp(x,y,aan){px(x+4,y-4,1,4,"#15111d");px(x+1,y,7,1,"#15111d");px(x,y+1,9,9,aan?"#ff8a3a":"#3a3448");px(x+2,y+2,5,7,aan?"#ffd98a":"#4a4458");px(x+1,y+10,7,1,"#15111d");if(aan){L.globalAlpha=.10+.03*Math.sin(S.t/170+x);px(x-9,y-6,27,24,"#ffb04a");px(x-5,y-3,19,18,"#ffb04a");L.globalAlpha=1}}
function meet(){var k=$("wereld"),d=window.devicePixelRatio||1,w=Math.max(300,k.clientWidth*d),h=Math.max(150,k.clientHeight*d),s=Math.max(1,Math.floor(Math.min(h/150,w/330)));k.width=w;k.height=h;lo.width=Math.ceil(w/s);lo.height=Math.ceil(h/s);if(S){S.s=s;S.W=lo.width;S.H=lo.height;S.g=S.H-24;bg=decor(S.n,S.W,S.H,NA[S.n])}}
/* verloop */
function open(n){spelOpen=true;$("spel").hidden=false;document.body.style.overflow="hidden";try{A=A||new (window.AudioContext||window.webkitAudioContext)();A.resume()}catch(e){}
 var P=NA[n];S={n:n,t:0,fase:"intro",vij:[],deel:[],ster:[],weer:[],lamp:4,reeks:0,best:0,goed:0,mis:0,komt:0,weg:0,schud:0,flits:0,traag:0,worp:0,boos:0,zin:0,laatste:"",misT:{},praat:"",praatT:0,beeld:n===4?plaat(BRF,{R:"#b3341f",W:"#fff4e0"},2):plaat(SCH,{D:P.lijf,E:P.oog,rim:P.rim},2),wit:plaat(n===4?BRF:SCH,{},2,"#ffffff"),masker:plaat(MSK,{R:"#c4261c",W:"#fff4e6",X:"#1d0510"},3),mwit:plaat(MSK,{},3,"#ffffff"),tan:plaat(TAN,{B:"#3a241c",T:"#a8754a",K:"#2a1814",W:"#fff",L:"#efd2a4"},3)};
 meet();for(var i=0;i<({regen:190,sneeuw:120,vonk:80,blad:60}[P.weer]||40);i++)S.weer.push({x:Math.random()*S.W,y:Math.random()*S.H,v:.5+Math.random(),f:Math.random()*6});
 componeer(n);$("titel").textContent="{{Ronde}} "+(n+1)+": "+P.naam;toets(null);knop();stand();
 paneel('<h2 tabindex="-1">'+P.naam+'</h2><p>'+P.uitleg+'</p><p>Laat de vier {{lichtjes}} niet doven.</p><button type="button" class="btn" data-a="start">Start de wacht</button> <button type="button" class="btn alt" data-a="stop">Hoofdmenu</button>')}
function sluit(){spelOpen=false;S=null;$("spel").hidden=true;document.body.style.overflow="";alles(null);var b=document.querySelector('.nacht:not(:disabled)');if(b)b.focus({preventScroll:true})}
function paneel(h){$("paneel").hidden=!h;$("pin").innerHTML=h||"";if(h){var b=$("pin").querySelector("button");if(b)b.focus()}else $("wereld").focus()}
function knop(){$("geluid").textContent=G().stil?"Geluid aan":"Geluid uit"}
function stand(){if(!S)return;var n=S.goed+S.mis;$("stand").textContent=S.reeks>=5?"Reeks: "+S.reeks:""}
function pauze(){if(!S||S.fase!=="spel"&&!S.pauze)return;S.pauze=!S.pauze;paneel(S.pauze?'<h2>Pauze</h2><p>De {{vijanden}} wachten op je.</p><div class="foot"><button type="button" class="btn" data-a="door">Verder</button><button type="button" class="btn alt" data-a="stop">Hoofdmenu</button></div>':"")}
function kies(l){var F=G().fout,som=0,i;l.forEach(function(x){som+=1+Math.min(6,(F[x]||0)*2)});var r2=Math.random()*som;for(i=0;i<l.length;i++){r2-=1+Math.min(6,(F[l[i]]||0)*2);if(r2<=0)return l[i]}return l[0]}
function nieuw(){var n=S.n,bezet=S.vij.map(function(v){return v.sc||v.w[0]}),v={i:0,y:0,f:Math.random()*6,geb:S.t};
 function vrij(x){return bezet.indexOf(x)<0&&x!==S.laatste}
 if(n<2)v.w=kies((n?"qwertyuiopasdfghjklzxcvbnm":"fjdksla").split("").filter(vrij));
 else if(n===2||n===4&&S.komt<6){var lijst=n===4?[LOK[S.komt]]:WD.filter(function(w){return vrij(w[0])&&w!==S.lw});v.w=lijst[Math.floor(Math.random()*lijst.length)];S.lw=v.w}
 else{var sc=SC.filter(function(q){return vrij(q[1])});if(n===4||S.komt<5)sc=[SC[n===4?S.komt-6:S.komt]];else sc=[sc[Math.floor(Math.random()*sc.length)]];v.w=sc[0][0];v.sc=sc[0][1]}
 S.laatste=v.sc||v.w[0];v.x=n===4?S.W-92:S.W+4;v.y=S.g-32-(S.komt%3)*(n===4?16:13)-(n===4?6:0);S.komt++;S.vij.push(v)}
function doel(){if(S.slot&&S.vij.indexOf(S.slot)>=0)return S.slot;return S.vij.filter(function(v){return !v.dood}).sort(function(a,b){return a.x-b.x})[0]}
function verwacht(){if(S.fase!=="spel")return null;if(S.eind==="zin")return {k:ZIN[S.zin]};var d=doel();return d?{k:d.sc||d.w[d.i],ctrl:!!d.sc,d:d}:null}
function toets(v){var sl=v?(v.ctrl?"^":"")+v.k:"";if(S&&S.sl===sl)return;if(S)S.sl=sl;document.querySelectorAll("#bord .aan").forEach(function(e){e.classList.remove("aan")});if(!v){$("vinger").textContent="";return}
 var e=$("bord").querySelector('[data-t="'+v.k+'"]');if(e)e.classList.add("aan");if(v.ctrl)$("bord").querySelector('[data-t="ctrl"]').classList.add("aan");
 $("vinger").textContent=v.ctrl?"Houd Ctrl vast en druk op "+v.k.toUpperCase():v.k===" "?"Spatie: met je duim":v.k.toUpperCase()+": "+VI[v.k][1]}
function gooi2(x,y,klap){S.ster.push({x:92,y:S.g-30,dx:x,dy:y,klap:klap,goud:S.reeks>=10});S.worp=130;toon(900,.09,"sawtooth",.03,220)}
function spat(b,x,y,k,n){if(rustig)return;var d=b.getContext("2d").getImageData(0,0,b.width,b.height).data;for(var j=0;j<b.height;j+=2)for(var i=0;i<b.width;i+=2){var q=(j*b.width+i)*4;if(d[q+3]&&Math.random()<k)S.deel.push({x:x+i,y:y+j,vx:.02+Math.random()*.16*n,vy:-.13+Math.random()*.16,l:500+Math.random()*700,f:"rgb("+d[q]+","+d[q+1]+","+d[q+2]+")"})}}
function raak(){S.goed++;S.reeks++;S.best=Math.max(S.best,S.reeks);stand()}
function mis(k){S.mis++;S.reeks=0;S.schud=rustig?0:90;if(k&&k!==" "){S.misT[k]=(S.misT[k]||0)+1;G().fout[k]=Math.min(4,(G().fout[k]||0)+1)}toon(130,.16,"square",.04,90);stand()}
function wis(k){var F=G().fout;if(F[k]){F[k]-=.5;if(F[k]<=0)delete F[k]}}
function zeg(s){S.praat=s;S.praatT=3400}
function typ(k,ctrl){if(!S||S.fase!=="spel"||S.pauze)return;
 if(S.eind){if(S.eind!=="zin"||ctrl)return;if(k===ZIN[S.zin]){S.zin++;raak();gooi2(S.W-60+Math.random()*24-12,S.g-60+Math.random()*24-12,"baas");if(S.zin===ZIN.length)S.eind="klap",S.eT=0}else mis(ZIN[S.zin]);return}
 var lijst=S.vij.filter(function(v){return !v.dood}).sort(function(a,b){return a.x-b.x}),v=null;
 if(ctrl)v=lijst.filter(function(q){return q.sc===k})[0];
 else if(S.slot&&lijst.indexOf(S.slot)>=0){if(S.slot.w[S.slot.i]===k)v=S.slot}
 else v=lijst.filter(function(q){return !q.sc&&q.w[0]===k})[0];
 if(!v){if(!lijst.length)return;var d=doel();if(d.sc&&!ctrl&&k===d.sc){zegH("Bijna! Houd eerst Ctrl ingedrukt.");return}mis(d.sc||d.w[d.i]);return}
 raak();wis(k);if(v.sc)v.i=v.w.length;else{v.i++;S.slot=v}
 var af=v.i>=v.w.length;if(af){v.dood=true;S.slot=null;var W0=S.W-110;if(v.x>90+W0*.45)G().tempo[S.n]=Math.min(2.6,G().tempo[S.n]*1.035)}
 gooi2(v.x+14,v.y+14,af?v:null)}
function zegH(s){$("vinger").textContent=s;S.sl="?";S.hT=1500}
function klap(v){S.vij.splice(S.vij.indexOf(v),1);S.weg++;spat(S.beeld,v.x,v.y,.8,1);S.schud=rustig?0:120;toon(420,.18,"triangle",.12,70);toon(1200+Math.min(12,S.reeks)*70,.08,"square",.025);
 if(S.n===4){S.boos=220;if(S.weg===6)zeg("Grr! Dan maar geheime tekens!")}
 eindig()}
function eindig(){if(S.fase!=="spel"||S.komt<NA[S.n].aantal||S.vij.length)return;if(S.n===4){if(!S.eind){S.eind="zin";zeg("Nee! Niet aan mijn {{masker}} zitten!")}return}S.fase="uit";S.eT=0;S.traag=700;S.flits=rustig?0:180}
function doof(v){if(st.bk3&&!S.draak){S.draak=true;S.vuur=700;S.vij.splice(S.vij.indexOf(v),1);if(S.slot===v)S.slot=null;S.weg++;spat(S.beeld,v.x,v.y,.9,.6);S.schud=rustig?0:200;toon(160,.7,"sawtooth",.1,900);eindig();return}S.vij.splice(S.vij.indexOf(v),1);if(S.slot===v)S.slot=null;S.weg++;S.lamp--;S.reeks=0;S.schud=rustig?0:260;G().tempo[S.n]=Math.max(.5,G().tempo[S.n]*.8);toon(220,.5,"sawtooth",.07,50);stand();if(S.lamp<=0){S.fase="donker";S.eT=0;S.vij=[]}else eindig()}
function klaarN(won){var m=Object.keys(S.misT).sort(function(a,b){return S.misT[b]-S.misT[a]}).slice(0,4),n=S.n,p=Math.round(100*S.goed/Math.max(1,S.goed+S.mis));
 toets(null);S.fase="klaar";if(won)G().won=Math.max(G().won,n+1);save();
 var h='<h2 tabindex="-1">'+(won?(n===4?"De {{Bedrieger}} is ontmaskerd!":"De {{plek}} is veilig!"):"De {{lichtjes}} zijn uit")+'</h2>';
 h+=won?'<p><b>'+p+'% raak.</b> Langste reeks: '+S.best+'.'+(m.length?' Lastige toetsen: <b>'+m.join(", ").toUpperCase()+'</b>. Die komen de volgende keer vaker langs.':' Geen enkele misser!')+'</p>':'<p>De {{vijanden}} lopen de volgende keer langzamer. Kijk naar de gele toets en neem rustig de tijd.</p>';
 if(won&&n===4)h+='<p>Het was een {{ontmaskerde}} met een te groot {{masker}}. Als dank krijg je een zelfgemaakte achtergrond voor je bureaublad. Bewaar hem, zoek hem op in de map <b>Downloads</b>, klik er met rechts op en kies <b>Als bureaubladachtergrond instellen</b>.</p>';
 h+='<div class="foot">'+(won&&n===4?'<button type="button" class="btn" data-a="schat">Bewaar mijn achtergrond</button>':won&&mag(n+1)?'<button type="button" class="btn" data-a="volgende">Naar {{ronde}} '+(n+2)+'</button>':"")+'<button type="button" class="btn'+(won?" alt":"")+'" data-a="weer">Nog een keer</button><button type="button" class="btn alt" data-a="stop">Hoofdmenu</button></div>';
 if(won&&n<4&&!mag(n+1))h+='<p style="margin-top:14px">{{Ronde}} '+(n+2)+' gaat open met de '+["witte","gele","oranje","groene"][n]+' {{band}}.</p>';
 paneel(h);if(won)[62,67,69,74,79].forEach(function(q,i){toon(hz(q),.3,"square",.05,0,i*.11)})}
function schat(){var W=480,H=270,P={lucht:["#2a2f6b","#5a3f86","#a3527f","#e67a5c","#ffc06a"],maan:"#fff1c4",ver:"#6b3a6e",mid:"#3a2150",grond:"#1d1330",rand:"#ffb35a"},b=decor(4,W,H,P),k=document.createElement("canvas"),oud=L;k.width=1920;k.height=1080;L=b.getContext("2d");
 for(var i=0;i<14;i++)px(96-i*5,205+i*3,120+i*10,3,i%2?"#241636":"#2e1c44");px(26,246,260,24,"#1d1330");ninja2(110,206-N.length*6,bandKleur(),6);
 for(i=0;i<60;i++)px((i*83)%W,(i*47)%230,2+i%2,1+i%2,i%3?"#ffb7c5":"#ffd9e0");L=oud;var x=k.getContext("2d");x.imageSmoothingEnabled=false;x.drawImage(b,0,0,1920,1080);if(st.naam){x.font="32px Pixel";x.fillStyle="#ffce6a";x.textAlign="right";x.fillText(st.naam,1870,1050)}
 k.toBlob(function(f){var a=document.createElement("a");a.href=URL.createObjectURL(f);a.download="{{held}}-achtergrond.png";a.click()})}
function stapS(dt){var d=dt,P=NA[S.n],i;S.t+=d;if(S.traag>0){S.traag-=d;d*=.3}
 ["vuur","schud","flits","worp","boos","praatT","hT"].forEach(function(q){if(S[q]>0)S[q]-=dt});
 S.weer.forEach(function(p){var w=P.weer;if(w==="regen"){p.x-=.05*dt;p.y+=.32*p.v*dt}else if(w==="vonk"){p.x+=Math.sin(S.t/400+p.f)*.02*dt;p.y-=.03*p.v*dt}else if(w==="vuur"){p.x+=Math.sin(S.t/900+p.f)*.012*dt;p.y+=Math.cos(S.t/700+p.f*2)*.008*dt}else{p.x+=(Math.sin(S.t/800+p.f)*.02-.012)*dt;p.y+=.022*p.v*dt}p.x=(p.x+S.W)%S.W;p.y=(p.y+S.H)%S.H});
 S.deel=S.deel.filter(function(p){p.l-=d;p.vy+=.00022*d;p.x+=p.vx*d;p.y+=p.vy*d;return p.l>0});
 S.ster=S.ster.filter(function(p){var dx=p.dx-p.x,dy=p.dy-p.y,a=Math.sqrt(dx*dx+dy*dy),v=.75*dt;p.r=(p.r||0)+dt;if(a<=v){if(p.klap==="baas"){S.boos=160;toon(500,.1,"triangle",.09,120)}else if(p.klap)klap(p.klap);else toon(600,.06,"triangle",.07,300);return false}p.x+=dx/a*v;p.y+=dy/a*v;return true});
 if(!S)return;
 if(S.fase==="spel"){var T=G().tempo[S.n],v=(S.W-110)/(P.sec*1000)*T,leef=S.vij.length,lst=S.vij[leef-1],mx=S.n===4?1+(T>1.3):1+(T>.95)+(T>1.4)+(T>1.9);
  if(S.komt<P.aantal&&!(S.n===4&&S.komt===6&&leef)&&(leef===0||leef<mx&&lst.x<S.W*(T>1.4?.72:.6)))nieuw();
  S.vij.slice().forEach(function(q){if(!q.dood)q.x-=v*d;if(q.x<84&&!q.dood)doof(q)});
  if(S.fase==="spel"){var w=verwacht(),geb=w&&w.d?S.t-w.d.geb:9e9,wacht=S.n===0?0:S.n===1?1800:S.n===2?1500:S.komt<=5&&S.n===3?0:2600;if(w&&w.d&&w.d===S.slot)geb=S.t-(S.lt||0);if(!(S.hT>0))toets(w&&(geb>wacht)?w:null);$("spel").dataset.doel=w?(w.ctrl?"^":"")+w.k:""}
  if(S.eind==="klap"){S.eT+=dt;if(S.eT>450&&!S.onth){S.onth=true;S.flits=rustig?0:260;S.traag=600;spat(S.masker,S.W-88,S.g-86,.9,.8);S.schud=rustig?0:400;toon(80,.9,"sawtooth",.12,30);zeg("Ok\u00e9, ok\u00e9. Je hebt me door...")}if(S.eT>4200)klaarN(true)}
 }else if(S.fase==="uit"){S.eT+=dt;if(S.eT>1500)klaarN(true)}else if(S.fase==="donker"){S.eT+=dt;if(S.eT>1300)klaarN(false)}}
function beeld(){var P=NA[S.n],W=S.W,H=S.H,g=S.g,i;L.drawImage(bg,0,0);
 S.weer.forEach(function(p){var w=P.weer;if(w==="regen")px(p.x,p.y,1,6,"rgba(190,215,240,.55)");else if(w==="sneeuw")px(p.x,p.y,p.v>1?2:1,p.v>1?2:1,"#fff");else if(w==="blad")px(p.x,p.y,3,1,"#9bd67a");else if(w==="vonk")px(p.x,p.y,1,2,"#ffb04a");else if(p.y<g&&Math.sin(S.t/300+p.f)>0){L.globalAlpha=.25;px(p.x-1,p.y-1,3,3,"#ffe27a");L.globalAlpha=1;px(p.x,p.y,1,1,"#fff6b0")}});
 /* poort en lampen */
 px(4,g-78,4,78,"#3b1f3f");px(76,g-78,4,78,"#3b1f3f");px(0,g-82,86,4,"#5a2a3e");for(i=0;i<4;i++)lamp(12+i*17,g-72,i<S.lamp);if(st.bk)kat(px,50,g-96);if(st.bk2)uil(px,16,g-102);if(st.bk3){var dy=g-112+Math.sin(S.t/420)*5;draak(px,92,dy,true);if(S.vuur>0){for(i=0;i<26;i++)px(122+i*3+Math.random()*4,dy+6+i*2.6+Math.random()*(4+i/2),3+i/8,3,["#fff2b0","#ffce3a","#ff7a2a","#c4261c"][Math.min(3,Math.floor(i/7))])}}
 var band=bandKleur(),hop=S.fase==="uit"&&!rustig?Math.abs(Math.sin(S.eT/200))*10:0,ny=g-40-hop+(S.t%900<450?0:1),nx=40+(S.worp>0?5:0);
 px(42,g,34,2,"rgba(0,0,0,.45)");if(S.reeks>=10&&!rustig){for(i=0;i<7;i++){var a=S.t/90+i*1.7;px(nx+4+(i*5)%30,ny+34-((a*5)%40),2,3,i%2?"#ffce3a":"#ff7a2a")}}
 if(S.worp>70&&!rustig){L.globalAlpha=.3;ninja2(nx-7,ny,band,2,"#9fb4ff");L.globalAlpha=1}
 ninja2(nx,ny,band,2);if(S.worp>0)px(nx+30,ny+22,9,3,av().x&8?"#e0b040":trap()>5?"#2b2742":huid());
 if(S.n===4){var bx=W-88,by=g-86+Math.sin(S.t/420)*(S.eind?1:4);if(!S.onth){for(i=0;i<38;i++){var bw=26+i*.7+Math.sin(S.t/180+i/4)*2;px(bx+27-bw/1.5,by+42+i,bw*1.33,1,i%7<2?"#2b0814":"#170308")}L.drawImage(S.boos>150?S.mwit:S.masker,Math.round(bx+(S.boos>0?Math.sin(S.t/12)*2:0)),Math.round(by));
   var sch=S.eind?6+Math.floor(S.zin/3):Math.floor(S.weg/2);for(i=0;i<sch;i++)px(bx+27+[0,2,3,1,-2,-4,6,8,10,12,-7,-9,-12,14,16,5][i],by+6+[0,3,6,9,12,15,8,11,13,17,17,20,22,20,24,27][i],3,3,"#1d0510")}
  else L.drawImage(S.tan,Math.round(bx+6),g-39)}
 S.vij.forEach(function(v){var y=v.y+Math.sin(S.t/260+v.f)*3;v.ty=y;px(v.x+3,g+1,22,2,"rgba(0,0,0,.35)");if(S.n<4){L.globalAlpha=.25;L.drawImage(S.beeld,Math.round(v.x+6),Math.round(y));L.globalAlpha=1}L.drawImage(v.dood?S.wit:S.beeld,Math.round(v.x),Math.round(y))});
 S.deel.forEach(function(p){if(p.l>220||p.l%60>30)px(p.x,p.y,2,2,p.f)});
 S.ster.forEach(function(p){var f=p.goud?"#ffd24a":"#e8edf5",x=Math.round(p.x),y=Math.round(p.y);if(Math.floor(p.r/40)%2){px(x-1,y-5,3,11,f);px(x-5,y-1,11,3,f)}else for(var q=-4;q<=4;q++){px(x+q,y+q,2,2,f);px(x+q,y-q,2,2,f)}L.globalAlpha=.4;px(x-14,y,9,1,f);L.globalAlpha=1});
 if(S.fase==="donker"){L.globalAlpha=Math.min(.7,S.eT/1300);px(0,0,W,H,"#05060f");L.globalAlpha=1}
 if(S.flits>0){L.globalAlpha=Math.min(.75,S.flits/260);px(0,0,W,H,"#fff");L.globalAlpha=1}
 var s=S.s,sx=S.schud>0?Math.round(Math.sin(S.t/9)*S.schud/90):0;hi.imageSmoothingEnabled=false;hi.setTransform(1,0,0,1,0,0);hi.fillStyle="#0a0c1c";hi.fillRect(0,0,$("wereld").width,$("wereld").height);hi.drawImage(lo,sx*s,0,W*s,H*s);
 function bordje(t2,n,x,y,gr,slot){hi.font=gr*s+"px Pixel";var cw=gr*s,b=t2.length*cw+8*s,X=Math.max(4*s,Math.min(x*s-b/2,W*s-b-4*s)),Y=Math.max(3*s,y*s);hi.fillStyle=slot?"#ffce3a":"#f4efcf";hi.fillRect(X-s,Y-s,b+2*s,(gr+8)*s);hi.fillStyle="#0d1029";hi.fillRect(X,Y,b,(gr+6)*s);hi.textBaseline="top";for(var i=0;i<t2.length;i++){hi.fillStyle=i<n?"#6b76b0":i===n&&slot?"#ffce3a":"#ffffff";hi.fillText(t2[i],X+4*s+i*cw,Y+3.5*s)}}
 if(S.fase==="spel"){S.vij.forEach(function(v){if(!v.dood)bordje(S.n<2?v.w.toUpperCase():v.w,v.i,v.x+14,v.ty-(S.n<2?20:16),S.n<2?12:8,v===doel())});
  if(S.eind==="zin")bordje(ZIN,S.zin,W/2,g-104,8,true)}
 if(S.praatT>0&&S.fase==="spel"){hi.font=6*s+"px Pixel";var lb=S.praat.length*6*s+10*s;hi.fillStyle="#fff4e6";hi.fillRect(W*s-lb-6*s,4*s,lb,15*s);hi.fillStyle="#8c1c12";hi.textBaseline="top";hi.fillText(S.praat,W*s-lb-s,9*s)}}
var vt=0;
function lusS(nu){if(spelOpen&&S){var dt=Math.min(50,nu-(vt||nu));if(!S.pauze){stapS(dt);muziek()}if(S)beeld()}vt=nu;requestAnimationFrame(lusS)}
$("bord").innerHTML=["qwertyuiop","asdfghjkl","^zxcvbnm"].map(function(rij){return "<div>"+rij.split("").map(function(l){return l==="^"?'<i class="breed" data-t="ctrl">Ctrl</i>':'<i data-t="'+l+'" style="--v:'+VI[l][2]+'">'+l.toUpperCase()+(l==="f"||l==="j"?"\u0332":"")+'</i>'}).join("")+"</div>"}).join("")+'<div><i class="spatie" data-t=" ">spatie</i></div>';
$("nachten").addEventListener("click",function(e){var b=e.target.closest("button");if(b&&!b.disabled)open(+b.dataset.n)});
$("pin").addEventListener("click",function(e){var b=e.target.closest("button"),a=b&&b.dataset.a,n=S&&S.n;if(!a)return;
 if(a==="start"){S.fase="spel";S.lt=0;paneel("");if(n===4)zeg("Wie trapt er in mijn berichten?")}else if(a==="door")pauze();else if(a==="stop")sluit();else if(a==="weer")open(n);else if(a==="volgende")open(n+1);else if(a==="schat")schat()});
$("menu").addEventListener("click",function(){if(S)sluit()});
$("pauze").addEventListener("click",function(){if(S&&S.fase==="spel")pauze();else if(S&&S.fase==="intro")$("pin").querySelector("button").focus()});
$("geluid").addEventListener("click",function(){G().stil=!G().stil;knop();save();if(S&&S.fase==="spel"&&!S.pauze)$("wereld").focus()});
addEventListener("keydown",function(e){if(!spelOpen||!S)return;
 if(e.key==="Escape"){e.preventDefault();if(S.fase==="spel")pauze();else if(S.fase==="intro"||S.fase==="klaar")sluit();return}
 if(e.key==="Tab"){var k=[].slice.call($("spel").querySelectorAll("button")).filter(function(b){return b.offsetParent}),i=k.indexOf(document.activeElement);e.preventDefault();if(k.length)k[(i+(e.shiftKey?-1:1)+k.length)%k.length].focus();return}
 if(S.fase!=="spel"||S.pauze||e.altKey)return;var l=e.key.toLowerCase();
 if(e.ctrlKey||e.metaKey){if("cvxza".indexOf(l)>=0&&l.length===1){e.preventDefault();if(!e.repeat){S.lt=S.t;typ(l,true)}}return}
 if(l.length!==1||document.activeElement.tagName==="BUTTON"&&l===" ")return;e.preventDefault();if(e.repeat)return;S.lt=S.t;typ(l,false)},true);
addEventListener("blur",function(){if(S&&S.fase==="spel"&&!S.pauze)pauze()});
addEventListener("resize",function(){if(S)meet()});
if(document.fonts&&document.fonts.load)document.fonts.load("8px Pixel");
requestAnimationFrame(lusS);

