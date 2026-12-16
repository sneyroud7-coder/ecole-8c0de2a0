/* Mini-jeux communs a toutes les applis : sens des dessins, jeux pour adultes, tour de briques, rythme.
   Appele par le moteur de chaque page (window.MINIJEUX), dessins et textes originaux. */
window.MINIJEUX=(JEUX,UNIV,{W,H,R,rr,em})=>{
const rond=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const trait=(g,c,l,p)=>{g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()};
const texte=(g,t,x,y,f,c,al)=>{g.font=f;g.fillStyle=c;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)};
const hasard=a=>a[Math.floor(Math.random()*a.length)];
const melange=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---- Sens des dessins : ces emojis regardent a gauche, or le jeu avance vers la droite ---- */
const miroir=e=>(g,x,y,t)=>{g.save();g.translate(x,y);g.scale(-1,1);em(g,e,0,0,t);g.restore()};
UNIV.chevaux.jeu.cote=miroir('🐎');UNIV.tracteurs.jeu.cote=miroir('🚜');UNIV.romantique.jeu.cote=miroir('🚲');
/* ---- Route vue de haut ou de dos : le heros avance vers le haut de l'ecran ---- */
UNIV.espace.jeu.haut=(g,x,y)=>{g.save();g.translate(x,y);g.rotate(-Math.PI/4);em(g,'🚀',0,0,58);g.restore()};
UNIV.chevaux.jeu.haut=(g,x,y)=>{/* cheval et cavalier de dos */
 trait(g,'#6b4423',9,[[x-11,y+10],[x-12,y+34]]);trait(g,'#6b4423',9,[[x+11,y+10],[x+12,y+34]]);
 g.fillStyle='#8a5a2f';g.beginPath();g.ellipse(x,y+2,21,22,0,0,7);g.fill();
 trait(g,'#3b2413',8,[[x,y-4],[x+3,y+12],[x-2,y+28]]);
 trait(g,'#333',7,[[x-12,y-18],[x-23,y-2],[x-22,y+10]]);trait(g,'#333',7,[[x+12,y-18],[x+23,y-2],[x+22,y+10]]);
 g.fillStyle='#7048e8';rr(g,x-13,y-42,26,28,8);g.fill();rond(g,x,y-50,9,'#f1c27d');g.fillStyle='#1d2140';g.beginPath();g.arc(x,y-51,11,Math.PI,0);g.fill();g.fillRect(x-11,y-52,22,4)};
UNIV.tracteurs.jeu.haut=(g,x,y)=>{/* tracteur de dos */
 g.fillStyle='#1b1b1b';rr(g,x-32,y-14,17,46,6);g.fill();rr(g,x+15,y-14,17,46,6);g.fill();
 g.fillStyle='#4a4a4a';for(let i=0;i<4;i++){g.fillRect(x-31,y-8+i*10,15,3);g.fillRect(x+16,y-8+i*10,15,3)}
 g.fillStyle='#17a98c';rr(g,x-17,y-10,34,30,5);g.fill();g.fillStyle='#0e7f69';rr(g,x-20,y-42,40,8,4);g.fill();
 g.fillStyle='#bfe3ff';rr(g,x-15,y-35,30,24,3);g.fill();rond(g,x,y-20,7,'#f1c27d');g.fillStyle='#2f6fd6';g.fillRect(x-7,y-29,14,5);
 rond(g,x-11,y+2,3,'#ffd23f');rond(g,x+11,y+2,3,'#ffd23f');g.fillStyle='#777';g.fillRect(x-3,y+18,6,12)};
UNIV.rap.jeu.haut=(g,x,y)=>{/* planche vue de dessus */
 g.fillStyle='#222';[[-19,-26],[11,-26],[-19,18],[11,18]].forEach(([a,b])=>{rr(g,x+a,y+b,8,12,3);g.fill()});
 g.fillStyle='#e0782b';rr(g,x-14,y-40,28,80,14);g.fill();trait(g,'#ffd23f',3,[[x-8,y+6],[x,y-4],[x+8,y+6]]);
 g.fillStyle='#fff';rr(g,x-13,y-24,20,10,5);g.fill();rr(g,x-7,y+14,20,10,5);g.fill()};

/* ---- Velo dessine, tourne vers la droite ---- */
function velo(g,x,y,a){
 const roue=cx=>{g.strokeStyle='#2b2b38';g.lineWidth=3.5;g.beginPath();g.arc(cx,y,19,0,7);g.stroke();for(let i=0;i<4;i++)trait(g,'rgba(60,60,80,.55)',1,[[cx-Math.cos(a+i*.785)*18,y-Math.sin(a+i*.785)*18],[cx+Math.cos(a+i*.785)*18,y+Math.sin(a+i*.785)*18]])};
 roue(x-27);roue(x+27);const px=x-3,py=y+1,c='#1f7a78';
 const pied=k=>[px+Math.cos(a+k)*8,py+Math.sin(a+k)*8],jambe=(k,co)=>{const p=pied(k);trait(g,co,6,[[x-12,y-38],[(x-12+p[0])/2+12,(y-38+p[1])/2-4],p]);trait(g,'#7a2f2f',5,[p,[p[0]+7,p[1]]])};
 jambe(Math.PI,'#c99a6b');
 trait(g,c,4,[[x-27,y],[x-13,y-28],[x+17,y-28],[px,py],[x-27,y]]);trait(g,c,4,[[x-13,y-28],[px,py]]);
 trait(g,c,4,[[x+27,y],[x+16,y-38]]);trait(g,'#444',3.5,[[x+16,y-38],[x+10,y-43]]);trait(g,'#5b3a22',6,[[x-20,y-33],[x-8,y-33]]);
 g.fillStyle='#b98552';rr(g,x+20,y-41,20,14,3);g.fill();rond(g,x+25,y-44,4,'#e5484d');rond(g,x+31,y-46,4,'#ffd23f');rond(g,x+37,y-43,4,'#ff8fbf');
 jambe(0,'#e0b184');
 g.fillStyle='#c2334d';g.beginPath();g.moveTo(x-15,y-64);g.lineTo(x-3,y-64);g.lineTo(x+3,y-32);g.lineTo(x-22,y-32);g.fill();
 trait(g,'#e0b184',5,[[x-7,y-60],[x+2,y-50],[x+12,y-43]]);
 const v=Math.sin(a*.6)*3;trait(g,'#5b3a22',8,[[x-9,y-76],[x-19,y-70+v],[x-28,y-66-v]]);
 rond(g,x-6,y-74,9,'#e0b184');g.fillStyle='#5b3a22';g.beginPath();g.arc(x-8,y-76,10,Math.PI*.75,Math.PI*1.95);g.fill();
 rond(g,x-1,y-75,1.4,'#222');
}
UNIV.romantique.jeu.haut=(g,x,y)=>velo(g,x,y+20,0);

const MOTS=[['SUNSET','coucher de soleil'],['LAKE','lac'],['BRIDGE','pont'],['FLOWER','fleur'],['SUMMER','été'],['JOURNEY','voyage'],['SMILE','sourire'],['LIGHT','lumière'],['GARDEN','jardin'],['DREAM','rêve'],['MORNING','matin'],['BREAKFAST','petit-déjeuner'],['TICKET','billet'],['STATION','gare'],['WINDOW','fenêtre'],['WATER','eau'],['BREAD','pain'],['CHEESE','fromage'],['DINNER','dîner'],['HOTEL','hôtel'],['LUGGAGE','bagages'],['BEACH','plage'],['MOUNTAIN','montagne'],['STREET','rue'],['LETTER','lettre'],['CANDLE','bougie'],['MUSIC','musique'],['EVENING','soir'],['FRIEND','ami'],['HOUSE','maison'],['KITCHEN','cuisine'],['SEASIDE','bord de mer'],['WEATHER','météo'],['MIRROR','miroir'],['THANKS','merci'],['TOGETHER','ensemble']];
let sacMots=[];const mot=()=>{if(!sacMots.length)sacMots=melange(MOTS);return sacMots.pop()};
UNIV.romantique.seul=true;

JEUX.push(
/* ---------- Adultes 1 : a velo au bord du lac, ramasser un mot anglais lettre par lettre ---------- */
{id:'balade',u:'romantique',adulte:true,ic:'🚲',nom:'Balade au bord du lac',aide:'Ramasser les lettres du mot anglais, dans l\'ordre. Toucher un chemin (ou flèches gauche / droite) pour y passer. Éviter les flaques.',
 init(){const m=mot();return {m,i:0,l:1,y:430,it:[],t:.4,a:0,d:0,score:0,inv:0,fin:0,ok:0}},
 tap(s,x,y){s.l=y<400?0:y<460?1:2},key(s,k){s.l=Math.max(0,Math.min(2,s.l+(k==='d'?1:-1)))},
 step(s,dt,T){const v=150+Math.min(70,T*1.2);s.a+=dt*v/19;s.d+=dt*v;s.inv=Math.max(0,s.inv-dt);s.ok=Math.max(0,s.ok-dt);s.y+=(370+s.l*60-s.y)*Math.min(1,dt*10);
  if(s.fin>0){s.fin-=dt;if(s.fin<=0){s.m=mot();s.i=0;s.t=.2}return}
  s.t-=dt;if(s.t<=0){const b=s.m[0][s.i],ch=melange([0,1,2]);let f;do f=hasard('ABCDEFGHIKLMNOPRSTUW'.split(''));while(f===b);
   s.it.push({x:W+30,l:ch[0],c:b},{x:W+30+R(0,50),l:ch[1],c:f});if(Math.random()<.45)s.it.push({x:W+60,l:ch[2],q:1});s.t=1.75}
  for(const o of s.it){o.x-=v*dt;if(o.d||o.l!==s.l||Math.abs(o.x-92)>28||Math.abs(s.y-(370+o.l*60))>24)continue;
   if(o.q){if(s.inv<=0){s.inv=1;o.d=2;s.score=Math.max(0,s.score-1)}}
   else if(o.c===s.m[0][s.i]){o.d=1;s.i++;s.score++;s.ok=.4;if(s.i>=s.m[0].length){s.score+=3;s.fin=1.9;s.it=[];break}}
   else{o.d=1;if(s.inv<=0){s.inv=.8}}}
  s.it=s.it.filter(o=>o.x>-40&&o.d!==1)},
 draw(g,s){let c=g.createLinearGradient(0,0,0,300);c.addColorStop(0,'#3b2a63');c.addColorStop(.5,'#c9576f');c.addColorStop(1,'#ffc27a');g.fillStyle=c;g.fillRect(0,0,W,300);
  rond(g,255,232,60,'rgba(255,225,160,.25)');rond(g,255,232,34,'#ffe3a1');
  const mont=(f,y,h,co)=>{g.fillStyle=co;g.beginPath();g.moveTo(0,262);for(let x=0;x<=W+20;x+=20)g.lineTo(x,y-Math.abs(Math.sin((x+s.d*f)*.012))*h-Math.sin((x+s.d*f)*.031)*8);g.lineTo(W,262);g.fill()};
  mont(.03,232,70,'#7c4a78');mont(.07,250,38,'#54335f');
  c=g.createLinearGradient(0,260,0,330);c.addColorStop(0,'#f0a07a');c.addColorStop(1,'#5a5a94');g.fillStyle=c;g.fillRect(0,260,W,74);
  g.fillStyle='rgba(255,235,190,.5)';for(let i=0;i<6;i++)g.fillRect(228+Math.sin(s.a*.3+i)*8+i*2,266+i*10,56-i*6,2.5);
  g.fillStyle='#4f7d4c';g.fillRect(0,330,W,H-330);
  [0,1,2].forEach(l=>{g.fillStyle=l===s.l?'#e9cfa2':'#d8bd90';rr(g,-10,374+l*60,W+20,34,6);g.fill()});
  for(let i=0;i<9;i++){const x=((i*53-s.d)%(W+40)+W+40)%(W+40)-20,y=356+(i%3)*60+10;rond(g,x,y,3,['#ff8fbf','#ffd23f','#fff'][i%3])}
  for(const o of s.it){const y=386+o.l*60;if(o.q){g.fillStyle='#6f8fc0';g.beginPath();g.ellipse(o.x,y+6,26,8,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(o.x-6,y+4,9,2.5,0,0,7);g.fill()}
   else{g.fillStyle='#fffaf0';g.strokeStyle='#c2334d';g.lineWidth=2.5;rr(g,o.x-17,y-24,34,34,9);g.fill();g.stroke();texte(g,o.c,o.x,y-6,'bold 22px Georgia,serif','#3b2a63')}}
  g.globalAlpha=s.inv>0&&Math.floor(s.inv*10)%2?.45:1;velo(g,92,s.y,s.a);g.globalAlpha=1;
  g.fillStyle='rgba(30,18,50,.62)';rr(g,14,14,W-28,78,14);g.fill();texte(g,s.m[1],W/2,34,'italic 17px Georgia,serif','#ffe3c2');
  const L=s.m[0],p=Math.min(32,(W-50)/L.length),x0=W/2-(L.length-1)*p/2;
  for(let i=0;i<L.length;i++){const fait=i<s.i;texte(g,fait?L[i]:i===s.i&&!s.fin?L[i]:'·',x0+i*p,66,'bold 24px Georgia,serif',fait?'#fff':'rgba(255,210,63,.95)')}
  if(s.fin>0){g.fillStyle='rgba(194,51,77,.94)';rr(g,30,130,W-60,74,16);g.fill();texte(g,L.toLowerCase(),W/2,155,'bold 26px Georgia,serif','#fff');texte(g,s.m[1],W/2,184,'italic 17px Georgia,serif','#ffe3c2')}}},
/* ---------- Adultes 2 : le bouquet ---------- */
{id:'bouquet',u:'romantique',adulte:true,ic:'💐',nom:'Le bouquet',aide:'Toucher un groupe d\'au moins 3 dessins identiques qui se touchent. Plus le groupe est grand, plus il rapporte.',
 F:['🦋','🌻','🌸','🌷','🍀'],
 init(){const s={g:[],score:0,fx:[],no:0};do s.g=Array.from({length:6},()=>Array.from({length:7},()=>({f:Math.floor(Math.random()*5),dy:R(-420,-300)})));while(!this.coup(s));return s},
 groupe(s,c,l){const f=s.g[c][l].f,v=new Set([c+','+l]),q=[[c,l]];while(q.length){const [a,b]=q.pop();for(const [x,y] of [[a+1,b],[a-1,b],[a,b+1],[a,b-1]])if(s.g[x]&&s.g[x][y]&&s.g[x][y].f===f&&!v.has(x+','+y)){v.add(x+','+y);q.push([x,y])}}return [...v].map(k=>k.split(',').map(Number))},
 coup(s){for(let c=0;c<6;c++)for(let l=0;l<7;l++)if(this.groupe(s,c,l).length>2)return true;return false},
 tap(s,x,y){const c=Math.floor((x-12)/56),l=Math.floor((y-112)/56);if(!s.g[c]||!s.g[c][l]||Math.abs(s.g[c][l].dy)>8)return;const G=this.groupe(s,c,l);if(G.length<3){s.no=.35;s.nc=c;s.nl=l;return}
  const pts=G.length*(G.length-2);s.score+=pts;s.fx.push({x,y,t:0,w:'+'+pts});
  for(let a=0;a<6;a++){const parti=G.filter(q=>q[0]===a).map(q=>q[1]);if(!parti.length)continue;const reste=s.g[a].map((o,i)=>({o,i})).filter(q=>!parti.includes(q.i)),n=parti.length;
   s.g[a]=Array.from({length:n},()=>({f:Math.floor(Math.random()*5),dy:-n*56-R(0,20)})).concat(reste.map((q,k)=>{q.o.dy+=(q.i-(n+k))*56;return q.o}))}
  let i=0;while(!this.coup(s)&&i++<200)s.g.forEach(k=>k.forEach(o=>o.f=Math.floor(Math.random()*5)))},
 key(){},step(s,dt){s.no=Math.max(0,s.no-dt);s.g.forEach(k=>k.forEach(o=>{o.dy=o.dy<0?Math.min(0,o.dy+dt*620):0}));s.fx.forEach(f=>f.t+=dt);s.fx=s.fx.filter(f=>f.t<.9)},
 draw(g,s){const c=g.createLinearGradient(0,0,0,H);c.addColorStop(0,'#fdf3ec');c.addColorStop(1,'#f3d9dc');g.fillStyle=c;g.fillRect(0,0,W,H);
  texte(g,'Le bouquet',W/2,42,'italic 28px Georgia,serif','#7a2f45');trait(g,'#d9a5ae',1.5,[[90,68],[270,68]]);
  g.fillStyle='rgba(255,255,255,.65)';rr(g,8,106,W-16,404,16);g.fill();
  g.save();g.beginPath();g.rect(8,106,W-16,404);g.clip();
  s.g.forEach((k,a)=>k.forEach((o,l)=>{const t=s.no>0&&s.nc===a&&s.nl===l?Math.sin(s.no*50)*4:0;em(g,this.F[o.f],12+a*56+28+t,112+l*56+30+o.dy,38)}));g.restore();
  s.fx.forEach(f=>{g.globalAlpha=1-f.t/.9;texte(g,f.w,f.x,f.y-20-f.t*50,'bold 30px Georgia,serif','#c2334d');g.globalAlpha=1})}},
/* ---------- Adultes 3 : lettres melees ---------- */
{id:'lettres',u:'romantique',adulte:true,ic:'💌',nom:'Le mot mêlé',aide:'Retrouver le mot anglais : toucher les lettres dans l\'ordre. « Un indice » montre la suivante (sans point).',
 neuf(s){const m=mot();let o;do o=melange(m[0].split(''));while(o.join('')===m[0]);const n=o.length,pl=n<=5?n:Math.ceil(n/2);
  s.m=m;s.i=0;s.aide=0;s.ind=-1;s.L=o.map((c,k)=>{const r=k<pl?0:1,nb=r?n-pl:pl,q=r?k-pl:k;return {c,x:W/2+(q-(nb-1)/2)*64,y:320+r*70,u:0}})},
 init(){const s={score:0,fin:0,no:0};this.neuf(s);return s},
 tap(s,x,y){if(s.fin>0)return;if(y>455&&y<505&&x>110&&x<250){const c=s.m[0][s.i];s.ind=s.L.findIndex(t=>!t.u&&t.c===c);s.aide++;return}
  const t=s.L.find(t=>!t.u&&Math.abs(t.x-x)<31&&Math.abs(t.y-y)<33);if(!t)return;if(t.c===s.m[0][s.i]){t.u=1;s.i++;s.ind=-1;if(s.i>=s.m[0].length){s.score+=Math.max(1,s.m[0].length-s.aide*2);s.fin=1.7}}else{s.no=.4;s.nt=t}},
 key(){},step(s,dt){s.no=Math.max(0,s.no-dt);if(s.fin>0&&(s.fin-=dt)<=0)this.neuf(s)},
 draw(g,s){const c=g.createLinearGradient(0,0,0,H);c.addColorStop(0,'#24304f');c.addColorStop(1,'#4b3557');g.fillStyle=c;g.fillRect(0,0,W,H);
  g.fillStyle='#fbf3e4';rr(g,26,60,W-52,180,10);g.fill();trait(g,'#e2d3b8',2,[[26,66],[W/2,140],[W-26,66]]);rond(g,W/2,140,15,'#c2334d');texte(g,'♥',W/2,141,'16px Georgia,serif','#fff');
  texte(g,s.m[1],W/2,180,'italic 22px Georgia,serif','#3b2a43');
  const L=s.m[0],p=Math.min(32,(W-90)/L.length),x0=W/2-(L.length-1)*p/2;for(let i=0;i<L.length;i++){trait(g,'#b9a27c',2,[[x0+i*p-p*.36,226],[x0+i*p+p*.36,226]]);if(i<s.i)texte(g,L[i],x0+i*p,212,'bold 23px Georgia,serif',s.fin>0?'#1f7a4d':'#3b2a43')}
  s.L.forEach((t,k)=>{if(t.u)return;const dx=s.no>0&&s.nt===t?Math.sin(s.no*50)*5:0;g.fillStyle=k===s.ind?'#ffd98a':'#fffaf0';rr(g,t.x-27+dx,t.y-29,54,58,12);g.fill();texte(g,t.c,t.x+dx,t.y+1,'bold 27px Georgia,serif','#3b2a43')});
  if(s.fin>0)texte(g,'« '+L.toLowerCase()+' »',W/2,350,'italic bold 30px Georgia,serif','#ffe3c2');
  else{g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.5;rr(g,110,458,140,44,22);g.stroke();texte(g,'Un indice',W/2,481,'16px Georgia,serif','#fff')}}},
/* ---------- Tracteurs et briques : la tour ---------- */
{id:'tour',u:'tracteurs',ic:'🧱',nom:'La tour de briques',aide:'Touche l\'écran (ou barre d\'espace) pour poser la brique juste au-dessus de la tour. Bien alignée, elle reste entière !',
 C:['#e5484d','#ffb020','#2f9e44','#2f6fd6','#8a4fd0','#e0782b'],
 init(){return {p:[{x:105,w:150,c:0}],x:0,s:1,n:1,w:150,score:0,cam:0,ch:[],fx:0,bien:0}},
 tap(s){const b=s.p[s.p.length-1],g=Math.max(b.x,s.x),d=Math.min(b.x+b.w,s.x+s.w);let x=g,w=d-g;
  if(Math.abs(s.x-b.x)<7){x=b.x;w=b.w;s.bien++;s.fx=.8;if(s.bien%3===0){w=Math.min(150,w+18);x=Math.max(0,Math.min(W-w,x-9))}}else s.bien=0;
  const y=s.p.length;if(w<14){s.ch.push({x:s.x,w:s.w,n:y,c:s.n%6,v:0,dy:0});s.p=[{x:105,w:150,c:s.n%6}];s.w=150;s.perdu=1.2;s.n++;s.x=0;return}
  if(w<s.w-1&&x!==b.x||w<s.w-1)s.ch.push({x:s.x<b.x?s.x:d,w:Math.max(4,s.w-w),n:y,c:s.n%6,v:0,dy:0});
  s.p.push({x,w,c:s.n%6});s.n++;s.w=w;s.score++;if(s.fx===.8)s.score++;s.s=Math.random()<.5?1:-1;s.x=s.s>0?-20:W-w+20},
 key(s,k){if(k==='h')this.tap(s)},
 step(s,dt){s.x+=s.s*dt*Math.min(250,110+s.p.length*7);if(s.x>W-s.w+24)s.s=-1;if(s.x<-24)s.s=1;s.fx=Math.max(0,s.fx-dt);s.perdu=Math.max(0,(s.perdu||0)-dt);
  const but=Math.max(0,s.p.length-8)*28;s.cam+=(but-s.cam)*Math.min(1,dt*5);s.ch.forEach(c=>{c.v+=900*dt;c.dy+=c.v*dt});s.ch=s.ch.filter(c=>c.dy<700)},
 draw(g,s){const c=g.createLinearGradient(0,0,0,H);c.addColorStop(0,'#8fd0ff');c.addColorStop(1,'#e8f7ff');g.fillStyle=c;g.fillRect(0,0,W,H);
  [[60,90],[250,150],[150,40]].forEach(([x,y],i)=>{const q=y+s.cam*(.15+i*.05);if(q<H)[0,18,38].forEach((d,k)=>rond(g,x+d,q-(k===1?7:0),k===1?18:14,'#fff'))});
  const sol=470+s.cam;g.fillStyle='#69b34c';g.fillRect(0,sol,W,400);
  if(sol<H+60)miroir('🚜')(g,52,sol-20,50);
  const brique=(x,y,w,co)=>{g.fillStyle=co;for(let a=x+8;a+14<=x+w-2;a+=24){rr(g,a,y-6,14,8,2);g.fill()}rr(g,x,y,w,27,3);g.fill();g.fillStyle='rgba(255,255,255,.28)';g.fillRect(x+2,y+2,Math.max(0,w-4),5);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x+2,y+21,Math.max(0,w-4),4)};
  s.p.forEach((b,i)=>{const y=sol-28*(i+1);if(y<H+20&&y>-40)brique(b.x,y,b.w,this.C[b.c])});
  s.ch.forEach(b=>brique(b.x,sol-28*(b.n+1)+b.dy,b.w,this.C[b.c]));
  const y=sol-28*(s.p.length+1)-16;trait(g,'#555',2,[[s.x+s.w/2,0],[s.x+s.w/2,y-14]]);trait(g,'#555',2,[[s.x+6,y-4],[s.x+s.w/2,y-16],[s.x+s.w-6,y-4]]);brique(s.x,y,s.w,this.C[s.n%6]);
  texte(g,s.p.length+(s.p.length>1?' étages':' étage'),W-14,24,'bold 18px system-ui','#1d2140','right');
  if(s.fx>0)texte(g,'Pile dessus !',W/2,70,'bold 28px system-ui','#1f7a4d');if(s.perdu>0)texte(g,'On recommence une tour !',W/2,70,'bold 22px system-ui','#b42318')}},
/* ---------- Rap : garder le rythme ---------- */
{id:'rythme',u:'rap',ic:'🥁',nom:'Dans le tempo',aide:'Touche la colonne quand la note arrive sur la ligne (ou flèches gauche, haut, droite). Le son aide, mais le jeu marche aussi sans.',
 init(){let a=null;try{a=window.__mjAudio||(window.__mjAudio=new (window.AudioContext||window.webkitAudioContext)());a.resume()}catch(e){}return {a,n:[],b:0,t:0,score:0,serie:0,fx:[],pl:[0,0,0]}},
 son(s,f,d,v){const a=s.a;if(!a||a.state!=='running')return;const o=a.createOscillator(),k=a.createGain(),t=a.currentTime;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f*.35),t+d);k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(k);k.connect(a.destination);o.start(t);o.stop(t+d)},
 joue(s,c){s.pl[c]=.18;let b=null;for(const o of s.n)if(!o.d&&o.c===c&&Math.abs(o.y-440)<52&&(!b||Math.abs(o.y-440)<Math.abs(b.y-440)))b=o;
  if(!b){s.serie=0;return}b.d=1;const p=Math.abs(b.y-440)<20;s.serie++;s.score+=(p?2:1)+(s.serie>=10?1:0);s.fx.push({x:60+c*120,t:0,w:p?'PARFAIT':'BIEN'});this.son(s,[330,440,550][c],.16,.12)},
 tap(s,x){this.joue(s,Math.max(0,Math.min(2,Math.floor(x/120))))},key(s,k){this.joue(s,k==='g'?0:k==='d'?2:1)},
 step(s,dt,T){const tempo=60/Math.min(112,84+T*.35);s.t-=dt;if(s.t<=0){s.t+=tempo/2;const i=s.b++%8;if(i%4===0)this.son(s,140,.16,.35);else if(i%4===2)this.son(s,900,.05,.1);
   if(i%2===0||Math.random()<Math.min(.4,T*.008)){const c=Math.floor(Math.random()*3);s.n.push({c,y:440-220*Math.round(2/(tempo/2))*(tempo/2)})}}
  for(const o of s.n){o.y+=220*dt;if(!o.d&&o.y>496){o.d=2;s.serie=0}}s.n=s.n.filter(o=>!o.d);s.fx.forEach(f=>f.t+=dt);s.fx=s.fx.filter(f=>f.t<.5);s.pl=s.pl.map(p=>Math.max(0,p-dt));s.bat=s.t/(tempo/2)},
 draw(g,s){const c=g.createLinearGradient(0,0,0,H);c.addColorStop(0,'#17121f');c.addColorStop(1,'#3a1d4a');g.fillStyle=c;g.fillRect(0,0,W,H);
  const CO=['#ff5d8f','#ffd23f','#3ddbd9'];for(let i=0;i<12;i++){const h=20+Math.abs(Math.sin(i*1.7+s.b))*60*(s.bat||0);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(i*30+4,H-h,22,h)}
  [0,1,2].forEach(i=>{g.fillStyle=s.pl[i]>0?'rgba(255,255,255,.16)':'rgba(255,255,255,.05)';g.fillRect(i*120+6,0,108,H);g.strokeStyle=CO[i];g.lineWidth=5;g.beginPath();g.arc(60+i*120,440,32,0,7);g.stroke()});
  for(const o of s.n){const x=60+o.c*120;if(o.y<-30)continue;rond(g,x,o.y,25,CO[o.c]);rond(g,x,o.y,10,'#17121f');rond(g,x,o.y,3,'#fff')}
  for(const f of s.fx){g.globalAlpha=1-f.t/.5;texte(g,f.w,f.x,385-f.t*50,'italic 900 19px system-ui','#fff');g.globalAlpha=1}
  if(s.serie>1)texte(g,'Série ×'+s.serie,W/2,26,'bold 18px system-ui','#fff')}}
);
const IC={voiture:'🛣️',monstre:'⛰️',etoiles:'⭐',licorne:'🦄',vaisseau:'🚀',dojo:'🥋'};JEUX.forEach(j=>{if(!j.ic)j.ic=IC[j.id]||'🎲'});
};
