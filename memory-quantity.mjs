// An explicit count refers to a named set of objects. Addresses, scores,
// times, dates, ages and the number of rounds do not count as objects.
export function memoryQuantity(k,mode){
 if(!k?.p||k.p.edition!==2||k.p.chosenPlay||!['stack','herd'].includes(mode))return null
 const body=String(k.memory||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ')
 if(mode==='stack'&&k.item==='pancake'){
  // The height of the bottle is a rule the players made up at breakfast.
  // Use the actual bottle as the finish line. Never infer a stack from a
  // request to flip, decorate, photograph or simply share breakfast.
  const english=/\b(?:stack(?:ed|ing)?|pil(?:e|ed|ing))\b.{0,56}\bpancakes?\b.{0,51}\b(?:as high as|as tall as|to the top of|the height of|level with)\b.{0,20}\b(?:syrup bottle|bottle of (?:maple )?syrup)\b/u
  const chinese=/(?:松[饼餅]|煎[饼餅]|[热熱]香[饼餅]).{0,10}[叠疊堆].{0,24}(?:糖浆瓶|糖漿瓶).{0,7}高/u
  const words=body.split(/[.;?!。！？；]|\b(?:but|instead)\b|但是|而是/u).find(s=>english.test(s)||chinese.test(s))
  if(!words||/\b(?:not|never|without|didn't|couldn't|almost|hoped|wanted|planned|thought|imagined|supposed to|if|would|photo|watch(?:ing|ed)?|failed|collapsed|fell|wonky|burnt|burned|extra)\b|[没沒]|本[来來]|想要|[计計][划劃]|差[点點]|翻面|[烧燒]焦|[摔倒]/u.test(words))return null
  if(/\b(?:fell over|toppled|knocked over|burnt|burned|collapsed|missed the mark)\b|倒了|翻倒|[烧燒]焦/u.test(body))return null
  const quantity=words.match(/\b(?:stack(?:ed|ing)?|pil(?:e|ed|ing)) (?:exactly )?(?:(one|two|three|four|five|six|seven|[1-7]) |the |our )?pancakes?\b|(?<![零十百\d])([一二两兩三四五六七1-7])(?:[张張个個片块塊])?(?:松[饼餅]|煎[饼餅]|[热熱]香[饼餅])/u)
  if(!quantity&&(!chinese.test(words)||/[\d零一二两兩三四五六七八九十百]/u.test(words.split(/[叠疊堆]/u)[0])))return null
  const q=quantity?.[1]||quantity?.[2],value={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,一:1,二:2,两:2,兩:2,三:3,四:4,五:5,六:6,七:7}
  const count=q?value[q]||Number(q):6
  if(count<3)return null
  return {count,syrup:true,explicit:!!q}
 }
 const herd=mode==='herd',book=k.item==='book'
 if(herd?!['dog','cat'].includes(k.item):!book)return null
 const pet=k.item==='dog'?'(?:dogs?|pups?|puppy|puppies|beagles?|corgis?|chihuahuas?|terriers?|retrievers?)':'(?:cats?|kittens?|kitties)'
 const object=book?'(?:books?|textbooks?|notebooks?|novels?|paperbacks?|hardcovers?|volumes?)':pet
 const cn=book?'(?:本|册|冊)(?:[蓝藍红紅绿綠白黑黄黃紫]色?的?)?(?:书|書|课本|課本|小说|小說|笔记本|筆記本)':k.item==='dog'?'[只隻条條]小?狗':'[只隻]小?[猫貓]'
 const names={one:1,two:2,both:2,three:3,four:4,five:5,six:6,一:1,二:2,两:2,兩:2,三:3,四:4,五:5,六:6}
 const n=/\b(one|both|two|three|four|five|six|[1-6]) (?:of (?:the |our |my |your ))?(?:(?:the|my|your|our|little|tiny|big|small|blue|red|pink|green|brown|yellow|orange|black|white|purple|new|old|used|heavy|thick|thin|library|school|striped|hardback|paperback|hardcover|leather|dusty|fuzzy|fluffy|golden|lost|stray) ){0,4}/.source
 const pattern=new RegExp(n+object+'\\b|(?<![0-9十百])([一二两兩三四五六1-6])'+cn,'gu')
 const counts=new Set()
 let nearAction=false
 for(const m of body.matchAll(pattern)){
  const number=m[1]||m.at(-1)
  const count=names[number]||Number(number)
  if(!count||count>6)continue
  const a=body.slice(0,m.index).split(/[.!?;。！？；]|\b(?:but|instead)\b/).at(-1)
  const b=body.slice(m.index+m[0].length).split(/[.!?;。！？；]|\b(?:but|instead)\b/)[0]
  if(/\b(?:not|never|without|almost|didn't|couldn't|wished|wanted|planned|forgot|pretended|thought|imagined|at least|more than|around|about|of|all but)\b.{0,35}$|没|沒|差点|想要|假如|大约|大約|至少|多于|多於/u.test(a))return null
  if(/^\s*(?:shelves|towers?|pages|covers?|cases?|shops?|stores?|club|sets?|boxes|photos?|toys?|collars?|treats?|stickers?|piles?|left|missing|each|per |from |out of |at a time|more|and (?:one|two|a |another |the |our |three)|or )\b|架|店|封面|的照片/u.test(b))return null
  const action=herd?/\b(?:herded|guided|led|rounded|steered|coaxed|walked|chased|got|ushered|brought|ran|followed)\b|赶|趕|带|帶|跑|引|进|進/:/\b(?:stacked|stacking|stack|piled|piling|balanced)\b|叠|疊|摞|堆/
  const rightPlace=!herd||/\b(?:gate|pen|kennel|yard|garden|barn|fence|inside|back in)\b|门|門|院|圈|栏|欄/.test(a+b)
  if(action.test(a.slice(-57)+' '+b.slice(0,64))&&rightPlace)nearAction=true
  counts.add(count)
 }
 if(!nearAction||counts.size!==1||/\b(?:one more|another (?:dog|puppy|cat|kitten|book)|one of (?:the|my|our|your)|never made it|still missing|fell over|collapsed|escaped again|almost all)\b|又跑了|倒了|塌了|还有一|還有一/u.test(body))return null
 const count=Array.from(counts)[0]
 const bolted=herd&&/\b(?:bolted|locked|latched|shut|closed)\b.{0,22}\b(?:it|gate|door)\b|关上|關上|锁上|鎖上|闩上|閂上/.test(body)
 return {count,bolted}
}

export function stackVolumes(k,facts){
 const count=facts.count
 const {sin,cos,abs,min,max,round,PI}=Math
 const clamp=(q,a=0,b=1)=>min(b,max(a,q)),mix=(a,b,q)=>a+(b-a)*q
 const still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const zh=k.zh||/[\u3400-\u9fff]/u.test(k.memory),tr=(en,cn)=>zh?cn:en
 const syrup=facts.syrup===true
 const tip=syrup?tr('Tap to drop each pancake. Stack them as high as the syrup bottle.','轻点放下松饼，叠到糖浆瓶盖那么高。'):tr('Tap to stack '+count+(count===1?' book.':' books.')+' Line up the spines before each drop.','看准时机轻点，叠好'+count+'本书。让书脊对齐。')
 const goal=syrup?tip+tr(' Line up the edges. Press Space or Enter to drop, or wait for another pass.','对齐边缘，按空格或回车放下。错过了就再等一轮。'):tip+tr(' Press Space or Enter on a keyboard. A book that slips comes back for another try.','也可以按空格或回车。没放稳的书会回到手里。')
 const colors={red:['#b43252','#eb655e'],pink:['#cc506b','#f58aa3'],purple:['#67459d','#aa75bd'],blue:['#354a91','#408ada'],
  black:['#221f39','#454662'],green:['#20645c','#4ba675'],yellow:['#ac6236','#f8ba53'],orange:['#ae3d36','#fa8840'],white:['#ceb9aa','#fff5d2'],brown:['#783843','#ad6348']}
 const [spine,cover]=colors[k.color]||colors.brown
 const ink='#301e3c',paper='#ffe8c0',sun='#ffca59',mint='#88ffbe',muted='#683145'
 const diner=syrup&&/\b(?:diner|restaurant|caf[eé]|cafeteria|cafetería)\b|餐厅|餐廳|餐馆|餐館|咖啡店/iu.test(k.memory)
 const night=syrup&&/\b(?:late shift|night|midnight|evening)\b|晚上|深夜/iu.test(k.memory)
 const ys=293,H=syrup?min(34,round(154/count)):min(34,165/count)
 function pancake(x,y,i,rot,w){
  const mid=round(w*.5),h=round(H),top=-h+4
  const {oval:disc,box}=pancakeTools(c)
  c.save();c.translate(round(x),round(y));c.rotate(rot)
  // Keep the visible top as an oval with bubbles and a toasted rim.
  // A different offset in each layer breaks up the repeated silhouette.
  c.rotate(.012*sin(i*7))
  const size=mid-3,depth=min(12,round(H*.44))
  for(let j=2;j>=top;j-=3)disc(0,j,mid,depth+3,ink)
  for(let j=0;j>=top;j-=3)disc(0,j,size,depth,j>top*.29?'#a74734':i%2?'#f0943b':'#df7737')
  for(let r=0;r<11;r++){
   const xx=round(-mid+10+(w-20)*((r*23+i*13)%81)/81)
   box(xx,1+r%3*2,3+r%2,2,r%3?'#b74932':'#ffc769')
  }
  disc(0,top,size,depth,'#ffe38d')
  disc(0,top,size-6,depth-2,'#d87528')
  disc(0,top,size-10,depth-3,i%2?'#ffbf57':'#ffcc68')
  for(let r=0;r<16;r++){
   const x=(size-17)*cos(r*2.4+i*1.8),y=top+(depth-4)*sin(r*2.4+i*1.8)
   disc(round(x*.81),round(y*.82+top*.18),3+r%4,1+(r%3?0:1),r%4?'#ed9b39':'#ffdd84')
  }
  box(-mid+16,top-depth+4,24,2,'#fff2a6')
  box(-mid+29,top-depth+2,14,2,'#fff2a6')
  c.restore()
 }
 function book(x,y,i,rot=0,w=133){
  const W=round(w/2),h=round(H)
  c.save();c.translate(round(x),round(y));c.rotate(rot)
  rect(-W-3,-h-2,w+6,h+4,ink,6)
  rect(-W,-h,w,h,spine,5)
  rect(-W+4,-h,w-6,4,cover,2)
  rect(-W+2,-h+5,w*.53,h-10,cover,2)
  rect(-W+4,-h+6,5,h-12,spine)
  rect(-W+14,-h+5,2,h-9,sun);rect(-W+18,-h+5,2,h-9,sun)
  rect(-W+27,-h/2-5,24+i*5%15,9,spine,2);rect(-W+30,-h/2-2,18+i*5%15,2,paper)
  rect(9,-h+5,W-9,h-10,paper,2)
  for(let j=0;j<3;j++)rect(11,-h+9+4*j,W-14-j%2*10,1,'#daa16b')
  if(i%2===1){rect(W-20,-h+9,8,h-6,ink);rect(W-19,-h+9,6,h-7,sun)}
  c.restore()
 }
 let shelves
 function bookshop(){
  const draw=()=>{
   rect(0,0,600,360,grad(0,301,'#321d38','#673947','#321939'))
   for(let j=0;j<4;j++){
    const x=j*151+3
    for(let i=0;i<4;i++){
     const y=i*71+78
     for(let a=0;a<12;a++){
      const rx=x+9+11*a,h=26+(13*j+7*a+11*i)%30
      const tone=['#682e4c','#af6357','#6c5669','#82605e','#394252','#5d7470','#9d754d'][(a*3+i*5+j)%7]
      rect(rx,y-h,9,h,tone,2);rect(rx+2,y-h+4,3,4,'#fbd59b73')
      if((a+j+i)%3!==0){rect(rx,y-h+10,9,2,'#2715288a');rect(rx,y-6,9,1,'#edbb7b89')}
     }
     rect(x,y,151,10,ink);rect(x,y,151,5,'#aa5840');rect(x,y,151,2,'#df9d66')
    }
    rect(x-4,0,12,302,ink);rect(x-2,0,6,302,'#a6644e')
   }
   rect(145,32,311,268,ink,8);rect(150,35,301,260,'#925751',6)
   rect(156,40,289,265,grad(34,280,'#593547','#b66a55','#fbb56c'))
   for(let i=0;i<10;i++){
    const x=156+i*28
    rect(x,41,2,251,'#6027374d');rect(x+2,41,2,251,'#f6a67529')
   }
   for(const x of [177,422])for(let i=0;i<4;i++)star(x,81+i*52,4,'#ffd68778')
  }
  // Cache the shelves on a separate surface. The draw calls above all
  // use the current canvas, including the standalone player's context.
  if(!shelves&&typeof document!=='undefined'){
   const host=c,layer=document.createElement('canvas')
   layer.width=600;layer.height=360
   const brush=layer.getContext?.('2d')
   if(brush&&brush!==host){
    try{c=brush;draw();shelves=layer}finally{c=host}
   }
  }
  if(shelves)c.drawImage(shelves,0,0)
  else draw()
 }
 function draw(t,pile,q,review=false){
  const time=still?0:t
  c.save()
  if(k.stage?.complete&&k.stage.naturalWidth)c.drawImage(k.stage,0,0,600,360)
  else if(syrup){
   pancakeRoom(c,diner,night)
   rect(0,210,600,89,'#843e40')
   rect(0,213,600,80,'#dc8953')
   for(let j=0;j<17;j++){
    rect(j*38,215,2,77,'#7c3953')
    rect(j*38+2,215,4,77,'#fbbb79')
   }
   rect(0,214,600,6,'#ffe598');rect(0,220,600,5,'#ac544f')
  }
  else if(/\b(?:book ?store|bookshop|library|bookcase|shelves)\b|书店|書店|图书馆|圖書館/u.test(k.memory.toLowerCase()))bookshop()
  else k.sceneBack?.(time)
  rect(0,0,600,306,grad(0,305,'#48283f18','#3a1e364d','#4e273833'))
  // The counter has a brass edge and warm patches cast by two lamps.
  if(!syrup)for(const [x,y] of [[67,98],[533,114]]){
   line(x,0,x,y,ink,5);rect(x-7,y-12,14,19,muted,2)
   glow(x,y+8,72,'#ffd08b')
   dot(x,y+6,11,'#ffe9ab')
   poly(ink,x-33,y+4,x-14,y-10,x+13,y-10,x+33,y+4,x+33,y+10,x-33,y+10)
   poly('#bd5458',x-27,y+5,x-12,y-7,x+11,y-7,x+27,y+5)
   rect(x-27,y+4,54,4,sun)
  }
  rect(0,292,600,68,ink)
  for(let j=0;j<4;j++){
   const y=296+17*j
   rect(0,y,600,16,j%2?'#965544':'#ac6249')
   for(let i=0;i<5;i++){const x=i*134+j*57%97;rect(x,y,3,17,ink);rect(x-37,y+4,33,2,'#d6835b')}
  }
  rect(0,296,600,4,sun)
  const finished=pile.length===count
  if(typeof pilot==='function'){
   pilot(syrup?85:104,294,1.73,finished?'cheer':'idle',1,true)
   pilot(syrup?532:496,294,1.73,finished?'cheer':'idle',-1)
  }
  const level=pile.length,base=pile.at(-1)?.x||300
  oval(300,298,88,8,'#391c395e')
  if(syrup){
   const y=ys-H*count-7
   oval(445,297,49,8,'#391c395e')
   oval(300,295,111,12,ink);oval(300,294,108,9,'#6680ab')
   oval(300,291,105,8,'#f5f5d6');oval(300,291,90,5,'#bfdfec')
   pancakeBottle(c,445,y,H*count+7)
   for(let x=207;x<=407;x+=13)rect(x,y,8,3,finished?mint:paper)
   poly(ink,194,y,204,y-8,204,y+8);poly(sun,197,y,202,y-4,202,y+4)
  }
  const layer=syrup?pancake:book
  pile.forEach(({x,w},j)=>layer(x,ys-j*H,j,0,w))
  if(!finished&&q){
   const ok=abs(q.x-base)<=q.limit,ready=q.phase==='move'
   if(ready){
    for(const x of [base-57,base+57]){
     for(let j=0;j<10;j++)dot(x,mix(q.y+8,ys-level*H-8,j/10),1.5,ok?mint:paper)
    }
    line(base-55,ys-level*H-2,base+55,ys-level*H-2,ok?mint:sun,3)
   }
   layer(q.x,q.y,level,q.rot,q.w)
   if(ready&&ok){star(q.x-q.w/2-13,q.y-H/2,7,mint);star(q.x+q.w/2+13,q.y-H/2,7,mint)}
  }
  if(!review){
   rect(215,310,170,39,ink,9);fitInk(level+' / '+count,300,329,92,22,paper)
   for(let i=0;i<level;i++)dot(211-12*i,329,4,mint)
  }
  c.restore()
 }
 function make(s){
  let pile=[],phase='move',x=123,y=101,rot=0,u=0,points=0,from=123
  const help=clamp(s.assist||0,0,3),limit=45+help*6
  const width=()=>145-5*pile.length
  const target=()=>pile.at(-1)?.x||300
  const drop=()=>{
   if(phase!=='move'||!s.live)return
   from=x;u=0;phase='fall'
  }
  return {
   tap:drop,key(q){if(![' ','Enter','ArrowDown'].includes(q))return false;drop();return true},
   bot(){if(abs(x-target())<9)drop()},
   step(dt){
    if(!dt||!s.live||phase==='done')return
    u+=dt
    const j=pile.length,sign=j%2?-1:1
    const floor=ys-j*H
    if(phase==='move'){
     const v=(still?.87:1.18+.085*j)*clamp(s.speed||1,.68,1.25)
     x=300-sign*177*cos(v*u)
    }else if(phase==='fall'){
     const a=clamp(u/.43);y=mix(101,floor,a*a)
     if(a<1)return
     const err=abs(x-target())
     if(err>limit){phase='miss';u=0;s.slip(x,floor-40,tr('Try again','再试一次'));return}
     points+=err<14?1:err<27?.73:.46
     pile.push({x:clamp(target()+(x-target())*.39,250,350),w:width()})
     y=101;u=0;x=300+sign*177
     if(pile.length===count){
      phase='done';s.add(round(points/count*500),390,115);s.finishWave()
     }else{phase='move';s.note(192,189,err<14?tr('Lined up','正好'):tr('Steady','稳住了'),sun)}
    }else{
     const v=clamp(u/.38),d=from>target()?1:-1
     if(!still){x=from+d*46*v;y=floor+170*v*v;rot=d*v*1.16}
     if(v===1){phase='move';u=0;y=101;rot=0;x=300-sign*177}
    }
   },
   status:()=>({phase,x,y,stacked:pile.length,count,target:target(),limit}),
   paint(t){draw(t,pile,{x,y,w:width(),phase,rot,limit})},
   inspect(){sample(1,false,true)},finale:2.4
  }
 }
 function sample(t,done,review=false){
  const n=done?count:min(2,count-1)
  draw(t,Array.from({length:n},(_,i)=>({x:300,w:145-5*i})),{phase:'move',x:345+31*sin(still?0:t),y:101,w:145-5*n,limit:45,rot:0},review)
 }
 return {id:syrup?'breakfastStack':'bookStack',make,goal,tip,ownSet:true,showHeader:true,artScope:'stage',facts,noRush:true,noBurst:true,names:[''],
  waves:[14+5*count],goals:[180,360,490],cameo:sample}
}
