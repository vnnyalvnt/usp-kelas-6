/* Menyimpan kerangka aplikasi agar cepat dibuka. Soal dan kunci tidak disimpan di sini. */
const N='ruang-soal-18-1',F=['./','index.html','manifest.json','huruf.woff2','judul.woff2','ikon-180.png','ikon-192.png','ikon-512.png','ikon-penuh-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ruang-soal-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(N),k=e.request.mode==='navigate'?'./':e.request,ada=await c.match(k,{ignoreSearch:true});const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&!r.redirected)c.put(k,r.clone());return r;});if(!ada)return net;net.catch(()=>{});return Promise.race([net.then(r=>r.ok?r:ada).catch(()=>ada),new Promise(s=>setTimeout(()=>s(ada),3000))]);})());});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const w=L.find(x=>x.url.startsWith(self.registration.scope));return w?w.focus():self.clients.openWindow('./');}));});
