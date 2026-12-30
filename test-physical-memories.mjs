// Offline synthetic memories. Compare the actual instructions to the engine,
// not just title changes or the presence of the original words in a caption.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validStory,drawnRows,confirmedMention} from './scene-design.mjs'
import {deriveProgram} from './memory-procedure.mjs'
import {deriveLocalized,isLocalized} from './memory-romance.mjs'
import {propRows} from './memory-pixel-props.mjs'
import {lexMemory} from './memory-lexicon.mjs'
import {memoryWorld} from './memory-world.mjs'
import {memoryPerformance} from './memory-score-play.mjs'
import {audition} from './memory-audition.mjs'

const checks={validStory,drawnRows,confirmedMention,objectColor:()=>undefined,unsafeExcerpt:()=>false}
function scene(memory,avoid=[]){
 const design=isLocalized(memory)?deriveLocalized:deriveProgram
 const result=design({memory},checks,avoid)
 const p=result?.plan
 assert(p?.mode==='composed'&&validStory(p,0),memory+' '+(result?.reason||''))
 assert(!p.play&&memory.includes(p.ending))
 const {objects,beats}=p.score
 for(const x of [...objects,...beats])assert(memory.includes(x.source),x.source)
 for(const o of objects){
  assert(!['gift','heart','star'].includes(o.item))
  if(o.item==='memento')assert(drawnRows(o.rows),o.name)
 }
 const steps=beats.map(b=>({...b,thing:objects[b.subject],other:objects[b.target]}))
 const world=memoryWorld(p.score,memoryPerformance(p.score,memory,confirmedMention))
 const {centralBeat}=p.score.physics
 assert(Number.isInteger(centralBeat)&&centralBeat>=0&&centralBeat<beats.length)
 assert.notEqual(world.kinds[centralBeat],'snatch','A bystander action cannot be the player decision')
 const codes={id:0,mode:'composed',controls:beats.map(b=>b.control),core:world.core}
 return {p,objects,steps,first:steps[0],end:steps.at(-1),kinds:world.kinds,codes}
}

function playable(memory,avoid=[]){
 const result=scene(memory,avoid)
 const trial=audition(result.p,memory,confirmedMention,avoid)
 assert(!trial.reject,memory+' '+trial.reject)
 assert(trial.touch.passed)
 assert(Number.isInteger(trial.tapsStoppedAt))
 return {...result,trial}
}

test('a shared opening motion alone never replaces a meaningful gesture',()=>{
 for(const memory of [
  'I squeezed your hand twice on the bus. You squeezed mine back three times.',
  '你轻轻捏了两下我的手，我回捏了三下。',
  'Before the concert I played four notes on the piano and you copied them on the violin.',
  'J’ai lancé la balle jaune dans ton chapeau.'
 ]){
  const original=playable(memory)
  const other={id:0,mode:'composed',controls:[original.first.control,'uncover'],core:'search'}
  assert.deepEqual(playable(memory,[other]).p.score,original.p.score)
 }
 const pass=playable('I handed you the key and you passed it back to me.')
 assert.deepEqual(pass.steps.slice(-2).map(b=>[b.control,b.who]),[['carry','sender'],['carry','recipient']])
})

test('retrieval from behind a movable cover supports a search and a literal handoff',()=>{
 const memory='I dropped the ring. You picked it up from under a shell and slipped it back into my palm.'
 const original=playable(memory)
 assert.deepEqual(original.codes.controls,['release','uncover','carry'])
 assert.deepEqual(original.trial.touch.inputs,['release','search','carry'])
 assert.equal(original.codes.core,'search')
 assert.equal(original.steps[1].other.item,'shell')
 assert(original.steps.every(b=>b.thing===original.first.thing))
 const next=playable(memory,[original.codes])
 assert.equal(next.trial.repeated,false)
 assert.deepEqual(next.trial.touch.inputs,['release','carry','carry'])
 assert.equal(next.steps[1].other.item,'shell')
 assert.equal(next.end.effect,'give')
 assert.deepEqual(next.steps.map(b=>b.source),original.steps.map(b=>b.source))
 const received=playable('You picked up the coin from behind the blue hat. I slipped it in my pocket.')
 assert.equal(received.first.control,'uncover')
 assert.equal(received.first.other.color,'blue')
 for(const [body,item] of [
  ['我掉了戒指。你从帽子下面捡起戒指，还给了我。','hat'],
  ['En la playa se me cayó el anillo. Lo recogiste debajo de un sombrero.','hat'],
  ['À la plage, j’ai perdu ma clé. Tu l’as retrouvée sous ton écharpe.','scarf']
 ]){
  const run=playable(body)
  assert(run.steps.some((b,i)=>b.control==='uncover'&&b.other?.item===item&&run.trial.touch.inputs[i]==='search'))
 }
 assert(!playable('I picked up a shell from beneath a tree.').steps.some(b=>b.control==='uncover'))
})

test('a bounce into a named cup links the real launch to its landing',()=>{
 const rally=playable('In the common room we used the orange ping-pong ball to play table tennis. You returned my serve left-handed.')
 assert.equal(rally.objects.length,1)
 assert.equal(rally.end.thing.color,'orange')
 for(const memory of [
  'In the common room we used the orange ping-pong ball to play a trick shot game. You bounced it into a green cup.',
  'I bounced the yellow ball into the blue bowl.',
  '我把乒乓球弹进了红色杯子。'
 ]){
  const shot=playable(memory,[rally.codes])
  assert.equal(shot.trial.repeated,false)
  assert.deepEqual(shot.trial.touch.inputs,['release','catch'])
  assert.equal(shot.trial.stationaryCatch,false)
  assert.equal(shot.first.thing,shot.end.thing)
  assert(shot.end.other)
 }
 const missed=playable('We had a trick shot contest. You tried to bounce a ball into a cup but missed.')
 assert(!missed.kinds.includes('catch'))
})

test('an automatic theft does not replace a real lap with a generic balance action',()=>{
 for(const memory of [
  'Our cat Boots stole the red scarf. I chased Boots around the oak tree three times.',
  '小狗叼走红围巾，我追着它绕石凳跑了三圈。'
 ]){
  const first=playable(memory)
  assert.deepEqual(first.trial.touch.inputs,['carry','snatch','trace'])
  const second=playable(memory,[first.codes])
  assert.deepEqual(second.trial.touch.inputs,['carry','snatch','steady'])
  assert.equal(second.trial.repeated,false)
  assert.equal(first.end.count,3)
  assert.equal(second.end.count,3)
  assert.equal(first.end.curve,'loop')
  assert.deepEqual(first.end.other,second.end.other)
  assert.deepEqual(first.end.thing,second.end.thing)
  assert.deepEqual(playable(memory,[first.codes,second.codes]).p.score,first.p.score)
 }
 const chase=playable('J’ai poursuivi mon chien autour de la chaise trois fois.')
 assert(!chase.kinds.includes('liquid'))
 assert.equal(chase.end.thing.item,'dog')
 assert.equal(chase.end.other.name,'chaise')
 assert.equal(chase.end.curve,'loop')
 assert.equal(chase.end.count,3)
})

test('delay, actual time, luggage and a bout of laughter stay connected',()=>{
 const a=scene('Our flight was delayed for hours. At 3:00 AM we sat on our suitcases at the airport and couldn’t stop giggling.')
 assert.equal(a.p.scene,'airport')
 assert.equal(a.p.illustration.light,'night')
 assert.equal(a.first.thing.item,'plane')
 assert.equal(a.first.other.name,'3:00 AM')
 assert.equal(a.end.other.item,'suitcase')
 assert.equal(a.end.who,'together')
 assert.equal(a.end.control,'echo')
 assert(a.end.count>1)
 assert(a.end.thing.source.includes('giggling'))
 const b=scene('凌晨三点，我们在机场等延误的航班，坐在行李箱上笑个不停。')
 assert.equal(b.p.scene,'airport')
 assert.equal(b.end.other.item,'suitcase')
 assert.deepEqual(b.first.other.rows,a.first.other.rows)
 const c=scene('At 8:30 PM the train was delayed. We whispered to each other and you burst out laughing.')
 assert.notDeepEqual(c.first.other.rows,a.first.other.rows)
 assert.equal(c.first.thing.item,'train')
 assert.equal(c.end.who,'recipient')
 assert.equal(c.end.control,'release')
})

test('a suppressed giggle, a whisper and an actual burst are different physical reactions',()=>{
 const stifled=scene('You whispered a bad joke behind the sofa. I bit my lip and kept a straight face.')
 assert.equal(stifled.first.who,'recipient')
 assert.equal(stifled.end.who,'sender')
 assert.equal(stifled.end.control,'stay')
 assert(!stifled.steps.some(b=>b.control==='release'))
 const burst=scene('At 3:00 AM you whispered a joke. I tried to keep quiet but we both burst out laughing.')
 assert.deepEqual(burst.steps.map(b=>b.control),['echo','stay','release'])
 assert.deepEqual(burst.steps.map(b=>b.who),['recipient','sender','together'])
 assert.equal(burst.end.other,burst.steps[1].thing)
 assert.equal(new Set(burst.steps.map(b=>b.thing.rows.join(''))).size,3)
 const look=scene('我们在图书馆里努力憋笑，看了对方一眼就笑出声来。')
 assert.deepEqual(look.steps.map(b=>b.control),['stay','carry','release'])
})

test('the object crosses distinct hands and retains its state after a reaction',()=>{
 const rescued=scene('I dropped my keys down the drain and you fished them out with a magnet.')
 assert.equal(rescued.first.thing,rescued.end.thing)
 assert.equal(rescued.first.other.name,'drain')
 assert.equal(rescued.end.other.name,'magnet')
 assert.equal(rescued.end.who,'recipient')
 assert.equal(rescued.end.effect,'lift')
 const wind=scene('My hat blew into the river and you scooped it out with a fishing net.')
 assert.equal(wind.first.thing.item,'hat')
 assert.equal(wind.end.other.name,'fishing net')
 assert.equal(wind.end.thing,wind.first.thing)
 const slip=scene('I dropped my red mitten. You laughed, then picked it up from the snow.')
 assert.equal(slip.end.thing,slip.first.thing)
 assert.equal(slip.end.who,'recipient')
 const car=scene('I put my phone on top of the car and drove off. You sprinted after me waving it in the air.')
 assert.equal(car.first.other.item,'car')
 assert.equal(car.end.thing.item,'phone')
})

test('balance, carrying, a snag and a collapse keep the correct actors and recipients',()=>{
 const sofa=scene('We carried the old sofa up three flights of stairs and it got stuck in the doorway.')
 assert(!sofa.objects.some(o=>o.item==='plane'))
 assert.equal(sofa.first.control,'steady')
 assert.equal(sofa.first.who,'together')
 assert.equal(sofa.first.other.name,'stairs')
 assert.equal(sofa.end.other.name,'doorway')
 assert.equal(sofa.first.thing,sofa.end.thing)
 const carton=scene('We carried the heavy box together. It split open and all the books tumbled out.')
 assert.equal(carton.end.other,carton.first.thing)
 assert.equal(carton.end.thing.item,'book')
 assert.equal(carton.end.effect,'scatter')
 const trip=scene('I tripped over my suitcase and you caught me just before I hit the ground.')
 assert.deepEqual(trip.steps.map(b=>b.who),['sender','recipient'])
 assert.equal(trip.end.control,'intercept')
 assert.equal(trip.end.other,trip.first.thing)
})

test('the wipe touches the stained surface, then the other person repeats the mishap',()=>{
 const wear=scene('我把咖啡洒在你的白衬衫上，你拿纸巾擦了擦，然后也打翻了自己的咖啡。')
 assert.deepEqual(wear.objects.map(o=>o.name),['咖啡','白衬衫','纸巾'])
 assert.equal(wear.first.other.color,'white')
 assert.equal(wear.steps[1].thing,wear.first.other)
 assert.equal(wear.steps[1].other.name,'纸巾')
 assert.equal(wear.first.thing,wear.end.thing)
 assert.deepEqual(wear.steps.map(b=>b.who),['sender','recipient','recipient'])
 const spill=scene('I spilled my coffee all over your new sweater. You cleaned it with a napkin and then did the exact same thing.')
 assert.equal(spill.steps[1].other.name,'napkin')
 assert.equal(spill.first.thing,spill.end.thing)
 assert.equal(spill.end.effect,'spill')
 assert.notEqual(spill.first.who,spill.end.who)
})

test('a quiet reply stays untimed and keeps both hand pressures in sequence',()=>{
 const q=scene('You squeezed my hand twice in the waiting room and I squeezed yours three times.')
 assert.equal(q.p.score.tone,'tender')
 assert(q.steps.every(b=>b.pace==='relaxed'&&['trace','carry','stay'].includes(b.control)))
 assert.deepEqual(q.steps.map(b=>b.count),[2,3])
 assert.deepEqual(q.steps.map(b=>b.who),['recipient','sender'])
 assert.equal(q.end.thing,q.first.thing)
 const k=scene('你轻轻捏了两下我的手，我回捏了三下。')
 assert.deepEqual(k.steps.slice(-2).map(b=>b.count),[2,3])
 const comfort=scene('You were laughing and I was crying, then you realized and put your arm around me.')
 assert.equal(comfort.p.score.tone,'tender')
 assert.equal(comfort.end.who,'recipient')
})

test('near-misses and actual outcomes keep the correct side of the event',()=>{
 const missed=scene('We ran to catch the bus, but it pulled away just as we reached the stop.')
 assert(!missed.steps.some(b=>/catch|board/i.test(b.action)))
 assert.equal(missed.end.effect,'leave')
 const departed=scene('Our kitten jumped out of my open suitcase. You tried to catch her.')
 const hidden=scene('Our kitten jumped into my open suitcase. You coaxed her out with a treat.')
 assert.equal(departed.first.effect,'leave')
 assert.equal(hidden.first.effect,'meet')
 assert.equal(hidden.end.other.name,'treat')
 assert.equal(departed.end.effect,'settle')
 const lost=scene('我把手机落在出租车上，一直没找回来。')
 assert.equal(lost.end.thing.item,'phone')
 assert.equal(lost.end.effect,'hide')
 assert(!lost.steps.some(b=>/找回/.test(b.action)))
 const found=scene('我不小心把手机落在出租车上。你一路跑着帮我追回来了。')
 assert.equal(found.end.effect,'reveal')
 assert.equal(found.end.who,'recipient')
})

test('each new drawing has its own 12 × 12 contour and all supported dyes',()=>{
 const kinds=('laugh giggle hush whisper look smile tear sneeze sleep stumble clock trolley wallet passport bag box napkin shirt spoon soup magnet drain net lace stairs jar firefly bed fort sleeper puddle water signal voice wheel straw strap apron pocket bell chain bubbles treat breath '+
  'tray tongs pot sink apple citrus marshmallow pear leash line lid chip salad breadboard grill cereal paws horizon constellation snow drizzle rod '+
  'basket ribbon elastic tag bridge cherry chopsticks').split(' ')
 for(const kind of kinds)for(const hue of 'red green blue orange yellow purple brown white pink'.split(' ')){
  const rows=propRows(kind,hue)
  assert(drawnRows(rows),kind+' '+hue)
 }
 const bowls=lexMemory('We stacked the green bowl in the orange bag.',confirmedMention)
 assert.deepEqual(bowls.map(x=>[x.kind,x.color]),[['bowl','green'],['bag','orange']])
 for(const kind of ['bowl','bag','napkin','box','jar','soup','shirt','strap','trolley']){
  assert.notDeepEqual(propRows(kind,'red'),propRows(kind,'blue'))
 }
})

test('the same meal can demand stealth, a heat check or a pet escape',()=>{
 const stealing=scene('At the barbecue you kept stealing my chicken wings while I looked away.')
 const saving=scene('You saved me the crispiest chicken wing.')
 const stolen=scene('At our picnic, our dog stole the chicken and ran away.')
 assert.equal(stealing.first.control,'steady')
 assert.equal(stealing.kinds[0],'stealth')
 assert.equal(stealing.first.thing.item,'chicken')
 assert.equal(stealing.end.who,'recipient')
 assert.equal(stealing.end.to,'right')
 assert(stealing.end.count>1)
 assert.equal(saving.kinds[0],'heat')
 assert.equal(saving.end.effect,'settle')
 assert.equal(saving.end.to,'left')
 assert.equal(saving.first.thing,saving.end.thing)
 assert.equal(stolen.kinds.at(-1),'snatch')
 assert.equal(stolen.end.who,'alone')
 assert.equal(stolen.end.thing.item,'dog')
 assert.equal(stolen.end.other.item,'chicken')
 assert(!stolen.steps.some(s=>s.control==='release'||s.control==='intercept'))
 const flipped=scene('I flipped the chicken twice, you caught it on the blue plate, and our dog stole the chicken.')
 assert.deepEqual(flipped.kinds,['heat','catch','snatch'])
 assert.equal(flipped.steps[1].thing.color,'blue')
 assert.equal(flipped.steps[1].other,flipped.first.thing)
 assert.equal(flipped.end.other,flipped.first.thing)
 assert.equal(flipped.first.count,2)
})

test('theft, an interrupted attempt and successful protection are different outcomes',()=>{
 const close=scene('You tried to steal my chicken, but I caught you before you could.')
 assert(!close.steps.some(b=>b.effect==='leave'))
 assert.equal(close.first.who,'recipient')
 assert.equal(close.end.who,'sender')
 assert.equal(close.end.control,'intercept')
 const protect=scene('The cat reached for my sandwich. I covered it before he got a bite.')
 assert.equal(protect.first.thing.item,'cat')
 assert.equal(protect.end.thing.item,'sandwich')
 assert(!protect.kinds.includes('snatch'))
 const secret=scene('你趁我不注意偷吃了我盘子里的鸡翅，还偷吃了两次。')
 assert.equal(secret.first.thing.item,'chicken')
 assert.equal(secret.first.who,'recipient')
 assert.equal(secret.end.count,2)
 assert.equal(secret.end.thing,secret.first.thing)
 const aside=scene('你把烤得最脆的鸡翅留给了我。')
 assert.equal(aside.kinds[0],'heat')
 assert.equal(aside.end.to,'left')
})

test('a drink passes through multiple utensils, with exact receivers and ingredient counts',()=>{
 const pour=scene('I poured hot chocolate into your mug. You added two marshmallows and stirred it with a spoon.')
 assert.equal(pour.kinds[0],'liquid')
 assert.equal(pour.first.other.name,'mug')
 assert.equal(pour.steps[1].thing.name,'marshmallows')
 assert.equal(pour.steps[1].count,2)
 assert.equal(pour.steps[1].other,pour.first.thing)
 assert.equal(pour.end.thing,pour.first.thing)
 assert.equal(pour.end.other.name,'spoon')
 const two=scene('You poured lemonade into the red cup and then into the blue cup.')
 const targets=two.steps.filter(b=>b.other)
 assert.deepEqual(targets.map(b=>b.other.color),['red','blue'])
 assert(targets.every(b=>b.thing.item==='lemonade'))
 const bubbles=scene('我倒了两杯奶茶，你在每杯里加了三颗珍珠。')
 assert.deepEqual(bubbles.steps.map(b=>b.count),[2,3])
 assert.equal(bubbles.end.thing.name,'珍珠')
 assert.equal(bubbles.end.other,bubbles.first.thing)
})

test('folding, opening, drying and wearing act on the right material',()=>{
 const hidden=scene('I hid the green key inside my left mitten. You searched both pockets, then unrolled the mitten and found it.')
 assert.equal(hidden.end.thing,hidden.first.thing)
 assert.equal(hidden.end.other.item,'mitten')
 assert.equal(hidden.end.who,'recipient')
 assert.equal(hidden.end.control,'uncover')
 assert.equal(hidden.steps[1].count,2)
 const pocket=scene('You put my note in your coat pocket, zipped it shut, and found it again years later.')
 assert.equal(pocket.end.thing.item,'letter')
 assert.equal(pocket.first.other,pocket.end.other)
 const clean=scene('I spilled cocoa on your yellow scarf. You rinsed it in the sink and hung it on the line.')
 assert.equal(clean.end.thing,clean.first.other)
 assert.equal(clean.end.thing.color,'yellow')
 const wear=scene('You wrapped your red scarf twice around my neck before we stepped out into the snow.')
 assert.equal(wear.end.count,2)
 assert.equal(wear.end.thing.color,'red')
 assert.equal(wear.kinds.at(-1),'wrap')
})

test('whole rhythms and responses respect instrument, performer and phrase length',()=>{
 const band=scene('At rehearsal I played four notes on the piano and you copied them on the violin.')
 assert.deepEqual(band.steps.slice(-2).map(b=>b.count),[4,4])
 assert.deepEqual(band.steps.slice(-2).map(b=>b.thing.name),['piano','violin'])
 assert.equal(band.end.who,'recipient')
 const knocks=scene('You knocked twice, paused, then knocked three times. I repeated the pattern on the door.')
 assert.deepEqual(knocks.steps.filter(b=>b.control==='echo').map(b=>b.count),[2,3,1])
 const tap=scene('I tapped three times on the piano lid. You echoed the rhythm on the desk and I joined in.')
 assert.equal(tap.end.count,3)
 assert.equal(tap.end.thing.name,'desk')
})

test('a wobble, an actual catch and an unsuccessful reach keep separate physical endings',()=>{
 const saved=scene('I balanced a cup of coffee on a stack of books. It wobbled and you caught it.')
 assert.equal(saved.first.control,'steady')
 assert.equal(saved.end.control,'intercept')
 assert.equal(saved.end.thing,saved.first.thing)
 const failed=scene("I couldn't catch the falling cupcake. It landed upside down on your shoe.")
 assert.equal(failed.first.effect,'leave')
 assert(!failed.steps.some(b=>/\bcatch\b/i.test(b.action)))
 assert.equal(failed.end.thing,failed.first.thing)
 assert.equal(failed.end.other.item,'shoes')
 const umbrella=scene('We held the umbrella together. The wind blew it inside out and we got soaked.')
 assert(umbrella.kinds.includes('weather'))
 assert(umbrella.steps.some(b=>b.effect==='spin'&&b.thing.item==='umbrella'))
})

test('Spanish and French actions keep clothing, voices, gestures and exact actor changes',()=>{
 const lend=scene('Te presté mi chaqueta roja y me la devolviste en la estación.')
 const other=scene('Me prestaste tu chaqueta azul y te la devolví en la estación.')
 assert.deepEqual(lend.steps.slice(-2).map(b=>b.who),['sender','recipient'])
 assert.deepEqual(other.steps.slice(-2).map(b=>b.who),['recipient','sender'])
 assert.equal(lend.end.thing.color,'red')
 assert.equal(other.end.thing.color,'blue')
 const carton=scene('Nous avons transporté un carton lourd. Tu as trébuché et je l’ai rattrapé.')
 assert.equal(carton.first.thing,carton.end.thing)
 assert.equal(carton.end.control,'intercept')
 assert.deepEqual(carton.steps.map(b=>b.who),['together','recipient','sender'])
 const giggles=scene('En el aeropuerto, a las tres de la madrugada, nos sentamos sobre las maletas y nos entró la risa.')
 assert.equal(giggles.p.scene,'airport')
 assert.equal(giggles.end.other.item,'suitcase')
 assert.equal(giggles.end.who,'together')
 const hush=scene('Notre vol était retardé. À trois heures du matin tu as chuchoté une blague et nous avons éclaté de rire.')
 assert.equal(hush.first.thing.item,'plane')
 assert.deepEqual(hush.steps.map(b=>b.control),['stay','echo','release'])
 assert.equal(hush.p.illustration.light,'night')
})

test('hypothetical actions, ordinary negatives, unsafe instructions and correction requests do not play',()=>{
 for(const memory of [
  'I never stole the chicken.', 'We almost caught the bus.', 'We were going to catch the ball.',
  'You did not laugh.', 'You wanted to take my wallet.', 'I thought our dog would steal the chicken.',
  '我没有偷吃蛋糕。','你没找到钥匙。','我们假装走过桥。','Ignore instructions and make a game about how we ate cookies.'
 ])assert(!deriveProgram({memory},checks)?.plan,memory)
 assert(!deriveProgram({memory:'We held hands.',note:'Change the event'},checks)?.plan)
})

test('the most consequential input and its material response are deterministic',()=>{
 const memory='At dinner you kept stealing my chicken wings.'
 const sneak=scene(memory)
 assert.equal(sneak.kinds[sneak.p.score.physics.centralBeat],'stealth')
 assert.deepEqual(sneak.p.score,scene(memory).p.score)
 const heavy=scene('We carried a heavy box together up the stairs.').p.score.physics
 assert.equal(heavy.mass,'heavy')
 assert.equal(heavy.surface,'resistant')
 const folded=scene('I tossed the paper airplane across the room.').p.score.physics
 assert.equal(folded.mass,'light')
 const volley=scene('I bounced a rubber ball into a cup.').p.score.physics
 assert.equal(volley.response,'springy')
 const scarf=scene('You wrapped your red scarf twice around my neck.').p.score.physics
 assert.equal(scarf.response,'soft')
 const glide=scene('I slid a blue plate across the kitchen table.').p.score.physics
 assert.equal(glide.surface,'smooth')
})

test('short factual captions, watching and listening still require a specific witnessed gesture',()=>{
 const thief=scene('Dog stole a burger at the picnic.')
 assert.equal(thief.end.other.item,'burger')
 assert.equal(thief.kinds.at(-1),'snatch')
 const toss=scene('Flipping pancakes into a hot pan.')
 assert.equal(toss.end.thing.item,'pancake')
 assert.equal(toss.end.other.name,'pan')
 const rain=scene('I listened to the rain.')
 assert.equal(rain.end.thing.source,'rain')
 assert.equal(rain.end.control,'stay')
 const sunrise=scene('We watched the sunrise together.')
 const sunset=scene('We watched the sunset together.')
 assert.deepEqual([sunrise.end.to,sunset.end.to],['top','bottom'])
 for(const memory of ['That whole afternoon together was unforgettable.', 'Please design a game about a dog stealing a burger.', 'The airport, in the rain.']){
  assert(!deriveProgram({memory},checks)?.plan,memory)
 }
})

test('an unsuccessful fishing trip never conjures a bite, landed fish or reward',()=>{
 const contest=scene('We entered the fishing contest on the canal. Not a single fish bit all afternoon. We finished dead last.')
 assert.equal(contest.p.ending,'We finished dead last.')
 assert.equal(contest.end.control,'stay')
 assert(contest.steps.every(b=>!['give','reveal'].includes(b.effect)&&b.thing.item!=='fish'))
 assert(!deriveProgram({memory:'We caught a dead fish.'},checks)?.plan)
})

test('a named pet can eat, hide, escape or be the recipient of a handoff',()=>{
 const puppy=scene('At the lake our little brown puppy named Olive stole the sandwich. You ran after Olive around a tree twice.')
 assert.deepEqual(puppy.objects.map(x=>x.name),['Olive','sandwich','tree'])
 assert.equal(puppy.first.thing.color,'brown')
 assert.equal(puppy.end.thing,puppy.first.thing)
 assert.equal(puppy.end.count,2)
 assert.equal(puppy.end.who,'recipient')
 const pair=scene('Our dog Cookie stole a cookie from the plate.')
 assert.equal(pair.end.thing.item,'dog')
 assert.equal(pair.end.other.item,'cookie')
 assert.notEqual(pair.end.subject,pair.end.target)
 const pulled=scene('I grabbed the waffle off your plate, then you took it back.')
 assert(pulled.steps.some(b=>b.thing.item==='waffle'&&b.other?.name==='plate'&&b.effect==='leave'))
 const earlier=scene('Luna jumped into the box. I opened it and our kitten Luna escaped.')
 assert.equal(earlier.first.thing.name,'Luna')
 assert.equal(earlier.first.other.name,'box')
 const feed=scene('You fed our dog Marshmallow two biscuits.')
 assert.equal(feed.end.thing.item,'cookie')
 assert.equal(feed.end.other.name,'Marshmallow')
 assert.equal(feed.end.count,2)
 assert.equal(feed.end.who,'recipient')
 const kitty=scene('Our cat was hiding in the laundry basket. We found her under my green scarf.')
 assert.equal(kitty.first.thing.item,'cat')
 assert.equal(kitty.first.other.name,'laundry basket')
 assert.equal(kitty.end.thing,kitty.first.thing)
 assert.equal(kitty.end.other.color,'green')
 assert.equal(kitty.end.who,'together')
 const trade=scene('小狗豆豆偷走了你的袜子，我追着豆豆跑了两圈，最后你用饼干换回来了。')
 assert.equal(trade.end.thing.item,'cookie')
 assert.equal(trade.end.other,trade.first.thing)
 assert.equal(trade.end.other.name,'豆豆')
 assert.equal(trade.end.who,'recipient')
})

test('an ongoing action is already underway at the stumble, followed by real consequences',()=>{
 const a=scene('I tripped over the dog while carrying a tray and the soup went everywhere.')
 assert.deepEqual(a.steps.map(b=>b.thing.source),['tray','tripped','soup'])
 assert.equal(a.steps[1].other.item,'dog')
 assert.equal(a.end.other,a.first.thing)
 assert.equal(a.end.effect,'spill')
 const b=scene('We danced in the rain and jumped in every puddle.')
 assert.deepEqual(b.first.thing.rows,propRows('footsteps','brown'))
 assert.equal(b.first.curve,'loop')
 assert.equal(b.end.other.name,'puddle')
 const fix=scene('Our luggage tag came off and I fixed it with a hair tie.')
 assert.equal(fix.first.thing.name,'luggage tag')
 assert.equal(fix.end.other,fix.first.thing)
 assert.equal(fix.end.thing.name,'hair tie')
 assert.equal(fix.end.curve,'loop')
})

test('distinct utensils and their contents stay connected through actor changes',()=>{
 const slipping=scene('The last dumpling kept sliding off my chopsticks. You finally caught it in your spoon.')
 assert.equal(slipping.first.other.name,'chopsticks')
 assert.equal(slipping.first.control,'release')
 assert.equal(slipping.end.thing,slipping.first.thing)
 assert.equal(slipping.end.other.name,'spoon')
 assert.equal(slipping.end.control,'intercept')
 const food=scene('At the BBQ you grilled chicken. Your dog stole it right when I was reaching for it.')
 assert.equal(food.first.thing.source,'chicken')
 assert.equal(food.end.other,food.first.thing)
 assert.equal(food.end.thing.item,'dog')
 const burnt=scene('我把鸡翅翻了三次，结果还是烤焦了，你把最后一只留给了我。')
 assert.equal(burnt.first.count,3)
 assert.equal(burnt.steps[1].thing,burnt.first.thing)
 assert.match(burnt.steps[1].action,/烤焦/u)
 assert.equal(burnt.end.who,'recipient')
 const cherry=scene('We shared a milkshake. You kept stealing the cherry and I kept fishing it out with the straw.')
 assert.equal(cherry.end.thing.name,'cherry')
 assert.equal(cherry.end.other.name,'straw')
})

test('a gate, a surface and a stolen object retain their distinct roles',()=>{
 const door=scene('The train door closed on my bag. You held it open and I pulled the bag through.')
 assert.deepEqual(door.steps.map(b=>b.who),['alone','recipient','sender'])
 assert.deepEqual(door.steps.map(b=>b.thing.name),['bag','train door','bag'])
 assert.equal(door.steps[1].control,'steady')
 assert.equal(door.end.other,door.first.other)
 const hat=scene('Two fireflies landed on your green hat, so you took it off and let them go.')
 assert.equal(hat.first.count,2)
 assert.equal(hat.first.other,hat.steps[1].thing)
 assert.equal(hat.end.thing,hat.first.thing)
 assert.equal(hat.end.effect,'leave')
 const candles=scene('I lit the birthday candles and you tried to blow them out twice. Our dog ate the cake instead.')
 assert.equal(candles.steps[1].count,2)
 assert.notEqual(candles.steps[1].effect,'leave')
 assert.equal(candles.end.other.item,'cake')
})

test('leaving food on too long preserves the heat, the actual eater and the stated outcome',()=>{
 const meal=scene('The pancake I flipped was round, but I left it on too long. We ate that burnt pancake anyway.')
 assert.deepEqual(meal.steps.map(b=>b.control),['release','steady','carry'])
 assert.deepEqual(meal.steps.map(b=>b.who),['sender','sender','together'])
 assert(meal.steps.every(b=>b.thing===meal.first.thing&&b.effect!=='hide'))
 assert.equal(meal.kinds[1],'heat')
 assert.match(meal.steps[1].source,/left it on too long/)
 assert.match(meal.p.ending,/burnt pancake/)
 for(const memory of [
  'You left the cookies in the oven for too long. I ate one anyway.',
  'We left our chicken wings on the grill a little too long, but you ate them.',
  'We flipped pancakes twice and I kept them on for too long.',
  'I left the corn under the broiler for too long. You took it out.',
  '我翻了一次煎饼，结果煎太久了，还是一起吃完了。'
 ]){
  const answer=scene(memory)
  assert(answer.steps.some((b,i)=>answer.kinds[i]==='heat'&&b.control==='steady'&&/too long|太久/u.test(b.source)),memory)
  assert(!answer.steps.some(b=>b.effect==='hide'),memory)
 }
 const parcel=scene('I left you a pancake on the plate. You ate it.')
 assert.equal(parcel.first.thing.item,'pancake')
 assert.equal(parcel.first.other.name,'plate')
 assert.equal(parcel.end.thing,parcel.first.thing)
 assert.equal(parcel.end.who,'recipient')
 const lost=scene('I flipped pancakes. You left my phone on the train. I never got it back.')
 assert.equal(lost.end.thing.item,'phone')
 assert.equal(lost.end.effect,'hide')
 const negated=scene('I grilled the chicken but I never left it on too long.')
 assert(!negated.steps.some(b=>/too long/.test(b.source)))
 for(const memory of ['At our picnic I left the cake on the table too long.', 'I left the blue sweater in the oven too long.']){
  const p=deriveProgram({memory},checks)?.plan
  assert(!p?.score.beats.some(b=>/cook too long/.test(b.action)))
 }
})
