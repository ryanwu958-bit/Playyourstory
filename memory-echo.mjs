// Two rooms, one shared wall. A call and its answer. This code travels
// with the offline gift, including the parser and the entire scene.
export function knockBack(k){
 if(!k?.memory||k.p?.chosenPlay||k.p&&k.p.edition!==2)return null
 const text=String(k.memory).normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLowerCase()
 if(!/(?:墙|牆)|\bwalls?\b/u.test(text))return null
 const chinese=/(?:敲|叩|轻拍|輕拍)/u.test(text)
 const pause=chinese?/(?:停|顿|頓)(?:顿|頓)?了?(?:[一1](?:下|会儿?|會兒?|拍)|([一二两兩三1-3])秒|片刻|几秒|幾秒)?/u:
  /\b(?:pause[ds]?|waited|a (?:short |little )?(?:break|gap))(?: (?:for )?(?:(a|one|two|three|[1-3]) seconds?|a moment|a beat))?\b/
 const gap=text.match(pause)
 if(!gap)return null
 const before=text.slice(0,gap.index),after=text.slice(gap.index+gap[0].length)
 const response=chinese?/(我|你)(?:就|也|又|跟[着著]|照[着著样樣]|模仿|学[着]?|學[著]?|按(?:照)?(?:这个|這個|相同的|同样的|一[样樣]的)?(?:节奏|節奏|拍子)|轻轻|輕輕|原样|原樣|一模一样地|一模一樣地){0,5}(?:回敲|敲回|敲|叩|重复|重複|回应|回應|模仿)/u:
  /\b(i|you)\s+(?:(?:also|then|just|gently|softly|always|would) )?(?:echoed|copied|repeated|did the same|matched (?:the |your |my )?(?:pattern|rhythm|knocks?|taps?)|(?:knocked|tapped|rapped)(?: it| them| the pattern| the rhythm)? back|(?:knocked|tapped) (?:the |that )?same (?:rhythm|pattern))/u
 const reply=after.match(response)
 if(!reply)return null
 const secondPart=after.slice(0,reply.index)
 const tail=after.slice(reply.index+reply[0].length).split(/[,.!?。！？]/u)[0].trim()
 if(chinese?/^[了過过]?[一二三四五六七八九两兩0-9]+(?:下|声|聲)/u.test(tail):
  /^(?:twice|thrice|(?:two|three|four|five|six|seven|eight|nine|\d+) times?)\b/u.test(tail)||
  /(?:copied|repeated|echoed)$/.test(reply[0])&&tail&&!/^(?:you|me|it|them|that|this|those|the [\w ]*(?:knocks?|rhythm|taps?|pattern|beats?)|(?:my|your) (?:knocks?|rhythm|taps?|pattern|beats?))\b/.test(tail))return null
 const deny=/\b(?:didn't|never|don't|not|no|couldn't|wouldn't|almost|without|instead|pretend(?:ed)?|wish(?:ed)?|imagined|planned|if|forgot to|refused to|tried to|supposed to|going to)\b|没(?:有)?|沒(?:有)?|并未|並未|不是|没有|从未|從未|未曾|并没|别敲|別敲|不要|不敲|不再|如果|差点|差點|打算|想象|以为|以為|假装|假裝|忘了/u
 const context=before.split(/[.!?。！？]/u).map(v=>v.trim()).filter(Boolean).at(-1)||before
 if(deny.test(context+' '+secondPart+' '+reply[0]))return null
 const gesture=chinese?/(?:敲|叩|轻拍|輕拍)/u:/\b(?:knock(?:ed|s|ing)?|tap(?:ped|s|ping)?|rap(?:ped|s|ping)?)\b/
 if(!gesture.test(before)||/门|門|鼓|钢琴|鋼琴|\b(?:door|piano|drums?|keyboard|bells?)\b/.test(context+secondPart))return null
 const counts=chinese?/([一二两兩三四五六1-6])\s*(?:下|次|声|聲)/gu:
  /\b(once|twice|thrice|(?:one|two|three|four|five|six|[1-6])(?=[ -]+(?:times?|knocks?|taps?|raps?)\b))\b/gu
 if(!chinese&&/\b(?:hundred|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[ -]/.test(context+secondPart))return null
 const first=[...context.matchAll(counts)],second=[...secondPart.matchAll(counts)]
 if(first.length!==1||second.length!==1)return null
 if(chinese){
  if(!/(?:敲|叩|拍)(?:了|过|過)?\s*$/.test(context.slice(0,first[0].index))||/[十百千两兩一二三四五六七八九0-9]$/.test(secondPart.slice(0,second[0].index)))return null
  if(!/^[,、;。\s]*(?:然后|然後|再|又|接[着著])?\s*(?:轻轻|輕輕)?(?:敲|叩|拍)?了?\s*$/.test(secondPart.slice(0,second[0].index)))return null
 }else if(!/^[\s,;.:…-]*(?:(?:and |then |and then |again |knocked |tapped |rapped |gently |softly )+)?$/.test(secondPart.slice(0,second[0].index)))return null
 const subject=chinese?context.match(/([我你])[^,。你我]{0,16}(?:敲|叩|拍)/u):context.match(/\b(i|you) (?:[a-z]+ ){0,4}(?:knock|tap|rap)/)
 const sender=reply[1]==='我'||reply[1]==='i'
 if(subject&&(subject[1]==='我'||subject[1]==='i')===sender)return null
 const number=v=>({once:1,twice:2,thrice:3,one:1,two:2,three:3,four:4,five:5,six:6,一:1,二:2,两:2,兩:2,三:3,四:4,五:5,六:6}[v]||Number(v))
 const a=number(first[0][1]),b=number(second[0][1])
 if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||a>6||b<1||b>6)return null
 const {min,max,abs,round,floor,sin,cos,PI}=Math
 const still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const zh=chinese||!!k.zh,tr=(en,cn)=>zh?cn:en
 const pace={relaxed:1.2,brisk:.87}[k.p?.challenge?.pace]||1
 const beat=.42*pace,pauseTime=gap[1]?gap[1]==='a'?1:number(gap[1]):1.08*pace,lead=.34
 const order=[a,b],events=Array.from({length:a+b},(_,j)=>lead+j*beat+(j>=a?pauseTime-beat:0))
 const length=events.at(-1)+.51
 const names=['','once','twice','three times','four times','five times','six times']
 const tip=tr('Watch the lights. Knock '+names[a]+', pause, then '+names[b]+'.','跟着窗灯敲 '+a+' 下，停一下，再敲 '+b+' 下。')
 const goal=tip+tr(' Tap anywhere or press Space or Enter. Tap the replay arrow or press R to watch again.','轮到你时点按画面，或用空格键、回车键。点回放箭头或按 R 可以再看一遍。')
 const facts={rhythm:a+'-'+b,first:a,second:b,pause:pauseTime,leader:sender?'recipient':'sender',reply:sender?'sender':'recipient',
  setting:/宿舍|寝室|寢室|\bdorm(?:itory)?\b/.test(text)?'dorm':'wall',goodnight:/晚安|\bgood ?night\b/.test(text)}
 const replay={x:75,y:313}
 const clamp=v=>max(0,min(1,v))
 function call(age){
  let n=0
  while(n<events.length&&age>=events[n])n++
  return {played:n,wait:n===a&&age<events[a],since:n?age-events[n-1]:10}
 }
 function make(s){
  let phase,age,time,since,answer,early,replays
  function reset(){
   phase='listen';age=0;since=10;early=0;answer=[0,0]
  }
  function wave(){time=0;replays=0;reset()}
  function ready(){return phase==='answer'&&since>=.105&&s.live!==false}
  function repeat(){
   if(s.live===false||phase==='done')return
   replays++;reset()
  }
  function tap(x=300,y=180){
   if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>600||y<0||y>360||s.live===false||phase==='done')return
   if(x<138&&y>=267){repeat();return}
   if(!ready()){if(phase==='pause')early=.48;return}
   const group=answer[0]<a?0:1
   answer[group]++;since=0;early=0
   if(answer[group]===order[group]){
    phase=group===0?'pause':'done';age=0
    if(phase==='done'&&!s.auto){if(s.finishWave)s.finishWave();else s.left=0}
   }
  }
  function key(q){
   if(q==='r'||q==='R'||q==='ArrowLeft')repeat()
   else if(q===' '||q==='Enter'||q==='ArrowRight'||q==='Space')tap()
   else return false
   return true
  }
  function step(dt){
   if(!(dt>0)||!Number.isFinite(dt)||s.live===false)return
   // One untimed exchange. The clock can never finish a reply for them.
   if(phase!=='done'||s.auto)s.left=max(2,s.left||0)
   time+=dt;age+=dt;since+=dt;early=max(0,early-dt)
   if(phase==='listen'&&age>=length){phase='answer';age=0;since=10}
   else if(phase==='pause'&&age>=pauseTime){phase='answer';age=0;early=0}
   else if(phase==='done'&&s.auto&&age>2.45)reset()
  }
  function bot(){
   if(ready()&&age>(answer[0]===a?.1:.29)&&since>=beat)tap()
  }
  function status(){
   const demo=phase==='listen',beatState=demo?call(age):null
   return {...facts,phase,age,time,played:demo?beatState.played:a+b,answered:answer.slice(),
    wait:demo?beatState.wait:phase==='pause',since:demo?beatState.since:since,ready:ready(),early,
    done:phase==='done',end:phase==='done'?'repeated':'',replay:{...replay},replays}
  }
  wave()
  return {wave,tap,key,up(){},cancel(){},step,bot,status,inspect:which=>stillFrame(which,1.4,false),finale:still?.85:2.1,
   paint(t,dt,end=0){render(status(),phase==='done'?s.auto?age:end:0,s.live!==false)}}
 }
 function stillFrame(which,t,ui){
  const intro=which==='intro',end=which==='finale',time=still?1.6:t
  const demo=call(time)
  const between=!intro&&!end&&b===1
  const q={phase:end?'done':intro?'listen':between?'pause':'answer',time,age:time,answered:intro?[0,0]:end?[a,b]:[a,between?0:1],
   wait:between||intro&&demo.wait,played:intro?demo.played:a+b,since:intro?demo.since:.09,early:0}
  render(q,end?max(1,time):0,ui)
 }
 // Night cutaway. The stage is a view beyond the roof. The shared wall,
 // two residents, and bulbs are always drawn locally and stay unobscured.
 function render(q,end,ui){
  const g=k.knockCtx||(typeof c==='undefined'?null:c),person=k.drawPilot||(typeof pilot==='undefined'?null:pilot)
  if(!g)return
  const intro=q.phase==='listen',done=q.phase==='done',waiting=q.phase==='pause'
  const left=sender?intro:!intro,clock=still?0:q.time
  const ring=done?end:q.since,flash=clamp(1-ring/.38),good=done?still?1:clamp((end-.15)/1.2):0
  const quiet=good*(facts.goodnight?.72:.34)
  const ink='#211932',dusk='#382849',gold='#ffe384',cream='#fff4c8',mint='#98f5d3',copper='#ef9858'
  const bright=intro?gold:mint
  g.save();g.imageSmoothingEnabled=false
  const box=(x,y,w,h,color)=>{
   g.fillStyle=color;g.fillRect(round(x),round(y),round(w),round(h))
  }
  function grad(y,h,top,bottom){
   if(!g.createLinearGradient)return top
   const v=g.createLinearGradient(0,y,0,y+h);v.addColorStop(0,top);v.addColorStop(1,bottom);return v
  }
  function pixel(x,y,r,color){
   for(let j=-r;j<=r;j+=2){
    const w=floor(Math.sqrt(max(0,r*r-j*j)))
    if(w)box(x-w,y+j,w*2,2,color)
   }
  }
  function glow(x,y,r,tint){
   if(!g.createRadialGradient)return
   const v=g.createRadialGradient(x,y,0,x,y,r)
   v.addColorStop(0,tint);v.addColorStop(1,tint.slice(0,7)+'00')
   box(x-r,y-r,r*2,r*2,v)
  }
  function sparkle(x,y,r,color){
   box(x-1,y-r,2,2*r,color);box(x-r,y-1,2*r,2,color)
   if(r>=5)box(x-2,y-2,4,4,color)
  }
  function panel(x,y,w,h,color,edge=ink){
   box(x+4,y,w-8,h,edge);box(x,y+4,w,h-8,edge)
   box(x+4,y+4,w-8,h-8,color)
  }
  function word(value,x,y,size,w,color){
   g.font='700 '+size+'px DM,"Noto Sans CJK SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif'
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.fillText(value,x,y,w)
  }
  box(0,0,600,360,grad(0,95,'#141b42','#7b638b'))
  if(k.stage?.complete&&k.stage.naturalWidth){
   g.save();g.globalAlpha=.68;g.drawImage(k.stage,0,-106,600,360);g.restore()
   box(0,0,600,93,'#25214a77')
  }
  for(let j=0;j<49;j++){
   const x=(j*213+31)%600,y=(j*43+7)%78
   if(abs(x-67)<28||abs(x-300)<145)continue
   if(j%8===0)sparkle(x,y,3+round(sin(clock*1.8+j)),'#ffdfac')
   else box(x,y,2,2,'#dce9efae')
  }
  // Apartment silhouettes and their changing windows far across campus.
  for(const side of [0,1])for(let j=0;j<6;j++){
   const x=side?600-j*33-29:j*33-9,y=54+(j*7+side*15)%24
   box(x,y,34,33,'#39355a');box(x+7,y-4,17,5,'#39355a')
   for(let z=0;z<4;z++)box(x+7+12*(z%2),y+5+8*floor(z/2),5,4,(j+z)%3?'#625979':'#e9a777')
  }
  glow(70,33,48,'#ffcd7f70')
  pixel(70,32,19,'#ffcf83');pixel(70,30,17,cream);pixel(79,24,15,'#343056')
  for(let j=0;j<3;j++){
   const x=[89,523,472][j]+(still?0:round(sin(.29*clock+j)*9)),y=[48,34,51][j]
   box(x-29,y,65,4,'#b0afd933');box(x-13,y-5,31,5,'#b0afd933');box(x-4,y-10,16,5,'#b0afd933')
  }
  // The lower floor stays visible on the opening and final postcard.
  box(0,79,600,281,'#5d3a52')
  for(let row=0;row<18;row++){
   const y=80+row*16
   for(let x=row%2?-18:0;x<600;x+=38){
    const fill=['#7e4e60','#79495c','#885260','#6a435c'][(x+19*row+1900)%4]
    box(x,y,36,14,fill);box(x+2,y,32,2,'#ad637033')
   }
  }
  box(0,72,600,18,ink);box(0,72,600,4,'#cb87a1');box(0,76,600,5,'#85557b');box(0,81,600,3,'#58406b')
  for(let x=0;x<600;x+=22)box(x,85,13,6,dusk)
  box(0,267,600,13,ink);box(0,267,600,3,'#b2727b');box(0,271,600,4,'#75465e')
  for(let j=0;j<8;j++){
   const x=23+72*j
   box(x-4,298,56,63,ink);box(x-1,301,50,59,'#ae7174')
   box(x+2,305,44,56,grad(305,49,j%3===1?'#9c6980':'#43335d',j%3===1?'#ffc270':'#78637f'))
   box(x+22,305,4,57,dusk);box(x+2,319,44,4,dusk)
  }
  const rooms=[['#ed8655','#ffca77','#f77b61','#bb4559','#8a3450','#d76457'],['#52879a','#9fd4c3','#4eb8ad','#24768d','#2e526c','#37869a']]
  function room(side){
   const lit=left===!side,active=lit&&!done,color=rooms[side],accent=side?mint:gold
   g.save()
   if(side){g.translate(600,0);g.scale(-1,1)}
   // Recessed timber frame, inner bevel and glowing wallpaper.
   box(20,91,253,176,ink);box(24,95,245,168,'#cd795f');box(27,98,239,162,'#e4a268')
   box(31,102,231,152,dusk);box(35,106,223,146,grad(106,144,color[0],color[1]))
   for(let x=40;x<258;x+=16)box(x,106,2,143,'#fff0a218')
   box(35,106,223,8,'#42263a45')
   box(35,226,223,26,'#a96a56');box(35,225,223,3,'#784453');box(35,232,223,2,'#f09c66')
   for(let j=0;j<4;j++)box(40+58*j,239,49,2,'#80454e55')
   // Narrow shelf and books.
   box(104,143,67,5,ink);box(107,143,60,2,'#c16c4c');box(113,148,5,5,ink);box(155,148,5,5,ink)
   for(let j=0;j<5;j++){
    const h=11+(j*5+side*3)%10,x=108+7*j
    box(x,143-h,7,h,dusk);box(x+1,144-h,4,h-1,[color[4],cream,color[5],'#486078',color[3]][j]);box(x+1,139,4,2,gold)
   }
   // A trailing pot plant over each desk.
   box(148,132,16,11,'#aa4d47');box(146,131,20,4,'#e87e4d')
   for(let j=0;j<6;j++){
    const x=[141,149,159,165,156,171][j],y=[125,119,125,122,116,133][j]
    box(x,y,7,7,'#315464');box(x+2,y+1,6,4,j%2?'#67a26c':'#80be6e')
   }
   // Poster pinned to the wall, without lettering.
   box(67,124,28,33,'#6d4260');box(69,126,24,28,cream);box(71,128,20,22,color[4])
   pixel(83,134,4,gold);box(72,143,18,7,color[2]);box(78,122,6,5,'#fee99c')
   // A centered reading light reaches the bedding and desk.
   glow(106,182,66,'#fffecac9')
   box(102,167,5,30,dusk);box(97,194,17,4,'#71324b')
   box(95,158,19,5,'#ce5450');box(92,163,25,6,'#f66d49');box(89,169,31,6,gold);box(92,170,25,3,cream)
   box(125,182,15,14,'#734152');box(127,183,11,11,cream);box(139,185,6,7,'#734152');box(139,187,4,3,color[1])
   box(80,197,82,9,ink);box(81,197,80,4,'#c97853');box(148,205,8,39,dusk)
   box(50,203,85,36,dusk);box(53,206,49,23,cream);box(56,207,41,5,'#ffce8f')
   box(36,216,103,33,ink);box(37,217,98,27,color[3]);box(37,217,98,6,color[2])
   for(let j=0;j<5;j++){box(45+18*j,217,3,26,color[5]);box(45+18*j,225,8,7,color[2])}
   box(35,239,102,4,color[4]);box(35,246,106,6,dusk)
   // Curtain moves a few pixels at its lower edge.
   const breeze=round(2*sin(.92*clock+side))
   for(let j=0;j<14;j++){
    const w=17+round(abs(7-j)*2.4)+(j>6?breeze:0)
    box(35,106+j*10,w,10,color[4]);box(38,106+j*10,w-6,10,color[3]);box(43,106+j*10,4,10,color[2])
   }
   box(35,174,24,8,'#ac583d');box(36,175,21,3,gold)
   if(active)glow(207,179,86,side?'#b6fff797':'#fff4ae9b')
   box(175,245,77,5,'#4126436e')
   if(quiet){g.save();g.globalAlpha=quiet;box(35,106,223,146,'#231d42');g.restore()}
   if(active&&!intro)box(177,250,70,3,mint)
   g.restore()
   const dir=side?-1:1
   const pulse=active?flash:0
   const x=(side?380:220)+dir*(still?0:round(6*pulse))
   person?.(x,247,2.3,pulse>.1?'point':'idle',dir,!!side)
   box(side?332:263,168,5,31,'#bc7863');box(side?334:263,169,3,28,active&&flash?bright:'#dca575')
   if(quiet){g.save();g.globalAlpha=quiet*.42;box(side?342:35,106,223,146,'#211c40');g.restore()}
   const sill=side?325:15
   box(sill,252,260,14,ink);box(sill+3,252,254,4,'#ffce91');box(sill+3,256,254,5,'#9c5d66')
  }
  room(0);room(1)
  // Sound crosses the central strip of masonry as a visible pulse. Only
  // the source side lights first, the reply travels back the other way.
  for(let j=0;j<9;j++){
   const y=95+19*j
   box(277,y,46,17,j%2?'#aa675d':'#9a5d5c');box(277,y,46,2,'#c17d72')
   box(j%2?306:291,y,2,17,'#65384f')
  }
  const d=left?1:-1
  if(flash>0&&!done){
   glow(300-18*d,183,51,bright+'c9')
   const at=still?0:round(65*(1-flash))
   for(let j=-1;j<=1;j++){
    const h=round((j?11:20)*flash)+2
    box(300+d*(at+j*8-34)-2,182-h,4,2*h,bright)
   }
   for(const sign of [-1,1])sparkle(300-25*d,183+sign*27,5,cream)
  }
  if(done){
   glow(300,178,52,'#ffdd65b0')
   pixel(300,178,16,gold);pixel(307,172,13,'#945462')
   for(const [x,y] of [[285,147],[315,196],[317,162]])sparkle(x,y,4,cream)
  }
  // Two strings have exactly the remembered counts, with a visible gap.
  const spacing=min(42,floor(319/(a+b+.4))),start=300-(a+b+.4)*spacing/2
  const cord=x=>16+floor(10*(1-((x-300)/192)**2))
  for(let x=103;x<493;x+=3)box(x,cord(x),4,3,ink)
  const divider=start+(a+.2)*spacing
  const lit=intro?q.played:q.answered[0]+q.answered[1]
  for(let i=0;i<a+b;i++){
   const x=start+spacing*(i+(i>=a?1.4:0)),y=cord(x)+18
   const on=i<lit,hit=i===lit-1&&flash>.03&&!done,guide=!intro&&i===lit&&!q.wait
   const tint=on?bright:guide?cream:'#8b7290'
   if(on||guide)glow(x,y,hit?27:20,on?bright+'a0':'#fff8d644')
   box(x-2,cord(x),4,10,ink);box(x-6,y-12,12,5,'#96574a')
   pixel(x,y,12,ink);pixel(x,y,9,tint)
   if(on){pixel(x,y-1,5,cream);box(x-4,y-6,4,4,'#fffef2')}
   else pixel(x,y,6,guide?'#457584':'#413253')
   if(hit||guide){sparkle(x+11,y-10,5,cream);box(x-6,y+14,12,3,tint)}
  }
  for(const dx of [-6,3])box(divider+dx,37,4,15,q.wait?cream:'#957c9c')
  if(q.wait)glow(divider,44,24,'#ffdc7080')
  if(ui&&!done){
   panel(20,281,110,66,'#57436c')
   // Replay button. A large touch area extends to the canvas edges.
   for(let j=0;j<24;j++){
    const angle=(.79-j*.066)*PI
    box(73+12*cos(angle),303+10*sin(angle),4,4,cream)
   }
   for(let j=0;j<5;j++)box(61+j*2,298-j*2,3,j*4+3,cream)
   word(tr('Replay','回放'),74,330,18,94,cream)
   const panelColor=waiting?'#55374a':intro?'#3c345a':'#204858'
   panel(137,281,441,66,panelColor)
   const n=q.answered[0]<a?a-q.answered[0]:b-q.answered[1]
   const label=intro?q.wait?tr('Watch the pause','留意停顿'):tr('Watch the lights','看窗灯的节奏'):
    waiting?q.early?tr('Almost. Wait for the light','等灯亮了再敲'):tr('Pause','停一下'):
    tr('Tap '+names[n],n===1?'再敲一下':'点按 '+n+' 下')
   word(label,357,310,24,409,waiting?gold:intro?cream:mint)
   const progress=intro?clamp(q.age/length):waiting?clamp(q.age/pauseTime):lit/(a+b)
   box(167,331,380,5,ink);box(167,331,max(3,380*progress),5,waiting?gold:bright)
  }
  g.restore()
 }
 return {id:'knockBack',artScope:'stage',ownSet:true,noBurst:true,noRush:true,quiet:true,
  names:[''],waves:[18],goals:[1,2,3],tip,goal,facts,make,
  inspect:()=>stillFrame('play',1.4,true),cameo:(t,end=false)=>stillFrame(end?'finale':'intro',t,false)}
}
