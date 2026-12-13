const CACHE='okut-shell-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin===location.origin && e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).catch(()=>caches.match('./')));
  }
});