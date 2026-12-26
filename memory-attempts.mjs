// A successful play can still end empty-handed. Only the writer decides
// what the characters took home. Points measure the player's timing.
export function rememberedAttempt(k,mode){
 if(k?.p?.edition!==2||k.p.chosenPlay||!['fish','claw'].includes(mode)||!k.prop)return null
 const words=String(k.memory||'').normalize('NFKC').slice(0,2800).toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ')
 const claw=mode==='claw'
 const place=claw?/\b(?:claw|crane|grabber) (?:game|machine)|\barcade\b|娃娃机|娃娃機|抓娃娃|夹娃娃|夾娃娃/:/\b(?:fishing|fish(?:ed)?|rod|angling|pond|canal|lake|pier|trout|bass)\b|[钓釣鱼魚]/
 if(!place.test(words)||/\b(?:pretended|wished|dreamed|imagined|if only|pretend|video game|thought we had|almost went home|in a dream)\b|做梦|做夢|假如|要是/.test(words))return null
 const endNo=claw?
  /\b(?:(?:went|came|walked|left|returned|headed)(?: back| home| away| the arcade){0,2} empty[ -]handed|(?:we|i|you) (?:never won|won nothing|couldn't win|didn't win|did not win|got nothing)|no (?:toy|prize) (?:came|fell) out)\b|空手而[归歸]|(?:始[终終]|最[后後]|[还還]是|怎么也|怎麼也|一次也|一个也|一個也)?[没沒](?:有)?(?:抓|[夹夾])(?:到|中)/.test(words):
  /\b(?:not (?:even )?(?:one|a single|a) (?:fish (?:bit|took|was caught)|bite)|no (?:fish (?:bit|took)|bites?)|nothing (?:bit|took the bait)|(?:never got|didn't get|did not get) (?:even )?(?:one|a single|a) bite|(?:the )?fish (?:never|didn't|did not|wouldn't) bite)\b|(?:一[条條]也|一[条條][鱼魚]也|一直|始[终終])?[没沒](?:有)?(?:一[条條])?[鱼魚]?(?:咬[钩鉤]|上[钩鉤])/.test(words)
 const good=words.split(/[.!?;。！？；,，]|\b(?:but|then|until)\b|但是|[后後][来來]/).filter(q=>!/\b(?:didn't|couldn't|never|did not|not|almost|nearly|wish|without|wanted|hoped|thought|no|tried|trying)\b|[没沒]|差[点點]|想[要抓夹夾]|不是|以[为為]/.test(q))
 const win=claw?good.some(q=>/\b(?:i|you|we|finally) (?:finally |actually |just )?(?:won(?! nothing)|got|grabbed|snagged|took home) (?:my |your |our |that |the |one |a |an |it\b)|\b(?:our|the) only prize\b|\b(?:that|which) (?:you|i|we) won\b|\b(?:you|i|we) won (?:for (?:you|me)|at the claw)\b|(?:抓|[夹夾])(?:中|到|出)[来來]?了/.test(q)):
  good.some(q=>/\b(?:caught|landed|pulled (?:up|in)|reeled in) (?:exactly |just |only )?(?:one|a single|1) (?:little |tiny |small |big |blue |green |silver |red ){0,2}(?:fish|trout|bass|carp)\b|[钓釣]到(?:了)?一[条條](?:小|大)?[鱼魚]/.test(q))
 if(endNo===win)return null
 if(!claw&&win&&!['fish','memento'].includes(k.item))return null
 if(claw&&win&&/\b(?:got|won|grabbed|picked up) (?:our |the |a |your |my |one )?(?:last |first |more )?(?:coin|chance|token|ticket|turn|photo|picture|quarter|ride|shot|drink|snack|game|round|match)\b/.test(words))return null
 // Avoid inventing a single result for a story with several prizes or
 // conflicting outcomes. One non-bite followed by a catch is not a dry day.
 if(/\b(?:another (?:one|fish|prize|toy)|(?:two|three|four|five|both|some|many|\d{1,2}) (?:little |stuffed |toy |big |small )?(?:prizes|toys|plushies|fish|catches|trout|bass)|(?:caught|won|got|landed) (?:two|three|four|both|a second|another)|second (?:prize|fish)|won again)\b|[两兩二三四五六七八九2-9][条條][鱼魚]|又(?:抓|[夹夾钓釣])到/.test(words))return null
 if(!claw&&endNo&&good.some(q=>/\b(?:caught|reeled in|a bite|hooked|landed (?:a|the|one))\b|[钓釣]到|有[鱼魚]咬/.test(q)))return null
 if(claw&&win&&good.some(q=>/\b(?:won (?:the (?:game|contest|race|tournament|jackpot|lottery)|a bet)|slipped back|fell back|went home without)\b/.test(q)))return null
 const drop=claw&&endNo&&/\b(?:slipped|dropped|fell|tumbled|slid) (?:back|out|off|into|down)|\blost (?:its|the) grip\b|(?:滑|掉|落)[下回出]|[松鬆]了/.test(words)
 const release=!claw&&win&&good.some(q=>/\b(?:let (?:it|the fish) (?:go|swim)|released (?:it|the fish)|put (?:it|the fish) back)\b|放[生回走]/.test(q))
 const facts={outcome:claw?win?'won':drop?'slipped':'empty':endNo?'no-bite':release?'released':'caught',
  lastPlace:!claw&&/\b(?:finished|came|placed) (?:dead |in )?last(?: place)?\b|倒数第一|倒數第一/.test(words),
  first:claw&&/\b(?:on (?:my|your|our|the) (?:very )?first (?:try|go|attempt)|first try)\b|第一次就/.test(words),
  lastCoin:claw&&/\blast (?:coin|token|quarter)\b|最[后後]一[枚个個]?[币幣]/.test(words),
  contest:!claw&&/\b(?:contest|competition|tournament)\b|比[赛賽]/.test(words),
  canal:!claw&&/\bcanal\b|运河|運河/.test(words)}
 const zh=k.zh||/[\u3400-\u9fff]/.test(words),tr=(en,cn)=>zh?cn:en
 const {abs,sin,cos,round,min,max,PI}=Math
 const clamp=(n,a=0,b=1)=>min(b,max(a,n)),mix=(a,b,x)=>a+(b-a)*x,ease=t=>clamp(t)**2*(3-2*clamp(t))
 const still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const seed=Array.from(words).reduce((s,x)=>Math.imul(31,s)+x.codePointAt(0)|0,33)>>>0
 const ink='#271c3c',peach='#ff9574',milk='#fff4ce',sun='#ffcd5c',mint='#72f1c3',rose='#de4962'
 function paintKit(){
  const g=k.context||c
  const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(round(x),round(y),round(w),round(h))}
  const grad=(y,h,...cols)=>{const l=g.createLinearGradient(0,y,0,y+h);cols.forEach((v,i)=>l.addColorStop(i/(cols.length-1),v));return l}
  const line=(pts,col,w=2,fill=false)=>{
   g.beginPath()
   for(let i=0;i<pts.length;i+=2)i?g.lineTo(round(pts[i]),round(pts[i+1])):g.moveTo(round(pts[i]),round(pts[i+1]))
   g.lineCap='round';g.lineJoin='round'
   if(fill){g.closePath();g.fillStyle=col;g.fill()}else{g.strokeStyle=col;g.lineWidth=w;g.stroke()}
  }
  const oval=(x,y,w,h,col,rim='',b=2)=>{
   g.beginPath();g.ellipse(round(x),round(y),w,h,0,0,2*PI);g.fillStyle=col;g.fill()
   if(rim){g.strokeStyle=rim;g.lineWidth=b;g.stroke()}
  }
  const card=(x,y,w,h,col,b=3,r=6)=>{
   const points=[x+r,y,x+w-r,y,x+w,y+r,x+w,y+h-r,x+w-r,y+h,x+r,y+h,x,y+h-r,x,y+r,x+r,y]
   line(points,col,1,true);if(b)line(points,ink,b)
  }
  const txt=(s,x,y,w,z=16,col=milk)=>{
   if(!s)return
   g.save();g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.font='900 '+z+'px system-ui, sans-serif';g.fillText(String(s),x,y,w);g.restore()
  }
  const star=(x,y,r,col)=>{rect(x-r,y-1,r*2,3,col);rect(x-1,y-r,3,2*r,col);rect(x-2,y-2,5,5,col)}
  return {g,rect,grad,line,oval,card,txt,star}
 }
 function crane(){
  const goalX=[221,278,357,426][seed%4]
  const tip=tr('Slide the claw over the star. Let go when the guide turns green. Tap again in the green band.', '拖动爪子对准星星，指示线变绿时松手。在绿色区再点一下。')
  const goal=tr('Drag to line up '+k.name+', then release. Tap as the grip meter crosses green. Use the arrows and Space on a keyboard. You score for aim and timing.',
   '拖动爪子对准'+k.name+'，松手后在指针进入绿色区时再点一下。键盘可用方向键和空格键。瞄准和时机决定分数。')
  const make=s=>{
   const help=clamp(s.assist||0,0,3),limit=23+3*help
   const zone=.13+.025*help,at=.4+(seed%9)/40
   let x=127,target=x,angle=0,spin=0,v=0,hold=false,phase='aim',flash=0,age=0,acc=1,meter=.04,coins=0
   const tipX=()=>x+sin(angle)*117
   function test(){
    if(!s.live||phase==='done')return
    if(phase==='aim'){
     hold=false
     if(abs(tipX()-goalX)>limit||abs(x-goalX)>limit||abs(v)>70){flash=.7;return}
     acc=abs(tipX()-goalX)/limit
     phase='grip';age=0;flash=0;v=0
    }else{
     const timing=abs(meter-at)/zone
     if(timing>1){flash=.5;return}
     phase='done';coins=1
     s.add(acc+timing<.7?520:acc+timing<1.3?350:190,190,134)
     s.finishWave()
    }
   }
   const steer=x=>{if(Number.isFinite(x))target=clamp(x,135,474)}
   return {
    tap(a){if(!s.live)return;if(phase==='aim'){hold=true;steer(a)}else test()},
    move(a){if(hold)steer(a)},up(){if(hold)test();hold=false},cancel(){hold=false},
    key(q){
     if(q===' '||q==='Enter')test()
     else if(q==='ArrowLeft'||q==='ArrowRight'){if(phase==='aim')steer(target+(q==='ArrowLeft'?-11:11))}
     else return false
     return true
    },
    bot(){
     if(s.age<.8||!s.live)return
     if(phase==='aim'){steer(goalX);if(s.age>2.8&&abs(tipX()-goalX)<3&&abs(v)<7)test()}
     else if(phase==='grip'&&age>1.65&&abs(meter-at)<.03)test()
    },
    step(dt){
     if(!s.live||!dt||phase==='done')return
     flash=max(0,flash-dt)
     if(phase==='aim'){
      const old=v
      v=clamp((target-x)*6,-310,310);x+=dt*v
      spin+=(-23*angle-3.6*spin)*dt-(v-old)*.0038
      angle=still?0:clamp(angle+spin*dt,-.58,.58)
     }else{
      age+=dt
      meter=.5-.46*cos(age*(still?1.5:2.08)*max(.75,1-.06*help))
     }
    },
    status(){return {phase,x,target,tipX:tipX(),goalX,aligned:abs(tipX()-goalX)<=limit&&abs(v)<=70&&abs(x-goalX)<=limit,
     meter,zone,at,coins,prizes:win?coins:0,outcome:facts.outcome}},
    finale:still?1.8:4.05,
    inspect(){draw(1.6,goalX,0,'grip',at,at,zone,0,0,true)},
    paint(t,dt,end){
     draw(t,x,angle,phase,meter,at,zone,end,flash,false,abs(tipX()-goalX)<=limit&&abs(x-goalX)<=limit&&abs(v)<=70)
    }
   }
  }
  function draw(t,cx,angle,phase,meter,at,zone,end=0,flash=0,review=false,aligned=false){
   const {g,rect,grad,line,oval,card,txt,star}=paintKit()
   g.save()
   const done=phase==='done',grip=phase==='grip',u=still?done?4:0:end,clock=still?0:t
   rect(0,0,600,360,grad(0,360,'#282447','#b44266','#502047'))
   if(k.stage?.complete&&k.stage.naturalWidth)g.drawImage(k.stage,0,0,600,360)
   else for(let j=0;j<17;j++){
    const x=j*39,y=74+(j*83)%148
    rect(x,y,38,225,'#351f4b');rect(x+6,y+8,27,39,j%2?'#b75b84':'#93689f')
    for(let r=0;r<3;r++)rect(x+6,y+61+17*r,27,3,'#fdb697')
   }
   rect(0,294,600,66,'#251935')
   for(let i=-5;i<=5;i++)line([300+i*43,294,300+i*89,360],'#623369',2)
   for(const y of [301,315,336])rect(0,y,600,2,'#73426d')
   // The lit rails and the two planes of glass frame one prize.
   card(55,15,490,329,grad(25,305,'#fc9273','#c33c68','#933356'),6,18)
   rect(65,42,7,265,'#ffbd90');rect(526,47,8,251,'#852953')
   card(75,56,450,227,'#3b2852',5,9)
   rect(82,65,436,210,grad(65,210,'#352455','#6754a2','#e88595'))
   for(let j=0;j<34;j++){
    const x=92+j*117%411,y=103+j*17%109
    if(j%6)rect(x,y,3,3,'#ffeec888')
    else star(x,y,3+sin(clock*3+j),'#ffe8c2')
   }
   for(let j=0;j<15;j++){
    const x=97+j*29,y=238-j*113%37
    oval(x,y,21,19,'#6b417e')
    oval(x,y,18,16,j%3===0?'#f28d9b':j%3===1?'#77c6c5':'#e3a567')
    oval(x-5,y-7,6,3,'#fff7d6a8')
   }
   rect(84,241,432,35,'#894470')
   for(let j=0;j<17;j++){
    const x=93+j*26
    oval(x,249+(j*3%7),17,15,j%2?'#ffc0ad':'#f4a7ae',ink,2)
   }
   card(88,222,74,53,ink,3);rect(90,223,70,6,'#efd995');rect(99,231,50,39,'#151730')
   line([116,249,125,256,134,249],milk,4)
   rect(84,76,430,14,ink);rect(84,79,430,4,'#bdcbe6')
   for(let i=0;i<16;i++)oval(91+28*i,65,5,5,(i+floorClock(clock))%3?sun:milk,ink,1)
   // Lower, close, lift, move across, and finally release at the chute
   // or over the heap. The slipping toy never reaches the exit.
   const lower=ease((u-.04)/.62),lift=ease((u-.83)/.91),travel=ease((u-1.7)/1.06)
   const lostAt=drop?1.38:.86,released=done&&u>=(win?2.78:lostAt)
   const x=done?mix(goalX,125,travel):grip?goalX:cx
   const y=122+84*(lower-lift),dx=phase==='aim'?sin(angle)*35:0
   const tx=x+dx,ty=y-5
   const held=done&&u>=.67&&!released&&(win||drop)
   const fall=win?clamp((u-2.78)/.53):drop?clamp((u-1.38)/.54):0
   const bob=sin(PI*clamp((u-1.92)/.36))
   let px=held?tx:goalX,py=held?ty+28:233
   if(released&&win){px=125;py=mix(145,251,fall*fall)}
   if(released&&drop){px=goalX+8*fall;py=mix(145+84*(1-ease(.55/.91)),233,fall*fall)-9*bob}
   oval(goalX,253,32,8,'#22163675')
   if(!done){
    const aim=grip?goalX:cx+sin(angle)*117,on=grip||aligned
    for(let i=1;i<=7;i++)oval(mix(tx,aim,i/7),ty+23+i*10,2.3,2.3,on?mint:milk)
    oval(goalX,232,42,41,'#feef9728',on?mint:sun,3)
    star(goalX+29,205,8,sun)
   }
   k.prop(px,py,released&&win?44:63,held?sin(3*u)*.11:drop?.15*fall:0,clock)
   card(x-26,75,52,22,peach,3)
   for(const a of [-13,13])oval(x+a,86,5,5,ink)
   line([x,96,tx,ty-7],ink,9);line([x,96,tx,ty-7],'#9eb8d3',4)
   const open=held?14:27
   for(const d of [-1,1]){
    const arm=[tx,ty-4,tx+d*(open+8),ty+11,tx+d*open,ty+32,tx+d*(open-5),ty+36]
    line(arm,ink,11);line(arm,'#d7ecf6',5);line([tx+d*(open+5),ty+10,tx+d*(open+1),ty+25],milk,2)
   }
   oval(tx,ty,12,12,ink);oval(tx,ty,8,8,held||grip||aligned?mint:rose)
   for(const x of [98,472])line([x+30,102,x-7,185,x+4,185,x+40,102],'#fffff01c',0,true)
   rect(80,280,439,3,'#f98e80')
   card(79,291,442,40,ink,3)
   if(grip){
    if(!review&&!done)txt(tr('Tap in green','进入绿色区时点一下'),300,287,175,13,ink)
    rect(101,306,394,10,'#914472');rect(101+394*(at-zone),303,788*zone,16,mint)
    rect(101+394*(at-.035),303,27,16,'#f9e488')
    const pointer=101+394*meter
    rect(pointer-6,298,12,26,ink);rect(pointer-3,298,6,26,milk)
   }else{
    const coin=facts.lastCoin?tr('Last coin','最后一枚币'):facts.first?tr('First try','第一次'):tr('1 coin','一枚币')
    if(!done){oval(106,311,12,12,sun,'#b34e36',3);rect(104,304,4,14,'#ffeebb')}
    if(!review){
     if(!done)txt(coin,172,312,104,16,sun)
     const cue=done?(released?(win?tr('One prize','拿到一个奖品'):drop?tr('It slipped back','又滑回去了'):tr('Empty-handed','空手而归')):''):
       aligned?tr('Release now','现在松手'):flash?tr('Wait for green','等待变绿'):tr('Aim for the star','对准星星')
     txt(cue,done?300:372,312,done?375:249,19,aligned?mint:milk)
    }
   }
   g.restore()
  }
  return {id:'oneCoin',make,tip,goal,facts,names:[''],ownSet:true,showHeader:true,noRush:true,noBurst:true,waves:[33],goals:[170,355,500],
   cameo(t,end=false){draw(0,148,0,end?'done':'aim',0,.5,.1,end?max(.1,t*1.68):0,0,true)}}
 }
 function floorClock(t){return Math.floor(t*4)}
 if(claw)return crane()
 return river()
 function river(){
  const tip=tr('Tap when the cast reaches the ring. Drag the float against the current to keep it inside.',
    '等抛竿标记进入圆圈时轻点。逆着水流拖动浮标，留在圈内。')
  const goal=tr('Tap or press Space to cast. Drag left and right, tap the water, or use the arrow keys. Fill the ring by keeping the float inside. Your stars depend on casting accuracy.',
    '轻点或按空格抛竿。左右拖动、点击水面或按方向键，把浮标保持在圆圈里。蓄满圆圈。抛竿准度决定星星数。')
  const N=win?1:3,phase0=seed%9*.49
  const centers=[[335,499,392],[483,335,458],[390,488,325]][seed%3]
  function make(s){
   let phase='cast',age=0,x=260,cast=0,gain=0,aim=0,desired=260,active=false,held=false,steered=false,flash=0
   const need=win?7:3.1
   const hlp=clamp(s.assist||0,0,3),r=(win?43:35)+5*hlp+(still?5:0)
   const target=()=>centers[min(N-1,cast)]+(phase==='drift'&&!still?sin(age*(win?1.28:.94)+phase0)*24:0)
   const direction=()=>cos(phase0+age*.9+cast)>=0?1:-1
   function launch(){
    if(!s.live||phase!=='cast')return
    const err=abs(x-target())/r
    if(err>1){flash=.47;return}
    aim+=err/N
    phase='arc';age=0;desired=x;flash=0;active=false;held=false
   }
   function steer(a){
    if(!s.live||phase!=='drift'||!Number.isFinite(a))return
    desired=clamp(a,248,556);active=true
   }
   return {
    tap(a){if(phase==='cast')launch();else if(phase==='drift'){held=true;steer(a)}},
    move(a){if(held)steer(a)},up(){held=false},cancel(){held=false;active=false;desired=x},
    key(q){
     if(q===' '||q==='Enter')launch()
     else if(q==='ArrowLeft'||q==='ArrowRight')steer(x+(q==='ArrowRight'?27:-27))
     else return false
     return true
    },
    bot(){
     if(phase==='cast'&&age>1.1&&abs(x-target())<r*.2)launch()
     else if(phase==='drift'&&age>.3)steer(target())
    },
    step(dt){
     if(!s.live||!dt||phase==='done')return
     age+=dt;flash=max(0,flash-dt)
     if(phase==='cast')x=400-151*cos(age*(still?.89:1.24)*(1-.08*hlp))
     else if(phase==='arc'&&age>(still?.25:.84)){phase='drift';age=0;desired=x}
     else if(phase==='drift'){
      const current=direction()*(still?25:44)*(1-.12*hlp)
      let change=0
      if(active){
       change=clamp((desired-x)*9,-285,285)
       if(!held&&abs(desired-x)<8)active=false
      }
      x=clamp(x+dt*(change+current),242,560)
      // An unattended float passes through. Staying inside takes control.
      const distance=abs(x-target())
      if(active||change)steered=true
      if(distance<=r&&steered)gain+=dt
      else if(distance>r)gain=max(0,gain-dt*.15)
      if(gain>=need){
       steered=false;cast++;gain=0;age=0;active=false;held=false
       const final=cast===N
       // Wait for the last cast so points never finish a partial story.
       if(!final){s.note(x,214,tr('Steady','稳住了'),mint);phase='rest'}
       else{phase='done';s.add(aim<.33?550:aim<.7?390:210,185,108);s.finishWave()}
      }
     }else if(phase==='rest'&&age>.82){phase='cast';x=249;age=0}
    },
    status(){return {phase,cast,x,target:target(),radius:r,current:direction(),progress:gain/need,landed:win&&phase==='done'?1:0,
     released:release&&phase==='done',bites:win&&phase==='done'?1:0,outcome:facts.outcome}},
    finale:still?1.7:win?4.5:3.4,
    inspect(){draw(1,centers[0]+9,'drift',0,centers[0],r,.68,0,0,0,1,true)},
    paint(t,dt,end=0){draw(t,x,phase,cast,target(),r,gain/need,age,end,flash,direction(),false)}
   }
  }
  function draw(t,x,phase,cast,cx,r,fill,age,end,flash,flow,review){
   const {g,oval,rect,grad,line,card,txt,star}=paintKit()
   g.save()
   const done=phase==='done',u=done?still?5:end:0,noBite=endNo,clock=still?0:t
   const dusk=/\b(?:sunset|dusk|evening|evenfall)\b|黄昏|傍晚/.test(words)
   rect(0,0,600,360,grad(0,207,dusk?'#705791':'#75badd',dusk?'#f19b84':'#b7eada','#ffe3a4'))
   if(k.stage?.complete&&k.stage.naturalWidth)g.drawImage(k.stage,0,0,600,360)
   else{
    oval(435,98,27,27,'#fff5bd')
    for(let i=0;i<14;i++){
     const y=27+i*37%82,x=(i*79+clock*1.8)%700-64
     rect(x,y,78-i*4,4,'#fffbea6b');rect(x+6,y-4,31,4,'#fffbea89')
    }
    for(let j=0;j<22;j++){
     const x=j*32-15,y=142+sin(j*1.43)*13+cos(j*.54)*17
     oval(x,y+47,52,48,'#779996')
     oval(x,y+53,58,43,'#587a7c')
    }
    if(facts.canal){
     for(let j=0;j<17;j++){
      const x=j*39-10,h=42+j*47%47,y=192-h
      rect(x,y,41,h,ink);rect(x+2,y+2,37,h-2,['#bd7360','#db966e','#a06358'][j%3])
      line([x-4,y+4,x+21,y-17,x+45,y+4],ink,1,true)
      for(let b=0;b<2;b++)for(let a=0;a<2;a++){
       rect(x+8+a*16,y+10+b*19,9,13,'#4a4163')
       rect(x+10+a*16,y+11+b*19,5,7,b===j%2?'#ffeab4':'#97bcbd')
      }
     }
     // Break up the roofline with a chimney, two trees and a low bridge.
     for(const x of [89,258,482]){
      rect(x,107,9,51,ink);rect(x-2,104,13,5,'#86505c')
     }
     for(const x of [23,320,536]){
      rect(x-4,140,8,54,ink)
      for(let i=0;i<4;i++)oval(x+(i%2?8:-8),143-i*8,16,19,['#23625b','#277365','#388878','#589969'][i])
     }
     rect(0,174,600,25,'#503755');rect(0,175,600,5,'#ecb681')
     for(let i=0;i<31;i++)rect(i*21,182,17,6,'#9f645a')
     for(let i=0;i<3;i++){
      const x=315+i*66
      oval(x,194,44,40,'#634253',ink,3);oval(x,197,27,31,'#302646')
      rect(x-35,142,3,18,ink)
     }
     rect(274,153,216,12,'#985554');rect(274,152,216,3,'#ffdaa4')
     rect(274,142,216,3,'#422940')
    }else{
     for(let i=0;i<27;i++){
      const x=i*24,y=135+i*41%42
      rect(x-3,y+18,6,68,'#6c4543')
      for(let j=0;j<4;j++){
       rect(x-12-j*3,y+8*j,26+j*6,16,j>1?'#397571':'#4f9479')
       rect(x-7-j*3,y+6*j,14+j*4,4,'#94ba74')
      }
     }
     rect(0,187,600,10,'#305f62');rect(0,188,600,3,'#d7bd78')
    }
   }
   rect(0,196,600,164,grad(196,164,'#79b8af','#4a93a6','#28668e','#24486f'))
   for(let i=0;i<96;i++){
    const x=(i*53+clock*(6+i%7))%637-30,y=200+i*37%121
    rect(x,y,5+i%20,2,i%2?'#bffce466':'#19396e50')
   }
   for(let i=0;i<14;i++)rect(400+sin(clock*1.6+i)*13+i,200+6*i,70-4*i,3,'#fff4b07d')
   if(!facts.canal)for(const sign of [-1,1])for(let j=0;j<6;j++){
    const x=(sign===-1?5:595)-j*12*sign,y=324+j*13%39
    line([x,y,x+sign*6,y-30,x+sign*5,y-57+j*5],'#1e4251',5)
    line([x,y,x-11*sign,y-20,x-15*sign,y-28],'#6fbb77',3)
    if(j%2===0)rect(x+sign*5-4,y-64+j*5,7,22,'#ad5749')
   }
   for(let i=0;i<3;i++){
    const ax=i*72+14
    rect(ax,236,20,124,ink);rect(ax+4,235,9,125,'#854552');rect(ax+4,235,3,122,'#b47958')
   }
   rect(0,222,199,25,ink);rect(0,225,195,17,'#ae5e4b');rect(0,224,195,5,'#f2a76b')
   for(let j=0;j<5;j++){rect(38*j,224,2,18,ink);rect(38*j+7,231,4,3,ink);rect(38*j+13,238,17,2,'#713747')}
   if(facts.contest){
    const p=[0,58,153,85,300,109,449,89,600,64]
    line(p,ink,2)
    for(let j=0;j<4;j++)for(let n=0;n<5;n++){
     const q=(n+.5)/5,x=mix(p[j*2],p[j*2+2],q),y=mix(p[j*2+1],p[j*2+3],q)
     line([x-8,y,x+9,y,x+4*sin(j+clock*2),y+14],[sun,rose,milk,'#50bead'][(j*5+n)%4],0,true)
    }
   }
   const launch=phase==='arc'?ease(age/.81):1
   const dip=win&&done?ease(u/.46):0,out=done?ease((u-(win?.5:.14))/(win?1.03:1.58)):0
   const bx=mix(197,mix(x,208,out),launch),by=mix(166,245,launch)-95*sin(launch*PI)+14*dip-103*out
   const tx=203+20*dip-29*out,ty=137+28*dip-46*out
   const fisher=/\b(?:i (?:caught|reeled|landed|fished)|my rod)\b|我[钓釣]/.test(words)
   if(typeof pilot==='function'){
    pilot(65,224,1.42,'idle',1,!fisher);pilot(132,225,1.62,dip>.5&&out<.9?'heave':'idle',1,fisher)
   }
   line([139,202,tx-10,ty+8,tx,ty],ink,7);line([139,202,tx-10,ty+8,tx,ty],'#efb76c',3)
   oval(150,194,7,7,'#97bcbe',ink,3)
   const casting=phase==='cast',rest=phase==='rest',inside=abs(cx-x)<=r
   if(!casting&&!rest){
    const sag=phase==='arc'?0:17-8*dip
    g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo((tx+bx)/2,(ty+by)/2+sag,bx,by);g.lineWidth=2;g.strokeStyle='#fffde8';g.stroke()
    if(!done||out<.26)oval(bx,249,18+5*sin(clock*4),4,'#bfeedd40',milk,1.5)
    rect(bx-2,by-17,4,27,ink)
    oval(bx,by-3,8,10,rose,ink,2.5);rect(bx-7,by-5,14,4,milk)
   }else line([tx,ty,208,180],milk,1.6)
   if(!done&&!rest){
    const col=inside?mint:milk
    oval(cx,249,r,14,'#efdc8360',ink,6);oval(cx,249,r,14,'#efdc8333',col,3)
    if(casting){
     line([x-9,225,x+9,225,x,239,x-9,225],ink,7)
     line([x-9,225,x+9,225,x,239],flash?peach:inside?mint:sun,0,true)
    }
    if(phase==='drift'){
     card(cx-51,277,102,12,ink,1,4);rect(cx-47,280,94*fill,6,mint)
     for(let j=0;j<3;j++){
      const x=cx+(j-1)*16+4*sin(clock*3)*flow
      line([x-4*flow,218,x+4*flow,224,x-4*flow,230],ink,7)
      line([x-4*flow,218,x+4*flow,224,x-4*flow,230],sun,3)
     }
    }
   }
   if(win&&done&&u>.23){
    const back=release?ease((u-1.84)/1.01):0,swim=release?ease((u-2.85)/1.5):0
    const fx=mix(bx,309,back)+swim*239,fy=by+24+66*back+swim*32
    if(back<.96||swim<1){
     g.save();g.globalAlpha=1-.76*swim
     k.prop(fx,fy,48-15*swim,mix(.7,0,back)+sin(clock*6)*.08,clock);g.restore()
    }
    if(back>.8&&swim<1)oval(310,249,15+33*swim,4+6*swim,'#fff7e529',milk,2)
   }
   card(114,306,372,42,'#1d2741',2)
   if(!review){
    const cue=done&&facts.contest&&facts.lastPlace&&u>1.62?tr('Last place','最后一名'):casting?tr('Cast in the ring','对准圆圈再抛竿'):phase==='drift'?tr('Keep the float inside','让浮标留在圈里'):rest||done&&noBite?tr('No bites','没有鱼咬钩'):
      done?release&&u>2.4?tr('Back in the water','放回水里'):tr('One fish','一条鱼'):tr('Casting…','抛竿中…')
    txt(cue,265,328,259,18,inside?mint:milk)
   }
   for(let j=0;j<N;j++){
    const x=413+j*23
    oval(x,327,8,8,j<cast?mint:ink,'#8eb9b4',2)
    if(j===cast&&!done)star(x,327,4,sun)
   }
   g.restore()
  }
  return {id:'riverCast',make,tip,goal,facts,names:[''],ownSet:true,showHeader:true,noRush:true,noBurst:true,waves:[win?29:44],goals:[195,365,520],
   cameo(t,end=false){draw(t,centers[0],end?'done':'cast',end?N:0,centers[0],38,0,1,end?max(.1,t*1.8):0,0,1,true)}}
 }
}
