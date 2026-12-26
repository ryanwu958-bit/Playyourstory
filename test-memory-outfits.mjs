import {memoryOutfits as clothes} from './memory-outfits.mjs'
import {validStory} from './scene-design.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

for(const memory of [
 'You did not wear your red scarf.', 'I forgot my blue jacket.',
 'I wished you wore your purple sweater.', 'If we wore red jerseys, we could get in.',
 'The dog wore a red scarf and chased me around a tree.',
 'I put on music beside my yellow coat.', '我把红色围巾放回家里。',
 '我没有穿红色球衣，你也忘了穿蓝色外套。','我以为你穿着红色毛衣。',
 'My brother wore a blue cap.', 'We took our dog to the vet. He wore a white coat.',
 'We wore yellow ribbons in our hair.', 'She told me you left the glasses behind.'
])assert.equal(clothes(memory),null,memory)
assert.deepEqual(clothes('I wore a blue jersey and you wore a yellow one.'),[{}, {suit:4,shirt:1}])
assert.deepEqual(clothes('You wore my red scarf. I had on an old black jacket.'),[{scarf:2},{suit:5,shirt:0}])
assert.deepEqual(clothes('You wore your red jersey. I put on my sunglasses.'),[{suit:0,shirt:1},{specs:4}])
assert.deepEqual(clothes('你穿着白色球衣。我戴着红色的围巾。'),[{suit:6,shirt:1},{scarf:2}])
assert.deepEqual(clothes('We both wore matching purple jerseys.'),[{suit:2,shirt:1},{suit:2,shirt:1}])
assert.deepEqual(clothes('You wore your yellow jersey. Later you wore the red jersey.'),[{shirt:1},{}])
assert.deepEqual(clothes('We both wore baseball caps.'),[{hat:5},{hat:5}])
const src=readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const noop=()=>{},gradient=()=>({addColorStop:noop}),out=[]
const mock=new Proxy({canvas:{width:600,height:360},measureText:v=>({width:8*String(v).length}),createLinearGradient:gradient,createRadialGradient:gradient},{get:(a,b)=>b in a?a[b]:noop})
const doc={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(){
 const canvas={},ctx=Object.create(mock);ctx.canvas=canvas;canvas.getContext=()=>ctx
 ctx.createImageData=ctx.getImageData=undefined
 return canvas
}}
const hook='if(payload){\n d=payload;'
const insert='c=ctx;d.to="Mia";d.from="Leo";d.crew=[2,1,1,3,0,5,3,2,3,0,0,0,0];route={n:0};return {storyGame,gameAPI,current:()=>sceneClothing,dressMemory,raw:()=>JSON.stringify(d),validStory};'
const code=src.replace(hook,()=>insert+hook).replace('const r=rig(pose,t,dock,ride,grip,s)','observe(alt,st);const r=rig(pose,t,dock,ride,grip,s)')
const app=Function('document','requestAnimationFrame','ctx','observe',code+'\nreturn lantern(null,{})')(doc,noop,mock,(role,st)=>out.push([role,st]))
const plan={edition:2,id:85,mode:'share',count:3,color:'red',actor:'none',scene:'park',title:'The birthday cake',place:'Home',name:'cake',item:'cake',intro:'Remember?',ending:'We ate it together.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},challenge:{pace:'steady',rounds:3,twist:'portion',setup:'Ready?',payoff:'Done.'},sharing:{kind:'equal',who:'both'}}
const body='You wore a yellow jersey. I wore a blue sweater. We split our cake evenly.'
const stop={id:plan.id,body,plan,fixed:true},other={...stop,plan:{...plan,outfit:'usual'}}
const raw=app.raw()
for(const v of [validStory,app.validStory]){
 assert(v(plan,plan.id));assert(v(other.plan,plan.id))
 assert(!v({...plan,outfit:'invented'},plan.id))
}
const fresh=app.storyGame(stop),usual=app.storyGame(other)
assert(fresh.rememberedOutfit&&usual.rememberedOutfit)
function check(draw,colors){
 out.length=0;draw()
 assert.equal(app.current(),null)
 for(const alt of [false,true]){
  const group=out.filter(row=>!!row[0]===alt).map(row=>row[1])
  assert(group.length)
  for(const v of group){
   assert.equal(v.suit,colors[+alt])
   assert.equal(v.tone,alt?3:0)
   assert.equal(v.specs,alt?0:3)
   assert.equal(v.cut,alt?3:1)
  }
 }
 assert.equal(app.raw(),raw)
}
const game=fresh.build(app.gameAPI())
check(()=>fresh.cameo(.3),[3,4])
check(()=>usual.cameo(.45),[0,5])
check(()=>fresh.preview()(5,.05,true),[3,4])
check(()=>game.draw(.05,.05),[3,4])
check(()=>usual.cameo(2,true),[0,5])
const old=structuredClone(stop);delete old.plan.edition
check(()=>app.storyGame(old).cameo(1),[0,5])
const broken=app.dressMemory({cameo(){assert(app.current());throw Error('lost context')}},stop)
assert.throws(()=>broken.cameo(),/lost context/)
assert.equal(app.current(),null)
console.log('Outfits passed. Positive evidence, role, manual choice, old gifts, scoped drawing, no identity changes and error recovery.')
