/* Onglet « Simulateur » : régler le poste, souder au doigt, voir les défauts. Jeu d'entraînement : les repères
   reprennent les valeurs indicatives de gestes.js ; les vitesses d'avance sont des repères du jeu. */
(()=>{
const PR={mag:['MAG (135)',15],mig:['MIG alu (131)',12],tiga:['TIG avec apport',15],tig:['TIG sans apport',15],alu:['TIG alu (AC)',15],arc:['Arc (111)',20]};
const VIT={mag:[4,8],mig:[5,10],tiga:[1.5,3.5],tig:[2,4],alu:[2,4],arc:[2,4.5]}; /* mm/s */
const EP=[1,1.5,2,3,4,5,6,8];
const vg=t=>String(t).replace('.',',');
const tig=p=>p==='tig'||p==='tiga'||p==='alu';
let proc='mag',joint='bout',ep=3,V={},aide=false,L=100,main=localStorage.getItem('soudure-main')==='g'?'g':'d';
const apport=p=>p==='tiga'||p==='alu';
const coefFil=a=>a<=80?.0889:a<=145?.0508:a<=180?.0406:.0254;
function ideal(){const t=ep,a=Math.min(Math.round(t*4)*10,250);
 if(proc==='mag')return {vf:Math.round(a*coefFil(a)*2)/2,a,u:0,gaz:10};
 if(proc==='mig')return {pui:50,u:0,gaz:12};
 if(proc==='arc'){const e=t<2?40:t<3?60:t<5?72:t<8?110:130;return {a:e,gaz:null}}
 const I=Math.min(Math.round(t*(proc==='alu'?4:3))*10,250);
 return {a:I,gaz:proc==='alu'?9:I<80?6:I<140?7:I<230?8:9,pg:[[25,4],[50,8],[75,9],[100,10],[125,11],[150,13],[200,15],[250,25]].find(x=>I<=x[0])[1],ev:3,bal:75,freq:120}}
/* curseurs : [clé, nom, min, max, pas, départ, unité] */
function curseurs(){const c=[];
 if(proc==='mag')c.push(['vf','Vitesse de fil',2,14,.5,4,'m/min'],['u','Tension (écart au tableau du poste)',-5,5,1,0,''],['gaz','Gaz (débit au détendeur)',0,25,1,0,'L/min']);
 else if(proc==='mig')c.push(['pui','Puissance (50 = tableau du poste)',0,100,5,30,''],['u','Tension (écart au tableau)',-5,5,1,0,''],['gaz','Gaz (débit au détendeur)',0,25,1,0,'L/min']);
 else if(proc==='arc')c.push(['a','Intensité',30,200,5,50,'A']);
 else{c.push(['a','Intensité',10,260,5,50,'A'],['gaz','Gaz (débit au détendeur)',0,20,1,0,'L/min'],['ev','Évanouissement',0,10,1,0,'s'],['pg','Post-gaz',0,25,1,2,'s']);
  if(proc==='alu')c.push(['bal','Balance AC (% négatif)',50,90,1,60,'%'],['freq','Fréquence AC',20,200,10,60,'Hz'])}
 return c}
const GESTE=[['ang','Inclinaison de la torche',0,45,1,0,'°'],['dist','Longueur d\'arc / distance',1,5,1,3,'']];
const DIST=['','trop court','court','bon','long','trop long'];
/* ---------- défauts : [nom, cause, remède, coupe bout, coupe angle, gravité] ---------- */
const D={
 pene:['Manque de pénétration','Pas assez d\'énergie : réglage trop faible ou avance trop rapide.','Monter un peu l\'intensité (ou le fil), ralentir.','pene','racine',40],
 perc:['Percement','Trop de chaleur pour cette épaisseur : intensité forte ou avance trop lente.','Baisser l\'intensité, avancer plus vite.','chaud','cani',45],
 chaud:['Cordon trop large et affaissé','Trop d\'énergie : ZAT large, déformations.','Baisser ou avancer plus vite.','chaud','ineg',20],
 cani:['Caniveaux','Intensité ou tension trop forte, ou avance trop rapide.','Baisser la tension ou l\'intensité, marquer les bords.','cani','cani',30],
 bombe:['Cordon bombé, mal mouillé','Tension trop basse ou poste trop froid.','Remonter la tension ou l\'intensité.','froid','bombe',20],
 proj:['Projections','Fil et tension mal accordés, ou arc trop long.','Accorder la tension au fil, raccourcir l\'arc.','froid','bombe',15],
 poro:['Porosités','Gaz insuffisant ou trop fort (turbulences), arc trop long, torche trop couchée.','Vérifier le débit de gaz, arc court, torche moins inclinée.','poro','poro',35],
 incl:['Inclusion de tungstène','Arc trop court : l\'électrode touche le bain.','Garder l\'électrode à quelques millimètres, réaffûter.','colle','racine',30],
 oxyde:['Points noirs, oxyde','Balance AC trop haute : pas assez de décapage.','Baisser la balance (vers 70–75 %).','poro','poro',25],
 elec:['Électrode qui chauffe, cordon large','Balance AC trop basse.','Remonter la balance vers 75 %.','chaud','ineg',15],
 arc_large:['Arc trop large','Fréquence AC trop basse : arc peu concentré.','Monter la fréquence (100 à 180 Hz).','froid','bombe',8],
 crat:['Cratère de fin, risque de fissure','Évanouissement trop court (ou arrêt brusque).','Descendre doucement le courant, remplir le cratère.','fiss','racine',20],
 gazfin:['Fin de cordon oxydée','Post-gaz trop court : bain et électrode découverts trop tôt.','Laisser la torche en place pendant le post-gaz.','poro','poro',10],
 ecart:['Cordon à côté du joint (collage)','Le tracé s\'éloigne du joint : les bords ne fondent pas.','Regarder le joint devant le bain, poignet appuyé.','colle','racine',30],
 irreg:['Cordon irrégulier','Vitesse d\'avance qui change sans arrêt.','Avancer à vitesse constante, se caler avant de partir.','froid','ineg',15]};
D.creux=['Manque de métal d\'apport','Pas assez de baguette pour la vitesse d\'avance : cordon creux.','Ajouter la baguette plus souvent, en petites touches régulières.','pene','racine',30];
D.trop=['Trop de métal d\'apport, cordon bombé','La baguette est ajoutée trop souvent ou trop longtemps.','Espacer les touches, avancer en même temps.','froid','bombe',25];
D.collebag=['Baguette collée','Apport avant que le bain soit formé, ou arc pas assez chaud.','Attendre le bain brillant, puis toucher le bord du bain.','colle','racine',25];
D.poll=['Électrode polluée','La baguette a touché l\'électrode (trop de métal d\'un coup, ou arc trop court).','Garder l\'arc et amener la baguette sous l\'électrode ; sinon réaffûter.','colle','racine',30];
D.rythme=['Apport irrégulier','Les touches de baguette ne sont pas espacées régulièrement.','Prendre un rythme : avancer, toucher, avancer, toucher.','froid','ineg',12];
/* état d'un point du cordon selon réglages et geste */
function evalue(v){const I=ideal(),def=[];let r;
 if(proc==='mag')r=V.vf/I.vf;else if(proc==='mig')r=(50+V.pui)/100;else r=V.a/I.a;
 const [v1,v2]=VIT[proc],vm=(v1+v2)/2,u=V.u||0;
 const E=r*Math.pow(vm/Math.max(.5,v),.6)*(1+u*.03)*(proc==='alu'&&V.bal<65?1.1:1);
 if(E<.75)def.push('pene');
 if(E>(ep<=2?1.45:ep<=4?1.65:1.9))def.push('perc');else if(E>1.35)def.push('chaud');
 if(r>1.25||u>=3||v>v2*1.5)def.push('cani');
 if(u<=-3||r<.7)def.push('bombe');
 if((proc==='mag'||proc==='mig')&&(Math.abs(u)>=3||V.dist>=4))def.push('proj');
 if(proc==='arc'&&(V.dist>=4||r>1.35))def.push('proj');
 if(I.gaz!=null&&(V.gaz<I.gaz*.6||V.gaz>I.gaz*1.8))def.push('poro');
 else if(V.dist===5||Math.abs(V.ang-PR[proc][1])>20)def.push('poro');
 if(tig(proc)&&V.dist===1)def.push('incl');
 if(proc==='alu'){if(V.bal>80)def.push('oxyde');if(V.bal<65)def.push('elec');if(V.freq<80)def.push('arc_large')}
 return {E,def}}
function simu(m){
 const b=(a,k,n,on)=>`<button class="btn${on?' acc':' sec'}" data-${a}="${k}" aria-pressed="${on}">${n}</button>`;
 const cle=proc+'|'+ep;if(V.cle!==cle){V={cle};[...curseurs(),...GESTE].forEach(c=>V[c[0]]=c[5])}
 const cur=c=>`<label style="display:block;margin-top:8px"><b>${c[1]}</b> : <output id="o-${c[0]}"></output><input type="range" data-c="${c[0]}" min="${c[2]}" max="${c[3]}" step="${c[4]}" value="${V[c[0]]}" style="width:100%;height:36px"></label>`;
 const I=ideal(),rep=[];
 if(I.vf)rep.push('fil environ '+vg(I.vf)+' m/min ('+I.a+' A), tension du tableau');else if(I.pui)rep.push('puissance et tension du tableau du poste');else rep.push('environ '+I.a+' A');
 if(I.gaz!=null)rep.push('gaz environ '+I.gaz+' L/min');if(tig(proc))rep.push('post-gaz environ '+I.pg+' s, évanouissement quelques secondes');if(proc==='alu')rep.push('balance 75 %, fréquence 100 à 180 Hz');
 rep.push('torche inclinée d\'environ '+PR[proc][1]+'°, arc « bon »','avance '+vg(VIT[proc][0])+' à '+vg(VIT[proc][1])+' mm/s (repère du jeu)');
 m.innerHTML=`<h2>Simulateur</h2><p class="mut">1. Choisis. 2. Règle le poste. 3. Soude au doigt ou au stylet le long du joint, d'un bout à l'autre. C'est un jeu : sur le vrai poste, on fait toujours un essai sur une chute.</p>
 <div class="row">${Object.entries(PR).map(([k,p])=>b('p',k,p[0],k===proc)).join('')}</div>
 <div class="row">${b('j','bout','Bout à bout',joint==='bout')}${b('j','angle','Angle',joint==='angle')}<label for="sep"><b>Épaisseur</b></label><select id="sep">${EP.map(e=>`<option value="${e}"${e===ep?' selected':''}>${vg(e)} mm</option>`).join('')}</select></div>
 <div class="row">${b('h','d','Droitier',main==='d')}${b('h','g','Gaucher',main==='g')}<span class="mut">${main==='d'?'torche main droite':'torche main gauche'}${apport(proc)?', baguette '+(main==='d'?'main gauche':'main droite'):''}</span></div>
 <div class="card" style="margin-top:12px"><h3 style="margin-top:0">Le poste</h3>${curseurs().map(cur).join('')}<h3>Le geste (modifiable en soudant)</h3>${GESTE.map(cur).join('')}
 <div class="row"><button class="btn sec" id="aide">${aide?'Cacher':'Voir'} les valeurs indicatives</button></div>${aide?`<div class="exp">${rep.join(' · ')}</div>`:''}</div>
 <p style="margin:12px 0 6px"><b id="vit">Pose le doigt sur le point vert et avance.${apport(proc)?' De l\'autre main, touche la case Baguette.':''}</b></p>
 <canvas id="scv" style="width:100%;display:block;border-radius:10px;touch-action:none" aria-label="Pièce à souder"></canvas>
 ${apport(proc)?`<div style="display:flex;justify-content:${main==='d'?'flex-start':'flex-end'};margin-top:10px"><button id="bag" type="button" style="width:min(46%,230px);height:110px;border-radius:18px;border:2px dashed currentColor;background:none;color:inherit;font:600 1.05rem system-ui;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none">Baguette<br><small>toucher ici avec la main ${main==='d'?'gauche':'droite'}</small></button></div>`:''}
 <div class="row"><button class="btn acc" id="fin">Terminer et noter</button><button class="btn sec" id="raz">Nouvelle pièce</button></div><div id="bilan" role="status"></div>`;
 m.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{proc=x.dataset.p;simu(m)});
 m.querySelectorAll('[data-j]').forEach(x=>x.onclick=()=>{joint=x.dataset.j;simu(m)});
 m.querySelectorAll('[data-h]').forEach(x=>x.onclick=()=>{main=x.dataset.h;localStorage.setItem('soudure-main',main);simu(m)});
 m.querySelector('#sep').onchange=e=>{ep=+e.target.value;simu(m)};
 m.querySelector('#aide').onclick=()=>{aide=!aide;simu(m)};
 const montrer=()=>curseurs().concat(GESTE).forEach(c=>{const o=m.querySelector('#o-'+c[0]);o.textContent=c[0]==='dist'?DIST[V.dist]:vg((c[0]==='u'&&V.u>0?'+':'')+V[c[0]])+' '+c[6]});
 m.querySelectorAll('[data-c]').forEach(x=>x.oninput=()=>{V[x.dataset.c]=+x.value;montrer()});montrer();
 const cv=m.querySelector('#scv'),g=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=Math.round(Math.max(200,Math.min(300,W*.4)));
 cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px';
 const x0=W*.07,x1=W*.93,y0=H/2,mm=(x1-x0)/L;let pts=[],down=null,fini=false;
 /* droitier : on pousse de droite à gauche (à l'arc on tire, dans l'autre sens) */
 const versG=(main==='d')!==(proc==='arc'),xd=versG?x1:x0,xa=versG?x0:x1,cote=main==='d'?1:-1;
 let res=0,appuye=null,touches=[],T0=0,colleB=0,pollu=0,dern=null;
 const alea=(k,s)=>{const n=Math.sin(k*91.7+s*13.1)*43758.5;return n-Math.floor(n)};
 function dessin(){g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#1f2a36';g.fillRect(0,0,W,H);
  g.fillStyle='#8d99a8';g.fillRect(x0-6,H*.08,x1-x0+12,H*.84);
  if(joint==='angle'){g.fillStyle='#6f7b8a';g.fillRect(x0-6,H*.08,x1-x0+12,y0-H*.08);g.fillStyle='#55606e';g.fillRect(x0-6,y0-4,x1-x0+12,4)}else{g.fillStyle='#3a4450';g.fillRect(x0-6,y0-1.5,x1-x0+12,3)}
  const larg=p=>Math.max(5,Math.min(34,13*Math.pow(p.E,.9)));
  g.lineCap='round';
  /* ZAT : d'autant plus large que l'énergie est forte */
  for(const p of pts){if(!p.a)continue;g.strokeStyle='rgba(120,70,160,.30)';g.lineWidth=larg(p)+8+22*Math.min(2,p.E);g.beginPath();g.moveTo(...p.a);g.lineTo(p.x,p.y);g.stroke()}
  pts.forEach((p,k)=>{if(!p.a)return;const w=larg(p),d=p.def;
   if(d.includes('cani')){g.strokeStyle='#2b313a';g.lineWidth=w+6;g.beginPath();g.moveTo(...p.a);g.lineTo(p.x,p.y);g.stroke()}
   g.strokeStyle=d.includes('pene')?'#b98a5a':d.includes('chaud')||d.includes('perc')?'#c4621a':d.includes('oxyde')?'#8a8378':'#e0a15a';g.lineWidth=w;g.beginPath();g.moveTo(...p.a);g.lineTo(p.x,p.y);g.stroke()});
  let dist=0;pts.forEach((p,k)=>{if(!p.a)return;const w=larg(p),d=p.def;dist+=Math.hypot(p.x-p.a[0],p.y-p.a[1]);
   if(dist>6){dist=0;g.strokeStyle='rgba(255,235,200,.55)';g.lineWidth=1.5;g.beginPath();const an=Math.atan2(p.y-p.a[1],p.x-p.a[0]);g.arc(p.x,p.y,w*.42,an+2,an+4.3);g.stroke()}
   const rond=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
   if(d.includes('perc')&&alea(k,1)<.18)rond(p.x,p.y,w*.3,'#05070a');
   if(d.includes('poro')&&alea(k,2)<.45)rond(p.x+(alea(k,3)-.5)*w,p.y+(alea(k,4)-.5)*w,1+alea(k,5)*2.5,'#10141a');
   if(d.includes('proj')&&alea(k,6)<.4)rond(p.x+(alea(k,7)-.5)*60,p.y+(alea(k,8)-.5)*70,1+alea(k,9)*2,'#d9b27c');
   if(d.includes('oxyde')&&alea(k,10)<.4)rond(p.x+(alea(k,11)-.5)*w,p.y+(alea(k,12)-.5)*w,1.5,'#222');
   if(d.includes('incl')&&alea(k,13)<.12)rond(p.x,p.y,2.5,'#e8f0ff')});
  if(!pts.length){g.fillStyle='#2fbf7f';g.beginPath();g.arc(xd,y0,10,0,7);g.fill();g.fillStyle='#fff';g.font='13px system-ui';g.fillText('départ',versG?xd-36:xd-4,y0-16);g.fillText('arrivée',versG?xa-4:xa-44,y0-16)}
  if(down){g.strokeStyle='#d7dde5';g.lineCap='round';g.lineWidth=9;g.beginPath();g.moveTo(down.x+cote*8,down.y+6);g.lineTo(down.x+cote*55,down.y+48);g.stroke();
   if(appuye!=null||performance.now()-(touches[touches.length-1]||-1e9)<220){g.lineWidth=3;g.strokeStyle='#f4e3b0';g.beginPath();g.moveTo(down.x-cote*6,down.y+4);g.lineTo(down.x-cote*65,down.y+44);g.stroke()}}
  if(down){const R=g.createRadialGradient(down.x,down.y,1,down.x,down.y,28);R.addColorStop(0,'#fff');R.addColorStop(.3,'#ffd27a');R.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=R;g.beginPath();g.arc(down.x,down.y,28,0,7);g.fill()}}
 const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 /* une touche de baguette apporte une dose (environ 6 mm de cordon) ; l'appui continu en apporte 3 par seconde */
 const dose=q=>{if(!down){colleB+=q;return}if(performance.now()-T0<700||evalue(down.v||VIT[proc][0]).E<.75)colleB+=q;res+=q;if(res>3.5||V.dist===1){pollu+=q;res=Math.min(res,3.5)}dessin()};
 const bag=m.querySelector('#bag');
 if(bag){bag.onpointerdown=e=>{e.preventDefault();if(fini||appuye!=null)return;try{bag.setPointerCapture(e.pointerId)}catch(_){}if(down)touches.push(performance.now());dose(1);bag.style.background='rgba(240,140,46,.35)';appuye=e.pointerId;
   const tic=setInterval(()=>{if(appuye==null||!bag.isConnected)return clearInterval(tic);dose(.3)},100);bag.dataset.tic=tic};
  bag.onpointerup=bag.onpointercancel=e=>{if(e.pointerId!==appuye)return;clearInterval(+bag.dataset.tic);appuye=null;bag.style.background='none';setTimeout(dessin,240)};
  bag.oncontextmenu=e=>e.preventDefault()}
 cv.onpointerdown=e=>{if(fini||down)return;e.preventDefault();
  /* la paume est ignorée : large contact, ou loin de l'endroit où l'on en est */
  const [px,py]=pos(e),ou=dern||[xd,y0];if(e.pointerType==='touch'&&(e.width>70||e.height>70))return;if(Math.hypot(px-ou[0],py-ou[1])>60){m.querySelector('#vit').textContent=dern?'Repars de la fin du cordon.':'Pars du point vert.';return}
  if(!T0)T0=performance.now();try{cv.setPointerCapture(e.pointerId)}catch(_){}const [x,y]=pos(e);down={id:e.pointerId,x,y,t:performance.now(),v:null};dessin()};
 cv.onpointermove=e=>{if(!down||e.pointerId!==down.id)return;e.preventDefault();const [x,y]=pos(e),t=performance.now(),d=Math.hypot(x-down.x,y-down.y),dt=(t-down.t)/1000;if(d<3||dt<.03)return;
  const vi=d/mm/dt;down.v=down.v==null?vi:down.v*.75+vi*.25;const r=evalue(down.v),ec=Math.abs((y+down.y)/2-y0);
  if(ec>Math.max(14,H*.08))r.def.push('ecart');
  if(apport(proc)){res-=d/mm/6;res=Math.max(res,-2);if(res< -1)r.def.push('creux');else if(res>1.5)r.def.push('trop')}
  dern=[x,y];pts.push({a:[down.x,down.y],x,y,E:r.E,v:down.v,def:r.def,ec});Object.assign(down,{x,y,t});
  const [v1,v2]=VIT[proc];m.querySelector('#vit').textContent='Avance : '+vg(down.v.toFixed(1))+' mm/s — '+(down.v<v1*.8?'trop lent':down.v>v2*1.2?'trop vite':'bien');dessin()};
 cv.onpointerup=cv.onpointercancel=e=>{if(down&&e.pointerId===down.id){down=null;dessin()}};
 m.querySelector('#raz').onclick=()=>simu(m);
 m.querySelector('#fin').onclick=()=>{const B=m.querySelector('#bilan');
  /* longueur du joint réellement parcourue */
  const vu=new Set();let tot=0;const n={};let sE=0;
  for(const p of pts){const d=Math.hypot(p.x-p.a[0],p.y-p.a[1]);tot+=d;sE+=p.E*d;for(const k of p.def)n[k]=(n[k]||0)+d;for(let x=Math.min(p.a[0],p.x);x<=Math.max(p.a[0],p.x);x+=4)if(x>=x0&&x<=x1)vu.add(Math.round((x-x0)/8))}
  const couv=Math.min(1,vu.size/Math.max(1,Math.round((x1-x0)/8)));
  if(!tot||couv<.7){B.innerHTML='<div class="exp">Soude tout le joint, du départ à l\'arrivée, puis termine.</div>';return}
  fini=true;
  const vs=pts.map(p=>p.v),vm=vs.reduce((a,b)=>a+b,0)/vs.length,cv_=Math.sqrt(vs.reduce((a,b)=>a+(b-vm)**2,0)/vs.length)/vm;
  const L2=Object.entries(n).map(([k,d])=>[k,d/tot]).filter(x=>x[1]>.08);
  if(cv_>.5)L2.push(['irreg',1]);
  if(tig(proc)){if(V.ev<1)L2.push(['crat',1]);if(V.pg<ideal().pg*.5)L2.push(['gazfin',1])}
  if(apport(proc)){if(colleB>=1.5)L2.push(['collebag',1]);if(pollu>=1)L2.push(['poll',1]);
   const iv=touches.slice(1).map((t,i)=>t-touches[i]);if(iv.length>3){const mo=iv.reduce((a,b)=>a+b,0)/iv.length;if(Math.sqrt(iv.reduce((a,b)=>a+(b-mo)**2,0)/iv.length)/mo>.6)L2.push(['rythme',1])}}
  L2.sort((a,b)=>D[b[0]][5]*b[1]-D[a[0]][5]*a[1]);
  const note=Math.max(0,Math.round(100-L2.reduce((a,[k,f])=>a+D[k][5]*Math.min(1,.4+f),0))),E=sE/tot;
  const princ=L2[0],G=window.GESTES,coupe=G?(joint==='bout'?G.bout(princ?D[princ[0]][3]:'bon'):G.angle(princ?D[princ[0]][4]:'bon')):'';
  B.innerHTML=`<div class="card" style="margin-top:14px"><h3 style="margin-top:0">${note} / 100 — ${note>=80?'beau cordon !':note>=50?'à améliorer':'à refaire'}</h3><div style="max-width:320px">${coupe}</div>
   <p><b>ZAT ${E<.85?'étroite':E<1.2?'moyenne':'large'}</b> (bande violette) : ${E<.85?'peu d\'énergie, attention à la pénétration.':E<1.2?'énergie raisonnable.':'trop d\'énergie, baisser les ampères ou avancer plus vite.'}</p>
   ${L2.length?L2.map(([k,f])=>`<p><b>${D[k][0]}</b>${['irreg','crat','gazfin','collebag','poll','rythme'].includes(k)?'':' ('+Math.round(f*100)+' % du cordon)'}<br>Cause : ${D[k][1]}<br>À corriger : ${D[k][2]}</p>`).join(''):'<p>Aucun défaut : réglages et geste réguliers. Essaie une autre épaisseur ou un autre procédé.</p>'}</div>`;
  if(window.RP){if(note>=60)RP.juste&&RP.juste()}
  B.scrollIntoView({block:'start',behavior:'smooth'})};
 dessin()}
window.simu=simu;
})();
