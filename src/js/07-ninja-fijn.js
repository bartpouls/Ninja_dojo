/* ===== De fijne figuur: vanaf de eerste band twee keer zo fijn getekend, en met elke band meer detail =====
   trap() volgt de kleur van de band. 0 = figuur() uit 07-kleedkamer.js, 1 wit, 2 geel, 3 oranje, 4 groen, 5 blauw, 6 bruin, 7 zwart.
   Er wordt niets extra's bewaard. Alles staat op een raster van 36 bij 40; kleding wordt een keer getekend en past op elk hoofd. */
function trap(){return st.klaar>4?7:heb(15)?6:heb(14)?5:Math.max(0,Math.min(4,st.klaar))}
function meng(a,b,t){function p(s){return [1,3,5].map(function(i){return parseInt(s.substr(i,2),16)})}var y=p(b);return "#"+p(a).map(function(v,i){return ("0"+Math.round(v+(y[i]-v)*t).toString(16)).slice(-2)}).join("")}
function tonen(c,l){l=l||"#dfe6ff";return [meng(c,"#120c26",.72),meng(c,"#1a1238",.45),meng(c,"#1d1640",.2),c,meng(c,l,.22),meng(c,l,.42)]}
var FIJN={},FIJNN=0;
/* tekent uit het geheugen: elke combinatie wordt maar een keer uitgerekend */
function figuurFijn(q,x,y,band,s,glans,a,knip,tr){
 var fase=rustig?0:Math.floor(Date.now()/140)%8,k=[tr,band,a.p,a.h,a.k,a.o,a.r,a.x|0,knip?1:0,fase,strepen()].join(),R=FIJN[k],h=s/2;
 if(!R){if(FIJNN>150){FIJN={};FIJNN=0}FIJNN++;R=FIJN[k]=maakFijn(band,a,knip,tr,fase)}
 R.forEach(function(p){var x0=Math.round(p[0]*h),y0=Math.round(p[1]*h);q(x+x0,y+y0,Math.round((p[0]+p[2])*h)-x0,Math.round((p[1]+1)*h)-y0,glans||p[3])})}
function maakFijn(band,a,knip,tr,fase){
 var g={},x9=a.x|0,O=a.p===7?"#120a2c":"#140f22",pak=PAK[a.p][1],K=tonen(pak),H=tonen(HUID[a.h],"#fff0dc"),B=tonen(band),D=tonen("#2b2742"),G=tonen("#d9a531","#fff3c0"),W=tonen("#cfc4b0"),wap=fase*Math.PI/4;
 var los=tr<3,wind=tr>3,plaat2=tr>4,hand=tr>5,mees=tr>6,goud=x9&8,i,j;
 /* maten: kop = halve breedte van het hoofd, ky = midden, by = bovenkant hoofdband, ox/oy/ow/oh = ogen */
 var cx=20,kop=[0,11.5,11.5,10.2,9.4,8.8,8.2,7.7][tr],ky=los?10:kop+1.2,by=los?6:5,sch=[0,0,0,6,6.6,6.9,7.1,7.4][tr],sy=los?22:Math.min(ky+kop+1.6,19.6),st1=wind?1:0;
 var oy=los?12:10,ow=los?4:3,oh=los?4:3,oog=los?[14,22]:[17,23];
 function put(x,y,c){g[Math.round(x)+","+Math.round(y)]=c}
 function kijk(x,y){return g[x+","+y]}
 function vul(x0,y0,x1,y1,f){for(var y=Math.floor(y0);y<=Math.ceil(y1);y++)for(var x=Math.floor(x0);x<=Math.ceil(x1);x++){var c=f(x,y);if(c)put(x,y,c)}}
 function vak(x,y,w,h,c){vul(x,y,x+w-1,y+h-1,function(){return c})}
 function tint(R,l){return R[l>.62?5:l>.2?4:l>-.28?3:l>-.68?2:1]}
 function bol(bx,cy,rx,ry,R,don){vul(bx-rx,cy-ry,bx+rx,cy+ry,function(x,y){var u=(x-bx)/rx,v=(y-cy)/ry,d=u*u+v*v;return d<=.975?tint(R,-u*.62-v*.72-(d>.8?.12:0)-(don||0)):0})}
 /* een deel tussen twee punten, met dikte aan begin en eind */
 function lid(x0,y0,x1,y1,w0,w1,R,don){var dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy,m=Math.max(w0,w1);vul(Math.min(x0,x1)-m,Math.min(y0,y1)-m,Math.max(x0,x1)+m,Math.max(y0,y1)+m,function(x,y){var u=Math.max(0,Math.min(1,((x-x0)*dx+(y-y0)*dy)/L)),w=w0+(w1-w0)*u,ex=x-x0-dx*u,ey=y-y0-dy*u;return Math.sqrt(ex*ex+ey*ey)<=w?tint(R,-ex/w*.8-ey/w*.35-(don||0)):0})}
 function vouw(ps,c){ps.forEach(function(p){if(kijk(p[0],p[1]))put(p[0],p[1],c)})}

 /* achter de figuur: rug, haar, oren, linten */
 if(a.r===3){var C=tonen(a.p===1?"#3a4070":"#b52d33");vul(-3,sy,30,37,function(x,y){var u=(y-sy)/(37-sy),l=11-u*(12+Math.sin(wap)*1.2),r=28-u*2,w=(x-l)/(r-l);if(w<0||w>1||y>36+Math.sin(x*.9+wap)*.9)return 0;var z=Math.sin(x*1.1+u*3);return C[z>.55?4:z<-.45?2:3]})}
 if(a.r===1){lid(-2,38,24,20.5,1.3,1.5,tonen("#3b2d4a"));lid(25,20,34,13.5,1.2,1.2,tonen("#8c1f28"));for(i=0;i<4;i++)put(26+i*2.3,19-i*1.7,"#efe6d8");lid(23,17.5,27,23,.9,.9,G)}
 if(a.r===4){var leer=tonen("#9a5b34","#ffe2b0"),hx=los?31:cx+sch+4,hy=los?17:15;lid(cx,31,hx,hy+3,3,3,leer);lid(hx-2,hy+5.5,hx-1,hy+4,3.2,3.2,tonen("#b3341f"));lid(hx+.5,hy+1,hx+1.8,hy-1,2.2,2.2,tonen("#efe0bd","#ffffff"));put(hx+2,hy-1,"#a8895a");lid(cx-kop+2,27,cx-kop,30,2.8,2.8,leer)}
 if(a.r===2){var hout=tonen("#8a5a34","#ffe2b0");lid(-3,38.5,37,12,1.2,1.2,hout);for(i=0;i<3;i++){put(-1+i,38-i*.6,hout[1]);put(33+i,14.5-i*.6,hout[1])}}
 if(a.k===2){var haar=tonen("#6b4028","#ffcf9a"),dz=Math.sin(wap)*1.2;lid(cx-2,1,cx-kop+1,1,1.8,2.2,haar);lid(cx-kop+1,1,cx-kop-4,7,2.2,2.6,haar);lid(cx-kop-4,7,cx-kop-5-dz,16,2.6,.8,haar);vak(cx-4,-1,2,3,B[3])}
 if(a.k===4)[-1,1].forEach(function(d){var ex=cx+d*kop*.62;vul(ex-4,-6,ex+4,5,function(x,y){var u=Math.abs(x-ex-d*(5-y)*.12),w=(y+6)*.42;return u>w?0:u<w-1.6&&y>-3?"#ef9bb0":K[d<0?4:2]})});
 if(tr>1){var n=mees?13:9+st1;for(var k=0;k<2;k++)for(i=0;i<n;i++){var ly=6+k*2+Math.round(Math.sin(i/2.1+k*1.3+wap)*(mees?1.4:1.2)+i*(k?.42:.05)),lx=Math.round(cx-kop)-i;put(lx,ly,B[k?2:4]);put(lx,ly+1,B[k?1:3]);if(i<n-3&&!k)put(lx,ly+2,B[2])}}

 if(los){
  /* wit en geel: de vorm van het begin, twee keer zo fijn, hoeken afgerond met Scale2x */
  var cel=function(x,y){var p=(N[y]||"")[x]||".";if(tr>1&&p==="B"&&x<4)return ".";return p==="E"||p==="W"?"S":p==="k"?"K":p};
  for(j=0;j<20;j++)for(i=0;i<18;i++){var P=cel(i,j),A=cel(i,j-1),R=cel(i+1,j),L=cel(i-1,j),Z=cel(i,j+1);
   [L===A&&L!==Z&&A!==R?A:P,A===R&&A!==L&&R!==Z?R:P,Z===L&&Z!==R&&L!==A?L:P,R===Z&&R!==A&&Z!==L?Z:P].forEach(function(m,q2){if(m===".")return;var x=i*2+q2%2,y=j*2+(q2>1?1:0);
    if(m==="B"&&y>30&&!(x>19&&x<23&&y<35))m="K";if(m==="O"){put(x,y,O);return}
    var l=m==="B"?-(x-17)/12-(y===9||y===30?.45:0):y<21?-(x-19)/11*.7-(y-9)/10*.6:-(x-19)/9*.75-(y-29)/11*.5,T=m==="K"?K:m==="S"?H:B,f=T[l>.75?5:l>.25?4:l>-.3?3:l>-.75?2:1];
    if(m==="S"&&y===10)f=H[1];if(m==="K"&&y===16)f=K[x<26?4:3];if(m==="K"&&y>21&&y<28&&(x+y===43||x-y===-6))f=K[1];put(x,y,f)})}
 }else{
  var ax=cx-sch,bx=cx+sch,mouw=wind?W:K,vuist=goud?G:hand?D:H,broek=hand&&!mees?tonen(meng(pak,"#1a1530",.5)):K;
  lid(bx-.5,sy+2,bx+2+st1,sy+7,2.6,2.3,K,.35);lid(bx+2+st1,sy+7,bx+1+st1,28,2.2,1.9,mouw,.35);bol(bx+1+st1,29.4,1.9,1.8,vuist,.2);
  lid(cx+3,29,cx+4+st1,36,3.2,2.5,broek,.3);lid(cx-3,29,cx-4-st1,36,3.2,2.5,broek);
  if(wind)[cx-4-st1,cx+4+st1].forEach(function(b){for(i=-2;i<3;i++)for(j=0;j<4;j++)put(b+i,32+j,W[j%2?1:i<0?4:3])});
  [cx-4-st1,cx+4+st1].forEach(function(b){vul(b-3,36,b+4,39,function(x,y){return (y===36&&x>b+2)||(y===37&&x>b+3)?0:D[y>38?1:x<b&&y<38?4:3]})});
  vul(8,sy-1,32,31,function(x,y){var u=(y-sy)/(28-sy),w=sch+.3-(u<0?1.5:0)-u*(mees?2.6:wind?1.8:.8)+(y>28?1:0),v=(x-cx)/w;return Math.abs(v)<=1?tint(y>28?broek:K,-v*.75-(y-sy-4)/16):0});
  for(j=0;j<8;j++){put(cx-4+j,sy+j,K[1]);put(cx-5+j,sy+j,K[5]);if(j<5)put(cx+4-j,sy+j,K[1])}
  vouw([[15,25],[16,25],[17,24],[22,25],[23,24],[24,24],[14,22],[15,23]],K[1]);vouw([[15,24],[16,24],[22,24],[23,23]],K[5]);
  var ruit=function(y0,y1){vul(8,y0,32,y1,function(x,y){var t2=K.indexOf(kijk(x,y));return t2>1&&((x+y)%4===0||(x-y+40)%4===0)?K[t2-1]:0})};
  if(hand&&!mees)ruit(Math.round(sy)+1,27);
  if(mees)vul(cx-6,sy+1,cx+6,26,function(x,y){var j2=Math.round(y-sy-1),v=(x-cx)/(5.6-j2*.12);if(Math.abs(v)>1||(j2<3&&Math.abs(x-cx)<3-j2))return 0;if(j2<4&&Math.abs(x-cx)<4-j2)return G[x<cx?4:2];if(j2===7)return G[x<cx-1?4:x<cx+3?3:2];return D[j2%3===0?1:v<-.45?5:v<.2?4:3]});
  /* {{band}} om het middel, met knoop */
  vul(cx-6,27,cx+6,29,function(x,y){return B[y===27?(x<cx-1?5:4):y===28?(x<cx+2?3:2):1]});
  vul(cx,26,cx+3,30,function(x,y){return B[x===cx||y===26?5:x===cx+3||y===30?1:3]});
  for(j=0;j<(mees?6:4);j++){put(cx+1-Math.floor(j/3),30+j,B[4]);put(cx+2-Math.floor(j/3),30+j,B[2]);put(cx+4+Math.floor(j/2),30+j,B[3]);put(cx+5+Math.floor(j/2),30+j,B[1])}
  if(mees)[31,34].forEach(function(y){put(cx+1,y,G[4]);put(cx+2,y,G[3])});
  lid(ax+.5,sy+2,ax-2-st1,sy+7,2.7,2.4,K);lid(ax-2-st1,sy+7,ax-1-st1,28,2.3,2,mouw);
  if(wind)for(j=0;j<3;j++)for(i=-2;i<3;i++)[ax-1.5-st1,bx+1.5+st1].forEach(function(m){var X=Math.round(m+i),Y=Math.round(sy+7.5+j*2+(i>0?1:0));if(W.indexOf(kijk(X,Y))>=0)put(X,Y,W[1])});
  bol(ax-1-st1,29.4,2,1.9,vuist);
  if(plaat2)[[ax-.3,0],[bx+.3,.3]].forEach(function(b){for(var j2=0;j2<2;j2++){var cy=sy+1.2+j2*2.2,w=3.3-j2*.2;vul(b[0]-w,cy-2,b[0]+w,cy+1.5,function(x,y){var v=(x-b[0])/w,e=(y-cy)/2;return v*v+(e<0?e*e:0)<=1&&y<=cy+1.2?(y>=cy+.3?(mees&&j2?G[v<0?4:2]:D[1]):tint(mees?D:tonen(meng(pak,"#2b2742",.45)),-v*.7-e*.5-b[1])):0})}});
  /* hoofd: kap, gezicht, masker, hoofdband */
  bol(cx,ky,kop,kop+.2,K);if(hand&&!mees)ruit(0,5);
  var fx=Math.round(cx+kop*.93),f0=Math.round(cx-kop*.72);
  vul(f0-1,9,fx,13,function(x,y){var u=(x-cx)/kop,v=(y-ky)/kop;return x>=f0-(y>9&&y<13?1:0)&&x<=fx-(y===13||y===9?1:0)&&u*u+v*v<.98?H[y===9?1:x>cx+5?2:x<cx-4?4:3]:0});
  vak(f0,13,fx-f0,1,K[4]);put(cx+1,13,K[5]);put(cx+1,14,K[4]);vouw([[16,15],[17,15],[18,16],[24,15],[25,15],[23,16]],K[1]);
  vul(cx-11,5,cx+11,8,function(x,y){var u=(x-cx)/kop,v=(y-ky)/kop;return u*u+v*v<=1?B[y===5?(u<0?5:4):y===8?1:u<-.5?4:u<.45?3:2]:0});
  if(mees&&a.k!==1){vul(cx-1,4,cx+5,8,function(x,y){return (x===cx-1||x===cx+5)&&(y===4||y===8)?0:G[y===4||x===cx-1?5:y===8||x===cx+5?1:3]});[[1,6],[2,5],[3,6],[2,7]].forEach(function(p){put(cx+p[0],p[1],G[0])});put(cx+2,6,B[5])}
  bol(cx-kop,7,1.8,1.9,B);
 }

 /* extra's: riem en koker-riem over de borst, amulet, handschoenen, tekens op het masker */
 var bt=los?22:Math.ceil(sy)+1,bl=los?5:6;
 function band2(d,c1,c2){for(var y=bt;y<27;y++){var x=Math.round(cx+d*(-bl+1+(y-bt)*(2*bl-2)/(26-bt)));if(los)x=Math.round(x-.5);put(x,y,c1);put(x+1,y,c2);if(los)put(x+2,y,c2)}}
 if(a.r===4)band2(-1,"#9a5b34","#5e3620");
 if(x9&1){band2(1,"#6b4a34","#3d2a22");[.08,.5,.92].forEach(function(t2,n4){if(n4===1&&x9&4)return;var X=Math.round(cx-bl+1.5+t2*(2*bl-3)),Y=Math.round(bt+t2*(26-bt));[[0,-1],[-1,0],[1,0],[0,1]].forEach(function(p){put(X+p[0],Y+p[1],"#f2f6ff")});[[-1,-1],[1,1],[1,-1],[-1,1]].forEach(function(p){put(X+p[0],Y+p[1],"#8b93b5")});put(X,Y,"#231a33")})}
 if(x9&4){var gl2=(Math.sin(wap)+1)/2,ay=los?25:Math.round(sy)+5,li=meng("#2fd0c0","#d5fff4",gl2);for(i=1;i<4;i++){put(cx-i-1,ay-i-1,G[4]);put(cx+i+1,ay-i-1,G[2])}vul(cx-2,ay-2,cx+2,ay+2,function(x,y){var d=Math.abs(x-cx)+Math.abs(y-ay);return d>2?0:d===2?G[x<cx||y<ay?5:2]:li});put(cx,ay,"#ffffff")}
 if(goud){if(los)[10,28].forEach(function(x){vak(x,26,2,1,G[5]);vak(x,27,2,1,G[1]);vak(x,28,1,2,G[4]);vak(x+1,28,1,2,G[2])});else[cx-sch-1-st1,cx+sch+1+st1].forEach(function(m,n5){for(i=-2;i<3;i++){put(m+i,26,G[n5?3:5]);put(m+i,27,G[1])}})}
 if(x9&2){var my=los?17:14,licht=["#7dffb0","#c9ffdf"],TK=[["101","111","010"],["110","011","110"],["010","101","111"],["011","110","011"]];
  vul(cx-9,my-(los?1:0),cx+9,my+3,function(x,y){var t3=K.indexOf(kijk(x,y)),u=(x-cx)/kop,v=(y-ky)/kop;return t3>0&&(los||u*u+v*v<.9)?K[Math.max(0,t3-2)]:0});
  [-6,4].forEach(function(d,n6){TK[(n6*2+(fase>>1))%4].forEach(function(rij,y){for(i=0;i<3;i++){var X=cx+d+i-(los&&!n6?1:0);if(rij[i]==="1"&&K.indexOf(kijk(X,my+y))>=0)put(X,my+y,licht[(n6+fase)%3?0:1])}})})}

 /* ogen */
 oog.forEach(function(x,n2){var bin=n2?0:ow-1;
  if(knip&&a.o!==2){vak(x,oy,ow,oh,H[3]);vak(x,oy+1,ow,1,H[1]);return}
  vak(x,oy-1,ow,1,H[0]);vak(x,oy,ow,oh,a.o===3?"#fff2a0":"#fffaf0");vak(x+ow-2,oy,2,oh,a.o===3?"#ff5a2a":"#17102b");
  if(a.o===3){vak(x-1,oy,1,oh,meng(H[3],"#ffb03a",.6));vak(x+ow,oy,1,oh,meng(H[2],"#ff7a2a",.6))}else{put(x+ow-2,oy,"#fffaf0");put(x+ow-2,oy+oh-1,"#4a3a70")}
  if(a.o===1){vak(x,oy,ow,1,O);put(x+bin,oy+1,O);vak(x-(n2?0:1),oy-1,ow+1,1,O)}
  else if(wind&&a.o!==3)put(x+(n2?ow-1:0),oy,O)});
 if(a.o===2){var vx=oog[0]-2,vb=oog[1]+ow-vx+1;vak(vx,oy-1,vb,oh+1,O);vul(vx+1,oy,vx+vb-2,oy+oh-1,function(x,y){return y===oy?"#8df0f7":y>=oy+oh-1?"#1f8a9e":"#3fd0e0"});var gl=vx+1+fase*Math.floor((vb-3)/7);vak(gl,oy,2,oh-1,"#e9fdff")}

 /* gouden strepen van de proeven */
 [13,15,17,24].slice(0,strepen()).forEach(function(x){var y=los?28:27;put(x,y,"#fff0a8");put(x,y+1,"#ffd65c");put(x,y+2,"#a87414")});

 /* op het hoofd */
 if(a.k===3)[-1,1].forEach(function(d){var b=cx+d*kop*.6,iv=tonen("#e6d3ac","#fffdf4");lid(b,3,b+d*3,-2,2,1.6,iv);lid(b+d*3,-2,b+d*1.5,-7,1.5,.5,iv);vak(b-2,3,4,1,"#a87b4c")});
 if(a.k===5){var r=Math.round(kop*.8);vul(cx-r,-5,cx+r,3,function(x,y){var v=Math.abs(x-cx),z=v%Math.max(3,Math.round(r/2)),top=v<2?-5:v>r-2?-4:-1-(z<2?1:0);return y<top?0:y>1?G[y===3?1:2]:G[x<cx-r/2?5:x<cx+r/3?4:3]});vak(cx-1,-3,2,3,"#e2574c");put(cx-1,-3,"#ffb0a0");[-1,1].forEach(function(d){vak(cx+d*Math.round(r*.55),2,1,1,"#5fd0c5")})}
 if(a.k===1){var str=tonen("#dfb25a","#fff3c4"),top2=-8;vul(cx-kop-9,top2,cx+kop+9,by+1,function(x,y){var u=(y-top2)/(by+1-top2),w=1.5+(kop+7)*Math.pow(u,1.15),v=(x-cx)/w;if(Math.abs(v)>1)return 0;if(y>by)return str[1];var z=Math.round(v*7);return str[(z+20)%2&&y>top2+2?(v>.35?1:2):v<-.3?5:v<.35?4:3]});vak(cx-1,top2-1,2,1,str[2])}

 /* lichtrand bij zwart, daarna een donkere omlijning */
 var P2=Object.keys(g).map(function(k2){return k2.split(",").map(Number)}),rijen={};
 if(mees){var ver={};P2.forEach(function(p){if(p[1]<37&&p[0]<33&&(ver[p[1]]===undefined||p[0]>ver[p[1]]))ver[p[1]]=p[0]});for(var yy in ver)if(ver[yy]>cx-1&&+yy>=0&&a.r!==1&&a.r!==2)put(ver[yy],yy,"#ffb765")}
 P2.forEach(function(p){if(los&&kijk(p[0],p[1])===O)return;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var X=p[0]+d[0],Y=p[1]+d[1];if(Y<40&&!kijk(X,Y))put(X,Y,a.p===7?((X+Y*2+fase)%8<3?"#9a7cff":"#5b45b8"):O)})});
 /* schaduwpak: slierten die opstijgen */
 if(a.p===7)[[3,30],[7,22],[33,24],[35,33],[30,17]].forEach(function(p,n7){var h7=(fase+n7*3)%8,X=p[0]+(h7>>2),Y=p[1]-h7;if(!kijk(X,Y)){put(X,Y,h7<5?"#9a7cff":"#5b45b8");if(h7<4&&!kijk(X,Y+1))put(X,Y+1,"#5b45b8")}});
 /* gelijke kleuren naast elkaar worden een streepje: sneller tekenen */
 for(var k3 in g){var p3=k3.split(",");(rijen[p3[1]]=rijen[p3[1]]||[]).push([+p3[0],g[k3]])}
 var uit=[];for(var y9 in rijen){var vo=null;rijen[y9].sort(function(m,n3){return m[0]-n3[0]}).forEach(function(p){if(vo&&vo[3]===p[1]&&vo[0]+vo[2]===p[0])vo[2]++;else uit.push(vo=[p[0],+y9,1,p[1]])})}
 return uit}
