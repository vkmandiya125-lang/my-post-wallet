// Network first: a new upload shows on the next open. The saved copy is used offline or on a slow network.
const V='mpw-20261226';
const LIB='https://cdn.jsdelivr.net/';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.add(new Request('./',{cache:'reload'}))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k!==V);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim();
  if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||(u.origin!==location.origin&&!r.url.startsWith(LIB)))return;
  const key=r.mode==='navigate'?'./':r;
  e.respondWith((async()=>{
    const c=await caches.open(V),saved=await c.match(key);
    const net=fetch(r.url,{cache:'no-cache'}).then(async res=>{if(res.ok)await c.put(key,res.clone());return res});
    if(!saved)return net;
    e.waitUntil(net.catch(()=>{}));
    return Promise.race([net.then(res=>res.ok?res:saved),new Promise(ok=>setTimeout(()=>ok(saved),4000))]).catch(()=>saved);
  })());
});
