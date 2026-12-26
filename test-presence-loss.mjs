// Synthetic controls only. Run node --test test-presence-loss.mjs.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {storySchema,validStory,memoryLines,vigilContext,quietPlan,playableDraft} from './scene-design.mjs'
import {memorySearch} from './memory-search.mjs'

// The editor embeds the fallback in its own closure. No Worker globals.
const local=Function([storySchema,validStory,memoryLines,vigilContext].map(String).join('\n')+'\nreturn '+quietPlan.toString())()
const placements=[
 ['near','After the funeral you sat next to me on the porch all night. My phone rang once. Neither of us spoke.'],
 ['near','I will never forget how you sat beside me while my phone kept ringing.'],
 ['near','You called me by my childhood nickname as you held my hand.'],
 ['near','You held my hand while I was on the phone with the doctor.'],
 ['near','We started on the phone, then you came over and sat beside me.'],
 ['near','Tu es resté à côté de moi. Ton téléphone a sonné.'],
 ['near','Nos sentamos juntos en el hospital. Mi teléfono sonó una vez.'],
 ['near','你坐在我身边，我们一起等医院的电话。'],
 ['near','等電話時你一直握著我的手。'],
 ['apart','You phoned me every night after the move.'],
 ['apart','We left the video call on and drifted off across two time zones.'],
 ['apart','We kept our voice call going as you fell asleep.'],
 ['apart','Nous avons laissé la visio en cours toute la nuit.'],
 ['apart','Dejamos la videollamada abierta hasta el amanecer.'],
 ['apart','我们在不同的时区一起看月亮。'],
 ['apart','It was my first night alone. You stayed on the phone with me until sunrise.'],
 ['apart','We hugged goodbye, then we spoke over a video call.'],
 ['apart','Nous sommes restés au téléphone sans parler, chacun chez soi.'],
 ['apart','Tras la operación, llamaste desde Madrid. Me acompañaste por videollamada hasta el amanecer.'],
 ['apart','你在电话里陪我到天亮。'],
 ['apart','我們通著視訊電話直到天亮。']
]
test('Worker and embedded editor agree on direct contact across four languages',()=>{
 for(const [together,text] of placements){
  const reversed={together:together==='near'?'apart':'near'}
  assert.equal(vigilContext(text,reversed).together,together,text)
  assert.equal(local(text)?.vigil.together,together,text)
  assert.deepEqual(local(text),quietPlan(text),text)
 }
})
test('A phone noun, a nickname, and a negated interaction do not override a supported choice',()=>{
 for(const [together,text] of [
  ['near','My phone rang. I ignored it.'],['near','You called me Moon.'],
  ['near','We never left the video call on.'],['near','We never had a video call.'],['near','You were on the phone with your mother.'],
  ['near','I hoped we could chat but we never FaceTimed.'],
  ['apart','I wished you had been next to me.'],['apart','We were not in the same room.'],
  ['apart','A letter arrived every Sunday.'],['apart','I almost took your hand.']
 ])assert.equal(vigilContext(text,{together}).together,together,text)
})
test('Time at the beginning stays separate from time at the end',()=>{
 for(const [text,to] of [
  ['We never stayed until dawn.','night'],
  ['We sat together that morning until sunset.','dusk'],
  ['You waited at the station with me until sunrise.','dawn'],
  ['That morning you made coffee. We talked all night.','night'],
  ['Au téléphone jusqu’à l’aube.','dawn'],
  ['Por videollamada hasta el amanecer.','dawn'],
  ['我们并肩坐到天亮。','dawn'],
  ['你在电话里陪我到日落。','dusk']
 ])assert.equal(local(text)?.vigil.to,to,text)
})
test('Playable draft corrects an incidental phone without changing the author’s words',()=>{
 const [together,text]=placements[0]
 const q=quietPlan(text),evidence='you sat next to me'
 const draft={...q,evidence,vigil:{...q.vigil,together:'apart'}}
 for(const key of ['edition','challenge','illustration','sharing'])delete draft[key]
 const p=playableDraft(draft,text)?.plan
 assert.equal(p?.vigil.together,together)
 assert.deepEqual(p.vigil.beats,q.vigil.beats)
})

function search(memory,item){
 return memorySearch({memory,item,name:item,prop(){},p:{mode:'find',edition:2,item,name:item,scene:'park',ending:memory.split(/[.。]/).filter(Boolean).at(-1)}})
}
const missing=[
 ['watch','We spent all morning searching the bleachers for my watch after graduation. It never turned up.'],
 ['key','We looked all over the car for my keys. We never saw them again.'],
 ['key','My keys never turned up.'],
 ['key','I will never forget searching the stadium for my keys. They never showed up.'],
 ['glasses','We searched the park for my glasses. Still missing.'],
 ['key','Après le concert, on a cherché ma clé dans le vestiaire. On ne l’a jamais retrouvée.'],
 ['key','Nous avons perdu nos clefs. Nous ne les avons pas retrouvées.'],
 ['watch','J’ai cherché ma montre sous le lit, sans succès.'],
 ['glasses','On a perdu les lunettes. Elles sont restées introuvables.'],
 ['glasses','Buscamos mis gafas rojas por todo el patio del colegio. Nunca las encontramos.'],
 ['watch','Perdí mi reloj en la feria. Nunca apareció.'],
 ['key','Busqué mis llaves debajo del asiento. No las encontré.'],
 ['scarf','Buscamos la bufanda sin éxito.'],
 ['mitten','在花市，我们找了半天那只黄色手套，最后也没找到。'],
 ['watch','我们到处找那块手表，始终没能找到。'],
 ['key','我的鑰匙不見了，最後沒有找回來。'],
 ['headphones','我把耳机弄丢了，再也没找到。']
]
test('All search spots can be checked without inventing a recovery, a prize or points',()=>{
 for(const [item,text] of missing){
  const spec=search(text,item)
  assert.equal(spec?.facts.outcome,'missing',text)
  assert.ok(spec.quiet&&spec.noBurst&&spec.noRush,text)
  const fail=()=>assert.fail('unexpected score for '+text)
  let finished=0
  const host={live:true,left:spec.waves[0],age:0,add:fail,bonus:fail,slip:fail,finishWave(){finished++}}
  const world=spec.make(host)
  for(let i=0;i<400&&!finished;i++){world.bot();host.age+=.05;host.left-=.05;world.step(.05)}
  const s=world.status()
  assert.deepEqual([finished,s.end,s.discovered,s.checked],[1,'missing',false,s.spots],text)
 }
})
test('A later explicit discovery still resolves the right item',()=>{
 for(const [item,text] of [
  ['key','We searched the hall for my key. We had no luck. Then you found it.'],
  ['watch','We looked everywhere for my watch. You found it in my backpack.'],
  ['watch','On a cherché ma montre. Tu l’as retrouvée.'],
  ['key','Nous avons perdu nos clés, puis nous les avons retrouvées.'],
  ['key','Perdí las llaves. Luego las encontré.'],
  ['watch','Buscamos mi reloj. Lo encontraste.'],
  ['key','我们找了半天钥匙，后来终于找回来了。']
 ])assert.equal(search(text,item)?.facts.outcome,'found',text)
})
test('A photo, another possession or a guess never proves recovery',()=>{
 for(const [item,text] of [
  ['watch','We searched the room for my watch. You found your key.'],
  ['watch','We lost the watch. A different watch turned up.'],
  ['key','We lost a key. We found a photo of it.'],
  ['key','J’ai perdu ma clé. Une autre clé est apparue.'],
  ['key','On a perdu la clé. J’ai pensé l’avoir retrouvée.'],
  ['watch','Perdí el reloj. Pensé que lo encontré.'],
  ['watch','Buscamos mi reloj. Encontré una foto del reloj.'],
  ['key','我丢了钥匙，后来找到了另一把钥匙。']
 ]){
  const f=search(text,item)?.facts
  assert.ok(f,text)
  assert.notEqual(f.outcome,'found',text)
 }
})
test('Avoid phantom searches for unrelated objects, puzzles, straps and cases',()=>{
 for(const [item,text] of [
  ['key','I almost lost my keys.'],['key','I never searched the room for my keys.'],
  ['watch','I lost my watch strap.'],['watch','I lost the match while wearing a watch.'],
  ['watch','We searched the attic for a photo of my watch.'],['key','We searched for a book under the keys.'],
  ['key','Je n’ai jamais perdu ma clé.'],['watch','No perdí mi reloj.'],
  ['watch','我没有弄丢手表。'],['watch','我的手表带丢了。']
 ])assert.equal(search(text,item),null,text)
})
