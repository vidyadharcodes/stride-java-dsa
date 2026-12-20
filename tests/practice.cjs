const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=['data','art','features','app'].map(p=>fs.readFileSync('dist/'+p+'.js','utf8')).join('\n').replace(/connect\(\)\s*$/,'')
let memory={}
const els={},document={querySelector:s=>els[s]??={innerHTML:'',showModal(){this.open=true},close(){this.open=false},addEventListener(){},toggleAttribute(){},setAttribute(){}},querySelectorAll:()=>[],documentElement:{dataset:{}}}
let time=0
class FakeDate extends Date{static now(){return time}}
const ctx=vm.createContext({document,Date:FakeDate,window:{addEventListener(){}},localStorage:{getItem:k=>memory[k],setItem:(k,v)=>memory[k]=v},matchMedia:()=>({}),navigator:{},structuredClone,alert:msg=>{throw Error(msg)},TextEncoder,FormData:class{constructor(f){return Object.entries(f.values)}},setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}})
const run=s=>vm.runInContext(s,ctx)
run(source)
assert.equal(run('bank.length'),120)
const markup=run('editorTools(item(1))')
for(const [_,name] of markup.matchAll(/onclick="(\w+)\(/g))assert(!markup.includes('id='+name+' '),'Avoid shadowing '+name+' with a form control')
assert(run('validProgress(state)'))
assert(run("practice().includes('Activity')"))
run("change(0,'Solved',{date:shift(today(),-9),due:shift(today(),-2),notes:'previous',saved:true});change(1,'Solved',{date:shift(today(),-1)});change(2,'Solved');change(3,'Solved');next()")
assert.equal(run('state.revisionId'),0)
assert.equal(run('session().filter(fresh).length'),3)
assert.equal(run('activity().current'),2)
assert.equal(run('session().filter(needsWork).length'),4)
assert.equal(run("analytics().split('<tr>').length"),22)
run("edit(0);toggleClock()")
time=71200
run("toggleClock()")
time=220000
assert.equal(run('clockValue()'),71)
run("toggleClock()");time+=4000
run("formEl=$('form'); formEl.values={code:'class Main {}',status:'Solved',rating:'14',date:item(0).date,notes:'previous'};formEl.onsubmit({preventDefault(){}})")
assert.equal(run('item(0).seconds'),75)
assert.equal(run('item(0).code'),'class Main {}')
assert.equal(run('item(0).due'),run('shift(today(),14)'))
assert.equal(run('dueList().length'),0)
assert.equal(run('item(0).saved'),true)
assert.equal(run('localProgress().records[0].code'),'class Main {}')
assert.equal(run('validProgress(localProgress())'),true)
assert.equal(run("validProgress({...state,records:{0:{status:'Solved',date:'',code:42}}})"),false)
assert.equal(run("shift('2028-02-28',1)"),'2028-02-29')
assert.equal(run("shift('2026-12-31',1)"),'2027-01-01')
assert.equal(run("Object.keys(patchFor(structuredClone(state),state)).length"),0)
for(let n of [1,3,7,14]){
run("edit(4);formEl.values={status:'"+(n===1?'Review':'Solved')+"',rating:'"+n+"',date:'',code:''};formEl.onsubmit({preventDefault(){}})")
assert.equal(run('item(4).due'),run('shift(today(),'+n+')'))
}
run("go(3);themeToggle()")
assert.equal(memory['stride-theme'],'dark')
assert.equal(run('activity().longest'),2)
run('state=emptyProgress();go(0)')
const used=new Set()
while(run('all().some(fresh)')){
for(let id of run('state.ids')){assert(!used.has(id));used.add(id);run('change('+id+',"Solved")')}
if(run('all().some(fresh)'))run('next()')
}
assert.equal(used.size,120)
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'))
for(let icon of manifest.icons){let b=fs.readFileSync(icon.src);assert.equal(b.readUInt32BE(16)+'x'+b.readUInt32BE(20),icon.sizes)}
console.log('Passed: 120 unique exercises, session ordering, due review, 4 ratings, streaks, calendar boundaries, analytics, theme, timer, Java, restore, sync patch, icons')
