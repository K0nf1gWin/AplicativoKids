// Funciona offline depois da primeira visita (usa a rede primeiro para pegar atualizações).
const C='reino-v8';
const F=['./','index.html','style.css','manifest.json','icon-192.png','js/native.js','js/core.js','js/data.js','js/art.js','js/rpg.js','assets/vendor/three.min.js','js/w3d.js','js/alice.js','js/aventura.js','js/banco.js','js/davi.js','js/pets.js','js/casa.js','js/prisma.js','js/dpet.js','js/dplay.js','js/arte.js','js/fala.js','js/bip.js','js/mira.js','js/cinema.js','js/pais.js','js/main.js','assets/rpg/rpg.json','assets/3d/hero.glb','assets/3d/mage.glb','assets/3d/knight.glb','assets/3d/world.glb','assets/3d/sk_minion.glb','assets/3d/sk_warrior.glb','assets/3d/sk_mage.glb','assets/3d/sk_rogue.glb'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
