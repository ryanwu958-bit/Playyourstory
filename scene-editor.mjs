// Storefront-only adapter. No processor calls or associated UI in a gift.
export function createDesigner(){
 const endpoint='/api/scene'
 const options={credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'}
 const event=stage=>document.dispatchEvent(new CustomEvent('story-milestone',{detail:stage}))
 function mount({input,anchor,trial=false,current,show,existing,peek=()=>{},progress=()=>{},submitButton}){
  if(!input||!anchor)return
  const panel=document.createElement('section')
  panel.className='scene-studio'
  panel.hidden=false
  panel.innerHTML=`<div class="scene-offer"><button class="scene-start" type="button">Design my game</button></div>
   <div role="status" class="scene-status"></div><div class="scene-draft"></div>`
  anchor.after(panel)
  if(submitButton)panel.querySelector('.scene-offer').remove()
  const button=submitButton||panel.querySelector('button'),status=panel.querySelector('.scene-status'),editor=panel.querySelector('.scene-draft')
  const original=button.textContent
  const eligibility=()=>panel.isConnected&&!panel.hidden&&current()
  let flight=null,version=0
  function reset(){
   version++;flight?.abort();flight=null;progress(false);peek(null);panel.removeAttribute('aria-busy')
   status.textContent='';editor.inert=false;editor.replaceChildren()
   button.textContent=original;button.disabled=false
  }
  const wrong=()=>status.textContent='Could you add a detail, like what you did or what went wrong?'
  function drawPlan(plan,token,source){
   const isCurrent=()=>token===version&&eligibility()&&input.value===source
   if(!isCurrent())return
   const card=show(plan)
   if(!card){status.textContent='That game is already on your route. Try a different detail.';return}
   if(trial){card.accept();return}
   peek(plan)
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
   const detailsUsed=[...(plan.illustration?.details||[]).map(x=>x.source),plan.illustration?.icon?.source].filter(Boolean)
   if(detailsUsed.length){
    const cues=add('div',editor,'','scene-cues')
    for(const word of [...new Set(detailsUsed)])add('span',cues,word).dir='auto'
   }
   if(plan.sequence){
    const path=add('ol',editor,'','scene-journey')
    for(const step of plan.sequence.steps)add('li',path,step.action).dir='auto'
   }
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
     if(show(copy))peek(copy)
     status.textContent=''
    }
   }
   const color=add('select',add('label',details,'Object color'))
   for(const value of card.limits.color.enum){
    const opt=add('option',color,value[0].toUpperCase()+value.slice(1))
    opt.value=value;opt.selected=value===plan.color
   }
   color.onchange=()=>{copy.color=color.value;peek(copy)}
   const row=add('div',editor,'','scene-actions')
   const use=add('button',row,'Use this game','green')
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
   button.textContent='Design another version'
   status.textContent='Your game is ready. Check the details before saving.'
   head.scrollIntoView?.({block:'nearest'})
  }
  async function requestDesign(){
   if(!eligibility()){
    status.textContent='Add or discard your open notes first.'
    return
   }
   if(flight){flight.abort();flight=null;editor.inert=false;progress(false);panel.removeAttribute('aria-busy')
    button.textContent=editor.childElementCount?'Design another version':original
    status.textContent='Stopped. Your original words are unchanged.';return}
   const source=input.value,memory=source.trim()
   if(!/[\p{L}\p{N}]/u.test(memory)||memory.length<3){wrong();input.focus();return}
   editor.inert=true
   event('scene_request')
   const token=version,controller=flight=new AbortController()
   const art=setTimeout(()=>{
    if(flight===controller)status.textContent='Drawing the keepsakes and finishing the game…'
   },10000)
   const timer=setTimeout(()=>controller.abort(),42500)
   const review=setTimeout(()=>{
    if(flight===controller)status.textContent='Checking the controls and difficulty…'
   },3800)
   panel.setAttribute('aria-busy','true')
   progress(true)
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
    if(response.status===429){
     status.textContent='The workshop has reached its limit. Your words are still here. Please try again later.'
     event('scene_fallback');return
    }
    if(!response.ok)throw Error()
    const {plan}=await response.json()
    if(!live())return
    if(!plan||!show(plan)){
     status.textContent='That design overlaps another memory. Add a different detail and try again.'
     event('scene_detail')
     return
    }
    event('scene_ready')
    status.textContent=''
    drawPlan(plan,token,source)
   }catch{
    if(live()){
     event('scene_fallback')
     status.textContent='We couldn’t finish your game. Your words are still here. Tap the design button to try again.'
    }
   }finally{
    clearTimeout(timer);clearTimeout(review);clearTimeout(art);watcher.disconnect()
    if(flight===controller&&token===version){
     flight=null;editor.inert=false;progress(false);panel.removeAttribute('aria-busy')
     if(button.textContent==='Cancel')button.textContent=editor.childElementCount?'Design another version':original
    }
   }
  }
  if(!submitButton)button.onclick=requestDesign
  reset.request=requestDesign
  input.addEventListener('input',reset)
  if(existing&&current())queueMicrotask(()=>{if(version===0&&current())drawPlan(existing,0,input.value)})
  return reset
 }
 return {mount}
}

export const designCSS=`
.scene-studio[hidden],.scene-studio .scene-offer[hidden]{display:none!important}
.scene-studio{box-sizing:border-box;min-width:0;border-radius:14px;border:1px solid #d3bc9c;background:linear-gradient(125deg,#fff3d6,#fff9ee);padding:12px;color:#502839;overflow-wrap:anywhere}
.scene-studio .scene-offer,.scene-studio .scene-actions,.scene-studio .scene-title{display:flex;gap:9px 14px;align-items:center;flex-wrap:wrap}
body #lantern .scene-studio .scene-start,body #try-one .scene-offer .scene-start{font:700 15px/1.2 DM,system-ui,sans-serif;display:block;cursor:pointer;flex:none;background:#176657;color:#fff8de;border:0;padding:12px 16px;min-height:44px;box-shadow:0 3px #103e37;border-radius:12px}
body #lantern .scene-studio .scene-start:hover,body #try-one .scene-offer .scene-start:hover{background:#104d41}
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
#try-one .scene-studio:not(:has(.scene-status:not(:empty))){display:none}
#try-one .memory-field .btn{white-space:nowrap;padding-inline:18px}
#try-one .scene-studio .scene-status{margin:0}
.scene-studio[aria-busy=true] .scene-status{display:flex;align-items:center;gap:9px;color:#154d43}
.scene-studio[aria-busy=true] .scene-status::before{content:"";width:10px;height:10px;flex:none;background:#c2603e;box-shadow:3px 3px #ffd274;animation:pys-pulse .72s steps(3,end) infinite alternate}
@keyframes pys-pulse{from{transform:translateY(2px) rotate(-9deg)}to{transform:translateY(-4px) rotate(15deg)}}
@media(prefers-reduced-motion:reduce){.scene-studio[aria-busy=true] .scene-status::before{animation:none}}
.scene-studio .scene-cues{display:flex;flex-wrap:wrap;gap:6px}
.scene-studio .scene-cues span{padding:5px 9px;border-radius:9px;background:#e6edda;color:#245349;font:600 13px/1.2 DM,system-ui,sans-serif;overflow-wrap:anywhere}
.scene-studio .scene-journey{display:grid;gap:5px;margin:0;padding-left:21px;font-size:14px;line-height:1.4}
@media(max-width:580px){#try-one .memory-field{flex-wrap:wrap}#try-one .memory-field :is(input,button){width:100%}}
@media(min-width:761px){body #lantern .moments #lf-panel:has(.postcard-scene){position:sticky;top:99px;align-self:start}}
body #lantern .scene-title{max-width:100%;overflow-wrap:anywhere}
#lantern .scene-studio:not(:has(.scene-draft>*)){border:0;background:none;padding:0 0 4px}
#lantern .scene-studio:not(:has(.scene-draft>*)) .scene-start{width:100%}
@media(max-width:850px){#try-one .scene-studio{grid-column:2}}
@media(max-width:680px){#try-one .scene-studio{grid-column:1/-1}}
`
