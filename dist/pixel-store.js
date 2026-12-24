// One studio session serves all storefront, editor and game routes.
const $=id=>document.getElementById(id), app=$('app'), root=$('lantern')
const art=['village','bay','paris','singapore','a0-0','a0-1']
const host={
  // Availability carries no story data. A POST only follows a separate
  // consent click in the online editor. Never include the rest of a stop.
  async matchAvailable(){
    try{
      const res=await fetch('/api/match',{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(4000)})
      return res.ok&&(await res.json()).enabled===true
    }catch{return false}
  },
  async suggest(memory,signal){
    const res=await fetch('/api/match',{method:'POST',headers:{'Content-Type':'application/json'},
      credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal,
      body:JSON.stringify({memory,consent:true})})
    if(!res.ok)throw Error('Match unavailable')
    return res.json()
  },
  go(hash){
    if(location.hash==='#'+hash) render()
    else location.hash=hash
  },
  appear(mode){
    resetStartLink()
    stopWinter()
    app.replaceChildren()
    root.hidden=false
    root.dataset.mode=mode
    document.body.classList.toggle('flying',mode==='flight')
    document.body.classList.toggle('in-studio',mode!=='flight')
    document.title=({flight:'The Lantern Flight',library:'Preview games',choose:'Choose a stop'}[mode]||'Create your gift')+' · PlayYourStory'
  },
  editing(step){
    const hash=step?'#create/'+step:'#create'
    if(location.hash!==hash)history.replaceState(null,'',hash)
  },
  reset(){
    if(!confirm('Clear the saved draft on this browser? Gifts you already sent will still open.'))return
    studio.reset()
    this.go('create')
  },
  pricing:GiftCheckout.pricing,
  share:GiftCheckout.review
}
const studio=lantern(null,host)
function demo(){studio.wake();host.go('demo')}
// These fictional photos belong only to the demo. Never attach them when
// someone selects "Use this story" or prepares a real gift.
let samplePrints
function prints(){
 if(!samplePrints)samplePrints=fetch('keepsakes.json',{signal:AbortSignal.timeout?.(12000)})
  .then(response=>response.json()).catch(()=>{samplePrints=null;return {}})
 return samplePrints
}
async function previewAlbum(key,gift){
 const at=location.hash
 root.hidden=false
 root.innerHTML='<p style="padding:2em;text-align:center" role="status">Gathering the photos…</p>'
 const images=await prints()
 if(location.hash!==at)return
 ;[...gift.stops,gift].forEach((item,i)=>item.demoPrint=images[key+'-'+(i+1)])
 studio.play(gift)
}
function showPrints(){
 const guide=document.querySelector('.guide')
 const apply=async()=>{
  const images=await prints()
  if(!guide?.isConnected)return
  for(const img of document.querySelectorAll('[data-print]')){
   const src=images[img.dataset.print]
   if(!src?.startsWith('data:image/webp;base64,'))continue
   img.src=src;img.hidden=false
  }
 }
 if(samplePrints||!('IntersectionObserver' in window))return apply()
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){observer.disconnect();apply()}
 },{rootMargin:'480px'})
 observer.observe(guide)
 const stop=stopWinter
 stopWinter=()=>{observer.disconnect();stop()}
}
function example(n) {
  const [,title,world,pet,ids,stories,note]=albums[n]
  return {from:'Leo',to:'Mia',place:[1,2,3,0][world],pet,suit:[0,2,1,3,0][n],tone:n,
    item:[6,1,3,0,1][n],joke:'',note,stops:ids.map((id,i)=>({place:'',body:stories[i],id,fixed:true,feel:-1}))}
}
function showcase(){
  const tabs=$('occasions')
  tabs.innerHTML=albums.map(a=>'<button>'+a[0]+'</button>').join('')
  function open(n){
    const gift=example(n), place=studio.places[gift.place]
    for(const [j,el] of [...tabs.children].entries())el.setAttribute('aria-pressed',j===n)
    $('sampler').innerHTML='<div class="miniWorld"><img alt="'+place+'" src="pixel/'+art[gift.place]+'.webp" loading="lazy"><canvas width=310 height=95 aria-hidden=true></canvas><span>'+place+'</span><img class="sample-print" hidden data-print="'+n+'-1" alt="A photo from '+albums[n][1]+'"></div><div class="sampleCopy"><small>FOR MIA &nbsp; · &nbsp; FROM LEO</small><h3>'+albums[n][1]+'</h3><p>“'+gift.stops[0].body+'”</p><div class="sampleRoute">'+gift.stops.map(({id})=>{
      const g=studio.games[id]
      return '<button onclick="tryGame('+id+')" title="Play '+g.title+'"><canvas aria-hidden="true" width="38" height="38" data-badge="'+id+'"></canvas>'+g.title+'</button>'
    }).join('')+'</div><div class="buttons"><button class="btn" id="playSample">Play gift</button><button class="link" id="startSample">Use this story</button></div></div>'
    studio.cameo($('sampler').querySelector('canvas'),gift)
    if(samplePrints)showPrints()
    for(let el of $('sampler').querySelectorAll('canvas[data-badge]'))studio.decorate(el,+el.dataset.badge)
    $('playSample').onclick=()=>{studio.wake();host.go('sample/'+n)}
    $('startSample').onclick=()=>studio.adopt(gift)
  }
  ;[...tabs.children].forEach((el,i)=>el.onclick=()=>open(i))
  open(0)
}
function tryGame(i){studio.wake();host.go('game/'+i)}
// Keep the trial in this view only. Never put the memory into a URL or storage.
function memoryWindow(){
  const form=$('try-one'),field=$('try-memory'),note=$('try-note'),hint=note.textContent
  studio.cameo(form.querySelector('canvas'))
  field.oninput=()=>{
    if(field.hasAttribute('aria-invalid')){field.removeAttribute('aria-invalid');note.textContent=hint}
  }
  form.onsubmit=e=>{
    e.preventDefault()
    const body=field.value.trim()
    if(!body){field.setAttribute('aria-invalid','true');note.textContent='Write a memory first.';field.focus();return}
    studio.wake()
    const played=studio.tryMemory(body,()=>{
      render()
      const next=$('try-one')
      if(!next)return
      $('try-memory').value=body
      next.querySelector('button').focus({preventScroll:true})
      next.scrollIntoView({block:'center',behavior:'instant'})
    })
    if(played===false){
      field.setAttribute('aria-invalid','true')
      note.textContent='Add one detail, like what you did together.'
      field.focus()
    }
  }
}
function landing(){
  app.replaceChildren($('landing').content.cloneNode(true))
  const step=studio.resumeStep()
  if(step>=0)for(const link of document.querySelectorAll('a.btn[href="#create"]')){
    link.href=step?'#create/'+step:'#create'
    link.lastChild.textContent=link.classList.contains('navbtn')?'Continue':'Continue gift'
  }
  memoryWindow()
  $('worlds').innerHTML=art.map((file,i)=>'<button class="place" onclick="studio.choose('+i+')" aria-label="Choose '+studio.places[i]+'"><img src="pixel/'+file+'.webp" loading="lazy" alt=""><div class="line"><h3>'+studio.places[i]+'</h3></div></button>').join('')
  $('picks').innerHTML=[0,51,103].map(i=>{
    const g=studio.games[i]
    return '<article class="gamebox special"><button class="mini" onclick="tryGame('+i+')" aria-label="Play '+g.title+'">'+studio.cover(g)+'</button><div class="badgeName">'+studio.groups[g.group]+'</div><h3>'+g.title+'</h3><p>'+g.goal+'</p><div class="line"><button class="link" onclick="tryGame('+i+')">Play game</button><button onclick="studio.use('+i+')">Use in gift</button></div></article>'
  }).join('')
  GiftCheckout.pricing(app)
  winterScene();showcase();showPrints();studio.previews(app)
}
function resetStartLink(){
  const link=document.querySelector('header .navbtn')
  link.href='#create'
  link.textContent='Create a gift'
}
function render(){
  resetStartLink()
  stopWinter();studio.clear();app.replaceChildren()
  document.body.classList.remove('in-studio','flying')
  document.title='PlayYourStory — Personalized game gifts'
  $('menu').classList.remove('open');$('toggle').setAttribute('aria-expanded','false')
  window.scrollTo(0,0)
  const path=location.hash.slice(1)
  if(/^create(\/[0-5])?$/.test(path))studio.edit(+path.split('/')[1]||0)
  else if(path==='games')studio.browse()
  else if(path==='demo')previewAlbum('demo',studio.sample())
  else if(/^sample\/[0-4]$/.test(path))previewAlbum(path.at(-1),example(+path.at(-1)))
  else if(/^game\/\d{1,3}$/.test(path)&&studio.games[+path.split('/')[1]])studio.featured(+path.split('/')[1])
  else if(/^(gifts|return|cancel)(\/[a-f0-9]{32})?$/.test(path)){
    const panel=studio.gifts()
    document.title='My gifts · PlayYourStory'
    GiftCheckout.history(panel,...path.split('/'))
  }
  else if(path==='help'){
    document.title='Gift help · PlayYourStory'
    app.replaceChildren($('gift-help').content.cloneNode(true))
  }
  else if(path==='restore'){
    const panel=studio.gifts()
    document.title='Restore a gift link · PlayYourStory'
    GiftCheckout.restore(panel)
  }
  else if(path==='privacy'){
    app.innerHTML=`<section class="wrap gift-privacy"><h1>Your stories</h1>
      <h2>While you write</h2><p>Your browser resizes each photo and removes its file metadata. This browser saves your draft locally. Regular matching runs on your device. Anyone using this browser profile can see it. If storage is full, the draft may last only until you close this tab.</p>
      <h2>Optional AI matching</h2><p>When you choose “Send this memory”, PlayYourStory sends the text in that memory box to OpenAI to suggest a game and a stop title. Leave out any details you want to keep private. We don’t send your uploaded photos, letter, other stops or separate name fields for AI matching. You decide whether to use the suggestion.</p>
      <p>We request no response storage. OpenAI may retain content in abuse monitoring logs for up to 30 days by default. <a class="gift-access" href="https://developers.openai.com/api/docs/guides/your-data/" rel="noreferrer">OpenAI data controls</a></p>
      <h2>At checkout</h2><p>Your browser encrypts your story, photos and letter together before sending them to our server. Stripe processes the payment using an order number. We keep the names in your story, your memories and your letter out of the payment details.</p>
      <h2>Sharing and storage</h2><p>The complete gift link includes the key to open the encrypted copy. Older links carry the story itself. Anyone with your full link or offline game can see your photos and read your letter. Share it privately.</p>
      <p>Anyone who uses this browser profile can also open <a class="gift-access" href="#gifts">My gifts</a>. Save your links and offline games before clearing site data. A .txt backup contains the full private link. <a class="gift-access" href="#restore">Restoring a link</a> checks the order number with our server, then opens the gift on your device and saves its key and encrypted copy in this browser. If you lose every copy and browser key, we can’t recover your gift.</p>
      <p>Clearing the draft leaves your order history and shared gifts in place.</p><button class="link" id="clear">Clear saved draft</button><p><a class="gift-access" href="#help">Payment and gift help</a></p></section>`
    $('clear').onclick=()=>host.reset()
  }else{
    landing()
    if(['how','faq','worldsSection'].includes(path))$(path).scrollIntoView()
  }
}
$('toggle').onclick=()=>$('toggle').setAttribute('aria-expanded',$('menu').classList.toggle('open'))
document.addEventListener('click',event=>{
  const a=event.target.closest('a[href^="#"]')
  if(a&&a.hash===location.hash&&!event.ctrlKey&&!event.metaKey){event.preventDefault();render()}
})
window.addEventListener('hashchange',render)
window.addEventListener('pageshow',event=>{if(event.persisted)render()})
render()
