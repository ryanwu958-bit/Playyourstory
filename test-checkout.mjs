import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {createHmac, randomBytes} from 'node:crypto'
import worker from './worker.js'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('orders.sql','utf8'))
const DB={
  prepare(sql){
    const stmt=db.prepare(sql)
    return {
      args:[],
      bind(...args){this.args=args;return this},
      async run(){return {meta:stmt.run(...this.args)}},
      async all(){return {results:stmt.all(...this.args)}},
      async first(){return stmt.get(...this.args)}
    }
  },
  batch(statements){return Promise.all(statements.map(s=>s.all()))}
}
const origin='https://playyourstory.org'
const env={DB,STRIPE_SECRET_KEY:'rk_test_'+randomBytes(16).toString('hex'),
  STRIPE_WEBHOOK_SECRET:'whsec_'+randomBytes(16).toString('hex'),STRIPE_MODE:'test'}
const id=()=>randomBytes(16).toString('hex')
const newOrder=()=>({id:id(),box:randomBytes(500).toString('base64url')})
const invoke=async(path,body,vars=env,headers={})=>{
  const res=await worker.fetch(new Request(origin+'/api/'+path,{method:body===undefined?'GET':'POST',
    headers:{Origin:origin,'Content-Type':'application/json',...headers},body:JSON.stringify(body)}),vars)
  assert.match(res.headers.get('cache-control'),/no-store/)
  const value=await res.json()
  assert(!JSON.stringify(value).includes(env.STRIPE_SECRET_KEY))
  return {status:res.status,...value}
}
let requests=0,creates=0
const sessions=new Map()
const stripe=async(url,options)=>{
  requests++
  assert.equal(options.headers.Authorization,'Bearer '+env.STRIPE_SECRET_KEY)
  assert(url.startsWith('https://api.stripe.com/v1/checkout/sessions'))
  let s
  if(options.method==='POST'){
    creates++
    const p=options.body,ref=p.get('client_reference_id')
    assert.equal(p.get('mode'),'payment')
    assert.equal(p.get('line_items[0][price_data][unit_amount]'),'1399')
    assert.equal(p.get('line_items[0][price_data][currency]'),'usd')
    assert.equal(p.get('line_items[0][quantity]'),'1')
    assert.equal(p.get('success_url'),origin+'/#return/'+ref)
    assert.equal(p.get('cancel_url'),origin+'/#cancel/'+ref)
    assert.equal(p.get('metadata[gift_id]'),ref)
    assert.equal(options.headers['Idempotency-Key'],'playyourstory-v1-'+ref)
    assert(!p.has('box')&&!p.has('key')&&!p.has('email')&&!p.has('note'))
    const session='cs_test_'+id()
    s={id:session,object:'checkout.session',mode:'payment',status:'open',amount_total:1399,currency:'usd',
       livemode:false,client_reference_id:ref,metadata:{gift_id:ref},payment_status:'unpaid',
       created:Math.floor(Date.now()/1000),expires_at:Math.floor(Date.now()/1000)+86400,
       url:'https://checkout.stripe.com/c/pay/'+session}
    sessions.set(session,s)
  }else s=sessions.get(url.split('/').pop())
  return Response.json(s)
}
globalThis.fetch=stripe
const event=(s,vars=env,extra={},wrong=false,delay=0)=>{
  const body={type:'checkout.session.completed',livemode:false,data:{object:s},...extra}
  const timestamp=Math.floor(Date.now()/1000)-delay
  const sig=createHmac('sha256',wrong?'wrong':vars.STRIPE_WEBHOOK_SECRET).update(timestamp+'.'+JSON.stringify(body)).digest('hex')
  return invoke('stripe/webhook',body,vars,{'Stripe-Signature':'t='+timestamp+',v1='+sig,Origin:''})
}
assert.deepEqual(await invoke('config',undefined,{DB}),{status:200,mode:'off',amount:1399,currency:'usd'})
assert.equal((await invoke('config',undefined,{...env,STRIPE_MODE:'live'})).mode,'off')
assert.equal((await invoke('config',undefined,env)).mode,'test')
const first=newOrder()
assert.equal((await invoke('checkout',first,{DB})).status,503)
assert.equal((await invoke('checkout',first,env,{Origin:'https://unrelated.example'})).status,403)
for(const bad of [{},{...first,id:'bad'},{...first,box:'a'},{...first,box:'x'.repeat(1840001)}]){
  assert.equal((await invoke('checkout',bad)).status,400)
}
assert.equal(requests,0)
const opened=await invoke('checkout',{...first,amount:1,currency:'eur',paid:true})
assert.equal(opened.status,200)
assert.equal((await invoke('checkout',first)).url,opened.url)
assert.equal(creates,1)
assert.equal((await invoke('checkout',{...first,box:newOrder().box})).status,409)
const s=sessions.get(opened.url.split('/').pop())
const ref={id:first.id}
assert.equal((await invoke('status',{...ref,paid:true})).paid,false)
assert.equal((await invoke('gift',ref)).status,404)
const done={...s,status:'complete',payment_status:'paid'}
assert.equal((await invoke('stripe/webhook',{})).status,400)
assert.equal((await event(done,env,{},true)).status,400)
assert.equal((await event(done,env,{},false,310)).status,400)
for(const bad of [{payment_status:'unpaid'},{amount_total:1},{currency:'cad'},{metadata:{}},{livemode:true},
  {amount_subtotal:1399,amount_total:1499,total_details:{amount_tax:100,amount_shipping:0,amount_discount:0}},
  {status:'open'},{mode:'subscription'},{client_reference_id:id()},{id:'cs_test_'+id()},{payment_link:'another'}]){
   await event({...done,...bad})
   assert.equal((await invoke('gift',ref)).status,404)
}
assert.equal((await event(done)).status,200)
assert.equal((await event(done)).status,200)
assert.deepEqual(await invoke('gift',ref),{status:200,paid:true,box:first.box})
assert.equal((await invoke('checkout',first)).paid,true)
assert.equal((await invoke('gift',ref,{DB,STRIPE_MODE:'live'})).status,404)
const order2=newOrder()
const created2=await invoke('checkout',order2)
const session2=sessions.get(created2.url.split('/').pop())
Object.assign(session2,{status:'complete',payment_status:'paid'})
assert.equal((await invoke('status',{id:order2.id})).paid,true)
assert.equal((await invoke('gift',{id:order2.id})).box,order2.box)
const order3=newOrder()
const created3=await invoke('checkout',order3)
sessions.get(created3.url.split('/').pop()).status='expired'
assert.equal((await invoke('status',{id:order3.id})).expired,true)
const linkEnv={...env,STRIPE_SECRET_KEY:'',STRIPE_PAYMENT_LINK:'https://buy.stripe.com/test_example',STRIPE_PAYMENT_LINK_ID:'plink_123456789'}
const linkOrder=newOrder()
const linkResult=await invoke('checkout',linkOrder,linkEnv)
assert.equal(linkResult.url,linkEnv.STRIPE_PAYMENT_LINK+'?client_reference_id='+linkOrder.id)
const details={amount_tax:0,amount_shipping:null,amount_discount:0}
const linkDone={...done,id:'cs_test_'+id(),metadata:{},client_reference_id:linkOrder.id,
  payment_link:linkEnv.STRIPE_PAYMENT_LINK_ID,amount_subtotal:1399,total_details:details}
const refLink={id:linkOrder.id}
for(const bad of [
  {payment_link:'plink_different'},{currency:'cad'},{amount_subtotal:1099},{amount_subtotal:1199,amount_total:1199},{amount_subtotal:null},
  {amount_total:1398},{amount_total:1499},{amount_total:1488,total_details:{...details,amount_tax:90}},
  {total_details:{...details,amount_tax:-1}},{total_details:{...details,amount_tax:'0'}},
  {total_details:{...details,amount_discount:15,amount_tax:15}},{total_details:{...details,amount_shipping:10}},
  {total_details:null},{created:0},{livemode:true},{client_reference_id:id()},
  {currency:'eur',presentment_details:{presentment_amount:1399,presentment_currency:'usd'}}
]){
  await event({...linkDone,...bad},linkEnv)
  assert.equal((await invoke('status',refLink,linkEnv)).paid,false,JSON.stringify(bad))
}
await event(linkDone,linkEnv,{type:'checkout.session.async_payment_succeeded'})
assert.equal((await invoke('status',refLink,linkEnv)).box,linkOrder.box)
for(const valid of [
  {amount_total:1499,total_details:{...details,amount_tax:100,amount_shipping:0}},
  {amount_total:1399,total_details:{...details,amount_tax:100}},
  {amount_total:1519,total_details:{...details,amount_tax:120},
    presentment_details:{presentment_currency:'cad',presentment_amount:1846}}
]){
  const order=newOrder()
  await invoke('checkout',order,linkEnv)
  await event({...linkDone,...valid,id:'cs_test_'+id(),client_reference_id:order.id},linkEnv)
  assert.equal((await invoke('gift',{id:order.id},linkEnv)).box,order.box)
}
const real={...linkEnv,STRIPE_MODE:'live',STRIPE_PAYMENT_LINK:'https://buy.stripe.com/example'}
const liveOrder=newOrder()
await invoke('checkout',liveOrder,real)
const live={...linkDone,payment_link:real.STRIPE_PAYMENT_LINK_ID,client_reference_id:liveOrder.id,livemode:true,id:'cs_live_'+id()}
await event(live,real)
assert.equal((await invoke('gift',{id:liveOrder.id},real)).status,404)
await event(live,real,{livemode:true})
assert.equal((await invoke('gift',{id:liveOrder.id},{DB})).box,liveOrder.box)
assert.equal((await invoke('status',{id:id()})).status,404)
// A checkout opened before the USD increase can settle later, even with tax.
const cutoff=Date.parse('2026-12-23T19:00:00Z')/1000
const previous=newOrder()
await invoke('checkout',previous,real)
db.prepare('UPDATE gift_orders SET created_at=? WHERE id=?').run(cutoff-600,previous.id)
const pending={...live,id:'cs_live_'+id(),client_reference_id:previous.id,created:cutoff-10,
  amount_subtotal:1199,amount_total:1299,total_details:{...details,amount_tax:100}}
for(const bad of [{created:cutoff},{amount_total:1198},{payment_link:'plink_wrong'},{payment_status:'unpaid'}]){
  await event({...pending,...bad},real,{livemode:true})
  assert.equal((await invoke('gift',{id:previous.id},real)).status,404)
}
await event(pending,real,{livemode:true})
assert.equal((await invoke('gift',{id:previous.id},real)).box,previous.box)
for(let i=0;i<26;i++)await invoke('checkout',first)
assert.equal((await invoke('checkout',first)).status,429)
// Free edits and opening times. The buyer holds a secret the link doesn't have.
{
  const {createHash}=await import('node:crypto')
  const secret=randomBytes(32).toString('base64url'),hash=createHash('sha256').update('playyourstory-edit-v1|'+secret).digest('hex')
  db.exec('DELETE FROM gift_rate')
  const gift={...newOrder(),edit:hash},made=await invoke('checkout',gift)
  assert.equal(made.status,200)
  const box=newOrder().box,change={id:gift.id,secret,box}
  assert.equal((await invoke('revise',change)).status,404,'Nothing to edit before payment')
  Object.assign(sessions.get(made.url.split('/').pop()),{status:'complete',payment_status:'paid'})
  const first=await invoke('status',{id:gift.id,secret})
  assert.equal(first.paid,true);assert.equal(first.editsLeft,25)
  assert.equal((await invoke('status',{id:gift.id})).editUntil,undefined,'Recipients learn nothing about edits')
  for(const bad of [{...change,secret:randomBytes(32).toString('base64url')},{...change,id:id()}])assert.equal((await invoke('revise',bad)).status,404)
  for(const bad of [{...change,secret:'x'},{...change,box:'<'},{id:gift.id,secret},{id:gift.id,secret,opensAt:1},{id:gift.id,secret,opensAt:'soon'},{id:gift.id,secret,opensAt:Math.floor(Date.now()/1000)+500*86400}])assert.equal((await invoke('revise',bad)).status,400)
  assert.equal((await invoke('revise',change,env,{Origin:'https://unrelated.example'})).status,403)
  assert.equal((await invoke('revise',change)).editsLeft,24)
  assert.equal((await invoke('gift',{id:gift.id})).box,box,'The same link now opens the new copy')
  assert.equal((await invoke('revise',change)).editsLeft,24,'Saving the same copy costs nothing')
  // Another person's checkout attempt can't replace the edit secret.
  await invoke('checkout',{id:gift.id,box:gift.box,edit:'0'.repeat(64)})
  assert.equal(db.prepare('SELECT edit_hash h FROM gift_extras WHERE id=?').get(gift.id).h,hash)
  const opensAt=Math.floor(Date.now()/1000)+3600
  assert.equal((await invoke('revise',{id:gift.id,secret,opensAt})).opensAt,opensAt)
  for(const path of ['gift','status']){
    const sealed=await invoke(path,{id:gift.id})
    assert.equal(sealed.locked,true);assert.equal(sealed.box,undefined,'Not even the encrypted copy leaves early')
    assert.equal((await invoke(path,{id:gift.id,secret})).box,box)
  }
  db.prepare('UPDATE gift_extras SET opens_at=? WHERE id=?').run(Math.floor(Date.now()/1000)-1,gift.id)
  assert.equal((await invoke('gift',{id:gift.id})).box,box)
  assert.equal((await invoke('revise',{id:gift.id,secret,opensAt:null})).opensAt,undefined)
  db.prepare('UPDATE gift_extras SET revisions=25 WHERE id=?').run(gift.id)
  db.exec('DELETE FROM gift_rate')
  assert.equal((await invoke('revise',{...change,box:newOrder().box})).status,410)
  db.prepare('UPDATE gift_extras SET revisions=0 WHERE id=?').run(gift.id)
  db.prepare('UPDATE gift_orders SET paid_at=paid_at-31*86400 WHERE id=?').run(gift.id)
  assert.equal((await invoke('revise',{...change,box:newOrder().box})).status,410)
  assert.equal((await invoke('gift',{id:gift.id})).box,box)
}
console.log('Checkout simulations passed · USD base price, tax, adaptive pricing, fixed snapshot, retry, webhook signatures, redirect recovery, delayed payments, wrong orders, test/live isolation, rate limiting and paid delivery.')
