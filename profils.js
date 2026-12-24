/* Profils : suppression et remise a zero (tout de suite, a une date, chaque mois, a la rentree), avec sauvegarde de 30 jours.
   Charge dans <head>, AVANT le moteur de la page : les operations en attente sont faites avant qu'il lise ses donnees.
   Marques (plan de l'appareil « profils-plan », ou liste partagee « suivi-bloques » ecrite dans l'espace adultes) :
   x|jeu|id ou x|m|id          supprime
   z|jeu|id|date|base|minute   remis a zero ; base = P si prevu, sinon minutes-justes-questions du jour au moment du clic
   r|jeu|id|M ou S|depuis      chaque 1er du mois, ou chaque 1er septembre
   c|jeu|id|date               affichage seulement : compter depuis cette date (passee)
   « |s » a la fin (appareil seulement) : effacer aussi les exercices communs aux profils */
(()=>{
/* memoire pleine : toute ecriture refusee affiche un message (une fois, puis au plus toutes les 10 minutes) */
let PLEIN=0;function plein(){if(Date.now()-PLEIN<6e5)return;PLEIN=Date.now();const v=()=>{if(document.getElementById('memoire-pleine'))return;const d=document.createElement('div');d.id='memoire-pleine';d.setAttribute('role','alert');
 d.style.cssText='position:fixed;left:12px;right:12px;top:12px;z-index:2147483601;max-width:520px;margin:auto;background:#b3261e;color:#fff;border-radius:14px;padding:12px 14px;display:flex;gap:10px;align-items:center;font:16px/1.4 system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.3)';
 d.innerHTML='<span style="flex:1"><b>Mémoire de l\'appareil pleine.</b> Ce qui est fait maintenant n\'est pas enregistré. Préviens un adulte.</span><button type="button" style="font:700 15px system-ui,sans-serif;min-height:44px;padding:8px 14px;border:0;border-radius:10px;background:#fff;color:#1c2233;width:auto;margin:0">OK</button>';
 d.querySelector('button').onclick=()=>d.remove();document.body.append(d)};document.body?v():addEventListener('DOMContentLoaded',v)}
let GEL=false;try{const ecrit=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(GEL&&this===localStorage)return;try{return ecrit.call(this,k,v)}catch(e){plein();throw e}}}catch(e){}
/* un autre onglet vient de supprimer, remettre a zero ou restaurer un profil : cette page n'ecrit plus rien (sa copie est ancienne) et se recharge */
addEventListener('storage',e=>{if(e.storageArea===localStorage&&e.key==='profils-corbeille'&&window.RECOMP&&!GEL){GEL=true;location.reload()}});
const APPS={ts:['TS maths','ts-multiples-diviseurs-v1'],ecriture:['Écriture','ecriture-attachee-v1'],logo:['Logo'],'course-calculs':['Calculs','course-calculs-v1'],cantons:['Cantons'],anglais:['Anglais 5P','anglais-unit3-v1'],
 'anglais-adultes':['Anglais adultes','anglais-adultes-v1',1],soudure:['Soudure','soudure-v1',1],anglaistech:['Anglais technique'],conj5:['Français 5P'],conj7:['Français 7P'],maths2de:['Maths seconde'],matieres5:['Matières 5P'],matieres7:['Matières 7P'],matieres2:['Matières seconde']};
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},ecr=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const jour=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fr=d=>d.split('-').reverse().join('.'),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const minute=()=>Math.floor(Date.now()/6e4).toString(36);
/* derniere remise a zero en vigueur pour jeu|id ; vue = compte aussi les marques d'affichage */
function effet(L,cle,auj,vue){let b=null;for(const m of L){const t=m.split('|');if(t[1]+'|'+t[2]!==cle)continue;let d='';
  if(t[0]==='z'||vue&&t[0]==='c')d=t[3];
  else if(t[0]==='r'){const a=+auj.slice(0,4);d=t[3]==='M'?auj.slice(0,8)+'01':(auj.slice(5)>='09-01'?a:a-1)+'-09-01';if(d<=t[4])continue}
  if(!d||d>auj||b&&(d<b.d||d===b.d&&(t[5]||'')<(b.m.split('|')[5]||'')))continue;b={d,m,k:m+(t[0]==='r'?'@'+d:''),base:t[0]==='z'&&t[4]!=='P'?t[4]:''}}return b}
const ligneVue=(L,l,auj)=>{if(L.includes('x|'+l.cle)||L.includes('x|m|'+l.cle.split('|')[1]))return false;const e=effet(L,l.cle.includes('|')?l.cle:l.cle+'|',auj,true);
 return !e||l.date>e.d||l.date===e.d&&!(e.base&&e.base===[+l.minutes||0,+l.ok||0,+l.n||0].join('-'))};
const dire=m=>{const t=m.split('|');return t[0]==='r'?(t[3]==='M'?'Remise à zéro chaque 1er du mois':'Remise à zéro chaque 1er septembre'):t[0]==='c'?'Chiffres comptés depuis le '+fr(t[3]):(t[3]>jour()?'Remise à zéro prévue le ':'Remis à zéro le ')+fr(t[3])};

/* ---- operations sur les donnees de l'appareil ---- */
const DK=a=>'recomp-v1-'+a,BK=a=>'rparent-v1-'+a;
function photo(a,id,src,quoi){const D=lire(DK(a),{p:[]}),B=lire(BK(a),{}),S=APPS[a][1],o={k:minute()+Math.random().toString(36).slice(2,6),t:Date.now(),a,id,src,quoi,p:D.p.find(x=>x.id===id),actif:D.a===id,b:B[id]||null,c:localStorage.getItem('clins-v1-'+id)};
 if(S)o.s=APPS[a][2]?(lire(S,{})[id]||null):localStorage.getItem(S);
 ecr('profils-corbeille',[o,...lire('profils-corbeille',[])].filter(x=>Date.now()-x.t<30*864e5).slice(0,30));return o.k}
function progres(a,id,commun){const S=APPS[a][1];if(!S)return;if(APPS[a][2]){const t=lire(S,{});delete t[id];ecr(S,t)}else if(commun||lire(DK(a),{p:[]}).p.length<2)localStorage.removeItem(S)}
function supprimer(a,id,src){const D=lire(DK(a),null);if(!D||!D.p.some(x=>x.id===id))return null;const k=photo(a,id,src||'',  'x');progres(a,id,false);
 D.p=D.p.filter(x=>x.id!==id);if(D.a===id)D.a=null;ecr(DK(a),D);const B=lire(BK(a),{});delete B[id];ecr(BK(a),B);if(a==='anglais-adultes')localStorage.removeItem('clins-v1-'+id);
 ecr('profils-plan',lire('profils-plan',[]).filter(m=>!m.includes('|'+a+'|'+id+'|')));if((lire('suivi-membre',{})).id===id)localStorage.removeItem('suivi-membre');return k}
function zero(a,id,e,src){const D=lire(DK(a),null),p=D&&D.p.find(x=>x.id===id);if(!p)return null;const k=photo(a,id,src,'z'),tard=e.d<jour();
 /* remise a zero recue en retard (appareil ferme ou sans Internet ce jour-la) : le travail fait est garde (niveaux, temps de jeu, records), seuls les compteurs d'avant la date repartent de zero */
 if(!tard){progres(a,id,e.m.endsWith('|s'));Object.assign(p,{banque:0,trav:0,seance:0,fini:0,best:{}});delete p.ep;delete p.dernier;ecr(DK(a),D)}
 const B=lire(BK(a),{}),v=B[id];if(v){const h={};let ok=0,n=0;for(const d in v.h||{})if(d>e.d||d===e.d&&!e.base){h[d]=v.h[d];ok+=h[d].ok||0;n+=h[d].n||0}
  B[id]={e:{},s:{e:{},ok:0,n:0},ok,n,vu:jour(),ens:[],debut:e.d,h};ecr(BK(a),B)}return k}
function restaurer(k){const C=lire('profils-corbeille',[]),o=C.find(x=>x.k===k);if(!o)return;const D=lire(DK(o.a),{p:[],a:null,obj:15}),i=D.p.findIndex(x=>x.id===o.id);
 if(i<0)D.p.push(o.p);else D.p[i]=o.p;if(o.actif||!D.a)D.a=o.id;ecr(DK(o.a),D);const B=lire(BK(o.a),{}),neuf=B[o.id];
 if(o.b){if(neuf&&neuf.h)for(const d in neuf.h)if(!(o.b.h||{})[d])(o.b.h=o.b.h||{})[d]=neuf.h[d];B[o.id]=o.b;ecr(BK(o.a),B)}
 const S=APPS[o.a][1];if(S&&o.s!=null){if(APPS[o.a][2]){const t=lire(S,{});t[o.id]=o.s;ecr(S,t)}else if(o.quoi==='z'||localStorage.getItem(S)===null)localStorage.setItem(S,o.s)}
 if(o.c)localStorage.setItem('clins-v1-'+o.id,o.c);ecr('profils-corbeille',C.filter(x=>x.k!==k))}
/* une sauvegarde n'est remise d'office que pour une SUPPRESSION annulee, et seulement si le profil n'est plus la.
   Remise a zero annulee ou remplacee : on ne touche a rien ; la sauvegarde passe dans la liste « Remettre comme avant » du jeu. */
function annulees(srv){let C=lire('profils-corbeille',[]);const orph=C.filter(o=>o.src&&!srv.includes(o.src));if(!orph.length)return;
 for(const o of orph)if(o.src.startsWith('x|')&&!lire(DK(o.a),{p:[]}).p.some(p=>p.id===o.id))restaurer(o.k);
 C=lire('profils-corbeille',[]);let ch=false;for(const o of C)if(o.src&&!srv.includes(o.src)){o.src='';ch=true}if(ch)ecr('profils-corbeille',C)}
/* marques deja appliquees sur cet appareil : les 6 dernieres, pour ne jamais en rejouer une ancienne */
const deja=(F,c,k)=>[].concat(F[c]||[]).includes(k);
function appliquer(){const auj=jour(),srv=lire('suivi-bloques',null),L=srv||[],faits=[],essai=f=>{try{f()}catch(e){console.error('profils',e)}};
 essai(()=>{const C=lire('profils-corbeille',[]),R=C.filter(x=>Date.now()-x.t<30*864e5);if(R.length<C.length)ecr('profils-corbeille',R)});
 const ops=lire('profils-ops',[]);localStorage.removeItem('profils-ops');
 for(const o of ops)essai(()=>{if(o.t==='r')restaurer(o.k);else if(o.t==='x'){const k=supprimer(o.a,o.id);if(k)faits.push(k)}
  else{const k=zero(o.a,o.id,{d:auj,m:o.s?'|s':'',base:'1'},'');if(k)faits.push(k)}});
 if(srv)essai(()=>annulees(srv));
 const F=lire('profils-faits',{}),P=lire('profils-plan',[]);
 for(const a in APPS){const D=lire(DK(a),null);if(!D||!D.p)continue;for(const p of D.p.slice())essai(()=>{const c=a+'|'+p.id,x=L.find(m=>m==='x|'+c||m==='x|m|'+p.id);if(x){supprimer(a,p.id,x);return}
  for(const [src,liste] of [['srv',L],['app',P]]){const e=effet(liste,c,auj),n=src+c;if(!e||deja(F,n,e.k))continue;const v=lire(BK(a),{})[p.id],avant=F[n];
   F[n]=[e.k,...[].concat(avant||[])].slice(0,6);try{ecr('profils-faits',F);if(!(v&&(v.debut>e.d||v.debut===e.d&&e.m[0]==='r')))zero(a,p.id,e,src==='srv'?e.m:'')}catch(x){F[n]=avant;try{ecr('profils-faits',F)}catch(y){}throw x}}})}
 const M=lire('suivi-membres',null);if(M&&M.some(m=>L.includes('x|m|'+m.id)))ecr('suivi-membres',M.filter(m=>!L.includes('x|m|'+m.id)));
 const moi=lire('suivi-membre',null);if(moi&&L.includes('x|m|'+moi.id))localStorage.removeItem('suivi-membre');return faits}
let FAITS=[];try{FAITS=appliquer()}catch(e){console.error('profils',e)}
/* une marque vient d'arriver et n'est pas encore appliquee sur cet appareil */
const enAttente=()=>{const L=lire('suivi-bloques',[]),F=lire('profils-faits',{});return Object.keys(APPS).some(a=>(lire(DK(a),{p:[]}).p||[]).some(p=>{const c=a+'|'+p.id,e=effet(L,c,jour());return L.includes('x|'+c)||L.includes('x|m|'+p.id)||!!e&&!deja(F,'srv'+c,e.k)}))};

/* ---- barre « Annuler » ---- */
const BT='font:600 15px system-ui,sans-serif;min-height:44px;padding:8px 14px;border-radius:12px;border:1px solid #2f6fd6;background:#fff;color:#1d4fa8;margin:6px 6px 0 0;cursor:pointer;width:auto',ROUGE=BT+';background:#b3261e;border-color:#b3261e;color:#fff',CH='display:block;width:100%;box-sizing:border-box;padding:10px;font:16px system-ui,sans-serif;border:1px solid #c5cbda;border-radius:10px;background:#fff;color:#1c2233;margin:4px 0';
let BARRE=null;function barre(texte,sec,annule,fin){let v=document.getElementById('profils-barre');if(v)v.remove();if(BARRE){clearInterval(BARRE.h);const f=BARRE.fin;BARRE=null;if(f)f()}v=document.createElement('div');v.id='profils-barre';v.setAttribute('role','status');
 v.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483600;max-width:520px;margin:auto;background:#1c2233;color:#fff;border-radius:14px;padding:12px 14px;display:flex;gap:10px;align-items:center;font:15px/1.4 system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.3)';
 const t=document.createElement('span');t.style.flex='1';t.textContent=texte;const b=document.createElement('button');b.type='button';b.style.cssText='font:700 15px system-ui,sans-serif;min-height:44px;padding:8px 14px;border:0;border-radius:10px;background:#ffd23f;color:#1c2233;width:auto;margin:0;white-space:nowrap';
 v.append(t,b);document.body.append(v);let n=sec;const maj=()=>{b.textContent=`Annuler (${n})`};maj();const h=setInterval(()=>{if(--n<=0){clearInterval(h);BARRE=null;v.remove();if(fin)fin()}else maj()},1000);BARRE={h,fin};b.onclick=()=>{clearInterval(h);BARRE=null;v.remove();annule()}}
const recharger=(ops,mess)=>{ecr('profils-ops',ops);if(mess)sessionStorage.setItem('profils-mess',mess);location.reload()};
addEventListener('DOMContentLoaded',()=>{const m=sessionStorage.getItem('profils-mess');sessionStorage.removeItem('profils-mess');if(m&&!FAITS.length)plein();if(m&&FAITS.length)barre(m,12,()=>recharger(FAITS.map(k=>({t:'r',k}))))});

/* ---- verrou adulte : code a 4 chiffres choisi par le parent, le meme dans tous les jeux de l'appareil.
   Garde ici seulement (« code-parent » : sel + empreinte PBKDF2), jamais envoye. Premiere fois : un calcul, puis le choix du code.
   Code oublie : il s'efface dans l'espace adultes, apres le code des adultes. 3 erreurs = 30 s d'attente, puis le double a chaque fois (15 min au plus). ---- */
const KC='code-parent',KE='code-parent-essais',h_=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const hexa=u=>[...new Uint8Array(u)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function empreinte(code,sel){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveBits']);
 return hexa(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(sel),iterations:200000},k,256))}
const attente=()=>{const t=(lire(KE,{}).t||0)-Date.now();return t>0?Math.ceil(Math.min(t,9e5)/1e3):0};
const duree=s=>s>90?Math.ceil(s/60)+' minutes':s+' secondes';
function erreur(){const n=(lire(KE,{}).n||0)+1,o={n};if(n%3===0)o.t=Date.now()+Math.min(9e5,3e4*2**(n/3-1));try{ecr(KE,o)}catch(e){}}
const CC=()=>CH+';font-size:24px;letter-spacing:8px;-webkit-text-security:disc';
function cadre(el,titre,corps,bouton,plus){el.innerHTML=`<form style="border:1px solid #dfe3f2;border-radius:12px;padding:10px 12px;margin:8px 0"><b>${titre}</b>${corps}<p role="alert" style="margin:4px 0;font-size:15px;min-height:22px"></p><button style="${BT}">${bouton}</button>${plus||''}</form>`;
 const f=el.querySelector('form');f.onkeydown=e=>e.stopPropagation();try{f.v.focus({preventScroll:true})}catch(e){}return[f,t=>{f.querySelector('[role=alert]').textContent=t}]}
const champ=(nom,texte)=>`<label style="display:block;margin:6px 0">${texte}<input name="${nom}" inputmode="numeric" autocomplete="off" maxlength="4" style="${CC()}"></label>`;
function calcul(el,ok,mess){const a=h_(13,19),b=h_(6,9),c=h_(12,39),[f,dit]=cadre(el,'Réservé aux adultes',`<p style="margin:4px 0">Pour continuer, calculez :</p><label style="font:700 20px system-ui,sans-serif">${a} × ${b} + ${c} =<input name="v" inputmode="numeric" autocomplete="off" maxlength="4" style="${CH}"></label>`,'Continuer');dit(mess||'');
 f.onsubmit=e=>{e.preventDefault();const r=attente(),v=f.v.value.trim();if(r)return dit(`Trop d'erreurs. Réessayez dans ${duree(r)}.`);if(!v)return;
  if(+v===a*b+c){localStorage.removeItem(KE);ok();return}
  erreur();calcul(el,ok,attente()?`Trop d'erreurs. Attendez ${duree(attente())}.`:'Ce n\'est pas ça. Voici un autre calcul.')}}
function choisir(el,ok){const [f,dit]=cadre(el,'Choisissez votre code parent',`<p style="margin:4px 0;font-size:15px">4 chiffres, le même pour tous les jeux de cet appareil. Ne le dites pas aux enfants.</p>${champ('v','Code')}${champ('w','Le même code encore une fois')}`,'Enregistrer');let occupe=false;
 f.onsubmit=async e=>{e.preventDefault();if(occupe)return;const v=f.v.value.trim();if(!/^[0-9]{4}$/.test(v))return dit('Il faut 4 chiffres.');
  if(/^(.)\1{3}$/.test(v)||'01234567890'.includes(v)||'09876543210'.includes(v))return dit('Ce code est trop facile à deviner. Choisissez-en un autre.');
  if(f.w.value.trim()!==v)return dit('Les deux codes sont différents.');occupe=true;
  try{const s=hexa(crypto.getRandomValues(new Uint8Array(16)));const h=await empreinte(v,s);ecr(KC,{s,h})}catch(x){/* memoire pleine : le message rouge s'affiche, l'adulte peut quand meme entrer */}
  el.innerHTML='';ok()}}
function demander(el,ok,C){const [f,dit]=cadre(el,'Réservé aux adultes',champ('v','Code parent (4 chiffres)'),'Entrer',`<button type="button" class="cp-o" style="${BT};border:0;background:none">Code oublié ?</button><p class="cp-a" hidden style="margin:6px 0;font-size:15px">Sur cet appareil, ouvrez l'<a href="../adultes/">espace adultes</a> avec le code des adultes, puis « Logins » et « Effacer le code parent ». Vous en choisirez un nouveau ici.</p>`);let occupe=false;
 f.querySelector('.cp-o').onclick=()=>{f.querySelector('.cp-a').hidden=false};
 f.onsubmit=async e=>{e.preventDefault();if(occupe)return;const r=attente(),v=f.v.value.trim();if(r)return dit(`Trop d'erreurs. Réessayez dans ${duree(r)}.`);if(!/^[0-9]{4}$/.test(v))return dit('Il faut 4 chiffres.');
  occupe=true;let bon=false;try{bon=await empreinte(v,C.s)===C.h}catch(x){}occupe=false;
  if(bon){localStorage.removeItem(KE);el.innerHTML='';ok();return}
  erreur();f.v.value='';dit(attente()?`Trop d'erreurs. Attendez ${duree(attente())}.`:'Ce n\'est pas le bon code.')}}
/* lien d'essai (enfant fictif) ou navigateur sans chiffrement : le calcul seul */
function verrou(el,ok){const C=lire(KC,null);let seul=!(window.crypto&&crypto.subtle);try{seul=seul||!!sessionStorage.getItem('essai')}catch(e){}
 if(seul)return calcul(el,()=>{el.innerHTML='';ok()});if(C&&C.h&&C.s)return demander(el,ok,C);calcul(el,()=>choisir(el,ok))}
const codeParent={existe:()=>!!lire(KC,null),effacer:()=>{localStorage.removeItem(KC);localStorage.removeItem(KE)}};

/* ---- formulaire commun : quand remettre a zero ---- */
const formZero=(nom,plus,passe)=>`<form class="pf-z" style="border:1px solid #dfe3f2;border-radius:12px;padding:10px 12px;margin:8px 0"><b>Remettre à zéro ${esc(nom)} ?</b><p style="margin:4px 0;font-size:14px">Minutes, réponses, points et records repartent de zéro.</p>
 <label>Quand ?<select name="q" style="${CH}"><option value="now">Tout de suite</option><option value="date">À une date choisie</option><option value="M">Chaque 1er du mois</option><option value="S">Chaque rentrée (1er septembre)</option></select></label>
 <label class="pf-d" style="display:none">Date<input type="date" name="d" style="${CH}"${passe?'':` min="${jour()}"`}></label>${passe?`<p class="pf-d" style="display:none;font-size:13px;margin:4px 0">Date passée : les chiffres d'avant sont seulement cachés ici, les jeux ne changent pas.</p>`:''}${plus||''}
 <button style="${ROUGE}">Oui, remettre à zéro</button><button type="button" class="pf-non" style="${BT}">Non</button></form>`;
const formSuppr=(nom,note)=>`<form class="pf-x" style="border:1px solid #b3261e;border-radius:12px;padding:10px 12px;margin:8px 0"><b>Supprimer ${esc(nom)} ? Ses progrès seront perdus.</b>${note||''}<br><button style="${ROUGE}">Oui, supprimer</button><button type="button" class="pf-non" style="${BT}">Non</button></form>`;
function lier(zone,html,fait){zone.innerHTML=html;const f=zone.querySelector('form');f.querySelector('.pf-non').onclick=()=>{zone.innerHTML=''};
 if(f.q)f.q.onchange=()=>{zone.querySelectorAll('.pf-d').forEach(x=>x.style.display=f.q.value==='date'?'block':'none');f.d.required=f.q.value==='date'};f.onkeydown=e=>e.stopPropagation();f.onsubmit=e=>{e.preventDefault();zone.innerHTML='';fait(f)};f.scrollIntoView({block:'nearest'})}

/* ---- liste des profils dans un jeu ---- */
function monter(el,ouvert){const A=(window.RECOMP||{}).app;if(!APPS[A])return;if(ouvert!==true)return verrou(el,()=>monter(el,true));const rendre=()=>{const D=lire(DK(A),{p:[]}),P=lire('profils-plan',[]),C=lire('profils-corbeille',[]).filter(o=>o.a===A&&!o.src&&Date.now()-o.t<30*864e5);
 el.innerHTML=`<p style="font-size:14px">Les profils de ce jeu sur cet appareil. Une sauvegarde est gardée 30 jours ici.</p>${D.p.map(p=>`<div data-i="${esc(p.id)}" style="border:1px solid #dfe3f2;border-radius:12px;padding:10px 12px;margin:8px 0"><b>${esc(p.n)}</b>${P.filter(m=>m.includes('|'+A+'|'+p.id+'|')&&(m[0]==='r'||m.split('|')[3]>jour())).map(m=>`<p style="margin:4px 0;font-size:14px">${dire(m)} <button type="button" data-m="${esc(m)}" style="${BT};min-height:36px;padding:4px 10px">Annuler</button></p>`).join('')}<br><button type="button" class="pf-bz" style="${BT}">Remettre à zéro</button><button type="button" class="pf-bx" style="${BT};color:#b3261e;border-color:#b3261e">Supprimer</button><div class="pf-zone"></div></div>`).join('')||'<p>Aucun profil.</p>'}
 ${C.length?`<h3>Sauvegardes</h3>${C.map(o=>`<p style="margin:6px 0;font-size:14px">${esc(o.p.n)} : ${o.quoi==='x'?'supprimé':'remis à zéro'} le ${fr(jour(new Date(o.t)))} <button type="button" data-k="${o.k}" style="${BT};min-height:36px;padding:4px 10px">Remettre comme avant</button></p>`).join('')}`:''}
 <p style="font-size:13px;color:#5a6278">Les chiffres déjà envoyés se gèrent dans l'espace adultes (avec le code), pour tous les appareils à la fois.</p>`;
 el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{ecr('profils-plan',P.filter(m=>m!==b.dataset.m));rendre()});
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>recharger([{t:'r',k:b.dataset.k}]));
 el.querySelectorAll('[data-i]').forEach(c=>{const p=D.p.find(x=>x.id===c.dataset.i),z=c.querySelector('.pf-zone'),
  cibles=f=>f.tous&&f.tous.checked?Object.keys(APPS).flatMap(a=>(lire(DK(a),{p:[]}).p||[]).filter(x=>x.id===p.id||x.n.trim().toLowerCase()===p.n.trim().toLowerCase()).map(x=>[a,x.id])):[[A,p.id]],
  tous='<label style="display:block;margin:8px 0;font-size:15px"><input type="checkbox" name="tous" style="width:20px;height:20px;vertical-align:middle"> Dans tous les jeux de cet appareil</label>',
  commun=APPS[A][1]&&!APPS[A][2]&&D.p.length>1?'<label style="display:block;margin:8px 0;font-size:15px"><input type="checkbox" name="s" style="width:20px;height:20px;vertical-align:middle"> Effacer aussi les exercices réussis (ils sont communs à tous les profils de ce jeu)</label>':'';
  c.querySelector('.pf-bx').onclick=()=>lier(z,formSuppr(p.n,tous),f=>recharger(cibles(f).map(([a,id])=>({t:'x',a,id})),p.n+' est supprimé.'));
  c.querySelector('.pf-bz').onclick=()=>lier(z,formZero(p.n,tous+commun,false),f=>{const q=f.q.value,s=f.s&&f.s.checked?'|s':'',T=cibles(f);if(q==='now'||q==='date'&&f.d.value<=jour())return recharger(T.map(([a,id])=>({t:'z',a,id,s:!!s})),p.n+' est remis à zéro.');
   let N=lire('profils-plan',[]);for(const [a,id] of T){const deb=(q==='date'?'z':'r')+'|'+a+'|'+id+'|';N=N.filter(m=>!m.startsWith(deb));N.push(deb+(q==='date'?f.d.value+'|P|'+minute():q+'|'+jour())+s)}ecr('profils-plan',N);rendre()})})};rendre()}
window.PROFILS={verrou,codeParent,APPS,effet,ligneVue,dire,jour,minute,barre,lier,formZero,formSuppr,monter,enAttente};
})();
