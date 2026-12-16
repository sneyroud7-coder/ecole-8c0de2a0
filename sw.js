/* Page disponible hors ligne : reseau d'abord, copie en cache si pas de reseau */
const CACHE='ecole-v40';
const FICHIERS=["logo/", "logo/index.html", "soudure/gestes.js", "soudure/zat.js", "soudure/sim.js", "soudure/controle.js", "soudure/fiches.js", "login/", "login/index.html", "suivi.js", "essai.js", "idee.js", "minijeux.js", "profils.js", "propositions.json", "adultes/", "adultes/index.html", "./", "index.html", "manifest.webmanifest", "icone-192.png", "icone-512.png", "apple-touch-icon.png", "ts/", "ts/index.html", "ts/manifest.webmanifest", "ts/icone-192.png", "ecriture/", "ecriture/index.html", "ecriture/manifest.webmanifest", "ecriture/icone-192.png", "calculs/", "calculs/index.html", "calculs/manifest.webmanifest", "calculs/icone-192.png", "cantons/", "cantons/index.html", "cantons/manifest.webmanifest", "cantons/icone-192.png", "cantons/suisse.json", "anglais-5p/", "anglais-5p/index.html", "anglais-5p/manifest.webmanifest", "anglais-5p/icone-192.png", "anglais-adultes/", "anglais-adultes/index.html", "anglais-adultes/manifest.webmanifest", "anglais-adultes/icone-192.png", "soudure/", "soudure/index.html", "soudure/manifest.webmanifest", "soudure/icone-192.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match(new URL('index.html',e.request.url).href))));
});
