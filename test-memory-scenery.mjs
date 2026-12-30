// Run with node --test test-memory-scenery.mjs. Exercise the same serialized
// helpers that ship with an offline gift. No browser, API key or network.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {memoryBackdropFor,paintMemoryLandscape,drawMemoryScenery,visibleMemoryStage} from './memory-scenery.mjs'
import {confirmedMention,storySchema} from './scene-design.mjs'
import {memoryPlace} from './memory-place.mjs'

const normal={x:0,y:0,w:600,h:360}
const places={interior:'readingroom',street:'market',garden:'garden',coast:'beach',court:'court',
 kitchen:'kitchen',transit:'station',mountain:'mountain',nightSky:'sky',studio:'studio'}
test('a manual location edit chooses a compatible background',()=>{
 const schema=storySchema(true,true,true).properties
 const backdrops=schema.score.properties.backdrop.enum
 for(const scene of schema.scene.enum)assert.ok(backdrops.includes(memoryBackdropFor(scene)),scene)
 for(const [kind,scene] of Object.entries(places))assert.equal(memoryBackdropFor(scene),kind)
 assert.equal(memoryBackdropFor('stadium'),'court')
 assert.equal(memoryBackdropFor('trainhall'),'transit')
})
function make(backdrop,memory='You found my red scarf.',sky='clear',light='natural'){
 return {memory,arrangement:53,p:{place:'Here',scene:places[backdrop],illustration:{sky,light},
  score:{backdrop,tone:'playful',objects:[{item:'scarf',source:'red scarf',name:'scarf'}]}}}
}
function harness({view=normal,still=false,sample='detailed'}={}){
 const canvases=[],effects=[]
 function canvas(w,h){
  const sheet={width:w,height:h}
  const calls=[],stack=[],colors=new Set()
  const record=(tag,...args)=>{
   if(args.some(n=>typeof n==='number'&&!Number.isFinite(n)))throw Error('Invalid '+tag+' coordinate')
   calls.push([tag,...args])
  }
  const gradient=(...args)=>{record('gradient',...args);return {addColorStop:(n,col)=>record('stop',n,col)}}
  const ctx={canvas:sheet,globalAlpha:1,calls,stack,colors,
   createLinearGradient:gradient,createRadialGradient:gradient,
   drawImage(im,...args){record('image',im.width,...args)},
   getImageData(){
    const data=new Uint8ClampedArray(160*4)
    for(let j=0;j<data.length;j+=4){
     data[j]=sample==='detailed'?(j*11)%256:sample==='wash'?j/3:22
     data[j+3]=sample==='clear'?0:255
    }
    return {data}
   },
   save(){stack.push([this.globalAlpha,this.imageSmoothingEnabled])},
   restore(){assert.ok(stack.length);[this.globalAlpha,this.imageSmoothingEnabled]=stack.pop()},
   fillRect(...args){
    const col=typeof this.fillStyle==='string'?this.fillStyle:'gradient'
    colors.add(col);record('fill',...args,col,this.globalAlpha)
   }}
  for(const op of ['translate','rect','clip','beginPath'])ctx[op]=(...args)=>record(op,...args)
  sheet.getContext=()=>ctx
  canvases.push(ctx);return sheet
 }
 const c=canvas(600,360).getContext()
 const draw=Function('c','view','instant','glow','airFx','paintStage',
  [confirmedMention,visibleMemoryStage,paintMemoryLandscape,drawMemoryScenery].join('\n')+'\nreturn drawMemoryScenery')(
   c,view,still,(...a)=>effects.push(['glow',...a,c.globalAlpha]),(...a)=>effects.push(['air',...a]),
   (im,t)=>{if(!im.complete||!im.naturalWidth)return false;effects.push(['painting',t]);return true})
 const paint=(kit,t=0,progress=.5)=>{
  draw({...kit,newCanvas:canvas},t,progress,{to:'right'})
  assert.equal(c.stack.length,0)
  assert.equal(c.globalAlpha,1)
  return draw.frames.get(kit.p.score)
 }
 return {paint,canvases,effects,c}
}
test('all generated settings cover every camera edge and cache their static pixels',()=>{
 const cases=storySchema(true,true,true).properties.score.properties.backdrop.enum
 assert.deepEqual([...cases].sort(),Object.keys(places).sort())
 const marks=new Set()
 for(const kind of cases){
  const kit=make(kind),before=structuredClone(kit)
  const {paint,canvases,c}=harness()
  const env=paint(kit)
  const layer=canvases[1],count=layer.calls.length
  assert.ok(layer.colors.size>10,kind)
  assert.ok(count>550,kind)
  assert.deepEqual(layer.calls.find(call=>call[0]==='fill').slice(1,5),[0,0,600,360])
  marks.add(count+' '+[...layer.colors].join(' '))
  assert.equal(paint(kit,8),env)
  assert.equal(layer.calls.length,count)
  assert.equal(canvases.length,2)
  assert.equal(c.calls.filter(a=>a[0]==='image').length,2)
  assert.deepEqual(kit,before)
 }
 assert.equal(marks.size,cases.length)
 for(const view of [{x:-157,y:-27,w:944,h:408},{x:61,y:-286,w:478,h:1218}]){
  const {paint,c,canvases}=harness({view})
  const env=paint(make('garden'))
  const picture=canvases[1].canvas
  assert.ok(env.L<=view.x&&env.U<=view.y)
  assert.ok(env.L+picture.width>=view.x+view.w&&env.U+picture.height>=view.y+view.h)
  assert.ok(c.calls.some(([op,w,x,y])=>op==='image'&&x===env.L&&y===env.U))
 }
})
test('a decoded, detailed commissioned stage wins. Loading, blank and transparent stages keep the generated landscape',()=>{
 const kit=make('kitchen')
 kit.stage={complete:false,naturalWidth:0,width:900}
 const {paint,effects}=harness()
 assert.ok(paint(kit).layer)
 kit.stage.complete=true;kit.stage.naturalWidth=900
 paint(kit,2)
 assert.ok(effects.some(q=>q[0]==='painting'&&q[1]===2))
 assert.equal(visibleMemoryStage(new Uint8Array(20)),false)
 for(const sample of ['flat','clear','wash']){
  const h=harness({sample})
  const env=h.paint(kit)
  assert.ok(env.layer&&env.blank)
  assert.ok(!h.effects.some(q=>q[0]==='painting'))
 }
})
test('a setting reacts to words with affirmative evidence and keeps the moving weather outside',()=>{
 function environment(...args){return harness().paint(make(...args))}
 assert.ok(environment('garden','At our backyard barbecue.').features.yard)
 assert.ok(environment('court','I lost my squash match.').features.squash)
 assert.ok(!environment('court','We never played squash.').features.squash)
 assert.ok(environment('transit','On the last train at night.').features.riding)
 assert.ok(environment('transit','在地铁上我们聊了很久。').features.riding)
 assert.ok(!environment('transit','We met in the train station.').features.riding)
 assert.ok(environment('street','You tied the fairy lights.').features.bulbs)
 assert.ok(!environment('street','There were no fairy lights.').features.bulbs)
 const {paint,c}=harness()
 paint(make('kitchen','We heard the rain.','rain'))
 assert.ok(c.calls.some(q=>q[0]==='clip'))
 const coast=make('coast','海边，直到雨停了。','rain')
 assert.ok(paint(coast).features.rainStops)
 c.calls.length=0
 paint(coast,10,1)
 assert.ok(c.calls.some(q=>q[0]==='fill'&&q.at(-1)===0))
})
test('no picture from a negated phrase, a duplicate game piece or a second decorative copy',()=>{
 const kit=make('street','You carried the red scarf. No balloon. Beside us a tiny kite rose.')
 const pictures=[]
 kit.cast={air:'dust',decor:['the red scarf','balloon','unrelated','kite','tiny kite'].map(name=>({
  name,motion:'float',draw(x,y){assert.ok(x<86||x>514);pictures.push(name)}
 }))}
 const {paint,effects}=harness()
 paint(kit)
 assert.deepEqual(pictures,['kite'])
 assert.ok(effects.some(q=>q[0]==='air'&&q[1]==='dust'))
})
test('motion reduction keeps landscape, weather and highlights fixed at a given beat',()=>{
 for(const scene of ['coast','arcade','homefire','cafe']){
  const kit=make(memoryBackdropFor(scene),'We laughed in the rain.','rain')
  kit.p.scene=scene
  function frame(still,t){
   const {paint,c,effects}=harness({still});paint(kit,t)
   return [c.calls,effects]
  }
  assert.deepEqual(frame(true,0),frame(true,6),scene)
  assert.notDeepEqual(frame(false,0),frame(false,6),scene)
 }
})
test('indoor light comes from the fixtures and weather stays outside rooms without windows',()=>{
 for(const scene of ['teashop','kitchen','cafe','diner','home','library']){
  const kit=make(memoryBackdropFor(scene),'You found my red scarf.','rain','night')
  kit.p.scene=scene
  const {paint,c,effects}=harness()
  const {fixtures}=paint(kit)
  assert.ok(fixtures.length>0,scene)
  assert.deepEqual(effects.filter(e=>e[4]==='#ffcb72').map(e=>e.slice(1,3)),fixtures,scene)
  assert.ok(c.calls.some(([op])=>op==='clip'))
  const held=structuredClone(kit)
  held.p.score.objects.push({item:'lamp',source:'the lamp'})
  assert.deepEqual(paint(held).fixtures,[],scene)
 }
 for(const scene of ['arcade','studio','cinema','artroom']){
  const kit=make(memoryBackdropFor(scene),'We sang a duet.','rain')
  kit.p.scene=scene
  const {paint,c}=harness()
  paint(kit)
  assert.equal(c.calls.some(([op])=>op==='clip'),scene==='artroom',scene)
 }
})
test('empty, blown out and corrupt paintings do not pass as dark textured scenes',()=>{
 function sample(channel){
  const out=new Uint8ClampedArray(640)
  for(let i=0;i<160;i++){
   const v=channel(i%16,Math.floor(i/16))
   out.set([v,v,v,255],4*i)
  }
  return visibleMemoryStage(out)
 }
 assert.equal(sample((x,y)=>(x+y)%2?255:0),false)
 assert.equal(sample((x,y)=>(x+y)%2?9:0),false)
 assert.equal(sample((x,y)=>(x+y)%2?239:255),false)
 assert.equal(sample((x,y)=>x<y+3?188:96),true)
 assert.equal(sample(x=>x<8?33:193),false)
 assert.equal(sample((x,y)=>x<8?40+y*5:155+y*5),false)
 // Bright window lights on a dark wall should survive, including a
 // nearly black foreground with no floor texture.
 assert.equal(sample((x,y)=>x%3===1&&y<6&&y%2===0?160:12),true)
})
test('painted locations accept lighting edits and avoid invented indoor windows',()=>{
 function render(sky,light,backdrop='street'){
  const kit=make(backdrop,'You gave me the scarf.',sky,light)
  kit.stage={complete:true,naturalWidth:900,width:900}
  const {paint,c,effects}=harness()
  assert.equal(paint(kit).blank,false)
  assert.ok(effects.some(q=>q[0]==='painting'))
  return c.calls
 }
 const color=ops=>ops.filter(([op])=>op==='stop').map(row=>row[2]).join()
 const lights=['natural','night','noon','dusk','dawn'].map(light=>color(render('clear',light)))
 assert.equal(lights[0],'')
 assert.equal(new Set(lights).size,5)
 assert.notEqual(color(render('fog','natural')),lights[0])
 assert.ok(!render('rain','night','kitchen').some(([op])=>op==='clip'))
})
test('the location choice changes architecture with unchanged words, seed and weather',()=>{
 const groups=[
  'station platform busstop trainhall','lake beach river brook pier harbor seaside coast',
  'city market paris bridge rooftop skyline singapore fair rainstreet',
  'bedroom homefire home ballroom','kitchen bakery bakerycafe',
  'school library readingroom','teashop diner cafe','court stadium',
  'garden park parkway forest campsite farm','studio workshop artroom arcade','sky observatory'
 ]
 for(const group of groups){
  const seen=new Set()
  for(const scene of group.split(' ')){
   const kit=make(memoryBackdropFor(scene))
   kit.p.scene=scene
   const {paint,canvases}=harness()
   paint(kit)
   const key=JSON.stringify(canvases[1].calls)
   assert.ok(!seen.has(key),scene+' duplicates a location in '+group)
   seen.add(key)
  }
 }
})
test('weather and time follow the event with indoor and in-transit clues',()=>{
 function scenario(memory){
  const {backdrop,scene,light,sky}=memoryPlace(memory,confirmedMention)
  const kit=make(backdrop,memory,sky,light)
  kit.p.scene=scene
  return harness().paint(kit)
 }
 const noon=scenario('At noon we looked at the observatory.')
 assert.equal(noon.scene,'observatory');assert.equal(noon.night,false);assert.equal(noon.noon,true)
 assert.equal(scenario('我们在站台等了一整夜。').night,true)
 assert.equal(scenario('You shared a scarf after the rain stopped.').weather,'clear')
 assert.equal(scenario('We wore matching rain jackets.').weather,'clear')
 assert.ok(scenario('We held hands in the rain until it stopped raining.').features.rainStops)
 assert.ok(scenario('We played at the indoor tennis court while it rained.').features.gym)
 for(const words of ['We boarded the last train.','We sang on the school bus.','我上了火车，给你打电话。']){
  const {inside,features}=scenario(words)
  assert.ok(inside&&features.riding,words)
 }
 const hall=scenario('We waited in the station waiting room.')
 assert.ok(hall.inside&&!hall.features.riding)
 assert.equal(scenario('We sang at the bus stop.').inside,false)
})
