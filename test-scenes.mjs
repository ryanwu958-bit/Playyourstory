// Run on Node 24. No network, real credentials or production rows.
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {design,validStory,storySchema,narrativeLanguage} from './scene-design.mjs'

const origin='https://playyourstory.org'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('orders.sql','utf8'))
const DB={prepare(sql){
 const stmt=db.prepare(sql)
 return {bind(...args){return {first:async()=>stmt.get(...args),run:async()=>stmt.run(...args)}}}
}}
const env={DB,STRIPE_MODE:'live',PYS_OPENAI_KEY:'test-credential'}
const memory='After twenty minutes trying to win the green frog in Kyoto we missed the train.'
const example={title:'Our Kyoto frog',id:136,mode:'claw',scene:'station',item:'frog',color:'green',actor:'none',place:'Kyoto',name:'Green frog',intro:'Twenty minutes for a frog.',ending:'we missed the train.',count:1}
const good={...example,evidence:'the green frog'}
const ask={consent:true,memory}
const challenge={pace:'steady',rounds:3,twist:'drift',setup:'One last chance?',payoff:'Frog delivered!'}
const illustration={light:'dusk',sky:'stars',details:[],icon:null}
let firstPass
let ip=1,bytes=0,requests=0,fixture=[good],seen
async function send(body=ask,options={}){
 const request=new Request((options.host||origin)+'/api/scene',{method:options.method||'POST',headers:{origin:options.origin||origin,'Content-Type':options.type||'application/json','cf-connecting-ip':options.ip||'test-'+(ip++)},body:options.method==='GET'?undefined:JSON.stringify(body)})
 const res=await design(request,options.env||env,origin,r=>r.text())
 assert.match(res.headers.get('cache-control'),/no-store/)
 return [res.status,await res.json()]
}
globalThis.fetch=async (url,opts)=>{
 requests++
 seen={url,opts,body:JSON.parse(opts.body)}
 bytes+=Buffer.byteLength(opts.body)
 if(seen.body.text.format.name==='playtest'){
  const data=JSON.parse(seen.body.input)
  assert.deepEqual(Object.keys(data),['memory','draft'])
  assert(!data.draft.evidence)
  assert.equal(seen.body.store,false)
  const stageNotes={place:data.draft.place,targetColor:data.draft.color,objective:data.draft.sequence?.objective||''}
  const text=JSON.stringify({stageNotes,challenge,illustration:{...illustration,details:[{source:'Not in the memory',item:'book',color:'blue',motion:'perch'}]},gestures:[]})
  return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text}]}]})
 }
 firstPass=seen
 let p=fixture[0]
 if(fixture.length>1)fixture.shift()
 if(p==='failure')throw Error('connection failed')
 if(p==='busy')return Response.json({error:'untrusted'},{status:429})
 if(p==='incomplete')return Response.json({status:'incomplete'})
 const content=p==='decline'?[{type:'refusal'}]:[{type:'output_text',text:JSON.stringify(p)}]
 return Response.json({status:'completed',output:[{type:'reasoning'},{type:'message',role:'assistant',content}]})
}
assert.deepEqual(await send(ask,{method:'GET'}),[200,{enabled:true}])
assert.deepEqual(await send(ask,{method:'GET',env:{}}),[200,{enabled:false}])
for(const o of [{env:{}},{host:'https://preview.example'},{origin:'https://example.com'},{type:'text/plain'},{env:{...env,STRIPE_MODE:'off'}}])assert.notEqual((await send(ask,o))[0],200)
for(const b of [{...ask,photo:'test'},{...ask,consent:false},{...ask,otherStop:'x'},{...ask,letter:'test'},{...ask,memory:'x'.repeat(1101)},{memory},null,{},[]])assert.equal((await send(b))[0],400)
assert.equal(requests,0)
assert.deepEqual(await send(),[200,{plan:{...example,challenge,illustration}}])
assert.equal(requests,2)
assert.equal(seen.url,'https://api.openai.com/v1/responses')
assert.equal(seen.opts.redirect,'manual')
assert.equal(seen.body.store,false)
assert.equal(seen.body.text.format.strict,true)
assert.deepEqual(JSON.parse(firstPass.body.input),{memory})
assert(!seen.body.instructions.includes(memory))
for(const [bad,expected] of [['incomplete',503],['failure',503],['busy',429],['decline',422],[{...good,id:-1},422],[{...good,id:206},422],[{...good,count:99},422],[{...good,title:'<script>'},422],[{...good,intro:'Only 7727 attempts!'},422],[{...good,scene:'arbitrary'},422],[{...good,extra:1},422],[{...good,evidence:'red balloon'},422]]){
 fixture=[bad]
 assert.equal((await send())[0],expected)
}
const wrong={...good,title:'La última papa frita en el café',intro:'Una mano en la mesa.',ending:'La papa frita se acabó.'}
fixture=[wrong,good]
const n=requests
assert.equal((await send())[0],200)
assert.equal(requests,n+3)
assert.equal(narrativeLanguage('你错过了去京都的末班车。'),'Chinese')
assert.equal(narrativeLanguage(memory),'English')
const trip='We found the red umbrella, carried your letter through the rain and caught the last train with seconds to spare.'
const quest={...example,mode:'sequence',id:49,count:3,item:'umbrella',name:'Red umbrella',color:'red',scene:'platform',title:'Seconds to spare',place:'The station',intro:'Can you keep the letter dry?',ending:'The rain stopped.',sequence:{objective:'Bring the letter to the train.',steps:[
 {item:'umbrella',color:'red',name:'Red umbrella',gesture:'collect',action:'Find the red umbrella'},
 {item:'letter',color:'white',name:'Letter',gesture:'guide',action:'Carry the letter through the rain'},
 {item:'ticket',color:'blue',name:'Ticket',gesture:'time',action:'Catch the last train'}
]}}
fixture=[{...quest,evidence:'with seconds to spare'}]
const [code,answer]=await send({memory:trip,consent:true})
assert.equal(code,200)
assert.equal(answer.plan.ending,'with seconds to spare')
assert.deepEqual(answer.plan.sequence,quest.sequence)
for(const invalid of [q=>q.steps.pop()&&q.steps.pop(),q=>q.steps.push(q.steps[2]),q=>q.steps[1].item='umbrella',q=>q.steps[0].gesture='script',q=>q.steps[2].action='<b>tap</b>',q=>q.steps[0].url='example',q=>q.objective='w'.repeat(65)]){
 const plan=structuredClone(quest)
 invalid(plan.sequence)
 assert.equal(validStory(plan,plan.id),false)
}
assert.equal(validStory({...quest,sequence:null},49),false)
assert.equal(validStory({...example,sequence:null},136),true)
assert.equal(validStory({...example,sequence:quest.sequence},136),false)
fixture=[good]
const limited={ip:'throttled'}
for(const delta of [{pace:'hyper'},{rounds:7},{payoff:'<script>'},{twist:'unknown'}]){
 assert.equal(validStory({...example,challenge:{...challenge,...delta},illustration},example.id),false)
}
assert.equal(validStory({...example,challenge,illustration:{...illustration,icon:{source:'frog',rows:['invalid']}}},example.id),false)
for(let j=0;j<12;j++)assert.equal((await send(ask,limited))[0],200)
const prior=requests
assert.equal((await send(ask,limited))[0],429)
assert.equal((await send(ask,{env:{...env,PYS_SCENE_DAILY_LIMIT:'1'}}))[0],429)
assert.equal(requests,prior)
assert(!JSON.stringify(db.prepare('SELECT * FROM gift_rate').all()).match(/throttled|Kyoto|green frog|test-credential/))
assert(validStory(example,136))
assert(!validStory(example,0))
assert.equal(storySchema().properties.evidence,undefined)
console.log('Scene privacy, language, validation, retry, daily and visitor limits passed',requests,'mock calls',Math.round(bytes/requests),'bytes per request')
