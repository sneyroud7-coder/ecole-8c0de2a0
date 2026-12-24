/* Envoie au tableau Google le resume d'entrainement (surnom, minutes, reussite, erreur frequente). */
(()=>{const URL_S='https://script.google.com/macros/s/AKfycbyvE3CjyngqNrMF-1g8c-ayHWJ7tHIFXqViT8qhHcvfmFrL1Lkq1H5BMLIOmdrCXZUnNg/exec';
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
let vu='';
function envoyer(){const C=window.RECOMP;if(!C||localStorage.getItem('suivi-essai'))return;const D=lire('recomp-v1-'+C.app),B=lire('rparent-v1-'+C.app);if(!D||!B)return;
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
 const B=lire('suivi-bloques')||[],m=lire('suivi-membre');const b=B.includes(cle)||!!(C&&m&&B.includes('m|'+m.id));let v=document.getElementById('bloque');
 if(b&&!v){v=document.createElement('div');v.id='bloque';v.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#1c2233;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:20px/1.5 system-ui,sans-serif';
  v.innerHTML='<div><b>Accès en pause.</b><br>Vois avec un adulte.</div>';document.body.append(v)}else if(!b&&v)v.remove()}
async function maj(){try{const j=await(await fetch(URL_S,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:'{"action":"bloques"}'})).json();if(j.ok){localStorage.setItem('suivi-bloques',JSON.stringify(j.bloques));document.dispatchEvent(new Event('reglages'));/* suppression ou remise a zero decidee par un adulte : appliquee tout de suite si la page vient de s'ouvrir, sinon a la prochaine ouverture */
 if(C0&&window.PROFILS&&performance.now()<12000&&PROFILS.enAttente()&&!sessionStorage.getItem('profils-relance')){sessionStorage.setItem('profils-relance','1');location.reload();return}}}catch(e){}voir()}
const C0=!!window.RECOMP;
maj();setInterval(maj,120000);setInterval(voir,3000);
addEventListener('visibilitychange',()=>{if(!document.hidden)maj()});
})();
/* comptes de la famille : sur un appareil active par un adulte, chacun choisit son prenom et son mot de passe */
(()=>{const URL_S='https://script.google.com/macros/s/AKfycbyvE3CjyngqNrMF-1g8c-ayHWJ7tHIFXqViT8qhHcvfmFrL1Lkq1H5BMLIOmdrCXZUnNg/exec';
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},ecrire=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const C=window.RECOMP,TOUS=(lire('suivi-membres')||[]).filter(m=>!(lire('suivi-bloques')||[]).includes('x|m|'+m.id));
/* dans un jeu, le bouton va dans la barre du haut au lieu de flotter */
const enHaut=e=>{const h=document.querySelector('.rc-haut');if(h){e.style.position='static';e.style.marginLeft='auto';e.style.order=3;h.append(e)}else document.body.append(e)};
/* mode essai (active dans l'espace adultes) : pas de connexion demandee, rien n'est compte */
if(sessionStorage.getItem('essai'))return;
if(localStorage.getItem('suivi-essai')){const t=()=>{const e=document.createElement('a');e.textContent='Essai';e.title='Mode essai : rien n\'est compté';e.href=(location.pathname.includes('/allemand-')?'../ecole-8c0de2a0/':C?'../':'')+'adultes/';e.style.cssText='position:fixed;top:6px;right:6px;z-index:9000;font:11px system-ui,sans-serif;padding:3px 8px;opacity:.85;border-radius:20px;background:#ffe08a;color:#1c2233;text-decoration:none;border:1px solid #c9a227';enHaut(e)};document.body?t():addEventListener('DOMContentLoaded',t);return}
if(!TOUS.length)return;
if(location.pathname.includes('/login/'))return;
/* espace de chaque appli ; un parent voit tout */
const ESP={ts:'7P',ecriture:'7P',logo:'7P','course-calculs':'5P',cantons:'5P',anglais:'5P','anglais-adultes':'parent',soudure:'soudure',allemand:'allemand',conj5:'5P',conj7:'7P',maths2de:'allemand',anglaistech:'soudure',matieres5:'5P',matieres7:'7P',matieres2:'allemand'},
 DOS={'ts/':'7P','ecriture/':'7P','logo/':'7P','calculs/':'5P','cantons/':'5P','anglais-5p/':'5P','anglais-adultes/':'parent','soudure/':'soudure','allemand':'allemand','exos/?m=c5':'5P','exos/?m=c7':'7P','exos/?m=m2':'allemand','exos/?m=st':'soudure','exos/?m=d5':'5P','exos/?m=d7':'7P','exos/?m=d2':'allemand'};
const app=C?C.app:(location.pathname.includes('/allemand-')?'allemand':null),esp=m=>m.esp||'parent';
const L=app?TOUS.filter(m=>esp(m)==='parent'||esp(m)===ESP[app]):TOUS;if(!L.length)return;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* accueil : ne montrer que les applis de la personne */
/* et, si un adulte a coché des matières pour elle, seulement les jeux de ces matières */
function accueil(m){const par=esp(m)==='parent',J=window.MATIERES&&MATIERES.jeux(lire('suivi-bloques')||[],m);document.querySelectorAll('a.c').forEach(a=>{const h=a.getAttribute('href'),k=Object.keys(DOS).find(k=>h.includes(k));a.hidden=!((par||k&&DOS[k]===esp(m))&&(!J||J.some(j=>h.includes(j))));a.style.display=a.hidden?'none':''});
 document.querySelectorAll('h2').forEach(t=>{let e=t.nextElementSibling,vu=false;while(e&&e.tagName==='A'){vu=vu||!e.hidden;e=e.nextElementSibling}t.style.display=vu?'':'none'})}
/* le profil de l'appli devient celui de la personne connectee */
function profil(m){if(!C)return false;const k='recomp-v1-'+C.app,D=lire(k)||{p:[],a:null,obj:C.minutes||15};if(D.a===m.id)return false;
 if(!D.p.some(p=>p.id===m.id))D.p.push({id:m.id,n:m.nom,c:'#2f6fd6',banque:0,jour:new Date().toLocaleDateString('sv-SE'),trav:0,seance:0,fini:0,best:{}});
 D.a=m.id;ecrire(k,D);location.reload();return true}
const boite=()=>{let v=document.getElementById('qui');if(!v){v=document.createElement('div');v.id='qui';v.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#f4f6fb;color:#1c2233;overflow:auto;padding:24px;text-align:center;font:18px/1.5 system-ui,sans-serif';document.body.append(v)}return v};
const B='font:inherit;display:block;width:100%;max-width:320px;margin:10px auto;padding:14px;border-radius:12px;border:1px solid #c5cbda;';
function entrer(m,v){if(v)v.remove();if(profil(m))return;if(!app)accueil(m);
 const c=document.createElement('button');c.textContent=m.nom+' · changer';c.style.cssText='position:fixed;top:6px;right:6px;z-index:9000;font:13px system-ui,sans-serif;padding:8px 10px;border-radius:20px;border:1px solid #c5cbda;background:#fff;color:#1c2233';
 c.onclick=()=>{localStorage.removeItem('suivi-membre');location.href=(app==='allemand'?'../ecole-8c0de2a0/':C?'../':'')+'login/'};enHaut(c)}
function choisir(){const v=boite();v.innerHTML='<h2>Qui es-tu ?</h2>'+L.map(m=>`<button style="${B}background:#fff" data-i="${m.id}">${esc(m.nom)}</button>`).join('');
 v.querySelectorAll('button').forEach(b=>b.onclick=()=>mdp(L.find(m=>m.id===b.dataset.i)))}
function mdp(m){const v=boite();v.innerHTML=`<form><h2>${esc(m.nom)}</h2><p>${m.neuf?'Première fois : choisis ton mot de passe (4 caractères au moins).':''}</p><input type="password" autocapitalize="none" autocorrect="off" spellcheck="false" minlength="4" placeholder="Mot de passe" autocomplete="${m.neuf?'off':'current-password'}" required style="${B}"><button style="${B}background:#2f6fd6;color:#fff">Entrer</button><p role="alert"></p><p><small>Mot de passe oublié ? Demande à un adulte.</small></p><button type="button" style="${B}background:none">Retour</button></form>`;
 const f=v.querySelector('form'),al=f.querySelector('[role=alert]');f.querySelector('input').focus();f.querySelector('[type=button]').onclick=choisir;
 f.onsubmit=async ev=>{ev.preventDefault();al.textContent='…';try{const j=await(await fetch(URL_S,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'connexion',id:m.id,mdp:f.querySelector('input').value.trim()})})).json();
  if(!j.ok){al.textContent=j.raison==='attendre'?'Trop d\'essais. Attends 15 minutes.':'Ce n\'est pas le bon mot de passe.';return}
  m.neuf=false;ecrire('suivi-membres',TOUS);ecrire('suivi-membre',{id:m.id,nom:j.nom});entrer(m,v)}catch(e){al.textContent='Pas de connexion.'}}}
const moi=L.find(m=>m.id===(lire('suivi-membre')||{}).id);
if(moi)entrer(moi);else choisir();
if(!app)document.addEventListener('reglages',()=>{if(moi)accueil(moi)});
})();
(()=>{/* petit oeil pour voir le mot de passe */
const pose=i=>{if(i.dataset.oeil)return;i.dataset.oeil=1;const b=document.createElement('button');b.type='button';b.textContent='👁️';b.setAttribute('aria-label','Voir le mot de passe');
b.style.cssText='width:auto;flex:0 0 auto;margin:0 0 0 6px;font-size:20px;padding:6px 10px;border-radius:10px;border:1px solid #c5cbda;background:#fff;color:#1c2233;line-height:1;cursor:pointer;vertical-align:middle';
b.onclick=()=>{const v=i.type==='password';i.type=v?'text':'password';b.textContent=v?'🙈':'👁️';b.setAttribute('aria-label',v?'Cacher le mot de passe':'Voir le mot de passe');i.focus()};
const w=document.createElement('span');w.style.cssText='width:100%;margin:8px auto;display:flex;align-items:center;justify-content:center;max-width:100%';i.replaceWith(w);w.append(i,b);i.style.flex='1 1 auto';i.style.minWidth='0';i.style.width='auto';i.style.margin='0'};
const tout=()=>document.querySelectorAll('input[type=password]:not([data-oeil])').forEach(pose);
const go=()=>{tout();new MutationObserver(tout).observe(document.body,{childList:true,subtree:true})};document.body?go():addEventListener('DOMContentLoaded',go)})();
