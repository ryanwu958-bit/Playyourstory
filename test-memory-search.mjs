// Node 22+. All scenes are synthetic. No DOM, repository or remote model is needed.
import test from 'node:test'
import assert from 'node:assert/strict'
import {memorySearch} from './memory-search.mjs'

const ring='On the tide line, we searched for the ring for hours, lifting one shell after another. We never found it.'
const glasses='I lost my glasses on squash court three. All I remember is searching for them after your last serve.'
const found='I searched for my ring on the beach. You found it under a shell.'
function kit(memory=ring,item='ring',scene='beach'){
 return {memory,item,name:item,prop(){},p:{mode:'find',edition:2,item,name:item,scene,ending:'We never found it'}}
}
function play(k){
 const spec=memorySearch(k)
 assert.ok(spec,k.memory)
 assert.equal(spec.id,'memorySearch')
 assert.ok(spec.ownSet&&spec.quiet&&spec.noRush&&spec.noBurst)
 let finished=0
 const taboo=()=>assert.fail('a search must not be scored')
 const host={live:true,left:spec.waves[0],age:0,add:taboo,slip:taboo,bonus:taboo,finishWave(){host.left=0;finished++}}
 const world=spec.make(host)
 const step=()=>{host.age+=.05;host.left-=.05;world.step(.05)}
 const advance=(n=22)=>{for(let j=0;j<n;j++)step()}
 const tap=(pt)=>{world.tap(pt.x,pt.y);world.up(pt.x,pt.y)}
 return {host,world,spec,status:world.status,step,tap,advance,wins:()=>finished}
}

test('preserve legacy, overrides, other modes, unrelated or imaginary events',()=>{
 for(const fields of [{edition:1},{edition:null},{mode:'sequence'},{mode:'catalog'},{chosenPlay:'find'},{item:'camera'}]){
  const k=kit()
  Object.assign(k.p,fields)
  assert.equal(memorySearch(k),null)
 }
 for(const memory of [
  'I nearly lost the ring.','We never lost the ring.','The ring was right here.',
  'We played hide and seek with a ring.','We searched for the ring in a scavenger hunt.',
  'I lost the match while wearing my ring.','My ring caught the light. I lost a key later.',
  'We searched for my keys under the ring.','We imagined looking for my ring.',
  'I lost my ring case at the beach.','I searched for a picture of the ring.'
 ])assert.equal(memorySearch(kit(memory)),null,memory)
 assert.equal(memorySearch(kit('I lost my squash match wearing my glasses.','glasses','court')),null)
 for(const bad of [null,{},kit(''),{...kit(),prop:null}])assert.equal(memorySearch(bad),null)
})

test('a named destination and a lost item are separate facts',()=>{
 const f=memorySearch(kit(glasses,'glasses','court')).facts
 assert.equal(f.courtNo,3)
 assert.equal(f.setting,'court')
 assert.equal(f.outcome,'unsaid')
 assert.equal(f.action,'scan')
 assert.equal(f.searcher,'sender')
 const beach=memorySearch(kit()).facts
 assert.equal(beach.outcome,'missing')
 assert.equal(beach.action,'lift')
 assert.equal(beach.searcher,'together')
 assert.equal(memorySearch(kit('I searched for my ring on the beach. There were no shells.')).facts.action,'scan')
})

test('a different object, negation, a guess or a photograph cannot confer success',()=>{
 for(const ending of [
  'We almost found it.','I thought I found it.','I found a different ring.',
  'You never found it.','No one found it.','I wished I found it.','I found my keys.',
  'We found it in a photo.','I found it impossible to replace.','We found another ring.',
  'I found a picture of it.','I found my glasses instead.','Someone claimed they found it.',
  'I found a key. We found it beside the bench.','I dreamed I found it.'
 ]){
  const spec=memorySearch(kit('We searched for the ring. '+ending))
  assert.notEqual(spec?.facts.outcome,'found',ending)
 }
 for(const [memory,outcome] of [
  ['I searched for my ring. Nobody found it.','missing'],
  ['The ring was never found.','missing'],
  ['We lost the ring. I could not find it.','missing'],
  ['I lost my ring and found my phone instead.','unsaid'],
  ['I lost my ring. You found it.','found'],
  ['I lost the ring. We found it under a shell.','found'],
  ['I lost the ring. We could not find it at first. Then we found it.','found'],
  ['我的戒指丢了，最后没找到。','missing'],
  ['我的戒指丢了，最后找到了。','found'],
  ['我的戒指丢了。','unsaid']
 ])assert.equal(memorySearch(kit(memory))?.facts.outcome,outcome,memory)
})

test('idle, cancel, invalid coordinates and repeated checks cannot finish a search',()=>{
 const v=play(kit())
 v.advance(5000)
 assert.equal(v.status().checked,0)
 assert(v.host.left>0)
 v.world.cancel()
 v.tap({x:0,y:0})
 v.tap({x:NaN,y:NaN})
 assert.equal(v.world.key('m'),false)
 v.advance()
 const pt=v.status().from
 for(let j=0;j<4;j++){v.tap(pt);v.advance()}
 assert.equal(v.status().checked,1)
 assert.equal(v.wins(),0)
 v.world.wave()
 assert.equal(v.status().checked,0)
})

for(const [name,k,outcome] of [['empty beach',kit(),'missing'],['court',kit(glasses,'glasses','court'),'unsaid'],['found',kit(found),'found']]){
 for(const method of ['bot','tap','drag','keyboard']){
  test(name+' via '+method+' ends once and preserves the result',()=>{
   const v=play({...k,reducedMotion:method==='keyboard'})
   const {world,status,step,tap}=v
   if(method==='keyboard'){assert(world.key('ArrowDown'));assert.equal(status().selected,3)}
   for(let j=0;j<380&&!v.wins();j++){
    if(method==='bot')world.bot()
    else if(status().ready){
     const {from:a,to:b}=status()
     if(method==='tap')tap(a)
     if(method==='drag'){world.tap(a.x,a.y);world.move(b.x,b.y);world.up(b.x,b.y)}
     if(method==='keyboard')world.key(j%2?' ':'Enter')
    }
    step()
   }
   const end=status()
   assert.equal(end.end,outcome)
   assert.equal(end.discovered,outcome==='found')
   assert.equal(end.done,true)
   assert.equal(end.order.length,new Set(end.order).size)
   if(outcome!=='found')assert.equal(end.checked,end.spots)
   for(let j=0;j<100;j++){world.bot();world.key('Enter');tap(end.from);step()}
   assert.equal(v.wins(),1)
  })
 }
}

test('a quick continuous sweep checks each glint along the path',()=>{
 const {world,advance,status,wins}=play(kit(glasses,'glasses','court'))
 world.tap(44,160);world.move(546,160);world.up(546,160)
 advance(55)
 assert.equal(status().checked,3)
 world.tap(568,261);world.move(95,261);world.up(95,261)
 advance(55)
 assert.equal(status().checked,6)
 assert.equal(wins(),1)
})

test('the missing target stays inside the reference card and never appears as a prize',()=>{
 const draws=[],roles=[]
 const noop=()=>{},gradient=()=>({addColorStop:noop})
 const ctx=new Proxy({save:noop,restore:noop,createLinearGradient:gradient},{get:(o,k)=>o[k]||noop})
 const k={...kit(),prop:(...args)=>draws.push(args),drawPilot:(x,y,z,pose,face,alt)=>roles.push(alt),searchCtx:ctx}
 const {spec,world,advance,status,wins}=play(k)
 spec.cameo(.4);spec.inspect();spec.cameo(1.8,true)
 assert.equal(draws.length,0)
 world.paint(0,.05)
 assert.equal(draws.length,1)
 assert.ok(draws[0][1]<64&&draws[0][2]<40)
 assert.equal(new Set(roles).size,2)
 for(let j=0;j<18&&!status().done;j++){world.key('Enter');advance()}
 assert.equal(wins(),1)
 world.paint(2,.05,1.9)
 assert.equal(draws.length,1)
})

test('one genuine discovery uses the original painted subject',()=>{
 const draws=[],stage=[],noop=()=>{}
 const ctx=new Proxy({drawImage:(im)=>stage.push(im)},{get:(o,k)=>o[k]||noop})
 const art={complete:true,naturalWidth:600}
 const k={...kit(found),stage:art,prop:(...args)=>draws.push(args),searchCtx:ctx}
 const {spec}=play(k)
 spec.cameo(1.8,true)
 assert.equal(draws.length,1)
 assert(draws[0][1]>100)
 assert.equal(stage[0],art)
})

test('localized searches keep the unresolved outcome and prompts',()=>{
 for(const [body,label,tip] of [
  ["J’ai perdu ma bague sur la plage. On ne l’a jamais retrouvée.",'bague','À retrouver'],
  ["Perdí mi anillo en la playa. Nunca lo encontramos.",'anillo','En busca de']
 ]){
  const k=kit(body);k.name=k.p.name=label
  const game=memorySearch(k)
  assert.equal(game?.facts.outcome,'missing')
  assert(game.tip.startsWith(tip))
 }
})
