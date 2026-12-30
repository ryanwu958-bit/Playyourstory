// Run from project root after build-stories.mjs. No account, network or art API.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const {design,backdropPrompt}=await import(pathToFileURL(resolve('scene-design.mjs')))
const read=name=>readFileSync('.wrangler/story/dist/'+name,'utf8')
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
const [,base]=JSON.parse(readFileSync('example-stories.json'))[0]
const body='Both puppies escaped the garden. We herded the two dogs back through the gate and bolted it behind them.'
const plan={...base,id:88,mode:'catalog',play:'herd',scene:'garden',item:'dog',color:'brown',place:'The garden',name:'Two dogs',count:2,journey:null,edition:2}
const stage='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABsSFBcUERsXFhceHBsgKEIrKCUlKFE6PTBCYFVlZF9VXVtqeJmBanGQc1tdhbWGkJ6jq62rZ4C8ybqmx5moq6T/2wBDARweHigjKE4rK06kbl1upKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKT/wAARCAACAAIDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAH/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAwT/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCAEUP/2Q=='
const m={id:88,body,place:'The garden',plan,stage,stageOf:body}
const gift={to:'Ari',from:'Lee',pet:0,item:0,place:0,suit:0,tone:0,joke:'',note:'Twice!',stops:[m,{id:5,body:'One',place:''},{id:3,body:'Two',place:''}]}
const restored=(await links.decode(await links.encode(gift))).stops[0]
assert.deepEqual(restored,m)
const issue=[]
// Local request validator with a closed dummy quota. No painter can run.
const prior=globalThis.fetch
globalThis.fetch=()=>assert.fail('Unexpected outbound call')
try{
 const origin='https://unused.invalid'
 const env={STRIPE_MODE:'live',PYS_OPENAI_KEY:'dummy',DB:{prepare:()=>({bind:()=>({first:async()=>null})})}}
 const status=async play=>{
  const req=new Request(origin,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'}})
  return (await design(req,env,origin,()=>JSON.stringify({action:'backdrop',play,consent:true,memory:body}))).status
 }
 assert.equal(await status('never-a-game'),400)
 assert.equal(await status('stack'),429)
 if(await status('herd')!==429)issue.push('herd backdrop rejected before reaching the local quota check')
}finally{globalThis.fetch=prior}
if(!/gate/i.test(backdropPrompt(body,'herd').split('The memory below')[0]))issue.push('no instruction to leave the interactive gate to the game')
const trace=[],painted=new WeakSet()
class Image{
 async decode(){assert.equal(this.complete,true)}
 set src(s){this.url=s;this.width=this.naturalWidth=600;this.height=this.naturalHeight=360;this.complete=true}
 get src(){return this.url}
}
const noop=()=>{},gradient=()=>({addColorStop:noop})
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
 drawImage(img){if(img?.src===stage||painted.has(img)){painted.add(this.canvas);trace.push('stage')}},measureText:t=>({width:String(t).length*10})},{get:(o,k)=>k in o?o[k]:noop})
const doc={getElementById:()=>({addEventListener:noop}),addEventListener:noop,createElement(){
 const canvas={},ink=Object.create(ctx);ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined;canvas.getContext=()=>ink;return canvas
}}
const mark='if(payload){\n d=payload;'
const source=read('pixel-flight.js').replace(mark,()=>`d=payload;c=ctx;route={n:0};return {storyGame,gameAPI,sceneArt};`+mark)
const api=new Function('document','ctx','Image','gift','requestAnimationFrame','window','matchMedia',source+'\nreturn lantern(gift,null)')(doc,ctx,Image,gift,noop,{addEventListener:noop},()=>({matches:false}))
for(const [name,stop] of [['preview',m],['recipient',restored]]){
 const g=api.storyGame(stop)
 assert.equal(g.specialist,'smallHerd')
 assert.equal(g.artScope,'stage')
 if(g.stageArt?.src!==stage)issue.push(name+' stage absent')
 const paint=g.preview()
 for(const [label,draw] of [['intro',()=>g.cameo(1.6,false)],['play',()=>paint(5.1,.05,true)],['ending',()=>g.cameo(2.55,true)]]){
  trace.length=0;draw()
  if(!trace.length)issue.push(name+' '+label+' stage not rendered')
 }
 assert.equal(api.storyGame({...stop,stageOf:'an old memory'}).stageArt,null)
 const old={...stop,plan:{...plan}};delete old.plan.edition
 assert.equal(api.storyGame(old).stageArt,null)
}
assert.equal(issue.join('\n'),'')
console.log('Both herding dogs keep the stage during preview and gift playback. Legacy and stale art remain unchanged.')
// Exercise the bundled storefront's normal, trial, and background paths.
// All art decisions are local. A mocked quota stops every image immediately.
const {storySchema}=await import(pathToFileURL(resolve('scene-design.mjs')))
const editor=read('pixel-store.js')
const first=editor.indexOf('function playAs('),last=editor.indexOf('// One studio session serves',first)
assert.ok(first>=0&&last>first)
const next=()=>new Promise(done=>setImmediate(done))
async function costs(stop,kind,already=''){
 const calls=[],nodes=[],watchers=[]
 let release
 const gate=new Promise(resolve=>{release=resolve})
 const fields=()=>new Map()
 function node(tag){
  const children=fields()
  const el={tag,value:'',textContent:'',children:[],isConnected:true,scrollIntoView:noop,focus:noop,
   querySelector(key){if(!children.has(key))children.set(key,node(key));return children.get(key)},
   append(child){this.children.push(child)},replaceChildren(){this.children=[]},insertBefore(child){this.append(child)},
   setAttribute:noop,removeAttribute:noop,remove(){this.isConnected=false},after(child){this.panel=child},
   get childElementCount(){return this.children.length},addEventListener:noop}
  nodes.push(el)
  return el
 }
 const dom={body:node('body'),createElement:node,querySelector:()=>node('tray'),dispatchEvent:noop}
 const mock=async(url,init)=>{
  const data=JSON.parse(init.body)
  if(data.action){calls.push({action:data.action,play:data.play});return Response.json({reason:'visitor'},{status:429})}
  if(kind==='away')await gate
  return {ok:true,status:200,json:async()=>({plan:stop.plan})}
 }
 class Observer{constructor(cb){watchers.push(cb)}observe(){}disconnect(){}}
 const designer=new Function('document','MutationObserver','fetch','setTimeout','clearTimeout','setInterval','clearInterval','localStorage','Image',
  editor.slice(first,last)+'\nreturn createDesigner()')(dom,Observer,mock,noop,noop,noop,noop,{getItem:()=>null},Image)
 const input=node('input'),anchor=node('label')
 input.value=stop.body
 const form=designer.mount({input,anchor,trial:kind==='trial',current:()=>true,
   existing:kind==='restored'?stop.plan:null,artScope:api.sceneArt,
   stage:{get:()=>already,set:noop},cast:{get:()=>null,set:noop},keep:()=>true,
   show:p=>({...api.storyGame({...stop,plan:p,id:p.id}),limits:storySchema().properties,accept:noop})})
 await next()
 if(kind!=='restored'){
  const job=form.request()
  if(kind==='away'){await next();anchor.panel.isConnected=false;for(const cb of watchers)cb();release()}
  await job;await next()
 }
 return {calls,nodes,editor:anchor.panel.querySelector('.scene-draft'),status:anchor.panel.querySelector('.scene-status').textContent}
}
const herds=[
 ['two dogs',m,'smallHerd',true],
 ['unmeasured',{...m,body:'We got a whole pack of dogs back inside before dark.'},'',false],
 ['legacy',{...m,plan:{...plan,edition:undefined}},'',false],
 ['override',{...m,plan:{...plan,chosenPlay:'herd'}},'',false],
 ['chase',{...m,body:'Our dog took my cookie. We chased him around the yellow chair twice, then we laughed.'},'petCircuit',true]
]
delete herds[2][1].plan.edition
const backdrops=o=>o.calls.filter(c=>c.action==='backdrop').map(c=>c.play)
const drawsStage=stop=>{
 const g=api.storyGame({...stop,stageOf:stop.body})
 trace.length=0
 g.preview()(5.1,.05,true)
 return trace.length>0
}
for(const [name,stop,id,auto] of herds){
 const card=api.storyGame({...stop,stageOf:stop.body})
 assert.equal(card.specialist,id,name)
 assert.equal(drawsStage(stop),stop.plan.edition===2,name+' playback')
 for(const path of ['normal','trial','away','restored']){
  const result=await costs(stop,path)
  assert.deepEqual(backdrops(result),auto&&path!=='restored'?['herd']:[],name+' '+path)
  const parts=path==='restored'?[]:auto?['backdrop']:['cast']
  assert.deepEqual(result.calls.map(c=>c.action),parts,name+' '+path+' related images')
 }
 for(const path of ['normal','away'])
  assert.deepEqual(backdrops(await costs(stop,path,stage)),[],name+' reused art')
}
// A specialist can also take precedence over a mismatched suggested play
// type. A stage-only game must still have a renderer that accepts a stage.
const chaseBody=herds.at(-1)[1].body
for(const play of ['drive','ski','row','dive','tend','snap']){
 const stop={...m,body:chaseBody,plan:{...plan,play}}
 assert.equal(api.sceneArt(stop.plan,stop.body),'stage')
 const uses=['drive','tend','snap'].includes(play)
 assert.equal(drawsStage(stop),uses,play+' chase')
 for(const path of ['normal','away','trial'])
  assert.deepEqual(backdrops(await costs(stop,path)),uses?[play]:[],play+' chase '+path)
}
// Switching away should hide the old Paint button. Even a queued click must
// not request an image after the selected game has stopped using a stage.
const form=await costs(m,'normal')
const choose=form.nodes.find(n=>n.tag==='select'&&n.children.some(o=>o.value==='herd'))
const box=form.nodes.find(n=>n.className?.includes('scene-stage'))
const paint=form.nodes.find(n=>n.textContent==='Paint it')
for(const play of ['herd','ski','row','dive','drive','tend','snap','remembered']){
 form.calls.length=0;choose.value=play;choose.onchange()
 const automatic=play==='remembered'
 const stop=automatic?m:{...m,plan:{...plan,play,chosenPlay:play}}
 const uses=drawsStage(stop)
 assert.equal(!box.hidden,uses,play+' paint control')
 assert.deepEqual(backdrops(form),[],play+' no automatic request on switch')
 paint.onclick()
 await next()
 assert.deepEqual(backdrops(form),uses?[stop.plan.play]:[],play+' queued Paint click')
}
console.log('Herd stage requests agree with rendered art across trial, editor, background completion, manual switches and older gifts.')
