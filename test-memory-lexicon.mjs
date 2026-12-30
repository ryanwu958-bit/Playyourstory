// Synthetic noun phrases and counterexamples, run with node test-memory-lexicon.mjs.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {storySchema,confirmedMention} from './scene-design.mjs'
import {lexMemory} from './memory-lexicon.mjs'
import {propRows} from './memory-pixel-props.mjs'

const {item,color}=storySchema().properties
const drawn=o=>o.kind||o.item
function sightings(memory){
 const hits=lexMemory(memory,confirmedMention)
 let prev=-1
 for(const o of hits){
  assert.equal(memory.slice(o.start,o.end),o.source)
  assert.ok(o.start>prev&&o.start<o.end)
  prev=o.start
  assert.ok(o.source.length<=48&&o.name.length&&o.name.length<=18,o.name)
  assert.ok(item.enum.includes(o.item),o.item)
  assert.ok(color.enum.includes(o.color),o.color)
  assert.equal(o.item==='memento',Boolean(o.kind))
 }
 return hits
}

// Pair each spelling with a key instead of depending on schema enum order.
const native=`
 frog green-frog 青蛙 青蛙
 cookie cookies 饼干 餅乾
 fries french-fries 薯条 薯條
 ball soccer-ball 球 球
 star shooting-star 星星 星星
 bear teddy-bears 小熊 小熊
 flower flowers 花 花
 ring wedding-ring 戒指 戒指
 heart hearts 爱心 愛心
 cup coffee-mug 杯子 杯子
 book books 书 書
 cat kittens 猫 貓
 dog puppies 狗 狗
 icecream ice-cream 冰淇淋 冰淇淋
 strawberry strawberries 草莓 草莓
 ticket tickets 车票 車票
 gift gifts 礼物 禮物
 key keys 钥匙 鑰匙
 camera cameras 相机 相機
 letter love-letter 信封 信封
 umbrella umbrellas 雨伞 雨傘
 scarf scarves 围巾 圍巾
 cake cakes 蛋糕 蛋糕
 pizza pizzas 披萨 披薩
 boba bubble-tea 珍珠奶茶 珍珠奶茶
 shell seashells 贝壳 貝殼
 phone smartphones 手机 手機
 shoes sneakers 鞋 鞋
 chocolate chocolates 巧克力 巧克力
 glasses spectacles 眼镜 眼鏡
 watch wristwatch 手表 手錶
 donut doughnuts 甜甜圈 甜甜圈
 sandwich sandwiches 三明治 三明治
 burger hamburgers 汉堡 漢堡
 popcorn pop-corn 爆米花 爆米花
 candy candies 糖果 糖果
 macaron macarons 马卡龙 馬卡龍
 croissant croissants 牛角包 牛角包
 noodles ramen 面条 麵條
 coffee latte 咖啡 咖啡
 bottle bottles 水瓶 水瓶
 paperplane paper-airplane 纸飞机 紙飛機
 bike bicycles 自行车 自行車
 lantern lanterns 灯笼 燈籠
 suitcase suitcases 行李箱 行李箱
 backpack backpacks 背包 背包
 guitar guitars 吉他 吉他
 headphones earphones 耳机 耳機
 controller game-controller 手柄 手柄
 racket racquets 球拍 球拍
 kite kites 风筝 風箏
 leaf leaves 叶子 葉子
 cactus cacti 仙人掌 仙人掌
 blanket blankets 毯子 毯子
 balloon balloons 气球 氣球
 pancake pancakes 煎饼 煎餅
 bread bread 面包 麵包
 smoothie smoothies 奶昔 奶昔
 lemonade lemonade 柠檬水 檸檬水
 waffle waffles 华夫饼 鬆餅
 chicken chicken-wings 鸡腿 雞腿
 steak steaks 牛排 牛排
 corn corn 玉米 玉米
 hotdog hot-dog 热狗 熱狗
 shrimp prawns 虾 蝦
 skewer skewers 烤串 烤串
 train subway 火车 火車
 plane airplane 飞机 飛機
 car taxi 汽车 汽車
 bus buses 公交车 公車
 boat ferries 船 船
 pine pine-tree 松树 松樹
 snowman snowmen 雪人 雪人
 lighthouse lighthouses 灯塔 燈塔
 tower towers 铁塔 鐵塔
 skate skates 冰鞋 冰鞋
 dumpling dumplings 饺子 餃子
 bun buns 包子 包子
 tart egg-tart 蛋挞 蛋撻
 egg eggs 鸡蛋 雞蛋
 sushi sushi 寿司 壽司
 fish fish 鱼 魚
 hat hats 帽子 帽子
 mitten mittens 手套 手套
 candle candles 蜡烛 蠟燭
 moon moonlight 月亮 月亮
 map maps 地图 地圖
`
const custom=`
 plate plate 盘子
 bowl bowl 碗
 pan pan 平底锅
 spatula spatula 锅铲
 crown crown 王冠
 clothespin clothespin 衣夹
 sofa sofa 沙发
 clarinet clarinet 单簧管
 bench bench 长椅
 drum drum 鼓
 whistle whistle 哨子
 hatcap baseball-cap 棒球帽
 cakepiece cake-slice 蛋糕切片
 trophy trophy 奖杯
 coin coin 硬币
 balloonheart heart-balloon 心形气球
 clasp clasp 搭扣
 hug hug 拥抱
 musicnote music-note 音符
 ripple ripple 涟漪
 wave wave 海浪
 footsteps footsteps 脚印
 speech speech 笑声
 backpackzip backpack-zipper 背包拉链
 candlelight candlelight 烛光
 photo photo 照片
 glassesframe glasses-frame 眼镜框
 paperstar paper-star 纸星星
 suitcasehandle suitcase-handle 行李箱把手
 trainwindow train-window 火车窗
 sock sock 袜子
 kitehandle kite-handle 风筝线
 hands hands-in-hand 手牵手
 rabbit rabbit 兔子
 rain rain 雨
 pencil pencil 铅笔
 pillow pillow 枕头
 table table 桌子
 chair chair 椅子
 tree tree 树
 rock rock 石头
 sweater sweater 毛衣
 lamb lamb 小羊
 gate gate 校门
 piano piano 钢琴
 violin violin 小提琴
 flute flute 长笛
 jellyfish jellyfish 水母
 traindoor train-door 火车门
 shuttlecock shuttlecock 羽毛球
 case guitar-case 吉他盒
 instrumentcase clarinet-case 单簧管盒
`
const rows=s=>s.trim().split('\n').map(line=>line.trim().split(' '))
function literal(word,key){
 const memory='🌷 I held the '+word+'.'
 const hits=sightings(memory)
 assert.deepEqual(hits.map(o=>[o.source,drawn(o)]),[[word,key]],word)
 assert.deepEqual(lexMemory(memory),hits,'Optional checker for '+word)
}
test('each native drawing has English variants, simplified and traditional forms',()=>{
 const entries=rows(native)
 assert.deepEqual(entries.map(r=>r[0]).sort(),item.enum.filter(n=>n!=='memento').sort())
 for(const [key,...words] of entries)for(const word of [key,...words])literal(word,key)
})
test('every listed memento has a real 12 by 12 drawing in the requested hue',()=>{
 for(const [kind,...words] of rows(custom)){
  for(const word of words)literal(word,kind)
  for(const hue of color.enum){
   const art=propRows(kind,hue)
   assert.equal(art?.length,12,kind)
   assert.ok(art.every(line=>/^[.0-9A-F]{12}$/u.test(line)),kind)
   const ink=art.join('').replace(/[.0]/gu,'')
   assert.ok(new Set(ink).size>=3&&ink.length>=18&&ink.length<=126,kind)
  }
 }
})
test('only concrete occurrences survive, including the same noun later affirmed',()=>{
 const cases=[
  ['No cookies and no tea. We ate cookies, but not the chocolate.', 'cookie'],
  ["You never dropped your glasses. I dropped my glasses instead.",'glasses'],
  ["The train was canceled, so we took the bus instead.",'bus'],
  ["The train wasn’t running so we rode our bikes to the lighthouse, with my scarf tied to the handlebars.",'bike lighthouse scarf'],
  ["We planned to ride the train but took the plane.",'plane'],
  ["I almost stepped on a pineapple. We never saw any pine trees.",''],
  ["The phone-free weekend with no popcorn, corn or chocolate.",''],
  ["We left out the strawberries, chocolate and egg.",''],
  ["We skipped coffee, then shared two coffees together.",'coffee'],
  ["At the coffee shop we had no coffee, but the croissant was amazing.",'croissant'],
  ["I forgot to bring my scarf. I slipped the umbrella into your backpack.",'umbrella backpack'],
  ["We forgot our hats but picked up our blue hats.",'hat'],
  ["We couldn't stop laughing at the cat.",'cat'],
  ["We couldn't catch the ball. You couldn't grab the red cup.",'ball cup'],
  ["We tried to catch the ball but never did.",'ball'],
  ["I dropped the corn, then flipped the yellow corn twice.",'corn corn'],
  ["No corn, never had corn.",''],
  ["You almost lost the ring then slid the ring back on.",'ring'],
  ["If you had a mug, I'd pass you the coffee.",''],
  ["We talked about baking bread. You actually baked cookies.",'cookie'],
  ["We grilled shrimp, not chicken wings, and picked up our dog.",'shrimp dog'],
  ["I picked up a key, a cookie, a mug and my watch.",'key cookie cup watch'],
  ["We shared a little red and a blue cup.",'cup'],
  ["We swapped red and blue cups.",'cup cup'],
  ["I handed the little red cup to you. You handed the blue coffee cup back to me.",'cup cup'],
  ["We sat at the coffee table for hot chocolate and cookies.",'table cup cookie'],
  ["I slid my glasses into the box and dropped my glass of lemonade.",'glasses box cup lemonade'],
  ["You filled both glasses with lemonade. We carefully clinked our glasses.",'cup lemonade cup'],
  ["We filled the green glass and blue glass with lemonade", 'cup cup lemonade'],
  ["We poured coffee into our glasses then put my glasses back on.",'coffee cup glasses'],
  ["A stack of train tickets, a hot dog, a stuffed dog, french fries, a chicken sandwich and two paper airplanes.",'ticket hotdog dog fries sandwich paperplane'],
  ["I wore my red rose dress and jumped over a stone.",'rock'],
  ["We shared that last chocolate chip cookie.",'cookie'],
  ["We shared a strawberry ice cream cone and a banana smoothie.",'icecream smoothie'],
  ["My heart broke when I heard your story.",''],
  ["I was the star of the show, you were the key to success.",''],
  ["I gave you a heart-shaped balloon. You folded a paper star. We collected rocks.",'balloonheart paperstar rock'],
  ["The subway station was closed. Instead we took a taxi.",'car'],
  ["We were at the bus stop and counted stars.",'star'],
  ["I picked up the green tennis ball and bounced it from racket to racket.",'ball racket racket'],
  ["On court three you returned my squash serve off the side wall and the ball landed in my open backpack.",'racket ball backpack'],
  ["I missed my tennis shot and you laughed.",'ball'],
  ["We watched some tennis from the squash court.",''],
  ["We played table tennis while you ate a hot dog.",'ball hotdog'],
  ["After the sports lesson we played badminton together.",'shuttlecock'],
  ["I passed you the badminton racket. You picked up the birdie.",'racket shuttlecock'],
  ["We fixed the latch on your guitar case before playing the violin.",'clasp case violin'],
  ["The dog ran off with your socks and my shoes.",'dog sock shoes'],
  ["We stayed in and made squash soup. You sang off-key.",'soup'],
  ["We didn't book the hotel. I watched the sunset. We couldn't bear to leave.",''],
  ["I watch you ring the bell, train for a race, and bear with me.",'bell'],
  ["We had a ball while we sang off key.",''],
  ["We ate our waffles like a bear eating a fish.",'waffle'],
  ["I booked a movie and saw a movie star.",''],
  ["I watched our phone ring.",'phone'],
  ["I swept the fallen leaves from your green bike.",'leaf bike'],
  ["I lost the match. You picked up the orange squash ball from under a bench.",'ball bench'],
  ["The bus leaves before dawn.",'bus'],
  ["We took a photo of the red umbrella and listened to the rain.",'photo umbrella rain'],
  ["We sat on a stone bench beside the yellow lighthouse.",'bench lighthouse'],
  ["No stars or hearts or gifts, just the umbrella.",'umbrella'],
  ['我们没有吃蛋糕，吃的是草莓煎饼。','pancake'],
  ['我没带雨伞，但你把蓝色的雨伞递给我。','umbrella'],
  ['我没吃了蛋糕而是和你吃了汉堡。','burger'],
  ['我们不是去打网球，而是捡起了球拍。','racket'],
  ['上次火车取消了，我们改坐公交车。','bus'],
  ['你我同撑一把红色的伞，一起听着窗外的雨声。','umbrella rain'],
  ['我不小心碰掉了蓝色杯子，你又拿来一只红色的杯子。','cup cup'],
  ['热狗和狗，纸飞机和飞机，气球和球。','hotdog dog paperplane plane balloon ball'],
  ['在花园里玩了很久，捡到一张纸条。','letter'],
  ['我们花了五分钟看烟花，后来又看了雪花。',''],
  ['你陪我在车站等火车，后来坐上了地铁。','train train'],
  ['我们没打羽毛球，就吃了两张草莓煎饼。','pancake'],
  ['你打了一局羽毛球，又和我玩了乒乓球。','shuttlecock ball'],
  ['我忘了带红色围巾，后来又跑回去拿了围巾。','scarf'],
  ['你抱起小狗，把它放到蓝色沙发上。','dog sofa'],
  ['我不小心摔坏了蓝色的咖啡杯。你捡起了红色的咖啡杯。','cup cup'],
  ['我在下雨天给你带了雨伞。','umbrella'],
  ['一口吃掉了一个热狗，喝了一杯珍珠奶茶。','hotdog boba'],
  ['我把绿色气球放在绿椅子上。','balloon chair'],
  ['我的书包里有一本红色的书和一把小蓝伞。','backpack book umbrella'],
  ['站台上我把火车票塞进了红色行李箱，结果你找到了我的手机。','ticket suitcase phone'],
  ['我拿着火车票，你还给我蓝色小熊，后来我赢到黄色气球。','ticket bear balloon'],
  ['我最想念的还是我们一起度过的那个晚上。',''],
  ['我们去书店买了一本书，后来在咖啡店点了两杯咖啡。','book coffee'],
  ['我给你拍了张照片，你递给我红围巾。','photo scarf'],
  ['我送给你一副红眼镜，后来眼镜框坏了。','glasses glassesframe'],
  ['你在沙发旁给我拉小提琴，我来弹钢琴。','sofa violin piano']
 ]
 for(const [memory,expected] of cases){
  assert.equal(sightings(memory).map(drawn).join(' '),expected,memory)
 }
})

test('colors bind to the nearby object, including shared plural nouns',()=>{
 const cases=[
  ['I gave you the old bright red paper cup, then the deep blue cup.',[['red paper cup','red'],['deep blue cup','blue']]],
  ['I picked up the red, green, yellow and blue cups.',[['red cups','red'],['green cups','green'],['yellow cups','yellow'],['blue cups','blue']]],
  ['I lost my green scarf under the purple folding chair.',[['green scarf','green'],['purple chair','purple']]],
  ['I served a chocolate chip cookie on the old blue ceramic plate.',[['chocolate cookie','brown'],['blue ceramic plate','blue']]],
  ['We placed a golden heart next to the silver star.',[['golden heart','yellow'],['silver star','white']]],
  ['Our red velvet cake went next to the green tea.',[['red velvet cake','red'],['green tea','green']]],
  ['你递给我粉红色的小熊，然后我抱着浅绿色的毛绒小兔子。',[['粉红色的小熊','pink'],['浅绿色的毛绒小兔子','green']]],
  ['我把相機忘在藍色長椅上了。你幫我找回了相機。',[['相機','blue'],['藍色長椅','blue'],['相機','blue']]],
  ['你递给我红色和蓝色的杯子。',[['红杯子','red'],['蓝色的杯子','blue']]],
  ['我抱着橘猫，一只绿色青蛙趴在黄色的雨伞上。',[['橘猫','orange'],['绿色青蛙','green'],['黄色的雨伞','yellow']]]
 ]
 for(const [memory,expected] of cases){
  assert.deepEqual(sightings(memory).map(o=>[o.name,o.color]),expected,memory)
 }
})
test('each repeated occurrence uses the original UTF-16 offsets and exact case',()=>{
 const memory='💛 We bought no roses. You gave me Roses. We brought no roses. We picked roses.'
 const hits=sightings(memory)
 assert.deepEqual(hits.map(o=>o.start),[memory.indexOf('Roses'),memory.lastIndexOf('roses')])
 assert.deepEqual(hits.map(o=>o.source),['Roses','roses'])
 const mixed='我拿着blue cup吃crêpes，没吃冰淇淋。'
 assert.deepEqual(sightings(mixed).map(o=>o.source),['blue cup','crêpes'])
 assert.deepEqual(sightings('caté écat cat\u0301 ３cat cat_2 concatenate'),[])
 assert.deepEqual(lexMemory(memory,()=>false),[])
 for(const bad of [null,undefined,{},[],42,'','   '])assert.deepEqual(lexMemory(bad),[])
})
