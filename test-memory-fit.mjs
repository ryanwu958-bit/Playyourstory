// No requests. These tests enter at the same draft boundary as the Worker.
import assert from 'node:assert/strict'
import test from 'node:test'
import {confirmedMention,playableDraft,strongerDraft,validStory} from './scene-design.mjs'
import {evidenceFor,namedSubject,orderedSteps,recoveryRole} from './memory-fit.mjs'
import {fixture} from './tools/outcome-fixtures.mjs'
import {memories} from './tools/memory-cases.mjs'
import {memories as extras} from './tools/memory-edge-cases.mjs'

const caseFor=id=>{
 const control=[...memories,...extras].find(c=>c.id===id)
 const {draft,brief}=fixture(control,control.proposal)
 return {draft,brief,memory:control.memory}
}
const mode=p=>p.mode==='catalog'?p.play:p.mode
const direct=new Set(['find','aim','catch','repair','share','claw'])
const change=(p,name)=>({...p,mode:direct.has(name)?name:'catalog',play:direct.has(name)?null:name,kitchen:null,recovery:null,sequence:null,journey:null})
function compare(id,alter,get=mode){
 const {draft,brief,memory}=caseFor(id)
 const expected=get(draft)
 const good=playableDraft(structuredClone(draft),memory,brief)
 const other=playableDraft(alter(structuredClone(draft)),memory,brief)
 assert(good&&other,id)
 for(const [a,b] of [[good,other],[other,good]]){
  const {plan}=strongerDraft(a,b,memory,brief.event)
  assert(validStory(plan,plan.id),id)
  assert.equal(get(plan),expected,id+' '+get(a.plan)+' or '+get(b.plan))
 }
}
test('The order of proposals does not decide between two conflicting actions',()=>{
 for(const [id,wrong] of Object.entries({
  '14a':'aim','14b':'rally','16a':'find','16b':'rally','17b':'repair','31a':'repair',
  '32b':'stack','35a':'snap','35b':'tend','38a':'snap','38b':'herd','43a':'simmer','43b':'pour',
  '44a':'dive','44b':'row',H04:'dive',H11:'drive',H20:'catch',H26:'aim'
 }))compare(id,d=>change(d,wrong))
})
test('A supported place, object or means of travel wins in either position',()=>{
 for(const [id,scene] of Object.entries({'08a':'bedroom','11b':'library','12b':'home','29b':'market','31a':'diner','37a':'farm','38b':'aquarium'})){
  compare(id,d=>({...d,scene}),p=>p.scene)
 }
 for(const [id,item] of Object.entries({H18:'flower',H19:'gift',H20:'cat',H25:'star'}))compare(id,d=>({...d,item}),p=>p.item)
 compare('24a',d=>({...d,journey:{...d.journey,travel:'train'}}),p=>p.journey.travel)
 compare('24b',d=>({...d,journey:{...d.journey,travel:'bike'}}),p=>p.journey.travel)
})
test('Keep the real last line after a near miss and preserve who picked it up',()=>{
 for(const [id,other] of [['25a','25b'],['25b','25a']]){
  const {draft,memory,brief}=caseFor(id)
  const quote=draft.journey.beats[2]
  draft.journey.beats[2]=caseFor(other).draft.journey.beats[2]
  assert.equal(playableDraft(draft,memory,brief).plan.journey.beats[2],quote)
 }
 for(const id of ['H13','H14','09b']){
  const {draft,memory,brief}=caseFor(id)
  const who=draft.recovery.helper
  brief.event.helper=draft.recovery.helper=who==='sender'?'recipient':'sender'
  assert.equal(playableDraft(draft,memory,brief).plan.recovery.helper,who)
 }
})
test('Somebody else holding a ticket does not make them the helper',()=>{
 for(const reply of ['My brother handed it over','We were trying to find it','Your aunt found it','Tu sais qui l’a retrouvé','I imagined picking it up','我看你捡起来了']){
  assert.equal(recoveryRole(reply),null,reply)
 }
})
test('Explicit chronology keeps objects, gestures and chapter actions together',()=>{
 for(const [id,wrong] of [['39a','39b'],['39b','39a'],['40a','40b'],['40b','40a']]){
  const {draft,memory,brief}=caseFor(id)
  const before=draft.sequence.steps
  draft.sequence=caseFor(wrong).draft.sequence
  const {plan}=playableDraft(draft,memory,brief)
  const after=plan.sequence.steps
  assert.deepEqual(after.map(s=>[s.item,s.gesture]),before.map(s=>[s.item,s.gesture]),id)
  assert.equal(plan.item,before[0].item)
  for(const step of after)assert(step.action.toLowerCase().includes(step.name.split(' ').at(-1)),step.action)
 }
 const ambiguous=caseFor('39a').draft.sequence
 for(const s of ['First the blue umbrella and yellow letter, then both again.','We planned to bring a yellow letter first, then a blue umbrella.','We had a yellow letter and a blue umbrella.'])
  assert.equal(orderedSteps(ambiguous,s),ambiguous)
})
test('Unplayed ideas and passive scenery carry no action weight',()=>{
 for(const [text,want] of [
  ['We almost went swimming but we kayaked at dusk.',['row']],
  ['We never went fishing. We swam across the cove.',['dive']],
  ['We wanted to play tennis. Instead we snapped a picture of the empty court.',['snap']],
  ['We planned to bake cookies but then we watered the herbs.',['tend']],
  ['We stayed by the oars and watched the boats. We had a camera and a fishing rod.',[]],
  ['The piano was beside the camera. Neither was ours.',[]],
  ['I wanted to photograph the flock. Instead we herded our sheep back into the barn.',['herd']],
  ['Nous avons ramé près de la rive. Nous n’avons jamais nagé.',['row']],
  ['Nunca nadamos. Remamos hasta la roca.',['row']],
  ['我们本来想去划船，后来游到了对岸。',['dive']],
  ['We swam to the island and we paddled home.',['row','dive']]
 ])assert.deepEqual(evidenceFor(text).actions,want,text)
})
test('A named illustration stays intact when a nearby object is mentioned',()=>{
 for(const p of [{item:'memento',name:'books'},{item:'gift',name:'my book bag'},{item:'gift',name:'your books'}]){
  assert.equal(namedSubject({...p,mode:'catalog',play:'stack'},'The books stayed in my book bag.',confirmedMention),null)
 }
})
test('Only activities with a first-hand action and a matching object get a vote',()=>{
 for(const [line,actions,vehicles=[]] of [
  ['We planted two small rose bushes.', ['tend']],
  ['We planted six seeds in the window box.', ['tend']],
  ['We drove the flock back to the pen.', ['herd']],
  ['Our puppy swam beside the canoe. We paddled.', ['row'],['boat']],
  ['Our little cousin and I swam across the river.', ['dive']],
  ['Our dog waited on the bank while we swam to the dock.', ['dive']],
  ['On our first date we took the train together.', [],['train']],
  ['You and your aunt took the train home.', [],['train']],
  ['Last summer we photographed the birds.', ['snap']],
  ['We went swimming last winter.', ['dive']]
 ]){
  const facts=evidenceFor(line)
  assert.deepEqual(facts.actions,actions,line)
  assert.deepEqual(facts.vehicles,vehicles,line)
 }
})
