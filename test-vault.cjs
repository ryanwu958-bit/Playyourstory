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
  await assert.rejects(vault.seal(id,carried+'.'))
  // The largest gift still fits the database value it is stored in.
  const full=await vault.seal(id,'jp'+'X'.repeat(1199966)+'....')
  assert.equal(full.box.length,1600000);assert(full.box.length<2000000)
  await assert.rejects(vault.seal(id,'jp'+'X'.repeat(1199967)+'....'))
  console.log('Passed gift encryption, round trips, painted stages, order binding and invalid input checks.')
}
main().catch(error => { console.error(error); process.exitCode=1 })
