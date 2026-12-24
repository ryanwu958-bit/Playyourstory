// Run with Node. Exercise the real editor through the same delegated clicks as the page.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const path=require('node:path')
const filename=path.join(__dirname,'dist','pixel-flight.js')
const player=new vm.Script(fs.readFileSync(filename,'utf8')+'\nlantern(null,host)',{filename})

function editor(reduced){
  const tasks=new Map(),storage=new Map()
  let step,clock=0,serial=0
  const context={setTransform(){},save(){},restore(){},fillRect(){},clearRect(){}}
  // Only the editor's text, IDs and actions are needed. Skip canvas rendering.
  class Element {
    constructor(tag,attrs='',parent){
      this.tag=tag
      this.parent=parent
      this.children=[]
      this.attrs=Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(([,k,v])=>[k,v]))
      this.dataset={run:this.attrs['data-run'],cover:this.attrs['data-cover']}
      this.value=this.attrs.value||''
      this.disabled=/\sdisabled\b/.test(attrs)
      this.width=+this.attrs.width
      this.height=+this.attrs.height
    }
    get isConnected(){return this===root||!!this.parent?.isConnected}
    get textContent(){return this.children.map(n=>n.textContent??n).join('').replaceAll('&amp;','&')}
    set textContent(value){this.replaceChildren();this.children.push(String(value))}
    replaceChildren(){for(const n of this.children)if(n instanceof Element)n.parent=null;this.children=[]}
    set innerHTML(html){
      this.replaceChildren()
      let el=this
      for(const [token,closing,tag,attrs] of html.replace(/<style>[^]*?<\/style>/g,'').matchAll(/<(\/?)([a-z0-9]+)([^>]*)>|[^<]+/gi)){
        if(!tag){el.children.push(token);continue}
        if(closing){el=el.parent;continue}
        const child=new Element(tag,attrs,el)
        el.children.push(child)
        if(!['input','br','img','hr'].includes(tag))el=child
      }
      for(const child of this.all())if(child.tag==='textarea')child.value=child.textContent
    }
    *all(){yield this;for(const c of this.children)if(c instanceof Element)yield* c.all()}
    querySelector(selector){return [...this.all()].find(el=>el.dataset.run&&selector==='[data-run="'+el.dataset.run+'"]')}
    querySelectorAll(){return []}
    closest(sel){if(sel==='button[data-run]'&&this.dataset.run)return this}
    addEventListener(name,fn){this['on'+name]=fn}
    setAttribute(key,value){this.attrs[key]=value}
    getContext(){return context}
    scrollIntoView(){}
    focus(){}
  }
  const root=new Element('main','id="lantern"')
  root.clientWidth=900
  const byId=id=>[...root.all()].find(el=>el.attrs.id===id)||null
  const app=player.runInNewContext({
    document:{getElementById:byId,addEventListener(){}},window:{scrollTo(){}},
    host:{editing(n){step=n},appear(){}},matchMedia:()=>({matches:reduced}),
    localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
    requestAnimationFrame(){},performance:{now:()=>clock},
    setTimeout(fn,delay=0){tasks.set(++serial,{fn,time:clock+delay});return serial},
    clearTimeout:key=>tasks.delete(key)
  })
  function flush(){
    for(let n=0;tasks.size;n++){
      assert(n<200,'The draw should finish')
      const [key,next]=[...tasks].sort((a,b)=>a[1].time-b[1].time)[0]
      tasks.delete(key);clock=next.time;next.fn()
    }
  }
  const button=name=>[...root.all()].find(el=>el.dataset.run&&el.textContent.trim()===name&&!el.disabled)
  function click(name){
    const target=button(name)
    assert(target,'Missing action: '+name)
    root.onclick({target})
  }
  function type(name,text){
    const target=byId('lf-'+name)
    target.value=text
    target.oninput({target})
  }
  const covers=()=>[...root.all()].filter(el=>el.dataset.cover!==undefined).map(el=>+el.dataset.cover)
  const draft=()=>JSON.parse(storage.get('lantern.flight.3'))
  app.edit(1)
  return {app,root,byId,flush,button,click,type,covers,draft,tasks,get step(){return step}}
}

function waiting(ui){
  assert.deepEqual(ui.covers(),[],'Typing alone should never pick a game')
  assert.doesNotMatch(ui.root.textContent,/Other possibilities|What felt right|Borrow a detail|Browse all games/i)
  assert(!ui.button('Next memory'),'The next step must wait for a match')
  assert.equal(ui.button('Lock & match')?.attrs.id,'lf-lock')
  assert(!ui.byId('lf-body').readOnly && !ui.byId('lf-loc').readOnly)
}
function result(ui,index){
  const stop=ui.draft().stops[index]
  assert(ui.app.games[stop.id],'Expected a saved game')
  assert.deepEqual(ui.covers(),[stop.id],'Show exactly one matching game')
  assert.doesNotMatch(ui.root.textContent,/Other possibilities|What felt right|Browse all games/i)
  assert.equal(stop.fixed,true)
  assert(ui.byId('lf-body').readOnly && ui.byId('lf-loc').readOnly)
  assert.equal(ui.button(index===2?'Write the letter':'Next memory')?.attrs.id,'lf-continue')
}
for(const reduced of [false,true]){
  const ui=editor(reduced)
  assert.equal(ui.byId('lf-body').value,'')
  waiting(ui)
  ui.click('Lock & match')
  assert.match(ui.byId('lf-err').textContent,/write a memory/i)
  waiting(ui)
  ui.type('loc','The bridge')
  ui.type('body','We shared an umbrella and walked home')
  ui.flush()
  waiting(ui)
  ui.click('Lock & match')
  if(reduced)result(ui,0)
  else{
    assert.match(ui.byId('lf-draw-label').textContent,/finding/i)
    assert(ui.byId('lf-body').readOnly && ui.byId('lf-loc').readOnly)
    assert.deepEqual(ui.covers(),[])
    assert(ui.tasks.size,'A draw should begin before revealing the game')
    assert(!ui.button('Next memory'))
  }
  ui.flush()
  result(ui,0)
  assert.equal(ui.draft().stops[0].id,103)
  ui.click('Next memory')
  assert.equal(ui.step,2)
  ui.type('body','idk')
  ui.flush()
  waiting(ui)
  ui.click('Lock & match')
  ui.flush()
  result(ui,1)
  const locked=ui.draft().stops[1]
  ui.click('Edit memory')
  assert.deepEqual(ui.draft().stops[1],locked,'Opening the editor must keep the game')
  assert.equal(ui.button('Back to game')?.attrs.id,'lf-done')
  assert(!ui.byId('lf-body').readOnly)
  ui.click('Back to game')
  result(ui,1)
  ui.click('Edit memory')
  assert.equal(ui.byId('lf-body').value,'idk')
  ui.type('body','We stayed on a video call until 3am')
  waiting(ui)
  assert.equal(ui.draft().stops[1].id,-1,'Writing a new memory must reopen matching')
  ui.click('Lock & match')
  ui.flush()
  result(ui,1)
  ui.click('Next memory')
  assert.equal(ui.step,3)
  ui.type('body','We shared an umbrella and walked home')
  ui.click('Lock & match')
  ui.flush()
  result(ui,2)
  assert.equal(new Set(ui.draft().stops.map(m=>m.id)).size,3)
  ui.click('Write the letter')
  assert.equal(ui.step,4)
}

const stale=editor(false)
stale.type('body','We played basketball together')
stale.click('Lock & match')
assert(stale.tasks.size)
stale.click('3rd stop')
assert.equal(stale.step,3)
stale.flush()
assert.equal(stale.byId('lf-body').value,'')
waiting(stale)
assert.equal(stale.draft().stops[0].id,-1)
assert.equal(stale.draft().stops[2].id,-1)
console.log('Moment editor passed: manual matching, one result, fallback, reduced motion and navigation during a draw.')
