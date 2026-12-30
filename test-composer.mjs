// Offline tests of the same HTTP entry point that the deployed Worker uses.
// Only synthetic inputs. The Responses and Images API transports are local fakes.
import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {samples} from './tools/score-fixtures.mjs'
import {design,validStory,storySchema} from './scene-design.mjs'
import {composerFormats} from './memory-composer.mjs'

const origin='https://fixtures.invalid'
const ok=answer=>Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(answer)}]}]})
function script([memory,plan]){
 const {score,title,intro,scene,place,ending,illustration:{light,sky,pose}}=plan
 const program={score,title,intro,scene,place,ending,light,sky,pose}
 const facts={kind:score.tone==='tender'?'quiet':'event',pivot:score.beats[0].source,resolution:score.beats.at(-1).source,
  essentials:score.objects.map(o=>o.source),setting:null,contrast:null,question:null}
 return {memory,facts,program}
}
async function submit({sample=samples[0],body={},override={},limit=100,production=design}={}){
 const db=new DatabaseSync(':memory:')
 db.exec(readFileSync('orders.sql','utf8'))
 const DB={prepare:q=>{const x=db.prepare(q);return {bind:(...a)=>({first:async()=>x.get(...a),run:async()=>x.run(...a)})}}}
 const {memory,facts,program}=script(sample)
 const calls=[],answers={scene_evidence:facts,memory_program:program,scene_judgement:{choice:0,issues:[],correction:null},...override}
 const previous=globalThis.fetch
 let problem
 globalThis.fetch=async(url,o)=>{
  try{
   const sent=JSON.parse(o.body)
   if(url.endsWith('images/generations')){
    calls.push(sent)
    return Response.json({data:[{b64_json:'/9j/'+'A'.repeat(400)}]})
   }
   assert.equal(url,'https://api.openai.com/v1/responses')
   assert.equal(sent.store,false)
   assert.equal(sent.text.format.strict,true)
   const {name,schema}=sent.text.format
   const input=JSON.parse(sent.input)
   assert.equal(input.memory,memory)
   assert(!sent.instructions.includes(memory))
   const i=calls.filter(q=>q.name===name).length
   calls.push({name,input,schema,model:sent.model,effort:sent.reasoning.effort})
   assert(Object.hasOwn(answers,name),'unexpected call '+name)
   const handler=answers[name],value=typeof handler==='function'?await handler(input,i):handler
   return value instanceof Response?value:ok(value)
  }catch(e){problem=e;throw e}
 }
 try{
  const data={consent:true,memory,...body}
  const req=new Request(origin+'/api/scene',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':'fixture'},body:JSON.stringify(data)})
  const r=await production(req,{DB,PYS_OPENAI_KEY:'offline-fixture',STRIPE_MODE:'live',PYS_MODEL:'gpt-6.2-astra',PYS_SCENE_DAILY_LIMIT:String(limit)},origin,r=>r.text())
  if(problem)throw problem
  return {status:r.status,calls,reply:await r.json(),model:r.headers.get('X-Scene-Model')}
 }finally{globalThis.fetch=previous;db.close()}
}
test('production Worker has no game selector and composes each memory from verified actions',async()=>{
 const bundled=await import('./.wrangler/story/scene-design.mjs')
 for(const sample of samples){
  const {status,calls,reply,model}=await submit({sample,production:bundled.design,body:{avoid:[{id:0,mode:'composed'}]}})
  assert.equal(status,200,JSON.stringify(reply))
  assert.equal(model,'gpt-6.2-astra')
  assert.deepEqual(calls.map(c=>c.name),['scene_evidence','memory_program','memory_program','scene_judgement'])
  for(const call of calls)assert.equal(call.effort,'medium')
  assert.deepEqual(reply.plan,sample[1])
  assert(validStory(reply.plan,0))
  assert.equal(calls[3].input.candidates.length,2)
  assert(!JSON.stringify(calls[1].schema).includes('catalog'))
  assert(!Object.hasOwn(calls[1].schema.properties,'id'))
 }
})
test('all new schemas are closed records with all fields required',()=>{
 function inspect(s){
  if(s.properties){assert.equal(s.additionalProperties,false);assert.deepEqual(s.required,Object.keys(s.properties));Object.values(s.properties).forEach(inspect)}
  if(s.items)inspect(s.items)
  if(s.anyOf)s.anyOf.forEach(inspect)
 }
 for(const {schema} of Object.values(composerFormats(storySchema)))inspect(schema)
})
test('neither invalid output nor a service outage activates a stock or quiet game',async()=>{
 const {program}=script(samples[0])
 for(const corrupt of [
  p=>({...p,id:130,mode:'catalog',play:'simmer'}),
  p=>({...p,mode:'vigil'}),p=>({...p,ending:'We went to the moon.'}),
  p=>{p.score.beats[1].target=4},p=>{p.score.beats[0].count=3},
  p=>{p.score.objects[1].rows[0]='<script>'},p=>{p.score.objects[2].source='zebra'},
  p=>{p.score.objects[2].item='cat'},p=>{p.score.beats[0].action='Play today at www.example.com'},
  p=>{p.score.objects.splice(1,1);p.score.beats[1].subject=0;p.score.beats[1].target=-1;p.score.beats[2].subject=1;p.score.beats[2].target=0},
  p=>{p.score.beats.forEach(b=>b.control='carry')},
  p=>{p.score.beats[2].source=p.score.beats[1].source},
  p=>{p.score.beats[0].subject=2},p=>{p.score.beats[2].who='invented'},
  p=>{p.score.objects[0].external='data:text/plain,not-a-sprite'}
 ]){
  const copy=structuredClone(program)
  const {reply,calls,status}=await submit({override:{memory_program:corrupt(copy)||copy}})
  assert.equal(status,503,corrupt.toString())
  assert.equal(reply.plan,undefined)
  assert.equal(calls.at(-1).name,'memory_program')
  assert(calls.at(-1).input.feedback.issues.length)
 }
 const down=await submit({override:{memory_program:()=>new Response('{}',{status:503})}})
 assert.equal(down.status,503);assert(!down.reply.plan)
 const quota=await submit({limit:2})
 assert.equal(quota.status,429);assert.equal(quota.reply.reason,'daily')
 assert.equal(quota.calls.length,2)
})
test('one focused revision, judged independently, and no rejected draft on failure',async()=>{
 const {program}=script(samples[0])
 const verdict=(_,i)=>i?{choice:0,issues:[],correction:null}:{choice:-1,issues:['agency'],correction:'The recipient moves the plate.'}
 const fixed=await submit({override:{memory_program:(v,i)=>{
  const p=structuredClone(program)
  if(i<2)p.score.beats[1].who='sender'
  else assert(v.feedback.issues.includes('The recipient moves the plate.'))
  return p
 },scene_judgement:verdict}})
 assert.equal(fixed.calls.length,6)
 assert.deepEqual(fixed.reply.plan,samples[0][1])
 const declined=await submit({override:{scene_judgement:{choice:-1,issues:['ending'],correction:'Missing the dog.'}}})
 assert.equal(declined.status,503);assert(!declined.reply.plan)
 const wrong=await submit({override:{scene_judgement:{choice:1,issues:['agency'],correction:null}}})
 assert(!wrong.reply.plan)
})
test('the judge can prefer an independent alternative and admit a single valid candidate',async()=>{
 const {program}=script(samples[0])
 const one=await submit({override:{memory_program:(_,i)=>i?program:{id:10,mode:'catalog'}}})
 assert.equal(one.calls.at(-1).input.candidates.length,1)
 assert.deepEqual(one.reply.plan,samples[0][1])
 const other=await submit({override:{memory_program:(_,i)=>i?{...program,title:'The blue plate'}:program,scene_judgement:{choice:1,issues:[],correction:null}}})
 assert.equal(other.reply.plan.title,'The blue plate')
})
test('detail questions, invalid input and artist isolation',async()=>{
 const thin=await submit({override:{scene_evidence:{kind:'detail',question:'What happened at the barbecue?'}}})
 assert(thin.reply.question&&!thin.reply.plan&&thin.calls.length===1)
 for(const body of [{consent:false},{plan:{}},{replay:true},{action:'catalog'},{letter:'Other text'},{subjects:['other']},{action:'backdrop',play:'composed',subjects:['<img>']}]){
  const invalid=await submit({body})
  assert.equal(invalid.status,400);assert.equal(invalid.calls.length,0)
 }
 const picture=await submit({body:{action:'backdrop',play:'composed',setting:'garden',subjects:['chicken','blue plate','dog']}})
 assert.equal(picture.status,200)
 assert.equal(picture.calls[0].quality,'high')
 assert.match(picture.calls[0].prompt,/EXCLUSION/)
 const cast=await submit({body:{action:'cast',play:'composed',object:'chicken',subjects:['chicken','blue plate','dog'],setting:'garden'},override:{
  cast_memory:{main:{name:'chicken',look:'browned drumstick'},things:[{name:'blue plate',look:'blue ceramic rim'},{name:'fries',look:'thin'}],decor:[],parts:[],air:'none',bother:null}
 }})
 assert.deepEqual(cast.reply.cast.things.map(q=>q.name),['blue plate'])
})
