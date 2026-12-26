// Offline. Complements test-transit-ride.mjs, which exercises arcadeRun.
import assert from 'node:assert/strict'
import {transitRide} from './transit-ride.mjs'

const exit='In Kyoto at night, we took the last train, missed our stop, went two stops too far and got off together in Osaka.'
const onboard='You missed your subway stop and went six stops too far.'
const unknown='We rode the bus past our stop and got off together.'
const cn='雨夜，我们坐地铁坐过了两站，后来一起在中山站下车。'
const only='We rode the train past our stop.'
const run='We sprinted for the last train. We made it just in time.'

function setup(memory,{still=false,assist=0,pace='steady',fps=30}={}){
 const labels=[],riders=[],images=[],stage={complete:true,naturalWidth:600}
 let depth=0
 const finite=(...args)=>{for(const x of args)if(typeof x==='number')assert.ok(Number.isFinite(x))}
 const g={save(){depth++},restore(){assert.ok(--depth>=0)},fillText(t,...args){labels.push(t);finite(...args)},
  drawImage(image,...args){images.push([image,...args]);finite(...args)},createLinearGradient:()=>({addColorStop:finite})}
 for(const fn of 'beginPath closePath fill stroke fillRect translate rotate scale lineTo moveTo rect ellipse clip arc'.split(' '))g[fn]=finite
 const spec=transitRide({memory,p:{edition:2,challenge:{pace}},stage,reducedMotion:still,zh:/[\u3400-\u9fff]/.test(memory),
  transitCtx:g,drawPilot(...args){riders.push(args);finite(...args)}})
 assert.ok(spec,memory)
 const s={live:true,assist,age:0,left:Math.round(spec.waves[0]*(assist>2?.7:assist>1?.85:1)),score:0,combo:0,hits:0,
  add(points){this.hits++;this.combo++;this.score+=points*(this.combo>=6?2:1)},
  slip(){this.score=Math.max(0,this.score-5);this.combo=0},
  stars(){return spec.goals.filter(n=>n<=this.score).length},
  finishWave(){assert.ok(this.stars());if(this.left>1)this.score+=5*Math.ceil(this.left*4/5);this.left=0}}
 const w=spec.make(s),dt=1/fps,seen=new Set()
 function tick(){
  const before=w.status()
  s.age+=dt;s.left-=dt;w.step(dt)
  const q=w.status()
  assert.ok(q.u>=before.u&&q.u<=1)
  if(q.map){
   assert.ok(q.passed>=before.passed&&q.passed<=spec.facts.extra)
   if(q.door||q.open)assert.ok(q.u===1&&q.past&&spec.facts.alight&&q.passed===spec.facts.extra)
   if(q.past)seen.add(q.passed)
  }
 }
 function until(condition){
  while(!condition(w.status())&&s.left>0)tick()
  assert.ok(condition(w.status()),memory)
 }
 function draw(end=0){
  labels.length=riders.length=images.length=0
  w.paint(3,dt,end)
  assert.equal(depth,0)
  assert.equal(images.find(a=>a[0]===stage)?.[1],still?-30:-Math.round(60*w.status().u))
  return {text:labels.slice(),riders:riders.slice()}
 }
 return {w,s,spec,tick,until,draw,seen}
}
const ready=q=>q.opening===1
const ended=ctx=>ctx.until(()=>ctx.s.left<=0)
const point=(w,p)=>{w.tap(p.x,p.y);w.up(p.x,p.y)}
const marked=w=>{for(let i=0;i<7;i++)w.key(w.status().point.key)}
const keyboard=q=>q.point?.key||(q.door?'Enter':null)

for(const m of [run,'We missed the train.','We got off the train at the wrong station.','We took the train.']){
 const {w,spec}=setup(m)
 assert.ok(!w.status().map)
 assert.match(spec.tip,/Hold/)
 w.tap(48,322);assert.equal(w.status().hold,true)
 w.cancel();assert.equal(w.status().hold,false)
}
for(const [memory,extra,alight] of [[exit,2,true],[onboard,6,false],[unknown,0,true],[cn,2,true],[only,0,false]]){
 let final
 for(const mode of ['drag','tap','key','bot','timeout','idle']){
  const ctx=setup(memory),{s,w,spec,until,draw,seen,tick}=ctx
  assert.deepEqual([spec.facts.extra,spec.facts.alight],[extra,alight])
  assert.ok(w.status().map)
  assert.equal(w.key('x'),false)
  point(w,w.status().point);w.key('ArrowUp')
  assert.equal(s.hits,0,'no control before opening')
  until(ready)
  const initial=draw()
  if(!extra)assert.ok(!initial.text.some(t=>/^\+\d/.test(t)),'no made-up count')
  s.live=false
  point(w,w.status().point);w.key('ArrowUp');w.step(.05)
  assert.equal(s.hits,0,'no control while paused')
  s.live=true
  if(mode==='drag'){
   w.tap(48,322)
   for(let j=0;j<7;j++){
    const p=w.status().point
    w.move(p.x+7,p.y+4)
    assert.equal(s.hits,j+1)
    tick()
   }
   w.up(552,282)
  }else if(mode==='key')marked(w)
  else if(mode==='tap'||mode==='timeout'){
   for(let j=0;j<7;j++){
    const p=w.status().point
    point(w,{x:p.x+13,y:p.y-13});point(w,p)
    assert.equal(s.hits,j+1,'each bend scores once')
   }
  }
  if(mode==='bot'){
   while(s.left>0){w.bot();tick()}
  }else{
   // Enter or a tap before the station never opens the doors.
   while(w.status().u<1&&s.left>0){w.key('Enter');point(w,{x:300,y:121});tick()}
   assert.equal(w.status().door,alight)
   assert.equal(w.status().open,0)
   if(alight){
    const arriving=draw()
    if(memory===exit)assert.ok(arriving.text.includes('Osaka'))
    if(memory===cn)assert.ok(arriving.text.includes('中山'))
    w.tap(300,121);w.move(333,121)
    assert.ok(w.status().open>.3&&w.status().open<.7)
    w.cancel();w.up(380,121);assert.equal(w.status().open,0)
    if(mode==='key')w.key('Enter')
    if(mode==='tap')point(w,{x:290,y:132})
    if(mode==='drag'){w.tap(300,121);w.move(227,128);w.up(227,128)}
    if(mode!=='idle'&&mode!=='timeout'){
     assert.equal(w.status().open,1)
     w.key(' ');point(w,{x:300,y:121})
     assert.equal(s.hits,8,'a single door action')
    }
   }
   ended(ctx)
  }
  const q=w.status()
  assert.equal(q.judged,q.total)
  assert.equal(q.passed,extra)
  assert.deepEqual([...seen],Array.from({length:extra+1},(_,j)=>j))
  assert.equal(s.stars(),mode==='idle'?0:alight&&mode==='timeout'?2:3)
  const shot=draw(w.finale)
  if(!final)final=shot
  assert.deepEqual(shot,final,'skill never rewrites the ending')
  assert.equal(shot.riders.length,spec.facts.joint?2:1)
  assert.ok(shot.riders.every(([,y])=>alight?y<255:y>265))
 }
}
for(const mode of ['straight','cancel','sameKey','spam']){
 const ctx=setup(only),{w,until,s}=ctx
 until(ready)
 if(mode==='straight'){w.tap(48,322);w.move(590,275);w.up(590,275)}
 if(mode==='cancel'){w.tap(48,322);w.cancel();w.move(120,282);assert.equal(s.hits,0)}
 if(mode==='sameKey')for(let j=0;j<20;j++)w.key('ArrowUp')
 if(mode==='spam')for(let j=0;j<20;j++)point(w,{x:120,y:282})
 ended(ctx)
 assert.equal(s.stars(),0,mode)
}
for(const memory of [exit,onboard,cn])for(const fps of [20,60])for(const assist of [0,1,2,3]){
 const ctx=setup(memory,{still:true,pace:assist%2?'brisk':'relaxed',assist,fps}),{w,s,until,tick,draw}=ctx
 until(ready)
 let j=0
 while(s.left>0){
  const key=keyboard(w.status())
  if(j++%Math.round(.73*fps)===0&&key)w.key(key)
  if(j%fps===0)draw()
  tick()
 }
 assert.equal(s.stars(),3)
}
console.log('Transit route passed. Drag, tap, keys, retries, limited motion, exact counts, stage art, exit gesture and fixed endings.')
