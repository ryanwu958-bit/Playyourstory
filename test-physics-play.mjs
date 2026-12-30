// Regression of the complete input -> flight -> catch -> escape chain.
// Build the player first. No model, browser, network or saved session.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {samples} from './tools/score-fixtures.mjs'

const source=readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const marker='if(payload){\n d=payload;'
const entry='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,gameAPI,frame(t){now=t},motion(v){instant=v}};'
const bind='return {state:s,world:{status},draw,tap,move,up,cancel,key,keyup,begin'
const logic=process.argv.includes('--logic')
assert(source.includes(marker)&&source.includes(bind)&&source.includes('function memoryWorld('))
const program=logic?source.replace(bind,bind+',advance:dt=>step(cap(num(dt),0,.075))'):source
let depth=0
const noop=()=>{},gradient=()=>({addColorStop:noop})
const ctx=new Proxy({canvas:{width:600,height:360},globalAlpha:1,createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:String(t).length*9}),save(){depth++},restore(){assert(--depth>=0)}},{get(o,k){
  return k in o?o[k]:(...args)=>{for(const x of args)if(typeof x==='number')assert(Number.isFinite(x),'invalid coordinate in '+String(k))}
 }})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(){
 const canvas={},ink=Object.create(ctx)
 ink.canvas=canvas;ink.getImageData=ink.createImageData=undefined;canvas.getContext=()=>ink
 return canvas
}}
const app=new Function('ctx','document','requestAnimationFrame','navigator',program.replace(marker,()=>entry+marker)+'\nreturn lantern(null,{})')(ctx,dom,noop,{})
const [body,plan]=structuredClone(samples[0])
const barbecue={id:plan.id,place:plan.place,body,plan}
const original=JSON.stringify(barbecue)
function runScene(m=barbecue,instant=false){
 app.motion(instant)
 const game=app.storyGame(m)
 assert(game.composed)
 let time=0,won=0
 const run=game.build(app.gameAPI({win:()=>won++})),read=()=>run.world.status()
 const frame=(dt=.05)=>{
  time+=dt;app.frame(time)
  if(logic)run.advance(dt)
  else run.draw(time,dt)
  assert.equal(depth,0)
 }
 const until=condition=>{
  for(let i=0;i<240;i++){
   if(condition())return
   frame()
  }
  assert.fail('stalled '+JSON.stringify(read()))
 }
 const live=()=>run.state.phase==='play'
 function flip(error){
  const before=read()
  assert.equal(before.kind,'heat')
  run.tap(before.subject.x,before.subject.y)
  const target=1+error*before.range
  let step=.04
  // Measure the real change in the charge indicator. Use a fractional
  // last input frame to compare distinct timings even on slow devices.
  for(let i=0;i<180;i++){
   const prev=read().charge
   frame(step)
   const current=read().charge
   if(current>=target-1e-9)break
   assert(current>prev,'a held spatula winds up')
   step=Math.min(.05,(target-current)*step/(current-prev))
  }
  const ready=read()
  assert(ready.window,'timing within the marked band')
  assert(Math.abs(ready.charge-target)<.00001)
  run.up(ready.subject.x,ready.subject.y)
  const flight=read()
  assert(flight.flight>0)
  until(()=>!live())
  assert.equal(run.state.phase,'resolve')
  until(live)
  return flight
 }
 run.begin()
 return {run,read,frame,until,live,flip,won:()=>won}
}

const landings=new Set(),positions=new Set(),paths=new Set(),sides=new Set(),temps=new Set()
const rounded=n=>Math.round(n*100)/100
for(let i=0;i<52;i++){
 const sim=runScene(),{run,read,until,live}=sim
 sim.flip(0)
 const launch=sim.flip((i/51-.5)*1.84)
 const ready=read(),x=ready.landing.x
 assert.equal(ready.kind,'catch')
 assert.deepEqual(ready.ball,launch.destination,'fall begins at the last flip apex')
 assert.equal(ready.history.length,2)
 assert(ready.history[1].heat>ready.history[0].heat)
 temps.add(rounded(ready.history[1].heat))
 landings.add(rounded(x))
 if(!i)for(let j=0;j<20;j++)sim.frame()
 assert(!read().active,'food waits for a real catch input')
 run.tap(ready.plate.x,ready.plate.y)
 run.move(x,ready.plate.y)
 sim.frame()
 const moving=read()
 assert(moving.active&&moving.plate.vx!==0)
 assert(Math.abs(moving.plate.x-x)>0,'plate never teleports under the food')
 until(()=>!live())
 run.up(x,ready.plate.y)
 assert.equal(run.state.misses,0)
 const caught=read().objects[0]
 assert.equal(caught.carrier,1)
 positions.add(rounded(caught.x))
 until(live)
 const dog=read()
 assert.equal(dog.kind,'snatch')
 assert(Math.abs(dog.points[0].x-caught.x)<.001,'pet reaches the actual catch location')
 sides.add(Math.sign(dog.destination.x-300))
 paths.add(JSON.stringify(dog.points.map(p=>[rounded(p.x),rounded(p.y)])))
 // No tracing a precomputed escape. The player has already made the
 // consequential decisions and gets to watch the animal act on them.
 until(()=>sim.won()===1)
 assert.equal(read().objects[0].carrier,2,'the dog carries the chicken')
 assert.equal(read().objects[1].carrier,-1,'the plate is left behind')
}
assert.equal(landings.size,52)
assert.equal(positions.size,52)
assert.equal(paths.size,52)
assert.equal(sides.size,2)
assert(temps.size>=4)
assert.equal(JSON.stringify(barbecue),original,'motion never mutates a saved score')

// A failed interception retries the same throw. A deliberate offset on
// recovery changes the catch point that the pet must chase.
{
 const sim=runScene(),{run,read,until,live}=sim
 sim.flip(.31);sim.flip(.58)
 const x=read().landing.x
 run.tap(90,250)
 until(()=>run.state.misses===1)
 run.up(90,250)
 assert.equal(read().landing.x,x)
 assert.equal(read().history.length,2)
 run.tap(x-33,250)
 until(()=>!live());until(live)
 assert(read().points[0].x<x-26)
 until(()=>sim.won()===1)
}

// An explicitly stolen plate takes its contents with it. Use a real
// Chinese clause so a foreign plural or translation cannot mask the bug.
{
 const m=structuredClone(barbecue)
 m.body='我把鸡肉翻了两次，你用蓝色盘子接住了它，小狗叼走了盘子。'
 const {objects,beats}=m.plan.score
 for(const [i,name] of ['鸡肉','蓝色盘子','小狗'].entries())Object.assign(objects[i],{source:name,name})
 for(const [i,b] of beats.entries())b.source=m.body.split(/[，。]/u)[i]
 const sim=runScene(m),{run,read,until}=sim
 sim.flip(.05);sim.flip(-.33)
 run.tap(read().landing.x,250)
 until(()=>sim.won()===1)
 assert.equal(read().objects[0].carrier,1)
 assert.equal(read().objects[1].carrier,2)
}

// Three hot flips may leave heat at 1. Press on the next action before
// even one idle frame, as a worker audition or a fast player can do.
for(const control of ['steady','stay']){
 const m=structuredClone(barbecue)
 m.body='我把鸡翅翻了三次，结果还是烤焦了，你把最后一只留给了我。'
 const {objects,beats}=m.plan.score
 m.plan.name='鸡翅';m.plan.count=3
 objects.length=1;Object.assign(objects[0],{name:'鸡翅',source:'鸡翅'})
 Object.assign(beats[0],{source:'我把鸡翅翻了三次',count:3})
 Object.assign(beats[1],{source:'还是烤焦了',control,subject:0,target:-1,from:'center',to:'right',effect:'settle'})
 Object.assign(beats[2],{source:'你把最后一只留给了我',control:'carry',subject:0,target:-1,who:'recipient',from:'right',to:'center',effect:'settle'})
 const sim=runScene(m),{run,read,until,live}=sim
 for(let j=0;j<3;j++)sim.flip(0)
 const start=read()
 assert(start.sear&&start.history.at(-1).heat>.93)
 assert(!start.window&&start.heat<.68,'the new side starts below its target')
 run.tap(start.subject.x,start.subject.y)
 until(()=>read().window)
 assert(read().heat>.77,'a scorched ingredient has a higher temperature window')
 run.up(start.subject.x,start.subject.y)
 assert(!live())
 until(live)
 const {subject,destination}=read()
 run.tap(subject.x,subject.y);run.up(destination.x,destination.y)
 until(()=>sim.won()===1)
 assert.equal(run.state.misses,0)
}
console.log('Verified 52 distinct legal launch timings, catch positions and escape paths, recovery, plate theft and immediate searing after three flips.')
