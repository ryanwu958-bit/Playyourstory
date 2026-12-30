// After node build-stories.mjs. Run the standard bundled editor against a
// synthetic document and delayed plan responses. No real requests or photos.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
const {storySchema}=await import(resolve('scene-design.mjs'))
const code=readFileSync('.wrangler/story/dist/pixel-store.js','utf8')
const first=code.indexOf('function playAs('),end=code.indexOf('// One studio session serves',first)
assert(first>=0&&end>first)
const next=()=>new Promise(done=>setImmediate(done)),noop=()=>{}
const {samples}=await import(resolve('tools/score-fixtures.mjs'))
const [words,plan]=samples[0]
const pending=()=>{let release;const wait=new Promise(done=>release=done);return {wait,release}}
function node(){
 const fields=new Map(),listeners=new Map()
 return {value:'',textContent:'',children:[],isConnected:true,scrollIntoView:noop,focus:noop,
  querySelector(q){if(!fields.has(q))fields.set(q,node());return fields.get(q)},
  append(child){this.children.push(child)},replaceChildren(){this.children=[]},insertBefore(child){this.append(child)},
  setAttribute:noop,removeAttribute:noop,remove(){this.isConnected=false},after(el){this.panel=el},
  get childElementCount(){return this.children.length},
  addEventListener(name,f){listeners.set(name,[...listeners.get(name)||[],f])},
  emit(name){for(const f of listeners.get(name)||[])f()},
  dispatchEvent(e){this.emit(e.type)}
 }
}
// Real stage fitting and sprite cut-out against tiny synthetic image data.
const jpeg='data:image/jpeg;base64,/9j/new',png='data:image/png;base64,iVBORnew'
class TestImage{
 async decode(){this.naturalWidth=this.naturalHeight=320}
}
function canvas(){
 const ctx={drawImage:noop,fillRect:noop,fillText:noop,moveTo:noop,lineTo:noop,stroke:noop,beginPath:noop,putImageData:noop,
  getImageData(x,y,w,h){
   const data=new Uint8ClampedArray(w*h*4)
   for(let i=0;i<w*h;i++){
    if(w===16)data.set([i%3?40:210,60,100,255],4*i)
    else if(i%w>w/4&&i%w<w*.75&&i>w*h/4&&i<w*h*.75)data.set([140,70,40,255],4*i)
   }
   return {data}
  }}
 return {getContext:()=>ctx,toDataURL:type=>type==='image/jpeg'?jpeg:png}
}
function setup({decoding=false,object=plan.name,way=plan.mode,reply=plan,paint=false}={}){
 const captions=[],calls=[],kept=[],watchers=new Set(),timers=new Set(),gate=pending()
 const tray=node(),dom={body:node(),createElement:tag=>tag==='canvas'?canvas():node(),querySelector:()=>tray,dispatchEvent:e=>captions.push(e.detail)}
 const requests=[],images=pending(),accepted=[]
 let cast={object,way,parts:[{role:'main',name:'kept selection',art:'local'}]},stage='old stage'
 const mock=async(url,init)=>{
  const body=JSON.parse(init.body)
  calls.push(body.action||'plan');requests.push(body)
  if(paint&&url==='/api/check')return Response.json({redo:[]})
  if(paint&&body.action){
   if(body.action==='cast')return Response.json({cast:{main:{name:reply.name,look:'golden'},things:[]}})
   await images.wait
   return Response.json({image:body.action==='backdrop'?'/9j/new':'iVBORnew'})
  }
  if(body.action)return Response.json({reason:'visitor'},{status:429})
  if(!decoding)await gate.wait
  if(reply==='offline')throw Error('offline')
  if(reply==='question')return Response.json({question:'你还记得当时做了什么？',ideas:[]})
  return {ok:true,status:200,json:async()=>{if(decoding)await gate.wait;return {plan:reply}}}
 }
 class Observer{
  constructor(cb){this.cb=cb}
  observe(){watchers.add(this)}
  disconnect(){watchers.delete(this)}
 }
 const designer=new Function('document','MutationObserver','fetch','setTimeout','clearTimeout','setInterval','clearInterval','localStorage','Image','CompressionStream',
  code.slice(first,end)+'\nreturn createDesigner()')(dom,Observer,mock,noop,noop,fn=>{timers.add(fn);return fn},fn=>timers.delete(fn),{getItem:()=>null},TestImage,undefined)
 const rejected=[]
 function open(work,slot=0){
  const input=node(),anchor=node()
  input.value=words
  const form=designer.mount({input,anchor,existing:plan,current:()=>true,work,slot,
   stage:{get:()=>stage,set:value=>{stage=value;rejected.push('stage')}},cast:{get:()=>cast,set:value=>{cast=value;rejected.push('cast')}},
   show:p=>({goal:p.title,limits:storySchema().properties,accept:()=>accepted.push({p,cast,stage})}),
   keep:(p,w)=>{kept.push({slot,p,w});return true}})
  const panel=anchor.panel
  return {input,form,output:panel.querySelector('.memory-output'),button:panel.querySelector('.scene-start'),editor:panel.querySelector('.scene-draft'),status:panel.querySelector('.scene-status'),
   leave(){panel.isConnected=false;for(const watcher of watchers)watcher.cb()}}
 }
 return {open,calls,requests,gate,images,accepted,kept,captions,rejected,saved:()=>({stage,cast}),tick(){for(const fn of timers)fn()}}
}
{
 const t=setup({reply:'question'}),f=t.open({})
 f.input.value='难忘的那天。';f.input.emit('input')
 t.gate.release()
 await f.form.request();await next()
 const [answer,submit]=f.output.children[2].children
 answer.value='你牵我手';answer.oninput()
 assert.equal(submit.disabled,false)
 submit.onclick();await next();await next()
 assert.equal(t.requests[1].memory,'难忘的那天。你牵我手')
 assert.equal(t.requests[1].asked,true)
 f.input.value='A different day, with no follow-up answer.';f.input.emit('input')
 await f.form.request();await next()
 assert.equal(t.requests[2].asked,undefined)
}
for(const options of [{},{decoding:true},{object:'different'},{way:'different'}]){
 const t=setup(options),form=t.open({})
 await next()
 const job=form.form.request()
 await next();form.leave();t.gate.release();await job;await next()
 assert.deepEqual(t.kept,[{slot:0,p:plan,w:words}])
 assert.deepEqual(t.calls,options.object||options.way?['plan','cast']:['plan'])
 assert(t.captions.includes('scene_kept_away'));assert.deepEqual(t.rejected,[])
}
for(const away of [true,false]){
 // Changing only a supporting object must also repaint the location and
 // subjects. No personal detail from another stop travels with the request.
 const reply=structuredClone(plan)
 reply.score.objects[1].name='plate'
 const t=setup({reply}),page=t.open({})
 await next()
 const job=page.form.request()
 await next()
 if(away)page.leave()
 t.gate.release();await job;await next()
 assert.deepEqual(t.calls,['plan','backdrop','layer','layer','cast'])
 assert.deepEqual(t.requests.filter(r=>r.action==='layer').map(r=>r.plane).sort(),['middle','near'])
 assert.deepEqual(t.rejected,away?['stage','cast']:[])
 for(const request of t.requests.slice(1)){
  assert.equal(request.play,'composed')
  assert.equal(request.memory,words)
  assert.equal(request.setting,reply.score.backdrop)
  assert.deepEqual(request.subjects,reply.score.objects.map(o=>o.name))
  assert(!request.score&&!request.plan)
 }
}
for(const decision of ['dismiss','back','accept'])for(const ready of [true,false]){
 const reply=structuredClone(plan)
 reply.score.objects[1].name='plate'
 const work={},t=setup({reply,paint:true}),page=t.open(work),before=t.saved()
 await next()
 const job=page.form.request()
 t.gate.release();await job;await next()
 assert(t.calls.includes('sprite')&&t.calls.includes('backdrop'))
 const finish=async()=>{t.images.release();await next();await next()}
 if(ready){
  await finish()
  assert.equal(work.preview.stage,jpeg)
  assert.equal(work.preview.cast.parts[1].name,'plate')
 }
 assert.deepEqual(t.saved(),before,'preview must leave both saved images alone')
 assert.deepEqual(t.rejected,[])
 const actions=page.editor.children.find(el=>el.className==='scene-actions')
 if(decision==='back'){page.leave();t.open(work)}
 else actions.children.find(el=>el.textContent===(decision==='accept'?'Use this game':'Dismiss')).onclick()
 if(!ready)await finish()
 assert(!work.preview)
 if(decision==='accept'){
  assert.equal(t.accepted.length,1)
  assert.deepEqual(t.accepted[0].p,reply)
  assert.equal(t.accepted[0].stage,ready?jpeg:'')
  assert.equal(t.saved().stage,jpeg)
  assert.equal(t.saved().cast.parts[1].art,png)
 }else{
  assert.deepEqual(t.accepted,[])
  assert.deepEqual(t.rejected,[])
  assert.deepEqual(t.saved(),before)
 }
}
{
 // A prior game may already have been kept before requesting another
 // version. Returning to that same stop should join its pending request.
 const t=setup({reply:{...plan,title:'The new version'}}),work={}
 const a=t.open(work)
 await next()
 const job=a.form.request()
 await next();a.leave()
 const b=t.open(work)
 await next()
 assert(b.button.disabled&&b.editor.inert)
 const duplicate=b.form.request()
 await next()
 assert.deepEqual(t.calls,['plan'])
 t.gate.release();await Promise.all([job,duplicate]);t.tick()
 assert(!b.button.disabled&&!b.editor.inert)
 assert.equal(t.kept.length,1)
 const head=b.editor.children.find(q=>q.className==='scene-title')
 assert.equal(head?.children[0].textContent,'The new version')
 assert.deepEqual(t.calls,['plan'])
}
for(const reply of [null,'offline']){
 const t=setup({reply}),work={}
 const a=t.open(work)
 await next()
 const job=a.form.request();await next();a.leave()
 const b=t.open(work);await next()
 t.gate.release();await job;t.tick()
 assert(!b.button.disabled&&!b.editor.inert)
 const head=b.editor.children.find(q=>q.className==='scene-title')
 assert.equal(head?.children[0].textContent,plan.title)
 assert.match(b.status.textContent,/could not be made/)
 assert.equal(t.kept.length,0)
 assert.deepEqual(t.calls,['plan'])
}
{
 const t=setup(),work={}
 const a=t.open(work)
 await next()
 const job=a.form.request();await next();a.leave()
 const b=t.open(work);await next()
 b.input.value='A completely different memory';b.input.emit('input')
 b.status.textContent='New input'
 t.gate.release();await job;t.tick()
 assert.equal(b.status.textContent,'New input')
 assert(!b.button.disabled&&!b.editor.inert)
}
{
 const t=setup(),a=t.open({},0),b=t.open({},1)
 await next()
 const jobs=[a.form.request(),b.form.request()]
 await next();a.leave();b.leave();t.gate.release();await Promise.all(jobs)
 assert.deepEqual(t.kept.map(q=>q.slot).sort(),[0,1])
 assert.deepEqual(t.calls,['plan','plan'])
}
console.log('Editor handoff passed for existing choices, in-flight redesign, edits, matching art, changed objects, and independent slots.')
