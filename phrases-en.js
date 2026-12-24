/* Moteur commun des phrases d'anglais : lire, comprendre, écouter, compléter, remettre dans l'ordre, dialogues. */
function PHRASES_EN(THEMES,DIALOGUES,opt){
const cle=opt.cle,X=Object.assign({
  lire:"Lis, écoute et répète à voix haute.",
  ecoute:"Écoute : que veut dire la phrase ?",
  sens:"Que veut dire la phrase ?",
  trou:"Complète la phrase.",
  ordre:"Remets les mots dans l'ordre.",
  duo:"Maintenant, jouez le dialogue à deux !",
  intro:"Des phrases pour lire, écouter et parler.",
  relire:"Phrases à relire par un adulte."},opt.textes);
const liste=[];
for(const t of THEMES)t.liste=t.phrases.trim().split('\n').map((l,k)=>{const [en,fr,trou,aussi]=l.split('|');const x={id:'ph-'+t.id+'-'+(k+1),en,fr,trou,aussi:aussi?aussi.split(';'):[],theme:t.id};liste.push(x);return x});
const nu=m=>m.replace(/[.,!?]+$/,'');
function aTrou(x){const w=x.en.split(' '),i=w.findIndex(m=>nu(m)===x.trou);if(i<0)return null;return w.map((m,k)=>k===i?'___'+m.slice(x.trou.length):m).join(' ')}
const tuiles=x=>x.en.replace(/[.,!?]/g,'').split(' ');
const memeOrdre=(a,x)=>[tuiles(x)].concat((x.aussi||[]).map(en=>tuiles({en}))).some(t=>a.join(' ').toLowerCase()===t.join(' ').toLowerCase());
const peutOrdre=x=>tuiles(x).length>=3;
/* séance : on lit et écoute, on comprend, puis on construit la phrase */
function composer(l,vues,avecSon,alea){
  alea=alea||Math.random;
  const L=l.map(x=>({x,v:vues[x.id]||0,r:alea()})).sort((a,b)=>a.v-b.v||a.r-b.r).slice(0,6).map(o=>o.x),f=[];
  const un=(x,k)=>f.push({x,k:k==='ordre'&&!peutOrdre(x)?'trou':!avecSon&&k==='ecoute'?'sens':k});
  L.slice(0,3).forEach(x=>un(x,'lire'));L.slice(0,3).forEach(x=>un(x,'sens'));L.slice(3).forEach(x=>un(x,'ecoute'));
  L.slice(0,3).forEach(x=>un(x,'ordre'));L.slice(3).forEach(x=>un(x,'trou'));
  return f;
}

/* ---------- page ---------- */
let A,theme=0,file=null,pos=0;
const vues=()=>{try{return JSON.parse(localStorage.getItem(cle))||{}}catch(e){return{}}};
function compter(id){const v=vues();v[id]=(v[id]||0)+1;try{localStorage.setItem(cle,JSON.stringify(v))}catch(e){}}
function suite(){pos++;etape()}
function fini(ok,id,html){
  if(id){A.hit(id,'phr',ok)}
  const fb=A.stage.querySelector('#fb');
  fb.outerHTML=`<div class="fb ${ok?'ok':'no'}"><b class="t">${ok?A.bravo():'Presque !'}</b>${html}</div><div class="row"><button class="big" type="button" id="next">Suivant →</button></div>`;
  A.stage.querySelector('#next').onclick=suite;A.stage.querySelector('#next').focus({preventScroll:true});
}
function etape(){
  const s=A.stage,e=A.esc;
  if(pos>=file.length){
    s.innerHTML=`<p class="ask">Série terminée, bravo !</p><div class="row"><button class="big" type="button" id="re">Une autre série</button><button class="ghost" type="button" id="menu">Choisir</button></div>`;
    s.querySelector('#re').onclick=()=>lancer(theme);s.querySelector('#menu').onclick=vue;return}
  const {x,k}=file[pos],t=THEMES.find(y=>y.id===x.theme),num=`<p class="hint">${pos+1} / ${file.length}</p>`;
  const en=`<b lang="en">${e(x.en)}</b> ${A.sayBtn(x.en)}`;
  if(k==='lire'){
    compter(x.id);
    s.innerHTML=`${num}<p class="ask">${X.lire}</p><div class="word sent" lang="en">${e(x.en)} ${A.sayBtn(x.en)}</div><div id="fb"></div><div class="row"><button class="big" type="button" id="voir">Voir en français</button></div>`;
    A.say(x.en);
    s.querySelector('#voir').onclick=ev=>{s.querySelector('#fb').innerHTML=`<p style="font-size:22px">${e(x.fr)}</p>`;ev.target.textContent='Suivant →';ev.target.onclick=suite};return}
  if(k==='sens'||k==='ecoute'){
    const opts=A.shuf([x].concat(A.shuf(t.liste.filter(y=>y.fr!==x.fr)).slice(0,2))).map(y=>y.fr);
    s.innerHTML=`${num}<p class="ask">${k==='ecoute'?X.ecoute:X.sens}</p><div class="word sent" lang="en">${k==='ecoute'?A.sayBtn(x.en):e(x.en)+' '+A.sayBtn(x.en)}</div><div class="opts">${opts.map((o,i)=>`<button class="opt" type="button" data-k="${i}">${e(o)}</button>`).join('')}</div><div id="fb"></div>`;
    if(k==='ecoute')A.say(x.en);
    s.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.k],ok=o===x.fr;
      s.querySelectorAll('.opt').forEach(c=>{c.disabled=true;if(opts[+c.dataset.k]===x.fr)c.classList.add('ok')});if(!ok)b.classList.add('no');
      fini(ok,x.id,`<p>${en}</p>`)});return}
  if(k==='trou'){
    const autres=A.shuf(t.liste.filter(y=>y.trou.toLowerCase()!==x.trou.toLowerCase())).slice(0,3).map(y=>y.trou);
    const opts=A.shuf([x.trou].concat(autres));
    s.innerHTML=`${num}<p class="ask">${X.trou}</p><div class="word sent" lang="en">${e(aTrou(x))}</div><p class="hint">${e(x.fr)}</p><div class="opts">${opts.map((o,i)=>`<button class="opt" type="button" data-k="${i}" lang="en">${e(o)}</button>`).join('')}</div><div id="fb"></div>`;
    s.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.k],ok=o===x.trou;
      s.querySelectorAll('.opt').forEach(c=>{c.disabled=true;if(opts[+c.dataset.k]===x.trou)c.classList.add('ok')});if(!ok)b.classList.add('no');
      A.say(x.en);fini(ok,x.id,`<p>${en}</p>`)});return}
  /* remettre dans l'ordre */
  let dispo=A.shuf(tuiles(x));if(memeOrdre(dispo,x))dispo.reverse();
  let pris=[];
  s.innerHTML=`${num}<p class="ask">${X.ordre}</p><p class="hint">${e(x.fr)}</p><div id="zone" class="row" style="min-height:58px;border:2px dashed #aaa;border-radius:12px;padding:6px;flex-wrap:wrap"></div><div id="mots" class="row" style="flex-wrap:wrap"></div><div id="fb"></div>`;
  const dessine=()=>{
    const tu=(m,i,a)=>`<button type="button" class="ghost" lang="en" data-${a}="${i}">${e(m)}</button>`;
    s.querySelector('#zone').innerHTML=pris.map((m,i)=>tu(m,i,'p')).join('');
    s.querySelector('#mots').innerHTML=dispo.map((m,i)=>tu(m,i,'d')).join('');
    s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{pris.push(dispo.splice(+b.dataset.d,1)[0]);dessine();
      if(!dispo.length){const ok=memeOrdre(pris,x);s.querySelectorAll('[data-p]').forEach(c=>c.disabled=true);A.say(x.en);fini(ok,x.id,`<p>${en}</p>`)}});
    s.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{dispo.push(pris.splice(+b.dataset.p,1)[0]);dessine()});
  };
  dessine();
}
function lancer(i){theme=i;pos=0;file=composer(THEMES[i].liste,vues(),A.son);etape()}
function dialogue(d){
  const s=A.stage,e=A.esc,D=DIALOGUES[d];
  s.innerHTML=`<p class="ask">${e(D.titre)}</p>${D.lignes.map(([q,en,fr])=>`<p><b>${q} :</b> <span lang="en">${e(en)}</span> ${A.sayBtn(en)}<span class="tr hint" hidden><br>${e(fr)}</span></p>`).join('')}
  <div class="row"><button class="ghost" type="button" id="tr">Voir en français</button><button class="big" type="button" id="qs">Questions</button></div>`;
  s.querySelector('#tr').onclick=()=>s.querySelectorAll('.tr').forEach(x=>x.hidden=!x.hidden);
  const q=(i,score)=>{
    if(i>=D.questions.length){s.innerHTML=`<p class="ask">${score} / ${D.questions.length}. ${X.duo}</p><div class="row"><button class="big" type="button" id="relire">Relire</button><button class="ghost" type="button" id="menu">Choisir</button></div>`;
      s.querySelector('#relire').onclick=()=>dialogue(d);s.querySelector('#menu').onclick=vue;return}
    const [txt,o,r]=D.questions[i],bon=o[r],opts=A.shuf(o);
    s.innerHTML=`<p class="ask">${e(txt)}</p><div class="opts">${opts.map((v,k)=>`<button class="opt" type="button" data-k="${k}">${e(v)}</button>`).join('')}</div><div id="fb"></div>`;
    s.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=opts[+b.dataset.k]===bon;
      s.querySelectorAll('.opt').forEach(c=>{c.disabled=true;if(opts[+c.dataset.k]===bon)c.classList.add('ok')});if(!ok)b.classList.add('no');
      A.hit('dlg-'+d,'phr',ok);
      s.querySelector('#fb').innerHTML=`<div class="row"><button class="big" type="button" id="next">Suivant →</button></div>`;
      s.querySelector('#next').onclick=()=>q(i+1,score+(ok?1:0))});
  };
  s.querySelector('#qs').onclick=()=>q(0,0);
}
function vue(){
  const s=A.stage,v=vues();
  s.innerHTML=`<p class="ask">${X.intro}</p>
  ${THEMES.map((t,i)=>`<div class="row"><button class="big" type="button" data-t="${i}">${A.esc(t.nom)}</button><span class="hint">${t.liste.filter(x=>v[x.id]).length}/${t.liste.length} lues</span></div><p class="hint">${A.esc(t.aide)}</p>`).join('')}
  <p class="ask">Les dialogues</p>${DIALOGUES.map((d,i)=>`<div class="row"><button class="ghost" type="button" data-d="${i}">${A.esc(d.titre)}</button></div>`).join('')}
  <p class="hint">${X.relire}</p>`;
  s.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>lancer(+b.dataset.t));
  s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>dialogue(+b.dataset.d));
}
function ouvrir(api){A=api;vue()}
return{THEMES,DIALOGUES,liste,aTrou,tuiles,memeOrdre,peutOrdre,composer,ouvrir};
}
if(typeof module!=='undefined')module.exports=PHRASES_EN;
