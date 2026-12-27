// Uygulamanın kendisi internetsiz de açılsın. Sayılar buradan geçmez.
const AD='zikir-1',DOSYA=['./','manifest.webmanifest','icons/192.png','icons/512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('zikir-')&&k!==AD).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(AD).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
