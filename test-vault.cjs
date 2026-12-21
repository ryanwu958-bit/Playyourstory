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
  console.log('Passed gift encryption, round trips, order binding and invalid input checks.')
}
main().catch(error => { console.error(error); process.exitCode=1 })
