// One studio session serves all storefront, editor and game routes.
const $=id=>document.getElementById(id), app=$('app'), root=$('lantern')
const art=['village','bay','paris','singapore','a0-0','a0-1']
const host={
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
    document.title=({flight:'A game made for you',library:'Preview games',choose:'Choose a memory'}[mode]||'Create your gift')+' · PlayYourStory'
  },
  editing(step){
    if(step>=1&&step<=3)queueMicrotask(supportWriting)
    const hash=step?'#create/'+step:'#create'
    if(location.hash!==hash)history.replaceState(null,'',hash)
  },
  reset(){
    if(!confirm('Clear the saved draft on this browser? Gifts you already sent will still open.'))return
    studio.reset()
    this.go('create')
  },
  // Match a photo to wardrobe choices. The photo leaves the browser once.
  async look(photo){
    const busy={error:'Photo matching is unavailable right now. You can still set each look by hand.'}
    try{
      const response=await fetch('/api/look',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',
        headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout?.(30000),
        body:JSON.stringify({consent:true,photo:photo.slice(photo.indexOf(',')+1)})})
      const data=await response.json().catch(()=>({}))
      if(response.ok&&Array.isArray(data.people)&&data.people.length)return data
      if(data.reason==='nobody')return {error:'We couldn’t see a face in that photo. Try one that’s closer and well lit.'}
      if(data.reason==='visitor')return {error:'That’s a lot of photos. Try again in ten minutes, or set the look by hand.'}
      return busy
    }catch{return busy}
  },
  pricing:GiftCheckout.pricing,
  share:reviewGift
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
 const sampler=$('sampler')
 if(sampler)observer.observe(sampler)
 const pairsBox=document.querySelector('.lookalike-pairs')
 if(pairsBox)observer.observe(pairsBox)
 const stop=stopWinter
 stopWinter=()=>{observer.disconnect();stop()}
}
// The sample characters match the people in the sample photos.
const casts=[
  {suit:0,tone:1,crew:[2,4,0,0,3, 7,3, 2,11,1,0,2, 0, 0,3]},
  {suit:3,tone:3,crew:[2,5,1,0,5, 4,0, 2,6,1,1,0, 0, 0,0]},
  {suit:7,tone:5,crew:[2,2,0,0,4, 6,0, 2,10,2,0,3, 0, 0,2]},
  {suit:2,tone:5,crew:[2,9,3,0,4, 7,6, 2,3,1,0,5, 0, 1,4]},
  {suit:7,tone:0,crew:[2,1,2,0,2, 6,1, 2,3,1,0,1, 0, 0,2]}
]
const demoGift=()=>({...studio.sample(),suit:5,tone:5,crew:[1,8,1,0,2, 7,1, 2,10,0,0,3, 0, 0,2]})
function example(n) {
  const [,title,world,pet,ids,stories,note]=albums[n]
  return {from:'Leo',to:'Mia',place:[1,2,3,0][world],pet,...casts[n],
    item:[6,1,3,0,1][n],joke:'',note,stops:ids.map((id,i)=>({place:'',body:stories[i],id,fixed:true,feel:-1}))}
}
// One path from the writer's words to the player's screen. Only the chosen
// game draws a preview. A sample never imports its characters or memories.
let sampleView=null, returnSample=null
function showcase(){
  const tabs=$('occasions'),box=$('sampler')
  const season=document.documentElement.dataset.season
  sampleView??={album:({christmas:4,valentine:2})[season]??0,page:0}
  tabs.setAttribute('role','group')
  tabs.setAttribute('aria-label','Sample gifts')
  tabs.innerHTML=albums.map(a=>'<button type="button">'+a[0]+'</button>').join('')
  function go(hash){
    // Retain an unfinished trial locally while making this one detour.
    returnSample={hash,words:$('try-memory').value}
    studio.wake();host.go(hash)
  }
  function drawPage(page,refresh){
    sampleView.page=page
    const n=sampleView.album,gift=example(n),m=gift.stops[page],game=m&&studio.games[m.id]
    const sheet=$('sample-sheet'),screen=$('sample-view')
    for(const [i,b] of [...$('sample-pages').children].entries())b.setAttribute('aria-pressed',String(i===page))
    sheet.innerHTML='<small></small><blockquote></blockquote>'
    sheet.querySelector('small').textContent=m?'Memory '+(page+1)+' of 3':'The letter · For Mia'
    sheet.querySelector('blockquote').textContent=m?'“'+m.body+'”':gift.note
    screen.replaceChildren()
    if(game){
      const play=document.createElement('button')
      play.type='button';play.className='sample-screen'
      play.innerHTML=studio.cover(game)+'<span><i class="tri" aria-hidden="true"></i><b></b></span>'
      play.querySelector('b').textContent='Play '+game.title
      play.onclick=()=>go('game/'+m.id)
      const goal=document.createElement('p')
      goal.textContent=game.goal
      screen.append(play,goal)
    }else{
      const place=studio.places[gift.place]
      screen.innerHTML='<div class="miniWorld"><img alt=""><canvas width="310" height="95" aria-hidden="true"></canvas><span></span></div>'
      const img=screen.querySelector('img')
      img.src='pixel/'+art[gift.place]+'.webp';img.alt=place
      screen.querySelector('span').textContent=place
      studio.cameo(screen.querySelector('canvas'),gift)
      const sign=document.createElement('strong');sign.textContent='Love, Leo'
      sheet.append(sign)
    }
    const photo=$('sample-photo')
    photo.hidden=true;photo.dataset.print=n+'-'+(page+1)
    photo.alt='Sample '+(m?'memory '+(page+1):'letter')+' from '+albums[n][1]
    if(samplePrints)showPrints()
    if(refresh)studio.previews(app)
  }
  function open(n,initial=false){
    sampleView.album=n
    const gift=example(n)
    for(const [j,el] of [...tabs.children].entries())el.setAttribute('aria-pressed',String(j===n))
    box.innerHTML='<div class="sampleCopy"><div class="sample-heading"><div><small>FOR MIA · FROM LEO</small><h3></h3></div><img hidden id="sample-photo" alt=""></div>'+
      '<div id="sample-pages" role="group" aria-label="Inside this gift"></div><div id="sample-sheet" aria-live="polite" aria-atomic="true"></div></div>'+
      '<div id="sample-view"></div><div class="buttons"><button class="btn" id="playSample">Play full gift</button><button class="link" id="startSample">Use this story</button></div>'
    box.querySelector('h3').textContent=albums[n][1]
    for(const [i,m] of [...gift.stops,null].entries()){
      const b=document.createElement('button')
      b.type='button'
      if(m){
        b.innerHTML='<canvas aria-hidden="true" width="38" height="38"></canvas>'+(i+1)
        studio.decorate(b.firstElementChild,m.id)
        b.setAttribute('aria-label','Memory '+(i+1)+' · '+studio.games[m.id].title)
      }else b.textContent='Letter'
      b.onclick=()=>drawPage(i,true)
      $('sample-pages').append(b)
    }
    $('playSample').onclick=()=>go('sample/'+n)
    $('startSample').onclick=()=>studio.adopt(gift)
    const make=box.querySelector('a[href="#create"]')
    if(make&&studio.resumeStep()>=0){
      make.href='#create/'+studio.resumeStep()
      make.textContent='Continue gift'
    }
    drawPage(initial?sampleView.page:0,!initial)
  }
  ;[...tabs.children].forEach((el,i)=>el.onclick=()=>open(i))
  open(sampleView.album,true)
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
// Four sample photos next to the characters dressed to match them.
// The people in the photos are fictional.
const pairs=[
  ['1-4','Two friends on a coast, one with glasses, one with braids',{suit:4,tone:0,pet:3,crew:[2,6,1,1,0, 3,3, 2,5,1,0,5, 0, 0,0]}],
  ['2-4','A couple laughing at a café table',{suit:7,tone:5,pet:3,crew:[2,2,0,0,4, 6,0, 2,10,2,0,3, 0, 0,2]}],
  ['3-4','A couple meeting on a station platform',{suit:7,tone:6,pet:3,crew:[2,3,1,0,5, 2,5, 2,9,3,0,4, 0, 4,1]}],
  ['0-4','Two people with a basketball after a game',{suit:0,tone:1,pet:3,crew:[2,4,0,0,3, 7,3, 2,11,1,0,2, 0, 0,3]}]
]
function lookalikes(){
  const box=document.querySelector('.lookalike-pairs')
  box.innerHTML=pairs.map(([key,alt])=>'<figure><img hidden data-print="'+key+'" alt="'+alt+'"><canvas width="610" height="360" role="img" aria-label="The matching pixel characters"></canvas></figure>').join('')
  ;[...box.querySelectorAll('canvas')].forEach((el,i)=>studio.duo(el,pairs[i][2]))
  const hero=document.querySelector('.hero-pair')
  if(document.documentElement.dataset.season==='christmas')hero.remove()
  else{
    studio.duo(hero,{...pairs[1][2],pet:0},true)
    studio.duo(document.querySelector('.end-pair'),{...pairs[0][2],pet:1},true)
  }
}
// This help stays on the device. It has no effect on saved wording or plans.
function writingGuide(input){
  const guide=document.createElement('details')
  guide.className='writing-guide'
  guide.innerHTML='<summary>What makes a good memory?</summary><div><p>Start with something you did. Add the detail that still makes you smile.</p><del>We had a barbecue.</del><blockquote>“I flipped the chicken twice. You slid the blue plate under it. The dog got there first.”</blockquote><p>Want the game to focus on the blue plate? Select those words in your memory, then choose <b>Focus the game</b>.</p><button type="button">Back to my memory</button></div>'
  guide.querySelector('button').onclick=()=>{guide.open=false;input.focus()}
  return guide
}
function supportWriting(){
  const page=root.querySelector('.enter:not(.departed) .edit-page')
  const area=page?.querySelector('#lf-body')
  if(!area||page.querySelector('.writing-guide'))return
  const loc=page.querySelector('#lf-loc')
  const label=loc?.closest('label')
  if(label?.firstChild?.nodeType===3)label.firstChild.textContent='Place on their card (optional)'
  const help=document.createElement('small')
  help.id='place-tip';help.textContent='For a place to appear in the game, include it in the memory too.'
  if(label){label.after(help);loc.setAttribute('aria-describedby',help.id)}
  const openers=page.querySelector('#lf-openers')
  if(openers)openers.after(writingGuide(area))
}
function reviewGift(panel,gift,preview){
  const heading=panel.closest('.itinerary-check')?.querySelector('.review-intro')
  if(heading){
    const row=document.createElement('div')
    row.className='try-delivery'
    row.innerHTML='<button type="button" class="green">Play as the recipient</button><button type="button" class="bare">Delivery options ↓</button>'
    row.firstElementChild.onclick=()=>{studio.wake();preview()}
    row.lastElementChild.onclick=()=>{
      panel.tabIndex=-1;panel.focus({preventScroll:true})
      panel.scrollIntoView({block:'start'})
    }
    heading.after(row)
  }
  return GiftCheckout.review(panel,gift,preview)
}
function landing(){
  app.replaceChildren($('landing').content.cloneNode(true))
  const step=studio.resumeStep()
  if(step>=0)for(const link of document.querySelectorAll('a.btn[href="#create"]')){
    link.href=step?'#create/'+step:'#create'
    link.lastChild.textContent=link.classList.contains('navbtn')?'Continue':'Continue gift'
  }
  memoryWindow()
  $('try-one').append(writingGuide($('try-memory')))
  $('worlds').innerHTML=art.map((file,i)=>'<button class="place" onclick="studio.choose('+i+')" aria-label="Choose '+studio.places[i]+'"><img src="pixel/'+file+'.webp" loading="lazy" alt=""><div class="line"><h3>'+studio.places[i]+'</h3></div></button>').join('')
  $('picks').innerHTML=[0,51,103].map(i=>{
    const g=studio.games[i]
    return '<article class="gamebox special"><button class="mini" onclick="tryGame('+i+')" aria-label="Play '+g.title+'">'+studio.cover(g)+'</button><div class="badgeName">'+studio.groups[g.group]+'</div><h3>'+g.title+'</h3><p>'+g.goal+'</p><div class="line"><button class="link" onclick="tryGame('+i+')">Play game</button><button onclick="studio.use('+i+')">Use in gift</button></div></article>'
  }).join('')
  GiftCheckout.pricing(app)
  lookalikes()
  winterScene();showcase();showPrints();studio.previews(app)
}
function resetStartLink(){
  const link=document.querySelector('header .navbtn')
  link.href='#create'
  link.textContent='Create a gift'
}
const sections=['how','faq','worldsSection','characters','examples']
function render(){
  const path=location.hash.slice(1)
  const onHome=!path||path==='home'||sections.includes(path)
  // Anchor changes must not interrupt writing or a pending design.
  if(onHome&&root.hidden&&$('try-one')){
    $('menu').classList.remove('open');$('toggle').setAttribute('aria-expanded','false')
    if(sections.includes(path))$(path).scrollIntoView()
    else window.scrollTo(0,0)
    return
  }
  resetStartLink()
  stopWinter();studio.clear();app.replaceChildren()
  document.body.classList.remove('in-studio','flying')
  document.title='PlayYourStory — Personalized game gifts'
  $('menu').classList.remove('open');$('toggle').setAttribute('aria-expanded','false')
  window.scrollTo(0,0)
  const resume=returnSample&&onHome?returnSample:null
  if(returnSample?.hash!==path)returnSample=null
  if(/^create(\/[0-5])?$/.test(path))studio.edit(+path.split('/')[1]||0)
  else if(path==='games')studio.browse()
  else if(path==='demo')previewAlbum('demo',demoGift())
  else if(/^sample\/[0-4]$/.test(path))previewAlbum(path.at(-1),example(+path.at(-1)))
  else if(/^game\/\d{1,3}$/.test(path)&&studio.games[+path.split('/')[1]]){
    const id=+path.split('/')[1]
    const stop=returnSample&&example(sampleView.album).stops[sampleView.page]
    studio.featured(id,stop?.id===id?stop.body:undefined)
  }
  else if(/^(gifts|return|cancel)(\/[a-f0-9]{32})?$/.test(path)){
    const panel=studio.gifts()
    document.title='My gifts · PlayYourStory'
    GiftCheckout.history(panel,...path.split('/'))
  }
  else if(['help','refunds','terms'].includes(path)){
    const [id,title]={help:['gift-help','Gift help'],refunds:['refund-policy','Refunds'],terms:['terms-of-service','Terms']}[path]
    document.title=title+' · PlayYourStory'
    app.replaceChildren($(id).content.cloneNode(true))
  }
  else if(path==='restore'){
    const panel=studio.gifts()
    document.title='Restore a gift link · PlayYourStory'
    GiftCheckout.restore(panel)
  }
  else if(path==='privacy'){
    app.innerHTML=`<section class="wrap gift-privacy"><h1>Your stories</h1>
      <h2>Matching a photo</h2><p>Match a photo is optional. A small copy of the photo you choose goes once to an outside service, which picks the closest hair, skin tone, glasses, facial hair, headwear and coat color for each character. We don’t save the photo, identify anyone or add it to the gift. The same processor terms apply as for game design below.</p>
      <h2>While you write</h2><p>Your browser resizes each photo and removes its file metadata. Your draft, including photos, stays in this browser while you edit. Anyone using this browser profile can see it. If storage is full, the draft may last only until you close this tab.</p>
      <h2>At checkout</h2><p>Your browser encrypts your story, photos and letter together before sending them to our server. Stripe processes the payment using an order number. We keep the names in your story, your memories and your letter out of the payment details.</p>
      <h2>Sharing and storage</h2><p>The complete gift link includes the key to open the encrypted copy. Older links carry the story itself. Anyone with your full link or offline game can see your photos and read your letter. Share it privately.</p>
      <p>Anyone who uses this browser profile can also open <a class="gift-access" href="#gifts">My gifts</a>. Save your links and offline games before clearing site data. A .txt backup contains the full private link. <a class="gift-access" href="#restore">Restoring a link</a> checks the order number with our server, then opens the gift on your device and saves its key and encrypted copy in this browser. If you lose every copy and browser key, we can’t recover your gift.</p>
      <p>Your browser also keeps an edit code for each gift you buy. We store only a fingerprint of it, so nobody with the gift link can change the gift. If you choose an opening time, our server holds the encrypted gift back until then. When you update a gift, the new encrypted copy replaces the old one.</p>
      <p>Clearing the draft leaves your order history and shared gifts in place.</p><button class="link" id="clear">Clear saved draft</button><p>Questions about your data? Email <a class="gift-access" href="mailto:support@playyourstory.org">support@playyourstory.org</a>.</p></section>`
    $('clear').onclick=()=>host.reset()
  }else{
    landing()
    if(resume){
      $('try-memory').value=resume.words
      const selected=$('sample-pages').querySelector('[aria-pressed=true]')
      selected.focus({preventScroll:true})
      $('examples').scrollIntoView()
    }else if(sections.includes(path))$(path).scrollIntoView()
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
