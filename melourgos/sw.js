// Μελουργός moved to /Melourgos/: this worker removes itself and sends open pages there
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.registration.unregister();for(const c of await self.clients.matchAll({type:'window'}))if(new URL(c.url).pathname.includes('/melourgos/'))c.navigate('/Melourgos/').catch(()=>{})})()));
