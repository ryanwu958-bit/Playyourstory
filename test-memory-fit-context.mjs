// Intentional near misses. A literal quote can belong to a sign, another
// participant or a gift. Exercise the same draft gate as the design Worker.
import test from 'node:test'
import assert from 'node:assert/strict'
import {playableDraft,validStory} from './scene-design.mjs'

function check(action,scene,item,name,core,extra='',options={},event=null){
 const memory=[core,extra].join(' ').trim()
 const direct=['find','catch','aim','journey','sequence'].includes(action)
 const d={id:17,count:3,mode:direct?action:'catalog',play:direct?null:action,scene,place:scene,
  item,name,color:'blue',actor:'none',title:name,intro:/\p{Script=Han}/u.test(core)?'还记得吗？':'Remember this?',
  ending:core,evidence:core,journey:null,recovery:null,kitchen:null,sequence:null,vigil:null,mishap:null,...options}
 const p=playableDraft(d,memory,{event})?.plan
 assert(p&&validStory(p,p.id),memory)
 assert.deepEqual([p.play||p.mode,p.scene,p.item,p.journey?.travel,p.sequence?.steps.map(s=>s.item)],
  [action,scene,item,d.journey?.travel,options.sequence?.steps.map(s=>s.item)],memory)
}
function paired(base,additions){
 for(const line of ['',...additions])test(line||base.at(-1),()=>check(...base,line))
}
paired(['stack','home','book','books','We piled up our books in my apartment.'],[
 'Your gift was a tiny Eiffel Tower key ring.',
 'Behind us hung a map of the beach.',
 'You wore your red platform shoes.',
 'I had two cinema tickets in my pocket.',
 'The top book was about an old farm.',
 'We passed the aquarium on the way there.'
])
paired(['row','lake','memento','canoe','We took turns with the oars in our canoe.'],[
 'A duck swam right beside us.',
 'The swimming club had closed for winter.',
 'We watched, from a distance, as the kids swam past.',
 'None of us swam that day.',
 'The red sign said “Swimming prohibited”.',
 'We watched the ducks swimming nearby.',
 'We never went swimming.'
])
for(const args of [
 ['row','lake','memento','barque','Nous avons pris les rames de la barque.','Personne n’a nagé ce jour-là.'],
 ['row','lake','memento','barca','Nos turnamos con los remos de la barca.','Ni tú ni yo nadamos ese día.'],
 ['herd','farm','memento','羊群','我们把羊群往羊圈里领。','你拍了拍我的肩膀。'],
 ['herd','farm','memento','geese','We led our geese through the paddock.','A handwritten sign said “Photographing birds prohibited”.'],
 ['dive','lake','memento','cove','We went for a dip in the cove.','You handed me a homemade card with “Rowing Club” in gold ink.'],
 ['snap','garden','flower','rose','You got a close-up of the rose with my camera.','Your dad planted it before we met.'],
 ['simmer','diner','shrimp','shrimp','We dipped shrimp in the bubbling pot.','It was pouring outside and my tea went cold.'],
 ['pour','home','coffee','coffee','You topped up our mugs with coffee.','My gift for you was a cooking pot for stew.'],
 ['tend','home','cactus','Flower','We watered our cactus together.','We had named it Flower.'],
 ['snap','bedroom','star','Luna','I took a picture of the star on your wall.','You named that paper star Luna.'],
 ['snap','bedroom','memento','Luna','I took a picture of your handmade star.','You called it Luna.'],
 ['herd','garden','dog','Cat','We herded the two dogs back to the yard.','The smaller dog was called Cat.']
])test(args[5],()=>check(...args))

test('Their parents took the train, the couple rode bicycles',()=>{
 const journey={travel:'bike',destination:'lighthouse',beats:['our bicycles','by sunset','the lighthouse'],pursuer:null}
 check('journey','station','bike','bicycles','We reached the lighthouse on our bicycles by sunset.','Your parents took the train.',{journey})
})
test('The handwritten map and the actual hunt have opposite orders',()=>{
 const sequence={objective:'Find the key',steps:[
  {name:'scarf',item:'scarf',color:'blue',gesture:'collect',action:'Find the scarf'},
  {name:'key',item:'key',color:'red',gesture:'collect',action:'Find the key'}]}
 check('sequence','park','scarf','scarf','Our handwritten map showed the key first, then the scarf.','We did the hunt in reverse order.',{sequence})
})
// The first provider response mistook a nearby sport for the action.
// Both disputed phrases are verbatim. The later draft chose the actual task.
for(const [action,item,core,line,source,trigger] of [
 ['find','glasses','I lost my glasses on the squash court.','We checked under every bench and seat.','squash','squash court'],
 ['catch','ball','We played catch with our dog and a blue ball.','The empty badminton courts were next door.','badminton','badminton courts']
])test('Incidental sport near '+item,()=>{
 check(action,'court',item,item,core,line,{},{
  move:'sport',item:'ball',name:'ball',source,trigger,color:'blue',helper:'together',cause:'drop',setting:'other',reply:''})
})
