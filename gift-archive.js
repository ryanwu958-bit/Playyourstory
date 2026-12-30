// Saved links live on this device. Checkout is still the only owner of orders,
// payment checks and edit codes. Social images see only the numeric avatar look.
window.GiftArchive = (() => {
 'use strict'
 const orderKey='lantern.order.1.',bookKey='pys.bookmark.1.',favKey='pys.favorite.1.'
 const valid=({id,key})=>typeof id==='string'&&/^[a-f0-9]{32}$/.test(id)&&typeof key==='string'&&/^[\w-]{43}$/.test(key)
 // Never overwrite a checkout record or quietly skip a mismatched backup.
 function has(id,key){
   for(const prefix of [orderKey,bookKey]){
     const raw=localStorage.getItem(prefix+id)
     if(raw===null)continue
     const e=JSON.parse(raw)
     if(!e||e.id!==id||e.key!==key||!Number.isFinite(e.time)||
       (prefix===orderKey?typeof e.box!=='string'||!['test','live'].includes(e.mode):!e.gift||typeof e.gift!=='object'))
       throw Error('Conflicting saved gift')
     return true
   }
   return false
 }
 const favorite=id=>{try{return localStorage.getItem(favKey+id)==='1'}catch{return false}}
 function lookOf({place,pet,suit,tone,item,crew}){
   const num=(v,max)=>Number.isInteger(v)&&v>=0&&v<max?v:0
   const art={place:num(place,6),pet:num(pet,4),suit:num(suit,9),tone:num(tone,8),item:num(item,7)}
   const limits=[7,14,10,5,6,9,8,7,14,10,5,6,6,6,6]
   if(Array.isArray(crew)&&[13,15].includes(crew.length))art.crew=crew.map((v,i)=>num(v,limits[i]))
   return art
 }
 const short=s=>typeof s==='string'?s.slice(0,36):''
 function summary(g){return {...lookOf(g),from:short(g.from),to:short(g.to)}}
 function bookmark({id,key,time},gift){
   if(!valid({id,key})||has(id,key))throw Error('Already saved or invalid')
   const saved=JSON.stringify({id,key,time:Number.isSafeInteger(time)&&time>0&&time<=Date.now()?time:Date.now(),gift:summary(gift)})
   localStorage.setItem(bookKey+id,saved)
   if(localStorage.getItem(bookKey+id)!==saved)throw Error('Storage unavailable')
 }
 function books(){
   const list=[]
   try{
     for(let i=0;i<localStorage.length;i++){
       const name=localStorage.key(i)
       if(!name?.startsWith(bookKey))continue
       try{
         const row=JSON.parse(localStorage.getItem(name))
         if(valid(row)&&name===bookKey+row.id&&Number.isSafeInteger(row.time)&&row.time>0&&row.time<=8640000000000000)
           list.push({id:row.id,key:row.key,time:row.time,gift:summary(row.gift),paid:true,mode:'live',bookmark:true})
       }catch{}
     }
   }catch{}
   return list
 }
 const urlFor=({id,key})=>'https://playyourstory.org/flight#open='+id+'.'+key
 function el(tag,cls,text){
   const node=document.createElement(tag)
   if(cls)node.className=cls
   if(text)node.textContent=text
   return node
 }
 function action(parent,text,click,cls=''){
   const node=el('button',cls,text)
   node.type='button';node.onclick=click;parent.append(node)
   return node
 }
 function saveButton(box,gift){
   const m=location.hash.match(/^#open=([a-f0-9]{32})\.([\w-]{43})$/)
   if(!m)return
   const [,id,key]=m
   const row=el('div','row pys-save'),message=el('span')
   message.setAttribute('role','status')
   const link=el('a','','Open My gifts')
   link.href='/#gifts';link.target='_blank';link.rel='noopener noreferrer'
   const saved=()=>{row.replaceChildren(message,link);message.textContent='Saved in this browser.'}
   action(row,'Save to My gifts',()=>{
     try{
       if(!has(id,key)){
         if(!confirm('Save the private link, names and characters on this device? Anyone using this browser profile will be able to open the gift.'))return
         bookmark({id,key},gift)
       }
       saved()
     }catch{message.textContent='Couldn’t save here. Keep your original link.'}
   })
   row.append(message)
   try{if(has(id,key))saved()}catch{message.textContent='Can’t confirm a saved copy. Keep your original link.'}
   box.append(row)
 }
 function social(parent,gift,portrait,sample=false){
   const look=lookOf(gift)
   action(parent,sample?'Try a sample social card':'Share a social card',()=>openPoster(look,portrait),'pys-social')
 }
 function openPoster(look,portrait){
   const modal=el('dialog','pys-poster')
   modal.setAttribute('aria-labelledby','pys-poster-title')
   modal.innerHTML=`<div class="pp-top"><h2 id="pys-poster-title">Us, in pixels</h2><button type="button" aria-label="Close" autofocus>×</button></div>
     <p>Only the characters and scenery go on this card. Names, photos, memories, the letter and gift link stay private.</p>
     <div class="pp-formats" role="group" aria-label="Picture format"></div>
     <div class="pp-image"></div><div class="pp-actions"></div><p role="status"></p>`
   const q=s=>modal.querySelector(s),status=q('[role=status]'),frame=q('.pp-image'),row=q('.pp-actions')
   let turn=0
   const close=()=>{turn++;window.removeEventListener('hashchange',close);modal.remove()}
   modal.onclose=close
   q('button').onclick=()=>modal.close()
   const base=el('canvas');base.width=1800;base.height=1080
   const formats=[['story','Story · 9:16'],['post','Feed · 4:5']]
   const paint=Promise.resolve().then(()=>portrait(base,look))
   async function show(format){
     const mine=++turn
     for(const b of q('.pp-formats').children)b.setAttribute('aria-pressed',String(b.dataset.format===format))
     frame.replaceChildren();row.replaceChildren();status.textContent='Painting your game…'
     try{
       await paint
       if(mine!==turn)return
       const canvas=storyArt(base,format)
       canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Your two characters in a pixel postcard with three hearts.')
       frame.append(canvas)
       const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
       if(!blob)throw Error('No picture')
       if(mine!==turn)return
       const name='Us-in-pixels-'+format+'.png'
       let file,shareable=false
       try{
         file=new File([blob],name,{type:'image/png'})
         shareable=!!navigator.share&&navigator.canShare({files:[file]})
       }catch{}
       const tip=shareable?'Choose a social app in your share menu, or save the PNG.':'Save the PNG, then add it to an Instagram Story or feed post.'
       status.textContent=tip
       if(shareable){
         const b=action(row,'Share image',async()=>{
           b.disabled=true
           try{await navigator.share({files:[file]})}
           catch(e){if(mine===turn)status.textContent=e.name==='AbortError'?tip:'Sharing isn’t available here. Save the PNG and post it from your photos.'}
           finally{b.disabled=false}
         },'primary')
       }
       action(row,'Save PNG',()=>{
         const a=el('a'),url=URL.createObjectURL(blob)
         a.href=url;a.download=name;modal.append(a);a.click();a.remove()
         setTimeout(()=>URL.revokeObjectURL(url),30000)
       },shareable?'':'primary')
     }catch{if(mine===turn)status.textContent='We couldn’t draw your picture. Try again or choose another format.'}
   }
   for(const [format,label] of formats)action(q('.pp-formats'),label,()=>show(format)).dataset.format=format
   document.body.append(modal)
   if(typeof modal.showModal==='function')modal.showModal()
   else{modal.setAttribute('open','');q('button').onclick=close}
   window.addEventListener('hashchange',close,{once:true})
   show('story')
 }
 function recipient(box,gift,portrait,finished){
   if(!box||!gift)return
   if(finished)social(box,gift,portrait)
   saveButton(box,gift)
 }
 function ready(panel,gift,portrait){
   const box=el('section','gift-part pys-public')
   box.innerHTML='<h4>Share a little of your game</h4><p>Make a picture for Stories or your feed. Your letter, photos and playable link stay private.</p>'
   social(box,gift,portrait)
   panel.append(box)
 }
 async function list(panel,orders,{unpack,request,studio,open,refresh}){
   panel.classList.add('pys-shelf')
   panel.innerHTML=`<div class="row spread"><span class="label">Game archive</span><a class="open-link" href="#restore">+ Restore a gift link</a></div>
     <p class="muted">Saved in this browser. Anyone using this profile can open these games. Back up your links before clearing site data.</p>
     <div class="pys-search"><input type="search" autocomplete="off" maxlength="80" aria-label="Search gifts by name or world" placeholder="Search by name or world">
       <select aria-label="Sort gifts"><option value="recent">Newest first</option><option value="early">Oldest first</option></select></div>
     <div class="row pys-tabs" role="group" aria-label="Filter gifts"></div>
     <p role="status" class="muted">Finding your gifts…</p>
     <div class="pys-grid"></div>
     <div class="pys-transfer"></div>
     <div class="row spread"><a class="open-link" href="#create">Back to your draft</a><a class="open-link" href="#help">Get help</a></div>`
   const q=s=>panel.querySelector(s),search=q('input'),sort=q('select'),tabs=q('.pys-tabs'),grid=q('.pys-grid'),msg=q('[role=status]')
   const items=orders.map(({id,key,time,mode,paid,restored,edit})=>({id,key,time,mode,paid,group:!paid?'Pending':restored&&!edit?'Saved':'Made'}))
   const ids=new Set(orders.map(e=>e.id))
   for(const book of books())if(!ids.has(book.id))items.push({...book,group:'Saved'})
   for(let i=0;i<orders.length;i++){
     if(!panel.isConnected)return
     try{items[i].gift=summary(await unpack(orders[i]))}catch{}
   }
   if(!panel.isConnected)return
   let filter='All'
   const fmt=new Intl.DateTimeFormat(undefined,{dateStyle:'medium'})
   function update(){
     const term=search.value.trim().toLocaleLowerCase()
     const results=items.filter(e=>(filter==='All'||(filter==='Favorites'?e.favorite:e.group===filter))&&e.words.includes(term))
     results.sort((a,b)=>sort.value==='early'?a.time-b.time:b.time-a.time)
     for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.textContent===filter))
     grid.replaceChildren(...results.map(e=>e.tile))
     msg.textContent=!items.length?'No gifts saved here yet. Use a private gift link or archive backup to bring one back. If you just paid, check the original browser before paying again.':
       results.length?results.length+(results.length===1?' gift':' gifts')+(filter==='Saved'?' · Received or restored by link':''):
       filter==='Favorites'&&!term?'Tap the heart on a gift to keep it here.':'No matches. Try a different name or filter.'
   }
   if(!items.length){q('.pys-search').remove();tabs.remove()}
   else{
     for(const name of ['All','Favorites','Made','Saved','Pending']){
       if(name==='Pending'&&!items.some(e=>e.group===name))continue
       action(tabs,name,()=>{filter=name;update()})
     }
     sort.onchange=search.oninput=update
   }
   for(const entry of items){
     const {id,gift,group,paid,time,mode,bookmark:linked}=entry
     const world=gift?studio.places[gift.place]:''
     const title=gift?(group==='Saved'?'From '+gift.from:'For '+gift.to):'Saved order'
     entry.words=[gift?.to,gift?.from,world].join(' ').toLocaleLowerCase()
     entry.favorite=favorite(id)
     const tile=entry.tile=el('article','pys-tile')
     const caption=el('div','stack tight'),line=el('div','row spread'),tools=el('div','row')
     if(gift){
       const image=el('canvas');image.width=600;image.height=360;image.setAttribute('aria-hidden','true')
       tile.append(image)
       studio.portrait(image,lookOf(gift)).catch(()=>image.remove())
     }
     const name=el('h3','',title);name.dir='auto'
     line.append(name)
     const heart=action(line,'',()=>{
       try{
         if(entry.favorite)localStorage.removeItem(favKey+id)
         else localStorage.setItem(favKey+id,'1')
         entry.favorite=!entry.favorite;sync()
         if(filter==='Favorites'){update();tabs.querySelector('[aria-pressed=true]')?.focus()}
       }catch{msg.textContent='This browser couldn’t save your favorites.'}
     },'pys-heart')
     function sync(){
       heart.textContent=entry.favorite?'♥':'♡'
       heart.setAttribute('aria-pressed',String(entry.favorite))
       heart.setAttribute('aria-label','Favorite · '+title)
     }
     sync()
     const date=Number.isNaN(new Date(time).getTime())?'':fmt.format(time)
     caption.append(line,el('p','muted',[(mode==='test'?'Test · ':'')+group,world,date].filter(Boolean).join(' · ')),tools)
     tile.append(caption)
     if(linked)action(tools,'Play gift',()=>location.assign(urlFor(entry)),'green')
     else action(tools,paid?'Open gift':'Check payment',()=>open(id),'green')
     if(paid&&gift)social(tools,gift,studio.portrait)
     if(linked)action(tools,'Remove link',()=>{
       if(!confirm('Remove this saved link from this browser? Keep a copy first. The original game and link will still work.'))return
       try{
         if(JSON.parse(localStorage.getItem(bookKey+id))?.key!==entry.key)throw Error()
         localStorage.removeItem(bookKey+id)
         localStorage.removeItem(favKey+id)
         refresh()
       }catch{msg.textContent='The link may have changed. Refresh My gifts and try again.'}
     },'bare')
   }
   update()
   const transfer=q('.pys-transfer')
   transferTools(transfer,items,{
     has,refresh,
     async restore(entry){
       const result=await request('gift',{id:entry.id})
       if(!panel.isConnected||result?.paid!==true||result.locked||typeof result.box!=='string')return false
       const gift=await unpack({...entry,box:result.box})
       if(!panel.isConnected)return false
       bookmark(entry,gift)
       if(entry.favorite)try{localStorage.setItem(favKey+entry.id,'1')}catch{}
     }
   })
   if(!items.some(e=>e.paid&&e.gift)){
     const sample=el('aside','pys-example')
     const game=studio.sample(),photo=el('canvas')
     photo.width=480;photo.height=288;photo.setAttribute('aria-hidden','true')
     const copy=el('div','stack tight')
     copy.append(el('h3','','Your game, in a picture'),el('p','muted','Try the Story and feed sizes with our demo characters. Your own cards appear after checkout.'))
     social(copy,game,studio.portrait,true)
     sample.append(photo,copy)
     transfer.after(sample)
     studio.portrait(photo,lookOf(game)).catch(()=>photo.remove())
   }
 }
function transferTools(parent,entries,api){
 const box=document.createElement('details')
 box.innerHTML=`<summary style="cursor:pointer;font-weight:bold">Back up or restore my archive</summary>
 <div class="stack" style="margin-top:12px"><p>Keep this file private. Anyone with it can open your gifts. It saves paid gift links and favorites, without edit codes. Keep each original .txt backup for edits.</p>
 <div class="row"><button type="button">Save private backup</button><button type="button" class="green">Restore backup</button></div>
 <input hidden type="file" accept=".json,application/json" aria-label="Archive backup"><p role="status"></p></div>`
 parent.append(box)
 const [save,pick]=box.querySelectorAll('button'),file=box.querySelector('input'),msg=box.querySelector('p[role]')
 const format='pys-links-v1',paid=entries.filter(e=>e.paid===true&&e.mode==='live')
 const valid=e=>e&&typeof e.id==='string'&&/^[a-f0-9]{32}$/.test(e.id)&&typeof e.key==='string'&&/^[\w-]{43}$/.test(e.key)&&Number.isSafeInteger(e.time)&&e.time>=0&&e.time<=8640000000000000
 const clean=({id,key,time,favorite})=>({id,key,time,favorite:favorite===true})
 save.disabled=!paid.length
 save.onclick=()=>{
  try{
   if(!paid.every(valid)||paid.length>5000)throw Error()
   const a=document.createElement('a')
   const text=JSON.stringify({format,links:paid.map(clean)})
   const url=URL.createObjectURL(new Blob([text],{type:'application/json'}))
   setTimeout(()=>URL.revokeObjectURL(url),30000)
   a.download='PlayYourStory-private-archive.json';a.href=url
   document.body.append(a)
   try{a.click()}finally{a.remove()}
   msg.textContent='Check Downloads for PlayYourStory-private-archive.json. Keep it to yourself.'
  }catch{msg.textContent='Couldn’t save this archive. Back up each gift separately.'}
 }
 pick.onclick=()=>file.click()
 file.onchange=async()=>{
  const item=file.files[0]
  file.value=''
  if(!item||pick.disabled)return
  pick.disabled=true
  try{
   if(!item.size||item.size>1000000)throw Error()
   const data=JSON.parse(await item.text()),links=data.links
   if(data.format!==format||!Array.isArray(links)||!links.length||links.length>5000)throw Error()
   if(!box.isConnected||!confirm('Check '+links.length+' gift links and save new ones here? Anyone using this browser profile can open them. Only gift IDs are sent to PlayYourStory.'))return
   let added=0,skipped=0,failed=0
   for(const e of links){
    if(!box.isConnected)return
    if(!valid(e)){failed++;continue}
    try{
     if(api.has(e.id,e.key)){skipped++;continue}
     msg.textContent='Checking gift '+(added+skipped+failed+1)+' of '+links.length+'…'
     if(await api.restore(clean(e))===false)failed++
     else added++
    }catch{failed++}
   }
   msg.textContent=added+' saved · '+skipped+' already here · '+failed+' unavailable.'+(failed?' Keep your file and try again when gifts are unsealed and you’re online.':'')
   if(added){
    pick.textContent='View restored gifts'
    pick.onclick=()=>api.refresh()
    save.disabled=true
   }
  }catch{msg.textContent='Choose the private .json backup saved by My gifts.'}
  finally{pick.disabled=false}
 }
}
function storyArt(portrait,format){
 const page=document.createElement('canvas'),H=page.height=format==='post'?1350:1920,Y=H/2
 page.width=1080
 const k=page.getContext('2d'),ink='#301c4c',paper='#fff4ce',gold='#ffcf7d',pink='#ff92a8'
 const rect=(x,y,w,h,color)=>{k.fillStyle=color;k.fillRect(x,y,w,h)}
 const tile=(x,y,w,h,c)=>{rect(x+20,y,w-40,h,c);rect(x+10,y+10,w-20,h-20,c);rect(x,y+20,w,h-40,c)}
 const sky=k.createLinearGradient(0,0,0,H)
 sky.addColorStop(0,'#181342');sky.addColorStop(.27,'#483074');sky.addColorStop(.53,'#ca628c');sky.addColorStop(.85,'#422863');sky.addColorStop(1,'#231540')
 rect(0,0,1080,H,sky)
 function sprite(x,y,size,rows,color){
  rows.forEach((n,i)=>{for(let j=0;n;n>>=1,j++)if(n&1)rect(x-j*size,y+i*size,size,size,color)})
 }
 let seed=30
 const random=m=>Math.floor(m*(seed=seed*16807%2147483647)/2147483647)
 for(let i=1;i<310;i++){
  const x=random(1070),y=random(H),s=random(5)+2
  if((Math.abs(y-Y)<580&&x>75&&x<1000)||(y-Y>-330&&y-Y<500))continue
  rect(x,y,s,s,i%4?'#ffd8d675':paper)
  if(i%6===0)sprite(x+s*2,y-s*2,s,[4,4,31,4,4],i%4?pink:gold)
 }
 k.translate(0,Y)
 for(const [x,y,s] of [[91,-475,8],[979,-438,7],[196,518,6],[889,540,9],[537,-595,5]]){
  sprite(x+s*3,y-s*3,s,[8,8,28,127,28,8,8],gold);rect(x,y,s,s,paper)
 }
 // Hand-lettered on a seven-row grid.
 const glyphs=[[17,17,17,17,17,17,14],[0,0,15,16,14,1,30],[0,0,0,0,0,1,2],[],[1,0,1,1,1,1,1],[0,0,22,25,17,17,17],[],[0,0,30,17,17,30,16,16],[1,0,1,1,1,1,1],[0,0,17,10,4,10,17],[0,0,14,17,31,16,15],[2,2,2,2,2,2,1],[0,0,15,16,14,1,30]]
 for(const n of [2,1,0]){
  let x=141
  glyphs.forEach((g,i)=>{
   const width=[5,5,2,2,1,5,2,5,1,5,5,2,5][i]
   sprite(x+(width-1)*14,-544+n*7,14,g,[paper,'#ef8d92',ink][n])
   x+=14*(width+1)
  })
 }
 const caption=(t,y,font,c)=>{k.textAlign='center';k.font=font;k.fillStyle=c;k.fillText(t,540,y,910)}
 caption('Three memories. One little game.',-344,'italic 50px Georgia, serif',paper)
 tile(34,-282,1012,754,ink)
 tile(34,-293,1012,747,paper)
 rect(54,-273,972,588,ink)
 k.drawImage(portrait,60,-267,960,576)
 for(let i=0;i<32;i++)rect(225+20*i,380,11,5,'#c49386')
 for(const x of [220,540,860]){
  rect(x-63,350,126,65,paper)
  sprite(x+28,350,8,[198,495,511,511,254,124,56,16],ink)
  sprite(x+20,358,8,[54,127,127,62,28,8],'#e34262')
  rect(x-20,358,8,8,'#ffb3a7')
 }
 caption('playyourstory.org',558,'bold 43px monospace',paper)
 return page
}
 const style=el('style')
 style.textContent=`
 body #lantern #lf-sharing.pys-shelf{padding:0;border:none;background:none;grid-template-columns:minmax(0,1fr)}
 .pys-shelf .pys-search{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}
 #lantern .pys-shelf .pys-search select{width:auto}
 #lantern .pys-shelf .pys-tabs{gap:7px}
 #lantern .pys-shelf .pys-tabs button{padding:8px 13px;font-size:14px}
 #lantern .pys-shelf .pys-tabs button[aria-pressed=true]{background:#41253b;color:#fff1cd;border-color:#41253b}
 .pys-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(275px,100%),1fr));gap:16px}
 .pys-grid:empty{display:none}
 .pys-tile,.pys-example,.pys-transfer{border:1px solid #e9cead;border-radius:19px;background:#fffaf0;box-shadow:0 3px #f6dfcb;min-width:0}
 .pys-tile{overflow:hidden}
 #lantern .pys-tile>canvas{background:#352449;max-height:240px;object-fit:cover;object-position:center 68%}
 #lantern .pys-tile>.stack{padding:10px 16px 17px}
 #lantern .pys-tile h3{flex:1;min-width:0;font-size:24px}
 #lantern .pys-tile .row button{font-size:14px;padding:9px 12px}
 #lantern .pys-tile button.pys-heart{font-size:24px;padding:0;width:44px;color:#ad2247;background:#fff0e6;border-color:#f1d5bf}
 #lantern .pys-tile button.pys-heart[aria-pressed=true]{background:#b92548;color:white}
 #lantern .pys-tile .muted{font-size:14px}
 #lantern .pys-tile .row:last-child{margin-top:5px}
 #lantern .pys-example{display:grid;grid-template-columns:minmax(120px,36%) 1fr;align-items:center;gap:16px;padding:16px;background:#f5ebf3}
 #lantern .pys-example canvas{border-radius:12px}
 #lantern .pys-example button,#lantern .pys-public button{justify-self:start}
 #lantern .pys-social,#lantern .flight .keep button.pys-social{background:#fff3df;color:#742a45;border:1.5px solid #deae92;font-weight:bold}
 #lantern .pys-save{font-size:14px;line-height:1.45;flex-wrap:wrap}
 #lantern .pys-save a{color:inherit;text-decoration:underline;font-weight:700}
 #lantern .pys-save button{min-height:44px}
 .pys-transfer{padding:15px 18px;background:#f1f7ec;border-color:#cbe0c7;box-shadow:none}
 .pys-transfer input[hidden]{display:none!important}
 @media(max-width:570px){
   #lantern .pys-example,.pys-shelf .pys-search{grid-template-columns:minmax(0,1fr)}
   #lantern .pys-shelf .pys-search select{width:100%}
 }
 dialog.pys-poster{position:fixed;inset:0;z-index:10001;margin:auto;width:min(450px,94vw);padding:20px;max-width:94vw;max-height:94vh;max-height:94dvh;overflow:auto;overscroll-behavior:contain;box-sizing:border-box;border:1px solid #ead1b8;background:#fffaf0;color:#442237;border-radius:22px;box-shadow:0 18px 60px #170e3155;text-align:center;font:16px/1.4 DM,system-ui,sans-serif}
 .pys-poster::backdrop{background:#1e132fbb}
 .pys-poster h2{margin:0;color:#442237;font:700 29px/1.1 Story,Georgia,serif;letter-spacing:-.03em}
 .pys-poster p{font:15px/1.35 DM,system-ui,sans-serif;color:#654355;margin:8px 0 12px}
 .pys-poster p:last-child{margin-bottom:0;font-size:14px}
 .pys-poster button{min-height:44px;border:1px solid #e3c9b7;border-radius:24px;background:white;color:#442237;font:700 15px/1.25 DM,system-ui,sans-serif;cursor:pointer;padding:8px 15px}
 .pys-poster button.primary,.pys-poster button[aria-pressed=true]{background:#24594f;color:white;border-color:#24594f}
 .pys-poster button:focus-visible{outline:3px solid #b92946;outline-offset:2px}
 .pp-formats,.pp-actions,.pp-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px}
 .pp-top{justify-content:space-between}
 .pp-top button{width:44px;padding:0;font-size:24px}
 .pp-image canvas{width:auto;max-width:100%;height:auto;max-height:44vh;max-height:44dvh;display:block;border-radius:9px;margin:14px auto;box-shadow:0 4px 12px #240e291e}
 @media(max-width:400px){dialog.pys-poster{padding:14px}.pys-poster button{padding:8px 11px;font-size:14px}}
 `
 document.head.append(style)
 return {list,ready,recipient}
})()
