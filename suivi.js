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
/* blocage decide par un adulte : ecran ferme pour le profil concerne (dernier etat garde hors ligne) */
(()=>{const URL_S='https://script.google.com/macros/s/AKfycbyvE3CjyngqNrMF-1g8c-ayHWJ7tHIFXqViT8qhHcvfmFrL1Lkq1H5BMLIOmdrCXZUnNg/exec';
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
function voir(){const C=window.RECOMP;let cle='allemand';if(C){const D=lire('recomp-v1-'+C.app);cle=C.app+'|'+(D&&D.a)}
 const b=(lire('suivi-bloques')||[]).includes(cle);let v=document.getElementById('bloque');
 if(b&&!v){v=document.createElement('div');v.id='bloque';v.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#1c2233;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:20px/1.5 system-ui,sans-serif';
  v.innerHTML='<div><b>Accès en pause.</b><br>Vois avec un adulte.</div>';document.body.append(v)}else if(!b&&v)v.remove()}
async function maj(){try{const j=await(await fetch(URL_S,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:'{"action":"bloques"}'})).json();if(j.ok)localStorage.setItem('suivi-bloques',JSON.stringify(j.bloques))}catch(e){}voir()}
maj();setInterval(maj,120000);setInterval(voir,3000);
addEventListener('visibilitychange',()=>{if(!document.hidden)maj()});
})();
