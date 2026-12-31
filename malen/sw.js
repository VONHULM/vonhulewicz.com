// Page: newest version when online, saved copy when offline.
// app.bin (large, encrypted): saved copy at once, newest version fetched for the next visit.
const C='malschule-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.bin'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const net=fetch(r).then(async x=>{if(x.ok)await(await caches.open(C)).put(r,x.clone());return x});
  const saved=()=>caches.match(r,{ignoreSearch:true});
  if(r.url.endsWith('/app.bin')){e.waitUntil(net.catch(()=>{}));e.respondWith(saved().then(x=>x||net))}
  else e.respondWith(net.catch(async()=>await saved()||Response.error()))});
