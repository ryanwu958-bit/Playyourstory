// Replays captured pre-composer proposals for compatibility. New generation is tested in test-composer.mjs.
// Offline audit. Every provider response is fabricated here and checked against
// the live Worker request schema. No transport function or API credentials enter.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {fixture} from './outcome-fixtures.mjs'
import {memories} from './memory-cases.mjs'
import {score,actionOf} from './memory-score.mjs'
import {replayRecordedDesign as design,validStory} from '../scene-design.mjs'

const url=path=>new URL(path,import.meta.url)
export const fingerprint=path=>createHash('sha256').update(readFileSync(url(path))).digest('hex')
const origin='https://audit.invalid'
const successes=['game_brief','memory_scene','game_challenger','playtest','scene_finish']
function conforms(v,s,path='output'){
 if(s.anyOf){
  const misses=[]
  for(const variant of s.anyOf){
   try{conforms(v,variant,path);return}catch(e){misses.push(e.message)}
  }
  throw Error(path+' failed variants '+misses.join(' or '))
 }
 if(s.type==='null'){assert.equal(v,null,path);return}
 if(s.type==='object'){
  assert(v&&typeof v==='object'&&!Array.isArray(v),path+' is not a record')
  for(const field of s.required||[])assert(Object.hasOwn(v,field),path+' lacks '+field)
  for(const [field,t]of Object.entries(v)){
   assert(Object.hasOwn(s.properties,field),path+' unexpected '+field)
   conforms(t,s.properties[field],path+'.'+field)
  }
  return
 }
 if(s.type==='array'){
  assert(Array.isArray(v)&&v.length>=(s.minItems||0)&&v.length<=(s.maxItems??Infinity),path+' array length')
  v.forEach((a,i)=>conforms(a,s.items,path+'['+i+']'))
  return
 }
 if(s.type==='integer'){assert(Number.isInteger(v)&&v>=(s.minimum??-Infinity)&&v<=(s.maximum??Infinity),path+' integer');return}
 if(s.type==='string'){
  assert(typeof v==='string'&&v.length>=(s.minLength||0)&&v.length<=(s.maxLength??Infinity),path+' string length')
  if(s.enum)assert(s.enum.includes(v),path+' not in vocabulary')
  return
 }
 throw Error('unexpected schema type '+s.type)
}

function control(f){
 if(f.question)return {question:f.question}
 const {evidence,...draft}=structuredClone(f.draft)
 const {challenge,illustration,sharing,care,decoration}=structuredClone(f.review)
 if(sharing)challenge.twist='portion'
 if(draft.id===130&&draft.mode==='catalog')challenge.twist='grill'
 if(care)draft.recovery.care=care
 if(decoration)draft.kitchen.decoration=decoration
 return {plan:{...draft,challenge,illustration,sharing,edition:2}}
}

function memoryDB(){
 const db=new DatabaseSync(':memory:')
 db.exec(readFileSync(url('../orders.sql'),'utf8'))
 return {close:()=>db.close(),prepare(sql){
  const stmt=db.prepare(sql)
  return {bind:(...args)=>({first:async()=>stmt.get(...args),run:async()=>stmt.run(...args)})}
 }}
}

// The mock is process-global for the duration of the batch.
let busy=false
export async function workerAudit({edges=false}={}){
 if(busy)throw Error('Run one offline batch at a time')
 busy=true
 try{
  const rows=edges?(await import('./memory-edge-cases.mjs')).memories:memories
  return await batch(rows)
 }finally{busy=false}
}
async function batch(rows){
 const db=memoryDB(),records=[],problems=[],counts={}
 const env={DB:db,PYS_SCENE_DAILY_LIMIT:'1200',PYS_OPENAI_KEY:'offline-fixture',STRIPE_MODE:'live'}
 let active
 const transport=globalThis.fetch,log=console.log
 try{
  console.log=()=>{}
  globalThis.fetch=async (request,options)=>{
   try{
    assert.equal(request,'https://api.openai.com/v1/responses')
    assert.equal(options.method,'POST')
    assert.equal(options.redirect,'manual')
    const payload=JSON.parse(options.body)
    assert.equal(payload.store,false)
    const {name,schema}=payload.text.format
    assert(successes.includes(name),'Unexpected operation '+name)
    const input=JSON.parse(payload.input)
    assert.equal(input.memory,active.memory)
    const {brief,draft,review,patch}=active.fixture
    const value={game_brief:brief,memory_scene:draft,game_challenger:{replacement:null},playtest:review,scene_finish:patch}[name]
    conforms(value,schema,active.id+' '+name)
    counts[name]=(counts[name]||0)+1
    active.calls.push(name)
    if(name==='memory_scene')active.eventAccepted=!!input.brief?.event&&Object.entries(brief.event||{}).every(([field,value])=>input.brief.event[field]===value)
    if(name==='playtest'){
     const {suggestedDetails,...p}=input.draft
     active.directed={plan:p}
    }
    if(name==='scene_finish')active.reviewed={plan:input.draft}
    return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(value)}]}]})
   }catch(error){
    problems.push(error.message)
    throw error
   }
  }
  for(const {id,memory,locale,proposal}of rows){
   const f=fixture({id,memory,locale},proposal)
   active={id,memory,locale,fixture:f,calls:[],control:control(f),eventProposed:!!f.brief.event}
   const request=new Request(origin+'/api/scene',{method:'POST',headers:{origin,'content-type':'application/json','cf-connecting-ip':'fixture-'+id},body:JSON.stringify({consent:true,memory})})
   const reply=await design(request,env,origin,r=>r.text())
   if(problems.length)throw Error(problems[0])
   active.http=reply.status
   active.answer=await reply.json()
   active.fallback=!!active.answer.plan&&!active.reviewed
   const {fixture:unused,...record}=active
   records.push(record)
  }
 }finally{globalThis.fetch=transport;console.log=log;db.close()}
 // Additional outcome probes have independent observations and no plan score.
 if(rows!==memories)return {counts,cases:records}
 const scored=key=>score(records.filter(r=>r[key]).map(r=>({id:r.id,...r[key]})),validStory)
 const check=scored('control'),delivery=scored('answer'),review=scored('reviewed')
 const cases=records.map((r,i)=>({
  ...r,inputAction:actionOf(r.control),directedAction:r.directed? actionOf(r.directed):null,reviewAction:r.reviewed?actionOf(r.reviewed):null,
  finalAction:actionOf(r.answer)||null,controlCheck:check.cases[i].plan,reviewCheck:review.cases[i].plan,deliveryCheck:delivery.cases[i].plan
 }))
 return {counts,totals:{control:check.totals.plan,reviewed:review.totals.plan,delivered:delivery.totals.plan},cases}
}
