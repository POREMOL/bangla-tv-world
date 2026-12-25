const CACHE="btw-shell-v2";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const u=new URL(e.request.url); if(u.origin!==location.origin)return;
 // Always fetch the shared catalogue fresh; never serve a stale channels.json cache entry.
 if(u.pathname.endsWith("/channels.json")||u.pathname==="/channels.json"){
  e.respondWith(fetch(e.request,{cache:"no-store"}).catch(()=>caches.match("./channels.json")));return;
 }
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
  if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
  return res;
 }).catch(()=>caches.match("./index.html"))));
});
