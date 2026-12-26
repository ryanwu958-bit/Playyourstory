// Run offline with node --test test-transit-detail.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {transitRideFacts as read,transitRide} from './transit-ride.mjs'

const train='Our bike tires were flat so we took the last train to the lighthouse, with my scarf tied to my suitcase.'

test('The actual last train and its suitcase stay together',()=>{
 const f=read(train)
 assert.deepEqual([f.vehicle,f.mode,f.runner,f.last,f.destination,f.arrival],['train','ride','both',true,'lighthouse','lighthouse'])
 assert.deepEqual([f.scarf,f.suitcase,f.bagOwner],['plain','plain','sender'])
 assert.ok(f.landmarks.includes('lighthouse'))
})
test('Keep destination, scarf, vehicle, suitcase and owner distinct',()=>{
 for(const [memory,expected] of [
  ['We took the blue train to the windmill, with my red scarf tied to your yellow suitcase.',['windmill','blue','red','yellow','recipient']],
  ['I boarded the last train to a lighthouse. I tied your white scarf to the handle of my black suitcase.',['lighthouse','','white','black','sender']],
  ['We caught bus 52 to the lighthouse. My scarf was wrapped around our green roller bag.',['lighthouse','','plain','green','both']],
  ['我们坐火车到灯塔，我把红围巾系在蓝色行李箱上。',['lighthouse','','red','blue',undefined]],
  ['我坐火車去風車，我把藍圍巾綁在你的紅色行李箱上。',['windmill','','blue','red','recipient']],
  ['We took a train. You knotted a pink scarf around the suitcase. ',[undefined,'','pink','plain',undefined]]
 ]){
  const f=read(memory)
  assert.deepEqual([f.destination,f.color,f.scarf,f.suitcase,f.bagOwner],expected,memory)
 }
 const f=read('We rode train 42 from New York to a windmill.')
 assert.deepEqual([f.number,f.departure,f.arrival],['42','New York','windmill'])
})
test('No extra landmark from a missed or unrelated journey',()=>{
 for(const memory of [
  'We missed the last train to the lighthouse.',
  'We ran for the train to the lighthouse, but missed it.',
  'We rode the train to the lighthouse but never got there.',
  'We rode a train to the lighthouse but it was cancelled.',
  'We caught the train to the windmill, but missed our stop.',
  'We took the train to the lighthouse museum.',
  'We took the train home. A poster showed a train to the windmill.',
  'We rode a train to York and cycled to the lighthouse.',
  'We took a train from York before biking to the lighthouse.',
  'We took the train home but imagined taking the train to a windmill.',
  '我们搭火车到灯塔站。','我坐火車去風車博物館。','我们坐火车去灯塔，但是没到。'
 ]){
  const f=read(memory)
  assert.ok(f,memory)
  assert.equal(f.destination,undefined,memory)
  assert.ok(!f.landmarks.some(q=>q==='windmill'||q==='lighthouse'),memory)
 }
 const spec=transitRide({memory:'We took the train home.',place:'lighthouse'})
 assert.equal(spec.facts.destination,undefined)
})
test('No invented scarf knot or carried bag',()=>{
 for(const phrase of [
  'You wore a red scarf and carried a yellow suitcase.',
  'I never tied my scarf to your suitcase.',
  'I almost tied a scarf to my suitcase.',
  'My scarf was in the suitcase.',
  'My scarf was tied to a suitcase tag.',
  'I saw a photo of my scarf tied to my suitcase.',
  'I tied my scarf to my suitcase. I left it at home.',
  '我没有把红围巾系在你的行李箱上。'
 ]){
  const f=read('We took the train home. '+phrase)
  assert.equal(f.scarf,undefined,phrase)
  assert.equal(f.suitcase,'',phrase)
 }
 assert.equal(read('I ran for the last train pulling a red suitcase.').suitcase,'red')
})

// Inspect drawing commands on the same intro, review and finale paths
// the player uses. A fact with no matching mark on the canvas should fail.
function draw(memory,frame,still=false,t=1){
 const calls=[]
 const noop=()=>{}
 const ctx={createLinearGradient:()=>({addColorStop:noop})}
 for(const method of 'save restore beginPath closePath fill stroke fillRect translate rotate scale lineTo moveTo rect ellipse clip drawImage arc fillText'.split(' ')){
  ctx[method]=(...args)=>{
   for(const a of args)if(typeof a==='number')assert.ok(Number.isFinite(a),method)
   calls.push([method,ctx.fillStyle,ctx.strokeStyle,...args])
  }
 }
 const layer=new Proxy({createLinearGradient:ctx.createLinearGradient},{get:(o,k)=>o[k]||noop})
 const spec=transitRide({memory,reducedMotion:still,transitCtx:ctx,newCanvas:()=>({getContext:()=>layer}),drawPilot:(...args)=>calls.push(['actor',...args])})
 if(frame==='review')spec.inspect()
 else spec.cameo(t,frame==='end')
 return JSON.parse(JSON.stringify(calls))
}
test('A two-band lighthouse appears through the window, and the scarf is tied to the case',()=>{
 const bands=q=>q.filter(([m,c])=>m==='fillRect'&&c==='#d4434c').length
 assert.equal(bands(draw(train,'intro')),0)
 for(const frame of ['review','end']){
  const calls=draw(train,frame)
  assert.equal(bands(calls),2)
  assert.ok(calls.some(([m,,,caption])=>m==='fillText'&&caption==='lighthouse'))
  assert.ok(calls.some(([m,c,,x,y,w,h])=>m==='fillRect'&&c==='#ff9474'&&x===-5&&y===-30&&w===4&&h===2))
  assert.equal(calls.filter(([m])=>m==='actor').length,2)
 }
 assert.equal(bands(draw('We took the train to a lighthouse museum.','end')),0)
 assert.equal(draw('We took a train to a windmill.','end').filter(([m,c])=>m==='fillRect'&&c==='#b67d66').length,16)
})
test('Reduced motion freezes both the beacon and the sails',()=>{
 for(const m of [train,'We took the train to the windmill.']){
  assert.deepEqual(draw(m,'end',true,1),draw(m,'end',true,9))
  assert.notDeepEqual(draw(m,'end',false,1),draw(m,'end',false,9))
 }
})
