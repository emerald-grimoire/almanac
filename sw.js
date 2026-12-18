// Change VERSION whenever app files change.
const VERSION='almanac-v11';
const SHELL=['./','index.html','style.css','app.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('almanac-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 const font=u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!font)return; // sign-in and database traffic is never intercepted
 e.respondWith(caches.match(e.request,{ignoreSearch:!font}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(VERSION).then(c=>c.put(e.request,copy))}return r})))});
