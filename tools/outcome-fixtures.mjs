// Hand-written proposals for an offline control experiment. The builder only
// receives an ID and the original synthetic memory. It cannot read the scorer,
// its expected fields, or any model output. Alternative acceptable games are
// resolved here, once, so retries return the same choice.
import assert from 'node:assert/strict'

const question={
 '47a':'What did one of you do that afternoon?',
 '48a':'那天晚上，你们一起做了什么？',
 '49a':'Quel geste te rappelle ce moment ensemble ?',
 '50a':'¿Qué hicimos juntos aquel día?'
}
const icons={
 rabbit:'..11....11.. .1221..1221. .1231..1321. .1231111321. .1222222221. 122222222221 122122221221 122223322221 122222222221 .1222222221. ..11222211.. ....1111....',
 sock:'...11111111. ...12222221. ...13333331. ...12222221. ...12222221. ...12222221. ..122222231. .1222222331. 1222222111.. 1332211..... .1111....... ............',
 drum:'............ ..11111111.. .1222222221. 122222222221 133333333331 121222122211 122121212121 122212221221 122121212121 133333333331 .1111111111. ............',
 basil:'...111111... ..12221221.. ..12212221.. .1112112121. 12212112221. .121121111.. ..11121..... ..13333331.. ...133331... ...133331... ....1111.... ............',
 jelly:'....1111.... ..11222211.. .1222222221. .1223222321. 122232223221 122222222221 113311113311 .11....11... .11.11..11.. ..1.11..1... .11..1.11... .....1......',
 sheep:'...11111.... ..12222211.. .1222222221. 122222221111 122222213331 122222213231 122222213331 .1222222111. ..1111111... ..13...31... ..11...11... ............',
 wall:'............ .1111111111. .1221133321. .1221133321. .1111111111. .1333211221. .1333211221. .1111111111. .1221133321. .1221133321. .1111111111. ............',
 clarinet:'....1111.... .....11..... .....12..... ....1311.... .....11..... ....1131.... .....11..... ....1311.... ....1111.... ...112211... ..12222221.. ..11111111..',
 buoy:'.....11..... .....11..... ....1221.... ....1221.... ...122221... ..12222221.. ..13333331.. .1222222221. .1222222221. ..11111111.. ............ ............'
}
const shared=(kind,who)=>({kind,who})
const rescue=(cause,helper,event,reply)=>({cause,helper,event,reply})
const journey=(travel,destination,...beats)=>({travel,destination,beats,pursuer:null})
const cook=(method,...list)=>({method,list})
const decorate=(motif,texture,source,toppings=[])=>({motif,texture,source,toppings})
const challenge=(act,verb)=>({item:act[0],name:act[1],color:act[2],gesture:act[3],action:verb})
const icon=(symbol,name)=>({symbol,name})
const play=(mode,id,item,color,scene,source,args={})=>({mode,id,item,color,scene,source,...args})
const trip=(item,color,scene,source,journey,args={})=>play('journey',8,item,color,scene,source,{journey,...args})
const pass=(item,color,scene,source,kind,who,args={})=>play('share',76,item,color,scene,source,{sharing:shared(kind,who),...args})
const save=(item,color,scene,source,recovery,args={})=>play('recover',32,item,color,scene,source,{recovery,...args})
const guard=(item,color,scene,source,actor,pet,outcome,args={})=>play('guard',68,item,color,scene,source,{actor,culprit:{name:pet,coat:'natural',outcome},...args})
const rally=(id,source,color='orange')=>play('rally',id,'ball',color,'court',source,{move:'sport'})
const kitchen=(item,color,source,kitchen,args={})=>play('kitchen',74,item,color,'kitchen',source,{kitchen,...args})
const snap=(scene,source,symbol,name,color,count=1)=>play('snap',77,'memento',color,scene,source,{...icon(symbol,name),count})
const sequences={
 umbrella:challenge(['umbrella','blue umbrella','blue','collect'],'Find the blue umbrella'),
 letter:challenge(['letter','yellow letter','yellow','guide'],'Carry the letter to the clock tower'),
 watch:challenge(['watch','红色手表','red','mend'],'修好红色手表'),
 balloon:challenge(['balloon','绿色气球','green','guide'],'把绿色气球送到桥边')
}
const sequence=(scene,objective,first,second)=>play('sequence',49,first.item,first.color,scene,first.name,{count:2,name:first.name,sequence:{objective,steps:[first,second]}})
const chef={scene:'diner'}
const stories={
 '01a':trip('chicken','brown','garden','chicken wing',journey('run','folding chair','blue plate','around the folding chair','fell down laughing')),
 '01b':pass('chicken','brown','garden','chicken wing','larger','sender',{setting:'grill',trigger:'split a chicken wing'}),
 '02a':trip('scarf','red','park','红围巾',journey('run','石凳','小狗叼走红围巾','跑了两圈','最后我们都笑了')),
 '02b':trip('scarf','red','park','红围巾',journey('run','石凳','小狗叼走红围巾','跑了四圈','最后我们都笑了')),
 '03a':guard('waffle','yellow','home','waffle','dog','Pepper','stole',{trigger:'Our dog Pepper stole the waffle'}),
 '03b':guard('waffle','yellow','home','waffle','cat','Pepper','stole',{trigger:'Our cat Pepper stole the waffle'}),
 '04a':guard('cookie','brown','garden','galleta','cat','Lima','missed',{trigger:'la gata Lima intentó robar'}),
 '04b':guard('cookie','brown','garden','galleta','cat','Lima','stole',{trigger:'la gata Lima intentó robar'}),
 '05a':pass('croissant','brown','home','croissant','save','recipient',{trigger:'saved it for you'}),
 '05b':pass('croissant','brown','home','croissant','save','sender',{trigger:'saved it for me'}),
 '06a':pass('sandwich','brown','trainhall','sandwich','larger','recipient',{place:'train',trigger:'je t’ai donné la plus grosse part'}),
 '06b':pass('sandwich','brown','trainhall','sandwich','larger','sender',{place:'train',trigger:'tu m’as donné la plus grosse part'}),
 '07a':pass('pizza','yellow','beach','披萨','equal','both',{place:'海边',trigger:'切成了一样大的两份'}),
 '07b':pass('pizza','yellow','beach','披萨','larger','sender',{place:'海边',trigger:'把大块留给了我'}),
 '08a':save('key','green','platform','green key',rescue('drop','recipient','I dropped my green key','You picked it up for me just before the doors closed')),
 '08b':save('key','green','platform','green key',rescue('drop','sender','You dropped your green key','I picked it up for you just before the doors closed')),
 '09a':save('camera','blue','park','相机',rescue('lost','recipient','我把相机忘在蓝色长椅上了','你跑回去帮我找回了相机'),{place:'蓝色长椅'}),
 '09b':save('camera','blue','park','相机',rescue('lost','together','我把相机忘在蓝色长椅上了','我们俩一起跑回去找回了相机'),{place:'蓝色长椅'}),
 '10a':save('ticket','white','original','ticket',rescue('drop','recipient','I dropped the ticket','You picked it up')),
 '10b':save('glasses','blue','original','glasses',rescue('drop','recipient','I dropped the glasses','You picked them up')),
 '11a':play('find',32,'ring','yellow','beach','ring',{trigger:'searched for the ring',details:[['shell','shell','white']]}),
 '11b':save('ring','yellow','beach','ring',rescue('drop','recipient','I dropped the ring','You picked it up from under a shell and slipped it back into my palm'),{details:[['shell','shell','white']]}),
 '12a':pass('macaron','pink','home','macaron','equal','both',{trigger:'split the last macaron equally'}),
 '12b':pass('macaron','pink','paris','macaron','equal','both',{place:'Eiffel Tower',trigger:'split the last macaron equally'}),
 '13a':rally(114,'ball','white'),
 '13b':rally(4,'ball','yellow'),
 '14a':rally(108,'ping-pong ball'),
 '14b':play('aim',0,'ball','orange','home','ping-pong ball',{details:[['green cup','cup','green']]}),
 '15a':rally(4,'羽毛球','white'),
 '15b':rally(108,'乒乓球','white'),
 '16a':play('rally',114,'racket','orange','court','squash',{move:'sport',name:'racket',place:'court three'}),
 '16b':play('find',32,'glasses','blue','court','glasses',{trigger:'searching for them',place:'squash court three'}),
 '17a':play('repair',35,'guitar','brown','studio','guitar',{trigger:'put the two pieces back together',name:'guitar case clasp'}),
 '17b':play('rhythm',55,'guitar','brown','studio','guitar'),
 '18a':kitchen('coffee','brown','café',cook('mix','coffee','milk','honey'),{place:'cocina'}),
 '18b':save('coffee','brown','kitchen','café',rescue('spill','recipient','se me cayó el café','limpiaste mi manga'),{place:'cocina',care:{act:'wipe',source:'limpiaste mi manga'}}),
 '19a':kitchen('pancake','brown','pancake',cook('flip','flour','egg'),{decoration:decorate('none','burnt','burnt pancake')}),
 '19b':kitchen('pancake','brown','pancake',cook('flip','flour','egg'),{decoration:decorate('none','wonky','wonky pancake')}),
 '20a':kitchen('cookie','brown','cookies',cook('bake','flour','egg','chocolate')),
 '20b':kitchen('cookie','brown','cookies',cook('bake','flour','egg','strawberry')),
 '21a':kitchen('boba','brown','奶茶',cook('brew','milk','tea','pearl')),
 '21b':kitchen('boba','brown','奶茶',cook('brew','milk','tea','honey')),
 '22a':play('catalog',130,'corn','yellow','garden','corn',{move:'grill',setting:'grill',trigger:'you burnt the corn',scorch:{item:'corn',source:'burnt the corn'},details:[['chicken','chicken','brown']]}),
 '22b':play('catalog',130,'chicken','brown','garden','chicken',{move:'grill',setting:'grill',trigger:'you burnt the chicken',scorch:{item:'chicken',source:'burnt the chicken'},details:[['corn','corn','yellow']]}),
 '23a':play('catalog',130,'shrimp','orange','rooftop','虾',{move:'grill',place:'天台',setting:'grill',trigger:'给烤虾翻面',details:[['狗狗','dog','brown']]}),
 '23b':guard('shrimp','orange','rooftop','虾','dog','','stole',{id:130,place:'天台',setting:'grill',trigger:'狗狗偷走了最后一只虾'}),
 '24a':trip('bike','blue','coast','bikes',journey('bike','lighthouse','rode our bikes','scarf tied to the handlebars','to the lighthouse')),
 '24b':trip('train','blue','coast','train',journey('train','lighthouse','the last train','scarf tied to my suitcase','to the lighthouse')),
 '25a':trip('suitcase','red','station','红行李箱',journey('run','末班车','拉着红行李箱','追末班车','没赶上')),
 '25b':trip('suitcase','red','station','红行李箱',journey('run','末班车','拉着红行李箱','追末班车','还是上了车')),
 '26a':trip('scarf','red','park','red scarf',journey('run','oak tree','Boots stole the red scarf','three times','we sat down')),
 '26b':trip('scarf','red','park','red scarf',journey('run','oak tree','Boots stole the red scarf','five times','we sat down')),
 '27a':play('claw',136,'memento','yellow','arcade','rabbit',{...icon('rabbit','yellow rabbit'),trigger:'you won for me in the claw machine'}),
 '27b':play('claw',136,'memento','purple','arcade','rabbit',{...icon('rabbit','purple rabbit'),trigger:'you won for me in the claw machine'}),
 '28a':play('claw',136,'frog','green','arcade','青蛙',{trigger:'想夹的是青蛙'}),
 '28b':play('claw',136,'bear','blue','arcade','小熊',{trigger:'想夹的是小熊'}),
 '29a':play('catch',63,'popcorn','yellow','cinema','palomitas',{place:'cine',trigger:'las atrapamos en la bufanda',details:[['bufanda','scarf','red']]}),
 '29b':pass('popcorn','yellow','cinema','palomitas','equal','both',{place:'cine',trigger:'lo repartimos a partes iguales'}),
 '30a':trip('dog','brown','beach','dog',journey('run','rock','I chased our dog','around the rock twice','You laughed so hard')),
 '30b':trip('dog','brown','beach','dog',{...journey('run','rock','Pepper chased me','around the rock twice','You laughed so hard'),pursuer:{look:'dog',who:'Pepper',mood:'playful',source:'Pepper chased me'}}),
 '31a':play('snap',77,'camera','red','pier','old red camera'),
 '31b':play('repair',35,'camera','red','pier','old red camera',{trigger:'fitted the loose shutter back in'}),
 '32a':play('stack',74,'pancake','brown','diner','pancakes'),
 '32b':kitchen('pancake','brown','pancakes',cook('flip','flour','egg'),chef),
 '33a':play('vigil',105,'heart','pink','home','sat beside me',{name:'quiet company',place:'living room',vigil:{together:'near',from:'day',to:'dusk',beats:['I cried','You sat beside me in silence until I could breathe again']}}),
 '33b':play('dance',186,'heart','pink','home','danced',{name:'spin',place:'living room'}),
 '34a':play('vigil',105,'scarf','red','bedroom','旧围巾',{vigil:{together:'near',from:'night',to:'dawn',beats:['外婆走后','我抱着她的旧围巾坐在床边','一直陪我坐到天亮']}}),
 '34b':play('echo',52,'memento','red','bedroom','鼓',icon('drum','鼓')),
 '35a':play('tend',167,'memento','green','garden','basilic',{...icon('basil','basilic'),count:3,place:'balcon'}),
 '35b':snap('garden','basilic','basil','basilic','green',3),
 '36a':kitchen('cake','pink','cake',cook('bake','flour','chocolate'),{decoration:decorate('moon','plain','drew a moon on it with chocolate icing',['chocolate'])}),
 '36b':kitchen('cake','pink','cake',cook('bake','flour','chocolate'),{decoration:decorate('star','plain','drew a star on it with chocolate icing',['chocolate'])}),
 '37a':snap('aquarium','jellyfish','jelly','jellyfish','pink',3),
 '37b':snap('aquarium','jellyfish','jelly','jellyfish','pink',5),
 '38a':play('herd',88,'memento','white','farm','lambs',icon('sheep','lambs')),
 '38b':snap('farm','lambs','sheep','lambs','white'),
 '39a':sequence('rainstreet','Carry the yellow letter to the clock tower.',sequences.umbrella,sequences.letter),
 '39b':sequence('rainstreet','Carry the blue umbrella to the clock tower.',challenge(['letter','yellow letter','yellow','collect'],'Find the yellow letter'),challenge(['umbrella','blue umbrella','blue','guide'],'Carry the umbrella to the clock tower')),
 '40a':sequence('bridge','修好手表再送气球。',sequences.watch,sequences.balloon),
 '40b':sequence('bridge','先送气球再修手表。',sequences.balloon,sequences.watch),
 '41a':play('echo',190,'memento','brown','bedroom','墙',icon('wall','宿舍的墙')),
 '41b':play('echo',190,'memento','brown','bedroom','墙',icon('wall','宿舍的墙')),
 '42a':play('echo',51,'memento','brown','school','clarinet',icon('clarinet','clarinet')),
 '42b':play('echo',55,'guitar','brown','school','guitar'),
 '43a':play('pour',70,'lemonade','yellow','market','lemonade'),
 '43b':play('simmer',75,'shrimp','orange','market','shrimp'),
 '44a':play('row',20,'memento','orange','lake','boya naranja',{...icon('buoy','boya naranja'),place:'lago'}),
 '44b':play('dive',120,'memento','orange','lake','boya naranja',{...icon('buoy','boya naranja'),place:'lago'}),
 '45a':trip('memento','white','park','sock',journey('run','yellow chair','Poppy ran off','around the yellow chair twice','sat down'),icon('sock','sock')),
 '45b':trip('memento','white','park','sock',journey('run','picnic table','Poppy ran off','around the picnic table twice','sat down'),icon('sock','sock')),
 '46a':kitchen('pancake','brown','草莓煎饼',cook('flip','flour','strawberry')),
 '46b':play('rally',4,'racket','orange','court','球拍',{move:'sport',trigger:'打了一局网球'}),
 '47b':play('fish',85,'fish','blue','pier','fish'),
 '48b':play('sneak',102,'cat','orange','bedroom','橘猫'),
 '49b':play('maze',18,'leaf','green','garden','labyrinthe de haies',{name:'haies',place:'labyrinthe'}),
 '50b':play('tend',167,'strawberry','red','garden','fresas',{place:'balcón'})
}

const palette={lemon:'yellow',flour:'white',egg:'yellow',water:'blue',milk:'white',coffee:'brown',tea:'green',pearl:'brown',honey:'yellow',strawberry:'red',chocolate:'brown'}
const zhIngredient={flour:'面粉',egg:'鸡蛋',milk:'牛奶',tea:'茶',pearl:'珍珠',honey:'蜂蜜',strawberry:'草莓'}
const esIngredient={coffee:'café',milk:'leche',honey:'miel'}
const directModes=new Set('catalog guard share find catch repair claw recover kitchen vigil sequence journey mishap aim'.split(' '))
const possibleEvents=new Set('guard share grill find catch repair claw recover kitchen journey sequence sport'.split(' '))
const zhPlace={station:'车站',rooftop:'天台',bedroom:'卧室',kitchen:'厨房',court:'球场',beach:'海边',bridge:'桥',park:'公园',arcade:'娃娃机'}
const fallbackCopy={en:['Remember this?','One more time.','Here we are.'],zh:['还记得吗？','再来一次。','就在这里。'],fr:['Tu te souviens ?','Une autre fois.','Nous y voilà.'],es:['¿Recuerdas?','Una vez más.','Aquí estamos.']}

export function fixture({id,memory,locale},proposal=null){
 const language=locale==='en-zh'?'zh':locale
 const [intro,setup,payoff]=fallbackCopy[language]
 const zh=language==='zh'
 const slot=proposal||stories[id]
 assert(slot||question[id],id+' is missing')
 const answer=question[id]
 const theme=slot?.mode||'ask'
 const source=slot?.source||memory.slice(0,24)
 if(slot)assert(memory.includes(source),id+' missing exact noun '+source)
 const mode=directModes.has(theme)?theme:'catalog'
 const eventType=slot?.move||theme
 const trigger=slot?.trigger||slot?.recovery?.event||source
 const moves=slot&&possibleEvents.has(eventType)
 const role=slot?.recovery?.helper||slot?.sharing?.who
 const title=slot?.name||source
 const stage=slot?.scene
 const place=slot?.place||(zh?zhPlace[stage]||'那一天':stage)
 const last=memory.split(/[。.!?]/).map(x=>x.trim()).filter(Boolean).at(-1)
 const ending=last.length<=82?last:source
 const common={item:slot?.item,color:slot?.color,name:title}
 const event=moves?{...common,trigger,reply:slot.recovery?.reply||'',source,
  helper:role&&role!=='both'?role:'together',cause:slot.recovery?.cause||'drop',setting:slot.setting||'other',move:eventType}:null
 if(event)assert(memory.includes(trigger),id+' missing exact event '+trigger)
 if(event?.reply)assert(memory.includes(event.reply),id+' missing exact reply')
 const details=slot?.details?.map(([source,item,color])=>({source,item,color,motion:'perch'}))||[]
 const brief={event,pictures:details,anchors:[source],mission:source,play:theme,payoff:ending,alternate:'',
  gap:{needed:answer?'yes':'no',question:answer||'',ideas:[]},rule:null,
  heart:{feeling:theme==='vigil'?'quiet':'everyday',core:source,stay:slot?.vigil?.beats.at(-1)||'',mishap:'',pursuer:slot?.journey?.pursuer||null},
  concepts:[theme,'look','hold'].map(verb=>({verb,screen:source,weakness:''})),best:0}
 if(answer)return {brief,question:answer}
 const kitchen=slot.kitchen?{method:slot.kitchen.method,finish:payoff,ingredients:slot.kitchen.list.map(item=>({
   item,color:palette[item],name:(zh?zhIngredient[item]:language==='es'?esIngredient[item]:item)||item}))}:null
 const draft={...common,id:slot.id,title,mode,scene:stage,place,actor:slot.actor||'none',intro,ending,
  count:slot.count||1,play:directModes.has(theme)?null:theme,journey:slot.journey||null,recovery:slot.recovery||null,kitchen,
  sequence:slot.sequence||null,vigil:slot.vigil||null,mishap:null,evidence:trigger}
 const illustration={light:'natural',sky:'clear',pose:'auto',echo:null,details,
  icon:slot.symbol?{source,rows:icons[slot.symbol].split(' ')}:null,
  culprit:slot.culprit||null,scorch:slot.scorch||null}
 const review={illustration,challenge:{pace:'steady',rounds:3,twist:'drift',setup,payoff},terrain:null,keep:details.map((_,i)=>i),
  verdict:{recognizable:'partly',missing:'',invented:''},gestures:slot.sequence?.steps.map(step=>step.gesture)||[],
  stageNotes:{place,targetColor:slot.color,objective:slot.sequence?.objective||''},sharing:slot.sharing||null,
  care:slot.care||null,decoration:slot.decoration||null}
 return {draft,brief,review,patch:{intro,setup,payoff,pace:'steady',rounds:3}}
}
