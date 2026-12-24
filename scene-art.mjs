export function gameScenes(){
// Inside lantern(), so the same plan also plays without a network connection.
function directScene(p){
 if(p?.scene==='original'&&Number.isInteger(p.id))return venues[p.id]
 const a={station:10,platform:10,kitchen:8,arcade:11,park:5,beach:39,city:38,cafe:20,court:6,
  library:12,home:15,garden:13,cinema:55,mountain:19,school:18,sky:37,river:32,market:25,studio:21}
 if(p&&Object.hasOwn(a,p.scene))return a[p.scene]
}
// Cache only approved artwork, never a story, name or other form content.
// The map, receipt and finale use the same sprite as the playable stop.
const sceneStamps=new Map()
function paintSceneInk(ctx,key,x,y,size){
 const stamp=sceneStamps.get(key)
 if(!stamp)return false
 const previous=c
 c=ctx
 try{if(size>0)stamp.prop(x,y,size);return true}
 finally{c=previous}
}
function makeSceneInk(item,color,biscuit){
 const colors={green:'qgG',red:'hrR',blue:'sjB',pink:'upP',yellow:'yzo',brown:'edc',purple:'nfF',white:'win',orange:'yod'}
 const icons={frog:['🐸','qgG'],cookie:['🍪','edc'],fries:['','yzo'],ball:['🏀','yod'],star:['⭐','yzo'],bear:['🧸','edc'],flower:['🌷','hrR'],ring:['','yzo'],heart:['♥','hrR'],cup:['☕','wiu'],book:['','sjB'],cat:['🐈','edc'],dog:['🐶','ied'],icecream:['🍨','upP'],strawberry:['🍓','hrR'],ticket:['🎟','hrR'],gift:['🎁','tmM'],
  key:['🔑','yzo'],camera:['📷','jBC'],letter:['✉','hrR'],umbrella:['☂','hrR'],scarf:['🧣','hrR'],
  cake:['🎂','prR'],pizza:['🍕','yzo'],boba:['🧋','ied'],shell:['','upP'],phone:['','sjB'],shoes:['','qgG'],
  chocolate:['','edc'],glasses:['','nfF'],watch:['','yzo']}
 if(!Object.hasOwn(icons,item)||!Object.hasOwn(colors,color))return
 if(icons[item][0]&&!charmDesign(icons[item][0]))return
 const [symbol,src]=icons[item],dst=colors[color],base='#381b39',milk='#fff6dc',sun='#ffd064',ruby='#e74e65',pool='#43cfc7',plum='#713556'
 // Re-ink just the material, preserving eyes, outlines and highlights.
 function animal(x,y,s,kind,tints='edc',angle=0){
  const cat=kind==='cat',frog=kind==='frog',hi=charmInks[tints[0]],mid=charmInks[tints[1]],lo=charmInks[tints[2]]
  paperCuts('toy/'+kind+tints,x,y,s/64,74,74,37,37,(b,o,l,f)=>{
   const cheek=(x,y,r,q,k)=>{o(x,y,r+2,q+2,base);o(x,y,r,q,k)}
   if(frog){
    cheek(0,13,19,16,lo);o(0,14,15,13,milk)
    for(let d of [-1,1]){cheek(d*16,24,8,5,mid);o(d*16,22,5,1,hi)}
   }
   if(cat)for(const a of [-1,1]){
    f(base,27*a,1,26*a,-29,6*a,-16);f(mid,24*a,-1,24*a,-25,8*a,-13)
    f('#ff9289',21*a,-7,21*a,-20,12*a,-12)
   }
   const v=frog?-8:1
   cheek(0,v,25,20,lo);o(-1,v-3,24,17,mid);o(-4,v-12,13,5,hi)
   if(!frog){o(0,v+9,16,10,milk);o(0,v+5,12,7,milk)}
   for(let a of [-1,1]){
    if(frog){
     cheek(14*a,-21,9,9,mid);o(14*a,-19,9,10,mid);o(14*a,-21,7,7,milk)
    }else if(!cat){
     cheek(23*a,-9,7,13,lo);cheek(27*a,1,7,12,lo);o(25*a,-6,6,9,lo)
     o(25*a,-13,3,4,mid)
    }else{
     l(base,1,17*a,6,29*a,4);l(base,1,17*a,8,28*a,10)
    }
    const ex=(frog?14:10)*a,ey=frog?-21:-3
    o(ex,ey,3,4,base);b(ex-1,ey-3,2,2,'#fff')
    o(15*a,v+4,4,2,'#ff9992')
    if(frog){cheek(9*a,14,5,5,mid);b(9*a-2,14,1,3,lo)}
    else l(base,2,0,6,3*a,9,6*a,7)
   }
   if(frog)l(base,2,-6,-4,-3,-1,3,-1,6,-4)
   else{
    o(0,3,4,3,base);b(-1,1,3,1,'#efab92');o(0,11,3,4,ruby)
    b(-10,21,21,5,ruby);cheek(0,25,4,4,sun);b(-2,23,3,2,milk)
   }
  },angle)
 }
 function prop(x,y,s,angle=0){
  if(['dog','cat','frog'].includes(item))return animal(x,y,s,item,dst,angle)
  const art=symbol&&charmDesign(biscuit?'♥':symbol),ink=k=>charmInks[dst[src.indexOf(k)]||k]||base
  paperCuts('object/'+item+color+biscuit,x,y,s/64,74,74,37,37,(b,o,l,f)=>{
   if(!symbol){
    const hi=ink(src[0]),mid=ink(src[1]),lo=ink(src[2])
    if(item==='fries'){
     for(let j=-2;j<3;j++){
      let u=j*9,h=-28+(j===0?0:abs(j)*5)
      b(u-6,h-3,13,48,base);b(u-4,h,9,44,lo);b(u-4,h,7,40,mid);b(u-4,h,3,29,hi);b(u-4,h,7,3,milk)
     }
     f(base,-29,-9,0,-3,29,-9,23,29,-23,29);f(ruby,-25,-5,0,0,25,-5,20,26,-20,26)
     b(-19,21,39,5,'#ac2440');o(0,11,8,8,milk);b(-4,10,9,2,ruby);b(0,6,2,10,ruby)
    }else if(item==='ring'){
     for(let j=0;j<42;j++){const a=j*.15;for(const [r,k] of [[6,base],[4,mid],[2,hi]])o(round(20*cos(a)),round(8+20*sin(a)),r,r,k)}
     f(base,-18,-21,-10,-31,10,-31,18,-21,0,-4)
     f('#7ae7ff',-13,-21,-8,-28,8,-28,13,-21,0,-9);b(-10,-24,13,3,milk);b(-5,-28,3,10,milk)
    }else if(item==='shell'){
     for(let j=-3;j<=3;j++){
      const u=7*j,v=-20+j*j*2
      l(base,21,0,19,u,v)
      l(lo,16,0,19,u,v)
      l(mid,12,0,19,u,v)
      l(hi,5,j,14,u-1,v-4)
     }
     o(0,20,13,9,base);o(0,20,10,6,lo);o(0,18,8,4,hi)
    }else if(item==='phone'){
     b(-19,-32,38,64,base);b(-16,-29,32,58,lo);b(-16,-29,30,56,mid)
     b(-14,-22,28,42,base);b(-12,-20,24,37,hi);b(-5,-27,10,2,base)
     b(-3,21,6,4,milk);l(milk,3,-10,-11,-5,-16)
     f(ruby,-9,-4,-5,-8,0,-4,5,-8,9,-4,9,-1,0,8,-9,-1)
    }else if(item==='glasses'){
     b(-30,-12,60,7,base);b(-15,-6,30,6,base);b(-11,-5,22,3,mid)
     for(let j of [-15,15]){
      o(j,0,15,15,base);o(j,0,13,13,mid);o(j,0,10,10,lo);o(j,0,9,9,'#96e6ff')
      l(milk,3,j-6,1,j,-5);l(milk,2,j-4,6,j+4,-2)
     }
    }else if(item==='chocolate'){
     b(-23,-30,46,60,base);b(-20,-27,40,53,'#733230')
     for(let y=-25;y<=0;y+=13)for(let x=-18;x<=8;x+=13){
      b(x,y,11,11,'#a85438');b(x,y,10,2,'#ed9654');b(x,y,2,8,'#da7749')
     }
     f(base,-23,-4,0,3,23,-8,23,30,-23,30)
     f(milk,-20,-1,0,6,20,-4,20,26,-20,26)
     b(-20,7,40,20,lo);b(-20,7,40,16,mid);b(-18,9,31,2,hi)
     l(milk,4,-5,15,0,19,5,14)
    }else if(item==='watch'){
     b(-12,-32,24,64,base);b(-9,-30,18,60,mid);b(-8,-29,3,58,hi)
     b(20,-3,6,9,base);o(0,0,23,23,base);o(0,0,20,20,lo);o(-1,-1,19,19,mid);o(0,0,16,16,milk)
     for(let j=0;j<12;j++)o(13*cos(j*PI/6),13*sin(j*PI/6),1,1,lo)
     l(base,3,-7,-6,0,0,8,-9);o(0,0,2,2,ruby)
    }else if(item==='shoes'){
     for(let v of [-20,4]){
      f(base,-29,v,-10,v,3,v+7,21,v+8,30,v+15,30,v+21,-29,v+21)
      f(lo,-26,v+3,-11,v+3,3,v+10,21,v+11,26,v+16,-26,v+16)
      b(-26,v+16,53,3,milk);b(-26,v+4,12,10,mid);b(-24,v+5,3,6,hi)
      for(let j=0;j<3;j++)l(milk,2,6*j-9,v+2*j+4,6*j-12,v+2*j+9)
     }
    }else if(item==='book'){
     b(-24,-30,49,60,base);b(-21,-27,43,54,lo);b(-18,16,40,9,milk);b(-15,19,36,2,'#dbad89')
     b(-20,-26,41,40,mid);b(-16,-26,3,40,hi);b(-9,-18,25,12,hi);b(-5,-13,16,2,base);b(9,13,6,18,ruby)
    }
   }else{
    const {cols:w,rows:h,runs}=art,ox=floor(w/2),oy=floor(h/2)
    for(const [u,v,z,k] of runs)b(u-ox,v-oy,z,1,biscuit?ink(({h:'e',p:'e',r:'d',R:'c',D:'b'})[k]||k):ink(k))
    if(biscuit)for(const [x,y] of [[-12,-8],[10,-12],[4,6],[-6,1],[16,-4]]){o(x,y,3,3,'#642b2c');b(x-1,y-2,3,1,'#b65d3c')}
   }
  },angle)
 }
 return {prop,animal,symbol}
}
function directGame(g,m){
 const p=m?.plan,i=directScene(p)
 if(!g||i==null||p.id!=null&&p.id!==g.id)return g
 const {item,actor,mode}=p
 const claw=mode==='claw',guard=mode==='guard',basket=mode==='catch',aim=mode==='aim',train=claw&&p.scene==='station'
 const name=trimLabel(String(p.name||item),18),place=trimLabel(String(p.place||m.place||g.title),22)
 const petName=m.body?.match(/\b(?:dog|puppy|kitten|cat)(?: named)? ([A-Z][a-z]{1,14})\b/)?.[1]||m.body?.match(/\b([A-Z][a-z]{1,14})[,]? (?:our |the |my )(?:dog|puppy|kitten|cat)\b/)?.[1]
 const find=mode==='find',repair=mode==='repair',share=mode==='share'
 const biscuit=item==='cookie'&&/heart|心形|爱心/i.test(name+' '+m.body)
 const sceneInk='!'+item+'.'+p.color+(biscuit?'.heart':'')
 let stamp=sceneStamps.get(sceneInk)
 if(!stamp){
  stamp=makeSceneInk(item,p.color,biscuit)
  if(!stamp)return g
  sceneStamps.set(sceneInk,stamp)
 }
 const {prop,animal,symbol}=stamp
 const base='#381b39',milk='#fff6dc',sun='#ffd064',ruby='#e74e65',pool='#43cfc7',plum='#713556'
 const N=cap(round(+p.count||3),1,5),need=claw||find||share?1:repair?N>=4?6:4:N
 const thief=['cat','dog'].includes(actor)?actor:'hand'
 const number=need===1?'once':need+' times'
 const tip=find?'Drag the lens. Tap '+name+'.':repair?'Tap two pieces to swap them.':share?'Balance the plates. Tap Split.':
  claw?'Tap to drop the claw over '+name+'.':guard?'Tap the empty plate to dodge the '+thief+'.':basket?'Slide the basket under '+name+'.':'Tap to shoot when the ring lines up.'
 const goal=find?tip+' Follow the clues or move with the arrow keys and press Enter.':
  repair?'Rebuild '+name+' to match the picture on the left. '+tip+' You can also use arrows and Enter.':
  share?'One plate has a head start. Drag across '+name+' to balance the portions, then tap Split. Or use left, right and Enter.':
  claw?tip+(train?' Beat the last train! Miss it and try again.':' Aim for the glowing prize.'):guard?tip+' Save it '+number+'.':basket?tip+' Catch '+number+'.':'Launch '+name+' through the moving ring '+number+'.'
 function sign(t,count,sec){
  const w=sec==null?382:480,x=300-w/2
  rect(x,9,w,44,base,12);rect(x+3,12,w-6,37,sun,10);rect(x+5,14,w-10,33,plum,8)
  for(let dx of [12,w-12])dot(x+dx,30,2,milk)
  fitInk(place,x+126,31,209,20,milk)
  rect(x+239,20,2,22,'#ffdd9177')
  prop(x+266,31,32)
  fitInk(count+' / '+need,x+318,31,66,21,sun)
  if(sec!=null){rect(x+358,20,2,22,'#ffdd9177');fitInk('0:'+String(max(0,Math.ceil(sec))).padStart(2,'0'),x+410,31,77,21,sec<3?'#ff9a94':milk)}
 }
 function cameo(t){
  if(instant)t=0
  stage(g.id,t,i)
  const y=151+sin(t*2.3)*6
  glow(300,y,125,'#ffd260');stardust(300,y,t,23,97,76)
  dot(300,y,65,base);dot(300,y,61,sun);dot(300,y,56,plum)
  prop(300,y,104,.08*sin(t*3))
  for(let a of [-1,1]){
   oval(300+128*a,283,42,8,'#34193679')
   pilot(300+128*a,283,1.93,'cheer',-a,a>0)
   star(300+63*a,y-38,8+2*sin(t*4+a),milk)
  }
  rect(189,238,222,40,base,12);fitInk(name,300,258,200,22,milk)
  rect(166,19,268,37,plum,10);fitInk(place,300,37,243,20,sun)
 }
 const card={...g,plan:p,sceneInk,cameo,title:p.title||m.place||g.title,story:p.intro||g.story,ending:p.ending||g.ending}
 // A sequence is a small scripted adventure. Only these five controls
 // interpret model data. Every frame, input and transition runs locally.
 if(mode==='sequence'&&p.sequence){
  const {objective}=p.sequence
  const steps=p.sequence.steps.map((step,j)=>j?step:{...step,item:p.item,color:p.color,name:p.name})
  const controls={
   collect:'Pick the matching keepsake.',
   guide:'Tap the glowing stops in order, or drag through them.',
   time:'Tap when the object swings into the gold ring.',
   mend:'Tap two pieces to swap them.',
   share:'Drag the cut until both plates match. Tap Split.'
  }
  if(!Array.isArray(steps)||steps.length<2||steps.length>3||
    steps.some(k=>!k||typeof k.action!=='string'||typeof k.name!=='string'))return card
  const props=steps.map(k=>makeSceneInk(k.item,k.color,k.item==='cookie'&&/heart|心形|爱心/i.test(k.name+' '+m.body))?.prop)
  if(props.some(x=>!x)||steps.some(k=>!Object.hasOwn(controls,k.gesture)))return card
  const length=steps.length,tip=objective
  const goal=steps.map((k,j)=>(j+1)+'. '+k.action+' · '+controls[k.gesture]).join(' ')
  const timed=steps.some(k=>k.gesture==='time')
  function quest(api,auto=false){
   let j=0,step,art,verb,child,age=0,cleared=false,pause=0,focus=0,wrong=0,hint='',failures=0
   let path=[],node=0,swing=0,X=0,Y=0,caughtX=0,caughtY=0
   const say=s=>{if(hint!==s){hint=s;api.say(s)}}
   function check(x,y,s){
    line(x-7*s,y,x-2*s,y+5*s,base,3*s);line(x-2*s,y+5*s,x+8*s,y-6*s,base,3*s)
   }
   function banner(){
    rect(9,5,582,52,base,13);rect(12,8,576,46,plum,11)
    art(40,31,40)
    const chars=Array.from(step.action),lines=chars.length>28
    if(lines){
     const at=Math.ceil(chars.length/2),space=chars.lastIndexOf(' ',at+3)
     const b=space>=at-6?space:at
     fitInk(chars.slice(0,b).join(''),274,21,416,18,milk)
     fitInk(chars.slice(b).join('').trim(),274,41,416,18,milk)
    }else fitInk(step.action,274,31,416,21,milk)
    for(let k=0;k<length;k++){
     const x=565-(length-k-1)*31,done=k<j||k===j&&cleared
     dot(x,31,14,done?pool:k===j?sun:base)
     if(done)check(x,31,.85)
     else fitInk(k+1,x,31,21,18,k===j?base:milk)
    }
   }
   function begin(){
    step=steps[j];art=props[j];verb=step.gesture
    child=null;age=focus=wrong=failures=pause=node=0;cleared=false
    const instruction=verb==='collect'?'Tap '+step.name+'.':controls[verb]
    say(instruction)
    if(verb==='mend'||verb==='share'){
     const plan={...p,...step,sequence:null,mode:verb==='mend'?'repair':'share',count:2}
     child=directGame(g,{...m,plan}).build({...api,quest:true,auto,win:()=>finish(300,175)})
    }
    if(verb==='guide'){
     const k=(j%2?1:-1)
     path=[[80,182],[226,180+70*k],[376,180-66*k],[521,185]]
    }
   }
   function finish(x,y){
    if(cleared)return
    caughtX=x;caughtY=y;cleared=true;pause=0
    if(!child)api.fx(x,y,sun)
    if(j+1===length)api.win()
    else say(step.name+' ✓')
   }
   function miss(){wrong=.46;failures++}
   const rank=q=>(q+length-1)%length
   const center=q=>300+(q-(length-1)/2)*181
   const timedHit=()=>abs(X-300)<47+min(18,failures*5)
   function choose(q){
    if(rank(q)===j)finish(center(q),173)
    else{miss();say('Look for '+step.name+'.')}
   }
   function advance(){
    if(++node===path.length-1)finish(...path[node])
    else api.fx(...path[node],sun)
   }
   function tap(x,y){
    if(cleared)return
    if(child){child.tap(x,y);return}
    if(verb==='collect'){
     for(let q=0;q<length;q++)if(abs(x-center(q))<85&&y>=80&&y<=293)choose(focus=q)
    }else if(verb==='guide')move(x,y)
    else if(timedHit())finish(X,Y)
    else{miss();say('Watch for the gold glow.')}
   }
   function move(x,y){
    if(cleared)return
    if(child){child.move(x,y);return}
    if(verb==='guide'){
     const [A,B]=path[node+1]
     if(Math.hypot(x-A,y-B)<57)advance()
    }
   }
   function key(k){
    if(cleared)return false
    if(child)return child.key(k)
    if(verb==='collect'&&/^[123]$/.test(k)&&+k<=length)choose(focus=+k-1)
    else if(verb==='collect'&&['ArrowLeft','ArrowRight'].includes(k))focus=(focus+length+(k==='ArrowLeft'?-1:1))%length
    else if(k==='Enter'||k===' '){
     if(verb==='collect')choose(focus)
     else if(verb==='guide')advance()
     else tap(300,170)
    }else return false
    return true
   }
   function shelf(){
    for(let q=0;q<length;q++){
     const k=rank(q),x=center(q),glint=(auto&&age>1.32||failures||cleared)&&k===j
     const y=170+(instant?0:4*sin(age*2.9+q))
     const edge=glint?sun:focus===q?milk:'#dfa576'
     rect(x-79,87,158,203,base,23);rect(x-75,91,150,195,edge,20)
     rect(x-71,95,142,187,grad(95,282,'#64376b','#ce6173','#ffd288'),17)
     for(let d of [-1,1])star(x+d*55,119,6,edge)
     oval(x,224,54,9,'#6a314d72');glow(x,y,66,glint?'#ffde66':'#ffe9ad')
     props[k](x+(focus===q&&wrong&&!instant?6*sin(38*wrong):0),y,106)
     rect(x-69,243,138,37,base,10);fitInk(steps[k].name,x,261,129,19,milk)
     dot(x,90,19,base);dot(x,90,15,edge);fitInk(q+1,x,90,21,19,base)
     if(auto&&age>1.88&&k===j&&!cleared)choose(q)
    }
   }
   function route(){
    for(let q=1;q<path.length;q++){
     const [x,y]=path[q-1],[u,v]=path[q]
     line(x,y,u,v,base,12);line(x,y,u,v,q<=node?pool:'#aa6084',7)
     for(let h=1;h<8;h++)dot(mix(x,u,h/8),mix(y,v,h/8),2,milk)
    }
    for(let q=0;q<path.length;q++){
     const [x,y]=path[q],lit=q===node+1
     if(lit)glow(x,y,58,'#ffd05a')
     dot(x,y,27,base);dot(x,y,23,q<=node?pool:lit?sun:plum)
     if(lit)star(x,y,13+2*sin(age*5),milk)
     else if(q<node)check(x,y,1.28)
     else if(q>node)fitInk(q,x,y,24,20,milk)
    }
    const [x,y]=path[node]
    glow(x,y,51,'#ffbc38');art(x,y,84)
    for(const d of [-1,1]){
     const X=300+215*d
     oval(X,315,39,7,'#351d417a')
     pilot(X,310,1.45,cleared?'cheer':d>0?'idle':'throw',-d,d>0)
    }
    if(!cleared&&auto&&age>.83*(node+1))advance()
   }
   function pendulum(){
    if(!cleared){
     swing=instant?[-.8,-.42,0,0,.42,.8,.42,0,0,-.42][floor(age*2.6)%10]:sin(age*(1.84-.15*min(4,failures))-PI/2)
     X=300+swing*193;Y=232-94*swing*swing
    }
    const ready=timedHit()
    line(300,67,X,Y,base,9);line(300,67,X,Y,sun,4)
    dot(300,67,13,base);dot(300,67,8,sun)
    glow(300,232,95,ready?'#ffcc47':'#d55b9a')
    dot(300,232,59,base);dot(300,232,54,ready?sun:plum);dot(300,232,44,base)
    for(let q=0;q<12;q++)dot(300+49*cos(q*PI/6),232+49*sin(q*PI/6),3,milk)
    if(ready)for(let d of [-1,1])star(300+d*77,232,13,sun)
    art(X,Y,97,swing*.18)
    for(const d of [-1,1]){
     const x=300+d*189
     oval(x,292,37,7,'#351d417a');pilot(x,289,1.64,cleared?'cheer':'idle',-d,d>0)
    }
    if(auto&&age>1.7&&ready&&!cleared)finish(X,Y)
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    if(cleared){
     pause+=dt
     if(pause>.93&&j+1<length){j++;begin()}
    }else age+=dt
    wrong=max(0,wrong-dt)
    if(child)child.draw(t,dt)
    else if(verb==='collect')shelf()
    else if(verb==='guide')route()
    else pendulum()
    banner()
    if(!child){
     rect(150,307,300,40,base,10);rect(154,311,292,32,plum,7)
     fitInk(place,300,327,244,20,milk)
     for(const d of [-1,1])star(300+132*d,327,6,sun)
    }
    if(cleared&&!child)stardust(caughtX,caughtY,instant?0:t,19,64,53)
   }
   begin()
   return {tap,move,draw,key,solvedView:draw}
  }
  function preview(){
   let game,clock=0
   return (t,dt)=>{
    if(t<1.5&&!instant)return cameo(t)
    if(!game||clock>length*4.1){game=quest(gameAPI(),true);clock=0}
    stage(g.id,t,i)
    c.save();game.draw(clock,dt);c.restore();clock+=dt
   }
  }
  return {...card,tip,goal,timed,directed:true,preview,build:api=>quest(api)}
 }

 const calm=find||repair||share
 if(!claw&&!guard&&!basket&&!aim&&!calm)return card
 // Slower memories have no countdown. Each goal works with taps, a drag
 // (for the lens and the cut), or arrows followed by Enter.
 function puzzle(api,auto){
  let t=0,cue=0,won=false,winAge=0,held=-1
  const seed=Array.from(name+place).reduce((a,v,j)=>a+(j+1)*v.codePointAt(0),0)
  function win(a,b){
   if(won)return
   won=true;api.fx(a,b,sun);api.win()
  }
  function label(str,x,y,w,accent=milk){
   rect(x-w/2,y-17,w,34,base,9);fitInk(str,x,y,w-15,18,accent)
  }
  function rim(x,y,r,k){
   c.beginPath();c.arc(x,y,r,0,2*PI);c.strokeStyle=k;c.lineWidth=4;c.stroke()
  }

  // Find one lost keepsake. Its position and the nearby objects are fixed
  // for this stop, including the preview, replay and downloaded gift.
  const seat=seed%14,slot=seat<7?seat:seat+1
  const x0=j=>86+(j%5)*107,y0=j=>97+floor(j/5)*87
  let a=300,b=184
  const u=x0(slot),v=y0(slot),loot=['🧤','🔑','🌷','🎟','🐰','✉','📷','🧣','💎','🎀','🌙','🍓','☂','🎁','⭐'].filter(h=>h!==symbol)
  const near=()=>Math.hypot(a-u,b-v)
  function search(){
   const z=smooth(winAge/.55),r=115-N*6
   if(auto&&!instant&&!won){
    const s=smooth((t-1.55)/1.22)
    a=mix(300+191*sin(3*t),u,s);b=mix(184+75*sin(5*t),v,s)
    if(t>3.12)tap(u,v)
   }
   const shade=c.createRadialGradient(mix(a,300,z),mix(b,174,z),0,mix(a,300,z),mix(b,174,z),r+42)
   shade.addColorStop(0,'#ffdb5833');shade.addColorStop(.59,'#ffe7a731')
   shade.addColorStop(1,'#1b1339df');rect(0,0,600,360,shade)
   c.save()
   c.beginPath();c.arc(a,b,r,0,2*PI);c.clip()
   if(!won)for(let j=0;j<15;j++)if(j!==slot){
    const x=x0(j),y=y0(j)
    if(abs(a-x)<r+50&&abs(b-y)<r+50)pixelCharm(loot[(seed+j)%loot.length],x,y,75,t)
   }
   if(!won){
    glow(u,v,57,'#ffd340');prop(u,v,75,.06*sin(t*3))
   }
   c.restore()
   if(won){
    const x=mix(u,300,z),y=mix(v,174,z)
    glow(x,y,55+z*68,'#ffe563');prop(x,y,75+z*80)
    stardust(x,y,t,17,84,60)
   }else{
    line(a+.72*r,b+.72*r,a+r,b+r,base,19);line(a+.72*r,b+.72*r,a+r,b+r,sun,11)
    rim(a,b,r+3,base);rim(a,b,r,sun)
    const h=near()
    label(h<48?'Tap to pick up':h<110?'Very close':h<215?'Nearby':'Keep looking',300,327,186,h<110?sun:milk)
   }
  }

  // Each piece is a clipped region of the same illustration. Marks in the
  // corners help distinguish almost symmetrical halves of a ring or letter.
  const cols=N>=4?3:2,w=312/cols,h=118
  const tiles=Array.from({length:2*cols},(_,j)=>(j+1+seed%(2*cols-1))%(2*cols))
  let focus=0
  function swap(j){
   if(held===j){held=-1;api.say(tip);return}
   if(held<0){held=j;api.say('Tap another piece to swap.');return}
   const keep=tiles[held]
   tiles[held]=tiles[j];tiles[j]=keep
   held=-1
   if(tiles.every((k,x)=>k===x))win(385,194)
   else{
    if(tiles[j]===j)api.fx(228+(j%cols+.5)*w,133+floor(j/cols)*h,pool)
    api.say(tip)
   }
  }
  function picture(){
   rect(-156,-118,312,236,'#ffdbad')
   rect(-150,-112,300,224,'#9e4663')
   rect(-145,-107,290,214,grad(-107,107,'#563c7c','#db7393','#ffbc84'))
   dot(97,-66,23,sun)
   for(let j=0;j<12;j++)star(j%2?118-j:12*j-135,(j*49)%174-86,3+j%4,milk)
   prop(0,0,209)
  }
  function mend(){
   const gap=won?0:5
   if(auto&&t>cue+.44&&!won){
    cue=t;focus=held<0?tiles.findIndex((k,j)=>k!==j):tiles[held]
    swap(focus)
   }
   rect(35,99,163,139,base,9)
   at(116,168,.49,picture);label(name,116,264,177,sun)
   rect(218,64,332,256,base,9)
   for(let j=0;j<tiles.length;j++){
    let x=228+j%cols*w,y=74+floor(j/cols)*h,k=tiles[j]
    c.save();c.beginPath();c.rect(x+gap,y+gap,w-2*gap,h-2*gap);c.clip()
    at(x+156-k%cols*w,y+118-floor(k/cols)*h,1,picture)
    c.restore()
    if(won)continue
    const selected=j===held,correct=j===k
    c.strokeStyle=selected?sun:j===focus?milk:correct?pool:plum
    c.lineWidth=selected?6:3;c.strokeRect(x+4,y+4,w-8,h-8)
    dot(x+21,y+22,14,correct?pool:base);fitInk(k+1,x+21,y+22,23,18,correct?base:milk)
    if(selected)star(x+w-18,y+19,9,sun)
   }
  }

  // Two plates start with different portions. The cut previews both totals
  // before committing. The final animation parts the actual keepsake.
  const balance=[.31,.63,.39,.68][seed%4]
  let cut=balance>.5?.27:.73
  const close=()=>abs(cut-balance)<=.087-.007*N
  // Keep the hint in sync after a miss, including a drag past the midpoint.
  let missedCut=false
  function hintCut(){
   if(won||auto)return
   api.say(close()?'Even! Tap Split.':missedCut?'Move the cut a little '+(cut<balance?'right.':'left.'):tip)
  }
  function setCut(value){
   if(won)return
   cut=cap(value,.08,.92)
   hintCut()
  }
  function split(){
   if(auto&&!instant&&!won){
    cut=mix(balance>.5?.27:.73,balance,smooth((t-.75)/1.72))
    if(t>2.88)tap(300,314)
   }
   const z=smooth(winAge/.66),half=300+(cut-.5)*132
   rect(0,193,600,167,base);rect(0,197,600,163,'#d18574')
   for(let j=0;j<7;j++)rect(0,201+j*28,600,11,'#efb28e')
   oval(300,201,124,48,base);oval(300,198,119,45,milk)
   for(const d of [-1,1]){
    const x=300+d*207
    pilot(x,172,1.66,won?'cheer':'idle',-d,d>0)
    oval(x,199,75,27,base);oval(x,195,72,25,milk);oval(x,195,57,17,'#e6a98f')
    const starter=(balance-.5)*d>0
    if(starter)prop(x+28*d,177,54)
    const n=close()?50:round(50+56*(balance-cut)*d)
    rect(x-70,228,140,53,base,10);rect(x-65,264,130,11,plum,6)
    rect(x-65,264,n*1.3,11,close()?pool:sun,6)
    fitInk(n+'%',x,246,81,22,milk)
    const dest=x-(half-300)*.33-(starter?34:16)*d
    at(mix(300,dest,z),mix(150,187,z)-52*sin(z*PI),1-.61*z,()=>{
     c.save();c.beginPath();c.rect(half-300,-114,d*259,228);c.clip();prop(0,0,178);c.restore()
    })
   }
   if(won)return
   line(half,65,half,243,'#fff2d8dd',7)
   for(let j=0;j<18;j++)rect(half-2,66+j*10,5,7,base)
   dot(half,251,17,base);dot(half,251,13,sun)
   rect(206,291,188,53,base,12);rect(211,296,178,41,close()?pool:sun,9)
   fitInk('Split',300,315,151,22,base)
  }
  function move(x,y){
   if(won)return
   if(find){a=cap(x,56,544);b=cap(y,79,291)}
   else if(share&&y<284)setCut(.5+(x-300)/132)
  }
  function tap(x,y){
   if(won)return
   if(find){
    move(x,y)
    if(near()<51)win(u,v)
   }else if(repair){
    if(x>=228&&x<540&&y>=74&&y<310)swap(focus=floor((x-228)/w)+cols*floor((y-74)/h))
   }else if(y>=284&&abs(x-300)<103){
    if(close())win(300,162)
    else{missedCut=true;hintCut()}
   }else move(x,y)
  }
  function key(k){
   const dx=+(k==='ArrowRight')-(k==='ArrowLeft'),dy=+(k==='ArrowDown')-(k==='ArrowUp')
   if(dx||dy){
    if(find)move(a+dx*53,b+dy*44)
    if(share&&dx)setCut(cut+.05*dx)
    if(repair)focus=cap(focus+dx+cols*dy,0,tiles.length-1)
   }else if(k==='Enter'||k===' '){
    if(!won){if(repair)swap(focus);else if(find)tap(a,b);else tap(300,314)}
   }else return false
   return true
  }
  function draw(time,dt){
   if(!instant)t+=dt
   if(won)winAge=instant?1:winAge+dt
   if(find)search()
   else if(repair)mend()
   else split()
   if(!api.quest)sign(t,repair?tiles.filter((k,j)=>j===k).length:+won)
  }
  return {draw,move,tap,key,solvedView:draw}
 }

 function build(api,auto=false){
  if(calm)return puzzle(api,auto||!!api.auto)
  let age=0,n=0,done=false,clock=12,depart=0,drop=0,success=false,paused=0,errors=0
  let x=300,X=190,Y=80,lead=0,flash=0,left=true,flying=0
  const tx=386,reach=()=>min(62,40+errors*6)
  const slide=z=>x=cap(z,67,533)
  const plateX=()=>left?177:423
  function burst(a,b){
   n++;flash=.4;api.fx(a,b,sun)
   if(n>=need){done=true;api.win()}
   else api.say(n+' / '+need+' · '+tip)
  }
  function tap(a,b){
   if(done||paused>0||depart>0)return
   if(claw){
    if(drop)return
    success=abs(x-tx)<=reach();drop=.001;api.say(success?'Hold on tight…':'Almost! Try the glowing spot.')
   }else if(guard){
    if(flying>0)return
    if(abs(a-(600-plateX()))>110||b<133){api.say('Tap the empty plate.');return}
    flying=.001
   }else if(basket)slide(a)
   else if(!drop)drop=.001
  }
  function rails(a){
   // A three-car local train with lit windows and a striped destination board.
   at(630-1340*a*a,129,1,()=>{
    for(let j=0;j<3;j++){
     const u=212*j
     rect(u,0,215,60,base,7);rect(u+3,3,207,52,'#ffedd2',6)
     rect(u+3,37,207,9,ruby);rect(u+3,48,207,4,'#bb8190')
     for(let k=0;k<6;k++){
      const l=u+9+k*33
      rect(l,9,26,k===1?45:24,base,4)
      rect(l+2,11,22,20,k===1?'#608898':sun,3)
      if(k!==1)rect(l+4,12,18,7,milk)
      else rect(l+12,11,2,42,'#b2867a')
     }
     for(const d of [22,158]){rect(u+d,56,30,7,base);dot(u+d+7,60,4,plum);dot(u+d+23,60,4,plum)}
     if(!j){rect(1,10,8,24,base);dot(5,42,4,milk);glow(5,42,22,'#ffae59')}
    }
   })
  }
  function machine(t,dt,final){
   if(depart>0){
    depart+=dt
    if(depart>1.18){depart=0;clock=12;errors++;api.say('Another train! '+tip)}
   }else if(!drop&&!final){
    x=300+181*sin(age*(errors>1?1.25:1.72)-1.1)
    if(train&&(clock-=dt)<=0){depart=.01;api.say('It left! Another try…')}
    if(auto&&abs(x-tx)<21)tap(x,200)
   }
   if(drop&&!done){
    drop+=dt
    if(drop>1.05){if(success)burst(tx,146);else{drop=0;errors++;api.say(tip)}}
   }
   if(train){
    rails(final?min(1,paused/.84):depart)
    if(final||depart>0){
     c.save()
     c.translate(0,174*smooth((final?paused:depart)*3)*(final?1:smooth((1.18-depart)*3)))
    }
   }
   rect(77,67,446,249,base,19);rect(80,70,440,241,ruby,18)
   rect(88,84,424,204,base,9);rect(92,88,416,194,grad(88,282,'#3f2a60','#655fa6','#ffa690'))
   for(let j=0;j<26;j++){
    const a=106+(j*67)%382,b=108+(j*91)%156
    star(a,b,2+sin(t*2+j),'#f6d3e3')
   }
   for(let j=0;j<17;j++)dot(104+24.4*j,77,4,j%2===floor(t*3)%2?milk:sun)
   rect(95,93,410,5,pool);rect(95,99,410,3,base)
   const z=cap(drop/.5)-cap((drop-.55)/.5),h=115+z*103,held=success&&drop>.49
   for(let j=0;j<11;j++)pixelCharm(j%2?'🧸':'🐰',111+j*38,259+7*sin(j*2),49,t)
   for(let j=0;j<4;j++)pixelCharm(['🐈','♥','🐶','⭐'][j],151+j*70,241-8*(j%2),66,t)
   if(!held){glow(tx,237,60,'#ffe66f');star(tx+37,213,8,milk);prop(tx,238,69)}
   rect(x-5,100,10,h-99,base);rect(x-2,100,3,h-99,milk)
   if(!drop)for(let a=h+29;a<218;a+=11)dot(x,a,3,abs(x-tx)<reach()?sun:'#e1fefa80')
   if(held)prop(tx,h+21,69)
   const span=held?24:40,u=held?tx:x
   for(let d of [-1,1]){
    for(const [k,w] of [[base,11],[milk,5]]){
     line(x,h,u+span*d,h+12,k,w);line(u+span*d,h+12,u+(span-8)*d,h+32,k,w)
    }
   }
   dot(x,h,12,base);dot(x,h,8,sun);star(x,h,5,milk)
   rect(91,288,418,18,plum,6);for(let j=0;j<19;j++)dot(112+j*21,297,3,sun)
   rect(169,306,262,41,base,12);fitInk(name,300,326,240,22,milk);if(train&&(final||depart>0))c.restore()
  }
  function feast(t,dt,final){
   if(flying){
    flying+=dt
    if(flying>.39){flying=lead=0;left=!left;burst(plateX(),203)}
   }else if(!final){
    lead+=dt/(2.4-.16*n+errors*.4)
    if(auto&&lead>.58)tap(600-plateX(),246)
    if(lead>1.12){lead=0;errors++;api.say('Nearly gone! '+tip)}
   }
   const target=plateX(),other=600-target,z=cap(flying/.39),u=final?cap(paused/.7):cap(lead+z*.65)
   rect(0,181,600,179,base);rect(0,186,600,174,'#ffdbab')
   for(let j=0;j<17;j++){rect(j*38,186,19,174,'#ed715747');if(j<5)rect(0,193+38*j,600,19,'#e654604b')}
   for(let a of [177,423]){
    oval(a,266,104,42,'#862f4455');oval(a,251,98,40,base);oval(a,248,95,38,milk)
    oval(a,248,85,31,'#4ebabb');oval(a,248,81,28,milk);oval(a,245,71,21,'#f4ccae')
   }
   if(!final&&!flying){glow(other,230,65,'#fff6bd');star(other,233+6*sin(5*t),17,plum);star(other,231+6*sin(5*t),13,sun)}
   const lift=final?78*cap((u-.68)*3.1):0
   prop(mix(target,other,smooth(z)),221-71*sin(PI*z)-lift,94,.18*sin(PI*2*z))
   const yy=86+u*124-lift
   if(thief!=='hand'){
    animal(target-68,135+6*sin(t*4),91,thief,'edc',.1*sin(t*3))
    const who=petName
    if(who){rect(target-139,66,109,29,base,9);fitInk(who,target-84,80,93,18,sun)}
    if(final)heart(target-21,96,4,ruby)
   }
   const fur=thief==='dog'?'#d48d52':thief==='cat'?'#f7ad4f':'#ffc896'
   rect(target-23,59,46,yy-50,base,15);rect(target-19,63,38,yy-57,fur,13)
   for(let j=-1;j<=1;j++){dot(target+j*15,yy-abs(j)*5,14,base);dot(target+j*15,yy-abs(j)*5,11,fur)}
   oval(target,yy-10,24,17,fur)
   if(thief==='hand'){
    line(target+9,yy-15,target+26,yy-3,base,16)
    line(target+9,yy-15,target+26,yy-3,fur,10)
    for(let j=-1;j<2;j++)rect(target+j*15-5,yy-abs(j)*5-1,10,9,'#ffa2a2',4)
   }else{
    oval(target,yy-10,11,8,'#ffb5a4')
    for(let j=-1;j<2;j++)dot(target+j*14,yy+6-abs(j)*5,4,'#ffb5a4')
   }
   rect(target-25,yy-39,50,13,base,6);rect(target-22,yy-36,44,7,thief==='hand'?pool:ruby,5)
   rect(153,306,294,40,base,10);fitInk(name,300,326,262,22,milk)
  }
  function gather(t,dt,final){
   if(!final){
    Y+=dt*(126+n*13)/(1+.12*min(errors,5))
    const j=n+errors
    X=[156,430,218,478,112,340][j%6]+26*sin(j+Y*.018)
    if(auto)slide(mix(x,X,cap(dt*6)))
    if(Y>=277&&abs(x-X)<76){
     burst(X,Y);Y=80
    }else if(Y>364){errors++;Y=80;api.say('Try the next one. '+tip)}
   }
   if(!done){
    oval(X,341,27,4,'#51254799')
    for(let j=1;j<4;j++)if(Y>84+20*j)star(X+13*sin(t*4+j),Y-21*j,6-j,milk)
    glow(X,Y,62,'#ffd24b');prop(X,Y,65,.13*sin(t*3))
   }
   oval(x,343,72,8,'#30193696')
   at(x,294,1,()=>{
    oval(0,0,73,19,base);oval(0,0,66,14,plum)
    for(let j=0;j<n;j++)prop((j-(n-1)/2)*22,-10,48,(j-1)*.1)
    poly(base,-72,0,72,0,55,47,-55,47);poly('#bd604a',-68,4,68,4,52,43,-52,43)
    for(let j=0;j<3;j++)for(let k=-4;k<5;k++)rect(k*11-5+(j%2)*3,14+j*10,9,7,(k+j)%2?'#ffd68b':'#f8ac62',2)
    rect(-72,3,144,10,sun,4);rect(-70,4,140,3,milk)
    heart(0,24,4,ruby)
   })
   for(let d of [-1,1]){
    let u=x+d*89
    if(u>22&&u<578){dot(u,313,17,plum);poly(milk,u-5*d,305,u+6*d,313,u-5*d,321)}
   }
  }
  function throwIt(t,dt,final){
   if(!drop&&!final){
    X=300+183*sin(age*(1.5+.14*n)/(1+.12*min(errors,5))-1.1)
    if(auto&&abs(X-300)<24)tap(X,222)
   }
   const lit=abs(X-300)<reach(),u=cap(drop/.59)
   if(!final&&drop){
    drop+=dt
    if(drop>.59){
     drop=0
     if(lit)burst(X,117)
     else{errors++;api.say('Watch for gold. Tap a little earlier.')}
    }
   }
   for(let z=0;z<2;z++)for(let j=0;j<7;j++){
    const f=j/6
    line(X-40+f*80,119,X+(f-.5)*53+9*(z?1:-1),162,'#fff2e2c0',2)
   }
   line(X-22,163,X+22,163,milk,4)
   glow(X,115,82,lit?'#ffcd33':'#f76f97')
   oval(X,115,59,26,base);oval(X,115,55,22,lit?sun:ruby);oval(X,115,46,15,plum)
   for(let j=0;j<9;j++)dot(X+50*cos(PI*j/8),115+18*sin(PI*j/8),3,milk)
   for(let j=0;j<5;j++)dot(300,169+j*18,lit?5:3,lit?sun:milk)
   oval(300,333,86,11,'#2d1238ac')
   pilot(228,327,2,'throw',1)
   if(thief!=='hand')animal(382,302,68,thief)
   if(!done)prop(300,mix(277,115,u)-69*sin(PI*u),76-u*20,u*4.8)
   if(lit)for(let a of [-1,1])star(X+a*77,112,9,sun)
  }
  function draw(t,dt){
   if(done&&auto)paused+=dt;else if(done&&!paused)return
   if(instant&&auto)dt=0
   age+=dt
   if(instant)t=0
   if(claw)machine(t,dt,done)
   else if(guard)feast(t,dt,done)
   else if(basket)gather(t,dt,done)
   else throwIt(t,dt,done)
   sign(t,n,train?clock:null)
   if(flash>0){
    flash-=dt
    for(let a of [-1,1])star(300+a*(97+38*flash),30,12*cap(flash*4),sun)
   }
  }
  function key(k){
   if(basket&&(k==='ArrowLeft'||k==='ArrowRight'))slide(x+(k==='ArrowLeft'?-60:60))
   else if(!basket&&(k===' '||k==='Enter'))tap(600-plateX(),246)
   else return false
   return true
  }
  return {draw,tap,key,move:basket?slide:undefined,solvedView(t,dt){paused+=dt||.0001;draw(t,dt)}}
 }
 function preview(){
  let sim,clock=0
  return (t,dt)=>{
   if(t<1.7&&!instant)return cameo(t)
   if(!sim||clock>(claw?3.45:repair?6.5:5)){sim=build(gameAPI(),true);clock=0}
   stage(g.id,t,i)
   c.save();sim.draw(clock,dt);c.restore();clock+=dt
  }
 }
 return {...card,tip,goal,timed:!calm,directed:true,preview,build:api=>build(api)}
}

}
