// An optional illustration layer for the existing games. It receives only
// the current turn and a success highlight. No pitches, audio or input rules.
export function memoryInstrument(k,mode,place){
 const p=k?.p
 if(p?.edition!==2||p.chosenPlay||p.chosenArt||!['echo','rhythm','beat'].includes(mode)||!k.memory)return null
 const text=String(k.memory).normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLowerCase().replace(/\b(?:you and i|i and you)\b/g,'we')
 const words=/\b(?:clarinet|guitar|piano|drums?)\b|单簧管|單簧管|黑管|吉他|吉它|钢琴|鋼琴|架子鼓|小鼓|鼓(?!励|勵|掌|起|劲|勁|舞|动|動|风|風|槌|着|著|包|楼|樓)/gu
 const deny=/\b(?:didn't|don't|couldn't|wouldn't|doesn't|hadn't|never|not|no|almost|nearly|without|if|supposed to|meant to|planned to|going to|wanted to|wished|pretended|imagined|forgot to|dreamed|tried to|learned about|instead of|rather than|loved to|on (?:tv|television|(?:(?:your|my|our|a|the) )?(?:phone|radio|screen|stereo|record player|tablet))|through (?:the |my |your )?speakers?|recording|recorded|video|song called|track called|pretending|pretend|hoped|wish|in a dream|in my dream|pretended to)\b|没有|沒有|没[有吹弹彈敲打]|沒[有吹弹彈敲打]|从没|從沒|并非|并不|不是|不想|不唱|想要|打算|原本|本来|如果|差点|差點|以为|以為|假装|假裝|手机|手機|视频|影片|录音|錄音/u
 const hits=[],mentioned=new Set()
 for(const match of text.matchAll(words)){
  const token=match[0],index=match.index
  const pre=text.slice(Math.max(0,index-120),index).split(/[.!?;。！？；]|\b(?:but|instead|rather|then|and (?=i |you |we )|while (?=i |we |you ))\b|可是|但是|而是|后来|後來/u).at(-1)
  const post=text.slice(index+token.length,index+token.length+94).split(/[.!?;。！？；]|\b(?:but|then|and (?:i|we|you))\b|可是|但是|而是|后来|後來/u)[0]
  const line=pre+token+post
  if(deny.test(line)||typeof confirmedMention==='function'&&!confirmedMention(text,token,'detail'))continue
  const instrument=/clarinet|单簧管|單簧管|黑管/.test(token)?'clarinet':/guitar|吉他|吉它/.test(token)?'guitar':/piano|钢琴|鋼琴/.test(token)?'piano':'drum'
  // A broken case, a song on a phone or a piano someone walked past are
  // not performances. A case alone never creates a player.
  const duet=/\bduet\b|合奏|二重奏|联弹|聯彈/.test(line)
  const caseDuet=instrument==='guitar'&&k.item==='guitar'&&duet&&/\bwe\b.*\bguitar case\b.{0,25}\bplayed\b/.test(line)
  if(!caseDuet&&/^(?:\s+(?:case|bench|lesson|book|class|stand|poster|teacher|player|shop|recording|video|hero|track|song|solo on tv|music|app|game|soundtrack|sound)\b|盒|箱|凳|包|课|課|老师|老師|谱|譜)/u.test(post))continue
  mentioned.add(instrument)
  // When the place comes first, require a seated or explicitly holding
  // player. “We chatted at the piano and played cards” is not enough.
  const seated=pre.match(/\b(you|we|i) (?:sat (?:at|behind)|settled at|picked up|held) (?:the |my |your |our |an? )?$/)
  const delayed=seated&&/^[, ]+(?:and )?(?:played|strummed|practi[sc]ed|rehearsed)\b/.test(post)&&
    !/\b(?:games?|cards|tag|chess|video|tennis|ball|catch|soccer|baseball)\b/.test(post)
  const subject=caseDuet?'we':delayed?seated[1]:[
   pre.match(/\b(you|i|we) (?:(?:both|each|still|first|quietly|softly|gently|proudly|really|always) ){0,3}(?:(?:played|play|strummed|strum|practised|practiced|rehearsed|drummed)|(?:were|was) (?:playing|strumming|practi[cs]ing)) (?:[\p{L}'-]+ ){0,9}$/u),
   pre.match(/(我们|我們|你我|你|我)(?:在[^,。你我]{1,9})?(?:跟[着著][^,。]{0,11}|都|先|又|也|轻轻|輕輕|悄悄|一起|开始|開始|正在){0,3}(?:弹|彈|敲|打|吹|练|練|演奏)[^,。你我]{0,10}$/u),
   /^(?:轻轻|輕輕|一起)?(?:弹|彈|吹|演奏|敲|打|练|練)/u.test(post)?pre.match(/(我们|我們|你我|你|我)[^,。你我]{0,8}(?:用|拿起|坐在)$/u):null
  ].find(Boolean)?.[1]
  if(!subject||/\b(?:watched|listened to|heard|told|asked|saw|said|met) (?:someone|your|my|the)\b/.test(pre)||
     /\b(?:games?|cards|ball|tag|tennis|catch|chess|soccer|basketball|football|baseball|recording|on my phone|in front of|beside|next to|under|near|instead of|without|by|behind|until|around|at|against)\b/.test(pre.split(/\b(?:played|playing|strummed)\b/).at(-1))&&!caseDuet&&!delayed)continue
  const lead=/^(?:i|我)$/.test(subject)?'sender':/^(?:you|你)$/.test(subject)?'recipient':'both'
  hits.push({instrument,lead,duet:duet||lead==='both',index})
 }
 if(!hits.length||mentioned.size!==1)return null
 const {instrument,lead,index}=hits[0]
 const duet=hits[0].duet||hits.some(h=>h.lead!==lead)
 const tail=text.slice(index,index+170)
 const echo=tail.match(/\b(i|you) (?:then |also )?(?:echoed|copied|repeated|played (?:it|the same thing) back|matched (?:it|the pattern)|followed (?:you|me))\b|(你|我)(?:也|就|来|來|照[着著]|跟[着著]){0,3}(?:模仿|学[着]?|學[著]?|重复|重複|跟[着著]|照[着著]|回应|回應)/u)
 const reply=!duet&&!!echo&&!deny.test(tail.slice(0,echo.index+echo[0].length).split(/[.!?;。！？；]/).at(-1))&&
   !/\b(?:my voice|your voice|hummed|sang|singing|whistled|clapped|clapping|with my hands|on the table)\b|哼|唱|吹口哨|拍手|鼓掌/u.test(tail.slice(echo.index,echo.index+90))&&(lead==='sender'?!!(echo[1]==='you'||echo[2]==='你'):lead==='recipient'&&!!(echo[1]==='i'||echo[2]==='我'))
 const quiet=/\b(?:quietly|softly|gently|silent(?:ly)?|asleep|hushed|whispered)\b|轻轻|輕輕|悄悄|静静|靜靜|睡着|睡著/.test(text)
 const concert=/\b(?:concert|recital|stage|auditorium|onstage|performance)\b|音乐会|音樂會|演出|舞台/.test(text)
 const facts={instrument,lead,duet,reply,quiet,concert}
 const {abs,min,max,round,sin,PI}=Math
 const still=()=>!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const ink='#21162e',cream='#fff6ce',gold='#ffd075',mint='#8eebd5'
 const canvas=()=>k.instrumentCtx||(typeof c==='undefined'?null:c)
 function stage(t,poster=false,end=false){
  const g=canvas()
  if(!g)return
  g.save();g.imageSmoothingEnabled=false
  const box=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(round(x),round(y),round(w),round(h))}
  const grad=(a,b,y,h)=>{
   if(!g.createLinearGradient)return a
   const v=g.createLinearGradient(0,y,0,y+h);v.addColorStop(0,a);v.addColorStop(1,b);return v
  }
  const y=poster?0:50,floorY=poster?267:294
  const wood=concert?'#88494f':'#80504d'
  const light=quiet?'#dbb99d':'#ffc569'
  const painted=!!(k.stage?.complete&&k.stage.naturalWidth)
  // Preserve the author's room, street or park. Curtains are a fallback
  // for a concert, never a replacement for an existing painting.
  const backdrop=painted||!concert&&place&&typeof plate==='function'&&plate(k.i)
  if(backdrop){
   if(!place)g.drawImage(k.stage,0,0,600,360)
   else if(poster)place(still()?0:t)
   box(0,y,600,360-y,'#281d4044')
  }else{
   if(!poster)box(0,0,600,y,'#271e45')
   box(0,y,600,floorY-y,grad('#271e45',concert?'#9f5861':'#916077',y,floorY-y))
   // Alternating acoustic panels. A concert has wings, an ordinary
   // practice room has wood slats and two wall lamps.
   for(let j=0;j<15;j++){
    const x=j*40
    box(x,y,3,floorY-y,'#2616324d')
    box(x+4,y,2,floorY-y,'#f9af8c33')
    if(j%3===1)box(x+6,y,30,floorY-y,'#f3a5610d')
   }
   box(0,floorY-12,600,12,'#482743')
   box(0,floorY-12,600,3,'#db8a65')
   if(concert){
    for(const side of [0,1]){
     g.save();if(side){g.translate(600,0);g.scale(-1,1)}
     for(let j=0;j<20;j++){
      const w=17+round((j-12)**2*(poster?.59:.38)),z=y+j*(poster?13:12)
      box(0,z,w,14,'#501a3a');box(0,z,w-5,14,'#94344e')
      box(5,z,max(3,w*.47),14,'#bc4451');box(w-11,z,3,14,'#de5b53')
     }
     box(0,y+(poster?148:132),26,10,'#6a3642');box(0,y+(poster?149:133),26,5,gold)
     g.restore()
    }
   }
  }
  if(!backdrop){
   box(0,floorY,600,360-floorY,grad(wood,'#41203c',floorY,360-floorY))
   for(let j=0;j<(poster?6:4);j++){
    const z=floorY+j*15
    box(0,z,600,2,'#351b3a66');box(0,z+2,600,2,'#ffc99644')
    for(let x=j%2?0:60;x<600;x+=112)box(x,z,2,15,'#30183270')
   }
  }else box(0,floorY,600,360-floorY,'#46213a55')
  for(const d of [-1,1]){
   const x=300+d*(poster?128:mode==='rhythm'?249:mode==='echo'?232:209)
   const w=poster?96:mode==='rhythm'?43:60,r=poster?22:13
   const u=still()||quiet?0:sin(t*.59+d)*4
   if(concert||!backdrop){
    const from=y+22
    for(let j=0;j<30;j++){
     const f=j/30,h=r*.8+f*w
     box(x-h+u*f,from+j*(floorY-from)/30,2*h,Math.ceil((floorY-from)/30),d<0?'#ffe08b12':'#baf6ef15')
    }
    box(x-r,y+5,r*2,16,ink);box(x-r+3,y+6,r*2-6,7,'#89607b')
    box(x-r+2,y+16,r*2-4,7,light);box(x-r+5,y+20,r*2-10,4,cream)
   }
   if(g.createRadialGradient){
    const radius=poster?166:83
    const v=g.createRadialGradient(x,201,0,x,201,radius)
    v.addColorStop(0,d<0?'#ffba5760':'#aaebe659');v.addColorStop(1,'#ffc08000')
    box(x-radius,201-radius,radius*2,radius*2,v)
   }
   if(!quiet)for(let j=0;j<9;j++){
    const px=x-w*.9+(j*37)%(2*w),py=y+32+j*(floorY-y-48)/9+(still()?0:sin(t*.83+j)*5)
    box(px,py,2,2,j%2?'#ffdda066':'#ffebbd88')
    if(end&&j%3===0){box(px-3,py,8,2,cream);box(px,py-3,2,8,cream)}
   }
  }
  if(concert&&!backdrop){
   for(let j=0;j<54;j++){
    const x=52+j*9,Y=(poster?24:8)+(poster?24:16)*sin(j*PI/54)
    box(x,Y,10,3,ink)
    if(j%3===1){box(x+2,Y,6,10,ink);box(x,Y+7,10,9,gold);box(x+2,Y+9,6,5,cream)}
   }
  }
  g.restore()
 }
 function player(x,y,size,dir,alt,holding,active,emphasis){
  const g=canvas(),draw=k.drawPilot||(typeof pilot==='undefined'?null:pilot)
  if(!g||!draw)return
  g.save();g.imageSmoothingEnabled=false
  const edge=active&&!quiet?dir>0?gold:mint:'#ead2c28c'
  if(active&&!quiet&&g.createRadialGradient){
   const X=x+dir*size*3,Y=y-size*23,r=size*32
   const halo=g.createRadialGradient(X,Y,0,X,Y,r)
   halo.addColorStop(0,dir>0?'#ffd37faf':'#8ef4e1b3');halo.addColorStop(1,'#ffda8900')
   g.fillStyle=halo;g.fillRect(round(X-r),round(Y-r),round(2*r),round(2*r))
  }
  for(let j=-2;j<=2;j++){
   const w=(23-abs(j)*3)*size
   g.fillStyle=j===-2?edge:'#25142d70';g.fillRect(round(x-w),round(y+4+j*2),round(w*2),2)
  }
  draw(x,y,size,holding?'grip':'idle',dir,alt)
  if(!holding){g.restore();return}
  const live=still()||quiet?0:min(1,max(0,emphasis||0))
  const current=typeof uniformFor==='function'&&typeof d!=='undefined'?uniformFor(d,alt):k.uniform?.(alt)||{}
  const st={...current,...(typeof sceneClothing!=='undefined'?sceneClothing?.[alt?1:0]:null)}
  const coat=['#ee4a71','#2bbab4','#9764df','#f79c36','#4f8de6','#5c5876','#cfa67c','#52a05a','#f58bb0'][st.suit]||'#6b7393'
  const skin=['#ffd1a6','#fabb84','#dc9462','#b6704d','#8a5342','#ffe3c9','#eba873','#683b34'][st.tone]||'#f6bf94'
  g.translate(x,y);g.scale(dir*size,size)
  const box=(a,b,w,h,color)=>{g.fillStyle=color;g.fillRect(round(a),round(b),round(w),round(h))}
  function line(ax,ay,bx,by,w,color){
   const n=max(1,Math.ceil(max(abs(bx-ax),abs(by-ay))))
   for(let j=0;j<=n;j++)box(ax+(bx-ax)*j/n-w/2,ay+(by-ay)*j/n-w/2,w,w,color)
  }
  function oval(cx,cy,rx,ry,col){
   for(let j=-ry;j<=ry;j++){
    const w=max(1,round(rx*Math.sqrt(max(0,1-(j/(ry+.4))**2))))
    box(cx-w,cy+j,2*w,1,col)
   }
  }
  function arm(near,ex,ey,hx,hy){
   const ax=near?-6:6,ay=-22
   for(const [w,color] of [[7,ink],[5,coat]]){
    line(ax,ay,ex,ey,w,color)
    line(ex,ey,hx,hy,w-1,w===7?color:st.shirt?skin:color)
   }
   if(!st.shirt)line(hx+(ex-hx)*.32,hy+(ey-hy)*.32,hx+(ex-hx)*.48,hy+(ey-hy)*.48,4,cream)
  }
  function fist(x,y){
   box(x-3,y-2,6,5,ink);box(x-2,y-3,4,7,ink)
   box(x-2,y-2,4,5,skin);box(x-2,y-2,3,1,'#fff4db80')
   box(x-1,y+1,3,1,'#58244465')
  }
  if(instrument==='clarinet'){
   arm(false,13,-17,9,-21);arm(true,-6,-12,13,-13)
   // Mouthpiece, silver rings, keys and a flared bell.
   const at=z=>[4+z*.53,-31+z]
   line(...at(0),...at(5),3,ink)
   line(...at(4),...at(25),5,ink);line(...at(4),...at(24),3,'#353149')
   line(7,-27,17,-7,1,'#785b70')
   for(const z of [5,7,13,19,23]){
    const [u,v]=at(z)
    line(u-2,v+1,u+2,v-1,1,cream)
    box(u+2,v-2,1,2,gold)
   }
   for(let j=0;j<4;j++){
    const [u,v]=at(23+j)
    line(u-1.5-j*.43,v+1+j*.18,u+1.5+j*.43,v-1-j*.18,3,ink)
   }
   line(14,-3,22,-7,2,gold);line(15,-3,21,-6,1,'#4a2e3f')
   fist(9,-21);fist(13,-13+round(live))
  }else if(instrument==='guitar'){
   arm(false,10,-15,15,-22)
   // Warm wood, sound hole, bridge and a long neck, held at the chest.
   for(const [r,col] of [[1,ink],[0,'#bd6133']]){
    oval(-5,-13,10+r,9+r,col);oval(3,-17,8+r,7+r,col)
   }
   oval(-5,-14,9,8,'#f19c40');oval(3,-17,7,6,'#ffc864')
   oval(1,-16,5,4,'#fce3a1');oval(1,-16,3,3,ink)
   line(5,-18,23,-25,5,ink);line(5,-18,23,-25,3,'#78403c')
   for(let j=0;j<5;j++)line(7+j*3,-20-j,8+j*3,-18-j,1,gold)
   line(22,-25,26,-27,6,ink);line(22,-25,26,-27,4,'#bd6937')
   for(const u of [22,25,28])for(const v of [-1,1])box(u,-24-(u-22)/3+v*3,2,2,gold)
   line(-8,-15,-6,-10,3,ink);line(-7,-13,22,-25,1,cream)
   arm(true,-11,-18,-5,-15+round(2*live));fist(-5,-15+round(2*live));fist(15,-22)
  }else if(instrument==='piano'){
   // Hands rest over the same keyboard throughout. No game control is
   // mapped to a particular key or musical value.
   for(const u of [-16,17]){box(u,-10,4,11,ink);box(u+1,-8,1,8,'#925558')}
   box(-19,-16,42,10,ink);box(-18,-15,40,7,'#854956')
   box(-17,-16,38,6,cream)
   for(let j=0;j<12;j++){box(-15+j*3,-16,1,6,'#bcb5aa');if(![2,6,9].includes(j))box(-15+j*3,-16,2,3,ink)}
   box(-18,-9,40,1,gold)
   for(const v of [-1,1]){const hx=2+v*7,hy=-17+round(live);arm(v<0,v*11,-18,hx,hy);fist(hx,hy)}
  }else{
   box(-12,-14,28,10,ink);box(-11,-13,26,8,'#b33d57')
   for(let u=-10;u<13;u+=5)box(u,-13,2,8,gold)
   oval(2,-14,15,4,ink);oval(2,-14,13,3,cream);box(-11,-4,26,1,gold)
   for(const v of [-1,1]){
    const hx=2+v*11,hy=-18-round(live*2)
    arm(v<0,v*11,-17,hx,hy)
    line(hx,hy,2+v*3,hy-4,3,ink);line(hx,hy,2+v*3,hy-4,1,gold);fist(hx,hy)
   }
  }
  // A small glint sits outside the hand that's responding. No pitch,
  // note or button is encoded in the gesture.
  if(live>.5){
   const u=instrument==='guitar'?20:instrument==='clarinet'?21:17
   const v=instrument==='guitar'?-16:-20
   box(u-2,v,5,1,edge);box(u,v-2,1,5,edge);box(u,v,1,1,cream)
   box(u+3,v-3,1,1,cream)
  }
  g.restore()
 }
 function people(turn,emphasis=0,poster=false,end=false){
  const small=mode==='rhythm',ring=mode==='beat'
  const x=poster?174:small?38:ring?75:55
  const y=poster?302:small?340:ring?332:318
  const size=poster?3.34:small?1.81:ring?2.68:2.48
  const leadAlt=lead==='sender'
  for(let side=0;side<2;side++){
   const first=side===0,active=duet||!reply?first||duet:first!==turn
   const holding=duet||(!reply?first:poster?first!==end:true)
   player(first?x:600-x,y,size,first?1:-1,first?leadAlt:!leadAlt,holding,end||active,active?emphasis:0)
  }
 }
 function cameo(t,end=false){
  stage(t,true,end)
  people(end,end?1:0,true,end)
 }
 return {facts,stage,people,cameo}
}
