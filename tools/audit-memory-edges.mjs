// Separate outcome diagnostics. No model score or release threshold.
// Node 24, after node build-stories.mjs.
import {isDeepStrictEqual as same} from 'node:util'
import {pathToFileURL} from 'node:url'
import {memories} from './memory-edge-cases.mjs'
import {workerAudit,fingerprint} from './outcome-worker.mjs'
import {makePlayer} from './outcome-player.mjs'

const unique=values=>[...new Set(values||[])].sort()
const copy=(obj,keys)=>Object.fromEntries(keys.filter(k=>obj?.[k]!==undefined).map(k=>[k,obj[k]]))
const contains=(obj,expected)=>same(copy(obj,Object.keys(expected)),expected)
export function observeEdge(control,row,game){
 const {id,label}=control,{measure,expect}=label
 const p=row.answer.plan,a=game?.chapters?.[0]||{},s=a.status||{},f=a.facts||{},c=a.counts||{}
 const report=(status,observed)=>({id,measure,expect,play:a.id||null,status,observed})
 const exact=(ok,observed)=>report(ok?'retained':'changed',observed)
 const limited=observed=>report('partial',observed)
 const repetitions=(n,observed)=>report(n==null?'unverified':n>expect?'repeated':n===expect?'retained':'changed',observed)
 if(!p||row.http!==200||row.fallback||!row.reviewed||row.eventProposed&&!row.eventAccepted||
    game?.stage!=='win'||game.wins!==1||!game.valid||!a.id){
  return report('execution-error',{http:row.http,stage:game?.stage,reviewed:!!row.reviewed,forwarded:row.eventAccepted,at:game?.error?.at})
 }
 if(a.item!==p.item||a.item!==control.proposal.item)return report('changed',{planned:p.item,played:a.item})
 switch(measure){
  case 'prizes':{
   const data={...copy(s,['coins','prizes','outcome','phase']),...copy(f,['lastCoin','first']),...c}
   if(s.prizes==null)return c.prizes>expect?report(expect?'repeated':'changed',data):limited(data)
   return exact(s.phase==='done'&&s.prizes===expect&&s.coins===1&&
    (expect?f.first===true&&s.outcome==='won':f.lastCoin===true&&s.outcome==='slipped'),data)
  }
  case 'landed':{
   const data={...copy(s,['bites','landed','cast','released','outcome','phase']),...copy(f,['lastPlace','contest']),...c}
   if(s.landed==null)return c.mainCatch>expect?report(expect?'repeated':'changed',data):limited(data)
   return exact(s.phase==='done'&&s.landed===expect&&s.bites===expect&&s.cast>0&&
    (expect?s.outcome==='released'&&s.released===true:s.outcome==='no-bite'&&s.released===false&&f.lastPlace===true),data)
  }
  case 'found':{
   const data={...copy(s,['checked','spots','end','discovered']),...c,quiet:a.quiet,scoreCallbacks:game.scoreCallbacks}
   if(s.discovered==null&&!c.foundMain)return limited(data)
   return exact(s.discovered===expect&&s.end==='missing'&&s.checked>0&&s.checked===s.spots&&a.quiet&&game.scoreCallbacks===0,data)
  }
  case 'transit':{
   const data={...copy(f,['lang','vehicle','runner','mode','last','outcome','number','missedStop','extra','alight']),
    ...copy(s,['map','passed','judged','total']),...c}
   if(!f.vehicle)return limited(data)
   const route=id==='H09'?{lang:'fr',vehicle:'subway',runner:'both',mode:'run',last:true}:
    id==='H10'?{lang:'es',vehicle:'train',runner:'both',missedStop:true,map:true,passed:2}:{vehicle:'bus'}
   return exact(contains(data,{...expect,...route})&&s.judged>0&&s.judged===s.total,data)
  }
  case 'chase':{
   const data={...copy(f,['lang','animal','petName','runner','chaser','laps','landmark','ending']),...copy(s,['progress','lap','good']),...c}
   if(!f.animal)return limited(data)
   return exact(contains(f,{...expect,lang:'es',petName:'Nube',runner:'both',landmark:'fountain',ending:'sit'})&&
    s.lap===expect.laps&&s.progress>=expect.laps&&s.good>0,data)
  }
  case 'rescue':{
   const data={helper:s.helper??a.rescueHelper,...copy(s,['cause','item','end','done','setting']),quiet:a.quiet,scoreCallbacks:game.scoreCallbacks}
   if(!s.cause&&data.helper===expect.helper)return limited(data)
   return exact(contains(s,expect)&&s.item===p.item&&s.done&&s.end==='returned'&&(id!=='H14'||s.setting==='car')&&a.quiet&&game.scoreCallbacks===0,data)
  }
  case 'singlePortion':
  case 'ratio':{
   const portions=a.portions?[a.portions.sender,a.portions.recipient]:undefined
   const data={...a.portion,kind:p.sharing?.kind,beneficiary:a.beneficiary,steps:a.steps,portions}
   if(!a.portion)return limited(data)
   if(measure==='singlePortion')return exact(a.portion.whole&&a.beneficiary===expect&&a.steps.includes('done')&&
    same(portions,[1,0]),data)
   if(a.portion.whole||a.beneficiary!=='recipient')return report('changed',data)
   // Screen coordinates are not evidence of a 1:3 ratio.
   return portions?exact(same(portions,expect)&&a.steps.includes('done'),data):limited(data)
  }
  case 'ingredients':{
   const data={offered:unique(a.kitchen?.available),taken:unique(a.kitchen?.taken),served:c.served}
   return exact(same(data.offered,expect)&&same(data.taken,expect)&&c.served>0,data)
  }
  case 'pots':
   return a.pots?.length?exact(same(a.pots,[expect]),{pots:a.pots}):limited({count:s.count})
  case 'stacked':
  case 'penned':
  {
   const field=measure==='stacked'?'stacked':'delivered',observed=s[field]
   if(observed==null)return repetitions(c[measure],c)
   return exact(f.count===expect&&observed===expect,{count:f.count,[field]:observed})
  }
  case 'menu':{
   if(s.served!=null)return exact(f.count===expect.count&&s.served===expect.count&&f.item===expect.item&&s.item===expect.item,
    {count:f.count,served:s.served,item:s.item})
   const data={offered:unique(a.menu),dishes:unique(a.dishes),served:c.served}
   if(!same(data.offered,[expect.item])||!same(data.dishes,[expect.item]))return report('changed',data)
   return data.served>expect.count?report('repeated',data):limited(data)
  }
  case 'quiet':{
   const data={together:a.placement,to:p.vigil?.to,quiet:a.quiet,scoreCallbacks:game.scoreCallbacks}
   return exact(contains(data,expect)&&a.quiet&&game.scoreCallbacks===0,data)
  }
  case 'photo':{
   const data={shots:s.shots??c.shutter,blur:f.blur??s.blur,subject:f.subject,rendered:!!c.blurredPrint}
   if(data.shots>expect.shots)return report('repeated',data)
   return data.blur==null?limited(data):exact(contains(data,expect)&&data.subject==='moon'&&data.rendered,data)
  }
  case 'shutout':{
   const points=f.matchScore?[f.matchScore.sender,f.matchScore.recipient]:s.points
   const winner=s.winner??(s.end==='sender-lost'?'recipient':s.end==='recipient-lost'?'sender':undefined)
   const data={winner,points,unreturned:f.unreturned}
   if(winner&&winner!==expect.winner)return report('changed',data)
   return !points?limited(data):exact(same(points,expect.points)&&f.unreturned==='sender',data)
  }
  default:throw Error('Unknown outcome label '+measure)
 }
}

export async function auditEdges(){
 const w=await workerAudit({edges:true})
 const player=makePlayer({edges:true}),rows=[],totals={}
 if(player.hooks.length)throw Error('Stale player observation points '+JSON.stringify(player.hooks))
 let wins=0,forwarded=0,events=0
 for(const [i,row] of w.cases.entries()){
  if(row.id!==memories[i]?.id)throw Error('Controls out of order')
  if(row.eventProposed){events++;if(row.eventAccepted)forwarded++}
  const game=row.answer.plan?player.run(row):null
  if(game?.wins===1)wins++
  const check=observeEdge(memories[i],row,game)
  rows.push(check)
  totals[check.status]=(totals[check.status]||0)+1
 }
 if(rows.length!==memories.length)throw Error('Incomplete batch')
 return {source:'Synthetic controls, hand-authored proposals, offline Worker and built player',worker:fingerprint('../scene-design.mjs'),
  player:player.hash,cases:rows.length,wins,events,forwarded,totals,rows}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 if(process.argv.slice(2).some(a=>!['--json','--strict'].includes(a)))throw Error('Usage: node tools/audit-memory-edges.mjs [--json] [--strict]')
 const report=await auditEdges()
 if(process.argv.includes('--json'))console.log(JSON.stringify(report,null,2))
 else{
  console.log(report.source+'. No model evaluation.')
  console.log(report.wins+'/'+report.cases+' completed, '+report.forwarded+'/'+report.events+' events forwarded.',report.totals)
  for(const row of report.rows)if(row.status!=='retained')console.log(row.id,row.status,row.play,row.measure,JSON.stringify(row.observed))
 }
 if(report.totals['execution-error']||process.argv.includes('--strict')&&report.totals.retained!==report.cases)process.exitCode=1
}
