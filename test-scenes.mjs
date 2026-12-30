// Replays captured pre-composer proposals for compatibility. New generation is tested in test-composer.mjs.
// Run on Node 24. No network, real credentials or production rows.
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {replayRecordedDesign as design,validStory,storySchema,narrativeLanguage} from './scene-design.mjs'

const origin='https://playyourstory.org'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('orders.sql','utf8'))
const DB={prepare(sql){
 const stmt=db.prepare(sql)
 return {bind(...args){return {first:async()=>stmt.get(...args),run:async()=>stmt.run(...args)}}}
}}
const env={DB,STRIPE_MODE:'live',PYS_SCENE_DAILY_LIMIT:'1200',PYS_OPENAI_KEY:'test-credential'}
const memory='After twenty minutes trying to win the green frog in Kyoto we missed the train.'
const example={title:'Our Kyoto frog',id:136,mode:'claw',scene:'station',item:'frog',color:'green',actor:'none',place:'Kyoto',name:'Green frog',intro:'Twenty minutes for a frog.',ending:'we missed the train.',count:1}
const good={...example,evidence:'the green frog'}
const ask={consent:true,memory}
const challenge={pace:'steady',rounds:3,twist:'drift',setup:'One last chance?',payoff:'Frog delivered!'}
const illustration={light:'dusk',sky:'stars',details:[],icon:null}
let firstPass,help,revision,patch,reviewOverride,briefError,event,pictures,sharing,care,decoration
const jsonAnswer=object=>Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(object)}]}]})
let ip=1,bytes=0,requests=0,fixture=[good],seen
async function send(body=ask,options={}){
 const request=new Request((options.host||origin)+'/api/scene',{method:options.method||'POST',headers:{origin:options.origin||origin,'Content-Type':options.type||'application/json','cf-connecting-ip':options.ip||'test-'+(ip++)},body:options.method==='GET'?undefined:JSON.stringify(body)})
 const res=await design(request,options.env||env,origin,r=>r.text())
 assert.match(res.headers.get('cache-control'),/no-store/)
 return [res.status,await res.json()]
}
globalThis.fetch=async (url,opts)=>{
 requests++
 seen={url,opts,body:JSON.parse(opts.body)}
 bytes+=Buffer.byteLength(opts.body)
 assert.equal(seen.body.store,false)
 const kind=seen.body.text.format.name
 if(kind==='polish_memory'||kind==='remember_details'){
  const source=JSON.parse(seen.body.input)
  assert.deepEqual(Object.keys(source),kind==='polish_memory'&&source.detail?['memory','question','detail']:['memory'])
  return jsonAnswer(help)
 }
 if(kind==='game_challenger'||kind==='scene_finish'){
  assert.deepEqual(Object.keys(JSON.parse(seen.body.input)).filter(k=>k!=='focus'),['memory','draft'])
  if(kind==='game_challenger')return jsonAnswer({replacement:revision||null})
  if(patch==='offline')throw Error('finishing pass offline')
  if(patch==='truncated')return Response.json({status:'incomplete',incomplete_details:{reason:'max_output_tokens'}})
  return jsonAnswer(patch||{})
 }
 if(kind==='game_brief'){
  if(briefError)throw Error('brief temporarily offline')
  const {memory}=JSON.parse(seen.body.input)
  assert.deepEqual(Object.keys(JSON.parse(seen.body.input)).filter(k=>k!=='focus'),['memory'])
  return jsonAnswer({event,pictures,anchors:[memory.slice(0,12),'not in source'],mission:'One prize',play:'Get ready to reach',payoff:'Try it',alternate:'A second chance'})
 }
 if(seen.body.text.format.name==='playtest'){
  const data=JSON.parse(seen.body.input)
  assert.deepEqual(Object.keys(data).filter(k=>k!=='focus'),['memory','draft'])
  assert(!data.draft.evidence)
  assert.equal(seen.body.store,false)
  if(reviewOverride)return jsonAnswer(reviewOverride)
  const stageNotes={place:data.draft.place,targetColor:data.draft.color,objective:data.draft.sequence?.objective||''}
  const keep=(data.draft.suggestedDetails||[]).filter(x=>x.source!=='lemonade with ice').map(x=>x.index)
  const terrain=data.memory.includes('by the lake')?{source:'the lake',scene:'river'}:null
  const text=JSON.stringify({stageNotes,sharing,care,decoration,challenge,terrain,keep,illustration:{...illustration,details:[{source:'Not in the memory',item:'book',color:'blue',motion:'perch'}]},gestures:[]})
  return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text}]}]})
 }
 firstPass=seen
 let p=fixture[0]
 if(fixture.length>1)fixture.shift()
 if(p==='failure')throw Error('connection failed')
 if(p==='busy')return Response.json({error:'untrusted'},{status:429})
 if(p==='incomplete')return Response.json({status:'incomplete'})
 const content=p==='decline'?[{type:'refusal'}]:[{type:'output_text',text:JSON.stringify(p)}]
 return Response.json({status:'completed',output:[{type:'reasoning'},{type:'message',role:'assistant',content}]})
}
assert.deepEqual(await send(ask,{method:'GET'}),[200,{enabled:true}])
assert.deepEqual(await send(ask,{method:'GET',env:{}}),[200,{enabled:false}])
for(const o of [{env:{}},{host:'https://preview.example'},{origin:'https://example.com'},{type:'text/plain'},{env:{...env,STRIPE_MODE:'off'}}])assert.notEqual((await send(ask,o))[0],200)
for(const b of [{...ask,photo:'test'},{...ask,consent:false},{...ask,otherStop:'x'},{...ask,letter:'test'},{...ask,memory:'x'.repeat(1101)},{memory},null,{},[]])assert.equal((await send(b))[0],400)
assert.equal(requests,0)
assert.deepEqual(await send(),[200,{plan:{...example,edition:2,challenge,illustration}}])
assert.equal(requests,5)
assert.equal(seen.url,'https://api.openai.com/v1/responses')
assert.equal(seen.opts.redirect,'manual')
assert.equal(seen.body.store,false)
assert.equal(seen.body.text.format.strict,true)
assert.equal(JSON.parse(firstPass.body.input).memory,memory)
assert.deepEqual(JSON.parse(firstPass.body.input).brief.anchors,[memory.slice(0,12)])
assert.equal(firstPass.body.reasoning.effort,'low')
assert.equal(seen.body.reasoning.effort,'medium')
assert(!seen.body.instructions.includes(memory))
const finish={intro:'One more try for the green frog?',setup:'Wait for the gold glow.',payoff:'Green frog aboard!',rounds:4,pace:'relaxed'}
patch=finish
revision={...good,title:'Kyoto in green'}
assert.deepEqual(await send(),[200,{plan:{...example,edition:2,title:revision.title,intro:finish.intro,challenge:{...challenge,setup:finish.setup,payoff:finish.payoff,rounds:4,pace:'relaxed'},illustration}}])
revision={...good,evidence:'fake quote'}
for(patch of ['offline','truncated',{...finish,rounds:9},{...finish,setup:'<script>'},{...finish,payoff:'Visit www.example.com'},{...finish,setup:finish.intro},{...finish,setup:'Move the cookie to the g'},{...finish,setup:'The glow is soft,'},{...finish,intro:'Win 309 frogs'}]){
 assert.deepEqual(await send(),[200,{plan:{...example,edition:2,challenge,illustration}}])
}
patch=revision=null
const picnic='My dog Pickles took the last cookie from our picnic blanket by the lake while we were playing cards.'
fixture=[{...good,intro:'Can you save this cookie?',title:'Pickles',id:68,scene:'park',mode:'guard',actor:'dog',name:'Cookie',item:'cookie',ending:picnic.slice(0,90),evidence:'Pickles took the last cookie'}]
assert.equal((await send({consent:true,memory:picnic}))[1].plan.ending,'Pickles took the last cookie')
const film='On movie night we cuddled in the dark theater during the second showing.'
const filmPlan={...good,mode:'catalog',item:'ticket',id:63,scene:'original',name:'Ticket',title:'Second showing',intro:'Back to the dark theater?',ending:'we cuddled',place:'Cinema',evidence:'the second showing'}
for(const id of [63,105]){
 fixture=[{...filmPlan,id,scene:id===63?'original':'cinema'}]
 const [ok,result]=await send({consent:true,memory:film})
 assert.equal(ok,200)
 // No new memory is given the older cinema scene: a film night is a tested
 // game, and the shared blanket is the quiet one.
 assert.equal(result.plan.mode,id===63?'catch':'vigil')
 assert(validStory(result.plan,result.plan.id))
}
fixture=[good]
for(const [bad,expected] of [['incomplete',503],['failure',503],['busy',429],['decline',422],[{...good,id:-1},422],[{...good,id:206},422],[{...good,count:99},422],[{...good,title:'<script>'},422],[{...good,intro:'Only 7727 attempts!'},422],[{...good,scene:'arbitrary'},422],[{...good,extra:1},422],[{...good,evidence:'red balloon'},422]]){
 fixture=[bad]
 const [code,body]=await send()
 assert.equal(code,expected)
 if(bad==='busy')assert.equal(body.reason,'provider_busy')
}
const wrong={...good,title:'La última papa frita en el café',intro:'Una mano en la mesa.',ending:'La papa frita se acabó.'}
fixture=[wrong,good]
const n=requests
assert.equal((await send())[0],200)
assert.equal(requests,n+6)
assert.equal(narrativeLanguage('你错过了去京都的末班车。'),'Chinese')
assert.equal(narrativeLanguage(memory),'English')
const trip='We found the red umbrella, carried your letter through the rain and caught the last train with seconds to spare.'
const quest={...example,mode:'sequence',id:49,count:3,item:'umbrella',name:'Red umbrella',color:'red',scene:'platform',title:'Seconds to spare',place:'The station',intro:'Can you keep the letter dry?',ending:'The rain stopped.',sequence:{objective:'Bring the letter to the train.',steps:[
 {item:'umbrella',color:'red',name:'Red umbrella',gesture:'collect',action:'Find the red umbrella'},
 {item:'letter',color:'white',name:'Letter',gesture:'guide',action:'Carry the letter through the rain'},
 {item:'ticket',color:'blue',name:'Ticket',gesture:'time',action:'Catch the last train'}
]}}
fixture=[{...quest,evidence:'with seconds to spare'}]
const [code,answer]=await send({memory:trip,consent:true})
assert.equal(code,200)
assert.equal(answer.plan.ending,'caught the last train with seconds to spare.')
assert.deepEqual(answer.plan.sequence,{...quest.sequence,version:2})
for(const invalid of [q=>q.steps.pop()&&q.steps.pop(),q=>q.steps.push(q.steps[2]),q=>q.steps[1].item='umbrella',q=>q.steps[0].gesture='script',q=>q.steps[2].action='<b>tap</b>',q=>q.steps[0].url='example',q=>q.objective='w'.repeat(65)]){
 const plan=structuredClone(quest)
 invalid(plan.sequence)
 assert.equal(validStory(plan,plan.id),false)
}
assert.equal(validStory({...quest,sequence:null},49),false)
assert.equal(validStory({...example,sequence:null},136),true)
assert.equal(validStory({...example,sequence:quest.sequence},136),false)
fixture=[good]
// Compare memories with the same nouns but different verbs. The first
// designer identifies the action and item, the second may try to ignore them.
const dropMemory='I dropped the chicken barbecue and you picked it up for me.'
const cooked='We grilled chicken and corn at our barbecue by the lake.'
const dropped={...good,id:130,mode:'catalog',name:'Skewer',item:'skewer',title:'Barbecue',intro:'One more bite of that chicken?',scene:'park',place:'The barbecue',color:'brown',ending:'chicken barbecue',evidence:'chicken'}
fixture=[dropped]
const principal={trigger:'dropped',source:'chicken',reply:'you picked it up for me.',helper:'recipient',setting:'grill',cause:'drop',move:'recover',item:'chicken',name:'Chicken',color:'brown'}
event=principal
pictures=[{source:'barbecue',item:'burger',color:'brown',motion:'perch'}]
revision=dropped
const restored=(await send({consent:true,memory:dropMemory}))[1].plan
assert.equal(restored.mode,'recover')
assert.equal(restored.item,'chicken')
assert.equal(restored.ending,principal.reply)
assert.deepEqual(restored.recovery,{cause:'drop',helper:'recipient',event:'dropped',reply:principal.reply})
assert(!validStory({...restored,mode:'catalog'},130))
assert(!validStory({...restored,recovery:{...restored.recovery,helper:'arbitrary'}},130))
assert(!validStory({...restored,recovery:null},130))
assert.equal(restored.intro,'I dropped the chicken barbecue.')
assert.equal(restored.illustration.details.length,0)
assert.match(restored.challenge.setup,/chicken/i)
assert(!/burger|garden/i.test(JSON.stringify(restored)))
// The quoted reply must outrank a reversed helper tag.
const reversed='You dropped the chicken barbecue and I picked it up for you.'
event={...principal,helper:'recipient',reply:'I picked it up for you.'}
const flipped=(await send({consent:true,memory:reversed}))[1].plan
assert.equal(flipped.recovery.helper,'sender')
assert.equal(flipped.ending,event.reply)
assert.equal(flipped.intro,'You dropped the chicken barbecue.')
assert.equal(flipped.illustration.details.length,0)
// The action belongs to the object in its own clause. The proposed label
// says chicken and the second draft says skewer, but the corn fell.
event={...principal,trigger:'You dropped the corn',reply:'I picked it up.'}
const mixedFood='We grilled chicken. You dropped the corn and I picked it up.'
const rescueCorn=(await send({consent:true,memory:mixedFood}))[1].plan
assert.equal(rescueCorn.mode,'recover')
assert.equal(rescueCorn.item,'corn')
assert.equal(rescueCorn.name,'corn')
assert.equal(rescueCorn.recovery.helper,'sender')
assert(rescueCorn.illustration.details.some(x=>x.item==='chicken'))
event={...event,trigger:'dropped the corn'}
assert.notEqual((await send({consent:true,memory:mixedFood.replace('You dropped','You never dropped')}))[1].plan.mode,'recover')
const took='Our brown dog Pickles stole my chicken at the barbecue while I reached for the lemonade.'
const lemonade={source:'lemonade',item:'lemonade',motion:'perch',color:'yellow'}
pictures=[...pictures,lemonade,{...lemonade,source:'the lemonade',item:'cup'}]
event={...principal,move:'guard',trigger:'stole',reply:''}
revision=null
fixture=[{...dropped,mode:'guard',actor:'dog',title:'Pickles!',intro:'Pickles eyed the chicken.',evidence:'stole my chicken',ending:'Pickles stole my chicken'}]
illustration.culprit={name:'Pickles',coat:'brown',outcome:'stole'}
const snack=(await send({consent:true,memory:took}))[1].plan
assert.equal(snack.mode,'guard')
assert.equal(snack.item,'chicken')
assert.deepEqual(snack.illustration.culprit,illustration.culprit)
assert.deepEqual(snack.illustration.details,[lemonade])
assert.match(snack.challenge.setup,/chicken.*plate/i)
assert(!validStory({...snack,mode:'catch'},130))
illustration.culprit={name:'Buddy',coat:'brown',outcome:'stole'}
assert.equal((await send({consent:true,memory:took}))[1].plan.illustration.culprit.name,'')
pictures=[]
const sparse=(await send({consent:true,memory:took}))[1].plan
assert.equal(sparse.illustration.details.length,1)
assert.equal(sparse.illustration.details[0].item,'lemonade')
pictures=[lemonade]
const minus=took.replace('I reached for the lemonade','I never reached for the lemonade')
assert.equal((await send({consent:true,memory:minus}))[1].plan.illustration.details.length,0)
delete illustration.culprit
const split='We split the last pink donut and you saved the bigger half for me.'
event={...principal,move:'share',trigger:'split',reply:'you saved the bigger half for me.',item:'donut',color:'pink',name:'pink donut',setting:'home',source:'pink donut'}
fixture=[{...dropped,id:68,actor:'none',title:'The bigger half',intro:'One pink donut left.',evidence:'pink donut',ending:event.reply}]
sharing={kind:'larger',who:'sender'}
const portion=(await send({consent:true,memory:split}))[1].plan
assert.equal(portion.challenge.twist,'portion')
assert.deepEqual(portion.sharing,sharing)
assert.equal(portion.item,'donut')
assert(!validStory({...portion,sharing:{kind:'save',who:'unknown'}},68))
assert(!validStory({...portion,mode:'catalog'},68))
assert(validStory({...portion,sharing:null,challenge:{...portion.challenge,twist:'balance'}},68))
sharing=null;event=principal;fixture=[dropped];revision=dropped
event={...principal,reply:'you bought a horse'}
assert.equal((await send({consent:true,memory:dropMemory}))[1].plan.mode,'catalog')
event={...principal,move:'grill',trigger:'grilled',reply:''}
pictures=[{item:'corn',color:'yellow',source:'corn',motion:'perch'},{item:'steak',color:'brown',source:'missing',motion:'perch'},{item:'shell',color:'blue',source:'the lake',motion:'glide'}]
const grilled=(await send({consent:true,memory:cooked}))[1].plan
// A grill is no longer its own older scene. It is the tested cooking game, over coals, with the same food.
assert.equal(grilled.mode,'catalog');assert.equal(grilled.play,'simmer')
assert.equal(grilled.item,'chicken')
assert.deepEqual(grilled.illustration.details,[pictures[0]])
assert(validStory(grilled,grilled.id))
// Test claims the art reviewer can get wrong, even when quoted literally.
const grillTest=async(text,claimed=[])=>{
 pictures=claimed.map(([source,item])=>({source,item,color:'yellow',motion:'perch'}))
 const [status,{plan}]=await send({consent:true,memory:'We grilled chicken. '+text})
 assert.equal(status,200,text)
 assert.equal(plan.item,'chicken')
 return plan.illustration.details
}
for(const [sentence,src] of [
 ['You held the popcorn.','corn'],['I brought a unicorn.','unicorn'],
 ['We had no corn and never bought corn.','corn'],['We forgot to pack corn.','corn'],
 ['You held the popcorn, not corn.','corn'],['We brought pop corn.','pop corn']
]){
 const bits=await grillTest(sentence,[[src,'corn']])
 assert(!bits.some(x=>x.item==='corn'),sentence)
 if(/pop ?corn/.test(sentence))assert(bits.some(x=>x.item==='popcorn'),sentence)
}
for(const sentence of ['I turned the corn on the grill.','I roasted corn.','We talked about corn but grilled corn later.']){
 assert((await grillTest(sentence)).some(x=>x.item==='corn'),sentence)
}
assert.equal((await grillTest('You forgot the red scarf.',[['red scarf','scarf']])).length,0)
assert.deepEqual((await grillTest('You wore a red scarf and I wore a blue scarf.',[['red scarf','scarf']])).map(x=>x.color),['red','blue'])
assert.equal((await grillTest('I carried the green backpack.',[['backpack','backpack']]))[0].color,'green')
illustration.scorch={source:'burned my finger',item:'chicken'}
assert(!(await send({consent:true,memory:cooked+' I burned my finger.'}))[1].plan.illustration.scorch)
illustration.scorch={source:'I burned the first one',item:'chicken'}
const burnt=(await send({consent:true,memory:cooked+' I burned the first one.'}))[1].plan
// The scorch mark belonged to the older grill scene, which no new memory is given.
assert(!burnt.illustration.scorch);assert.equal(burnt.play,'simmer')
assert(!(await send({consent:true,memory:cooked}))[1].plan.illustration.scorch)
delete illustration.scorch
event=revision=pictures=null
const hike='We ran back with the yellow umbrella through the rain to Kyoto station.'
const travel={...good,id:18,mode:'journey',item:'umbrella',name:'Yellow umbrella',title:'Back to Kyoto',intro:'Run with the yellow umbrella?',scene:'platform',color:'yellow',evidence:'yellow umbrella',ending:'through the rain to Kyoto station.',journey:{travel:'run',destination:'Kyoto station',beats:['A yellow umbrella','Through the rain','Kyoto station']}}
fixture=[travel]
const ran=(await send({consent:true,memory:hike}))[1].plan
assert.equal(ran.journey.travel,'run')
assert(!validStory({...ran,journey:{...ran.journey,beats:['A','B']}},18))
assert(!validStory({...ran,journey:{...ran.journey,travel:'jetpack'}},18))
assert(!validStory({...ran,mode:'catalog'},18))
const recipe={method:'flip',finish:'One wonky pancake!',ingredients:[{name:'Flour',item:'flour',color:'white'},{name:'Milk',item:'milk',color:'white'}]}
fixture=[{...good,id:68,mode:'kitchen',item:'pancake',place:'Kitchen',name:'Pancake',title:'Wonky pancake',intro:'Ready to flip the pancake?',scene:'kitchen',color:'yellow',evidence:'pancake',ending:'the first wonky pancake.',kitchen:recipe}]
const breakfast=(await send({consent:true,memory:'We made the first wonky pancake.'}))[1].plan
assert.equal(breakfast.kitchen.method,'flip')
assert(!validStory({...breakfast,kitchen:{...recipe,ingredients:[recipe.ingredients[1],recipe.ingredients[1]]}},68))
assert(!validStory({...breakfast,kitchen:{...recipe,finish:'<img>'}},68))
assert(!validStory({...breakfast,kitchen:null},68))
// The draft proposes dairy every time. Only a named ingredient can keep
// that card. The base mix keeps sparse recipes playable with two cards.
const chocolateParts=['chocolate','milk','butter'].map((item,i)=>({item,name:item,color:['brown','white','yellow'][i]}))
fixture=[{...fixture[0],evidence:'chocolate pancakes',ending:'chocolate pancakes',kitchen:{...recipe,ingredients:chocolateParts}}]
for(const [ending,expected] of [
 ['without milk or butter','flour'],['with buttermilk','flour'],['and drank a milkshake','flour'],
 ['with strawberries','strawberry'],['with butter','butter'],['with blueberries','fruit'],['without butter but with milk','milk']
]){
 const text='We made chocolate pancakes '+ending+'.'
 const plan=(await send({consent:true,memory:text}))[1].plan
 assert.deepEqual(plan.kitchen.ingredients.map(x=>x.item),['chocolate',expected],text)
}
// Never add an unmentioned errand to the gift. The mid-route action
// belongs to the object that the helper actually tended.
const globe='The blue glass snow globe slipped out of my pocket. You picked it up, wiped off the snow and handed it back.'
const glass={...principal,move:'recover',item:'memento',color:'blue',name:'Snow globe',source:'snow globe',trigger:'slipped out of my pocket',reply:'wiped off the snow and handed it back',setting:'other'}
event=glass;revision=null;fixture=[{...dropped,id:61,item:'memento',name:'Snow globe',title:'Snow globe',intro:'Back in the snow.',evidence:'snow globe',ending:glass.reply}]
illustration.icon={source:'snow globe',rows:['....1111....','...122221...','..12277221..','.1227777721.','.12777777721','.12777277721','.12777777721','.12777777721','.12777777721','.1222222221.','...188881...','....1..1....']}
care={act:'wipe',source:'wiped off the snow'}
const gone=(await send({consent:true,memory:globe}))[1].plan
assert.deepEqual(gone.recovery.care,care)
assert.equal(gone.intro,'The blue glass snow globe slipped out of my pocket.')
assert.equal(gone.item,'memento')
assert(!validStory({...gone,recovery:{...gone.recovery,care:{...care,act:'other'}}},61))
care={act:'wrap',source:'You picked it up'}
assert(!(await send({consent:true,memory:globe}))[1].plan.recovery.care)
for(const [extra,required] of [['You never wiped it.',false],['You wiped your hands.',false],['You wiped it clean.',true]]){
 event={...glass,reply:'You picked it up'}
 care={act:'wipe',source:extra}
 const memory=globe.split(',')[0]+'. '+extra
 const plan=(await send({consent:true,memory}))[1].plan
 assert.equal(!!plan.recovery.care,required,extra)
}
care=null;event=null;illustration.icon=null
const sunday='We made pancakes that Sunday morning with chocolate and strawberries. You called the wonky first one a little moon.'
fixture=[{...good,id:71,mode:'kitchen',item:'pancake',place:'Kitchen',name:'Moon pancake',title:'Moon pancake morning',intro:'Sunday morning, back to that little moon.',scene:'kitchen',color:'brown',evidence:'pancakes',ending:'You called the wonky first one a little moon.',kitchen:{method:'flip',finish:'little moon pancakes',ingredients:[{item:'chocolate',name:'Chocolate',color:'brown'},{item:'strawberry',name:'Strawberries',color:'red'},{name:'Milk',item:'milk',color:'white'}]}}]
decoration={motif:'moon',texture:'wonky',source:'wonky first one a little moon',toppings:['chocolate','strawberry','honey']}
const moon=(await send({consent:true,memory:sunday}))[1].plan
assert.equal(moon.kitchen.ingredients.length,2)
assert.deepEqual(moon.kitchen.decoration,{...decoration,toppings:['chocolate','strawberry']})
assert(!validStory({...moon,kitchen:{...moon.kitchen,decoration}},71))
decoration={...decoration,source:'the little star',motif:'star'}
assert(!(await send({consent:true,memory:sunday}))[1].plan.kitchen.decoration)
decoration=null

fixture=[good]
assert.equal((await send({...ask,focus:'unrelated story'}))[0],400)
assert.equal((await send({...ask,focus:'a'.repeat(65)}))[0],400)
assert.equal((await send({...ask,action:'suggest',focus:'Kyoto'}))[0],400)
assert.equal((await send({...ask,focus:'green frog'}))[0],200)
assert.equal(JSON.parse(firstPass.body.input).focus,'green frog')

const polish={consent:true,action:'polish',memory:'the 2 of us waited at the theater.'}
help={polished:'The 2 of us waited at the theater.'}
let count=requests
assert.deepEqual(await send(polish),[200,help])
assert.equal(requests,count+1)
for(const x of ['<spam>','I waited for 3 days.', '','Call at 800-111-2222', 'https://example.com']){
 help={polished:x}
 assert.equal((await send(polish))[0],422)
}
const moment={...polish,memory:'we never won the green frog in 2 tries. you said “again”'}
help={polished:'We never won the green frog in 2 tries. You said “again”.',concise:'We never won the green frog in 2 tries. You said “again”.'}
const pair={...help,concise:'Never won the green frog in 2 tries. You said “again”.' }
help=pair
const beforePair=requests
assert.deepEqual(await send(moment),[200,pair])
assert.equal(requests,beforePair+1)
assert.deepEqual(seen.body.text.format.schema.required,['polished','concise'])
for(const bad of ['blue frog','green frog in 3 tries','green frog <b>']){
 help={...pair,concise:pair.concise.replace('green frog',bad)}
 assert.deepEqual(await send(moment),[200,{polished:pair.polished}])
}
for(const bad of [pair.polished.replace('never ',''),pair.polished.replace('again','yay')]){
 help={polished:bad,concise:bad}
 assert.equal((await send(moment))[0],422)
}
help={polished:'',concise:pair.concise}
assert.deepEqual(await send(moment),[200,{polished:pair.concise}])
help={polished:'你把红色的相机递给我。',concise:'你把红色的相机递给我。'}
assert.deepEqual(await send({...polish,memory:'你把红色的相机递给我'}),[200,{polished:help.polished}])
const withDetail={...polish,question:'What did you share?',detail:'a bag of popcorn'}
help={polished:'The 2 of us waited at the theater. We shared a bag of popcorn.',concise:'The 2 of us waited at the theater.'}
assert.deepEqual(await send(withDetail),[200,{polished:help.polished}])
assert.deepEqual(JSON.parse(seen.body.input),{memory:polish.memory,question:withDetail.question,detail:withDetail.detail})
for(const invalid of [{question:undefined},{detail:''},{detail:'a'.repeat(121)},{action:'suggest'},{detail:'<p>'}]){
 assert.equal((await send({...withDetail,...invalid}))[0],400)
}
const suggest={...polish,action:'suggest'}
help={questions:['Which film was it?', 'What did you do while you waited?']}
assert.deepEqual(await send(suggest),[200,help])
help={questions:['Which film was it?', 'Which film was it?', '<script>']}
assert.equal((await send(suggest))[0],422)
count=requests
for(const item of [{...ask,action:'secret'}, {...polish,letter:'x'}, {...suggest,avoid:[]},{...ask,avoid:[{id:1,mode:'catalog',name:'private'}]},{...ask,avoid:[{id:300,mode:'claw'}]}])assert.equal((await send(item))[0],400)
assert.equal(count,requests)
assert.equal((await send({...ask,avoid:[{mode:'catalog',id:63}]}))[0],200)
assert(firstPass.body.instructions.includes('Already used game types'))
// A valid quote alone is insufficient. A challenger must preserve the real
// event, and its final wording must be consistent with the action and result.
fixture=[good]
revision={...good,mode:'catalog',id:63,item:'ticket',color:'pink',name:'Pink ticket',scene:'cinema',title:'Pink ticket'}
assert.deepEqual((await send())[1].plan,{...example,edition:2,challenge,illustration})
revision=null
for(const bad of [{...finish,payoff:'We caught the train!'},{...finish,setup:'Grab the last slice of pizza.'},{...finish,intro:'Back in Paris in the rain?'}]){
 patch=bad
 assert.deepEqual((await send())[1].plan,{...example,edition:2,challenge,illustration})
}
patch=null
const detailed={...illustration,pose:'make',sky:'rain',light:'night'}
assert(validStory({...example,scene:'rainstreet',challenge,illustration:detailed},136))
for(const pose of [null,'','swim','../unknown','<script>']){
 assert(!validStory({...example,challenge,illustration:{...detailed,pose}},136))
}
const swan='We folded a pink parking ticket into a swan during the rain.'
const paperDraft={...good,id:80,mode:'catalog',item:'ticket',scene:'rainstreet',place:'In the rain',color:'yellow',name:'Yellow ticket',title:'Pink Ticket Swan',intro:'That pink ticket, huh.',ending:'a swan during the rain.',evidence:'a pink parking ticket'}
fixture=[paperDraft]
reviewOverride={stageNotes:{place:'In the rain',targetColor:'yellow',objective:''},challenge:{...challenge,setup:'Rotation keeps the fold honest.',twist:'rotation',payoff:'A swan from a ticket!'},illustration:detailed,gestures:[]}
const folded=(await send({consent:true,memory:swan}))[1].plan
// The older folding scene is not given to a new memory. It is the tested careful-line game.
assert(validStory(folded,folded.id));assert.equal(folded.play,'trace')
assert.equal(folded.color,'pink')
assert.equal(folded.name,'Pink ticket')
assert.equal(folded.illustration.pose,'make')
assert(!/huh/i.test(folded.intro))
fixture=[good]
const details=[{source:'the green frog',item:'bear',color:'pink',motion:'perch'}]
reviewOverride={stageNotes:{place:'Kyoto',targetColor:'pink',objective:''},challenge,illustration:{...detailed,details,pose:'near'},gestures:[]}
const mixed='We wore pink shirts and tried to win the green frog in Kyoto but we missed the train.'
const corrected=(await send({consent:true,memory:mixed}))[1].plan
assert.equal(corrected.color,'green')
assert.equal(corrected.illustration.pose,'auto')
assert.deepEqual(corrected.illustration.details,[])
reviewOverride=null
briefError=true
assert.deepEqual((await send())[1].plan,{...example,edition:2,challenge,illustration})
briefError=false
const limited={ip:'throttled',env:{...env,PYS_VISITOR_LIMIT:'12'}}
for(const delta of [{pace:'hyper'},{rounds:7},{payoff:'<script>'},{twist:'unknown'}]){
 assert.equal(validStory({...example,challenge:{...challenge,...delta},illustration},example.id),false)
}
assert.equal(validStory({...example,challenge,illustration:{...illustration,icon:{source:'frog',rows:['invalid']}}},example.id),false)
for(let j=0;j<12;j++)assert.equal((await send(ask,limited))[0],200)
const beforeConserve=requests
const usedToday=db.prepare("SELECT hits FROM gift_rate WHERE bucket LIKE 'scene:day:%'").get().hits
assert.equal((await send(ask,{env:{...env,PYS_SCENE_DAILY_LIMIT:String(usedToday+10)}}))[0],200)
assert.equal(requests,beforeConserve+3)
const prior=requests
const [visitorCode,visitorInfo]=await send(ask,limited)
assert.equal(visitorCode,429)
assert.equal(visitorInfo.reason,'visitor')
assert.equal(visitorInfo.resetAt%600000,0)
const [dayCode,dayInfo]=await send(ask,{env:{...env,PYS_SCENE_DAILY_LIMIT:'1'}})
assert.equal(dayCode,429)
assert.equal(dayInfo.reason,'daily')
assert.equal(dayInfo.resetAt%86400000,0)
assert.equal((await send(ask,{env:{...env,PYS_SCENE_DAILY_LIMIT:'1'}}))[0],429)
assert.equal((await send(ask,{env:{...env,PYS_SCENE_DAILY_LIMIT:undefined}}))[0],429)
assert.equal(requests,prior)
assert(!JSON.stringify(db.prepare('SELECT * FROM gift_rate').all()).match(/throttled|Kyoto|green frog|test-credential/))
assert(validStory(example,136))
assert(!validStory(example,0))
assert.equal(storySchema().properties.evidence,undefined)
// The feeling only comes from a fixed list, and only that sentence is added.
fixture=[good]
assert.equal((await send({consent:true,memory,mood:'quiet'}))[0],200)
assert.match(firstPass.body.instructions,/feel quiet/)
assert.equal((await send({consent:true,memory,mood:'angry'}))[0],400)
assert.equal((await send({consent:true,memory,mood:'constructor'}))[0],400)
console.log('Five passes, opt-in writing, privacy, language, validation, retry, daily and visitor limits passed',requests,'mock calls',Math.round(bytes/requests),'bytes per request')

// PYS_MODEL chooses the model that designs a game, and the answer names it.
{
 const asked=[],inner=globalThis.fetch
 globalThis.fetch=async(url,opts)=>{asked.push(JSON.parse(opts.body).model);return inner(url,opts)}
 const call=async settings=>{
  asked.length=0
  const request=new Request(origin+'/api/scene',{method:'POST',headers:{origin,'Content-Type':'application/json','cf-connecting-ip':'model-'+(ip++)},body:JSON.stringify(ask)})
  return design(request,settings,origin,r=>r.text())
 }
 let res=await call({...env,PYS_MODEL:'gpt-6.2-astra'})
 assert.equal(res.status,200);assert(asked.length&&asked.every(model=>model==='gpt-6.2-astra'),asked.join());assert.equal(res.headers.get('x-scene-model'),'gpt-6.2-astra')
 res=await call(env)
 assert.equal(res.status,200);assert(asked.every(model=>model==='gpt-6.2-sol'));assert.equal(res.headers.get('x-scene-model'),'gpt-6.2-sol')
 globalThis.fetch=inner
 console.log('The chosen model designs the game and the answer names it.')
}
