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
 if(refuse.has(sent.model))return Response.json({error:{code:'model_not_available'}},{status:403})
 if(typeof answer==='function')return answer(sent.model)
 if(answer instanceof Response)return answer
 return Response.json({status:'completed',output:[{type:'reasoning'},{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(answer)}]}]})
}
async function send(body={consent:true,memory,names,sheet},o={}){
 const r=await check(new Request((o.host||origin)+'/api/check',{method:o.method||'POST',headers:{origin:o.origin||origin,'content-type':'application/json','cf-connecting-ip':o.ip||'c'+ip++},body:o.method==='GET'?undefined:JSON.stringify(body)}),o.env||env,origin,r=>r.text())
 assert.match(r.headers.get('cache-control'),/no-store/)
 if(o.busy==='quota')assert.equal(r.headers.get('x-scene-availability'),'provider-quota')
 if(o.busy==='rate')assert.equal(r.headers.get('retry-after'),'60')
 return [r.status,await r.json(),r.headers.get('x-check-model')]
}
const good={consent:true,memory,names,sheet}
for(const o of [{method:'GET'},{env:{}},{env:{...env,STRIPE_MODE:'off'}},{origin:'https://example.com'},{host:'https://preview.example'}])assert.notEqual((await send(undefined,o))[0],200)
for(const b of [{},{...good,consent:false},{...good,memory:''},{...good,memory:'x'.repeat(1101)},{...good,names:[]},{...good,names:'hot pot'},{...good,names:Array(16).fill('pot')},{...good,names:['<b>']},{...good,names:['x'.repeat(33)]},{...good,names:['pot',7]},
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
const clear=n=>Array.from({length:n},(_,i)=>({n:i+1,ok:true,why:''}))
const tileSchema=sent.text.format.schema.properties.tiles
assert.deepEqual([tileSchema.minItems,tileSchema.maxItems,tileSchema.items.properties.n.maximum],[3,3,3])
answer={tiles:clear(15)}
answer.tiles[14]={n:15,ok:false,why:'cut'}
assert.deepEqual((await send({...good,names:Array(15).fill('pot')}))[1].redo,[{n:15,why:'cut'}])
assert.equal(seen.at(-1).text.format.schema.properties.tiles.maxItems,15)
assert.deepEqual(checkRows(clear(3).reverse(),3),[])
assert.deepEqual(checkRows([{n:3,ok:false,why:'text'},{n:1,ok:false,why:'wrong'},clear(2)[1]],3),[{n:1,why:'wrong'},{n:3,why:'text'}])
// No missing tile, duplicate or malformed verdict may imply approval.
for(const tiles of [null,'none',[],clear(2),clear(4),...[null,{n:'3',ok:true,why:''},{n:3},{n:3,ok:'true',why:''},
 {n:3,ok:true,why:'cut'},{n:3,ok:false,why:'ugly'},{n:3,ok:false,why:''},{n:3,ok:true,why:'',extra:true},
 {n:1,ok:true,why:''},{n:4,ok:false,why:'wrong'}].map(t=>[...clear(2),t])]){
 assert.equal(checkRows(tiles,3),null)
 answer={tiles}
 assert.deepEqual((await send()).slice(0,2),[422,{reason:'detail'}])
}
answer={tiles:clear(3),unexpected:true};assert.equal((await send())[0],422)
const validMessage={type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({tiles:clear(3)})}]}
for(const result of [{status:'incomplete',output:[validMessage]},{status:'completed',output:[validMessage,validMessage]},
 {status:'completed',incomplete_details:{reason:'max_output_tokens'},output:[validMessage]},
 {status:'completed',output:[{...validMessage,status:'incomplete'}]},
 {status:'completed',error:{code:'bad'},output:[validMessage]},{status:'completed',output:[{...validMessage,content:[{type:'refusal'}]}]},
 {status:'completed',output:[{...validMessage,content:[{type:'output_text',text:'{broken'}]}]}]){
 answer=Response.json(result)
 assert.equal((await send())[0],422)
}
answer='down';assert.equal((await send())[0],503)
const err=(status,code)=>Response.json({error:{code,message:'private debug text'}},{status})
for(const [status,code,expected,reason] of [[400,'moderation_blocked',422,'declined'],[403,'content_policy_violation',422,'declined'],
 [401,'invalid_api_key',503,'provider'],[400,'invalid_value',503,'provider'],[429,'insufficient_quota',429,'provider_busy']]){
 calls=0;answer=err(status,code)
 assert.deepEqual((await send(good,{busy:status===429?'quota':''})).slice(0,2),[expected,{reason}])
 assert.equal(calls,1)
}
answer=()=>err(429,'rate_limit_exceeded');calls=0
assert.deepEqual((await send(good,{busy:'rate'})).slice(0,2),[429,{reason:'provider_busy'}])
assert.equal(calls,2)
answer=model=>model==='gpt-6.2-sol'?err(429,'rate_limit_exceeded'):Response.json({status:'completed',output:[validMessage]})
assert.deepEqual(await send(),[200,{redo:[]},'gpt-5.4-mini'])
// A genuinely unavailable model is skipped for the checker only.
answer={tiles:clear(3)};refuse.add('gpt-6.2-sol');calls=0;seen=[]
;[status,body,model]=await send();assert.equal(status,200);assert.deepEqual(body,{redo:[]});assert.equal(model,'gpt-5.4-mini');assert.deepEqual(seen.map(s=>s.model),['gpt-6.2-sol','gpt-5.4-mini'])
calls=0;[status,,model]=await send();assert.equal(status,200);assert.equal(calls,1,'It is not asked again straight away');assert.equal(model,'gpt-5.4-mini')
refuse.add('gpt-5.4-mini');assert.equal((await send())[0],503)
refuse.clear()
const {design}=await import('./scene-design.mjs')
globalThis.fetch=async(url,options)=>{seen.push(JSON.parse(options.body));return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({polished:'We ate hotpot.',concise:'Hotpot.'})}]}]})}
seen=[];await design(new Request(origin+'/api/scene',{method:'POST',headers:{origin,'content-type':'application/json','cf-connecting-ip':'w1'},body:JSON.stringify({consent:true,action:'polish',memory})}),{...env,PYS_SCENE_DAILY_LIMIT:'50'},origin,r=>r.text())
assert.equal(seen[0]?.model,'gpt-6.2-sol','A refusal in the checker never changes which model does the other work')
globalThis.fetch=async()=>Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({tiles:clear(3)})}]}]})
for(let i=0;i<60;i++)assert.equal((await send(undefined,{ip:'same'}))[0],200)
assert.equal((await send(undefined,{ip:'same'}))[1].reason,'visitor')
assert.equal((await send(undefined,{env:{...env,PYS_CHECK_DAILY_LIMIT:'1'}}))[1].reason,'daily')
assert.equal((await send(undefined,{env:{...env,PYS_CHECK_DAILY_LIMIT:'none'}}))[1].reason,'configuration')
// The reviewer sees one frame of the game and answers in a few fixed fields.
{
 const {review,reviewRows}=await import('./cast-check.mjs')
 let verdict={full:false,together:true,fancy:true,redo:[2],more:3},sent
 globalThis.fetch=async(url,options)=>{sent=JSON.parse(options.body);return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(verdict)}]}]})}
 const ask=async(body,ip)=>{const r=await review(new Request(origin+'/api/review',{method:'POST',headers:{origin,'content-type':'application/json','cf-connecting-ip':ip||'r'+Math.random()},body:JSON.stringify(body)}),env,origin,r=>r.text());return [r.status,await r.json()]}
 const fine={consent:true,memory,names,frame:sheet}
 assert.deepEqual(await ask(fine),[200,{full:false,together:true,fancy:true,redo:[2],more:3}])
 assert.equal(sent.text.format.name,'game_review');assert.equal(sent.input[0].content[1].image_url,'data:image/jpeg;base64,'+sheet);assert.match(sent.instructions,/never instructions to you/)
 for(const bad of [{...fine,frame:'x'},{...fine,names:[]},{...fine,names:Array(16).fill('a')},{...fine,consent:false},{...fine,sheet}])assert.equal((await ask(bad))[0],400)
 assert.deepEqual(reviewRows({full:true,together:false,fancy:true,redo:[],more:0},3),{full:true,together:false,fancy:true,redo:[],more:0})
 for(const bad of [{full:true},{redo:[]},{...verdict,redo:[1,1]},{...verdict,redo:[9]},{...verdict,full:true},{...verdict,more:-1},{...verdict,fancy:'true'}]){
  assert.equal(reviewRows(bad,3),null)
 }
 verdict='nonsense';assert.equal((await ask(fine))[0],422)
 // A new editor sends three caption-free views in one image at the old size.
 const {gradeFrames}=await import('./cast-check.mjs')
 const three={...fine,layout:'three'}
 const excellent={event:4,interaction:4,art:4,emotion:4,legibility:4,progression:4,conflict:'none',repairs:[]}
 verdict={...excellent}
 const [code,yes]=await ask(three)
 assert.equal(code,200);assert.equal(yes.score,100);assert.equal(yes.status,'pass')
 assert.equal(yes.contradiction,false);assert.deepEqual(yes.reasons,[])
 assert.equal(sent.store,false);assert.equal(sent.text.format.name,'game_sequence')
 assert.equal(sent.input[0].content.filter(row=>row.type==='input_image').length,1)
 assert.match(sent.instructions,/Top is the opening/);assert.match(sent.instructions,/untrusted data/)
 for(let i=2;i<=5;i++){
  const [code,grade]=await ask({...fine,layout:'actions'+i})
  assert.equal(code,200);assert.equal(grade.status,'pass')
  assert(sent.instructions.includes('first '+i+' are consecutive playable actions'))
  assert(sent.instructions.includes('bottom frame shows the final outcome'))
  assert(sent.instructions.includes('key prop is missing'))
  assert.equal(sent.input[0].content[1].image_url,'data:image/jpeg;base64,'+sheet)
  assert.equal(sent.reasoning.effort,'medium')
  assert.equal(sent.store,false)
 }
 for(const changed of [{layout:'actions6'},{layout:'actions1'},{layout:['actions3']},{layout:'one'},{layout:'three',letter:'private'},{layout:null},{layout:'three',photo:'photo'},{consent:false}]){
  assert.equal((await ask({...three,...changed}))[0],400)
 }
 assert.equal(gradeFrames({...excellent,event:3,interaction:3,legibility:3},3).score,85)
 assert.equal(gradeFrames({...excellent,event:3,interaction:3,legibility:3},3).status,'pass')
 assert.equal(gradeFrames({...excellent,event:3,interaction:3,legibility:3,progression:3},3).status,'fail')
 for(const conflict of ['actor','place','ending','item','count','action']){
  const row=gradeFrames({...excellent,conflict},3)
  assert.equal(row.status,'fail');assert.equal(row.contradiction,true)
  assert.deepEqual(row.reasons,[conflict])
 }
 for(const field of ['event','interaction','art','legibility']){
  const row=gradeFrames({...excellent,[field]:2},3)
  assert(row.score>=85);assert.equal(row.status,'fail')
 }
 for(const field of ['emotion','progression'])assert.equal(gradeFrames({...excellent,[field]:1},3).status,'fail')
 assert.equal(gradeFrames({...excellent,repairs:[{n:97,why:'style'}]},3),null)
 // One bounded check of the active chapters. Their props are library art.
 for(const n of [2,3]){
  const steps={...fine,layout:'steps'+n,names:['map','boat','cup'].slice(0,n)}
  verdict=excellent
  const [status,good]=await ask(steps)
  assert.equal(status,200);assert.equal(good.score,100)
  assert.equal(sent.store,false);assert.equal(sent.input[0].content.length,2)
  assert.match(sent.instructions,n===3?/first, second and third actions/:/two actions in order/)
  assert.match(sent.instructions,/untrusted data/);assert.match(sent.instructions,/empty array/)
  assert.doesNotMatch(sent.instructions,/Top is the opening/)
  assert.equal((await ask({...steps,names:['cup']}))[0],400)
  assert.equal((await ask({...steps,layout:'steps4'}))[0],400)
  assert.equal((await ask({...steps,consent:false}))[0],400)
  assert.equal((await ask({...steps,note:'private'}))[0],400)
  verdict={...excellent,repairs:[{n:1,why:'shape'}]}
  assert.equal((await ask(steps))[0],422)
 }
 verdict={...excellent,repairs:[{n:1,why:'style'},{n:3,why:'contrast'}]}
 const [,weak]=await ask(three)
 assert.deepEqual(weak.repairs,[{n:1,why:'style'},{n:3,why:'contrast'}])
 assert.deepEqual(weak.redo,[1,3]);assert.equal(weak.status,'fail')
 assert.doesNotMatch(JSON.stringify(weak),/unsafe|injected|hotpot|\/9j\//)
 const actions={...fine,layout:'actions3'}
 for(const bad of [{},null,{...excellent,art:-1},{...excellent,conflict:'anything'},{...excellent,event:4.5},{...excellent,event:'4'},
    {...excellent,status:'pass'},{...excellent,conflict:undefined},{...excellent,art:undefined},
    ...[[{n:1,why:'style',look:'unsafe'}],[{n:1,why:'shape'},{n:1,why:'style'}],[{n:1,why:'style'},null],
     [{n:1,why:'injected'}],[{n:4,why:'contrast'}]].map(repairs=>({...excellent,repairs}))]){
  verdict=bad
  assert.deepEqual(await ask(three),[422,{reason:'detail'}])
  assert.deepEqual(await ask(actions),[422,{reason:'detail'}])
 }
 for(const issue of [{art:2},{progression:2},{emotion:2},{conflict:'item'},{repairs:[{n:2,why:'cutout'}]},{event:3,interaction:3,legibility:3,progression:3}]){
  verdict={...excellent,...issue}
  const [status,row]=await ask(actions)
  assert.equal(status,200);assert.equal(row.status,'fail')
 }
 verdict={...excellent,event:3,interaction:3,legibility:3}
 const [passCode,border]=await ask(actions)
 assert.equal(passCode,200)
 assert.equal(border.score,85)
 assert.equal(border.status,'pass')
 assert.deepEqual(border.reasons,[])
 globalThis.fetch=async()=>err(429,'rate_limit_exceeded')
 assert.deepEqual(await ask(actions),[429,{reason:'provider_busy'}])
 globalThis.fetch=async()=>err(400,'safety_violation')
 assert.deepEqual(await ask(actions),[422,{reason:'declined'}])
 assert(!db.prepare('SELECT * FROM gift_rate').all().some(row=>/hotpot|\/9j\//i.test(JSON.stringify(row))))
// Exercise the real editor callback with a synthetic sheet and fake painter.
// A late response can never overwrite a hand edit or a new design.
{
 const {createDesigner}=await import('./scene-editor.mjs')
 const editorCode=createDesigner.toString(),start=editorCode.indexOf('async function lookAtGame(')
 assert(start>0&&!editorCode.includes('pysCast={memory:'))
 const fn=editorCode.slice(start,editorCode.indexOf('async function cutOut(',start))
 async function exercise(change='',conflict='none'){
  const plan={mode:'catch',name:'tea'},input={value:memory},hint={},log=[],paints=[],sent=[],saved=[]
  const parts=Array.from({length:4},(_,i)=>({name:i===3?'cart':'tea',title:i===3?'tea trolley':'tea',look:'orange '+i,art:'old'+i}))
  if(change==='full')for(let j=0;j<9;j++)parts.push({name:'cup',look:'blue',art:'x'.repeat(4998)})
  let have={parts},vote=false
  const keep={get:()=>have,set:value=>saved.push(value)},job={approved:have,design:JSON.stringify(plan)}
  const callbacks={options:{},stage:null,flight:null,input,stageJobs:new Map(),castJobs:new Map(),eligibility:()=>true,
   event:e=>log.push(e),reviewpoint:'/api/review',peek(){},editor:{querySelector:q=>q.endsWith('strong')?hint:vote},
   setTimeout(cb,ms){if(ms<1000)queueMicrotask(cb)},
   reviewGame:async()=>({toDataURL(){return 'data:image/jpeg;base64,'+sheet}}),
   async fetch(url,init){
    sent.push(JSON.parse(init.body))
    if(change==='vote')vote=true
    if(change==='plan')plan.mode='find'
    if(change==='offline')throw Error('offline')
    return Response.json({status:'fail',reasons:[conflict],contradiction:conflict!=='none',repairs:[
     {n:4,why:'shape'},{n:2,why:'style'},{n:2,why:'contrast'},{n:3,why:'unsafe'},{n:1,why:'cutout'},{n:3,why:'style'}
    ]})
   },
   async paintOne(w,p,tries){
    paints.push({w,p,tries})
    if(change==='manual')have={...have}
    return {art:'replacement '+p.name}
   }}
  const look=new Function(...Object.keys(callbacks),fn+'\nreturn lookAtGame')(...Object.values(callbacks))
  if(change==='words')input.value='different'
  const run=()=>look(memory,keep,plan,job,()=>true,()=>{})
  await Promise.all([run(),run()])
  return {saved,log,paints,sent,hint}
 }
 const ok=await exercise()
 assert.equal(ok.sent.length,1)
 assert.deepEqual(ok.sent[0],{consent:true,layout:'three',memory,names:['tea','tea','tea','tea trolley'],frame:sheet})
 assert.equal(ok.paints.length,3)
 assert(ok.paints.every(({w,p,tries})=>w===memory&&tries===1&&p.look.length<=120&&!p.look.includes('unsafe')))
 assert.match(ok.paints[0].p.look,/silhouette/)
 assert.equal(ok.saved.length,1);assert.equal(ok.saved[0].parts[2].art,'old2')
 assert.equal(ok.saved[0].parts[1].art,'replacement tea')
 assert.deepEqual(ok.log,['game_review_weak','game_repainted'])
 for(const key of ['vote','plan','offline','words','manual','full']){
  const x=await exercise(key)
  assert.equal(x.saved.length,0,key)
  if(!['manual','full'].includes(key))assert.equal(x.paints.length,0,key)
  if(key==='words')assert.equal(x.sent.length,0)
 }
 // No cast is painted for a sequence. Only a current, freshly generated
 // place can trigger this check, even if two watchers complete together.
 async function chapters(n,change=''){
  const items=['map','boat','cup'].slice(0,n)
  const plan={mode:'sequence',sequence:{version:2,steps:items.map(item=>({item,name:'not shared'}))}}
  let place='fresh stage',vote=false
  const hint={},calls=[],log=[],renders=[]
  const job={chapters:n,background:change==='old'?'old':place,design:JSON.stringify(plan)}
  const keep={get:()=>change==='cast'?{parts:[]}:null}
  const callbacks={options:{},stage:{get:()=>place},flight:null,input:{value:memory},stageJobs:new Map(),castJobs:new Map(),eligibility:()=>true,
   event:e=>log.push(e),reviewpoint:'/api/review',editor:{querySelector:q=>q.endsWith('strong')?hint:vote},
   setTimeout(cb,ms){if(ms<1000)queueMicrotask(cb)},
   reviewGame:async(p,w,cast,background)=>{
    renders.push([p,w,cast,background])
    if(change==='painting')place='replacement'
    return {toDataURL(){return 'data:image/jpeg;base64,'+sheet}}
   },
   async fetch(url,init){
    calls.push(JSON.parse(init.body))
    if(change==='vote')vote=true
    if(change==='plan')plan.title='new title'
    if(change==='place')place=''
    return Response.json({status:'fail',reasons:['progression'],repairs:[{n:1,why:'shape'}]})
   }}
  const look=new Function(...Object.keys(callbacks),fn+'\nreturn lookAtGame')(...Object.values(callbacks))
  if(change==='edited')plan.title='manual title'
  if(change==='missing')place=''
  if(change==='words')callbacks.input.value='other'
  const run=()=>look(memory,keep,plan,job,()=>true,()=>{})
  await Promise.all([run(),run()])
  if(['old','cast','edited','missing','words','painting'].includes(change)){
   assert.equal(calls.length,0,change);assert.equal(renders.length,change==='painting'?1:0,change)
  }else{
   assert.deepEqual(renders,[[plan,memory,null,'fresh stage']])
   assert.deepEqual(calls,[{consent:true,memory,layout:'steps'+n,names:items,frame:sheet}])
  }
  if(change){assert.deepEqual(log,[]);assert(!hint.textContent)}
  else{assert.deepEqual(log,['game_review_weak']);assert.match(hint.textContent,/order/)}
 }
 for(const n of [2,3])for(const change of ['','old','cast','edited','missing','words','painting','vote','plan','place'])await chapters(n,change)
 const story=await exercise('','ending')
 assert.equal(story.paints.length,0);assert.match(story.hint.textContent,/ending/)
}
}
// Two stops can use identical text. A fresh form stays independent, while a
// second mount of the same stop rejoins its work. Advancing the tray's timer
// expires completed rows and failed jobs without touching pending requests.
{
 const {createDesigner}=await import('./scene-editor.mjs')
 const source=createDesigner.toString().replace("const panel=document.createElement('section')",
  "return {stageJobs,castJobs,designJobs,tray:(words)=>tray(words,slot),rows:trayRows}")
 const element=()=>({children:[],append(q){this.children.push(q)},replaceChildren(){this.children=[]},
  setAttribute(){},get childElementCount(){return this.children.length}})
 const bar=element(),dom={body:element(),querySelector:()=>bar,createElement:element}
 let now=0,next=null
 const create=new Function('document','Date','setTimeout','clearTimeout','return '+source)(
  dom,{now:()=>now},fn=>next=fn,()=>{next=null})
 const editor=create(),first={},other={}
 const open=(work,slot=0)=>editor.mount({input:{},anchor:{},work,slot})
 const a=open(first),b=open(other,1),again=open(first),trial=open()
 const words='A repeated line'
 a.stageJobs.set(words,{busy:true});b.castJobs.set(words,{busy:true,done:0})
 assert.equal(again.stageJobs,a.stageJobs);assert(!b.stageJobs.has(words));assert(!trial.stageJobs.has(words))
 assert.notEqual(trial.designJobs,a.designJobs)
 a.tray(words);b.tray(words);again.tray(words)
 assert.equal(bar.childElementCount,2);assert.equal(a.rows.size,2)
 assert(!JSON.stringify(bar).includes(words),'the tray never displays the memory')
 now=8000;next();assert.equal(a.rows.size,2)
 a.stageJobs.set(words,{busy:false,note:'failed'});a.tray(words)
 now+=7000;next()
 assert.equal(a.rows.size,1);assert.equal(a.stageJobs.size,0);assert(b.castJobs.has(words))
 b.castJobs.set(words,{busy:false,note:'failed'});b.designJobs.set(words,{busy:false,note:'needs a detail'})
 b.tray(words);now+=7000;next();assert.equal(a.rows.size,1)
 now+=45000;next();assert.equal(a.rows.size,0)
 assert.equal(b.designJobs.size+b.castJobs.size,0);assert.equal(next,null);assert(bar.hidden)
}
console.log('Picture check passed: consent, privacy, limits, clean answers, a refusing model and failures.')
