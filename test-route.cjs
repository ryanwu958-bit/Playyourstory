// Exercise the actual flight screens with a controlled clock and synthetic pointer/keyboard events.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const source=fs.readFileSync(process.env.PLAYER||'dist/pixel-flight.js','utf8')
const noop=()=>{}, gradient={addColorStop:noop}
const context=new Proxy({createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,measureText:t=>({width:10*String(t).length})},{get:(o,k)=>o[k]||noop})
function testTrip(reduced,touch,lowFps=false){
 const width=touch?351:740,height=width*.6
 let time=100,frame,markup='',nodes={},listeners={},press
 const element=()=>({
  setAttribute:noop,style:{},textContent:'',getContext:()=>context,
  getBoundingClientRect:()=>({left:13,top:70,width,height}),
  get clientWidth(){return width},get clientHeight(){return height},width:600,height:360,
  setPointerCapture:noop,focus:noop,querySelector:()=>null,querySelectorAll:()=>[]
 })
 const root={...element(),addEventListener(k,f){if(k==='click')press=f},set innerHTML(html){
  markup=html.split('</style>').pop()
  nodes={}
  for(const [,id] of markup.matchAll(/id="lf-([\w-]+)"/g))nodes['lf-'+id]=element()
 },querySelector:s=>s.includes('data-run')&&markup.includes(s.slice(1,-1))}
 const doc={getElementById:id=>id==='lantern'?root:nodes[id],addEventListener:(k,f)=>listeners[k]=f,body:{classList:{contains:()=>false}}}
 const inspect=source.replace('if(payload){\n d=payload;',`
  if(!payload&&site)return {sample};
  if(payload){
 d=payload;`)
 const player=new Function('document','requestAnimationFrame','window','matchMedia','return ('+inspect.slice(inspect.indexOf('function lantern('))+')')(doc,fn=>frame=fn,{scrollTo:noop},()=>({matches:reduced}))
 const sample=player(null,{}).sample();sample.item=touch?6:0;sample.to='Jun'
 sample.joke=touch?'Twins & tea':''
 sample.note+='\nP.S. Save me a seat.'
 player(sample)
 function draw(n=1){
  // Simulate a device that drops two of every three frames (150 ms between paints).
  while(n>0){const group=lowFps?Math.min(n,3):1;frame(time+=50*group);n-=group}
 }
 function click(name){
  const el=[...markup.matchAll(/<button [^>]*?data-run="([^"]+)"[^>]*>(.*?)<\/button>/gs)].find(([,_,t])=>t===name)
  assert(el,'Expected '+name+' on '+markup.replace(/<[^>]*>/g,' ').slice(0,160))
  press({target:{closest:()=>({dataset:{run:el[1]}})}})
 }
 function sky(y){
  const plane=nodes['lf-world']
  const input={pointerId:9,preventDefault:noop,button:0,clientY:70+y*height/360,clientX:13+width*.5}
  plane.onpointerdown(input);plane.onpointerup(input)
 }
 const key=k=>listeners.keydown({key:k,preventDefault:noop})
 const status=()=>nodes['lf-sky-score']?.textContent||''
 draw();click('Open my gift')
 assert.doesNotMatch(markup,/id="lf-touchdown" disabled/)
 // The opening scene. A tap finishes a line, the next one moves on. It names
 // both people, says why the light is gone, and ends on the chart by itself.
 {
  assert(markup.includes('<h2>For '+sample.to+'</h2>')&&markup.includes('A game from '+sample.from))
  assert(markup.includes('For '+sample.to+', from '+sample.from+'</b>'))
  draw(3);click('Begin')
  assert(nodes['lf-opening'].hidden&&!nodes['lf-talk'].hidden)
  const heard=[]
  for(let i=0;i<40&&!markup.includes('id="lf-read"');i++){
   const line=nodes['lf-live']?.textContent
   if(line&&heard.at(-1)!==line)heard.push(line)
   draw(2);key('Enter')
   if(nodes['lf-turn']?.hidden)draw(120)
  }
  assert.equal(heard.length,10);assert.equal(heard[0],sample.from+': '+sample.to+'? Over here.')
  assert(heard.some(line=>line.includes('too dark')))
  for(const m of sample.stops)assert(heard.some(line=>line.includes(m.place)),'The missing lights should be these memories')
  assert.match(markup,/Light the three lanterns/);assert.match(markup,/Read without playing/)
 }
 // The short read-through, including the offline player, works without waiting for a frame.
 click('Read without playing')
 for(let i=0;i<3;i++){
  assert(markup.includes(sample.stops[i].body))
  assert.equal((markup.match(/<li class="lit"/g)||[]).length,i+1)
  assert(!markup.includes('lf-sky-score'))
  if(i<2)click('Next memory')
 }
 click('Open the letter')
 assert(markup.includes(sample.note))
 assert.doesNotMatch(markup,/of 10 stars|class="flight-score"|came home with you|made it home too/)
 assert.equal((markup.match(/aria-label="Memory [123] · /g)||[]).length,3)
 const signed=markup.match(/<article [^>]*>(.*?)<\/article>/s)[1]
 assert(signed.includes('P.S. Save me a seat.'))
 assert(!signed.includes('data-catch=')&&!signed.includes('Twins &amp; tea'))
 assert.equal(markup.includes('data-catch="6"'),touch)
 assert.equal(markup.includes('Twins &amp; tea'),touch)
 click('Fly again');click('Read without playing');click('Next memory');click('Play this memory')
 assert.match(markup,/Memory 2 of 3/)
 // A reader can try one stop and still finish reading, with or without a win.
 click('Story only')
 assert.doesNotMatch(markup,/Fly to the next one/)
 click('Play this memory');click('Start game');draw(2)
 if(!lowFps&&!reduced&&!touch){
  // Complete both Moonlight Duet phrases with real key events.
  key('a')
  let ticks=0
  for(const [offset,beat,notes,pattern] of [
   [0,.58,'01213210',[0,1,2,3,4,5,6,7]],
   [6.25,.48,'23123102',[0,1,2,3.25,4,5,5.8,7]]
  ]){
   pattern.forEach((note,i)=>{
    const next=Math.round((offset+(2.3+note)*beat)*20)
    draw(next-ticks);ticks=next;key('asdf'[+notes[i]])
   })
  }
  draw(45)
  assert.match(markup,/>Replay</)
 }else click('Story only')
 assert(markup.includes(sample.stops[1].body))
 assert.doesNotMatch(markup,/Fly to the next one/)
 click('Next memory');assert(markup.includes(sample.stops[2].body))
 click('Open the letter');assert(!markup.includes('came home with you'))
 click('Fly again');draw(187)
 assert.match(markup,/Three lanterns to light/)
 assert.equal((markup.match(/<li class=/g)||[]).length,3)
 assert.equal((markup.match(/aria-current="step"/g)||[]).length,1)
 for(const m of sample.stops)assert(markup.includes(m.place))
 assert(nodes['lf-world'].width>=800,'Adaptive canvas should use a finer grid')
 click('Start playing')
 assert.match(markup,/Memory 1 of 3/)
 assert(markup.includes('<h2>'+sample.stops[0].place+'</h2>'))
 assert(!markup.includes(sample.stops[0].body.split('.')[0]),'Memory should be revealed on its own card')
 assert.doesNotMatch(markup,/Gentle pace|Slower/)
 click('Start game');draw(2)
 assert.match(markup,/>Reset</)
 click('Reset');draw(2);click('Story only')
 for(const flight of [1,2]){
  assert(markup.includes('Next · Memory '+(flight+1)+' of 3'))
  assert.equal((markup.match(/<li class="lit"/g)||[]).length,flight)
  click('Fly to the next one')
  draw(23);assert.equal(nodes['lf-flyon'].disabled,false)
  assert.match(markup,/skyline-route enroute/)
  draw(155)
  assert.equal(nodes['lf-flyon'].disabled,false)
  assert.match(markup,/skyline-route enroute/)
  assert(markup.includes('Flying to memory '+(flight+1)+' of 3'))
  assert.match(status(),/begin/,'Flight waits for player input')
  if(!touch&&!(reduced&&flight===1)){key('ArrowUp');draw(2);click('Pause');draw(70);assert.match(status(),/paused/);click('Pause')}
  if(reduced&&flight===1){click('Skip flight');click('Story only');continue}
  if(!touch)click('Reset')
  draw(2)
  const heights=flight===1?[112,230,143,82,240]:[233,92,187,257,121]
  const times=flight===1?[2.8,5.1,7.1,9.2,11.5]:[2.5,4.56,6.36,8.18,10.26]
  let heightNow=174,seconds=0
  heights.forEach((y,i)=>{
   if(touch)sky(y)
   else while(Math.abs(heightNow-y)>18){
    const way=Math.sign(y-heightNow);heightNow+=way*36;key(way>0?'ArrowDown':'ArrowUp')
   }
   if(!i)assert.equal(nodes['lf-flyon'].disabled,false)
   let next=times[i]+.1
   draw(Math.round((next-seconds)*20));seconds=next
  })
  draw(28)
  assert.equal(nodes['lf-flyon'].disabled,false)
  draw(125)
  assert.equal(nodes['lf-flyon'].disabled,false)
  assert.match(status(),/5 of 5 stars/);assert.equal(nodes['lf-flyon'].textContent,'Land here')
  click('Skip flight')
  draw();click('Story only');draw()
 }
 assert.match(markup,/All three lanterns lit/)
 click('Fly home');draw(320)
 assert.equal((markup.match(/<li class="lit"/g)||[]).length,3)
 assert.match(markup,/All three lanterns lit/)
 const expected=reduced?'5 of 10 stars':'10 of 10 stars'
 assert(markup.includes(expected))
 click('Replay landing');draw();assert(markup.includes(expected))
 click('Open the letter');draw();assert(markup.includes(expected.split(' ')[0]+' stars came home with you'))
 assert(markup.includes('Jun'));assert(markup.includes(sample.note))
 click('Fly again');draw(177);click('Start playing');click('Story only')
 for(let i=0;i<2;i++){
  click('Fly to the next one')
  if(i===0){draw(100);sky(73);draw(2);click('Pause');click('Skip flight')}
  else click('Skip flight')
  assert.match(markup,/Start game/);click('Story only')
 }
 click('Fly home');assert(!markup.includes('of 10 stars'))
 click('Open the letter');assert(!markup.includes('came home with you'))

}
for(const lowFps of [false,true])for(const reduced of [false,true])for(const touch of [true,false])testTrip(reduced,touch,lowFps)
console.log('Passed the opening scene, its skip and its replay, immediate boarding, story path, switching modes, both flights with touch, keys, reduced motion, replay, skip, star totals, letter and reset.')
// Keep the flight score out of the moment games, even in an
// offline gift. Use a real PCM buffer and a lightweight Web Audio stand-in.
function checkMusic(){
 const inspect=source.replace('if(payload){\n d=payload;',`
  return {syncScore,winterScore,set(mode,tr=false,solo=false,quiet=false){
   audio=engine;route={solo,n:0};d=sample();d.stops[0].id=arguments[4]??51;page='flight';cine=mode;inTransit=tr;muted=quiet;syncScore()
   return scoreLive
  },offset:()=>scoreAt};if(payload){
 d=payload;`)
 let active=0,wave
 const doc={addEventListener:noop,getElementById:()=>({addEventListener:noop})}
 const engine={currentTime:0,createBuffer:(n,len,rate)=>{
  wave=new Float32Array(len)
  return {duration:len/rate,getChannelData:()=>wave}
 },createGain:()=>({connect:noop,disconnect:noop,gain:{setValueAtTime:noop,linearRampToValueAtTime:noop}}),
 createBufferSource:()=>({connect:noop,disconnect:noop,start(){assert(this.loop);active++},stop(){active--}})}
 const music=new Function('document','engine','return ('+inspect.slice(inspect.indexOf('function lantern('))+')(null,{})')(doc,engine)
 assert(music.set('voyage'));assert.equal(active,1)
 let sum=0,peak=0
 for(let v of wave){sum+=v*v;peak=Math.max(peak,Math.abs(v))}
 assert(sum>10&&peak<.95&&wave.length>1500000,'Audible loop with headroom')
 engine.currentTime=4.5
 for(const scene of ['intro','playing']){
  assert(!music.set(scene));assert.equal(active,0)
  assert(!music.set(scene,false,true));assert.equal(active,0)
 }
 assert.equal(music.offset(),4.5)
 assert(!music.set('memory'));music.syncScore();assert.equal(active,0)
 for(let i=0;i<206;i++){
  const ownsAudio=(i>=51&&i<=56)||(i>=186&&i<=190)
  assert.equal(music.set('playing',false,false,false,i),!ownsAudio,'Music selection for '+i)
  assert.equal(active,ownsAudio?0:1)
  if(!ownsAudio){
   let total=0
   for(let j=0;j<wave.length;j+=11)total+=wave[j]*wave[j]
   assert(total>.01&&total<500,'Music level '+i)
  }
  music.set('intro');assert.equal(active,0)
 }
 assert(!music.set('memory',false,false,true));assert.equal(active,0)
 assert(music.set('playing',true));assert.equal(active,1)
 assert(music.set('arrival'));assert(music.set('letterview'));assert.equal(active,1)
 doc.hidden=true;music.syncScore();assert.equal(active,0)
 doc.hidden=false;music.syncScore();assert.equal(active,1)
 music.set('');assert.equal(active,0)
}
checkMusic()
