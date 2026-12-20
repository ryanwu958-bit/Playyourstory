// Pure game loop check with a no-op drawing surface and a simulated clock.
const assert=require('node:assert/strict'),fs=require('node:fs')
const {themes,plan,labels,originals,lineUp,arcade}=new Function(fs.readFileSync('dist/catalog.js','utf8')+'\n'+fs.readFileSync('arcade.js','utf8')+'\nreturn {themes,plan,labels,originals,lineUp,arcade}')()
assert.equal(new Set(themes.map(t=>t[2])).size,34)
themes.forEach((v,i)=>{
 assert.equal(plan(v[6]),i)
 assert.equal(new Set(lineUp([i,i,i])).size,3)
 assert.ok(lineUp([i,i,i],[true,true,true]).every(k=>k===v[2]))
})
let num=0
for(let r=0;r<4;r++)for(let kind of Object.keys(originals)){
 let controls={},clock=100,frame,done=false,glyphs=[],message={},loc={}
 const noop=()=>{}
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop:noop}),fillText:(s,x,y)=>{glyphs.push([s,x,y]);loc[s]=[x,y]}},{get:(o,k)=>o[k]||noop})
 let stage={getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:360,height:270}),setPointerCapture:noop}
 Object.assign(global,{current:()=>themes[originals[kind][1][0]],seed:()=>r,game:noop,token:1,level:0,note:noop,task:null,P:{classList:{add:noop},querySelector:()=>({})},$:s=>s==='stage'?stage:s==='controls'?{append:e=>controls[e.textContent]=e}:message,document:{createElement:()=>({append:noop,setAttribute:noop})},requestAnimationFrame:fn=>frame=fn,later:fn=>fn(),memory:()=>done=true})
 arcade(kind)
 const draw=(steps=1)=>{for(let j=0;j<steps&&!done;j++){glyphs=[];frame(clock+=20)}}
 const act=s=>{if(!done){assert(controls[s],s);controls[s].onclick();draw()}}
 const pt=(x,y)=>({clientX:x,clientY:y})
 const tap=(x,y)=>{stage.onpointerdown(pt(x,y));stage.onpointerup(pt(x,y));draw()}
 draw()
 if(kind==='slideTin'||kind==='rescue'){
  let row=r>=2?'Down':'Up',back=r>=2?'Up':'Down',right=r%2?'Left':'Right',left=r%2?'Right':'Left'
  let seq=kind==='slideTin'?[row,back,right,row,back]:[left,row,row,row,back,back,back,right,right,row,row,row]
  seq.forEach(act)
 }else if(kind==='railway'){for(let i=0;i<10;i++)act('Fix one tile')}
 else if(kind==='starscape'){for(let i=0;i<8&&!done;i++){act('Hint');let n=message.textContent.match(/star (\d)/);assert(n);tap(...loc[n[1]])}}
 else if(kind==='measure'){
  for(let i=0;i<8&&!done;i++){act('Fill A');act('Pour A into B');act('Empty B');act('Pour A into B')}
 }else if(kind==='bloom'){
  for(let i=0;i<4;i++){act('Reseed garden');stage.onpointerdown(pt(45,33));stage.onpointermove(pt(99,33));stage.onpointermove(pt(99,84));stage.onpointerup(pt(99,84));draw()}
 }else if(kind==='melody'){
  act('Start');for(let i=0;i<460&&!done;i++){for(let [s,x,y] of glyphs)if(s==='♪'&&Math.abs(y-191)<2)global.task('asdf'[Math.floor((x-16)/82)]);draw()}
 }else if(kind==='arc'){
  for(let i=0;i<16&&!done;i++){act('Shoot');draw(127+i)}
 }else if(kind==='glide'||kind==='rally'){
  let points=[];ctx.arc=(x,y,r)=>points.push([x,y,r])
  act(kind==='rally'?'Serve':'Start')
  for(let i=0;i<3000&&!done;i++){
   points=[];draw()
   if(kind==='glide'){let spark=points.find(p=>p[2]===7);if(spark)stage.onpointerdown(pt(50,spark[1]))}
   else{let ball=points.find(p=>p[2]===8);if(ball){stage.onpointermove(pt(ball[0]+20*Math.cos(i*.03),230));if(ball[1]===225)act('Serve')}}
  }
 }
 if(!done)console.log('Unfinished',kind,r,message.textContent)
 else num++
}
console.log(num,'successful arcade runs out of 40')
assert.equal(num,40)
