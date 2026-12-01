const V="pointage-12",C=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","bg.jpg","config.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(C)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;if(!e.request.url.startsWith(self.location.origin))return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(h=>h.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
