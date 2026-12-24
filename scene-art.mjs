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
 const puzzleTip=p.challenge&&(find?'Drag the lens. Tap the starred clue.':repair?'Tap two pieces to swap. Tap a red piece twice to turn it.':share?'Drag to 50/50. Split, then serve both plates.':'')
 const tip=puzzleTip||(find?'Drag the lens. Tap '+name+'.':repair?'Tap two pieces to swap them.':share?'Balance the plates. Tap Split.':
  claw?'Tap to drop the claw over '+name+'.':guard?'Tap the empty plate to dodge the '+thief+'.':basket?'Slide the basket under '+name+'.':'Tap to shoot when the ring lines up.')
 const goal=puzzleTip?(find?'Follow '+p.challenge.rounds+' trails to '+name+'. '+tip+' Use arrows and Enter, or tap.':
  repair?'Mend '+p.challenge.rounds+' pictures of '+name+'. '+tip+' Match the small picture, left to right. Arrows and Enter also work.':
  'Share '+name+' for '+p.challenge.rounds+' rounds. '+tip+(instant?' Tap the lit plate or use arrows and Enter.':' Tap when the star crosses each ring. Or use arrows and Enter.')):find?tip+' Follow the clues or move with the arrow keys and press Enter.':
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
 // Weather and keepsakes are decorations, drawn behind the hit targets.
 // The small optional picture is a bounded grid of palette indices.
 const paperArt=p.illustration
 const bits=(paperArt?.details||[]).map((detail,j)=>({...detail,
  draw:makeSceneInk(detail.item,detail.color,detail.item==='cookie'&&/heart|心形/i.test(detail.source))?.prop}))
 const colors16=['','#361c36','#fff4d6','#dd374f','#f88899','#e6944a','#ffdb66','#64cce3','#244365','#6ce5ba','#24725c','#71392c','#d0996a','#a483ce','#fffdf8','#ed7039']
 const pixels=[]
 if(paperArt?.icon){
  for(const [row,s] of paperArt.icon.rows.entries())for(let x=0;x<12;x++){
   const k=parseInt(s[x],16)
   if(k)pixels.push([x-6,row-6,colors16[k]])
  }
 }
 function littleSprite(x,y,s,t){
  c.save();c.translate(round(x),round(y));c.rotate(.075*sin(t*2))
  for(const [a,b,color] of pixels)rect(a*s,b*s,s,s,color)
  c.restore()
 }
 function worldInk(t,full=false){
  if(!paperArt)return
  if(instant)t=0
  t=floor(t*15)/15
  const {sky,light}=paperArt
  c.save()
  const wash={dawn:'#ed94762e',noon:'#ffe17914',night:'#1810345f',dusk:'#a8325438'}[light]
  if(wash)rect(0,0,600,360,wash)
  if(sky==='rain'||sky==='snow'||sky==='petals'||sky==='leaves'){
   const rain=sky==='rain',fall=rain?225:sky==='snow'?26:46
   for(let j=0;j<(rain?86:37);j++){
    const x=(622+(j*191+t*(rain?-58:10)+17*sin(j*45+t*1.4))%622)%622-11
    const y=(j*137+t*(fall+j%11))%382-12
    if(rain)line(x,y,x-4,y+12,'#d4f5ff9c',1+j%2)
    else if(sky==='snow')dot(x,y,1+j%3,'#fffef2d9')
    else{
     const color=sky==='petals'?['#ffe6da','#ff9fbc']:['#ffbf67','#e77243']
     rect(x,y,6,3,color[j%2]);rect(x+2*sin(t*3+j),y+2,4,3,color[j%2])
    }
   }
  }
  if(light==='night'||sky==='stars'){
   for(let j=0;j<29;j++)star((j*171+46)%592+4,(j*13+38)%162+5,2.5+1.5*sin(t*2+j),'#fff0b5db')
  }
  const row=bits.slice(0,full?6:3)
  for(let n=0;n<row.length;n++){
   const part=row[n],side=n%2?1:-1,a=t*2+n*1.3
   const x=300+side*(full?258:265)+(part.motion==='glide'?14*sin(a*.63):0)
   const y=(full?88:100)+floor(n/2)*(full?86:113)+(part.motion==='bounce'?-9*abs(sin(a)):part.motion==='perch'?0:4*sin(a))
   const size=full?48:32
   glow(x,y,size*.84,'#ffd271')
   part.draw?.(x,y,size,part.motion==='perch'?0:sin(a)*.1)
   if(part.motion==='twinkle')star(x+17,y-15,4+sin(3*a)*2,'#ffea92')
  }
  if(pixels.length&&!full)littleSprite(558,249+4*sin(t*2),3,t)
  c.restore()
 }
 function keepsake(t,finish){
  if(!pixels.length)return
  const side=finish?1:-1,x=300+side*218,y=83+5*sin(2*t)
  glow(x,y,70,'#ffd47a');dot(x,y,41,base);dot(x,y,38,milk)
  littleSprite(x,y,5,t)
  star(x+29,y-31,6+2*cos(t*2),sun)
 }


// Draw a little wordless prologue or epilogue on the existing stage. Time
// starts at the cut. Each action resolves once, then holds a breathing pose.
const reel=mode==='sequence'?p.sequence?.steps:null
const lastBeat=reel?.[reel.length-1]
const lastArt=lastBeat&&makeSceneInk(lastBeat.item,lastBeat.color,
 lastBeat.item==='cookie'&&/heart|心形|爱心/i.test(lastBeat.name+' '+m.body))?.prop
function sceneShort(t,finish=false){
 const beat=finish?lastBeat:reel?.[0],art=finish&&lastArt||prop
 const act=({share:'share',mend:'repair',guide:'guide',time:'time',collect:'parcel'})[beat?.gesture]||mode
 const meal=act==='guard'||act==='share',paws=act==='guard'&&(actor==='cat'||actor==='dog')
 const ivory='#fffbe3',peach='#ffac89',cherry='#b32952',teal='#257286',shade='#35164079',sides=[-1,1]
 // Snap only choreography, not the frame clock or the user's controls.
 t=instant?2.34:floor(max(0,t)*24)/24
 const move=(a,b)=>smooth((t-a)/(b-a)),jump=(a,b)=>{const u=cap((t-a)/(b-a));return 4*u*(1-u)}
 const breath=sin(t*3.8),pop=jump(.55,1.1)
 function flash(x,y,s=1){
  if(s<.09)return
  glow(x,y,17*s,'#ffb548');star(x,y,10*s,sun);star(x,y,7*s,ivory)
 }
 function jewel(x,y,s,a=0){
  glow(x,y,s*.86,'#ffcf60');art(x,y,s,a)
  for(const k of sides)flash(x+k*s*.48,y-s*(k>0?.32:.08),.75+.34*cos(t*5+k*2))
 }
 // Hand-strung lamps at the outer edges. Keep the middle open for a throw,
 // the crane cable or a high jump.
 function lamps(){
  const rope=x=>34-((x-69)/18)**2
  for(const d of sides){
   for(let j=0;j<18;j++){
    const a=j*10
    line(d>0?a:600-a,rope(a),d>0?a+10:590-a,rope(a+10),base,3)
   }
   for(let j=0;j<5;j++){
    const x=16+31*j,y=rope(x),h=j%2?7:12
    at(d>0?x:600-x,y,1,()=>{
     const col=[ruby,sun,pool,peach,sun][j]
     line(0,0,0,h,base,3);rect(-5,h-1,10,6,base,2)
     glow(0,h+12,23+5*sin(4*t+j),'#ffc653')
     oval(0,h+12,9,11,base);oval(0,h+12,7,9,col);oval(-1,h+10,5,6,'#fff3bc')
     rect(-4,h+6,3,6,ivory,2);rect(-3,h+21,6,3,sun)
    },.14*sin(t*2.7+.35*j+d))
   }
  }
 }
 function cast(){
  for(const k of sides){
   if(k>0&&paws)continue
   const lag=k>0?.14:0,step=move(lag,lag+.56),bounce=jump(.18+lag,.61+lag)
   const joy=finish&&t>.61+lag,hop=joy?(jump(.66+lag,1.21+lag)+.42*jump(1.28+lag,1.65+lag)):0
   const stride=step<1&&!meal,rest=act==='guard'||act==='share'?'fence':'idle'
   const tell=(act==='aim'&&k<0)||(act==='catch'&&k>0)||act==='guide'
   const pose=joy?'cheer':stride?'run':tell?(t<1.02?'setshot':'throw'):rest
   const x=300+k*((meal?174:182)+42*(1-step)-(meal?9:5)*sin(step*PI))
   const y=meal?296:314,s=meal?3.95:act==='repair'?3.05:3.33
   if(!meal){
    oval(x,y+2,60-13*hop,11,shade);oval(x,y+1,39-9*hop,6,'#431c4a74')
    if(bounce>0)for(let m=1;m<4;m++)oval(x+k*(36+m*7),y-4-m*6*bounce,3+m*bounce,3*bounce,'#ffedcdad')
   }
   pilot(x,y-7*bounce-(meal?12:34)*hop,s,pose,-k,k>0)
  }
 }
 function picnic(){
  const swipe=move(.65,1.26)-move(1.36,1.88)
  const follow=finish?move(.32,.94):move(1.08,1.56)
  const rx=462-swipe*26,ry=160+5*sin(4*t)-jump(.68,1.25)*11
  if(paws){
   const fur=charmInks.d
   const wag=sin(t*(actor==='dog'?12:6))
   const tip=rx+105+7*wag,top=196+10*wag
   for(const [color,w] of [[base,24],[fur,16]]){
    line(rx+31,236,rx+88,228,color,w);line(rx+88,228,tip,top,color,w)
   }
   line(tip,top,mix(tip,rx+88,.32),mix(top,228,.32),milk,16)
   oval(rx,240,53,49,base);oval(rx,239,48,44,fur);oval(rx,246,36,35,milk)
   at(rx,ry,179/64,()=>{
    animal(0,0,64,actor,'edc')
    // A blink as the paw lands, a sheepish grin after the dodge.
    if(finish&&t>1.12||abs(t%3.1-.62)<.07)for(let d of sides){
     const x=d*10+1
     oval(x,-2.5,4.1,5,fur)
     line(x-3,-2,x,-5,base,2);line(x,-5,x+3,-2,base,2)
    }
    if(actor==='cat')for(const k of [-1,0,1])poly(charmInks.c,5*k-1,-15,5*k+2,-15,5*k,-10-abs(k)*2)
   },-.07-.16*swipe+.075*breath)
  }
  rect(0,238,600,122,base);rect(0,243,600,117,'#ffdaa9')
  for(let j=0;j<20;j++)rect(j*32,243,16,117,'#df565a4a')
  for(let j=0;j<4;j++)rect(0,245+j*32,600,16,'#df565a4a')
  rect(0,343,600,4,plum);rect(0,347,600,13,cherry)
  for(let j=0;j<25;j++){oval(12+j*24,347,12,8,milk);dot(12+j*24,348,2.3,ruby)}
  const plate=(x,r)=>{
   for(const [v,scale,color] of [[298,1.08,'#98384a66'],[291,1,base],[289,.96,ivory],[288,.87,teal],[288,.83,milk],[285,.71,'#efb89e'],[287,.65,'#f7d8b6']])
    oval(x,v,r*scale,31*scale,color)
   for(let j=-2;j<=2;j++)dot(x+j*13,311-1.8*abs(j),2.4,teal)
  }
  if(act==='share'){
   const part=finish?move(.35,1.22):move(1.25,1.85)*.12
   for(let k of sides)plate(300+k*156,88)
   for(let k of sides){
    const y=204+55*part-47*sin(part*PI)+2*breath
    at(300+k*130*part,y,1-part*.24,()=>{
     c.beginPath();c.rect(0,-95,100*k,190);c.clip();art(0,0,155)
    },k*.14*part)
   }
   for(let k of sides)flash(300+k*(8+94*part),135+67*part+4*breath,.87+.26*sin(t*6+k))
   if(!finish)for(let j=0;j<14;j++)rect(298,137+10*j,4,6,j%2?ivory:sun)
  }else{
   const x=328-(finish?132:97)*follow
   plate(x,113)
   if(!paws){
    const dx=411-68*swipe
    for(const [col,w] of [[base,36],['#bf6844',28]]){
     line(433,224,dx,236+12*swipe,col,w)
     line(dx,236+12*swipe,dx+4,225+12*swipe,col,w*.65)
    }
    line(dx-9,231+12*swipe,dx-5,227+12*swipe,milk,4)
    if(swipe>.14)for(let [ink,w] of [[base,17],[milk,11]])line(408,219,416,240,ink,w)
   }else{
    for(const k of sides){
     const u=k===-1?swipe:0,x=rx+k*44-76*u,y=249+9*u
     for(const [ink,w] of [[base,41],['#ecaa68',33]])line(rx+k*39,227,x,y,ink,w)
     oval(x,y,27,20,base);oval(x,y-1,23,17,milk)
     for(let j of sides)line(x+j*8,y+7,x+j*8,y+13,'#c47c60',3)
    }
   }
   jewel(x,239-16*sin(PI*follow),122,.085*sin(follow*PI*2))
   if(swipe>.1)for(const d of sides)line(361+d*8,183,359+d*14,169,sun,5*swipe)
  }
 }
 function crane(){
  const lift=finish?move(.44,1.3):0,drop=finish?1:move(.66,1.63)
  const x=300+(finish?11*lift*sin(5*t):66*(1-drop)*sin(3.6*t))
  const y=58+96*drop-121*lift,grip=finish?1:move(1.65,2.23)*.55
  for(let j=0;j<10;j++)pixelCharm(['🐰','🧸','⭐','🐈'][j%4],28+j*61,314+5*sin(j*2),72,t)
  oval(300,305,68,12,shade)
  rect(x-6,-1,12,y+2,base);rect(x-3,-1,6,y+1,'#88d5da');rect(x-2,-1,2,y+1,milk)
  jewel(finish?x:300,250-121*lift,119,.055*lift*sin(t*6))
  for(const k of sides){
   const dx=x+k*(78-grip*15),v=y+42
   for(const [col,w] of [[base,22],['#50adb9',14],[ivory,7]]){
    line(x,y,dx,v,col,w);line(dx,v,dx-11*k,v+65,col,w)
   }
   dot(dx,v,10,base);dot(dx,v,6,sun);dot(dx-2,v-2,2,milk)
  }
  dot(x,y,26,base);dot(x,y,22,ruby);dot(x,y,17,cherry);heart(x,y,3.4,sun)
  rect(25,314,550,35,base,9);rect(30,318,540,26,ruby,6)
  rect(30,336,540,8,cherry,3)
  for(let j=0;j<25;j++){const u=48+j*21;dot(u,329,6,plum);dot(u,329,4,(j+floor(t*5))%3?sun:ivory)}
 }
 function catchIt(){
  const fall=cap((t-.35)/1.53),rise=move(.35,1.22)
  const x=300+(finish?0:72*(1-move(.22,1.45))*sin(t*3.3)),bump=finish?pop:jump(1.7,2.18)
  const y=252+8*bump,fy=finish?244-101*rise-45*pop:84+140*fall*fall-14*jump(1.88,2.25)
  oval(x,324,93,14,shade);oval(x,y,92,29,base);oval(x,y,86,24,plum)
  for(let j=0;j<5;j++)flash(300+22*sin(t*4+j),fy+(finish?1:-1)*(62+19*j),.74-j*.13)
  jewel(300,fy,117,.15*sin(4*t))
  at(x,y,1,()=>{
   poly(base,-92,0,92,0,69,74,-69,74);poly('#b75945',-85,3,85,3,65,68,-65,68)
   for(let j=0;j<4;j++)for(let q=-4;q<=4;q++){
    const u=(q-.5)*(16-j),v=16+12*j
    rect(u,v,15-j,10,(j+q)%2===0?'#ffdd96':'#ef9549',3);rect(u+1,v,11-j,3,milk)
   }
   rect(-94,-4,188,22,base,10);rect(-90,0,180,14,sun,8);rect(-86,1,172,5,ivory,3)
   heart(0,34,6.4,base);heart(0,34,5.4,ruby)
  })
 }
 function swish(){
  const flight=finish?cap((t-.17)/1.21):move(.66,1.05)*.03
  const release=finish?1:move(.25,.9)
  const x=mix(169+32*release,382,flight)
  const y=mix(216-48*release,269,flight)-118*4*flight*(1-flight)-12*jump(1.38,1.8)
  const rx=finish?332:324+26*sin(t*3),py=128
  rect(rx-11,136,22,177,base);rect(rx-7,136,14,175,teal);rect(rx-6,136,4,166,pool)
  rect(rx-80,54,160,107,base,12);rect(rx-75,59,150,97,ivory,9);rect(rx-69,65,138,85,'#99dfe6',5)
  rect(rx-40,83,80,48,ruby,5);rect(rx-35,88,70,42,milk,3)
  for(const d of sides)star(rx+d*55,86,8,ivory)
  for(let j=1;j<=7;j++){
   const u=j/8*.74
   if(flight>u)continue
   const dx=mix(201,382,u),dy=mix(168,269,u)-118*4*u*(1-u)
   dot(dx,dy,5,base);dot(dx,dy,3,j%2?ivory:sun)
  }
  const bulge=finish?jump(.89,1.25)*16:0
  oval(rx,py,58,19,base);oval(rx,py,54,15,ruby);oval(rx,py,47,10,plum)
  const ball=()=>jewel(x,y,84+10*flight,.7*flight*PI*2)
  if(flight>.49)ball()
  for(let j=-3;j<=3;j++){
   const l=rx+j*16,h=rx+j*11
   for(let k of sides)line(l,py+9,h+k*9,187+bulge,milk,3)
  }
  line(rx-40,187+bulge,rx+40,187+bulge,milk,4)
  for(let j=0;j<14;j++){
   const a=j*PI/14,b=a+PI/14
   for(let [ink,w] of [[base,11],[sun,6]])line(rx+54*cos(a),py+14*sin(a),rx+54*cos(b),py+14*sin(b),ink,w)
  }
  if(flight<=.49)ball()
 }
 function photo(){
  const split=finish?1-move(.34,1.02):move(.49,1.42),shine=move(1.05,1.95)
  oval(300,311,92,11,shade)
  for(let k of sides){
   const x=300+k*12*split
   at(x,182+k*split*10,1,()=>{
    const clipY=v=>v%2?9:-9
    c.beginPath();c.moveTo(k*98,-117);c.lineTo(k*98,116)
    for(let n=10;n>=0;n--)c.lineTo(clipY(n),22*n-110)
    c.closePath();c.clip()
    rect(-93,-105,186,211,base,7);rect(-88,-100,176,201,ivory,4)
    rect(-77,-90,154,158,grad(-90,70,'#45315e','#e8718d','#ffc48d'))
    for(let j=0;j<12;j++)star(j*41%138-68,j*37%143-83,2+j%4,milk)
    art(0,-10,138)
    line(-47,85,-24,85,peach,3);line(24,85,47,85,peach,3);heart(0,85,3.4,ruby)
    if(split>.1)for(let n=0;n<10;n++)line(clipY(n),22*n-110,clipY(n+1),22*n-88,'#ffd7af',4)
    if(finish){
     const xx=-135+264*shine
     poly('#fff7ec6b',xx-43,66,xx+20,-89,xx+56,-89,xx-7,66)
    }
   },-k*.125*split)
  }
  flash(391,90,.9+.3*breath);flash(209,278,.86+.2*breath)
 }
 // A brass-rimmed lens sweeping a little still life.
 function lens(){
  const lock=finish?move(.1,.78):move(1.55,2.42)*.78
  const X=300+46*(1-lock)*sin(4*t-1.2),Y=174+(1-lock)*30*sin(6*t)
  const r=76+15*lock
  rect(0,0,600,360,'#2019422d')
  const objects=['🎁','💎','🎀','📷','🍓','⭐'].filter(s=>s!==symbol)
  for(let n=0;n<5;n++){
   const u=185+57*n,v=282+15*cos(n*2)
   oval(u,v+21,37,7,shade);pixelCharm(objects[n],u,v,74,t)
  }
  line(X+r*.61,Y+r*.61,X+r*1.25,Y+r*1.25,base,29)
  line(X+r*.61,Y+r*.61,X+r*1.25,Y+r*1.25,'#cb7548',21)
  line(X+r*.71,Y+r*.65,X+r*1.2,Y+r*1.16,peach,5)
  art(300,174,88)
  c.save();c.beginPath();c.arc(X,Y,r,0,2*PI);c.clip()
  dot(X,Y,r,grad(Y-r,Y+r,'#51365e','#825594','#ffb171'))
  stardust(X,Y,t,19,77,79);art(300+(300-X)*.44,174+(174-Y)*.44,143)
  c.restore()
  for(const [k,w] of [[base,15],[sun,9],[milk,3]]){
   c.beginPath();c.arc(X,Y,r,0,2*PI);c.lineWidth=w;c.strokeStyle=k;c.stroke()
  }
  line(X-.74*r,Y-.28*r,X-.38*r,Y-.71*r,'#fff8decc',8)
  flash(X+.62*r,Y-.78*r,1.1+.3*breath)
 }
 function clock(){
  const lock=finish?move(.48,1.08):0
  const a=.7*sin(t*3-1)*(1-lock)
  dot(300,182,100,base);dot(300,182,94,sun);dot(300,182,86,plum)
  for(let j=0;j<12;j++)dot(300+76*sin(j*PI/6),182+76*cos(j*PI/6),5,ivory)
  line(300,72,300+142*sin(a),72+142*cos(a),base,10)
  line(300,72,300+142*sin(a),72+142*cos(a),sun,5)
  dot(300,70,16,base);dot(300,70,11,ruby);star(300,70,7,sun)
  jewel(300+142*sin(a),72+142*cos(a),111,a*.68)
 }
 function trail(){
  const u=finish?move(.16,1.38):move(.62,2.12)*.54
  const x=q=>185+230*q,y=q=>229-101*sin(PI*q)-25*sin(2*PI*q)
  for(let j=0;j<=30;j++){
   const q=j/30
   dot(x(q),y(q),7,base);dot(x(q),y(q),4,q<=u?sun:milk)
   if(j%10===0){
    dot(x(q),y(q),17,base);dot(x(q),y(q),13,q<=u?pool:plum);star(x(q),y(q),9,sun)
   }
  }
  jewel(x(u),y(u)-24+2*breath,97,.1*sin(5*t))
 }
 function parcel(){
  const open=move(.38,1.25),x=300+sin(24*t)*4*(1-open)
  oval(300,310,98,15,shade)
  rect(x-80,220,160,90,base,8);rect(x-75,223,150,81,cherry,7)
  rect(x-75,228,150,65,ruby,6);rect(x-16,224,32,80,sun);rect(x-12,225,7,77,milk)
  at(x-104*open,218-133*open,1-.22*open,()=>{
   for(const d of sides){
    oval(d*26,-29,27,19,base);oval(d*26,-29,23,15,sun);oval(d*26,-27,14,9,cherry)
   }
   rect(-88,-15,176,33,base,7);rect(-84,-11,168,24,ruby,7);rect(-81,-10,162,7,peach,6)
   rect(-16,-12,32,26,sun);heart(0,-18,6,base);heart(0,-19,5,sun)
  },-.52*open)
  if(open>0)jewel(300,216-77*open-34*pop+3*breath,147*open,.045*breath)
  heart(x,265,5,base);heart(x,264,4,milk)
 }
 c.save()
 rect(0,0,600,360,grad(0,360,'#411d4040','#572b5520','#39193770'))
 lamps();cast()
 if(meal)picnic()
 else if(act==='claw')crane()
 else if(act==='catch')catchIt()
 else if(act==='aim')swish()
 else if(act==='repair')photo()
 else if(act==='find')lens()
 else if(act==='time')clock()
 else if(act==='guide')trail()
 else parcel()
 if(finish){
  // Stagger both sparks and hearts so the keepsake stays easy to read.
  for(let j=0;j<34;j++){
   const u=cap((t-.64-.32*rnd(j,5))/1.64)
   if(u<=0||u>=1)continue
   const a=PI*(.16+.68*rnd(j,1)),v=183+99*rnd(j,6)
   const x=300+cos(a)*v*u*1.7,y=195-3*v*sin(a)*u+590*u*u
   if(y<0||y>358)continue
   if(j%4===0)flash(x,y,.67*sin(PI*u))
   else at(x,y,sin(PI*u),()=>rect(-3,-5,6,10,[ruby,pool,ivory,sun][j%4]),u*11+j)
  }
  for(const d of sides){
   const f=move(.82+.13*d,1.43+.13*d)
   if(f<=0)continue
   const x=300+d*(116+3*f),y=93-48*f+4*sin(3*t+d)
   heart(x,y,5.1*f,base);heart(x,y,4.2*f,ruby)
   flash(x-d*26,y-9,.8*f)
  }
 }
 c.restore()
}

 function cameo(t,finish=false){
  if(instant)t=0
  stage(g.id,t,i)
  worldInk(t,true)
  sceneShort(t,finish)
  keepsake(t,finish)
 }
 const card={...g,plan:p,sceneInk,cameo,worldInk,title:p.title||m.place||g.title,story:p.intro||g.story,ending:p.ending||g.ending}
 // Only newly directed cinema memories use the projector. Old gifts keep their original game.
 if(mode==='catalog'&&(p.id===63||p.id===105)&&p.challenge?.twist==='reels'){
  const {pace,rounds}=p.challenge
  const cue=instant?'Choose the strip with arrows on gold.':'Tap when the white arrows meet gold.'
  const help=instant?'One strip is lined up. Tap it or press 1, 2 or 3. Find three matches to reveal each scene.':
   'Watch the lit strip. Tap anywhere or press Space or Enter when its arrows reach the gold marks. Lock three strips to play the scene. Missed it? Wait for the next pass.'
  const seed=Array.from(place+name).reduce((n,s)=>n+s.codePointAt(0),0)
  function projector(api,auto=false){
   const night='#211834',gold='#ffcc4c',white='#fffdf0'
   let lap=0,locks=0,elapsed=0,phase=0,miss=0,wait=0,error=0,complete=false
   const active=()=>[0,2,1,0][lap]+locks
   const correct=()=>[0,2,1,2,0,1,0,1,2,1,0,2][(seed+lap*3+locks)%12]
   const gap=()=>min(46,23-lap*2+miss*7+(api.easy?8:0))
   const shift=()=>round((locks%2?-1:1)*75*cos(phase))
   const ready=()=>abs(shift())<=gap()
   function tap(x){
    if(wait||complete||error>0&&!instant)return
    const j=instant?cap(floor((x-75)/150),0,2):active()%3
    if(instant?j!==correct():!ready()){
     miss=min(miss+1,4);error=.33
     api.say(instant?'Look for arrows level with both gold marks.':'Try again. Watch for the gold flash.')
     return
    }
    api.fx(150+150*j,174,gold)
    locks++;phase=miss=error=0
    if(locks===3){
     wait=instant?.75:1.61
     api.say('Reel '+(lap+1)+' restored!')
    }else{
     wait=instant?.2:.39
     api.say(locks===2?'One more! '+cue:cue)
    }
   }
   function key(k){
    if(instant&&/^[123]$/.test(k))tap(+k*150)
    else if(!instant&&(k===' '||k==='Enter'))tap(300)
    else return false
    return true
   }
   // All three strips share one little animated panorama. Draw it continuously
   // once the joins lock, so the restored frame holds through the applause.
   function picture(t){
    const view=(seed+lap)%4
    const colors=[['#452576','#e25d88','#ffd786'],['#22396e','#389cb4','#ffefbe'],
     ['#251b53','#6053a0','#f6a7a6'],['#278aa9','#82d9db','#ffdd96']][view]
    rect(75,70,450,214,grad(70,284,...colors))
    for(let k=0;k<28;k++)star(81+k*83%447,82+k*29%91,2+sin(t*3+k),milk)
    const moon=lap%2?413:185
    glow(moon,135,69,'#ffe08a');dot(moon,135,29,milk)
    if(view===2)dot(moon+9,128,25,'#494189')
    if(view===0||view===2){
     for(let j=0;j<20;j++){
      const x=75+j*24,y=198-(j*13%54)
      rect(x,y,25,250-y,'#422d61')
      rect(x+6,y-6,11,8,'#422d61')
      for(let k=0;k<6;k++)rect(x+4+k%2*10,y+7+floor(k/2)*12,5,6,(k+j)%3?sun:'#a35781')
     }
     for(let j=0;j<9;j++){
      const x=100+j*51+6*sin(t+j),y=184-(j*33+t*12)%107
      glow(x,y,19,'#ff9b49');rect(x-5,y-7,11,15,ruby,4);rect(x-3,y-6,7,11,sun);rect(x-2,y+2,5,5,white)
     }
    }else{
     for(let j=0;j<6;j++){
      const x=69+j*94,y=150+j*33%48
      poly('#40557e',x-85,227,x,y,x+89,227)
      poly('#fff0dd',x-25,y+24,x,y,x+27,y+24,x+10,y+20,x+2,y+27,x-9,y+17)
     }
     rect(75,207,450,55,'#367f9b')
     for(let k=0;k<28;k++)rect(80+k*171%426+6*cos(t*2+k),212+k*7%40,7+k%13,3,k%3?pool:milk)
    }
    rect(75,245,450,50,night);rect(75,244,450,6,'#eb7890')
    for(const side of [-1,1]){
     const x=300+side*123
     rect(x-45,219,90,68,'#981f49',18);rect(x-40,222,80,64,'#e44655',14)
     pilot(x,263-(locks===3?abs(sin(4*t))*11:0),2.05,locks===3?'cheer':'idle',-side,side>0)
     rect(x-46,252,92,34,'#811e45',12);rect(x-42,254,84,7,ruby,4)
    }
    const y=181+4*cos(t*2)
    glow(300,y,67,'#ffbe52');prop(300,y,74,.09*sin(2*t))
    for(const side of [-1,1])star(300+side*43,y+side*22,8+3*cos(3*t),milk)
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    elapsed+=dt
    if(wait){
     wait=max(0,wait-dt)
     if(!wait&&locks===3&&!complete){
      if(lap+1===rounds){complete=true;api.win()}
      else{lap++;locks=0;phase=0;api.say(cue)}
     }
    }else if(!complete){
     error=max(0,error-dt)
     if(!instant)phase+=dt*({relaxed:.79,steady:.9,brisk:1.08}[pace]||1)*(1+.09*lap+.055*locks)/(1+.16*miss)
     if(auto&&ready()&&abs(shift())<8)tap(300)
    }
    const film=instant?0:floor(elapsed*16)/16,show=locks===3
    rect(0,0,600,360,'#231333aa')
    for(const s of [-1,1])for(let j=0;j<4;j++){
     const x=300+s*(244+j*18)
     rect(x-10,0,21,360,['#651934','#a32147','#cf3952','#811539'][j])
     rect(x-9,0,4,360,'#ff76824d')
    }
    rect(59,53,482,244,night,14)
    for(let k=0;k<23;k++)for(const y of [58,284])rect(77+k*20,y,8,7,show?sun:milk,2)
    const mid=175,hot=active()%3
    for(let j=0;j<3;j++){
     const x=75+150*j,lit=instant||j===hot
     const fixed=show||(!instant&&(j+3-[0,2,1,0][lap])%3<locks)
     const offset=fixed?0:instant?j===correct()?0:(j%2?-42:52):lit?shift():j%2?-57:49
     c.save();c.beginPath();c.rect(x,70,150,210);c.clip()
     rect(x,70,150,210,night)
     c.save();c.translate(0,offset);picture(film);c.restore()
     if(offset)for(let k=0;k<7;k++)rect(x+11+20*k,offset>0?56+offset:286+offset,9,8,'#ebe1ff77',2)
     if(!lit&&!fixed)rect(x,70,150,210,'#24193487')
     c.restore()
     if(show)continue
     if(!instant&&fixed){star(x+75,89,12,night);star(x+75,89,9,gold);continue}
     if(!lit)continue
     const aligned=!instant&&ready()
     const edge=aligned?gold:instant?milk:pool
     for(const d of [0,1]){
      rect(x+147*d,70,3,210,edge);rect(x,70+207*d,150,3,edge)
      const a=d?x+150:x,b=d?-1:1,y=mid+offset
      const w=instant?13:gap()
      rect(d?a-13:a,mid-w,13,w*2,night)
      rect(d?a-10:a,mid-w+3,10,w*2-6,gold)
      for(const h of [13,9])poly(h===13?night:white,a+b*6,y,a+b*(h+16),y-h,a+b*(h+16),y+h)
     }
     if(instant){dot(x+75,90,15,night);fitInk(j+1,x+75,90,24,19,milk)}
    }
    rect(67,6,466,42,night,14)
    fitInk(place,188,27,206,20,milk);fitInk('Reel '+(lap+1)+' / '+rounds,361,27,117,20,sun)
    for(let j=0;j<3;j++)star(441+j*33,27,10,j<locks?gold:'#70516d')
    const title=show?'Scene restored!':error?'Try again':instant?cue:ready()?'Tap now!':wait?'Locked!':'Line up the arrows'
    rect(93,303,414,46,night,14)
    fitInk(title,300,326,388,23,show||!instant&&ready()?gold:milk)
   }
   return {tap,key,draw,solvedView:draw,finished:()=>complete}
  }
  function preview(){
   let demo
   return (t,dt)=>{
    if(!demo||demo.finished())demo=projector(gameAPI(),true)
    stage(g.id,t,i);worldInk(t)
    demo.draw(t,dt)
   }
  }
  return {...card,tip:cue,goal:help,timed:!instant,directed:true,preview,build:api=>projector(api)}
 }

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
     const plan={...p,...step,challenge:null,sequence:null,mode:verb==='mend'?'repair':'share',count:2}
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
    if(t<2.7&&!instant)return cameo(t)
    if(!game||clock>length*4.1){game=quest(gameAPI(),true);clock=0}
    stage(g.id,t,i);worldInk(t)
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
  // Older gifts and individual steps of a sequence use their original one board.
  const ch=!api.quest&&p.challenge,rounds=ch?.rounds||1
  const instruction=api.quest?(repair?'Tap two pieces to swap them.':'Balance the plates. Tap Split.'):tip
  const pace=api.easy?0:ch?.pace==='brisk'?2:ch?.pace==='steady'?1:0
  let lap=0,idle=0,misses=0,rest=0
  const hint=()=>api.easy||misses>=2||idle>4+pace
  function restart(){
   lap++;rest=idle=misses=winAge=t=cue=0
   if(find){clue=0;hideClue()}
   else if(repair)shuffle()
   else deal()
   api.say(instruction)
  }
  function win(a,b){
   if(won||rest)return
   api.fx(a,b,sun)
   if(lap+1<rounds){rest=instant ? .28:.83;api.say('Round '+(lap+1)+' complete!');return}
   won=true;api.win()
  }
  function label(str,x,y,w,accent=milk){
   rect(x-w/2,y-17,w,34,base,9);fitInk(str,x,y,w-15,18,accent)
  }
  function rim(x,y,r,k){
   c.beginPath();c.arc(x,y,r,0,2*PI);c.strokeStyle=k;c.lineWidth=4;c.stroke()
  }

  // Find one lost keepsake. Its position and the nearby objects are fixed
  // for this stop, including the preview, replay and downloaded gift.
  const seat=seed%14
  let slot=seat<7?seat:seat+1
  const x0=j=>86+(j%5)*107,y0=j=>97+floor(j/5)*87
  let a=300,b=184
  let u=x0(slot),v=y0(slot)
  const loot=['🧤','🔑','🌷','🎟','🐰','✉','📷','🧣','💎','🎀','🌙','🍓','☂','🎁','⭐'].filter(h=>h!==symbol)
  // A new picture clue leads to the keepsake. Advance in a full cycle
  // through the hiding places, never leaving it under the previous clue.
  const clues=[]
  if(ch&&find){
   // Prefer details from this memory to the generic trail markers.
   for(const detail of p.illustration?.details||[]){
    if(detail.item===item||clues.some(k=>k[0]===detail.item))continue
    const icon=makeSceneInk(detail.item,detail.color)?.prop
    if(icon)clues.push([detail.item,trimLabel(detail.source,18),icon])
   }
   for(const q of [['🔑','key'],['🌷','flower'],['🎟','ticket'],['📷','camera'],['🌙','moon'],['⭐','star']])
    if(q[0]!==symbol)clues.push(q)
  }
  let clue=0
  const depth=()=>!ch?1:rounds===2?4:rounds===3||lap>1?3:2
  const seeking=()=>clue+1<depth()?clues[(lap*2+clue)%clues.length]:null
  function hideClue(){
   const n=(seed+lap*11+clue*5)%14
   slot=n<7?n:n+1;u=x0(slot);v=y0(slot);a=300;b=184
   idle=misses=0
  }
  function target(x,y,size){
   const q=seeking()
   if(q?.[2])q[2](x,y,size)
   else if(q)pixelCharm(q[0],x,y,size,t)
   else prop(x,y,size,.06*sin(t*3))
  }
  const near=()=>Math.hypot(a-u,b-v)
  function search(){
   const cleared=won||rest,z=smooth(winAge/.55),assist=ch&&hint()
   const r=ch?(assist?126:108-pace*9-lap*6):115-N*6
   if(ch&&!cleared){
    if(ch.twist==='drift'&&!instant){
     u=x0(slot)+8*sin(t*2+slot);v=y0(slot)+6*cos(t*2+slot)
    }
    for(let j=0;j<15;j++){dot(x0(j),y0(j),6,base);dot(x0(j),y0(j),3,milk)}
   }
   if(auto&&!instant&&!cleared){
    const s=smooth((t-1.55)/1.22)
    a=mix(300+191*sin(3*t),u,s);b=mix(184+75*sin(5*t),v,s)
    if(t>3.12)tap(u,v)
   }
   const shade=c.createRadialGradient(mix(a,300,z),mix(b,174,z),0,mix(a,300,z),mix(b,174,z),r+42)
   shade.addColorStop(0,'#ffdb5833');shade.addColorStop(.59,'#ffe7a731')
   shade.addColorStop(1,'#1b1339df');rect(0,0,600,360,shade)
   c.save()
   c.beginPath();c.arc(a,b,r,0,2*PI);c.clip()
   if(!cleared)for(let j=0;j<15;j++)if(j!==slot){
    const x=x0(j),y=y0(j)
    if(abs(a-x)<r+50&&abs(b-y)<r+50){
     if(ch?.twist==='decoy'&&(j+lap)%4===0)target(x,y,70)
     else pixelCharm(loot[(seed+j)%loot.length],x,y,75,t)
    }
   }
   if(!cleared){
    glow(u,v,57,'#ffd340');target(u,v,75)
    if(ch){dot(u+29,v-21,14,base);star(u+29,v-21,10,sun)}
   }
   c.restore()
   if(cleared){
    const x=mix(u,300,z),y=mix(v,174,z)
    glow(x,y,55+z*68,'#ffe563');prop(x,y,75+z*80)
    stardust(x,y,t,17,84,60)
   }else{
    line(a+.72*r,b+.72*r,a+r,b+r,base,19);line(a+.72*r,b+.72*r,a+r,b+r,sun,11)
    rim(a,b,r+3,base);rim(a,b,r,sun)
    const h=near()
    if(ch){
     if(assist&&h>48){
      for(let j=1;j<7;j++)dot(mix(a,u,j/7),mix(b,v,j/7),2+j*.55,sun)
      rim(u,v,40+2*sin(t*4),sun)
     }
     rect(33,307,534,44,base,12);target(61,329,36)
     fitInk(h<48?'Tap to collect':'Find '+(seeking()?.[1]||name),197,329,222,20,sun)
     for(let j=0;j<5;j++)rect(320+j*20,333-j*3,16,8+j*3,h<305-j*57?pool:plum,3)
     for(let j=0;j<depth();j++)star(442+34*j,329,11,j<clue?pool:j===clue?sun:plum)
    }else label(h<48?'Tap to pick up':h<110?'Very close':h<215?'Nearby':'Keep looking',300,327,186,h<110?sun:milk)
   }
  }

  // Each piece is a clipped region of the same illustration. Marks in the
  // corners help distinguish almost symmetrical halves of a ring or letter.
  let cols=N>=4?3:2,w=312/cols,h=118
  let tiles=Array.from({length:2*cols},(_,j)=>(j+1+seed%(2*cols-1))%(2*cols))
  let focus=0
  const upside=new Set()
  function shuffle(){
   held=-1;focus=0
   cols=rounds===2||lap>=(rounds===4?2:1)?3:2;w=312/cols
   const n=cols*2
   // A single cycle guarantees a fresh scramble with n-1 useful swaps.
   tiles=Array.from({length:n},(_,j)=>j)
   for(let j=n-1;j>0;j--){
    const k=(seed*(j+1)+lap*7+j*j+pace+(ch.twist==='rotation'?1:0))%j
    ;[tiles[j],tiles[k]]=[tiles[k],tiles[j]]
   }
   upside.clear()
   if(lap||ch.twist==='rotation')upside.add((seed+lap)%n)
   if(lap&&pace===2)upside.add((seed+lap+3)%n)
  }
  const correctAt=(k,j)=>k===j&&!upside.has(k)
  function swap(j){
   if(held===j){
    held=-1
    if(upside.delete(tiles[j])){
     idle=misses=0;api.fx(228+(j%cols+.5)*w,133+floor(j/cols)*h,sun)
     if(tiles.every(correctAt)){win(385,194);return}
    }else misses++
    api.say(instruction);return
   }
   if(held<0){held=j;api.say(upside.has(tiles[j])?'Tap it again to turn it upright.':'Tap another piece to swap.');return}
   const from=held,keep=tiles[held]
   tiles[held]=tiles[j];tiles[j]=keep
   held=-1
   if(ch){
    if(tiles[j]===j||tiles[from]===from)idle=misses=0
    else misses++
   }
   if(tiles.every(correctAt))win(385,194)
   else{
    if(tiles[j]===j)api.fx(228+(j%cols+.5)*w,133+floor(j/cols)*h,pool)
    api.say(instruction)
   }
  }
  function picture(){
   rect(-156,-118,312,236,'#ffdbad')
   rect(-150,-112,300,224,'#9e4663')
   rect(-145,-107,290,214,lap%2?grad(-107,107,'#20366d','#3896a2','#fad898'):grad(-107,107,'#563c7c','#db7393','#ffbc84'))
   dot(97,-66,23,sun)
   for(let j=0;j<12;j++)star(j%2?118-j:12*j-135,(j*49)%174-86,3+j%4,milk)
   prop(0,0,209)
  }
  function mend(){
   const cleared=won||rest,gap=cleared?0:5
   const next=held>=0?(upside.has(tiles[held])?held:tiles[held]):tiles.findIndex((k,j)=>!correctAt(k,j))
   if(auto&&t>cue+.44&&!cleared){
    cue=t;focus=next;swap(focus)
   }
   rect(35,99,163,139,base,9)
   at(116,168,.49,picture);label(name,116,264,177,sun)
   if(ch){
    label('Round '+(lap+1),116,79,159)
    const turn=upside.size>0
    label(turn?'Red? Tap twice':'Swap two pieces',116,312,195,turn?'#ffb3aa':pool)
   }
   rect(218,64,332,256,base,9)
   for(let j=0;j<tiles.length;j++){
    let x=228+j%cols*w,y=74+floor(j/cols)*h,k=tiles[j]
    c.save();c.beginPath();c.rect(x+gap,y+gap,w-2*gap,h-2*gap);c.clip()
    const turn=upside.has(k)
    if(turn)at(x+w/2,y+h/2,1,()=>at(156-(k%cols+.5)*w,118-(floor(k/cols)+.5)*h,1,picture),PI)
    else at(x+156-k%cols*w,y+118-floor(k/cols)*h,1,picture)
    c.restore()
    if(cleared)continue
    const selected=j===held,correct=correctAt(k,j),help=ch&&hint()&&j===next
    c.strokeStyle=selected?sun:j===focus?milk:turn?ruby:correct?pool:plum
    c.lineWidth=selected?6:3;c.strokeRect(x+4,y+4,w-8,h-8)
    dot(x+21,y+22,14,correct?pool:base);fitInk(k+1,x+21,y+22,23,18,correct?base:milk)
    if(turn){
     dot(x+w-23,y+h-24,17,base);dot(x+w-23,y+h-24,14,ruby)
     fitInk('2×',x+w-23,y+h-24,25,18,milk)
    }
    if(help){rim(x+w/2,y+h/2,24+2*sin(4*t),sun);star(x+w/2,y+h/2,9,sun)}
    if(selected)star(x+w-18,y+19,9,sun)
   }
  }

  // Two plates start with different portions. The cut previews both totals
  // before committing. The final animation parts the actual keepsake.
  let balance=[.31,.63,.39,.68][seed%4]
  let cut=balance>.5?.27:.73
  const tolerance=()=>ch ? .092-.011*pace-.007*lap+(hint() ? .042:0) : .087-.007*N
  const close=()=>abs(cut-balance)<=tolerance()
  const servings=rounds===2?4:2
  let serving=false,served=0,side=0,position=0,flight=0,dropped=0,parting=0
  function deal(){
   balance=[.31,.63,.39,.68][(seed+lap)%4]
   cut=balance>.5?.27:.73
   serving=missedCut=false
   served=position=flight=dropped=0
   side=(seed+lap)%2?1:-1
  }
  function serveHint(){
   const plate=side===1?'right':'left'
   api.say(instant?'Pick the '+plate+' plate. Tap it, or use arrows and Enter.':'Serve when the star reaches the '+plate+' ring.')
  }
  function serve(){
   serving=true;parting=instant?0:.53
   idle=misses=position=0
   serveHint()
  }
  const aligned=()=>abs(position-side)<(instant ? .1 : .19-.032*pace-.015*lap+(hint() ? .23:0))
  function sprinkle(){
   if(flight)return
   if(!aligned()){misses++;serveHint();return}
   flight=instant ? .12:.44;dropped=position
   api.fx(300+side*207,183,sun)
  }
  function topping(dt){
   if(flight){
    flight=max(0,flight-dt)
    if(!flight){
     if(++served===servings){win(300,162);return}
     idle=misses=0;side=-side;serveHint()
    }
   }else if(!instant){
    // The star slows near each plate. After repeated misses it waits there.
    const tempo=1.66+.23*pace+.08*lap
    const phase=idle*tempo+(ch.twist==='rhythm' ? .2*sin(4*idle):0)
    position=misses>=3?side:sin(phase)*side
    if(auto&&aligned())sprinkle()
   }
   const lit=aligned(),x=300+side*207
   rect(61,65,478,53,base,18)
   line(93,91,507,91,plum,10)
   for(let j=1;j<14;j++)dot(93+j*29.57,91,3,milk)
   for(const d of [-1,1]){
    const X=300+d*207
    dot(X,91,24,d===side?sun:pool);dot(X,91,19,plum)
    if(d===side){
     line(X,116,X,151,sun,5)
     poly(sun,X-12,141,X,160,X+12,141)
    }else if(served)star(X,91,13,milk)
   }
   const z=flight&&!instant?1-flight/.44:0
   const X=mix(300+207*(flight?dropped:position),x,z),Y=91+86*z
   glow(X,Y,34,'#ffd450');star(X,Y,16,sun);star(X,Y,9,milk)
   rect(187,291,226,53,base,12);rect(192,296,216,42,lit?pool:sun,8)
   fitInk(instant?'Choose a plate':lit?'Serve now!':'Watch the star',300,317,200,21,base)
   for(let j=0;j<servings;j++){
    const x=300+(j-(servings-1)/2)*37
    dot(x,258,15,base);star(x,258,10,j<served?pool:j===served?sun:plum)
   }
  }
  // Keep the hint in sync after a miss, including a drag past the midpoint.
  let missedCut=false
  function hintCut(){
   if(won||rest||auto||serving)return
   api.say(close()?'Even! Tap Split.':missedCut?'Move the cut a little '+(cut<balance?'right.':'left.'):instruction)
  }
  function setCut(value){
   if(won||rest||serving)return
   cut=cap(value,.08,.92)
   hintCut()
  }
  function split(dt){
   if(auto&&!instant&&!won&&!serving&&!rest){
    cut=mix(balance>.5?.27:.73,balance,smooth((t-.75)/1.72))
    if(t>2.88)tap(300,314)
   }
   if(parting){parting=max(0,parting-dt);idle=0}
   const z=serving?smooth(1-parting/.53):smooth(winAge/.66),half=300+(cut-.5)*132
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
   if(serving){
    for(let j=0;j<served;j++){
     const d=(seed+lap+j)%2?1:-1
     const x=300+d*207+(servings===2?0:j<2?-14:14)
     star(x,176,15,base);star(x,176,11,sun)
     if(!instant&&j===served-1)stardust(x,171,t,9,41,24)
    }
    if(!won&&!rest&&!parting)topping(dt)
    return
   }
   if(won||rest)return
   line(half,65,half,243,'#fff2d8dd',7)
   for(let j=0;j<18;j++)rect(half-2,66+j*10,5,7,base)
   dot(half,251,17,base);dot(half,251,13,sun)
   rect(206,291,188,53,base,12);rect(211,296,178,41,close()?pool:sun,9)
   fitInk('Split',300,315,151,22,base)
  }
  function move(x,y){
   if(won||rest||serving)return
   if(find){a=cap(x,56,544);b=cap(y,79,291)}
   else if(share&&y<284)setCut(.5+(x-300)/132)
  }
  function tap(x,y){
   if(won||rest||flight||parting)return
   if(serving){
    if(instant&&abs(x-300)>88)position=x<300?-1:1
    sprinkle()
   }else if(find){
    move(x,y)
    if(near()<51){
     if(seeking()){
      api.fx(u,v,pool);clue++;t=0;hideClue()
      api.say('Next, find '+(seeking()?.[1]||name)+'.')
     }else win(u,v)
    }else if(ch)misses++
   }else if(repair){
    if(x>=228&&x<540&&y>=74&&y<310)swap(focus=floor((x-228)/w)+cols*floor((y-74)/h))
   }else if(y>=284&&abs(x-300)<103){
    if(close()){if(ch)serve();else win(300,162)}
    else{misses++;missedCut=true;hintCut()}
   }else move(x,y)
  }
  function key(k){
   const dx=+(k==='ArrowRight')-(k==='ArrowLeft'),dy=+(k==='ArrowDown')-(k==='ArrowUp')
   if(dx||dy){
    if(find)move(a+dx*53,b+dy*44)
    if(share&&dx){
     if(serving){if(instant&&!flight)position=dx}
     else setCut(cut+.05*dx)
    }
    if(repair)focus=cap(focus+dx+cols*dy,0,tiles.length-1)
   }else if(k==='Enter'||k===' '){
    if(!won&&!rest){if(repair)swap(focus);else if(find)tap(a,b);else tap(300,314)}
   }else return false
   return true
  }
  if(ch){
   if(find)hideClue()
   else if(repair)shuffle()
   else deal()
  }
  function draw(time,dt){
   if(instant&&auto)dt=0
   if(rest&&(rest-=dt)<=0)restart()
   if(!instant)t+=dt
   if(won||rest)winAge=instant?1:winAge+dt
   else idle+=dt
   if(find)search()
   else if(repair)mend()
   else split(dt)
   if(ch){
    rect(78,8,444,45,base,12);rect(82,12,436,37,plum,9)
    prop(110,30,34);fitInk(place,238,31,214,20,milk)
    for(let j=0;j<rounds;j++){
     const x=490-(rounds-j-1)*37,done=j<lap||j===lap&&(won||rest)
     dot(x,30,16,done?pool:j===lap?sun:base)
     if(done)star(x,30,9,base)
     else fitInk(j+1,x,31,22,18,j===lap?base:milk)
    }
    if(rest)label('Round '+(lap+1)+' complete!',300,327,242,sun)
   }else if(!api.quest)sign(t,repair?tiles.filter(correctAt).length:+won)
  }
  return {draw,move,tap,key,solvedView:draw}
 }

 // Challenge plans are versioned by presence. Existing links keep their
 // original controls below. No model text can supply a movement function.
 if(!calm&&p.challenge){
  const {twist,setup,payoff}=p.challenge
  const rounds=cap(round(+p.challenge.rounds||3),2,4)
  const tempo=({relaxed:.82,steady:1,brisk:1.13}[p.challenge.pace]||1)*(rounds===2?(basket?.86:.76):1)
  const quota=claw?2:aim?2:3
  const target=rounds*quota
  const cue=claw?'Tap over the prize. Tap again to grip.':guard?'Tap the plate with the gold star.':basket?'Slide under '+name+'. Avoid red crosses.':'Drag to aim. Release ahead of the hoop.'
  const help=claw?'Stop the claw over the glow. Squeeze when the jaws go gold. Space also works.':
   guard?'Wait for the paw to reach. Use the gold plate before it grabs your snack. Tap or press 1, 2 or 3.':
   basket?'Slide, tap or use arrows. Catch three per round. A red cross slows the basket briefly.':
   'Point at the gold forecast. Drag to adjust the dotted arc and release to throw, or use arrows and Space. Score twice per round.'
  const drift=twist==='drift',decoy=twist==='decoy',rotate=twist==='rotation',rhythm=twist==='rhythm',trail=twist==='trail',balance=twist==='balance'
  function levels(api,auto=false){
   let score=0,stageNo=0,age=0,beat=0,done=false,pause=0,finishAge=0,hit=0,miss=0,assist=0,streak=0
   let x=300,y=110,u=389,v=225,hold=false,locked=false,drop=0,dest=300,source=300
   let dish=1,next=2,flight=0,focus=1,sticky=0,spoiled=false
   let shot=0,ballX=300,phase=0,last='',delay=0
   const say=s=>{if(last!==s){last=s;api.say(s)}}
   const rate=()=>tempo*(1+.105*stageNo)*(instant?.78:balance?.93:trail?1.05:1)/(1+.18*assist)
   const room=n=>n+assist*7+(balance?6:0)
   const lane=j=>118+j*182
   const pulse=s=>rhythm?s+.22*sin(s*3.1):rotate?s+.24*sin(s*1.5):s
   function cardText(s,Y,W=300,H=35){
    rect(300-W/2,Y-H/2,W,H,base,10)
    fitInk(s,300,Y,W-14,19,milk)
   }
   function header(){
    rect(41,7,518,46,base,12);rect(45,11,510,38,plum,10)
    fitInk(place,154,30,190,19,milk)
    prop(278,30,38);fitInk('Round '+(stageNo+1)+' / '+rounds,364,30,118,18,sun)
    const earned=score-stageNo*quota
    for(let q=0;q<quota;q++){
     const a=443+q*37
     dot(a,30,15,base);star(a,30,9+(q===earned-1?hit*6:0),q<earned?sun:'#965877')
    }
    if(pause>0&&!done){
     glow(300,170,94,'#ffcc54');cardText('Round '+(stageNo+1)+' clear',173,215,47)
    }
    if(miss>0&&!done){rect(42,53,516*miss/.43,4,ruby)}
    if(done&&payoff)cardText(payoff,323,540,44)
   }
   function mistake(s){
    assist=min(5,assist+1);streak=0;miss=.43
    delay=.24;say(s)
   }
   function point(a,b){
    if(done||pause>0)return
    score++;hit=.45;streak++
    api.fx(a,b,sun)
    if(score===target){done=true;api.win();return}
    if(score%quota===0){pause=1.06;say('Next round · '+name);return}
    say(streak>=3?'Nice streak! '+cue:cue)
   }
   function resetRound(){
    stageNo++;age=beat=phase=delay=0
    assist=max(0,assist-1);locked=hold=false
    drop=flight=shot=0;dest=300;spoiled=false;focus=dish
    say(stageNo===rounds-1?'Final round · '+cue:cue)
   }

   // A horizontal lock and a separate depth pass. Missing the second
   // window never loses the first. Both coordinates change with the prize.
   function crane(dt){
    const side=stageNo%2?-1:1
    if(!locked){
     u=300+side*(stageNo%3===1?107:78)+(stageNo||drift?31*sin(age*1.8):0)
     v=230+(rotate?14*sin(age*2):0)
     x=300-side*171*cos(pulse(beat)*.87)
    }
    if(drop)y=mix(v-19,106,smooth(drop/.83))
    else y=locked?110+109*(1-cos(pulse(beat)*1.69))*.5:110
    const ready=locked?abs(y+19-v)<room(19):abs(x-u)<room(38)
    rect(67,71,466,240,base,21);rect(72,75,456,229,ruby,17)
    rect(86,92,428,194,base,10);rect(90,96,420,186,grad(96,282,'#382b60','#775ea1','#f59987'))
    for(let j=0;j<17;j++)dot(99+j*25,85,4,j%2===floor(beat*3)%2?milk:sun)
    for(let j=0;j<11;j++)pixelCharm(j%2?'🧸':'🐰',116+j*37,256+6*sin(j+beat),54,beat)
    for(let j=0;j<10;j++)star(114+j*40,137+j*67%71,3,milk)
    if(decoy){dot(600-u,v,35,plum);prop(600-u,v,57);line(575-u,v-22,625-u,v+22,ruby,6)}
    if(!drop){
     glow(u,v,62,'#ffe66f')
     prop(u,v,75,rotate?.15*sin(beat*4):0)
     star(u+38,v-31,10,sun)
     if(!locked)for(let j=0;j<8;j++)dot(x,144+11*j,3,ready?sun:milk)
     if(trail&&!locked)for(let j=1;j<6;j++)star(300-side*171*cos(pulse(beat-.09*j)*.87),118,7-j,sun)
    }
    const atX=locked?u:x
    rect(atX-4,96,8,y-96,base);rect(atX-2,96,3,y-96,milk)
    if(drop)prop(u,y+18,74)
    for(let d of [-1,1]){
     const w=drop?27:42
     for(let [k,s] of [[base,12],[ready?sun:milk,6]]){
      line(atX,y,atX+d*w,y+13,k,s);line(atX+d*w,y+13,atX+d*(w-10),y+39,k,s)
     }
    }
    dot(atX,y,12,base);dot(atX,y,8,ready?sun:pool)
    cardText(drop?'Got it!':locked?ready?'Grip now!':'Wait for gold…':ready?'Lock now!':name,326)
    if(done&&train){
     const X=590-1200*smooth(finishAge/.86)
     for(let j=0;j<3;j++){
      const a=X+j*208
      rect(a,188,208,66,base,7);rect(a+3,191,202,60,milk,6);rect(a+3,233,202,8,ruby)
      for(let k=0;k<6;k++){rect(a+8+33*k,195,27,31,base,4);rect(a+11+33*k,198,21,24,sun)}
      for(let d of [27,173])dot(a+d,255,8,base)
     }
    }
    if(drop&&!done&&pause<=0){
     drop+=dt
     if(drop>.83)point(u,y)
    }
    if(auto&&!done&&!drop&&ready&&abs(locked?y+19-v:x-u)<16)tap(300,180)
   }

   // The paw telegraphs a lane first. The real escape plate only lights
   // after that tell. A miss repeats a single dodge at a kinder speed.
   const opening=()=>.66+(rhythm&&(score+stageNo)%2?.3:decoy?.16:0)
   function dodge(dt){
    const k=score+stageNo
    next=(dish+1+((k+(rotate?1:0)+(k%3===2?1:0))%2))%3
    const at=lane(dish),to=lane(next),spare=lane(3-next-dish)
    const openAt=opening()
    const open=beat>=openAt&&!flight&&!done
    const swing=cap((beat-openAt+.3)/(1.46+assist*.15))
    const z=cap(flight/.4)
    rect(0,179,600,181,base);rect(0,184,600,176,'#ffdbab')
    for(let j=0;j<16;j++){rect(j*38,184,19,176,'#ed715747');if(j<5)rect(0,193+38*j,600,19,'#e654604b')}
    for(let j=0;j<3;j++){
     const a=lane(j),lit=j===next&&open
     oval(a,258,86,37,'#63264366');oval(a,248,82,39,base);oval(a,245,79,36,milk)
     oval(a,244,73,29,lit?'#ffac28':pool);oval(a,244,68,25,milk)
     dot(a,286,15,j===focus?plum:base);fitInk(j+1,a,286,21,18,j===focus?sun:milk)
    }
    if(open){glow(to,227,65,'#ffb735');star(to,230,22,base);star(to,230,18,sun)}
    if(trail&&open)for(let j=1;j<7;j++)dot(mix(at,to,j/7),219-55*sin(j*PI/7),3,sun)
    if(open||decoy){line(spare-10,226,spare+10,246,ruby,7);line(spare+10,226,spare-10,246,ruby,7)}
    const lift=done?smooth((finishAge-.42)/.37)*59:0
    const paw=at+(drift?24*sin(age*5):0),yy=104+114*(done?smooth(finishAge/.46):flight?smooth(z):smooth(swing))-lift
    const fur=thief==='hand'?'#ffcba9':thief==='dog'?'#db8e5a':'#ffae4f'
    if(thief!=='hand'){
     const who=at+(dish===2?-78:78)
     animal(who,134,91,thief,'edc',.12*sin(beat*4))
     if(petName){rect(who-62,61,124,29,base,8);fitInk(petName,who,75,111,18,sun)}
    }
    rect(paw-24,65,48,yy-58,base,15);rect(paw-20,68,40,yy-64,fur,12)
    for(let j=-1;j<=1;j++){dot(paw+j*15,yy-abs(j)*5,14,base);dot(paw+j*15,yy-abs(j)*5,11,fur)}
    oval(paw,yy-9,24,18,fur);oval(paw,yy-9,13,7,'#ffaf9d')
    rect(paw-25,yy-36,50,11,base,6);rect(paw-22,yy-34,44,6,ruby,5)
    prop(mix(at,to,smooth(z)),221-62*sin(z*PI)-lift,89,.23*sin(z*PI))
    if(!done)cardText(flight?'Safe!':open?'Move to the star!':'Watch the plates…',327)
    if(done||pause>0)return
    if(flight){
     flight+=dt
     if(flight>.4){dish=focus=next;flight=beat=0;point(to,215)}
    }else if(swing>=1){beat=0;mistake('Try again. Look for the gold star.')}
    else if(auto&&open&&beat>openAt+.33)tap(to,236)
   }

   // The glow over the basket is a forecast, not a collision. Crossing
   // the rim with the right item is the only way to score.
   function fall(dt){
    const q=stageNo+score+failures
    const z=cap(beat/((rounds===4?1.67:1.84)+.1*(score%2)))
    const w=rotate?81:drift?85:45,L=[175,421,208,390,151,437,300][q%7]
    const X=cap(L+w*sin(q+z*(rhythm?8:4)),50,550),Y=81+z*203
    const badX=X<300?X+185:X-185,badY=106+z*194
    if(auto)slide(mix(x,X,cap(dt*7)))
    x=mix(x,dest,sticky>0?cap(dt*3):1)
    if(!pause&&!done){
     if(decoy||stageNo>0){
      dot(badX,badY,29,base);dot(badX,badY,25,ruby)
      for(let d of [-1,1])line(badX-10,badY+10*d,badX+10,badY-10*d,milk,6)
      if(!spoiled&&badY>261&&abs(x-badX)<52){sticky=.43;spoiled=true;say('Red slows you down. Follow the glow.')}
     }
     oval(X,339,28,5,'#34183888')
     for(let j=0;j<(trail?7:3);j++)if(Y>104+17*j)star(X+9*cos(3*beat+j),Y-24-17*j,5,milk)
     glow(X,Y,55,'#ffc839');prop(X,Y,67,.24*sin(beat*3))
     if(z>=1){
      if(abs(x-X)<room(70))point(X,Y)
      else {failures++;mistake('Catch at the rim. Follow the glow.')}
      beat=0;spoiled=false
     }
    }
    oval(x,342,74,7,'#2c15379c')
    at(x,295,1,()=>{
     oval(0,0,73,18,base);oval(0,0,68,14,plum)
     for(let j=0;j<score%3+(pause||done?3:0);j++)prop((j-1)*32,-7,45)
     poly(base,-72,0,72,0,55,47,-55,47);poly('#b4543c',-68,4,68,4,52,43,-52,43)
     for(let j=0;j<3;j++)for(let k=-4;k<5;k++)rect(k*11-5+(j%2)*3,14+j*10,9,7,(k+j)%2?'#ffc989':'#ec9e5a',2)
     rect(-72,2,144,11,sticky>0?ruby:sun,5);heart(0,23,4,ruby)
    })
   }
   let failures=0
   const slide=z=>dest=cap(z,66,534)

   // Predict the moving ring at impact. Releasing anywhere is legal.
   const rimAt=s=>300+157*sin(pulse(s)-1.5)+(drift?32*sin(s*2.1):0)
   function shoot(dt){
    const speed=rate()*.94,seconds=1.12,ring=rimAt(phase),forecast=rimAt(phase+speed*seconds)
    const dx=stageNo&&drift?25*sin(phase):0
    if(!shot)source=300+95*sin(score*3.8)
    if(decoy&&stageNo>0){
     oval(600-ring,166,41,13,base);oval(600-ring,166,35,8,plum)
     for(let d of [-1,1])line(590-ring,166+d*10,610-ring,166-d*10,ruby,5)
    }
    if(trail)for(let j=1;j<7;j++)dot(rimAt(phase+speed*j*.15),130,3,sun)
    const z=cap(shot/seconds),landing=shot?ballX:cap(dest+dx,45,555)
    if(!shot&&!done&&!pause){
     if(auto){dest=forecast-dx;if(beat>.98)tap(dest,181)}
     for(let j=1;j<=11;j++){
      const k=j/11
      dot(mix(source,landing,k),mix(278,136,k)-107*sin(k*PI),j===11?6:3,j===11?sun:milk)
     }
     for(let d of [-1,1])line(forecast+d*13,78,forecast,92,sun,7)
    }
    for(let q=0;q<7;q++)line(ring-44+q*15,132,ring-31+q*10,181,milk,2)
    oval(ring,133,59,24,base);oval(ring,133,55,20,ruby);oval(ring,133,47,14,plum)
    for(let j=0;j<9;j++)dot(ring+51*cos(PI*j/8),133+16*sin(PI*j/8),3,milk)
    const px=mix(source,landing,z),py=mix(278,136,z)-107*sin(PI*z)
    pilot(source-73,325,1.88,'throw',1)
    if(!pause&&!done)prop(px,py,72-z*16,z*5.7)
    else if(done)prop(ring,136+142*smooth(finishAge/.78),55,finishAge*3)
    if(shot&&z>=1&&!done&&!pause){
     shot=beat=0
     if(abs(px-ring)<room(48))point(ring,132)
     else mistake('Aim under the gold arrow. Try again.')
    }else if(shot&&!done&&!pause)shot+=dt
    if(!pause&&!done)phase+=dt*speed
   }
   function tap(a,b){
    if(done||pause||delay>0&&!basket)return
    if(claw){
     if(drop)return
     if(!locked){
      if(abs(x-u)>room(38)){mistake('Wait until the dotted line turns gold.');return}
      locked=true;beat=0;api.fx(u,125);say('Tap again when the jaws glow.')
     }else if(abs(y+19-v)<room(19)){drop=.001;point(u,v)}
     else mistake('Still lined up. Wait for gold.')
    }else if(guard){
     if(flight||b<143)return
     focus=cap(floor((a-27)/182),0,2)
     const open=opening()
     if(beat<open){say('Wait for the gold plate.');return}
     if(focus===next)flight=.001
     else mistake('Move to the gold star.')
    }else if(basket)slide(a)
    else if(!shot){dest=cap(a,45,555);hold=true;if(auto)up(a,b)}
   }
   function up(a){
    if(!hold||done||pause||shot)return
    hold=false;dest=cap(a,45,555)
    ballX=cap(dest+(stageNo&&drift?25*sin(phase):0),45,555);shot=.001
   }
   function move(a){
    if(done||pause)return
    if(basket)slide(a)
    else if(aim&&hold)dest=cap(a,45,555)
   }
   function key(k){
    if(done||pause)return false
    const d=+(k==='ArrowRight')-(k==='ArrowLeft')
    if(guard&&/^[123]$/.test(k))tap(lane(+k-1),236)
    else if(d&&basket)slide(x+d*54)
    else if(d&&guard)focus=(focus+3+d)%3
    else if(d&&aim)dest=cap(dest+d*25,45,555)
    else if((k==='Enter'||k===' ')&&!basket){tap(aim?dest:lane(focus),236);if(aim)up(dest)}
    else return false
    return true
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    age+=dt
    if(done)finishAge+=dt
    else if(pause>0){pause=max(0,pause-dt);if(!pause)resetRound()}
    else beat+=dt*rate()
    delay=max(0,delay-dt)
    if(aim)shoot(dt)
    else if(claw)crane(dt)
    else if(guard)dodge(dt)
    else fall(dt)
    hit=max(0,hit-dt);miss=max(0,miss-dt);sticky=max(0,sticky-dt)
    header()
   }
   return {finished:()=>done&&finishAge>1.1,tap,key,move,up,cancel(){hold=false},draw,solvedView:draw}
  }
  function watch(){
   let demo,age=0
   return (t,dt)=>{
    if(t<2.7&&!instant)return cameo(t)
    if(!demo||demo.finished()||age>36){demo=levels(gameAPI(),true);age=0}
    stage(g.id,t,i);worldInk(t)
    c.save();demo.draw(age,dt);c.restore();age+=dt
   }
  }
  return {...card,tip:cue,goal:help,timed:true,directed:true,preview:watch,build:api=>levels(api)}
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
   if(t<2.7&&!instant)return cameo(t)
   if(!sim||clock>(claw?3.45:repair?6.5:5)){sim=build(gameAPI(),true);clock=0}
   stage(g.id,t,i);worldInk(t)
   c.save();sim.draw(clock,dt);c.restore();clock+=dt
  }
 }
 return {...card,tip,goal,timed:!calm,directed:true,preview,build:api=>build(api)}
}

}
