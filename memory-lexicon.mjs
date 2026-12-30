// Literal observations only. An entry supplies a drawing, never a game or
// action. Offsets refer to the original UTF-16 string, even around emoji.
const sprites=[
 // Food, drinks and containers
 ['cookie','brown','(?:chocolate chip |chocolate |sugar |gingerbread |fortune |oatmeal )?cookies?|biscuits?|brownies?','(?:巧克力|黄油|黃油|姜味|薑味)?(?:曲奇(?:饼干|餅乾)?|饼干|餅乾)'],
 ['fries','yellow','(?:french |sweet potato |curly )?fries|french fry|potato chips','炸?薯[条條]|薯片'],
 ['icecream','pink','(?:strawberry |chocolate |vanilla |mint |mango )?(?:ice ?creams?(?: cones?)?|gelatos?|sundaes?|soft serve|frozen yogurts?)','(?:草莓|巧克力|香草|芒果)?(?:冰淇淋|冰激凌|雪糕|冰[淇激]凌|甜筒)'],
 ['strawberry','red','strawberr(?:y|ies)','草莓'],
 ['cake','pink','(?:birthday |wedding |sponge |chocolate |strawberry |carrot |red velvet |coffee |lemon )?(?:cakes?|cupcakes?|cheesecakes?)','(?:生日|草莓|芝士|巧克力|奶油|纸杯|紙杯|婚礼|婚禮)?蛋糕'],
 ['pizza','orange','(?:cheese |pepperoni |pineapple |chicken )?pizzas?','(?:芝士|奶酪|菠萝|菠蘿|鸡肉|雞肉)?(?:比[萨薩]|披[萨薩])'],
 ['boba','brown','(?:brown sugar |taro |strawberry )?(?:boba(?: milk)?(?: teas?)?|bubble teas?|pearl milk teas?|milk teas?)','(?:黑糖|芋[圆圓]|草莓)?(?:珍珠奶茶|波霸奶茶|珍奶|奶茶)'],
 ['chocolate','brown','(?:dark |milk )?chocolates?(?: bars?)?','(?:牛奶|黑|白)?巧克力'],
 ['donut','pink','(?:glazed |chocolate |sprinkle )?do(?:ugh)?nuts?','(?:巧克力)?甜甜圈|多[纳納]圈'],
 ['sandwich','brown','(?:chicken |egg |steak |tuna |fish |ham |cheese |grilled cheese )?sandwich(?:es)?|grilled cheese','(?:[鸡雞]肉|[鸡雞]蛋|金[枪槍][鱼魚]|芝士)?(?:三明治|三文治)'],
 ['burger','brown','(?:chicken |fish |veggie |cheese ?|ham|beef |double )?burgers?','(?:[鸡雞]肉|牛肉|炸[鸡雞]|芝士)?[汉漢]堡(?:包)?'],
 ['popcorn','yellow','(?:buttered |caramel )?pop ?corn','(?:焦糖|奶油)?爆米花'],
 ['candy','red','cand(?:y|ies)|sweets|bonbons?|toffees?','糖果|奶糖|硬糖|水果糖'],
 ['macaron','pink','(?:chocolate |raspberry |strawberry )?macarons?','[马馬]卡[龙龍]'],
 ['croissant','brown','(?:chocolate |butter |almond )?croissants?|pains? au chocolat','(?:巧克力|[黄黃]油)?(?:羊角包|牛角包|可[颂頌])'],
 ['noodles','yellow','(?:instant |rice |beef |chicken |egg |fish |shrimp |fried |soba |spicy )?noodles?|ramen|spaghetti|udon|vermicelli|pasta|lo mein|chow mein','(?:牛肉|[鸡雞]蛋|[鸡雞]肉|[鱼魚]|[虾蝦]仁)?(?:[面麵][条條]|拉[面麵]|炒[面麵]|意[面麵]|泡[面麵]|方便[面麵]|乌冬[面麵]|烏冬[面麵])|牛肉[面麵]'],
 ['coffee','brown','(?:iced |hot |cold brew |drip )?(?:coffees?|lattes?|espressos?|cappuccinos?|americanos?|mochas?)|cold brew','(?:冰|[热熱]|黑)?(?:咖啡|拿[铁鐵]|美式咖啡|卡布奇[诺諾])'],
 ['cup','blue','(?:coffee |tea |travel |camping |sippy |paper |measuring |plastic |ceramic |glass |enamel |porcelain |tin |hot chocolate |espresso )?(?:cups?|mugs?)|teacups?|tumblers?|(?:iced |hot |green |black |jasmine )?tea|cocoa|hot chocolate|(?:drinking |wine |juice )glass(?:es)?|glass','(?:咖啡|奶茶|茶|玻璃|[纸紙]|保[温溫]|塑料|陶瓷|水|酒|[马馬]克|搪瓷)杯(?:子)?|杯子|杯[盏盞]|(?<!一|两|兩|三|四|五|半|几|幾)杯(?![赛賽])|(?:[绿綠红紅]|[热熱]|冰|茉莉花|[乌烏][龙龍])茶|茶(?![几店馆館园園壶壺桌叶葉杯])'],
 ['bottle','blue','(?:water |glass |milk |syrup |soda |juice |lemonade |plastic |baby |wine |steel )?bottles?|thermos(?:es)?|flasks?','(?:水|奶|[饮飲]料|汽水|酒|塑料|玻璃|保[温溫]|糖[浆漿])瓶(?:子)?|瓶子|水[壶壺]'],
 ['pancake','brown','(?:strawberry |chocolate |blueberry |banana |scallion |syrup )?(?:pancakes?|cr[eê]pes?|flapjacks?)','(?:草莓|香蕉|巧克力|[蓝藍]莓|[鸡雞]蛋)?(?:煎[饼餅]|松[饼餅]|薄[饼餅])'],
 ['bread','brown','(?:garlic |banana |sliced |sourdough )?(?:bread|toast)|baguettes?|loaves|loaf of bread','(?:蒜香|[烤煎]|全[麦麥])?[面麵]包|吐司|法[棍棒]'],
 ['smoothie','pink','(?:fruit |banana |strawberry |mango |chocolate |berry )?(?:smoothies?|milkshakes?)','(?:草莓|芒果|香蕉|巧克力)?(?:奶昔|冰沙|果昔)'],
 ['lemonade','yellow','(?:homemade |iced |fresh )?lemonades?','[柠檸]檬(?:汽水|水|汁)'],
 ['waffle','brown','(?:belgian |chocolate |strawberry |egg )?waffles?','(?:巧克力|草莓|比利[时時])?(?:[华華]夫[饼餅]|格子[饼餅]|鬆餅|[鸡雞]蛋仔)'],
 ['chicken','brown','(?:barbecued |fried |grilled |roast |roasted |bbq |crispy )?(?:chicken(?: (?:wings?|legs?|thighs?|drumsticks?|breasts?|nuggets?))?|chickens|drumsticks?)|buffalo wings?','(?:[炸烤煎]|[红紅][烧燒])?[鸡雞](?:腿|翅(?:膀)?|肉|胸(?:肉)?|[块塊])|(?:炸|烤|[烧燒])[鸡雞]'],
 ['steak','brown','(?:grilled |rib ?eye |beef |sirloin )?steaks?|ribeyes?','(?:烤|煎)?(?:牛排|牛扒)'],
 ['corn','yellow','(?:sweet |grilled |roasted )?corn(?: on the cob)?|corncobs?|maize','(?:烤|煮|甜)?玉米(?:棒)?'],
 ['hotdog','brown','hot ?dogs?','[热熱]狗'],
 ['shrimp','orange','(?:grilled |fried |barbecued )?(?:shrimps?|prawns?)','(?:烤|煎|炸|大|基[围圍]|海)?[虾蝦](?:仁)?'],
 ['skewer','orange','(?:lamb |beef |chicken |shrimp |prawn |vegetable )?(?:skewers?|k[ae]b[ao]bs?)','(?:(?:烤)?(?:羊肉|牛肉|[鸡雞]肉|肉|[虾蝦])|烤)串'],
 ['dumpling','white','(?:soup |fried |pork |steamed |chicken |shrimp )?(?:dumplings?|gyozas?|jiaozi|pot ?stickers?|wontons?|mandu)','(?:水|蒸|煎|[虾蝦]|[锅鍋][贴貼])?[饺餃]子?|[锅鍋][贴貼]|[馄餛][饨飩]|[云雲]吞'],
 ['bun','white','(?:steamed |pork |cinnamon |custard |red bean )?(?:buns?|bao(?:zi)?|mantou)','(?:肉|菜|豆沙|生煎|叉[烧燒])?包子|[馒饅][头頭]|小[笼籠]包|叉[烧燒]包|豆沙包|生煎包'],
 ['tart','yellow','(?:egg |custard |lemon |fruit |strawberry )?(?:tarts?|tartlets?)|past(?:el|[eé]is) de nata|quiches?','(?:葡式)?蛋[挞撻塔]'],
 ['egg','white','(?:boiled |fried |poached |scrambled |chocolate |easter )?eggs?|omelettes?','(?:煮|煎|炒|水煮)?[鸡雞]蛋|荷包蛋|煎蛋|炒蛋|[鸭鴨]蛋|彩蛋'],
 ['sushi','orange','(?:salmon |tuna |shrimp |egg )?(?:sushi(?: rolls?)?|nigiri|sashimi|maki)','(?:三文[鱼魚]|[虾蝦])?[寿壽]司|刺身'],
 ['fish','orange','(?:fried |grilled |tropical |koi )?(?:fish(?:es)?|goldfish|salmon|tuna|trout|carp)|koi|minnows?','(?:三文|金|[烤煎]|[锦錦][鲤鯉]|[鲤鯉]|小)?[鱼魚](?![竿钩鉤])'],
 // Animals, small belongings and keepsakes
 ['frog','green','frogs?|frogg(?:y|ies)|tree frogs?','青蛙|蛙仔|小蛙'],
 ['bear','brown','(?:teddy |polar |panda |grizzly )?bears?|tedd(?:y|ies)|pandas?','(?:泰迪|玩具|北[极極]|[绒絨]毛|布)?熊(?:[猫貓])?(?!孩子)'],
 ['cat','orange','(?:tabby |tuxedo |calico |siamese |ginger |stray |persian )?cats?|kitt(?:y|ies|ens?)|tabb(?:y|ies)|kittens?|calicos?','(?:橘|虎斑|三花|流浪|小花|暹[罗羅])?[猫貓](?:咪|[猫貓])?|咪咪'],
 ['dog','brown','(?:puppy |stray |pet |guide |sheep |sausage )?dogs?|dogg(?:y|ies|os?)|pups?|pupp(?:y|ies)|(?:golden |labrador )?retrievers?|corgis?|beagles?|(?:yorkshire )?terriers?|husk(?:y|ies)|poodles?|labradors?|dachshunds?|chihuahuas?|shiba inus?|pugs?|bulldogs?|german shepherds?','(?:流浪|[导導]盲|大黄|大黃)?狗(?:狗|仔|子)?|(?:柴|幼|牧羊|[导導]盲)?犬|金毛|柯基|哈士奇|柴柴'],
 ['star','yellow','(?:shooting |falling )?stars?','流星|星星|星形|五角星|[繁群]星|星光'],
 ['flower','pink','(?:wild ?|sun|cherry )?flowers?|roses?|tulips?|bouquets?|dais(?:y|ies)|blossoms?|daffodils?|lil(?:y|ies)|peonies|peony|orchids?','(?:向日|太[阳陽]|梅|[樱櫻]|桂|[莲蓮]|[兰蘭]|荷|菊|野|[鲜鮮]|[红紅]|[纸紙]|[礼禮])花|玫瑰(?:花)?|[郁鬱]金香|康乃馨|向日葵|花(?:束|[朵瓣])?|百合(?:花)?'],
 ['ring','yellow','(?:engagement |wedding |promise |diamond )?rings?|wedding bands?','(?:[钻鑽]|婚|[订訂]婚|[结結]婚)?戒指|[钻鑽]戒|婚戒|指[环環]'],
 ['heart','pink','hearts?','[爱愛]心|心形|[红紅]心'],
 ['book','brown','(?:comic |picture |story |cook|note|text|scrap|sketch)books?|books?|novels?|journals?|diar(?:y|ies)|comics?|sketch pads?','[笔筆][记記]本|日[记記]本|[绘繪]本|[课課]本|漫画[书書]|漫畫書|小[说說]|[书書](?:本|籍)?'],
 ['ticket','yellow','(?:(?:parking|movie|cinema|train|plane|bus|concert|flight|ferry|return) )?tickets?(?: stubs?)?|boarding pass(?:es)?|ticket stubs?|receipts?','(?:演唱会|演唱會|火[车車]|汽[车車]|[车車机機船门門]|[飞飛][机機]|[电電]影)?票(?:根)?|登[机機][牌证證]|收[据據]'],
 ['gift','pink','(?:birthday |christmas |wedding )?(?:gift box(?:es)?|gifts?|presents?)|parcels?','(?:生日|圣诞|聖誕)?[礼禮](?:物|盒|品)|包裹'],
 ['key','yellow','(?:house |room |car |door |spare |front door |apartment |hotel |locker )?keys?|key ?cards?','(?:[车車]|房[门門]|[门門]|[备備]用)?[钥鑰]匙|房卡'],
 ['camera','blue','(?:film |instant |digital |disposable |video |toy )?cameras?|polaroids?','(?:拍立得|[胶膠]片|[数數][码碼])?(?:相[机機]|照相[机機]|[摄攝]像[机機])|拍立得'],
 ['letter','white','(?:love |handwritten |paper )?letters?|post ?cards?|envelopes?|(?:birthday |greeting |thank you )cards?|(?:handwritten |paper |sticky |love )notes?|note','信封|明信片|情[书書]|[贺賀]卡|[纸紙][条條]|便[签簽]|[书書]信|(?<=封|寄|[读讀]|[写寫]|收)信'],
 ['umbrella','blue','(?:rain |beach |paper |sun )?(?:umbrellas?|parasols?)','(?:油[纸紙]|[阳陽]|[纸紙]|遮[阳陽]|雨)?[伞傘]'],
 ['scarf','red','(?:wool(?:len|en)? |knitted |silk |winter )?(?:scarves|scarfs?|mufflers?)','(?:羊毛|毛[线線]|[丝絲]|[针針][织織])?[围圍]巾|[丝絲]巾'],
 ['shell','pink','(?:sea ?)?shells?|seashells?|conch(?:es)?','[贝貝][壳殼]|海螺'],
 ['phone','blue','(?:smart ?|cell ?|mobile |i)?phones?|mobiles?|telephones?','手[机機]|[电電][话話]'],
 ['shoes','white','(?:running |tennis |walking |hiking |rain |soccer |dancing )?(?:shoes?|sneakers?|trainers?|boots?)|slippers?|sandals?','(?:[运運][动動]|球|跑|皮|拖|凉|涼|舞)?鞋(?:子)?|雨靴|靴子'],
 ['glasses','blue','(?:eye ?|sun ?|reading )?glasses|spectacles','(?:太[阳陽]|近[视視])?眼[镜鏡]|墨[镜鏡]'],
 ['watch','brown','(?:wrist ?|stop ?|pocket |smart ?)?watch(?:es)?','(?:[怀懷]|手|秒)表|腕[表錶]|手[錶]'],
 ['suitcase','brown','suit ?cases?|baggage|luggage|carry ons?','行李箱|拉杆箱|旅行箱|行李'],
 ['backpack','brown','back ?packs?|rucksacks?|school ?bags?|knapsacks?','(?:双肩|雙肩|登山)?背包|[书書]包|双肩包|雙肩包'],
 ['headphones','purple','head ?phones?|headsets?|ear ?buds?|ear ?phones?','(?:[蓝藍]牙|[头頭]戴式)?耳[机機]'],
 ['controller','purple','(?:game |video game |console )?controllers?|game ?pads?|joysticks?','(?:游[戏戲]|遊戲)?手柄|[摇搖]杆'],
 ['guitar','brown','(?:acoustic |electric |bass |classical )?guitars?','(?:木|[电電]|古典)?吉他'],
 ['blanket','blue','(?:picnic |wool |baby |fleece |quilted )?blankets?|quilts?|duvets?','(?:野餐|羊毛|毛|[绒絨])?毯(?:子)?|(?:棉|花)?被子|棉被'],
 ['hat','red','(?:sun |straw |wool |party |cowboy |winter |santa )?hats?|beanies?|berets?|caps?','(?:草|毛[线線]|太[阳陽]|[圣聖][诞誕]|遮[阳陽])?帽(?:子)?'],
 ['mitten','red','(?:wool |boxing |leather |winter )?(?:mittens?|gloves?)|oven mitts?','(?:毛[线線]|羊毛|皮|拳[击擊])?手套'],
 ['map','brown','(?:treasure |road |paper |city |subway )?maps?','(?:藏[宝寶]|手[绘繪])?地[图圖]|藏[宝寶][图圖]'],
 // Outdoor activity, travel and landmarks
 ['ball','yellow','(?:(?:ping ?pong|table tennis|tennis|cricket|golf|squash|soccer|beach|rubber|pool|bowling|bouncy|pingpong|snow|football|basketball|volleyball|softball|baseball|hockey) )?balls?|basketballs?|footballs?|baseballs?|softballs?|volleyballs?|snowballs?|soccer|futsal|golf|cricket|hoops|table tennis|tennis|ping ?pong','(?:乒乓|[网網]|[篮籃]|排|棒|足|皮|高[尔爾]夫|台|桌|壁|雪|橄[榄欖]|保[龄齡])?球'],
 ['racket','blue','(?:(?:badminton|table tennis|squash|tennis|ping ?pong|pickleball) )?(?:rackets?|racquets?)|(?:ping ?pong|pickleball|table tennis) paddles?|squash|pickleball|racquetball','(?:羽毛|[网網]|乒乓|壁)?球拍|匹克球'],
 ['paperplane','white','(?:folded )?paper ?(?:air|aero)?planes?|paper aircraft','[纸紙][飞飛][机機]'],
 ['bike','green','(?:mountain |road |racing |tandem )?(?:bikes?|bicycles?)|tandems?|tricycles?','自行[车車]|[单單][车車]|[脚腳]踏[车車]'],
 ['lantern','red','(?:paper |sky |floating |chinese )?lanterns?','(?:[纸紙]|[宫宮]|花)?[灯燈][笼籠]|天[灯燈]|孔明[灯燈]|花[灯燈]'],
 ['kite','orange','(?:paper |diamond |dragon )?kites?','[风風][筝箏]|[纸紙][鸢鳶]'],
 ['leaf','green','(?:(?:fallen|maple|autumn|oak|fall) )?(?:leaf|leaves)','(?:[树樹枫楓红紅落竹])[叶葉]|[叶葉]子'],
 ['cactus','green','cact(?:i|us(?:es)?)','仙人掌|仙人球'],
 ['balloon','red','(?:hot air |helium |water |birthday )?balloons?','[热熱氢氫]?[气氣]球'],
 ['train','blue','(?:last |night |bullet |steam |subway |express |commuter |toy |model |high speed )?trains?|subways?|metros?|trams?|locomotives?|streetcars?','(?:末班|最后一班|最後一班|玩具)?(?:火[车車]|列[车車]|高[铁鐵]|地[铁鐵]|[动動][车車]|[轻輕][轨軌]|捷[运運])|末班[车車]'],
 ['plane','white','(?:air ?|aero)?planes?|jets?|aircraft|flights?','[飞飛][机機]|航班|客[机機]'],
 ['car','red','(?:rental |toy |race |police |model |bumper |cable )?cars?|taxis?|cabs?|sedans?|vans?|minivans?|taxicabs?','(?:玩具|小|出租|私家)?汽[车車]|(?:小|出租|[轿轎]|[缆纜]|私家|[赛賽]|碰碰)[车車]|[计計]程[车車]'],
 ['bus','yellow','(?:school |last |tour |city |double decker )?bus(?:es)?|minibus(?:es)?','(?:末班)?(?:公交(?:[车車])?|公共汽[车車]|巴士|校[车車]|大巴(?:[车車])?|公[车車])'],
 ['boat','blue','(?:row ?|sail ?|fishing |paper |speed ?|motor ?|paddle ?|pedal |dragon )?boats?|ferr(?:y|ies)|yachts?|canoes?|kayaks?|ships?','[帆渔漁小游遊轮輪渡龙龍纸紙]?船|游艇|[独獨]木舟|皮[划劃]艇'],
 ['pine','green','(?:pine|fir|spruce|evergreen)(?: trees?)?|christmas trees?','松[树樹]|[圣聖][诞誕][树樹]|杉[树樹]'],
 ['snowman','white','snow ?m[ae]n','雪人'],
 ['lighthouse','white','light ?houses?','[灯燈]塔'],
 ['tower','brown','(?:(?:clock|eiffel|water|bell|watch|observation|radio) )?towers?','埃菲[尔爾][铁鐵]塔|巴黎[铁鐵]塔|[钟鐘]楼|[钟鐘]樓|(?:[钟鐘铁鐵]|[宝寶]|[电電][视視]|[广廣]播|[观觀]景)?塔'],
 ['skate','blue','(?:ice |roller |inline )?skates?|(?:ice|roller|inline) skating','溜冰鞋|冰鞋|冰刀|[轮輪]滑鞋|[旱滑]冰鞋|滑冰|溜冰'],
 ['candle','orange','(?:birthday |scented |wax )?candles?','(?:生日|香[薰熏])?[蜡蠟][烛燭]|[烛燭]火'],
 ['moon','yellow','(?:full |crescent |harvest |new )?moon(?:light)?','月亮|月光|明月|弯月|彎月|[满滿]月|新月']
]

// Additional hand-drawn objects, defined in memory-pixel-props.mjs.
const mementos=[
 ['tray','white','(?:serving |metal |baking |wooden |lunch )?trays?','(?:金属|木|[银銀])?托[盘盤]|餐[盘盤]'],
 ['tongs','white','(?:kitchen |barbecue |grill |bbq )?tongs','[烤烹]肉[夹夾]|食品[夹夾]'],
 ['chopsticks','brown','chop ?sticks?','筷子|[竹木]筷'],
 ['cherry','red','cherr(?:y|ies)','[樱櫻]桃|[车車]厘子'],
 ['pot','blue','(?:cooking |soup |pasta |tea ?|coffee ?|sauce ?|clay )?pots?|kettles?','[汤湯]锅|茶[壶壺]|水[壶壺]|炖[锅鍋]'],
 ['sink','white','(?:kitchen |bathroom )?sinks?','水槽|洗手池|洗碗池'],
 ['apple','red','apples?','(?:[红紅青绿綠])?[苹蘋]果'],
 ['pear','green','pears?','梨子?'],
 ['citrus','yellow','lemons?|(?:lemon|lime|orange) slices?','[柠檸]檬片?|[橙柠]子片'],
 ['marshmallow','white','marshmallows?','棉花糖'],
 ['leash','red','(?:dog |cat |puppy )?(?:leash(?:es)?|leads?)','[牵牽]引[绳繩]|狗[绳繩]'],
 ['line','brown','clothes ?lines?|washing lines?','晾衣[绳繩]'],
 ['lid','white','(?:pan |pot |kettle )?lids?','[锅鍋][盖蓋]|[盖蓋]子'],
 ['chip','brown','chocolate chips?|tortilla chips?','巧克力豆'],
 ['salad','green','(?:garden |fruit |chicken |tuna |green )?salads?','(?:蔬菜|水果)?沙拉'],
 ['breadboard','brown','(?:chopping|cutting|bread) boards?','砧板|菜板'],
 ['grill','brown','(?:charcoal |barbecue |bbq |gas )?grills?|grates?','烤架|[烧燒]烤炉|烤[炉爐]'],
 ['cereal','yellow','cereal box(?:es)?','麦片盒'],
 ['paws','brown','paw(?:s)?','爪子|[猫貓狗]爪'],
 ['pearls','brown','(?:tapioca|boba) pearls?','珍珠(?!奶茶)'],
 ['straw','green','(?:paper |plastic |metal |glass |drinking )?straws?','吸管'],
 ['strap','brown','(?:backpack |shoulder |bag |leather )?straps?','[肩背提][带帶]子?'],
 ['apron','yellow','aprons?','[围圍]裙'],
 ['pocket','blue','(?:back |front |jacket |inner |coat |shirt |jeans )?pockets?','(?:外套|[裤褲]子?)?口袋|衣兜'],
 ['bell','yellow','(?:bike |bicycle |door |door|brass |silver |school |jingle |church )?bells?','(?:自行[车車]|[车門门])?[铃鈴](?:[铛鐺]|[声聲])?'],
 ['chain','white','(?:bike |bicycle )?chains?','(?:自行[车車])?[链鏈][条條]'],
 ['bubbles','blue','(?:soap )?bubbles','泡泡|肥皂泡'],
 ['treat','brown','(?:dog |cat |pet )?treats?','(?:狗狗?|小[猫貓])?零食'],
 ['trolley','blue','(?:luggage |baggage |shopping |grocery )?(?:trolleys?|carts?)','行李[车車]|手推[车車]|[购購]物[车車]'],
 ['wallet','brown','wallets?|purses?','[钱錢]包'],
 ['passport','red','passports?','[护護]照'],
 ['box','brown','(?:moving |cardboard |packing |lunch ?|shoe ?)?box(?:es)?','[纸紙]箱(?:子)?|箱子|盒子|[纸紙]盒|[饭飯]盒'],
 ['tag','yellow','(?:luggage|baggage|bag|suitcase|name|dog|cat) tags?','行李(?:箱)?(?:牌|标签|標籤)|姓名牌|吊牌'],
 ['ribbon','red','(?:silk |satin |gift )?ribbons?','[丝絲][带帶]|[缎緞][带帶]|彩[带帶]'],
 ['elastic','purple','hair (?:ties?|bands?|elastics?)|rubber bands?|scrunchies?','[头頭][绳繩]|[发髮][圈带帶]|橡皮筋'],
 ['basket','brown','(?:laundry |picnic |fruit |wicker |shopping |bike |bicycle )?baskets?','(?:洗衣|野餐|[车車]|水果)?[篮籃]子|野餐[篮籃]|[车車][篮籃]|洗衣[篮籃]'],
 ['bridge','brown','(?:foot|stone |wooden |rope |suspension )?bridges?','(?:小|木|石|吊|索|拱)?[桥橋](?!牌)'],
 ['bag','orange','(?:shopping |grocery |paper |tote |plastic |sports |duff[el]+ |gym |overnight |hand ?)?bags?|groceries','[购購]物袋|袋子|[纸紙]袋|手袋|提包|挎包|手提包|塑料袋'],
 ['shirt','blue','(?:t )?shirts?|blouses?|jackets?|coats?','[衬襯]衫|短袖|外套|大衣'],
 ['napkin','white','(?:paper |cloth )?napkins?|tissues?|(?:kitchen |tea |paper |bath )?towels?|handkerchiefs?','[纸紙]巾|餐巾[纸紙]?|手帕|毛巾|抹布'],
 ['spoon','white','(?:wooden |metal |soup |tea ?|table ?)?spoons?','(?:木|[汤湯])?勺(?:子)?|[汤湯]匙|匙子'],
 ['soup','orange','(?:chicken |tomato |noodle |vegetable )?soups?|broth','(?:[鸡雞]|番茄|蔬菜)?[汤湯](?![勺匙圆圓])'],
 ['magnet','red','(?:fridge |refrigerator )?magnets?','磁[铁鐵]|磁石|冰箱[贴貼]'],
 ['drain','blue','(?:storm |sink |shower )?drains?|grates?','下水道|排水[沟溝]|地漏'],
 ['net','blue','(?:fishing |butterfly |landing |safety )nets?','[渔漁]网|捕[虫蟲]网|[捞撈][网網]|(?<=用)[网網]'],
 ['lace','blue','shoe ?laces?|laces?','鞋[带帶]'],
 ['stairs','brown','stairs?|staircases?|stairwells?','[楼樓]梯|台[阶階]'],
 ['jar','green','(?:glass |mason |jam |cookie )?jars?','玻璃罐|罐子|瓶罐'],
 ['firefly','yellow','firefl(?:y|ies)|lightning bugs?','[萤螢]火[虫蟲]'],
 ['bed','blue','(?:bunk |hospital )?beds?','床(?:上|底|下)?(?![单單头頭垫墊罩])'],
 ['fort','yellow','(?:blanket |pillow |cushion )forts?','毛毯堡[垒壘]|枕[头頭]堡[垒壘]'],
 ['sleeper','blue','shoulders?','肩膀|肩[头頭]'],
 ['puddle','blue','(?:muddy |rain )?puddles?|ice patches?','水坑|水洼|泥坑|冰面'],
 ['water','blue','(?:ice |hot |cold |warm )?water','(?<!下|香|汽|口|泪|海|雨|开|矿泉)水(?!瓶|杯|手|果|下|族|壶|壺|坑|母|面|洼|龙头|车|饺|枪|花|[纹紋])'],
 ['signal','red','busy (?:tones?|signals?)|engaged tones?','忙音|占[线線]'],
 ['voice','green','(?:voice |audio )(?:notes?|memos?|messages?)|voicemails?','[语語]音(?:消息|留言|信息)?'],
 ['wheel','blue','(?:luggage |suitcase |bicycle |bike |car )?wheels?|tires?|tyres?','(?:[车車]|行李箱)?[轮輪]子?|[轮輪]胎'],
 ['door','brown','doorways?|door ?frames?','门口|門口|[门門]框'],
 ['table','brown','kitchen islands?|countertops?|kitchen counters?','厨房岛台|廚房島台|流理[台臺]'],
 ['puddle','blue','patch(?:es)? of ice|icy patches?','冰[层層]'],
 ['suitcasehandle','brown','handles?','提手|(?<=[的门門柜櫃杯抽屉箱])把手|把手(?=[，。！？；,.!?;]|$)'],
 ['wave','blue','river|pond|canal|stream','河里|水里|溪[流水]|池塘'],
 ['hands','white','rock paper scissors','石[头頭]剪刀布|剪刀石[头頭]布'],
 ['door','brown','(?:front |back |side |wooden |apartment |bedroom |garden |hotel room |locker )?doors?','(?:房|家|木|大|前|后|後|卧室|宿舍)[门門]|(?<=[开開锁鎖推])[门門]'],
 ['goose','white','geese|goose|goslings?','(?:一只|那只)?(?:大白|白|大|小)鹅|(?:一隻|那隻)?(?:大白|白|大|小)鵝'],
 ['plate','blue','(?:paper |dinner |ceramic |plastic |porcelain |glass )?(?:plates?|platters?|saucers?)','(?:[纸紙]|瓷|餐|玻璃|塑料)?[盘盤](?:子)?|碟子|餐碟'],
 ['bowl','blue','(?:rice |soup |mixing |ceramic |glass |wooden |porcelain )?bowls?','(?:[饭飯]|汤|湯|瓷|玻璃|大)?碗'],
 ['pan','brown','(?:frying |fry |baking |cake |cast iron |round |sauce ?|nonstick )?pans?|skillets?|woks?','平底[锅鍋]|[煎炒烤铁鐵][锅鍋]|[锅鍋]子'],
 ['spatula','brown','(?:wooden |metal )?spatulas?|turners?','[锅鍋][铲鏟]|[铲鏟]子|刮[铲鏟]'],
 ['crown','yellow','(?:paper |birthday )?crowns?|tiaras?','王冠|皇冠|[纸紙]冠'],
 ['clothespin','brown','clothes ?(?:pegs?|pins?)|laundry clips?','(?:晾|晒|曬)?衣[夹夾](?:子)?|[夹夾]衣[夹夾]'],
 ['sofa','brown','sofas?|couch(?:es)?|loveseats?','沙[发發]'],
 ['clarinet','brown','clarinets?','[单單]簧管|黑管'],
 ['bench','brown','(?:park |wooden |stone |bus stop )?bench(?:es)?','(?:公[园園])?(?:[长長]椅|石凳|[长長]凳|木[长長]椅)'],
 ['drum','red','(?:snare |bass )?drums?|drum ?(?:sets?|kits?)|bongos?','(?:小[军軍]|架子|大|[军軍])?鼓(?![掌励勵气氣起])'],
 ['whistle','yellow','(?:referee )?whistles?','哨子|口哨|哨[声聲]'],
 ['hatcap','red','(?:baseball |base |ball |swim |sports )caps?','(?:棒球|[鸭鴨]舌|泳|球)帽(?:子)?'],
 ['cakepiece','pink','(?:slices?|pieces?) of (?:birthday |chocolate |strawberry )?cake|cake slices?','[块塊片](?:草莓|巧克力|生日)?蛋糕|蛋糕切片'],
 ['trophy','yellow','troph(?:y|ies)','[奖獎][盃杯]'],
 ['coin','yellow','coins?|penn(?:y|ies)|nickels?|dimes?|arcade tokens?','硬[币幣]|金[币幣]|[银銀][币幣]|游[戏戲][币幣]|遊戲幣'],
 ['balloonheart','red','heart(?: shaped)? balloons?','(?:[爱愛]心|心形)[气氣]球'],
 ['clasp','yellow','clasps?|latch(?:es)?|buckles?','搭扣|[锁鎖]扣|卡扣|[钩鉤]扣'],
 ['hug','green','hugs?|embraces?|cuddles?','[拥擁]抱抱?|抱抱'],
 ['musicnote','purple','(?:musical |music |high |low )notes?|melod(?:y|ies)|tunes?|songs?|chords?|duets?|rhythms?|lullab(?:y|ies)|music','音符|旋律|[乐樂]曲|曲子|歌[声聲]|歌曲|和弦|[节節]奏|[节節]拍|音[乐樂]|[摇搖][篮籃]曲|二重奏'],
 ['ripple','blue','ripples?','[涟漣]漪|水[纹紋]'],
 ['wave','blue','(?:ocean |sea |tidal |big )?waves?','(?:海|波|水)浪|浪花'],
 ['footsteps','brown','foot ?(?:steps?|prints?)|shoe ?prints?|paw ?prints?','[脚腳](?:步(?:[声聲])?|印)|足[迹跡]|爪印'],
 ['speech','blue','speech(?:es)?|whispers?|voices?|jokes?|conversations?|laugh(?:s|ter)|giggles?','笑[声聲]|[说說][话話][声聲]|笑[话話]|悄悄[话話]|低[语語]|[谈談][话話]'],
 ['backpackzip','yellow','(?:back ?pack |suitcase |bag )?zippers?|(?:back ?pack |suitcase |bag )zips?','(?:行李箱|背包|[书書]包)?拉[链鏈]'],
 ['candlelight','yellow','candle ?light|candle flames?','[烛燭]光|[蜡蠟][烛燭]的火苗'],
 ['photo','white','(?:arcade |school |family |wedding |instant |group )?(?:photos?|photographs?|selfies?|snapshots?)|photo booth strips?','照片|相片|合影|合照|自拍照|全家福|大[头頭][贴貼]'],
 ['glassesframe','blue','(?:eye ?glasses|glasses|spectacle) frames?|frames? of (?:my|your|our|the) glasses','(?:眼)?[镜鏡]框|眼[镜鏡]架'],
 ['paperstar','yellow','(?:origami |paper |folded )stars?','[纸紙]星星?'],
 ['suitcasehandle','brown','(?:suitcase|luggage|carry on) handles?','行李箱(?:的)?(?:把手|拉杆|提手)'],
 ['trainwindow','blue','(?:train|subway|tram|carriage) windows?','(?:火[车車]|列[车車]|高[铁鐵])(?:的)?(?:[车車])?窗(?:[户戶])?|[车車]窗'],
 ['sock','white','(?:matching |wool |striped )?socks?|stockings?','(?:毛|[运運][动動]|条纹|條紋)?[袜襪](?:子)?'],
 ['kitehandle','brown','kite (?:handles?|strings?|spools?|reels?)','[风風][筝箏](?:[线線][轴軸]?|把手)'],
 ['hands','green','hands? in hand|holding hands|held hands|handholds?','手[牵牽]手|手拉手|[牵牽]手'],
 ['rabbit','white','rabbits?|bunn(?:y|ies)|hares?','兔子|小兔子?|兔兔|白兔子?'],
 ['rain','blue','rain ?drops?|rain(?:fall)?|drizzle|downpours?','(?:毛毛|小|大|暴|[阵陣])?雨(?:[点點]|滴|水|[声聲])?'],
 ['pencil','yellow','(?:colored |coloured |mechanical )?pencils?|crayons?','(?:彩色|自[动動])?[铅鉛][笔筆]|[蜡蠟][笔筆]'],
 ['pillow','white','pillows?|cushions?','枕[头頭]|抱枕|靠[垫墊]'],
 ['table','brown','(?:coffee |kitchen |dining |picnic |wooden |folding )?tables?|desks?','(?:餐|[书書]|野餐|木|折[叠疊])桌(?:子)?|桌子|茶几'],
 ['chair','brown','(?:folding |rocking |wooden |kitchen |plastic |lawn |office )?chairs?|armchairs?|stools?','(?:折[叠疊]|木|塑料|[摇搖]|餐)?椅(?:子)?|凳子'],
 ['tree','green','(?:oak |apple |cherry |maple |willow |palm |blossom |peach |lemon |orange )?trees?|oaks?|willows?|maples?','(?:橡|苹果|蘋果|[樱櫻]花|[枫楓]|柳|棕[榈櫚]|桃|梨|[柠檸]檬|大|小)?[树樹]'],
 ['rock','brown','(?:smooth |flat |round )?(?:rocks?|boulders?|stones?|pebbles?)','石[头頭]|石子|[鹅鵝]卵石|岩石|巨石|礁石'],
 ['sweater','purple','(?:knitted |wool |oversized )?(?:sweaters?|jumpers?|pullovers?|sweatshirts?|hoodies?)','毛衣|[卫衛]衣|[针針][织織]衫'],
 ['lamb','white','lambs?|sheep|ewes?','(?:小|[绵綿])羊羔?|羊羔'],
 ['gate','brown','(?:garden |wooden |farm |school |iron )?gates?','(?:大|校|[铁鐵]|[栅柵][栏欄]|院)[门門]'],
 ['piano','brown','(?:grand |upright )?pianos?','[钢鋼]琴'],
 ['violin','brown','violins?|fiddles?','小提琴'],
 ['flute','white','flutes?','[长長]笛|笛子|竹笛'],
 ['jellyfish','pink','jelly ?fish(?:es)?','水母'],
 ['traindoor','blue','(?:train|subway|tram|carriage) doors?','(?:火[车車]|列[车車]|高[铁鐵])的?[车車]?[门門]'],
 ['shuttlecock','white','(?:badminton )?(?:shuttle ?cocks?|birdies?)|badminton','羽毛球'],
 ['case','brown','(?:electric |acoustic )?guitar cases?','吉他(?:包|盒|箱)'],
 ['instrumentcase','brown','(?:flute|clarinet|instrument) cases?','(?:[单單]簧管|[长長]笛|笛子|[乐樂]器)(?:包|盒|箱)']
]

const dictionary=[...sprites,...mementos].map(([key,color,en,zh],i)=>{
 const sprite=i<sprites.length?{item:key}:{item:'memento',kind:key}
 const english=new RegExp('\\b(?:'+en.replaceAll(' ','[ \\u00a0‐‑-]')+')\\b','gi')
 return {sprite:{...sprite,color},english,chinese:new RegExp(zh,'gu')}
})
// Compile Unicode boundary checks just once, not in every dictionary
// expression on a cold Worker. Chinese and English may touch directly.
const wordBefore=/[\p{Script=Latin}\p{M}\p{N}]$/u
const wordAfter=/^[\p{Script=Latin}\p{M}\p{N}]/u
const shades={
 red:'red|scarlet|crimson|burgundy|maroon|ruby|[红紅]|朱[红紅]|暗[红紅]',
 blue:'blue|navy|azure|turquoise|teal|cyan|aqua|indigo|[蓝藍]|青|[靛天浅淺深湖海][蓝藍]',
 green:'green|emerald|lime|mint|olive|jade|[绿綠]|[浅淺深草墨][绿綠]',
 yellow:'yellow|golden|gold|mustard|lemon yellow|[黄黃]|金[黄黃]?',
 pink:'pink|magenta|blush|rose pink|粉(?:[红紅])?|桃[红紅]',
 purple:'purple|violet|lilac|lavender|plum|mauve|紫',
 orange:'orange|tangerine|ginger|coral|橙|橘',
 brown:'brown|bronze|tan|beige|chestnut|black|dark|charcoal|棕|褐|咖啡色|黑',
 white:'white|silver|gr[ae]y|ivory|cream|pearl|白|[银銀]|灰|米白'
}
// Keep the actual shade in the quote/name, even for synonyms or colors
// that only have an approximate match in the nine-color sprite palette.
const palette=Object.entries(shades).map(([color,names])=>[color,new RegExp('^(?:'+names+')(?:色)?$','iu')])
const hue=Object.values(shades).join('|')
const englishMod='tiny|little|small|big|huge|large|heavy|giant|toy|old|broken|new|striped|fluffy|plush|stuffed|wooden|woolly|plastic|metal|glass|paper|woolen|silk|rubber|mini|round|matching|favorite|favourite|bright|pale|light|deep|pastel|sky|soft|handmade|vintage|painted|crispiest|crispest|crispy|juiciest|juicy|charred|blackened'
const chineseMod='小|大|旧|舊|新|毛[绒絨]|玩具|布|木|[纸紙]|塑料|[条條][纹紋]|[浅淺深淡亮]'
const gap='[ \\u00a0‐‑-]'
const enPrefix=new RegExp('(?<![\\p{Script=Latin}\\p{M}\\p{N}_])(?:(?:'+englishMod+'|'+hue+')'+gap+'{1,3}){1,5}$','iu')
const zhPrefix=new RegExp('(?:(?:'+chineseMod+'|'+hue+')(?:色)?的?){1,5}$','u')
const pairPrefix=new RegExp('(?:\\b('+hue+')(?:,\\s*| +)(?:and |& )?|('+hue+')色?的?[和与與、])$','iu')
const parts=/[ \u00a0‐‑-]+/u
const normalized=s=>s.toLowerCase().replace(/[‘’]/gu,"'")
const dye=word=>palette.find(([,re])=>re.test(word))?.[0]

function shortName(source,noun,tint){
 const label=source.replace(/[ \u00a0]+/gu,' ')
 if(label.length<=18)return label
 // Keep the head noun and its color together. A "chocolate chip cookie"
 // is still a chocolate cookie when the label is only eighteen letters.
 let clean=noun.replace(/\bchocolate[ -]chip[ -]/iu,'chocolate ')
 if(clean.length+(tint?tint.length+1:0)>18)clean=clean.replace(/\bchocolate[ -]/iu,'choc ')
 const chunks=clean.split(parts)
 let name=chunks.pop()
 while(chunks.length&&name.length+chunks.at(-1).length+(tint?tint.length+1:0)+1<=18)name=chunks.pop()+' '+name
 if(tint&&tint.length+name.length<18)name=tint+' '+name
 return name
}
function describe(memory,hit){
 const {start:at,end,word:noun}=hit
 const left=memory.slice(Math.max(0,at-42),at)
 const chinese=/\p{Script=Han}/u.test(noun)
 const raw=(chinese?zhPrefix:enPrefix).exec(left)?.[0]||''
 const start=end-at+raw.length>48?at:at-raw.length
 const source=memory.slice(start,end)
 const modifier=memory.slice(start,at)
 const words=chinese?[modifier.replace(/的$/u,''),...modifier]:modifier.split(parts).reverse()
 const tint=words.find(dye)
 const embedded=/^(?:橘[猫貓]|白兔|[红紅]心|[红紅]花|[红紅][叶葉]|[绿綠红紅]茶)/u.test(noun)?dye(noun[0])
  :/^(?:red velvet|green tea|black tea)\b/iu.test(noun)?dye(noun.split(' ')[0]):null
 const color=dye(tint)||embedded||hit.color
 return {start,end,source,item:hit.item,color,name:shortName(source,noun,tint)}
}

// Ellipsis can share one plural noun across two colors. Return both
// occurrences with distinct, contiguous sources: "red and blue cups" and
// "blue cups". Don't split one two-tone object ("a red and blue scarf").
function sharedNoun(memory,found,noun){
 const zh=/\p{Script=Han}/u.test(noun)
 if(!zh&&!/s$/iu.test(noun))return
 const left=memory.slice(Math.max(0,found.start-36),found.start)
 const pair=pairPrefix.exec(left)
 const mod=found.source.slice(0,-noun.length)
 if(!pair||!(zh?[...mod]:mod.split(parts)).some(dye))return
 if(zh&&/[一这那這][把个個只条條幅张張副]$/u.test(left.slice(0,pair.index)))return
 const tint=pair[1]||pair[2],color=dye(tint)
 const start=found.start-pair[0].length,source=memory.slice(start,found.end)
 if(!color||color===found.color||source.length>48)return
 const name=shortName(tint+(zh?'':' ')+noun,noun,tint)
 return {...found,color,name,start,source}
}

const boundary=/[.!?;。！？；\n]|\b(?:but|then|until|although|except that|yet|instead we|so (?:i|we|you)|and (?:i|we|you|she|he|they))\b|可是|但是?|而是|[后後][来來]|[结結]果|[却卻]|[然最][后後]|其[实實]/u
const rejection=/\b(?:if|unless|didn't|don't|haven't|hadn't|hasn't|wasn't|weren't|isn't|aren't|wouldn't|couldn't|never|not|no|without|neither|nor|instead of|rather than|skipped|avoided|left out|ran out of|except|excluding|cancell?ed|forgot|almost|nearly|want(?:ed)?|wish(?:ed)?|hop(?:ed|ing)|plan(?:ned|ning)? to|supposed to|pretend(?:ed)?|imagin(?:ed|ing)|dream(?:ed|t) of|thought (?:about|we'd|you'd|i'd)|talked about|like (?:an?|the))\b|[没沒]|[并並][非未]|不是|[从從]未|不[要吃喝加放带帶想用去拿玩打做]|[差险險][点點]|假[装裝]|如果|假如|想象|想像|想要|原本|本[来來]|忘[了记記]|取消|以[为為]/u
const exclusionAfter=/^(?:[- ]free\b| +(?:(?:was|were|had been|got|is|are) +)?(?:cancell?ed|called off|postponed|missing|left behind|never came|didn't (?:come|arrive)|wasn't (?:running|there))\b|(?:被|[临臨][时時]|也|都)?(?:取消|[没沒][有来來带帶拿做加放]|忘[带帶]|停[运運]|不[带帶吃喝加放要]))/u
const attempt=/\b(?:couldn't|could not|failed to) (?:catch|grab|hold|reach|save)\b|[没沒](?:有|能)?(?:接住|抓住|拿[稳穩]|[够夠]到)/gu
function affirmative(left,source,right,confirmed){
 if(exclusionAfter.test(right))return false
 const context=left.split(boundary).at(-1)
 const fragments=context.split(/[,，]/u)
 const last=fragments.at(-1)
 // Commas in "no milk, cookies or chocolate" keep negation alive. An
 // independent action after a comma starts a fresh clause.
 const list=/^\s*(?:(?:and|or|nor)\s+)?(?:(?:my|our|your|an?|the|some|any|more)\s+)?$|^(?:以及|或|和|[几幾一两兩三四五个個条條张張只把杯片块塊]*)$/u.test(last)
 const more=/^\s*(?:[a-z]+ ){1,3}(?:or|and|nor)\s+$|^[\p{Script=Han}]{1,5}[或和与與]$/u.test(last)&&!(/\b(?:i|we|you|he|she|they|but|then)\b|你|我|他|她/u.test(last))
 const before=(list||more||/\b(?:if|unless)\b|如果|假如/u.test(context)?context:last)
  .replace(/\b(?:not only|never forgot|couldn't stop|could not stop|wouldn't stop|no matter)\b|忍不住|[从從](?:[没沒]|未)忘[记記]|不小心/gu,' ')
  // The catch can fail while the ball is real. Keep the item, leaving
  // the event's actual outcome to the action checker.
  .replace(attempt,' ')
 if(rejection.test(before))return false
 return !confirmed||confirmed(before+source+right,source)
}

const sports=/^(?:squash|(?:table )?tennis|badminton|soccer|ping[ -]?pong|pickleball|racquetball|futsal|golf|cricket|hoops)$/u
function played(word,left,right){
 const before=left.split(/[.,;!?。！？，；\n]/u).at(-1)
 if(/^ (?:match|field|court|arena|table|net|game|practice|team|stadium|club|class|lesson|camp|fan)s?\b|^[场場台馆館网網队隊拍赛賽衣类類]/u.test(right)){
  if(/\b(?:court|field|arena|table|stadium|net|fan|team|club|camp)\b/u.test(right.trim().split(' ')[0])||/^[场場台馆館网網队隊拍衣类類]/u.test(right))return false
  if(!/\b(?:play(?:ed|ing)?|pract[iy][cs](?:e|ed|ing)|lost|won|rallied)\b|打(?:了|起)?/u.test(before))return false
 }
 if(!sports.test(word))return true
 const action=/\b(?:play(?:ed|ing)?|practi[cs](?:e|ed|ing)|rallied|game of|match of|round of|hit|served|shoot(?:ing)?|shot)\b/u.test(before)
 const contest=/\b(?:lost|won|finished|started)\b/u.test(before)&&/^ (?:game|match|rally|tournament)\b/u.test(right)
 const strike=/^ (?:serve|shot|smash|forehand|backhand|volley|rally|return|pass|swing|lob|kick)s?\b/u.test(right)&&
  /\b(?:returned|returning|missed|practiced|took|blocked|last|hit|saved|caught|my|our|your|first)\b/u.test(before)
 return action||contest||strike
}

function drinkingGlass(word,left,right){
 if(word!=='glasses')return false
 if(/^ (?:back )?on\b/u.test(right)||/\b(?:wore|wearing|put on|cleaned|adjusted|broke|lost|found)\b[^.,;!?]*$/u.test(left))return false
 return /^ (?:of|with|full of) (?:water|wine|soda|tea|coffee|juice|milk|lemonade|beer|cider|boba|ice)\b/u.test(right)||
  /\b(?:clinked|raised|filled|poured|refilled|sipped from|drank from)\b[^,.;!?]{0,52}$/u.test(left)
}

// Reject words acting as verbs, figures of speech and unsupported
// compounds. In particular, "coffee shop" doesn't prove a drink existed.
const compound=/^(?: +(?:flavou?red?|burger|fries|sandwich|costume|mascot|print|pattern|logo|dress|shirt|sign|ice[ -]?cream|tea|soda|pizza|soup|noodles?|candy|cake|milkshake|sauce|juice|case|cover|strap|charm|chain|keychain|shop|store|maker|sticker|shape|shaped|museum|poster|park|factory|video|movie|stand)\b|味|[图圖]案|形[状狀]|[贴貼][纸紙]|[壳殼]|套|挂件|店|[馆館])/u
function literal(key,word,left,right,memory){
 if(/[\p{L}\p{N}]-$/u.test(left)||/^-[\p{L}\p{N}]/u.test(right)||compound.test(right)&&!/^ shaped like\b/u.test(right))return false
 const verb=/\b(?:i|we|you|they|she|he|would|can|must|let's|to|will|could|did|please|go)\s+$/u.test(left)
 switch(key){
  case 'cherry':if(/^ (?:blossoms?|trees?|wood|red|flowers?|picking|pie|soda)\b|^[树樹花]/u.test(right))return false;break
  case 'chain':if(/^chains?$/iu.test(word)&&!/\b(?:bike|bicycle|cycling|gears?|pedals?)\b/iu.test(memory))return false;break
  case 'grill':if(verb||/^ (?:the|some|our|my|more|your|a|it|them)\b/u.test(right))return false;break
  case 'lid':if(/\bpiano\s+$/u.test(left))return false;break
  case 'pot':if(/^(?: (?:pie|plant|pie|luck|sticker)|[盖蓋])/u.test(right)||/\b(?:flower|plant) $/u.test(left))return false;break
  case 'apple':case 'pear':if(/^ (?:pie|juice|cider|crumble|sauce|store|watch|tree|inc|pay|music)\b|^[汁派树樹]/u.test(right))return false;break
  case 'citrus':if(/^ (?:tea|juice|pie|cake|soda|cookie|yellow)\b|^水/u.test(right))return false;break
  case 'leash':if(verb||/^(?:lead|leads)$/u.test(word)&&!/\b(?:dog|cat|puppy|pup|kitten)\b/iu.test(memory))return false;break
  case 'sink':if(verb||/^(?:sink|sinks)$/u.test(word)&&/^ (?:down|in|to|or|below|under|into)\b/u.test(right))return false;break
  case 'pearls':if(!/奶茶|珍奶|波霸|tapioca|boba|bubble tea/iu.test(memory))return false;break
  case 'letter':if(word==='note'&&(verb||/\b(?:musical|high|low|sour|sweet|first|single|whole|final|last|quarter|eighth|piano|guitar|wrong|music|hit a|on that|on a|of) $/u.test(left)||/^ (?:of|on (?:the )?(?:piano|guitar|violin))\b/u.test(right)))return false;break
  case 'straw':if(/^ (?:hat|man|roof)\b/u.test(right)||/\b(?:the last|short|long) $/u.test(left))return false;break
  case 'strap':case 'treat':if(verb)return false;break
  case 'pocket':if(/^ (?:knife|door|watch|book|money|mirror|change)\b/u.test(right))return false;break
  case 'bridge':if(verb||/\b(?:played|playing|nose) $/u.test(left)||/^ (?:of (?:my|your|the) nose|the gap|club|game)\b/u.test(right))return false;break
  case 'basket':if(/\b(?:scored|made|shot|shoot) (?:the |a )?$/u.test(left)||/^ (?:ball|case)\b/u.test(right))return false;break
  case 'bell':if(/^ (?:pepper|bottoms?|curve)\b/u.test(right))return false;break
  case 'gate':if(/^ (?:agent|number|[a-z]?\d+)\b/u.test(right)||/\b(?:airport|boarding|departure|flight) $/u.test(left))return false;break
  case 'suitcasehandle':if(verb)return false;break
  case 'wheel':if(/\b(?:ferris|steering|at the) $/u.test(left)||/^\s+of\b/u.test(right)||word==='轮'&&/[一二三四五这两]$/u.test(left))return false;break
  case 'bag':case 'box':case 'drain':case 'lace':case 'shirt':
   if(verb&&/^(?:bag|box|drain|grate|lace|coat)$/u.test(word)||/^ (?:of (?:sugar|flour|sand|chips|rice)|lunch|office|room|size)\b/u.test(right))return false
   break
  case 'water':if(verb||/^ (?:park|slide|tank|tower|treatment|balloon|gun|color|fountain)\b/u.test(right))return false;break
  case 'sleeper':if(verb||/^ (?:bag|strap|surgery)\b/u.test(right))return false;break
  case 'bed':if(/^ of\b/u.test(right)||/\b(?:flower|river|sea) $/u.test(left))return false;break
  case 'watch':case 'book':case 'train':case 'ring':case 'gift':case 'bear':case 'fish':case 'map':case 'plane':
   if(/^(?:watch(?:es)?|books?|train|rings?|presents?|bears?|fish|map|plane)$/u.test(word)&&
     (verb||/^ (?:my|a|another|an|the|our|your|us|it|them|me|him|her|you|that|through|with me)\b/u.test(right)))return false
   if(key==='watch'&&/\b(?:on|keep|keeping|night|bird)\s+$/u.test(left))return false
   if(key==='book'&&/^(?:[店架柜櫃包桌写寫]| +(?:shelf|club|signing)\b)/u.test(right))return false
   if(key==='train'&&/^(?:[站票]| +(?:station|platform|tracks?|ride|of thought|for a)\b)/u.test(right))return false
   if(key==='plane'&&/^ (?:of|attendant|simulator|risk|mode|school|deck|plan|path|jacket)\b/u.test(right))return false
   if(key==='gift'&&word==='present'&&/\b(?:was|were|is|be|stayed|at)\s+$/u.test(left))return false
   if(key==='ring'&&/\b(?:phone|doorbell|alarm|bell|ears?) $/u.test(left))return false
   break
  case 'ball':case 'racket':case 'shuttlecock':
   if(!played(word,left,right))return false
   if(/^bird(?:y|ie)s?$/u.test(word)&&!/\b(?:badminton|racket|racquet|net|volley|serve|smash)\b/iu.test(memory))return false
   if(word==='球'&&/[地气氣星月全]/u.test(left.at(-1)||''))return false
   if(/\b(?:had|having|have) a $/u.test(left))return false
   break
  case 'flower':
   if(word==='花'&&(/[笑浪烟煙火棉雪樱櫻窗]$/u.test(left)||/^[園园生了费費掉钱錢市店瓶一二三四五六七八九十几幾]/u.test(right)))return false
   if(word==='rose'&&(verb||/^ (?:and|above|up|from|over)\b/u.test(right)))return false
   break
  case 'star':if(/\b(?:movie|rock|pop|sports|tv|film|super|rising|michelin) $/u.test(left)||/^ (?:of|in|sign)\b/u.test(right))return false;break
  case 'heart':
   if(!/\p{Script=Han}/u.test(word)&&(/\b(?:my|our|her|his|your|their|broke|in|lost|from the|at)\s+$/u.test(left)||/^ (?:out|of|broke|beat|beats|dropped|to heart|sank|felt|raced|stopped|skipped)\b/u.test(right)))return false
   break
  case 'key':
   if(/\b(?:off|low|high|minor|major|piano|musical|keyboard) $/u.test(left)||/^ (?:to (?:our|my|your|his|her|their|success|happiness)|moment|part|role|point|ingredient|factor|change|detail|of|thing|decision|reason|player|memory)\b/u.test(right))return false
   break
  case 'cup':
   if(/^(?:cup|cups|glass|glasses)$/u.test(word)&&(/^ of (?:flour|rice|sugar|butter|salt|noodles|chocolate chips)/u.test(right)||/\b(?:world|stanley|measuring) $/u.test(left)))return false
   if(word==='glass'&&/^ (?:door|window|pane|roof|wall|floor|ceiling|frame)\b/u.test(right))return false
   break
  case 'phone':if(/^(?:[亭卡壳殼]| (?:call|booth|number|screen|line|plan|charger)\b)/u.test(right))return false;break
  case 'car':case 'bus':case 'bike':case 'boat':
   if(/^(?: (?:stop|shelter|station|parking|park|ride|lane|seat|race|route|depot|rental|trip)\b|[站牌票道库庫])/u.test(right))return false
   break
  case 'dog':case 'cat':if(/^ (?:food|treat|bed|sitter|toy|hair|collar|leash|bowl|caf[eé]|nap)s?\b|^(?:粮|糧|咪咖啡|窝|窩)/u.test(right))return false;break
  case 'cookie':case 'shoes':
   if(/^(?:boots|biscuit|cookie|brownie)$/u.test(word)&&new RegExp('(?:cat|puppy|kitten|dog|named|called) '+word+'\\b','iu').test(memory)&&
      !/\b(?:the|a|another|that|last|our|my|your|some|this) $/u.test(left))return false
   if(/^(?:biscuit|cookie|brownie|boots)$/u.test(word)&&/^ (?:slept|ran|stole|snatched|wagged|jumped|barked|meowed|chased|followed|hid)\b/u.test(right))return false
   break
  case 'chicken':if(/^ (?:coop|farm|feed|stock|broth|soup|salad)\b/u.test(right))return false;break
  case 'hat':if(/\b(?:bottle|pen|lens) $/u.test(left))return false;break
  case 'tree':if(/^ (?:house|farm)\b/u.test(right)||/family\s+$/u.test(left))return false;break
  case 'rain':if(/^[天季衣伞傘靴后後]|^ (?:coat|boots?|jacket|check)\b/u.test(right))return false;break
  case 'leaf':if(word==='leaves'&&(verb||/\b(?:train|bus|car|plane|flight) $/u.test(left)))return false;break
  case 'bread':if(word==='toast'&&/\b(?:made|make|gave|give|proposed|raised|raise) a $/u.test(left))return false;break
  case 'wave':if(verb||/^ (?:at|to|back|goodbye|hello)\b/u.test(right))return false;break
  case 'rock':if(verb||/^ (?:band|music|concert|climbing|and roll|star)\b/u.test(right))return false;break
  case 'pan':if(verb&&word==='pan')return false;break
  case 'whistle':case 'clasp':case 'hug':if(verb)return false;break
  case 'plate':if(/\b(?:license|number|home) $/u.test(left))return false;break
  case 'table':if(/^ (?:of contents|tennis)\b/u.test(right))return false;break
 }
 return true
}

// Prefer the longest complete noun before checking polarity. Even if
// "hot dog" is excluded, its ending must not reappear as a pet.
export function lexMemory(memory,confirmedMention){
 if(typeof memory!=='string'||!memory.trim())return []
 const hits=[]
 const languages=[]
 if(/[a-z]/iu.test(memory))languages.push('english')
 if(/\p{Script=Han}/u.test(memory))languages.push('chinese')
 for(const language of languages){
  for(const entry of dictionary){
   for(const {index:start,0:word} of memory.matchAll(entry[language])){
    const end=start+word.length
    if(language==='english'&&(wordBefore.test(memory.slice(Math.max(0,start-2),start))||wordAfter.test(memory.slice(end,end+2))))continue
    // A cooking verb belongs to the action in “we grilled chicken”
    // but to the food itself in “my grilled chicken”.
    const cooked=language==='english'&&word.match(/^(?:grilled|fried|roasted|barbecued) /iu)?.[0]
    const split=cooked&&/\b(?:we|you|i|they|he|she|then|both|also|together) $/iu.test(memory.slice(0,start))?cooked.length:0
    const hit={...entry.sprite,start:start+split,end,word:word.slice(split)}
    hits.push({word:hit.word,kind:hit.kind,...describe(memory,hit)})
   }
  }
 }
 hits.sort((a,b)=>a.start-b.start||b.end-a.end||b.word.length-a.word.length)
 const results=[]
 let occupied=0
 for(const {word,kind,...found} of hits){
  const {start,end}=found
  if(start<occupied)continue
  occupied=end
  const left=normalized(memory.slice(Math.max(0,start-140),start))
  const right=normalized(memory.slice(end,end+84))
  const noun=normalized(word)
  if(!literal(kind||found.item,noun,left,right,memory))continue
  if(!affirmative(left,found.source,right,confirmedMention))continue
  if(kind)found.kind=kind
  if(found.item==='glasses'&&drinkingGlass(noun,left,right))found.item='cup'
  const shared=[]
  for(let i=0,prior=found;i<4;i++){
   const pair=sharedNoun(memory,prior,word)
   if(!pair||pair.start<results.at(-1)?.end||!affirmative(left.slice(0,left.length+pair.start-start),pair.source,right,confirmedMention))break
   shared.unshift(pair)
   prior=pair
  }
  results.push(...shared)
  results.push(found)
 }
 return results
}
