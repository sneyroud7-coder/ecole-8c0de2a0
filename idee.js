/* « Proposer une amelioration » : idees notees sur l'appareil (cle idees-v1), fichier a garder ou message que la personne envoie elle-meme.
   Rien ne part tout seul. IDEES.monter(element, {adulte:true}) ajoute les propositions a valider (propositions.json). */
(()=>{
const RACINE=new URL('.',document.currentScript.src).href,CLE='idees-v1',CLEV='idees-avis-v1';
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TYPES=['Une idée de jeu','Un bug ou un dessin bizarre','Trop facile ou trop difficile','Le suivi pédagogique','Un danger'];
const JEUX={ts:'TS maths',ecriture:'Écriture',logo:'Logo','course-calculs':'Calculs',cantons:'Cantons',anglais:'Anglais 5P','anglais-adultes':'Anglais adultes',soudure:'Soudure',anglaistech:'Anglais technique',conj5:'Français 5P',conj7:'Français 7P',maths2de:'Maths seconde',matieres5:'Matières 5P',matieres7:'Matières 7P',matieres2:'Matières seconde',tous:'Tous les jeux'};
const ici=()=>(window.RECOMP||{}).app||'tous',fr=d=>d.slice(8,10)+'.'+d.slice(5,7)+'.'+d.slice(0,4);
const B='font:600 15px system-ui,sans-serif;min-height:44px;padding:8px 14px;border-radius:12px;border:1px solid #2f6fd6;background:#fff;color:#1d4fa8;margin:6px 6px 0 0;cursor:pointer;width:auto',BP=B+';background:#2f6fd6;color:#fff',CH='width:100%;box-sizing:border-box;padding:10px;font:16px system-ui,sans-serif;border:1px solid #c5cbda;border-radius:10px;background:#fff;color:#1c2233',NOTE='font-size:13px;color:#5a6278;margin:6px 0';
const texteDe=(L,A,P)=>'Petits jeux : idées d\'amélioration\n'+L.map(i=>`- ${fr(i.d)} · ${JEUX[i.jeu]||i.jeu} · ${i.type} : ${i.texte}`).join('\n')+(P&&Object.keys(A).length?'\nAvis sur les propositions\n'+P.filter(p=>A[p.id]).map(p=>`- ${p.titre} : ${A[p.id]==='oui'?'OUI':'NON'}`).join('\n'):'');
async function monter(el,opt){opt=opt||{};let P=[];try{const r=await fetch(RACINE+'propositions.json',{cache:'no-cache'});if(r.ok)P=await r.json()}catch(e){}
 const rendre=(mess)=>{const L=lire(CLE,[]),A=lire(CLEV,{}),att=P.filter(p=>p.etat==='proposee'),faits=P.filter(p=>p.etat==='faite');
  el.innerHTML=`<form><p style="${NOTE}">Votre idée est notée sur cet appareil. Elle est ensuite étudiée, puis validée par le parent responsable avant d'être mise en place. N'écrivez ni nom ni prénom.</p>
   <p><label>Pour quel jeu ?<select name="jeu" style="${CH}">${Object.entries(JEUX).map(([k,n])=>`<option value="${k}"${k===ici()?' selected':''}>${n}</option>`).join('')}</select></label></p>
   <p><label>C'est…<select name="type" style="${CH}">${TYPES.map(t=>`<option>${t}</option>`).join('')}</select></label></p>
   <p><label>Votre idée<textarea name="texte" rows="4" required maxlength="1000" style="${CH}"></textarea></label></p>
   <button style="${BP}">Noter mon idée</button><p role="status" style="font-size:14px;font-weight:600;min-height:20px;margin:8px 0">${mess||''}</p></form>
   ${L.length||opt.adulte&&Object.keys(A).length?`<h3>Idées notées ici (${L.length})</h3><ul style="padding-left:18px;margin:6px 0">${L.map((i,k)=>`<li style="margin:6px 0"><b>${esc(JEUX[i.jeu]||i.jeu)}</b>, ${esc(i.type.toLowerCase())}, le ${fr(i.d)}<br>${esc(i.texte)} <button type="button" data-x="${k}" style="font:13px system-ui,sans-serif;border:0;background:none;color:#b3261e;text-decoration:underline;width:auto;margin:0;padding:6px;cursor:pointer">Retirer</button></li>`).join('')}</ul>
   <button type="button" data-a="env" style="${BP}">Envoyer</button><button type="button" data-a="fic" style="${B}">Enregistrer le fichier</button><p style="${NOTE}">« Envoyer » ouvre votre messagerie : c'est vous qui choisissez à qui. Rien ne part tout seul.</p>`:''}
   ${opt.adulte&&att.length?`<h3>Propositions à valider</h3>${att.map(p=>`<div style="border:1px solid #dfe3f2;border-radius:12px;padding:8px 12px;margin:8px 0"><b>${esc(p.titre)}</b><p style="margin:4px 0;font-size:15px">${esc(p.detail)}</p>${['oui','non'].map(v=>`<button type="button" data-p="${esc(p.id)}" data-v="${v}" aria-pressed="${A[p.id]===v}" style="${A[p.id]===v?BP:B}">${v==='oui'?'Oui, on le fait':'Non'}</button>`).join('')}</div>`).join('')}<p style="${NOTE}">Votre avis est gardé ici et part avec le bouton « Envoyer » ou le fichier.</p>`:''}
   ${faits.length?`<h3>Déjà mis en place</h3><ul style="padding-left:18px;margin:6px 0">${faits.map(p=>`<li style="margin:4px 0">${esc(p.titre)}</li>`).join('')}</ul>`:''}`;
  const f=el.querySelector('form'),dire=t=>{f.querySelector('[role=status]').textContent=t;f.querySelector('[role=status]').scrollIntoView({block:'nearest'})};
  f.onkeydown=e=>e.stopPropagation();
  f.onsubmit=e=>{e.preventDefault();const t=f.texte.value.trim();if(!t)return;const N=lire(CLE,[]);N.unshift({d:new Date().toISOString(),jeu:f.jeu.value,type:f.type.value,texte:t});if(ecrire(CLE,N.slice(0,100)))rendre('C\'est noté, merci !');else dire('Impossible de noter sur cet appareil.')};
  el.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{const N=lire(CLE,[]);N.splice(+b.dataset.x,1);ecrire(CLE,N);rendre('Idée retirée.')});
  el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const N=lire(CLEV,{});if(N[b.dataset.p]===b.dataset.v)delete N[b.dataset.p];else N[b.dataset.p]=b.dataset.v;ecrire(CLEV,N);rendre('Avis gardé.')});
  const env=el.querySelector('[data-a=env]'),fic=el.querySelector('[data-a=fic]');
  if(env)env.onclick=async()=>{const text=texteDe(L,A,P);try{if(navigator.share){await navigator.share({text});return}}catch(x){if(x.name==='AbortError')return}
   try{await navigator.clipboard.writeText(text);dire('Texte copié : collez-le dans un message.')}catch(x){f.texte.value=text;f.texte.select();dire('Copiez ce texte dans un message.')}};
  if(fic)fic.onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({type:'idees-jeux',date:new Date().toISOString(),idees:L,avis:A},null,1)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='idees-jeux-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);dire('Fichier enregistré dans les téléchargements.')};
 };rendre()}
function ouvrir(){const v=document.createElement('div');v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','Proposer une amélioration');
 v.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(20,25,40,.6);display:flex;align-items:center;justify-content:center;padding:12px';
 v.innerHTML=`<div style="background:#fff;color:#1c2233;font:15px/1.45 system-ui,sans-serif;text-align:left;border-radius:16px;padding:16px;width:100%;max-width:480px;max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box"><h2 style="margin:0 0 6px;font-size:20px">Proposer une amélioration</h2><div></div><button type="button" style="${B}">Fermer</button></div>`;
 document.body.append(v);v.querySelector('button').onclick=()=>v.remove();v.onclick=e=>{if(e.target===v)v.remove()};monter(v.firstChild.children[1])}
window.IDEES={monter,ouvrir};
if(window.RECOMP)addEventListener('DOMContentLoaded',()=>{const b=document.createElement('button');b.type='button';b.id='idee';b.textContent='💡 Proposer une amélioration';
 b.style.cssText='display:block;margin:24px auto 96px;font:13px system-ui,sans-serif;min-height:44px;padding:8px 14px;border-radius:22px;border:1px solid #9aa;background:#fff;color:#1c2233';b.onclick=ouvrir;document.body.append(b)});
})();
