// One accident, one response. The act of care is the challenge. Nothing is
// awarded for rushing it, and there is no clock to beat. All artwork stays
// inside the offline gift and uses the same characters and painted subject.
export function memoryRescue(k){
 const p=k?.p,r=p?.recovery
 if(p?.edition!==2||p.mode!=='recover'||p.chosenPlay||!r||!['sender','recipient','together'].includes(r.helper))return null
 const text=s=>String(s||'').normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLowerCase()
 const memory=text(k.memory),event=text(r.event),reply=text(r.reply)
 const hero=k.prop
 if(!event||!reply||!memory||typeof hero!=='function'||event===reply)return null
 // Stale plans can survive an edit. Check each verb against an affirmative
 // excerpt again, including the words immediately before the excerpt.
 const negative=/\b(?:not|never|no|without|can't|couldn't|almost|nearly|didn't|did not|wish(?:ed)?|dreamed|pretended|imagined|planned to|going to|wanted to|refused to|if|instead of|supposed to|forgot to|sans|jamais|nunca)\b|没有|沒有|并未|從未|从未|沒能|没能|没有人|没捡|没找|没帮|没擦|没修|没包|差点|差一點|如果|以为|假如|不曾|并没有/
 function quote(part,after=0){
  if(!part||typeof confirmedMention==='function'&&!confirmedMention(memory,part,'action'))return -1
  for(let a=memory.indexOf(part,after);a!==-1;a=memory.indexOf(part,a+1)){
   const word=v=>!!v&&/[\p{Script=Latin}\p{M}\p{N}]/u.test(v)
   if(word(part[0])&&word(memory[a-1])||word(part.at(-1))&&word(memory[a+part.length]))continue
   const start=memory.slice(Math.max(0,a-62),a).split(/[.,!?;，。！？；]|\b(?:but|then|finally|until|and we)\b|但是|后来|結果|结果|最后|终于/).at(-1)
   const clause=(start+part).replace(/\b(?:not only|never forgot|couldn't stop)\b|不小心|忍不住/g,' ')
   if(!negative.test(clause))return a
  }
  return -1
 }
 const first=quote(event),second=quote(reply,first+1)
 if(first<0||second<0)return null
 const cause=r.cause,target=text(k.item||p.item)
 const ticket=target==='ticket'&&cause==='lost'&&event.match(/\b(perdí|perdiste|extravié|extraviaste|olvidé|olvidaste)\s+(?:(?:la|las|el|los|mi|mis|tu|tus|una?|unas?|unos?)\s+)?(entradas?|billetes?|boletos?|tickets?)\b/u)
 const causes={
  drop:/\b(?:drop(?:ped|ping)?|fell|fall(?:en|ing)?|slip(?:ped|ping)?|tumbled?|knocked|spilled|broke|cracked|dropped|fumbled|tombe)\b|cayó|tombé|掉|落|摔|滑|打翻|掉下|落と/,
  wind:/\b(?:wind|gust|blew|blown|blowing|flew|whisked|carried away|fluttered|breeze|swept|fly|viento|vent)\b|刮|吹|风|風|飘|飛|飞/,
  lost:/\b(?:lost|forgot|forgotten|left|misplaced|missing|vanished|couldn't find|perdu)\b|perdí|olvidé|忘|丢|丟|不见|不見|遗落|遺落|落在|找不到/,
  spill:/\b(?:spill(?:ed|ing)?|spilt|splash(?:ed)?|splat(?:tered)?|knocked over|tipped|toppled|poured|overturned|dripped)\b|derramé|cayó|renversé|洒|灑|泼|潑|溅|濺|翻|洩|倒在|弄脏/
 }
 const pre=memory.slice(Math.max(0,first-76),first).split(/[.!?;。！？；]/).at(-1)
 const post=memory.slice(first+event.length,second).split(/[.!?;。！？；]/)[0]
 const context=pre+event+post
 if(!Object.hasOwn(causes,cause)||!ticket&&!causes[cause].test(event))return null
 if(cause==='wind'&&!/\b(?:blew|blown|blowing|flew|whisked|carried|fluttered|swept|fly|took|snatched|lifted|sent|away)\b|刮|吹|飘|飛|飞|voló|envolé/.test(context))return null
 // Check the object in the incident clause, not a similar object in an
 // earlier sentence. Preserve custom painted nouns and translated names.
 const aliases={
  key:/\b(?:keys?|keyring|llaves?|clés?)\b|钥匙|鑰匙/,camera:/\b(?:camera|cámara|appareil)\b|相机|相機|照相机/,
  ticket:/\b(?:tickets?|passes?|billetes?|boletos?|entradas?)\b|票/,glasses:/\b(?:glasses|spectacles|gafas|lunettes)\b|眼镜|眼鏡/,
  letter:/\b(?:letters?|notes?|envelopes?)\b|信/,phone:/\b(?:phone|cellphone|smartphone|mobile|teléfono)\b|手机|手機/,
  coffee:/\b(?:coffee|mocha|latte|cappuccino|espresso)\b|café|咖啡|拿铁/,cup:/\b(?:cups?|mug|tea|coffee|cocoa|latte|taza|tasse|juice|water)\b|thé|café|杯|茶|咖啡|果汁|水/,
  ring:/\b(?:rings?|anillo|bague)\b|戒指|指环/,scarf:/\b(?:scarf|scarves|bufanda)\b|围巾|圍巾/,
  corn:/\bcorn\b|玉米/,chicken:/\b(?:chicken|drumstick|wing)\b|鸡腿|鸡肉|雞腿|雞肉|鸡翅/,cookie:/\b(?:cookies?|biscuits?)\b|饼干|餅乾/
 }
 const exact=(clause,value)=>{
  if(!value||/^(?:it|them|thing|something|memento|东西|它)$/.test(value))return false
  const at=clause.indexOf(value)
  if(at<0)return false
  if(/[^a-z ]/.test(value))return true
  const tail=clause.slice(at+value.length)
  return !/[a-z]/.test(clause[at-1]||'')&&!/^(?!s\b)[a-z]/.test(tail)
 }
 const namesItem=clause=>!!(aliases[target]?.test(clause)||exact(clause,target)||
  !aliases[target]&&[k.name,p.name,p.illustration?.icon?.source].some(s=>exact(clause,text(s))))
 const direct=context.match(/\b(?:dropped|spilled|spilt|left|lost|forgot|knocked over)\s+(.+?)(?=\s+(?:on|in|at|from|and|under|by|off|into|during|before|while|near|beside|behind|with)\b|[,;.!?]|$)/)?.[1]
 const referent=direct||context
 const pronoun=/\b(?:it|them)\b|它|他俩/.test(referent)
 if(!target||!namesItem(referent)&&!(pronoun&&namesItem(memory.slice(0,second))))return null
 if(cause==='spill'&&!/\b(?:tea|coffee|latte|juice|water|milk|cider|beer|wine|drink|soda|mocha|soup|lemonade|boba|cocktail|cocoa|chocolate|espresso|cappuccino|jugo|zumo|agua)\b|café|thé|咖啡|茶|饮料|飲料|果汁|水|奶|酒|汤|湯|可可|拿铁/.test(context))return null
 // Spanish ticket recoveries often carry both roles in conjugated verbs
 // and pronouns. A replacement ticket or an intention is a different event.
 let spanish=''
 if(ticket&&/\b(?:traje|trajiste|devolví|devolviste|entregué|entregaste)(?!\p{L})/u.test(reply)){
  const mine=/^(?:perdí|extravié|olvidé)$/.test(ticket[1])
  const give=reply.match(/\b(te|me) (?:(las?|los?) )?(traje|trajiste|devolví|devolviste|entregué|entregaste)(?!\p{L})/u)
  const article=(ticket[2].startsWith('entrada')?'la':'lo')+(ticket[2].endsWith('s')?'s':'')
  if(!give||give[1]!==(mine?'me':'te')||give[3].endsWith('ste')!==mine)return null
  if(give[2]?give[2]!==article:!reply.slice(give.index+give[0].length).includes(ticket[2]))return null
  const span=memory.slice(Math.max(0,first-30),second+reply.length)
  if(/\b(?:casi|nunca|jamás|quería|querías|soñé|si|sin|otra|otro|otras|otros|nueva|nuevo|distinta|distinto|repuesto|reemplazo|entrada de (?:casa|la casa|la calle))(?!\p{L})/u.test(span)||
   /\b(?:no|ni)\b/u.test(reply)||/\b(?:jamás|no|nunca) (?:me|te) (?:las?|los?) (?:traje|trajiste|devolv)/u.test(memory.slice(second)))return null
  if(Object.entries(aliases).some(([key,re])=>key!==target&&re.test(event+' '+reply)))return null
  spanish=mine?'recipient':'sender'
 }
 const parking=spanish&&memory.slice(first+event.length,second+reply.length).match(/\b(?:volví|volviste|regresé|regresaste|fui|fuiste) (?:al|a (?:mi|tu|nuestro)) (coche|auto|carro)\b/u)?.[1]
 const rescue=/\b(?:pick(?:ed|ing)?(?=.{0,28}\bup\b)|retrieved|recovered|caught|grabbed|scooped|picked up|fished|rescued|lifted|gathered|found|collected|returned|carried|handed|gave|brought|got it|ran back for|saved|recogiste|recogí|encontraste)\b|recogí|récupéré|ramassé|retrouvé|捡|撿|拾|接住|抓住|找回|找到|找到了|拿回|送回|还给|還給|递|遞|接下|取回|搶回|捞|撈|拾っ/
 const actions={
  wipe:/\b(?:wip(?:e|ed|ing)|brush(?:ed|ing)?|dust(?:ed|ing)?|dried|dry|patted|blotted|dabbed|polished|clean(?:ed)?|mopped|limpi(?:aste|abas|ar)|secaste)\b|limpié|essuyé|nettoyé|擦|抹|拭|拍掉|掸|清理|弄干|弄乾/,
  wrap:/\b(?:wrap(?:ped|ping)?|parcelled|packed it|envolviste)\b|enveloppé|envolví|包好|包起|包上|包住|裹|打包|包了/,
  mend:/\b(?:repair(?:ed)?|fix(?:ed)?|mend(?:ed)?|glued|taped|stitched|sewed|patched|put.{0,22}back together|fitted.{0,12}together|arreglaste)\b|réparé|修好|修补|缝好|补好|缝上|粘|拼回|拼好|黏|接好/
 }
 // Wiping a sleeve after a spill is different from polishing a retrieved
 // item. A wipe of the helper's hands is neither of those.
 const offItem=/\b(?:fingers?|hands?|eyes?|face|cheeks?|tears?|nose|forehead|arms?|sleeves?|shirts?|table|floor|counter)\b|眼泪|眼淚|手指|手心|脸|臉|袖子|桌子|地板/
 const offPerson=/\b(?:tears?|faces?|heads?|eyes?|cheeks?|nose|mouth|chin|brow|forehead|arms?|hands?|fingers?)\b|眼泪|眼淚|手指|手心|眼睛|鼻子|擦手|脸|臉|胳膊/
 const careSource=text(r.care?.source),act=r.care?.act
 let care='',evidence=''
 function otherObject(phrase){
  const object=phrase.split(/\b(?:with|using|in|from|off)\b/)[0]
  return !namesItem(object)&&Object.values(aliases).some(rx=>rx.test(object))
 }
 if(Object.hasOwn(actions,act)&&quote(careSource,first+1)>=0&&actions[act].test(careSource)){
  if(!offPerson.test(careSource)&&(cause==='spill'||!offItem.test(careSource)&&!otherObject(careSource))){care=act;evidence=careSource}
 }
 if(!r.care&&cause!=='spill'&&!offPerson.test(reply)&&!offItem.test(reply)&&!otherObject(reply)&&
  (/\b(?:it|them)\b|它/.test(reply)||namesItem(reply))){
  const matched=Object.keys(actions).filter(action=>actions[action].test(reply))
  if(matched.length===1){care=matched[0];evidence=reply}
 }
 if(!care&&cause==='spill'&&actions.wipe.test(reply)&&!offPerson.test(reply)){care='wipe';evidence=reply}
 if(cause==='spill'&&care!=='wipe'||!spanish&&!rescue.test(reply)&&!(care&&actions[care].test(reply)))return null
 if(cause!=='spill'&&/\b(?:tears?|feelings?|hopes?|voice|heart|patience|temper|balance|weight|race|match|game)\b|眼泪|眼淚|比赛|比賽|失去平衡/.test(event))return null
 const answer=memory.slice(second)
 if(cause!=='spill'&&(/\b(?:never|didn't|couldn't|refused to)\s+(?:give|gave|hand(?:ed)?|bring|brought|return(?:ed)?|find|found|recover(?:ed)?|catch|caught)\b|没(?:有)?(?:找回|找到|还给|還給|接住)/.test(answer)||
  otherObject(reply.split(/\band\b|,|，/)[0])&&!/\b(?:it|them)\b|它/.test(reply)))return null
 // The response may be a fragment. Use a quoted subject only when it is
 // clearly the actor. An unmarked fragment keeps the plan's checked role.
 function speaker(phrase,at,fallback){
  const prefix=memory.slice(Math.max(0,at-38),at).split(/[.!?;，。！？；,]|\b(?:and|but|then)\b|然后|接着/).at(-1)
  const subject=/^(?:i|we|you)\b|^[你我]/.test(phrase)?phrase:(prefix+' '+phrase).trim()
  if(/^(?:we|both of us|the two of us|you and i|i and you|together)\b|^(?:我们|我們|咱们|两人|我和你|你和我|一起|一块儿)/.test(subject))return 'together'
  return /^(?:you\b|你)/.test(subject)?'recipient':/^(?:i\b|我)/.test(subject)?'sender':fallback
 }
 // An explicit correction in the editor takes precedence over pronouns.
 // A separately named participant in a later action still has their turn.
 const chosen=p.chosenHelper===r.helper
 const inferred=spanish||speaker(reply,second,r.helper),helper=chosen?r.helper:inferred
 const caring=care?speaker(evidence,quote(evidence,first+1),inferred):inferred
 const careHelper=caring===inferred?helper:caring
 const careWho=careHelper==='sender'?1:0
 const duo=helper==='together',who=helper==='sender'?1:0
 const subjectEvent=(/^(?:i|you)\b|^[我你]/.test(event)?event:context).trim()
 const droppedBy=/^(?:you|your)\b|^你/.test(subjectEvent)?0:/^(?:i|my)\b|^我/.test(subjectEvent)?1:/\byour\b|你的/.test(context)?0:1
 if(!chosen&&!duo&&who===droppedBy&&/^(?:i|you)\b|^[你我](?![们們])/.test(subjectEvent)&&
  !(who?/\b(?:your|for you|to you)\b|给你|給你|你的|为你/:/\b(?:my|for me|to me)\b|给我|給我|我的|为我/).test(reply+' '+event))return null
 const owner=duo?droppedBy:1-who
 const targetText=evidence+' '+reply+' '+context
 const sleeve=cause==='spill'&&/\b(?:sleeve|sleeves|manga|manche|cuff|shirt)\b|袖|衣服/.test(targetText)
 const surface=sleeve?'sleeve':cause==='spill'?(/\bfloor\b|地板|地上/.test(targetText)?'floor':'table'):'item'
 const ground=/\b(?:snow|slush|frost|ice)\b|雪|霜/.test(memory.replace(/\bsnow globes?\b|雪花球/g,''))?'snow':/\b(?:dust|dirt|mud|soil|grit|sand|gravel)\b|沙|泥|尘|土/.test(memory)?'dust':'drops'
 const liquid=/\b(?:tea|juice|orange|soda)\b|茶|果汁/.test(referent)?'tea':/\b(?:coffee|mocha|espresso|cocoa|chocolate|latte)\b|café|咖啡|可可|巧克力/.test(referent)?'coffee':'water'
 const place=memory+' '+text(k.place)+' '+text(p.scene)
 const station=/\b(?:station|platform|subway|train|railway)\b|车站|站台|月台|火车|列车|地铁/.test(place)
 const beach=/\b(?:beach|seashore|shore|tideline|tide line|seaside|ocean)\b|海边|沙滩|海滩|海岸/.test(place)
 const bench=/\bbench\b|长椅|長椅|长凳|石凳/.test(memory)
 const cover=beach&&cause!=='spill'&&/\b(?:under|beneath|behind)\b.{0,22}\bshell\b|贝壳下|贝壳底下/.test(memory)
 const garden=/\b(?:outside|park|playground|garden|yard|backyard|cookout|barbe[cq]ue|bbq|picnic|forest|outdoors|trail|path|mountains?|snowfield)\b|花园|院子|公园|野餐|烧烤|树林|户外|雪地/.test(place)||ground==='snow'
 const market=/\b(?:at|in|through|across|by) (?:the |a |our |that )?(?:(?:christmas|winter|night|street|farmers'?|food|flower|local|holiday) )?market\b|(?:au|du|le|un) marché(?!\p{L})|\b(?:al|el|del|un) mercado\b|夜市|集市|市集|[圣聖][诞誕]市[场場]/u.test(memory)
 const festive=market&&/christmas|noël|navidad|[圣聖][诞誕]/iu.test(memory)
 const setting=parking?'car':station?'station':beach?'beach':market?'market':garden||bench?'park':'room'
 const night=p.illustration?.light==='night'||/\b(?:night|midnight|evening)\b|夜|晚上/.test(memory)
 const colorMap={red:'#d95744',blue:'#4087b2',green:'#3c9471',brown:'#a45e45',pink:'#ea8490',white:'#fff1d1',orange:'#ea853c',yellow:'#dbaf43',purple:'#846bac'}
 function tint(english,han){
  const a=memory.match(new RegExp('\\b('+Object.keys(colorMap).join('|')+')\\s+(?:[a-z]+\\s+){0,2}(?:'+english+')\\b'))
  const b=memory.match(new RegExp('([红蓝绿棕粉白橙黄紫])色?的?(?:'+han+')'))
  return a?.[1]||(b?Object.keys(colorMap)['红蓝绿棕粉白橙黄紫'.indexOf(b[1])]:'')
 }
 const benchColor=bench?tint('bench','长椅|长凳|石凳'):'',sleeveColor=sleeve?tint('sleeve|cuff|shirt','袖子|衣袖|衬衫'):''
 const clothWrap=care==='wrap'&&/\b(?:scarf|cloth|towel|napkin|handkerchief)\b|围巾|圍巾|手帕|布|毛巾|餐巾/.test(evidence)
 const paper=care==='wrap'&&/\b(?:paper|newspaper|wrapper)\b|纸|紙/.test(evidence)
 const facts={cause,care,helper,careHelper,owner:owner?'sender':'recipient',setting,surface,benchColor,sleeveColor,cover:cover?'shell':'',item:target,
  end:cause==='spill'?'wiped':duo?'together':'returned'}
 const {abs,sin,cos,PI,max,min,floor,round,hypot}=Math,clamp=(a,l=0,h=1)=>max(l,min(h,a))
 const mix=(a,b,u)=>a+(b-a)*u,smooth=t=>clamp(t)**2*(3-2*clamp(t))
 const tr=k.tr||((a,b)=>k.zh?b:a),still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const names=k.friendOf||tr(['You','Me'],['你','我']),person=duo?tr('Together','一起'):names[who]
 const name=String(k.name||p.name||tr('it','它')),display=name.toLowerCase()===target?target:name
 const noun=/^(?:the|a|our|your|my|an)\s/.test(display.toLowerCase())?display:'the '+display
 const assist=duo?tr('Help each other','一起帮忙'):tr('Play as '+person,'扮演'+person)
 const start=cover?'uncover':cause==='spill'?'wipe':'lift'
 const careStage=care==='wrap'?'fold':care
 const activeHelper=phase=>phase===careStage?careHelper:helper
 const jointLift=duo&&!care&&cause!=='wind'
 const label={
  uncover:tr('Slide the shell aside','移开贝壳'),
  lift:tr(cause==='wind'?'Pull '+noun+' down':'Lift '+noun+(jointLift?' together':bench&&cause==='lost'?' off the bench':''),
   cause==='wind'?'拉住'+name+'，向下带':(jointLift?'一起':'')+'把'+name+'拾起来'),
  wipe:tr(sleeve?'Wipe the sleeve clean':cause==='spill'?'Wipe away the spill':ground==='snow'?'Brush off the snow':ground==='dust'?'Brush off the dirt':'Wipe it clean',sleeve?'擦干净衣袖':cause==='spill'?'擦掉洒出来的部分':ground==='snow'?'拂去积雪':ground==='dust'?'掸掉泥沙':'擦干净'),
  fold:tr(paper?'Fold the paper over '+noun:'Wrap '+noun+' gently',(paper?'折起纸，':'轻轻')+'包好'+name),
  mend:tr('Slide each piece into place','把碎片拼回原位'),
  handoff:tr(duo?'Lift it together':'Return it to '+names[owner],duo?'一起把它举起来':'把它交还给'+names[owner]),
  done:tr(cause==='spill'?'All clean':duo?'Together again':'Back in hand',cause==='spill'?'擦干净了':duo?'一起找回来了':'交回手里了')
 }
 if(spanish){
  const many=ticket[2].endsWith('s')
  const article=ticket[2].startsWith('entrada')?(many?'las':'la'):(many?'los':'el')
  const object=article+' '+ticket[2]
  label.lift='Recoge '+object+(parking?' junto al '+parking:'')
  label.handoff='Entrega '+object+' a '+names[owner]
  label.done='Ya está de vuelta'
 }
 const french=!k.zh&&!spanish&&/(?:ramassé|retrouvé|récupéré|[rt]ombé|renversé|j'ai perdu|tu as perdu|marché de noël)/u.test(event+' '+reply+' '+memory)
 if(french)Object.assign(label,{
  uncover:'Écarte le coquillage',lift:cause==='wind'?'Tire vers le bas':jointLift?'Ramassez ensemble':'Ramasse l’objet',
  wipe:sleeve?'Nettoie la manche':ground==='snow'?'Enlève la neige':'Essuie les traces',
  fold:paper?'Replie le papier':'Enveloppe l’objet',mend:'Replace chaque morceau',
  handoff:duo?'Soulevez-le ensemble':'Rends-le à '+names[owner],
  done:cause==='spill'?'Tout est propre':duo?'Ensemble':'De retour en main'
 })
 const tip=label[start]+(french?(start==='wipe'?'. Frotte chaque trace.':'. Fais glisser du cercle vers la lumière.'):spanish?'. Arrastra del círculo al brillo.':tr(start==='wipe'?'. Rub across every mark.':'. Drag from the ring to the glow.','。'+(start==='wipe'?'划过每一处污迹。':'从圆圈拖到发光处。')))
 const steps=[...(cover?['uncover']:[]),...(cause==='spill'?['wipe']:['lift',...(careStage?[careStage]:[]),...(jointLift?[]:['handoff'])])]
 const gestures=cause==='spill'?tr('Rub or tap the marks. Enter wipes the next spot.','滑动或点击污迹，也能用回车键逐处擦干净。'):
  tr('Drag or tap both ends. Enter selects, arrows move.'+(care==='wipe'?' Press Enter to wipe.':''),'拖动或依次点两端，也能用回车键选择、方向键移动。'+(care==='wipe'?'按回车键擦拭。':''))
 const goal=french?((duo?'Aidez-vous':"Tu joues le rôle de "+person)+'. '+steps.map(stage=>label[stage]).join('. ')+'. '+(cause==='spill'?'Touche ou frotte les traces. Entrée les efface une à une.':'Fais glisser ou touche les deux repères. Utilise Entrée et les flèches.')):spanish?'Juegas como '+person+'. '+label.lift+'. '+label.handoff+'. Toca ambos puntos o arrastra. Pulsa Intro y usa las flechas.':tr(assist+'. '+steps.map(stage=>label[stage]).join('. ')+'. '+gestures+' Take your time.',
  assist+'。'+steps.map(stage=>label[stage]).join('。')+'。'+gestures+'不用着急。')
 const W=600,H=360
 const near=owner?1:-1
 const landing={x:300+(cause==='wind'?-near*29:near*19),y:bench&&cause==='lost'?205:cause==='wind'?139:264}
 const origin={x:300+near*120,y:180}
 const carry={x:300,y:duo?246:197}
 const palm=duo?{x:300,y:jointLift&&bench?118:139}:{x:300+near*125,y:216}
 const focus={x:300,y:204}
 const spill=cause==='spill'
 // A splash has one puddle and a few stray drops. Dust and snow cling to
 // the edges so the distinctive painted object stays visible as you clean.
 const stain=[[-68,13,6],[-55,-11,5],[-34,7,16],[-23,-10,13],[-15,5,18],[-6,17,10],[4,-4,22],[18,8,18],
  [25,-12,15],[39,-6,12],[53,15,6],[58,-24,7],[66,4,3],[80,-13,4],[-4,-29,4],[-49,22,3]]
 const frost=[[-65,-20,6],[-56,-43,9],[-43,-45,10],[-30,-44,6],[-23,-58,8],[-10,-58,11],[4,-56,7],
  [27,-34,6],[46,-42,9],[56,-44,12],[66,-41,7],[55,1,6],[56,26,7],[-50,22,8],[-35,30,4],[-11,20,5]]
 const spots=(spill?stain:frost).map(([a,b,r],j)=>({x:focus.x+a*(spill&&!sleeve?1.25:1),y:focus.y+b*(spill&&!sleeve?1.45:1),r,j}))
 function markers(phase,index,dirty){
  const flip=careWho===1?-1:1
  if(phase==='uncover')return [landing,{x:landing.x+near*118,y:landing.y-20}]
  if(phase==='lift')return [landing,jointLift?palm:{x:300,y:cause==='wind'?234:landing.y-96}]
  if(phase==='handoff')return [carry,palm]
  if(phase==='mend'){
   const sign=(index?1:-1)*flip
   return [{x:300+sign*115,y:204},{x:300+sign*29,y:204}]
  }
  if(phase==='fold'){
   const sign=(index?1:-1)*flip
   return index===2?[{x:300,y:270},{x:300,y:182}]:[{x:300+sign*126,y:204},{x:300,y:204}]
  }
  if(phase==='wipe'){
   const first=dirty[careWho===1?dirty.length-1:0]||focus
   return [first,first]
  }
  return [carry,palm]
 }
 function direction(a,b){
  return abs(b.x-a.x)>abs(b.y-a.y)?b.x<a.x?'ArrowLeft':'ArrowRight':b.y<a.y?'ArrowUp':'ArrowDown'
 }
 function make(s){
  let phase='incident',stepIndex=-1,age=0,clock=0,piece=0,dirty=[],position=null,press=null,latched=false
  let cloth=null,pressed=false,undo=null,fold=0,flake=[],nudge=0,last=null,pause=0
  const distance=(a,b)=>hypot(b.x-a.x,b.y-a.y)
  const point=(x,y)=>Number.isFinite(x)&&Number.isFinite(y)?{x:clamp(x,0,W),y:clamp(y,0,H)}:null
  function wave(){
   phase='incident';stepIndex=-1;age=clock=piece=fold=nudge=pause=0;dirty=spots.slice();flake=[]
   position=press=cloth=undo=last=null;latched=pressed=false
  }
  function guides(){
   const [a,b]=markers(phase,piece,dirty)
   return {a,b,arrow:direction(a,b)}
  }
  function enter(){
   age=piece=fold=0;position=press=cloth=undo=null;latched=pressed=false
   phase=steps[++stepIndex]||'done'
   if(phase==='done'){
    if(s.finishWave)s.finishWave()
    else s.left=0
   }
  }
  function burst(at){
   if(still)return
   for(let j=0;j<4;j++)flake.push({x:at.x,y:at.y,t:0,dx:(j-1.5)*26,dy:-36-9*j,r:3-j%2})
   if(flake.length>28)flake=flake.slice(-28)
  }
  function advance(){
   const {b}=guides()
   last=phase
   burst(b)
   pressed=latched=false;position=press=undo=null;fold=0
   if(phase==='fold'&&piece<2||phase==='mend'&&piece===0){piece++;age=0}
   else enter()
   pause=.14
  }
  function erase(q){
   if(!q||phase!=='wipe')return
   const d=pressed&&cloth?distance(cloth,q):0,n=max(1,Math.ceil(d/11))
   const count=dirty.length
   for(let j=1;j<=n;j++){
    const x=d?mix(cloth.x,q.x,j/n):q.x,y=d?mix(cloth.y,q.y,j/n):q.y
    dirty=dirty.filter(spot=>hypot(spot.x-x,spot.y-y)>34)
   }
   cloth={x:clamp(q.x,149,451),y:clamp(q.y,127,274)}
   if(dirty.length<count)burst(cloth)
   if(!dirty.length)advance()
  }
  function allowed(){return s.live!==false&&phase!=='done'&&phase!=='incident'&&pause<=0}
  function tap(x,y){
   const q=point(x,y)
   if(!q||!allowed())return
   const {a,b}=guides()
   if(phase==='wipe'){
    if(q.x<122||q.x>478||q.y<95||q.y>305){nudge=.36;return}
    pressed=false;erase(q);pressed=phase==='wipe'
    return
   }
   if(latched&&distance(q,b)<40){advance();return}
   if(distance(q,a)>43){nudge=.42;return}
   press=q;pressed=true;latched=true;position={...a};undo=null
  }
  function move(x,y){
   const q=point(x,y)
   if(!q||!allowed()||!pressed)return
   if(phase==='wipe'){erase(q);return}
   const {a,b}=guides()
   const dx=b.x-a.x,dy=b.y-a.y
   const u=clamp(((q.x-a.x)*dx+(q.y-a.y)*dy)/(dx*dx+dy*dy))
   fold=u
   const constrained=['mend','fold','uncover'].includes(phase)
   const X=mix(a.x,b.x,u),Y=mix(a.y,b.y,u)
   position={x:constrained?X:clamp(q.x,X-45,X+45),y:constrained?Y:clamp(q.y,Y-45,Y+45)}
  }
  function release(){
   if(position&&!still)undo={...position,t:0}
   pressed=latched=false;press=position=null;fold=0
  }
  function up(x,y){
   if(!pressed)return
   if(!allowed()){release();return}
   if(phase==='wipe'){move(x,y);pressed=false;return}
   const q=point(x,y)
   if(!q){release();return}
   if(distance(q,press)<12){pressed=false;fold=0;position=null;press=null;return}
   move(x,y)
   if(distance(q,guides().b)<43)advance()
   else{nudge=.38;release()}
  }
  function key(q){
   const arrow=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(q),ok=q==='Enter'||q===' '
   if(!ok&&arrow<0)return false
   if(!allowed())return true
   const {a,b,arrow:want}=guides()
   if(phase==='wipe'){
    const base=cloth||a
    const pt=ok||!cloth?a:{x:clamp(base.x+[-30,30,0,0][arrow],157,443),y:clamp(base.y+[0,0,-26,26][arrow],135,273)}
    pressed=!!cloth&&!ok;erase(pt);pressed=false
   }else if(ok&&!latched){tap(a.x,a.y);up(a.x,a.y)}
   else if(q===want&&latched){tap(b.x,b.y)}
   else nudge=.48
   return true
  }
  function step(dt){
   if(!(dt>0)||phase==='done')return
   // This is an untimed meeting. The host closes its single wave only once
   // the last deliberate action has happened. No background autowin.
   s.left=max(2,s.left||0)
   age+=dt;clock+=dt;pause=max(0,pause-dt);nudge=max(0,nudge-dt)
   flake=flake.filter(f=>(f.t+=dt)<.4)
   if(undo&&(undo.t+=dt)>.23)undo=null
   if(phase==='incident'&&age>=(still?.07:spill?1.35:cause==='lost'?.94:1.23))enter()
  }
  function bot(){
   if(!allowed()||age<.31)return
   const {a,b}=guides()
   if(phase==='wipe'){
    if(pressed)up(a.x,a.y)
    if(phase==='wipe'){tap(a.x,a.y);up(a.x,a.y);pause=.13}
    return
   }
   if(!latched){tap(a.x,a.y);return}
   const progress=smooth((age-.32)/.67)
   move(mix(a.x,b.x,progress),mix(a.y,b.y,progress))
   if(progress>=1)up(b.x,b.y)
  }
  function state(){
   const {a,b,arrow}=guides()
   const q=undo?smooth(undo.t/.23):0
   const held=position||(undo?{x:mix(undo.x,a.x,q),y:mix(undo.y,a.y,q)}:a)
   return {phase,age,clock:still?0:clock,stepIndex,piece,dirty,fold,cloth,held,latched,pressed,flake,nudge,last,a,b,arrow}
  }
  function status(){
   const {a,b,arrow}=guides()
   return {...facts,phase,acting:activeHelper(phase),step:stepIndex,actions:steps.slice(),piece,selected:latched,ready:allowed(),done:phase==='done',
    from:{x:a.x,y:a.y},to:{x:b.x,y:b.y},arrow,marks:phase==='wipe'?dirty.length:0,changed:last}
  }
  wave()
  return {wave,tap,move,up,cancel:release,key,step,bot,status,inspect,finale:still?.6:1.65,
   paint(t,dt,end=0){const q=state();render(q,end||0,s.live!==false&&phase!=='incident'&&phase!=='done')}}
 }
 function stillFrame(phase,age,piece=0){
  const dirty=phase==='done'?[]:phase==='wipe'?spots.slice(0,Math.ceil(spots.length*.69)):spots
  const [a,b]=markers(phase,piece,dirty)
  const f=phase==='handoff'?.54:phase==='fold'?.35:phase==='mend'?.2:0
  const held={x:mix(a.x,b.x,f),y:mix(a.y,b.y,f)}
  return {phase,age,clock:still?0:age,stepIndex:steps.indexOf(phase),piece,dirty,fold:f,cloth:phase==='wipe'?{x:careWho?347:256,y:225}:null,
   held,latched:f>0,pressed:f>0,flake:[],nudge:0,last:null,a,b,arrow:direction(a,b)}
 }
 function inspect(){render(stillFrame(careStage||'handoff',1.3,care==='wrap'?1:0),0,false)}
 function cameo(t,end=false){
  const q=stillFrame(end?'done':'incident',still?2:t)
  render(q,end?(still?2:t):0,false)
 }
 // Canvas tools operate in the player's 600 by 360 logical coordinate space.
 const ink='#30243e',cream='#fff4d3',gold='#ffd15f',mint='#7ae1c4',berry='#d64d61'
 const accent=i=>i?'#fbac76':'#61d7be'
 const wrapColor=clothWrap?['#367778','#5eaaa7','#9dd5bf','#e8ecc7']:['#9e5043','#df874b','#f9c178','#ffe2a9']
 let g,bg,stageReady=false
 function box(x,y,w,h,col){g.fillStyle=col;g.fillRect(round(x),round(y),round(w),round(h))}
 function line(a,col,width=2){
  g.beginPath();g.moveTo(a[0],a[1])
  for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])
  g.lineWidth=width;g.strokeStyle=col;g.stroke()
 }
 function shape(a,col,edge=null,w=2){
  g.beginPath();g.moveTo(a[0],a[1])
  for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])
  g.closePath();g.fillStyle=col;g.fill()
  if(edge){g.lineWidth=w;g.strokeStyle=edge;g.stroke()}
 }
 function oval(x,y,w,h,col,edge=null,width=2){
  g.beginPath();g.ellipse(x,y,max(.1,w),max(.1,h),0,0,PI*2)
  if(col){g.fillStyle=col;g.fill()}
  if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke()}
 }
 function panel(x,y,w,h,col,edge=ink,j=6){
  shape([x+j,y,x+w-j,y,x+w,y+j,x+w,y+h-j,x+w-j,y+h,x+j,y+h,x,y+h-j,x,y+j],col,edge,3)
 }
 function word(t,x,y,size,col,w=250){
  g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font='800 '+size+'px system-ui, sans-serif'
  g.fillText(String(t),x,y,w)
 }
 function wash(y,h,from,to){
  const fill=g.createLinearGradient(0,y,0,y+h)
  fill.addColorStop(0,from);fill.addColorStop(1,to);box(0,y,W,h,fill)
 }
 function sparkle(x,y,r,col){
  shape([x,y-r,x+r*.28,y-r*.25,x+r,y,x+r*.25,y+r*.25,x,y+r,x-r*.29,y+r*.25,x-r,y,x-r*.27,y-r*.23],col)
 }
 function stripes(x,y,w,h,col){
  for(let j=0;j<h;j+=15){
   box(x,y+j,w,1,col)
   for(let n=0;n<6;n++)box(x+w*((n*.173+j*.019)%.89),y+j+5+n%3,17+n*3,1,col)
  }
 }
 function scenery(){
  let seed=(k.arrangement||117)+1
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>8)/16777216
  function bough(x,y,size){
   for(const [a,b,r] of [[-26,5,22],[19,-2,24],[3,-17,25],[0,8,27]]){
    const u=x+a*size,v=y+b*size,w=r*size
    const snowy=ground==='snow',dark=snowy?'#4b7371':'#225447'
    oval(u,v,w,w*.84,dark,ink,2)
    oval(u,v-3,w-1,w*.7,night?'#397583':'#539752')
    oval(u-3,v-6,w*.82,w*.47,snowy?'#e1f8eb':night?'#69a18e':'#b8ce60')
    for(let j=0;j<5;j++)box(u+(random()-.5)*w*1.5,v-12+random()*8,3+random()*4,3,snowy?'#fff8ed':'#f4df7caa')
   }
  }
  function plant(x,y,size){
   g.save();g.translate(x,y);g.scale(size,size)
   for(let i=-2;i<=2;i++){
    const a=i*8.5,b=-35+abs(i)*6
    line([0,-5,a,b],ink,3)
    shape([a,b+8,a-5,b,a-4,b-8,a+1,b-11,a+7,b-4,a+6,b+1],i%2?'#73b75c':'#47956e',ink,2)
    line([a,b+4,a+1,b-5],'#c9e580',1.4)
   }
   shape([-14,-14,14,-14,10,4,-10,4],'#c5644e',ink,2.5)
   panel(-17,-18,34,7,'#eb9863',ink,2)
   box(-9,-9,5,11,'#ffd381')
   g.restore()
  }
  if(stageReady){
   g.drawImage(k.stage,0,0,W,H)
   box(0,0,W,H,'#28183724')
   wash(179,181,'#26163100','#301f4275')
  }else{
   wash(0,184,night?'#26315c':station?'#82b9ce':beach?'#58afd5':'#88cdda',night?'#bf7d94':'#ffe4a3')
   oval(445,84,27,27,night?'#ffefc3':'#fff4c8')
   for(let i=0;i<21;i++){
    const x=random()*610,y=random()*107+8,w=12+random()*61
    if(night){sparkle(x,y,2+random()*2,cream);continue}
    box(x,y,w*.76,3,'#fff4c4a8');box(x-9,y+3,w,4,'#fff4c4b0')
   }
   if(setting==='beach'){
    for(let i=0;i<4;i++){
     const x=20+i*135,y=120+i%2*3
     shape([x-40,y,x+2,y-13,x+23,y-18,x+44,y-15,x+69,y-7,x+80,y],night?'#3f477c':'#65929a')
    }
    wash(119,78,night?'#243960':'#167caa',night?'#796099':'#60ddd0')
    for(let i=0;i<230;i++)box(random()*600,121+random()*66,2+random()*19,1+random()*2,'#fcf9d47d')
    wash(183,177,'#ffe6b1','#efa263')
    for(let x=-5;x<608;x+=9){
     const y=185+8*sin(x*.021)+3*cos(x*.072)
     oval(x,y,13,6,'#fff8dc');oval(x,y-4,13,4,'#7adfd3')
    }
    for(let j=0;j<740;j++)box(random()*600,196+random()*166,random()*4+1,1+random()*1.4,j%2?'#a16f4c47':'#fff7b987')
   }else if(parking){
    for(let j=0;j<8;j++)bough(j*93-9,112+random()*10,1.1)
    wash(137,223,'#857489','#b79688')
    box(0,134,600,8,'#ffdc96');box(0,142,600,6,'#63435c')
    for(const d of [-1,1])line([300+151*d,159,300+286*d,346],'#ffe5ae',5)
    for(let i=0;i<210;i++)box(random()*600,151+random()*200,random()*6,2,'#54375535')
    // A stationary car above the handoff path. No traffic or hazards.
    oval(301,186,184,14,'#43294655')
    shape([147,164,146,121,183,111,212,78,233,73,335,73,362,83,403,114,452,123,464,139,464,164,452,170,158,170],'#46afad',ink,4)
    line([156,123,187,116,218,81,330,79],'#a1f4d7',5)
    shape([197,115,224,84,277,84,277,115],'#475980',ink,3)
    shape([289,115,289,84,332,84,352,91,384,115],'#505980',ink,3)
    for(const x of [232,314])shape([x,86,x+18,86,x,112,x-18,112],'#91d4d3',null)
    box(149,133,310,8,'#7fd4bd');box(149,155,310,11,'#277790')
    for(const x of [236,322])panel(x,123,20,6,cream,ink,2)
    line([283,119,283,156],ink,2)
    panel(144,125,17,15,'#fa726b',ink,3);panel(443,130,18,11,'#ffdf8e',ink,3)
    for(const x of [206,406]){
     oval(x,167,25,25,ink);oval(x,167,19,19,'#3b3458')
     oval(x,167,12,12,'#c9ddde',ink,2);oval(x,167,6,6,'#748aab')
    }
   }else if(setting==='park'){
    const cold=ground==='snow'
    for(let j=-1;j<8;j++)bough(j*92,128+random()*16,1.2+random()*.7)
    wash(153,207,cold?'#a5c0ca':'#568d4a',cold?'#fff9ee':'#c8d95b')
    shape([250,157,318,157,583,360,-29,360],cold?'#d4e7ee':'#dac07a')
    for(let i=0;i<1260;i++){
     const x=random()*600,y=156+random()*204
     box(x,y,2+random()*5,1+random(),i%2?'#60463929':'#fffcd873')
    }
    for(const d of [1,-1]){
     const x=d>0?44:556
     shape([x-19,178,x-12,125,x-24,91,x-2,93,x+14,127,x+23,178],'#94543c',ink,3)
     line([x-5,174,x-4,125,x-14,99],'#c07a48',6)
     bough(x,70,2.3)
     bough(x+18*d,161,.82)
    }
    for(let j=0;j<24;j++){
     const x=j%2?random()*93:600-random()*98,y=183+random()*145
     line([x-4,y-6,x,y,x+2,y-10],'#437f55',2)
     if(!cold&&j%3===0)oval(x+2,y-10,4,3,j%2?cream:'#ff9663',ink,1)
    }
   }else if(setting==='market'){
    // Stagger the rooflines so the lane reads as an open square. Only the
    // Christmas fair gets winter greens, ribbon and light strings.
    const yellow='#ffdc8d'
    if(festive)wash(0,175,night?'#302b58':'#5b7395',night?'#9d5680':'#f6c099')
    for(let i=-1;i<=10;i++){
     const x=i*61,y=40+floor(random()*44),w=58
     box(x,y,w,139,['#795568','#865365','#785f78','#797290'][(i+4)%4])
     box(x+6,y-18,7,21,ink)
     shape([x-3,y,x+12,y-16,x+45,y-16,x+w+3,y],i%2?'#55364e':'#634360',ink,2)
     for(let j=0;j<4;j++){
      const a=x+7+12*j
      box(a,y+6,8,14,ink)
      box(a+2,y+8,4,9,random()>.55?yellow:'#ac96a8')
      box(a,y+11,8,2,'#674556')
     }
    }
    wash(170,190,'#6d5665',night?'#4c4058':'#ae7980')
    for(let row=0,y=174;y<360;row++){
     const h=6+row,w=h*2+5
     for(let x=-(row%2)*w/2;x<W;x+=w){
      const lit=random()
      box(x,y,w-1,h-1,lit<.2?'#e0bb9321':lit<.7?'#ffb59217':'#26162e23')
      box(x+1,y+1,w-4,1,'#ffdeae37')
     }
     y+=h
    }
    function stall(x,bottom,width,h,base,trim){
     const u=x+width/2,y=bottom-h
     oval(u,bottom+3,width*.59,7,'#37243370')
     box(x,y,width,h,ink);box(x+4,y+3,width-8,h-6,'#864449')
     for(let i=5;i<width-3;i+=9){
      box(x+i,y+10,3,h-14,'#a35b45');box(x+i,y+8,1,h-13,'#dc9663')
     }
     const counter=bottom-h*.35
     box(x+13,y+6,width-26,h*.59,ink)
     box(x+16,y+14,width-32,h*.59-11,'#7b4546')
     for(let i=0;i<4;i++){
      const a=x+17+(width-32)*i/4
      box(a,y+17,(width-32)/4-4,h*.39,'#ed9e5a')
      box(a+2,y+17,4,h*.38,'#fff099')
     }
     for(let i=22;i<width-21;i+=9+floor(random()*5)){
      const d=7+floor(random()*13)
      box(x+i,counter-d,9,d,'#683040');box(x+i+1,counter-d+2,6,d-2,random()>.45?'#b34f4a':'#637769')
      box(x+i+2,counter-d+1,4,2,yellow)
     }
     box(x-3,counter,width+6,8,ink);box(x-1,counter+1,width+2,3,'#efa86d')
     if(festive){
      shape([x-5,y+5,u,y-width*.19,x+width+5,y+5],base,ink,3)
      line([x-7,y+5,u,y-width*.19,x+width+7,y+5],trim,6)
      box(x-5,y+6,width+10,9,'#224e4e')
      for(let i=0;i<width;i+=8){
       box(x+i,y+5+i%7,6,5,'#307164')
       box(x+i,y+10,3,4,i%3?'#ffd693':'#ff8d65')
      }
      oval(u,y,12,12,'#22604e',ink,2);oval(u,y,6,6,'#842e46')
      for(let j=0;j<6;j++)box(u+8*cos(j*PI/3)-1,y+8*sin(j*PI/3)-1,3,3,yellow)
      shape([u-8,y+5,u+8,y+13,u+8,y+5,u-8,y+13],'#ec5359')
     }else{
      const a=(width+10)/10
      for(let i=0;i<10;i++){
       const d=x-5+i*a,color=i%2?trim:base
       box(d,y,a+1,16,color)
       shape([d,y+14,d+a,y+14,d+a-2,y+21,d+2,y+21],color,ink,1)
      }
      box(x-6,y-3,width+12,4,ink)
     }
    }
    stall(200,168,115,76,'#3d7069','#f6dfab')
    stall(320,174,118,85,'#a24950','#efcd87')
    stall(-9,192,209,107,'#b64653','#ffedc1')
    stall(434,196,191,111,'#447569','#ffe2a0')
    if(festive){
     for(let j=0;j<2;j++){
      let old=[-8,22+16*j]
      for(let i=0;i<=30;i++){
       const x=i*20,y=26+14*j+sin((x+90*j)*.012)*17
       line([...old,x,y],ink,2)
       oval(x,y+5,8,8,'#ffc8603d');box(x-2,y+1,5,6,i%4===1?'#ffab67':'#fff0ab')
       old=[x,y]
      }
     }
    }
   }else if(setting==='station'){
    // One platform, with the open carriage behind the misplaced object.
    box(0,68,600,114,'#38445d');box(0,75,600,95,'#f8e8ba')
    box(0,151,600,16,'#5c9dad');box(0,158,600,4,'#276783')
    for(let n=0;n<7;n++){
     const x=4+n*89
     if(n===3){
      panel(x-10,77,92,99,'#40425b',ink)
      box(x-7,79,38,90,'#73afbb');box(x+41,79,38,90,'#73afbb')
      for(const a of [-2,46])panel(x+a,91,27,36,'#456780',ink,4)
      box(x-6,169,84,5,'#ead39c')
     }else{
      panel(x+5,91,67,43,'#324658',ink,6)
      panel(x+8,95,61,35,'#528ba4',ink,4)
      shape([x+12,127,x+34,97,x+49,97,x+26,127],'#cbf0e760')
      box(x+40,97,3,31,'#355573')
     }
    }
    for(const x of [48,531]){
     box(x-8,18,25,183,ink);box(x-4,18,16,179,'#436e78');box(x-4,18,5,179,'#8bb9ad')
     box(x-14,183,36,21,ink);box(x-10,183,28,16,'#599190')
    }
    for(let i=-1;i<8;i++)line([i*92,9,i*92+49,54,i*92+96,9],'#694857',7)
    box(0,0,600,13,ink);box(0,44,600,9,ink);box(0,48,600,3,'#ab795e')
    wash(181,179,'#917786','#e7b48b')
    box(0,186,600,12,gold)
    for(let j=0;j<40;j++)box(j*15,189,8,4,'#db9a4d')
    for(let y=207;y<360;y+=37){box(0,y,600,2,'#6334474a');box(0,y+2,600,1,'#ffecaf88')}
    for(let j=-3;j<=3;j++)line([300+j*74,198,300+j*142,360],'#53324942',2)
   }else{
    wash(0,184,night?'#392751':'#d58e78',night?'#985462':'#ffd599')
    for(let x=0;x<600;x+=29){box(x,0,3,175,'#f5ce9052');box(x+8,0,2,175,'#8c485345')}
    for(const x of [30,409]){
     panel(x,31,161,117,'#814e50',ink)
     panel(x+5,36,151,107,'#e9ae78',ink,3)
     box(x+11,41,140,95,night?'#445481':'#86c9d0')
     for(let j=0;j<7;j++){
      const h=17+floor(24*random())
      box(x+11+j*20,136-h,20,h,night?'#35405c':'#648c9a')
      for(let a=0;a<3;a++)box(x+14+j*20+5*a,145-h,3,5,cream)
     }
     box(x+80,42,5,94,'#955b54');box(x+10,82,142,5,'#97574d')
     shape([x+13,42,x+41,42,x+29,87,x+48,135,x+13,135],'#cd5f58',ink,2)
     shape([x+150,42,x+124,42,x+136,87,x+112,135,x+150,135],'#cd5f58',ink,2)
     box(x+10,84,24,6,gold);box(x+128,84,24,6,gold)
     box(x-6,143,174,9,ink);box(x-4,144,170,4,'#e18a5f')
     plant(x+116,141,.88)
    }
    for(const x of [246,354]){
     box(x-1,0,3,70,ink)
     oval(x,96,43,37,'#fff9bb32')
     oval(x,87,11,11,'#fff3b2',ink,2)
     shape([x-24,84,x-10,66,x+10,66,x+24,84],'#468780',ink,3)
     line([x-19,82,x+19,82],'#93cda4',2)
    }
    box(0,159,600,24,'#623947');box(0,163,600,4,'#b3765a')
    wash(183,177,'#985443','#dc8954')
    for(let j=0;j<7;j++){
     const y=183+j*27
     box(0,y,600,2,'#793b3f');box(0,y+2,600,2,'#ffc18188')
     for(let x=j%2?-80:0;x<602;x+=156){
      box(x,y,2,27,'#733b38')
      for(let i=0;i<6;i++)box(x+10+random()*81,y+6+random()*16,13+random()*45,1,'#7c453531')
     }
    }
   }
   if(night)box(0,0,600,360,'#25235955')
  }
  if(bench){
   const x=300,y=213,col=colorMap[benchColor]||'#c57c4b'
   oval(x,y+44,151,13,'#26173544')
   for(const d of [-1,1]){
    panel(x+d*104-6,y-60,12,101,'#445164',ink,3)
    panel(x+d*113-5,y+5,11,38,'#496079',ink,3)
   }
   for(let j=0;j<3;j++){
    const h=y-61+j*16
    panel(x-129,h,258,15,col,ink,2)
    box(x-125,h+2,250,2,'#ffffff55')
    for(const d of [-1,1])box(x+d*102,h+6,3,3,ink)
   }
   shape([169,202,431,202,444,214,444,224,156,224,156,214],col,ink,3)
   line([159,214,440,214],cream,2)
  }
 }
 function backdrop(t){
  const ctx=g,ready=!!(k.stage?.complete&&k.stage.naturalWidth)
  if(!bg||ready!==stageReady){
   stageReady=ready
   const cv=k.newCanvas?.(W,H)||(typeof document!=='undefined'&&document.createElement?.('canvas'))
   if(cv?.getContext&&cv!==ctx.canvas){
    cv.width=W;cv.height=H
    const bgCtx=cv.getContext('2d')
    if(bgCtx&&ctx!==bgCtx){g=bgCtx;scenery();g=ctx;bg=cv}
   }
  }
  if(bg){g.imageSmoothingEnabled=false;g.drawImage(bg,0,0,W,H)}
  else scenery()
  if(still)return
  if(ground==='snow')for(let j=0;j<27;j++)box((j*83+sin(t+j)*7+600)%600,(j*137+t*(7+j%4))%326,3,3,'#fff8e2db')
  if(setting==='beach'&&!stageReady)for(let j=0;j<20;j++)box((j*53+t*6)%610,129+sin(t*2+j)+j*2,10,1.5,'#fff8c7af')
 }
 const paintedDetail=expr=>(k.bits||[]).find(bit=>typeof bit.draw==='function'&&expr.test(text(bit.source))&&memory.includes(text(bit.source)))?.draw
 const clothArt=paintedDetail(/\b(?:napkin|towel|cloth|handkerchief)\b|手帕|毛巾|餐巾/)
 const shellArt=paintedDetail(/\bshell\b|贝壳/)
 function item(x,y,size,angle=0,t=0){
  g.save();hero(x,y,size,angle,t);g.restore()
 }
 function parcel(x,y,z=1){
  g.save();g.translate(x,y);g.scale(z,z)
  panel(-53,-42,106,86,wrapColor[0],ink,4)
  panel(-53,-46,106,80,wrapColor[2],ink,4)
  shape([-50,-42,-4,2,-50,30],wrapColor[1])
  shape([50,-42,4,2,50,30],wrapColor[1])
  shape([-48,-43,0,-3,48,-43],wrapColor[3],wrapColor[0],2)
  shape([-49,32,0,-9,49,32],wrapColor[2],wrapColor[0],2)
  panel(-9,-21,18,34,'#fce6ae',null,1)
  line([-6,-14,5,-14,-6,2,5,2],'#e0b16b',1.2)
  g.restore()
 }
 function object(x,y,size,angle,t,wrapped=false){
  if(wrapped)parcel(x,y,size/112)
  else item(x,y,size,angle,t)
 }
 function mitten(x,y,dir,z=1){
  g.save();g.translate(x,y);g.scale(dir*z,z)
  shape([-14,-7,-8,-7,-6,-13,-4,-16,1,-16,3,-12,2,-7,12,-7,15,-4,15,1,10,7,4,10,-13,10],cream,ink,2.5)
  line([13,-1,7,-1],'#b8776b',1.5)
  line([11,4,6,4],'#b8776b',1.5)
  panel(-20,-9,9,22,accent(dir<0),ink,2)
  g.restore()
 }
 function people(q,u,close,ui){
  const draw=k.drawPilot||(typeof pilot==='undefined'?null:pilot)
  const stage=q.phase,complete=stage==='done',incident=stage==='incident'
  const actor=activeHelper(stage),index=actor==='sender'?1:0
  const progress=duo?clamp((carry.y-q.held.y)/(carry.y-palm.y)):clamp((q.held.x-carry.x)/(palm.x-carry.x))
  for(const i of [1-index,index]){
   const d=i?1:-1,active=actor==='together'||i===index
   const travel=still||q.latched?1:incident?0:stage==='lift'&&!cover||stage==='uncover'?smooth(q.age/.5):1
   let x=300+d*182,y=254,run=false
   if(close){x=300+d*215;y=251}
   else if(active){
    x=300+d*mix(182,71,travel)
    run=travel<.95&&travel>.05
    if(!duo&&(stage==='handoff'||complete)){
     const f=complete?1:progress;x=300+d*71+near*128*f
     run=f>.05&&f<.95
    }
   }
   const same=duo&&active&&complete
   const facing=active&&!duo&&!close?near:-d
   oval(x,y+1,42,9,'#2e193e47')
   if(active&&ui){
    oval(x,y+2,37,7,null,'#39223ca6',5)
    oval(x,y+2,37,7,null,accent(i),3)
   }
   draw?.(x,y,2,run&&!still?'run':same&&!still&&u>.8?'cheer':'idle',facing,i===1)
   if(ui){
    const center=300+d*197
    panel(center-63,311,126,32,active?'#fff3c1':'#3c274c',ink,7)
    word(names[i],center,328,16,active?ink:cream,active?90:112)
    if(active)sparkle(center-49,326,7,berry)
   }
  }
 }
 function sunburst(x,y,r,t){
  for(let j=0;j<7;j++){
   const a=j*PI*2/7,d=r+(still?0:2*sin(t*3+j))
   sparkle(x+cos(a)*d,y+sin(a)*d,4+j%3,j%2?cream:gold)
  }
 }
 function hint(q){
  const {a,b,clock,latched}=q
  if(q.phase==='wipe'){
   const x=a.x,y=a.y,d=still?24:24+sin(clock*5)*2
   oval(x,y,d,d,null,'#42263fdf',3.6);oval(x,y,d,d,null,gold,2.1)
   return
  }
  const dx=b.x-a.x,dy=b.y-a.y,rad=Math.atan2(dy,dx)
  const n=max(2,floor(hypot(dx,dy)/14))
  for(let j=1;j<n;j++){
   const f=(j+(still?0:clock*1.35%1))/n
   if(f<.26||f>.76)continue
   oval(mix(a.x,b.x,f),mix(a.y,b.y,f),3.6,3.6,cream,ink,1.5)
  }
  const r=27+(still?0:sin(clock*4)*2)
  oval(b.x,b.y,r,r,'#fff6b043',ink,5)
  oval(b.x,b.y,r,r,null,latched?mint:gold,3)
  g.save();g.translate(b.x,b.y);g.rotate(rad)
  line([-11,0,10,0,2,9,10,0,2,-9],ink,8)
  line([-11,0,10,0,2,9,10,0,2,-9],latched?mint:cream,4)
  g.restore()
  if(!latched){
   const h=33+(still?0:sin(clock*3)*2)
   for(let j=0;j<4;j++){
    g.beginPath();g.arc(a.x,a.y,h,j*PI/2+.16,(j+1)*PI/2-.16)
    g.strokeStyle=ink;g.lineWidth=5.3;g.stroke();g.strokeStyle=cream;g.lineWidth=2.7;g.stroke()
   }
  }
 }
 function guide(q){
  const title=label[q.phase],hl=still?0:q.nudge
  const key=({ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓'})[q.arrow]
  panel(85,11,430,47,ink,ink,10)
  box(97,14,404,2,'#865673')
  const instruction=q.phase==='wipe'?title:q.latched?(french?'Va vers la lumière':spanish?'Ve al brillo':tr('Move to the glow','移到发光处'))+' '+key:title
  word(instruction,300,31-hl*2,18,hl?gold:cream,396)
  const n=steps.length
  for(let i=0;i<n;i++)box(300+16*(i-(n-1)/2)-5,47,10,4,i<q.stepIndex?mint:i===q.stepIndex?gold:'#85627c')
  if(q.phase==='wipe'){
   const progress=1-q.dirty.length/spots.length
   panel(205,319,190,15,ink,ink,5)
   box(212,324,176,5,'#705476');box(212,324,176*progress,5,mint)
  }else{
   const keyLabel=french?(q.pressed?'Lâche sur la lueur':q.latched?'Vers la lueur '+key:'Touche ou Entrée'):spanish?(q.pressed?'Suelta en el brillo':q.latched?'Ve al brillo '+key:'Toca o pulsa Intro'):q.pressed?tr('Release in the glow','到发光处松开'):q.latched?tr('Tap the glow or ','点亮处或按 ')+key:tr('Drag, tap or Enter','拖动、点击或回车')
   panel(219,314,162,27,'#422e4c',ink,6)
   word(keyLabel,300,328,14,cream,147)
  }
 }
 function stoneShell(x,y,t){
  oval(x,y+21,42,9,'#67384760')
  if(shellArt){shellArt(x,y,78,0,t);return}
  g.save();g.translate(x,y)
  shape([-17,16,-37,-5,-34,-15,-23,-22,-15,-19,-10,-26,0,-29,8,-25,13,-18,23,-21,31,-15,36,-4,17,16,19,23,-19,23],'#e97d66',ink,3)
  for(const d of [-26,-13,0,13,26])line([d*.26,14,d,-19+abs(d)*.33],cream,4)
  box(-14,16,29,5,'#ffc986')
  g.restore()
 }
 function incident(q){
  const t=still?2:q.age,fall=smooth((t-.12)/.85),land=fall>=1
  let x,y,rotation=0
  if(cause==='lost'){x=landing.x;y=landing.y}
  else if(cause==='wind'){
   x=mix(origin.x,landing.x,fall)+sin(fall*PI)*near*28
   y=mix(origin.y,landing.y,fall)-sin(PI*fall)*76
   rotation=sin(PI*fall)*.52
   if(!still&&fall<1)for(let j=0;j<3;j++)line([x+near*42,y+j*10,x+near*66,y+j*10-6,x+near*91,y+j*10-7],cream,2.4)
  }else{
   x=mix(origin.x,landing.x,fall)
   y=mix(origin.y,landing.y,fall**2)-27*sin(fall*PI)
   if(land&&t<1.23)y-=abs(sin((t-.97)*21))*max(0,1.23-t)*51
   rotation=fall*near*-.55
  }
  oval(x,landing.y+20,22+11*fall,6,'#44273f66')
  item(x,y,63,rotation,t)
  if(cover&&land)stoneShell(landing.x,landing.y,t)
 }
 function board(){
  panel(121,78,358,214,'#713d47',ink,12)
  panel(121,71,358,210,'#f3b573',ink,12)
  panel(128,78,344,195,'#e39760','#b3604b',8)
  stripes(135,91,330,169,'#95473430')
  for(const x of [139,461])for(const y of [91,262]){
   oval(x,y,4,4,'#85454c',ink,1)
   box(x-2,y-2,4,2,cream)
  }
 }
 function cuff(){
  g.save();g.translate(300,204);g.scale(near,1)
  const cloth=colorMap[sleeveColor]||'#79b8c0'
  shape([-82,-42,124,-61,162,-51,162,45,126,56,-85,41],cloth,ink,4)
  line([-76,-37,116,-55,144,-50],'#fff6df6b',6)
  line([-87,34,113,48,147,41],'#25193244',8)
  panel(-121,-46,47,91,cloth,ink,5)
  for(let i=0;i<7;i++)box(-115+i*5,-41,2,82,'#fff5cc5a')
  oval(-91,27,8,8,cream,ink,2)
  box(-94,26,2,3,ink);box(-90,26,2,3,ink)
  line([72,-27,94,-15,110,-23],ink+'72',3)
  g.restore()
 }
 function drops(q,pour){
  const watery=spill?liquid==='water':ground==='drops',snow=!spill&&ground==='snow'
  const edge=snow?'#6d90b1':watery?'#346d91':liquid==='tea'?'#aa572c':'#63323c'
  const fill=snow?'#edf9ff':watery?'#71d5ee':liquid==='tea'?'#ec9544':spill?'#a95b32':'#aa7242'
  const shine=snow?'#ffffff':watery?'#c0f4ff':liquid==='tea'?'#ffc06a':'#de8b4a'
  for(let layer=0;layer<2;layer++)for(const m of q.dirty){
   const size=clamp(pour*1.6-m.j*.017)
   if(!size)continue
   const radius=m.r*size+(layer?0:1.6)
   oval(m.x,m.y,radius,.79*radius,layer?fill:edge)
   if(layer&&m.j%3===0)oval(m.x-radius*.2,m.y-radius*.31,radius*.43,radius*.17,shine)
  }
 }
 function towel(x,y,t){
  const dir=careWho?-1:1
  if(clothArt)clothArt(x,y,70,-.1,t)
  else{
   g.save();g.translate(x,y);g.rotate(dir*-.16)
   panel(-32,-18,64,48,'#9bb5b0',ink,5)
   panel(-35,-26,67,46,'#fff4d5',ink,5)
   box(-32,-18,61,4,'#63c8b3');box(-33,-11,64,2,'#63c8b3')
   for(let j=0;j<6;j++)box(-26+j*10,16,5,5,'#e9d6b6')
   g.restore()
  }
  mitten(x-dir*29,y+8,dir,1.1)
  if(careHelper==='together')mitten(x+dir*29,y+8,-dir,1.1)
 }
 function wipe(q){
  const intro=q.phase==='incident',pour=still||!intro?1:clamp((q.age-.3)/.65)
  if(sleeve)cuff()
  if(spill){
   const x=300+near*107,y=119
   const rotate=intro?near*-1.1*sin(pour*PI):0
   if(!still&&intro&&pour>0&&pour<1)line([x-near*17,y+4,300+near*46,149,300,199],liquid==='water'?'#64bed7':'#bd713f',8)
   item(x,y,67,rotate,q.clock)
  }else{
   oval(300,252,83,14,'#6f404242')
   item(300,193,153,0,q.clock)
  }
  drops(q,pour)
  if(!intro)towel(q.cloth?.x??(careHelper==='together'?300:careWho?418:182),q.cloth?.y??250,q.clock)
 }
 function foldPaper(q){
  g.save();g.translate(300,204)
  oval(0,56,128,16,'#69354347')
  panel(-62,-71,124,128,wrapColor[2],ink,4)
  const sign=careWho?-1:1
  const bottom=clamp(q.piece===2?q.fold:0)
  if(!bottom)shape([-61,48,61,48,37,79,-37,79],wrapColor[2],ink,2.8)
  g.restore()
  item(300,201,104,0,q.clock)
  for(let n=0;n<2;n++){
   const d=n?sign:-sign,progress=n<q.piece?1:n===q.piece?q.fold:0
   g.save();g.translate(300,204);g.scale(d,1)
   const x=mix(140,-10,progress),height=12*sin(PI*progress)
   shape([59,-63,x,-33-height,x,33-height,59,54],wrapColor[progress>.55?2:3],ink,2.7)
   line([59,-55,x,-26-height],cream,2.5)
   if(clothWrap)line([59,-50,x,-21-height],wrapColor[1],2)
   for(let j=0;j<8;j++)box(56,-54+13*j,2,6,wrapColor[0])
   g.restore()
  }
  if(q.piece===2){
   const y=mix(283,176,bottom)
   shape([240,254,360,254,342,y,258,y],wrapColor[2],ink,3)
   line([258,y+2,342,y+2],cream,2)
  }
  if(q.pressed)mitten(q.held.x+(careWho?25:-25),q.held.y,careWho?-1:1)
 }
 function join(q){
  g.save();g.globalAlpha=.23;item(300,204,119,0,q.clock);g.restore()
  for(let j=0;j<2;j++){
   const d=(j===0?-1:1)*(careWho?-1:1)
   const amount=j<q.piece?1:j===q.piece?q.fold:0,x=300+d*(1-amount)*85
   g.save();g.translate(x,204);g.beginPath();g.moveTo(d*78,-77)
   for(const [a,b] of [[0,-77],[0,-31],[-7,-18],[3,-1],[-4,16],[6,33],[0,50],[0,77],[d*78,77]])g.lineTo(a,b)
   g.closePath();g.clip()
   item(0,0,119,0,q.clock)
   g.restore()
   if(amount<1)line([x,173,x-7,186,x+3,203,x-4,220,x+6,237],ink,2)
  }
 }
 function exchange(q,end,ui){
  const finished=q.phase==='done'
  const at=finished?palm:q.held,dx=duo?1:near
  if(!duo)mitten(palm.x+dx*20,palm.y+15,-dx,1.12)
  if(!finished&&ui)hint(q)
  if(!finished||duo)mitten(at.x-dx*22,at.y+20,dx,1.15)
  if(duo)mitten(at.x+22,at.y+20,-dx,1.15)
  oval(at.x,275,31,7,'#341f434a')
  object(at.x,at.y,73,0,q.clock,care==='wrap')
  if(finished)sunburst(at.x,at.y,48,q.clock)
 }
 function collect(q,ui){
  const coverX=landing.x+near*118,coverY=landing.y-20
  const shell=q.phase==='uncover'
  const at=shell?landing:q.held
  oval(landing.x,landing.y+19,31,6,'#36274751')
  if(!shell&&ui)hint(q)
  if(!shell&&q.latched){
   mitten(at.x+(who?28:-28),at.y+18,who?-1:1,1)
   if(duo)mitten(at.x+28,at.y+18,-1)
  }
  item(at.x,at.y,63,!q.latched&&cause==='drop'?-near*.55:0,q.clock)
  if(cover)stoneShell(shell?q.held.x:coverX,shell?q.held.y:coverY,q.clock)
  if(shell&&ui)hint(q)
 }
 function render(q,end,ui){
  g=k.rescueCtx||(typeof c==='undefined'?null:c)
  if(!g)return
  const complete=q.phase==='done',intro=q.phase==='incident'
  const close=spill||q.phase==='wipe'||q.phase==='fold'||q.phase==='mend'
  g.save();g.lineJoin='round';g.lineCap='round'
  backdrop(q.clock)
  people(q,still?1:clamp(end/1.2),close,ui)
  if(close){
   board()
   if(q.phase==='fold')foldPaper(q)
   else if(q.phase==='mend')join(q)
   else{
    wipe(q)
    if(complete)sunburst(300,191,56,q.clock)
   }
   if(ui)hint(q)
  }else if(intro)incident(q)
  else if(q.phase==='uncover'||q.phase==='lift')collect(q,ui)
  else exchange(q,end,ui)
  if(ui)guide(q)
  if(!still)for(const f of q.flake){
   const u=f.t/.4
   sparkle(f.x+f.dx*u,f.y+f.dy*u+u*u*22,5*(1-u),cream)
  }
  g.restore()
 }
 return {id:'memoryRescue',ownSet:true,noBurst:true,noRush:true,quiet:true,waves:[18],goals:[1,2,3],names:[''],tip,goal,
  facts,make,inspect,cameo}
}
