const C='bolametrik-v1.2-i';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&/^(analisa|bolametrik)-/.test(n)).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// tampilkan dari cache dulu, perbarui di belakang layar
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  const baru=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok) await (await caches.open(C)).put(e.request,r.clone());return r;});
  e.waitUntil(baru.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||baru));
});
