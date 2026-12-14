/* Envoie au tableau Google le resume d'entrainement (surnom, minutes, reussite, erreur frequente). */
(()=>{const URL_S='https://script.google.com/macros/s/AKfycbyvE3CjyngqNrMF-1g8c-ayHWJ7tHIFXqViT8qhHcvfmFrL1Lkq1H5BMLIOmdrCXZUnNg/exec';
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
let vu='';
function envoyer(){const C=window.RECOMP;if(!C)return;const D=lire('recomp-v1-'+C.app),B=lire('rparent-v1-'+C.app);if(!D||!B)return;
 const types=(window.RPARENT||{}).types||{},lignes=[];
 for(const p of D.p){const r=B[p.id];if(!r||!r.h)continue;
  for(const d of Object.keys(r.h).sort().slice(-14)){const h=r.h[d];if(!h.sec&&!h.n)continue;
   const err=Object.entries(r.e||{}).map(([t,e])=>[(types[t]||{}).nom||t,(e.j||{})[d]||0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])[0];
   lignes.push({app:C.app,id:p.id,pseudo:p.n,date:d,sec:h.sec,ok:h.ok,n:h.n,erreur:err?err[0]:''})}}
 const corps=JSON.stringify({action:'suivi',lignes});if(!lignes.length||corps===vu)return;
 fetch(URL_S,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:corps,keepalive:true}).then(()=>{vu=corps}).catch(()=>{})}
addEventListener('visibilitychange',()=>{if(document.hidden)envoyer()});
setInterval(envoyer,120000);setTimeout(envoyer,5000);
})();
/* bouton « Voir tout le monde » dans l'espace parent (ouvre la page protegee par le code) */
new MutationObserver(()=>{const t=document.getElementById('rp-tabs');if(!t||document.getElementById('rp-tous'))return;
 const a=document.createElement('a');a.id='rp-tous';a.href='../adultes/';a.className='rc-btn go';a.textContent='Voir tout le monde (avec le code)';a.style.cssText='display:block;text-align:center;text-decoration:none;margin:8px 0';t.before(a)}).observe(document.documentElement,{childList:true,subtree:true});
