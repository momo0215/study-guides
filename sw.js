const V='sg-b7489a68',CORE=["./", "index.html", "biostat.html", "signal.html", "molbio.html", "bph.html", "bioinfo.html", "radbio.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sg-')&&n!==V&&n!=='sg-files').map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.endsWith('.pdf')){e.respondWith(caches.open('sg-files').then(async c=>{const hit=await c.match(u.pathname);if(hit)return hit;const res=await fetch(u.pathname);if(res.status===200)c.put(u.pathname,res.clone());return res}));return}
e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();caches.open(V).then(c=>c.put(u.pathname,copy))}return res}).catch(()=>caches.match(u.pathname).then(h=>h||caches.match('index.html'))))});
