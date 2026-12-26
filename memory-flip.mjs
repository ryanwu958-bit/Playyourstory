// A toss is a different action from mixing batter, decorating or stacking.
export function pancakeFlipFacts(memory){
 const text=String(memory||'').normalize('NFKC').toLowerCase().replace(/[’‘]/gu,"'").replace(/\s+/gu,' ').trim()
 const cake='(?:pancakes?|flapjacks?)'
 const toss='(?:flip(?:s|ped|ping)?|toss(?:es|ed|ing)?)'
 const en=new RegExp('\\b'+toss+' (?:up |over )?(?:(?:a|an|one|the|our|your|my|that|this|big|little|tiny|huge|single|first|last|fluffy|golden|giant|very|own) ){0,4}'+cake+'\\b|\\b'+cake+'[ -](?:flip(?:ping)?|toss(?:ing)?)\\b','u')
 const zh=/(?:颠|顛|翻|抛|拋|甩|扔)(?:起|着|著|了|飞|飛|动|動|高|空|一张|一張|一块|一塊|个|那|这|這|的|松软|鬆軟){0,5}(?:煎饼|煎餅|松饼|鬆餅|薄饼|薄餅)|(?:煎饼|煎餅|松饼|鬆餅|薄饼|薄餅)[^。！？,，]{0,9}(?:翻面|翻个面|翻個面|颠|顛|抛到|拋到|抛起|拋起|翻到|翻起|甩到|翻得|抛得|拋得|空中翻)/u
 const fr=/\b(?:retourn(?:er|ait|ais|ions|é|ée|ant)|(?:faire|faisait|fait|faisais|faisions) sauter) (?:une?|la|les|nos|des|ta|ma) (?:crêpes?|pancakes?)\b/u
 const es=/\b(?:volte(?:amos|aba|aste|é|o|ar|ando)|lanz(?:amos|aba|aste|ar|ando)|(?:damos|dimos|diste|di|dar) (?:la )?vuelta a) (?:un[ao]?|la|el|las|los|mis|nuestras) (?:tortitas?|panqueques?|pancakes?)\b/u
 const hit=text.match(zh)||text.match(fr)||text.match(es)||text.match(en)||text.match(/\b(?:pancakes?|flapjacks?) (?:that )?(?:you|we|i) (?:flipped|tossed)\b/u)
 if(!hit||/不想|没|沒|不会|不會|不能|不愿|不願|不敢|别|別|别再|不要/u.test(hit[0]))return null
 const lang=zh.test(hit[0])?'zh':fr.test(hit[0])?'fr':es.test(hit[0])?'es':'en'
 // Keep the existing recipe game whenever it would lose a named ingredient,
 // a shape, an unusual result or a step that matters to the memory.
 if(/\b(?:stack\w*|pile[ds]?|tower|mix(?:ing|ed)?|batter|recipe|whisk\w*|flour|butter(?:milk)?|eggs?|milk|sugar|honey|chocolate|strawberr\w*|blueberr\w*|bananas?|jam|peaches?|blueberries|cream|toppings?|decorat\w*|sprinkles?|heart[- ]shaped|burn(?:t|ed)|scorch\w*|charred|blackened|wonky|crooked|lopsided|fold\w*|stuck|ceiling|tore|torn|raw|soggy|twice|thrice|double|triple|empil\w*|brûl\w*|quemad\w*|apil\w*)\b|叠|疊|堆|摞|码高|面糊|麵糊|配方|搅拌|攪拌|面粉|麵粉|鸡蛋|雞蛋|牛奶|草莓|蓝莓|藍莓|巧克力|蜂蜜|爱心|愛心|焦|糊|歪|天花板|粘住|装饰|裝飾|(?:两|兩|三|四|五|\d+)次/u.test(text))return null
 const prefix=text.slice(0,hit.index).split(/[.!?;。！？；,，]/u).at(-1)
 if(/\b(?:no|not|never|didn't|wasn't|weren't|couldn't|instead of|rather than|fake|pretend\w*|wish\w*|want\w* to|planned to|watch\w*|saw|video|film|imagine\w*|sin|nunca|pas|jamais)\b|没有|沒有|没|沒|不想|不敢|不要|不会|不會|不是|别|別|从没|從沒|从未|從未|本想|看(?:着|著|见|見)?|视频|影片/u.test(prefix))return null
 if(/\b(?:never did|never tried|didn't actually|didn't flip|couldn't flip|did not happen|didn't happen|not a|pretend|fake|watched|video|show|movie|tomorrow|next time|postcard|dreamt|dreamed|pancake-flipping (?:show|video|machine|robot))\b|明天|下次|电影|電影|机器人|機器人/u.test(text))return null
 if(/\b(?:she|he|they|the chef|the waiter|the cook) *$/u.test(prefix)||/\b(?:do|did|can|could) (?:we|you|i) *$/u.test(prefix))return null
 const bottle=/\b(?:(?:maple )?syrup[ -]bottle|bottle of (?:maple )?syrup|bouteille de sirop|(?:botella|frasco) de (?:jarabe|sirope))\b|糖(?:浆|漿)瓶|楓糖瓶|枫糖瓶/u.test(text)&&!/\b(?:without|no|never|not) (?:a |the )?(?:maple )?(?:syrup bottle|bottle of syrup)\b|(?:没有|沒有|不是)(?:枫|楓)?糖(?:浆|漿)瓶/u.test(text)
 const high=bottle&&/\b(?:as high as|as tall as|higher than|height of|top of|up to|level with|as far as|aussi haut que|plus haut que|hauteur de|tan alt[oa] como|altura de|más alt[oa] que)\b|一样高|一樣高|那么高|那麼高|齐平|齊平|高度|瓶(?:盖|蓋|口|顶|頂)|比[^。！？]{1,9}更?高/u.test(text)
 if(high&&/\b(?:short of|too low|never reach\w*|didn't reach|couldn't reach|lower than|not as high)\b|不够高|不夠高|没达到|沒達到|没超过|沒超過/u.test(text))return null
 const tail=text.slice(hit.index)
 const floor=/\b(?:it|pancake|mine|yours) (?:fell|landed|slid|went|hit|dropped) (?:on(?:to)? |to )?(?:the )?(?:kitchen )?(?:floor|ground)\b|\b(?:dropped it|landed) on the (?:kitchen )?floor\b|(?:tombée?|atterri) (?:sur le|au) sol|cayó al suelo|掉(?:在|到|到了)地上|落地|落到地上/u.test(tail)
 const miss=floor||/\b(?:missed (?:the |my |your )?(?:pan|catch|pancake|it)|(?:didn't|couldn't|failed to) catch (?:it|the pancake)|fell out of the pan|dropped (?:it|the pancake))\b|没接住|沒接住|没能接住|沒能接住|掉出锅|掉出鍋/u.test(tail)
 const caught=/\b(?:caught (?:it|the pancake)|landed (?:back )?in (?:the |my |your )?pan)\b|(?<!没|沒|能)接住|落(?:回|进|進)锅|落(?:回|進)鍋/u.test(tail)
 if(miss&&caught)return null
 // A stray “you lost your keys” is not the outcome of a contest.
 const contest=text.replace(/\b(?:i|you) (?:won|lost|beat (?:me|you))(?= [\p{L}])(?!(?: (?:the|our|this|that|a))? (?:pancake|flip|toss|contest|competition|round|challenge|because|again|by|after|when|so|but|and|it)\b)/gu,'')
 const sender=/\b(?:i (?:won|beat you)|you lost|my (?:flip|pancake) won)\b|j'ai gagné|gané|我赢|我贏|你输|你輸/u.test(contest)
 const recipient=/\b(?:you (?:won|beat me)|i lost|your (?:flip|pancake) won|ganaste)\b|tu as gagné|你赢|你贏|我输|我輸/u.test(contest)
 if(sender&&recipient||/\b(?:didn't|never|not) (?:win|lose|beat)\b|没赢|沒贏/u.test(text))return null
 const who=/\b(?:pancakes?|flapjacks?) (?:that )?i /u.test(hit[0])?'sender':/\b(?:pancakes?|flapjacks?) (?:that )?you /u.test(hit[0])?'recipient':/\b(?:i|my|yo|je|j'ai) *$|我(?:把[^。！？]{0,8})?$/u.test(prefix)?'sender':/\b(?:you|your|tu|tú) *$|你(?:把[^。！？]{0,8})?$/u.test(prefix)?'recipient':''
 return {lang,bottle,high,above:high&&/\bhigher than\b|plus haut que|más alt[oa] que|比[^。！？]{1,9}更?高/u.test(text),who,miss,floor,caught,winner:sender?'sender':recipient?'recipient':'',
  end:miss?'missed':caught?'caught':'flipped',
  diner:/\b(?:diner|restaurant|caf[eé]|cafeteria|cafetería)\b|餐厅|餐廳|餐馆|餐館|咖啡店/u.test(text),
  night:/\b(?:night|midnight|nuit|noche)\b|夜|晚上/u.test(text)}
}

export function pancakeFlip(k){
 const p=k.p
 if(p?.edition!==2||p.chosenPlay||p.chosenArt||p.item!=='pancake'||p.illustration?.scorch)return null
 const recipe=p.mode==='kitchen'&&p.kitchen?.method==='flip'
 if(!recipe&&!(p.mode==='catalog'&&p.play==='stack'&&!p.kitchen))return null
 if(p.kitchen?.decoration)return null
 const f=pancakeFlipFacts(k.memory)
 if(!f)return null
 const {abs,min,max,round,sin,cos,PI,sqrt}=Math
 const still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const say=(en,zh,fr,es)=>({en,zh,fr,es})[f.lang]
 const launch=say('Hold to flip','按住蓄力','Maintiens','Mantén pulsado')
 const release=say('Release on gold','到金色松手','Lâche sur le jaune','Suelta en dorado')
 const landing=f.miss?say('Tap at the rim','到锅边时点一下','Touche au bord','Toca en el borde'):say('Tap to catch!','点一下接住！','Touche pour rattraper','¡Toca para atrapar!')
 const tip=f.miss?say('Hold. Release on gold. Tap at the rim.','按住，金色时松手。到锅边时点一下。','Maintiens. Lâche sur le jaune. Touche au bord.','Mantén. Suelta en dorado. Toca en el borde.'):
  say('Hold. Release on gold. Tap on gold to catch.','按住，金色时松手。再到金色时点一下接住。','Maintiens. Lâche sur le jaune. Retouche sur le jaune.','Mantén. Suelta en dorado. Toca de nuevo en dorado.')
 const goal=(f.high?say('Aim for the top of the syrup bottle. ','对准糖浆瓶顶。','Vise le haut de la bouteille. ','Apunta al tapón de la botella. '):'')+tip+
  say(' Or press Space to charge, launch and mark the landing.',' 也可按三次空格，依次蓄力、抛起、落下。',' Ou appuie trois fois sur Espace.',' O pulsa Espacio tres veces.')
 const s01=u=>min(1,max(0,u)),smooth=u=>s01(u)**2*(3-2*s01(u))
 const ideal=.66,rim=.86,restY=232
 const height=q=>44+126*q
 const goalY=restY-height(ideal)
 // A soft snap to an explicitly named landmark keeps a successful toss
 // visually aligned with the cap, even in the wider assisted timing band.
 const rise=q=>min(140,height(f.high&&abs(q.power-ideal)<=q.band?ideal+(f.above?.10:0):q.power))
 const snapshot=phase=>({phase,power:ideal,u:phase==='flight'?.47:phase==='done'?1:0,band:.135,catchBand:.115,age:0,misses:0})
 // Draw in the same 600 by 360 coordinate system as the player. Only the
 // pan, pancake, light and people change during play.
 const ink='#37203c',milk='#fff4cd',butter='#ffda6e',teal='#61e4c7'
 const center=300,bottleX=165
 let scenery
 function counter(g){
  const {box,bevel,oval}=pancakeTools(g)
  box(0,208,600,103,ink)
  box(0,212,600,87,'#d77854');box(0,213,600,11,'#ffda94')
  for(let j=0;j<3;j++){
   const y=218+j*27
   box(0,y,600,23,j===1?'#f9b56e':'#ffc478')
   box(0,y,600,3,'#ffe398')
   for(let i=0;i<9;i++)box((i*149+j*43)%600,y+6+i%3*5,9+i*13%54,2,'#e79458')
   box(27+j*174,y,3,24,'#ca7358')
  }
  box(0,297,600,64,ink);box(0,300,600,57,'#be434f')
  if(f.diner)for(let j=0;j<3;j++)for(let i=0;i<25;i++)box(i*25,301+j*20,25,20,(i+j)%2?'#b73f50':'#f4c388')
  else for(let j=0;j<15;j++)box(j*45,301,42,59,'#af4c4c')
  box(0,298,600,10,ink);box(0,301,600,3,'#ffd69a')
  // The rear edge stays above the worktop so that the flip reads in profile.
  oval(center,275,125,19,'#a34f4a')
  bevel(188,251,224,41,11,ink);bevel(192,254,216,33,9,'#91465a')
  bevel(195,254,210,25,8,'#48848b');box(203,255,194,5,'#98c4ab')
  for(let j=0;j<4;j++){box(215+j*12,267,6,8,ink);box(344+j*12,267,6,8,ink)}
  oval(center,269,20,12,ink);oval(center,268,15,8,'#ffe0a2');box(296,262,8,10,'#a04850')
 }
 function pan(g,q){
  const {box,bevel,oval}=pancakeTools(g)
  const air=q.phase==='flight',lift=air&&!still?sin(PI*min(1,q.u*4.5)):0
  g.save();g.translate(center,245+round((q.phase==='charge'&&!still?q.power*5:0)-9*lift));g.rotate(lift*-.085)
  // Red enamel handle, metal rivets, rim and concave iron interior.
  g.save();g.rotate(-.24)
  bevel(62,1,147,20,7,ink);bevel(66,5,139,12,5,'#81929a');box(109,5,73,5,'#d7e1cd')
  bevel(119,-2,100,27,8,ink);bevel(123,2,92,18,5,'#ae3146')
  bevel(125,2,87,12,4,'#f35750');box(131,4,49,4,'#ffac73')
  oval(200,9,8,6,ink);oval(200,9,4,3,'#f7b96d')
  g.restore()
  oval(0,5,98,24,ink);oval(0,5,92,20,'#40516c');oval(0,8,82,14,'#26314e')
  oval(0,-4,101,25,ink);oval(0,-4,97,21,'#93b7c2');oval(0,-5,91,17,'#405472');oval(0,-2,84,13,'#25314a')
  box(-72,-18,30,3,'#f1eccf');box(55,7,15,4,'#cde0ce')
  box(-84,11,14,4,'#7695ac');box(-70,15,27,4,'#708795')
  g.restore()
 }
 function flapjack(g,x,y,turn,scale=1){
  const {box,oval}=pancakeTools(g)
  const a=PI*turn,depth=.32*cos(a)-.72*sin(a),ry=max(3,round(abs(depth)*58))
  const bottom=depth<0
  g.save();g.translate(round(x),round(y));g.scale(scale,scale)
  g.rotate(.16*sin(2*a))
  // A half turn changes which face is visible. The crust keeps its
  // thickness even while the cake is edge-on.
  const thick=round(11-5*abs(depth))
  for(let j=thick;j>=0;j-=2)oval(0,j,61,ry+4,ink)
  for(let j=thick-1;j>=0;j-=3)oval(0,j,57,ry,j>thick*.62?'#b14a35':'#e28237')
  oval(0,-1,57,ry,bottom?'#ffbd45':'#ffdc74')
  oval(0,-1,53,max(2,ry-3),bottom?'#e88427':'#efaa41')
  oval(-3,-1,48,max(2,ry-6),bottom?'#f79f30':'#ffd462')
  if(ry>8){
   for(let i=0;i<26;i++){
    const radius=12+i*71%32,h=i*2.39+(bottom?1:0)
    const X=round(radius*cos(h)),Y=round(radius*sin(h)*ry/57),r=2+(i%5===0?5:i%3)
    oval(X,Y,r,max(1,r*ry/55),i%4===0?'#ffdc69':bottom?'#c75b24':'#e49838')
   }
   for(let i=0;i<7;i++)box(-39+i*6,-round(ry*(.83-abs(i-5)*.065)),7,3,'#ffef9d')
  }
  if(ry>4)for(let j=0;j<7;j++)box(-35+j*12,ry*(1-(j-3)**2*.025)+2,4,3,'#b54e2f')
  g.restore()
 }
 function paint(t,q,controls,end=0,selected=null){
  const g=k.flipCtx||c,person=k.drawPilot||(typeof pilot==='function'?pilot:null)
  const {box,bevel,oval,sparkle}=pancakeTools(g)
  if(still)t=0
  g.save()
  if(!scenery&&typeof document!=='undefined'){
   const layer=document.createElement('canvas');layer.width=600;layer.height=360
   const bg=layer.getContext?.('2d')
   if(bg&&bg!==g){pancakeRoom(bg,f.diner,f.night);scenery=layer}
  }
  if(scenery)g.drawImage(scenery,0,0)
  else pancakeRoom(g,f.diner,f.night)
  const air=q.phase==='flight',done=q.phase==='done',charge=q.phase==='charge'
  const close=done&&f.miss
  const bodyY=229
  if(person){
   const win=f.winner
   const cheer=role=>done&&(!f.miss&&!win||win===role)?'cheer':'idle'
   const left=f.who==='recipient'
   person(67,bodyY,2.06,cheer(left?'sender':'recipient'),1,left)
   person(532,bodyY,2.06,cheer(left?'recipient':'sender'),-1,!left)
  }
  counter(g)
  if(f.bottle)pancakeBottle(g,bottleX,round(goalY))
  if(f.high&&(!done||!f.miss)){
   const y=round(goalY)
   for(let j=0;j<13;j++){
    const x=bottleX+22+j*15
    box(x-1,y-2,10,6,'#6f31464d');box(x,y,8,3,milk)
   }
   sparkle(bottleX+27,y+1,8,butter)
  }
  pan(g,q)
  const u=done?1:air?still?(q.u<.77?.5:.92):q.u:0
  const shift=f.miss?(still?Number(done):smooth((u-.55)/.45)):0
  const x=center+16*sin(PI*u)+shift*152
  const y=restY-4*rise(q)*u*(1-u)+(charge&&!still?q.power*5:0)+shift*(f.floor?74:22)
  if(air&&!still){
   for(let j=1;j<5;j++){
    const p=u-j*.035
    if(p>0)for(const side of [-1,1]){
     const a=center+side*(61+j*2)+16*sin(PI*p)+shift*148,b=restY-4*rise(q)*p*(1-p)
     box(a,b,4,10-j,milk)
    }
   }
  }
  if(!close&&(!air||u<.83)&&!still)for(let j=0;j<3;j++){
   const age=(t*.63+j*.36)%1,base=air?235:204
   for(let i=0;i<4;i++)box(center-24+j*23+4*sin(t*3+i),base-34*age-i*3,4,4,'#fff8d9a1')
  }
  if(done&&f.floor){
   box(0,288,600,72,'#753953');box(0,298,600,62,'#b67369')
   for(let i=0;i<6;i++)box(i*111,298,3,62,'#874651')
   box(0,338,600,4,'#874651')
  }
  if(shift>.8)oval(x,y+19,57,9,'#7a3547')
  flapjack(g,x,y,u)
  if(done&&!f.miss){
   for(let i=0;i<7;i++){
    const a=PI*(.1+.8*i/6),r=88+sin(3*t+i*5)*4
    sparkle(center+cos(a)*r,224-sin(a)*r,5+i%3*2,i%2?milk:butter)
   }
  }
  if(controls&&!done){
   const panel=(m,x,y,w,color,bg=ink,z=24)=>{
    bevel(x-w/2,y-23,w,46,11,ink);bevel(x-w/2+3,y-20,w-6,40,8,bg)
    g.font='bold '+z+(f.lang==='zh'?'px "Noto Sans CJK SC",sans-serif':'px DM,system-ui,sans-serif')
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=color
    g.fillText(m,x,y+1,w-17)
   }
   const good=abs(q.power-ideal)<=q.band
   const active=air?selected===null&&good&&abs(q.u-rim)<=q.catchBand:charge&&good
   const locked=selected!==null&&abs(selected-rim)<=q.catchBand
   const wait=say('Watch the drop','看它落下','Attends la descente','Espera la caída')
   const fire=q.input==='hold'?release:q.input==='key'?say('Space on gold','金色时按空格','Espace sur le jaune','Espacio en dorado'):say('Tap on gold','到金色时点一下','Touche sur le jaune','Toca en dorado')
   const catchCue=q.input==='key'?say('Press Space!','按空格！','Appuie sur Espace','¡Pulsa Espacio!'):landing
   const title=q.phase==='retry'?q.hint:air?!good?say('Try again','再来一次','Encore','Otra vez'):locked?'✓':selected!==null?say('Too soon','太早了','Trop tôt','Muy pronto'):active?catchCue:wait:charge?fire:launch
   panel(title,300,31,278,active||locked?ink:milk,active?butter:locked?teal:ink)
   if(q.left<=8)panel(Math.ceil(q.left)+'s',98,31,66,ink,butter,21)
   // The same pointer and gold zone communicate charge and descent.
   const L=92,R=508,W=R-L
   bevel(68,295,464,57,12,ink);bevel(74,300,452,46,8,'#55304f')
   const v=air?q.u:q.power,target=air?rim:ideal,band=air?q.catchBand:q.band
   const a=L+W*s01(target-band),b=L+W*s01(target+band),at=L+v*W
   bevel(L-5,312,W+10,22,5,ink);box(L,316,W,14,'#855775')
   for(let j=0;j<21;j++)box(L+W*j/20,316,2,j%5===0?8:5,'#b7818d')
   box(a,313,b-a,20,active?'#ffe29a':'#ffaf33');box(a,316,b-a,12,butter)
   box(a,310,4,26,milk);box(b-4,310,4,26,milk)
   if(v>0)box(L,322,min(W*v,a-L),6,teal)
   bevel(at-7,302,14,41,4,ink);box(at-3,305,6,35,active?teal:milk)
   for(let i=0;i<4;i++)box(at-10+i*2,302+i*3,20-4*i,3,milk)
  }
  g.restore()
 }
 function make(s){
  const assist=min(3,s.assist||0)
  const q={phase:'waiting',power:0,u:0,band:.139+.033*assist+(still?.035:0),catchBand:.112+.019*assist+(still?.021:0),age:0,misses:0}
  let held=false,clock=0,selected=null,airTime=0,finished=false
  const speed=(still?1.25:1)*(1+.13*assist),chargeTime=1.45*speed
  const near=()=>abs(q.power-ideal)<=q.band
  const open=()=>q.phase==='flight'&&abs(q.u-rim)<=q.catchBand&&near()&&selected===null
  const change=phase=>{clock=0;q.phase=phase}
  function go(){
   held=false;selected=null
   airTime=1.78*sqrt(rise(q)/height(ideal))*speed
   change('flight')
  }
  function act(pointer){
   if(!s.live||finished)return
   if(q.phase==='waiting'){held=pointer;q.input=pointer?'hold':'key';change('charge')}
   else if(q.phase==='charge'&&clock>.11)go()
   else if(q.phase==='flight'&&q.u>.13&&selected===null&&near()){
    selected=q.u
    if(!openTarget(selected))return
    const error=abs(q.power-ideal)/q.band+abs(selected-rim)/q.catchBand
    s.add(error<.79?630:error<1.42?360:140,300,168)
   }
  }
  function openTarget(u){return u!==null&&abs(u-rim)<=q.catchBand}
  function reset(){
   held=false;selected=null;q.power=q.u=0;q.hint=''
   change('waiting')
  }
  function step(dt){
   if(!s.live||dt<=0||finished)return
   clock+=dt;q.age+=dt;q.left=s.left
   if(q.phase==='charge'){
    const u=(clock/chargeTime)%2
    q.power=u<1?u:2-u
   }else if(q.phase==='flight'){
    q.u=s01(clock/airTime)
    if(q.u===1){
     if(near()&&openTarget(selected))change('done')
     else{
      q.misses++
      q.hint=!near()?q.power<ideal?say('Hold longer','多按一会儿','Maintiens plus longtemps','Mantén un poco más'):say('Release sooner','早点松手','Lâche plus tôt','Suelta antes'):
       selected!==null&&selected<rim?say('Tap later','晚点再点','Touche plus tard','Toca más tarde'):say('Tap as it drops','落下时点一下','Touche à la descente','Toca cuando baje')
      change('retry')
     }
    }
   }else if(q.phase==='retry'&&clock>1.06)reset()
   else if(q.phase==='done'&&clock>.35){finished=true;s.finishWave?.()}
  }
  return {tap:()=>act(true),up(){if(held&&q.phase==='charge'&&s.live){if(clock>=.14)go();else q.input='tap'}held=false},
   cancel(){
    if(q.phase==='charge')reset()
    if(s.left<=0&&q.phase==='flight'&&openTarget(selected)){q.u=1;change('done')}
    held=false
   },
   key(key){if(key!==' '&&key!=='Enter')return false;act(false);return true},
   bot(){
    if(q.phase==='waiting'&&clock>.28){act(true);return}
    if(q.phase==='charge'&&q.power>=ideal||q.phase==='flight'&&q.u>=rim&&selected===null)act(true)
   },
   status:()=>({...q,goal:ideal,ready:q.phase==='charge'&&near(),canCatch:open(),selected,peak:rise(q),target:f.high?'syrup-bottle':'flip',
    winner:f.winner,complete:q.phase==='done',end:q.phase==='done'?f.end:'',caught:q.phase==='done'&&!f.miss}),
   step,paint(t,dt,end=0){paint(t,q,!end,end,selected)},inspect(){paint(1.7,snapshot('flight'),false)},finale:still?1.2:2.2}
 }
 return {id:'pancakeFlip',artScope:'local',ownSet:true,noBurst:true,noRush:true,soft:true,tip,goal,names:[''],waves:[still?32:26],goals:[100,330,600],facts:f,
  cameo:(t,end=false)=>paint(t,snapshot(end?'done':'waiting'),false,end?1:0),make}
}

export function pancakeTools(g){
  function box(x,y,w,h,color){
   if(w<=0||h<=0)return
   g.fillStyle=color;g.fillRect(round(x),round(y),round(w),round(h))
  }
  function bevel(x,y,w,h,r,color){
   box(x+r,y,w-r*2,h,color);box(x,y+r,w,h-r*2,color)
   if(r>3)box(x+round(r*.4),y+round(r*.4),w-2*round(r*.4),h-2*round(r*.4),color)
  }
  function oval(x,y,w,h,color){
   if(w<1||h<1)return
   const r=max(1,round(h*.5))
   for(let j=-r;j<r;j++){
    const z=round(w*.5*sqrt(1-((j+.5)/r)**2))*2
    box(x-z,y+j*2,2*z,2,color)
   }
  }
  function sparkle(x,y,w,col='#fff4cd'){
   box(x-1.5,y-w,3,2*w,col);box(x-w,y-1.5,2*w,3,col)
   if(w>6)box(x-3,y-3,6,6,col)
  }
  return {box,bevel,oval,sparkle}
 }

export function pancakeBottle(g,x,y,h=152){
  const {box,bevel,oval}=pancakeTools(g),ink='#37203c'
  g.save();g.translate(x,y);g.scale(h/152,h/152);x=0;y=0
  oval(x+3,y+148,44,9,'#aa5646')
  bevel(x-32,y+48,64,104,10,ink);bevel(x-28,y+47,56,101,9,'#af551f')
  for(let j=0;j<6;j++){
   const w=11+j*4
   box(x-w,y+24+j*6,2*w,10,ink);box(x-w+4,y+25+j*6,2*w-8,10,j<3?'#f8b757':'#b54b24')
  }
  bevel(x-27,y+57,54,86,7,'#f7992c');bevel(x-22,y+59,41,84,6,'#cc5322')
  box(x-20,y+66,34,66,'#96353a');box(x+16,y+52,5,79,'#ed7324')
  box(x-24,y+51,5,79,'#ffdb6c');box(x-23,y+52,3,19,'#fff9bd')
  box(x-11,y+15,22,22,ink);box(x-7,y+18,14,18,'#cd5e26');box(x-5,y+18,5,18,'#ffc441')
  bevel(x-18,y,36,21,4,ink);bevel(x-15,y+3,30,13,3,'#c63c44')
  for(let j=0;j<4;j++)box(x-13+j*6,y+5,3,9,'#ff8862')
  bevel(x-27,y+74,54,51,5,'#743647');bevel(x-26,y+77,52,45,5,'#ffe19e')
  box(x-24,y+80,48,3,'#f19b52');box(x-24,y+115,48,3,'#f19b52')
  oval(x,y+104,10,8,'#ac3b31')
  for(let j=0;j<5;j++)box(x-2*j-2,y+86+j*3,j*4+4,4,'#b23b2e')
  box(x-6,y+100,4,6,'#ffcc61')
  g.restore()
 }

export function pancakeRoom(g,diner=true,night=false){
  const ink='#37203c',butter='#ffda6e',red='#d64353'
  const {box,bevel,oval,sparkle}=pancakeTools(g)
  const dark=night,berry=dark?'#774066':'#ae4853'
  box(0,0,600,360,dark?'#5b435e':'#e48e67')
  // Window, counter seats and chrome trim in a diner. A tiled wall and
  // cupboards replace the booths in a home kitchen.
  if(diner){
   box(0,8,600,146,'#62314d')
   const sky=g.createLinearGradient(0,27,0,149)
   sky.addColorStop(0,dark?'#232859':'#5dc9d6');sky.addColorStop(1,dark?'#ac587d':'#fdf1be')
   box(0,26,600,121,sky)
   for(let j=0;j<18;j++){
    const x=3+(j*107)%600,y=41+j*31%54
    if(dark)sparkle(x,y,2+j%3)
    else{box(x,y,40,4,'#fff6cd95');box(x+8,y-5,18,5,'#fff6cd95')}
   }
   for(let j=0;j<22;j++){
    const x=j*29,y=116-(j*29%33)
    const col=dark?(j%3?'#464875':'#393c62'):(j%3?'#69adae':'#589da4')
    box(x,y,31,150-y,col);box(x+6,y-5,17,6,col)
    for(let i=0;i<4;i++)box(x+5+i%2*11,y+6+floor(i/2)*12,5,7,dark?'#f8c676':'#b3d1bd')
   }
   for(const x of [32,138,285,444,528])for(let j=0;j<14;j++)box(x-j*3,31+j*8,15,8,'#fff5dc33')
   for(const x of [9,113,205,386,478,580]){
    box(x,25,13,130,'#563447');box(x+2,25,7,128,'#ffe6bb');box(x+6,25,3,128,'#be765d')
   }
   box(0,147,600,16,ink);box(0,150,600,5,'#ffebbd');box(0,155,600,4,'#db8d71')
   for(let j=0;j<13;j++){
    const x=j*48-10
    bevel(x,15,52,31,9,ink);bevel(x+2,15,48,27,8,j%2?'#f5d799':'#e14750')
    box(x+5,22,42,9,j%2?'#ffedbb':'#ff7361')
   }
   for(let j=0;j<10;j++){
    const x=j*62-9
    bevel(x,163,65,73,8,'#74354d');bevel(x+3,166,59,68,6,red)
    bevel(x+6,169,52,37,4,'#ea6059');box(x+10,170,45,4,'#ffae75');box(x+55,172,3,38,'#ae344b')
   }
  }else{
   for(let j=0;j<6;j++)for(let i=0;i<17;i++){
    const x=i*38-3,y=j*36+18
    box(x,y,36,34,dark?'#605477':j%2?'#f5d297':'#f1bd8b')
    box(x,y,36,3,dark?'#796487':'#ffedba')
    if(j%2===i%2){box(x+15,y+10,6,14,dark?'#73628d':'#e8aa7c');box(x+11,y+14,14,6,dark?'#73628d':'#e8aa7c')}
   }
   for(const x of [0,448]){
    box(x,18,152,109,ink);box(x+3,18,146,104,'#378385')
    for(let j=0;j<2;j++){
     const y=x+6+j*72
     bevel(y,24,68,93,4,'#22596d');bevel(y+3,26,62,87,4,'#5cb2ac')
     box(y+7,29,54,4,'#93d5b8');box(y+11,36,46,65,'#388b91')
     box(y+14,39,40,59,'#64afa4');oval(y+(j?12:56),88,6,6,ink);oval(y+(j?12:56),86,4,4,butter)
    }
   }
   box(0,198,600,13,'#864b4c');box(0,198,600,3,'#c6725b')
  }
  box(0,0,600,20,ink);box(0,4,600,10,berry);box(0,6,600,3,'#fb9564')
  for(const x of [62,538]){
   box(x-3,12,6,38,ink)
   bevel(x-9,37,18,16,5,ink);bevel(x-6,39,12,14,4,'#cd5f44')
   const halo=g.createRadialGradient(x,71,1,x,71,66)
   halo.addColorStop(0,'#fff8b3a8');halo.addColorStop(1,'#ffdf7700')
   box(x-66,5,132,132,halo)
   oval(x,68,12,12,ink);oval(x,68,9,10,'#fff9a6')
   for(let j=0;j<6;j++){
    const w=13+j*4
    box(x-w,47+j*4,2*w,5,ink)
    if(j<5)box(x-w+4,49+j*4,2*w-8,4,'#df4652')
   }
   box(x-9,53,9,6,'#ffba7c');box(x-18,57,6,7,'#ff8664')
   box(x-28,66,56,3,'#ffcb69')
  }
 }
