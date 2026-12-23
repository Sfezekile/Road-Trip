const APP=['./','index.html','manifest.json','icon.svg','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('tunes-app').then(c=>c.addAll(APP))));
self.addEventListener('fetch',e=>{
  if(e.request.url.includes('/music/'))return; // songs are saved by the page
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open('tunes-app').then(c=>c.put(e.request,copy))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
