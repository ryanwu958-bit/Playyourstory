// Exercise both storefronts and a design finishing while its tab is away.
// No network, customer photos or real gift data. The canvas integration
// case runs additionally where @napi-rs/canvas is installed.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {createDesigner,playAs} from './scene-editor.mjs'
import {storySchema,validStory} from './scene-design.mjs'
import {samples} from './tools/score-fixtures.mjs'
import {visibleMemoryStage} from './memory-scenery.mjs'
import * as planes from './memory-planes.mjs'

let graphics
try{graphics=createRequire(import.meta.url)('@napi-rs/canvas')}catch(error){if(error.code!=='MODULE_NOT_FOUND')throw error}
const noop=()=>{}
function node(){
 const map=new Map()
 return {isConnected:true,value:'',textContent:'',children:[],remove:noop,setAttribute:noop,removeAttribute:noop,focus:noop,
  querySelector(k){if(!map.has(k))map.set(k,node());return map.get(k)},
  append(el){this.children.push(el)},insertBefore(el){this.append(el)},after(panel){this.panel=panel},
  get childElementCount(){return this.children.length},replaceChildren(){this.children=[]},addEventListener:noop}
}
const jpeg='data:image/jpeg;base64,/9j/fixture'
function mockCanvas(){
 const ink=new Proxy({getImageData(x,y,w,h){
  const data=new Uint8ClampedArray(w*h*4)
  for(let i=0;i<w*h;i++)if(w===16||i%w>w*.2&&i%w<w*.8&&i>w*h*.2&&i<w*h*.8)data.set([i%3?20:224,51,99,255],i*4)
  return {data}
 }},{get:(target,k)=>target[k]||noop})
 return {getContext:()=>ink,toDataURL:t=>t==='image/jpeg'?jpeg:'data:image/png;base64,iVBORtest'}
}
class MockImage{async decode(){this.naturalWidth=this.naturalHeight=320}}
const grade={status:'pass',score:87.5,contradiction:false,reasons:[],repairs:[]}
const physics={centralBeat:0,mass:'regular',surface:'normal',response:'natural'}
function images(){
 const make=(draw,type='png')=>{
  const {createCanvas}=graphics,canvas=createCanvas(600,360)
  const ink=canvas.getContext('2d')
  draw((color,...args)=>{ink.fillStyle=color;ink.fillRect(...args)})
  return canvas.toDataURL('image/'+type).split(',')[1]
 }
 const backdrop=make(box=>{
  box('#315478',0,0,600,360)
  for(let x=0;x<600;x+=30)box('#ffae43',x,0,15,144)
  box('#ff4422',0,220,600,140)
  box('#fbce77',0,240,600,10)
 },'jpeg')
 const layer=make(box=>{for(const x of [38,365]){
  box('#556611',x,110,200,130);box('#668833',x+32,91,131,46)
 }})
 const sprite=make(box=>{box('#753311',173,102,214,132);box('#eee08e',188,113,174,39)})
 return {backdrop,layer,sprite}
}
async function drive({slot=0,channel='trial',failure='',native=false}={}){
 const [words,source]=samples[slot]
 const plan={...source,score:{...source.score,physics},review:90}
 const calls=[],shown=[],accepted=[],kept=[],events=[],saved={},rendered=[],observers=new Set(),work={}
 const input=node(),anchor=node(),tray=node()
 input.value=words
 const canvas=native?()=>graphics.createCanvas(1,1):mockCanvas
 const document={body:node(),addEventListener:noop,getElementById:node,querySelector:()=>tray,createElement:t=>t==='canvas'?canvas():node(),dispatchEvent:e=>events.push(e.detail)}
 class Observer{constructor(fn){this.fn=fn}observe(){observers.add(this)}disconnect(){observers.delete(this)}}
 const disconnect=()=>{anchor.panel.isConnected=false;for(const watcher of observers)watcher.fn()}
 const pics=native?images():{backdrop:'/9j/new',layer:'iVBORlayer',sprite:'iVBORsprite'}
 const fetch=async(url,init)=>{
  const body=JSON.parse(init.body)
  const stage=url==='/api/check'?'check':url==='/api/review'?'review':body.action==='layer'?body.plane:body.action||'plan'
  calls.push(stage)
  assert.equal(body.memory,words)
  if(stage==='plan'){
   if(channel==='away')disconnect()
   if(failure==='busy')return Response.json({reason:'provider_busy'},{status:429})
   if(failure==='missing')delete plan.review
   if(failure==='physics')delete plan.score.physics
   if(failure==='premarked')plan.visualReview=true
   if(failure==='score')plan.review=84
   return Response.json({plan},{headers:failure==='headers'?{}:{
    'X-Scene-Source':failure==='procedural'?'procedural':'ai-reviewed',
    'X-Scene-Estimate':failure==='mismatch'?'95':String(plan.review)}})
  }
  if(stage===failure)return Response.json({reason:'provider_busy'},{status:429})
  if(stage==='cast')return Response.json({cast:{main:{name:plan.name,look:'small'}}})
  if(stage==='check')return Response.json(failure==='unknown'?{}:{redo:failure==='reject'?[{n:1,why:'wrong'}]:[]})
  if(stage==='review'){
   if(failure==='cancel')await form.request()
   if(failure==='changed')input.value='An edited memory.'
   if(failure==='repair'&&calls.filter(q=>q==='review').length===1)
    return Response.json({...grade,status:'fail',repairs:[{n:1,why:'shape'}]})
   if(failure==='failed')return Response.json({...grade,status:'fail'})
   if(failure==='low')return Response.json({...grade,score:84.75})
   if(failure==='conflict')return Response.json({...grade,contradiction:true})
   if(failure==='unavailable')return Response.json({status:'pass'})
   return Response.json(grade)
  }
  return Response.json({image:pics[body.action]})
 }
 const helpers=native?Object.values(planes).join('\n'):'const memoryPlanes=()=>({middle:true,near:true}),memoryAtlas=()=>'+JSON.stringify(jpeg)
 const app=Function('document','MutationObserver','fetch','setTimeout','clearTimeout','Image','visibleMemoryStage','CompressionStream',
  helpers+'\n'+playAs+'\n'+createDesigner+'\nreturn createDesigner({requireReview:true})')(document,Observer,fetch,noop,noop,native?graphics.Image:MockImage,visibleMemoryStage,undefined)
 let player
 if(native){
  const read=name=>readFileSync('.wrangler/story/dist/'+name+'.js','utf8')
  const links=Function(read('flight-links')+'\nreturn FlightLinks')()
  const marker='if(payload){\n d=payload;'
  const code=read('pixel-flight').replace(marker,()=> 'return {reviewGenerated,readyMoment}\n'+marker)
  player=Function('Image','document','requestAnimationFrame','FlightLinks',code+'\nreturn lantern(null,{})')(graphics.Image,document,noop,links)
 }
 const form=app.mount({input,anchor,trial:channel==='trial',current:()=>true,work,
  existing:source,stage:{get:()=>saved.stage,set:x=>{saved.stage=x;return true}},cast:{get:()=>saved.cast,set:x=>{saved.cast=x;return true}},
  show:p=>{shown.push(p);return {goal:'Play',limits:storySchema().properties,accept:art=>accepted.push({plan:p,art:art||saved})}},
  keep:(plan,memory,art)=>{kept.push({plan,memory,art});return true},
  reviewGenerated:async(p,memory,cast,background)=>{
   rendered.push({p,memory,cast,background})
   if(player)return player.reviewGenerated(p,memory,cast,background)
   return failure==='empty'?null:mockCanvas()
  }})
 await form.request()
 const panel=anchor.panel,editor=panel.querySelector('.scene-draft')
 const use=editor.children.find(n=>n.className==='scene-actions')?.children[0]
 if(use)use.onclick()
 if(player&&accepted.length){
  const {plan,art}=accepted[0]
  const stop={id:plan.id,body:words,plan,stage:art.stage,stageOf:words,cast:art.cast}
  assert(player.readyMoment(stop))
  assert(!player.readyMoment({...stop,plan:{...plan,visualReview:undefined}}))
  assert(!player.readyMoment({...stop,plan:source}))
  assert(!player.readyMoment({...stop,stage:null}))
  assert(!player.readyMoment({...stop,cast:{...art.cast,parts:art.cast.parts.slice(1)}}))
 }
 return {calls,events,shown,kept,accepted,rendered,input,words,use,button:panel.querySelector('.scene-start'),message:panel.querySelector('.scene-status').textContent}
}
test('failed provenance, missing art and any failed review withhold all three delivery paths',async()=>{
 for(const channel of ['trial','editor','away'])for(const failure of ['busy','procedural','headers','score','missing','physics','premarked','mismatch','cast','middle','near','backdrop','sprite','check','unknown','reject','empty','review','failed','conflict','low','unavailable']){
  const t=await drive({channel,failure}),key=channel+' '+failure
  assert.equal(t.input.value,t.words,key)
  assert.equal(t.kept.length+t.accepted.length+t.shown.length,0,key)
  assert(!t.use&&!t.events.includes('scene_ready'),key)
  if(channel!=='away')assert.equal(t.button.textContent,'Try again',key)
 }
})
test('canceled and edited requests never deliver a late approval',async()=>{
 for(const failure of ['cancel','changed']){
  const t=await drive({failure})
  assert.equal(t.accepted.length+t.shown.length,0)
 }
})
test('only complete, approved games reach Play, Use this game or an in-progress background stop',async()=>{
 for(const channel of ['trial','editor','away'])for(const slot of [0,1,2]){
  const t=await drive({channel,slot})
  assert.deepEqual(t.calls.slice(-2),['check','review'])
  assert(t.events.includes('game_review_good')&&t.events.includes('scene_ready'))
  assert.equal(t.rendered.length,1)
  const delivered=[...t.accepted,...t.kept]
  assert.equal(delivered.length,1,channel+' '+t.message)
  const [{plan,art}]=delivered
  assert(validStory(plan,0)&&plan.visualReview===true)
  assert.equal(art.stage,t.rendered[0].background)
  assert.deepEqual(art.cast.parts.map(p=>p.name),plan.score.objects.map(o=>o.name))
  assert.equal(t.rendered[0].p.visualReview,undefined)
 }
})
test('a repaired painting must pass both reviews again',async()=>{
 const t=await drive({failure:'repair'})
 assert.deepEqual(t.calls.slice(-5),['check','review','sprite','check','review'])
 assert.equal(t.accepted.length,1)
})
test('the two visible layers and background survive real image decoding',{skip:!graphics},async()=>{
 const t=await drive({native:true})
 assert.equal(t.accepted.length,1,t.message+' '+t.calls)
})
