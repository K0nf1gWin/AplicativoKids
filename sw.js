// Funciona offline depois da primeira visita (usa a rede primeiro para pegar atualizações).
const C='reino-v5';
const F=['./','index.html','style.css','manifest.json','icon-192.png','js/native.js','js/core.js','js/data.js','js/art.js','js/rpg.js','js/alice.js','js/banco.js','js/davi.js','js/fala.js','js/bip.js','js/mira.js','js/cinema.js','js/pais.js','js/main.js','assets/rpg/rpg.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
