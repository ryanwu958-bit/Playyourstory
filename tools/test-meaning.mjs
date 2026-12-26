// Run node tools/test-meaning.mjs from the repository root.
// The findings refer to individual local functions. No model calls or hand-written game plans.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {join,resolve} from 'node:path'
const repo=resolve(process.argv[2]||'.')
const prefix=process.argv[3]
const load=key=>import(pathToFileURL(join(repo,key+'.mjs')).href)
const {petCircuitFacts}=await load('pet-circuit')
const {transitRideFacts}=await load('transit-ride')
const {sportRally}=await load('sport-rally')
const {tableDetails,stepMechanic}=await load('memory-play')
const {portionFromWords,racketSport,quietPlan}=await load('scene-design')
const frozen=JSON.parse(readFileSync(new URL('./meaning-cases.json',import.meta.url)))
if(frozen.length!==240||new Set(frozen.map(q=>q.id)).size!==240)throw Error('Incomplete bilingual fixture')
const probes=[
 ['write','trace','Write initials','写下名字'],['photo','snap','Take a photo','拍照'],
 ['row','row','Row the boat','划船'],['pour','pour','Pour a cup','倒茶'],['water','tend','Water the roses','浇水'],
 ['stack','stack','Stack cups','叠起杯子'],['dance','dance','Dance','跳舞'],['jump','dash','Jump','跳过水坑'],['throw','aim','Throw','扔出纸飞机']
]
const yes=x=>x?'yes':'no'
const none=x=>x||'none'
const rows=[]
const out={}
const compare=(key,caseInfo,want,got)=>{
 const {id,language,topic,memory}=caseInfo
 const status=!want?got?'falseActivation':'correctDecline':!got?'missing':Object.entries(want).some(([key,v])=>String(got[key])!==v)?'wrong':'correct'
 const diffs=status==='wrong'?Object.fromEntries(Object.entries(want).filter(([k,v])=>String(got[k])!==v).map(([k,v])=>[k,v+' -> '+(got[k]??'?')])):null
 const bucket=out[key]??={correct:0,wrong:0,missing:0,falseActivation:0,correctDecline:0}
 bucket[status]++
 rows.push({key,id,language,topic,status,diffs,want,got,memory})
}
const without=(fields,...keys)=>Object.fromEntries(Object.entries(fields).filter(([k])=>!keys.includes(k)))
for(const q of frozen){
 const {memory:m,want:{kind,...w},language,topic}=q
 const p=petCircuitFacts(m),t=transitRideFacts(m),b=sportRally({memory:m}),a=racketSport(m),h=portionFromWords(m),d=tableDetails(m)
 compare('pet',q,kind==='pet'?w:null,p&&{pet:p.animal,pursuer:p.chaser,who:p.runner,laps:p.explicitLaps?p.laps:'unspecified',anchor:p.landmark,ending:p.ending,carry:none(p.carries),color:p.carryColor})
 compare('transit',q,kind==='transit'?w:null,t&&{vehicle:t.vehicle,mode:t.mode,who:t.runner,last:yes(t.last),outcome:t.outcome,past:yes(t.missedStop),extra:t.extra,alight:yes(t.alight),wave:yes(t.wave)})
 const sport=kind==='sport'&&['tennis','tabletennis','badminton','pickleball','squash'].includes(w.sport)?{sport:w.sport}:null
 compare('racket-player',q,sport,b&&{sport:b.id.toLowerCase()})
 compare('racket-planner',q,sport,a&&{sport:a.name.toLowerCase().replaceAll(' ','')})
 compare('portion',q,kind==='share'?without(w,'food','sleeper'):null,h&&{split:h.kind,who:h.who})
 if(w.sleeper)compare('sleeping-pet',q,{sleeper:w.sleeper},{sleeper:none(d.animal)})
 if(kind==='quiet'){
  const qplan=quietPlan(m)
  compare('quiet-distance',q,{distance:w.distance},qplan&&{distance:qplan.vigil.together==='apart'?'far':'near'})
 }
 if(topic==='S'){
  const acts=w.acts.split(',')
  for(const [name,control,en,zh] of probes){
   const action=language==='zh'?zh:en
   const kind=stepMechanic({gesture:'time',action},m,'beat')
   compare('step-verbs',q,acts.includes(name)?{control}:null,kind==='beat'?null:{control:kind})
  }
 }
}
console.table(out)
const errors=rows.filter(x=>!['correct','correctDecline'].includes(x.status))
if(prefix){
 writeFileSync(prefix+'.json',JSON.stringify({summary:out,errors},null,2))
 writeFileSync(prefix+'.ndjson',rows.map(x=>JSON.stringify(x)).join('\n')+'\n')
}
for(const q of errors)console.log([q.key,q.id,q.status,JSON.stringify(q.diffs||q.want||q.got),q.memory].join(' '))

if(errors.length){console.error(errors.length+' mismatches on '+new Set(errors.map(e=>e.id)).size+' of 240 memories');process.exitCode=1}
