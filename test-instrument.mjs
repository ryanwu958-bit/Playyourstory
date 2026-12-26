// Offline fixtures. Run after node build-stories.mjs for the bundled checks.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {memoryInstrument} from './memory-instrument.mjs'

const serialized=new Function('return '+memoryInstrument.toString())()
const base={edition:2,id:55,mode:'catalog',play:'echo',count:1,color:'brown',actor:'none',scene:'school',title:'Before the concert',place:'School',name:'Guitar',item:'guitar',
 intro:'Remember this?',ending:'Together.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},
 challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
const story=instrument=>'Before the school concert, you played a short phrase on the '+instrument+' and I echoed it perfectly.'
const match=(memory,mode='echo',overrides={},inputs={})=>serialized({memory,item:'guitar',p:{...base,play:mode,...overrides},...inputs},mode)
for(const name of ['guitar','clarinet','piano']){
 for(const mode of ['echo','beat','rhythm']){
  const scene=match(story(name),mode)
  assert.deepEqual(scene.facts,{instrument:name,lead:'recipient',duet:false,reply:true,quiet:false,concert:true})
 }
}
for(const [words,name,lead,duet=false,reply=false,quiet=false] of [
 ['You played the piano softly. I listened.','piano','recipient',false,false,true],
 ['You played guitar and I echoed it with my voice.','guitar','recipient'],
 ['I strummed my old guitar while you sat beside me.','guitar','sender'],
 ['We both played the clarinet.','clarinet','both',true],
 ['You and I played guitar.','guitar','both',true],
 ['We sat at the piano and played a duet.','piano','both',true],
 ['I picked up my guitar and strummed.','guitar','sender'],
 ['你在街角弹吉他。','guitar','recipient'],
 ['你弹吉他，我鼓起勇气唱了。','guitar','recipient'],
 ['After band practice, we sat on the studio floor next to your guitar case and played our little duet.','guitar','both',true],
 ['You played the guitar and I played the guitar.','guitar','recipient',true],
 ['I played the guitar. You repeated it.','guitar','sender',false,true],
 ['你跟着外婆教的节拍敲鼓，我来模仿。','drum','recipient',false,true],
 ['你轻轻弹钢琴，我在旁边静静地听。','piano','recipient',false,false,true],
 ['我吹黑管，你照着学着。','clarinet','sender',false,true],
 ['我們一起彈吉他。','guitar','both',true],
 ['我彈鋼琴，你在一旁笑。','piano','sender']
]){
 const f=match(words)?.facts
 assert(f,words)
 assert.deepEqual([f.instrument,f.lead,f.duet,f.reply,f.quiet],[name,lead,duet,reply,quiet],words)
}
for(const words of [
 'The guitar case was on the floor.', 'We opened the piano bench.', 'I played a recording of the guitar.',
 'I played the guitar on my phone.', 'We played guitar hero.', 'You played guitar music on the stereo.',
 'You played piano and I echoed it on guitar.', 'We sat at the piano and played chess.', 'You played cards beside my piano.', 'We played tennis near the guitar.', 'You played tag by the piano.',
 'A musician played piano. We watched her.', 'I helped you tune your guitar.','We heard a clarinet.',
 'I wished you played the guitar.', 'You never played the piano.', "I didn't play the guitar.",
 'If I played piano, you would sing.','You played the guitar and I played the piano.',
 '我想要弹钢琴。','你没弹钢琴。','你弹钢琴，我弹吉他。','我们坐在吉他盒旁边。','这张照片是你和一把吉他。','我们一起鼓掌。'
])assert.equal(match(words),null,words)
for(const p of [{edition:1},{edition:undefined},{chosenPlay:'echo'},{chosenArt:'local'}])assert.equal(match(story('guitar'),'echo',p),null)
for(const mode of ['dance','find','snap','sequence','journey'])assert.equal(match(story('guitar'),mode),null)
assert.equal(match('We opened the guitar case and played a duet.','echo',{}, {item:'cup'}),null)
assert.equal(match('We did not play piano. But you played guitar.')?.facts.instrument,'guitar')
assert.equal(match('I played guitar, but you never repeated it.')?.facts.reply,false)
assert.doesNotMatch(memoryInstrument.toString(),/\b(?:Audio|fetch|XMLHttpRequest|requestAnimationFrame|localStorage|document|window|performance|tone|midi)\s*[.(]/i)

function visible(words,mode='echo',options={}){
 const rects=[],poses=[],images=[],noop=()=>{},gradient=()=>({addColorStop:noop})
 let depth=0
 const ink={save(){depth++},restore(){assert(--depth>=0)},fillRect(...v){assert(v.every(Number.isFinite));rects.push([this.fillStyle,...v])},
  drawImage(...args){images.push(args)},createLinearGradient:gradient,createRadialGradient:gradient,scale:noop,translate:noop}
 const game=match(words,mode,{}, {instrumentCtx:ink,uniform:alt=>alt?{suit:2,tone:4}:{suit:0,tone:2},drawPilot:(...args)=>poses.push(args),...options})
 return (kind,...args)=>{
  rects.length=poses.length=images.length=0
  game[kind](...args)
  assert.equal(depth,0)
  return {poses:[...poses],images:[...images],rects:[...rects]}
 }
}
const silhouettes=new Set()
for(const name of ['guitar','clarinet','piano','drum']){
 const scene=visible(story(name)),start=scene('cameo',1,false),end=scene('cameo',2,true)
 assert.deepEqual(start.poses.map(p=>p.slice(3)),[['grip',1,false],['idle',-1,true]])
 assert.deepEqual(end.poses.map(p=>p.slice(3)),[['idle',1,false],['grip',-1,true]])
 const waiting=scene('people',false,0),playing=scene('people',false,1)
 assert.deepEqual(playing.poses.map(p=>p[3]),['grip','grip'])
 assert.notDeepEqual(playing.rects,waiting.rects)
 assert(playing.rects.some(r=>r[0]==='#dc9462')&&playing.rects.some(r=>r[0]==='#8a5342'))
 assert(playing.rects.some(r=>r[0]==='#ee4a71')&&playing.rects.some(r=>r[0]==='#9764df'))
 silhouettes.add(JSON.stringify(playing.rects))
 const solo=visible('I played the '+name+'. You listened.')('people',true,1)
 assert.deepEqual(solo.poses.map(p=>p.slice(3)),[['grip',1,true],['idle',-1,false]])
 const duet=visible('We played the '+name+'.')('cameo',1,false)
 assert.deepEqual(duet.poses.map(p=>p[3]),['grip','grip'])
}
assert.equal(silhouettes.size,4)
for(const scene of [visible('You played piano softly.'),visible(story('guitar'),'rhythm',{reducedMotion:true})]){
 assert.deepEqual(scene('people',false,0),scene('people',false,1))
 assert.deepEqual(scene('stage',1),scene('stage',12))
}
const painting={complete:true,naturalWidth:1200}
const art=visible(story('piano'),'beat',{stage:painting})
assert.equal(art('cameo',1,false).images[0][0],painting)
painting.complete=false
assert.equal(art('cameo',1,false).images.length,0)
console.log('Instrument evidence, actor, appearance, quiet motion, painted stages and serialized rendering passed')

const file='.wrangler/story/dist/pixel-flight.js'
if(existsSync(file))checkBundle()
else console.log('Build the story client to include gameplay, scoring and banner checks.')
function checkBundle(){
 const noop=()=>{},gradient=()=>({addColorStop:noop})
 const labels=[],hearts=[]
 let depth=0
 const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
  measureText:t=>({width:String(t).length*10}),fillText(...args){labels.push(args)},save(){depth++},restore(){assert(--depth>=0)}},
  {get:(o,k)=>k in o?o[k]:(...args)=>{for(const a of args)if(typeof a==='number')assert(Number.isFinite(a),String(k))}})
 const dom={getElementById:()=>({addEventListener:noop}),addEventListener:noop,createElement(){
  const canvas={},ink=Object.create(ctx)
  ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined;canvas.getContext=()=>ink
  return canvas
 }}
 const entry='if(payload){\n d=payload;'
 const raw=readFileSync(file,'utf8')
 assert(raw.includes(entry))
 const heart='function heart(x,y,s,col=red){'
 const src=raw.replace(heart,()=>heart+'if(x===372&&y===158)hearts.push(s);').replace(entry,()=>`{
 c=ctx;d.to='Mia';d.from='Leo';route={n:0}
 return {game:storyGame,gameAPI,validStory,clock(t){now=t},reset(){playCount=0}}
}`+entry)
 const app=new Function('ctx','document','requestAnimationFrame','Image','hearts',src+'\nreturn lantern(null,{})')(ctx,dom,noop,class {},hearts)
 function play(mode,words,manual=false){
  const plan={...base,play:mode,...(manual?{chosenPlay:mode}:{})}
  assert(app.validStory(plan,plan.id))
  app.reset()
  const game=app.game({id:plan.id,body:words,plan,fixed:true})
  assert.equal(game.specialist,'')
  game.cameo(1,false);game.cameo(2,true);game.preview()(2.7,.05,true)
  labels.length=0
  const h=game.build(app.gameAPI())
  h.tap(300,180)
  const history=[]
  for(let frame=0;frame<340;frame++){
   const t=frame/25
   app.clock(t)
   h.draw(t,.04);h.bot(.04)
   const s=h.state
   history.push([s.phase,s.wave,s.hits,s.misses,s.score,s.left])
   assert.equal(depth,0)
  }
  assert(h.state.hits>0&&h.state.score>0,mode)
  if(mode==='echo'){
   const banner=labels.filter(([word])=>word==='Watch, then repeat')
   assert(banner.length)
   for(const [,x,y] of banner)assert(x<220&&y>=50&&y<92)
  }
  return {instrument:game.instrument,history,tip:game.tip,goal:game.goal}
 }
 for(const [mode,name] of [['echo','clarinet'],['beat','guitar'],['rhythm','piano']]){
  const decorated=play(mode,story(name)),ordinary=play(mode,story(name),true)
  assert.equal(decorated.instrument,name)
  assert.equal(ordinary.instrument,'')
  assert.deepEqual(decorated.history,ordinary.history,mode)
  assert.equal(decorated.tip,ordinary.tip)
  assert.equal(decorated.goal,ordinary.goal)
 }
 assert.equal(play('echo','We opened a case.').instrument,'')
 assert(hearts.length&&hearts.every(s=>s*7<=48),'An oversized center icon obscures the pad flash')
 console.log('Bundled echo, beat and rhythm controls, equal frame-by-frame scoring, both echo banners passed')
}
