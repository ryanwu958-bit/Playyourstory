// Each pair starts with a supported proposal. Add one background detail
// or a competing brief, and keep the action, subject and means of travel.
import assert from 'node:assert/strict'
import test from 'node:test'
import {playableDraft,validStory} from './scene-design.mjs'

function check([action,item,scene,name,core],extra='',event=null){
 const direct=['journey','find','catch'].includes(action)
 const memory=(core+' '+extra).trim()
 const journey=action==='journey'?{travel:'bike',destination:'lighthouse',
  beats:['two wheels','by sunset','the lighthouse'],pursuer:null}:null
 const draft={id:17,mode:direct?action:'catalog',play:direct?null:action,
  item,name,title:name,scene,place:scene,color:'blue',actor:'none',count:3,
  intro:'Remember this?',evidence:core,ending:core,journey,
  sequence:null,recovery:null,kitchen:null,mishap:null,vigil:null}
 const p=playableDraft(draft,memory,{event})?.plan
 assert(p&&validStory(p,p.id),memory)
 assert.deepEqual([p.play||p.mode,p.item,p.journey?.travel],
  [action,item,action==='journey'?'bike':undefined],memory)
}
function pair(base,details){
 for(const [id,detail] of Object.entries(details))test(id+' '+detail,()=>{
  check(base)
  check(base,detail)
 })
}

pair(['snap','camera','park','camera','You got a close-up of us with the camera.'],{
 P01:'I planted a kiss on your cheek.',
 P02:'We drove our dog to the vet.',
 P03:'We drove past a field of sheep.',
 P04:'I planted my feet and grinned.',
 P05:'We planted a flag at the summit.',
 P06:'You drove me and our cats home.',
 P07:'I planted myself in the front row.',
 P08:'We drove to the dogs’ groomer.',
 P09:'My aunt watered the garden.'
})
pair(['tend','flower','garden','flowers','We gave the flowers a drink.'],{
 P10:'You photographed the birds last summer.'
})
pair(['row','memento','lake','canoe','We took turns with the oars in our canoe.'],{
 D01:'Our dog swam beside us the whole way.',
 D02:'My little cousin swam ahead of us.',
 D03:'Our guide went swimming alone.',
 D04:'The instructor said we swam like ducks last year.',
 D05:'We remembered the day we went swimming.',
 D06:'We only joked that we went swimming.',
 D07:'You said the fish swam below the paddles.',
 D08:'My nephew went swimming in the pool next door.'
})
pair(['journey','bike','station','bike','We reached the lighthouse on two wheels by sunset.'],{
 T06:'My aunt took the train.',
 T07:'Our nieces caught the train.',
 T08:'You reminded me that we took the train last year.'
})

// Both memories mention a real tennis game, but the quoted sport event
// belongs to an earlier moment than the task the player is recreating.
for(const [id,action,item,core,extra,trigger] of [
 ['S06','find','glasses','I lost my glasses after we played tennis.','We combed the grass behind the court.','we played tennis'],
 ['S07','catch','ball','We played catch with our dog and a blue ball.','We played tennis the previous day.','We played tennis']
])test(id+' '+core,()=>{
 const base=[action,item,'court',item,core]
 check(base,extra)
 check(base,extra,{move:'sport',name:'ball',item:'ball',source:'tennis',trigger,
  color:'blue',cause:'drop',helper:'together',reply:'',setting:'other'})
})
