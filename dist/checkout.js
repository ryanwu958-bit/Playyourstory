// A saved order is a recovery aid. Only a matching, paid server response releases a gift.
const GiftCheckout = (() => {
  const prefix='lantern.order.1.'
  const returnKey='lantern.checkout.1'
  const idPattern=/^[a-f0-9]{32}$/
  const notice={
    off:'Checkout is unavailable. You can still create and preview a gift.',
    live:'',
    test:'Test checkout only. No real payments.'
  }
  async function request(path,body) {
    const options={cache:'no-store',referrerPolicy:'strict-origin',redirect:'error'}
    if(body) Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
    const controller=new AbortController()
    const timeout=setTimeout(()=>controller.abort(),15000)
    try {
      const response=await fetch('/api/'+path,{...options,signal:controller.signal})
      if(!response.ok)throw Object.assign(Error('Request failed'),{status:response.status})
      return await response.json()
    } finally {clearTimeout(timeout)}
  }
  let price='$13.99'
  async function mode(){
    try {
      const data=await request('config')
      if(data.mode==='test'){
        const flag=new URLSearchParams(location.search).get('sandbox')
        if(flag==='1')sessionStorage.setItem('pys.sandbox','yes')
        if(flag==='0')sessionStorage.removeItem('pys.sandbox')
        if(sessionStorage.getItem('pys.sandbox')!=='yes')return 'off'
      }
      if([1199,1399].includes(data.amount) && data.currency==='usd' && ['live','test'].includes(data.mode)){
        price='$'+(data.amount/100).toFixed(2)
        return data.mode
      }
    } catch {}
    return 'off'
  }
  async function pricing(container){
    const note=container.querySelector('[data-price]'), faq=container.querySelector('[data-availability]')
    const state=await mode()
    if(note)note.textContent=state==='off'?'Preview for free · '+price+' USD per gift when sales open':'Free previews · '+price+' USD per gift'+(state==='test'?' · Test mode':'')
    if(faq)faq.textContent=notice[state]
    const amount=container.querySelector('[data-gift-amount]')
    if(amount)amount.textContent=price
  }
  function orders(){
    const entries=[]
    try{
      for(let i=0;i<localStorage.length;i++){
        const name=localStorage.key(i)
        if(!name?.startsWith(prefix))continue
        try{
          const record=JSON.parse(localStorage.getItem(name))
          if(idPattern.test(record.id) && name===prefix+record.id && Number.isFinite(record.time)
            && ['test','live'].includes(record.mode) && typeof record.box==='string'
            && /^[\w-]{43}$/.test(record.key))entries.push(record)
        }catch{}
      }
    }catch{}
    return entries.sort((a,b)=>b.time-a.time)
  }
  function save(entry){
    const value=JSON.stringify(entry), name=prefix+entry.id
    localStorage.setItem(name,value)
    if(localStorage.getItem(name)!==value)throw Error('Storage unavailable')
  }
  const unpack=async entry=>FlightLinks.decode(await GiftVault.open(entry.id,entry.box,entry.key))
  async function find(token,state){
    // Browsers can deflate the same story differently or leave it uncompressed.
    // Compare the unchanged photo slots byte for byte before decoding just the story.
    function split(value){
      if(value[0]!=='j')return [value,'']
      const dot=value.indexOf('.')
      return [value.slice(1,dot),value.slice(dot)]
    }
    const [story,photos]=split(token)
    let expected
    for(const entry of orders()){
      if(entry.mode!==state && !(state==='off' && entry.mode==='live'))continue
      try{
        const saved=await GiftVault.open(entry.id,entry.box,entry.key)
        if(saved===token)return entry
        const [other,images]=split(saved)
        if((story[0]!=='z' && other[0]!=='z') || photos!==images)continue
        expected??=JSON.stringify(await FlightLinks.decode(story))
        if(JSON.stringify(await FlightLinks.decode(other))===expected)return entry
      }catch{}
    }
  }
  function action(parent,label,click,style=''){
    const el=document.createElement('button')
    el.type='button';el.className=style;el.textContent=label;el.onclick=click
    parent.append(el)
    return el
  }
  // A backup is exactly one private link. Never send the saved key or file to the server.
  const linkFor=({id,key})=>'https://playyourstory.org/flight#open='+id+'.'+key
  function parseLink(text){
    if(typeof text!=='string'||text.length>512)return null
    const match=text.trim().match(/^https:\/\/(?:www\.)?playyourstory\.org\/flight(?:\.html)?#open=([a-f0-9]{32})\.([A-Za-z0-9_-]{43})$/)
    return match?{id:match[1],key:match[2]}:null
  }
  function backup(url,field,msg){
    try{
      const a=document.createElement('a')
      const blob=URL.createObjectURL(new Blob([url+'\n'],{type:'text/plain;charset=utf-8'}))
      try {
        a.href=blob
        a.download='PlayYourStory-private-link.txt'
        document.body.append(a)
        a.click()
      } finally {
        a.remove()
        setTimeout(()=>URL.revokeObjectURL(blob),30000)
      }
      msg.textContent='Look for PlayYourStory-private-link.txt in Downloads. Keep it private. Use My gifts to restore it on another device.'
    }catch{
      field.focus()
      field.select()
      msg.textContent='The file couldn’t download. Copy the selected link and save it somewhere private.'
    }
  }
  function restore(panel){
    panel.innerHTML=`<h3>Restore a gift link</h3>
      <p>On your own device, paste your full link or choose the .txt file you saved. Anyone using this browser profile can open a saved gift.</p>
      <label>Gift link<input id="gift-link" type="text" maxlength="512" dir="ltr" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="https://playyourstory.org/flight#open=…"></label>
      <input id="gift-file" type="file" hidden accept=".txt,text/plain" aria-label="Link backup file">
      <div class="row gift-actions"><button type="button" id="gift-pick">Choose .txt file</button><button type="button" id="gift-restore" class="green">Save in My gifts</button></div>
      <p class="gift-status" role="status"></p>
      <a id="gift-direct" target="_blank" rel="noopener noreferrer" class="open-link" hidden>Open without saving</a>
      <p class="muted">Only the order number goes to PlayYourStory to check the gift. The key stays in your browser. If you have an offline HTML game, open that file directly.</p>
      <div class="row spread"><a class="open-link" href="#gifts">All my gifts</a><a class="open-link" href="#help">Get help</a></div>`
    const field=panel.querySelector('#gift-link'),file=panel.querySelector('#gift-file')
    const pick=panel.querySelector('#gift-pick'),restoreButton=panel.querySelector('#gift-restore')
    const msg=panel.querySelector('.gift-status'),direct=panel.querySelector('#gift-direct')
    const incomplete='Use the entire gift link, including #open= and everything after it.'
    function busy(active){
      field.readOnly=active
      pick.disabled=restoreButton.disabled=active
    }
    function reset(){
      msg.textContent=''
      direct.hidden=true
      direct.removeAttribute('href')
    }
    field.oninput=reset
    field.onkeydown=e=>{
      if(e.key==='Enter'&&!e.isComposing){e.preventDefault();restoreButton.click()}
    }
    pick.onclick=()=>file.click()
    file.onchange=async()=>{
      const item=file.files[0]
      file.value=''
      if(!item||pick.disabled)return
      reset()
      field.value=''
      if(!/\.txt$/i.test(item.name)||!item.size||item.size>512){
        msg.textContent='Choose your small .txt link backup. The offline HTML game plays separately in your browser.'
        return
      }
      busy(true)
      try{
        const parts=parseLink(await item.text())
        if(!parts){msg.textContent=incomplete;return}
        field.value=linkFor(parts)
        msg.textContent='Link loaded. Choose Save in My gifts to check it and keep it on this device.'
      }catch{msg.textContent='That file couldn’t open. Paste your link instead.'}
      finally{busy(false)}
    }
    restoreButton.onclick=async()=>{
      if(restoreButton.disabled)return
      reset()
      const parts=parseLink(field.value)
      if(!parts){
        msg.textContent=field.value.includes('#gift=')?'Older links with #gift= open directly in your browser. Keep the original link.':incomplete
        field.focus()
        return
      }
      const {id,key}=parts
      busy(true)
      msg.textContent='Checking your gift…'
      try{
        let data
        try{data=await request('gift',{id})}
        catch(error){
          if(error.status!==404)throw error
        }
        if(!panel.isConnected)return
        if(data?.paid!==true||typeof data.box!=='string'){
          msg.textContent='This gift isn’t available. If you paid, check My gifts in the original browser before trying another payment.'
          return
        }
        const {box}=data
        try{await unpack({id,key,box})}
        catch{
          msg.textContent='The gift couldn’t open with this key. Check the full link or try the offline game in an up-to-date browser.'
          return
        }
        if(!panel.isConnected)return
        function openOnly(message){
          msg.textContent=message
          direct.href=linkFor(parts)
          direct.hidden=false
        }
        const state=await mode()
        if(!panel.isConnected)return
        try{
          // Keep the original checkout date and mode, and never replace a different local record.
          if(localStorage.getItem(prefix+id)!==null){
            const earlier=orders().find(item=>item.id===id)
            if(!earlier||earlier.box!==box||earlier.key!==key){
              return openOnly('Another entry is saved here. We left it unchanged. You can open this link directly.')
            }
          }else{
            if(state==='off'){
              return openOnly('The link works, but saving is unavailable right now. Keep your backup and open the gift directly.')
            }
            save({id,key,box,mode:state,time:Date.now(),paid:true,restored:true})
          }
        }catch{
          return openOnly('The link works, but this browser couldn’t save it. Keep the backup and open it directly.')
        }
        field.value=''
        host.go('gifts/'+id)
      }catch{
        msg.textContent='We couldn’t check this gift. Keep your backup, check your connection and try again.'
      }finally{busy(false)}
    }
  }
  function card(panel,preview){
    panel.innerHTML='<h3></h3><p class="gift-info"></p><div class="row gift-actions"></div><p class="muted gift-hint"></p><p class="gift-status" role="status"></p><a class="open-link" href="#help">Payment and gift help</a>'
    const row=panel.querySelector('.gift-actions')
    if(preview)action(row,'Preview full gift',preview,'green')
    return {title:panel.querySelector('h3'),info:panel.querySelector('.gift-info'),status:panel.querySelector('.gift-status'),hint:panel.querySelector('.gift-hint'),row}
  }
  function release(panel,entry,gift,preview){
    try{save({...entry,paid:true})}catch{}
    const url=linkFor(entry)
    panel.innerHTML='<h3></h3><label>Gift link<input readonly id="url" spellcheck="false" autocomplete="off"></label><div class="row gift-actions"><button id="copy" class="hot">Copy gift link</button><a class="open-link" target="_blank" rel="noopener noreferrer">Open gift</a></div><p class="gift-status" role="status"></p><div class="gift-keep"><p class="muted">Keep a private copy before switching devices. The .txt file lets you restore this link in My gifts. The offline game plays on its own. Anyone with either file can read the letter.</p><div class="row gift-actions gift-backups"></div></div><a class="open-link" href="#help">Payment and gift help</a>'
    panel.querySelector('h3').textContent=(entry.mode==='test'?'Test gift for ':'Your gift for ')+gift.to+' is ready'
    const field=panel.querySelector('input'),row=panel.querySelector('.gift-actions'),msg=panel.querySelector('.gift-status')
    field.value=url;field.onclick=()=>field.select()
    panel.querySelector('a').href=url
    panel.querySelector('#copy').onclick=async()=>{
      try{await navigator.clipboard.writeText(url);msg.textContent='Link copied. Send it privately to '+gift.to+'.'}
      catch{field.focus();field.select();msg.textContent='Copy the selected link using your browser.'}
    }
    action(row,'Preview full gift',preview,'bare')
    const backups=panel.querySelector('.gift-backups')
    action(backups,'Save link (.txt)',()=>backup(url,field,msg))
    action(backups,'Download offline game',()=>studio.exportFile(gift),'green')
  }
  function checkoutButton(panel,view,token,state,entry,replace=false){
    if(state==='off' || (entry && state!==entry.mode))return
    const label=(state==='test'?'Test checkout':entry&&!replace?'Resume checkout':'Unlock gift')+' · '+price
    const button=action(view.row,label,async()=>{
      button.disabled=true
      view.status.textContent='Preparing your gift…'
      try {
        const prepare=async()=>{
          // Recheck other tabs and keep the same ID for retries after a lost response.
          const previous=await find(token,state)
          if(previous && !(replace && previous.id===entry?.id))return previous
          const id=crypto.randomUUID().replaceAll('-','')
          const next={id,mode:state,time:Date.now(),...await GiftVault.seal(id,token)}
          save(next)
          return next
        }
        let order
        try{
          order=await (navigator.locks?navigator.locks.request('lantern-checkout',prepare):prepare())
          save(order)
        }catch{
          view.status.textContent='We couldn’t save your gift key. Use an up-to-date browser with site storage enabled before checking out.'
          return
        }
        if(!panel.isConnected)return
        if(order.paid)return host.go('gifts/'+order.id)
        const result=await request('checkout',{id:order.id,box:order.box})
        if(!panel.isConnected)return
        if(result.paid===true || result.paid===false)return host.go((result.paid===false && !result.expired?'return/':'gifts/')+order.id)
        const to=new URL(result.url)
        if(!['https://checkout.stripe.com','https://buy.stripe.com'].includes(to.origin) || to.username || to.password)throw Error('Checkout unavailable')
        save({...order,started:true})
        // Stripe Payment Links use the same #return for every order. Keep this tab's ID.
        try{sessionStorage.setItem(returnKey,order.id)}catch{}
        view.status.textContent='Opening Stripe…'
        location.assign(to.href)
      }catch{
        view.status.textContent='Couldn’t open Stripe. Check My gifts for payment status before trying again.'
      }finally{button.disabled=false}
    },'hot')
  }
  function offer(panel,view,token,state,entry,expired=false){
    view.title.textContent=state==='off'?'Preview your gift':expired?'This checkout has expired':entry?'Finish your gift':'Ready to send?'
    view.info.textContent='Preview for free. Pay '+price+' USD once, plus any applicable tax, to unlock this version’s gift link and offline game. Your recipient plays for free.'
    view.hint.textContent=state==='off'?notice.off:'Check the names, photos and letter. A revised link requires a new purchase. Your gift is encrypted. Keep this browser’s data until you save the link.'
    if(state==='test')view.status.textContent=notice.test
    if(state==='off')action(view.row,'Check availability',render)
    else checkoutButton(panel,view,token,state,entry,expired)
  }
  async function verify(panel,view,entry,state,preview,route){
    view.title.textContent='Checking your gift…'
    view.info.textContent='Waiting for payment confirmation.'
    const retry=()=>action(view.row,'Check payment',render)
    let response
    try{
      for(let attempt=0;attempt<4;attempt++){
        if(!panel.isConnected)return
        response=await request('status',{id:entry.id})
        if(route!=='return' || response.paid || response.expired || attempt===3)break
        await new Promise(resolve=>setTimeout(resolve,1800*(attempt+1)))
      }
    }catch(error){
      if(error.status===404 && !entry.paid && route!=='return' && entry.mode===state){
        if(!entry.started)response={paid:false}
        else if(Date.now()-entry.time>7*86400000)response={paid:false,expired:true}
      }
    }
    if(!panel.isConnected)return
    if(response?.paid===true && response.box===entry.box){
      const gift=await unpack(entry)
      if(panel.isConnected)release(panel,entry,gift,preview)
      return
    }
    if(response?.paid!==false || entry.paid || state!==entry.mode){
      view.title.textContent='We couldn’t confirm this payment'
      view.info.textContent='Keep this browser’s data and check again before making another payment.'
      return retry()
    }
    if(route==='return' && !response.expired){
      view.title.textContent='Waiting for Stripe'
      view.info.textContent='Your gift will unlock when Stripe confirms payment. You can check again here or return to My gifts. Please don’t pay twice.'
      return retry()
    }
    const token=await GiftVault.open(entry.id,entry.box,entry.key)
    if(!panel.isConnected)return
    offer(panel,view,token,state,entry,response.expired===true)
    if(route==='cancel')view.status.textContent=(state==='test'?'Test mode. ':'')+'Checkout closed. Your gift is still saved in this browser.'
    if(!response.expired)retry()
  }
  async function review(panel,gift,preview){
    const view=card(panel,preview)
    view.title.textContent='Preview your gift'
    view.info.textContent='Free previews · '+price+' USD per gift'
    try{
      const [token,state]=await Promise.all([FlightLinks.encode(gift),mode()])
      const entry=await find(token,state)
      if(!panel.isConnected)return
      if(entry)await verify(panel,view,entry,state,preview,'review')
      else offer(panel,view,token,state)
    }catch{view.status.textContent='This gift couldn’t be prepared. Your draft is still available for preview.'}
  }
  async function history(panel,route,id){
    const saved=orders()
    if(!id && route!=='gifts'){
      try{id=sessionStorage.getItem(returnKey)}catch{}
      if(!id && saved.length===1 && saved[0].started)id=saved[0].id
    }
    if(!id && (route==='gifts' || saved.length)){
      panel.innerHTML='<p>Choose a gift to check payment, copy its link or save a backup.</p><div class="stack gift-list"></div><a class="open-link" href="#restore">Restore a link or .txt backup</a><p class="muted">This list stays in this browser. Save your links and offline games before clearing site data.</p><div class="row spread"><a class="open-link" href="#create">Back to your draft</a><a class="open-link" href="#help">Get help</a></div>'
      if(route!=='gifts')panel.querySelector('p').textContent='Choose the gift you just checked out to verify its payment. If you’ve paid, don’t pay again.'
      const list=panel.querySelector('.gift-list')
      if(!saved.length){
        panel.querySelector('p').textContent='No gifts are saved in this browser yet.'
        list.textContent='If you already paid, check the browser you used at checkout before making another payment.'
      }
      for(const order of saved){
        const name=await unpack(order).then(g=>'Gift for '+g.to,()=>'Saved order')
        const when=new Date(order.time).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'})
        const label=(order.mode==='test'?'Test · ':'')+name+(order.restored?' · Restored ':' · ')+when+(order.paid?' · Open gift':' · Check payment')
        action(list,label,()=>host.go('gifts/'+order.id))
      }
      return
    }
    const entry=saved.find(item=>item.id===id)
    if(!entry){
      panel.innerHTML='<h3>Gift key missing</h3><p>Open My gifts in the original browser and device you used at checkout. If you’ve paid, don’t pay again.</p><a class="open-link" href="#gifts">My gifts</a><a class="open-link" href="#restore">Restore a link or .txt backup</a><a class="open-link" href="#help">Get help</a>'
      return
    }
    try{
      const [gift,state]=await Promise.all([unpack(entry),mode()])
      if(!panel.isConnected)return
      const preview=()=>{studio.wake();studio.play(gift,render)}
      const view=card(panel,preview)
      await verify(panel,view,entry,state,preview,route)
    }catch{
      panel.innerHTML='<p>This browser couldn’t open your gift. Try the original browser or an offline copy.</p><a class="open-link" href="#restore">Restore a saved link</a><a class="open-link" href="#help">Get help</a>'
    }
    const back=document.createElement('a')
    back.textContent='All my gifts';back.href='#gifts';back.className='open-link';panel.append(back)
  }
  return {review,history,pricing,restore}
})()
