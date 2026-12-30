// node build-stories.mjs && node --test test-memory-continuity.mjs
// Three invented stops travel through the offline gift and the built player.
import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import {samples} from './tools/score-fixtures.mjs'
import {memoryDrawing} from './memory-continuity.mjs'

const read=name=>readFileSync('.wrangler/story/dist/'+name,'utf8')
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
const player=read('pixel-flight.js')
const marker='if(payload){\n d=payload;'
assert(player.includes(marker)&&player.includes('function directMemoryGift('))
const copy=i=>{
 const [body,plan]=structuredClone(samples[i])
 return {body,plan,id:plan.id,place:plan.place}
}
function drawn(tone='playful'){
 const m=copy(3),{plan:p}=m
 const start='I drew a star on your red cup',end='You lifted the red cup'
 m.body=start+'. '+end+'.'
 Object.assign(p,{name:'star',item:'star',color:'yellow',title:'On your cup',intro:'Draw the star',ending:end+'.',count:1})
 Object.assign(p.score,{tone,objects:[
  {name:'star',source:'star',item:'star',color:'yellow',rows:null},
  {name:'red cup',source:'red cup',item:'cup',color:'red',rows:null}
 ],beats:[
  {source:start,action:p.intro,subject:0,target:1,who:'sender',control:'trace',effect:'reveal',count:1,from:'left',to:'center',curve:'zigzag',pace:'relaxed'},
  {source:end,action:'Lift the cup',subject:1,target:-1,who:'recipient',control:'carry',effect:'lift',count:1,from:'center',to:'top',curve:'straight',pace:'relaxed'}
 ]})
 Object.assign(p.challenge,{rounds:2,setup:p.intro,payoff:'Lift the cup',pace:'relaxed'})
 return m
}
function laterCup(source='the same red cup',color='red',after=''){
 const m=copy(3)
 m.body='You steadied '+source+'. I poured the lemonade. We tapped the cup twice.'+after
 m.plan.color=color
 const {objects,beats}=m.plan.score
 Object.assign(objects[0],{name:'cup',source,color})
 beats[0].source='You steadied '+source
 return m
}
const gift=(stops=[drawn(),copy(1),copy(2)])=>({
 to:'Mia',from:'Leo',place:1,pet:0,suit:0,tone:0,item:0,joke:'',note:'I still have the green scarf.',stops
})

// Run the real play, win, travel and letter callbacks. Stub just the UI
// host, and make the current handler visible to this test.
const hooks=`
 let lastPage='',lastGame=null
 c=ctx;instant=true;muted=true;cv={style:{},clientWidth:400}
 shell=(html,mode,paint)=>{lastPage=html;painting=paint;update=null}
 intro=playclip=()=>{}
 root.querySelectorAll=q=>q.endsWith('canvas[data-postmark]')?
  Array.from(lastPage.matchAll(/data-postmark="(\\d)"/g),a=>({getContext:()=>ctx,dataset:{postmark:a[1]}})):[]
 return {start,readLetter,replayMemory,backToLetter,winScene,directMemoryGift,memoryGiftReview,
  memoryPassage,memoryFlightTag,memoryCarriedMark,memoryReturningProp,paintMemoryLetters,printMemoryDrawing,storyGame,
  get trip(){return route},get clothes(){return sceneClothing},get html(){return lastPage},
  play(i){route.n=i;play(false,true);return lastGame},
  frame(){now+=.06;painting(now,.06);update?.()}
 }
`
const program=player.replace(marker,()=>hooks+marker).replace('if(start&&g.plan?.edition','lastGame=handler;if(start&&g.plan?.edition')
const host=new Function('ctx','document','requestAnimationFrame','navigator',program+'\nreturn lantern(null,{})')
const noop=()=>{}
function session(data=gift()){
 let depth=0
 const gradient=()=>({addColorStop:noop}),commands=[]
 const ctx=new Proxy({canvas:{width:600,height:360},globalAlpha:1,createLinearGradient:gradient,createRadialGradient:gradient,
  save(){depth++},restore(){assert(--depth>=0)},measureText:text=>({width:String(text).length*10}),
  lineTo(x,y){commands.push([x,y])},stroke(){commands.push(this.strokeStyle)}
 },{get:(o,k)=>k in o?o[k]:noop})
 const doc={addEventListener:noop,getElementById:()=>({style:{},addEventListener:noop}),
  createElement(){
   const canvas={},ink=Object.create(ctx)
   ink.canvas=canvas;ink.getImageData=ink.createImageData=undefined
   canvas.getContext=()=>ink
   return canvas
  }}
 const game=host(ctx,doc,noop,{})
 game.start(data)
 return {game,commands,ctx,balanced:()=>assert.equal(depth,0)}
}

test('the final pass respects central physics, order, tone, recurring words and the letter locally',()=>{
 const d=gift([copy(0),copy(1),copy(2)])
 const {game}=session(d)
 assert.deepEqual(game.trip.book.chapters.map(q=>q.tone),['playful','gentle','tender'])
 assert.deepEqual(game.trip.book.chapters.map(q=>q.letter),[-1,0,-1])
 assert.match(game.memoryGiftReview(d),/A quiet finish/)
 assert.match(game.memoryGiftReview(d),/green scarf/)
 d.stops[1]=copy(0)
 const physics=centralBeat=>({centralBeat,mass:'regular',surface:'normal',response:'natural'})
 d.stops[0].plan.score.physics=physics(0)
 d.stops[1].plan.score.physics=physics(1)
 const plan=game.directMemoryGift(d)
 assert.deepEqual(plan.chapters.slice(0,2).map(q=>q.core),['heat','catch'])
 assert.deepEqual(plan.same,[])
 assert.equal(plan.chapters[0].echo,0)
 d.stops[0].plan.score.physics.centralBeat=1
 assert.match(game.memoryGiftReview(d),/moving memory 3 between/)
 d.stops.reverse()
 assert.match(game.memoryGiftReview(d),/moving memory 1 between/)
 d.stops[0]=structuredClone(d.stops[2])
 const original=structuredClone(d)
 assert.match(game.memoryGiftReview(d),/All three games/)
 assert.deepEqual(d,original)
 assert.doesNotMatch(JSON.stringify(game.directMemoryGift(d)),/chicken|barbecue|green scarf|Leo|Mia/i)
})

test('a saved garment belongs to the right character and only to the next travel scene',()=>{
 const {game,balanced}=session()
 game.trip.n=1
 game.winScene(true)
 assert.equal(game.trip.book.kept[1],undefined)
 game.memoryPassage(2,()=>assert.equal(game.clothes,null))
 game.winScene(false)
 const expected=[{},{scarf:'green'}]
 assert.throws(()=>game.memoryPassage(2,()=>{
  assert.deepEqual(game.clothes,expected)
  game.memoryFlightTag(2,132,74,17)
  throw Error('interrupted')
 }),/interrupted/)
 assert.equal(game.clothes,null)
 game.memoryPassage(3,()=>assert.equal(game.clothes,null))
 balanced()
 const d=gift(),m=d.stops[1]
 m.body=m.body.replace('around me','around you')
 const b=m.plan.score.beats[1]
 b.source='wrapped it around you';b.who='sender'
 assert.deepEqual(game.directMemoryGift(d).chapters[1].clothing,[{scarf:'green'},{}])
 m.plan.outfit='usual'
 assert.equal(game.directMemoryGift(d).chapters[1].clothing,null)
 delete m.plan.outfit
 b.target=1
 assert.equal(game.directMemoryGift(d).chapters[1].clothing,null)
})

function finishDrawing(game,offset=0){
 const run=game.play(0)
 const wait=done=>{
  for(let n=0;n<120;n++){if(done())return;game.frame()}
  assert.fail('Stalled in '+run.state.phase)
 }
 for(let i=0;i<2;i++){
  const q=run.world.status()
  run.tap(q.subject.x,q.subject.y)
  for(const [j,p] of q.points.entries())run.move(p.x+(!i&&j===2?offset:0),p.y)
  run.up(q.destination.x,q.destination.y)
  assert.equal(run.state.phase,'resolve')
  wait(()=>run.state.phase==='play'||run.state.phase==='done')
 }
 wait(()=>game.html.includes('class="flight memory"'))
 return game.trip.book.kept[0].drawing
}

test('real touch strokes survive play, letter, print and a replay without entering the gift',async()=>{
 const d=await links.decode(await links.encode(gift()))
 const original=structuredClone(d)
 const {game,commands,ctx,balanced}=session(d)
 const a=finishDrawing(game)
 assert.equal(a.item,'cup');assert.equal(a.color,'red');assert.equal(a.shape,'star')
 assert.equal(a.ink,'yellow')
 assert.ok(a.stroke.length>=10&&a.stroke.length<=64)
 assert.ok(game.trip.mark.stars>0&&!game.trip.mark.art)
 commands.length=0
 game.readLetter()
 assert.match(game.html,/Your star on the red cup/)
 assert.equal((game.html.match(/data-postmark=/g)||[]).length,1)
 assert.ok(commands.includes('#ffcc3c'))
 const line=commands.slice()
 commands.length=0
 assert.ok(game.printMemoryDrawing(ctx,0,60,60,54)>0)
 assert.deepEqual(commands,line)
 game.replayMemory(0)
 const b=finishDrawing(game,-5)
 assert.notDeepEqual(b.stroke,a.stroke)
 game.backToLetter()
 assert.deepEqual(game.trip.book.kept[0].drawing,b)
 game.replayMemory(0)
 game.winScene(true)
 assert.deepEqual(game.trip.book.kept[0].drawing,b)
 game.start(d)
 assert.deepEqual(game.trip.book.kept,[])
 assert.deepEqual(d,original)
 balanced()
})

test('a quiet drawing earns no score, while skipping it earns no drawing',()=>{
 const {game}=session(gift([drawn('tender'),copy(1),copy(2)]))
 game.winScene(true)
 game.readLetter()
 assert.doesNotMatch(game.html,/data-postmark=/)
 assert.ok(finishDrawing(game))
 assert.equal(game.trip.mark,null)
 assert.doesNotMatch(game.html,/run-mark|undefined points/)
 game.readLetter()
 assert.match(game.html,/data-postmark="0"/)
})

test('a later game can use earned ink only on the explicitly returning surface',()=>{
 const d=gift([drawn(),laterCup(),copy(2)])
 const {game,commands,balanced}=session(d)
 assert.equal(game.trip.book.chapters[1].borrow[0],0)
 const plan=d.stops[1].plan
 const paint=(p=plan)=>{
  commands.length=0
  game.memoryCarriedMark({p},p.score.beats[0],0,{x:0,y:0},80,0,1,{})
  return commands.slice()
 }
 game.trip.n=1
 assert.deepEqual(paint(),[],'reading past the first game earns no ink')
 const stroke=finishDrawing(game).stroke
 game.trip.n=1
 assert.deepEqual(paint(structuredClone(plan)),[],'preview and art review have separate plans')
 game.trip.solo=true
 assert.deepEqual(paint(),[],'single-memory review may not use a private path')
 game.trip.solo=false
 const result=paint()
 assert.equal(result.length,stroke.length-1+2)
 assert.deepEqual(result.at(-1),'#ffcc3c')
 assert.deepEqual(result[0],[(stroke[1][0]-.5)*(80*.27)-80*.077,(stroke[1][1]-.5)*(80*.27)+80*.09])
 commands.length=0
 game.storyGame(d.stops[1]).cameo(0)
 assert.ok(commands.includes('#ffcc3c'),'actual returning cup calls the mark painter')
 balanced()
})

test('a similar object alone is insufficient and erasing or replacing the mark breaks the link',()=>{
 const {game}=session()
 for(const m of [laterCup('a red cup'),laterCup('a different red cup'),laterCup('not the same red cup'),
  laterCup('the same blue cup','blue'),laterCup('the same red cup','red',' We erased the star.'),
  laterCup('the same red cup','red',' You painted a heart over it instead.')]){
  assert.equal(game.directMemoryGift(gift([drawn(),m,copy(1)])).chapters[1].borrow,undefined,m.body)
 }
 const d=gift([drawn(),laterCup('the same red cup','red',' I washed off the star.'),laterCup()])
 const plan=game.directMemoryGift(d)
 assert.equal(plan.chapters[0].retired,true)
 assert.equal(plan.chapters[2].borrow,undefined)
 d.stops[1]=laterCup()
 d.note='Do you remember the blue cup?'
 assert.deepEqual(game.directMemoryGift(d).chapters.map(q=>q.letter),[-1,-1,-1])
 d.note='Do you remember the cup?'
 assert.deepEqual(game.directMemoryGift(d).chapters.map(q=>q.letter),[1,0,0])
})

test('an uncoloured reference to the same cup can borrow its earlier colour, except for edited or commissioned art',()=>{
 const d=gift([drawn(),laterCup('that same cup','blue'),copy(2)])
 const {game}=session(d)
 const p=d.stops[1].plan
 finishDrawing(game)
 game.trip.n=1
 const prop=game.memoryReturningProp({p},0)
 assert.equal(typeof prop,'function')
 assert.equal(prop.color,'red')
 assert.equal(game.storyGame(d.stops[1]).sceneInk,game.trip.book.kept[0].paper)
 assert.equal(p.color,'blue','the original gift remains unmodified')
 assert.equal(game.memoryReturningProp({p,paintedMain:true},0),undefined)
 p.chosenArt='local'
 assert.equal(game.memoryReturningProp({p},0),undefined)
 assert.equal(game.directMemoryGift(d).chapters[1].borrow,undefined)
})

test('erasure depends on the particular object and survives translation and negation',()=>{
 const a=drawn(),b=laterCup()
 a.body+=' You wiped the table. We never washed off the star.'
 const d=gift([a,b,copy(2)]),{game}=session(d)
 assert.equal(game.trip.book.chapters[1].borrow[0],0)
 a.body+=' I painted a heart over it.'
 assert.equal(game.directMemoryGift(d).chapters[0].drawing,null)
 a.body='我在红杯子上画了星星。你举起了红杯子。'
 a.plan.score.objects[0].source='星星'
 a.plan.score.objects[1].source='红杯子'
 a.plan.score.beats[0].source='我在红杯子上画了星星'
 b.body='你扶稳了同一个红杯子。我倒了柠檬水。'
 b.plan.score.objects[0].source='同一个红杯子'
 b.plan.score.beats[0].source='你扶稳了同一个红杯子'
 d.note='我还留着那个红杯子。'
 const plan=game.directMemoryGift(d)
 assert.equal(plan.chapters[1].borrow[0],0)
 assert.equal(plan.chapters[0].letter,1)
 b.body+='后来星星被擦掉了。'
 assert.equal(game.directMemoryGift(d).chapters[1].borrow,undefined)
})

test('untrusted marks, unconfirmed objects and catalog gifts do not introduce spurious art',()=>{
 const d=gift(),{game}=session(d)
 const shape=game.trip.book.chapters[0].drawing,objects=d.stops[0].plan.score.objects
 const input={item:'cup',color:'red',shape:'star',ink:'yellow',stroke:[[0,0],[1,1]]}
 const copy=memoryDrawing(input,shape,objects)
 assert.deepEqual(copy,input)
 assert.notEqual(copy.stroke[0],input.stroke[0])
 for(const stroke of [null,[],[[0,1]],[[0,1],Array(2)],[[0,1],[1,NaN]],[[0,2],[0,0]],[[0,0],[1,'1']],Array(65).fill([0,0])])
  assert.equal(memoryDrawing({...input,stroke},shape,objects),null)
 assert.equal(memoryDrawing({...input,color:'blue'},shape,objects),null)
 d.note='There was no green scarf. A starfish came by.'
 assert.deepEqual(game.directMemoryGift(d).chapters.map(q=>q.letter),[-1,-1,-1])
 d.stops[1].body='I never wrapped it around me.'
 assert.equal(game.directMemoryGift(d).chapters[1].clothing,null)
 delete d.stops[2].plan
 assert.equal(game.directMemoryGift(d),null)
 assert.equal(game.memoryGiftReview(d),'')
 game.start(d)
 game.readLetter()
 assert.doesNotMatch(game.html,/data-postmark=/)
})
