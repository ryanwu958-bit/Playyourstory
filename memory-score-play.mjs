import {memoryWorld} from './memory-world.mjs'

// Worker-only bindings for the same control interpreter. The offline
// build serializes the two exported functions into its own canvas scope.
const {PI,sin,cos,abs,floor,max,min,round}=Math
const instant=false,cap=(n,l=0,h=1)=>min(h,max(l,n)),mix=(a,b,t)=>a+(b-a)*t
const smooth=value=>{const t=cap(value);return t*t*(3-2*t)}

// Pure gameplay annotations shared with the scene reviewer. No rendering
// or mutable player state is required to inspect a generated score.
export function memoryPerformance(score,memory,confirmedMention){
 const {objects,beats}=score,{min,max}=Math
 const norm=v=>String(v).normalize('NFKC').trim().toLowerCase().replace(/\s+/gu,' ')
 // Bind surfaces and physical relationships to supplied evidence only.
 const item=i=>objects[i]?.item
 const says=(re)=>Array.from(String(memory||'').matchAll(re)).some(([word])=>confirmedMention(memory,word))
 const grill=says(/\b(?:barbecu(?:e|ed|ing)|barbeque|bbq|grill(?:ing|ed)?)\b|烧烤|燒烤|烤架/giu)
 const surface=score.backdrop==='kitchen'
 const pet=i=>['dog','cat'].includes(item(i))||/\b(?:geese|goose|goslings?)\b|鹅|鵝/iu.test(objects[i]?.source||'')
 const drink=i=>['lemonade','smoothie','boba','coffee','bottle'].includes(item(i))
 const dish=i=>/\b(?:plates?|dish(?:es)?|trays?|platters?|bowls?|saucers?|assiettes?|plats?|platos?|bandejas?|bols?|cuencos?|plateaux?)\b|[盘盤碟碗]/iu.test(objects[i]?.source||'')
 // Interactions can act directly on a person's expression or on a surface
 // of the named object. Only the local action decides its emotional cue.
 function performance(b){
  const phrase=norm(b.source),i=b.subject
  const named=norm(objects[i].source)
  const hush=/\b(?:not to (?:laugh|giggle|wake)|(?:keep|kept|keeping) a straight face|bit(?:ing)? (?:my|your|our) lips?|(?:(?:hold(?:ing)?|held) (?:back|in)|stifl\w*|suppress\w*).{0,18}(?:laugh\w*|giggles?)|tried to (?:stay|be|keep) quiet|aguantar la risa|retenir.+rire)\b|憋[着著]?笑|忍住(?:不笑|笑)|[别別]笑|保持安静|咬[着著住]?嘴唇/u.test(phrase)
  const whisper=/\b(?:whisper\w*|hushed|chuchot\w*|susurr\w*)\b|悄悄|小声|小聲|低声|低聲/u.test(phrase)
  const laugh=/\b(?:laugh\w*|giggl\w*|chuckl\w*|snicker\w*|risa[s]?|rire|riant|cracked up|snorted)\b|笑/u.test(phrase)||
   /\blost it\b/u.test(phrase)&&/\b(?:jokes?|giggl\w*|laugh\w*|funny)\b/iu.test(memory)
  const glance=/\b(?:glanced at|looked at each other|caught your eye|met your gaze)\b|看了对方|看了對方|目光|眼神|对视|對視/u.test(phrase)
  const voice=hush?'hush':whisper?'whisper':laugh?'laugh':glance?'glance':''
  const expression=!!voice&&b.who!=='alone'&&
   (b.control==='echo'||['stay','release','carry'].includes(b.control)&&
    (['heart','star'].includes(item(i))||item(i)==='memento'&&(hush||glance||/\b(?:laugh\w*|giggl\w*|smil\w*|whisper\w*|hush\w*|chuckl\w*|voice|quiet|chuchot\w*|rire|risa[s]?|cracked up|snorted|lost it|glanc\w*|wake|look\w*)\b|笑|悄悄|低[声聲]|眼神|对视|對視/u.test(named))))
  const mode=b.control!=='echo'?'':expression?'voice':
   /\b(?:piano|pianist|synthesizer|keyboards?)\b|钢琴|鋼琴|琴键|琴鍵/u.test(named)?'piano':
   item(i)==='guitar'||/\b(?:guitars?|guitarra|guitare)\b|吉他/u.test(named)?'strings':
   /\b(?:clarinets?|fl[uû]tes?|clarinette|clarinete|flauta)\b|单簧管|單簧管|黑管|笛/u.test(named)?'wind':
   /\b(?:knock\w*|tapp\w*)\b.*\b(?:wall|door|wood|floor)\b|\b(?:the wall|the door)\b|敲(?:打|了)?[墙牆门門]|隔[着著].*墙/u.test(phrase)||
   (/\b(?:knock\w*|walls?|doors?)\b|敲|[墙牆门門]/u.test(named)&&!/[鼓]|drum/u.test(phrase))?'knock':
   /\b(?:drums?|bongos?|tambor|tambour)\b|鼓/u.test(named)?'drum':
   /\b(?:sing\w*|sang|hum\w*|melody|song|music|dance[ds]?|dancing|duet|whistl\w*)\b|旋律|音符|唱|跳舞|合奏/u.test(named)?'song':'object'
  const imitate=/\b(?:echo\w*|repeat\w*|cop(?:y|ied)\w*|imitat\w*|repet\w*|imit[ée]\w*)\b|模仿|照着|照著|重[复複]/u.test(phrase)
  const wall=mode==='knock'&&says(/\bwalls?\b|墙|牆/giu)
  const flute=mode==='wind'&&/fl[uû]|笛/u.test(named)
  return {voice,expression,mode,imitate,wall,flute}
 }
 const carried=new Map()
 // A plate that just caught the food carries it into the next action.
 for(const [j,b] of beats.entries()){
  if(b.target<0||b.effect!=='meet'&&!(b.effect==='settle'&&dish(b.target)))continue
  const plate=dish(b.subject)?b.subject:dish(b.target)?b.target:-1
  if(plate<0)continue
  const food=b.subject===plate?b.target:b.subject
  for(const next of beats.slice(j+1)){
   if([next.subject,next.target].includes(food))break
   if([next.subject,next.target].includes(plate))carried.set(next,{plate,food})
  }
 }
 // A target can be a passenger or a landmark. Resolve the role once per
 // beat so a direct preview, a replay and a live gesture all agree.
 const relationships=new Map(),loot=new Map(),toasted=new Set(),portions=new Map()
 const food=i=>/^(?:pizza|chicken|bread|sandwich|burger|cake|tart|pancake|waffle|macaron|cookie|donut|croissant|bun|steak|fish|egg|hotdog|dumpling|chocolate|corn|skewer|shrimp)$/u.test(item(i))
 for(const [idx,b] of beats.entries()){
  const {subject:i,target:j,source}=b
  const circuit=pet(i)&&b.curve==='loop'&&b.from===b.to&&b.effect==='leave'
  const chasing=/\b(?:chas(?:ed|ing|es)|ran after|followed) (?:after )?(?:me|us|you)\b|\b(?:me|nos|te) persigui[oó]|\b(?:me |nous |m['’]a )poursuiv|追(?:着|著|赶|趕)?[我你]/iu.test(source)
  const runner=chasing&&b.who==='together'&&/\b(?:me|moi)\b|追(?:着|著|赶|趕)?我(?![们們])/iu.test(source)?'sender':b.who
  const snatch=pet(i)&&!circuit&&j>=0&&b.effect==='leave'&&
   /\b(?:stole|stolen|steal\w*|snatch\w*|swiped|grabbed|took|carri\w*|with|con|avec)\b|\b(?:rob[oó]|agarr[oó]|llev[oó]|vol[ée]|attrap[ée]|emport[ée])|叼|拿走|偷|抢|搶|帶着|带着/iu.test(source)
  for(const [animal,theft] of loot)if(i===theft.target||j===theft.target)loot.delete(animal)
  const drop=b.effect==='spill'&&!drink(i)&&item(i)!=='cup'&&
   /\b(?:drop(?:s|ped|ping)?|fell|fall\w*|slipp?ed|tumbled)\b|\b(?:cay[oó]|ca[eí]r|tomb[ée]|gliss[ée])|掉|落|摔|滑/iu.test(source)
  const scorchWords=/\b(?:burnt|burned|scorched|charred|blackened)\b|\b(?:br[ûu]l[ée]|quem[aóé])|[烤煎烧燒炒]糊|焦了|[烤煎烧燒炒]焦/iu
  const negative=/\b(?:not|never|wasn['’]t|almost|nearly|didn['’]t|without|pas|jamais|sans|no|sin|casi)\b|[没沒未]|差[点點]/iu
  // The writer may first describe the burn when eating the flipped food.
  // Require a local, affirmative reference to this exact ingredient.
  const late=/\b(?:left|kept)\b.{1,35}\b(?:on|in|over|under)\b.{0,42}\btoo long\b|烤(?:了)?太久|煎(?:了)?太久/iu
  const denied=part=>negative.test(part)&&(scorchWords.test(part)||/\b(?:burn|scorch|char|blacken)\b|糊|焦/iu.test(part))
  const overcooked=food(i)&&(b.control==='steady'||b.control==='stay'||b.effect==='hide')&&late.test(source)&&!negative.test(source)&&
   (grill||surface||beats.slice(0,idx).some(q=>q.subject===i&&q.effect==='spin')||scorchWords.test(memory)||
    /\b(?:oven|skillet|stove|griddle|pan|grill|heat|burner)\b|烤|煎|锅|鍋|炉|爐/iu.test(source))&&
   !String(memory||'').split(/[,.!?;，。！？；]/u).some(denied)
  // A later cooking action owns the burn. A description of the burnt
  // result must not blacken the first flip before it has happened.
  const char=overcooked||(b.effect==='spin'||b.control==='steady'||b.control==='stay')&&food(i)&&(scorchWords.test(source)&&!negative.test(source)||
   !beats.slice(idx+1).some(q=>q.subject===i&&(q.control==='steady'||q.control==='stay')&&(late.test(q.source)||scorchWords.test(q.source)))&&
   String(memory||'').split(/[,.!?;，。！？；]/u).some(phrase=>{
    if(negative.test(phrase)||!scorchWords.test(phrase))return false
    const at=phrase.search(scorchWords),near=norm(phrase.slice(max(0,at-12),at+32))
    return near.includes(norm(objects[i].source))&&confirmedMention(memory,phrase.trim())
   }))
  const bite=food(i)&&b.effect==='leave'&&/\b(?:ate|eat\w*|bit|devoured|shared a bite)\b|吃|咬|\b(?:mang[ée]|com[ií])/iu.test(source)
  const split=b.effect==='scatter'&&food(i)&&/\b(?:split|cut|broke|divided|halv\w*|separat\w*|slic\w*|tore)\b|\b(?:coup[ée]|partag[ée]|divis[ée]|cass[ée]|cort[oóé]|part[ií]|divid[ií]|repart[ií])|掰|分|切|撕/iu.test(source)
  const basket=item(i)==='ball'&&item(j)==='cup'&&b.effect==='meet'&&
   /\b(?:in|into|inside|landed)\b|[进進入]/iu.test(source)
  const search=b.effect==='hide'&&/\b(?:lost|misplaced|search\w*|looking for|looked for)\b|\b(?:perd[uíi]|busc[aoó]|cherch[éea])|[丢丟]|寻找|找不到/iu.test(source)
  const info={...performance(b),circuit,chasing,runner,snatch,drop,char,bite,split,basket,search,cargo:loot.has(i)?beats.indexOf(loot.get(i)):undefined,burned:toasted.has(i),portion:portions.get(i)}
  // Read physical relationships from this action only. A scarf tied to
  // luggage, for example, must not suddenly appear on the other person.
  info.attach=j>=0&&/\b(?:tied|wrapped|fastened|pinned|attached|knotted|noué|attaché|atado|atada|até|sujeté)\b|绑|綁|系在|挂在|掛在/iu.test(source)
  // Clothes only end up on a person when the action actually dresses
  // them. A recovered scarf can still be destined for a suitcase.
  if(j<0&&b.who!=='alone'&&['scarf','blanket','hat','glasses','headphones','mitten'].includes(item(i))){
   const words=/\b(?:wrapp\w*|wore|wear\w*|drap\w*|put (?:it )?on|put .+ on|around (?:you|me|my|your)|enroul\w*|envolv\w*|puse|puso)\b|披|戴|围上|圍上|裹|系上|繫上/iu
   const held=/\b(?:cuddl\w*|hugg\w*|clutch\w*|held.+close)\b|抱[着著紧緊住]/iu
   const evidence=source||''
   if(words.test(evidence)||held.test(evidence)){
    info.wear=held.test(evidence)?'hold':item(i)
    const onMe=/\b(?:me|my|moi|mon|ma|mi)\b|(?:给|給|帮|幫|在|替)我|我[的]?脖/iu.test(evidence)
    const onYou=/\b(?:you|your|toi|ton|ta|tu)\b|(?:给|給|帮|幫|在|替)你|你[的]?脖/iu.test(evidence)
    const also=/\b(?:around us|both of us|our shoulders)\b|我们俩|我們倆|一起裹/iu.test(evidence)
    const self=info.wear==='hold'||/\b(?:wore|wear\w*)\b/iu.test(evidence)
    const wrapped=/\b(?:around|over|on|alrededor de|autour de|sur) (me|my|you|your|moi|mon|ma|toi|ton|ta|tu)\b|(?:给|給|帮|幫|在|替)(我|你)/iu.exec(evidence)
    const explicit=wrapped&&(/^(?:me|my|moi|mon|ma|我)$/iu.test(wrapped[1]||wrapped[2])?'sender':'recipient')
    info.wearer=also?'together':self?b.who:explicit||(onMe?'sender':onYou?'recipient':b.who==='sender'?'recipient':'sender')
   }
  }
  info.onTop=j>=0&&b.effect==='meet'&&/\b(?:put|plac\w*|set|balanc\w*|stack\w*|laid)\b.+\b(?:on|onto|atop)\b|放在.+上|戴在|叠在/iu.test(source)
  info.conceal=j>=0&&b.effect==='hide'&&!search&&
   /\b(?:under\w*|behind|beneath|sous|derrière|debajo|detrás|bajo)\b|下面|底下|后面|後面|躲在/iu.test(source)
  info.under=info.conceal&&/\b(?:under\w*|beneath|sous|debajo|bajo)\b|下面|底下/iu.test(source)
  info.couch=info.conceal&&/\b(?:sofas?|sofás?|couch(?:es)?|canapés?|sillones?|benches?|beds?|tables?)\b|沙发|沙發|长椅|長椅|床|桌/iu.test(objects[j].source)
  info.sofa=info.couch&&/\b(?:sofas?|sofás?|couch(?:es)?|canapés?|sillones?)\b|沙发|沙發/iu.test(objects[j].source)
  if(b.who!=='alone'&&b.control==='stay'&&(item(i)==='umbrella'||item(j)==='umbrella'&&
   /\b(?:rain\w*|drip\w*|drizzl\w*|pouring|lluvia|pluie)\b|雨/iu.test(objects[i].source+' '+source))){
   info.canopy=item(i)==='umbrella'?i:j
   info.clearing=/\b(?:stopped|passed|cleared|let up|ended|cess[ée]|dej[oó])\b|雨[渐漸慢]*停|停[了下]|放晴/iu.test(source)
  }
  info.clean=b.control==='uncover'&&/\b(?:wip\w*|clean\w*|scrub\w*|wash\w*|essuy\w*|limpi\w*)\b|擦|洗干净|洗乾淨/iu.test(source)
  info.hinge=b.effect==='reveal'&&/\b(?:open\w*|unlock\w*|abr[ií]\w*|ouvr\w*)\b|打开|打開|开门|開門/iu.test(source)&&
   /\b(?:door|porte|puerta)\b|门|門/iu.test(objects[j>=0?j:i].source)
  // A repair can act on a previous placement. Keep the support in
  // frame when the displaced item is being straightened or fastened.
  if(/\b(?:fix\w*|repair\w*|straighten\w*|reattach\w*)\b|修好|扶正/iu.test(source)&&j>=0){
   const last=beats.slice(0,idx).findLast(q=>q.subject===i&&q.target>=0&&q.target!==j)
   if(last&&relationships.get(last)?.onTop)info.support=last.target
  }
  if(info.clean){
   const spill=beats.slice(0,idx).findLast(q=>q.effect==='spill')
   info.stain=spill?.subject??(drink(j)?j:-1)
   info.cloth=j!==info.stain?j:-1
  }
  if(b.control==='trace'&&['heart','moon','star'].includes(item(i))&&
   /\b(?:draw\w*|drew|trac\w*|paint\w*|doodl\w*|sketch\w*|dessin\w*|dibuj\w*)\b|画|畫|绘|繪|描/iu.test(source)){
   info.shape=item(i)
   info.canvas=/\b(?:on|onto) it\b|在上面/iu.test(source)&&idx>0?beats[idx-1].subject:j
  }
  if(snatch)loot.set(i,b)
  if(char)toasted.add(i)
  if(split){
   const next=beats[idx+1]
   const reply=next?.subject===i?next.source:''
   const evidence=source+' '+reply
   const unequal=/\b(?:unequal\w*|uneven\w*|larger|smaller|bigger|biggest|plus (?:grosse?|grande?|petite?)|m[aá]s grande|desiguales?)\b|不一|一大一小|大[块塊份]|小[块塊份]/iu.test(evidence)
   const bigLeft=!/\b(?:(?:for|to) you|para ti|te di|pour toi|te donne)\b|t['’]ai donn|[给給]你/iu.test(evidence)
   info.share=unequal?(bigLeft?.64:.36):.5
   if(/\b(?:half|piece|slice|part|portion|moiti[eé]|mitad|trozo|parte)\b|一半|[块塊份]/iu.test(reply)){
    const small=/\b(?:smaller|plus petite?|menor)\b|小[块塊份]/iu.test(reply)
    portions.set(i,{share:info.share,left:small?!bigLeft:bigLeft})
   }
  }
  info.carried=carried.get(b)
  const plateNamed=/\b(?:plates?|platters?|bowls?|dishes|dish|trays?|assiettes?|platos?|bandejas?|bols?|cuencos?|plateaux?)\b|[盘盤碟碗]/iu.test(source)
  info.fetch=snatch&&info.carried?.plate===j&&!plateNamed
  info.loaded=snatch&&info.carried?.plate===j&&plateNamed
  if(pet(i)&&b.effect==='leave'&&idx>0){
   const audience=new Set(beats.slice(0,idx).map(q=>q.who))
   info.duet=audience.has('together')||audience.has('sender')&&audience.has('recipient')
  }
  const next=beats[idx+1]
  if(search&&j<0&&next?.control==='uncover'&&next.subject===i&&next.target>=0){
   info.foundUnder=next.target
   info.hidingSide=next.to
  }
  info.grill=grill
  info.surface=surface
  info.dish=dish(i)
  info.targetDish=dish(j)
  if(food(i)&&!split){
   const stealing=/\b(?:snuck|stole|steal\w*|sneak\w*|swip\w*|nicked|pilfered|sneaked|rob[aó]\w*)\b|偷|拿走|顺走|順走/iu
   const saved=/\b(?:saved|saving|set aside|kept aside|reserved|left.{0,19}for (?:me|you)|guard[ée]|r[ée]serv[ée])\b|留[给給下了着著]|留下|专门留|專門留/iu.test(source)
   const placement=['settle','meet','give'].includes(b.effect)&&['carry','trace','steady'].includes(b.control)
   info.saved=placement&&saved&&b.who!=='alone'
   info.plated=placement&&dish(j)
   info.pilfered=b.effect==='leave'&&!bite&&b.who!=='alone'&&stealing.test(source)
   info.forgotten=overcooked&&b.effect==='hide'
   info.serving=(info.saved||info.plated||info.pilfered||info.forgotten||bite)&&b.control!=='echo'
   if(info.serving){
    info.freshChar=overcooked||scorchWords.test(source)&&!negative.test(source)
   }
  }
  info.pour=b.effect==='meet'&&item(j)==='cup'&&(drink(i)||/\b(?:pour\w*|vers[ée]\w*|vert\w*)\b|倒入|倒进|倒進/iu.test(source))
  info.stir=b.control==='trace'&&[i,j].some(id=>item(id)==='cup'||drink(id))&&/\bstir\w*\b|remu\w*|搅|攪/iu.test(source)
  info.topping=b.control==='release'&&item(j)==='cup'&&/\b(?:marshmallows?|chocolate|sugar|ice cubes?|berries|mint|cinnamon)\b|棉花糖|冰块|冰塊|巧克力/iu.test(objects[i].source)
  if(info.pour||info.stir||info.topping){
   const drinkId=info.topping?j:info.stir&&item(j)==='cup'?j:i
   const prior=beats.slice(0,idx).findLast(q=>q.subject===drinkId&&relationships.get(q).pour)
   info.vesselIndex=info.pour?j:prior?.target??drinkId
   info.contents=drinkId
   const topping=beats.slice(0,idx).findLast(q=>q.target===drinkId&&relationships.get(q).topping)
   if(topping){info.garnish=topping.subject;info.portions=topping.count}
   info.beverage=info.stir||info.topping||info.pour&&b.control==='steady'
   info.cocoa=/\b(?:chocolate|cocoa|coffee|cacao|espresso|latte)\b|巧克力|咖啡/iu.test(objects[drinkId]?.source)
  }
  info.recover=b.control==='steady'&&j>=0&&/\b(?:magnets?|scoops?|nets?|tongs?|claws?|pliers?)\b|磁铁|磁鐵|渔网|漁網|夹子|夾子/iu.test(objects[j].source)
  info.drain=drop&&j>=0&&/\b(?:drains?|grates?|sewers?)\b|下水道|排水沟|排水溝/iu.test(objects[j].source)
  if(info.recover){
   info.magnet=/\b(?:magnet[se]?|aimants?|im[aá]n)\b|磁铁|磁鐵/iu.test(objects[j].source)
   const fall=beats.slice(0,idx).findLast(q=>q.subject===i&&relationships.get(q).drain)
   if(fall)info.drainIndex=fall.target
  }
  const furniture=/\b(?:sofas?|couch(?:es)?|armchairs?|desks?|cabinet[s]?|dressers?|pianos?|wardrobes?|mattresses?|canapés?|sofás?)\b|沙发|沙發|衣柜|衣櫃|钢琴|鋼琴|床垫|床墊/iu.test(objects[i].source)
  if(furniture&&j>=0&&['trace','steady','carry'].includes(b.control)){
   info.staircase=/\b(?:stairs?|staircases?|steps?|flights?|escaleras?|escaliers?)\b|楼梯|樓梯|台阶|臺階/iu.test(objects[j].source)
   info.doorway=/\b(?:door(?:way)?s?|doors? ?frames?|puertas?|portes?)\b|门|門/iu.test(objects[j].source)
   if(info.staircase||info.doorway){
    info.sofaLoad=/\b(?:sofas?|couch(?:es)?|canapés?|sofás?)\b|沙发|沙發/iu.test(objects[i].source)
    info.carriers=b.who==='alone'?beats.slice(0,idx).findLast(q=>q.subject===i)?.who:b.who
    info.stuck=info.doorway&&/\b(?:stuck|wedged|jammed|trapped|atascad[oa]|bloqu[ée])\b|卡住|卡在/iu.test(source)
   }
  }
  if(info.expression&&idx){
   const previous=beats[idx-1]
   if(relationships.get(previous).drop&&previous.subject!==b.target)info.dropped=previous.subject
  }
  info.delay=b.control==='stay'&&['plane','train','bus'].includes(item(i))&&/\b(?:delay\w*|wait\w*|late|retard\w*|retras\w*)\b|延误|误点|晚点|誤點|延誤|等/iu.test(source)
  const seated=/\b(?:sat|sit\w*|perched|rested|assis\w*|sentad\w*)\b|坐|歇[脚腳]/iu
  if(item(i)==='suitcase'&&b.control==='stay'&&seated.test(source))info.seat=i
  if(info.expression&&item(j)==='suitcase'&&beats.slice(0,idx).some(q=>q.subject===j&&seated.test(q.source)))info.seat=j
  if(info.expression||info.delay)info.seat??=relationships.get(beats[idx-1])?.seat
  if(info.seat>=0){
   const sitting=beats.slice(0,idx+1).findLast(q=>q.subject===info.seat&&seated.test(q.source))
   info.seatedTogether=sitting?.who==='together'
   info.singular=info.seatedTogether&&!/\b(?:suitcases|maletas|valises|bags|cases|two|both)\b|两[只个件]|兩[隻個件]/iu.test(objects[info.seat].source+' '+sitting.source)
  }
  info.reactionTarget=j>=0&&item(j)==='memento'&&/\b(?:giggl\w*|laugh\w*|whisper\w*|jokes?|quiet|held in|hush\w*|glanc\w*|lips?)\b|笑|悄悄|目光|眼神|对方|對方/iu.test(objects[j].source)
  relationships.set(b,info)
 }
 const pictures=new Map()
 return beats.map((b,index)=>{
  const info=relationships.get(b),next=beats[index+1],drawing=relationships.get(next)
  if(info.shape&&info.canvas>=0)pictures.set(info.canvas,b.subject)
  else if(drawing?.shape&&b.subject===next.subject&&['carry','steady'].includes(b.control)&&
   (b.source.length<=12||next.source.includes(b.source))){
   info.prepare=drawing.shape
   info.canvas=drawing.canvas
  }
  if(info.shape||info.prepare)info.ceramic=item(info.canvas)==='cup'
  if(info.imitate&&b.control==='echo'&&info.mode==='object'){
   const call=beats.slice(0,index).findLast(q=>q.subject===b.subject&&q.control==='echo')
   const original=relationships.get(call)
   if(original?.mode==='voice'&&b.who!=='alone'){
    info.voice=original.voice;info.expression=true;info.mode='voice'
   }
  }
  info.decorated=pictures.get(b.subject)
  return info
 })
}

// The director writes a score of interactions. Every prop, route, role and
// outcome below belongs to that score. No game number selects a handler.
// Serialized into the hosted and offline players alongside the art helpers.
export function playMemoryScore(card,k){
 const {objects,beats,tone}=k.p.score
 const tr=k.tr||((en,zh)=>k.zh?zh:en)
 const quiet=tone==='tender',gentle=tone!=='playful'
 const ink='#2f1a37',paper='#fff7e5',gold='#ffcd59',mint='#6cf0cf'
 const norm=v=>String(v).normalize('NFKC').trim().toLowerCase().replace(/\s+/gu,' ')
 // A delayed or rejected painting must never hide a second playable prop.
 const sprites=objects.map((obj,i)=>{
  if(k.rehearsal)return null
  if(!i)return k.prop
  const own=obj.rows?drawMemento(obj.rows):makeSceneInk(obj.item,obj.color,false).prop
  const part=k.cast?.props?.find(q=>norm(q.name)===norm(obj.name))
  return part?.draw?function(x,y,size,r,t){
   // The unready version of a cast prop is transparent. The player supplies
   // a local drawing until that exact picture has decoded.
   if(part.ready&&!part.ready())return own(x,y,size,r,t)
   return part.draw(x,y,size,r,t)
  }:own
 })
 const item=i=>objects[i]?.item
 const wings=objects.map(obj=>obj.item==='chicken'&&/\b(?:wings?|alitas?|ailes?)\b|鸡翅|雞翅/iu.test(obj.source))
 const acts=memoryPerformance(k.p.score,k.memory,k.mention||confirmedMention)
 const newWorld=()=>memoryWorld(k.p.score,acts,k.arrangement||0)
 const kinds=newWorld().kinds
 const relationships=new Map(beats.map((b,i)=>[b,acts[i]]))
 const {grill,surface}=acts[0]
 const custom=objects.map(o=>k.cast?.props?.find(q=>norm(q.name)===norm(o.name)))
 // The primary painter is already bound to k.prop. cast.props contains
 // supporting actors only. Never add another body to a full painted pet
 // or replace an artist's dish with the fallback ceramic drawing.
 const illustrated=i=>!i?!!k.paintedMain:!!custom[i]?.draw&&(!custom[i].ready||custom[i].ready())
 const vessel=objects.map((o,i)=>{
  if(item(i)!=='memento'||!beats.some((b,j)=>b.subject===i&&acts[j].dish||b.target===i&&acts[j].targetDish))return ''
  if(/\b(?:bowls?|bols?|cuencos?)\b|碗/iu.test(o.source))return 'bowl'
  if(/\b(?:trays?|bandejas?|plateaux?)\b/iu.test(o.source))return 'tray'
  return 'plate'
 })
 const total=beats.reduce((n,b)=>n+b.count,0)
 const directions=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown']
 const arrows=['←','↑','→','↓']
 const startKey=q=>q==='Enter'||q===' '
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
 const lerp=(a,b,u)=>({x:mix(a.x,b.x,u),y:mix(a.y,b.y,u)})
 const arrow=(a,b)=>abs(b.x-a.x)>abs(b.y-a.y)?b.x>a.x?2:0:b.y>a.y?3:1
 const num=v=>Number.isFinite(v)?v:0
 const pace=v=>({relaxed:.83,steady:1,brisk:1.15})[v]||1
 const curveSteps=52
 // Each contact lives on a point of the subject, including the actors'
 // mouths for a call and response. Map from left to right for D-pads.
 function contacts(b){
  const {mode,seat}=relationships.get(b)
  const coords=seat>=0?[205,144,300,112,395,144]:mode==='voice'||mode==='song'?[198,185,300,134,402,185]:
   mode==='strings'?[228,181,320,181,412,181]:
   mode==='drum'?[200,187,300,149,400,187]:
   mode==='piano'?[204,211,300,211,396,211]:
   mode==='wind'?[198,180,300,180,402,180]:
   mode==='knock'?[198,219,300,135,402,219]:
   [226,194,300,135,374,194]
  return [0,2,4].map(i=>({x:coords[i],y:coords[i+1]}))
 }
 // Re-sample the director's route by distance. A diagonal across the screen
 // needs the same precision as a short turn, even on coalesced touch moves.
 function routeFor(b,index,repeat){
  const {circuit,shape,expression,ceramic,prepare,wear,wearer,hidingSide,stir,topping,seat,delay,pour,staircase,doorway}=relationships.get(b)
  let seed=31*index+17*(circuit?0:repeat)+1
  for(const ch of b.source)seed=(Math.imul(31,seed)+ch.codePointAt(0))>>>0
  const side=seed%2?1:-1,shift=((seed>>>3)%33)-16
  const points={left:{x:136,y:210+shift},right:{x:464,y:210-shift},
   top:{x:300+shift,y:96},bottom:{x:300-shift,y:259},center:{x:300,y:180}}
  const phase=({top:-.5,right:0,bottom:.5,left:1,center:1}[b.from])*PI
  const lap=a=>({x:300+181*cos(phase+a*side),y:212+53*sin(phase+a*side)})
  // For drawing verbs the actual contour becomes the playable route. Keep
  // the star's ten corners as exact checkpoints, including the last tip.
  function sketch(u){
   const a=2*PI*u
   if((shape||prepare)==='heart')return {x:300+104*sin(a)**3,y:173-5*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))}
   if((shape||prepare)==='moon'){
    const arc=u<=.5?u*2:2-u*2
    return {x:328-(u<=.5?107:51)*sin(PI*arc),y:180-83*cos(PI*arc)}
   }
   const tip=n=>{
    const angle=PI*n/5,r=n%2?43:91
    return {x:300+r*sin(angle),y:182-r*cos(angle)}
   }
   const n=floor(u*10)
   return lerp(tip(n),tip(n+1),u*10-n)
  }
  function outline(u){
   const p=sketch(u)
   return ceramic?{x:300+(p.x-300)*.77,y:188+(p.y-180)*.77}:p
  }
  const speaker=b.who==='recipient'?1:-1,dialogue=expression&&b.control!=='echo'
  const wrapping=wear==='scarf'&&b.control==='trace'
  const sign=wearer==='sender'?1:-1
  const wind=a=>({x:300+sign*(-47+92*cos(a)),y:226+23*sin(a)})
  const knot=wear==='scarf'&&b.control==='carry'
  const onFire=kinds[index]==='heat'&&b.control==='release'
  const tea=angle=>({x:300+78*sin(angle),y:168-31*cos(angle)})
  const waiting=b.control==='stay'&&(delay||seat>=0)
  const serving=pour&&b.control==='steady'
  const stairSign=b.from==='right'||b.to==='left'?-1:1
  const ascending=b.from!=='top'&&b.to!=='bottom'
  const start=shape?outline(0):circuit?lap(0):wrapping?wind(0):knot?{x:300+sign*120,y:207}:
   staircase?{x:300-stairSign*132,y:ascending?221:153}:doorway?{x:300-stairSign*132,y:217}:
   waiting?delay?{x:300,y:118}:{x:b.who==='recipient'?438:162,y:239}:stir?tea(0):serving?{x:b.who==='recipient'?449:151,y:146}:
   onFire?{x:repeat?300:267,y:193}:dialogue?{x:300+speaker*91,y:184}:prepare?{x:b.from==='right'?460:140,y:205}:points[b.from]
  const end=shape||circuit||wrapping||waiting||stir||dialogue&&b.control==='stay'?start:knot?{x:300-sign*58,y:203}:
   staircase?{x:300+stairSign*132,y:ascending?153:221}:doorway?{x:300,y:205}:
   topping?{x:300,y:165}:serving?{x:300+(b.who==='recipient'?81:-81),y:99}:
   onFire?{x:300,y:190}:dialogue?{x:300-speaker*91,y:184}:prepare?outline(0):points[b.to]
  const dx=end.x-start.x,dy=end.y-start.y,len=Math.hypot(dx,dy)
  const vertical=abs(dx)<abs(dy),bend=vertical?1:-1
  const raw=[start],ds=[0]
  for(let n=1;n<=curveSteps;n++){
   const u=n/curveSteps,w=sin(PI*u),a=PI*u*2
   let {x,y}=lerp(start,end,u)
   if(shape){
    const p=outline(u)
    x=p.x;y=p.y
   }else if(staircase||doorway){
    y-=(staircase?3:13)*w
   }else if(stir){
    const q=tea(a*side);x=q.x;y=q.y
   }else if(serving){
    y-=9*w
   }else if(onFire){
    x+=32*sin(a);y-=85*w
   }else if(knot){
    y+=25*w+15*sin(a)
   }else if(circuit||wrapping){
    const p=wrapping?wind(a):lap(a)
    x=p.x;y=p.y
   }else if(!len&&b.control==='stay'){
    x=start.x;y=start.y
   }else if(!len){
    const target=points[b.from==='left'?'right':b.from==='right'?'left':side>0?'right':'left']
    x=mix(x,target.x,.72*w*w)
    y=mix(y,180,w)+66*sin(a)*side
   }else if(b.curve==='loop'){
    const q=.29*sin(a)
    x+=-dy/len*side*62*w+dx*q
    y+=dx/len*side*62*w+dy*q
   }else{
    const swing=b.curve==='wave'?sin(2*a)*39*side:
     b.curve==='zigzag'?2/PI*Math.asin(sin(1.5*a))*54*side:
     b.curve==='arc'?bend*76*w:0
    x+=-dy/len*swing
    y+=dx/len*swing
   }
   const q=n===curveSteps?end:{x:cap(x,98,502),y:cap(y,88,270)}
   ds.push(ds.at(-1)+dist(q,raw.at(-1)));raw.push(q)
  }
  const length=ds.at(-1)
  function at(u){
   const d=cap(u)*length
   let lo=0,hi=curveSteps
   while(hi-lo>1){const m=(lo+hi)>>1;if(ds[m]<d)lo=m;else hi=m}
   return lerp(raw[lo],raw[hi],(d-ds[lo])/(ds[hi]-ds[lo]||1))
  }
  const steps=shape==='star'?10:shape?12:cap(Math.ceil(length/56),3,9)
  const trail=Array.from({length:steps+1},(_,j)=>shape==='star'?outline(j/steps):at(j/steps))
  // Echo is tied to the path and the wording. Replaying a gift repeats
  // the same phrase, even when the score is shared with another device.
  const sequence=[]
  for(let j=0;j<b.count;j++){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   const n=(seed>>>8)%3
   sequence.push(n===sequence.at(-1)?(n+1)%3:n)
  }
  const nodes=contacts(b)
  const stash=hidingSide?{x:cap(points[hidingSide].x,147,453),y:cap(points[hidingSide].y,134,234)}:null
  return {at,length,steps,trail,sequence,nodes,start,end,side,stash}
 }
 const paths=beats.map((b,i)=>Array.from({length:b.count},(_,j)=>routeFor(b,i,j)))
 for(const [i,b] of beats.entries()){
  if(b.control!=='echo'||!relationships.get(b).imitate)continue
  const call=beats.slice(0,i).findLastIndex(q=>q.control==='echo'&&q.subject===b.subject&&q.count===b.count)
  if(call>=0)paths[i][0].sequence=[...paths[call][0].sequence]
 }
 // A physical cover slides aside as the player searches. A tool used to
 // look for something, or a pet in the scene, must never become its cover.
 const hasCover=b=>b.control==='uncover'&&!relationships.get(b).clean&&b.target>=0&&(
  ['backpack','suitcase','blanket','book','scarf','hat','map','letter','gift','umbrella','mitten','shoes','shell'].includes(item(b.target))||
  item(b.target)==='memento'&&/\b(?:bags?|rucksacks?|coats?|sheet|quilt|pillow|lid|box|basket|napkin|towel|jacket|cushion|cover|rug|paper|blanket|poster|valise|sac|mochila|maleta|(?:sea)?shells?|coquillages?|conchas?)\b|书包|書包|背包|毯子|被子|外套|毛巾|盖子|蓋子|箱子|枕头|枕頭|贝壳|貝殼/iu.test(objects[b.target].source))
 const cues={
  carry:tr('Drag to the marked spot','拖到标记处'),
  intercept:tr('Tap the target when it lights up','标记亮起时点一下'),
  trace:tr('Trace the dotted path in order','沿着光点依次描画'),
  steady:tr('Hold and follow the moving light','按住跟随移动的光点'),
  release:tr('Hold to aim. Release on the check mark.','按住瞄准，出现对勾时松开'),
  uncover:tr('Rub away the mist','擦开薄雾'),
  echo:tr('Tap the same spots in order','按顺序点刚才亮起的地方'),
  stay:tr('Hold the light a little longer','轻轻按住光点')
 }
 const echoCues={
  strings:tr('Tap the frets in order','依次点亮琴格'),
  piano:tr('Play the same keys','弹出相同的琴键'),
  wind:tr('Press the same keys','按顺序按下管键'),
  drum:tr('Drum the same pattern','照着刚才的节奏敲鼓'),
  knock:tr('Knock in the same order','照着刚才的顺序敲一遍'),
  voice:tr('Tap where each sound came from','依次点声音发出的地方'),
  song:tr('Tap the same beats','跟着刚才的节拍点'),
  object:cues.echo
 }
 const physicalCues={
  catch:tr('Slide under the fall · drag or use ← →','滑动接住，或按 ← → 移动'),
  snatch:tr('Watch the getaway','看它跑走了'),
  stealth:tr('Hold to sneak, let go when they look','按住靠近，回头时松开'),
  uncover:tr('Slide the cover away, then pull it out','滑开遮挡，再拉出物品'),
  sear:tr('Hold to cook, release in the gold band','按住加热，到金色区域松开'),
  wrap:tr('Bring the scarf to the shoulders','把围巾拉到肩上')
 }
 const searing=(b,kind)=>kind==='heat'&&!quiet&&['steady','stay'].includes(b.control)
 const cueFor=b=>{
  const {mode,voice,expression,clean,stir,topping,pour,delay,seat,recover}=relationships.get(b)
  const kind=kinds[beats.indexOf(b)]
  if(['catch','snatch','stealth'].includes(kind))return physicalCues[kind]
  if(searing(b,kind))return physicalCues.sear
  if(kind==='search'&&hasCover(b))return physicalCues.uncover
  if(kind==='wrap'&&item(b.subject)==='scarf'&&b.control==='carry')return physicalCues.wrap
  if(mode)return echoCues[mode]
  if(stir)return tr('Move the spoon around the rim','沿杯口转动勺子')
  if(topping)return tr('Hold to aim into the cup, release on the check','按住瞄准杯口，出现对勾时松开')
  if(pour&&b.control==='steady')return tr('Hold and follow the pour','按住，跟着水流移动')
  if(delay)return tr('Hold and wait together','按住，一起等待')
  if(seat>=0&&!expression)return tr('Hold the suitcase to sit together','按住行李箱，一起坐下')
  if(recover)return tr('Hold and guide the tool back up','按住工具，沿光点往上拉')
  if(expression&&b.control==='stay')return voice==='hush'?tr('Hold to stifle a giggle','按住，憋住笑'):tr('Hold the glow by the cheek','按住脸颊旁的光')
  if(clean)return tr('Wipe across each mark','左右擦干净每处污渍')
  return cues[b.control]
 }
 const actionFor=b=>{
  if(kinds[beats.indexOf(b)]!=='snatch')return b.action
  const name=objects[b.subject].name
  const generic=/\b(?:dog|puppy|pup|kitten|cat|goose|gosling|rabbit|bunny)$/iu.test(name)&&
   !/^(?:the|our|my|your|his|her|a|an) /iu.test(name)
  return tr('Watch '+(generic?'the ':'')+name+' get away','看'+name+'跑开了')
 }
 const chapterTips=beats.map(b=>kinds[beats.indexOf(b)]==='snatch'?actionFor(b):b.action+' · '+cueFor(b))
 const keyboard=tr('Use the arrows shown, or Enter for a tap or hold. Press Enter again to release.','跟随箭头键操作，回车键可点击或按住，再按一次松开。')
 const goal=beats.map((b,j)=>(j+1)+'. '+chapterTips[j]).join('   ')+'  '+keyboard
 const tip=chapterTips[0]
 const settleTime=b=>instant?.33:b.effect==='leave'||b.effect==='spill'?1.28:1.08
 const brushCells=Array.from({length:35},(_,i)=>({x:((i%7)-3)*17,y:(floor(i/7)-2)*19,i}))
 // Open corners keep both the actual receiver and the approaching object
 // legible. Shape changes as well as color when the timing window opens.
 function focusMark(pos,ready,t,distance){
  const {x,y}=pos
  const span=round((ready?31:29)+(instant||quiet?0:1.5*sin(t*3.1)))
  const color=ready?mint:quiet?paper:gold
  c.save();c.globalAlpha*=ready?.72:.47
  glow(x,y,ready?53:41,color);c.restore()
  for(const a of [-1,1])for(const b of [-1,1]){
   const u=round(x+span*a),v=round(y+span*b)
   for(const [width,col] of [[6,ink],[3,color]]){
    line(u-10*a,v,u-3*a,v,col,width)
    line(u-3*a,v,u,v-3*b,col,width)
    line(u,v-3*b,u,v-10*b,col,width)
   }
  }
  if(!ready&&distance>54){
   // A diamond marks the actual center of an unoccupied destination.
   poly(ink,x,y-8,x+7,y,x,y+8,x-7,y)
   poly(color,x,y-5,x+4,y,x,y+5,x-4,y)
  }
 }
 function readyCheck(target,subject){
  // Keep the timing cue outside the props, including on a vertical catch.
  const {x,y}=target
  const below=y<111,dy=below?47:-47
  const X=dist({x,y:y+dy},subject)>42?x:x+(subject.x>x?-48:48)
  const Y=X===x?y+dy:y
  for(const [width,col] of [[8,ink],[4,mint]]){
   line(X-9,Y,X-3,Y+6,col,width);line(X-3,Y+6,X+9,Y-7,col,width)
  }
 }
 function progressUnder(pos,y,w,u){
  if(u<=0)return
  const x=round(pos.x-w/2)
  rect(x-2,y-2,w+4,9,ink,4)
  rect(x,y,w,5,'#714c65',2)
  rect(x,y,max(2,w*cap(u)),5,mint,2)
 }
 // The preview demonstrates finger placement with a small pixel cursor,
 // visually distinct from the waypoints the player must actually follow.
 const pointer=['   ##','  #ww#','  #ww#','  #ww###','  #ww#ww##','  #ww#ww#w##',
  '###ww#ww#w#w#','#ww#wffffffw#',' #wwfffffffw#','  #wwffffffw#','   #wwffffw#',
  '    #wwwww#','    #######','    #ggggg#','    #######']
 function cursor(x,y){
  const px=round(x+4),py=round(y+6)
  for(let j=0;j<pointer.length;j++)for(let i=0;i<pointer[j].length;i++){
   const mark=pointer[j][i]
   if(mark!==' ')rect(px+i*2,py+j*2,2,2,mark==='#'?ink:mark==='w'?paper:mark==='g'?gold:'#efc699')
  }
 }
 function crockery(i,pos,size,r){
  const [hi,mid,lo]=scenePigment[objects[i].color]||scenePigment.blue
  const bowl=vessel[i]==='bowl',tray=vessel[i]==='tray'
  c.save();c.translate(pos.x,pos.y);c.rotate(r);c.scale(size/100,size/100)
  if(tray){
   rect(-50,-20,100,41,ink,8);rect(-47,-17,94,35,lo,7)
   rect(-47,-18,94,29,mid,5);rect(-42,-13,84,20,ink,4)
   rect(-40,-10,80,15,hi,3);rect(-39,-9,75,2,paper)
  }else{
   const y=bowl?-12:-2
   if(bowl){
    oval(0,7,40,24,ink);oval(0,5,37,22,lo)
    oval(-3,4,32,21,mid);oval(-23,8,5,10,hi)
   }else{
    oval(0,6,45,16,ink);oval(0,5,42,14,lo)
   }
   for(const [x,dy,w,h,col] of [[0,0,50,19,ink],[0,-1,47,16,mid],[0,-3,44,14,hi],
    [0,-4,40,12,paper],[0,-3,34,10,lo],[0,-1,31,8,bowl?mid:hi],[-1,1,27,6,bowl?lo:paper]]){
    oval(x,y+dy,w,h,col)
   }
   rect(-35,y+5,9,2,paper,1);rect(26,y+5,6,2,paper,1)
  }
  c.restore()
 }
 // The small stamp supplies the exact face. Add a body, alternating paws,
 // springy hind legs and a counterbalancing tail to the running silhouette.
 function animalBody(i,pos,size,t,r,direction){
  const cat=item(i)==='cat',other=direction||1
  const [hi,mid,lo]=scenePigment[objects[i].color]||scenePigment.brown
  const beat=instant||quiet?0:t*(direction?15:4)
  const swing=direction?sin(beat):0,lift=direction?abs(swing)*4:0
  const tail=cat?23:10
  c.save();c.translate(pos.x,pos.y);c.rotate(r);c.scale(other*size/100,size/100)
  const rump=-22,feet=43,back=17-lift
  for(const [w,col] of [[12,ink],[7,mid]]){
   line(rump,back,-43,back-9,col,w)
   line(-43,back-9,-51,back-16-tail*.46,col,w)
   line(-51,back-16-tail*.46,-47+sin(beat)*4,back-16-tail,col,w)
  }
  dot(-47+sin(beat)*4,back-16-tail,3,hi)
  const legs=near=>{
   for(const j of [-1,1]){
    const x=j===1?12:-24
    const stride=(near?1:-1)*swing*j
    const px=x+(near?0:8)+stride*11,py=feet-8*max(0,-stride)-lift
    line(x,back+5,px,py-5,ink,15);line(x,back+5,px,py-5,near?mid:lo,10)
    oval(px+2,py-3,9,6,ink);oval(px+2,py-4,6,4,paper)
    rect(px+3,py-4,1,4,'#b18c88')
   }
  }
  legs(false)
  oval(-7,back,34,18,ink);oval(-7,back,31,15,lo)
  oval(-9,back-3,28,12,mid);oval(-20,back-7,9,5,hi)
  legs(true)
  oval(7,back+1,15,12,paper)
  sprites[i](13,-8-lift,cat?70:78,.04*swing,t)
  c.restore()
 }
 // A wing has a joint, two narrow bones and a tapered tip. Keep this
 // silhouette as it turns on the grill and changes hands.
 function wing(i,p,size,r){
  const natural=['brown','yellow','red'].includes(objects[i].color)
  const [hi,mid,lo]=natural?['#ffbd55','#db662a','#8a3930']:scenePigment[objects[i].color]||scenePigment.brown
  c.save();c.translate(p.x,p.y);c.rotate(r);c.scale(size/94,size/94)
  for(const dy of [-5,5]){
   line(-30,dy-5,-43,dy-14,ink,10)
   line(-30,dy-5,-43,dy-14,paper,4)
  }
  poly(ink,-40,-11,-30,-20,-18,-18,1,-5,8,-3,17,-11,36,-26,44,-28,47,-22,40,-4,26,14,14,22,-3,24,-20,17,-38,1)
  poly(lo,-36,-10,-28,-16,-19,-14,0,-1,8,1,22,-10,42,-23,35,-6,24,10,11,19,-4,20,-21,12,-34,1)
  poly(mid,-36,-9,-28,-16,-19,-13,1,0,9,1,22,-10,38,-18,26,0,15,11,0,15,-14,12,-31,1)
  poly(hi,-31,-10,-27,-13,-21,-12,-5,-2,-13,-1,-23,-4)
  poly(hi,6,6,15,1,26,-10,34,-14,21,0,10,9)
  line(0,13,5,3,lo,3)
  for(const [x,y] of [[-25,-4],[-12,7],[11,13],[25,-3],[-5,4]]){
   rect(x,y,4,3,lo,1);rect(x-2,y-2,3,2,hi,1)
  }
  rect(-25,-11,6,3,'#fff4a9');rect(19,-5,5,3,'#fff4a9')
  c.restore()
 }
 function hotcake(p,size,angle,heat){
  c.save();c.translate(p.x,p.y);c.rotate(angle);c.scale(size/87,size/87)
  const burnt=cap((heat-.67)*5)
  oval(0,5,44,23,ink);oval(0,6,40,19,'#96452b');oval(0,6,36,16,'#f3933f')
  oval(0,-2,44,23,ink);oval(0,-2,40,19,'#ffce72')
  oval(1,-3,36,15,'#ea8b3a')
  for(let j=0;j<15;j++){
   const x=sin(j*2.45)*(j%3===0?30:19),y=-3+cos(j*2.45)*(j%3===0?12:8)
   rect(x,y,3+j%4,2.5,j%2?'#ad552d':'#ffbd51',1)
  }
  c.save();c.globalAlpha*=cap(heat*1.3)
  oval(0,-2,36,16,'#7e2e37a1')
  for(let j=0;j<11;j++){
   const a=2.4*j,x=sin(a)*23,y=-2+cos(a)*9
   oval(x,y,7+j%3,3,'#9d432b')
  }
  c.restore()
  if(burnt){
   c.globalAlpha*=burnt
   oval(1,-3,33,14,'#361933')
   for(let j=0;j<19;j++){
    const a=2.4*j,x=sin(a)*(j%3===0?14:29),y=-3+cos(a)*(j%3===0?6:11)
    rect(x-5,y-3,9,6,j%3===0?'#68322f':'#24152a',2)
    rect(x,y-3,3,2,'#a25037')
   }
   line(-31,16,-6,20,'#542232',4);line(7,19,27,15,'#652c3a',3)
  }
  c.restore()
 }
 function prop(i,pos,size,t,r=0,alpha=1,direction=0){
  if(i<0||size<1||alpha<=0)return
  c.save();c.globalAlpha*=cap(alpha)
  const local=!illustrated(i)
  if(local&&vessel[i])crockery(i,pos,size,r)
  else if(local&&wings[i])wing(i,pos,size,r)
  else if(local&&(item(i)==='cat'||item(i)==='dog'))animalBody(i,pos,size,t,r,direction)
  else (local&&typeof memoryReturningProp==='function'&&memoryReturningProp(k,i)||sprites[i])(pos.x,pos.y,size,r,t)
  c.restore()
 }
 // A pen touches the pictured surface. Keep the actual user-drawn path
 // for the finished image instead of swapping in an unrelated sprite.
 function nib(p,angle,alpha=1){
  c.save();c.translate(round(p.x),round(p.y));c.rotate(angle)
  c.globalAlpha*=alpha
  poly(ink,-2,2,2,-14,9,-22,62,-22,66,-16,66,-5,60,1,10,1)
  poly('#d69058',1,-1,9,-16,16,-3)
  poly('#ffe49b',3,-4,9,-16,13,-10)
  rect(14,-18,44,16,'#ac4f47');rect(14,-17,44,9,'#e8824d')
  rect(17,-17,37,4,'#ffcc70')
  rect(50,-18,7,16,ink);rect(52,-18,3,15,paper)
  rect(57,-17,5,12,'#d95b68',2)
  line(0,0,4,-5,ink,4)
  c.restore()
 }
 function artwork(b,path,value,t,finish=0,stroke){
  const {canvas,ceramic,prepare}=relationships.get(b)
  const glaze=canvas>=0&&!illustrated(canvas)&&typeof memoryReturningProp==='function'&&memoryReturningProp(k,canvas)?.color||objects[canvas]?.color
  const [accent,pigment,shade]=scenePigment[glaze]||scenePigment.brown
  if(ceramic){
   // A close-up of the rounded front. Contact shadow, rim reflections
   // and inset handle put the drawing on the glaze rather than in mid-air.
   if(!surface){
    for(const x of [102,464]){
     rect(x,308,33,52,ink);rect(x+5,309,23,52,'#975048')
     rect(x+6,316,8,44,'#c17552')
    }
    rect(79,262,442,53,ink,6);rect(83,266,434,12,'#ffc083')
    rect(83,278,434,32,'#b95e48');rect(84,287,432,3,'#90443c')
    for(let i=0;i<8;i++)rect(100+51*i,269,29+(i%3)*6,3,'#ed9860')
   }
   oval(313,274,145,17,'#23132673')
   oval(300,269,152,18,ink);oval(300,267,146,15,accent)
   oval(300,267,127,12,paper);oval(300,266,123,9,'#54304b87')
   oval(423,166,63,68,ink);oval(423,166,57,62,shade)
   oval(423,162,54,55,pigment);oval(419,165,37,39,ink)
   oval(420,165,32,34,'#745267')
   line(431,114,449,122,accent,6)
   rect(183,79,234,192,ink,43)
   rect(183,79,234,93,ink)
   rect(190,78,220,187,shade,37);rect(190,78,220,85,shade)
   rect(190,79,207,177,pigment,33);rect(190,79,207,100,pigment)
   rect(197,103,11,93,accent,3);rect(197,204,11,16,accent,4)
   rect(199,108,3,55,paper)
   rect(382,124,5,87,accent+'75',3)
   oval(300,82,117,25,ink);oval(300,82,110,20,accent)
   oval(300,81,103,15,shade);oval(300,82,100,12,'#543044')
   oval(300,86,94,9,'#bd7658');oval(300,87,89,7,'#734136')
   oval(247,84,19,2,'#e3b67a')
   rect(211,94,24,4,paper,2)
  }else if(canvas>=0){
   oval(300,276,106,13,'#3718386b')
   piece(b,canvas,{x:300,y:180},239,t)
  }
  if(prepare||!value&&!(stroke?.length>1))return
  const color=item(canvas)==='chocolate'?'#f3bf75':scenePigment[objects[b.subject].color]?.[1]||gold
  const n=relationships.get(b).shape==='star'?10:curveSteps
  const hand=stroke?.length>1
  // Preserve the player's own line, with all its uneven corners. Key
  // presses and the introduction use the stepped contour instead.
  const count=hand?stroke.length-1:Math.ceil(n*value)
  const node=j=>hand?stroke[j]:n===10?path.trail[j]:path.at(j/n)
  for(const [w,col,dy] of [[9,ink,0],[5.5,color,0],[1.3,paper,-1.5]]){
   c.beginPath()
   const first=node(0)
   c.moveTo(first.x,first.y+dy)
   for(let j=1;j<=count;j++){
    const p=hand?node(j):lerp(node(j-1),node(j),cap(value*n-j+1))
    c.lineTo(p.x,p.y+dy)
   }
   if(hand&&finish)c.lineTo(first.x,first.y+dy)
   c.lineWidth=w;c.lineJoin='round';c.strokeStyle=col;c.stroke()
  }
  if(finish&&!instant&&!quiet){
   const p=path.at(finish)
   glow(p.x,p.y,46,accent)
  }
 }
 function drawArrow(pos,q,col){
  const {x,y}=pos
  c.save();c.translate(x,y);c.rotate(PI*(1+q/2))
  for(const [width,color] of [[8,ink],[4,col]]){
   line(-8,0,7,0,color,width);line(0,-7,7,0,color,width);line(0,7,7,0,color,width)
  }
  c.restore()
 }
 // Foreground surfaces are aligned to the hands and the action, including
 // when the background painter has been skipped.
 function support(b,t,offset=null){
  if(grill){
   const x=offset?.x??(b.effect==='leave'?158:300)
   c.save();c.translate(x,227)
   if(offset?.scale)c.scale(offset.scale,offset.scale)
   else if(b.effect==='leave')c.scale(.74,.74)
   oval(0,65,89,12,'#2d163963')
   for(const d of [-1,1]){
    line(18*d,17,49*d,63,ink,9);line(18*d,17,49*d,63,'#a8b4bd',4)
    dot(49*d,63,10,ink);dot(49*d,63,6,'#756379');dot(49*d,63,2.5,paper)
   }
   rect(-38,44,76,6,ink,2)
   for(let j=0;j<12;j++){
    const w=78-33*(j/12)**2
    rect(-w,j*3,w*2,4,ink)
    rect(-w+5,j*3,w*2-10,3,j<4?'#d34b46':'#952f47')
   }
   rect(-55,13,26,4,'#fb8463');rect(-55,17,14,3,'#fb8463')
   oval(0,0,87,21,ink);oval(0,-3,82,17,'#687083');oval(0,-3,77,14,'#40243a')
   for(let j=0;j<17;j++){
    const xx=(j%9-4)*15,yy=floor(j/9)*8-7
    rect(xx-5,yy-3,11,7,sin(t*4+j*3)>.4?'#f69744':'#c7443c',2)
    rect(xx-3,yy-3,5,3,gold,1)
   }
   for(let j=-6;j<=6;j++){
    const r=14*(1-.014*j*j)
    line(j*11+4,-5-r,j*11-4,-4+r,ink,4)
    line(j*11+4,-6-r,j*11-4,-5+r,'#c4a5a7',2)
   }
   for(let i=0;i<4;i++){
    const u=(t*.44+i*.24)%1
    c.save();c.globalAlpha*=.38*(1-u)
    for(let j=0;j<4;j++)rect(-43+i*27+round(6*sin(i+t*2+j*.6)),-22-u*52-j*5,4,6,paper)
    c.restore()
   }
   c.restore()
  }else if(surface){
   rect(87,268,426,96,ink,4)
   rect(92,275,416,88,'#a45846')
   for(let j=0;j<12;j++)rect(100+j*35,277,4,83,'#783e41')
   rect(77,263,446,27,ink,6)
   rect(81,266,438,19,'#bd6948',4)
   rect(81,266,438,8,'#f1b777',3)
   rect(88,268,418,2,'#ffdb9c')
   for(let j=0;j<9;j++)for(let i=0;i<4;i++)rect(99+j*9,265+i*9,9,9,(i+j)%2?'#d14e5a':'#fff1cb')
  }
 }
 const shelter=b=>b.target<0&&item(b.subject)==='umbrella'&&b.who!=='alone'&&['meet','give','settle','lift'].includes(b.effect)
 const giverRight=b=>b.from==='right'||b.from!=='left'&&b.to==='left'
 // The avatar's face remains the player's own, even in close-up. Animate
 // its arms in the coordinate system of the character spriter.
 function portrait(x,y,z,sign,other,mood,amount,t){
  const hush=mood==='hush',laugh=mood==='laugh'
  const wave=instant||quiet?0:sin(t*(laugh?15:8)+(other?0:1.2))
  const st=uniformFor(d,other)
  const skin=['#ffd1a6','#fabb84','#dc9462','#b6704d','#8a5342','#ffe3c9','#eba873','#683b34'][st.tone]
  const bounce=amount*(laugh?2.1:hush?.68:.29)*wave
  c.save();c.translate(round(x),round(y));c.scale(sign*z,z)
  c.rotate(.052*amount*(laugh?1:-1)+.01*bounce)
  const folded=hush||mood==='whisper'
  const l=amount>.36&&(laugh||hush)
  pilot(0,bounce,1,l?'heave':'grip',1,other)
  c.translate(0,bounce)
  // Bent elbows and a raised hand at the lips read differently from the
  // open palms and lifted shoulders of an unrestrained laugh.
  for(const side of [1,-1]){
   const front=side===-1
   const high=front&&folded
   const from=side*6,elbow=side*10+2
   const up=high?amount:0
   const X=mix(side*10+(front?3:2),hush?3:8,up)
   const Y=mix(-10-amount*(laugh?9:3),-30,up)
   const by=-14-amount*(high?6:laugh?3:0)
   for(const [col,w] of [[ink,6],['#69415d',4]]){
    line(from,-22,elbow,by,col,w);line(elbow,by,X,Y,col,w)
   }
   line(X+(elbow-X)*.21,Y+(by-Y)*.21,X,Y,paper,5)
   rect(round(X)-3,round(Y)-3,7,7,ink,2)
   rect(round(X)-2,round(Y)-2,5,5,skin,1)
   if(high&&amount>.68)for(let i=0;i<3;i++){
    rect(round(X)+1,round(Y)-2+i*1.5,3,1.6,ink)
    rect(round(X),round(Y)-2+i*1.5,3,1,skin)
   }
  }
  c.restore()
 }
 function breath(p,dir,size,alpha,t,soft){
  if(alpha<=0)return
  c.save();c.translate(round(p.x),round(p.y));c.scale(size*dir,size)
  c.globalAlpha*=cap(alpha)
  for(let j=0;j<3;j++){
   const r=soft?2:4,x=9+j*9+(instant?0:2*sin(7*t+j))
   const a=5+j*(soft?1.5:4)
   for(const [color,w] of [[ink,r+2],[soft?paper:gold,r]]){
    line(x,-a,x+a*.33,-a*.4,color,w)
    line(x+a*.33,-a*.4,x+a*.33,a*.4,color,w)
    line(x+a*.33,a*.4,x,a,color,w)
   }
  }
  c.restore()
 }
 function onLuggage(b,x,z,sign,seat,t,voice,amount){
  const swing=quiet||instant?0:sin(t*3+sign)
  const single=relationships.get(b).singular
  if(single){
   if(sign===1){
    oval(300,289,143,12,'#23142755')
    c.save();c.translate(300,245);c.scale(illustrated(seat)?1.91:2.76,1)
    piece(b,seat,{x:0,y:0},112,t)
    c.restore()
   }
  }else{
   oval(x,289,57,9,'#23142755')
   piece(b,seat,{x,y:245},109,t)
  }
  // Feet hang in front of the suitcase. Keep the coat, scarf, head
  // and gestures from the exact same personalized avatar as before.
  rect(x-26,188,52,33,ink,10)
  rect(x-21,190,42,26,'#534775',7)
  for(const d of [-1,1]){
   const X=x+15*d,Y=251+d*3*swing
   line(X,185,X+3*sign,Y-6,ink,20)
   line(X,185,X+3*sign,Y-6,'#534775',14)
   line(X-3,193,X-2,Y-12,'#8480a8',4)
   rect(X-11+7*sign,Y-11,29,18,ink,4)
   rect(X-8+7*sign,Y-8,23,10,'#9b5942',3)
   rect(X-8+7*sign,Y,23,4,paper,2)
  }
  c.save();c.beginPath();c.rect(x-103,44,206,157);c.clip()
  if(voice)portrait(x,224,z,sign,sign===1,voice,amount,t)
  else pilot(x,224,z,'idle',sign,sign===1)
  c.restore()
 }
 function conversation(b,t,on,strength,finish=0){
  const {voice,mode,seat,singular}=relationships.get(b)
  const duet=mode==='song'
  const active=b.who==='recipient'?2:0
  for(const n of [0,2]){
   const sign=1-n,x=300-sign*(seat>=0?singular?87:138:156-finish*29),y=seat>=0?224:280
   const respond=on===n||on===1||finish>0
   const emphasis=respond?max(strength,finish):n===active?.21:0
   const performing=duet&&emphasis>.22
   const z=seat>=0?2.47:3.08
   const high=instant||quiet?0:performing?6*abs(sin(6*t)):0
   if(!(seat>=0))oval(x,y+2,48,10,'#38152e56')
   if(respond)glow(x,y-111,115,voice==='whisper'?'#bff5ff':'#ffcd61')
   const talker=b.who==='together'||n===active||b.control==='echo'&&respond
   if(seat>=0)onLuggage(b,x,z,sign,seat,t,voice,emphasis)
   else if(voice&&talker)portrait(x,y,z,sign,n===0,voice,max(voice==='hush'?.43:.07,emphasis),t)
   else pilot(x,y-high,z,performing?'lift':'idle',sign,n===0)
   if(voice!=='hush'&&voice!=='glance'&&respond&&talker){
    const energy=instant?1:cap(strength+.51*finish)
    breath({x:x+sign*35,y:y-z*30-high},sign,1.13,energy,t,voice==='whisper'||quiet)
   }
  }
 }
 function cast(b,t,u,success,wide=false){
  const {circuit,split,bite,voice}=relationships.get(b)
  if(b.who==='alone'||circuit)return
  for(const i of [0,1]){
   const actor=i===1?'sender':'recipient'
   if(b.who!=='together'&&b.who!==actor&&!split&&!['give','meet'].includes(b.effect))continue
   const giver=b.who==='sender'?1:0
   const right=giverRight(b)?i===giver:i!==giver
   const sign=right?-1:1
   const close=split||bite||shelter(b)||b.effect==='meet'&&relationships.get(b).support===undefined||b.effect==='give'&&b.target<0
   const edge=right?'right':'left'
   const occupied=b.from===edge||b.to===edge
   const home=wide?occupied?72:145:occupied?69:b.control==='stay'?181:143
   const arrive=shelter(b)?(wide?255:264):split&&wide?131:b.effect==='give'||bite?216:wide?174:193
   const x=(right?600:0)+sign*mix(home,arrive,close?success:0)
   const y=wide?276:274
   const scale=wide?2.4:occupied?1.97:2.21
   const active=b.who===actor||b.who==='together'
   const pleased=success>.52&&['give','spin','lift','reveal','scatter'].includes(b.effect)
   const act=quiet?'idle':pleased&&b.effect==='give'&&i!==giver?'lift':
    pleased&&active?'cheer':success>.36&&b.effect==='spill'?'tuck':
    active&&u>0&&u<1?b.control==='release'?'throw':b.control==='steady'?'run':'point':'idle'
   oval(x,y+2,scale*16,4.5*scale,'#28123352')
   if(voice&&active)portrait(x,y,scale,sign,!!i,voice,.72+.28*success,t)
   else pilot(x,y,scale,act,sign,!!i)
  }
 }
 // A close-up is staged around the person receiving the item. The same
 // neck and hands guide the last few pixels of a drag and the keepsake.
 function wardrobe(b,path,u,t,wide=false,live=false){
  const {wear,wearer}=relationships.get(b)
  const shared=wearer==='together'
  const wrap=wear==='scarf'||wear==='blanket'
  const winding=wear==='scarf'&&(b.control==='trace'||b.control==='carry')
  const z=mix(winding?2.83:wide?2.3:1.92,wide?3.2:2.94,u)
  const y=278,who=wearer==='sender',sign=who?1:-1
  const near=shared?47:wear==='hold'?0:winding?54:72
  const x=300-sign*mix(winding?b.control==='carry'?58:47:wide?166:205,near,u)
  const second=shared||b.who!==wearer&&b.who!=='together'
  const [hi,mid,lo]=scenePigment[objects[b.subject].color]||scenePigment.blue
  const drop=instant||quiet?0:sin(t*2.7)*1.7
  const lean=instant||!winding?0:.06*u
  if(second){
   const partner=winding?300+sign*mix(131,near,u):600-x
   oval(partner,y+3,15*z,4*z,'#30112d5b')
   c.save();c.translate(partner,y);c.rotate(-sign*lean)
   pilot(0,0,z,!quiet&&u>.18&&u<.82?'fence':'idle',-sign,!who)
   c.restore()
  }
  oval(x,y+3,15*z,4*z,'#30112d5b')
  c.save();c.translate(x,y);c.rotate(sign*lean)
  pilot(0,0,z,wear==='hold'?'fence':'idle',sign,who)
  c.restore()
  if(live)return
  const center=shared?300:x+sign*z*26*lean
  const goal={x:center,y:y-z*(wear==='hat'?52:wear==='hold'?21:wear==='mitten'?14:wrap?26:37)}
  const v=lerp(path.end,goal,smooth(cap(u*1.48)))
  const cloth=smooth(cap((u-.45)*2.35))
  v.y-=24*sin(PI*min(1,u*1.48))
  if(wrap&&cloth>0){
   const blanket=wear==='blanket'
   c.save();c.globalAlpha*=cloth;c.translate(center,goal.y);c.scale(sign*z,z)
   const w=shared?25:10
   if(blanket){
    rect(-w,-2,2*w,22,ink,3);rect(-w+1,-1,2*w-2,20,mid,2)
    for(let j=-w+3;j<w-2;j+=4)rect(j,-1,1,20,lo)
    for(let j=2;j<=18;j+=4)rect(-w+1,j,w*2-2,1,hi)
   }else{
    const tip=round(18*cloth)
    for(let i=0;i<tip;i++){
     const xx=round(-w+3+sin(i*.21)*2+drop*i/18)
     rect(xx-1,i,8,1.15,ink)
     rect(xx,i,6,1,i>tip-4&&(i%2)?hi:lo)
     rect(xx,i,4,1,i>tip-5&&(i%2)?paper:mid)
    }
    for(let j=0;j<3;j++)rect(-w+2+j*2+round(drop),tip,1,2,lo)
   }
   rect(-w-1,-4,w*2+2,8,ink,3)
   rect(-w,-3,w*2,6,lo,2);rect(-w,-3,w*2,4,mid,2)
   rect(-w+2,-3,w*2-5,1,hi)
   rect(-w+1,-4,7,7,ink,2);rect(-w+2,-3,5,5,mid,2)
   rect(-w+3,-3,3,1,hi)
   c.restore()
  }
  if(cloth<1||!wrap){
   const size=wear==='hold'?26:wear==='mitten'?16:32
   piece(b,b.subject,v,mix(69,z*size,u),t,wrap?-.25*sin(PI*u):0,wrap?1-cloth:1)
  }
  return {...v,angle:0,alpha:wrap?0:1}
 }
 function sharedRoof(b,t,u,sway=0,wide=false){
  const {canopy,clearing}=relationships.get(b)
  const [hi,mid,lo]=scenePigment[objects[canopy].color]||scenePigment.red
  const progress=cap(u),rain=clearing?cap(1-1.16*progress):.72
  const wind=instant?0:cap(sway,-1,1)
  if(clearing){
   c.save();c.globalAlpha*=progress*.59
   glow(385,123,253,'#ffdf86');c.restore()
  }
  for(const x of [148,253,392,472]){
   oval(x,288,53,5,'#5b709a50')
   if(rain>0&&!instant){
    const f=(t*.9+x*.03)%1
    c.save();c.globalAlpha*=rain*(1-f)
    c.beginPath();c.ellipse(x,288,4+23*f,1+3*f,0,0,PI*2);c.lineWidth=2;c.strokeStyle=paper;c.stroke()
    c.restore()
   }
  }
  c.save();c.translate(300,201);c.rotate(.06*wind)
  if(illustrated(canopy))prop(canopy,{x:0,y:-44},232,t)
  else{
   line(0,-139,0,34,ink,10);line(0,-138,0,34,'#bdada3',4)
   line(0,34,8,40,ink,10);line(8,40,15,35,ink,10)
   line(0,34,8,40,mid,5);line(8,40,15,35,mid,5)
   for(const [r,col] of [[8,ink],[4,mid]])dot(0,-139,r,col)
   oval(0,-76,130,24,ink);oval(0,-76,124,19,lo)
   for(let layer=0;layer<2;layer++)for(let i=0;i<38;i++){
    const y=-136+i*2,w=round(130*Math.sqrt(max(0,1-((37-i)/38)**2)))
    if(!layer){rect(-w-4,y-3,2*w+8,8,ink);continue}
    rect(-w,y,2*w,5,lo)
    rect(-w+2,y,w*1.53,5,mid)
    rect(-w*.62,y,w*.37,5,hi)
   }
   for(let j=-2;j<=2;j++){
    const x=j*51
    oval(x,-59,27,11,ink);oval(x,-62,26,10,j===-1?hi:j===2?lo:mid)
   }
   rect(-51,-119,23,4,paper,1);rect(-60,-114,15,4,paper,1)
  }
  c.restore()
  const span=50-12*progress
  for(const sign of [1,-1]){
   const x=300-sign*span,y=278,z=wide?2.43:2.32
   oval(x,y+3,33,7,'#291e3c59')
   c.save();c.translate(x,y);c.rotate(sign*.051*progress)
   pilot(0,0,z,sign===1?'idle':'fence',sign,sign===1)
   c.restore()
  }
  if(rain>0&&!instant){
   c.save();c.globalAlpha*=rain*.8
   for(let i=0;i<8;i++){
    const f=(t*.92+i*.137)%1,x=(i%2?177:423)+13*wind*f
    const p=141+140*f*f
    line(x,p,x+wind*2,p+3+5*f,paper,2)
   }
   c.restore()
  }
 }
 // In a repeated gesture, the playable 'keys' are the instrument itself.
 // The fret, valve, skin or piece of masonry recoils at the point of contact.
 function soundboard(b,path,n,t,amount){
  const {mode,flute,wall}=relationships.get(b)
  const [hi,mid,lo]=scenePigment[objects[b.subject].color]||scenePigment.brown
  const q=path.nodes[n]
  const wobble=instant||quiet?0:amount*sin(37*t)
  const push=instant||quiet?0:round(amount*5)
  const metal=(x,y,r)=>{
   dot(x,y,r+2,ink);dot(x,y,r,'#738299');dot(x,y-1,r*.8,'#dbf2f2')
   rect(x-r*.6,y-r*.6,r*.76,r*.5,paper,1)
  }
  if(mode==='piano'){
   rect(110,96,380,168,ink,11);rect(116,101,368,152,'#512e45',8)
   rect(120,107,360,7,'#95614c',4)
   rect(129,121,342,6,'#ac4158')
   for(let i=0;i<7;i++){
    const x=156+i*48,hit=i===n*2+1,y=hit?push:0
    rect(x-24,124,47,128,ink,4)
    rect(x-22,129,44,120,'#b9a79e',4)
    rect(x-22,129,44,111+y,hit?gold:paper,4)
    rect(x-22,129,44,19,hit?'#ef914b':'#ead2b4')
    rect(x-20,235+y,38,3,hit?paper:'#fff')
   }
   for(const i of [1,2,4,5,6]){
    const x=132+i*48
    rect(x-12,126,24,61,ink,4);rect(x-9,126,18,50,'#48354f',3)
    rect(x-8,168,16,5,'#806078',2);rect(x-8,131,3,28,'#76627e')
   }
  }else if(mode==='strings'){
   // A flamed wooden body with an inset rosette and a live six-string neck.
   for(const [d,col] of [[8,ink],[4,'#7f3e44'],[0,'#ef9850']]){
    oval(135,185,69+d,89+d,col);oval(204,184,57+d,66+d,col)
   }
   oval(132,177,57,73,'#ffba65');oval(197,178,56,60,'#ffba65')
   for(const [r,col] of [[40,'#ac4b40'],[37,'#ffe69c'],[33,ink],[28,'#190f22']])dot(168,181,r,col)
   rect(89,149,19,64,ink,6);rect(96,154,7,54,'#ffcf76',3)
   rect(201,151,277,61,ink,5);rect(206,156,267,51,'#763b3d',4)
   rect(207,156,265,6,'#b55b42');rect(207,200,265,5,'#50233b')
   for(let i=0;i<6;i++)rect(250+46*i,156,4,51,'#e3b586')
   if(q)rect(q.x-21,155,41,52,gold,3)
   for(const p of path.nodes)dot(p.x,p.y,7,p===q?ink:'#ffd9a5')
   for(let i=0;i<3;i++)for(const sign of [-1,1]){
    const x=481+21*i
    line(x,181+sign*24,x,181+sign*38,ink,8)
    metal(x,181+sign*37,6)
   }
   rect(470,148,65,66,ink,10);rect(475,153,55,56,'#9c5041',6)
   for(let i=0;i<6;i++){
    const y=160+i*8.4
    const x=481+21*(i<3?i:5-i)
    const h=181+(i<3?-12:12)
    const a=q?q.x:310,Y=y+wobble*(i%2?2:-2)
    line(98,y,a,Y,paper,1.5);line(a,Y,470,y,paper,1.5);line(470,y,x,h,paper,1.3)
    metal(x,h,4)
   }
  }else if(mode==='wind'){
   const body=flute?'#bfd7db':'#43384f',rim=flute?'#8ea7b9':'#191325'
   if(!flute){
    poly(ink,442,146,488,130,516,109,537,109,537,251,516,251,488,230,442,214)
    poly(body,446,151,493,132,520,119,520,240,493,227,446,209)
    oval(525,180,22,73,ink);oval(525,180,17,69,'#dce8df');oval(529,180,13,63,rim)
    poly(ink,58,172,142,147,142,213,58,194)
    line(61,174,117,163,'#a88a77',5)
   }
   rect(flute?63:118,144,flute?474:341,72,ink,8)
   rect(flute?69:123,149,flute?463:330,62,body,6)
   rect(flute?75:129,155,flute?451:318,7,flute?paper:'#75647a',3)
   rect(flute?75:129,199,flute?451:318,9,rim,4)
   if(flute)oval(113,181,17,10,ink)
   for(const x of [143,249,351,448]){
    rect(x-6,140,12,80,ink,3);rect(x-3,143,6,74,'#bdd2d6',2)
    rect(x-3,149,6,13,paper)
   }
   line(152,147,447,147,ink,9);line(152,146,447,146,'#d1dfd8',4)
   for(const p of path.nodes){
    const x=p.x,Y=p.y+(p===q?push:0)
    line(x+16,147,x,Y,ink,14);line(x+16,147,x,Y,'#a4b9c4',9)
    metal(x,Y,24)
    dot(x,Y,18,p===q?gold:rim)
    dot(x,Y,11,p===q?paper:'#758299')
    metal(x-28,208,8)
   }
  }else if(mode==='drum'){
   oval(300,226,165,55,ink);oval(300,224,158,51,lo)
   rect(135,165,330,64,ink);rect(141,163,318,66,mid)
   oval(300,211,159,51,mid)
   for(let i=-4;i<=4;i++){
    const x=300+36*i,y=208+50*Math.sqrt(1-(i*.22)**2)
    rect(x-5,y-33,10,39,ink);rect(x-3,y-33,6,37,'#ae9894')
    metal(x,y,6)
   }
   for(const [offset,col,r] of [[0,ink,165],[-5,'#ceb3a5',161],[-10,ink,159],[-11,hi,153],[-10,'#bb7768',148],[-4,'#ffe6be',145]]){
    oval(300,172+offset,r,r*.41+wobble*1.8,col)
   }
   if(q){
    const d=q.x<300?-1:1,x=q.x+d*70,y=q.y-68-push
    line(x,y,q.x,q.y,ink,13);line(x,y,q.x,q.y,'#e18c58',8)
    dot(q.x,q.y,14,ink);dot(q.x,q.y,10,gold);dot(q.x-3,q.y-3,4,paper)
   }
  }else if(mode==='knock'){
   rect(135,74,330,210,ink,5)
   if(wall){
    rect(141,79,318,200,'#e2c6b2')
    for(let j=0;j<5;j++)for(let i=0;i<5;i++){
     const off=i*80-(j%2)*40,w=min(318,off+76)-max(0,off)
     if(w<=0)continue
     const x=141+max(0,off),y=81+j*40
     const lit=q&&q.x>x&&q.x<x+w+5&&q.y>=y&&q.y<y+40
     rect(x,y,w,36,lit?'#c15741':'#98524a',3)
     rect(x,y,w,30,lit?gold:(i+2*j)%3?'#dc8b69':'#e89b75',3)
     rect(x+3,y+3,w-8,3,lit?paper:'#f5b688')
     rect(x+9,y+10,9,4,'#b2584c54')
    }
    rect(128,273,344,21,ink,3);rect(132,277,336,13,'#824347')
    rect(132,277,336,4,'#d07d57');rect(133,283,332,2,'#9d5146')
    rect(128,68,344,17,ink,3);rect(132,72,336,9,'#a65446')
    rect(132,72,336,3,'#eaa676')
    // A faint diagonal shaft of room light on the shared wall.
    poly('#ffdeb529',154,85,276,85,410,273,287,273)
    poly('#ffdeb520',292,85,330,85,463,273,427,273)
   }else{
    for(let i=0;i<7;i++){
     const x=140+46*i
     rect(x,78,44,201,i%2?'#ae6349':'#b66a4d',3)
     rect(x+2,78,5,201,'#df9464')
     rect(x+36,78,6,201,'#8a453c')
     for(let j=0;j<3;j++)rect(x+11+j*8,104+((i*71+j*31)%67),2,(i+j)%2?54:78,'#9a4d4478')
     metal(x+21,91,4);metal(x+21,263,4)
    }
   }
  }
 }
 function resonance(p,amount,col,soft=false){
  c.save();c.translate(round(p.x),round(p.y))
  c.globalAlpha*=cap(amount*1.6)
  glow(0,0,67,col)
  for(let j=0;j<2;j++){
   const r=15+17*j+(instant||quiet?0:14*(1-amount))
   for(const [w,color] of [[j?3:7,soft?'#5f48454d':ink],[j?2:4,j?col:paper]]){
    c.beginPath();c.arc(0,0,r,0,PI*2);c.lineWidth=w;c.strokeStyle=color;c.stroke()
   }
  }
  c.restore()
 }
 function echoScene(b,path,t,n,amount,finish=0,hints=false){
  const {mode}=relationships.get(b)
  const talk=mode==='voice'||mode==='song'
  const q=path.nodes[n]
  const tinted=q?amount:0
  // Light cast back onto the room at the moment of contact.
  if(tinted||finish){
   c.save();c.globalAlpha*=(quiet?.16:.36)*max(tinted,finish)
   glow(q?.x??300,160,302,'#ffda93');c.restore()
  }
  if(talk){
   conversation(b,t,n,amount,finish)
   if(mode==='song')piece(b,b.subject,path.nodes[1],88,t)
   else{
    const {x,y}=path.nodes[1]
    // The meeting point is the sound crossing between the two speakers.
    breath({x,y},1,1.1,1,t,true);breath({x,y},-1,1.1,1,t,true)
   }
  }else{
   if(b.who!=='alone')for(const sign of [1,-1]){
    const other=sign>0
    const active=b.who==='together'||other===(b.who==='sender')
    if(!active&&!relationships.get(b).imitate&&!(mode==='knock'&&relationships.get(b).wall))continue
    const long=mode==='strings'||mode==='wind'
    const x=300-sign*(mode==='object'?183:long?256:215),y=surface?264:273
    const react=finish>.35&&!quiet&&!instant
    if(y>210)oval(x,y,32,8,'#38152e56')
    pilot(x,y,long?1.49:2.19,react?'lift':q&&active?'point':'idle',sign,other)
   }
   oval(300,mode==='object'?277:270,mode==='object'?99:153,13,'#38152e50')
   if(mode==='object'){
    const tilt=instant||quiet?0:(n-1)*.06*tinted
    piece(b,b.subject,{x:300,y:180},217+8*tinted,t,tilt)
   }else soundboard(b,path,n,t,amount)
  }
  if(b.target>=0&&relationships.get(b).seat===undefined&&!relationships.get(b).reactionTarget)piece(b,b.target,{x:talk?300:492,y:254},69,t)
  if(hints)for(const p of path.nodes){
   if(p===q)continue
   // Small inlaid glints remain as locations, never separate input tiles.
   const r=talk?5:7
   if(talk&&p===path.nodes[1])continue
   dot(p.x,p.y,r+1,ink);dot(p.x,p.y,r-1,quiet?paper:gold)
   rect(p.x-2,p.y-2,3,3,paper,1)
  }
  if(q)resonance(q,max(.27,tinted),quiet?paper:gold,quiet)
 }
 function scorch(size,u){
  c.save();c.globalAlpha*=u;c.scale(size/72,size/72)
  for(const [x,y,w] of [[-14,-6,9],[-7,-8,12],[2,-4,11],[-9,1,7],[1,5,6],[10,-8,3],[-13,7,4]]){
   rect(x-1,y-1,w+2,6,'#934522c9',2)
   rect(x,y,w,4,'#45202bcf',1)
  }
  c.restore()
 }
 // Clip the actual personalized sprite into two complementary pieces.
 // The same seam survives a later handoff of just one half.
 function slice(i,p,size,t,angle,share,left,alpha,heat){
  c.save();c.translate(p.x,p.y);c.rotate(angle)
  const seam=(share-.5)*size
  c.beginPath();c.rect(left?-size:seam,-size,left?size+seam:size-seam,2*size);c.clip()
  prop(i,{x:0,y:0},size,t,0,alpha)
  if(heat)scorch(size,heat*alpha)
  c.restore()
 }
 function grillMarks(p,size,heat,angle){
  if(heat<.09)return
  c.save();c.translate(p.x,p.y);c.rotate(angle);c.scale(size/86,size/86)
  c.globalAlpha*=cap((heat-.09)*1.34)
  // Grill marks follow the local orientation of the same ingredient.
  for(let j=-1;j<=1;j++){
   const x=-6+j*8,y=5
   line(x-5,y+7,x+4,y-7,'#6c2a2dae',4)
   line(x-4,y+5,x+4,y-6,heat>.79?'#492032':'#9d442b',2)
   rect(x-6,y+6,3,2,'#ffd479')
  }
  if(heat>.78)scorch(80,cap((heat-.78)*4.6))
  c.restore()
 }
 function piece(b,i,p,size,t,angle=0,alpha=1,finish=0,direction=0,drawing){
  const info=relationships.get(b)
  const heat=i===b.subject?(info.burned?1:info.char?cap((finish-.35)/.5):0):0
  const portion=i===b.subject&&info.portion
  if(portion){
   const x=p.x+(portion.left?1-portion.share:-portion.share)*size*.45
   slice(i,{x,y:p.y},size,t,angle,portion.share,portion.left,alpha,heat)
  }else{
   prop(i,p,size,t,angle,alpha,direction)
   if(heat){
    c.save();c.translate(p.x,p.y);c.rotate(angle)
    scorch(size,heat*alpha)
    c.restore()
   }
  }
  if(typeof memoryCarriedMark==='function')memoryCarriedMark(k,b,i,p,size,angle,alpha,info)
  if(i===b.subject&&info.decorated>=0){
   c.save();c.translate(p.x,p.y);c.rotate(angle)
   const mark=info.decorated,shape=item(mark)
   const design=acts.findIndex((a,j)=>a.canvas===i&&a.shape===shape&&beats[j].subject===mark)
   if(design>=0){
    // A small version of the real drawing stays on the object, including
    // during a later handoff. Do not substitute a sticker for the stroke.
    const points=drawing?.shape===shape?drawing.stroke:null
    const outline=paths[design][0]
    const n=points?points.length-1:shape==='star'?10:32
    const inkColor=scenePigment[objects[mark].color]?.[1]||gold
    c.globalAlpha*=alpha
    c.translate(-size*.063,size*.061)
    c.beginPath()
    for(let j=0;j<=n;j++){
     const q=points?null:shape==='star'?outline.trail[j]:outline.at(j/n)
     const x=points?points[j][0]-.5:(q.x-300)/155,y=points?points[j][1]-.5:(q.y-183)/155
     if(!j)c.moveTo(x*size*.31,y*size*.31)
     else c.lineTo(x*size*.31,y*size*.31)
    }
    c.lineJoin='round'
    c.strokeStyle=ink;c.lineWidth=max(2.5,size*.045);c.stroke()
    c.strokeStyle=inkColor;c.lineWidth=max(1,size*.023);c.stroke()
   }
   c.restore()
  }
  const held=relationships.get(b).carried
  if(held?.plate===i)prop(held.food,{x:p.x,y:p.y-size*.23},size*.64,t,angle,alpha)
 }
 // Put the obstacle inside the path for every lap. A person can lead or
 // follow, while the animal keeps hold of the object from the prior beat.
 function circuit(b,path,u,t,wide=false){
  const {chasing,runner}=relationships.get(b)
  if(b.target>=0){
   const size=wide?116:94
   oval(300,183+size*.38,size*.39,6,'#29153060')
   piece(b,b.target,{x:300,y:183},size,t)
  }
  if(runner==='alone')return
  const runners=runner==='together'?2:1
  for(let j=0;j<runners;j++){
   const at=(1+u+(chasing?1:-1)*(.15+.09*j))%1
   const p=path.at(at),ahead=path.at((at+.025)%1)
   const z=(wide?1.74:1.31)+(p.y-182)*.0019
   const y=p.y+21*z
   oval(p.x,y+1,z*14,z*3,'#2a133855')
   pilot(p.x,y,z,instant||quiet?'idle':'run',ahead.x>=p.x?1:-1,runner==='sender'||!!j)
  }
 }
 function racePet(b,path,u,p,size,t){
  const theft=beats[relationships.get(b).cargo]
  const ahead=path.at((u+.04)%1),here=path.at(u)
  const sign=ahead.x>=here.x?1:-1
  const stride=instant||quiet?0:sin(u*PI*18)
  const angle=sign*(.06+.04*stride)
  const q={x:p.x,y:p.y-abs(stride)*size*.05}
  oval(p.x,p.y+size*.46,size*.39,size*.07,'#30112d58')
  piece(b,b.subject,q,size,t,angle,1,0,sign)
  if(theft){
   const stolen=relationships.get(theft)
   piece(theft,stolen.fetch?stolen.carried.food:theft.target,{x:q.x+sign*size*.22,y:q.y+size*.30},size*.53,t,sign*(-.22+.15*stride))
  }
 }
 // A beat changes the state of its object. The next gesture can retrieve it,
 // give it away, or reveal it again. A departing subject ends in motion at the
 // edge of the picture so the final keepsake still shows who took the prize.
 function outcome(b,path,u,t,large=false){
  const z=large?1.42:1
  const {x,y}=path.end
  const info=relationships.get(b)
  const facing=x>=300?1:-1,kind=b.effect
  const p={x,y}
  let angle=0,alpha=1,scale=1
  switch(kind){
   case 'give':p.x=mix(x,300+(giverRight(b)?-1:1)*(large?25:48),u);p.y=mix(y,large?227:231,u)-37*sin(PI*u);break
   case 'meet':p.x=mix(x,b.target<0||info.dish||info.targetDish?300:255,u);p.y=mix(y,info.dish?227:surface?236:205,u);break
   case 'spill':
    angle=1.25*u
    p.y+=info.drop?10*u-28*abs(sin(PI*u*2))*(1-u):11*u
    break
   case 'hide':scale=1-.55*u;alpha=b.target<0&&!info.search?1-.48*u:1-u;break
   case 'reveal':scale=1+.2*sin(PI*u);alpha=.35+.65*u;break
   case 'lift':p.y=mix(y,max(89,y-81),u);p.x=mix(x,cap(x,178,422),u);angle=-.14*sin(PI*u);break
   case 'spin':angle=2*PI*u;break
   case 'settle':p.y+=min(32,270-y)*u-15*sin(2*PI*u)*(1-u);break
   case 'leave':
    if(info.bite){p.x=mix(x,300,u);p.y=mix(y,211,u)-18*sin(PI*u);scale=1-.25*u}
    else if(!info.circuit){p.x=mix(x,facing>0?486:114,u);p.y=mix(y,233,u)-14*abs(sin(PI*u*2))}
    break
   case 'scatter':scale=1-.84*u;alpha=1-u;break
  }
  if(quiet&&b.control==='stay'&&b.target<0){
   p.x=mix(x,300,u)
   p.y=mix(y,large?202:193,u)
  }
  if(b.effect==='give'&&b.target<0&&['scarf','hat','mitten','glasses','headphones'].includes(item(b.subject))){
   const face=item(b.subject),ear=face==='headphones'||face==='glasses'
   p.x=mix(x,giverRight(b)?216:384,u)
   p.y=mix(y,face==='hat'?large?156:189:ear?large?193:216:large?239:237,u)
   scale=1-u*(ear?.17:.43)
  }
  if(shelter(b)){
   p.x=mix(x,300,u);p.y=mix(y,large?128:153,u);scale=1+u*1.3
  }
  if(info.shape){
   p.x=mix(x,300,u);p.y=mix(y,186,u)
  }else if(info.attach||info.onTop||b.effect==='give'&&b.target>=0){
   const center=large?300:cap(x,175,425)
   const side=x>300?-1:1
   p.x=mix(x,center+(info.attach?21:info.onTop?0:56)*side*z,u)
   p.y=mix(y,info.attach?183:info.onTop?132:222,u)-20*sin(PI*u)
  }
  return {x:p.x,y:p.y,angle,alpha,scale,z}
 }
 function hidingPlace(b,end,z,t){
  const info=relationships.get(b)
  if(info.sofa){
   const [hi,mid,lo]=scenePigment[objects[b.target].color]||scenePigment.purple
   const x=cap(end.x,130*z,600-130*z)
   const y=cap(end.y+36,230,267)
   c.save();c.translate(x,y);c.scale(z,z)
   oval(0,4,123,13,'#25152c5c')
   oval(0,-4,94,9,'#23143076')
   if(illustrated(b.target))piece(b,b.target,{x:0,y:-70},165,t)
   else{
    for(const sign of [-1,1]){
     rect(sign*85-9,-36,18,40,ink,3)
     rect(sign*85-5,-31,10,31,'#a9654f',2)
     rect(sign*85-5,-6,10,5,'#e2a462')
    }
    rect(-102,-132,204,106,ink,16)
    rect(-97,-127,194,98,lo,14)
    for(const x of [-91,1]){
     rect(x,-122,90,55,ink,12)
     rect(x+3,-119,84,52,mid,10)
     rect(x+11,-115,66,4,hi,2)
     for(const j of [22,47,72]){
      dot(x+j,-95,4,lo);dot(x+j-1,-97,1.5,hi)
     }
    }
    rect(-102,-64,204,42,ink,8)
    rect(-97,-60,194,34,lo,5)
    for(const x of [-84,1]){
     rect(x,-73,83,30,ink,6)
     rect(x+3,-70,77,24,mid,6)
     rect(x+5,-68,72,7,hi,3)
    }
    for(const x of [-117,79]){
     rect(x,-88,38,66,ink,10)
     rect(x+4,-84,30,58,lo,8)
     rect(x+4,-84,30,49,mid,7)
     rect(x+8,-81,21,7,hi,3)
    }
   }
   c.restore()
   return {x,y}
  }
  const cx=cap(end.x,119,481),cy=cap(end.y,130,229)
  const p={x:cx,y:cy-(info.under?28:0)}
  oval(cx,cy+(info.under?23:42)*z,65*z,8*z,'#2d163961')
  c.save()
  c.translate(p.x,p.y)
  if(info.couch)c.scale(1.63,.88)
  piece(b,b.target,{x:0,y:0},104*z,t)
  c.restore()
  return p
 }
 function resolvePicture(b,path,u,t,large=false,stroke,drawing,heat=0){
  const v=outcome(b,path,u,t,large)
  const {x,y}=path.end
  const info=relationships.get(b)
  if(info.circuit){
   circuit(b,path,1,t,large)
   racePet(b,path,1,v,69*v.z,t)
   return v
  }
  if(info.foundUnder>=0&&path.stash){
   const aim=path.stash
   const p=lerp(path.end,aim,u),bag={x:aim.x,y:aim.y+7}
   p.y-=25*sin(PI*u)
   oval(aim.x,aim.y+53,53,8,'#30112d5b')
   piece(b,b.subject,p,78,t,.4*sin(PI*u))
   piece(b,info.foundUnder,bag,123,t,-.05)
   return {...v,...p,alpha:0}
  }
  if(info.snatch){
   const z=v.z,sign=x>=300?1:-1
   const speed=instant||quiet?0:sin(t*14)
   const hold=info.fetch?info.carried.food:b.target
   // Leave the plate at the point of contact when the pronoun refers
   // to its food. The pet's mouth carries that one piece during flight.
   const start=lerp(path.end,{x:info.fetch?300:x,y:info.fetch?226:y},u)
   const size=mix(86,109*z,u)
   const aim={x:300+sign*(large?137:171),y:large?211:228}
   const run=lerp(path.end,aim,u)
   run.y-=35*sin(PI*u)+abs(speed)*8*u
   const carried={x:run.x+sign*size*.33,y:run.y+size*.14}
   if(info.fetch){
    oval(start.x,start.y+23+18*z,43*z,6*z,'#30112d5b')
    prop(b.target,{x:start.x,y:start.y+23},94*z,t)
   }
   oval(run.x,run.y+size*.47+abs(speed)*6*u,size*.34,9*z,'#30112d66')
   if(u>.3&&!instant&&!quiet)for(const j of [0,1,2]){
    const qx=run.x-sign*(.53*size+speed*6),qy=run.y+j*13
    line(qx,qy,qx-sign*(8+9*(j%2)),qy,'#fffce1ab',3)
   }
   piece(b,b.subject,run,size,t,.07*sign*speed,1,0,sign)
   piece(b,hold,lerp(start,carried,cap(u*3)),size*.53,t,-.21*sign+.1*speed)
   return {...v,...run}
  }
  if(info.conceal){
   const side=path.start.x<x?-1:1
   if(info.sofa){
    const z=v.z*(large?1:.86+.14*u)
    const anchor=lerp(path.end,{x:300,y:228},u)
    const sign=side===-1?-1:1
    const pet=lerp(path.end,{x:300+sign*34*z,y:258},u)
    const size=z*(84-20*u)
    oval(pet.x,pet.y+size*.38,size*.42,7,'#23143062')
    piece(b,b.subject,pet,size,t,.05*sign,cap(1-(u-.56)*4.5),0,-sign)
    hidingPlace(b,anchor,z,t)
    if(info.under&&u>.56){
     // The body is hidden. Keep the nose, paws and eyes peeking out.
     c.save();c.globalAlpha*=cap((u-.56)*4.5)
     const x=pet.x,y=257
     for(const dir of [-1,1]){
      oval(x+dir*13*z,y+15*z,7*z,5*z,ink)
      oval(x+dir*13*z,y+14*z,5*z,3*z,paper)
     }
     sprites[b.subject](x,y,46*z,sign*.1,t)
     c.restore()
    }
    return {...v,...pet,alpha:0}
   }
   const px=cap(x,119,481),py=cap(y,130,229)
   // The pet ducks beneath the furniture. Leave a small recognizable
   // part in view, including in the still ending and the printed frame.
   const q=lerp(path.end,{x:px+side*(info.under?10:info.couch?64:38)*v.z,y:py+(info.under?23:-4)*v.z},u)
   const size=(65-26*u)*v.z
   piece(b,b.subject,q,size,t,side*.22*u)
   hidingPlace(b,path.end,v.z,t)
   return v
  }
  if(info.hinge){
   const z=v.z
   const p=lerp(path.end,{x:300,y:187},u)
   const angle=smooth(cap((u-.24)/.76))
   c.save()
   c.translate(p.x,p.y)
   c.scale(z,z)
   // The door pivots on its left edge as daylight comes through.
   rect(-44,-53,88,106,ink,3)
   rect(-40,-48,80,96,'#fff6c9')
   if(angle>.04){
    poly('#ffdf8290',-40,48,40,48,67,76,-61,76)
    rect(-40,51,80,3,gold)
   }
   c.save()
   c.translate(-42,0);c.scale(1-angle*.81,1)
   piece(b,b.target>=0?b.target:b.subject,{x:42,y:0},111,t)
   c.restore()
   if(b.target>=0)piece(b,b.subject,{x:34-62*angle,y:7},47,t,PI*.48*min(1,3*u))
   c.restore()
   return v
  }
  if(info.support!==undefined){
   const center=lerp(path.end,{x:300,y:193},u)
   const z=v.z
   piece(b,info.support,center,100*z,t)
   piece(b,b.subject,{x:center.x+28*(1-u),y:center.y-62*u*z},73*z,t,.72*(1-u))
   piece(b,b.target,{x:center.x+(68-42*u)*z,y:center.y-39*u*z},40*z,t,-.35)
   return v
  }
  if(info.shape||info.prepare){
   artwork(b,path,1,t,u,stroke)
   if(info.prepare||u<.6)nib(path.end,-.66+.17*u,info.prepare?1:1-u/.6)
   return v
  }
  if(info.attach||info.onTop||b.effect==='give'&&b.target>=0){
   const home=lerp(path.end,{x:large?300:cap(x,175,425),y:200},u)
   const size=100*v.z
   oval(home.x,home.y+size*.44,size*.41,6,'#2510314d')
   piece(b,b.target,home,size,t)
   piece(b,b.subject,v,(info.attach?60:70)*v.z,t,info.attach?-.27*u:0)
   return v
  }
  if(info.clean){
   piece(b,b.subject,lerp({x:cap(x,147,453),y:cap(y,134,234)},path.end,u),132*v.z,t)
   if(info.cloth>=0)piece(b,info.cloth,{x:x+(x>300?-1:1)*86*u,y:y+13},64*v.z,t,.23*u)
   return v
  }
  if(info.split){
   const size=(83+23*u)*(large?1.14:1)
   const center=lerp(path.end,{x:300,y:212},u)
   if(b.target>=0){
    const p=info.targetDish?{x:300,y:248}:{x:x<300?444:156,y:183}
    piece(b,b.target,p,info.targetDish?118:87,t)
   }
   for(const sign of [-1,1]){
    const q={x:center.x+sign*48*u*v.z,y:center.y-22*sin(PI*u)}
    oval(q.x+sign*size*.18,center.y+size*.38,22*v.z,5,'#30112d4b')
    slice(b.subject,q,size,t,sign*.22*u,info.share,sign<0,1,info.burned?1:0)
   }
   return v
  }
  if(info.basket){
   const cup=lerp(path.end,{x:300,y:233},u)
   const ball={x:cup.x,y:cup.y-18*v.z*u-64*sin(PI*u)}
   piece(b,b.subject,ball,51*v.z,t,PI*2*u)
   piece(b,b.target,cup,83*v.z,t)
   return {...v,...ball}
  }
  if(hasCover(b)&&b.effect==='reveal'){
   // Continue from the last brush stroke, including on a direct seek to
   // the review frame. Do not reset the bag on top of the found keepsake.
   const center=lerp({x:cap(x,147,453),y:cap(y,134,234)},path.end,u)
   const sign=x>300?-1:1
   const cover={x:center.x+sign*(82+10*u)*v.z,y:center.y+13}
   oval(cover.x,cover.y+42*v.z,41*v.z,6,'#2e183747')
   piece(b,b.target,cover,(98-10*u)*v.z,t,sign*(.19-.12*u))
   piece(b,b.subject,center,(88-16*u+12*sin(PI*u))*v.z,t)
   return v
  }
  const pour=info.pour
  const plate=b.effect==='meet'&&info.dish
  const leaving=b.effect==='leave'&&!info.bite,forward=x>=300?1:-1
  if(leaving){
   const wobble=instant?0:sin(t*12)
   v.y+=5*wobble;v.angle=.08*wobble
   oval(v.x,273,40*v.z,7,'#25103166')
   for(let j=0;j<4;j++){
    const x0=v.x-forward*(48*v.z+6*sin(t*5+j)),y0=v.y-19+j*13
    line(x0,y0,x0-forward*(12+15*(j%2)),y0,paper,3)
   }
  }
  if(pour){
   v.y-=u*75;v.angle=u*1.01
   for(let i=0;i<10;i++){
    const q=(t*2+i*.1)%1,x=round(v.x+32+46*q),y=round(v.y-5+76*q*q)
    rect(x,y,6,7,gold)
   }
  }
  const paint=()=>{
   const size=(plate?100:leaving?88:66)*v.z*v.scale
   piece(b,b.subject,v,size,t,v.angle,v.alpha,u,0,drawing)
   if(heat)grillMarks(v,size,heat,v.angle)
  }
  if(b.effect==='hide'||plate||leaving)paint()
  if(b.effect==='hide'&&b.target<0){
   // Let a sliver of the hidden shape peek from the mist in a still frame.
   for(let n=0;n<5;n++){
    const q=n-2
    oval(v.x+q*10*u,v.y+(9+q*q)*u,16*u,11*u,'#503655c7')
    oval(v.x+q*10*u,v.y+(6+q*q)*u,14*u,9*u,'#baaac7e8')
   }
  }
  if(b.target>=0){
   const towards=plate?lerp(path.end,{x:300,y:197},u):
    info.snatch?{x:v.x+24*v.z*forward,y:v.y+23*v.z}:
    b.effect==='meet'?lerp(path.end,{x:info.targetDish?300:347,y:info.targetDish?230:surface?235:214},u):
    b.effect==='reveal'?lerp(path.end,{x:x>300?x-86:x+86,y:y+14},u):{x,y:y+14*u}
   piece(b,b.target,towards,(plate?54:leaving?60:76)*v.z,t,.09*sin(PI*u))
  }
  if(b.effect!=='hide'&&!plate&&!leaving)paint()
  if(info.drop){
   oval(v.x,min(299,y+37),31*v.z,5,'#34203b55')
   if(u<.48&&!instant&&!quiet)for(const sign of [-1,1]){
    const off=27+u*39
    line(x+sign*off,y+22,x+sign*(off+8),y+13,paper,3)
    line(x+sign*(off+4),y+30,x+sign*(off+13),y+28,gold,3)
   }
  }else if(['spill','scatter'].includes(b.effect)){
   const scatter=b.effect==='scatter',color=scenePigment[objects[b.subject].color]?.[1]||gold
   for(let j=0;j<13;j++){
    const q=cap(u*1.45-j*.026)
    const px=x+(scatter?cos(j*2.4)*100*q:-20-45*q+23*sin(j*2.4))
    const py=y+(scatter?sin(j*2.4)*77*q:15*q)+min(88,284-y)*q-38*sin(PI*q)
    const s=(scatter?4:3.5)*cap(q*6)
    if(s>0){oval(px,py,s+1.3,s*.68+1,ink);oval(px,py,s,s*.68,color)}
   }
  }else if(!quiet&&!instant&&b.effect!=='leave'&&b.effect!=='hide'&&u>0&&u<1){
   // Weight and direction of the landing come from the gesture.
   // A lifted object trails below, a spin sweeps through a pair of arcs,
   // and a soft placement sends a small ripple along the floor.
   const hue=scenePigment[objects[b.subject].color]?.[0]||gold
   c.save()
   c.globalAlpha*=sin(PI*u)
   if(b.effect==='spin'){
    for(let i=0;i<2;i++){
     const a=2*PI*u+PI*i
     c.beginPath();c.arc(v.x,v.y,44*v.z,a-1.6,a)
     c.lineWidth=4;c.strokeStyle=i?paper:hue;c.stroke()
    }
   }else if(b.effect==='lift'){
    for(let i=-1;i<=1;i++){
     const y=v.y+40+13*(1-abs(i))
     line(v.x+22*i,y,v.x+22*i,y+24*u,i?paper:hue,3)
    }
   }else if(['meet','settle','give'].includes(b.effect)){
    const y=v.y+33*v.z
    for(const i of [-1,1]){
     const x=v.x+i*(28*v.z+30*u)
     line(x,y,x+i*18,y,hue,4)
     line(x-7*i,y+6,x+4*i,y+6,paper,2)
    }
   }else glow(v.x,v.y,88,hue)
   c.restore()
  }
  return v
 }
 function build(api,auto=false){
  if(k.rehearsal)api={say(){},tone(){},win(){},...api}
  const s={phase:'ready',beat:0,repeat:0,done:0,age:0,elapsed:0,score:0,misses:0,top:0,combo:0,assist:0,precise:0}
  const world=newWorld()
  let a,axis=0,padAxis=0,aimX=null,cover,uncovered=false,grip,pulled=null,drawing=null,stroke=[],takeoff=null
  let previewKey='',previewTime=0,previewSolved=false
  let b,path,held=false,toggle=false,point=null,moved=0,position=0,charge=0,marks=0,brush,wrong=0
  let hit=0,flash=0,slips=0,was='',clock=0,land=0,flight=0,returning=false,sequenceStep=0,err='',prev=null
  let lastHit=0,rhythm=0,steadyTime=0,tracking=0,precision=0,lean=0
  let padLast=[],gamepad=!k.rehearsal,keyboardMode=false,record=0,report
  const still=instant||quiet
  const keyForRecord='pys.best.composed.'+k.arrangement
  if(!k.rehearsal&&!auto&&!quiet)try{record=+localStorage.getItem(keyForRecord)||0}catch{}
  // With each clean repeat, increase the pace slightly. One miss restores
  // the original tempo immediately. Accessible play never speeds up.
  const rate=()=>pace(k.p.challenge?.pace)*pace(b.pace)*(gentle?.85:1)*(1-.12*s.assist)*
   (still||api.easy||gentle||slips?1:1+.035*min(4,s.repeat))
  const radius=()=>38+(gentle||api.easy?8:0)+s.assist*6
  const canDrop=d=>d<=radius()+4&&moved>=min(47,path.length*.45)&&(a.kind==='wrap'||b.from!==b.to||marks>=path.steps-1)
  const catchRange=()=>cap((radius()+2)/path.length,.115,.3)
  const sear=()=>searing(b,a.kind)
  const cookTarget=()=>relationships.get(b).char?.91:.68
  const searching=()=>a.kind==='search'&&hasCover(b)
  const handoff=()=>b.control==='release'&&s.repeat+1===b.count&&kinds[s.beat+1]==='catch'
  const after=()=>handoff()?.21:a.kind==='catch'?.53:a.kind==='snatch'?instant?.4:1.12:settleTime(b)
  const inWindow=()=>sear()?abs(a.heat-cookTarget())<.13:
   a.kind==='catch'?abs(a.plate.x-a.landing.x)<52:abs(1-(b.control==='intercept'?position:charge))<=catchRange()
  const beatTime=()=>still?.77:cap(.6/rate()*(1-.026*s.beat),.45,.95)
  const playing=()=>s.phase==='play'
  const showing=()=>playing()&&b.control==='echo'&&clock<(b.count+.35)*beatTime()
  const echoLight=()=>showing()&&clock%beatTime()<beatTime()*.78?path.sequence[floor(clock/beatTime())]??-1:-1
  const brushPos=()=>({x:cap(path.end.x,147,453),y:cap(path.end.y,134,234)})
  const lastNode=()=>path.trail[marks]
  const direction=()=>arrow(lastNode(),path.trail[min(path.steps,marks+1)])
  const keyForBrush=()=>[2,0,2,0,2][marks%5]
  const stateOfSubject=()=>{
   if(a.kind==='catch')return a.plate
   if(a.kind==='snatch')return a.animal
   if(a.kind==='stealth')return path.at(a.progress)
   if(sear())return {x:300,y:187}
   if(searching())return uncovered?pulled||brushPos():cover
   if(b.control==='uncover')return brushPos()
   if(b.control==='echo')return path.nodes[echoLight()]??{x:300,y:181}
   if(b.control==='carry'&&held)return point
   if(b.control==='release'&&flight)return path.at(a.launched?flight:land*smooth(flight))
   const current=b.control==='trace'||b.control==='carry'?lastNode():path.at(position)
   if(prev?.subject===b.subject&&!instant&&clock<.28&&!held&&marks===0&&!relationships.get(b).expression&&!relationships.get(b).shape&&a.kind!=='heat'){
    return lerp(prev.pos,current,smooth(clock/.28))
   }
   return current
  }
  function startAction(){
   // The score and its unplayed guides are shared by the intro, editor and
   // live game. Only a private run may bend a guide with an actual throw.
   b=beats[s.beat]
   a=world.start(s.beat,s.repeat,{...paths[s.beat][s.repeat]})
   path=a.path
   // A previous flip may have heated one side all the way through.
   // Give the next side room to cook before the very first input,
   // even if the player presses without an intervening idle frame.
   if(sear())a.heat=min(a.heat,cookTarget()-.33)
   axis=padAxis=0;aimX=grip=pulled=null;uncovered=false
   cover={...brushPos()}
   stroke=[]
  }
  function load(){
   startAction()
   clock=marks=charge=position=wrong=moved=flash=slips=flight=sequenceStep=0
   lastHit=rhythm=steadyTime=tracking=precision=lean=0
   held=toggle=returning=false;point=null;brush=new Set();err=''
   s.assist=api.easy?1:0
  }
  load()
  function clue(){
   if(wrong>0)return err
   if(a.kind==='catch')return a.active?
    inWindow()?tr('Keep it here','稳住'):a.plate.x>a.landing.x?tr('← Slide left','← 向左滑'):tr('Slide right →','向右滑 →'):
    physicalCues.catch
   if(a.kind==='snatch')return actionFor(b)
   if(a.kind==='stealth')return a.glance>.53&&!still&&!s.assist?tr('Freeze! Let go','别动！松开'):keyboardMode?tr('Enter toggles a quiet step','回车开始或停下'):physicalCues.stealth
   if(sear())return inWindow()?(toggle?tr('Press again','再按一次'):tr('Release now','现在松开')):physicalCues.sear
   if(searching())return keyboardMode?(uncovered?tr('Pull it out','拉出来'):tr('Move the cover','挪开遮挡'))+' '+arrows[searchKey()]:
    uncovered?tr('Pull the hidden object free','拉出藏起来的物品'):tr('Drag the cover to one side','把遮挡物拖到一边')
   if(showing())return tr('Watch the order','记住顺序')+'  '+min(b.count,1+floor(clock/beatTime()))+'/'+b.count
   if(b.control==='echo')return cueFor(b)+(keyboardMode?'   ← ↑ →':'')
   if(['trace','steady','carry'].includes(b.control)&&keyboardMode)return tr('Follow the arrows','跟着箭头走')+'   '+arrows[direction()]
   if(b.control==='uncover'&&keyboardMode)return tr('Brush across','来回擦拭')+'   '+arrows[keyForBrush()]
   if(b.control==='intercept'&&inWindow())return keyboardMode?tr('Press Enter','按回车'):tr('Tap now','就是现在，点一下')
   if(b.control==='release'&&(held||toggle)&&inWindow())return toggle?tr('Press again','再按一次'):tr('Release now','现在松开')
   if(b.control==='stay'&&(held||toggle))return relationships.get(b).voice==='hush'?
    tr('Keep a straight face…','忍住，别笑……'):tr('Keep holding…','继续按住……')
   if(b.control==='carry'&&held&&canDrop(dist(point,path.end)))return tr('Let go here','在这里松开')
   if(b.control==='carry'&&b.from===b.to)return tr('Follow the dots back to the mark','沿光点绕回标记处')
   return cueFor(b)
  }
  function say(){
   const instruction=clue()
   const caption=actionFor(b)
   const cue=caption===instruction?instruction:caption+' · '+instruction
   if(cue!==was){api.say(cue);was=cue}
  }
  function begin(){
   if(s.phase!=='ready')return
   s.phase='play';say()
  }
  function cancel(){
   held=toggle=false;point=null
   axis=0;grip=null
   if(b.control==='release'&&!flight)charge=0
  }
  function slip(msg){
   cancel()
   wrong=quiet?0:.8;err=msg
   if(quiet)return
   slips++;s.misses++;s.combo=0
   s.assist=min(3,floor(slips/2)+(api.easy?1:0))
   api.tone(46,.09);say()
  }
  function succeed(accuracy=1){
   if(!playing())return
   if(relationships.get(b).shape)keepDrawing()
   const landing=searching()?pulled:point
   world.resolve({x:landing?.x,y:landing?.y,accuracy,charge:land,elapsed:clock})
   cancel()
   const n=b.control==='echo'?b.count:1
   s.done+=n
   if(!quiet){
    precision=accuracy
    if(accuracy>=.93&&slips===0)s.precise+=n
    const points=round(100*cap(.55+.45*accuracy-.14*slips,.35,1))*n
    s.score+=points;s.combo+=n;s.top=max(s.top,s.combo)
    api.tone(74,.13)
   }
   s.phase='resolve';clock=0;wrong=0
   api.say(actionFor(b))
  }
  function previousAction(){
   const animal={...a.animal}
   if(a.kind==='heat'&&b.who==='recipient')animal.x=600-animal.x
   return {kind:a.kind,animal,plate:{...a.plate},heat:a.heat,food:a.foodIndex,dish:a.dishIndex}
  }
  function next(){
   if(b.control!=='echo'&&s.repeat+1<b.count)s.repeat++
   else if(s.beat+1<beats.length){s.beat++;s.repeat=0}
   else{
    if(!quiet){
     const percent=s.score/total
     report={stars:percent>=90?3:percent>=68?2:1,score:s.score,top:s.top,best:max(record,s.score),fresh:s.score>record&&record>0}
     if(drawing)report.art=drawing
     api.result?.(report)
     if(!k.rehearsal)try{localStorage.setItem(keyForRecord,String(report.best))}catch{}
    }else if(drawing)api.result?.({art:drawing})
    s.phase='finale';clock=0
    return
   }
   prev=b.control==='echo'||relationships.get(b).expression||relationships.get(b).wear?null:
    {subject:b.subject,pos:searching()?{...pulled,angle:0,alpha:1}:a.launched?{...a.end,angle:0,alpha:1}:outcome(b,path,1,s.elapsed)}
   takeoff=previousAction()
   load();s.phase='play';say()
  }
  function echo(n){
   if(showing())return
   if(n!==path.sequence[sequenceStep]){
    slip(tr('Watch once more','再看一遍'))
    clock=flash=sequenceStep=lastHit=rhythm=0;return
   }
   hit=n;flash=.28
   // No time limit on a reply. Reproducing the spacing of a longer
   // phrase earns its last points without making recall a race.
   if(sequenceStep){
    const miss=abs((clock-lastHit)/beatTime()-1)
    rhythm+=still||api.easy?1:cap((1-miss)*1.38)
   }
   lastHit=clock
   sequenceStep++
   if(sequenceStep===b.count)succeed(b.count===1?1:.55+.45*rhythm/(b.count-1))
   else if(!quiet)api.tone(67,.1)
  }
  function scratch(p){
   const pos=brushPos()
   const size=23+s.assist*4+(gentle?3:0)
   for(const q of brushCells)if(Math.hypot(q.x+pos.x-p.x,q.y+pos.y-p.y)<size)brush.add(q.i)
   if(brush.size>=23)succeed()
  }
  function keepDrawing(){
   const {shape,canvas}=relationships.get(b),surface=objects[canvas]
   const line=stroke.length>=path.steps?[...stroke,path.end]:path.trail
   const xs=line.map(q=>q.x),ys=line.map(q=>q.y)
   const l=min(...xs),r=max(...xs),top=min(...ys),bottom=max(...ys)
   const norm=(v,low,high)=>round(1000*cap((v-low)/max(1,high-low)))/1000
   const n=min(line.length,64)
   drawing={shape,ink:objects[b.subject].color,stroke:Array.from({length:n},(_,j)=>{
    const p=line[round((line.length-1)*j/(n-1))]
    return [norm(p.x,l,r),norm(p.y,top,bottom)]
   })}
   if(surface){drawing.item=surface.item;drawing.color=surface.color}
  }
  const searchKey=()=>uncovered?(cover.x>brushPos().x?0:2):brushPos().x>300?0:2
  function searchTouch(p){
   const q=stateOfSubject()
   if(dist(p,q)>(uncovered?57:79)+s.assist*5){
    if(!quiet)slip(uncovered?tr('Start on the hidden object','按住露出的物品'):tr('Start on the cover','先按住遮挡物'))
    return
   }
   held=true;wrong=0;point=p;grip={x:p.x-q.x,y:p.y-q.y}
  }
  function dragSearch(p){
   if(!grip)return
   const q={x:cap(p.x-grip.x,63,537),y:cap(p.y-grip.y,103,259)}
   const home=brushPos()
   if(uncovered){
    pulled=q
    // Pull toward open floor. The chosen release point is where the
    // next action picks up the object.
    if(dist(pulled,home)>53&&dist(pulled,cover)>78)succeed()
   }else{
    cover=q
    if(dist(cover,home)>84){
     uncovered=true;held=false;point=grip=null;pulled={...home}
     if(!quiet)api.tone(64,.1)
     say()
    }
   }
  }
  function searchByKey(index){
   if(index!==0&&index!==2)return
   const home=brushPos(),sign=index===0?-1:1
   if(!uncovered){
    cover.x=cap(cover.x+59*sign,56,544)
    if(dist(cover,home)>84){uncovered=true;pulled={...home}}
   }else{
    const q=cap(pulled.x+40*sign,60,540)
    if(abs(q-cover.x)>61)pulled.x=q
    if(dist(pulled,home)>53)succeed()
   }
  }
  function removeFromHeat(){
   const precision=cap(1-abs(a.heat-cookTarget())/.15)
   if(inWindow()||s.assist&&a.heat>cookTarget()-.19)succeed(.46+.54*precision)
   else{
    const early=a.heat<cookTarget()
    slip(early?tr('A little longer','再烤一会儿'):tr('Try a shorter turn','这次早点松开'))
    if(!early)a.heat=.18
   }
  }
  function shoot(){
   if(flight||(!held&&!toggle))return
   held=toggle=false
   land=charge
   returning=!inWindow()
   if(!returning&&(a.kind==='projectile'||a.kind==='heat')){
    world.launch(land,catchRange())
    path=a.path
   }
   flight=.001
  }
  function tap(x,y){
   keyboardMode=false
   if(s.phase==='ready'){begin();return}
   if(!playing()||flight||held||showing())return
   const p={x,y}
   if(a.kind==='snatch')return
   if(a.kind==='catch'){point=p;aimX=p.x;held=true;axis=0;wrong=0;return}
   if(a.kind==='stealth'){point=p;held=true;toggle=false;wrong=0;return}
   if(searching()){searchTouch(p);return}
   if(sear()){point=p;held=true;toggle=false;wrong=0;return}
   if(b.control==='echo'){
    const n=path.nodes.reduce((near,q,i)=>dist(q,p)<dist(path.nodes[near],p)?i:near,0)
    if(dist(path.nodes[n],p)<=53+s.assist*3)echo(n)
    return
   }
   if(b.control==='intercept'){
    if(inWindow()&&dist(path.end,p)<=radius()+18)succeed(cap(1-(1-position)/catchRange()))
    else if(!quiet)slip(inWindow()?tr('Tap the target','点一下标记处'):tr('Wait for the light','等标记亮起'))
    return
   }
   if(b.control==='uncover'){held=true;point=p;scratch(p);return}
   const subject=stateOfSubject()
   if(dist(p,subject)>radius()+13){
    if(!quiet)slip(tr('Start on the glowing object','从发光的物品开始'))
    return
   }
   point=p;held=true;toggle=false;wrong=0;moved=0
   if(relationships.get(b).shape&&!stroke.length)stroke.push(path.start)
  }
  function move(x,y){
   if(!playing()||!held)return
   const p={x:cap(x,17,583),y:cap(y,53,295)}
   const from=point,span=dist(p,from)
   if(!still&&b.control==='carry')lean=cap(.66*lean+.007*(p.x-from.x),-.26,.26)
   moved+=span
   point=p
   if(a.kind==='catch'){aimX=p.x;return}
   if(a.kind==='stealth'||sear())return
   if(searching()){dragSearch(p);return}
   const n=max(1,Math.ceil(span/8))
   // Coalesced pen events must also clear intermediate dust and checks.
   if(b.control==='uncover'||b.control==='trace'||b.control==='carry'){
    for(let j=1;j<=n&&playing();j++){
     const q=lerp(from,p,j/n)
     if(b.control==='uncover'){scratch(q);continue}
     if(marks===path.steps)break
     const next=path.trail[marks+1]
     if(relationships.get(b).shape&&stroke.length<512&&
      dist(q,stroke.at(-1)||path.start)>4&&min(dist(q,next),dist(q,lastNode()))<52)stroke.push(q)
     const tolerance=min(32+s.assist*3,path.length/path.steps*.67)
     if(dist(next,q)<=tolerance){
      marks++
      if(marks===path.steps&&b.control==='trace')succeed()
     }
    }
   }
  }
  function up(x,y){
   if(!playing()||!held)return
   if(Number.isFinite(x+y))move(x,y)
   if(!playing())return
   if(a.kind==='catch'||a.kind==='stealth'||searching()){
    if(a.kind==='catch'&&!still&&!api.easy&&!s.assist)aimX=null
    cancel();return
   }
   if(sear()){removeFromHeat();return}
   if(b.control==='release'){shoot();return}
   if(b.control==='carry'){
    const d=dist(point,path.end)
    if(canDrop(d)){
     succeed(.75*(1-d/(radius()+5))+.25*marks/path.steps)
    }else{
     marks=0;slip(tr('Drop on the mark','在标记处放下'))
    }
   }
   if(b.control==='trace'&&!marks&&moved>28)slip(tr('Follow each dot in order','沿光点依次描画'))
   cancel()
  }
  function key(q){
   const d=directions.indexOf(q),go=startKey(q),digit=/^[123]$/.test(q)
   if(d<0&&!go&&!digit)return false
   keyboardMode=true
   if(s.phase==='ready'){begin();return true}
   if(!playing()||held||flight||showing())return true
   if(a.kind==='snatch')return true
   if(a.kind==='catch'){
    if(d===0||d===2){axis=d-1;aimX=null}
    else if(go){axis=0;aimX=a.plate.x}
   }else if(a.kind==='stealth'){if(go)toggle=!toggle}
   else if(sear()){if(go){if(toggle)removeFromHeat();else toggle=true}}
   else if(searching())searchByKey(d)
   else if(b.control==='echo'){
    if(digit)echo(+q-1)
    else if(d>=0&&d<=2)echo(d)
   }else if(['carry','trace','steady'].includes(b.control)){
    if(d>=0){
     if(d===direction()){
      marks++;position=marks/path.steps;wrong=0
      if(marks>=path.steps)succeed()
     }else slip(tr('Follow the arrow','跟着箭头走')+' '+arrows[direction()])
    }
   }else if(b.control==='uncover'){
    if(d>=0){
     if(d===keyForBrush()){
      for(let j=0;j<7;j++)brush.add(marks*7+j)
      marks++;wrong=0
      if(brush.size>=23)succeed()
     }else slip(tr('Brush this way','朝这个方向擦')+' '+arrows[keyForBrush()])
    }
   }else if(go){
    if(b.control==='release'){if(toggle)shoot();else toggle=true}
    if(b.control==='stay')toggle=!toggle
    if(b.control==='intercept'){
     if(inWindow())succeed(cap(1-(1-position)/catchRange()))
     else slip(tr('Wait for the light','等标记亮起'))
    }
   }
   if(playing())say()
   return true
  }
  function keyup(q){
   if(q==='all'||q==='ArrowLeft'&&axis<0||q==='ArrowRight'&&axis>0)axis=0
  }
  // Poll the standard mapping only during a live, focused play frame.
  // Directional edges are keyboard inputs, preventing held-button repeats.
  function pad(accept){
   if(!gamepad||typeof navigator==='undefined'||typeof navigator.getGamepads!=='function')return
   try{
    const p=Array.from(navigator.getGamepads()).find(q=>q&&q.mapping==='standard')
    if(!p){padLast=[];padAxis=0;return}
    const now=[14,12,15,13,0].map((n,i)=>!!p.buttons[n]?.pressed||i<4&&num(p.axes[i%2])*(i<2?-1:1)>.62)
    const i=now.findIndex((v,j)=>v&&!padLast[j])
    padLast=now
    padAxis=accept&&a.kind==='catch'?(now[0]?-1:now[2]?1:0):0
    if(padAxis){keyboardMode=true;axis=0;aimX=null}
    else if(accept&&i>=0)key(i===4?'Enter':directions[i])
   }catch{gamepad=false}
  }
  function step(dt){
   if(dt<=0||s.phase==='done')return
   // A release between two beats must clear the button edge. Ignore
   // presses during the transition without carrying them into play.
   if(s.phase!=='finale')pad(playing()||s.phase==='ready')
   if(s.phase==='ready')return
   s.elapsed+=dt;clock+=dt
   if(s.phase==='resolve'){
    if(clock>=after())next()
    return
   }
   if(s.phase==='finale'){
    if(clock>=(quiet?1.15:1.65)){s.phase='done';api.win()}
    return
   }
   s.age+=dt;wrong=max(0,wrong-dt);flash=max(0,flash-dt)
   lean*=max(0,1-8*dt)
   const progress=held&&b.control==='carry'?cap(1-dist(point,path.end)/max(40,dist(path.start,path.end))):
    b.control==='release'?flight:b.control==='trace'?marks/path.steps:position
   world.tick(dt,{held:held||toggle,x:a.kind==='catch'?aimX:point?.x,y:point?.y,
    axis:axis||padAxis,progress,idealX:path.at(progress).x,easy:api.easy||s.assist>0,instant:still})
   if(a.kind==='catch'||a.kind==='snatch'||a.kind==='stealth'){
    position=a.progress
    if(a.success){succeed(a.accuracy);return}
    if(a.miss){
     slip(a.plate.x>a.landing.x?tr('Too far right · try again','太靠右了，再试一次'):tr('Too far left · try again','太靠左了，再试一次'))
     startAction();position=0
    }
    if(a.caught){s.assist=cap(floor((a.strikes||0)/2),0,3)}
    say();return
   }
   if(sear()){
    if(!(held||toggle))a.heat=min(a.heat,cookTarget()-.33)
    else if(still||s.assist)a.heat=min(a.heat,cookTarget())
    say();return
   }
   const speed=rate()
   if(b.control==='intercept'){
    const u=clock*speed/(1.65+path.length/475)
    position=still||s.assist>=2?cap(u):cap(1.16-abs(1.16-(u%2.32)))
    if(!still&&clock>8)s.assist=max(1,s.assist)
   }
   if(b.control==='steady'&&held){
    const d=dist(point,path.at(position))
    tracking+=dt*cap(1-(d-9)/radius())
    steadyTime+=dt
    if(d<radius()+8){
     // A complete slow loop must still fit a comfortable continuous hold.
     // Progress stops while the pointer is away from the moving subject.
     position=cap(position+dt/min(5.8,(1.6+path.length/176)/speed))
     marks=floor(position*path.steps)
     if(position>=1)succeed(still||api.easy?1:.35+.65*tracking/steadyTime)
    }
   }
   if(b.control==='stay'&&(held||toggle)){
    position=cap(position+dt*speed/(quiet?2.4:1.9))
    if(position>=1)succeed()
   }
   if(b.control==='release'){
    if(flight){
     flight=cap(flight+dt/(still?.22:a.kind==='heat'&&!returning?.71:.57))
     if(flight>=1){
      if(returning){
       flight=0;slip(land<1?tr('Hold a little longer','再多按一会儿'):tr('Let go sooner','早点松手'))
      }else succeed(a.launched?a.accuracy:cap(1-abs(1-land)/catchRange()))
     }
    }else if(held||toggle){
     charge+=dt*speed*.73
     if(still||s.assist>=2)charge=min(charge,1)
     else if(charge>1.32)charge=0
    }
   }
   if(playing())say()
  }
  function canvasCue(){
   if(s.phase==='ready')return tr('Tap to start','轻点开始')
   if(s.phase==='resolve')return b.action
   if(b.control==='release'&&flight)return b.action
   return clue()
  }
  function hud(t){
   const resolved=s.phase==='resolve'
   const shown=b.control==='echo'?showing()?floor(clock/beatTime()):sequenceStep:s.repeat
   const now=resolved?b.control==='echo'?b.count:s.repeat+1:min(b.count,shown+1)
   const count=b.count>1?'  '+now+'/'+b.count:''
   const left=16+beats.length*16,right=quiet?585:520
   const top=c.createLinearGradient(0,0,0,63)
   top.addColorStop(0,'#22162dfb');top.addColorStop(.62,'#22162de6');top.addColorStop(1,'#22162d00')
   rect(0,0,600,63,top)
   for(let i=0;i<beats.length;i++){
    const x=17+i*16
    rect(x,22,12,6,i<s.beat?mint:i===s.beat?gold:'#bdaaab8c',2)
   }
   fitInk(actionFor(b)+count,(left+right)/2,25,right-left-12,21,paper)
   if(!quiet){
    if(resolved&&precision>=.93&&!slips)glow(550,24,31,'#fa9e38')
    fitInk(s.score,555,25,62,22,gold)
   }
   // The action remains visible while its result unfolds. Let the player
   // see the landing rather than repeating the same caption over it.
   if(resolved||a.kind==='snatch')return
   const message=canvasCue()
   const width=cap(52+Array.from(message).length*(k.zh?22:11),195,568)
   const y=310,x=300-width/2
   rect(x,y,width,39,wrong>0?'#821a3eed':'#231531ef',11)
   fitInk(message,300,y+20,width-20,20,paper)
   if(s.phase!=='ready'){
    const u=(s.done+(b.control==='echo'&&playing()?sequenceStep:0))/total
    rect(x+15,y+37,width-30,3,'#4e3653',1)
    rect(x+15,y+37,(width-30)*cap(u),3,wrong>0?gold:mint,1)
   }
  }
  function repeatGesture(t,frame,finish){
   const demo=showing(),reply=playing()&&!demo
   const hint=reply&&!flash&&(still||s.assist||clock-(lastHit||(b.count+.35)*beatTime())>4)
   const current=frame?path.sequence[0]:demo?echoLight():flash>0&&playing()?hit:
    hint?path.sequence[sequenceStep]:s.phase==='resolve'&&finish<.45?path.sequence.at(-1):-1
   const strength=current<0?0:still||frame?1:demo?1-(clock%beatTime())/beatTime():
    flash&&playing()?flash/.28:hint?.55+.35*sin(t*5):1-finish*2
   echoScene(b,path,t,current,strength,finish,playing()&&!frame)
   if(frame||!playing()||auto)return
   if(keyboardMode){
    for(const [i,p] of path.nodes.entries())drawArrow({x:p.x,y:p.y+44},i,current===i?mint:paper)
   }
   // Play back the spaced rhythm in miniature during the reply. The
   // little stroke under each beat grows when the player matches it.
   if(b.count>1)for(let j=0;j<b.count;j++){
    const x=300+30*(j-(b.count-1)*.5)
    const hit=reply&&j<sequenceStep
    const active=demo?j===floor(clock/beatTime()):j===sequenceStep
    const pulse=active&&!still?demo?1:cap(1-abs((clock-lastHit)/beatTime()-1)):0
    const h=hit?6:3+7*pulse
    rect(x-12,294-h,24,h+5,ink,4)
    rect(x-10,296-h,20,h+1,hit?mint:active?gold:paper,2)
   }
  }
  function mist(t,frame=false){
   const p=brushPos()
   const info=relationships.get(b)
   if(info.clean){
    const stain=info.stain,wet=stain>=0
    const color=wet?scenePigment[objects[stain].color]?.[1]||'#b26f44':'#957b78'
    const u=frame?.45:cap(brush.size/23)
    prop(b.subject,p,132,t)
    // Each actual finger stroke dries individual spill pixels. An
    // implement stays under the finger rather than covering the subject.
    for(const cell of brushCells){
     if(frame?cell.x<0:brush.has(cell.i))continue
     const x=p.x+cell.x,y=p.y+cell.y
     const r=6+cell.i*7%9
     oval(x,y+2,r+1,r*.72,'#37173989')
     oval(x,y,r,r*.69,color)
     rect(x-4,y-3,6,2,paper)
    }
    if(info.cloth>=0){
     const q=held&&point?point:brushCells.find(q=>!brush.has(q.i))
     const x=held&&point?cap(q.x,p.x-61,p.x+61):p.x+(q?.x||0)
     const y=held&&point?cap(q.y,p.y-41,p.y+41):p.y+(q?.y||0)
     prop(info.cloth,{x,y},59,t,-.23)
    }
    if(!frame){
     progressUnder(p,p.y+61,105,u)
     if(!held)drawArrow({x:p.x,y:p.y-55},keyForBrush(),mint)
    }
    return
   }
   if(hasCover(b)){
    // Keep the search area in place as the cover moves. Its slow initial
    // movement leaves the remaining strokes over the real subject.
    const u=frame?.65:cap(brush.size/23),dir=p.x>300?-1:1
    const slide=smooth(u),q={x:p.x+dir*(6+76*slide),y:p.y+7+6*slide}
    const size=123-25*slide
    oval(p.x,p.y+46,40,6,'#2e183746')
    prop(b.subject,{x:p.x-dir*9*(1-slide),y:p.y-8*(1-slide)},88,t)
    oval(q.x,q.y+size*.42,size*.39,6,'#2e18374e')
    prop(b.target,q,size,t,dir*(-.05+.24*slide))
    if(!frame){
     // Each row of flecks disappears exactly where a finger has passed.
     for(const cell of brushCells){
      if(brush.has(cell.i)||cell.i%2)continue
      const x=p.x+cell.x,y=p.y+cell.y
      rect(x-4,y-1,8,3,'#44264675',1);rect(x-3,y-2,6,2,'#fff4d5a8',1)
     }
     progressUnder(p,p.y+62,105,u)
     if(!held){
      const y=p.y-57
      if(!keyboardMode)drawArrow({x:p.x-23,y},0,paper)
      drawArrow({x:p.x+(keyboardMode?0:23),y},keyboardMode?keyForBrush():2,mint)
      if(!keyboardMode)line(p.x-13,y,p.x+13,y,paper,3)
     }
    }
    return
   }
   // A clue or an implement belongs beside the hidden subject.
   if(b.target>=0)prop(b.target,{x:p.x+(p.x>300?-91:91),y:p.y+16},90,t,-.14)
   prop(b.subject,p,93,t)
   for(const cell of brushCells){
    if(frame?cell.x<10:brush.has(cell.i))continue
    const i=cell.i,x=p.x+cell.x,y=p.y+cell.y
    const pulse=instant?0:1.4*sin(t*2+i)
    const yy=y+pulse+sin(i*7)*4
    oval(x,yy,17+3*sin(i*3),18+3*cos(i*5),'#777a9fcf')
    oval(x-2,yy-3,16,15,i%3===0?'#a3bbd4f0':'#bac9dcec')
    if(i%3===0)rect(x-10,yy-12,14,3,'#d9e9f6',2)
    if(i%4===0)rect(x+3,yy-9,6,2,paper,1)
   }
   if(!frame){
    progressUnder(p,p.y+62,105,brush.size/23)
    const next=brushCells.find(q=>!brush.has(q.i))
    if(next&&!held)drawArrow({x:p.x+next.x,y:p.y+next.y},keyForBrush(),gold)
   }
  }
  // The launch, interception and chase share physical objects. No part
  // of this sequence is keyed to a level number or a particular gift.
  function petAt(i,p,size,t,dir,run=false){
   if(i<0)return
   const hop=still||!run?0:4*abs(sin(t*13))
   oval(p.x,p.y+size*.44,size*.42,size*.073,'#30112d62')
   c.save();c.translate(p.x,p.y-hop);c.scale(dir,1)
   prop(i,{x:0,y:0},size,t,run&&!still?.063*sin(t*13):0,1,run?1:0)
   c.restore()
  }
  function personAt(role,x,z,pose,t,dir=0,y=278){
   if(role==='alone')return
   const sign=dir||Math.sign(300-x)||1
   if(surface){
    c.save();c.beginPath();c.rect(0,0,600,263);c.clip()
   }
   oval(x,y+3,16*z,4*z,'#30112d5e')
   if(pose==='laugh')portrait(x,y,z,sign,role==='sender','laugh',1,t)
   else if(pose==='reach'||pose==='taste'){
    pilot(x,y,z,pose==='reach'?'grip':'heave',sign,role==='sender')
    reach(role,x,y,{x:x-sign*z*10,y:y-9*z})
   }else pilot(x,y,z,pose,sign,role==='sender')
   if(surface)c.restore()
  }
  function browned(i,p,size,t,heat,angle=0){
   if(item(i)==='pancake'&&!illustrated(i))return hotcake(p,size,angle,heat)
   prop(i,p,size,t,angle)
   grillMarks(p,size,heat,angle)
  }
  function smoke(p,heat,t){
   if(heat<=.05)return
   const speed=still?0:t
   for(let i=0;i<3;i++){
    const u=(.5*speed+.32*i)%1
    c.save();c.globalAlpha*=(.41+.48*heat)*sin(PI*u)
    for(let j=0;j<5;j++){
     const px=p.x+(i-1)*17+6*sin(speed*3+j*.68+i)+u*12
     const py=p.y-20-54*u-j*4
     rect(round(px),round(py),3+heat*3,6,heat>.77?'#754759':paper,1)
    }
    c.restore()
   }
  }
  function spatula(p,side,lift){
   const hx=300-120*side,hy=215-12*lift
   const x=p.x-16*side,y=p.y+25
   for(const [w,col] of [[11,ink],[6,'#b0c8d0'],[2,paper]])line(hx,hy,x,y,col,w)
   for(const [w,col] of [[18,ink],[13,'#b35736'],[5,'#ed925b']])line(hx,hy,hx-48*side,hy+4,col,w)
   dot(hx-40*side,hy+4,4,ink);dot(hx-40*side,hy+4,2,paper)
   c.save();c.translate(x,y);c.scale(side,1);c.rotate(-.2*lift)
   poly(ink,-8,-4,5,-13,48,-13,56,8,1,8)
   poly('#c7dbe0',-3,-3,7,-10,45,-10,50,4,4,4)
   rect(6,2,41,2,paper)
   for(let j=0;j<4;j++)rect(8+j*10,-8,4,8,'#645570',2)
   c.restore()
  }
  function cook(t,frame,u){
   const done=a.finished||s.phase==='resolve',check=sear()
   const side=b.who==='recipient'?-1:1
   const pressure=check?a.heat:min(1.32,charge)
   const level=check?cookTarget():1
   const band=check?.13:catchRange()
   const hot=inWindow(),heldNow=(held||toggle)&&!flight
   const actor=300-208*side
   personAt(b.who,actor,2.28,'fence',t)
   if(a.petIndex>=0&&a.petIndex!==b.subject){
    const q={x:side>0?a.animal.x:600-a.animal.x,y:a.animal.y}
    petAt(a.petIndex,q,87,t,-side)
    if(!still&&a.heat>.38)breath({x:q.x-side*36,y:q.y-5},-side,.48,.55,t,true)
   }
   if(!grill){
    rect(177,227,247,43,ink,8);rect(182,231,237,33,'#605165',5)
    for(const x of [204,396]){dot(x,248,12,ink);dot(x,248,8,'#b89a8f');rect(x-2,240,4,9,paper)}
    oval(300,230,82,13,'#d74241');oval(300,225,93,17,ink)
    oval(300,219,88,15,'#72606c');oval(300,218,80,11,'#492e41')
    line(381,221,442,214,ink,12);line(383,219,440,212,'#975550',6)
   }
   const start=check?{x:300,y:190}:path.start
   const power=heldNow?cap(charge):0
   const kick=still?0:flight?sin(PI*cap(flight*2)):-.31*power
   const blade={x:start.x+15*kick*side,y:start.y-28*kick}
   const p=done&&a.launched?a.end:flight?stateOfSubject():blade
   if(!check){
    spatula(blade,side,kick)
    if(b.who!=='alone'){
     const grip={x:actor+56*side,y:217-12*kick}
     dot(grip.x,grip.y,11,ink);dot(grip.x,grip.y,8,'#efaa76')
     line(grip.x-3,grip.y-3,grip.x+4,grip.y-3,'#ffe1a8',3)
    }
   }
   glow(300,215,42+24*a.heat,'#ff781c')
   oval(p.x,217,31,5,'#4119338f')
   const scorched=check&&relationships.get(b).char
   const warmth=scorched?cap(a.heat+(done?.15:.055)):a.heat
   if(!flight&&(!done||scorched))smoke(p,warmth,t)
   const angle=still?0:flight?(handoff()?PI:2*PI)*flight:done&&handoff()?PI:-.1*power
   browned(b.subject,p,85,t,warmth,angle)
   if(scorched&&warmth>.78){
    // A missed moment on the heat: the dark crust and acrid curls of
    // smoke stay in view even after the burner has been switched off.
    for(let j=0;j<5;j++){
     const h=still?.16*j:(t*.63+j*.2)%1
     const x=p.x+19*sin(6*h+j),y=p.y-18-76*h
     c.save();c.globalAlpha*=.8*sin(PI*h)
     oval(x,y,6+13*h,5+9*h,'#382036')
     oval(x-5,y-4,6+9*h,5+8*h,'#635063');c.restore()
    }
   }
   if(a.heat>.25&&!still&&!flight)for(let i=0;i<5;i++){
    const q=(t*1.8+.2*i)%1
    rect(p.x+(i%2?1:-1)*(25+23*q),p.y+19-29*sin(PI*q),3,3,gold)
   }
   if(b.target>=0&&b.target!==a.petIndex)piece(b,b.target,{x:300+110*side,y:247},78,t)
   if(frame||done||flight)return
   if(!heldNow)drawArrow({x:p.x,y:p.y-51},3,mint)
   if(!check&&heldNow){
    const estimate=world.forecast?.(charge,band)
    if(estimate){
     // This is the real launch, evaluated without advancing any object.
     for(let i=3;i<=9;i++){
      const q=estimate.path.at(i/9)
      dot(q.x,q.y,4,ink);dot(q.x,q.y,2.3,hot?mint:paper)
     }
     if(handoff()){
      const x=estimate.landing.x
      for(let i=1;i<7;i++){
       const u=i/7,X=mix(estimate.end.x,x,u),Y=mix(estimate.end.y,246,u*u)
       dot(X,Y,3.4,ink);dot(X,Y,1.7,hot?mint:paper)
      }
      oval(x,259,25,6,ink);oval(x,258,21,3,hot?mint:gold)
     }
    }
   }
   const w=240,x=180,y=287,span=check?1:1.32,left=x+w*cap((level-band)/span)
   const right=x+w*cap((level+band)/span),needle=x+w*cap(pressure/span)
   rect(x-4,y-4,w+8,18,ink,7);rect(x,y,w,10,'#8f5263',4)
   rect(x,y,w*cap(pressure/span),10,'#e77e4c',3)
   rect(left,y,right-left,10,hot?mint:gold,2)
   rect(round(x+level/span*w)-1,y-2,2,14,paper)
   rect(needle-4,y-6,8,21,ink,3);rect(needle-2,y-4,4,17,paper,2)
   if(hot&&heldNow)readyCheck({x:needle,y:y+18},p)
  }
  function catchScene(t,frame,u){
   const plate=a.plate,ball=a.ball,landing=a.landing,receiver=objects[a.dishIndex]
   const done=a.finished||s.phase==='resolve'
   const x=plate.x,y=plate.y+sin(u*PI)*4
   const xGuide=landing.x
   const food=world.objects[a.foodIndex],meal=takeoff?.kind==='heat'
   const capped=cap(plate.vx/650,-1,1)
   const actor=b.who==='alone'?'alone':b.who==='together'?'recipient':b.who
   const dir=xGuide<300?-1:1
   const personX=cap(x-78*dir,91,509)
   personAt(actor,personX,2.15,done?'lift':abs(plate.vx)>85?'run':'fence',t,dir)
   if(a.petIndex>=0&&a.petIndex!==a.foodIndex){
    const pet=takeoff?.animal?lerp(takeoff.animal,a.animal,smooth(cap(a.progress*3))):a.animal
    petAt(a.petIndex,pet,85,t,pet.x>x?-1:1,a.progress>.2&&!done)
   }
   if(!done&&!frame){
    oval(xGuide,271,54,12,ink);oval(xGuide,270,50,9,inWindow()?mint:gold);oval(xGuide,269,40,5,'#8b6049')
    for(let i=1;i<8;i++){
     const q=a.path.at(mix(a.progress,1,i/8))
     if(q.y>223||q.y-ball.y<24)continue
     dot(q.x,q.y,3.4,ink);dot(q.x,q.y,1.9,paper)
    }
   }
   oval(x,284,49,7,'#281d3655')
   if(receiver)prop(a.dishIndex,{x,y},117,t,still?0:capped*.16)
   else{
    // A bare-handed catch has two open palms instead of an invented prop.
    for(const sign of [-1,1]){
     line(x+sign*39,y+4,x+sign*11,y,ink,19)
     line(x+sign*39,y+4,x+sign*11,y,'#ffd9b0',13)
    }
   }
   const center=done?{x:mix(ball.x,x,u),y:mix(ball.y-11,y-28,u)-17*sin(PI*u)}:
    {x:ball.x,y:ball.y-11*a.progress*a.progress}
   const angle=still?0:(meal?PI:0)+(meal?PI:2*PI)*a.progress
   if(meal)browned(a.foodIndex,center,85,t,food.heat,angle)
   else prop(a.foodIndex,center,72,t,angle)
   if(!done&&!frame){
    if(!a.active){
     for(const sign of [-1,1])drawArrow({x:x+sign*76,y:y+1},sign<0?0:2,paper)
    }else if(!inWindow())drawArrow({x:x+(xGuide>x?72:-72),y:239},xGuide>x?2:0,mint)
    else readyCheck({x,y},center)
   }
  }
  function getAway(t,frame,u){
   const n=a.progress,side=path.side||1
   const start=a.start,plate=takeoff?.plate||start
   const from=takeoff?.animal||{x:side>0?103:497,y:246}
   const approach=smooth(cap(n/.23)),flight=cap((n-.23)/.77)
   const point=flight?path.at(flight):lerp(from,start,approach)
   const face=flight?side:start.x>from.x?1:-1
   const actor=beats[max(0,s.beat-1)]?.who
   const who=actor==='together'?'recipient':actor
   const {loaded,duet}=relationships.get(b)
   const pickup=takeoff?.food>=0&&takeoff.kind==='catch'?takeoff.food:b.target
   // The catcher and the person who threw it both look at the thief.
   // Once it is safely away, glance at one another and break into a laugh.
   const together=duet&&tone==='playful'
   const moving=still?1:smooth(cap((n-.18)/.62))
   const catcher=who==='sender'?-1:1
   for(const m of together?[-1,1]:[1]){
    const second=m<0,role=second?who==='sender'?'recipient':'sender':who
    const place=second?300-catcher*199:cap(start.x+78*side,91,509)
    const x=together?mix(place,300+catcher*m*64,moving):place
    const glance=together&&n>.61
    const dir=glance?-catcher*m:point.x>x?1:-1
    const startle=n-(second?.035:0)
    const pose=!still&&startle>.23&&startle<.41?'jump':startle>.57&&tone==='playful'?'laugh':
     startle>.18?'talk':'idle'
    const y=278-23*moving-(second?5:0)
    const z=2.14+(together?.37:.08)*moving
    personAt(role,x,z,pose,t,dir,y)
    if(!still&&pose==='jump'){
     const h=y-55*z
     for(const q of [-1,0,1])line(x+q*14,h-3,x+q*19,h-11,paper,3)
    }
   }
   if(!loaded&&takeoff?.dish>=0){
    oval(plate.x,plate.y+25,51,7,'#30112d66')
    prop(takeoff.dish,plate,117,t)
   }
   const size=104+10*u
   petAt(b.subject,point,size,t,face,n<1)
   if(flight&&!still&&flight<1)for(const j of [0,1,2]){
    const px=point.x-side*(58+sin(t*14)*4),py=point.y-12+j*13
    line(px,py,px-side*(11+7*(j%2)),py,'#ffffeac8',3)
   }
   const grip={x:cap(point.x+face*size*.31,43,557),y:point.y+size*.1}
   const item=lerp({x:start.x,y:start.y-14},grip,smooth(cap((n-.16)/.11)))
   const scale=85-25*approach,angle=still?0:-.18*face+.07*sin(t*9)
   if(loaded){
    item.x=cap(item.x,48,552)
    prop(b.target,{x:item.x,y:item.y+16},scale*1.42,t,angle)
    item.y-=scale*.14
   }
   if(world.objects[pickup]?.heat>0)browned(pickup,item,scale,t,world.objects[pickup].heat,angle)
   else prop(pickup,item,scale,t,angle)
  }
  function sneaking(t,frame,u){
   const role=b.who==='sender'?'sender':'recipient',side=role==='sender'?1:-1
   const cook=role==='sender'?'recipient':'sender'
   const eating=held||toggle,risk=a.glance>.52&&!still&&!s.assist
   const v=smooth(cap(a.progress)),x=300-151*side
   const peer=300+163*side,face=a.glance>.7?-side:side
   if(!grill&&!surface){
    for(const dir of [-1,1])rect(300+dir*66-6,233,12,52,ink,2)
    rect(197,214,206,30,ink,7);rect(201,218,198,16,'#ae5e4d',5)
    rect(204,219,192,6,'#f8bc7a',3)
   }
   const alarm=still?0:a.glance
   if(alarm>.06){
    c.save();c.globalAlpha*=alarm*.52
    poly('#ffd68694',peer-side*18,182,300-side*54,119,300-side*54,246)
    c.restore()
   }
   personAt(cook,peer,2.46,risk?'talk':'idle',t,face)
   const touching=eating||v>.05
   personAt(role,x+25*side*v,2.27,touching?u>.35?'taste':'reach':'idle',t,side)
   const cont=acts[s.beat+1]?.pilfered
   const p={x:300-side*(cont?23:75)*v-side*(cont?0:33)*u,y:191-17*v-12*sin(PI*v)}
   const grip={x:p.x-side*21,y:p.y+10}
   if(touching)reach(role,x+25*side*v,278,grip,false)
   if(b.target>=0)prop(b.target,{x:300,y:211},87,t)
   else if(!grill)oval(300,209,45,7,'#30112d62')
   browned(b.subject,p,91,t,grill?.55:0,.17*v)
   if(!frame&&!u){
    if(risk){
     for(const z of [-1,0,1]){
      const X=peer-side*(42-abs(z)*5)
      line(X,186+z*8,X-side*12,186+z*17,ink,7)
      line(X,186+z*8,X-side*12,186+z*17,gold,3)
     }
    }else if(!eating)drawArrow({x:p.x,y:p.y-45},3,mint)
    progressUnder(p,min(286,p.y+63),92,v)
   }
  }
  function uncoverScene(t,frame,u){
   const home=brushPos(),dir=cover.x>=home.x?1:-1
   const exposed=uncovered?1:cap(dist(home,cover)/84)
   const p=pulled||home
   const watcher=home.x>300?112:488
   const role=b.who==='together'?'recipient':b.who
   personAt(role,watcher,2.27,uncovered&&!held?'fence':'tuck',t)
   const scale=1+u*.16
   oval(p.x,home.y+54,43,8,'#27133560')
   if(exposed>.3)glow(p.x,p.y,56,'#ffde7d')
   const angle=instant?0:.19*sin(PI*exposed)
   piece(b,b.subject,p,90*scale,t,angle)
   const h=121-13*exposed
   oval(cover.x,cover.y+h*.46,h*.38,8,'#33143e60')
   piece(b,b.target,cover,h,t,.16*dir*exposed)
   if(frame||u)return
   const active=stateOfSubject()
   if(!held){
    const y=active.y<137?active.y+64:active.y-67
    const forward=uncovered?-dir:(home.x<300?1:-1)
    drawArrow({x:active.x+16*forward,y},searchKey(),uncovered?mint:paper)
    line(active.x-6*forward,y,active.x-27*forward,y,ink,5)
    line(active.x-6*forward,y,active.x-27*forward,y,paper,2)
   }
   if(held&&uncovered)progressUnder(p,min(291,p.y+52),62,cap(dist(p,home)/53))
  }
  function liquid(p,progress,t){
   if(a.kind!=='liquid'||b.target<0||!['cup','bottle','memento'].includes(item(b.target)))return
   if(relationships.get(b).clean||b.effect==='spill')return
   const target=path.end
   const v=cap(progress),color=scenePigment[objects[b.subject].color]?.[1]||'#cf7c4b'
   const delta=a.liquid*(still?0:14)
   const x=target.x+delta,y=target.y-11
   if(v>.24&&v<.99&&dist(p,target)<166&&p.y<y-11){
    const dir=x-p.x>0?1:-1
    const start={x:p.x+18*dir,y:p.y}
    for(let i=0;i<7;i++){
     const u=i/7,w=(i+1)/7
     const from={x:mix(start.x,x,u),y:mix(start.y,y,u*u)}
     const to={x:mix(start.x,x,w),y:mix(start.y,y,w*w)}
     line(from.x,from.y,to.x,to.y,color,6)
     line(from.x-1,from.y,to.x-1,to.y,'#ffffff9f',2)
    }
    if(!still)for(let i=0;i<4;i++){
     const f=(t*2+i/4)%1
     dot(x+f*(10+i*3)*(i%2?1:-1),y+8*f-16*sin(PI*f),2.4*f+1,color)
    }
   }
   if(v>.07)oval(x,y+8*(1-v),14+6*v,4,color)
  }
  function reach(role,x,y,grip,tool=false){
   if(role==='alone')return
   const dir=grip.x>x?1:-1
   const start={x:x+dir*14,y:y-53},length=dist(start,grip)
   const hand=tool&&length>114?lerp(start,grip,92/length):grip
   const elbow=lerp(start,hand,.43)
   elbow.y+=min(28,max(9,dist(start,hand)*.16))
   const skin=['#ffd1a6','#fabb84','#dc9462','#b6704d','#8a5342','#ffe3c9','#eba873','#683b34'][uniformFor(d,role==='sender').tone]
   const cuff=lerp(hand,elbow,.22)
   if(hand!==grip){
    for(const [w,col] of [[8,ink],[4,'#d3ebec']])for(const n of [-1,1]){
     line(hand.x,hand.y,grip.x,grip.y+6*n,col,w)
     line(grip.x,grip.y+6*n,grip.x+12*dir,grip.y+5*n,col,w)
    }
   }
   for(const [w,col] of [[18,ink],[12,role==='recipient'?'#c54458':'#8350b3']]){
    line(start.x,start.y,elbow.x,elbow.y,col,w)
    line(elbow.x,elbow.y,hand.x,hand.y,col,w)
   }
   line(cuff.x,cuff.y,hand.x,hand.y,paper,12)
   rect(hand.x-10,hand.y-10,20,20,ink,6)
   rect(hand.x-6,hand.y-6,12,12,skin,3)
  }
  function foodScene(t,frame,u){
   const info=relationships.get(b)
   const done=a.finished,ready=done?smooth(cap(u*1.45)):0
   const p=done?path.end:stateOfSubject()
   const i=b.subject,chef=b.who==='together'?'recipient':b.who
   const guest=chef==='sender'?'recipient':'sender'
   const heat=info.freshChar||info.burned?1:world.objects[i].heat
   const plated=info.plated,serving=info.saved||plated
   const portion=(p,size,r,level=heat)=>{
    if(info.portion)piece(b,i,p,size,t,r)
    else browned(i,p,size,t,level,r)
   }
   if(info.bite){
    const pair=b.who==='together'
    const eating=cap((u-.42)*3)
    const rest=smooth(cap((u-.61)*2.7))
    const size=mix(84,pair?73:59,ready)
    const y=surface?286:279
    for(const sign of pair?[1,-1]:[chef==='sender'?1:-1]){
     const role=pair?sign===1?'sender':'recipient':chef
     const z=2.52+.31*ready
     const x=300-sign*mix(207,pair?95:54,ready)
     const arm=done||!pair||sign===(p.x<300?1:-1)
     const pose=done&&eating>.05&&tone==='playful'?'taste':arm?'reach':'idle'
     personAt(role,x,z,pose,t,sign,y)
     if(!done){
      if(arm)reach(role,x,y,{x:p.x-sign*25,y:p.y+11},true)
      continue
     }
     // Lift one real piece per eater. A missing bite stays missing after
     // the mouth opens, with a few crumbs following the chewing motion.
     const to={x:x+sign*(pair?42:26),y:y-30*z}
     const q=lerp(p,to,smooth(cap(u*2.1)))
     q.x+=sign*17*rest;q.y+=31*rest
     reach(role,x,y,{x:q.x-sign*(pair?17:9),y:q.y+16})
     c.save();c.translate(q.x,q.y);c.rotate(sign*(-.22*ready+.14*rest))
     if(pair){
      c.beginPath();c.rect(sign===1?-size:0,-size,size,2*size);c.clip()
     }
     if(eating>0){
      c.beginPath();c.rect(-size,-size,2*size,2*size)
      c.moveTo(-size*.38*sign+eating*size*.21,-6)
      c.arc(-size*.38*sign,-6,eating*size*.21,0,PI*2)
      c.clip('evenodd')
     }
     portion({x:0,y:0},size,0)
     c.restore()
     if(!still&&eating>0&&u<.97)for(let j=0;j<5;j++){
      const v=cap((u-.42)*2.6-j*.09)
      rect(to.x-sign*(22+v*(j*5-10)),to.y+52*v*v-13*sin(v*PI),4,3,j%2?gold:'#95473b',1)
     }
    }
    if(!done)portion(p,size,-.12)
   }else if(info.pilfered){
    const sign=chef==='recipient'?-1:1
    const x=300-sign*mix(221,189,ready)
    const watcherX=300+sign*176
    personAt(guest,watcherX,2.42,done&&u>.61?'talk':'idle',t,done&&u>.61?-sign:sign)
    personAt(chef,x,2.5,done&&tone==='playful'?'taste':'reach',t,sign)
    const q=lerp(p,{x:x+sign*56,y:216},ready)
    reach(chef,x,278,{x:q.x-sign*21,y:q.y+11},true)
    if(s.repeat+1<b.count&&grill)portion({x:274,y:202},62,.04,.48)
    portion(q,83,.24*sign,grill?.59:heat)
   }else if(serving){
    const sign=path.end.x===300?chef==='recipient'?1:-1:path.end.x<300?1:-1
    const y=surface?281:278
    const goal=lerp(path.end,{x:300,y:y-73},ready)
    const seat=cap(path.end.x-75*sign,64,536)
    const receiver=mix(seat,300-sign*88,ready)
    const cook=mix(300+sign*142,300+sign*88,ready)
    const joined=info.saved||b.who==='together'
    if(joined)personAt(guest,receiver,2.44+.29*ready,u>.71?'taste':'reach',t,sign,y)
    personAt(chef,cook,2.42+.24*ready,u>.55?'idle':'reach',t,-sign,y)
    if(joined)reach(guest,receiver,y,{x:goal.x-sign*(plated?46:25),y:goal.y+(plated?33:14)},true)
    const q=done?goal:{...p}
    if(plated)q.y=mix(q.y,min(q.y,goal.y),smooth(cap((123-abs(q.x-goal.x))/59)))
    if(!done||u<.55)reach(chef,cook,y,{x:q.x+sign*26,y:q.y+13},true)
    if(plated){
     const dish={x:goal.x,y:goal.y+24}
     oval(dish.x,dish.y+21,61,8,'#31163350')
     piece(b,b.target,dish,133,t)
     oval(dish.x,dish.y,36,6,'#31163344')
    }
    // The food is always above the plate, including the last frame.
    portion(q,85,done?-.08:lean)
   }else if(info.forgotten){
    const q=lerp(p,{x:300,y:214},ready)
    personAt(chef,127,2.53,done?'talk':'fence',t)
    oval(q.x,q.y+25,76,16,ink);oval(q.x,q.y+21,73,13,'#625063')
    smoke(q,ready,t);portion(q,91,-.03,ready)
   }
   if(!done)ribbon(t,frame)
  }
  // Show a hand in the same close-up as the mug. Its cuff stays on the
  // edge of the picture and the fingers turn with the handle.
  function holding(p,side,angle,scale=1){
   if(b.who==='alone')return
   const [bright,coat,shadow]=b.who==='recipient'?['#f6848b','#bf405b','#7b3755']:['#c18ef0','#8854bd','#653471']
   c.save();c.translate(p.x,p.y);c.scale(side*scale,scale);c.rotate(angle)
   rect(-510,-23,493,47,ink,8)
   rect(-508,-19,487,39,shadow,6);rect(-506,-19,480,29,coat,6)
   rect(-193,-15,155,6,bright,3)
   rect(-42,-25,24,51,ink,6);rect(-38,-21,17,43,paper,4)
   rect(-37,11,15,9,'#e1a888',2)
   rect(-25,-20,37,42,ink,10);rect(-21,-16,29,34,'#dfa074',7)
   for(let j=0;j<3;j++){
    const y=-16+11*j
    rect(-8,y,24-j*2,14,ink,5);rect(-6,y+2,19-j*2,9,'#ffc992',4)
    rect(-3,y+3,11,3,'#ffecb6',2)
   }
   rect(-19,-23,28,18,ink,7);rect(-16,-19,22,11,'#ffc992',5)
   rect(-12,-18,13,4,'#ffe4ac',2)
   c.restore()
  }
  // A filled vessel persists through additions and stirring. The spoon,
  // ingredient and pouring hand all meet the same surface of the drink.
  function serve(t,frame,u){
   const info=relationships.get(b),i=info.vesselIndex
   const pouring=info.pour,stir=info.stir,done=a.finished
   const pos=stateOfSubject(),control=b.control
   const v=done?1:control==='trace'?marks/path.steps:control==='release'?flight:position
   const fill=pouring?done?1:max(v,a.fill):1
   const color=!illustrated(i)&&typeof memoryReturningProp==='function'&&memoryReturningProp(k,i)?.color||objects[i]?.color
   const [hi,mid,lo]=scenePigment[color]||scenePigment.blue
   const liquid=info.cocoa?'#753933':scenePigment[objects[info.contents]?.color]?.[1]||'#a06745'
   const side=b.who==='recipient'?-1:1
   if(!surface){
    rect(56,260,488,118,ink,9)
    rect(61,265,478,100,'#935143');rect(61,264,478,16,'#e8ab70',4)
    rect(69,266,465,4,'#ffd89b');rect(61,282,478,5,'#64353b')
    for(let j=0;j<10;j++)rect(73+j*48,290,3,70,'#803b3b')
   }
   const y=162+(1-fill)*16
   oval(315,273,129,15,'#33152d55')
   if(illustrated(i))prop(i,{x:300,y:211},177,t)
   else{
    oval(300,265,120,15,ink);oval(300,264,115,12,paper);oval(300,265,92,7,hi)
    oval(401,207,46,45,ink);oval(401,207,41,40,lo)
    oval(399,203,38,36,mid);oval(399,207,24,23,ink);oval(399,207,20,19,'#a56851')
    line(411,174,423,181,hi,5)
    c.save();c.beginPath();c.rect(180,162,240,105);c.clip()
    oval(300,178,112,90,ink);oval(300,177,106,86,lo)
    oval(292,171,96,86,mid);oval(282,177,79,71,mid)
    line(218,199,229,222,hi,9);line(222,207,225,214,paper,4)
    c.restore()
    oval(300,163,112,43,ink);oval(300,162,108,39,hi)
    oval(300,162,100,34,lo);oval(300,161,95,31,paper)
   }
   if(typeof memoryCarriedMark==='function')memoryCarriedMark(k,b,i,illustrated(i)?{x:300,y:211}:{x:313,y:216},illustrated(i)?177:159,0,1,info)
   const opening=illustrated(i)?62:94
   const wave=still?0:cap(a.liquid,-1,1)*3
   if(fill>.01){
    const w=opening*(.75+.25*fill)
    oval(300,y,w,14+14*fill,liquid)
    oval(300,y-1,w-4,11+14*fill,info.cocoa?'#9e5941':'#fff2ba47')
    oval(300,y+1,w-13,10+10*fill,liquid)
    for(let j=0;j<8;j++){
     const q=PI*.25*j+v*PI*2
     oval(300+w*.71*cos(q),y+(.7*wave+12)*sin(q),2+j%3,1.5,'#ffeac195')
    }
    if(!still&&info.cocoa)for(const j of [-1,0,1]){
     const v=(t*.56+j*.31+1)%1
     c.save();c.globalAlpha*=sin(v*PI)*.53
     for(let h=1;h<7;h++){
      const x=300+36*j+5*sin(t+v*4+h*.51),Y=y-41-45*v-h*3
      rect(x,Y,4,4,paper,1)
     }
     c.restore()
    }
   }
   if(stir||info.topping){
    const count=stir?info.portions||0:s.repeat+(done?1:0)
    for(let j=0;j<count;j++){
     const angle=PI*2*(j/max(2,count)+.1+v*(stir?.6:0))
     const p={x:300+opening*.56*sin(angle),y:y+11*cos(angle)}
     oval(p.x,p.y+5,18,7,'#48213875')
     prop(stir?info.garnish:b.subject,p,29,t,.21*sin(angle))
    }
   }
   if(pouring){
    const jug={x:mix(pos.x,300-side*125,u),y:mix(pos.y,182,u)}
    const angle=(1-u)*(.46+v*.62)
    const local=(x,y)=>({x:jug.x+side*(x*cos(angle)-y*sin(angle)),y:jug.y+y*cos(angle)+x*sin(angle)})
    const spout=local(43,-27)
    const hover=sin(PI*v)
    if(v>.06&&!done){
     const X=300+wave*3
     for(let j=0;j<10;j++){
      const f=j*.1,g=f+.1
      line(mix(spout.x,X,f),mix(spout.y,y,f*f),mix(spout.x,X,g),mix(spout.y,y,g*g),liquid,6+7*hover)
      if(j%3!==0)line(mix(spout.x-1,X-2,f),mix(spout.y,y,f*f),mix(spout.x-1,X-2,g),mix(spout.y,y,g*g),'#ffffff5e',2)
     }
     oval(X,y,14+4*wave,5,'#ffd991ab');oval(X,y,8,3,liquid)
    }
    c.save();c.translate(jug.x,jug.y);c.scale(side,1);c.rotate(angle)
    if(illustrated(b.subject))prop(b.subject,{x:0,y:0},96,t)
    else{
     oval(-30,0,25,25,ink);oval(-30,0,20,20,'#e7d5ac');oval(-30,0,12,13,ink)
     poly(ink,-29,-30,49,-30,31,-9,37,36,-33,36)
     poly('#ffe9bc',-24,-25,39,-25,26,-11,31,30,-28,30)
     const h=38*(1-fill)
     rect(-24,27-h,50,h,liquid,2)
     rect(-20,-15,4,37,paper,2)
    }
    c.restore()
    holding(local(-44,0),side,.21*angle,.92)
   }
   if(stir){
    const turn=still?0:PI*2*v
    const spoon={x:300+(pos.x-300)*opening/100,y:162+(pos.y-168)*.53}
    const grip={x:spoon.x-side*57+14*sin(turn),y:spoon.y-75}
    oval(spoon.x,spoon.y+4,14,5,'#fff9cc66')
    line(spoon.x,spoon.y+2,grip.x,grip.y,ink,13)
    line(spoon.x,spoon.y+1,grip.x,grip.y,'#b6d3db',8)
    line(spoon.x,spoon.y,grip.x,grip.y,paper,2)
    dot(grip.x,grip.y,8,ink);dot(grip.x,grip.y,5,'#e9fdf9')
    holding({x:grip.x+side*7,y:grip.y+12},side,.12+.06*sin(turn),.85)
   }else if(info.topping&&!done){
    const pull=flight?cap(flight*4):0
    const hand=lerp(path.start,{x:path.start.x-side*177,y:path.start.y-55},pull)
    holding({x:hand.x-side*26,y:hand.y-3},side,-.18,.79)
   }
   if(!done)ribbon(t,frame)
  }
  function waitTogether(t,frame,u){
   const info=relationships.get(b)
   const seat=info.seat>=0,warm=frame?.52:position
   const p=stateOfSubject()
   const pulse=still?0:sin(4*t)
   if(seat){
    for(const side of [1,-1]){
     if(!info.seatedTogether&&b.who!=='together'&&side!==(b.who==='sender'?1:-1))continue
     onLuggage(b,300-(info.singular?87:138)*side,2.48,side,info.seat,t,'',warm)
    }
   }else cast(b,t,0,0)
   if(info.delay){
    // No rising plane or speed streaks. The transport remains parked
    // while the seconds move around the clock at the waiting point.
    const plane=item(b.subject)==='plane',x=seat&&info.singular?503:300,y=seat&&info.singular?166:193
    const size=seat&&info.singular?85:107
    if(plane){
     rect(x-size*.84,y+22,size*1.68,14,'#392e4f',2)
     rect(x-size*.82,y+23,size*1.64,3,'#83a4bd')
     for(let i=-3;i<=3;i++)rect(x+i*19-5,y+31,10,2,paper)
    }
    oval(x,y+26,size*.54,8,'#3c24329f')
    if(plane)for(const dx of [-19,18]){
     line(x+dx,y+8,x+dx,y+22,ink,4)
     dot(x+dx,y+22,5,ink);dot(x+dx,y+22,2,paper)
    }
    piece(b,b.subject,{x,y},size,t,plane&&!illustrated(b.subject)?.42:0)
    const cx=300,cy=108
    const a=2*PI*(still?warm:t*.21)-PI*.5
    glow(cx,cy,71,'#efb765')
    dot(cx,cy,34,ink);dot(cx,cy,30,'#df8059');dot(cx,cy,27,paper)
    for(let j=0;j<12;j++){
     const angle=PI*j/6
     dot(cx+23*cos(angle),cy+23*sin(angle),j%3?1.45:2.5,ink)
    }
    line(cx,cy,cx+14,cy,ink,5)
    line(cx,cy,cx,cy-18,ink,3)
    line(cx,cy,cx+19*cos(a),cy+19*sin(a),'#bc3852',2.7)
    dot(cx,cy,4,ink)
   }
   if(b.target>=0&&illustrated(b.target)&&b.target!==info.seat)prop(b.target,{x:300,y:info.delay?226:122},76,t)
   if(frame||u)return
   if(info.singular&&!info.delay)glow(p.x,p.y,48,'#ffde8c')
   if(!held&&!toggle)drawArrow({x:p.x,y:cap(p.y-62+pulse*2,66,285)},3,mint)
   progressUnder(p,seat?293:p.y+56,91,warm)
  }
  function grate(i,p,t){
   const {x,y}=p
   oval(x,y+16,66,15,'#2a193565')
   if(illustrated(i))return prop(i,p,108,t)
   oval(x,y+7,61,19,ink);oval(x,y+5,57,17,'#63536d')
   oval(x,y,61,19,ink);oval(x,y,55,15,'#92b4c3')
   oval(x,y,45,10,'#34253c')
   for(const j of [-3,-2,-1,0,1,2,3]){
    const h=11-j*j*.5
    line(x+j*12-3,y+h,x+j*12+3,y-h,'#92b4c3',4)
    line(x+j*12-4,y+h-1,x+j*12+2,y-h-1,'#d5ffff',1)
   }
  }
  function retrieve(t,frame,u){
   const info=relationships.get(b)
   const done=a.finished,bottom=path.start
   const person=b.who==='recipient'?431:169
   personAt(b.who,person,2.17,done?'lift':'fence',t)
   if(info.drain){
    const pos=done?path.end:stateOfSubject()
    grate(b.target,path.end,t)
    if(!done)ribbon(t,frame)
    else{
     const p={x:pos.x,y:pos.y-17*sin(PI*u)+7*u}
     piece(b,b.subject,p,79-31*u,t,u*.31,1-u*.52)
    }
    return
   }
   if(info.drainIndex>=0)grate(info.drainIndex,bottom,t)
   const q=stateOfSubject()
   const sway=still?0:.42*a.tilt+.09*sin(3*t)
   const higher=cap((position-.09)*3)
   const tool={x:q.x+9,y:q.y-33-31*(1-higher)}
   const mark={x:q.x-8+17*sin(sway),y:q.y+14*higher}
   if(info.magnet){
    line(tool.x,tool.y-12,tool.x+32*sway,0,ink,6)
    line(tool.x,tool.y-12,tool.x+32*sway,0,'#f0cd8b',2)
   }
   piece(b,b.target,tool,70,t,info.magnet?PI:0)
   piece(b,b.subject,mark,66,t,sway)
   if(!still&&higher>.01&&higher<1){
    for(const side of [-1,1])line(mark.x+side*29,mark.y-15,mark.x+side*36,mark.y-19,gold,3)
   }
   if(!done)ribbon(t,frame)
  }
  // A team carries the load between them. Place the actual obstacle
  // under their feet or at the door jamb, rather than beside the cargo.
  function transport(t,frame,u){
   const info=relationships.get(b),done=a.finished
   const pos=stateOfSubject()
   const climb=info.staircase
   let floorAt=()=>278,slope=0
   if(climb){
    const sign=path.end.x>=path.start.x?1:-1
    const top=path.end.y<path.start.y?path.end:path.start
    const dir=top===path.end?sign:-sign
    const n=10,span=510
    const start=300-dir*255
    const step=13,floor=309
    slope=-dir*.235
    floorAt=x=>floor-step*cap(Math.floor((x-start)*dir*n/span),0,n)
    c.save();c.translate(start,floor);c.scale(dir,1)
    rect(-114,0,115,59,ink,3);rect(-114,4,114,53,'#925048')
    for(let i=0;i<=n;i++){
     const x=round(i*span/n),y=-round(i*step),width=i===n?290:Math.ceil(span/n)+1
     rect(x,y,width,375-floor-y,ink,3)
     rect(x+4,y+4,width-3,370-floor-y,'#70404b',2)
     rect(x+5,y+7,width-4,11,'#ac6549')
     rect(x-4,y-4,width+6,11,ink,3)
     rect(x,y,width+1,5,'#f5b875')
     if(i%2===0){
      rect(x+5,y-65,10,63,ink,2);rect(x+8,y-62,5,59,'#b36d57')
     }
    }
    line(3,-62,span+15,-62-step*n,ink,13);line(3,-62,span+15,-62-step*n,'#e49a6b',6)
    c.restore()
    if(illustrated(b.target))prop(b.target,{x:300+dir*173,y:160},115,t)
   }else{
    const x=path.end.x
    if(illustrated(b.target))prop(b.target,{x,y:169},218,t)
    else{
     rect(x-87,61,174,230,ink,8);rect(x-82,66,164,221,'#d88963',4)
     rect(x-76,70,152,212,'#844351');rect(x-68,77,136,204,ink)
     rect(x-62,82,124,189,'#ffdb99');rect(x-62,214,124,57,'#cf8061')
     for(const side of [-1,1])rect(x+side*77-2,72,3,203,'#f4b474')
     rect(x-88,278,176,13,ink,2);rect(x-84,282,168,5,'#f3b972')
    }
   }
   const shake=done&&info.stuck&&!still?sin(5*PI*u)*(1-u):0
   const load={x:pos.x+5*shake,y:pos.y-13*sin(PI*u)}
   const tilt=slope+(still?0:.23*a.tilt+.09*shake)+(!climb&&info.stuck?-.12:0)
   for(const sign of [-1,1]){
    if(info.carriers!=='together'&&info.carriers!==(sign<0?'sender':'recipient'))continue
    const x=cap(load.x+sign*111,45,555),y=floorAt(x)
    oval(x,y+1,30,6,'#27132d55')
    pilot(x,y,1.94,done&&info.stuck?'talk':'fence',-sign,sign<0)
   }
   c.save();c.translate(load.x,load.y);c.rotate(tilt)
   if(info.sofaLoad&&!illustrated(b.subject))c.scale(1.45,.84)
   piece(b,b.subject,{x:0,y:0},info.sofaLoad?125:107,t)
   c.restore()
   if(!done)ribbon(t,frame)
   else if(info.stuck)for(const d of [-1,1]){
    const edge=load.x+d*82
    line(edge,load.y-21,edge+d*10,load.y-27,gold,4)
    line(edge-d*4,load.y-30,edge+d,load.y-41,paper,4)
   }
  }
  function ribbon(t,frame=false){
   const kind=b.control,shooting=kind==='release',intercept=kind==='intercept'
   const keyboardPath=kind==='carry'||kind==='steady'||kind==='trace'
   const target=path.end
   const atRest=instant||quiet
   const info=relationships.get(b)
   const physical=info.recover||info.staircase||info.doorway||info.serving
   const subject=shooting&&!flight?path.start:frame&&!physical&&!info.beverage?path.at(.52):stateOfSubject()
   const span=path.length
   const travel=frame?.52:shooting?flight?flight:charge:keyboardPath&&kind!=='steady'?marks/path.steps:position
   const {circuit:orbit,shape,prepare,conceal,expression,voice,wear,foundUnder,dish,targetDish,beverage,topping,reactionTarget}=relationships.get(b)
   if(orbit)circuit(b,path,travel,t)
   if(conceal)hidingPlace(b,target,1,t)
   if(shape||prepare)artwork(b,path,travel,t,0,stroke)
   if(foundUnder>=0&&path.stash&&dist(path.stash,target)>82){
    oval(path.stash.x,path.stash.y+52,54,7,'#30112d5b')
    piece(b,foundUnder,{x:path.stash.x,y:path.stash.y+7},123,t,-.05)
   }
   if(kind==='stay'||kind==='steady'&&held){
    c.save();c.globalAlpha*=position*(quiet?.48:.56)
    glow(subject.x,subject.y,126+83*position,'#ffe2a1');c.restore()
   }
   const animal=/^(?:dog|cat)$/.test(item(b.subject))
   // On a moving object watch how the launch or catch lines up, even
   // when sound and colour are unavailable. The arc fills into the mark.
   if(!frame&&!flight&&(intercept||shooting&&(held||toggle))){
    const value=intercept?position:charge
    const precision=cap(1-abs(1-value)/catchRange())
    for(const [r,w,col] of [[41,6,ink],[41,3,precision>0?mint:gold]]){
     c.beginPath();c.arc(target.x,target.y,r,-PI*.5,PI*(2*cap(value)-.5))
     c.strokeStyle=col;c.lineWidth=w;c.stroke()
    }
   }
   const n=Math.ceil(span/14)
   if(!frame&&kind!=='stay')for(let j=1;j<n;j++){
    const u=j/n,p=path.at(u),passed=u<=travel
    if(dist(p,subject)<(shape?11:31)||dist(p,target)<(shape?10:30)||shape&&passed)continue
    const r=shape?1.9:passed?2.2:2.6
    dot(p.x,p.y,r+1.2,shape?'#44203b8f':ink);dot(p.x,p.y,r,shape?'#fff8e6c9':passed?mint:paper)
   }
   if(keyboardPath&&!frame)for(let i=1;i<path.steps;i++){
    const q=path.trail[i]
    if(dist(q,subject)<(shape?10:31)||dist(q,target)<(shape?10:27)||shape&&i<=marks)continue
    const on=i<=marks
    const next=marks+1===i
    const r=next?7:shape?4.5:5.5
    dot(q.x,q.y,r,ink);dot(q.x,q.y,r-2,on?mint:next?gold:paper)
   }
   const allowed=intercept||shooting?inWindow():kind==='carry'&&held&&canDrop(dist(subject,target))
   if(expression&&b.target>=0&&!reactionTarget)piece(b,b.target,{x:300,y:257},77,t)
   if(kind!=='stay'||b.target>=0&&!expression){
    if(!frame&&!flight&&!shape)focusMark(target,allowed,t,b.target<0||orbit||conceal?dist(subject,target):0)
    if(shape&&!frame&&marks>0){dot(target.x,target.y,7,ink);dot(target.x,target.y,5,mint)}
    if(b.target>=0&&!orbit&&!shape&&!conceal&&!expression&&!beverage&&!physical&&!info.drain){
     const offset=(target.x>300?-31:31)*smooth(cap((86-dist(subject,target))/48))
     const size=frame||targetDish?87:70
     const p={x:target.x+(dish?0:offset),y:target.y+(dish?-15:targetDish?19:abs(offset)*.45)}
     oval(p.x,p.y+size*(targetDish?.19:.45),size*.36,5,'#30112d59')
     piece(b,b.target,p,size,t)
    }
   }
   if(shooting&&!frame&&!flight&&(held||toggle)){
    const projected=path.at(charge)
    if(charge>1){
     const q=path.at(.86)
     projected.x=cap(target.x+(target.x-q.x)*(charge-1)/.14,50,550)
     projected.y=cap(target.y+(target.y-q.y)*(charge-1)/.14,70,290)
    }
    if(!allowed&&dist(projected,subject)>24){
     if(!expression)prop(b.subject,projected,42,t,b.effect==='spin'?charge*PI*2:0,.48)
     dot(projected.x,projected.y,6,ink)
     dot(projected.x,projected.y,4,paper)
    }
   }
   if(!beverage)liquid(subject,travel,t)
   const attached=frame||held||toggle
   const pulse=atRest?0:sin(t*3.6)
   const size=shape||topping?44:wear==='scarf'?47:animal?94:dish?90:frame?91:attached?75:70
   if(!frame&&!flight){
    c.save();c.globalAlpha*=attached?.45:.73
    glow(subject.x,subject.y,47+3*pulse,attached?mint:'#fff3be');c.restore()
    if(keyboardPath){
     const dir=direction()
     const x=subject.x+[-42,0,42,0][dir],y=cap(subject.y+[0,-42,0,42][dir],62,292)
     if(!held||keyboardMode)drawArrow({x,y},dir,mint)
    }else if(!attached&&!intercept){
     const y=subject.y>101?subject.y-44:subject.y+44
     drawArrow({x:subject.x,y:y+2*pulse},subject.y>101?3:1,paper)
    }
    if(kind==='stay'||kind==='steady')progressUnder(subject,min(298,subject.y+size*.51),64,position)
   }
   const tilt=atRest?0:shooting&&flight?b.effect==='spin'?2*PI*flight:.25*sin(flight*PI):
    a.kind==='balance'?.45*a.tilt+.03*pulse:a.kind==='liquid'?a.liquid*.25+travel*.9:
     a.kind==='weather'?a.wind*.19+a.sway*.09:lean+.04*pulse
   if(a.kind==='balance'&&held&&a.tension>.46&&!frame&&!still){
    const dir=a.tilt>0?-1:1
    drawArrow({x:subject.x+dir*53,y:subject.y},dir>0?2:0,gold)
   }
   if(beverage&&!topping||physical){
    if(!frame&&allowed)readyCheck(target,subject)
    return
   }
   if(shape||prepare)nib(held&&stroke.length?stroke.at(-1):subject,-.66+.21*tilt)
   else if(expression){
    if(voice==='hush')resonance(subject,.55+.36*position,mint,true)
    else if(voice==='glance'){
     const {x,y}=subject
     glow(x,y,36,gold)
     poly(ink,x-11,y,x,y-5,x+11,y,x,y+5)
     poly(paper,x-7,y,x,y-3,x+7,y,x,y+3)
     dot(x,y,2.3,ink)
    }
    else breath(subject,b.who==='recipient'?-1:1,1.4,1,t,voice==='whisper')
   }else if(orbit)racePet(b,path,travel,subject,size,t)
   else{
    const stride=animal&&kind!=='stay'&&playing()?(path.at(cap(travel+.08)).x>=path.at(cap(travel-.08)).x?1:-1):0
    const shadow=animal?max(236,subject.y+size*.43):subject.y+size*(dish?.2:.45)
    const weight=cap(1-abs(shadow-subject.y-size*.43)/160,.42,1)
    if(!wear)oval(subject.x,min(305,shadow),size*.39*weight,size*.068*weight,'#30112d5e')
    const cooked=world.objects[b.subject].heat
    if(cooked)browned(b.subject,subject,size,t,cooked,tilt)
    else piece(b,b.subject,subject,size,t,tilt,1,0,stride,drawing)
   }
   if(allowed&&!frame&&!flight)readyCheck(target,subject)
  }
  function scene(t,frame=false){
   const resolving=['resolve','finale','done'].includes(s.phase)
   const u=s.phase==='resolve'?instant?1:smooth(clock/after()):resolving?1:0
   const info=relationships.get(b)
   const weather=info.canopy>=0
   const progress=cap((s.done+(!auto&&weather&&!resolving?position:0))/total)
   drawMemoryScenery(k,t,progress,b)
   const landing=a.kind==='catch'?smooth(cap(a.progress*2)):a.kind==='snatch'?1:0
   const service=info.serving&&(info.saved||info.plated)?smooth(cap(u*1.45)):0
   support(b,t,landing?{x:mix(300,138,landing),scale:mix(1,.7,landing)}:
    service?{x:mix(300,112,service),scale:mix(1,.66,service)}:info.pilfered?{x:300,scale:1}:null)
   if(a.kind==='catch')catchScene(t,frame,u)
   else if(a.kind==='snatch')getAway(t,frame,u)
   else if(a.kind==='stealth')sneaking(t,frame,u)
   else if(searching())uncoverScene(t,frame,u)
   else if(a.kind==='heat'&&(b.control==='release'||sear()))cook(t,frame,u)
   else if(info.beverage)serve(t,frame,u)
   else if(info.delay||info.seat>=0&&b.control==='stay'&&!info.expression)waitTogether(t,frame,u)
   else if(info.recover||info.drain)retrieve(t,frame,u)
   else if(info.staircase||info.doorway)transport(t,frame,u)
   else if(info.serving)foodScene(t,frame,u)
   else if(weather){
    sharedRoof(b,t,resolving?1:position,a.wind)
    if(!resolving&&!frame){
     const p=stateOfSubject()
     glow(p.x,p.y,55,'#ffe999')
     if(held||toggle)progressUnder({x:300,y:0},293,110,position)
     else drawArrow({x:p.x,y:cap(p.y-43,65,286)},3,mint)
    }
   }else if(b.control==='echo')repeatGesture(t,frame,u)
   else if(relationships.get(b).expression){
    const hold=b.control==='stay'
    const actor=b.who==='recipient'?2:0
    const progress=frame?.55:hold?position:b.control==='release'?flight:held?cap(dist(point,path.start)/path.length):marks/path.steps
    conversation(b,t,resolving?1:progress>.52&&!hold?2-actor:actor,resolving?1:.42+.58*progress,u)
    if(!resolving)ribbon(t,frame)
   }else if(relationships.get(b).wear){
    wardrobe(b,path,u,t,false,!resolving)
    if(!resolving)ribbon(t,frame)
   }else{
    if((!resolving||!shelter(b))&&!relationships.get(b).ceramic)cast(b,t,frame?.55:playing()?.5:0,u)
    if(prev&&prev.subject!==b.subject&&prev.subject!==b.target&&prev.pos.alpha>0){
     const q=prev.pos
     if(dist(path.start,q)>72&&dist(path.end,q)>72)prop(prev.subject,q,43,t,q.angle,.77)
    }
    if(resolving){resolvePicture(b,path,u,t,false,stroke,drawing,world.objects[b.subject].heat);if(shelter(b))cast(b,t,1,u)}
    else if(b.control==='uncover')mist(t,frame)
    else ribbon(t,frame)
   }
   if(info.dropped>=0&&world.objects[info.dropped].visible){
    const q=world.objects[info.dropped]
    if(q.x!=null){
     const pos={x:q.x,y:cap(q.y,235,266)}
     oval(pos.x,pos.y+21,34,6,'#351a356a')
     piece(b,info.dropped,pos,54,t,.22)
    }
   }
   if(typeof memoryForeground==='function')memoryForeground(k,t,progress,b)
   if(frame||auto)return
   if(s.phase==='finale'||s.phase==='done'){
    if(report){
     rect(189,18,222,48,ink,16)
     for(let j=0;j<3;j++)star(226+42*j,41,16,report.stars>j?gold:'#78516a')
     fitInk(report.score,370,41,68,22,paper)
    }
   }else hud(t)
  }
  function draw(t,dt){
   step(cap(num(dt),0,.075))
   c.save();try{scene(instant?0:s.elapsed)}finally{c.restore()}
  }
  // Snapshot values make controls inspectable without exposing live objects.
  function status(brief=false){
   if(brief)return {subject:{...stateOfSubject()},destination:{...path.end},
    direction:directions[searching()?searchKey():b.control==='uncover'?keyForBrush():direction()],
    plate:{...a.plate},uncovered,glance:a.glance,window:inWindow(),position,charge,held,toggle,watching:showing(),light:echoLight()}
   return {subject:{...stateOfSubject()},destination:{...path.end},control:b.control,kind:a.kind,
    points:path.trail.map(p=>({...p})),direction:directions[searching()?searchKey():b.control==='uncover'?keyForBrush():direction()],
    nodes:path.nodes.map(p=>({...p})),light:echoLight(),watching:showing(),mist:brushPos(),
    mode:relationships.get(b).mode,voice:relationships.get(b).voice,
    active:a.active,plate:{...a.plate},ball:{...a.ball},animal:{...a.animal},landing:{...a.landing},
    heat:a.heat,glance:a.glance,progress:a.progress,range:catchRange(),tilt:a.tilt,wind:a.wind,fill:a.fill,sear:sear(),
    cover:{...cover},search:searching(),uncovered,hidden:brushPos(),pulled:pulled?{...pulled}:null,
    objects:world.objects.map(q=>({...q})),history:world.history.map(q=>({...q,start:{...q.start},end:{...q.end},landing:{...q.landing}})),
    marks,charge,position,flight,held,toggle,window:inWindow(),elapsed:clock}
  }
  // Seek a private physical rehearsal of the score. A review of a later
  // beat still has the same warm ingredient, landing and stolen object as
  // a continuous play-through. No rendering or input during fast-forward.
  function rehearse(v){
   const scale=a.kind==='catch'?1.49*Math.sqrt(a.substance):
    a.kind==='snatch'?1.83:a.kind==='stealth'?3.6:sear()?4.7:2.1
   let remaining=(v-previewTime)*scale
   while(remaining>.00001){
    const dt=min(.086,remaining)
    const u=v-remaining/scale
    world.tick(dt,{held:a.kind!=='stealth'||a.glance<=.49,progress:u,
     x:a.kind==='catch'?a.landing.x:path.at(u).x,instant:false})
    remaining-=dt
   }
   previewTime=v
   const firing=b.control==='release'&&['heat','projectile'].includes(a.kind)
   const aim=1+catchRange()*(s.repeat%2===0?.39:-.6)
   if(v>.64&&firing&&!a.launched){
    world.launch(aim,catchRange())
    path=a.path
   }
   if(searching()){
    const home=brushPos(),sign=home.x>300?-1:1
    cover={x:home.x+109*sign*smooth(cap(v*1.9)),y:home.y}
    uncovered=v>=.52
    pulled=uncovered?{x:home.x-72*sign*smooth(cap((v-.52)/.48)),y:home.y}:null
   }
   if(v>=1&&!a.finished){
    world.resolve({accuracy:.96,charge:aim,x:pulled?.x})
    previewSolved=true
   }
  }
  function seek(i,repeat,v){
   const id=i+'/'+repeat
   if(id!==previewKey||v<previewTime||previewSolved&&v<1){
    world.reset();takeoff=null;prev=null
    for(let ix=0;ix<=i;ix++){
     const n=ix===i?repeat+1:beats[ix].control==='echo'?1:beats[ix].count
     for(let j=0;j<n;j++){
      s.beat=ix;s.repeat=j;startAction()
      previewTime=0;previewSolved=false
      if(ix===i&&j===repeat)break
      rehearse(1)
      takeoff=previousAction()
     }
    }
    previewKey=id
   }
   rehearse(v)
  }
  // A disposable preview paints the same controls without polling devices,
  // speaking, changing a record, or running the completion callback. Seeking
  // directly to a gesture is also how the editor reviews a wordless frame.
  if(auto)return function previewFrame(t,dt,checking=false,j,keepsake=''){
   const time=instant?0:max(0,num(t))
   // Show every actual repeat in the editor. Echo already lays out a full
   // phrase in one pass. Other repetitions each have a distinct route.
   const spans=beats.map(q=>q.control==='echo'?1:q.count)
   const totalTime=spans.reduce((sum,n)=>sum+3.45+(n-1)*1.6,0)
   let elapsed=time%totalTime,i=0
   while(i<beats.length-1&&elapsed>=3.45+(spans[i]-1)*1.6){
    elapsed-=3.45+(spans[i]-1)*1.6;i++
   }
   if(checking)i=cap(floor(j??beats.length/2),0,beats.length-1)
   const phase=keepsake==='end'?spans[i]:keepsake==='intro'?.28:checking?.42:instant?.38:elapsed*spans[i]/(3.45+(spans[i]-1)*1.6)
   const repeat=min(spans[i]-1,floor(phase)),amount=phase-repeat,v=cap(amount/.73)
   seek(i,repeat,v)
   s.done=beats.slice(0,i).reduce((n,a)=>n+a.count,0)+(b.control==='echo'?v*b.count:repeat+v)
   s.phase=amount<.73?'play':'resolve'
   clock=playing()?v*(b.count+.35)*beatTime():after()*(amount-.73)/.27
   position=smooth(v);marks=floor(position*path.steps)
   point=path.at(position);held=true
   charge=cap(v/.64);flight=b.control==='release'&&v>.64?(v-.64)/.36:0;land=1
   if(b.control==='uncover'){
    brush.clear()
    for(let n=0;n<floor(35*v);n++)brush.add(n)
    point={x:brushPos().x+52*sin(v*PI*5),y:brushPos().y+80*(v-.5)}
   }
   c.save()
   try{
    scene(time,checking)
    if(checking||!playing()||instant)return
    const n=echoLight()
    const aim=a.kind==='snatch'?null:a.kind==='catch'?a.plate:searching()?stateOfSubject():sear()?{x:300,y:190}:
     b.control==='echo'?path.nodes[n]:b.control==='intercept'?(inWindow()?path.end:null):
     b.control==='release'?(flight?null:path.start):b.control==='trace'?lastNode():point
    if(aim)cursor(aim.x,aim.y)
   }finally{c.restore()}
  }
  return {state:s,world:{status},draw,tap,move,up,cancel,key,keyup,begin,solvedView:draw,
   ...(k.rehearsal?{advance:dt=>step(cap(num(dt),0,.075))}:{}),
   wantsHold:()=>a.kind==='catch'||a.kind==='stealth'||['carry','trace','steady','stay','release','uncover'].includes(b.control),
   finished:()=>s.phase==='done'}
 }
 let keepsake
 // Arrival and keepsake illustrations use the same physical outcome as play.
 function cameo(t,end=false){
  const i=end?beats.length-1:0,b=beats[i],path=paths[i][0]
  const time=instant?0:t
  const u=end?instant?1:smooth(t*1.55):0
  const v=end?1:instant?.44:.15+.38*(1-cos(t*1.6))*.5
  const info=acts[i]
  if(['catch','stealth','snatch','heat'].includes(kinds[i])||kinds[i]==='search'&&hasCover(b)||info.canopy>=0||
     info.beverage||info.delay||info.seat>=0||info.recover||info.drain||info.staircase||info.doorway||info.dropped>=0||info.serving){
   keepsake??=build(gameAPI(),true)
   return keepsake(time,0,true,i,end?'end':'intro')
  }
  c.save()
  try{
   drawMemoryScenery(k,time,(i+v)/beats.length,b)
   support(b,time)
   if(b.control==='echo'){
    const n=instant?0:floor(time*1.6)%b.count
    echoScene(b,path,time,end?-1:path.sequence[n],.8,u)
    return
   }
   if(relationships.get(b).expression){
    conversation(b,time,end?1:b.who==='recipient'?2:0,.9,u)
    return
   }
   if(relationships.get(b).wear){
    wardrobe(b,path,u,time,true,!end)
    if(!end)piece(b,b.subject,path.at(v),101,time)
    return
   }
   if(relationships.get(b).shape||relationships.get(b).prepare){
    artwork(b,path,end?1:v,time)
    if(!end)nib(path.at(v),-.65)
    return
   }
   if(!end||!shelter(b))cast(b,time,v,u,true)
   if(end){
    resolvePicture(b,path,u,time,true)
    if(shelter(b))cast(b,time,v,u,true)
   }else{
    const pos=path.at(v)
    if(relationships.get(b).circuit){
     circuit(b,path,v,time,true)
     racePet(b,path,v,pos,105,time)
    }else{
     if(b.target>=0)piece(b,b.target,path.end,102,time)
     const tilt=instant?0:b.effect==='spin'?PI*2*v:b.effect==='spill'?.68*v:.08*sin(t*3)
     piece(b,b.subject,pos,105,time,tilt)
    }
   }
  }finally{
   try{
    if(typeof memoryForeground==='function')memoryForeground(k,time,cap((i+v)/beats.length),b)
   }finally{c.restore()}
  }
 }
 const preview=()=>build(gameAPI(),true)
 return {...card,composed:true,quiet,directed:true,timed:true,specialist:'composed',artScope:'all',
  stageArt:k.stage||null,chapterTips,keyboard,tip,goal,cameo,preview,build}
}
