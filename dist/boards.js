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
 function ctl(s,fn){if(demo)return {};let e=document.createElement('button');e.textContent=s;e.onclick=()=>{if(!won&&token===id)fn()};bar.append(e);return e}
 function win(){if(won)return;status('✦  Complete  ✦');won=true;note(84);later(()=>memory(level),660)}
 function xy(e){let z=b.getBoundingClientRect();return [(e.clientX-z.left)*360/z.width,(e.clientY-z.top)*270/z.height]}
 if(!demo){
 b.onpointerdown=e=>{if(won)return;b.setPointerCapture(e.pointerId);drag=true;down(...xy(e))}
 b.onpointermove=e=>{if(!won)move(...xy(e),drag)}
 b.onpointercancel=b.onpointerup=e=>{if(drag&&!won)up(...xy(e));drag=false}
 task=k=>{if(!won)key(k)}
 }
 function frame(ms){
  if(!demo&&token!==id)return
  let dt=last?Math.min(.04,(ms-last)/1000):0;last=ms;t+=dt
  let bg=a.createLinearGradient(0,0,0,270);bg.addColorStop(0,palette[0]);bg.addColorStop(1,palette[1]);rect(0,0,360,270,bg)
  for(let i=0;i<63;i++)disk(i*119.83%360,i*97.42%270,.8+.44*Math.sin(t+i),'#ffeec799')
  tick(dt)
  if(!demo&&!won)requestAnimationFrame(frame)
 }
 
 const dir=[-5,1,5,-1]
 function near(n,d){let m=n+d;return m>=0&&m<25&&(Math.abs(d)===5||Math.floor(m/5)===Math.floor(n/5))}
 function target(n){return [80+n%5*50,35+Math.floor(n/5)*50]}
 function cell(x,y){return x<55||x>=305||y<10||y>=260?-1:Math.floor((y-10)/50)*5+Math.floor((x-55)/50)}
 function grid(blocks=[]){
  for(let i=0;i<25;i++){
   let [x,y]=target(i)
   rect(x-24,y-24,48,48,blocks.includes(i)?'#8e75ad':'#ffffff13',8)
   if(blocks.includes(i)){rect(x-20,y-20,40,34,'#c9abce',6);line(x-14,y-13,x+6,y-13,cream,3)}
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
  let push=kind==='rescue',p,boxes,goals,blocks,history=[],turns=0,from,start,fx,fy
  // Mirror these solvable positions using the memory as a seed.
  let flip=n=>(r%2?4-n%5:n%5)+5*(r%4>=2?4-Math.floor(n/5):Math.floor(n/5))
  function init(){
   p=flip(push?22:20);boxes=(push?[11,13]:[0,14,22]).map(flip);goals=(push?[1,3]:[24]).map(flip);blocks=(push?[7,17]:[3,6,12,18]).map(flip)
   history=[];turns=0;[fx,fy]=target(p)
  }
  init()
  function step(d){
   let old=[p,boxes.slice()],q=p
   while(near(q,d)&&!blocks.includes(q+d)){
    q+=d
    if(boxes.includes(q)){
     if(push){
      if(!near(q,d)||blocks.includes(q+d)||boxes.includes(q+d))return
      boxes[boxes.indexOf(q)]=q+d
     }else boxes=boxes.filter(v=>v!==q)
     note(79)
    }
    if(push)break
   }
   if(q===p)return
   history.push(old);p=q;turns++;note(60+turns%6)
   if(push?boxes.every(v=>goals.includes(v)):!boxes.length&&p===goals[0])win()
  }
  arrows(step)
  ctl('Undo',()=>{if(history.length){[p,boxes]=history.pop();turns--}})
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
   let [x,y]=target(p);fx+=(x-fx)*Math.min(1,20*dt);fy+=(y-fy)*Math.min(1,20*dt);glow(fx,fy,rose,19);text(push?icon:'🥄',fx,fy,23)
   status((push?boxes.filter(v=>goals.includes(v)).length+' / 2 crates':3-boxes.length+' / 3 treats')+'  ·  '+turns+' moves')
  }
  panel.querySelector('p').textContent=push?'Swipe or tap to move one step. Push both boxes onto paw prints. You can’t pull them.':'Swipe or tap a direction. Slide until stopped, collect all three treats and finish at the takeout box.'
 }else if(kind==='maze'){
  const blocked=(r%2?[1,3,6,8,13,15,16,18]:[1,6,7,8,3,13,16,18,21])
  let p=0,keys=[4,20],steps=0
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
   glow(...target(p),mint,20);text(icon,...target(p),25)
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
    let lit=demo?j>=0:phase==='watch'&&j>=0&&(!watch||Math.sin(elapsed*6+j*1.8)>.08)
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
  let nodes=[[180,26],[92,105],[268,105],[92,235],[268,235]],edges=[[0,1],[0,2],[1,2],[1,3],[2,4],[3,4],[1,4],[2,3]],trail=[]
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
   status(Math.max(0,trail.length-1)+' / 8 bridges')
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
   tray.push(i);note(64+tray.length*3)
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
  function adjust(i){sides[i]*=-1;note(60+weights[i]);if(!total())win()}
  const total=()=>weights.reduce((s,v,i)=>s+v*sides[i],0)
  panel.querySelector('p').textContent='Tap a weight to move it to the other pan. Split all six weights evenly by mass.'
  down=(x,y)=>{if(y>194&&x>=15&&x<345)adjust(Math.floor((x-15)/55))}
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
   let i=Math.floor((x-10)/68);if(i<0||i>=5)return
   if(selected<0){if(stacks[i].length)selected=i;return}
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
   status(routes.filter((a,i)=>a.length>1&&ends[i].includes(a.at(-1))).length+' / 3 ribbons')
  }
 }else if(kind==='stack'){
  let floors=[[84,192]],x=0,v=1,speed=120,miss=0,cs=[rose,sun,mint,lav]
  function drop(){
   let [left,width]=floors.at(-1),cut=Math.max(x,left),keep=Math.min(left+width,x+width)-cut
   if(keep<8){miss++;speed=Math.max(65,speed*.75);note(43);return}
   if(width-keep<9){cut=left;keep=width}
   floors.push([cut,keep]);speed=Math.min(205,speed+15);note(60+floors.length*3)
   v=floors.length%2?1:-1;x=v===1?0:360-keep
   if(floors.length===7)win()
  }
  down=drop;ctl('Drop',drop);ctl('Reset',()=>{floors=[[84,192]];speed=120;x=0;v=1})
  tick=dt=>{
   let top=floors.at(-1)[1];x+=v*speed*dt
   if(x<0||x+top>360){x=clamp(x,0,360-top);v*=-1}
   function floor(l,w,j,y){rect(l,y,w,27,cs[j%4],6);rect(l+2,y+2,w-4,4,'#ffffff88',2);if(w>30)text(icon,l+w/2,y+15,17)}
   let stack=demo?[[84,192],[97,179],[97,159],[110,146]]:floors
   stack.forEach(([l,w],j)=>floor(l,w,j,228-j*30))
   floor(demo?172:x,stack.at(-1)[1],stack.length,228-stack.length*30)
   status(floors.length-1+' / 6 floors · Misses slow the next drop')
  }
 }else if(kind==='pick'){
  let lane=1,stars=0,rows=[],active=false,delay=0,speed=93,crash=0
  function steer(i){lane=clamp(i,0,2);active=true}
  key=k=>steer(lane+(k==='ArrowLeft'?-1:k==='ArrowRight'?1:0))
  down=x=>steer(Math.floor(x/120));ctl('Left',()=>steer(lane-1));ctl('Start',()=>active=true);ctl('Right',()=>steer(lane+1))
  panel.querySelector('p').textContent='Tap a lane to move. Gather five stars and avoid barriers. A bump slows the road.'
  tick=dt=>{
   for(let j=0;j<3;j++){rect(j*120+4,0,112,270,'#ffffff12',9);for(let i=0;i<8;i++)rect(j*120,(i*40+t*86)%300-20,2,21,'#ffffff70')}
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
   if(!active&&!demo)text('Tap to start',180,112,20)
   glow(60+lane*120,221,t<crash?rose:mint,25);text(icon,60+lane*120,221,28)
   status(stars+' / 5 stars')
  }
 }else if(kind==='measure'){
  let cap=r%2?[5,3]:[7,4],v=[0,0],goal=cap[0]-1,hist=[]
  function pour(i,j){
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
 }else if(kind==='melody'){
  let tune=[0,1,2,1,3,1,2,0,3,2,1,3].map(n=>(n+r)%4),song=0,played=0,streak=0,index=0,running=false,speed=1,flash=-1,until=0
  function strike(k){
   if(!running)return
   flash=k;until=t+.16
   if(k===tune[index%12]&&Math.abs(song-index*.65)<.265){
    note([60,64,67,72][k],.7,.14);index++;played++;streak++
    if(played===8)win()
   }else{streak=0;note(45,.15)}
  }
  function start(){running=true;song=index*.65-1.6;go.textContent='Restart phrase'}
  const go=ctl('Start',start)
  let slow=ctl('Slow down',()=>{speed=speed===1?.58:1;slow.textContent=speed===1?'Slow down':'Full speed'})
  key=k=>{let i=['a','s','d','f'].indexOf(k.toLowerCase());if(i>=0)strike(i)}
  down=x=>{if(!running)start();else strike(clamp(Math.floor((x-16)/82),0,3))}
  panel.querySelector('p').textContent='Tap a lane when a note reaches the gold line, or use A S D F. Land eight notes. Misses don’t erase hits.'
  tick=dt=>{
   if(running)song+=dt*speed
   if(song-index*.65>.265){index++;streak=0}
   const cs=[rose,sun,mint,lav]
   for(let k=0;k<4;k++){
    let x=18+k*82
    rect(x,10,78,250,k===flash&&t<until?cs[k]:'#ffffff11',12)
    rect(x,212,78,48,cs[k],9);text('ASDF'[k],x+39,236,21,ink)
   }
   rect(14,173,330,36,'#ffc57922',7);line(15,191,344,191,sun,3)
   if(demo){running=true;song=-.31}
   if(!running){text('Tap to start',180,95,23);return}
   for(let i=index;i<index+4;i++){
    let y=191+(song-i*.65)*108,k=tune[i%12]
    if(y>=0){rect(25+82*k,y-9,64,18,cs[k],9);text(alternate?icon:'♪',57+k*82,y,15,ink)}
   }
   status(played+' / 8 notes  ·  '+streak+' in a row')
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
   }else{x=pad;y=225;vx=pad<180?100:-100;vy=-155;if(demo){x=132;y=142}else text('Tap to serve',180,161,17)}
   glow(x,y,mint,8);if(alternate)text(icon,x,y,17);status(total-bricks.length+' / 8 blocks  ·  '+misses+' misses')
  }
 }else if(kind==='arc'){
  let power=214,angle=52,x=38,y=224,time=0,flight=false,hits=0,miss=0,phase=0
  const pos=s=>[38+power*Math.cos(angle*Math.PI/180)*s,224-power*Math.sin(angle*Math.PI/180)*s+92*s*s]
  function shoot(){if(!flight){time=0;flight=true;note(66)}}
  function aim(x,y){if(flight)return;angle=clamp(Math.atan2(224-y,x-38)*180/Math.PI,20,75);power=clamp(Math.hypot(x-38,y-224)*1.3,110,255)}
  down=aim;move=(x,y,d)=>{if(d)aim(x,y)};ctl('Shoot',shoot)
  ctl('Less power',()=>{if(!flight)power=Math.max(110,power-6)})
  ctl('More power',()=>{if(!flight)power=Math.min(255,power+6)})
  panel.querySelector('p').textContent='Drag to aim the dotted arc, then shoot. Land inside the gold hoop twice. The second hoop moves.'
  tick=dt=>{
   phase+=dt
   let cx=hits?230+50*Math.sin(phase*1.4):250+r%42,cy=hits?158:190,R=27+Math.min(15,miss*3)
   line(cx,cy, cx,263,lav,5)
   for(let k=-2;k<=2;k++)line(cx+k*R/2,cy,cx+k*R/3,cy+26,'#ffffff80',2)
   line(cx-R,cy,cx+R,cy,sun,5)
   if(!flight){for(let i=0;i<65;i++){let [u,v]=pos(i*.045);if(v>235)break;disk(u,v,2.6,cream)}}
   else{
    let last=y;time+=dt;[x,y]=pos(time)
    if(last<=cy&&y>=cy&&Math.abs(x-cx)<R){hits++;flight=false;note(81);if(hits===2)win()}
    else if(y>250||x>372){miss++;flight=false}
   }
   if(!flight){x=38;y=224}
   text(icon,x,y,25);status(hits+' / 2 goals  ·  '+Math.round(angle)+'°  ·  Power '+Math.round(power))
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
   a.beginPath();a.moveTo(86,y);a.lineTo(44,y-13);a.lineTo(53,y+14);a.closePath();a.fillStyle=cream;a.fill();line(48,y+2,83,y,rose,3)
   status(points+' / 5 sparks  ·  '+hits+' missed')
  }
 }
 if(demo)frame(0);else requestAnimationFrame(frame)
}
