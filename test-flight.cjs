// Offline regressions for the current player and its share URLs. Run with Node 22+.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const read = name => fs.readFileSync('dist/'+name,'utf8')
const links = new Function(read('flight-links.js')+'\nreturn FlightLinks')()
const source = read('pixel-flight.js')
const document = {getElementById:()=>({addEventListener(){}}),addEventListener(){}}
const fallback = new Function('document','requestAnimationFrame',source+
  '\nreturn lantern(null,{})')(document,()=>{})
const {games,groups,sample} = fallback
assert.equal(games.length,206)
assert.equal(groups.length,7)
assert.equal(new Set(games.map(g=>g.title)).size,206)
assert(games.every((g,id)=>g.id===id && g.example && g.goal && g.build && groups[g.group]))
for(const file of ['index.html','flight.html']){
  const html=read(file)
  for(const [,path] of html.matchAll(/(?:src|href)="([\w.\/-]+)"/g))
    assert(fs.existsSync('dist/'+path),file+' needs '+path)
}
const albums=new Function(read('flight-stories.js')+'\nreturn albums')()
for (const a of albums) assert(a[4].length===3 && a[4].every(id=>games[id]))
const {rank}=fallback
const pick=(body,stops=[])=>rank({body,feel:-1,place:''},0,stops).choice
for(const g of games)assert.equal(pick(g.example),g.id,g.title)
assert.equal(pick('I was on a video call with you until 3am'),104)
assert.equal(pick('We didn’t play basketball but went bowling'),5)
assert.equal(pick('We shared an umbrella and walked home'),103)
assert.equal(pick('idk'),-1)
for(const [phrase,id] of [['Tennis lessons every sunny Sunday',4],['We celebrated our graduation with hats in the air',201],['We got married',203],['On our first date you bought me flowers',86],['We played ping pong for hours',108],['You taught me how to serve at squash practice',114],['We sang at karaoke',187],['We went swimming after school',120]])assert.equal(pick(phrase),id,phrase)
assert.notEqual(pick('We played basketball',[{id:-1},{id:0}]),0)
async function main(){
  for (const g of games) {
    const draft=sample()
    draft.to='Mía & 星'
    draft.item=g.id%7
    draft.place=g.id%6
    draft.note='At home 🌈 <3\n</script> & see you soon'
    draft.stops[0]={body:g.example,id:g.id,place:'Late night'}
    const token=await links.encode(draft)
    assert.match(token,/^[pz][A-Za-z0-9_-]+$/)
    const result=await links.decode(token)
    assert.deepEqual(result.stops[0],draft.stops[0])
    for(const k of ['to','from','note','place','suit','pet','item','joke','tone'])assert.equal(result[k],draft[k])
  }
  const big=sample()
  big.note='很'.repeat(5000)
  big.stops.forEach(m=>m.body='🚲'.repeat(550))
  let long=await links.encode(big)
  assert.equal(long[0],'z')
  assert.equal((await links.decode(long)).note,big.note)
  await assert.rejects(links.decode(long.slice(0,-8)))
  for(const bad of ['','pW10','p💌','wbad',null,'z'])await assert.rejects(links.decode(bad))
  for(const bad of [{to:''},{stops:[]},{suit:9},{tone:8},{place:-1},{note:'x'.repeat(5001)},{pet:0.5},{item:8}])
    await assert.rejects(links.encode({...sample(),...bad}))
  big.stops[1].id=206
  await assert.rejects(links.encode(big))
  console.log('Passed 206 game assignments and gift-link round trips, five albums, full-length Unicode and invalid input checks.')
}
main().catch(e=>{console.error(e);process.exitCode=1})
