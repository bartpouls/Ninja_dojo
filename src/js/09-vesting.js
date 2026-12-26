/* ===== De Vesting ===== */
var DRK=["..G.........G...",".GGG.......GG...","GEGGG.....GGG...","GGGGGG.GGGGGG...","..GGGGGGGGGG....","...GGYYYGGGGG...","...GGYYYYGG.GG..","....GG..GG...GG.","....G...G.....GG"];
function draak(q,x,y,om){var fl=Math.floor(Date.now()/260)%2,k={G:"#3f9b4b",Y:"#f6c343",E:"#ffffff"};function z(i,j,f){q(x+(om?15-i:i)*2,y+j*2,2,2,f)}
 for(var i=0;i<6;i++)for(var j=0;j<3;j++)if(j<=i/2)z(7+i-(j?1:0),fl?3-j-Math.floor(i/3):4+j,"#c4261c");
 DRK.forEach(function(rij,j){for(var i=0;i<16;i++)if(rij[i]!==".")z(i,j,k[rij[i]])})}
var F=null,vbg=null,V={w:0,n:[],zwak:"",ph:"rust",t:0,deel:[],sl:[0,0,0],om:[0,0,0],zeg:"",mis:false},WR="kaas fiets draak lamp regen pizza robot wolk taart zebra sok maan kwal bezem tijger noot".split(" "),SLK=["#e2574c","#3fa7b5","#f6c343","#9a6fe0"],TOR=["mail","game","school"],KANS=[1,7776,60466176,470184984576,3656158440062976];
var DUUR=["","minder dan 1 tel","ongeveer 1 minuut","ruim 5 dagen","ruim 100 jaar"];
function vest(){return '<div class="vest"><canvas id="vest" width="960" height="390" role="img" aria-label="Een pixel{{burcht}} die wordt belegerd door {{vijanden}}"></canvas><div id="vpan"></div></div>'}
function vk2(t2,d,kl2){return '<button type="button" class="btn '+(kl2||"alt")+'" data-f="'+d+'">'+t2+'</button>'}
function vPan(focus){var e=$("vpan");if(!e)return;var w=V.w,h="",n=V.n.length,bz=V.ph==="aanval"||V.ph==="val"||V.ph==="houdt";
 if(w===0){h='<h3>Aanval 1: de storm{{ram}}</h3><p>'+(V.zeg||"De {{vijanden}} raden je wachtwoord. Hun {{ram}} probeert er een miljoen per seconde. Kies je {{muur}} en laat ze komen.")+'</p><div class="foot">';
  if(!bz)h+=V.klaar?vk2("Volgende aanval","door",""):vk2("{{held}}123","z1")+vk2("sam2014","z2")+(n<4?vk2(n?"Nog een woord":"Draai aan de woordrol","woord"):"")+(n?vk2("Laat ze komen!","ram",""):"");h+='</div>'+(n?'<p class="tip">De som gaat uit van een lijst met 7776 woorden. De woorden hier zijn een voorbeeld. Verzin voor het echt altijd je eigen woorden, en typ je echte wachtwoord nooit in een spelletje.</p>':"")}
 else if(w===1){var uniek=V.sl[0]!==V.sl[1]&&V.sl[1]!==V.sl[2]&&V.sl[0]!==V.sl[2];h='<h3>Aanval 2: de sleuteldief</h3><p>'+(V.zeg||"Je gebruikt \u00e9\u00e9n sleutel voor drie {{torens}}. Dan wordt de gamesite gehackt. De dief heeft jouw sleutel.")+'</p><div class="foot">';
  if(!bz)h+=V.klaar?vk2("Volgende aanval","door",""):(V.gez?TOR.map(function(q,i){return '<button type="button" class="btn sleutel" data-f="s'+i+'" style="--s:'+SLK[V.sl[i]]+'">Andere sleutel: '+q+'</button>'}).join(""):"")+(!V.gez||uniek?vk2(V.gez?"Laat hem nog eens komen":"Kijk wat hij doet","dief",""):"");h+='</div>'}
 else if(w===2){h='<h3>Aanval 3: de valse {{bode}}</h3><p>'+(V.zeg||"Een {{bode}} met een {{masker}} staat voor je {{brug}}. Hij heeft je wachtwoord al gestolen. \u201cHoi, ik ben van de helpdesk. Geef me snel de code van je telefoon, dan los ik het op!\u201d")+'</p><div class="foot">';
  if(!bz)h+=V.klaar?vk2("Laatste proef","door",""):vk2("Hier is de code","c0")+vk2("Mijn code geef ik nooit","c1")+vk2("Alleen de eerste drie cijfers","c2");h+='</div>'}
 else if(w===3){h='<h3>De laatste proef: de eed</h3><p>'+(V.zeg||"Nu weet jij hoe aanvallers denken. Je kent toevallig het wachtwoord van een klasgenoot. Wat doet een {{held}}?")+'</p><div class="foot">';
  h+=V.klaar?vk2("Ik beloof het","eed",""):vk2("Even inloggen, voor de grap","e0")+vk2("Niet inloggen, wel waarschuwen","e1")+vk2("Doorvertellen aan de klas","e2");h+='</div>'}
 else h='<h3>De {{burcht}} staat!</h3><p>Lange wachtzin. Voor elke {{toren}} een eigen sleutel. Code nooit weggeven. Zet dit nu ook op je echte accounts, met de stappen hieronder.</p><div class="foot">'+vk2("Speel opnieuw","weer")+'</div>';
 e.innerHTML=h;if(focus){var b=e.querySelector("button");if(b)b.focus({preventScroll:true})}}
function vGa(ph){V.ph=ph;V.t=0}
function vKnop(a){var g=function(s,k){V.zeg=s;V.klaar=!!k};
 if(a[0]==="z"){V.zwak=a==="z1"?"{{held}}123":"sam2014";V.n=[];V.zeg="Daar komt de {{ram}}...";vGa("aanval")}
 else if(a==="woord"){var o=WR.filter(function(q){return V.n.indexOf(q)<0});V.zwak="";V.n.push(o[Math.floor(Math.random()*o.length)]);V.zeg="Een nieuwe laag op je {{muur}}: <b>"+V.n.join(" ")+"</b>.";V.bons=1}
 else if(a==="ram"){V.zeg="Daar komt de {{ram}}...";vGa("aanval")}
 else if(a==="dief"){V.om=[0,0,0];V.zeg="De dief probeert elke deur...";vGa("aanval")}
 else if(a[0]==="s"){var i=+a[1];V.sl[i]=(V.sl[i]+1)%4;V.om=[0,0,0];V.zeg="Geef elke {{toren}} een andere kleur sleutel."}
 else if(a[0]==="c"){V.goed=a==="c1";V.zeg=V.goed?"\u201cMaar... het is dringend!\u201d":"\u201cDank je wel, sukkel!\u201d";vGa("aanval")}
 else if(a==="e1")g("Zo hoort het. Vertel je klasgenoot dat hij een nieuw wachtwoord moet kiezen. Er zijn hackers die bedrijven helpen om lekken te vinden, <b>met toestemming</b>. Beloof je dat jij ook alleen aan die kant staat?",1);
 else if(a==="e0")g("Stop! Zonder toestemming inloggen op het account van iemand anders is hacken. Dat is strafbaar, ook als grap. Kies opnieuw.");
 else if(a==="e2")g("Dan kan iedereen erin en raakt je klasgenoot misschien alles kwijt. Kies opnieuw.");
 else if(a==="door"||a==="eed"){V.w++;V.zeg="";V.klaar=false;V.gez=false;V.sl=[0,0,0];V.om=[0,0,0];vGa("rust");if(V.w===4){vk(7)[0]=true;gooi();[62,67,69,74,79].forEach(function(q,i){toon(hz(q),.3,"square",.05,0,i*.11)});alles();vPan(true);return}}
 else if(a==="weer")V={w:0,n:[],zwak:"",ph:"rust",t:0,deel:[],sl:[0,0,0],om:[0,0,0],zeg:""};
 vPan(true)}
function vKlaar(){var n=V.n.length;
 if(V.w===0){if(V.zwak)V.zeg=V.zwak==="{{held}}123"?"<b>Meteen kapot!</b> Dit wachtwoord staat op de lijst die elke aanvaller als eerste probeert.":"<b>Meteen kapot!</b> Een naam met een jaartal is makkelijk te raden. Zeker als iemand jou kent.";else if(n<4)V.zeg="<b>De {{muur}} valt.</b> "+(n===1?"E\u00e9n woord":n+" woorden")+": "+DUUR[n]+" raden. Maak hem hoger!";else{V.zeg="<b>De {{muur}} houdt!</b> Vier willekeurige woorden: dan zijn ze "+DUUR[4]+" bezig. Elk woord erbij maakt het raden duizenden keren moeilijker.";V.klaar=true}}
 else if(V.w===1){if(V.gez&&V.om[0]+V.om[2]===0){V.zeg="<b>Alleen de game{{toren}} is weg.</b> Je mail en school zijn veilig. \u00c9\u00e9n lek is nu \u00e9\u00e9n probleem. Die ene sleutel vervang je meteen.";V.klaar=true}else V.zeg="<b>Alle drie de {{torens}} zijn weg!</b> Door \u00e9\u00e9n lek. Klik op de {{torens}} en geef ze elk een eigen sleutel.";V.gez=true}
 else if(V.w===2){if(V.goed){V.zeg="<b>Plons!</b> Hij had je wachtwoord, en toch kwam hij er niet in. Dat is tweestapsverificatie: je wachtwoord \u00e9n een code. Een echte helpdesk vraagt nooit om die code.";V.klaar=true}else V.zeg="<b>De {{brug}} gaat open.</b> Met jouw code is hij binnen. Ook een stukje van de code is te veel. Probeer het opnieuw."}
 vGa("rust");vPan(true)}
function steen(x,y,w,h,f,f2){px(x,y,w,h,f);for(var j=0;j<h;j+=6)for(var i=(j%12?4:0);i<w;i+=10)px(x+i,y+j,Math.min(9,w-i),1,f2),px(x+i,y+j,1,Math.min(6,h-j),f2)}
function toren(x,w,h,kleur,om,g){steen(x,g-h,w,h,"#7a7fae","#5b5f8c");for(var i=0;i<w;i+=8)px(x+i,g-h-5,5,5,"#7a7fae");px(x+w/2-6,g-17,12,17,om?"#120c1c":kleur||"#8a5a34");if(!om){px(x+w/2-6,g-17,12,2,"#2a1c30");px(x+w/2+2,g-9,2,2,"#ffe9a8")}px(x+w/2,g-h-21,1,17,"#2a1c30");px(x+w/2+1,g-h-21+(Math.floor(Date.now()/300)%2),11,7,om?"#15111d":kleur||"#c4261c")}
function vTeken(dt){var k=$("vest");if(!k){F=null;return}if(!F||F.canvas!==k){F=k.getContext("2d");F.setTransform(3,0,0,3,0,0)}
 var oud=L,g=108,i,W=320,p;if(!vbg)vbg=decor(4,W,132,{lucht:["#141338","#2a2360","#4b3a86","#8a4f92","#d9738a"],maan:"#fff0c9",ver:"#3b3070",mid:"#251d4c",grond:"#1a1433",rand:"#7f6fc0"});if(!V.schim)V.schim=plaat(SCH,{D:"#0b0d1f",E:"#ffe27a",rim:"#b9a8ff"},2),V.msk=plaat(MSK,{R:"#c4261c",W:"#fff4e6",X:"#1d0510"},2);
 V.t+=dt;L=F;F.imageSmoothingEnabled=false;var sch=V.schud>0&&!rustig?Math.sin(V.t/12)*2:0;if(V.schud>0)V.schud-=dt;F.save();F.translate(sch,0);F.drawImage(vbg,0,0);
 var w=V.w,n=V.n.length,t2=V.t,band=bandKleur(),mur=V.zwak?1:n;
 function tk(s,x,y,f,al){F.font="6px Pixel";F.textBaseline="top";F.textAlign=al||"left";F.fillStyle=f;F.fillText(s,x,y)}
 function brok(x,y,b,h){for(var a=0;a<b;a+=5)for(var j=0;j<h;j+=5)V.deel.push({x:x+a,y:y+j,vx:-.03-Math.random()*.08,vy:-.12+Math.random()*.1,l:900+Math.random()*500,f:a%2?"#7a7fae":"#5b5f8c"})}
 if(w===0){toren(22,62,58,null,V.ph==="val"&&t2>500,g);if(!(V.ph==="val"&&t2>500))ninja2(36,g-58-40,band,2);
  var kap=V.ph==="val"||V.weg;if(!kap)for(i=0;i<mur;i++){steen(100,g-(i+1)*15,56,15,"#9da2cf","#6b70a3");px(102,g-(i+1)*15+3,52,10,"#2a2360");tk(V.zwak||V.n[i],128,g-(i+1)*15+5,"#ffe27a","center")}
  var kan=V.zwak||n<4,x0=330;if(V.ph==="aanval"){var q=Math.min(1,t2/1700);x0=330-q*q*172;if(t2>1700){V.schud=350;toon(90,.4,"sawtooth",.1,40);if(kan){brok(100,g-mur*15,56,mur*15);V.weg=true;vGa("val")}else vGa("houdt");}}
  else if(V.ph==="val"){x0=158-Math.min(1,t2/900)*70;if(t2>1500){vKlaar();V.weg=true;x0=330}}else if(V.ph==="houdt"){x0=158+t2*.16;if(t2>1500)vKlaar()}
  if(V.ph!=="rust"){var hob=V.ph==="houdt"?-Math.abs(Math.sin(t2/160))*26:Math.sin(t2/70)*2;px(x0-2,g-17+hob,86,7,"#5b3a24");px(x0-6,g-19+hob,8,11,"#9aa0b5");for(i=0;i<3;i++)F.drawImage(V.schim,Math.round(x0+8+i*27),Math.round(g-28+hob*(i%2?1:.6)));
   var tot=V.zwak?1:KANS[n],r2=V.ph==="aanval"?Math.min(1,t2/1700):1;px(176,8,138,24,"#0d1029");tk("gokken:",181,12,"#b9c0e6");tk(Math.max(1,Math.floor(tot*Math.pow(r2,6))).toLocaleString("nl-NL"),309,21,"#ffce3a","right")}}
 else if(w===1){for(i=0;i<3;i++){var tx=[70,160,250][i];toren(tx,44,56,SLK[V.sl[i]],V.om[i],g);px(tx-2,g-44,48,11,"#0d1029");tk(TOR[i],tx+22,g-41,"#fff","center")}if(!V.om[0])ninja2(74,g-96,band,2);
  if(V.ph==="aanval"){var dx=-30+t2*.085;F.drawImage(V.schim,Math.round(dx),Math.round(g-28+Math.sin(t2/90)*2));px(dx+27,g-16,8,3,SLK[V.sl[1]]);px(dx+33,g-18,4,6,SLK[V.sl[1]]);for(i=0;i<3;i++)if(!V["b"+i]&&dx>[70,160,250][i]+4){V["b"+i]=1;if(V.sl[i]===V.sl[1]){V.om[i]=1;V.schud=200;toon(150,.3,"sawtooth",.07,60);brok([70,160,250][i],g-60,40,8)}else toon(700,.12,"square",.03,500)}if(dx>335){V.b0=V.b1=V.b2=0;vKlaar()}}}
 else if(w===2){toren(18,70,66,null,V.ph==="aanval"&&!V.goed&&t2>1700,g);ninja2(36,g-106,band,2);px(88,g,92,24,"#2f6fa8");for(i=0;i<9;i++)px(90+i*10+(Math.floor(V.t/300)+i)%3,g+4+(i*5)%15,5,1,"#8fd3f0");
  var op=V.ph==="aanval"&&!V.goed?Math.min(1,t2/900):0,ha=(1-op)*88;for(i=0;i<44;i++){var rr=i*2.1,an=(1-op)*Math.PI/2;px(88+Math.cos(an)*rr,g-1-Math.sin(an)*rr,3,3,i%4?"#8a5a34":"#5b3a24")}
  var mx=205,my=g-44+Math.sin(V.t/400)*3;if(V.ph==="aanval"){if(V.goed){mx=205-Math.min(1,t2/700)*70;my=t2<700?my-Math.sin(t2/700*Math.PI)*20:my+Math.min(60,(t2-700)*.14);if(t2>1000&&!V.pl){V.pl=1;V.schud=200;toon(300,.4,"triangle",.1,60);for(i=0;i<40;i++)V.deel.push({x:140+Math.random()*24,y:g,vx:-.06+Math.random()*.12,vy:-.2+Math.random()*.1,l:900,f:"#8fd3f0"})}if(t2>1900){V.pl=0;V.nat=1;vKlaar()}}else{mx=205-Math.max(0,t2-900)*.13;if(t2>2100)vKlaar()}}
  if(!(V.klaar&&V.nat)&&my<g+4){F.drawImage(V.msk,Math.round(mx),Math.round(my));px(mx+9,my+32,18,Math.max(0,g-my-32),"#2b0814")}if(V.ph==="aanval"&&V.goed&&t2>700){px(88,g+1,92,24,"rgba(47,111,168,.75)")}}
 else if(w===3){toren(200,60,64,"#8a5a34",true,g);px(222,g-16,16,16,"#ffd98a");F.globalAlpha=.25;px(206,g-8,48,10,"#ffd98a");F.globalAlpha=1;ninja2(110,g-60,band,3);}
 else{toren(40,50,48,"#3fa7b5",0,g);toren(110,60,60,"#f6c343",0,g);toren(190,50,48,"#e2574c",0,g);ninja2(122,g-100,band,2);draak(px,250+Math.sin(V.t/700)*14,30+Math.sin(V.t/400)*6);for(i=0;i<14;i++){var fa=(V.t/18+i*37)%150;F.globalAlpha=.9;px((i*53)%W,130-fa,3,4,i%2?"#ffce3a":"#ff8a3a");F.globalAlpha=1}}
 V.deel=V.deel.filter(function(p){p.l-=dt;p.vy+=.0003*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;px(p.x,p.y,3,3,p.f);return p.l>0});
 if(V.ph==="rust"&&(n||V.zwak)&&V.w===0&&V.bons){V.bons=0;V.weg=false;V.schud=90;toon(180,.12,"triangle",.1,90)}
 F.restore();L=oud}
var vvt=0;function vLus(nu){var dt=Math.min(50,nu-(vvt||nu));vvt=nu;if(!spelOpen&&$("vest"))vTeken(dt);if(!spelOpen)spiegel();requestAnimationFrame(vLus)}
