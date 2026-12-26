// Run after the normal build. Check what the bundled canvas actually prints
// on cards, including a full-length instruction and the end of a memory.
const assert=require('node:assert/strict')
const source=require('node:fs').readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const noop=()=>{},gradient=()=>({addColorStop:noop})
const lines=[],stack=[]
let offset=0
const ctx=new Proxy({
 canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
 measureText(text){return {width:Array.from(String(text)).reduce((n,ch)=>n+(ch.charCodeAt(0)>255?22:11),0)}},
 fillText(text,x,y,w){lines.push({text:String(text),x,y:y+offset,w})},
 translate(x,y){offset+=y},save(){stack.push(offset)},restore(){assert(stack.length);offset=stack.pop()}
},{get:(obj,key)=>key in obj?obj[key]:noop})
const doc={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(tag){
 assert.equal(tag,'canvas')
 const canvas={},ink=Object.create(ctx)
 ink.canvas=canvas;ink.getImageData=ink.createImageData=undefined;canvas.getContext=()=>ink
 return canvas
}}
const marker='if(payload){\n d=payload;'
const bridge='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,validStory,gameAPI,arcadeRun,motion(v){instant=v}};'
assert(source.includes(marker))
const app=new Function('ctx','document','requestAnimationFrame',source.replace(marker,()=>bridge+marker)+'\nreturn lantern(null,{})')(ctx,doc,noop)
function check(printed,expected,top,bottom,maxRows){
 const clean=text=>text.replace(/\s+/gu,'')
 assert.equal(clean(printed.map(x=>x.text).join('')),clean(expected))
 assert(printed.length<=maxRows&&printed.length>0)
 for(const [j,row] of printed.entries()){
  assert(row.y>top&&row.y<bottom,'row out of bounds '+JSON.stringify(row))
  if(j)assert(row.y-printed[j-1].y>=17,'overlapping rows')
  assert(!/^(?:[\uDC00-\uDFFF]|\p{Mark}|\u200d)|(?:[\uD800-\uDBFF]|\u200d)$/u.test(row.text))
 }
}
const action='找到我们第一次旅行时在那场突如其来的大雨里一起撑过的那把破旧红色小伞，别忘了蓝色车票'
assert.equal(action.length,42)
for(const text of [action,action.slice(0,8)+' '+action.slice(9),'Find '+'W'.repeat(37),'Find '+('👩🏽‍🌾'.repeat(5))]){
 const plan={edition:2,id:49,mode:'sequence',count:3,item:'umbrella',name:'Red umbrella',color:'red',scene:'platform',title:'Seconds to spare',place:'The station',intro:'找伞',ending:'The rain stopped.',actor:'none',
  sequence:{version:2,objective:'Bring the letter to the train.',steps:[
   {item:'umbrella',name:'Red umbrella',color:'red',gesture:'collect',action:text},
   {item:'ticket',name:'Ticket',color:'blue',gesture:'time',action:'Catch the last train'}]},
  illustration:{pose:'travel',light:'night',sky:'rain',icon:null,details:[]},challenge:{pace:'steady',rounds:3,twist:'rhythm',setup:'Reach the train!',payoff:'You made it!'}}
 assert(app.validStory(plan,plan.id))
 const g=app.storyGame({id:plan.id,fixed:true,body:'I found the red umbrella and caught the train.',plan})
 const h=g.build(app.gameAPI())
 lines.length=0
 h.draw(.05,.05)
 check(lines.filter(l=>l.x===356&&l.w===270),text,150,248,4)
 assert.equal(stack.length,0)
}
for(const reduced of [false,true]){
 app.motion(reduced)
 const tale={lines:[action+action],last:action+action+'。'}
 const k={p:{edition:2},zh:true,arrangement:3,tale,prop:noop}
 const tip='先找出那把红伞，再把它交给候车室的朋友。'.repeat(3)
 const spec={id:'readability',waves:[10],goals:[5,10,20],names:['Go'],tip,ownSet:true,noBurst:true,
  make:s=>({step(){if(s.live){s.add(25,0,0);s.finishWave()}},paint:noop})}
 const api={say:noop,tone:noop,fx:noop,win:noop}
 const h=app.arcadeRun(api,k,spec)
 let t=0
 const frame=()=>{lines.length=0;h.draw(t+=.05,.05);assert.equal(stack.length,0)}
 frame()
 check(lines.filter(l=>l.w===374),tip,130,225,4)
 h.begin()
 for(let i=0;i<12;i++)frame()
 check(lines.filter(l=>l.w===412),tale.lines[0],110,295,6)
 for(let j=0;j<160&&h.state.phase!=='tally';j++)frame()
 assert.equal(h.state.phase,'tally')
 for(let i=0;i<37;i++)frame()
 check(lines.filter(l=>l.w===384),tale.last,249,350,4)
}
console.log('Full multilingual instructions, memory pages and endings fit the game surface in both motion modes.')
