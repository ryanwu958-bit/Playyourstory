// This pass runs only on the sender's review screen and in the player.
// Keep indices into an existing gift, never copies of its words or pictures.
export function directMemoryGift(gift,validate=validStory,perform=memoryPerformance,mention=confirmedMention,world=memoryWorld){
 const stops=gift?.stops
 if(!Array.isArray(stops)||stops.length!==3||
    !stops.every(m=>m?.plan?.mode==='composed'&&typeof m.body==='string'&&validate(m.plan,m.id)))return null
 const chapters=stops.map(({body,plan})=>{
  const {beats,objects,tone}=plan.score
  const acts=perform(plan.score,body,mention)
  // Use the actual world decision. The same release might be about heat
  // in one memory, and the trajectory of a ball in another. Older scores
  // use the same fallback choice as the world, with no simulation needed.
  const {core,kinds}=world(plan.score,acts)
  const focus=plan.score.physics?.centralBeat??Math.max(0,kinds.indexOf(core))
  const clothing=[{},{}]
  let drawing=null
  for(const [i,a] of acts.entries()){
   const b=beats[i],obj=objects[b.subject]
   if(!mention(body,b.source,'action')||!mention(body,obj.source))continue
   if(a.shape)drawing={shape:a.shape,ink:obj.color,target:a.canvas>=0?a.canvas:-1,beat:i}
   // Use the same wearer as the gesture. Clothing is carried onto the
   // flight only after the player finishes, never into another memory.
   if(!a.wear||plan.outfit==='usual'||beats.slice(i+1).some(n=>n.subject===b.subject&&
      ['leave','hide','scatter','give','spill'].includes(n.effect)))continue
   const look=a.wear==='scarf'?{scarf:obj.color}:
    a.wear==='headphones'?{hat:4}:a.wear==='glasses'?{specs:/sunglasses|墨镜|墨鏡/iu.test(obj.source)?4:1}:
    a.wear==='hat'&&/beanie|knit|毛线帽|毛線帽/iu.test(obj.source)?{hat:1}:
    a.wear==='hat'&&/\bcap\b|棒球帽/iu.test(obj.source)?{hat:5}:null
   if(look)for(const [j,person] of ['recipient','sender'].entries())
    if(a.wearer===person||a.wearer==='together')Object.assign(clothing[j],look)
  }
  return {core,focus,tone,drawing,clothing:clothing.some(q=>Object.keys(q).length)?clothing:null,
   echo:-1,letter:-1}
 })
 const same=chapters.map((q,i)=>chapters.some((p,j)=>i!==j&&q.core===p.core)?i:-1).filter(n=>n>=0)
 memoryCallbacks(stops,gift.note,chapters,mention)
 return {chapters,same,kept:[]}
}

// A repeated motif can decorate the itinerary. Transferring the player's
// mark is stricter. It requires a reference to the very same object, a
// unique surface, and no intervening erasure or replacement.
export function memoryCallbacks(stops,note,chapters,mention){
 const fold=s=>String(s||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ')
 const body=stops.map(m=>fold(m.body)),letter=fold(note)
 const article=/^(?:(?:the|our|my|your|that|this|an?|le|la|el|les|mon|ma|mi|tu)\s+|[这這那][一]?[只隻个個条條张張本把]|[你我]的)/
 const same=/(?:\b(?:(?:very|exact) )?same|\bm[eê]me|\bmism[oa]|同一[只隻个個条條张張本把]?|上次[的那一只隻个個条條张張本把]*)$/u
 const colorWord=/(?:\b(red|blue|green|purple|yellow|pink|white|black|grey|gray|orange|brown)|([红紅蓝藍黄黃绿綠紫白黑粉灰])色?的?)$/u
 const hues={红:'red',紅:'red',蓝:'blue',藍:'blue',绿:'green',綠:'green',黄:'yellow',黃:'yellow',紫:'purple',白:'white',黑:'black',粉:'pink',灰:'grey'}
 const terms=stops.map(m=>m.plan.score.objects.map(({source,item,color})=>{
  if(!mention(m.body,source))return null
  const phrase=fold(source).replace(article,'')
  const noun=phrase.replace(/^(?:(?:(?:very|exact) )?same |m[eê]me |mism[oa] |同一[只隻个個条條张張本把]?|上次[的那一只隻个個条條张張本把]*)/u,'')
   .replace(/^(?:(?:red|blue|green|purple|yellow|pink|white|black|grey|gray|orange|brown) |[红紅蓝藍黄黃绿綠紫白黑粉灰]色?的?)/u,'')
  return noun?{noun,item,color}:null
 }))
 function includes(text,obj,requireSame=false){
  if(!text||!mention(text,obj.noun))return false
  for(let i=text.indexOf(obj.noun);i>=0;i=text.indexOf(obj.noun,i+1)){
   const before=text.slice(0,i).trimEnd()
   const dye=colorWord.exec(before)
   if(dye&&(dye[1]?.replace('gray','grey')||hues[dye[2]])!==obj.color)continue
   const cue=requireSame?same.exec(before.replace(colorWord,'').trimEnd()):null
   if(requireSame&&!cue)continue
   if(mention(text,text.slice(cue?.index??dye?.index??i,i+obj.noun.length)))return true
  }
  return false
 }
 const alike=(a,b)=>a&&b&&a.item===b.item&&a.noun===b.noun
 for(const [i,objects] of terms.entries()){
  const q=chapters[i]
  for(const [j,obj] of objects.entries()){
   if(!obj)continue
   if(q.echo<0&&terms.some((other,k)=>k!==i&&other.some(o=>alike(obj,o)&&obj.color===o.color)))q.echo=j
   if(q.letter<0&&includes(letter,obj))q.letter=j
  }
 }
 // Cleaning the table in a different sentence shouldn't wash a star off
 // a mug. Look for a change to the surface, the mark or a direct pronoun.
 const gone=/\b(?:eras\w*|wash(?:ed|ing)?|wip(?:e[ds]?|ing)|rubbed|scrubb?\w*|cleaned|remov\w*|replac\w*|redrew|repaint\w*|covered up|painted.{0,24} over|crossed out|fell off|peeled|faded|fading|disappeared|worn off|broke|broken|blank|gone|borr\w*|quit[oó]|effac\w*)\b|抹掉|擦[去掉除]|洗[净淨去掉]|换成|換成|盖住|蓋住|重画|重畫|改画|改畫|不见|不見|消失|掉色|褪色|没了|沒了|碎了/gu
 const replacement=/\b(?:instead|changed|swapped|different (?:design|drawing|shape)|new (?:drawing|design|mark)|became a|turned (?:it|the .{1,28}) into)\b|变成|變成|换了|換了|改成/gu
 const pronoun=/\b(?:it|that mark|the drawing|the design|that drawing|the doodle|the paint)\b|它|图案|圖案|画的|畫的/u
 for(const [i,q] of chapters.entries()){
  const obj=terms[i][q.drawing?.target]
  if(!obj)continue
  const beat=stops[i].plan.score.beats[q.drawing.beat],source=fold(beat.source)
  const shape=terms[i][beat.subject]?.noun||q.drawing.shape
  function erased(text){
   return text.split(/[.!?;，。！？；]/u).some(line=>{
    if(!pronoun.test(line)&&!mention(line,obj.noun)&&!mention(line,shape))return false
    if(/\bno longer\b|不再/u.test(line))return true
    return [gone,replacement].some(rx=>Array.from(line.matchAll(rx)).some(([verb])=>mention(line,verb,'action')))
   })
  }
  const end=body[i].lastIndexOf(source)
  // A surface may have been washed before it was decorated.
  if(erased(end<0?body[i]:body[i].slice(end+source.length))){q.drawing=null;q.retired=true;continue}
  for(let n=i+1;n<chapters.length;n++){
   const here=terms[n],next=chapters[n],text=body[n]
   const surface=here.findIndex(o=>alike(obj,o))
   const named=includes(text,obj)
   if(!named&&!mention(text,shape))continue
   const exact=includes(text,obj,true)
   if(erased(text)||exact&&next.drawing?.target===surface&&surface>=0){
    q.retired=true
    break
   }
   if(!named)continue
   if(surface<0||!exact||here.filter(o=>alike(obj,o)).length!==1)break
   // Blue is the local default for an uncoloured cup. Let an explicit
   // "same cup" recover its earlier colour only where no edit supersedes it.
   const current=here[surface]
   if(current.color!==obj.color&&(obj.item!=='cup'||current.color!=='blue'||stops[n].plan.chosenArt))break
   if(!next.borrow)next.borrow=[]
   next.borrow[surface]=i
  }
 }
}

// A sender can review and rearrange the order. Never silently rewrite an
// accepted score just to make two similar memories look more different.
export function memoryGiftReview(gift){
 const plan=directMemoryGift(gift)
 if(!plan)return ''
 const {chapters,same}=plan
 const motion={trace:'tracing',carry:'dragging',stay:'holding still',intercept:'timing a catch',release:'timing a release',
  echo:'repeating a pattern',steady:'steadying an object',uncover:'uncovering something',
  heat:'judging the heat',projectile:'aiming a throw',catch:'catching a moving object',snatch:'a pet getting away',
  stealth:'avoiding being seen',search:'finding a hidden object',wrap:'putting on or holding an item',
  balance:'keeping balance',liquid:'handling a liquid',rhythm:'matching a rhythm',draw:'drawing',weather:'moving with the weather'}
 const title={playful:'Playful',gentle:'Gentle',tender:'Quiet'}
 const list=chapters.map(({tone,focus},i)=>{
  const action=gift.stops[i].plan.score.beats[focus].action
  return '<li>'+title[tone]+' · <bdi>'+esc(action)+'</bdi></li>'
 }).join('')
 const overlap=motion[chapters[same[0]]?.core]||'a similar action'
 const other=chapters.findIndex((_,i)=>!same.includes(i))+1
 const hint=same.length===3?'All three games center on '+overlap+'. If you want more variety, try focusing one memory on a different action.':
  same.length===2?'Memories '+(same[0]+1)+' and '+(same[1]+1)+' both center on '+overlap+'. '+
   (same[1]===same[0]+1?'Try playing them back to back. If the order fits, moving memory '+other+' between them gives a change of pace.':'The middle game gives a change of pace.'):''
 const written=chapters.findIndex(q=>q.letter>=0)
 const repeat=chapters.findIndex(q=>q.echo>=0)
 const detail=(n,i)=>'<bdi>“'+esc(gift.stops[n].plan.score.objects[i].source)+'”</bdi>'
 const note=written>=0?detail(written,chapters[written].letter)+' from memory '+(written+1)+' comes up again in your letter.':
  repeat>=0?detail(repeat,chapters[repeat].echo)+' appears in more than one game.':''
 const drawings=chapters.some(q=>q.drawing&&!q.retired)
 const scarf=chapters.some(q=>q.clothing?.some(person=>person.scarf))
 const carry=drawings?'Their drawing will appear on the letter.':
  scarf?'The person they wrap in the scarf will still be wearing it on the next flight.':
   chapters.some(q=>q.clothing)?'An outfit from the game comes along on the next flight.':''
 const close=chapters[2].tone==='tender'?'A quiet finish leads into your letter.':
  chapters[2].tone==='gentle'&&chapters[1].tone==='playful'?'The pace softens before your letter.':''
 return '<details class="script-stop"'+(same.length===3?' open':'')+'><summary style="cursor:pointer;font-weight:700">How the games fit together</summary>'+
  '<ol style="padding-inline-start:22px;overflow-wrap:anywhere">'+list+'</ol>'+
  [hint,close,note,carry].filter(Boolean).map(text=>'<p class="muted">'+text+'</p>').join('')+'</details>'
}

// The result is ephemeral. Accept only coordinates of a completed trace on
// the expected object. Never put an arbitrary report, label or path in HTML.
export function memoryDrawing(art,drawing,objects){
 if(!art||!drawing||drawing.shape!==art.shape||drawing.ink!==art.ink)return null
 const {shape,target,ink}=drawing,obj=objects[target],points=art.stroke
 if(obj?(obj.item!==art.item||obj.color!==art.color):(target>=0||art.item!=null||art.color!=null))return null
 if(!Array.isArray(points)||points.length<2||points.length>64)return null
 const stroke=[]
 for(const p of points){
  if(!Array.isArray(p)||p.length!==2||![p[0],p[1]].every(n=>Number.isFinite(n)&&n>=0&&n<=1))return null
  stroke.push([p[0],p[1]])
 }
 return {shape,ink,stroke,item:obj?.item,color:obj?.color}
}

// One in-memory album belongs to this trip, shared with its replay detours.
// The report arrives before the win animation, when Skip is still available.
// Save only on the actual win. Quiet games can return art without any score.
export function memoryReport(trip,index,result){
 let mark=result
 if(result?.art){
  const {art,...score}=result
  mark=Number.isFinite(score.stars)?score:null
 }
 trip.mark=mark
 trip.marks=Object.assign([],trip.marks)
 trip.marks[index]=trip.mark
 return result?.art
}

export function keepMemoryResult(trip,g,art){
 const i=trip.n,book=trip.book,chapter=book?.chapters[i]
 if(!chapter||trip.solo||!g.composed)return
 const objects=g.plan.score.objects
 const drawing=memoryDrawing(art,chapter.drawing,objects)
 function stamp(j){
  if(j<0)return ''
  if(!j)return g.sceneInk
  const {rows,item,color}=objects[j]
  const id=rows?'!pixel.'+rows.join(''):'!'+item+'.'+color
  if(!sceneStamps.has(id))sceneStamps.set(id,rows?{prop:drawMemento(rows)}:makeSceneInk(item,color))
  return id
 }
 const borrowed=chapter.borrow?.findIndex((_,slot)=>memoryBorrowed(g.kit,slot)?.drawing)
 const detail=borrowed>=0?borrowed:chapter.echo>=0?chapter.echo:chapter.letter>=0?chapter.letter:0
 const origin=borrowed>=0?chapter.borrow[borrowed]:undefined,prior=book.kept[origin]
 const paper=drawing?stamp(chapter.drawing.target):
  prior?.paper&&detail===chapter.letter?prior.paper:stamp(chapter.letter)
 const prop=drawing&&sceneStamps.get(paper)?.prop
 book.kept[i]={drawing,paper,origin,flight:prior?.paper||stamp(detail),
  returning:prop?Object.assign((...args)=>prop(...args),{color:drawing.color}):null}
 if(drawing){
  // The opening map can already have cached all three original symbols.
  delete trip.pins
  if(trip.albumHome)delete trip.albumHome.pins
 }
}

// A signed letter stays exactly as its author wrote it. The postmarks have
// their own strip and no text or image from the session enters the share link.
export function memoryLetterMarks(){
 const book=route?.book
 if(!book)return ''
 const seen=new Set((route.letterPins||[]).map(p=>p?.sceneInk))
 book.kept.forEach((m,i)=>{if(m?.drawing&&!book.chapters[i].retired)seen.add(m.paper)})
 let html=''
 for(const [i,memo] of book.kept.entries()){
  if(!memo||book.chapters[i].retired)continue
  const {drawing,paper}=memo
  if(!drawing&&(!paper||seen.has(paper)))continue
  seen.add(paper)
  const subject=book.chapters[i].letter
  const label=drawing?'Your '+drawing.shape+(drawing.item==='cup'?' on the '+drawing.color+' cup':''):
   d.stops[i].plan.score.objects[subject].source
  html+='<canvas role="img" aria-label="'+esc(label)+' · Memory '+(i+1)+'" data-postmark="'+i+'" width="160" height="160" style="width:74px;height:74px;max-width:30%;object-fit:contain;transform:rotate('+(i%2?3:-3)+'deg)"></canvas>'
 }
 return html?'<div style="display:flex;align-items:center;justify-content:flex-end;gap:7px">'+html+'</div>':''
}

export function paintMemoryLetters(){
 const book=route?.book
 if(!book)return
 for(const node of root.querySelectorAll('.enter:not(.departed) .letterview canvas[data-postmark]')){
  const i=+node.dataset.postmark,memo=book.kept[i],ctx=node.getContext('2d')
  if(ctx&&memo)memoryPostmark(ctx,80,80,146,book.chapters[i].tone,memo.paper,memo.drawing)
 }
}

// Keep a copy in the locally saved letter too. Never on the lock screen.
export function printMemoryDrawing(ctx,i,x,y,size){
 const memo=route?.book?.kept[i]
 if(!memo?.drawing||route.book.chapters[i].retired)return 0
 memoryPostmark(ctx,x-size/2,y,size,route.book.chapters[i].tone,memo.paper,memo.drawing)
 return size+12
}

// Borrow only the garment involved in this action. If the sender is the
// wearer, their travelling portrait shows it while they wait on the dock.
export function memoryPassage(leg,paint){
 const book=route?.book
 const chapter=book?.kept[leg-1]&&book.chapters[leg-1]
 if(!chapter?.clothing)return paint()
 const previous=sceneClothing
 try{sceneClothing=chapter.clothing;return paint()}
 finally{sceneClothing=previous}
}

export function memoryFlightTag(leg,x,y,clock){
 const book=route?.book,i=leg-1,memo=book?.kept[i]
 if(!memo)return
 const q=book.chapters[i],tone=book.chapters[leg].tone
 const still=instant||tone==='tender'||q.tone==='tender'
 const angle=still?0:.051*Math.sin(clock*2.4)
 const color=tone==='playful'?'#ffc767':tone==='gentle'?'#8affde':'#f7d6fb'
 // A short ribbon from the basket. Stay behind the pilot so this cannot
 // resemble a target or obscure the path, including on the lowest course.
 const X=x-88,Y=y+18
 line(X+24,Y+6,x,y+41,'#412040',5)
 line(X+24,Y+6,x,y+41,color,2)
 const key=route.letterPins?.[i]?.sceneInk||memo.flight
 const drawing=memo.drawing||(key===memo.flight&&book.kept[memo.origin]?.drawing)
 at(X,Y,1,()=>memoryPostmark(c,0,0,61,tone,memo.drawing?memo.paper:key,drawing,q.clothing),angle)
}

// Only the active player sees earlier ink. Preview renders for the external
// art reviewer use a separate solo route and a different plan object.
export function memoryBorrowed(k,i){
 const book=route?.book,origin=book?.chapters[route.n]?.borrow?.[i]
 if(origin==null||route.solo||k.p!==d.stops[route.n].plan)return
 const painted=!i?k.paintedMain:k.cast?.props?.some(p=>p.name===k.p.score.objects[i].name)
 if((painted||k.p.chosenArt)&&book.kept[origin]?.drawing?.color!==k.p.score.objects[i].color)return
 return book.kept[origin]
}

// Match the colour on the chart, win card and album. The ink itself is
// painted live and is never inserted into the global sprite cache.
export function memoryStoryStamp(g,m){
 if(!g.composed||!route?.book||route.solo||g.kit.paintedMain||g.plan.chosenArt)return g
 const chapter=route.book.chapters[d.stops.indexOf(m)]
 const previous=route.book.kept[chapter?.borrow?.[0]]
 return previous?.drawing&&previous.paper?{...g,sceneInk:previous.paper}:g
}

export function memoryReturningProp(k,i){
 if(k.p.chosenArt)return
 return memoryBorrowed(k,i)?.returning
}

export function memoryCarriedMark(k,b,i,p,size,angle,alpha,info){
 const art=memoryBorrowed(k,i)?.drawing
 if(!art)return
 if(i===b.subject&&info.decorated>=0||info.clean||info.prepare||info.shape||size<12||alpha<=0)return
 c.save()
 try{
  c.globalAlpha*=alpha;c.translate(p.x,p.y);c.rotate(angle)
  if(art.item==='cup')memoryStroke(c,art,size*.27,-size*.077,size*.09)
  else memoryStroke(c,art,size*.34,0,0)
 }finally{c.restore()}
}

export function memoryStroke(ctx,drawing,side,x,y){
 const pigment=drawing.item==='chocolate'?'#f3bf75':scenePigment[drawing.ink][1]
 ctx.lineCap='round';ctx.lineJoin='round'
 ctx.beginPath()
 for(const [i,[u,v]] of drawing.stroke.entries()){
  const a=(u-.5)*side+x,b=(v-.5)*side+y
  if(i)ctx.lineTo(a,b);else ctx.moveTo(a,b)
 }
 for(const [color,w] of [['#412040',4.8],[pigment,2.5]]){
  ctx.strokeStyle=color;ctx.lineWidth=w*side/29;ctx.stroke()
 }
}

// The same miniature is painted in the flight, the open letter and the
// print. Its ink follows the actual recorded path, including uneven turns.
export function memoryPostmark(ctx,x,y,size,tone,key,drawing,clothes){
 ctx.save()
 try{
  ctx.translate(x,y);ctx.scale(size/80,size/80)
  const ink='#412040',paper='#fff4d9'
  const shade=tone==='playful'?'#ba5b46':tone==='gentle'?'#29847d':'#87618f'
  const tint=tone==='playful'?'#ffca85':tone==='gentle'?'#a4ebd8':'#e8c6ec'
  const box=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  const oval=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fill()}
  box(-38,-37,77,77,ink)
  box(-36,-36,72,73,paper)
  for(let j=-32;j<=32;j+=8)for(const a of [-1,1]){
   box(j-2,35*a-1,4,3,ink);box(35*a-1,j-2,3,4,ink)
  }
  box(-32,-32,64,64,shade);box(-30,-30,60,60,tint)
  box(-30,9,60,21,paper);box(-30,10,60,2,shade+'40')
  ctx.beginPath();ctx.rect(-30,-30,60,60);ctx.clip()
  for(const [a,b] of [[-22,-19],[19,-12],[25,-23]]){
   box(a-3,b-1,7,2,paper);box(a,b-4,1,8,paper)
  }
  if(clothes){
   const people=[0,1].filter(i=>Object.keys(clothes[i]).length)
   for(const [j,i] of people.entries()){
    const both=people.length===2
    pilot(both?j*27-13:2,both?28:40,both?.96:1.22,'idle',j?-1:1,!!i)
   }
   return
  }
  const cup=drawing?.item==='cup'
  if(cup){
   // The tall rounded front, saucer and handle match the ceramic close-up.
   const [glint,base,dark]=scenePigment[drawing.color]
   oval(-3,21,27,5,ink);oval(-3,20,24,4,glint);oval(-4,20,21,3,paper)
   oval(17,-1,12,14,ink);oval(17,-1,10,12,dark);oval(17,-2,9,10,base)
   oval(18,-1,6,8,ink);oval(18,-1,4,6,tint)
   box(-26,-18,44,31,ink);box(-23,12,38,6,ink);box(-20,17,32,3,ink)
   box(-24,-17,40,29,dark);box(-22,8,36,7,dark);box(-19,13,30,5,dark)
   box(-24,-17,37,29,base);box(-21,10,32,4,base);box(-16,13,24,3,base)
   box(-22,-12,2,17,glint);box(-22,7,2,3,glint)
   oval(-4,-18,22,5,ink);oval(-4,-18,20,4,glint);oval(-4,-18,18,2.4,'#6b3940')
   box(-19,-15,5,1,paper)
  }else if(key)paintSceneInk(ctx,key,0,0,56)
  if(drawing)memoryStroke(ctx,drawing,cup?22:key?32:43,cup?-4:0,cup?1:0)
 }finally{ctx.restore()}
}
