// Run after node build-stories.mjs. Only the local bundle, synthetic canvas
// and mocked review response are involved. No credentials or network access.
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {samples} from './tools/score-fixtures.mjs'
const read=name=>readFileSync('.wrangler/story/dist/'+name,'utf8')
const player=read('pixel-flight.js'),editor=read('pixel-store.js')
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
assert(editor.includes('reviewGenerated:studio.reviewGenerated'))
assert(player.includes('reviewGenerated,isScene:'))
const grab=(src,first,last)=>{
 const a=src.indexOf(first),b=src.indexOf(last,a)
 assert(a>0&&b>a,first)
 return src.slice(a,b)
}
const render=grab(player,'  async reviewGame(plan,words,cast,background){','  picture:{has:()=>!!imageSource(m)')
const look=grab(editor,'async function lookAtGame(','async function cutOut(')
const stage=readFileSync('test-recovery.cjs','utf8').match(/const photo='(data:image\/jpeg;base64,[^']+)'/)[1]
assert(links.validPhoto(stage))
const sprite='data:image/png;base64,iVBORsynthetic'
const frame='/9j/synthetic-review',noop=()=>{}
const records={sheets:[],pilots:[],imageReads:0,privateReads:0,encoded:0,decoded:0,text:0}
let active=true,hook=noop,blankAt=-1
function canvas(){
 const tile={},gradient=()=>({addColorStop:noop})
 // The probe gets a non-flat synthetic strip so the editor can test encoding.
 const pixels=new Uint8ClampedArray(24*45*4)
 for(let j=0;j<pixels.length;j+=4){pixels[j+3]=255;pixels[j]=j%8?230:20}
 const mark=()=>records.text++
 const ink=new Proxy({canvas:tile,fillText:mark,strokeText:mark,measureText:t=>({width:String(t).length*10}),
  createLinearGradient:gradient,createRadialGradient:gradient,
  getImageData:()=>({data:records.sheets.length===blankAt?new Uint8ClampedArray(pixels.length):pixels}),createImageData:undefined,
  drawImage(im,...coords){
   if(im.src===stage){assert(im.complete);records.imageReads++}
   if([500,450,400,370].includes(tile.width)&&tile.height>=900)records.sheets.push(coords)
  }
 },{get:(obj,k)=>k in obj?obj[k]:noop})
 tile.getContext=()=>ink
 tile.toDataURL=type=>{
  assert.equal(type,'image/jpeg')
  assert.deepEqual([tile.width,tile.height],[500,900])
  records.encoded++
  return 'data:image/jpeg;base64,'+frame
 }
 return tile
}
class Image{
 set src(url){
  if(url!==stage&&url!==sprite&&!/^pixel\/[\w-]+\.webp$/.test(url))records.privateReads++
  this.url=url
 }
 get src(){return this.url}
 async decode(){
  assert([stage,sprite].includes(this.src))
  this.complete=true;this.naturalWidth=150;this.naturalHeight=90
  records.decoded++;hook()
 }
}
let loading=true
const doc={createElement(tag){assert.equal(tag,'canvas');return canvas()},getElementById(){
 if(!loading)records.privateReads++
 return {addEventListener:noop}
},addEventListener:noop}
const mount=`{
 const work={},m={photo:'private-photo',place:'private-place'},canDesign=()=>canReview(),frames=[]
 d.to='private-recipient';d.from='private-sender';d.note='private-letter';d.suit=4;d.tone=3;d.crew=Array(15).fill(1)
 route={n:2,private:'live route'};instant=true
 let privateName=d.to
 const saved={d,c,cv,route,view,cine,instant,stageArt,now}
 return {work,m,sceneArt,blank,frames,reviewGenerated,readyMoment,
 varyPrivateDetails(){
  d.from='private-replacement';d.to=privateName='private-new-recipient';d.note='private-new-letter'
  d.suit=2;d.tone=1;d.pet=0;d.crew=Array(15).fill(2);d.photo='private-letter-photo'
  for(const stop of d.stops){stop.photo='private-stop-photo';stop.body='private-draft';stop.stage='private-previous-art'}
 },
 unchanged(){return d===saved.d&&route===saved.route&&now===saved.now&&c===saved.c&&cv===saved.cv&&view===saved.view&&cine===saved.cine&&instant===saved.instant&&stageArt===saved.stageArt&&d.to===privateName},
 `+render.replace('const play=g.preview()', 'const run=g.preview(),play=(...args)=>{frames.push(args);run(...args)}')+'}}\n'
const marker='if(payload){\n d=payload;'
assert(player.includes(marker)&&player.includes('{castSprites.fly('))
const code=player.replace(marker,()=>mount+marker)
 .replace('{castSprites.fly(',()=>'{observe(d,route);castSprites.fly(')
const load=new Function('Image','document','requestAnimationFrame','canReview','observe','fetch','FlightLinks','payload',code+'\nreturn lantern(payload,{})')
const launch=(Image,doc,payload=null)=>load(Image,doc,noop,()=>active,(d,route)=>records.pilots.push([d,route]),()=>{records.privateReads++;throw Error('Network forbidden')},links,payload)
const game=launch(Image,doc)
const gift=launch(Image,doc,{private:true})
loading=false
const [journey,guard]=JSON.parse(readFileSync('example-stories.json','utf8'))
const {journey:path,...base}=journey[1]
const stories=[
 ['We played tennis in the park. The last ball hit the net.',{...base,edition:2,mode:'catalog',scene:'court',play:'rally',item:'racket',name:'Racket'}],
 ['We missed the last train in the rain.',{...journey[1],edition:2,scene:'platform',item:'ticket',name:'Ticket',journey:{...path,travel:'train',pursuer:null}}],
 ['We caught the last bus in the rain.',{...base,edition:2,mode:'catalog',play:'drive',item:'bus',name:'Bus'}],
 ['Our dog stole a cookie. We chased him around the yellow chair twice.',{...guard[1],edition:2,item:'cookie',name:'Cookie'}]
]
const reject=()=>{throw Error('unexpected operation')}
async function check([words,raw],change=''){
 const plan=structuredClone(raw),initial=JSON.stringify(plan)
 assert.equal(game.sceneArt(plan,words),'stage')
 const {m,work}=game
 active=true;Object.assign(m,{body:words,stage,stageOf:words,cast:null})
 work.generatedStage=stage
 const before={...records,sheets:records.sheets.length,pilots:records.pilots.length},events=[],requests=[],writes=[],hint={}
 const input={value:words},keeper={get:()=>m.cast,set:()=>writes.push('cast')}
 const job={stageOnly:true,background:stage,design:initial}
 const unrelated={of:words,parts:[{name:'other game',look:'private',art:'private'}]}
 let vote=false
 if(change==='restored')delete work.generatedStage
 if(change==='other')m.cast=unrelated
 if(change==='edited')plan.title='A manual edit'
 if(change==='stage')m.stage='private'
 if(change==='old')m.stageOf='different'
 hook=()=>{
  if(change==='decode')m.stage='private'
  if(change==='during')plan.title='A manual edit'
 }
 const callbacks={reviewGame:game.reviewGame,stage:{get:()=>m.stage},stageJobs:new Map(),castJobs:new Map(),
  input,flight:null,eligibility:()=>active,event:e=>events.push(e),
  editor:{querySelector:q=>q.endsWith('strong')?hint:vote},reviewpoint:'/api/review',options:{credentials:'omit'},
  setTimeout(cb,ms){if(ms<1000)queueMicrotask(cb)},peek:reject,paintOne(){writes.push('paint')},
  async fetch(url,options){
   requests.push([url,JSON.parse(options.body)])
   if(change==='late')plan.title='A manual edit'
   if(change==='replace')m.stage='replacement'
   if(change==='vote')vote=true
   if(change==='words')input.value='Changed'
   if(change==='lateCast')m.cast=unrelated
   if(change==='leave')active=false
   return Response.json({status:'fail',reasons:['item'],repairs:[{n:1,why:'shape'}]})
  }}
 const run=new Function(...Object.keys(callbacks),look+'\nreturn lookAtGame')(...Object.values(callbacks))
 const attempt=()=>run(words,keeper,plan,job,()=>active,()=>writes.push('render'))
 await Promise.all([attempt(),attempt()])
 assert(game.unchanged(),change)
 assert.deepEqual(writes,[])
 assert.equal(m.cast,['other','lateCast'].includes(change)?unrelated:null)
 assert.equal(JSON.stringify(plan),['edited','during','late'].includes(change)?JSON.stringify({...raw,title:'A manual edit'}):initial)
 const skipped=['restored','other','edited','stage','old','decode','during'].includes(change)
 if(skipped){
  assert.deepEqual(requests,[],change)
  assert.equal(records.encoded,before.encoded)
  if(!['decode','during'].includes(change))assert.equal(records.decoded,before.decoded)
 }else{
  assert.deepEqual(requests,[['/api/review',{consent:true,memory:words,names:[plan.item],frame,layout:'three'}]],change)
  assert.deepEqual(records.sheets.slice(before.sheets),[[0,0,500,300],[0,300,500,300],[0,600,500,300]])
  assert(records.imageReads>before.imageReads)
  assert(records.pilots.length>before.pilots)
  assert.equal(records.encoded,before.encoded+1)
 }
 if(change){assert.deepEqual(events,[],change);assert(!hint.textContent,change)}
 else{assert.deepEqual(events,['game_review_weak']);assert.match(hint.textContent,/object/)}
}
for(const story of stories)await check(story)
for(const change of ['restored','other','edited','stage','old','decode','during','late','replace','vote','words','lateCast','leave'])await check(stories[0],change)
for(const count of [2,3,4,5]){
 const [words,plan]=structuredClone(samples[count===2?1:0])
 const {beats,objects}=plan.score
 while(beats.length<count)beats.push({...beats[beats.length-3]})
 plan.challenge.rounds=Math.min(count,4)
 const cast={of:words,object:plan.name,way:plan.mode,
  parts:objects.map(({name},i)=>({role:i?'thing':'main',name,art:sprite}))}
 hook=noop;active=true;game.frames.length=0
 Object.assign(game.m,{body:words,stage,stageOf:words,cast})
 delete game.work.generatedStage
 assert.equal(await game.reviewGame(plan,words,cast,stage),undefined)
 assert.equal(game.frames.length,0)
 game.work.generatedStage=stage
 const before=records.sheets.length
 const page=await game.reviewGame(plan,words,cast,stage)
 assert(page)
 assert.equal(page.height,page.width*3/5*(count+1))
 assert.deepEqual(game.frames.map(a=>a[3]),Array.from({length:count},(_,i)=>i))
 assert(game.frames.every(([t,dt,checking])=>t===5.1&&dt===.05&&checking===true))
 assert.equal(records.sheets.length,before+count+1)
 // An absent action or a blank payoff must never yield a reviewable sheet.
 for(const row of [1,count,count+1]){
  blankAt=records.sheets.length+row
  assert.equal(await game.reviewGame(plan,words,cast,stage),undefined)
  assert.equal(records.sheets.length,blankAt)
  assert(game.unchanged())
  blankAt=-1
 }
 assert(game.unchanged())
}
// Both storefront entry points use this isolated renderer. Its inputs are
// the exact returned game and its newly painted art, before visual approval.
const fresh=(sample,art=sprite)=>{
 const [words,plan]=structuredClone(sample)
 plan.score.physics={centralBeat:0,mass:'regular',surface:'normal',response:'natural'}
 plan.review=90
 const cast={of:words,object:plan.name,way:plan.mode,parts:plan.score.objects.map(({name},i)=>({role:i?'thing':'main',name,art}))}
 return {words,plan,cast}
}
for(const sample of samples){
 const {words,plan,cast}=fresh(sample)
 const count=plan.score.beats.length,stop={id:plan.id,body:words,plan,cast,stage,stageOf:words}
 const draw=(p=plan,w=words,people=cast,bg=stage)=>game.reviewGenerated(p,w,people,bg)
 Object.assign(game.m,{body:'private draft',stage:'private background',cast:{parts:[{art:'private drawing'}]}})
 game.work.preview=game.m
 assert(!game.readyMoment(stop))
 assert(game.readyMoment({...stop,plan:{...plan,visualReview:true}}))
 const before=records.sheets.length
 for(const pending of [draw({...plan,review:84}),draw({...plan,review:undefined}),draw({...plan,visualReview:true}),
   draw(plan,'unrelated memory'),draw(plan,words,{...cast,of:'earlier memory'}),draw(plan,words,cast,'private image'),
   draw(plan,words,{...cast,parts:cast.parts.slice(1)}),draw(plan,words,{...cast,parts:cast.parts.map(p=>({...p,name:'wrong'}))}),
   gift.reviewGenerated(plan,words,cast,stage)]){
  assert.equal(await pending,undefined)
 }
 assert.equal(records.sheets.length,before)
 const prior=records.decoded
 const page=await draw()
 assert(page)
 assert.equal(page.height,page.width*3/5*(count+1))
 assert.equal(records.decoded,prior+cast.parts.length+1)
 assert.deepEqual(records.sheets.slice(before),Array.from({length:count+1},(_,i)=>[0,i*page.width*3/5,page.width,page.width*3/5]))
 blankAt=records.sheets.length+count+1
 assert.equal(await draw(),undefined)
 blankAt=-1
 hook=()=>{cast.of='different memory'}
 const until=records.sheets.length
 assert.equal(await draw(),undefined)
 hook=noop
 assert.equal(records.sheets.length,until)
 assert(game.unchanged())
}
// Where native canvas is available, compare the pixels of a real three-layer
// render before and after replacing the private details in the current draft.
let graphics
try{
 if(!process.env.PYS_MOCK_CANVAS)graphics=createRequire(import.meta.url)('@napi-rs/canvas')
}catch(error){if(error.code!=='MODULE_NOT_FOUND')throw error}
if(graphics){
 const {createCanvas,Image}=graphics
 const document={...doc,createElement(tag){assert.equal(tag,'canvas');return createCanvas(1,1)}}
 const planes=await import('./memory-planes.mjs')
 const {memoryAtlas,memoryPlanes}=new Function('Image','document','FlightLinks',Object.values(planes).join('\n')+
  '\nreturn {memoryAtlas,memoryPlanes}')(Image,document,links)
 const scene=createCanvas(600,360)
 const box=(ink,color,...coords)=>{ink.fillStyle=color;ink.fillRect(...coords)}
 const ink=scene.getContext('2d')
 box(ink,'#395984',0,0,600,360)
 for(let j=0;j<12;j++)box(ink,'#f5be61',j*50+8,50+j%3*9,28,80)
 box(ink,'#ac583b',0,212,600,148)
 const art=createCanvas(64,64)
 box(art.getContext('2d'),'#81c145',8,8,48,48)
 const group=color=>{
  const c=createCanvas(600,360)
  for(const x of [36,360]){
   box(c.getContext('2d'),color,x,98,200,148)
   box(c.getContext('2d'),'#f5be61',x+36,65,112,33)
  }
  return c.toDataURL('image/png').split(',')[1]
 }
 const atlas=await memoryAtlas(scene,{middle:group('#63ad66'),near:group('#ad4761')},{paths:[['left','center']]})
 const im=new Image();im.src=atlas;await im.decode()
 assert(memoryPlanes(im)?.middle&&memoryPlanes(im)?.near&&links.validPhoto(atlas))
 loading=true
 // Run equivalent sessions so both start with the same graphics caches.
 const left=launch(Image,document),right=launch(Image,document)
 loading=false
 right.varyPrivateDetails()
 const encoded=async(live,{words,plan,cast})=>{
  const sheet=await live.reviewGenerated(plan,words,cast,atlas)
  assert(sheet)
  const width=sheet.width,height=sheet.height/(plan.score.beats.length+1)
  const frames=Array.from({length:plan.score.beats.length+1},(_,i)=>
   Buffer.from(sheet.getContext('2d').getImageData(0,i*height,width,height).data))
  for(const [i,row] of frames.entries())assert(!frames.slice(0,i).some(prev=>prev.equals(row)),plan.title)
  for(const q of [.83,.71,.56,.42]){
   const jpeg=sheet.toDataURL('image/jpeg',q)
   if(jpeg.startsWith('data:image/jpeg;base64,/9j/')&&jpeg.length-23<=160000)return jpeg
  }
  assert.fail('Review sheet could not fit the visual review request')
 }
 for(const sample of samples){
  const params=fresh(sample,art.toDataURL('image/png'))
  const a=await encoded(left,params),b=await encoded(right,structuredClone(params))
  assert(a===b,'A change in the private draft altered the review pixels for '+params.plan.title)
  assert(left.unchanged()&&right.unchanged())
 }
}
for(const [d,route] of records.pilots){assert.deepEqual(d,game.blank());assert.deepEqual(route,{n:0,solo:true})}
assert.equal(records.privateReads,0);assert.equal(records.text,0)
console.log('Review passed for fresh generated sheets, blank frames, private draft isolation, 2–5 actions and legacy games.',graphics?'Native canvas verified.':'Synthetic canvas only.')
