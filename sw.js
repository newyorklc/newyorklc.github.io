self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const net=fetch(r).then(async x=>{if(x.ok){const c=await caches.open('ebt');await c.put(r,x.clone())}return x});
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||net))});
