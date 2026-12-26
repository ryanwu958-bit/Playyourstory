// Run node build-stories.mjs first. Another way to play keeps the words and
// the props, always gives a real game, and never offers one that cannot be
// built. The sender's own sentences are told in order and nothing is added.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {playAs} from './scene-editor.mjs'
import {playableDraft,validStory} from './scene-design.mjs'
const src=readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const noop=()=>{},gradient=()=>({addColorStop:noop});let depth=0
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,measureText:t=>({width:10*String(t).length}),save(){depth++},restore(){assert(--depth>=0)}},{get(o,k){return k in o?o[k]:(...args)=>{for(const x of args)if(typeof x==='number')assert(Number.isFinite(x),'Bad coordinate in '+String(k))}}})
// Give sprite builders a private canvas, as in the browser. Without this
// stub every burst replays thousands of individual pixel runs on each frame.
// Keep the same finite-coordinate checks on both contexts. This mock has
// no bitmap, so code requiring a readback must use its fallback.
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(tag){
 assert.equal(tag,'canvas')
 const canvas={width:0,height:0},ink=Object.create(ctx)
 ink.canvas=canvas
 ink.createImageData=ink.getImageData=undefined
 canvas.getContext=()=>ink
 return canvas
}}
const inject='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,validStory,gameAPI,taleOf,frame(t){now=t},motion(v){instant=v}};'
const app=new Function('ctx','document','requestAnimationFrame',src.replace('if(payload){\n d=payload;',()=>inject+'if(payload){\n d=payload;')+'\nreturn lantern(null,{})')(ctx,dom,noop)
const base={id:17,mode:'catch',play:null,count:3,color:'red',actor:'none',scene:'park',title:'That day',place:'Home',name:'Cup',item:'cup',intro:'Remember this?',ending:'We laughed.',illustration:{light:'natural',sky:'fog',details:[],icon:null,pose:'auto'},challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
const memory='We got lost hiking in the fog and you sang off-key until we found the trail.'
const ways=playAs(base)
assert.equal(ways.length,31);assert.equal(ways.filter(w=>w[2]).length,1);assert.equal(ways.find(w=>w[2])[0],'catch')
let made=0
for(const [from] of ways)for(const [to] of ways){
 const start=playAs(base,from),plan=playAs(start,to)
 assert(app.validStory(plan,plan.id),from+' to '+to+' is a valid plan')
 for(const key of ['title','intro','ending','item','name','place','scene','color'])assert.equal(plan[key],base[key])
 assert.deepEqual(plan.illustration,base.illustration);assert.deepEqual(plan.challenge,base.challenge)
 if(from!=='catch'&&to!==from)continue
 const g=app.storyGame({id:plan.id,fixed:true,body:memory,plan}),h=g.build(app.gameAPI({}))
 assert(h.state&&g.directed,to+' is a real game');assert.deepEqual(g.tale?.lines.filter(Boolean).length,2,to+' tells the memory')
 h.tap(300,200);for(let t=0;t<9;t+=1/20){app.frame(t);h.draw(t,1/20);assert.equal(depth,0)}
 made++
}
assert(made>=31)
// A keepsake drawn for one memory can be the object of every one of them.
const rows=['............','....1111....','...133331...','..13333331..','..13322331..','..13333331..','..13333331..','...133331...','....1111....','.....11.....','....1111....','............']
const keepsake={...base,item:'memento',name:'Paper lantern',illustration:{...base.illustration,icon:{source:'the fog',rows}}}
assert.equal(playAs(keepsake).length,31)
for(const [to] of ways){
 const plan=playAs(keepsake,to)
 assert(app.validStory(plan,plan.id),'A drawn keepsake can be played as '+to)
 const g=app.storyGame({id:plan.id,fixed:true,body:memory,plan}),h=g.build(app.gameAPI({}))
 assert(h.state&&g.directed,to+' with a keepsake is a real game')
 h.tap(300,200);for(let t=0;t<9;t+=1/20){app.frame(t);h.draw(t,1/20);assert.equal(depth,0)}
}
assert(!app.validStory({...keepsake,mode:'catalog',play:null},keepsake.id),'An older catalog game has no place for it')
// A second object drawn for the memory joins the things the game scatters.
const extra={...base,illustration:{...base.illustration,icon:{source:'the fog',rows}}}
const things=plan=>app.storyGame({id:plan.id,fixed:true,body:memory,plan}).kit.bits.map(b=>b.item)
assert.deepEqual(things(extra),['icon']);assert.deepEqual(things(base),[]);assert.deepEqual(things(keepsake),[])
for(const to of ['find','catch','match','fish']){
 const plan=playAs(extra,to),h=app.storyGame({id:plan.id,fixed:true,body:memory,plan}).build(app.gameAPI({}))
 h.tap(300,200);for(let t=0;t<9;t+=1/20){app.frame(t);h.draw(t,1/20);assert.equal(depth,0)}
}
// The sender may set the place, the hour, the weather and the picture. Every
// choice the editor offers is a valid plan that still draws.
const {storySchema}=await import('./scene-design.mjs')
const limits=storySchema(true,true).properties,draws=plan=>{
 assert(app.validStory(plan,plan.id),JSON.stringify([plan.scene,plan.item,plan.illustration.light,plan.illustration.sky]))
 const h=app.storyGame({id:plan.id,fixed:true,body:memory,plan}).build(app.gameAPI({}))
 h.tap(300,200);for(let t=0;t<3;t+=1/10){app.frame(t);h.draw(t,1/10);assert.equal(depth,0)}
}
assert(limits.scene.enum.length>50&&limits.illustration.properties.sky.enum.includes('fog'))
for(const scene of limits.scene.enum)draws({...base,scene})
for(const light of limits.illustration.properties.light.enum)for(const sky of limits.illustration.properties.sky.enum)draws({...playAs(base,'ski'),illustration:{...base.illustration,light,sky}})
for(const item of new Set(limits.item.enum))if(item!=='memento')draws({...playAs(base,'match'),item})
// One event games have one way to be played.
for(const mode of ['journey','vigil','mishap','kitchen','recover','share','guard','sequence'])assert.deepEqual(playAs({...base,mode}),[])
assert.deepEqual(playAs({...base,mode:'catalog',challenge:{...base.challenge,twist:'reels'}}),[]);assert.equal(playAs(base,'chess'),null)

// The tale is the sender's words in order, and only at natural turns.
const tale=m=>app.taleOf(m)
assert.deepEqual(tale(memory),{lines:['We got lost hiking in the fog…',null,'…and you sang off-key…'],last:'…until we found the trail.'})
assert.deepEqual(tale('Our dog stole the last heart-shaped cookie.'),{lines:['Our dog stole the last heart-shaped cookie.',null,null],last:null})
assert.deepEqual(tale('You brought salt and pepper to the picnic.').lines.filter(Boolean).length,1,'A list is not a turn in the story')
assert.deepEqual(tale('我们在雾里迷了路，你一路跑调地唱歌，直到我们找到小路。'),{lines:['我们在雾里迷了路…',null,'你一路跑调地唱歌…'],last:'直到我们找到小路。'})
assert.equal(tale('Hi'),null);assert.equal(tale(''),null)
const long='On our first date I spilled tea on your dad’s slippers. I was so nervous my hands shook, and you laughed so hard you had to sit down. Then your dad laughed too, and I knew I wanted to stay. We still have the slippers. They live by the door.'
const told=tale(long),plain=s=>s.replace(/[…,.]/g,'').replace(/\s+/g,' ').trim()
assert.equal(told.lines.length,3);assert(told.last.endsWith('They live by the door.'))
let at=0;for(const line of [...told.lines,told.last]){const next=plain(long).indexOf(plain(line).split(' ').slice(0,4).join(' '),at);assert(next>=at,'Lines stay in order: '+line);at=next;assert(Array.from(line).length<=80)}
// Trips and quiet nights already speak in the sender's words.
const road={...base,id:8,mode:'journey',journey:{travel:'run',destination:'The corner',beats:['Out the door','Through puddles','Around the corner'],pursuer:null}}
assert.equal(app.storyGame({id:8,fixed:true,body:memory,plan:road}).tale??null,null)
// A pot shared at the table gets its own game. A thief at that table keeps theirs.
const pot={id:75,mode:'catalog',play:null,count:3,color:'red',actor:'none',scene:'diner',title:'Hotpot after finals',place:'Chengdu',name:'Hotpot',item:'noodles',intro:'Remember our first hotpot?',ending:'We ordered way too much',evidence:'hotpot',sequence:null,journey:null,kitchen:null,recovery:null,vigil:null,mishap:null}
const finals='Our first hotpot together after finals. We ordered way too much and stayed until the restaurant closed.'
const routed=(draft,m)=>{const r=playableDraft(draft,m,null).plan;return r.mode+' '+(r.play||'')}
assert.equal(routed(pot,finals),'catalog simmer');assert.equal(routed({...pot,id:17,play:'beat'},finals),'catalog simmer');assert.equal(routed({...pot,id:17,play:'merge'},finals),'catalog simmer')
assert.equal(routed({...pot,title:'Curry night',name:'Curry',evidence:'curry'},'We made curry together and nearly burnt the pot.'),'catalog simmer')
assert.equal(routed({...pot,id:74,title:'火锅',place:'成都',name:'火锅',intro:'还记得那顿火锅吗？',ending:'我们点了太多',evidence:'火锅'},'期末考完我们第一次一起吃火锅，点了太多，一直坐到店打烊。'),'catalog simmer')
assert.equal(routed({...pot,id:74,mode:'guard',actor:'hand',item:'steak',name:'Beef',evidence:'stealing the beef'},'We had hotpot in Chengdu and you kept stealing the beef from my side of the pot.'),'guard ')
assert.equal(routed({...pot,id:0,item:'ball',name:'Ball',evidence:'basketball'},'We played basketball until the lights went out.'),'aim ')
// Every older catalog activity gives way to the tested game with the same verb. None keeps its own.
const old=(id,item,name,m)=>routed({...pot,id,item,name,title:name,intro:'Remember?',ending:'We laughed',evidence:name.toLowerCase()},m)
assert.equal(old(4,'racket','Racket','We played tennis badly all summer with one racket between us.'),'catalog rally')
assert.equal(old(3,'ball','Ball','You scored the penalty with my ball and ran a lap of the garden.'),'aim ')
assert.equal(old(93,'star','Star','You showed me Orion from the roof with a star map.'),'catalog trace')
assert.equal(old(62,'camera','Camera','We took a hundred photos with your old camera.'),'catalog snap')
assert.equal(old(51,'guitar','Guitar','We played the old guitar together.'),'catalog rhythm')
assert.equal(old(33,'boat','Boat','We took a little boat down the canal and nearly hit a bridge.'),'catalog row')
assert.equal(old(100,'scarf','Scarf','We went ice skating and you held my scarf the whole time.'),'catalog dance')
assert.equal(old(186,'heart','Radio','We danced in the kitchen in our socks to the radio.'),'catalog dance')
assert.equal(old(70,'coffee','Coffee','You made me coffee every morning that winter.'),'catalog pour')
assert.equal(old(188,'heart','Bell','We knocked our secret code on the wall and rang the little bell.'),'catalog echo')
assert.equal(old(8,'shoes','Shoes','We ran the school race in borrowed shoes and came last together.'),'catalog dash')
assert.equal(old(199,'gift','Boxes','We carried the boxes up four floors on moving day.'),'catalog balance')
assert.equal(old(201,'hat','Caps','We threw our caps in the air at graduation.'),'catch ')
assert.equal(old(24,'shell','Shells','We went snorkeling and you dived for shells all afternoon.'),'catalog dive')
assert.equal(old(168,'chicken','Ducklings','The ducklings followed us all the way round the pond.'),'catalog herd')
assert.equal(old(86,'flower','Flowers','We planted flowers on the balcony and you watered them every morning.'),'catalog tend')
// The English verb pour is not French, and a friend called Elle is not either. French still is.
const tea='You made me bubble tea at home for my birthday and poured it so full it ran over the table.'
const cupOf=(more,m=tea)=>playableDraft({...pot,id:0,play:'pour',item:'boba',name:'Bubble tea',title:'Too full',scene:'kitchen',place:'Home',intro:'Can you pour it to the line?',ending:'It ran over the table',evidence:'bubble tea',...more},m,null)
assert.equal(cupOf({})?.plan.play,'pour')
assert.equal(cupOf({title:'The perfect pour',name:'Pour'})?.plan.play,'pour')
assert.equal(cupOf({intro:'Elle, can you pour it to the line?'},'Elle made me bubble tea and poured it so full it ran over the table.')?.plan.play,'pour')
assert.equal(cupOf({intro:'Avec nous pour toujours'}),undefined)
// A city the sender named is not another language, however often the design repeats it.
const kite={...pot,id:0,play:'glide',item:'kite',name:'Kite',color:'blue',scene:'city',evidence:'flew a kite'}
for(const town of ['Los Angeles','Las Vegas','El Paso','Des Moines'])
 assert.equal(playableDraft({...kite,title:town+' Kite',place:town,intro:'Remember '+town+'?',ending:'It got stuck on the pier'},'We flew a kite in '+town+' and it got stuck on the pier.',null)?.plan.play,'glide',town)
assert.equal(playableDraft({...kite,title:'El cometa',place:'En la playa',intro:'Remember los cometas?',ending:'It got stuck on the pier'},'We flew a kite on the beach and it got stuck on the pier.',null),undefined)
// A friend called Ai keeps her game. A design that brings up AI by itself does not.
assert.equal(playableDraft({...kite,title:'Ai and the Kite',place:'The beach',intro:'Remember the kite, Ai?',ending:'It got stuck on the pier'},'Ai and I flew a kite on the beach and it got stuck on the pier.',null)?.plan.play,'glide')
assert.equal(playableDraft({...kite,title:'AI Kite',place:'The beach',intro:'An AI remembers the kite',ending:'It got stuck on the pier'},'We flew a kite on the beach and it got stuck on the pier.',null),undefined)
assert.equal(old(176,'star','Stars','We lay on the roof counting shooting stars.'),'catalog trace')
// Lost is a maze. Losing a thing is not: it plays what its activity plays.
assert.equal(routed({...pot,id:26,title:'Lost in Venice',place:'Venice',name:'Map',item:'map',intro:'Remember Venice?',ending:'We found it',evidence:'got lost'},'We got lost in Venice looking for the hotel and found the best gelato instead.'),'catalog maze')
assert.equal(routed({...pot,id:26,title:'The keys',place:'Home',name:'Key',item:'key',intro:'Remember the keys?',ending:'You found them',evidence:'lost my keys'},'I lost my keys and you found them in the fridge.'),'catalog climb')
// No older activity is left for a new memory. Whatever the designer names,
// what is played is one of the tested games, or the quiet one.
{
 const tested=new Set(['catch','aim','find','repair','claw','guard','share','kitchen','recover','vigil','mishap','journey','sequence'])
 let seen=0
 for(let id=0;id<206;id++){
  const made=playableDraft({...pot,id,item:'cup',name:'Cup',title:'Cup',intro:'Remember?',ending:'We laughed',evidence:'cup'},'We shared one cup on the long way home.',null)
  if(!made)continue
  seen++
  const r=made.plan
  assert(r.mode==='catalog'?!!r.play:tested.has(r.mode),'Activity '+id+' still plays an older game: '+r.mode)
  assert(validStory(r,r.id),'Activity '+id+' is not a valid plan')
 }
 assert(seen>190,'Only '+seen+' activities were routed')
 // A quiet heart gets the quiet game, never an older one.
 const quiet=playableDraft({...pot,id:34,item:'candle',name:'Candle',title:'Candle',intro:'Remember?',ending:'We sat there',evidence:'candle'},'We sat by one candle and said nothing for an hour.',{heart:{feeling:'quiet'}})
 assert.equal(quiet.plan.mode,'vigil')
}
console.log('Thirty-one ways to play keep the words, props and drawn objects, and the tale stays in the sender’s own order.')

// A place and things painted for the memory: every way to play draws with
// them, with every kind of air, moving and still, and never loses its place
// in the drawing. Pictures for other words are left out.
{
 let pictures=0
 globalThis.Image=class{constructor(){this.complete=true;this.naturalWidth=48;this.naturalHeight=48}}
 ctx.drawImage=source=>{if(source instanceof Image)pictures++}
 const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/iZk9HQAAAABJRU5ErkJggg==',jpeg='data:image/jpeg;base64,/9j/AAAA'
 const airs=['steam','snow','rain','petals','leaves','sparkles','fireflies','bubbles','notes','hearts','dust','']
 const parts=[{role:'main',name:'lantern',art:png},{role:'bother',name:'gust of wind',art:png},...['map','flask','boots','scarf','compass'].map(name=>({role:'thing',name,art:png})),
  ...['hang','corner','cross','float','hang','corner','cross',undefined].map((motion,j)=>({role:'decor',name:'thing '+j,...(motion?{motion}:{}),art:png}))]
 let played=0
 for(const [j,[to]] of ways.entries()){
  const plan=playAs(base,to),cast={of:memory,air:airs[j%airs.length],parts}
  for(const still of [false,true]){
   app.motion(still);pictures=0
   const g=app.storyGame({id:plan.id,fixed:true,body:memory,plan,stage:jpeg,stageOf:memory,cast}),h=g.build(app.gameAPI({}))
   assert(h.state&&g.directed,to+' with painted things is a real game')
   if(to==='catch'||to==='slice')assert.match(g.tip,/gust of wind/,to+' names the thing to dodge that was painted for the memory')
   h.tap(300,200);for(let t=0;t<9;t+=1/20){app.frame(t);h.draw(t,1/20);assert.equal(depth,0,to)}
   assert(pictures>0,to+' draws what was painted')
  }
  played++
 }
 app.motion(false);pictures=0
 const other=app.storyGame({id:base.id,fixed:true,body:memory,plan:base,stage:jpeg,stageOf:'Other words',cast:{of:'Other words',air:'snow',parts}}),run=other.build(app.gameAPI({}))
 run.tap(300,200);for(let t=0;t<3;t+=1/20){app.frame(t);run.draw(t,1/20)}
 assert.equal(pictures,0,'Pictures painted for other words are not drawn')
 delete globalThis.Image
 console.log(played+' ways to play draw the place and the things painted for a memory.')
}
