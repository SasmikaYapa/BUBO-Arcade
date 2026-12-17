// © 2026 Sithum Sasmika Yapa. All rights reserved.
const version='standalone-bubo-20261217-2';
const paths=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','./rights.txt'];
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(c=>c.addAll(paths))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('standalone-bubo-') && key!==version)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    try{return await fetch(r)}catch{
      const c=await caches.open(version);
      return (await c.match(r,{ignoreSearch:true}))||Response.error();
    }
  })());
});
