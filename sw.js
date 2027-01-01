const C='casenote-115',SDK='https://www.gstatic.com/firebasejs/';
self.addEventListener('install',e=>e.waitUntil(caches.open(C)
 .then(c=>c.addAll(['./','./index.html','./tooldata.js','./cn-180.png','./manifest.json','./cn-192.png','./cn-512.png','./cn-maskable.png','./cn-tab.png','./cn-tab.svg'].map(u=>new Request(u,{cache:'reload'}))))
 .then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const now=await caches.open(C);
 for(const k of await caches.keys()){
  if(k===C||!k.startsWith('casenote-'))continue;
  const old=await caches.open(k);
  for(const q of await old.keys())if(q.url.startsWith(SDK)&&!await now.match(q))await now.put(q,await old.match(q));
  await caches.delete(k);
 }
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url),sdk=u.href.startsWith(SDK);
 if(u.origin!==location.origin&&!sdk)return;
 e.respondWith((async()=>{
  const c=await caches.open(C),hit=await c.match(e.request,{ignoreSearch:!sdk});
  if(sdk&&hit)return hit;
  const net=(sdk?fetch(e.request):fetch(e.request.url,{cache:'no-cache'})).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r});
  if(!hit)return net;
  const late=new Promise(res=>setTimeout(()=>res(hit),3000));
  return Promise.race([net.then(r=>r.ok?r:hit,()=>hit),late]);
 })());
});
