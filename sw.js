/* Lunita se mudó a https://cuentoslunita.com. Este service worker borra lo guardado por la versión vieja y lleva a la dirección nueva. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'})) c.navigate('https://cuentoslunita.com/').catch(()=>{});
})()));
