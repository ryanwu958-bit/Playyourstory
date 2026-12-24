// Run with Node 24. No browser, external calls, real payments, or saved keys.
const fs=require('node:fs')
const assert=require('node:assert/strict')
const read=name=>fs.readFileSync(__dirname+'/dist/'+name,'utf8')
const load=(file,name)=>new Function(read(file)+'\nreturn '+name)()
const vault=load('gift-vault.js','GiftVault'),links=load('flight-links.js','FlightLinks')
const raw=read('checkout.js')
let key=''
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
    append(...items){for(const child of items){child.parentNode=this;this.children.push(child)}},
    replaceChildren(...items){this.children=[...items]},setAttribute(k,v){this[k]=v},
    classList:{add:noop,remove:noop},style:{setProperty:noop},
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
    find(name){
      if(nodes.has(name))return nodes.get(name)
      for(const child of this.children)if(child?.find){
        if(name[0]==='.'&&String(child.className||'').split(' ').includes(name.slice(1))||name[0]==='#'&&child.id===name.slice(1))return child
        const inner=child.find(name);if(inner)return inner
      }
    },
    querySelector(name){const node=this.find(name);assert(node,'Missing '+name);return node}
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
    assert(['/api/gift','/api/status','/api/revise'].includes(path),'Unexpected network operation')
    assert.equal(init.cache,'no-store')
    assert.equal(init.redirect,'error')
    assert.equal(init.method,'POST')
    const sent=JSON.parse(init.body)
    if(options.revise&&path==='/api/revise')return options.revise(sent)
    assert.deepEqual(sent,sent.secret?{id,secret:options.secret}:{id},'Only an order ID, or the buyer’s edit code, may leave the device')
    assert(!init.body.includes(options.linkKey||key),'The gift key never leaves the device')
    if(options.pending)return options.pending
    if(options.error)return Response.json({},{status:options.error})
    return Response.json({paid:options.paid??true,...(options.locked?{locked:true,opensAt:options.locked}:{box:options.box}),...(options.details||{})})
  }
  const host={go(path){routes.push(path)}}
  const studio={exportFile:gift=>downloads.push({gift}),wake:noop,play:noop}
  const urls={createObjectURL(file){const k='blob:local'+files.size;files.set(k,file);return k},revokeObjectURL(k){files.delete(k)}}
  const GiftCard={looks:{dusk:{name:'Dusk',paper:'#fff',accent:'#000'}},front:async()=>element('canvas'),folded:async()=>element('canvas'),save:async()=>downloads.push({card:true}),print:noop}
  const deps={GiftCard,navigator:{},document,host,studio,URL:urls,location:{search:''},sessionStorage,localStorage,fetch,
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
  for(const page of ['help','refunds','terms'])assert.match(store,new RegExp("'"+page+"'"))
  assert.match(site,/<footer>.*mailto:support@playyourstory\.org/)
  assert.match(site,/<template id="refund-policy">/)
  assert.match(site,/<template id="terms-of-service">/)
  const sealed=await vault.seal(id,await links.encode(gift)),{box}=sealed
  key=sealed.key
  const url='https://playyourstory.org/flight#open='+id+'.'+key
  const original={box,key,id,mode:'live',time:123456,started:true}
  const orderStore=()=>new Map([[storageKey,JSON.stringify(original)]])
  const checkout=context({box,storage:orderStore()})
  await checkout.app.history(checkout.panel,'return',id)
  assert.equal(checkout.get('#url').value,url)
  await checkout.press('.gift-backups','Save backup (.txt)')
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
  assert.match(review.get('.gift-hint').textContent,/free for 30 days/)
  assert.deepEqual(review.get('.gift-actions').children.map(x=>x.textContent),['Preview full gift','Unlock gift · $13.99'])
  await review.app.history(review.panel,'return')
  assert.match(review.panel.html,/#restore/)
  assert.match(review.panel.html,/#help/)
  assert(!review.panel.html.includes('#open='))
  // Free edits. The buyer's code travels, the gift key never does.
  const secret=vault.secret(),mine={...original,paid:true,edit:secret},month=Math.floor(Date.now()/1000)+20*86400
  const details={editUntil:month,editsLeft:25}
  const owner=context({box,secret,details,storage:new Map([[storageKey,JSON.stringify(mine)]])})
  await owner.app.history(owner.panel,'gifts',id)
  assert(owner.panel.children.some(part=>part.children?.some(x=>x.textContent==='Choose when it opens')))
  await owner.press('.gift-backups','Save backup (.txt)')
  const backupText=await owner.downloads[0].file.text()
  assert.equal(backupText.split('\n')[0],url)
  assert(backupText.includes('Edit code: '+secret))
  const moved=context({box,secret,details})
  await moved.choose(new File([backupText],'PlayYourStory-private-link.txt'))
  assert.equal(moved.get('#gift-link').value,url,'The edit code never shows in the link field')
  await moved.get('#gift-restore').click()
  assert.equal(JSON.parse(moved.storage.get(storageKey)).edit,secret)
  const typo={...gift,note:'I still have the swan. Fixed.'}
  let update
  const editor=context({box,secret,details,storage:new Map([[storageKey,JSON.stringify(mine)]]),revise:sent=>{update=sent;return Response.json({paid:true,box:sent.box,...details})}})
  await editor.app.review(editor.panel,typo,noop)
  assert.deepEqual(editor.get('.gift-actions').children.map(x=>x.textContent),['Preview full gift','Update for free','Make it a separate gift instead'])
  await editor.press('.gift-actions','Update for free')
  assert.equal(update.secret,secret)
  assert(!JSON.stringify(update).includes(key))
  assert.equal((await links.decode(await vault.open(id,update.box,key))).note,typo.note,'The same link opens the new version')
  assert.deepEqual(editor.routes,['gifts/'+id])
  const stranger=context({box,storage:orderStore()})
  await stranger.app.review(stranger.panel,typo,noop)
  assert(stranger.get('.gift-actions').children.some(x=>x.textContent==='Unlock gift · $13.99'),'No edit code, no free edit')
  const sealedGift=context({box,locked:month})
  await sealedGift.paste(url)
  assert.match(sealedGift.message(),/sealed until/)
  assert.equal(sealedGift.storage.size,0)
  const test=context({box,sandbox:true,mode:'test'})
  await test.paste(url)
  assert.equal(JSON.parse(test.storage.get(storageKey)).mode,'test')
  const hidden=context({box,sandbox:false,mode:'test'})
  await hidden.paste(url)
  assert.equal(hidden.storage.size,0)
  console.log('Passed link backups, cross-device recovery, payment and privacy checks, storage failures and offline hand-off.')
}
main().catch(error=>{console.error(error);process.exitCode=1})
