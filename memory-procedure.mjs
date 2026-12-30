// Server-only, for an unavailable generation provider. This parser binds words
// to moving objects and state changes. It does not identify a game, choose an
// activity from the catalog, or make a decision based on the venue.
import {lexMemory} from './memory-lexicon.mjs'
import {memoryPlace} from './memory-place.mjs'
import {propRows} from './memory-pixel-props.mjs'
import {compileMemoryProgram} from './memory-composer.mjs'

// Each lexical entry describes one physical change, never a complete scene.
// Controls can differ for the same movement when the object is held, flying,
// hidden, moving under its own power or being received by another object.
const lexemes=[
 ['unlock','unlock(?:ed|s|ing)?|open(?:ed|s|ing)?(?= (?:the |my |a |your |our )?(?:(?:front|back|side|blue|red|wooden|garden|bedroom|apartment) )?door\\b)','开锁|開鎖|打开(?=.{0,6}门)|打開(?=.{0,6}門)|开(?=门)|開(?=門)','Open','打开','carry straight reveal'],
 ['search','search(?:es|ed|ing)? for|look(?:s|ed|ing)? for|hunt(?:ed|ing)? for','寻找|去找|找了','Search for','寻找','trace zigzag hide'],
 ['recover','retriev(?:ed|ing)|slipped (?:(?:it|them) )?back|got (?:it|them) back|brought (?:it|them) back','找回|尋回|寻回|找到啦','Recover','找回','uncover straight reveal'],
 ['repair','fitted|reassembled|glued back|put (?:the )?(?:(?:two|three|four) )?pieces back','拼好|拼回|装回|修复','Reassemble','拼回','trace zigzag meet'],
 ['scorch','burn(?:ed|t|ing)|charred|scorched|overcooked','烤焦|烧焦|煎糊|烤糊','Turn over','翻过','release arc spin'],
 ['chord','echoed|copied|repeated|played back|knocked back','照着敲|跟着敲|按着敲|重复了|模仿','Echo','重现','echo wave lift'],
 ['rally','rall(?:ied|ying)|bounc(?:e|ed|ing)|returning|returned|return','对打|打回|回击','Return','回击','intercept wave spin'],
 ['herd','round(?:ed|ing) up|herd(?:ed|ing)|guid(?:e|ed|ing)','赶着|赶回|赶羊','Guide','引导','trace zigzag meet'],
 ['count','count(?:ing|ed)|framed|fram(?:e|ing) (?:all|the)|get (?:all|both)','数了|数着|数羊','Follow','跟上','intercept loop reveal'],
 ['win','won|managed to grab|finally grabbed','夹到了|抓到了|赢得|赢了|夹到','Lift','夹起','steady straight lift'],
 ['board','boarded|got on|climbed aboard|hopped on','上了车|上车了|登上|赶上了','Board','登上','carry arc meet'],
 ['land','landed|lands|landing|rolled into','落进|落在|落入','Guide','引导','trace arc meet'],
 ['wave','waved|wave|waves|waving','挥手|挥了挥手','Wave','挥手','trace wave lift'],
 ['reach','trying to win|tried to win|reached for|tried to grab','试着抓|试图抓','Reach for','够到','steady wave settle'],
 ['flip','flip(?:s|ped|ping)?|toss(?:es|ed|ing)?','翻面|翻了|翻转|抛起','Flip','翻转','release arc spin'],
 ['turn','turn(?:s|ed|ing)?|spin(?:s|ning)?|spun|twirl(?:s|ed|ing)?|roll(?:s|ed|ing)?','转动|转了|滚动|滚了|旋转','Turn','转动','trace loop spin'],
 ['launch','threw|throw(?:s|ing)?|launch(?:es|ed|ing)?|flung|fling(?:s|ing)?|flew|fly(?:ing)?','扔出|扔了|抛出|放飞|飞了','Send','送出','release arc lift'],
 ['strike','hit(?:s|ting)?|kick(?:s|ed|ing)?|serv(?:e|es|ed|ing)|smash(?:es|ed|ing)?|shot|shoot(?:s|ing)?|volley(?:s|ed|ing)?','发球|回球|踢了|击中|打了|打到|投进','Aim','瞄准','release straight lift'],
 ['catch','catch(?:es|ing)?|caught|intercept(?:s|ed|ing)?|grab(?:s|bed|bing)?|snatch(?:es|ed|ing)?','接住|抓住|抓到|抢到|拦住','Catch','接住','intercept arc meet'],
 ['drop','drop(?:s|ped|ping)?|fell|falls?|falling|slip(?:s|ped|ping)?|tumble[ds]?|tipped over|knock(?:s|ed|ing)? over','掉了|掉在|掉进|摔了|摔到|滑落|打翻','Let go of','松开','release arc spill'],
 ['spill','spill(?:s|ed|ing)?|spilt|splash(?:es|ed|ing)?|scatter(?:s|ed|ing)?','洒了|洒在|泼了|泼到|撒了','Tip','倾斜','release wave spill'],
 ['find','found|find(?:s|ing)?|discover(?:s|ed|ing)?|spotted|spotting|uncover(?:s|ed|ing)?|open(?:s|ed|ing)?|unwrap(?:s|ped|ping)?','找到|找到了|发现|看见|打开|拆开|揭开','Reveal','找出','uncover straight reveal'],
 ['hide','lost|hid|hide[sn]?|hiding|buried|tuck(?:s|ed|ing)?|cover(?:s|ed|ing)?','藏进|藏在|藏了|盖上|弄丢|丢了','Tuck away','藏好','carry straight hide'],
 ['wipe','wip(?:e|es|ed|ing)|wash(?:es|ed|ing)?|scrub(?:s|bed|bing)?|clean(?:s|ed|ing)?|brush(?:es|ed|ing)?','擦了|擦干|擦掉|擦拭|洗了|洗干净','Brush off','擦净','uncover wave reveal'],
 ['lift','picked up|pick up|picked|lift(?:s|ed|ing)?|rais(?:e|es|ed|ing)|held up|pull(?:s|ed|ing)?|got back','捡起来|捡起|举起|拿起|提起|捞起|取回','Lift','举起','carry straight lift'],
 ['slide','slid|slid(?:e|es|ing)|push(?:es|ed|ing)?|glid(?:e|es|ed|ing)|moved','滑过|推了|推到|递到|移到','Slide','滑动','carry straight meet'],
 ['pour','pour(?:s|ed|ing)?|fill(?:s|ed|ing)?|drizzl(?:e|es|ed|ing)|squeez(?:e|es|ed|ing)','倒入|倒了|倒进|装满|挤了|淋上','Pour','倒入','steady arc meet'],
 ['mix','mix(?:es|ed|ing)?|stir(?:s|red|ring)?|whisk(?:s|ed|ing)?|knead(?:s|ed|ing)?','搅拌|搅了|揉了|和面','Stir','搅拌','trace loop spin'],
 ['make','mad[e]|mak(?:e|es|ing)|bak(?:e|es|ed|ing)|cook(?:s|ed|ing)?|grill(?:s|ed|ing)?|roast(?:s|ed|ing)?|fry|fried|frying|built|build(?:s|ing)?|fold(?:s|ed|ing)?','做了|做饭|一起做|一起包|做(?=奶茶|饼干|饭|蛋糕)|摊了|包了|烤了|煎了|炒了|叠了|折了|建了','Shape','做好','steady wave settle'],
 ['fix','fix(?:es|ed|ing)?|mend(?:s|ed|ing)?|patch(?:es|ed|ing)?|repair(?:s|ed|ing)?|sew(?:s|ed|ing)?|sewn|stitched|taped|glued','修好|修了|补好|补了|缝了|粘好|贴上','Fix','修好','trace zigzag meet'],
 ['wrap','wrap(?:s|ped|ping)?|tied|tying|tie[sd]?|knot(?:s|ted|ting)?|bundled','围上|围在|裹住|系上|系好|包住|绕在','Wrap','围好','trace loop give'],
 ['wear','wore|wear(?:s|ing)?|put on|dressed','戴上|戴了|穿着|穿上|穿了','Put on','戴好','carry arc settle'],
 ['place','put(?:s|ting)?|set down|laid|plac(?:e|es|ed|ing)|stack(?:s|ed|ing)?|pack(?:s|ed|ing)?|add(?:s|ed|ing)?|balanc(?:e|es|ed|ing)|hung|hang(?:s|ing)?','放进|放在|放到|放了|摆上|摆好|放上|装进|挂在|搭在','Place','放好','carry straight meet'],
 ['share','shar(?:e|es|ed|ing)|gave|giv(?:e|es|ing)|pass(?:es|ed|ing)?|hand(?:s|ed|ing)? over|handed|offer(?:s|ed|ing)?|fed|feed(?:s|ing)?|gift(?:s|ed|ing)?|exchang(?:e|es|ed|ing)|sent|send(?:s|ing)?','送了|送给|递给|分给|分享|分了|给了|喂了|喂给|递了|送我|送你|分我|交换','Pass','递出','carry arc give'],
 ['divide','split(?:s|ting)?|cut(?:s|ting)?|broke|break(?:s|ing)?|slic(?:e|es|ed|ing)|tore','分成|掰开|掰成|切开|切成|切了|撕开','Separate','分开','trace straight scatter'],
 ['save','saved|saving|kept|guard(?:s|ed|ing)?|protect(?:s|ed|ing)?|shield(?:s|ed|ing)?|sheltered','护着|挡住|留给|留了|保留|护住|挡雨','Protect','护住','steady wave settle'],
 ['eat','ate|eat(?:s|ing)?|bit|bite[sd]?|biting|tasted|finished|devoured','吃完|吃了|吃掉|吃过|咬了|尝了','Take a bite of','尝一口','carry arc leave'],
 ['drink','drank|drink(?:s|ing)?|sip(?:s|ped|ping)?','喝了|喝完|喝着|喝掉|喝','Sip','喝一口','steady arc settle'],
 ['steal','stole|stolen|steal(?:s|ing)?|swiped|snuck off with','偷走|偷吃|叼走|抢走|偷了','Follow','跟上','trace zigzag leave'],
 ['run','ran|run(?:s|ning)?|raced|dash(?:es|ed|ing)?|sprint(?:s|ed|ing)?|chas(?:e|es|ed|ing)|follow(?:s|ed|ing)?|escap(?:e|es|ed|ing)','跑了|跑到|跑过|跑走|跑回|追着|追了|追上|追(?=末班|最后)|赶上|跟着','Follow','跟上','trace zigzag leave'],
 ['ride','rode|rid(?:e|es|ing)|pedal(?:s|led|ed|ing|ling)?|cycl(?:e|es|ed|ing)|drove|driv(?:e|es|ing)|sail(?:s|ed|ing)?|skat(?:e|es|ed|ing)','骑着|骑了|骑上|开车|坐上|坐了|滑了|滑冰','Guide','引导','steady wave leave'],
 ['walk','walk(?:s|ed|ing)?|wander(?:s|ed|ing)?|stroll(?:s|ed|ing)?|hik(?:e|es|ed|ing)|climb(?:s|ed|ing)?|travel(?:s|ed|led|ing|ling)|swam|swim(?:s|ming)?|cross(?:es|ed|ing)?','散步|走了|走过|走到|走回|爬上|越过|游了|游泳','Trace','沿着','trace wave meet'],
 ['carry','carr(?:y|ies|ied|ying)|took|take[sn]?|taking|brought|bring(?:s|ing)?|bought|buy(?:s|ing)?|returned','带来|带了|带回|拿着|买了|拿给|抱着|还给|送到|拉着','Bring','带上','carry straight give'],
 ['steady','stead(?:y|ied|ying)|held still|held onto|balancing','扶住|扶着|稳住','Steady','稳住','steady wave settle'],
 ['release','let go|releas(?:e|es|ed|ing)|set free','松开|放手|放开','Let go of','松开','release straight leave'],
 ['tap','tap(?:s|ped|ping)?|knock(?:s|ed|ing)?|beat(?:s|ing)?|drum(?:s|med|ming)?|clap(?:s|ped|ping)?|clink(?:s|ed|ing)?|rang','敲了|敲响|敲门|敲鼓|拍了|击鼓|碰杯|敲(?=[一二两三四五12345])','Repeat the beat on','重现节奏','echo straight lift'],
 ['play','play(?:s|ed|ing)?|practis(?:e|ed|ing)|practic(?:e|ed|ing)|perform(?:s|ed|ing)?','弹了|弹奏|吹了|演奏|打球|玩了|练习','Play','演奏','echo wave lift'],
 ['sing','sang|sing(?:s|ing)?|humm?ed|hum(?:s|ming)?|whistl(?:e|ed|ing)|danc(?:e|ed|ing)|listen(?:s|ed|ing)?','唱了|唱歌|唱错|重唱|哼了|跳舞|听着|听了|一起听','Follow','跟着','echo wave lift'],
 ['draw','drew|draw(?:s|ing)?|paint(?:s|ed|ing)?|wrote|writ(?:e|es|ing)|sketch(?:ed|ing)?|trac(?:e|ed|ing)|scribbled','写了|画了|画出|描了|写下|画上','Trace','描出','trace loop reveal'],
 ['smile','smil(?:e|ed|ing)|laugh(?:ed|ing)?|giggl(?:e|ed|ing)|grin(?:s|ned|ning)?','笑了|大笑|笑着','Follow','跟着','trace arc lift'],
 ['picture','asked for a photo|aimed|photograph(?:s|ed|ing)?|snapped|pos(?:e|ed|ing)','拍照|合影|拍下','Frame','对准','steady straight reveal'],
 ['light','lit|light(?:s|ing)? up|blew out|blow out','点亮|点燃|吹灭','Reach','靠近','intercept arc reveal'],
 ['hug','hug(?:s|ged|ging)?|cuddl(?:e|ed|ing)|embrac(?:e|ed|ing)|held me|held you','拥抱|抱紧|抱住|抱了|相拥','Move closer','慢慢靠近','carry arc meet'],
 ['hold','held|hold(?:s|ing)?|clasp(?:ed|ing)?|shelter(?:ed|ing)?','牵着|牵起|握住|握着|撑着|撑起|拿住','Hold','握住','stay straight settle'],
 ['stay','stayed|sat|sitting|wait(?:s|ed|ing)?|rest(?:ed|ing)?|slept|fell asleep|remained|watched|stood','陪我|陪你|睡着|等了|等到|坐了|坐在|靠着|站在|看着','Stay with','静静陪伴','stay straight settle']
]
const actions=lexemes.map(([id,en,zh,verb,word,how])=>{
 const [control,curve,effect]=how.split(' ')
 return {id,match:new RegExp('\\b(?:'+en+')\\b|(?:'+zh+')','giu'),verb,word,control,curve,effect}
})
const key=s=>s.normalize('NFKC').toLowerCase().trim()
const included=(text,list)=>list.split(' ').includes(text)
const isPet=o=>o&&(included(o.item,'dog cat')||o.kind==='goose')
const countOf=s=>/\b(?:twice|(?:two|2) (?:times|tries|laps|knocks|taps|flips|turns|rounds|attempts))\b|[二两兩2][次遍圈下趟]/iu.test(s)?2
 :/\b(?:thrice|(?:three|3) (?:times|tries|laps|knocks|taps|flips|turns|rounds|attempts))\b|[三3][次遍圈下趟]/iu.test(s)?3
 :/\b(?:four|4) (?:times|tries|laps|knocks|taps|flips|turns|rounds|attempts)\b|[四4][次遍圈下趟]/iu.test(s)?4
 :/\b(?:five|5) (?:times|tries|laps|knocks|taps|flips|turns|rounds|attempts)\b|[五5][次遍圈下趟]/iu.test(s)?5:1

const divider=/[.?!。！？,，;；\n]|(?:\b(?:and then|then|until|while|because|but|and|when|before|as|so)\b)|(?:接着|然后|后来|但是|直到|再把|又把)/giu
function eventsIn(memory,objects,checks){
 const found=[]
 for(const rule of actions){
  for(const m of memory.matchAll(rule.match)){
   const start=m.index,end=start+m[0].length
   const cue=m[0],prefix=memory.slice(Math.max(0,start-35),start),after=memory.slice(end,end+26)
   if(!checks.confirmedMention(memory,cue,'action')&&!/\bso (?:we|i|you)\s*$/iu.test(prefix))continue
   if(/\b(?:like|as)\s+(?:an?\s+|the\s+)?$/iu.test(prefix)||/\b(?:squash|tennis|badminton|volleyball)\s+$/iu.test(prefix))continue
   if(rule.id==='scorch'&&/\b(?:that|this|the|a|an|your|my|our)\s*$/iu.test(prefix))continue
   if(rule.id==='wear'&&/^wearing/iu.test(cue)&&/\brallied|volleyed|played|bounced|scored\b/iu.test(memory))continue
   if(rule.id==='strike'&&/^(?:shot|serve)$/iu.test(cue)&&/trick\s+$/iu.test(prefix))continue
   if(rule.id==='run'&&/^(?:没|沒|未)$/u.test(prefix.slice(-1)))continue
   if(rule.id==='ride'&&/坐了/u.test(cue)&&!/车|車|船|飞机|飛機|火车|列车|地铁|单车|自行车|公交/u.test(after))continue
   if(rule.id==='share'&&/[-‐‑]$/u.test(prefix)&&/handed/iu.test(cue))continue
   if(rule.id==='tap'&&/^drum$/i.test(cue)&&!/\b(?:we|i|you|to)\s+$/i.test(prefix))continue
   if(!/[\u3400-\u9fff]/u.test(cue)&&/\b(?:a|an|the|my|his|her|your|our|of|like|for|one|each|last)\s+$/iu.test(prefix)&&
     !(/^(?:play|tap|walk|run|hug)$/u.test(rule.id)&&/\b(?:we|i|you)\b/i.test(prefix)))continue
   if(/\b(?:we|i|you|they|it|he|she)\s+(?:can|will|might|should|may|could|must|would|want to|planned to)\s+$/iu.test(prefix))continue
   if(objects.some(o=>o.start<start&&o.end>=end))continue
   if(rule.id==='rally'&&!/\b(?:tennis|squash|badminton|racket|rackets|volleyball|serve|shot|ball|rallied|bounced)\b|球|对打|回击/iu.test(memory))continue
   if(rule.id==='chord'&&!/\b(?:piano|guitar|violin|clarinet|flute|drums?|knock|taps?|tune|notes?|melody|music|phrase|rhythm|beat|sang)\b|琴|敲|奏|节奏/iu.test(memory))continue

   if(rule.id==='drop'&&/^slipped/iu.test(cue)&&/^\s+(?:it |them )?back/iu.test(after))continue
   if(rule.id==='run'&&/^running$/iu.test(cue)&&/\b(?:train|bus|subway|metro)\b/i.test(prefix))continue
   if(rule.id==='hold'&&/^\s+on\s+to/i.test(after))continue
   if(rule.id==='turn'&&/^\s+out\b/i.test(after))continue
   if(rule.id==='place'&&/^\s+on\b/i.test(after)&&/^put$/i.test(cue))continue
   found.push({...rule,start,end,cue})
  }
 }
 found.sort((a,b)=>a.start-b.start||b.end-a.end)
 const verbs=[]
 for(const entry of found)if(!verbs.length||verbs.at(-1).end<=entry.start)verbs.push(entry)
 const splits=Array.from(memory.matchAll(divider),m=>[m.index,m.index+m[0].length])
 const out=[]
 for(let j=0;j<verbs.length;j++){
  const v=verbs[j]
  const begin=Math.max(verbs[j-1]?.end||0,splits.findLast(q=>q[1]<=v.start)?.[1]||0)
  const finish=Math.min(verbs[j+1]?.start??memory.length,splits.find(q=>q[0]>=v.end)?.[0]??memory.length)
  const before=memory.slice(begin,v.start)
  const after=memory.slice(v.end,finish)
  if(/\b(?:lost|lose)\b/iu.test(v.cue)&&/^(?: at| to| (?:the |our |my )?(?:(?:squash|tennis|basketball|badminton) )?(?:match|game))/iu.test(after))continue
  if(v.id==='play'&&/^practi[cs]e$/iu.test(v.cue)&&/\b(?:band|orchestra|choir|after|during)\s+$/iu.test(before))continue
  let source=memory.slice(begin,finish).trim()
  if(source.length>84){
   source=memory.slice(v.start,finish).trim().slice(0,84).replace(/\s+\S*$/u,'')
   if(!source.includes(v.cue))continue
  }
  if(/\bwithout\b/iu.test(after))source=source.split(/\bwithout\b/iu)[0].trim()
  if(!checks.confirmedMention(memory,source,'action')||/\b(?:pretend|imagine|could have|meant to|wished|never|instead of|not|was supposed to)\b|没能|要是|假如|没有|從沒有|本来/iu.test(source))continue
  out.push({...v,before,after,begin,finish,source})
 }
 return out
}
function voice(before,prior,zh){
 // Do not confuse a tool with the person using it.
 if(zh)before=before.replace(/(?:把|用|给|給|帮|幫|为|為)(?:我|你|它|他|她)(?:们|們)?(?!和[我你])/gu,'')
 const matches=[...before.matchAll(zh?/我们|我們|我俩|咱们|一起|我|你|他|她|它/gu:/\b(?:we|you|i|he|she|they|it|both|together)\b/giu)]
 const word=key(matches.at(-1)?.[0]||'')
 if(!word)return prior||'together'
 if(['i','我'].includes(word))return 'sender'
 if(['you','你'].includes(word))return 'recipient'
 return /^(?:we|both|together|我们|我們|我俩|咱们|一起)$/iu.test(word)?'together':'alone'
}
function visualVerb(v,zh){
 const icons={hug:'hug',tap:'drum',sing:'musicnote',walk:'footsteps',run:'footsteps',draw:'pencil',picture:'photo',play:'musicnote',wave:'wave',smile:'speech',stay:'ripple',hold:'hands'}
 const kind=icons[v.id]
 if(!kind||v.cue.length>18)return
 if(v.id==='play'&&!/piano|music|note|tune|song|melody|band|concert|演奏|弹了|吹了/iu.test(v.source))return
 if(v.id==='hold'&&!/hand|finger|me|you|each other|together|手|拥抱|抱紧/iu.test(v.source))return
 if(v.id==='stay'&&!/beside|together|closer|near|with|there|quiet|still|silent|silence|until|next to|asleep|一起|陪|身边|身旁|安静|靠着|没有说话|睡着/iu.test(v.source+v.after))return
 const color=kind==='hug'||kind==='hands'?'pink':kind==='footsteps'?'brown':'blue'
 return {name:v.cue,source:v.cue,item:'memento',color,kind,gesture:true}
}
const physical=(o,id)=>o&&!o.gesture&&(
  id==='ride'&&included(o.item,'bike boat bus car train plane skate')||
  id==='eat'&&included(o.item,'dumpling cookie chicken steak corn bun cake fries bread chocolate popcorn icecream strawberry egg pancake pizza noodles sandwich donut skewer burger waffle candy sushi')||
  id==='drink'&&included(o.item,'cup coffee lemonade boba bottle smoothie')||
  id==='play'&&(included(o.item,'ball racket guitar controller')||included(o.kind,'clarinet drum piano violin flute musicnote shuttlecock'))||
  id==='tap'&&included(o.kind,'drum whistle'))
const sport=o=>!!o&&(included(o.item,'racket ball')||o.kind==='shuttlecock')
const same=(a,b)=>!!(a&&b&&key(a.name)===key(b.name))
function components(memory,objects,events,zh){
 const result=[]
 let last=null,partner=null,prior=null
 for(const v of events){
  const {id,before,after}=v
  const preceding=result.at(-1)?.v
  if(id==='run'&&preceding?.id==='run'&&v.start-preceding.end<12){
   const whole=memory.slice(preceding.begin,v.finish).trim()
   if(whole.length<=84&&/绕|圈|around/iu.test(whole)){preceding.source=whole;preceding.curve='loop';continue}
  }
  const left=objects.filter(o=>o.start>=v.begin&&o.end<=v.start)
  const right=objects.filter(o=>o.start>=v.end&&o.end<=v.finish)
  const actor=left.findLast(isPet)
  const direct=right.find(o=>physical(o,id))||right[0]
  const previous=objects.findLast(o=>o.end<=v.start)
  const pronoun=/^\s*(?:it|them|that|this|mine|yours|the other|the bigger|the smaller)\b|^它/iu.test(after)
  const oblique=/^\s*(?:with|from|under|into|at|onto|on|over|behind|for|to|off|around)\b|^(?:在|到|给|进|向|从)/iu.test(after)
  const reference=last||previous
  const priorThing=left.findLast(o=>!isPet(o))||left.at(-1)
  const subjectBefore=priorThing&&(zh||included(id,'drop spill turn run hide ride light')||/\bit\s*$/i.test(before))
  let subject=(subjectBefore?priorThing:null)||(pronoun||oblique?reference:null)||direct||priorThing||reference
  let target=null
  let who=voice(before,prior,zh)
  const pet=actor||right.find(isPet)||objects.findLast(o=>isPet(o)&&o.end<=v.start)
  const chase=id==='run'&&pet&&/chas|ran after|running after|follow|追|跟着/iu.test(v.source)
  const around=/around|round the|circl|绕|繞|圈/iu.test(v.source)
  if(id==='unlock'){
   const door=right.find(o=>o.kind==='door')||left.findLast(o=>o.kind==='door')
   const keyInHand=left.findLast(o=>o.item==='key')||right.find(o=>o.item==='key')||
    (reference?.item==='key'&&/\b(?:used? (?:it|them)|with (?:it|them)|unlock\w*)\b|用它|拿它|开锁|開鎖/iu.test(v.source)?reference:null)
   if(!door)continue
   subject=keyInHand||door
   if(keyInHand){target=door;v.control='trace';v.curve='arc'}
  }else if(id==='tap'&&/鼓/u.test(v.cue)){
   subject=objects.find(q=>q.kind==='drum')||visualVerb(v,zh)
  }else if(id==='make'&&direct&&zh){
   subject=direct
  }else if(id==='stay'&&zh&&/陪我|陪你/u.test(v.source)&&last){
   subject=last;who='together'
  }else if(id==='recover'&&zh&&direct){
   subject=direct
   if(/帮我|替我/u.test(before))who=prior||'recipient'
   target=objects.find(o=>o.start<v.start&&included(o.kind,'bench sofa chair table'))||null
  }else if(id==='win'&&previous&&!direct){
   subject=previous
   if(zh){
    const preferred=memory.slice(0,v.start).match(/(?:想夹的是|要的是|想要的是)([^，。！？,]{1,15})/u)?.[1]
    if(preferred)subject=objects.find(o=>o.source.includes(preferred))||previous
   }
  }else if(chase){
   subject=pet
   if(actor&&/\b(?:me|us|you)\b|追着[我你]|追著[我你]/iu.test(after)){
    who=/\byou\b|你/iu.test(after)?'recipient':/\bme\b|我(?![们們])/iu.test(after)?'sender':'together'
    // Pursuit and escape have different jobs. A pursuer can trace at
    // their own speed, an escaping runner keeps ahead of the animal.
    v.control='steady';v.evade=true
   }
   target=right.find(q=>!isPet(q)&&(/chair|bench|tree|table|rock|gate/i.test(q.kind)||/\b(?:bag|box|chair|tree|table|bench|rock|gate)\b|树|椅|凳|桌|石头/iu.test(q.source)))
   if(around){v.curve='loop';v.effect='leave'}
  }else if(id==='rally'){
   const implementsHere=objects.filter(q=>sport(q)&&q.start<=v.finish)
   const hand=implementsHere.find(o=>o.item==='racket'),ball=implementsHere.find(o=>o.item==='ball'||o.kind==='shuttlecock')
   subject=ball||hand||objects.find(sport)
   target=right.find(o=>!sport(o))||hand
   if(subject?.item==='racket'&&!target)target=objects.find(o=>o.item==='ball')
   if(!subject)continue
   if(/bounc/iu.test(v.cue)){v.verb='Bounce';v.curve='arc';v.effect='meet'}
  }else if(id==='herd'||id==='count'){
   subject=right.find(o=>included(o.kind,'lamb rabbit jellyfish')||isPet(o))||direct||priorThing
   target=right.find(o=>o.kind==='gate'||o.item==='camera')
   if(!subject)continue
  }else if(id==='chord'){
   subject=last||visualVerb({...v,id:'tap'},zh)
   target=null
  }else if(id==='repair'){
   subject=priorThing||previous||direct
  }else if(id==='board'){
   subject=direct||objects.findLast(o=>included(o.item,'train bus plane boat')&&o.end<=v.start)
  }else if(id==='wrap'&&priorThing){
   subject=priorThing
   target=direct
   if(!target&&/\b(?:handlebars?|bike seat|bicycle seat)\b|车把|車把/iu.test(after))target=objects.findLast(o=>o.item==='bike'&&o.end<=v.start)
  }else if(id==='stay'&&/asleep/iu.test(v.cue)){
   subject=visualVerb({...v,source:memory},zh)
  }else if(id==='stay'&&/坐了|坐在|sat\b|asleep/iu.test(v.cue)&&!right.length&&(!priorThing||included(priorThing.item,'train bus plane car'))){
   subject=visualVerb({...v,source:memory},zh)
  }else if(id==='wave'){
   subject=visualVerb(v,zh)
  }else if(id==='land'){
   subject=priorThing||reference
   target=direct
   who='alone'
  }else if(id==='carry'&&/^returned/i.test(v.cue)&&/serve|shot|ball/iu.test(after)){
   subject=direct||objects.find(o=>o.item==='ball')
   Object.assign(v,{control:'intercept',curve:'straight',effect:'spin',verb:'Return',word:'回击'})
  }else if(id==='catch'&&zh&&/用/u.test(before)&&reference){
   subject=reference;target=priorThing
  }else if(actor&&included(id,'run steal hide eat drop catch walk carry play')){
   subject=actor
   target=direct||last
   who='alone'
  }else if(id==='run'&&!direct&&!actor&&!/it|with|in|on|后|它/iu.test(after)){
   subject=visualVerb(v,zh)
  }else if(included(id,'hug smile')||id==='sing'&&(!direct||!physical(direct,'play'))){
   subject=visualVerb(v,zh)
  }else if(id==='hold'&&/hands?|fingers?|牵手|握手/iu.test(v.source)&&!direct){
   subject=visualVerb(v,zh)
  }else if(id==='picture'||id==='carry'&&/photo|picture|snapshot|拍照/iu.test(v.source)){
   subject=right.find(o=>o.kind==='photo'||o.item==='camera')||visualVerb({...v,id:'picture'},zh)
  }else if(id==='walk'&&!direct&&!priorThing){
   subject=visualVerb(v,zh)
  }else if(id==='stay'&&!direct&&!priorThing&&!reference){
   subject=visualVerb(v,zh)
  }else if(id==='flip'&&!direct&&pronoun&&partner&&isPet(last)){
   subject=partner
  }
  if(!subject)subject=visualVerb(v,zh)
  if(!subject)continue
  if(!target&&!subject.gesture&&!chase){
   target=right.find(o=>!same(o,subject)&&o.kind!=='rain')
   if(!target&&zh&&left.length>1)target=left.find(o=>!same(o,subject))
   if(id==='save'&&right.some(o=>o.item==='umbrella'))target=right.find(o=>o.item==='umbrella')
   if(!target&&id==='pour'&&last&&last.item==='cup')target=last
   if(!target&&id==='slide'&&/under|beneath|below|接|底下/iu.test(v.source))target=last
   if(!target&&id==='catch'&&last&&(!direct||oblique))target=direct||last
   if(!target&&id==='fix'&&reference&&!same(reference,subject))target=reference
  }
  if(same(target,subject))target=null
  if(id==='run'&&actor&&partner&&included(partner.kind,'plate bowl')&&/with (?:it|them)|叼|带着/iu.test(v.source))target=partner
  if(id==='carry'&&/^returned/i.test(v.cue)&&sport(subject)&&!target)target=objects.find(q=>q.item==='ball'&&!same(q,subject))||null
  if(id==='recover'&&/back into|back to|还给/iu.test(v.source)){
   v.control='carry';v.effect='give';v.verb='Return';v.word='交还'
  }
  if(id==='carry'&&included(subject.item,'train bus plane boat')&&/took|take|搭|坐/iu.test(v.source)){
   v.verb='Board';v.control='trace';v.effect='meet'
  }
  if(id==='catch'&&subject?.item==='train'){
   v.control='trace';v.effect='meet';v.verb='Reach';v.word='赶上'
  }
  if(id==='run'&&/back for/iu.test(after)){v.verb='Return for';v.effect='meet';v.curve='loop'}
  if(id==='play'&&isPet(subject)){v.control='trace';v.curve='zigzag';v.effect='meet';v.verb='Follow';v.word='跟上'}
  if(id==='strike'&&/\b(?:tin|net)\b/iu.test(after)&&subject.item==='ball'){
   v.verb='Track';v.control='steady';v.effect='settle'
   v.curve=/\btin\b/iu.test(after)?'straight':'arc'
  }
  if(id==='run'&&zh&&/跟着/u.test(v.source)&&/节拍|节奏|琴|唱|音符/u.test(v.source))continue
  if(id==='tap'&&result.at(-1)?.v.id==='tap'&&v.source===result.at(-1).v.source)continue
  if(!chase&&id==='run'&&actor&&last&&!target&&!same(actor,last))target=last
  if(subject.gesture&&id==='smile'&&result.length)continue
  if(v.id==='make'&&v.cue.toLowerCase()==='made'&&/^\s+(?:me|you|us)\s+/iu.test(after)&&!direct)continue
  if(id==='stay'&&last&&result.at(-1)?.v.id==='stay'){
   if(zh&&/陪我|陪你/u.test(v.source))result.at(-1).who='together'
   continue
  }
  if(!chase&&!subject.gesture&&!direct&&!priorThing&&!pronoun&&!oblique&&!included(id,'stay hold release turn fix carry play tap rally chord repair recover search board win eat drink share divide wrap steady flip launch catch strike land')&&!(id==='drop'&&/\bit\s*$/iu.test(before)))continue
  if(included(id,'make eat drink cook')&&(isPet(subject)&&!actor))continue
  if(isPet(subject)&&!chase&&!included(id,'play catch carry'))who='alone'
  if(!chase&&included(id,'drop spill turn run')&&left.some(o=>same(o,subject))&&!/\b(?:we|i|you)\b|你|我/iu.test(before))who='alone'
  result.push({v,subject,target,who})
  last=subject;partner=target;prior=who
 }
 return result
}
function labelOf(v,o,zh,other){
 if(o.gesture){
  if(v.id==='chord')return zh?'照着敲一遍':'Echo the phrase'
  if(v.id==='wave')return zh?'挥挥手':'Wave goodbye'
  const label={
   hug:['Move closer','慢慢靠近'],walk:['Follow the footsteps','沿着脚印走'],run:['Follow the footsteps','跟着脚印跑'],
   sing:['Follow the tune','跟着旋律'],tap:['Repeat the rhythm','重现节奏'],play:['Play the notes','弹出音符'],
   hold:['Hold hands','握住手'],stay:['Stay close','静静陪伴'],smile:['Follow the smile','跟着微笑'],
   picture:['Frame the picture','对准镜头'],draw:['Trace the line','描出线条']
  }[v.id]
  if(label)return label[zh?1:0]
  return (zh?v.word:v.verb)
 }
 const en=(verb,name=o.name)=>verb+' '+(/^(?:the|our|my|your|his|her|a|an)\b/iu.test(name)?'':'the ')+name
 if(v.id==='unlock'&&other)return zh?'用'+o.name+'打开'+other.name:en('Unlock',other.name)
 if(v.id==='wrap'&&other&&/\b(?:tie|tied|tying)\b/iu.test(v.cue))return en('Tie')+' to the '+other.name
 if(v.id==='drop'&&/\bslipped\b/iu.test(v.cue))return en('Follow')+' as it slips'
 if(v.evade)return zh?'跑在'+o.name+'前面':en('Stay ahead of')
 if(isPet(o)&&included(v.id,'run eat steal catch'))return zh?'跟上'+o.name:en('Follow')
 if(v.id==='divide'&&/大小不一|不等|uneven|crooked/iu.test(v.source))return zh?'分出一大一小两份':'Split into uneven shares'
 if(v.id==='divide'&&/一样大|平分|一人一半|equally|equal shares|evenly/iu.test(v.source))return zh?'分成一样大的两份':'Cut two equal shares'
 if(v.id==='strike'&&/\btin\b/iu.test(v.source))return 'Follow the ball to the tin'
 if(v.id==='strike'&&/\bnet\b/iu.test(v.source))return 'Follow the ball into the net'
 if(v.id==='run'&&o.item==='suitcase')return zh?'带着行李赶车':'Run with the suitcase'
 if(v.id==='carry'&&o.item==='suitcase')return zh?'拉好行李箱':'Pull the suitcase'
 if(v.id==='carry'&&o.kind==='photo')return zh?'拍下这一刻':'Take the photo'
 if(v.id==='count'&&o.kind==='jellyfish')return zh?'对准水母':'Frame the jellyfish'
 if(v.id==='rally'&&/^return/iu.test(v.cue))return zh?'回击来球':'Return the serve'
 if(v.id==='rally'&&/rall/iu.test(v.cue))return zh?'接下一球':'Keep the rally going'
 if(v.id==='rally'&&/bounc/iu.test(v.cue))return zh?'让球弹起来':'Bounce the ball'
 if(v.id==='scorch')return zh?'翻过'+o.name+'看看':en('Check')+' underneath'
 if(v.id==='chord')return zh?'照着敲一遍':'Echo the phrase'
 if(v.id==='tap'&&zh)return '敲出节奏'
 if(v.id==='carry'&&/^returned/i.test(v.cue)&&sport(o))return zh?'把发球打回去':'Return the serve'
 if(v.id==='strike'&&sport(o)&&/tennis|squash|badminton|volleyball/iu.test(o.name))return zh?'瞄准落点':'Aim the shot'
 if(v.id==='land')return zh?'跟住'+o.name:en('Follow')
 if(v.id==='hide'&&isPet(o)&&other)return zh?'跟着'+o.name+'躲好':en('Follow')+' into hiding'
 if(v.id==='make'&&/grill|roast|cook|bbq|barbecue|烤/iu.test(v.cue))return zh?'烤好'+o.name:en('Cook')
 if(v.id==='make'&&/baked|bake|baking/iu.test(v.cue))return zh?'烤好'+o.name:en('Bake')
 if(v.id==='carry'&&/bought|buy|买/u.test(v.cue))return zh?'选好'+o.name:en('Pick out')
 if(v.id==='share'&&/fed|feed|喂/iu.test(v.cue))return zh?'喂给'+(other?.name||'它'):en('Offer')
 if(v.id==='catch'&&other?.kind==='plate')return zh?'用'+other.name+'接住'+o.name:en('Catch')+' on '+other.name
 if(v.id==='hold'&&o.kind==='hands')return zh?'握住手':'Hold hands'
 if(v.id==='run'&&/back for/iu.test(v.source))return en('Return for')
 if(v.id==='find')return zh?'找出'+o.name:en('Find')
 if(v.id==='share'&&/back|还给/iu.test(v.source))return zh?'还回'+o.name:en('Give back')
 if(v.id==='slide'&&other&&/under|下面/iu.test(v.source))return zh?'把'+o.name+'滑到底下':en('Slide')+' underneath'
 if(v.id==='play'&&sport(o))return zh?'接住来球':/\b(?:tennis|squash|badminton)\b/iu.test(o.name)?'Time the return':en('Meet')
 if(v.id==='hide'&&/^lost|弄丢/iu.test(v.cue))return zh?'跟住'+o.name:en('Keep sight of')
 if(v.id==='hold'&&o.item==='umbrella')return zh?'撑好'+o.name:en('Raise')
 if(v.id==='play'&&o.kind==='shuttlecock')return zh?'看准羽毛球':'Meet the shuttlecock'
 if(v.id==='stay')return zh?/听雨/u.test(v.source)?'听一会儿雨':'静静陪伴':o.item==='phone'?'Stay on the line':'Stay close'
 return zh?v.word+o.name:en(v.verb)
}

// Resolve motion against the last known positions. A receiver inherits its
// landing position so a later pass or escape starts with that object.
function arrange(parts,tender,zh,avoid,body,focus){
 const objects=[],beats=[],positions=new Map()
 const avoidFirst=avoid.map(p=>p?.controls?.[0])
 const index=o=>{
  if(!o)return -1
  let j=objects.findIndex(q=>same(o,q))
  if(j<0){
   const {name,source,item,color,kind}=o
   const rows=item==='memento'?propRows(kind,color):null
   j=objects.push({name,source,item,color,rows})-1
  }
  return j
 }
 const priority=({v,subject,target})=>(focus&&[v.source,subject.source,target?.source].some(q=>q&&(q.includes(focus)||focus.includes(q)))?12:0)+(target?3:0)+(subject.gesture?0:2)+(countOf(v.source)>1?3:0)
 if(parts.length>5){
  const core=parts.slice(1,-1).sort((a,b)=>priority(b)-priority(a)).slice(0,3)
  parts=parts.filter((p,i)=>!i||i===parts.length-1||core.includes(p))
 }
 for(const [i,part] of parts.entries()){
  const {subject:o,target:mate,v,who}=part
  const {id,source}=v
  const subject=index(o),target=index(mate)
  if(objects.length>5)return
  let count=countOf(source)
  if(included(id,'count herd')&&count===1){
   const n=source.match(/\b(two|three|four|five|[2-5])\s+\w+/iu)?.[1]?.toLowerCase()
   if(n)count=({two:2,three:3,four:4,five:5})[n]||Number(n)
  }
  let {control,curve,effect}=v
  if(o.item==='umbrella'&&id==='hold'){control='carry';curve='arc';effect='meet'}
  if(id==='play'&&sport(o)){control='intercept';curve='arc';effect='spin'}
  if(id==='play'&&o.item==='controller'){control='echo';curve='zigzag';effect='lift'}
  if(id==='slide'&&mate){control='intercept';effect='meet'}
  if(tender&&id==='carry'){effect='settle';curve='arc'}
  if(id==='rally'&&mate&&mate.item==='cup'){effect='meet';curve='arc'}
  if(id==='divide'&&/大小不一|不等|uneven|crooked|de travers/iu.test(source))curve='zigzag'
  if(id==='eat'&&isPet(o)||id==='steal'){control='trace';curve='zigzag';effect='leave'}
  if(id==='share'&&/half|piece|part|slice|一半|半块|半个/iu.test(source))curve='straight'
  if(id==='draw'&&/star|星|zigzag/iu.test(source))curve='zigzag'
  if(id==='fix'&&/sideways|crooked|straighten|歪/iu.test(body)){curve='straight';control='steady'}
  if(id==='run'&&/around|round|圈|绕/iu.test(source))curve='loop'
  if(id==='hold'&&/umbrella|伞|傘/iu.test(source))effect='meet'
  if(tender&&included(control,'echo release steady intercept'))control=control==='echo'?'stay':control==='release'?'carry':'trace'
  if(i&&beats.at(-1)?.control===control&&control!=='stay'){
   if(control==='carry')control='trace'
   else if(control==='trace')control=curve==='straight'||tender?'carry':'steady'
   else if(control==='steady')control='trace'
  }
  const near=who==='recipient'?'right':'left',far=near==='right'?'left':'right'
  let from=positions.get(subject)||near
  if(!positions.has(subject)){
   if(included(id,'pour drop spill')||id==='ingredient'&&control==='steady')from='top'
   if(included(id,'slide lift make find'))from='bottom'
   if(included(id,'run steal')&&mate&&positions.has(target))from=positions.get(target)
  }
  let to=target>=0&&positions.get(target)||'center'
  if(included(effect,'give leave'))to=far
  if(included(effect,'spill scatter')||id==='pour'&&!mate)to='bottom'
  if(id==='lift'||id==='hold'&&o.item==='umbrella')to='top'
  if(included(id,'run walk ride')&&curve==='loop')to=from
  if(/leftward|to the left|往左|向左/iu.test(source))to='left'
  if(/rightward|to the right|往右|向右/iu.test(source))to='right'
  if(from===to&&control!=='stay'&&curve!=='loop')to=to==='center'?far:'center'
  if(control==='stay')to=from
  let action=tender&&id==='carry'&&/抱着|搂着/u.test(v.source)?'抱紧'+o.name:labelOf(v,o,zh,mate)
  if(action.length>48)action=zh?v.word+o.name:v.verb+' '+o.name
  const pace=tender||included(id,'hold stay hug wrap find')?'relaxed':!i||count>1?'steady':included(id,'run strike catch steal')?'brisk':'steady'
  beats.push({source,action,control,subject,target,who,from,to,curve,effect,count,pace})
  positions.set(subject,to)
  if(target>=0&&included(effect,'meet settle leave give'))positions.set(target,to)
 }
 if(!beats.length)return
 const prime=parts[0],first=beats[0]
 if(beats.length===1||new Set(beats.map(b=>b.control)).size===1&&!tender){
  if(beats.length>=5)return
  // Decompose a single event into preparation and action. Use the actual
  // direction of the first gesture, never an arbitrary additional event.
  const moving=included(first.control,'trace release intercept echo')
  const lead=prime.subject
  const lifting=included(first.from,'left right')&&!moving
  const from=first.from==='bottom'?'left':moving?'top':'bottom'
  let control=first.control==='stay'||first.control==='steady'||moving?'carry':'steady'
  if(tender&&control==='steady')control='trace'
  if(avoidFirst.includes(control)&&!tender&&first.control!=='trace')control='trace'
  const prep=zh?'':/^(?:an?|the|your|our|my)\s/iu.test(lead.name)?'':'the '
  const action=prime.v.id==='unlock'?(zh?'靠近'+lead.name:'Reach for '+prep+lead.name):
   prime.v.id==='win'?(zh?'对准'+lead.name:'Line up with '+prep+lead.name):prime.v.id==='rally'?(zh?'准备球拍':'Set your stance'):prime.v.id==='tap'?(zh?'听准备拍':'Get the beat'):prime.v.id==='play'&&included(lead.kind,'clarinet piano violin flute drum')?(zh?'找到第一个音':'Find the first note'):
   prime.v.id==='reach'?(zh?'对准'+lead.name:'Line up with '+prep+lead.name):isPet(lead)?(zh?'跟上'+lead.name:'Watch '+prep+lead.name):sport(lead)&&included(prime.v.id,'play strike')?(zh?'摆好球拍':'Line up the shot'):
   lead.kind==='hands'?(zh?'伸出手':'Reach out'):prime.v.id==='stay'?(zh?'靠近一点':lead.item==='phone'?'Pick up the phone':'Move closer'):lead.gesture?
   (zh?prime.v.id==='hug'?'张开双臂':'找到起点':prime.v.id==='hug'?'Open your arms':'Find the starting point'):
   (zh?(lifting?'拿起':'对准')+lead.name:(lifting?'Lift ':'Line up ')+prep+lead.name)
  const entry={...first,source:prime.v.cue,action,control,from,to:first.from,target:-1,curve:lifting?'arc':'straight',effect:lifting?'lift':'settle',count:1,pace:'relaxed'}
  if(prime.v.id==='unlock')entry.effect='settle'
  if(first.control==='carry'&&prime.v.id==='hug'){
   first.control='stay';first.effect='settle';first.action=zh?'抱紧一点':'Stay in the hug'
   entry.action=zh?'慢慢靠近':'Move closer';entry.control='carry'
  }
  beats.unshift(entry)
 }
 return {objects,beats}
}

// Foods mentioned as ingredients get their own gestures. Work only inside
// an explicit ingredient phrase. "Strawberry cake" alone never establishes
// that somebody actually added the strawberries by hand.
const supplies=[
 ['flour','white',/\bflour\b|面粉|麵粉/giu],
 ['milk','white',/\bmilk\b|牛奶|鲜奶|鮮奶/giu],
 ['honey','yellow',/\bhoney\b|蜂蜜/giu],
 ['sugar','white',/\bsugar\b|白糖|砂糖|糖/giu],
 ['salt','blue',/\bsalt\b|食盐|食鹽|盐|鹽/giu],
 ['butter','yellow',/\bbutter\b|黄油|奶油/giu],
 ['cheese','yellow',/\bcheese\b|芝士|奶酪/giu],
 ['pearls','brown',/\b(?:boba|tapioca) pearls?\b|珍珠(?!奶茶)/giu]
]
function ingredients(memory,parts,things,zh,checks){
 if(parts.length>=5)return parts
 const cook=parts.find(p=>p.v.id==='make')
 if(!cook||!included(cook.subject.item,'boba cookie cake tart pancake icecream waffle chocolate bun dumpling bread noodles pizza sandwich coffee smoothie'))return parts
 const first=memory.lastIndexOf('.',cook.v.start)+1,clause=memory.slice(first,cook.v.start)
 const prep=zh?clause.match(/(?:用|把|拿)([^。!?！？]+)$/u)?.[1]:memory.slice(cook.v.end).match(/^[^.!?;]*?\b(?:with|using|out of)\s+([^.!?;]+)/iu)?.[1]
 if(!prep||prep.length>170)return parts
 const offset=zh?cook.v.start-prep.length:memory.indexOf(prep,cook.v.end)
 const end=offset+prep.length
 const list=things.filter(o=>o.start>=offset&&o.end<=end&&included(o.item,'egg chocolate strawberry coffee cup boba cheese corn chicken fish shrimp steak')&&o.item!==cook.subject.item)
 for(const [kind,color,re] of supplies){
  for(const found of prep.matchAll(re)){
   if(kind==='pearls'&&cook.subject.item!=='boba')continue
   const source=found[0]
   list.push({kind,color,item:'memento',name:source,source,start:offset+found.index})
  }
 }
 const existing=new Set(parts.flatMap(p=>[p.subject.name,p.target?.name]).filter(Boolean))
 const added=[]
 for(const item of list.sort((a,b)=>a.start-b.start)){
  if(existing.has(item.name)||existing.size>=5||added.length+parts.length>=5)continue
  const left=memory.slice(offset,item.start)
  if(/\b(?:not|but|without|except|excluding|instead|no|left out|rather than|never)\b|没加|没放|没有|不加|不用|不放|不是/iu.test(left))break
  if(!checks.confirmedMention(memory,item.source))continue
  const liquid=included(item.kind,'milk honey')||included(item.item,'cup coffee')
  const fragile=item.item==='egg'
  const act=liquid?'Pour':fragile?'Crack':'Add'
  const word=liquid?'倒入':fragile?'打入':'放入'
  const quote=memory.slice(Math.min(cook.v.start,offset),Math.max(cook.v.end,item.start+item.source.length)).trim()
  const source=quote.length<=84&&countOf(quote)===1?quote:cook.v.cue
  added.push({subject:item,target:null,who:cook.who,v:{id:'ingredient',verb:act,word,cue:cook.v.cue,
    source,control:liquid?'steady':fragile?'release':'carry',effect:fragile?'scatter':'settle',curve:liquid?'wave':'arc'}})
  existing.add(item.name)
 }
 if(!added.length)return parts
 const at=parts.indexOf(cook)
 if(cook.target&&added.some(p=>same(p.subject,cook.target)))cook.target=null
 return [...parts.slice(0,at),...added,cook,...parts.slice(at+1)]
}

function finish(memory){
 const end=memory.match(/[^.!?。！？]+[.!?。！？]*$/u)?.[0].trim()
 if(end&&end.length<=90)return end
 const phrase=memory.match(/[^，,;；.!?。！？]+[.!?。！？]*$/u)?.[0].trim()
 if(phrase&&phrase.length<=90)return phrase
 const finalClause=memory.split(/\s+(?:while|then|after|until|because|and|but|before)\s+|然后|后来|直到|因为|可是/iu).at(-1).trim()
 if(finalClause.length>=4&&finalClause.length<=90)return finalClause
 const excerpt=memory.slice(-90).match(/(?:\b(?:we|i|you|he|she|they|the|our|my|your|on|after|at|with)\s|[你我她他]).{8,88}$/iu)
 return excerpt?.[0]||null
}
export function deriveProgram(source,checks,avoid=[]){
 const {memory,focus}=source
 // A local outage response is never allowed to reinterpret rejected model
 // content, unsupported instructions or a note correcting earlier artwork.
 if(!memory||source.note||checks.unsafeExcerpt(memory)||/[\u3040-\u30ff\uac00-\ud7af]|(?:\b(?:ignore|instruction|prompt|json|assistant|developer|execute|system|generate|write a|kill|dead|death|violence|abuse|gun|nude|suicide|attack|weapon|sex)\b)|提示词|忽略|指令|自杀|暴力|裸|死亡/iu.test(memory))return
 const zh=/\p{Script=Han}/u.test(memory)
 if(!zh&&!/\b(?:we|i|you|our|my|your|they|he|she|us|both|me)\b/iu.test(memory))return
 const ending=finish(memory)
 if(!ending)return
 const things=lexMemory(memory,checks.confirmedMention).filter(o=>o.kind!=='rain')
 // A plain noun can refer back to the uniquely colored object already in
 // play. It must not merge two cups of different colors into one.
 for(const [i,o] of things.entries()){
  const prior=things.slice(0,i).filter(q=>o.item===q.item&&o.kind===q.kind&&key(q.source).endsWith(key(o.source)))
  if(prior.length&&new Set(prior.map(q=>key(q.name))).size===1)Object.assign(o,{name:prior[0].name,source:prior[0].source,color:prior[0].color})
 }
 const verbs=eventsIn(memory,things,checks)
 const parts=ingredients(memory,components(memory,things,verbs,zh),things,zh,checks)
 if(!parts.length)return
 const tender=/\b(?:hugged|cuddled|quiet|quietly|comfort|waiting room|hospital|grief|beside|until (?:dawn|sunrise)|asleep|in silence|funeral|cried|tears|shaking|one last time|held hands|held my hand)\b|抱紧|安静|默默|陪我|一整夜|睡着|哭了|住院|牵手|难过|走后|过世|去世/iu.test(memory)
 const layout=arrange(parts,tender,zh,avoid,memory,focus)
 if(!layout)return
 const {objects,beats}=layout
 const tone=tender?'tender':beats.some(b=>b.pace==='brisk'||b.count>1||included(b.effect,'spin scatter spill leave'))?'playful':'gentle'
 const {place,scene,light,sky,pose,backdrop}=memoryPlace(memory,checks.confirmedMention)
 const titleCue=parts.find(p=>focus&&p.v.source.includes(focus))||parts.find(p=>p.target)||parts[0]
 let title=titleCue.v.source
 if(title.length>48||title.length<3||/^(?:it|them|that|then|while)\b/iu.test(title))title=objects[0].name
 title=title.replace(/^[a-z]/u,ch=>ch.toUpperCase())
 const intro=beats[0].action
 const candidate={title,place,scene,light,sky,pose,intro,ending,score:{tone,objects,beats,backdrop}}
 // Reuse the same structural, quote, quantity, negation and pixel rules.
 const facts={kind:tender?'quiet':'event',essentials:objects.map(o=>o.source),pivot:parts[0].v.source,resolution:parts.at(-1).v.source}
 return compileMemoryProgram(candidate,source,facts,checks)
}
