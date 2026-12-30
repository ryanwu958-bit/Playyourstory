// Replays captured pre-composer proposals for compatibility. New generation is tested in test-composer.mjs.
// Run beside scene-design.mjs. All provider operations are in-process fixtures.
import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {replayRecordedDesign as design,detailNeeded,narrativeLanguage} from './scene-design.mjs'

const fr='Je pense souvent à ce beau moment qu’on a passé ensemble.'
const es='Ese día contigo fue especial y no lo voy a olvidar.'
const ask=(memory,question='',ideas=[])=>detailNeeded({needed:'yes',question,ideas},memory,narrativeLanguage(memory))

test('fallback prompts and suggestions follow the question language',()=>{
 for(const [memory,question,idea] of [
  [fr,'Quel geste te rappelle ce moment ensemble ?',/bouchée/],
  [es,'¿Qué hicimos juntos aquel día?',/bocado/],
  ['我最想念的还是我们一起度过的那个晚上。','那天晚上，你们一起做了什么？',/留给/],
  ['二人の夏は最高でした。','その日、二人で何をしましたか？',/最後/],
  ['우리의 여행이 기억나요.','그날 무엇을 했나요?',/마지막/]
 ]){
  const result=ask(memory,question)
  assert.equal(result.question,question)
  assert.equal(result.ideas.length,3)
  assert.match(result.ideas[1],idea)
  assert.match(ask(memory,'<bad>').ideas[1],idea)
 }
 assert.match(ask(fr).question,/Quel/)
 assert.match(ask(es).question,/^¿/)
 assert.match(ask('On a train').question,/^What/)
 assert.match(ask('Paris','Quel détail de cette journée te reste ?').ideas[1],/bouchée/)
})

test('keep safe localized suggestions and filter mismatches, duplicates, links and machine prompts',()=>{
 const own='Je t’ai gardé la dernière crêpe.'
 const r=ask(fr,'What made the day special?',[own,own,'J’ai vu ChatGPT','We took the wrong train.','OpenAI','j’AI résumé notre rencontre','https://example.invalid'])
 assert.match(r.question,/Quel/)
 assert.deepEqual(r.ideas,[own])
 assert.equal(detailNeeded({needed:'yes'},fr,'',true),null)
 assert.equal(detailNeeded({needed:'no'},fr,''),null)
 const other=ask('У нас был чудесный день вместе.','Что вы делали в тот день?')
 assert.equal(other.question,'Что вы делали в тот день?')
 assert.deepEqual(other.ideas,[])
})

async function eventForwarded(trigger){
 const origin='https://fixtures.invalid',db=new DatabaseSync(':memory:')
 db.exec(readFileSync(new URL('orders.sql',import.meta.url),'utf8'))
 const DB={prepare(sql){const s=db.prepare(sql);return {bind:(...args)=>({first:async()=>s.get(...args),run:async()=>s.run(...args)})}}}
 const memory='Dans le train, j’ai coupé notre sandwich de travers et '+trigger+'.'
 const event={item:'sandwich',color:'brown',name:'sandwich',trigger,reply:'',source:'sandwich',helper:'recipient',cause:'drop',setting:'other',move:'share'}
 const messages={
  game_brief:{event,anchors:['sandwich'],pictures:[],mission:'Partager',play:'Partager',payoff:'Un repas',alternate:''},
  memory_scene:{id:76,title:'Sandwich',mode:'share',scene:'train',place:'train',name:'sandwich',item:'sandwich',color:'brown',actor:'none',count:1,intro:'Tu te souviens ?',ending:'Dans le train',evidence:'sandwich'},
  game_challenger:{replacement:null},
  playtest:{challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Encore une fois.',payoff:'Voilà.'},illustration:{light:'natural',sky:'clear',details:[],icon:null},sharing:{kind:'larger',who:'recipient'}},
  scene_finish:{}
 }
 const original=globalThis.fetch,seen=[]
 try{
  globalThis.fetch=async(_url,options)=>{
   const body=JSON.parse(options.body),name=body.text.format.name
   if(name==='memory_scene')seen.push(JSON.parse(body.input).brief?.event)
   return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(messages[name])}]}]})
  }
  const request=new Request(origin+'/api/scene',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({consent:true,memory})})
  await design(request,{DB,STRIPE_MODE:'live',PYS_OPENAI_KEY:'offline-fixture',PYS_SCENE_DAILY_LIMIT:'100'},origin,r=>r.text())
  assert(seen.length,'Worker did not reach the scene request')
  return seen[0]
 }finally{globalThis.fetch=original;db.close()}
}
test('pass exact contracted avoir evidence into the scene request',async()=>{
 for(const trigger of ['je t’ai donné la plus grosse part',"je t'ai donné la plus grosse part",'j’ai gardé une moitié']){
  const e=await eventForwarded(trigger)
  assert.equal(e?.trigger,trigger)
  assert.equal(e?.helper,'recipient')
 }
})
test('explicit machine names remain excluded even in an exact quote',async()=>{
 for(const trigger of ['je t’AI donné la plus grosse part','nous avons parlé de AI','je t’ai montré ChatGPT','je t’ai montré OpenAI']){
  assert.equal(await eventForwarded(trigger),undefined,trigger)
 }
})
