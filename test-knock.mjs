// All examples are synthetic. Run node --test test-knock.mjs without a
// browser, a network connection, image libraries or an API key.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {knockBack} from './memory-echo.mjs'
const a='隔着宿舍的墙，你敲两下，停一下，再敲三下，我照着敲了一遍。这就是我们的晚安。'
const b='隔着宿舍的墙，你敲三下，停一下，再敲两下，我照着敲了一遍。这就是我们的晚安。'
const en='Through the dorm wall, you knocked twice, paused, then three times. I knocked back. Our goodnight.'
const reverse='I tapped the wall three times, paused for a second, then tapped twice. You copied me.'
const parse=(memory,opt={})=>knockBack({memory,p:{edition:2},...opt})
test('41a and 41b have opposite groups. The second side answers the first.',()=>{
 for(const [line,pattern,starter] of [
  [a,'2-3','recipient'],[b,'3-2','recipient'],[en,'2-3','recipient'],[reverse,'3-2','sender'],
  ['隔著宿舍的牆，你敲兩下，停頓一下，再敲三下，我照著敲了一遍。','2-3','recipient'],
  ['我敲了四下，停一秒，再敲两下，你也跟着敲了一遍。隔着墙也能听到。','4-2','sender'],
  ['You knocked 2 times on our wall, waited a moment, then knocked 4 times. I echoed the rhythm.','2-4','recipient'],
  ['We had a code through our shared wall. Two taps, a pause, three taps. I repeated it.','2-3','recipient']
 ]){
  const game=parse(line)
  assert(game,line)
  assert.equal(game.id,'knockBack')
  assert.equal(game.artScope,'stage')
  assert(game.noRush&&game.ownSet&&game.quiet&&game.noBurst)
  assert.equal(game.facts.rhythm,pattern)
  assert.equal(game.facts.leader,starter)
  assert.notEqual(game.facts.leader,game.facts.reply)
  assert.equal(game.waves.length,1)
 }
 assert.equal(parse(a).facts.setting,'dorm')
 assert.equal(parse(a).facts.goodnight,true)
 assert.equal(parse(reverse).facts.pause,1)
 assert.match(parse(a).tip,/2 下.*停.*3 下/)
 assert.match(parse(b).tip,/3 下.*停.*2 下/)
 assert.match(parse(en).tip,/twice.*pause.*three times/)
})
test('no interception of old gifts, explicit choices or unrelated memories',()=>{
 for(const p of [{},{edition:1},{edition:2,chosenPlay:'echo'}])assert.equal(parse(a,{p}),null)
 for(const memory of [
  'We were in the same dorm, and I knocked on the wall.',
  'We heard two knocks on the door, a pause, three more, then went to bed.',
  'Through the wall you knocked twice then three times. I repeated it.',
  'You knocked twice on the wall, waited, then three times. No one answered.',
  'You knocked twice on the wall, paused, then three times. You repeated it.',
  'You never knocked twice on the wall, paused, then three times. I repeated it.',
  'You knocked twice on the wall, paused, then three times. I copied your homework.',
  'You knocked twice on the wall, paused, then three times. I knocked back four times.',
  'You knocked twice against the wall, paused, then three times, then twice. I repeated it.',
  'You knocked twenty-two times on the wall, paused, then three times. I repeated it.',
  'You played drums behind a wall and tapped twice, paused, then three times. I repeated it.',
  '隔着宿舍的墙，你敲两下，停一下，再敲三下，我没有跟着敲。',
  '隔着宿舍的墙，你敲两下，停一下，再敲三下，我敲了六下。',
  '隔着宿舍的墙，你敲十二下，停一下，再敲三下，我照着敲了一遍。',
  '隔着宿舍的墙，你敲两下，停一下，再敲十三下，我照着敲了一遍。',
  '隔着宿舍的墙，你敲鼓两下，停一下，再敲三下，我照着敲了一遍。',
  '隔着墙，假装你敲两下，停一下，再敲三下，我照着敲了一遍。'
 ])assert.equal(parse(memory),null,memory)
})
function play(memory,opt={}){
 const game=parse(memory,opt)
 let wins=0
 const fail=()=>assert.fail('A quiet exchange must not use scores, bonuses or penalties.')
 const host={live:true,age:0,left:game.waves[0],add:fail,slip:fail,bonus:fail,finishWave(){wins++;host.left=0}}
 const w=game.make(host),state=w.status
 function advance(seconds,dt=1/60){
  for(let t=0;t<seconds-1e-9;t+=dt){
   const step=Math.min(dt,seconds-t)
   host.age+=step;host.left-=step
   w.step(step)
  }
 }
 function until(condition,max=16){
  for(let f=0;f<max*60&&!condition();f++)advance(1/60)
  assert(condition(),'never reached '+String(condition))
 }
 return {game,host,w,state,advance,until,wins:()=>wins}
}
test('demonstration shows each knock, with one long gap at the specified position',()=>{
 for(const line of [a,b,en,reverse]){
  const {game,state,w,advance}=play(line),ticks=[]
  for(let j=0;j<500&&state().phase==='listen';j++){
   w.tap(200,180)
   advance(.01,.01)
   if(state().played>ticks.length)ticks.push(j)
  }
  assert.equal(ticks.length,game.facts.first+game.facts.second)
  for(let j=1;j<ticks.length;j++){
   const actual=(ticks[j]-ticks[j-1])*.01
   const expected=j===game.facts.first?game.facts.pause:.42
   assert(Math.abs(actual-expected)<.02)
  }
  assert.equal(state().phase,'answer')
  assert.deepEqual(state().answered,[0,0])
 }
})
test('one intentional answer at phone sizes and frame rates from 15 to 60 fps',()=>{
 for(const line of [a,b,en,reverse])for(const reducedMotion of [true,false])for(const [width,fps] of [[260,15],[320,25],[580,60]]){
  const {w,host,state,until,advance,wins}=play(line,{reducedMotion})
  until(()=>state().ready)
  const point=(p,origin)=>Math.round(origin+p*width/600)-origin
  const tap=()=>{
   const x=point(354,13)*600/width,y=point(198,21)*600/width
   w.tap(x,y);w.up(x,y)
  }
  const {first,second,pause}=state()
  for(let j=0;j<first;j++){
   tap();tap()
   assert.deepEqual(state().answered,[j+1,0])
   if(j+1<first)advance(.25,1/fps)
  }
  assert.equal(state().phase,'pause')
  advance(pause-.03,1/fps);tap();w.key('Enter')
  assert.deepEqual(state().answered,[first,0])
  assert.equal(state().early>0,true)
  advance(.06,1/fps)
  for(let j=0;j<second;j++){
   assert(state().ready)
   tap()
   if(j+1<second)advance(.27,1/fps)
  }
  assert.deepEqual(state().answered,[first,second])
  assert.equal(state().end,'repeated')
  assert.equal(wins(),1)
  w.key('r');w.key('Enter');tap();w.bot();w.step(.1)
  assert.equal(wins(),1)
  assert.equal(host.left,0)
 }
})
test('no inactivity win or penalty, invalid input ignored and replay starts fresh',()=>{
 const {w,host,state,advance,until,wins}=play(a)
 advance(120)
 assert(host.left>1&&wins()===0&&state().ready)
 for(const [x,y] of [[Infinity,80],[5,NaN],[-1,120],[601,50],[200,-1],[80,380]])w.tap(x,y)
 assert.equal(w.key('Escape'),false)
 assert.deepEqual(state().answered,[0,0])
 host.live=false;w.key(' ');w.tap();w.step(.2);host.live=true
 assert.deepEqual(state().answered,[0,0])
 w.key(' ');w.cancel()
 assert.deepEqual(state().answered,[1,0])
 w.tap(state().replay.x,state().replay.y)
 assert.deepEqual(state().answered,[0,0]);assert.equal(state().played,0)
 until(()=>state().ready)
 w.key('Enter');advance(.25);w.key(' ')
 assert.equal(state().phase,'pause')
 w.key('R');assert.equal(state().replays,2)
 until(()=>state().ready)
 for(let j=0;j<5;j++){until(()=>state().ready);assert(w.key(j%2?'Enter':' '))}
 assert.equal(wins(),1)
})
test('all pacing options complete by demonstration, with identical counts and no idle auto-answer',()=>{
 const timing=[]
 for(const pace of ['brisk','steady','relaxed']){
  const {w,host,state,advance,wins}=play(b,{p:{edition:2,challenge:{pace}}})
  for(let frame=0;frame<600&&!wins();frame++){w.bot(.05);advance(.05,.05)}
  assert.equal(wins(),1)
  assert.deepEqual(state().answered,[3,2])
  timing.push(host.age)
 }
 assert(timing[0]<timing[1]&&timing[1]<timing[2])
 const preview=play(a);preview.host.auto=true
 for(let j=0;j<220;j++){preview.w.bot(.05);preview.advance(.05,.05)}
 assert.equal(preview.wins(),0)
 assert.equal(preview.state().done,false)
})
test('serialized scene paints two real roles, correct direction and stable reduced motion',()=>{
 const code=Function('return '+knockBack.toString())()
 const commands=[],pilots=[],labels=[]
 let depth=0
 const noop=()=>{},gradient=()=>({addColorStop:noop})
 const ctx=new Proxy({createLinearGradient:gradient,createRadialGradient:gradient,save(){depth++},restore(){assert(--depth>=0)},
  fillText(label,...rest){labels.push(label);assert(rest.every(Number.isFinite))}},
 {get:(target,key)=>key in target?target[key]:(...args)=>{
  for(const v of args)if(typeof v==='number')assert(Number.isFinite(v))
  commands.push([String(key),...args])
 }})
 const stage={complete:false,naturalWidth:600}
 const show=code({memory:a,knockCtx:ctx,stage,drawPilot:(...args)=>pilots.push(args),reducedMotion:true})
 const w=show.make({live:true,left:18})
 const saved=w.status()
 show.cameo(.4)
 const first=commands.slice()
 assert(!commands.some(a=>a[0]==='drawImage'))
 commands.length=0;show.cameo(19)
 assert.deepEqual(commands,first)
 stage.complete=true
 for(const scene of ['intro','play','finale']){
  commands.length=pilots.length=labels.length=0
  w.inspect(scene)
  assert.equal(depth,0)
  assert.deepEqual(w.status(),saved)
  assert.equal(pilots.length,2)
  assert.deepEqual(pilots.map(p=>p[5]),[false,true])
  assert.deepEqual(pilots.map(p=>p[4]),[1,-1])
  assert(commands.some(a=>a[0]==='drawImage'&&a[1]===stage))
  assert.equal(labels.length,0)
 }
 show.inspect()
 assert(labels.includes('回放'))
 assert(!labels.some(a=>a.includes('晚安')))
})
