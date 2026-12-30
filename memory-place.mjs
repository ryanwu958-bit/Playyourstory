// Local art direction for a composed memory. These cues choose the set,
// never the controls, objects, characters or ending. Keep scene / backdrop
// pairs aligned with memoryBackdropFor in the player.
import {memoryTravelContext} from './memory-scenery.mjs'
const venues={
 transit:[
  ['busstop',/\b(?:bus|tram|trolley) (?:stop|shelter|station|terminal)\b|(?:公交[车車]?|公[车車]|巴士|大巴)站(?:台|臺|牌)?/giu,9],
  ['platform',/\b(?:(?:train|subway|railway) )?platform(?: \d{1,3})?\b|(?:火[车車]|地[铁鐵])?[站月][台臺]/giu,8],
  ['trainhall',/\b(?:(?:train|railway) )?station (?:waiting room|hall|concourse)\b|\bticket hall\b|候[车車][厅廳室]/giu,10],
  ['station',/\b(?:(?:train|railway|railroad|rail|metro|subway|tram) )?station\b|(?:火[车車]|高[铁鐵]|地[铁鐵]|[车車])站/giu,6],
  ['trainhall',/\b(?:train carriage|(?:last |first |night |express |local )?(?:train|metro|subway|tram))\b|[车車][厢廂]|(?:末班|最后一班|最後一班)?(?:火[车車]|列[车車]|地[铁鐵]|高[铁鐵]|[动動][车車])|末班[车車]/giu,2],
  ['busstop',/\b(?:last |first |night |school )?bus\b|(?:末班|最后一班|最後一班)?(?:公交[车車]|公車|巴士|大巴|校[车車])/giu,2]
 ],
 coast:[
  ['pier',/\b(?:pier|dock|jetty|boardwalk)\b|[码碼][头頭]|[栈棧][桥橋]/giu],
  ['beach',/\b(?:beach|seashore|shoreline|sandy shore|tide ?line)\b|海[边邊]|沙[滩灘]|海[滩灘]/giu],
  ['seaside',/\b(?:seaside|seafront|oceanfront)\b|海[滨濱]/giu],
  ['coast',/\b(?:coast(?:al road|line)?|ocean|sea)\b|海岸(?:[线線])?/giu],
  ['coast',/\blighthouse\b|灯塔|燈塔/giu,1],
  ['lake',/\b(?:lake(?:side|shore)?|pond)\b|湖[边邊畔面上]|池塘/giu],
  ['river',/\b(?:river(?:side|bank)?|canal)\b|河[边邊畔岸上]|江[边邊畔岸上]|[运運]河/giu],
  ['brook',/\b(?:brook|creek|stream bank)\b|小溪|溪[边邊]/giu],
  ['harbor',/\b(?:harbou?r|marina)\b|港口|海港/giu]
 ],
 kitchen:[
  ['kitchen',/\b(?:kitchen(?: table| counter| island)?|kitchenette)\b|[厨廚]房(?:[里裡])?|灶台/giu,8],
  ['bakerycafe',/\bbakery caf[eé](?!\p{L})/giu,9],
  ['bakery',/\bbakery\b|面包店|麵包店|烘焙坊/giu]
 ],
 interior:[
  ['readingroom',/\breading room\b|[阅閱][览覽]室/giu,9],
  ['library',/\b(?:(?:school|campus|public|local) )?(?:library|bookshop|bookstore)\b|(?:学校|學校)?[图圖][书書][馆館]|[书書]店/giu,8],
  ['cinema',/\b(?:cinema|movie (?:house|theat(?:er|re))|multiplex|drive-in)\b|[电電]影院|影[厅廳]/giu],
  ['aquarium',/\b(?:aquarium|oceanarium)\b|(?:水族|海洋)[馆館]/giu],
  ['teashop',/\b(?:bubble tea shop|tea ?(?:house|shop|room))\b|奶茶店|茶[馆館]/giu],
  ['cafe',/\b(?:caf[eé]|coffee ?shop|coffeehouse)(?!\p{L})|咖啡[馆館店屋厅廳]/giu],
  ['diner',/\b(?:diner|restaurant|cafeteria|food court|noodle shop|pizzeria)\b|[饭飯餐][馆館厅廳店]|食堂|火[锅鍋]店|[烧燒]烤店/giu,7],
  ['bedroom',/\b(?:bedroom|dorm(?: room|itory)?|hotel room|bedside)\b|卧室|臥室|床[边邊]|宿舍|寝室|寢室/giu],
  ['homefire',/\b(?:fireplace|hearth)\b|壁[炉爐]/giu],
  ['ballroom',/\b(?:ballroom|dance floor)\b|舞池|舞[厅廳]/giu],
  ['school',/\b(?:school|campus|classroom|lecture hall)\b|[学學]校|教室|校[园園]/giu,2],
  ['home',/\b(?:at home|living room|dining room|common room|waiting room|on the sofa|on the couch|apartment|flat|indoors)\b|在家|家[里裡中]|客[厅廳]|沙[发發]|室[内內]/giu,1]
 ],
 garden:[
  ['garden',/\b(?:back ?yard|back garden|front yard|garden|courtyard|patio|lawn|porch|greenhouse)(?: (?:barbe[qc]ue|bbq|cookout))?\b|[后後]院(?:[烧燒]烤)?|花[园園]|院子|草坪|[温溫]室/giu],
  ['garden',/\b(?:cookout|barbe[qc]ue|bbq|charcoal grill)\b|[烧燒]烤(?:摊|攤)/giu,2],
  ['park',/\b(?:central park|park|playground|picnic area)\b|公[园園]|游[乐樂][场場]/giu],
  ['parkway',/\b(?:park path|bike path|cycle path)\b|林[荫蔭]道|[绿綠]道/giu,8],
  ['forest',/\b(?:forest|woods|woodland|grove)\b|森林|树林|樹林/giu],
  ['campsite',/\b(?:camp(?:site|ground|fire)|camp site)\b|露[营營]地|篝火/giu],
  ['farm',/\b(?:farm|barn|ranch|pasture|paddock)\b|[农農牧][场場]|羊圈/giu],
  ['blossom',/\bcherry blossom trees?\b|[樱櫻]花[树樹林]/giu]
 ],
 street:[
  ['rooftop',/\b(?:rooftop|roof terrace|roof deck)\b|天台|屋[顶頂]|楼顶|樓頂/giu],
  ['bridge',/\b(?:bridge|footbridge)\b|大桥|大橋|[桥橋][上边邊头頭下]/giu],
  ['market',/\b(?:night market|street market|farmers['’]? market|market|bazaar)\b|[花夜]市|市[场場集]|集市/giu,7],
  ['fair',/\b(?:fairground|funfair|carnival|county fair|street fair|amusement park)\b|庙会|廟會|游[乐樂][园園]/giu,7],
  ['paris',/\b(?:paris|eiffel tower)\b|巴黎|埃菲[尔爾][铁鐵]塔/giu,2],
  ['singapore',/\bsingapore\b|新加坡/giu,2],
  ['city',/\b(?:city|downtown|sidewalk|crosswalk|street|alleyway|intersection|pavement|parking lot|clock tower)\b|街[上角头頭道边邊]|路[口上边邊]|[马馬]路|市中心|斑[马馬][线線]|[钟鐘]楼/giu,2],
  ['city',/\b(?:london|new york(?: city)?|chicago|boston|san francisco|los angeles|tokyo|shanghai|beijing|hong kong)\b|北京|上海|台北|香港|[东東]京|[伦倫]敦|[纽紐][约約]/giu,1]
 ],
 court:[
  ['court',/\b(?:(?:(?:clay|tennis|basketball|badminton|volleyball|pickleball|squash|sports?) )?court|gymnasium|rec cent(?:er|re))\b|(?:[网網]球|[篮籃]球|乒乓球|羽毛球|排球|壁球|球)[场場馆館]|[体體]育[馆館]/giu,8],
  ['stadium',/\b(?:stadium|bleachers|sports field|soccer field|football pitch|arena|ice rink)\b|[体體]育[场場]|足球[场場]|看台|操[场場]/giu]
 ],
 studio:[
  ['arcade',/\b(?:arcade|bowling alley)\b|[电電]玩城|游[戏戲][厅廳]/giu],
  ['artroom',/\b(?:art room|art studio|painting studio)\b|画室|畫室|美[术術]教室/giu,8],
  ['workshop',/\b(?:workshop|workbench|garage)\b|工作台|[车車][库庫]/giu],
  ['studio',/\b(?:(?:recording|dance|music) studio|studio|practice room|rehearsal room|concert hall)\b|工作室|琴房|[录錄]音室|排[练練]室/giu]
 ],
 mountain:[
  ['snowfield',/\b(?:snowfield|ski slope|ski resort|snowy hill)\b|滑雪[场場]|雪地/giu,7],
  ['mountain',/\b(?:mountain(?:s|side)?|hilltop|summit|hiking trail)\b|山[顶頂上脚坡]|山[间間]/giu]
 ],
 nightSky:[['observatory',/\bobservatory\b|天文台/giu]]
}

// The physical work can imply a surface even if no place was named.
// Keep the label neutral in that case instead of claiming a particular venue.
const surfaces=[
 ['garden','garden',/\b(?:backyard|cookout|barbe[qc]u(?:e|ed|ing)|bbq|grill(?:ing|ed)?)\b(?! (?:pan|cheese|sauce|flavou?r)\b)|[烧燒]烤|烤串|烤架/giu],
 ['kitchen','kitchen',/\b(?:oven|stovetop|stove|griddle|frying pan|skillet|knead(?:ed|ing)?|baking|baked|cooked|cooking|pancakes? (?:that )?(?:we|you|I) flipped|flipped (?:the |a )?pancakes?)\b|[烤蒸]箱|[锅鍋][里裡]|做(?:[饭飯]|奶茶)|烘焙|揉[面麵]|煎[饼餅蛋]/giu],
 ['court','court',/\b(?:played|playing|practi[cs]ed|practi[cs]ing|match of|game of) (?:a |some )?(?:(?:table )?tennis|basketball|squash|pickleball|badminton|volleyball|racquetball)\b|打(?:了|着|著)?(?:一局|一[场場])?(?:乒乓球|羽毛球|[网網]球|[篮籃]球|壁球)|[发發]球/giu],
 ['arcade','studio',/\b(?:claw|crane) machine\b|娃娃[机機]/giu],
 ['studio','studio',/\b(?:soundcheck|rehearsal|recording session)\b|排[练練]|合奏/giu],
 ['garden','garden',/\b(?:picnic|outdoors|park bench|flower bed|oak tree|under the tree)\b|野餐|石凳|长椅|長椅|户外|戶外|花[坛壇]/giu],
 ['sky','nightSky',/\b(?:stargaz(?:ed|ing)|constellations?|under the stars|starry sky|moon through (?:the |a )?telescope)\b|看星星|仰望星空/giu]
]
const weather=[
 ['rain',/\b(?:rain(?:y|ing|ed|fall|storm|drops?)?|drizzl(?:e|ed|ing)|downpour|thunderstorm)\b|(?:下(?:着|著|起|了)?|大|小|听|聽|淋|阵|陣|暴|细|細)雨|雨(?:中|[里裡天夜停声聲滴水幕季])/giu],
 ['snow',/\b(?:snow(?:y|ing|ed|fall|storm|flakes?)?|blizzard)\b|下(?:起|着|著|了)?雪|大雪|小雪|雪(?:天|夜|中|[花飘飄])/giu],
 ['fog',/\b(?:fog|foggy|misty|in the mist)\b|大[雾霧]|[雾霧](?:中|天|[里裡])/giu],
 ['petals',/\b(?:falling petals|petals (?:fell|floated|drifted|blew))\b|落花|花瓣(?:落|飘|飄|飞|飛)/giu],
 ['leaves',/\b(?:falling leaves|leaves (?:fell|floated|blew|swirled))\b|落[叶葉]|[树樹][叶葉](?:落|飘|飄)/giu],
 ['stars',/\b(?:starry|starlit|stargaz(?:ed|ing)|shooting stars?|stars (?:above|overhead|came out)|under the stars)\b|星空|看星星|流星雨/giu]
]
const lights=[
 ['dawn',/\b(?:sunrise|dawn|daybreak|first light)\b|[黎天]明|天亮|清晨|日出|破[晓曉]/giu],
 ['dusk',/\b(?:sunset|dusk|twilight|evening|sundown)\b|傍晚|黄昏|黃昏|夕阳|夕陽|晚霞|日落/giu],
 ['night',/\b(?:night|nighttime|midnight|tonight|moonlight|after dark|late at night)\b|晚上|夜[里裡间間晚市空]|深夜|午夜|半夜|凌晨|那晚|昨晚|整夜|一夜/giu],
 ['noon',/\b(?:noon|midday|high noon)\b|中午|正午/giu]
]

const clauseBreak=/[\n.,;!?，。；！？]|\b(?:but|yet|then|(?:and|so) (?=we |i |you ))\b|而是|但是|可是|后来|後來|然后|然後/iu
const hypothetical=/\b(?:if|would have|suppose|imagine|dream(?:t|ed)? of|might|planned|pretend|wish|wished|cancell?ed|forecast)\b|如果|假如|想象|想像|原本|本来|本來|打算|想去|计划|計劃|取消|预报|預報/iu
const pictured=/\b(?:postcard|picture|photograph|photo|map|drawing|poster|painting|print|book|movie|film) (?:of|showing|about) (?:the |a |our |old |quiet |little |red |blue |rainy |snowy ){0,3}$|(?:画了|畫了|照片里的|照片裡的|照片上的|海报上的|海報上的|《)$/iu
const modifier=/^\s*(?:tickets?|posters?|toys?|pictures?|souvenirs?|stickers?|magnets?|books?|maps?|shirts?|bags?|uniforms?|logos?|themed|model|simulation)\b|^(?:票|模型|玩具|的照片|的海报|的海報|的明信片)/iu
const locative=/(?:\b(?:at|in|on|aboard|by|near|under|inside|along|through|around|across|beside|outside|into|from) (?:[\p{L}'’-]+ ){0,3}|(?:在|到|沿着|沿著|走进|走進|坐上|搭上)[\p{Script=Han}]{0,5})$/iu
const inCity=/(?:\b(?:in|around|through|outside|near|across|inside|into|visiting|visited) (?:downtown |central )?|(?:在|来到|來到|抵达|抵達|到了))$/iu
function present(clause,match,confirmedMention,kind){
 const before=clause.slice(0,match.index),after=clause.slice(match.index+match[0].length)
 if(hypothetical.test(before)||/^\s*(?:(?:was|were|got|had been) )?(?:cancell?ed|closed(?! (?:after|behind))|imaginary|forecast|never came|didn't happen)\b|^(?:没下|沒下|取消|关门(?!前)|關門(?!前))/iu.test(after))return false
 if(pictured.test(before)||/\b(?:toy|miniature|model|imaginary|fake|plastic|pretend|printed|train of|dream of|sang|song called|named)\s*$|(?:玩具|模型|假装|假裝|不是|沒去|不去|沒到|没到|没下|沒下|无|無|没|沒|不)$/iu.test(before))return false
 if(kind==='venue'&&(modifier.test(after)||/^ (?:on|in) (?:a |the |our )?(?:map|picture|photo|poster|painting|postcard|film|movie)\b/iu.test(after)))return false
 // Only remove the part that failed. The train can be real even if the
 // riders missed it, and a bus stop stays put even if the rain never came.
 let prefix=before.replace(/\b(?:almost missed|nearly missed|couldn['’]t catch|could not catch)\b|差[点點][没沒][赶趕]上/giu,'')
  .replace(/\bforgot (?=(?:my|your|our|the) [\p{L} -]{1,32} (?:at|on|in) )/giu,'')
  .replace(/\btalked about (?=[\p{L} -]{1,32} (?:at|on|in) )/giu,'')
 if(kind!=='weather')prefix=prefix.replace(/\b(?:(?:not|no|without|never|didn['’]t) (?:rain(?:ing)?|snow(?:ing)?|fog)|(?:rain|snow) never came|didn['’]t speak|without saying a word)\b|没有下[雨雪]|沒有下[雨雪]/giu,'')
 return confirmedMention(prefix+match[0]+after,match[0])
}
function sceneClue(scene,before,after,hit){
 if(scene==='station'&&/\b(?:radio|tv|gas|weather|charging|police|space|fire|power) $/iu.test(before))return false
 if(scene==='trainhall'&&(/\b(?:to|we|you|i|they|dog|personal) $/iu.test(before)||/^ (?:ticket|ride toy|set|of thought|my|our|the|a|for|with|to be|sandwich)\b/iu.test(after)))return false
 if(scene==='court'&&(/\b(?:food|law|royal|supreme) $/iu.test(before)||/^ (?:date|order|case|hearing)\b/iu.test(after)))return false
 if(scene==='park'&&(/\b(?:car|to|we|you|i) $/iu.test(before)||/^ (?:the|my|our|your|a|here|there|it)\b/iu.test(after)))return false
 if(scene==='garden'&&/^ (?:hose|tool|chair|salad|fork|flavou?r|sauce|restaurant)\b/iu.test(after))return false
 if(scene==='library'&&/^ (?:card|book|fine)\b/iu.test(after))return false
 if(scene==='kitchen'&&/^ (?:knife|towel|timer|apron)\b/iu.test(after))return false
 if(scene==='home'&&/^flat$/iu.test(hit)&&(!locative.test(before)||/^ (?:tire|tyre|surface)\b/iu.test(after)))return false
 return true
}
function label(clue){
 const {before,hit}=clue
 const context=before.match(/(?:(?:[A-Z][\p{Ll}]+['’]s|little|old|quiet|tiny|wooden|red|blue|rainy|snowy|empty|crowded|small|Grand Central|Union|Central) $|(?:奶奶家?|外婆家?|妈妈|媽媽|我们家|我們家|学校|學校|楼下|樓下)的?$)/u)?.[0]||''
 return context&&context.length+hit.length<=22?context+hit:hit.length<=22?hit:hit.split(' ').at(-1)
}
export function memoryPlace(memory,confirmedMention){
 const text=String(memory||'').trim()
 const travel=memoryTravelContext(text,confirmedMention)
 let found=null,surface,sky,light
 for(const clause of text.split(clauseBreak)){
  if(!clause.trim())continue
  for(const [backdrop,list] of Object.entries(venues)){
   for(const [scene,pattern,specificity=5] of list)for(const match of clause.matchAll(pattern)){
    if(!present(clause,match,confirmedMention,'venue'))continue
    const hit=match[0],before=clause.slice(0,match.index),after=clause.slice(match.index+hit.length)
    if(backdrop==='transit'&&/^ (?:wasn['’]t|was not|isn['’]t|is not|stopped) (?:running|operating)\b|^(?:停[运運]|不开|不開)/iu.test(after))continue
    if((scene==='city'&&specificity===1||scene==='singapore'||scene==='paris'&&!/^(?:eiffel|埃菲)/iu.test(hit))&&!inCity.test(before))continue
    if(!sceneClue(scene,before,after,hit))continue
    const rank=specificity+(locative.test(before)?6:0)
    if(!found||found.rank<rank)found={scene,backdrop,rank,before,hit}
   }
  }
  if(!surface)surface=surfaces.find(([,,rx])=>Array.from(clause.matchAll(rx)).some(m=>present(clause,m,confirmedMention)))
  for(const [table,done] of [[weather,sky],[lights,light]]){
   if(done)continue
   let at=Infinity
   for(const [value,rx] of table)for(const m of clause.matchAll(rx)){
    const after=clause.slice(m.index+m[0].length)
    if(m.index>=at||!present(clause,m,confirmedMention,table===weather?'weather':'light'))continue
    if(/^ (?:check|boots?|coats?|jackets?|globe|cone|machine|daydream|forecast|shift|gown|stand)\b|^(?:伞|傘|衣|糕|碧|梨)/iu.test(after))continue
    if(value==='rain'&&(/\b(?:after|once) (?:the |it (?:finally )?stopped )?$/iu.test(clause.slice(0,m.index))&&
      (/^ (?:had |finally )?(?:stopped|ended|cleared|let up)\b/iu.test(after)||/stopped $/iu.test(clause.slice(0,m.index)))||
      /^(?:停了?|停歇)(?:以?后|以?後)/u.test(m[0].slice(-1)+after)))continue
    at=m.index
    if(table===weather)sky=value
    else light=value
   }
  }
 }
 // Prefer a concrete location over an incidental mention of a later flight.
 // A cafe inside the airport can still be shown in the terminal.
 if(travel.airport){
  const hit=travel.airport,before=text.slice(0,text.normalize('NFKC').indexOf(hit))
  const explicit=/airport|aeropuerto|aéroport|[机機][场場]|航站|lounge|gate|候[机機]|登[机機]口|claim|carousel|terminal/iu.test(hit)
  const rank=(explicit?9:3)+(locative.test(before)?6:0)
  if(!found||found.rank<rank)found={scene:'airport',backdrop:'transit',hit,before,rank}
 }
 const place=found?label(found):/\p{Script=Han}/u.test(text)?'那一刻':'That moment'
 let scene=found?.scene||surface?.[0]||'home'
 const backdrop=found?.backdrop||surface?.[1]||'interior'
 if(scene==='city'&&sky==='rain')scene='rainstreet'
 return {place,scene,backdrop,light:light||travel.light||(sky==='stars'?'night':'natural'),sky:sky||'clear',pose:'auto'}
}
