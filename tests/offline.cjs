const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict')
const scope='https://vidyadharcodes.github.io/stride-java-dsa/',handlers={},saved=new Set(),cache={addAll:async reqs=>{for(const r of reqs){const p=r.url.slice(scope.length).split('?')[0]||'index.html';assert(fs.existsSync(p));saved.add(r.url)}},match:async url=>saved.has(url)?url:null}
const ctx={URL,Request:class{constructor(p){this.url=new URL(p,scope).href}},self:{registration:{scope},clients:{claim:()=>{}},skipWaiting(){},addEventListener:(n,cb)=>handlers[n]=cb},caches:{open:async()=>cache,keys:async()=>[]},fetch:async()=>{throw Error('offline')}}
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),ctx)
;(async()=>{
let task
for(let name of ['install','activate']){handlers[name]({waitUntil:p=>task=p});await task}
for(let url of saved){
let result
handlers.fetch({request:{url,method:'GET',mode:/\/$|\.html$/.test(url)?'navigate':'no-cors'},respondWith:p=>result=p})
assert.equal(await result,url)
}
for(let file of ['index.html','dist/index.html']){
 const html=fs.readFileSync(file,'utf8')
 for(let m of html.matchAll(/(?:href|src)="?([^" >]+)/g))assert(saved.has(new URL(m[1],scope+file).href),m[1])
}
for(let url of ['https://firestore.googleapis.com/v1/data',scope+'other-file',scope+'api/session'])handlers.fetch({request:{url,method:'GET'},respondWith:()=>assert.fail('Unexpected cache hit')})
console.log('Offline simulation passed for '+saved.size+' shell files. External requests and account data excluded.')
})()
