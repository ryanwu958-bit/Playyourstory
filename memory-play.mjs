// Helpers bundled into the same closure as the game, including offline gifts.
// No model-generated code ever executes here.
export function stepMechanic(step,memory,fallback){
 if(['share','mend'].includes(step.gesture))return fallback
 // The action and the memory must both describe doing it. Finding a
 // camera, carrying a photo or sitting in a row does not imply a new task.
 const rules=[
  ['snap',/\b(?:photograph(?:ed|ing)?|snap(?:ped|ping)?|(?:take|took|taking|shoot|shot|pose[ds]? for)\s+(?:\w+\s+){0,3}(?:photos?|pictures?|selfies?|photographs?))\b|拍了?照|拍了?[张張]|拍了?[^，。！？]{1,12}的照片|拍下|合影|自拍/iu],
  ['pour',/\b(?:pour(?:ing|ed)?|refill(?:ed|ing)?)\b|倒入|倒[进進]|斟|倒茶|倒水/iu],
  ['tend',/\b(?:water(?:ed|ing)|(?:water|grow|grew)\b.{0,22}\b(?:pot|plant|garden|flower|seed|basil|mint|rose|orchid)\w*)\b|浇花|浇水|澆水/iu],
  ['row',/\b(?:rowed|rowing|paddled|paddling|kayaked|kayaking|canoed|canoeing)\b|(?:^|\b(?:we|i|you|to|and)\s+)(?:row|paddle|kayak|canoe)\b|划了?(?:小|木|独木|獨木)?船|划[桨槳]|划艇/iu],
  ['dance',/\b(?:dance|dancing|danced|waltz(?:ed)?|tango)\b|跳了?(?:一[支段曲场場])?舞|共舞/iu],
  ['stack',/\b(?:stacked|stacking|piled|piling|(?:build|built)\b.{0,16}\btower)\b|(?:^|\b(?:we|i|you|to|and)\s+)(?:stack|pile)\b|垒|堆叠|叠起/iu],
  ['balance',/\b(?:balance|balanced|carry|carried|carrying|balancing)\b|端稳|托住|端起/iu],
  ['trace',/\b(?:write|wrote|writing|trace|traced|tracing|draw|drew|drawing|signed|signing|sketch|sketched)\b|(?:^|\b(?:we|i|you|to|and)\s+)sign\b|描|[写寫][下了]|[画畫][出了]|[签簽]名/iu],
  ['aim',/\b(?:throw|threw|toss|tossed|shoot|shot|aim)\b|投[进進]|扔[出给給]|[抛拋]出/iu],
  ['rally',/\b(?:rally|rallied|rallying|volley(?:ed)?|(?:play(?:ed|ing)?|serve[ds]?|hit|return(?:ed)?)\b.{0,24}\b(?:tennis|badminton|squash|ping[ -]pong|pickleball))\b|对打|打.{0,4}(?:羽毛球|壁球|网球|乒乓球)/iu],
  ['dash',/\b(?:jump|jumped|leap|leapt|hurdle)\b|跳过|跃过/iu],
  ['find',/\b(?:find|found|search|searched|locate|located|spot|spotted|look(?:ed|ing)? for)\b|找|搜寻/iu]
 ]
 // A negative in a different clause must not hide a real later action.
 const clean=s=>String(s||'').normalize('NFKC').replace(/\b(instead of|rather than)\b/giu,', $1').split(/[,.!?。！？;；，]|\b(?:but|then)\b|但是|然后|然後/iu)
  .map(v=>v.trim()).filter(v=>v&&!/(?:\b(?:didn.t|don.t|wasn.t|couldn.t|never|not|almost|no|without|instead of|rather than|forgot to|wished|planned|imagined)\b|没有|沒有|没能|并未|不曾|差[点點]|忘(?:了|[记記]))/iu.test(v))
 const action=clean(step.action)[0]||'',facts=clean(memory)
 let best=fallback,at=Infinity
 for(const [kind,pattern] of rules){
  const hit=pattern.exec(action)
  if(hit&&hit.index<at&&facts.some(line=>pattern.test(line))){best=kind;at=hit.index}
 }
 return best
}

export function tableDetails(memory){
 const words=String(memory||'').normalize('NFKC')
 const colors='blue|red|green|yellow|pink|orange|purple|white|black|brown'
 const colorOf=(thing,cn)=>{
  const a=new RegExp('\\b('+colors+')\\s+(?:(?:folding|plastic|paper|enamel|lawn|camping|garden|little|ceramic|picnic|wooden|tiny)\\s+){0,3}(?:'+thing+')\\b','iu').exec(words)
  const b=new RegExp('([蓝藍红紅黄黃绿綠白黑紫橙粉棕])色?的?(?:小|大|折叠|沙滩)?(?:'+cn+')','u').exec(words)
  return a?.[1]?.toLowerCase()||({蓝:'blue',藍:'blue',红:'red',紅:'red',黄:'yellow',黃:'yellow',绿:'green',綠:'green',白:'white',黑:'black',紫:'purple',橙:'orange',粉:'pink',棕:'brown'})[b?.[1]]||''
 }
 const petLine=words.split(/[.!?;。！？；]|\bbut\b/iu).find(line=>/\b(?:slept|asleep|sleeping|napped|dozed|snoozed|curled up)\b|睡|打盹/iu.test(line)&&!/(?:\b(?:not|no|never|didn.t|wasn.t|without|wished|imagined)\b|没[有能]?|沒[有能]?|[并並]未|[从從][来來]?不|[从從]未|差[点點])/iu.test(line))
 const animal=!petLine?'':/\b(?:dog|puppy|pup|beagle|corgi|terrier|retriever|husky)\b|狗|犬/iu.test(petLine)?'dog':/\b(?:cat|kitten|tabby|kitty)\b|猫|貓/iu.test(petLine)?'cat':''
 // Only an actual location can move the meal. A train we missed or a
 // beach on a calendar is not the setting of a later conversation.
 const places=words.toLowerCase().split(/[.!?;。！？；]|\b(?:but|instead|mais|pero)\b|但是|可是/u).filter(line=>
  !/\b(?:never|not|didn't|didn’t|no|wasn't|missed|wished|planned|dreamed|almost|calendar|photo of|poster of|away from|jamais|pas|nunca)\b|没去|不在|[没沒]赶上|照片|海报|本来打算/u.test(line))
 const where=(pattern)=>places.some(s=>pattern.test(s))
 const beach=where(/\b(?:at|on|by|near) (?:our |that |the |a )?(?:sandy )?(?:beach|seaside|shore)\b|\b(?:en la playa|sur la plage)\b|海[边邊]|沙[滩灘]|海岸/u)
 const train=where(/\b(?:on|aboard|inside|in) (?:our |the |a )?(?:moving |night |last |morning )?(?:train|metro|subway|carriage)\b(?! (?:platform|station|ticket|map))|\b(?:dans le train|a bordo del tren|en el tren)\b|(?:火[车車]|高[铁鐵]|[动動][车車])上/u)
 const rink=where(/\b(?:at|by|inside|beside) (?:our |the |a )?(?:ice|skating|hockey) rink\b|冰[场場]|溜冰[馆館]/u)
 const outside=beach||where(/\b(?:yard|backyard|picnic|park|campground|outdoors|outside|garden|cookout)\b|院子|公[园園]|野餐|[户戶]外/u)
 const grill=/\b(?:bbq|barbe[qc]ue|grill|cookout)\b|烤架|烧烤|燒烤/iu.test(words)
 return {plate:colorOf('plate|dish|saucer','盘|碟'),chair:colorOf('chair|stool','椅|凳'),animal,
  chairPresent:!!petLine&&/\bchair\b|椅/iu.test(petLine),coat:/beagle|比格/iu.test(petLine||'')?'beagle':/tabby|狸花/iu.test(petLine||'')?'tabby':'natural',
  grill,outside,beach,train,rink}
}

// A single remembered serving. Make the cut, choose who gets which piece,
// then guide it into place. A saved piece stays whole, even on a retry.
export function passThePlate(k){
 const story=k.p.sharing
 if(!story||!['equal','larger','save'].includes(story.kind)||story.kind!=='equal'&&!['sender','recipient'].includes(story.who))return null
 const {base,milk,sun,pool,ruby}=playInk,tr=k.tr,who=story.who==='sender'?1:0
 const left=k.friendOf[0],right=k.friendOf[1],receiver=who?right:left
 const whole=story.kind==='save',equal=story.kind==='equal'
 const ratio=measuredPortion(k.memory)
 // Never undo an editor choice or rely on a ratio from another memory.
 const quarters=ratio?.kind==='larger'&&story.kind===ratio.kind&&story.who===ratio.who
 const count=d=>d<0?ratio.recipient:ratio.sender
 const eating=whole&&String(k.memory||'').match(/\b(i|you) ate it whole while (you|i) watched\b/i)
 const observed=eating&&confirmedMention(k.memory,eating[0],'action')&&eating[1].toLowerCase()===(who?'i':'you')&&eating[2].toLowerCase()===(who?'you':'i')
 // Bowls have an existing scoop-and-pour interaction. A cut across
 // noodles or a bucket of popcorn would erase what is being shared.
 if(!whole&&['fries','popcorn','noodles','icecream'].includes(k.item))return null
 const details=tableDetails(k.memory)
 const {animal,coat,chair,chairPresent,grill,outside,beach}=details
 const palette={blue:['#193d83','#468dda','#b5ecff'],green:['#216052','#61bf90','#bff9c8'],red:['#a2303e','#e25b51','#ffb997'],orange:['#a53c32','#f89342','#ffdc90'],yellow:['#be7221','#ffd656','#fff8aa'],pink:['#af4263','#ff98b0','#ffe2dc'],purple:['#523578','#a184eb','#f0c6ff'],white:['#968697','#e8e1dd','#fffced'],black:['#241e36','#4c4059','#998fa4'],brown:['#673431','#ae704e','#f6cd92']}
 const plateInk=palette[details.plate]||palette.blue
 const wing=!k.paintedMain&&k.item==='chicken'&&/\bwings?\b|鸡翅|雞翅/iu.test(k.memory)
 const bag=whole&&/\bpaper bag\b|纸袋|紙袋|sac en papier|bolsa de papel/iu.test(k.memory)
 const yard=outside&&!details.train&&!details.rink?petCircuitYard(k,{grill,ground:beach?'sand':'grass'}):null
 const name=k.name
 const food=/^(?:a|an|some|the|my|our|your) /iu.test(name)?name:'the '+name
 const intro=quarters?tr('Cut three quarters for '+receiver+'.','把四份里的三份留给'+receiver+'。'):whole?tr('Keep '+food+' whole for '+receiver+'.','把'+name+'完整地留给'+receiver+'。'):equal?tr('Split '+food+' evenly.','把'+name+'平分。'):tr('Cut a bigger piece for '+receiver+'.','给'+receiver+'切大一点。')
 const toX=who?468:132
 const splitX=whole||equal?0:(who?-1:1)*(quarters?30:18)
 const plateY=239
 function disk(x,y,z){
  c.save();c.translate(x,y);c.scale(z,z)
  oval(0,13,89,32,'#50263845')
  if(!details.plate&&k.part?.('plate')?.(0,2,178,72,false)){c.restore();return}
  oval(0,5,93,39,base);oval(0,4,90,36,plateInk[0])
  oval(0,0,93,38,base);oval(0,-1,90,35,plateInk[2]);oval(0,0,86,32,plateInk[1])
  oval(0,-1,73,26,plateInk[0]);oval(0,2,71,23,plateInk[1]);oval(-51,-16,12,2.7,'#ffffff99')
  c.restore()
 }
 function passingWindow(t){
  const u=instant?0:t
  rect(0,0,600,188,'#5d3857')
  rect(0,12,600,157,'#ae6452')
  rect(0,35,600,130,base)
  rect(0,43,600,121,grad(43,165,'#7c92c4','#ffd69c'))
  glow(399,95,56,'#ffcf8d');dot(399,93,19,'#fff2c4')
  for(let j=0;j<26;j++){
   const x=(j*35-u*7%910+910)%910-80,h=j*41%54,y=130-h
   rect(x,y,39,h+34,'#6e6481');rect(x+3,y-7,11,9,'#6e6481')
   for(let v=0;v<3;v++)for(let w=0;w<3;w++)if((w+v+j)%3)rect(x+4+w*9,y+4+v*10,5,5,'#ffdf9f')
  }
  rect(0,135,600,29,'#5f7569')
  for(let j=0;j<6;j++){
   const x=(j*170-u*121%1020+1020)%1020-162
   rect(x,49,5,112,'#503a55');rect(x-11,58,28,4,'#503a55')
  }
  rect(0,56,600,2,'#423254')
  for(let j=0;j<3;j++){
   const x=23+j*212
   poly('#fff7dd44',x,44,x+49,44,x+10,153,x-39,153)
   rect(x-12,32,19,133,base);rect(x-9,36,12,124,'#bb8064');rect(x-9,36,3,124,'#ffcc8c')
   rect(x,123,180,57,base,14);rect(x+3,128,174,50,'#367373',12);rect(x+10,129,161,4,'#a2d0ac',2)
  }
 }
 function rinkSeats(){
  rect(0,0,600,185,'#383557')
  for(let j=0;j<4;j++){
   const y=9+19*j
   rect(0,y,600,17,j%2?'#86718a':'#6a5773')
   for(let a=0;a<22;a++)rect(a*29+j%2*14-6,y+2,23,12,'#49395f',4)
  }
  rect(0,80,600,89,grad(83,169,'#96cede','#d5f1eb','#eee1f1'))
  for(let i=0;i<62;i++)rect(i*127%600,98+i*43%67,15+i*11%29,2,'#ffffff63')
  rect(0,76,600,21,milk);rect(0,74,600,5,ruby);rect(0,94,600,4,sun)
  for(let i=0;i<=8;i++){rect(i*75,39,4,36,base);rect(i*75,78,2,15,'#c39180')}
  for(const x of [160,440]){
   line(x,97,(x-300)*1.54+300,170,'#598eb8',5)
   oval(x,131,34,12,'#90d3e1','#cb7184',3)
  }
  rect(298,98,4,73,'#c46672');oval(300,133,38,13,'#77a8c4');oval(300,133,34,10,'#bee2e7');dot(300,133,4,ruby)
  for(let j=0;j<=6;j++){const x=20+j*94;glow(x,31,25,'#ffce86');rect(x-14,29,28,5,milk)}
 }
 function table(t,happy=false,finish=false){
  if(yard)yard(c,t)
  else if(k.stage?.complete&&k.stage.naturalWidth)paintStage(k.stage,t)
  else if(details.train)passingWindow(t)
  else if(details.rink)rinkSeats()
  else {stage(k.g.id,t,k.i,0,k.p.illustration?.sky);k.g.worldInk?.(t)}
  if(animal)petCircuitArt(c).sleep(300,154,.89,instant?0:t,{animal,coat,landmark:chairPresent?'chair':'',landmarkColor:chair||'brown'})
  for(const d of [-1,1]){
   const x=300+d*168
   oval(x,188,48,11,'#4826314d')
   pilot(x,191,2.37,happy&&(!observed||d===(who?1:-1))?'cheer':'idle',-d,d===1)
   if(happy&&(equal||(d===1)===Boolean(who)))heart(x+56*d,83-(instant?0:3*sin(4*t)),5,'#ef5466')
  }
  rect(0,171,600,190,base);rect(0,175,600,185,'#be6643')
  for(let n=0;n<5;n++){
   const y=175+n*40
   rect(0,y,600,38,n%2?'#d68a50':'#e99e5e')
   rect(0,y,600,3,'#ffca82');rect(0,y+36,600,3,'#994c37')
   for(let j=0;j<14;j++)rect(((j*89+n*157)%655)-70,y+7+(j*37+n*31)%23,19+(j*29)%65,2,j%3?'#a94d3133':'#ffeaa04a')
  }
  for(const side of [-1,1]){
   const x=300+side*168
   rect(x-62,304,124,32,base,9);rect(x-59,307,118,26,side===(who?1:-1)&&!equal?'#fff0bb':'#fff7e4',7)
   fitInk(side<0?left:right,x,320,110,16,base)
  }
  if(finish)for(let j=0;j<4;j++)star(287+j*10,154+cos(j+t*2)*6,3+j%3,sun)
 }
 function glaze(){
  // Crisp skin with a caramelized joint and a tapered tip. The palette and
  // three grill marks stay recognizable on either side of the player's cut.
  const {path,pen,oval,box}=petCircuitArt(c)
  const edge='#441e2c'
  c.save();c.translate(-1,3)
  const meat=[-61,7,-59,-8,-51,-19,-35,-25,-22,-23,-12,-16,2,-14,12,-8,21,-9,36,-19,48,-34,57,-36,63,-28,59,-14,46,1,33,13,17,16,8,20,-4,30,-21,34,-38,31,-50,25]
  path(meat,'#743324',edge,4.2)
  path([-58,9,-54,-8,-49,-16,-35,-22,-22,-19,-15,-13,2,-11,12,-4,22,-5,37,-16,50,-31,57,-32,60,-26,55,-16,43,-3,28,8,11,10,4,17,-8,25,-24,27,-41,23,-50,17],'#cd5326',null)
  path([-55,2,-48,-13,-37,-18,-23,-16,-11,-7,1,-7,8,-2,3,11,-11,20,-25,22,-41,18,-50,12],'#f28b31',null)
  path([-50,-4,-40,-14,-29,-14,-22,-11,-30,-5,-37,-7,-46,1],'#ffd476',null)
  path([12,0,26,-4,37,-12,49,-26,55,-28,52,-20,37,-5,24,3,12,6],'#ffab3c',null)
  for(const [x,y,t] of [[-39,2,1],[-26,-4,1],[-12,-2,.8],[29,0,-.56],[40,-9,-.53]]){
   pen([x-3*t,y-4,x+2*t,y+4,x+6*t,y+8],'#9c3922',3.5)
   pen([x-3*t,y-5,x,y],'#692525',2.4)
  }
  for(const [x,y] of [[-36,-13],[-27,-11],[-49,5],[1,-4],[-14,10],[26,-1],[42,-15],[51,-26]]){
   oval(x,y,2.7,1.3,'#fff8b4');box(x-2,y+3,2,2,'#fb7332')
  }
  pen([-43,22,-32,26,-21,26],'#f08034',2.7)
  c.restore()
 }
 // The accepted cut separates two groups of whole quarters. The
 // original artwork stays on custom plates and in edited gifts.
 function pieces(x,y,z,which){
  const n=which?count(which):4,first=which>0?ratio.recipient:0
  c.save();c.translate(x,y);c.scale(z,z)
  const bar=k.item==='chocolate'&&k.p.color==='brown'&&!k.paintedMain
  if(bar){
   for(let j=0;j<n;j++){
    const u=(j-(n-1)/2)*30
    rect(u-15,-29,30,60,base,4);rect(u-13,-27,26,53,'#753324',3)
    for(const v of [-25,0]){
     rect(u-11,v,22,23,'#542526',2);rect(u-10,v,20,20,'#b45b34',2)
     rect(u-8,v+3,16,15,'#9a472c',2);rect(u-8,v+1,14,3,'#eb9c60',1)
     rect(u-9,v+3,3,11,'#c77340',1)
    }
   }
  }else{
   // Bring the center of this group, rather than the full object, to x.
   const cx=60-15*n-30*first
   c.save();c.beginPath();c.rect(-15*n,-82,30*n,164);c.clip()
   if(!k.servingArt?.(cx,0,120,120,false))k.prop(cx,0,120,k.item==='chocolate'?-Math.PI/2:0)
   c.restore()
   for(let j=1;j<n;j++){
    const seam=30*j-15*n
    line(seam,-29,seam,29,'#fff2dcad',1.5)
   }
  }
  c.restore()
  if(which){
   dot(x,plateY+39,15,base);dot(x,plateY+39,12,milk)
   fitInk(n,x,plateY+40,20,17,base)
  }
 }
 function raised(x,t){
  const f=cap((t-.28)/.86),u=f*f*(3-2*f)
  if(t<1.48)portion(x+(who?-1:1)*u*11,plateY-21-u*96,1-.7*u,0,0)
 }
 function portion(x,y,z,which,offset){
  if(quarters)return pieces(x,y,z,which)
  c.save();c.translate(x,y);c.scale(z,z)
  if(which){
   c.beginPath();c.rect(which<0?-128:offset,-128,which<0?128+offset:128-offset,256);c.clip()
  }
  if(wing){
   glaze()
  }else k.prop(0,0,118)
  c.restore()
 }
 function packet(x,y,z,back){
  if(!bag)return
  c.save();c.translate(x,y);c.scale(z,z)
  if(back){
   rect(-54,-71,108,86,base,3);rect(-51,-68,102,80,'#ad5a38',2)
   rect(-43,-58,86,54,'#6b3641',3)
  }else{
   poly(base,-62,-9,62,-9,53,33,-55,33);poly('#e8a65c',-58,-5,58,-5,50,30,-52,30)
   rect(-50,0,100,5,'#ffda91');rect(-46,22,93,3,'#b67141')
   rect(-14,-15,28,25,'#fff2ce',4);heart(0,-3,2,'#d35453')
  }
  c.restore()
 }
 function frame(t,done){
  table(t,done,done)
  if(!done){disk(300,plateY,1);portion(300,plateY-21,1,0,0);return}
  disk(toX,plateY,.95);packet(toX,plateY,1,true);if(observed)raised(toX,1.1);else portion(toX+(whole||quarters?0:who?-15:15),plateY-22,.98,whole?0:who?1:-1,splitX);packet(toX,plateY,1,false)
  if(!whole){disk(600-toX,plateY,.86);portion(600-toX+(quarters?0:who?21:-21),plateY-21,.98,who?-1:1,splitX)}
 }
 const tip=quarters?tr(intro+' Pick the group of three and slide it over.',intro+'选中三块的那一盘，滑给对方。'):tr(intro+(whole?' Slide the plate over.':equal?' Slide one half to each side.':' Choose the larger piece and slide it over.'),intro+(whole?' 把盘子滑过去。':equal?' 把两半分开。':' 把大块滑给'+receiver+'。'))
 return {id:'passing',ownSet:true,noBurst:true,noRush:true,waves:[32],goals:[100,158,194],names:[intro],tip,
  goal:tr((whole?'Tap the plate to pick it up.':'Swipe down the dotted line to split the food.')+' Drag the plate to the right person. Release it when the rings meet. Use the arrows, then Enter to cut, select, and serve.','沿虚线切开或按住餐盘。把盘子拖到对的人面前，等两个圆环重合时放开。方向键调整，回车确认。'),
  cameo(t,finish=false){frame(t,finish)},inspect(){frame(1.2,false)},
  make(s){
   let phase=whole?'pickup':'cut',knife=0,start=null,drag=null,cut=0,quality=1,elapsed=0,splitAt=0,side=0,hand=0
   const safe=()=>Math.min(1,.26+s.assist*.09)
   const rhythm=()=>instant?0:Math.sin((elapsed-splitAt)*2.2*s.speed)
   const error=v=>Math.abs(v-splitX)
   const tipNow=()=>{
    if(phase==='cut')return intro
    if(phase==='choose')return quarters?tr('Pick the three pieces for '+receiver,'选出给'+receiver+'的三块'):equal?tr('Pick either half','任选一半'):tr('Pick the bigger piece for '+receiver,'选出给'+receiver+'的大块')
    if(phase==='pickup')return tr('Pick up the plate for '+receiver,'把盘子拿给'+receiver)
    if(phase==='done')return quarters?left+' × '+ratio.recipient+'  ·  '+right+' × '+ratio.sender:equal?tr('One for each of us','我们一人一半'):tr('Just for '+receiver,'留给'+receiver)
    return equal?tr('Slide to the matching rings','滑向同侧的圆环'):tr('Slide to '+receiver+' when the rings meet','圆环重合时滑向'+receiver)
   }
   const selected=()=>equal?(side||1):(who?1:-1)
   function slice(a,b){
    const dy=b[1]-a[1]
    if(Math.abs(dy)<54||Math.min(a[1],b[1])>212||Math.max(a[1],b[1])<232||Math.abs(b[0]-a[0])>Math.abs(dy)*.8){s.slip(300,192,tr('Cut all the way through','从上往下切'));return}
    const v=a[0]+(b[0]-a[0])*(218-a[1])/dy-300,e=error(v)
    if(e>Math.min(15,10+s.assist*1.8)){s.slip(300,190,tr('Closer to the line','再靠近虚线一点'));return}
    quality=Math.max(.3,1-e/16);cut=quarters?splitX:v;phase='choose';splitAt=elapsed;hand=0
   }
   function choose(dir){
    if(!dir||(!equal&&dir!==selected())){
     s.slip(300,182,tr('Look for the bigger piece','找大一点的那块'));hand=0;return false
    }
    side=dir;phase='serve';splitAt=elapsed;return true
   }
   function deliver(dir){
    if(!dir||dir!==selected()){s.slip(300,188,equal?tr('Slide it toward its side','往同一侧滑'):tr('For '+receiver,'给'+receiver));return}
    const drift=Math.abs(rhythm())
    if(drift>safe()+.24){s.slip(300,188,tr('Watch the rings','看准圆环'));return}
    side=dir;phase='done'
    const pts=Math.max(102,Math.round(134+35*quality+39*(1-drift)-Math.min(50,s.misses*7)))
    s.add(pts,300,145,tr('Served','递到了'));s.left=0
   }
   return {
    get stepName(){return phase},get beneficiary(){return story.who},
    get portions(){return quarters?{sender:ratio.sender,recipient:ratio.recipient}:whole?{sender:who,recipient:1-who}:null},
    inspect(){
     table(1.9)
     if(whole){disk((toX+300)/2,plateY,1);portion((toX+300)/2,plateY-21,1,0,0)}
     else for(const d of [-1,1]){
      disk(300+d*93,plateY,.89)
      portion(quarters?300+d*93:300+d*67-splitX*.52,plateY-21,1,d,splitX)
     }
    },
    finale:2.3,
    tap(x,y){
     if(phase==='cut'){start=[x,y];drag=[x,y];return}
     if(phase==='choose'&&Math.abs(y-221)<80&&Math.abs(x-300)<167){
      if(Math.abs(x-300)>20&&choose(Math.sign(x-300))){start=[x,y];drag=[x,y]}
      return
     }
     if((phase==='pickup'||phase==='serve')&&Math.abs(x-300)<98&&Math.abs(y-225)<79){
      if(phase==='pickup'){phase='serve';splitAt=elapsed}
      start=[x,y];drag=[x,y]
     }
    },
    move(x,y){if(start)drag=[x,y]},
    up(x,y){
     if(!start)return
     const a=start,b=Number.isFinite(x)&&Number.isFinite(y)?[x,y]:drag
     start=drag=null
     if(phase==='cut')slice(a,b)
     else if(phase==='serve'&&Math.abs(b[0]-300)>119&&Math.abs(b[0]-a[0])>36&&Math.abs(b[1]-plateY)<75)deliver(Math.sign(b[0]-300))
    },
    cancel(){start=drag=null},
    key(q){
     if(q==='ArrowLeft'||q==='ArrowRight'){
      const dir=q==='ArrowLeft'?-1:1
      if(phase==='cut')knife=cap(knife+dir*(quarters?5:4),-60,60);else hand=dir
     }else if(q==='Enter'||q===' '){
      if(phase==='cut')slice([300+knife,154],[300+knife,284])
      else if(phase==='choose'&&hand){if(choose(hand))hand=0}
      else if(phase==='pickup'){phase='serve';splitAt=elapsed}
      else if(phase==='serve'&&hand)deliver(hand)
     }else return false
     return true
    },
    step(dt){elapsed+=dt},
    bot(){
     if(elapsed<2.8)return
     if(phase==='cut')slice([300+splitX,154],[300+splitX,284])
     if(phase==='choose'&&elapsed-splitAt>1.75)choose(selected())
     if(phase==='pickup'){phase='serve';splitAt=elapsed}
     if(phase==='serve'&&elapsed-splitAt>2.9){
      const u=Math.min(1,(elapsed-splitAt-2.9)/1.12)
      start=[300,plateY];drag=[300+u*selected()*167,plateY]
      if(u===1&&Math.abs(rhythm())<.14)deliver(selected())
     }
    },
    paint(t,dt,finish){
     const done=phase==='done'
     table(t,done,done)
     const dir=selected(),u=phase==='serve'||done?Math.min(1,(elapsed-splitAt+(finish||0))/.5):0
     if(phase==='choose'){
      const spread=instant?1:Math.min(1,(elapsed-splitAt)*3)
      for(const d of [-1,1]){
       const x=300+91*d*spread
       if(hand===d)oval(x,plateY+5,84,40,'#4aefc0')
       disk(x,plateY,.87);portion(quarters?x:x-spread*(d*26+cut*.5),plateY-21,.98,d,cut)
       if(hand===d||!hand){
        const y=158+(instant?0:3*Math.sin(t*6))
        poly(base,x-10,y-8,x+10,y-8,x,y+6)
        poly(sun,x-6,y-6,x+6,y-6,x,y+2)
       }
      }
     }
     if(phase==='serve'){
      for(const d of [dir]){
       const x=300+d*168,drift=Math.abs(rhythm())
       oval(x,plateY,77,32,'#4a233d46')
       for(const [r,col] of [[68,'#48223b'],[66,milk],[66+rhythm()*20,drift<safe()+.24?'#43ffd1':sun]]){
        c.beginPath();c.ellipse(x,plateY,r,r*.51,0,0,Math.PI*2);c.strokeStyle=col;c.lineWidth=4;c.stroke()
       }
      }
     }
     if(phase!=='choose'){
     if((u||phase==='serve')&&!whole){
      const x=300-dir*(91+77*u)
      disk(x,plateY,.92)
      portion(quarters?x:x+dir*26-cut*.5,plateY-21,.96,-dir,cut)
     }
     const offset=done?dir*168:phase==='serve'?drag?cap(drag[0]-300,-184,184):hand*128+(whole||hand?0:dir*91*(1-u)):0
     disk(300+offset,plateY,1)
     if(done)packet(300+offset,plateY,1,true)
     const split=!whole&&(phase==='serve'||done)
     if(observed&&done)raised(300+offset,instant?1.1:finish||0)
     else portion(300+offset-(split&&!quarters?dir*26+cut*.5:0),plateY-21,1,split?dir:0,cut)
     if(done)packet(300+offset,plateY,1,false)
     }
     if(phase==='cut'){
      const ga=300+splitX
      for(let j=0;j<9;j++){const y=157+14*j;line(ga,y,ga,y+7,base,5);line(ga,y,ga,y+7,milk,2.5)}
      const [a,b]=start?[start,drag]:[[300+knife,159],[300+knife,277]]
      if(start||knife){line(...a,...b,base,6);line(...a,...b,sun,3)}
      else{const at=instant?0:elapsed%1.7/1.7;dot(ga,157+116*at,7,base);dot(ga,157+116*at,5,sun)}
     }else if(phase==='serve'&&!drag){
      const x=300+dir*(103+(instant?0:5*Math.sin(t*5)))
      poly(base,x+dir*14,232,x-dir*7,216,x-dir*7,248);poly(sun,x+dir*10,232,x-dir*4,221,x-dir*4,243)
     }
     rect(99,6,402,36,base,10);rect(102,9,396,30,'#ffefcc',8)
     fitInk(tipNow(),300,25,378,17,base)
     if(!done){rect(210,341,180,7,base,4);rect(212,343,176*cap(s.left/32),3,s.left<6?ruby:pool,2)}
    }
   }
  }}
}
