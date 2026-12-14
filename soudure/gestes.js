/* Onglet « Gestes et réglages » : gestes animés, qualité du cordon, réglages par épaisseur.
   Gestes : pratique d'atelier, à faire valider par un formateur. Chiffres : sources citées en bas de page. */
(()=>{
const P={
 mig:{nom:'MIG (131)',gaz:'Argon (gaz neutre) : aluminium, cuivre',ang:12,sens:1,mv:'droit',torche:'Pistolet',
  t:['Pousser : la buse regarde vers l\'avant, penchée de 10 à 15°. Sur alu, ne pas tirer (soudure sale et poreuse).','Fil qui dépasse court (environ 10 mm), distance constante.','Vitesse régulière : le fil attaque l\'avant du bain.','Passe droite ; léger zigzag pour élargir.']},
 mag:{nom:'MAG (135)',gaz:'Argon + CO2, ou CO2 : acier',ang:15,sens:1,mv:'zigzag',torche:'Pistolet',
  t:['Pousser, buse penchée d\'environ 15° (souvent en tirant avec un fil fourré à laitier).','Fil qui dépasse d\'environ 10 mm, sans le laisser s\'allonger.','Bruit de « friture » régulier = bons réglages.','Léger zigzag, petit arrêt sur chaque bord ; l\'arc reste à l\'avant du bain.']},
 tiga:{nom:'TIG avec apport (141)',gaz:'Argon',ang:15,sens:1,mv:'droit',torche:'Torche TIG',apport:1,
  t:['Torche à 70–80° de la tôle, en poussant.','Former le bain, puis tremper la baguette (à environ 15° de la tôle) à l\'avant du bain : une goutte, on retire, on avance.','La baguette reste dans le gaz ; l\'électrode ne touche ni le bain ni la baguette.','Arc court. Garder la torche en fin de cordon pendant le gaz de post-débit.']},
 tig:{nom:'TIG sans apport (142)',gaz:'Argon',ang:15,sens:1,mv:'ronds',torche:'Torche TIG',
  t:['Torche à 70–80° de la tôle, arc très court.','Bords parfaitement jointifs, sans jeu : on ne fait que fondre les deux bords.','Avancer régulièrement, petits cercles si le joint est large.','Réservé aux tôles fines (angles extérieurs, bords relevés).']},
 arc:{nom:'Arc, électrode enrobée (111)',gaz:'Pas de gaz : l\'enrobage protège (laitier)',ang:20,sens:-1,mv:'droit',torche:'Porte-électrode',arc:1,
  t:['Tirer : avec du laitier, on tire. Électrode penchée de 15 à 30° vers le sens d\'avance.','Arc court (à peu près le diamètre de l\'électrode).','Descendre la main à mesure que l\'électrode raccourcit.','Laisser refroidir, piquer le laitier avec des lunettes, brosser.']}};
/* ---------- coupes de cordons ---------- */
const M='#8d99a8',S='#f08c2e',N='#141a22';
const svg=(x,l)=>`<svg viewBox="0 0 200 100" role="img" aria-label="${l}" style="width:100%;height:auto">${x}</svg>`;
const poly=(p,c)=>`<path d="${p}" fill="${c}" stroke="${N}" stroke-width="1.2" stroke-linejoin="round"/>`;
function bout(d){const g=poly('M5 45H80L97 75H5Z',M)+poly('M195 45H120L103 75H195Z',M);
 const bon='M80 45Q100 34 120 45L103 75Q100 80 97 75Z';
 const x={bon:poly(bon,S),
  pene:poly('M80 45Q100 34 120 45L109 63Q100 68 91 63Z',S),
  colle:poly(bon,S)+`<path d="M80 45L97 75" stroke="${N}" stroke-width="4"/>`,
  cani:poly('M76 52Q78 44 86 45Q100 34 114 45Q122 44 124 52L103 75Q100 80 97 75Z',S)+`<path d="M70 45Q78 56 84 46M130 45Q122 56 116 46" fill="none" stroke="${N}" stroke-width="2"/>`,
  poro:poly(bon,S)+[[93,52,3.5],[106,58,2.5],[100,45,4],[101,68,2]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${N}"/>`).join(''),
  froid:poly('M82 45Q84 16 100 16Q116 16 118 45L108 58Q100 62 92 58Z',S),
  chaud:poly('M68 45Q82 56 100 56Q118 56 132 45L103 75Q112 96 100 96Q88 96 97 75Z',S),
  fiss:poly(bon,S)+`<path d="M100 40l-4 9 7 8-6 9 3 10" fill="none" stroke="${N}" stroke-width="2.5"/>`};
 return svg(g+x[d],'Coupe d\'une soudure bout à bout')}
function angle(d){const g=poly('M5 72H195V95H5Z',M)+poly('M45 5H70V72H45Z',M);
 const x={bon:poly('M70 36Q82 60 106 72H70Z',S),
  bombe:poly('M70 36Q112 34 106 72H70Z',S),
  cani:poly('M70 40Q84 62 106 72H70Z',S)+`<path d="M70 26Q58 36 70 43" fill="${S}" stroke="none"/><path d="M70 26Q58 36 70 43" fill="#fff" stroke="${N}" stroke-width="1.5"/>`,
  ineg:poly('M70 58Q96 62 130 72H70Z',S),
  racine:poly('M70 36Q82 60 106 72H84Q86 60 70 56Z',S),
  poro:poly('M70 36Q82 60 106 72H70Z',S)+[[76,62,3],[85,67,2.5],[75,50,2]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${N}"/>`).join('')};
 return svg(g+x[d],'Coupe d\'une soudure d\'angle')}
const Q=[
 ['bon','Bon cordon','Bien mouillé sur les deux bords, légèrement bombé, racine fondue, vagues régulières.','',''],
 ['pene','Manque de pénétration','La racine n\'est pas fondue sur toute l\'épaisseur.','Intensité trop faible, avance trop rapide, pas de jeu ou de chanfrein.','Plus d\'intensité, préparer le joint (chanfrein, jeu).'],
 ['colle','Collage (manque de fusion)','Le métal est posé sur le bord sans le fondre.','Poste trop froid, bain qui passe devant l\'arc, mauvais angle.','Garder l\'arc à l\'avant du bain, viser les bords.'],
 ['cani','Caniveau','Sillon creusé au bord du cordon.','Intensité ou tension trop forte, avance trop rapide, mauvais angle.','Baisser un peu, marquer un arrêt sur les bords.'],
 ['poro','Porosités','Petits trous (bulles de gaz).','Gaz coupé ou courant d\'air, buse bouchée, pièce sale ou humide, électrode humide.','Vérifier le gaz et la buse, nettoyer, sécher.'],
 ['froid','Trop froid','Cordon haut, étroit, « posé », peu pénétré.','Intensité ou vitesse de fil trop faible.','Augmenter le réglage, essayer sur une chute.'],
 ['chaud','Trop chaud','Cordon large et affaissé, goutte qui traverse, perçage.','Intensité trop forte, avance trop lente.','Baisser, avancer plus vite, souder par points sur tôle fine.'],
 ['fiss','Fissure','Le défaut le plus grave : jamais acceptable.','Refroidissement trop rapide, bridage, mauvais métal d\'apport, cratère de fin.','Remplir le cratère, prévenir le formateur, meuler et refaire.']];
const A=[
 ['bon','Bonne soudure d\'angle','Deux côtés égaux, raccords doux, racine fondue. Torche à 45° entre les deux tôles.'],
 ['bombe','Trop bombée','Trop froid ou avance trop lente.'],
 ['ineg','Côtés inégaux','Torche mal orientée : revenir à 45° et viser le coin.'],
 ['cani','Caniveau sur la tôle verticale','Trop chaud ou torche trop dirigée vers la verticale.'],
 ['racine','Racine non fondue','Torche trop loin du coin, avance trop rapide, intensité faible.'],
 ['poro','Porosités','Gaz, buse ou propreté.']];
/* ---------- réglages ---------- */
const EP=[1,1.5,2,3,4,5,6,8];
const v=t=>String(t).replace('.',',');
function regl(p,t,alu){const a=Math.min(Math.round(t*4)*10,250),L=[];
 if(p==='mig')return {l:[['Matière','Aluminium, à partir d\'environ 2 mm'],['Gaz','Argon 100 %, environ 9 à 14 L/min'],['Fil','ER4043 ou ER5356 (selon l\'alliage)'],['Geste','Pousser, 10 à 15°'],['Intensité, vitesse de fil, tension','Tableau affiché sur le poste (pas de chiffre général fiable)']]};
 if(p==='mag'){const d=a<=80?[0.6,.0889]:a<=145?[0.8,.0508]:a<=180?[1.0,.0406]:[1.2,.0254];
  L.push(['Intensité de départ','environ '+a+' A'],['Fil',v(d[0])+' mm'],['Vitesse de fil','environ '+v((a*d[1]).toFixed(1))+' m/min'],['Tension','tableau du poste, puis ajuster au bruit et au cordon'],['Gaz','Argon + CO2 (ou CO2), environ 10 L/min'])}
 else if(p==='tiga'||p==='tig'){if(p==='tig'&&t>3)return {l:[['Sans apport','Au-delà de 3 mm, ajouter du métal d\'apport et préparer le joint']]};
  const I=Math.min(Math.round(t*(alu?4:3))*10,250),tab=alu?[[90,1.6],[150,2.4],[200,3.2],[350,4.0]]:[[80,1.0],[140,1.6],[230,2.4],[330,3.2]],d=tab.find(x=>I<=x[0])[1];
  L.push(['Courant',alu?'alternatif (AC)':'continu (DC), pince sur la pièce au +'],['Intensité de départ','environ '+I+' A'],['Électrode tungstène',v(d.toFixed(1))+' mm, '+(alu?'cériée (grise)':'lanthane 2 % (bleue)')],['Gaz',alu?'Argon, 7 à 10 L/min':'Argon, '+(I<80?'5 à 6':I<140?'6 à 7':I<230?'7 à 8':'8 à 10')+' L/min']);
  if(alu)L.push(['Balance AC','75 % (entre 60 et 80 %) : baisser si des points noirs apparaissent'],['Fréquence AC','100 à 180 Hz : plus haut = arc plus étroit']);
  if(p==='tiga')L.push(['Baguette','un peu plus fine que la tôle'])
  const pg=[[25,4],[50,8],[75,9],[100,10],[125,11],[150,13],[200,15],[250,25]].find(x=>I<=x[0])[1];
  L.push(['Pré-gaz','0 à 2 s (plus long si la torche est longue)'],['Montée du courant','0 à 5 s : courte sur tôle fine'],['Évanouissement','0 à 10 s : descendre doucement pour fermer le cratère'],['Post-gaz','environ '+pg+' s'],['Pulsé (si le poste l\'a)','0,2 à 20 Hz, courant froid à 20–70 % du courant de soudage'])}
 else{const e=t<2?['1,6','voir la boîte']:t<3?['2,0','50 à 70 A']:t<5?['2,5','60 à 85 A']:t<8?['3,2','90 à 130 A']:['3,2 à 4,0','90 à 170 A'];
  L.push(['Électrode rutile',e[0]+' mm'],['Intensité',e[1]],['Tension','réglée par le poste (rien à faire)'],['Polarité','celle écrite sur la boîte'])}
 if(t>=5&&p!=='arc')L.push(['Attention','Forte épaisseur : chanfrein et plusieurs passes, avec le formateur']);
 if(t>=5&&p==='arc')L.push(['Attention','Chanfrein et plusieurs passes']);
 return {l:L}}
/* ---------- animation ---------- */
let id=0;
function anime(cv,p){const n=++id,g=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=Math.round(Math.max(260,Math.min(380,W*.62)));
 cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px';const t0=performance.now();
 const c=P[p],dir=c.sens>0?1:-1,y=H*.5,x0=c.sens>0?W*.18:W*.82,course=W*.64,txt=(s,x,yy,col)=>{g.fillStyle=col||'#c8d0da';g.font='13px system-ui,sans-serif';g.fillText(s,x,yy)};
 const trait=(a,b,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const f=now=>{if(n!==id||!cv.isConnected)return;const T=((now-t0)/1000)%8,u=Math.min(1,T/7),x=x0+dir*course*u;
  g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#1f2a36';g.fillRect(0,0,W,H);
  /* vue de côté */
  txt('Vu de côté',10,18);g.fillStyle=M;g.fillRect(W*.08,y,W*.84,22);
  g.fillStyle=S;g.beginPath();g.moveTo(x0,y);for(let k=0;k<=course*u;k+=6)g.quadraticCurveTo(x0+dir*(k+3),y-9,x0+dir*Math.min(k+6,course*u),y);g.fill();
  if(c.arc){g.fillStyle='#565b63';g.fillRect(Math.min(x0,x-dir*26),y-12,Math.max(0,Math.abs(x-x0)-26),6)}
  /* penché : en poussant le corps reste derrière, en tirant il part devant */
  const incl=c.ang*Math.PI/180,ux=-c.sens*dir*Math.sin(incl),uy=-Math.cos(incl);
  const trempe=c.apport?Math.max(0,Math.sin(T*5)):0,arcL=c.arc?9:c.apport||p==='tig'?11:14;
  const tip=[x+ux*arcL,y-4+uy*arcL],pt=d=>[tip[0]+ux*d,tip[1]+uy*d];
  const R=g.createRadialGradient(x,y-4,1,x,y-4,30);R.addColorStop(0,'#fff');R.addColorStop(.25,'#ffd27a');R.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=R;g.beginPath();g.arc(x,y-4,30*(.9+.1*Math.sin(T*40)),0,7);g.fill();
  if(c.arc){const L=Math.max(18,y*.62*(1-.65*u));trait(tip,pt(L),'#b9a98c',9);trait(pt(L),pt(L+16),'#d8dde3',4);trait(pt(L+14),pt(L+44),'#c0392b',16)}
  else{trait(tip,pt(y*.22),c.torche==='Pistolet'?'#d8a45a':'#9aa4b0',c.torche==='Pistolet'?3:4);trait(pt(y*.2),pt(y*.34),'#b56a3a',18);trait(pt(y*.34),pt(y*.66),'#11161d',16);
   if(c.torche==='Pistolet')trait(tip,[x,y-4],'#ffd27a',2)}
  if(c.apport){const d=30-24*trempe,a=[x+dir*(d),y-5-d*.27];trait(a,[a[0]+dir*W*.2,a[1]-W*.2*.27],'#dfe5ec',4);txt('baguette',Math.max(8,Math.min(W-70,a[0]+dir*W*.14-30)),a[1]-W*.075)}
  txt((c.sens>0?'On pousse':'On tire')+' · '+c.torche,Math.max(10,W-200),18,'#ffb347');
  trait([W*.5-34*dir,y+36],[W*.5+34*dir,y+36],'#ffb347',3);trait([W*.5+34*dir,y+36],[W*.5+24*dir,y+30],'#ffb347',3);trait([W*.5+34*dir,y+36],[W*.5+24*dir,y+42],'#ffb347',3);
  /* vue de dessus : le mouvement de la main */
  const b=H-H*.17,amp=H*.07;txt('Vu de dessus : le mouvement ('+(c.mv==='droit'?'ligne droite':c.mv==='zigzag'?'petit zigzag':'petits cercles')+')',10,b-amp-16);
  g.fillStyle=M;g.fillRect(W*.08,b-amp-6,W*.84,amp+5);g.fillRect(W*.08,b+1,W*.84,amp+5);
  g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();let q=[x0,b];
  for(let k=0;k<=course*u;k+=2){const X=x0+dir*k;q=c.mv==='droit'?[X,b]:c.mv==='zigzag'?[X,b+Math.sin(k/7)*amp*.8]:[X+Math.cos(k/5)*7,b+Math.sin(k/5)*amp*.7];k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}
  g.stroke();g.fillStyle='#ffd27a';g.beginPath();g.arc(q[0],q[1],6,0,7);g.fill();
  requestAnimationFrame(f)};
 requestAnimationFrame(f)}
/* ---------- page ---------- */
let proc='mag',part='g',ep=3,alu=false;
function courbe(){const t=(x,y,m,a)=>`<text x="${x}" y="${y}" font-size="11" fill="currentColor" text-anchor="${a||'middle'}">${m}</text>`;
 return `<svg viewBox="0 0 340 170" role="img" aria-label="Courbe du courant en TIG" style="width:100%;height:auto"><path d="M20 140H325M20 140V20" stroke="currentColor" fill="none"/>
 <rect x="22" y="128" width="296" height="10" fill="#5aa9e6" opacity=".5"/><path d="M62 140L62 120L110 45${[0,1,2,3,4].map(k=>`H${122+k*24}V75H${134+k*24}V45`).join('')}H235L285 120V140" stroke="#f08c2e" stroke-width="3" fill="none"/>
 ${t(8,16,'A','start')}${t(42,115,'Pré-gaz')}${t(72,80,'Montée','middle')}${t(172,36,'Intensité de soudage')}${t(172,92,'courant froid (pulsé)')}${t(276,70,'Évanouissement')}${t(303,115,'Post-gaz')}${t(170,157,'Temps  —  en bleu : le gaz coule')}</svg>`}
window.GESTES={bout,angle};
window.gestes=function(m){
 const b=(attr,k,n,on)=>`<button class="btn${on?' acc':' sec'}" data-${attr}="${k}" aria-pressed="${on}">${n}</button>`;
 const procs=()=>`<div class="row">${Object.entries(P).map(([k,c])=>b('p',k,c.nom,k===proc)).join('')}</div>`;
 const fiche=(img,t,x)=>`<div class="card">${img}<h3 style="margin-top:8px">${t}</h3>${x}</div>`;
 let h=`<h2>Gestes et réglages</h2><p class="mut">Protections d'abord : cagoule, gants, vêtements couvrants, aspiration des fumées. Ces repères ne remplacent pas le formateur.</p><div class="row">${b('s','g','Le geste',part==='g')}${b('s','q','La qualité',part==='q')}${b('s','r','Les réglages',part==='r')}</div>`;
 if(part==='g')h+=procs()+`<div class="card" style="margin-top:14px;padding:8px"><canvas id="gcv" style="width:100%;display:block;border-radius:8px"></canvas></div><div class="card" style="margin-top:12px"><h3 style="margin-top:0">${P[proc].nom}</h3><p><b>Gaz :</b> ${P[proc].gaz}</p><ul>${P[proc].t.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
 else if(part==='q')h+=`<h3>Bout à bout (coupe)</h3><div class="grid">${Q.map(q=>fiche(bout(q[0]),q[1],`<p>${q[2]}</p>${q[3]?`<p><b>Cause :</b> ${q[3]}</p><p><b>Remède :</b> ${q[4]}</p>`:''}`)).join('')}</div><h3>Soudure d'angle (coupe)</h3><div class="grid">${A.map(q=>fiche(angle(q[0]),q[1],`<p>${q[2]}</p>`)).join('')}</div>`;
 else h+=procs()+(proc[0]==='t'?`<div class="row">${b('m','0','Acier, inox (continu)',!alu)}${b('m','1','Aluminium (alternatif)',alu)}</div>`:'')+`<div class="row"><label for="gep"><b>Épaisseur de la tôle</b></label><select id="gep">${EP.map(e=>`<option value="${e}"${e===ep?' selected':''}>${v(e)} mm</option>`).join('')}</select></div><div class="exp"><b>Valeurs indicatives, à ajuster selon le poste.</b> Toujours essayer sur une chute de la même épaisseur.</div><div class="card" style="margin-top:12px"><table>${regl(proc,ep,alu).l.map(l=>`<tr><th>${l[0]}</th><td>${l[1]}</td></tr>`).join('')}</table></div>${proc[0]==='t'?`<div class="card" style="margin-top:12px"><h3 style="margin-top:0">La courbe du courant</h3>${courbe()}</div>`:''}
 <h3>Sources des chiffres</h3><ul class="src-l"><li><a href="https://www.millerwelds.com/resources/article-library/mig-welding-setting-the-correct-parameters" target="_blank" rel="noopener">Miller : intensité selon l'épaisseur (environ 40 A par mm), diamètre et vitesse de fil</a></li><li><a href="https://asset.conrad.com/media10/add/160267/c1/-/gl/000819348ML01/navodila-za-uporabo-819348-varilni-inverter-za-tig-postopek-gys-tig-200-dc-hf-fv-5-200a-011540.pdf" target="_blank" rel="noopener">Notice GYS TIG : 30 A par mm (continu), 40 A par mm (alternatif), courbe, post-gaz, pulsé</a></li><li><a href="https://www.millerwelds.com/resources/article-library/guide-to-tig-welding-basics" target="_blank" rel="noopener">Miller : TIG aluminium (fréquence, électrode, gaz)</a> et <a href="https://www.millerwelds.com/resources/article-library/how-to-implement-ac-balance-control-for-aluminum-welding" target="_blank" rel="noopener">balance</a></li><li><a href="https://www.millerwelds.com/resources/article-library/how-to-successfully-mig-weld-aluminum-guide" target="_blank" rel="noopener">Miller : MIG aluminium</a></li><li><a href="https://userdoc.kemppi.com/om/mastertig/fr/content/topics/e_technical-data-and-ordering/tig-guide-tables.htm" target="_blank" rel="noopener">Kemppi : tungstène et débit de gaz en TIG</a></li><li><a href="https://ch-delivery.lincolnelectric.com/api/public/content/0da50abfeefb46cb8ef91699a869501a" target="_blank" rel="noopener">Lincoln Electric : électrodes selon l'épaisseur</a> et <a href="https://prodcd.lincolnelectric.com/fr-FR/Products/lincoln6013_smaw" target="_blank" rel="noopener">intensités de l'électrode rutile</a></li></ul>`;
 m.innerHTML=h;
 m.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{part=x.dataset.s;window.gestes(m)});
 m.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{alu=x.dataset.m==='1';window.gestes(m)});
 m.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{proc=x.dataset.p;window.gestes(m)});
 const s=m.querySelector('#gep');if(s)s.onchange=()=>{ep=+s.value;window.gestes(m)};
 const cv=m.querySelector('#gcv');if(cv)anime(cv,proc);else id++};
})();
