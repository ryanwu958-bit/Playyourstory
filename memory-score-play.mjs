// The director writes a score of interactions. Every prop, route, role and
// outcome below belongs to that score. No game number selects a handler.
// Serialized into the hosted and offline players alongside the art helpers.
export function playMemoryScore(card,k){
 const {objects,beats,tone}=k.p.score,{tr}=k
 const quiet=tone==='tender',gentle=tone!=='playful'
 const ink='#2f1a37',paper='#fff7e5',gold='#ffcd59',mint='#6cf0cf'
 const norm=v=>String(v).normalize('NFKC').trim().toLowerCase().replace(/\s+/gu,' ')
 // A delayed or rejected painting must never hide a second playable prop.
 const sprites=objects.map((obj,i)=>{
  if(!i)return k.prop
  const own=obj.rows?drawMemento(obj.rows):makeSceneInk(obj.item,obj.color,false).prop
  const part=k.cast?.props?.find(q=>norm(q.name)===norm(obj.name))
  return part?.draw?function(x,y,size,r,t){
   // The unready version of a cast prop is transparent. The player supplies
   // a local drawing until that exact picture has decoded.
   if(part.ready&&!part.ready())return own(x,y,size,r,t)
   return part.draw(x,y,size,r,t)
  }:own
 })
 // Bind surfaces and physical relationships to supplied evidence only.
 const item=i=>objects[i]?.item
 const says=(re)=>Array.from(String(k.memory||'').matchAll(re)).some(([word])=>confirmedMention(k.memory,word))
 const grill=says(/\b(?:barbecu(?:e|ed|ing)|barbeque|bbq|grill(?:ing|ed)?)\b|烧烤|燒烤|烤架/giu)
 const surface=k.p.score.backdrop==='kitchen'
 const pet=i=>['dog','cat'].includes(item(i))||/\b(?:geese|goose|goslings?)\b|鹅|鵝/iu.test(objects[i]?.source||'')
 const drink=i=>['lemonade','smoothie','boba','coffee','bottle'].includes(item(i))
 const dish=i=>/\b(?:plates?|dish(?:es)?|trays?|platters?|bowls?|saucers?|assiettes?|plats?|platos?|bandejas?|bols?|cuencos?|plateaux?)\b|[盘盤碟碗]/iu.test(objects[i]?.source||'')
 const carried=new Map()
 // A plate that just caught the food carries it into the next action.
 for(const [j,b] of beats.entries()){
  if(b.effect!=='meet'||b.target<0)continue
  const plate=dish(b.subject)?b.subject:dish(b.target)?b.target:-1
  if(plate<0)continue
  const food=b.subject===plate?b.target:b.subject
  for(const next of beats.slice(j+1)){
   if([next.subject,next.target].includes(food))break
   if([next.subject,next.target].includes(plate))carried.set(next,{plate,food})
  }
 }
 // A target can be a passenger or a landmark. Resolve the role once per
 // beat so a direct preview, a replay and a live gesture all agree.
 const relationships=new Map(),loot=new Map(),toasted=new Set(),portions=new Map()
 const food=i=>/^(?:pizza|chicken|bread|sandwich|burger|cake|tart|pancake|waffle|macaron|cookie|donut|croissant|bun|steak|fish|egg|hotdog|dumpling|chocolate|corn|skewer|shrimp)$/u.test(item(i))
 for(const [idx,b] of beats.entries()){
  const {subject:i,target:j,source}=b
  const circuit=pet(i)&&b.curve==='loop'&&b.from===b.to&&b.effect==='leave'
  const chasing=/\b(?:chas(?:ed|ing|es)|ran after|followed) (?:after )?(?:me|us|you)\b|\b(?:me|nos|te) persigui[oó]|\b(?:me |nous |m['’]a )poursuiv|追(?:着|著|赶|趕)?[我你]/iu.test(source)
  const runner=chasing&&b.who==='together'&&/\b(?:me|moi)\b|追(?:着|著|赶|趕)?我(?![们們])/iu.test(source)?'sender':b.who
  const snatch=pet(i)&&!circuit&&j>=0&&b.effect==='leave'&&
   /\b(?:stole|stolen|steal\w*|snatch\w*|swiped|grabbed|took|carri\w*|with|con|avec)\b|\b(?:rob[oó]|agarr[oó]|llev[oó]|vol[ée]|attrap[ée]|emport[ée])|叼|拿走|偷|抢|搶|帶着|带着/iu.test(source)
  for(const [animal,theft] of loot)if(i===theft.target||j===theft.target)loot.delete(animal)
  const drop=b.effect==='spill'&&!drink(i)&&item(i)!=='cup'&&
   /\b(?:drop(?:s|ped|ping)?|fell|fall\w*|slipp?ed|tumbled)\b|\b(?:cay[oó]|ca[eí]r|tomb[ée]|gliss[ée])|掉|落|摔|滑/iu.test(source)
  const scorchWords=/\b(?:burnt|burned|scorched|charred|blackened)\b|\b(?:br[ûu]l[ée]|quem[aóé])|[烤煎烧燒炒]糊|焦了|[烤煎烧燒炒]焦/iu
  const negative=/\b(?:not|never|wasn['’]t|almost|nearly|didn['’]t|without|pas|jamais|sans|no|sin|casi)\b|[没沒未]|差[点點]/iu
  // The writer may first describe the burn when eating the flipped food.
  // Require a local, affirmative reference to this exact ingredient.
  const char=b.effect==='spin'&&food(i)&&(scorchWords.test(source)&&!negative.test(source)||
   String(k.memory||'').split(/[,.!?;，。！？；]/u).some(phrase=>{
    if(negative.test(phrase)||!scorchWords.test(phrase))return false
    const at=phrase.search(scorchWords),near=norm(phrase.slice(max(0,at-12),at+32))
    return near.includes(norm(objects[i].source))&&confirmedMention(k.memory,phrase.trim())
   }))
  const bite=food(i)&&b.effect==='leave'&&/\b(?:ate|eat\w*|bit|devoured|shared a bite)\b|吃|咬|\b(?:mang[ée]|com[ií])/iu.test(source)
  const split=b.effect==='scatter'&&food(i)&&/\b(?:split|cut|broke|divided|halv\w*|separat\w*|slic\w*|tore)\b|\b(?:coup[ée]|partag[ée]|divis[ée]|cass[ée]|cort[oóé]|part[ií]|divid[ií]|repart[ií])|掰|分|切|撕/iu.test(source)
  const basket=item(i)==='ball'&&item(j)==='cup'&&b.effect==='meet'&&
   /\b(?:in|into|inside|landed)\b|[进進入]/iu.test(source)
  const search=b.effect==='hide'&&/\b(?:lost|misplaced|search\w*|looking for|looked for)\b|\b(?:perd[uíi]|busc[aoó]|cherch[éea])|[丢丟]|寻找|找不到/iu.test(source)
  const info={circuit,chasing,runner,snatch,drop,char,bite,split,basket,search,cargo:loot.get(i),burned:toasted.has(i),portion:portions.get(i)}
  // Read physical relationships from this action only. A scarf tied to
  // luggage, for example, must not suddenly appear on the other person.
  info.attach=j>=0&&/\b(?:tied|wrapped|fastened|pinned|attached|knotted|noué|attaché|atado|atada|até|sujeté)\b|绑|綁|系在|挂在|掛在/iu.test(source)
  info.onTop=j>=0&&b.effect==='meet'&&/\b(?:put|plac\w*|set|balanc\w*|stack\w*|laid)\b.+\b(?:on|onto|atop)\b|放在.+上|戴在|叠在/iu.test(source)
  info.conceal=j>=0&&b.effect==='hide'&&!search&&
   /\b(?:under\w*|behind|beneath|sous|derrière|debajo|detrás|bajo)\b|下面|底下|后面|後面|躲在/iu.test(source)
  info.under=info.conceal&&/\b(?:under\w*|beneath|sous|debajo|bajo)\b|下面|底下/iu.test(source)
  info.couch=info.conceal&&/\b(?:sofas?|sofás?|couch(?:es)?|canapés?|sillones?|benches?|beds?|tables?)\b|沙发|沙發|长椅|長椅|床|桌/iu.test(objects[j].source)
  info.clean=b.control==='uncover'&&/\b(?:wip\w*|clean\w*|scrub\w*|wash\w*|essuy\w*|limpi\w*)\b|擦|洗干净|洗乾淨/iu.test(source)
  info.hinge=b.effect==='reveal'&&/\b(?:open\w*|unlock\w*|abr[ií]\w*|ouvr\w*)\b|打开|打開|开门|開門/iu.test(source)&&
   /\b(?:door|porte|puerta)\b|门|門/iu.test(objects[j>=0?j:i].source)
  // A repair can act on a previous placement. Keep the support in
  // frame when the displaced item is being straightened or fastened.
  if(/\b(?:fix\w*|repair\w*|straighten\w*|reattach\w*)\b|修好|扶正/iu.test(source)&&j>=0){
   const last=beats.slice(0,idx).findLast(q=>q.subject===i&&q.target>=0&&q.target!==j)
   if(last&&relationships.get(last)?.onTop)info.support=last.target
  }
  if(info.clean){
   const spill=beats.slice(0,idx).findLast(q=>q.effect==='spill')
   info.stain=spill?.subject??(drink(j)?j:-1)
   info.cloth=j!==info.stain?j:-1
  }
  if(b.control==='trace'&&['heart','moon','star'].includes(item(i))&&
   /\b(?:draw\w*|drew|trac\w*|paint\w*|doodl\w*|sketch\w*|dessin\w*|dibuj\w*)\b|画|畫|绘|繪|描/iu.test(source)){
   info.shape=item(i)
   info.canvas=/\b(?:on|onto) it\b|在上面/iu.test(source)&&idx>0?beats[idx-1].subject:j
  }
  if(snatch)loot.set(i,b)
  if(char)toasted.add(i)
  if(split){
   const next=beats[idx+1]
   const reply=next?.subject===i?next.source:''
   const evidence=source+' '+reply
   const unequal=/\b(?:unequal\w*|uneven\w*|larger|smaller|bigger|biggest|plus (?:grosse?|grande?|petite?)|m[aá]s grande|desiguales?)\b|不一|一大一小|大[块塊份]|小[块塊份]/iu.test(evidence)
   const bigLeft=!/\b(?:(?:for|to) you|para ti|te di|pour toi|te donne)\b|t['’]ai donn|[给給]你/iu.test(evidence)
   info.share=unequal?(bigLeft?.64:.36):.5
   if(/\b(?:half|piece|slice|part|portion|moiti[eé]|mitad|trozo|parte)\b|一半|[块塊份]/iu.test(reply)){
    const small=/\b(?:smaller|plus petite?|menor)\b|小[块塊份]/iu.test(reply)
    portions.set(i,{share:info.share,left:small?!bigLeft:bigLeft})
   }
  }
  relationships.set(b,info)
 }
 const total=beats.reduce((n,b)=>n+b.count,0)
 const directions=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown']
 const arrows=['←','↑','→','↓']
 const startKey=q=>q==='Enter'||q===' '
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
 const lerp=(a,b,u)=>({x:mix(a.x,b.x,u),y:mix(a.y,b.y,u)})
 const arrow=(a,b)=>abs(b.x-a.x)>abs(b.y-a.y)?b.x>a.x?2:0:b.y>a.y?3:1
 const num=v=>Number.isFinite(v)?v:0
 const pace=v=>({relaxed:.83,steady:1,brisk:1.15})[v]||1
 const curveSteps=52
 // Re-sample the director's route by distance. A diagonal across the screen
 // needs the same precision as a short turn, even on coalesced touch moves.
 function routeFor(b,index,repeat){
  const {circuit,shape}=relationships.get(b)
  let seed=31*index+17*(circuit?0:repeat)+1
  for(const ch of b.source)seed=(Math.imul(31,seed)+ch.codePointAt(0))>>>0
  const side=seed%2?1:-1,shift=((seed>>>3)%33)-16
  const points={left:{x:111,y:196+shift},right:{x:489,y:196-shift},
   top:{x:300+shift,y:96},bottom:{x:300-shift,y:259},center:{x:300,y:180}}
  const phase=({top:-.5,right:0,bottom:.5,left:1,center:1}[b.from])*PI
  const lap=a=>({x:300+181*cos(phase+a*side),y:183+73*sin(phase+a*side)})
  // For drawing verbs the actual contour becomes the playable route. Keep
  // the star's ten corners as exact checkpoints, including the last tip.
  function outline(u){
   const a=2*PI*u
   if(shape==='heart')return {x:300+104*sin(a)**3,y:173-5*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))}
   if(shape==='moon'){
    const arc=u<=.5?u*2:2-u*2
    return {x:328-(u<=.5?107:51)*sin(PI*arc),y:180-83*cos(PI*arc)}
   }
   const tip=n=>{
    const angle=PI*n/5,r=n%2?43:91
    return {x:300+r*sin(angle),y:182-r*cos(angle)}
   }
   const n=floor(u*10)
   return lerp(tip(n),tip(n+1),u*10-n)
  }
  const start=shape?outline(0):circuit?lap(0):points[b.from],end=shape||circuit?start:points[b.to]
  const dx=end.x-start.x,dy=end.y-start.y,len=Math.hypot(dx,dy)
  const vertical=abs(dx)<abs(dy),bend=vertical?1:-1
  const raw=[start],ds=[0]
  for(let n=1;n<=curveSteps;n++){
   const u=n/curveSteps,w=sin(PI*u),a=PI*u*2
   let {x,y}=lerp(start,end,u)
   if(shape){
    const p=outline(u)
    x=p.x;y=p.y
   }else if(circuit){
    const p=lap(a)
    x=p.x;y=p.y
   }else if(!len&&b.control==='stay'){
    x=start.x;y=start.y
   }else if(!len){
    const target=points[b.from==='left'?'right':b.from==='right'?'left':side>0?'right':'left']
    x=mix(x,target.x,.72*w*w)
    y=mix(y,180,w)+66*sin(a)*side
   }else if(b.curve==='loop'){
    const q=.29*sin(a)
    x+=-dy/len*side*62*w+dx*q
    y+=dx/len*side*62*w+dy*q
   }else{
    const swing=b.curve==='wave'?sin(2*a)*39*side:
     b.curve==='zigzag'?2/PI*Math.asin(sin(1.5*a))*54*side:
     b.curve==='arc'?bend*76*w:0
    x+=-dy/len*swing
    y+=dx/len*swing
   }
   const q=n===curveSteps?end:{x:cap(x,98,502),y:cap(y,88,270)}
   ds.push(ds.at(-1)+dist(q,raw.at(-1)));raw.push(q)
  }
  const length=ds.at(-1)
  function at(u){
   const d=cap(u)*length
   let lo=0,hi=curveSteps
   while(hi-lo>1){const m=(lo+hi)>>1;if(ds[m]<d)lo=m;else hi=m}
   return lerp(raw[lo],raw[hi],(d-ds[lo])/(ds[hi]-ds[lo]||1))
  }
  const steps=shape==='star'?10:shape?12:cap(Math.ceil(length/56),3,9)
  const trail=Array.from({length:steps+1},(_,j)=>shape==='star'?outline(j/steps):at(j/steps))
  // Echo is tied to the path and the wording. Replaying a gift repeats
  // the same phrase, even when the score is shared with another device.
  const sequence=[]
  for(let j=0;j<b.count;j++){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   const n=(seed>>>8)%3
   sequence.push(n===sequence.at(-1)?(n+1)%3:n)
  }
  const nodes=[{x:147,y:206},{x:300,y:129},{x:453,y:206}]
  return {at,length,steps,trail,sequence,nodes,start,end,side}
 }
 const paths=beats.map((b,i)=>Array.from({length:b.count},(_,j)=>routeFor(b,i,j)))
 // A physical cover slides aside as the player searches. A tool used to
 // look for something, or a pet in the scene, must never become its cover.
 const hasCover=b=>b.control==='uncover'&&!relationships.get(b).clean&&b.target>=0&&(
  ['backpack','suitcase','blanket','book','scarf','hat','map','letter','gift','umbrella','mitten','shoes'].includes(item(b.target))||
  item(b.target)==='memento'&&/\b(?:bags?|rucksacks?|coats?|sheet|quilt|pillow|lid|box|basket|napkin|towel|jacket|cushion|cover|rug|paper|blanket|poster|valise|sac|mochila|maleta)\b|书包|書包|背包|毯子|被子|外套|毛巾|盖子|蓋子|箱子|枕头|枕頭/iu.test(objects[b.target].source))
 const cues={
  carry:tr('Drag to the marked spot','拖到标记处'),
  intercept:tr('Tap the target when it lights up','标记亮起时点一下'),
  trace:tr('Trace the dotted path in order','沿着光点依次描画'),
  steady:tr('Hold and follow the moving light','按住跟随移动的光点'),
  release:tr('Hold to aim. Release on the check mark.','按住瞄准，出现对勾时松开'),
  uncover:tr('Rub away the mist','擦开薄雾'),
  echo:tr('Repeat the lights in order','按顺序点亮光点'),
  stay:tr('Hold the light a little longer','轻轻按住光点')
 }
 const cueFor=b=>relationships.get(b).clean?tr('Wipe across each mark','左右擦干净每处污渍'):hasCover(b)?tr('Brush side to side, from top to bottom','从上到下左右擦动，移开遮挡物'):cues[b.control]
 const chapterTips=beats.map(b=>b.action+' · '+cueFor(b))
 const keyboard=tr('Use the arrows shown, or Enter for a tap or hold. Press Enter again to release.','跟随箭头键操作，回车键可点击或按住，再按一次松开。')
 const goal=beats.map((b,j)=>(j+1)+'. '+chapterTips[j]).join('   ')+'  '+keyboard
 const tip=chapterTips[0]
 const settleTime=b=>instant?.33:b.effect==='leave'||b.effect==='spill'?1.28:1.08
 const brushCells=Array.from({length:35},(_,i)=>({x:((i%7)-3)*17,y:(floor(i/7)-2)*19,i}))
 // Open corners keep both the actual receiver and the approaching object
 // legible. Shape changes as well as color when the timing window opens.
 function focusMark(pos,ready,t,distance){
  const {x,y}=pos
  const span=round((ready?31:29)+(instant||quiet?0:1.5*sin(t*3.1)))
  const color=ready?mint:quiet?paper:gold
  c.save();c.globalAlpha*=ready?.72:.47
  glow(x,y,ready?53:41,color);c.restore()
  for(const a of [-1,1])for(const b of [-1,1]){
   const u=round(x+span*a),v=round(y+span*b)
   for(const [width,col] of [[6,ink],[3,color]]){
    line(u-10*a,v,u-3*a,v,col,width)
    line(u-3*a,v,u,v-3*b,col,width)
    line(u,v-3*b,u,v-10*b,col,width)
   }
  }
  if(!ready&&distance>54){
   // A diamond marks the actual center of an unoccupied destination.
   poly(ink,x,y-8,x+7,y,x,y+8,x-7,y)
   poly(color,x,y-5,x+4,y,x,y+5,x-4,y)
  }
 }
 function readyCheck(target,subject){
  // Keep the timing cue outside the props, including on a vertical catch.
  const {x,y}=target
  const below=y<111,dy=below?47:-47
  const X=dist({x,y:y+dy},subject)>42?x:x+(subject.x>x?-48:48)
  const Y=X===x?y+dy:y
  for(const [width,col] of [[8,ink],[4,mint]]){
   line(X-9,Y,X-3,Y+6,col,width);line(X-3,Y+6,X+9,Y-7,col,width)
  }
 }
 function progressUnder(pos,y,w,u){
  if(u<=0)return
  const x=round(pos.x-w/2)
  rect(x-2,y-2,w+4,9,ink,4)
  rect(x,y,w,5,'#714c65',2)
  rect(x,y,max(2,w*cap(u)),5,mint,2)
 }
 // The preview demonstrates finger placement with a small pixel cursor,
 // visually distinct from the waypoints the player must actually follow.
 const pointer=['   ##','  #ww#','  #ww#','  #ww###','  #ww#ww##','  #ww#ww#w##',
  '###ww#ww#w#w#','#ww#wffffffw#',' #wwfffffffw#','  #wwffffffw#','   #wwffffw#',
  '    #wwwww#','    #######','    #ggggg#','    #######']
 function cursor(x,y){
  const px=round(x+4),py=round(y+6)
  for(let j=0;j<pointer.length;j++)for(let i=0;i<pointer[j].length;i++){
   const mark=pointer[j][i]
   if(mark!==' ')rect(px+i*2,py+j*2,2,2,mark==='#'?ink:mark==='w'?paper:mark==='g'?gold:'#efc699')
  }
 }
 function prop(i,pos,size,t,r=0,alpha=1){
  if(i<0||size<1||alpha<=0)return
  c.save();c.globalAlpha*=cap(alpha)
  sprites[i](pos.x,pos.y,size,r,t)
  c.restore()
 }
 function drawArrow(pos,q,col){
  const {x,y}=pos
  c.save();c.translate(x,y);c.rotate(PI*(1+q/2))
  for(const [width,color] of [[8,ink],[4,col]]){
   line(-8,0,7,0,color,width);line(0,-7,7,0,color,width);line(0,7,7,0,color,width)
  }
  c.restore()
 }
 // Foreground surfaces are aligned to the hands and the action, including
 // when the background painter has been skipped.
 function support(b,t){
  if(grill){
   const x=b.effect==='leave'?158:300
   c.save();c.translate(x,227)
   if(b.effect==='leave')c.scale(.74,.74)
   oval(0,65,89,12,'#2d163963')
   for(const d of [-1,1]){
    line(18*d,17,49*d,63,ink,9);line(18*d,17,49*d,63,'#a8b4bd',4)
    dot(49*d,63,10,ink);dot(49*d,63,6,'#756379');dot(49*d,63,2.5,paper)
   }
   rect(-38,44,76,6,ink,2)
   for(let j=0;j<12;j++){
    const w=78-33*(j/12)**2
    rect(-w,j*3,w*2,4,ink)
    rect(-w+5,j*3,w*2-10,3,j<4?'#d34b46':'#952f47')
   }
   rect(-55,13,26,4,'#fb8463');rect(-55,17,14,3,'#fb8463')
   oval(0,0,87,21,ink);oval(0,-3,82,17,'#687083');oval(0,-3,77,14,'#40243a')
   for(let j=0;j<17;j++){
    const xx=(j%9-4)*15,yy=floor(j/9)*8-7
    rect(xx-5,yy-3,11,7,sin(t*4+j*3)>.4?'#f69744':'#c7443c',2)
    rect(xx-3,yy-3,5,3,gold,1)
   }
   for(let j=-6;j<=6;j++){
    const r=14*(1-.014*j*j)
    line(j*11+4,-5-r,j*11-4,-4+r,ink,4)
    line(j*11+4,-6-r,j*11-4,-5+r,'#c4a5a7',2)
   }
   for(let i=0;i<4;i++){
    const u=(t*.44+i*.24)%1
    c.save();c.globalAlpha*=.38*(1-u)
    for(let j=0;j<4;j++)rect(-43+i*27+round(6*sin(i+t*2+j*.6)),-22-u*52-j*5,4,6,paper)
    c.restore()
   }
   c.restore()
  }else if(surface){
   rect(87,268,426,96,ink,4)
   rect(92,275,416,88,'#a45846')
   for(let j=0;j<12;j++)rect(100+j*35,277,4,83,'#783e41')
   rect(77,263,446,27,ink,6)
   rect(81,266,438,19,'#bd6948',4)
   rect(81,266,438,8,'#f1b777',3)
   rect(88,268,418,2,'#ffdb9c')
   for(let j=0;j<9;j++)for(let i=0;i<4;i++)rect(99+j*9,265+i*9,9,9,(i+j)%2?'#d14e5a':'#fff1cb')
  }
 }
 const shelter=b=>b.target<0&&item(b.subject)==='umbrella'&&b.who!=='alone'&&['meet','give','settle','lift'].includes(b.effect)
 const giverRight=b=>b.from==='right'||b.from!=='left'&&b.to==='left'
 function cast(b,t,u,success,wide=false){
  const {circuit,split,bite}=relationships.get(b)
  if(b.who==='alone'||circuit)return
  for(const i of [0,1]){
   const actor=i===1?'sender':'recipient'
   if(b.who!=='together'&&b.who!==actor&&!split&&!['give','meet'].includes(b.effect))continue
   const giver=b.who==='sender'?1:0
   const right=giverRight(b)?i===giver:i!==giver
   const sign=right?-1:1
   const close=split||bite||shelter(b)||b.effect==='meet'&&relationships.get(b).support===undefined||b.effect==='give'&&b.target<0
   const home=wide?92:45
   const arrive=shelter(b)?(wide?255:264):split&&wide?131:b.effect==='give'||bite?216:wide?174:193
   const x=(right?600:0)+sign*mix(home,arrive,close?success:0)
   const y=wide?276:262
   const scale=wide?2.28:1.43
   const active=b.who===actor||b.who==='together'
   const act=quiet?'idle':success>.4&&b.effect==='give'&&i!==giver?'lift':
    active&&u>0&&u<1?b.control==='release'?'throw':b.control==='steady'?'run':'point':'idle'
   oval(x,y+2,scale*16,4.5*scale,'#28123352')
   pilot(x,y,scale,act,sign,!!i)
  }
 }
 function scorch(size,u){
  c.save();c.globalAlpha*=u;c.scale(size/72,size/72)
  for(const [x,y,w] of [[-14,-6,9],[-7,-8,12],[2,-4,11],[-9,1,7],[1,5,6],[10,-8,3],[-13,7,4]]){
   rect(x-1,y-1,w+2,6,'#934522c9',2)
   rect(x,y,w,4,'#45202bcf',1)
  }
  c.restore()
 }
 // Clip the actual personalized sprite into two complementary pieces.
 // The same seam survives a later handoff of just one half.
 function slice(i,p,size,t,angle,share,left,alpha,heat){
  c.save();c.translate(p.x,p.y);c.rotate(angle)
  const seam=(share-.5)*size
  c.beginPath();c.rect(left?-size:seam,-size,left?size+seam:size-seam,2*size);c.clip()
  prop(i,{x:0,y:0},size,t,0,alpha)
  if(heat)scorch(size,heat*alpha)
  c.restore()
 }
 function piece(b,i,p,size,t,angle=0,alpha=1,finish=0){
  const info=relationships.get(b)
  const heat=i===b.subject?(info.burned?1:info.char?cap((finish-.35)/.5):0):0
  const portion=i===b.subject&&info.portion
  if(portion){
   const x=p.x+(portion.left?1-portion.share:-portion.share)*size*.45
   slice(i,{x,y:p.y},size,t,angle,portion.share,portion.left,alpha,heat)
  }else{
   prop(i,p,size,t,angle,alpha)
   if(heat){
    c.save();c.translate(p.x,p.y);c.rotate(angle)
    scorch(size,heat*alpha)
    c.restore()
   }
  }
  const held=carried.get(b)
  if(held?.plate===i)prop(held.food,{x:p.x,y:p.y-size*.23},size*.64,t,angle,alpha)
 }
 // Put the obstacle inside the path for every lap. A person can lead or
 // follow, while the animal keeps hold of the object from the prior beat.
 function circuit(b,path,u,t,wide=false){
  const {chasing,runner}=relationships.get(b)
  if(b.target>=0){
   const size=wide?116:94
   oval(300,183+size*.38,size*.39,6,'#29153060')
   piece(b,b.target,{x:300,y:183},size,t)
  }
  if(runner==='alone')return
  const runners=runner==='together'?2:1
  for(let j=0;j<runners;j++){
   const at=(1+u+(chasing?1:-1)*(.15+.09*j))%1
   const p=path.at(at),ahead=path.at((at+.025)%1)
   const z=(wide?1.74:1.31)+(p.y-182)*.0019
   const y=p.y+21*z
   oval(p.x,y+1,z*14,z*3,'#2a133855')
   pilot(p.x,y,z,instant||quiet?'idle':'run',ahead.x>=p.x?1:-1,runner==='sender'||!!j)
  }
 }
 function racePet(b,path,u,p,size,t){
  const theft=relationships.get(b).cargo
  const ahead=path.at((u+.04)%1),here=path.at(u)
  const sign=ahead.x>=here.x?1:-1
  const stride=instant||quiet?0:sin(u*PI*18)
  const angle=sign*(.06+.04*stride)
  const q={x:p.x,y:p.y-abs(stride)*size*.05}
  oval(p.x,p.y+size*.46,size*.39,size*.07,'#30112d58')
  piece(b,b.subject,q,size,t,angle)
  if(theft){
   piece(theft,theft.target,{x:q.x+sign*size*.22,y:q.y+size*.30},size*.53,t,sign*(-.22+.15*stride))
  }
 }
 // A beat changes the state of its object. The next gesture can retrieve it,
 // give it away, or reveal it again. A departing subject ends in motion at the
 // edge of the picture so the final keepsake still shows who took the prize.
 function outcome(b,path,u,t,large=false){
  const z=large?1.42:1
  const {x,y}=path.end
  const info=relationships.get(b)
  const facing=x>=300?1:-1,kind=b.effect
  const p={x,y}
  let angle=0,alpha=1,scale=1
  switch(kind){
   case 'give':p.x=mix(x,300+(giverRight(b)?-1:1)*(large?25:48),u);p.y=mix(y,large?227:231,u)-37*sin(PI*u);break
   case 'meet':p.x=mix(x,b.target<0||dish(b.subject)||dish(b.target)?300:255,u);p.y=mix(y,dish(b.subject)?227:surface?236:205,u);break
   case 'spill':
    angle=1.25*u
    p.y+=info.drop?10*u-28*abs(sin(PI*u*2))*(1-u):11*u
    break
   case 'hide':scale=1-.55*u;alpha=b.target<0&&!info.search?1-.48*u:1-u;break
   case 'reveal':scale=1+.2*sin(PI*u);alpha=.35+.65*u;break
   case 'lift':p.y=mix(y,max(89,y-81),u);p.x=mix(x,cap(x,178,422),u);angle=-.14*sin(PI*u);break
   case 'spin':angle=2*PI*u;break
   case 'settle':p.y+=min(32,270-y)*u-15*sin(2*PI*u)*(1-u);break
   case 'leave':
    if(info.bite){p.x=mix(x,300,u);p.y=mix(y,211,u)-18*sin(PI*u);scale=1-.25*u}
    else if(!info.circuit){p.x=mix(x,facing>0?486:114,u);p.y=mix(y,233,u)-14*abs(sin(PI*u*2))}
    break
   case 'scatter':scale=1-.84*u;alpha=1-u;break
  }
  if(quiet&&b.control==='stay'&&b.target<0){
   p.x=mix(x,300,u)
   p.y=mix(y,large?202:193,u)
  }
  if(b.effect==='give'&&b.target<0&&['scarf','hat','mitten','glasses','headphones'].includes(item(b.subject))){
   const face=item(b.subject),ear=face==='headphones'||face==='glasses'
   p.x=mix(x,giverRight(b)?216:384,u)
   p.y=mix(y,face==='hat'?large?156:189:ear?large?193:216:large?239:237,u)
   scale=1-u*(ear?.17:.43)
  }
  if(shelter(b)){
   p.x=mix(x,300,u);p.y=mix(y,large?128:153,u);scale=1+u*1.3
  }
  if(info.shape){
   p.x=mix(x,300,u);p.y=mix(y,186,u)
  }else if(info.attach||info.onTop||b.effect==='give'&&b.target>=0){
   const center=large?300:cap(x,175,425)
   const side=x>300?-1:1
   p.x=mix(x,center+(info.attach?21:info.onTop?0:56)*side*z,u)
   p.y=mix(y,info.attach?183:info.onTop?132:222,u)-20*sin(PI*u)
  }
  return {x:p.x,y:p.y,angle,alpha,scale,z}
 }
 function hidingPlace(b,end,z,t){
  const info=relationships.get(b)
  const cx=cap(end.x,119,481),cy=cap(end.y,130,229)
  const p={x:cx,y:cy-(info.under?28:0)}
  oval(cx,cy+(info.under?23:42)*z,65*z,8*z,'#2d163961')
  c.save()
  c.translate(p.x,p.y)
  if(info.couch)c.scale(1.63,.88)
  piece(b,b.target,{x:0,y:0},104*z,t)
  c.restore()
  return p
 }
 function resolvePicture(b,path,u,t,large=false){
  const v=outcome(b,path,u,t,large)
  const {x,y}=path.end
  const info=relationships.get(b)
  if(info.circuit){
   circuit(b,path,1,t,large)
   racePet(b,path,1,v,69*v.z,t)
   return v
  }
  if(info.conceal){
   const side=path.start.x<x?-1:1
   const px=cap(x,119,481),py=cap(y,130,229)
   // The pet ducks beneath the furniture. Leave a small recognizable
   // part in view, including in the still ending and the printed frame.
   const q=lerp(path.end,{x:px+side*(info.under?10:info.couch?64:38)*v.z,y:py+(info.under?23:-4)*v.z},u)
   const size=(65-26*u)*v.z
   piece(b,b.subject,q,size,t,side*.22*u)
   hidingPlace(b,path.end,v.z,t)
   return v
  }
  if(info.hinge){
   const z=v.z
   const p=lerp(path.end,{x:300,y:187},u)
   const angle=smooth(cap((u-.24)/.76))
   c.save()
   c.translate(p.x,p.y)
   c.scale(z,z)
   // The door pivots on its left edge as daylight comes through.
   rect(-44,-53,88,106,ink,3)
   rect(-40,-48,80,96,'#fff6c9')
   if(angle>.04){
    poly('#ffdf8290',-40,48,40,48,67,76,-61,76)
    rect(-40,51,80,3,gold)
   }
   c.save()
   c.translate(-42,0);c.scale(1-angle*.81,1)
   piece(b,b.target>=0?b.target:b.subject,{x:42,y:0},111,t)
   c.restore()
   if(b.target>=0)piece(b,b.subject,{x:34-62*angle,y:7},47,t,PI*.48*min(1,3*u))
   c.restore()
   return v
  }
  if(info.support!==undefined){
   const center=lerp(path.end,{x:300,y:193},u)
   const z=v.z
   piece(b,info.support,center,100*z,t)
   piece(b,b.subject,{x:center.x+28*(1-u),y:center.y-62*u*z},73*z,t,.72*(1-u))
   piece(b,b.target,{x:center.x+(68-42*u)*z,y:center.y-39*u*z},40*z,t,-.35)
   return v
  }
  if(info.shape){
   if(info.canvas>=0)piece(b,info.canvas,{x:300,y:189},(92+30*u)*v.z,t)
   piece(b,b.subject,v,(58-(info.canvas>=0?19:0)*u)*v.z,t)
   return v
  }
  if(info.attach||info.onTop||b.effect==='give'&&b.target>=0){
   const home=lerp(path.end,{x:large?300:cap(x,175,425),y:200},u)
   const size=100*v.z
   oval(home.x,home.y+size*.44,size*.41,6,'#2510314d')
   piece(b,b.target,home,size,t)
   piece(b,b.subject,v,(info.attach?60:70)*v.z,t,info.attach?-.27*u:0)
   return v
  }
  if(info.clean){
   piece(b,b.subject,lerp({x:cap(x,147,453),y:cap(y,134,234)},path.end,u),132*v.z,t)
   if(info.cloth>=0)piece(b,info.cloth,{x:x+(x>300?-1:1)*86*u,y:y+13},64*v.z,t,.23*u)
   return v
  }
  if(info.split){
   const size=(83+23*u)*(large?1.14:1)
   const center=lerp(path.end,{x:300,y:212},u)
   if(b.target>=0){
    const p=dish(b.target)?{x:300,y:248}:{x:x<300?444:156,y:183}
    piece(b,b.target,p,dish(b.target)?118:87,t)
   }
   for(const sign of [-1,1]){
    const q={x:center.x+sign*48*u*v.z,y:center.y-22*sin(PI*u)}
    oval(q.x+sign*size*.18,center.y+size*.38,22*v.z,5,'#30112d4b')
    slice(b.subject,q,size,t,sign*.22*u,info.share,sign<0,1,info.burned?1:0)
   }
   return v
  }
  if(info.basket){
   const cup=lerp(path.end,{x:300,y:233},u)
   const ball={x:cup.x,y:cup.y-18*v.z*u-64*sin(PI*u)}
   piece(b,b.subject,ball,51*v.z,t,PI*2*u)
   piece(b,b.target,cup,83*v.z,t)
   return {...v,...ball}
  }
  if(hasCover(b)&&b.effect==='reveal'){
   // Continue from the last brush stroke, including on a direct seek to
   // the review frame. Do not reset the bag on top of the found keepsake.
   const center=lerp({x:cap(x,147,453),y:cap(y,134,234)},path.end,u)
   const sign=x>300?-1:1
   const cover={x:center.x+sign*(82+10*u)*v.z,y:center.y+13}
   oval(cover.x,cover.y+42*v.z,41*v.z,6,'#2e183747')
   piece(b,b.target,cover,(98-10*u)*v.z,t,sign*(.19-.12*u))
   piece(b,b.subject,center,(88-16*u+12*sin(PI*u))*v.z,t)
   return v
  }
  const pour=b.effect==='meet'&&drink(b.subject)&&item(b.target)==='cup'
  const plate=b.effect==='meet'&&dish(b.subject)
  const leaving=b.effect==='leave'&&!info.bite,forward=x>=300?1:-1
  if(leaving){
   const wobble=instant?0:sin(t*12)
   v.y+=5*wobble;v.angle=.08*wobble
   oval(v.x,273,40*v.z,7,'#25103166')
   for(let j=0;j<4;j++){
    const x0=v.x-forward*(48*v.z+6*sin(t*5+j)),y0=v.y-19+j*13
    line(x0,y0,x0-forward*(12+15*(j%2)),y0,paper,3)
   }
  }
  if(pour){
   v.y-=u*75;v.angle=u*1.01
   for(let i=0;i<10;i++){
    const q=(t*2+i*.1)%1,x=round(v.x+32+46*q),y=round(v.y-5+76*q*q)
    rect(x,y,6,7,gold)
   }
  }
  const paint=()=>piece(b,b.subject,v,(plate?100:leaving?88:66)*v.z*v.scale,t,v.angle,v.alpha,u)
  if(b.effect==='hide'||plate||leaving)paint()
  if(b.effect==='hide'&&b.target<0){
   // Let a sliver of the hidden shape peek from the mist in a still frame.
   for(let n=0;n<5;n++){
    const q=n-2
    oval(v.x+q*10*u,v.y+(9+q*q)*u,16*u,11*u,'#503655c7')
    oval(v.x+q*10*u,v.y+(6+q*q)*u,14*u,9*u,'#baaac7e8')
   }
  }
  if(b.target>=0){
   const towards=plate?lerp(path.end,{x:300,y:197},u):
    info.snatch?{x:v.x+24*v.z*forward,y:v.y+23*v.z}:
    b.effect==='meet'?lerp(path.end,{x:dish(b.target)?300:347,y:dish(b.target)?230:surface?235:214},u):
    b.effect==='reveal'?lerp(path.end,{x:x>300?x-86:x+86,y:y+14},u):{x,y:y+14*u}
   piece(b,b.target,towards,(plate?54:leaving?60:76)*v.z,t,.09*sin(PI*u))
  }
  if(b.effect!=='hide'&&!plate&&!leaving)paint()
  if(info.drop){
   oval(v.x,min(299,y+37),31*v.z,5,'#34203b55')
   if(u<.48&&!instant&&!quiet)for(const sign of [-1,1]){
    const off=27+u*39
    line(x+sign*off,y+22,x+sign*(off+8),y+13,paper,3)
    line(x+sign*(off+4),y+30,x+sign*(off+13),y+28,gold,3)
   }
  }else if(['spill','scatter'].includes(b.effect)){
   const scatter=b.effect==='scatter',color=scenePigment[objects[b.subject].color]?.[1]||gold
   for(let j=0;j<13;j++){
    const q=cap(u*1.45-j*.026)
    const px=x+(scatter?cos(j*2.4)*100*q:-20-45*q+23*sin(j*2.4))
    const py=y+(scatter?sin(j*2.4)*77*q:15*q)+min(88,284-y)*q-38*sin(PI*q)
    const s=(scatter?4:3.5)*cap(q*6)
    if(s>0){oval(px,py,s+1.3,s*.68+1,ink);oval(px,py,s,s*.68,color)}
   }
  }else if(!quiet&&!instant&&b.effect!=='leave'&&b.effect!=='hide'){
   for(let j=0;j<9;j++){
    const a=j*2*PI/9+t*.32
    const r=33+36*u
    star(v.x+r*cos(a),v.y+r*sin(a),(.6+4*sin(PI*u)),j%2?paper:gold)
   }
  }
  return v
 }
 function build(api,auto=false){
  const s={phase:'ready',beat:0,repeat:0,done:0,age:0,elapsed:0,score:0,misses:0,top:0,combo:0,assist:0}
  let b,path,held=false,toggle=false,point=null,moved=0,position=0,charge=0,marks=0,brush,wrong=0
  let hit=0,flash=0,slips=0,was='',clock=0,land=0,flight=0,returning=false,sequenceStep=0,err='',prev=null
  let padLast=[],gamepad=true,keyboardMode=false,record=0,report
  const still=instant||quiet
  const keyForRecord='pys.best.composed.'+k.arrangement
  if(!auto&&!quiet)try{record=+localStorage.getItem(keyForRecord)||0}catch{}
  const rate=()=>pace(k.p.challenge.pace)*pace(b.pace)*(gentle?.85:1)*(1-.12*s.assist)
  const radius=()=>38+(gentle||api.easy?8:0)+s.assist*6
  const canDrop=d=>d<=radius()+4&&moved>=min(47,path.length*.45)&&(b.from!==b.to||marks>=path.steps-1)
  const catchRange=()=>cap((radius()+2)/path.length,.115,.3)
  const inWindow=()=>abs(1-(b.control==='intercept'?position:charge))<=catchRange()
  const beatTime=()=>still?.77:.53/rate()
  const playing=()=>s.phase==='play'
  const showing=()=>b.control==='echo'&&clock<(b.count+.35)*beatTime()
  const echoLight=()=>showing()&&clock%beatTime()<beatTime()*.78?path.sequence[floor(clock/beatTime())]??-1:-1
  const brushPos=()=>({x:cap(path.end.x,147,453),y:cap(path.end.y,134,234)})
  const lastNode=()=>path.trail[marks]
  const direction=()=>arrow(lastNode(),path.trail[min(path.steps,marks+1)])
  const keyForBrush=()=>[2,0,2,0,2][marks%5]
  const stateOfSubject=()=>{
   if(b.control==='uncover')return brushPos()
   if(b.control==='echo')return {x:300,y:231}
   if(b.control==='carry'&&held)return point
   if(b.control==='release'&&flight)return path.at(land*smooth(flight))
   const current=b.control==='trace'||b.control==='carry'?lastNode():path.at(position)
   if(prev?.subject===b.subject&&!instant&&clock<.28&&!held&&marks===0){
    return lerp(prev.pos,current,smooth(clock/.28))
   }
   return current
  }
  function load(){
   b=beats[s.beat];path=paths[s.beat][s.repeat]
   clock=marks=charge=position=wrong=moved=flash=slips=flight=sequenceStep=0
   held=toggle=returning=false;point=null;brush=new Set();err=''
   s.assist=api.easy?1:0
  }
  load()
  function clue(){
   if(wrong>0)return err
   if(showing())return tr('Watch the lights','记住亮起的顺序')
   if(b.control==='echo')return cues.echo
   if(['trace','steady','carry'].includes(b.control)&&keyboardMode)return tr('Follow the arrows','跟着箭头走')+'   '+arrows[direction()]
   if(b.control==='uncover'&&keyboardMode)return tr('Brush across','来回擦拭')+'   '+arrows[keyForBrush()]
   if(b.control==='intercept'&&inWindow())return keyboardMode?tr('Press Enter','按回车'):tr('Tap now','就是现在，点一下')
   if(b.control==='release'&&(held||toggle)&&inWindow())return toggle?tr('Press again','再按一次'):tr('Release now','现在松开')
   if(b.control==='stay'&&(held||toggle))return b.action
   if(b.control==='carry'&&held&&canDrop(dist(point,path.end)))return tr('Let go here','在这里松开')
   if(b.control==='carry'&&b.from===b.to)return tr('Follow the dots back to the mark','沿光点绕回标记处')
   return cueFor(b)
  }
  function say(){
   const instruction=clue()
   const cue=b.action===instruction?instruction:b.action+' · '+instruction
   if(cue!==was){api.say(cue);was=cue}
  }
  function begin(){
   if(s.phase!=='ready')return
   s.phase='play';say()
  }
  function cancel(){
   held=toggle=false;point=null
   if(b.control==='release'&&!flight)charge=0
  }
  function slip(msg){
   cancel()
   wrong=quiet?0:.8;err=msg
   if(quiet)return
   slips++;s.misses++;s.combo=0
   s.assist=min(3,floor(slips/2)+(api.easy?1:0))
   api.tone(46,.09);say()
  }
  function succeed(accuracy=1){
   if(!playing())return
   cancel()
   const n=b.control==='echo'?b.count:1
   s.done+=n
   if(!quiet){
    const points=round(100*cap(.55+.45*accuracy-.14*slips,.35,1))*n
    s.score+=points;s.combo+=n;s.top=max(s.top,s.combo)
    if(!instant)api.fx(path.end.x,path.end.y,mint)
    api.tone(74,.13)
   }
   s.phase='resolve';clock=0;wrong=0
   api.say(b.action)
  }
  function next(){
   if(b.control!=='echo'&&s.repeat+1<b.count)s.repeat++
   else if(s.beat+1<beats.length){s.beat++;s.repeat=0}
   else{
    if(!quiet){
     const percent=s.score/total
     report={stars:percent>=90?3:percent>=68?2:1,score:s.score,top:s.top,best:max(record,s.score),fresh:s.score>record&&record>0}
     api.result?.(report)
     try{localStorage.setItem(keyForRecord,String(report.best))}catch{}
    }
    s.phase='finale';clock=0
    return
   }
   prev={subject:b.subject,pos:outcome(b,path,1,s.elapsed)}
   load();s.phase='play';say()
  }
  function echo(n){
   if(showing())return
   hit=n;flash=.24
   if(n!==path.sequence[sequenceStep]){
    slip(tr('Watch once more','再看一遍'))
    clock=0;sequenceStep=0;return
   }
   sequenceStep++
   if(sequenceStep===b.count)succeed()
   else if(!quiet)api.tone(67,.1)
  }
  function scratch(p){
   const pos=brushPos()
   const size=23+s.assist*4+(gentle?3:0)
   for(const q of brushCells)if(Math.hypot(q.x+pos.x-p.x,q.y+pos.y-p.y)<size)brush.add(q.i)
   if(brush.size>=23)succeed()
  }
  function shoot(){
   if(flight||(!held&&!toggle))return
   held=toggle=false
   land=charge
   returning=!inWindow()
   flight=.001
  }
  function tap(x,y){
   keyboardMode=false
   if(s.phase==='ready'){begin();return}
   if(!playing()||flight||held||showing())return
   const p={x,y}
   if(b.control==='echo'){
    const n=path.nodes.findIndex(q=>dist(q,p)<=48)
    if(n>=0)echo(n)
    return
   }
   if(b.control==='intercept'){
    if(inWindow()&&dist(path.end,p)<=radius()+18)succeed(cap(1-(1-position)/catchRange()))
    else if(!quiet)slip(inWindow()?tr('Tap the target','点一下标记处'):tr('Wait for the light','等标记亮起'))
    return
   }
   if(b.control==='uncover'){held=true;point=p;scratch(p);return}
   const subject=stateOfSubject()
   if(dist(p,subject)>radius()+13){
    if(!quiet)slip(tr('Start on the glowing object','从发光的物品开始'))
    return
   }
   point=p;held=true;toggle=false;wrong=0;moved=0
  }
  function move(x,y){
   if(!playing()||!held)return
   const p={x:cap(x,17,583),y:cap(y,53,295)}
   const from=point,span=dist(p,from)
   moved+=span
   point=p
   const n=max(1,Math.ceil(span/8))
   // Coalesced pen events must also clear intermediate dust and checks.
   if(b.control==='uncover'||b.control==='trace'||b.control==='carry'){
    for(let j=1;j<=n&&playing();j++){
     const q=lerp(from,p,j/n)
     if(b.control==='uncover'){scratch(q);continue}
     if(marks===path.steps)break
     const next=path.trail[marks+1]
     const tolerance=min(32+s.assist*3,path.length/path.steps*.67)
     if(dist(next,q)<=tolerance){
      marks++
      if(marks===path.steps&&b.control==='trace')succeed()
     }
    }
   }
  }
  function up(x,y){
   if(!playing()||!held)return
   if(Number.isFinite(x+y))move(x,y)
   if(!playing())return
   if(b.control==='release'){shoot();return}
   if(b.control==='carry'){
    const d=dist(point,path.end)
    if(canDrop(d)){
     succeed(.75*(1-d/(radius()+5))+.25*marks/path.steps)
    }else{
     marks=0;slip(tr('Drop on the mark','在标记处放下'))
    }
   }
   if(b.control==='trace'&&!marks&&moved>28)slip(tr('Follow each dot in order','沿光点依次描画'))
   cancel()
  }
  function key(q){
   const d=directions.indexOf(q),go=startKey(q),digit=/^[123]$/.test(q)
   if(d<0&&!go&&!digit)return false
   keyboardMode=true
   if(s.phase==='ready'){begin();return true}
   if(!playing()||held||flight||showing())return true
   if(b.control==='echo'){
    if(digit)echo(+q-1)
    else if(d>=0&&d<=2)echo(d)
   }else if(['carry','trace','steady'].includes(b.control)){
    if(d>=0){
     if(d===direction()){
      marks++;position=marks/path.steps;wrong=0
      if(marks>=path.steps)succeed()
     }else slip(tr('Follow the arrow','跟着箭头走')+' '+arrows[direction()])
    }
   }else if(b.control==='uncover'){
    if(d>=0){
     if(d===keyForBrush()){
      for(let j=0;j<7;j++)brush.add(marks*7+j)
      marks++;wrong=0
      if(brush.size>=23)succeed()
     }else slip(tr('Brush this way','朝这个方向擦')+' '+arrows[keyForBrush()])
    }
   }else if(go){
    if(b.control==='release'){if(toggle)shoot();else toggle=true}
    if(b.control==='stay')toggle=!toggle
    if(b.control==='intercept'){
     if(inWindow())succeed(cap(1-(1-position)/catchRange()))
     else slip(tr('Wait for the light','等标记亮起'))
    }
   }
   if(playing())say()
   return true
  }
  // Poll the standard mapping only during a live, focused play frame.
  // Directional edges are keyboard inputs, preventing held-button repeats.
  function pad(accept){
   if(!gamepad||typeof navigator==='undefined'||typeof navigator.getGamepads!=='function')return
   try{
    const p=Array.from(navigator.getGamepads()).find(q=>q&&q.mapping==='standard')
    if(!p){padLast=[];return}
    const now=[14,12,15,13,0].map((n,i)=>!!p.buttons[n]?.pressed||i<4&&num(p.axes[i%2])*(i<2?-1:1)>.62)
    const i=now.findIndex((v,j)=>v&&!padLast[j])
    padLast=now
    if(accept&&i>=0)key(i===4?'Enter':directions[i])
   }catch{gamepad=false}
  }
  function step(dt){
   if(dt<=0||s.phase==='done')return
   // A release between two beats must clear the button edge. Ignore
   // presses during the transition without carrying them into play.
   if(s.phase!=='finale')pad(playing()||s.phase==='ready')
   if(s.phase==='ready')return
   s.elapsed+=dt;clock+=dt
   if(s.phase==='resolve'){
    if(clock>=settleTime(b))next()
    return
   }
   if(s.phase==='finale'){
    if(clock>=(quiet?1.15:1.65)){s.phase='done';api.win()}
    return
   }
   s.age+=dt;wrong=max(0,wrong-dt);flash=max(0,flash-dt)
   const speed=rate()
   if(b.control==='intercept'){
    const u=clock*speed/(1.65+path.length/475)
    position=still||s.assist>=2?cap(u):cap(1.16-abs(1.16-(u%2.32)))
    if(!still&&clock>8)s.assist=max(1,s.assist)
   }
   if(b.control==='steady'&&held){
    const d=dist(point,path.at(position))
    if(d<radius()+8){
     // A complete slow loop must still fit a comfortable continuous hold.
     // Progress stops while the pointer is away from the moving subject.
     position=cap(position+dt/min(5.8,(1.6+path.length/176)/speed))
     marks=floor(position*path.steps)
     if(position>=1)succeed()
    }
   }
   if(b.control==='stay'&&(held||toggle)){
    position=cap(position+dt*speed/(quiet?2.4:1.9))
    if(position>=1)succeed()
   }
   if(b.control==='release'){
    if(flight){
     flight=cap(flight+dt/(still?.22:.57))
     if(flight>=1){
      if(returning){
       flight=0;slip(land<1?tr('Hold a little longer','再多按一会儿'):tr('Let go sooner','早点松手'))
      }else succeed(cap(1-abs(1-land)/catchRange()))
     }
    }else if(held||toggle){
     charge+=dt*speed*.73
     if(still||s.assist>=2)charge=min(charge,1)
     else if(charge>1.32)charge=0
    }
   }
   if(playing())say()
  }
  function canvasCue(){
   if(s.phase==='ready')return tr('Tap to start','轻点开始')
   if(s.phase==='resolve')return b.action
   if(b.control==='release'&&flight)return b.action
   return clue()
  }
  function hud(t){
   rect(8,7,584,43,ink,15)
   rect(11,10,578,37,'#55304e',13)
   const shown=b.control==='echo'?sequenceStep:s.repeat
   const now=s.phase==='resolve'?b.count>1&&b.control!=='echo'?s.repeat+1:b.count:min(b.count,shown+1)
   const count=b.count>1?'  '+now+'/'+b.count:''
   const w=beats.length*17
   for(let i=0;i<beats.length;i++){
    const x=24+i*17
    dot(x,28,6,ink);dot(x,28,4.5,i<s.beat?mint:i===s.beat?gold:'#8c6285')
   }
   const right=quiet?576:509
   fitInk(b.action+count,(right+22+w)/2,29,right-29-w,21,paper)
   if(!quiet){
    rect(516,13,68,31,ink,10)
    fitInk(s.score,550,29,59,20,gold)
   }
   const message=canvasCue()
   const width=cap(56+Array.from(message).length*(k.zh?22:11),210,562)
   const y=310
   rect(300-width/2,y,width,40,ink,14)
   rect(303-width/2,y+3,width-6,34,wrong>0?'#992f52':'#412340',11)
   fitInk(message,300,y+21,width-20,20,wrong>0?paper:mint)
   if(s.phase!=='ready'){
    const u=(s.done+(b.control==='echo'&&playing()?sequenceStep:0))/total
    rect(300-width/2+14,y+36,(width-28)*cap(u),2.4,gold,1)
   }
  }
  function echoBoard(t,frame=false){
   const current=frame?path.sequence[0]:flash>0?hit:echoLight()
   const note={x:b.target>=0?257:300,y:219}
   for(const [i,p] of path.nodes.entries()){
    line(p.x,p.y,note.x,note.y,ink,5)
    line(p.x,p.y,note.x,note.y,i===current?gold:'#e4c696',2)
   }
   path.nodes.forEach((p,i)=>{
    const on=current===i
    const y=p.y+(on?4:0)
    if(on)glow(p.x,y,58,'#ffe298')
    rect(p.x-33,p.y-30,66,72,ink,13)
    rect(p.x-30,p.y-24,60,62,'#825073',10)
    rect(p.x-33,y-34,66,66,ink,12)
    rect(p.x-30,y-31,60,60,on?gold:'#54324f',10)
    rect(p.x-22,y-28,44,3,on?paper:'#936e91',1)
    if(frame)dot(p.x,y,on?12:5,on?ink:paper)
    else{drawArrow({x:p.x,y:y-9},i,paper);fitInk(i+1,p.x,y+15,45,17,on?ink:paper)}
   })
   const strike=current>=0
   if(b.target>=0)piece(b,b.target,{x:346,y:212},76,t)
   oval(note.x,253,35,5,'#40203873')
   piece(b,b.subject,note,strike?80:72,t,!instant&&strike?(current-1)*.14:0)
   for(let j=0;j<b.count;j++){
    const x=300+43*(j-(b.count-1)*.5),y=272
    const on=j<sequenceStep||showing()&&j===floor(clock/beatTime())
    dot(x,y,17,ink);dot(x,y,14,on?mint:'#654362')
    if(on||still||s.assist||frame)drawArrow({x,y},path.sequence[j],on?paper:gold)
    else dot(x,y,4,'#ab85a0')
   }
  }
  function mist(t,frame=false){
   const p=brushPos()
   const info=relationships.get(b)
   if(info.clean){
    const stain=info.stain,wet=stain>=0
    const color=wet?scenePigment[objects[stain].color]?.[1]||'#b26f44':'#957b78'
    const u=frame?.45:cap(brush.size/23)
    prop(b.subject,p,132,t)
    // Each actual finger stroke dries individual spill pixels. An
    // implement stays under the finger rather than covering the subject.
    for(const cell of brushCells){
     if(frame?cell.x<0:brush.has(cell.i))continue
     const x=p.x+cell.x,y=p.y+cell.y
     const r=6+cell.i*7%9
     oval(x,y+2,r+1,r*.72,'#37173989')
     oval(x,y,r,r*.69,color)
     rect(x-4,y-3,6,2,paper)
    }
    if(info.cloth>=0){
     const q=held&&point?point:brushCells.find(q=>!brush.has(q.i))
     const x=held&&point?cap(q.x,p.x-61,p.x+61):p.x+(q?.x||0)
     const y=held&&point?cap(q.y,p.y-41,p.y+41):p.y+(q?.y||0)
     prop(info.cloth,{x,y},59,t,-.23)
    }
    if(!frame){
     progressUnder(p,p.y+61,105,u)
     if(!held)drawArrow({x:p.x,y:p.y-55},keyForBrush(),mint)
    }
    return
   }
   if(hasCover(b)){
    // Keep the search area in place as the cover moves. Its slow initial
    // movement leaves the remaining strokes over the real subject.
    const u=frame?.65:cap(brush.size/23),dir=p.x>300?-1:1
    const slide=smooth(u),q={x:p.x+dir*(6+76*slide),y:p.y+7+6*slide}
    const size=123-25*slide
    oval(p.x,p.y+46,40,6,'#2e183746')
    prop(b.subject,{x:p.x-dir*9*(1-slide),y:p.y-8*(1-slide)},88,t)
    oval(q.x,q.y+size*.42,size*.39,6,'#2e18374e')
    prop(b.target,q,size,t,dir*(-.05+.24*slide))
    if(!frame){
     // Each row of flecks disappears exactly where a finger has passed.
     for(const cell of brushCells){
      if(brush.has(cell.i)||cell.i%2)continue
      const x=p.x+cell.x,y=p.y+cell.y
      rect(x-4,y-1,8,3,'#44264675',1);rect(x-3,y-2,6,2,'#fff4d5a8',1)
     }
     progressUnder(p,p.y+62,105,u)
     if(!held){
      const y=p.y-57
      if(!keyboardMode)drawArrow({x:p.x-23,y},0,paper)
      drawArrow({x:p.x+(keyboardMode?0:23),y},keyboardMode?keyForBrush():2,mint)
      if(!keyboardMode)line(p.x-13,y,p.x+13,y,paper,3)
     }
    }
    return
   }
   // A clue or an implement belongs beside the hidden subject.
   if(b.target>=0)prop(b.target,{x:p.x+(p.x>300?-91:91),y:p.y+16},90,t,-.14)
   prop(b.subject,p,93,t)
   for(const cell of brushCells){
    if(frame?cell.x<10:brush.has(cell.i))continue
    const i=cell.i,x=p.x+cell.x,y=p.y+cell.y
    const pulse=instant?0:1.4*sin(t*2+i)
    const yy=y+pulse+sin(i*7)*4
    oval(x,yy,17+3*sin(i*3),18+3*cos(i*5),'#777a9fcf')
    oval(x-2,yy-3,16,15,i%3===0?'#a3bbd4f0':'#bac9dcec')
    if(i%3===0)rect(x-10,yy-12,14,3,'#d9e9f6',2)
    if(i%4===0)rect(x+3,yy-9,6,2,paper,1)
   }
   if(!frame){
    progressUnder(p,p.y+62,105,brush.size/23)
    const next=brushCells.find(q=>!brush.has(q.i))
    if(next&&!held)drawArrow({x:p.x+next.x,y:p.y+next.y},keyForBrush(),gold)
   }
  }
  function ribbon(t,frame=false){
   const kind=b.control,shooting=kind==='release',intercept=kind==='intercept'
   const keyboardPath=kind==='carry'||kind==='steady'||kind==='trace'
   const target=path.end
   const atRest=instant||quiet&&!frame
   const subject=frame?path.at(.52):stateOfSubject()

   const span=path.length
   const travel=frame?.52:shooting?charge:keyboardPath&&kind!=='steady'?marks/path.steps:position
   const {circuit:orbit,shape,conceal,canvas}=relationships.get(b)
   if(orbit)circuit(b,path,travel,t)
   if(conceal)hidingPlace(b,target,1,t)
   if(shape){
    if(canvas>=0)piece(b,canvas,{x:300,y:189},92,t)
    for(let j=1;j<=curveSteps*travel;j++){
     const a=path.at((j-1)/curveSteps),p=path.at(j/curveSteps)
     line(a.x,a.y,p.x,p.y,ink,7)
     line(a.x,a.y,p.x,p.y,objects[b.target]?.item==='chocolate'?'#e09a61':gold,4)
    }
   }
   const n=Math.ceil(span/14)
   if(!frame&&kind!=='stay')for(let j=1;j<n;j++){
    const u=j/n,p=path.at(u),passed=u<=travel
    if(dist(p,subject)<31||dist(p,target)<30)continue
    const r=passed?2.2:2.6
    dot(p.x,p.y,r+1.2,ink);dot(p.x,p.y,r,passed?mint:paper)
   }
   if(keyboardPath&&!frame)for(let i=1;i<path.steps;i++){
    const q=path.trail[i]
    if(dist(q,subject)<31||dist(q,target)<27)continue
    const on=i<=marks
    dot(q.x,q.y,on?5:6,ink);dot(q.x,q.y,on?3:4,on?mint:gold)
   }
   const allowed=intercept||shooting?inWindow():kind==='carry'&&held&&canDrop(dist(subject,target))
   if(kind!=='stay'||b.target>=0){
    if(!frame&&!flight)focusMark(target,allowed,t,b.target<0||orbit||shape||conceal?dist(subject,target):0)
    if(b.target>=0&&!orbit&&!shape&&!conceal){
     const offset=dist(subject,target)<66?(target.x>300?-30:30):0
     piece(b,b.target,{x:target.x+offset,y:target.y+(offset?15:0)},frame?78:59,t)
    }
   }
   if(shooting&&!frame&&!flight&&(held||toggle)){
    const projected=path.at(charge)
    if(charge>1){
     const q=path.at(.86)
     projected.x=cap(target.x+(target.x-q.x)*(charge-1)/.14,50,550)
     projected.y=cap(target.y+(target.y-q.y)*(charge-1)/.14,70,290)
    }
    if(!allowed){
     const {x,y}=projected
     poly(ink,x,y-12,x+11,y,x,y+12,x-11,y)
     poly(paper,x,y-8,x+7,y,x,y+8,x-7,y)
     dot(x,y,3,ink)
    }
   }
   const attached=frame||held||toggle
   const pulse=atRest?0:sin(t*3.6)
   const size=shape?44:frame?83:attached?64:61
   if(!frame&&!flight){
    c.save();c.globalAlpha*=attached?.45:.73
    glow(subject.x,subject.y,47+3*pulse,attached?mint:'#fff3be');c.restore()
    if(keyboardPath){
     const dir=direction()
     const x=subject.x+[-42,0,42,0][dir],y=cap(subject.y+[0,-42,0,42][dir],62,292)
     if(!held||keyboardMode)drawArrow({x,y},dir,mint)
    }else if(!attached&&!intercept){
     const y=subject.y>101?subject.y-44:subject.y+44
     drawArrow({x:subject.x,y:y+2*pulse},subject.y>101?3:1,paper)
    }
    if(kind==='stay'||kind==='steady')progressUnder(subject,min(296,subject.y+39),60,position)
   }
   const tilt=instant?0:flight?b.effect==='spin'?2*PI*flight:.25*sin(flight*PI):
    kind==='steady'&&held?.22*sin(t*4):.04*pulse
   if(orbit)racePet(b,path,travel,subject,size,t)
   else{
    if(frame||!intercept)oval(subject.x,subject.y+size*.48,size*.39,size*.07,'#30112d5e')
    piece(b,b.subject,subject,size,t,tilt)
   }
   if(allowed&&!frame&&!flight)readyCheck(target,subject)
  }
  function scene(t,frame=false){
   drawMemoryScenery(k,t,cap(s.done/total),b)
   const resolving=['resolve','finale','done'].includes(s.phase)
   const u=s.phase==='resolve'?instant?1:smooth(clock/settleTime(b)):resolving?1:0
   support(b,t)
   if(!resolving||!shelter(b))cast(b,t,frame?.55:playing()?.5:0,u)
   if(prev&&prev.subject!==b.subject&&prev.subject!==b.target&&prev.pos.alpha>0){
    const q=prev.pos
    if(dist(path.start,q)>72&&dist(path.end,q)>72)prop(prev.subject,q,43,t,q.angle,.77)
   }
   if(resolving){resolvePicture(b,path,u,t);if(shelter(b))cast(b,t,1,u)}
   else if(b.control==='echo')echoBoard(t,frame)
   else if(b.control==='uncover')mist(t,frame)
   else ribbon(t,frame)
   if(frame||auto)return
   if(s.phase==='finale'||s.phase==='done'){
    if(report){
     rect(189,18,222,48,ink,16)
     for(let j=0;j<3;j++)star(226+42*j,41,16,report.stars>j?gold:'#78516a')
     fitInk(report.score,370,41,68,22,paper)
    }
   }else hud(t)
  }
  function draw(t,dt){
   step(cap(num(dt),0,.075))
   c.save();try{scene(instant?0:s.elapsed)}finally{c.restore()}
  }
  // Snapshot values make controls inspectable without exposing live objects.
  function status(){
   return {subject:{...stateOfSubject()},destination:{...path.end},control:b.control,
    points:path.trail.map(p=>({...p})),direction:directions[b.control==='uncover'?keyForBrush():direction()],
    nodes:path.nodes.map(p=>({...p})),light:echoLight(),watching:showing(),mist:brushPos(),
    marks,charge,position,flight,held,toggle,window:inWindow(),elapsed:clock}
  }
  // A disposable preview paints the same controls without polling devices,
  // speaking, changing a record, or running the completion callback. Seeking
  // directly to a gesture is also how the editor reviews a wordless frame.
  if(auto)return function previewFrame(t,dt,checking=false,j){
   const time=instant?0:max(0,num(t))
   // Show every actual repeat in the editor. Echo already lays out a full
   // phrase in one pass. Other repetitions each have a distinct route.
   const spans=beats.map(q=>q.control==='echo'?1:q.count)
   const totalTime=spans.reduce((sum,n)=>sum+3.45+(n-1)*1.6,0)
   let elapsed=time%totalTime,i=0
   while(i<beats.length-1&&elapsed>=3.45+(spans[i]-1)*1.6){
    elapsed-=3.45+(spans[i]-1)*1.6;i++
   }
   if(checking)i=cap(floor(j??beats.length/2),0,beats.length-1)
   const phase=checking?.42:instant?.38:elapsed*spans[i]/(3.45+(spans[i]-1)*1.6)
   const repeat=min(spans[i]-1,floor(phase)),amount=phase-repeat,v=cap(amount/.73)
   s.beat=i;s.repeat=repeat;b=beats[i];path=paths[i][repeat]
   s.done=beats.slice(0,i).reduce((n,a)=>n+a.count,0)+(b.control==='echo'?v*b.count:repeat+v)
   s.phase=amount<.73?'play':'resolve'
   clock=playing()?v*(b.count+.35)*beatTime():settleTime(b)*(amount-.73)/.27
   position=smooth(v);marks=floor(position*path.steps)
   point=path.at(position);held=true
   charge=cap(v/.64);flight=v>.64?(v-.64)/.36:0;land=1
   if(b.control==='uncover'){
    brush.clear()
    for(let n=0;n<floor(35*v);n++)brush.add(n)
    point={x:brushPos().x+52*sin(v*PI*5),y:brushPos().y+80*(v-.5)}
   }
   c.save()
   try{
    scene(time,checking)
    if(checking||!playing()||instant)return
    const n=echoLight()
    const aim=b.control==='echo'?path.nodes[n]:b.control==='intercept'?(inWindow()?path.end:null):
     b.control==='release'?(flight?null:path.start):point
    if(aim)cursor(aim.x,aim.y)
   }finally{c.restore()}
  }
  return {state:s,world:{status},draw,tap,move,up,cancel,key,begin,solvedView:draw,
   wantsHold:()=>['carry','trace','steady','stay','release','uncover'].includes(b.control),
   finished:()=>s.phase==='done'}
 }
 // Arrival and keepsake illustrations use the same physical outcome as play.
 function cameo(t,end=false){
  const i=end?beats.length-1:0,b=beats[i],path=paths[i][0]
  const time=instant?0:t
  const u=end?instant?1:smooth(t*1.55):0
  const v=end?1:instant?.44:.15+.38*(1-cos(t*1.6))*.5
  c.save()
  try{
   drawMemoryScenery(k,time,(i+v)/beats.length,b)
   support(b,time)
   if(!end||!shelter(b))cast(b,time,v,u,true)
   if(end){
    resolvePicture(b,path,u,time,true)
    if(shelter(b))cast(b,time,v,u,true)
   }else{
    const pos=path.at(v)
    if(relationships.get(b).circuit){
     circuit(b,path,v,time,true)
     racePet(b,path,v,pos,105,time)
    }else{
     if(b.target>=0)piece(b,b.target,path.end,102,time)
     const tilt=instant?0:b.effect==='spin'?PI*2*v:b.effect==='spill'?.68*v:.08*sin(t*3)
     piece(b,b.subject,pos,105,time,tilt)
    }
   }
  }finally{c.restore()}
 }
 const preview=()=>build(gameAPI(),true)
 return {...card,composed:true,quiet,directed:true,timed:true,specialist:'composed',artScope:'all',
  stageArt:k.stage||null,chapterTips,keyboard,tip,goal,cameo,preview,build}
}
