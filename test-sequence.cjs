// Run node build-stories.mjs first. Exercise the bundled offline player
// through the same inputs as a phone and a keyboard, without a browser.
const assert=require('node:assert/strict')
let src=require('node:fs').readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const noop=()=>{},gradient=()=>({addColorStop:noop}),words=new Set()
let depth=0
const ctx=new Proxy({
 canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:10*String(t).length}),fillText:t=>words.add(String(t)),
 save(){depth++},restore(){assert(--depth>=0)}
},{get(o,k){return k in o?o[k]:(...args)=>{
 for(const x of args)if(typeof x==='number')assert(Number.isFinite(x),'Bad coordinate in '+k)
}}})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(tag){
 assert.equal(tag,'canvas')
 const canvas={},ink=Object.create(ctx)
 ink.canvas=canvas;ink.getImageData=ink.createImageData=undefined;canvas.getContext=()=>ink
 return canvas
}}
// Record only visible target positions and the score state for assertions.
// Controls go through the real handlers. Never set a target, score or timer.
const observed=[],board={}
function before(marker,hook){
 assert.equal(src.split(marker).length,2,marker)
 src=src.replace(marker,()=>hook+marker)
}
before(" function begin(){if(phase==='ready')","observed.push({id:spec.id,s});")
before('// Shelves, so the clutter sits somewhere.', 'board.wanted=wants[0]&&spot(wants[0]);')
before('if(item){const [ix,iy]=flight(),q=item.t/item.T;', 'board.tray=item?.x;')
before('arc(goal-wide,goal+wide,base,28)', 'board.ring={angle:a,target:goal,width:wide};')
before('if(payload){\n d=payload;', 'c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,validStory,gameAPI,frame(t){now=t},motion(v){instant=v}};')
const app=new Function('ctx','document','requestAnimationFrame','observed','board',src+'\nreturn lantern(null,{})')(ctx,dom,noop,observed,board)
const original={id:49,mode:'sequence',count:3,item:'umbrella',name:'Red umbrella',color:'red',scene:'platform',title:'Seconds to spare',place:'The station',intro:'Can you keep the letter dry?',ending:'The rain stopped.',actor:'none',sequence:{version:2,objective:'Bring the letter to the train.',steps:[
 {item:'umbrella',name:'Red umbrella',color:'red',gesture:'collect',action:'Find the red umbrella'},
 {item:'letter',name:'Letter',color:'white',gesture:'guide',action:'Carry the letter to the train'},
 {item:'ticket',name:'Blue ticket',color:'blue',gesture:'time',action:'Catch the last train'}
]},illustration:{pose:'travel',light:'night',sky:'rain',icon:null,details:[]},challenge:{pace:'steady',rounds:3,twist:'rhythm',setup:'Reach the train!',payoff:'You made it!'}}
// The shuffle, gates and timing board belong to unversioned staged
// gifts. Version 2 with a challenge now selects the arcade player below.
const sample=structuredClone(original)
delete sample.sequence.version
function play({instant=false,easy=false,plan=sample}={}){
 assert(app.validStory(plan,plan.id))
 app.motion(instant)
 const g=app.storyGame({id:plan.id,fixed:true,body:'Our red umbrella by the train.',plan})
 assert(g.directed)
 const s={wins:0,t:0,g,hud:''}
 const game=g.build(app.gameAPI({say:x=>s.hud=x,win:()=>s.wins++,easy}))
 const draw=(dt=1/25)=>{
  s.t+=dt;app.frame(s.t);words.clear();game.draw(s.t,dt,dt);assert.equal(depth,0)
 }
 s.until=label=>{
  for(let i=0;i<420&&!words.has(label);i++)draw()
  assert(words.has(label),label+' missing from '+[...words]);return s
 }
 s.tap=(x,y)=>{game.tap(x,y);draw(0);return s}
 s.key=k=>{assert(game.key(String(k)));draw(0);return s}
 s.wait=()=>{for(let i=0;i<460;i++)draw();return s}
 draw()
 return s
}
function collect(s){
 return s.tap(479,181).until('Follow the card').key(3).until('Where is Red umbrella?').key(1)
  .until('Tap the gate that leads to the star')
}
function guide(s){
 for(const gate of [1,2,2]){
  s.tap(145,gate===1?119:245).until('On the right track!')
  if(gate===2&&words.has('3 / 3'))break
  s.until('Tap the gate that leads to the star')
 }
 return s.until('Tap when the ring lights up')
}
{
 const s=guide(collect(play()))
 s.until('Tap now!').tap(244,196).until('2 / 2')
 assert.equal(s.wins,0)
 s.until('Tap now!').key('Enter').tap(300,170)
 assert.equal(s.wins,1)
}
{
 // Each failed chapter can be retried without restarting the story.
 const s=play().key(3).until('Where is Red umbrella?').key(2).until('Wrong card · Try again')
 for(let i=0;i<10;i++)s.key(1)
 s.until('Wrong card · Try again').tap(300,315).key(1).until('Time up · Try again')
 s.key('Enter').key(2).until('Follow the card').until('Tap Red umbrella').key(1)
  .until('Tap the gate that leads to the star')
 s.key(2).until('Dead end · Try again').key('Enter').key(2).until('2 / 3')
  .until('Time up · Try again').key('Enter').key(2).until('3 / 3').key(2)
  .until('Tap when the ring lights up')
 s.key(' ').until('Outside the ring · Try again').tap(300,315).until('Time up · Try again')
 assert.equal(s.wins,0)
 s.key('Enter').until('Tap the centered Blue ticket').tap(479,181).tap(121,181)
 assert.equal(s.wins,1)
}
for(const opts of [{instant:true},{easy:true}]){
 const s=play(opts).key('ArrowLeft').key('Enter').wait().key(2)
  .until('Tap the gate that leads to the star').key(1).wait().key(2)
  .until('Tap the centered Blue ticket').wait().key(1).key(2)
 assert.equal(s.wins,1)
}
{
 const plan=structuredClone(sample)
 delete plan.illustration.pose
 const s=play({plan})
 assert(s.g.goal.includes('Tap the glowing stops'))
 s.key(2).until('Carry the letter').key('Enter').key('Enter').key('Enter').until('Catch the last train')
}
{
 const plan=structuredClone(original)
 // An album predating arcade challenges still uses matching pairs.
 delete plan.challenge
 delete plan.illustration
 const s=play({plan})
 assert(!s.g.goal.includes('shuffle')&&/pair/i.test(s.g.goal),s.g.goal)
}
for(const pace of ['relaxed','steady','brisk']){
 const plan=structuredClone(sample)
 Object.assign(plan.challenge,{rounds:4,twist:'rhythm',pace})
 const demo=play({plan}).g.preview(),seen=new Set()
 for(let i=0;i<620;i++){
  const t=i/20;app.frame(t);words.clear();demo(t,.05)
  for(const w of words)if(w.endsWith(' ✓'))seen.add(w)
  assert.equal(depth,0)
 }
 assert.deepEqual([...seen],['Red umbrella ✓','Letter ✓','Blue ticket ✓'])
}

// The same station story in the current edition. The explicit carrying
// action should use the tray. Earlier arcade gifts retain their lane game.
const memory='I found the red umbrella. We carried the letter to the train, then caught the last train.'
function modern({length=3,pace='steady',instant=false,retry=-1,previous=false}={}){
 const p=structuredClone(original)
 if(!previous)p.edition=2
 p.challenge.pace=pace
 p.sequence.steps=p.sequence.steps.slice(0,length)
 assert(app.validStory(p,p.id));app.motion(instant)
 const g=app.storyGame({id:p.id,fixed:true,body:memory,plan:p})
 assert(g.directed&&g.timed)
 assert.equal(g.tip,p.sequence.objective)
 assert.equal(g.chapterTips.length,length)
 assert.match(g.chapterTips[0],/Find/)
 assert.match(g.chapterTips[1],previous?/lane/:/tray/)
 if(length===3)assert.match(g.chapterTips[2],/gold/)
 const actions=[],results=[]
 let wins=0,t=0
 observed.length=0
 const game=g.build(app.gameAPI({say:text=>{if(p.sequence.steps.some(step=>step.action===text))actions.push(text)},result:r=>results.push(r),win(){wins++}}))
 const dt=.05
 function frame(){
  t+=dt;app.frame(t);words.clear();game.draw(t,dt);assert.equal(depth,0)
 }
 let press=0,glide=300,miss=false
 for(let i=0;i<200*20&&!wins;i++){
  frame()
  const {id,s}=observed.at(-1),j=observed.length-1
  if(s.phase!=='play'||j===retry&&!s.assist)continue
  if(id.endsWith('find')){
   if(board.wanted&&t-press>.55){
    game.tap(...board.wanted);game.up(...board.wanted);press=t
   }
  }else if(id.endsWith('balance')){
   if(board.tray){
    glide+=Math.max(-5,Math.min(5,board.tray-glide));game.move(glide,230)
   }
  }else if(id.endsWith('beat')){
   const {angle,target,width}=board.ring
   const inside=Math.cos(target-angle)>Math.cos(width*.66)
   if(!miss&&!inside){assert(game.key(' '));miss=true}
   if(inside)assert(game.key('Enter'))
  }else if(previous&&id.endsWith('journey')){
   // Only this historical lane variant gets the built-in demonstration
   // inputs. The current edition uses taps, drags and keys throughout.
   game.bot(dt)
  }else assert.fail('Unexpected chapter '+id)
 }
 assert.equal(wins,1,JSON.stringify(observed.map(({id,s})=>[id,s.score,s.assist,s.phase])))
 assert(game.finished())
 assert.equal(results.length,1)
 const list=['step0find',previous?'step1journey':'step1balance','step2beat'].slice(0,length)
 assert.deepEqual(observed.map(q=>q.id),list)
 assert.deepEqual(actions,p.sequence.steps.map(q=>q.action))
 for(const [j,{s}] of observed.entries()){
  assert(s.hits>0&&s.stars()>0)
  if(j===retry)assert(s.assist>0)
  else if(!previous)assert.equal(s.assist,0)
 }
 if(length===3)assert(miss&&observed[2].s.misses>0)
 const total=observed.reduce((n,q)=>n+q.s.score,0)
 const stars=Math.round(observed.reduce((n,q)=>n+q.s.stars(),0)/length)
 assert.equal(results[0].score,total);assert.equal(results[0].stars,stars)
 // No duplicate win or result callbacks on post-finish input.
 for(let j=0;j<40;j++){game.tap(300,150);game.key('Enter');frame()}
 assert.equal(wins,1);assert.equal(results.length,1)
 observed.length=0;app.motion(false)
 const demo=g.preview()
 for(let j=0;j<20*26;j++){app.frame(j/20);demo(j/20,dt);assert.equal(depth,0)}
 assert.deepEqual(observed.slice(0,length+1).map(q=>q.id),[...list,list[0]])
}
modern({pace:'relaxed',retry:0})
modern({pace:'steady',retry:1,instant:true})
modern({pace:'brisk',retry:2})
modern({length:2})
modern({previous:true})
console.log('Legacy staged, album and arcade gifts passed. Current 2/3-step controls, independent retries, precise score, single win and demos passed.')
