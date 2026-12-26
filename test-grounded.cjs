// Run node build-stories.mjs first. Exercise the actual bundled player.
// Tests use fictional text, local draw functions and no images or model calls.
const assert=require('node:assert/strict')
const test=require('node:test')
const src=require('node:fs').readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const labels=[],reads=[],writes=[],observed=[]
const noop=()=>{},gradient=()=>({addColorStop:noop})
let depth=0,paint=0
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:10*String(t).length}),fillText:t=>labels.push(String(t)),
 save(){depth++},restore(){assert(--depth>=0)}
},{get(o,k){return k in o?o[k]:(...args)=>{for(const n of args)if(typeof n==='number')assert(Number.isFinite(n),String(k))}}})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(){
 const canvas={width:0,height:0},ink=Object.create(ctx)
 ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined
 canvas.getContext=()=>ink
 return canvas
}}
const store={getItem(k){reads.push(k);return null},setItem(k){writes.push(k)}}
const inject='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,validStory,gameAPI,groundPlayArt,playPics,haulOf,trailOf,frame(t){now=t},motion(v){instant=v}};'
const player=src
 .replace('const y=rowY(o.row),on=',"observed.push({belt:o.j<0?'decoy':list[o.j].item});const y=rowY(o.row),on=")
 .replace('slot.ok=true;toss.push({o,',"observed.push({picked:list[o.j].item,first:need.find(q=>!q.ok).j===o.j});slot.ok=true;toss.push({o,")
 .replace('const d=kinds[j].draw\n',"observed.push({plate:kinds[j].item});const d=kinds[j].draw\n")
 .replace(' world.paint(t,dt,',' if(paintNow())world.paint(t,dt,')
 .replace('if(payload){\n d=payload;',()=>inject+'if(payload){\n d=payload;')
const app=Function('ctx','document','requestAnimationFrame','localStorage','paintNow','observed',player+'\nreturn lantern(null,{})')(ctx,dom,noop,store,()=>paint++%63===0,observed)
const art=(source,item,fn=()=>source)=>({source,item,draw:fn})
function kit(memory,bits,mode='rhythm',edition=2){
 const p={mode:'catalog',play:mode,edition,name:'Camera',item:'camera'}
 const k={p,memory,bits,name:p.name,item:p.item,prop:()=>p.name}
 const props=bits.filter(b=>/^cast/.test(b.item)).map(b=>({draw:b.draw,name:b.source}))
 if(props.length)k.cast={props,things:props.length,decor:[]}
 app.groundPlayArt(k)
 return k
}
const names=k=>app.playPics(k).map(d=>d())
test('Painted and library art refer to one physical object, without leaking between gifts',()=>{
 const pic=()=> 'painted berry'
 const bits=[art('Our red strawberry','cast0',pic),art('strawberry','strawberry'),art('the camera','cast1'),art('shell','shell'),art('blue shell','cast2'),art('puppy','dog')]
 const text='Our red strawberry was beside a blue shell. The puppy napped beside the camera.'
 const modern=kit(text,bits)
 assert.deepEqual(names(modern),['painted berry','shell'])
 assert.equal(modern.cast.props.length,1)
 assert.deepEqual(modern.cast.props.map(q=>q.draw()),['painted berry'])
 assert.deepEqual(names(kit(text,bits,'rhythm',1)),['painted berry','the camera','blue shell'])
 assert.equal(pic.trophy,undefined)
 assert.equal(bits[0].draw,pic)
})
test('Absent, rejected or imagined objects stay out of play, with or without painted art',()=>{
 const row=kit('We made cookies with honey. We left out the strawberries. No blueberries. We only imagined a flower.',[
  art('honey','honey'),art('strawberries','cast0'),art('blueberries','berry'),art('flower','flower'),art('medal','medal')
 ])
 assert.deepEqual(names(row),['honey'])
 assert.equal(row.cast.props.length,0)
 assert.deepEqual(names(kit('我们用茶和牛奶做奶茶，没加蜂蜜。',[art('牛奶','milk'),art('蜂蜜','honey')])),['牛奶'])
 assert.deepEqual(names(kit('No shells. Later we found a shell after all.',[art('shell','shell')])),['shell'])
 assert.deepEqual(names(kit('A cherry. We forgot the pear.',[art('cherry','cherry'),art('pear','pear')])),['cherry'])
 assert.deepEqual(names(kit('A flower. A sticker.',[art('flower','flower'),art('sticker','sticker')],'echo')),[])
})
test('One copy per collectible across both piles and during flight. A trail still delivers every catch.',()=>{
 const log=[]
 const make=s=>art(s,s,()=>log.push(s))
 const k=kit('A shell, a flower, a cookie, a sticker and a phone.', ['shell','flower','cookie','sticker','phone'].map(make))
 const set=[k.prop,...app.playPics(k)]
 const haul=app.haulOf(set,[[50,215],[450,215]])
 const tail=app.trailOf(set,{most:9})
 const queue=[0,1,2,2,3,1,4,4,0]
 for(const n of queue){haul.take(n,150,140);tail.add(n);tail.follow(100,125,.13)}
 assert.equal(haul.count(),3)
 for(const elapsed of [.25,.4]){
  log.length=0;haul.step(elapsed);haul.paint(1);assert.deepEqual(log.sort(),['cookie','flower','shell'])
 }
 log.length=0;tail.paint(1)
 assert.equal(new Set(log).size,3);assert.equal(log.length,3)
 assert.equal(tail.count(),9)
 for(const n of queue)assert.equal(tail.drop(),n)
 assert.equal(tail.count(),0)
 const legacy=kit('A shell.',[make('shell')],'rhythm',1)
 const old=app.haulOf(app.playPics(legacy),[[40,150],[420,120]])
 for(let j=0;j<9;j++)old.take(0,100,140)
 assert.equal(old.count(),9)
})
function run(memory,plan,{bot=true,still=false}={}){
 app.motion(still);reads.length=0;writes.length=0;labels.length=0
 assert(app.validStory(plan,plan.id))
 const g=app.storyGame({id:plan.id,fixed:true,body:memory,plan})
 let wins=0,result=null,fx=0
 const h=g.build(app.gameAPI({win(){wins++},result:r=>{result=r},fx:()=>fx++}))
 h.tap(300,200)
 for(let i=0;i<2600&&!wins;i++){app.frame(i/25);if(bot)h.bot(.04);h.draw(i/25,.04);assert.equal(depth,0)}
 assert.equal(wins,1,'callback advances the route exactly once')
 for(let i=0;i<20;i++)h.draw(105+i/25,.04)
 assert(h.finished());assert.equal(wins,1)
 return {result,fx,state:h.state,words:labels.join(' ')}
}
test('Quiet vigils advance with no rating, score, object explosions, leaderboard or failing state',async()=>{
 const {quietPlan}=await import('./scene-design.mjs')
 for(const memory of ['I cried after the last show. You sat with me in silence until dawn.','外婆走后，我抱着她的旧围巾。你没有说话，一直陪我坐到天亮。']){
  const plan=quietPlan(memory)
  assert.equal(plan.edition,2)
  for(const bot of [true,false]){
   const {result,fx,state,words}=run(memory,plan,{bot,still:!bot})
   assert.equal(result,null);assert.equal(state.score,0);assert.equal(fx,0)
   if(bot)assert(state.hits>5,'the two lights can still draw nearer')
   assert.equal(reads.filter(x=>x.startsWith('pys.best.')).length,0)
   assert.equal(writes.length,0)
   assert.doesNotMatch(words,/New best|Best combo|lights gathered|收集到的光|新纪录|Still here|一直都在/)
  }
  const old={...plan};delete old.edition
  const legacy=run(memory,old)
  assert(legacy.result.score>0&&legacy.result.stars>=1)
  assert(writes.some(k=>k.startsWith('pys.best.')))
 }
})
test('A later active stop still awards stars even without generated art',()=>{
 const memory='You photographed my camera at the park.'
 const p={edition:2,id:77,mode:'catalog',play:'snap',count:3,color:'red',actor:'none',scene:'park',title:'That day',place:'Park',name:'Camera',item:'camera',intro:'Remember this?',ending:'You photographed my camera.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
 const {result}=run(memory,p)
 assert(result.score>0&&result.stars>=1)
 assert(writes.some(k=>k.startsWith('pys.best.')))
})
const day={edition:2,id:17,mode:'catalog',count:1,color:'yellow',actor:'none',scene:'garden',title:'That day',place:'Garden',name:'corn',item:'corn',intro:'Remember this?',ending:'We laughed.',
 illustration:{light:'natural',sky:'clear',pose:'auto',details:[],icon:null},
 challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
test('The recipe controls the conveyor and the next pick in both directions',()=>{
 const memory='We baked strawberry cookies from flour and eggs.'
 const ingredients=['flour','egg','strawberry'].map((item,i)=>({item,name:item,color:['white','yellow','red'][i]}))
 const p={...day,id:74,mode:'kitchen',item:'cookie',name:'cookies',kitchen:{method:'bake',finish:'We ate them.',ingredients}}
 observed.length=0
 run(memory,p)
 const belt=observed.filter(o=>o.belt).map(o=>o.belt)
 const picked=observed.filter(o=>o.picked)
 assert.deepEqual(new Set(belt),new Set(ingredients.map(q=>q.item)))
 assert(picked.length>=8&&picked.every(o=>o.first))
 observed.length=0
 const old={...p};delete old.edition
 run(memory,old)
 assert(observed.some(o=>o.belt==='decoy'))
})
test('The hotpot and grill vary portion sizes instead of inventing dishes',()=>{
 for(const [food,text,other] of [['corn','I burnt the corn on the grill. The chicken was perfect.','chicken'],['shrimp','We ate shrimp at the hotpot restaurant.']]){
  const details=other?[{source:other,item:other,color:'brown',motion:'perch'}]:[]
  observed.length=0
  run(text,{...day,item:food,name:food,play:'simmer',illustration:{...day.illustration,details}})
  const plates=observed.filter(o=>o.plate).map(o=>o.plate)
  assert.deepEqual(new Set(plates),new Set([food,other].filter(Boolean)))
 }
})
test('Bikes stay on the road. A scarf and a lighthouse can be part of the ride',()=>{
 const text='The last train wasn’t running so we rode our bikes to the lighthouse, with my scarf tied to the handlebars.'
 const plan={...day,id:8,mode:'journey',item:'bike',name:'bikes',scene:'coast',journey:{travel:'bike',destination:'lighthouse',beats:['rode our bikes','scarf tied to the handlebars','to the lighthouse']}}
 const g=app.storyGame({id:8,fixed:true,body:text,plan})
 assert.equal(g.specialist,'cycling');assert.match(g.tip,/pedal/);assert.doesNotMatch(g.goal,/gas|pick up/)
 const h=g.build(app.gameAPI({}))
 assert.equal(h.world.status().scarf,true);assert.equal(h.world.status().lighthouse,true)
 h.tap(300,200)
 for(let j=0;j<85;j++)h.draw(j/25,.04)
 h.key('ArrowRight');assert(h.world.status().pedaling)
 h.key('ArrowLeft');assert(!h.world.status().pedaling)
 const old={...plan};delete old.edition
 assert.notEqual(app.storyGame({id:8,fixed:true,body:text,plan:old}).specialist,'cycling')
 for(const still of [true,false])assert(run(text,plan,{still}).result.stars>0)
})
test('An exchange of two knocks, pause, three knocks runs without a score',()=>{
 const text='隔着宿舍的墙，你敲两下，停一下，再敲三下，我照着敲了一遍。这就是我们的晚安。'
 const plan={...day,id:190,play:'echo',scene:'bedroom',name:'宿舍的墙',intro:'还记得吗？'}
 const g=app.storyGame({id:190,fixed:true,body:text,plan})
 assert.equal(g.specialist,'knockBack')
 for(const still of [true,false])assert.equal(run(text,plan,{still}).result,null)
})
test('Jump on the pier, then a group portrait of three red balloons. Both take one exposure.',()=>{
 const memory='On the pier that evening you aimed the old red camera at me. I jumped right as the shutter clicked.'
 const photo={...day,id:77,play:'snap',name:'old red camera',item:'camera',color:'red',scene:'pier'}
 const group={...photo,item:'balloon',name:'red balloons',count:3,scene:'park'}
 for(const [body,plan,name] of [[memory,photo,/Leo/],['I photographed three red balloons at the park.',group,/3 red balloons/]]){
  const g=app.storyGame({id:77,fixed:true,body,plan})
  assert.equal(g.specialist,'framingGame');assert.match(g.tip,name)
  for(const still of [false,true]){
   const {result,state}=run(body,plan,{still})
   assert.equal(result.stars,3);assert.equal(state.hits,1)
  }
  const old={...plan};delete old.edition
  assert.notEqual(app.storyGame({id:77,fixed:true,body,plan:old}).specialist,'framingGame')
 }
})
