// Dein Selbstständigkeits Check offline. Mit Internet kommt immer die neueste Fassung.
const N='businesscheck-2',F=['./','manifest.webmanifest','logo.png','favicon.png','icon-192.png','icon-512.png','poppins-400.woff2','poppins-600.woff2','lora-500.woff2','lora-600.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('businesscheck-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(N).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
