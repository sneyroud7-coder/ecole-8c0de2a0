/* Questions sur les cantons : chefs-lieux, abréviations, langues. À relire.
   canton|abréviation|chef-lieu|langues officielles */
const QUIZ=(()=>{
const C=`Zurich|ZH|Zurich|allemand
Berne|BE|Berne|allemand et français
Lucerne|LU|Lucerne|allemand
Uri|UR|Altdorf|allemand
Schwytz|SZ|Schwytz|allemand
Obwald|OW|Sarnen|allemand
Nidwald|NW|Stans|allemand
Glaris|GL|Glaris|allemand
Zoug|ZG|Zoug|allemand
Fribourg|FR|Fribourg|allemand et français
Soleure|SO|Soleure|allemand
Bâle-Ville|BS|Bâle|allemand
Bâle-Campagne|BL|Liestal|allemand
Schaffhouse|SH|Schaffhouse|allemand
Appenzell Rhodes-Extérieures|AR|Herisau|allemand
Appenzell Rhodes-Intérieures|AI|Appenzell|allemand
Saint-Gall|SG|Saint-Gall|allemand
Grisons|GR|Coire|allemand, romanche et italien
Argovie|AG|Aarau|allemand
Thurgovie|TG|Frauenfeld|allemand
Tessin|TI|Bellinzone|italien
Vaud|VD|Lausanne|français
Valais|VS|Sion|allemand et français
Neuchâtel|NE|Neuchâtel|français
Genève|GE|Genève|français
Jura|JU|Delémont|français`.split('\n').map(l=>{const [nom,ab,chef,langue]=l.split('|');return{nom,ab,chef,langue}});
const ROMANDS=['Fribourg','Vaud','Valais','Neuchâtel','Genève','Jura'];
const TYPES={
  chef:{nom:'Chefs-lieux',q:c=>`Quel est le chef-lieu du canton : ${c.nom} ?`,r:c=>c.chef},
  canton:{nom:'Ville → canton',q:c=>`${c.chef} est le chef-lieu de quel canton ?`,r:c=>c.nom},
  ab:{nom:'Abréviations',q:c=>`Sur une plaque, « ${c.ab} » désigne quel canton ?`,r:c=>c.nom},
  langue:{nom:'Langues',q:c=>`Quelles sont les langues officielles : ${c.nom} ?`,r:c=>c.langue}
};
function question(type,liste,poids,alea){
  alea=alea||Math.random;poids=poids||{};
  const melange=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(alea()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const w=liste.map(c=>1+2*(poids[type+c.ab]||0));let r=alea()*w.reduce((a,b)=>a+b,0),i=0;
  while(i<liste.length-1&&(r-=w[i])>0)i++;
  const c=liste[i],T=TYPES[type],bon=T.r(c);
  const autres=[...new Set(melange(C).map(T.r))].filter(x=>x!==bon).slice(0,3);
  return{c,type,texte:T.q(c),bon,choix:melange([bon].concat(autres))};
}
const listeDe=zone=>zone==='r'?C.filter(c=>ROMANDS.includes(c.nom)):C;

/* ---------- page ---------- */
function page(){
  const racine=document.getElementById('quiz');if(!racine)return;
  const lire=()=>{try{return JSON.parse(localStorage.getItem('cantons-quiz'))||{}}catch(e){return{}}};
  const E=Object.assign({type:'chef',zone:'r',poids:{},ok:0,n:0},lire());
  const garder=()=>{try{localStorage.setItem('cantons-quiz',JSON.stringify(E))}catch(e){}};
  const e=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
  const b=(attr,val,txt,on)=>`<button type="button" class="qz" data-${attr}="${val}" aria-pressed="${on}">${txt}</button>`;
  let q,fait;
  function dessine(){
    q=question(E.type,listeDe(E.zone),E.poids);fait=false;
    racine.innerHTML=`<h2>Questions sur les cantons</h2>
    <div class="qzr">${b('z','r','Suisse romande',E.zone==='r')}${b('z','s','Toute la Suisse',E.zone==='s')}</div>
    <div class="qzr">${Object.entries(TYPES).map(([k,t])=>b('t',k,t.nom,E.type===k)).join('')}</div>
    <p class="qzq">${e(q.texte)}</p><div class="qzc">${q.choix.map((c,i)=>`<button type="button" class="qz choix" data-c="${i}">${e(c)}</button>`).join('')}</div>
    <p class="qzf" role="status"></p><p class="qzn">${E.ok} juste${E.ok>1?'s':''} sur ${E.n}. À relire par un adulte.</p>`;
    racine.querySelectorAll('[data-z]').forEach(x=>x.onclick=()=>{E.zone=x.dataset.z;garder();dessine()});
    racine.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{E.type=x.dataset.t;garder();dessine()});
    racine.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{
      if(fait)return;fait=true;const rep=q.choix[+x.dataset.c],ok=rep===q.bon,k=q.type+q.c.ab;
      E.n++;if(ok){E.ok++;E.poids[k]=Math.max(0,(E.poids[k]||0)-1);if(window.RP)RP.juste()}else E.poids[k]=Math.min(4,(E.poids[k]||0)+1);
      garder();
      racine.querySelectorAll('[data-c]').forEach(y=>{if(q.choix[+y.dataset.c]===q.bon)y.classList.add('ok')});if(!ok)x.classList.add('ko');
      racine.querySelector('.qzf').innerHTML=(ok?'<b>Bravo !</b> ':'<b>Presque !</b> ')+`${e(q.c.nom)} (${q.c.ab}) : chef-lieu ${e(q.c.chef)}, ${e(q.c.langue)}.`;
      const s=document.createElement('button');s.type='button';s.className='qz';s.textContent='Question suivante →';s.onclick=dessine;racine.querySelector('.qzf').append(document.createElement('br'),s);
    });
  }
  dessine();
}
if(typeof document!=='undefined'){const st=document.createElement('style');
  st.textContent='#quiz{max-width:640px;margin:24px auto;padding:16px;border-radius:16px;background:#fff;color:#1b2333;box-shadow:0 2px 10px #0002}#quiz h2{margin:0 0 10px;font-size:22px}.qzr,.qzc{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}.qz{min-height:44px;padding:8px 14px;border-radius:10px;border:2px solid #c5cbda;background:#fff;color:#1b2333;font:600 16px system-ui,sans-serif;cursor:pointer}.qz[aria-pressed=true]{background:#1b2333;color:#fff}.qz.choix{flex:1 1 45%}.qz.ok{background:#d9f2df;border-color:#1f7a3f}.qz.ko{background:#fde0e0;border-color:#b3261e}.qzq{font-size:20px;font-weight:700}.qzn{font-size:14px;color:#555}';
  document.head.append(st);document.readyState==='loading'?addEventListener('DOMContentLoaded',page):page()}
return{C,ROMANDS,TYPES,question,listeDe};
})();
if(typeof module!=='undefined')module.exports=QUIZ;
