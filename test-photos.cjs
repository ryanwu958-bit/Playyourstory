// Node 24. Exercise the distributed editor, gift player and actual exported script.
// The DOM, image decoder and canvas are stand-ins. No browser or network required.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const read=file=>fs.readFileSync(__dirname+'/dist/'+file,'utf8')
const player=new vm.Script(read('pixel-flight.js')+'\nlantern(null,host)',{filename:'pixel-flight.js'})
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
const savedKey='lantern.flight.3'
const noop=()=>{}, tick=()=>new Promise(resolve=>setImmediate(resolve))
// Five 2 × 2 JPEGs with distinct colors and a common JFIF header.
const head='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAACAAIDAREAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAAB'
const photos=[
 'v/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAVAQEBAAAAAAAAAAAAAAAAAAAGCP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ABg4qt//2Q==',
 'f/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAH/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8ATAh1f//Z',
 'v/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAVAQEBAAAAAAAAAAAAAAAAAAAGB//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AARwmT//2Q==',
 '//EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAH/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AIjwYH//Z',
 '//EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAVAQEBAAAAAAAAAAAAAAAAAAAEBv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ACJKCP/Z'
].map(tail=>head+tail)
assert(photos.every(links.validPhoto))

function screen(storage=new Map(),offline){
 let nodes={},frame,time=0,preview,dialog,download,picks=0
 const urls=new Map()
 const URL={
  createObjectURL(file){const url='blob:test-'+urls.size;urls.set(url,file);return url},
  revokeObjectURL(url){urls.delete(url)}
 }
 class Image{
  async decode(){
   const file=urls.get(this.src)
   if(!file?.pixels)throw Error('Invalid image')
   this.naturalWidth=this.naturalHeight=2
   this.pixels=file.pixels
  }
 }
 const gradient=()=>({addColorStop:noop})
 function element(tag){
  const ctx=new Proxy({createLinearGradient:gradient,createRadialGradient:gradient,
   drawImage(img){this.pixels=img.pixels},measureText:t=>({width:String(t).length*10})
  },{get:(o,k)=>o[k]||noop})
  return {
   isConnected:true,width:600,height:360,clientWidth:900,clientHeight:540,style:{},classList:{add:noop,remove:noop},
   getContext:()=>ctx,scrollIntoView:noop,focus:noop,setAttribute:noop,remove:noop,
   toDataURL(type){assert.equal(type,'image/jpeg');return ctx.pixels},
   addEventListener(name,fn){this['on'+name]=fn},
   appendChild(node){dialog=node},
   showModal(){this.open=true},close(){this.open=false;this.onclose()},
   click(){if(tag==='a')download=urls.get(this.href);else picks++},
   querySelectorAll:()=>[],
   querySelector(sel){
    if(tag==='dialog')return this[sel]??={}
    if(sel.startsWith('[data-run='))return markup().includes(sel.slice(1,-1))
    return null
   },
   set innerHTML(html){
    if(tag==='main'){
     for(const node of Object.values(nodes))node.isConnected=false
     nodes={}
    }
    this.html=html.replace(/<style>[^]*?<\/style>/g,'')
    for(const [,id] of this.html.matchAll(/id="lf-([\w-]+)"/g))nodes[id]=element(id)
   }
  }
 }
 const root=element('main')
 const markup=()=>[root,...Object.values(nodes)].map(n=>n.html||'').join('')
 const document={getElementById:id=>id==='lantern'?root:nodes[id.slice(3)],createElement:element,
  body:{appendChild:noop,classList:{contains:()=>false}},addEventListener:noop}
 const host={editing:noop,appear:noop,go:noop,pricing:noop,share(panel,gift,play){preview=play}}
 const globals={document,host,Image,URL,Blob,performance,confirm:()=>true,window:{scrollTo:noop},
  localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
  requestAnimationFrame(fn){frame=fn},matchMedia:()=>({matches:true}),setTimeout:noop}
 if(!offline)globals.FlightLinks=links
 const app=(offline||player).runInNewContext(globals)
 function click(name,n=0){
  const items=[...markup().matchAll(/<button [^>]*?data-run="([^"]+)"([^>]*)>(.*?)<\/button>/gs)]
  const entry=items.filter(([,key,attrs,label])=>name==='Enlarge'?attrs.includes('data-slot='):
   label.replace(/<[^>]+>/g,'').trim().startsWith(name))[n]
  assert(entry,'Missing button '+name)
  root.onclick({target:{closest:()=>({dataset:{run:entry[1]}})}})
 }
 function images(expected){
  const actual=[...markup().matchAll(/<img [^>]*src="([^"]+)"/g)].map(m=>m[1])
  assert.equal(actual.length,expected.length,'Photo count')
  expected.forEach((photo,i)=>assert(actual[i]===photo,'Wrong photo in position '+i))
  if(!expected.length)assert(!markup().includes('with-print'),'No empty frame for a text-only gift')
 }
 function upload(i,method='picker'){
  const file=typeof i==='number'?{size:288,type:'image/jpeg',pixels:photos[i]}:i
  if(method==='drop')nodes.prints.ondrop({dataTransfer:{files:[file]},preventDefault:noop})
  else if(method==='paste')nodes.prints.onpaste({clipboardData:{files:[file]},preventDefault:noop})
  else{nodes.photo.files=[file];nodes.photo.onchange()}
  return tick()
 }
 return {app,click,images,upload,markup,storage,preview:()=>preview(),draw:()=>frame(time+=50),
  draft:()=>JSON.parse(storage.get(savedKey)),get dialog(){return dialog},get picks(){return picks},
  get status(){return nodes['print-message'].textContent},get download(){return download}}
}
function journey(ui,expected){
 const {click,images}=ui
 images([])
 click('Skip intro');click('Start playing')
 for(let i=0;i<3;i++){
  if(i){click('Fly to the next one');ui.draw();images([]);click('Skip flight')}
  images([])
  click('Story only')
  images(expected[i]?[expected[i]]:[])
  if(expected[i]){
   click('Enlarge')
   assert(ui.dialog.open && ui.dialog.img.src===expected[i])
   ui.dialog.button.onclick()
   assert(!ui.dialog.open)
  }
 }
 click('Fly home')
 images([])
 click('Open the letter')
 images([expected[3],...expected.slice(0,3)].filter(Boolean))
}
async function main(){
 const ui=screen()
 const gift=ui.app.sample()
 gift.stops.forEach(m=>m.fixed=true)
 gift.note+='\n</script> & <3'
 ui.storage.set(savedKey,JSON.stringify(gift))
 const edit=screen(ui.storage)
 for(let i=0;i<4;i++){
  edit.app.edit(i+1)
  if(i<3) edit.click("Edit memory")
  edit.images([])
  edit.click('Add a photo')
  assert.equal(edit.picks,i+1)
  await edit.upload(i,['picker','drop','paste','picker'][i])
  edit.images([photos[i]])
 }
 edit.click('Review your gift')
 edit.images(photos.slice(0,4))
 const again=screen(ui.storage)
 again.app.edit(5)
 again.images(photos.slice(0,4))
 again.click('Move up')
 const rearranged=[photos[1],photos[0],photos[2],photos[3]]
 again.images(rearranged)
 assert.deepEqual(again.draft().stops.map(s=>s.body),[1,0,2].map(i=>gift.stops[i].body))
 again.click('Edit')
 again.click('Replace')
 await again.upload({type:'image/svg+xml',size:123})
 assert.match(again.status,/JPG/)
 again.images([photos[1]])
 await again.upload({type:'image/jpeg',size:26*1024*1024})
 assert.match(again.status,/25 MB/)
 await again.upload(4)
 again.images([photos[4]])
 again.click('Memory 3')
 again.images([photos[2]])
 again.click('Edit memory')
 again.click('Remove')
 again.images([])
 assert(!('photo' in again.draft().stops[2]))
 assert(again.draft().stops[2].fixed, "Photo removal keeps the completed match")
 const pending=again.upload(0)
 again.app.edit(4)
 await pending
 again.images([photos[3]])
 assert(!again.draft().stops[2].photo,'Stale upload after navigation')
 again.click('Remove')
 again.images([])
 assert(!('photo' in again.draft()))
 await again.upload(3)
 again.click('Review your gift')
 const expected=[photos[4],photos[0],null,photos[3]]
 again.images(expected.filter(Boolean))
 again.preview()
 journey(again,expected)
 again.click('Exit')
 const snapshot=await links.decode(await links.encode(again.draft()))
 await again.app.exportFile(snapshot)
 const html=await again.download.text()
 assert(!html.includes('</script> & <3'))
 const script=html.match(/<script>([^]*?)<\/script>/)[1]
 const offline=screen(new Map(),new vm.Script(script,{filename:'offline.html'}))
 offline.images([])
 offline.click('Open my gift')
 journey(offline,expected)
 offline.click('Fly again');offline.click('Read without playing')
 for(let i=0;i<3;i++){
  if(i)offline.click('Next memory')
  offline.images(expected[i]?[expected[i]]:[])
 }
 offline.click('Open the letter')
 offline.images([expected[3],...expected.slice(0,3)].filter(Boolean))
 const blank=screen()
 blank.app.play(gift)
 journey(blank,[])
 const samples=JSON.parse(read('keepsakes.json'))
 for(const album of ['demo',0,1,2,3,4]){
  const art=[1,2,3,4].map(i=>samples[album+'-'+i])
  for(const src of art)assert.match(src,/^data:image\/webp;base64,UklGR/)
  const demo=blank.app.sample()
  ;[...demo.stops,demo].forEach((m,i)=>m.demoPrint=art[i])
  blank.app.play(demo)
  journey(blank,art)
  blank.app.adopt(demo)
  assert(!JSON.stringify(blank.draft()).includes('demoPrint'))
 }
 console.log('Photo editor, persistence, reordering, replacement, removal, previews, enlargement, offline player and six sample albums passed.')
}
main().catch(e=>{console.error(e.stack?.slice(0,1100));process.exitCode=1})
