// Run with node --test tools/test-memory-bench.mjs. Synthetic fixtures only.
import test from 'node:test'
import assert from 'node:assert/strict'
import { memories } from './memory-cases.mjs'
import { checkCorpus, checkCircuits, compare, score } from './memory-score.mjs'
import { decode, loadEngine, loadCircuit, prompts, exitStatus } from './memory-bench.mjs'

import {generate,options} from './memory-generate.mjs'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const {validStory, quietPlan, playableDraft, detailNeeded} = await loadEngine()
const {petCircuitFacts}=await loadCircuit()
const grade = rows=>score(rows,validStory)
const one = row=>grade([row]).cases.find(c=>c.id===row.id)
const memory = id=>memories.find(x=>x.id===id).memory
const review = {status:'pass',score:87,contradiction:false,reasons:[]}
const basic = {id:136,title:'The prize',mode:'claw',scene:'arcade',item:'bear',color:'blue',actor:'none',
  place:'Arcade',name:'The bear',intro:'Can you get it?',ending:'Our prize.',count:1}
const reviewed = {
  challenge:{pace:'steady',rounds:2,twist:'trail',setup:'Ready?',payoff:'Together again.'},
  illustration:{light:'natural',sky:'clear',details:[],icon:null}
}
function sharing(who) {
  return {...basic,...reviewed, mode:'share', id:135, scene:'bakery', item:'croissant',
    challenge:{...reviewed.challenge,twist:'portion'},sharing:{kind:'save', who}}
}
function hunt(steps) {
  const [first]=steps
  return {...basic,mode:'sequence',id:32,item:first.item,color:first.color,sequence:{objective:'Deliver it.',steps}}
}

test('50 matched pairs, each with a different expected answer on its contrast axis', ()=>{
  const corpus=checkCorpus()
  assert.equal(corpus.cases,100)
  assert.equal(corpus.pairs,50)
  assert.equal(Object.values(corpus.locales).reduce((s,n)=>s+n,0),100)
  const blind=prompts()
  assert.equal(new Set(blind.map(x=>x.id)).size,100)
  assert.ok(blind.every((v,i)=>v.memory===memory(v.id) && Object.keys(v).join()==='id,memory' &&
    (!i || v.id.slice(0,2)!==blind[i-1].id.slice(0,2))))
})

test('format and input safeguards prevent duplicate, mislabeled or empty runs', ()=>{
  assert.deepEqual(decode('{"id":"23a"}\n\n{"id":"23b"}\n'),[{id:'23a'},{id:'23b'}])
  assert.deepEqual(decode('[{"id":"23a"}]'),[{id:'23a'}])
  assert.throws(()=>decode('  '),/No input/)
  assert.throws(()=>decode('{"id":"23a"}\nnot valid'),/line 2/)
  assert.throws(()=>grade([{id:'01a'},{id:'01a'}]),/Duplicate/)
  assert.throws(()=>grade([{id:'99b'}]),/Unknown/)
  assert.throws(()=>grade([{id:'01a',memory:'different text'}]),/mismatch/)
  assert.equal(exitStatus(grade([]),{partial:true}),1)
})

test('correct words in a title cannot fix the wrong sport, object or interaction', ()=>{
  const catalog = {...basic,id:4, mode:'catalog',play:'rally',item:'racket',title:'Squash',intro:'Return the shot!'}
  assert.deepEqual(one({id:'13a',plan:catalog}).plan.misses,['id'])
  assert.equal(one({id:'13a',plan:{...catalog,id:114}}).plan.status,'pass')
  const wrong={...basic,name:'Green frog',title:'Green frog'}
  assert.deepEqual(one({id:'28a',plan:wrong}).plan.misses,['item','color'])
  assert.equal(one({id:'28b',plan:{...basic,mode:'find'}}).plan.status,'fail')
})

test('a valid action cannot disguise a plan that the real player rejects', ()=>{
  const answer=one({id:'28b',plan:{...basic,notAField:true}})
  assert.deepEqual(answer.plan.misses,['invalid-plan'])
  assert.equal(one({id:'28b',plan:{...basic,journey:{pursuer:{}}}}).plan.status,'fail')
  assert.equal(one({id:'28b',reason:'busy'}).plan.status,'fail')
})

test('swapping who gets the last pastry changes the score and pair result', ()=>{
  const a={id:'05a',plan:sharing('recipient'),seen:{end:'recipient-keeps-whole'},review}
  const b={id:'05b',plan:sharing('sender'),seen:{end:'sender-keeps-whole'},review}
  const both=grade([a,b]), wrong=grade([a,{...b,plan:a.plan}])
  assert.equal(both.pairs[4].status,'pass')
  assert.equal(wrong.pairs[4].distinct,false)
  assert.deepEqual(wrong.cases[9].plan.misses,['sharing.who'])
  assert.equal(exitStatus(both),1)
  assert.equal(exitStatus(both,{partial:true,full:true}),0)
  assert.equal(exitStatus(wrong,{partial:true}),1)
})

test('only the actual event outcome, not a generic guard, earns credit', ()=>{
  const thief=outcome=>({...basic,...reviewed,mode:'guard',actor:'cat',item:'cookie',id:68,
    illustration:{...reviewed.illustration,culprit:{name:'Lima',coat:'natural',outcome}}})
  assert.equal(one({id:'04a',plan:thief('missed')}).plan.status,'pass')
  assert.deepEqual(one({id:'04a',plan:thief('stole')}).plan.misses,['illustration.culprit.outcome'])
})

test('missing or forbidden ingredients fail even if the title mentions the recipe', ()=>{
  const plan=items=>({...basic,mode:'kitchen',id:68,item:'cookie',title:'Chocolate cookies',
    kitchen:{method:'bake',finish:'Done!',ingredients:items.map(item=>({item,name:item,color:'brown'}))}})
  const good=['egg','chocolate','flour']
  assert.equal(one({id:'20a',plan:plan(good)}).plan.status,'pass')
  assert.deepEqual(one({id:'20a',plan:plan([...good,'strawberry'])}).plan.misses,['ingredients'])
  assert.equal(one({id:'20a',plan:plan(['egg','flour'])}).plan.status,'fail')
})

test('reversing the order or substituting a generic gesture fails a two-step task', ()=>{
  const umbrella={item:'umbrella',color:'blue',gesture:'collect',action:'Find it.',name:'Umbrella'}
  const letter={item:'letter',color:'yellow',gesture:'guide',action:'Deliver it.',name:'Letter'}
  assert.equal(one({id:'39a',plan:hunt([umbrella,letter])}).plan.status,'pass')
  assert.deepEqual(one({id:'39a',plan:hunt([letter,umbrella])}).plan.misses,['steps'])
  assert.deepEqual(one({id:'39a',plan:hunt([umbrella,{...letter,gesture:'collect'}])}).plan.misses,['steps'])
})

test('the engine can reverse a wrong helper in a recorded synthetic planning input', ()=>{
  for (const [id,trigger,reply] of [['08a','I dropped my green key','You picked it up for me'],
      ['08b','You dropped your green key','I picked it up for you']]) {
    const draft={...basic,id:18,mode:'catalog',scene:'platform',item:'key',name:'Green key',color:'green',
      evidence:'green key',intro:'Remember the green key?',ending:reply}
    const event={trigger,reply,move:'recover',cause:'drop',source:'green key',item:'key',name:'Green key',
      helper:id==='08a'?'sender':'recipient', color:'green',setting:'other'}
    const outcome=playableDraft(draft,memory(id),{event})
    assert.ok(outcome?.plan)
    assert.equal(one({id,plan:outcome.plan}).plan.status,'pass')
  }
})

test('request a detail for a vague memory instead of silently handing back a game', ()=>{
  const result=detailNeeded({needed:'yes'},memory('48a'),'Chinese')
  assert.equal(one({id:'48a',...result}).plan.status,'pass')
  assert.equal(one({id:'48a',question:'Where did you go?'}).plan.status,'fail')
  assert.equal(one({id:'48b',...result}).plan.status,'fail')
  assert.equal(one({id:'48a',...result,plan:basic}).plan.status,'fail')
  assert.equal(one({id:'47a',question:'?'}).plan.status,'fail')
})

test('numeric differences require independent evidence, even when the plan count changes', ()=>{
  const route={...basic,mode:'journey',item:'scarf',color:'red',journey:{travel:'run',destination:'bench',beats:['Run','Turn','Laugh']}}
  const a={id:'02a',plan:{...route,count:2}}, b={id:'02b',plan:{...route,count:4}}
  const seen={lead:'dog',landmark:'bench',laps:2,end:'laugh'}
  assert.equal(grade([a,b]).pairs[1].status,'unknown')
  assert.equal(grade([{...a,seen},{...b,seen}]).pairs[1].status,'fail')
  assert.equal(grade([{...a,seen},{...b,seen:{...seen,laps:4}}]).pairs[1].status,'pass')
  assert.deepEqual(one({...b,seen:{...seen,laps:'4'}}).seen.misses,['laps'])
})

test('a successful frame review is not playback evidence and a contradiction overrides a high score', ()=>{
  const a={id:'05a',plan:sharing('recipient'),review}
  assert.equal(one(a).complete.status,'unknown')
  assert.equal(one({...a,seen:{end:'sender-keeps-whole'}}).complete.status,'fail')
  assert.equal(one({...a,review:{...review,score:99,contradiction:true}}).review.status,'fail')
  assert.equal(one({...a,review:{...review,score:84}}).review.status,'fail')
  assert.equal(one({...a,review:{...review,score:85}}).review.status,'pass')
  assert.equal(one({...a,review:{...review,status:'fail',score:91}}).review.status,'fail')
  assert.equal(one({...a,review:{full:true,together:true,fancy:true}}).review.status,'unknown')
  assert.equal(one({...a,review:{status:'unknown',score:null}}).review.status,'unknown')
})

test('no free text or images appear in reports and regressions differ from missing data', ()=>{
  const a={id:'05a',plan:sharing('recipient'),review:{...review,reasons:['PRIVATE_METADATA']}}
  const b={id:'05b',plan:sharing('sender')}
  const before=grade([a,b])
  const after=grade([{...a,plan:b.plan}])
  assert.deepEqual(compare(before,after).plan.regressed,['05a'])
  assert.deepEqual(compare(before,after).plan.lostEvidence,['05b'])
  assert.deepEqual(compare(after,before).plan.improved,['05a'])
  assert.ok(!JSON.stringify(before).includes('PRIVATE_METADATA'))
})

test('negative control over the full set rejects an indiscriminate fallback without inventing observations', ()=>{
  const all=grade(memories.map(({id,memory})=>({id,plan:quietPlan(memory)})))
  assert.equal(all.coverage.provided,100)
  assert.ok(all.totals.plan.fail>=98)
  assert.equal(all.totals.seen.unknown,100)
  assert.equal(all.totals.complete.pass,0)
  assert.equal(all.contrast.pass,0)
})

test('a recognizer that always abstains cannot pass by exploiting the class imbalance', ()=>{
  const report=checkCircuits(()=>null)
  assert.equal(report.positives.fail,9)
  assert.equal(report.negatives.pass,91)
  assert.equal(checkCircuits(()=>({})).negatives.fail,91)
  assert.equal(checkCircuits(()=>undefined).failures.length,100)
})

test('all circuit roles, counts, landmarks, endings and nontriggers', {skip:!petCircuitFacts}, ()=>{
  const report=checkCircuits(petCircuitFacts)
  assert.deepEqual(report.failures,[])
})

test('generating is a dry run unless explicit paid options, valid range, and a request cap are all present', async()=>{
  assert.throws(()=>options(['--allow-paid','--out','run.json']),/max-calls/)
  assert.throws(()=>options(['--range','50a-03b']),/range/)
  assert.throws(()=>options(['--delay-ms','0']),/integer/)
  assert.throws(()=>options(['--max-calls','2.5']),/integer/)
  assert.throws(()=>options(['--limit','101']),/integer/)
  const dry=await generate(['--range','19b-42b','--limit','3','--max-calls','18'])
  assert.equal(dry.mode,'dry-run')
  assert.deepEqual(dry.selected,['19b','20a','20b'])
})

test('local Worker, SQLite, redacted checkpoints, resume and an actual per-request stop, with no network', async()=>{
  const dir=mkdtempSync(join(tmpdir(),'pys-benchmark-'))
  const file=join(dir,'report.json')
  const original=globalThis.fetch, oldKey=process.env.PYS_OPENAI_KEY
  let hits=0
  try {
    process.env.PYS_OPENAI_KEY='synthetic-credential-for-in-memory-test'
    globalThis.fetch=async(url,opts)=>{
      hits++
      const request=JSON.parse(opts.body)
      assert.equal(request.store,false)
      assert.equal(request.text.format.name,'game_brief')
      const memoryText=JSON.parse(request.input).memory
      const gap={needed:memoryText===memory('47a')?'yes':'no',question:'Which PRIVATE_FIXTURE mattered most?',ideas:[]}
      return Response.json({status:'completed',output:[{type:'message',role:'assistant',
        content:[{type:'output_text',text:JSON.stringify({gap})}]}]})
    }
    const args=['--range','47a-47b','--limit','1','--allow-paid','--max-calls','1','--out',file]
    const first=await generate(args)
    assert.equal(first.totals.plan.pass,1)
    assert.equal(first.requests,1)
    assert.equal(hits,1)
    assert.equal(JSON.parse(readFileSync(file)).coverage.provided,1)
    await assert.rejects(generate(args),/exists/)
    const resumed=await generate([...args,'--resume'])
    assert.equal(resumed.stopped,'call-cap')
    assert.equal(hits,2)
    const text=readFileSync(file,'utf8'), report=JSON.parse(text)
    assert.equal(report.generation.requests,2)
    assert.equal(report.generation.interrupted,'47b')
    assert.equal(report.coverage.provided,1)
    assert.ok(!text.includes(process.env.PYS_OPENAI_KEY) && !text.includes('PRIVATE_FIXTURE') && !text.includes(memory('47a')))
    assert.deepEqual((await generate(['--resume','--out',file,'--range','47a-47b'])).selected,['47b'])
    // Complete a playable result through every design pass. No fixture text
    // should survive in the run file, even on a successful generation.
    const calls=[]
    const fixtures={
      game_brief:{},
      memory_scene:{...basic,id:114,title:'The tin',mode:'catalog',play:'rally',scene:'court',item:'racket',
        color:'orange',place:'Squash court',name:'Orange racket',intro:'Remember our orange rackets?',
        ending:'the ball hit the tin',evidence:'orange rackets'},
      game_challenger:{replacement:null},
      playtest:{...reviewed,stageNotes:{place:'Squash court',targetColor:'orange',objective:'rally'}},
      scene_finish:{}
    }
    globalThis.fetch=async(url,opts)=>{
      const name=JSON.parse(opts.body).text.format.name
      calls.push(name)
      return Response.json({status:'completed',output:[{type:'message',role:'assistant',
        content:[{type:'output_text',text:JSON.stringify(fixtures[name])}]}]})
    }
    const run=await generate(['--resume','--range','13a','--allow-paid','--max-calls','10','--out',file])
    assert.equal(run.totals.plan.pass,2)
    assert.deepEqual(calls,Object.keys(fixtures))
    assert.ok(!readFileSync(file,'utf8').includes('Orange racket'))
  } finally {
    globalThis.fetch=original
    if(oldKey===undefined)delete process.env.PYS_OPENAI_KEY
    else process.env.PYS_OPENAI_KEY=oldKey
    rmSync(dir,{recursive:true,force:true})
  }
})
