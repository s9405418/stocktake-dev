const P='stk-',V=P+'2d8017bbec',Z='stk-zx-3.1.9',F=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];     // Z：掃碼元件由頁面另外下載，慢網路下不拖累主程式離線
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V&&x!==Z).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||caches.open(Z).then(c=>c.match(e.request,{ignoreSearch:true}))).then(r=>r||fetch(e.request)))});
