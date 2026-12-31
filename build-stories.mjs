import {installMemoryContinuity} from './memory-continuity-build.mjs'
// PlayYourStory. Run node build-stories.mjs or let Wrangler run it at deploy.
// Generates a standalone player and Worker under .wrangler/story. Keep the
// original art engine in dist editable. An ambiguous integration stops the build.
// D1 dashboard: SELECT * FROM pys_funnel ORDER BY day DESC, stage
// Quotes: SELECT day,rating,review FROM pys_replies WHERE allow_quote=1
import {readFileSync as read,writeFileSync as write,cpSync,mkdirSync,existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {installOccasions} from './gift-plot.mjs'
const file=n=>read(n,'utf8')
const out='.wrangler/story/'
mkdirSync(out,{recursive:true})
cpSync('dist',out+'dist',{recursive:true,force:true})
function body(fn){
 const s=fn.toString()
 return s.slice(s.indexOf('{')+1,s.lastIndexOf('}')).trim()+'\n'
}
import {storySchema,validStory,memoryLines,confirmedMention,measuredPortion,petTheft} from './scene-design.mjs'
import {createDesigner,designCSS,playAs} from './scene-editor.mjs'
import {gameScenes} from './scene-art.mjs'
import {arcadeGames} from './scene-play.mjs'
import {memoryWorld} from './memory-world.mjs'
import * as planes from './memory-planes.mjs'
import * as sceneryGames from './memory-scenery.mjs'
import * as composedGames from './memory-score-play.mjs'
import * as petGames from './pet-circuit.mjs'
import * as clothesGames from './memory-outfits.mjs'
import * as memoryGames from './memory-play.mjs'
import * as sportGames from './sport-rally.mjs'
import * as transitGames from './transit-ride.mjs'
import * as grillGames from './memory-grill.mjs'
import * as gardenGames from './memory-garden.mjs'
import * as quantityGames from './memory-quantity.mjs'
import * as flipGames from './memory-flip.mjs'
import * as attemptGames from './memory-attempts.mjs'
import * as photoGames from './memory-photo.mjs'
import * as echoGames from './memory-echo.mjs'
import * as instrumentGames from './memory-instrument.mjs'
import * as searchGames from './memory-search.mjs'
import * as rescueGames from './memory-rescue.mjs'
// Serialize only trusted local functions. Both the hosted player and the
// standalone gift get identical controls without a second network request.
const extensions=Object.values({memoryWorld,memoryPlanes:planes.memoryPlanes,...sceneryGames,...composedGames,confirmedMention,measuredPortion,...petGames,petTheft,...memoryGames,...clothesGames,...sportGames,...transitGames,...rescueGames,...searchGames,...echoGames,...instrumentGames,...photoGames,...attemptGames,...quantityGames,...flipGames,...grillGames,...gardenGames}).map(fn=>fn.toString()).join('\n')+'\n'
import {pages,pagesCSS,renderPage,renderNotFound,occasionLinks,sitemap,robots,ORIGIN as siteOrigin} from './site-pages.mjs'
const schema=storySchema.toString()+'\n'+validStory.toString()+'\n',director=body(gameScenes)+extensions+body(arcadeGames)
for(const unit of ['memory-composer','memory-direction','memory-audition','memory-world','memory-score-play','memory-lexicon','memory-place','memory-scenery'])cpSync(unit+'.mjs',out+unit+'.mjs')
cpSync('scene-design.mjs',out+'scene-design.mjs')
cpSync('memory-fit.mjs',out+'memory-fit.mjs')
cpSync('transit-ride.mjs',out+'transit-ride.mjs')
cpSync('look-design.mjs',out+'look-design.mjs')
cpSync('cast-check.mjs',out+'cast-check.mjs')
write(out+'feedback.js',body(feedbackServer).replace('async function feedback(', 'export async function feedback('))
write(out+'dist/reactions.js',body(feedbackUI))
cpSync('gift-archive.js',out+'dist/gift-archive.js')
let code,name
function start(f){name=f;code=file(f)}
function replace(a,b){
 if(code.split(a).length!==2)throw Error('Update integration in '+name+' for '+a.slice(0,60))
 code=code.replace(a,()=>b)
}
function finish(){installOccasions(name,replace);write(out+name,code)}
start('worker.js')
code="import {design} from './scene-design.mjs'\nimport {feedback} from './feedback.js'\nimport {look} from './look-design.mjs'\nimport {check,review} from './cast-check.mjs'\n"+code
replace("if(path.startsWith('/api/'))","if(path==='/api/scene')return await design(request,env,ORIGIN,readBody)\n      if(path==='/api/look')return await look(request,env,ORIGIN,readBody)\n      if(path==='/api/check')return await check(request,env,ORIGIN,readBody)\n      if(path==='/api/review')return await review(request,env,ORIGIN,readBody)\n      if(path==='/api/feedback')return await feedback(request,env,ORIGIN,readBody).catch(()=>error('Feedback unavailable',503))\n      if(path.startsWith('/api/'))")
finish()
for(const page of ['dist/index.html','dist/flight.html']){
 start(page)
 if(page==='dist/index.html'){
  replace('Sample stories feature fictional people and AI-generated photos.','The people and photos in these sample stories are fictional.')
  replace('Your draft stays in this browser until checkout.', 'Photos and letters stay in this browser until checkout. Writing help and game design send the selected memory to an external story service. The service checks the generated artwork and a caption-free view of every action and the ending before the game is ready.')
  replace('This preview won’t change your gift.','Free preview. Your draft won’t change.')
  replace('<button type="submit" class="btn"><i class="tri" aria-hidden="true"></i>Play</button>', '<button type="submit" class="btn scene-start">Design my game</button>')
  replace('Lock your memory. Play the match or change it.','Design a game from each memory. Play it before you send it.')
  replace('We baked cookies.', 'Our dog stole the last heart-shaped cookie.')
  replace('Explore 206 games','Play sample games')
 }
 replace('<script src="gift-vault.js">','<script src="gift-archive.js"></script><script src="gift-vault.js">')
 replace('</body>','<script defer src="/reactions.js"></script>\n</body>')
 finish()
}
start('dist/flight-links.js')
replace('  const maxBytes',schema+'  const maxBytes')
replace('row.length !== 3','!(row.length===3||row.length===4&&validStory(row[3],row[0]))')
replace('body:str(row[2],1100)','body:str(row[2],1100),...(row.length===4?{plan:row[3]}:{})')
replace('m=>[m.id,m.place,m.body]', 'm=>m.plan?[m.id,m.place,m.body,m.plan]:[m.id,m.place,m.body]')
finish()
start('dist/Gift-Studio.html')
replace('Suggest with on-device AI','Suggest on this device')
replace('On-device AI unavailable.','Suggestions are unavailable.')
finish()
start('dist/flight.css')
code+='\n'+designCSS
finish()
start('dist/pixel-store.js')
code=[playAs,createDesigner,sceneryGames.visibleMemoryStage,...Object.values(planes)].map(fn=>fn.toString()).join('\n')+'\n'+code
replace(`<button onclick="studio.use('+i+')">Use in gift</button>`, '')
replace('<button class="link" id="startSample">Use this story</button>', '<a href="#create" class="link">Make your own</a>')
replace("    $('startSample').onclick=()=>studio.adopt(gift)",'')
replace('const host={','const host={\n  scenes:createDesigner({requireReview:true}),')
replace('  form.onsubmit=e=>{\n    e.preventDefault()\n    const body=field.value.trim()',`  const resetCustom=host.scenes.mount({
    input:field,anchor:note,trial:true,artScope:studio.sceneArt,reviewGenerated:studio.reviewGenerated,submitButton:form.querySelector('button[type=submit]'),current:()=>form.isConnected,
    show:plan=>studio.isScene(plan,field.value.trim())?{accept:art=>openTrial(field.value.trim(),plan,art)}:null
  })
  form.onsubmit=e=>{
    e.preventDefault()
    resetCustom.request()
  }
  function openTrial(body,plan,art){`)
replace('    })\n    if(played===false){','    },plan,art?.stage||null,art?.cast||null)\n    if(played===false){')
replace('Your draft, including photos, stays in this browser while you edit.', 'Your browser saves your draft, including photos, while you edit.')
replace('<h2>Sharing and storage</h2>', `<h2>Sharing and storage</h2>
      <p>When you save a received game or import an archive, this browser keeps the private link, names and character choices. Favorites also stay in this browser. Removing a saved link here leaves the original game available. A private archive backup holds gift links and favorites. Anyone with the file can open those games. Keep the separate .txt backups if you need your edit codes.</p>
      <p>Social cards are made on this device from the pixel characters and scenery. Your photos, names, memories, letter and playable link stay off the image. You choose where to share it.</p>`)
replace('<h2>While you write</h2>',`<h2>Designing your game</h2><p>Choosing Polish, Suggest details or a design button sends the text from this memory box to an external story service. To vary the games, a design request can include game numbers and types already used in your gift, and anything you write when we ask a question or what a version missed. This includes any names or other details you type there. The same service checks the generated artwork and a wordless view of each action and the ending, using default characters. The check leaves out photos, letters and the names from other fields. If you choose Paint it, the text from this memory box and your description of how you two look are sent to the same service to make a picture. It is saved with your draft only if you put it in the gift. Leave sensitive details out. Other fields, photos and letters stay on your device while you edit.</p>
      <p>We do not save these requests in our database. Our processor may keep content in abuse-prevention logs for up to 30 days. <a class="gift-access" href="https://developers.openai.com/api/docs/guides/your-data/" target="_blank" rel="noopener noreferrer">Processor data practices</a>. We use a temporary code derived from your network address to limit requests.</p>
      <h2>While you write</h2>`)
replace('<h2>At checkout</h2>',`<h2>Progress and replies</h2><p>We count milestones such as starting a preview or reaching checkout once per tab session (30 minutes of inactivity). These counts contain no story, photos, names or gift keys. We also count which kind of link brought a visit, such as a search engine, a social app or a gift, and never the address itself. We record gift and letter opens by order. A reply is encrypted for anyone with the full gift link. An optional rating and review are shared with PlayYourStory and linked to the order. Public quoting requires separate permission. Please keep reviews free of personal details.</p>
      <h2>At checkout</h2>`)
finish()
start('dist/pixel-flight.js')
// Keep the displayed memory in a one-game sample. A normal gallery game
// still uses its own example. No draft or shared game is modified.
replace('featured(i){if(games[i])trial(games[i],home)}',
 'featured(i,example){if(games[i])trial(example?{...games[i],example}:games[i],home)}')
replace("else if(e.key==='Escape'&&timed)pauseGame()};","else if(e.key==='Escape'&&timed)pauseGame()};\n onKey.release=key=>handler?.keyup?.(key)")
replace("function leavePlayer(){", "document.addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')onKey?.release?.(e.key)})\nfunction leavePlayer(){\n onKey?.release?.('all')")

replace('function emblem(g){return ',"function emblem(g){return g.sceneInk?'@'+g.sceneInk:")
replace("(g.look?.code||'')+'\" data-token=", "(g.sceneInk||g.look?.code||'')+'\" data-token=")
replace('function paintCharm(ctx,symbol,x,y,size,t){',"function paintCharm(ctx,symbol,x,y,size,t){\n if(typeof symbol==='string'&&symbol.startsWith('@!'))return paintSceneInk(ctx,symbol.slice(1),x,y,size)")

replace('stage(g.id,0);rect','stageArt=g.stageArt||null;stage(g.id,0,directScene(g.plan)??-1,0,g.plan?.illustration?.sky);stageArt=null;g.worldInk?.(0);rect')
replace('if(venues[+el.dataset.cover]===i)','if((directScene(d.stops?.[+el.dataset.stop]?.plan)??venues[+el.dataset.cover])===i)')
replace('!plate(venues[id])','!plate(d.stops?.[+el.dataset.stop]?.plan?directScene(d.stops[+el.dataset.stop].plan):venues[id])')
// The same activity can represent two different memories. Prior game types
// inform generation and never prevent the writer from accepting a result.
const renderSheet=`   const art=stageOnly?[]:cast.parts.map(part=>castPlate(part.art))
   if(background)art.push(stagePlate(background))
   try{await Promise.all(art.map(im=>im?.decode?.()))}catch{return}
   if(!live()||art.some(im=>!im?.complete||!im.naturalWidth))return
   const rows=count?count+1:3
   const size=[0,0,0,500,450,400,370][rows],h=size*3/5,sheet=document.createElement('canvas')
   sheet.width=size;sheet.height=h*rows
   const ink=sheet.getContext('2d'),surface=document.createElement('canvas')
   surface.width=600;surface.height=360
   const canvasInk=surface.getContext('2d')
   if(!canvasInk||!ink)return
   canvasInk.fillText=canvasInk.strokeText=()=>{}
   const prior={c,cv,d,route,view,cine,instant,stageArt,now}
   try{
    c=canvasInk;cv=surface;d=blank();route={n:0,solo:true};view=normalBounds;cine='';instant=false;stageArt=null
    const source={...newMoment(),id:plan.id,body:words,plan,cast,stage:background,stageOf:words}
    const g=storyGame(source)
    if(typeof g?.cameo!=='function'||typeof g.preview!=='function')return
    if(chapters&&g.chapterTips?.length!==chapters||count&&(!g.composed||g.chapterTips?.length!==count))return
    // Each chapter gets a play frame. In a two-step story the last frame
    // is its closing scene, featuring the second object or authored echo.
    const play=g.preview()
    const beats=[()=>g.cameo(1.6,false),()=>play(5.1,.05,true),()=>g.cameo(2.55,true)]
    for(let j=0;j<chapters;j++)beats[j]=()=>play(5.1,.05,true,j)
    // For a new game, review every action in order. Include a separate
    // view of the last resolved action, even in a five-action memory.
    if(count){
     beats.length=0
     for(let i=0;i<count;i++)beats.push(()=>play(5.1,.05,true,i))
     beats.push(()=>g.cameo(2.55,true))
    }
    const sample=document.createElement('canvas');sample.width=24;sample.height=15
    const small=sample.getContext('2d')
    for(let i=0;i<beats.length;i++){
     now=i<Math.max(chapters,count)?5.1:i===0?1.6:i===1?5.1:2.55
     c=canvasInk;c.save();c.clearRect(0,0,600,360)
     beats[i]()
     canvasInk.restore()
     ink.drawImage(surface,0,i*h,size,h)
     // Skip an empty frame before transmitting this sheet.
     small.clearRect(0,0,24,15)
     small.drawImage(surface,0,0,24,15)
     const pixels=small.getImageData(0,0,24,15).data
     let low=765,high=0
     for(let j=0;j<360*4;j+=4){
      if(pixels[j+3]<128)continue
      const value=pixels[j]+pixels[j+1]+pixels[j+2]
      low=Math.min(low,value);high=Math.max(high,value)
     }
     if(high-low<30)return
    }
    return sheet
   }finally{
    c=prior.c;cv=prior.cv;d=prior.d;route=prior.route;now=prior.now
    view=prior.view;cine=prior.cine;instant=prior.instant;stageArt=prior.stageArt
   }`
replace("const box=$('panel'),area=$('body'),place=$('loc')",`const box=$('panel'),area=$('body'),place=$('loc')
 let designPreview=null,designBusy=false
 const showPreview=plan=>{
  designPreview=null
  const caption=$('draw-label')
  const g=plan&&composedCard({...m,...work.preview,id:plan.id,plan})
  if(g){
   plate(directScene(plan)??venues[plan.id])
   designPreview={game:g,started:performance.now(),render:coach(g,true)}
   if(caption)caption.textContent=plan.title
  }else if(!plan&&!m.body.trim()&&!area.value.trim()&&!drawing&&exampleStories[of]){
   // Show an empty page what a memory turns into. This is never saved.
   const [line,sample]=exampleStories[of],g=storyGame({...newMoment(),id:sample.id,body:line,plan:sample})
   plate(directScene(sample)??venues[sample.id])
   designPreview={game:g,example:true,started:performance.now(),render:coach(g,true)}
   if(caption)caption.innerHTML='<small>For example</small>“'+esc(line)+'”'
  }else if(caption&&!drawing)caption.textContent='A game for '+(d.to||'your person')
  if(instant&&cv&&painting===paintDraw&&c)paintDraw(0,0)
 }
 if(!m.plan&&!active&&!m.body.trim())queueMicrotask(()=>{if(box.isConnected&&!m.body.trim())showPreview(null)})
 const canDesign=plan=>!active&&!drawing&&box.isConnected&&m===draft.stops[of]&&!notePads.has(m)&&
  (!plan||generatedPlan(plan,plan.id,m.body))
 const work=designSessions.get(m)||{}
 designSessions.set(m,work)
 const resetDesign=site?.scenes?.mount({work,input:area,anchor:$('openers')||area.closest('label'),reviewGenerated,existing:readyMoment(m)?m.plan:null,current:canDesign,peek:showPreview,artScope:sceneArt,
  // Review the actions and ending, never the page. Use a new game and a
  // blank wardrobe so the player's input, photos, note and labels stay local.
  async reviewGame(plan,words,cast,background){
   const chapters=plan?.mode==='sequence'&&plan.sequence?.version===2?plan.sequence.steps?.length:0
   const count=plan?.mode==='composed'?plan.score?.beats?.length:0
   const stageOnly=chapters||!cast&&sceneArt(plan,words)==='stage'
   const images=work.preview,sourceArt=images||m
   const live=()=>!payload&&canDesign()&&work.preview===images&&m.body.trim()===words&&validStory(plan,plan?.id)&&
    (stageOnly?!cast&&sourceArt.cast?.of!==words&&!!background:sourceArt.cast===cast&&!!cast?.parts?.length)&&
    (!background||(images||work.generatedStage===background)&&sourceArt.stage===background&&sourceArt.stageOf===words)
   // A reopened gift or restored draft may contain an imported image.
   // Keep that scene playable locally and skip the external review unless
   // this editor produced its background for this stop in this session.
   if(!live())return
${renderSheet}
  },
  picture:{has:()=>!!imageSource(m),prepare:preparePrint,use(src){if(!canDesign())return;m.photo=src;save();photoEditor(m,of,meter);meter()}},
  // The stage painted for this memory. It can arrive after the sender has
  // moved on to the next memory, so it is kept as long as the memory is still
  // in the draft and its words have not changed.
  stage:{
   get:()=>m.stage&&m.stageOf===m.body.trim()?m.stage:'',
   // The kind of game it was painted for: a board game needs an open middle.
   way:()=>m.stage&&m.stageOf===m.body.trim()?m.stageWay||'':'',
   set(src,words,way='',defer=false){
    if(payload||!draft.stops.includes(m))return false
    if(!src){delete work.generatedStage;delete m.stage;delete m.stageOf;delete m.stageWay;if(!defer)save();return true}
    if(m.body.trim()!==words||typeof FlightLinks!=='undefined'&&!FlightLinks.validPhoto?.(src))return false
    work.generatedStage=src
    m.stage=src;m.stageOf=words;m.stageWay=String(way).slice(0,12);if(!defer)save();return true
   }
  },
  // The things painted for this memory: its own objects and the small things
  // around them. Like the stage, they can arrive after the sender has moved on.
  cast:{
   get:()=>m.cast&&m.cast.of===m.body.trim()&&Array.isArray(m.cast.parts)?m.cast:null,
   set(cast,words,defer=false){
    if(payload||!draft.stops.includes(m))return false
    if(!cast){delete m.cast;if(!defer)save();return true}
    if(m.body.trim()!==words||!Array.isArray(cast.parts))return false
    // The same limits the gift link keeps: fifteen pictures and 45,000 characters of them.
    let room=45000
    const parts=cast.parts.filter(part=>['main','thing','decor','bother','part'].includes(part?.role)&&typeof part.name==='string'&&part.name&&part.name.length<=32&&
      typeof part.art==='string'&&part.art.startsWith('data:image/png;base64,iVBOR')&&part.art.length<=6000&&(part.motion===undefined||['hang','corner','cross','float'].includes(part.motion))).slice(0,15)
     .filter(part=>part.art.length<=room&&(room-=part.art.length,true))
     // The painter's brief stays in the draft, so one picture can be painted again. It does not travel with the gift.
     .map(part=>({role:part.role,name:part.name,...(typeof part.title==='string'&&part.title?{title:part.title.slice(0,32)}:{}),...(typeof part.look==='string'&&part.look?{look:part.look.slice(0,120)}:{}),...(part.motion?{motion:part.motion}:{}),art:part.art}))
    m.cast={of:words,way:String(cast.way||'').slice(0,12),object:String(cast.object||'').slice(0,32),air:typeof cast.air==='string'?cast.air.slice(0,12):'',parts};if(!defer)save();return true
   }
  },
  slot:of,
  mood:{get:()=>m.mood||'',set(value){if(value)m.mood=value;else delete m.mood;save()}},
  // Share only gesture codes. The other memories and their titles stay local.
  avoid:()=>draft.stops.flatMap((stop,j)=>{
   if(j===of||!stop.fixed||!games[stop.id])return []
   const mode=validStory(stop.plan,stop.id)?stop.plan.mode:'catalog'
   if(mode!=='composed')return [{id:stop.id,mode}]
   const score=stop.plan.score
   const {core}=memoryWorld(score,memoryPerformance(score,stop.body,confirmedMention))
   return [{id:stop.id,mode,controls:score.beats.map(b=>b.control),core}]
  }),
  // A game that finished being designed after the sender went on to another
  // memory is kept for this one, as long as its words have not changed. If
  // they have come back to this memory meanwhile, the page shows it.
  keep(plan,words,art){
   if(payload||!draft.stops.includes(m)||m.body.trim()!==words||!art)return false
   const next={...m,id:plan?.id,plan,stage:art.stage,stageOf:words,stageWay:'composed',cast:art.cast}
   if(!readyMoment(next))return false
   work.generatedStage=art.stage
   Object.assign(m,next)
   delete m.pick
   Object.assign(m,{id:plan.id,plan,fixed:true,manual:true,feel:-1})
   save()
   if(d===draft&&location.hash==='#create/'+step&&document.getElementById('lantern')?.querySelector('textarea')?.value.trim()===words)edit(step,fromReview)
   return true
  },
  progress:on=>{
   designBusy=on
   // While a game is being made the sender can go on, and it is finished for them.
   const skip=$('skip')
   if(skip)skip.textContent=on&&step<3?'Go on to memory '+(step+1)+' while this is made':written()?'Finish later':'Skip for now'
   const caption=$('draw-label')
   if(caption&&!drawing)caption.textContent=on?'Fitting the pieces together…':designPreview?.game.title||'A game for '+(d.to||'your person')
  },
  show:plan=>{
   if(!validStory(plan,plan?.id)||!canDesign(plan))return null
   const proposed={...m,...designSessions.get(m)?.preview,id:plan.id,plan}
   const g=storyGame(proposed)
   if(!g?.plan||plan.mode==='composed'&&!g.composed)return null
   return {rememberedOutfit:!!g.rememberedOutfit,specialist:g.specialist||'',artScope:g.artScope||'all',helper:g.helper||null,
    goal:g.composed?g.keyboard:plan.sequence?g.tip:g.goal,chapterTips:g.chapterTips||null,backdropFor:memoryBackdropFor,
    tale:g.tale||null,inks:colors16,drawn:plan.item==='memento'||!plan.illustration?.icon||!!sceneStencil(plan.illustration.icon.rows),
   // A first sketch for a sender who wants to draw the object themselves: the
   // library picture, read back as twelve rows of the sixteen inks.
   sketch(){
    try{
     const page=document.createElement('canvas');page.width=page.height=96
     const ink=page.getContext('2d',{willReadFrequently:true}),keep=c
     c=ink;try{g.kit.prop(48,48,94)}finally{c=keep}
     const px=ink.getImageData(0,0,96,96).data,inks=colors16.slice(1).map(h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)))
     // Each square takes the ink most of its pixels are closest to.
     const rows=Array.from({length:12},(_,j)=>Array.from({length:12},(_,i)=>{
      const votes=Array(15).fill(0);let n=0
      for(let y=0;y<8;y++)for(let x=0;x<8;x++){
       const o=((j*8+y)*96+i*8+x)*4;if(px[o+3]<141)continue
       let best=0,gap=Infinity
       inks.forEach((q,k)=>{const e=(q[0]-px[o])**2+(q[1]-px[o+1])**2+(q[2]-px[o+2])**2;if(e<gap){gap=e;best=k}})
       votes[best]++;n++
      }
      return n<30?'.':(votes.indexOf(Math.max(...votes))+1).toString(16).toUpperCase()
     }).join(''))
     const used=rows.join('').replaceAll('.','')
     return used.length<18||used.length>126||new Set(used).size<3?null:rows
    }catch{return null}
   },limits:storySchema(false,false,plan.mode==='composed').properties,accept(){
    if(!canDesign(plan)||!readyMoment({...m,id:plan.id,plan}))return
    ranking=null;untouched=false;offer=false
    pick={id:plan.id,title:g.title,plan}
    draw(false)
   }}
  }})
`)
// A stop label is unsent metadata. Only a memory change invalidates a game.
replace('if(untouched&&area.value===m.body&&place.value===m.place)return',`if(area.value===m.body){
   if(m.place!==place.value){m.place=place.value;ranking=null;save();meter()}
   return
  }`)
replace('if(m.body)m.id=rank(m,i,n.stops).choice', 'm.id=-1;m.fixed=false')

replace('const locked=active||drawing','const locked=active||drawing\n  if(locked)resetDesign?.()')
// Persist an explicitly approved design before the decorative reel.
// Navigating to another stop can cancel the presentation, never the approval.
replace('active=false;drawing=true;tick=-1;thumbs=[]',`if(pick?.plan&&winner.plan){
   Object.assign(m,{id:winner.id,plan:winner.plan,fixed:true,manual:true,feel:-1})
   delete m.pick
   save()
  }
  active=false;drawing=true;tick=-1;thumbs=[]`)
replace('scrollPanel();plate(venues[winner.id])','scrollPanel();plate(directScene(winner.plan)??venues[winner.id])')
// Ask the actual player which painted objects are visible. It has
// already chosen the game, including any manual override or fallback.
replace('function storefront(){',`// Only takes the current isolated generation. No draft photos, names or letter.
async function reviewGenerated(plan,words,cast,background){
   const count=plan?.score?.beats?.length,chapters=0,stageOnly=false
   const live=()=>!payload&&generatedPlan(plan,plan?.id,words)&&!plan.visualReview&&
     completeArt(plan,words,cast,background)
   if(!live())return
${renderSheet}
}
function sceneArt(plan,words){
 if(plan?.edition!==2||!validStory(plan,plan.id))return 'all'
 const card=storyGame({...newMoment(),body:words,id:plan.id,plan})
 return card?.artScope||'all'
}
function storefront(){`)
replace('  tryMemory(body,back){',`  reviewGenerated,isScene:(plan,body)=>!!composedCard({...newMoment(),id:plan?.id,body,plan}),sceneArt,
  tryMemory(body,back,custom=null,stage=null,cast=null){
   if(custom?.visualReview!==true||!generatedPlan(custom,custom?.id,body))return false`)
// A trial may bring the stage painted for its memory.
replace('const slot=free(),source={...newMoment(),body:text}','const slot=free(),source={...newMoment(),body:text,...(stage?{stage,stageOf:text,stageWay:(custom.mode==="catalog"?custom.play:custom.mode)||""}:{}),...(cast?{cast:{...cast,of:text}}:{})}')
// stage() shows a painted stage in place of a library backdrop while the game
// that owns it is drawing.
replace("function stage(id,t,home=-1,scroll=0,sky='auto'){","function stage(id,t,home=-1,scroll=0,sky='auto'){\n if(stageArt&&paintStage(stageArt,t))return")
replace('const match=matchingGames(source,index,stops,rank(source,index,stops))[0]', 'const match=custom')
replace('draft.stops[slot]={...source,fixed:true,manual:false};d=draft',`draft.stops[slot]={...source,fixed:true,manual:!!custom};d=draft
    if(stage)designSessions.set(draft.stops[slot],{generatedStage:stage})
    if(custom)document.dispatchEvent(new CustomEvent('story-milestone',{detail:'scene_accepted'}))`)
replace('function win(){if(over)return;over=true;pressed=null;fingers=[];',`function win(){if(over)return;over=true;pressed=null;fingers=[];
 if(site?.scenes&&!/^#(create|gifts|return|cancel)/.test(location.hash))document.dispatchEvent(new CustomEvent('story-milestone',{detail:'trial_win'}))`)

// A tender memory ends on the last action without the ordinary victory flourish.
replace("game&&!performsMusic(game.id)?", "game&&!(game.composed&&game.quiet)&&!performsMusic(game.id)?")
replace("tune([55,62,67,71,74,76+route.n],.14)", "if(!(g.composed&&g.quiet))tune([55,62,67,71,74,76+route.n],.14)")
replace("if(handler?.solvedView)reveal=.86;musicPaused=true;", "if(g.composed&&g.quiet){musicPaused=true;syncScore();$('hud').textContent=g.ending;return}if(handler?.solvedView)reveal=.86;musicPaused=true;")
replace("else if(reveal>0){", "else if(g.composed&&g.quiet){g.cameo(time+freeze,true);freeze+=beat}else if(reveal>0){")
// One stop can remember a particular shirt or scarf without altering the
// selected avatars, the flight, other stops or the global dressing room.
replace('const st=uniformFor(d,alt),t=instant?',`const base=uniformFor(d,alt),wardrobe=sceneClothing?.[alt?1:0]
  const st=wardrobe?{...base,...wardrobe}:base,t=instant?`)
replace('st.scarf,st.face||0].join()', 'st.scarf,st.face||0,st.shirt||0].join()')
replace('function scarfTail(bx,by,st,phase,mode){','function scarfTail(bx,by,st,phase,mode){if(st.shirt&&!st.scarf)return')
replace('function muffler(bx,by,st){','function muffler(bx,by,st){if(st.shirt&&!st.scarf)return')
replace('  // satchel on the back hip',`  if(st.shirt){
   // A short sports jersey with a ribbed hem and a small stitched badge.
   poly(bx-6,by-8,bx+7,by-8,bx+8,by+5,bx-7,by+5)
   ink(s,(x,y)=>x-bx>4||y-by>3?2:x-bx<-3?4:3)
   for(let a=-6;a<=7;a++)dab(bx+a,by+4,cream[a>4?3:4])
   for(let a=-3;a<=3;a++)dab(bx+a,by-6-round(abs(a)/2),cream[4])
   for(const [a,b] of [[3,-3],[5,-3],[4,-2],[3,-2],[5,-2],[4,-1]])dab(bx+a,by+b,cream[5])
   return
  }
  // satchel on the back hip`)
replace('  const ex=x+dx*7,ey=y+dy*7',`  if(st.shirt){
   limb(x,y,x+dx*5,y+dy*5,3);ink(s,(a,b,u,v)=>near?(u+v<0?4:3):2)
   limb(x+dx*6,y+dy*6,x+dx*11.5,y+dy*11.5,2.25)
   pebble(x+dx*12.4,y+dy*12.4,2.65,2.75,2.3)
   ink(skins[st.tone],(a,b,u,v)=>near?(u+v<0?4:3):2)
   return
  }
  const ex=x+dx*7,ey=y+dy*7`)
const examples=file('example-stories.json')
JSON.parse(examples).forEach(([,p])=>{if(!validStory(p,p.id))throw Error('Invalid example story '+p.title)})
replace('function storyGame(m){','const exampleStories='+examples.trim()+'\n'+schema+'\n'+memoryLines.toString()+'\n'+director+`
// Ephemeral state follows the stop object, never its words or position.
// It is not saved in local storage or shared with gift recipients.
let sceneClothing=null
const designSessions=new WeakMap()
function storyGame(m){
 const g=baseStoryGame(m)
 return validStory(m.plan,m.id)?dressMemory(directGame(g,m),m):g
}
function baseStoryGame(m){`)
// The cover of a memory shows the stage painted for it, like its game does.
replace("stage(id,instant?0:t);rect(0,0,600,360,'#41113a22');","if(!game){const own=d.stops[+el.dataset.stop];el.stageArt=own&&own.id===id?storyGame(own).stageArt||null:null}\n stageArt=el.stageArt||null;stage(id,instant?0:t,directScene(d.stops[+el.dataset.stop]?.plan)??-1,0,d.stops[+el.dataset.stop]?.plan?.illustration?.sky);stageArt=null;rect(0,0,600,360,'#41113a0a');")
// So does the page around the game.
replace("style=\"--sky:url('+pathFor(bg)+')\">","style=\"--sky:url('+(!between&&['memory','intro','playing'].includes(kind)&&current().stageArt?.src||pathFor(bg))+')\">")
// A gift that arrives with painted pictures gets them ready before they are shown.
replace('d=payload;warmScenes(d);','d=payload;warmScenes(d);for(const stop of d.stops){castOf(stop);if(stop.stage&&stop.stageOf===String(stop.body??\'\').trim())stagePlate(stop.stage)}')
// The playable layer reports stars and a score, and follows a mouse without
// a held button where a game asks for it.
replace("win:opts.win||(()=>{}),easy:!!opts.easy}","win:opts.win||(()=>{}),result:opts.result||(()=>{}),easy:!!opts.easy}")
replace('win,say:status,easy}))','win,say:status,easy,result:r=>{route.mark=r;route.marks=Object.assign([],route.marks);route.marks[checkpoint]=r}}))')
replace('  if(e.pointerId!==pressed||over||paused||!handler.move)return',`  if(handler?.hover&&pressed===null&&e.pointerType==='mouse'&&!over&&!paused&&painted){handler.move(...pos(e));return}
  if(e.pointerId!==pressed||over||paused||!handler.move)return`)
replace('function coach(g,solo=false){','function coach(g,solo=false){if(g.directed)return g.preview();')
replace('let words=instructions(g,true)',`let words=(g.plan?'<p dir="auto" class="writing">'+esc(g.story)+'</p>':'')+instructions(g,!g.plan)`)
replace('if(solo&&route.own){','if(solo&&route.own&&!g.plan){')
replace('photo:source?.photo};','photo:source?.photo,plan:source?.plan};')
replace('value.stops.map(m=>venues[m.id])','value.stops.flatMap(m=>[venues[m.id],directScene(m.plan)??venues[m.id]])')
replace('filter(m=>m.id>=0).map(m=>venues[m.id])','filter(m=>m.id>=0).flatMap(m=>[venues[m.id],directScene(m.plan)??venues[m.id]])')
replace('let i=venues[g.id],k=g.group;','let i=directScene(g.plan)??venues[g.id],k=g.group;')
replace('stage(g.id,instant?0:time);','stage(g.id,instant?0:time,directScene(g.plan)??-1);')
replace('stage(g.id,instant?0:T);','stage(g.id,instant?0:T,directScene(g.plan)??-1);')
replace('function vignette(g,elapsed,finish=false){','function vignette(g,elapsed,finish=false){if(g.plan&&!finish)return g.cameo(elapsed);')
replace('const lead=solo?0:1.15','const lead=g.plan?1.7:solo?0:1.15')
replace('?venues[current().id]:','?(directScene(current().plan)??venues[current().id]):')
replace('plate(venues[g.id]);plate(ex.place)','plate(directScene(g.plan)??venues[g.id]);plate(ex.place)')
replace("const keys=g.id===51?", "const keys=g.directed?'':g.id===51?")
replace('if(untouched&&m.manual!==false)pick=draftPick(storyGame(m))','if(untouched&&m.manual!==false)pick=m.plan?{id:m.id,title:m.plan.title,plan:m.plan}:draftPick(storyGame(m))')
replace('}else winner=pick?storyGame({...m,id:pick.id}):choices[0]',`}else winner=pick?storyGame({...m,id:pick.id,plan:pick.plan||null}):choices[0]`)
replace('m.id=winner.id;m.fixed=true;', 'if(winner.plan)m.plan=winner.plan;else delete m.plan\n   m.id=winner.id;m.fixed=true;')
replace('if(copy)m.body=g.example',`delete m.plan
  if(site?.scenes){
   if(copy)m.body=g.example
   delete m.pick;m.id=-1;m.fixed=false;m.manual=false;m.feel=-1
   save();back();return
  }
  if(copy)m.body=g.example`)
replace('function ticketLabel(){',"function ticketLabel(){\n  if(m.plan)return 'Your scene'")
replace('notePads.delete(m);m.body=val;', 'notePads.delete(m);delete m.plan;if(pick?.plan){pick=null;delete m.pick}m.body=val;')
replace('if(untouched){\n   untouched=false',`if(area.value!==m.body)resetDesign?.()
  if(area.value!==m.body&&m.plan){
   delete m.plan;pick=null;delete m.pick;$('pick-hint').textContent=hints[of]
  }
  if(untouched){
   untouched=false`)
replace('const reserve=m=>Object.assign(m,{id:-1','const reserve=m=>Object.assign(m,{plan:undefined,id:-1')
replace('if(valid){delete m.pick;m.place=name;', 'if(valid){delete m.plan;delete m.pick;m.place=name;')
replace('source.id=match.id','source.id=custom.id;source.plan=custom\n   if(!readyMoment(source))return false')

// Old links and offline players still decode every earlier game. A draft
// resumed in the live editor keeps its words and photos, but it cannot reach
// checkout with a stale id or a renderer that fell back to an old activity.
replace('const validMoment=m=>m.body.trim()&&games[m.id];',`function generatedPlan(plan,id,body){
 if(plan?.mode!=='composed'||!Number.isInteger(plan.review)||!games[id]||!validStory(plan,id))return false
 const words=String(body||'').trim(),{objects,beats}=plan.score
 return [...objects,...beats].every(part=>words.includes(part.source))
}
function composedCard(m){
 if(!generatedPlan(m?.plan,m?.id,m?.body))return null
 try{
  const g=storyGame(m)
  return g?.composed===true&&g.plan&&typeof g.build==='function'&&typeof g.preview==='function'?g:null
 }catch{return null}
}
function completeArt(plan,words,cast,background){
 const objects=plan.score.objects,parts=cast?.parts
 return !!background&&FlightLinks.validPhoto(background)&&cast?.of===words&&
  Array.isArray(parts)&&parts.length===objects.length&&objects.every(({name},i)=>{
   const p=parts[i]
   return p?.name===name&&p.role===(i?'thing':'main')&&typeof p.art==='string'&&
    p.art.startsWith('data:image/png;base64,iVBOR')&&p.art.length<=6000
  })
}
function readyMoment(m){
 return m?.plan?.visualReview===true&&!!composedCard(m)&&m.stageOf===m.body.trim()&&
  completeArt(m.plan,m.stageOf,m.cast,m.stage)
}
const validMoment=m=>m.body.trim()&&games[m.id]&&(!site||!!payload||readyMoment(m));`)

// Only service-generated designs can enter new storefront stops. Old links,
// offline files and purchased drafts retain their saved game and artwork.
replace("+(locked?(drawing?'<span class=\"muted\">Drawing…</span>':''):btn(handpicked()?'Lock my pick':'Lock &amp; match',()=>draw(false),'hot','id=\"lf-lock\"'))", "+(drawing?'<span class=\"muted\">Saving your game…</span>':fromReview||locked?'':btn(designBusy&&step<3?'Go on to memory '+(step+1)+' while this is made':written()?'Finish later':'Skip for now',()=>edit(step+1),'bare moment-link','id=\"lf-skip\"'))")

replace("btn('Change game',change,'bare moment-link')", "btn('Redesign',unlock,'bare moment-link')")
// A saved memory shows the things that were painted for it.
replace(`'<p class="muted">'+esc(quickCue(g))+'</p>`,`(m.cast&&m.cast.of===m.body.trim()&&Array.isArray(m.cast.parts)?'<p class="cast-strip" aria-label="Painted for this memory">'+m.cast.parts.slice(0,12).filter(part=>typeof part?.art==='string'&&/^data:image\\/png;base64,[A-Za-z0-9+/]+=*$/.test(part.art)&&part.art.length<=6000).map(part=>'<img alt="'+esc(String(part.name||''))+'" title="'+esc(String(part.name||''))+'" src="'+part.art+'">').join('')+'</p>':'')+'<p class="muted">'+esc(quickCue(g))+'</p>`)
replace("btn('Try game',()=>trial(g,()=>{back();$('openExample')?.click()},()=>set(g)))", "btn('See example',()=>trial(g,()=>{back();$('openExample')?.click()}))")
replace("m.body.trim()?'Choose a game':'Add a memory'", "m.body.trim()?'No game yet':'No memory yet'")
replace("trial(g,()=>back(i),()=>choose?choose(g):takeGame(g),source,choose?'Use game':'Use in my gift')","trial(g,()=>back(i),null,source)")
replace("solo?btn('Use in my gift',()=>takeGame(g))", "solo?btn('Design my own',()=>site?site.go('create'):home())")
replace("use(i){if(games[i]){trial(games[i],home);takeGame(games[i])}}", "use(i){if(games[i])trial(games[i],home)}")
replace('if(!another&&!confirmArt())return', 'if(another||!pick?.plan||!readyMoment({...m,id:pick.id,plan:pick.plan}))return')
replace('const choices=shortlist()\n  if(another)', 'const choices=[pick.plan].map(plan=>storyGame({...m,id:plan.id,plan}))\n  if(another)')
replace('reel=[...others.slice(0,9).reverse(),winner,others[0]]', 'reel=[winner,winner,winner]')
replace("if(instant)finish()\n  else setTimeout(finish,1990)", "finish()")
replace('function paintDraw(t){',`function paintDraw(t,dt=0){
  if(designPreview&&!designBusy&&!drawing){
   const age=instant?0:max(0,(performance.now()-designPreview.started)/1000)
   designPreview.render(age,instant?0:min(.06,dt||.016))
   return
  }
  if(designBusy&&!drawing){
   const age=instant?0:t
   stage(0,age,d.place)
   rect(0,0,600,360,'#40164322')
   const fly=instant?0:age*.86
   for(const side of [-1,1]){
    const x=300+side*128,y=292+sin(fly*5+side)*4
    oval(x,292,40,7,'#34193666');pilot(x,y,1.85,'cheer',-side,side>0)
   }
   for(let j=0;j<5;j++){
    const k=fly+j*PI*.4,x=300+cos(k)*127,y=135+sin(k)*54
    dot(x,y,28,'#552b42');dot(x,y,25,'#fff0c8')
    pixelCharm(['✉','♥','⭐','🐸','🍪'][j],x,y,40,age)
   }
   stardust(300,135,age,30,194,92)
   return
  }`)
replace("const tag=solo?groups[g.group]", "const tag=solo?(g.plan?'Your game':groups[g.group])")
replace("let offer=false,ranking=null","if(site?.scenes&&!readyMoment(m))pick=null\n let offer=false,ranking=null")
// The final controller owns its instructions. A generated plate-guard
// setup must never compete with a lap-based chase on the same screen.
replace("g.plan?'<p dir=\"auto\" class=\"writing\">'+esc(g.story)", "g.plan?'<p dir=\"auto\" class=\"writing\">'+esc(g.story)+(sceneCue(g)&&sceneCue(g)!==quickCue(g)?'</p><p class=\"gold\" dir=\"auto\">'+esc(sceneCue(g)):'')")
replace('function quickCue(g){',`function sceneCue(g){
 const actual=g.specialist||g.chapterTips||g.plan?.chosenPlay||g.tip&&g.plan?.mode==='guard'&&g.plan.edition===2
 return actual?g.tip||'':g.plan?.challenge?.setup||''
}
function quickCue(g){`)
// Give the recipient the whole memory only after play. Highlight the actual
// callback in its original sentence. Separately edited endings still appear.
replace(`const ending=skip||!route.solo?'':'<p class="gold">'+esc(g.ending)+'</p>'`,`
 const words=String(m.body||''),line=g.plan?String(g.ending||'').trim():''
 const quoteAt=line&&line.length>=2&&line.length<words.trim().length*.85?words.lastIndexOf(line):-1
 const whole=line&&words.trim().replace(/[.。]$/,'')===line.replace(/[.。]$/,'')||line.length>=words.trim().length*.85&&words.includes(line)
 const exact=quoteAt>=0
 const written=exact&&!skip?
  esc(words.slice(0,quoteAt))+'<mark style="color:inherit;background:#ffdf84;padding:0 .04em;border-radius:3px;box-decoration-break:clone">'+esc(line)+'</mark>'+esc(words.slice(quoteAt+line.length)):
  esc(words)
 const mark=!skip&&g.plan&&route.marks?.[route.n]
 const ending=(mark?'<p class="gold run-mark" role="img" aria-label="'+mark.stars+' of 3 stars, '+mark.score+' points">'+'★'.repeat(mark.stars)+'<span style="opacity:.35">'+'★'.repeat(3-mark.stars)+'</span> &nbsp;'+mark.score+(mark.fresh?' · New best!':mark.best>mark.score?' · Best '+mark.best:'')+'</p>':'')+(g.plan?
  ((g.plan.challenge&&!skip&&!g.specialist&&!g.plan.chosenPlay&&!g.chapterTips)?'<p class="gold" dir="auto">'+esc(g.plan.challenge.payoff)+'</p>':'')+
  (exact||whole?'':'<p dir="auto">'+esc(g.ending)+'</p>'):
  skip||!route.solo?'':'<p class="gold">'+esc(g.ending)+'</p>')`)
replace(`illustrated(m,n-1,'<p dir="auto" class="writing">'+esc(m.body)+'</p>')`,`illustrated(m,n-1,'<p dir="auto" class="writing">'+written+'</p>')`)
replace("if(g.plan&&!finish)return g.cameo(elapsed);","if(g.plan)return g.cameo(elapsed,finish);")
replace("const lead=g.plan?1.7:solo?0:1.15","const lead=g.plan?2.7:solo?0:1.15")
replace("stage(g.id,instant?0:time,directScene(g.plan)??-1);","stageArt=g.stageArt||null;stage(g.id,instant?0:time,directScene(g.plan)??-1,0,g.plan?.illustration?.sky);stageArt=null;g.worldInk?.(instant?0:time);")
replace("stage(g.id,instant?0:T,directScene(g.plan)??-1);","stageArt=g.stageArt||null;stage(g.id,instant?0:T,directScene(g.plan)??-1,0,g.plan?.illustration?.sky);stageArt=null;g.worldInk?.(instant?0:T);")
replace("g.title,route.solo?groups[g.group]", "g.title,route.solo?(g.plan?'Your game':groups[g.group])")

// Existing games keep their instructions, controls and hit boxes. Score
// badges replace only reserved art. Court colors do not change target cues.
replace('pixelCharm(api.look?.badge||badgeSymbol(stamp),36,29,30,t)','pixelCharm(api.storyBadge||api.look?.badge||badgeSymbol(stamp),36,29,30,t)')
replace('const kit={get n(){return score},get misses()', 'const kit={racketColor:api.racketColor,get n(){return score},get misses()')
replace('oval(0,0,14,19,I);oval(0,0,11,16,B)','oval(0,0,14,19,I);oval(0,0,11,16,q.racketColor||B)')
replace('other,null,{sport,stroke})','other,null,{sport,stroke,tint:other?null:g.racketColor})')
replace("{kind:'bat',key:grip.sport}", "{kind:'bat',key:grip.sport,tint:grip.tint}")
replace("cache=kind+'_'+k+'_'+f+'_'+index","cache=kind+'_'+k+'_'+f+'_'+index+(v.tint?'_'+v.tint:'')")
replace("dot(50,35,rx+4, k==='squash'?G:bird?B:R,31,I)","dot(50,35,rx+4,v.tint||(k==='squash'?G:bird?B:R),31,I)")
replace("box(24,13,51,47,pong?'#ff5665':'#7de5db',24)","box(24,13,51,47,v.tint||(pong?'#ff5665':'#7de5db'),24)")
replace("const pins=giftPin()+starStrip(true)", "const pins=giftPin()+letterStamps()+starStrip(true)")
replace("esc(sender)+'</span></div>'+illustrated(m,n-1", "esc(sender)+'</span></div>'+pinForLetter(g,skip)+illustrated(m,n-1")
replace("function status(s){let el=$('hud');", "function status(s){let el=$('catalog-cue')||$('hud');")
replace("aria-live=\"polite\">'+esc(cue)+'</div>'+closeup(instructions(g),", "aria-live=\"polite\">'+(g.pins?token(route.letterPins?.[route.n]||g.pins[0],true).replace('<canvas ','<canvas style=\"display:inline-block;width:27px;height:27px;vertical-align:middle;margin-right:7px\" ')+'<span id=\"lf-catalog-cue\">'+esc(cue)+'</span>':esc(cue))+'</div>'+closeup(instructions(g),")
// A phone held upright shows the playfield small. Say that turning it helps.
// The line is hidden unless the stylesheet finds a narrow touch screen.
replace(`(intro?'<p class="writing">'+esc(g.story)+'</p>':'')+'</details>'`,`(intro?'<p class="writing">'+esc(g.story)+'</p>':'')+'</details><p class="turn-hint" style="display:none">Turn your phone sideways for a bigger game.</p>'`)
// A trial keeps the stage painted for its memory when play starts.
replace('photo:source?.photo,plan:source?.plan};','photo:source?.photo,plan:source?.plan,stage:source?.stage,stageOf:source?.stageOf,cast:source?.cast};')
installMemoryContinuity(replace)
// The editor and recipient share the same avatar renderer. Keep the public
// image separate from the printable card (QR) and private letter keepsake.
const method=code.match(/  async portrait\(node,gift\)\{[\s\S]*?\n  \},/)?.[0]
if(!method)throw Error('Update archive portrait integration')
replace(method,'  portrait:archivePortrait,')
replace('function storefront(){',method.replace('  async portrait','async function archivePortrait').slice(0,-1)+'\nfunction storefront(){')
replace('}else if(!site)home()',` if(!packed&&typeof window!=='undefined')window.GiftArchive?.recipient(root.querySelector('.enter:not(.departed) .delivery .copy'),payload,archivePortrait,false)
}else if(!site)home()`)
replace("if(!site&&!route.solo)try{localStorage.setItem(giftMark(),'1')}catch{}",`if(!site&&!route.solo)try{localStorage.setItem(giftMark(),'1')}catch{}
 if(payload&&!packed&&typeof window!=='undefined')window.GiftArchive?.recipient(root.querySelector(live+'.keep'),payload,archivePortrait,true)`)
finish()
start('dist/checkout.js')
replace("    if(!id && (route==='gifts' || saved.length)){",`    if(!id && route==='gifts' && typeof window!=='undefined' && window.GiftArchive){
      try{
        return await window.GiftArchive.list(panel,saved,{unpack,request,studio,open:id=>host.go('gifts/'+id),refresh:()=>host.go('gifts')})
      }catch{panel.classList.remove('pys-shelf')}
    }
    if(!id && (route==='gifts' || saved.length)){`)
replace("action(row,'Share',()=>navigator.share({title:'A gift for '+gift.to,url}).catch(()=>{}),'green')",
 "action(row,'Send private link',()=>navigator.share({title:'A gift for '+gift.to,url}).catch(e=>{if(e.name!=='AbortError')msg.textContent='Use Copy gift link and send it privately.'}),'green')")
replace('    let redraw=()=>{}',`    const warning=document.createElement('p')
    warning.textContent='Anyone with this link can see your photos and read your letter. Send it privately.'
    row.before(warning)
    if(typeof window!=='undefined')window.GiftArchive?.ready(panel,gift,studio.portrait)
    let redraw=()=>{}`)
finish()

// Keep the generated player, editor, decoder and styles together on refresh.
// Old links are still served at their original paths, including /game#gift.
const bundles=['gift-archive.js','flight.css','pixel-store.js','pixel-flight.js','flight-links.js','reactions.js','checkout.js','gift-vault.js','gift-card.js','style.css','holiday.css']
const revision=createHash('sha256')
bundles.push('flight-stories.js','calm.css')
for(const name of bundles)revision.update(file(out+'dist/'+name))
const version=revision.digest('hex').slice(0,12)
for(const name of ['index.html','flight.html']){
 const html=out+'dist/'+name
 let content=file(html)
 for(const bundle of bundles)content=content.replaceAll(bundle+'"',bundle+'?v='+version+'"')
 write(html,content)
}
// Pages with real addresses: one per occasion, a not-found page, the sitemap
// and robots.txt. The price comes from the Worker so the two cannot disagree.
const cents=Number(file('worker.js').match(/^const AMOUNT = (\d+)$/m)?.[1])
if(!Number.isSafeInteger(cents)||cents<=0)throw Error('Update the price lookup for the occasion pages')
const price='$'+(cents/100).toFixed(2)
const pagesVersion=createHash('sha256').update(pagesCSS).digest('hex').slice(0,12)
write(out+'dist/pages.css',pagesCSS)
{
 const built=out+'worker.js'
 const source=file(built)
 if(source.split('const BUILDS = []').length!==2)throw Error('Update integration in worker.js for the build versions')
 write(built,source.replace('const BUILDS = []','const BUILDS = '+JSON.stringify([version,pagesVersion])))
 execFileSync(process.execPath,['--check',built])
}
const taken=new Set()
for(const page of pages){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(page.slug)||taken.has(page.slug)||existsSync('dist/'+page.slug+'.html')||existsSync('dist/'+page.slug))
  throw Error('Occasion page address is taken or invalid: '+page.slug)
 taken.add(page.slug)
 for(const art of [page.art,page.art+'-s'])if(!existsSync('dist/pages/'+art+'.webp'))throw Error('Missing artwork for '+page.slug+': pages/'+art+'.webp')
 const html=renderPage(page,{price,css:pagesVersion})
 if(html.includes('$PRICE'))throw Error('Unfilled price on '+page.slug)
 write(out+'dist/'+page.slug+'.html',html)
}
for(const shot of ['hoops','duet','umbrella'])if(!existsSync('dist/pages/game-'+shot+'.webp'))throw Error('Missing game cover: pages/game-'+shot+'.webp')
write(out+'dist/404.html',renderNotFound({css:pagesVersion}))
write(out+'dist/sitemap.xml',sitemap(new Date().toISOString().slice(0,10)))
write(out+'dist/robots.txt',robots())
{
 const html=out+'dist/index.html'
 let content=file(html)
 const swap=(a,b)=>{if(content.split(a).length!==2)throw Error('Update integration in index.html for '+a);content=content.replace(a,()=>b)}
 swap('<!--occasions-->',occasionLinks())
 swap('</head>','<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'Product',
  name:'PlayYourStory personalized game gift',
  description:'A game gift made from three of your memories. You both become the characters, and your letter waits at the end.',
  image:siteOrigin+'/share.jpg',brand:{'@type':'Brand',name:'PlayYourStory'},
  offers:{'@type':'Offer',price:(cents/100).toFixed(2),priceCurrency:'USD',availability:'https://schema.org/InStock',url:siteOrigin+'/'}}).replace(/</g,'\\u003c')+'</script>\n</head>')
 write(html,content)
}
// The retired shop script no longer offers a local editor to stale embeds.
write(out+'dist/shop.js', "if(location.pathname==='/'||location.pathname==='/index.html')location.replace('/?studio="+version+"#create')\n")
for(const name of ['pixel-flight.js','pixel-store.js','index.html']){
 const current=file(out+'dist/'+name)
 if(/lf-lock|Lock (?:&amp;|&) match|Lock my pick|That scene is already on your route/i.test(current))
  throw Error('Retired controls found in '+name)
}
// The storefront describes the gift, not the tools. The privacy page still says
// that text goes to an outside service and links to its data policy.
for(const name of ['gift-archive.js','index.html','pixel-store.js','pixel-flight.js','reactions.js','checkout.js','gift-vault.js','Gift-Studio.html','flight.html','lantern.js','friends.js','critters.js','404.html',...pages.map(page=>page.slug+'.html')]){
 const file=out+'dist/'+name
 const found=existsSync(file)&&read(file,'utf8').replace(/base64,[A-Za-z0-9+/=]+/g,'').match(/.{0,40}(?:\bAI\b|\bA\.I\.|\bChatGPT\b|人工智能|[Aa]rtificial intelligence).{0,40}/u)
 if(found)throw Error('Tool wording found in '+name+': '+found[0])
}
for(const part of ['worker.js','feedback.js','dist/gift-archive.js','dist/checkout.js','dist/reactions.js','dist/pixel-flight.js','dist/pixel-store.js','dist/flight-links.js']){
 execFileSync(process.execPath,['--check',out+part])
}

function feedbackServer(){
// D1-only analytics. Never trust the browser for sales or expose a public stats API.
const stages = new Set(['visit','trial','trial_win','editor','first_stop','three_stops',
  'review_screen','preview','checkout_click','scene_request','scene_accepted','scene_ready','scene_detail','scene_fallback','fit_yes','fit_almost','fit_no','paint_ready','paint_kept',
  // The sender switched the designed game to another way of playing it.
  'way_changed',
  // The sender asked for another drawing of an object, or drew on it.
  'icon_redrawn','icon_drawn',
  // A stage was painted for a memory.
  'stage_painted','cast_painted','scene_kept_away',
  // Counts only. No words, frames, scores or picture names.
  'cast_redo','game_review_good','game_review_weak','game_review_unavailable','game_repainted',
  // The sender changed the place, hour, weather or object picture.
  'setting_changed',
  // Why a design ended without a game.
  'fall_daily','fall_visitor','fall_busy','fall_timeout','fall_provider','fall_error','fall_invalid','fall_network',
  // Which kind of link brought a visit (src_) and a checkout click (buy_). Never an address.
  ...['gift','page','tiktok','instagram','youtube','reddit','x','facebook','pinterest','search','other','direct'].flatMap(name=>['src_'+name,'buy_'+name])])
const schema = [
  'CREATE TABLE IF NOT EXISTS pys_counts(day TEXT,stage TEXT,n INTEGER NOT NULL,PRIMARY KEY(day,stage))',
  'CREATE TABLE IF NOT EXISTS pys_delivery(id TEXT PRIMARY KEY,opened TEXT,letter TEXT)',
  'CREATE TABLE IF NOT EXISTS pys_replies(id TEXT PRIMARY KEY,day TEXT,box TEXT NOT NULL,rating INTEGER,review TEXT,allow_quote INTEGER NOT NULL DEFAULT 0)',
  `CREATE VIEW IF NOT EXISTS pys_funnel AS
    SELECT * FROM (SELECT day,stage,n FROM pys_counts
    UNION ALL SELECT date(paid_at,'unixepoch'),'paid',count(*) FROM gift_orders
      WHERE mode='live' AND paid_at IS NOT NULL GROUP BY 1)
    UNION ALL SELECT opened,'gift_open',count(*) FROM pys_delivery WHERE opened IS NOT NULL GROUP BY 1
    UNION ALL SELECT letter,'letter_open',count(*) FROM pys_delivery WHERE letter IS NOT NULL GROUP BY 1
    UNION ALL SELECT day,'reaction',count(*) FROM pys_replies GROUP BY 1
    UNION ALL SELECT day,'review',count(*) FROM pys_replies WHERE rating IS NOT NULL GROUP BY 1`
]
const ok = (code=200,body={})=>Response.json(body,{status:code,headers:{'cache-control':'no-store, private','cross-origin-resource-policy':'same-origin'}})
// One migration per isolate, with a retry after transient failures.
let ready
async function install(db){
  if(!ready)ready=db.batch(schema.map(sql=>db.prepare(sql))).catch(e=>{ready=null;throw e})
  await ready
}
async function feedback(req,env,origin,readBody){
  if(req.method!=='POST')return ok(405)
  if(req.headers.get('origin')!==(env.SITE_ORIGIN||origin)||
     req.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return ok(403)
  if(!env.DB||env.STRIPE_MODE!=='live')return ok(503)
  if(env.PYS_FEEDBACK_LIMIT){
    const result=await env.PYS_FEEDBACK_LIMIT.limit({key:req.headers.get('cf-connecting-ip')||'local'})
    if(!result.success)return ok(429)
  }
  let body
  try{body=JSON.parse(await readBody(req,4096))}catch{return ok(400)}
  if(!body||typeof body!=='object'||Array.isArray(body))return ok(400)
  const {stage,id,box,rating,review,quote}=body
  const count=stages.has(stage)
  if(!count&&!['gift_open','letter_open','read','reply'].includes(stage))return ok(400)
  if(!count&&(typeof id!=='string'||!/^[a-f0-9]{32}$/.test(id)))return ok(400)
  const fields=count?['stage']:stage==='reply'?['stage','id','box','rating','review','quote']:['stage','id']
  if(Object.keys(body).some(k=>!fields.includes(k)))return ok(400)
  const db=env.DB
  const day=new Date().toISOString().slice(0,10)
  if(!count&&!await db.prepare("SELECT 1 FROM gift_orders WHERE id=? AND mode='live' AND paid_at IS NOT NULL").bind(id).first())return ok(404)
  await install(db)
  if(count){
    await db.prepare('INSERT INTO pys_counts VALUES (?,?,1) ON CONFLICT(day,stage) DO UPDATE SET n=n+1').bind(day,stage).run()
  }else if(stage==='read'){
    return ok(200,{box:(await db.prepare('SELECT box FROM pys_replies WHERE id=?').bind(id).first())?.box||null})
  }else if(stage==='reply'){
    if(typeof box!=='string'||!/^[A-Za-z0-9_-]{40,1520}$/.test(box)||
       typeof quote!=='boolean'||typeof review!=='string'||review.length>320||
       /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(review)||
       !(rating===null||Number.isInteger(rating)&&rating>=1&&rating<=5)||
       (rating===null&&(review||quote))||(quote&&!review.trim()))return ok(400)
    const sent=await db.prepare('INSERT OR IGNORE INTO pys_replies(id,day,box,rating,review,allow_quote) VALUES (?,?,?,?,?,?)')
      .bind(id,day,box,rating,review.trim()||null,Number(quote)).run()
    if(!sent.meta.changes)return ok(409)
  }else{
    await db.prepare(`INSERT INTO pys_delivery(id,opened,letter) VALUES(?,?,?)
      ON CONFLICT(id) DO UPDATE SET opened=coalesce(opened,excluded.opened),letter=coalesce(letter,excluded.letter)`)
      .bind(id,day,stage==='letter_open'?day:null).run()
  }
  return ok()
}

}

function feedbackUI(){
// Optional, online only. No customer text, page URLs or identifiers in the browser funnel.
;(()=>{
  'use strict'
  if(location.protocol==='file:')return
  const $=s=>document.querySelector(s)
  const gift=location.hash.match(/^#open=([a-f0-9]{32})\.([\w-]{43})$/)
  const recipient=document.body.classList.contains('for-recipient')
  if(recipient&&!gift)return
  async function api(body){
    const res=await fetch('/api/feedback',{method:'POST',headers:{'Content-Type':'application/json'},
      cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',keepalive:true,
      signal:AbortSignal.timeout?.(10000),body:JSON.stringify(body)})
    if(!res.ok)throw Error(String(res.status))
    return res.json()
  }
  const allowed=navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl
  const key='pys.stages.1'
  let log={last:0,seen:[]}
  try{if(allowed&&!recipient)log=JSON.parse(sessionStorage.getItem(key))||log}catch{}
  function count(stage){
    if(!allowed)return
    const now=Date.now()
    if(!recipient&&(now-log.last>=1800000||!Array.isArray(log.seen)))log={last:now,seen:[]}
    if(log.seen.includes(stage))return
    log.seen.push(stage);log.last=now
    if(!recipient)try{sessionStorage.setItem(key,JSON.stringify(log))}catch{}
    api(recipient?{stage,id:gift[1]}:{stage}).catch(()=>{})
  }
  // Which kind of link brought this visit: one name from a short list. The
  // address, the search words and the campaign text never leave the browser.
  const channels=['gift','page','tiktok','instagram','youtube','reddit','x','facebook','pinterest','search','other','direct']
  function channel(){
    if(channels.includes(log.src))return log.src
    let tag='',host=''
    try{
      const query=new URLSearchParams(location.search)
      tag=(query.get('from')||query.get('utm_source')||query.get('ref')||'').toLowerCase().slice(0,40)
      host=document.referrer?new URL(document.referrer).hostname.toLowerCase():''
    }catch{}
    if(host===location.hostname)host=''
    const text=tag+' '+host,app=navigator.userAgent||''
    const name=tag==='gift'?'gift':/(^|-)gift(-|$)/.test(tag)?'page':
      /tiktok/.test(text)||/TikTok|musical_ly|Bytedance/i.test(app)?'tiktok':
      /instagram/.test(text)||/Instagram/.test(app)?'instagram':
      /youtube|youtu\.be/.test(text)?'youtube':/reddit/.test(text)?'reddit':
      /twitter|(^| |\.)x\.com|(^| |\.)t\.co$/.test(text)?'x':
      /facebook|(^| |\.)fb\./.test(text)||/FBAN|FBAV/.test(app)?'facebook':/pinterest/.test(text)?'pinterest':
      /google\.|bing\.|duckduckgo|yahoo\.|baidu|yandex|ecosia|search\.brave/.test(host)?'search':
      tag||host?'other':'direct'
    log.src=name
    return name
  }
  const utf=s=>new TextEncoder().encode(s)
  const from64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0))
  async function replyKey(id,key){
    const original=await crypto.subtle.importKey('raw',from64(key),'HKDF',false,['deriveKey'])
    return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:utf(id),info:utf('pys.reply.v1')},
      original,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  }
  async function seal(id,key,answer){
    const iv=crypto.getRandomValues(new Uint8Array(12))
    const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await replyKey(id,key),utf(answer))
    return btoa(String.fromCharCode(...iv,...new Uint8Array(data))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
  }
  async function open(id,key,box){
    const data=from64(box)
    const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},await replyKey(id,key),data.slice(12))
    return new TextDecoder().decode(bytes)
  }
  const sheet=document.createElement('style')
  sheet.textContent=`
    #lantern .pys-reply{display:grid;gap:12px;text-align:left;min-width:0;
      background:#fff7e7;padding:16px;border:2px solid #edca9d;border-radius:15px;
      color:#532039;font:16px/1.45 DM,system-ui,sans-serif;overflow-wrap:anywhere}
    #lantern .pys-reply *{box-sizing:border-box;min-width:0;max-width:100%}
    #lantern .pys-reply .pys-h{font:700 21px Story,Georgia,serif;color:#932a43}
    #lantern .pys-reply label{display:grid;gap:5px;font-size:15px}
    #lantern .pys-reply p{font-size:15px;margin:0;white-space:pre-wrap;color:#6f4051}
    #lantern .pys-reply [role=status]:empty{display:none}
    #lantern .pys-reply button{min-height:44px;white-space:normal;height:auto}
    #lantern .pys-reply .pys-picks{display:flex;flex-wrap:wrap;gap:7px}
    #lantern .pys-reply .pys-picks button{font-size:15px;flex:1 1 115px;border:2px solid #eed2ad;box-shadow:none;
      background:#fff;color:#622037;padding:8px;border-radius:12px}
    #lantern .pys-reply button[aria-pressed=true]{background:#ffd5be;border-color:#9a2d4c}
    #lantern .pys-reply label.pys-ok{display:flex;align-items:flex-start;gap:10px}
    #lantern .pys-ok input{width:20px;height:20px;min-width:20px;margin:0;accent-color:#16736a;appearance:auto}
    #lantern .pys-reply select,#lantern .pys-reply textarea{font:16px DM,system-ui,sans-serif;display:block;width:100%;padding:10px;background:#fff;color:#402034}
    #lantern .pys-reply summary{cursor:pointer;font-weight:700;padding-block:8px}
    #lantern .pys-reply details>div{display:grid;gap:10px}
  `
  function card(after){
    if(!sheet.isConnected)document.head.append(sheet)
    const el=document.createElement('section')
    el.className='pys-reply'
    after.after(el)
    return el
  }
  let done=false
  function respond(after){
    const [,id,key]=gift
    const el=card(after)
    const complete=message=>{
      done=true
      el.innerHTML='<p role="status"></p>'
      el.firstElementChild.textContent=message
    }
    if(done)return complete('A reply has already been sent for this gift.')
    el.innerHTML=`
      <div class="pys-h">Send a little love back</div>
      <p>One reply per gift. Anyone with the full gift link can read it in My gifts.</p>
      <div class="pys-picks" role="group" aria-label="Pick a reaction">
        <button type="button" aria-pressed="false">❤️ I loved it</button>
        <button type="button" aria-pressed="false">🥹 I teared up</button>
        <button type="button" aria-pressed="false">😂 So us!</button>
      </div>
      <label>A note for the sender (optional)<textarea dir="auto" rows="2" maxlength="240" autocomplete="off" placeholder="I still remember…"></textarea></label>
      <details><summary>Review the game (optional)</summary><div>
        <p>Your rating and review go to PlayYourStory. Leave out names and personal details.</p>
        <label>How was it?<select><option value="">Skip review</option>
          <option value="5">5 stars</option><option value="4">4 stars</option>
          <option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option>
        </select></label>
        <label>Review<textarea rows="2" dir="auto" maxlength="320" autocomplete="off"></textarea></label>
        <label class="pys-ok"><input type="checkbox">PlayYourStory may quote my review publicly without my name.</label>
      </div></details>
      <button type="button" class="green">Send reply</button>
      <p role="status"></p>`
    const buttons=el.querySelectorAll('.pys-picks button')
    const [note,review]=el.querySelectorAll('textarea')
    const stars=el.querySelector('select'),quote=el.querySelector('input')
    const send=el.querySelector('.green'),status=el.querySelector('[role=status]')
    let reaction=''
    for(const button of buttons)button.onclick=()=>{
      reaction=reaction===button.textContent?'':button.textContent
      for(const b of buttons)b.setAttribute('aria-pressed',String(b.textContent===reaction))
    }
    stars.onchange=()=>send.textContent=stars.value?'Send reply & review':'Send reply'
    send.onclick=async()=>{
      if(send.disabled)return
      const answer=[reaction,note.value.trim()].filter(Boolean).join('\n')
      if(!answer){status.textContent='Choose a reaction or write a short note.';return}
      if(!stars.value&&(review.value.trim()||quote.checked)){
        el.querySelector('details').open=true;stars.focus()
        status.textContent='Pick a rating or clear your review.';return
      }
      if(quote.checked&&!review.value.trim()){
        el.querySelector('details').open=true;review.focus()
        status.textContent='Write a review or uncheck permission to quote.';return
      }
      const data={stage:'reply',id,rating:+stars.value||null,review:review.value.trim(),quote:quote.checked}
      const fields=el.querySelectorAll('button,textarea,select,input')
      fields.forEach(b=>b.disabled=true)
      status.textContent='Sending…'
      try{
        await api({...data,box:await seal(id,key,answer)})
        complete('Your reply is waiting in My gifts.'+(data.rating?' Thanks for reviewing the game!':''))
      }catch(e){
        if(e.message==='409')return complete('A reply has already been sent for this gift.')
        fields.forEach(b=>b.disabled=false)
        status.textContent='Couldn’t send just now. Check your connection and try again.'
      }
    }
  }
  function inbox(after,id,key){
    const el=card(after)
    el.innerHTML='<div class="pys-h">A reply from your gift</div><p dir="auto" role="status">Checking for a reply…</p><button class="bare" type="button">Check again</button>'
    const btn=el.querySelector('button'),text=el.querySelector('p')
    btn.onclick=async()=>{
      btn.disabled=true
      try{
        const {box}=await api({stage:'read',id})
        if(!box)text.textContent='No reply yet. They can leave one after opening your letter online.'
        else{text.textContent=await open(id,key,box);btn.remove()}
      }catch{text.textContent='Couldn’t load a reply just now.'}
      finally{btn.disabled=false}
    }
    btn.onclick()
  }
  function inspect(){
    if(recipient){
      if($('.delivery,.flight'))count('gift_open')
      const letter=$('.letterview article.letter')
      if(letter){
        count('letter_open')
        if(!$('.letterview .pys-reply'))respond(letter)
      }
      return
    }
    if($('#try-one')||$('.ticket-route')||location.hash==='#demo'){count('visit');if(!recipient)count('src_'+channel())}
    if($('.ticket-route')){
      count('editor')
      const ready=i=>$('.ticket-route [data-step="'+i+'"][data-ready=yes]')||
        ($('.ticket-route [data-step="'+i+'"][aria-current=step]')&&$('.match-ticket.just-drawn'))
      if(ready(1)){
        count('first_stop')
        if(ready(2)&&ready(3))count('three_stops')
      }
    }
    if($('.itinerary-check #lf-sharing'))count('review_screen')
    if(location.hash.startsWith('#create')&&$('#lf-touchdown'))count('preview')
    if(!/^#(create|gifts|return|cancel)/.test(location.hash)){
      if($('.flight.playing')&&!$('#lf-sky-score'))count('trial')
    }
    const link=$('#lf-sharing #url'),after=$('#lf-sharing .gift-keep')
    if(link&&after&&!$('#lf-sharing .pys-reply')){
      const match=link.value.match(/#open=([a-f0-9]{32})\.([\w-]{43})$/)
      if(match)inbox(after,match[1],match[2])
    }
  }
  if(!recipient)document.addEventListener('story-milestone',e=>{
    if(['cast_redo','game_review_good','game_review_weak','game_review_unavailable','game_repainted','scene_request','way_changed','icon_redrawn','icon_drawn','setting_changed','stage_painted','cast_painted','scene_kept_away','scene_ready','scene_accepted','scene_detail','scene_fallback','trial_win','fit_yes','fit_almost','fit_no','paint_ready','paint_kept'].includes(e.detail)||/^fall_[a-z]+$/.test(e.detail))count(e.detail)
  })
  if(!recipient)document.addEventListener('click',e=>{
    const button=e.target.closest?.('button')
    if(button?.matches('#lf-sharing .gift-actions button.hot:not(#copy)')){count('checkout_click');count('buy_'+channel())}
  },true)
  new MutationObserver(mutations=>{
    if(mutations.some(m=>[...m.addedNodes].some(el=>el.nodeType===1)))inspect()
  }).observe(document.body,{childList:true,subtree:true})
  inspect()
})()

}
