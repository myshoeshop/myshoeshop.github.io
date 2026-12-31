const C='shop-v1',F=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),own=u.origin===location.origin,sdk=u.href.startsWith('https://www.gstatic.com/firebasejs/');
  if(q.method!=='GET'||!(own||sdk))return;
  const hit=()=>caches.match(q,{ignoreVary:true,ignoreSearch:own});
  const load=()=>fetch(q).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(q,copy));}return res;});
  e.respondWith(sdk?hit().then(x=>x||load()):load().catch(hit));});
