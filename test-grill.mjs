// Run locally with node test-grill.mjs. The player can use these exact
// functions in the offline bundle, with no generated assets or network.
import assert from 'node:assert/strict'
import test from 'node:test'
import {fixedGrillFacts,fixedGrill} from './memory-grill.mjs'
const read=Function('return '+fixedGrillFacts.toString())()
const make=Function('fixedGrillFacts','return '+fixedGrill.toString())(read)
const fixture='运动会后我们在操场烤了两根玉米，没有烤肉。'
const positive=[
 ['On our third anniversary we grilled two steaks with our five friends.','steak',2,'en'],
 ['We grilled two ears of corn with three friends.','corn',2,'en'],
 [fixture,'corn',2,'zh'],
 ['操場上，我們烤了兩根玉米，沒有烤肉。','corn',2,'zh'],
 ['下午三点，我们把一根玉米放在烤架上。','corn',1,'zh'],
 ['那天操场有120人，我们烤了３根玉米。','corn',3,'zh'],
 ['他们没有烤肉，只烤了两根玉米。','corn',2,'zh'],
 ['我的生日那天我们烤了三块牛排。','steak',3,'zh'],
 ['我们在海边烤了四只大虾。','shrimp',4,'zh'],
 ['妈妈在院子里烤了三条鱼。','fish',3,'zh'],
 ['我们用炭火烤了五个汉堡。','burger',5,'zh'],
 ['我们烤了五串羊肉串。','skewer',5,'zh'],
 ['我们烤好了两只鸡腿。','chicken',2,'zh'],
 ['我们烤了一根热狗。','hotdog',1,'zh'],
 ['After the track meet, we grilled two ears of corn. No meat.','corn',2,'en'],
 ['We grilled exactly one corn cob at the lake.','corn',1,'en'],
 ['I roasted three ears of sweet corn over a campfire.','corn',3,'en'],
 ['At 4, the five of us put two cobs of corn on the grill.','corn',2,'en'],
 ['We grilled four corn cobs in 2 minutes.','corn',4,'en'],
 ['I grilled 3 burgers for our four friends.','burger',3,'en'],
 ['We grilled one steak on the balcony.','steak',1,'en'],
 ['I grilled two chicken drumsticks.','chicken',2,'en'],
 ['We grilled 5 shrimp but no meat.','shrimp',5,'en'],
 ['I cooked four whole fish over the coals.','fish',4,'en'],
 ['We grilled three hot dogs.','hotdog',3,'en'],
 ['We barbecued two skewers.','skewer',2,'en'],
 ['Nous avons grillé deux épis de maïs.','corn',2,'fr'],
 ['Nous avons fait griller trois steaks.','steak',3,'fr'],
 ['Asamos dos mazorcas de maíz.','corn',2,'es'],
 ['Asaste cuatro gambas en la parrilla.','shrimp',4,'es']
]
const negative=[
 'We grilled two steaks and asparagus.', 'We grilled two corn cobs and three peppers.',
 'We grilled 2 corn cobs and then a third.', 'We grilled two burgers twice.',
 'I saw an ad for grilling two corn cobs.', 'We grilled two hot dog buns.', 'We grilled three fish sticks.',
 '我烤了两根玉米和三根豆角。','我们烤了两根玉米，又加了一根。','你烤了两根玉米色蜡烛。',
 'Nous avons grillé deux steaks et trois saucisses.', 'Asamos dos hamburguesas y tres salchichas.',
 'Casi asamos dos hamburguesas.', 'Nous avons failli griller deux steaks.',
 'We grilled corn for three friends.', 'Two of us grilled corn.', 'In 1993 we grilled corn.',
 'We grilled corn for two hours.', 'Three minutes later I flipped the corn on the grill.',
 'We grilled two plates of corn.', 'We ate two grilled corn cobs.', 'I found two corn cobs by the barbecue.',
 'I grilled two friends about their burgers.', 'We grilled two corn cobs each.', 'We almost grilled two corn cobs.',
 'We never grilled two ears of corn.', 'We planned to grill two ears of corn.', 'I dreamed of grilling four steaks.',
 'We grilled two corn cobs and three burgers.', 'I grilled two burgers and steaks.', 'We grilled two ears of corn and more.',
 'We grilled two steaks and burned one.', 'We grilled two burgers. You dropped both.', 'We grilled 6 burgers.',
 'We grilled 0 burgers.', 'We grilled 2 or 3 burgers.', 'We grilled 23 burgers.', 'We grilled four skewers in the oven.',
 'We grilled two burgers. I grilled two burgers.', 'I ate two shrimp in hot pot by the grill.',
 '周末我们去吃了两根烤玉米。','运动会后我们两个人在操场烤玉米。','我们烤玉米烤了两次。','他在烧烤店买了两根玉米。',
 '我们烤了两个小时，玉米还没熟。','我们没有烤两根玉米。','没烤玉米，吃了两根玉米。','本想烤两根玉米。',
 '我们想烤两根玉米。','我们烤了六根玉米。','我们烤了十二根玉米。','我们烤了两盘玉米。','我们烤了两根玉米和三块牛排。',
 '我们烤了两根玉米，烤焦了。','我们烤了两根玉米。另一根掉到地上了。','我们每人烤了两根玉米。','我们在烤箱里烤了两根玉米。','我们在火锅旁烤了两根玉米。',
 'Nous n’avons pas grillé deux épis de maïs.', 'No asamos dos mazorcas de maíz.', 'No comimos tres hamburguesas a la parrilla.'
]
function kit(memory=fixture,edits={}){
 const item=read(memory)?.item
 return {memory,item,p:{edition:2,play:'simmer'},prop(){},...edits}
}
test('Counts bind to a single food and a completed grilling action',()=>{
 for(const [s,item,count,lang] of positive){
  const f=read(s)
  assert.ok(f,s)
  assert.deepEqual([f.item,f.count,f.lang],[item,count,lang],s)
  assert.equal(make(kit(s)).facts.count,count)
 }
 assert.equal(read(fixture).field,true)
 for(const s of negative)assert.equal(read(s),null,s)
 for(const value of [null,undefined,{},''])assert.equal(read(value),null)
})
test('Respect the selected activity, explicit scorch and asset identity',()=>{
 for(const p of [{edition:1},{play:'catch'},{chosenPlay:'simmer'},{illustration:{scorch:{item:'corn'}}}])assert.equal(make({...kit(),p:{...kit().p,...p}}),null)
 for(const edits of [{item:'chicken'},{grillMemory(){}}])assert.equal(make(kit(fixture,edits)),null)
 assert.equal(make(kit('We grilled two steaks.',{prop:null})),null)
})
function setup(s,reducedMotion,assist=0){
 const spec=make(kit(s,{reducedMotion}))
 const state={score:0,age:0,left:Math.round(spec.waves[0]*(assist>=3?.7:1)),live:true,assist,
  add(points){this.score+=points;this.awards++},finishWave(){this.finished++;this.left=0},awards:0,finished:0}
 return {spec,state,w:spec.make(state)}
}
test('One batch. Every piece turns once and reaches its plate once',()=>{
 for(const [m,item,count] of positive)for(const reduced of [false,true])for(const assist of [0,3])for(const mode of ['tap','keys','space','bot']){
  const {spec,state,w}=setup(m,reduced,assist)
  assert.equal(spec.id,'fixedGrill')
  let prev=0,wait=0
  for(let j=0;state.left>0&&j<1800;j++){
   const old=w.status()
   if(mode==='bot')w.bot(.05)
   else if(wait<=0){
    const index=old.pieces.findIndex(q=>q.ready&&q.progress>=.69)
    if(index!==-1){
     const piece=old.pieces[index]
     if(mode==='tap')w.tap(piece.x,piece.y)
     else assert.ok(w.key(mode==='space'?' ':String(index+1)))
     wait=.16
    }
   }
   state.age+=.05;state.left-=.05;w.step(.05);wait-=.05
   const current=w.status()
   assert.equal(current.pieces.length,count);assert.equal(current.item,item)
   assert.ok(current.served>=prev&&current.served<=count)
   assert.equal(current.served,current.pieces.filter(q=>q.side===2).length)
   if(current.served<count)assert.equal(state.score,0,'no partial-batch win')
   prev=current.served
  }
  assert.equal(w.status().served,count,m+' '+mode)
  assert.equal(state.awards,1);assert.equal(state.finished,1)
  assert.ok(state.score>=spec.goals[0])
  for(let k=0;k<5;k++){w.key('1');w.tap(300,150);w.step(.06)}
  assert.equal(state.awards,1);assert.equal(state.finished,1)
 }
})
test('An idle, paused, interrupted or mistimed game never substitutes a fresh portion',()=>{
 const {w,state}=setup(fixture,false)
 const first=w.status().pieces[0]
 w.tap(first.x,first.y);assert.equal(w.status().miss,1)
 w.key('0');w.key('9');w.key(' ');w.tap(NaN,199);w.tap(210,305);w.step(0)
 assert.equal(w.status().served,0);assert.equal(state.score,0)
 const before=w.status()
 state.live=false
 for(let j=0;j<100;j++){w.step(.05);w.key('1');w.tap(210,154)}
 assert.deepEqual(w.status(),before)
 state.live=true
 for(let j=0;j<410;j++)w.step(.05)
 assert.equal(w.status().served,0);assert.equal(state.awards,0)
})
test('Late last input still counts before the platter animation finishes',()=>{
 const {w,state}=setup('We grilled one ear of corn.',false)
 for(let i=0;i<400;i++){
  if(w.status().pieces[0].ready){
   if(w.status().pieces[0].side===1)state.left=.008
   w.key('1');if(w.status().complete)break
  }
  w.step(.05)
 }
 assert.equal(w.status().served,1)
 assert.equal(state.awards,1);assert.equal(state.finished,0)
})
test('The painter draws exactly the selected portions in intro, game and ending',()=>{
 const noop=()=>{}
 const canvas=new Proxy({depth:0,save(){this.depth++},restore(){this.depth--}},{get:(o,k)=>k in o?o[k]:noop})
 let drawings=0
 const q=make(kit('We grilled three burgers.',{grillCtx:canvas,prop(){drawings++}}))
 const world=q.make({live:true,left:20})
 for(const paint of [()=>q.cameo(1.5),()=>world.paint(1,.04),()=>world.inspect('play'),()=>q.cameo(2,true)]){
  drawings=0;paint();assert.equal(drawings,3);assert.equal(canvas.depth,0)
 }
})
