// An untimed search, including the times the missing thing never came back.
// Only a remembered recovery puts the object in the world. The small picture
// beside the instruction is a reference, never something the player collects.
export function memorySearch(k){
 const p=k?.p
 if(p?.edition!==2||p.mode!=='find'||p.chosenPlay||typeof k.prop!=='function')return null
 const clean=v=>String(v||'').normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLowerCase()
 const body=clean(k.memory),item=p.item
 if(!body||!item||k.item&&k.item!==item||!p.name)return null
 // Keep catalog puzzles, expeditions and hide-and-seek under their original rules.
 if(/\b(?:scavenger hunt|treasure hunt|hidden objects?|hide.and.seek|puzzle|match the|find the differences?|game of|contest|race to)\b|寻宝游戏|寻物游戏|捉迷藏|找不同|闯关/.test(body))return null
 const names={
  ring:/\b(?:rings?|wedding bands?)\b|戒指|指环|指環|\b(?:bague|anillo)\b/,
  glasses:/\b(?:eye|sun)?glasses\b|\bspecs\b|眼镜|眼鏡|\b(?:lunettes|gafas)\b/,
  key:/\bkeys?\b|钥匙|鑰匙|\b(?:clés?|llaves?)\b/,
  camera:/\bcameras?\b|相机|相機|\b(?:appareil photo|cámara)\b/,
  scarf:/\b(?:scarf|scarves)\b|围巾|圍巾|écharpe|\bbufanda\b/,
  ticket:/\b(?:tickets?|passes)\b|车票|票根|門票|门票|\b(?:billet|boleto)\b/,
  phone:/\b(?:phones?|cellphones?|mobiles?)\b|手机|手機|téléphone|teléfono/,
  mitten:/\b(?:gloves?|mittens?)\b|手套/,headphones:/\b(?:earbuds|headphones)\b|耳机|耳機/,
  umbrella:/\bumbrellas?\b|雨伞|雨傘/,hat:/\b(?:hats?|caps?|beanie)\b|帽子/,
  watch:/\b(?:watch|watches|wristwatch)\b|手表|手錶/,
  wallet:/\bwallets?\b|钱包|錢包/,book:/\bbooks?\b|书|書/,backpack:/\bbackpacks?\b|背包|书包|書包/
 }
 const literal=clean(p.illustration?.icon?.source||p.name)
 if(!names[item]&&(item!=='memento'||!literal||literal.length>30||!body.includes(literal)))return null
 const named=s=>names[item]?names[item].test(s):s.includes(literal)
 if(!named(body))return null
 const mentionsAnother=s=>Object.entries(names).some(([name,rx])=>name!==item&&rx.test(s))
 const start=/\b(?:lost|misplaced|search(?:ed|ing)? for|look(?:ed|ing)? for|hunt(?:ed|ing)? for|tried to find|trying to find|couldn't find|could not find|never found|was never found|were never found|went missing|had gone missing|was missing|were missing|was lost|were lost|perdí|perdiste|perdimos|buscamos|perdu|perdue|cherché|cherchait)(?=$|\s)|找过|找了|寻找|尋找|找不到|在找|去找|丢了|弄丢|掉了|不见了|不見了|遺失|找遍|一起找|丟了|翻找|没找到/
 const neg=/\b(?:never|didn't|did not|hadn't|almost|nearly|planned to|wanted to|going to|pretended|imagine|imagined|forgot to|dreamt|if|supposed to|without|nunca|jamais|non|presque|casi)\b|差点|差點|没有|沒有|忘了|并没|假装|如果|没去|没在/
 const parts=body.split(/[.,!?;。！？；，]|\b(?:but|then|until|finally|and (?:she|he|they|you|we|i))\b|后来|后来才|但是|可是|终于|終於|最后|最後/u)
 let line=-1
 for(let j=0;j<parts.length;j++){
  const q=parts[j],m=q.match(start)
  if(!m||neg.test(q.slice(0,m.index)))continue
  const rest=q.slice(m.index+m[0].length),before=q.slice(0,m.index)
  const object=rest.split(/\b(?:at|in|on|while|by|after|around|to|and|with|for|before|wearing|from|near|when|next|through|during|beneath|behind|under)\b|之后|后来|的时候|时/)[0]
  if(named(object)&&!mentionsAnother(object)&&!/\b(?:match|game|bet|time|chance|round|case|box|picture|photo|pair of shoes|court|race)\b/.test(object)||
    named(before)&&!mentionsAnother(before)&&/missing|was lost|were lost|never found|丢|丟|掉了|不见|不見|遺失|找不到/.test(m[0])){
   line=j;break
  }
 }
 if(line<0)return null
 // Attribute a result to this item only. An ambiguous success is left open.
 // Pronouns after a second possession are especially unsafe to resolve.
 let outcome='unsaid',ambiguous=false
 const noFind=/\b(?:never|no one|nobody|couldn't|could not|didn't|did not|haven't|still haven't|wasn't|weren't|not|without)\b.{0,32}\b(?:find|found|finding|recover|recovered|locate|located|turned up|got .{0,12}back)\b|\b(?:still missing|lost for good|gone for good|no luck|sin suerte|(?:no|nunca) (?:lo |la |las |los )?encontramos)\b|jamais retrouv|(?:没|没能|没有|沒|沒有|未|未能|没再|沒有再|找不)(?:找回|找到|找着|到|寻回)|找不到/
 const yesFind=/\b(?:found|recovered|located|turned up|retrieved|encontramos|retrouvé|retrouvée|retrouvées)(?=$|\s)|找(?:回|到)(?:了|啦)?|寻回|尋回/
 const pronoun=/\b(?:it|them|lo|la|las|los|les)\b|\bl'|它|那副|那枚/
 for(let j=line;j<parts.length;j++){
  const q=parts[j],lost=noFind.test(q),m=q.match(yesFind)
  if(mentionsAnother(q))ambiguous=true
  if(!lost&&!m)continue
  const direct=named(q)&&!mentionsAnother(q)
  const implied=!ambiguous&&(pronoun.test(q)||/找|寻|尋|no luck|sin suerte|still missing/.test(q))
  if(!direct&&!implied)continue
  if(lost){outcome='missing';continue}
  const tail=q.slice(m.index+m[0].length)
  if(neg.test(q.slice(0,m.index))||/\b(?:dreamed|wished|thought|hoped|maybe|as if|might|would have|could have|we'd|someone else's|said|heard|claimed|rumored|rumoured|believed)\b|以为|以為|好像|可能|想象/.test(q))continue
  const refers=named(tail.split(/\b(?:near|over|beside|under|behind|instead of|next to|while)\b/)[0])||
   !ambiguous&&/^\s*(?:it|them)\b/.test(tail)||/was found|were found|turned up|找(?:回|到)了|寻回|尋回|encontramos|retrouv/.test(q)
  if(refers&&!/\b(?:only|someone else's|a different|another|an identical|a similar|case|box|a piece of|a picture|a photo|a photograph|difficult|impossible|hard|funny|strange|too late|was not|wasn't|was just|was just a|a replacement)\b|别的|另一/.test(tail))outcome='found'
 }
 const shore=/\b(?:tide ?line|shore|shoreline|seaside|beach|sand|playa|plage|seashells?)\b|海滩|海边|沙滩|潮线|海濱/.test(body)||p.scene==='beach'
 const court=/\b(?:squash|sports?|tennis|basketball|volleyball) court\b|球场|球場|球馆|球館/.test(body)||p.scene==='court'
 const shells=shore&&/\b(?:sea)?shells?\b|贝壳|貝殼|coquillages?|conchas?/.test(body)&&
  !/\b(?:no|without|never|didn't)\b[^.!?,]{0,28}\b(?:sea)?shells?\b|没有贝壳|沒貝殼/.test(body)
 const garden=!shore&&!court&&['park','garden','forest'].includes(p.scene)
 const setting=shore?'beach':court?'court':garden?'garden':'floor'
 const action=shells?'lift':'scan'
 const numerals=['','one','two','three','four','five','six','seven','eight','nine']
 const numeral=body.match(/\bcourt\s*(?:number |no\.? |#)?(\d{1,2}|one|two|three|four|five|six|seven|eight|nine)\b/)?.[1]
 const courtNo=court&&(numeral?Math.max(Number(numeral)||0,numerals.indexOf(numeral)):Number(body.match(/(\d{1,2})号(?:壁球场|场|球场)/)?.[1]))||0
 const still=!!(k.reducedMotion??k.still??(typeof instant!=='undefined'&&instant)),zh=k.zh??/[\u3400-\u9fff]/.test(body)
 const fr=/\b(?:cherché|cherchait|perdue?|retrouvé|retrouvée)(?=$|[ .,!?])/.test(body)
 const es=/\b(?:perdí|perdiste|perdimos|buscamos|encontramos)(?=$|[ .,!?])/.test(body)
 const tr=(a,b,f=a,e=a)=>zh?b:fr?f:es?e:a
 const label=String(k.name||p.name),noun=/^(?:the|my|your|our|a|an|his|her)\b/i.test(label)?label:'the '+label
 const objective=tr('Look for '+noun,'寻找'+label,'À retrouver · '+label,'En busca de · '+label)
 const prompt=shells?tr('Tap or lift each shell','点击或向上滑动贝壳','Touche chaque coquillage','Toca cada concha'):tr('Tap each glint or drag the lens','点击每处微光，或拖动放大镜','Touche les reflets ou déplace la loupe','Toca los destellos o mueve la lupa')
 const tip=objective+tr('. ','。')+prompt+tr('.','。')
 const goal=tr(tip+' Use arrows to choose a spot and Enter to check it. Take your time.',
  objective+'。'+prompt+'。方向键选择位置，回车查看。不用着急。',tip+' Utilise les flèches, puis Entrée pour vérifier.',tip+' Usa las flechas y pulsa Intro para mirar.')
 const quote=clean(p.ending).replace(/[。.!]+$/,'')
 const ending=quote.length<=29&&quote&&body.includes(quote)&&noFind.test(quote)&&!mentionsAnother(quote)
 const endLine=outcome==='missing'?(ending?p.ending:tr('Never found','一直没找到','Sans succès','Sin suerte')):outcome==='found'?tr('There it is!','找到了！','Trouvé !','¡Aquí está!'):tr('Still looking','还在寻找','On cherche encore','Seguimos buscando')
 const personal=/\b(?:i|you) (?:remember (?:is )?|was |were |kept )?(?:look|search|tried|hunt)|[我你](?:在|又|一直)?找/.exec(body)
 const together=/\b(?:we|both|together)\b|我们|我們|一起/.test(body)
 const searcher=together||!personal?'together':/^(?:i |我)/.test(personal[0])?'sender':'recipient'
 const spots=shells?[[138,173],[291,166],[451,176],[95,265],[253,262],[410,271]]:
   [[134,167],[286,158],[447,168],[189,262],[339,260],[493,265]]
 const count=spots.length
 const facts=Object.freeze({item,setting,courtNo,action,searcher,outcome,spots:count})
 const {abs,cos,sin,min,max,PI,round,floor,hypot}=Math
 const clamp=(v,a=0,b=1)=>max(a,min(v,b)),lerp=(a,b,t)=>a+(b-a)*t
 const smooth=n=>{const t=clamp(n);return t*t*(3-2*t)}
 const xy=j=>({x:spots[j][0],y:spots[j][1]})
 // A spot is only marked after the player has actually checked it. The
 // general arcade host counts down even for quiet games, so keep the single
 // wave open until the last check or a confirmed discovery.
 function make(s){
  let clock,index,checks,wait,phase,press,age,lens,aim,origin,moving,tilt,botDelay,path
  const hidden=outcome==='found'?2+(Array.from(body).reduce((n,v)=>n+v.codePointAt(0),0)%4):-1
  function wave(){
   clock=0;age=0;index=0;checks=[];phase='search';press=null;wait=0;path=[]
   lens={x:243,y:195};origin=lens;aim=lens;moving=0;tilt=0;botDelay=.37
  }
  const ready=()=>phase==='search'&&wait<=0&&s.live!==false
  const done=()=>phase==='done'
  const open=j=>j>=0&&j<count&&!checks.includes(j)
  function nearest(x,y){
   let best=-1,d=54
   spots.forEach(([a,b],j)=>{const r=hypot(a-x,b-y);if(open(j)&&r<d){best=j;d=r}})
   return best
  }
  function next(j,shift=1){
   for(let n=1;n<=count;n++){
    const q=(j+shift*n+count*4)%count
    if(open(q))return q
   }
   return j
  }
  function check(j){
   if(!ready()||!open(j))return
   index=j;origin=lens;aim=xy(index);age=0;moving=0;tilt=0
   phase=shells?'lift':'scan'
   if(still)lens=aim
  }
  function tap(x,y){
   if(!ready()||!Number.isFinite(x)||!Number.isFinite(y))return
   const j=nearest(x,y)
   if(shells&&j===-1)return
   press={x,y}
   if(j>=0)check(j)
   else if(!shells)move(x,y)
  }
  function move(x,y){
   if(!press||done()||!Number.isFinite(x)||!Number.isFinite(y))return
   if(shells){
    if(phase==='lift')tilt=clamp((press.y-y)/64)
   }else{
    // Keep every glint crossed by a quick finger sweep, even when the
    // lens has not caught up or pointer events arrive a few frames apart.
    const dx=x-press.x,dy=y-press.y,n=max(1,min(34,Math.ceil(hypot(dx,dy)/23)))
    for(let i=1;i<=n;i++){
     const j=nearest(press.x+dx*i/n,press.y+dy*i/n)
     if(j>=0&&!(phase==='scan'&&j===index)&&!path.includes(j))path.push(j)
    }
    press={x,y}
    if(ready()&&path.length)check(path.shift())
    else if(ready())lens={x:clamp(x,46,554),y:clamp(y,122,272)}
   }
  }
  function up(x,y){if(!shells)move(x,y);press=null}
  function cancel(){press=null;path=[]}
  function key(q){
   const arrow=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(q),enter=q==='Enter'||q===' ',direct=/^[1-6]$/.test(q)
   if(!enter&&!direct&&arrow<0)return false
   if(!ready())return true
   press=null
   if(enter||direct)check(direct?Number(q)-1:index)
   else if(arrow<2)index=next(index,arrow?1:-1)
   else{
    const j=(index+3)%count
    index=open(j)?j:next(j,arrow===2?-1:1)
   }
   return true
  }
  function step(dt){
   if(!(dt>0)||done())return
   s.left=max(2,s.left||0)
   clock+=dt;age+=dt;botDelay-=dt;wait=max(0,wait-dt)
   if(phase==='search'){
    if(ready()&&path.length)check(path.shift())
    return
   }
   const duration=still?.09:shells?.52:.42
   moving=still?1:max(tilt,smooth(age/duration))
   lens={x:lerp(origin.x,aim.x,moving),y:lerp(origin.y,aim.y,moving)}
   if(age<duration&&moving<1)return
   checks.push(index);age=0
   if(index===hidden||checks.length===count){
    phase='done';press=null;s.finishWave();return
   }
   phase='search';wait=still?.05:.12;index=next(index);botDelay=still?.26:.49
  }
  function bot(){
   if(!ready()||press||botDelay>0)return
   const {x,y}=xy(index)
   tap(x,y);up(x,y)
  }
  function status(){
   return {...facts,phase,ready:ready(),done:done(),checked:checks.length,selected:index,order:checks.slice(),
    from:xy(index),to:{x:xy(index).x,y:xy(index).y-(shells?53:0)},end:done()?outcome:'',discovered:done()&&index===hidden}
  }
  wave()
  return {wave,tap,move,up,cancel,key,step,bot,status,inspect,finale:still?.68:1.76,
   paint(t,dt,end=0){
    render({clock:still?0:clock,index,phase,age,checks,lens,moving},end,s.live!==false||done())
   }}
 }
 function inspect(){
  render({clock:1.4,index:1,phase:action,age:.4,checks:[0],lens:xy(1),moving:.8},0,false)
 }
 function cameo(t,end=false){
  const v=still?0:t
  render({clock:v,index:end?5:0,phase:end?'done':'search',age:1,checks:end?[0,1,2,3,4,5]:[],lens:xy(0),moving:0},end?2:0,false)
 }
 // Hand-drawn in logical coordinates shared by the card and the game.
 const sky=p.illustration?.sky,light=p.illustration?.light
 const night=light==='night'||sky==='stars'
 const dark='#33233e',cream='#fff4d3',gold='#ffcf68',mint='#82dac7',wine='#663458'
 let g,back,painted=false
 const box=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(round(x),round(y),round(w),round(h))}
 function gradient(y,stops){
  const fill=g.createLinearGradient(0,y,0,y+stops[0])
  for(let j=1;j<stops.length;j++)fill.addColorStop((j-1)/(stops.length-2),stops[j])
  box(0,y,600,stops[0],fill)
 }
 function stroke(q,col,width=2){
  g.beginPath();g.moveTo(q[0],q[1])
  for(let j=2;j<q.length;j+=2)g.lineTo(q[j],q[j+1])
  g.strokeStyle=col;g.lineWidth=width;g.stroke()
 }
 function poly(q,col){
  g.beginPath();g.moveTo(q[0],q[1])
  for(let j=2;j<q.length;j+=2)g.lineTo(q[j],q[j+1])
  g.closePath();g.fillStyle=col;g.fill()
 }
 function oval(x,y,w,h,col){
  g.beginPath();g.ellipse(x,y,w,h,0,0,PI*2);g.fillStyle=col;g.fill()
 }
 const dot=(x,y,r,col)=>oval(x,y,r,r,col)
 function sparkle(x,y,u,col){
  const r=round(2*u)
  box(x-r,y-4*r,r*2,8*r,col);box(x-4*r,y-r,r*8,2*r,col)
  box(x-r*2,y-r*2,r*4,4*r,col)
 }
 function plaque(x,y,w,h,col,border){
  const step=(x,y,w,h,col)=>{box(x+7,y,w-14,h,col);box(x+3,y+3,w-6,h-6,col);box(x,y+7,w,h-14,col)}
  step(x,y+3,w,h,'#381a3459');step(x,y,w,h,border);step(x+3,y+3,w-6,h-6,col)
 }
 function words(text,x,y,w,h,color){
  if(typeof fitInk==='function'&&!k.searchCtx&&typeof c!=='undefined'&&g===c&&!/[\u3400-\u9fff]/.test(text)){fitInk(text,x,y,w,h,color);return}
  g.save();g.fillStyle=color;g.font='bold '+h+'px "Noto Sans CJK SC","PingFang SC","Noto Sans CJK JP",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,x,y,w);g.restore()
 }
 function coast(){
  gradient(0,night?[105,'#28244e','#67558a','#cf8797']:[105,'#985a88','#f5a284','#ffe5a5'])
  if(night)for(let j=1;j<=33;j++)box((j*73)%600,j*131%80,2,2,cream)
  else for(const [x,y,w] of [[-10,43,119],[136,30,92],[467,49,96],[542,22,84]]){
   box(x,y,w,5,'#ffe4b3bb');box(x+16,y-6,w*.58,6,'#ffd6ad');box(x+31,y-10,w*.28,6,'#ffdbb0')
  }
  const white=night?'#e4e3fb':'#fff5bb'
  dot(444,74,39,white+'3b');dot(444,74,31,white+'4b');dot(444,74,24,white)
  for(const [x,y,w] of [[413,68,25],[448,77,52],[405,84,38]])box(x,y,w,3,night?'#ac8bbd':'#ffbb89')
  poly([0,64,56,64,82,79,127,79,148,91,199,96,0,97],night?'#534e77':'#bb7180')
  poly([600,80,555,82,535,87,507,87,495,97,600,99],night?'#575277':'#cd8584')
  gradient(94,[78,night?'#706392':'#9382a4',night?'#305c80':'#54a3b3',night?'#408698':'#99e0d3'])
  box(0,94,600,3,'#ffe3bc88')
  for(let n=0;n<47;n++){
   const x=444+sin(n*23)*(12+n*1.19)-7-n%4*3,y=97+n*1.04
   box(x,y,8+cos(n*9)*7,2,white+(n%3?'88':'ba'))
  }
  for(let i=0;i<132;i++)box((i*101+sin(i*4)*19)%600,97+i*21%49,4+i%7*3,2,i%4?'#fff2db50':'#37548140')
  gradient(142,night?[218,'#b18988','#987279','#745378']:[218,'#e99671','#f9c68b','#ffd99b','#ec9466'])
  for(let i=0;i<600;i+=4){
   const y=round(141+7*sin(i*.014+1)+6*cos(i*.031))
   box(i,y-12,4,24,'#df9367');box(i,y-12,4,17,'#9bcfbe');box(i,y-12,4,8,'#86c5bd')
   box(i,y+2,4,5,'#ffe7b6')
  }
  for(let j=0;j<375;j++){
   const x=(j*79+sin(j*2)*33+160)%600,y=158+(j*97%199)
   box(x,y,1+j%3*2,2,j%3?'#b65e4436':'#fff4cda8')
   if(j%9===0)box(x+6,y-3,3,2,'#fff2ce')
  }
 }
 function lawn(){
  gradient(0,[151,night?'#312c61':'#71bbb6',night?'#694c71':'#f7db8e'])
  for(let i=0;i<10;i++){
   const x=i*74-15
   box(x,0,18,151,'#724555')
   box(x+3,0,7,142,'#b97357')
   for(let j=0;j<8;j++){
    const y=12+(i*17+j*9)%76,w=11+j*4
    box(x+sin(j*8)*18-10,y,w+10,26,['#213f51','#2f665f','#50865e','#91b967'][(j+i)%4])
   }
  }
  gradient(126,[234,'#91b663','#b8cf71','#6da45b','#497f56'])
  for(let j=0;j<165;j++){
   const x=(j*73)%601,y=129+(j*71)%226
   box(x,y,3,5,j%2?'#426e5263':'#fbee9290');box(x+4,y-3,3,8,j%2?'#426e5263':'#fbee9290')
  }
 }
 function hall(){
  gradient(0,[155,court?'#293253':'#533e5c',court?'#4a7393':'#906577',court?'#a7d9cd':'#ecb18c'])
  if(court){
   for(let x=0;x<=600;x+=75){box(x,0,3,125,'#21375d6f');box(x+3,0,2,119,'#a0dbd533')}
   for(let x=0;x<600;x+=150){
    poly([x+44,20,x+100,20,x+163,122,x-18,122],'#e0feff14')
    box(x+39,12,64,12,'#243351');box(x+43,14,56,7,'#d8feee');box(x+39,20,64,4,'#82dee694')
   }
   box(0,63,600,5,'#df4a48');box(0,68,600,2,'#7a3f56')
   if(courtNo){
    plaque(275,68,50,43,'#fff1c1','#29304e')
    words(String(courtNo),300,90,38,28,'#28425b')
   }
   box(0,110,600,6,'#ce5355');box(0,116,600,8,'#34617a')
  }else{
   for(let i=0;i<13;i++){box(i*50,0,2,120,'#67365759');box(i*50+2,0,2,120,'#fff0c929')}
   for(let j=0;j<4;j++){
    const x=15+j*155
    box(x,5,105,93,'#473651');box(x+4,8,97,79,night?'#7f78a5':'#f1c390')
    box(x+9,17,87,64,night?'#3e5680':'#fee4b5')
    box(x+48,13,7,72,'#845777');box(x+6,51,92,6,'#845777')
    box(x-3,89,111,6,'#e09b75')
   }
   box(0,112,600,12,'#483246')
  }
  gradient(124,[236,court?'#cc835e':'#ab615e','#edac70','#e2985d','#a45548'])
  for(let row=0;row<9;row++){
   const y=124+13*row+row*row*1.8
   box(0,y,600,2,'#602b4941');box(0,y+2,600,1,'#ffd49697')
   for(let x=-61;x<730;x+=115)box(x+(row%2)*52,y,2,12+row*3.7,'#67233a36')
  }
  for(let j=0;j<148;j++)box(j*73%600,130+j*83%227,4+j%9*3,2,j%3?'#ffa86e6b':'#a83b2e33')
  for(let j=0;j<4;j++){
   const x=23+j*156
   poly([x+23,125,x+58,125,x+107,350,x-28,350],'#ffeab426')
  }
  if(court){
   poly([90,124,96,124,-8,219,-8,209],'#f9f0d8')
   poly([510,124,504,124,608,219,608,209],'#f9f0d8')
   box(0,213,600,6,'#f9edd4')
   poly([296,219,303,219,306,360,293,360],'#f9edd4')
   for(const x of [26,466]){box(x,219,108,4,'#dc544d');box(x+106,219,5,55,'#dc544d');box(x,271,111,4,'#dc544d')}
  }
 }
 function base(){
  if(painted){g.drawImage(k.stage,0,0,600,360);box(0,125,600,235,'#3f1d3615')}
  else if(shore)coast()
  else if(garden)lawn()
  else hall()
  if(night&&!painted)box(0,0,600,360,'#2c214540')
 }
 function background(t){
  const enabled=!!(k.stage?.complete&&k.stage.naturalWidth)
  if(enabled!==painted){painted=enabled;back=null}
  if(back===undefined||back===null){
   const canvas=typeof document!=='undefined'&&document.createElement?.('canvas')
   if(canvas&&canvas!==g.canvas&&canvas.getContext){
    canvas.width=600;canvas.height=360
    const tmp=g;g=canvas.getContext('2d')
    if(g){base();back=canvas}
    g=tmp
   }
   if(!back)back=false
  }
  if(back){g.imageSmoothingEnabled=false;g.drawImage(back,0,0,600,360)}
  else base()
  if(shore&&!painted){
   for(let i=0;i<600;i+=6){
    const y=round(136+7*sin(i*.014+1)+6*cos(i*.031)+4*sin(t*.9+i*.017))
    box(i,y,6,3,'#fff2da');if(i%42<18)box(i,y-5,6,2,'#fffbdeaf')
   }
   for(let i=0;i<27;i++)box((i*147+9*sin(t+i))%600,105+i%20,8+6*cos(i+t),2,'#d8f7ed9a')
  }
 }
 const shellArt=shells?k.cast?.props?.find(x=>/\b(?:sea)?shells?\b|贝壳|貝殼/.test(clean(x.name)))?.draw:null
 const palettes=[
  ['#804449','#bd5551','#f48a62','#ffc37e','#fff3c6'],
  ['#753f54','#b05373','#ec7d8b','#ffabb0','#ffe7d5'],
  ['#69425e','#955d82','#ce91ae','#efb6be','#fff1dc']
 ]
 // A scallop fans from the hinge. Once turned it slides beside the faint
 // impression left in wet sand, so visited places are easy to distinguish.
 function scallop(x,y,j,turned,t){
  const tilt=turned?1:0,size=turned?.65:1
  const [rim,deep,pink,soft,pale]=palettes[(j+(j>=3?1:0))%3]
  g.save();g.translate(x,y);g.rotate([-.16,.22,-.14,.23,-.13,.18][j]+tilt*.86)
  g.scale(size,size)
  if(shellArt&&j===0){shellArt(0,0,79,0,t);g.restore();return}
  const edge=[-37,-7,-37,-15,-33,-15,-33,-20,-26,-20,-26,-26,-20,-26,-20,-31,-10,-31,-10,-34,0,-34]
  const other=[]
  for(let i=edge.length-4;i>=0;i-=2)other.push(-edge[i],edge[i+1])
  for(const [offset,scale,color] of [[2,1.13,dark],[1,1.05,rim],[0,1,deep],[-2,.98,pink]]){
   g.save();g.translate(0,offset);g.scale(scale,scale)
   poly([...edge,...other,35,0,29,6,23,14,13,22,13,27,-13,27,-13,22,-23,14,-29,6,-35,0],color)
   g.restore()
  }
  for(let i=-3;i<=3;i++){
   const a=i*.23,x2=sin(a)*51,y2=17-cos(a)*49+(abs(i)===3?3:0)
   stroke([i*2.5,19,x2,y2],deep,8);stroke([i*2.5-1,15,x2-1,y2-1],soft,6)
   stroke([x2*.67-1,12+(y2-13)*.67,x2-1,y2-1],pale,4)
   box(x2-5,y2,7,4,pale)
  }
  box(-13,19,26,6,rim);box(-9,19,18,4,soft);box(-5,23,10,2,pale)
  g.restore()
 }
 function sand(q,j,focused){
  const [x,y]=spots[j],checked=q.checks.includes(j),current=q.index===j&&q.phase==='lift'
  const amount=checked?1:current?q.moving:0
  const jump=still?0:sin(PI*amount)
  const hx=x+amount*43,hy=y-12*amount-44*jump
  oval(x,y+12,40,16,'#a7534544')
  if(amount>.17){
   oval(x,y+8,33,18,'#fce2a0');oval(x,y+5,33,18,'#a8504d')
   oval(x,y+10,29,13,'#c87858')
   for(let i=0;i<8;i++)box(x+sin(i*4)*19,y+6+cos(i*17)*6,4,3,'#984f3f66')
   for(let d=0;d<8;d++){
    const r=(d%2?1:-1)*(24+8*sin(d*90)+jump*15)
    box(x+r,y+9-28*jump+d%3*6,3,3,'#ffebbd')
   }
  }
  if(focused)ring(x,y-1,47,q.clock,shells)
  oval(hx,hy+27+13*jump,clamp(38-22*amount,14,37),9,'#712a444d')
  scallop(hx,hy,j,checked,q.clock)
  if(!checked&&!current&&focused)caret(x,y-48,q.clock)
 }
 function ring(x,y,r,t,shell){
  const m=still?r:r+sin(t*4)*2
  for(let i=0;i<4;i++){
   const a=.3+PI*.5*i
   for(const [col,w] of [[dark,6],[shell?gold:cream,3]]){
    g.beginPath();g.arc(x,y,m,a,a+.97);g.strokeStyle=col;g.lineWidth=w;g.stroke()
   }
  }
 }
 function caret(x,y,t){
  if(!still)y+=sin(t*4)*3
  stroke([x-8,y,x,y+7,x+8,y],dark,8);stroke([x-8,y,x,y+7,x+8,y],gold,4)
 }
 function gleam(x,y,t,j,focused){
  const turn=still?1:1+.12*sin(t*3+j)
  if(focused)ring(x,y,27,t,false)
  dot(x,y,21*turn,'#fff4b744');dot(x,y,15*turn,'#fff9d573')
  sparkle(x,y,1.45*turn,'#b36933');sparkle(x,y-2,1.1*turn,'#fffdd1')
  sparkle(x+13,y-11,.5,cream)
  if(focused)caret(x,y-38,t)
 }
 function glass(q){
  const {x,y}=q.lens
  const dir=x>415?-1:1
  const metal='#29506c'
  oval(x+4,y+15,47,41,'#61364f45')
  for(const [col,w] of [[dark,19],['#c17659',13],['#f0af62',7]])stroke([x+dir*28,y+28,x+dir*55,y+50],col,w)
  dot(x,y,46,dark);dot(x,y,42,'#f5b556');dot(x,y-2,39,metal)
  g.save();g.beginPath();g.arc(x,y-2,35,0,2*PI);g.clip()
  if(back)g.drawImage(back,x-21,y-21,42,42,x-36,y-38,72,72)
  else dot(x,y,37,'#8ac7bd')
  box(x-37,y-38,74,74,'#dafff34d')
  for(let j=0;j<count;j++){
   if(q.checks.includes(j))continue
   const [a,b]=spots[j]
   if(hypot(a-x,b-y)<28)gleam(x+(a-x)*1.65,y+(b-y)*1.65,q.clock,j,false)
  }
  stroke([x-27,y-8,x-22,y-18,x-13,y-26,x-5,y-28],'#fff9dd',5)
  box(x+9,y-31,5,5,cream);g.restore()
 }
 function players(q,u){
  const draw=k.drawPilot||(typeof pilot!=='undefined'?pilot:null)
  if(!draw)return
  for(let j=0;j<2;j++){
   const facing=j?1:-1
   const active=searcher==='together'||searcher===(j?'sender':'recipient')
   const lift=!still&&q.phase==='lift'&&active?sin(q.moving*PI):0
   const x=300-facing*(246-172*u)+facing*lift*3,y=(shore?150:145)-lift*3
   oval(x,y,32,7,'#2e183e52')
   if(active&&!u&&q.phase!=='done')oval(x,y,21,4,'#ffdd8266')
   draw(x,y,1.41,u>0&&u<1&&!still?'run':lift>.2?'grip':'idle',facing,j===1)
  }
 }
 function reveal(x,y,t){
  oval(x,y+22,35,8,'#4026386d');dot(x,y,40,'#ffefaa78')
  k.prop(x,y,68,0,t)
  for(const v of [-1,1])sparkle(x+v*33,y-14+v*6,.77,cream)
 }
 function banner(q,complete){
  const text=complete?endLine:objective
  if(complete){
   plaque(168,15,264,46,cream,dark)
   words(text,300,39,240,22,dark)
  }else{
   plaque(137,8,326,53,dark,'#211a33')
   plaque(144,13,47,42,cream,'#edaf65');k.prop(167,34,36,0,0)
   words(text,321,35,248,20,cream)
  }
 }
 function instructions(q){
  plaque(67,311,466,39,dark,'#291a35')
  words(prompt,251,331,342,17,cream)
  for(let j=0;j<count;j++){
   const on=q.checks.includes(j)
   box(430+j*15,326,10,10,on?mint:'#785e77')
   if(on)box(432+j*15,326,6,3,'#caffed')
  }
 }
 function render(q,end,ui){
  g=k.searchCtx||(typeof c!=='undefined'?c:null)
  if(!g)return
  const complete=q.phase==='done',u=complete?(still?1:smooth(end/1.28)):0
  g.save();g.lineCap='round';g.lineJoin='round'
  background(q.clock);players(q,u)
  for(let j=0;j<count;j++){
   const focus=ui&&!complete&&q.index===j,[x,y]=spots[j]
   if(shells)sand(q,j,focus)
   else if(!q.checks.includes(j)&&!complete)gleam(x,y,q.clock,j,focus)
  }
  if(complete&&outcome==='found'){
   const [x,y]=spots[q.index]
   reveal(x,y,q.clock)
  }else if(!shells&&!complete)glass(q)
  if(ui||complete)banner(q,complete)
  if(ui&&!complete)instructions(q)
  g.restore()
 }
 return {id:'memorySearch',ownSet:true,noBurst:true,noRush:true,quiet:true,waves:[18],goals:[1,2,3],names:[''],facts,tip,goal,make,inspect,cameo}
}
