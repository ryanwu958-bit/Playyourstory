// Run from the project root after building the site. Use PLAYER to test a
// different unminified bundle. No browser, network or DOM dependency.
// This models input and focus at multiple scales, not browser layout.
const fs=require('node:fs')
const source=fs.readFileSync(process.env.PLAYER||'.wrangler/story/dist/pixel-flight.js','utf8')
const [[,trip],[,pet]]=JSON.parse(fs.readFileSync('example-stories.json','utf8'))
const story=(plan,body,extras={})=>({id:extras.id??plan.id,fixed:true,feel:-1,place:extras.place||plan.place,body,plan:{...plan,edition:2,...extras}})
const stop={
 photo:story(trip,'At the aquarium, our game was to get all five jellyfish in the frame before taking one photo.',{mode:'catalog',id:77,play:'snap',journey:null,scene:'aquarium',item:'camera',name:'Camera',title:'One picture',place:'The aquarium',intro:'All the jellyfish at once.',ending:'before taking one photo'}),
 basil:story(trip,'Sur le balcon on photographiait les trois pots de basilic avant le petit déjeuner. Tu attendais que la lumière change.',{mode:'catalog',id:62,play:'snap',journey:null,scene:'garden',item:'camera',name:'Photo',title:'Les trois pots',place:'Le balcon',intro:'Basilic et soleil.',ending:'la lumière change'}),
 chase:story(pet,'Our dog took my cookie. We chased him around the yellow chair twice, then we laughed.',{place:'The garden',title:'Round and round',ending:'then we laughed'}),
 train:story(trip,'We took the last train from Kyoto and went two stops too far. We got off together in Osaka.',{scene:'station',item:'ticket',name:'Ticket',place:'Osaka Station',title:'Two stations later',ending:'We got off together in Osaka.',journey:{...trip.journey,travel:'train',pursuer:null}}),
 sprint:story(trip,'我们拉着红行李箱追末班车。差点没赶上，但还是上了车。',{scene:'station',item:'suitcase',name:'红行李箱',place:'车站',title:'赶上了',ending:'但还是上了车。',journey:{...trip.journey,travel:'run',pursuer:null}})
}
const gift=ids=>({from:'Alex',to:'Nico',toName:'Nico',pet:0,suit:0,tone:0,place:0,item:0,joke:'',note:'These three days are the ones I remember.',crew:[0,1,2,0,0,4,0,1,0,0,0,2,0],stops:ids.map(id=>stop[id])})
// Read-only probes expose game state to assertions. All actions still run
// through the bundled DOM handlers and the requestAnimationFrame callback.
const instrumented=source
 .replace('if(payload){\n d=payload;', "window.__journey=()=>({cine,page,turn,t:showAt,n:route?.n,transit:inTransit,instant,marks:route?.marks,focus:document.activeElement?.id||document.activeElement?.tagName});\nif(payload){\n d=payload;")
 .replace('update=()=>{if(over&&freeze>.71)winScene(', 'window.__game=()=>({id:g.id,specialist:g.specialist,phase:handler.state?.phase,left:handler.state?.left,assist:handler.state?.assist,age:handler.state?.age,stars:handler.state?.stars?.(),score:handler.state?.score,aim:handler.world?.status?.(),time,over,paused,pressed,painted,freeze});update=()=>{if(over&&freeze>.71)winScene(')
const assert=require('node:assert/strict')
assert(instrumented.includes('window.__game='),'the bundled player no longer matches the game probe')
const noop=()=>{},gradient={addColorStop:noop}
function journey({width=390,touch=true,reduced=false,ids=['photo','train','chase'],dpr=1}={}){
 let tick,time=100,markup='',press,buttons=[],nodes={},heading=null,focus=null
 const event={},winEvents={},storage=new Map()
 const win={scrollTo:noop,devicePixelRatio:dpr,addEventListener(k,f){winEvents[k]=f}}

 const drawing={createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:t=>({width:9*String(t).length})}
 const ctx=new Proxy(drawing,{get:(o,k)=>k in o?o[k]:noop})
 const el=(name='div',id='')=>({
  tagName:name.toUpperCase(),id,style:{},classList:{contains:()=>false,add:noop,remove:noop},setAttribute(k,v){this[k]=v},getContext:()=>ctx,
  getBoundingClientRect(){return {left:13.2,top:71.3,width,height:width*.6}},
  get clientWidth(){return width},get clientHeight(){return width*.6},width:600,height:360,
  textContent:'',hidden:false,addEventListener:noop,dataset:{},setPointerCapture:noop,focus(){focus=this},closest(selector){
   return selector.split(',').some(s=>s.trim().startsWith(name))?this:null
  },querySelector:()=>null,querySelectorAll:()=>[]})
 const root={...el('div','lantern'),addEventListener(k,f){if(k==='click')press=f},set innerHTML(html){
   markup=html.split('</style>').at(-1)
   buttons=[];nodes={};focus=null
   for(const [,tag,attrs,id] of markup.matchAll(/<(\w+)\b([^>]*id="lf-([-\w]+)"[^>]*)>/g)){
    const n=nodes[id]=el(tag,'lf-'+id)
    n.hidden=/\bhidden\b/.test(attrs)
    n.disabled=/\bdisabled\b/.test(attrs)
   }
   for(const [,attrs,label] of markup.matchAll(/<button ([^>]+)>(.*?)<\/button>/gs)){
    const id=attrs.match(/id="lf-([-\w]+)"/)?.[1]
    const n=id&&nodes[id]||el('button')
    n.dataset.run=attrs.match(/data-run="([^"]+)"/)?.[1];n.textContent=label.replace(/<[^>]*>/g,'')
    buttons.push(n)
   }
   heading=markup.includes('<h2')?el('h2','heading'):null
  },querySelector(s){
   if(s.includes('data-run'))return markup.includes(s.slice(1,-1))
   if(s.includes('.flight h2'))return heading
   return null
  }}
 const doc={getElementById:id=>id==='lantern'?root:nodes[id.slice(3)],addEventListener:(k,f)=>event[k]=f,hidden:false,
  get activeElement(){return focus||this.body},body:el('body','body')}
 doc.createElement=name=>{
  const surface=el(name)
  if(name==='canvas'){
   const buffer=Object.create(ctx)
   buffer.canvas=surface;surface.getContext=()=>buffer
   buffer.createImageData=buffer.getImageData=(...args)=>{const w=args.at(-2),h=args.at(-1);return {width:w,height:h,data:new Uint8ClampedArray(w*h*4)}}
  }
  return surface
 }
 const fakeStorage={getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value)}
 const player=new Function('document','window','requestAnimationFrame','matchMedia','localStorage','navigator','Image','fetch',instrumented+'\nreturn lantern')(doc,win,f=>tick=f,q=>({matches:q.includes('pointer')?!touch:reduced}),fakeStorage,{},undefined,undefined)
 player(gift(ids),null,{})
 const state=()=>{
  assert.equal(typeof win.__journey,'function','the bundled player no longer matches the route probe')
  const j=win.__journey()
  return {...j,...(j.cine==='playing'&&!j.transit?win.__game():{})}
 }
 const draw=(n=1,ms=50)=>{
  for(let j=0;j<n;j++)tick(time+=ms)
  return state()
 }
 function native(el){
  if(el?.disabled||el?.hidden)return
  if(el.tagName==='SUMMARY'){
   nodes.rules.open=!nodes.rules.open;nodes.rules.ontoggle?.()
  }else press({target:{closest:()=>el},preventDefault:noop,stopPropagation:noop})
 }
 const button=name=>buttons.find(q=>q.textContent===name||q.id==='lf-'+name)
 function click(name){
  const target=name==='rules'?el('summary','summary'):button(name)
  if(!target)throw Error('Missing button '+name+' in '+list().join(', '))
  target.focus();native(target)
 }
 function key(name){
  const src=doc.activeElement
  let prevented=false
  event.keydown({key:name,target:src,preventDefault(){prevented=true},repeat:false})
  if(!prevented&&(name==='Enter'||name===' ')&&['BUTTON','SUMMARY'].includes(src.tagName))native(src)
  return prevented
 }
 function pointer(action,x,y,id=1,more){
  const world=nodes.world,b=world.getBoundingClientRect(),at=([x,y])=>({clientX:b.left+x*b.width/600,clientY:b.top+y*b.height/360})
  const e={pointerId:id,button:0,pointerType:touch?'touch':'mouse',type:'pointer'+action,target:world,preventDefault:noop,...at([x,y])}
  if(more)e.getCoalescedEvents=()=>more.map(at)
  world['onpointer'+action]?.(e)
 }
 const tap=(x,y)=>{pointer('down',x,y);pointer('up',x,y)}
 const active=()=>doc.activeElement.id
 const list=()=>buttons.map(q=>q.textContent)
 const start=()=>{draw();for(const q of ['Open my gift','Skip intro','Start playing','Start game']){click(q);draw(2)}}
 const events={blur:()=>winEvents.blur(),hide(){doc.hidden=true;event.visibilitychange()},show(){doc.hidden=false;event.visibilitychange()},pagehide:()=>winEvents.pagehide()}
 return {draw,click,key,pointer,tap,state,active,start,events,get nodes(){return nodes},get markup(){return markup},setWidth(w){width=w}}
}

// Start by keyboard so focus starts on the scene heading. The virtual key
// dispatcher models the native click on Enter or Space when not prevented.
const setup=(kind='photo',reduced=true,touch=false)=>{
 const t=journey({width:touch?336:788,dpr:2,touch,reduced,ids:[kind,'train','chase']})
 t.start()
 if(touch)t.tap(280,150);else t.key('Enter')
 assert.equal(t.draw(40).phase,'play')
 return t
}
function focusCase(key,resume){
 const t=setup(),b=t.state().aim.bounds
 t.tap(b.x,b.y);assert.ok(t.draw(6).aim.ready)
 if(resume==='rules'){
  t.click('rules');assert.ok(t.state().paused)
  t.click('rules');assert.ok(t.state().paused)
  t.key('Escape')
 }else{
  t.click('Pause');assert.ok(t.state().paused)
  if(resume==='keyboard')t.key(key);else t.click('Resume')
 }
 assert.equal(t.state().paused,false)
 t.key(key)
 assert.equal(t.state().paused,false,'the shot key focused Pause again')
 assert.equal(t.state().aim.shots,1,'the shot key never reached the camera')
 assert.equal(t.nodes.world.tabIndex,0)
 assert.equal(t.active(),'lf-world')
}
function interrupt(kind,reason){
 const t=setup(kind,false,true)
 t.pointer('down',165,186,12)
 t.pointer('move',270,192,12,[[175,188],[215,190]])
 const initial=t.draw(2)
 assert.equal(initial.pressed,12)
 t.pointer('cancel',225,135,99)
 assert.equal(t.state().paused,false,'another finger interrupted the owner')
 if(reason==='cancel')t.pointer('cancel',270,192,12)
 else t.nodes.world.onlostpointercapture({pointerId:12})
 const frozen=t.draw(20,1000)
 assert.ok(frozen.paused,'timer continued after '+reason)
 assert.equal(frozen.pressed,null)
 assert.equal(frozen.left,initial.left)
 assert.equal(frozen.score,initial.score)
 t.setWidth(688)
 t.events.hide();t.draw(2,11000);t.events.show();t.draw(3,400)
 assert.equal(t.state().age,initial.age)
 t.tap(280,199)
 assert.equal(t.draw(1,5800).age,initial.age)
 assert.ok(!t.state().paused)
 t.tap(275,156)
 t.nodes.world.onlostpointercapture({pointerId:1})
 assert.ok(!t.state().paused,'normal capture release paused the game')
 assert.ok(t.draw().age>initial.age)
}
function timingCase(){
 const t=journey({width:352,touch:true})
 t.start();t.tap(300,150)
 assert.equal(t.draw(12,150).phase,'play','countdown stretches on slow screens')
 const age=t.state().age
 assert.ok(t.draw(1,6000).age-age<=.061,'a stall skipped live play')
 for(let j=0;j<150&&!t.state().aim.ready;j++){
  const b=t.state().aim.bounds;t.tap(b.x,b.y);t.draw(1,150)
 }
 assert.ok(t.state().aim.ready)
 t.tap(522,321)
 assert.equal(t.draw(1,150).phase,'finale')
 t.events.pagehide();t.draw(60,900)
 assert.ok(t.state().paused)
 assert.equal(t.state().phase,'finale')
 t.tap(300,188);t.draw(1,4500)
 let n=0
 while(t.state().cine==='playing'&&n<135){n++;t.draw(1,150)}
 assert.ok(n>=44&&n<=57,'post-play wait in seconds '+n*.15)
 assert.equal(t.state().cine,'memory')
 assert.equal(t.state().marks[0].stars,3)
}
function garden(count,attempt){
 const text='On our balcony we watered '+(count===1?'one little basil pot':'two little basil pots')+' every morning.'
 stop.herbs=story(trip,text,{id:63,scene:'garden',name:'Basil',color:'green',mode:'catalog',place:'Balcony',title:'Water the basil',item:'flower',play:'tend',journey:null})
 const t=setup('herbs',true,true)
 for(let i=0;i<6200;i++){
  const q=t.state()
  assert.equal(q.specialist,'memoryGarden')
  if(q.assist===attempt){
   assert.equal(q.aim.count,count)
   if(q.phase==='tally'){
    assert.equal(q.stars,3,'perfect watering got '+q.score+' points on attempt '+(attempt+1))
    return
   }
   if(q.phase==='play')for(const p of q.aim.plants)if(p.moisture<.44)t.tap(p.x,261)
  }
  t.draw(1,55)
 }
 assert.fail('unreachable garden attempt')
}
function launch(useDemo){
 const t=journey({width:300,reduced:useDemo})
 t.draw()
 for(const label of ['Open my gift','Skip intro','Start playing']){t.click(label);t.draw(2)}
 assert.equal(t.draw(40).cine,'intro')
 const tip=t.markup.match(/id="lf-previewline">.*?<\/span>\s*([^<]*)/s)?.[1]
 const notes=t.markup.split('class="round-notes">')[1]?.split('<details')[0]
 assert.ok(tip&&notes&&!notes.includes(tip),'repeat of the demo instruction')
 const preview=t.nodes.world
 if(useDemo)preview.onclick()
 else t.click('Start game')
 assert.equal(t.draw().phase,'count')
 assert.equal(t.state().age,0)
 t.events.hide();t.draw(5,1500);t.events.show()
 assert.equal(t.state().age,0)
 assert.equal(t.state().paused,true)
 t.click('Resume')
 assert.equal(t.draw(36).phase,'play','needs a second start tap')
 preview.onclick()
 assert.equal(t.state().phase,'play','detached demo restarted play')
 t.click('Reset')
 assert.equal(t.draw(40).phase,'ready','Reset should let the player get ready')
}
const checks=[
 ['Start game begins its countdown',()=>launch(false)],
 ['demo tap begins its countdown',()=>launch(true)],
 ['one basil pot can earn three stars',()=>garden(1,0)],
 ['two pots can earn three even on a shorter retry',()=>garden(2,3)],
 ['Resume button + Enter',()=>focusCase('Enter','click')],
 ['Space resumes, Space shoots',()=>focusCase(' ','keyboard')],
 ['Escape after rules + Enter',()=>focusCase('Enter','rules')],
 ...['photo','basil','train','sprint','chase'].flatMap(id=>['cancel','capture'].map(reason=>[id+' '+reason,()=>interrupt(id,reason)])),
 ['countdown, live stall and ending',timingCase]
]
for(const [name,run] of checks)try{run();console.log('ok',name)}catch(e){console.log('FAIL',name,e.message.split('\n')[0]);process.exitCode=1}
