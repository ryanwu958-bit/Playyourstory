// Replays captured pre-composer proposals for compatibility. New generation is tested in test-composer.mjs.
// Run beside scene-design.mjs with node --test test-repair-scorch.mjs.
// All provider responses are fixed fixtures. No network connection is used.
import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {playableDraft,replayRecordedDesign as design,validStory} from './scene-design.mjs'

const scene={id:35,mode:'repair',scene:'studio',place:'studio',title:'Our camera',
 item:'camera',name:'camera',color:'red',actor:'none',count:1,intro:'Remember this?',ending:'Together again.',evidence:'camera'}
const intent=(memory,item='camera')=>playableDraft({...scene,item,name:item,evidence:item,ending:memory.split('. ').at(-1)},memory)?.plan.mode

test('a completed repair can name the pieces or the part',()=>{
 assert.equal(intent('The clasp on your guitar case broke. We put the two pieces back together on the studio floor.','guitar'),'repair')
 for(const action of ['We fitted the loose shutter back in.','We snapped the hinge back into place.','We put it back together.','You fixed it.']){
  assert.equal(intent('The red camera fell apart. '+action),'repair',action)
 }
 assert.equal(playableDraft({...scene,name:'相机',intro:'还记得吗？',evidence:'相机',ending:'你帮我修好了'},'相机坏了，你帮我修好了。')?.plan.mode,'repair')
})
test('avoid turning a wish, negation or unrelated object placement into a repair',()=>{
 for(const action of ['We never put the two pieces back together.','We almost fitted the shutter back in.',
  'I wanted to put the pieces back together.','I put the lens back in a bag.','We never fixed it.']){
  assert.notEqual(intent('The red camera fell apart. '+action),'repair',action)
 }
})

async function grill(last,scorch,base='We grilled chicken and corn. '){
 const origin='https://offline.invalid',db=new DatabaseSync(':memory:')
 db.exec(readFileSync(new URL('orders.sql',import.meta.url),'utf8'))
 const DB={prepare(sql){const s=db.prepare(sql);return {bind:(...args)=>({first:async()=>s.get(...args),run:async()=>s.run(...args)})}}}
 const memory=base+last,detail={source:'corn',item:'corn',color:'yellow',motion:'perch'}
 const messages={
  game_brief:{event:{trigger:'grilled',source:'chicken',reply:'',helper:'together',setting:'grill',cause:'drop',move:'grill',item:'chicken',name:'chicken',color:'brown'},
   anchors:['chicken'],pictures:[detail],mission:'Grill',play:'Grill',payoff:'Done',alternate:''},
  memory_scene:{...scene,id:130,title:'Grill',mode:'catalog',scene:'garden',place:'garden',name:'chicken',item:'chicken',color:'brown',ending:'We grilled chicken and corn.',evidence:'grilled'},
  game_challenger:{replacement:null},
  playtest:{challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Served.'},keep:[0],
   illustration:{light:'natural',sky:'clear',details:[detail],icon:null,scorch}},
  scene_finish:{}
 }
 const saved=globalThis.fetch,seen=[]
 try{
  globalThis.fetch=async(_url,options)=>{
   const key=JSON.parse(options.body).text.format.name
   seen.push(key)
   assert(Object.hasOwn(messages,key))
   return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(messages[key])}]}]})
  }
  const request=new Request(origin+'/api/scene',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({consent:true,memory})})
  const reply=await design(request,{DB,STRIPE_MODE:'live',PYS_OPENAI_KEY:'offline-fixture',PYS_SCENE_DAILY_LIMIT:'100'},origin,r=>r.text())
  assert.equal(reply.status,200)
  const {plan}=await reply.json()
  assert.ok(seen.includes('playtest'))
  assert.ok(validStory(plan,plan.id))
  assert.equal(plan.play,'simmer')
  return plan
 }finally{globalThis.fetch=saved;db.close()}
}

test('hold the menu order fixed while the burn follows the named dish',async()=>{
 for(const item of ['corn','chicken']){
  const source='burned the '+item,plan=await grill('You '+source+'.',{item,source})
  assert.equal(plan.item,'chicken')
  assert.ok(plan.illustration.details.some(x=>x.item==='corn'))
  assert.deepEqual(plan.illustration.scorch,{item,source})
  const old={...plan,id:130,play:null,challenge:{...plan.challenge,twist:'grill'}}
  assert.ok(validStory(old,old.id),'legacy grill plan remains valid')
 }
})
test('reject an invented, ambiguous, negated, wrong or non-food burn',async()=>{
 for(const [last,item,source] of [
  ['You burned the corn.','chicken','burned the corn'],
  ['You burned the first one.','corn','burned the first one'],
  ['You never burned the corn.','corn','burned the corn'],
  ['You almost burned the chicken.','chicken','burned the chicken'],
  ['You burned your hand on the corn.','corn','burned your hand on the corn'],
  ['You liked the chicken.','chicken','burned the chicken']
 ]){
  const plan=await grill(last,{item,source})
  assert.ok(!plan.illustration.scorch,last)
 }
})
