const NAME='d30-v1';
const FILES=['./','index.html',
 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
 'https://cdnjs.cloudflare.com/ajax/libs/jsbarcode/3.11.5/JsBarcode.all.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Mit Internet immer die neue Version, ohne Internet die gespeicherte
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const k=r.clone();caches.open(NAME).then(c=>c.put(e.request,k))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
