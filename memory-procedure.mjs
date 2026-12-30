// Server-only, for an unavailable generation provider. This parser binds words
// to moving objects and state changes. It does not identify a game, choose an
// activity from the catalog, or make a decision based on the venue.
import {lexMemory} from './memory-lexicon.mjs'
import {memoryPlace} from './memory-place.mjs'
import {memoryTravelContext} from './memory-scenery.mjs'
import {propRows} from './memory-pixel-props.mjs'
import {compileMemoryProgram} from './memory-composer.mjs'
import {audition} from './memory-audition.mjs'
import {memoryWorld} from './memory-world.mjs'
import {memoryPerformance} from './memory-score-play.mjs'

// Each lexical entry describes one physical change, never a complete scene.
// Controls can differ for the same movement when the object is held, flying,
// hidden, moving under its own power or being received by another object.
// A gesture is an event, even if there's no tangible object in that clause.
// Prefer whole phrases over component verbs ("caught my eye" is not a catch).
const reactions=[
 ['hush',/(?:tr(?:y|ying|ied)|struggl(?:e|ed|ing)) (?:(?:so |really )?hard )?not to (?:laugh|giggle|wake(?: up)?|make (?:a |any )?noise)|(?:tr(?:y|ied|ying) to )?(?:be|stay(?:ed|ing)?|keep(?:ing)?|kept|remain(?:ed|ing)?) (?:as |very |really )?(?:quiet|silent|still)|(?:tr(?:y|ied|ying) to )?(?:keep|kept) a straight face|(?:hid(?:ing)?|stifl(?:e|ed|ing)|suppress(?:ed|ing)?|muffl(?:e|ed|ing)|swallow(?:ed|ing)?|chok(?:e|ed|ing) back|(?:held|hold(?:ing)?) (?:in|back)) (?:a |our |the |my |your |their )?(?:laugh(?:s|ter)?|giggles?|chuckles?)|(?:kept|held|hold(?:ing)?) (?:our |the |my |your )?(?:laugh(?:s|ter)?|giggles?) (?:in|back)/, /(?:努力|尽量|盡量|拼命)?(?:忍住不笑|憋住不笑|憋(?:着|著|住)?笑|忍(?:着|著)笑|保持安[静靜]|小[声聲]点|不敢笑(?:出[声聲])?)/,'Stay quiet','安静一点','stay straight settle'],
 ['whisper',/whisper(?:ed|s|ing)?|murmur(?:ed|s|ing)?|(?:said|told|saying) (?:under (?:my|your|our) breath|softly)|shush(?:ed|es|ing)?/,/(?:悄悄|偷偷|小[声聲]|[轻輕][声聲]|低[声聲])(?:[说說]|[讲講]|[问問]|[喊叫])了?|[耳私][语語]|[说說]悄悄[话話]/,'Whisper','悄悄说','echo wave give'],
 ['lip',/bit (?:my|your|our|his|her) lips?|cover(?:ed|ing) (?:my|your|our) mouth/,/咬住嘴唇|捂[着住]嘴/,'Press your lips together','抿住嘴','stay straight settle'],
 ['joke',/(?:told|tell(?:ing)?|made|mak(?:e|ing)|crack(?:ed|ing)?) (?:me |you |us )?(?:a |the |another |my |your |our )?(?:(?:terrible|silly|funny|bad|dumb|stupid|corny|inside|same|little) )?jokes?|jok(?:ed|ing)|did (?:an?|the|your|my) (?:impression|imitation)|made (?:a |the )?(?:funny|silly|goofy|weird) faces?/,/[讲講说說]了?(?:一[个個])?笑[话話]|扮鬼[脸臉]|做(?:了|[个個])?鬼[脸臉]/,'Tell the joke','讲个笑话','echo arc give'],
 ['glance',/gave (?:me|you|us) (?:a|the|that) look|(?:our|your|my|their) eyes met|met (?:my|your|his|her|each other['’]s) (?:eyes?|gaze)|caught (?:my|your|his|her|each other['’]s) eyes?|(?:took )?one look at|(?:look(?:ed|ing)?|glanc(?:ed|ing)) (?:over )?(?:back )?at (?:(?:each|one) (?:other|another)|me|you)|(?:swapp|exchang|trad)ed (?:a )?(?:glances?|looks?)|(?:made|making) eye contact|locked eyes|wink(?:s|ed|ing)?/,/看了?对方一眼|看了?[你我]一眼|[对對][视視](?:了?一眼)?|四目相[对對]|相[视視]|[挤擠眨]了?眨?眼/,'Meet their eyes','对上目光','carry arc meet'],
 ['burst',/burst(?:ing)? (?:out (?:laughing|giggling)|into (?:laughter|giggles))|brok(?:e|en) (?:out )?(?:into (?:giggles|laughter)|down laughing)|crack(?:s|ed|ing)? up|bust(?:ed)? out laughing|erupted in(?:to)? laughter|doubled over laughing|cackl(?:e|ing|ed)|snort(?:ed|ing|s)?(?: with laughter)?|fell (?:over|down|apart) laughing|(?:finally )?let (?:it|the giggles|the laughter) out|lost it/,/[没沒]忍住笑(?:了起[来來]|了)?|憋不住笑(?:了起[来來]|了)?|忍不住笑(?:了起[来來]|了)?|笑出[声聲](?:[来來])?|哈哈大笑|放[声聲]大笑|[开開]始大笑|笑[喷噴]了?|笑翻了?|大笑(?:了起[来來]|了)?/,'Let the laugh out','笑出声来','release arc lift'],
 ['laugh',/(?:(?:could(?:n['’]t| not)|wouldn['’]t|can['’]t) (?:stop|help) |kept (?:on )?|started |began |(?:got|had|caught|getting|having|catching) (?:a (?:fit|case) of (?:the )?|the )?)?(?:laugh(?:s|ing|ed|ter)?|giggl(?:e[sd]?|ing)|chuckl(?:e[sd]?|ing)|snicker(?:ed|ing)?|snigge?r(?:ed|ing)?)|could(?:n['’]t| not) keep a straight face/,/笑[个個]不停|笑不停|一直(?:在)?笑|笑得停不下[来來]|笑到|笑得|笑了起[来來]|笑了|偷笑|一起笑|咯咯笑|笑[声聲]|笑[着著]/,'Share the laugh','一起笑','echo wave lift'],
 ['smile',/smil(?:e|ed|es|ing)|grin(?:s|ned|ning)?|beam(?:ed|ing)/,/微笑(?:了)?|咧嘴笑(?:了)?/,'Smile back','露出微笑','carry arc lift'],
 ['tear',/cried|cry(?:ing)?|wept|sob(?:bed|bing)|teared up|burst into tears|tears (?:rolled|ran|streamed)/,/哭(?:了起[来來]|了|着|出[声聲]|[红紅]了眼)|流[泪淚]|眼[泪淚][掉流]了/,'Catch the tears','接住眼泪','trace wave settle'],
 ['sneeze',/sneez(?:ed|es|ing)|hiccup(?:s|ped|ing)/,/打(?:了|了[一两二三四五]?[个個])?喷嚏|打嗝/,'Catch the sneeze','打个喷嚏','release zigzag scatter'],
 ['sleep',/doz(?:e|ed|ing) off|nodded off|(?:fell|falling|drifted|drifting) asleep|slept|napped|fell into a nap/,/睡[着著]了?|睡了|打(?:起|了)?瞌睡/,'Drift off','睡着了','stay straight settle'],
 ['trip',/tripp(?:ed|ing)|stumbled|stumbling|lost (?:my|your|our|his|her|their) balance|(?:slipped|fell) (?:over|on|down|backwards?)|fell flat|took a tumble/,/摔倒了?|打滑了?|[绊絆]倒了?|滑倒了?|踉跄了?|脚下一滑/,'Catch your footing','稳住脚步','trace zigzag spill'],
 ['support',/(?:caught|steadied|rescued|grabbed|supported|saved) (?:me|us|you|him|her|each other)(?! (?:a|an|one|the|some|my|your|that|this|it|two|three|four|five|[2-5])\b)|(?:pulled|helped|lifted|picked) (?:me|you|him|her|each other) (?:back )?up|grabbed (?:my|your) (?:arm|wrist)/,/(?:一把)?(?:扶住|拉住|接住|拽住)了?[我你]|把[我你](?:扶|拉)了?起[来來]/,'Catch them','一把扶住','intercept arc meet'],
 ['squeeze',/squeez(?:e[sd]?|ing)(?= (?:back|(?:my|your|our|his|her|each other['’]s|one another['’]s) (?:hands?|fingers?|arms?|shoulders?)|yours|mine|it|me|you)\b)|held (?:my|your) hand(?: tightly)?/,/(?:回)?(?:捏|握)(?:了|紧|緊|住)(?=.{0,7}(?:手|下))|捏了捏/,'Squeeze back','轻轻握住','echo straight meet'],
 ['comfort',/(?:put|wrapped|slipped) (?:my|your|our|his|her|an) arms? (?:around|round)|held (?:me|you|us|each other) (?:close|tight)/,/靠在[我你](?:的)?肩|搂着|摟著/,'Put an arm around them','轻轻搂住','carry arc meet'],
 ['signal',/called (?:each other|me|you|him|her|us)|dial(?:ed|led)|hung up|rang (?:me|you)|(?:got|heard) (?:a )?(?:busy (?:tone|signal)|engaged tone)/,/[打拨撥]了?[电電][话話]|[拨撥]通了?|挂[断斷]|[听聽]到忙音|占[线線]/,'Call','拨电话','echo straight meet']
].map(([id,en,zh,...labels])=>[id,en.source,zh.source,...labels])

const consequences=[
 ['fish',/went fishing|entered (?:the |a )?fishing (?:contest|competition|tournament)|fished(?= (?:at|for|from|in|on|off|by|along|beside|together|all))|fishing(?= (?:at|from|in|on|off|by|along|beside|together|all))|cast (?:the|my|our|your) (?:line|rod|fishing line)/,/[钓釣][鱼魚](?:比[赛賽])?|甩[竿杆]/,'Watch the line','留意鱼线','stay straight settle'],
 ['pilfer',/(?:tr(?:ied|ying)|attempt(?:ed|ing)) to (?:steal|swipe|snatch|sneak|grab)|reached (?:across|over) for/,/(?:[尝嘗][试試]|[试試][图圖]|想要)偷(?:吃|走|拿)/,'Reach for','试着伸手','steady straight settle'],
 ['overcook',/(?:left|kept|leaving|keeping)(?= [^,.!?;]{0,68}\b(?:too long|longer than (?:intended|planned|I should have|we should have|you should have))\b)/,/[烤煎炒煮炸焖燜]了?(?:太|[过過])久了?/,'Watch','留意火候','steady wave settle'],
 ['portion',/left(?= (?:(?:you|me) (?:a|an|the|my|your|one|some)\b|[^,.!?;]{1,52} for (?:you|me)\b))/,/专门留了|專門留了/,'Set aside','留好','carry arc settle'],
 ['doneness',/turn(?:ed|ing) (?:golden(?: brown)?|crisp|crispy|brown|black|charred)|(?:was|got|became) (?:golden(?: brown)?|crisp|crispy|charred)|brown(?:ed|ing)|crisped(?: up)?|sizzl(?:ed|ing)/,/(?:烤|煎|炒)(?:得|到|至)?(?:金[黄黃]|焦[黄黃]|焦脆|酥脆)|滋滋[响響]/,'Watch','看好火候','steady straight settle'],
 ['wobble',/wobbl(?:es|ing|ed)|teeter(?:ed|s|ing)|totter(?:ing|ed)|rocked back and forth|shook|start(?:ed|ing) to tip|(?:nearly|almost) tipped/,/晃(?:了晃|[来來]晃去|起来|了一下)|[摇搖][摇搖]晃晃/,'Steady','稳住','steady wave settle'],
 ['zip',/zipp(?:ed|ing) (?:it |them )?(?:up|shut|closed)|unzipp(?:ed|ing)|unroll(?:ed|ing)|unwrap(?:ped|ping)|unfold(?:ed|ing)|unfasten(?:ed|ing)/,/拉上拉[链鏈]|拉[开開]拉[链鏈]|展开|解[开開]/,'Open','打开','uncover straight reveal'],
 ['missedCatch',/(?:couldn['’]t|could not|failed to) (?:catch|grab|hold|reach|save)/,/[没沒](?:有|能)?(?:接住|抓住|拿[稳穩]|[够夠]到)/,'Reach for','试着接住','trace arc leave'],
 ['weather',/(?:(?:the )?wind )?(?:turned|flipped|blew|blown) (?:(?:it|them) )?inside out|(?:rain|wind) (?:soaked|drenched|hit|whipped|pelted)|got (?:soaked|drenched)|pelted|buffeted/,/[风風].{0,4}吹翻了?|淋湿了?|淋[成透]/,'Brace','顶住','steady wave spin'],
 ['pourThrough',/pour(?:ed|ing) (?:from|out of)|served(?= .{1,15}(?:tea|coffee|cocoa|juice|soup))/,/从.{1,8}(?:倒出|倒了)/,'Pour','倒出','steady arc meet'],
 ['warm',/warm(?:ed|ing)|cool(?:ed|ing)|toast(?:ed|ing)|simmer(?:ed|ing)|heat(?:ed|ing)(?: up)?|melt(?:ed|ing)(?= (?:the |our |my |a )?(?:butter|cheese|chocolate))/,/加[热熱]|保[温溫]|煮了?|熬了?|晾凉/,'Warm','加热','steady wave settle'],
 ['leap',/jump(?:ed|s|ing)|leap(?:t|ed|s|ing)|hopp(?:ed|ing)|sprang|pounc(?:ed|es|ing)|dived?|dove/,/跳[了上到出进]|扑[上向进]|蹦[了到上]/,'Jump','跳到','release arc meet'],
 ['lure',/coax(?:ed|ing)|lur(?:ed|ing)|tempt(?:ed|ing)|enticed/,/引[来出]|哄[出来]/,'Lure','引出','trace wave meet'],
 ['steer',/steer(?:ed|ing)|maneuver(?:ed|ing)|manoeuvr(?:ed|ing)/,/推着|掌舵/,'Steer','掌好方向','steady zigzag leave'],
 ['collide',/bump(?:ed|ing)|crash(?:ed|ing)|ran into|collided|knock(?:ed|ing) into|banged into/,/撞[了上到翻]|碰[到翻]/,'Bump','撞到','release straight scatter'],
 ['breathe',/(?:blew|blow(?:ing|s)?) (?:on|into|through|across)|(?:blew|blowing)(?= (?:soap )?bubbles)/,/吹了吹|吹[着气]|吹(?=泡泡)/,'Blow','轻轻吹','steady wave settle'],
 ['sort',/sort(?:ed|ing)|arrang(?:ed|ing)|organi[sz](?:ed|ing)/,/分[类類]|排好|按[颜顔顏]色排/,'Sort','分好','trace zigzag settle'],
 ['delay',/(?:was |were |got |been )?(?:delayed|running late)|(?:flight|train|bus) delays?|(?:got|were) (?:stuck|stranded) (?:at|in) (?:the )?(?:airport|station|terminal|departure lounge)/,/延[误誤]了?|晚[点點]了?|推[迟遲]了?|[滞滯]留/,'Wait out','等候','stay straight settle'],
 ['miss',/miss(?:ed|ing)(?= (?:the |our |my |your |a )?(?:(?:first|last|night|connecting|early|morning) )?(?:flight|train|plane|bus|boat|ferry|subway|tram))|(?:it|the (?:train|bus|boat|ferry)) (?:pulled away|left without us)/,/[错錯][过過]了?(?=.{0,7}(?:[车車]|航班|船))/,'Watch it leave','目送','trace straight leave'],
 ['dismantle',/came off|came undone|unrave(?:l|ll)ed|came loose|snapped off|fell off|(?:wheel|handle|zipper|strap) broke/,/[松鬆]了|脱落了?|断了|坏了/,'Follow the loose end','松开','release wave leave'],
 ['stuck',/(?:got|was|were|became) (?:stuck|wedged|jammed|caught)(?! (?:in|at) (?:the )?(?:rain|airport|terminal|station|storm|traffic))/ ,/卡(?:在|住|进)|塞不进/,'Stop at','卡在','steady straight settle'],
 ['collapse',/collaps(?:ed|ing)|caved in|fell apart|split open|burst open|(?:spilled|tumbled|fell) out|broke open|toppled over/,/塌了?|垮了?|散架了?|散落|撒了一地|翻倒了?/,'Follow the fall of','跟着落下','release zigzag scatter'],
 ['rescue',/rescu(?:ed|ing)|(?:fish(?:ed|ing)|scoop(?:ed|ing)|pull(?:ed|ing)|pluck(?:ed|ing)|digging|dug) (?:(?:it|them) )?out|scooped up|salvaged|snagged|saved(?= (?:my|your|our|the) [^,.]+ (?:before|from))/,/救[回出下]了?|[捞撈](?:了?起[来來]|回|出)|[拣撿]回/,'Rescue','救回','intercept arc lift'],
 ['wind',/(?:wind|breeze|gust) (?:blew|took|caught|carried|sent|whisked)|(?:was |got )?(?:blown|blew) (?:(?:it|them) )?(?:into|off|out|away|across|down)|sailed away|flew off/,/吹走了?|吹跑了?|吹[进進]了?/,'Follow','跟住','trace wave leave'],
 ['sink',/sank|sunk|sinking|drowned|went under|melted|melt(?:s|ing)|disappeared/,/沉了|下沉|融化了?|化掉了?|消失了/,'Watch','看着','trace arc hide'],
 ['skip',/skipp(?:ed|ing)(?= (?:the |some |flat )?(?:stones?|rocks?|pebbles?))/,/打水漂/,'Skip','打水漂','release arc spin'],
 ['balance',/balanc(?:ed|ing|es?)|(?:kept|held) (?:it|them) balanced/,/保持平衡|顶在|[稳穩]住/,'Balance','稳住','steady wave settle'],
 ['echoed',/did (?:just |exactly )?(?:the )?(?:exact )?same (?:thing|move)|did the same|tried it too|(?:tried|did) (?:it|that) (?:again|too|back)|(?:tried|trying) to copy(?: (?:you|me|that))?|copied (?:me|you|that)|(?:had|took) (?:my|your) turn/,/也[来來]了?一次|学着[我你]|照做了?/,'Try it too','也试一试','echo wave lift'],
 ['giveaway',/gave (?:you|me|us|him|her|them) away/,/暴露了(?:我的|你的)?位置/,'Spot','发现','uncover wave reveal'],
 ['pinch',/(?:shut|closed|slammed) on|(?:snagged|trapped|pinched) (?:my|your|our)/,/[夹夾]住了?/,'Catch','夹住','trace straight settle'],
 ['prop',/(?:held|holding|kept) (?:(?:it|them) )?open/,/撑[开開]了?|[顶頂]住了?/,'Hold open','撑开','steady straight settle'],
 ['stretch',/stretch(?:es|ed|ing)?|spread(?: out)?/,/铺开|撑展|拉长了?/,'Stretch','展开','trace wave settle'],
 ['puff',/(?:(?:tried|trying) to )?(?:blow|blew|blowing) (?:it |them |one |both )?out/,/试着吹灭|吹熄/,'Blow','吹气','release wave leave'],
 ['trade',/trad(?:e[sd]?|ing)|swapp(?:ed|ing)|exchanged/,/换了|交换了?|换回/,'Trade','换回','carry arc give'],
 ['press',/pressed|slipped(?= (?:my |a |the |your |it |our ))|sliding|stuffed/,/塞给|塞到|塞进/,'Press','递过','carry straight give'],
 ['sift',/sift(?:ed|ing) through|dug through|rummaged through/,/翻[找遍]|扒开/,'Sift through','翻找','uncover wave reveal'],
 ['unhook',/unhook(?:ed|ing|s)?|took (?:(?:it|them) )?off the hook|freed/,/[摘取]下[鱼魚][钩鉤]/,'Unhook','摘下','trace arc reveal'],
 ['return',/returned|gave (?:it|them) back|handed (?:it|them) back/,/[还還][给給]了?/, 'Give back','还回','carry straight give'],
 ['turns',/took turns|taking turns|took it in turns|took it in turn/,/[轮輪]流/,'Take turns','轮流','carry straight give'],
 ['hear',/heard|listened for/,/[听聽]到了?/,'Listen for','听见','stay wave settle'],
 ['twist',/turned out to be|(?:it|that) was(?= (?:actually |just )?(?:our|my|your|the|a|an) )|turned out (?:it was )?|inside was|ended up being/,/原来是|原來是|竟然是/,'Reveal','原来是','uncover straight reveal']
].map(([id,en,zh,...labels])=>[id,en.source,zh.source,...labels])
const lexemes=[...reactions,...consequences,
 ['unlock','unlock(?:ed|s|ing)?|open(?:ed|s|ing)?(?= (?:the |my |a |your |our )?(?:(?:front|back|side|blue|red|wooden|garden|bedroom|apartment) )?door\\b)','开锁|開鎖|打开(?=.{0,6}门)|打開(?=.{0,6}門)|开(?=门)|開(?=門)','Open','打开','carry straight reveal'],
 ['search','search(?:es|ed|ing)?(?: for| the [a-z]+ for)?|look(?:s|ed|ing)? (?:for|under|behind|inside)|hunt(?:ed|ing)? for','寻找|去找|找了','Search for','寻找','trace zigzag hide'],
 ['recover','retriev(?:ed|ing)|slipped (?:(?:it|them) )?back|got (?:it|them) back|brought (?:it|them) back','追[回到]来了?|[捡撿]回[来來]|找回|尋回|寻回|找到啦','Recover','找回','uncover straight reveal'],
 ['repair','fitted|reassembled|glued back|put (?:the )?(?:(?:two|three|four) )?pieces back','拼好|拼回|装回|修复','Reassemble','拼回','trace zigzag meet'],
 ['scorch','burn(?:ed|t|ing)|charred|scorched|overcooked','烤焦|烧焦|煎糊|烤糊','Turn over','翻过','release arc spin'],
 ['chord','echoed|copied|repeated|played back|knocked back','照着敲|跟着敲|按着敲|重复了|模仿','Echo','重现','echo wave lift'],
 ['rally','rall(?:ied|ying)|bounc(?:e|ed|ing)|returning|returned|return','对打|打回|回击|弹进|弹入|彈進|彈入','Return','回击','intercept wave spin'],
 ['herd','round(?:ed|ing) up|herd(?:ed|ing)|guid(?:e|ed|ing)','赶着|赶回|赶羊','Guide','引导','trace zigzag meet'],
 ['count','count(?:ing|ed)|framed|fram(?:e|ing) (?:all|the)|get (?:all|both)','数了|数着|数羊','Follow','跟上','intercept loop reveal'],
 ['win','won|managed to grab|finally grabbed','夹到了|抓到了|赢得|赢了|夹到','Lift','夹起','steady straight lift'],
 ['board','boarded|got on|climbed aboard|hopped on','上了车|上车了|登上|赶上了','Board','登上','carry arc meet'],
 ['land','landed|lands|landing|rolled into','落进|落在|落入','Guide','引导','trace arc meet'],
 ['wave','waved|wave|waves|waving','挥手|挥了挥手','Wave','挥手','trace wave lift'],
 ['reach','trying to win|tried to win|reached for|tried to grab|trying to catch|tried to catch','试着抓|试图抓','Reach for','够到','steady wave settle'],
 ['flip','flip(?:s|ped|ping)?|toss(?:es|ed|ing)?','翻面|翻了|翻转|抛起','Flip','翻转','release arc spin'],
 ['turn','turn(?:s|ed|ing)?|spin(?:s|ning)?|spun|twirl(?:s|ed|ing)?|roll(?:s|ed|ing)?','转动|转了|滚动|滚了|旋转','Turn','转动','trace loop spin'],
 ['launch','threw|throw(?:s|ing)?|launch(?:es|ed|ing)?|flung|fling(?:s|ing)?|flew|fly(?:ing)?','扔出|扔了|抛出|放飞|飞了','Send','送出','release arc lift'],
 ['strike','hit(?:s|ting)?|kick(?:s|ed|ing)?|serv(?:e|es|ed|ing)|smash(?:es|ed|ing)?|shot|shoot(?:s|ing)?|volley(?:s|ed|ing)?','发球|回球|踢了|击中|打了|打到|投进','Aim','瞄准','release straight lift'],
 ['catch','catch(?:es|ing)?|caught|intercept(?:s|ed|ing)?|grab(?:s|bed|bing)?|snatch(?:es|ed|ing)?','接住|抓住|抓到|抢到|拦住','Catch','接住','intercept arc meet'],
 ['drop','drop(?:s|ped|ping)?|fell|falls?|falling|slip(?:s|ped|ping)?|tumble[ds]?|tipped over|knock(?:s|ed|ing)? over|knocked(?= .{1,33} (?:off|over|down))','掉了|掉在|掉进|摔了|摔到|滑落|打翻|摔[碎坏]|掉到|碰掉|掉落|落下','Let go of','松开','release arc spill'],
 ['spill','spill(?:s|ed|ing)?|spilt|went (?:all over|everywhere)|ended up all over|splatter(?:s|ed|ing)?|splash(?:es|ed|ing)?|scatter(?:s|ed|ing)?','洒了|洒在|泼了|泼到|撒了|洒了一地','Tip','倾斜','release wave spill'],
 ['find','found|find(?:s|ing)?|discover(?:s|ed|ing)?|spotted|spotting|uncover(?:s|ed|ing)?|open(?:s|ed|ing)?|unwrap(?:s|ped|ping)?','找到|找到了|发现|看见|打开|拆开|揭开','Reveal','找出','uncover straight reveal'],
 ['hide','lost|left(?= (?:my |your |our |a |the |it |them ).{0,18}(?:on|in|behind|at) )|hid|hide[sn]?|hiding|buried|tuck(?:s|ed|ing)?|cover(?:s|ed|ing)?','落在(?=.{0,8}(?:出租[车車]|公交|地铁|店|站))|藏进|藏在|藏了|盖上|弄丢|丢了','Tuck away','藏好','carry straight hide'],
 ['wipe','wip(?:e|es|ed|ing)|wash(?:es|ed|ing)?|rins(?:e|es|ed|ing)|scrub(?:s|bed|bing)?|clean(?:s|ed|ing)?|brush(?:es|ed|ing)?|dabb(?:ed|ing)|mopp(?:ed|ing)','擦了擦|擦了|擦干|擦掉|擦拭|洗了|洗干净','Brush off','擦净','uncover wave reveal'],
 ['lift','picked up|pick up|picked|lift(?:s|ed|ing)?|rais(?:e|es|ed|ing)|held up|pull(?:s|ed|ing)?|got back','捡起来|捡起|举起|拿起|提起|捞起|取回','Lift','举起','carry straight lift'],
 ['slide','slid|slid(?:e|es|ing)|push(?:es|ed|ing)?|glid(?:e|es|ed|ing)|moved','滑过|推了|推到|递到|移到','Slide','滑动','carry straight meet'],
 ['pour','pour(?:s|ed|ing)?|fill(?:s|ed|ing)?|drizzl(?:e|es|ed|ing)|squeez(?:e|es|ed|ing)','倒入|倒了|倒进|装满|挤了|淋上','Pour','倒入','steady arc meet'],
 ['mix','mix(?:es|ed|ing)?|stir(?:s|red|ring)?|whisk(?:s|ed|ing)?|knead(?:s|ed|ing)?','搅拌|搅了|揉了|和面','Stir','搅拌','trace loop spin'],
 ['make','mad[e]|mak(?:e|es|ing)|bak(?:e|es|ed|ing)|cook(?:s|ed|ing)?|grill(?:s|ed|ing)?|roast(?:s|ed|ing)?|fry|fried|frying|built|build(?:s|ing)?|fold(?:s|ed|ing)?','做了|做饭|一起做|一起包|做(?=奶茶|饼干|饭|蛋糕)|摊了|包了|烤了|煎了|炒了|叠了|折了|建了|搭了','Shape','做好','steady wave settle'],
 ['fix','fix(?:es|ed|ing)?|mend(?:s|ed|ing)?|patch(?:es|ed|ing)?|repair(?:s|ed|ing)?|sew(?:s|ed|ing)?|sewn|stitched|taped|glued','修好|修了|补好|补了|缝了|粘好|贴上','Fix','修好','trace zigzag meet'],
 ['wrap','wrap(?:s|ped|ping)?|tied|tying|tie[sd]?|knot(?:s|ted|ting)?|bundled','围上|围在|裹住|系上|系好|包住|绕在','Wrap','围好','trace loop give'],
 ['wear','wore|wear(?:s|ing)?|put on|dressed','戴上|戴了|穿着|穿上|穿了','Put on','戴好','carry arc settle'],
 ['place','put(?:s|ting)?|set down|piled(?: up)?|laid|plac(?:e|es|ed|ing)|stack(?:s|ed|ing)?|pack(?:s|ed|ing)?|add(?:s|ed|ing)?|balanc(?:e|es|ed|ing)|hung|hang(?:s|ing)?','放进|放在|放到|放了|放入|加[了入上]|摆上|摆好|放上|装进|挂在|搭在','Place','放好','carry straight meet'],
 ['share','shar(?:e|es|ed|ing)|passed back|gave|giv(?:e|es|ing)|pass(?:es|ed|ing)?|hand(?:s|ed|ing)? over|handed|offer(?:s|ed|ing)?|fed|feed(?:s|ing)?|gift(?:s|ed|ing)?|exchang(?:e|es|ed|ing)|sent|send(?:s|ing)?','送了|送给|递给|分给|分享|分了|给了|喂了|喂给|递了|送我|送你|分我|交换','Pass','递出','carry arc give'],
 ['divide','split(?:s|ting)?|cut(?:s|ting)?|broke|break(?:s|ing)?|slic(?:e|es|ed|ing)|tore','分成|掰开|掰成|切开|切成|切了|撕开','Separate','分开','trace straight scatter'],
 ['save','saved|saving|reserved|reserving|set aside|kept|guard(?:s|ed|ing)?|protect(?:s|ed|ing)?|shield(?:s|ed|ing)?|sheltered','护着|挡住|留给|留下|留了|省给|保留|护住|挡雨','Protect','护住','steady wave settle'],
 ['eat','ate|eat(?:s|ing)?|bit|bite[sd]?|biting|tasted|finished|devoured','吃完|吃了|吃掉|吃过|咬了|尝了','Take a bite of','尝一口','carry arc leave'],
 ['drink','drank|drink(?:s|ing)?|sip(?:s|ped|ping)?','喝了|喝完|喝着|喝掉|喝','Sip','喝一口','steady arc settle'],
 ['steal','(?:stole|stolen|steal(?:s|ing)?|swip(?:ed|es|ing)|snuck off with|sneak(?:s|ing|ed)? off with|snuck|sneaked|pilfered|nicked|pinched|helped (?:yourself|myself|himself|herself) to|secretly (?:took|ate|grabbed))(?: (?:a |two |three |four |five )?bites? of)?','偷走|偷吃|偷拿|叼走|抢走|偷了|顺走|悄悄拿走','Follow','跟上','trace zigzag leave'],
 ['run','ran|run(?:s|ning)?|rac(?:e|ed|ing)|dash(?:es|ed|ing)?|sprint(?:s|ed|ing)?|chas(?:e|es|ed|ing)|follow(?:s|ed|ing)?|escap(?:e|es|ed|ing)','跑[着著]|跑了|跑到|跑过|跑走|跑回|追着|追了|追上|追(?=末班|最后)|赶上|跟着','Follow','跟上','trace zigzag leave'],
 ['ride','skidded|coasted|rode|rid(?:e|es|ing)|pedal(?:s|led|ed|ing|ling)?|cycl(?:e|es|ed|ing)|drove|driv(?:e|es|ing)|sail(?:s|ed|ing)?|skat(?:e|es|ed|ing)','骑着|骑了|骑上|开车|坐上|坐了|滑了|滑冰','Guide','引导','steady wave leave'],
 ['walk','walk(?:s|ed|ing)?|wander(?:s|ed|ing)?|stroll(?:s|ed|ing)?|hik(?:e|es|ed|ing)|climb(?:s|ed|ing)?|travel(?:s|ed|led|ing|ling)|swam|swim(?:s|ming)?|cross(?:es|ed|ing)?','散步|走了|走过|走到|走回|爬上|越过|游了|游泳','Trace','沿着','trace wave meet'],
 ['carry','carr(?:y|ies|ied|ying)|hauling|hauled|lugged|lugging|dragged|dragging|wheeled|rolling along|took|take[sn]?|taking|brought|bring(?:s|ing)?|bought|buy(?:s|ing)?|returned','端[着上了]|抬[了着上到起]|搬[了着上到起]|拖[着了行]|带来|带了|带回|拿着|买了|拿给|抱着|还给|送到|拉着','Bring','带上','carry straight give'],
 ['steady','stead(?:y|ied|ying)|held still|held onto|balancing','扶住|扶着|稳住','Steady','稳住','steady wave settle'],
 ['release','let (?:(?:it|them) )?go|let (?:it|them) (?:swim|fly|run) away|releas(?:e|es|ed|ing)|set free','松开|放手|放开','Let go of','松开','release straight leave'],
 ['tap','ringing|tap(?:s|ped|ping)?|knock(?:s|ed|ing)?|beat(?:s|ing)?|drum(?:s|med|ming)?|clap(?:s|ped|ping)?|clink(?:s|ed|ing)?|rang','敲了|敲响|敲门|敲鼓|拍了|击鼓|碰杯|敲(?=[一二两三四五12345])','Repeat the beat on','重现节奏','echo straight lift'],
 ['play','play(?:s|ed|ing)?|practis(?:e|ed|ing)|practic(?:e|ed|ing)|perform(?:s|ed|ing)?','弹了|弹奏|吹了|演奏|打球|玩了|练习','Play','演奏','echo wave lift'],
 ['dance','danc(?:e|ed|ing)|waltz(?:ed|ing)?','跳舞|跳了支舞|跳了一支舞|跳起了舞','Follow the steps','跟着舞步','trace loop spin'],
 ['sing','sang|sing(?:s|ing)?|humm?ed|hum(?:s|ming)?|whistl(?:e|ed|ing)|listen(?:s|ed|ing)?','唱了|唱歌|唱错|重唱|哼了|听着|听了|一起听','Follow','跟着','echo wave lift'],
 ['draw','drew|draw(?:s|ing)?|paint(?:s|ed|ing)?|wrote|writ(?:e|es|ing)|sketch(?:ed|ing)?|trac(?:e|ed|ing)|scribbled','写了|画了|画出|描了|写下|画上','Trace','描出','trace loop reveal'],
 ['picture','asked for a photo|aimed|photograph(?:s|ed|ing)?|snapped|pos(?:e|ed|ing)','拍照|合影|拍下','Frame','对准','steady straight reveal'],
 ['light','lit|light(?:s|ing)? up|blew out|blow out','点亮|点燃|吹灭','Reach','靠近','intercept arc reveal'],
 ['hug','hug(?:s|ged|ging)?|cuddl(?:e|ed|ing)|embrac(?:e|ed|ing)|held me|held you','拥抱|抱紧|抱住|抱了|相拥','Move closer','慢慢靠近','carry arc meet'],
 ['hold','held|hold(?:s|ing)?|clasp(?:ed|ing)?|shelter(?:ed|ing)?','牵着|牵起|握住|握着|撑着|撑起|拿住','Hold','握住','stay straight settle'],
 ['stay','stayed|sat|sitting|wait(?:s|ed|ing)?|rest(?:ed|ing)?|slept|fell asleep|remained|watch(?:ed|ing)|stood','陪我|陪你|睡着|等了|等到|坐了|坐在|靠着|站在|看着|看(?=日出|日落|雪|雨|星星)','Stay with','静静陪伴','stay straight settle']
]
const actions=lexemes.map(([id,en,zh,verb,word,how])=>{
 const [control,curve,effect]=how.split(' ')
 return {id,match:new RegExp('\\b(?:'+en+')\\b|(?:'+zh+')','giu'),verb,word,control,curve,effect}
})
const key=s=>s.normalize('NFKC').toLowerCase().trim()
const included=(text,list)=>list.split(' ').includes(text)
const isPet=o=>o&&(included(o.item,'dog cat')||o.kind==='goose')
const petName=o=>o.nickname||'the '+o.name
// The player can slide a portable cover aside. Fixed landmarks and
// retrieval tools remain separate from the object that conceals a find.
const movableCover=o=>o&&(included(o.item,'backpack suitcase blanket book scarf hat map letter gift umbrella mitten shoes shell')||
 o.item==='memento'&&included(o.kind,'bag lid box basket napkin pillow'))
// A name must be physically adjacent to an animal the sender actually
// named. Resolve other mentions only when one animal owns that spelling.
function companions(memory,objects,checks){
 const pets=objects.filter(isPet)
 if(!pets.length)return
 const aliases=new Map(),subsumed=new Set()
 for(const o of pets){
  const tail=memory.slice(o.end,o.end+40)
  const next=tail.match(/^ (?:(?:named|called|nicknamed) )?(\p{Lu}[\p{Ll}\p{M}]{1,14}(?:-\p{Lu}\p{Ll}{1,7})?)(?=[,.!?;，。？！]|$|\s+(?:[a-z]|[‘’]))/u)||
    tail.match(/^(?:名字叫|名叫|叫)([\p{Script=Han}]{1,5}?)(?=[，。！？,.!?]|[追跑扑叼跳看偷吃睡撞把拿抢]|$)/u)||
    tail.match(/^(([\p{Script=Han}])\2)(?=[追跑扑叼跳看偷吃睡撞把拿抢])/u)
  const prefix=memory.slice(Math.max(0,o.start-36),o.start)
  const earlier=prefix.match(/(?:^|\s)(\p{Lu}[\p{Ll}\p{M}]{1,15}),? (?:our|my|your|the) $/u)
  const name=next?.[1]||earlier?.[1]
  if(!name||name.length>18||/^(?:We|They|You|She|When|After|Then|Once|The|At|In|One|And|But|So|My|Our|Your|Now|It|As|While|He|His|Her|This|Its|From|During|Before|Until|Whenever|When|With)$/u.test(name))continue
  const start=next?o.start:o.start-earlier[0].trimStart().length
  const end=next?o.end+next[0].length:o.end
  const source=memory.slice(start,end)
  if(source.length>48||!checks.confirmedMention(memory,source)||checks.unsafeExcerpt(name))continue
  const collision=objects.filter(q=>q!==o&&q.start>=start&&q.end<=end)
  // "My dog Red" can be a name. "My dog Red Ball" cannot turn the
  // ball into an alias. Never discard another animal.
  if(collision.some(isPet))continue
  collision.forEach(q=>subsumed.add(q))
  const shared=objects.some(q=>q!==o&&!collision.includes(q)&&key(q.name)===key(name))
  const label=shared?(source.length<=18?source:o.name):name
  Object.assign(o,{name:label,source,start,end,nickname:name})
  if(aliases.has(name))aliases.set(name,null)
  else aliases.set(name,o)
 }
 for(let i=objects.length-1;i>=0;i--)if(subsumed.has(objects[i]))objects.splice(i,1)
 for(const [name,o] of aliases){
  if(!o)continue
  let cursor=0
  while(cursor<memory.length){
   const start=memory.indexOf(name,cursor)
   if(start<0)break
   const end=cursor=start+name.length
   if(/^\p{Lu}/u.test(name)&&(/[\p{L}\p{N}]$/u.test(memory.slice(0,start))||/^[\p{L}\p{N}]/u.test(memory.slice(end))))continue
   if(objects.some(q=>q.start<end&&q.end>start))continue
   if(!checks.confirmedMention(memory,name))continue
   objects.push({...o,start,end})
  }
 }
 objects.sort((a,b)=>a.start-b.start)
}
const countOf=s=>/\b(?:twice|(?:two|2) (?:times|tries|laps|knocks|taps|flips|turns|rounds|attempts))\b|[二两兩2][次遍圈下趟]/iu.test(s)?2
 :/\b(?:thrice|(?:three|3) (?:times|tries|laps|knocks|taps|flips|turns|rounds|attempts))\b|[三3][次遍圈下趟]/iu.test(s)?3
 :/\b(?:four|4) (?:times|tries|laps|knocks|taps|flips|turns|rounds|attempts)\b|[四4][次遍圈下趟]/iu.test(s)?4
 :/\b(?:five|5) (?:times|tries|laps|knocks|taps|flips|turns|rounds|attempts)\b|[五5][次遍圈下趟]/iu.test(s)?5:1

const divider=/[.?!。！？,，;；\n]|(?:\b(?:and then|then|until|while|because|but|and|when|before|as|so(?= (?:i|we|you|he|she|it|they)\b))\b)|(?:接着|然后|后来|但是|直到|再把|又把|结果)/giu
const voiceEvent=id=>reactions.some(a=>a[0]===id)
const transport=o=>o&&included(o.item,'bus train plane boat')
const dish=o=>o&&included(o.kind,'tray plate bowl pan pot')
const liquid=o=>o&&(included(o.item,'coffee cup bottle boba lemonade smoothie')||included(o.kind,'soup milk water honey'))
const fabric=o=>o&&(included(o.item,'scarf blanket mitten hat')||included(o.kind,'sweater shirt strap lace apron sock napkin elastic ribbon'))
const edible=o=>o&&(physical(o,'eat')||included(o.item,'macaron tart croissant hotdog fish shrimp')||included(o.kind,'apple pear cherry chocolate marshmallow chip salad cakepiece soup citrus'))
const fragile=o=>o&&(liquid(o)||dish(o)||included(o.item,'egg cake tart'))
const guardWord=/\b(?:guard|protect|shield|shelter|cover|watch over|defend)|护[住着]|挡[住雨]/iu
const reserved=/\b(?:saved?|saving|kept|reserved?|reserving|set aside)\b|留[给下了]|省给/iu
const toasted=/\b(?:crisp\w*|juicy|juiciest|golden|brown|burn\w*|fried|grilled|hot|roasted|barbecued|toasted|charred|sizzl\w*)\b|烤|酥|脆|焦|[热熱]|煎|炸|金[黄黃]/iu
const quantity=(s,re)=>{
 const n=s.match(re)?.[1]?.toLowerCase()
 return Number(n)||({two:2,three:3,four:4,five:5,both:2,'二':2,'两':2,'兩':2,'三':3,'四':4,'五':5})[n]||1
}
function eventsIn(memory,objects,checks){
 const found=[]
 for(const rule of actions){
  for(const m of memory.matchAll(rule.match)){
   const start=m.index,end=start+m[0].length
   const cue=m[0],prefix=memory.slice(Math.max(0,start-35),start),after=memory.slice(end,end+26)
   // Failed catches are admitted only as full attempts. The compiler
   // independently verifies the original clause and refused outcome.
   if(rule.id!=='missedCatch'&&!checks.confirmedMention(memory,cue,'action')&&!/\bso (?:we|i|you)\s*$/iu.test(prefix))continue
   if(/\b(?:would|should|might|will|may|could|had hoped to|expected to|was going to|were going to|dreamt of|pretended to|imagined|hoped to)\s+$/iu.test(prefix))continue
   if(rule.id==='turn'&&/^\s+(?:(?:my|your|our|their|his|her) backs?|away|around to|out|into|to (?:me|you|us|him|her))\b/iu.test(after))continue
   if(rule.id==='trade'&&/^\s+(?:places|positions|roles)\b/iu.test(after))continue
   if(rule.id==='place'&&/^places$/iu.test(cue))continue
   if(rule.id==='warm'&&/^(?:toast|toasted|heated|warmed)$/iu.test(cue)&&/\b(?:our|his|her|their|the|some|a|an|my|your|of) $/iu.test(prefix))continue
   if(rule.id==='wind'&&/^blew (?:off|out)|^blew into$/iu.test(cue)&&/\b(?:i|you|we|they)\s+$/iu.test(prefix))continue
   if(rule.id==='puff'&&/\b(?:wind|breeze|gust) $/iu.test(prefix))continue
   if(rule.id==='press'&&/^sliding$/iu.test(cue)&&/^\s+(?:off|across|under|around|down|along)\b/iu.test(after))continue
   if(rule.id==='carry'&&/took|taking/iu.test(cue)&&/^\s+(?:a |two |three )?bites?\b/iu.test(after))continue
   if(/\b(?:like|as)\s+(?:an?\s+|the\s+)?$/iu.test(prefix)||/\b(?:squash|tennis|badminton|volleyball)\s+$/iu.test(prefix))continue
   if(rule.id==='scorch'&&/\b(?:that|this|the|a|an|your|my|our)\s*$/iu.test(prefix))continue
   if(rule.id==='wear'&&/^wearing/iu.test(cue)&&/\brallied|volleyed|played|bounced|scored\b/iu.test(memory))continue
   if(rule.id==='strike'&&/^(?:shot|serve)$/iu.test(cue)&&/trick\s+$/iu.test(prefix))continue
   if(/(?:[没沒](?:有|能|再)?|并[没沒]|从[没沒]|從[没沒]|尚未|未|[从從]未)$/u.test(prefix))continue
   if(rule.id==='picture'&&/^snapped$/iu.test(cue)&&/\b(?:wheel|strap|chain|handle|leg|branch|frame|shoelace|lace|hinge)\b/iu.test(prefix)){
    found.push({...actions.find(x=>x.id==='dismantle'),start,end,cue})
    continue
   }
   if(rule.id==='leap'&&/\b(?:a|the|high|long|triple)\s+$/iu.test(prefix))continue
   if(rule.id==='leap'&&/^\s+(?:to (?:conclusions|mind)|at (?:the|a) (?:chance|opportunity))\b/iu.test(after))continue
   if(rule.id==='collide'&&/^\s+(?:into )?(?:each other|you|me|my (?:mom|dad|friend)|our friends?)\b/iu.test(after))continue
   if(rule.id==='tap'&&/^ringing/iu.test(cue)&&!/\b(?:bells?|phones?)\b/iu.test(after+prefix))continue
   if(rule.id==='land'&&/^落在/u.test(cue)&&/出租[车車]|公交|地铁|店|站/u.test(after))continue
   if(rule.id==='return'&&/\b(?:serve|ball|shot|racket|shuttlecock|tennis|squash|badminton)\b|球/iu.test(memory))continue
   if(rule.id==='run'&&/^race$/ui.test(cue)&&!/\b(?:to|we|they|you|i)\s+$/iu.test(prefix))continue
   if(rule.id==='breathe'&&/^blew (?:into|across)/iu.test(cue)&&objects.some(o=>o.end<=start&&o.end>=start-6))continue
   if(rule.id==='ride'&&/坐了/u.test(cue)&&!/车|車|船|飞机|飛機|火车|列车|地铁|单车|自行车|公交/u.test(after))continue
   if(rule.id==='share'&&/[-‐‑]$/u.test(prefix)&&/handed/iu.test(cue))continue
   if(rule.id==='tap'&&/^drum$/i.test(cue)&&!/\b(?:we|i|you|to)\s+$/i.test(prefix))continue
   // Keep the whole attempt. Suppression cannot turn into a laugh, and
   // rushing for a bus doesn't imply that someone made it aboard.
   if(/\b(?:in order to|so as to|hoping to|meant to|pretend(?:ing|ed)? to|pretended|planning to|want(?:ed)? to|wish(?:ed)? to|before (?:i|you|we|they|it))\s*$/iu.test(prefix)&&included(rule.id,'catch board launch strike spill sink drop'))continue
   if(rule.id==='catch'&&/\b(?:ran|run|running|raced|racing|sprinted|sprinting|rushed|rushing|trying|tried) to\s+$/iu.test(prefix))continue
   if(rule.id==='burst'&&/^lost it|let it out/iu.test(cue)&&!/\b(?:laugh\w*|giggl\w*|joke|impression|hilarious|ridiculous|straight face)\b/iu.test(memory))continue
   if(rule.id==='laugh'&&/\b(?:made |make |making )?(?:for|fake|faked|forced|pretend)\s+$/iu.test(prefix))continue
   if(rule.id==='make'&&/^\s+(?:me|you|us|him|her|each other)\s+(?:laugh|smile|giggle|cry|snort|grin|feel)\b/iu.test(after))continue
   if(rule.id==='save'&&/^kept$/iu.test(cue)&&/^\s+(?:on |making |[a-z]+ing\b|getting )/iu.test(after))continue
   if(rule.id==='turns'&&!/^\s+(?:[a-z]+ing|to)\b|^[\u3400-\u9fff]/iu.test(after))continue
   if(rule.id==='turn'&&/^turns?$/iu.test(cue)&&/\b(?:took|taking|our|my|your|one|two|three|four|five|\d+)\s+$/iu.test(prefix))continue
   if(rule.id==='turn'&&/\bbacks? (?:was|were|is|are) $/iu.test(prefix))continue
   if(rule.id==='trip'&&/^(?:slipped|fell)\b/iu.test(cue)&&!/\b(?:i|we|you|he|she|they|both)\s+(?:both\s+)?$/iu.test(prefix))continue
   if(rule.id==='support'&&/^(?:caught|grabbed)/iu.test(cue)&&/^\s+(?:doing|singing|dancing|laughing|trying|[a-z]+ing)\b/iu.test(after))continue
   if(rule.id==='catch'&&/^caught$/iu.test(cue)&&/(?:was|were|got|get|getting|been)\s+$/iu.test(prefix))continue
   if(rule.id==='ride'&&/^ride$/iu.test(cue)&&/\b(?:bus|train|bike|plane|boat|car|taxi|long|short)\s+$/iu.test(prefix))continue
   if(rule.id==='hold'&&/^held$/iu.test(cue)&&/^\s+(?:back|in)\b/iu.test(after))continue
   if(rule.id==='press'&&/^slipped$/iu.test(cue)&&/^\s+(?:it |them )?(?:back|off|down|out|away|through)/iu.test(after))continue
   if(rule.id==='divide'&&/^broke$/iu.test(cue)&&/^\s+(?:down|up|into (?:tears|laughter))\b/iu.test(after))continue
   if(rule.id==='signal'&&/^called/iu.test(cue)&&/^\s+(?:a|an|my|our|your|the|by)\b/iu.test(after))continue
   if(rule.id==='dismantle'&&/^(?:fell off|snapped off)/iu.test(cue)&&/^\s+(?:the|a|our|my|your)\b/iu.test(after))continue
   if(rule.id==='skip'&&!objects.some(o=>o.kind==='rock'))continue
   if(rule.id==='smile'&&/^(?:smile|grin)$/iu.test(cue)&&/\b(?:your|my|a|the|his|her)\s+$/iu.test(prefix))continue
   if(!/[\u3400-\u9fff]/u.test(cue)&&/\b(?:a|an|the|my|his|her|your|our|of|like|for|one|each|last)\s+$/iu.test(prefix)&&
     !included(rule.id,'delay laugh burst whisper glance sleep miss twist wind weather')&&
     !(/^(?:play|tap|walk|run|hug)$/u.test(rule.id)&&/\b(?:we|i|you)\b/i.test(prefix)))continue
   if(/\b(?:we|i|you|they|it|he|she)\s+(?:can|will|might|should|may|could|must|would|want to|planned to)\s+$/iu.test(prefix))continue
   if(objects.some(o=>o.start<start&&o.end>=end))continue
   if(rule.id==='divide'&&/^broke$/iu.test(cue)&&objects.some(o=>o.kind==='wheel'&&o.end<=start&&o.end>start-38)){
    const broken=actions.find(x=>x.id==='dismantle')
    found.push({...broken,start,end,cue})
    continue
   }
   if(rule.id==='rally'&&!/\b(?:tennis|squash|badminton|racket|rackets|volleyball|serve|shot|ball|rallied|bounced)\b|球|对打|回击/iu.test(memory))continue
   if(rule.id==='chord'&&!/\b(?:piano|guitar|violin|clarinet|flute|drums?|knock(?:s|ed|ing)?|tapp?ed|taps?|tune|notes?|melody|music|phrase|rhythm|beat|sang)\b|琴|敲|奏|节奏/iu.test(memory))continue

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
 const splits=Array.from(memory.matchAll(divider),m=>[m.index,m.index+m[0].length]).filter(([start,end])=>{
  if(/^and$/iu.test(memory.slice(start,end))&&/\b(?:you|i|me)\s+$/iu.test(memory.slice(0,start))&&/^\s+(?:you|i|me)\b/iu.test(memory.slice(end)))return false
  if(memory[start]==='.'&&/\b[ap]$/iu.test(memory.slice(0,start))&&/^m\b/iu.test(memory.slice(end)))return false
  return true
 })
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
  // In "跑了两圈才捡回来", the two circuits belong to the run,
  // not to picking something up twice.
  const connector=before.match(/^(?:[零一二三两四五兩1-5]+(?:次|圈|下|趟|遍)|半天)(?:才|又|后|後|就)/u)?.[0]
  if(connector&&source.startsWith(connector))source=source.slice(connector.length)
  if(source.length>84){
   source=memory.slice(v.start,finish).trim().slice(0,84).replace(/\s+\S*$/u,'')
   if(!source.includes(v.cue))continue
  }
  if(/\bwithout\b/iu.test(after))source=source.split(/\bwithout\b/iu)[0].trim()
  if(v.id!=='missedCatch'&&(!checks.confirmedMention(memory,source,'action')||/[没沒](?!忍住笑)/u.test(source)))continue
  if(/\b(?:pretend|imagine|could have|meant to|wished|never|instead of|was supposed to|might have|dreamt|wish)\b|要是|假如|如果|本来|本來|[从從]未|假[装裝]/iu.test(source))continue
  out.push({...v,before,after,begin,finish,source})
 }
 return out
}
function voice(before,prior,zh){
 // Do not confuse a tool with the person using it.
 if(/\b(?:you and (?:i|me)|(?:me|i) and you|both of us)\b|(?:你和我|我和你|你[我俩倆]|我[俩倆])/iu.test(before))return 'together'
 if(zh)before=before.replace(/(?:趁|[看等]到)[我你他她]不注意|(?:把|[替为給给拿帮幫用為])(?:我|你|它|他|她)(?:们|們)?(?!和[我你])/gu,'')
 else before=before.replace(/\b(?:with|to|for|from|by|beside|near|after|of) (?:us|you|me|him|her|it)\b/giu,'')
 const matches=[...before.matchAll(zh?/我们|我們|我俩|咱们|一起|我|你|他|她|它/gu:/\b(?:we|you|i|he|she|they|it|both|together)\b/giu)]
 const word=key(matches.at(-1)?.[0]||'')
 if(!word)return prior||'together'
 if(['i','我'].includes(word))return 'sender'
 if(['you','你'].includes(word))return 'recipient'
 return /^(?:we|both|together|我们|我們|我俩|咱们|一起)$/iu.test(word)?'together':'alone'
}
function visualVerb(v,zh){
 const icons={hug:'hug',tap:'drum',sing:'musicnote',walk:'footsteps',dance:'footsteps',run:'footsteps',draw:'pencil',picture:'photo',play:'musicnote',wave:'wave',smile:'speech',stay:'ripple',hold:'hands'}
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
// Reactions get their own drawings. A blink, breath or whispered reply
// doesn't take the keys out of anyone's hand: the following "it" still
// points to the most recent thing in play.
const reactionArt={
 lip:['hush','yellow','Lips','嘴唇'],hush:['hush','yellow','Hushed breath','屏住呼吸'],whisper:['whisper','blue','Whisper','悄悄话'],
 joke:['speech','orange','Joke','笑话'],glance:['look','blue','Glance','目光'],
 burst:['laugh','yellow','Laugh','笑声'],laugh:['laugh','yellow','Laugh','笑声'],
 smile:['smile','yellow','Smile','笑容'],tear:['tear','yellow','Tears','眼泪'],
 sneeze:['sneeze','yellow','Sneeze','喷嚏'],sleep:['sleep','yellow','Sleep','睡意'],
 trip:['stumble','brown','Misstep','脚步'],support:['hands','pink','Helping hand','伸手相扶'],
 squeeze:['hands','pink','Hands','双手'],comfort:['hug','green','Arm around you','拥抱'],
 signal:['signal','green','Call','通话']
}
function react(v,who,left,right,context,zh,previous){
 const {id,cue,source,before,after}=v
 let [kind,color,name,word]=reactionArt[id]
 const say=(en,cn)=>{v.caption=zh?cn:en}
 const rename=(en,cn)=>{name=en;word=cn}
 const repeated=/\b(?:kept|keep|over and over|again|every time|each time|wouldn['’]t stop|couldn['’]t stop|could not stop|fits of|non[ -]?stop)\b|一直|不停|停不下|一[阵陣][阵陣]|又笑/iu.test(source)
 const plural=who==='together'||/\b(?:each other|one another|both of us|together)\b|一起|[对對]方/iu.test(source)
 const following=previous&&previous.who!==who
 let target
 switch(id){
  case 'lip':
   if(/cover|捂/iu.test(cue))say('Cover your mouth','捂住嘴')
   break
  case 'hush':{
   const giggle=/giggle|笑/iu.test(cue)
   const sleeping=/\bwake\b/iu.test(cue)
   if(sleeping)say('Keep the noise down','放轻声音')
   else if(/straight face/iu.test(cue))say('Keep a straight face','绷住表情')
   else if(giggle||/laugh|chuckle/iu.test(cue)){
    rename('Stifled laugh','憋笑')
    say(giggle?'Hold in the giggles':'Hold back the laugh','努力憋住笑')
   }else say(/still/iu.test(cue)?'Hold still':'Stay quiet','保持安静')
   if(context?.item==='suitcase')target=context
   break
  }
  case 'whisper':{
   const joke=right.find(o=>o.kind==='speech')
   if(joke&&/joke|笑[话話]/iu.test(joke.source)){target=joke;say('Whisper the joke','小声讲笑话')}
   else if(/shush/iu.test(cue))say('Give a soft shush','轻轻嘘一声')
   else if(/back|reply|回/iu.test(after))say('Whisper back','悄悄回应')
   else say(plural?'Trade whispers':'Whisper softly',plural?'交换悄悄话':'悄悄说一句')
   break
  }
  case 'joke':
   if(/impression|imitat/iu.test(cue)){rename('Impression','模仿');say('Do the impression','模仿一下')}
   else if(/faces?|鬼[脸臉]/iu.test(cue)){kind='giggle';color='yellow';rename('Silly face','鬼脸');say('Pull a silly face','扮个鬼脸')}
   else if(/same/iu.test(cue))say('Repeat the joke','再讲一遍笑话')
   break
  case 'glance':
   if(/wink|[挤擠眨]眼/iu.test(cue))say('Send a wink','眨眨眼')
   else say(plural?'Lock eyes':'Catch their eye','对上目光')
   break
  case 'burst':
  case 'laugh':{
   const giggle=/giggl|咯咯/iu.test(cue)
   if(giggle){kind='giggle';rename('Giggles','咯咯笑')}
   const sound=giggle?'giggles':'laughter'
   if(/snort|笑[喷噴]/iu.test(cue)){rename('Snort','笑喷');say('Let out a snort','噗嗤笑出声')}
   else if(/first|先/iu.test(after))say('Break into a laugh first','先笑出声')
   else if(/fell over|笑翻/iu.test(cue)){v.effect='spin';say('Roll over laughing','笑得直打滚')}
   else if(id==='burst')say(giggle?'Let the giggles out':'Burst out laughing','忍不住笑出声')
   else if(repeated)say('Keep the '+sound+' going','一阵接一阵地笑')
   else if(following&&included(previous.v.id,'laugh burst')||/\btoo\b|也笑/iu.test(after))say('Join in the '+sound,'跟着笑起来')
   else if(plural)say(giggle?'Giggle together':'Laugh together','一起笑起来')
   else say(giggle?'Let out a giggle':'Let out a laugh','笑出来')
   if(repeated&&countOf(source)===1)v.repeated=true
   target=right.find(o=>isPet(o)||o.kind==='speech')||null
   if(!target&&previous&&included(previous.v.id,'joke glance whisper hush'))target=previous.subject
   if(!target&&context?.item==='suitcase')target=context
   break
  }
  case 'smile':
   say(/back|回/iu.test(source)?'Smile back':plural?'Smile together':'Give a smile','露出微笑')
   break
  case 'tear':
   if(previous&&included(previous.v.id,'laugh burst')&&/\b(?:so hard|until|with laughter|from laughing)\b|笑到|笑得/iu.test(previous.v.source+' '+source)){
    target=previous.subject
    say('Laugh until the tears roll','笑出眼泪')
    v.comic=true
   }else say('Let the tears fall','让眼泪慢慢落下')
   break
  case 'sneeze':
   if(/hiccup|嗝/iu.test(cue)){kind='speech';rename('Hiccup','嗝');say('Let out a hiccup','打个嗝')}
   else {say('Let the sneeze out','打个喷嚏');if(context?.item==='flower')target=context}
   break
  case 'sleep':
   target=[...right,...left].find(o=>included(o.kind,'sleeper bed pillow sofa bench')||o.item==='blanket')||
    (context?.kind==='sleeper'?context:null)
   if(target?.kind==='sleeper'){say('Doze off on their shoulder','靠在肩头入睡');v.control='carry';v.curve='arc'}
   else say('Drift off to sleep','慢慢睡着')
   break
  case 'trip':
   target=(/\bover\b|绊/iu.test(source)?right[0]:right.find(o=>!isPet(o)))||left.at(-1)
   if(/slip|滑/iu.test(cue))say('Slide with the slip','跟住打滑的脚步')
   else if(target)say('Stumble over '+(target.nickname||'the '+target.name),'被'+target.name+'绊了一下')
   else say('Follow the stumble','跟住脚步')
   break
  case 'support':
   if(/\bup\b|起[来來]/iu.test(cue)){v.control='carry';v.effect='lift';say('Pull them back up','拉一把')}
   else if(/steady|扶住/iu.test(cue)){v.control='steady';v.effect='settle';say('Steady them','扶稳对方')}
   else say('Catch them in time','赶紧接住')
   if(previous?.v.id==='trip')target=previous.subject
   break
  case 'squeeze':
   if(/^held/iu.test(cue)){v.control='stay';v.effect='settle';say('Hold their hand','握住对方的手')}
   else if(/back|回|yours|mine/iu.test(source)||previous?.v.id==='squeeze'&&following)say('Squeeze back','回握一下')
   else say('Give their hand a squeeze','轻轻捏手')
   break
  case 'comfort':
   say(/held/iu.test(cue)?'Hold them close':'Put an arm around them','轻轻搂住')
   break
  case 'signal':
   if(/busy|engaged|忙音|占[线線]/iu.test(cue)){
    color='red';rename('Busy signal','忙音');say('Hear the busy signal','听听忙音')
    if(previous?.v.id==='signal')target=previous.subject
   }else {
    rename('Call','电话')
    say(/same time|each other|同[时時]/iu.test(source)?'Call at the same time':/hung up|挂/iu.test(cue)?'Hang up':'Make the call','拨电话')
    return {v,who,subject:{name:zh?word:name,source:cue,item:'phone',color:'blue',gesture:true}}
   }
 }
 const subject={kind,color,name:zh?word:name,source:cue,item:'memento',gesture:true}
 return {v,who,subject,target:same(subject,target)?null:target}
}
// Material interactions keep the same subject alive through a change of
// tool, actor, or location. A result of false means the clause is not enough
// evidence for this interaction. Other verbs use the general binder below.
function bindMeal(v,ctx){
 const {left,right,reference,previous,prev,actor,who,zh,objects,direct,partner}=ctx
 const {id,source,before,after,cue}=v
 const here=[...left,...right]
 const say=(en,cn)=>{v.caption=zh?cn:en}
 const holder=here.find(dish)
 const serving=here.find(edible)||here.find(liquid)
 const intended=/\b(?:it|one|mine|yours|some|rest|piece|bite|second|last one|another|others|them|one more)\b|它|一块|那份|还剩|最后一/iu.test(source)
 if(id==='overcook'){
  // “Left it on” can refer to a phone, a train or an unattended pan.
  // An elapsed cooking time needs a food AND evidence of heat applied
  // to that food. Neither the verb alone nor an earlier BBQ is enough.
  const object=right.find(edible)
  const implicit=zh||/^\s*(?:it|them|mine|yours|one)\b/iu.test(after)
  const subject=object||(implicit?reference:null)
  if(!edible(subject)||!zh&&!/\b(?:too long|longer than)\b/iu.test(source))return false
  const cooking=/\b(?:on|in|inside|under|over)\s+(?:(?:my|our|the|your|a|an|hot|heated|cast iron|gas|open)\s+)*(?:pan|heat|fire|flame|grill|oven|barbecue|bbq|skillet|stove(?:top)?|fryer|griddle|broiler|toaster|hob)\b/iu.test(after)
  const elapsed=/\b(?:on|in)(?: (?:for|a|little|bit|tad|way|far|few|couple|of|one|two|three|four|five|seconds?|minutes?|\d+)){0,5} (?:too long|longer than)\b/iu.test(after)
  const heated=ctx.result.findLast(p=>same(p.subject,subject)&&(
   included(p.v.id,'flip scorch warm doneness overcook')||
   p.v.id==='make'&&/\b(?:grill\w*|roast\w*|cook\w*|bak\w*|fr(?:ied|y\w*))\b/iu.test(p.v.cue)))
  if(!cooking&&!(elapsed&&heated)&&!/[烤煎炒煮炸焖燜]/u.test(cue))return false
  v.phase='overcook';v.strict=true
  say('Watch the '+subject.name+' cook too long','留意'+subject.name+'加热过久')
  return {subject,target:right.find(o=>included(o.kind,'pan pot grill'))}
 }
 if(id==='scorch'&&edible(serving||reference)){
  const subject=serving||reference
  v.control='steady';v.effect='settle';v.strict=true
  say('Watch the '+subject.name+' darken','看着'+subject.name+'烤焦')
  return {subject,target:holder}
 }
 if(id==='slide'&&serving&&/^\s*off\b/iu.test(after)){
  const support=right.find(o=>dish(o)||included(o.kind,'chopsticks spoon tongs'))||holder
  v.repeated=/\bkept\b|again and again/iu.test(before)
  v.control='release';v.effect='leave';v.curve='arc';v.strict=true
  say('Follow the slipping '+serving.name,'跟着滑落的'+serving.name)
  return {subject:serving,target:support,who:'alone'}
 }
 if(id==='light'&&direct?.item==='candle'){
  v.control='steady';v.effect='lift'
  say('Light the '+direct.name,'点亮'+direct.name)
  return {subject:direct}
 }
 if(id==='puff'){
  const subject=direct||reference
  if(!subject||subject.item!=='candle'&&subject.kind!=='candlelight')return false
  if(/tried|trying|试/iu.test(cue)){
   v.control='steady';v.effect='settle'
   say('Try to blow out the '+subject.name,'试着吹灭'+subject.name)
  }else say('Blow out the '+subject.name,'吹灭'+subject.name)
  v.strict=true
  return {subject}
 }
 if(id==='doneness'||id==='warm'){
  const subject=serving||reference
  if(!subject||!edible(subject)&&!liquid(subject))return false
  const cool=/cool|[凉涼]/iu.test(cue)
  const burn=/black|burn|焦/iu.test(cue)
  const gold=/golden|金[黄黃]/iu.test(cue)
  const crisp=/crisp|脆/iu.test(cue)
  if(id==='warm')say((cool?'Cool ':'Warm ')+'the '+subject.name,(cool?'晾凉':'加热')+subject.name)
  else say(burn?'Watch the edges darken':gold?'Watch for the golden edges':crisp?'Watch for crisp edges':'Watch the heat',burn?'看着边缘烤焦':gold?'等到边缘金黄':crisp?'等到边缘酥脆':'注意火候')
  v.strict=true
  return {subject,target:holder}
 }
 if(id==='portion'&&!edible(serving)&&!(intended&&edible(reference)))return false
 if((id==='portion'||id==='save'&&reserved.test(cue))&&(edible(serving)||!serving&&edible(reference))){
  const subject=serving||reference
  if(!subject)return false
  const sender=/\b(?:me|for my)\b|[给給]了?我/iu.test(after)
  const recipient=/\b(?:you|for your)\b|[给給]了?你/iu.test(after)
  if(sender||recipient)v.destination=sender?'left':'right'
  v.effect='settle';v.control='carry';v.curve='arc';v.strict=true
  const crisp=/crisp|脆/iu.test(source),last=/\blast\b|最后/iu.test(source)
  const piece=/\bpiece|一块|一[个個]|一[只隻]/iu.test(source)
  const noun=piece?'piece':/wings?/iu.test(subject.name)?'wing':subject.name
  say(last?'Set the last '+noun+' aside':crisp?'Save the crispest '+noun:'Set the '+noun+' aside',
   (crisp?'留好最脆的':last?'留下最后的':'留好')+subject.name)
  v.phase='reserve'
  v.hot=toasted.test(source)&&!included(prev?.v.id,'make doneness warm')
  return {subject,target:holder}
 }
 if(id==='save'&&guardWord.test(cue)&&holder){
  say('Guard the '+holder.name,'护好'+holder.name)
  return {subject:holder,target:edible(reference)?reference:null}
 }
 if(id==='flip'&&intended&&edible(reference)&&!serving){
  const pan=holder||direct
  if(pan&&dish(pan))say('Flip the '+reference.name+' into the '+pan.name,'把'+reference.name+'翻进'+pan.name)
  return {subject:reference,target:pan}
 }
 if(id==='place'&&/stack|pile|叠|摞/iu.test(cue)&&edible(serving||reference)){
  const subject=serving||reference
  v.control='steady';v.effect='settle';v.curve='straight';v.strict=true
  say('Stack the '+subject.name,'叠好'+subject.name)
  return {subject,target:holder}
 }
 if(id==='eat'&&!actor&&reference&&!edible(reference)&&!direct&&!intended)return false
 if(id==='share'&&/^(?:fed|feed|喂)/iu.test(cue)&&serving){
  const pet=right.find(isPet)
  if(pet){
   v.explicit=quantity(source,zh?/([两兩二三四五2-5])[颗顆粒勺块杯片个]/u:/\b(two|three|four|five|[2-5])\s+/iu)
   say('Offer '+petName(pet)+' the '+serving.name,'把'+serving.name+'递给'+pet.name)
   return {subject:serving,target:pet}
  }
 }
 if(id==='eat'&&actor&&serving){
  say((actor.nickname||'The '+actor.name)+' eats the '+serving.name,actor.name+'吃了'+serving.name)
  return {subject:actor,target:serving,who:'alone'}
 }
 if(id==='catch'&&!actor&&isPet(reference)&&partner&&/^\s*(?:it|them)\b|它/iu.test(after)){
  say('Catch the '+partner.name,'接住'+partner.name)
  return {subject:partner}
 }
 if(id==='catch'&&!actor&&/snatch|grab/iu.test(cue)&&serving&&holder&&/\b(?:from|off)\b/iu.test(after)){
  // The plate is the starting point, not the catcher. If we only
  // know a person's name, don't assign one of the two players to it.
  const agent=/\b(?:we|i|you)\b/iu.test(before)?who:'alone'
  v.control='trace';v.curve='arc';v.effect='leave';v.strict=true
  say('Follow the '+serving.name+' off the '+holder.name,'跟着从'+holder.name+'拿走的'+serving.name)
  return {subject:serving,target:holder,who:agent}
 }
 if(included(id,'steal pilfer')||actor&&id==='catch'&&/grab|snatch|叼|抢/iu.test(cue)){
  // Recover the thing from "stole it" even when a dish was just moved
  // underneath it. The dish may itself be stolen when specifically named.
  const pet=actor||(!/\b(?:i|we|you)\b|我|你/iu.test(before)&&isPet(reference)?reference:null)
  const container=holder||here.find(o=>included(o.kind,'bag pocket jar box'))
  const listed=right.find(o=>!isPet(o)&&!same(o,container))
  const previousThing=isPet(reference)?partner:reference
  const namedNew=/^\s+(?:the|a|an|my|your|our|his|her|their)\s+/iu.test(after)&&!intended
  const thing=serving||listed||right.find(q=>!isPet(q))||left.findLast(o=>!isPet(o))||(!namedNew&&previousThing)
  if(!thing||thing.gesture||isPet(thing))return false
  const attempt=id==='pilfer'
  if(pet){
   v.phase=attempt?'reach':'snatch';v.effect=attempt?'settle':'leave';v.control=attempt?'steady':'trace';v.curve='zigzag';v.strict=true
   say(attempt?'Follow '+petName(pet)+' as it reaches':(pet.nickname||'The '+pet.name)+' grabs the '+thing.name,attempt?'跟着'+pet.name+'伸爪':pet.name+'叼走了'+thing.name)
   return {subject:pet,target:thing,who:'alone'}
  }
  if(id==='catch')return
  v.phase='stealth';v.tried=attempt;v.strict=true
  v.control=attempt?'steady':'trace';v.effect=attempt?'settle':'leave';v.curve=attempt?'straight':'zigzag'
  v.destination=attempt?'center':who==='recipient'?'right':'left'
  v.repeated=!attempt&&/(?:\bkept\b|again and again|every time|whenever|一直|老是|不停|总是)/iu.test(source)
  say(attempt?'Reach for the '+thing.name:'Sneak away with the '+thing.name,attempt?'试着伸手够'+thing.name:'悄悄拿走'+thing.name)
  return {subject:thing,target:container}
 }
 if(id==='reach'&&actor&&direct){
  v.phase='reach';v.control='steady';v.effect='settle';v.strict=true
  say('Follow the '+actor.name+' as it reaches','跟着'+actor.name+'伸爪')
  return {subject:actor,target:direct,who:'alone'}
 }
 if(id==='hide'&&/^cover/i.test(cue)&&prev&&included(prev.v.phase,'reach stealth')){
  const subject=direct||prev.target||prev.subject
  if(!subject)return false
  v.effect='hide';v.control='intercept'
  say('Cover the '+subject.name+' in time','及时盖住'+subject.name)
  return {subject,target:isPet(prev.subject)?prev.subject:null}
 }
 if(id==='missedCatch'){
  const subject=serving||direct||left.findLast(q=>!isPet(q))||reference
  if(!subject||isPet(subject))return false
  say('Reach for the '+subject.name,'试着够到'+subject.name)
  v.phase='missed';v.strict=true
  return {subject}
 }
 if(id==='catch'&&/^(?:caught|catching|接住)/iu.test(cue)&&!actor&&
    (edible(reference)||fragile(reference))&&(holder||/^\s*(?:it|them)\b|把它/.test(after))){
  // The catcher moves under what is flying, rather than turning the
  // falling food into the catcher. Preserve the plate for a later theft.
  if(holder&&!edible(serving)){
   v.strict=true
   say('Catch the '+reference.name+' on the '+holder.name,'用'+holder.name+'接住'+reference.name)
   return {subject:holder,target:reference}
  }
 }
 if(id==='pour'||id==='pourThrough'){
  if(/\b(?:rain|snow)\s*$/iu.test(before)&&/^\s+(?:down|outside|on)\b/iu.test(after))return false
  const container=o=>dish(o)||o.item==='cup'||o.item==='bottle'||o.kind==='jar'
  const filled=here.find(o=>container(o)&&/filled|fill|装满/iu.test(cue))
  const receiver=filled||right.find(o=>container(o)&&/\b(?:into|to|in|over) (?:your |my |his |our |the |a |both )?$/iu.test(after.slice(0,o.start-v.end)))
  const drink=o=>liquid(o)&&o!==receiver
  const contents=here.find(o=>drink(o)&&/\b(?:tea|coffee|cocoa|chocolate)\b|茶|咖啡/iu.test(o.source))||
    here.find(o=>drink(o)&&o.item!=='cup')||here.find(drink)
  const subject=contents||(intended?reference:null)||direct||reference
  if(!subject||!liquid(subject)&&!edible(subject)&&!dish(subject))return
  const target=receiver||right.find(o=>container(o)&&!same(o,subject))||left.findLast(o=>container(o)&&!same(o,subject))
  v.explicit=quantity(source,/\b(both|two|three|four|five|[2-5]) (?:cups|mugs|glasses|bowls|bottles|shots|servings)\b/iu)
  if(zh)v.explicit=quantity(source,/([两兩二三四五2-5])(?:杯|碗|份|瓶)/u)
  v.strict=true
  if(target&&!same(subject,target))say('Pour the '+subject.name+' into the '+target.name,'把'+subject.name+'倒入'+target.name)
  else say('Pour the '+subject.name,'倒入'+subject.name)
  if(target&&!same(subject,target)&&countOf(source)===1){
   const more=objects.find(o=>container(o)&&o.start>=v.finish&&o.start-v.finish<37&&!same(o,target)&&!same(o,subject))
   if(more){
    const join=ctx.memory.slice(target.end,more.start)
    const whole=ctx.memory.slice(v.begin,more.end).trim()
    if(whole.length<=84&&/^\s*(?:and(?: then)?|then|,)\s+(?:(?:back )?(?:into|in|to) )?(?:the |your |my |a )?$/iu.test(join)){
     v.also={target:more,source:whole}
    }
   }
  }
  return {subject,target}
 }
 if(id==='place'&&/add|加[入了上]/iu.test(cue)&&prev&&included(prev.v.id,'pour pourThrough mix place')&&(serving||direct?.kind==='pearls')){
  const subject=direct?.kind==='pearls'?direct:serving
  if(!subject)return false
  const drink=prev&&liquid(prev.subject)?prev.subject:null
  v.explicit=quantity(source,zh?/([两兩二三四五2-5])[颗顆粒勺块杯]/u:/\b(two|three|four|five|[2-5])\s+/iu)
  v.control='release';v.effect='meet'
  say('Drop in the '+subject.name,'加入'+subject.name)
  return {subject,target:drink||holder}
 }
 if(id==='mix'&&/stir|whisk|搅/iu.test(cue)){
  const spoon=here.find(o=>o.kind==='spoon')
  const contents=serving||([reference,partner].find(liquid))||holder
  if(!contents)return
  say('Stir the '+contents.name,'搅拌'+contents.name)
  return {subject:contents,target:spoon||holder}
 }
 if(id==='spill'&&serving&&dish(reference)&&!direct){
  say('Follow the '+serving.name+' as it spills','跟着洒出的'+serving.name)
  return {subject:serving,target:reference,who:'alone'}
 }
 if(id==='spill'&&!direct&&edible(partner)&&dish(reference))return {subject:partner,target:reference}
 if(id==='balance'&&direct&&/nose|head|chin|hand|finger|鼻|头顶|手指/iu.test(source)){
  const spot=source.match(/\b(?:nose|head|chin|hand|finger)\b|鼻子|头顶|手指/iu)?.[0]
  if(spot)say('Balance the '+direct.name+' on your '+spot,'用'+spot+'稳住'+direct.name)
  return {subject:direct}
 }
 if(id==='hold'&&direct?.kind==='tray'){
  say('Keep the tray level','端平托盘')
  v.control='steady';v.curve='wave';v.strict=true
  return {subject:direct,target:dish(partner)||partner?.item==='cup'?partner:null}
 }
 if(id==='carry'&&(direct?.kind==='tray'||fragile(direct)||fragile(reference)&&intended)&&/carr|端[着上]|抬/iu.test(cue)){
  const subject=direct||reference
  v.strict=true;v.control='steady';v.curve='wave';v.effect='settle'
  say('Balance the '+subject.name+(who==='together'?' together':''),(who==='together'?'一起':'')+'端稳'+subject.name)
  if(dish(subject)&&serving&&!same(subject,serving))return {subject,target:serving}
  return {subject,target:partner?.item==='cup'&&subject.kind==='tray'?partner:null}
 }
}
// Location and contact survive intervening actions. The searcher can look
// through several pockets without changing the identity of the lost item.
function bindEnvironment(v,ctx){
 const {id,source,cue,before,after}=v
 const {left,right,reference,prev,actor,who,zh,direct,partner,stash,pronoun}=ctx
 const positioned=[...left,...right]
 const say=(en,cn)=>{v.caption=zh?cn:en}
 if(id==='stretch'){
  const subject=positioned.find(fabric)||(fabric(reference)&&pronoun?reference:null)
  if(!subject)return false
  say('Stretch out the '+subject.name,'铺开'+subject.name)
  return {subject}
 }
 if(id==='giveaway'){
  const subject=left.findLast(o=>fabric(o)||o.item==='shoes'||o.kind==='footsteps')
  if(!subject)return false
  const found=/\b(?:you|him|her|them)\b/iu.test(cue)
  say('Spot the '+subject.name,'发现'+subject.name)
  return {subject,target:direct,who:found?'sender':'recipient'}
 }
 if(id==='pinch'){
  const door=positioned.find(o=>included(o.kind,'traindoor door'))
  const subject=positioned.find(o=>!same(o,door))
  if(!door||!subject)return false
  say('Follow the '+subject.name+' to the snag','看着'+subject.name+'被夹住')
  return {subject,target:door,who:'alone'}
 }
 if(id==='prop'){
  const subject=direct||partner||reference
  if(!subject||!included(subject.kind,'traindoor door box bag')&&subject.item!=='suitcase')return false
  v.strict=true
  say('Keep the '+subject.name+' open','撑住'+subject.name)
  return {subject,target:prev?.v.id==='pinch'?reference:null}
 }
 if(id==='lift'&&prev?.v.id==='prop'&&/through|出来/iu.test(after)&&partner){
  const subject=direct||partner
  say('Pull the '+subject.name+' through','拉出'+subject.name)
  return {subject,target:reference}
 }
 if(id==='carry'&&prev?.v.id==='land'&&partner&&/^\s*(?:it|them) off\b/iu.test(after)){
  say('Take off the '+partner.name,'取下'+partner.name)
  v.control='carry';v.effect='lift'
  return {subject:partner,target:reference}
 }
 if(id==='release'&&prev?.v.id==='carry'&&partner&&/\bthem\b/iu.test(cue)&&ctx.result.at(-2)?.v.id==='land'){
  say('Let the '+partner.name+' go','放走'+partner.name)
  return {subject:partner}
 }
 if(id==='land'&&left.some(o=>o.kind==='firefly'||o.item==='leaf')){
  const subject=left.find(o=>o.kind==='firefly'||o.item==='leaf')
  v.explicit=quantity(source,zh?/([两兩二三四五2-5])(?:片|只)/u:/\b(two|three|four|five|[2-5]) (?:fireflies|leaves)\b/iu)
  return {subject,target:direct,who:'alone'}
 }
 if(id==='run'&&reference&&/^\s*after (?:it|them)\b/iu.test(after)&&!isPet(reference)){
  const subject=visualVerb(v,zh)
  if(!subject)return false
  say('Run after the '+reference.name,'追着'+reference.name+'跑')
  return {subject,target:reference}
 }
 if(id==='walk'&&/climb/iu.test(cue)&&prev?.v.id==='stuck'&&partner&&!direct){
  say('Climb the '+partner.name,'爬上'+partner.name)
  v.destination='top'
  return {subject:visualVerb(v,zh),target:partner}
 }
 if(id==='drop'&&actor&&reference&&!isPet(reference)&&/knock/iu.test(cue)&&pronoun){
  say('Follow the falling '+reference.name,'看着'+reference.name+'倒下')
  return {subject:reference,target:actor,who:'alone'}
 }
 if(id==='search'&&reference&&direct&&/under|behind|inside/iu.test(cue)){
  say('Look '+cue.split(' ').at(-1)+' the '+direct.name,'寻找'+reference.name)
  return {subject:reference,target:direct}
 }
 if(id==='collide'&&fragile(reference)&&/elbow|arm|wrist|hand|手肘|胳膊/iu.test(after)){
  say('Follow the jolt to the '+reference.name,'稳住晃动的'+reference.name)
  v.control='steady';v.effect='settle';v.curve='zigzag'
  return {subject:reference,target:partner}
 }
 if(id==='dance'){
  const subject=visualVerb(v,zh)
  if(!subject)return false
  const shoes=positioned.find(o=>o.item==='shoes')
  const together=who==='together'
  say(together?'Turn in step together':'Follow the dance steps',together?'跟着对方的舞步转圈':'跟着舞步转圈')
  return {subject,target:shoes}
 }
 if(id==='stay'&&actor&&/sat|sitting|rested|坐[在了]/iu.test(cue)&&direct){
  say('Settle '+petName(actor)+' on the '+direct.name,'让'+actor.name+'坐在'+direct.name+'上')
  return {subject:actor,target:direct,who:'alone'}
 }
 if(id==='fix'&&reference&&direct&&fabric(direct)&&pronoun&&/\bwith\b/iu.test(after)){
  v.curve='loop';v.control='trace';v.effect='settle';v.strict=true
  say('Fasten the '+reference.name+' with the '+direct.name,'用'+direct.name+'固定'+reference.name)
  return {subject:direct,target:reference}
 }
 if(id==='fix'&&reference&&pronoun&&left.some(fabric)&&/\b(?:grease|oil|mud|paint|dirt) on\b/iu.test(before)){
  return {subject:reference,target:left.find(fabric)}
 }
 if(id==='wipe'&&prev?.v.id==='fix'&&fabric(partner)&&/\b(?:grease|oil|mud|paint|dirt) on\b/iu.test(prev.v.source)){
  say('Wipe the '+partner.name+' clean','擦干净'+partner.name)
  return {subject:partner,target:direct}
 }
 if(included(id,'walk run')&&direct?.kind==='bridge'&&!actor){
  const subject=visualVerb(v,zh)
  if(subject){
   const slow=/slow|careful|balance|慢慢|小心/iu.test(source)
   v.control=slow?'steady':'trace';v.curve='arc'
   say((id==='walk'?'Walk':'Run')+' across the '+direct.name,'走过'+direct.name)
   return {subject,target:direct}
  }
 }
 if(id==='fish'){
  // This is a cast, never evidence of a hooked or landed fish.
  const subject={item:'memento',source:cue,name:zh?'钓鱼':'Fishing',kind:'rod',color:'brown',gesture:true}
  v.phase='fish';v.strict=true
  say('Watch for a tug on the line','留意鱼线的动静')
  return {subject,target:positioned.find(o=>o.kind==='wave')}
 }
 if(included(id,'sing stay count draw hear')){
  // Weather is playable only as the subject of a sensory action.
  // Listening to rain is different from making music in the rain.
  const observed=source.match(/\b(?:rain(?:fall|drops)?|drizzle|snow(?:flakes|fall)?|sun ?set|sun ?rise|constellations?|lightning|thunder)\b|(?:雨声|雨滴|雪花|飘雪|日出|日落|星座|闪电|雷声|雨|雪)/iu)?.[0]
  const hearing=/listen|hear|heard|听|聽/iu.test(cue)
  const watching=/watch|看|数|count|draw|trac|描|画/iu.test(cue)
  if(observed&&(hearing||watching)&&(!direct||direct.item==='umbrella'||included(direct.kind,'wave water trainwindow bridge')||/constellations?|星座/iu.test(observed))){
   const sunrise=/sun ?rise|日出/iu.test(observed)
   const sunset=/sun ?set|日落/iu.test(observed)
   const sky=sunrise||sunset
   const pattern=/constellations?|星座/iu.test(observed)
   const snow=/snow|雪/iu.test(observed)
   const storm=/thunder|lightning|雷|闪电/iu.test(observed)
   const subject={item:'memento',source:observed,name:observed,
    kind:sky?'horizon':pattern?'constellation':snow?'snow':storm?'wave':'drizzle',
    color:pattern?'yellow':sky?'orange':snow?'white':'blue'}
   v.phase='observe';v.strict=true
   if(hearing){
    v.control='stay';v.curve='straight';v.effect='settle'
    say('Listen to the '+observed,'听一听'+observed)
   }else {
    v.control='trace';v.curve=pattern?'zigzag':sky?'arc':'wave'
    v.effect=pattern?'reveal':sky?'settle':'leave'
    if(!pattern)v.destination=sunrise?'top':'bottom'
    say((pattern||id==='draw'?'Trace ':'Watch ')+'the '+observed,(pattern?'描出':'看着')+observed)
   }
   return {subject,target:direct}
  }
 }
 if(id==='search'&&stash&&(!direct||/^(?:searched|searching|search)$/iu.test(cue))&&!/\bfor\b/iu.test(after)){
  const target=direct||stash.holder
  const subject=stash.thing
  if(!subject)return
  v.effect='hide'
  if(target){
   say('Search the '+target.name+' for the '+subject.name,'在'+target.name+'里找'+subject.name)
   v.explicit=quantity(source,/\b(both|two|three|four|five|[2-5]) (?:pockets?|bags?|boxes?|drawers?)\b/iu)
  }
  return {subject,target}
 }
 if(included(id,'lift recover find')&&!actor&&
    !/\b(?:tried|trying|attempted|attempting|went to|to|might|could|almost|nearly)\s*$/iu.test(before)&&
    !/尝试|想要|差点|试图|打算|打算去/u.test(before)){
  // “Picked it up from under a shell” names both the thing you
  // retrieve and the obstacle. A shell you picked up is not a cover.
  const cover=positioned.find(q=>movableCover(q)&&(zh?
   /^(?:的)?(?:下面|底下|下边|下方|下|背后|後面|后面)/u.test(ctx.memory.slice(q.end,v.finish)):
   q.start>=v.end&&/\b(?:under(?:neath)?|beneath|behind)\s+(?:(?:a|an|the|your|my|his|her|our|that|this|one)\s+)?$/iu.test(ctx.memory.slice(v.end,q.start))))
  if(cover){
   const item=right.find(q=>q!==cover&&(zh||q.end<=cover.start))||
    (zh?left.findLast(q=>q!==cover):null)
   const subject=item||(pronoun||/^\s*up (?:it|them)\b/iu.test(after)||zh&&/它|找回/u.test(source)?reference:null)
   if(subject&&!subject.gesture&&!isPet(subject)&&!same(subject,cover)&&!same(cover,stash?.thing)){
    v.strict=true;v.control='uncover';v.effect='reveal';v.curve='straight'
    say('Slide the '+cover.name+' aside','移开'+cover.name+'找出'+subject.name)
    return {subject,target:cover}
   }
  }
 }
 if(id==='find'&&stash&&(pronoun||!direct||same(direct,stash.thing)||isPet(stash.thing)&&/^\s*(?:him|her)\b/iu.test(after))&&
    /found|find|discover|spot|uncover|找到|发现/iu.test(cue)){
  const subject=stash.thing
  const where=right.find(o=>!same(o,subject))||stash.holder
  say('Reveal '+(subject.nickname?'':'the ')+subject.name,'找出'+subject.name)
  return {subject,target:where}
 }
 if(id==='zip'){
  const close=/^zipp|拉上/iu.test(cue)
  const subject=direct||stash?.holder||partner||reference
  if(!subject)return false
  if(close){
   v.control='trace';v.effect='settle'
   say('Zip the '+subject.name+' shut','拉好'+subject.name+'的拉链')
  }else {
   const unwrap=/roll|wrap|fold|展开/iu.test(cue)
   say((unwrap?'Unfold ':'Open ')+'the '+subject.name,(unwrap?'展开':'打开')+subject.name)
   if(unwrap){v.curve='loop';v.control='trace'}
  }
  return {subject}
 }
 if(id==='wobble'){
  const subject=left.findLast(fragile)||reference||direct
  if(!subject)return false
  v.strict=true
  say('Ride out the wobble','跟住摇晃的'+subject.name)
  return {subject,target:partner}
 }
 if(id==='weather'){
  const wet=/soak|drench|淋/iu.test(cue)
  const subject=positioned.find(o=>o.item==='umbrella'||fabric(o))||reference
  if(!subject||subject.gesture)return false
  v.strict=true
  if(wet){v.control='trace';v.effect='spill';say('Follow the soaking rain','跟着雨点落下')}
  else {v.control='trace';v.effect='spin';v.curve='loop';say('Follow the '+subject.name+' inside out','看着'+subject.name+'翻过来')}
  return {subject}
 }
 if(id==='wrap'&&fabric(direct||reference)&&!actor){
  const cloth=left.findLast(fabric)||right.find(fabric)||reference
  const post=right.find(o=>!same(cloth,o)&&o.kind!=='hands')||left.findLast(o=>!same(cloth,o)&&o.item==='bike')
  if(post||cloth?.kind==='lace'||cloth?.kind==='strap')return
  if(/\bhandlebars?|bike seat|bicycle seat|车把|車把/iu.test(after))return
  const neck=/neck|脖子|脖颈|围巾/iu.test(source)
  const shoulders=/shoulders?|肩膀/iu.test(source)
  if(neck||shoulders||cloth?.item==='scarf'){
   v.curve='loop';v.control='trace';v.effect='give';v.strict=true;v.phase='wrap'
   say('Loop the '+cloth.name+(shoulders?' around their shoulders':neck?' around their neck':''),'绕好'+cloth.name)
   return {subject:cloth}
  }
 }
 if(id==='hide'&&/^cover/iu.test(cue)&&fabric(direct)&&/\b(?:me|you|us|them|each other)\b/iu.test(source)){
  v.control='carry';v.effect='settle';v.curve='arc'
  say('Drape the '+direct.name+' over them','轻轻盖上'+direct.name)
  return {subject:direct}
 }
 if(id==='place'&&fabric(reference)&&/hung|hanging|hang/iu.test(cue)&&pronoun){
  const target=right.find(o=>o.kind==='line')
  v.effect='lift';v.curve='arc'
  say('Hang the '+reference.name+' up','挂起'+reference.name)
  return {subject:reference,target}
 }
 if(id==='chord'&&prev&&included(prev.v.id,'tap play sing chord')){
  const current=right.find(o=>physical(o,'play')&&!included(o.kind,'musicnote'))||
   right.find(o=>included(o.kind,'table door bell'))
  const subject=current||prev.subject
  if(!subject)return false
  const previous=ctx.result.at(-2)?.v
  if(!previous||previous.id!==prev.v.id){
   v.inherit=prev.v.explicit||countOf(prev.v.source)
  }
  if(current)say('Echo it on the '+current.name,'在'+current.name+'上重现节奏')
  return {subject}
 }
 if(id==='play'){
  const instrument=right.find(o=>physical(o,'play')&&o.kind!=='musicnote')
  // “Used the orange ball to play table tennis” describes one ball.
  // Do not replace it with a second one named after the sport.
  if(instrument?.item==='ball'&&!/\bballs?\b/iu.test(instrument.source)){
   const ball=left.findLast(o=>o.item==='ball'&&/\bballs?\b/iu.test(o.source))
   if(ball&&/\b(?:with|used|using)\b/iu.test(before))return {subject:ball}
  }
  if(instrument&&!sport(instrument)&&instrument.item!=='controller'){
   const phrase=right.find(o=>o.kind==='musicnote')
   if(phrase)say('Play the '+phrase.name,'弹出'+phrase.name)
   return {subject:instrument,target:phrase}
  }
 }
 if(id==='tap'&&/clap|拍手/iu.test(cue)){
  const subject={kind:'hands',item:'memento',color:'pink',gesture:true,name:zh?'拍手':'Clap',source:cue}
  say('Clap along','跟着拍手')
  const target=prev&&included(prev.v.id,'tap play sing chord')?prev.subject:null
  return {subject,target}
 }
 if(id==='ride'&&/coast|skid/iu.test(cue)&&!direct&&reference?.kind==='chain'&&/\b(?:bicycle|bike)\b/iu.test(reference.source)){
  const name=reference.source.match(/\b(?:bicycle|bike)\b/iu)[0]
  const subject={item:'bike',color:'green',source:name,name}
  say('Coast down on the '+name,'骑车滑下')
  return {subject}
 }
}
function components(memory,objects,events,zh,clock){
 const result=[]
 let last=null,partner=null,prior=null,stash=null
 // An item placed ON a vehicle or table stays separate from its carrier.
 // When someone waves "it" or retrieves "it", prefer the portable item.
 const resting=new Map()
 for(const v of events){
  const {id,before,after}=v
  const preceding=result.at(-1)?.v
  if(id==='run'&&preceding?.id==='run'&&v.start-preceding.end<12){
   const whole=memory.slice(preceding.begin,v.finish).trim()
   if(whole.length<=84&&/绕|圈|around/iu.test(whole)&&!/[.!?。！？]|\b(?:i|we|you)\b/iu.test(memory.slice(preceding.end,v.start))){preceding.source=whole;preceding.curve='loop';continue}
  }
  const left=objects.filter(o=>o.start>=v.begin&&o.end<=v.start)
  const right=objects.filter(o=>o.start>=v.end&&o.end<=v.finish)
  const actor=left.findLast(isPet)||objects.findLast(o=>isPet(o)&&o.nickname&&o.end<v.start&&/^[,，]\s*$/u.test(memory.slice(o.end,v.start)))
  const direct=right.find(o=>physical(o,id))||right[0]
  const previous=objects.findLast(o=>o.end<=v.start)
  const pronoun=/^\s*(?:it|them|that|this|mine|yours|one(?= *$| (?:in|on|out|up|back|under|down|from|through|into|onto|to|over)\b)|the other|the bigger|the smaller)\b|^它/iu.test(after)
  const oblique=/^\s*(?:with|from|under|into|at|onto|on|over|behind|for|to|off|around)\b|^(?:在|到|给|进|向|从)/iu.test(after)
  const restingThing=last&&resting.get(key(last.name))
  const reference=restingThing&&included(id,'wave lift rescue give share return recover')?restingThing:last||previous
  const priorThing=left.findLast(o=>!isPet(o))||left.at(-1)
  const subjectBefore=priorThing&&(zh||included(id,'drop spill turn run hide ride light')||/\bit\s*$/i.test(before))
  let subject=(subjectBefore?priorThing:null)||(pronoun||oblique?reference:null)||direct||priorThing||reference
  let target=null
  let who=voice(before,prior,zh)
  if(!zh&&(!prior||prior==='alone')&&!/\b(?:we|you|i|they|he|she|it)\b/iu.test(before)){
   // “You knelt down and tied it” may have an unrecognized first verb.
   const previousVoice=memory.slice(0,v.begin).match(/\b(you|i|we) (?:[a-z]{2,14} ){1,4}and\s*$/iu)?.[1]
   if(previousVoice)who=voice(previousVoice,prior,false)
  }
  if(id==='reach'&&/trying to catch|tried to catch/iu.test(v.cue)){
   const item=direct||reference
   if(!item)continue
   v.caption=zh?'试着接住'+item.name:(/turns/iu.test(v.source)?'Take turns reaching for the ':'Try to catch the ')+item.name
  }
  const pet=actor||right.find(isPet)||objects.findLast(o=>isPet(o)&&o.end<=v.start)
  const chase=id==='run'&&pet&&/chas|ran after|running after|follow|追|跟着/iu.test(v.source)
  const around=/around|round the|circl|绕|繞|圈/iu.test(v.source)
  const prev=result.at(-1)
  const say=(en,cn)=>{v.caption=zh?cn:en}
  if(/(?:\b(?:together|both of us|each other|as a team)\b|咱们|我们[俩倆]|一起|共同)/iu.test(v.source)&&!actor)who='together'
  if(voiceEvent(id)){
   if(id==='support'&&prev?.v.phase==='stealth'&&/caught|抓住/iu.test(v.cue)){
    v.control='intercept';v.effect='meet';v.curve='straight'
    say('Catch them in the act','抓个正着')
    result.push({v,who,subject:prev.subject,target:prev.target})
    prior=who
    continue
   }
   if(/\b(?:made|making|make|got|getting) (?:me|us|you)\s*$/iu.test(before))
    who=/\bme\s*$/iu.test(before)?'sender':/\bus\s*$/iu.test(before)?'together':'recipient'
   if(/^our eyes/i.test(v.cue))who='together'
   if(id==='comfort'&&/\byour arm/i.test(v.cue))who='recipient'
   if(id==='comfort'&&/\bmy arm/i.test(v.cue))who='sender'
   if(id==='sleep'&&/肩膀/u.test(before)&&prev?.v.id==='stay')who=prev.who
   const dozing=actor||(prior==='alone'&&isPet(last)&&/^\s*(?:and |then |又|接着)?\s*$/iu.test(before)?last:null)
   if(id==='sleep'&&dozing){
    const surface=right.find(o=>included(o.kind,'chair sofa pillow bed bench')||fabric(o))||(fabric(reference)&&/\bon it\b/iu.test(after)?reference:null)
    say('Let '+petName(dozing)+' sleep','让'+dozing.name+'睡吧')
    result.push({v,subject:dozing,target:surface,who:'alone'})
    prior='alone'
    continue
   }
   if(id==='laugh'&&/^laugh(?:ing)?$/iu.test(v.cue)&&/\b(?:made|making|make|got|getting) (?:me|us|you)\s*$/iu.test(before)){
    const lead=before.match(/(?:\bkept\s+)?(?:made|making|make|got|getting) (?:me|us|you)\s*$/iu)?.[0]
    if(lead&&lead.length+v.cue.length<=48)v.cue=lead+v.cue
   }
   if(id==='laugh'&&prev?.v.id==='burst'&&/snort/i.test(prev.v.cue)&&v.start-prev.v.end<8)continue
   const reaction=react(v,who,left,right,last,zh,prev)
   if(id==='tear'&&prev&&included(prev.v.id,'laugh burst')&&/\buntil\b/iu.test(memory.slice(prev.v.end,v.start))){
    reaction.target=prev.subject;v.comic=true
    say('Laugh until the tears roll','笑出眼泪')
   }
   if(id==='glance'&&prev&&included(prev.v.id,'laugh burst')&&/\b(?:each time|every time|whenever)\b/iu.test(before)){
    result.pop()
    result.push(reaction)
    prev.target=reaction.subject
    result.push(prev)
    continue
   }
   if(reaction.subject.source.length>48)continue
   result.push(reaction)
   prior=who
   continue
  }
  if(id==='turns'){
   const next=events[events.indexOf(v)+1]
   if(next&&next.start-v.end<6){
    const full=memory.slice(v.begin,next.finish).trim()
    if(full.length<=84){
     next.turns=true
     next.before=memory.slice(v.begin,next.start)
     next.source=full
    }
   }
   continue
  }
  if(id==='stay'&&/wait|等/iu.test(v.cue)){
   const delay=events.find(e=>e.id==='delay'&&e.start>v.end&&e.start-v.end<17)
   if(delay){
    const full=memory.slice(v.begin,delay.finish).trim()
    if(full.length<=84&&!/[.?!。！？]/u.test(full))delay.source=full
    continue
   }
  }
  if(id==='run'&&prev?.v.phase==='snatch'&&!around&&!direct&&
       /^\s*(?:$|away|off|out|home|with it|[跑走离开去])/iu.test(after)&&!/\b(?:i|you|we|they)\b|你|我/iu.test(before)){
   // "The dog stole it and ran off" is one continuous escape, not
   // a second sprint by a pair of unrelated footsteps.
   const whole=memory.slice(prev.v.begin,v.finish).trim()
   if(whole.length<=84&&countOf(whole)===countOf(prev.v.source))prev.v.source=whole
   continue
  }
  const ctx={memory,objects,left,right,reference,prev,actor,who,zh,direct,partner,stash,pronoun,result}
  const bound=bindMeal(v,ctx)??bindEnvironment(v,ctx)
  if(bound===false)continue
  if(bound){
   subject=bound.subject;target=bound.target;who=bound.who||who
  }else if(id==='lift'&&actor&&direct&&/pick|grab|捡/iu.test(v.cue)){
   subject=actor;target=direct;who='alone'
   say((actor.nickname||'The '+actor.name)+' picks up the '+direct.name,actor.name+'叼起'+direct.name)
  }else if(id==='run'&&isPet(last)&&partner&&!chase&&/away|off|with it|跑走|跑开/iu.test(v.source)&&!/\b(?:i|you|we)\b|你|我/iu.test(before)){
   subject=last;target=direct||partner;who='alone'
   v.phase='snatch';v.strict=true
   say((last.nickname||'The '+last.name)+' gets away',last.name+'跑开了')
  }else if(id==='leap'){
   subject=actor||left.findLast(isPet)||(prior==='alone'&&isPet(last)?last:null)
   if(subject){
    target=direct
    who='alone'
    const away=/\bout\b|跳出/iu.test(v.source)
    if(away)v.effect='leave'
    const destination=target?(away?' out of the ':/\bover\b/iu.test(after)?' over the ':' into the ')+target.name:''
    say('Follow '+petName(subject)+destination,'跟着'+subject.name+(away?'跳出来':'跳过去'))
   }else {
    subject=visualVerb({...v,id:'run'},zh)
    target=direct
    const prep=after.match(/^\s*(in|into|onto|across|through|over|on)\b/iu)?.[1]?.toLowerCase()||'over'
    say(target?'Jump '+prep+' the '+target.name:'Jump up',target&&/^(in|into)$/u.test(prep)?'跳进'+target.name:'跳起来')
   }
  }else if(id==='lure'){
   subject=right.find(isPet)||pet
   if(!subject)continue
   target=right.find(o=>!isPet(o))
   if(target?.kind==='treat')v.explicit=quantity(v.source,/\b(two|three|four|five|[2-5]) treats?\b/iu)
   say('Coax '+petName(subject)+(/\bout\b/i.test(after)?' out':''),'引'+subject.name+'过来')
  }else if(id==='steer'){
   subject=direct||priorThing||last
   if(!subject||!included(subject.item,'car boat bike bus')&&subject.kind!=='trolley')continue
   say((v.turns?'Take turns steering ':'Steer the ')+subject.name,'推好'+subject.name)
  }else if(id==='collide'){
   subject=priorThing||last||visualVerb({...v,id:'run'},zh)
   target=direct
   if(!target)continue
   say('Bump into the '+target.name,'撞上'+target.name)
  }else if(id==='breathe'){
   subject=direct||priorThing||reference
   if(!subject)continue
   target=right.find(o=>o.kind==='straw')||right.find(o=>!same(subject,o))
   if(subject.kind==='bubbles'){
    v.control='release';v.effect='lift'
    say('Blow bubbles','吹泡泡')
   }else say('Blow gently on the '+subject.name,'轻轻吹吹'+subject.name)
  }else if(id==='echoed'){
   const repeated=result.findLast(p=>!p.subject.gesture&&p.who!==who&&p.who!=='alone')||prev
   if(!repeated||repeated.v.id==='echoed')continue
   subject=repeated.subject
   target=repeated.target
   v.control=repeated.v.control;v.effect=repeated.v.effect;v.curve=repeated.v.curve
   const old=labelOf(repeated.v,subject,zh,target)
   if(/tried|trying/iu.test(v.cue))say('Try to '+old[0].toLowerCase()+old.slice(1),'试着'+old)
   else say(old+' too','也'+old)
  }else if(id==='delay'){
   subject=left.findLast(transport)||right.find(transport)||objects.find(o=>transport(o)&&o.start>=v.start&&o.end<=v.end)
   if(subject){
    target=clock
    say('Wait out the '+subject.name+' delay','等候晚点的'+subject.name)
   }else if(clock){
    subject=clock
    say('Wait until '+clock.name,'等到'+clock.name)
   }else continue
   if(!/\b(?:i|you)\b|你|我(?!们)/iu.test(before))who='together'
  }else if(id==='miss'){
   subject=right.find(transport)||left.findLast(transport)||objects.findLast(o=>transport(o)&&o.end<=v.end)
   if(!subject)continue
   who='alone'
   say('Watch the '+subject.name+' leave','目送'+subject.name+'离开')
  }else if(id==='trade'){
   subject=right.find(o=>!isPet(o))||left.findLast(o=>!isPet(o))||last
   if(!subject)continue
   target=right.find(o=>!same(subject,o))||(isPet(last)?last:null)
   say('Offer the '+subject.name+' in exchange','拿'+subject.name+'交换')
  }else if(id==='skip'){
   subject=right.find(o=>o.kind==='rock')||objects.find(o=>o.kind==='rock')
   if(!subject)continue
   say((v.turns?'Take turns skipping ':'Skip the ')+subject.name,'打水漂')
  }else if(id==='sift'){
   subject=direct
   if(!subject)continue
   if(last&&included(preceding?.id,'drop hide'))target=last
  }else if(id==='twist'){
   subject=right.find(o=>isPet(o))||direct
   if(!subject)continue
   target=right.find(o=>o!==subject)||null
   say('Reveal the '+subject.name+(target?' in the '+target.name:''),'原来是'+subject.name)
  }else if(id==='hear'){
   if(!/noise|sound|rustle|knock|meow|bark|music|sing|[声聲]|敲|响/iu.test(v.source))continue
   subject=right.find(o=>o.kind==='musicnote'||o.kind==='drum')||
    {item:'memento',kind:'voice',color:'blue',source:v.cue,name:zh?'声响':'Sound',gesture:true}
   target=direct
   say('Listen for the sound','听听声音')
  }else if(id==='press'){
   subject=pronoun?reference:direct||priorThing
   if(!subject)continue
   target=right.find(o=>!same(o,subject))
   if(/hand|手/iu.test(after))say('Press the '+subject.name+' into their hands','把'+subject.name+'放进对方手心')
   else if(target){v.effect='meet';say('Slip the '+subject.name+' inside','把'+subject.name+'塞进去')}
  }else if(id==='rescue'){
   const tool=[...left,...right].find(o=>included(o.kind,'net magnet spoon jar straw tongs chopsticks'))
   subject=(zh&&/把它|将它/u.test(before)||pronoun||/ them | it /i.test(v.cue))?reference:direct||priorThing||reference
   if(subject===tool)subject=reference
   if(!subject)continue
   target=tool
   if(tool){
    say((tool.kind==='magnet'?'Draw the ':included(tool.kind,'straw tongs chopsticks')?'Fish the ':'Scoop the ')+subject.name+' out','用'+tool.name+'捞起'+subject.name)
    v.control=tool.kind==='magnet'?'steady':'intercept'
   }else if(/fished|scooped|dug|pulled|捞/iu.test(v.cue))say('Fish the '+subject.name+' out','捞起'+subject.name)
  }else if(included(id,'wind sink stuck collapse dismantle')){
   subject=priorThing||(id==='wind'&&/wind|breeze|gust/iu.test(v.cue)&&!pronoun?direct:null)||reference||objects.find(o=>o.start>=v.start&&o.end<=v.end)
   if(!subject||subject.gesture)continue
   target=right.find(o=>o!==subject)
   who='alone'
   if(id==='stuck')say('Ease the '+subject.name+' up to the snag','小心，'+subject.name+'卡住了')
   if(id==='wind')say('Chase the drifting '+subject.name,'追上吹走的'+subject.name)
   if(id==='sink'){
    const melt=/melt|化/iu.test(v.cue)
    say('Watch the '+subject.name+(melt?' melt':/disappear/iu.test(v.cue)?' disappear':' sink'),'看着'+subject.name+(melt?'融化':'沉下去'))
   }
   if(id==='dismantle'){
    const broken=left.find(o=>included(o.kind,'wheel strap chain lace suitcasehandle'))
    if(broken){subject=broken;target=left.find(o=>o!==broken)}
    const lost=/broke|snapped|断/iu.test(v.cue)
    say('Follow the '+(lost?'broken ':'loose ')+subject.name,'跟住'+(lost?'断掉的':'松开的')+subject.name)
   }
   if(id==='collapse'&&/split|burst|open/iu.test(v.cue))say('Let the '+subject.name+' split open','看着'+subject.name+'裂开')
   if(id==='collapse'&&/fell out|tumbled out|spilled out/iu.test(v.cue)){
    if(last&&last!==subject)target=last
    say('Follow the tumbling '+subject.name,'跟住掉出的'+subject.name)
   }
  }else if(id==='unlock'){
   const door=right.find(o=>o.kind==='door')||left.findLast(o=>o.kind==='door')
   const keyInHand=left.findLast(o=>o.item==='key')||right.find(o=>o.item==='key')||
    (reference?.item==='key'&&/\b(?:used? (?:it|them)|with (?:it|them)|unlock\w*)\b|用它|拿它|开锁|開鎖/iu.test(v.source)?reference:null)
   if(!door)continue
   subject=keyInHand||door
   if(keyInHand){target=door;v.control='trace';v.curve='arc'}
  }else if(id==='release'&&prev?.v.id==='squeeze'){
   subject=prev.subject
   say('Let their hand go','慢慢松手')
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
   if(around){
    v.curve='loop';v.effect='leave'
    // The animal's automatic departure wasn't a route the player traced.
    // Use the real circuit as the path, retaining the exact lap count.
    if(prev?.v.phase==='snatch'&&!v.evade)v.strict=true
   }
  }else if(id==='rally'&&/bounc/i.test(v.cue)&&!objects.some(sport)){
   subject=priorThing||last
   if(!subject||subject.gesture)continue
   v.verb='Bounce';v.curve='arc';v.effect='spin'
  }else if(id==='rally'){
   const implementsHere=objects.filter(q=>sport(q)&&q.start<=v.finish)
   const hand=implementsHere.find(o=>o.item==='racket')
   const ball=right.find(o=>o.item==='ball')||left.findLast(o=>o.item==='ball')||
    (last?.item==='ball'?last:null)||implementsHere.find(o=>o.item==='ball'||o.kind==='shuttlecock')
   subject=ball||hand||objects.find(sport)
   target=right.find(o=>!sport(o))||hand
   if(subject?.item==='racket'&&!target)target=objects.find(o=>o.item==='ball')
   if(!subject)continue
   if(/bounc/iu.test(v.cue)){v.verb='Bounce';v.curve='arc';v.effect='meet'}
   if(subject.item==='ball'&&target&&(target.item==='cup'||included(target.kind,'bowl basket'))&&
      /\bbounc\w*\b.*\binto\b|[弹彈][进進入]/iu.test(v.source)&&
      !/\b(?:to|almost|nearly|might|could)\s*$|\b(?:attempt|try|tried|trying)\b|想|差点|试图/iu.test(before)){
    v.phase='bounce';v.control='intercept';v.effect='meet';v.curve='arc';v.strict=true
    say('Catch the bounce in the '+target.name,'用'+target.name+'接住弹起的球')
    if(prev?.v.id==='play'&&same(prev.subject,subject)&&/\b(?:trick shots?|aim|target|bounc\w*)\b|投准|花式/iu.test(prev.v.source)){
     prev.v.phase='aim';prev.v.strict=true
     prev.v.caption=zh?'瞄准落点':'Aim the trick shot'
    }
   }
  }else if(id==='herd'||id==='count'){
   subject=right.find(o=>included(o.kind,'lamb rabbit jellyfish')||isPet(o))||direct||priorThing
   target=right.find(o=>o.kind==='gate'||o.item==='camera')
   if(!subject)continue
  }else if(id==='chord'){
   subject=direct&&physical(direct,'play')?direct:last||visualVerb({...v,id:'tap'},zh)
   // An explicit phrase of four notes stays four notes on the other
   // instrument. A copied 2+3 knock pattern is one reply, not another 3.
   if(prev?.v.id==='play'&&prev.v.explicit&&result.at(-2)?.v.id!=='play')v.inherit=prev.v.explicit
   target=null
  }else if(id==='repair'){
   subject=priorThing||previous||direct
  }else if(id==='board'){
   subject=right.find(transport)||objects.findLast(o=>transport(o)&&o.end<=v.start)
   if(!subject)continue
  }else if(id==='wrap'&&last&&last.kind==='lace'&&pronoun){
   subject=last
   if(/\byou\b/iu.test(before))who='recipient'
   if(/\bi\b/iu.test(before))who='sender'
   say('Tie the '+subject.name+' again','重新系好鞋带')
   v.effect='settle'
  }else if(id==='wrap'&&direct?.kind==='strap'){
   subject=direct
   target=right.find(q=>q.item==='scarf'||q.kind==='lace')
   say('Tie the '+subject.name+' together','系好'+subject.name)
   v.effect='meet'
  }else if(id==='wrap'&&priorThing){
   subject=priorThing
   target=direct
   if(!target&&/\b(?:handlebars?|bike seat|bicycle seat)\b|车把|車把/iu.test(after))target=objects.findLast(o=>o.item==='bike'&&o.end<=v.start)
  }else if(id==='stay'&&/sat|sitting|rested|坐[在了]/iu.test(v.cue)&&[...left,...right].some(o=>included(o.kind,'chair sofa bed bench')||o.item==='suitcase')){
   subject=[...right,...left].find(o=>included(o.kind,'chair sofa bed bench')||o.item==='suitcase')
   say('Sit on the '+subject.name,'坐在'+subject.name+'上')
   target=clock
  }else if(id==='stay'&&[...left,...right].some(transport)&&/wait|等/iu.test(v.cue)){
   subject=right.find(transport)||left.findLast(transport)
   if(events.some(e=>e.id==='delay'&&Math.abs(v.end-e.start)<25))continue
   say('Wait for the '+subject.name,'等候'+subject.name)
   target=clock
  }else if(id==='stay'&&/asleep/iu.test(v.cue)){
   subject=visualVerb({...v,source:memory},zh)
  }else if(id==='stay'&&/坐了|坐在|sat\b|asleep/iu.test(v.cue)&&!right.length&&(!priorThing||included(priorThing.item,'train bus plane car'))){
   subject=visualVerb({...v,source:memory},zh)
  }else if(id==='wave'){
   if(pronoun&&reference&&!reference.gesture){
    subject=reference
    say('Wave the '+subject.name+' up high','举起'+subject.name+'挥一挥')
   }else subject=visualVerb(v,zh)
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
  }else if(id==='run'&&/with|trolley|cart|行李车/iu.test(v.source)&&[...right,...left].some(o=>o.kind==='trolley'||o.item==='suitcase')){
   subject=[...right,...left].find(o=>o.kind==='trolley'||o.item==='suitcase')
   say('Race with the '+subject.name,'推着'+subject.name+'赛跑')
  }else if(id==='run'&&/(?:after|chas(?:e|ing|ed)) (?:you|me|him|her|them)\b/iu.test(v.source)){
   subject=visualVerb(v,zh)
   target=right.find(o=>included(o.kind,'table chair tree bench'))||restingThing||reference
   say(around&&target?'Chase them around the '+target.name:around?'Chase them around':'Run after them','追上对方')
   if(/to return|give .*back/iu.test(after)&&reference){
    target=reference
    say('Run after them with the '+reference.name,'带着'+reference.name+'追上去')
   }
  }else if(id==='run'&&!direct&&!actor&&!/\b(?:it|with|in|on)\b|后|它/iu.test(after)){
   subject=visualVerb(v,zh)
   if(/after|chase|chas(?:ed|ing)|追|跟着/iu.test(v.source))say(around?'Chase them around':'Run after them','追上对方')
   if(!zh&&/after (?:me|you|us|him|her)\b/iu.test(v.source)&&reference&&!reference.gesture)target=reference
  }else if(id==='ride'&&/drove|drive|driving/iu.test(v.cue)){
   subject=objects.findLast(o=>o.item==='car'&&o.end<=v.finish)
   if(!subject)continue
   say('Drive'+(/off/iu.test(after)?' off':'')+' in the '+subject.name,'开走'+subject.name)
  }else if(id==='wipe'&&(partner||last?.kind==='napkin')&&/stain|it\b|off|clean|擦/iu.test(v.source)&&result.some(p=>included(p.v.id,'spill drop'))){
   const spill=result.findLast(p=>included(p.v.id,'spill drop'))
   subject=spill.target||spill.subject
   target=[...left,...right].find(o=>o.kind==='napkin')||(last?.kind==='napkin'?last:null)
   say('Wipe the '+subject.name+' clean','擦干净'+subject.name)
  }else if(id==='find'&&pronoun&&prev?.v.id==='sift'&&partner){
   subject=partner;target=last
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
  if(!bound&&!target&&!subject.gesture&&!chase&&!included(id,'trade delay miss wind sink collapse rescue sift')){
   target=right.find(o=>!same(o,subject)&&o.kind!=='rain')
   if(target&&included(id,'divide eat share make drink play tap')&&/\b(?:at|near|beside|alongside|by|in front of|outside|on top of|underneath)\b/i.test(memory.slice(subject.end,target.start)))target=null
   if(!target&&zh&&left.length>1)target=left.find(o=>!same(o,subject))
   if(id==='save'&&right.some(o=>o.item==='umbrella'))target=right.find(o=>o.item==='umbrella')
   if(!target&&id==='pour'&&last&&last.item==='cup')target=last
   if(!target&&id==='slide'&&/under|beneath|below|接|底下/iu.test(v.source))target=last
   if(!target&&id==='catch'&&last&&(!direct||oblique))target=direct||last
   if(!target&&id==='fix'&&reference&&!same(reference,subject))target=reference
  }
  if(same(target,subject))target=null
  if(id==='place'&&target&&/\bon\b|放在|放上/iu.test(v.source))resting.set(key(target.name),subject)
  if(id==='run'&&!actor&&subject.item==='umbrella'&&/with/iu.test(after))say('Run over with the '+subject.name,'带着'+subject.name+'跑过去')
  if(id==='run'&&/to (?:catch|board)/iu.test(after)&&transport(subject))say('Race for the '+subject.name,'跑去赶'+subject.name)
  if(id==='run'&&/to finish/iu.test(after)&&physical(subject,'eat'))say('Race to finish the '+subject.name,'比赛吃完'+subject.name)
  if(id==='lift'&&target&&target.kind==='wheel')target=null
  if(id==='release'&&/let (?:it|them) (?:swim|fly|run) away/iu.test(v.cue))say('Let the '+subject.name+' go','放走'+subject.name)
  if(id==='return'){
   if(!pronoun&&!direct&&!/\bit|them\b|还给/iu.test(v.cue))continue
   say('Give the '+subject.name+' back','还给对方'+subject.name)
  }
  if(id==='rally'&&!sport(subject))say('Bounce the '+subject.name,'弹起'+subject.name)
  if(id==='play'||id==='steal'||id==='tap'||id==='turn'||id==='share'){
   const n=v.source.match(/\b(two|three|four|five|[2-5]) (?:notes?|chords?|beats?|of yours|of mine|fries|bites?|servings?)\b/iu)?.[1]?.toLowerCase()
   if(n)v.explicit=({two:2,three:3,four:4,five:5})[n]||Number(n)
  }
  if(id==='tap'&&subject.kind==='bell')say('Ring the '+subject.name,'按响'+subject.name)
  if(id==='sort'&&/\bcolou?r\b|颜色|顏色/iu.test(v.source))say('Sort the '+subject.name+' by color','按颜色分好'+subject.name)
  if(id==='share'&&target&&/\bacross\b/iu.test(v.source))say('Slide the '+subject.name+' across','滑过去'+subject.name)
  if(id==='hide'&&/left|落在/iu.test(v.cue)){
   say('Leave the '+subject.name+' behind','落下'+subject.name)
   v.effect='hide'
  }
  if(id==='hide'&&target&&isPet(subject)&&!v.caption)say('Follow '+petName(subject)+' into hiding','跟着'+subject.name+'躲好')
  if(id==='hide'&&target&&/\bin\b|藏[在进]/iu.test(v.source)&&!v.caption)say('Hide the '+subject.name+' inside','把'+subject.name+'藏好')
  if(id==='drop'&&/\b(?:all|they|everything)\b/i.test(before)){v.effect='scatter';say('Let the stack fall','看着它们倒下')}
  if(id==='walk'&&subject.kind==='bowl'){
   say('Balance the '+subject.name,'端稳'+subject.name)
   v.control='steady'
  }
  if(id==='save'&&subject.kind==='photo')say('Keep the '+subject.name,'留下'+subject.name)
  if(id==='catch'&&subject.kind==='napkin')say('Grab the '+subject.name,'拿起'+subject.name)
  if(id==='make'&&subject.kind==='fort')say('Build the '+subject.name,'搭好'+subject.name)
  if(id==='play'&&subject.kind==='hands'){
   say('Play rock paper scissors','石头剪刀布')
   v.effect='spin'
  }
  if(id==='stay'&&subject.kind==='sleeper'){
   say('Lean on their shoulder','靠在肩头')
   v.control='carry';v.effect='settle';v.curve='arc'
  }
  if(id==='place'&&/piled/i.test(v.cue)&&priorThing){
   subject=priorThing;v.control='steady';v.effect='settle'
   say('Stack the '+subject.name,'把'+subject.name+'叠起来')
  }
  if(id==='hide'&&subject.item==='blanket'&&/tuck|盖上|蓋上/iu.test(v.cue)){
   say('Tuck the '+subject.name+' around them','给对方盖好'+subject.name)
   v.effect='settle';v.curve='arc'
  }
  if(id==='carry'&&!transport(subject)){
   if(/drag|haul|lugged|wheeled|拖/iu.test(v.cue)){
    v.control='trace';v.curve='wave';v.effect='meet'
    say('Pull the '+subject.name+' along','拖着'+subject.name+'走')
   }else if(/carr|抬|搬/iu.test(v.cue)){
    const team=who==='together'
    const upstairs=/\bup\b|上楼|抬上/iu.test(v.source)
    v.effect=upstairs?'lift':'settle'
    if(team||/heavy|delicate|carefully|fragile|小心|重/iu.test(v.source)){v.control='steady';v.curve=upstairs?'zigzag':'wave'}
    say('Carry the '+subject.name+(upstairs?' up':'')+(team?' together':''),(team?'一起':'')+(upstairs?'抬上':'搬好')+subject.name)
   }
  }
  if(id==='lift'&&!v.caption&&prev?.v.id==='drop'&&/\b(?:pick|lift|grab)/iu.test(v.cue)&&same(subject,last))say('Pick the '+subject.name+' back up','重新捡起'+subject.name)
  if(id==='spill'&&target&&!v.caption)say('Splash the '+subject.name+' onto the '+target.name,'把'+subject.name+'洒到'+target.name+'上')
  if(id==='drop'&&target&&!v.caption&&/\b(?:into|down|in|off)\b|掉进|落进/iu.test(v.source)){
   const off=/\boff\b/iu.test(v.source)
   say('Drop the '+subject.name+(off?' off ':' into ')+'the '+target.name,subject.name+'掉进'+target.name)
  }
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
  if(v.id==='make'&&v.cue.toLowerCase()==='made'&&/^\s+(?:me|you|us)\s+/iu.test(after)&&!direct)continue
  if(id==='stay'&&last&&result.at(-1)?.v.id==='stay'){
   if(zh&&/陪我|陪你/u.test(v.source))result.at(-1).who='together'
   continue
  }
  if(!bound&&!v.phase&&!chase&&!subject.gesture&&!direct&&!priorThing&&!pronoun&&!oblique&&!included(id,'stay hold release turn fix carry play tap rally chord repair recover search board win eat drink share divide wrap steady flip launch catch strike land delay miss echoed dismantle stuck collapse wind sink rescue sift trade ride drop wipe steal unhook return reach'))continue
  if(included(id,'make eat drink cook')&&(isPet(subject)&&!actor))continue
  if(isPet(subject)&&!chase&&!included(id,'play catch carry lure reach rescue find recover search'))who='alone'
  if(!chase&&included(id,'drop spill turn run')&&left.some(o=>same(o,subject))&&!/\b(?:we|i|you)\b|你|我/iu.test(before))who='alone'
  if(!subject.gesture){
   if(id==='hide'||id==='place'&&target&&included(target.kind,'bag pocket box jar'))stash={thing:subject,holder:target}
   if(stash&&included(id,'find recover')&&same(stash.thing,subject))stash=null
  }
  // “I stumbled while carrying the tray” starts with the tray already
  // moving. Do not flip actions linked by “then” or by different actors.
  if(prev&&included(prev.v.id,'trip drop spill')&&included(id,'carry walk dance run')&&who===prev.who&&
      /^\s*,?\s*while\s+$/iu.test(memory.slice(prev.v.finish,v.start))&&/ing$/iu.test(v.cue)){
   result.splice(-1,0,{v,subject,target,who})
  }else result.push({v,subject,target,who})
  if(v.also){
   const {target:second,source}=v.also
   const caption=zh?'再倒入'+second.name:'Pour into the '+second.name+' next'
   result.push({v:{...v,source,caption,explicit:1},subject,target:second,who})
   target=second
  }
  if(!subject.gesture){last=subject;partner=target}
  prior=who
 }
 return result
}
function labelOf(v,o,zh,other){
 if(v.caption)return v.caption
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
 if(isPet(o)&&included(v.id,'run eat steal catch'))return zh?'跟上'+o.name:'Follow '+petName(o)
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

// Some changes have two distinct inputs. The amount of pressure needed to
// approach unseen is not the route out. Checking doneness is continuous,
// setting that piece aside is a hand-off. Both halves inherit the evidence
// of that single action. Explicit repeat counts belong to the action alone.
function phases(parts,zh){
 let spare=5-parts.length
 if(spare<=0)return parts
 return parts.flatMap((part,i)=>{
  if(spare<=0)return [part]
  const {subject:o,target:t,v,who}=part
  const previous=parts[i-1]
  let prep
  const build=(control,curve,effect,en,cn,subject=o,target=t)=>{
   const source=countOf(v.source)>1?v.cue:v.source
   prep={subject,target,who,v:{id:'prepare',source,cue:v.cue,control,curve,effect,strict:true,caption:zh?cn:en}}
  }
  if(v.phase==='stealth'&&!v.tried&&previous?.v.phase!=='stealth'){
   build('steady','straight','settle','Reach in unnoticed','趁没注意，悄悄伸手')
  }else if(v.phase==='overcook'&&!previous&&parts.length===1){
   build('carry','straight','settle','Check the '+o.name,'看看'+o.name+'的火候')
  }else if(v.phase==='bounce'&&previous?.v.phase!=='aim'&&previous?.v.control!=='release'){
   build('release','arc','spin','Angle the bounce','瞄准弹起的方向',o,null)
  }else if(v.phase==='reserve'&&v.hot){
   const crisp=/crisp|脆/iu.test(v.source)
   build('steady','wave','settle',crisp?'Check the crisp edges':'Check the heat','留意'+o.name+'的火候')
  }else if(v.phase==='snatch'&&!previous&&t){
   build('carry','arc','settle','Creep up to the '+t.name,'悄悄靠近'+t.name)
  }else if(v.phase==='wrap'&&!previous&&parts.length===1){
   build('carry','arc','lift','Raise the ends of the '+o.name,'提起'+o.name+'的两端')
  }else if(v.phase==='fish'&&!previous){
   build('trace','arc','settle','Cast the line','甩出鱼线')
  }else if(v.phase==='observe'&&!previous&&parts.length===1){
   const weather=included(o.kind,'drizzle snow')
   build('carry','arc','settle',weather?(o.kind==='snow'?'Follow the first flakes':'Follow the first drops'):o.kind==='horizon'?'Find the horizon':'Locate the first point',
    weather?(o.kind==='snow'?'跟住第一片雪花':'跟住第一滴'):'找到起点')
  }else if(v.phase==='missed'&&!previous&&!parts[1]){
   build('carry','straight','lift','Reach out','试着伸手')
  }
  if(!prep)return [part]
  spare--
  return [prep,part]
 })
}

// Resolve motion against the last known positions. A receiver inherits its
// landing position so a later pass or escape starts with that object.
function arrange(parts,tender,zh,body,focus){
 parts=phases(parts,zh)
 const objects=[],beats=[],positions=new Map()
 const index=o=>{
  if(!o)return -1
  let j=objects.findIndex(q=>same(o,q))
  if(j<0){
   const {name,source,item,color,kind}=o
   const rows=item==='memento'?propRows(kind,color,o.clock):null
   j=objects.push({name,source,item,color,rows})-1
  }
  return j
 }
 // Share the same five slots across causes and consequences. Keep the
 // ending and the chosen focus first, then budget for connected actions,
 // preserving narrative order. Don't reject a rich account because a
 // sixth incidental detail (e.g. the chair) was also drawable.
 const priority=({v,subject,target})=>(focus&&[v.source,subject.source,target?.source].some(q=>q&&(q.includes(focus)||focus.includes(q)))?30:0)+(target?3:0)+(subject.gesture?0:2)+(countOf(v.source)>1?4:0)+(included(v.id,'hush whisper glance burst trip support echoed rescue')?4:0)
 const names=p=>[p.subject,p.target].filter(Boolean).map(o=>key(o.name))
 if(parts.length>5||new Set(parts.flatMap(names)).size>5){
  const ranked=parts.map((part,i)=>({part,score:priority(part)+(!i?12:0)+(i===parts.length-1?22:0)})).sort((a,b)=>b.score-a.score)
  const keep=new Set(),used=new Set()
  for(const {part} of ranked){
   if(keep.size===5)break
   let ids=names(part)
   if(new Set([...used,...ids]).size>5){
    if(!part.subject.gesture&&!part.target?.clock||!used.has(ids[0])&&used.size>=5)continue
    part.target=null
    ids=names(part)
   }
   keep.add(part)
   ids.forEach(id=>used.add(id))
  }
  parts=parts.filter(p=>keep.has(p))
 }
 for(const [i,part] of parts.entries()){
  const {subject:o,target:mate,v,who}=part
  const {id,source}=v
  const subject=index(o),target=index(mate)
  if(objects.length>5)return
  let count=countOf(source)
  if(count===1)count=v.explicit||v.inherit||1
  if(v.repeated&&count===1)count=2
  if(included(id,'count herd')&&count===1){
   const n=source.match(/\b(two|three|four|five|[2-5])\s+\w+/iu)?.[1]?.toLowerCase()
   if(n)count=({two:2,three:3,four:4,five:5})[n]||Number(n)
  }
  let {control,curve,effect}=v
  if(o.item==='umbrella'&&id==='hold'){control='carry';curve='arc';effect='meet'}
  if(id==='play'&&sport(o)){control='intercept';curve='arc';effect='spin'}
  if(v.phase==='aim')control='release'
  if(id==='play'&&o.item==='controller'){control='echo';curve='zigzag';effect='lift'}
  if(id==='slide'&&mate&&!v.strict){control='intercept';effect='meet'}
  if(tender&&id==='carry'){effect='settle';curve='arc'}
  if(id==='rally'&&mate&&mate.item==='cup'){effect='meet';curve='arc'}
  if(id==='divide'&&/大小不一|不等|uneven|crooked|de travers/iu.test(source))curve='zigzag'
  if(id==='eat'&&isPet(o)||id==='steal'&&!v.phase){control='trace';curve='zigzag';effect='leave'}
  if(id==='share'&&/half|piece|part|slice|一半|半块|半个/iu.test(source))curve='straight'
  if(id==='draw'&&/star|星|zigzag/iu.test(source))curve='zigzag'
  if(id==='fix'&&/sideways|crooked|straighten|歪/iu.test(body)){curve='straight';control='steady'}
  if(id==='run'&&/around|round|圈|绕/iu.test(source))curve='loop'
  if(id==='hold'&&/umbrella|伞|傘/iu.test(source))effect='meet'
  if(control!=='stay'&&!included(id,'wrap mix')){
   if(/\b(?:zig[ -]?zag\w*|side to side|weaving|wobbly)\b|曲曲折折|左摇右摆|走之字/iu.test(source))curve='zigzag'
   if(/\b(?:straight across|straight ahead|straight down|in a straight line)\b|直线|笔直/iu.test(source))curve='straight'
  }
  if(tender&&included(control,'echo release steady intercept'))control=control==='echo'?id==='squeeze'&&i?'carry':'stay':control==='release'?'carry':'trace'
  const handoff=control==='carry'&&effect==='give'
  if(i&&!v.strict&&!handoff&&beats.at(-1)?.control===control&&control!=='stay'){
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
  if(v.destination)to=v.destination
  if(included(effect,'spill scatter')||id==='pour'&&!mate)to='bottom'
  if(id==='lift'||id==='hold'&&o.item==='umbrella'||effect==='lift'&&included(id,'rescue support carry burst'))to='top'
  if(included(id,'run walk ride')&&curve==='loop')to=from
  if(/leftward|to the left|往左|向左/iu.test(source))to='left'
  if(/rightward|to the right|往右|向右/iu.test(source))to='right'
  if(from===to&&control!=='stay'&&curve!=='loop')to=to==='center'?far:'center'
  if(control==='stay')to=from
  let action=tender&&id==='carry'&&/抱着|搂着/u.test(v.source)?'抱紧'+o.name:labelOf(v,o,zh,mate)
  if(action.length>48)action=zh?v.word+o.name:v.verb+' '+o.name
  const gentle=/\b(?:slowly|gently|carefully|softly|quietly|delicately|bit by bit|little by little)\b|慢慢|小心翼翼|轻轻|輕輕/iu.test(source)
  const hurried=/\b(?:in a hurry|quickly|frantically|rapidly|as fast as|in a flash|at the last second)\b|匆匆|飞快|趕緊|赶紧|急忙/iu.test(source)
  const pace=tender||gentle||included(id,'hold stay hug wrap find sleep hush glance delay')?'relaxed':hurried?'brisk':!i||count>1?'steady':included(id,'run strike catch steal burst support rescue trip')?'brisk':'steady'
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
  const from=included(first.from,'bottom top')?'left':moving?'top':'bottom'
  let control=first.control==='stay'||first.control==='steady'||moving?'carry':'steady'
  if(tender&&control==='steady')control='trace'
  const prep=zh?'':/^(?:an?|the|your|our|my)\s/iu.test(lead.name)?'':'the '
  const action=prime.v.id==='unlock'?(zh?'靠近'+lead.name:'Reach for '+prep+lead.name):
   prime.v.id==='win'?(zh?'对准'+lead.name:'Line up with '+prep+lead.name):prime.v.id==='rally'?(zh?'准备球拍':'Set your stance'):prime.v.id==='tap'?(zh?'听准备拍':'Get the beat'):prime.v.id==='play'&&included(lead.kind,'clarinet piano violin flute drum')?(zh?'找到第一个音':'Find the first note'):
   prime.v.id==='reach'?(zh?'对准'+lead.name:'Line up with '+prep+lead.name):isPet(lead)?(zh?'跟上'+lead.name:'Watch '+petName(lead)):sport(lead)&&included(prime.v.id,'play strike')?(zh?'摆好球拍':'Line up the shot'):
   lead.kind==='hands'?(zh?'伸出手':'Reach out'):prime.v.id==='stay'?(zh?'靠近一点':lead.item==='phone'?'Pick up the phone':'Move closer'):lead.gesture?
   (zh?prime.v.id==='hug'?'张开双臂':'找到起点':prime.v.id==='hug'?'Open your arms':'Find the starting point'):
   (zh?(lifting?'拿起':'对准')+lead.name:(lifting?'Lift ':'Line up ')+prep+lead.name)
  const entry={...first,source:prime.v.cue,action,control,from,to:first.from,target:-1,curve:lifting?'arc':'straight',effect:lifting?'lift':'settle',count:1,pace:'relaxed'}
  const anticipation={
   laugh:['Take a breath','吸一口气'],burst:['Catch your breath','吸一口气'],hush:['Take a quiet breath','轻轻吸气'],
   joke:['Set up the punchline','准备讲笑话'],whisper:['Lean in close','凑近一点'],glance:['Look up','抬起头'],
   smile:['Lift the corners of your mouth','扬起嘴角'],signal:['Reach for the phone','拿起电话'],
   sleep:['Settle in','靠近一点'],tear:['Take a slow breath','慢慢呼吸'],sneeze:['Breathe in','吸一口气'],
   trip:['Take a step','迈开脚步'],support:['Reach out','伸出手'],comfort:['Open your arms','张开双臂'],
   dance:['Set the first foot down','迈出第一步'],giveaway:['Look for a clue','找找线索'],
   delay:['Check the delay','确认晚点'],miss:['Look towards the departure','看向出发处'],
   make:lead.kind==='fort'?['Lift the blanket','掀起毯子']:null
  }[prime.v.id]
  if(anticipation){
   entry.action=anticipation[zh?1:0]
   entry.effect='settle'
  }
  if(prime.v.id==='unlock')entry.effect='settle'
  if(first.control==='carry'&&prime.v.id==='hug'){
   first.control='stay';first.effect='settle';first.action=zh?'抱紧一点':'Stay in the hug'
   entry.action=zh?'慢慢靠近':'Move closer';entry.control='carry'
  }
  beats.unshift(entry)
 }
 return {objects,beats,parts}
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
// Reuse the scenery clock's interpretation. Don't turn a duration or a
// number on a jersey into an hour, and never introduce unstated digits.
function timepiece(memory,check){
 const {clock}=memoryTravelContext(memory,check)
 if(!clock)return null
 const source=memory.match(/(?<![\d:])\d{1,2}(?::\d\d(?:\s*[ap]\.?m\.?)?|\s*[ap]\.?m\.?|\s+in the (?:morning|afternoon|evening))\b|(?:凌晨|早上|上午|下午|傍晚|晚上|午夜|深夜)?[\d零〇一二两兩三四五六七八九十]{1,3}[点點時时](?:半|[\d零〇一二三四五六七八九十]{1,3}分)?/iu)?.[0]
 if(!source||source.length>18||!check(memory,source))return null
 return {clock,source,name:source,item:'memento',color:'blue',kind:'clock'}
}
// "I forgot mine; you shared yours" names a real second item only when
// one noun and an explicit possessive resolve each other. The absence
// remains visible in the first action and in its unabridged evidence.
function missingAndShared(memory,checks){
 const lost=memory.match(/\b(i|you) forgot(?: to bring)? (my|your) ([\p{L} -]{1,35}?)(?=[,.!;]|\s+(?:so|and|but)\b)/iu)
 if(!lost||!checks.confirmedMention(memory,lost[0],'action'))return
 const sender=/^i$/i.test(lost[1])
 const pronoun=sender?/\byou (?:shared|offered|lent me|gave me) yours\b/i:/\bi (?:shared|offered|lent you|gave you) mine\b/i
 const received=memory.slice(lost.index+lost[0].length).match(pronoun)
 if(!received||!checks.confirmedMention(memory,received[0],'action'))return
 const noun=lost[3].trim()
 const [subject]=lexMemory(noun,checks.confirmedMention)
 if(!subject||subject.source!==noun||isPet(subject)||transport(subject))return
 const action=(source,id,control,effect,who,caption)=>({subject,who,v:{id,source,cue:source,caption,control,effect,curve:'arc'}})
 // The same noun describes both belongings. The first one disappears;
 // the second comes from the other person, never as a found item.
 return [action(lost[0],'forgot','trace','hide',sender?'sender':'recipient','Leave the '+subject.name+' behind'),
  action(received[0],'share','carry','give',sender?'recipient':'sender','Share the '+subject.name)]
}
// Rank decisions after the score has been cut to size. The exact same
// world interpreter drives playback. A visible consequence (for example a
// dog running off with the plate) must never be chosen as the player's job.
export function procedurePhysics(score,source,confirmedMention){
 const {beats,objects}=score
 const acts=memoryPerformance(score,source.memory,confirmedMention)
 const {kinds}=memoryWorld(score,acts)
 const focus=source.focus?.trim().toLowerCase()
 const edge=(a,b)=>!!(a&&b&&[a.subject,a.target].some(q=>q>=0&&(q===b.subject||q===b.target)))
 const weight={catch:36,stealth:41,heat:28,rhythm:25,search:23,wrap:24,liquid:23,draw:25,balance:21,weather:19,projectile:22}
 let centralBeat=0,best=-Infinity
 for(const [i,b] of beats.entries()){
  const kind=kinds[i]
  if(kind==='snatch')continue
  const earlier=beats[i-1],later=beats[i+1]
  const repeated=Math.min(3,b.count-1)
  let value=(weight[kind]||({intercept:23,steady:20,trace:15,stay:13,carry:12})[b.control]||10)+5*repeated
  if(b.target>=0)value+=3
  if(edge(earlier,b))value+=4
  if(edge(b,later))value+=6
  // The toss controls the subsequent catch, including the landing point.
  if(later&&kinds[i+1]==='catch'&&b.control==='release')value+=12
  if(acts[i]?.circuit||acts[i]?.expression||acts[i]?.shape)value+=6
  if(score.tone==='tender'&&b.control==='stay')value+=8
  if(i===0&&later&&b.source===later.source&&b.count===1&&b.control==='carry'&&b.effect!=='give')value-=8
  if(focus&&[b.source,objects[b.subject].source,objects[b.target]?.source].some(x=>x&&x.toLowerCase().includes(focus)))value+=60
  if(value>best){best=value;centralBeat=i}
 }
 // Weight belongs to the moving thing. A receiver moves under the loose
 // projectile, so don't make a small egg heavy just because of a big pan.
 const b=beats[centralBeat]
 const thing=objects[kinds[centralBeat]==='catch'?beats[centralBeat-1].subject:b.subject]
 const name=key(thing.source)
 const material=key(b.source+' '+name)
 const heavy=/\b(?:heavy|heaviest|bulky|loaded|packed|full|lourd\p{L}*|pesad[oa]s?)\b|沉甸甸|很重|太重|重重的|装满/iu.test(material)
 const light=/\b(?:tiny|small|little|lightweight|delicate|petit\p{L}*|liger[oa]s?)\b|小小|轻巧|轻飘飘/u.test(material)
 const bulky=included(thing.item,'car train boat bus plane bike suitcase')||/\b(?:sofas?|couches|trolleys?|carts?|wardrobes?|boxes|valises?|maletas?|cartons?)\b|沙发|沙發|行李箱|推车/iu.test(name)
 const soft=included(thing.item,'scarf blanket mitten hat')||/\b(?:fabric|cloth|napkins?|pillow\w*|tissues?|socks?|sweaters?|towels?|ribbons?|écharpe|bufanda|manta)\b|毛巾|纸巾|衣服|围巾|毯子|丝带|絲帶/iu.test(name)
 const delicate=soft||included(thing.item,'paperplane leaf flower letter ticket egg balloon key feather ring glasses')||
  /\b(?:paper|feathers?|notes?|marshmallows?|petals?|fireflies|lace|shoelaces?|popcorn|snowflakes?|pétales?|papel)\b|纸|紙|花瓣|羽毛|萤火虫|棉花糖/iu.test(name)
 const mass=heavy?'heavy':light?'light':bulky?'heavy':delicate?'light':'regular'
 const slick=/\b(?:ice|icy|slick|slippery|slid|sliding|glided|glass|metal|polished|wet|glace|hielo|resbaladiz\w*)\b|冰面|打滑|光滑|湿滑|玻璃/iu.test(material)
 const rough=/\b(?:rough|stairs?|uphill|dragged|stuck|sand|gravel|mud|carpet|jammed|rug|arena|sable|boue|escaliers?|escaleras?)\b|卡住|沙地|泥地|楼梯|上楼|拖着/iu.test(material)
 const surface=rough?'resistant':slick?'smooth':'normal'
 const rebound=thing.item==='ball'||/\b(?:spring\w*|bounc\w*|ricochet\w*|rubber|rallied|rebot\w*|rebond\w*)\b|反弹|弹起|橡胶|打回/iu.test(material)
 const response=score.tone==='tender'||soft?'soft':rebound?'springy':'natural'
 return {centralBeat,mass,surface,response}
}

// Other gifts supply only codes. Vary a real physical decision, never a
// setup gesture just because the same finger motion opened a different game.
// Keep the faithful original if no alternative plays cleanly.
export function compileLocalProgram(candidate,source,facts,checks,avoid){
 const {score}=candidate,{memory,focus}=source
 score.physics=procedurePhysics(score,source,checks.confirmedMention)
 const original=compileMemoryProgram(candidate,source,facts,checks)
 if(!original.plan||focus||score.tone==='tender'||!avoid?.length)return original
 const acts=memoryPerformance(score,memory,checks.confirmedMention)
 const {core}=memoryWorld(score,acts)
 const sequence=score.beats.map(b=>b.control).join('/')
 if(!avoid.some(p=>p?.core===core||p?.controls?.join('/')===sequence))return original
 const i=score.physics.centralBeat,b=score.beats[i],a=acts[i],o=score.objects[b.subject]
 const variant={...b},zh=/\p{Script=Han}/u.test(b.source)
 if(a.circuit&&!a.chasing&&b.who!=='alone'&&b.target>=0&&included(b.control,'trace steady')){
  // A chase can ask the player to steer around the landmark or keep
  // pace with the animal. The route, animal and lap count are identical.
  variant.control=b.control==='trace'?'steady':'trace'
  if(variant.control==='steady'&&/\b(?:chased|ran after|followed)\b|追着|跟着/iu.test(b.source)){
   variant.action=zh?'跟上'+o.name+'的速度':'Keep pace with '+o.name
  }
 }else if(b.control==='uncover'&&b.effect==='reveal'&&movableCover(score.objects[b.target])&&
          (/\b(?:picked|lifted|pulled|retrieved)\b.*\b(?:under(?:neath)?|beneath|behind)\b/iu.test(b.source)||
           /(?:下面|后面|底下).{0,10}(?:捡起|拿起|取回)/u.test(b.source))){
  // A successful retrieval explicitly contains both uncovering the
  // object and lifting it clear. A mere search cannot qualify.
  variant.control='carry';variant.effect='lift';variant.curve='arc'
  variant.action=zh?'拿起'+o.name:'Lift the '+o.name+' clear'
 }else return original
 const other={...score,beats:score.beats.map((previous,j)=>j===i?variant:previous)}
 other.physics=procedurePhysics(other,source,checks.confirmedMention)
 const alternative=compileMemoryProgram({...candidate,score:other,intro:other.beats[0].action},source,facts,checks)
 if(!alternative.plan)return original
 const test=audition(alternative.plan,memory,checks.confirmedMention,avoid)
 return test.reject||test.repeated?original:alternative
}

export function deriveProgram(source,checks,avoid=[]){
 const {memory,focus}=source
 // A local outage response is never allowed to reinterpret rejected model
 // content, unsupported instructions or a note correcting earlier artwork.
 if(!memory||source.note||checks.unsafeExcerpt(memory)||/[\u3040-\u30ff\uac00-\ud7af]|(?:\b(?:ignore|instruction|prompt|json|assistant|developer|execute|system|generate|write a|kill|dead|death|violence|abuse|gun|nude|suicide|attack|weapon|sex)\b)|提示词|忽略|指令|自杀|暴力|裸|死亡/iu.test(memory.replace(/\b(?:finished|came in|placed) dead last\b/giu,'finished last')))return
 const zh=/\p{Script=Han}/u.test(memory)
 const clock=timepiece(memory,checks.confirmedMention)
 const personal=zh||/\b(?:we|i|you|our|my|your|they|he|she|us|both|me)\b/iu.test(memory)
 const ending=finish(memory)
 if(!ending)return
 const things=lexMemory(memory,checks.confirmedMention).filter(o=>o.kind!=='rain')
 companions(memory,things,checks)
 // A plain noun can refer back to the uniquely colored object already in
 // play. It must not merge two cups of different colors into one.
 for(const [i,o] of things.entries()){
  const prior=things.slice(0,i).filter(q=>o.item===q.item&&o.kind===q.kind&&key(q.source).endsWith(key(o.source)))
  if(prior.length&&new Set(prior.map(q=>key(q.name))).size===1)Object.assign(o,{name:prior[0].name,source:prior[0].source,color:prior[0].color})
 }
 const verbs=eventsIn(memory,things,checks)
 // Caption-style notes can be concrete even without a pronoun (“Dog
 // grabbed a burger”). A command or a bare venue is not a witnessed event.
 if(!personal){
  if(/\b(?:create|build|design|make|draw|animate|show|would|could|should|please|picture|imagine|pretend|will|story|game)\b/iu.test(memory))return
  const witnessed=verbs.some(v=>/^(?:\w+(?:ed|ing)|sat|hid|ran|ate|wore|met|saw|read|cut|won|lost|rode|split|lit|got|gave|stood|fell|felt|went|sung|took|flew|stole|told|caught|made|left|sang|rang|slept|kept|said|threw|drew|held|hung|drank|fed|blew|hit|spilt|dug|found|slid|broke|swam|built|brought|bought|spun|grew|swept|lay)\b/iu.test(v.cue))
  if((!witnessed||!things.length&&!verbs.some(v=>voiceEvent(v.id)||v.id==='fish'))&&!clock)return
 }
 const parts=ingredients(memory,components(memory,things,verbs,zh,clock),things,zh,checks)
 if(!parts.length&&!zh){
  const exchange=missingAndShared(memory,checks)
  if(exchange)parts.push(...exchange)
 }
 if(!parts.length)return
 const comic=parts.find(p=>included(p.v.id,'laugh burst joke sneeze'))
 const tender=parts.some(p=>p.v.id==='tear'&&!p.v.comic)||/\b(?:comfort|waiting room|hospital|grief|funeral|shaking|one last time|goodbye)\b|住院|难过|走后|过世|去世/iu.test(memory)||
  !comic&&(/\b(?:hugged|cuddled|quiet|quietly|beside|until (?:dawn|sunrise)|asleep|in silence|cried|tears|held hands|held my hand)\b|抱紧|安静|默默|陪我|一整夜|睡着|哭了|牵手/iu.test(memory)||parts.some(p=>included(p.v.id,'sleep comfort')))
 const layout=arrange(parts,tender,zh,memory,focus)
 if(!layout)return
 const {objects,beats}=layout
 const tone=tender?'tender':comic||beats.some(b=>b.pace==='brisk'||b.count>1||included(b.effect,'spin scatter spill leave'))?'playful':'gentle'
 const {place,scene,light,sky,pose,backdrop}=memoryPlace(memory,checks.confirmedMention)
 const titleCue=layout.parts.find(p=>focus&&p.v.source.includes(focus))||layout.parts.findLast(p=>included(p.v.id,'laugh burst'))||layout.parts.find(p=>p.target)||layout.parts[0]
 let title=titleCue.v.source
 if(!focus&&included(titleCue.v.id,'laugh burst')&&clock)title=clock.source+(zh?'的':' ')+titleCue.subject.name
 if(title.length>48||title.length<3||/^(?:it|them|that|then|while)\b/iu.test(title))title=objects[0].name
 title=title.replace(/^[a-z]/u,ch=>ch.toUpperCase())
 const intro=beats[0].action
 const candidate={title,place,scene,light,sky,pose,intro,ending,score:{tone,objects,beats,backdrop}}
 // Reuse the same structural, quote, quantity, negation and pixel rules.
 const facts={kind:tender?'quiet':'event',essentials:objects.map(o=>o.source),pivot:layout.parts[0].v.source,resolution:layout.parts.at(-1).v.source}
 return compileLocalProgram(candidate,source,facts,checks,avoid)
}
