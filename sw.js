const name='stride-java-dsa-stride2b'
const assets=['./','index.html','dist/index.html','dist/data.js?v=3958837','dist/art.js','dist/style.css?v=stride2b','dist/features.js?v=stride2b','dist/app.js?v=stride2b','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png']
const urls=new Set(assets.map(path=>new URL(path,self.registration.scope).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(name)
  await cache.addAll(assets.map(p=>new Request(p,{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('stride-java-dsa-')&&k!==name)await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET')return
  const url=new URL(req.url)
  const page=req.mode==='navigate'
  if(page)url.search=''
  if(!urls.has(url.href))return
  event.respondWith((async()=>{
    const cache=await caches.open(name)
    const cached=await cache.match(url.href)
    if(cached&&!page)return cached
    try{
      const result=await fetch(req)
      if(result.ok)return result
      return cached||result
    }catch(e){if(cached)return cached;throw e}
  })())
})
