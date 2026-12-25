// Server-only checkout. Gift keys never leave the sender's or recipient's browser.
// Matches the largest base64url envelope in gift-vault.js, including four photos.
const MAX_BOX = 1840000
const AMOUNT = 1399
const CURRENCY = 'usd'
const ORIGIN = 'https://playyourstory.org'
// Filled in by build-stories.mjs with the ?v= values of this build's bundles.
const BUILDS = []
const utf8 = new TextEncoder()
const now = () => Math.floor(Date.now()/1000)
const validID = value => typeof value === 'string' && /^[a-f0-9]{32}$/.test(value)
const validSession = (value, mode) => typeof value === 'string' &&
  value.startsWith('cs_'+mode+'_') && /^cs_(?:test|live)_[A-Za-z0-9_]{8,230}$/.test(value)
const json = (object, status = 200) => Response.json(object, {status, headers:{
  'Cache-Control':'no-store, private', 'X-Content-Type-Options':'nosniff',
  'Referrer-Policy':'no-referrer', 'Cross-Origin-Resource-Policy':'same-origin'
}})
const error = (message, status) => json({error:message},status)
const bad = () => error('Invalid request',400)
const unavailable = () => error('Checkout is unavailable. Please try again later.',503)
function configuration(env) {
  const mode = env.STRIPE_MODE
  const off = {mode:'off'}
  if (!env.DB || !['live','test'].includes(mode) ||
      !/^whsec_[a-zA-Z0-9_]{12,}$/.test(env.STRIPE_WEBHOOK_SECRET||'')) return off
  if (env.STRIPE_SECRET_KEY && new RegExp('^(sk|rk)_'+mode+'_[a-zA-Z0-9_]{12,}$').test(env.STRIPE_SECRET_KEY))
    return {mode,link:null}
  // An account-managed, fixed-price Stripe Payment Link needs only its webhook secret.
  const link = env.STRIPE_PAYMENT_LINK
  if (/^plink_[a-zA-Z0-9]{8,}$/.test(env.STRIPE_PAYMENT_LINK_ID||'') &&
      /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_]+$/.test(link||'') &&
      (mode==='test') === link.startsWith('https://buy.stripe.com/test_'))
    return {mode,link:env.STRIPE_PAYMENT_LINK_ID}
  return off
}
async function readBody(req, limit) {
  if (!req.body || Number(req.headers.get('content-length'))>limit) return null
  const reader=req.body.getReader(), decoder=new TextDecoder('utf-8',{fatal:true})
  let out='', size=0
  for (;;) {
    const {done,value}=await reader.read()
    if (done) return out+decoder.decode()
    size+=value.length
    if(size>limit){await reader.cancel();return null}
    out+=decoder.decode(value,{stream:true})
  }
}
async function signed(body,header,secret) {
  if(!body || !header || header.length>2048 || !secret)return false
  const parts=header.split(',').map(s=>s.trim())
  const timestamp=parts.find(s=>/^t=\d{10}$/.test(s))?.slice(2)
  if(!timestamp || Math.abs(now()-Number(timestamp))>300)return false
  const key=await crypto.subtle.importKey('raw',utf8.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify'])
  const data=utf8.encode(timestamp+'.'+body)
  for(const part of parts){
    if(!/^v1=[0-9a-f]{64}$/i.test(part))continue
    const bytes=Uint8Array.from(part.slice(3).match(/../g),byte=>parseInt(byte,16))
    if(await crypto.subtle.verify('HMAC',key,bytes,data))return true
  }
  return false
}
// Extras live beside the order. The order table keeps its original shape, and
// orders placed before free edits simply have no row here.
const EDIT_DAYS=30, MAX_EDITS=25, MAX_WAIT=400*86400
const validSecret=value=>typeof value==='string'&&/^[A-Za-z0-9_-]{43}$/.test(value)
let extrasReady
async function extras(db){
  extrasReady??=db.prepare('CREATE TABLE IF NOT EXISTS gift_extras (id TEXT PRIMARY KEY NOT NULL, edit_hash TEXT, opens_at INTEGER, revisions INTEGER NOT NULL DEFAULT 0, revised_at INTEGER)')
    .run().catch(error=>{extrasReady=null;throw error})
  await extrasReady
}
async function extra(db,id){
  await extras(db)
  return await db.prepare('SELECT * FROM gift_extras WHERE id=?').bind(id).first()||null
}
async function fingerprint(secret){
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',utf8.encode('playyourstory-edit-v1|'+secret)))
  return Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')
}
// Only the browser that paid holds this secret. The gift link does not.
const owns=async(row,secret)=>!!row?.edit_hash&&validSecret(secret)&&row.edit_hash===await fingerprint(secret)
const lookup=(db,id)=>db.prepare('SELECT * FROM gift_orders WHERE id=?').bind(id).first()
async function stripe(env,path,fields,id) {
  const headers={Authorization:'Bearer '+env.STRIPE_SECRET_KEY, 'Stripe-Version':'2024-06-20'}
  const options={headers,signal:AbortSignal.timeout(10000),redirect:'error'}
  if(fields){
    headers['Idempotency-Key']='playyourstory-v1-'+id
    options.method='POST'
    options.body=new URLSearchParams(fields)
  }
  const response=await fetch('https://api.stripe.com/v1/checkout/sessions'+path, options)
  if(!response.ok)throw Error('Stripe request rejected')
  return response.json()
}
function linkPrice(s,order) {
  // Honor Stripe sessions already opened during the December 23 price change.
  // Both timestamps must precede the end of the rollout, even for delayed events.
  const cutoff=Date.parse('2026-12-23T19:00:00Z')/1000
  const amount=order.mode==='live' && order.created_at<cutoff &&
    Number.isSafeInteger(s.created) && s.created<cutoff && s.amount_subtotal===1199 ? 1199 : AMOUNT
  // Adaptive Pricing reports the buyer's local currency separately in presentment_details.
  // Only the signed USD base amounts determine fulfillment.
  const details=s.total_details
  if(s.amount_subtotal!==amount || details?.amount_discount!==0 ||
     (details.amount_shipping!==0 && details.amount_shipping!==null))return false
  const tax=details.amount_tax
  return Number.isSafeInteger(tax) && tax>=0 &&
    (s.amount_total===amount || s.amount_total===amount+tax)
}
function matches(order,s) {
  return !!s && s.object==='checkout.session' && s.mode==='payment' &&
    s.client_reference_id===order.id && s.livemode===(order.mode==='live') &&
    validSession(s.id,order.mode) && s.currency===CURRENCY &&
    (order.link_id ? s.payment_link===order.link_id && linkPrice(s,order) && s.created>=order.created_at-60 &&
       (!order.session_id || s.id===order.session_id) :
       s.amount_total===AMOUNT && !s.payment_link && s.metadata?.gift_id===order.id && s.id===order.session_id)
}
async function settle(db,order,session){
  if(!matches(order,session)||session.status!=='complete'||session.payment_status!=='paid')return false
  if(order.paid_at)return true
  const result=await db.prepare('UPDATE gift_orders SET session_id=?,paid_at=? WHERE id=? AND paid_at IS NULL AND (session_id IS NULL OR session_id=?)')
    .bind(session.id,now(),order.id,session.id).run()
  return !!result.meta.changes || !!(await lookup(db,order.id))?.paid_at
}
async function webhook(request,env) {
  const raw=await readBody(request,256000)
  if(!await signed(raw,request.headers.get('stripe-signature'),env.STRIPE_WEBHOOK_SECRET))return bad()
  let event
  try{event=JSON.parse(raw)}catch{return bad()}
  if (['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(event?.type)) {
    const s=event.data?.object
    if(validID(s?.client_reference_id)){
      const order=await lookup(env.DB,s.client_reference_id)
      if(order && event.livemode===(order.mode==='live'))await settle(env.DB,order,s)
    }
  }
  return json({received:true})
}
async function throttle(req,db){
  const ts=now(), window=Math.floor(ts/600)
  const addr=req.headers.get('CF-Connecting-IP')||'unknown'
  const digest=await crypto.subtle.digest('SHA-256',utf8.encode(window+'|'+addr))
  const bucket=btoa(String.fromCharCode(...new Uint8Array(digest)))
  const [limit]=await db.batch([
    db.prepare('INSERT INTO gift_rate (bucket,hits,until_at) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits')
      .bind(bucket,(window+1)*600),
    db.prepare('DELETE FROM gift_rate WHERE until_at<?').bind(ts),
    db.prepare('DELETE FROM gift_orders WHERE paid_at IS NULL AND created_at<?').bind(ts-7*86400)
  ])
  await extras(db)
  await db.prepare('DELETE FROM gift_extras WHERE id NOT IN (SELECT id FROM gift_orders)').run()
  return limit.results[0].hits>25
}
async function paid(db,order,secret){
  const row=await extra(db,order.id)
  const opensAt=row?.opens_at||null, mine=await owns(row,secret)
  const details={...(opensAt?{opensAt}:{}),...(mine?{editUntil:order.paid_at+EDIT_DAYS*86400,editsLeft:Math.max(0,MAX_EDITS-row.revisions)}:{})}
  // Until the chosen time, nobody but the sender receives even the sealed copy.
  if(opensAt&&opensAt>now()&&!mine)return json({paid:true,locked:true,...details,now:now()})
  return json({paid:true,box:order.box,...details})
}
function ready(url) {
  if(typeof url!=='string'||!url.startsWith('https://checkout.stripe.com/'))return unavailable()
  return json({url})
}
async function status(env,order,config,resume=false,secret){
  if(order.paid_at)return paid(env.DB,order,secret)
  if(order.mode!==config.mode||order.link_id!==config.link)return unavailable()
  if(!order.session_id)return json({paid:false,expired:false})
  if(!resume && order.checked_at && order.checked_at>now()-3)return json({paid:false,expired:false})
  await env.DB.prepare('UPDATE gift_orders SET checked_at=? WHERE id=?').bind(now(),order.id).run()
  const s=await stripe(env,'/'+order.session_id)
  if(!matches(order,s))return unavailable()
  if(await settle(env.DB,order,s))return paid(env.DB,await lookup(env.DB,order.id),secret)
  if(resume && s.status==='open')return ready(s.url)
  return json({paid:false,expired:s.status==='expired'})
}
async function checkout(req,env,data,config){
  if(config.mode==='off')return unavailable()
  const {id,box,edit}=data
  if(edit!==undefined&&(typeof edit!=='string'||!/^[a-f0-9]{64}$/.test(edit)))return bad()
  if(typeof box!=='string'||box.length<40||box.length>MAX_BOX||!/^[a-zA-Z0-9_-]+$/.test(box))return bad()
  if(await throttle(req,env.DB))return error('Please wait a few minutes before starting another checkout.',429)
  const db=env.DB, created=now()
  await db.prepare('INSERT OR IGNORE INTO gift_orders (id,box,mode,link_id,created_at) VALUES (?,?,?,?,?)')
    .bind(id,box,config.mode,config.link,created).run()
  const order=await lookup(db,id)
  if(order.box!==box || order.mode!==config.mode || order.link_id!==config.link)
    return error('This checkout belongs to another gift.',409)
  if(order.paid_at)return paid(db,order)
  if(edit){
    await extras(db)
    // First writer wins. Nobody can claim another person's order later.
    await db.prepare('INSERT OR IGNORE INTO gift_extras (id,edit_hash) VALUES (?,?)').bind(id,edit).run()
  }
  if(config.link) {
    const url=new URL(env.STRIPE_PAYMENT_LINK)
    url.searchParams.set('client_reference_id',id)
    return json({url:url.href})
  }
  if(order.session_id)return status(env,order,config,true)
  const origin=env.SITE_ORIGIN||ORIGIN
  if(order.created_at<now()-3600)return json({paid:false,expired:true})
  const s=await stripe(env,'',{
    mode:'payment','payment_method_types[0]':'card',
    'line_items[0][price_data][currency]':CURRENCY,
    'line_items[0][price_data][unit_amount]':String(AMOUNT),
    'line_items[0][price_data][product_data][name]':'PlayYourStory · The Lantern Flight',
    'line_items[0][price_data][product_data][description]':'One personalized game gift with a shareable link and an offline copy.',
    'line_items[0][quantity]':'1',
    client_reference_id:id,'metadata[gift_id]':id,'payment_intent_data[metadata][gift_id]':id,
    success_url:origin+'/#return/'+id,cancel_url:origin+'/#cancel/'+id
  },id)
  if(!matches({...order,session_id:s.id},s)||s.status!=='open'||!s.url)return unavailable()
  await db.prepare('UPDATE gift_orders SET session_id=?,expires_at=? WHERE id=? AND session_id IS NULL')
    .bind(s.id,s.expires_at,id).run()
  return ready(s.url)
}
// Free changes to a gift that is already paid for. Same link, same key.
async function revise(req,env,data){
  const {id,secret,box,opensAt}=data
  if(!validSecret(secret)||(box===undefined&&opensAt===undefined)||
    (box!==undefined&&(typeof box!=='string'||box.length<40||box.length>MAX_BOX||!/^[a-zA-Z0-9_-]+$/.test(box)))||
    (opensAt!==undefined&&opensAt!==null&&(!Number.isSafeInteger(opensAt)||opensAt<now()+60||opensAt>now()+MAX_WAIT)))return bad()
  const db=env.DB
  if(await throttle(req,db))return error('Please wait a few minutes before changing this gift again.',429)
  const order=await lookup(db,id), row=await extra(db,id)
  if(!order?.paid_at||!await owns(row,secret))return error('Gift not found',404)
  if(box!==undefined&&box!==order.box){
    if(now()>order.paid_at+EDIT_DAYS*86400)return error('The free edit period has ended.',410)
    const used=await db.prepare('UPDATE gift_extras SET revisions=revisions+1,revised_at=? WHERE id=? AND revisions<?').bind(now(),id,MAX_EDITS).run()
    if(!used.meta.changes)return error('This gift has no free edits left.',410)
    await db.prepare('UPDATE gift_orders SET box=? WHERE id=? AND paid_at IS NOT NULL').bind(box,id).run()
  }
  if(opensAt!==undefined)await db.prepare('UPDATE gift_extras SET opens_at=? WHERE id=?').bind(opensAt,id).run()
  return paid(db,await lookup(db,id),secret)
}
async function api(req,env,path) {
  const config=configuration(env)
  if(path==='/api/config' && req.method==='GET'){
    if(env.DB)await env.DB.prepare('SELECT id FROM gift_orders LIMIT 0').all()
    return json({mode:config.mode,amount:AMOUNT,currency:CURRENCY})
  }
  if(req.method!=='POST')return error('Method not allowed',405)
  if(path==='/api/stripe/webhook')return webhook(req,env)
  if(!['/api/checkout','/api/status','/api/gift','/api/revise'].includes(path))return error('Not found',404)
  if(req.headers.get('Origin')!==(env.SITE_ORIGIN||ORIGIN) ||
      req.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return error('Invalid origin or content type',403)
  let data
  try { data=JSON.parse(await readBody(req,['/api/checkout','/api/revise'].includes(path)?MAX_BOX+512:512)) }catch{return bad()}
  if(!validID(data?.id))return bad()
  if(path==='/api/checkout')return checkout(req,env,data,config)
  if(data.secret!==undefined&&!validSecret(data.secret))return bad()
  if(path==='/api/revise')return revise(req,env,data)
  const order=await lookup(env.DB,data.id)
  if(!order || (order.mode==='test' && config.mode!=='test'))return error('Gift not found',404)
  if(path==='/api/gift')return order.paid_at?paid(env.DB,order,data.secret):error('Gift not found',404)
  return status(env,order,config,false,data.secret)
}
// A file requested with this build's ?v= never changes at that address, so a
// browser may keep it. Another build's value is served without that promise,
// which keeps a deploy in progress from pinning the wrong copy. Paintings and
// fonts are checked once a day. Pages always revalidate.
function cached(request,url,response) {
  if(request.method!=='GET'||response.status!==200)return response
  const lasting=BUILDS.includes(url.searchParams.get('v'))&&/\.(?:js|css)$/.test(url.pathname)
  const art=/^\/(?:(?:pixel|pages|fonts)\/)?[^/]+\.(?:webp|ttf)$|^\/(?:share|share-gift)\.jpg$|^\/(?:favicon\.ico|icon-\d+\.png|apple-touch-icon\.png)$/.test(url.pathname)
  if(!lasting&&!art)return response
  const copy=new Response(response.body,response)
  copy.headers.set('Cache-Control',lasting?'public, max-age=31536000, immutable':'public, max-age=86400, stale-while-revalidate=604800')
  return copy
}
// The older players stay online for links already sent. They are not pages for
// a search engine to list beside the storefront.
function unlisted(url,response) {
  if(!/^\/(?:game|Gift-Studio)(?:\.html)?$/.test(url.pathname))return response
  const copy=new Response(response.body,response)
  copy.headers.set('X-Robots-Tag','noindex')
  return copy
}
export default {
  async fetch(request,env) {
    const url=new URL(request.url)
    const path=url.pathname
    if (url.hostname === 'playyourstory.ryanwu958.workers.dev' || url.hostname === 'www.playyourstory.org' || (url.hostname === 'playyourstory.org' && url.protocol !== 'https:')) {
      return Response.redirect(ORIGIN+url.pathname+url.search,308)
    }
    try {
      if(path.startsWith('/api/'))return await api(request,env,path)
      return unlisted(url,cached(request,url,await env.ASSETS.fetch(request)))
    } catch {
      return unavailable()
    }
  }
}
