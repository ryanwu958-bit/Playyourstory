import test from 'node:test'
import assert from 'node:assert/strict'
import {sportRally} from './sport-rally.mjs'

const sports={squash:'squash',badminton:'badminton',tableTennis:'table tennis',tennis:'tennis',pickleball:'pickleball'}
const plan=(id,extra={})=>sportRally({memory:'We played '+sports[id]+' and practised returns.',...extra})

test('Played sports outrank plans, rejected alternatives and sport-like nouns',()=>{
 for(const [id,text] of [
  ['tennis','We didn’t play badminton. We played tennis instead.'],
  ['tableTennis','We played ping pong, not tennis.'],
  ['tableTennis','We played table-tennis in the old arcade.'],
  ['tableTennis','Jugamos al tenis de mesa anoche.'],
  ['tableTennis','我们没打网球，而是玩了乒乓球。'],
  ['tennis','我们打了一局網球。'],
  ['badminton','体育馆关门前，我们打了一局羽毛球。'],
  ['squash','You challenged me to a squash rematch.'],
  ['pickleball','我们打了一场匹克球。'],
  ['tennis','We played tennis instead of squash.']
 ])assert.equal(sportRally({memory:text})?.id,id,text)
 for(const memory of [
  'I served squash for dinner.', 'I gave you a tennis racket.',
  'The recipe for our butternut squash soup.', 'We ate roast squash in the garden.',
  'We played catch with a yellow tennis ball.', 'We played fetch with a tennis ball.',
  'I lost my glasses on squash court four. We searched until dark.',
  'You found my keys on the badminton court after practice.',
  '我们在壁球场找到了弄丢的眼镜。', 'I left my phone on the tennis court.',
  'You used a ping-pong ball to play a trick shot game, tossing it in a cup.',
  'We never played tennis that day.', 'We watched a badminton match on TV.',
  'I planned to play squash, but the place was closed.',
  '你说再来一局，我以为你要打网球，结果你去摊了煎饼。',
  'Our first date at the tennis court.', 'Our ping-pong ball fell off the counter.',
  'We played frisbee all evening.','We played paddleball.','We played catch after the volleyball game.',
  '','We shared tea in the kitchen.'
 ])assert.equal(sportRally({memory}),null,memory)
})

test('Visible details and the remembered miss stay independent of arcade points',()=>{
 const details=memory=>sportRally({memory}).facts
 const squash=details('I lost the squash match on court four. We played with orange racquets until my shot hit the tin.')
 assert.equal(squash.racketColor,'orange')
 assert.equal(squash.court,4)
 assert.equal(squash.lost,'sender')
 assert.equal(squash.end,'tin')
 assert.equal(details('You lost the squash match on court #7.').end,'recipient-lost')
 assert.equal(details('I lost the squash match on court #7.').end,'sender-lost')
 assert.equal(details('I played tennis at sunset and my last ball clipped the net.').end,'net')
 assert.equal(details('我们打羽毛球，最后一球擦网了。').end,'net')
 assert.equal(details('我们打羽毛球，用的是橙色羽毛球拍。').racketColor,'orange')
 assert.equal(details('We played table tennis with the orange ping-pong ball.').ballColor,'orange')
 assert.equal(details('We played table tennis. You returned my serve left-handed.').hand,'recipient')
 assert.equal(details('We played table tennis. I returned your serve left-handed.').hand,'sender')
 assert.equal(details('We played tennis. The ball never hit the net.').end,'rally')
})

function newGame(id,{seed=17,assist=0,still=false,pace=1}={}){
 const game=plan(id,{reducedMotion:still})
 const speed=pace*(still?.8:1)*(1-.08*assist)
 const target=game.goals[0]*[1,.75,.55,.4][assist]
 const s={live:true,age:0,wave:0,left:game.waves[0],speed,assist,score:0,hits:0,misses:0,combo:0,
  rnd(){seed=(Math.imul(seed,1103515245)+12345)>>>0;return (seed>>>8)/16777216},
  get mult(){return Math.min(5,1+Math.floor(this.combo/6))},
  add(q,x,y){assert(Number.isFinite(x+y+q));this.hits++;this.combo++;this.score+=q*this.mult*(this.wave===2&&this.left<=6?2:1)},
  slip(x,y){assert(Number.isFinite(x+y));this.misses++;this.combo=0;this.score=Math.max(0,this.score-5*Math.round(game.goals[0]/200))},
  stars(){return Number(this.score>=target)+game.goals.slice(1).filter(n=>this.score>=n).length}
 }
 const w=game.make(s)
 function frame(dt=1/60){s.age+=dt;s.left-=dt;w.step(dt)}
 function play(control,fps=30){
  for(let j=0;j<game.waves.length;j++){
   s.wave=j;s.left=Math.round(game.waves[j]*(assist>2?.7:assist>1?.85:1))
   s.speed=speed*(1+j*.16);w.wave(j)
   while(s.left>1/fps){control(w,s);frame(1/fps)}
  }
  return s
 }
 return {s,w,game,frame,play}
}

for(const [id,sport] of Object.entries(sports)){
 test(sport+' responds to both touch and directional keys, including at reduced motion',()=>{
  for(const still of [true,false])for(const pace of [.92,1,1.08]){
   const {play}=newGame(id,{pace,still})
   const s=play(w=>w.bot(),still?20:30)
   assert.equal(s.misses,0)
   assert(s.stars()>=1)
   if(!still&&pace===1)assert.equal(s.stars(),3)
  }
  const touch=newGame(id).play(w=>{
   const now=w.status()
   if(now.ready&&now.cue.now>=now.cue.open+.14)w.tap(now.cue.x,now.cue.y)
  },60)
  assert(touch.stars()>=1)
  assert.equal(touch.misses,0)
 })

 test(sport+' requires an intentional return, including on easier retries',()=>{
  const idle=newGame(id).play(()=>{})
  assert.equal(idle.score,0)
  assert(idle.misses>8)
  for(let assist=0;assist<4;assist++){
   for(const seed of [7,13,109,867,9300]){
    let last=-1
    const random=newGame(id,{assist,seed}).play((w,s)=>{
     if(s.age-last>.22){last=s.age;w.tap(40+s.rnd()*520,70+s.rnd()*270)}
    })
    assert.equal(random.stars(),0)
   }
   const keyboard=newGame(id,{assist}).play(w=>{const q=w.status();if(q.ready)w.key(q.side<0?'ArrowLeft':'ArrowRight')})
   assert(keyboard.stars()>=1)
  }
 })

 test(sport+' consumes a single shot, waits for the legal window, and freezes at dt=0',()=>{
  const {w,s,frame}=newGame(id)
  assert.equal(w.key('q'),false)
  while(w.status().phase!=='incoming')frame()
  const q=w.status()
  w.step(0);assert.deepEqual(w.status(),q)
  s.live=false;w.tap(q.cue.x,q.cue.y);assert.equal(w.status().pressed,false)
  s.live=true;w.tap(q.cue.x,q.cue.y);assert.equal(w.status().miss,'Too soon')
  while(w.status().phase==='incoming'){w.bot();frame()}
  assert.equal(s.misses,1);assert.equal(s.hits,0)
  while(!w.status().ready)frame()
  const other=w.status().side>0?'ArrowLeft':'ArrowRight'
  w.key(other)
  assert.equal(w.status().miss,'Other side')
  while(w.status().phase==='incoming'){w.bot();frame()}
  assert.equal(s.misses,2)
  while(!w.status().ready)frame()
  const {cue}=w.status()
  for(let i=0;i<4;i++)w.tap(cue.x,cue.y)
  while(w.status().phase==='incoming')frame()
  assert.equal(s.hits,1)
  w.wave(1)
  assert.equal(w.status().phase,'feed')
  assert.equal(w.status().pressed,false)
 })

 test(sport+' obeys the court geometry and the shot changes with timing',()=>{
  const {s,w,frame}=newGame(id)
  const moves=new Set(),segments=new Set()
  let prior=null,overNet=0
  for(let j=0;j<1800;j++){
   const q=w.status()
   if(q.ready&&(q.shot%2||q.cue.now>=q.cue.perfect+.07))w.tap(q.cue.x,q.cue.y)
   if(q.move)moves.add(q.move)
   if(q.phase==='incoming')segments.add(q.segment)
   if(q.ready&&id!=='badminton')assert.equal(q.segment,'after-bounce')
   const y=id==='tableTennis'?212:215
   if(id!=='squash'&&prior&&prior.phase===q.phase&&(prior.ball.y-y)*(q.ball.y-y)<0){
    const h=id==='tableTennis'?22:id==='badminton'?54:id==='pickleball'?26:32
    overNet++
    assert(q.ball.z>h,sport+' cleared the net at '+q.ball.z)
   }
   if(q.segment==='after-bounce'&&id!=='squash')assert.equal(q.ball.y>y,q.phase==='incoming')
   assert(Number.isFinite(q.ball.x+q.ball.y+q.ball.z))
   assert(q.ball.z>=0)
   prior=q;frame()
  }
  const pair={squash:['cross','drive'],tableTennis:['topspin','slice'],badminton:['smash','clear'],tennis:['drive','lob'],pickleball:['drive','dink']}[id]
  assert.deepEqual([...moves].sort(),pair.sort())
  assert.equal(s.misses,0)
  if(id==='squash'){
   assert.deepEqual([...segments],['to-wall','off-wall','after-bounce'])
   assert(w.status().wallHits>=2*s.hits-1)
  }else assert(overNet>7)
  if(id==='badminton')assert.equal(w.status().bounces,0)
  else assert(w.status().bounces>=s.hits)
 })
}

test('The portable factory runs with the host canvas, pilots and no DOM',()=>{
 let calls=0,depth=0,drawn=new Set()
 const ctx=new Proxy({save(){depth++},restore(){depth--;assert(depth>=0)},createLinearGradient(){return {addColorStop(){}}}},{get(o,name){
  if(name in o)return o[name]
  return (...args)=>{for(const a of args)if(typeof a==='number')assert(Number.isFinite(a));calls++}
 }})
 const pilot=(x,y,z,pose,dir,alt)=>{assert(Number.isFinite(x+y+z+dir));drawn.add(alt)}
 const portable=Function('c','pilot','instant','return ('+sportRally.toString()+')')(ctx,pilot,false)
 for(const memory of Object.values(sports)){
  const spec=portable({memory:'We played '+memory+'.'})
  spec.inspect()
  for(const end of [true,false])for(const t of [0,.6,1.7,2.25])spec.cameo(t,end)
  const live=spec.make({age:1,left:12,speed:1,combo:0,mult:1,rnd:()=>.4,live:true})
  const before=live.status();live.inspect('play');assert.deepEqual(live.status(),before)
  live.step(.02);live.paint(0,.02)
  assert.equal(depth,0)
 }
 assert(calls>2000)
 assert.deepEqual([...drawn].sort(),[false,true])
})

test('The racket stays with its user. An outfit or a ball cannot lend it a color.',()=>{
 const facts=text=>sportRally({memory:'We played squash. '+text}).facts
 for(const [text,sender,recipient,ball=''] of [
  ['I wore blue. On squash court three I taught you to play with my orange racket. You won when my last shot hit the tin.','orange',''],
  ['You wore a yellow jersey and held your bright blue racket.','','blue'],
  ['We both had orange rackets.','orange','orange'],
  ['I lent you my old orange racket.','','orange'],
  ['I used your pink racket and you used my black racket.','pink','black'],
  ['You used a red ball and I used my green racquet.','green','','red'],
  ['I used my red racket, not your blue racket.','red',''],
  ['I wore a blue jersey with a plain racket.','',''],
  ['我用我的橙色球拍，你用你的绿色球拍。','orange','green'],
  ['你借了我的藍色球拍。','','blue']
 ]){
  const f=facts(text)
  assert.deepEqual(f.rackets,{sender,recipient},text)
  assert.equal(f.ballColor,ball,text)
 }
})

test('A shutout can be played from the serving side without ever returning a serve',()=>{
 const text='You beat me 11 to 0 in our first game of table tennis. I never returned a single serve.'
 for(const memory of [text,'I beat you 11–0 at table tennis. You never returned a single serve.']){
  const q=sportRally({memory})
  assert.deepEqual(q.facts.matchScore,memory===text?{sender:0,recipient:11}:{sender:11,recipient:0})
  assert.equal(q.facts.unreturned,memory===text?'sender':'recipient')
  for(const assist of [0,3]){
   let won=0
   const s={live:true,assist,speed:assist?.76:1,note(){},add(){},finishWave(){won++;s.live=false}}
   const w=q.make(s)
   for(let i=0;i<21*20&&s.live;i++){
    const a=w.status()
    if(a.phase==='aim'&&Math.abs(a.x-a.target)<15)w.key('Enter')
    w.step(.05)
   }
   assert.equal(won,1);assert.equal(w.status().serves,3);assert.equal(w.status().returns,0)
  }
 }
 for(const extra of ['You beat me 11 to 4. I returned a single serve.','You almost beat me 11–0.',
  'You beat me at 11. I never returned a single serve.','I beat you 11–0. I never returned a single serve.']){
  assert.equal(sportRally({memory:'We played table tennis. '+extra}).facts.unreturned,undefined)
 }
})
