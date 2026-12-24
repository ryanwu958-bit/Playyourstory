// No external requests or account credentials required.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import worker from './worker.js'
const site='https://playyourstory.org'
const calls=[],limits=[]
const env={PYS_OPENAI_KEY:'mock',PYS_MATCH_LIMIT:{async limit(input){limits.push(input);return {success:true}}}}
async function invoke(body,vars=env,origin=site,host=site){
  const r=await worker.fetch(new Request(host+'/api/match',{method:body===undefined?'GET':'POST',
    body:JSON.stringify(body),headers:{origin,'Content-Type':'application/json'}}),vars)
  assert.match(r.headers.get('cache-control'),/no-store/)
  return [r.status,await r.json()]
}
const ask={consent:true,memory:'Rain cancelled tennis so we split strawberry ice cream.'}
const pick={id:72,title:'Strawberry ice cream in the rain'}
let answer=pick
globalThis.fetch=async(url,init)=>{
  assert.equal(url,'https://api.openai.com/v1/responses')
  const data=JSON.parse(init.body)
  calls.push(data)
  assert.deepEqual(JSON.parse(data.input),{memory:ask.memory})
  assert.equal(data.store,false)
  assert.equal(data.text.format.strict,true)
  if(answer==='offline')throw Error('Network')
  if(answer==='limit')return new Response('timeout',{status:429})
  const content=answer==='refusal'?[{type:'refusal'}]:[{type:'output_text',text:JSON.stringify(answer)}]
  return Response.json({status:'completed',output:[{type:'reasoning'},{type:'message',role:'assistant',content}]})
}
assert.deepEqual(await invoke(undefined,{}),[200,{enabled:false}])
assert.deepEqual(await invoke(),[200,{enabled:true}])
assert.equal((await invoke(ask,env,site,'https://other.example'))[0],503)
assert.equal((await invoke(ask,env,'https://other.example'))[0],403)
assert.equal((await invoke(ask,{}))[0],503)
for(const b of [{memory:'test'},{...ask,photo:'x'},{...ask,letter:'hi'},{...ask,consent:false},{...ask,memory:' '},{...ask,memory:'a'.repeat(1101)},null]){
 assert.equal((await invoke(b))[0],400)
}
assert.equal((await invoke(ask,{...env,PYS_MATCH_LIMIT:{limit:()=>({success:false})}}))[0],429)
assert.equal(calls.length,0)
assert.deepEqual(await invoke(ask),[200,pick])
assert.deepEqual(limits.map(l=>l.delta),[5,1])
const source=readFileSync('dist/pixel-flight.js','utf8')
const doc={getElementById:()=>({addEventListener(){}}),addEventListener(){}}
const studio=new Function('document','requestAnimationFrame',source+'\nreturn lantern(null,{})')(doc,()=>{})
for(const g of studio.games)assert(calls[0].instructions.includes('\n'+g.id+' '+g.title+' | '))
for(answer of ['limit','refusal','offline',{id:206,title:'bad'},{id:0,title:'<img>'},{id:1,title:'x'.repeat(49)},{id:'72',title:'bad'},{id:-1,title:''},null]){
 assert.deepEqual(await invoke(ask),[503,{enabled:false}])
}
console.log('Passed consent, scope, catalog, isolated requests, limits, response validation and provider failures (mock).')
