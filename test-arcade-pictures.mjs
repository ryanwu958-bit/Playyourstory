// Build first. Simulate puzzle input and check what the offline player paints.
// All observations are injected into this private test string only.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const src=readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const marker='if(payload){\n d=payload;'
assert(src.includes(marker))
const noop=()=>{},gradient=()=>({addColorStop:noop}),seen={labels:[],main:[],parts:0}
let saves=0
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:10*String(t).length}),save(){saves++},restore(){assert(--saves>=0)},
 fillText(t,x,y){seen.labels.push([String(t),x,y])}
},{get:(o,k)=>k in o?o[k]:(...args)=>{for(const a of args)if(typeof a==='number')assert(Number.isFinite(a))}})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(){
 const canvas={},ink=Object.create(ctx)
 ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined
 canvas.getContext=()=>ink
 return canvas
}}
const setup="c=ctx;d.to='Mia';d.from='Leo';route={n:0};return {storyGame,validStory,gameAPI,storyMark,seed(n){playCount=n},clock(t){now=t},motion(v){instant=v}};"
const source=src.replace(marker,()=>setup+marker)
 .replace('  function lay(n){','  seen.search=()=>({items,wants,spot});function lay(n){')
 .replace('  const rows=()=>cards.length/cols','  seen.deck=()=>cards;const rows=()=>cards.length/cols')
 .replace('    if(s.live&&!blocked){const r=rad[cur];','    seen.drop={blocked,cur,nxt,big,balls};if(s.live&&!blocked){const r=rad[cur];')
 .replace(' function begin(){if(phase='," {const draw=k.prop,part=k.part;k.prop=(...args)=>{seen.main.push(args);draw(...args)};k.part=slot=>slot==='card'&&seen.back?()=>{seen.parts++;return true}:part(slot)}\n function begin(){if(phase=")
const app=new Function('ctx','document','requestAnimationFrame','seen','Image',source+'\nreturn lantern(null,{})')(ctx,dom,noop,seen,class{})
const detail=(item,color,source)=>({item,color,source,motion:'perch'})
const details=[detail('leaf','green','green leaf'),detail('moon','yellow','moon'),detail('phone','blue','phone')]
function play(mode,{legacy=false,still=false,zh=false,rich=false,item='heart',name='Heart'}={}){
 const body=rich?'We hid a heart by a green leaf under the moon. No phone was there.':'We kept a heart in the library.'
 const plan={id:17,mode:mode==='find'?'find':'catalog',play:mode==='find'?null:mode,count:3,color:'red',actor:'none',scene:'readingroom',
 title:'That day',place:'Library',name:zh?'爱心':name,item,intro:'Remember?',ending:'Together.',
 illustration:{light:'natural',sky:'clear',details:rich?details:[],icon:null,pose:'auto'},
 challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Together.'}}
 if(!legacy){plan.edition=2;plan.chosenPlay=mode}
 assert(app.validStory(plan,plan.id),mode)
 app.motion(still)
 const game=app.storyGame({body,plan,id:plan.id,fixed:true})
 const h=game.build(app.gameAPI())
 let t=0
 const frames=n=>{
  for(let i=0;i<n;i++){
   seen.labels=[];seen.main=[]
   app.clock(t);h.draw(t,.05);t+=.05
   assert.equal(saves,0)
  }
 }
 h.tap(300,210);while(!h.state.live&&t<10)frames(1);frames(1)
 assert(h.state.live)
 return {h,frames,game}
}
for(const zh of [false,true]){
 const marks=Array.from({length:36},(_,id)=>app.storyMark({tr:(a,b)=>zh?b:a},id))
 assert.equal(new Set(marks.map(m=>m.name)).size,36)
 for(const m of marks){
  m.draw(200,130,48,.12)
  if(zh)assert(!/[a-z]/i.test(m.name))
 }
}
for(const still of [false,true])for(const zh of [false,true]){
 const {h,frames}=play('find',{rich:true,still,zh})
 for(const wave of [0,1,2]){
  h.state.wave=wave;h.world.wave(wave)
  const {items,wants,spot}=seen.search()
  assert.equal(items.length,[27,32,34][wave])
  assert.equal(items[0],wants[0]);assert(wants[0].main)
  assert.deepEqual(wants.slice(1).map(x=>x.name),['green leaf','moon'])
  assert(!items.some(x=>x.name==='phone'))
  const marks=items.filter(x=>!x.main&&!x.own)
  assert.equal(new Set(marks.map(x=>x.name)).size,marks.length)
  assert(marks.every(x=>Number.isInteger(x.mark)))
  for(let n=0;n<25;n++){
   h.state.age=n*.25
   for(const q of items){
    const [x,y]=spot(q),r=q.size*.55
    assert(x>=r&&x<=600-r&&y>=52+r&&y<=304-r)
   }
  }
  const score=h.state.score
  h.tap(...spot(items[0]));frames(12)
  assert(items[0].found>0&&h.state.score>score)
  assert(seen.main.some(([x,y,size])=>x===46&&y===332&&size===32),'Recovered item stays visible')
 }
}
for(const rich of [false,true])for(const still of [true,false]){
 const {h,frames}=play('match',{rich,still})
 for(const wave of [0,1,2]){
  h.state.wave=wave;h.world.wave(wave)
  const deck=seen.deck(),pairs=wave?6:3
  assert.equal(deck.length,2*pairs)
  const unique=new Set(deck.map(q=>q.f))
  assert.equal(unique.size,pairs)
  assert.equal(new Set(deck.map(q=>q.f.d)).size,pairs)
  assert.equal([...unique].filter(f=>f.medal).length,pairs-(rich?3:1))
  assert(!deck.some(q=>q.f.n==='phone'))
  for(const face of unique){
   const two=deck.filter(q=>q.f===face)
   assert.equal(two.length,2);assert.equal(two[0].id,two[1].id)
  }
  seen.back=true;seen.parts=0;frames(42)
  assert(seen.parts>0,'A custom card back still paints')
  seen.back=false
  const score=h.state.score
  for(const q of deck.filter(q=>q.id===0))h.tap(q.x,q.y)
  assert(h.state.score>score)
 }
}
for(const still of [false,true]){
 const {h,frames}=play('merge',{still})
 assert(seen.labels.some(([title])=>title==='Goal  1/7'))
 assert(seen.main.some(([x,y,w])=>x===517&&y===139&&w===76))
 h.key(' ');frames(1)
 assert(seen.drop.blocked,'Suppress overlapping current and falling pieces')
 frames(16);assert(!seen.drop.blocked)
 for(let i=0;i<300;i++){h.bot(.05);frames(1)}
 assert(seen.drop.big>0)
 assert(seen.labels.some(([title])=>title==='Goal  '+(seen.drop.big+1)+'/7'))
 assert(h.state.score>0)
}
play('find',{legacy:true});assert(!seen.search().items.some(x=>x.mark!=null))
play('match',{legacy:true});assert(!seen.deck().some(q=>q.f.medal))
play('merge',{legacy:true});assert(!seen.labels.some(([title])=>title.includes('/7')))
// A genuine mismatch should delay the preview player for the flip animation
// only. The timer can cross zero between frames.
{
 const {h,frames}=play('match')
 frames(28)
 const cards=seen.deck(),a=cards[0],b=cards.find(q=>q.id!==a.id)
 h.tap(a.x,a.y);h.tap(b.x,b.y)
 assert(a.open&&b.open)
 frames(16);assert(!a.open&&!b.open)
 for(let i=0;i<65;i++){h.bot(.05);frames(1)}
 assert(h.state.hits>0,'Matching resumes after a mismatch')
}
// A fingertip landed on the glowing edge, outside the narrow column.
// The same horizontal error elsewhere should not earn a direct match.
for(const [legacy,y,aimed] of [[false,333,true],[false,206,false],[true,333,false]]){
 const {h}=play('merge',{legacy})
 const {balls,cur}=seen.drop
 assert.equal(cur,0)
 const target={x:300,y:333,n:0,t:1,vx:0,vy:0}
 balls.push(target);h.tap(316,y)
 assert.equal(balls.at(-1).target===target,aimed)
}
// Reproduce the fifth expert run in the archived seed 1047 sweep.
// It made 27 direct matches, then six spills dragged it below one star.
{
 app.seed(1376)
 const plan={id:17,mode:'catalog',play:'merge',edition:2,count:3,color:'red',actor:'none',
  scene:'park',title:'That day',place:'Home',name:'Cup',item:'cup',intro:'Remember this?',ending:'We laughed.',
  illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},
  challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
 const game=app.storyGame({id:17,fixed:true,body:'We kept the last cup at the park.',plan})
 const h=game.build(app.gameAPI()),s=h.state
 h.tap(300,200)
 for(let t=0;t<100&&s.phase!=='tally';t+=1/30){
  app.clock(t);if(s.live)h.bot(1/30)
  seen.labels=[];seen.main=[];h.draw(t,1/30)
 }
 assert.equal(s.phase,'tally')
 assert(s.hits>=20&&s.lost>0&&s.score>=455&&s.stars()>0,'Plenty of direct matches survive a spill')
}
console.log('Arcade pictures passed. Grounded search, thirty-six distinct seals, frame pairs, custom backs, goal progress, launch visibility, bilingual cues and old gifts.')
