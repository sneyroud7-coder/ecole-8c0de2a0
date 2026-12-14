/* Contrôle après soudage, à jouer sur la photo du cordon : test d'étanchéité et ressuage. */
(()=>{
const DEF={trou:['Trou','La tôle a percé : ça traverse.'],poro:['Porosité débouchante','Gaz mal réglé, pièce sale ou arc trop long.'],fusion:['Manque de fusion','Pas assez d\'énergie, mauvaise préparation ou avance trop rapide.'],
crat:['Cratère de fin, fissure','Arrêt trop brusque : remplir le cratère, évanouissement et post-gaz.'],reprise:['Reprise mal faite','Repartir un peu en arrière, sur le cordon, et refondre la fin.'],manque:['Zone non soudée','Le joint n\'est pas soudé jusqu\'au bout.'],racine:['Racine oxydée ou non protégée','Inox sans gaz envers : racine brûlée, poreuse.']};
const liste=f=>{const n={};f.forEach(x=>n[x.t]=(n[x.t]||0)+1);return Object.entries(n).map(([k,c])=>`<p><b>${DEF[k][0]}</b> (${c})<br>${DEF[k][1]}</p>`).join('')};
function ouvrir(d,mode){document.getElementById('atelier-c')?.remove();
 const A=document.createElement('div');A.id='atelier-c';
 A.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#12181f;color:#fff;overflow:auto;padding:10px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none';
 const bt='min-height:52px;border-radius:12px;border:2px solid #8793a3;background:#2a333f;color:#fff;padding:0 12px;font:600 .95rem system-ui;margin:4px';
 A.innerHTML=`<div style="max-width:900px;margin:auto"><div><b>${mode==='eau'?'Test d\'étanchéité (pression et eau savonneuse)':'Ressuage : joue les étapes dans le bon ordre'}</b><button type="button" id="x" style="${bt};float:right">Fermer</button></div>
 <p id="msg" role="status" style="min-height:3.2em;clear:both"></p><canvas width="900" height="260" style="width:100%;border-radius:8px;touch-action:none"></canvas><div id="outils"></div><div id="res"></div></div>`;
 document.body.appendChild(A);
 const q=s=>A.querySelector(s),cv=q('canvas'),g=cv.getContext('2d'),img=new Image(),msg=t=>q('#msg').textContent=t;
 q('#x').onclick=()=>A.remove();
 const rond=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 img.onload=()=>mode==='eau'?eau():ressuage();img.src=d.photo;
 function eau(){g.drawImage(img,0,0);let etape=0;
  msg('1. Mets en pression. 2. Passe l\'eau savonneuse sur le cordon.');
  q('#outils').innerHTML=`<button type="button" style="${bt}" id="p">Mettre en pression</button><button type="button" style="${bt}" id="s">Eau savonneuse</button>`;
  q('#p').onclick=()=>{if(etape)return;etape=1;msg('En pression (air, très faible pression, selon la procédure). Passe l\'eau savonneuse.')};
  q('#s').onclick=()=>{if(!etape){msg('Erreur : sans pression, rien ne fait de bulles. Mets d\'abord en pression.');return}if(etape===2)return;etape=2;let k=0;
   const T=setInterval(()=>{if(!A.isConnected)return clearInterval(T);k++;g.drawImage(img,0,0);g.fillStyle='rgba(190,230,255,.25)';g.fillRect(30,100,840,60);
    d.fuites.forEach((f,i)=>{for(let b=0;b<Math.min(12,k);b++){const a=b*2.4+i;rond(f.x+Math.cos(a)*(4+b),f.y+Math.sin(a)*(4+b)-k*.4,2+(b%4),'rgba(220,245,255,.85)')}});
    if(k>14){clearInterval(T);const ok=!d.fuites.length;msg(ok?'Aucune bulle.':'Des bulles : ça fuit.');q('#res').innerHTML=`<h3 style="color:${ok?'#59f08a':'#ff6b5e'}">${ok?'ÉTANCHE':'NON ÉTANCHE'}</h3>${liste(d.fuites)}`}},120)}}
 function ressuage(){
  const OUT=[['net','Bombe nettoyant'],['pen','Bombe pénétrant rouge'],['att','Attendre'],['chif','Chiffon'],['rev','Bombe révélateur']];
  const N=20,x0=44,x1=856,cov={net:new Set(),pen:new Set(),chif:Array(N).fill(0),rev:new Set()};
  let outil=null,att=0,doigt=null,peint=[];const err=[],vus=new Set();
  const erreur=(k,t)=>{if(!vus.has(k)){vus.add(k);err.push(t)}msg('Erreur : '+t)};
  const couvre=s=>s.size>=N*.9;
  msg('Choisis une bombe, puis passe ton doigt sur le cordon pour pulvériser.');
  q('#outils').innerHTML=OUT.map(o=>`<button type="button" style="${bt}" data-o="${o[0]}">${o[1]}</button>`).join('')+`<div id="temps"></div><button type="button" style="${bt};background:#c2410c" id="voir">Lire le résultat</button>`;
  const dessin=()=>{g.drawImage(img,0,0);for(const p of peint)rond(p.x,p.y,p.r,p.c)};
  A.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{outil=b.dataset.o;A.querySelectorAll('[data-o]').forEach(x=>x.style.borderColor=x===b?'#f08c2e':'#8793a3');q('#temps').innerHTML='';
   if(outil!=='att'){msg(outil==='chif'?'Essuie l\'excès avec le doigt (chiffon propre).':'Pulvérise sur tout le cordon.');return}
   q('#temps').innerHTML=[[1,'1 minute'],[15,'15 minutes'],[90,'1 h 30']].map(t=>`<button type="button" style="${bt}" data-t="${t[0]}">${t[1]}</button>`).join('');msg('Combien de temps laisses-tu agir ?');
   q('#temps').querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{if(!cov.pen.size){erreur('att0','attendre avant d\'avoir mis le pénétrant ne sert à rien.');return}att=+x.dataset.t;
    if(att<5)erreur('court','temps d\'attente trop court : le pénétrant n\'entre pas dans les défauts fins, ils restent cachés.');else if(att>60)erreur('long','temps d\'attente trop long : le pénétrant sèche, il s\'enlève mal et ressort mal.');else msg('Temps d\'action respecté. Essuie maintenant.')})});
  function agit(x,y){if(outil==='att'){msg('Choisis un temps d\'attente.');return}if(Math.abs(y-130)>70)return;const i=Math.floor((x-x0)/((x1-x0)/N));if(i<0||i>=N)return;
   const jet=(r,c,e)=>peint.push({x:x+(Math.random()-.5)*e,y:y+(Math.random()-.5)*e,r,c});
   if(outil==='net'){if(cov.pen.size){erreur('solv','nettoyant pulvérisé directement sur le pénétrant : il vide les fissures. On essuie au chiffon, à peine humidifié si besoin.');peint=peint.filter(p=>Math.abs(p.x-x)>24)}else{cov.net.add(i);jet(16,'rgba(180,210,255,.12)',0)}}
   if(outil==='pen'){if(!couvre(cov.net))erreur('ordre1','pénétrant avant un nettoyage complet : la graisse et les saletés bouchent les défauts.');if(cov.rev.size)erreur('ordre2','pénétrant après le révélateur : tout est à recommencer.');cov.pen.add(i);jet(15,'rgba(200,20,30,.45)',16)}
   if(outil==='chif'){if(!cov.pen.size){msg('Rien à essuyer pour l\'instant.');return}if(!att)erreur('noatt','essuyage sans temps d\'attente : le pénétrant n\'a pas eu le temps d\'entrer.');
    if(doigt.i!==i){doigt.i=i;cov.chif[i]++}peint=peint.filter(p=>Math.hypot(p.x-x,p.y-y)>26||!p.c.startsWith('rgba(200'))}
   if(outil==='rev'){if(!cov.pen.size)erreur('ordre3','révélateur avant le pénétrant : il n\'y a rien à révéler, et les défauts sont bouchés.');else if(!cov.chif.some(n=>n))erreur('ordre4','révélateur sans essuyage : fond tout rouge, on ne distingue rien.');cov.rev.add(i);jet(15,'rgba(255,255,255,.30)',18)}
   dessin()}
  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*260/r.height]};
  cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}doigt={id:e.pointerId,i:-1};if(!outil)msg('Choisis d\'abord une bombe.');else agit(...pos(e))};
  cv.onpointermove=e=>{if(outil&&doigt&&doigt.id===e.pointerId){e.preventDefault();agit(...pos(e))}};
  cv.onpointerup=cv.onpointercancel=()=>doigt=null;
  q('#voir').onclick=()=>{const E=[...err];
   for(const [k,n] of [['net','nettoyant'],['pen','pénétrant'],['rev','révélateur']])if(!couvre(cov[k]))E.push(cov[k].size?'zone mal couverte avec le '+n+' : un défaut peut passer inaperçu.':'étape oubliée : '+n+'.');
   if(cov.pen.size&&cov.chif.filter(n=>n>0).length<N*.9)E.push('pénétrant pas assez essuyé : fond rouge, fausses indications.');if(cov.chif.some(n=>n>3))E.push('trop essuyé : les fissures sont vidées, des défauts disparaissent.');
   dessin();if(E.length){msg('Contrôle à refaire.');q('#res').innerHTML=`<h3 style="color:#ff6b5e">Ressuage raté</h3><ul>${E.map(t=>`<li>${t}</li>`).join('')}</ul><button type="button" style="${bt}" id="re">Recommencer</button>`;q('#re').onclick=()=>ouvrir(d,'res');return}
   g.fillStyle='rgba(255,255,255,.35)';g.fillRect(30,90,840,80);
   d.fuites.forEach(f=>{rond(f.x,f.y,7,'rgba(210,0,25,.9)');rond(f.x,f.y,15,'rgba(210,0,25,.3)');if(f.t==='crat'||f.t==='reprise'){g.strokeStyle='#c10018';g.lineWidth=3;g.beginPath();g.moveTo(f.x-14,f.y+8);g.lineTo(f.x-3,f.y-3);g.lineTo(f.x+5,f.y+4);g.lineTo(f.x+15,f.y-9);g.stroke()}});
   const ok=!d.fuites.length;msg('Ressuage bien fait : lecture du résultat.');q('#res').innerHTML=`<h3 style="color:${ok?'#59f08a':'#ff6b5e'}">${ok?'Aucune indication : conforme':'Indications rouges : défauts débouchants'}</h3>${liste(d.fuites)}`}}
}
window.controle=ouvrir;
})();
