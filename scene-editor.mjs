import {visibleMemoryStage} from './memory-scenery.mjs'

// The same moment, played another way. Only the hands change: the words,
// the people, the place and every prop stay as they were designed. Games
// built around one event (a chase, a recipe, a rescue, a quiet night) have
// no other way to be played, so they offer none.
export function playAs(plan,kind){
 if(plan?.mode==='composed'||plan?.score)return kind?null:[]
 const arcade='rhythm match stack climb slice merge fish ski drive beat simmer maze rally glide snap trace dance row sneak pour echo dash balance dive herd tend'.split(' '),plain='catch aim find repair claw'.split(' ')
 const titles={catch:'Catch and carry',aim:'Slingshot toss',find:'Seek and find',repair:'Jigsaw',claw:'Claw machine',rhythm:'Rhythm lanes',match:'Memory cards',
  stack:'Tower stacking',climb:'Bounce climb',slice:'Swipe to slice',merge:'Drop and merge',fish:'Fishing',ski:'Downhill run',drive:'Hill drive',beat:'One-button beat',simmer:'Shared pot',maze:'Lost in a maze',rally:'Back-and-forth rally',glide:'Tap to fly',snap:'Camera and film',trace:'Join the stars',dance:'Dance the arrows',row:'Row the boat',sneak:'Don’t get caught',pour:'Pour to the line',echo:'Watch and repeat',dash:'Run and jump',balance:'Carry the pile',dive:'Dive for it',herd:'Round them up',tend:'Keep them watered'}
 const now=plan?.mode==='catalog'?plan.play:plan?.mode
 if(!plan?.challenge||!Object.hasOwn(titles,now||'')||['reels','grill'].includes(plan.challenge.twist))return kind?null:[]
 if(!kind)return [...plain,...arcade].map(k=>[k,titles[k],k===now])
 if(!Object.hasOwn(titles,kind))return null
 const next=arcade.includes(kind)?{...plan,mode:'catalog',play:kind}:{...plan,mode:kind,play:null}
 // An explicit choice outranks any automatic interpretation of the words.
 if(plan.edition===2)next.chosenPlay=kind
 return next
}
// Storefront-only adapter. No processor calls or associated UI in a gift.
export function createDesigner({requireReview=false}={}){
 // Only the recorded editor fixtures use the old adapter. Both storefront
 // entry points receive the same strict policy from the host.
 const graded=p=>p?.mode==='composed'&&!!p.score?.physics&&Number.isInteger(p.review)&&p.review>=85&&p.review<=100
 const reviewed=p=>graded(p)&&p.visualReview===true
 const approvedResponse=(response,p)=>graded(p)&&!Object.hasOwn(p,'visualReview')&&
  response.headers?.get('X-Scene-Source')==='ai-reviewed'&&response.headers.get('X-Scene-Estimate')===String(p.review)
 const retry='We couldn’t verify this version. Your words are unchanged. Try again to make a new one.'

 // The games that play on an open floor or around a board. Their stage can
 // be painted for the memory. Slopes, water and climbs still draw their own.
 // Keep this list in step with the one in composeScene in scene-art.mjs.
 const stageWays=['catch','aim','find','repair','claw','guard','rhythm','match','stack','slice','merge','beat','maze','rally','glide','fish','climb','simmer','snap','trace','dance','sneak','pour','echo','dash','balance','tend','share','kitchen','vigil','mishap','journey','sequence','recover','composed']
 // Edition 2 drive and herd also draw a stage, but only ask for one
 // automatically when the specialist uses the backdrop without a cast.
 // Keep a working repaint control when a sender switches to either game.
 const usesStage=(p,kind,scope,manual=false)=>scope!=='local'&&(stageWays.includes(kind)||
  p.edition===2&&(kind==='drive'||kind==='herd')&&(manual||scope==='stage'))
 // The games the director can cast. Every one of them plays with the
 // memory's painted things. Keep this list in step with castWays in scene-design.mjs.
 const castWays=['catch','aim','find','repair','claw','guard','rhythm','match','stack','climb','slice','merge','fish','ski','drive','beat','maze','rally','glide','simmer','snap','trace','dance','row','pour','echo','dash','balance','dive','herd','tend','sneak','share','kitchen','recover','vigil','mishap','journey','composed']
 // Give both painters the same layout and subjects. Keep the full program,
 // the sender's edits to its dialogue and every other stop on this device.
 const artBrief=p=>p?.mode==='composed'?{subjects:p.score.objects.map(o=>o.name),setting:p.score.backdrop,
  framing:{scene:p.scene,sky:p.illustration.sky,light:p.illustration.light,paths:p.score.beats.map(b=>[b.from,b.to])}}:{}
 // Artwork jobs are shared between visits to a stop. A new design for the
 // same words can change the location, main subject or supporting objects.
 const artKey=p=>p?.mode==='composed'?JSON.stringify([p.score.objects,artBrief(p)]):''
 function subjects(plan,brief){
  const key=s=>String(s||'').trim().normalize('NFKC').toLowerCase()
  const drawings=[brief.main,...(brief.things||[]),brief.bother].filter(Boolean)
  return plan.score.objects.map(({name,color,source},i)=>{
   // Never let a different object move into a gameplay slot when the
   // illustrator omitted one. Its own words and palette still identify it.
   const found=drawings.find(part=>key(part.name)===key(name)||key(part.name)===key(source))
   const look=(found?.look||color+' '+name+', '+source).slice(0,120)
   return {role:i?'thing':'main',name,look}
  })
 }
 const trayRows=new Set()
 let trayTimer=0
 // Painted things are on for everyone. A browser that opened the site once
 // with ?paint=off keeps them off, until it opens it with ?paint=all.
 const castOn=()=>{
  try{
   const asked=typeof location==='undefined'?null:new URLSearchParams(location.search).get('paint')
   if(asked==='off')localStorage.setItem('pys.cast','0')
   else if(asked==='all')localStorage.removeItem('pys.cast')
   return localStorage.getItem('pys.cast')!=='0'
  }catch{return true}
 }
 // Board games keep the middle of the picture open. The others keep the floor.
 const layout=kind=>['journey','drive'].includes(kind)?'sky':['rhythm','match','repair','claw','maze','rally','trace'].includes(kind)?'centre':'floor'
 const endpoint='/api/scene',checkpoint='/api/check',reviewpoint='/api/review'
 const options={credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'}
 const event=stage=>document.dispatchEvent(new CustomEvent('story-milestone',{detail:stage}))
 function mount({input,anchor,trial=false,current,show,existing,peek=()=>{},progress=()=>{},submitButton,avoid=()=>[],mood=null,picture=null,stage=null,cast=null,slot=0,keep=null,reviewGame=null,reviewGenerated=null,artScope=()=>'all',work={}}){
  if(!input||!anchor)return
  if(requireReview&&!reviewed(existing))existing=null
  // Different memories can have exactly the same words, including on the
  // trial form. Rejoining a stop reuses only that stop's pending requests.
  const jobs=work.jobs??={stageJobs:new Map(),castJobs:new Map(),designJobs:new Map()}
  const {stageJobs,castJobs,designJobs}=jobs
  // A different design can be previewed and dismissed without losing a
  // previously accepted game's artwork. Keep the new images on this page
  // until "Use this game". Only accepted jobs can follow us to another page.
  const saved={stage,cast}
  let proposal=null
  delete work.preview
  function detach(words){
   for(const jobs of [stageJobs,castJobs])if(jobs.get(words)?.pending)jobs.delete(words)
  }
  function discardArt(){
   if(!proposal)return
   detach(proposal.words)
   stage=saved.stage;cast=saved.cast;proposal=null;delete work.preview
  }
  function approveArt(plan){
   if(!proposal)return true
   const {words,images}=proposal
   proposal.accepted=true
   for(const jobs of [stageJobs,castJobs]){
    const job=jobs.get(words)
    if(job?.pending)delete job.pending
   }
   stage=saved.stage;cast=saved.cast;proposal=null;delete work.preview
   work.artKey=artKey(plan)
   // The immediately following game acceptance saves all three together.
   const placed=stage?.set(images.stage,words,images.stageWay,true)
   const painted=cast?.set(images.cast,words,true)
   return !requireReview||!!(placed&&painted)
  }
  function beginArt(plan,words,kept=false){
   const key=artKey(plan)
   if(proposal?.key===key&&proposal.words===words&&!kept)return
   discardArt()
   if(!key)return
   const different=key!==(work.artKey||artKey(existing))
   if(!different)return
   // An earlier request can complete out of order. Detach its callbacks
   // before painting the new subjects. Never clear an attached photograph.
   stageJobs.delete(words);castJobs.delete(words)
   if(existing&&!kept){
    const images=work.preview={stage:'',stageOf:words,stageWay:'',cast:null}
    const draft=proposal={key,words,images,accepted:false}
    const active=()=>work.preview===images&&panel.isConnected&&input.value.trim()===words
    if(stage)stage={
     get:()=>draft.accepted?saved.stage.get():images.stage,
     way:()=>images.stageWay,
     set(src,source,way=''){
      if(draft.accepted)return saved.stage.set(src,source,way)
      if(!active())return false
      images.stage=src;images.stageWay=way
      return true
     }
    }
    if(cast)cast={
     get:()=>draft.accepted?saved.cast.get():images.cast,
     set(value,source){
      if(draft.accepted)return saved.cast.set(value,source)
      if(!active())return false
      images.cast=value?{...value,of:words}:null
      return true
     }
    }
    return
   }
   work.artKey=key
   if(stage?.get())stage.set('',words)
   if(cast?.get())cast.set(null,words)
  }
  const panel=document.createElement('section')
  panel.className='scene-studio'
  panel.hidden=false
  panel.innerHTML=`<div class="memory-tools" role="group" aria-label="Writing help">
   <button type="button" class="memory-polish"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="m3 13 10-10 4 4-10 10-5 1zM11 5l4 4M3 13l4 4M11 17h7"/></svg>Polish</button>
   <button type="button" class="memory-suggest"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M7 14c0-3-3-3-3-7a6 6 0 0 1 12 0c0 4-3 4-3 7zM8 17h4M9 19h2"/></svg>Suggest details</button>
  </div>
  <div class="priority-detail" aria-live="polite"></div><div class="memory-output"></div>
  <div class="scene-mood" role="radiogroup" aria-label="How should it feel to play?"><span aria-hidden="true">How should it feel?</span></div>
  <div class="scene-offer"><button class="scene-start" type="button">Design my game</button>
    <span class="scene-eta"><svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8"/><path d="M10 5v5l3 2"/></svg>Allow a few minutes for the game and artwork</span></div>
  <div role="status" class="scene-status" aria-live="polite" aria-atomic="true"></div><div class="scene-draft"></div>`
  anchor.after(panel)
  const $=s=>panel.querySelector(s)
  const button=submitButton||$('.scene-start'),status=$('.scene-status'),editor=$('.scene-draft')
  const polish=$('.memory-polish'),suggest=$('.memory-suggest'),result=$('.memory-output')
  if(submitButton){
   $('.scene-start').remove()
   $('.memory-tools').append($('.scene-eta'))
   $('.scene-offer').remove()
  }
  // One choice about the feeling, instead of a menu of game types.
  const moods=$('.scene-mood')
  if(mood){
   for(const [key,label] of [['','Surprise me'],['playful','Funny'],['lively','Exciting'],['quiet','Quiet']]){
    const b=document.createElement('button')
    b.type='button';b.textContent=label;b.setAttribute('role','radio')
    b.setAttribute('aria-checked',String(mood.get()===key))
    b.onclick=()=>{if(flight)return;mood.set(key);for(const k of moods.querySelectorAll('button'))k.setAttribute('aria-checked',String(k===b))}
    moods.append(b)
   }
  }else moods.remove()
  const original=button.textContent,eligibility=()=>panel.isConnected&&!panel.hidden&&current()
  let flight=null,version=0,focus='',answeredWords=''
  const priority=$('.priority-detail')
  // Only offer a focus on deliberate selection. Typing is never a request.
  function showSelection(){
   if(flight||!eligibility())return
   const value=input.value,selection=value.slice(input.selectionStart,input.selectionEnd).trim()
   const eligible=selection&&selection.length<=64&&selection!==value.trim()&&!/[<>\p{Cc}]/u.test(selection)&&/[\p{L}\p{N}]/u.test(selection)
   priority.replaceChildren()
   if(focus&&value.includes(focus)){
    add('span',priority,'Next design will focus on “'+focus+'”.').dir='auto'
    add('button',priority,'Clear focus').onclick=()=>{focus='';priority.replaceChildren();input.focus()}
   }else if(eligible){
    const choose=add('button',priority,'Focus the game on “'+selection+'”')
    choose.dir='auto'
    choose.onclick=()=>{
     if(input.value!==value||flight)return
     focus=selection;showSelection()
    }
   }
  }
  input.addEventListener('select',showSelection)
  input.addEventListener('keyup',e=>{if(e.shiftKey||e.key==='Escape')showSelection()})
  input.addEventListener('pointerup',()=>setTimeout(showSelection,0))
  const label=()=>editor.childElementCount?'Design another version':original
  function unlock(){
   polish.disabled=suggest.disabled=button.disabled=false
   editor.inert=false
   priority.inert=false
   panel.removeAttribute('aria-busy')
   button.textContent=label()
   progress(false)
  }
  function cancel(){
   flight?.abort();flight=null
   unlock()
  }
  function reset(){
   discardArt()
   answeredWords=''
   version++
   focus='';priority.replaceChildren()
   cancel()
   editor.replaceChildren()
   status.textContent='';result.replaceChildren()
   button.textContent=original
   peek(null)
  }
  function write(s,keep){
   input.value=s
   input.dispatchEvent(new Event('input',{bubbles:true}))
   input.focus()
   input.setSelectionRange?.(input.value.length,input.value.length)
   if(keep&&input.value.includes(keep)){focus=keep;showSelection()}
  }
  function add(tag,parent,words,cls=''){
   const child=document.createElement(tag)
   if(cls)child.className=cls
   if(words)child.textContent=words
   if(tag==='button')child.type='button'
   parent.append(child)
   return child
  }
  function writing(action,data,source){
   const close=()=>{result.replaceChildren();input.focus()}
   if(action==='polish'){
    const options=[['Heartfelt',data.polished],['Short & clear',data.concise]]
     .filter(([,s])=>typeof s==='string'&&s.trim()&&s.length<=1100&&!/[<>]/.test(s))
    if(!options.length)throw Error()
    const edits=options.filter(([,s],i)=>s.trim()!==source.trim()&&(!i||s.trim()!==options[0][1].trim()))
    if(!edits.length){
     status.textContent='Your wording already reads well.'
     return
    }
    let edit=edits[0][1]
    add('strong',result,edits.length>1?'Choose a rewrite':'Suggested edit')
    const choices=edits.length>1?add('div',result,'','memory-choices'):null
    const passage=add('p',result,edit)
    passage.dir='auto'
    passage.setAttribute('aria-live','polite')
    const note=add('small',result)
    function preview(words){
     edit=words
     passage.textContent=words
     note.hidden=!focus||words.includes(focus)
     note.textContent=note.hidden?'':'This version changes your focus phrase. Select a new phrase after applying it.'
     if(choices)Array.from(choices.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(edits[i][1]===edit)))
    }
    if(choices){
     choices.setAttribute('role','group')
     choices.setAttribute('aria-label','Writing style')
     for(const [label,words] of edits)add('button',choices,label).onclick=()=>preview(words)
    }
    preview(edit)
    if(editor.childElementCount)add('small',result,'Using the edit will clear this version so you can design a game from the new words.')
    const row=add('div',result,'','memory-options')
    add('button',row,'Use edit','memory-use').onclick=()=>{
     if(!eligibility()||input.value!==source)return
     const previousFocus=focus
     write(edit,previousFocus)
     const applied=input.value
     const undo=add('div',result,'','memory-options')
     add('span',undo,'Edit applied.')
     add('button',undo,'Undo edit','memory-undo').onclick=()=>{
      if(eligibility()&&input.value===applied)write(source,previousFocus)
     }
    }
    add('button',row,'Keep original','memory-dismiss').onclick=close
   }else{
    if(!Array.isArray(data.questions))throw Error()
    const questions=data.questions.filter(s=>typeof s==='string'&&s.trim()&&s.length<=120&&!/[<>]/.test(s)).slice(0,3)
    if(!questions.length)throw Error()
    const row=add('div',result,'','memory-options')
    add('strong',row,'What else do you remember?')
    add('button',row,'Dismiss','memory-dismiss').onclick=close
    add('small',result,'Pick a question. A few words are enough.')
    const answers=new Map()
    for(const q of questions){
     const ask=add('button',result,q,'memory-question')
     ask.dir='auto'
     ask.onclick=()=>{
      if(!eligibility()||input.value!==source)return
      for(const el of result.querySelectorAll('.memory-question'))el.classList.toggle('chosen',el===ask)
      result.querySelector('.memory-answer')?.remove()
      const box=add('div',result,'','memory-answer')
      ask.after(box)
      const answer=add('input',box)
      answer.type='text'
      answer.dir='auto'
      answer.setAttribute('aria-label',q)
      answer.placeholder='Your detail'
      answer.maxLength=Math.max(0,Math.min(120,1098-source.trim().length))
      answer.value=answers.get(q)||''
      const submit=add('button',box,'Preview it','memory-use')
      const refresh=()=>{
       answers.set(q,answer.value)
       submit.disabled=!/[\p{L}\p{N}]/u.test(answer.value)||/[<>]/.test(answer.value)
      }
      answer.oninput=refresh
      refresh()
      add('small',box,answer.maxLength?'Only this answer and question go with your memory.':'Shorten the memory to make space for a detail.')
      submit.onclick=()=>{
       if(flight||!eligibility()||input.value!==source||submit.disabled)return
       request('polish',{question:q,detail:answer.value.trim()})
      }
      answer.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();submit.click()}}
      answer.focus()
     }
    }
   }
  }
  const wrong=()=>status.textContent='Start with a memory. A few words about what happened are enough.'
  // A game that was just designed is painted for, even when nothing was typed
  // since the page opened. One that was only brought back is left as it was.
  let designed=false
  function drawPlan(plan,token,source,artwork=null){
   if(requireReview){
    if(!reviewed(plan))return
    if(artwork){
     // Keep a pending version separate even when the words are unchanged.
     // No draft gets a new design paired with an older version’s images.
     discardArt()
     const words=source.trim(),images=work.preview={stage:artwork.stage,stageOf:words,stageWay:plan.mode,cast:artwork.cast}
     proposal={key:artKey(plan),words,images,accepted:false}
     stage={get:()=>images.stage};cast={get:()=>images.cast}
    }
   }
   const fresh=designed||!!token;designed=false
   const isCurrent=()=>token===version&&eligibility()&&input.value===source
   if(!isCurrent())return
   const card=show(plan)
   if(!card){status.textContent='This preview couldn’t load. Please try again. Your memory is unchanged.';event('scene_fallback');return}
   if(trial){card.accept();return}
   if(fresh&&!requireReview)beginArt(plan,source.trim())
   peek(plan)
   editor.replaceChildren()
   const copy={...plan}
   const composed=copy.mode==='composed'
   const syncLead=p=>{
    if(!composed)return p
    const [first,...rest]=p.score.objects
    const lead={...first,name:p.name,item:p.item,color:p.color,rows:p.item==='memento'?p.illustration.icon?.rows:null}
    p.score={...p.score,objects:[lead,...rest]}
    return p
   }
   // Controls describe what is actually visible. A change of game or the
   // arrival of a painting can change which controls are useful.
   const controls={},menus={}
   const way=p=>p.mode==='catalog'?p.play:p.mode
   let view=card
   const mainArt=()=>!!cast?.get()?.parts?.some(part=>part.role==='main')
   const useLocal=p=>{
    if(p.edition===2&&(mainArt()||castJobs.get(source.trim())?.busy))p.chosenArt='local'
   }
   const updateControls=(next=view)=>{
    view=next
    const id=view.specialist,scope=view.artScope
    const local=scope==='local',ride=id==='transitRide',chase=id==='petCircuit',rescue=['memoryRescue','memorySearch'].includes(id),sport=scope==='stage'&&!ride&&!chase
    const scene=!!stage?.get(),fixed=local||scope==='stage',custom=copy.item==='memento'
    const hide=(key,off)=>{if(controls[key])controls[key].hidden=!!off}
    hide('Object color',fixed||custom)
    hide('Object picture',fixed||custom)
    hide('Main picture',fixed||!mainArt())
    if(menus['Main picture'])menus['Main picture'].value=copy.chosenArt||'painted'
    hide('backdrop',!usesStage(copy,way(copy),scope,true))
    hide('casts',fixed)
    hide('drawing',fixed)
    if(fixed)hide('sheet',true)
    hide('Setting',local||chase||ride||sport||scene&&(rescue||id==='passing'||composed))
    hide('Weather',local||ride||sport||rescue||scene&&id==='passing')
    hide('Time of day',local||id==='knockBack'||ride||scene&&(chase||rescue||id==='passing'))
    for(const key of ['Time of day','Weather']){
     const select=menus[key]
     if(!select)continue
     for(const opt of select.children){
      const unsupported=key==='Time of day'?(chase||sport||rescue)&&(['dawn','noon'].includes(opt.value)||rescue&&opt.value==='dusk'):
       chase&&['fog','stars'].includes(opt.value)
      opt.hidden=opt.disabled=unsupported&&opt.value!==select.value
     }
    }
   }
   const head=add('div',editor,'','scene-title')
   add('strong',head,plan.title).dir='auto'
   add('span',head,plan.place+' · '+plan.name).dir='auto'
   // What is painted for this memory, in one line under its name: the place,
   // the things, and how far the painters are. Its controls are with the details.
   const painted=add('div',editor,'','scene-painted');painted.setAttribute('role','status');painted.hidden=true
   const showPainted=()=>{
    updateControls()
    if(artScope(copy,source.trim())==='local'){painted.replaceChildren();painted.hidden=true;return}
    const words=source.trim(),place=stage&&usesStage(copy,way(copy),view.artScope,true)&&stage.get()||'',placing=!!stageJobs.get(words)?.busy,job=castJobs.get(words),busy=!!job?.busy
    const things=busy?job.parts.filter(Boolean):cast&&(requireReview||castOn())?cast.get()?.parts||[]:[]
    painted.replaceChildren()
    painted.hidden=!place&&!placing&&!things.length&&!busy
    if(painted.hidden)return
    if(place){
     const im=add('img',painted,'','scene-painted-place');im.alt=''
     if(requireReview){
      // A packed stage contains two opacity masks and three drawings.
      // Show the sender the composite, never the storage layout.
      im.hidden=true
      const photo=new Image();photo.src=place
      photo.decode().then(()=>{
       if(!im.isConnected)return
       const poster=memoryPoster(photo)
       if(poster){im.src=poster;im.hidden=false}
      }).catch(()=>{})
     }else im.src=place
    }
    for(const part of things.slice(0,15)){const im=add('img',painted);im.alt=part.name;im.title=part.name;im.src=part.art}
    add('span',painted,busy?job.checking?'Checking the pictures…':job.total?'Painting '+job.done+' of '+job.total+' things'+(placing?' and the place':'')+'…':'Choosing what to paint…':placing?'Painting the place of this memory…':'Painted for this memory')
   }
   const goal=add('p',editor,card.goal,'scene-goal')
   const detailsUsed=[...(plan.score?.objects||[]).map(q=>q.source),plan.journey?.pursuer?.who,plan.recovery?.event,plan.recovery?.reply,plan.illustration?.echo?.source,...(plan.illustration?.details||[]).map(x=>x.source),plan.illustration?.icon?.source].filter(Boolean)
   if(detailsUsed.length){
    const cues=add('div',editor,'','scene-cues')
    for(const word of [...new Set(detailsUsed)])add('span',cues,word).dir='auto'
   }
   if(plan.vigil||plan.mishap){
    const path=add('ol',editor,'','scene-journey')
    for(const beat of (plan.vigil||plan.mishap).beats)add('li',path,beat).dir='auto'
   }
   if(plan.journey){
    const path=add('ol',editor,'','scene-journey')
    for(const beat of plan.journey.beats)add('li',path,beat).dir='auto'
   }
   if(plan.sequence||composed){
    const path=add('ol',editor,'','scene-journey')
    for(const [j,step] of (composed?plan.score.beats:plan.sequence.steps).entries()){
     // A physical event can play itself, e.g. the dog runs from the
     // catch point. Show only the player's actual cue for that action.
     const cue=card.chapterTips?.[j],prefix=step.action+' · '
     const standalone=composed&&cue&&!cue.startsWith(prefix)
     const row=add('li',path,standalone?cue:step.action)
     const tip=composed&&cue?.startsWith(prefix)?cue.slice(prefix.length):cue
     row.dir='auto'
     if(!standalone&&tip&&tip!==step.action)add('small',row,tip).dir='auto'
    }
   }
   // Their own sentences, in the order the player will meet them.
   const told=card.tale?[...card.tale.lines,card.tale.last].filter(Boolean):[]
   if(told.length){
    add('small',editor,told.length>1?'Your words appear as they play:':'Your words open the game:','scene-told')
    const path=add('ol',editor,'','scene-journey')
    for(const line of told)add('li',path,line).dir='auto'
   }
   // The place of the memory, painted as the stage of this game. A new
   // design starts one by itself. It is kept with the memory, so it can
   // finish after the sender has moved on to the next one.
   const canPaintStage=p=>usesStage(p,way(p),artScope(p,source.trim()))
   if(!requireReview&&stage&&canPaintStage(plan)){
    const words=source.trim()
    const box=controls.backdrop=add('div',editor,'','scene-drawn scene-stage')
    const shot=add('img',box);shot.alt='';shot.hidden=true
    let thumbnail=''
    async function showStage(src){
     if(src===thumbnail)return
     thumbnail=src;shot.hidden=true
     if(!src)return
     const image=new Image();image.src=src
     try{await image.decode()}catch{return}
     if(src!==thumbnail||!box.isConnected)return
     const poster=image.naturalWidth===1200&&image.naturalHeight===736?memoryPoster(image):src
     if(poster){shot.src=poster;shot.hidden=false}
    }
    const side=add('div',box),title=add('strong',side,''),tools=add('div',side,'','scene-drawn-tools')
    const again=add('button',tools,'','bare'),plain=add('button',tools,composed?'Use the game’s own scenery':'Use a library scene','bare');again.type=plain.type='button'
    const said=add('small',side,'');said.setAttribute('role','status')
    const refresh=()=>{
     const src=stage.get(),job=stageJobs.get(words)
     showStage(src)
     title.textContent=job?.busy?'Painting the place of this memory…':src?'Painted for this memory':'The place of this memory'
     again.textContent=src?'Repaint':'Paint it';again.disabled=!!job?.busy;plain.hidden=!src||!!job?.busy
     said.textContent=job?.busy?'You can keep going while it paints.':job?.note||(src?'The game plays in the place it happened.':'Paint where it happened, and the game plays there.')
     showPainted()
    }
    const watchStage=job=>{
     refresh()
     job.done.then(()=>{
      if(!box.isConnected)return
      refresh()
      if(isCurrent()&&stage.get())peek(copy)
      // Locally drawn games and sequences use a backdrop and no
      // cast job. Check a new painting once and leave imports alone.
      if(job.background&&(job.stageOnly||job.chapters&&card.chapterTips?.length===job.chapters)){
       const generated=()=>!copy.illustration?.icon||fresh&&copy.illustration.icon===plan.illustration?.icon
       lookAtGame(words,cast,copy,job,()=>box.isConnected&&isCurrent()&&castOn()&&generated(),refresh)
      }
     })
    }
    const start=()=>watchStage(paintStage(words,way(copy),stage,copy))
    again.onclick=()=>{if(!box.hidden&&isCurrent()&&!stageJobs.get(words)?.busy)start()}
    plain.onclick=()=>{if(!isCurrent())return;stage.set('');stageJobs.delete(words);refresh();peek(copy)}
    const running=stageJobs.get(words)
    if(running?.busy)watchStage(running)
    // token 0 is a game opened from the draft. Only a new design paints by itself.
    // So does one whose new game needs a different layout than the old painting.
    if(fresh&&!running&&(!stage.get()||stage.way?.()&&layout(stage.way())!==layout(way(plan))))start();else refresh()
   }
   // The things of the memory. A director reads the memory and the game and
   // lists what to paint: the memory's own objects to play with, and small
   // things for the place around them. Every one gets its own painter, all
   // at once, while the place is painted. Like the place, they are kept with
   // the memory and can finish after the sender has moved on.
   if(!requireReview&&cast&&castWays.includes(way(plan))&&castOn()&&!['local','stage'].includes(artScope(plan,source.trim()))){
    const words=source.trim()
    const box=controls.casts=add('div',editor,'','scene-drawn scene-cast')
    const strip=add('div',box,'','scene-cast-strip')
    const side=add('div',box),title=add('strong',side,''),tools=add('div',side,'','scene-drawn-tools')
    const again=add('button',tools,'','bare'),plain=add('button',tools,composed?'Use the game’s own drawings':'Use library pictures','bare'),one=add('button',tools,'Paint this one again','bare'),drop=add('button',tools,'Leave it out','bare')
    again.type=plain.type=one.type=drop.type='button'
    const said=add('small',side,'');said.setAttribute('role','status')
    // One picture can be chosen, to paint it again or to leave it out.
    let picked=-1,mending=false
    const refresh=()=>{
     const have=cast.get(),job=castJobs.get(words),busy=!!job?.busy,parts=busy?job.parts:have?.parts||[],n=busy?job.total:parts.length
     if(busy||picked>=parts.length)picked=-1
     strip.replaceChildren()
     for(let j=0;j<n;j++){
      const cell=add('span',strip),part=parts[j]
      if(!part)continue
      const im=add('img',cell);im.alt=part.name;im.title=part.name;im.src=part.art
      if(busy)continue
      cell.tabIndex=0;cell.setAttribute('role','button');cell.setAttribute('aria-pressed',String(j===picked));cell.setAttribute('aria-label',part.name)
      const choose=()=>{if(mending||!isCurrent())return;picked=picked===j?-1:j;refresh()}
      cell.onclick=choose;cell.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose()}}
     }
     strip.hidden=!n
     const chosen=!busy&&picked>=0?parts[picked]:null
     one.hidden=!chosen||!chosen.look;drop.hidden=!chosen;one.disabled=drop.disabled=mending
     showPainted()
     title.textContent=busy?n?'Painting '+n+' things of this memory…':'Choosing what to paint…':have?(have.parts.length===1?'One thing':have.parts.length+' things')+' painted for this memory':'The things of this memory'
     again.textContent=have?'Paint them again':'Paint them';again.disabled=busy||mending;plain.hidden=!have||busy||!!chosen
     again.hidden=!!chosen
     said.textContent=mending?'Painting “'+chosen?.name+'” again…':chosen?'“'+chosen.name+'” is chosen. Tap it again to let go.':busy?n?job.done+' of '+n+' ready. You can keep going while they paint.':'Reading the memory. You can keep going.':job?.note||(have?'They play in the game and fill the place around it.':'Paint the memory’s own things, and the game plays with them.')
    }
    const watch=job=>{
     job.watch.add(()=>{if(box.isConnected)refresh()})
     job.finished.then(()=>{
      if(!box.isConnected)return
      refresh()
      if(isCurrent()&&cast.get())peek(copy)
      // Skip icons restored from a draft or edited with the drawing tools.
      const generated=()=>!copy.illustration?.icon||fresh&&copy.illustration.icon===plan.illustration?.icon
      lookAtGame(words,cast,copy,job,()=>box.isConnected&&!mending&&isCurrent()&&generated(),refresh)
     })
    }
    const start=()=>{watch(paintCast(words,copy,cast,slot));refresh()}
    again.onclick=()=>{if(isCurrent()&&!castJobs.get(words)?.busy&&!mending)start()}
    plain.onclick=()=>{if(!isCurrent())return;cast.set(null);castJobs.delete(words);refresh();peek(copy)}
    one.onclick=async()=>{
     const have=cast.get(),part=have?.parts[picked],at=picked
     if(!part?.look||mending||!isCurrent())return
     mending=true;refresh()
     const made=await paintOne(words,part)
     mending=false
     const now=cast.get()
     if(!box.isConnected||!now||now.parts[at]?.name!==part.name)return
     if(made.art){
      cast.set({...now,parts:now.parts.map((old,j)=>j===at?{...old,art:made.art}:old)},words)
      picked=-1;refresh();if(isCurrent())peek(copy)
     }else{refresh();said.textContent=sorry(made.why)}
    }
    drop.onclick=()=>{
     const have=cast.get()
     if(!have?.parts[picked]||mending||!isCurrent())return
     const parts=have.parts.filter((_,j)=>j!==picked)
     picked=-1
     if(parts.length||have.air)cast.set({...have,parts},words);else cast.set(null)
     refresh();peek(copy)
    }
    const running=castJobs.get(words),have=cast.get()
    if(running?.busy)watch(running)
    // A new design paints by itself, and so does one whose game or main object changed.
    if(fresh&&!running?.busy&&(!have||have.way!==way(plan)||have.object!==plan.name))start();else refresh()
   }
   // An object drawn for this memory. Only the sender can say whether it
   // looks like the thing, so they see it, can ask for another drawing, and
   // can fix it or draw their own, one square at a time.
   const blank=Array(12).fill('............')
   const mine=p=>({...p,item:'memento',illustration:{...p.illustration,icon:{source:String(p.name).slice(0,32),rows:blank}}})
   const art=plan.illustration?.icon
   if(!requireReview&&card.inks&&plan.illustration&&(art||composed||show(mine(plan)))){
    const original={item:plan.item,illustration:plan.illustration}
    const box=add('div',editor,'','scene-drawn')
    controls.drawing=box
    const pad=add('canvas',box);pad.width=pad.height=96;pad.setAttribute('role','img')
    const side=add('div',box)
    const title=add('strong',side,''),label=add('span',side,'');label.dir='auto'
    const tools=add('div',side,'','scene-drawn-tools')
    const again=add('button',tools,'Redraw','bare');again.type='button'
    const fix=add('button',tools,'','bare');fix.type='button'
    const told2=add('small',side,'');told2.setAttribute('aria-live','polite')
    const sheet=add('div',editor,'','scene-pixels');sheet.hidden=true;controls.sheet=sheet
    const grid=add('canvas',sheet);grid.width=grid.height=288;grid.setAttribute('role','img');grid.setAttribute('aria-label','Drawing grid, twelve by twelve squares')
    const pots=add('div',sheet,'','scene-pots')
    const acts=add('div',sheet,'','scene-drawn-tools')
    const undoButton=add('button',acts,'Undo','bare'),wipe=add('button',acts,'Clear','bare'),back=add('button',acts,'Use the original','bare'),done=add('button',acts,'Done','green')
    for(const b of [undoButton,wipe,back,done])b.type='button'
    let rows=(art?.rows||blank).slice(),pen='1',stroke=null,drawing=false,revision=0
    const undo=[],icon=()=>copy.illustration?.icon
    const paint=(target,size,lines)=>{
     const ink=target.getContext('2d'),u=size/12;ink.clearRect(0,0,size,size)
     if(lines){ink.fillStyle='#fffaf0';ink.fillRect(0,0,size,size);ink.fillStyle='#f1e2cf';for(let j=0;j<12;j++)for(let i=j%2;i<12;i+=2)ink.fillRect(i*u,j*u,u,u)}
     rows.forEach((row,j)=>Array.from(row).forEach((k,i)=>{if(k!=='.'&&k!=='0'){ink.fillStyle=card.inks[parseInt(k,16)];ink.fillRect(i*u,j*u,u,u)}}))
    }
    const refresh=()=>{
     const has=!!icon()
     paint(pad,96);pad.hidden=!has;if(has)pad.setAttribute('aria-label','Pixel drawing of '+icon().source)
     title.textContent=has?copy.item==='memento'&&original.item!=='memento'?'Your own drawing':'Drawn for this memory':'Not quite your '+plan.name+'?'
     label.textContent=has?icon().source:'';label.hidden=!has
     fix.textContent=sheet.hidden?has?'Touch it up':'Draw it yourself':'Close'
     // A redraw quotes the memory's own spelling of the object.
     const at=has?source.toLowerCase().indexOf(icon().source.toLowerCase()):-1
     again.hidden=at<0||icon().source.length>32||copy.item!==original.item
     again.dataset.phrase=at<0?'':source.slice(at,at+icon().source.length)
     back.hidden=copy.item===original.item
     undoButton.disabled=!undo.length
    }
    // The picture reaches the game only when it can be read as a drawing.
    const settle=()=>{
     const ink=rows.join('').replace(/[.0]/g,'')
     const why=ink.length<18?'Keep going. It needs a little more.':ink.length>126?'Leave some empty squares around it.':new Set(ink).size<3?'Use at least three colours so it reads well.':''
     if(why){told2.textContent=why;return false}
     // A first drawing of their own takes the place of the library picture.
     const from=icon()?copy:mine(copy)
     const next={...from,illustration:{...from.illustration,icon:{source:from.illustration.icon.source,rows:rows.slice()}}}
     if(next.item==='memento')useLocal(next)
     const seen=show(syncLead(next))
     if(!seen){told2.textContent='That drawing can’t be used. Undo the last change.';return false}
     Object.assign(copy,next);updateControls(seen);peek(copy)
     told2.textContent=seen.drawn===false?'Join it up into one shape and it will show in the game.':'Saved to the game.'
     return true
    }
    // A single finger owns each stroke. Fill every crossed square even
    // on phones that group a fast drag into just one pointer event.
    const remember=before=>{undo.push(before);if(undo.length>40)undo.shift()}
    const trace=e=>{
     const r=grid.getBoundingClientRect()
     if(!r.width||!r.height)return
     for(const p of [...(e.getCoalescedEvents?.()||[]),e]){
      const i=Math.floor((p.clientX-r.left)/r.width*12),j=Math.floor((p.clientY-r.top)/r.height*12)
      if(!(i>=0&&i<12&&j>=0&&j<12)){stroke.last=null;continue}
      const [a,b]=stroke.last||[i,j],n=Math.max(1,Math.abs(i-a),Math.abs(j-b))
      for(let step=1;step<=n;step++){
       const x=Math.round(a+(i-a)*step/n),y=Math.round(b+(j-b)*step/n)
       rows[y]=rows[y].slice(0,x)+stroke.pen+rows[y].slice(x+1)
      }
      stroke.last=[i,j]
     }
     paint(grid,288,true);paint(pad,96)
    }
    grid.onpointerdown=e=>{
     if(stroke||!isCurrent()||e.button!==0)return
     e.preventDefault();try{grid.setPointerCapture(e.pointerId)}catch{}
     if(drawing)told2.textContent='Your changes will be kept.'
     revision++;stroke={id:e.pointerId,before:rows.slice(),pen}
     trace(e)
    }
    grid.onpointermove=e=>{if(stroke&&stroke.id===e.pointerId)trace(e)}
    grid.onpointerup=e=>{
     if(!stroke||stroke.id!==e.pointerId)return
     trace(e)
     const {before}=stroke;stroke=null
     if(!isCurrent()||!grid.isConnected){rows=before;return}
     if(rows.some((row,j)=>row!==before[j])){
      remember(before)
      if(settle())event('icon_drawn')
     }
     refresh()
    }
    grid.onpointercancel=grid.onlostpointercapture=e=>{
     if(!stroke||stroke.id!==e.pointerId)return
     rows=stroke.before;stroke=null
     paint(grid,288,true);refresh()
    }
    card.inks.forEach((color,k)=>{
     const pot=add('button',pots,'',k?'':'scene-rubber');pot.type='button';pot.style.background=color||'';pot.setAttribute('aria-label',k?'Colour '+k:'Eraser')
     pot.setAttribute('aria-pressed',String(k===1))
     pot.onclick=()=>{pen=k?k.toString(16).toUpperCase():'.';for(const other of pots.children)other.setAttribute('aria-pressed',String(other===pot))}
    })
    undoButton.onclick=()=>{if(!undo.length||stroke)return;revision++;rows=undo.pop();paint(grid,288,true);settle();refresh()}
    wipe.onclick=()=>{if(stroke)return;revision++;remember(rows.slice());rows=blank.slice();paint(grid,288,true);told2.textContent='A clean page. The game keeps the last picture until you draw a new one.';refresh()}
    done.onclick=()=>{if(stroke)return;sheet.hidden=true;refresh();fix.focus()}
    back.onclick=()=>{
     if(stroke)return
     const next={...copy,item:original.item,illustration:{...copy.illustration,icon:original.illustration.icon}}
     if(plan.chosenArt)next.chosenArt=plan.chosenArt
     else delete next.chosenArt
     const seen=show(syncLead(next))
     if(!seen)return
     revision++
     delete copy.chosenArt;Object.assign(copy,next);updateControls(seen);rows=(icon()?.rows||blank).slice();undo.length=0
     sheet.hidden=true;told2.textContent='';peek(copy);refresh();fix.focus()
    }
    fix.onclick=()=>{
     if(stroke||!isCurrent())return
     if(!icon()&&sheet.hidden){
      // Start from the library picture when it can be read back, so there is
      // something to change instead of an empty page.
      const first=show(copy)?.sketch?.()
      rows=(first||blank).slice();undo.length=0
      told2.textContent=first?'Here’s a start. Change any square, and it goes into the game.':'Draw your '+plan.name+'. The game keeps its own picture until yours is ready.'
     }
     sheet.hidden=!sheet.hidden;if(!sheet.hidden)paint(grid,288,true)
     refresh()
    }
    again.onclick=async()=>{
     const phrase=again.dataset.phrase
     if(drawing||stroke||flight||!isCurrent()||!phrase)return
     const started=revision,previous=icon()
     const valid=()=>isCurrent()&&box.isConnected&&started===revision&&previous===icon()
     drawing=true;again.disabled=true;told2.textContent='Drawing it again…'
     const controller=new AbortController(),deadline=setTimeout(()=>controller.abort(),30000)
     try{
      const response=await fetch(endpoint,{...options,method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
       body:JSON.stringify({consent:true,action:'draw',memory:source.trim(),focus:phrase,last:icon().rows})})
      if(!valid())return
      if(!response.ok){
       const info=await response.json().catch(()=>null)
       if(!valid())return
       told2.textContent=info?.reason==='daily'?'Today’s drawings are all used. This one still works.':info?.reason==='visitor'?'Please wait 10 minutes and try again.':'That didn’t work this time. The first drawing is still here.'
       return
      }
      const fresh=(await response.json())?.icon?.rows
      if(!valid())return
      const next={...copy,illustration:{...copy.illustration,icon:{source:icon().source,rows:fresh}}}
      if(next.item==='memento')useLocal(next)
      if(!Array.isArray(fresh)||!show(syncLead(next))){told2.textContent='That didn’t work this time. The first drawing is still here.';return}
      remember(rows.slice());Object.assign(copy,next);rows=fresh.slice();updateControls();peek(copy);event('icon_redrawn')
      if(!sheet.hidden)paint(grid,288,true)
      told2.textContent='Here’s another try. Redraw again, or touch it up yourself.'
     }catch{if(valid())told2.textContent='That didn’t work this time. The first drawing is still here.'}
     finally{clearTimeout(deadline);drawing=false;again.disabled=false;if(box.isConnected)refresh()}
    }
    if(art)told2.textContent='If it doesn’t look right, redraw it or fix it yourself.'
    refresh()
   }
   // A sport, chase or ride is its own choice. The plain game with the
   // same underlying control must still be selectable on the first tap.
   const ways=playAs(plan)
   if(ways.length>1){
    const names={petCircuit:'Pet chase',cycling:'Bicycle ride',fixedGrill:'Cook each piece',oneCoin:'One claw grab',riverCast:'Casting a line',bookStack:'Stack books',breakfastStack:'Stack pancakes',pancakeFlip:'Flip a pancake',smallHerd:'Through the gate',framingGame:'One photograph',memoryGarden:'Water the pots',knockBack:'Knock back',memorySearch:'Look together',transitRide:'Bus or train ride',tennis:'Tennis',tableTennis:'Table tennis',
     pickleball:'Pickleball',squash:'Squash',badminton:'Badminton'}
    let special=names[card.specialist]?{mode:plan.mode,play:plan.play,id:card.specialist}:null
    // Reopening an explicit choice should also allow the sender to go
    // back. Test only local game dispatch, without requesting new art.
    if(!special&&plan.chosenPlay){
     for(const k of new Set([plan.chosenPlay,'rally','drive','find','echo','snap','tend','stack','herd','claw','fish','simmer'])){
      const auto=playAs(plan,k)
      if(!auto)continue
      delete auto.chosenPlay
      const id=show(auto)?.specialist
      if(names[id]){special={mode:auto.mode,play:auto.play,id};break}
     }
    }
    const select=add('select',add('label',editor,'Way to play','scene-way'))
    const selected=()=>special&&!copy.chosenPlay?'remembered':way(copy)
    if(special)ways.unshift(['remembered',names[special.id]])
    for(const [kind,title] of ways){
     const opt=add('option',select,title)
     opt.value=kind;opt.selected=kind===selected()
    }
    select.onchange=()=>{
     const restore=special&&select.value==='remembered'
     const next=restore?{...copy,mode:special.mode,play:special.play}:playAs(copy,select.value)
     if(restore)delete next.chosenPlay
     const view=next&&show(next)
     if(!view||restore&&view.specialist!==special.id){
      select.value=selected();status.textContent='That one doesn’t suit this memory. Try another.';return
     }
     copy.mode=next.mode;copy.play=next.play
     if(next.chosenPlay)copy.chosenPlay=next.chosenPlay
     else delete copy.chosenPlay
     updateControls(view);showPainted();goal.textContent=view.goal;peek(copy);status.textContent='';event('way_changed')
    }
   }
   const details=add('details',editor)
   add('summary',details,'Edit the details')
   const labels={title:'Title',place:'Place name',name:'Object name',intro:'Before they play',ending:'Highlighted after they win'}
   const fields={}
   for(const key of ['title','place','name','intro','ending']){
    if(requireReview&&key==='name')continue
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
     if(key==='name')goal.textContent=show(syncLead(copy))?.goal||''
     if(show(copy))peek(copy)
     status.textContent=''
    }
   }
   // Editing gift text never changes the approved actions and pictures.
   // Visual edits use “Fix it” so the new version goes through both reviews.
   if(requireReview)showPainted()
   else{
   const color=add('select',controls['Object color']=add('label',details,'Object color'))
   for(const value of card.limits.color.enum){
    const opt=add('option',color,value[0].toUpperCase()+value.slice(1))
    opt.value=value;opt.selected=value===plan.color
   }
   color.onchange=()=>{copy.color=color.value;useLocal(copy);updateControls();peek(syncLead(copy))}
   // Where and when it happened. The sender was there and the designer
   // only guessed, so the place, the hour, the weather and the picture of
   // the object are theirs to set. Nothing here needs a new design.
   const pick=(caption,options,read,write)=>{
    const el=menus[caption]=add('select',controls[caption]=add('label',details,caption))
    for(const [value,title] of options){const opt=add('option',el,title);opt.value=value;opt.selected=value===read()}
    el.onchange=()=>{
     const before=read(),prior={...copy}
     write(el.value)
     const next=show(syncLead(copy))
     if(!next||['memoryRescue','memorySearch'].includes(view.specialist)&&next.specialist!==view.specialist){
      for(const key of Object.keys(copy))if(!(key in prior))delete copy[key]
      Object.assign(copy,prior);el.value=before
      status.textContent=next?'That picture would change the rescue. Try a matching object or draw your own.':'That one doesn’t suit this game. Try another.'
      return
     }
     updateControls(next);goal.textContent=next.goal;peek(copy);status.textContent='';event('setting_changed')
    }
   }
   // These choices change who plays a role. They live in the validated
   // plan that travels in the gift. Editing one never requests a new design.
   if(copy.edition===2&&cast){
    pick('Main picture',[['painted','The painting'],['local','My edits']],()=>copy.chosenArt||'painted',value=>{
     if(value==='local')copy.chosenArt='local'
     else delete copy.chosenArt
    })
   }
   if(copy.edition===2&&card.rememberedOutfit){
    pick('What were you wearing?',[
     ['memory','Memory outfits'],['usual','Usual outfits']
    ],()=>copy.outfit||'memory',value=>{
     if(value==='usual')copy.outfit='usual'
     else delete copy.outfit
    })
   }
   if(copy.edition===2&&copy.mode==='share'&&copy.sharing){
    pick('How did you share it?',[
     ['equal/both','We split it evenly'],
     ['larger/recipient','They got more'],
     ['larger/sender','I got more'],
     ['save/recipient','I saved it for them'],
     ['save/sender','They saved it for me']
    ],()=>copy.sharing.kind+'/'+copy.sharing.who,value=>{
     const [kind,who]=value.split('/')
     copy.sharing={kind,who}
    })
   }
   if(copy.edition===2&&copy.mode==='recover'&&copy.recovery){
    pick('Who came to the rescue?',[
     ['sender','I helped them'],['recipient','They helped me'],['together','We did it together']
    ],()=>copy.chosenHelper||card.helper||copy.recovery.helper,helper=>{
     copy.recovery={...copy.recovery,helper}
     copy.chosenHelper=helper
    })
   }
   const said=word=>word[0].toUpperCase()+word.slice(1)
   if(plan.illustration&&plan.mode!=='vigil'){
    const places={original:'Game default',airport:'Airport terminal',homefire:'Home by the fire',rainstreet:'Rainy street',busstop:'Bus stop',trainhall:'Station hall',artroom:'Art room',teashop:'Tea shop',bakerycafe:'Bakery café',
     readingroom:'Reading room',snowfield:'Snowy field',parkway:'Park path',court:'Sports court',sky:'Up in the sky',city:'City street',platform:'Train platform',station:'Train station',fair:'Funfair',blossom:'Blossom trees',brook:'Brook',
     skyline:'City skyline',seaside:'Seaside town',coast:'Coast road',arcade:'Arcade',paris:'Paris',singapore:'Singapore'}
    pick('Setting',card.limits.scene.enum.map(v=>[v,places[v]||said(v)]).sort((a,b)=>a[1].localeCompare(b[1])),()=>copy.scene,v=>{
     copy.scene=v
     if(composed)copy.score={...copy.score,backdrop:v===plan.scene?plan.score.backdrop:card.backdropFor(v)}
    })
    pick('Time of day',[['natural','Daylight'],['dawn','Dawn'],['noon','Noon'],['dusk','Dusk'],['night','Night']],()=>copy.illustration.light,v=>{copy.illustration={...copy.illustration,light:v}})
    pick('Weather',[['clear','Clear'],['rain','Rain'],['snow','Snow'],['fog','Fog'],['leaves','Falling leaves'],['petals','Petals'],['stars','Starry sky']],()=>copy.illustration.sky,v=>{copy.illustration={...copy.illustration,sky:v}})
   }
   if(!composed&&plan.item!=='memento'&&!plan.sequence&&!plan.kitchen){
    const names={icecream:'Ice cream',paperplane:'Paper plane',hotdog:'Hot dog',boba:'Bubble tea',controller:'Game controller',pine:'Pine tree',skate:'Ice skate',bun:'Steamed bun',bike:'Bicycle',fries:'French fries'}
    pick('Object picture',[...new Set(card.limits.item.enum)].filter(v=>v!=='memento').map(v=>[v,names[v]||said(v)]).sort((a,b)=>a[1].localeCompare(b[1])),()=>copy.item,v=>{copy.item=v;useLocal(copy)})
   }
   const legacy=plan.challenge&&plan.mode==='catalog'&&!plan.play
   const timing=plan.challenge&&!['memoryRescue','memorySearch','knockBack'].includes(card.specialist)&&plan.mode!=='vigil'&&plan.mode!=='sequence'&&(!legacy||['reels','grill'].includes(plan.challenge.twist))
   if(timing){
    const change=(key,caption,pairs)=>{
     const el=add('select',add('label',details,caption))
     for(const [val,title] of pairs){
      const opt=add('option',el,title)
      opt.value=String(val);opt.selected=plan.challenge[key]===val
     }
     el.onchange=()=>{
      copy.challenge={...copy.challenge,[key]:key==='rounds'?Number(el.value):el.value}
      const next=show(copy)
      if(next){goal.textContent=next.goal;peek(copy)}
     }
    }
    change('pace','Pace',[['relaxed','Gentle'],['steady','Steady'],['brisk','Lively']])
    if(legacy)change('rounds','Rounds',[[2,'2 rounds'],[3,'3 rounds'],[4,'4 rounds']])
   }
   }
   updateControls()
   const row=add('div',editor,'','scene-actions')
   const use=add('button',row,'Use this game','green')
   use.type='button'
   use.onclick=()=>{
    if(!isCurrent()||!use.isConnected||flight)return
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
    if(requireReview&&!reviewed(copy)||!approveArt(copy)){
     status.textContent=retry;return
    }
    approved.accept()
    event('scene_accepted')
   }
   const close=add('button',row,'Dismiss','bare')
   close.type='button';close.onclick=()=>{reset();button.focus()}
   button.textContent=label()
   status.textContent='Your game is ready.'
   // Only the two of them can grade this. Ask, and act on the answer.
   const fit=add('div',editor,'','scene-fit')
   fit.setAttribute('role','group');fit.setAttribute('aria-label','Is this the moment?')
   editor.insertBefore(fit,row)
   add('strong',fit,'Hide the words. Is this the two of you?')
   const votes=add('div',fit,'','memory-choices'),reply=add('div',fit)
   for(const [stage,words] of [['fit_yes','That’s us'],['fit_almost','Almost'],['fit_no','Not it']]){
    const vote=add('button',votes,words)
    vote.setAttribute('aria-pressed','false')
    vote.onclick=()=>{
     if(flight||!isCurrent())return
     event(stage)
     for(const b of votes.children)b.setAttribute('aria-pressed',String(b===vote))
     reply.replaceChildren()
     if(stage==='fit_yes'){add('small',reply,'Lovely. Save it below.');use.focus();return}
     const box=add('div',reply,'','memory-answer'),miss=add('input',box)
     miss.type='text';miss.dir='auto';miss.maxLength=160
     miss.placeholder='The part that made it yours';miss.setAttribute('aria-label','What did it miss?')
     const fix=add('button',box,'Fix it','memory-use')
     const ready=()=>{fix.disabled=!/[\p{L}\p{N}]/u.test(miss.value)||/[<>]/.test(miss.value)}
     miss.oninput=ready;ready()
     add('small',box,'What did it miss? A few words are enough. They guide the next version and don’t appear in the gift.')
     fix.onclick=()=>{if(!fix.disabled&&!flight&&isCurrent())request('design',{note:miss.value.trim()})}
     miss.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();fix.click()}}
     miss.focus()
    }
   }
   if(picture)editor.insertBefore(paintBox(isCurrent,source),row)
   head.scrollIntoView?.({block:'nearest'})
  }
  // A picture of the same moment, revealed when the game is won. Only made
  // when the sender asks, and only kept when they choose it.
  // One painter per memory. It belongs to the words, so leaving this
  // page does not stop it, and the same words never paint twice at once.
  // Independent scenery artists see only this stop and its sanitized
  // blocking. A missing group is transparent. A late response is discarded
  // along with the stage request it belongs to.
  function paintDepth(plan,ask){
   if(plan?.mode!=='composed')return Promise.resolve(null)
   return Promise.all(['middle','near'].map(async plane=>{
    try{
     const result=await ask({action:'layer',play:'composed',plane,...artBrief(plan)})
     return [plane,result?.image||'']
    }catch{return [plane,'']}
   })).then(pairs=>Object.fromEntries(pairs))
  }
  function paintStage(words,kind,keeper,plan){
   const job={busy:true,note:'',slot,pending:!!proposal}
   if(kind==='sequence'&&plan?.sequence?.version===2){
    job.chapters=plan.sequence.steps.length
    job.design=JSON.stringify(plan)
   }else if(artScope(plan,words)==='stage'){
    job.stageOnly=true
    job.design=JSON.stringify(plan)
   }
   job.done=(async()=>{
    const controller=new AbortController(),deadline=setTimeout(()=>controller.abort(),kind==='composed'?165000:110000)
    try{
     const draw=body=>fetch(endpoint,{...options,method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
      body:JSON.stringify({consent:true,memory:words,...body})})
     const base=draw({action:'backdrop',play:kind,...artBrief(plan)})
     const planes=paintDepth(plan,async body=>{const r=await draw(body);return r.ok?r.json():null})
     const response=await base
     if(!response.ok){
      const info=await response.json().catch(()=>null)
      job.note=info?.reason==='unsuitable'?'The artwork missed the mark. Your game will use its illustrated scene.':info?.reason==='daily'?'Today’s paintings are all used. Your game is still playable.':info?.reason==='visitor'?'Please wait 10 minutes and try again.':info?.reason==='declined'?'This memory can’t be painted. Your game is still playable.':'The painting didn’t work this time. Try again.'
     }else{
      const src=await fitStage((await response.json())?.image,kind==='composed',await planes,plan)
      // A false answer means the words changed meanwhile, which needs no message.
      if(!src)job.note='The painting didn’t work this time. Try again.'
      else if(stageJobs.get(words)===job&&keeper.set(src,words,kind)){
       if(job.chapters||job.stageOnly)job.background=src
       event('stage_painted')
      }
     }
    }catch{job.note='The painting didn’t work this time. Try again.'}
    finally{clearTimeout(deadline);controller.abort();job.busy=false;if(!job.note&&stageJobs.get(words)===job)stageJobs.delete(words);tray(words,slot)}
   })()
   stageJobs.set(words,job);tray(words,slot)
   return job
  }
  // A game that was kept while the sender was elsewhere is painted the same way.
  function paintAfter(words,plan){
   beginArt(plan,words,true)
   const scope=artScope(plan,words)
   if(scope==='local')return
   const kind=plan.mode==='catalog'?plan.play:plan.mode
   if(stage&&usesStage(plan,kind,scope)&&!stage.get()&&!stageJobs.get(words)?.busy)paintStage(words,kind,stage,plan)
   // As in drawPlan, keep the sender's choice when the game and object
   // still match. Navigating away is not a request for a second cast.
   const have=cast?.get()
   if(cast&&castWays.includes(kind)&&castOn()&&scope!=='stage'&&!castJobs.get(words)?.busy&&
      (!have||have.way!==kind||have.object!==plan.name))paintCast(words,plan,cast,slot)
  }
  const sorry=reason=>reason==='daily'?'Today’s paintings are all used. Your game is still playable.':reason==='visitor'?'Please wait 10 minutes and try again.':reason==='declined'?'These can’t be painted. Your game is still playable.':'The painting didn’t work this time. Try again.'
  async function askPainter(words,body,ms){
   const controller=new AbortController(),deadline=setTimeout(()=>controller.abort(),ms)
   try{
    const response=await fetch(endpoint,{...options,method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({consent:true,memory:words,...body})})
    if(!response.ok)throw Object.assign(Error('refused'),{reason:(await response.json().catch(()=>null))?.reason||'failed'})
    return await response.json()
   }finally{clearTimeout(deadline)}
  }
  // One painter, one thing. A picture that fails or does not pass the check
  // is asked for once more.
  async function paintOne(words,part,tries=2){
   let why=''
   for(let attempt=0;attempt<tries;attempt++){
    try{
     const art=await cutOut((await askPainter(words,{action:'sprite',name:part.title||part.name,look:part.look,...(part.motion?{motion:part.motion}:{}),...(part.role==='part'?{slot:part.name}:{})},110000))?.image,part.role==='main')
     if(art)return {art}
    }catch(error){
     why=error.reason||why
     if(['daily','visitor','declined'].includes(error.reason))break
    }
   }
   return {why}
  }
  // The director, then one painter for each thing, all at the same time.
  function paintCast(words,plan,keeper,slot){
   const kind=plan.mode==='catalog'?plan.play:plan.mode,job={busy:true,note:'',total:0,done:0,parts:[],watch:new Set(),slot,design:JSON.stringify(plan),pending:!!proposal}
   const tell=()=>{for(const fn of job.watch)try{fn()}catch{}tray(words,slot)}
   const ask=(body,ms)=>askPainter(words,body,ms)
   job.finished=(async()=>{
    try{
     const brief=(await ask({action:'cast',play:kind,object:plan.name,...artBrief(plan)},35000))?.cast
     if(castJobs.get(words)!==job)return
     if(!brief?.main?.name)throw Error('empty')
     // Counts only. The memory and the director's brief stay off window.
     try{window.pysCast={game:kind}}catch{}
     // Fifteen pictures travel with a memory, and nearly all of them are what
     // the game is played with: its object, eight more things, the thing to
     // dodge and the game's own furniture. The place is one painting of its
     // own, so at most two more things move through it.
     const all=brief.decor||[],firsts=['hang','corner','cross','float'].map(motion=>all.find(part=>part.motion===motion)).filter(Boolean)
     const core=kind==='composed'?subjects(plan,brief):[{role:'main',...brief.main},...(brief.things||[]).slice(0,8).map(part=>({role:'thing',...part})),...(brief.bother?[{role:'bother',...brief.bother}]:[]),
      // A piece of furniture is kept under the name of its place in the game.
      ...(brief.parts||[]).slice(0,3).map(part=>({role:'part',name:part.slot,title:part.name,look:part.look}))]
     const decor=[...firsts,...all.filter(part=>!firsts.includes(part))]
      .filter(part=>kind!=='composed'||!core.some(o=>o.name.toLowerCase()===part.name.toLowerCase()))
      .slice(0,Math.min(2,15-core.length))
     const list=artScope(plan,words)==='main'?[core[0]]:[...core,...decor.map(part=>({role:'decor',...part}))]
     job.total=list.length;tell()
     let why=''
     const made=await Promise.all(list.map(async(part,j)=>{
      try{
       const made=await paintOne(words,part)
       if(made.art)return job.parts[j]={role:part.role,name:part.name,...(part.title?{title:part.title}:{}),look:part.look,...(part.motion?{motion:part.motion}:{}),art:made.art}
       why=made.why||why
      }finally{job.done++;tell()}
      return null
     }))
     let parts=made.filter(Boolean)
     if(castJobs.get(words)!==job)return
     if(parts.length){job.checking=true;tell();parts=await lookedOver(words,parts);job.checking=false}
     if(!parts.length)job.note=sorry(why)
     // A false answer means the words changed meanwhile, which needs no message.
     else if(castJobs.get(words)===job&&keeper.set({way:kind,object:plan.name,air:brief.air||'',parts},words)){job.approved=keeper.get();event('cast_painted')}
    }catch(error){job.note=sorry(error.reason)}
    finally{job.busy=false;if(!job.note&&castJobs.get(words)===job)castJobs.delete(words);tell()}
   })()
   castJobs.set(words,job);tray(words,slot)
   return job
  }
  // The pictures side by side on one sheet, each with its number, large enough
  // to be judged by eye.
  async function sheetOf(parts){
   const cols=Math.min(4,parts.length),rows=Math.ceil(parts.length/cols),T=128
   const page=document.createElement('canvas');page.width=cols*T;page.height=rows*T
   const ink=page.getContext('2d');ink.fillStyle='#ece6dc';ink.fillRect(0,0,page.width,page.height);ink.imageSmoothingEnabled=false
   await Promise.all(parts.map(async(part,j)=>{
    const im=new Image();im.src=part.art
    try{await im.decode()}catch{return}
    const x=j%cols*T,y=Math.floor(j/cols)*T,k=96/Math.max(im.naturalWidth,im.naturalHeight)
    ink.drawImage(im,x+22+(96-im.naturalWidth*k)/2,y+22+(96-im.naturalHeight*k)/2,im.naturalWidth*k,im.naturalHeight*k)
    ink.fillStyle='#2a1738';ink.fillRect(x+4,y+4,j>8?28:20,20)
    ink.fillStyle='#fff';ink.font='bold 15px sans-serif';ink.textBaseline='middle';ink.fillText(String(j+1),x+8,y+15)
   }))
   ink.strokeStyle='#cfc6b8';ink.lineWidth=1
   for(let j=1;j<cols;j++){ink.beginPath();ink.moveTo(j*T+.5,0);ink.lineTo(j*T+.5,page.height);ink.stroke()}
   for(let j=1;j<rows;j++){ink.beginPath();ink.moveTo(0,j*T+.5);ink.lineTo(page.width,j*T+.5);ink.stroke()}
   for(const q of [.92,.85,.75,.6]){const url=page.toDataURL('image/jpeg',q),at=url.indexOf(',')+1;if(url.startsWith('data:image/jpeg;base64,/9j/')&&url.length-at<=160000)return url.slice(at)}
   return ''
  }
  // Which of these pictures should be painted again. No answer means no
  // complaint: a check that fails never costs the sender their pictures.
  async function lookOver(words,parts){
   const controller=new AbortController(),deadline=setTimeout(()=>controller.abort(),24000)
   try{
    const sheet=await sheetOf(parts)
    if(!sheet)return []
    const response=await fetch(checkpoint,{...options,method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({consent:true,memory:words,names:parts.map(part=>part.title||part.name),sheet})})
    const redo=response.ok?(await response.json())?.redo:null
    return Array.isArray(redo)?redo.filter(row=>Number.isInteger(row?.n)&&row.n>=1&&row.n<=parts.length):[]
   }catch{return []}finally{clearTimeout(deadline)}
  }
  // Every picture is looked at once more, all together, before the game gets
  // them. One that does not pass is painted again and looked at again. If it
  // still does not pass it is left out, and the library picture stays.
  async function lookedOver(words,parts){
   const first=await lookOver(words,parts)
   try{window.pysCast={...window.pysCast,checked:parts.length,redo:first.length}}catch{}
   if(!first.length)return parts
   event('cast_redo')
   const again=first.map(row=>parts[row.n-1]),fresh=new Map()
   // More than half failing says more about the check than about the painters.
   if(again.length>Math.max(3,parts.length/2))return parts
   await Promise.all(again.map(async part=>{const made=await paintOne(words,part);if(made.art)fresh.set(part,{...part,art:made.art})}))
   const redone=again.filter(part=>fresh.has(part)).map(part=>fresh.get(part))
   const second=redone.length?await lookOver(words,redone):[]
   const out=new Set(second.map(row=>redone[row.n-1]))
   try{window.pysCast={...window.pysCast,dropped:again.length-redone.length+out.size}}catch{}
   return parts.map(part=>!again.includes(part)?part:fresh.has(part)&&!out.has(fresh.get(part))?fresh.get(part):null).filter(Boolean)
  }
  // Judge the actual composition in a single request. All of the views use
  // the same scene. We skip the check if someone moves on, changes the
  // memory, edits the design or replaces one of its pictures.
  async function lookAtGame(words,keeper,plan,job,active,changed){
   try{
    const chapters=job.chapters||0,backgroundOnly=chapters||job.stageOnly
    if(plan.chosenArt||!reviewGame||(!backgroundOnly&&!job.approved)||job.reviewed||!active())return
    const placing=stageJobs.get(words)
    if(placing?.busy)await placing.done
    const have=backgroundOnly?null:job.approved,place=stage?.get()||''
    const current=()=>active()&&!flight&&eligibility()&&input.value.trim()===words&&
     !editor.querySelector('.scene-fit [aria-pressed="true"]')&&
     !castJobs.get(words)?.busy&&!stageJobs.get(words)?.busy&&
     (backgroundOnly?!!place&&job.background===place&&!keeper?.get():keeper.get()===have)&&
     (stage?.get()||'')===place&&JSON.stringify(plan)===job.design
    if(!current()||job.reviewed||(!backgroundOnly&&!have.parts.length))return
    job.reviewed=true
    // Give the preview a paint turn. reviewGame waits for each picture.
    await new Promise(resolve=>setTimeout(resolve,80))
    if(!current())return
    const page=await reviewGame(plan,words,have,place)
    if(!page||!current())return
    let frame=''
    for(const q of [.83,.71,.56,.42]){
     const url=page.toDataURL('image/jpeg',q),at=url.indexOf(',')+1
     if(url.startsWith('data:image/jpeg;base64,/9j/')&&url.length-at<=160000){frame=url.slice(at);break}
    }
    if(!frame||!current())return
    const controller=new AbortController(),deadline=setTimeout(()=>controller.abort(),24000)
    let verdict
    try{
     const names=chapters?plan.sequence.steps.map(q=>q.item):job.stageOnly?[plan.item]:have.parts.map(part=>part.title||part.name)
     const response=await fetch(reviewpoint,{...options,method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
       body:JSON.stringify({consent:true,memory:words,names,frame,layout:plan.mode==='composed'?'actions'+plan.score.beats.length:chapters?'steps'+chapters:'three'})})
     if(response.ok)verdict=await response.json()
    }finally{clearTimeout(deadline)}
    if(!current())return
    if(!['pass','fail'].includes(verdict?.status)||!Array.isArray(verdict.repairs)||!Array.isArray(verdict.reasons)){
     event('game_review_unavailable');return
    }
    event(verdict.status==='pass'?'game_review_good':'game_review_weak')
    if(verdict.status==='pass')return
    // An artist cannot fix the wrong action or place. Ask which detail to
    // preserve, and leave the story and every hand edit with its author.
    const concern=verdict.reasons[0]
    const hints={
     place:'Is the setting right? You can change it under Edit the details.',
     actor:'Is the right person or pet doing it?',
     item:'Does the important object look right?',
     count:'Does it happen the right number of times?',
     ending:'Does the ending feel like the one you remember?',
     emotion:'Does the ending capture how it felt?',
     interaction:'Does playing it feel like what happened?',
     event:'Can you tell what happened without reading the words?',
     progression:'Do the actions happen in the order you remember?',
     action:'Are you doing the thing that made this moment yours?'
    }
    if(Object.hasOwn(hints,concern)){
     const fit=editor.querySelector('.scene-fit strong')
     if(fit)fit.textContent=hints[concern]
    }
    if(backgroundOnly||(verdict.contradiction&&concern!=='item'))return
    // Only an enumerated issue can modify an existing painter's brief.
    // One draw per requested piece, three at most, with no review loop.
    const fixes={shape:'Clear silhouette.',contrast:'Bold rim and contrast.',cutout:'Clean unbroken edge.',style:'Chunky pixel shading.'}
    const targets=new Map()
    for(const row of verdict.repairs){
     const at=row?.n-1,part=have.parts[at]
     if(!Number.isInteger(row?.n)||!part?.look||!Object.hasOwn(fixes,row.why)||targets.has(at))continue
     const cue=fixes[row.why],look=part.look.slice(0,119-cue.length).trimEnd()+' '+cue
     targets.set(at,{...part,look})
     if(targets.size===3)break
    }
    if(!targets.size||!current())return
    const fresh=new Map()
    await Promise.all([...targets].map(async([at,part])=>{
     const {art}=await paintOne(words,part,1)
     if(art&&art!==part.art)fresh.set(at,art)
    }))
    if(!fresh.size||!current())return
    // Never clip a later part to make room for a revision.
    const parts=have.parts.slice()
    let room=45000-parts.reduce((n,p)=>n+p.art.length,0),accepted=0
    for(const at of targets.keys()){
     const art=fresh.get(at),extra=art?.length-parts[at].art.length
     if(!art||art.length>6000||extra>room)continue
     room-=extra;parts[at]={...parts[at],art};accepted++
    }
    if(accepted&&keeper.set({...have,parts},words)){
     event('game_repainted');changed();peek({...plan})
    }
   }catch{ /* Reviews never block play or discard a working game. */ }
  }
  // A painter returns its object alone on one flat colour. Take that colour
  // away from the edges inwards, check that what is left is one object and
  // not a scene, and keep it as a small pixel picture with a dark outline.
  // Anything else is thrown out, and the library picture stays.
  async function cutOut(image,large=false){
   if(typeof image!=='string'||!/^(?:iVBOR|\/9j\/)/.test(image))return ''
   const im=new Image();im.src='data:image/'+(image.startsWith('iVBOR')?'png':'jpeg')+';base64,'+image
   try{await im.decode()}catch{return ''}
   const N=320,page=document.createElement('canvas');page.width=page.height=N
   const ink=page.getContext('2d',{willReadFrequently:true});ink.imageSmoothingQuality='high'
   const fit=N/Math.max(im.naturalWidth,im.naturalHeight)
   ink.drawImage(im,(N-im.naturalWidth*fit)/2,(N-im.naturalHeight*fit)/2,im.naturalWidth*fit,im.naturalHeight*fit)
   const shot=ink.getImageData(0,0,N,N),px=shot.data,gone=new Uint8Array(N*N)
   let clear=0
   for(let i=0;i<N*N;i++)if(px[i*4+3]<128){gone[i]=1;clear++}
   if(clear<N*N*.08){
    const edge=[]
    for(let i=0;i<N;i++)edge.push(i,(N-1)*N+i,i*N,i*N+N-1)
    const mid=k=>{const v=edge.map(i=>px[i*4+k]).sort((a,b)=>a-b);return v[v.length>>1]},bg=[mid(0),mid(1),mid(2)]
    const far=i=>(px[i*4]-bg[0])**2+(px[i*4+1]-bg[1])**2+(px[i*4+2]-bg[2])**2
    // A strong background colour is a key: its darker and lighter shades (a
    // shadow, a gradient) go with it. A white or grey one only goes as it is.
    const tone=(r,g,b)=>{const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo;return [d?(60*(hi===r?(g-b)/d+6:hi===g?(b-r)/d+2:(r-g)/d+4))%360:0,hi?d/hi:0,hi]}
    const [hue,strength]=tone(...bg),keyed=strength>.6
    const shade=i=>{const [h,s,v]=tone(px[i*4],px[i*4+1],px[i*4+2]),turn=Math.abs(h-hue);return s>.72&&v>70&&Math.min(turn,360-turn)<18}
    const back=i=>far(i)<4900||keyed&&shade(i)
    const stack=edge.filter(back)
    // A picture whose edges are not one colour is a scene, not a sprite.
    if(stack.length<edge.length*.86)return ''
    for(const i of stack)gone[i]=1
    while(stack.length){
     const i=stack.pop(),x=i%N
     for(const j of [x?i-1:-1,x<N-1?i+1:-1,i-N,i+N])if(j>=0&&j<N*N&&!gone[j]&&back(j)){gone[j]=1;stack.push(j)}
    }
    if(keyed){
     // The same colour inside a handle or a ring, and the tinted rim it leaves.
     for(let i=0;i<N*N;i++)if(!gone[i]&&(far(i)<2000||shade(i)))gone[i]=1
     const rim=[]
     for(let i=0;i<N*N;i++)if(!gone[i]&&far(i)<13000){const x=i%N;if(x&&gone[i-1]||x<N-1&&gone[i+1]||gone[i-N]||gone[i+N])rim.push(i)}
     for(const i of rim)gone[i]=1
    }
   }
   let x0=N,y0=N,x1=-1,y1=-1,area=0
   for(let i=0;i<N*N;i++)if(!gone[i]){const x=i%N,y=(i-x)/N;area++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
   const w=x1-x0+1,h=y1-y0+1
   if(area<N*N*.03||area>N*N*.88||w<N*.12||h<N*.12)return ''
   for(let i=0;i<N*N;i++)px[i*4+3]=gone[i]?0:255
   ink.putImageData(shot,0,0)
   // The memory's own object is drawn largest in the games, so it keeps more pixels.
   // Fifteen pictures travel with a memory in 45,000 characters, so each one
   // takes the largest size that fits its share.
   for(const size of large?[128,112,96,80,64,48,40,32]:[96,80,64,48,40,32]){
    const small=document.createElement('canvas');small.width=small.height=size
    const pen=small.getContext('2d',{willReadFrequently:true});pen.imageSmoothingQuality='high'
    const inner=size-2,k=inner/Math.max(w,h)
    pen.drawImage(page,x0,y0,w,h,1+(inner-w*k)/2,1+(inner-h*k)/2,w*k,h*k)
    const grid=pen.getImageData(0,0,size,size),q=grid.data,solid=i=>i>=0&&i<size*size&&q[i*4+3]===255
    for(let i=0;i<q.length;i+=4){
     if(q[i+3]<140)q[i]=q[i+1]=q[i+2]=q[i+3]=0
     else{q[i+3]=255;for(let c=0;c<3;c++)q[i+c]=Math.round(q[i+c]/17)*17}
    }
    const ring=[]
    for(let i=0;i<size*size;i++)if(!solid(i)){const x=i%size;if(x&&solid(i-1)||x<size-1&&solid(i+1)||solid(i-size)||solid(i+size))ring.push(i)}
    for(const i of ring){q[i*4]=54;q[i*4+1]=28;q[i*4+2]=54;q[i*4+3]=255}
    pen.putImageData(grid,0,0)
    const url=await palettePNG(q,size)||small.toDataURL('image/png')
    if(url.startsWith('data:image/png;base64,iVBOR')&&url.length<=(large?5200:2800))return url
   }
   return ''
  }
  // Pixel art has few colours. Written as a PNG with a palette it is a third
  // of the size of what the canvas writes, so a picture keeps twice the
  // pixels in the same room. The 63 commonest colours stay and the rest take
  // the nearest of them, which also cleans the edges. A browser that cannot
  // compress gets the canvas PNG, and with it a smaller picture.
  let crcs
  async function palettePNG(q,size){
   if(typeof CompressionStream==='undefined')return ''
   try{
    const count=new Map()
    for(let i=0;i<q.length;i+=4)if(q[i+3]){const key=q[i]<<16|q[i+1]<<8|q[i+2];count.set(key,(count.get(key)||0)+1)}
    const pal=[...count].sort((a,b)=>b[1]-a[1]).slice(0,63).map(([key])=>key),near=new Map()
    const index=key=>{
     let at=near.get(key)
     if(at===undefined){let best=Infinity;for(let j=0;j<pal.length;j++){const p=pal[j],d=((p>>16)-(key>>16))**2+((p>>8&255)-(key>>8&255))**2+((p&255)-(key&255))**2;if(d<best){best=d;at=j}}near.set(key,at)}
     return at
    }
    const rows=new Uint8Array((size+1)*size)
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=(y*size+x)*4;rows[y*(size+1)+1+x]=q[i+3]?index(q[i]<<16|q[i+1]<<8|q[i+2])+1:0}
    const packed=new Uint8Array(await new Response(new Blob([rows]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer())
    if(!crcs){crcs=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^c>>>1:c>>>1;crcs[n]=c>>>0}}
    const out=[137,80,78,71,13,10,26,10]
    const chunk=(name,data)=>{
     const body=[...name].map(ch=>ch.charCodeAt(0)).concat(Array.from(data))
     let c=0xffffffff;for(const b of body)c=crcs[(c^b)&255]^c>>>8
     c=(c^0xffffffff)>>>0
     out.push(data.length>>>24,data.length>>>16&255,data.length>>>8&255,data.length&255,...body,c>>>24,c>>>16&255,c>>>8&255,c&255)
    }
    chunk('IHDR',[0,0,size>>8,size&255,0,0,size>>8,size&255,8,3,0,0,0])
    chunk('PLTE',[0,0,0,...pal.flatMap(p=>[p>>16,p>>8&255,p&255])])
    chunk('tRNS',[0])
    chunk('IDAT',packed)
    chunk('IEND',[])
    let text='';for(let i=0;i<out.length;i+=8000)text+=String.fromCharCode(...out.slice(i,i+8000))
    return 'data:image/png;base64,'+btoa(text)
   }catch{return ''}
  }
  // One line at the bottom of the page says what is still being painted for
  // which memory, wherever the sender has gone on to.
  function tray(words,slot){
   if(typeof document==='undefined'||!document.body)return
   const row=[...trayRows].find(r=>r.jobs===jobs&&r.words===words)||{jobs,words}
   row.slot=slot;row.at=Date.now()
   trayRows.add(row)
   refreshTray()
  }
  // Only a progress update changes a reminder's timestamp. The timer must
  // never renew it, or a completed job will retain the memory until tab close.
  function refreshTray(){
   let bar=document.querySelector('.scene-tray')
   if(!bar){bar=document.createElement('div');bar.className='scene-tray';bar.setAttribute('role','status');document.body.append(bar)}
   bar.replaceChildren()
   for(const row of trayRows){
    const key=row.words,{stageJobs,castJobs,designJobs}=row.jobs
    const game=designJobs.get(key),place=stageJobs.get(key),things=castJobs.get(key),busy=game?.busy||place?.busy||things?.busy,stuck=!busy&&game?.note
    if(!busy&&Date.now()-row.at>(stuck?45000:6500)){
     trayRows.delete(row)
     stageJobs.delete(key);castJobs.delete(key);designJobs.delete(key)
     continue
    }
    const link=add('a',bar,'',busy?'busy':stuck?'ask':'done');link.href='#create/'+(row.slot+1)
    add('b',link,'Memory '+(row.slot+1))
    add('span',link,busy?[game?.busy?'making the game':'',place?.busy?'painting the place':'',things?.busy?things.checking?'checking the pictures':things.total?things.done+' of '+things.total+' things':'choosing what to paint':''].filter(Boolean).join(' · '):stuck?game.note+'. Tap to go back.':'ready')
   }
   bar.hidden=!bar.childElementCount
   clearTimeout(trayTimer)
   if(bar.childElementCount)trayTimer=setTimeout(refreshTray,7000)
  }
  // The painter returns a large picture. The gift keeps it at the size the
  // game is drawn, as a JPEG small enough to travel like a photo.
  async function fitStage(image,composed=false,layers=null,plan=null,allPlanes=false){
   if(typeof image!=='string'||!image.startsWith('/9j/'))return ''
   const im=new Image();im.src='data:image/jpeg;base64,'+image
   try{await im.decode()}catch{return ''}
   const tall=Math.min(im.naturalHeight,Math.round(im.naturalWidth*.6)),top=Math.round((im.naturalHeight-tall)/2)
   // An empty image can still be valid JPEG. Check the actual crop before
   // storing it or using it in a gift. The generated scene can stand alone.
   if(composed){
    const sample=document.createElement('canvas');sample.width=16;sample.height=10
    const ctx=sample.getContext('2d')
    if(ctx?.getImageData){
     ctx.drawImage(im,0,top,im.naturalWidth,tall,0,0,16,10)
     if(!visibleMemoryStage(ctx.getImageData(0,0,16,10).data))return ''
    }
   }
   const page=document.createElement('canvas');page.width=900;page.height=540
   const ink=page.getContext('2d');ink.imageSmoothingQuality='high';ink.drawImage(im,0,top,im.naturalWidth,tall,0,0,900,540)
   if(composed&&layers&&(layers.middle||layers.near)){
    try{
     const atlas=await memoryAtlas(page,layers,artBrief(plan).framing)
     if(atlas)return atlas
    }catch{} // Keep the approved distant view if a layer cannot be decoded.
   }
   if(allPlanes)return ''
   for(const q of [.91,.86,.8,.72,.64,.55,.45]){const url=page.toDataURL('image/jpeg',q);if(url.length<=146691&&(typeof FlightLinks==='undefined'||FlightLinks.validPhoto?.(url)))return url}
   return ''
  }
  function paintBox(isCurrent,source){
   const box=add('div',editor,'','scene-fit scene-picture')
   box.setAttribute('role','group');box.setAttribute('aria-label','Paint this moment')
   add('strong',box,'Paint this moment')
   add('small',box,'Turn what happened into a picture. They see it after they win this game.')
   const line=add('div',box,'','memory-answer'),looks=add('input',line)
   looks.type='text';looks.dir='auto';looks.maxLength=140
   looks.placeholder='I have short black hair. You wear glasses.'
   looks.setAttribute('aria-label','What do you two look like? Optional')
   try{looks.value=sessionStorage.getItem('pys-looks')||''}catch{}
   const go=add('button',line,'Paint it','memory-use')
   add('small',box,'What do you two look like? Optional, but it helps them see themselves.')
   const say=add('div',box);say.setAttribute('role','status')
   const frame=add('div',box)
   go.onclick=async()=>{
    if(flight){if(go.dataset.busy)cancel();return}
    if(!isCurrent())return
    if(/[<>]/.test(looks.value)){say.textContent='Please leave out < and >.';return}
    const controller=flight=new AbortController(),deadline=setTimeout(()=>controller.abort(),100000)
    const live=()=>flight===controller&&isCurrent()&&box.isConnected
    const timers=[[14000,'Drawing the two of you…'],[34000,'Adding the last details…']].map(([ms,x])=>setTimeout(()=>{if(live())say.textContent=x},ms))
    go.dataset.busy='1';go.textContent='Cancel';say.textContent='Painting. This takes about 40 seconds…'
    button.disabled=polish.disabled=suggest.disabled=true
    try{sessionStorage.setItem('pys-looks',looks.value.trim())}catch{}
    try{
     const response=await fetch(endpoint,{...options,method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
      body:JSON.stringify({consent:true,action:'paint',memory:source.trim(),...(looks.value.trim()?{looks:looks.value.trim()}:{})})})
     if(!live())return
     if(!response.ok){
      const info=await response.json().catch(()=>null)
      say.textContent=info?.reason==='daily'?'Today’s pictures are all used. Your game still works without one.':info?.reason==='visitor'?'Please wait 10 minutes and try again.':
       info?.reason==='declined'?'The painter can’t draw this one. You can add a photo instead.':'The picture didn’t work this time. Please try again.'
      return
     }
     const {image}=await response.json()
     const raw=atob(image),bytes=new Uint8Array(raw.length)
     for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
     const src=await picture.prepare(new Blob([bytes],{type:'image/jpeg'}))
     if(!live())return
     event('paint_ready');say.textContent='';frame.replaceChildren()
     const img=add('img',frame);img.src=src;img.alt='Picture of this memory'
     const row=add('div',frame,'','memory-choices')
     const keep=add('button',row,picture.has()?'Use it instead of my photo':'Put it in the gift','memory-use')
     keep.onclick=()=>{
      if(!isCurrent())return
      picture.use(src);event('paint_kept');row.remove()
      say.textContent='Saved. They’ll see it after this game. You can remove it under the memory photo.'
     }
     add('small',frame,'Check it first. The picture is generated from your words, so a detail can be wrong.')
    }catch{if(live())say.textContent='The picture didn’t work this time. Please try again.'}
    finally{
     clearTimeout(deadline);timers.forEach(clearTimeout)
     delete go.dataset.busy;go.textContent=frame.childElementCount?'Paint another':'Paint it'
     if(flight===controller){flight=null;unlock()}
     else if(box.isConnected&&!frame.childElementCount)say.textContent=''
    }
   }
   looks.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(!flight)go.click()}}
   return box
  }
  // All three customer paths use the same fresh artwork and the same
  // caption-free review. Never reuse the saved draft, a personal image or
  // the previous version's check. Repainting requires another check.
  async function verifiedArt(plan,words,controller,active,inform){
   const stop=reason=>{throw Object.assign(Error('review'),{reason})}
   if(!reviewGenerated)stop('quality')
   const ask=async(url,body)=>{
    if(!active())stop('canceled')
    const response=await fetch(url,{...options,method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
     body:JSON.stringify({consent:true,memory:words,...body})})
    const result=await response.json().catch(()=>null)
    if(!active())stop('canceled')
    if(!response.ok||!result)stop(result?.reason||'provider')
    return result
   }
   const brief={play:plan.mode,...artBrief(plan)}
   const draw=async body=>(await ask(endpoint,body)).image
   async function scenery(){
    const plane=name=>draw({action:'layer',plane:name,...brief})
    const [base,middle,near]=await Promise.all([draw({action:'backdrop',...brief}),plane('middle'),plane('near')])
    const layers={middle,near}
    for(let pass=0;pass<2;pass++){
     const src=await fitStage(base,true,layers,plan,true)
     if(src){
      const image=new Image();image.src=src
      try{await image.decode()}catch{stop('quality')}
      const parsed=memoryPlanes(image)
      if(parsed?.middle&&parsed.near)return src
      if(!pass)await Promise.all(['middle','near'].map(async name=>{if(!parsed?.[name])layers[name]=await plane(name)}))
     }else if(!pass)[layers.middle,layers.near]=await Promise.all([plane('middle'),plane('near')])
    }
    stop('quality')
   }
   const names=plan.score.objects.map(o=>o.name)
   const sprite=async part=>{
    const image=await draw({action:'sprite',name:part.name,look:part.look})
    const art=await cutOut(image,part.role==='main')
    return {...part,art}
   }
   async function checked(parts){
    if(parts.some(p=>!p.art))stop('quality')
    const sheet=await sheetOf(parts)
    if(!sheet)stop('quality')
    const {redo}=await ask(checkpoint,{names,sheet})
    if(!Array.isArray(redo)||redo.some(row=>!Number.isInteger(row?.n)||row.n<1||row.n>parts.length))stop('quality')
    return redo
   }
   async function objects(){
    const {cast}=await ask(endpoint,{action:'cast',object:plan.name,...brief})
    if(!cast?.main?.name||!cast.main.look)stop('quality')
    let parts=await Promise.all(subjects(plan,cast).map(sprite))
    // Reject incomplete cut-outs. Give each missing object a second draw.
    if(parts.some(p=>!p.art))parts=await Promise.all(parts.map(p=>p.art?p:sprite(p)))
    const redo=await checked(parts)
    if(redo.length){
     event('cast_redo')
     parts=await Promise.all(parts.map((part,i)=>redo.some(r=>r.n===i+1)?sprite(part):part))
     if((await checked(parts)).length)stop('quality')
    }
    return {of:words,way:plan.mode,object:plan.name,air:cast.air||'',parts}
   }
   inform('Painting the background, middle distance, foreground and objects…')
   const [stage,cast]=await Promise.all([scenery(),objects()])
   const fixes={shape:'Clear silhouette.',contrast:'Bold rim and contrast.',cutout:'Clean unbroken edge.',style:'Chunky pixel shading.'}
   for(let pass=0;pass<2;pass++){
    if(!active())stop('canceled')
    inform('Checking every action and the ending with the captions hidden…')
    const sheet=await reviewGenerated(plan,words,cast,stage)
    if(!sheet)stop('quality')
    let frame=''
    for(const q of [.83,.71,.56,.42]){
     const url=sheet.toDataURL('image/jpeg',q)
     if(url.startsWith('data:image/jpeg;base64,/9j/')&&url.length-23<=160000){frame=url.slice(23);break}
    }
    if(!frame)stop('quality')
    const verdict=await ask(reviewpoint,{names,frame,layout:'actions'+plan.score.beats.length})
    const {status,repairs,score,contradiction,reasons}=verdict
    if(!Array.isArray(repairs)||!Array.isArray(reasons)||!Number.isFinite(score)||score<0||score>100)stop('quality')
    if(status==='pass'&&score>=85&&contradiction===false&&!repairs.length&&!reasons.length){
     event('game_review_good')
     return {stage,cast}
    }
    event('game_review_weak')
    if(pass||status!=='fail'||!repairs.length||contradiction&&reasons[0]!=='item'||repairs.some(row=>
     !Number.isInteger(row?.n)||!cast.parts[row.n-1]||!Object.hasOwn(fixes,row.why)))stop('quality')
    inform('Repainting the objects that need more detail…')
    cast.parts=await Promise.all(cast.parts.map((part,i)=>{
     const redo=repairs.find(r=>r.n===i+1)
     if(!redo)return part
     const cue=fixes[redo.why]
     return sprite({...part,look:part.look.slice(0,119-cue.length).trimEnd()+' '+cue})
    }))
    if((await checked(cast.parts)).length)stop('quality')
    event('game_repainted')
   }
   stop('quality')
  }
  // A first try has no draft. Paint the stage and each interactive object in
  // parallel. "Play now" always starts the same game with the art ready so far.
  async function tryArt(plan,words,signal,current){
   const kind=plan.mode==='catalog'?plan.play:plan.mode
   // A procedural camera scene owns every pixel of the subject and its
   // setting. A second painter could duplicate the subjects in the shot.
   const scope=artScope(plan,words)
   if(scope==='local')return {}
   const onlyPlace=scope==='stage'
   const place=usesStage(plan,kind,scope),subject=castWays.includes(kind)&&kind!=='vigil'&&!onlyPlace
   const art={}
   if(!castOn()||(!place&&!subject)||signal.aborted||!current())return art
   const controller=new AbortController()
   let release
   const skip=new Promise(r=>{release=r})
   function finish(){controller.abort();release()}
   const active=()=>!controller.signal.aborted&&current()
   const timer=setTimeout(finish,kind==='composed'?165000:26000)
   signal.addEventListener('abort',finish,{once:true})
   const hint=add('div',result,'','memory-options')
   const heading=add('strong',hint,plan.title)
   heading.dir='auto'
   const now=add('button',hint,'Play now','memory-use')
   now.onclick=finish
   status.textContent=place?'Painting your scene in layers… Play now or wait for the artwork.':'Drawing the main object… You can play now or wait for the artwork.'
   const ask=async (url,data)=>{
    if(!active())return
    const response=await fetch(url,{...options,method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
     body:JSON.stringify({consent:true,memory:words,...data})})
    if(!response.ok||!active())return
    return response.json()
   }
   const scene=async()=>{
    if(!place)return
    const [reply,layers]=await Promise.all([
     ask(endpoint,{action:'backdrop',play:kind,...artBrief(plan)}),
     paintDepth(plan,body=>ask(endpoint,body))
    ])
    if(!active()||!reply?.image)return
    const stage=await fitStage(reply.image,kind==='composed',layers,plan)
    if(stage&&active())art.stage=stage
   }
   const piece=async()=>{
    if(!subject)return
    const brief=(await ask(endpoint,{action:'cast',object:plan.name,play:kind,...artBrief(plan)}))?.cast
    const main=brief?.main
    if(!active()||!main?.name||!main.look)return
    const list=kind==='composed'?subjects(plan,brief):[{role:'main',name:main.name,look:main.look}]
    const painted=await Promise.allSettled(list.map(async part=>{
     const reply=await ask(endpoint,{action:'sprite',name:part.name,look:part.look})
     if(!reply?.image||!active())return
     const image=await cutOut(reply.image,part.role==='main')
     if(image&&image.length<=6000&&active())return {...part,art:image}
    }))
    const parts=painted.flatMap(r=>r.status==='fulfilled'&&r.value?[r.value]:[])
    if(!parts.length||!active())return
    const sheet=await sheetOf(parts)
    if(!sheet||!active())return
    const report=await ask(checkpoint,{names:parts.map(part=>part.name),sheet})
    if(!active()||!Array.isArray(report?.redo)||!report.redo.every(r=>Number.isInteger(r?.n)&&r.n>0&&r.n<=parts.length))return
    const kept=parts.filter((_,i)=>!report.redo.some(r=>r.n===i+1))
    if(kept.length)art.cast={way:kind,object:plan.name,air:brief.air||'',parts:kept}
   }
   try{
    await Promise.race([skip,Promise.allSettled([scene(),piece()])])
    return art
   }finally{
    clearTimeout(timer);signal.removeEventListener('abort',finish);finish();hint.remove()
    if(current())status.textContent=''
   }
  }
  async function request(action,extra){
   if(flight){
    cancel()
    result.replaceChildren()
    status.textContent='Canceled. Your words are unchanged.'
    return
   }
   if(!eligibility()){status.textContent='Add or discard your open notes first.';return}
   const source=input.value,memory=source.trim()
   if(!/[\p{L}\p{N}]/u.test(memory)||memory.length<2){wrong();input.focus();return}
   const design=action==='design',payload={consent:true,memory}
   if(design&&designJobs.get(memory)?.busy){status.textContent='Still making this game. It will appear here when it is ready.';return}
   if(!design)payload.action=action
   else{
    if(focus&&memory.includes(focus))payload.focus=focus
    const used=avoid()
    if(used.length)payload.avoid=used
    if(mood?.get())payload.mood=mood.get()
    if(answeredWords===memory)payload.asked=true
   }
   const restore=extra?[...result.childNodes]:[]
   if(extra)Object.assign(payload,extra)
   const recover=()=>{result.replaceChildren(...restore);result.querySelector('.memory-answer input')?.focus()}
   const token=version,controller=flight=new AbortController()
   const live=()=>flight===controller&&token===version&&eligibility()&&source===input.value
   const timers=[]
   let stuck=false
   function later(ms,message){timers.push(setTimeout(()=>{if(live())status.textContent=message},ms))}
   let deadline=setTimeout(()=>controller.abort(),design?225000:27000)
   // A game being designed is finished after the sender has gone on to the
   // next memory, and kept for this one. Everything else stops with the page.
   const away=design&&keep&&!extra?{busy:true,note:'',slot}:null
   const gone=()=>away&&!panel.isConnected&&flight===controller&&token===version&&!controller.signal.aborted
   const watcher=new MutationObserver(()=>{
    if(panel.isConnected)return
    if(gone()){if(!designJobs.get(memory)?.busy){designJobs.set(memory,away);tray(memory,slot)}}
    else controller.abort()
   })
   watcher.observe(document.body,{childList:true,subtree:true})
   priority.inert=true
   panel.setAttribute('aria-busy','true')
   editor.inert=true
   polish.disabled=suggest.disabled=true
   result.replaceChildren()
   if(design){
    event('scene_request');progress(true);button.textContent='Cancel'
    status.textContent='Finding the details that make this memory yours…'
    later(6500,'Building the scene and choosing your challenge…')
    later(14500,'Working on the controls and pixel art…')
    later(23000,'Checking the challenge and the ending…')
    later(34500,'Making sure the two of you would recognize it…')
    later(50000,'Still working on your game. Your words are unchanged.')
    later(95000,'This one is taking longer. You can keep waiting or cancel.')
   }else{
    button.disabled=true
    const row=add('div',result,'','memory-options')
    add('span',row,action==='polish'?'Writing…':'Finding details to ask about…')
    add('button',row,'Cancel','memory-dismiss').onclick=()=>{if(live()){cancel();recover()}}
    status.textContent=''
   }
   const keepAway=(data,art)=>{
    if(!gone())return
    if(data?.plan&&(!requireReview||reviewed(data.plan)&&art)&&keep(data.plan,memory,art)){
     away.accepted=data.plan
     event('scene_ready');event('scene_kept_away')
     if(!requireReview)paintAfter(memory,data.plan)
    }
    else away.note=data?.question?'needs one more detail':'could not be made'
   }
   let named=false
   try{
    const response=await fetch(endpoint,{...options,method:'POST',headers:{'Content-Type':'application/json'},
     body:JSON.stringify(payload),signal:controller.signal})
    if(gone()&&(!requireReview||!response.ok)){
     keepAway(response.ok?await response.json().catch(()=>null):null)
     return
    }
    if(!live()&&!gone())return
    if(response.status===429){
     const info=await response.json().catch(()=>null)
     if(!live())return
     const reason=info?.reason,reset=info?.resetAt
     const when=Number.isFinite(reset)&&reset>Date.now()&&reset-Date.now()<=86500000
      ?new Date(reset).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):''
     const message=reason==='daily'?'Today’s limit has been reached. '+(when?'Try again at '+when+' local time.':'Try again after midnight UTC.')
      :reason==='visitor'?'Too many requests from this network. '+(when?'Try again at '+when+' local time.':'Try again in 10 minutes.')
      :'The workshop is busy. Please try again later.'
     status.textContent=message+' Your words are unchanged.'
     if(design){event('scene_fallback');event(reason==='daily'?'fall_daily':reason==='visitor'?'fall_visitor':'fall_busy');stuck=true}
     return
    }
    if(response.status===422){
     status.textContent=design?'Add a concrete detail about what happened, then try again.':'Try a little more context or keep your original wording.'
     if(design)event('scene_detail')
     return
    }
    if(!response.ok){
     // Say which kind of failure it was, so the funnel can tell them apart.
     const why=design?(await response.json().catch(()=>null))?.reason:''
     if(design&&live()){
      named=true;event(why==='timeout'?'fall_timeout':why==='provider'?'fall_provider':'fall_error')
      if(requireReview&&['quality','invalid','provider_busy'].includes(why))throw Object.assign(Error('review'),{reason:why})
     }
     throw Error()
    }
    const data=await response.json()
    if(controller.signal.aborted)throw Error('aborted')
    if(design&&requireReview&&!data?.question){
     const active=()=>!controller.signal.aborted&&(live()||gone())
     if(!active())return
     if(!approvedResponse(response,data?.plan))throw Object.assign(Error('review'),{reason:'quality'})
     clearTimeout(deadline);timers.forEach(clearTimeout)
     deadline=setTimeout(()=>controller.abort(),360000)
     const art=await verifiedArt(data.plan,memory,controller,active,note=>{if(live())status.textContent=note})
     if(!active())return
     const plan={...data.plan,visualReview:true}
     if(gone()){keepAway({plan},art);return}
     const card=show(plan)
     if(!card)throw Object.assign(Error('review'),{reason:'quality'})
     event('scene_ready')
     if(trial){status.textContent='';card.accept(art)}
     else{designed=true;drawPlan(plan,token,source,art)}
     return
    }
    // The writer may have gone on between the headers and the final byte.
    if(gone()){keepAway(data);return}
    if(!live())return
    status.textContent=''
    if(!design){
     result.replaceChildren()
     writing(action,data,source)
     return
    }
    if(typeof data?.question==='string'&&data.question.trim()&&data.question.length<=120&&!/[<>]/.test(data.question)){
     askFirst(data.question,data.ideas,source);event('scene_detail');return
    }
    if(requireReview)throw Object.assign(Error('review'),{reason:'quality'})
    const received=data.plan&&show(data.plan)
    if(!received){
     status.textContent='This preview couldn’t load. Please try again. Your words are unchanged.'
     event('scene_fallback');event('fall_invalid');stuck=true;return
    }
    event('scene_ready')
    if(trial){
     timers.forEach(clearTimeout);clearTimeout(deadline)
     const art=await tryArt(data.plan,memory,controller.signal,live).catch(()=>({}))
     if(live()&&!controller.signal.aborted)received.accept(art)
     return
    }
    designed=true;drawPlan(data.plan,token,source)
   }catch(error){
    if(live()){
     const why=error?.reason
     if(design){event('scene_fallback');if(!named)event(controller.signal.aborted?'fall_timeout':why?'fall_invalid':'fall_network');stuck=true}
     status.textContent=!design?'Writing help is unavailable right now. Keep editing or try again.':
      why==='daily'?'Today’s limit has been reached. Your memory is unchanged. Try again after midnight UTC.':
      why==='visitor'?'Please try again in 10 minutes. Your words are still here.':
      why==='provider_busy'?'The workshop is busy. Your words are still here. Try again in a few minutes.':
      ['quality','invalid','unsuitable'].includes(why)?retry:
      'We couldn’t finish the game. Your words are still here. Please try again.'
    }else if(gone())away.note='could not be made'
    controller.abort()
   }finally{
    if(away){
     away.busy=false
     if(designJobs.get(memory)===away){
      if(away.accepted)designJobs.delete(memory)
      else away.note||='could not be made'
      tray(memory,slot)
     }
    }
    clearTimeout(deadline);timers.forEach(clearTimeout);watcher.disconnect()
    if(flight===controller&&token===version){
     if(!design&&status.textContent)recover()
     flight=null;unlock()
     if(stuck)button.textContent='Try again'
    }
   }
  }
  // Too little to make it theirs yet. There is no way around this step, so it
  // has to be easy: one question, and examples to react to.
  function askFirst(question,ideas,source){
   answeredWords='';result.replaceChildren()
   add('strong',result,'One more detail, and we can make it yours')
   const q=add('p',result,question);q.dir='auto'
   const box=add('div',result,'','memory-answer'),answer=add('input',box)
   answer.type='text';answer.dir='auto';answer.setAttribute('aria-label',question);answer.placeholder='Only you two would know'
   answer.maxLength=Math.max(0,Math.min(200,1098-source.trim().length))
   const go=add('button',box,'Add it and make my game','memory-use')
   const ready=()=>{go.disabled=answer.value.trim().length<4||!/[\p{L}\p{N}]/u.test(answer.value)||/[<>]/.test(answer.value)}
   answer.oninput=ready;ready()
   const list=(Array.isArray(ideas)?ideas:[]).filter(x=>typeof x==='string'&&x.trim()&&x.length<=80&&!/[<>]/.test(x)).slice(0,3)
   if(list.length){
    add('small',result,'Did something like this happen? Tap one and change it to what really happened.')
    for(const idea of list){
     const pick=add('button',result,idea,'memory-question')
     pick.dir='auto'
     pick.onclick=()=>{answer.value=idea.slice(0,answer.maxLength);ready();answer.focus();answer.select?.()}
    }
   }
   add('small',result,'It is added to your memory in your own words. You can edit it any time.')
   go.onclick=()=>{
    if(go.disabled||flight||!eligibility()||input.value!==source)return
    const base=source.trim(),extra=answer.value.trim(),zh=/\p{Script=Han}/u.test(base)
    write(base+(/[.!?。！？…]$/u.test(base)?'':zh?'。':'.')+(zh?'':' ')+extra)
    // write dispatches input and clears obsolete state. Mark only this
    // exact answer, even if the new four characters need no separator.
    const revised=answeredWords=input.value.trim()
    queueMicrotask(()=>{if(revised===answeredWords&&input.value.trim()===revised)request('design')})
   }
   answer.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();go.click()}}
   answer.focus()
  }
  const requestDesign=()=>request('design')
  if(!submitButton)button.onclick=requestDesign
  polish.onclick=()=>request('polish')
  suggest.onclick=()=>request('suggest')
  reset.request=requestDesign
  // Editing help needs words to work on. An empty box shows openers instead.
  const showTools=()=>{if(!trial&&!submitButton)$('.memory-tools').hidden=!input.value.trim()}
  input.addEventListener('input',showTools);showTools()
  input.addEventListener('input',reset)
  // Rejoining an unfinished redesign should not issue a second request
  // or let its result replace edits to the previous version.
  detach(input.value.trim())
  const making=designJobs.get(input.value.trim())
  if(making?.busy){
   const token=version
   button.disabled=editor.inert=true
   status.textContent='Still making this game. It will appear here when it is ready.'
   const poll=setInterval(()=>{
    if(!panel.isConnected||token!==version||!making.busy){
     clearInterval(poll)
     if(panel.isConnected&&token===version&&!flight){
      button.disabled=editor.inert=false
      if(current()&&(making.accepted||existing))drawPlan(making.accepted||existing,token,input.value)
      if(making.note){
       status.textContent='This game '+making.note+'. Your words are still here.'
       button.textContent='Try again'
      }
     }
    }
   },400)
  }else if(existing&&current())queueMicrotask(()=>{if(version===0&&current())drawPlan(existing,0,input.value)})
  else if(making?.note){status.textContent='This game '+making.note+'. Your words are still here.';button.textContent='Try again'}
  return reset
 }
 return {mount}
}

export const designCSS=`
@media(orientation:portrait) and (max-width:560px) and (pointer:coarse){
 body #lantern p.turn-hint{display:flex!important;align-items:center;gap:8px;margin:10px 0 0;color:#725161;font:600 13px/1.35 DM,system-ui,sans-serif}
 body #lantern p.turn-hint:before{content:"";flex:none;width:15px;height:24px;border:2px solid #9a6a7d;border-radius:4px;transform:rotate(-28deg)}
}
body #lantern .scene-studio .scene-way{display:grid;gap:5px}
body #lantern .scene-studio :is(label,.scene-drawn)[hidden]{display:none!important}
body #lantern .scene-studio .scene-drawn{display:flex;gap:12px;align-items:center;padding:10px 12px;border:2px solid #e8cdb9;border-radius:14px;background:#fff8ea}
body #lantern .scene-studio .scene-drawn canvas{flex:none;width:72px;height:72px;min-width:0;max-width:none;margin:0;image-rendering:pixelated;border:0;border-radius:10px;background:#f6e6d2;box-shadow:none}
body #lantern .scene-studio .scene-drawn canvas[hidden],body #lantern .scene-studio .scene-pixels[hidden],body #lantern .scene-studio .scene-drawn [hidden],body #lantern .scene-studio .scene-pixels [hidden]{display:none}
body #lantern .scene-studio .scene-drawn>div{display:grid;gap:3px;justify-items:start;min-width:0;flex:1}
body #lantern .scene-studio .scene-drawn span{font:600 14px/1.3 DM,system-ui,sans-serif;color:#245349;overflow-wrap:anywhere}
body #lantern .scene-studio .scene-drawn small{color:#725161}
body #lantern .scene-studio .scene-stage img{flex:none;width:120px;height:72px;margin:0;border-radius:10px;object-fit:cover;border:2px solid #3a1f3322}
body #lantern .scene-studio .scene-stage img[hidden]{display:none}
body #lantern .scene-studio .scene-cast{align-items:flex-start;flex-wrap:wrap}
body #lantern .scene-studio .scene-cast>.scene-cast-strip{display:flex;flex-wrap:wrap;gap:5px;flex:1 1 100%}
body #lantern .scene-studio .scene-cast-strip[hidden]{display:none}
body #lantern .scene-studio .scene-cast-strip span{display:block;width:40px;height:40px;border-radius:9px;background:#f6e6d2;border:2px dashed #e3c8b4}
body #lantern .scene-studio .scene-cast-strip span:has(img){border-style:solid;border-color:#3a1f3322;background:#fff3dc}
body #lantern .scene-studio .scene-cast-strip span[role=button]{cursor:pointer}
body #lantern .scene-studio .scene-cast-strip span[aria-pressed=true]{border-color:#b23a55;box-shadow:0 0 0 2px #b23a5540}
body #lantern .scene-studio .scene-cast-strip span:focus-visible{outline:2px solid #245349;outline-offset:2px}
body #lantern .scene-studio .scene-cast-strip img{display:block;width:36px;height:36px;margin:0;border:0;border-radius:0;image-rendering:pixelated;object-fit:contain}
body #lantern .scene-draft>.scene-painted{order:1}
body #lantern .scene-studio .scene-painted{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:0;font:600 13px/1.3 DM,system-ui,sans-serif;color:#245349}
body #lantern .scene-studio .scene-painted[hidden]{display:none}
body #lantern .scene-studio .scene-painted img{display:block;flex:none;width:26px;height:26px;margin:0;border:0;border-radius:7px;background:#fff3dc;image-rendering:pixelated;object-fit:contain;box-shadow:inset 0 0 0 2px #3a1f331f}
body #lantern .scene-studio .scene-painted img.scene-painted-place{width:54px;height:32px;object-fit:cover;image-rendering:auto}
body #lantern .scene-studio .scene-painted span{flex:1 1 150px}
body #lantern .cast-strip{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0 2px}
body #lantern .cast-strip img{display:block;width:30px;height:30px;margin:0;padding:2px;border:0;border-radius:8px;background:#fff3dc;box-shadow:inset 0 0 0 2px #3a1f331f;image-rendering:pixelated;object-fit:contain}
body .scene-tray{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:60;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:calc(100vw - 20px);pointer-events:none}
body .scene-tray[hidden]{display:none}
body .scene-tray a{pointer-events:auto;display:flex;gap:7px;align-items:center;padding:7px 13px;border-radius:999px;background:#3a1f33;color:#fff6dc;font:600 13px/1.2 DM,system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 14px #3a1f3340}
body .scene-tray a b{color:#ffd064}
body .scene-tray a b,body .scene-tray a span{white-space:nowrap}
body .scene-tray a.busy:before{content:'';width:9px;height:9px;border-radius:50%;border:2px solid #ffd064;border-right-color:transparent;animation:scene-tray-spin .9s linear infinite}
body .scene-tray a.done:before{content:'✓';color:#9ff0dd}
body .scene-tray a.ask{background:#b23a55}
body .scene-tray a.ask:before{content:'!';color:#ffd064;font-weight:800}
@keyframes scene-tray-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){body .scene-tray a.busy:before{animation:none}}
body #lantern .scene-studio .scene-drawn-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
body #lantern .scene-studio .scene-drawn-tools button{margin:2px 0 0;width:auto;min-height:36px;padding:6px 14px;border-radius:999px}
body #lantern .scene-studio .scene-drawn-tools button.bare{border:2px solid #d9b9a6;background:#fffaf0;color:#3a1f33;text-decoration:none}
body #lantern .scene-studio .scene-pixels{display:grid;gap:10px;justify-items:start;padding:12px;border:2px solid #e8cdb9;border-radius:14px;background:#fff8ea}
body #lantern .scene-studio .scene-pixels canvas{width:min(288px,100%);height:auto;aspect-ratio:1;max-width:none;margin:0;image-rendering:pixelated;border:2px solid #3a1f33;border-radius:8px;touch-action:none;cursor:crosshair;box-shadow:none}
body #lantern .scene-studio .scene-pots{display:flex;flex-wrap:wrap;gap:6px;max-width:300px}
body #lantern .scene-studio .scene-pots button{width:30px;height:30px;min-height:0;padding:0;margin:0;border:2px solid #3a1f3355;border-radius:8px}
body #lantern .scene-studio .scene-pots button[aria-pressed=true]{outline:3px solid #19564c;outline-offset:2px}
body #lantern .scene-studio .scene-pots button.scene-rubber{background:repeating-conic-gradient(#fffaf0 0 25%,#f1e2cf 0 50%) 0 0/14px 14px}
body #lantern .scene-studio .scene-told{display:block;color:#725161;margin:2px 0 -4px}
.scene-studio .scene-fit{display:grid;gap:8px;padding:11px 13px;border-radius:12px;background:#fffaf0;border:1px solid #e3c7a4}
.scene-studio .scene-fit strong{font:700 17px/1.3 Story,Georgia,serif}
body :is(#lantern,#try-one) .scene-studio .scene-fit button{min-height:42px;padding:7px 14px;border:1px solid #cba58f;border-radius:18px;background:#fffcf6;color:#683148;font:700 14px/1.3 DM,system-ui,sans-serif;box-shadow:none;cursor:pointer}
body :is(#lantern,#try-one) .scene-studio .scene-fit button:is([aria-pressed=true],.memory-use){background:#175749;color:#fff9e9;border-color:#175749}
.scene-studio .scene-fit small{color:#725161}
.scene-studio .scene-picture img{display:block;width:100%;height:auto;border-radius:9px;margin:2px 0 9px}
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
.scene-studio .scene-mood{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin:2px 0 13px}
.scene-studio .scene-mood span{font:700 15px/1.3 DM,system-ui,sans-serif;color:#50283e;margin-right:4px;flex-basis:100%}
.scene-studio .memory-tools[hidden]{display:none!important}
body #lantern .scene-studio .scene-mood button{min-height:42px;padding:8px 15px;border-radius:21px;border:1.5px solid #dcc0a5;background:#fffdf7;color:#5a2c43;font:700 15px/1.2 DM,system-ui,sans-serif;box-shadow:none}
body #lantern .scene-studio .scene-mood button[aria-checked=true]{background:#155952;border-color:#155952;color:#fff9e8}
.scene-studio .scene-ready{display:grid;gap:7px;justify-items:start;padding:13px 15px;border-radius:12px;background:#fff7e4;border:1px solid #e6c9a4;color:#532a3e;font:500 15px/1.4 DM,system-ui,sans-serif}
.scene-studio .scene-ready strong{font:700 20px/1.2 Story,Georgia,serif}
.scene-studio .scene-ready a{color:#85344b;font-weight:700}
#try-one .scene-studio .scene-ready{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:9px}
#try-one .scene-studio{grid-column:3;padding:4px 0;border:0;border-radius:0;background:none}

#try-one .memory-field .btn{white-space:nowrap;padding-inline:18px}
#try-one .scene-studio .scene-status{margin:0}
.scene-studio[aria-busy=true] .scene-status{display:flex;align-items:center;gap:9px;color:#154d43}
.scene-studio[aria-busy=true] .scene-status::before{content:"";width:10px;height:10px;flex:none;background:#c2603e;box-shadow:3px 3px #ffd274;animation:pys-pulse .72s steps(3,end) infinite alternate}
@keyframes pys-pulse{from{transform:translateY(2px) rotate(-9deg)}to{transform:translateY(-4px) rotate(15deg)}}
@media(prefers-reduced-motion:reduce){.scene-studio[aria-busy=true] .scene-status::before{animation:none}}
.scene-studio .priority-detail:not(:empty){display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 9px;margin:6px 0 10px;border-radius:9px;background:#fdfaf0;color:#245349;font:600 15px/1.38 DM,system-ui,sans-serif}
body :is(#lantern,#try-one) .scene-studio .priority-detail button{padding:4px 0;min-height:36px;margin:0;border:0;box-shadow:none;background:transparent;color:#245349;text-decoration:underline;text-underline-offset:3px;font:600 15px/1.38 DM,system-ui,sans-serif;overflow-wrap:anywhere;max-width:100%}
.scene-studio .scene-cues{display:flex;flex-wrap:wrap;gap:6px}
.scene-studio .scene-cues span{padding:5px 9px;border-radius:9px;background:#e6edda;color:#245349;font:600 13px/1.2 DM,system-ui,sans-serif;overflow-wrap:anywhere}
.scene-studio .scene-journey small{display:block;line-height:1.4}
.scene-studio .scene-journey{display:grid;gap:5px;margin:0;padding-left:21px;font-size:14px;line-height:1.4}
@media(max-width:580px){#try-one .memory-field{flex-wrap:wrap}#try-one .memory-field :is(input,button){width:100%}}
@media(min-width:761px){body #lantern .moments #lf-panel:has(.postcard-scene){position:sticky;top:99px;align-self:start}}
body #lantern .scene-title{max-width:100%;overflow-wrap:anywhere}
#lantern .scene-studio:not(:has(.scene-draft>*)){border:0;background:none;padding:0 0 4px}

@media(max-width:850px){#try-one .scene-studio{grid-column:2}}
@media(max-width:680px){#try-one .scene-studio{grid-column:1/-1}}
.scene-studio .memory-tools,.scene-studio .memory-options,.scene-studio .scene-eta{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px}
.scene-studio .memory-tools{margin:0 0 10px;gap:6px 16px}
.scene-studio .scene-eta{gap:6px;color:#725161;font:500 14px/1.4 DM,system-ui,sans-serif}
.scene-studio :is(.scene-eta,.memory-tools) svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
body :is(#lantern,#try-one) .scene-studio :is(.memory-tools,.memory-output) button{display:inline-flex;align-items:center;gap:6px;min-height:36px;margin:0;padding:4px 1px;border:none;border-radius:4px;box-shadow:none;background:transparent;color:#85344b;font:700 14px/1.38 DM,system-ui,sans-serif;cursor:pointer;letter-spacing:0;transform:none;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#d1a6a6}
body :is(#lantern,#try-one) .scene-studio :is(.memory-tools,.memory-output) button:hover{color:#13564a;text-decoration-color:currentColor}
body :is(#lantern,#try-one) .scene-studio button:disabled{opacity:.55;cursor:wait}
body :is(#lantern,#try-one) .scene-studio button:focus-visible{outline:3px solid #138675;outline-offset:3px}
body :is(#lantern,#try-one) .scene-studio .memory-output:not(:empty){padding:11px 14px;margin:0 0 14px;display:grid;gap:6px;background:#fff7e5;border-radius:12px;border:1px solid #dabca1;color:#552a3c;font:500 15px/1.4 DM,system-ui,sans-serif}
body :is(#lantern,#try-one) .memory-output p{font:500 18px/1.5 Story,Georgia,serif;margin:3px 0;white-space:pre-wrap;overflow-wrap:anywhere}
.scene-studio .memory-answer{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:5px 0 10px}
body :is(#lantern,#try-one) .scene-studio .memory-answer input{flex:1 1 175px;width:100%;min-width:0;padding:10px;border:1px solid #bb9685;border-radius:8px;background:#fff;color:#3f2031;font:16px/1.4 DM,system-ui,sans-serif}
.scene-studio .memory-answer small{flex-basis:100%}
.scene-studio .memory-choices{display:flex;flex-wrap:wrap;gap:6px}
body :is(#lantern,#try-one) .scene-studio .memory-output .memory-choices button{min-height:42px;border:1px solid #cba58f;border-radius:18px;padding:6px 12px;text-decoration:none;background:#fffcf6;color:#683148}
body :is(#lantern,#try-one) .scene-studio .memory-output .memory-choices button[aria-pressed=true]{background:#175749;color:#fff9e9;border-color:#175749}
body :is(#lantern,#try-one) .scene-studio .memory-output .memory-use{padding:7px 14px;background:#236552;color:#fff9e9;border-radius:8px;text-decoration:none}
body :is(#lantern,#try-one) .scene-studio .memory-output .memory-question{justify-content:flex-start;text-align:start;width:100%;padding:7px 10px;border-radius:8px;background:#fffcf5;border:1px solid #e6cdb3;font-weight:500;color:#442437;text-decoration:none;white-space:normal}
body :is(#lantern,#try-one) .scene-studio .memory-output .memory-question:is(.chosen,:hover){background:#ebf1df;border-color:#659585;color:#174f40}
body :is(#lantern,#try-one) .scene-studio .memory-question:before{content:'✦';color:#bb5c3c;font-size:13px}
body #try-one .scene-studio .memory-tools{gap:4px 13px;margin:0}
body #try-one .scene-studio .scene-eta{font-size:13px}
body #try-one .scene-studio .memory-output:not(:empty){margin-top:7px}
body #lantern .scene-studio .scene-offer{gap:10px 14px}
body #lantern .scene-studio:has(.scene-draft>*) .scene-offer .scene-start{box-shadow:none;background:transparent;color:#24564d;text-decoration:underline;text-underline-offset:3px;padding:4px 1px;min-height:35px}
body #lantern .scene-studio:has(.scene-draft>*):not([aria-busy]) .scene-eta{display:none}
@media(max-width:480px){
 body #lantern .scene-studio :is(.scene-draft,.scene-journey,.scene-pixels,.scene-drawn>div,label){grid-template-columns:minmax(0,1fr);min-width:0}
 body #lantern .scene-studio .scene-draft{overflow-wrap:anywhere}
 body #lantern .scene-studio .scene-drawn{flex-wrap:wrap}
 body #lantern .scene-studio .scene-drawn>div:not(.scene-cast-strip){flex:1 1 146px;max-width:100%}
 body #lantern .scene-studio .scene-drawn-tools{max-width:100%}
 body #lantern .scene-studio .scene-drawn-tools button{min-height:44px;max-width:100%;white-space:normal;padding-inline:10px}
 body #lantern .scene-studio .scene-pots{max-width:min(300px,100%)}
 body #lantern .scene-studio .scene-pots button{width:44px;height:44px}
 body #lantern .scene-studio .scene-pixels canvas{box-sizing:border-box}
 body .scene-tray{width:max-content}
 body .scene-tray a{box-sizing:border-box;max-width:100%;border-radius:18px}
 body .scene-tray a span{min-width:0;white-space:normal;overflow-wrap:anywhere}
 body #lantern .scene-studio .scene-offer{gap:8px}
 body #lantern .scene-studio .scene-offer .scene-start{padding-inline:12px}
 body #lantern .scene-eta{font-size:13px}
 body :is(#lantern,#try-one) .scene-studio .memory-tools button{min-height:41px}
}
`
