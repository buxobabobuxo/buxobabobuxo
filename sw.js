/* Offline support: pages and scripts are fetched fresh when online and served from cache when offline; photos and fonts are cached on first view. */
const V="bbb-v25", CORE=["./","site.css","site.js","extra.js","ui.js","recipes-1.js","recipes-2.js","recipes-3.js","recipes-4.js","recipes-5.js","recipes-6.js","recipes-7.js","recipes-8.js","recipes-9.js","recipes-10.js","recipes-11.js","recipes-12.js","recipes-13.js","recipes-14.js","recipes-15.js","recipes-16.js","recipes-17.js","recipes-18.js","recipes-19.js","recipes-20.js","recipes-21.js","recipes-22.js","recipes-23.js","recipes-24.js","recipes-25.js","health.js","quotes.js","recipes-tr.js","img/logo.png","img/favicon.png","manifest.webmanifest"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).catch(()=>{}).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{
  const q=e.request; if(q.method!=="GET") return;
  const u=new URL(q.url), same=u.origin===location.origin, font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!same&&!font) return;
  const put=r=>{ if(r&&(r.ok||r.type==="opaque")){ const c=r.clone(); caches.open(V).then(x=>x.put(q,c)).catch(()=>{}); } return r; };
  if(font||/\.(jpg|jpeg|png|webp|svg|woff2?)$/i.test(u.pathname)){ e.respondWith(caches.match(q).then(h=>h||fetch(q).then(put))); return; }
  e.respondWith(fetch(q).then(put).catch(()=>caches.match(q,{ignoreSearch:q.mode==="navigate"}).then(h=>h||(q.mode==="navigate"?caches.match("./"):Response.error()))));
});
