// Evidence used only by the server, while choosing between drafts. A place
// or a prop can corroborate a proposal. Neither alone establishes a verb.
const normalize=s=>String(s||'').normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLowerCase()
const clauseBreak=/[.?!;，。！？；,]|\b(?:but|yet|then|instead (?=we )|actually (?=we )|so|and (?=i |we |you |he |she |they )|pero|luego|en cambio|mais|puis|en fait)\b|不过|不過|但(?:是)?|[结結]果|[后後][来來]|最後|最后|反而|而是/u
// Scope each cue to its own clause. Attempts such as "tried to catch"
// remain admissible. The outcome of that attempt is a separate question.
const unplayed=/\b(?:none of|neither|ni|no one|nobody|personne|aucun|n'a|n'ont|interdit|banned|prohibited|pretend|saw|had wanted|used to|would have|mentioned|didn't|did not|doesn't|wasn't|weren't|couldn't|can't|hadn't|not|never|instead of|wanted to|if|almost|nearly|without|pretended|wished|imagined|expected|proposed|rather than|meant to|thought (?:we|you|i|it)|planned|planning|going to|supposed to|hoped to|talked about|dreamed of|skipped|cancell?ed|avoided|watch(?:ed|ing)|no|nunca|queríamos|pensamos|en vez de|sin|pas|jamais|au lieu de|sans|voulait|devait)\b|(?:本[来來]|原[来來]想|以[为為]|打算|[计計][划劃]|想要|[准準][备備]|[没沒](?:有|能|去)?|並未|并未|不是|不要|[从從]未|如果|差[点點]|取消|而非|旁[观觀])/u
const factual=s=>s.replace(/\b(?:not only|couldn't stop|never forget|never forgot|no matter|sin embargo)\b|不小心|忍不住|[从從][没沒]忘[记記]?/gu,' ')
const eventName={sport:'rally',grill:'simmer'}
const verbs={
 snap:/\b(?:photograph(?:ed|ing|iait|iais|ions|ié|iée|ier)|taking (?:one |a |the |our )?(?:photo|picture|selfie)|took (?:one |a |the |our |another |your |my |some )?(?:group )?(?:photos?|pictures?|selfies?)|snapp(?:ed|ing) .{0,30}(?:photos?|shots?|pictures?)|shutter (?:clicked|went)|clicked the shutter|got .{1,36}in (?:the|one) (?:shot|frame)|sacamos (?:una |la )?foto|tom(?:é|amos) (?:una |la )?foto|fotografiamos|pris (?:une|la) photo)(?!\p{L})|拍(?:照|[摄攝]|合照|照片)|拍(?:了|下).{0,10}(?:照|照片|[张張]|相片)|合影|按下快[门門]/u,
 tend:/\b(?:water(?:ed|ing) (?:the |my |your |our |each |all )?.{0,30}(?:herbs?|seed(?:ling)?s?|pots?|plants?|basil|garden|roses?|cact(?:us|i)|flowers?)|planted(?= .{0,36}\b(?:flowers?|seeds?|sprouts?|seedlings?|plants?|garden|saplings?|trees?|basil|mint|herbs?|roses?|sunflowers?|daisies|tulips?|cact(?:us|i)|succulents?|bulbs?|tomatoes|beans?|carrots?|peas|peppers?|orchids?|lilies|pots?)\b)|repott(?:ed|ing)|arros(?:ait|ais|ions|é|er|aient)|planté|reg(?:amos|aba|aste|abas|ué|ando)|plantamos)(?!\p{L})|[浇澆](?:了|水|花|灌)?|种下|種下/u,
 herd:/\b(?:herd(?:ed|ing)|round(?:ed|ing) up|drove(?= .{1,62}\b(?:through|towards?|inside|into|back to|out of|to) (?:the |a |our |their )?(?:gate|pen|field|paddock|barn|pasture|coop|yard|stall|fold)\b)|corralled|guided) .{0,30}(?:sheep|lambs?|goats?|ducks?|geese|ducklings?|chicks?|pupp(?:y|ies)|dogs?|kittens?|cats?|ponies|cows?|horses?|flock|calves)\b|(?:赶|趕|引).{0,10}(?:羊|鸭|鴨|牛|狗|[鸡雞]|[猫貓]).{0,14}(?:回|进|進|[门門]|[栏欄])/u,
 row:/\b(?:rowed|paddled|(?:went|were|was|started) (?:rowing|paddling|kayaking|canoeing)|kayaked|canoed|remamos|remé|remábamos|pagayé|ramé|ramions)(?!\p{L})|划(?:船|艇|桨|槳|向|到)/u,
 dive:/\b(?:swam|(?:went|were|was|started) swimming|dove into|dived|went diving|went snorkeling|nadamos|nadé|buceamos|plongé|nagé|nagions)(?!\p{L})|游(?:泳|到|向|了)|潜水|潛水/u,
 fish:/\b(?:cast (?:my |the |our |a |your )?(?:line|rod)|reeled in|went fishing|unhook(?:ed|ing)? (?:it|the fish)|caught .{0,28}(?:fish|salmon|trout|carp|bass)|pescamos|pêché)(?!\p{L})|[钓釣](?:到|上|[鱼魚]|了)/u,
 rally:/\b(?:(?:play(?:ed|ing)?|learned|taught|practi[cs]ed|won|lost|finished|started|remember) (?:(?:our|my|first|last|a|an|the|long|short|game of|round of|friendly|fun|hard|final|local|doubles|singles|some) ){0,4}(?:squash|badminton|table tennis|tennis|pickleball|ping[ -]?pong)(?! (?:court|poster|racket|rackets|ball|balls|logo)s?\b)|(?:returned|returning) (?:your|my|the) serve|rallied|game of (?:squash|tennis|table tennis|badminton|pickleball|ping[ -]?pong))\b|[打练練学學教].{0,8}(?:壁球|羽毛球|乒乓球|[网網]球|匹克球)/u,
 aim:/\b(?:trick shots?|bounced (?:it|the ball) into|threw .{1,16}into (?:a |the )?(?:cup|bin|basket)|tossed .{1,24}into (?:the |a )?(?:cup|bin|basket))\b|投(?:进|進|入).{0,8}(?:杯|桶|[篮籃])/u,
 rhythm:/\b(?:play(?:ed|ing) .{0,28}(?:duet|saxophone|song|guitar|clarinet|flute|drums?|piano|violin)|strummed|harmonized|drummed|tocamos|joué .{0,12}(?:duo|piano))\b|[弹彈]琴|演奏|合奏|吹(?:了|着|著)?(?:笛|[长長]笛|[单單]簧管)|打鼓/u,
 pour:/\b(?:poured|started pouring|filled .{1,15}(?:glasses|cups)|versé|vertimos)\b.{0,55}(?:lemonade|drinks?|coffee|juice|tea\b|glass|cup|soda|beer|cocoa|milk)|倒.{0,14}(?:杯|汁|茶|牛奶|汽水)/u,
 simmer:/\b(?:dip(?:ped|ping)|cook(?:ed|ing)|simmer(?:ed|ing)|ate|boiled|shared|ladled|stirred)\b.{0,52}\b(?:hot ?pot|broth|shabu|fondue|sukiyaki|stew)\b|(?:[涮煮吃]|捞|撈).{0,15}(?:火[锅鍋]|[锅鍋]里|[锅鍋]裡)|火[锅鍋].{0,15}[涮捞撈煮]/u,
 kitchen:/\b(?:flipp(?:ed|ing) .{0,24}(?:pancakes?|crepes?|crêpes?|omelet(?:te)?s?)|bak(?:ed|ing) .{0,24}(?:cookies?|cake|bread|muffins?)|knead(?:ed|ing) .{0,12}dough)\b|翻(?:面|煎[饼餅])|烘焙|揉面|揉麵/u,
 stack:/\b(?:stack(?:ed|ing)|piled up|balanced .{1,20}on top of)\b|[叠疊](?:在|起|了)|堆(?:高|起)/u,
 find:/\b(?:search(?:ed|ing) for|look(?:ed|ing) for|hunt(?:ed|ing) for|comb(?:ed|ing) (?:the |our )?(?:grass|sand|beach|park|area|field|court|room)\b|retraced our steps|checked .{0,20}for (?:my|the|your))\b|[寻尋]找|翻遍|找遍/u
}
const settings={
 platform:/\b(?:platform|quai|andén)\b|[站月]台|站臺/u,
 station:/\b(?:station|gare|estación)\b|[车車]站/u,
 pier:/\b(?:piers?|jetty|muelle|jetée|ponton|dockside)\b|[码碼][头頭]|[栈棧][桥橋]/u,
 beach:/\b(?:beach|seashore|tide ?line|shoreline|sandcastle|plage|playa)\b|沙[滩灘]|海[边邊]/u,
 home:/\b(?:at home|the sofa|our couch|en casa|chez (?:moi|nous|toi))\b|家[里裡中]|沙[发發]/u,
 cinema:/\b(?:cinema|cinéma|cine|movie theat(?:er|re)|multiplex|drive-in)\b|[电電]影院/u,
 aquarium:/\b(?:aquarium|acuario|oceanarium|oceanário)\b|海洋[馆館]|水族[馆館]/u,
 farm:/\b(?:farm|barn|ranch|granja|ferme)\b|[农農][场場]|牧[场場]/u,
 garden:/\b(?:garden|backyard|courtyard|jardín|jardin|patio)\b|花[园園]|后院|後院/u,
 paris:/\b(?:eiffel tower|tour eiffel|torre eiffel|(?:in|through|to|at|à|en) par[ií]s)\b|巴黎|埃菲尔铁塔/u,
 court:/\b(?:court|gymnasium|cancha)\b|球[场場馆館]/u,
 market:/\b(?:market|bazaar|mercado|marché)\b|市[场場]|夜市/u,
 lake:/\b(?:lake|lakeside|lago|lac)\b|湖[边邊面畔]/u,
 diner:/\b(?:diner|restaurant|kitchen|restaurante|cocina|cuisine)\b|[厨廚]房|[餐饭飯][馆館厅廳]/u,
 library:/\b(?:library|bookshop|bookstore|biblioteca|bibliothèque)\b|[图圖][书書][馆館]|[书書]店/u,
 bedroom:/\b(?:bedroom|dorm|chambre|dormitorio)\b|卧室|臥室|宿舍/u,
 studio:/\b(?:studio|rehearsal room|practice room)\b|排[练練]室|琴房/u,
 rooftop:/\b(?:rooftop|roof terrace|azotea|toit-terrasse)\b|天台|屋[顶頂]/u,
 arcade:/\b(?:arcade|claw machine|crane machine)\b|娃娃[机機]/u,
 busstop:/\b(?:bus stop|parada de autobús|arrêt de bus)\b|公交[车車]?站/u
}
const travel={
 train:/\b(?:took|caught|rode|boarded|got on|hopped on|managed to catch|took us on) (?:the |a |our |that |last |first |early |late |night |morning |local |next |express ){0,4}(?:train|subway|metro|tram)\b|(?:坐|搭|[赶趕]上|上了).{0,8}(?:[车車]|地[铁鐵])/u,
 bike:/\b(?:pedal(?:led|ed)|cycled|biked|rode (?:the |our |my |your |their |those |a |red |blue |rented |old |two ){0,4}(?:bikes?|bicycles?))\b|[骑騎].{0,8}(?:[车車]|行)/u,
 boat:/\b(?:rowed|went by boat|took .{0,12}ferry|sailed|paddled)\b|乘船|[坐搭].{0,3}船/u,
 flight:/\b(?:flew|took .{0,16}flight|boarded .{0,16}plane)\b|坐[飞飛][机機]/u
}
const settingAliases={readingroom:'home',trainhall:'station',kitchen:'diner',seaside:'beach'}
const way=p=>p.mode==='catalog'?p.play:p.mode
// An activity in the background belongs to another actor. A sign, a
// picture and an object bearing a place name also aren't the setting.
const incidental=/\b(?:cooking pot|gift for|poster|gift shop|map of|book about|was about|postcard|photograph of|picture of|shirt with|drawing of|sign (?:said|read)|on tv|in the background|on television|in the distance|on our way to|passed by|movie about|key ?ring|souvenir|medal|ticket stub|miniature|sticker|screen|on the wall|telling me|told (?:me|you)|as a child|next door|trip to)\b|海[报報]|[墙牆]上|[电電][视視]里|[图圖]片|照片[里裡]|[纪紀]念品/u
const otherActor=/\b(?:(?:my|your|our|the) (?:(?:little|older|young|old|big|younger|best) )?(?:parents?|dad|mom|mum|father|mother|brother|sister|friend|teammates?|neighbors?|kids?|children)|i saw|we saw|they|she|he|somebody|a stranger|you told me|we heard)\b|(?:朋友|他[们們]?|她[们們]?|[爸妈媽]|[邻鄰]居)/u
function enacted(part,m){
 const prefix=part.slice(0,m.index)
 if(incidental.test(prefix)||otherActor.test(prefix)||/\b(?:cooking pot|on tv|in the background|prohibited|banned|medal|sign said|on television)\b/u.test(part))return false
 // Conjugations without a separate pronoun, and quoted Chinese actions.
 if(/[\p{Script=Han}]/u.test(m[0])||/^(?:nadamos|nadé|buceamos|remamos|remé|remábamos|tomamos|sacamos|plantamos|fotografiamos|pescamos|tocamos|vertimos|regamos|regaste|regué)\b/iu.test(m[0]))return true
 if(/^(?:shutter clicked|shutter went)/u.test(m[0])&&/\b(?:i|you|we|my|our|your|the)\b/u.test(prefix))return true
 // A possessive describes the owner. Only a subject supplies the actor.
 // "Our dog swam" and "you watched as my aunt swam" aren't our actions.
 if(/\b(?:said|told|jok(?:ed|ing)|recall(?:ed|ing)|remembered|remind(?:ed|ing)|heard|claimed|talked|mentioned|heard about|described)\b/u.test(prefix))return false
 if(/\b(?:i|we|you|nous|on|tu|je|j')\b[^.!?]{0,52}$/u.test(prefix))return true
 if(!prefix.trim()&&/^(?:play|go |take |fishing |swimming |rowing |dancing |cooking )/u.test(part))return false
 return !prefix.trim()||/^(?:again |finally |first |still )+$/u.test(prefix.trimStart())
}
function located(part,m){
 if(incidental.test(part)||otherActor.test(part))return false
 const after=part.slice(m.index+m[0].length)
 if(/^\s+(?:tickets?|passes?|shoes?|boots?|sandals?|heels?|bags?|books?|maps?|posters?|prints?|pictures?|photos?|screens?|club|party|logo|toy|sign|themed|replica|view)\b/u.test(after))return false
 if(/[\p{Script=Han}]/u.test(m[0]))return true
 if(/^(?:at home|the sofa|our couch|en casa|chez |(?:in|through|at|à|en) paris)/u.test(m[0]))return true
 const before=part.slice(0,m.index)
 return /(?:^|\s)(?:on|at|in|beside|inside|along|under|over|from|outside|by|around|across|en|sur|dans|au|à|junto a) (?:(?:our|my|your|the|his|her|a|an|that|this|un|une|la|le|el|una|los|las|del|old|small|empty|busy|wooden|little|quiet|sunny|school|family|local|night|christmas|[a-z]+'s) ){0,4}$/u.test(before)
}
function matches(patterns,parts,qualifies){
 return Object.keys(patterns).filter(k=>parts.some(s=>{
  const m=patterns[k].exec(s)
  return m&&qualifies(s,m)
 }))
}
export function evidenceFor(memory){
 const text=normalize(memory)
 const clauses=text.split(clauseBreak).map(factual).filter(s=>s.trim()&&!unplayed.test(s))
 // A dated aside can describe a real, different event. It isn't strong
 // enough to replace an otherwise valid draft about the first event.
 const parts=clauses.filter((s,i)=>!i||!/\b(?:(?:the )?(?:previous|following) (?:day|night|week|month|year)|last (?:week|year|summer|winter|spring|autumn|fall|month)|(?:days?|years?|weeks?|months?) (?:before|earlier|ago)|used to)\b/u.test(s))
 const actions=matches(verbs,parts,enacted),places=matches(settings,parts,located),vehicles=matches(travel,parts,enacted)
 const contradictedTrip=/\b(?:never went|trip was cancell?ed|couldn't go|didn't go|never got there)\b|[没沒](?:有|能)?去成/u.test(text)
 if(contradictedTrip&&!parts.some(s=>/eiffel|埃菲/.test(s))){
  const i=places.indexOf('paris')
  if(i!==-1)places.splice(i,1)
 }
 return {actions,places,vehicles}
}
// An exact verb is stronger than a venue. A location, a named object
// and quoted words cannot collectively replace an unrelated action.
export function draftSupport(plan,event,facts,memory,confirmed){
 const move=way(plan)
 let score=0
 if(event){
  if(move===(eventName[event.move]||event.move)&&(event.move!=='sport'||facts.actions.includes('rally')))score+=16
  if(plan.item===event.item)score+=3
  if(plan.recovery?.helper===event.helper&&move==='recover')score+=3
 }
 if(facts.actions.includes(move))score+=10
 if(facts.places.includes(settingAliases[plan.scene]||plan.scene))score+=3
 if(plan.journey){
  if(facts.vehicles.includes(plan.journey.travel))score+=6
  for(const beat of plan.journey.beats){
   const i=memory.indexOf(beat)
   if(i<0)continue
   const nearMiss=/(?:差[点點](?:儿|兒)?|[几幾]乎|almost |nearly )$/iu.test(memory.slice(0,i))
   score+=nearMiss?-1:1
  }
 }
 if(move==='sequence'&&plan.sequence.steps.every(x=>confirmed(memory,x.name)))score+=2
 if(plan.place&&confirmed(memory,plan.place))score++
 if(plan.name&&confirmed(memory,plan.name))score++
 return score
}

// Use the actor in the quoted recovery, not a nearby owner or witness.
// Names, third-party subjects and indirect speech defer to the plan.
export function recoveryRole(reply){
 const s=normalize(reply)
 if(/^(?:we (?:both )?(?:found|picked|ran back|retrieved|rescued)|together we (?:found|picked|ran back|retrieved)|nous (?:l'|les )?avons (?:ramassé|retrouvé|récupéré)|(?:lo |la )?(?:encontramos|recogimos|recuperamos)|(?:我[们們](?:[俩倆]|[两兩]人)?|咱[们們])(?:一起|一同|合力|都)(?:跑|找|拾|[捡撿]|拿|抱|取))/u.test(s))return 'together'
 if(/^(?:you (?:picked|grabbed|handed|found|retrieved|reached|gave|rescued|ran|returned|saved)\b|tu (?:me |m'|l'|les |me l')?as (?:ramassé|récupéré|retrouvé|rendu|rapporté|cherché|donné)|(?:me )?(?:la |lo |las |los )?(?:trajiste|recogiste|encontraste|devolviste|diste|recuperaste)\b|你(?:帮我|幫我|给我|給我|捡|撿|拾|递|遞|把|跑))/u.test(s))return 'recipient'
 if(/^(?:i (?:picked|grabbed|handed|found|retrieved|reached|gave|rescued|ran|returned|saved)\b|(?:je (?:te |t'|l'|les |te l')|j')ai (?:ramassé|récupéré|retrouvé|rendu|rapporté|cherché|donné)|(?:volví [^,.]{1,30} y )?(?:te )?(?:la |lo |las |los )?(?:traje|recogí|encontré|devolví|di|recuperé)\b|我(?:帮你|幫你|给你|給你|捡|撿|拾|递|遞|把|跑))/u.test(s))return 'sender'
 return null
}

// Handle explicit "first … then …" instructions. Reorder only a complete,
// unique set of named objects. Keep actions with their objects unless the
// sender gave an unambiguous instruction in each half of the memory.
export function orderedSteps(sequence,memory){
 if(sequence?.steps?.length!==2||/\b(?:reverse(?:d)?|backwards|other way (?:round|around)|instead|map showed|changed our minds|plans changed)\b|[颠顛]倒|倒[过過]来|反[过過][来來]|反[着著]|相反/iu.test(memory))return sequence
 const parts=memory.split(/\b(?:then|and then|next|puis|ensuite|luego|después)\b|然[后後]|接[着著]|再(?:把)?/iu)
 if(parts.length!==2||!/\b(?:first|d'abord|primero)\b|(?:^|[^生])先/iu.test(parts[0]))return sequence
 if(/\b(?:without|if|never|not|instead of|didn't|would have|imagined|planned|avant|before|no|pas)\b|原本|本[来來]|不[要是]|[没沒]|如果/iu.test(memory))return sequence
 const names=sequence.steps.map(s=>normalize(s.name))
 if(new Set(names).size!==2||names.some(n=>!n))return sequence
 const ordered=[]
 for(let i=0;i<2;i++){
  const part=normalize(parts[i])
  const matches=names.map(n=>part.split(n).length-1)
  if(matches[0]+matches[1]!==1)return sequence
  const step=sequence.steps[matches.indexOf(1)]
  if(ordered.includes(step))return sequence
  ordered.push(step)
 }
 if(ordered[0]===sequence.steps[0])return sequence
 const gesture=[
  ['collect',/\b(?:find|collect|pick up|gather|trouve|recoge|busca)\b|找到|收集|[捡撿]起/iu],
  ['guide',/\b(?:carry|guide|bring|deliver|take|lleva|apporte)\b|送到|送[给給]|[带帶]到|引到/iu],
  ['mend',/\b(?:repair|mend|fix|répare|repara)\b|修好|修[复復]|拼好/iu],
  ['share',/\b(?:share|split|divide|partage|comparte)\b|分[给給]|平分/iu]
 ]
 const clauses=parts.map((part,i)=>{
  let line=part.trim().replace(/^[\p{P}\s]+|[\p{P}\s]+$/gu,'').replace(/[,， ]*\bfirst$/iu,'')
  if(!i)line=line.split(/先|\bd'abord\b|\bprimero\b/iu).at(-1).trim()
  const at=gesture.filter(([,pattern])=>pattern.test(line))
  if(at.length!==1)return null
  const [kind,pattern]=at[0]
  if(!/[\p{Script=Han}]/u.test(line))line=line.slice(line.search(pattern))
  line=line.replace(/^\p{Ll}/u,c=>c.toUpperCase())
  if(line.length>42||/[<>@\p{Cc}]|https?:|www\.|[.?!。！？]/iu.test(line)||!normalize(line).includes(normalize(ordered[i].name)))return null
  return {...ordered[i],action:line,gesture:kind}
 })
 if(clauses.every(Boolean))return {...sequence,steps:clauses,objective:clauses[1].action}
 return sequence
}

// Only change an isolated draft within a narrow pair of easily confused
// activities. A valid multi-step story stays a multi-step story.
const alternatives=[['herd','snap'],['tend','snap'],['row','dive'],['dive','fish'],['pour','simmer']]
export function resolveDraft(plan,memory,event){
 const facts=evidenceFor(memory)
 const action=facts.actions.length===1?facts.actions[0]:null
 const move=way(plan)
 if(plan.mode==='catalog'&&action&&alternatives.some(group=>group.includes(move)&&group.includes(action))&&
    (!event||event.move==='other'))plan.play=action
 if(plan.mode==='catalog'&&move==='rally'&&action==='aim'&&(!event||event.move==='other')){
  plan.mode='aim';delete plan.play
 }
 if(plan.mode==='journey'&&plan.journey&&!plan.journey.pursuer&&facts.vehicles.length===1&&
    ['bike','train'].includes(plan.journey.travel)&&['bike','train'].includes(facts.vehicles[0])){
  plan.journey={...plan.journey,travel:facts.vehicles[0]}
 }
 if(move==='catch'&&action==='herd'&&!event&&/\b(?:gate|pen|fence|barn|paddock|coop)\b|[门門栏欄]/iu.test(memory)){
  plan.mode='catalog';plan.play='herd'
 }
 if(plan.mode==='sequence')plan.sequence=orderedSteps(plan.sequence,memory)
 // Different rooms can be valid interpretations of the same venue.
 // Change scenery only for an explicit setting with no competing venue.
 if(facts.places.length===1&&way(plan)!=='rally'&&!['vigil','mishap','journey'].includes(plan.mode)){
  const location=facts.places[0]
  const here=settingAliases[plan.scene]||plan.scene
  if(location==='home'&&here==='paris'&&/\b(?:never went|trip was cancell?ed|couldn't go|didn't go|never got there)\b|[没沒](?:有|能)?去成/iu.test(memory)){
   const home=memory.match(new RegExp(settings.home.source,'iu'))
   if(home){plan.place=home[0];plan.scene='home'}
  }else if(location!==here&&settings[here]&&settings[location].test(normalize(plan.place))){
   plan.scene=location==='home'?'readingroom':location
  }
 }
}

// A mismatch between "four blue books" and the drawing key "gift" can
// survive schema validation. Check the *named* object, not the nearest
// other object. An original illustrated icon is never replaced here.
const subjects={
 fish:[['fish',/^(?:fish|trout|salmon|carp|[鱼魚])$/u],['shell',/^(?:sea)?shells?$|^[贝貝][壳殼]$/u]],
 herd:[['dog',/^(?:dogs?|pupp(?:y|ies)|pups?|perros?|chiens?|小狗|狗狗?)$/u],['cat',/^(?:cats?|kittens?|gat[ao]s?|chats?|小[猫貓]|[猫貓])$/u]],
 tend:[['cactus',/^(?:cactus|cacti|仙人掌)$/u],['flower',/^(?:flowers?|roses?|flores|fleurs?|[鲜鮮]?花)$/u]],
 stack:[['book',/^(?:books?|novels?|libros?|livres?|[书書]本?)$/u],['gift',/^(?:gifts?|presents?|regalos?|cadeaux?|[礼禮]物)$/u]],
 snap:[['moon',/^(?:moon|full moon|crescent moon|luna|lune|月亮|月牙)$/u],['star',/^(?:stars?|estrellas?|étoiles?|星星)$/u]]
}
export function namedSubject(plan,memory,confirmed){
 const family=subjects[way(plan)]
 if(/\b(?:named|nicknamed|we call|called|known as|name was|name is|baptized|baptisé|llamado|llamada)\b|取名|[绰綽]号|叫[做作]?/iu.test(memory))return null
 if(!family?.some(([key])=>plan.item===key)||!memory.includes(plan.name))return null
 const plain=normalize(plan.name).replace(/^(?:(?:the|an?|my|our|your|his|her|last|one|two|three|four|five|six|blue|red|green|pink|orange|yellow|white|brown|purple|little|tiny|black|big|exactly|\d+)\s+){1,5}/u,'')
 const next=family.find(([,re])=>re.test(plain))
 if(!next||next[0]===plan.item)return null
 // A no-bite fishing trip still has a rod and a fish as its subject.
 if(!confirmed(memory,plan.name)&&!(way(plan)==='fish'&&/\bfishing\b|[钓釣][鱼魚]/iu.test(memory)))return null
 return next[0]
}

// Use the same arrival decision as the playable transit scene so the
// editor cannot promise a ride when the recipient is left on the platform.
export function matchJourney(plan,memory,event,facts,safe){
 if(!facts||facts.mode!=='run'||!['missed','caught'].includes(facts.outcome))return
 const missed=/没[能有]?赶上|沒[能有]?趕上|没[能有]?上[车車]|錯過了|错过了|[没沒]搭上|\b(?:missed (?:it|the|our|that)|left without|pulled away without|couldn't catch|didn't make it)\b/iu
 const caught=/(?:[还還]是|[终終][于於]|[却卻]|[刚剛]好)?(?:上了[车車]|[赶趕]上了|搭上了|跳上了[车車])|\b(?:made it (?:on|aboard)|got (?:aboard|on)|caught (?:it|the|our)|just made it|boarded)\b/iu
 const result=facts.outcome==='missed'?missed:caught
 const wrong=facts.outcome==='missed'?caught:missed
 const quotes=memory.split(/[，。！？；,.!?;]|\b(?:but|then|so)\b|但是|但|[结結]果/iu)
  .map(s=>s.trim()).filter(s=>s.length>1&&s.length<=32&&safe(s))
 const actual=quotes.filter(s=>result.test(s)&&!/(?:差[点點]|almost|nearly|not |never |didn't|would have|if )/iu.test(s)).at(-1)
 if(!actual)return
 if(plan.mode==='journey'&&plan.journey&&!plan.journey.pursuer){
  const beats=plan.journey.beats
  if(wrong.test(beats[2])&&!result.test(beats[2])&&!beats.includes(actual))
   plan.journey={...plan.journey,beats:[beats[0],beats[1],actual]}
 }else if(event?.move==='journey'&&plan.mode==='catalog'&&plan.play==='drive'&&
    ['bus','train'].includes(event.item)&&facts.vehicle===event.item&&
    memory.includes(event.trigger)&&safe(event.trigger)&&event.trigger.length<=32){
  const first=event.trigger
  const last=quotes.filter(s=>memory.lastIndexOf(s)>memory.indexOf(actual)&&!wrong.test(s)).at(-1)
  if(!last||new Set([first,actual,last]).size!==3||memory.indexOf(first)>=memory.indexOf(actual))return
  plan.mode='journey';delete plan.play
  plan.journey={travel:'run',destination:event.name,beats:[first,actual,last]}
 }
}
