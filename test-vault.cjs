const fs = require('node:fs')
const assert = require('node:assert/strict')
const load = (file,name) => new Function(fs.readFileSync('dist/'+file,'utf8')+'\nreturn '+name)()
const vault = load('gift-vault.js','GiftVault')
const links = load('flight-links.js','FlightLinks')

async function main() {
  const id = '0123456789abcdef'.repeat(2)
  const gift = {to:'Mía',from:'Leo',place:3,pet:0,suit:1,tone:2,item:0,joke:'',note:'Home 🌙',
    stops:['The park','The lake','The ferry'].map((body,i)=>({id:i,place:'',body}))}
  const token = await links.encode(gift)
  const {box,key} = await vault.seal(id,token)
  assert.match(key,/^[A-Za-z0-9_-]{43}$/)
  assert.match(box,/^[A-Za-z0-9_-]+$/)
  assert.deepEqual(await links.decode(await vault.open(id,box,key)), gift)
  const next = await vault.seal(id,token)
  assert.notEqual(next.key,key)
  assert.notEqual(next.box,box)
  await assert.rejects(vault.open(id,box,next.key))
  await assert.rejects(vault.open('f'.repeat(32),box,key))
  await assert.rejects(vault.open(id,(box[0]==='A'?'B':'A')+box.slice(1),key))
  await assert.rejects(vault.open(id,box.slice(0,-4),key))
  await assert.rejects(vault.open(id,box,key+'='))
  await assert.rejects(vault.open(id,'A'.repeat(120039),key))
  await assert.rejects(vault.seal('bad',token))
  for (const bad of [null,'p','p☀','z!','a0','p'+'X'.repeat(90000)]) await assert.rejects(vault.seal(id,bad))
  for (const length of [2,90000]) {
    const value = 'z'+'X'.repeat(length-1)
    const sealed = await vault.seal(id,value)
    assert.equal(await vault.open(id,sealed.box,sealed.key),value)
  }
  // A gift may carry the stage painted for each memory beside its photos.
  // The fixtures are the 2 by 2 JPEGs the photo tests use.
  const text=fs.readFileSync('test-photos.cjs','utf8'),from=text.indexOf("const head='data:image/jpeg"),to=text.indexOf('].map(tail=>head+tail)')
  const photos=new Function(text.slice(from,to)+'].map(tail=>head+tail);return photos')()
  assert(photos.length===5&&photos.every(links.validPhoto))
  const staged={...gift,stops:gift.stops.map((m,i)=>({...m,...(i!==1?{stage:photos[i],stageOf:m.body}:{}),...(i===2?{photo:photos[3]}:{})}))}
  const carried=await links.encode(staged)
  assert.equal(carried.slice(1).split('.').length,8,'A token, four photos and three stages')
  const sealedStage=await vault.seal(id,carried)
  assert.deepEqual(await links.decode(await vault.open(id,sealedStage.box,sealedStage.key)),staged)
  // A stage painted for other words stays behind, and a gift without one keeps the older envelope.
  const stale={...gift,stops:gift.stops.map((m,i)=>({...m,stage:photos[i],stageOf:'Something else'}))}
  assert.equal(await links.encode(stale),token)
  const plainPhoto={...gift,stops:gift.stops.map((m,i)=>i?m:{...m,photo:photos[0]})}
  assert.equal((await links.encode(plainPhoto)).slice(1).split('.').length,5)
  assert.deepEqual(await links.decode(await links.encode(plainPhoto)),plainPhoto)
  // Only four or seven pictures, and each one is a checked JPEG.
  const parts=carried.slice(1).split('.')
  for(const n of [5,6,8,9])await assert.rejects(links.decode('j'+[...parts.slice(0,5),...Array(n-4).fill('')].join('.')),'Not '+n+' pictures')
  await assert.rejects(links.decode('j'+[...parts.slice(0,7),'AAAA'].join('.')))
  await assert.rejects(vault.seal(id,carried+'..'))
  // The small pictures painted for a memory travel as one last part.
  const dot='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/iZk9HQAAAABJRU5ErkJggg=='
  const cast={of:gift.stops[0].body.trim(),air:'steam',parts:[{role:'main',name:'hot pot',art:dot},{role:'thing',name:'筷子',art:dot},{role:'decor',name:'cat',motion:'cross',art:dot},{role:'bother',name:'foam',art:dot}]}
  const painted={...staged,stops:staged.stops.map((m,i)=>i?m:{...m,cast})}
  const withCast=await links.encode(painted)
  assert.equal(withCast.slice(1).split('.').length,9,'A token, four photos, three stages and the small pictures')
  const sealedCast=await vault.seal(id,withCast)
  assert.deepEqual(await links.decode(await vault.open(id,sealedCast.box,sealedCast.key)),painted)
  // Without a stage the three stage places stay empty.
  const onlyCast={...gift,stops:gift.stops.map((m,i)=>i?m:{...m,cast})}
  assert.deepEqual(await links.decode(await links.encode(onlyCast)),onlyCast)
  // Pictures for other words, an unknown part and an oversized picture stay behind.
  assert.equal(await links.encode({...gift,stops:gift.stops.map((m,i)=>i?m:{...m,cast:{...cast,of:'Something else'}})}),token)
  const trimmed=await links.decode(await links.encode({...gift,stops:gift.stops.map((m,i)=>i?m:{...m,cast:{...cast,way:'catch',air:'lava',parts:[...cast.parts,{role:'boss',name:'x',art:dot},{role:'thing',name:'big',art:dot+'A'.repeat(6000)},{role:'thing',name:'jpeg',art:photos[0]},{role:'part',name:'basket',art:dot},...Array(15).fill({role:'thing',name:'more',art:dot})]}})}))
  assert.equal(trimmed.stops[0].cast.parts.length,15);assert.equal(trimmed.stops[0].cast.air,'');assert(trimmed.stops[0].cast.parts.every(part=>['hot pot','筷子','cat','foam','more','basket'].includes(part.name)))
  // A piece of the game's own furniture travels under the name of its place.
  assert.deepEqual(trimmed.stops[0].cast.parts.filter(part=>part.role==='part').map(part=>part.name),['basket'])
  // Ten of the largest pictures offered for every memory: seven fit each one,
  // the last part stays under its limit, and with four photos and three
  // stages at their limit the gift still fits the link and the database value.
  const fat='data:image/png;base64,iVBOR'+'A'.repeat(5973)
  assert.equal(fat.length,6000)
  const most={...staged,stops:staged.stops.map(m=>({...m,cast:{of:m.body.trim(),air:'fireflies',parts:Array.from({length:10},()=>({role:'decor',name:'名'.repeat(32),motion:'float',art:fat}))}}))}
  const heavy=await links.encode(most),last=heavy.split('.')[8],opened=await links.decode(heavy)
  assert(last.length<=200000,'The pictures take '+last.length+' characters')
  assert.equal(opened.stops[2].cast.parts.length,7);assert.equal(opened.stops[0].cast.parts[6].art,fat)
  assert(90000+7*4*Math.ceil(110000/3)+200000+9<=1379972)
  // A changed last part is refused whole.
  const pieces=withCast.split('.'),bad=value=>links.decode([...pieces.slice(0,8),Buffer.from(JSON.stringify(value)).toString('base64url')].join('.'))
  for(const value of [[0,0],[0,0,0,0],[['fog',[]],0,0],[['',[['m','x','',dot.slice(22)]]],0,0].map((row,i)=>i?row:['',[['q','x','','iVBOR']]]),[['',[['m','','','iVBOR']]],0,0],[['',[['m','x','z','iVBOR']]],0,0],[['',[['m','x','','/9j/AAAA']]],0,0],{}])await assert.rejects(bad(value),JSON.stringify(value).slice(0,60))
  await assert.rejects(links.decode([...pieces.slice(0,8),''].join('.')))
  // The largest gift still fits the database value it is stored in.
  const full=await vault.seal(id,'jp'+'X'.repeat(1379966)+'....')
  assert.equal(full.box.length,1840000);assert(full.box.length<2000000)
  await assert.rejects(vault.seal(id,'jp'+'X'.repeat(1379967)+'....'))
  console.log('Passed gift encryption, round trips, painted stages and pictures, order binding and invalid input checks.')
}
main().catch(error => { console.error(error); process.exitCode=1 })
