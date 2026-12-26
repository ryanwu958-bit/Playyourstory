// Node 24. Only the checked-in synthetic controls can enter this command.
// This checks Worker preservation and player behavior. It makes no model
// requests, grades no artwork, and reads no customer records or credentials.
import {isDeepStrictEqual} from 'node:util'
import {pathToFileURL} from 'node:url'
import {memories} from './memory-cases.mjs'
import {workerAudit,fingerprint} from './outcome-worker.mjs'
import {makePlayer} from './outcome-player.mjs'

const byId=new Map(memories.map(c=>[c.id,c]))
const set=xs=>[...new Set(xs||[])].sort()
const menu={'22a':['chicken','corn'],'22b':['chicken','corn'],'23a':['shrimp'],'43b':['shrimp']}
const recipe={
 '20a':['flour','egg','chocolate'],'20b':['flour','egg','strawberry'],
 '21a':['milk','tea','pearl'],'21b':['milk','tea','honey']
}
const questionExamples={en:/\b(?:we|you)\b/i,zh:/\p{Script=Han}/u,fr:/\b(?:tu|on|nous|je)\b/i,es:/último|nos |derramaste|me |te |juntos/iu}
const outcome=(id,label,actual,expected)=>({id,label,actual:actual??null,expected})
const makeCheck=(id,issues)=>(label,actual,expected)=>{
 if(!isDeepStrictEqual(actual,expected))issues.push(outcome(id,label,actual,expected))
}
export function checkWorker(row){
 const {id,control,answer}=row,issues=[],check=makeCheck(id,issues)
 check('worker.http',row.http,200)
 check('fixture.labels',row.controlCheck.status,'pass')
 check('delivery.labels',row.deliveryCheck.status,'pass')
 check('delivery.fallback',row.fallback,false)
 if(row.eventProposed)check('event.forwarded',row.eventAccepted,true)
 if(control.question){
  const lang=byId.get(id).locale
  check('question.retained',answer.question,control.question)
  check('question.localized-examples',answer.ideas?.length>0&&answer.ideas.every(x=>questionExamples[lang]?.test(x)),true)
  return issues
 }
 check('review.reached',!!row.reviewed,true)
 check('review.labels',row.reviewCheck.status,'pass')
 const target=control.plan.illustration?.scorch?.item
 if(target)check('grill.named-dish',answer.plan?.illustration?.scorch?.item,target)
 return issues
}

// The oracle reads the frozen labels and explicit case expectations, never
// strings from a game's tip or caption. It distinguishes configured facts
// from observed player events in the labels below.
export function checkPlay(row,g){
 const {id,answer}=row,{plan}=answer,expected=byId.get(id).seen
 const issues=[],gaps=[],check=makeCheck(id,issues)
 check('player.valid',g.valid,true)
 check('player.wins',g.wins,1)
 check('player.completed',g.stage,'win')
 if(!g.chapters?.length||!plan){
  check('player.chapter',!!g.chapters?.length,true)
  return {issues,gaps}
 }
 const chapters=g.chapters,a=chapters[0],s=a.status||{},f=a.facts||{}
 const known=new Set([plan.item,...(plan.illustration?.details||[]).map(x=>x.item),...(plan.sequence?.steps||[]).map(x=>x.item),...(plan.kitchen?.ingredients||[]).map(x=>x.item)])
 // A slot index such as cast0 is not evidence for the identity of a thing.
 const unrecognized=chapters.flatMap(q=>[q.item,...(q.bits||[]),...(q.cast||[]),...(q.menu||[]),...(q.dishes||[])]).filter(x=>!x||!known.has(x)||/^cast\d+$/.test(x))
 check('cast.unrecognized-items',set(unrecognized),[])
 check('player.primary',a.item,plan.item)
 if(['vigil','recover'].includes(plan.mode)||['11a','16b','41a','41b'].includes(id)){
  check('quiet.enabled',a.quiet,true)
  check('quiet.score-callbacks',g.scoreCallbacks,0)
 }
 if(plan.mode==='sequence')check('sequence.item-order',chapters.map(x=>x.item),plan.sequence.steps.map(x=>x.item))
 if(plan.mode==='guard'){
  check('guard.actor',a.thief,plan.actor)
  check('guard.epilogue',a.epilogue,plan.illustration.culprit?.outcome)
 }
 if(plan.mode==='share'){
  check('portion.beneficiary',a.beneficiary,plan.sharing?.who)
  if(id==='29b'){
   check('popcorn.keyboard',g.keyboard,true)
   check('popcorn.equal',a.amount?.[0]>0&&a.amount[0]===a.amount[1],true)
   check('popcorn.both-passed',set(a.passed),[0,1])
  }
 }
 if(expected.laps){
  check('chase.chaser',f.chaser,expected.lead==='person'?'pet':'person')
  check('chase.leader',f.chaser==='pet'?'person':f.animal,expected.lead)
  check('chase.landmark',f.landmark,expected.landmark)
  check('chase.laps-completed',s.lap,expected.laps)
  check('chase.ending-configured',f.ending,expected.end)
 }
 if(plan.mode==='recover'){
  check('recovery.done',s.done,true)
  check('recovery.helper',s.helper,row.control.plan.recovery?.helper)
  check('recovery.subject',s.item,expected.returned||row.control.plan.item)
  check('recovery.cause',s.cause,row.control.plan.recovery?.cause)
  check('recovery.outcome',s.end,id==='18b'?'wiped':id==='09b'?'together':'returned')
  if(id==='18b')check('recovery.surface',s.surface,'sleeve')
 }
 if(id==='11a'||id==='16b'){
  check('search.action',s.action,id==='11a'?'lift':'scan')
  check('search.checked-spots',s.checked>0&&s.checked===s.spots,true)
  check('search.discovered',s.discovered,false)
  check('search.outcome',s.end,id==='11a'?'missing':'unsaid')
  if(id==='16b')check('search.court',s.courtNo,3)
 }
 if(row.finalAction==='rally'){
  if(expected.surface)check('rally.surface',s.surface,expected.surface)
  if(expected.projectile)check('rally.projectile',f.projectile,expected.projectile)
  if(id!=='46b')check('rally.outcome',s.end,expected.end)
  if(expected.surface==='front-wall')check('rally.wall-and-floor',s.wallHits>0&&s.bounces>0,true)
 }
 if(['17a','31b'].includes(id))check('repair.action',a.id,'repair')
 // A stacking contest and a flip contest have the same props and different
 // inputs. Verify the player actually reached the bottle or caught the toss.
 if(id==='32a'){
  check('stack.contest',a.id,'breakfastStack')
  check('stack.bottle',f.syrup,true)
  check('stack.completed',s.stacked>0&&s.stacked===s.count,true)
 }
 if(id==='32b'){
  check('flip.contest',a.id,'pancakeFlip')
  check('flip.height',s.target,'syrup-bottle')
  check('flip.input',Number.isFinite(s.selected)&&s.peak>0,true)
  check('flip.caught',s.complete&&s.caught,true)
  check('flip.course',a.steps?.includes('charge')&&a.steps?.includes('flight'),true)
 }else if(plan.mode==='kitchen'){
  const allowed=set(recipe[id]||plan.kitchen.ingredients.map(x=>x.item))
  check('recipe.offered',set(a.kitchen?.available),allowed)
  check('recipe.used',set(a.kitchen?.taken),allowed)
  check('recipe.unrelated-decoys',a.kitchen?.decoys,[])
  check('recipe.served',a.counts?.served>0,true)
  if(['19a','19b'].includes(id))check('recipe.drawn-texture',a.decorated?.texture,expected.end)
  if(['36a','36b'].includes(id))check('recipe.drawn-motif',a.decorated?.shape,id==='36a'?'moon':'star')
 }
 if(menu[id]){
  const allowed=menu[id],served=a.dishes||[]
  check('simmer.cooking-surface',a.stove,id==='43b'?'pot':'grill')
  check('simmer.offered',set(a.menu),set(allowed))
  check('simmer.served-any',served.length>0,true)
  check('simmer.unmentioned-on-plate',set(served.filter(x=>!allowed.includes(x))),[])
  if(expected.burnt)check('grill.drawn-scorch',a.scorched,expected.burnt)
 }
 if(id==='24a'){
  check('ride.pedalling',s.cycling,true)
  check('ride.lighthouse',s.lighthouse,true)
  check('ride.scarf',s.scarf,true)
 }
 if(['24b','25a','25b'].includes(id)){
  check('transit.traversal',s.judged>0&&s.judged===s.total,true)
  if(id==='24b'){
   check('transit.vehicle',f.vehicle,'train')
   check('transit.destination',f.destination,'lighthouse')
   check('transit.scarf',f.scarf,'plain')
   check('transit.suitcase',f.suitcase,'plain')
   check('transit.bag-owner',f.bagOwner,'sender')
  }
  else check('transit.outcome-configured',f.outcome,id==='25a'?'missed':'caught')
 }
 if(expected.rhythm){
  check('echo.answer-order',s.answered?.join('-'),expected.rhythm)
  check('echo.finish',s.end,'repeated')
 }
 // Explicit diagnostics for story features that the classic games still
 // approximate. Missing telemetry must not be mistaken for proof.
 if(id==='35a'&&(!a.pots?.length||a.pots.some(n=>n!==expected.pots)))gaps.push(outcome(id,'garden.pots',a.pots,expected.pots))
 if(id==='31a'){
  check('portrait.subject',f.subject,'jump')
  check('portrait.jumper',f.subjectRole,'sender')
  check('portrait.red-camera',f.camera,'red')
  check('portrait.on-pier',f.pier,true)
  check('portrait.exposure',s.shots,1)
  check('portrait.framed',s.inFrame,1)
  check('portrait.timed',s.lit,true)
 }
 if(expected.exposures||id==='35b'){
  const targets=expected.targets||expected.pots
  if(a.id==='framingGame'){
   check('photo.shutter-events',s.shots,1)
   check('photo.subjects',s.subjects,targets)
   check('photo.subjects-in-frame',s.inFrame,targets)
   check('photo.subject-kind',f.subject,expected.subject||expected.plant)
  }else{
   const actual=a.counts?.shutter
   if(actual!==1)gaps.push(outcome(id,'photo.shutter-events',actual,1))
   if(!a.snap?.length||a.snap.some(x=>x.lead!==targets))gaps.push(outcome(id,'photo.matching-subjects-at-start',a.snap?.map(x=>x.lead),targets))
  }
 }
 return {issues,gaps}
}

export async function auditOutcomes({workerOnly=false,only=[]}={}){
 for(const id of only)if(!byId.has(id))throw Error('Unknown case '+id)
 const player=workerOnly?null:makePlayer()
 const w=await workerAudit()
 const result={source:'handwritten synthetic proposals only',worker:fingerprint('../scene-design.mjs'),player:player?.hash||null,
  cases:w.cases.length,operations:w.counts,events:0,forwarded:0,questions:0,plans:0,played:0,wins:0,keyboard:0,issues:[],gaps:[],observations:[]}
 for(const needle of player?.hooks||[])result.issues.push(outcome('*','player.observer-missing',needle,'one source match'))
 for(const r of w.cases){
  result.issues.push(...checkWorker(r))
  if(r.eventProposed){result.events++;if(r.eventAccepted)result.forwarded++}
  if(r.answer.question){result.questions++;continue}
  if(!r.answer.plan)continue
  result.plans++
  if(!player||only.length&&!only.includes(r.id))continue
  const game=player.run(r),{issues,gaps}=checkPlay(r,game)
  result.played++
  if(game.stage==='win')result.wins++
  if(game.keyboard)result.keyboard++
  result.issues.push(...issues)
  result.gaps.push(...gaps)
  result.observations.push({id:r.id,stage:game.stage,failedAt:game.error?.at,scoreCallbacks:game.scoreCallbacks,
   chapters:game.chapters?.map(({id,item,beneficiary,status,counts,decorated,menu,dishes,scorched,epilogue,kitchen,pots})=>
    ({id,item,beneficiary,status,counts,decorated,menu,dishes,scorched,epilogue,kitchen,pots}))})
 }
 return result
}

async function main(args){
 const flags=new Set(args),choice=args.find(arg=>arg.startsWith('--play='))
 if(choice)flags.delete(choice)
 if([...flags].some(x=>!['--json','--worker','--strict'].includes(x))||choice&&flags.has('--worker'))throw Error('Usage: node tools/audit-outcomes.mjs [--worker | --play=11a,16b] [--json] [--strict]')
 const report=await auditOutcomes({workerOnly:flags.has('--worker'),only:choice?choice.slice(7).split(','):[]})
 if(flags.has('--json'))console.log(JSON.stringify(report,null,2))
 else{
  console.log('Offline Worker and player with handwritten proposals. No model evaluation.')
  console.log(report.cases+' controls, '+report.plans+' plans, '+report.questions+' follow-up questions, '+report.forwarded+'/'+report.events+' structured events forwarded.')
  if(!flags.has('--worker'))console.log(report.wins+'/'+report.played+' selected playthroughs finished. '+report.keyboard+' used keyboard controls.')
  for(const [name,list]of [['Regression',report.issues],['Coverage gap',report.gaps]])for(const issue of list)console.log(name,JSON.stringify(issue))
  console.log(report.issues.length+' regression'+(report.issues.length===1?'':'s')+', '+report.gaps.length+' coverage gap'+(report.gaps.length===1?'':'s')+'.')
 }
 if(report.issues.length||flags.has('--strict')&&report.gaps.length)process.exitCode=1
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)main(process.argv.slice(2)).catch(error=>{
 console.error('Outcome audit stopped. '+String(error.message).slice(0,260));process.exitCode=1
})
