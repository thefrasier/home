// Shows notifications for The Frasier, and keeps a copy of the front page (index.html only) so the app starts opening without waiting for the internet.
// Each open uses the kept copy, then fetches a fresh one for next time. A change to index.html therefore shows on the second open.
const KEEP='front-1',PAGE=new URL('./',self.registration.scope).href;
const fresh=async()=>{const r=await fetch(PAGE,{cache:'no-cache'});if(r.ok&&!r.redirected)await(await caches.open(KEEP)).put(PAGE,r.clone());return r};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(fresh().catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('front-')&&k!==KEEP)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.mode!=='navigate'||e.request.method!=='GET'||(u.origin+u.pathname!==PAGE&&u.origin+u.pathname!==PAGE+'index.html'))return;
const next=fresh();e.waitUntil(next.catch(()=>{}));
e.respondWith(caches.match(PAGE,{cacheName:KEEP}).catch(()=>null).then(c=>c||next))});
self.addEventListener('push',e=>{let n={};try{n=e.data.json().notification||{}}catch{}
e.waitUntil(self.registration.showNotification(n.title||'The Frasier',{body:n.body||'Something new is on your list.',icon:'icon-f-512.png'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>!x.url.endsWith('.wall'));return c?c.focus():self.clients.openWindow('./')}))});
