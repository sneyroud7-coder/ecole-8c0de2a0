/* Mode essai (lien ?essai) : enfant fictif, 10 minutes, memoire separee de l'appareil, rien n'est envoye au suivi */
(()=>{let ss;try{ss=sessionStorage}catch(e){return}
if(/[?&]essai\b/.test(location.search))ss.setItem('essai','1');
if(!ss.getItem('essai'))return;
const P='essai:',cles=()=>Object.keys(ss).filter(k=>k.startsWith(P)).map(k=>k.slice(P.length));
const mem={getItem:k=>ss.getItem(P+k),setItem:(k,v)=>ss.setItem(P+k,String(v)),removeItem:k=>ss.removeItem(P+k),clear:()=>cles().forEach(k=>ss.removeItem(P+k)),key:i=>cles()[i]??null,get length(){return cles().length}};
Object.defineProperty(window,'localStorage',{configurable:true,get:()=>mem});
if(!mem.getItem('suivi-essai'))mem.setItem('suivi-essai','1');
const APPS={ts:'ts',ecriture:'ecriture',logo:'logo',calculs:'course-calculs',cantons:'cantons','anglais-5p':'anglais'};
const dossier=Object.keys(APPS).find(d=>location.pathname.includes('/'+d+'/'));
if(dossier){const k='recomp-v1-'+APPS[dossier];
 if(!mem.getItem(k))mem.setItem(k,JSON.stringify({p:[{id:'essai',n:'Essai',c:'#2f6fd6',banque:0,jour:new Date().toLocaleDateString('sv-SE'),trav:0,seance:0,fini:0,best:{}}],a:'essai',obj:10}))}
addEventListener('DOMContentLoaded',()=>{
 const b=document.createElement('div');b.id='essai-barre';
 b.style.cssText='font:13px system-ui,sans-serif;background:#ffe08a;color:#1c2233;text-align:center;padding:6px 8px;border-radius:10px;margin:0 0 8px';
 b.innerHTML='Mode essai : enfant fictif, 10 minutes, rien n\'est enregistré. <a href="#" style="color:inherit">Quitter</a>';
 b.querySelector('a').onclick=e=>{e.preventDefault();cles().forEach(k=>ss.removeItem(P+k));ss.removeItem('essai');location.href=location.pathname};
 if(dossier){b.style.cssText+=';position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:9000;font-size:11px;white-space:nowrap;padding:3px 10px';b.innerHTML=b.innerHTML.replace('Mode essai : enfant fictif, 10 minutes, rien n\'est enregistré.','Essai');b.querySelector('a').onclick=e=>{e.preventDefault();location.href='../'};b.querySelector('a').textContent='Autres jeux'}
 else{document.querySelectorAll('a.c').forEach(a=>{if(!Object.keys(APPS).some(d=>a.getAttribute('href')===d+'/'))a.style.display='none'});
  document.querySelectorAll('h2').forEach(t=>{let e=t.nextElementSibling,vu=false;while(e&&e.tagName==='A'){vu=vu||e.style.display!=='none';e=e.nextElementSibling}if(!vu)t.style.display='none'})}
 const h=document.querySelector('.rc-haut');if(dossier&&h){b.style.position='static';b.style.transform='none';b.style.margin='0 0 0 auto';b.style.order=3;h.append(b)}else document.body.prepend(b)})})();
