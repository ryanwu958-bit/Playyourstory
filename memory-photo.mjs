// A single photograph, kept at the exact moment and crop the player chose.
// The factory is serialized into the offline player. No images leave the canvas.
export function framingGame(k){
 const memory=typeof k?.memory==='string'?k.memory.normalize('NFKC').slice(0,2800):''
 const m=memory.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[’‘]/g,"'").replace(/\s+/g,' ')
 if(k.p&&(k.p.edition!==2||k.p.chosenPlay))return null
 // Match the photographed subject, not the nearest number in a place
 // name, camera description, or count of exposures. With unfamiliar objects
 // require the approved picture and a count attached to that same noun.
 const action=k.p?.mode==='catalog'?k.p.play:k.p?.mode
 const photography=action==='snap'
 const portrait=(()=>{
  if((!photography&&action!=='beat')||!/\b(?:camera|shutter|photo|picture)\b|相机|相機|快门|快門|拍照/u.test(m))return null
  if(/\b(?:missed|blurry|too late|too early|never|almost|nearly|didn't|couldn't|forgot|instead|photos|shots|pictures|selfie|pretend|not)\b|没拍|沒拍|差点|差點|错过|錯過/u.test(m))return null
  const jump=m.match(/\b(i|you) (?:jumped|leapt|leaped|hopped)(?: up)?\b|([我你])(?:纵身|縱身|高高|突然)?跳(?:起来|起來|起|了)/u)
  const target=m.match(/\b(?:camera|lens) (?:right )?(?:at|towards?) (me|you)\b|\b(?:photo|picture) of (me|you)\b|\bphotographed (me|you)\b|(?:镜头|鏡頭|相机|相機)(?:正)?对[著着]([我你])|拍下([我你])/u)
  if(!jump||!target||!/\b(?:shutter|clicked|snapped|picture|photo|photographed)\b|拍下|快门|快門/u.test(m))return null
  const sender=['i','我'].includes(jump[1]||jump[2])
  if(sender!==['me','我'].includes(target.slice(1).find(Boolean)))return null
  return {sender,pier:/\b(?:pier|dock|boardwalk|jetty|wharf)\b|码头|碼頭|栈桥|棧橋/u.test(m)}
 })()
 // Match only the stated subject. A photo of three toys is a different
 // problem from taking three photos of one toy.
 const moon=photography&&!portrait&&(
  /\b(?:(?:took|snapped|shot) (?:just )?(?:one|a single|a|1) (?:photo|picture|shot|snapshot) of (?:the |a )?(?:full )?moon|photographed the (?:full )?moon)\b|(?:给|对着|拍下|拍了|拍到)(?:一[张張])?(?:月亮|[满滿]月)/u.test(m)
  &&!/\b(?:didn't|did not|missed|failed|forgot|wished|dreamed|never|almost|not the|another|again|twice|many|several|photos|pictures|shots|moon (?:cake|landing|festival|on|and|with a face|poster|sticker))\b|没拍|沒拍|差点|[两兩二三四五六七八九2-9][张張]/u.test(m))
 const group=(()=>{
  if(!photography||portrait||moon||!k.prop||!k.item||['camera','phone','photo','ticket','album'].includes(k.item))return null
  const token=k.item==='memento'?k.p.illustration?.icon?.source:k.item
  if(!token||!/^[a-z]+(?:[ -][a-z]+){0,3}$/i.test(token))return null
  // Only accept direct objects, and leave comparisons, repeated exposures
  // and mixed groups to the ordinary camera game.
  if(/\b(?:never|almost|nearly|not|without|didn't|couldn't|planned|photos|pictures|several shots|instead|tried|missed)\b/u.test(m))return null
  const rows=[...m.matchAll(/\b(?:photographed|snapped|framed|took (?:a|one|the) (?:picture|photo|snapshot) of) (?:all |the |our |my |your )?(one|two|three|four|five|six|[1-6]) ((?:(?:red|blue|green|yellow|orange|white|pink|purple|brown|black|tiny|little|old|bright|paper|wooden|small|big) ){0,3})([a-z]+(?:-[a-z]+)?)\b/gu)]
  if(rows.length!==1)return null
  const hit=rows[0],tail=m.slice(hit.index+hit[0].length)
  if(!/^(?:[.,! ]|$)/.test(tail)||/^\s+(?:and|or|of|next to|toys?|drawings?|paintings?|sketches?|stickers?|posters?|costumes?|figurines?|pictures?|images?|photos?|prints?)\b/.test(tail)||/\b(?:other|another) (?:picture|photo|shot)\b/.test(m))return null
  const noun=hit[3],simple=noun.replace(/ies$/,'y').replace(/s$/,'')
  const last=token.toLowerCase().split(/[ -]/).at(-1).replace(/ies$/,'y').replace(/s$/,'')
  if(simple!==last||['camera','picture','photo','person','people','portrait','toy','poster','image','selfie','basil','jellyfish','shirt'].includes(simple))return null
  const named=hit[2].trim().split(' ').filter(Boolean)
  const color=named.find(n=>/^(?:red|blue|green|yellow|orange|white|pink|purple|brown|black)$/.test(n))
  if(color&&k.item!=='memento'&&color!==k.color)return null
  return {number:hit[1],label:hit[2]+noun,color,token,noun:simple}
 })()
 if(action==='beat'&&!portrait)return null
 if(!portrait&&!moon&&!group&&!/jellyfish|meduses?\b|basil(?:ic)?\b|水母|[罗羅]勒|九[层層]塔/.test(m))return null
 const amounts={one:1,two:2,three:3,four:4,five:5,six:6,un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,一:1,二:2,两:2,兩:2,三:3,四:4,五:5,六:6}
 const n=String.raw`(?:\b(one|two|three|four|five|six|un|une|deux|trois|quatre|cinq|[1-6])\s+|(?<![\d十])([一二两兩三四五六1-6]))`
 const jelly=new RegExp(n+String.raw`(?:(?:(?:glowing|tiny|little|pink|blue|translucent|luminescent|purple|violet|white|golden|orange|green|petites?|grandes?) ){0,2}(?:jellyfish(?:es)?|meduses?)\b|[只隻条條个個]?(?:小|[蓝藍粉紫白橙黄黃绿綠]色?的?)?水母)`)
 const basil=new RegExp(n+String.raw`(?:basil (?:pots?|plants?)\b|pots? (?:of basil|de basilic)\b|盆(?:小)?(?:[罗羅]勒|九[层層]塔))`)
 const taking=/\b(?:(?:framed|framing|cadr(?:e|ait|er|ais))\b.{1,55}\b(?:for|pour)\b.{0,12}\b(?:photo|picture)|photograph(?:ed|ing|iait|iais|ions|ier|ie)|(?:took|take|taking|snapped|snap|shoot|shot|captured|prendre|pris|prenait|pris une)\b.{0,24}\b(?:photo(?:graph)?|picture|snapshot|cliche)|press(?:ed|ing)? the shutter|in (?:one|a single) (?:shot|frame))\b|拍(?:下|照|了|摄|攝|进|進|一[张張])|按下快[门門]/
 const excluded=/\b(?:never|not|without|didn't|couldn't|almost|nearly|forgot to|planned to|wanted to|instead of|wish|refused to|pas|jamais|sans|voulait|aurait|plutot que)\b|没|沒|不想|没有|忘了|本来|差[点點]|假如|如果/
 let match,plant=false
 for(const clause of m.split(/[.!?;。！？；]|\b(?:but|mais)\b|但是/)){
  const j=clause.match(jelly),p=clause.match(basil)
  if(!j&&!p)continue
  if(j&&p||match||excluded.test(clause)||!taking.test(clause))return null
  const subject=p||j,rest=clause.slice(subject.index+subject[0].length)
  if(jelly.test(rest)||basil.test(rest)||/\b(?:selfie|photo of (?:me|you|us|her|him)|photograph(?:ed|ing) (?:me|you|us|her|him))\b|自拍|合照/.test(clause))return null
  const prefix=clause.slice(0,subject.index),action=prefix.match(taking)
  if(action&&/\b(?:beside|alongside|behind|near|next to|by|in front of|while|devant|pres de|a cote de|derriere)\b/.test(prefix.slice(action.index+action[0].length)))return null
  if(!action&&/\b(?:then|next|later|after that|puis|ensuite)\b|后来|後來/.test(rest)&&!/\b(?:them|frame|group|ensemble|cadre)\b|[它牠]们|取景框/.test(rest))return null
  if(/\b(?:twice|thrice|deux fois|trois fois)\b|\b(?:two|three|four|five|six|many|several|[2-9]|\d\d+) (?:photos|shots|pictures|snapshots)\b|[两兩二三四五六七八九2-9][张張](?:照|相)/.test(clause))return null
  if(/\b(?:drawing|sketch|poster|sticker|costume|plush|toy|figurine|balloon|painting)s?\b|海报|海報|玩具|玩偶/.test(clause))return null
  match=p||j;plant=!!p
 }
 if(!!match===!!(portrait||group||moon))return null
 const number=portrait||moon?'one':group?.number||match[1]||match[2],count=amounts[number]||Number(number)
 const zh=/[\u3400-\u9fff]/.test(m)||!!k.zh,fr=/\b(?:meduses?|basilic)\b/.test(m)
 const tr=(en,cn,other)=>zh?cn:fr?other:en
 const balcony=/\bbalco(?:n|ny)\b|[阳陽]台/.test(m)
 const morning=/\b(?:breakfast|morning|dawn|sunrise|dejeuner|matin|aube)\b|早餐|早上|清晨/.test(m)
 const lightChange=plant&&/\b(?:light|lumiere|sunlight|sunshine)\b.{0,24}\b(?:shift|chang|turn|move|arriv|tourn)\w*|\b(?:waited|waiting|attendais|attendait)\b.{0,32}\b(?:sunlight|light|lumiere|soleil)\b|等.{0,8}光|光[线線].{0,4}[变變]/.test(m)
 const palette={yellow:['#fff1a3','#efb93c','#a45a21'],red:['#ffb598','#e44f5f','#902c54'],pink:['#ffe1e4','#f18faf','#9e4d83'],
  orange:['#ffdc92','#fd9353','#9d4352'],blue:['#b8eeff','#4f9bd9','#344c94'],green:['#c0f5c2','#4ab695','#216785'],
  white:['#fffce4','#eadfc9','#998899'],black:['#8486a5','#43465d','#222338'],purple:['#e6c6ff','#ad7edb','#664686'],silver:['#f8f1da','#bcc2cd','#686688']}
 const cam=m.match(/\b(yellow|red|pink|blue|green|orange|white|black|purple|silver) (?:little |film |digital |old |pocket )?camera\b|\bappareil (?:photo )?(jaune|rouge|rose|bleu|vert|orange|blanc|noir|violet|argente)\b|([黄黃红紅粉蓝藍绿綠橙白黑紫银銀])色?的?(?:小)?相[机機]/)
 const camera=cam?.[1]||({jaune:'yellow',rouge:'red',rose:'pink',bleu:'blue',vert:'green',orange:'orange',blanc:'white',noir:'black',violet:'purple',argente:'silver',
  黄:'yellow',黃:'yellow',红:'red',紅:'red',粉:'pink',蓝:'blue',藍:'blue',绿:'green',綠:'green',橙:'orange',白:'white',黑:'black',紫:'purple',银:'silver',銀:'silver'})[cam?.[2]||cam?.[3]]||''
 const hue=m.match(/\b(pink|blue|purple|violet|white|golden|orange|green) jellyfish\b|\bmeduses? (rose|bleue|violette|blanche|doree|orange|verte)s?\b|([蓝藍粉紫白橙黄黃绿綠])色?的?水母/)
 const shade=hue?.[1]||({rose:'pink',bleue:'blue',violette:'purple',blanche:'white',doree:'golden',orange:'orange',verte:'green',蓝:'blue',藍:'blue',粉:'pink',紫:'purple',白:'white',橙:'orange',黄:'golden',黃:'golden',绿:'green',綠:'green'})[hue?.[2]||hue?.[3]]||''
 const together=/\b(?:our|we|both|together|nous|ensemble)\b|我们|我們|一起/.test(m)
 const facts={subject:moon?'moon':portrait?'jump':group?.token||(plant?'basil':'jellyfish'),count,exposures:1,camera,shade:group?.color||shade,balcony,morning,lightChange}
 if(moon){
  facts.telescope=/\btelescope\b|望[远遠][镜鏡]/u.test(m)&&!/\bwithout (?:a |the |our )?telescope\b/.test(m)
  facts.blur=/\b(?:it|photo|shot|picture|moon) (?:was|looked|came out|turned out|is|went) (?:completely |so |a little |very |really )?(?:blurry|blurred|out of focus|fuzzy)\b|拍糊了|照片(?:很|有点|有點)?模糊/u.test(m)
 }
 if(portrait)Object.assign(facts,{subjectRole:portrait.sender?'sender':'recipient',pier:portrait.pier})
 const subjects=moon?tr('the moon','月亮','la lune'):portrait?(k.friendOf?.[portrait.sender?1:0]||tr('the jump','腾空瞬间','le saut')):group?count+' '+group.label:tr(count+' '+(plant?(count===1?'basil pot':'basil pots'):'jellyfish'),count+(plant?'盆罗勒':'只水母'),count+' '+(plant?(count===1?'pot':'pots')+' de basilic':count===1?'méduse':'méduses'))
 const tip=portrait?tr('Frame '+subjects+'. Press the shutter at the top of the jump, when the corners turn green.',
  '框住'+subjects+'。跳到最高处，边角变绿时按快门。','Cadre '+subjects+' et déclenche au sommet du saut quand les coins sont verts.'):tr('Drag to frame '+subjects+'. Press the round shutter when the corners turn green.',
  '拖动取景框，框住'+subjects+'。边角变绿时，点圆形快门。','Cadre '+subjects+' en glissant. Quand les coins sont verts, appuie sur le bouton rond.')
 const goal=tip+tr(' Tap to center or use the arrows. Take one photo with the shutter, Enter or Space.',
  '轻点画面或用方向键移动取景框。点快门或按回车键、空格键，只拍一张。','Touche le centre voulu ou utilise les flèches. Une seule photo avec le bouton, Entrée ou Espace.')
  +(lightChange?tr(' Wait for the light to change.','等光线变化时再拍。','Attends que la lumière change.'):'')
 const {abs,sin,cos,PI,min,max,floor,round,pow}=Math,tau=2*PI
 const clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x)),mix=(a,b,t)=>a+(b-a)*t,ease=x=>clamp(x)**2*(3-2*clamp(x))
 const reduced=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const pace={relaxed:.88,steady:1,brisk:1.1}[k.p?.challenge?.pace]||1
 const seed=Array.from(memory).reduce((s,ch)=>Math.imul(s,31)+ch.codePointAt(0)|0,133)
 const ink='#10162e',ivory='#fff7dc',lime='#91ffd4',gold='#ffda72'
 const shutter={x:522,y:321,r:38}
 // The bells share a current. Each swims on its own pulse. The separate
 // lanes keep every animal visible even when the group is at its closest.
 const lanes=[[],[[0,0,1.28]],[[-58,-12,1.12],[58,16,1.04]],
  [[-79,15,1],[0,-23,1.17],[79,12,.98]],
  [[-95,15,.92],[-33,-29,1.02],[33,22,.86],[95,-18,.97]],
  [[-109,14,.85],[-55,-32,.9],[0,20,1.03],[55,-29,.91],[109,15,.85]],
  [[-120,18,.81],[-72,-27,.8],[-24,20,.91],[24,-32,.88],[72,19,.8],[120,-18,.84]]][count]
 function size(help){
  if(moon)return {w:184+help*14,h:164+help*12}
  if(portrait)return {w:172+help*15,h:183+help*7}
  const z=plant?min(1,4.1/count):1
  const width=plant?count===1?154:round(81*z*count+48):[0,160,216,274,294,316,338][count]
  return {w:width+help*15+(reduced?10:0),h:(plant?186:count===1?156:count>3?190:180)+help*7+(reduced?8:0)}
 }
 function layout(t,help){
  let light=lightChange&&!reduced?.5-.5*cos(t*.77):1
  let targets
  if(moon){
   const x=300+118*sin(.38*t+1.2),y=145+32*cos(.52*t+.64)
   targets=[{x,y,index:0,z:1,left:x-53,right:x+53,top:y-53,bottom:y+53}]
  }else if(portrait){
   const u=reduced?.5:clamp(((t%3.3)/3.3-.15)/.7),lift=4*u*(1-u)
   light=lift>.73?1:0
   const x=300+(seed&1?1:-1)*58,y=254-67*lift
   targets=[{x,y,index:0,z:1,left:x-53,right:x+53,top:y-130,bottom:y+4}]
  }else if(plant){
   const z=min(1,4.1/count),cx=300+(seed&1?1:-1)*(count<4?63:38)
   targets=Array.from({length:count},(_,i)=>{
    const x=cx+81*z*(i-(count-1)/2),y=236+(i%2)*2
    return {x,y,z,index:i,left:x-35*z,right:x+35*z,top:y-137*z,bottom:y+2}
   })
  }else{
   if(group&&!/^(?:balloon|kite|bird|butterfly|fish|jellyfish|bubble|lantern|firefly|cloud|star|leaf)$/.test(group.noun))t=4.28
   const spread=reduced?0:pow(.5+.5*cos(t*.72),1.6)*(1-help*.16)
   const span=abs(lanes[0][0])||1
   const cx=300+(reduced?.81:sin(t*.46+.52))*(count===1?117:87-spread*55)
   targets=lanes.map(([dx,dy,z],i)=>{
    const pulse=t*2.32+i*1.73
    const x=cx+dx*mix(1,205/span,spread)+4*sin(i*3+t*.79)
    const y=142+dy+12*sin(t*.47+.8)+6*cos(pulse*.61)+2.5*sin(pulse)
    if(group)return {x,y,z,index:i,left:x-27*z,right:x+27*z,top:y-27*z,bottom:y+27*z}
    return {x,y,z,index:i,pulse,left:x-31*z,right:x+31*z,top:y-26*z,bottom:y+62*z}
   })
  }
  const left=min(...targets.map(v=>v.left)),right=max(...targets.map(v=>v.right))
  const top=min(...targets.map(v=>v.top)),bottom=max(...targets.map(v=>v.bottom))
  return {t,light,targets,bounds:{x:(left+right)/2,y:(top+bottom)/2,w:right-left,h:bottom-top}}
 }
 function center(frame,x,y){
  if(!Number.isFinite(x+y))return
  frame.x=clamp(x,14+frame.w/2,586-frame.w/2)
  frame.y=clamp(y,14+frame.h/2,282-frame.h/2)
 }
 function check(scene,frame){
  const {x,y,w,h}=frame,q=scene.bounds
  const inside=scene.targets.map(o=>o.left>=x-w/2&&o.right<=x+w/2&&o.top>=y-h/2&&o.bottom<=y+h/2)
  const inFrame=inside.filter(Boolean).length
  const fitting=q.w<=w&&q.h<=h,lit=scene.light>=.62
  const ready=inFrame===count&&lit
  const error=Math.hypot((q.x-x)/w,(q.y-y)/h)
  const quality=!ready?0:error<=.067?3:error<=.12?2:1
  return {inFrame,inside,fitting,lit,ready,quality}
 }
 // Static scenery is painted once at gift resolution. Keep the currents,
 // bubbles, plants and bell pulses independent of the viewfinder.
 function brushes(g){
  function box(x,y,w,h,col){g.fillStyle=col;g.fillRect(round(x),round(y),round(w),round(h))}
  function oval(x,y,rx,ry,col,edge=null,weight=1){
   g.beginPath();g.ellipse(round(x),round(y),rx,ry,0,0,tau);g.fillStyle=col;g.fill()
   if(edge){g.lineWidth=weight;g.strokeStyle=edge;g.stroke()}
  }
  function path(pts,col,edge,width=2){
   g.beginPath();g.moveTo(round(pts[0]),round(pts[1]))
   for(let j=2;j<pts.length;j+=2)g.lineTo(round(pts[j]),round(pts[j+1]))
   if(col){g.closePath();g.fillStyle=col;g.fill()}
   if(edge){g.strokeStyle=edge;g.lineWidth=width;g.lineJoin='round';g.lineCap='round';g.stroke()}
  }
  const line=(p,c,w=2)=>path(p,null,c,w)
  const plate=(x,y,w,h,r,c,d=ink,b=2)=>path([x+r,y,x+w-r,y,x+w,y+r,x+w,y+h-r,x+w-r,y+h,x+r,y+h,x,y+h-r,x,y+r],c,d,b)
  function wash(y,h,colors){
   const v=g.createLinearGradient(0,y,0,y+h)
   colors.forEach((col,i)=>v.addColorStop(i/(colors.length-1),col))
   box(0,y,600,h,v)
  }
  function glow(x,y,r,col,alpha='65'){
   if(!g.createRadialGradient){oval(x,y,r*.5,r*.5,col+'22');return}
   const v=g.createRadialGradient(x,y,0,x,y,r)
   v.addColorStop(0,col+alpha);v.addColorStop(1,col+'00')
   box(x-r,y-r,2*r,2*r,v)
  }
  function text(s,x,y,size,w,col=ivory){
   g.fillStyle=col;g.textAlign='center';g.textBaseline='middle'
   g.font='bold '+size+'px '+(zh?'"Noto Sans CJK SC","PingFang SC",':'')+'Arial,sans-serif'
   g.fillText(s,x,y,w)
  }
  function spark(x,y,r,col){
   box(x-1,y-r,2,r*2,col);box(x-r,y-1,r*2,2,col)
   box(x-2,y-2,4,4,col)
  }
  return {g,box,oval,path,line,plate,wash,glow,text,spark}
 }
 function kelp(a,x,y,h,lean,pigment,edge){
  const {box,path}=a
  for(let j=0;j<h/3;j++){
   const z=j*3/h,X=x+lean*z+sin(z*7+x)*5,Y=y-j*3,w=round(4-2*z)
   box(X-w/2,Y,w,4,pigment)
   if(j%4===1){
    const d=j%8===1?1:-1,w=(11+7*sin(j*.73+x))*(1-.42*z)
    path([X,Y+3,X+d*5,Y-6,X+d*w,Y-10-w,X+d*w*.95,Y-6,X+d*w*.63,Y-2],pigment)
    box(X+d*w*.64,Y-10,2,5,edge)
   }
  }
 }
 function reef(a,x,y,z,col,lip){
  const {g,box,line}=a
  g.save();g.translate(x,y);g.scale(z,z)
  for(const side of [-1,1])for(let i=0;i<4;i++){
   const u=side*(i*8+4),v=-36-15*sin(.75*i+.24*x)
   line([0,0,side*4,-9,u,-25,u,v],col,6)
   line([u,v+12,u+side*7,v+7,u+side*7,v+2],col,4)
   box(u-2,v-2,4,6,lip);box(u+side*7-2,v,4,4,lip)
  }
  g.restore()
 }
 function tank(a){
  const {box,oval,wash,path,glow,line}=a
  wash(0,360,['#28a6bf','#156b9e','#244a95','#282f71','#141840','#080f2d'])
  glow(178,-27,220,'#76ffe9','bf');glow(412,126,248,'#794bec','3e')
  for(let j=0;j<9;j++){
   const x=j*91-74+18*cos(j*12),w=15+48*(sin(j*21)*.5+.5)
   path([x,0,x+w,0,x+w-88,266,x-131,252],j%2?'#96ffff10':'#a4ffff18')
   path([x+5,0,x+11,0,x-92,215,x-105,219],'#c7fff919')
  }
  for(let j=0;j<138;j++){
   const x=j*97%634-20,y=round(9+9*sin(j*23)+j%11)*2
   box(x,y,4+j%23,2,j%5?'#89fff424':'#6cf6dd59')
   if(j%4===1)box(x+7,y+2,7,2,'#b1fff361')
  }
  for(let j=0;j<68;j++){
   const x=j*11-50,depth=abs(x-300)/300
   const y=252-61*depth**2+12*cos(j*.31)+8*sin(j*.47)
   box(x,y,15,320-y,'#162e65')
   box(x,y,15,3,'#285e83')
   if(j%9===1)kelp(a,x,y+12,43+21*cos(j),9,'#1b4579','#307098')
  }
  for(let i=0;i<430;i++)box((17+i*197)%600,(27+i*137)%273,i%7?1:2,i%7?1:2,i%4?'#c8faff36':'#9cfff17c')
  for(let j=0;j<68;j++){
   const x=j*11-35,y=274-38*pow(abs(x-300)/304,2)+8*sin(j*.68)
   box(x,y,16,330-y,'#122052')
   box(x,y,13,3,j%3?'#2b5383':'#2b6f89')
   if(j%7===0)reef(a,x,y+9,.32+.26*sin(j)**2,'#365186','#709ebd')
  }
  for(const d of [-1,1]){
   const X=d<0?0:600,side=u=>X-d*u
   for(let j=0;j<5;j++)kelp(a,side(10+j*11),286,113-j*9+35*sin(j*3.7),-d*15,'#102559','#205479')
   reef(a,side(65),270,.86,'#783d88','#e584c4')
   reef(a,side(103),278,.53,'#396ba3','#5ae3df')
   kelp(a,side(23),285,194,-d*6,'#081a40','#213f6d')
   for(let j=0;j<5;j++){
    const x=side(30+j*12),y=246+j*4
    oval(x,y,18,8,'#213e73');oval(x,y+5,20,10,'#09183c')
   }
   for(let i=0;i<7;i++)kelp(a,side(42+i*10),297,45+18*sin(i*5),d*13,'#0a1437','#253a72')
   path([side(23),19,side(93),19,side(40),93,side(16),105],'#b2edff0d')
   path([side(4),74,side(6),221,side(19),202,side(24),102],'#75dcff19')
   box(side(8)-3,38,5,245,'#07142ff2')
   box(side(13),42,2,225,'#55ceee70')
  }
  for(let i=0;i<67;i++){
   const x=i*10-30,y=292-29*(abs(x-300)/300)**3+4*cos(i*1.09)
   box(x,y,14,360-y,ink)
   if(i%4===0)box(x,y-2,11,3,'#357393')
  }
  for(const d of [-1,1]){
   const X=d<0?0:600
   path([X,0,X-d*184,0,X-d*115,5,X-d*66,12,X-d*34,23,X-d*17,41,X,91],'#07172e')
   line([X-d*3,82,X-d*15,46,X-d*36,25,X-d*68,14,X-d*117,7],'#33849b',2)
  }
 }
 function currents(a,t){
  const {box,oval,spark}=a
  for(let i=0;i<62;i++){
   const u=(i*53+t*(7+i%15))%271
   const x=26+(193*i+9)%542+6*sin(t*.73+i*2+u*.03),y=282-u
   if(i%3){
    const r=1.5+(i%5)*.58
    oval(x,y,r,r,'#b4efff0b','#99eef986',1)
    box(x-r*.52,y-r*.63,1.75,1.75,'#e7feffc7')
   }else if(.48<sin(t*1.4+i))spark(x,y,2.5,'#9ef5ff99')
  }
  for(let j=0;j<21;j++){
   const x=(j*47+3)%600+16*sin(j*8+t*.61),y=15+j*7%32+3*sin(t+.7*j)
   box(x,y,5+j%14,2,'#dbfff657')
  }
 }
 const blooms=[
  ['#fffddd','#ffcadb','#fd87b6','#d94a92','#9c4aa6'],
  ['#e6ffff','#adfffd','#57e5f1','#3c96e9','#655ac9'],
  ['#fff8fd','#ebcaff','#c899ff','#a661e1','#6b54c4'],
  ['#fffad9','#ffddae','#ffa382','#ea6b91','#af4d98'],
  ['#ecfffc','#bfffea','#6af4d4','#3ec7cc','#497cbe'],
  ['#fff6fa','#ffc5f2','#fa8ae5','#cc64d1','#764bba'],
  ['#fffff9','#ecfaff','#cdedff','#82abdb','#6577aa'],
  ['#fffdf1','#ffedb6','#ffe070','#f09e5a','#bc5a7a']]
 const inkIndex=({pink:0,blue:1,purple:2,violet:2,orange:3,green:4,white:6,golden:7})[shade]
 function medusa(a,o,t){
  const {g,box,oval,glow,spark}=a,{x,y,z,index:i,pulse:p}=o
  const [white,light,tint,deep,shade]=blooms[inkIndex??(i+(count===3?2:0))%6]
  const contraction=sin(p),width=27.5+1.3*sin(i*2)-2*contraction,height=22+2*cos(i*1.7)+2*contraction
  g.save();g.translate(round(x),round(y));g.scale(z,z)
  glow(0,1,66,tint,'7d');glow(0,15,40,light,'56')
  // Staggered filaments lag the bell. Their curls travel towards the tips.
  for(let j=-3;j<=3;j++){
   const len=53-4*abs(j)+7*sin(j*3.4+i*1.2)
   for(let v=0;v<len;v+=2){
    const q=v/len,h=v*.157-1.8*t+j*.7+i
    const u=j*6.2*(1-.27*q)+4*sin(h)+3*q*sin(.6*p-v*.11)
    const w=abs(j)===1?5+3*sin(h*1.8):2
    const X=round((u-w/2)/2)*2
    box(X-1,v,w+2,3,shade+'b5')
    box(X,v,w,2,j%2===0?tint+'c9':light+'bf')
    if(abs(j)===1)box(X+1,v,2,2,v%10?white+'c6':white)
    if(v+2>=len)box(X,v,3,3,light)
   }
  }
  // Horizontal bands and tiny radial ribs keep the domes luminous at
  // phone size. The upper membrane and lower rim move in opposite phases.
  oval(0,0,width-1,7,shade+'ca')
  const membrane=g.createLinearGradient(0,-height,0,5)
  for(const [n,col] of [[0,white],[.24,light],[.64,tint],[.89,deep],[1,shade]])membrane.addColorStop(n,col)
  for(let v=0;v<=height;v+=2){
   const h=v/height,w=round(width*Math.sqrt(1-(1-h)**2)/2)*2
   const Y=round((v-height)/2)*2
   if(w<2)continue
   box(-w-1,Y,2*w+2,2.1,h<.32?white:light)
   if(w>3)box(-w+1,Y,2*w-2,2,membrane)
   if(w>9)box(-w+5,Y,w-2,2,light+'57')
   if(w>12)box(w-8,Y,5,2,shade+'53')
   for(const j of [-1,1]){
    if(v>4)box(j*10*Math.sqrt(h),Y,2,2,white+'60')
    if(v>6)box(j*19*Math.sqrt(h),Y,2,2,white+'65')
   }
  }
  box(-7,-height,14,3,white)
  box(-15,-height+4,7,3,white);box(-18,-height+7,5,3,white)
  box(-21,-height+11,3,3,white);box(13,-height+7,3,3,white+'d9')
  for(let j=-3;j<=3;j++){
   const x=round(j*(width-4)/3),y=round(2+2*sin(p+j*1.67))
   box(x-4,y-2,8,5,tint);box(x-3,y+1,6,3,light)
   box(x-2,y+3,4,2,white)
   box(x-1,y-6,2,2,white+'bd')
  }
  for(const j of [-1,1]){
   oval(j*4,-9,3,2,white+'a6')
   box(j*6,-14,3,3,white+'c4')
  }
  if(cos(p*.58)>.32)spark(-22,-15,4,white)
  g.restore()
 }
 function terrace(a){
  const {box,wash,path,line,plate,glow,oval}=a
  wash(0,324,morning?['#8abedb','#fce5bf','#ffc787','#c67480']:['#68c7d5','#b5e0dd','#f8dbad','#db7c83'])
  const sx=seed&1?135:465
  glow(sx,63,133,'#ffe7ac','fa')
  oval(sx,63,29,29,'#fffde3')
  for(let i=0;i<19;i++){
   const x=i*173%640-55,y=12+47*(i%5)/5+7*sin(i*43)
   box(x,y,22+i%4*11,7,'#fff7de6b');box(x+8,y-3,15,4,'#fff7de80');box(x-8,y+3,17,3,'#fff7de86')
  }
  for(let j=0;j<21;j++){
   const x=j*34-28,y=102+sin(29*j)*13
   box(x,y,39,182,'#ae99a1');box(x+29,y,9,152,'#9687a2')
   box(x+6,y-9,7,10,'#998aa0');box(x+4,y-11,11,4,'#ae8b91')
   for(let i=0;i<3;i++)box(x+4+i*9,y+10,5,12,'#cda6a0')
  }
  for(let j=0;j<9;j++){
   const x=j*84-53,y=116+32*sin(j*123)
   const wall=['#ffe0b5','#efa596','#e8c7b1','#f4cf9e'][j%4]
   box(x,y+15,86,138,wall);box(x+65,y+15,21,150,'#bd8280')
   box(x+45,y-23,9,28,'#ae6f76');box(x+43,y-24,14,5,'#784e6d')
   path([x-4,y+21,x+8,y,x+69,y,x+88,y+21],'#555483','#544265',2)
   box(x-2,y+22,88,4,'#93576f');box(x-2,y+26,88,3,'#fff1c3')
   for(let i=0;i<3;i++){
    const xx=x+6+i*20
    box(xx,y+4,9,11,'#ae7b83');box(xx+2,y+6,5,8,'#ffcf9a')
    for(let r=0;r<3;r++){
     const Y=y+36+r*26
     box(xx-3,Y,17,18,'#af6c6e');box(xx,Y,11,18,'#6f6080')
     box(xx+2,Y+2,4,10,'#f7be9d');box(xx+7,Y+2,2,10,'#cf9c9b')
     box(xx-2,Y+17,15,3,'#fce1b1')
    }
   }
  }
  if(balcony){
   box(0,161,600,8,'#39324c');box(0,161,600,2,'#95606b')
   for(let i=0;i<22;i++){
    const x=29*i-9
    box(x,167,5,70,'#44354d');box(x,170,2,52,'#845b70')
    for(const d of [-1,1]){
     line([x+2,171,x+2+d*11,179,x+2+d*11,191,x+2+d*5,193,x+2+d*5,187],'#44354d',2)
     line([x+2,216,x+2+d*11,208,x+2+d*11,198,x+2+d*5,196,x+2+d*5,201],'#44354d',2)
    }
   }
  }else{
   for(const x of [0,83,506,590]){box(x,0,13,217,'#753e52');box(x+2,0,7,217,'#ffe9b7')}
   box(0,65,600,9,'#9c6058');box(0,66,600,5,'#ffeabf')
  }
  for(const d of [-1,1]){
   const x=d===1?0:600
   const u=v=>x+d*v
   path([x,0,u(65),0,u(33),44,u(26),103,u(0),169],'#fcce9a')
   path([x,0,u(48),0,u(20),76,u(12),120,u(0),186],'#bd6467')
   line([u(38),0,u(11),86],'#ec9a72',8)
   box(d===1?0:586,0,14,231,'#783b50')
  }
  wash(223,81,['#ffe4ab','#f7ad78','#ca7464','#5c344a'])
  for(let i=0;i<80;i++){
   const x=i*173%612-12,y=226+i*53%56
   box(x,y,7+i%13*3,2,i%3?'#b869534d':'#ffecd07d')
  }
  box(0,221,600,3,'#955257');box(0,224,600,3,'#ffffca')
  box(0,267,600,3,'#f9c287');box(0,270,600,4,'#753849');box(0,274,600,13,'#aa5253')
  plate(-3,281,606,80,0,'#452439')
 }
 function herb(a,o,t){
  const {g,box,oval,line,path,plate}=a,{x,y,z,index:i}=o
  g.save();g.translate(x,y);g.scale(z,z)
  oval(-4,-1,35,6,'#72314967')
  const dark='#643249',tone=['#dc6c46','#eb8f59','#bd543e'][i%3]
  path([-25,-42,25,-42,20,-3,16,0,-16,0,-20,-3],tone,dark,2.5)
  path([16,-40,24,-40,18,-3,8,-2],'#9c3b40')
  box(-18,-36,5,28,'#ffae6e');box(-13,-36,3,27,'#ff9762')
  box(-19,-8,38,3,'#a84c42')
  plate(-27,-48,54,13,3,tone,dark,2)
  box(-24,-45,45,3,'#ffbb7f');box(-24,-38,47,3,'#ac4540')
  oval(0,-47,24,5,dark);oval(0,-46,21,3,'#532f3c')
  for(let j=-2;j<=2;j++){box(j*6-1,-24,3,3,'#ffe8a9');if(j%2)box(j*6-1,-21,3,3,'#ffca87')}
  // Rounded, opposed basil leaves grow from each pair of stem nodes.
  function leaf(x,y,d,s,rot,layer){
   g.save();g.translate(round(x),round(y));g.rotate(rot);g.scale(d*s,s)
   const shadow=layer?'#155345':'#143d38',body=layer?'#4f9c3b':'#267448',lip=layer?'#d3e870':'#78b848'
   path([0,0,2,-7,7,-13,13,-15,21,-14,26,-10,29,-6,26,-4,21,2,15,5,8,5,3,3],body,shadow,2)
   path([0,0,7,-5,17,-8,25,-7,19,-2,10,2],layer?'#39813c':'#18583c')
   path([5,-9,12,-14,19,-13,24,-10,14,-11],lip)
   line([1,0,10,-5,18,-8,25,-8],lip,1.5)
   for(let j=0;j<2;j++){
    const x=9+6*j,Y=-4-3*j
    line([x,Y,x+1,Y-5],lip,1.35);line([x,Y,x+5,Y+3],body,1.5)
   }
   g.restore()
  }
  for(let j=-1;j<=1;j++){
   const xx=j*10+3*sin(i+j+t*.82)+3*sin(i*7+j*4),Y=-105+abs(j)*18+5*sin(i*17)+7*sin(i*4+j*2)
   line([j*5,-46,j*9,-69,xx,Y],'#18513b',5)
   line([j*5,-46,j*9,-69,xx,Y],'#8acf50',2)
   for(const d of [-1,1]){
    leaf(xx,Y,d,.77,-(.43+.17*sin(j*i+2))*d,1)
    leaf(xx,Y+15,d,.85,(.04+.25*sin(i+j*3))*d,j!==0)
    if(j)leaf(xx,Y+29,d,.84,.44*d,0)
   }
  }
  for(const d of [-1,1]){leaf(0,-78,d,1.03,-.24*d,1);leaf(0,-66,d,1.05,.42*d,1)}
  g.restore()
 }
 function ambience(a,scene){
  const {box,glow,path,oval}=a,{light,t}=scene
  const sx=seed&1?135:465
  if(light<1)box(0,0,600,286,'rgba(43,42,94,'+((1-light)*.41)+')')
  if(light>.25){
   glow(sx,63,198,'#ffeec0','85')
   path([sx-16,0,sx+82,0,sx+204,273,sx+51,273],'#fff1a625')
   path([sx-74,0,sx-63,0,sx+23,262,sx-22,262],'#fff1a624')
  }
  for(let j=0;j<28;j++)oval((j*113)%574+12+5*sin(t+j),((j*17+4*t)%218)+14,1.1,1.1,'#fffbd4ab')
 }
 function surroundings(a,t){
  const {box,wash,oval,path,line,glow,g}=a
  const stage=k.stage?.complete&&k.stage.naturalWidth
  if(stage)g.drawImage(k.stage,0,0,600,360)
  else if(k.cameraBackdrop)k.cameraBackdrop(t)
  else wash(0,360,['#665c92','#fcae88','#ffc98b'])
  if(portrait?.pier){
   const evening=/\b(?:sunset|dusk|evening)\b|傍晚|黄昏|黃昏/u.test(m)
   if(!stage){
    wash(0,166,evening?['#554d89','#e98684','#ffcd8e']:['#77b7d6','#c5f0da','#ffecbf'])
    glow(441,114,87,'#ffd67a','a0');oval(441,114,23,23,'#fff0ae')
    for(let j=0;j<19;j++){
     const x=(j*83)%610-5
     for(let h=0;h<3;h++)box(x+h*7,57+j*27%62+h*3,28-h*5,3,'#fff6dd33')
    }
    for(let j=0;j<23;j++){
     const x=j*29,h=5+(j*37)%24
     box(x,166-h,37,h,'#774d6a')
     box(x+9,161-h,8,5,'#764969');box(x+5,171-h,6,4,'#ffc684')
    }
   }
   wash(163,122,['#577797','#3d577d','#224269'])
   for(let j=0;j<87;j++)box((j*127+4*cos(j*4+t*2))%600,166+j*29%91,5+j*19%28,2,'#99cccc8c')
   for(let j=0;j<14;j++){
    const w=47-j*2+cos(t*1.5+j)*9
    box(441-w/2+7*cos(t+j*2),167+j*4,w,3,evening?'#ffd389ac':'#fffbe7cc')
   }
   for(let i=0;i<7;i++){
    const x=i*98-19
    line([x,185,x+20,198,x+46,203,x+76,198,x+98,185],ink,5)
    box(x-9,178,18,85,'#402945');box(x-6,181,9,81,'#985657')
    box(x-12,173,24,11,ink);box(x-9,175,18,5,'#ffcc88')
   }
   for(let i=0;i<7;i++){
    const y=245+17*i
    box(0,y,600,17,ink);box(0,y+3,600,14,i%2?'#975550':'#ae6456')
    box(0,y+3,600,3,'#e79b68')
    for(let j=0;j<6;j++){
     const x=j*114+(i%2)*52-40
     box(x,y+2,3,15,ink);box(x-6,y+8,3,3,ink);box(x+8,y+8,3,3,ink);box(x+15,y+12,37,2,'#7a3a45')
    }
   }
  }
 }
 function subjectInPlace(a,scene){
  const {t,targets}=scene
  surroundings(a,t)
  if(portrait){
   const {x,y}=targets[0]
   a.oval(x,254,30+(y-250)*.15,6,'#18112b80')
   if(typeof pilot==='function')pilot(x,y,1.66,y<242?'jump':'idle',x>300?-1:1,portrait.sender)
  }else{
   for(const o of targets){
    a.glow(o.x,o.y,38*o.z,'#ffe5a1','5a')
    k.prop(o.x,o.y,54*o.z,0,t)
   }
  }
 }
 function throughLens(a,scene){
  const {g,box,glow,oval,line,wash}=a
  wash(0,300,['#0f1128','#22224b','#485788'])
  for(let j=0;j<114;j++){
   const x=12+(j*197)%576,y=11+j*59%254
   const light=sin(scene.t+j*.82)
   if(j%12===0){
    glow(x,y,10,'#f2b4ff','38')
    line([x-4,y,x+4,y],ivory,1);line([x,y-4,x,y+4],ivory,1)
   }else box(x,y,1+j%2,1+j%2,light>.35?'#d9faff':'#8694ce')
  }
  const {x,y}=scene.targets[0]
  glow(x,y,107,'#ede1aa','66')
  function disc(x,y){
   oval(x,y,53,53,'#eddaaa')
   oval(x+4,y-3,49,49,'#fff1c4')
   for(let j=0;j<20;j++){
    const a=j*1.655,r=18+j*13%26
    const dx=round(x+cos(a)*r),dy=round(y+sin(a)*r)
    const w=3+j*7%6,h=w*.85
    oval(dx,dy,w,h,'#fff9d6')
    oval(dx-1,dy-1,w,h,'#e4cb9a')
    box(dx-w/2,dy+h*.2,w*1.1,2,'#f4dfad')
   }
   for(let j=0;j<12;j++){
    const Y=y-46+j*8,X=x-Math.sqrt(53*53-(Y-y)**2)
    box(X+1,Y,5+(j*7)%8,4,'#bfb2889d')
   }
  }
  // A soft, doubled exposure belongs to the print, not the live view.
  if(scene.print&&facts.blur){
   g.save()
   const distance=10
   for(let j=0;j<16;j++){
    g.globalAlpha=.135
    disc(x+cos(j*2.4)*distance*(j/16),y+sin(j*2.4)*distance*(j/16))
   }
   g.restore()
  }else disc(x,y)
  if(!scene.print&&facts.telescope){
   for(const d of [-1,1]){
    const x=d===1?594:6
    line([x,0,x-52*d,0,x-10*d,60,x-10*d,209,x-52*d,285,x,285],ink,1)
    for(let i=0;i<19;i++)box(d===1?568:23,27+13*i,i%3?5:10,1,'#b0cbda')
   }
   line([300,19,300,38],ivory,2);line([300,250,300,269],ivory,2)
   line([44,145,68,145],ivory,2);line([532,145,556,145],ivory,2)
  }
 }
 let mural=null,captured=null
 function picture(a,scene,back=false){
  if(moon){throughLens(a,scene);return}
  if(portrait||group){subjectInPlace(a,scene);return}
  const {g}=a
  if(!mural){
   const layer=k.newCanvas?.(600,360)||(typeof document!=='undefined'&&document.createElement?.('canvas'))
   if(layer?.getContext&&layer!==g.canvas){
    layer.width=600;layer.height=360
    const brush=layer.getContext('2d')
    if(brush&&brush!==g){(plant?terrace:tank)(brushes(brush));mural=layer}
   }
  }
  if(mural){g.imageSmoothingEnabled=false;g.drawImage(mural,0,0)}
  else (plant?terrace:tank)(a)
  if(!plant)currents(a,scene.t)
  if(!back)for(const subject of scene.targets)(plant?herb:medusa)(a,subject,scene.t)
  if(plant)ambience(a,scene)
 }
 function viewfinder(a,frame,ready){
  const {box,line,glow}=a,{x,y,w,h}=frame
  const l=x-w/2,r=x+w/2,t=y-h/2,b=y+h/2
  const shade=plant?'#1f173d75':'#030b286b',edge=ready?lime:ivory
  box(0,0,600,t,shade);box(0,b,600,288-b,shade)
  box(0,t,l,h,shade);box(r,t,600-r,h,shade)
  for(const d of [-1,1]){
   line([x+d*w/2,t,x+d*w/2,b],edge+'87',1)
   line([l,y+d*h/2,r,y+d*h/2],edge+'87',1)
   for(const e of [-1,1]){
    const a=x+d*w/2,b=y+e*h/2
    const arm=[a-22*d,b,a,b,a,b-22*e]
    if(ready)glow(a,b,21,lime,'65')
    line(arm,'#0c183bb5',7);line(arm,edge,4)
    const xx=x+d*w/6,yy=y+e*h/6
    box(xx-4,yy,9,1,'#faffef66');box(xx,yy-4,1,9,'#faffef66')
   }
  }
 }
 function cameraBody(a,scene,frame,measure,aimed,left,miss,review){
  const {line,plate,box,text,oval,path,glow}=a
  const {inFrame,fitting,lit,ready}=measure,ok=ready&&aimed
  const [glint,paint,shadow]=palette[camera]||['#bbdce0','#60768f','#30425e']
  const {x,y}=shutter
  box(0,285,600,76,ink);box(0,290,600,70,paint);box(0,290,600,4,glint)
  box(0,350,600,10,shadow);box(0,350,600,2,glint)
  for(const x of [14,572])for(let j=0;j<3;j++){
   box(x+j*5,300,3,40,shadow);box(x+j*5,301,1,37,glint)
  }
  plate(38,298,46,45,6,ink,shadow)
  box(45,304,32,33,ivory);box(47,309,28,22,ink)
  for(let i=0;i<5;i++){
   box(48+i*6,305,3,2,ink);box(48+i*6,333,3,2,ink)
  }
  if(!review)text('1',61,320,18,24,gold)
  plate(94,297,348,47,5,ink,shadow,2)
  box(98,300,339,2,'#3f4560')
  const color=ok?lime:miss?'#ffa08f':ivory
  if(!review){
   text(inFrame+' / '+count,140,317,20,70,color)
   box(181,306,2,25,'#444d69')
   let message=tr('Move the frame','移动取景框','Déplace le cadre')
   if(!fitting)message=tr('Wait for the group','等水母靠拢','Attends le groupe')
   else if(inFrame===count&&!lit)message=portrait?tr('Wait for the jump','等待跳跃','Attends le saut'):tr('Wait for the light','等光线变化','Attends la lumière')
   else if(ready&&!aimed)message=tr('Hold still','保持稳定','Ne bouge plus')
   else if(ok)message=tr('Take the photo','按快门拍照','Prends la photo')
   text(message,291,318,18,200,color)
   const dx=scene.bounds.x-frame.x,dy=scene.bounds.y-frame.y
   if(fitting&&!ok&&inFrame<count){
    const vertical=abs(dy)>abs(dx)
    const a=vertical?0:(dx>0?1:-1),b=vertical?(dy>0?1:-1):0
    line([413-8*a,318-8*b,413+8*a,318+8*b],gold,3)
    for(const d of [-1,1])line([413+d*b*6,318+d*a*6,413+8*a,318+8*b],gold,3)
   }else if(ok)line([406,318,412,324,424,311],lime,3)
   else{
    line([406,310,420,310,406,326,420,326,406,310],gold,2)
    box(409,323,9,2,gold)
   }
   box(104,336,327,3,'#39405f')
   box(104,336,327*clamp(left),3,left<.25?'#fe8962':ok?lime:'#abbeee')
  }else{
   for(let i=0;i<count;i++)oval(118+i*21,320,6,6,i<inFrame?lime:'#455575',ivory,1)
  }
  oval(x,y+2,34,34,shadow);oval(x,y,33,33,'#c8d2dd',ink,3)
  oval(x,y,29,29,ink,ivory,1.5)
  if(ok)glow(x,y,43,lime,'bb')
  oval(x,y+1,24,24,ok?'#158678':'#a23555')
  oval(x,y-2,24,23,ok?'#39d9ac':'#f85d69')
  line([x-15,y-15,x-9,y-19,x+3,y-21],ok?'#b6ffe9':'#ffa489',2)
  const icon=ok?ink:ivory
  path([x-12,y-6,x-6,y-6,x-3,y-10,x+4,y-10,x+7,y-6,x+12,y-6,x+12,y+8,x-12,y+8],icon)
  oval(x,y+1,6,6,ok?lime:'#d9445a');oval(x,y+1,3.5,3.5,icon)
  for(const X of [463,560]){oval(X,317,4,4,ink);box(X-1,315,2,2,glint)}
 }
 // Render the frozen scene again through the exact captured aperture.
 // No replacement pose, new illustration or second exposure is involved.
 function print(a,scene,frame,elapsed,review){
  const {g,plate,box,line,text}=a
  const u=reduced?1:ease((elapsed-.14)/.88)
  if(!reduced&&elapsed<.24)box(0,0,600,360,'rgba(245,255,250,'+(.63*(1-elapsed/.24))+')')
  if(!u)return
  box(0,0,600,360,'rgba(9,12,36,'+.68*u+')')
  const scale=min(422/frame.w,234/frame.h),w=frame.w*scale,h=frame.h*scale
  g.save();g.translate(300,158+(1-u)*193);g.rotate(reduced?0:-.036*u)
  const z=.8+.2*u;g.scale(z,z)
  plate(-w/2-10,-h/2-7,w+32,h+65,5,'#0d0b2388',null)
  plate(-w/2-16,-h/2-16,w+32,h+65,4,'#fffae9','#ffeac0',2)
  g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip()
  g.scale(scale,scale);g.translate(-frame.x,-frame.y)
  picture(a,moon?{...scene,print:true}:scene)
  g.restore()
  plate(-w/2,-h/2,w,h,0,null,'#181b384d',2)
  if(!review){
   text(subjects,0,h/2+24,18,w-30,'#3b3550')
   for(const d of [-1,1])line([d*(w/2-7),h/2+23,d*(w/2-23),h/2+23],'#d79b83',2)
  }
  g.restore()
 }
 function entrance(a){
  const {box,plate,line,oval,path,wash}=a
  if(plant){
   wash(285,75,['#6d3448','#a05048','#bd6552','#733344'])
   box(0,285,600,7,'#59263d');box(0,296,600,3,'#d97752')
   for(let j=0;j<5;j++){
    const x=j*133-27
    plate(x,310,124,79,6,'#7f3745','#cc7352')
    plate(x+5,315,114,69,6,'#a4483f','#5a2b3c')
   }
   return
  }
  wash(291,69,['#101429','#17244b','#123961'])
  for(let i=0;i<14;i++)line([300+(i-7)*55,293,300+(i-7)*78,360],'#11213a',2)
  for(let i=0;i<70;i++)box(i*153%593,300+i*53%60,5+i%16,2,'#92f3ff18')
  box(0,291,600,4,'#0d122b');box(0,295,600,2,'#657ca3')
  for(let i=0;i<6;i++)box(35+i*108,289,4,71,'#080f2b')
  box(0,305,600,5,'#050d29');box(0,304,600,2,'#57869d')
  // From behind, only the visitors' outlines interrupt the reflected light.
  const visitor=(x,y,d)=>{
   const edge=d>0?'#37658e':'#534976'
   path([x-39,360,x-35,y+33,x-14,y+23,x-14,y,x+13,y,x+13,y+23,x+34,y+32,x+39,360],'#080f28',edge,2)
   oval(x,y,20,23,'#080f28',edge,2)
   for(let j=-1;j<=1;j++){
    const h=y-13-j*d
    oval(x+j*11,h,10,9,edge)
    oval(x+j*11,h+2,10,9,'#080f28')
   }
   for(const side of [-1,1]){
    oval(x+side*19,y+3,3,6,'#080f28')
    box(x+side*20-1,y-10,3,11,'#080f28')
   }
   if(d<0){
    oval(x+19,y+13,10,15,'#080f28',edge,1)
    box(x+10,y+6,10,24,'#080f28')
   }else{box(x-11,y-25,6,4,edge);box(x-16,y-21,11,7,'#080f28')}
   line([x-21,y+29,x-10,y+35,x+8,y+35,x+18,y+30],'#102341',4)
  }
  visitor(together?256:300,282,1)
  if(together)visitor(335,295,-1)
 }
 function paint(scene,frame,{mode='play',review=false,aimed=true,left=1,miss=false,elapsed=0}={}){
  const g=k.framingCtx||c,a=brushes(g)
  g.save();g.beginPath();g.rect(0,0,600,360);g.clip()
  picture(a,scene,mode==='finale'&&(elapsed>.14||reduced))
  if(mode==='intro'&&!portrait&&!group&&!moon)entrance(a)
  if(mode==='finale')print(a,scene,frame,elapsed,review)
  if(mode==='play'){
   const measure=check(scene,frame)
   viewfinder(a,frame,measure.ready&&aimed)
   cameraBody(a,scene,frame,measure,aimed,left,miss,review)
  }
  g.restore()
 }
 function sample(mode,t=1.6,review=false){
  const scene=layout(reduced?0:mode==='intro'?t*.46:portrait?1.65:4.28,0)
  const frame=size(0)
  center(frame,scene.bounds.x-(mode==='play'?56:0),scene.bounds.y)
  paint(scene,frame,{mode,review,left:.76,elapsed:2.4})
 }
 function make(s){
  if(!s.auto)captured=null
  const help=clamp(s.assist||0,0,3),frame=size(help),length=s.left||24
  center(frame,seed&1?0:600,162)
  let scene=layout(0,help),drag=null,aimed=false,shot=false,miss=0,quality=0,focus=0
  const focused=()=>aimed&&focus>=1
  function steer(x,y){
   if(!s.live||shot||!Number.isFinite(x+y))return
   const ox=frame.x,oy=frame.y
   center(frame,x,y);aimed=true;miss=0
   if(Math.hypot(frame.x-ox,frame.y-oy)>12||!check(scene,frame).ready)focus=0
  }
  function expose(){
   if(!s.live||shot)return
   const meter=check(scene,frame)
   if(!focused()||!meter.ready){miss=.62;return}
   shot=true;drag=null;quality=meter.quality
   if(!s.auto)captured={scene,frame:{...frame}}
   s.add([0,180,315,500][quality],shutter.x,shutter.y)
   s.finishWave?.()
  }
  function tap(x,y){
   if(!s.live||shot||!Number.isFinite(x+y))return
   if(Math.hypot(x-shutter.x,y-shutter.y)<=shutter.r){expose();return}
   if(y>286)return
   const anchor=abs(x-frame.x)<=frame.w/2&&abs(y-frame.y)<=frame.h/2
   if(!anchor)steer(x,y)
   drag={x,y,fx:frame.x,fy:frame.y,moved:false}
  }
  function move(x,y){
   if(!drag||shot||!s.live||!Number.isFinite(x+y))return
   if(Math.hypot(x-drag.x,y-drag.y)>3)drag.moved=true
   if(drag.moved)steer(drag.fx+x-drag.x,drag.fy+y-drag.y)
  }
  function up(x,y){
   if(!drag)return
   move(x,y)
   if(!drag.moved)steer(drag.x,drag.y)
   drag=null
  }
  function key(q){
   if(q==='Enter'||q===' ')expose()
   else if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(q)){
    steer(frame.x+(q==='ArrowRight'?15:q==='ArrowLeft'?-15:0),frame.y+(q==='ArrowUp'?-11:q==='ArrowDown'?11:0))
   }else return false
   return true
  }
  function step(dt){
   if(!s.live||shot||dt<=0)return
   miss=max(0,miss-dt)
   scene=layout(reduced?0:s.age*pace*(1-.06*help),help)
   // Brief autofocus prevents a passing subject from arming the shutter.
   focus=aimed&&check(scene,frame).ready?min(1,focus+dt/(reduced?.09:.28-.035*help)):0
  }
  function bot(dt=.033){
   if(!s.live||shot||s.age<.6)return
   const b=scene.bounds,dist=max(.6,dt*115)
   steer(frame.x+clamp(b.x-frame.x,-dist,dist),frame.y+clamp(b.y-frame.y,-dist,dist))
   if(s.age>3.4&&focused()&&check(scene,frame).quality===3)expose()
  }
  return {tap,move,up,key,cancel(){drag=null},bot,step,finale:reduced?1.6:3.35,
   paint(t,dt,end=0){paint(scene,frame,{mode:shot?'finale':'play',aimed:focused(),left:s.left/length,miss:miss>0,elapsed:end})},
   inspect:mode=>sample(mode,1.6,true),
   status(){
    const meter=check(scene,frame)
    return {...meter,frame:{...frame},bounds:{...scene.bounds},targets:scene.targets.map(q=>({...q})),shutter:{...shutter},
     light:scene.light,aimed,focus,shots:shot?1:0,quality:shot?quality:meter.quality,ready:!shot&&focused()&&meter.ready}
   }}
 }
 return {id:'framingGame',artScope:moon?'local':portrait?'stage':group?'main':'local',ownSet:true,noBurst:true,noRush:true,tip,goal,facts,names:[''],goals:[150,300,450],waves:[reduced?28:24],
  make,cameo:(t,end=false)=>end&&captured?paint(captured.scene,captured.frame,{mode:'finale',elapsed:2.4}):sample(end?'finale':'intro',t),inspect:()=>sample('play')}
}
