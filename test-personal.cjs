// Personalization regression tests. All data here is fictional. The simulation
// drives the same input handlers as live, tutorial and standalone gifts.
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync('dist/pixel-flight.js','utf8')
const noop=()=>{},gradient={addColorStop:noop}
let words=new Set(),tints=new Set(),images=0
const ctx=new Proxy({
 canvas:{width:600,height:360},createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,
 measureText:t=>({width:10*String(t).length}),fillText:t=>words.add(String(t)),drawImage:()=>images++
},{set(o,k,v){if(k==='fillStyle')tints.add(v);o[k]=v;return true},get(o,k){
 return k in o?o[k]:(...args)=>{for(let x of args)if(typeof x==='number')assert(Number.isFinite(x),'Bad coordinate in '+k)}
}})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop})}
const inject='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {games,storyGame,gameAPI,rank,episode,phraseFor,studioRead,esc,frame(t){now=t}};'
const app=new Function('ctx','document','requestAnimationFrame',src.replace('if(payload){\n d=payload;',inject+'if(payload){\n d=payload;')+'\nreturn lantern(null,{})')(ctx,dom,noop)
const stop=(body,id=-1,place='')=>({id,body,feel:-1,place})
const match=(body,stops=[])=>app.rank(stop(body),stops.length,stops).choice
function play(id,body,easy=false,place=''){
 const g=app.storyGame(stop(body,id,place))
 let state={t:0,g,hud:'',wins:0},api=app.gameAPI({easy,say:v=>state.hud=v,win:()=>state.wins++})
 api.showHint=(x,y)=>state.hint=[x,y]
 let game=g.build(api)
 state.draw=(steps=1,dt=1/30)=>{
  for(let i=0;i<steps&&!state.wins;i++){
   state.t+=dt;app.frame(state.t);game.draw(state.t,dt,dt)
  }
  return state
 }
 for(let k of ['tap','up','move','cancel','key'])state[k]=(...args)=>{game[k]?.(...args);return state}
 words.clear();tints.clear()
 return state.draw()
}
for(const g of app.games)assert.equal(match(g.example),g.id,g.title+' example')
const phrases=[
 [89,'At the platform we met a stray orange kitten. You named it Pickles and forgot the last train.'],
 [103,'You held the little yellow umbrella over me. Your right sleeve was soaked.'],
 [80,'We folded the parking ticket into a tiny swan and kept it on the dashboard.'],
 [80,'在车站，你把车票折成纸鹤。'],
 [80,'You made a swan out of a napkin at dinner.'],
 [80,'My heart melted when you turned that old receipt into a boat.'],
 [104,'We were six hours apart and planned every call.'],
 [51,'We learned to play the clarinet after tennis practice.'],
 [120,'The swimming pool frightened me. You taught me how to swim.'],
 [17,'We met at gate C12 and ran through the airport.'],
 [27,'You waited at platform 12 for the last train.'],
 [68,'Every time we baked chocolate chip cookies, we forgot the sugar.'],
 [105,'You sat beside me at the hospital when I was sick.'],
 [64,'When I left, you whispered “stay a little longer.”'],
 [4,'We played badminton instead of tennis.'],
 [108,'We played table tennis after dinner.'],
 [114,'We played squash after drinking our coffee.']
]
for(const [id,body] of phrases)assert.equal(match(body),id,body)
const quiet=[]
for(const body of ['I knew just then.', 'It was only us again.', 'There we were.']){
 const id=match(body,quiet)
 quiet.push(stop(body,id))
}
assert.deepEqual(quiet.map(x=>x.id),[64,57,93])
for(const easy of [false,true]){
 for(const shape of ['swan','boat','heart','crane','flower','butterfly','star']){
  const sim=play(80,'You folded my red train ticket into a '+shape+'.',easy)
  assert.equal(sim.g.look.key,shape)
  assert.equal(sim.g.detail.stock,'train ticket')
  assert.equal(sim.g.look.flavor,'red')
  sim.tap(100,24).up(100,24).tap(448,177).move(344,177).cancel().draw()
  assert.equal(sim.wins,0)
  if(shape==='swan'){
   sim.key('ArrowLeft').key('Enter').draw()
   assert.match(sim.hud,/Different shape/)
   sim.key('ArrowRight').key('Enter').draw()
   assert.match(sim.hud,/Right shape/)
   sim.key(' ').key('Enter').draw(4)
   assert.match(sim.hud,/1 .*6 fit/)
   sim.key('z').draw()
   assert.match(sim.hud,/lifted/)
  }
  // Changing the order of the pieces must always leave a valid completion.
  sim.key('n').draw().tap(539,316).up(539,316).draw()
  assert.match(sim.hud,/gold outline/)
  sim.key('h').draw()
  let placed=0
  for(let j=0;j<45&&!sim.hud.startsWith('One ');j++){
   const [x,y]=sim.hint
   if(x>380){
    if(j%2)sim.tap(489,116).up(489,116)
    else sim.key(' ')
   }else{
    if(placed++%2)sim.tap(x,y).up(x,y)
    else sim.tap(489,116).move(x,y).draw().up(x,y)
    assert.match(sim.hud,/fit |^One /,shape+' placement')
   }
   sim.draw(3)
  }
  assert.equal(placed,shape==='boat'?5:shape==='flower'?7:6)
  assert.equal(sim.draw(54).wins,1,shape+' folded')
 }
 for(const line of ['Can we stay here','One more minute, just one more minute','再等我五分钟','Hurry hurry','Go!']){
  const sim=play(64,'You said “'+line+'” when I turned around.',easy)
  assert.equal(sim.g.title,'That thing you said')
  assert(!words.has('undefined'))
  assert(sim.hint)
  sim.tap(...sim.hint).draw().tap(503,40).draw()
  for(let i=0;i<44&&!sim.wins;i++)sim.tap(...sim.hint).draw(22)
  assert.equal(sim.wins,1,line)
 }
 for(const direction of ['ahead','behind']){
  for(let hours=1;hours<24;hours++){
   const sim=play(104,'Our phone call when I was '+hours+' hours '+direction+'.',easy)
   const gap=(24+(direction==='ahead'?hours:-hours))%12
   for(const [delta,left,right] of sim.g.detail.plans){
    const pair=left.filter(a=>right.includes((a+delta)%12))
    assert.equal(delta,gap)
    assert.equal(pair.length,1,'Unique solution')
    const tap=(i,j)=>sim.tap(157+286*j+92*Math.sin(i*Math.PI/6),171-92*Math.cos(i*Math.PI/6))
    tap(pair[0],0);tap((pair[0]+delta)%12,1)
    sim.draw(32)
   }
   assert.equal(sim.wins,1,hours+' '+direction)
  }
 }
 for(const salt of [true,false]){
  const sim=play(68,salt?'We used salt instead of sugar for our cookies.':'We forgot the sugar in our cookies.',easy)
  assert(words.has('Sugar')&&words.has('Salt'))
  sim.tap(salt?428:201,191).draw(3)
  assert.match(sim.hud,/other jar/)
  sim.tap(salt?201:428,191)
  for(let j=0;j<6;j++){
   const i=[0,2,1,4,3,5][j],at=(j+2.25)/(easy?.78:1)
   sim.draw(Math.ceil(30*(at-sim.t))).tap(183+i%3*137,95+125*Math.floor(i/3)).draw()
  }
  assert.equal(sim.wins,1,'six cookies')
 }
 const cat=play(89,phrases[0][1],easy)
 assert.equal(cat.g.detail.petName,'Pickles')
 assert.equal(cat.g.look.key,'tabby')
 assert(words.has('Pickles'))
 for(let j=0;j<3;j++){
  for(let k=0;k<27;k++)cat.move(295+156*Math.sin(.54*cat.t+j*3),123+53*Math.cos(.85*cat.t+j*5)).draw()
  cat.tap(526,286).draw()
 }
 assert.equal(cat.wins,1)
 const cover=play(103,phrases[1][1],easy)
 assert.equal(cover.g.look.key,'yellow')
 assert(tints.has('#ffdf53'))
 for(let i=1;i<=384&&!cover.wins;i++){
  let t=i/30*(easy?.64:1)
  cover.move(300+141*Math.sin(t*.9)+27*Math.sin(t*1.6)-Math.sin(t*.7)*48,197).draw()
 }
 assert.equal(cover.wins,1)
 const sky=play(93,'What a lovely evening that was.',easy)
 assert(words.has('M')&&words.has('L'))
 for(const [,x,y] of sky.g.demo)sky.tap(x,y).draw()
 assert.equal(sky.wins,1)
}
for(const [id,body,check] of [
 [17,'We met at gate C12 at the airport.','Gate C12'],[27,'We met on platform 7.','Platform 7'],
 [70,'Our barista wrote Faye on the cup.','Faye'],[73,'Your 23rd birthday cake','23'],[192,'We blew out the candles on your 30th birthday.','30'],
 [51,'We played “Winter Sky” on the piano.','Winter Sky'],[57,'That irreversible feeling, one blue button','blue']
]){
 play(id,body);assert(words.has(check),check+' must be visible')
}
const literal=app.storyGame(stop('We played “<b>Blue</b>” on the piano.',51))
assert(!app.esc(literal.title).includes('<b>'))
assert(!literal.look.code.includes('Blue'))
assert.equal(play(89,'An orange cat on the roof.').g.detail.petName,'')
assert.equal(play(103,'We forgot our umbrella.').g.detail.rainColor,'')
console.log('Passed 206 examples, distinct fallback choices, personalized art, both control modes, folds, words, clocks, baking, pet portraits, stars and shelter.')

// Simplified, traditional and mixed-language memories.
const cases=[
 [3,'你在门前扑住那个足球，满头都是草。'],
 [4,'从此周三晚上都要留给羽毛球。'],
 [5,'说好看电影，结果改去打保龄球。'],
 [6,'教官说我的射箭姿势像在晾衣服'],
 [10,'从校门口骑了两个小时的自行车才找到花田。'],
 [12,'你带我第一次攀岩，我只敢爬到第三块。'],
 [13,'記得我們高中在撞球館待到打烊。'],
 [21,'外公把旧报纸做成的风筝线交给了我。'],
 [22,'那次一起坐校车，最后一排就我们俩'],
 [24,'去墾丁浮潛那一天你一直拉著我的手'],
 [26,'困在电梯里唱了一小时。'],
 [27,'从深圳坐高铁到北京看你。'],
 [32,'我们在森林里搭帐篷，可算是搭成了'],
 [42,'与奶奶下了三局国际象棋'],
 [51,'你的小手在鋼琴上彈出生日歌。'],
 [52,'乐队排练时你在旁边敲鼓'],
 [55,'我的第一把吉他还贴着你的小贴纸'],
 [56,'周日去旧货店淘了一张黑胶唱片'],
 [61,'那天把行李箱忘在路边，急得我一直哭'],
 [63,'我们一起去电影院看了第二遍'],
 [68,'週末你帶我烤薑餅和曲奇。'],
 [69,'两个人点了一整张披萨，还想再来一个'],
 [70,'第一杯拿铁的奶泡画得像一只羊'],
 [72,'走到冰激凌摊位你就挪不动步了'],
 [75,'你陪我吃了整整三小时火锅'],
 [77,'过年那天我们第一次拍全家福'],
 [78,'去陶藝教室捏了一對大耳朵杯子。'],
 [80,'把课本最后那页折成了一只纸鹤'],
 [82,'陪我看了二十分钟烟花'],
 [84,'外带两杯珍珠奶茶，第二杯半糖'],
 [87,'你每个礼拜都给猫咪洗澡，还教它握手'],
 [90,'牽著妹妹去海邊撿貝殼'],
 [93,'我们躺在屋顶数星星。'],
 [102,'我抱着小猫在厨房睡着了'],
 [103,'沒帶雨衣，你把雨傘往我這邊移了半寸。'],
 [104,'每次视频通话，你都故意讲冷笑话'],
 [105,'小时候发烧，爸爸整晚在旁边照顾我。'],
 [108,'咱们在宿舍楼下打乒乓球，球全滚进了草坪。'],
 [114,'打壁球把眼镜撞飞了'],
 [120,'后来你终于学会蛙泳，游得比我快'],
 [122,'下课了还在走廊跟你跳绳'],
 [126,'阿姨教我们捏水饺，每个都像铃铛。'],
 [128,'在日本吃的乌冬，烫得直跺脚'],
 [130,'你给我留了一串沙爹'],
 [134,'遊園會時你把便當分了一半給我。'],
 [136,'手链上还挂着你送给我的月亮。'],
 [140,'第一次织围巾，只能给玩偶戴。'],
 [145,'我們都懷念福建麵攤隔壁的炒粿條。'],
 [150,'下班后就去美术馆看展览'],
 [155,'今年又和爷爷一起贴春联'],
 [156,'在纜車上你假裝不怕高。'],
 [157,'打包行李时偷偷放进去两本漫画。'],
 [164,'当年你陪我练了无数遍倒车入库'],
 [175,'第一次听见猫头鹰在窗外叫'],
 [176,'生日那天我们第一次看流星雨'],
 [186,'婚礼上我们跳了第一支华尔兹'],
 [187,'高考结束后就去 KTV，唱到半夜。'],
 [189,'我每次在合唱团排练都找你'],
 [193,'你偷偷把我那本书拿去图书馆还了。'],
 [194,'谁还记得课桌里的小纸条'],
 [201,'毕业那天我们还是没敢表白'],
 [202,'平安夜圍著聖誕樹交換禮物'],
 [203,'在餐厅求婚时你紧张到忘记台词'],
 [204,'我拿到新家钥匙当天你就来敲门了'],
 [205,'我们在海边跨年，直到天亮才离开']
]
for(const [id,body] of cases)assert.equal(match(body),id,body)
console.log('Passed '+cases.length+' Chinese memory assignments.')
