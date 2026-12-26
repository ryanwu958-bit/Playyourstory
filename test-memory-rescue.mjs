// Run locally with node --test test-memory-rescue.mjs. All memories are synthetic.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {memoryRescue} from './memory-rescue.mjs'

const noop=()=>{}
function kit(item='key',event='I dropped my key on the platform',reply='You picked it up for me',options={}){
 const {helper='recipient',cause='drop',care=null,memory,name=item,zh=false}=options
 return {memory:memory||event+'. '+reply+'.',prop:noop,item,name,friendOf:['Mia','Leo'],zh,
   p:{edition:2,mode:'recover',item,name,recovery:{event,reply,helper,cause,care}}}
}
const coffee=()=>kit('coffee','I spilled coffee on my blue sleeve','You wiped my sleeve with a napkin',{cause:'spill'})
const joint=()=>kit('camera','我把相机忘在蓝色长椅上了','我们俩一起跑回去找回了相机',{cause:'lost',zh:true,name:'相机'})
const ring=()=>kit('ring','I dropped the ring on the tide line','You picked it up from under a shell and slipped it back into my palm')
const wind=()=>kit('scarf','A gust of wind blew your red scarf across the beach','I caught it and gave it back to you',{cause:'wind'})
const wrap=()=>kit('cookie','I dropped a cookie','You picked it up and wrapped it in paper',{care:{act:'wrap',source:'wrapped it in paper'}})
const mend=()=>kit('camera','I dropped my camera','You put the camera back together',{care:{act:'mend',source:'put the camera back together'}})
const globe=()=>kit('memento','slipped out of my pocket','wiped off the snow and handed it back',{
 name:'Snow globe',memory:'The blue glass snow globe slipped out of my pocket. You picked it up, wiped off the snow and handed it back.',
 care:{act:'wipe',source:'wiped off the snow'}})
const reverse=()=>kit('key','You dropped the green key on the platform','I picked it up before the doors closed')
const cases=[
 ['key',kit,['lift','handoff']],['reversed key',reverse,['lift','handoff']],['sleeve',coffee,['wipe']],
 ['wind',wind,['lift','handoff']],['ring under shell',ring,['uncover','lift','handoff']],['blue bench',joint,['lift']],
 ['paper',wrap,['lift','fold','handoff']],['pieces',mend,['lift','mend','handoff']],['snow globe',globe,['lift','wipe','handoff']]
]

function play(k=kit(),build=memoryRescue){
 const spec=build(k)
 assert.ok(spec,'missing game '+k.memory)
 assert.equal(spec.quiet,true)
 assert.equal(spec.noRush,true)
 assert.equal(spec.ownSet,true)
 assert.equal(spec.noBurst,true)
 assert.equal(spec.waves.length,1)
 let wins=0
 const taboo=()=>assert.fail('gentle recovery should never award or deduct points')
 const host={age:0,left:spec.waves[0],live:true,add:taboo,slip:taboo,bonus:taboo,finishWave(){wins++;host.left=0}}
 const world=spec.make(host)
 const status=world.status
 function frame(dt=.04){
  if(host.live){host.age+=dt;host.left-=dt;world.step(dt)}
 }
 function ready(){
  for(let i=0;i<100&&!status().ready&&!status().done;i++)frame()
  assert.ok(status().ready||status().done,'no active gesture')
  return status()
 }
 function next(){
  const {phase,from:a,to:b}=ready()
  world.tap(a.x,a.y)
  if(phase!=='wipe')world.move(b.x,b.y)
  world.up(b.x,b.y)
 }
 return {host,spec,world,frame,ready,next,status,wins:()=>wins}
}

test('only an edition two directed recovery can claim the new game',()=>{
 for(const change of [{edition:1},{edition:undefined},{chosenPlay:'recover'},{mode:'mishap'},{mode:'catalog'},{recovery:null}]){
  const k=kit();Object.assign(k.p,change);assert.equal(memoryRescue(k),null)
 }
 for(const bad of [undefined,null,{}, {...kit(),prop:null},{...kit(),memory:''}])assert.equal(memoryRescue(bad),null)
 for(const change of [{event:''},{reply:''},{helper:'stranger'},{cause:'wind'},{cause:'something'},{reply:'You caught the key'}]){
  const k=kit();Object.assign(k.p.recovery,change);assert.equal(memoryRescue(k),null)
 }
})

test('negated, intended, stale or missing rescues never produce an invented happy outcome',()=>{
 const invalid=[
  kit('key','dropped','picked it up',{memory:'I never dropped my key. You picked it up.'}),
  kit('key','dropped','picked it up',{memory:'I dropped my key. You never picked it up.'}),
  kit('key','dropped','picked it up',{memory:'If I dropped my key and you picked it up, would you remember?'}),
  kit('key','I dropped my key','You nearly picked it up'),
  kit('key','I dropped my key','You picked it up',{memory:'I dropped my key. You picked it up but never handed it back.'}),
  kit('key','I dropped my key','You went home'),
  kit('key','I dropped my key','I picked it up alone'),
  kit('key','I dropped my key','You picked it up',{memory:'You picked it up. I dropped my key.'}),
  kit('key','drop','You picked it up',{memory:'I dropped my key. You picked it up.'}),
  kit('coffee','I spilled coffee','You wiped your hands',{cause:'spill'}),
  kit('popcorn','I spilled popcorn','You wiped the floor',{cause:'spill'}),
  kit('camera','相机掉了','捡起了相机',{memory:'相机掉了。你没有捡起了相机。'}),
  kit('scarf','The wind felt cold in my scarf','You handed it back',{cause:'wind'}),
  kit('key','I dropped my key','You picked up the camera'),
  kit('key','I dropped my key','You picked flowers'),
  kit('key','I dropped my letter','You picked it up')
 ]
 for(const k of invalid)assert.equal(memoryRescue(k),null,k.memory)
})

test('a positive quoted clause still works after an earlier negated clause',()=>{
 const k=kit('key','dropped','you picked it up',{memory:'I never dropped the old key. I dropped the new key and you picked it up.'})
 assert.equal(memoryRescue(k)?.facts.helper,'recipient')
})

test('the direct object in the accident outranks nearby competing props',()=>{
 for(const item of ['ticket','glasses']){
  const memory='I had a ticket in one hand and my glasses in the other. I dropped the '+item+'. You picked '+(item==='ticket'?'it':'them')+' up.'
  const reply=memory.slice(memory.indexOf('You'))
  assert.equal(memoryRescue(kit(item,'dropped',reply,{memory}))?.facts.item,item)
  assert.equal(memoryRescue(kit(item==='ticket'?'glasses':'ticket','dropped',reply,{memory})),null)
 }
 const memory='We grilled chicken. You dropped the corn and I picked it up.'
 assert.equal(memoryRescue(kit('corn','dropped','picked it up',{memory})).facts.helper,'sender')
 assert.equal(memoryRescue(kit('chicken','dropped','picked it up',{memory})),null)
})

test('quoted helpers, color, surface and setting survive English, Chinese and Spanish inputs',()=>{
 const a=play(),b=play(reverse()),c=play(joint()),d=play(coffee())
 assert.equal(a.status().helper,'recipient')
 assert.equal(a.status().owner,'sender')
 assert.equal(a.status().setting,'station')
 assert.equal(b.status().helper,'sender')
 assert.equal(b.status().owner,'recipient')
 assert.equal(c.status().helper,'together')
 assert.equal(c.status().benchColor,'blue')
 assert.equal(c.status().setting,'park')
 assert.equal(c.status().end,'together')
 assert.match(c.spec.tip,/一起/)
 assert.equal(d.status().sleeveColor,'blue')
 assert.equal(d.status().surface,'sleeve')
 assert.equal(d.status().end,'wiped')
 assert.equal(play(ring()).status().cover,'shell')
 assert.equal(play(mend()).status().helper,'recipient','back together describes the object')
 const spanish=play(kit('coffee','Derramé café en mi manga','Tú limpiaste mi manga',{cause:'spill'}))
 assert.equal(spanish.status().surface,'sleeve')
 assert.equal(spanish.status().care,'wipe')
})

test('verified care is optional and remains bound to the affected object',()=>{
 const valid=play(globe())
 assert.equal(valid.status().care,'wipe')
 assert.match(valid.spec.goal,/snow/)
 for(const [act,source]of [['wipe','You wiped your hands'],['wipe','You never wiped it'],['wipe','You wiped the camera'],['wrap','You picked it up'],['mend','You fixed the phone']]){
  const k=globe();k.memory='The snow globe slipped out of my pocket. You picked it up. '+source+'.'
  k.p.recovery.reply='You picked it up';k.p.recovery.care={act,source}
  assert.deepEqual(play(k).status().actions,['lift','handoff'],source)
 }
 const k=kit('cookie','I dropped the cookie','You picked it up and wrapped it in a cloth')
 assert.equal(play(k).status().care,'wrap')
 assert.doesNotMatch(play(k).spec.goal,/paper/)
})

test('a separate joint cleaning gesture keeps its own actor between pickup and return',()=>{
 const k=kit('camera','I dropped my camera','You picked it up',{care:{act:'wipe',source:'we wiped it clean'},
  memory:'I dropped my camera. You picked it up. Then we wiped it clean.'})
 const p=play(k)
 assert.equal(p.ready().acting,'recipient');p.next()
 assert.equal(p.ready().acting,'together')
 for(let j=0;j<30&&p.ready().phase==='wipe';j++)p.next()
 assert.equal(p.ready().phase,'handoff')
 assert.equal(p.ready().acting,'recipient')
})

test('idle time and rejected taps never skip care, complete a wave or reset the scene',()=>{
 for(const make of [kit,coffee]){
  const p=play(make()),q=p.ready()
  for(let j=0;j<5400;j++){p.frame(1/60);p.world.tap(2,3);p.world.up(2,3)}
  assert.ok(p.host.left>0)
  assert.deepEqual(p.status(),q)
  assert.equal(p.wins(),0)
  p.host.live=false
  p.world.tap(q.from.x,q.from.y);p.world.up(q.to.x,q.to.y);p.world.key('Enter')
  assert.equal(p.status().phase,q.phase)
  assert.equal(p.status().marks,q.marks)
  p.host.live=true
  assert.equal(p.status().selected,false)
 }
})

test('bad drags, interruptions, wrong keys, and non-finite pointers are recoverable',()=>{
 const p=play(),w=p.world,{from:a,to:b}=p.ready()
 w.tap(b.x,b.y)
 assert.equal(p.status().selected,false)
 w.tap(a.x,a.y);w.move(b.x,b.y);w.cancel();w.up(b.x,b.y)
 assert.equal(p.status().phase,'lift')
 assert.equal(p.status().selected,false)
 w.tap(a.x,a.y);w.up(NaN,Infinity);w.tap(NaN,a.y)
 assert.equal(p.status().selected,false)
 w.tap(a.x,a.y);w.move(b.x,b.y);w.up(a.x,a.y)
 assert.equal(p.status().selected,true)
 assert.equal(p.status().phase,'lift')
 w.cancel();w.tap(a.x,a.y);w.move(0,0);w.up(0,0)
 assert.equal(p.status().selected,false)
 assert.equal(w.key('Escape'),false)
 w.key('ArrowUp');assert.equal(p.status().phase,'lift')
 w.key(' ');w.key('ArrowLeft');assert.equal(p.status().phase,'lift')
 w.key('ArrowUp');assert.equal(p.status().phase,'handoff')
 p.next();assert.equal(p.wins(),1)
 w.wave()
 assert.equal(p.status().phase,'incident')
 assert.equal(p.status().selected,false)
 assert.equal(p.ready().phase,'lift')
})

test('continuous wiping interpolates across quick swipes, single taps only clear nearby marks',()=>{
 const a=play(coffee()),b=play(coffee())
 const count=a.ready().marks;b.ready()
 a.world.tap(200,204);a.world.up(200,204)
 b.world.tap(200,204);b.world.move(400,204);b.world.up(400,204)
 assert.ok(a.status().marks>0)
 assert.ok(b.status().marks<a.status().marks)
 assert.ok(a.status().marks<=count)
 assert.equal(b.wins(),1)
})

for(const [title,make,expected]of cases)test(title+' works with drag, tap, keyboard and autoplay at either motion setting',()=>{
 for(const reducedMotion of [true,false])for(const method of ['drag','tap','keyboard','bot']){
  const p=play({...make(),reducedMotion}),w=p.world
  const seen=[],parts=new Set()
  assert.deepEqual(p.status().actions,expected)
  for(let j=0;j<420&&!p.status().done;j++){
   const state=p.ready()
   const {phase,from:a,to:b,arrow}=state
   if(seen.at(-1)!==phase)seen.push(phase)
   parts.add(phase+state.piece)
   if(method==='drag')p.next()
   if(method==='tap'){
    w.tap(a.x,a.y);w.up(a.x,a.y)
    if(phase!=='wipe'){assert.equal(p.status().selected,true);w.tap(b.x,b.y);w.up(b.x,b.y)}
   }
   if(method==='keyboard'){w.key('Enter');if(phase!=='wipe')w.key(arrow)}
   if(method==='bot')w.bot(.04)
   if(!p.status().done)p.frame()
  }
  assert.deepEqual(seen,expected)
  assert.equal(p.wins(),1,method)
  assert.ok(p.status().done)
  assert.equal(p.status().marks,0)
  if(expected.includes('fold'))assert.ok(parts.has('fold2'))
  if(expected.includes('mend'))assert.ok(parts.has('mend1'))
  w.tap(300,200);w.up(300,200);w.key('Enter');w.bot(.5);p.frame()
  assert.equal(p.wins(),1)
 }
})

function canvasSpy(){
 const trace=[]
 const context=new Proxy({createLinearGradient(){return {addColorStop:noop}}},{
  get:(self,key)=>key in self?self[key]:(...args)=>trace.push([key,...args])
 })
 return {trace,context}
}

test('serialized player paints both real pilots, lights the right helper and leaves state unchanged on review',()=>{
 for(const make of [kit,reverse,joint]){
  const {trace,context}=canvasSpy(),pilots=[],props=[]
  const build=Function('c','pilot','instant','return ('+memoryRescue.toString()+')')(context,(...a)=>pilots.push(a),true)
  const p=play({...make(),prop:(...a)=>props.push(a)},build)
  const q=p.ready()
  p.world.paint(1,.04)
  assert.equal(pilots.length,2)
  const recipient=pilots.find(a=>a.at(-1)===false),sender=pilots.find(a=>a.at(-1)===true)
  assert.ok(recipient[0]<sender[0])
  assert.equal(recipient[0]>180,q.helper!=='sender')
  assert.equal(sender[0]<420,q.helper!=='recipient')
  assert.equal(props.length,1)
  assert.ok(trace.some(a=>a[0]==='fillText'&&a[1]==='Mia'))
  assert.ok(trace.some(a=>a[0]==='fillText'&&a[1]==='Leo'))
  p.spec.cameo(1,false);p.spec.cameo(2,true);p.world.inspect()
  assert.deepEqual(p.status(),q)
 }
})

test('loaded art appears lazily, uses a single painted hero and only matching tools',()=>{
 const {trace,context}=canvasSpy(),stage={complete:false,naturalWidth:0}
 let napkins=0,unrelated=0,hero=0
 const k={...coffee(),stage,rescueCtx:context,prop:()=>hero++,bits:[{source:'towel',draw:()=>unrelated++},{source:'napkin',draw:()=>napkins++}]}
 const p=play(k);p.ready();p.world.paint(1,.04)
 assert.equal(trace.some(a=>a[0]==='drawImage'&&a[1]===stage),false)
 stage.complete=true;stage.naturalWidth=1200
 p.world.paint(1,.04)
 assert.ok(trace.some(a=>a[0]==='drawImage'&&a[1]===stage))
 assert.equal(hero,2);assert.equal(napkins,2);assert.equal(unrelated,0)
})

test('reduced motion removes idle movement from all rendered gestures',()=>{
 for(const [,make]of cases){
  const {trace,context}=canvasSpy()
  const p=play({...make(),reducedMotion:true,rescueCtx:context,prop:(...a)=>trace.push(['prop',...a])})
  for(let j=0;j<45&&!p.status().done;j++){
   p.ready()
   p.world.paint(0,0);const before=trace.splice(0)
   p.frame(.9);p.world.paint(.9,0)
   assert.deepEqual(trace.splice(0),before,p.status().phase)
   p.next()
  }
 }
})

test('a deliberate helper correction supersedes pronouns, without weakening object or negation checks',()=>{
 for(const actor of ['sender','recipient','together']){
  const k=kit()
  k.p.chosenHelper=k.p.recovery.helper=actor
  const game=play(k)
  assert.equal(game.status().helper,actor)
  assert.equal(game.ready().acting,actor)
  for(let j=0;j<5&&!game.status().done;j++)game.next()
  assert(game.status().done)
  const wrong={...k,item:'camera',name:'camera'}
  assert.equal(memoryRescue(wrong),null)
  const denied={...k,memory:'I never dropped my key on the platform. You picked it up for me.'}
  assert.equal(memoryRescue(denied),null)
 }
 const k=wrap()
 k.p.chosenHelper=k.p.recovery.helper='sender'
 assert.equal(play(k).status().careHelper,'sender')
 const paired=kit('cookie','I dropped a cookie','You picked it up and we wrapped it in paper',{care:{act:'wrap',source:'we wrapped it in paper'}})
 paired.p.chosenHelper=paired.p.recovery.helper='sender'
 const mixed=play(paired).status()
 assert.equal(mixed.helper,'sender')
 assert.equal(mixed.careHelper,'together')
 const spill=coffee()
 spill.p.chosenHelper=spill.p.recovery.helper='together'
 assert.equal(play(spill).ready().acting,'together')
})
test('A mitten rescued at a French Christmas market keeps its place and instructions',()=>{
 const k=kit('mitten','mon gant est tombé','Tu l’as ramassé pour moi',{name:'gant',memory:'Au marché de Noël, mon gant est tombé. Tu l’as ramassé pour moi.'})
 const game=memoryRescue(k)
 assert.equal(game.facts.setting,'market')
 assert.match(game.tip,/Fais glisser/)
 assert.match(game.goal,/Rends-le à Leo/)
 for(const x of ['In the kitchen','After we bought stock on the market','At the supermarket']){
  const g=memoryRescue(kit('key','I dropped my key','You picked it up',{memory:x+', I dropped my key. You picked it up.'}))
  assert.notEqual(g.facts.setting,'market')
  assert.match(g.tip,/Drag/)
 }
})
