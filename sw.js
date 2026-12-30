/* النت أولًا، ولو مفيش نت يفتح آخر نسخة محفوظة. المزامنة (دومين تاني) مش بتتخزن */
const C="rahla-v331";
const FILES=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
/* لو ملف ناقص ما يوقفش تثبيت الباقي */
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(FILES.map(f=>c.add(new Request(f,{cache:"reload"}))))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("rahla-")&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())));
});
