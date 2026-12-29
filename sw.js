// Shows notifications for The Frasier. It keeps nothing and loads nothing.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let n={};try{n=e.data.json().notification||{}}catch{}
e.waitUntil(self.registration.showNotification(n.title||'The Frasier',{body:n.body||'Something new is on your list.',icon:'icon-f-512.png'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>!x.url.endsWith('.wall'));return c?c.focus():self.clients.openWindow('./')}))});
