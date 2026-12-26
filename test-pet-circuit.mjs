// Offline check. Run node test-pet-circuit.mjs, no DOM or third-party modules.
import assert from 'node:assert/strict'
import {petCircuitFacts as read, petCircuit, petCircuitArt, petCircuitYard} from './pet-circuit.mjs'
import {arcadeGames} from './scene-play.mjs'

const story='At our backyard cookout, our beagle Bramble stole a chicken wing off a blue plate. You chased him around the yellow lawn chair twice, then sat in the grass laughing.'
function expect(m,fields){
 const q=read(m)
 assert.ok(q,m)
 for(const [key,value] of Object.entries(fields))assert.equal(q[key],value,m+' / '+key)
}
expect(story,{animal:'dog',petName:'Bramble',chaser:'person',runner:'recipient',laps:2,explicitLaps:true,coat:'beagle',landmark:'chair',landmarkColor:'yellow',plate:true,plateColor:'blue',carries:'chicken',wing:true,stole:true,ending:'laugh',sit:true,grill:true})
expect('Our black cat Ash chased us around the oak three times.',{animal:'cat',petName:'Ash',coat:'black',chaser:'pet',runner:'both',laps:3,landmark:'tree',carries:'',ending:'pause'})
expect('Our cat Ash was chased by you around a rock at the beach.',{chaser:'person',runner:'recipient',ground:'sand',explicitLaps:false})
expect('I was chased by the puppy twice around our kitchen table.',{chaser:'pet',runner:'sender',ground:'floor',laps:2,explicitLaps:true})
expect('Our corgi stole a sock. We ran after him around a bench three times. Then we sat.',{carries:'sock',runner:'both',chaser:'person',landmark:'bench',laps:3,ending:'sit'})
expect('The puppy never stole my cookie. You chased him around the yard and did not laugh.',{carries:'',ending:'pause',landmark:''})
expect('I grabbed the cookie before I chased our kitten around the fountain.',{carries:'',landmark:'fountain'})
expect('你追着小狗绕着蓝色长椅跑了两圈，我们都笑了。',{runner:'recipient',chaser:'person',landmark:'bench',landmarkColor:'blue',laps:2,ending:'laugh'})
expect('小貓追著我們繞著黃色椅子跑了三圈。',{runner:'both',chaser:'pet',landmark:'chair',landmarkColor:'yellow',laps:3})
expect('小猫叼走了我的围巾。我追着它绕着石凳跑了两圈。',{animal:'cat',carries:'scarf',landmark:'bench',laps:2})
expect('I chased your black and white kitten around a red bench, then we laughed.',{coat:'blackwhite',runner:'sender',landmark:'bench',landmarkColor:'red',ending:'laugh'})
expect('The dog chased me around a green table near the blue bench.',{landmark:'table',landmarkColor:'green'})
expect('Fennel took off with my sock. I chased our cat around the table.',{petName:'Fennel',animal:'cat',stole:true,carries:'sock'})
expect('Dad took off with my sock. I chased our cat around the table.',{petName:'',animal:'cat',stole:false,carries:''})
expect('Olive stole my lilac sock. We chased her twice around a tree. Olive is my dog.',{petName:'Olive',chaser:'person',carries:'sock',carryColor:'purple',explicitLaps:true,laps:2})
expect('小狗被我追着绕着长椅跑了两圈。',{runner:'sender',chaser:'person'})
expect('我被小狗追着绕着长椅跑了两圈。',{runner:'sender',chaser:'pet'})
expect('小猫叼走一条红围巾，我追着它绕着凳子旁的树跑了两圈。',{carries:'scarf',carryColor:'red'})
for(const m of [
 null,'','My cat napped under the chair.','We shared a wing. The dog slept nearby.',
 'I chased the puppy down the road.','I ran after the dog around the block.',
 'We chased each other around a chair while the dog watched.',
 'We watched our dog chase him around that bench.', 'Our dog chased a cat around a table.','Our dog chased his tail around the table.',
 'The dog never chased us around the yard.','I chased our dog around a chair 12 times.',
 'If you chased the dog around that bench you would get dizzy.',
 '我没有追着小猫绕着长椅跑。','小狗追着自己的尾巴绕着树跑了三圈。'
])assert.equal(read(m),null,String(m))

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
function setup(memory,reducedMotion=false,pace='steady'){
 let painted=0
 const ctx=canvas(),layers=[],pilots=[]
 const k={p:{challenge:{pace},illustration:{sky:'leaves'}},arrangement:728,zh:/[\u3400-\u9fff]/.test(memory),
  circuitCtx:ctx,drawPilot:(...args)=>{finite(...args);pilots.push(args)},reducedMotion,
  newCanvas:()=>{painted++;const g=canvas();layers.push(g);return {getContext:()=>g}}}
 return {ctx,k,pilots,layers,spec:petCircuit(k,memory),painted:()=>painted}
}
for(const m of [story,'Our cat chased you around the kitchen table.', 'I chased a cat around a rock at the beach.', '你追着小狗绕着长椅跑了三圈。','I chased a dog around the old oak.', 'My puppy chased me around a cone.','I chased our dog around the fountain.','We chased our puppy around the lawn.']){
 const {spec,ctx,k,pilots,layers,painted}=setup(m)
 assert.ok(spec.ownSet&&spec.noBurst)
 spec.cameo(.34);spec.cameo(1.6);spec.cameo(2.55,true)
 assert.equal(pilots.length,6)
 assert.equal(ctx.text.length,0)
 spec.inspect();assert.equal(ctx.text.length,2)
 assert.equal(painted(),1,'cache stationary backdrop')
 k.stage={complete:true,naturalWidth:900}
 spec.inspect();spec.inspect()
 assert.equal(painted(),2,'custom art replaces cached backdrop exactly once')
 for(const g of [ctx,...layers])assert.equal(g.depth,0)
}
{
 const {k,ctx}=setup(story)
 const garden=petCircuitYard(k,{grill:true})
 garden(ctx,1.5)
 for(const animal of ['cat','dog'])for(const landmark of ['chair',''])petCircuitArt(ctx).sleep(300,244,.9,.8,{animal,landmark,landmarkColor:'yellow'})
 assert.equal(ctx.depth,0)
}
function play(memory,action,{still=false,pace='steady',fps=30,retries=0,paint=false}={}){
 const {spec,ctx,k}=setup(memory,still,pace),make=spec.make
 if(!paint)spec.make=s=>({...make(s),paint:noop})
 let won=0,record=null
 const api={tone:noop,say:noop,fx:noop,win(){won++},result(q){record=q}}
 const game=compile(still,ctx)(api,k,spec),s=game.state
 if(action==='key')game.key('Enter')
 else game.tap(300,200)
 let seed=11,last=0,down=false,frames=0
 const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)/16777216
 const dt=1/fps
 while(frames++<fps*300&&!game.finished()){
  const state=game.world.status()
  if(s.live){
   const {active:a,progress,fraction}=state
   assert.ok(progress>=last&&progress<=spec.facts.laps)
   last=progress
   if(action==='drag'&&!down){game.tap(300,200);down=true}
   if(a){
    assert.ok(a.x>=42&&a.x<=558&&a.y>=60&&a.y<=327)
    assert.match(a.arrow,/^Arrow(?:Up|Down|Left|Right)$/)
    if(s.assist>=retries){
     if(action==='fixed')game.tap(300,195)
     if(action==='random')game.tap(rng()*600,rng()*360)
     if(action==='early')game.tap(a.x,a.y)
     if(action==='bot')game.bot(dt)
     if(fraction>=.6){
      if(action==='key')assert.ok(game.key(a.arrow))
      if(action==='tap'){game.tap(a.x,a.y);game.up(a.x,a.y)}
      if(action==='drag')game.move(a.x,a.y)
     }
    }
   }
  }else last=0
  if(s.phase==='finale'||s.phase==='tally'){
   assert.equal(state.progress,spec.facts.laps)
   assert.equal(state.total,s.hits+s.misses,'one score event per turn')
   if(s.assist===retries&&['idle','fixed','random'].includes(action))break
  }
  game.draw(frames*dt,dt)
 }
 assert.equal(s.assist,retries)
 assert.equal(ctx.depth,0)
 if(['idle','fixed','random'].includes(action)){
  assert.equal(won,0);assert.equal(record,null);assert.equal(s.stars(),0)
 }else{
  assert.equal(won,1,action)
  assert.ok(game.finished());assert.equal(s.misses,0)
  assert.equal(record.top,game.world.status().total)
  assert.equal(s.hits,game.world.status().good)
  if(action!=='early')assert.equal(record.stars,3)
 }
 return {score:s.score,stars:s.stars(),total:game.world.status().total,goals:spec.goals}
}
// Moving one turn must visibly affect the human's path in both roles.
for(const m of ['I chased my puppy around a chair.','My puppy chased me around a chair.']){
 const positions=[]
 for(const hit of [true,false]){
  const {spec,pilots}=setup(m)
  const s={age:0,live:true,left:spec.waves[0],rnd:()=>.45,add:noop,slip:noop}
  const world=spec.make(s)
  for(let i=0;i<115;i++){
   s.age+=1/60;world.step(1/60)
   const {active:a,fraction}=world.status()
   if(a&&fraction>.45){
    world.tap(hit?a.x:0,hit?a.y:0)
    world.tap(a.x,a.y)
   }
  }
  world.paint(s.age,1/60)
  assert.equal(world.status().good,hit?1:0,'one decision per cue')
  positions.push(pilots.find(q=>q[5]===true))
 }
 assert.ok(Math.hypot(positions[0][0]-positions[1][0],positions[0][1]-positions[1][1])>4,'active steering')
}
const perfect=play(story,'tap',{paint:true})
for(const action of ['bot','key','drag'])assert.deepEqual(play(story,action),perfect)
assert.equal(play(story,'early').stars,2,'the hard star rewards the timing window')
for(let laps=1;laps<=8;laps++){
 const route=laps%2?'Our cat chased me around a bench ':'I chased the dog around the bench '
 const memory=route+laps+' laps.'
 assert.equal(read(memory).laps,laps)
 const opts={fps:laps%2?30:60,still:laps%3===0,pace:['relaxed','steady','brisk'][laps%3]}
 for(const action of ['idle','fixed','random','tap','key','drag','bot'])play(memory,action,opts)
}
for(let retries=1;retries<=3;retries++)for(const action of ['tap','random'])play(story,action,{retries})
console.log('Pet circuit passed. Both chase directions, one to eight laps, touch, drag, keyboard, bot, still mode, retries and idle checks.')
