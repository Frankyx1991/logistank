/* Only public static application files. Never cache API responses or account data. */
const CACHE='logistank-shell-2.0.0-r1';
const FILES=['./','./index.html','./web/vendor/bootstrap.min.css','./web/icons.css','./web/logistank-v2.css','./web/load-planner.js','./web/offline.js','./web/tankers-and-load.js','./web/feedback.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('logistank-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;const base=new URL('./',self.location.href);const allowed=FILES.some(p=>new URL(p,base).href===u.href);if(!allowed)return;event.respondWith(caches.open(CACHE).then(async c=>{const cached=await c.match(r);if(cached)return cached;return fetch(r);}));});
