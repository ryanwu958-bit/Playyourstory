import assert from 'node:assert/strict'
import test from 'node:test'
import {rememberedAttempt} from './memory-attempts.mjs'

const missed='At the boardwalk claw machine we spent our last coin trying for the pink cat. It slipped back into the pile. We went home empty-handed.'
const won='We put a coin into the claw machine at the bowling alley. You won the green frog on the first try, our only prize.'
const dry='We entered the fishing contest on the canal. Not a single fish bit all afternoon. We finished dead last.'
const release='At the pond I caught exactly one little fish. You helped me unhook it and we let it swim away.'
const memories=[missed,won,dry,release]
const noop=()=>{}
const cases=(memory,still=false,other={})=>{
 const mode=/claw|crane|arcade|娃娃/.test(memory)?'claw':'fish'
 return rememberedAttempt({memory,name:'Prize',item:mode==='fish'?'fish':'cat',prop:noop,reducedMotion:still,p:{edition:2},...other},mode)
}
test('Story outcomes survive a successful turn, including empty-handed visits',()=>{
 for(const [text,outcome] of [[missed,'slipped'],[won,'won'],[dry,'no-bite'],[release,'released'],['At the arcade we won nothing in the claw machine.','empty'],
  ['在娃娃机上一次也没抓到。','empty'],['在娃娃机前，我终于抓到了小熊。','won'],['我们去钓鱼，一直没有鱼咬钩。','no-bite'],
  ['在湖边，我钓到了一条小鱼。我们把它放回水里。','released']])assert.equal(cases(text)?.facts.outcome,outcome,text)
 assert(cases(won).facts.first);assert(cases(missed).facts.lastCoin);assert(cases(dry).facts.lastPlace)
 for(const text of ['We almost won a prize on the claw machine.','I wished the claw machine had worked.','The claw machine was next to us.',
  'At the arcade we got a coin.','At the arcade I won the pink cat. You won another one.',
  'We went fishing. No bites until we caught a trout.','I caught one fish then another one.',
  'At the canal we fished all day.', 'I dreamed I caught one fish.','At the arcade you won the lottery.'])assert.equal(cases(text),null,text)
 for(const memory of memories)for(const p of [{},{edition:1},{edition:2,chosenPlay:true}])assert.equal(cases(memory,false,{p}),null)
})
function play(memory,how,{fps=30,assist=0,still=false}={}){
 let score=0,finishes=0
 const spec=cases(memory,still),dt=1/fps
 const s={assist,age:0,live:true,note:noop,add:n=>{score+=n},finishWave(){finishes++;s.live=false}}
 const scene=spec.make(s),time=spec.waves[0]*(assist>2?.7:assist>1?.85:1)
 let last=-1,grabbing=false
 for(let i=0;i<fps*time&&s.live;i++){
  s.age+=dt
  const a=scene.status()
  if(how==='bot')scene.bot(dt)
  if(how==='cancel'){
   scene.tap(a.goalX||a.target,225);scene.cancel();scene.up(250,225)
  }
  if(how==='tap'||how==='key'){
   const key=how==='key'
   const press=()=>{if(key)scene.key(' ');else {scene.tap(300,310);scene.up()}}
   if(a.phase==='aim'){
    if(a.aligned&&Math.abs(a.tipX-a.goalX)<8){
     if(key)scene.key('Enter');else if(grabbing)scene.up()
    }else if(key){
     if(s.age-last>.14&&Math.abs(a.target-a.goalX)>6){scene.key(a.target<a.goalX?'ArrowRight':'ArrowLeft');last=s.age}
    }else if(!grabbing){scene.tap(140,144);scene.move(a.goalX,180);grabbing=true}
   }else if(a.phase==='grip'&&Math.abs(a.meter-a.at)<.05)press()
   else if(a.phase==='cast'&&Math.abs(a.x-a.target)<=a.radius*.35)press()
   else if(a.phase==='drift'&&s.age-last>.13){
    if(key){if(Math.abs(a.target-a.x)>7)scene.key(a.x<a.target?'ArrowRight':'ArrowLeft')}
    else{scene.tap(a.x,244);scene.move(a.target,244);scene.up()}
    last=s.age
   }
  }
  scene.step(dt)
 }
 const q=scene.status(),active=['bot','tap','key'].includes(how)
 assert.equal(finishes,active?1:0,[memory,how,fps,assist,still,JSON.stringify(q)].join(' '))
 assert.equal(active,score>=spec.goals[0])
 if(!active)return
 for(let i=0;i<4;i++){scene.tap(99,24);scene.step(dt);scene.key(' ');scene.bot(dt)}
 assert.equal(finishes,1)
 assert.equal(q.phase,'done')
 if(spec.id==='oneCoin'){
  assert.equal(q.coins,1);assert.equal(q.prizes,memory===won?1:0)
 }else{
  assert.equal(q.cast,memory===dry?3:1);assert.equal(q.landed,memory===dry?0:1)
  assert.equal(q.bites,q.landed);assert.equal(q.released,memory===release)
 }
}
test('Drag, keyboard and demo can complete all four scenes, through the shortest retry',()=>{
 for(const memory of memories)for(const how of ['tap','key','bot']){
  for(const fps of [20,24,30,60])for(const assist of [0,1,2,3])for(const still of [true,false])play(memory,how,{fps,assist,still})
 }
})
test('No prize or star for waiting, cancelled crane drops or the first cast by itself',()=>{
 for(const text of memories)play(text,'idle')
 for(const text of [missed,won])play(text,'cancel')
 for(const memory of [dry,release]){
  const scene=cases(memory).make({live:true,add:assert.fail,note:noop,finishWave:assert.fail})
  for(let i=0;i<900;i++){
   const a=scene.status()
   if(a.phase==='cast'&&Math.abs(a.x-a.target)<6)scene.key('Enter')
   scene.step(1/30)
  }
  assert.equal(scene.status().cast,0)
 }
})
