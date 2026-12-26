// Run after node build-stories.mjs. Exercise the real dispatch, header,
// scenery and rendering branches using only synthetic private fixtures.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
let src=readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const seen={captions:[],boxes:[],crowd:0}
const noop=()=>{},grad=()=>({stops:[],addColorStop(i,v){this.stops.push(v)}})
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:grad,createRadialGradient:grad,measureText:s=>({width:String(s).length*10})},
 {get:(o,k)=>k in o?o[k]:noop})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(){
 const canvas={},ink=Object.create(ctx)
 ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined;canvas.getContext=()=>ink
 return canvas
}}
function replace(a,b){assert.equal(src.split(a).length,2,a);src=src.replace(a,()=>b)}
for(const [a,b] of [
 ["function fitInk(caption,x,y,width,size,color='#3b1e3b',ctx=c){","seen.captions.push([String(caption),x,y,width]);"],
 ['function rect(x,y,w,h,col,r=0){','seen.boxes.push([x,y,w,h,col]);'],
 ['function folk(x,y,s,seed,t,joy=0){','seen.crowd++;']
])replace(a,a+b)
const entry='if(payload){\n d=payload;'
replace(entry,"c=ctx;d.to='Mia';d.from='Leo';route={n:0};return {game:storyGame,validStory,gameAPI,sceneExtras,clock(t){now=t},motion(on){instant=on}};"+entry)
const app=new Function('ctx','document','requestAnimationFrame','seen','Image',src+'\nreturn lantern(null,{})')(ctx,dom,noop,seen,class{})
const extras=memory=>app.sceneExtras({memory})
for(const words of ['The room was empty.', 'No audience watched.', 'The crowd had left.', '只有我们两个人。'])assert(!extras(words).crowd,words)
assert(extras('The crowd cheered.').crowd)
assert(extras('观众在场边欢呼。').crowd)
assert(extras('We watched the butterflies under string lights.').butterflies)
assert(extras('We sat under string lights.').bulbs)
assert(!extras('There was no bunting.').flags)
function play(mode,{legacy=false,body='We were alone in the reading room.',motion=true}={}){
 const plan={id:17,mode:'catalog',play:mode,count:3,color:'blue',actor:'none',scene:'readingroom',title:'That day',place:'Library',name:'Book',item:'book',
 intro:'Remember this?',ending:'Together.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},
 challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Together.'}}
 if(!legacy){plan.edition=2;plan.chosenPlay=mode}
 assert(app.validStory(plan,plan.id))
 app.motion(!motion)
 const g=app.game({id:17,fixed:true,body,plan}),h=g.build(app.gameAPI())
 h.tap(300,200)
 let time=0
 const until=age=>{
  while(h.state.age<age&&time<11){
   app.clock(time)
   seen.captions.length=seen.boxes.length=seen.crowd=0
   h.draw(time,.05);time+=.05
  }
  assert(h.state.live&&h.state.age>=age,mode)
 }
 until(.7)
 return {h,until}
}
const at=label=>{const row=seen.captions.find(v=>v[0]===label);assert(row,label);return row}
for(const motion of [true,false]){
 for(const [mode,message] of [['match','Six cards'],['dance','Find the beat'],['ski','Fresh run'],['row','Find a rhythm']]){
  const {h,until}=play(mode,{motion})
  const [,x,y,w]=at(message)
  assert(y>9&&y<37&&x-w/2>150&&x+w/2<450)
  assert.equal(seen.crowd,0,mode)
  if(mode==='ski'||mode==='row')assert(seen.boxes.some(([x,y,w,h,col])=>w>=300&&h>=300&&Array.isArray(col?.stops)&&col.stops.some(s=>/^#[a-f\d]{8}$/i.test(s)&&!s.endsWith('ff'))))
  until(1.2)
  h.state.note(598,105,'Edge feedback');h.draw(1.2,0)
  assert(at('Edge feedback')[2]<45)
 }
}
play('match',{body:'A crowd gathered by the stage.'});assert(seen.crowd>0)
play('match',{legacy:true});assert(seen.crowd>0);assert.equal(at('Six cards')[2],135)
const {h,until}=play('beat')
until(1.2);h.state.note(598,105,'A long message near the edge');h.draw(1.2,0)
const [,x,,width]=at('A long message near the edge')
assert(x-width/2>0&&x+width/2<600)
console.log('Live notices, stage visibility, spectator evidence, edge labels, reduced motion and legacy rendering passed.')
