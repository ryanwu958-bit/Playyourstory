// Reproduce screen transitions and focus changes against the distributed
// player. Track the gain bus for each queued tone and the score's playhead.
const assert=require('node:assert/strict')
const source=require('node:fs').readFileSync(process.env.PLAYER||__dirname+'/dist/pixel-flight.js','utf8')
const noop=()=>{}
function openTab(storage){
 const voices=[],starts=[],events={},canvas={setTransform:noop}
 let markup='',nodes={},press,active=0
 const engine={
  currentTime:0,state:'running',destination:{},
  createBuffer(n,length,rate){
   const samples=new Float32Array(length)
   return {duration:length/rate,getChannelData:()=>samples}
  },
  createGain(){
   const gain={value:1}
   gain.setValueAtTime=gain.linearRampToValueAtTime=gain.exponentialRampToValueAtTime=v=>{gain.value=v}
   return {gain,connect(bus){this.bus=bus},disconnect(){this.bus=null}}
  },
  createBufferSource(){
   return {connect:noop,disconnect:noop,start(t,offset){starts.push(offset);active++},stop(){active--}}
  },
  createOscillator(){
   return {frequency:{},connect(amp){this.amp=amp},start(){voices.push(this.amp.bus)},stop:noop}
  }
 }
 const el=()=>({style:{},setAttribute:noop,focus:noop,getContext:()=>canvas})
 const root={
  addEventListener(name,fn){if(name==='click')press=fn},
  replaceChildren(){markup='';nodes={}},
  set innerHTML(html){
   markup=html.split('</style>').pop()
   nodes={}
   for(const [,id] of markup.matchAll(/id="lf-([\w-]+)"/g))nodes[id]=el()
  },
  querySelector:s=>s.startsWith('[data-run')&&markup.includes(s.slice(1,-1)),
  querySelectorAll:()=>[]
 }
 const listen=(name,fn)=>{events[name]=fn}
 const doc={hidden:false,getElementById:id=>id==='lantern'?root:nodes[id.slice(3)],addEventListener:listen}
 const win={addEventListener:listen,scrollTo:noop,AudioContext:function(){return engine}}
 const launcher=new Function('document','window','sessionStorage','requestAnimationFrame','matchMedia',source+'\nreturn lantern')
 const app=launcher(doc,win,storage,noop,()=>({matches:true}))(null,{appear:noop})
 function click(text){
  const button=[...markup.matchAll(/<button [^>]*data-run="([^"]+)"[^>]*>(.*?)<\/button>/gs)].find(m=>m[2]===text)
  assert(button,'Missing button '+text)
  press({target:{closest:()=>({dataset:{run:button[1]}})}})
 }
 return {
  app,engine,voices,starts,events,click,get active(){return active},
  node:id=>nodes[id],
  hide(hidden){doc.hidden=hidden;events.visibilitychange()},
  preview(id=0){
   app.wake()
   const gift=app.sample()
   if(id===51)gift.stops[0]=gift.stops[1]
   app.play(gift,()=>app.clear())
  }
 }
}
const values=new Map()
const storage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)}
const t=openTab(storage)
t.preview()
assert.equal(t.active,1)
t.engine.currentTime=2.5
t.hide(true)
assert.equal(t.active,0)
t.engine.currentTime=9
t.hide(false)
assert.equal(t.active,0,'Visibility alone must not restart the score')
t.app.wake()
assert.equal(t.starts.at(-1),2.5,'Resume the voyage without counting the time away')
t.click('Skip intro');t.click('Start playing')
assert.equal(t.active,0)
const intro=t.voices.at(-1)
assert.equal(intro.gain.value,1)
t.click('Start game')
assert.equal(intro.gain.value,0,'A queued intro must release on entering a moment')
assert.equal(t.active,1)
t.engine.currentTime=10.75
t.events.blur()
assert.equal(t.node('pause').textContent,'Resume')
assert.equal(t.active,0)
t.hide(true);t.hide(false)
t.engine.currentTime=30
t.events.keydown({key:'Escape',preventDefault:noop})
assert.equal(t.active,1)
assert.equal(t.starts.at(-1),1.75,'The game should preserve its own playhead')
const help=t.node('rules')
help.open=true;help.ontoggle()
assert.equal(t.active,0)
help.open=false;help.ontoggle()
assert.equal(t.active,0)
t.click('Pause') // The minimal DOM keeps the initial button text.
assert.equal(t.active,1)
t.click('Story only')
const memory=t.voices.at(-1)
t.click('Fly to the next one')
assert.equal(memory.gain.value,0,'Stop the old memory fanfare under the flight')
assert.equal(t.active,1)
t.events.keydown({key:'ArrowUp',preventDefault:noop})
t.events.blur()
assert.equal(t.node('flightpause').textContent,'Resume')
assert.equal(t.active,0)
t.click('Exit')
assert.equal(t.active,0)
t.preview(51);t.click('Skip intro');t.click('Read without playing');t.click('Play this memory');t.click('Start game')
assert.equal(t.active,0)
assert(t.voices.every(bus=>bus.gain.value===0),'No earlier cue should be audible under the piano')
t.click('Story only')
const tail=t.voices.at(-1)
t.click('Exit')
assert.equal(tail.gain.value,0)
t.preview()
t.click('Sound on')
t.click('Exit')
t.preview()
assert.equal(t.active,0)
const reloaded=openTab(storage)
reloaded.preview()
assert.equal(reloaded.active,0)
reloaded.click('Sound off')
assert.equal(reloaded.active,1)
reloaded.events.pagehide()
assert.equal(reloaded.active,0)
assert.equal(values.size,0)
const denied=openTab({getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}})
denied.preview()
denied.click('Sound on');denied.click('Exit');denied.preview()
assert.equal(denied.active,0)
denied.click('Sound off')
assert.equal(denied.active,1)
console.log('Passed focus, visibility, independent offsets, help, keyboard resume, detours, queued cues, editor exit, tab mute and denied storage.')
