// Run with Node 24. No browser, external calls, real payments, or saved keys.
const fs=require('node:fs')
const assert=require('node:assert/strict')
const read=name=>fs.readFileSync(__dirname+'/dist/'+name,'utf8')
const load=(file,name)=>new Function(read(file)+'\nreturn '+name)()
const vault=load('gift-vault.js','GiftVault'),links=load('flight-links.js','FlightLinks')
const raw=read('checkout.js')
const id='0123456789abcdef'.repeat(2), storageKey='lantern.order.1.'+id
const gift={to:'Lía <3',from:'Alex',place:3,pet:1,suit:2,tone:3,item:2,joke:'two coffees',note:'I still have the swan. 🦢',
  stops:['Our street','The station','Last bus home'].map((body,i)=>({id:i,place:'',body}))}
// Use the 2x2 synthetic JPEG from the photo suite with both the original and optional wardrobe formats.
const photo='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAACAAIDAREAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAABv/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAVAQEBAAAAAAAAAAAAAAAAAAAGCP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ABg4qt//2Q=='
gift.stops[1].photo=gift.photo=photo
if(process.argv.includes('--crew'))Object.assign(gift,{suit:0,crew:[2,3,2,2,3,4,1,3,4,3,1,4,3]})
const noop=()=>{}

// Small, deterministic stand-in for the controls used by the checkout script.
function element(tag){
  const nodes=new Map()
  return {
    tag,isConnected:true,children:[],value:'',textContent:'',focus:noop,select:noop,remove:noop,
    append(child){this.children.push(child)},
    click(){if(!this.disabled)return this.onclick?.()},
    removeAttribute(name){delete this[name]},
    set innerHTML(html){
      this.html=html;this.children=[];nodes.clear()
      for(const [,kind,attrs] of html.matchAll(/<(\w+)([^>]*)>/g)){
        const node=element(kind)
        node.hidden=/\bhidden\b/.test(attrs)
        if(!nodes.has(kind))nodes.set(kind,node)
        for(const [,key,token] of attrs.matchAll(/\s(id|class|href)="([^"]*)"/g)){
          node[key]=token
          if(key!=='href')for(const part of token.split(' ')){
            const name=(key==='class'?'.':'#')+part
            if(!nodes.has(name))nodes.set(name,node)
          }
        }
      }
    },
    querySelector(name){const node=nodes.get(name);assert(node,'Missing '+name);return node}
  }
}
function context(options={}){
  const storage=options.storage||new Map(),routes=[],calls=[],downloads=[],files=new Map()
  const panel=element('section')
  const localStorage={
    get length(){return storage.size}, key:i=>[...storage.keys()][i],
    getItem(k){if(options.noStorage)throw Error('Blocked');return storage.get(k)??null},
    setItem(k,v){if(options.full)throw Error('Quota');storage.set(k,v)}
  }
  const sessionStorage={getItem:k=>k==='pys.sandbox'&&options.sandbox?'yes':null}
  const body=element('body')
  const document={body,createElement(tag){
    const el=element(tag)
    if(tag==='a')el.click=()=>downloads.push({name:el.download,file:files.get(el.href)})
    return el
  }}
  const fetch=async(path,init)=>{
    calls.push([path,init.body])
    if(options.offline)throw Error('Unavailable')
    if(path==='/api/config')return Response.json({mode:options.mode||'live',amount:1399,currency:'usd'})
    assert(['/api/gift','/api/status'].includes(path),'Unexpected network operation')
    assert.equal(init.cache,'no-store')
    assert.equal(init.redirect,'error')
    assert.equal(init.method,'POST')
    assert.equal(init.body,JSON.stringify({id}),'Only an order ID may leave the device')
    if(options.pending)return options.pending
    if(options.error)return Response.json({},{status:options.error})
    return Response.json({paid:options.paid??true,box:options.box})
  }
  const host={go(path){routes.push(path)}}
  const studio={exportFile:gift=>downloads.push({gift}),wake:noop,play:noop}
  const urls={createObjectURL(file){const k='blob:local'+files.size;files.set(k,file);return k},revokeObjectURL(k){files.delete(k)}}
  const deps={document,host,studio,URL:urls,location:{search:''},sessionStorage,localStorage,fetch,
    setTimeout:noop,clearTimeout:noop,GiftVault:vault,FlightLinks:links,render:noop}
  const app=new Function(...Object.keys(deps),raw+'\nreturn GiftCheckout')(...Object.values(deps))
  const get=name=>panel.querySelector(name)
  const press=(row,label)=>{const button=get(row).children.find(n=>n.textContent===label);assert(button,label);return button.click()}
  const paste=async value=>{get('#gift-link').value=value;await get('#gift-restore').click()}
  const choose=async file=>{get('#gift-file').files=[file];await get('#gift-file').onchange()}
  app.restore(panel)
  return {app,storage,calls,routes,panel,get,downloads,paste,press,choose,message:()=>get('.gift-status').textContent}
}
async function main(){
  const site=read('index.html'),store=read('pixel-store.js')
  assert.match(site,/<div id="menu">.*href="#gifts"/)
  assert.match(site,/<footer>.*href="#help"/)
  assert.match(site,/<template id="gift-help">[\s\S]*?href="#restore"/)
  assert.match(store,/path==='restore'/)
  assert.match(store,/path==='help'/)
  const {box,key}=await vault.seal(id,await links.encode(gift))
  const url='https://playyourstory.org/flight#open='+id+'.'+key
  const original={box,key,id,mode:'live',time:123456,started:true}
  const orderStore=()=>new Map([[storageKey,JSON.stringify(original)]])
  const checkout=context({box,storage:orderStore()})
  await checkout.app.history(checkout.panel,'return',id)
  assert.equal(checkout.get('#url').value,url)
  assert.equal(checkout.get('a').href,url)
  await checkout.press('.gift-backups','Save link (.txt)')
  await checkout.press('.gift-backups','Download offline game')
  const [{file,name},{gift:offline}]=checkout.downloads
  assert.equal(name,'PlayYourStory-private-link.txt')
  assert.equal(await file.text(),url+'\n')
  assert.deepEqual(offline,gift)
  assert.equal(checkout.calls.length,2)
  const other=context({box})
  await other.choose(new File([file],name))
  assert.equal(other.get('#gift-link').value,url)
  assert.equal(other.calls.length,0,'Choosing a file must not contact a server')
  assert.equal(other.storage.size,0)
  await other.get('#gift-restore').click()
  assert.deepEqual(other.routes,['gifts/'+id])
  assert.deepEqual(other.calls,[['/api/gift',JSON.stringify({id})],['/api/config',undefined]])
  const saved=JSON.parse(other.storage.get(storageKey))
  assert.equal(saved.key,key)
  assert.equal(saved.box,box)
  assert.equal(saved.paid,true)
  assert.equal(saved.restored,true)
  assert.equal(saved.mode,'live')
  assert.equal(other.get('#gift-link').value,'')
  await other.app.history(other.panel,'gifts')
  assert.match(other.get('.gift-list').children[0].textContent,/Restored/)
  await other.app.history(other.panel,'gifts',id)
  assert.equal(other.get('#url').value,url)
  assert.equal(other.get('h3').textContent,'Your gift for '+gift.to+' is ready')
  assert(!other.panel.html.includes(gift.to))
  assert(!other.panel.html.includes(key))
  assert.equal(other.calls.at(-1)[0],'/api/status')
  const duplicate=context({box,storage:orderStore()})
  await duplicate.paste(' '+url+'\n')
  assert.deepEqual(duplicate.routes,['gifts/'+id])
  assert.deepEqual(JSON.parse(duplicate.storage.get(storageKey)),original)
  const collision=context({box,storage:new Map([[storageKey,'older']])})
  await collision.paste(url)
  assert.equal(collision.storage.get(storageKey),'older')
  assert.equal(collision.get('a').href,url)
  assert.match(collision.message(),/unchanged/)
  const fromExisting=context({box})
  await fromExisting.paste(url.replace('playyourstory.org/flight','www.playyourstory.org/flight.html'))
  assert.equal(fromExisting.storage.size,1)
  const blocked=context({box})
  for(const invalid of ['',url+'#',url.slice(0,-1),'https://example.org/'+url, url.replace('https:','http:'),
    url.replace('.org/','.org.evil.invalid/'),url.replace('.org/','.org@other.invalid/'),
    url.replace('#open=','?open='),url+'\n'+url,'javascript:alert(0)','<a href="'+url+'">link</a>']){
    await blocked.paste(invalid)
    assert.match(blocked.message(),/entire/)
  }
  await blocked.paste('https://playyourstory.org/flight#gift=p12345')
  assert.match(blocked.message(),/Older/)
  for(const bad of [new File([url],'game.html'),new File([url+' '.repeat(512)],'big.txt'),new File([''],'empty.txt'),new File(['bad'],'broken.txt')]){
    await blocked.choose(bad)
    assert.equal(blocked.get('#gift-link').value,'')
  }
  assert.equal(blocked.calls.length,0)
  assert.equal(blocked.storage.size,0)
  for(const opts of [{paid:false},{paid:1},{error:404},{error:503},{offline:true},{box:'broken'},{full:true},{noStorage:true},{mode:'off'}]){
    const attempt=context({box,...opts})
    await attempt.paste(url)
    assert.equal(attempt.storage.size,0)
    assert.equal(attempt.routes.length,0)
    assert(attempt.message().length>0)
    assert(!attempt.get('#gift-restore').disabled)
    assert.equal(attempt.get('a').hidden,!(opts.full||opts.noStorage||opts.mode==='off'))
  }
  const invalidGift=await vault.seal(id,'pW10')
  const invalidReceiver=context({box:invalidGift.box})
  await invalidReceiver.paste(url.replace(key,invalidGift.key))
  assert.equal(invalidReceiver.storage.size,0,'Even a decrypted link needs a valid gift')
  const changed=context({box})
  const otherKey=await vault.seal(id,await links.encode(gift))
  await changed.paste(url.replace(key,otherKey.key))
  assert.match(changed.message(),/couldn’t open/)
  assert.equal(changed.storage.size,0)
  assert.equal(changed.get('a').hidden,true)
  let done
  const paused=context({box,pending:new Promise(resolve=>done=resolve)})
  const inProgress=paused.paste(url)
  await paused.paste(url)
  assert.equal(paused.calls.length,1)
  paused.panel.isConnected=false
  done(Response.json({paid:true,box}))
  await inProgress
  assert.equal(paused.storage.size,0)
  const review=context({box})
  await review.app.review(review.panel,gift,noop)
  assert.match(review.get('.gift-hint').textContent,/new purchase/)
  assert.deepEqual(review.get('.gift-actions').children.map(x=>x.textContent),['Preview full gift','Unlock gift · $13.99'])
  await review.app.history(review.panel,'return')
  assert.match(review.panel.html,/#restore/)
  assert.match(review.panel.html,/#help/)
  assert(!review.panel.html.includes('#open='))
  const test=context({box,sandbox:true,mode:'test'})
  await test.paste(url)
  assert.equal(JSON.parse(test.storage.get(storageKey)).mode,'test')
  const hidden=context({box,sandbox:false,mode:'test'})
  await hidden.paste(url)
  assert.equal(hidden.storage.size,0)
  console.log('Passed link backups, cross-device recovery, payment and privacy checks, storage failures and offline hand-off.')
}
main().catch(error=>{console.error(error);process.exitCode=1})
