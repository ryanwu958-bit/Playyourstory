// A closed batch is different from an open-ended barbecue. The number
// must modify a single kind of food that was actually put on the grill.
export function fixedGrillFacts(memory){
 if(typeof memory!=='string')return null
 const t=memory.slice(0,2800).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ')
 if(!/grill|barbec|bbq|coals|campfire|roast|asamos|asaste|ase |parrilla|烤|炭火/.test(t))return null
 if(/\b(?:hot ?pot|fondue|shabu|microwave|oven|popcorn|pretend|toy|miniature|imagined|wished|planned|dreamed|considered|thinking|thought|hypothetical|pretended|planning|wanted|wanting|recipe for|advert for|ad for|talked about|video of|affiche|recette|sonamos|pensamos|burnt|burned|scorched|ruined|dropped|each|apiece|per person|chacun|cada uno)\b|火[锅鍋]|[涮煮]|烤箱|[烤烧燒](?:得|成|到|了)?[焦糊黑坏壞]|[焦糊]了|[掉洒灑]|每人|每个|每個|一人|各[自烤]|玩具|模型|打算|本想|[计計][划劃]|[梦夢]|假[如装裝]|差[点點]|[约約]|大概/.test(t))return null
 const parts=t.split(/[.,;!?。！？；，]|(?:但是?|而是|[却卻])|\b(?:but|pero|(?<!de )mais)\b/).map(s=>s.trim()).filter(Boolean)
 const active=parts.filter(s=>!/\b(?:not|no|never|without|instead of|almost|nearly|if|neither|didn't|couldn't|would|weren't|pas|jamais|presque|failli|nunca|sin|casi|queriamos)\b|(?:没|沒|不|别|別|未|想|要|希望|[听聽][说說]|如果|[试試][图圖])/.test(s))
 const text=active.join('. ')
 const menu={
  corn:['(?:ears? of (?:sweet )?corn|(?:sweet )?corn (?:cobs?|on the cob)|cobs?(?: of corn)?|epis? de mais|mazorcas?(?: de maiz)?)','[根棒穗支个個条條](?:甜|糯)?(?:玉米(?:棒(?:子)?)?|[苞包]谷)'],
  steak:['(?:steaks?|biftecs?)','[块塊份]牛排'],
  burger:['(?:hamburgers?|burgers?|hamburguesas?)','[个個][汉漢]堡(?:包)?'],
  fish:['(?:whole )?fish','[条條尾][鱼魚]'],
  shrimp:['(?:shrimp|prawns?|crevettes?|gambas?)','[只隻尾](?:大|明|[鲜鮮])?[虾蝦]'],
  hotdog:['hot[ -]?dogs?','[根个個][热熱]狗'],
  chicken:['(?:chicken )?drumsticks?','[只隻个個根][鸡雞]腿'],
  skewer:['(?:skewers?|kebabs?|brochettes?|brochetas?)','串(?:羊肉|牛肉|[鸡雞]肉|烤肉|肉)(?:串)?']
 }
 const numbers={one:1,two:2,three:3,four:4,five:5,un:1,deux:2,trois:3,quatre:4,cinq:5,una:1,dos:2,tres:3,cuatro:4,cinco:5}
 const cn={一:1,两:2,兩:2,二:2,三:3,四:4,五:5}
 const quantity='('+Object.keys(numbers).join('|')+'|[1-5]) ',unit='([一两兩二三四五1-5])'
 const fired="(?:grilled|grilling|barbecued|barbequed|bbq'?d|grille|fait griller|asamos|asaste|ase)"
 const results=[]
 for(const [item,[food,word]] of Object.entries(menu)){
  if(!new RegExp(food+'|'+word).test(text))continue
  const phrase=quantity+food+'\\b'
  const a=new RegExp('\\b'+fired+' (?:exactly |only |just |seulement |solo )?'+phrase)
  const b=new RegExp('\\b(?:put|placed|roasted|cooked|turned|flipped) '+phrase+' (?:on(?:to)?|over) (?:the |our |a )?(?:grill|barbecue|bbq|coals|campfire)\\b')
  const direct=new RegExp('烤(?:好|完|熟)?了?'+unit+word)
  const place=new RegExp('(?:把|[将將])'+unit+word+'(?:放|[摆擺]|架)(?:了)?(?:在|到|上)(?:了)?(?:烤架|炭火|[烧燒]烤架)')
  for(const s of active){
   const en=a.exec(s)||b.exec(s),zh=direct.exec(s)||place.exec(s)
   if(!en&&!zh)continue
   const count=en?numbers[en[1]]||+en[1]:cn[zh[1]]||+zh[1]
   results.push({item,count,matched:(en||zh)[0]})
  }
 }
 if(results.length!==1)return null
 const {item,count,matched}=results[0]
 // Unrelated ages, times and team sizes do not change the menu. A second
 // food, another batch, or an ambiguous serving unit needs the full game.
 const other=text.replace(matched,'')
 if(/\b(?:steaks?|meat|pork|beef|chicken|corn|cobs?|prawns?|shrimp|fish|wings?|burgers?|sausages?|hot[ -]?dogs?|bread|skewers?|kebabs?|mushrooms?|vegetables?|bacon|ribs?|brochettes?|brochetas?|crevettes?|gambas?|mais|maiz|another|more|grilled|grilling)\b|[虾蝦鱼魚肉肠腸饼餅菇]|玉米|[汉漢]堡|[鸡雞]|牛排|茄子|蔬菜|烤了|又烤|再烤/.test(other))return null
 const tail=text.slice(text.indexOf(matched)+matched.length)
 // A food can qualify a different object (fish sticks, hot dog buns).
 // Keep references to seconds, birthdays and the number of friends free.
 if(/^(?:[ -](?:sticks?|cakes?|sandwiches?|fingers?|fillets?|patties|patty|buns?|knives|shaped)\b|[色汁味粉粒面麵皮片])/.test(tail))return null
 if(/\b(?:asparagus|peppers?|onions?|zucchini|courgettes?|potatoes?|tomatoes?|pineapple|tofu|chops?|carne|salchichas?|chorizos?|verduras|pimientos?|mazorcas?|legumes|viande|saucisses?|poulet|poissons?|crevettes?|pescados?|hamburguesas?|gambas?|brochettes?|brochetas?)\b|香菇|土豆|[马馬][铃鈴]薯|豆角|青椒|彩椒|豆腐|培根|韭菜|金[针針]菇|面包|[凤鳳]梨|菠[萝蘿]/.test(other))return null
 if(/\b(?:twice|thrice|(?:\d+|two|three|four|five) times|(?:then|plus|and|followed by) (?:a |the )?(?:second|third|fourth|fifth))\b|(?:再|又|另|[还還])(?:加|有|添|来|來|多)了?[一二两兩三四五\d]|(?:一共|[总總]共)[一二两兩三四五\d]/.test(tail))return null
 const lang=/[\u3400-\u9fff]/.test(matched)?'zh':/^(?:grille |fait griller)/.test(matched)?'fr':/^(?:asamos|asaste|ase) /.test(matched)?'es':'en'
 const pair=/\b(?:we|together|nous|on a|asamos|nosotros|nosotras)\b|[我咱][们們]|一起|我和你|你和我/.test(text)
 return {item,count,lang,pair,field:/\b(?:sports day|field day|track meet|stadium|athletics track)\b|[运運][动動][会會]|操[场場]|田[径徑][场場]/.test(text),
  night:/\b(?:night|evening|midnight|noche|nuit)\b|夜|晚上|傍晚/.test(text)}
}

// Each piece stays in its own lane while both sides cook. A missed timing
// window can be tried again without discarding food or inventing burnt pieces.
export function fixedGrill(k){
 const f=fixedGrillFacts(k.memory)
 if(!f||k.p?.play!=='simmer'||k.item!==f.item||k.grillMemory||k.p?.illustration?.scorch||k.p?.chosenPlay||k.p?.edition!==2)return null
 if(f.item!=='corn'&&typeof k.prop!=='function')return null
 const {min,max,round,sin,cos,PI}=Math,clamp=n=>min(1,max(0,n)),fade=n=>clamp(n)**2*(3-2*clamp(n))
 const n=f.count,zh=f.lang==='zh',fr=f.lang==='fr',es=f.lang==='es'
 const say=(en,cn,french,spanish)=>zh?cn:fr?french:es?spanish:en
 const still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const span=round((14+n*2.7)*(still?1.17:1)),space=min(186,528/n)
 const turn=say('Turn','翻面','Retourne','Gira'),serve=say('Serve','装盘','Sers','Sirve')
 const tip=say('Tap each piece on gold. First turn it, then tap on gold again to serve.','指针到金色时点食材。第一次翻面，第二次装盘。','Touche chaque pièce sur le doré pour la retourner, puis encore pour la servir.','Toca cada pieza en la zona dorada para darle la vuelta y otra vez para servirla.')
 const keys=n>1?'1–'+n:'1'
 const goal=tip+say(' Use '+keys+' to choose a piece or Space for one that is ready. Missed the mark? Wait for the next pass.',' 按 '+keys+' 选择食材，或按空格处理刚好到火候的那一块。错过金色就等下一轮。',' Touches '+keys+' ou Espace quand le repère est sur le doré. Tu peux attendre le prochain passage.',' Usa '+keys+' o Espacio cuando la marca esté en el dorado. Puedes esperar al siguiente paso.')
 function batch(){return Array.from({length:n},(_,i)=>({x:300+(i-(n-1)/2)*space,side:0,u:(n-1-i)*.44/n,t:2,hurt:0}))}
 const ink='#382138',cream='#fff0c4',gold='#ffd24d',herb='#43dfbd'
 function paint(t,pieces,show=false,end=0){
  const g=k.grillCtx||c,person=k.drawPilot||(typeof pilot==='function'?pilot:null)
  const box=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(round(x),round(y),round(w),round(h))}
  const slab=(x,y,w,h,r,color)=>{
   box(x+r,y,w-r*2,h,color);box(x,y+r,w,h-r*2,color)
   if(r>=4){box(x+2,y+r/2,w-4,h-r,color)}
  }
  const glow=(x,y,w,h,color)=>{g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,2*PI);g.fill()}
  const label=(m,x,y,size,w,color=cream)=>{g.fillStyle=color;g.font='bold '+size+(zh?'px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif':'px DM,system-ui,sans-serif');g.textAlign='center';g.textBaseline='middle';g.fillText(m,x,y,w)}
  g.save()
  if(still)t=0
  const served=pieces.filter(q=>q.side===2).length,final=end>0
  const reveal=final&&served===n?(still?1:fade((end-.04)/.76)):0
  const dark=f.night,green=dark?'#436562':'#538360'
  if(k.stage?.complete&&k.stage.naturalWidth)g.drawImage(k.stage,0,-13,600,360)
  else{
   box(0,0,600,208,dark?'#22284f':'#77cfe1')
   box(0,28,600,63,dark?'#433765':'#9de5e8')
   box(0,58,600,40,dark?'#635077':'#ffe0ae')
   for(let i=0;i<12;i++){
    const x=(i*137+25)%610,y=6+i*43%33
    if(dark){box(x,y,3,3,cream);continue}
    box(x,y,40,4,'#fff0c3');box(x+9,y-5,21,7,'#fff5d6')
   }
   for(let i=0;i<38;i++){
    const x=i*17,y=38+(i*107%23)
    slab(x-9,y,41,45,8,green);slab(x-6,y,31,17,6,dark?'#58786a':'#91b85f');box(x+5,y+11,8,5,dark?'#8a9481':'#c7db79')
   }
   box(0,78,600,103,green)
   if(f.field){
    for(let i=0;i<6;i++){box(24+i*99,56,66,29,'#744951');for(let j=0;j<3;j++)box(26+i*99,57+j*9,62,5,j===1?'#f1cba7':'#cc7b67')}
    box(0,87,600,38,'#c96454');for(let j=0;j<4;j++)box(0,88+j*10,600,2,'#f2c6a2')
    for(let i=0;i<24;i++){
     const x=i*26,y=8+round(12*sin(i*.45))
     box(x,y,28,2,ink);box(x+25,y-3,2,7,ink)
     for(let j=0;j<5;j++)box(x+4+j*1.5,y+2+j*3,16-j*3,3,['#f95d59','#ffd258','#4abbb9','#fff1cd'][i%4])
    }
   }else{
    for(let i=0;i<21;i++){const x=i*31,y=90+i*13%34;box(x,y,6,4,'#a3bb61');box(x+5,y-3,3,5,'#9fcc7a')}
   }
  }
  // A checked tablecloth, one charcoal grill and one serving platter.
  const table=118+round(32*reveal)
  box(0,table,600,242,'#cb534e')
  for(let i=0;i<600;i+=32)box(i,table,16,242,'#ffd0a777')
  for(let y=table;y<360;y+=32)box(0,y,600,16,'#ffdebc66')
  g.save();g.translate(0,270*reveal)
  glow(300,235,289,56,'#59284166')
  slab(17,108,566,162,20,ink);slab(21,113,558,150,17,'#812f3e')
  slab(26,112,548,144,14,'#cf4651');slab(15,96,570,152,18,ink);slab(20,101,560,141,14,'#afa2a1')
  slab(23,104,554,134,12,'#716072');slab(30,109,540,124,10,'#3b2536')
  for(let i=0;i<65;i++){
   const x=37+(i*109+i*i*7)%510,y=114+(i*41+19*Math.floor(i/10))%99,k=sin(t*2.4+i*2.1)
   slab(x,y,22,16,4,'#752c35');slab(x+2,y+2,18,10,3,k>.3?'#ee7344':'#b3423c')
   if(k>.24)box(x+5,y+1,9,4,'#ffc45a')
  }
  for(let x=38;x<570;x+=16){box(x,107,6,127,'#291d32');box(x+1,106,2,126,'#ba9090')}
  for(const y of [119,219]){box(32,y,536,6,ink);box(32,y,536,2,'#c49585')}
  g.restore()
  // The same platter comes forward at the end. The pieces move with it.
  if(reveal){
   g.save();g.globalAlpha=.4*reveal;box(0,0,600,360,'#311a3b');g.restore()
   if(person&&f.pair){
    const y=224-74*reveal
    person(252,y,2.2,'idle',1,true);person(345,y,2.2,'idle',-1,false)
   }
  }
  const plateW=552-reveal*(n===1?218:n===2?116:n===3?64:0),plateH=74+reveal*70
  const px=(600-plateW)/2,py=304-84*reveal,top=py-plateH/2
  const rim=(inset,col,dy=0)=>slab(px+inset,top+inset+dy,plateW-2*inset,plateH-2*inset,18-inset*.48,col)
  rim(0,'#702e42',7);rim(0,ink,3);rim(4,'#ffbd87',3);rim(4,'#fff1d2');rim(11,'#228779');rim(14,'#fce0af');rim(17,'#fff2d4')
  for(const side of [-1,1]){
   const margin=px+plateW/2+side*(plateW/2-5)
   box(margin-3,py-8,6,16,'#2b9e8f')
   if(reveal>.9)for(let j=0;j<3;j++){
    const sx=300+side*(plateW/2-36-j*22),sy=top-19-j%2*12,z=still?1:.66+.33*cos(t*6+j)
    box(sx-z*2,sy-z*9,4*z,18*z,cream);box(sx-z*8,sy-z*2,16*z,4*z,cream);box(sx-2,sy-2,4,4,gold)
   }
  }
  function corn(){
   // The dark seams follow the rows of kernels around the ear.
   box(-49,-3,101,7,ink);box(-48,-1,98,3,'#f3b468')
   slab(-38,-18,77,36,9,'#642f36');slab(-35,-15,71,30,7,'#dd802a')
   for(let col=0;col<9;col++)for(let row=0;row<4;row++){
    if(col===8&&(row===0||row===3))continue
    const x=col*7-29,y=row*7-14+(col%2)
    box(x,y,6,6,['#ffe873','#ffda38','#f9b92f','#eb9527'][row])
    box(x,y,5,2,row<2?'#fff4a4':'#ffd238')
   }
   for(const side of [-1,1]){
    g.save();g.scale(1,side)
    box(-43,0,17,8,'#28412f');box(-40,7,28,6,'#28412f');box(-31,12,23,5,'#28412f')
    box(-41,2,14,5,'#79a93c');box(-37,7,21,4,'#9dbb43');box(-30,11,18,4,'#a9d04e');box(-20,15,13,3,'#cbe375');g.restore()
   }
  }
  for(const [i,q] of pieces.entries()){
   const gap=min(198,(plateW-38)/n)
   const x=q.x+reveal*(i-(n-1)/2)*(gap-space),done=q.side===2,servedT=done?(still||final?1:fade(q.t/.46)):0,flip=q.side===1?clamp(q.t/.46):0
   const y=161+(py-161)*servedT-(still?0:16*sin(PI*max(flip,servedT)))
   const trayScale=min(1.94,(gap-15)/103)
   const scale=min(1.48,(space-8)/103)*(1-.26*servedT)*(1-reveal)+trayScale*reveal,hot=q.ready
   if(!done&&!still)for(let j=0;j<3;j++){
    const u=(t*.78+i*.41+j*.32)%1
    g.save();g.globalAlpha=.45*(1-u);box(x-20+j*17+sin(7*u+i)*6,142-u*61,6,8+j*2,'#fff4d1');g.restore()
   }
   if(!done&&hot&&show)glow(x,158,space*.45,40,'#ffca4855')
   glow(x,done?py+8:166,42*scale,13*scale,'#30172888')
   g.save();g.translate(x,y);g.scale(scale,scale*(still?1:max(.12,Math.abs(cos(PI*flip)))))
   g.rotate(-.16+(i%2)*.26)
   if(f.item==='corn'){
    corn()
    if(q.side)for(let j=0;j<5;j++){const sx=-24+j*12;box(sx,-11+j%2*5,3,16,'#a45229');box(sx+2,-9+j%2*5,2,12,'#cd712c')}
   }else k.prop(0,0,65,0,t)
   g.restore()
   if(!show||final)continue
   if(done){
    slab(x-23,140,46,40,8,ink);slab(x-19,144,38,32,6,'#24705c')
    for(let j=0;j<4;j++)box(x-12+j*3,156+j*3,5,5,cream)
    for(let j=0;j<6;j++)box(x-3+j*3,165-j*3,5,5,cream)
    continue
   }
   const width=min(144,space-12),meter=width-14,left=x-meter/2
   slab(x-width/2,67,width,37,8,ink);slab(x-width/2+3,70,width-6,31,6,q.hurt?'#a43544':hot?'#197663':'#714252')
   label((i+1)+' '+(q.side?serve:turn),x,86,20,width-13)
   slab(x-width/2,204,width,28,6,ink);box(left,211,meter,14,'#86546a')
   box(left+meter*(.72-q.band),211,2*q.band*meter,14,gold)
   const p=left+meter*q.u
   box(p-4,205,8,26,ink);box(p-2,206,4,23,'#fffceb')
   for(let j=0;j<4;j++)box(p-8+j*2,197+j*2,16-j*4,3,hot?herb:cream)
  }
  if(show&&!final){
   slab(233,9,134,39,7,ink);label(say('Served ','装盘 ','Servi ','Listo ')+served+'/'+n,300,29,20,119)
  }
  g.restore()
 }
 function inspect(mode,t=1.2,review=false){
  const q=batch()
  for(const [i,o] of q.entries()){
   o.side=mode==='finale'?2:mode==='play'&&i===0?1:0
   o.band=.15;o.u=i===0?.71:.36;o.ready=i===0
  }
  paint(t,q,mode==='play'&&!review,mode==='finale')
 }
 return {id:'fixedGrill',artScope:'stage',ownSet:true,noBurst:true,noRush:true,soft:true,tip,goal,names:[''],waves:[span],goals:[100,335,600],facts:f,
  cameo:(t,end=false)=>inspect(end?'finale':'intro',t),
  make(s){
   const pieces=batch(),assist=min(3,s.assist||0)
   let served=0,miss=0,precise=0,complete=false,finished=false
   const band=.145+.025*assist+(still?.035:0)
   for(const q of pieces){q.band=band;q.ready=false}
   function hit(q){
    if(!q||!s.live||q.side===2||q.t<.5||q.hurt>0)return
    if(!q.ready){q.hurt=.27;miss++;s.slip?.(q.x,138,say('Wait for gold','等金色','Attends','Espera'));return}
    if(Math.abs(q.u-.72)<band*.6)precise++
    q.side++;q.t=0;q.ready=false;q.u=0
    // Record completion on the final input even if the last fraction of
    // a second runs out while the serving animation is in progress.
    if(q.side===2&&++served===n){
     complete=true
     s.add(precise>=n&&miss<=n?660:miss<=2*n?380:120,300,220)
    }
    s.note?.(q.x,132,q.side===2?'✓':'↻',herb)
   }
   function step(dt){
    if(!s.live||!dt||finished)return
    for(const [i,q] of pieces.entries()){
     q.t+=dt;q.hurt=max(0,q.hurt-dt)
     if(q.side===2)continue
     const duration=(3.35+.28*(i%3)+q.side*.38)*(still?1.17:1)
     q.u=(q.u+dt/duration)%1;q.ready=Math.abs(q.u-.72)<=band
    }
    if(complete&&pieces.every(q=>q.t>=.52)){finished=true;s.finishWave?.()}
   }
   return {tap(x,y){if(y<56||y>250)return;hit(pieces.find(q=>Math.abs(x-q.x)<=min(90,space/2)))},
    key(q){
     if(q===' '||q==='Enter')hit(pieces.find(p=>p.ready&&p.side<2&&!p.hurt))
     else if(/^[1-5]$/.test(q))hit(pieces[+q-1])
     else return false
     return true
    },
    bot(){const next=pieces.find(q=>q.ready&&q.u>=.71);if(next)hit(next)},
    status:()=>({served,total:n,item:f.item,complete,miss,pieces:pieces.map(q=>({x:q.x,y:161,side:q.side,ready:q.ready,progress:q.u}))}),
    step,paint(t,dt,end=0){paint(t,pieces,true,end)},inspect:mode=>inspect(mode,1.4,true),finale:still?1.4:2.85}
  }
 }
}
