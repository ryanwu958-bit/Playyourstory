/* Run from the checkout: node test-wardrobe.cjs. No network or API keys. */
const assert=require('node:assert/strict'),fs=require('node:fs')
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const player=read('pixel-flight.js')
const links=new Function(read('flight-links.js')+';return FlightLinks')()
const vault=new Function(read('gift-vault.js')+';return GiftVault')()
const noop=()=>{}
const {createCanvas}=(()=>{try{return require('@napi-rs/canvas')}catch{return {}}})()
const key='lantern.flight.3'
const settings=[7,14,10,5,6,9,8,7,14,10,5,6,6,6,6]
const full=[2,3,2,2,3,4,1,3,4,3,1,4,3]
const withFaces=[...full,4,1]
const raw=data=>'p'+Buffer.from(JSON.stringify(data)).toString('base64url')
const make=()=>({to:'Pip',from:'Félix',place:3,pet:0,suit:1,tone:2,item:0,joke:'',note:'Home 🧣',
  stops:['Our game','The lake','The ferry'].map((body,i)=>({id:i,place:'',body}))})
const tuple=[1,'Pip','Félix',3,0,1,2,0,'','Home 🧣',[[0,'','Our game'],[1,'','The lake'],[2,'','The ferry']]]
const jpeg='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAACAAIDAREAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAABv/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAVAQEBAAAAAAAAAAAAAAAAAAAGCP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ABg4qt//2Q=='
async function linksRoundTrip(){
 assert.equal(await links.encode(make()),raw(tuple))
 assert.deepEqual(await links.decode(raw(tuple)),make())
 const extended=[2,...tuple.slice(1),full], gift={...make(),crew:full}
 assert.equal(await links.encode(gift),raw(extended))
 assert.deepEqual(await links.decode(raw(extended)),gift)
 // Two extra slots carry a beard or freckles. The version number stays the same.
 const faces={...gift,crew:withFaces}
 assert.deepEqual(await links.decode(await links.encode(faces)),faces)
 const code=raw(extended)
 const id='0123456789abcdef'.repeat(2),sealed=await vault.seal(id,code)
 assert.deepEqual(await links.decode(await vault.open(id,sealed.box,sealed.key)),gift)
 for(let i=0;i<settings.length;i++){
  for(const num of [-1,null,'1',true,1.4,settings[i]]){
   const bad=withFaces.slice()
   bad[i]=num
   await assert.rejects(links.encode({...gift,crew:bad}))
   await assert.rejects(links.decode(raw([2,...tuple.slice(1),bad])))
  }
  for(let j=0;j<settings[i];j++){
   const crew=withFaces.slice()
   crew[i]=j
   const next={...gift,crew}
   assert.deepEqual(await links.decode(await links.encode(next)),next)
  }
 }
 for(const crew of [[],{},full.slice(1),[...full,3],[...withFaces,1],new Array(full.length),1,'none']){
  await assert.rejects(links.encode({...gift,crew}))
  await assert.rejects(links.decode(raw([2,...tuple.slice(1),crew])))
 }
 for(const bad of [[1,...extended.slice(1)],[2,...tuple.slice(1)],[3,...extended.slice(1)],extended.concat(0)]){
  await assert.rejects(links.decode(raw(bad)))
 }
 assert(links.validPhoto(jpeg))
 for(const length of [0,4900]){
  const present={...gift,note:'星'.repeat(length)+'🌻',stops:gift.stops.map(m=>({...m,photo:jpeg})),photo:jpeg}
  const token=await links.encode(present)
  assert.equal(token.slice(0,2),length?'jz':'jp')
  const seal=await vault.seal(id,token)
  assert.deepEqual(await links.decode(await vault.open(id,seal.box,seal.key)),present)
 }
 console.log('Legacy and custom gifts round-trip with photos, compression and order encryption. Invalid styles rejected.')
}
function studio(storage=new Map(),reduced=false){
 let raw='',nodes={},drawFrame,downloads=[],click,scroll=0
 const grad={addColorStop:noop},ctx=new Proxy({createRadialGradient:()=>grad,createLinearGradient:()=>grad},{get:(o,k)=>o[k]||noop})
 function canvas(w,h){return createCanvas?createCanvas(w,h):{width:w,height:h,getContext:()=>ctx}}
 const root={addEventListener(k,fn){if(k==='click')click=fn},querySelectorAll:()=>[],
  querySelector:s=>s.includes('data-run')&&raw.includes(s.slice(1,-1)),
  getBoundingClientRect:()=>({top:0}),
  set innerHTML(value){
   raw=value.replace(/<style>[^]*?<\/style>/g,'')
   nodes={}
   for(const [,tag,attrs] of raw.matchAll(/<([a-z0-9]+)\s+([^>]+)>/g)){
    const a=Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(([,k,v])=>[k,v]))
    if(!a.id?.startsWith('lf-'))continue
    const el=tag==='canvas'?canvas(+a.width,+a.height):{}
    Object.assign(el,{style:{},attrs:a,dataset:{run:a['data-run']},textContent:'',value:a.value||'',setAttribute(k,v){a[k]=v},
     getBoundingClientRect:()=>({top:376,left:0,width:440,height:264}),scrollIntoView(){scroll++},focus:noop,
     closest:()=>el,hidden:/\bhidden\b/.test(attrs)})
    assert(!nodes[a.id],'Duplicate ID '+a.id)
    nodes[a.id]=el
   }
  }
 }
 const doc={body:{classList:{contains:()=>false},appendChild:noop},getElementById:id=>id==='lantern'?root:nodes[id],addEventListener:noop,
   createElement:tag=>tag==='canvas'?canvas(1,1):{remove:noop,click:noop}}
 const host={editing:noop,appear:noop,pricing:noop}
 const frame=fn=>drawFrame=fn
 const store={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}
 const url={createObjectURL(blob){downloads.push(blob);return 'blob:test'},revokeObjectURL:noop}
 const globals={document:doc,requestAnimationFrame:frame,window:{scrollTo:noop},matchMedia:()=>({matches:reduced}),localStorage:store,host,URL:url,setTimeout:noop}
 const run=code=>new Function(...Object.keys(globals),code)(...Object.values(globals))
 const app=run(player+';return lantern(null,host)')
 const el=n=>nodes['lf-'+n]
 function press(n){const target=el(n);assert(target?.dataset.run,'Missing button '+n);click({target})}
 function change(n,v){const target=el(n);target.value=String(v);(target.onchange||target.oninput)({target})}
 return {app,el,press,change,downloads,run,draw:()=>drawFrame(100),storage,markup:()=>raw,draft:()=>JSON.parse(storage.get(key))}
}
async function tryOut(reduced){
 const ui=studio(undefined,reduced)
 const {app,el,press,change,draft}=ui
 app.edit(0)
 assert(el('dressing').hidden)
 change('to','<b>Éowyn</b>')
 change('from','Jules')
 assert.equal(el('who0').textContent,'<b>Éowyn</b>')
 assert.equal(el('who1').textContent,'Jules')
 assert(!ui.markup().includes('<b>Éowyn</b>'))
 const original=el('world')
 const pixel=i=>el('figure'+i).toBuffer?.('image/png')
 const self=pixel(0),other=pixel(1)
 press('person0')
 assert(!el('dressing').hidden)
 assert.equal(el('person0').attrs['aria-expanded'],'true')
 assert.equal(el('person1').attrs['aria-expanded'],'false')
 assert.equal(draft().crew,undefined)
 for(let [k,v] of Object.entries({hat:2,specs:2,scarf:3}))change('fit-'+k,v)
 press('fit-cut3')
 press('fit-dye2');press('fit-tone3');press('fit-suit4')
 if(createCanvas)assert.notDeepEqual(self,pixel(0))
 assert.deepEqual(other,pixel(1))
 assert.equal(draft().tone,3)
 assert.equal(draft().suit,4)
 assert.deepEqual(draft().crew,[2,3,2,2,3,2,1,1,1,0,0,0,0])
 press('fur3')
 assert.equal(el('fur3').attrs['aria-pressed'],'true')
 assert.equal(el('fur0').attrs['aria-pressed'],'false')
 assert.equal(draft().crew[12],3)
 if(createCanvas)assert(new Set(Array.from({length:6},(_,i)=>el('coat'+i).toBuffer('image/png').toString('base64'))).size===6)
 const first=pixel(0)
 press('person1')
 assert.equal(el('person0').attrs['aria-expanded'],'false')
 assert.equal(el('person1').attrs['aria-expanded'],'true')
 assert.equal(el('fit-tone1').attrs['aria-pressed'],'true')
 assert.equal(el('fit-suit2').attrs['aria-pressed'],'true')
 assert.equal(el('fit-hat').value,'1')
 press('fit-cut7')
 assert.equal(el('fit-hat').value,'2','Choosing a haircut takes off a hat that would hide it')
 assert(el('palette-dye').hidden)
 press('fit-cut4')
 change('fit-face',4)
 assert.equal(draft().crew.length,15)
 assert.deepEqual(draft().crew.slice(13),[0,4])
 change('fit-face',0)
 assert.equal(draft().crew.length,13,'Unused facial slots are not stored')
 assert(!el('palette-dye').hidden)
 for(let [k,v] of Object.entries({hat:3,specs:1,scarf:4}))change('fit-'+k,v)
 press('fit-dye3');press('fit-suit4')
 assert.deepEqual(first,pixel(0))
 if(createCanvas)assert.notDeepEqual(other,pixel(1))
 assert.deepEqual(draft().crew,full)
 assert.equal(draft().tone,3)
 assert.equal(draft().suit,4)
 for(const id of [1,2,0]){
  press('pet'+id)
  assert(!el('fur').hidden)
  if(createCanvas)assert(new Set(Array.from({length:6},(_,i)=>el('coat'+i).toBuffer('image/png').toString('base64'))).size===6)
 }
 press('pet3');press('item6')
 assert(el('fur').hidden)
 assert.equal(draft().pet,3);assert.equal(draft().item,6)
 assert.equal(el('pet3').attrs['aria-pressed'],'true')
 assert.equal(el('item6').attrs['aria-pressed'],'true')
 assert.equal(el('world'),original,'No page reload on edits')
 assert(!el('dressing').hidden)
 press('person1')
 assert(el('dressing').hidden)
 const again=studio(ui.storage,reduced)
 again.app.edit(0);again.press('person1')
 assert.equal(again.el('fit-scarf').value,'4')
 assert.equal(again.el('fit-hat').value,'3')
 assert.equal(again.el('fit-suit4').attrs['aria-pressed'],'true')
 const gift={...make(),to:draft().to,from:draft().from,crew:full,suit:4,tone:3}
 const late={...gift,stops:gift.stops.map((m,i)=>({...m,id:[102,160,205][i],fixed:true}))}
 const resumed=studio(new Map([[key,JSON.stringify(late)]]),reduced)
 resumed.app.edit(0);resumed.press('person1')
 assert.equal(resumed.el('fit-scarf').value,'4','Late games must be registered before checking the saved draft')
 resumed.press('pet1')
 assert.deepEqual(resumed.draft().stops,late.stops)
 assert.deepEqual(resumed.draft().crew,full)
 await app.exportFile(late)
 const file=await ui.downloads[0].text()
 const script=file.split('<script>')[1].split('</script>')[0]
 assert(script.includes(JSON.stringify(full)))
 const offline=studio(undefined,reduced)
 offline.run(script)
 assert(offline.markup().includes('Open my gift'))
 assert(offline.markup().includes('&lt;b&gt;Éowyn&lt;/b&gt;'))
 for(const crew of [['bad'],new Array(12).fill(-2),{0:'a'}]){
  const broken=studio(new Map([[key,JSON.stringify({...gift,crew})]]),reduced)
  broken.app.edit(0);broken.press('person0');broken.change('from','Loi')
  assert.equal(broken.draft().crew,undefined)
  assert.equal(broken.draft().to,gift.to)
  assert.equal(broken.draft().tone,3)
  assert.deepEqual(broken.draft().stops,gift.stops)
 }
 console.log('Two independent outfits, editor interactions, reload, old drafts and offline gifts passed. Reduced motion '+reduced+'.')
}
async function main(){await linksRoundTrip();await tryOut(false);await tryOut(true)}
main().catch(e=>{console.error(e.stack);process.exitCode=1})
