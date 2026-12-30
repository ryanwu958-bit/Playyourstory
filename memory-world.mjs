// The Worker simulates this exact integrator. The player gets a fresh instance
// for each round, including the preview and replay. No controller, canvas,
// network or nondeterministic calls here. Positions are logical 600 x 360.
export function memoryWorld(score,acts=[],seed=0){
 const {min,max,abs,round,sin,PI}=Math
 const cap=(n,l=0,h=1)=>max(l,min(h,n)),lerp=(a,b,t)=>a+(b-a)*t
 const point=(x,y)=>({x,y})
 const {objects:props,beats,tone}=score,quiet=tone==='tender'
 const p=score.physics||{}
 const mass=({light:.76,regular:1,heavy:1.22})[p.mass]||1
 const resistance=({smooth:.82,normal:1,resistant:1.14})[p.surface]||1
 const energy=({soft:.78,natural:1,springy:1.13})[p.response]||1
 const text=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[’]/g,"'")
 const words=beats.map(b=>text(b.source)).join(' ')
 const item=i=>props[i]?.item
 const isPet=i=>['cat','dog'].includes(item(i))||/\b(?:pupp(?:y|ies)|kittens?|goose|geese|lapin|chien|gato|perro|chat)\b|猫|貓|小狗|鹅|鵝/u.test(text(props[i]?.source))
 const petIndex=props.findIndex((_,i)=>isPet(i))
 const hot=/\b(?:bbq|barbecu\w*|grill\w*|toast(?:ed|ing)?|cook\w*|flipp?\w*|crispy|crispiest|scorch\w*|burn(?:ed|t)?|baked?|baking|oven|griddle|skillet|broiler|stove(?:top)?|toaster|flames?|hob|fry|fried|pan|parrilla|asado|grill[ée]e?)\b|烤|烧|燒|煎|翻(?:面|了|过|過|转|轉|两次|兩次|一次|三次)|颠锅|顛鍋|脆|焦/u
 const meal=i=>/^(?:chicken|burger|pancake|steak|hotdog|waffle|shrimp|cookie|corn|cake|pizza|bread|toast|skewer|fish|egg|dumpling|bun|croissant)$/.test(item(i))||
  /\b(?:wings?|food|steaks?|nuggets?|pollo|poulet|cr[eê]pes?)\b|鸡|雞|牛排|肉串|饼|餅/u.test(text(props[i]?.source))
 const wet=i=>/^(?:coffee|lemonade|smoothie|boba|bottle|soup)$/.test(item(i))||
  /\b(?:tea|cocoa|hot chocolate|water|soup)\b|茶|汤|湯|水/u.test(text(props[i]?.source))
 const stealing=b=>/\b(?:steal\w*|stole|snuck|nicked|pilfered|secretly took|snatch\w*|sneak\w*|swip\w*|stolen|roba\w*|d[ée]rob\w*|vol[ée]\w*)\b|偷|顺走|順走|偷偷|抢走|搶走/u.test(text(b.source))
 const shielding=/\b(?:shelter\w*|wind\w*|breeze|gust\w*|rain\w*|snow\w*|waves?|blown?|storm\w*)\b|风|風|雨|雪|海浪/u.test(words)
 const windSeed=(seed%2?1:-1)*(shielding?.72:.09)
 const quietTide=score.backdrop==='transit'?.65:.12
 const isDish=i=>/\b(?:plates?|trays?|bowls?|pans?|dish(?:es)?|caps?|baskets?|hats?|platters?|assiettes?|platos?|bandejas?|bols?|cuencos?|plateaux?)\b|盘|盤|碗|锅|鍋|帽|筐/u.test(text(props[i]?.source))
 const matchNext=(b,n)=>n&&(b.subject===n.subject||b.subject===n.target||n.target<0&&isDish(n.subject))
 const kinds=beats.map((b,i)=>{
  const f=acts[i]||{},prev=beats[i-1]
  if(!quiet&&!f.circuit&&isPet(b.subject)&&b.effect==='leave'&&b.target>=0&&i>0&&
     (f.snatch||stealing(b)||/\b(?:ran|run|away|absconded|off|carried|fled|took|escaped)\b|叼|抢|搶|跑|溜/u.test(text(b.source))))return 'snatch'
  if(!quiet&&prev&&prev.control==='release'&&matchNext(prev,b)&&
    (b.control==='intercept'||['carry','steady'].includes(b.control)&&(isDish(b.subject)||isDish(b.target)))&&
    (b.effect==='meet'||b.effect==='settle'||b.effect==='give'))return 'catch'
  if(!quiet&&b.who!=='alone'&&!isPet(b.subject)&&stealing(b)&&!['stay','uncover','echo'].includes(b.control)&&
    !beats.slice(0,i).some(q=>stealing(q)&&q.who===b.who))return 'stealth'
  if(f.wear||item(b.subject)==='scarf'&&b.target<0&&/\b(?:wrap\w*|wore|drap\w*|tie\w*|tied|bundl\w*)\b|系上|围上|圍上|披/u.test(text(b.source)))return 'wrap'
  if(b.control==='uncover'&&!f.clean)return 'search'
  if(f.ceramic||f.shape||f.prepare||b.control==='trace'&&/\b(?:draw|drew|paint\w*|sketch\w*|wrote|writ\w*)\b|绘|画|畫|写|寫/u.test(text(b.source)))return 'draw'
  if(b.control==='echo')return 'rhythm'
  if(meal(b.subject)&&(hot.test(words)||f.grill)&&['steady','release','intercept','stay'].includes(b.control))return 'heat'
  if(b.control==='release')return 'projectile'
  if(wet(b.subject)||f.clean||f.pour||f.stir||b.effect==='spill'||/\b(?:poured|pouring|pours|spill(?:ed|s|ing)?|spilt)\b|倒入|泼|洒|灑/u.test(text(b.source)))return 'liquid'
  if(b.control==='steady'||['bike','skateboard','skate'].includes(item(b.subject)))return 'balance'
  if(shielding)return 'weather'
  return 'gesture'
 })
 const fresh=i=>({x:null,y:null,vx:0,vy:0,angle:0,heat:0,fill:wet(i)?1:0,mixed:0,portions:0,visible:true,carrier:-1,used:false,wearer:'',mark:null})
 const coreAt=p.centralBeat??Math.max(0,kinds.findIndex(k=>k!=='gesture'&&k!=='snatch'))
 const core=kinds[coreAt]==='gesture'?beats[coreAt]?.control:kinds[coreAt]
 const world={core,objects:props.map((_,i)=>fresh(i)),history:[],action:null,time:0,beat:-1,repeat:0,kinds,petIndex,
  start,tick,resolve,launch,forecast,reset}
 function reset(){
  world.history.length=world.time=0;world.beat=-1;world.repeat=0;world.action=null
  world.objects=props.map((_,i)=>fresh(i))
  return world
 }
 // Keep guide points, hit areas and rendering on the exact same curve.
 function pathLike(path,at){
  const steps=path.steps||6
  const trail=Array.from({length:steps+1},(_,j)=>at(j/steps))
  let length=0
  for(let j=1;j<=steps;j++)length+=Math.hypot(trail[j].x-trail[j-1].x,trail[j].y-trail[j-1].y)
  return {...path,at,steps,length:max(length,1),trail,start:at(0),end:at(1)}
 }
 function start(i,repeat,path){
  path={...path}
  const b=beats[i],f=acts[i]||{},kind=kinds[i]
  const prev=world.history.at(-1),subject=world.objects[b.subject],target=world.objects[b.target]
  const handoff=kind==='catch'&&prev?.landing
  const pursuit=kind==='snatch'&&prev
  const preceding=prev?.subject===b.subject||prev?.target===b.subject
  const special=f.circuit||f.expression||f.wear||f.shape||f.ceramic||f.prepare||kind==='rhythm'
  let start={...path.start},end={...path.end},landing=point(end.x,end.y)
  if(handoff){
   start={...prev.end}
   landing={...prev.landing}
   end=point(landing.x,246)
   path=pathLike(path,u=>point(lerp(start.x,end.x,u),lerp(start.y,end.y,u*u)))
  }else if(pursuit){
   const x=target?.used&&target.visible?target.x:prev.end.x,y=target?.used&&target.visible?target.y:prev.end.y
   start=point(cap(x,92,508),cap(y,151,252))
   const towards=start.x>300?-1:start.x<300?1:path.side||1
   end=point(towards>0?531:69,cap(247-(start.x-300)*.085,212,268))
   const speed=cap(abs(prev.vx||0)/440)
   path=pathLike(path,u=>point(lerp(start.x,end.x,u)+towards*(1+speed)*8*sin(PI*u),
    lerp(start.y,end.y,u)-(16+speed*12)*abs(sin(PI*u*3))))
   path.side=towards
  }else if(!special){
   const anchor=subject.used&&subject.x!=null&&preceding&&b.control!=='uncover'&&b.control!=='stay'
   if(anchor){
    const d=Math.hypot(end.x-subject.x,end.y-subject.y)
    if(d>88&&b.from!==b.to)start=point(cap(subject.x,81,519),cap(subject.y,94,256))
    else if(prev)start=point(cap(start.x+(prev.offset||0)*.23,96,504),start.y)
   }
   if(kind==='search'){
    if(target?.used&&target.x!=null)end=point(cap(target.x,160,440),cap(target.y,132,229))
    else if(subject.used&&!subject.visible)end=point(cap(subject.x,160,440),cap(subject.y,132,229))
   }
   const inherited=prev&&!repeat?cap(prev.offset||0,-115,115):0
   const drift=quiet?0:kind==='weather'?windSeed*21:kind==='balance'?8*energy:0
   if(kind!=='search'&&b.from!==b.to&&b.control!=='stay'&&b.target===-1&&prev)
    end.x=cap(end.x+inherited*.27,98,502)
   const base=path
   if(drift||start.x!==base.start.x||start.y!==base.start.y||end.x!==base.end.x||end.y!==base.end.y){
    const candidate=pathLike(base,u=>{
     const pt=base.at(u)
     return point(cap(pt.x+lerp(start.x-base.start.x,end.x-base.end.x,u)+sin(u*PI*2)*drift,70,530),
      cap(pt.y+lerp(start.y-base.start.y,end.y-base.end.y,u),83,270))
    })
    if(candidate.length>72||b.control==='uncover')path=candidate
   }
   start=path.start;end=path.end
  }
  const plate=point(300,259);plate.vx=0
  const rawX=prev?.end.x??start.x
  const vessel=world.objects[f.vesselIndex]
  const transferring=kind==='liquid'&&!f.clean&&!f.stir&&(f.pour||b.effect==='spill'||
   /\b(?:poured|pouring|pours|vers[ée]\w*|vert[íi]\w*|spilled|spilt)\b|倒入|倒进|倒進|泼|灑|洒/u.test(text(b.source)))
  const a={kind,path,start,end,transferring,vessel:f.vesselIndex,origin:{...start},landing,ball:{...start},plate,cover:{...end},active:false,
   heat:subject.heat,fill:transferring?0:vessel?.fill??subject.fill,level:subject.fill,progress:0,accuracy:0,miss:false,success:false,
   elapsed:0,petIndex,animal:point(rawX<300?480:120,251),glance:0,wind:0,sway:0,tilt:0,vx:0,offset:0,
   repeat,index:i,launched:false,subject:b.subject,target:b.target,pressing:false,finished:false,
   dishIndex:kind==='catch'?(b.subject===prev?.subject?b.target:b.subject):-1,
   foodIndex:kind==='catch'?prev?.subject:b.subject,
   tension:0,liquid:0,substance:mass}
  world.action=a;world.beat=i;world.repeat=repeat
  return a
 }
 // Time the flip around the center of its legal window. The first flip changes
 // the next takeoff, and the last one hands its apex to the catcher. Angular
 // speed, heat and the prior throw all contribute to the landing point.
 function forecast(charge,range=.18){
  const current=world.action
  return launch(charge,range,{...current,path:{...current.path}})
 }
 function launch(charge,range=.18,a=world.action){
  const b=beats[a.index],prev=world.history.at(-1)
  const handoff=a.repeat+1===b.count&&kinds[a.index+1]==='catch'
  const error=cap((charge-1)/max(range,.01),-1,1)
  const carry=prev?.subject===b.subject?prev.offset:0
  const offset=cap((error*149+carry*.31)*energy/Math.sqrt(mass)+a.wind*14,-179,179)
  a.launched=true;a.offset=offset;a.accuracy=1-abs(error)
  const X=a.start.x,Y=a.start.y
  if(a.kind==='heat')a.heat=cap(a.heat+.12+.08*(1-abs(error)))
  const isHeat=a.kind==='heat'
  a.landing=handoff?point(cap(300+offset,120,480),246):point(cap(a.end.x+offset*.22,90,510),a.end.y)
  const x=handoff?lerp(X,a.landing.x,.48):a.landing.x
  const y=handoff?cap(93+abs(error)*17,80,120):a.landing.y
  const height=handoff?0:cap((isHeat?84:62)+error*23,22,max(22,min(Y,y)-72))
  a.vx=(a.landing.x-X)/(handoff?1.9:.57)
  const flight=pathLike(a.path,u=>point(lerp(X,x,u),handoff?lerp(Y,y,1-(1-u)**2):lerp(Y,y,u)-4*height*u*(1-u)))
  Object.assign(a.path,flight)
  a.end={...flight.end}
  return a
 }
 function tick(dt,input={}){
  const a=world.action
  if(!a||a.finished||a.success||a.miss||!(dt>0))return a
  dt=min(.1,dt);a.elapsed+=dt;world.time+=dt
  const b=beats[a.index],soft=input.easy||input.instant||quiet
  const held=!!input.held,hasX=Number.isFinite(input.x),u=cap(input.progress||0),axis=cap(input.axis||0,-1,1)
  const t=world.time,goal=Number.isFinite(input.idealX)?input.idealX:a.path.at(u).x
  a.wind=windSeed*(.61*sin(1.92*t)+.39*sin(.69*t))
  a.sway=quietTide*sin(t*1.65)
  a.tilt=lerp(a.tilt,cap(((held&&hasX?input.x-goal:0)/54+axis*.65+a.wind*.42)*energy,-1,1),1-Math.exp(-dt*7/mass))
  a.tension=cap(Math.abs(a.tilt)+a.heat*.15)
  if(a.kind==='heat'){
   a.heat=cap(a.heat+dt*(held?.145:.056)/mass)
   a.animal.x=lerp(507,405,cap(.36*a.repeat+a.heat*.68))
   a.animal.y=248-4*Math.abs(sin(t*(2+4*a.heat)))
  }else if(a.kind==='catch'){
   if(!a.active&&(held||hasX||axis))a.active=true
   if(!a.active)return a
   const speed=(soft?1.98:1.49)*Math.sqrt(mass)
   a.progress=cap(a.progress+dt/speed)
   const pos=a.path.at(a.progress)
   a.ball.x=pos.x;a.ball.y=pos.y
   const plate=a.plate
   const target=hasX?cap((input.x-plate.x)*12,-510,510):axis*404
   plate.vx=lerp(plate.vx,target,1-Math.exp(-dt*15/resistance))
   plate.x=cap(plate.x+dt*plate.vx,84,516)
   a.animal.x=lerp(a.landing.x<300?477:123,plate.x+(plate.x<300?105:-105),a.progress*.83)
   a.animal.y=250-3*abs(sin(a.progress*10))
   if(a.progress>=1){
    const gap=abs(plate.x-a.landing.x),room=soft?77:52
    a.accuracy=cap(1-gap/(room*1.65))
    a.success=gap<=room;a.miss=!a.success
    a.end=point(plate.x,246);a.offset=plate.x-300;a.vx=plate.vx
   }
  }else if(a.kind==='snatch'){
   a.active=true
   a.progress=cap(a.elapsed/(input.instant?.62:1.83))
   a.animal=a.path.at(a.progress)
   if(a.progress>=1){a.success=true;a.accuracy=world.history.at(-1)?.accuracy??1}
  }else if(a.kind==='stealth'){
   // A visible turn comes before the danger window. Waiting always works.
   const cycle=(a.elapsed/(soft?3.2:2.55))%1
   a.glance=cap(min((cycle-.5)/.13,(1-cycle)/.13))
   a.active=true
   if(held&&a.glance>.8&&!soft){
    if(!a.pressing||!a.caught)a.strikes=(a.strikes||0)+1
    a.progress=max(0,a.progress-dt*.68);a.caught=true
   }else if(held){
    a.progress=cap(a.progress+dt/(soft?1.48:1.97));a.caught=false
   }else a.caught=false
   a.pressing=held
   if(a.progress>=1){a.success=true;a.accuracy=cap(1-(a.strikes||0)*.18)}
  }else if(a.kind==='liquid'){
   a.liquid=lerp(a.liquid,a.tilt+.21*sin(t*5),1-Math.exp(-8*dt))
   if(a.transferring){a.level=cap(1-u+(held?.03*sin(t*2):0));a.fill=1-a.level}
  }
  return a
 }
 function resolve(result={}){
  const a=world.action
  if(!a||a.finished)return a
  const b=beats[a.index],subject=world.objects[b.subject],target=world.objects[b.target]
  const accuracy=cap(Number.isFinite(result.accuracy)?result.accuracy:a.accuracy)
  const rawX=Number.isFinite(result.x)?result.x:a.end.x
  const dx=cap(rawX-a.end.x,-37,37)
  const x=a.end.x+(['carry','steady','uncover'].includes(b.control)&&!['catch','snatch'].includes(a.kind)?dx*.48:0)
  const y=a.end.y
  const vx=a.vx||dx*2.75
  const move=(o,carrier=-1)=>Object.assign(o,{x,y,vx,vy:0,visible:true,carrier,used:true})
  const performance=acts[a.index]||{},vessel=world.objects[a.vessel]
  move(subject,performance.stir?subject.carrier:-1)
  if(a.kind==='heat')subject.heat=a.heat
  // A spoon agitates the contents. Only a pour or a spill moves liquid.
  if(a.transferring){
   subject.fill=0
   if(target&&b.effect!=='spill')target.fill=cap(target.fill+.82+.18*accuracy)
  }else if(performance.stir&&vessel){
   vessel.mixed=cap(vessel.mixed+.65+.35*accuracy)
  }
  if(a.kind==='draw'&&target)target.mark=b.subject
  if(a.kind==='wrap')subject.wearer=acts[a.index]?.wearer||(b.who==='sender'?'recipient':'sender')
  if(performance.topping&&vessel){
   subject.carrier=a.vessel
   vessel.portions++
  }else if(a.kind==='catch'){
   const food=world.objects[a.foodIndex],dish=world.objects[a.dishIndex]
   if(dish)move(dish)
   if(food)move(food,a.dishIndex)
  }else if(a.kind==='snatch'&&target){
   const carried=world.objects.find(o=>o.carrier===b.target)
   const vessel=/\b(?:plates?|trays?|dish(?:es)?|pans?|bowls?|platters?|assiettes?|platos?|bandejas?|bols?|cuencos?|plateaux?)\b|盘|盤|碗|锅|鍋/u.test(text(b.source))
   if(carried&&!vessel)move(carried,b.subject)
   else{
    move(target,b.subject)
    if(carried)move(carried,b.target)
   }
  }else if(b.effect==='hide'||b.effect==='leave'){
   subject.visible=false
   if(b.effect==='hide'&&target)move(target)
  }else if((b.effect==='meet'||performance.plated)&&target){
   move(target)
   if(isDish(b.subject))target.carrier=b.subject
   else subject.carrier=b.target
  }
  a.finished=true;a.accuracy=accuracy
  world.history.push({index:a.index,repeat:a.repeat,kind:a.kind,subject:b.subject,target:b.target,accuracy,
   start:{...a.start},end:point(x,y),landing:{...a.landing},heat:subject.heat,vx,offset:a.offset||x-a.end.x})
  return a
 }
 return world
}
