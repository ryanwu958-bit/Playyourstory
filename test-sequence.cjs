// Run node build-stories.mjs first. Exercise the bundled offline player
// through the same inputs as a phone and a keyboard, without a browser.
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const noop=()=>{},gradient=()=>({addColorStop:noop}),words=new Set()
let depth=0
const ctx=new Proxy({
 canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:10*String(t).length}),fillText:t=>words.add(String(t)),
 save(){depth++},restore(){assert(--depth>=0)}
},{get(o,k){return k in o?o[k]:(...args)=>{
 for(const x of args)if(typeof x==='number')assert(Number.isFinite(x),'Bad coordinate in '+k)
}}})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop})}
const inject='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,gameAPI,frame(t){now=t},motion(v){instant=v}};'
const app=new Function('ctx','document','requestAnimationFrame',src.replace('if(payload){\n d=payload;',inject+'if(payload){\n d=payload;')+'\nreturn lantern(null,{})')(ctx,dom,noop)
const sample={id:49,mode:'sequence',count:3,item:'umbrella',name:'Red umbrella',color:'red',scene:'platform',title:'Seconds to spare',place:'The station',intro:'Can you keep the letter dry?',ending:'The rain stopped.',actor:'none',sequence:{version:2,objective:'Bring the letter to the train.',steps:[
 {item:'umbrella',name:'Red umbrella',color:'red',gesture:'collect',action:'Find the red umbrella'},
 {item:'letter',name:'Letter',color:'white',gesture:'guide',action:'Carry the letter to the train'},
 {item:'ticket',name:'Blue ticket',color:'blue',gesture:'time',action:'Catch the last train'}
]},illustration:{pose:'travel',light:'night',sky:'rain',icon:null,details:[]},challenge:{pace:'steady',rounds:3,twist:'rhythm',setup:'Reach the train!',payoff:'You made it!'}}
function play({instant=false,easy=false,plan=sample}={}){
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
 delete plan.sequence.version
 delete plan.illustration.pose
 const s=play({plan})
 assert(s.g.goal.includes('Tap the glowing stops'))
 s.key(2).until('Carry the letter').key('Enter').key('Enter').key('Enter').until('Catch the last train')
}
{
 const plan=structuredClone(sample)
 plan.challenge.twist='trail'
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
console.log('Sequence play, errors, timeout, retries, assists, older gifts and demo passed.')
