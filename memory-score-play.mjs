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
 const pet=i=>['dog','cat'].includes(item(i))
 const drink=i=>['lemonade','smoothie','boba','coffee','bottle'].includes(item(i))
 const dish=i=>/\b(?:plate|dish|tray|platter|bowl|saucer)\b|[盘盤碟碗]/iu.test(objects[i]?.source||'')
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
  let seed=31*index+17*repeat+1
  for(const ch of b.source)seed=(Math.imul(31,seed)+ch.codePointAt(0))>>>0
  const side=seed%2?1:-1,shift=((seed>>>3)%33)-16
  const points={left:{x:111,y:196+shift},right:{x:489,y:196-shift},
   top:{x:300+shift,y:96},bottom:{x:300-shift,y:259},center:{x:300,y:180}}
  const start=points[b.from],end=points[b.to]
  const dx=end.x-start.x,dy=end.y-start.y,len=Math.hypot(dx,dy)
  const vertical=abs(dx)<abs(dy),bend=vertical?1:-1
  const raw=[start],ds=[0]
  for(let n=1;n<=curveSteps;n++){
   const u=n/curveSteps,w=sin(PI*u),a=PI*u*2
   let {x,y}=lerp(start,end,u)
   if(!len&&b.control==='stay'){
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
  const steps=cap(Math.ceil(length/56),3,9)
  const trail=Array.from({length:steps+1},(_,j)=>at(j/steps))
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
 const cues={
  carry:tr('Drag to the gold ring','拖进金色圆环'),
  intercept:tr('Tap inside the ring when it lights up','圆环亮起时点一下'),
  trace:tr('Trace the dotted path in order','沿着光点依次描画'),
  steady:tr('Hold and follow the moving light','按住跟随移动的光点'),
  release:tr('Hold to aim. Let go in the ring.','按住瞄准，进入圆环时松开'),
  uncover:tr('Rub away the mist','擦开薄雾'),
  echo:tr('Repeat the lights in order','按顺序点亮光点'),
  stay:tr('Hold the light a little longer','轻轻按住光点')
 }
 const chapterTips=beats.map(b=>b.action+' · '+cues[b.control])
 const keyboard=tr('Use the arrows shown, or Enter for a tap or hold. Press Enter again to release.','跟随箭头键操作，回车键可点击或按住，再按一次松开。')
 const goal=beats.map((b,j)=>(j+1)+'. '+chapterTips[j]).join('   ')+'  '+keyboard
 const tip=chapterTips[0]
 const settleTime=b=>instant?.33:b.effect==='leave'||b.effect==='spill'?1.28:1.08
 const brushCells=Array.from({length:35},(_,i)=>({x:((i%7)-3)*17,y:(floor(i/7)-2)*19,i}))
 function ring(pos,r,color,fill=false,width=4){
  const {x,y}=pos
  if(fill)dot(x,y,r,fill)
  c.beginPath();c.arc(x,y,r,0,2*PI);c.lineWidth=width+3;c.strokeStyle=ink;c.stroke()
  c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 function arc(pos,r,u,color){
  if(u<=0)return
  c.save();c.beginPath();c.arc(pos.x,pos.y,r,-PI/2,-PI/2+cap(u)*2*PI);c.lineWidth=6;c.strokeStyle=ink;c.stroke()
  c.lineWidth=3.5;c.strokeStyle=color;c.stroke();c.restore()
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
 const shelter=b=>item(b.subject)==='umbrella'&&b.who!=='alone'&&['meet','give','settle','lift'].includes(b.effect)
 const giverRight=b=>b.from==='right'||b.from!=='left'&&b.to==='left'
 function cast(b,t,u,success,wide=false){
  if(b.who==='alone')return
  for(const i of [0,1]){
   const actor=i===1?'sender':'recipient'
   if(b.who!=='together'&&b.who!==actor&&!['give','meet'].includes(b.effect))continue
   const giver=b.who==='sender'?1:0
   const right=giverRight(b)?i===giver:i!==giver
   const sign=right?-1:1
   const close=shelter(b)||b.effect==='meet'||b.effect==='give'
   const home=wide?92:45
   const arrive=shelter(b)?(wide?255:264):b.effect==='give'?216:wide?174:193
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
 function piece(b,i,p,size,t,angle=0,alpha=1){
  prop(i,p,size,t,angle,alpha)
  const held=carried.get(b)
  if(held?.plate===i)prop(held.food,{x:p.x,y:p.y-size*.23},size*.64,t,angle,alpha)
 }
 // A beat changes the state of its object. The next gesture can retrieve it,
 // give it away, or reveal it again. A departing subject ends in motion at the
 // edge of the picture so the final keepsake still shows who took the prize.
 function outcome(b,path,u,t,large=false){
  const z=large?1.42:1
  const {x,y}=path.end
  const facing=x>=300?1:-1,kind=b.effect
  const p={x,y}
  let angle=0,alpha=1,scale=1
  switch(kind){
   case 'give':p.x=mix(x,giverRight(b)?252:348,u);p.y=mix(y,large?227:231,u)-37*sin(PI*u);break
   case 'meet':p.x=mix(x,b.target<0||dish(b.subject)||dish(b.target)?300:255,u);p.y=mix(y,dish(b.subject)?227:surface?236:205,u);break
   case 'spill':angle=1.25*u;p.y+=11*u;break
   case 'hide':scale=1-.55*u;alpha=b.target<0?1-.48*u:1-u;break
   case 'reveal':scale=1+.2*sin(PI*u);alpha=.35+.65*u;break
   case 'lift':p.y=mix(y,max(89,y-81),u);p.x=mix(x,cap(x,178,422),u);angle=-.14*sin(PI*u);break
   case 'spin':angle=2*PI*u;break
   case 'settle':p.y+=min(32,270-y)*u-15*sin(2*PI*u)*(1-u);break
   case 'leave':p.x=mix(x,facing>0?486:114,u);p.y=mix(y,233,u)-14*abs(sin(PI*u*2));break
   case 'scatter':scale=1-.84*u;alpha=1-u;break
  }
  if(b.effect==='give'&&['scarf','hat','mitten','glasses','headphones'].includes(item(b.subject))){
   const face=item(b.subject),ear=face==='headphones'||face==='glasses'
   p.x=mix(x,giverRight(b)?216:384,u)
   p.y=mix(y,face==='hat'?large?156:189:ear?large?193:216:large?239:237,u)
   scale=1-u*(ear?.17:.43)
  }
  if(shelter(b)){
   p.x=mix(x,300,u);p.y=mix(y,large?128:153,u);scale=1+u*1.3
  }
  return {x:p.x,y:p.y,angle,alpha,scale,z}
 }
 function resolvePicture(b,path,u,t,large=false){
  const v=outcome(b,path,u,t,large)
  const {x,y}=path.end
  const pour=b.effect==='meet'&&drink(b.subject)&&item(b.target)==='cup'
  const plate=b.effect==='meet'&&dish(b.subject)
  const leaving=b.effect==='leave',forward=x>=300?1:-1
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
  const paint=()=>piece(b,b.subject,v,(plate?100:leaving?88:66)*v.z*v.scale,t,v.angle,v.alpha)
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
    leaving&&pet(b.subject)?{x:v.x+34*v.z*forward,y:v.y+20*v.z}:
    b.effect==='meet'?lerp(path.end,{x:dish(b.target)?300:347,y:dish(b.target)?230:surface?235:214},u):
    b.effect==='reveal'?lerp(path.end,{x:x>300?x-86:x+86,y:y+14},u):{x,y:y+14*u}
   piece(b,b.target,towards,(plate?54:leaving?60:76)*v.z,t,.09*sin(PI*u))
  }
  if(b.effect!=='hide'&&!plate&&!leaving)paint()
  if(['spill','scatter'].includes(b.effect)){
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
   if(b.control==='carry'&&b.from===b.to)return tr('Follow the dots back to the ring','沿光点绕回圆环')
   return cues[b.control]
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
    else if(!quiet)slip(inWindow()?tr('Tap inside the ring','点在圆环里'):tr('Wait for the light','等圆环亮起'))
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
    if(d<=radius()+4&&moved>=min(47,path.length*.45)&&(dist(path.start,path.end)>80||marks>=path.steps-1)){
     succeed(.75*(1-d/(radius()+5))+.25*marks/path.steps)
    }else{
     marks=0;slip(tr('Drop inside the ring','在圆环里放下'))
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
     else slip(tr('Wait for the light','等圆环亮起'))
    }
   }
   if(playing())say()
   return true
  }
  // Poll the standard mapping only during a live, focused play frame.
  // Directional edges are keyboard inputs, preventing held-button repeats.
  function pad(){
   if(!gamepad||typeof navigator==='undefined'||typeof navigator.getGamepads!=='function')return
   try{
    const p=Array.from(navigator.getGamepads()).find(q=>q&&q.mapping==='standard')
    if(!p){padLast=[];return}
    const now=[14,12,15,13,0].map((n,i)=>!!p.buttons[n]?.pressed||i<4&&num(p.axes[i%2])*(i<2?-1:1)>.62)
    const i=now.findIndex((v,j)=>v&&!padLast[j])
    padLast=now
    if(i>=0)key(i===4?'Enter':directions[i])
   }catch{gamepad=false}
  }
  function step(dt){
   if(dt<=0||s.phase==='done')return
   if(playing()||s.phase==='ready')pad()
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
     position=cap(position+dt*speed/(1.6+path.length/176))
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
   const note={x:300,y:219}
   for(const [i,p] of path.nodes.entries()){
    line(p.x,p.y,note.x,note.y,ink,5)
    line(p.x,p.y,note.x,note.y,i===current?gold:'#e4c696',2)
   }
   path.nodes.forEach((p,i)=>{
    const on=current===i
    ring(p,40,on?gold:paper,on?'#976132ee':'#331b40ce')
    if(on)ring(p,46,quiet?mint:gold,false,2)
    if(frame)dot(p.x,p.y,on?13:6,on?gold:paper)
    else{drawArrow({x:p.x,y:p.y-5},i,on?gold:paper);fitInk(i+1,p.x,p.y+21,45,17,paper)}
   })
   const strike=current>=0
   if(b.target>=0)piece(b,b.target,{x:300,y:235},85,t)
   oval(300,253,35,5,'#40203873')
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
   // The covering object sits just behind the one being uncovered.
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
    arc(p,73,brush.size/23,mint)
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
   const n=Math.ceil(span/12)
   if(!frame&&kind!=='stay')for(let j=1;j<n;j++){
    const u=j/n,p=path.at(u),passed=u<=travel
    const r=passed?3.7:2.6
    dot(p.x,p.y,r+1.6,ink);dot(p.x,p.y,r,passed?mint:paper)
   }
   if(keyboardPath&&!frame)for(let i=1;i<path.steps;i++){
    const q=path.trail[i]
    const on=i<=marks
    dot(q.x,q.y,on?9:7,ink);dot(q.x,q.y,on?6.8:4.5,on?mint:gold)
   }
   const allowed=intercept||shooting?inWindow():held&&dist(subject,target)<=radius()
   if(kind!=='stay'||b.target>=0){
    const active=allowed?mint:gold
    if(!frame){
     const r=38+(atRest?0:sin(t*4)*1.5)
     ring(target,r,active,allowed?'#145c59ae':'#4b2842a1')
     if(allowed)ring(target,r+7,active,false,2)
    }
    if(b.target>=0){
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
    ring(projected,17,allowed?mint:paper,ink,3)
    dot(projected.x,projected.y,5,allowed?mint:gold)
   }
   const attached=frame||held||toggle
   const pulse=atRest?0:sin(t*3.6)
   const size=frame?83:attached?64:61
   if(!frame&&!flight){
    ring(subject,35+(attached?0:2*pulse),intercept&&allowed?mint:paper,'#3e223552',2.7)
    if(keyboardPath){
     const dir=direction()
     const x=subject.x+[-44,0,44,0][dir],y=subject.y+[0,-44,0,44][dir]
     if(!held||keyboardMode)drawArrow({x,y},dir,mint)
    }
    if(kind==='stay'||kind==='steady')arc(subject,42,position,mint)
   }
   const tilt=instant?0:flight?b.effect==='spin'?2*PI*flight:.25*sin(flight*PI):
    kind==='steady'&&held?.22*sin(t*4):.04*pulse
   if(frame||!intercept)oval(subject.x,subject.y+size*.48,size*.39,size*.07,'#30112d5e')
   piece(b,b.subject,subject,size,t,tilt)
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
   const time=instant?0:max(0,num(t)),phase=instant?.38:time/3.45
   const i=checking?cap(floor(j??beats.length/2),0,beats.length-1):floor(phase)%beats.length
   const amount=checking?.42:phase%1,v=cap(amount/.73)
   s.beat=i;b=beats[i];path=paths[i][0]
   s.done=beats.slice(0,i).reduce((n,a)=>n+a.count,0)+v*b.count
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
    if(aim){
     const r=8+2*sin(time*5)
     ring({x:aim.x+14,y:aim.y+21},r,paper,'#ffb876cc',2.5)
    }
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
    if(b.target>=0)piece(b,b.target,path.end,102,time)
    const tilt=instant?0:b.effect==='spin'?PI*2*v:b.effect==='spill'?.68*v:.08*sin(t*3)
    piece(b,b.subject,pos,105,time,tilt)
   }
  }finally{c.restore()}
 }
 const preview=()=>build(gameAPI(),true)
 return {...card,composed:true,quiet,directed:true,timed:true,specialist:'composed',artScope:'all',
  stageArt:k.stage||null,chapterTips,keyboard,tip,goal,cameo,preview,build}
}
