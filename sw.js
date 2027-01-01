// 沒有網路時也能打開：平常用網路上最新的，4 秒內連不上就用手機裡存的
const NAME="lilwiz-17",FILES=["./","index.html","cities.js","places.js","towns.js","extra.js","pomo.js","claude.js","scan.js","note.js","talk.html","talk.js","talk.webmanifest","talk.png","aed.js","coast.js","shelters.js","stars.js","solar.js","sky.js","history.js","care.js","edges.js","edgesjp.js","temps.js","maps.js","wx.js","past.bin","storms.bin","icons.js","cubic11.woff2","manifest.webmanifest","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith("lilwiz-")&&k!==NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(NAME).then(k=>k.put(e.request,c)))}return r});
  const kept=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).catch(async()=>await kept()||net));
});
