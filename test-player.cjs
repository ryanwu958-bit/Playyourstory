// Run node test-player.cjs from this repository. No browser, account or package install required.
// The tests advance a simulated frame clock and send taps, drags and releases to the actual games.
// The drawing context records visible graphics and labels for the controllers to follow.
const source=()=>require('node:fs').readFileSync(require('node:path').join(__dirname,'dist','pixel-flight.js'),'utf8')
function load(file,opts={}){
 const src=(opts.source||source()).replace('if(payload){\n d=payload;',`c=ctx;return {games,venues,clues,rank,plateNames,plateCache,badgeSymbol,charmDesign,stage,gameAPI,coach,thumbnail,now(t){now=t},art:charmArt,token,playclip,sample,preview:()=>d};if(payload){\n d=payload;`)
 let canvas=null,ctx=opts.ctx,Image
 const noop=()=>{}
 if(!ctx){
  const gradient={addColorStop:noop}
  const props={canvas:{width:600,height:360},createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:t=>({width:10*String(t).length})}
  ctx=new Proxy(props,{get:(o,k)=>k in o?o[k]:(...args)=>{if(args.some(a=>typeof a==='number'&&!Number.isFinite(a)))throw Error('Invalid draw parameter '+String(k)+' '+args)}})
 }
 const el={addEventListener(){},getContext(){return ctx},querySelector(){return null},querySelectorAll(){return []}}
 const app=new Function('ctx','Image','document','requestAnimationFrame',src+'\nreturn lantern(null,{})')(ctx,Image,{getElementById:()=>el,addEventListener(){}},noop)
 app.ctx=ctx
 app.run=function(g,easy=false){
  if(typeof g==='number')g=app.games[g]
  const sim={t:0,wins:0,hud:'',fx:[],tones:[]}
  const api=app.gameAPI({easy,say:s=>sim.hud=s,fx:(...a)=>sim.fx.push(a),tone:(...a)=>sim.tones.push(a),win:()=>sim.wins++})
  const h=sim.handler=g.build(api)
  sim.frame=(dt=1/60,scene=false)=>{sim.t+=dt;app.now(sim.t);if(scene)app.stage(g.id,sim.t);ctx.save();h.draw(sim.t,dt);ctx.restore();return sim}
  sim.wait=(s,fps=60)=>{for(let i=0;i<Math.round(s*fps)&&!sim.wins;i++)sim.frame(1/fps);return sim}
  for(const k of ['tap','move','up'])sim[k]=(...v)=>{h[k]?.(...v);return sim}
  return sim
 }
 return app
}

const noop=()=>{},grad={addColorStop:noop}
function make(base=source(),view=false){
 const ctx=new Proxy({createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:s=>({width:String(s).length*10})},{get:(o,k)=>o[k]||noop})
 const writes=[], tracks=[],boxes=[],notes=[]
 const extras=`
 const noop=()=>{};
 rect=dot=oval=line=poly=pilot=pet=star=pin=glow=heart=balloon=lamp=stage=paintCloud=spray=weather=stardust=noop;
 text=noop;paintCharm=pixelCharm=()=>true;
 ${view?'text=(s,x,y,size,col)=>ctx.words.push([s,x,y,size,col]);dot=(x,y,r,col)=>ctx.dots.push([x,y,r,col]);rect=(x,y,w,h,col,r)=>ctx.rects.push([x,y,w,h,col,r]);':''}
 `
 ctx.words=writes;ctx.dots=tracks;ctx.rects=boxes
 const app=load(null,{ctx,source:base.replace('if(payload){\n d=payload;',()=>extras+'if(payload){\n d=payload;')})
 const original=app.run
 app.run=(...args)=>{
  let sim=original(...args)
  if(view){const frame=sim.frame;sim.frame=(...args)=>{sim.words=writes;sim.dots=tracks;sim.rects=boxes;writes.length=tracks.length=boxes.length=0;return frame(...args)}}
  return sim
 }
 return app
}


// Original sports and music
{
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const src=source()
const app=make(src,true), {sin,cos,PI,abs,hypot,min}=Math
let failures=0,passes=0,details={}
function exercise(id,easy,fps){
 const g=app.games[id],s=app.run(g,easy),{tap,move,up}=s
 const wait=t=>s.wait(t,fps)
 const click=(x,y,d=.1)=>{tap(x,y);up(x,y);wait(d)}
 const hold=(x,y,d)=>{tap(x,y);wait(d);up(x,y)}
 const drag=(x,y,X,Y,d=.55)=>{
  let kmax=Math.max(2,Math.round(d*fps))
  tap(x,y)
  for(let k=1;k<=kmax&&!s.wins;k++){move(x+(X-x)*k/kmax,y+(Y-y)*k/kmax);s.frame(1/fps)}
  up(X,Y)
 }
 const until=(fn,secs=5)=>{
  for(let i=0;i<fps*secs&&!s.wins;i++){if(fn())return true;s.frame(1/fps)}
  return false
 }
 const word=t=>s.words.find(v=>v[0]===t)
 const fmt=()=>[id,g.title,easy,fps,s.hud,s.t.toFixed(3)].join(' | ')
 s.frame(0)
 switch(id){
 case 0:{
  hold(113,315,.16);wait(1.9);assert.match(s.hud,/Short/,fmt())
  hold(113,315,2.3);wait(2.1);assert.match(s.hud,/Long/,fmt())
  assert(!s.wins)
  for(let i=0;i<3;i++){
   const scale=easy?2.05:1.54-i*.09
   const rim=t=>i===0?424:i===1?329:406+(easy?42:64)*sin(t*(easy?.71:1.03))
   tap(113,315)
   const release=s.t
   until(()=>{
    const power=(s.t-release)/scale
    return 222+306*power>=rim(s.t+.76+.21*power)-6
   },2.2)
   up(113,315);wait(2)
   if(i<2)assert.match(s.hud,new RegExp((i+1)+' / 3'),fmt())
  }
  break
 }
 case 1:{
  for(let i=0;i<3;i++){
   click(390,240,.04)
   until(()=>s.dots.some(([x,y,r,col])=>r===14&&x<168&&x>124&&col==='#fff8e5'))
   click(155,170,1.2)
  }
  break
 }
 case 2:{
  const steps=[[113,265,193,87],[193,87,391,87],[391,87,485,87],[108,90,191,274],[191,274,403,274],[403,274,485,274]]
  for(const p of steps){drag(...p);wait(1.55)}
  break
 }
 case 3:{
  for(let i=0;i<3;i++){
   let target=ts=>[[172,106],[425,131],[300+108*sin(ts*.92),92+22*sin(ts*1.34)]][i]
   let arrival=()=>s.t+(easy?.33:.395)
   tap(300,285);wait(.36)
   until(()=>abs(300+170*sin(arrival()*(easy?1.35:1.83+.14*i))-target(arrival())[0])>101)
   move(...target(arrival()));up(...target(arrival()));wait(1.34)
  }
  break
 }
 case 4:{
  tap(300,280)
  until(()=>{
   const flag=s.dots.find(([,y,r,k])=>y===255&&r===11&&k==='#ffe89dcb')
   if(flag)move(flag[0],275)
  },13)
  break
 }
 case 5:{
  for(let i=0;i<12&&!s.wins;i++){
   const X=[300,232,368,198,402,265,335,300][i%8]
   drag(X,275,X,80,.39);wait(1.43)
  }
  break
 }
 case 6:{
  for(let j=0;j<3;j++){
   until(()=>abs(sin(s.t*((easy?1.32:1.78)+j*.16)-1.23))<.081,4)
   hold(350,167,PI*.5/(easy?[1.76,1.09,2.72]:[2.47,1.55,3.54])[j])
   wait(1.08)
  }
  break
 }
 case 7:{
  for(const dist of [449,926]){
   let start=108,dir=1,remaining=dist
   tap(start,293)
   while(remaining>0){
    const len=min(380,remaining),steps=Math.ceil(len/18)
    for(let i=0;i<steps;i++){
     start+=dir*len/steps;move(start,293);s.frame(1/fps)
    }
    remaining-=len;dir*=-1
   }
   up(start,293);wait(5.85)
  }
  break
 }
 case 8:{
  click(200,300)
  for(let j=0;j<5&&!s.wins;j++){
   const hi=[1,3,4].includes(j)
   const speed=easy?190+j*8:224+j*12
   const threshold=89+speed*((hi?.535:.365)+.5/fps)
   until(()=>s.rects.some(([x,y,b,h])=>b===15&&(h===35||h===84)&&x+8<threshold&&x+8>120))
   hold(350,128,hi?.39:.075)
   wait(.51)
  }
  break
 }
 case 9:{
  tap(158,305)
  until(()=>{
   const flag=s.rects.find((r)=>r[4]==='#17ae9799')
   if(flag)move(flag[0]+flag[2]/2,300)
  },13)
  break
 }
 case 10:{
  click(170,277)
  until(()=>{
   let cursor=s.dots.find(([x,y,r,k])=>r===11&&y===271&&k==='#5be8ce')
   if(cursor){
    let X=cursor[0]<300?176:424
    if(cursor[0]>=X+28){tap(X,285);up(X,285)}
   }
  },19)
  break
 }
 case 11:{
  click(300,264)
  until(()=>{
   const guard=s.rects.find(r=>r[0]===203&&r[1]===69&&r[3]===5)
   if(guard&&guard[2]>176){
    const X=word('High blade')?100:500
    tap(X,292);up(X,292)
   }
   const pulse=s.dots.find(([x,y,r,k])=>r===2.7&&abs(y-297)<.1&&x>300)
   if(pulse&&pulse[0]<=369){tap(300,292);up(300,292)}
  },24)
  break
 }
 case 12:{
  for(let p of [[173,238],[292,213],[321,77],[413,173],[535,85],[428,224],[307,233],[255,315],[135,285],[184,164],[63,75]])click(...p,.52)
  break
 }
 case 13:{
  for(const [cx,cy,ox,oy,px,py] of [[156,223,313,116,528,66],[443,219,335,145,72,66]]){
   const u=(ox-cx)*(py-oy)-(oy-cy)*(px-ox)
   const cut=u/hypot(ox-cx,oy-cy)/hypot(px-ox,py-oy)
   drag(300,306,300+cut*(easy?264:227),306,.59)
   wait(2.1)
  }
  break
 }
 case 14:{
  for(let j=0;j<3;j++){
   tap(219,261)
   until(()=>s.dots.some(([x,y,r,k])=>r===12&&y===328&&x>=407))
   up(219,261);wait(1.96)
  }
  break
 }
 case 15:{
  click(250,161)
  until(()=>{
   const b=s.dots.find(([x,y,r,k])=>r===28&&k==='#ffd45c'&&y>=190)
   if(b){tap(...b.slice(0,2));up(...b.slice(0,2))}
  },13)
  break
 }
 case 16:{
  tap(254,280);let held=true
  until(()=>{
   if(held&&word('Rest')){up(254,280);held=false}
   if(!held&&word('Pull!')){tap(254,280);held=true}
  },15)
  break
 }
 case 51:{
  click(145,260)
  until(()=>{
   const note=s.rects.find(([x,y,w,h,col])=>w===84&&h===32&&col==='#261635'&&y>=205&&y<224)
   if(note){tap(note[0]+42,280);up(note[0]+42,280)}
  },24)
  break
 }
 case 52:{
  let lastArc=-1
  const ctx=app.ctx,arc=ctx.arc.bind(ctx)
  ctx.arc=(x,y,r,...rest)=>{
   if(x===300&&y>=193&&y<=197&&r>40)lastArc=r
   return arc(x,y,r,...rest)
  }
  click(301,196)
  until(()=>{
   const isRim=!!word('Rim'),center=!!word('Center')
   if(lastArc>0&&(isRim||center)&&lastArc<=(isRim?106:67)){
    let X=isRim?400:300
    tap(X,193);up(X,193)
   }
   lastArc=-1
  },25)
  delete ctx.arc
  break
 }
 case 53:{
  for(let j=0;j<3&&!s.wins;j++){
   const start=s.tones.length
   until(()=>s.words.some(v=>String(v[0]).startsWith('Your turn')),7)
   const stripe=s.tones.slice(start).filter(a=>a[1]===.55).map(a=>[60,64,67,69].indexOf(a[0]))
   for(let lane of stripe)click(120+120*lane,161,.36)
  }
  break
 }
 case 54:{
  tap(205,224);let t0=0,last=0
  until(()=>{
   if(s.fx.length>last){last=s.fx.length;t0=s.t}
   let t=s.t-t0
   let x=108+384*[.24,.80+.068*sin(t*1.34),.39+.136*sin(t*1.24)][last]
   move(x,226)
  },9)
  break
 }
 case 55:{
  for(let j=0;j<3;j++){
   for(let i=0;i<5;i++){
    for(let steps=0;steps<(3-(i+j)%3)%3;steps++)click(130+85*i,194,.28)
   }
   drag(130,200,474,200,.69);wait(.27)
  }
  break
 }
 case 56:{
  for(let [r,dir] of [[119,1],[79,-1],[104,1]]){
   tap(300,182-r)
   for(let i=1;i<=64;i++){
    let theta=i*2*PI/64*dir
    move(300+r*sin(theta),182-r*cos(theta));s.frame(1/fps)
    if(s.wins)break
   }
   up(300,182-r);wait(.32)
  }
  break
 }
 }
 assert.equal(s.wins,1,fmt())
 return s
}
const ids=process.argv[2]?process.argv[2].split(',').map(Number):[...Array.from({length:17},(_,i)=>i),51,52,53,54,55,56]
const rates=(process.env.FPS||'20,30,60').split(',').map(Number)
for(const id of ids)for(const gentle of [false,true])for(const fps of rates){
 try{
  const sim=exercise(id,gentle,fps)
  passes++
  if(fps===30){details[id]??=[];details[id].push(+sim.t.toFixed(2))}
 }catch(e){failures++;console.error('Failure',id,gentle,fps,e.message.slice(0,150))}
}
if(process.env.VERBOSE)console.log(details)
console.log('Sports and music input simulations •',passes,'passed,',failures,'failed')
process.exitCode=failures?1:0

}

// Basketball and piano regressions
{
const fs=require('node:fs')
const assert=require('node:assert/strict')
const app=make(source(),true)
let passed=0
for(let fps of [20,24,30,45,60,90,120])for(let easy of [false,true]){
 function driver(id){
  const sim=app.run(id,easy)
  sim.frame(0)
  const tick=()=>sim.frame(1/fps)
  const wait=seconds=>sim.wait(seconds,fps)
  const until=(fn,limit=15)=>{
   const start=sim.t
   while(sim.t-start<limit&&!sim.wins&&!fn()){tick()}
   assert(sim.wins||fn(),[id,fps,easy,sim.t,sim.hud].join('/'))
  }
  const text=str=>sim.words.some(v=>v[0]===str)
  return {sim,tick,wait,until,text}
 }
 {
  const {sim,tick,wait,until,text}=driver(0)
  // One continuous hold passes through the scoring window and cannot auto-fire.
  assert(text('Hold to aim'))
  sim.tap(105,314)
  for(let i=0;i<3*fps;i++){
   tick()
   assert(text('Let go to shoot'),'shooting control hidden while aiming')
  }
  assert(text('Full power'))
  sim.up(105,314);tick()
  assert(text('In flight'))
  until(()=>text('Long'))
  until(()=>text('Hold to aim'))
  sim.tap(105,314);tick();sim.up(105,314);tick()
  until(()=>text('Short'))
  until(()=>text('Hold to aim'))
  // A power that sinks the first shot is too hard for the next one.
  const first=(easy?2.05:1.54)*202/306
  sim.tap(105,314);wait(first);sim.up(105,314)
  until(()=>text('Swish!')||text('In!'))
  until(()=>text('Hold to aim'))
  sim.tap(105,314);wait(first);sim.up(105,314)
  until(()=>text('Long'))
  assert.equal(sim.wins,0)
  passed++
 }
 {
  const {sim,wait,tick,until,text}=driver(51)
  const tap=lane=>{sim.tap(144+104*lane,274);sim.up(144+104*lane,274)}
  const notes=()=>sim.rects.filter(([x,y,w,h,c])=>w===84&&h===32&&c==='#261635')
  const targets=()=>notes().filter(([x,y])=>y>=205&&y<224)
  const strikes=()=>sim.fx.length
  function nextTile(){
   until(()=>targets().length>0)
   return (targets()[0][0]+42-144)/104
  }
  function play(count){
   for(let i=0;i<count;i++){
    const before=strikes()
    tap(nextTile());tick()
    assert.equal(strikes()-before,1,'a correct lane failed to score exactly once')
   }
  }
  wait(3);assert(text('Tap to begin'),'idle starts the clock')
  tap(0);tick();wait(.2)
  // If a note isn't touched its y keeps advancing. After a miss the 
  // colored cross moves below the gold line, then disappears entirely.
  assert.equal(nextTile(),0)
  until(()=>text('Missed'))
  const missedY=()=>sim.words.find(v=>v[0]==='×'&&v[1]===144)?.[2]
  const y=missedY()
  assert(y>222)
  wait(.065);assert(missedY()>y,'unplayed tile stopped at the strike line')
  until(()=>missedY()===undefined)
  assert.equal(strikes(),0)
  until(()=>text('Tap to retry phrase 1'))
  assert.equal(notes().length,0,'a tile remained when playback ended')
  assert.equal(sim.wins,0)
  assert.match(sim.hud,/0 of 8/)
  // Incorrect lane consumes a tile. A second tap cannot repair it.
  tap(0);tick();assert.equal(nextTile(),0);tap(2);tick();assert(text('Other lane'));tap(0);tick()
  assert.equal(strikes(),0)
  until(()=>text('Tap to retry phrase 1'))
  // A strike just ahead of the window is early, not a hit.
  tap(0);tick()
  const beat=easy?.80:.58
  const tolerance=easy?.30:.19
  const seconds=2.3*beat-tolerance-.075
  wait(seconds-1/fps)
  tap(0);tick();assert(text('Early'));assert.equal(strikes(),0)
  until(()=>text('Tap to retry phrase 1'))
  const need=easy?4:6
  tap(0);tick();play(need-1);until(()=>text('Tap to retry phrase 1'))
  assert.match(sim.hud,new RegExp((need-1)+' of 8'))
  tap(0);tick();play(need);until(()=>/Phrase 2/.test(sim.hud))
  // Losing the second phrase must not erase the completed first phrase.
  until(()=>text('Tap to retry phrase 2'))
  assert.equal(sim.wins,0)
  tap(0);tick();assert.match(sim.hud,/Phrase 2/)
  play(8);wait(2)
  assert.equal(sim.wins,1)
  sim.tap(200,230);sim.up(200,230);tick();assert.equal(sim.wins,1)
  passed++
 }
}
console.log('Hoop control, power, misses, tile motion, timing, grading and retry checks passed',passed)

}

// Original journeys, puzzles, memories and crafts
{
const assert=require('node:assert/strict'),fs=require('node:fs')
const mergedCode=source()
const app=make(mergedCode,true)
const {sin,cos,abs,min,max,hypot,PI,floor}=Math,clamp=(v,u,w)=>max(u,min(v,w))
let total=0,fails=0
function play(id,easy,fps=30){
 const g=app.games[id],s=app.run(g,easy)
 const stage=()=>s.fx.length
 const {tap,move,up}=s
 const wait=(t=.1)=>s.wait(t,fps)
 const click=(x,y,d=.15)=>{tap(x,y);up(x,y);return wait(d)}
 const hold=(x,y,d)=>{tap(x,y);wait(d);up(x,y)}
 const drag=(x,y,u,v)=>{tap(x,y);move(u,v);up(u,v)}
 const until=(done,limit=20)=>{for(let k=0;k<limit*fps&&!s.wins&&!done();k++)s.frame(1/fps)}
 const word=t=>s.words.find(v=>v[0]===t)
 const mid=(x,y)=>click(x,y,.08)
 s.frame(0)
 if(id===17){
  const pos=(i,t)=>52+81*i+(i&&i!==6?sin(t*2+i)*32:0)
  for(let j=0;j<42&&!s.wins;j++){
   let n=stage(),k=n<6?1:-1,i=n<6?n:12-n,N=i+k
   until(()=>abs(pos(i,s.t)+81*k-pos(N,s.t+.63))<20,5)
   click(pos(N,s.t),304-38*N,.75)
  }
 }else if(id===18){
  for(let i of [1,2,7,8,9,4,9,14,19,24,23,22,21,20,21,22,23,24])click(176+62*(i%5),56+62*floor(i/5),.37)
 }else if(id===19){
  for(const p of [[495,251],[106,263],[94,90],[510,90],[526,183],[345,182],[341,265],[72,258],[154,99],[283,104],[493,250],[545,190],[500,258]])click(...p,1.85)
 }else if(id===20){
  let dir=-1;click(245,166)
  for(let i=0;i<1150&&!s.wins;i++){
   let y=s.rects.find(x=>x[0]===69&&x[2]===101)[1]+3,goal=[118,253,140,236][stage()]
   if((y-goal)*dir>3){dir*=-1;click(255,200,.2)}
   wait(.1)
  }
 }else if(id===21){
  let on=false
  for(let j=0;j<250&&!s.wins;j++){
   let y=s.rects.find(x=>x[0]===86&&x[2]===6)[1],Y=[108,266,171,235][stage()]
   if(!on&&y>Y){tap(125,243);on=true}else if(on&&y<Y){up(125,243);on=false}
   wait(.1)
  }
 }else if(id===22){
  for(const lane of [0,2,1,2,0,1,0]){
   const n=stage();click(160+140*lane,172);until(()=>stage()>n,4)
  }
 }else if(id===23){
  const at=(i,t)=>i===4||i===0?300:300+172*sin(t*(.73+i*.13)+i*2),row=n=>n<4?n:8-n
  for(let i=0;i<8;i++){
   let a=row(i),b=row(i+1)
   until(()=>abs(at(a,s.t)-at(b,s.t+.42))<175,6)
   click(at(b,s.t+.42),323-b*66,.72)
  }
 }else if(id===24){
  for(let x of [62,291,535]){click(x,285,2.6);click(x,77,1.5)}
 }else if(id===25){
  for(const row of [[92,263,151],[267,126,223],[120,235,84]]){
   row.forEach((x,i)=>click(x,116+90*i));click(518,290,3.1)
  }
 }else if(id===26){
  for(const k of [2,3,4,0,1,2])click(321,307-65*k,2)
 }else if(id===27){
  let prev=0
  for(const k of [1,2,1,0,2]){
   for(let i=0;i<(k-prev+3)%3;i++)click(211,240)
   wait(5.2);prev=k
  }
 }else if(id===28){
  for(let i=0;i<4;i++){
   let k=[456,399,495,347][i]
   until(()=>s.dots.some(v=>v[1]===266&&v[2]===8&&abs(v[0]-k)<31),7)
   click(300,185,2.1)
  }
 }else if(id===29){
  for(let i=0;i<3;i++){click(290,201,1.75);hold(294,216,1.65);wait(.15)}
 }else if(id===30){
  for(let i=0;i<6;i++){
   let x=s.rects.find(a=>a[2]===126&&a[3]===88)[0]+63
   drag(100+200*(i%3),270,x,102);wait(.7)
  }
 }else if(id===31){
  click(300,266)
  for(let i=0;i<6;i++){
   let jump=[1,0,0,1,0,1][i]
   wait((i?425:412)/(easy?153:180+i*14)-(jump?.46:.7)-(i?.13:.15))
   hold(300,jump?99:300,(jump?.46:.7)+.13)
  }
 }else if(id===32){
  for(let p of [[480,90],[102,215],[334,165],[520,277],[92,132],[233,256],[453,207],[322,63]])click(...p,1.42)
 }else if(id===33){
  for(let [x,d] of [[130,120],[420,118],[130,75]]){hold(x,307,d/99);wait(3.75)}
 }else if(id>=34&&id<=50){
  let spot=null
  const api=app.gameAPI({easy,say:x=>s.hud=x,win:()=>s.wins++})
  api.showHint=(x,y)=>spot=[x,y]
  const h=g.build(api)
  const step=()=>{spot=null;h.draw(s.t+=.4,.4)}
  step()
  for(let j=0;j<80&&!s.wins;j++){
   if(!spot){h.tap(516,194);step()}
   assert(spot,'No hint location at '+j)
   h.tap(...spot);step()
  }
 }else if(id===57){
  const pairs={}
  for(const [v,x,y] of s.words)if('★♥♫☂☾'.includes(v))(pairs[v]??=[]).push([x,y])
  wait(3.1)
  for(const pair of Object.values(pairs))for(const p of pair)click(...p,.39)
 }else if(id===58){
  for(let i=0;i<3;i++){
   const a=s.tones.length
   until(()=>s.words.some(p=>p[2]===276),9)
   let count=s.tones.length-a;click(116+92*(count-3),276)
  }
 }else if(id===59){
  for(let j=0;j<3;j++){
   let block=s.rects.find(v=>v[2]===34&&v[3]===34)
   let x=block[0]+17,y=139
   until(()=>{
    let p=s.words.filter(v=>v[0]==='♥').sort((a,b)=>hypot(a[1]-x,a[2]-y)-hypot(b[1]-x,b[2]-y))[0]
    x=p[1];y=p[2];return !!word('Which cup?')
   },12)
   click(x,y)
  }
 }else if(id===60){
  for(let i=0;i<9&&!s.wins;i++){
   const x=91+80*(i%3),y=117+79*floor(i/3)
   const at=x=>s.words.find(v=>v[1]===x&&v[2]===y)?.[0]
   if(at(x)!==at(x+268))click(x,y,.42)
  }
 }else if(id===61){
  for(let i=0;i<3;i++){
   wait(.86)
   const held=s.words.filter(w=>w[2]>130&&w[2]<176).map(w=>w[0])
   click(300,282,.45)
   const candidate=s.words.find(v=>v[2]===281&&held.includes(v[0]))
   drag(candidate[1],281,300,154);wait(.5)
  }
 }else if(id===62){
  tap(300,196)
  for(let j=0;j<200&&!s.wins;j++){
   let a=s.t*(.61+.19*s.fx.length)
   move(300+178*sin(a),196+86*sin(a*1.5))
   wait(.067)
  }
 }else if(id===63){
  for(let i of [1,19,5,23,3,21])click(116+i%6*74,98+floor(i/6)*70,.27)
 }else if(id===64){
  for(const row of ['You put the sun','in my coffee cup','and called it breakfast']){
   click(300,274);for(const a of row.split(' ')){
    let w=s.words.find(v=>v[0]===a&&v[2]>=243);click(w[1],w[2],.26)
   }
  }
 }else if(id===65){
  for(let word of ['SHELL','WAVES','SUNSET'])for(const a of new Set(word.slice(easy?1:0))){
   if(easy&&a===word[0])continue
   const i=a.charCodeAt(0)-65;click(116+61*(i%7),141+58*floor(i/7))
  }
 }else if(id===66){
  for(const str of ['NEST','TREE','ECHO','OPEN','NIGHT','TIDE']){
   const w=word(str);click(w[1],w[2],.5)
  }
 }else if(id===67){
  for(let v of 'CATSUNTEA'){
   let w=s.words.find(p=>p[0]===v&&p[2]===302)
   click(w[1],w[2],.23)
  }
 }else if(id===68){
  click(315,168,2.33/(easy?.78:1))
  for(let i of [0,2,1,4,3,5])click(183+i%3*137,95+125*floor(i/3),1/(easy?.78:1))
 }else if(id===69){
  for(let [i,t] of [1,0,2,1,0,2,0,1].entries()){
   click(510,85+87*t);click(252+96*cos(i*PI/4),169+96*sin(i*PI/4))
  }
 }else if(id===70){
  for(let target of [120,170,87]){
   const vel=easy?70:95
   hold(254,162,target/vel+vel/880-vel/710);wait(.55)
  }
 }else if(id===71){
  for(let i=0;i<3&&!s.wins;i++){
   tap(293,244)
   for(let j=0;j<25&&!s.wins;j++){
    let img=s.dots.find(b=>b[1]===251)
    if(img)move(img[0],274)
    wait(.1)
   }
   up(292,244);wait(.5)
  }
 }else if(id===72){
  for(let i of [0,2,1,3,0,0,1,3,2]){
   let x;until(()=>{x=(s.t*75+i*101)%404-95;return x>58&&x<525},4)
   click(x,285,.68)
  }
 }else if(id===73){
  for(let i=0;i<46;i++){
   (i?move:tap)(285+cos(i*.24)*(130-i*2.2),178+sin(i*.24)*(130-i*2.2));wait(.067)
  }
  up(294,203)
  for(let i=0;i<6;i++)click(285+119*cos(PI*i/3),178+119*sin(PI*i/3),.35)
 }else if(id===74){
  for(let i=0;i<7;i++){
   const k=[1,0,2][i%3]
   let j=k
   for(let z=i%3;z<i;z+=3)j=(j+1+z%2)%3
   click(161+j*162,287,.3);click(161+162*(i%3),120,.54)
  }
 }else if(id===75){
  let angle=0
  tap(390,175)
  for(let j=0;j<3;j++){
   for(let k=0;k<32&&!s.wins;k++){
    angle+=PI/16*(j===1?-1:1);move(284+106*cos(angle),175+106*sin(angle));wait(.067)
   }
  }
 }else if(id===76){
  for(const [x,y,a] of [[191,115,0],[443,122,-.95],[313,270,.68]]){drag(x-78*cos(a),y-78*sin(a),x+78*cos(a),y+78*sin(a));wait(.51)}
 }else if(id===77){
  for(let n=0;n<3;n++){for(let j=0;j<4;j++)click(129+j*122,140,.35);click(312,293,.68)}
 }else if(id===78){
  for(const [i,v] of [73,52,135,95].entries()){
   drag(427,70+i*62,315+v,70+i*62);wait(.3)
  }
  for(let i=0;i<4;i++){
   until(()=>abs(sin(s.t*1.8+i*2.2)*[73,52,135,95][i]*.83)<17,3)
   click(315,70+62*i,.4)
  }
 }else if(id===79){
  for(let [n,[a,b]] of [[0,1],[0,2],[1,2]].entries()){click(154+a*149,277,.4);drag(154+b*149,277,154+n*149,119);wait(.2)}
 }else if(id===80){
  // Repeating the former four swipes cannot assemble the new flower.
  for(let i=0;i<4;i++){drag(304+144*cos(PI/2*i),177+144*sin(PI/2*i),304,177);wait(.55)}
  assert.equal(s.wins,0);assert.equal(stage(),0)
  click(195,93);assert.match(s.hud,/Right shape/)
  click(439,254);click(195,93);assert.equal(stage(),1)
  click(439,316);assert.match(s.hud,/lifted/)
  // Undo and fit the same petal in a different space. Drive the default
  // board independently of the tutorial and its next-move hints.
  assert(s.handler.key('ArrowDown'))
  for(let [n,x,y] of [[0,124,132],[0,191,255],[0,264,135],[1,195,93],[1,122,213],[1,262,216],[0,193,174]]){
   if(n)click(439,254)
   if(n)drag(489,116,x,y)
   else click(x,y)
   wait(.35)
  }
  assert.equal(stage(),8)
  wait(1.8)
 }else if(id===81){
  for(let i of [2,0,1,2]){drag(144+164*i,269,302,92);wait(1.1)}
 }else if(id===82){
  for(let p of [[182,136],[461,122],[222,235],[379,256]])click(...p,.45)
  wait(3)
  for(let p of [[188,143],[407,140],[291,261],[439,251]])click(...p,.45)
  wait(3)
 }else if(id===83){
  for(let [i,j] of [2,0,3,1].entries()){click(160+i*28,56+i*81,.2);click(461-i*28,56+j*81,.49)}
 }else if(id===84){
  tap(172,105)
  for(let i=0;i<6&&!s.wins;i++){
   for(let k=0;k<45&&s.fx.length<2*i+1;k++){
    move(196+110*(i%3)+31*cos(s.t+i),134+110*floor(i/3)+28*sin(s.t*1.4+i));wait(.1)
   }
   wait(.87)
  }
 }else if(id===85){
  for(let k=0;k<3;k++){click(310+60*k,190);until(()=>!!word('Reel!'),3);wait(.14);click(300,175,1)}
 }else if(id===86){
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){click(225+150*((i+j)%2),50);click(100+i*200,250-j*32)}
 }else if(id===87){
  for(let [x,y] of [[214,101],[369,95],[302,144],[236,194],[378,199],[301,220]]){drag(x-32,y,x+32,y);drag(x+32,y,x-32,y);wait(.22)}
  click(511,90,1.5)
 }else if(id===88){
  for(let x=58;x<460&&!s.wins;x+=58)for(let y of [57,173,291])click(x,y,.68)
  for(let x=50;x<466&&!s.wins;x+=61)for(let y of [41,158,277,312])click(x,y,.82)
 }else if(id===89){
  for(let i=0;i<3;i++){const pos=t=>[295+156*sin(.54*t+i*3),123+53*cos(.85*t+i*5)]
   tap(...pos(s.t));for(let k=0;k<9;k++){move(...pos(s.t));wait(.106)}
   up(...pos(s.t));click(526,286,.2)}
 }else if(id===90){
  for(const p of [[57,35],[549,108],[65,198],[545,286]])click(...p)
 }else if(id===91){
  let a=[[95,158],[508,158],[203,70],[310,74],[407,76],[180,243],[306,247],[419,234]]
  for(let i of [0,2,3,1,4,7,0,5,6])click(...a[i],1.12)
 }else if(id===92){
  for(let i=0;i<5;i++){
   let goal
   until(()=>{
    let U=((s.t+.55)*(95+14*i)+113*i)%716-58
    goal=Array.from({length:[3,2,3,3,2][i]},(_,j)=>[80,190,300,410,520][j+[1,0,2,0,1][i]]).find(x=>{
     let dist=abs((i%2?600-x:x)-U)%358
     return min(dist,358-dist)>99
    })
    return goal!=null
   },3)
   click(goal,261-i*55,.82)
  }
 }else if(id===93){
  for(let p of [[303,290],[151,169],[120,55],[222,104],[361,104],[480,55],[447,169],[303,196]])click(...p)
 }else if(id===94){
  for(let i of [7,6,12,10,16])hold(80+i%6*87,109+floor(i/6)*84,.47)
 }else if(id===95){
  wait(.4)
  for(let i of [0,2,5,0,4,0])click(110+i%3*190,82+150*floor(i/3),.68)
 }else if(id===96){
  let y=172,v=0,last=-1;tap(180,190);up(180,190);v=-141
  until(()=>{
   let j=[111,222,165,79,252][s.fx.length]||160
   if(y>j+19&&s.t>last+.38&&v>0){tap(160,160);up(160,160);last=s.t;v=-141}
   y=clamp(y+v/fps,40,288);v=min(v+213/fps,120);if(y===288)v=0
  },36)
 }else if(id===97){
  tap(137,268)
  until(()=>{const b=s.dots.find(q=>q[2]===9&&q[3]==='#fff9'); if(b)move(b[0],265)},20)
 }else if(id===98){
  for(let turn=0;turn<5&&!s.wins;turn++){
   let n=[1,0,3,0,1][turn],i=66+117*n,j=72+n%2*78
   if(turn>=3)j=223-j
   drag(300,260,i+33*sin((s.t+.076)*1.7+n),j+18*sin((s.t+.076)*2.8+i));wait(.97)
  }
 }else if(id===99){
  let posts=[[73,94],[279,40],[530,69],[514,283],[302,301],[83,264]]
  for(let n of [0,1,5,1,2,3,1,3,4,1,4,5,0,2,4,2,3,5])if(!s.wins)click(...posts[n])
 }else if(id===100){
  for(let j of [4,19,17,12,14,10,0])click(115+j%5*91,53+floor(j/5)*82,1.34)
 }else if(id===101){
  for(let i=0;i<3;i++){let x=100+i*200;click(x,85,[65/21,105/27,81/33][i]);click(x,85)}wait(2.5)
 }else if(id===102){
  for(let x of [317,210,322,227])click(x,246,2.33)
 }else if(id===103){
  let pos=t=>300+141*sin(t*.9)+27*sin(t*1.6)-sin(t*.7)*48
  tap(300,150);until(()=>{move(pos(s.t*(easy?.64:1)),155)},16)
 }else if(id===104){
  for(let [i,j] of [[3,8],[7,3],[8,3]]){click(157+92*sin(i*PI/6),171-92*cos(i*PI/6),.45);click(443+92*sin(j*PI/6),171-92*cos(j*PI/6),1.18)}
 }else if(id===105){
  let stack=[[[0,2,1,0,1],[]]],seen=new Set
  for(let [ls,path] of stack){
   if(ls.every(Boolean)){for(let i of path)click(101+101*i,200);break}
   if(seen.has(ls.join()))continue;seen.add(ls.join())
   for(let i=0;i<5;i++)stack.push([ls.map((v,j)=>clamp(v+(i===j?1:abs(i-j)===1?-1:0),0,3)),path.concat(i)])
  }
 }else throw Error('Not implemented')
 return s
}
const targets=process.argv[2]?process.argv[2].split(',').map(Number):[...Array.from({length:34},(_,i)=>17+i),...Array.from({length:49},(_,i)=>57+i)]
for(let id of targets)for(let easy of [false,true]){
 try{
  let s=play(id,easy,+(process.env.FPS||30))
  if(!s.wins){fails++;console.log(id,easy?'gentle':'normal',app.games[id].title,'hits',s.fx.length,'time',s.t.toFixed(1),s.hud)}
  else if(process.env.VERBOSE)console.log('WIN',id,easy,s.t.toFixed(2))
 }catch(e){fails++;console.log(id,easy,e.message,e.stack.split('\n').slice(1,3).join(' '))}
 total++
}
console.log(total-fails,'/',total,'wins')
process.exitCode=Number(fails>0)

}

// Sports
{
'use strict'
const fs=require('node:fs')
const assert=require('node:assert/strict')
const player=source()
const app=make(player,true)
const {abs,sin,cos,PI}=Math
const M='#74ffda',Y='#ffdb59'
const counts=[7,5,5,3,7,3,6,4,4,6,6,6,4,12,5,3,5,6,4,5]
function round(id,easy,fps){
 const game=app.games[id],s=app.run(game,easy).frame(0),dt=1/fps
 let taps=0
 const frame=()=>s.frame(dt)
 const wait=t=>s.wait(t,fps)
 const cue=w=>s.words.some(([v])=>v===w)
 const grade=()=>s.fx.filter(a=>a[2]===M).length
 function until(test,time=4){
  let max=Math.ceil(time*fps)
  while(!test()&&max--&&!s.wins)frame()
  if(!s.wins)assert(test(),id+' timed out at '+s.t.toFixed(2)+'s. '+s.hud+' / '+JSON.stringify(s.words))
 }
 const tap=(x=300,y=210)=>{assert(x>=0&&x<600&&y>=0&&y<360);taps++;s.tap(x,y)}
 const click=(x=300,y=210)=>{tap(x,y);s.up(x,y)}
 function drag(x,y,u,v,seconds=.34){
  tap(x,y);const count=Math.max(1,Math.round(seconds*fps))
  for(let i=1;i<=count;i++){s.move(x+(u-x)*i/count,y+(v-y)*i/count);frame()}
  s.up(u,v)
 }
 // Timers cannot complete without input. Repeated paint at dt=0 must not change any feedback.
 wait(.53);assert.equal(s.wins,0);assert.equal(grade(),0)
 const initial=JSON.stringify([s.hud,s.fx,s.tones,s.words])
 for(let i=0;i<4;i++)s.frame(0)
 assert.equal(JSON.stringify([s.hud,s.fx,s.tones,s.words]),initial,id+' pause')
 switch(id){
 case 106:
  for(let j=0;j<7;j++){
   until(()=>cue('Tap to throw')||cue('Tap now'))
   if(cue('Tap to throw')){click();until(()=>cue('Tap now'))}
   wait(.06);click();until(()=>grade()>j)
  }
  break
 case 107:
  for(let j=1;j<=5;j++){
   const [,u,v]=s.words.find(w=>w[0]===j)
   tap(305,300);wait(.41)
   const [,x,y]=s.words.find(w=>w[0]===j)
   // Short lead based on the observed movement of the clock face.
   const a=x+(x-u)*.43,b=y+(y-v)*.43+42
   s.move(a,b);s.up(a,b);until(()=>grade()>=j);wait(.52)
  }
  break
 case 108:
  click()
  for(let j=1;j<=5;j++){
   until(()=>cue('Swipe left')||cue('Swipe right'))
   wait(.09);drag(325,256,cue('Swipe left')?172:481,263,.28)
   until(()=>grade()>=j)
  }
  break
 case 109:
  for(let j=1;j<=3;j++){
   until(()=>cue('Hold to spring'));tap();until(()=>cue('Release!'));wait(.09);s.up(300,210)
   until(()=>cue('Tap to tuck'));wait(.14);click();until(()=>grade()>=j)
  }
  break
 case 110:{
  let down=true
  tap()
  while(grade()<7&&s.t<25){
   frame()
   // A gold sun and the beginning of the white wake are both visible.
   const next=s.dots.find(d=>d[2]===17&&d[3]===Y&&d[0]>120)
   const wake=s.rects.find(d=>d[0]===121&&d[2]===9&&d[3]===5&&d[4]===M)
   if(!wake||!next)continue
   const delta=wake[1]-6-next[1]
   if(down&&delta<-9){s.up(300,210);down=false}
   if(!down&&delta>9){tap();down=true}
  }
  break}
 case 111:
  for(const [x,y] of [[419,121],[298,91],[497,192]]){
   drag(215,220,x,y,.52);until(()=>cue('Catch!'));wait(.09);click();wait(1.46)
  }
  break
 case 112:
  while(grade()<6&&s.t<24){
   until(()=>cue('Tap a mint gap'))
   const gaps=s.rects.filter(d=>d[1]===144&&d[2]===9&&d[4]===M)
   if(!gaps.length){frame();continue}
   click(gaps[Math.floor(gaps.length/2)][0],146);frame()
   while(grade()<6&&cue('Hold Run')){
    const x=s.words.find(([w])=>w==='Hold Run')[1],n=grade()
    tap(x,325);until(()=>grade()>n||cue('Next ball'));s.up(x,325)
   }
   if(grade()<6)until(()=>cue('Tap a mint gap'))
  }
  break
 case 113:
  for(const [dx,dy] of [[54,86],[-66,111],[-33,83],[66,114]]){
   drag(271,171,271+dx,171+dy,.47);wait(1.7)
  }
  break
 case 114:
  for(let i=0;i<4;i++){
   const side=i%2?510:90
   tap(side,121)
   for(let y=124;y<=222;y+=2){s.move(side,y);frame();if(cue('Release!')){s.up(side,y);break}}
   until(()=>grade()>i);wait(.71)
  }
  break
 case 115:
  for(const [x,y] of [[150,137],[459,227],[309,113],[120,247],[436,129],[295,242]]){
   if(!grade())tap(x,y)
   else {wait(.28);s.move(x,y)}
   const n=grade()
   until(()=>grade()>n);wait(.61)
  }
  break
 case 116:
  for(const y of [136,294,294,215,136,215]){
   const n=grade()
   click(159,y)
   until(()=>grade()>n);if(grade()<6){until(()=>!cue('Next line'));wait(.2)}
  }
  break
 case 117:
  for(const sequence of [[0],[1,0],[2],[0,1],[1,2],[0,1,0]]){
   const n=grade()
   for(let code of sequence){
    if(code===2)drag(318,85,301,208,.26)
    else click(code===0?173:427,149)
    wait(.34)
   }
   assert.equal(grade(),n+1);wait(.62)
  }
  break
 case 118:
  click()
  for(let i=1;i<=4;i++){
   until(()=>cue('Hold now'));wait(.06);tap(i%2?209:391,276)
   until(()=>cue('Release!'));wait(.09);s.up(300,210)
   until(()=>grade()===i)
  }
  break
 case 119:
  while(grade()<12&&s.t<22){
   const dot=s.dots.find(d=>d[1]===60&&d[2]===10&&d[3]===Y)
   assert(dot)
   if(abs(dot[0]-300)>29)click(dot[0]>300?133:450,317)
   frame()
  }
  break
 case 120:
  for(let j=0;j<5;j++){
   const points=s.words.filter(a=>typeof a[0]==='number')
   const [,x,y]=points[0];tap(x,y)
   for(let i=1;i<points.length;i++){
    const [,a,b]=points[i-1],[,u,v]=points[i]
    for(let j=1;j<=7;j++){s.move(a+(u-a)*j/7,b+(v-b)*j/7);frame()}
   }
   s.up(points[4][1],points[4][2]);wait(.71)
   assert.equal(grade(),j+1)
  }
  break
 case 121:
  for(const hole of [
   [[193,119],[378,140],[515,243]],
   [[109,243],[263,285],[431,265],[501,111]],
   [[108,95],[265,92],[435,96],[519,128]]
  ]){
   const n=grade()
   for(let [x,y] of hole){click(x,y);wait(.88)}
   assert.equal(grade(),n+1,'Stuck on disc hole '+(n+1)+' '+s.hud);wait(.75)
  }
  break
 case 122:
  click()
  for(let i=1;i<=5;i++){
   until(()=>cue('Jump and hold')||cue('Jump now'));const pair=cue('Jump and hold')
   wait(.15);tap();wait(pair?.61:.08);s.up(300,210);until(()=>grade()>=i)
  }
  break
 case 123:
  for(let i=1;i<=6;i++){
   const cue=s.words.find(a=>a[1]===300&&a[2]===163)
   if(i===1)tap(167,328)
   else s.move(cue[0]==='Outside'?433:167,328)
   until(()=>grade()===i)
  }
  s.up(433,328)
  break
 case 124:
  for(let i=1;i<=4;i++){
   tap(199,184);wait(.44)
   const dots=s.dots.filter(d=>d[2]===4&&d[3]===Y)
   assert.equal(dots.length,19)
   const mid=k=>dots.reduce((sum,d)=>sum+d[k],0)/dots.length
   const x=mid(0),y=mid(1)
   s.move(x,y);frame();assert(cue('Release!'));s.up(x,y);wait(1.07)
  }
  break
 case 125:
  for(let angle of [-2.72,-.71,1.26,2.43,-1.44]){
   let n=grade();drag(150,192,148+76*cos(angle),191+76*sin(angle),.55)
   until(()=>grade()>n);wait(.66)
  }
  break
 }
 wait(.79)
 assert.equal(grade(),counts[id-106],id+' missed '+game.title+' '+s.hud)
 assert.equal(s.wins,1,id+' should finish exactly once')
 assert(s.t<46,id+' completed too slowly')
 wait(.21);click();s.frame(0)
 assert.equal(s.wins,1,id+' extra win')
 return [s.t.toFixed(1)+'s',taps,s.fx.length-grade()]
}
let failures=0
for(let id=106;id<126;id++){
 if(process.argv[2]&&!process.argv.slice(2).includes(String(id)))continue
 const stats=[]
 for(let [easy,fps] of [[false,30],[false,60],[true,20]])try{
  stats.push(round(id,easy,fps).join('/'))
 }catch(e){console.log(id,app.games[id].title,easy,fps,e.stack.split('\n').slice(0,6).join('\n'));failures++}
 console.log(id,app.games[id].title,stats.join('   '))
}
if(failures)process.exitCode=1

// The help screen must actually show a clean hit, even when timing is rounded to a frame.
function coachSmoke(id,fps){
 const g=app.games[id],s=app.run(g)
 let i=0,down=false
 for(let j=0;j<Math.ceil(3.4*fps);j++){
  s.frame(1/fps)
  if(i>=g.demo.length)continue
  const [tm,x,y,a,b,d=.055]=g.demo[i],p=s.t-tm
  if(p<0)continue
  if(!down){s.tap(x,y);down=true}
  const k=Math.min(1,p/d),u=a!==undefined?x+(a-x)*k:x,v=b!==undefined?y+(b-y)*k:y
  if(a!==undefined)s.move(u,v)
  if(p>=d){s.up(u,v);i++;down=false}
 }
 assert(s.fx.length&&s.fx.every(a=>a[2]===M),id+' misleading demo at '+fps+' fps')
}
if(!process.argv[2]){
 const play=make(player)
 for(let id=106;id<126;id++){
  const g=app.games[id]
  assert(g.art.length<=16&&g.art.every(row=>row.length<=16&&/^[.klvabcdw*ieyzorhRDPpuMmtsjBCfFngGAq]+$/.test(row)),id+' stamp')
  for(const fps of [20,24,30,40,60,90])coachSmoke(id,fps)
  // A lone press and impatient repeated taps at one point cannot play a game for you.
  for(const [x,y,period] of [[155,224,0],[128,113,3],[461,159,9],[301,238,3]]){
   const s=play.run(id).frame(.04).tap(x,y)
   for(let i=0;i<800&&!s.wins;i++){
    if(period&&i%period===0)s.up(x,y).tap(x,y)
    s.frame(.05)
   }
   assert(!s.wins,id+' won without intentional play')
  }
 }
 console.log('20 original badges, 120 demo traces and 80 unattended or repeated-tap checks passed.')
 // Catch blind steering and random taps that can accidentally look like two-button play.
 for(const id of [112,119,123])for(const gentle of [false,true]){
  const patterns=[
   [7,i=>[i%2?145:455,280]],
   [4,i=>[[124,256,333,467][i/4%4],288]],
   [6,i=>[(i*97+837)%595+2,(i*73+839)%355+2]]
  ]
  for(const [period,position] of patterns){
   const s=play.run(id,gentle).frame(0)
   for(let i=0;i<900&&!s.wins;i++){
    if(i%period===0){const [x,y]=position(i);s.tap(x,y).up(x,y)}
    s.frame(1/30)
   }
   assert(!s.wins,id+' won with blind tapping every '+period+' frames')
  }
 }
 console.log('18 alternating, bottom-row and random-input checks passed.')
 for(const gentle of [false,true]){
  const cricket=app.run(112,gentle).frame(0)
  cricket.tap(283,145).up(283,145).wait(.17).tap(449,320).wait(.25).up(449,320).frame(.02)
  assert(cricket.words.some(([v])=>v==='Back!'))
  cricket.wait(.33)
  assert.equal(cricket.fx.length,0)
  cricket.tap(449,320).wait(1.02).up(449,320)
  assert.equal(cricket.fx.filter(a=>a[2]===M).length,1)
  const skating=app.run(123,gentle).frame(0)
  skating.tap(170,332).wait(.58).up(170,332).wait(4)
  assert.equal(skating.fx.length,0)
  skating.tap(170,332).wait(gentle?2.15:1.4)
  assert.equal(skating.fx.filter(a=>a[2]===M).length,1)
 }
 console.log('Cricket turnarounds and skater stops resume in both modes.')
}

// Exercise the retry paths explicitly. A player who misses can score again without a restart.
function recovery(id){
 const s=app.run(id).frame(0),tick=(n=1)=>{for(let i=0;i<n;i++)s.frame(1/30)}
 const cue=w=>s.words.some(([msg])=>msg===w)
 const miss=()=>s.fx.some(a=>a[2]==='#fe5665')
 const hit=()=>s.fx.some(a=>a[2]===M)
 function until(f,n=240){
  while(!f()&&n-->0)tick()
  assert(f(),id+' retry failed at '+s.t.toFixed(1)+' '+s.hud+' '+s.words.map(w=>w[0]).join(' / '))
 }
 function click(x=300,y=240){s.tap(x,y);s.up(x,y)}
 function drag(x,y,u,v){s.tap(x,y);s.move(u,v);s.up(u,v)}
 switch(id){
 case 106:
  click();until(miss);until(()=>cue('Tap to throw'));click();until(()=>cue('Tap now'));click();break
 case 107:{
  click(149,200);until(miss);tick(18)
  const [,x,y]=s.words[0];click(x,y+42);break}
 case 108:
  click();tick(4);drag(165,209,300,209);until(miss)
  until(()=>cue('Swipe left')||cue('Swipe right'));drag(253,192,cue('Swipe left')?108:365,196);break
 case 109:
  click();until(miss);until(()=>cue('Hold to spring'));s.tap(210,221);until(()=>cue('Release!'));s.up(210,221);until(()=>cue('Tap to tuck'));click();break
 case 110:{
  click();until(miss);let held=false
  for(let i=0;i<230&&!hit();i++){
   tick();let wake=s.rects.find(d=>d[0]===121&&d[2]===9&&d[3]===5&&d[4]===M),sun=s.dots.find(d=>d[2]===17&&d[3]===Y&&d[0]>120)
   if(!sun||!wake)continue
   const delta=wake[1]-6-sun[1]
   if(delta>8&&!held){s.tap(152,214);held=true}
   if(delta<-8&&held){s.up(152,214);held=false}
  }
  break}
 case 111:
  click(419,121);until(miss);tick(30);click(419,121);until(()=>cue('Catch!'));click();break
 case 112:{
  click(124,130);until(miss);tick(28);const open=s.rects.find(d=>d[1]===144&&d[2]===9&&d[4]===M)
  click(open[0],146);tick(4);s.tap(439,317);break}
 case 113:
  click();until(miss);tick(23);drag(200,160,254,246);break
 case 114:
  click(523,162);until(miss);drag(110,121,112,198);break
 case 115:
  click(470,250);until(miss);tick(22);click(150,137);break
 case 116:
  click(157,294);until(miss);until(()=>cue('Pass to gold'));click(159,136);break
 case 117:
  click(420,146);until(miss);tick(20);click(187,166);break
 case 118:
  click();until(miss);until(()=>cue('Hold now'));s.tap(190,245);until(()=>cue('Release!'));s.up(190,245);break
 case 119:
  for(let i=0;i<5;i++)click(448,314)
  until(miss);tick(26);click(157,317);break
 case 120:
  click(414,322);until(miss);s.tap(111,279);for(let [i,x,y] of s.words.slice(1,5))s.move(x,y);s.up(478,183);break
 case 121:
  click(301,224);until(miss);tick(20)
  for(let [x,y] of [[193,119],[378,140],[515,243]]){click(x,y);tick(28)}
  break
 case 122:
  click();tick(7);click();until(miss);until(()=>cue('Jump now'));tick(3);click();break
 case 123:
  s.tap(420,329);until(miss);s.move(176,330);break
 case 124:{
  click(418,190);until(miss);tick(7)
  const dots=s.dots.filter(d=>d[2]===4&&d[3]===Y),mid=k=>dots.reduce((sum,d)=>sum+d[k],0)/dots.length
  drag(198,185,mid(0),mid(1));break}
 case 125:
  click(76,159);tick(9);click(231,179);until(miss);click(76,159);break
 }
 until(hit);assert(miss(),id+' should show feedback for the missed attempt')
}
for(let id=106;id<126;id++){
 if(process.argv[2]&&!process.argv.slice(2).includes(String(id)))continue
 recovery(id)
}
if(!process.argv[2])console.log('All 20 missed attempts recovered without resetting.')

}

// Workshop
{
const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const engine=source()
const merged=engine.includes("title:'The last dumpling'")
const compiled=engine
const app=make(compiled,true),logic=make(compiled)
const first=app.games.findIndex(g=>g.title==='The last dumpling')
assert.equal(first,merged?126:106,'Workshop starts at the expected position')
const games=app.games.slice(first,first+20)
assert.equal(games.length,20)
assert.equal(games.at(-1).title,'The midnight wok')
const mint='#9bf3d0',milk='#fff6d8'
const ids=process.argv.slice(2).map(Number)
const solvers={
  126({s,easy,tap,frame}){
    const order=[0,2,0,1,2,0],speed=easy?75:97
    const bands=[[0,1,0,1,0,1,1,0],[2,0,0,2,0,2,0,2]]
    let displacement=0,next=0,after=0
    for(let f=0;f<1000&&!s.wins;f++){
      const score=Number((s.hud.match(/^(?:Caught it! )?(\d+)/)||[])[1]||0)
      const rate=speed+(easy?3:7)*score
      if(next<6&&s.t>after){
        const p=displacement+.12*rate
        for(let row=0;row<2;row++){
          const m=(row? p-160:58-p)/110,idx=(Math.round(m)+80)%8
          if(Math.abs(m-Math.round(m))<.089&&bands[row][idx]===order[next]){
            tap(298,row?270:135);next++;after=s.t+.88;break
          }
        }
      }
      displacement+=rate*frame
      s.frame(frame)
    }
  },
  127({s,frame}){
    let on=true;s.tap(460,239)
    for(let i=0;i<1500&&!s.wins;i++){
      s.frame(frame)
      const [a,,w]=s.rects.find(([x,y,w,h,c])=>c===mint&&y===316&&h===20)
      const v=s.rects.find(([x,y,w,h,c])=>c===milk&&y===306&&w===4&&h===37)[0]+2
      const target=a+w/2
      if(on&&v<target-.19*w){s.up(460,239);on=false}
      else if(!on&&v>target+.19*w){s.tap(460,239);on=true}
    }
  },
  128({s,tap,wait}){
    tap(88,283);wait(.32)
    assert.match(s.hud,/crosses/)
    for(const row of [[2,0,1,3],[3,1,4,2,0],[2,5,0,4,3,1]]){
      for(const j of row){tap(88,184+(j-(row.length-1)/2)*(row.length===4?66:51));wait(.62)}
    }
  },
  129({s,easy,frame,tap}){
    // Aim for the center of the drawn mint rails at each change of direction.
    let elapsed=-2
    for(let i=0;i<1300&&!s.wins;i++){
      const target=s.rects.find(([x,y,w,h,c])=>w===4&&h===27&&c===mint)
      if(target&&s.t-elapsed>.72){tap(300,208);elapsed=s.t}
      s.frame(frame)
    }
  },
  130({s,tap,frame}){
    tap(144,132)
    assert.match(s.hud,/coals/)
    for(const x of [136,300,464]){
      s.tap(x===136?300:x-164,294).move(x,294).up(x,294)
      for(let flip=0;flip<2;flip++){
        s.frame(frame)
        for(let i=0;i<500&&!s.wins;i++){
          const ready=s.rects.find(([a,b,w,h,c])=>a===x-61&&b===52&&c===mint)
          if(ready){tap(x,156);break}
          s.frame(frame)
        }
      }
    }
  },
  131({s,tap,wait}){
    tap(168,132);assert.match(s.hud,/bigger/)
    for(const loaf of [
      [[269,209],[405,158],[168,132],[398,259]],
      [[318,211],[174,228],[400,111],[246,117],[425,248]],
      [[440,191],[219,119],[304,239],[172,220],[329,131],[233,276]]
    ]){
      for(const p of loaf){tap(...p);wait(.47)}
      wait(1.03)
    }
  },
  132({s,drag,wait}){
    drag(85,218,494,132,.29)
    assert.match(s.hud,/splash/)
    wait(1)
    for(const [x,y,a,b] of [[85,218,494,132],[493,252,91,106],[80,111,509,248]]){
      drag(x,y,a,b,3.55);wait(1)
    }
  },
  133({s,tap,wait}){
    const xy=i=>[74+i%7*75,81+Math.floor(i/7)*74]
    tap(...xy(0));assert.match(s.hud,/three/)
    for(const chain of [[0,1,2,9],[4,5,6],[7,14,21],[8,15,16,23],[11,12,19],[13,20,27,26],[24,17,18]]){
      s.tap(...xy(chain[0]))
      for(const i of chain.slice(1)){s.move(...xy(i));wait(.19)}
      s.up(...xy(chain.at(-1)))
      wait(.62)
    }
  },
  134({s,tap,wait}){
    const choose=v=>tap(470,69+75*(v-1))
    const place=i=>tap(126+65*(i%4)+(i%4>=2?10:0),77+65*Math.floor(i/4)+(i>=8?10:0))
    choose(1);place(0);assert.match(s.hud,/already/)
    for(const board of [
      [[0,4],[2,2],[7,1],[9,2],[14,1]],
      [[1,4],[3,3],[4,1],[9,2],[10,4],[12,4],[15,2]]
    ]){
      for(const [i,v] of board){choose(v);wait(.26);place(i);wait(.38)}
      wait(.98)
    }
  },
  135({s,tap,wait}){
    for(const batch of [[300],[110,338],[148,224,376]]){
      for(const x of batch){tap(x,300);wait(.63)}
      wait(1)
    }
  },
  136({s,frame,tap}){
    let last=-1
    for(let f=0;f<1800&&!s.wins;f++){
      const free=s.dots.some(([x,y,r,c])=>r===15&&c==='#294156'&&Math.abs(x-300)<8&&y>252)
      if(free&&s.t-last>.25){tap(302,311);last=s.t}
      s.frame(frame)
    }
  },
  137({s,tap,wait}){
    for(const [v,ids] of [[1,[0,4]],[3,[1,3,5]],[2,[8,10]],[0,[7,9,11]]]){
      tap(476,66+77*v);wait(.31)
      for(const i of ids){
        const a=(i%6+(i>=6?.5:0))*Math.PI/3-Math.PI/2,r=i<6?70:127
        tap(221+r*Math.cos(a),181+r*Math.sin(a));wait(.42)
      }
    }
  },
  138({s,drag,wait}){
    const wicks=[[60,249],[157,96],[252,230],[349,112],[449,235],[543,120]]
    drag(60,249,156,258,.39);wait(.48)
    for(let i=0;i<5;i++){
      const [x,y]=wicks[i],[a,b]=wicks[i+1],c=(x+a)/2
      s.tap(x,y);s.move(c-20,170);wait(.46)
      s.move(c+20,170);wait(.46);s.up(a,b);wait(.37)
    }
  },
  139({drag,wait}){
    for(const heights of [[147,68],[135,139],[127,90],[144,124]]){
      for(const h of heights){drag(240,276,240,276-h,.44);wait(.55)}
      wait(.54)
    }
  },
  140({s,tap,drag,wait}){
    drag(96,299,494,299,.63)
    assert.match(s.hud,/marked/)
    let prev='00000',forward=true
    for(const row of ['01010','11011','10101','10001','00100']){
      for(let j=0;j<5;j++)if(row[j]!==prev[j]){tap(172+64*j,117);wait(.48)}
      drag(forward?96:504,299,forward?504:96,299,.69);wait(.65)
      prev=row;forward=!forward
    }
  },
  141({s,tap,drag,wait}){
    tap(490,241);assert.match(s.hud,/heart/)
    for(const [x,y,r] of [[176,152,1],[288,223,2],[208,230,3]]){
      for(let i=0;i<r;i++){tap(490,151);wait(.4)}
      drag(x,y,232,187,.52);wait(.35);tap(492,243);wait(1.28)
    }
  },
  142({drag,wait}){
    for(const offsets of [[1,0,3,1],[3,1,2,4]]){
      for(let i=0;i<4;i++){
        const dir=offsets[i]>2?1:-1,y=86+65*i
        while(offsets[i]){
          drag(205,y,205+95*dir,y,.38);wait(.34)
          offsets[i]=(offsets[i]+dir+5)%5
          if(i<3)offsets[i+1]=(offsets[i+1]+dir+5)%5
        }
      }
      wait(1)
    }
  },
  143({s,tap,wait,drag}){
    for(const [j,ids] of [[0,[0,1,2]],[1,[0,1,2,4]],[2,[0,1,3,5,6,7]]]){
      const m=j===2?8:6
      for(const i of ids){tap(300+(i-(m-1)/2)*(m===8?66:87),300);wait(.53)}
      drag(308,239,308,103,.56)
      wait(.98)
    }
  },
  144({s,drag,wait}){
    const moves=[[-100,0],[0,-110],[-100,0],[0,103],[-110,0],[97,0],[0,98]]
    for(let n=0;n<50&&!s.wins;n++){
      const [u,v]=moves[n%moves.length]
      drag(205,175,205+u,175+v,.26);wait(.32)
    }
  },
  145({s,drag,wait}){
    drag(156,216,150,214,.33)
    assert.match(s.hud,/diagonally/)
    for(const [x,y] of [[457,249],[515,218],[404,197]]){
      const speed=175+117*1.63
      const dt=(speed+Math.sqrt(speed*speed+2*603*(y-215)))/603
      const dx=((x-161)/dt-118)/2.295
      drag(161,207,161-dx,324,.68);wait(2.38)
    }
  }
}
// Mirror the public coach clock. Each script must show progress before it loops,
// with every gesture handled, no misses and no accidental win.
function rehearsal(g,dt){
  const s=logic.run(g.id)
  let waiting=false,cursor=0
  while(s.t<6.25){
    s.frame(dt)
    if(!g.demo[cursor])continue
    let [time,x,y,endX,endY,duration]=g.demo[cursor]
    const elapsed=s.t-time
    if(elapsed<0)continue
    if(!waiting){s.tap(x,y);waiting=true}
    if(duration){
      const fraction=Math.min(1,elapsed/duration)
      x+=(endX-x)*fraction;y+=(endY-y)*fraction
      s.move(x,y)
    }
    if(elapsed>=(duration||.055)){s.up(x,y);waiting=false;cursor++}
  }
  assert.equal(cursor,g.demo.length,'Incomplete demonstration')
  assert(s.fx.length>0,'Demonstration made no progress')
  assert(!s.tones.some(([note])=>note===43),'Miss in demonstration')
  assert.equal(s.wins,0,'Demonstration completed the whole game')
}
// Guard against hands-off wins, holding the center and repeatedly tapping the same spot.
// Random taps exercise arbitrary locations without turning into successful drags.
function misuse(g){
  const dt=1/20
  let seed=7927+g.id-first
  const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
  for(const mode of ['idle','hold',4,10,'scatter']){
    const s=logic.run(g.id).frame(0)
    if(mode==='hold')s.tap(300,180)
    for(let i=0;i<24/dt&&!s.wins;i++){
      if(mode==='scatter'&&i%3===0){
        const x=random()*600,y=random()*360
        s.tap(x,y).up(x,y)
      }
      if(typeof mode==='number'&&i%mode===0)s.tap(300,288).up(300,288)
      s.frame(dt)
    }
    assert.equal(s.wins,0,'Unintended win under '+mode)
  }
}
let failures=0,wins=0,rehearsals=0,guards=0
for(const [i,g] of games.entries()){
  const id=i+126
  if(ids.length&&!ids.includes(id))continue
  const results=[]
  try{
    assert.equal(g.art.length<=16,true)
    assert(g.art.every(row=>row.length===g.art[0].length&&row.length<=16))
    assert(app.charmDesign(app.badgeSymbol(g.id)))
    assert.equal(app.rank({body:g.example,place:'',feel:-1},0,[]).choice,g.id)
    for(const dt of [1/60,1/24,.049]){rehearsal(g,dt);rehearsals++}
    misuse(g);guards+=5
  }catch(e){failures++;console.error(id,g.title,e.message)}
  for(const [fps,easy] of [[60,false],[24,false],[30,true]]){
    const s=app.run(g,easy)
    const frame=1/fps
    const tick=(n=1)=>{for(let i=0;i<n&&!s.wins;i++)s.frame(frame)}
    const wait=t=>tick(Math.round(t*fps))
    const tap=(x,y)=>s.tap(x,y).up(x,y)
    function drag(x,y,a,b,duration=.6){
      const n=Math.max(1,Math.round(duration*fps))
      s.tap(x,y)
      for(let i=1;i<=n&&!s.wins;i++){s.move(x+(a-x)*i/n,y+(b-y)*i/n);tick()}
      if(!s.wins)s.up(a,b)
    }
    try {
      s.frame(0)
      solvers[id]({s,easy,frame,tick,tap,wait,drag})
      wait(1.65)
      assert.equal(s.wins,1,'Expected a win after '+s.t.toFixed(2)+'s. HUD '+s.hud)
      // One last paused draw must neither fail nor award a second win.
      s.frame(0)
      assert.equal(s.wins,1)
      results.push(s.t.toFixed(2))
      wins++
    }catch(e){failures++;console.error(id,g.title,fps,easy,e.message,s.hud)}
  }
  console.log(id,g.title,results.join(' / '))
}
console.log(wins+' winning paths, '+rehearsals+' demo runs, '+guards+' idle and tapping checks, '+failures+' failures')
if(failures)process.exitCode=1

}

// Journeys
{
const fs = require('node:fs')
const assert = require('node:assert/strict')
const path = require('node:path')
const engine = source()
const app = make(engine,true)
const offset = app.games.findIndex(game=>game.title==='Side by side')
assert.ok(offset>=106)
let s, fps, gentle
const wait = seconds=>s.wait(seconds,fps)
const tap = (x,y,seconds=.34)=>{s.tap(x,y);s.up(x,y);wait(seconds)}
const drag = (x,y,X,Y,seconds=.48)=>{
  const frames=Math.max(1,Math.round(fps*seconds))
  s.tap(x,y)
  for(let i=1;i<=frames&&!s.wins;i++){
    const u=i/frames
    s.move(x+(X-x)*u,y+(Y-y)*u)
    s.frame(1/fps)
  }
  s.up(X,Y)
}
// Mirror the real coach's gesture timing without importing the DOM player.
const checkDemo = (game,fps) => {
 const test=app.run(game)
 let step=0,pressed=false
 for(let i=0;i<fps*6.2;i++){
  test.frame(1/fps)
  const v=game.demo[step]
  if(v){
   let [at,x,y,X,Y,d]=v,elapsed=test.t-at
   if(elapsed>=0&&!pressed){test.tap(x,y);pressed=true}
   if(pressed&&d){
    const u=Math.min(1,elapsed/d)
    x+=u*(X-x);y+=u*(Y-y);test.move(x,y)
   }
   if(pressed&&elapsed>=(d||.055)){test.up(x,y);pressed=false;step++}
  }
 }
 assert.equal(step,game.demo.length,'Each demo gesture must finish')
 assert.ok(!test.fx.some(f=>f[2]==='#ff9276'),'Coach used a wrong move at '+fps+'fps')
 assert.ok(test.fx.some(f=>f[2]==='#81f3ce'),'Coach should show one successful action at '+fps+'fps')
 assert.equal(test.wins,0,'Coach should leave part of the puzzle to solve')
}
const plans = [
 // Train seat pairs. First pair selected twice unselects the anchor.
 ()=>{
  const seat=i=>tap(104+88*(i%4),95+85*Math.floor(i/4))
  seat(0);seat(0)
  for(const car of [[0,1,2,6,4,5,3,7,9,10],[0,4,8,9,1,5,10,11,3,7]]){
   for(const i of car)seat(i)
   wait(.85)
  }
 },
 // Use the speed readout alone to chase the sign. Release to slow.
 ()=>{
  let held=false
  for(let i=0;i<fps*42&&!s.wins;i++){
   const read=x=>s.words.find(w=>w[1]===x)?.[0]
   const speed=+read(406),n=parseInt(read(510))
   const target=[65,33,75,47,29,69][n]
   if(!held&&speed<target-5){s.tap(478,304);held=true}
   if(held&&speed>target+5){s.up(478,304);held=false}
   s.frame(1/fps)
  }
 },
 // One wrong dispatch and a complete opening/closing cycle.
 ()=>{
  tap(104,150)
  let up=false
  for(let v of [2,0,1,2,1,2]){
   if(up!==(v===2)){tap(300,315,.86);up=!up}
   tap(...[[104,157],[496,157],[300,242]][v],1.51)
  }
 },
 // Routes found by breadth-first search on the paired positions.
 ()=>{
  for(const route of [[3,1,1,1,3,2,2,2,3],[2,2,2,1,0,1,0,1,0,2,0]]){
   for(const i of route)tap(142+80*i,317,.35)
   wait(.9)
  }
 },
 // Release as soon as the portrait light enters amber.
 ()=>{
  let holding=false
  for(let i=0;i<fps*33&&!s.wins;i++){
   const go=s.words.some(w=>['Hold to tiptoe','Tiptoe'].includes(w[0]))
   if(go&&!holding)s.tap(295,307)
   if(!go&&holding)s.up(295,307)
   holding=go;s.frame(1/fps)
  }
 },
 ()=>{
  tap(411,303,1.3)
  // An emblem mix-up follows the first match. Later cards vary each time.
  for(let i=0;i<8;i++){
   const pair=y=>s.words.filter(w=>w[2]===y).map(w=>w[0])
   const mismatch=y=>{const vals=pair(y);assert.equal(vals.length,2);return vals[0]!==vals[1]}
   const row=i===1?118:mismatch(171)?171:mismatch(211)?211:0
   if(row){
    tap(414,306)
    if(i===1)tap(474,171,.97)  // Check recovery from choosing the wrong field.
    tap(474,row,.92)
   }else tap(186,306,.92)
  }
 },
 // Wait for each chimney and correct the parcel drift with a fingertip.
 ()=>{
  for(const x of [225,525,75,375]){
   let timeout=0
   while(Math.abs(300+231*Math.sin(-.95+s.t*(gentle?.62:.88))-x)>84&&++timeout<fps*11)s.frame(1/fps)
   assert.ok(timeout<fps*11,'balloon reached chimney')
   s.tap(x,212);wait(gentle?2.58:2.22);s.up(x,212);wait(.85)
  }
 },
 ()=>{
  const island=i=>tap(...[[51,154],[171,68],[171,242],[300,154],[429,68],[429,242],[549,154]][i],.68)
  island(1);tap(100,315)
  for(const route of [[1,3,5,6],[2,3,4,5,6],[2,1,3,4,5,6]]){
   for(const i of route)island(i)
   wait(.91)
  }
 },
 ()=>{
  tap(44,171,.78)
  for(const signal of [[0,1],[2,0],[1,2],[0,0],[2,1],[0,2]]){
   signal.forEach((k,a)=>tap(150+(a?1:-1)*(k===1?106:75),171+(k-1)*73))
   wait(.76)
  }
 },
 ()=>{
  s.tap(53,273)
  for(const [x,y] of [[77,67],[263,60],[292,166],[155,202],[247,294],[439,293],[525,177],[461,58]]){
   s.move(x,y);wait(1.65)
  }
  s.up(461,58)
 },
 ()=>{
  s.tap(300,305)
  for(const v of [.61,-.50,.73,-.73,.34]){
   const x=300-v*207
   s.move(x,305)
   const current=parseInt(s.words.find(w=>w[1]===89)[0])
   let timeout=0
   while(!s.wins&&parseInt(s.words.find(w=>w[1]===89)[0])<current+2&&timeout++<fps*4)s.frame(1/fps)
  }
  s.up(300,305)
 },
 ()=>{
  for(const [level,anchors] of [[0,[0,3,4,6]],[1,[0,1,7,8]]]){
   anchors.forEach((n,i)=>{
    tap(404+i%2*115,107+116*Math.floor(i/2))
    tap(73+70*(n%4),(level===0?112:74)+Math.floor(n/4)*70)
   })
   wait(.88)
  }
 },
 ()=>{
  let heading=0
  for(const d of [0,0,0,1,1,2,1,2,3,3,3,0,0,1,1]){
   const i=(d-heading+5)%4;tap(89+i*141,315,.65);heading=d
  }
 },
 ()=>{
  for(const key of [25,5,18]){
   tap(89,78,.62);tap(89+6*70,78,.62);tap(89+(key%7)*70,78+Math.floor(key/7)*72,1.2)
  }
 },
 ()=>{
  for(const count of [2,-3,-3,-3]){
   for(let i=0;i<Math.abs(count);i++)drag(300,220,300-206*Math.sign(count),220,.46)
   tap(361,244,.99)
  }
 },
 ()=>{
  tap(75,223);tap(76,315)
  ;[1,0,0,0,1,0].forEach((k,i)=>tap(75+i*90,129+k*94,.61));wait(.96)
 },
 ()=>{
  for(const [angle,zoom] of [[-Math.PI/2,1.27],[.97,.69],[-2.3,1.16]]){
   s.tap(386,178)
   for(let i=1;i<=fps;i++){const a=angle*i/fps;s.move(245+141*Math.cos(a),178+141*Math.sin(a));s.frame(1/fps)}
   s.up(245,178)
   drag(503,178,503,178-(zoom-1)*240,.66);wait(1.38)
  }
 },
 ()=>{
  tap(486,186,.65)
  for(const pick of [[0,0,1],[2,0,0,1],[2,0,2,1,1]]){
   for(const i of pick)tap(114+i*186,180,.57)
   wait(.96)
  }
 },
 ()=>{
  const drive=(input,meters)=>{s.tap(91+139*input,305);wait(meters/(gentle?70:91));s.up(91+139*input,305)}
  tap(290,27)
  assert.ok(s.words.some(([label])=>label==='Hide route'))
  drive(1,407);wait(1)
  drive(1,254);drive(0,77*Math.PI/4);drive(1,109);wait(1)
  drive(2,77*.75);drive(1,76);drive(0,77*.75);drive(1,251);wait(1)
 },
 ()=>{
  for(const row of [[[0,4]],[[0,5],[1,2],[1,4]],[[0,1]]]){
   for(const [a,b] of row){tap(110+a*76,222);tap(110+b*76,222,.6)}
   wait(1.2)
  }
 }
]
assert.equal(plans.length,20)
for(const [i,play] of plans.entries()){
 const game=app.games[offset+i],times=[]
 try{
  assert.ok(game.demo.length)
  assert.equal(app.rank({place:'',feel:-1,body:game.example},0,[]).choice,game.id)
  assert.ok(app.charmDesign(app.badgeSymbol(game.id)), 'icon')
  assert.ok(game.art.length<=16 && game.art.every(line=>line.length<=16 && /^[.klvabcdw*ieyzorhRDPpuMmtsjBCfFngGAq]+$/.test(line)),'icon size or color')
  assert.equal(game.group,1)
  assert.equal(game.timed!==false,[147,150,152,155,156,164].includes(i+146))
  for(const step of game.demo){
   assert.ok([3,6].includes(step.length) && step.every(Number.isFinite))
   for(let p=1;p<step.length-1;p+=2)assert.ok(step[p]>=0&&step[p]<=600&&step[p+1]>=0&&step[p+1]<=360)
  }
  for(const rate of [20,30,60])checkDemo(game,rate)
  for(const easy of [false,true]){
   const hold=app.run(game,easy).frame(0).tap(300,190)
   hold.wait(32,20)
   assert.equal(hold.wins,0,'Single hold must not be enough')
   if(i===5){
    const spam=app.run(game,easy).frame(0)
    for(let k=0;k<140;k++){
     const x=k%2?145:455
     spam.tap(x,280).up(x,280).wait(.25,20)
    }
    assert.equal(spam.wins,0,'Alternating the two controls must not solve a customs queue')
   }
  }
  for(const test of [[60,false],[20,false],[30,true]]){
   ;[fps,gentle]=test
   s=app.run(game,gentle)
   s.frame(0)
   // No progress on a paused simulation.
   const start=s.hud
   for(let f=0;f<5;f++)s.frame(0)
   assert.equal(s.hud,start);assert.equal(s.wins,0)
   play()
   assert.equal(s.wins,1,'Expected a single win at '+fps+'fps. HUD reported '+s.hud)
   assert.ok(s.fx.length>0&&s.tones.length>0)
   times.push(s.t.toFixed(1))
  }
  console.log(146+i,game.title,times.join(' / ')+' s')
 }catch(e){console.error('Failed',146+i,game.title,e.stack);process.exitCode=1}
}

}

// Wildflowers
{
const assert = require('node:assert/strict')
const path = require('node:path')
const app = load()
const first = app.games.findIndex(g=>g.title==='Blink twice for me')
assert.equal(first,166)
const games = app.games.slice(first,first+20)
assert.equal(games.length,20)
assert.equal(new Set(games.map(g=>g.title)).size,20)
const option = process.argv[2]
const requested = option ? option.split(',').map(Number) : []
const maxWait=15
function play(i,easy,fps){
 const game = games[i], sim = app.run(game,easy)
 const wait=seconds=>sim.wait(seconds,fps)
 const press=(x,y)=>{sim.tap(x,y).up(x,y)}
 function stroke(points,total=.36){
  sim.tap(...points[0])
  const n=Math.max(1,Math.round(total*fps/(points.length-1)))
  for(let j=1;j<points.length;j++){
   const a=points[j-1],b=points[j]
   for(let k=1;k<=n;k++){
    const f=k/n
    sim.move(a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])).frame(1/fps)
   }
  }
  sim.up(...points[points.length-1])
 }
 const drag=(x,y,p,q,duration)=>stroke([[x,y],[p,q]],duration)
 const tickUntil=(predicate,limit=maxWait)=>{
  const t=sim.t
  while(!predicate()&&sim.t<t+limit&&!sim.wins)sim.frame(1/fps)
  assert(predicate(),'Timed out at '+sim.t+'s with '+sim.hud)
 }
 function rejects(action,message){
  const prev=sim.fx.length
  action()
  assert.match(sim.hud,message)
  assert.equal(sim.fx.length,prev,'Invalid play scored')
  assert.equal(sim.wins,0)
 }
 sim.frame(0)
 assert.equal(sim.wins,0)
 switch(i+166){
 case 166:{
  const bug=i=>press(111+i%3*189,105+Math.floor(i/3)*139)
  bug(0)
  rejects(()=>bug(1),/Out of step/)
  wait(.72)
  for(const j of [4,1,5,2,3]){bug(j);wait(.14)}
  wait(1.12)
  for(const j of [0,5,1,3,2,4]){bug(j);wait(.14)}
  break
 }
 case 167:{
  rejects(()=>drag(130,125,355,125),/Slope/)
  for(let [source,target,top,bottom] of [[130,358,120,222],[464,190,120,222],[237,510,163,233],[423,85,102,168]]){
   if(source===237||source===423)rejects(()=>drag(source,120,target,222,.35),/vine/)
   drag(source,top,target,bottom,.65)
   wait(1.36)
  }
  break
 }
 case 168:{
  const duck=i=>press(96+i%7*68,54+Math.floor(i/7)*65)
  duck(15)
  press(93,324)
  duck(7)
  press(508,324)
  rejects(()=>duck(16),/one square/)
  for(const j of [7,8,9,16,15,22,23,24,25,18,11,4,5,12,13,20,27]){duck(j);wait(.12)}
  break
 }
 case 169:{
  press(300,180)
  let ring=1
  for(let [k,r] of [1,0,1,1,0,1,0,0].entries()){
   if(ring!==r){press(300,180);ring=r}
   tickUntil(()=>sim.fx.length===k+1,3.3)
  }
  break
 }
 case 170:{
  const fruit=i=>press(105+i%4*130,85+Math.floor(i/4)*184)
  rejects(()=>fruit(0),/bat/)
  press(300,176);wait(.88)
  rejects(()=>fruit(1),/Thorns/)
  wait(.61)
  for(let row of [[0,3,5],[1,4,7],[0,2,6]]){
   press(300,176);wait(.89)
   for(const j of row){fruit(j);wait(.12)}
   wait(1)
  }
  break
 }
 case 171:{
  for(const a of [-.72,.42,-1.21,.94,-.34]){
   press(300+108*Math.cos(a),177+108*Math.sin(a))
   wait(2.69)
  }
  break
 }
 case 172:{
  rejects(()=>stroke([[152,80],[152,235]]),/bigger/)
  rejects(()=>stroke([[88,84],[300,276]]),/corners/)
  const signs=[[[0,0],[.5,1],[1,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,1],[.5,0],[1,1],[0,1]],[[0,1],[0,0],[.5,.64],[1,0],[1,1]]]
  for(let [k,sign] of signs.entries()){
   // Different sizes and small corner errors exercise the shape comparison.
   stroke(sign.map(([x,y],n)=>[88+(134+33*k)*x+n%2*8,63+(107+41*k)*y+(n+1)%2*5]),.87)
   wait(.98)
  }
  break
 }
 case 173:{
  rejects(()=>press(470,154),/large crystal/)
  for(const spec of [[1,1,2],[3,2,1],[2,3,3]]){
   for(const [j,n] of spec.entries())for(let k=0;k<n;k++){press(184,133-j*46);wait(.12)}
   wait(1.09)
  }
  break
 }
 case 174:{
  const snail=j=>press(147.5+j%6*61,60+Math.floor(j/6)*60)
  snail(13);press(57,267);snail(13);press(543,267)
  rejects(()=>snail(6),/blocked/)
  // Shortest routes found by a separate breadth-first search over legal pushes.
  for(const route of [[13,19,20,14,15,21,22,16],[9,10,16,15,14,13,7,1,2,3],[18,19,20,14,8,14,15,21,22,16,10,4,3,2,3,9]]){
   press(57,177);assert.match(sim.hud,/green corners/)
   for(let j of route){snail(j);wait(.09)}
   wait(1.05)
  }
  break
 }
 case 175:{
  rejects(()=>press(106,161),/Pick/)
  for(const distances of [[3],[3,2],[2,4,3]]){
   for(let [i,d] of distances.entries())drag(300+105*(i-(distances.length-1)/2),290,300+57*d,178,.54)
   wait(1.29)
  }
  break
 }
 case 176:{
  // Swing through a pair, wait for each incoming pair to get on screen, swipe again.
  drag(46,95,208,116,.16)
  for(let [k,[cx,vx]] of [[413,-18],[274,13],[432,-13],[149,15],[109,14]].entries()){
   tickUntil(()=>sim.t>=1.27*(k+1)+1.14,4)
   const x=cx+1.23*vx,y=-30+(easy?91:130)*1.22
   drag(x-80,y-13,x+80,y+14,.17)
  }
  break
 }
 case 177:{
  const buttons=[[486,125],[550,186],[486,246],[422,186]]
  rejects(()=>press(539,310),/Fill all/)
  press(...buttons[3]);press(430,310)
  for(let cmd of [[0,1],[1,1,0],[0,1,2,1]]){
   for(let n of cmd){press(...buttons[n]);wait(.13)}
   press(539,310);wait(3.86)
  }
  break
 }
 case 178:{
  const hop=(i,n)=>press(300+(i-n)*78,174)
  press(299,309)
  assert.match(sim.hud,/gold ring/)
  hop(1,2);wait(.36);press(113,309)
  rejects(()=>hop(4,2),/opening/)
  for(let row of [[1,3,4,2,0,1,3,2],[2,4,5,3,1,0,2,4,6,5,3,1,2,4,3]]){
   for(let k of row){hop(k,row.length===8?2:3);wait(.32)}
   wait(1.23)
  }
  break
 }
 case 179:{
  rejects(()=>press(108,188),/Cover/)
  // Predict each swimmer's center at release. Avoid the moving spines.
  const reefs=[[183,174,57,.02,132,6],[394,217,66,.54,-142,-43],[289,140,71,-.95,126,13],[335,170,84,.32,-69,-115]]
  for(const [j,[x,y,r,a,dx,dy]] of reefs.entries()){
   let plan
   const f=easy?.56:1
   for(let k=0;k<fps*6&&!plan;k++){
    const t=sim.t+k/fps
    const X=x+Math.sin(t*.94)*f*22,Y=y+Math.sin(t*1.15+j)*f*15
    const halo=7+k/fps*(easy?65:79)
    const d=Math.hypot(X-x-dx-f*22*Math.sin(t*1.26),Y-y-dy-f*24*Math.cos(t*1.58))
    if(halo>r+f*12*Math.sin(t*1.35)+2&&d>halo+22)plan=[X,Y,k/fps]
   }
   assert(plan,'Could not intercept a pair')
   sim.tap(plan[0],plan[1]);wait(plan[2]);sim.up(plan[0],plan[1])
   wait(1.14)
  }
  break
 }
 case 180:{
  const shift=k=>k<3?press(226+76*k,44):press(153,115+76*(k-3))
  shift(4);press(511,203);shift(3);press(511,282)
  rejects(()=>press(302,192),/arrow/)
  for(let path of [[1,0],[2,4,1],[3,1,5,2]]){
   press(511,132);assert.match(sim.hud,/gold border/)
   for(let k of path){shift(k);wait(.24);shift(k);wait(.24)}
   wait(1.08)
  }
  break
 }
 case 181:{
  rejects(()=>press(541,65+77*3),/different fox/)
  wait(.66)
  for(let d of [0,2,3,1,2]){press(541,65+77*d);wait(1.14)}
  break
 }
 case 182:{
  for(let [i,angle] of [-.992,-.64,-.877].entries()){
   const x=65+181*Math.cos(angle),y=270+181*Math.sin(angle)
   sim.tap(x,y)
   tickUntil(()=>sim.fx.length===i+1,6)
   sim.up(x,y);wait(.96)
  }
  break
 }
 case 183:{
  rejects(()=>drag(110,170,129,176),/longer/)
  for(let fence of [[300,70,300,309],[70,88,530,272],[377,70,179,290],[70,298,530,96]]){
   drag(...fence,.49)
   wait(1.08)
  }
  break
 }
 case 184:{
  const x=i=>61.5+9*i,y=j=>44.5+9*j
  drag(x(13),y(4),x(13),y(14));press(479,20)
  for(let [a,b] of [[13,28],[39,22],[11,29]]){
   if(easy)drag(x(b),y(29),x(a),y(3),1.2)
   else drag(x(a),y(3),x(b),y(29),.94)
   wait(3.54)
  }
  break
 }
 case 185:{
  // The same feedback note that accompanies the green trajectory is the release cue.
  for(let i=0;i<5;i++){
   const seen=sim.tones.length
   sim.tap(302,178)
   tickUntil(()=>sim.tones.slice(seen).some(a=>a[0]===80),10)
   wait(.12);sim.up(302,178)
   tickUntil(()=>sim.fx.length===i+1,3)
   wait(.43)
  }
  break
 }
 }
 wait(.83)
 assert.equal(sim.wins,1,game.title+' did not finish at '+sim.t+'s. '+sim.hud)
 const n=sim.fx.length
 sim.tap(220,95).move(379,175).up(379,175).frame(.04).frame(.04)
 assert.equal(sim.wins,1,'Win fired twice')
 assert.equal(sim.fx.length,n,'Took an input after winning')
 return sim.t
}
// Replay the on-screen coach, including the dragon's multi-point stroke.
function demo(i,fps=30){
 const sim=app.run(games[i]),events=games[i].demo
 let k=0,pending=false
 while(sim.t<3.41){
  sim.frame(1/fps)
  const event=events[k]
  if(!event)continue
  let [start,x,y,a,b,d,via=[]]=event
  const dt=sim.t-start
  if(dt<0)continue
  if(!pending){sim.tap(x,y);pending=true}
  if(d){
   const pts=[[x,y],...via,[a,b]],f=Math.min(1,dt/d)*(pts.length-1),j=Math.min(pts.length-2,Math.floor(f)),u=f-j
   x=pts[j][0]*(1-u)+pts[j+1][0]*u
   y=pts[j][1]*(1-u)+pts[j+1][1]*u
   sim.move(x,y)
  }
  if(dt>=(d||.055)){sim.up(x,y);k++;pending=false}
 }
 return sim
}
function safety(i){
 const s=demo(i)
 assert(s.tones.length||s.fx.length,'Coach did not interact')
 assert(!s.tones.some(a=>a[0]===48),'Coach made a mistake in '+games[i].title)
 s.wait(2,20)
 assert.equal(s.wins,0,'Coach won the whole game')
 const paused=app.run(games[i])
 paused.frame(0).wait(6,20)
 for(let j=0;j<30;j++)paused.frame(0)
 assert.equal(paused.wins,0,'Idle or paused game advanced')
 assert.equal(paused.fx.length,0,'No points without a player')
 if([169,176,185].includes(i+166)){
  // Blind repeated taps or endless swipes must not solve timed games.
  const abuse=app.run(games[i])
  for(let j=0;j<900;j++){
   if(i===10){
    const x=300+220*Math.sin(j/8),y=180+135*Math.cos(j/4)
    if(j%132===0)abuse.tap(x,y)
    else if(j%132===131)abuse.up(x,y)
    else abuse.move(x,y)
   }else if(j%15===0)abuse.tap(300,180).up(300,180)
   abuse.frame(1/30)
  }
  assert.equal(abuse.wins,0,'Blind inputs solved '+games[i].title)
 }
}
let errors=0,total=0
for(let i=0;i<20;i++){
 if(requested.length&&!requested.includes(166+i))continue
 const results=[]
 try{safety(i)}catch(err){errors++;console.error(i+166,err.message)}
 for(let [easy,fps] of [[false,30],[true,20],[false,60]]){
  total++
  try{results.push(play(i,easy,fps).toFixed(1))}
  catch(err){errors++;console.error(166+i,games[i].title,{easy,fps},err.stack.split('\n').slice(0,4).join('\n'))}
 }
 console.log(166+i,games[i].title,results.join(' / '))
}
console.log(total+' playthroughs, '+errors+' failures.')
if(errors)process.exitCode=1

}

// Together
{
const path=require('node:path')
const assert=require('node:assert/strict')
const engine=source(),merged=engine.includes("title:'Dancing in socks'")
const code=engine.replace('if(payload){\n d=payload;',`
  const ignore=()=>{}
  rect=dot=oval=line=poly=pilot=pet=star=glow=heart=text=at=ignore
  paintCharm=pixelCharm=()=>true
  if(payload){\n d=payload;`)
const app=load(null,{source:code})
const offset=app.games.findIndex(g=>g.title==='Dancing in socks')
assert.equal(offset,merged?186:106)
const games=app.games.slice(offset,offset+20)
const {sin,cos,PI,round,floor}=Math
assert.equal(games.length,20)
assert.equal(games.at(-1).title,'Ten seconds to midnight')
assert.equal(new Set(games.map(g=>g.title)).size,20)
for(const g of games){
 assert.ok(g.art.length>=7&&g.art.length<=16,g.title+' charm height')
 for(let row of g.art){
  assert.ok(row.length<=16,g.title+' badge width '+row)
  assert.match(row,/^[.klvabcdw*ieyzorhRDPpuMmtsjBCfFngGAq]+$/)
 }
 assert.ok(app.charmDesign(app.badgeSymbol(g.id)))
 assert.equal(app.rank({place:'',body:g.example,feel:-1},0,[]).choice,g.id,g.title+' story match')
}
let n=0
for(let easy of [false,true])for(let fps of [25,60])for(let i=0;i<20;i++){
 const game=games[i],s=app.run(game,easy),id=i+186
 const wait=t=>s.wait(t,fps)
 const tap=(x,y,after=.35)=>{s.tap(x,y);wait(.08);s.up(x,y);wait(after)}
 const drag=(x,y,u,v,duration=.3,after=.28)=>{
  s.tap(x,y)
  const steps=round(fps*duration)
  for(let j=1;j<=steps&&!s.wins;j++){
   s.move(x+(u-x)*j/steps,y+(v-y)*j/steps);s.frame(1/fps)
  }
  s.up(u,v);wait(after)
 }
 const hold=(x,y,duration,after=.45)=>{s.tap(x,y);wait(duration);s.up(x,y);wait(after)}
 const check=msg=>assert.equal(s.wins,0,id+' won early · '+msg)
 s.frame(0);wait(.66);check('idle')
 switch(id){
 case 186:
  drag(200,150,100,150)
  check('wrong way')
  for(const ch of 'RULDLLDRUURDLLR'){
   let ix='RDLU'.indexOf(ch)
   drag(300,185,300+80*cos(ix*PI/2),185+80*sin(ix*PI/2),.4,.42)
  }
  break
 case 187:{
  const levels=[0,1,2,1,-1,-2,0,1,-1,0,2,1,0,-1,1,2]
  s.tap(121,180)
  for(let frame=0;frame<fps*24&&!s.wins;frame++){
   let j=floor(frame/fps*(easy?.99:1.32))
   s.move(118,j===4?75:180-44*(levels[j]??levels[4]));s.frame(1/fps)
  }
  s.up(121,180)
  break
 }
 case 188:
  tap(519,245)
  for(let melody of [[3,2,1,0,1,2],[1,0,2,1,3,2]]){
   melody.forEach((z,j)=>tap(99+67*j,82+z*51,.5));tap(523,245,2)
  }
  break
 case 189:
  hold(143,186,.2)
  ;[.9,1.16,.71,1.33,.93,.71,1.29,1.1].forEach((duration,j)=>hold(143+[0,2,1,0,1,2,1,0][j]*157,186,duration,.58))
  break
 case 190:
  hold(300,228,.95,.72)
  for(const [j,symbol] of Array.from('..-...----.-').entries())hold(282,225,symbol==='-'?.69:.13,j%3===2?1.1:.46)
  break
 case 191:
  tap(348,289)
  for(const side of [0,2,2,0,2,0,0,2,0,2,2,0])drag(108+120*side,288,228,288,.58,.53)
  break
 case 192:
  for(const cuts of [[0,4,8],[1,4,8]]){
   for(const cut of cuts)tap(217+139*sin(cut*PI/6),180-139*cos(cut*PI/6),.61)
   wait(1.2)
  }
  break
 case 193:
  for(const pile of ['32415','361425']){
   let a=[...pile].map(Number)
   const flip=k=>{
    tap(472,311,.54);tap(300+(k-(a.length-1)/2)*82,215,.62)
    a.splice(0,k+1,...a.slice(0,k+1).reverse())
   }
   for(let j=a.length-1;j>0;j--){
    let pos=a.indexOf(j+1);if(pos===j)continue
    if(pos>0)flip(pos)
    flip(j)
   }
   wait(.96)
  }
  break
 case 194:
  tap(94,68);tap(478,295);tap(94,68);tap(204,68)
  for(const i of [1,3,10,14,17])tap(94+i%5*55,68+floor(i/5)*55,.75)
  break
 case 195:
  tap(230,207);tap(132,111)
  for(const i of [1,2,4,6,5,3,7,0]){tap(468,111,.27);tap(90+i%4*140,207+floor(i/4)*87,.64)}
  break
 case 196:
  tap(530,43)
  for(const [limit,turns] of [[3,[3,2,1]],[4,[4,2,1]]]){
   for(const move of turns)tap(300+(move-(limit+1)/2)*85,304,2.02)
  }
  break
 case 197:
  tap(439,159)
  for(const choice of [0,2,1,1,2,0])drag([161,439,300][choice],choice===2?270:125,504,295,.64,1.29)
  break
 case 198:{
  let presses=0
  for(let j=0;j<5&&!s.wins;j++){
   let x=[146,445][j%2];s.tap(x,304)
   for(let t=0;t<fps*4;t++){
    s.frame(1/fps);if(s.hud.includes('Release now'))break
   }
   // A small human reaction delay brings the marble into the middle of the band.
   wait(.107);s.up(x,304);wait(1.24);presses++
  }
  break
 }
 case 199:{
  const levels=[
   [[10,1,20,14,12,23,4],[0,0,0,1,1,0,1],[[1,-1],[4,-2],[0,2],[5,-1],[3,1],[0,1]]],
   [[10,7,3,19,9,22],[0,1,0,1,1,0],[[2,-3],[1,-1],[0,2],[4,-1],[0,1]]]
  ]
  for(let [pieces,dirs,moves] of levels){
   for(let [id,step] of moves){
    tap(478,226,.15)
    let n=pieces[id],x=76+(n%5)*60+(dirs[id]?0:30),y=58+floor(n/5)*60+(dirs[id]?30:0)
    drag(x,y,x+(dirs[id]?0:step*60),y+(dirs[id]?step*60:0),.53,.46)
    pieces[id]+=step*(dirs[id]?5:1)
   }
   wait(.9)
  }
  break
 }
 case 200:{
  let angle=0,v=easy?.27:.56
  for(const [k,sock] of [0,3,1,5,2,6,4,7].entries()){
   let a=angle+sock*PI/4
   drag(207+108*sin(a),183-108*cos(a),492,266,.62,.68)
   angle+=round(.68*fps)/fps*v*(1+(k+1)*.068)
  }
  break
 }
 case 201:
  tap(490,316,3.3)
  for(let [j,flight] of [[1,3,2],[2,1,3,4],[4,2,3,1]].entries()){
   for(let i=0;i<flight.length;i++){
    for(let a=1;a<(4+j)-flight[i];a++)tap(300+524/flight.length*(i-(flight.length-1)/2),251,.28)
   }
   tap(490,315,4.5)
  }
  break
 case 202:
  for(let choices of [[0,2,4],[1,2,5],[0,1,4]]){
   tap(508,306,.47)
   for(let i of choices)tap(93+i%3*133,108+139*floor(i/3),.83)
   wait(1.17)
  }
  break
 case 203:
  for(let [j,times] of [[.5,.5],[1.07,.73],[.43,1.02]].entries()){
   for(let [k,dist] of times.entries())hold(k?431:169,171,dist*PI/(easy?1.46:2.11)-.018,.68)
   wait(1.16)
  }
  break
 case 204:
  tap(489,296)
  tap(517,110)
  tap(489,296)
  for(let pieces of [[0,2],[1,5],[0,1,3]]){
   for(let i of pieces)tap(111+i%3*189,204+94*floor(i/3),.85)
   wait(1.1)
  }
  break
 case 205:
  for(let [j,list] of [[5,3,1,4,2],[4,7,1,9,6,2,10,5,8,3]].entries()){
   for(let v=list.length;v;v--){
    if(j&&v===5)tap(477,315)
    const n=list.indexOf(v)
    tap(100+100*(n%5),j?91+floor(n/5)*121:140,.58)
   }
   wait(1.08)
  }
  break
 }
 if(s.wins!==1){
  console.error(id,game.title,{fps,easy},'wins',s.wins,'hud',s.hud,'FX count',s.fx.length,'time',s.t.toFixed(1))
  process.exitCode=1
 }else{
  n++
  if(!easy&&fps===25)console.log(id,game.title,s.t.toFixed(1)+'s',s.tones.length+' notes')
  const len=s.fx.length
  s.tap(300,180);s.move(302,188);s.up(302,188);s.frame(0)
  assert.equal(s.wins,1)
  assert.equal(s.fx.length,len)
 }
}
console.log(n+'/80 solved, using both speeds and two frame rates')


// Reproduce the coach's one-finger choreography. A demonstration must never teach
// a move that triggers the game's low-pitched error cue. Keep this independent
// of the production draw loop so the tests work before a complete site merge.
let coached=0
for(const game of games)for(const fps of [20,25,30,60]){
 const s=app.run(game).frame(0),events=game.demo
 let k=0,down=false
 for(let j=0;j<Math.round(3.4*fps);j++){
  s.frame(1/fps)
  if(k>=events.length)continue
  let [start,x,y,u,v,d]=events[k]
  if(s.t<start)continue
  if(!down){down=true;s.tap(x,y)}
  if(d){
   const f=Math.min(1,(s.t-start)/d);x+=(u-x)*f;y+=(v-y)*f
   s.move(x,y)
  }
  if(s.t-start>=(d||.055)){s.up(x,y);k++;down=false}
 }
 assert.equal(k,events.length,game.title+' incomplete demonstration')
 assert.ok(s.tones.length,game.title+' demo missed every input')
 assert.ok(!s.tones.some(a=>a[0]===45),game.title+' wrong demo move at '+fps+' fps')
 coached++
}
const singing=app.run(games[1]).frame(0)
singing.tap(128,180).wait(80,20)
assert.equal(singing.wins,0,'One unmoving note should never win karaoke')
for(const game of games){
 const s=app.run(game).frame(0)
 s.tap(300,180)
 const fx=s.fx.length,tones=s.tones.length
 for(let i=0;i<30;i++)s.frame(0)
 assert.equal(s.wins,0,game.title+' won while paused')
 assert.equal(s.fx.length,fx,game.title+' advanced effects while paused')
 assert.equal(s.tones.length,tones,game.title+' advanced audio while paused')
}
console.log(coached+'/80 gesture demos passed. Idle and pause checks passed.')


}
