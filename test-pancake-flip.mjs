// Run after node build-stories.mjs. Synthetic inputs only. No browser or services.
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const {pancakeFlipFacts:facts}=await import(resolve('memory-flip.mjs'))
const text='At the diner our little competition was flipping the pancakes as high as the syrup bottle.'
const stack='At the diner our little competition was stacking the pancakes as high as the syrup bottle.'
const drop='I flipped a pancake. It missed the pan and landed on the floor. You won.'
const caught='You flipped a pancake and caught it. I won.'
const zh='我把松饼抛到了糖浆瓶盖那么高。'
assert.equal(facts(text).high,true)
assert.equal(facts(text).winner,'')
assert.equal(facts('We tossed a pancake near the syrup bottle.').high,false)
assert.equal(facts('I flipped a pancake without a syrup bottle.').bottle,false)
assert.equal(facts('I flipped a pancake with syrup.').bottle,false)
assert.equal(facts('I flipped a pancake higher than the syrup bottle.').above,true)
assert.equal(facts('On the floor we flipped pancakes.').miss,false)
assert.equal(facts('I flipped pancakes. You lost the keys.').winner,'')
assert.equal(facts('The pancake you flipped nearly reached the lamp.').who,'recipient')
assert.equal(facts(zh).lang,'zh')
assert.equal(facts(zh).high,true)
assert.equal(facts('我们在厨房翻松饼，结果我没接住。').miss,true)
assert.equal(facts('Nous avons fait sauter les crêpes aussi haut que la bouteille de sirop.').high,true)
assert.equal(facts('Volteamos las tortitas a la altura de la botella de jarabe.').high,true)
for(const body of [stack,'We stacked pancakes and flipped a coin.','I flipped burgers. You ate pancakes.','We were not flipping the pancakes.',"I didn't flip a pancake.",'Our plan was to flip pancakes, but we never did.','We watched the chef flip pancakes.','We kept a video of someone flipping pancakes.',
 'We made pancakes with flour and eggs.','We flipped pancakes while mixing batter.','I flipped pancakes and burned the last one.','The pancake I flipped folded over. We ate that wonky pancake anyway.',
 'I flipped a pancake. It stuck to the ceiling.','I flipped a strawberry pancake.','We decorated pancakes.','We flipped the pancakes into a stack.','I flipped a pancake, but I never reached the top of the syrup bottle.','I flipped the pancake twice.','I flipped a pancake. It missed the pan but I caught it.',
 '我把松饼叠到和糖浆瓶一样高。','我把松饼堆到了瓶盖。','你说 “one more round” 的时候我以为你要打网球，结果你在厨房又摊了一张草莓煎饼。','我们把松饼翻面时煎糊了。','我们没翻松饼。','松饼没有翻面。','No volteamos las tortitas.','Nous n’avons pas fait sauter les crêpes.'])assert.equal(facts(body),null,body)
const read=file=>readFileSync('.wrangler/story/dist/'+file,'utf8')
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
const plan={edition:2,id:75,mode:'kitchen',play:null,count:1,color:'orange',actor:'none',scene:'diner',title:'The syrup bottle',place:'The diner',name:'Pancake',item:'pancake',
 intro:'Our little competition.',ending:'as high as the syrup bottle.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},
 challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'},kitchen:{method:'flip',finish:'A pancake',ingredients:[{item:'flour',name:'flour',color:'white'},{item:'egg',name:'egg',color:'yellow'}]}}
const story=(body=text,p=plan)=>({id:p.id,body,place:'',plan:p})
const gift={to:'Mia',from:'Leo',place:0,pet:0,suit:0,tone:0,item:0,joke:'',note:'One more!',stops:[story(),story(drop),story(zh)]}
const opened=await links.decode(await links.encode(gift))
assert.deepEqual(opened,gift)
const mark='if(payload){\n d=payload;'
const src=read('pixel-flight.js').replace(mark,()=>`c=ctx;d=payload;route={n:0};return {game:storyGame,gameAPI,validStory,motion(flag){instant=flag}};`+mark)
const noop=()=>{},gradient=()=>({addColorStop:noop})
let n=0
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:String(t).length*10}),save(){n++},restore(){assert(--n>=0)},fillRect(x,y,w,h){assert.ok([x,y,w,h].every(Number.isFinite))}},
 {get:(o,k)=>k in o?o[k]:noop})
const doc={getElementById:()=>({addEventListener:noop}),addEventListener:noop,createElement(){
 const canvas={},ink=Object.create(ctx);ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined;canvas.getContext=()=>ink;return canvas
}}
const app=new Function('ctx','document','requestAnimationFrame','gift',src+'\nreturn lantern(gift)')(ctx,doc,noop,opened)
const fallback={...plan,mode:'catalog',play:'stack',kitchen:null}
assert.equal(app.game(story(text,fallback)).specialist,'pancakeFlip')
assert.notEqual(app.game(story(stack,fallback)).specialist,'pancakeFlip')
const old={...plan};delete old.edition
for(const p of [old,{...plan,item:'waffle'},{...fallback,chosenPlay:'stack'},{...plan,chosenArt:'local'},{...plan,kitchen:{...plan.kitchen,method:'bake'}},
 {...plan,kitchen:{...plan.kitchen,ingredients:[...plan.kitchen.ingredients,{item:'strawberry',name:'Strawberry',color:'red'}],decoration:{source:'berries',texture:'plain',motif:'none',toppings:['strawberry']}}},
 ...['burnt','wonky','both','plain'].map(texture=>({...plan,kitchen:{...plan.kitchen,decoration:{source:'round',texture,motif:texture==='plain'?'moon':'none',toppings:[]}}}))]){
 assert.ok(app.validStory(p,p.id))
 assert.notEqual(app.game(story(text,p)).specialist,'pancakeFlip')
}
assert.notEqual(app.game(story('We cooked pancakes for breakfast.')).specialist,'pancakeFlip')
function controls(body,reduced=false,frame=.05){
 app.motion(reduced)
 const g=app.game(story(body))
 assert.equal(g.specialist,'pancakeFlip');assert.equal(g.artScope,'local')
 g.cameo(1.6,false);g.preview()(5.1,.05,true);g.cameo(2.55,true)
 let t=0,wins=0,result
 const run=g.build(app.gameAPI({win(){wins++},result:r=>result=r})),status=()=>run.world.status()
 function draw(bot=false){if(bot)run.bot(frame);run.draw(t+=frame,frame);assert.equal(n,0)}
 function until(when,bot=false){
  for(let i=0;i<5000;i++){
   if(when(status(),run.state))return
   draw(bot)
  }
  assert.fail('Stalled '+body+' '+JSON.stringify(status()))
 }
 run.begin();until((_,s)=>s.phase==='play')
 return {run,draw,until,status,won(){return wins===1&&result?.stars===3}}
}
for(const reduced of [true,false]){
 for(const body of [text,caught,drop,zh]){
  const bot=controls(body,reduced,.033)
  bot.until(()=>bot.won(),true)
  const {run,until,status,won}=controls(body,reduced,.06)
  run.tap(23,18);until(q=>q.power>=.61)
  assert.ok(status().ready);run.up(590,334)
  until(q=>q.canCatch&&q.u>=.84)
  run.tap(120,267);run.up(120,267)
  until(q=>q.complete)
  const q=status(),f=facts(body)
  assert.equal(q.caught,!f.miss);assert.equal(q.end,f.end);assert.equal(q.winner,f.winner)
  if(body===drop){assert.equal(q.end,'missed');assert.equal(q.winner,'recipient')}
  if(body===caught){assert.equal(q.end,'caught');assert.equal(q.winner,'sender')}
  if(f.high)assert.equal(q.target,'syrup-bottle')
  until(()=>won())
 }
 // A lost pointer, weak launch or early landing cannot award a star.
 const {run,until,status,won}=controls(text,reduced)
 run.tap(196,209);until(q=>q.ready);run.cancel()
 assert.equal(status().phase,'waiting')
 run.tap(174,126);until(q=>q.power>.16);run.up()
 until(q=>q.phase==='retry')
 assert.equal(run.state.score,0)
 until(q=>q.phase==='waiting')
 run.key(' ');until(q=>q.power>.63);run.key('Enter')
 until(q=>q.u>.22);run.key(' ')
 until(q=>q.phase==='retry');assert.equal(run.state.score,0)
 until(q=>q.phase==='waiting')
 run.key('Enter');until(q=>q.power>.63);run.key(' ');until(q=>q.u>=.84);run.key('Enter')
 until(()=>won())
 const idle=controls(text,reduced)
 const before=idle.status().band
 idle.until((q,s)=>s.phase==='play'&&s.assist===2)
 assert.ok(idle.status().band>before)
 assert.equal(idle.run.state.score,0)
 const tap=()=>{idle.run.tap(157,70);idle.run.up(157,70)}
 tap();idle.until(q=>q.power>.63);tap();idle.until(q=>q.canCatch&&q.u>=.84);tap();idle.until(()=>idle.won())
}
console.log('Pancake flips passed gift handoff, source and outcome checks, pointer holds, taps, keyboard, cancellation, retries, reduced motion and bot completion.')
