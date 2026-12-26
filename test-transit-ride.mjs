// Offline. Run node test-transit-ride.mjs from the project root.
import "./test-transit-route.mjs"
import "./test-transit-service.mjs"
import "./test-transit-counts.mjs"
import assert from 'node:assert/strict'
import {arcadeGames} from './scene-play.mjs'
import {transitRide,transitRideFacts as read} from './transit-ride.mjs'
// Run the real state machine, including its scoring, retries and double points.
const src=arcadeGames.toString()
const engine=src.slice(src.indexOf('let playCount=0'),src.indexOf('const arcadeBook='))
const compile=Function('instant','c',`
const {min,max,sin,cos,abs,round,floor,PI}=Math,cap=(u,a=0,b=1)=>min(b,max(a,u))
const mix=(a,b,t)=>a+(b-a)*t,smooth=cap,trimLabel=(s,n)=>s.slice(0,n)
const playInk={},rect=()=>{},fitInk=()=>{},star=()=>{},dot=()=>{}
${engine}
return arcadeRun`)
const noop=()=>{}
const finite=(...values)=>{for(const v of values)if(typeof v==='number')assert.ok(Number.isFinite(v))}
function canvas(){
 const ctx={depth:0,text:[],save(){this.depth++},restore(){assert.ok(this.depth-- > 0)},fillText(s,...xy){this.text.push(s);finite(...xy)}}
 for(const fn of 'beginPath closePath fill stroke fillRect translate rotate scale lineTo moveTo rect ellipse clip drawImage arc'.split(' '))ctx[fn]=finite
 ctx.createLinearGradient=(...args)=>{finite(...args);return {addColorStop:finite}}
 return ctx
}
const examples=[
 'It rained all night. We raced for the last bus in Lisbon and the driver waved.',
 'We chased the last train at sunset. We made it just in time.',
 'We took the night train and got off together in Tokyo.',
 'We missed our subway stop and went two stops too far.',
 'We missed the last train in the rain at Central Station.',
 'I caught bus 52 to the park.',
 '我們一起搭了最後一班公車，坐過了兩站。',
 'We took a silver train through a tunnel and saw a Ferris wheel and a clock tower.',
 'We rode the train together over a bridge, beside a river with mountains and trees.'
]
function setup(memory,still=false,pace='steady'){
 const ctx=canvas(),pilots=[],layers=[]
 const k={p:{challenge:{pace}},arrangement:1838,zh:/[\u3400-\u9fff]/.test(memory),memory,
  transitCtx:ctx,reducedMotion:still,drawPilot:(...q)=>{pilots.push(q);finite(...q)},
  newCanvas:()=>{const g=canvas();layers.push(g);return {getContext:()=>g}}}
 return {ctx,k,pilots,layers,spec:transitRide(k)}
}
function play(memory,action,{still=false,pace='steady',fps=30,retries=0,paint=false,seed=3}={}){
 const {spec,ctx,k}=setup(memory,still,pace)
 assert.ok(spec,memory)
 const make=spec.make
 if(!paint)spec.make=s=>({...make(s),paint:noop})
 let won=0,record=null
 const api={tone:noop,say:noop,fx:noop,win(){won++},result(q){record=q}}
 const game=compile(still,ctx)(api,k,spec),s=game.state
 if(action==='key')game.key('Enter')
 else game.tap(300,200)
 let down=false,frames=0,past=false
 const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)/16777216
 const dt=1/fps
 while(frames++<fps*300&&!game.finished()){
  const state=game.world.status()
  if(s.live&&s.assist>=retries){
   const {target,x,velocity,hold}=state
   if(state.past)past=true
   assert.ok(x>=0&&x<=1&&target>=0&&target<=1)
   if(action==='bot')game.bot(dt)
   if(action==='held'&&!down){game.tap(300,200);down=true}
   if(action==='spam'){game.tap(300,200);game.up(300,200)}
   if(action==='random'&&frames%Math.max(1,Math.round(.18*fps))===0){
    if(rng()<.5)game.tap(rng()*600,rng()*360);else game.up(300,200)
   }
   if(state.map&&['tap','key','slow'].includes(action)){
    if(frames%Math.max(1,Math.round((action==='slow'?1.1:.52)*fps))===0){
     const p=state.door?{x:300,y:121,key:'Enter'}:state.point
     if(p){
      if(action==='key')game.key(p.key)
      else {game.tap(p.x,p.y);game.up(p.x,p.y)}
     }
    }
   }else if(['tap','key','slow'].includes(action)){
    const near=x+velocity*.08,dir=near<target
    const delay=action==='slow'?.31:.13
    if(frames%Math.max(1,Math.round(delay*fps))===0&&dir!==hold){
     if(action==='key')game.key(dir?'ArrowRight':'ArrowLeft')
     else if(dir)game.tap(300,200)
     else game.up(300,200)
    }
   }
  }
  if(s.phase==='finale'&&s.assist>=retries){
   assert.equal(state.u,1)
   assert.equal(state.judged,state.total)
   if(!s.stars())break
  }
  game.draw(frames*dt,dt)
 }
 assert.equal(s.assist,retries)
 assert.equal(ctx.depth,0)
 assert.equal(past,spec.facts.missedStop)
 if(['idle','held','spam'].includes(action))assert.equal(s.stars(),0)
 if(['tap','key','bot'].includes(action))assert.equal(s.stars(),3)
 if(s.stars()){assert.equal(won,1);assert.equal(record.stars,s.stars());assert.ok(game.finished())}
 else {assert.equal(record,null);assert.equal(won,0)}
 return {result:record,stars:s.stars(),score:s.score,goals:spec.goals,good:s.hits,miss:s.misses,elapsed:frames/fps,attempt:s.assist,past:past||game.world.status().past}
}
function expect(memory,fields){
 const q=read(memory)
 assert.ok(q,memory)
 for(const [name,expected] of Object.entries(fields))assert.deepEqual(q[name],expected,memory+' / '+name)
}
expect(examples[0],{vehicle:'bus',mode:'run',last:true,night:true,rain:true,wave:true,joint:true,arrival:'Lisbon',outcome:'unsaid'})
expect(examples[1],{vehicle:'train',mode:'run',last:true,outcome:'caught',sunset:true})
expect(examples[2],{vehicle:'train',mode:'ride',night:true,last:false,joint:true,alight:true,arrival:'Tokyo'})
expect(examples[3],{vehicle:'subway',mode:'ride',missedStop:true,extra:2,outcome:'unsaid'})
expect(examples[4],{vehicle:'train',mode:'platform',last:true,outcome:'missed',arrival:'Central'})
expect(examples[5],{vehicle:'bus',mode:'ride',number:'52',runner:'sender',joint:false,landmarks:['trees']})
expect(examples[6],{vehicle:'bus',last:true,joint:true,extra:2,missedStop:true})
expect(examples[7],{vehicle:'train',color:'silver',landmarks:['tower','wheel','tunnel']})
expect(examples[8],{landmarks:['bridge','river','mountain','trees']})
expect('We ran after the red bus but missed it.',{mode:'run',vehicle:'bus',color:'red',outcome:'missed'})
expect('Last week we took the train from Kyoto to Osaka.',{departure:'Kyoto',arrival:'Osaka',last:false})
expect('We got off the subway at the wrong stop.',{vehicle:'subway',missedStop:false,wrongStop:true,alight:true})
expect('We missed our stop on the train and got off together at Camden.',{vehicle:'train',missedStop:true,alight:true,joint:true,arrival:'Camden'})
expect('The driver waved as we ran for the last blue bus. It left without us.',{vehicle:'bus',wave:true,mode:'run',last:true,color:'blue',outcome:'missed'})
expect('我们坐地铁时坐过了两站，后来一起在中山站下车。',{vehicle:'subway',missedStop:true,extra:2,joint:true,alight:true,arrival:'中山',landmarks:[]})
expect('我们在雨夜追最后一班公交车，司机朝我们挥手。',{vehicle:'bus',mode:'run',last:true,wave:true,night:true,rain:true})
expect('我们没赶上末班地铁。',{vehicle:'subway',mode:'platform',last:true,outcome:'missed'})
expect('I boarded the bus, then waved to you.',{runner:'sender',joint:false,wave:false})
expect('You caught the train but I went home.',{runner:'recipient',joint:false})
expect('We didn’t miss the last train.',{outcome:'caught',last:true})
for(const m of [
 null,123,'','I missed you on the train.','You slept on my shoulder on the night train.',
 'We watched the trains in the museum.','We took a picture of the train.',
 'We bought matching tickets at the station.','We waited at a bus stop.',
 'I got off work and met you at the train station.','We took the train and I fell asleep on your shoulder.',
 'We missed breakfast at the train station.','We ran to the subway station.',
 'We took a bus home.','Our wedding dress had a train.','We caught a cold at the train station.',
 'We chased a toy train together.','We chased a puppy around the lawn chair.',
 'We missed the train and shared a sandwich.','We almost missed the train.',
 'If we caught the bus, we could get home earlier.','We missed a bus and took a train instead.',
 'We won a prize at the arcade by the train platform.','You and I raced for the final ferry.',
 '我们在火车站拍照。','你在地铁上靠着我的肩膀睡着了。','我们在公交站等车。'
])assert.equal(read(m),null,String(m))
for(const memory of examples){
 const {ctx,spec,layers,pilots}=setup(memory)
 assert.ok(spec.ownSet&&spec.noBurst&&spec.noRush)
 spec.cameo(1.6);spec.inspect();spec.cameo(2.55,true)
 assert.ok(pilots.length>=3)
 assert.equal(layers.length,1)
 for(const layer of [ctx,...layers])assert.equal(layer.depth,0)
 for(const action of ['tap','key','bot','idle','held','spam'])play(memory,action)
}
for(const memory of [examples[0],examples[3],examples[4]])play(memory,'tap',{paint:true})
for(const action of ['tap','key','bot','idle','held','spam'])play('We missed our stop on the train and got off together at Camden.',action)
for(let j=0;j<20;j++){
 const options={fps:j%2?60:30,pace:['brisk','steady','relaxed'][j%3],still:j%5===0,retries:j%4}
 for(const action of ['tap','key','bot','held'])play(examples[j%examples.length],action,options)
}
for(let seed=0;seed<100;seed++){
 const r=play(examples[seed%examples.length],'random',{seed,fps:seed%2?30:60,pace:['steady','brisk','relaxed'][seed%3],still:seed%5===0})
 assert.equal(r.stars,0,'random first try '+seed)
}
const track=()=>{
 const {spec}=setup(examples[2])
 const s={live:true,left:spec.waves[0],age:0,add:noop,slip:noop}
 const world=spec.make(s),route=[]
 assert.equal(world.key('x'),false)
 world.key(' ');assert.equal(world.status().hold,true)
 world.cancel();assert.equal(world.status().hold,false)
 for(let j=0;j<180;j++){
  s.age+=1/30;world.step(1/30)
  route.push(world.status().target)
 }
 return route
}
assert.deepEqual(track(),track(),'same gift and same route')
console.log('Transit passed. Both languages, boarding, missing a departure, riding past a stop, alighting, input, rendering, retry, reduced motion, bot and 100 random runs.')
