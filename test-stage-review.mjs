// Run after node build-stories.mjs. Only the local bundle, synthetic canvas
// and mocked review response are involved. No credentials or network access.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {samples} from './tools/score-fixtures.mjs'
const read=name=>readFileSync('.wrangler/story/dist/'+name,'utf8')
const player=read('pixel-flight.js'),editor=read('pixel-store.js')
const grab=(src,first,last)=>{
 const a=src.indexOf(first),b=src.indexOf(last,a)
 assert(a>0&&b>a,first)
 return src.slice(a,b)
}
const render=grab(player,'  async reviewGame(plan,words,cast,background){','  picture:{has:()=>!!imageSource(m)')
const look=grab(editor,'async function lookAtGame(','async function cutOut(')
const stage='data:image/jpeg;base64,/9j/built-in-test-stage'
const sprite='data:image/png;base64,iVBORsynthetic'
const frame='/9j/synthetic-review',noop=()=>{}
const records={sheets:[],pilots:[],imageReads:0,privateReads:0,encoded:0,decoded:0,text:0}
let active=true,hook=noop
function canvas(){
 const tile={},gradient=()=>({addColorStop:noop})
 // The probe gets a non-flat synthetic strip so the editor can test encoding.
 const pixels=new Uint8ClampedArray(24*45*4)
 for(let j=0;j<pixels.length;j+=4){pixels[j+3]=255;pixels[j]=j%8?230:20}
 const mark=()=>records.text++
 const ink=new Proxy({canvas:tile,fillText:mark,strokeText:mark,measureText:t=>({width:String(t).length*10}),
  createLinearGradient:gradient,createRadialGradient:gradient,
  getImageData:()=>({data:pixels}),createImageData:undefined,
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
 const saved={d,c,cv,route,view,cine,instant,stageArt,now}
 return {work,m,sceneArt,blank,frames,
 unchanged(){return d===saved.d&&route===saved.route&&now===saved.now&&c===saved.c&&cv===saved.cv&&view===saved.view&&cine===saved.cine&&instant===saved.instant&&stageArt===saved.stageArt&&d.to==='private-recipient'},
 `+render.replace('const play=g.preview()', 'const run=g.preview(),play=(...args)=>{frames.push(args);run(...args)}')+'}}\n'
const marker='if(payload){\n d=payload;'
assert(player.includes(marker)&&player.includes('{castSprites.fly('))
const code=player.replace(marker,()=>mount+marker)
 .replace('{castSprites.fly(',()=>'{observe(d,route);castSprites.fly(')
const game=new Function('Image','document','requestAnimationFrame','canReview','observe','fetch',code+'\nreturn lantern(null,{})')(
 Image,doc,noop,()=>active,(d,route)=>records.pilots.push([d,route]),()=>{records.privateReads++;throw Error('Network forbidden')})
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
 assert(game.unchanged())
}
for(const [d,route] of records.pilots){assert.deepEqual(d,game.blank());assert.deepEqual(route,{n:0,solo:true})}
assert.equal(records.privateReads,0);assert.equal(records.text,0)
console.log('Review passed for 2–5 generated actions and saved sport, transit and pet scenes, default identity, fresh art, late edits and no repaints.')
