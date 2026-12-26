/* --- De taal van je laptop: bits, bytes en tokens (missie 15, bruine band) --- */
var LAMP={aan:[],goed:false,lijm:[]},LP="{{plek}}",LT=["kat","uil","draak"].map(function(w){return LP+w}),LD=LP.slice(1).split("").map(function(l,i){return [LP.slice(0,i+1),l]}),LF=[["a","k"],["u","i"],["r","a"]];
function lampen(n){for(var h="",i=n-1;i>=0;i--)h+='<button type="button" class="lamp" data-f="bit'+i+'" aria-pressed="'+!!LAMP.aan[i]+'" aria-label="Lampje '+Math.pow(2,i)+'"><b>'+(LAMP.aan[i]?1:0)+'</b><small>'+Math.pow(2,i)+'</small></button>';return '<div class="lampen">'+h+'</div>'}
function lampSom(){for(var s=0,i=0;i<8;i++)if(LAMP.aan[i])s+=Math.pow(2,i);return s}
/* plakt steeds hetzelfde duo aan elkaar, zoals het maken van een echte tokenlijst begint */
function stukjes(){return LT.map(function(w){return LAMP.lijm.reduce(function(l,d){for(var u=[],i=0;i<l.length;i++)if(l[i]===d[0]&&l[i+1]===d[1]){u.push(d[0]+d[1]);i++}else u.push(l[i]);return u},w.split(""))})}
function bitPan(e){var s=mp(15).s|0,h,q,n;
 if(s>2){e.innerHTML='<h3>Je spreekt de taal van je laptop</h3><p>Een <b>bit</b> is een lampje: 1 of 0. Acht bits zijn een <b>byte</b>. Met bytes meet je hoe groot een bestand is. Een <b>token</b> is een stukje tekst voor een AI. Doe hieronder de rest van de missie.</p>';return}
 if(s===0)h='<p>Een laptop kent alleen <b>aan</b> en <b>uit</b>: 1 en 0. Zo\u2019n lampje heet een <b>bit</b>. Tel de getallen op van de lampjes die aan zijn. Maak samen <b>11</b>.</p>'+lampen(4)+'<p class="geheim">'+lampSom()+'</p>';
 else if(s===1){n=lampSom();h='<p>Acht bits samen heten een <b>byte</b>. Daar past een letter in, want elke letter heeft een nummer. A is 65, B is 66, en zo verder. Maak de <b>K</b> van kat.</p>'+lampen(8)+'<p class="geheim">'+n+' = '+(n>64&&n<91?String.fromCharCode(n):"geen hoofdletter")+'</p>'}
 else{q=stukjes();n=q.reduce(function(a,b){return a+b.length},0);var d=LD[LAMP.lijm.length],f=LF[LAMP.lijm.length%3];
  h='<p>Een AI leest meestal niet letter voor letter. Letters die vaak naast elkaar staan, plakt hij aan elkaar. Welk duo zie je hier het <b>vaakst</b>?</p><div class="tokens">'+q.map(function(w){return '<div>'+w.map(function(x){return '<span'+(x.length>1?' class="lang"':"")+'>'+x+'</span>'}).join("")+'</div>'}).join("")+'</div><p><b>'+n+'</b> stukjes</p>'
  +(d?'<div class="foot">'+(LAMP.lijm.length%2?[d,f]:[f,d]).map(function(x){return '<button type="button" class="btn alt" data-f="lijm'+(x===d?1:0)+'">'+x[0]+' + '+x[1]+'</button>'}).join("")+'</div>':"")}
 e.innerHTML=pBalk(s)+h+'<p id="pz" role="status">'+pz+'</p><button type="button" class="btn" data-f="pverder"'+(LAMP.goed?"":" disabled")+'>Verder</button>'}
function bitKnop(a,e){var s=mp(15).s|0,i=+a.slice(-1);if(LAMP.goed)return;
 if(a[0]==="b"){LAMP.aan[i]=!LAMP.aan[i];var n=lampSom(),doel=s?75:11;pz="";
  if(n===doel){LAMP.goed=true;raakP(s?"64 + 8 + 2 + 1 = 75, en dat is de K. Het woord KAT is dus drie bytes groot.":"8 + 2 + 1 = 11. Met vier lampjes maak je alle getallen van 0 tot en met 15.")}
  else if(n>doel)pz="Dat is te veel. Doe een lampje uit."}
 else if(i){LAMP.lijm.push(LD[LAMP.lijm.length]);pz="Goed gezien, dat duo staat er drie keer.";if(LAMP.lijm.length===LD.length){LAMP.goed=true;raakP("<b>{{plek}}</b> is nu \u00e9\u00e9n stukje. Zo\u2019n stukje heet een <b>token</b>. Elk token krijgt een nummer, en die nummers leest de AI. Daarom kan hij zich vergissen als je vraagt hoeveel letters er in een woord zitten.")}}
 else pz="Dat duo staat er maar \u00e9\u00e9n keer. Zoek een duo dat je in elk woord ziet.";
 bitPan(e);var b=LAMP.goed?e.querySelector('[data-f="pverder"]'):e.querySelector('[data-f="'+a+'"]');if(b)b.focus({preventScroll:true})}
