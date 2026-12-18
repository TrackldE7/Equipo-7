const C='equipo7-v1',EXT=['www.gstatic.com','fonts.gstatic.com','fonts.googleapis.com','cdnjs.cloudflare.com'];
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||!(u.origin==location.origin||EXT.includes(u.hostname)))return;
const net=fetch(r).then(x=>{if(x.ok)caches.open(C).then(c=>c.put(r,x.clone()));return x});
e.respondWith(r.mode=='navigate'?net.catch(()=>caches.match(r)):caches.match(r).then(m=>m||net))});
