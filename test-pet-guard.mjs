// Replays captured pre-composer proposals for compatibility. New generation is tested in test-composer.mjs.
// node build-stories.mjs && node test-pet-guard.mjs. Synthetic memories only,
// ephemeral SQLite, mocked responses and a drawing spy. No network or DOM.
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {replayRecordedDesign as design,petTheft,theftActor,validStory} from './scene-design.mjs'
import {petCircuitFacts} from './pet-circuit.mjs'
import {memories} from './tools/memory-cases.mjs'
import {fixture} from './tools/outcome-fixtures.mjs'

for(const [text,actor,outcome] of [
 ['The dog nearly swiped my chocolate chip cookie.','dog','missed'],
 ['Our cat tried to steal the waffle.','cat','unknown'],
 ["A dog tried to grab the wing but he didn't get it.",'dog','missed'],
 ['Our kitty tried to steal a cookie. She finally got it.','cat','stole'],
 ['Mi perrito Nilo casi robó la galleta.','dog','missed'],
 ['Mi gatita intentó robar una galleta.','cat','unknown'],
 ['Le chat Milo a failli voler le biscuit.','cat','missed'],
 ["Le chien a essayé de voler le biscuit mais il l'a pris.",'dog','stole'],
 ["La chatte a essayé de voler le biscuit mais elle ne l'a pas pris.",'cat','missed'],
 ['桌子底下的小狗差点偷走了最后一只虾。','dog','missed'],
 ['小貓叼走了最後一塊餅乾。','cat','stole']
]){
 const fact=petTheft(text)
 assert.equal(fact?.actor,actor,text)
 assert.equal(fact.outcome,outcome,text)
}
for(const text of [
 'The cat slept on my lap while we shared a waffle.',
 'If the dog stole a cookie, I’d chase it.',
 'The dog stole a picture of the waffle.',
 'The puppy stole the napkin beside the waffle.',
 'My cat and the dog stole a cookie.',
 'The dog stole the cookie. The cat stole one cookie.',
 'I dreamed my puppy stole the cookie.',
 'What if my dog stole a cookie?',
 'El gato no se llevó la galleta.',
 'Le chat en peluche a volé le biscuit.',
 '小狗想偷走最后一只虾。','小猫没有偷饼干。'
])assert.equal(petTheft(text),null,text)
assert.equal(petTheft('My dog stole the cookie.','waffle'),null)
assert.equal(petTheft('La gata blanca Lima robó la galleta.').tint,'white')
assert.equal(petTheft('Le chien noir Milo a volé le biscuit.').name,'Milo')
assert.equal(petTheft('My cat, Vale, almost stole a cookie.').name,'Vale')
assert.equal(petTheft('No cat slept on my lap. A dog stole the waffle.').sleeping,'')
assert.equal(petTheft('My dog stole two waffles.').single,false)
assert.equal(petTheft('My cat stole the last cookie.').single,true)
assert.equal(theftActor('La gata Lima intentó robar la galleta.','intentó robar'),'cat')
assert.equal(theftActor('La gata Lima intentó robar la galleta.','other action'),null)

const sample=id=>memories.find(x=>x.id===id)
for(const [id,took] of [['04a',false],['04b',true]]){
 const route=petCircuitFacts(sample(id).memory.replace('En el patio, la','La')+' La perseguí dos vueltas alrededor de la fuente.')
 assert.deepEqual([route.animal,route.petName,route.laps,route.landmark,route.carries,route.stole],['cat','Lima',2,'fountain',took?'cookie':'',took])
}
assert.equal(petCircuitFacts('The dog tried to take a cookie. He finally got it. I chased him around the tree.').carries,'cookie')
assert.equal(petCircuitFacts("Le chat Milo a essayé de voler le biscuit, mais il ne l'a pas pris. Je l'ai poursuivi deux fois autour de la table.").carries,'')

// Independently flip the director and the reviewer, then contradict both.
const origin='https://fixture.invalid',cases=['03a','03b','04a','04b','23b']
async function generate(row,mask){
 const f=structuredClone(fixture(row))
 const {actor}=f.draft,pet=f.review.illustration.culprit
 if(mask&1)f.draft.actor=actor==='cat'?'dog':'cat'
 if(mask&2)pet.outcome=pet.outcome==='stole'?'missed':'stole'
 if(mask===3)pet.name=''
 const slots={game_brief:f.brief,memory_scene:f.draft,game_challenger:{replacement:null},playtest:f.review,scene_finish:f.patch}
 const db=new DatabaseSync(':memory:')
 db.exec(readFileSync('orders.sql','utf8'))
 const env={PYS_OPENAI_KEY:'offline-fixture',STRIPE_MODE:'live',DB:{prepare(sql){
  const stmt=db.prepare(sql)
  return {bind:(...args)=>({first:async()=>stmt.get(...args),run:async()=>stmt.run(...args)})}
 }}}
 const old=globalThis.fetch,log=console.log,calls=[]
 try{
  console.log=()=>{}
  globalThis.fetch=async(_,options)=>{
   const request=JSON.parse(options.body),stage=request.text.format.name
   assert.equal(request.store,false)
   assert(Object.hasOwn(slots,stage))
   calls.push(stage)
   return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(slots[stage])}]}]})
  }
  const request=new Request(origin+'/api/scene',{method:'POST',headers:{origin,'content-type':'application/json','cf-connecting-ip':'fixture-'+row.id},body:JSON.stringify({memory:row.memory,consent:true})})
  const reply=await design(request,env,origin,r=>r.text())
  assert.equal(reply.status,200,row.id)
  assert(calls.includes('memory_scene')&&calls.includes('playtest'))
  const {plan}=await reply.json()
  assert(validStory(plan,plan.id))
  assert.equal(plan.mode,'guard')
  assert.equal(plan.actor,row.plan.actor)
  assert.equal(plan.illustration.culprit.outcome,row.plan['illustration.culprit.outcome'])
  assert.equal(plan.illustration.culprit.name,fixture(row).review.illustration.culprit.name)
  assert.doesNotMatch(plan.challenge.setup,/starred plate|看准金星/)
  return plan
 }finally{db.close();console.log=log;globalThis.fetch=old}
}

const seen={}
function reset(){for(const k of ['food','pets','faces','sleep','words','covers'])seen[k]=[]}
const noop=()=>{},gradient=()=>({addColorStop:noop})
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,fillText:m=>seen.words.push(m),measureText:t=>({width:String(t).length*8})},{get:(a,b)=>b in a?a[b]:noop})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(){
 const canvas={},ink=Object.create(ctx);ink.canvas=canvas;ink.getImageData=ink.createImageData=undefined
 canvas.getContext=()=>ink;return canvas
}}
let code=readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
function hook(mark,extra,before=false){
 assert(code.includes(mark),mark)
 code=code.replace(mark,()=>before?extra+mark:mark+extra)
}
hook('if(payload){\n d=payload;', "d.from='Leo';d.to='Mia';c=ctx;route={n:0};return {storyGame,gameAPI,sceneCue,clock(t){now=t}};",true)
hook('const prop=lead?castProp(lead.im,stamp.prop):stamp.prop','')
code=code.replace('const prop=lead?castProp(lead.im,stamp.prop):stamp.prop',
 'const actualProp=lead?castProp(lead.im,stamp.prop):stamp.prop,prop=(x,y,z,a)=>{seen.food.push({x,y,z});actualProp(x,y,z,a)}')
hook("function animal(x,y,s,kind,tint='brown',angle=0,blink=false){","seen.pets.push({x,y,kind});")
hook('function face(x,y,s,t,lean,look,happy){','seen.faces.push(thief);')
hook('function sleep(x,y,z,t,opt={}){','seen.sleep.push(opt.animal);')
hook('c.translate(plate,285-127*(1-z));','seen.covers.push(plate);')
reset()
const app=Function('document','ctx','requestAnimationFrame','seen',code+'\nreturn lantern(null,{})')(dom,ctx,noop,seen)
for(const id of cases){
 const row=sample(id)
 let plan
 for(let mask=0;mask<4;mask++)plan=await generate(row,mask)
 const {actor}=plan,took=plan.illustration.culprit.outcome==='stole'
 const bystander=id==='03a'?['cat']:id==='03b'?['dog']:[]
 const build=p=>app.storyGame({id:p.id,fixed:true,body:row.memory,plan:p})
 const card=build(plan)
 assert.equal(app.sceneCue(card),card.tip)
 if(id.startsWith('04'))assert.match(card.tip,/Toca a Lima/)
 const game=card.build(app.gameAPI())
 reset();card.cameo(1.6)
 assert.deepEqual(seen.faces,[actor])
 assert.deepEqual(seen.sleep,bystander)
 assert.equal(seen.food.length,1)
 assert.equal(seen.food[0].x,292)
 assert.equal(seen.covers.length,0)
 reset();card.preview()(5.1,.05,true)
 assert.deepEqual(seen.pets.map(p=>p.kind),[actor])
 assert.deepEqual(seen.sleep,bystander)
 assert.deepEqual(seen.food,[{x:300,y:245,z:69}])
 assert.equal(seen.words.length,0)
 if(id==='23b')assert(seen.pets[0].y>290)
 reset();card.cameo(2.55,true)
 assert.deepEqual(seen.faces,[actor])
 assert.deepEqual(seen.sleep,bystander)
 assert.equal(seen.food.length,1)
 assert(took?seen.food[0].x>400&&seen.food[0].z<70:seen.food[0].x<250)
 assert.equal(seen.covers.length,id.startsWith('04')?1:0)

 game.tap(300,200)
 let touched=false,runner=false
 for(let j=0;j<280;j++){
  reset();app.clock(j*.05);game.draw(j*.05,.05)
  if(!game.state.live)continue
  assert(seen.pets.length<=1,id+' cloned the pet')
  const food=seen.food.filter(p=>p.x!==32)
  assert.equal(food.length,1,id+' duplicated or lost the last snack')
  const target=seen.pets[0]
  if(!touched&&target&&[178,174,314,320].includes(target.y)){
   const before=game.state.score
   game.tap(target.x,target.y)
   assert(game.state.score>before)
   touched=true
  }else if(food[0].z<50&&target){
   const before=game.state.score
   game.world.key('4')
   assert(game.state.score>before)
   runner=true;break
  }
 }
 assert(touched&&runner,id+' missed a reachable control')
 const open=structuredClone(plan);open.illustration.culprit.outcome='unknown'
 reset();build(open).cameo(2.55,true)
 assert.equal(seen.food[0].x,292)
 assert.equal(seen.covers.length,0)
 const legacy=structuredClone(plan);delete legacy.edition
 const old=build(legacy).build(app.gameAPI())
 assert.equal(old.world.inspect,undefined)
 reset();old.world.paint(1,0)
 assert.equal(seen.food.filter(p=>p.z===37).length,9)
 const edit=build({...plan,actor:actor==='cat'?'dog':'cat'})
 assert.equal(edit.build(app.gameAPI()).world.inspect,undefined)
}
console.log('Pet guard: 20 offline designs, paired endings, real player captures, touch, keyboard and legacy scenes passed.')
