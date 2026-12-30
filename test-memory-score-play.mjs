// Offline player integration, including actual gesture inputs and the gift codec.
// Run node build-stories.mjs before this file. All examples are invented.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {samples} from './tools/score-fixtures.mjs'

const read=name=>readFileSync('.wrangler/story/dist/'+name,'utf8')
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
const source=read('pixel-flight.js')
// Large input matrices can bypass canvas calls. Tests keep using production
// input handlers and the same clamped step(), with no hook in shipped games.
const matrixOnly=process.argv.includes('--matrix')&&process.argv.includes('--logic')
const bind='return {state:s,world:{status},draw,tap,move,up,cancel,key,keyup,begin'
if(matrixOnly)assert(source.includes(bind),'missing player step binding')
const program=matrixOnly?source.replace(bind,bind+',advance:dt=>step(cap(num(dt),0,.075))'):source
const marker='if(payload){\n d=payload;'
const controls='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,validStory,gameAPI,memoryPerformance,confirmedMention,frame(t){now=t},motion(v){instant=v}};'
assert(source.includes(marker)&&source.includes('function playMemoryScore'))
let depth=0,now=0,keys=[],painted=[]
// Stand in for a decoded picture so no file, network or browser is needed.
class Portrait {
 constructor(){this.complete=true;this.naturalWidth=48;this.naturalHeight=48}
}
const pictures=[]
const noop=()=>{},gradient=()=>({addColorStop:noop})
const ctx=new Proxy({canvas:{width:600,height:360},globalAlpha:1,createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:10*String(t).length}),save(){depth++},restore(){assert(--depth>=0)},
 drawImage(image,...args){
  for(const x of args)assert(Number.isFinite(x),'invalid image coordinate')
  if(image instanceof Portrait)pictures.push({src:image.src,size:args.at(-1)})
 },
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
const app=new Function('ctx','document','requestAnimationFrame','navigator','Image',program.replace(marker,()=>controls+marker)+'\nreturn lantern(null,{})')(ctx,dom,noop,nav,Portrait)
const keyMap={ArrowLeft:14,ArrowRight:15,ArrowUp:12,ArrowDown:13,Enter:0}
const padKeys=['ArrowLeft','ArrowUp','ArrowRight']

async function receive([body,plan]){
 const m={id:plan.id,body,place:'',plan}
 const gift={to:'Mia',from:'Leo',place:1,pet:0,suit:0,tone:0,item:0,joke:'',note:'Here.',stops:[m,m,m]}
 const received=await links.decode(await links.encode(gift))
 assert.deepEqual(received.stops[0].plan,plan)
 return received.stops[0]
}
function session(m,still=false,fps=24,logic=false){
 app.motion(still)
 const g=app.storyGame(m)
 assert(g.composed&&g.directed&&g.specialist==='composed')
 assert.equal(g.artScope,'all')
 assert.equal(g.chapterTips.length,m.plan.score.beats.length)
 const reports=[],wins=[],tones=[],announcements=[]
 const run=g.build(app.gameAPI({win:()=>wins.push(now),result:r=>reports.push(r),say:t=>announcements.push(t),tone:v=>tones.push(v)}))
 const state=run.state,get=()=>run.world.status()
 function frame(dt=1/fps){
  now+=dt;app.frame(now)
  if(logic)run.advance(dt)
  else run.draw(now,dt)
  assert.equal(depth,0,'unbalanced drawing stack')
  const labels=painted
  painted=[]
  return labels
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
  const poll=()=>run.world.status(true)
  const point=q.subject
  if(q.kind==='catch'){
   const plate=q.plate
   if(touch){
    run.tap(plate.x,plate.y)
    run.move(q.landing.x,plate.y)
   }else press('Enter',pad)
   until(()=>{
    if(!live())return true
    if(!touch){
     const p=poll().plate
     const delta=q.landing.x-p.x-.05*p.vx
     const key=Math.abs(delta)<13?null:delta<0?'ArrowLeft':'ArrowRight'
     if(pad)keys=key?[keyMap[key]]:[]
     else if(key)run.key(key)
     else run.keyup('all')
    }
    return false
   })
   keys=[];run.keyup('all')
   if(touch)run.up(q.landing.x,plate.y)
  }else if(q.kind==='snatch'){
   until(()=>!live())
  }else if(q.kind==='stealth'){
   until(()=>{
    if(!live())return true
    const {glance,held,toggle}=poll()
    if((glance<.44)!==(held||toggle)){
     if(touch){if(held)run.up(point.x,point.y);else run.tap(point.x,point.y)}
     else press('Enter',pad)
    }
    return false
   })
  }else if(q.sear){
   if(touch)run.tap(point.x,point.y)
   else press('Enter',pad)
   until(()=>poll().window)
   if(touch)run.up(point.x,point.y)
   else press('Enter',pad)
  }else if(q.search){
   const sign=q.cover.x>300?-1:1
   if(touch){
    run.tap(q.cover.x,q.cover.y)
    run.up(q.cover.x+119*sign,q.cover.y)
    const {subject,uncovered}=poll()
    assert(uncovered&&state.phase==='play','the hidden item must still be pulled free')
    run.tap(subject.x,subject.y)
    run.up(subject.x-69*sign,subject.y)
   }else for(let i=0;i<8&&live();i++)press(poll().direction,pad)
  }else if(kind==='echo'){
   const lights=[]
   while(poll().watching){
    const light=poll().light
    if(light>=0&&light!==lights.at(-1))lights.push(light)
    frame()
   }
   assert.equal(lights.length,m.plan.score.beats[state.beat].count)
   for(const i of lights)touch?tap(q.nodes[i]):press(padKeys[i],pad)
  }else if(kind==='intercept'){
   until(()=>poll().window&&poll().position>.989)
   if(touch)tap(poll().destination)
   else press('Enter',pad)
  }else if(kind==='release'){
   if(touch)run.tap(point.x,point.y)
   else press('Enter',pad)
   until(()=>poll().window&&poll().charge>.964)
   if(touch)run.up(point.x,point.y)
   else press('Enter',pad)
   until(()=>!live())
  }else if(kind==='stay'){
   if(touch)run.tap(point.x,point.y)
   else press('Enter',pad)
   until(()=>!live())
   if(touch)run.up(point.x,point.y)
  }else if(!touch){
   for(let i=0;i<12&&live();i++)press(poll().direction,pad)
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
   until(()=>{const {x,y}=poll().subject;run.move(x,y);return !live()})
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
  const final=beats.at(-1)
  if(o.get().kind==='snatch'){
   assert(o.announcements.some(line=>line.includes('Watch the dog get away')))
   assert(!o.announcements.some(line=>line.includes('Follow the dog')),'automatic payoff needs no trace')
  }else assert(o.announcements.some(line=>line.includes(final.action)))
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
  const {art}=trial.reports[0]
  assert.equal(art.shape,shape)
  assert.equal(art.item,'cup')
  assert.equal(art.color,'blue')
  assert.equal(art.ink,'yellow')
  assert.ok(art.stroke.length>=steps+1&&art.stroke.length<=64)
  assert.deepEqual(art.stroke[0],art.stroke.at(-1))
  assert(art.stroke.flat().every(v=>Number.isFinite(v)&&v>=0&&v<=1))
  if(method==='touch')assert(art.stroke.length>steps+1,'freehand samples survive the final object handoff')
 }
}
assert.notDeepEqual(outlines.get('moon'),outlines.get('heart'),'the two 12-step drawings have different contours')
{
 const m=drawing('heart')
 m.plan.score.tone='tender'
 const t=session(m)
 t.run.begin()
 t.play('touch');t.play('touch')
 assert.equal(t.reports.length,1)
 assert.deepEqual(Object.keys(t.reports[0]),['art'],'a quiet gift returns the picture without a score')
 assert.equal(t.reports[0].art.shape,'heart')
 assert.deepEqual(t.tones,[])
}
{
 const m=drawing('star')
 m.body='I followed a star to your cup. You lifted the cup.'
 Object.assign(m.plan.score.beats[0],{source:'I followed a star to your cup',action:'Follow the star'})
 const {subject,destination}=session(m).get()
 assert.ok(distance(subject,destination)>80,'a star without a drawing verb follows the ordinary open route')
}

// These pure annotations feed the reviewer as well as the renderer.
// They must never include verbatim text, even via a nested theft record.
const annotations=m=>app.memoryPerformance(m.plan.score,m.body,app.confirmedMention)
{
 const m=structuredClone(games[0]),theft=m.plan.score.beats.at(-1)
 m.body+=' We chased the dog around the grill.'
 m.plan.score.beats.push({...theft,source:'We chased the dog around the grill',curve:'loop',from:'center',to:'center',who:'together',target:-1})
 const acts=annotations(m)
 assert(acts[2].snatch&&acts[2].fetch&&acts[2].duet)
 assert.equal(acts[3].cargo,2)
 assert(!JSON.stringify(acts).includes(theft.source))
}
{
 const m=structuredClone(games[1])
 const [find,wrap]=m.plan.score.beats
 Object.assign(wrap,{control:'trace',curve:'loop',from:'left',to:'left',effect:'settle'})
 assert.equal(annotations(m)[1].wear,'scarf')
 assert.equal(annotations(m)[1].wearer,'sender')
 const trial=session(m)
 trial.g.cameo(1,true)
 trial.run.begin()
 const {cover,hidden}=trial.get()
 trial.run.tap(cover.x,cover.y)
 trial.run.move(cover.x+21,cover.y)
 trial.run.up(cover.x+21,cover.y)
 assert(!trial.get().uncovered,'a tap on the covering object cannot recover the scarf')
 assert(distance(trial.get().cover,hidden)>10,'the cover follows the hand and stays where it was left')
 trial.play('touch')
 assert.equal(trial.get().objects[0].visible,true)
 const {points}=trial.get()
 assert(points.every(p=>p.x>=140&&p.x<=380),'trace winds around the wearer')
 trial.play('touch')
 assert.equal(trial.wins.length,1)
 assert.equal(trial.get().objects[0].wearer,'sender')
 Object.assign(wrap,{source:'I wrapped my scarf around you',target:-1,who:'sender'})
 assert.equal(annotations(m)[1].wearer,'recipient','the person wearing a scarf can differ from its owner')
 Object.assign(wrap,{source:'I wrapped it around the backpack',target:find.target,who:'sender'})
 assert(!annotations(m)[1].wear&&annotations(m)[1].attach,'no clothing on an unrelated person')
}
{
 const m=structuredClone(games[0])
 m.body='You kept stealing my chicken wings while I looked away.'
 m.plan.score.objects.length=1
 m.plan.count=1
 const [first,last]=m.plan.score.beats
 Object.assign(first,{control:'steady',count:1,source:m.body,who:'recipient',effect:'settle'})
 Object.assign(last,{control:'trace',subject:0,target:-1,who:'recipient',effect:'leave',source:'stealing my chicken wings'})
 m.plan.score.beats=[first,last]
 assert(annotations(m)[1].pilfered,'the steal keeps the food in hand after sneaking')
 for(const [method,still] of [['touch',false],['keyboard',false],['pad',true]]){
  const t=session(m,still,16)
  t.run.begin()
  assert.equal(t.get().kind,'stealth')
  if(method==='touch'){
   t.run.tap(300,180)
   t.until(()=>t.get().glance>.86)
   const n=t.get().progress
   t.frames(4)
   assert(t.get().progress<n,'a watched hand draws back')
   t.run.up(300,180)
   const stopped=t.get().progress
   t.frames(3)
   assert.equal(t.get().progress,stopped,'release freezes the reach')
  }
  t.play(method);t.play(method)
  assert.equal(t.wins.length,1)
 }
}
// A release, a change of temperature, and a bite are three different
// events. The last adjective must not darken an earlier flip.
{
 const m=structuredClone(games[0]),p=m.plan
 const {objects,beats}=p.score
 objects.length=1
 Object.assign(objects[0],{item:'pancake',name:'pancake',source:'pancake'})
 Object.assign(p,{item:'pancake',name:'pancake',count:1})
 p.score.backdrop='kitchen'
 Object.assign(beats[0],{count:1,source:'The pancake I flipped was round'})
 Object.assign(beats[1],{subject:0,target:-1,source:'I left it on too long',control:'steady',effect:'settle'})
 Object.assign(beats[2],{subject:0,target:-1,source:'We ate that burnt pancake anyway',control:'carry',effect:'leave',who:'together'})
 m.body=beats.map(b=>b.source).join('. ')
 assert.deepEqual(annotations(m).map(q=>q.char),[false,true,false])
 assert(annotations(m)[2].bite&&annotations(m)[2].burned)
 const t=session(m)
 t.run.begin()
 for(let j=0;j<beats.length;j++){t.g.preview()(1,.04,true,j);t.play('touch')}
 assert.equal(t.wins.length,1)
 assert(!t.get().objects[0].visible,'the eaten pancake is gone')
 m.body="The pancake I flipped was round. I left it on too long. It didn't burn."
 beats.pop()
 assert.deepEqual(annotations(m).map(q=>q.char),[false,false])
}
{
 const m=structuredClone(games[0]),p=m.plan
 const {objects,beats}=p.score
 objects.pop();beats.pop();p.count=1
 objects[0].source='chicken wings'
 Object.assign(beats[0],{source:'At the barbecue you grilled chicken wings',control:'steady',effect:'settle',count:1,who:'recipient'})
 Object.assign(beats[1],{source:'saved me the crispiest one on the blue plate',subject:0,target:1,control:'carry',from:'center',to:'left',effect:'settle'})
 m.body=beats.map(b=>b.source).join(' and ')
 const [hot,serve]=annotations(m)
 assert(hot.grill&&serve.saved&&serve.plated)
 const t=session(m)
 t.run.begin()
 t.play('keyboard')
 assert(t.get().objects[0].heat>.5,'the crisp wing keeps its heat during the handoff')
 t.play('touch')
 assert.equal(t.wins.length,1)
}
// The same seat must not multiply when a later reaction is the subject.
{
 const m=structuredClone(games[0]),p=m.plan
 const {objects,beats}=p.score
 Object.assign(p,{item:'suitcase',name:'red suitcase',color:'red',count:1})
 Object.assign(objects[0],{item:'suitcase',name:p.name,source:p.name,color:'red'})
 Object.assign(objects[1],{name:'giggle',source:'giggle'})
 Object.assign(objects[2],{name:'flight',source:'flight',item:'plane'})
 Object.assign(beats[0],{source:'We sat on the red suitcase',control:'stay',effect:'settle',count:1,who:'together'})
 Object.assign(beats[1],{source:'waiting for the delayed flight',subject:2,target:-1,control:'stay',effect:'settle',who:'together'})
 Object.assign(beats[2],{source:'we both laughed',subject:1,target:-1,control:'echo',effect:'lift',who:'together',count:2})
 m.body=beats.map(b=>b.source).join(' ')
 const info=annotations(m)
 assert(info.every(a=>a.singular&&a.seat===0))
 assert(info[1].delay&&info[2].expression)
 const t=session(m)
 t.run.begin()
 for(let j=0;j<beats.length;j++){t.g.preview()(1,.04,true,j);t.play('touch')}
 assert.equal(t.wins.length,1)
 objects[0].source='suitcases'
 assert(annotations(m).every(a=>!a.singular))
}
// Toppings remain in the vessel during stirring. No liquid is transferred
// to the spoon or lost when a second ingredient lands.
{
 const m=structuredClone(games[3]),p=m.plan
 const {objects,beats}=p.score
 objects[0].source='hot chocolate'
 objects[1]={...objects[0],name:'mug',source:'mug',color:'red'}
 for(const source of ['marshmallows','spoon'])objects.push({...games[0].plan.score.objects[1],source,name:source})
 Object.assign(beats[0],{source:'I poured hot chocolate into your mug',control:'steady',effect:'meet',target:1,who:'sender'})
 Object.assign(beats[1],{source:'You added two marshmallows',subject:2,target:0,control:'release',effect:'meet',count:2,who:'recipient'})
 Object.assign(beats[2],{source:'stirred it with a spoon',control:'trace',subject:0,target:3,from:'center',to:'center',curve:'loop',effect:'spin',count:1})
 m.body=beats.map(b=>b.source).join(' ')
 const info=annotations(m)
 assert(info.every(a=>a.beverage&&a.vesselIndex===1))
 const t=session(m)
 t.g.cameo(1);t.g.cameo(2,true)
 t.run.begin()
 for(let j=0;j<4;j++)t.play('touch')
 const [,cup,sweets,spoon]=t.get().objects
 assert(cup.fill>.8&&cup.mixed>.6)
 assert.equal(cup.portions,2)
 assert.equal(sweets.carrier,1)
 assert.equal(spoon.fill,0)
 assert.equal(t.wins.length,1)
}
{
 const m=drawing('star'),[draw]=m.plan.score.beats
 m.plan.score.beats.unshift({...draw,source:'drew',control:'carry',target:-1,from:'top',to:'left',action:'Align the pen'})
 const trial=session(m)
 assert(annotations(m)[0].prepare&&annotations(m)[1].ceramic)
 trial.run.begin()
 const start=trial.get().destination
 trial.play('touch')
 assert(distance(start,trial.get().subject)<.01,'pen touches the first stroke')
 trial.play('touch')
 trial.play('touch')
 assert.equal(trial.wins.length,1)
}

// The same movement can be played directly on a pictured object, a wall,
// a person or a musical instrument. No abstract numbered panel is painted.
function reply(name,source,mode,count=3){
 const m=structuredClone(games[0])
 m.body=source+'. I repeated the gesture.'
 const prop={...m.plan.score.objects[1],name,source:name}
 m.plan.score.objects=[prop]
 Object.assign(m.plan,{item:prop.item,name,color:prop.color,count})
 m.plan.illustration.icon={source:name,rows:prop.rows}
 const beat=m.plan.score.beats[0]
 Object.assign(beat,{control:'echo',action:'Your turn',source,subject:0,target:-1,who:'recipient',count})
 m.plan.score.beats=[beat,{...beat,who:'sender',source:'I repeated the gesture',action:'My turn'}]
 const [call]=annotations(m)
 assert.equal(call.mode,mode,name)
 return m
}
// A painted main is on the scene kit, separate from the supporting cast.
// Both complete illustrations get the full contact area, including pets.
for(const animal of ['dog','cat']){
 const m=structuredClone(games[0])
 const [food,plate,pet]=m.plan.score.objects
 Object.assign(pet,{name:animal,source:animal,item:animal})
 const art0='data:image/png;base64,TWFpbg==',art1='data:image/png;base64,U2lkZQ=='
 for(const [lead,other] of [[plate,pet],[pet,plate]]){
  const {item,name,color,rows}=lead
  Object.assign(m.plan,{item,name,color})
  m.plan.illustration.icon=rows?{source:name,rows}:null
  m.plan.score.objects=[lead,other,food]
  m.plan.score.beats[0]={...m.plan.score.beats[0],control:'carry',subject:0,target:1,source:'I moved it next to you'}
  Object.assign(m.plan.score.beats[1],{subject:2,target:0})
  m.body='I moved it next to you.'
  m.cast={of:m.body,parts:[{role:'main',name,art:art0},{role:'thing',name:other.name,art:art1}]}
  const trial=session(m)
  pictures.length=0
  trial.g.cameo(1)
  const main=pictures.filter(row=>row.src===art0)
  const side=pictures.filter(row=>row.src===art1)
  assert.equal(main.length,1,'painted '+name+' should appear once')
  assert.equal(side.length,1,'painted supporting art should appear once')
  assert(main[0].size>110&&side[0].size>110,'full-size artwork, no second pet body')
  assert.equal(depth,0)
 }
}
for(const [name,source,mode] of [
 ['piano','You played the piano','piano'],['guitar','You played the guitar','strings'],
 ['clarinet','You played the clarinet','wind'],['flûte','Tu as joué de la flûte','wind'],
 ['鼓','你敲鼓','drum'],['敲','你隔着墙敲了三下','knock'],
 ['giggles','We burst out laughing','voice'],['duet','You started our duet','song'],
 ['blue plate','You tapped the blue plate','object']
]){
 const m=reply(name,source,mode)
 const trial=session(m)
 const {run,get,state,frame,until}=trial
 trial.g.cameo(1);trial.g.cameo(2,true);trial.g.preview()(5.1,.05,true,0)
 run.begin()
 const {nodes,light}=get()
 assert.equal(get().mode,mode)
 for(const [i,p] of nodes.entries()){
  assert(p.y>=96&&p.y<=231)
  if(i)assert(p.x>nodes[i-1].x&&distance(nodes[i-1],p)>80,'separate touch locations on '+name)
 }
 assert(!frame().some(label=>/^[123]$/.test(label)),'no numbered touch panels')
 const call=[]
 until(()=>{
  const n=get().light
  if(n>=0&&n!==call.at(-1))call.push(n)
  return !get().watching
 })
 assert.equal(call.length,3)
 const wrong=nodes[(light+1)%3]
 run.tap(wrong.x,wrong.y)
 assert.equal(state.misses,1)
 assert(get().watching&&get().light===light,'a miss repeats the actual cue')
 trial.play('touch')
 assert.equal(get().light,light,'the reply begins on the same sound')
 until(()=>!get().watching)
 for(const n of call){run.key(padKeys[n]);trial.frames(14)}
 until(()=>state.phase==='done')
 assert.equal(trial.wins.length,1)
 assert.equal(state.precise,3,'the timed answer earns a precision bonus')
}
{
 const m=reply('giggles','We held in a giggle','voice',1)
 m.plan.score.tone='tender'
 const [a,b]=m.plan.score.beats
 Object.assign(a,{control:'stay',who:'together',effect:'settle'})
 Object.assign(b,{control:'release',source:'we cracked up',effect:'lift'})
 m.body+=' And then we cracked up.'
 const trial=session(m,true)
 trial.run.begin()
 assert.equal(trial.get().voice,'hush')
 trial.play('pad')
 assert.equal(trial.get().voice,'laugh')
 trial.play('touch')
 assert.equal(trial.wins.length,1)
 assert.deepEqual(trial.tones,[])
 assert.deepEqual(trial.reports,[])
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
   sim=session({body,id:p.id,place:'',plan:p},still,rate,matrixOnly)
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
