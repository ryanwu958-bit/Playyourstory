// Responsive arcade surface. All logic uses a 360 x 270 board.
function arcade(kind,preview=null){
 const demo=!!preview
 const entry=demo?themes[+preview.dataset.theme]:current()
 const alternate=entry[2]!==kind
 const panel=demo?{querySelector:()=>({})}:P
 const info=sceneInfo(kind),label=info[0],palette=shelves[family[kind]],icon=entry[1],r=demo?+preview.dataset.theme:seed()
 if(!demo)game(kind==='slideTin'&&entry[0]!=='Cookies'?entry[0]+' slide':label,info.at(-1),'<canvas aria-label="'+label+'" id=stage width=720 height=540 tabindex=0></canvas><div id=controls></div>')
 if(!demo)P.classList.add('arcade')
 const b=preview||$('stage'),a=b.getContext('2d'),bar=demo?null:$('controls'),id=demo?-1:token
 const cream='#fff0c3',rose='#ff849e',mint='#83f3da',sun='#ffca6d',ink='#191632',lav='#cbb3f5'
 a.scale(2,2)
 let won=false,t=0,tick=()=>{},down=()=>{},move=()=>{},up=()=>{},key=()=>{},last=0,drag=false
 let rand=r||5
 function rnd(){rand=(Math.imul(rand,1664525)+1013904223)>>>0;return rand/4294967296}
 const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),range=n=>Array.from({length:n},(_,i)=>i)
 function rect(x,y,w,h,c,r=0){a.fillStyle=c;a.beginPath();a.roundRect(x,y,w,h,r);a.fill()}
 function disk(x,y,r,c){a.fillStyle=c;a.beginPath();a.arc(x,y,r,0,Math.PI*2);a.fill()}
 function line(x,y,u,v,c,w=2){a.strokeStyle=c;a.lineWidth=w;a.lineCap='round';a.beginPath();a.moveTo(x,y);a.lineTo(u,v);a.stroke()}
 function text(s,x,y,n=18,c=cream){a.font='bold '+n+'px system-ui';a.textAlign='center';a.textBaseline='middle';a.fillStyle=c;a.fillText(s,x,y)}
 function glow(x,y,c,size=12){a.save();a.shadowBlur=22;a.shadowColor=c;disk(x,y,size,c);a.restore()}
 function status(s){if(!demo&&!won&&$('status').textContent!==s)$('status').textContent=s}
 function ctl(s,fn){if(demo)return {};let e=document.createElement('button');e.textContent=s;e.onclick=()=>{if(!won&&token===id){cast=t;fn()}};bar.append(e);return e}
 function win(){if(won)return;status('✦  Complete  ✦');won=true;note(84);later(()=>memory(level),660)}
 function xy(e){let z=b.getBoundingClientRect();return [(e.clientX-z.left)*360/z.width,(e.clientY-z.top)*270/z.height/scale]}
 if(!demo){
 b.onpointerdown=e=>{if(won)return;b.setPointerCapture(e.pointerId);drag=true;walkTo(...xy(e));down(...xy(e))}
 b.onpointermove=e=>{if(!won){if(drag)walkTo(...xy(e));move(...xy(e),drag)}}
 b.onpointercancel=b.onpointerup=e=>{if(drag&&!won)up(...xy(e));drag=false}
 task=k=>{if(!won)key(k)}
 }
 const free='stack aim catch arc melody tune rhythm rally glide pick pour'.split(' ').includes(kind)
 const field='slideTin rescue maze path match trace railway'.split(' ').includes(kind)
 const scale=free||field?1:.795
 let tx=180,ty=110,px=180,py=245,facing=1,cast=-10,acting=0,walking=false,relaxed=!demo&&typeof gentle!=='undefined'&&gentle
 function walkTo(x,y){if(Math.abs(px-x)>1)facing=x>px?1:-1;tx=clamp(x,12,348);ty=y;cast=t}
 function hero(x,y,size=1.7,run=walking,action=acting,face=facing){aviator(a,x,y,size,t,run,face,action)}
 function approach(dt,x,y){
  if(Math.abs(x-px)>1)facing=x>px?1:-1
  px+=(x-px)*Math.min(1,dt*17);py+=(y-py)*Math.min(1,dt*17)
  walking=Math.hypot(px-x,py-y)>2
 }
 function sparks(x,y,d,c=sun){
  if(d<0||d>.46)return
  for(let i=0;i<9;i++){let u=x+Math.cos(i*2.4)*d*74,v=y+Math.sin(i*2.4)*d*75+50*d*d;rect(u,v,4-d*8,4-d*8,i%2?c:cream)}
 }
 // The pilot moves to the player's target, then uses the local tool.
 let carried='',carryAt=-1,petX=42
 function carry(v){carried=v;carryAt=t}
 function work(dt){
  approach(dt,clamp(tx,22,338),259)
  const hand=px+facing*10,z=t-cast,dest=ty*scale,hop=Math.sin(acting*Math.PI)*6
  if(!demo&&typeof pet==='function'){
   petX+=(clamp(px-facing*40,16,344)-petX)*Math.min(1,dt*4)
   pet(petX,259,t,a)
  }
  hero(px,259-hop,1.72)
  function beam(c){
   if(!acting)return
   a.save();a.globalAlpha=acting
   line(hand,237-hop,tx,dest,c,2);sparks(tx,dest,z,c);a.restore()
  }
  if(kind==='odd'){
   let u=hand+facing*12,v=226-hop
   line(hand,241-hop,u,v,'#8c5938',5);disk(u,v,11,sun);disk(u,v,9,'#43639f');disk(u-3,v-3,3,cream)
   if(acting){a.beginPath();a.arc(tx,dest,17+z*26,0,7);a.strokeStyle=sun;a.lineWidth=2;a.stroke()}
  }else if(kind==='target'){
   line(hand,240,hand,230,'#703627',5)
   for(let j of [-1,1])line(hand,230,hand+j*8,221,sun,3)
   line(hand-8,221,hand+8,221,ink,2)
   if(acting){let p=Math.min(1,z*5);disk(hand+(tx-hand)*p,221+(dest-221)*p,4,sun);sparks(tx,dest,z-.15,mint)}
  }else if(kind==='bloom'){
   line(hand,241,hand+facing*7,220,'#c78952',3);a.beginPath();a.arc(hand+facing*9,217,10,0,7);a.strokeStyle=cream;a.stroke()
   if(acting)beam(mint)
  }else if(kind==='recipe'||kind==='measure'){
   rect(px-12,212-hop,25,9,cream,3)
   for(let i=-1;i<2;i++)disk(px+i*7,212-hop,6,cream)
   rect(hand-8,234-hop,22,6,'#ffd9b6',3)
   if(t-carryAt<1.5){
    let p=Math.min(1,(t-carryAt)*3.6)
    text(carried,tx+(hand-tx)*p,dest+(225-dest)*p-38*Math.sin(p*Math.PI),19)
   }
  }else if(kind==='pairs'||kind==='sort'||kind==='words'||kind==='balance'){
   if(carried&&t-carryAt<1.4){
    let p=Math.min(1,(t-carryAt)*4)
    let x=tx+(hand+facing*5-tx)*p,y=dest+(236-dest)*p-30*Math.sin(Math.PI*p)
    rect(x-11,y-12,22,24,ink,6);rect(x-10,y-11,20,21,sun,5);text(carried,x,y,14,ink)
   }else{rect(hand-5,235-hop,14,11,'#a45a30',2);rect(hand,235-hop,3,11,'#ffdb85')}
  }else{
   beam(cream)
   line(hand,240-hop,hand+8*facing,222-hop,ink,4);line(hand,240-hop,hand+8*facing,222-hop,sun,2)
   glow(hand+8*facing,222-hop,cream,4)
  }
 }
 function frame(ms){
  if(!demo&&token!==id)return
  let dt=last?Math.min(.05,(ms-last)/1000):0;last=ms
  if(relaxed&&family[kind]!=='Music')dt*=.79
  t+=dt;acting=Math.max(0,1-(t-cast)*3)
  rect(0,0,360,270,palette[0]);paintSet(a,kind)
  if(!free){
   rect(0,0,360,270,'#130c282a')
   let pad=field?kind==='railway'?54:kind==='path'?55:47:6
   rect(pad,3,360-2*pad,scale*264,palette[0]+'bf',14)
  }
  for(let i=0;i<19;i++)disk((i*119.83+5*t)%360,(i*97.42+4*t)%270,.8+.6*Math.sin(t+i),'#ffeec799')
  a.save();a.scale(1,scale);tick(dt);a.restore()
  if(!free&&!field)work(dt)
  if(won){rect(0,0,360,270,'#170d2e66');rect(80,109,200,52,ink,23);text('✦  Beacon lit  ✦',180,135,20,sun)}
  if(!demo&&!won)requestAnimationFrame(frame)
 }
 const dir=[-5,1,5,-1]
 function near(n,d){let m=n+d;return m>=0&&m<25&&(Math.abs(d)===5||Math.floor(m/5)===Math.floor(n/5))}
 function target(n){return [80+n%5*50,35+Math.floor(n/5)*50]}
 function cell(x,y){return x<55||x>=305||y<10||y>=260?-1:Math.floor((y-10)/50)*5+Math.floor((x-55)/50)}
 function grid(blocks=[]){
  for(let i=0;i<25;i++){
   let [x,y]=target(i)
   rect(x-24,y-24,48,48,blocks.includes(i)?'#47203a':(i+Math.floor(i/5))%2?'#ffffff30':'#ffffff18',8)
   if(blocks.includes(i)){rect(x-20,y-21,40,36,'#ae644a',5);rect(x-18,y-18,36,28,'#d28e60',3);for(let j of [-1,1])line(x-13,y-14*j-3,x+13,y+14*j-3,'#985142',4)}
  }
 }
 function arrows(fn){
  key=k=>{let j=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(k);if(j>=0)fn(dir[j])}
  if(demo)return
  const pad=document.createElement('div');pad.className='pad';pad.setAttribute('role','group');pad.setAttribute('aria-label','Directional pad')
  bar.className='consolePad';bar.append(pad)
  for(let j of [0,3,1,2]){
   let name=['Up','Right','Down','Left'][j],button=ctl(name,()=>fn(dir[j]))
   button.setAttribute('aria-label',name);button.className='pad'+j;button.textContent='';pad.append(button)
  }
 }
 if(kind==='slideTin'||kind==='rescue'){
  let push=kind==='rescue',p,boxes,goals,blocks,history=[],turns=0,from,start,fx,fy,tip=''
  // Mirror these solvable positions using the memory as a seed.
  let flip=n=>(r%2?4-n%5:n%5)+5*(r%4>=2?4-Math.floor(n/5):Math.floor(n/5))
  function init(){
   p=flip(push?22:20);boxes=(push?[11,13]:[0,14,22]).map(flip);goals=(push?[1,3]:[24]).map(flip);blocks=(push?[7,17]:[3,6,12,18]).map(flip)
   history=[];turns=0;tip='';[fx,fy]=target(p)
  }
  init()
  function advance(start,items,d){
   let q=start,crates=items.slice()
   while(near(q,d)&&!blocks.includes(q+d)){
    q+=d
    if(crates.includes(q)){
     if(push){
      if(!near(q,d)||blocks.includes(q+d)||crates.includes(q+d))return null
      crates[crates.indexOf(q)]=q+d
     }else crates=crates.filter(n=>n!==q)
    }
    if(push)break
   }
   return q===start?null:[q,crates]
  }
  const cleared=(q,items)=>push?items.every(n=>goals.includes(n)):!items.length&&q===goals[0]
  function step(d){
   tip=''
   let next=advance(p,boxes,d)
   if(!next)return
   history.push([p,boxes])
   ;[p,boxes]=next;turns++;note(60+turns%6)
   if(cleared(p,boxes))win()
  }
  function suggestStep(){
   const queue=[[p,boxes,0]],seen=new Set()
   for(let j=0;j<queue.length;j++){
    let [q,items,first]=queue[j],key=[q,...items].join('.')
    if(seen.has(key))continue
    seen.add(key)
    if(cleared(q,items)){tip='Try '+['↑ up','→ right','↓ down','← left'][dir.indexOf(first)];return}
    for(let d of dir){let next=advance(q,items,d);if(next)queue.push([...next,first||d])}
   }
   tip='Blocked · Undo a move or reset'
  }
  arrows(step)
  ctl('Undo',()=>{tip='';if(history.length){[p,boxes]=history.pop();turns--}})
  ctl('Hint',suggestStep)
  ctl('Reset',init)
  down=(x,y)=>{from=[x,y];start=cell(x,y)}
  up=(x,y)=>{
   let dx=x-from[0],dy=y-from[1]
   if(Math.hypot(dx,dy)<12){if(start<0||start===p)return;dx=start%5-p%5;dy=Math.floor(start/5)-Math.floor(p/5)}
   step(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):5*Math.sign(dy))
  }
  tick=dt=>{
   grid(blocks)
   goals.forEach(n=>{let [x,y]=target(n);rect(x-22,y-22,44,44,'#65ebcc4d',9);text(push?'🐾':'🥡',x,y,25)})
   boxes.forEach(n=>{let [x,y]=target(n);text(push?(goals.includes(n)?'✅':'📦'):icon,x,y,28)})
   let [x,y]=target(p);fx+=(x-fx)*Math.min(1,20*dt);fy+=(y-fy)*Math.min(1,20*dt);hero(fx,fy+19,1.56,Math.hypot(fx-x,fy-y)>1,1,x<fx?-1:1)
   status(tip||(push?boxes.filter(v=>goals.includes(v)).length+' / 2 crates':3-boxes.length+' / 3 treats')+'  ·  '+turns+' moves')
  }
  panel.querySelector('p').textContent=push?'Swipe or tap to move one step. Push both boxes onto paw prints. You can’t pull them.':'Swipe or tap a direction. Slide until stopped, collect all three treats and finish at the takeout box.'
 }else if(kind==='maze'){
  const blocked=(r%2?[1,3,6,8,13,15,16,18]:[1,6,7,8,3,13,16,18,21])
  let p=0,keys=[4,20],steps=0;px=80;py=54
  function walk(d){
   if(!near(p,d)||blocked.includes(p+d))return
   p+=d;steps++;note(keys.includes(p)?85:58+steps%5)
   keys=keys.filter(i=>i!==p)
   if(p===24&&!keys.length)win()
  }
  arrows(walk)
  let start
  down=(x,y)=>start=[x,y]
  up=(x,y)=>{let dx=x-start[0],dy=y-start[1],k=cell(x,y);if(Math.hypot(dx,dy)<12){if(k<0||k===p)return;dx=k%5-p%5;dy=Math.floor(k/5)-Math.floor(p/5)}walk(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):5*Math.sign(dy))}
  ctl('Reset',()=>{p=0;keys=[4,20];steps=0})
  tick=()=>{
   grid(blocked);blocked.forEach(i=>text('🌲',...target(i),27))
   for(let k of keys)text('🔑',...target(k),26)
   text(keys.length?'🔒':'💗',...target(24),24)
   let [u,v]=target(p);approach(.016,u,v+19);hero(px,py,1.6)
   status(2-keys.length+' / 2 keys · '+steps+' steps')
  }
 }else if(kind==='order'||kind==='count'){
  const watch=kind==='count'
  let round=0,values=[],choices=[],started=0,phase='ready',next=0,goal=0
  function init(){
   let slots=range(12);values=[];next=0;goal=watch?4+Math.floor(rnd()*5):4+round
   while(values.length<goal)values.push(slots.splice(Math.floor(rnd()*slots.length),1)[0])
   choices=range(4).map(j=>goal+j-1-(r+round)%3)
   phase='watch';started=t
  }
  init();if(!demo)phase='ready'
  let start=ctl('Start',()=>{started=t;next=0;phase='watch';start.textContent='Replay'})
  function advance(){
   if(++round===2)return win()
   init();phase='ready';start.textContent='Next round';note(83)
  }
  down=(x,y)=>{
   if(phase==='ready'){start.onclick();return}
   if(phase!=='pick')return
   if(watch){
    if(y<207||x<28||x>332)return
    if(choices[Math.floor((x-28)/76)]===goal)advance()
    else{status('Watch the same lights again.');start.onclick()}
   }else{
    if(x<28||x>=332||y<25||y>=244)return
    let idx=Math.floor((x-28)/76)+4*Math.floor((y-25)/73)
    if(idx!==values[next]){if(values.includes(idx)&&values.indexOf(idx)>=next)start.onclick();return}
    note(60+next*3);if(++next===goal)advance()
   }
  }
  tick=()=>{
   let elapsed=t-started
   if(phase==='watch'&&elapsed>(watch?3.5:3))phase='pick'
   for(let i=0;i<12;i++){
    let j=values.indexOf(i),x=66+i%4*76,y=(watch?43:61)+Math.floor(i/4)*(watch?62:73)
    let lit=demo?j>=0:phase==='watch'&&j>=0&&(!watch||elapsed>j*.30)
    if(watch){
     line(x,y+4,x,y+23,'#92c9a3',2)
     disk(x,y,16,'#534664');if(lit){glow(x,y,sun,15);text('✦',x,y,17,ink)}
    }else{
     let done=j>=0&&j<next
     rect(x-32,y-30,64,61,done?mint:lit?sun:'#ffffff1e',13)
     text(lit||done?j+1:phase==='ready'?icon:'✦',x,y,24,done||lit?ink:'#ffffff53')
    }
   }
   if(watch)choices.forEach((v,i)=>{rect(34+76*i,209,64,46,phase==='pick'||demo?cream:'#ffffff22',11);text(v,66+i*76,232,20,ink)})
   if(phase==='watch')rect(28,256,304*(1-elapsed/(watch?3.5:3)),4,sun,2)
   status('Round '+(round+1)+' / 2 · '+(phase==='ready'?'Tap to begin':phase==='watch'?'Watch carefully':watch?'How many different lights?':'Find '+(next+1)))
  }
 }else if(kind==='path'){
  let nodes=[[180,32],[92,105],[268,105],[92,235],[268,235]],edges=[[0,1],[0,2],[1,2],[1,3],[2,4],[3,4],[1,4],[2,3]],trail=[]
  if(r%2)nodes=nodes.map(([x,y])=>[360-x,y])
  function has(i,j){return trail.some((n,k)=>k>0&&(n===i&&trail[k-1]===j||n===j&&trail[k-1]===i))}
  function choose(x,y){
   let n=nodes.findIndex(p=>Math.hypot(x-p[0],y-p[1])<29),v=trail.at(-1)
   if(n<0||v===n)return
   if(!trail.length&&n<3){status('Begin at either gold point');return}
   if(trail.length&&(!edges.some(e=>e.includes(n)&&e.includes(v))||has(n,v)))return
   trail.push(n);note(58+trail.length*2);if(trail.length===9)win()
  }
  down=choose;move=(x,y,drag)=>{if(drag)choose(x,y)}
  ctl('Undo',()=>trail.pop());ctl('Reset',()=>trail=[])
  ctl('Hint',()=>{trail=[3,1,0,2];status('Continue from the glowing point')})
  panel.querySelector('p').textContent='Start at a gold point. Tap or drag between points to light every bridge exactly once.'
  tick=()=>{
   for(let [i,j] of edges)line(...nodes[i],...nodes[j],has(i,j)||demo&&i<1?mint:'#b0aada87',6)
   nodes.forEach(([x,y],i)=>{glow(x,y,trail.at(-1)===i?rose:i>=3?sun:lav,19);text(i===0?icon:'✦',x,y,18,ink)})
   let [u,v]=nodes[trail.at(-1)??3];approach(.016,u,v+15);hero(px,py,1.34);status(Math.max(0,trail.length-1)+' / 8 bridges')
  }
 }else if(kind==='odd'){
  const things=[icon,'🌲','🍄','🌻','🐝','🌷','🍀','🦋','🌵']
  let cells=range(12).map(i=>(i*7+r)%things.length),diff=[r%4,4+(r+2)%4,8+(r+1)%4],found=[]
  const xyAt=i=>[42+i%3*48,58+Math.floor(i/3)*54]
  down=(x,y)=>{
   let i=diff.find(i=>Math.hypot(x-172-xyAt(i)[0],y-xyAt(i)[1])<25)
   if(i==null||found.includes(i))return
   found.push(i);note(65+found.length*4);if(found.length===3)win()
  }
  tick=()=>{
   for(let off of [0,172]){
    rect(10+off,14,168,242,'#fff4df19',18)
    for(let i=0;i<12;i++){
     let [x,y]=xyAt(i);x+=off;disk(x,y,23,found.includes(i)?mint:'#ffffff1c')
     text(things[(cells[i]+(off&&diff.includes(i)?2:0))%things.length],x,y,25)
    }
   }
   status(found.length+' / 3 changes')
  }
 }else if(kind==='target'){
  let hits=0,streak=0,hit=new Set(),moving=[]
  down=(x,y)=>{
   let q=moving.find(v=>Math.hypot(x-v.x,y-v.y)<29);if(!q)return
   if(q.bad){streak=0;note(43);return}
   hit.add(q.n);hits++;streak++;note(69+streak);if(hits===7)win()
  }
  tick=()=>{
   moving=[]
   for(let row=0;row<3;row++){
    let speed=62+row*21+hits*3
    rect(0,78+row*82,360,8,'#b67675')
    for(let j=0;j<4;j++){
     let d=j*119+row*38+t*speed,n=Math.floor(d/476)*12+row*4+j,x=d%476-58,y=48+row*82+Math.sin(t*4+j)*5
     if(row===1)x=360-x
     let bad=(n+r)%3===0
     if(hit.has(n))continue
     moving.push({x,y,n,bad});disk(x,y,26,bad?rose:mint);disk(x,y,21,ink);text(bad?'✕':icon,x,y,24,rose)
    }
   }
   status(hits+' / 7 hits · '+streak+' in a row')
  }
 }else if(kind==='recipe'){
  const foods=['🍯','🥚','🧈','🍓','🥛','🍫']
  let round=0,order=[],tray=[],until=0,phase='ready'
  function orderUp(){order=range(3+round).map((_,j)=>(Math.floor(rnd()*6)+j)%6);tray=[]}
  orderUp()
  let play=ctl('Show order',()=>{until=t+3.4;phase='study';tray=[];play.textContent='See again'})
  panel.querySelector('p').textContent='Memorize both orders, one at a time. When the cards flip, tap ingredients in the same order.'
  down=(x,y)=>{
   if(phase!=='serve')return
   let i=foods.findIndex((v,j)=>Math.hypot(x-(76+j%3*104),y-(144+Math.floor(j/3)*77))<37)
   if(i<0)return
   if(i!==order[tray.length]){play.onclick();return}
   carry(foods[i]);tray.push(i);note(64+tray.length*3)
   if(tray.length===order.length){if(round===1)return win();round++;orderUp();play.textContent='Next order';phase='ready'}
  }
  tick=()=>{
   if(phase==='study'&&t>until)phase='serve'
   order.forEach((k,i)=>{let x=180+(i-(order.length-1)/2)*72
    rect(x-29,18,58,63,tray.length>i?mint:cream,10)
    text(demo||tray.length>i||phase==='study'?foods[k]:'?',x,50,26,ink)})
   foods.forEach((v,i)=>{let x=76+i%3*104,y=144+Math.floor(i/3)*77;disk(x,y,35,'#ffca9f44');disk(x,y,30,'#ffe8c5');text(v,x,y,28)})
   if(phase==='study')rect(45,91,270*(until-t)/3.4,4,mint,2)
   status('Order '+(round+1)+' / 2 · '+(phase==='ready'?'Ready to cook?':phase==='study'?'Remember these ingredients':'Choose ingredient '+(tray.length+1)))
  }
 }else if(kind==='balance'){
  let weights=[2,3,4,5,6,8].map(v=>v+r%3),sides=[1,1,1,1,1,1],tilt=0
  function adjust(i){carry(weights[i]);sides[i]*=-1;note(60+weights[i]);if(!total())win()}
  const total=()=>weights.reduce((s,v,i)=>s+v*sides[i],0)
  panel.querySelector('p').textContent='Tap a weight to move it to the other pan. Split all six weights evenly by mass.'
  down=(x,y)=>{if(y>194&&y<=270&&x>=15&&x<345)adjust(Math.floor((x-15)/55))}
  ctl('Reset',()=>sides.fill(1))
  tick=dt=>{
   tilt+=(clamp(total()*2,-25,25)-tilt)*Math.min(1,dt*9)
   if(demo)tilt=18
   rect(172,70,16,105,sun,5);rect(135,166,90,12,sun,4);line(73,65-tilt,287,65+tilt,cream,7);disk(180,65,10,rose)
   for(let d of [-1,1]){
    let x=180+d*107,y=65+tilt*d
    for(let s of [-1,1])line(x,y,x+50*s,y+68,cream)
    rect(x-55,y+64,110,14,sun,7)
    text(weights.reduce((s,v,i)=>s+(sides[i]===d?v:0),0),x,y+44,22)
    text(d<0?'L':'R',x,y-21,16,d<0?mint:rose)
   }
   weights.forEach((v,i)=>{let x=42+i*55;rect(x-24,197,48,60,sides[i]<0?mint:rose,9);text(v,x,217,20,ink);text(sides[i]<0?'L':'R',x,243,13,ink)})
   status('Difference · '+Math.abs(total()))
  }
 }else if(kind==='sort'){
  let stacks,selected=-1,history=[],tints=[rose,sun,mint],marks=['♥','✦','●']
  function init(){stacks=[[0,1,0],[1,2,1],[2,0,2],[],[]].map(stack=>stack.map(n=>(n+r)%3));selected=-1;history=[]}
  init()
  panel.querySelector('p').textContent='Tap a tube, then another. Move the top parcel onto the same symbol or into an empty tube. Make three full sets.'
  down=(x,y)=>{
   let i=Math.floor((x-10)/68);walkTo(i*68+44,175);if(i<0||i>=5)return
   if(selected<0){if(stacks[i].length){selected=i;carry(marks[stacks[i].at(-1)])};return}
   let source=stacks[selected],dest=stacks[i]
   if(selected!==i&&dest.length<3&&(!dest.length||dest.at(-1)===source.at(-1))){
    history.push([selected,i]);dest.push(source.pop());note(66+dest.length*3)
    if(stacks.every(v=>!v.length||v.length===3&&new Set(v).size===1))win()
   }
   selected=-1
  }
  ctl('Undo',()=>{if(history.length){let [i,j]=history.pop();stacks[i].push(stacks[j].pop())}selected=-1})
  ctl('Reset',init)
  tick=()=>{
   stacks.forEach((v,i)=>{
    let x=44+68*i
    rect(x-30,61,60,171,selected===i?cream:'#fff5cf60',18);rect(x-26,60,52,166,ink,14)
    rect(x-32,57,64,8,lav,4)
    v.forEach((n,j)=>{let y=197-51*j-(selected===i&&j===v.length-1?38:0);rect(x-22,y-22,44,44,tints[n],9);text(marks[n],x,y,20,ink)})
   })
   status(history.length+' moves · '+stacks.filter(s=>s.length===3&&new Set(s).size===1).length+' / 3 sets')
  }
 }else if(kind==='code'){
  const icons=['♥','✦','☾','▲','●'],cs=[rose,sun,lav,mint,cream]
  let secret=range(3).map(()=>Math.floor(rnd()*5)),history=[],guess=[],fixed=[]
  panel.querySelector('p').textContent='Guess three symbols. Green means correct spot, gold means elsewhere, dark means absent or already counted. Repeats are possible.'
  function choose(i){
   guess.push(i);note(65+i*3)
   if(guess.length===3){
    let pool=secret.slice(),marks=guess.map((n,k)=>{if(n===secret[k]){pool[k]=-1;fixed[k]=n;return mint}return ink})
    guess.forEach((n,k)=>{if(marks[k]===mint)return;let j=pool.indexOf(n);if(j>=0){pool[j]=-1;marks[k]=sun}})
    history.push([guess,marks]);guess=[]
    if(marks.every(v=>v===mint))win()
   }
  }
  down=(x,y)=>{if(y>=207&&x>17&&x<342)choose(Math.floor((x-17)/65))}
  ctl('Undo symbol',()=>guess.pop())
  ctl('Hint',()=>{let i=secret.findIndex((v,k)=>fixed[k]!==v);if(i>=0)fixed[i]=secret[i]})
  tick=()=>{
   let past=demo?[[[0,1,2],[ink,mint,sun]],[[2,1,4],[mint,mint,ink]]]:history.slice(-3)
   past.forEach(([vals,marks],j)=>{vals.forEach((n,i)=>{let x=96+i*60,y=30+j*42;rect(x-25,y-18,50,36,marks[i],8);text(icons[n],x,y,20,marks[i]===ink?cream:ink)});text('#'+(Math.max(history.length-3,0)+j+1),290,30+j*42,15,cream)})
   range(3).forEach(i=>{let x=120+60*i;rect(x-24,146,48,46,'#ffffff24',8);text(icons[guess[i]]||icons[fixed[i]]||'?',x,169,21,guess[i]!=null?cream:mint)})
   icons.forEach((s,i)=>{disk(50+i*65,234,25,cs[i]);text(s,50+i*65,234,21,ink)})
   status(history.length+' tries · Enter all three symbols')
  }
 }else if(kind==='match'){
  let routes=[[],[],[]],active=-1,ends=[[0,8],[2,19],[5,24]],cols=[rose,sun,mint],symbols=['♥','✦','●']
  if(r%2)ends=ends.map(pair=>pair.map(n=>24-n))
  function connect(n){
   if(n<0)return
   let j=ends.findIndex(pair=>pair.includes(n))
   if(active<0||j!==-1&&j!==active){
    if(j!==-1){routes[j]=[n];active=j}
    return
   }
   let path=routes[active],v=path.at(-1)
   if(n===v)return
   if(path.includes(n)){path.splice(path.indexOf(n)+1);return}
   if(routes.some(v=>v.includes(n))||!dir.some(d=>near(v,d)&&v+d===n))return
   path.push(n);note(64+path.length)
   if(j===active){active=-1;if(routes.every((a,i)=>a.length>1&&ends[i].includes(a.at(-1))))win()}
  }
  down=(x,y)=>connect(cell(x,y));move=(x,y,d)=>{if(d)connect(cell(x,y))}
  ctl('Reset',()=>{routes=[[],[],[]];active=-1})
  panel.querySelector('p').textContent='Drag from one symbol to its twin through neighboring squares. No diagonals or crossings. Tap an endpoint to redraw.'
  tick=()=>{
   grid()
   for(let i=0;i<3;i++){
    let path=routes[i];path.forEach((n,j)=>{if(j)line(...target(path[j-1]),...target(n),cols[i],10)})
    ends[i].forEach(n=>{glow(...target(n),cols[i],i===active?22:17);text(symbols[i],...target(n),18,ink)})
   }
   let [u,v]=target(active<0?0:routes[active].at(-1));approach(.016,u+12,v+19);hero(px,py,1.15);status(routes.filter((a,i)=>a.length>1&&ends[i].includes(a.at(-1))).length+' / 3 ribbons')
  }
 }else if(kind==='pour'){
  let held=false,v=0,goal=65,rate=41,round=0,over=0,delta=7,feedback='Hold to pour'
  function release(){if(held){held=false;over=.29}}
  down=()=>{if(!over){held=true;feedback='Let go just before gold'}};up=release
  ctl('Start / stop',()=>held?release():down())
  tick=dt=>{
   if(held||over){
    v+=dt*rate*(held?1:over/.29)
    if(v>=103)release()
    if(over&&(over=Math.max(0,over-dt))===0){
     if(Math.abs(v-goal)<=delta){
      round++;feedback='Perfect pour!';note(74)
      if(round===3)win()
      goal=[65,44,78][round]||78;rate+=10;delta=7
     }else{feedback=v>goal?'A little less':'Pour a little more';delta=Math.min(16,delta+2)}
     v=0
    }
   }
   hero(78,239,3.35,false,held?1:0,1)
   rect(119,104,42,45,'#a44d33',7);rect(151,112,62,14,sun,4);rect(195,121,17,15,'#cf8455')
   if(held||over)line(203,134,203,235-v,cream,over?3:7)
   rect(162,131,84,110,'#fff7',7);rect(168,136,72,99,'#361e39d0',5)
   rect(169,235-v,70,v,'#dfa667',3);rect(169,231-v,70,5,cream)
   rect(157,235-goal-delta,94,delta*2,'#ffcd5677',4);line(152,235-goal,255,235-goal,sun,2)
   text(icon,295,194,30)
   rect(62,17,236,31,ink,14);text(feedback,180,32,15)
   status(round+' / 3 cups · Hit the gold band')
  }
 }else if(kind==='words'){
  const source=demo?entry[6]:memories[level],word=wordOf(source)||'home'
  let sequence=Array.from(word.toUpperCase()).slice(0,10),letters=sequence.slice(),found=[],help=-1
  if(new Set(sequence).size<2)letters.push('★','✦')
  for(let i=letters.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[letters[i],letters[j]]=[letters[j],letters[i]]}
  const pos=i=>[48+i%5*66,128+Math.floor(i/5)*81]
  function hint(){help=letters.findIndex((v,j)=>!found.includes(j)&&v===sequence[found.length])}
  ctl('Hint',hint)
  down=(x,y)=>{
   let n=letters.findIndex((v,i)=>Math.hypot(x-pos(i)[0],y-pos(i)[1])<30)
   if(n<0||found.includes(n))return
   if(letters[n]!==sequence[found.length]){hint();return}
   carry(letters[n]);found.push(n);help=-1;note(66+found.length)
   if(found.length===sequence.length)win()
  }
  let at=source.indexOf(word),clue=at<0?'Spell HOME':source.slice(Math.max(0,at-22),at)+' ___ '+source.slice(at+word.length,at+word.length+22)
  panel.querySelector('p').textContent=demo?'':clue+' · Tap letters in order to fill the gap.'
  tick=()=>{
   let count=sequence.length
   for(let j=0;j<count;j++)text(j<found.length?sequence[j]:'_',180+30*(j-(count-1)/2),51,23,sun)
   letters.forEach((v,i)=>{let [x,y]=pos(i);disk(x,y,27,found.includes(i)?'#37364c':help===i?sun:cream);text(v,x,y,22,found.includes(i)?lav:ink)})
   status(found.length+' / '+count+' letters')
  }
 }else if(kind==='pairs'){
  let faces=[icon,'♥','☀','✿'].flatMap(v=>[v,v]),open=[],found=[],until=0,moves=0
  for(let i=7;i;i--){let j=Math.floor(rnd()*(i+1));[faces[i],faces[j]]=[faces[j],faces[i]]}
  down=(x,y)=>{
   if(until||x<20||x>=340||y<19||y>=251)return
   let i=Math.floor((x-20)/80)+Math.floor((y-19)/116)*4
   if(found.includes(i)||open.includes(i))return
   carry(faces[i]);open.push(i);note(67+open.length*4)
   if(open.length===2){
    moves++
    if(faces[open[0]]===faces[open[1]]){found.push(...open);open=[];if(found.length===8)win()}
    else until=t+.78
   }
  }
  tick=()=>{
   if(until&&t>=until){open=[];until=0}
   faces.forEach((v,i)=>{
    let x=60+i%4*80,y=78+116*Math.floor(i/4),show=demo?i%3===0:found.includes(i)||open.includes(i)
    rect(x-14,y-48,28,20,sun,6);rect(x-10,y-43,20,14,ink)
    rect(x-34,y-37,68,82,'#412038',10);rect(x-32,y-36,64,74,show?found.includes(i)?mint:cream:'#a94750',9)
    if(!show){for(let k of [-21,18])rect(x+k,y-36,4,73,'#e39c54');text('?',x,y,22)}
    else text(v,x,y,28,ink)
   })
   status(found.length/2+' / 4 pairs · '+moves+' tries')
  }
 }else if(['trace','lights','slide'].includes(kind)){
  const spot=n=>[99+n%3*81,52+Math.floor(n/3)*82]
  let values=range(9),blank=8,round=0,moves=0,path=[],phase=0,step=0,prev=-1,memo=[]
  const flip=i=>range(9).forEach(j=>{if(Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))<=1)values[j]^=1})
  function slide(i){values[blank]=values[i];values[i]=8;blank=i}
  function replay(){phase=t+.4;prev=-1;step=0;px=43;py=212}
  function reset(){
   moves=0;memo=[]
   if(kind==='trace'){
    path=[r%9]
    while(path.length<4+round){
     let j=path.at(-1),opts=range(9).filter(n=>!path.slice(-2).includes(n)&&Math.abs(n%3-j%3)+Math.abs(Math.floor(j/3)-Math.floor(n/3))===1)
     path.push(opts[Math.floor(rnd()*opts.length)])
    }
    replay()
   }else if(kind==='lights'){
    values=range(9).map(()=>1);path=[[0,3,5,7],[1,4,6,8],[2,3,4,8]][r%3].slice();path.forEach(flip)
   }else{
    values=range(9);blank=8;path=[[7,4,3,0,1,4,5],[5,4,7,6,3,4,1],[7,6,3,4,1,2,5]][r%3].slice()
    path.forEach(slide);path=[8,...path.slice(0,-1)]
   }
  }
  reset()
  function visitTile(i){
   if(i<0||i>=9)return
   if(kind==='trace'){
    if(t<phase+path.length*.72)return
    if(path[step]!==i){replay();return}
    step++;note(61+i)
    if(step===path.length){if(round===1)win();else {round++;reset()}}
   }else if(kind==='lights'){
    flip(i);moves++;if(path.includes(i))path.splice(path.indexOf(i),1);else path.push(i)
    if(values.every(Boolean))win()
   }else{
    if(Math.abs(i%3-blank%3)+Math.abs(Math.floor(i/3)-Math.floor(blank/3))!==1)return
    memo.push(blank);slide(i);moves++;if(values.every((v,i)=>v===i))win()
   }
  }
  down=(x,y)=>visitTile(values.findIndex((v,i)=>Math.hypot(x-spot(i)[0],y-spot(i)[1])<42))
  if(kind==='trace')ctl('Replay',replay)
  else{ctl('Reset',reset);ctl('Help one step',()=>{
   if(kind==='lights'){visitTile(path[0]);return}
   if(memo.length){slide(memo.pop());return}
   slide(path.pop());if(values.every((v,i)=>v===i))win()
  })}
  tick=dt=>{
   const j=Math.floor((t-phase)/.72),watch=kind==='trace'&&j<path.length
   if(watch&&j>=0&&prev!==j){prev=j;if(!demo)note(61+path[j])}
   values.forEach((v,i)=>{
    const [x,y]=spot(i),lit=kind==='trace'?(demo?i===5:watch&&path[j]===i):kind==='lights'?v:v===i
    let fill=kind==='slide'&&v===8?'#191a36':lit?sun:'#565284'
    rect(x-36,y-36,72,77,'#291d45',9);rect(x-36,y-37,72,72,fill,9)
    rect(x-31,y-33,61,4,'#ffffff44',2)
    if(kind==='lights'){
     line(x,y-18,x,y+17,ink,5);rect(x-17,y-13,34,27,ink,5);rect(x-11,y-10,22,21,v?cream:'#766c9a',5)
     if(v)glow(x,y,'#fff8a7',7)
    }else text(kind==='trace'?i+1:v===8?'':v+1,x,y,25,lit?ink:cream)
   })
   if(kind==='trace'){
    const n=watch?path[j]:path[step-1],[x,y]=n==null?[41,191]:spot(n)
    approach(dt,x-17,y+15);hero(px,py,1.45)
    status(watch?'Follow the pilot…':'Repeat the route · '+step+' / '+path.length)
   }else status(kind==='lights'?values.filter(Boolean).length+' / 9 lit':moves+' moves · Leave the bottom right empty')
  }
 }else if(kind==='align'){
  let pos=[0,1,2],goals=[2,2,2],moves=0
  function turn(i){pos[i]=(pos[i]+1)%5;pos[(i+1)%3]=(pos[(i+1)%3]+2)%5;moves++;note(66+i*3);if(pos.every((v,j)=>v===goals[j]))win()}
  function hint(){
   for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++){
    let actions=[a,b,c]
    if(pos.every((v,j)=>(v+actions[j]+2*actions[(j+2)%3])%5===2)){let i=actions.findIndex(v=>v>0);if(i>=0)turn(i);return}
   }
  }
  ctl('Help one step',hint);ctl('Reset',()=>{pos=[0,1,2];moves=0})
  panel.querySelector('p').textContent='Tap a column to raise it one notch and the next by two. The right column loops to the left. Center all three.'
  down=x=>turn(clamp(Math.floor(x/120),0,2))
  tick=()=>{
   pos.forEach((v,i)=>{let x=60+120*i;line(x,34,x,234,lav,3);for(let j=0;j<5;j++)disk(x,34+50*j,5,cream)
    disk(x,134,30,rose);disk(x,134,25,ink);glow(x,234-50*v,sun,19);text('★',x,234-50*v,23,ink)})
   status(moves+' moves · '+pos.filter(x=>x===2).length+' / 3 aligned')
  }
 }else if(kind==='pick'){
  let lane=1,stars=0,rows=[],active=false,delay=0,speed=93,crash=0
  function steer(i){lane=clamp(i,0,2);active=true}
  key=k=>steer(lane+(k==='ArrowLeft'?-1:k==='ArrowRight'?1:0))
  down=x=>steer(Math.floor(x/120));ctl('Left',()=>steer(lane-1));ctl('Start',()=>active=true);ctl('Right',()=>steer(lane+1))
  panel.querySelector('p').textContent='Tap a lane to move. Gather five stars and avoid barriers. A bump slows the road.'
  tick=dt=>{
   for(let j=0;j<3;j++){rect(j*120+4,0,112,270,'#21122a79',9);for(let i=0;i<8;i++)rect(j*120,(i*40+t*86)%300-20,2,21,'#ffffff70')}
   if(active&&(delay-=dt)<=0){rows.push({lane:Math.floor(rnd()*3),y:-30});delay=1.62}
   if(demo)rows=[{lane:0,y:70},{lane:2,y:171}]
   rows=rows.filter(v=>v.y<310)
   for(let v of rows){
    v.y+=speed*dt
    for(let j=0;j<3;j++)text(j===v.lane?'★':'🚧',60+120*j,v.y,32,sun)
    if(!v.passed&&v.y>218){
     v.passed=true
     if(lane===v.lane){note(68+stars*2);speed+=8;if(++stars===5)win()}
     else{speed=Math.max(66,speed*.8);crash=t+.4;note(42)}
    }
   }
   if(!active&&!demo){rect(112,94,136,35,ink,15);text('Tap to start',180,112,16)}
   approach(dt,60+lane*120,247);hero(px,247,2,active,acting);if(t<crash)sparks(px,218,t-crash+.4,rose)
   status(stars+' / 5 stars')
  }
 }else if(kind==='measure'){
  let cap=r%2?[5,3]:[7,4],v=[0,0],goal=cap[0]-1,hist=[]
  function pour(i,j){
   walkTo(96+i*168,172);carry(icon)
   let w=v.slice()
   if(j===-1)w[i]=cap[i]
   else if(j===-2)w[i]=0
   else{let amount=Math.min(v[i],cap[j]-v[j]);w[j]+=amount;w[i]-=amount}
   if(w[i]===v[i])return
   hist.push(v);v=w;note(58+v[i]*3);if(v[0]===goal)win()
  }
  panel.querySelector('p').textContent='Leave exactly '+goal+' shots in cup A. A transfer pours until the other cup fills or the first empties.'
  for(let i of [0,1])for(let [name,j] of [['Fill ',-1],['Empty ',-2],['Pour ',1-i]])ctl(name+'AB'[i]+(j>=0?' into '+'AB'[j]:''),()=>pour(i,j))
  ctl('Undo',()=>{if(hist.length)v=hist.pop()});ctl('Reset',()=>{v=[0,0];hist=[]})
  tick=()=>{
   if(demo)v=[2,3];text(icon+'   Order for '+goal,180,29,18)
   for(let i of [0,1]){
    let x=96+168*i,H=cap[i]*22
    rect(x-53,211-H,106,H+10,'#e8ebff50',11);rect(x-47,215-H,94,H,'#292441',8)
    if(v[i]){rect(x-47,215-v[i]*22,94,v[i]*22,i?rose:'#cc8157',7);rect(x-47,215-v[i]*22,94,7,cream,4)}
    for(let j=1;j<=cap[i];j++)line(x-46,215-j*22,x-29,215-j*22,cream)
    if(!i){a.setLineDash([5,4]);line(x-60,215-goal*22,x+60,215-goal*22,mint,3);a.setLineDash([])}
    text('AB'[i]+'   '+v[i]+' / '+cap[i],x,244)
   }
   status(hist.length+' moves  ·  Aim for the mint line')
  }
 }else if(kind==='starscape'){
  let N=7,pts=[],order=[0,3,1,5,2,4,6],picked=-1
  for(let i=0;i<N;i++){let u=i*Math.PI*2/N-.5;pts.push([180+135*Math.cos(u),135+103*Math.sin(u)])}
  if(r%2)order.reverse()
  let pos=order.map(i=>pts[i]),turns=0
  const orient=([x,y],[u,v],[q,s])=>(u-x)*(s-y)-(v-y)*(q-x)
  function crossings(){
   let bad=new Set()
   for(let i=0;i<N;i++)for(let j=i+2;j<N;j++){
    let p=pos[i],q=pos[(i+1)%N],u=pos[j],v=pos[(j+1)%N]
    if(orient(p,q,u)*orient(p,q,v)<0&&orient(u,v,p)*orient(u,v,q)<0){bad.add(i);bad.add(j)}
   }return bad
  }
  function pick(x,y){
   let i=pos.findIndex(([u,v])=>Math.hypot(x-u,y-v)<27)
   if(i<0)return
   if(picked===-1){picked=i;note(63);return}
   if(i!==picked){[pos[i],pos[picked]]=[pos[picked],pos[i]];turns++;note(72);if(!crossings().size)win()}
   picked=-1
  }
  down=pick
  panel.querySelector('p').textContent='Tap two stars to swap them. Untangle every pink thread to close the constellation.'
  ctl('Hint',()=>{let i=pos.findIndex((p,i)=>p!==pts[i]);if(i<0)return;picked=i;status('Swap with star '+(pos.indexOf(pts[i])+1))})
  ctl('Reset',()=>{pos=order.map(i=>pts[i]);picked=-1;turns=0;status('')})
  tick=()=>{
   let bad=crossings()
   for(let i=0;i<N;i++)line(...pos[i],...pos[(i+1)%N],bad.has(i)?rose:mint,3)
   pos.forEach(([x,y],i)=>{glow(x,y,i===picked?mint:sun,i===picked?22:17);text(i+1,x,y,16,ink)})
   text(alternate?icon:'✦',180,135,22,cream)
   if(picked===-1)status(bad.size+' tangled threads  ·  '+turns+' swaps')
  }
 }else if(kind==='railway'){
  let path=r%2?[0,1,5,6,10,9,13,14,15]:[0,4,5,1,2,6,10,11,15]
  const deltas=[-4,1,4,-1],sol=range(16).map(()=>rnd()>.5?[0,2]:[0,1])
  path.forEach((n,i)=>sol[n]=[i?deltas.indexOf(path[i-1]-n):3,i===path.length-1?1:deltas.indexOf(path[i+1]-n)])
  let rot=range(16).map(()=>1+Math.floor(rnd()*3)),ticket=path[4],turns=0
  const ports=n=>sol[n].map(v=>(v+rot[n])%4)
  function trace(){
   let n=0,side=3,list=[]
   while(!list.includes(n)&&ports(n).includes(side)){
    list.push(n)
    let d=ports(n).find(v=>v!==side)
    if(n===15&&d===1&&list.includes(ticket)){win();break}
    if(d===1&&n%4===3||d===3&&n%4===0)break
    n+=deltas[d];if(n<0||n>=16)break;side=(d+2)%4
   }return list
  }
  function turn(i){rot[i]=(rot[i]+1)%4;turns++;note(65+i%5);trace()}
  down=(x,y)=>{if(x>=60&&x<300&&y>=15&&y<255)turn(Math.floor((x-60)/60)+4*Math.floor((y-15)/60))}
  ctl('Fix one tile',()=>{let n=path.find(n=>!ports(n).every(v=>sol[n].includes(v)));if(n!==undefined){rot[n]=0;turns++;trace()}})
  panel.querySelector('p').textContent='Tap tracks to rotate. Connect the train to '+(alternate?icon:'the flag')+' through the golden ticket.'
  tick=()=>{
   let route=trace()
   text('🚂',30,45,29);text(alternate?icon:'🏁',330,225,29)
   for(let i=0;i<16;i++){
    let x=90+i%4*60,y=45+Math.floor(i/4)*60,c=route.includes(i)?mint:lav
    rect(x-29,y-29,58,58,'#ffffff13',8)
    for(let d of ports(i)){
     let dx=[0,1,0,-1][d],dy=[-1,0,1,0][d]
     line(x,y,x+dx*28,y+dy*28,c,11)
     line(x,y,x+dx*29,y+dy*29,ink,5)
     for(let l of [10,20])line(x+dx*l-7*dy,y+dy*l-7*dx,x+dx*l+7*dy,y+dy*l+7*dx,c,2)
    }
    if(i===ticket){disk(x,y,15,sun);text('★',x,y,18,ink)}
   }
   let lastTile=route.at(-1),u=route.length?90+lastTile%4*60:30,v=route.length?45+Math.floor(lastTile/4)*60:45
   approach(.016,u,v+12);hero(px,py,1.28)
   status(turns+' turns  ·  '+(route.includes(ticket)?'Ticket collected':'Route through ★'))
  }
 }else if(kind==='bloom'){
  let field=range(30).map(()=>Math.floor(rnd()*4)),chain=[],goal=[0,1,2,3].map(()=>0),links=0
  function refresh(){field=range(30).map(()=>Math.floor(rnd()*4));let k=goal.findIndex(x=>x<3);field[0]=field[1]=field[7]=k;chain=[]}
  refresh()
  function pos(i){return [45+(i%6)*54,33+Math.floor(i/6)*51]}
  function touch(x,y){
   let i=field.findIndex((_,n)=>Math.hypot(x-pos(n)[0],y-pos(n)[1])<25)
   if(i<0)return
   if(chain.length>1&&i===chain.at(-2)){chain.pop();return}
   if(chain.includes(i)||chain.length&&(field[i]!==field[chain[0]]||Math.hypot(pos(i)[0]-pos(chain.at(-1))[0],pos(i)[1]-pos(chain.at(-1))[1])>76))return
   chain.push(i);note(59+chain.length*2)
  }
  down=touch;move=(x,y,d)=>{if(d)touch(x,y)}
  up=()=>{
   if(chain.length>=3){
    let k=field[chain[0]];goal[k]+=chain.length;links++
    for(let col=0;col<6;col++){
     let cells=range(5).map(n=>n*6+col),arr=cells.filter(i=>!chain.includes(i)).map(i=>field[i])
     while(arr.length<5)arr.unshift(Math.floor(rnd()*4))
     cells.forEach((n,i)=>field[n]=arr[i])
    }
    if(goal.every(n=>n>=3))win()
   }chain=[]
  }
  const flowers=['🌸','🌻','🌷','🌼']
  panel.querySelector('p').textContent='Drag through 3 or more matching flowers, diagonals included. Pick a chain of each kind.'
  ctl('Reseed garden',refresh)
  tick=()=>{
   chain.forEach((i,j)=>{if(j)line(...pos(i),...pos(chain[j-1]),mint,6)})
   field.forEach((v,i)=>{let [x,y]=pos(i);disk(x,y,22,chain.includes(i)?mint:'#ffffff1c');text(flowers[v],x,y,27)})
   status(goal.map((v,i)=>flowers[i]+(v>=3?' ✓':' –')).join('   '))
  }
 }else if(['melody','tune','rhythm'].includes(kind)){
  const echo=kind==='tune',drum=kind==='rhythm',cs=[rose,sun,mint,lav],letters='ASDF'
  // "Window Lights": four bars of melody and a broken-chord piano part.
  const melody=[0,1,2,3,2,1,0,2,1,0,2,3,1,2,1,0],keys=[60,64,67,72]
  const chords=[[48,55,64,67],[45,52,60,64],[41,48,57,60],[43,50,59,62]]
  let ctx,bus,on=true,startAt=0,next=0,song=-3,running=false,slow=relaxed,flash=-1,flashed=-2,score=0,streak=0,index=0,feedback='',turn=0,answer=0,accept=false
  const length=()=>slow?.84:.585
  const clock=()=>ctx?.state==='running'?ctx.currentTime:t
  const lane=i=>drum?1:echo?(melody[(i+4*turn)%16]+r)%4:melody[i%16]
  function piano(m,when,duration,gain,bass=false){
   if(!ctx||!on||!bus)return
   let at=Math.max(ctx.currentTime,when)
   for(let h of [1,2,3]){
    let o=ctx.createOscillator(),env=ctx.createGain()
    o.type=bass&&h===1?'triangle':'sine'
    o.frequency.value=440*Math.pow(2,(m-69)/12)*h
    env.gain.setValueAtTime(.00001,at);env.gain.exponentialRampToValueAtTime(gain/(h*h),at+.008)
    env.gain.exponentialRampToValueAtTime(.00001,at+duration/h+.05)
    o.connect(env).connect(bus);o.start(at);o.stop(at+duration+.1)
   }
  }
  function schedule(){
   if(demo||!running||token!==id||won||!ctx||!on||ctx.state!=='running')return
   const beat=length(),now=clock()
   if(next<(now-startAt)/beat*2-4)next=Math.ceil((now-startAt)/beat*2)
   while(startAt+next*.5*beat<now+.115){
    let q=next++,j=Math.floor(q/2),at=startAt+q*.5*beat
    if(q<0){if(q%2===0)piano(79,at,.15,.038);continue}
    if(echo&&j>=3+turn)break
    const c=chords[(j>>2)%4]
    piano(c[[0,2,1,3,0,1,2,1][q%8]],at,1.24,.054,true)
    if(q%2===0)piano(keys[drum?melody[j%16]:lane(j)]+12,at,.9,echo?.132:.063)
    if(q%8===0)piano(c[0]-12,at,2.2,.06,true)
   }
  }
  function stopAudio(){if(bus){bus.disconnect();bus=null}}
  function start(){
   if(typeof audioCleanup!=='undefined'){audioCleanup?.();audioCleanup=null}
   if(typeof AudioContext!=='undefined'){
    try{ac??=new AudioContext();ctx=ac;ctx.resume();stopAudio();bus=ctx.createGain();bus.connect(ctx.destination)}catch{ctx=null;on=false}
   }
   running=true;index=answer=0;accept=false;song=-3;startAt=clock()+3*length();next=-6;feedback='';streak=0
   go.textContent=echo?'Replay':'Restart phrase'
   if(typeof audioCleanup!=='undefined'){
    audioCleanup?.();let timer=setInterval(schedule,25);audioCleanup=()=>{clearInterval(timer);stopAudio()}
   }
   schedule()
  }
  function strike(k){
   if(!running){start();return}
   if(echo&&!accept)return
   flash=k;flashed=t;walkTo(drum?180:57+k*82,220)
   piano(drum?48:keys[k]+12,clock(),drum?.24:1,.115,drum)
   if(echo){
    if(k!==lane(answer)){answer=0;feedback='Try from the first note';return}
    answer++;feedback='Good!'
    if(answer===3+turn){if(turn===1){win();return}turn++;start()}
    return
   }
   let err=Math.abs((clock()-startAt)/length()-index)
   if((drum||k===lane(index))&&err<(slow?.49:.39)){
    feedback=err<.155?'Perfect!':'Nice';index++;score++;streak++
    if(score>=(slow?8:12))win()
   }else{feedback='Follow the star';streak=0}
  }
  const go=ctl('Start',start)
  let tempo=ctl('Slow down',()=>{slow=!slow;tempo.textContent=slow?'Full speed':'Slow down';if(running){start();if(!echo&&slow&&score>=8)win()}})
  if(slow)tempo.textContent='Full speed'
  let volume=ctl('Sound on',()=>{on=!on;if(bus)bus.gain.value=on?1:0;volume.textContent=on?'Sound on':'Sound off';if(on&&running&&!ctx)start()})
  key=k=>{let j=letters.indexOf(k.toUpperCase());if(j>=0)strike(j)}
  down=x=>strike(clamp(Math.floor((x-16)/82),0,3))
  panel.querySelector('p').textContent=echo?'Listen and watch, then play back two phrases. Tap the keys or use A S D F.':drum?'Tap anywhere when a gold beat reaches the star. Start plays music.':'Play along with Window Lights. Tap a lane on the gold line or press A S D F. Misses keep your score.'
  tick=dt=>{
   if(running){
    song=(clock()-startAt)/length()
    if(echo){
     if(song>=3+turn-.24)accept=true
     else if(song>=0){let j=Math.floor(song);if(j>=index){flash=lane(j);flashed=t;walkTo(57+82*flash,215);index=j+1}}
    }else if(song-index>(slow?.49:.39)){index=Math.max(index+1,Math.floor(song));streak=0;feedback='Next beat'}
   }
   let s=running?song:.74,active=flash>=0&&t-flashed<.31
   if(drum){
    rect(8,78,344,60,'#160e33bb',16);line(18,108,342,108,cream,2)
    glow(86,108,sun,21);text('★',86,107,22,ink)
    for(let j=index;j<index+5;j++){let x=86+(j-s)*92;if(x>22){disk(x,108,14,ink);disk(x,108,10,sun);text('♪',x,109,13,ink)}}
    hero(141,251,3.2,false,active?1:0,1)
    rect(166,208,58,43,'#a22555',8);rect(162,200,66,14,cream,6)
    line(153,225,198,active?201:165,sun,5)
   }else{
    for(let j=0;j<4;j++){
     let x=18+j*82,col=cs[j]
     if(!echo)rect(x,14,78,191,'#160e3b8f',5)
     rect(x,215,78,46,ink,6);rect(x,215,78,active&&flash===j?38:43,active&&flash===j?col:cream,5)
     rect(x+4,216,70,6,col,2);text(letters[j],x+39,241,15,ink)
     if(j)rect(x-11,215,18,25,'#221835',3)
    }
    if(!echo){
     line(18,175,342,175,sun,3);rect(18,160,324,30,'#ffe68a22',4)
     for(let j=index;j<index+5;j++){
      let y=175+(s-j)*68,k=lane(j),x=57+82*k
      if(y<2||y>212)continue
      rect(x-30,y-9,60,22,ink,8);rect(x-29,y-10,58,19,cs[k],7);rect(x-24,y-8,48,3,'#fff9',2)
      text(alternate?icon:'♪',x,y,15,ink)
     }
    }
    approach(dt,tx,215);hero(px,215-Math.sin(Math.PI*acting)*14,echo?2.55:1.37,walking,acting)
    if(flash>=0)sparks(57+flash*82,195,t-flashed,cs[flash])
   }
   const label=!running?'▶  Window Lights':song<0?'Ready   '+Math.ceil(-song):echo?accept?(feedback||'Your turn'):'Listen…':feedback||'Play!'
   rect(97,9,166,27,ink,13);text(label,180,22,label.length>18?12:15,sun)
   status(echo?'Phrase '+(turn+1)+' / 2  ·  '+answer+' / '+(turn+3):(score+' / '+(slow?8:12)+' notes  ·  '+streak+' in a row'))
  }
 }else if(kind==='rally'){
  let pad=180,x=180,y=225,vx=110,vy=-149,live=false,bricks=[],misses=0
  for(let j=0;j<3;j++)for(let i=0;i<6;i++)if((i+j+r)%4!==0)bricks.push({x:14+i*56,y:20+j*30,c:[sun,rose,mint][j]})
  let total=bricks.length
  function aim(x){pad=clamp(x,45,315)}
  down=x=>{aim(x);live=true};move=x=>aim(x);key=k=>{if(k==='ArrowLeft'||k==='ArrowRight')aim(pad+(k==='ArrowLeft'?-25:25))}
  ctl('Serve',()=>live=true)
  panel.querySelector('p').textContent='Tap to serve. Slide or use the left and right keys to return the ball. Break eight blocks. Paddle edges angle the shot.'
  tick=dt=>{
   for(let b of bricks){rect(b.x,b.y,51,23,b.c,6);rect(b.x+5,b.y+3,40,3,'#ffffff77',2)}
   let pw=90+Math.min(60,misses*15);rect(pad-pw/2,235,pw,12,cream,6);rect(pad-12,235,24,12,rose,5)
   if(live){
    x+=vx*dt;y+=vy*dt
    if(x<8||x>352){vx*=-1;x=clamp(x,8,352)}
    if(y<8){vy=Math.abs(vy);y=8}
    let j=bricks.findIndex(b=>x>b.x-6&&x<b.x+57&&y>b.y-6&&y<b.y+29)
    if(j>=0){bricks.splice(j,1);vy*=-1;note(71+bricks.length%6);if(total-bricks.length>=8)win()}
    if(y>=227&&y<246&&vy>0&&Math.abs(x-pad)<=pw/2+6){vx=clamp((x-pad)*3.5,-166,166);vy=-Math.sqrt(39000-vx*vx);y=226;note(62)}
    if(y>278){live=false;misses++}
   }else{x=pad;y=225;vx=pad<180?100:-100;vy=-155;if(demo){x=132;y=142}else {rect(110,144,140,32,ink,14);text('Tap to serve',180,161,17)}}
   hero(pad,267,1.55,live,1,pad<180?1:-1);glow(x,y,mint,8);if(alternate)text(icon,x,y,17);status(total-bricks.length+' / 8 blocks  ·  '+misses+' misses')
  }
 }else if(kind==='arc'){
  let power=236,angle=57,time=0,flight=false,hits=0,miss=0,phase=0,x=72,y=172,feedback='',net=-3
  const hoops=entry[0]==='Hoops',startX=()=>[72,53,87,87][hits],cur=()=>[268,298,248+41*Math.sin(phase*1.26),248][hits]
  const pos=s=>[startX()+power*Math.cos(angle*Math.PI/180)*s,172-power*Math.sin(angle*Math.PI/180)*s+111*s*s]
  function shoot(){if(!flight){feedback='';time=0;x=startX();y=172;flight=true;note(66)}}
  function aim(x,y){if(flight)return;angle=clamp(Math.atan2(172-y,x-startX())*180/Math.PI,37,69);power=clamp(Math.hypot(x-startX(),172-y)*1.45,165,285)}
  down=aim;move=(x,y,d)=>{if(d)aim(x,y)};ctl('Shoot',shoot)
  function adjust(v){if(!flight)power=clamp(power+v,165,285)}
  ctl('− Power',()=>adjust(-4));ctl('+ Power',()=>adjust(4))
  key=k=>{if(k==='ArrowRight'||k==='ArrowLeft')adjust(k==='ArrowRight'?4:-4)}
  panel.querySelector('p').textContent='Drag above the pilot to aim. Score three baskets. On the last shot, aim ahead of the moving hoop.'
  function ball(x,y){
   a.save();a.translate(x,y);a.rotate(time*5)
   if(hoops){
    disk(0,0,11,ink);disk(0,0,9.6,'#f37828')
    line(-9,0,9,0,'#792d1a',1.4);line(0,-9,0,9,'#792d1a',1.4)
    for(let z of [-1,1]){a.beginPath();a.moveTo(z*7,-6);a.quadraticCurveTo(z*2,0,z*7,6);a.stroke()}
    disk(-4,-5,1.9,'#ffcf82')
   }else text(icon,0,0,25)
   a.restore()
  }
  tick=dt=>{
   phase+=dt
   const cx=cur(),cy=[130,104,118,118][hits],R=19+Math.min(9,miss*2)+(relaxed?4:0)
   const post=cx+R+6
   line(post,cy-37,post,230,ink,8);line(post-1,cy-37,post-1,229,'#c7c2d3',4)
   rect(post-8,cy-48,10,52,cream,2);rect(post-8,cy-36,4,26,'#c3393b')
   rect(post-15,213,30,25,ink,3);rect(post-12,214,24,20,'#385991',3)
   for(let k=-3;k<=3;k++){
    let q=cx+k*R/3,wave=Math.sin((t-net)*19)*Math.max(0,1-(t-net)*2)*7
    line(q,cy,cx+(k-1)*R*.22+wave,cy+25,cream,1.4);line(q,cy,cx+(k+1)*R*.22+wave,cy+25,cream,1.4)
   }
   line(cx-R,cy,cx+R,cy,ink,6);line(cx-R,cy,cx+R,cy,'#ff512f',4)
   if(!flight){
    x=startX();y=172
    for(let i=0;i<(relaxed||miss>=2?46:30);i++){
     let [u,v]=pos(i*.041);if(v>236)break;disk(u,v,2.4,ink);disk(u,v,1.65,cream)
    }
   }else{
    let last=y,prevX=x;time+=dt;[x,y]=pos(time)
    if(last<=cy&&y>=cy&&Math.abs(prevX+(x-prevX)*(cy-last)/(y-last)-cx)<R-5){hits++;flight=false;miss=0;feedback='Swish!';net=t;note(81);if(hits===3)win()}
    else if(y>245||x>375){miss++;flight=false;feedback=x<cx+18?'A little more power':'Try less power'}
   }
   let jump=flight?Math.max(0,Math.sin(Math.min(Math.PI,8*time)))*17:0
   hero(startX()-19,225-jump,2.55,false,flight?1:.3,1)
   ball(x,y);sparks(cx,cy,t-net)
   rect(10,9,97,25,ink,11);text('♥'.repeat(hits)+'♡'.repeat(3-hits),58,21,18,sun)
   if(feedback){rect(94,232,172,25,ink,12);text(feedback,180,244,13)}
   status(hits+' / 3 baskets · '+Math.round(angle)+'° · Power '+Math.round(power))
  }
 }else if(kind==='stack'){
  const islands=[[38,230],[152,192],[270,151],[166,103],[64,63]]
  let at=0,dest=1,flight=0,air=false,collected=0,tries=0,from=[38,230],end=from
  const point=(n,time)=>[islands[n][0]+(n===2||n===3?Math.sin(time*1.9+n)*32:0),islands[n][1]]
  function jump(){
   if(air)return
   dest=at+1;from=point(at,t);end=point(dest,t);air=true;flight=0;note(69)
  }
  down=jump;ctl('Jump',jump)
  panel.querySelector('p').textContent='Tap to jump to the next island. Jump when the dotted path turns green. A missed jump returns you to your last perch.'
  tick=dt=>{
   const tolerance=relaxed?44:23+tries*6
   for(let i=0;i<5;i++){
    let [x,y]=point(i,t)
    rect(x-22,y+12,44,12,'#632e4e',5);rect(x-30,y,60,18,'#843a44',6);rect(x-30,y,60,10,'#679743',5);rect(x-29,y,58,4,'#d3eb71',2)
    for(let j=-2;j<=2;j++){rect(x+j*10-2,y+5,4,8+(j%2)*3,'#5c893f');disk(x+j*10,y+3,1.8,cream)}
    if(i!==0&&i<4&&i>collected){glow(x,y-18,sun,11);text(icon,x,y-19+2*Math.sin(5*t),21)}
    if(i===4){line(x-15,y,x-15,y-39,ink,3);rect(x-14,y-39,26,18,rose);text('♥',x-1,y-30,14)}
   }
   let [x,y]=point(at,t)
   if(air){
    flight=Math.min(1,flight+dt/.68)
    x=from[0]+(end[0]-from[0])*flight;y=from[1]+(end[1]-from[1])*flight-48*Math.sin(Math.PI*flight)
    if(flight>=1){
     air=false
     if(Math.abs(point(dest,t)[0]-end[0])<tolerance){at=dest;collected=Math.min(at,3);tries=0;note(73+at);if(at===4)win()}
     else{tries++;note(48)}
    }
   }else if(at<4){
    let [u,v]=point(at+1,t),ok=Math.abs(point(at+1,t+.68)[0]-u)<tolerance
    for(let j=1;j<10;j++)disk(x+(u-x)*j*.1,y+(v-y)*j*.1-48*Math.sin(Math.PI*j*.1),2,ok?mint:cream)
    rect(216,9,138,24,ink,11);text(ok?'Jump now!':'Wait…',285,21,14,ok?mint:sun)
   }
   hero(x,y,1.68,false,air?1:0,at<2?1:-1)
   status(collected+' / 3 parcels · Reach the flag')
  }
 }else if(kind==='catch'){
  let run=false,items=[],n=0,clock=0,score=0,slips=0
  function steer(x){tx=clamp(x,32,328);run=true}
  down=steer;move=(x,y,d)=>{if(d)steer(x)}
  key=k=>steer(tx+(k==='ArrowLeft'?-42:42))
  ctl('Left',()=>steer(tx-48));ctl('Start',()=>run=true);ctl('Right',()=>steer(tx+48))
  tick=dt=>{
   if(run&&(clock-=dt)<=0){items.push({x:35+rnd()*290,y:-14,bad:++n%4===0});clock=.89}
   approach(dt,tx,250)
   if(demo)items=[{x:73,y:126},{x:178,y:61},{x:254,y:98,bad:true}]
   for(let v of items){
    v.y+=dt*(102+score*8-Math.min(slips*4,21))
    disk(v.x,v.y,17,v.bad?'#742b3d':cream);text(v.bad?'✕':icon,v.x,v.y,21,v.bad?rose:ink)
    if(!v.used&&v.y>=189){
     v.used=true
     if(Math.abs(v.x-px)<39){if(v.bad){if(!relaxed)score=Math.max(0,score-1);note(45)}else{note(68+score);if(++score===6)win()}v.y=300}
     else if(!v.bad)slips++
    }
   }
   items=items.filter(o=>o.y<290)
   hero(px,250,2.1,walking,1)
   rect(px-30,188,60,14,'#93462b',6);rect(px-34,185,68,6,sun,3)
   if(!run&&!demo){rect(110,90,140,33,ink,14);text('Tap to start',180,107,16)}
   status(score+' / 6 caught · Drag to move')
  }
 }else if(kind==='aim'){
  let live=false,u=0,hits=0,miss=0,flash=-9,info='Pitch when ready'
  function swing(){
   if(!live){live=true;u=0;info='Watch the ball';return}
   flash=t;live=false
   if(Math.abs(u-1)<.135+Math.min(.13,miss*.045)){hits++;note(76);info='Home run!';if(hits===3)win()}
   else{info=u<1?'Too soon':'Too late';miss++}
  }
  down=swing;ctl('Pitch / swing',swing)
  tick=dt=>{
   if(live&&(u+=dt*(.78+.18*hits))>1.25){live=false;miss++;info='Try again'}
   rect(63,134,56,66,'#f8ce6466',8);for(let j=0;j<6;j++)line(64+j*9,195,70+j*9,185,cream,3)
   hero(42,219,2.4,false,1,1)
   let v=t-flash<.35?1:-1;line(54,188,54+45*v,151,ink,10);line(54,188,54+45*v,151,sun,6)
   let x=325-235*u,y=165-82*Math.sin(u*Math.PI);disk(x,y,12,ink);text(icon,x,y,22);sparks(88,164,t-flash)
   status(hits+' / 3 · '+info)
  }
 }else if(kind==='glide'){
  let y=135,goalY=y,running=false,points=0,waves=[],timer=0,hits=0,pace=1
  function aim(x,v){goalY=clamp(v,22,247);running=true}
  down=aim;move=(x,y,d)=>{if(d)aim(x,y)}
  key=k=>aim(0,goalY+(k==='ArrowUp'?-28:k==='ArrowDown'?28:0))
  ctl('Start',()=>running=true)
  ctl('Higher',()=>aim(0,goalY-36));ctl('Lower',()=>aim(0,goalY+36))
  panel.querySelector('p').textContent='Drag vertically or tap to steer the paper plane. Fly through five glowing gates. Close calls widen the next gate.'
  tick=dt=>{
   if(running){
    y+=clamp(goalY-y,-225*dt,225*dt);timer-=dt
    if(timer<=0){waves.push({x:379,y:62+rnd()*146,rad:36+Math.min(25,hits*6)});timer=1.55}
   }else if(demo){waves=[{x:167,y:90,rad:39},{x:304,y:168,rad:39}]}else text('Tap to fly',180,90,18)
   for(let i=0;i<45;i++){let x=360-(t*120+23*i)%375,v=(i*117)%271;line(x,v,x+11,v+4,'#eeeeff55',1)}
   waves=waves.filter(v=>v.x>-20)
   for(let v of waves){
    v.x-=dt*(91+points*7)
    for(let k of [-1,1])line(v.x,v.y+k*v.rad,v.x,k===1?275:-5,lav,10)
    if(!v.passed){glow(v.x,v.y,sun,7);if(alternate)text(icon,v.x,v.y,18);if(v.x<=65){v.passed=true;if(Math.abs(y-v.y)<v.rad){points++;note(70+points);if(points===5)win()}else{hits++;note(45)}}}
   }
   hero(62,y+3,1.26,false,1,1);a.beginPath();a.moveTo(86,y);a.lineTo(44,y-13);a.lineTo(53,y+14);a.closePath();a.fillStyle=cream;a.fill();line(48,y+2,83,y,rose,3)
   status(points+' / 5 sparks  ·  '+hits+' missed')
  }
 }
 if(demo){
  frame(0)
  if(atlas&&!atlas.complete)atlas.addEventListener('load',()=>{if(b.isConnected)frame(0)},{once:true})
 }else requestAnimationFrame(frame)
}
