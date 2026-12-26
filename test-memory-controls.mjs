// Run after node build-stories.mjs. No network, browser or real memories.
// Exercise the bundled dispatch, gift codec, live touch handlers and chapters.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {playAs} from './scene-editor.mjs'
import {validStory,storySchema} from './scene-design.mjs'
import {stepMechanic} from './memory-play.mjs'
const read=name=>readFileSync('.wrangler/story/dist/'+name,'utf8')
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
let source=read('pixel-flight.js')
const noop=()=>{},gradient=()=>({addColorStop:noop})
let depth=0
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:String(t).length*10}),save(){depth++},restore(){assert(--depth>=0)}},
 {get:(o,k)=>k in o?o[k]:(...args)=>{for(const arg of args)if(typeof arg==='number')assert(Number.isFinite(arg),String(k))}})
const dom={getElementById:()=>({addEventListener:noop}),addEventListener:noop,createElement(tag){
 assert.equal(tag,'canvas')
 const canvas={},ink=Object.create(ctx)
 ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined;canvas.getContext=()=>ink
 return canvas
}}
// Only observe the selected game, its score, and the controls drawn on the
// latest frame. The simulated player sends pointer events, never bot commands.
const log=[],seen={}
const replace=(a,b)=>{assert.equal(source.split(a).length,2,a);source=source.replace(a,()=>b)}
const before=(a,b)=>replace(a,b+a)
before(' function begin(){if(phase===\'ready\')', 'observe(spec.id,k.item,k.action,k.color,s);')
before('// The path still to draw, as a dotted line', 'seen.line=pts.slice(at).map(p=>p.slice());')
before('castSprites.fly(x,y,s,pose,dir,alt)','seen.pilots?.push({x,y,alt});')
before('const cup=(o,alpha)=>{', 'if(g)seen.glass={level:g.level,line:g.line,poured:g.poured};')
const start=source.indexOf(' function pos(e,r=cv.getBoundingClientRect())')
const end=source.indexOf(' onKey=e=>',start)
assert(start>=0&&end>start)
const events=source.slice(start,end)
before('if(payload){\n d=payload;',`{
 c=ctx;d.to="Mia";d.from="Leo";route={n:0}
 return {game:storyGame,validStory,gameAPI,clock(t){now=t},motion(on){instant=on},
 touch(g,handler,bounds){
  const cv={getBoundingClientRect:()=>bounds,setPointerCapture(){}},wake=()=>{},timed=true,fingers=[]
  let paused=false,over=false,pressed=null,lastPoint=null,painted=true
  `+events+`
  return cv
 }}
}`)
const app=new Function('ctx','document','requestAnimationFrame','observe','seen','Image',source+'\nreturn lantern(null,{})')(
 ctx,dom,noop,(id,item,action,color,s)=>log.push({id,item,action,color,s}),seen,class {})
const base={edition:2,id:17,mode:'catch',play:null,count:3,color:'red',actor:'none',scene:'park',title:'That day',place:'Home',name:'Cup',item:'cup',
 intro:'Remember this?',ending:'We laughed.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},
 challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
const game=(plan,body)=>app.game({id:plan.id,fixed:true,body,plan})
async function received(plan,body){
 const stop={id:plan.id,body,plan,place:''}
 const gift={to:'Mia',from:'Leo',place:1,pet:0,suit:0,tone:0,item:0,joke:'',note:'For you.',stops:[stop,stop,stop]}
 const decoded=await links.decode(await links.encode(gift))
 return decoded.stops[0]
}
function dispatch(plan,body){
 assert(validStory(plan,plan.id)&&app.validStory(plan,plan.id))
 const g=game(plan,body);log.length=0
 g.build(app.gameAPI())
 return log[0]?.id
}
const chase='Our dog stole a cookie. We chased him around the yellow chair twice, then sat down laughing.'
assert.equal(dispatch(base,chase),'petCircuit')
const ways=playAs(base)
assert.equal(ways.length,31)
for(const [kind] of ways){
 const plan=playAs(base,kind)
 assert.equal(dispatch(plan,chase),kind,'an explicit '+kind+' is still playable with the same words')
 assert.equal(plan.chosenPlay,kind)
 assert.equal(dispatch(playAs(plan,'trace'),chase),'trace')
 assert(!validStory({...plan,chosenPlay:'bad'},plan.id))
}
assert(!Object.hasOwn(storySchema(true,true).properties,'chosenPlay'),'not a model output field')
assert(!validStory({...base,chosenPlay:'catch',mode:'guard',actor:'dog'},17))
const selected=playAs(base,'row'),saved=await received(selected,chase)
assert.deepEqual(saved.plan,selected);assert.equal(dispatch(saved.plan,saved.body),'row')
const old=structuredClone(base);delete old.edition
assert(!Object.hasOwn(playAs(old,'find'),'chosenPlay'))
assert(!validStory({...old,chosenPlay:'catch'},17))
assert(!validStory({...base,chosenPlay:'row'},17))
const cases=[
 ['Find the camera','I found the camera and took a photo.','find'],
 ['Carry the photo','I carried the photo to you.','balance'],
 ['Find the tower','We found the tower and built a snowman.','find'],
 ['Find the sign','I found the sign.','find'],
 ['Find the tennis ball','We found the tennis ball in the garden.','find'],
 ['Find the front row','We found the front row.','find'],
 ['Take a photo','I left the camera in the car.','beat'],
 ['Row the boat','We sat in the front row.','beat'],
 ['Stack the books','We left a stack of books.','beat'],
 ['Take a photo','We never took a picture.','beat'],
 ['Pour the tea','We did not take any photos, then poured tea.','pour'],
 ['Take a photo','I took your picture.','snap'],
 ['Shoot a picture','We shot a picture.','snap'],
 ['Water the basil','I watered the basil.','tend'],
 ['Toss the ball','We tossed the ball.','aim'],
 ['Play tennis','You played tennis.','rally'],
 ['Row the boat','We paddled a canoe.','row'],
 ['跳过水坑','我们跳过了水坑。','dash'],
 ['倒茶','我们没有拍照，然后倒茶。','pour'],
 ['拍照','我们拍照了。','snap']
]
for(const [action,memory,kind] of cases)assert.equal(stepMechanic({action,gesture:'time'},memory,'beat'),kind,action+' / '+memory)
for(const gesture of ['share','mend'])assert.equal(stepMechanic({gesture,action:'Take a photo'},'We took a photo.',gesture),gesture)

const steps=[
 {item:'map',name:'Map',color:'white',gesture:'guide',action:'Trace the map'},
 {item:'boat',name:'Boat',color:'blue',gesture:'guide',action:'Row the boat'},
 {item:'cup',name:'Tea',color:'brown',gesture:'time',action:'Pour the tea'}
]
const plan={...base,mode:'sequence',item:'map',name:'Map',color:'white',
 sequence:{version:2,objective:'From the map to the tea.',steps}}
const text='I traced the map. We rowed the boat and poured tea when we arrived.'
const sequence=await received(plan,text)
assert.deepEqual(sequence.plan,plan)
assert.deepEqual(playAs(plan),[])
// A generic demo timeout used to restart the first chapter indefinitely.
// Watch a full cycle at phone frame rates, then seek each chapter with
// the same offscreen render entry point used by the composition review.
for(const n of [2,3]){
 const p={...plan,sequence:{...plan.sequence,steps:steps.slice(0,n)}}
 const stage='data:image/jpeg;base64,/9j/test'
 const g=app.game({id:p.id,fixed:true,body:text,plan:p,stage,stageOf:text})
 assert.equal(g.stageArt?.src,stage);assert.equal(g.stageArt,g.kit.stage)
 assert.equal(g.chapterTips.length,n)
 for(const hint of g.chapterTips)assert(typeof hint==='string'&&hint.length>3&&g.goal.includes(hint))
 const ids=['step0trace','step1row','step2pour'].slice(0,n)
 app.motion(false);log.length=0
 const demo=g.preview()
 for(let frame=0;frame<20*28;frame++){app.clock(frame/20);demo(frame/20,.05)}
 assert.deepEqual(log.slice(0,n+1).map(q=>q.id),[...ids,ids[0]])
 assert.equal(depth,0)
 const seek=g.preview()
 for(let j=0;j<n;j++){
  seek(5.1,.05,true,j)
  assert.equal(log.at(-1).id,ids[j]);assert(log.at(-1).s.age>2)
  assert.equal(depth,0)
 }
 app.motion(true);log.length=0
 g.preview()(0,0)
 assert.equal(log.length,1);assert.equal(log[0].id,ids[0]);assert(log[0].s.age>2)
}
app.motion(false)
assert.equal(dispatch({...plan,color:'pink'},text),'step0trace')
assert.equal(log[0].color,'pink')
assert.equal(dispatch(playAs({...base,color:'green'},'pour'),text),'pour')
assert.equal(log[0].color,'green')
function exercise(width,fps,instant,idle=false){
 app.motion(instant)
 const g=game(sequence.plan,sequence.body)
 let wins=0,mark=null
 log.length=0
 const h=g.build(app.gameAPI({win(){wins++},result:r=>mark=r}))
 const box={left:13,top:29,width,height:width*.6}
 const cv=app.touch(g,h,box)
 const point=([x,y])=>({clientX:Math.round(box.left+x*width/600),clientY:Math.round(box.top+y*box.height/360)})
 const pointer=(type,xy,samples=[],id=1)=>cv['on'+type]({type,button:0,pointerId:id,pointerType:'touch',preventDefault:noop,
  ...point(xy),getCoalescedEvents:()=>samples.map(point)})
 let trace=0,alternate=0,last=-9,held=false,interrupted=false
 const dt=1/fps
 for(let frame=0;frame<(idle?90:125)*fps&&!wins;frame++){
  const time=frame*dt;app.clock(time);h.draw(time,dt);assert.equal(depth,0)
  const {id,s}=log.at(-1)
  if(idle||s.phase!=='play')continue
  if(id.endsWith('trace')&&time-last>.85){
   const path=seen.line
   pointer('pointerdown',path[0])
   if(!interrupted){
    pointer('pointerdown',[40,40],[],2);pointer('pointercancel',path[0])
    interrupted=true;last=time;continue
   }
   pointer('pointermove',path.at(-1),path.slice(1))
   pointer('pointerup',path.at(-1));last=time;trace++
  }else if(id.endsWith('row')&&time-last>.43){
   const p=[alternate++%2?455:145,224]
   pointer('pointerdown',p);pointer('pointerup',p);last=time
  }else if(id.endsWith('pour')){
   const q=seen.glass
   if(!q.poured&&!held){pointer('pointerdown',[300,237]);held=true}
   else if(held&&q.level>=q.line-.078){pointer('pointerup',[302,235]);held=false}
  }
 }
 if(idle){assert.equal(wins,0);assert.equal(log.length,1);return}
 assert.equal(wins,1,JSON.stringify({width,fps,instant,steps:log.map(x=>[x.id,x.s.score,x.s.assist])}))
 assert.deepEqual(log.map(q=>q.id),['step0trace','step1row','step2pour'])
 assert.deepEqual(log.map(q=>q.item),steps.map(q=>q.item))
 assert.deepEqual(log.map(q=>q.action),steps.map(q=>q.action))
 assert.deepEqual(log.map(q=>q.color),steps.map(q=>q.color))
 assert(log.every(q=>q.s.hits>0&&q.s.stars()>=1))
 assert(trace>0&&alternate>0&&interrupted&&mark.stars>0&&mark.score>0)
}
exercise(320,20,false);exercise(390,30,true);exercise(720,60,false);exercise(360,20,false,true)
console.log('31 explicit choices, '+cases.length+' action checks, gift round trips and three touch sizes passed.')

// Verify actual poses in the lane fallback after correcting a joint role.
// Old unmarked joint plans still use their original waiting character.
for(const chosen of [false,true]){
 const recovery={event:'I dropped my key',reply:'You found it',cause:'drop',helper:'together'}
 const p={...base,mode:'recover',item:'key',name:'Key',recovery,...(chosen?{chosenHelper:'together'}:{})}
 app.motion(false);log.length=0
 const g=game(p,'I misplaced my keys.'),h=g.build(app.gameAPI())
 assert.equal(log[0].id,'recover')
 let t=0
 const frame=()=>{seen.pilots=[];app.clock(t+=.04);h.draw(t,.04);assert.equal(depth,0)}
 h.tap(300,180)
 for(let n=0;n<240&&log[0].s.phase!=='play';n++)frame()
 assert.equal(log[0].s.phase,'play')
 frame()
 const pair=()=>Object.fromEntries(seen.pilots.map(({x,y,alt})=>[String(alt),{x,y}]))
 const at=pair()
 assert(at.true&&at.false)
 assert(h.key('ArrowUp'))
 for(let n=0;n<5;n++)frame()
 const after=pair()
 assert(after.false.y<at.false.y-15)
 if(chosen){
  assert(after.true.y<at.true.y-15)
  assert.equal(after.true.y,after.false.y)
  assert(after.true.x<after.false.x)
 }else assert.equal(after.true.y,at.true.y)
}
delete seen.pilots
