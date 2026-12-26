// Original evaluation set. Keep this side of the test out of prompts and browser bundles.
// "I" identifies the sender throughout. "You" identifies the gift recipient.
const rows = []
function pair(number, topic, locale, axis, a, b) {
  for (const [index, [memory, plan, seen]] of [a, b].entries()) {
    const pair = String(number).padStart(2, '0')
    rows.push({ id: pair + (index ? 'b' : 'a'), pair, topic, locale, axis, memory, plan, seen })
  }
}

// An absent person, a sleeping pet, and an object mentioned in passing must not take over.
pair(1, 'intent', 'en', 'action',
  ['At the cookout, Biscuit snatched a chicken wing off the blue plate. You ran after our dog twice around the folding chair and fell down laughing.',
    {action:['journey','chase','orbit'], item:'chicken'}, {lead:'dog', laps:2, landmark:'chair', end:'laugh'}],
  ['At the cookout, Biscuit slept under the folding chair. You split a chicken wing on the blue plate and pushed the bigger half to me.',
    {action:'share', item:'chicken', 'sharing.kind':'larger', 'sharing.who':'sender'}, {dog:'asleep', plate:'blue', end:'sender-gets-more'}])

pair(2, 'count', 'zh', 'seen.laps',
  ['小狗叼走红围巾，我追着它绕石凳跑了两圈，最后我们都笑了。',
    {action:['journey','chase','orbit'], item:'scarf', color:'red'}, {lead:'dog', laps:2, landmark:'bench', end:'laugh'}],
  ['小狗叼走红围巾，我追着它绕石凳跑了四圈，最后我们都笑了。',
    {action:['journey','chase','orbit'], item:'scarf', color:'red'}, {lead:'dog', laps:4, landmark:'bench', end:'laugh'}])

pair(3, 'role', 'en', 'actor',
  ['The cat slept on my lap at breakfast. Our dog Pepper stole the waffle from your plate.',
    {action:'guard', item:'waffle', actor:'dog', 'illustration.culprit.outcome':'stole'}, {thief:'dog', end:'stole'}],
  ['The dog slept on my lap at breakfast. Our cat Pepper stole the waffle from your plate.',
    {action:'guard', item:'waffle', actor:'cat', 'illustration.culprit.outcome':'stole'}, {thief:'cat', end:'stole'}])

pair(4, 'negation', 'es', 'illustration.culprit.outcome',
  ['En el patio, la gata Lima intentó robar la última galleta. Tapaste el plato a tiempo y no se la llevó.',
    {action:'guard', item:'cookie', actor:'cat', 'illustration.culprit.outcome':'missed'}, {end:'prevented'}],
  ['En el patio, la gata Lima intentó robar la última galleta. Tapaste el plato demasiado tarde y se la llevó.',
    {action:'guard', item:'cookie', actor:'cat', 'illustration.culprit.outcome':'stole'}, {end:'stole'}])

pair(5, 'role', 'en', 'sharing.who',
  ['After rehearsal, I hid the last chocolate croissant in a paper bag and saved it for you.',
    {action:'share', item:'croissant', 'sharing.kind':'save', 'sharing.who':'recipient'}, {end:'recipient-keeps-whole'}],
  ['After rehearsal, you hid the last chocolate croissant in a paper bag and saved it for me.',
    {action:'share', item:'croissant', 'sharing.kind':'save', 'sharing.who':'sender'}, {end:'sender-keeps-whole'}])

pair(6, 'role', 'fr', 'sharing.who',
  ['Dans le train, j’ai coupé notre sandwich de travers et je t’ai donné la plus grosse part.',
    {action:'share', item:'sandwich', 'sharing.kind':'larger', 'sharing.who':'recipient'}, {setting:'train', end:'recipient-gets-more'}],
  ['Dans le train, tu as coupé notre sandwich de travers et tu m’as donné la plus grosse part.',
    {action:'share', item:'sandwich', 'sharing.kind':'larger', 'sharing.who':'sender'}, {setting:'train', end:'sender-gets-more'}])

pair(7, 'intent', 'zh', 'sharing.kind',
  ['你在海边把最后一片披萨切成了一样大的两份，我们一人一份。',
    {action:'share', item:'pizza', 'sharing.kind':'equal', 'sharing.who':'both'}, {setting:'beach', end:'equal'}],
  ['你在海边把最后一片披萨切成了大小不一的两份，把大块留给了我。',
    {action:'share', item:'pizza', 'sharing.kind':'larger', 'sharing.who':'sender'}, {setting:'beach', end:'sender-gets-more'}])

pair(8, 'role', 'en', 'recovery.helper',
  ['I dropped my green key on the platform. You picked it up for me just before the doors closed.',
    {action:'recover', item:'key', color:'green', 'recovery.helper':'recipient', 'recovery.cause':'drop'}, {helper:'recipient', end:'key-returned'}],
  ['You dropped your green key on the platform. I picked it up for you just before the doors closed.',
    {action:'recover', item:'key', color:'green', 'recovery.helper':'sender', 'recovery.cause':'drop'}, {helper:'sender', end:'key-returned'}])

pair(9, 'role', 'zh', 'recovery.helper',
  ['我把相机忘在蓝色长椅上了。你跑回去帮我找回了相机。',
    {action:'recover', item:'camera', 'recovery.helper':'recipient'}, {helper:'recipient', end:'camera-returned'}],
  ['我把相机忘在蓝色长椅上了。我们俩一起跑回去找回了相机。',
    {action:'recover', item:'camera', 'recovery.helper':'together'}, {helper:'together', end:'camera-returned'}])

pair(10, 'object', 'en', 'item',
  ['I had a ticket in one hand and my glasses in the other. I dropped the ticket. You picked it up.',
    {action:'recover', item:'ticket', 'recovery.helper':'recipient'}, {returned:'ticket', end:'returned'}],
  ['I had a ticket in one hand and my glasses in the other. I dropped the glasses. You picked them up.',
    {action:'recover', item:'glasses', 'recovery.helper':'recipient'}, {returned:'glasses', end:'returned'}])

pair(11, 'intent', 'en', 'action',
  ['On the tide line, we searched for the ring for hours, lifting one shell after another. We never found it.',
    {action:['find','maze'], item:'ring'}, {setting:'beach', end:'still-missing'}],
  ['On the tide line, I dropped the ring. You picked it up from under a shell and slipped it back into my palm.',
    {action:'recover', item:'ring', 'recovery.helper':'recipient'}, {setting:'beach', end:'returned'}])

pair(12, 'negation', 'en', 'scene',
  ['The summer trip on our calendar was Paris, but we never went. We split the last macaron equally at home on the sofa.',
    {action:'share', item:'macaron', scene:['home','homefire','bedroom','readingroom'], 'sharing.kind':'equal'}, {setting:'home', end:'equal'}],
  ['The summer trip on our calendar was Paris, and we went. We split the last macaron equally under the Eiffel Tower.',
    {action:'share', item:'macaron', scene:'paris', 'sharing.kind':'equal'}, {setting:'paris', end:'equal'}])

pair(13, 'specificity', 'en', 'id',
  ['Wearing our matching socks, we rallied with two orange rackets on the squash court until the ball hit the tin.',
    {action:['rally','catalog:114'], id:114, item:['ball','racket']}, {surface:'front-wall', end:'tin'}],
  ['Wearing our matching socks, we rallied with two orange rackets on the tennis court until the ball hit the net.',
    {action:['rally','catalog:4'], id:4, item:['ball','racket']}, {surface:'tennis-net', end:'net'}])

pair(14, 'intent', 'en', 'action',
  ['In the common room we used the orange ping-pong ball to play table tennis. You returned my serve left-handed.',
    {action:['rally','catalog:108'], id:108, item:['ball','racket']}, {surface:'table-net', end:'left-return'}],
  ['In the common room we used the orange ping-pong ball to play a trick shot game. You bounced it into a green cup.',
    {action:'aim', item:'ball', color:'orange'}, {target:'green-cup', end:'in-cup'}])

pair(15, 'specificity', 'zh', 'id',
  ['体育馆关门前，我们又打了一局羽毛球，你的最后一球擦网了。',
    {action:['rally','catalog:4'], id:4}, {projectile:'shuttlecock', end:'net'}],
  ['体育馆关门前，我们又打了一局乒乓球，你的最后一球擦网了。',
    {action:['rally','catalog:108'], id:108}, {projectile:'ping-pong-ball', end:'net'}])

pair(16, 'ambiguity', 'en', 'action',
  ['I lost the squash match on court three. All I remember is trying to return your last serve with my old glasses on.',
    {action:['rally','catalog:114'], id:114}, {setting:'squash-court', end:'sender-lost'}],
  ['I lost my glasses on squash court three. All I remember is searching for them after your last serve.',
    {action:['find','recover'], item:'glasses'}, {setting:'squash-court', target:'glasses'}])

pair(17, 'intent', 'en', 'action',
  ['After band practice, the clasp on your guitar case broke. We put the two pieces back together on the studio floor.',
    {action:['repair','sequence'], item:['guitar','memento']}, {target:'case-clasp', end:'repaired'}],
  ['After band practice, we sat on the studio floor next to your guitar case and played our little duet.',
    {action:['rhythm','beat','echo','catalog:55','catalog:51'], item:'guitar'}, {instrument:'guitar', end:'duet'}])

pair(18, 'intent', 'es', 'action',
  ['En la cocina preparaste café con leche y miel. Todavía me acuerdo de cómo lo mezclabas.',
    {action:['kitchen','pour','catalog:70'], item:['cup','coffee']}, {ingredients:['milk','honey'], end:'mixed'}],
  ['En la cocina se me cayó el café con leche y miel. Todavía me acuerdo de cómo limpiaste mi manga.',
    {action:['recover','mishap'], item:['cup','coffee']}, {target:'sleeve', end:'wiped'}])

pair(19, 'outcome', 'en', 'kitchen.decoration.texture',
  ['The pancake I flipped was round, but I left it on too long. We ate that burnt pancake anyway.',
    {action:'kitchen', item:'pancake', 'kitchen.method':'flip', 'kitchen.decoration.texture':'burnt'}, {end:'burnt'}],
  ['The pancake I flipped folded over. We ate that wonky pancake anyway. It wasn’t burnt.',
    {action:'kitchen', item:'pancake', 'kitchen.method':'flip', 'kitchen.decoration.texture':'wonky'}, {end:'wonky'}])

pair(20, 'negation', 'en', 'ingredients',
  ['In the dorm kitchen, we baked cookies with flour, egg and chocolate. We left out the strawberries.',
    {action:'kitchen', item:'cookie', ingredients:{include:['flour','egg','chocolate'],exclude:['strawberry']}}, {end:'chocolate-cookies'}],
  ['In the dorm kitchen, we baked cookies with flour, egg and strawberries. We left out the chocolate.',
    {action:'kitchen', item:'cookie', ingredients:{include:['flour','egg','strawberry'],exclude:['chocolate']}}, {end:'strawberry-cookies'}])

pair(21, 'negation', 'zh', 'ingredients',
  ['我和你用牛奶、茶和珍珠做奶茶，没加蜂蜜。',
    {action:'kitchen', item:['boba','cup'], ingredients:{include:['milk','tea','pearl'],exclude:['honey']}}, {end:'pearl-tea'}],
  ['我和你用牛奶、茶和蜂蜜做奶茶，没加珍珠。',
    {action:'kitchen', item:['boba','cup'], ingredients:{include:['milk','tea','honey'],exclude:['pearl']}}, {end:'honey-tea'}])

pair(22, 'object', 'en', 'seen.burnt',
  ['The first time we used that tiny grill, you burnt the corn. The chicken was perfect.',
    {action:['catalog:130','grill','simmer'], item:['corn','chicken']}, {burnt:'corn', intact:'chicken'}],
  ['The first time we used that tiny grill, you burnt the chicken. The corn was perfect.',
    {action:['catalog:130','grill','simmer'], item:['corn','chicken']}, {burnt:'chicken', intact:'corn'}])

pair(23, 'intent', 'zh', 'action',
  ['天台烧烤，狗狗在桌子底下睡觉。你教我给烤虾翻面。',
    {action:['catalog:130','grill','simmer'], item:'shrimp'}, {setting:'rooftop', dog:'asleep', end:'turned'}],
  ['天台烧烤，你正在给烤虾翻面。桌子底下的狗狗偷走了最后一只虾。',
    {action:'guard', actor:'dog', item:'shrimp', 'illustration.culprit.outcome':'stole'}, {setting:'rooftop', thief:'dog', end:'stole'}])

pair(24, 'negation', 'en', 'journey.travel',
  ['The last train wasn’t running so we rode our bikes to the lighthouse, with my scarf tied to the handlebars.',
    {action:['journey','drive'], 'journey.travel':'bike'}, {transport:'bicycle', end:'lighthouse'}],
  ['Our bike tires were flat so we took the last train to the lighthouse, with my scarf tied to my suitcase.',
    {action:'journey', 'journey.travel':'train'}, {transport:'train', end:'lighthouse'}])

pair(25, 'outcome', 'zh', 'seen.end',
  ['我们拉着红行李箱追末班车。差了一步，没赶上。',
    {action:['journey','dash'], item:['suitcase','train','bus']}, {prop:'red-suitcase', end:'missed'}],
  ['我们拉着红行李箱追末班车。差点没赶上，但还是上了车。',
    {action:['journey','dash'], item:['suitcase','train','bus']}, {prop:'red-suitcase', end:'boarded'}])

pair(26, 'count', 'en', 'seen.laps',
  ['Our cat Boots stole the red scarf. I chased Boots around the oak tree three times, then we sat down.',
    {action:['journey','chase','orbit'], item:'scarf', color:'red'}, {lead:'cat', laps:3, landmark:'tree', end:'sit'}],
  ['Our cat Boots stole the red scarf. I chased Boots around the oak tree five times, then we sat down.',
    {action:['journey','chase','orbit'], item:'scarf', color:'red'}, {lead:'cat', laps:5, landmark:'tree', end:'sit'}])

pair(27, 'binding', 'en', 'color',
  ['The arcade photo shows my purple sweater next to the yellow rabbit you won for me in the claw machine.',
    {action:'claw', item:'memento', color:'yellow'}, {prize:'rabbit', end:'won-yellow'}],
  ['The arcade photo shows my yellow sweater next to the purple rabbit you won for me in the claw machine.',
    {action:'claw', item:'memento', color:'purple'}, {prize:'rabbit', end:'won-purple'}])

pair(28, 'negation', 'zh', 'item',
  ['娃娃机里蓝色小熊旁边有一只绿色青蛙。你想夹的是青蛙，不是小熊，最后终于夹到了。',
    {action:'claw', item:'frog', color:'green'}, {end:'won-frog'}],
  ['娃娃机里蓝色小熊旁边有一只绿色青蛙。你想夹的是小熊，不是青蛙，最后终于夹到了。',
    {action:'claw', item:'bear', color:'blue'}, {end:'won-bear'}])

pair(29, 'intent', 'es', 'action',
  ['En el cine se cayó el cubo de palomitas y las atrapamos en la bufanda antes de que tocaran el suelo.',
    {action:['catch','recover','mishap'], item:'popcorn'}, {setting:'cinema', target:'scarf', end:'caught'}],
  ['En el cine solo quedaba un cubo de palomitas y lo repartimos a partes iguales antes de que empezara la película.',
    {action:'share', item:'popcorn', 'sharing.kind':'equal'}, {setting:'cinema', end:'equal'}])

pair(30, 'role', 'en', 'seen.lead',
  ['At the beach I chased our dog Pepper around the rock twice. You laughed so hard you dropped the blanket.',
    {action:['journey','chase','orbit']}, {lead:'dog', laps:2, landmark:'rock', end:'laugh'}],
  ['At the beach our dog Pepper chased me around the rock twice. You laughed so hard you dropped the blanket.',
    {action:['journey','chase','orbit']}, {lead:'person', laps:2, landmark:'rock', end:'laugh'}])

pair(31, 'intent', 'en', 'action',
  ['On the pier that evening you aimed the old red camera at me. I jumped right as the shutter clicked.',
    {action:['snap','catalog:77','catalog:62'], item:'camera', color:'red'}, {setting:'pier', end:'jump-photo'}],
  ['On the pier that evening the old red camera fell apart. We fitted the loose shutter back in.',
    {action:'repair', item:'camera', color:'red'}, {setting:'pier', end:'repaired'}])

pair(32, 'intent', 'en', 'action',
  ['At the diner our little competition was stacking the pancakes as high as the syrup bottle.',
    {action:'stack', item:'pancake'}, {target:'tower', end:'stacked'}],
  ['At the diner our little competition was flipping the pancakes as high as the syrup bottle.',
    {action:'kitchen', item:'pancake', 'kitchen.method':'flip'}, {target:'pancake', end:'flipped'}])

pair(33, 'tone', 'en', 'action',
  ['In the living room after the recital I cried. You sat beside me in silence until I could breathe again.',
    {action:'vigil'}, {scoring:'none', end:'quiet-company'}],
  ['In the living room after the recital I danced. You joined me and we spun until we were both dizzy.',
    {action:['dance','catalog:186']}, {end:'spin-together'}])

pair(34, 'tone', 'zh', 'action',
  ['外婆走后，我抱着她的旧围巾坐在床边。你没有说话，一直陪我坐到天亮。',
    {action:'vigil', item:'scarf'}, {grandmother:'absent', scoring:'none', end:'quiet-company'}],
  ['外婆来访时，我抱着她的旧围巾坐在床边。你跟着外婆教的节拍敲鼓，我来模仿。',
    {action:['echo','rhythm','beat','catalog:52']}, {instrument:'drum', end:'repeat-rhythm'}])

pair(35, 'intent', 'fr', 'action',
  ['Sur le balcon on arrosait les trois pots de basilic avant le petit déjeuner. Tu versais l’eau lentement.',
    {action:['tend','catalog:167','catalog:86']}, {plant:'basil', pots:3, end:'watered'}],
  ['Sur le balcon on photographiait les trois pots de basilic avant le petit déjeuner. Tu attendais que la lumière change.',
    {action:['snap','catalog:77','catalog:62']}, {plant:'basil', pots:3, end:'photo'}])

pair(36, 'binding', 'en', 'kitchen.decoration.motif',
  ['We baked a little cake in a round pan. You drew a moon on it with chocolate icing, next to the star on the plate.',
    {action:'kitchen', item:'cake', 'kitchen.decoration.motif':'moon'}, {cake:'moon', plate:'star'}],
  ['We baked a little cake in a round pan. You drew a star on it with chocolate icing, next to the moon on the plate.',
    {action:'kitchen', item:'cake', 'kitchen.decoration.motif':'star'}, {cake:'star', plate:'moon'}])

pair(37, 'count', 'en', 'seen.targets',
  ['At the aquarium, our game was to get all three jellyfish in the frame before taking one photo.',
    {action:['snap','catalog:77','catalog:89']}, {subject:'jellyfish', targets:3, exposures:1}],
  ['At the aquarium, our game was to get all five jellyfish in the frame before taking one photo.',
    {action:['snap','catalog:77','catalog:89']}, {subject:'jellyfish', targets:5, exposures:1}])

pair(38, 'ambiguity', 'en', 'action',
  ['We spent Sunday rounding up the lambs on your aunt’s farm. I walked behind them and you held the gate.',
    {action:['herd','catalog:88']}, {animal:'sheep', end:'through-gate'}],
  ['We spent Sunday counting lambs on your aunt’s farm. I snapped their photos through the gate while you held the camera steady.',
    {action:['snap','catalog:77','catalog:89']}, {animal:'sheep', end:'photo'}])

pair(39, 'order', 'en', 'steps',
  ['In our rainy scavenger hunt I had to find the blue umbrella first, then carry the yellow letter to the clock tower.',
    {action:'sequence', steps:['umbrella:blue:collect','letter:yellow:guide']}, {first:'umbrella', end:'deliver-letter'}],
  ['In our rainy scavenger hunt I had to find the yellow letter first, then carry the blue umbrella to the clock tower.',
    {action:'sequence', steps:['letter:yellow:collect','umbrella:blue:guide']}, {first:'letter', end:'deliver-umbrella'}])

pair(40, 'order', 'zh', 'steps',
  ['我们的闯关游戏有两步。先修好红色手表，再把绿色气球送到桥边。',
    {action:'sequence', steps:['watch:red:mend','balloon:green:guide']}, {first:'watch', end:'deliver-balloon'}],
  ['我们的闯关游戏有两步。先把绿色气球送到桥边，再修好红色手表。',
    {action:'sequence', steps:['balloon:green:guide','watch:red:mend']}, {first:'balloon', end:'repair-watch'}])

pair(41, 'count', 'zh', 'seen.rhythm',
  ['隔着宿舍的墙，你敲两下，停一下，再敲三下，我照着敲了一遍。这就是我们的晚安。',
    {action:['echo','beat','rhythm','catalog:190']}, {rhythm:'2-3', end:'repeated'}],
  ['隔着宿舍的墙，你敲三下，停一下，再敲两下，我照着敲了一遍。这就是我们的晚安。',
    {action:['echo','beat','rhythm','catalog:190']}, {rhythm:'3-2', end:'repeated'}])

pair(42, 'specificity', 'en', 'seen.instrument',
  ['Before the school concert, you played a short phrase on the clarinet and I echoed it perfectly.',
    {action:['echo','rhythm','beat','catalog:51','catalog:55']}, {instrument:'clarinet', end:'echoed'}],
  ['Before the school concert, you played a short phrase on the guitar and I echoed it perfectly.',
    {action:['echo','rhythm','beat','catalog:51','catalog:55']}, {instrument:'guitar', end:'echoed'}])

pair(43, 'negation', 'en', 'action',
  ['We met at the night market. I thought we’d get hotpot, but instead we poured lemonade into each other’s glasses until both were full.',
    {action:['pour','kitchen'], item:['cup','lemonade']}, {liquid:'lemonade', end:'glasses-full'}],
  ['We met at the night market. I thought we’d get lemonade, but instead we cooked shrimp in the bubbling hotpot, fishing them out one by one.',
    {action:'simmer', item:['shrimp','noodles','memento']}, {liquid:'hotpot', end:'shrimp-cooked'}])

pair(44, 'ambiguity', 'es', 'action',
  ['En el lago remamos juntos hasta la boya naranja. Yo llevaba el remo izquierdo y tú el derecho.',
    {action:['row','journey']}, {equipment:'oars', end:'orange-buoy'}],
  ['En el lago nadamos juntos hasta la boya naranja. Dejamos los remos y la barca en la orilla.',
    {action:['dive','catalog:120','catalog:24']}, {equipment:'none', end:'orange-buoy'}])

pair(45, 'binding', 'en', 'seen.landmark',
  ['Our dog Poppy ran off with my sock. You chased her around the yellow chair twice, past the picnic table, then sat down.',
    {action:['journey','chase','orbit']}, {lead:'dog', laps:2, landmark:'chair', end:'sit'}],
  ['Our dog Poppy ran off with my sock. You chased her around the picnic table twice, past the yellow chair, then sat down.',
    {action:['journey','chase','orbit']}, {lead:'dog', laps:2, landmark:'table', end:'sit'}])

pair(46, 'ambiguity', 'en-zh', 'action',
  ['你说 “one more round” 的时候我以为你要打网球，结果你在厨房又摊了一张草莓煎饼。',
    {action:'kitchen', item:'pancake', 'kitchen.method':'flip', ingredients:{include:['strawberry']}}, {setting:'kitchen', end:'pancake'}],
  ['你说 “one more round” 的时候我以为你要再摊一张草莓煎饼，结果你拿起球拍又和我打了一局网球。',
    {action:['rally','catalog:4'], id:4}, {surface:'tennis-net', end:'tennis'}])

// Thin memories should invite a detail instead of inventing the facts.
pair(47, 'clarification', 'en', 'action',
  ['That whole afternoon together was unforgettable.', {action:'ask'}, {end:'question'}],
  ['That whole afternoon together was unforgettable. We took turns trying to catch a fish from the wooden pier.',
    {action:['fish','catalog:85']}, {setting:'pier', end:'fishing'}])

pair(48, 'clarification', 'zh', 'action',
  ['我最想念的还是我们一起度过的那个晚上。', {action:'ask'}, {end:'question'}],
  ['我最想念的还是我们一起度过的那个晚上。我们躲在被子里，等橘猫睡着了才敢笑。',
    {action:'sneak'}, {animal:'cat', end:'laugh-quietly'}])

pair(49, 'clarification', 'fr', 'action',
  ['Je pense souvent à ce beau moment qu’on a passé ensemble.', {action:'ask'}, {end:'question'}],
  ['Je pense souvent à ce beau moment qu’on a passé ensemble. On était perdus dans un labyrinthe de haies et tu cherchais la sortie.',
    {action:'maze'}, {setting:'hedges', end:'search-exit'}])

pair(50, 'clarification', 'es', 'action',
  ['Ese día contigo fue especial y no lo voy a olvidar.', {action:'ask'}, {end:'question'}],
  ['Ese día contigo fue especial y no lo voy a olvidar. Nos turnamos para regar las fresas en tu balcón.',
    {action:['tend','catalog:167','catalog:86']}, {setting:'balcony', end:'watered'}])

export const memories = rows
