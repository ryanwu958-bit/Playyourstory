// Run node --test test-ticket-return.mjs. No artwork, requests or storage.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {memoryRescue} from './memory-rescue.mjs'
const setup=(event,reply,helper='recipient',extra={})=>({
 memory:event+'. '+reply+'.',name:'entrada',item:'ticket',friendOf:['Mia','Leo'],prop(){},
 p:{mode:'recover',edition:2,item:'ticket',name:'entrada',recovery:{cause:'lost',helper,event,reply}},...extra
})
const main=['Perdiste la entrada del concierto','Volví al coche y te la traje']
const reverse=['Perdí la entrada','Volviste al auto y me la trajiste']
test('A Spanish ticket return plays one quiet handoff and chooses the right character',()=>{
 for(const [pair,helper,owner,place] of [[main,'sender','recipient','coche'],[reverse,'recipient','sender','auto']]){
  const spec=memoryRescue(setup(...pair,owner))
  assert.ok(spec?.quiet&&spec.noBurst&&spec.noRush)
  assert.equal(spec.facts.helper,helper)
  assert.equal(spec.facts.owner,owner)
  assert.equal(spec.facts.setting,'car')
  assert.ok(spec.tip.includes('Recoge la entrada junto al '+place))
  assert.ok(spec.goal.includes('Entrega la entrada a '+(owner==='recipient'?'Mia':'Leo')))
  for(const method of ['touch','keys']){
   const fail=()=>assert.fail('scored '+method)
   let finished=0
   const host={live:true,age:0,left:spec.waves[0],add:fail,slip:fail,bonus:fail,finishWave(){finished++}}
   const w=spec.make(host)
   for(let i=0;i<300&&!finished;i++){
    const s=w.status()
    if(s.ready){
     assert.equal(s.acting,helper)
     if(method==='keys'){w.key('Enter');w.key(s.arrow)}
     else{w.tap(s.from.x,s.from.y);w.move(s.to.x,s.to.y);w.up(s.to.x,s.to.y)}
    }
    host.age+=.05;host.left-=.05;w.step(.05)
   }
   assert.equal(finished,1)
   assert.equal(w.status().end,'returned')
   assert.equal(w.status().done,true)
  }
 }
})
test('A return need not involve a car',()=>{
 for(const [e,r,target] of [
  ['Perdiste los boletos','Te los devolví','los boletos'],
  ['Extravié el billete','Me lo trajiste','el billete'],
  ['Perdiste las entradas','Te devolví las entradas','las entradas']
 ]){
  const spec=memoryRescue(setup(e,r))
  assert.equal(spec?.facts.setting,'room',e)
  assert.ok(spec.tip.includes('Recoge '+target))
 }
})
test('No stale, imagined, mismatched or replacement ticket award',()=>{
 for(const [event,reply] of [
  ['No perdiste la entrada','Te la traje'],
  ['Perdiste la entrada','Volví al coche, pero no te la traje'],
  ['Perdiste la entrada','Casi te la traje'],
  ['Perdiste la entrada','Te traje otra entrada'],
  ['Perdiste la entrada','Te traje una entrada nueva'],
  ['Perdiste la entrada','Te lo traje'],
  ['Perdiste la entrada','Me la trajiste'],
  ['Perdiste la entrada','Te traje la cámara'],
  ['Perdiste las llaves','Te las traje'],
  ['Perdiste la entrada','Volví al coche'],
  ['Perdiste la entrada','Otra persona te la trajo']
 ])assert.equal(memoryRescue(setup(event,reply)),null,reply)
 const k=setup(...main)
 k.p.edition=1
 assert.equal(memoryRescue(k),null)
})
