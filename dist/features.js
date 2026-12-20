// Calendar dates stay in local time, including when daylight saving changes.
function shift(day,n){
  const d=new Date(day+'T12:00:00')
  d.setDate(d.getDate()+n)
  return iso(d)
}
function validDay(day){
  return typeof day==='string' && /^\d{4}-\d\d-\d\d$/.test(day) && shift(day,0)===day
}
function validField(k,v){
  if(k==='saved')return typeof v==='boolean'
  if(k==='seconds')return Number.isSafeInteger(v)&&v>=0
  if(k==='reviews')return Array.isArray(v)&&v.every(validDay)
  if(k==='interval')return [0,1,3,7,14].includes(v)
  if(k==='due')return v===''||validDay(v)
  return ['link','concept','notes','hint','status','date','code'].includes(k)&&typeof v==='string'
}
function dueDay(p){
  if(p.status==='Unsolved')return ''
  if(p.due)return p.due
  if(p.status==='Review')return today()
  return validDay(p.date)?shift(p.date,7):''
}
function due(p){return !!dueDay(p)&&dueDay(p)<=today()}
function dueList(){return all().filter(due).sort((a,b)=>dueDay(a).localeCompare(dueDay(b)))}
function needsWork(p){return fresh(p)||(state.revisionId===p.id&&due(p))}
function scheduleChange(p,status,extra){
  const r={...extra}
  if(status!==p.status&&!Object.hasOwn(r,'due')){
    r.interval=status==='Solved'?7:0
    r.due=status==='Unsolved'?'':status==='Review'?today():shift(today(),7)
    if(status==='Solved'&&p.date)r.reviews=[...new Set([...(p.reviews||[]),today()])]
  }
  return r
}
function next(){
  const seen=new Set([...state.past,...state.ids])
  const available=all().filter(fresh).sort((a,b)=>Number(seen.has(a.id))-Number(seen.has(b.id)))
  const waiting=dueList()
  const review=waiting.find(p=>p.id!==state.revisionId)||waiting[0]
  if(!available.length){go(3);return}
  const n=review?3:available.length===6?3:4
  const ids=available.slice(0,n).map(p=>p.id)
  if(review)ids.push(review.id)
  if(ids.every(id=>state.ids.includes(id))&&session().some(needsWork)){
    msg('Finish the remaining problems first.');return
  }
  state.ids=ids
  state.revisionId=review?.id??-1
  state.past=[...seen];state.round++;state.day=today()
  filter='All';save()
}
function activity(){
  const hits=new Map()
  for(const p of all()){
    for(const day of new Set([p.date,...(p.reviews||[])])){
      if(validDay(day)&&day<=today())hits.set(day,(hits.get(day)||0)+1)
    }
  }
  let current=0,longest=0,run=0,last=''
  for(const day of [...hits.keys()].sort()){
    run=last&&shift(last,1)===day?run+1:1
    longest=Math.max(longest,run);last=day
  }
  if(last===today()||last===shift(today(),-1))current=run
  return {hits,current,longest}
}
function heatmap(hits){
  const end=today(),weekDay=(new Date(end+'T12:00:00').getDay()+6)%7
  const start=shift(end,-(12*7+weekDay))
  let cells='',months='',prev=-1
  for(let i=0;i<91;i++){
    const day=shift(start,i),d=new Date(day+'T12:00:00'),n=hits.get(day)||0
    if(i%7===0&&prev!==d.getMonth()){
      months+='<span style="grid-column:'+(i/7+1)+'">'+d.toLocaleString('en',{month:'short'})+'</span>'
      prev=d.getMonth()
    }
    const label=day+' · '+n+' problem'+(n===1?'':'s')
    cells+=day>end?'<span></span>':'<button class="cell c'+Math.min(4,n)+(day===end?' now':'')+'" aria-label="'+label+'" title="'+label+'" onclick="showDay(this)"></button>'
  }
  return `<div class=months>${months}</div><div class=heat>${cells}</div>
  <div class="line heatKey"><small id=dayInfo aria-live=polite>Last 13 weeks</small><div class=meta>Less ${[0,1,2,3,4].map(i=>'<i class="cell c'+i+'"></i>').join('')} More</div></div>`
}
function showDay(el){$('#dayInfo').textContent=el.title}
function streakPanel(){
  const {hits,current,longest}=activity()
  return `<section class="card pad streak"><div class=line><h2>Activity</h2><button class=on onclick="go(3)">View stats</button></div>
    <div class=metrics><div><b>${current}d</b><small>Current streak</small></div><div><b>${longest}d</b><small>Best streak</small></div></div>
    ${heatmap(hits)}</section>`
}
function duration(seconds){
  const h=Math.floor(seconds/3600),m=Math.floor(seconds/60)%60,s=seconds%60
  return [h,m,s].map(n=>String(n).padStart(2,'0')).join(':')
}
function timeOf(a){return a.reduce((n,p)=>n+(p.seconds||0),0)}
function openTopic(j){
  go(1)
  const group=$('[data-topic="'+j+'"]')
  if(group){group.open=true;group.scrollIntoView({block:'start'})}
}
function analytics(){
  const a=all(),waiting=dueList()
  const later=a.filter(p=>dueDay(p)>today()).sort((a,b)=>dueDay(a).localeCompare(dueDay(b)))
  const stats=topics.map((t,j)=>{
    const group=a.filter(p=>p.topic===t),n=count(group),pct=Math.round(n*100/group.length)
    return `<tr><td><button onclick="openTopic(${j})">${t}</button></td><td>${n}/${group.length} · ${pct}%<div class=track><div style="width:${pct}%"></div></div></td><td>${group.filter(due).length}</td><td>${duration(timeOf(group))}</td></tr>`
  }).join('')
  return `<div class="line heading"><h1>Progress</h1><span class=meta>${duration(timeOf(a))} timed practice</span></div>
    <div class="grid insights"><section class=card><div class="pad line"><h2>Revision queue</h2><span class=tag>${waiting.length} due</span></div>
    ${waiting.length?waiting.map(row).join(''):'<p class=empty>No reviews due today.</p>'}
    ${later.length?'<details><summary>Upcoming reviews ('+later.length+')</summary>'+later.map(row).join('')+'</details>':''}
    <p class="pad muted">Rate a problem after an attempt to set its next review. Solved problems without a rating default to seven days.</p></section>
    <div>${streakPanel()}<p class="muted explainer">A solve or a rated review counts toward your streak. Each problem counts once per day.</p></div></div>
    <section class="card pad topicStats"><div class=line><h2>Topic breakdown</h2><small>${count(a)} of ${a.length} solved</small></div>
    <div class=tableWrap><table><thead><tr><th>Topic</th><th>Solved</th><th>Due</th><th>Time</th></tr></thead><tbody>${stats}</tbody></table></div></section>`
}
function revisionStrip(){
  const n=dueList().length
  return n?`<div class="line reminder"><b>${n} review${n===1?'':'s'} due</b><button class=on onclick="go(3)">Open queue</button></div>`:''
}
function problemMeta(p){
  const date=dueDay(p)
  return (date?'<span class="'+(due(p)?'tag':'')+'">'+(due(p)?'Review due':'Review '+date)+'</span>':'')+
    (p.seconds?'<span>'+duration(p.seconds)+'</span>':'')+(p.code?'<span class=tag>Java saved</span>':'')
}

let clock=null
function clockValue(){
  return Math.floor((clock.ms+(clock.start===null?0:Date.now()-clock.start))/1000)
}
function tick(){
  if(clock&&$('#watch'))$('#watch').textContent=duration(Math.max(0,clockValue()))
}
function toggleClock(){
  if(clock.start===null)clock.start=Date.now()
  else{clock.ms+=Date.now()-clock.start;clock.start=null}
  $('#clockButton').textContent=clock.start===null?'Resume':'Pause'
  tick()
}
function resetClock(){
  clock.ms=0;clock.start=null;clock.reset=true;$('#clockButton').textContent='Start timer';tick()
}
function stopClock(){
  const c=clock
  if(!c)return
  clearInterval(c.timer);clock=null
}
function ratingPreview(form){
  const n=+form.elements.rating.value
  $('#duePreview').textContent=n?'Next review · '+shift(today(),n):'Choose a rating after your attempt.'
  if(n){
    form.elements.status.value=n===1?'Review':'Solved'
    updateDate(form)
  }
}
function editorTools(p){
  return `<div class="line timing"><output id=watch>${duration(p.seconds||0)}</output><div><button type=button id=clockButton onclick="toggleClock()">${p.seconds?'Resume':'Start timer'}</button><button type=button onclick="resetClock()">Reset</button></div></div>
   <small>Time runs across tabs until paused. Save changes to keep it.</small>
   <label>How did this attempt go?<select name=rating onchange="ratingPreview(this.form)">
   <option value="">Keep current schedule</option><option value=1>Couldn’t solve alone · 1 day</option><option value=3>Used a hint · 3 days</option><option value=7>Solved with difficulty · 7 days</option><option value=14>Solved confidently · 14 days</option>
   </select></label><small id=duePreview>${dueDay(p)?'Review date · '+dueDay(p):'Unrated solves return in 7 days.'}</small>`
}
function codePanel(p){
  return `<details class=solution ${p.code?'open':''}><summary>Java solution${p.code?' · saved':''}</summary>
   <textarea name=code aria-label="Java solution" spellcheck=false autocapitalize=off autocomplete=off rows=10 placeholder="class Solution {&#10;    // Paste or write Java here&#10;}">${esc(p.code||'')}</textarea>
   <div class=line><small>Saved as text · 6 KiB per problem</small><button type=button onclick="copyJava(this.form)">Copy code</button></div></details>`
}
async function copyJava(form){
  try{await navigator.clipboard.writeText(form.elements.code.value);form.querySelector('.solution button').textContent='Copied'}
  catch{form.elements.code.select()}
}
function bindEditor(form,p,i){
  stopClock()
  clock={start:null,ms:(p.seconds||0)*1000,reset:false,timer:setInterval(tick,500)}
  const turn=epoch
  form.addEventListener('invalid',e=>{const d=e.target.closest('details');if(d)d.open=true},true)
  form.onsubmit=e=>{
    e.preventDefault()
    if(epoch!==turn||!clock)return
    const data=Object.fromEntries(new FormData(form)),latest=item(i)
    const rating=Number(data.rating);delete data.rating
    if(new TextEncoder().encode(data.code).length>6144){alert('Please shorten the Java solution to 6 KiB or less.');return}
    if(!rating&&data.status===p.status&&data.date===p.date){
      data.status=latest.status;data.date=latest.date
    }
    for(const k of ['link','concept','hint','notes','code']){
      if(data[k]===(p[k]||''))delete data[k]
    }
    if(data.status==='Unsolved'){data.date='';data.due='';data.interval=0}
    else{
      if(data.status==='Solved'&&!data.date)data.date=today()
      if(rating){
        data.due=shift(today(),rating);data.interval=rating
        data.reviews=[...new Set([...(latest.reviews||[]),today()])]
      }else if(data.status==='Solved'&&(latest.status!=='Solved'||data.date!==latest.date)){
        data.due=shift(latest.status==='Review'?today():data.date,7);data.interval=7
        if(latest.date&&latest.status==='Review')data.reviews=[...new Set([...(latest.reviews||[]),today()])]
      }
    }
    const elapsed=Math.max(0,clockValue())
    if(clock.reset||elapsed!==(p.seconds||0))data.seconds=clock.reset?elapsed:(latest.seconds||0)+Math.max(0,elapsed-(p.seconds||0))
    if(new TextEncoder().encode(JSON.stringify({...state.records,[i]:{...state.records[i],...data}})).length>950000){
      alert('Progress is near the account size limit. Export a backup and shorten long notes or code.');return
    }
    stopClock();dlg.close();change(i,data.status,data);msg(cloudUser?'Changes applied':'Changes saved')
  }
}
function themeToggle(){
  const dark=document.documentElement.dataset.theme!=='dark'
  document.documentElement.dataset.theme=dark?'dark':'light'
  try{localStorage.setItem('stride-theme',dark?'dark':'light')}catch{}
  themeLabel()
}
function themeLabel(){
  const b=$('#theme'),dark=document.documentElement.dataset.theme==='dark'
  b.setAttribute('aria-label',b.title=dark?'Use light mode':'Use dark mode')
  b.innerHTML=dark?'☀':'☾'
  $('meta[name="theme-color"]').content=dark?'#131423':'#f8f9fc'
}
let installEvent=null,cacheReady=false
function installControls(){
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return ''
  return `<details class=install><summary>Install Stride</summary>
  ${installEvent?'<button class=primary onclick="installStride()">Install app</button>':''}
  <p>In Chrome or Edge, open the browser menu and choose Install Stride or Add to Home screen. On iPhone or iPad, open Safari, tap Share and choose Add to Home Screen.</p>
  <p id=offlineStatus>${cacheReady?'Practice files cached for offline use.':'Offline files not confirmed yet. Open the live app online to cache them.'}</p><p>The practice interface works offline after caching. Sign-in, cloud sync and external problems need internet access. Browser progress is separate from cloud progress.</p></details>`
}
async function installStride(){
  if(!installEvent)return
  await installEvent.prompt();installEvent=null
}
function setupFeatures(){
  themeLabel()
  dlg.addEventListener('close',()=>{if(!dlg.open)stopClock()})
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;$('#install').hidden=false})
  window.addEventListener('appinstalled',()=>{installEvent=null;$('#install').hidden=true})
  if('serviceWorker' in navigator&&location.protocol==='https:'){
    const version=new URL(document.querySelector('script[src*="features.js"]').src).searchParams.get('v')
    const sw=new URL('sw.js',document.querySelector('link[rel="manifest"]').href)
    navigator.serviceWorker.register(sw).then(()=>navigator.serviceWorker.ready).then(async reg=>{
      if(reg.active?.scriptURL!==sw.href)return
      const assets=await caches.keys()
      const latest=assets.find(name=>name.startsWith('stride-java-dsa-')&&name.endsWith(version))
      if(!latest)return
      const files=await (await caches.open(latest)).keys()
      cacheReady=files.length>=12
      if(cacheReady&&$('#offlineStatus'))$('#offlineStatus').textContent='Practice files cached for offline use.'
    }).catch(()=>console.warn('Offline cache unavailable'))
  }
  let day=today()
  setInterval(()=>{
    if(today()===day||dlg.open)return
    day=today()
    if((!cloudUser||cloudReady)&&!session().some(needsWork)&&all().some(fresh))next()
    else render()
  },30000)
}


// Match the original exercise slug, even if a learner changes the practice URL.
// Values are [YouTube ID@optional chapter in seconds, optional related topic].
const striverLessons = {
  'count-the-digits-that-divide-a-number': ['1xNbjMdbjug', 'Digit extraction and counting'],
  'reverse-integer': ['1xNbjMdbjug@930'],
  'palindrome-number': ['1xNbjMdbjug@1230'],
  'find-greatest-common-divisor-of-array': ['1xNbjMdbjug@2684', 'GCD of two numbers'],
  'missing-number': ['bYWLJb3vCWY'],
  'merge-sorted-array': ['n7uwj04E0I4', 'Merging sorted arrays in place'],
  'second-largest-digit-in-a-string': ['37E9ckMDdTk@810', 'Second-largest distinct value'],
  'remove-duplicates-from-sorted-array': ['37E9ckMDdTk@1887'],
  'move-zeroes': ['wvcQg43_V8U@1633'],
  'best-time-to-buy-and-sell-stock': ['excAOvwF_Wk'],
  'contains-duplicate': ['KEs5UyBJ39g', 'Hashing and frequency counts'],
  'two-sum': ['UXDSeD9mN-k'],
  'majority-element': ['nP_ns3uSh80'],
  'first-unique-character-in-a-string': ['KEs5UyBJ39g', 'Character frequency counting'],
  'binary-search': ['MHf6awe89xw'],
  'search-insert-position': ['6zhGS79oQ4k'],
  'first-bad-version': ['6zhGS79oQ4k', 'Lower bound by binary search'],
  'sqrtx': ['Bsv3FPUX_BA'],
  'reverse-string': ['twuC1F6gLI8', 'Reversing an array'],
  'valid-palindrome': ['twuC1F6gLI8', 'Palindrome checking'],
  'valid-anagram': ['KEs5UyBJ39g', 'Character frequency counting'],
  'fibonacci-number': ['kvRjNm4rVBE'],
  'power-of-two': ['nttpF8kwgd4'],
  'subsets': ['LqKaUv1G3_I'],
  'permutations': ['YK78FU5Ffjw'],
  'middle-of-the-linked-list': ['7LjQ57RqgEc'],
  'reverse-linked-list': ['D2vI2DNJGd8'],
  'linked-list-cycle': ['wiOo4DC5GGA'],
  'remove-nth-node-from-end-of-list': ['3kMKYQ2wNIU'],
  'single-number': ['bYWLJb3vCWY@1369'],
  'number-of-1-bits': ['nttpF8kwgd4'],
  'counting-bits': ['nttpF8kwgd4', 'Counting set bits'],
  'single-number-iii': ['UA5JnV1J2sI'],
  'assign-cookies': ['DIX2p7vb9co'],
  'lemonade-change': ['n_tmibEhO6Q'],
  'jump-game': ['tZAa_jJ3SwQ'],
  'non-overlapping-intervals': ['HDHQ8lAWakY'],
  'maximum-average-subarray-i': ['9kdHxplyl5I', 'Fixed-size sliding windows'],
  'longest-substring-without-repeating-characters': ['-zSxTJkcdAo'],
  'container-with-most-water': ['9kdHxplyl5I', 'Two-pointer technique'],
  'max-consecutive-ones-iii': ['3E4JBHSLpYk'],
  'valid-parentheses': ['xwjS0iZhw4I'],
  'implement-queue-using-stacks': ['tqQ5fTamIN4'],
  'min-stack': ['NdDIaH91P0g'],
  'daily-temperatures': ['e7XQLtOQM3I', 'Next greater element'],
  'binary-tree-inorder-traversal': ['Z_NEgBgbRVI'],
  'maximum-depth-of-binary-tree': ['eD3tmO66aBA'],
  'binary-tree-level-order-traversal': ['EoAsWbO7sqg'],
  'lowest-common-ancestor-of-a-binary-tree': ['_-QHfMDde90'],
  'search-in-a-binary-search-tree': ['KcNt6v_56cc'],
  'insert-into-a-binary-search-tree': ['FiFiNvM29ps'],
  'validate-binary-search-tree': ['f-sj7I5oXEI'],
  'kth-smallest-element-in-a-bst': ['9TJYWh0adfk'],
  'flood-fill': ['C-2_uSRli8o'],
  'number-of-islands': ['muncqlKJrH0', 'Island traversal · use four directions on LeetCode'],
  'rotting-oranges': ['yf3oUhkvqA0'],
  'course-schedule': ['WAOfKpxYHR8'],
  'climbing-stairs': ['mLfjzJsN8us'],
  'house-robber': ['GrMBfJNk_NY'],
  'coin-change': ['myPeWb3Y68A'],
  'longest-common-subsequence': ['NPZn9jBrX8U'],
  'implement-trie-prefix-tree': ['dBGUmUQhjaM'],
  'design-add-and-search-words-data-structure': ['dBGUmUQhjaM', 'Trie insertion and search'],
  'replace-words': ['dBGUmUQhjaM', 'Trie prefix search'],
  'word-search-ii': ['dBGUmUQhjaM', 'Trie prefix search'],
  'add-digits': ['1xNbjMdbjug', 'Extracting digits'],
  'count-primes': ['g5Fuxn_AvSk'],
  'powx-n': ['l0YC3876qxg'],
  'subtract-the-product-and-sum-of-digits-of-an-integer': ['1xNbjMdbjug', 'Extracting digits'],
  'sort-colors': ['tp8JIuCXBaU'],
  'running-sum-of-1d-array': ['xvNwoz-ufXA', 'Prefix sums'],
  'rotate-array': ['wvcQg43_V8U@485', 'Rotation by K places · left rotation example'],
  'intersection-of-two-arrays': ['wvcQg43_V8U', 'Intersection of sorted arrays'],
  'group-anagrams': ['KEs5UyBJ39g', 'Character frequency counting'],
  'find-first-and-last-position-of-element-in-sorted-array': ['hjR1IYVx9lY'],
  'search-in-rotated-sorted-array': ['r3pMQ8-Ad5s'],
  'isomorphic-strings': ['KEs5UyBJ39g', 'Hashing characters'],
  'combinations': ['eQCS_v3bw0Q', 'Pick or skip recursion'],
  'combination-sum': ['OyZFFqQtu98'],
  'merge-two-sorted-lists': ['jXu-H7XuClE'],
  'add-two-numbers': ['LBVsXSMOIk4'],
  'hamming-distance': ['OOdrmcfZXd8'],
  'sum-of-two-integers': ['qQd-ViW7bfk', 'Bitwise operations'],
  'valid-palindrome-ii': ['twuC1F6gLI8', 'Palindrome checking'],
  'minimum-size-subarray-sum': ['9kdHxplyl5I', 'Variable-size sliding windows'],
  'next-greater-element-i': ['Du881K7Jtk8'],
  'evaluate-reverse-polish-notation': ['tqQ5fTamIN4', 'Stack operations'],
  'symmetric-tree': ['nKggNAiEpBE'],
  'binary-tree-right-side-view': ['KV4mRzTjlAk'],
  'range-sum-of-bst': ['KcNt6v_56cc', 'Searching a BST'],
  'delete-node-in-a-bst': ['kouxiP_H5WE'],
  'find-if-path-exists-in-graph': ['Qzf1a--rhp8', 'Graph traversal with DFS'],
  'is-graph-bipartite': ['-vu34sct1g8'],
  'min-cost-climbing-stairs': ['mLfjzJsN8us', 'Staircase DP transitions'],
  'longest-increasing-subsequence': ['ekcwMsSIzVc'],
  'map-sum-pairs': ['K5pcpkEMCN0', 'Storing counts along a trie path'],
  'search-suggestions-system': ['dBGUmUQhjaM', 'Trie prefix search'],
  'happy-number': ['1xNbjMdbjug', 'Extracting digits'],
  'factorial-trailing-zeroes': ['LT7XhVdeRyg', 'Prime factorization']
}
function lessonFor(p){
  const slug=bank[p.id].link.split('/problems/')[1].split('/')[0]
  const search='https://www.youtube.com/@takeUforward/search?query='+encodeURIComponent(slug.replaceAll('-',' '))
  const lesson=striverLessons[slug]
  if(!lesson)return {href:search,label:'Search Striver',search}
  const [key,topic]=lesson
  const [id,seconds]=key.split('@')
  return {href:'https://www.youtube.com/watch?v='+id+(seconds?'&t='+seconds+'s':''),label:topic?'Striver concept':'Watch Striver',topic,search}
}
function problemLinks(p){
  const {href,label,topic,search}=lessonFor(p)
  const youtube='<svg aria-hidden="true" width="21" height="16" viewBox="0 0 24 18"><rect x="0" y="1" width="24" height="16" rx="5" fill="#ed202e"/><path d="M10 5.3 16 9l-6 3.7z" fill="white"/></svg>'
  const desc=topic||p.title
  const note=topic?'<small class="lessonNote">Related lesson · '+esc(topic)+' <a href="'+esc(search)+'" target="_blank" rel="noopener noreferrer">Search this problem</a></small>':
    href===search?'<small class="lessonNote">Searches Striver’s YouTube channel for this problem.</small>':''
  return `<div class="problemLinks">
    <a class="primary" target="_blank" rel="noopener noreferrer" href="${esc(p.link)}">Open problem ${icon(4)}</a>
    <a class="videoLink" target="_blank" rel="noopener noreferrer" href="${esc(href)}" title="${esc(label+' · '+desc)}" aria-label="${esc(label+' on YouTube · '+desc)}">${youtube}${label}</a>
  </div>${note}`
}
