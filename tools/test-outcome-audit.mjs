// The controls deliberately exercise the checks with altered observations.
// A passing happy path alone would say little about this harness.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {workerAudit} from './outcome-worker.mjs'
import {makePlayer} from './outcome-player.mjs'
import {auditOutcomes,checkPlay,checkWorker} from './audit-outcomes.mjs'

test('the offline batch is self contained and exercises all five stages',async()=>{
 const original=globalThis.fetch
 let leaked=0
 const forbid=globalThis.fetch=()=>{leaked++;throw Error('Unexpected network')}
 try{
  const batch=workerAudit()
  await assert.rejects(workerAudit(),/one offline batch/)
  const result=await batch
  assert.equal(leaked,0)
  assert.equal(globalThis.fetch,forbid)
  assert.equal(result.cases.length,100)
  assert.equal(result.cases.filter(r=>r.eventProposed).length,70)
  assert.equal(result.cases.filter(r=>r.answer.question).length,4)
  for(const name of ['game_brief','memory_scene','game_challenger','playtest','scene_finish'])assert.ok(result.counts[name]>0)
  assert.deepEqual(result.cases.flatMap(checkWorker),[])
  const byId=id=>result.cases.find(r=>r.id===id)
  const reversed=structuredClone(byId('06a'))
  reversed.eventAccepted=false
  assert(checkWorker(reversed).some(q=>q.label==='event.forwarded'))
  const dinner=structuredClone(byId('22a'))
  delete dinner.answer.plan.illustration.scorch
  assert(checkWorker(dinner).some(q=>q.label==='grill.named-dish'))
  const prompt=structuredClone(byId('49a'))
  prompt.answer.ideas=['We shared a snack.']
  assert(checkWorker(prompt).some(q=>q.label==='question.localized-examples'))
 }finally{globalThis.fetch=original}
})

test('the player probes reject swapped facts even when the game finishes',async()=>{
 const batch=await workerAudit(),player=makePlayer()
 assert.deepEqual(player.hooks,[],'update stale observation points')
 const played=new Map()
 function altered(id,label,change){
  const r=batch.cases.find(row=>row.id===id)
  if(!played.has(id)){
   const clean=player.run(r)
   assert.deepEqual(checkPlay(r,clean).issues,[],id)
   played.set(id,clean)
  }
  const game=structuredClone(played.get(id))
  change(game.chapters[0],game)
  assert(checkPlay(r,game).issues.some(x=>x.label===label),id+' did not reject '+label)
 }
 altered('32a','stack.completed',a=>a.status.stacked=0)
 altered('32b','flip.height',a=>a.status.target='flip')
 altered('32b','flip.caught',a=>a.status.caught=false)
 altered('32b','flip.input',a=>a.status.selected=null)
 altered('04b','guard.epilogue',a=>a.epilogue='missed')
 altered('06a','portion.beneficiary',a=>a.beneficiary='sender')
 altered('08a','recovery.helper',a=>a.status.helper='sender')
 altered('11a','search.discovered',a=>a.status.discovered=true)
 altered('11a','quiet.score-callbacks',(_,g)=>g.scoreCallbacks=1)
 altered('19b','recipe.drawn-texture',a=>a.decorated.texture='burnt')
 altered('20a','recipe.unrelated-decoys',a=>a.kitchen.decoys.push('phone'))
 altered('20a','recipe.used',a=>a.kitchen.taken.push('strawberry'))
 altered('22a','grill.drawn-scorch',a=>a.scorched='chicken')
 altered('23a','simmer.offered',a=>a.menu[0]='cast0')
 altered('23a','simmer.unmentioned-on-plate',a=>a.dishes.push('steak'))
 altered('23a','cast.unrecognized-items',a=>a.bits.push('cast17'))
 altered('25a','transit.outcome-configured',a=>a.facts.outcome='caught')
 altered('30b','chase.leader',a=>a.facts.chaser='person')
 altered('31a','portrait.jumper',a=>a.facts.subjectRole='recipient')
 altered('31a','portrait.timed',a=>a.status.lit=false)
 altered('37a','photo.shutter-events',a=>a.status.shots++)
 altered('37b','photo.subjects-in-frame',a=>a.status.inFrame--)
 altered('39a','sequence.item-order',(_,g)=>g.chapters.reverse())
 altered('41b','echo.answer-order',a=>a.status.answered=[2,3])
 altered('41b','player.wins',(_,g)=>g.wins=2)
})

test('unknown IDs fail before the batch runs',async()=>{
 await assert.rejects(auditOutcomes({only:['not-a-case']}),/Unknown case/)
})
