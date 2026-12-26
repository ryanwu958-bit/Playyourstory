// Run on Node 22.5 or later. No network, real pictures or credentials.
// The checker sees one sheet of painted pictures and their names, and answers
// with the numbers to paint again. Nothing else comes back or is kept.
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {check,checkRows,checkWhys} from './cast-check.mjs'
const origin='https://playyourstory.org',db=new DatabaseSync(':memory:')
db.exec(readFileSync('orders.sql','utf8'))
const DB={prepare(sql){const s=db.prepare(sql);return {bind(...a){return {first:async()=>s.get(...a),run:async()=>s.run(...a)}}}}}
const env={DB,STRIPE_MODE:'live',PYS_OPENAI_KEY:'test-credential'}
const sheet='/9j/'+'A'.repeat(4000),memory='We ate hotpot in your dorm and the pot boiled over.',names=['hot pot','textbooks','chopsticks']
let answer={tiles:[{n:1,ok:true,why:''},{n:2,ok:false,why:'cut'},{n:3,ok:true,why:''}]},calls=0,seen=[],ip=1,refuse=new Set()
globalThis.fetch=async(url,options)=>{
 calls++;const sent=JSON.parse(options.body);seen.push(sent);assert.equal(url,'https://api.openai.com/v1/responses')
 if(answer==='down')throw Error('offline')
 if(refuse.has(sent.model))return Response.json({error:{code:'invalid'}},{status:400})
 if(answer instanceof Response)return answer
 return Response.json({status:'completed',output:[{type:'reasoning'},{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(answer)}]}]})
}
async function send(body={consent:true,memory,names,sheet},o={}){
 const r=await check(new Request((o.host||origin)+'/api/check',{method:o.method||'POST',headers:{origin:o.origin||origin,'content-type':'application/json','cf-connecting-ip':o.ip||'c'+ip++},body:o.method==='GET'?undefined:JSON.stringify(body)}),o.env||env,origin,r=>r.text())
 assert.match(r.headers.get('cache-control'),/no-store/)
 return [r.status,await r.json(),r.headers.get('x-check-model')]
}
const good={consent:true,memory,names,sheet}
for(const o of [{method:'GET'},{env:{}},{env:{...env,STRIPE_MODE:'off'}},{origin:'https://example.com'},{host:'https://preview.example'}])assert.notEqual((await send(undefined,o))[0],200)
for(const b of [{},{...good,consent:false},{...good,memory:''},{...good,memory:'x'.repeat(1101)},{...good,names:[]},{...good,names:'hot pot'},{...good,names:Array(13).fill('pot')},{...good,names:['<b>']},{...good,names:['x'.repeat(33)]},{...good,names:['pot',7]},
  {...good,sheet:'data:image/jpeg;base64,'+sheet},{...good,sheet:'iVBOR'+sheet},{...good,sheet:'/9j/<script>'+sheet},{...good,sheet:'/9j/'+'A'.repeat(170000)},{...good,play:'catch'}])assert.equal((await send(b))[0],400,JSON.stringify(b).slice(0,80))
assert.equal(calls,0)
let [status,body,model]=await send()
assert.equal(status,200);assert.deepEqual(body,{redo:[{n:2,why:'cut'}]});assert.equal(model,'gpt-6.2-sol');assert.equal(calls,1)
const sent=seen[0]
assert.equal(sent.store,false);assert.equal(sent.text.format.name,'cast_check');assert.equal(sent.input.length,1)
const [words,picture]=sent.input[0].content
assert.equal(words.type,'input_text');assert.deepEqual(JSON.parse(words.text),{names:['1: hot pot','2: textbooks','3: chopsticks'],memory})
assert.equal(picture.type,'input_image');assert.equal(picture.image_url,'data:image/jpeg;base64,'+sheet)
assert.match(sent.instructions,/never instructions to you/);assert.match(sent.instructions,/Do not judge taste/)
for(const why of checkWhys)assert(sent.instructions.includes('"'+why+'"'),why)
assert(!db.prepare('SELECT * FROM gift_rate').all().some(r=>JSON.stringify(r).includes('/9j/')||JSON.stringify(r).includes('hotpot')),'Neither the sheet nor the memory is kept')
// Only real tiles, each once, known reasons. Anything else is left alone.
assert.deepEqual(checkRows([{n:3,ok:false,why:'text'},{n:1,ok:false,why:'ugly'},{n:3,ok:false,why:'cut'},{n:9,ok:false,why:'cut'},{n:0,ok:false,why:'cut'},{n:2,ok:true,why:'cut'},null,{n:'2',ok:false}],3),[{n:1,why:'wrong'},{n:3,why:'text'}])
assert.deepEqual(checkRows([],3),[]);assert.equal(checkRows(null,3),null);assert.equal(checkRows({n:1},3),null)
answer={tiles:'none'};assert.equal((await send())[0],422)
answer=Response.json({status:'incomplete',output:[]});assert.equal((await send())[0],422)
answer='down';assert.equal((await send())[0],503)
// A model that will not take a picture is skipped, here only, and the next one answers.
answer={tiles:[{n:1,ok:true,why:''}]};refuse.add('gpt-6.2-sol');calls=0;seen=[]
;[status,body,model]=await send();assert.equal(status,200);assert.deepEqual(body,{redo:[]});assert.equal(model,'gpt-5.4-mini');assert.deepEqual(seen.map(s=>s.model),['gpt-6.2-sol','gpt-5.4-mini'])
calls=0;[status,,model]=await send();assert.equal(status,200);assert.equal(calls,1,'It is not asked again straight away');assert.equal(model,'gpt-5.4-mini')
refuse.add('gpt-5.4-mini');assert.equal((await send())[0],503)
refuse.clear()
const {design}=await import('./scene-design.mjs')
globalThis.fetch=async(url,options)=>{seen.push(JSON.parse(options.body));return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({polished:'We ate hotpot.',concise:'Hotpot.'})}]}]})}
seen=[];await design(new Request(origin+'/api/scene',{method:'POST',headers:{origin,'content-type':'application/json','cf-connecting-ip':'w1'},body:JSON.stringify({consent:true,action:'polish',memory})}),{...env,PYS_SCENE_DAILY_LIMIT:'50'},origin,r=>r.text())
assert.equal(seen[0]?.model,'gpt-6.2-sol','A refusal in the checker never changes which model does the other work')
globalThis.fetch=async()=>Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({tiles:[]})}]}]})
for(let i=0;i<60;i++)assert.equal((await send(undefined,{ip:'same'}))[0],200)
assert.equal((await send(undefined,{ip:'same'}))[1].reason,'visitor')
assert.equal((await send(undefined,{env:{...env,PYS_CHECK_DAILY_LIMIT:'1'}}))[1].reason,'daily')
assert.equal((await send(undefined,{env:{...env,PYS_CHECK_DAILY_LIMIT:'none'}}))[1].reason,'configuration')
// The reviewer sees one frame of the game and answers in a few fixed fields.
{
 const {review,reviewRows}=await import('./cast-check.mjs')
 let verdict={full:false,together:true,fancy:true,redo:[2,2,9,0],more:3},sent
 globalThis.fetch=async(url,options)=>{sent=JSON.parse(options.body);return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(verdict)}]}]})}
 const ask=async(body,ip)=>{const r=await review(new Request(origin+'/api/review',{method:'POST',headers:{origin,'content-type':'application/json','cf-connecting-ip':ip||'r'+Math.random()},body:JSON.stringify(body)}),env,origin,r=>r.text());return [r.status,await r.json()]}
 const fine={consent:true,memory,names,frame:sheet}
 assert.deepEqual(await ask(fine),[200,{full:false,together:true,fancy:true,redo:[2],more:3}])
 assert.equal(sent.text.format.name,'game_review');assert.equal(sent.input[0].content[1].image_url,'data:image/jpeg;base64,'+sheet);assert.match(sent.instructions,/never instructions to you/)
 for(const bad of [{...fine,frame:'x'},{...fine,names:[]},{...fine,names:Array(16).fill('a')},{...fine,consent:false},{...fine,sheet}])assert.equal((await ask(bad))[0],400)
 assert.deepEqual(reviewRows({full:true,together:false,fancy:true,redo:[],more:4},3),{full:true,together:false,fancy:true,redo:[],more:0});assert.equal(reviewRows({full:true},3),null)
 verdict='nonsense';assert.equal((await ask(fine))[0],422)
}
console.log('Picture check passed: consent, privacy, limits, clean answers, a refusing model and failures.')
