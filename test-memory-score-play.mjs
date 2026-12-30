// Offline player integration, including actual gesture inputs and the gift codec.
// Run node build-stories.mjs before this file. All examples are invented.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {samples} from './tools/score-fixtures.mjs'

const read=name=>readFileSync('.wrangler/story/dist/'+name,'utf8')
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
const source=read('pixel-flight.js')
const marker='if(payload){\n d=payload;'
const controls='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,validStory,gameAPI,frame(t){now=t},motion(v){instant=v}};'
assert(source.includes(marker)&&source.includes('function playMemoryScore'))
let depth=0,now=0,keys=[],painted=[]
const noop=()=>{},gradient=()=>({addColorStop:noop})
const ctx=new Proxy({canvas:{width:600,height:360},globalAlpha:1,createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:10*String(t).length}),save(){depth++},restore(){assert(--depth>=0)},
 fillText(s){painted.push(String(s))}},{get(o,k){
  return k in o?o[k]:(...args)=>{for(const x of args)if(typeof x==='number')assert(Number.isFinite(x),'bad coordinate at '+String(k))}
 }})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(tag){
 assert.equal(tag,'canvas')
 const canvas={},ink=Object.create(ctx)
 ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined
 canvas.getContext=()=>ink
 return canvas
}}
const nav={getGamepads:()=>[{mapping:'standard',buttons:Array.from({length:16},(_,i)=>({pressed:keys.includes(i)})),axes:[0,0]}]}
const app=new Function('ctx','document','requestAnimationFrame','navigator',source.replace(marker,()=>controls+marker)+'\nreturn lantern(null,{})')(ctx,dom,noop,nav)
const keyMap={ArrowLeft:14,ArrowRight:15,ArrowUp:12,ArrowDown:13,Enter:0}
const padKeys=['ArrowLeft','ArrowUp','ArrowRight']

async function receive([body,plan]){
 const m={id:plan.id,body,place:'',plan}
 const gift={to:'Mia',from:'Leo',place:1,pet:0,suit:0,tone:0,item:0,joke:'',note:'Here.',stops:[m,m,m]}
 const received=await links.decode(await links.encode(gift))
 assert.deepEqual(received.stops[0].plan,plan)
 return received.stops[0]
}
function session(m,still=false,fps=24){
 app.motion(still)
 const g=app.storyGame(m)
 assert(g.composed&&g.directed&&g.specialist==='composed')
 assert.equal(g.artScope,'all')
 assert.equal(g.chapterTips.length,m.plan.score.beats.length)
 const reports=[],wins=[],tones=[],announcements=[]
 const run=g.build(app.gameAPI({win:()=>wins.push(now),result:r=>reports.push(r),say:t=>announcements.push(t),tone:v=>tones.push(v)}))
 const state=run.state,get=()=>run.world.status()
 function frame(dt=1/fps){
  now+=dt;app.frame(now);run.draw(now,dt)
  assert.equal(depth,0,'unbalanced drawing stack')
  painted=[]
 }
 function frames(n){for(let j=0;j<n;j++)frame()}
 function until(condition,limit=480){
  for(let j=0;j<limit;j++){if(condition())return;frame()}
  assert.fail('Stalled '+JSON.stringify({state,world:get()}))
 }
 function press(key,pad){
  if(pad){keys=[keyMap[key]];frame();keys=[];frame()}
  else assert(run.key(key))
 }
 function tap({x,y}){run.tap(x,y);run.up(x,y)}
 const live=()=>state.phase==='play'
 function play(method){
  const pad=method==='pad',touch=method==='touch',q=get(),kind=q.control
  const point=q.subject
  if(kind==='echo'){
   const lights=[]
   while(get().watching){
    const light=get().light
    if(light>=0&&light!==lights.at(-1))lights.push(light)
    frame()
   }
   assert.equal(lights.length,m.plan.score.beats[state.beat].count)
   for(const i of lights)touch?tap(q.nodes[i]):press(padKeys[i],pad)
  }else if(kind==='intercept'){
   until(()=>get().window&&get().position>.989)
   if(touch)tap(get().destination)
   else press('Enter',pad)
  }else if(kind==='release'){
   if(touch)run.tap(point.x,point.y)
   else press('Enter',pad)
   until(()=>get().window&&get().charge>.964)
   if(touch)run.up(point.x,point.y)
   else press('Enter',pad)
   until(()=>!live())
  }else if(kind==='stay'){
   if(touch)run.tap(point.x,point.y)
   else press('Enter',pad)
   until(()=>!live())
   if(touch)run.up(point.x,point.y)
  }else if(!touch){
   for(let i=0;i<12&&live();i++)press(get().direction,pad)
  }else if(kind==='uncover'){
   const {x,y}=q.mist
   run.tap(x-55,y-36)
   for(let i=0;i<5;i++){
    run.move(x+(i%2?55:-55),y-36+18*i)
    run.move(x+(i%2?-55:55),y-36+18*i)
   }
   run.up(x,y)
  }else if(kind==='steady'){
   run.tap(point.x,point.y)
   until(()=>{const {x,y}=get().subject;run.move(x,y);return !live()})
   run.up(point.x,point.y)
  }else{
   run.tap(point.x,point.y)
   for(const p of q.points)run.move(p.x,p.y)
   run.up(q.destination.x,q.destination.y)
  }
  assert.equal(state.phase,'resolve',kind+' / '+method)
  until(()=>live()||state.phase==='done')
 }
 return {g,run,get,state,wins,tones,reports,announcements,frame,frames,until,play,press}
}
const games=await Promise.all(samples.map(receive))
const inputs=new Set()
for(const m of games){
 const {beats,tone}=m.plan.score
 const quiet=tone==='tender'
 const practice=session(m)
 const {g,run,frames,state,get,frame}=practice
 g.cameo(0);g.cameo(2.5,true)
 const view=g.preview()
 for(let j=0;j<beats.length;j++){
  view(2.6+3.25*j,.05)
  view(5.1,.05,true,j)
  assert.equal(depth,0)
 }
 assert.equal(state.phase,'ready','preview cannot start real play')
 assert.equal(run.key('q'),false)
 run.begin();frames(75)
 const snap=get()
 frame(0);assert.deepEqual(get(),snap,'paused frames do not consume input or time')
 frames(180)
 assert(!state.done&&!practice.wins.length,'time cannot complete a gesture')
 for(const method of ['touch','keyboard','pad'])for(const still of [false,true]){
  const o=session(m,still,still?16:30)
  if(method==='touch')o.run.tap(300,160)
  else o.press('Enter',method==='pad')
  for(let i=0;i<25&&o.state.phase!=='done';i++){
   inputs.add(o.get().control)
   o.play(method)
  }
  assert.equal(o.state.done,beats.reduce((n,b)=>n+b.count,0),'literal beat count')
  o.frames(3)
  assert.equal(o.wins.length,1)
  assert.equal(o.reports.length,quiet?0:1)
  if(quiet)assert.deepEqual(o.tones,[],'quiet memories do not play score sounds')
  else assert(o.reports[0].stars>=2&&o.reports[0].score>0)
  assert(o.announcements.some(line=>line.includes(beats.at(-1).action)))
 }
}
assert.deepEqual([...inputs].sort(),'carry echo intercept release stay steady trace uncover'.split(' '))

const trial=session(games[0])
trial.run.begin()
for(let i=0;i<5;i++){
 const {x,y}=trial.get().subject
 trial.run.tap(x,y);trial.run.up(x,y);trial.frames(16)
}
assert.equal(trial.state.done,0)
assert.equal(trial.state.misses,5)
assert(trial.state.assist>=2)
trial.run.key('Enter');trial.frames(4);trial.run.cancel();trial.frames(40)
assert(!trial.get().toggle&&trial.get().charge===0,'a cancelled press cannot fire')
trial.play('keyboard')
assert.equal(trial.state.done,1)
assert.equal(trial.state.repeat,1)
assert.equal(trial.state.beat,0)
assert(trial.state.score<100)

// A carry asks for a destination. A phone may deliver the whole drag in
// one pointerup, with no intermediate samples of the suggested curve.
function carryScene(from,to,curve){
 const m=structuredClone(games[3])
 Object.assign(m.plan.score.beats[0],{control:'carry',from,to,curve,action:'Move the cup'})
 assert(app.validStory(m.plan,m.id))
 const test=session(m)
 test.run.begin()
 return test
}
for(const [from,to] of [['center','bottom'],['bottom','center'],['top','center'],['center','top'],['left','right']]){
 for(const curve of ['arc','zigzag','loop','wave','straight']){
  const {run,get,state}=carryScene(from,to,curve)
  const {subject:a,destination:b}=get()
  const label=curve+' '+from+' to '+to
  run.tap(a.x,a.y)
  run.up(b.x,b.y)
  assert.equal(state.phase,'resolve','direct drag to the destination, '+label)
  assert.equal(state.done,1)

  // Crossing the target and then releasing back at the start must fail,
  // even with the short gap between the center and bottom anchors.
  const miss=carryScene(from,to,curve)
  miss.run.tap(a.x,a.y)
  miss.run.move(b.x,b.y)
  miss.run.up(a.x,a.y)
  assert.equal(miss.state.phase,'play','released back at the start, '+label)
  assert.equal(miss.state.done,0)
  assert.equal(miss.get().held,false)
 }
}
for(const method of ['keyboard','pad']){
 const short=carryScene('center','bottom','arc')
 short.play(method)
 assert.equal(short.state.done,1,method+' completes the short carry')
}
{
 const closed=carryScene('left','left','loop')
 const {subject:a}=closed.get()
 closed.run.tap(a.x,a.y)
 closed.run.move(a.x+70,a.y)
 closed.run.up(a.x,a.y)
 assert.equal(closed.state.done,0,'a short out-and-back cannot complete a closed carry')
 closed.play('touch')
 assert.equal(closed.state.done,1)
}

// A drawn outline starts and finishes on the same tip, even when the
// ordinary movement anchors differ. Include the receiving object so the
// whole drawing interaction, including its preview, is exercised.
function drawing(shape){
 const m=structuredClone(games[3])
 const source='I drew a '+shape+' on your cup'
 m.body=source+'. You lifted the cup.'
 const picture={item:shape,name:shape,color:'yellow',source:shape,rows:null}
 Object.assign(m.plan,{item:shape,name:shape,color:picture.color,title:'On your cup',intro:'Draw the '+shape,ending:'You lifted the cup.'})
 const {objects,beats}=m.plan.score
 objects.splice(0,objects.length,picture,objects[0])
 Object.assign(beats[0],{source,action:m.plan.intro,control:'trace',subject:0,target:1,who:'sender',
  from:'left',to:'center',curve:shape==='star'?'zigzag':'loop',effect:'reveal'})
 Object.assign(beats[1],{source:'You lifted the cup',action:'Lift the cup',control:'carry',subject:1,target:-1,
  who:'recipient',from:'center',to:'top',curve:'straight',effect:'lift'})
 beats.length=2
 Object.assign(m.plan.challenge,{rounds:2,setup:beats[0].action,payoff:beats[1].action})
 assert(app.validStory(m.plan,m.id))
 return m
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const outlines=new Map()
for(const [shape,steps] of [['star',10],['moon',12],['heart',12]]){
 const m=drawing(shape)
 for(const method of ['touch','keyboard','pad']){
  const trial=session(m,method==='pad',16)
  const {run,get,state}=trial
  if(method==='touch'){
   trial.g.cameo(1)
   trial.g.preview()(5.1,.05,true,0)
   assert.equal(depth,0)
  }
  run.begin()
  const {points,subject,destination}=get()
  assert.equal(points.length,steps+1,shape+' waypoint count')
  assert.ok(distance(points[0],subject)<.01&&distance(points.at(-1),destination)<.01)
  assert.ok(distance(subject,destination)<.01,shape+' should close at its first tip')
  for(const [i,p] of points.slice(0,-1).entries()){
   assert.ok(p.x>0&&p.x<600&&p.y>50&&p.y<310,shape+' point in playfield')
   assert.ok(points.slice(0,i).every(q=>distance(p,q)>1),shape+' distinct waypoints')
  }
  if(method==='touch'){
   outlines.set(shape,points)
   run.tap(subject.x,subject.y)
   run.up(destination.x,destination.y)
   assert.equal(state.done,0,'touching the shared endpoint cannot draw a '+shape)
   run.tap(subject.x,subject.y)
   for(const p of points.slice(1,-1))run.move(p.x,p.y)
   assert.equal(state.phase,'play',shape+' still needs the closing stroke')
   run.up(destination.x,destination.y)
   assert.equal(state.phase,'resolve',shape+' closes on release')
   trial.until(()=>state.phase==='play')
  }else trial.play(method)
  assert.equal(state.beat,1)
  assert.equal(state.done,1)
  trial.play(method)
  assert.equal(trial.wins.length,1,shape+' / '+method)
 }
}
assert.notDeepEqual(outlines.get('moon'),outlines.get('heart'),'the two 12-step drawings have different contours')
{
 const m=drawing('star')
 m.body='I followed a star to your cup. You lifted the cup.'
 Object.assign(m.plan.score.beats[0],{source:'I followed a star to your cup',action:'Follow the star'})
 const {subject,destination}=session(m).get()
 assert.ok(distance(subject,destination)>80,'a star without a drawing verb follows the ordinary open route')
}
console.log('Generated controls passed on pointer, keyboard and gamepad, with normal and reduced motion. Offline links, retries, counts and tender endings verified.')

// Optional broader sweep for changing the route geometry or timing rules.
// Only the synthetic inputs here are varied. This never contacts a service.
if(process.argv.includes('--stress')){
 const all='carry trace steady release uncover intercept echo stay'.split(' ')
 const curves='loop arc wave straight zigzag'.split(' '),points='top center bottom left right'.split(' ')
 const effects='meet scatter spill reveal hide give leave settle lift spin'.split(' ')
 const pace='brisk steady relaxed'.split(' ')
 let cases=0
 for(let i=0;i<32;i++){
  const [body,p]=structuredClone(samples[2])
  p.score.tone=i%3===0?'gentle':'playful'
  p.score.beats=Array.from({length:5},(_,j)=>({...p.score.beats[j%2],control:all[(i+j)%8],pace:pace[(i+j)%3],
   curve:curves[j],from:points[(i+j)%5],to:points[(i+2*j)%5],effect:effects[(i+3*j)%10],count:1+((i+j)%2)}))
  const m={body,id:p.id,place:'',plan:p}
  assert(app.validStory(p,p.id))
  const run=session(m,i%2===0,16)
  run.run.begin()
  for(let j=0;j<12&&run.state.phase!=='done';j++){run.play(i%3===1?'keyboard':'touch');cases++}
  assert.equal(run.wins.length,1)
 }
 assert.equal(cases,240)
 console.log('Stress passed',cases,'gestures')
}

// A slow, full-width loop formerly needed over eight seconds of continuous
// contact. Exercise it on every CI run at the frame rate that exposed it.
for(const reduced of [false,true]){
 const m=structuredClone(games[2])
 m.plan.score.tone='gentle'
 Object.assign(m.plan.score.beats[0],{control:'steady',curve:'loop',from:'left',to:'left',pace:'relaxed'})
 const live=session(m,reduced,60)
 live.run.begin()
 live.play('touch')
 assert(live.state.done===1&&live.state.elapsed<7.5)
}

// Optional extended test. FIRST and LAST split the matrix into [first,last)
// shards. The default suite above stays small enough to run on every edit.
if(process.argv.includes('--matrix')){
 // Cross control, curve, start, end, pace, repeats, input, reduced motion and refresh rate.
 // Each new shuffled block visits every valid geometry exactly once per control.
 const controls8='carry trace steady release uncover intercept echo stay'.split(' ')
 const curves='loop arc wave straight zigzag'.split(' '),points='top center bottom left right'.split(' ')
 const effects='meet scatter spill reveal hide give leave settle lift spin'.split(' ')
 const speeds='brisk steady relaxed'.split(' ')
 const poses='alone sender recipient together'.split(' ')
 const methods=['touch','keyboard','pad'],fps=[15,24,30,60]
 const geometries=controls8.flatMap(control=>curves.flatMap(curve=>points.flatMap(from=>points.filter(to=>from!==to||curve==='loop'||control==='stay').map(to=>({control,curve,from,to})))))
 const total=geometries.length*speeds.length*5*methods.length*2*fps.length
 let bad=0,completed=0,gestures=0,start=Date.now()
 const range=(name,d)=>+(process.env[name]||d)
 const begin=range('FIRST',0),end=Math.min(range('LAST',total),total)
 console.log({total,begin,end})
 for(let i=begin;i<end;i++){
  let code=(i*2179+34)%total
  const one=n=>{let v=code%n;code=Math.floor(code/n);return v}
  const geo=geometries[one(geometries.length)],pace=speeds[one(3)],count=one(5)+1,method=methods[one(3)],still=!!one(2),rate=fps[one(fps.length)]
  const effect=effects[(i+Math.floor(i/11))%10],who=poses[(i+Math.floor(i/17))%4]
  const [body,p]=structuredClone(samples[i%4])
  p.score.tone=i%3===0?'gentle':'playful'
  p.score.beats[0]={...p.score.beats[0],...geo,pace,effect,who,count}
  p.count=count
  let sim
  try{
   assert(app.validStory(p,p.id))
   sim=session({body,id:p.id,place:'',plan:p},still,rate)
   sim.run.begin()
   for(let j=0;j<(geo.control==='echo'?1:count);j++){
    assert.equal(sim.state.beat,0)
    sim.play(method)
    gestures+=geo.control==='echo'?count:1
   }
   assert.equal(sim.state.beat,1)
   assert.equal(sim.state.done,count)
   completed++
  }catch(e){
   keys=[];bad++
   if(bad<=25||bad%100===0)console.log(JSON.stringify({i,geo,pace,effect,who,count,method,still,rate,message:e.message.slice(0,250),line:e.stack.match(/at Object.play .{0,90}/)?.[0],bad}))
   if(bad>100&&bad/(i-begin+1)>.05)break
  }
  if((i+1)%250===0)console.log(JSON.stringify({i,completed,bad,gestures,seconds:Math.round((Date.now()-start)/1000)}))
 }
 console.log({bad,completed,gestures,seconds:(Date.now()-start)/1000})
 if(bad||bad+completed!==end-begin)process.exitCode=1
}

// Tapping the same button after an interception must work even if the
// previous release happened during its landing animation.
{
 const m=structuredClone(games[2])
 m.plan.score.tone='gentle'
 Object.assign(m.plan.score.beats[0],{control:'intercept',pace:'steady',count:3})
 Object.assign(m.plan.score.beats[1],{control:'stay',from:'center',to:'center'})
 const live=session(m,false,24)
 live.run.begin()
 for(let j=0;j<4;j++)live.play('pad')
 assert.equal(live.wins.length,1)
}
