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
  emit(name){for(const f of listeners.get(name)||[])f()}
 }
}
function setup({decoding=false,object=plan.name,way=plan.mode,reply=plan}={}){
 const captions=[],calls=[],kept=[],watchers=new Set(),timers=new Set(),gate=pending()
 const tray=node(),dom={body:node(),createElement:node,querySelector:()=>tray,dispatchEvent:e=>captions.push(e.detail)}
 const requests=[]
 let cast={object,way,parts:[{role:'main',name:'kept selection',art:'local'}]},stage='old stage'
 const mock=async(url,init)=>{
  const body=JSON.parse(init.body)
  calls.push(body.action||'plan');requests.push(body)
  if(body.action)return Response.json({reason:'visitor'},{status:429})
  if(!decoding)await gate.wait
  if(reply==='offline')throw Error('offline')
  return {ok:true,status:200,json:async()=>{if(decoding)await gate.wait;return {plan:reply}}}
 }
 class Observer{
  constructor(cb){this.cb=cb}
  observe(){watchers.add(this)}
  disconnect(){watchers.delete(this)}
 }
 const designer=new Function('document','MutationObserver','fetch','setTimeout','clearTimeout','setInterval','clearInterval','localStorage',
  code.slice(first,end)+'\nreturn createDesigner()')(dom,Observer,mock,noop,noop,fn=>{timers.add(fn);return fn},fn=>timers.delete(fn),{getItem:()=>null})
 const rejected=[]
 function open(work,slot=0){
  const input=node(),anchor=node()
  input.value=words
  const form=designer.mount({input,anchor,existing:plan,current:()=>true,work,slot,
   stage:{get:()=>stage,set:value=>{stage=value;rejected.push('stage')}},cast:{get:()=>cast,set:value=>{cast=value;rejected.push('cast')}},
   show:p=>({goal:p.title,limits:storySchema().properties}),
   keep:(p,w)=>{kept.push({slot,p,w});return true}})
  const panel=anchor.panel
  return {input,form,button:panel.querySelector('.scene-start'),editor:panel.querySelector('.scene-draft'),status:panel.querySelector('.scene-status'),
   leave(){panel.isConnected=false;for(const watcher of watchers)watcher.cb()}}
 }
 return {open,calls,requests,gate,kept,captions,rejected,tick(){for(const fn of timers)fn()}}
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
 assert.deepEqual(t.calls,['plan','backdrop','cast'])
 assert.deepEqual(t.rejected,['stage','cast'])
 for(const request of t.requests.slice(1)){
  assert.equal(request.play,'composed')
  assert.equal(request.memory,words)
  assert.equal(request.setting,reply.score.backdrop)
  assert.deepEqual(request.subjects,reply.score.objects.map(o=>o.name))
  assert(!request.score&&!request.plan)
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
