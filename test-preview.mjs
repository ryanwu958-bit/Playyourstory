// Run with Node 24 after node build-stories.mjs. Optional first argument is
// the local repository. No browser, service, credentials or draft are used.
// The test mounts the bundled editor, submits the real try form, and drives
// the bundled player and gift encoder. The screen and service are local fakes.
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'

const root=resolve(process.argv[2]||'.')
const read=file=>readFileSync(resolve(root,file),'utf8')
const built=file=>read('.wrangler/story/dist/'+file)
const editor=built('pixel-store.js'),player=built('pixel-flight.js')
const links=new Function(built('flight-links.js')+'\nreturn FlightLinks')()
const [journey,guard,vigil]=JSON.parse(read('example-stories.json'))
const {samples:recorded}=await import(resolve(root,'tools/score-fixtures.mjs'))
const physics={centralBeat:0,mass:'regular',surface:'normal',response:'natural'}
const samples=recorded.map(([body,p])=>[body,{...p,score:{...p.score,physics},review:92,visualReview:true}])
const [words,plan]=samples[0],noop=()=>{},next=()=>new Promise(r=>setImmediate(r))
const key='lantern.flight.3'
const ready=()=>{let send;const wait=new Promise(resolve=>{send=resolve});return {send,wait}}
const marker='if(payload){\n d=payload;'
assert(player.includes(marker))
assert(!editor.includes('quietPlan')&&!editor.includes('Make a simple version'))
assert(editor.includes('function tryArt(')||editor.includes('function trialArt('))
const playerCode=player.replace(marker,()=>`intro=()=>{};edit=step=>record(step)
return {api:storefront(),storyGame,generated(m){return typeof designSessions!=='undefined'&&designSessions.get(m)?.generatedStage},get draft(){return draft},get route(){return route},get stop(){return d.stops[0]}}
`+marker)
const loadPlayer=new Function('document','requestAnimationFrame','localStorage','Image','FlightLinks','record',playerCode+'\nreturn lantern(null,{})')
const editorStart=editor.indexOf('function createDesigner('),editorEnd=editor.indexOf('// One studio session serves',editorStart)
const formStart=editor.indexOf('function memoryWindow('),formEnd=editor.indexOf('\n}',formStart)+2
assert(editorStart>=0&&editorEnd>editorStart&&formStart>editorEnd&&formEnd>formStart)
const functions=editor.slice(editorStart,editorEnd)+'\n'+editor.slice(formStart,formEnd)
const mount=new Function('FlightLinks','document','MutationObserver','fetch','setTimeout','clearTimeout','Image','localStorage','location','studio','$','render','native','mockStage',functions+`
if(!native){
 memoryAtlas=async()=>mockStage
 memoryPlanes=()=>({middle:true,near:true})
}
const host={scenes:createDesigner({requireReview:true})}
const mount=host.scenes.mount
let request
host.scenes.mount=options=>{
 const reset=mount(options),start=reset.request
 reset.request=()=>request=start()
 return reset
}
memoryWindow()
return ()=>request`)

// Run the browser's cut-out and JPEG fitting functions against a real
// in-memory canvas where available. The ordinary repository test has no
// dependencies, so it also works with a synthetic pixel buffer.
let native
if(!process.argv.includes('--mock'))try{native=createRequire(import.meta.url)('@napi-rs/canvas')}catch{}
let jpeg=read('test-recovery.cjs').match(/const photo='data:image\/jpeg;base64,([^']+)'/)[1]
let flat='/9j/flat'
let stripes='/9j/stripes'
let png='iVBORsynthetic',groups=''
if(native){
 const scene=native.createCanvas(240,144),bg=scene.getContext('2d')
 bg.fillStyle='#654882';bg.fillRect(0,0,240,144)
 flat=scene.toDataURL('image/jpeg',.8).split(',')[1]
 bg.fillStyle='#ffae43'
 for(let x=0;x<240;x+=30)bg.fillRect(x,0,15,144)
 stripes=scene.toDataURL('image/jpeg',.95).split(',')[1]
 bg.fillStyle='#654882';bg.fillRect(0,0,240,144)
 bg.fillStyle='#ffae43';bg.fillRect(0,92,240,52)
 for(let x=15;x<225;x+=30)bg.fillRect(x,20+x%13,15,74)
 jpeg=scene.toDataURL('image/jpeg',.8).split(',')[1]
 const small=native.createCanvas(96,96),ctx=small.getContext('2d')
 ctx.fillStyle='#924428';ctx.fillRect(20,20,56,56);ctx.fillStyle='#fbbb62';ctx.fillRect(25,25,46,46)
 png=small.toDataURL('image/png').split(',')[1]
 ctx.fillStyle='#ff00ff';ctx.fillRect(0,0,96,96)
 for(const x of [5,54]){
  ctx.fillStyle='#238064';ctx.fillRect(x,38,36,16)
  ctx.fillStyle='#bdd890';ctx.fillRect(x+8,25,18,20)
  ctx.fillStyle='#6a3530';ctx.fillRect(x+3,53,29,9)
 }
 groups=small.toDataURL('image/png').split(',')[1]
}
class TestImage{
 async decode(){
  assert.match(this.src,/^data:image\/(?:jpeg|png);base64,/)
  this.naturalWidth=320;this.naturalHeight=320
 }
}
function canvas(){
 if(native)return native.createCanvas(300,150)
 const ctx={drawImage(im){this.source=im.src},putImageData:noop,fillRect:noop,fillText:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,
  getImageData(x,y,w,h){
   const data=new Uint8ClampedArray(4*w*h)
   if(w===16&&h===10){
    const blank=this.source==='data:image/jpeg;base64,'+flat
    const bars=this.source==='data:image/jpeg;base64,'+stripes
    // A plain band and a full-height striped frame both lack spatial
    // detail. The accepted thumbnail has columns, a sill and a floor.
    for(let row=0;row<h;row++)for(let col=0;col<w;col++){
     const color=blank?[24,80,126]:bars?[col%2?24:191,80,126]:
      row>=7?[202,151,105]:row===6?[112,73,66]:
      row>0&&col%3===1?[234,176,82]:[74,75,124]
     data.set([...color,255],(row*w+col)*4)
    }
    return {data}
   }
   for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(i>w*.2&&i<w*.8&&j>h*.2&&j<h*.8)data.set([200,137,81,255],(j*w+i)*4)
   return {data}
  }}
 return {getContext:()=>ctx,toDataURL:type=>type==='image/jpeg'?'data:image/jpeg;base64,'+jpeg:'data:image/png;base64,'+png}
}
function node(){
 const fields=new Map(),listeners=new Map(),attr=new Map()
 return {isConnected:true,textContent:'',value:'',children:[],dataset:{},focus:noop,scrollIntoView:noop,
  querySelector(s){if(!fields.has(s))fields.set(s,node());return fields.get(s)},
  get childElementCount(){return this.children.length},
  get childNodes(){return this.children},
  append(...items){for(const child of items){child.parent=this;this.children.push(child)}},
  replaceChildren(...items){this.children=[];this.append(...items)},
  remove(){this.isConnected=false;if(this.parent)this.parent.children=this.parent.children.filter(q=>q!==this)},
  after(item){this.panel=item},
  setAttribute(k,v){attr.set(k,v)},removeAttribute(k){attr.delete(k)},hasAttribute(k){return attr.has(k)},
  addEventListener(k,v){listeners.set(k,[...(listeners.get(k)||[]),v])},
  dispatchEvent(e){this['on'+e.type]?.(e);for(const fn of listeners.get(e.type)||[])fn(e)}
 }
}
function setup({story=samples[0],fail='',hold=[],failAll=false,paintOff=false}={}){
 const calls=[],accepted=[],writes=[],edited=[],events=[],store=new Map(),timers=new Map(),observers=new Set()
 const map={'try-one':node(),'try-note':node(),'try-memory':node()},$=id=>map[id]
 const form=$('try-one'),note=$('try-note'),field=$('try-memory')
 form.querySelector('button[type=submit]').textContent='Design my game'
 field.value='  '+story[0]+' '
 const gate=ready(),waiting=new Map()
 const localStorage={getItem:k=>store.get(k)??null,setItem(k,v){writes.push(k);store.set(k,v)},removeItem:k=>store.delete(k)}
 if(paintOff)store.set('pys.cast','0')
 const document={body:node(),getElementById:id=>id==='lantern'?node():null,addEventListener:noop,
  createElement:tag=>tag==='canvas'?canvas():node(),dispatchEvent:e=>events.push(e.detail)}
 class Observer{
  constructor(cb){this.cb=cb}
  observe(){observers.add(this)}
  disconnect(){observers.delete(this)}
 }
 class Plate{
  set src(v){assert.match(v,/^(?:pixel\/[\w-]+\.webp|data:image\/(?:png|jpeg);base64,)/);this.address=v}
  get src(){return this.address}
 }
 const load=()=>loadPlayer(document,noop,localStorage,Plate,links,n=>edited.push(n))
 const app=load()
 const studio={wake:noop,cameo:noop,reviewGenerated:async()=>({toDataURL:()=> 'data:image/jpeg;base64,'+jpeg}),isScene:app.api.isScene,sceneArt:app.api.sceneArt,tryMemory(...args){accepted.push(args);return app.api.tryMemory(...args)}}
 const mockFetch=async(url,init)=>{
  const body=JSON.parse(init.body),kind=url==='/api/check'?'check':url==='/api/review'?'review':body.action==='layer'?body.plane:body.action||'plan'
  calls.push({url,body,init,kind})
  if(waiting.has(kind))waiting.get(kind).send()
  if(hold.includes(kind))await gate.wait // Deliberately complete even on abort.
  if(failAll&&kind!=='plan')throw Error('offline')
  if(fail===kind)return Response.json({reason:'visitor'},{status:429})
  if(fail==='invalidPlan'&&kind==='plan'||fail==='invalidImages'&&kind!=='plan')
   return new Response('<html>Service unavailable</html>',{headers:{'Content-Type':'text/html'}})
  const result={
   review:{status:'pass',repairs:[],reasons:[],score:90,contradiction:false},
   plan:{plan:story[1]?{...story[1],visualReview:undefined}:null},middle:{image:groups||png},near:{image:groups||png},
   backdrop:{image:fail==='badStage'?'broken':fail==='flatStage'?flat:fail==='stripes'?stripes:jpeg},
   cast:{cast:{main:{name:story[1].name,look:'A left-facing test object'},air:'sparkles'}},
   sprite:{image:fail==='badSprite'?'broken':png},
   check:fail==='noVerdict'?{}:{redo:fail==='reject'?[{n:1,why:'cut'}]:[]}
  }
  return Response.json(result[kind]||{}, {headers:{'X-Scene-Source':'ai-reviewed','X-Scene-Estimate':'92'},status:result[kind]?200:500})
 }
 const schedule=(fn,ms)=>{timers.set(fn,ms);return fn}
 const request=mount(links,document,Observer,mockFetch,schedule,fn=>timers.delete(fn),native?.Image||TestImage,localStorage,{search:''},studio,$,noop,native,'data:image/jpeg;base64,'+jpeg)
 const click=()=>{form.onsubmit({preventDefault:noop});return request()}
 const until=async kind=>{
  if(calls.some(c=>c.kind===kind))return
  const r=ready();waiting.set(kind,r)
  let timer
  try{await Promise.race([r.wait,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Missing '+kind)),2000)})])}
  finally{clearTimeout(timer)}
 }
 const skip=()=>{
  const b=note.panel.querySelector('.memory-output').children.flatMap(c=>c.children).find(q=>q.textContent==='Play now')
  assert(!b,'no early play option is available')
 }
 const expire=(deadline=360000)=>{const timer=[...timers].find(([fn,ms])=>ms===deadline);assert(timer);timer[0]()}
 const leave=()=>{form.isConnected=note.panel.isConnected=false;for(const obs of observers)obs.cb()}
 const settled=()=>{
  assert(!timers.size&&!observers.size,'cleans up timers and observers')
  assert.equal(note.panel.querySelector('.memory-output').childElementCount,0)
  for(const {url,body,init} of calls){
   assert(['/api/scene','/api/check','/api/review'].includes(url))
   assert.equal(body.consent,true);assert.equal(init.credentials,'omit');assert.equal(init.referrerPolicy,'no-referrer')
   assert.equal(body.memory,story[0])
   assert.equal(Object.hasOwn(body,'frame'),url==='/api/review')
   for(const k of ['letter','photo','note','to','from','crew','stage'])assert(!Object.hasOwn(body,k),k)
  }
 }
 return {button:form.querySelector('button[type=submit]'),click,until,skip,expire,leave,field,settled,release:gate.send,calls,accepted,events,writes,edited,store,app,load,kinds:()=>calls.map(c=>c.kind)}
}
const run=async options=>{const test=setup(options);await test.click();test.settled();return test}
function checkArt(test,hasStage=true,hasCast=true,missing=[]){
 assert.equal(test.accepted.length,1)
 const [body,back,custom,stage,cast]=test.accepted[0]
 assert.equal(typeof back,'function');assert.equal(body,test.calls[0].body.memory)
 assert.equal(!!stage,hasStage);assert.equal(!!cast,hasCast)
 assert.equal(test.app.route.solo,true);assert.equal(test.app.route.own,true)
 assert.equal(test.app.route.preview.composed,true)
 assert.deepEqual(test.app.route.preview.plan,custom)
 assert.equal(test.app.stop.body,body);assert.deepEqual(test.app.stop.plan,custom)
 assert.equal(test.app.stop.stage||null,stage)
 if(hasStage){assert.equal(test.app.stop.stageOf,body);assert(links.validPhoto(stage))}
 if(hasCast){
  assert.deepEqual(test.app.stop.cast,{...cast,of:body})
  const expected=custom.score.objects.map(({name},i)=>[name,i?'thing':'main']).filter((_,i)=>!missing.includes(i))
  assert.deepEqual(cast.parts.map(p=>[p.name,p.role]),expected)
  for(const part of cast.parts){assert.match(part.art,/^data:image\/png;base64,iVBOR/);assert(part.art.length<=6000)}
 }else assert(!test.app.stop.cast)
 assert.deepEqual(test.writes,[],'a trial stays out of storage')
}
{
 const test=await run()
 checkArt(test)
 assert.deepEqual(test.kinds(),['plan','backdrop','middle','near','cast','sprite','sprite','sprite','check','review'])
 const names=plan.score.objects.map(o=>o.name)
 for(const {body} of test.calls.slice(1,5)){
  assert.equal(body.play,'composed')
  assert.deepEqual(body.subjects,names)
  assert.equal(body.setting,plan.score.backdrop)
  assert.deepEqual(body.framing,{scene:plan.scene,sky:plan.illustration.sky,light:plan.illustration.light,paths:plan.score.beats.map(b=>[b.from,b.to])})
  assert(!body.score&&!body.plan)
 }
 assert.deepEqual(test.calls.filter(q=>q.kind==='sprite').map(q=>q.body.name),names)
 assert.deepEqual(test.events,['scene_request','game_review_good','scene_ready'])
 assert.deepEqual(test.calls.at(-1).body.names,names)
 assert.match(test.calls.at(-2).body.sheet,/^\/9j\//)
 assert.equal(test.app.route.preview.kit.stage.src,test.app.stop.stage)
 assert.equal(test.app.route.useLabel,'Use this memory')
 const {stage,cast}=test.app.stop
 if(native){
  const atlas=await native.loadImage(stage)
  assert.deepEqual([atlas.width,atlas.height],[1200,736],'preview packs all three commissioned layers')
 }
 test.app.route.use()
 assert.deepEqual(test.writes,[key]);assert.deepEqual(test.edited,[1])
 assert.equal(test.events.at(-1),'scene_accepted')
 const restored=test.load(),draft=restored.draft,stop=draft.stops[0]
 if(player.includes('const designSessions=new WeakMap()')){
  assert.equal(test.app.generated(test.app.draft.stops[0]),stage)
  assert.equal(restored.generated(stop),undefined,'trust is never restored from storage')
  assert(!test.store.get(key).includes('generatedStage'))
  assert.equal(stop.stageWay,plan.mode)
 }
 assert.equal(stop.body,words);assert.deepEqual(stop.plan,plan)
 assert(stop.manual&&stop.fixed)
 assert.equal(stop.stage,stage);assert.equal(stop.stageOf,words);assert.deepEqual(stop.cast,cast)
 Object.assign(draft,{from:'Sender',to:'Recipient',note:'A fictional note'})
 for(const other of draft.stops.slice(1))Object.assign(other,{id:10,body:'A different memory.'})
 const roundTrip=async()=> (await links.decode(await links.encode(draft))).stops[0]
 const received=await roundTrip()
 assert.deepEqual(received.plan,plan);assert.equal(received.stage,stage)
 assert.equal(received.cast.parts[0].art,cast.parts[0].art);assert(!received.cast.parts[0].look)
 const corrupt={...received,stage:'data:text/plain;base64,Zm9v',cast:{...received.cast,parts:[{role:'main',name:plan.name,art:'data:text/plain;base64,Zm9v'}]}}
 const custom=restored.storyGame(corrupt)
 assert(custom.composed&&!custom.stageArt&&!custom.kit.cast?.main)
 assert.deepEqual(custom.plan,plan)
 stop.body='The sender rewrote this memory.'
 const changed=await roundTrip();assert(!changed.stage&&!changed.cast)
}
for(const fail of ['backdrop','badStage','flatStage','cast','sprite','badSprite','check','noVerdict','reject','stripes','invalidImages','middle','near','review']){
 const test=await run({story:samples[2],fail})
 assert.equal(test.accepted.length,0,fail)
 assert.deepEqual(test.writes,[])
 assert.equal(test.button.textContent,'Try again')
}
assert.equal((await run({failAll:true})).accepted.length,0)
const off=await run({paintOff:true});checkArt(off);assert(off.kinds().includes('review'))
// The storefront can replay old games, but a stale response, service
// failure or unrelated score cannot put one in a trial or a new gift.
for(const options of [{fail:'plan'},{fail:'invalidPlan'},{story:recorded[0]},{story:[words,null]},{story:[words,{...plan,score:null}]},
 {story:['This is a different memory.',plan]},{story:[words.replace('blue plate','fork'),plan]}]){
 const test=await run(options)
 assert.equal(test.accepted.length,0)
 assert.equal(test.kinds()[0],'plan')
 assert.equal(test.button.textContent,'Try again')
 assert.deepEqual(test.writes,[]);assert(test.events.includes('scene_fallback'))
 assert.equal(test.app.api.tryMemory(test.field.value,noop,options.story?.[1]),false)
}
{
 const {draft,api}=setup().app
 Object.assign(draft,{to:'First',from:'Second',note:'A note.'})
 for(const [j,m] of draft.stops.entries()){
  const [body,p]=samples[j]
  const cast={of:body,parts:p.score.objects.map(({name},i)=>({name,role:i?'thing':'main',art:'data:image/png;base64,'+png}))}
  Object.assign(m,{body,plan:p,id:p.id,fixed:true,stageOf:body,stage:'data:image/jpeg;base64,'+jpeg,cast})
 }
 assert.equal(api.resumeStep(),5)
 const m=draft.stops[1],approved=m.plan
 for(const stale of [recorded[1][1],{...approved,review:84},{...approved,visualReview:undefined},{...approved,visualReview:false}]){
  m.plan=stale
  assert.equal(api.resumeStep(),2)
 }
 m.plan=approved
 const parts=m.cast.parts
 m.cast.parts=parts.slice(1)
 assert.equal(api.resumeStep(),2)
 m.cast.parts=parts
 assert.equal(api.resumeStep(),5)
 draft.stops[1].body='Rewritten after the design.'
 assert.equal(api.resumeStep(),2)
 const [body,old]=guard
 Object.assign(draft.stops[1],{body,id:old.id,plan:old})
 assert.equal(api.resumeStep(),2)
 delete draft.stops[1].plan
 assert.equal(api.resumeStep(),2)
}
async function replaySaved([body,p]){
 const test=await run({story:[body,p]})
 assert.deepEqual(test.kinds(),['plan']);assert.equal(test.accepted.length,0)
 assert.deepEqual(test.writes,[]);assert.equal(test.app.api.tryMemory(body,noop,p),false)
 const {draft,api}=test.app
 Object.assign(draft,{from:'Sender',to:'Recipient',note:'An earlier gift.'})
 const stage='data:image/jpeg;base64,'+jpeg,scope=api.sceneArt(p,body)
 const cast={of:body,way:p.play||p.mode,object:p.name,parts:[{role:'main',name:p.name,art:'data:image/png;base64,'+png}]}
 Object.assign(draft.stops[0],{body,id:p.id,plan:p},scope==='local'?{}:{stage,stageOf:body},scope==='stage'||scope==='local'?{}:{cast})
 for(const other of draft.stops.slice(1))Object.assign(other,{id:10,body:'A different memory.'})
 const saved=(await links.decode(await links.encode(draft))).stops[0]
 const game=test.app.storyGame(saved)
 assert.deepEqual(saved.plan,p);assert.deepEqual(game.plan,p)
 assert.equal(typeof game.build,'function');assert.equal(typeof game.preview,'function')
 if(scope==='stage'){assert.equal(saved.stage,stage);assert(!saved.cast);assert.equal(game.stageArt.src,stage)}
 if(scope==='local')assert(!saved.cast&&!saved.stage)
 return game
}
await replaySaved(vigil)
{
 const steps=[{item:'map',name:'Map',color:'white',gesture:'guide',action:'Trace the map'},
  {item:'boat',name:'Boat',color:'blue',gesture:'guide',action:'Row the boat'}]
 const p={...journey[1],edition:2,mode:'sequence',item:'map',name:'Map',color:'white',journey:null,
  sequence:{version:2,objective:'From the map to the boat.',steps}}
 const memory='I traced the map and we rowed the boat.'
 const sample=await replaySaved([memory,p])
 assert.equal(sample.stageArt.src,'data:image/jpeg;base64,'+jpeg)
 // Reuse the actual plan and control tips in the full editor. Its stage
 // watcher should ask once after fitting a fresh image, never on restore.
 const {storySchema}=await import(resolve(root,'scene-design.mjs'))
 const tips=sample.chapterTips
 const input=node(),anchor=node(),tray=node(),calls=[],events=[],renders=[]
 input.value=memory
 const dom={body:node(),querySelector:()=>tray,dispatchEvent:e=>events.push(e.detail),createElement(tag){
  if(tag==='canvas')return canvas()
  const el=node()
  if(tag==='section'){
   const draft=el.querySelector('.scene-draft'),find=draft.querySelector
   draft.querySelector=q=>q.includes('aria-pressed')?null:find(q)
   draft.insertBefore=child=>draft.append(child)
  }
  return el
 }}
 const reply=async(url,options)=>{
  const body=JSON.parse(options.body),kind=url==='/api/review'?'review':body.action||'plan'
  calls.push({kind,body})
  return Response.json(kind==='plan'?{plan:p}:kind==='backdrop'?{image:jpeg}:{status:'pass',reasons:[],repairs:[]})
 }
 let enabled=true
 const create=new Function('document','MutationObserver','fetch','setTimeout','clearTimeout','Image','FlightLinks','localStorage',
  editor.slice(editor.indexOf('function playAs('),editorEnd)+'\nreturn createDesigner()')
 const designer=create(dom,class {observe(){}disconnect(){}},reply,(fn,ms)=>{if(ms<1000)queueMicrotask(fn)},noop,native?.Image||TestImage,links,{getItem:()=>enabled?null:'0'})
 let background=''
 const options={anchor,input,current:()=>true,cast:{get:()=>null},stage:{get:()=>background,set(src){background=src;return true}},
  show:()=>({goal:p.sequence.objective,limits:storySchema().properties,chapterTips:tips}),
  async reviewGame(plan,words,cast,stage){
   renders.push([plan,words,cast,stage])
   return {toDataURL:()=>stage}
  }}
 const live=designer.mount(options)
 await live.request()
 const active=anchor.panel.querySelector('.scene-draft')
 const list=active.children.find(q=>q.className==='scene-journey')
 assert.deepEqual(list?.children.map(q=>q.textContent),steps.map(q=>q.action))
 assert.deepEqual(list.children.map(q=>q.children[0].textContent),tips)
 for(let j=0;j<200&&!events.includes('game_review_good');j++)await new Promise(r=>setTimeout(r,5))
 assert.deepEqual(calls.map(q=>q.kind),['plan','backdrop','review'])
 assert.deepEqual(calls[2].body,{consent:true,memory:input.value,names:steps.map(q=>q.item),frame:background.split(',')[1],layout:'steps2'})
 assert.deepEqual(renders,[[p,input.value,null,background]])
 assert(events.includes('game_review_good'))
 designer.mount({...options,existing:p})
 await next();await next()
 assert.equal(calls.length,3)
 enabled=false;background=''
 await designer.mount(options).request()
 for(let j=0;j<200&&!background;j++)await new Promise(r=>setTimeout(r,5))
 await next()
 assert(background)
 assert.equal(renders.length,1)
 assert.deepEqual(calls.map(q=>q.kind),['plan','backdrop','review','plan','backdrop'])
}
await replaySaved(journey)
const {journey:path,...plain}=journey[1]
// Only the backgrounds of the specialized court and transit scenes are
// used in play. Manual overrides keep the regular art path.
{
 const train={...journey[1],edition:2,name:'Ticket',item:'ticket',scene:'platform',
  journey:{...path,travel:'train',destination:'Home',pursuer:null}}
 const sport={...plain,edition:2,mode:'catalog',scene:'court',item:'racket',name:'Racket',play:'rally'}
 for(const story of [
  ['We played tennis at the blue court. My last serve hit the net.',sport],
  ['We chased the last train at sunset. We made it just in time.',train]
 ]){
  const game=await replaySaved(story)
  assert.equal(game.artScope,'stage')
  assert.equal(game.kit.stage.src,game.stageArt.src)
 }
 const old=await replaySaved(['We played tennis in a park.',{...sport,chosenPlay:'rally'}])
 assert.equal(old.artScope,'all')
}
{
 const camera={...plain,edition:2,mode:'catalog',play:'snap',scene:'aquarium',item:'camera',name:'Camera'}
 const words='At the aquarium, our game was to get all five jellyfish in the frame before taking one photo.'
 const game=await replaySaved([words,camera])
 assert.equal(game.specialist,'framingGame')
}
await replaySaved(['We skied together.',{...plain,mode:'catalog',play:'ski'}])
if(player.includes('function petCircuit(')){
 const pet=await replaySaved(['Our dog stole a cookie. We chased him around a chair twice.',{...guard[1],edition:2}])
 assert.equal(pet.artScope,'stage')
 const object=await replaySaved(['Our dog stole a key. We chased him around a chair twice.',{...guard[1],edition:2,item:'key',name:'Key'}])
 assert.equal(object.artScope,'main')
 const sharing={...plain,edition:2,id:85,mode:'share',item:'cake',name:'Cake',sharing:{kind:'larger',who:'recipient'},challenge:{...plain.challenge,twist:'portion'}}
 await replaySaved(['I gave you the bigger slice of cake.',sharing])
}
for(const action of ['expire','cancel','edit','leave']){
 const test=setup({hold:['cast','backdrop']})
 const playing=test.click()
 await test.until('cast')
 if(action==='edit'){test.field.value='Other words';test.field.dispatchEvent(new Event('input'))}
 else if(action==='cancel')await test.click()
 else test[action]()
 test.release()
 await playing;test.settled()
 assert.equal(test.accepted.length,0)
 assert(test.calls.slice(1).every(r=>r.init.signal.aborted))
 test.release();await next();await next()
 assert.deepEqual(test.kinds(),['plan','backdrop','middle','near','cast'])
 assert.equal(test.accepted.length,0)
 assert.deepEqual(test.writes,[])
}
{
 // A painter can finish late, but a timed-out design cannot start a
 // trial, even if the service ignores the browser's abort signal.
 const test=setup({hold:['plan']})
 const waiting=test.click()
 await test.until('plan');test.expire(225000);test.release()
 await waiting;test.settled()
 assert(test.calls[0].init.signal.aborted)
 assert(test.events.includes('fall_timeout'))
 assert.equal(test.button.textContent,'Try again')
 assert.equal(test.accepted.length,0)
 assert.deepEqual(test.kinds(),['plan']);assert.deepEqual(test.writes,[])
 await test.click();test.settled();checkArt(test)
}
{
 const test=setup({hold:['check']})
 const running=test.click()
 await test.until('check');await next();test.skip()
 assert.equal(test.accepted.length,0)
 test.release();await running;test.settled()
 checkArt(test)
}
{
 const test=setup({hold:['check']})
 const running=test.click()
 await test.until('check')
 test.field.value='A corrected note';test.field.dispatchEvent(new Event('input'))
 test.release();await running;await next()
 assert.equal(test.accepted.length,0);assert.equal(test.writes.length,0);test.settled()
}
{
 const test=setup({hold:['plan']})
 const running=test.click()
 test.field.value='A different draft';test.field.dispatchEvent(new Event('input'))
 test.release();await running
 assert.equal(test.accepted.length,0);assert.deepEqual(test.kinds(),['plan']);test.settled()
}
{
 const test=setup()
 test.app.draft.stops[0].place='Reserved already'
 await test.click();test.settled();checkArt(test)
 test.app.draft.stops[1].body='Written during the trial'
 test.app.route.use()
 assert.equal(test.app.draft.stops[1].body,'Written during the trial')
 assert.equal(test.app.draft.stops[0].place,'Reserved already')
 assert(!test.writes.length)
}
{
 const test=setup()
 for(const stop of test.app.draft.stops)stop.body='Existing note'
 await test.click();test.settled();checkArt(test)
 assert.equal(test.app.route.useLabel,'Back to sample')
 test.app.route.use()
 assert(test.app.draft.stops.every(stop=>stop.body==='Existing note'));assert(!test.writes.length)
}
console.log('Trial preview passed. Verified parallel artwork, errors, skipped and cancelled requests, stale notes, card handoff, draft restore and gift round trip ('+(native?'native canvas':'synthetic pixels')+').')
