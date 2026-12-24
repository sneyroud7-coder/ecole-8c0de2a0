/* Page disponible hors ligne : reseau d'abord ; copie en cache si pas de reseau, reseau trop lent (3 s) ou page d'erreur */
const CACHE='ecole-v72';
const FICHIERS=["logo/", "logo/index.html", "soudure/gestes.js", "soudure/zat.js", "soudure/sim.js", "soudure/controle.js", "soudure/fiches.js", "login/", "login/index.html", "suivi.js", "essai.js", "idee.js", "minijeux.js", "profils.js", "propositions.json", "adultes/", "adultes/index.html", "./", "index.html", "manifest.webmanifest", "icone-192.png", "icone-512.png", "apple-touch-icon.png", "ts/", "ts/index.html", "ts/manifest.webmanifest", "ts/icone-192.png", "ecriture/", "ecriture/index.html", "ecriture/manifest.webmanifest", "ecriture/icone-192.png", "calculs/", "calculs/index.html", "calculs/problemes.js", "calculs/manifest.webmanifest", "calculs/icone-192.png", "cantons/", "cantons/index.html", "cantons/quiz.js", "matieres.js", "logo/plus.js", "phrases-en.js", "anglais-adultes/phrases.js", "ts/etapes.js", "exos/", "exos/index.html", "exos/banques.js", "exos/savoirs.js", "exos/chap-sc5.js", "exos/chap-hi5.js", "exos/chap-ge7.js", "exos/chap-sc7.js", "exos/chap-hi7.js", "exos/chap-an7.js", "exos/chap-hg2.js", "exos/chap-fr2.js", "exos/chap-an2.js", "exos/chap-autres.js", "exos/chap-sc2.js", "exos/chap-de5.js", "exos/chap-prog.js", "exos/chap-nouv.js", "exos/indices.js", "cantons/manifest.webmanifest", "cantons/icone-192.png", "cantons/suisse.json", "anglais-5p/", "anglais-5p/index.html", "anglais-5p/phrases.js", "anglais-5p/manifest.webmanifest", "anglais-5p/icone-192.png", "anglais-adultes/", "anglais-adultes/index.html", "anglais-adultes/manifest.webmanifest", "anglais-adultes/icone-192.png", "soudure/", "soudure/index.html", "soudure/manifest.webmanifest", "soudure/icone-192.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const copie=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match(new URL('index.html',e.request.url).href));
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r});
  net.catch(()=>{});
  const lent=new Promise(f=>setTimeout(f,3000)).then(copie).then(c=>c||net);
  e.respondWith(Promise.race([net,lent]).then(r=>r.ok||r.type==='opaqueredirect'?r:copie().then(c=>c||r)).catch(()=>copie()));
});
