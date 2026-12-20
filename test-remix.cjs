// Pure game loop check with a no-op drawing surface and a simulated clock.
const assert=require('node:assert/strict'),fs=require('node:fs')
const {themes,plan,labels,originals,remixes,family,lineUp,arcade}=new Function(fs.readFileSync('dist/catalog.js','utf8')+'\n'+fs.readFileSync('arcade.js','utf8').replace(/\n  tick=/g,"\n  global.peek=q=>eval(q); tick=")+'\nreturn {themes,plan,labels,originals,remixes,family,lineUp,arcade}')()
assert.equal(new Set(themes.map(t=>t[2])).size,34)
themes.forEach((v,i)=>{
 assert.ok(family[v[2]]);assert.equal(plan(v[6]),i)
 assert.equal(new Set(lineUp([i,i,i])).size,3)
 assert.ok(lineUp([i,i,i],[true,true,true]).every(k=>k===v[2]))
})
let num=0
for(let r=0;r<4;r++)for(let kind of Object.keys(remixes)){
 let controls={},clock=100,frame,done=false,glyphs=[],message={},loc={}
 const noop=()=>{}
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop:noop}),fillText:(s,x,y)=>{glyphs.push([s,x,y]);loc[s]=[x,y]}},{get:(o,k)=>o[k]||noop})
 let stage={getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:360,height:270}),setPointerCapture:noop}
 Object.assign(global,{current:()=>themes.find(v=>v[2]===kind),seed:()=>r,game:noop,token:1,level:0,note:noop,task:null,P:{classList:{add:noop},querySelector:()=>({})},$:s=>s==='stage'?stage:s==='controls'?{append:e=>controls[e.textContent]=e}:message,document:{createElement:()=>({append:noop,setAttribute:noop})},requestAnimationFrame:fn=>frame=fn,later:fn=>fn(),memory:()=>done=true})
 arcade(kind)
 const draw=(steps=1)=>{for(let j=0;j<steps&&!done;j++){glyphs=[];frame(clock+=20)}}
 const act=s=>{if(!done){assert(controls[s],s);controls[s].onclick();draw()}}
 const pt=(x,y)=>({clientX:x,clientY:y})
 const tap=(x,y)=>{stage.onpointerdown(pt(x,y));stage.onpointerup(pt(x,y));draw()}
 draw()
 if(kind==='maze')for(let dir of (r%2?'ddrrddllrrrruuuudddd':'dddduurrddrruuuudddd').replace(/[^udlr]/g,''))act(({u:'Up',r:'Right',d:'Down',l:'Left'})[dir])
 if(['order','count'].includes(kind))for(let n=0;n<2;n++){
  act('Start');draw(205)
  if(kind==='count')tap(66+peek("choices.indexOf(goal)")*76,230)
  else for(let i of peek('values'))tap(66+i%4*76,61+Math.floor(i/4)*73)
 }
 if(kind==='path')for(let n of [3,1,0,2,4,3,2,1,4])tap(...peek('nodes')[n])
 if(kind==='odd')for(let i of peek('diff'))tap(214+i%3*48,58+Math.floor(i/3)*54)
 if(kind==='target')for(let j=0;j<500&&!done;j++){let q=peek('moving').find(v=>!v.bad&&v.x>0&&v.x<360);if(q)tap(q.x,q.y);else draw()}
 if(kind==='recipe')for(let n=0;n<2;n++){
  act('Show order');draw(174)
  for(let i of peek('order'))tap(76+i%3*104,144+Math.floor(i/3)*77)
 }
 if(kind==='balance')for(let i of [0,2,5])tap(42+i*55,214)
 if(kind==='sort')for(let i of [0,3,1,4,2,1,2,3,1,2,1,2,0,1,4,1,3,0,3,0])tap(44+i*68,150)
 if(kind==='code')for(let i of peek('secret'))tap(50+i*65,234)
 if(kind==='match')for(let n of [0,1,6,7,8,2,3,4,9,14,19,5,10,11,16,17,22,23,24]){
  let i=r%2?24-n:n;tap(80+i%5*50,35+Math.floor(i/5)*50)
 }
 if(kind==='stack')for(let j=0;j<700&&!done;j++){if(peek('Math.abs(x-floors.at(-1)[0])<6'))tap(160,120);else draw()}
 if(kind==='pick'){act('Start');for(let j=0;j<720&&!done;j++){let row=peek('rows').find(v=>!v.passed);if(row)tap(60+120*row.lane,220);else draw()}}
 if(done)num++;else console.log('Unfinished',kind,r,message.textContent)
}
console.log(num,'remix runs completed')
assert.equal(num,52)
const {radio}=new Function(fs.readFileSync('snapshots.js','utf8')+'\nreturn {radio}')()
themes.forEach((v,i)=>{
 assert.ok(radio[v[2]])
 for(let kind of ['arc','rally','starscape','melody','glide','railway']){
  const route=lineUp([i,i,i],[kind])
  assert.equal(route[0],kind)
  assert.equal(new Set(route).size,3)
 }
})
