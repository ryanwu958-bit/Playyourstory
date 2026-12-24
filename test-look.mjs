// Photo matching. No network, real photos or credentials.
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {look,lookRows,wardrobe} from './look-design.mjs'
const origin='https://playyourstory.org',db=new DatabaseSync(':memory:')
db.exec(readFileSync('orders.sql','utf8'))
const DB={prepare(sql){const s=db.prepare(sql);return {bind(...a){return {first:async()=>s.get(...a),run:async()=>s.run(...a)}}}}}
const env={DB,STRIPE_MODE:'live',PYS_OPENAI_KEY:'test-credential'}
const photo='/9j/'+'A'.repeat(4000)
const mia={hat:'none',cut:'braids',dye:'black',specs:'none',suit:'orange',tone:'brown',face:'none'}
const leo={hat:'cap',cut:'side',dye:'chestnut',specs:'round',suit:'blue',tone:'light',face:'beard'}
let answer={people:[mia,leo]},calls=0,seen,ip=1
globalThis.fetch=async(url,options)=>{
 calls++;seen=JSON.parse(options.body);assert.equal(url,'https://api.openai.com/v1/responses')
 if(answer==='down')throw Error('offline')
 return Response.json({status:'completed',output:[{type:'reasoning'},{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(answer)}]}]})
}
async function send(body={consent:true,photo},o={}){
 const r=await look(new Request((o.host||origin)+'/api/look',{method:o.method||'POST',headers:{origin:o.origin||origin,'content-type':'application/json','cf-connecting-ip':o.ip||'v'+ip++},body:o.method==='GET'?undefined:JSON.stringify(body)}),o.env||env,origin,r=>r.text())
 assert.match(r.headers.get('cache-control'),/no-store/)
 return [r.status,await r.json()]
}
for(const o of [{method:'GET'},{env:{}},{env:{...env,STRIPE_MODE:'off'}},{origin:'https://example.com'},{host:'https://preview.example'}])assert.notEqual((await send(undefined,o))[0],200)
for(const b of [{},{photo},{consent:true},{consent:true,photo:'data:'+photo},{consent:true,photo:'iVBOR'+photo},{consent:true,photo:'/9j/<script>'+photo},{consent:true,photo,name:'Mia'},{consent:true,photo:'/9j/'+'A'.repeat(170000)}])assert.equal((await send(b))[0],400)
assert.equal(calls,0)
const [ok,{people}]=await send()
assert.equal(ok,200)
assert.equal(people.length,2)
for(const [row,source] of [[people[0],mia],[people[1],leo]])for(const k in wardrobe)assert.equal(wardrobe[k][row[k]],source[k])
assert.equal(seen.store,false)
assert.equal(seen.input[0].content.length,1,'Only the photo is sent. No names or stories.')
assert(!JSON.stringify(seen.text).includes('aviator'),'The costume helmet is never read from a photo')
assert(!db.prepare('SELECT * FROM gift_rate').all().some(r=>JSON.stringify(r).includes('/9j/')))
answer={people:[]};assert.deepEqual(await send(),[422,{reason:'nobody'}])
answer={people:[{...mia,cut:'mohawk'}]};assert.equal((await send())[0],503)
answer={people:[mia,mia,mia]};assert.equal((await send())[0],503)
answer='down';assert.equal((await send())[0],503)
answer={people:[mia]}
for(let i=0;i<10;i++)assert.equal((await send(undefined,{ip:'same'}))[0],200)
assert.equal((await send(undefined,{ip:'same'}))[1].reason,'visitor')
assert.equal((await send(undefined,{env:{...env,PYS_LOOK_DAILY_LIMIT:'1'}}))[1].reason,'daily')
assert.equal(lookRows([null]),undefined)
// The two lists live in different files. A mismatch would give the wrong hair.
const player=readFileSync('dist/pixel-flight.js','utf8')
const limits=JSON.parse(player.match(/const crewLimits=(\[[^\]]+\])/)[1])
assert.deepEqual([wardrobe.hat,wardrobe.cut,wardrobe.dye,wardrobe.specs].map(l=>l.length),limits.slice(0,4))
assert.deepEqual([wardrobe.suit.length,wardrobe.tone.length,wardrobe.face.length],[limits[5],limits[6],limits[13]])
console.log('Photo matching passed: consent, privacy, limits, wardrobe mapping, empty photos and failures.')
