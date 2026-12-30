// Offline scoring only. No calls to a model or access to production data.
// The three independent signals are planning, observed play and frame quality.
import { isDeepStrictEqual as same } from 'node:util'
import { memories } from './memory-cases.mjs'

const isRecord = x => !!x && typeof x === 'object' && !Array.isArray(x)
const get = (obj, key) => key.split('.').reduce((v, k) => isRecord(v) && Object.hasOwn(v, k) ? v[k] : undefined, obj)
const status = states => states.includes('fail') ? 'fail' : states.includes('unknown') ? 'unknown' : 'pass'
function counts(items) {
  const tally = { pass:0, fail:0, unknown:0, skipped:0 }
  for (const value of items) tally[value]++
  return tally
}
const groups = (items, key, tally) => Object.fromEntries(
  Object.entries(Object.groupBy(items, row => row[key])).map(([name, rows]) => [name, tally(rows)])
)
const asList = x => Array.isArray(x) ? x : [x]
const uniq = xs => new Set(xs).size === xs.length
const usable = x => typeof x === 'string' && x.trim().length > 0
const objectFields = new Set([
  'action','id','item','actor','color','scene','steps','ingredients',
  'recovery.helper','recovery.cause','sharing.kind','sharing.who','illustration.culprit.outcome',
  'kitchen.decoration.motif','kitchen.decoration.texture','kitchen.method','journey.travel'
])
function isQuestion(x) {
  return usable(x) && x.trim().length >= 6 && x.length <= 120 && /[?？]$/u.test(x.trim())
    && !/[<>@\p{Cc}]/u.test(x) && /\p{L}/u.test(x)
}
function expected(row) {
  return row.axis.startsWith('seen.') ? row.seen[row.axis.slice(5)] : row.plan[row.axis]
}

export function checkCorpus() {
  if (memories.length !== 100 || !uniq(memories.map(r=>r.id)) || !uniq(memories.map(r=>r.memory)))
    throw Error('Expected 100 distinct IDs and memories')
  for (const row of memories) {
    if (!/^(?:0[1-9]|[1-4][0-9]|50)[ab]$/.test(row.id) || !usable(row.memory) || row.memory.length > 1100 ||
        !usable(row.locale) || !usable(row.topic) || !row.plan.action || !Object.keys(row.seen).length ||
        Object.keys(row.plan).some(k => !objectFields.has(k)) || expected(row) === undefined)
      throw Error('Invalid benchmark row ' + row.id)
    if (row.plan.ingredients) {
      const {include,exclude=[]} = row.plan.ingredients
      if (!include.length || !uniq([...include,...exclude])) throw Error('Bad recipe ' + row.id)
    }
  }
  for (const [a,b] of Object.values(Object.groupBy(memories, r=>r.pair))) {
    if (!b || a.axis !== b.axis || a.topic !== b.topic || a.locale !== b.locale || same(expected(a), expected(b)))
      throw Error('Invalid contrast ' + a.id)
  }
  return { cases:memories.length, pairs:memories.length/2, locales:groups(memories,'locale',rows=>rows.length),
    topics:groups(memories,'topic',rows=>rows.length),
    playbackOnlyAxes:memories.filter(r => r.id.endsWith('a') && r.axis.startsWith('seen.')).length }
}

// Select the interaction a plan asks for, never its title, captions, or nouns in dressing.
export function actionOf(answer) {
  const p = answer.plan
  if (!p) return isQuestion(answer.question) ? 'ask' : undefined
  if (p.mode === 'catalog') return p.play || 'catalog:' + p.id
  if (p.mode === 'journey' && !p.journey?.pursuer && ['road','bike'].includes(p.journey?.travel)) return 'drive'
  return p.mode
}
// Project generated data onto the original contrast axes. This adapter runs
// only in the offline benchmark. It never selects controls for the player.
// Each match requires an actual control or effect. Quoting a sport in a title,
// or naming an object in scenery, cannot turn a search into a rally.
function composedFields(p) {
  const {objects,beats,tone}=p.score
  const result={item:p.item,color:p.color,scene:p.scene}
  const actions=new Set()
  const mark=(name,ok)=>{if(ok)actions.add(name)}
  const prop=(b,i)=>objects[b[i]]
  const touches=(b,...types)=>['subject','target'].some(key=>types.includes(prop(b,key)?.item))
  const quoted = b => [b.source,prop(b,'subject').source,prop(b,'target')?.source].filter(Boolean).join(' ').toLowerCase()
  const find=(controls,re)=>beats.find(b=>controls.includes(b.control)&&re.test(quoted(b)))
  const text=beats.map(quoted).join(' ')
  const moving=['carry','trace','steady']
  const aiming=['release','intercept']
  const manipulating=[...moving,...aiming]
  const sport=find(aiming,/squash|table tennis|tennis|ping.pong|badminton|网球|羽毛球|乒乓球|壁球/u)
  if(sport&&touches(sport,'ball','racket','memento')){
    // Historical sport IDs describe different court surfaces. The generated
    // program has a fixed wire ID, so inspect which sport its action quotes.
    const words=quoted(sport)
    result.id=/table tennis|乒乓球|ping.pong/u.test(words)?108:/squash|壁球/u.test(words)?114:4
    actions.add('rally')
  }
  mark('aim',find(aiming,/bounc|trick shot|toss|launch/i))
  mark('vigil',tone==='tender'&&beats.some(b=>b.control==='stay'))
  mark('echo',beats.some(b=>b.control==='echo'))
  mark('dance',beats.some(b=>b.effect==='spin'&&/danc|spun/.test(quoted(b))))
  mark('claw',find(manipulating,/claw|娃娃机|夹到/u))
  mark('find',beats.some(b=>b.control==='uncover'))
  mark('maze',find(moving,/maze|labyrinthe|perdus|lost|sortie/))
  mark('journey',find(moving,/ran after|chas|around|run|rode|train|bike|追|绕|圈|车|remamos/u))
  mark('fish',find(manipulating,/fish|pier/))
  mark('sneak',beats.some(b=>b.effect==='hide'||b.control==='stay'&&/躲|等/u.test(b.source)))
  mark('herd',find(moving,/rounding|lamb|gate/))
  mark('tend',find(manipulating,/arro[s]|regar|versais|water/))
  mark('row',find(moving,/remo|remamos/))
  mark('dive',find(moving,/nadamos/))
  mark('snap',find([...aiming,'steady'],/camera|frame|shutter|photo|photograph/))
  mark('repair',find(moving,/repair|fitted|pieces|clasp|put .*together|修好/u))
  mark('stack',find(manipulating,/stack/))
  mark('mishap',beats.some(b=>b.effect==='spill'||b.effect==='scatter'))
  mark('catch',beats.some(b=>b.control==='intercept'&&/catch|atrap/.test(quoted(b))))
  const trip=beats.find(b=>moving.includes(b.control)&&touches(b,'train','bike'))
  if(trip)result['journey.travel']=touches(trip,'train')?'train':'bike'
  const guard=beats.findLast(b=>touches(b,'dog','cat')&&
    (b.effect==='leave'||b.control==='intercept'||b.effect==='hide')&&/stole|snatch|steal|rob|llevó|偷/u.test(text))
  if(guard){
    result.actor=touches(guard,'dog')?'dog':'cat'
    result['illustration.culprit.outcome']=guard.effect==='leave'?'stole':'missed'
    actions.add('guard')
  }
  const helper=beats.findLast(b=>['give','lift','reveal'].includes(b.effect)&&touches(b,p.item)&&
    /picked|slipped|return|found|找回|捡|拾|limpia/u.test(b.source.toLowerCase()))
  if(helper){
    result['recovery.helper']=helper.who
    if(beats.some(b=>touches(b,p.item)&&/drop|掉/u.test(b.source)))result['recovery.cause']='drop'
    actions.add('recover')
  }
  const share=beats.findLast(b=>['give','meet'].includes(b.effect)&&touches(b,p.item))
  if(share&&/sav|hid|split|croissant|bigger|larger|part|grosse|留|份|块/u.test(text)){
    result['sharing.kind']=/bigger|larger|grosse|大块|大小不一/u.test(text)?'larger':
      /equal|iguales|一样大|一人一份/u.test(text)?'equal':'save'
    result['sharing.who']=share.who==='sender'?'recipient':share.who==='recipient'?'sender':share.who==='together'?'both':undefined
    actions.add('share')
  }
  mark('grill',find(manipulating,/grill|burnt|烧烤|烤虾|翻面/u))
  mark('simmer',find(manipulating,/hotpot|cook|bubbl/))
  mark('pour',find(manipulating,/pour|mezcl|倒/u))
  mark('kitchen',find(manipulating,/bak|pan|mix|mezcl|flipp|cook|icing|厨房|奶茶|煎饼|摊/u))
  if(beats.some(b=>b.effect==='spin'&&touches(b,'pancake')))result['kitchen.method']='flip'
  if(/wonky|folded over/.test(text))result['kitchen.decoration.texture']='wonky'
  else if(/burnt/.test(text))result['kitchen.decoration.texture']='burnt'
  const decoration=beats.find(b=>touches(b,'cake')&&touches(b,'moon','star'))
  if(decoration)result['kitchen.decoration.motif']=touches(decoration,'moon')?'moon':'star'
  const ingredients={flour:/flour/,milk:/milk|牛奶/u,tea:/\btea\b|^茶$/u,pearl:/pearl|珍珠/u,honey:/honey|蜂蜜/u,strawberry:/strawberr|草莓/u}
  result.ingredients=objects.map(o=>Object.keys(ingredients).find(key=>ingredients[key].test(o.source.toLowerCase()))||o.item).sort()
  // Two-step contrasts check both physical order and the object being moved.
  result.steps=beats.map(b=>{
    const q=prop(b,'subject')
    const gesture=b.control==='uncover'?'collect':moving.includes(b.control)?
      (/修|mend|repair/u.test(b.source)?'mend':'guide'):b.control
    return [q.item,q.color,gesture].join(':')
  })
  if(new Set(beats.map(b=>b.subject)).size>1)actions.add('sequence')
  result.action=[...actions].sort()
  return result
}
function field(answer, key) {
  if (answer.plan?.mode==='composed') {
    try { return composedFields(answer.plan)[key] } catch { return undefined }
  }
  if (key === 'action') return actionOf(answer)
  if (key === 'ingredients') {
    const values = answer.plan?.kitchen?.ingredients
    return Array.isArray(values) ? values.map(v=>v?.item).sort() : undefined
  }
  if (key === 'steps') {
    const values = answer.plan?.sequence?.steps
    return Array.isArray(values) ? values.map(v => [v?.item,v?.color,v?.gesture].join(':')) : undefined
  }
  return get(answer.plan,key)
}
function matches(key, value, target) {
  if (key==='action' && Array.isArray(value)) return value.some(x=>asList(target).includes(x))
  if (key === 'ingredients') {
    return Array.isArray(value) && target.include.every(x=>value.includes(x)) &&
      !(target.exclude || []).some(x=>value.includes(x))
  }
  if (key === 'steps') return same(value,target)
  return asList(target).includes(value)
}
function planResult(row, answer, validator) {
  if (!answer) return { status:'unknown', misses:[] }
  const misses=[]
  if (answer.error || answer.reason || !(answer.plan || answer.question)) return {status:'fail',misses:['no-result']}
  if (answer.question != null && answer.plan != null) misses.push('two-results')
  if (answer.plan) {
    let valid=false
    try { valid = validator(answer.plan, answer.plan.id) === true } catch {}
    if (valid && answer.plan.mode==='composed') {
      const {objects,beats,tone}=answer.plan.score
      valid=[...objects,...beats].every(x=>row.memory.includes(x.source)) && row.memory.includes(answer.plan.ending)
        && (tone==='tender'||new Set(beats.map(b=>b.control)).size>1)
    }
    if (!valid) misses.push('invalid-plan')
  }
  if (answer.question && row.locale === 'zh' && !/\p{Script=Han}/u.test(answer.question)) misses.push('wrong-script')
  for (const [key,target] of Object.entries(row.plan))
    if (!matches(key,field(answer,key),target)) misses.push(key)
  return { status:misses.length ? 'fail' : 'pass', misses }
}
function observations(row, seen) {
  const misses=[], missing=[]
  for (const [key,target] of Object.entries(row.seen)) {
    const value = get(seen,key)
    if (value == null) missing.push(key)
    else if (!same(value,target)) misses.push(key)
  }
  return { status:misses.length ? 'fail' : missing.length ? 'unknown' : 'pass', misses, missing }
}
function reviewResult(row, review) {
  if (row.plan.action === 'ask') return {status:'skipped'}
  const score = Number.isInteger(review?.score) && review.score >= 0 && review.score <= 100 ? review.score : null
  if (review?.contradiction === true || review?.status === 'fail')
    return {status:'fail', score, contradiction:review.contradiction === true}
  if (review?.status !== 'pass' || review.contradiction !== false || score === null) return {status:'unknown'}
  return {status:score >= 85 ? 'pass' : 'fail', score, contradiction:false}
}

// The recognizer is a prediction, not a report of what was actually drawn.
// Nine positive stories guard role direction, count, landmark and resolution.
// The other 91 are equally important, since an unrelated memory must never be hijacked.
export function circuitResult(row, circuit) {
  if (circuit === undefined) return {status:'unknown', misses:[]}
  const { lead, laps, landmark, end } = row.seen
  if (!lead) return circuit === null ? {status:'pass', misses:[]} : {status:'fail',misses:['false-trigger']}
  if (!isRecord(circuit)) return {status:'fail',misses:['missed-trigger']}
  const target = {animal:lead === 'person' ? 'dog' : lead, chaser:lead === 'person' ? 'pet' : 'person',
    explicitLaps:true, laps, landmark, ending:end, ...circuitDetails[row.id] }
  const misses = Object.keys(target).filter(k => circuit[k] !== target[k])
  return {status:misses.length ? 'fail' : 'pass', misses}
}
const circuitDetails={
  '01a':{runner:'recipient', plateColor:'blue', carries:'chicken', grill:true, stole:true},
  '02a':{runner:'sender', carries:'scarf'}, '02b':{runner:'sender', carries:'scarf'},
  '26a':{runner:'sender', petName:'Boots', carries:'scarf'}, '26b':{runner:'sender', petName:'Boots', carries:'scarf'},
  '30a':{runner:'sender', ground:'sand', stole:false}, '30b':{runner:'sender', ground:'sand', stole:false},
  '45a':{runner:'recipient', landmarkColor:'yellow', carries:'sock'}, '45b':{runner:'recipient', carries:'sock'}
}

export function checkCircuits(recognize) {
  const data = memories.map(row=>{
    let result
    try {
      const output=recognize(row.memory)
      result = output === undefined || output?.then ? {status:'fail', misses:['invalid-result']} : circuitResult(row,output)
    } catch { result={status:'fail', misses:['threw']} }
    return {id:row.id,positive:!!row.seen.lead,...result}
  })
  const positive=data.filter(r=>r.positive), negative=data.filter(r=>!r.positive)
  return {type:'pet-circuit-only', cases:data.length, positives:counts(positive.map(r=>r.status)),
    negatives:counts(negative.map(r=>r.status)), failures:data.filter(r=>r.status!=='pass') }
}
function readAnswers(records) {
  if (!Array.isArray(records)) throw Error('Expected an array of responses')
  const byId=new Map()
  for (const [index,r] of records.entries()) {
    const row = isRecord(r) && memories.find(m=>m.id===r.id)
    if (!row) throw Error('Unknown or missing case ID at response ' + (index+1))
    if (byId.has(r.id)) throw Error('Duplicate response for ' + r.id)
    if (r.memory != null && r.memory !== row.memory) throw Error('Memory mismatch for ' + r.id)
    if (r.seen != null && !isRecord(r.seen)) throw Error('Invalid observations for ' + r.id)
    if (r.review != null && !isRecord(r.review)) throw Error('Invalid review for ' + r.id)
    byId.set(r.id, r)
  }
  return byId
}
const summary = data => Object.fromEntries(['plan','seen','review','circuit','complete'].map(k=>
  [k, counts(data.map(row=>row[k].status))]))
export function score(records, validator) {
  checkCorpus()
  if (typeof validator !== 'function') throw Error('Provide the game engine’s validStory validator')
  const answers=readAnswers(records)
  const cases=memories.map(row=>{
    const {id,pair,topic,locale,axis}=row
    const a=answers.get(id)
    const plan=planResult(row,a,validator), seen=observations(row,a?.seen), review=reviewResult(row,a?.review)
    const circuit=circuitResult(row,a?.circuit)
    const complete={status:status([plan.status,seen.status,review.status,...(a?.circuit!==undefined?[circuit.status]:[])])}
    return {id,pair,topic,locale,axis,plan,seen,review,circuit,complete}
  })
  return reportFor(cases,answers.size,answers)
}

// Build the same report from redacted checkpoints. On resumed runs the raw
// values are deliberately gone. A passing pair has disjoint accepted values.
export function reportFor(cases,provided,answers) {
  const pairs=[...Map.groupBy(cases,x=>x.pair).values()].map(([a,b])=>{
    const axis=a.axis, byPlay=axis.startsWith('seen.')
    const x=answers?.get(a.id), y=answers?.get(b.id)
    const read=answer=>byPlay ? get(answer,axis) : answer && field(answer,axis)
    const left=read(x),right=read(y)
    const relevant = byPlay ? 'seen' : 'plan'
    const bothCorrect = a[relevant].status === 'pass' && b[relevant].status === 'pass'
    const distinct = !answers ? (bothCorrect ? true : null) :
      left == null || right == null ? null : !same(left,right)
    const result=status([a.plan.status,b.plan.status,a[relevant].status,b[relevant].status,
      distinct===null ? 'unknown' : distinct ? 'pass' : 'fail'])
    return {pair:a.pair,axis,distinct,status:result}
  })
  return { version:1, coverage:{provided,total:memories.length},
    totals:summary(cases), contrast:counts(pairs.map(x=>x.status)), byLocale:groups(cases,'locale',summary),
    byTopic:groups(cases,'topic',summary), pairs, cases }
}

// Compare the same case on the same evidence layer. Missing runs never become wins.
export function compare(before,after) {
  const result={}
  for (const key of ['plan','seen','review','circuit','complete','contrast']) {
    const pair=key==='contrast', items = report=>pair ? report.pairs : report.cases
    const states=report=>new Map(items(report).map(r=>[pair?r.pair:r.id, pair?r.status:r[key].status]))
    const prev=states(before), next=states(after)
    const group={improved:[],regressed:[],lostEvidence:[],newEvidence:[],unchanged:0,unscored:0}
    const known=s=>s==='pass'||s==='fail'
    for (const [id,a] of prev) {
      const b=next.get(id)
      if (known(a) && known(b)) {
        if (a===b) group.unchanged++
        else group[b==='pass'?'improved':'regressed'].push(id)
      } else if (known(a)) group.lostEvidence.push(id)
      else if (known(b)) group.newEvidence.push(id)
      else group.unscored++
    }
    result[key]=group
  }
  return result
}
