// Storefront-only adapter. No processor calls or associated UI in a gift.
export function createDesigner(){
 let availability=null
 let expires=0
 const endpoint='/api/scene'
 const options={credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'}
 const deadline=ms=>typeof AbortSignal.timeout==='function'?AbortSignal.timeout(ms):undefined
 function available(){
  if(Date.now()>expires){
   expires=Date.now()+60000
   availability=fetch(endpoint,{...options,signal:deadline(4000)})
    .then(async r=>r.ok&&(await r.json()).enabled===true).catch(()=>false)
  }
  return availability
 }
 const event=stage=>document.dispatchEvent(new CustomEvent('story-milestone',{detail:stage}))
 function mount({input,anchor,trial=false,current,show,existing}){
  if(!input||!anchor)return
  const panel=document.createElement('section')
  panel.className='scene-studio'
  panel.hidden=true
  panel.innerHTML=`<div class="scene-offer"><button class="scene-start" type="button">${trial?'Custom preview':'Design my scene'}</button></div>
   <div role="status" class="scene-status"></div><div class="scene-draft"></div>`
  anchor.after(panel)
  const button=panel.querySelector('button'),status=panel.querySelector('.scene-status'),editor=panel.querySelector('.scene-draft')
  const original=button.textContent
  const eligibility=()=>panel.isConnected&&!panel.hidden&&current()
  let flight=null,version=0
  function reset(){
   version++;flight?.abort();flight=null
   status.textContent='';editor.inert=false;editor.replaceChildren()
   button.textContent=original;button.disabled=false
  }
  const wrong=()=>status.textContent='Could you add a detail, like what you did or what went wrong?'
  function drawPlan(plan,token,source){
   const isCurrent=()=>token===version&&eligibility()&&input.value===source
   if(!isCurrent())return
   const card=show(plan)
   if(!card){status.textContent='That scene is already on your route. Try another detail or pick a different game.';return}
   if(trial){card.accept();return}
   editor.replaceChildren()
   const add=(tag,where,words,cls='')=>{
    const child=document.createElement(tag)
    if(cls)child.className=cls
    if(words)child.textContent=words
    where.append(child)
    return child
   }
   const copy={...plan}
   const head=add('div',editor,'','scene-title')
   add('strong',head,plan.title).dir='auto'
   add('span',head,plan.place+' · '+plan.name).dir='auto'
   const goal=add('p',editor,card.goal,'scene-goal')
   const details=add('details',editor)
   add('summary',details,'Edit the details')
   const labels={title:'Scene title',place:'Location on the sign',name:'Object label',intro:'Opening',ending:'Ending'}
   const fields={}
   for(const key of ['title','place','name','intro','ending']){
    const line=key==='intro'||key==='ending'
    const label=add('label',line?editor:details,labels[key])
    const el=add(line?'textarea':'input',label)
    fields[key]=el
    el.value=copy[key];el.dir='auto';el.maxLength=card.limits[key].maxLength
    if(line)el.rows=2
    el.oninput=()=>{
     copy[key]=el.value.trim()
     head.firstElementChild.textContent=copy.title
     head.lastElementChild.textContent=copy.place+' · '+copy.name
     if(key==='name')goal.textContent=show(copy)?.goal||''
     status.textContent=''
    }
   }
   const color=add('select',add('label',details,'Object color'))
   for(const value of card.limits.color.enum){
    const opt=add('option',color,value[0].toUpperCase()+value.slice(1))
    opt.value=value;opt.selected=value===plan.color
   }
   color.onchange=()=>{copy.color=color.value}
   const row=add('div',editor,'','scene-actions')
   const use=add('button',row,'Use this scene','green')
   use.type='button'
   use.onclick=()=>{
    if(!isCurrent())return
    const missing=Object.keys(fields).find(k=>!copy[k]||/[<>\n\r]/.test(copy[k]))
    if(missing){
     details.open=true;fields[missing].focus()
     status.textContent='Use one short line in each field, without angle brackets.'
     return
    }
    const approved=show(copy)
    if(!approved){
     status.textContent='Keep the lines short and remove links or special formatting.'
     return
    }
    use.disabled=true
    approved.accept()
    event('scene_accepted')
   }
   const close=add('button',row,'Dismiss','bare')
   close.type='button';close.onclick=()=>{reset();button.focus()}
   button.textContent='Try another version'
   status.textContent='Review the details before saving.'
   head.scrollIntoView?.({block:'nearest'})
  }
  button.onclick=async()=>{
   if(!eligibility())return
   if(flight){flight.abort();flight=null;editor.inert=false
    button.textContent=editor.childElementCount?'Try another version':original
    status.textContent='Stopped. Your original words are unchanged.';return}
   const source=input.value,memory=source.trim()
   if(!/[\p{L}\p{N}]/u.test(memory)||memory.length<3){wrong();input.focus();return}
   editor.inert=true
   event('scene_request')
   const token=version,controller=flight=new AbortController()
   const timer=setTimeout(()=>controller.abort(),20000)
   const watcher=new MutationObserver(()=>{if(!panel.isConnected)controller.abort()})
   watcher.observe(document.body,{childList:true,subtree:true})
   const live=()=>flight===controller&&token===version&&eligibility()&&source===input.value
   button.textContent='Cancel'
   status.textContent='Building your scene and game…'
   try{
    const response=await fetch(endpoint,{...options,method:'POST',headers:{'Content-Type':'application/json'},
     body:JSON.stringify({consent:true,memory}),signal:controller.signal})
    if(!live())return
    if(response.status===422){wrong();event('scene_detail');return}
    if(!response.ok)throw Error()
    const {plan}=await response.json()
    if(!live())return
    if(!plan||!show(plan)){
     status.textContent='This scene needs a different detail. Try a new version or choose another game.'
     event('scene_detail')
     return
    }
    event('scene_ready')
    status.textContent=''
    drawPlan(plan,token,source)
   }catch{
    if(live()){
     event('scene_fallback')
     status.textContent=trial?'The custom preview is busy. Play works on this device.':'The story service is busy. You can still lock a game on this device.'
    }
   }finally{
    clearTimeout(timer);watcher.disconnect()
    if(flight===controller&&token===version){
     flight=null;editor.inert=false
     if(button.textContent==='Cancel')button.textContent=editor.childElementCount?'Try another version':original
    }
   }
  }
  input.addEventListener('input',reset)
  available().then(on=>{
   if(panel.isConnected&&(on||existing&&version===0)){
    if(!on)button.parentElement.hidden=true
    panel.hidden=false
    if(existing&&version===0&&current())drawPlan(existing,0,input.value)
   }
  })
  return reset
 }
 return {mount}
}

export const designCSS=`
.scene-studio[hidden],.scene-studio .scene-offer[hidden]{display:none!important}
.scene-studio{box-sizing:border-box;min-width:0;border-radius:14px;border:1px solid #d3bc9c;background:linear-gradient(125deg,#fff3d6,#fff9ee);padding:12px;color:#502839;overflow-wrap:anywhere}
.scene-studio .scene-offer,.scene-studio .scene-actions,.scene-studio .scene-title{display:flex;gap:9px 14px;align-items:center;flex-wrap:wrap}
body #lantern .scene-studio .scene-start,body #try-one .scene-start{font:700 15px/1.2 DM,system-ui,sans-serif;display:block;cursor:pointer;flex:none;background:#176657;color:#fff8de;border:0;padding:12px 16px;min-height:44px;box-shadow:0 3px #103e37;border-radius:12px}
body #lantern .scene-studio .scene-start:hover,body #try-one .scene-start:hover{background:#104d41}
.scene-studio .scene-status:not(:empty){font-size:14px;line-height:1.45;color:#7b2937;margin:12px 0 0}
.scene-studio .scene-draft:not(:empty){display:grid;gap:11px;margin-top:12px;border-top:1px dashed #c59c7b;padding-top:12px}
.scene-studio .scene-title strong{font:700 22px/1.2 Story,Georgia,serif}
.scene-studio .scene-title span{font-size:14px;color:#6b4652}
body #lantern .scene-studio p.scene-goal{margin:0;font-size:15px;color:#19564c}
body #lantern .scene-studio details{max-width:100%;padding:0;background:transparent;border:0}
body #lantern .scene-studio summary{cursor:pointer;color:#802f44;font-size:15px;padding:5px 0}
body #lantern .scene-studio label{display:grid;gap:5px;color:#5a3443;margin:0;font-size:14px}
body #lantern .scene-studio details label{margin:9px 0}
body #lantern .scene-studio :is(input,select,textarea){box-sizing:border-box;width:100%;max-width:100%;min-width:0;resize:vertical;color:#402338;background:#fffdf7;border:1px solid #b99583;border-radius:10px;padding:9px 10px;font:16px/1.35 DM,system-ui,sans-serif}
body #lantern .scene-studio textarea{min-height:68px}
#try-one .scene-studio{grid-column:3;padding:4px 0;border:0;border-radius:0;background:none}
#try-one .scene-offer{justify-content:flex-start}
#lantern .scene-studio:not(:has(.scene-draft>*)){border:0;background:none;padding:0 0 4px}
#lantern .scene-studio:not(:has(.scene-draft>*)) .scene-start{width:100%}
@media(max-width:850px){#try-one .scene-studio{grid-column:2}}
@media(max-width:680px){#try-one .scene-studio{grid-column:1/-1}}
`
