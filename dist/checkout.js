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
  async function mode(){
    try {
      const data=await request('config')
      if(data.mode==='test'){
        const flag=new URLSearchParams(location.search).get('sandbox')
        if(flag==='1')sessionStorage.setItem('pys.sandbox','yes')
        if(flag==='0')sessionStorage.removeItem('pys.sandbox')
        if(sessionStorage.getItem('pys.sandbox')!=='yes')return 'off'
      }
      if(data.amount===1199 && data.currency==='usd' && ['live','test'].includes(data.mode))return data.mode
    } catch {}
    return 'off'
  }
  async function pricing(container){
    const note=container.querySelector('[data-price]'), faq=container.querySelector('[data-availability]')
    const state=await mode()
    if(note)note.textContent=state==='off'?'Preview for free · $11.99 USD per gift when sales open':'Free previews · $11.99 USD per gift'+(state==='test'?' · Test mode':'')
    if(faq)faq.textContent=notice[state]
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
    for(const entry of orders()){
      if(entry.mode!==state && !(state==='off' && entry.mode==='live'))continue
      try{if(await GiftVault.open(entry.id,entry.box,entry.key)===token)return entry}catch{}
    }
  }
  function action(parent,label,click,style=''){
    const el=document.createElement('button')
    el.type='button';el.className=style;el.textContent=label;el.onclick=click
    parent.append(el)
    return el
  }
  function card(panel,preview){
    panel.innerHTML='<h3></h3><p class="gift-info"></p><div class="row gift-actions"></div><p class="muted gift-hint"></p><p class="gift-status" role="status"></p>'
    const row=panel.querySelector('.gift-actions')
    if(preview)action(row,'Preview full gift',preview,'green')
    return {title:panel.querySelector('h3'),info:panel.querySelector('.gift-info'),status:panel.querySelector('.gift-status'),hint:panel.querySelector('.gift-hint'),row}
  }
  function release(panel,entry,gift,preview){
    try{save({...entry,paid:true})}catch{}
    const url='https://playyourstory.org/flight#open='+entry.id+'.'+entry.key
    panel.innerHTML='<h3></h3><label>Gift link<input readonly id="url"></label><div class="row gift-actions"><button id="copy" class="hot">Copy gift link</button><a class="open-link" target="_blank" rel="noopener noreferrer">Open gift</a></div><p class="gift-status" role="status"></p><p class="muted">Save the whole link and download a backup before clearing browser data. Anyone with either copy can read the letter. Changes to your draft won’t affect this gift.</p>'
    panel.querySelector('h3').textContent=(entry.mode==='test'?'Test gift for ':'Your gift for ')+gift.to+' is ready'
    const field=panel.querySelector('input'),row=panel.querySelector('.gift-actions'),msg=panel.querySelector('.gift-status')
    field.value=url;field.onclick=()=>field.select()
    panel.querySelector('a').href=url
    panel.querySelector('#copy').onclick=async()=>{
      try{await navigator.clipboard.writeText(url);msg.textContent='Link copied. Send it privately to '+gift.to+'.'}
      catch{field.focus();field.select();msg.textContent='Copy the selected link using your browser.'}
    }
    action(row,'Download offline game',()=>studio.exportFile(gift),'green')
    action(row,'Preview full gift',preview,'bare')
  }
  function checkoutButton(panel,view,token,state,entry,replace=false){
    if(state==='off' || (entry && state!==entry.mode))return
    const label=state==='test'?'Test checkout · $11.99':entry&&!replace?'Resume checkout · $11.99':'Unlock gift · $11.99'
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
    view.info.textContent='Preview for free. Pay $11.99 USD once, plus any applicable tax, to unlock this version’s gift link and offline game. Your recipient plays for free.'
    view.hint.textContent=state==='off'?notice.off:'Stripe calculates any tax at checkout. Keep this browser’s site data until you’ve saved your link. Your letter stays encrypted on our server.'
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
    view.info.textContent='Free previews · $11.99 USD per gift'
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
      panel.innerHTML='<p>Check a payment or reopen a gift made in this browser.</p><div class="stack gift-list"></div><p class="muted">Save your links and offline copies before clearing site data. We can’t replace a lost gift key.</p><a class="open-link" href="#create">Back to your draft</a>'
      if(route!=='gifts')panel.querySelector('p').textContent='Choose the gift you just checked out to verify its payment. If you’ve paid, don’t pay again.'
      const list=panel.querySelector('.gift-list')
      if(!saved.length)list.textContent='No checkouts saved in this browser yet.'
      for(const order of saved){
        const name=await unpack(order).then(g=>'Gift for '+g.to,()=>'Saved order')
        const when=new Date(order.time).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'})
        const label=(order.mode==='test'?'Test · ':'')+name+' · '+when+(order.paid?' · Open gift':' · Check payment')
        action(list,label,()=>host.go('gifts/'+order.id))
      }
      return
    }
    const entry=saved.find(item=>item.id===id)
    if(!entry){
      panel.innerHTML='<h3>Gift key missing</h3><p>Open My gifts in the original browser and device you used at checkout. If you’ve paid, don’t pay again.</p><a class="open-link" href="#gifts">My gifts</a>'
      return
    }
    try{
      const [gift,state]=await Promise.all([unpack(entry),mode()])
      if(!panel.isConnected)return
      const preview=()=>{studio.wake();studio.play(gift,render)}
      const view=card(panel,preview)
      await verify(panel,view,entry,state,preview,route)
    }catch{
      panel.innerHTML='<p>This browser couldn’t open your gift. Try the original browser or an offline copy.</p>'
    }
    const back=document.createElement('a')
    back.textContent='All my gifts';back.href='#gifts';back.className='open-link';panel.append(back)
  }
  return {review,history,pricing}
})()
