// From the repository root, run node build-stories.mjs then node test-occasion.mjs.
// Exercise the shipped player and link codec with a tiny DOM. No network or credentials.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read=name=>readFileSync('.wrangler/story/dist/'+name,'utf8')
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
const player=read('pixel-flight.js')
const plots=['birthday','anniversary','friends','distance','christmas','valentine','graduation','thanks','family','newyear']
const jpeg='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAACAAIDAREAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAABv/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAVAQEBAAAAAAAAAAAAAAAAAAAGCP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ABg4qt//2Q=='
const wardrobe=[2,3,2,2,3,4,1,3,4,3,1,4,3]
const gift={
  to:'Jun <i>J</i>',from:'Leo & Jo',place:2,pet:1,suit:1,tone:2,item:0,joke:'',
  note:'Dear Jun,\nMy own <b>words</b> & “ours”.\n</script>\nP.S. Save me a seat.',
  stops:[['Court','One last shot.'],['Stage','You played four notes.'],['Bakery','A cookie for <Milo> & me.']].map(([place,body],i)=>({place,body,id:[0,51,68][i]}))
}
const base=[1,gift.to,gift.from,2,1,1,2,0,'',gift.note,gift.stops.map(m=>[m.id,m.place,m.body])]
const raw=tuple=>'p'+Buffer.from(JSON.stringify(tuple)).toString('base64url')
const v3=(key,crew=null)=>[3,...base.slice(1),crew,key]
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const photographed=value=>({...value,photo:jpeg,stops:value.stops.map(m=>({...m,photo:jpeg}))})
async function roundTrip(value,tuple){
  const token=await links.encode(value)
  if(tuple)assert.equal(token,raw(tuple),'The compact story tuple changed')
  const rebuilt=await links.decode(token)
  assert.deepEqual(rebuilt,value)
  return rebuilt
}

const noop=()=>{}
const context=new Proxy({measureText:t=>({width:String(t).length*10})},{get:(obj,key)=>obj[key]??noop})
const makePlayer=new Function('document','requestAnimationFrame','window','matchMedia','URL','setTimeout','localStorage',player+'\nreturn lantern')
function stage(){
  let html='',nodes={},press,download
  const docEvents={}
  const element=()=>({
    style:{},dataset:{},setAttribute:noop,focus:noop,click:noop,remove:noop,replaceChildren:noop,
    classList:{contains:()=>false,toggle:noop,remove:noop},
    getContext:()=>context,querySelector:()=>null,querySelectorAll:()=>[],
    getBoundingClientRect:()=>({top:0,left:0,width:350,height:210}),
    clientWidth:350,clientHeight:210,width:600,height:360,textContent:''
  })
  const root={...element(),addEventListener(name,fn){if(name==='click')press=fn},
    set innerHTML(value){
      html=value.replace(/<style>[\s\S]*?<\/style>/g,'')
      assert.doesNotMatch(html,/<i>J<\/i>|<b>words<\/b>|<Milo>|<\/script>/,'Raw author markup reached the page')
      nodes={}
      for(const [,id] of html.matchAll(/id="lf-([\w-]+)"/g))nodes[id]=element()
      const summary=nodes['plot-summary']
      if(summary){
        const preview=element()
        summary.querySelector=s=>s==='.plot-sneak'&&summary.innerHTML.includes('class="plot-sneak"')?preview:null
      }
    },
    querySelector:s=>s.includes('data-run')&&html.includes(s.slice(1,-1))
  }
  const fixed={lantern:root,app:element(),menu:element(),toggle:element()}
  const document={getElementById:id=>fixed[id]??nodes[id.slice(3)],createElement:element,
    querySelector:selector=>selector==='header .navbtn'?element():null,
    addEventListener:(k,f)=>docEvents[k]=f,body:{...element(),appendChild:noop}}
  const url={createObjectURL:blob=>{download=blob;return 'blob:local-test'},revokeObjectURL:noop}
  // Reduced motion enters the map synchronously, with no animation clock.
  const bindings=[document,noop,{scrollTo:noop,addEventListener:noop},()=>({matches:true}),url,noop]
  function click(name){
    const button=[...html.matchAll(/<button [^>]*?data-run="([^"]+)"[^>]*>(.*?)<\/button>/gs)].find(m=>m[2]===name)
    assert.ok(button,'Missing button '+name)
    press({target:{closest:()=>({dataset:{run:button[1]}})}})
  }
  return {click,bindings,node:id=>nodes[id],get html(){return html},get blob(){return download},
    enter:()=>docEvents.keydown({key:'Enter',preventDefault:noop}),
    get line(){return nodes.live?.textContent},get map(){return !!nodes.read}}
}

const firstLines=new Set()
function progress(ui,key,count){
  if(key)assert.ok(ui.html.includes('data-plot-count="'+count+'"'),key+' progress at '+count)
  else assert.doesNotMatch(ui.html,/data-plot-count=/,'Classic gift unexpectedly opted into a plot')
}
function readStory(ui,value,skip=false){
  const key=value.plot
  assert.ok(ui.html.includes(esc(value.to))&&ui.html.includes(esc(value.from)))
  ui.click('Open my gift')
  if(skip)ui.click('Skip intro')
  else{
    ui.click('Begin')
    const heard=[]
    for(let i=0;i<16&&!ui.map;i++){
      assert.ok(ui.line&&!ui.line.includes('{to}'),'Unfilled dialogue')
      heard.push(ui.line)
      ui.enter()
    }
    assert.equal(heard.length,10,key||'classic')
    assert.ok(heard[0].includes(value.to),'Dialogue should use their literal name')
    if(!key){
      assert.equal(heard[0],value.from+': '+value.to+'? Over here.')
      for(const m of value.stops)assert.ok(heard.some(line=>line.includes(m.place)))
    }
    assert.ok(!firstLines.has(heard[0]),'Repeated first line in '+key)
    firstLines.add(heard[0])
  }
  assert.ok(ui.map,'Expected the map after the intro')
  progress(ui,key,0)
  ui.click('Read without playing')
  for(let i=0;i<3;i++){
    progress(ui,key,i+1)
    assert.ok(ui.html.includes(esc(value.stops[i].body)))
    if(value.photo)assert.ok(ui.html.includes('data-slot="'+i+'"'))
    if(i<2)ui.click('Next memory')
  }
  ui.click('Open the letter')
  progress(ui,key,3)
  const letter=ui.html.match(/<article class="letter stack">([\s\S]*?)<\/article>/)?.[1]
  assert.ok(letter?.includes(esc(value.note))&&letter.includes(esc(value.from)),'Sender’s own letter and signature must survive')
  if(value.photo)assert.ok(letter.includes('data-slot="3"'))
}
async function exercise(value){
  const live=stage()
  makePlayer(...live.bindings)(value)
  readStory(live,value)
  // Follow the other route too. Enter each real game, choose Story only,
  // skip the two flights, and reach the same letter through the landing.
  live.click('Fly again')
  if(!live.map)live.click('Skip intro')
  live.click('Start playing')
  for(let i=0;i<3;i++){
    live.click('Start game')
    live.click('Story only')
    progress(live,value.plot,i+1)
    assert.ok(live.html.includes(esc(value.stops[i].body)))
    if(i<2){live.click('Fly to the next one');live.click('Skip flight')}
  }
  live.click('Fly home')
  live.click('Open the letter')
  progress(live,value.plot,3)
  assert.ok(live.html.includes(esc(value.note)))
  live.click('Save the whole gift to play offline')
  const file=await live.blob.text()
  assert.equal((file.match(/<\/script>/gi)||[]).length,1,'Unsafe script delimiter in download')
  const code=file.match(/<script>([\s\S]+)<\/script>/i)?.[1]
  assert.ok(code,'Missing standalone player')
  const offline=stage()
  new Function('document','requestAnimationFrame','window','matchMedia','URL','setTimeout',code)(...offline.bindings)
  readStory(offline,value,true)
  assert.doesNotMatch(offline.html,/Save the whole gift to play offline/)
}

await exercise(await roundTrip(gift,base))
assert.equal(await links.encode({...gift,plot:undefined}),raw(base))
for(const crew of [wardrobe,[...wardrobe,4,1]]){
  await roundTrip({...gift,crew},[2,...base.slice(1),crew])
  await roundTrip(photographed({...gift,crew}))
}
console.log('Classic v1/v2 gifts, original dialogue, escaping and offline replay passed.')
for(const key of plots){
  for(const crew of [null,wardrobe,[...wardrobe,4,1]]){
    const value={...gift,plot:key,...(crew?{crew}:{})}
    await roundTrip(value,v3(key,crew))
    const restored=await roundTrip(photographed(value))
    if(!crew)await exercise(restored)
  }
}
for(const bad of [null,'',' ','Birthday','birthday ','__proto__','constructor','toString','<b>friends</b>',0,1,true,{},['friends']]){
  await assert.rejects(links.encode({...gift,plot:bad}),undefined,'Bad plot accepted by encoder '+JSON.stringify(bad))
  await assert.rejects(links.decode(raw(v3(bad))),undefined,'Bad plot accepted by decoder '+JSON.stringify(bad))
}
for(const bad of [v3('friends').slice(0,-1),v3('thanks').concat(1),v3('family',[]),v3('birthday',[...wardrobe,1,6]),[2,...base.slice(1),null,'birthday']]){
  await assert.rejects(links.decode(raw(bad)))
}
assert.equal(firstLines.size,plots.length+1)
console.log('All '+plots.length+' plots passed with photos and optional wardrobes, progress, sender letters, offline skip and invalid ID rejection.')

// Run the storefront's actual hash router. Intercept only the handoff to the
// player so we can compare each public sample with its editor preview.
const store=new Function('document','window','location','history','lantern','localStorage','GiftCheckout','stopWinter','fetch',
  read('flight-stories.js')+'\n'+read('pixel-store.js')+'\nreturn {host,studio,render}')
const draftKey='lantern.flight.3'
const cache=new Map()
const storage={getItem:key=>cache.get(key)??null,setItem:(key,v)=>cache.set(key,v),removeItem:key=>cache.delete(key)}
async function shop(first){
  const ui=stage(),[document,,window]=ui.bindings
  const location={hash:first}
  const history={replaceState(a,b,hash){location.hash=hash}}
  const lantern=makePlayer(...ui.bindings,storage)
  let sample
  function init(payload,host){
    const studio=lantern(payload,host)
    studio.play=value=>{sample=value}
    return studio
  }
  const photos=async path=>{
    assert.equal(path,'keepsakes.json')
    return {json:()=>({})}
  }
  const {host,studio,render}=store(document,window,location,history,init,storage,{pricing:noop},noop,photos)
  const settle=()=>new Promise(resolve=>setImmediate(resolve))
  await settle()
  return {host,studio,ui,async at(hash){
    sample=undefined
    location.hash=hash
    render()
    await settle()
    return sample
  }}
}

const {studio,host,at}=await shop('#create')
assert.equal(studio.hasDraft(),false)
const examples=new Map()
for(const key of plots){
  const sample=await at('#story/'+key)
  assert.equal(sample?.plot,key,'Sample route for '+key)
  assert.equal(sample.stops.length,3)
  for(const stop of sample.stops)assert.ok(studio.games[stop.id]&&stop.body.trim(),'Missing memory in '+key)
  assert.ok(sample.note.trim())
  examples.set(key,sample)
}
assert.equal(new Set([...examples.values()].map(v=>v.note)).size,plots.length,'Repeated sample letter')
assert.equal(new Set([...examples.values()].flatMap(v=>v.stops.map(m=>m.body))).size,3*plots.length,'Repeated sample memory')
for(const [i,key] of ['birthday','friends','anniversary','distance','christmas'].entries()){
  assert.deepEqual(await at('#sample/'+i),examples.get(key),'Original gallery sample differs from #story/'+key)
}
assert.equal(studio.hasDraft(),false,'Playing a sample silently started a draft')
assert.equal(cache.get(draftKey),undefined)
host.makeOccasion('graduation')
const fresh=JSON.parse(cache.get(draftKey))
assert.equal(fresh.plot,'graduation')
assert.ok(!fresh.to&&!fresh.from&&!fresh.note&&fresh.stops.every(m=>!m.body&&!m.demoPrint),'Sample contents leaked into draft')
assert.ok(studio.hasDraft())
assert.equal(studio.resumeStep(),0)

// Start over with a fresh player bound to the same saved bytes. Exercise the
// editor's real select, including the empty "Just because" value.
const editor=await shop('#create')
assert.match(editor.ui.html,/<option value="graduation" selected>/)
for(const key of [...plots,'']){
  const field=editor.ui.node('occasion')
  field.value=key
  field.onchange()
  assert.equal(JSON.parse(cache.get(draftKey)).plot,key||undefined)
  const sneak=editor.ui.node('plot-summary').querySelector('.plot-sneak')
  if(!key){assert.equal(sneak,null);continue}
  const before=cache.get(draftKey)
  sneak.onclick()
  editor.ui.click('Skip intro')
  editor.ui.click('Read without playing')
  const expected=examples.get(key)
  for(const stop of expected.stops){
    assert.ok(editor.ui.html.includes(esc(stop.body)),'Editor preview uses a different memory for '+key)
    editor.ui.click(stop===expected.stops[2]?'Open the letter':'Next memory')
  }
  assert.ok(editor.ui.html.includes(esc(expected.note)),'Editor preview uses a different letter for '+key)
  editor.ui.click('Exit')
  assert.ok(editor.ui.html.includes('<option value="'+key+'" selected>'),'Lost selection after preview')
  assert.equal(cache.get(draftKey),before,'Preview modified the saved draft')
}
assert.equal(editor.studio.hasDraft(),false)
for(const key of ['birthday','friends','']){
  const original={...photographed(gift),...(key?{plot:key}:{})}
  assert.ok(editor.studio.reopen(original))
  const before=cache.get(draftKey)
  editor.host.makeOccasion('family')
  assert.equal(cache.get(draftKey),before,'Selecting a sample replaced an existing draft')
  await editor.at('#create')
  assert.ok(editor.ui.html.includes('value="'+esc(gift.to)+'"'))
  const field=editor.ui.node('occasion')
  field.value='graduation'
  field.onchange()
  const edited=JSON.parse(cache.get(draftKey))
  assert.deepEqual(edited,{...JSON.parse(before),plot:'graduation'},'Changing the occasion rewrote the gift')
}
console.log('Unique public stories, editor selection, saved drafts and sample isolation passed.')
