const $=q=>document.querySelector(q),dlg=$('dialog'),key='stride-v1',statuses=['Unsolved','Solved','Review'],levels=['Easy','Medium','Hard'],tabs=['Practice','Roadmap','Saved']
const paths=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16','M6 3h12a1 1 0 011 1v17l-7-5-7 5V4a1 1 0 011-1z','M4 5h16v16H4zM8 3v4m8-4v4M4 10h16','M14 3h7v7m0-7L10 14M10 5H4v15h15v-6','M6 4l13 8-13 8z','M6 6l12 12M6 18L18 6','M4 12l5 5L20 6','M12 2a10 10 0 100 20 10 10 0 100-20M12 6v6l4 2']
const icon=(i,fill=false)=>`<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" fill="${fill?'currentColor':'none'}" aria-hidden="true"><path d="${paths[i]}"/></svg>`
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),today=()=>iso(new Date())
function validProgress(b){
  if(!b || !Number.isSafeInteger(b.round) || b.round<1 || !Array.isArray(b.ids) || !b.ids.length || b.ids.length>4 || !Array.isArray(b.past) ||
    ![...b.ids,...b.past].every(i=>Number.isInteger(i)&&bank[i]) || !b.records || Array.isArray(b.records) || typeof b.records!=='object')return false
  return Object.entries(b.records).every(([id,p])=>
    /^\d+$/.test(id)&&bank[id]&&p&&statuses.includes(p.status)&&typeof p.date==='string'&&/^(\d{4}-\d\d-\d\d)?$/.test(p.date)&&
    Object.entries(p).every(([k,v])=>k==='saved'?typeof v==='boolean':['link','concept','notes','hint','status','date'].includes(k)&&typeof v==='string')&&
    (!('link' in p)||/^https?:\/\//i.test(p.link)))
}
function localProgress(){
  try{let b=JSON.parse(localStorage.getItem(key));if(validProgress(b))return b}catch{}
  return emptyProgress()
}
function emptyProgress(){return {records:{},ids:[0,1,2,3],past:[],round:1,day:today()}}

let state=localProgress(),tab=0,filter='All',difficulty='All difficulties',query='',timer
const orderedIds=topics.flatMap(topic=>bank.filter(p=>p.topic===topic)
  .sort((a,b)=>levels.indexOf(a.level)-levels.indexOf(b.level)).map(p=>p.id))
const item=i=>({...bank[i],...state.records[i]}),all=()=>orderedIds.map(item),session=()=>state.ids.map(item),fresh=p=>p.status==='Unsolved',solved=p=>p.status==='Solved',count=a=>a.filter(solved).length
function msg(s){clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',2500)}
// Public Firebase browser configuration. Authorization lives in firestore.rules.
const firebaseConfig={
  apiKey:"AIzaSyA6wf9t0VNxJvW0UJ6AssCJ7B5vAJMALkU",
  authDomain:"stride-java-dsa.firebaseapp.com",
  projectId:"stride-java-dsa",
  appId:"1:709754850550:web:ff4d4a4b1138972503b0d7"
}
const accountButton=$('#account')
let cloudUser=null,cloudReady=false,cloudMessage='Saved in this browser',syncWarning=false
let auth,authLib,db,storeLib,progressRef,unsubscribe,lastSnapshot=null,pending=0,epoch=0
function syncStatus(text,warn=false){
  cloudMessage=text
  syncWarning=warn
  const display=$('#syncState')
  if(display){display.textContent=text;display.toggleAttribute('data-warn',warn)}
  accountButton.title=cloudUser?cloudUser.email+' · '+text:'Sign in with Google'
  accountButton.textContent=cloudUser?(warn?'Sync issue':pending?'Saving…':(cloudUser.displayName||cloudUser.email).split(' ')[0]+' · Account'):'Sign in with Google'
}
function save(kind='session'){
  if(!cloudUser){
    try{localStorage.setItem(key,JSON.stringify(state))}
    catch{syncStatus('Storage unavailable. Export a backup.',true);alert(cloudMessage)}
  }else if(cloudReady){
    sendChanges(kind)
  }
  render()
}
function patchFor(before,after){
  const patch={}
  for(const k of ['ids','day','past','round','started']){
    if(after[k]!==undefined && JSON.stringify(before[k])!==JSON.stringify(after[k]))patch[k]=after[k]
  }
  for(const [id,p] of Object.entries(after.records)){
    const prev=before.records[id]||{}
    const delta=Object.fromEntries(Object.entries(p).filter(([k,v])=>prev[k]!==v))
    if('status' in delta || 'date' in delta){delta.date=p.date;delta.status=p.status}
    if(Object.keys(delta).length)(patch.records??={})[id]=delta
  }
  return patch
}
async function sendChanges(kind){
  const turn=epoch
  const replace=kind==='replace'
  const payload=replace?structuredClone(state):patchFor(lastSnapshot||emptyProgress(),state)
  if(!Object.keys(payload).length)return
  lastSnapshot=structuredClone(state)
  pending++
  syncStatus('Saving changes…')
  try{
    await storeLib.setDoc(progressRef,payload,{merge:!replace})
    if(turn===epoch && --pending===0)syncStatus('Synced with Google account')
  }catch(e){
    if(turn!==epoch)return
    pending--
    syncStatus('Save failed. Check your connection or note size.',true)
    alert('This change was not saved to your account. '+(e.code||'Try again.'))
  }
}
function importGuest(){
  if(!cloudReady)return
  const guest=localProgress()
  const ids=Object.keys(guest.records).filter(id=>!(id in state.records))
  if(!ids.length&&lastSnapshot){alert('No additional browser records to import.');return}
  if(!confirm('Copy '+ids.length+' browser records to '+cloudUser.email+'? Existing account records take priority. The local copy stays on this browser.'))return
  if(!lastSnapshot)state=guest
  else for(const id of ids)state.records[id]=guest.records[id]
  dlg.close()
  save(lastSnapshot?'merge':'replace')
}
async function login(){
  if(cloudUser){backup();return}
  if(!auth){alert('Google sign-in is unavailable. Check your connection and reload.');return}
  accountButton.disabled=true
  if(dlg.open)dlg.close()
  try{
    const provider=new authLib.GoogleAuthProvider()
    provider.setCustomParameters({prompt:'select_account'})
    await authLib.signInWithPopup(auth,provider)
  }catch(e){
    if(e.code!=='auth/popup-closed-by-user'&&e.code!=='auth/cancelled-popup-request')
      alert(e.code==='auth/popup-blocked'?'Allow pop-ups for Stride and try again.':'Google sign-in failed. '+(e.code||'Please retry.'))
  }finally{accountButton.disabled=false}
}
async function logout(){
  if(pending){alert('Wait for your changes to sync before signing out.');return}
  try{await authLib.signOut(auth)}catch{alert('Could not sign out. Please try again.')}
}
function watchAccount(user){
  const turn=++epoch
  unsubscribe?.()
  pending=0
  if(!cloudUser&&!user){accountButton.disabled=false;return}
  if(dlg.open)dlg.close()
  cloudUser=user
  cloudReady=false
  lastSnapshot=null
  state=user?emptyProgress():localProgress()
  $('main').inert=!!user
  syncStatus(user?'Connecting to your account…':'Saved in this browser')
  go(0)
  accountButton.disabled=false
  if(!user)return
  const fail=()=>{if(turn===epoch){cloudReady=false;$('main').inert=true;syncStatus('Sync unavailable. Retry or sign out.',true)}}
  progressRef=storeLib.doc(db,'progress',user.uid)
  unsubscribe=storeLib.onSnapshot(progressRef,{includeMetadataChanges:true},snap=>{
    if(turn!==epoch)return
    if(snap.metadata.fromCache&&!cloudReady)return
    const first=!cloudReady
    const data=snap.exists()?{...emptyProgress(),...snap.data()}:emptyProgress()
    if(!validProgress(data)){fail();return}
    cloudReady=true
    $('main').inert=false
    const changed=JSON.stringify(data)!==JSON.stringify(state)
    lastSnapshot=snap.exists()?structuredClone(data):null
    state=data
    if(snap.metadata.hasPendingWrites||pending)syncStatus('Saving changes…')
    else if(snap.metadata.fromCache)syncStatus('Offline · keep this tab open',true)
    else syncStatus('Synced with Google account')
    if(first||changed)render()
    if(first){
      const guest=localProgress()
      if(!snap.exists()&&(Object.keys(guest.records).length||guest.round>1))backup()
      else if(state.day!==today()&&!session().some(fresh)&&all().some(fresh))next()
    }
  },fail)
}
window.addEventListener('beforeunload',e=>{if(pending){e.preventDefault();e.returnValue=''}})
async function connect(){
  const url='https://www.gstatic.com/firebasejs/13.5.1/firebase-'
  try{
    const [core,a,s]=await Promise.all(['app','auth','firestore'].map(name=>import(url+name+'.js')))
    const app=core.initializeApp(firebaseConfig)
    authLib=a
    storeLib=s
    db=s.getFirestore(app)
    auth=a.getAuth(app)
    a.onAuthStateChanged(auth,watchAccount)
  }catch{
    accountButton.disabled=false
    syncStatus('Google unavailable · browser mode',true)
  }
}

function change(i,status,extra={}){
let p=item(i),date=status==='Unsolved'?'':status==='Solved'?p.date||today():p.date
state.records[i]={...state.records[i],status,date,...extra};save()}
function next(){
let seen=new Set([...state.past,...state.ids]),available=all().filter(fresh).sort((a,b)=>Number(seen.has(a.id))-Number(seen.has(b.id)))
if(!available.length){go(1);setFilter('Review');return}
if(available.every(p=>state.ids.includes(p.id))){msg('Finish the remaining problems first.');return}
let n=available.length===6?3:4
state.ids=available.slice(0,n).map(p=>p.id);state.past=[...seen];state.round++;state.day=today();filter='All';save()}
function go(t){tab=t;filter='All';difficulty='All difficulties';query='';render()}
function setFilter(f){filter=f;render()}
const options=(a,s)=>a.map(x=>`<option ${x===s?'selected':''}>${x}</option>`).join('')
function filters(){return '<div class=filters>'+['All',...statuses].map(s=>`<button class="${filter===s?'active':''}" onclick="setFilter('${s}')">${s}</button>`).join('')+'</div>'}
const match=p=>(filter==='All'||p.status===filter)&&(difficulty==='All difficulties'||p.level===difficulty)&&[p.topic,p.title,p.concept,p.notes].join(' ').toLowerCase().includes(query.toLowerCase())
function bookmark(p){return `<button type=button class="icon ${p.saved?'on':''}" title="${p.saved?'Remove bookmark':'Save problem'}" aria-label="Bookmark ${p.title}" aria-pressed="${p.saved}" onclick="change(${p.id},'${p.status}',{saved:${!p.saved}});msg('${p.saved?'Bookmark removed':'Added to Saved'}')">${icon(2,p.saved)}</button>`}
function row(p,i){return `<div class=row><span class=num>${String(i+1).padStart(2,'0')}</span><div class=name><button onclick="edit(${p.id})">${p.title}</button><div class=sub><span class="level ${p.level}">${p.level}</span>${esc(p.concept)}${p.date?' · '+esc(p.date):''}</div></div><select aria-label="Status for ${p.title}" class="${p.status}" onchange="change(${p.id},this.value)">${options(statuses,p.status)}</select>${bookmark(p)}<a class=icon href="${esc(p.link)}" target=_blank rel=noopener title="Open ${p.title}">${icon(4)}</a></div>`}
function dashboard(){
let a=all(),pct=Math.round(count(a)*100/a.length),now=new Date(),dates=new Set(a.map(p=>p.date))
return `<aside class="card pad"><div class=line><h2>Overall progress</h2><button class=on onclick="go(1)">View all</button></div><div class=stats><div class=ring style="--done:${pct}%"><b>${pct}%</b><small>of ${a.length} solved</small></div><div class=legend>${['Solved','Review','Unsolved'].map((s,i)=>`<div><span class=dot style="background:${['#704ae9','#f4ae45','#dcdcea'][i]}"></span>${s}<b>${a.filter(p=>p.status===s).length}</b></div>`).join('')}</div></div><hr><div class=line><b>This week</b><small>Days solved</small></div><div class=week>${[...'MTWTFSS'].map((s,i)=>{let d=new Date(now);d.setDate(now.getDate()-(now.getDay()+6)%7+i);return `<div class=day>${s}<span title="${iso(d)}" class="${iso(d)===today()?'today':''} ${dates.has(iso(d))?'done':''}">${dates.has(iso(d))?icon(7):d.getDate()}</span></div>`}).join('')}</div></aside>`}
function practice(){
let a=session(),focus=a.find(fresh),done=count(a),title=[...new Set(a.map(p=>p.topic))],remain=all().some(fresh),reviews=all().some(p=>p.status==='Review')
return `<div class="line heading"><h1>Today's practice</h1><span class=meta>${icon(3)} ${new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</span></div>
<section class=banner>${landscape()}<div class=label>STRIVER’S A2Z &nbsp; / &nbsp; SESSION ${String(state.round).padStart(2,'0')}</div><h2>${title.length===1?title[0]:'Mixed practice'}</h2><div class=meta>${a.length} problems <span>•</span> ${[...new Set(a.map(p=>p.level))].join(' / ')} <span>•</span> ${icon(8)} ~${a.reduce((v,p)=>v+[10,20,35][levels.indexOf(p.level)],0)} min</div>
<button class=primary onclick="${focus?'edit('+focus.id+')':remain||reviews?'next()':'go(1)'}">${icon(focus?5:7,true)}${focus?done||state.started===state.round?'Continue practice':'Start practice':remain?'Next session':reviews?'Review problems':'Roadmap complete'}</button></section>
<div class=grid><section class=card><div class=pad><div class=line><h2>Session problems</h2><div class=meta><div class=track><div style="width:${done/a.length*100}%"></div></div>${done} of ${a.length} solved</div></div>${filters()}</div>${a.map((p,i)=>match(p)?row(p,i):'').join('')||'<div class=empty>No matching problems in this session.</div>'}</section>${dashboard()}</div>
<div class=line style="margin-top:14px"><small id="syncState" role="status" ${syncWarning?'data-warn':''}>${esc(cloudMessage)}</small>${focus&&all().some(p=>fresh(p)&&!state.ids.includes(p.id))?'<button onclick="next()">Skip to next session</button>':''}</div>`}
function list(){
let a=all().filter(p=>(tab===1||p.saved)&&match(p))
$('#results').innerHTML=topics.map((t,j)=>{let b=a.filter(p=>p.topic===t);return b.length?`<details class=group data-topic="${j}" ${tab===2||query||filter!=='All'||difficulty!== 'All difficulties'||state.ids.some(id=>bank[id].topic===t)?'open':''}><summary>${t}<small>${count(b)} / ${b.length} solved</small></summary>${b.map(row).join('')}</details>`:''}).join('')||'<div class="card empty">'+(tab===2&&!all().some(p=>p.saved)?'Use the bookmark beside any problem to save it here.':'No matching problems. Try a different filter.')+'</div>'}
function render(){
let opened=[...document.querySelectorAll('details.group[open]')].map(el=>el.dataset.topic)
$('nav').innerHTML=tabs.map((s,i)=>`<button class="${i===tab?'active':''}" onclick="go(${i})">${icon(i)}${s}</button>`).join('')
$('main').innerHTML=tab?`<div class="line heading"><h1>${tab===1?'A2Z roadmap':'Saved problems'}</h1>${tab===1?'<a class=on target=_blank rel=noopener href="https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet">Striver’s full sheet '+icon(4)+'</a>':''}</div><p style="margin-top:10px" class=muted>${tab===1?`${topics.length} topics · ${bank.length} curated Java exercises`:all().filter(p=>p.saved).length+' bookmarks'}</p><div class=toolbar><input placeholder="Search problems, topics or notes" aria-label="Search" value="${esc(query)}" oninput="query=this.value;list()"><select aria-label="Difficulty" onchange="difficulty=this.value;list()">${options(['All difficulties',...levels],difficulty)}</select></div>${filters()}<div id=results></div>`:practice()
if(tab){list();document.querySelectorAll('details.group').forEach(el=>{if(opened.includes(el.dataset.topic))el.open=true})}}
function edit(i){
let p=item(i)
if(!tab){state.started=state.round;save()}
dlg.innerHTML=`<form><div class=line><small>Java · ${p.topic}</small><button type=button aria-label=Close onclick="dlg.close()">${icon(6)}</button></div><h2>${p.title}</h2><div class=sub><span class="level ${p.level}">${p.level}</span>${esc(p.concept)}</div>
<a style="margin-top:12px" class=primary target=_blank rel=noopener href="${esc(p.link)}">Open problem ${icon(4)}</a>
<details class=hint><summary>Show hint</summary><p>${esc(p.hint)}</p></details>
<div class=actions style="justify-content:start"><label>Status<select name=status onchange="updateDate(this.form)">${options(statuses,p.status)}</select></label><label>Solved date<input type=date name=date max="${today()}" value="${p.date}" onchange="if(this.value&&this.form.elements.status.value==='Unsolved')this.form.elements.status.value='Solved'"></label></div>
<label>Java notes<textarea name=notes rows=3 placeholder="Approach, edge cases, time complexity…">${esc(p.notes)}</textarea></label>
<details><summary>Edit link, concepts and hint</summary><label>Problem link<input name=link required type=url pattern="https?://.+" value="${esc(p.link)}"></label><label>Concepts<input name=concept required value="${esc(p.concept)}"></label><label>Hint<textarea name=hint required>${esc(p.hint)}</textarea></label></details>
<div class=actions><button type=button onclick="dlg.close()">Cancel</button><button class=primary>Save changes</button></div></form>`
let form=$('form');form.addEventListener('invalid',e=>{let d=e.target.closest('details');if(d)d.open=true},true)
form.onsubmit=e=>{e.preventDefault();let data=Object.fromEntries(new FormData(form));if(data.status==='Solved'&&!data.date)data.date=today();const latest=item(i)
for(const k of Object.keys(data))if(data[k]===p[k])data[k]=latest[k]
if(data.status==='Unsolved')data.date=''
if(data.status==='Solved'&&!data.date)data.date=today()
dlg.close();change(i,data.status,data);msg(cloudUser?'Changes applied':'Changes saved')}
dlg.showModal()}
function updateDate(f){let {date,status}=f.elements;if(status.value==='Solved'&&!date.value)date.value=today();if(status.value==='Unsolved')date.value=''}
function backup(){
  const guest=localProgress()
  const hasLocal=Object.keys(guest.records).length||guest.round>1
  dlg.innerHTML=`<div class=line><h2>Account & progress</h2><button onclick="dlg.close()" aria-label="Close">${icon(6)}</button></div>
  <div class=syncBox>${cloudUser?
    `<b>${esc(cloudUser.email)}</b><p>${esc(cloudMessage)}</p>
    ${cloudReady&&hasLocal?`<p>${Object.keys(guest.records).length} problem records on this browser. Importing skips problems already in your account.</p><button onclick="importGuest()">Import local progress</button>`:''}
    ${!cloudReady?'<button onclick="watchAccount(cloudUser)">Retry sync</button>':''}
    <button onclick="logout()">Sign out</button>`:
    '<b>Browser mode</b><p>Sign in with the same Google account on each device to sync sessions, notes, bookmarks and progress. You choose whether to import local records.</p><button onclick="login()">Sign in with Google</button>'}</div>
  ${!cloudUser||cloudReady?`<button class=primary onclick="download()">Export backup</button><label>Restore from backup<input type=file accept=".json" onchange="restore(this.files[0])"></label><small>Restoring replaces ${cloudUser?'your account progress on all devices':'the progress stored on this browser'}.</small>`:''}`
  if(!dlg.open)dlg.showModal()
}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='stride-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
async function restore(file){
  if(!file)return
  const turn=epoch
  try{
    const b=JSON.parse(await file.text())
    if(!validProgress(b))throw Error()
    if(turn!==epoch)return
    if(confirm(cloudUser?'Replace your account progress on all devices with this backup?':'Replace local progress with this backup?')){
      state=b;dlg.close();save('replace')
    }
  }catch{alert('Choose a valid Stride backup.')}
}
if(state.day!==today()&&!session().some(fresh)&&all().some(fresh))next();else render()

connect()
