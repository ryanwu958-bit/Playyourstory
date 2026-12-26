// All checks use the local game engine. No browser, network, model or photo files.
import assert from 'node:assert/strict'
import {framingGame} from './memory-photo.mjs'
import {arcadeGames} from './scene-play.mjs'
import {memories} from './tools/memory-cases.mjs'

const noop=()=>{}
const lookup=id=>memories.find(q=>q.id===id).memory
const basil=lookup('35b'),three=lookup('37a'),five=lookup('37b')
const cn='我们在水族馆用黄色相机拍下了五只粉色水母。'
const sill='I photographed three pots of basil on the windowsill with a green camera.'
const sample=[basil,three,five,cn,sill]
const facts=memory=>framingGame({memory})?.facts
assert.equal(framingGame({memory:lookup('35a')}),null,'watering stays watering')
for(const [text,count] of [[three,3],[five,5],[cn,5],[basil,3],[sill,3]]){
 const q=facts(text)
 assert.equal(q.count,count)
 assert.equal(q.exposures,1)
 assert.equal(q.subject,[basil,sill].includes(text)?'basil':'jellyfish')
}
assert.ok(facts(basil).balcony&&facts(basil).morning&&facts(basil).lightChange)
assert.ok(!facts(sill).balcony&&!facts(sill).lightChange)
assert.deepEqual([facts(cn).camera,facts(cn).shade],['yellow','pink'])
assert.equal(facts('J’ai photographié trois méduses avec mon appareil photo jaune.').camera,'yellow')
assert.equal(facts('I photographed three blue jellyfish with a red camera.').shade,'blue')
assert.equal(facts('We got all four jellyfish in one shot.').count,4)
assert.equal(facts('我們用相機拍下三盆羅勒。').count,3)
for(const memory of [
 null,44,'','Our photo album from the aquarium.','There were five jellyfish near the window.',
 'We saw three jellyfish at the aquarium. I took a photo of my sister.',
 'I took a photo of you next to five jellyfish.','I photographed your red backpack beside three jellyfish.',
 'We nearly photographed three jellyfish.','I never photographed three jellyfish.',
 'I saw five jellyfish and then photographed the shop.','I photographed three toy jellyfish.',
 'I photographed one pink jellyfish and two blue jellyfish.','I took two photos of three jellyfish.',
 'We watered three basil pots.','I photographed jellyfish.','I photographed 13 jellyfish.',
 'Je n’ai pas photographié les trois pots de basilic.','Sur le balcon, on arrosait trois pots de basilic.',
 '你在水族馆看了五只水母。','我们没有拍下三只水母。','我拍了五张水母照。'
])assert.equal(framingGame({memory}),null,String(memory))

function canvas(){
 const c={depth:0,images:0,labels:[],colors:new Set(),translates:[],
  save(){this.depth++},restore(){assert.ok(this.depth-->0)},
  fillText(q){this.labels.push(q)},fillRect(x,y,w,h){finite(x,y,w,h);this.colors.add(this.fillStyle)},
  drawImage(layer,...args){assert.ok(layer);this.images++;finite(...args)},
  translate(x,y){finite(x,y);this.translates.push([x,y])}}
 function finite(...args){for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n))}
 for(const key of 'beginPath closePath stroke fill scale rotate ellipse moveTo lineTo rect clip arc'.split(' '))c[key]=finite
 c.createLinearGradient=c.createRadialGradient=(...args)=>{finite(...args);return {addColorStop:finite}}
 return c
}
function setup(memory,still=false,pace='steady'){
 const c=canvas(),layers=[]
 const k={memory,p:{mode:'snap',edition:2,challenge:{pace}},arrangement:884,zh:/[\u3400-\u9fff]/.test(memory),
  framingCtx:c,reducedMotion:still,newCanvas:()=>{const layer=canvas();layers.push(layer);return {getContext:()=>layer}}}
 if(memory.includes('balloon'))Object.assign(k,{item:'balloon',color:'red',prop:noop})
 const spec=framingGame(k)
 assert.ok(spec.ownSet&&spec.noBurst&&spec.noRush)
 assert.equal(spec.artScope,spec.facts.subject==='jump'?'stage':spec.facts.subject==='balloon'?'main':'local')
 return {k,c,spec,layers}
}
function touch(w,x,y){w.tap(x,y);w.up(x,y)}
for(const memory of sample){
 const {c,spec,layers}=setup(memory)
 spec.cameo(1.6);spec.inspect();spec.cameo(2.55,true)
 const s={live:true,left:24,age:0,score:0,assist:0,hits:0,add(n){this.hits++;this.score+=n},finishWave(){this.left=0}}
 const w=spec.make(s)
 function advance(dt){s.age+=dt;w.step(dt)}
 const {shutter}=w.status()
 assert.equal(w.key('Q'),false)
 assert.equal(w.status().targets.length,spec.facts.count)
 for(let j=0;j<15;j++){touch(w,shutter.x,shutter.y);w.key(' ');advance(.03)}
 assert.equal(w.status().shots,0,'no exposure before framing')
 w.inspect('play')
 assert.equal(w.status().shots,0,'a preview never touches live film')
 if(memory===cn)assert.ok(c.colors.has('#efb93c'),'yellow camera deck')
 if(memory===basil){
  const {bounds}=w.status()
  touch(w,bounds.x,bounds.y);advance(.35)
  assert.equal(w.status().inFrame,3)
  assert.equal(w.status().ready,false,'the remembered wait for light')
  w.key('Enter');assert.equal(w.status().shots,0)
 }
 advance(4-s.age)
 const {bounds:b,frame}=w.status()
 w.tap(frame.x,frame.y);w.cancel();w.move(b.x,b.y);w.up(b.x,b.y)
 assert.deepEqual(w.status().frame,frame,'an interrupted drag stays interrupted')
 touch(w,b.x,b.y);advance(.31)
 const q=w.status()
 assert.ok(q.ready,memory)
 assert.equal(q.inFrame,spec.facts.count)
 assert.ok(q.targets.every(t=>t.left>=q.frame.x-q.frame.w/2&&t.right<=q.frame.x+q.frame.w/2&&t.top>=q.frame.y-q.frame.h/2&&t.bottom<=q.frame.y+q.frame.h/2))
 s.live=false;touch(w,shutter.x,shutter.y);assert.equal(w.status().shots,0)
 s.live=true;touch(w,shutter.x,shutter.y)
 assert.equal(w.status().shots,1)
 assert.equal(s.left,0)
 const frozen=w.status()
 for(let i=0;i<8;i++){w.key('Enter');w.key('ArrowRight');touch(w,12,12);touch(w,shutter.x,shutter.y);w.bot();advance(.5)}
 assert.deepEqual(w.status(),frozen,'one exposure freezes the exact view')
 assert.equal(s.hits,1)
 c.translates.length=0;w.paint(30,.03,2.6)
 assert.ok(c.translates.some(([x,y])=>x===-q.frame.x&&y===-q.frame.y),'print uses the player’s crop')
 assert.equal(c.depth,0)
 assert.equal(layers.length,1)
 assert.equal(layers[0].depth,0)
 assert.ok(c.images>4)
}

// Simulate real retries, countdown and star thresholds with live arcadeRun.
const body=arcadeGames.toString()
const engine=body.slice(body.indexOf('let playCount=0'),body.indexOf('const arcadeBook='))
const compile=Function('instant','c',[
 'const {min,max,sin,cos,abs,round,floor,PI}=Math,cap=(x,a=0,b=1)=>min(b,max(a,x))',
 'const mix=(a,b,t)=>a+(b-a)*t,smooth=cap,trimLabel=(s,n)=>s.slice(0,n)',
 'const playInk={},rect=()=>{},fitInk=()=>{},star=()=>{},dot=()=>{}',
 engine,'return arcadeRun'].join('\n'))
function play(memory,control,{still=false,pace='steady',fps=30,retry=0,paint=false}={}){
 const {c,k,spec}=setup(memory,still,pace)
 const build=spec.make
 if(!paint)spec.make=s=>({...build(s),paint:noop})
 let wins=0,result=null
 const api={tone:noop,say:noop,fx:noop,win(){wins++},result(q){result=q}}
 const game=compile(still,c)(api,k,spec),s=game.state
 if(control==='key')game.key('Enter')
 else game.tap(300,150)
 let desiredFrame,initialWidth=0
 for(let i=0;i<fps*170&&!game.finished();i++){
  const q=game.world.status()
  if(!s.assist)initialWidth=q.frame.w
  if(s.live&&s.assist===retry){
   if(retry)assert.ok(q.frame.w>initialWidth)
   if(q.shots===0){
    if(!desiredFrame)desiredFrame=q.targets
    if(still)assert.deepEqual(q.targets,desiredFrame)
    if(control==='bot')game.bot(1/fps)
    if(control==='shutter')touch(game,q.shutter.x,q.shutter.y)
    if(control==='hold'&&s.age<.1)game.tap(300,150)
    if(['key','tap','drag'].includes(control)&&i%Math.round(.22*fps)===0){
     const {bounds:b,frame:f}=q
     if(q.ready&&q.quality===3){
      if(control==='key')game.key(' ')
      else touch(game,q.shutter.x,q.shutter.y)
     }else if(control==='key'){
      if(Math.abs(b.x-f.x)>8)game.key(b.x>f.x?'ArrowRight':'ArrowLeft')
      else if(Math.abs(b.y-f.y)>6)game.key(b.y>f.y?'ArrowDown':'ArrowUp')
     }else if(control==='drag'){
      game.tap(f.x,f.y);game.move(b.x,b.y);game.up(b.x,b.y)
     }else touch(game,b.x,b.y)
    }
   }
  }
  if(s.phase==='finale'&&s.assist===retry&&!s.stars())break
  game.draw(i/fps,1/fps)
 }
 const active=['key','tap','drag','bot'].includes(control)
 assert.equal(s.assist,retry)
 assert.equal(s.hits,active?1:0,memory+' '+control)
 assert.equal(wins,active?1:0)
 assert.equal(result?.stars||0,active?3:0)
 assert.equal(game.world.status().shots,active?1:0)
 assert.equal(c.depth,0)
}
for(const memory of sample)for(const mode of ['bot','key','tap','drag','shutter','hold','idle'])play(memory,mode)
for(let j=0;j<12;j++)for(const mode of ['bot','key','drag']){
 play(sample[j%5],mode,{retry:j%4,still:j%3!==0,pace:['relaxed','brisk','steady'][j%3],fps:j%2?20:60})
}
play(five,'drag',{paint:true})
for(let count=1;count<=6;count++)for(const kind of ['jellyfish','pots of basil']){
 const memory='We took a photo of '+count+' '+kind+'.'
 assert.equal(facts(memory).count,count)
 play(memory,'key')
}
const onPier=lookup('31a'),flight='I photographed three red balloons at the park.'
const shot=memory=>framingGame({memory,p:{edition:2,mode:'catalog',play:'snap'},item:'balloon',prop:noop,color:'red'})
assert.equal(shot(onPier).facts.subjectRole,'sender')
assert.equal(shot(onPier).facts.camera,'red')
assert.equal(shot(onPier).facts.pier,true)
assert.equal(shot('I aimed the camera at you. You leapt as I pressed the shutter.').facts.subjectRole,'recipient')
assert.equal(shot(flight).facts.count,3)
for(const memory of [lookup('31b'),onPier.replace('at me','at you'),onPier.replace('I jumped','I almost jumped'),
 'I photographed three blue balloons.', 'I photographed three red balloons and one kite.',
 'I took three pictures of balloons.','I took a photo of three red balloon toys.',
 'I never photographed three red balloons.','I photographed three balloons. You photographed two balloons.']){
 assert.equal(shot(memory),null,memory)
}
for(const memory of [onPier,flight])for(const mode of ['bot','key','tap','drag','shutter','idle']){
 play(memory,mode,{paint:mode==='tap'})
 play(memory,mode,{still:true,pace:'brisk',retry:1})
}
// Verify the same function can be serialized into a standalone gift.
const virtual=canvas()
const offline=Function('c','return ('+framingGame.toString()+')')(virtual)
offline({memory:five}).inspect()
assert.equal(virtual.depth,0)
console.log('Framing passed. Exact counts, three languages, a single frozen exposure, light, camera color, touch, drag, keyboard, retry, reduced motion and offline rendering.')
const telescope='We took one photo of the moon through the telescope. It came out completely blurry and we kept it anyway.'
assert.equal(shot(telescope).facts.blur,true)
assert.equal(shot(telescope).facts.telescope,true)
assert.equal(shot(telescope.replace('completely blurry','crystal clear')).facts.blur,false)
for(const text of ['We took one photo of the moon cake.','We took two photos of the moon.','We almost took one photo of the moon.'])assert.equal(shot(text),null)
for(const mode of ['tap','key','bot','drag','idle']){
 play(telescope,mode,{paint:mode==='bot'})
 play(telescope,mode,{still:true,retry:2})
}
