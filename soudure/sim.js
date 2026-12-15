/* Onglet « Simulateur » : régler le poste, souder au doigt, voir les défauts. Jeu d'entraînement : les repères
   reprennent les valeurs indicatives de gestes.js ; les vitesses d'avance sont des repères du jeu. */
(()=>{
const PR={mag:['MAG (135)',15],mig:['MIG alu (131)',12],tiga:['TIG avec apport',15],tig:['TIG sans apport',15],alu:['TIG alu (AC)',15],arc:['Arc (111)',20]};
const VIT={mag:[4,8],mig:[5,10],tiga:[1.5,3.5],tig:[2,4],alu:[2,4],arc:[2,4.5]}; /* mm/s */
const EP=[1,1.5,2,3,4,5,6,8,10,12];
const vg=t=>String(t).replace('.',',');
const tig=p=>p==='tig'||p==='tiga'||p==='alu';
let proc='mag',joint='bout',ep=3,V={},aide=false,L=100,main=localStorage.getItem('soudure-main')==='d'?'d':'g',guide=localStorage.getItem('soudure-guide')||'non',masse={pose:true,u:0,y:0,serre:true};
let piece='tole',posit='PA',mat='acier',envers=false,prep='droit',gap=1.5,talon=1.5,teinte=9,sensi=3,retard=.5;
const POS={PA:'PA (1G) tube tourné',PC:'PC (2G) cordon horizontal',PH:'PH (5G) montante',PJ:'PJ (5G) descendante','H-L045':'H-L045 (6G) incliné'};
const apport=p=>p==='tiga'||p==='alu';
const coefFil=a=>a<=80?.0889:a<=145?.0508:a<=180?.0406:.0254;
function ideal(){const t=ep,a=Math.min(Math.round(t*4)*10,250);
 if(proc==='mag')return {vf:Math.round(a*coefFil(a)*2)/2,a,u:0,gaz:10};
 if(proc==='mig')return {pui:50,u:0,gaz:12};
 if(proc==='arc'){const e=t<2?40:t<3?60:t<5?72:t<8?110:130;return {a:e,gaz:null}}
 const I=Math.min(Math.round(t*(proc==='alu'?4:3))*10,250);
 return {a:I,pgz:.5,mon:1,courant:proc==='alu'?'AC':'DC',gaz:proc==='alu'?9:I<80?6:I<140?7:I<230?8:9,pg:[[25,4],[50,8],[75,9],[100,10],[125,11],[150,13],[200,15],[250,25]].find(x=>I<=x[0])[1],ev:3,bal:75,freq:120}}
/* curseurs : [clé, nom, min, max, pas, départ, unité] */
function curseurs(){const c=[];
 if(proc==='mag')c.push(['vf','Vitesse de fil',2,14,.5,4,'m/min'],['u','Tension (écart au tableau du poste)',-5,5,1,0,''],['gaz','Gaz (débit au détendeur)',0,25,1,0,'L/min']);
 else if(proc==='mig')c.push(['pui','Puissance (50 = tableau du poste)',0,100,5,30,''],['u','Tension (écart au tableau)',-5,5,1,0,''],['gaz','Gaz (débit au détendeur)',0,25,1,0,'L/min']);
 else if(proc==='arc')c.push(['a','Intensité',30,200,5,50,'A']);
 else{c.push(['a',V.imp?'Courant de crête':'Intensité',10,260,5,50,'A'],['gaz','Gaz (débit au détendeur)',0,20,1,0,'L/min'],['pgz','Pré-gaz',0,2,.5,.5,'s'],['mon','Montée',0,5,.5,1,'s'],['ev','Descente',0,10,1,3,'s'],['pg','Post-gaz',0,25,1,2,'s']);
  if(V.imp)c.push(['ib','Courant de base',10,90,5,50,'%'],['fp','Fréquence des impulsions',.5,20,.5,2,'Hz']);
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
D.masse=['Arc instable : masse mal mise','Pince de masse mal serrée ou posée loin de la pièce.','Poser la pince sur la pièce, près du joint, sur métal propre, et la serrer.','froid','ineg',20];
D.courant=['Mauvais courant (AC / DC)','En TIG : alu en courant alternatif (AC), acier et inox en continu (DC).','Changer le sélecteur AC / DC sur le poste.','poro','racine',40];
D.pregaz=['Piqûre au départ','Pas de pré-gaz : le début du cordon n\'est pas protégé.','Mettre un court pré-gaz.','poro','poro',6];
D.rythme=['Apport irrégulier','Les touches de baguette ne sont pas espacées régulièrement.','Prendre un rythme : avancer, toucher, avancer, toucher.','froid','ineg',12];
D.coup=['Coup d\'arc : masque trop clair','Teinte trop claire ou sensibilité trop basse : les yeux sont brûlés par les UV.','Monter la teinte (et la sensibilité) avant de souder. En cas de douleur, consulter.','bon','bon',30];
D.prepa_pene=['Manque de pénétration : pas de chanfrein','Tôle épaisse soudée bords droits : la racine ne fond pas.','Chanfreiner en V (ou X) avec un écartement et un talon.','pene','racine',40];
D.prepa_perc=['Percement à la racine','Écartement trop grand ou talon trop fin.','Écartement 2 à 3 mm, talon 1 à 2 mm.','chaud','cani',30];
D.prepa_colle=['Manque de fusion à la racine','Écartement trop petit ou talon trop haut.','Ouvrir l\'écartement, réduire le talon.','colle','racine',35];
D.gravite=['Bain qui s\'affaisse (position)','Trop d\'énergie au plafond ou en corniche : le métal tombe.','Baisser l\'intensité, arc court, avancer un peu plus vite.','chaud','cani',25];
D.descente=['Collage en descendante','Trop lent en descendant : le bain passe devant l\'arc.','Avancer plus vite en descendante.','colle','racine',25];
D.envers=['Racine brûlée : pas de gaz envers','Inox soudé sans argon à l\'intérieur du tube.','Remplir le tube d\'argon avant la racine.','poro','racine',35];
/* état d'un point du cordon selon réglages et geste */
const aeff=()=>V.a*(V.imp?.5+.5*V.ib/100:1);
function evalue(v){const I=ideal(),def=[];let r;
 if(proc==='mag')r=V.vf/I.vf;else if(proc==='mig')r=(50+V.pui)/100;else r=aeff()/I.a;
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
/* guide du geste, en mm : [avance, écart au joint] */
const PAS=6,AMP=2.5;
function chemin(L){const g=[];for(let t=0;t<=L+.01;t+=.3){const a=t/PAS*2*Math.PI;
  if(guide==='zig')g.push([t,AMP*(2/Math.PI)*Math.asin(Math.sin(a))]);else if(guide==='cro')g.push([t+1.4*Math.cos(a)**2,AMP*Math.sin(a)]);else g.push([t,0])}return g}
function css(){if(document.getElementById('sim-css'))return;const s=document.createElement('style');s.id='sim-css';s.textContent=
`.poste{background:linear-gradient(#3a4049,#23272e);color:#fff;border-radius:14px;padding:12px;margin-top:12px;border:3px solid #111}
.poste h3{margin:0 0 8px;color:#f0a44e;font-size:1rem;letter-spacing:.06em}
.boutons{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.bouton{width:132px;text-align:center}.bouton small{display:block;min-height:2.6em;line-height:1.3;color:#cfd6e0}
.lcd{font:700 1.2rem ui-monospace,monospace;background:#06130b;color:#59f08a;border-radius:6px;padding:3px 0;margin:4px 0}
.bouton svg{width:70px;height:70px;touch-action:none;cursor:grab}
.pm button{width:48px;height:40px;border:0;border-radius:8px;background:#4b525d;color:#fff;font-size:1.3rem;margin:0 3px}
.prises{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin-top:10px}.prises i{display:inline-block;width:18px;height:18px;border-radius:50%;border:4px solid #888;background:#000;vertical-align:middle;margin-right:6px}
#atelier{position:fixed;inset:0;z-index:2147483000;background:#12181f;color:#fff;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overscroll-behavior:none}
#atelier .haut,#atelier .bas{display:flex;gap:8px;align-items:center;padding:6px 8px;flex-wrap:wrap}
#atelier #vit{flex:0 0 100%;height:2.7em;line-height:1.35;overflow:hidden;font-weight:700}#atelier button{min-height:44px;border-radius:10px;border:1px solid #8793a3;background:#2a333f;color:#fff;padding:0 12px;font:600 .95rem system-ui}
#atelier canvas{flex:1 1 0;min-height:0;width:100%;display:block;touch-action:none}
#atelier #bag{width:min(44vw,260px);height:104px;border:3px dashed #f4e3b0;touch-action:none}
#atelier label{font-size:.85rem;flex:1;min-width:130px}#atelier input[type=range]{width:100%;height:30px}
.facade{background:linear-gradient(#4a5058,#2a2e35 40%,#23272e);color:#fff;border-radius:16px;padding:12px;margin-top:12px;border:3px solid #0d0f12;box-shadow:inset 0 2px 0 rgba(255,255,255,.12),0 6px 14px rgba(0,0,0,.35)}
.f-top{display:flex;align-items:center;gap:10px;padding-bottom:8px;border-bottom:2px solid #15181d;margin-bottom:10px}.f-logo{font:800 1rem system-ui;letter-spacing:.14em;color:#f0a44e}.f-mod{flex:1;text-align:right;color:#cfd6e0;font-weight:600;font-size:.9rem}
.led{display:inline-block;width:10px;height:10px;border-radius:50%;background:#3a2020;border:1px solid #111;margin-right:6px;vertical-align:middle}.led.on{background:#3ddc6a;box-shadow:0 0 8px #3ddc6a}
.f-mid{display:flex;gap:12px;flex-wrap:wrap;align-items:stretch}
.f-aff{flex:1 1 200px;min-width:190px;background:#1a0705;border:3px solid #0a0a0a;border-radius:10px;padding:10px 12px;box-shadow:inset 0 0 18px #000;display:flex;flex-direction:column;justify-content:center}
.f-l1{font:700 2.1rem ui-monospace,Consolas,monospace;color:#ff5a3c;text-shadow:0 0 10px #ff3b1c;letter-spacing:.06em;min-height:1.3em}.f-l2{font:600 .85rem ui-monospace,Consolas,monospace;color:#ff9a7a;margin-top:4px}
.f-sel{flex:1 1 150px;display:grid;grid-template-columns:1fr 1fr;gap:4px}.f-sel small{grid-column:1/3;color:#9aa5b3;letter-spacing:.12em;font-size:.7rem}
.f-sel button{min-height:40px;font-size:.8rem;text-align:left;border-radius:8px;border:1px solid #1a1d22;background:#3a4049;color:#e6ebf2;padding:0 10px;font:600 .88rem system-ui}.f-sel button.on{background:#555d68;color:#fff}
.facade .boutons{margin-top:12px}.f-courbe{margin-top:12px}
.f-courbe{margin-top:12px}.f-courbe small{display:block;color:#9aa5b3;font-size:.72rem;letter-spacing:.06em;margin-bottom:4px}.f-courbe svg{width:100%;height:auto;max-height:210px;display:block;touch-action:none;border:2px solid #0a0a0a;border-radius:10px}
`;document.head.appendChild(s)}
const amperes=()=>{const I=ideal();return proc==='mig'?Math.min(250,ep*40):(V.a||I.a||100)};
const teinteIdeale=()=>{const a=amperes();return a<50?10:a<150?11:12};
const passes=()=>joint==='bout'&&prep!=='droit'?(ep<=4?1:ep<=8?2:3):1;
function simu(m){css();
 const b=(a,k,n,on)=>`<button class="btn${on?' acc':' sec'}" data-${a}="${k}" aria-pressed="${on}">${n}</button>`;
 const cle=proc+'|'+ep;if(V.cle!==cle){V={cle,courant:'DC',imp:0};[...curseurs(),...GESTE].forEach(c=>V[c[0]]=c[5])}
 const I=ideal(),rep=[];
 if(I.vf)rep.push('fil environ '+vg(I.vf)+' m/min ('+I.a+' A), tension du tableau');else if(I.pui)rep.push('puissance et tension du tableau du poste');else rep.push('environ '+I.a+' A');
 if(I.gaz!=null)rep.push('gaz environ '+I.gaz+' L/min');if(tig(proc))rep.push((proc==='alu'?'courant AC':'courant DC')+', pré-gaz 0,5 s, post-gaz environ '+I.pg+' s, descente quelques secondes');if(proc==='alu')rep.push('balance 75 %, fréquence 100 à 180 Hz');
if(joint==='bout')rep.push(ep<=4?'bords droits, écartement environ '+vg(Math.min(2,ep/2))+' mm':ep<10?'V, écartement 2 à 3 mm, talon 1 à 2 mm':'X ou U, écartement 2 à 3 mm, talon 1 à 2 mm');
 rep.push('torche inclinée d\'environ '+PR[proc][1]+'°, arc « bon »','avance '+vg(VIT[proc][0])+' à '+vg(VIT[proc][1])+' mm/s (repère du jeu)');
 const molette=c=>`<div class="bouton"><small>${c[1]}</small><div class="lcd" id="o-${c[0]}"></div><svg viewBox="-36 -36 72 72" data-m="${c[0]}" role="slider" aria-label="${c[1]}" tabindex="0"><circle r="31" fill="#15181d" stroke="#777f8b" stroke-width="3"/><circle r="22" fill="#3b424c"/><path id="r-${c[0]}" d="M0 -8V-29" stroke="#f08c2e" stroke-width="5" stroke-linecap="round"/></svg><div class="pm"><button type="button" data-k="${c[0]}" data-s="-1" aria-label="moins">−</button><button type="button" data-k="${c[0]}" data-s="1" aria-label="plus">+</button></div></div>`;
 m.innerHTML=`<h2>Simulateur</h2><p class="mut">Choisis, règle le poste comme sur sa façade (en TIG, la courbe de courant se règle au doigt), puis soude en plein écran : conduis la torche au doigt, une loupe suit l'arc. C'est un jeu : sur le vrai poste, on fait toujours un essai sur une chute.</p>
 <div class="row">${b('j','bout','Bout à bout',joint==='bout')}${b('j','angle','Angle',joint==='angle')}<label for="sep"><b>Épaisseur</b></label><select id="sep">${EP.map(e=>`<option value="${e}"${e===ep?' selected':''}>${vg(e)} mm</option>`).join('')}</select></div>
 <div class="row">${b('t','tole','Tôle',piece==='tole')}${b('t','tube','Tube (mode tuyauteur)',piece==='tube')}</div>
 ${piece==='tube'?`<div class="row"><label for="pos"><b>Position</b></label><select id="pos">${Object.entries(POS).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select><label for="mat"><b>Métal</b></label><select id="mat"><option value="acier">Acier</option><option value="inox">Inox</option></select><label><input type="checkbox" id="env"${envers?' checked':''} style="width:22px;height:22px;vertical-align:middle"> Gaz envers (argon dans le tube)</label></div>`:''}
 ${joint==='bout'?`<div class="row"><label for="prep"><b>Préparation</b></label><select id="prep"><option value="droit">Bords droits</option><option value="V">Chanfrein en V</option><option value="X">Chanfrein en X</option><option value="U">Chanfrein en U</option><option value="demi">Demi-V</option></select><label for="gap">Écartement</label><select id="gap">${[0,1,1.5,2,2.5,3,4,5].map(x=>`<option value="${x}">${vg(x)} mm</option>`).join('')}</select>${prep!=='droit'?`<label for="tal">Talon</label><select id="tal">${[0,1,1.5,2,3,4].map(x=>`<option value="${x}">${vg(x)} mm</option>`).join('')}</select>`:''}</div>`:''}
 <div class="row">${b('h','g','Gaucher',main==='g')}${b('h','d','Droitier',main==='d')}<span class="mut">torche main ${main==='g'?'gauche':'droite'}${apport(proc)?', baguette main '+(main==='g'?'droite':'gauche'):''}</span></div>
 <div class="row"><label><input type="checkbox" id="gon"${guide!=='non'?' checked':''} style="width:22px;height:22px;vertical-align:middle"> <b>Tracé des gestes</b></label>${guide!=='non'?`<select id="gst" aria-label="Geste"><option value="droit">Avance droite</option><option value="zig">Zigzag</option><option value="cro">Croissant</option></select>`:''}</div>
 <div class="facade" data-proc="${proc}"><div class="f-top"><span class="f-logo">NSP·WELD</span><span class="f-mod">${PR[proc][0]}</span><i class="led on"></i></div>
 <div class="f-mid"><div class="f-aff"><div class="f-l1" id="af1"></div><div class="f-l2" id="af2"></div></div>
 <div class="f-sel"><small>PROCÉDÉ</small>${Object.entries(PR).map(([k,p])=>`<button type="button" data-p="${k}" class="${k===proc?'on':''}" aria-pressed="${k===proc}"><i class="led${k===proc?' on':''}"></i>${p[0]}</button>`).join('')}</div></div>
 ${tig(proc)?`<div class="f-courbe"><small>COURBE DE COURANT · touche un point et glisse-le</small><svg id="crb" viewBox="0 0 320 136" role="img" aria-label="Courbe de courant du poste TIG"></svg></div>`:''}
 <div class="boutons">${curseurs().map(molette).join('')}${tig(proc)?`<div class="bouton"><small>Courant</small><div class="lcd">${V.courant}</div>${['DC','AC'].map(x=>`<button type="button" data-ac="${x}" class="btn${V.courant===x?' acc':' sec'}">${x}</button>`).join(' ')}</div><div class="bouton"><small>Mode</small><div class="lcd">${V.imp?'PULSÉ':'CONTINU'}</div><button type="button" data-imp="1" class="btn${V.imp?' acc':' sec'}">Pulsé</button></div>`:''}</div></div>
 <div class="row"><button class="btn sec" id="aide">${aide?'Cacher':'Voir'} les valeurs indicatives</button></div>${aide?`<div class="exp">${rep.join(' · ')}</div>`:''}
 <div class="row"><button class="btn acc" id="go" style="min-height:56px;font-size:1.1rem">Souder (plein écran)</button></div><div id="bilan" role="status"></div>`;
 m.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{proc=x.dataset.p;simu(m)});
 m.querySelectorAll('[data-j]').forEach(x=>x.onclick=()=>{joint=x.dataset.j;simu(m)});
 m.querySelectorAll('[data-h]').forEach(x=>x.onclick=()=>{main=x.dataset.h;localStorage.setItem('soudure-main',main);simu(m)});
 m.querySelectorAll('[data-ac]').forEach(x=>x.onclick=()=>{V.courant=x.dataset.ac;simu(m)});
 m.querySelector('#sep').onchange=e=>{ep=+e.target.value;simu(m)};
 const gon=m.querySelector('#gon'),gst=m.querySelector('#gst');const mg=v=>{guide=v;localStorage.setItem('soudure-guide',v);simu(m)};
 gon.onchange=()=>mg(gon.checked?'droit':'non');if(gst){gst.value=guide;gst.onchange=()=>mg(gst.value)}
 m.querySelector('#aide').onclick=()=>{aide=!aide;simu(m)};
 m.querySelectorAll('[data-t]').forEach(x=>{if(x.tagName==='BUTTON'&&x.closest('.row'))x.onclick=()=>{piece=x.dataset.t;simu(m)}});
 const lier=(id,v,set)=>{const e=m.querySelector('#'+id);if(!e)return;e.value=v;e.onchange=()=>{set(e.value);simu(m)}};
 lier('pos',posit,v=>posit=v);lier('mat',mat,v=>mat=v);lier('prep',prep,v=>prep=v);lier('gap',gap,v=>gap=+v);lier('tal',talon,v=>talon=+v);lier('tei',teinte,v=>teinte=+v);lier('sen',sensi,v=>sensi=+v);lier('ret',retard,v=>retard=+v);
 const env=m.querySelector('#env');if(env)env.onchange=()=>envers=env.checked;
 let echelle=0;
 const affiche=()=>{const a1=m.querySelector('#af1'),a2=m.querySelector('#af2');if(!a1)return;
  if(proc==='mag'){a1.textContent=vg(V.vf.toFixed(1))+' m/min';a2.textContent='U '+(V.u>0?'+':'')+V.u+' · gaz '+V.gaz+' L/min'}
  else if(proc==='mig'){a1.textContent=V.pui+' %';a2.textContent='U '+(V.u>0?'+':'')+V.u+' · gaz '+V.gaz+' L/min'}
  else if(proc==='arc'){a1.textContent=V.a+' A';a2.textContent='électrode enrobée'}
  else{a1.textContent=V.a+' A'+(V.imp?' ⎍':'');a2.textContent=V.courant+(V.imp?' pulsé '+vg(V.fp)+' Hz, base '+V.ib+' %':' continu')+' · gaz '+V.gaz+' L/min'}};
 const courbe=()=>{const s=m.querySelector('#crb');if(!s)return;
  const a=V.a,pal=4,t1=V.pgz,t2=t1+V.mon,t3=t2+pal,t4=t3+V.ev,t5=t4+V.pg,tot=echelle||Math.max(10,t5*1.1);
  const X0=40,X1=312,Y0=112,Y1=12,x=t=>Math.min(316,X0+(X1-X0)*t/tot),y=i=>Y0-(Y0-Y1)*i/260;
  let h='<rect width="320" height="136" rx="8" fill="#06130b"/>';
  for(const i of [0,100,200])h+=`<line x1="${X0}" x2="${X1}" y1="${y(i)}" y2="${y(i)}" stroke="#1d3a27"/><text x="${X0-6}" y="${y(i)+4}" fill="#59f08a" font-size="10" text-anchor="end">${i} A</text>`;
  h+=`<rect x="${x(0)}" y="${Y1}" width="${Math.max(0,x(t1)-x(0))}" height="${Y0-Y1}" fill="rgba(90,170,255,.22)"/><rect x="${x(t4)}" y="${Y1}" width="${Math.max(0,x(t5)-x(t4))}" height="${Y0-Y1}" fill="rgba(90,170,255,.22)"/>`;
  let d=`M${x(0)} ${y(0)}L${x(t1)} ${y(0)}L${x(t2)} ${y(a)}`,lv=a;
  if(V.imp){const per=1/Math.max(.5,V.fp),b=a*V.ib/100;let t=t2,hi=true,n=0;while(t<t3-1e-6&&n<80){const e=Math.min(t3,t+per/2);lv=hi?a:b;d+=`L${x(t)} ${y(lv)}L${x(e)} ${y(lv)}`;t=e;hi=!hi;n++}}else d+=`L${x(t3)} ${y(a)}`;
  d+=`L${x(t4)} ${y(0)}L${x(t5)} ${y(0)}`;
  h+=`<path d="${d}" fill="none" stroke="#ffb454" stroke-width="2.5" stroke-linejoin="round"/>`;
  const nom=(ta,tb,t)=>x(tb)-x(ta)>34?`<text x="${(x(ta)+x(tb))/2}" y="128" fill="#9fe8b4" font-size="9" text-anchor="middle">${t}</text>`:'';
  h+=nom(0,t1,'pré-gaz')+nom(t1,t2,'montée')+nom(t2,t3,'soudage')+nom(t3,t4,'descente')+nom(t4,t5,'post-gaz');
  for(const [k,t,i] of [['pgz',t1,0],['mon',t2,a],['ev',t4,0],['pg',t5,0]])h+=`<circle cx="${x(t)}" cy="${y(i)}" r="7" fill="#ffb454" stroke="#fff" stroke-width="2"/><circle data-hd="${k}" cx="${x(t)}" cy="${y(i)}" r="20" fill="transparent" style="cursor:grab"/>`;
  s.innerHTML=h};
 const crb=m.querySelector('#crb');
 if(crb){let hd=null;crb.style.touchAction='none';
  crb.onpointerdown=e=>{const k=e.target.dataset&&e.target.dataset.hd;if(!k)return;e.preventDefault();hd=k;echelle=Math.max(10,(V.pgz+V.mon+4+V.ev+V.pg)*1.1);try{crb.setPointerCapture(e.pointerId)}catch(_){}};
  crb.onpointermove=e=>{if(!hd)return;const r=crb.getBoundingClientRect(),px=(e.clientX-r.left)*320/r.width,py=(e.clientY-r.top)*136/r.height,t=(px-40)/272*echelle,sn=(v,st,lo,hi)=>Math.max(lo,Math.min(hi,Math.round(v/st)*st));
   if(hd==='pgz')V.pgz=sn(t,.5,0,2);else if(hd==='mon'){V.mon=sn(t-V.pgz,.5,0,5);V.a=sn(260*(112-py)/100,5,10,260)}
   else if(hd==='ev')V.ev=sn(t-V.pgz-V.mon-4,1,0,10);else V.pg=sn(t-V.pgz-V.mon-4-V.ev,1,0,25);montrer()};
  crb.onpointerup=crb.onpointercancel=()=>{hd=null;echelle=0;courbe()}}
 m.querySelectorAll('[data-imp]').forEach(x=>x.onclick=()=>{V.imp=V.imp?0:1;if(V.imp){V.ib=V.ib||50;V.fp=V.fp||2}simu(m)});
 const montrer=()=>{curseurs().forEach(c=>{m.querySelector('#o-'+c[0]).textContent=vg((c[0]==='u'&&V.u>0?'+':'')+V[c[0]])+' '+c[6];m.querySelector('#r-'+c[0]).setAttribute('transform','rotate('+(-135+270*(V[c[0]]-c[2])/(c[3]-c[2]))+')')});affiche();courbe()};
 const regler=(k,n)=>{const c=curseurs().find(c=>c[0]===k);V[k]=Math.round(Math.max(c[2],Math.min(c[3],V[k]+n*c[4]))*10)/10;montrer()};
 m.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>regler(x.dataset.k,+x.dataset.s));
 m.querySelectorAll('[data-m]').forEach(x=>{let a=null;x.onpointerdown=e=>{e.preventDefault();try{x.setPointerCapture(e.pointerId)}catch(_){}a=e.clientX-e.clientY};x.onpointermove=e=>{if(a==null)return;const d=e.clientX-e.clientY,n=Math.trunc((d-a)/9);if(n){a+=n*9;regler(x.dataset.m,n)}};x.onpointerup=x.onpointercancel=()=>a=null;
  x.onkeydown=e=>{const n={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(n){e.preventDefault();regler(x.dataset.m,n)}}});
 montrer();
 m.querySelector('#go').onclick=()=>atelier(m)}
/* ---------- l'atelier plein écran ; positions en mm : u le long du joint, y en travers ---------- */
function atelier(m){const L=100,dir=((main==='d')!==(proc==='arc'))?-1:1;
 document.getElementById('atelier')?.remove();
 const A=document.createElement('div');A.id='atelier';
 const sl=c=>`<label><b>${c[1]}</b> : <output id="g-${c[0]}"></output><input type="range" data-c="${c[0]}" min="${c[2]}" max="${c[3]}" step="${c[4]}" value="${V[c[0]]}"></label>`;
 const libre=main==='g'?'droite':'gauche';
 A.innerHTML=`<div class="haut"><span id="vit"></span><button type="button" id="ps" hidden>Passe suivante</button><button type="button" id="raz">Refaire</button><button type="button" id="fin" style="background:#c2410c">Noter</button><button type="button" id="quit">Fermer</button></div><canvas aria-label="Pièce à souder"></canvas>
 <div class="bas">${GESTE.map(sl).join('')}</div>${apport(proc)?`<div class="bas" style="justify-content:${main==='g'?'flex-end':'flex-start'}"><button id="bag" type="button">BAGUETTE<br><small>main ${libre}</small></button></div>`:''}`;
 document.body.appendChild(A);
 const q=s=>A.querySelector(s),cv=q('canvas'),g=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),dit=t=>{q('#vit').textContent=t};
 const montrer=()=>GESTE.forEach(c=>{q('#g-'+c[0]).textContent=c[0]==='dist'?DIST[V.dist]:V[c[0]]+' '+c[6]});
 A.querySelectorAll('[data-c]').forEach(x=>x.oninput=()=>{V[x.dataset.c]=+x.value;montrer()});montrer();
 let W,H,S,gain,marge=44,cam=0,pts=[],trous=[],down=null,porte=null,uMax=0,res=0,touches=[],appuye=null,colleB=0,pollu=0,T0=0,hist=[],ancre=null,instab=false,masque=true,passe=0,finArc=0;
 const reprises=[],NP=passes(),NOMS=NP===1?['passe unique']:NP===2?['racine','finition']:['racine','remplissage','finition'];
 const montante=posit==='PH'||posit==='H-L045';
 /* angle autour du tube : 0 = 12 h, 180 = 6 h */
 const theta=u=>{if(piece!=='tube'||posit==='PA')return 0;if(posit==='PC')return 90;const k=Math.min(1,Math.max(0,u/L));return montante?180-180*k:180*k};
 const G=guide==='non'?null:chemin(L);
 const taille=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;S=Math.max(6,Math.min(W,900)/60);gain=Math.max(1,L*S/(.8*W))};
 const sx=u=>dir>0?marge+u*S-cam:W-(marge+u*S-cam),sy=y=>H/2+y*S;
 const U=x=>((dir>0?x:W-x)+cam-marge)/S,Y=y=>(y-H/2)/S;
 const alea=(k,s)=>{const n=Math.sin(k*91.7+s*13.1)*43758.5;return n-Math.floor(n)};
 const ecartGuide=(u,y)=>{if(!G)return 0;let d=1e9;for(const [a,b] of G)if(Math.abs(a-u)<7)d=Math.min(d,Math.hypot(a-u,b-y));return d>1e8?0:d};
 const rapport=()=>{const I=ideal();return proc==='mag'?V.vf/I.vf:proc==='mig'?(50+V.pui)/100:aeff()/I.a};
 const percage=()=>(.9+.55*ep)/Math.pow(Math.max(.4,rapport()),1.5); /* secondes sur place avant le trou */
 const larg=(E,n=passe)=>S*Math.max(2,Math.min(12,(NP>1?3.2+1.8*n:4.5)*Math.pow(E,.9)));
 const rond=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const trait=(a,b,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(sx(a[0]),sy(a[1]));g.lineTo(sx(b[0]),sy(b[1]));g.stroke()};
 function plaque(){const h=H*.38/S,x=Math.min(sx(0),sx(L))-marge*.6,w=L*S+marge*1.2;
  g.fillStyle='#8d99a8';g.fillRect(x,sy(-h),w,2*h*S);
  if(joint==='angle'){g.fillStyle='#6f7b8a';g.fillRect(x,sy(-h),w,h*S);g.fillStyle='#55606e';g.fillRect(x,sy(-.6),w,1.2*S)}else{g.fillStyle='#3a4450';g.fillRect(x,sy(-.3),w,.6*S)}
  g.fillStyle='rgba(0,0,0,.25)';g.font='12px system-ui';for(let u=0;u<=L;u+=10){g.fillRect(sx(u),sy(h)-10,1,10);if(u%20===0)g.fillText(u+' mm',sx(u)-12,sy(h)-14)}}
 function dessin(){g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#1f2a36';g.fillRect(0,0,W,H);plaque();
  for(const p of pts)trait(p.a,p.b,larg(p.E,p.passe)+S*Math.min(14,3+4*p.E),'rgba(120,70,160,.16)');
  for(const p of pts)if(p.chauffe>.3)rond(sx(p.b[0]),sy(p.b[1]),larg(p.E)/2+S*(2+6*p.chauffe),'rgba(120,70,160,.14)');
  pts.forEach((p,k)=>{const w=larg(p.E,p.passe),d=p.def;if(d.includes('cani'))trait(p.a,p.b,w+S*1.4,'#2b313a');
   trait(p.a,p.b,w,d.includes('pene')?'#b98a5a':d.includes('chaud')||d.includes('perc')?'#c4621a':d.includes('oxyde')||d.includes('courant')?'#8a8378':d.includes('envers')?'#7a5a44':p.passe%2?'#d28f4c':'#e0a15a')});
  let dist=0;pts.forEach((p,k)=>{const w=larg(p.E,p.passe),d=p.def,x=sx(p.b[0]),y=sy(p.b[1]);dist+=Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1]);
   if(dist>1){dist=0;g.strokeStyle='rgba(255,235,200,.55)';g.lineWidth=2;g.beginPath();const an=Math.atan2(sy(p.b[1])-sy(p.a[1]),sx(p.b[0])-sx(p.a[0]));g.arc(x,y,w*.42,an+2,an+4.3);g.stroke()}
   const dans=(i,j)=>[x+(alea(k,i)-.5)*w,y+(alea(k,j)-.5)*w];
   if(d.includes('poro')&&alea(k,2)<.45)rond(...dans(3,4),S*(.2+alea(k,5)*.4),'#10141a');
   if((d.includes('proj')||d.includes('masse'))&&alea(k,6)<.4)rond(x+(alea(k,7)-.5)*S*14,y+(alea(k,8)-.5)*S*16,S*(.15+alea(k,9)*.3),'#d9b27c');
   if(d.includes('oxyde')&&alea(k,10)<.4)rond(...dans(11,12),S*.25,'#222');
   if(d.includes('incl')&&alea(k,13)<.12)rond(x,y,S*.45,'#e8f0ff')});
  if(G){g.setLineDash([S,S*.6]);g.strokeStyle='#7fe3ff';g.lineWidth=2;g.beginPath();G.forEach(([u,y],i)=>g[i?'lineTo':'moveTo'](sx(u),sy(y)));g.stroke();g.setLineDash([]);
   if(apport(proc))for(let u=PAS;u<=L;u+=PAS){g.strokeStyle='#f4e3b0';g.lineWidth=2;g.beginPath();g.arc(sx(u),sy(0),S*.9,0,7);g.stroke()}
   for(const p of pts)trait(p.a,p.b,3,ecartGuide(...p.b)>2?'#ff3b30':'#0bd17a');
   if(T0){const u=Math.min(L,(performance.now()-T0)/1000*(VIT[proc][0]+VIT[proc][1])/2);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(sx(u),sy(0),S*1.6,0,7);g.stroke()}}
  for(const t of trous){rond(sx(t.u),sy(t.y),t.r*S*1.35,'#c4621a');rond(sx(t.u),sy(t.y),t.r*S,'#05070a')}
  if(!pts.some(p=>p.passe===passe)){rond(sx(0),sy(0),14,'#2fbf7f');g.fillStyle='#fff';g.font='15px system-ui';g.fillText('départ',sx(0)-22,sy(0)-22)}
  if(down){const x=down.x,y=down.y,c=down.chauffe,r=26+40*Math.min(1,c);const R=g.createRadialGradient(x,y,1,x,y,r);R.addColorStop(0,'#fff');R.addColorStop(.3,'#ffd27a');R.addColorStop(1,'rgba(255,150,40,0)');rond(x,y,r,R);
   if(c>.75){rond(x,y,S*2.2*c,'rgba(90,30,0,.75)')}
   g.save();if(piece==='tube'){g.translate(x,y);g.rotate((theta(down.u)-90)*Math.PI/300*dir);g.translate(-x,-y)}
   g.strokeStyle='#d7dde5';g.lineCap='round';g.lineWidth=14;g.beginPath();g.moveTo(x-dir*14,y+10);g.lineTo(x-dir*90,y+80);g.stroke();g.restore();
   if(apport(proc)&&(appuye!=null||performance.now()-(touches[touches.length-1]||-1e9)<220)){g.lineWidth=5;g.strokeStyle='#f4e3b0';g.beginPath();g.moveTo(x+dir*8,y+6);g.lineTo(x+dir*110,y+70);g.stroke()}}
  /* vue en bout du tube : où l'on est */
  if(piece==='tube'){const cx=W-52,cy=52,th=theta(down?down.u:uMax)*Math.PI/180;g.strokeStyle='#cfd6e0';g.lineWidth=7;g.beginPath();g.arc(cx,cy,30,0,7);g.stroke();rond(cx+30*Math.sin(th)*dir,cy-30*Math.cos(th),8,'#f08c2e');
   g.fillStyle='#fff';g.font='12px system-ui';g.fillText('12 h',cx-12,cy-36);g.fillText(posit+(NP>1?' · '+NOMS[passe]:''),Math.min(cx-30,W-110),cy+52)}loupe()}

 function loupe(){if(!down)return;const R=Math.max(46,Math.min(76,W*.2)),z=3,k=dpr,x=down.x,y=down.y,sw=2*R*k/z;
  let lx=Math.max(R+6,Math.min(W-R-6,x)),ly=y-R-70;if(ly<R+6)ly=y+R+100;ly=Math.min(H-R-6,Math.max(R+6,ly));
  g.save();g.setTransform(1,0,0,1,0,0);g.beginPath();g.arc(lx*k,ly*k,R*k,0,7);g.clip();
  g.fillStyle='#1f2a36';g.fillRect((lx-R)*k,(ly-R)*k,2*R*k,2*R*k);
  g.drawImage(cv,Math.max(0,Math.min(cv.width-sw,x*k-sw/2)),Math.max(0,Math.min(cv.height-sw,y*k-sw/2)),sw,sw,(lx-R)*k,(ly-R)*k,2*R*k,2*R*k);g.restore();
  g.save();g.setTransform(dpr,0,0,dpr,0,0);g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(lx,ly,R,0,7);g.stroke();g.strokeStyle='#ffb454';g.lineWidth=2;g.beginPath();g.arc(lx,ly,R+3,0,7);g.stroke();
  g.fillStyle='#fff';g.font='bold 12px system-ui';g.fillText('loupe ×3',lx-R*.55,ly+R+16);g.restore()}
 function etat(u,y,v){const r=evalue(v);instab=false;
  if(tig(proc)&&V.courant!==(proc==='alu'?'AC':'DC'))r.def.push('courant');
  if(Math.abs(y)>4.5)r.def.push('ecart');
  if(joint==='bout'&&passe===0){if(prep==='droit'){if(ep>=5)r.def.push('prepa_pene');else if(gap>3)r.def.push('prepa_perc');else if(ep>2&&gap<.5)r.def.push('prepa_colle')}
   else if(gap>3.5||talon<.5){r.E*=1.25;r.def.push('prepa_perc')}else if(gap<1||talon>2.5)r.def.push('prepa_colle')}
  if(piece==='tube'){const th=theta(u),pl=posit==='PC'||posit==='H-L045'||th>130;
   if(pl&&r.E>1.12)r.def.push('gravite');if(posit==='PJ'&&v<(VIT[proc][0]+VIT[proc][1])/2)r.def.push('descente');
   if(mat==='inox'&&!envers&&passe===0)r.def.push('envers')}
  return r}
 function bouge(x,y){const t=performance.now();
  const s=dir>0?x:W-x;if(s>down.haut){cam=Math.min(Math.max(0,L*S+2*marge-W),cam+(gain-1)*(s-down.haut));down.haut=s}
  down.x=x;down.y=y;const u=U(x),w=Y(y),d=Math.hypot(u-down.u,w-down.w);if(d<.4||t-down.t<30)return;
  hist.push([t,u]);while(hist.length>2&&t-hist[0][0]>900)hist.shift();
  const v=hist.length>1?Math.abs(u-hist[0][1])/Math.max(.1,(t-hist[0][0])/1000):VIT[proc][0];
  const r=etat(u,w,v);
  if(apport(proc)){res=Math.max(-2,res-Math.max(0,u-uMax)/6);if(res< -1)r.def.push('creux');else if(res>1.5)r.def.push('trop')}
  uMax=Math.max(uMax,u);
  pts.push({a:[down.u,down.w],b:[u,w],E:r.E,v,def:r.def,chauffe:0,passe});down.u=u;down.w=w;down.t=t;
  const [v1,v2]=VIT[proc];dit(instab?'Arc instable : regarde la masse.':'Avance : '+vg(v.toFixed(1))+' mm/s — '+(v<v1*.8?'trop lent':v>v2*1.2?'trop vite':'bien'))}
 /* la chaleur s'accumule tant que la torche reste dans 3 mm */
 function tic(){if(!A.isConnected)return clearInterval(T);
  if(appuye!=null)dose(.3);
  if(down){const t=performance.now();if(!ancre||Math.hypot(down.u-ancre.u,down.w-ancre.w)>3)ancre={u:down.u,w:down.w,t,trou:null};
   const c=(t-ancre.t)/1000/percage();down.chauffe=c;const p=pts[pts.length-1];
   if(c>.5&&p){p.chauffe=Math.min(2,c);p.E=Math.max(p.E,Math.min(2.2,.9+c))}
   if(c>=1){if(!ancre.trou){ancre.trou={u:down.u,y:down.w,r:1.2};trous.push(ancre.trou);dit('Trou ! La torche est restée trop longtemps au même endroit.')}else ancre.trou.r=Math.min(5,ancre.trou.r+.08+.1*rapport()/ep)}
   else if(c>.75)dit('Le bain s\'effondre : avance !');else if(c>.55)dit('Le bain s\'élargit…')}
  dessin()}
 /* une touche de baguette apporte une dose (environ 6 mm de cordon) ; l'appui continu en apporte 3 par seconde */
 function dose(n){if(!down){colleB+=n;return}if(performance.now()-T0<700||evalue(VIT[proc][0]).E<.75)colleB+=n;res+=n;if(res>3.5||V.dist===1){pollu+=n;res=Math.min(res,3.5)}}
 const bag=q('#bag');
 if(bag){bag.onpointerdown=e=>{e.preventDefault();if(appuye!=null)return;try{bag.setPointerCapture(e.pointerId)}catch(_){}if(down)touches.push(performance.now());dose(1);appuye=e.pointerId;bag.style.background='#7a4a12';dessin()};
  bag.onpointerup=bag.onpointercancel=e=>{if(e.pointerId!==appuye)return;appuye=null;bag.style.background=''};bag.oncontextmenu=e=>e.preventDefault()}
 const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{e.preventDefault();if(down||porte)return;
  if(e.pointerType==='touch'&&(e.width>160||e.height>160))return; /* paume */
  const [x,y]=pos(e);
  const faits=pts.filter(p=>p.passe===passe),p=faits.length?faits[faits.length-1].b:[0,0];if(Math.hypot(x-sx(p[0]),y-sy(p[1]))>70){dit(faits.length?'Repars de la fin du cordon.':'Pars du point vert.');return}
  if(faits.length&&Math.hypot(U(x)-p[0],Y(y)-p[1])>1.5)reprises.push([p[0],p[1]]);
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  down={id:e.pointerId,x,y,u:U(x),w:Y(y),t:performance.now(),haut:dir>0?x:W-x,chauffe:0};hist=[[down.t,down.u]];ancre=null;if(!T0)T0=down.t;dit('Avance…');dessin()};
 cv.onpointermove=e=>{const [x,y]=pos(e);if(porte&&e.pointerId===porte.id){if(Math.hypot(x-porte.x,y-porte.y)>8){porte.bouge=true;masse.pose=true;masse.u=U(x);masse.y=Y(y);masse.serre=false;dessin()}return}
  if(!down||e.pointerId!==down.id)return;e.preventDefault();bouge(x,y);dessin()};
 cv.onpointerup=cv.onpointercancel=e=>{if(porte&&e.pointerId===porte.id){if(!porte.bouge&&masse.pose){masse.serre=!masse.serre}else if(masse.pose&&Math.hypot(sx(masse.u)-40,sy(masse.y)-36)<40)masse.pose=false;porte=null;
    dit(!masse.pose?'Pose la pince de masse.':masse.serre?(Math.abs(masse.y)>H*.38/S?'La pince est sur la table, loin : pose-la sur la pièce.':'Masse serrée. Pars du point vert.'):'Touche la pince pour la serrer.');dessin();return}
  if(down&&e.pointerId===down.id){down=null;finArc=performance.now();q('#ps').hidden=!(passe<NP-1&&uMax>=L*.9);dessin()}};
 q('#ps').onclick=()=>{passe++;uMax=0;res=0;cam=0;T0=0;q('#ps').hidden=true;dit('Passe de '+NOMS[passe]+' : nettoie, puis repars du point de départ.');dessin()};
 const fermer=()=>{clearInterval(T);A.remove();obs.disconnect()};
 const obs=new ResizeObserver(()=>{if(!A.isConnected)return obs.disconnect();if(cv.clientWidth!==W||cv.clientHeight!==H){taille();dessin()}});
 q('#quit').onclick=()=>{fermer();simu(m)};
 q('#raz').onclick=()=>{fermer();atelier(m)};
 q('#fin').onclick=()=>{const vu=new Set();let tot=0,sE=0,ec=0;const n={};
  for(const p of pts){const d=Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1]);tot+=d;sE+=p.E*d;ec+=ecartGuide(...p.b)*d;for(const k of p.def)if(k!=='perc')n[k]=(n[k]||0)+d;
   for(let u=Math.min(p.a[0],p.b[0]);u<=Math.max(p.a[0],p.b[0]);u+=1)if(u>=0&&u<=L)vu.add(Math.floor(u/5))}
  if(!tot||(vu.size/20<.7&&!trous.length)){dit('Soude tout le joint, jusqu\'au bout (100 mm), puis termine.');return}
  const vs=pts.map(p=>p.v),vm=vs.reduce((a,b)=>a+b,0)/vs.length,cv_=Math.sqrt(vs.reduce((a,b)=>a+(b-vm)**2,0)/vs.length)/vm;
  if(passe<NP-1){dit('Il manque des passes : touche « Passe suivante » au bout du cordon.');return}
  const L2=Object.entries(n).map(([k,d])=>[k,d/tot]).filter(x=>x[1]>.08);
  if(!trous.length){const ch=pts.filter(p=>p.def.includes('perc')).length/pts.length;if(ch>.08&&!L2.some(x=>x[0]==='chaud'))L2.push(['chaud',ch])}
  if(trous.length)L2.push(['perc',1]);
  if(cv_>.5)L2.push(['irreg',1]);
  if(tig(proc)){if(V.ev<1)L2.push(['crat',1]);if(V.pg<ideal().pg*.5)L2.push(['gazfin',1]);if(V.pgz<.5)L2.push(['pregaz',1])}
  if(apport(proc)){if(colleB>=1.5)L2.push(['collebag',1]);if(pollu>=1)L2.push(['poll',1]);
   const iv=touches.slice(1).map((t,i)=>t-touches[i]);if(iv.length>3){const mo=iv.reduce((a,b)=>a+b,0)/iv.length;if(Math.sqrt(iv.reduce((a,b)=>a+(b-mo)**2,0)/iv.length)/mo>.6)L2.push(['rythme',1])}}
  L2.sort((a,b)=>D[b[0]][5]*b[1]-D[a[0]][5]*a[1]);
  const note=Math.max(0,Math.round(100-L2.reduce((a,[k,f])=>a+D[k][5]*Math.min(1,.4+f),0))),E=sE/tot;
  /* les endroits qui fuient */
  const F=[],ajoute=(t,u,y)=>{if(!F.some(f=>f.t===t&&Math.abs(f.u-u)<14))F.push({t,u:Math.max(0,Math.min(L,u)),y})};
  trous.forEach(t=>F.push({t:'trou',u:t.u,y:t.y}));
  for(const p of pts){const d=p.def,[u,y]=p.b;if(d.includes('poro'))ajoute('poro',u,y);if(['pene','prepa_pene','prepa_colle','collebag','descente'].some(k=>d.includes(k))||(d.includes('creux')&&ep<=2))ajoute('fusion',u,y);if(d.includes('envers'))ajoute('racine',u,y)}
  reprises.forEach(([u,y])=>ajoute('reprise',u,y));
  if(tig(proc)&&V.ev<1){const p=pts[pts.length-1].b;ajoute('crat',p[0],p[1])}
  const bout=Math.max(...pts.map(p=>p.b[0]));if(bout<L-3)ajoute('manque',(bout+L)/2,0);
  /* photo de la pièce entière */
  down=null;masque=false;cam=0;const w0=W,h0=H,s0=S;W=900;H=260;S=(W-2*marge)/L;cv.width=W;cv.height=H;dessinSans();const photo=cv.toDataURL('image/png');W=w0;H=h0;S=s0;
  const fuites=F.map(f=>({t:f.t,x:dir>0?marge+f.u*(900-2*marge)/L:900-marge-f.u*(900-2*marge)/L,y:130+f.y*(900-2*marge)/L}));
  fermer();simu(m);
  const B=m.querySelector('#bilan'),princ=L2[0],Gc=window.GESTES,coupe=Gc?(joint==='bout'?Gc.bout(princ?D[princ[0]][3]:'bon'):Gc.angle(princ?D[princ[0]][4]:'bon')):'';
  B.innerHTML=`<div class="card" style="margin-top:14px"><h3 style="margin-top:0">${note} / 100 — ${note>=80?'beau cordon !':note>=50?'à améliorer':'à refaire'}</h3><img src="${photo}" alt="Ta pièce soudée" style="width:100%;border-radius:8px"><div class="row"><button class="btn sec" data-ctl="eau">Test étanche</button><button class="btn sec" data-ctl="res">Ressuage</button></div><div style="max-width:320px">${coupe}</div>
   ${G?`<p><b>Geste :</b> écart moyen au tracé ${vg((ec/tot).toFixed(1))} mm.</p>`:''}
   <p><b>ZAT ${E<.85?'étroite':E<1.2&&!trous.length?'moyenne':'large'}</b> (bande violette) : ${E<.85?'peu d\'énergie, attention à la pénétration.':E<1.2&&!trous.length?'énergie raisonnable.':'trop de chaleur, baisser les ampères ou avancer plus vite.'}</p>
   ${L2.length?L2.map(([k,f])=>`<p><b>${D[k][0]}</b>${['irreg','crat','gazfin','pregaz','collebag','poll','rythme','perc','chaud'].includes(k)?'':' ('+Math.round(f*100)+' % du cordon)'}<br>Cause : ${D[k][1]}<br>À corriger : ${D[k][2]}</p>`).join(''):'<p>Aucun défaut : réglages et geste réguliers. Essaie une autre épaisseur ou un autre procédé.</p>'}</div>`;
  B.querySelectorAll('[data-ctl]').forEach(x=>x.onclick=()=>window.controle&&window.controle({photo,fuites},x.dataset.ctl));
  if(window.RP&&note>=60&&RP.juste)RP.juste();
  B.scrollIntoView({block:'start',behavior:'smooth'})};
 /* la photo : même dessin, pièce entière vue d'un coup */
 function dessinSans(){g.fillStyle='#1f2a36';g.fillRect(0,0,W,H);plaque();
  for(const p of pts)trait(p.a,p.b,larg(p.E,p.passe)+S*Math.min(14,3+4*p.E),'rgba(120,70,160,.16)');
  pts.forEach((p,k)=>{const w=larg(p.E,p.passe);if(p.def.includes('cani'))trait(p.a,p.b,w+S*1.4,'#2b313a');trait(p.a,p.b,w,p.def.includes('pene')?'#b98a5a':p.def.includes('chaud')||p.def.includes('perc')?'#c4621a':p.def.includes('oxyde')||p.def.includes('courant')?'#8a8378':'#e0a15a');
   if(p.def.includes('poro')&&alea(k,2)<.45)rond(sx(p.b[0])+(alea(k,3)-.5)*w,sy(p.b[1])+(alea(k,4)-.5)*w,S*.4,'#10141a');
   if((p.def.includes('proj')||p.def.includes('masse'))&&alea(k,6)<.4)rond(sx(p.b[0])+(alea(k,7)-.5)*S*14,sy(p.b[1])+(alea(k,8)-.5)*S*16,S*.3,'#d9b27c')});
  for(const t of trous){rond(sx(t.u),sy(t.y),t.r*S*1.35,'#c4621a');rond(sx(t.u),sy(t.y),t.r*S,'#05070a')}}
 taille();obs.observe(cv);const T=setInterval(tic,100);
 dit('Pars du point vert.');dessin()}
window.simu=simu;
})();
