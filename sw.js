const root=self.registration.scope,prefix='orbit-se:'+root+':',version=prefix+'week-1';
const urls=['','index.html','week.html','app.webmanifest','orbit.svg','deck.js','scenarios.js','arcade.js','play.js','notes.js','cases.js','week.js'].map(f=>root+f);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(version);await c.addAll(urls.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=e.request.url.split('?')[0];if(e.request.method!=='GET'||!urls.includes(u))return;e.respondWith((async()=>{const c=await caches.open(version);return (await c.match(u))||fetch(e.request)})())});
