import assert from 'node:assert/strict'
import test from 'node:test'
import {memoryQuantity,stackVolumes} from './memory-quantity.mjs'

const kit=(memory,item='book')=>({p:{edition:2},memory,item,color:'blue'})
const facts=(memory,item)=>memoryQuantity(kit(memory,item),item?'herd':'stack')
const shelf='At the used bookstore, you stacked exactly four blue books on the counter to reach the shelf.'
const dogs='Both puppies escaped the garden. We herded the two dogs back through the gate and bolted it behind them.'
test('Counts are grounded in one relevant noun and a confirmed action',()=>{
 assert.equal(facts(shelf).count,4)
 assert.deepEqual(facts(dogs,'dog'),{count:2,bolted:true})
 assert.equal(facts('We guided three kittens into the barn.','cat').count,3)
 assert.equal(facts('We led both of our little dogs back inside.','dog').count,2)
 assert.equal(facts('我们在书店叠起了四本蓝色的书。').count,4)
 assert.equal(facts('三只小狗跑进了院子。','dog').count,3)
 for(const body of ['At 5 we stacked books at the counter.','We never stacked three books.','Two bookshelves held the stack.',
  'We stacked three books each.','We stacked three books at first. Then we stacked four books.',
  'We stacked six books but the tower collapsed.','We stacked four books and another book.','I browsed four books.', 'We stacked thirteen books.'])assert.equal(facts(body),null,body)
 for(const text of ['I read about two dogs.','Two puppies sat beside the gate.',
  'I almost herded the two dogs to the gate.', 'We led two dogs into the yard. One escaped again.'])assert.equal(facts(text,'dog'),null,text)
 assert.equal(memoryQuantity({...kit(shelf),p:{edition:1}},'stack'),null)
 assert.equal(memoryQuantity({...kit(shelf),p:{edition:2,chosenPlay:'stack'}},'stack'),null)
})
test('One through six books stay whole, including after a miss. No seventh object drops.',()=>{
 for(const count of [1,2,3,4,5,6])for(const reducedMotion of [true,false])for(const fps of [20,30,60]){
  let won=0,score=0,miss=0
  const q=stackVolumes({...kit(shelf),reducedMotion},{count}),s={assist:3,live:true,speed:.76,note(){},
   slip(){miss++},add:n=>{score+=n},finishWave(){won++;s.live=false}}
  const w=q.make(s)
  w.tap()
  for(let frame=0;frame<fps*q.waves[0]*.7&&s.live;frame++){
   const v=w.status()
   if(v.phase==='move'&&Math.abs(v.x-v.target)<12)w.key(' ')
   w.step(1/fps)
  }
  assert.equal(miss,1);assert.equal(won,1)
  w.tap();w.step(.05)
  assert.equal(w.status().stacked,count)
  assert(score>=q.goals[2])
 }
})
test('Match a pancake tower to the bottle when the height was actually the challenge',()=>{
 const challenge='We stacked pancakes as tall as the syrup bottle.'
 const read=memory=>memoryQuantity(kit(memory,'pancake'),'stack')
 assert.deepEqual(read(challenge),{syrup:true,count:6,explicit:false})
 assert.equal(read('We piled four pancakes level with the bottle of maple syrup.').count,4)
 assert.equal(read('我们把五块松饼叠到和糖浆瓶一样高。').count,5)
 for(const text of ['We flipped the pancakes as high as the syrup bottle.','We took a photo of a stack of pancakes and a syrup bottle.',
  'We never stacked pancakes as tall as the syrup bottle.','We stacked eight pancakes as high as the syrup bottle.',
  'We stacked pancakes as tall as the syrup bottle. They fell over.', 'We could only see the pancake stack on the syrup bottle.']){
  assert.equal(read(text),null,text)
 }
 const k=kit(challenge,'pancake')
 for(const count of [3,4,5,6,7])for(const fps of [20,30,60]){
  let win=0,points=0
  const tower=stackVolumes(k,{count,syrup:true}),s={live:true,speed:1,note(){},slip(){},finishWave(){win++;s.live=false},add(n){points+=n}}
  const run=tower.make(s)
  assert.equal(tower.id,'breakfastStack')
  assert.match(tower.tip,/syrup bottle/)
  for(let j=0;j<fps*45&&!win;j++){run.bot();run.step(1/fps)}
  assert.equal(run.status().stacked,count)
  assert.equal(win,1)
  assert(points>=tower.goals[0])
 }
})
