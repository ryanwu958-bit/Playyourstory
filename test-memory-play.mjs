// Run after building. These are simulated inputs to the actual offline player.
// All memories are synthetic. No processor requests or real customer data.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {memories} from './tools/memory-cases.mjs'
import {portionFromWords,theftActor,validStory} from './scene-design.mjs'
import {tableDetails} from './memory-play.mjs'
const checked=memories.filter(q=>q.plan.action==='share')
assert.equal(checked.length,10)
for(const q of checked){
 const share=portionFromWords(q.memory)
 assert.equal(share?.kind,q.plan['sharing.kind'],q.id)
 if(q.plan['sharing.who'])assert.equal(share?.who,q.plan['sharing.who'],q.id)
}
for(const m of ['I never saved the cookie for you.','We planned to slide you the bigger half.',
 'We saved a seat for you.','I saved it for you. You saved it for me.',
 'I gave the bigger piece to your mom.','你把大块留给了我妈。',
 'I saved you from spilling your tea.','I only wished I had saved you the last slice.'])assert.equal(portionFromWords(m),null,m)
for(const [m,kind,who] of [
 ['You saved the last one for me.','save','sender'],
 ['I gave you the bigger half.','larger','recipient'],
 ['I took the larger piece.','larger','sender'],
 ['I never ate it, but you saved the last one for me.','save','sender'],
 ['我把最大的那一块留给了你。','larger','recipient'],
 ['Tu m’as donné la plus grosse part.','larger','sender'],
 ['Te di la parte más grande.','larger','recipient']
])assert.deepEqual(portionFromWords(m),{kind,who},m)
assert.equal(theftActor('My dog was asleep. Your cat stole the cookie.','stole'),'cat')
assert.equal(theftActor('The dog slept while I stole a bite.','stole'),null)
assert.equal(theftActor('The dog was sleeping beside us when I stole a bite.','stole'),null)
const sharing='At the backyard barbecue, Pickles, our beagle, slept under the yellow chair. You split the last chicken wing on the blue plate and pushed the bigger piece to me.'
const details=tableDetails(sharing)
assert.equal(details.animal,'dog');assert.equal(details.coat,'beagle');assert.equal(details.chair,'yellow')
assert.equal(details.plate,'blue');assert(details.grill&&details.outside)
assert.equal(tableDetails("There was no dog sleeping under our chair.").animal,'')
const src=readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const noop=()=>{},gradient=()=>({addColorStop:noop})
let depth=0,names=new Set()
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,measureText:t=>({width:10*String(t).length}),save(){depth++},restore(){assert(--depth>=0)},fillText(t){names.add(t)}},{get(o,k){return k in o?o[k]:(...args)=>{for(const x of args)if(typeof x==='number')assert(Number.isFinite(x),'Bad coordinate in '+String(k))}}})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(tag){
 assert.equal(tag,'canvas')
 const canvas={width:0,height:0},ink=Object.create(ctx)
 ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined
 canvas.getContext=()=>ink
 return canvas
}}
const marker='if(payload){\n d=payload;'
assert(src.includes(marker))
const inject='c=ctx;d.to=d.from="Alex";route={n:0};return {storyGame,validStory,gameAPI,frame(t){now=t},motion(v){instant=v}};'
const app=new Function('ctx','document','requestAnimationFrame',src.replace(marker,()=>inject+marker)+'\nreturn lantern(null,{})')(ctx,dom,noop)
const standard={edition:2,id:85,mode:'share',count:3,color:'yellow',actor:'none',scene:'park',title:'Last wing',place:'Backyard',name:'wing',item:'chicken',intro:'Remember this?',ending:'You grinned.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},challenge:{pace:'steady',rounds:3,twist:'portion',setup:'Ready?',payoff:'Done.'}}
function play({kind='larger',who='sender',item='chicken',still=false,legacy=false,memory=sharing}={}){
 const plan={...standard,item,sharing:{kind,who}}
 if(legacy)delete plan.edition
 assert(validStory(plan,plan.id));assert(app.validStory(plan,plan.id))
 assert(!app.validStory({...plan,edition:3},plan.id))
 app.motion(still)
 const g=app.storyGame({id:plan.id,fixed:true,body:memory,plan})
 let wins=0,mark=null,t=0
 const h=g.build(app.gameAPI({win:()=>wins++,result:r=>mark=r}))
 function frames(n,bot=false){
  for(let j=0;j<n;j++){app.frame(t);if(bot)h.bot(.05);h.draw(t,.05);t+=.05;assert.equal(depth,0)}
 }
 g.cameo(0);g.cameo(2,true)
 const demo=g.preview();demo(5,.04,true);assert.equal(depth,0)
 return {g,h,frames,out:()=>({wins,mark})}
}
assert(!play({legacy:true}).h.world?.stepName,'Old gift keeps its original controls')
for(const item of ['fries','popcorn','icecream','noodles']){
 const {g,h}=play({kind:'equal',who:'both',item})
 assert.match(g.tip,/bowl/i);assert(!h.world?.stepName)
}
for(const [who,dir] of [['recipient',-1],['sender',1]]){
 for(const still of [false,true]){
  const {g,h,frames,out}=play({who,still})
  assert.match(g.tip,who==='sender'?/Me\b/:/You\b/)
  h.tap(300,200);frames(32)
  assert.equal(h.world.stepName,'cut')
  h.tap(300,216);h.up(300,224);assert.equal(h.world.stepName,'cut')
  const knife=300-dir*18
  h.tap(knife,160);h.move(knife,228);h.up(knife,290);frames(9)
  assert.equal(h.world.stepName,'choose')
  h.tap(300-dir*96,234);h.up(300-dir*96,235)
  assert.equal(h.world.stepName,'choose','A smaller share is rejected')
  h.tap(300+dir*92,221);h.up(300+dir*92,221);assert.equal(h.world.stepName,'serve')
  h.tap(300,226);h.up(300-dir*163,230)
  assert.equal(h.world.stepName,'serve','A wrong direction is rejected')
  assert.equal(h.state.score,0)
  h.tap(300,226);h.move(300+dir*140,228);h.up(300+dir*163,230)
  assert.equal(h.world.stepName,'done');frames(105);assert.equal(out().wins,1)
  assert(out().mark.stars>=1);assert(names.has('You')&&names.has('Me'))
 }
 const {h,frames,out}=play({who})
 h.key('Enter');frames(34)
 const key=d=>d<0?'ArrowLeft':'ArrowRight'
 for(let j=0;j<5;j++)h.key(key(-dir))
 h.key('Enter');frames(10);h.key(key(dir));h.key('Enter');h.key(key(dir));h.key('Enter')
 frames(105);assert.equal(out().wins,1);assert.equal(out().mark.stars,3)
}
for(const options of [{},{who:'recipient',kind:'save',memory:'I saved the croissant for you in a paper bag.',item:'croissant'},{kind:'equal',who:'both',item:'pizza'}]){
 const {h,frames,out}=play(options);h.begin();frames(32)
 if(options.kind==='save')assert.equal(h.world.stepName,'pickup')
 frames(325,true);assert.equal(out().wins,1);assert.equal(out().mark.stars,3)
 const idle=play(options);idle.h.begin();idle.frames(830)
 assert.equal(idle.out().wins,0);assert(idle.h.state.assist>0)
}
console.log('Sharing passed. Verified who gets which serving, four languages, unequal and equal splits, keeping one whole, loose snacks, matching names, idle retries, touch, keyboard, reduced motion and old gifts.')
assert.equal(tableDetails('你在海边把最后一片披萨切成了一样大的两份。').beach,true)
assert.equal(tableDetails('Dans le train, tu as coupé notre sandwich en deux.').train,true)
assert.equal(tableDetails('I missed the last train. We ate on the train platform.').train,false)
assert.equal(tableDetails('We were never at the beach. We ate at home.').outside,false)
assert.equal(tableDetails('At the ice rink I split a chocolate bar into quarters.').rink,true)
