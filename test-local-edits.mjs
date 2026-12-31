// Offline. Run after node build-stories.mjs. Exercise the actual bundled
// editor and validated game preview with synthetic pointer events.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {samples} from './tools/score-fixtures.mjs'
const read=f=>readFileSync('.wrangler/story/dist/'+f,'utf8')
const editor=read('pixel-store.js'),player=read('pixel-flight.js'),noop=()=>{}
const begin=editor.indexOf('function playAs('),end=editor.indexOf('// One studio session serves',begin)
const showAt=player.indexOf('  show:plan=>{'),showEnd=player.indexOf('\n  }})',showAt)
const marker='if(payload){\n d=payload;'
assert(begin>=0&&end>begin&&showAt>0&&showEnd>showAt&&player.includes(marker))
const expose=`{
 d.to="Mia";d.from="Leo";route={n:0}
 let pick,ranking,untouched,offer
 const m={},canDesign=()=>true,draw=()=>{}
 return {m,game:plan=>storyGame({...m,id:plan.id,plan}),accepted:()=>pick?.plan,sceneArt,
 `+player.slice(showAt,showEnd+4)+'}}\n'
const buildPlayer=new Function('document','requestAnimationFrame','Image',player.replace(marker,()=>expose+marker)+'\nreturn lantern(null,{})')
const buildEditor=new Function('document','fetch','localStorage',editor.slice(begin,end)+'\nreturn createDesigner()')
function node(tag='div'){
 const fields=new Map(),attr=new Map()
 return {tag,children:[],style:{},dataset:{},textContent:'',value:'',isConnected:true,hidden:false,focus:noop,scrollIntoView:noop,addEventListener:noop,
  append(item){this.children.push(item)},insertBefore(item,ref){this.children.splice(this.children.indexOf(ref),0,item)},
  remove(){this.isConnected=false},after(el){this.panel=el},replaceChildren(){this.children=[]},
  *items(){yield this;for(const child of this.children)yield*child.items()},
  get childElementCount(){return this.children.length},
  get firstElementChild(){return this.children[0]},get lastElementChild(){return this.children.at(-1)},
  querySelector(q){if(!fields.has(q))fields.set(q,node());return fields.get(q)},
  setAttribute(k,v){attr.set(k,v)},getAttribute:k=>attr.get(k),removeAttribute:k=>attr.delete(k),
  getContext:()=>({fillRect:noop,clearRect:noop}),setPointerCapture:noop}
}
const base={edition:2,id:17,mode:'catch',play:null,count:3,color:'red',actor:'none',scene:'park',
 title:'That day',place:'Home',name:'Cup',item:'cup',intro:'Remember this?',ending:'We laughed.',
 illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},
 challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
async function open(plan,words='I drew the lantern.',{reply,painted=false,pending=null}={}){
 const requests=[],log=[],images=[]
 const doc={createElement:node,getElementById:()=>node(),addEventListener:noop,dispatchEvent:e=>log.push(e.detail)}
 const app=buildPlayer(doc,noop,class {})
 app.m.body=words
 if(painted)app.m.cast={of:words,way:plan.play||plan.mode,object:plan.name,parts:[{name:plan.name,role:'main',art:'data:image/png;base64,iVBORtest'}]}
 const anchor=node(),input=node()
 input.value=words
 const send=(url,init)=>{
  const body=JSON.parse(init.body);requests.push(body.action)
  assert.equal(body.action,'draw')
  return reply()
 }
 const studio=buildEditor(doc,send,{getItem:()=>null})
 studio.mount({input,anchor,show:app.show,existing:structuredClone(plan),current:()=>true,artScope:app.sceneArt,peek:p=>images.push(structuredClone(p)),
  work:pending?{jobs:{stageJobs:new Map(),castJobs:new Map([[words,pending]]),designJobs:new Map()}}:{},
  cast:painted||pending?{get:()=>app.m.cast,set:()=>assert.fail('edit overwrote artwork')}:null})
 await new Promise(done=>setImmediate(done))
 const draft=anchor.panel.querySelector('.scene-draft')
 const get=(tag,text)=>[...draft.items()].find(el=>el.tag===tag&&el.textContent===text)
 const label=key=>get('label',key)?.children[0]
 const change=(key,value)=>{
  const el=label(key);assert(el,key)
  assert(el.children.some(q=>q.value===value),key+' '+value)
  el.value=value;el.onchange()
 }
 const current=()=>images.at(-1)
 assert.deepEqual(current(),plan)
 return {app,draft,get,label,change,current,game:()=>app.game(current()),requests,log,
  save(){
   // These hand-edited historical fixtures can still be previewed locally.
   // They cannot be accepted as a newly reviewed storefront memory.
   get('button','Use this game').onclick()
   assert.equal(app.accepted(),undefined)
   return current()
  }}
}
const rows=['............','....1111....','...133331...','..13333331..','..13322331..','..13333331..','..13333331..','...133331...','....1111....','.....11.....','....1111....','............']
const lantern={...base,item:'memento',name:'Lantern',illustration:{...base.illustration,icon:{source:'lantern',rows}}}
async function pad(width,options,plan=lantern){
 const form=await open(plan,options?.words,options)
 form.get('button',plan===lantern?'Touch it up':'Draw it yourself').onclick()
 const grid=[...form.draft.items()].find(el=>el.tag==='canvas'&&el.width===288)
 const bounds={left:19,top:25,width,height:width}
 grid.getBoundingClientRect=()=>bounds
 const point=([i,j])=>({clientX:bounds.left+(i+.5)*width/12,clientY:bounds.top+(j+.5)*width/12})
 const finger=(type,x,y,id=1,samples=[])=>grid['onpointer'+type]({button:0,pointerType:'touch',pointerId:id,preventDefault:noop,
  ...point([x,y]),getCoalescedEvents:()=>samples.map(point)})
 return {...form,finger,rows:()=>form.current().illustration.icon.rows}
}
{
 const [words,plan]=samples[0],first=plan.score.objects[0]
 const f=await open(plan,words,{painted:true})
 assert.equal(f.game().composed,true)
 assert(!f.label('Way to play')&&!f.label('Object picture'))
 const timeline=[...f.draft.items()].find(el=>el.className==='scene-journey')
 assert.deepEqual(timeline.children.map(li=>li.textContent),[...plan.score.beats.slice(0,2).map(b=>b.action),'Watch the dog get away'])
 assert.equal(timeline.children[2].children.length,0,'the getaway never asks for an extra input')
 assert.deepEqual(timeline.children.map(li=>[li.textContent,...li.children.map(child=>child.textContent)].join(' · ')),f.game().chapterTips)
 assert.equal([...f.draft.items()].find(el=>el.className==='scene-goal').textContent,f.game().keyboard)
 f.change('Setting','kitchen')
 assert.equal(f.current().score.backdrop,'kitchen')
 f.change('Setting',plan.scene)
 assert.equal(f.current().score.backdrop,plan.score.backdrop)
 const name=f.label('Object name')
 name.value='grilled chicken';name.oninput()
 f.change('Object color','red');f.change('Pace','brisk')
 const edited=f.save()
 assert.deepEqual(edited.score.objects[0],{...first,name:name.value,color:'red'})
 assert.deepEqual(edited.score.objects.slice(1),plan.score.objects.slice(1))
 assert.deepEqual(edited.score.beats,plan.score.beats)
 assert.equal(edited.challenge.pace,'brisk')
 assert.equal(edited.chosenArt,'local')
 assert.equal((await open(edited,words,{painted:true})).game().composed,true)
 assert.deepEqual(f.requests,[])
 const p=await pad(200,{words,painted:true},plan)
 const pens=[...p.draft.items()].find(el=>el.className==='scene-pots')
 for(let j=1;j<=3;j++){
  pens.children[j].onclick();p.finger('down',2,j+3);p.finger('up',9,j+3)
 }
 assert.equal(p.current().item,'memento')
 assert.equal(p.current().chosenArt,'local')
 assert.deepEqual(p.current().score.objects[0],{...first,item:'memento',rows:p.rows()})
 assert.equal(p.game().composed,true)
 p.get('button','Use the original').onclick()
 assert.deepEqual(p.save(),plan)
 assert.deepEqual(p.requests,[])
}
for(const width of [144,209,288]){
 const p=await pad(width)
 p.finger('down',0,0)
 p.finger('move',11,11,1,[[5,0],[11,0]])
 p.finger('up',11,11)
 assert.equal(p.rows()[0],'1'.repeat(12))
 assert(p.rows().every(row=>row.endsWith('1')),'follow the complete path, not a diagonal shortcut')
 assert.equal(p.rows()[4][4],rows[4][4])
 p.get('button','Undo').onclick()
 assert.deepEqual(p.rows(),rows)
 p.finger('down',0,0)
 p.finger('move',5,0)
 p.finger('cancel',5,0)
 p.finger('down',5,0);[...p.draft.items()].find(el=>el.width===288).onlostpointercapture({pointerId:1})
 assert.deepEqual(p.rows(),rows,'a canceled stroke restores its starting cells')
 p.finger('down',0,0)
 p.finger('down',0,11,2)
 p.finger('up',11,11,2)
 p.finger('up',11,0)
 assert.equal(p.rows()[0],'1'.repeat(12))
 assert.equal(p.rows()[11],rows[11])
 assert.deepEqual(p.save().illustration.icon.rows,p.rows())
 assert.deepEqual(p.requests,[])
}
{
 let finish
 const wait=new Promise(resolve=>finish=resolve)
 const p=await pad(200,{reply:async()=>({ok:true,json:()=>wait})})
 const drawing=p.get('button','Redraw').onclick()
 await Promise.resolve()
 p.finger('down',0,11);p.finger('up',11,11)
 finish({icon:{rows:rows.slice().reverse()}})
 await drawing
 assert.equal(p.rows()[11],'1'.repeat(12),'a delayed redraw cannot replace a hand edit')
 assert.deepEqual(p.requests,['draw'])
}
{
 const p=await pad(204,undefined,base)
 for(let j=0;j<3;j++){
  const button=[...p.draft.items()].find(el=>el.getAttribute('aria-label')==='Colour '+(j+1))
  button.onclick();p.finger('down',1,j+1);p.finger('up',10,j+1)
 }
 assert.equal(p.current().item,'memento')
 p.change('Weather','rain')
 p.get('button','Use the original').onclick()
 assert.equal(p.current().item,base.item)
 assert.equal(p.current().illustration.sky,'rain')
 assert.deepEqual(p.requests,[])
}
console.log('Drawing passed for fast strokes, coalesced touch, second fingers, cancellation, undo, save and delayed redraw.')

// The visible selection must match the rendered actor, even if the quoted
// reply corrected a bad design. Only a deliberate edit opts into an override.
{
 const {validStory,storySchema}=await import('./scene-design.mjs')
 const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
 const words='I dropped my key on the platform. You picked it up for me.'
 const recovery={event:'I dropped my key on the platform',reply:'You picked it up for me',cause:'drop',helper:'sender'}
 const rescue={...base,mode:'recover',name:'Key',item:'key',recovery}
 const role='Who came to the rescue?'
 const selected=f=>f.label(role).children.find(el=>el.selected)?.value
 const original=await open(rescue,words)
 assert.equal(original.game().specialist,'memoryRescue')
 assert.equal(selected(original),'recipient')
 assert.match(original.game().goal,/Play as Mia/)
 assert(!original.label('Pace'),'an untimed rescue has no pace control')
 assert.deepEqual(original.save(),rescue)
 assert(!Object.hasOwn(storySchema(true,true).properties,'chosenHelper'))
 for(const actor of ['sender','recipient','together']){
  const form=await open(rescue,words)
  form.change(role,'together')
  form.change(role,actor)
  assert.equal(form.game().helper,actor)
  assert.match(form.game().goal,actor==='sender'?/Play as Leo/:actor==='recipient'?/Play as Mia/:/Help each other/)
  const approved=form.save()
  assert.equal(approved.chosenHelper,actor)
  assert.equal(approved.recovery.helper,actor)
  assert(validStory(approved,approved.id))
  assert.deepEqual(form.requests,[])
  const stop={id:approved.id,plan:approved,body:words,place:''}
  const gift={to:'Mia',from:'Leo',place:1,pet:0,suit:0,tone:0,item:0,joke:'',note:'For you.',stops:[stop,stop,stop]}
  const saved=(await links.decode(await links.encode(gift))).stops[0]
  const reopened=await open(saved.plan,saved.body)
  assert.equal(selected(reopened),actor)
  assert.equal(reopened.game().helper,actor)
  assert.equal(reopened.game().specialist,'memoryRescue')
  assert.deepEqual(reopened.save(),approved)
 }
 for(const bad of [{...rescue,chosenHelper:'recipient'},{...rescue,chosenHelper:'other'},{...rescue,edition:1,chosenHelper:'sender'},{...base,chosenHelper:'sender'}]){
  assert(!validStory(bad,bad.id))
  assert(!original.app.show(bad))
 }
 const fallback=await open({...rescue,recovery:{...recovery,helper:'together'}},'I misplaced my keys.')
 assert(fallback.label('Pace'))
 assert.equal(fallback.game().specialist,'')
 assert.equal(selected(fallback),'recipient','an old joint label keeps the original solo lane game')
 assert.equal(fallback.current().chosenHelper,undefined)
 fallback.change(role,'together')
 assert.match(fallback.game().goal,/hop together/i)
 assert.equal(fallback.save().chosenHelper,'together')
 assert.deepEqual(fallback.requests,[])
 console.log('Rescue role choices passed the editor, link, reopening and fallback checks.')
}

{
 const key='Way to play'
 const labels=form=>form.label(key).children
 const active=form=>labels(form).find(x=>x.selected)
 const ordinary=await open(base)
 assert.equal(labels(ordinary).length,31)
 assert.equal(active(ordinary).value,'catch')
 const sports={tennis:'tennis',tableTennis:'table tennis',badminton:'badminton',pickleball:'pickleball',squash:'squash'}
 const scenarios=[
  ['petCircuit','catch','Our dog stole a cookie. We chased him around the yellow chair twice.'],
  ['transitRide','drive','We took the night train and got off together in Tokyo.'],
  ['breakfastStack','stack','We stacked pancakes as tall as the syrup bottle.'],
  ['pancakeFlip','stack','We flipped pancakes as high as the syrup bottle.'],
  ['bookStack','stack','We stacked three books on the counter.'],
  ...Object.keys(sports).map(kind=>[kind,'rally','We played '+sports[kind]+' and practised returns.'])
 ]
 for(const [special,regular,words] of scenarios){
  const plan=regular==='catch'?{...base,item:'cookie',name:'Cookie'}:{...base,mode:'catalog',play:regular}
  if(regular==='stack'){
   plan.item=special==='bookStack'?'book':'pancake'
   plan.name=plan.item
  }
  const form=await open(plan,words)
  assert.equal(form.game().specialist,special,words)
  assert.equal(labels(form).length,32)
  assert.equal(active(form).value,'remembered')
  assert(labels(form).every(q=>q.textContent.length<=21))
  form.change(key,regular)
  assert.equal(form.game().specialist,'',special+' must allow its underlying non-special game in one change')
  assert.equal(form.current().chosenPlay,regular)
  form.change('Pace','brisk')
  form.change(key,'remembered')
  assert.equal(form.game().specialist,special)
  assert.equal(form.current().challenge.pace,'brisk')
  assert(!Object.hasOwn(form.current(),'chosenPlay'))
  form.change(key,'aim')
  const saved=form.save()
  assert.equal(saved.chosenPlay,'aim')
  const reopened=await open(saved,words)
  assert.equal(active(reopened).value,'aim')
  assert.equal(reopened.game().specialist,'')
  reopened.change(key,'remembered')
  assert.equal(reopened.game().specialist,special)
  assert.equal(reopened.current().challenge.pace,'brisk')
  assert(!Object.hasOwn(reopened.save(),'chosenPlay'))
  assert.deepEqual([...form.requests,...reopened.requests],[])
 }
 console.log('Specialist game, plain alternative and restoration after reopening passed for all seven variants.')
}

{
 const {validStory,storySchema}=await import('./scene-design.mjs')
 assert(!Object.hasOwn(storySchema(true,true).properties,'chosenArt'))
 assert(!validStory({...base,chosenArt:'other'},base.id))
 const old={...base};delete old.edition
 assert(!validStory({...old,chosenArt:'local'},base.id))
 const visible=(f,k)=>!f.get('label',k)?.hidden
 const editor=await open(base,undefined,{painted:true})
 const initial=structuredClone(editor.app.m.cast)
 assert.equal(editor.game().kit.paintedMain,true)
 assert(visible(editor,'Main picture'))
 editor.change('Object color','blue')
 assert.equal(editor.game().kit.paintedMain,false)
 assert.equal(editor.current().chosenArt,'local')
 assert.equal(editor.label('Main picture').value,'local')
 editor.change('Main picture','painted')
 assert.equal(editor.game().kit.paintedMain,true)
 assert(!Object.hasOwn(editor.current(),'chosenArt'))
 editor.change('Object picture','ticket')
 assert.equal(editor.game().kit.paintedMain,false)
 assert.equal(editor.save().chosenArt,'local')
 assert.deepEqual(editor.app.m.cast,initial)
 assert.deepEqual(editor.requests,[])
 const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
 const stop={id:base.id,plan:editor.current(),body:editor.app.m.body,place:''}
 const gift={to:'Mia',from:'Leo',place:1,pet:0,suit:0,tone:0,item:0,joke:'',note:'For you.',stops:[stop,stop,stop]}
 const saved=(await links.decode(await links.encode(gift))).stops[0]
 assert.equal(saved.plan.chosenArt,'local')
 const reopened=await open(saved.plan,saved.body,{painted:true})
 assert.equal(reopened.game().kit.paintedMain,false)
 reopened.change('Main picture','painted')
 assert.equal(reopened.game().kit.paintedMain,true)
 const recovery={event:'I dropped my key',reply:'You picked it up',cause:'drop',helper:'sender'}
 const rescue=await open({...base,mode:'recover',item:'key',name:'Key',recovery},'I dropped my key. You picked it up.',{painted:true})
 rescue.change('Object picture','ticket')
 assert.equal(rescue.save().item,'key','an unrelated picture must not replace the whole rescue')
 assert.equal(rescue.current().chosenArt,undefined)
 assert.equal(rescue.game().specialist,'memoryRescue')
 let finish
 const pending={parts:[],busy:true,watch:new Set(),finished:new Promise(done=>finish=done)}
 const waiting=await open(base,undefined,{pending})
 assert(!visible(waiting,'Main picture'))
 waiting.change('Object picture','ticket')
 assert.equal(waiting.current().chosenArt,'local')
 waiting.app.m.cast=structuredClone(initial)
 pending.busy=false
 finish()
 await new Promise(done=>setImmediate(done))
 assert(visible(waiting,'Main picture'))
 assert.equal(waiting.label('Main picture').value,'local')
 assert.equal(waiting.game().kit.paintedMain,false,'a late painting must not displace an accepted local edit')
 assert.deepEqual(waiting.requests,[])
 const brush=await pad(180,{painted:true})
 brush.finger('down',0,0);brush.finger('up',11,0)
 assert.equal(brush.game().kit.paintedMain,false)
 assert.equal(brush.save().chosenArt,'local')
 assert(!visible(brush,'Object color'))
 assert.deepEqual(brush.requests,[])
 for(const [kind,words,setting,light,weather] of [
  ['rally','We played tennis in the park.',false,true,false],
  ['drive','We caught the last bus in the rain.',false,false,false],
  ['catch','Our dog stole a cookie. We chased him around the yellow chair twice.',false,true,true]
 ]){
  const plan=kind==='catch'?{...base,item:'cookie',name:'Cookie'}:{...base,mode:'catalog',play:kind}
  const f=await open(plan,words)
  const box=[...f.draft.items()].find(x=>x.className==='scene-drawn')
  assert.equal(f.game().artScope,'stage')
  assert.equal(visible(f,'Setting'),setting)
  assert.equal(visible(f,'Time of day'),light)
  assert.equal(visible(f,'Weather'),weather)
  assert(!visible(f,'Object color'))
  assert(!visible(f,'Object picture'))
  assert(box.hidden)
  f.change('Way to play',kind)
  for(const key of ['Setting','Time of day','Weather','Object picture','Object color'])assert(visible(f,key),key)
  assert.equal(box.hidden,false)
  f.change('Way to play','remembered')
  assert(box.hidden)
  assert.deepEqual(f.requests,[])
 }
 console.log('Only effective specialist controls are shown. Local edits override a painted main object reversibly.')
}

// Fit the complete selected value on a narrow phone. Measure with the
// storefront's own font where the optional native canvas is installed.
{
 const plan={...base,mode:'share',item:'cake',name:'Cake',challenge:{...base.challenge,twist:'portion'},sharing:{kind:'equal',who:'both'}}
 const share=await open(plan,'You wore a yellow jersey. I wore a blue sweater. We split our cake evenly.')
 const ordinary=await open(base)
 assert(share.label('How did you share it?'))
 assert(share.label('What were you wearing?'))
 share.change('How did you share it?','larger/sender')
 share.change('What were you wearing?','usual')
 assert.deepEqual(share.current().sharing,{kind:'larger',who:'sender'})
 assert.equal(share.save().outfit,'usual')
 assert.deepEqual(share.requests,[])
 const labels=new Set([ordinary,share].flatMap(f=>[...f.draft.items()].filter(n=>n.tag==='option').map(n=>n.textContent)))
 let canvas
 try{canvas=(await import('node:module')).createRequire(import.meta.url)('@napi-rs/canvas')}catch{}
 if(canvas){
  const c=canvas.createCanvas(600,360).getContext('2d')
  canvas.GlobalFonts.registerFromPath('.wrangler/story/dist/fonts/DMSans_400Regular.ttf','DM')
  c.font='16px DM'
  for(const text of labels)assert(c.measureText(text).width<=160,'Long option '+text)
 }else for(const text of labels)assert(text.length<=21,'Long option '+text)
 console.log(labels.size+' options fit the narrow editor'+(canvas?' using DM Sans.':' by text length.'))
}

// An unresolved search stays unscored. The opt-in to a different, scored
// find game can be reversed even when the gift editor has been reopened.
{
 const memory='On the tide line, we looked for my ring for hours. We never found it.'
 const p={...base,mode:'find',item:'ring',name:'Ring',scene:'beach'}
 const form=await open(p,memory)
 assert.equal(form.game().specialist,'memorySearch')
 assert(!form.label('Pace'))
 form.change('Way to play','find')
 assert(!form.game().specialist)
 const opened=await open(form.save(),memory)
 opened.change('Way to play','remembered')
 assert.equal(opened.game().specialist,'memorySearch')
 assert(!opened.current().chosenPlay)
 assert.deepEqual(opened.requests,[])
 console.log('Unresolved search survives a saved manual choice and restoration.')
}
{
 const plan={...base,mode:'catalog',play:'snap',name:'Camera',item:'camera',scene:'aquarium'}
 const words='At the aquarium I photographed three jellyfish.'
 const f=await open(plan,words)
 assert.equal(f.game().specialist,'framingGame')
 const controls=['Setting','Time of day','Weather','Object picture','Object color']
 for(const key of controls)assert(f.get('label',key).hidden,key)
 f.change('Way to play','snap')
 for(const key of controls)assert(!f.get('label',key).hidden,key)
 const again=await open(f.save(),words)
 again.change('Way to play','remembered')
 assert.equal(again.game().specialist,'framingGame')
 assert.deepEqual(again.requests,[])
}
