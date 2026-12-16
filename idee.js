/* Bouton « Proposer une amelioration » : la personne envoie elle-meme le message (rien ne part tout seul) */
addEventListener('DOMContentLoaded',()=>{
const jeu=(window.RECOMP||{}).app||'jeu',b=document.createElement('button');
b.type='button';b.id='idee';b.textContent='💡 Proposer une amélioration';
b.style.cssText='display:block;margin:24px auto 96px;font:13px system-ui,sans-serif;padding:8px 14px;border-radius:20px;border:1px solid #9aa;background:#fff;color:#1c2233';
document.body.append(b);
b.onclick=()=>{const v=document.createElement('div');
 v.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(20,25,40,.6);display:flex;align-items:center;justify-content:center;padding:12px';
 v.innerHTML='<form style="background:#fff;color:#1c2233;font:15px system-ui,sans-serif;border-radius:14px;padding:16px;width:100%;max-width:420px"><b>Proposer une amélioration</b>'
 +'<p style="margin:8px 0"><select style="width:100%;padding:8px;font-size:16px"><option>Une idée</option><option>Un danger</option><option>Le suivi pédagogique</option></select></p>'
 +'<textarea rows="5" required style="width:100%;box-sizing:border-box;padding:8px;font-size:16px"></textarea>'
 +'<p style="font-size:12px;margin:6px 0">N\'écrivez ni nom ni prénom d\'enfant. Vous choisissez ensuite comment envoyer le message au parent (mail, WhatsApp…).</p>'
 +'<p role="status" style="font-size:13px;margin:6px 0"></p><button style="padding:8px 14px">Envoyer</button> <button type="button" style="padding:8px 14px">Fermer</button></form>';
 document.body.append(v);
 const f=v.firstChild,dire=t=>f.querySelector('[role=status]').textContent=t;
 f.addEventListener('keydown',e=>e.stopPropagation());
 f.querySelector('[type=button]').onclick=()=>v.remove();
 f.onsubmit=async e=>{e.preventDefault();
  const text='Petits jeux ('+jeu+') - '+f.querySelector('select').value+'\n'+f.querySelector('textarea').value.trim();
  try{if(navigator.share){await navigator.share({text});v.remove();return}}catch(x){if(x.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text);dire('Message copié : collez-le dans un mail ou un message au parent.')}
  catch(x){const t=f.querySelector('textarea');t.value=text;t.select();dire('Copiez ce texte et envoyez-le au parent.')}}}});
