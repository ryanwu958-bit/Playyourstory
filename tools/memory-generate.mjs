// Local Worker benchmark. Paid requests need both --allow-paid and a call
// ceiling. Input comes only from the synthetic corpus. Reports contain no text
// from the model, request body, response body, environment or personal files.
import {readFileSync,existsSync,openSync,closeSync,renameSync,unlinkSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {setTimeout as delay} from 'node:timers/promises'
import {engineFile,loadEngine} from './memory-bench.mjs'
import {memories} from './memory-cases.mjs'
import {score,reportFor,checkCorpus} from './memory-score.mjs'

const usage='node tools/memory-generate.mjs [--range 01a-50b] [--limit 2] [--delay-ms 2000] [--out run.json] [--resume] [--allow-paid --max-calls 16]'
const inputFile = name => new URL(name,engineFile())
const model = ()=>readFileSync(inputFile('wrangler.jsonc'),'utf8').match(/"PYS_MODEL"\s*:\s*"(gpt-[a-z\d.-]+)"/i)?.[1]
function number(x,min,max) {
  if (!/^\d+$/.test(x) || +x<min || +x>max) throw Error('Expected an integer from '+min+' to '+max)
  return +x
}
export function options(argv) {
  const opts={range:'01a-50b',limit:2,delayMs:2000,allow:false,resume:false,cap:0}
  const given=new Set()
  for(let i=0;i<argv.length;i++){
    const arg=argv[i]
    if(given.has(arg))throw Error('Duplicate option')
    given.add(arg)
    if(arg==='--allow-paid')opts.allow=true
    else if(arg==='--resume')opts.resume=true
    else if(arg==='--max-calls')opts.cap=number(argv[++i],1,3000)
    else if(arg==='--limit')opts.limit=number(argv[++i],1,100)
    else if(arg==='--delay-ms')opts.delayMs=number(argv[++i],1000,600000)
    else if(arg==='--range')opts.range=argv[++i]
    else if(arg==='--out')opts.out=argv[++i]
    else throw Error(usage)
  }
  if(opts.allow && !opts.cap)throw Error('Using a paid model requires --max-calls')
  if((opts.allow || opts.resume) && !opts.out)throw Error('Provide --out with the report filename')
  if(opts.out && (!opts.out.endsWith('.json') || opts.out.startsWith('-')))throw Error('Use a .json report filename')
  const found=/^(\d\d[ab])(?:-(\d\d[ab]))?$/.exec(opts.range)
  const pos=str=>memories.findIndex(m=>m.id===str)
  if(!found || pos(found[1])<0 || pos(found[2]||found[1])<pos(found[1]))throw Error('Invalid case range')
  opts.rangeRows=memories.slice(pos(found[1]),pos(found[2]||found[1])+1)
  return opts
}
function version(){
  const digest=createHash('sha256')
  for (const file of [engineFile(),...['memory-composer','memory-direction','memory-audition','memory-world','memory-score-play','memory-procedure','memory-lexicon','memory-place','memory-pixel-props','memory-romance','memory-scenery'].map(n=>inputFile(n+'.mjs')),inputFile('wrangler.jsonc'),inputFile('pet-circuit.mjs'),
    new URL('memory-cases.mjs',import.meta.url),new URL('memory-score.mjs',import.meta.url)])
    if(existsSync(file))digest.update(readFileSync(file))
  return digest.digest('hex')
}
async function database(){
  const {DatabaseSync}=await import('node:sqlite')
  const db=new DatabaseSync(':memory:')
  db.exec(readFileSync(inputFile('orders.sql'),'utf8'))
  return {close:()=>db.close(),prepare(sql){
    const statement=db.prepare(sql)
    return {bind:(...values)=>({first:async()=>statement.get(...values),run:async()=>statement.run(...values)})}
  }}
}
function checkpoint(name,report){
  // Atomic progress after each completed case. Never append to a partial file.
  const tmp=name+'.'+process.pid+'.tmp'
  writeFileSync(tmp,JSON.stringify(report)+'\n',{mode:0o600,flag:'wx'})
  renameSync(tmp,name)
}
function resume(report,file,stamp) {
  const saved=JSON.parse(readFileSync(file,'utf8'))
  if(saved.version!==1 || saved.generation?.stamp!==stamp || saved.cases?.length!==100)
    throw Error('The benchmark or engine has changed. Use a new report file.')
  // Reconstruct from known IDs, check names and numeric counters only.
  const allowed=new Set(['invalid-plan','two-results','no-result','wrong-script',...memories.flatMap(x=>Object.keys(x.plan))])
  for(const [i,row] of saved.cases.entries()){
    const dst=report.cases[i]
    if(row.id!==dst.id)throw Error('Invalid report order')
    if(row.plan?.status==='unknown')continue
    if(!['pass','fail'].includes(row.plan?.status) || !Array.isArray(row.plan.misses) ||
      !row.plan.misses.every(x=>allowed.has(x)) || ![row.calls,row.ms,row.http].every(n=>Number.isSafeInteger(n)&&n>=0))
      throw Error('Invalid report row')
    Object.assign(dst,{plan:{status:row.plan.status,misses:row.plan.misses},
      complete:{status:row.plan.status==='fail'?'fail':'unknown'},calls:row.calls,ms:row.ms,http:row.http})
  }
  return number(saved.generation.requests,0,Number.MAX_SAFE_INTEGER)
}
export async function generate(argv){
  checkCorpus()
  const opts=options(argv), stamp=version(), engine=await loadEngine()
  const report=score([],engine.validStory)
  if(opts.out && !opts.resume && existsSync(opts.out))throw Error('Report exists. Use --resume or a new file.')
  const prior=opts.resume ? resume(report,opts.out,stamp) : 0
  const done=new Set(report.cases.filter(x=>x.plan.status!=='unknown').map(x=>x.id))
  const todo=opts.rangeRows.filter(x=>!done.has(x.id)).slice(0,opts.limit)
  const preview={mode:'dry-run',completed:done.size,selected:todo.map(r=>r.id),maxCalls:opts.cap,delayMs:opts.delayMs}
  if(!opts.allow || !todo.length)return preview
  const key=process.env.PYS_OPENAI_KEY
  if(!key)throw Error('Set PYS_OPENAI_KEY in the environment. Never put a key on the command line.')
  const lock=opts.out+'.lock'
  const fd=openSync(lock,'wx',0o600)
  const transport=globalThis.fetch, log=console.log
  let db, current, requests=0, stopped='', halted=false
  const save=()=>{
    const next=reportFor(report.cases,done.size)
    next.generation={stamp,requests:prior+requests,interrupted:halted?current.id:null}
    checkpoint(opts.out,next)
    return next
  }
  try{
    if(!opts.resume && existsSync(opts.out))throw Error('Report exists')
    if(opts.resume && resume(report,opts.out,stamp)!==prior)throw Error('Invalid report state. Another run updated this file.')
    db=await database()
    const env={DB:db,STRIPE_MODE:'live',PYS_MODEL:model(),PYS_OPENAI_KEY:key,PYS_SCENE_DAILY_LIMIT:'3000',PYS_VISITOR_LIMIT:'240'}
    const origin='https://benchmark.invalid'
    // Keep Worker model-status logs away from stdout. Count actual provider
    // requests, including retries and model substitutions, not game creations.
    console.log=()=>{}
    globalThis.fetch=async(url,init)=>{
      if(stopped==='provider-limit-or-auth'){halted=true;throw Error('Stop after provider limit')}
      if(halted || requests>=opts.cap){halted=true; stopped='call-cap';throw Error('Call ceiling')}
      const body=JSON.parse(init?.body || '{}')
      const input=JSON.parse(body.input)
      const blind=body.text?.format?.name==='memory_playtest'
      const scoped=blind?Object.keys(input).length===1&&Array.isArray(input.reels)&&input.reels.length>0&&input.reels.length<=3&&
        !/"(?:title|intro|source|action|memory|note|ending|name)"\s*:/.test(body.input):input.memory===current.memory
      if(url!=='https://api.openai.com/v1/responses' || init.method!=='POST' || init.redirect!=='manual' ||
        body.store!==false || !scoped){
        halted=true; stopped='unexpected-request';throw Error('Unexpected request')
      }
      requests++
      const response=await transport(url,init)
      if(response.status===401 || response.status===429)stopped='provider-limit-or-auth'
      return response
    }
    for (const [i,row] of todo.entries()) {
      if(stopped || requests>=opts.cap){stopped ||= 'call-cap';break}
      if(i)await delay(opts.delayMs)
      current=row
      const before=requests, start=Date.now()
      const request=new Request(origin+'/api/scene',{method:'POST',headers:{origin,'Content-Type':'application/json'},
        body:JSON.stringify({consent:true,memory:row.memory})})
      let answer, http=0
      try{
        const res=await engine.design(request,env,origin,r=>r.text())
        http=res.status
        const {plan,question,reason}=await res.json()
        answer={id:row.id,plan,question,reason}
      }catch{answer={id:row.id,error:true}}
      if(halted){save();break}
      const result=score([answer],engine.validStory).cases.find(x=>x.id===row.id)
      Object.assign(report.cases.find(x=>x.id===row.id),result,{http,calls:requests-before,ms:Date.now()-start})
      done.add(row.id)
      save()
      console.error(row.id+' '+result.plan.status+' ('+(requests-before)+((requests-before)===1?' call)':' calls)'))
    }
    const final=save()
    return {mode:'paid',provided:done.size,added:done.size-preview.completed,requests,stopped:stopped||null,
      totals:final.totals,contrast:final.contrast}
  }finally{
    globalThis.fetch=transport
    console.log=log
    closeSync(fd)
    unlinkSync(lock)
    db?.close()
  }
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  generate(process.argv.slice(2)).then(info=>{
    console.log(JSON.stringify(info,null,2))
    if(info.stopped || info.totals?.plan.fail)process.exitCode=1
  }).catch(error=>{
    // Do not print parse errors, transport exceptions, API responses or filenames.
    const allowed=/^(Expected an integer|Duplicate option|Using a paid|Provide --out|Use a \.json|Invalid case range|The benchmark|Invalid report|Report exists|Set PYS_OPENAI_KEY|node bench\/)/
    console.error(allowed.test(error.message)?error.message:'Cannot read, lock or save that run. Check the files and options.')
    process.exitCode=2
  })
}
