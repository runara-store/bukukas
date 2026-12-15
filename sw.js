const VERSI="bukukas-9507c5d0";
const PUSTAKA=["cdnjs.cloudflare.com","www.gstatic.com","fonts.googleapis.com","fonts.gstatic.com"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VERSI).then(c=>c.addAll(["./","config.js","manifest.webmanifest","icon-192.png"])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("bukukas-")&&x!==VERSI).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const simpan=(req,res)=>{if(res.ok||res.type==="opaque"){const s=res.clone();caches.open(VERSI).then(c=>c.put(req,s))}return res};
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 /* file aplikasi: ambil yang terbaru, pakai simpanan hanya saat tidak ada internet */
 if(u.origin===location.origin)e.respondWith(fetch(r,{cache:"no-cache"}).then(x=>simpan(r,x)).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==="navigate"?caches.match("./"):Response.error()))));
 else if(PUSTAKA.includes(u.hostname))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>simpan(r,y))))});
