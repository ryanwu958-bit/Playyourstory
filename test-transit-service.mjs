import assert from 'node:assert/strict'
import {memories} from './tools/memory-cases.mjs'
import {transitRide,transitRideFacts as read} from './transit-ride.mjs'

const factPair=memories.filter(m=>m.pair==='25')
assert.equal(factPair.length,2)
for(const {memory,seen} of factPair){
 const colors=[],labels=[],actors=[]
 const g={createLinearGradient:()=>({addColorStop(){}}),fill(){colors.push(this.fillStyle)},fillText(t){labels.push(t)}}
 for(const key of 'beginPath closePath stroke fillRect translate rotate scale lineTo moveTo rect ellipse clip arc save restore'.split(' '))g[key]=()=>{}
 const p={edition:2,mode:'journey',item:'suitcase',name:'红行李箱',scene:'station'}
 const game=transitRide({p,memory,zh:true,transitCtx:g,drawPilot(...args){actors.push(args)}})
 const {vehicle,mode,outcome,last,suitcase,joint,color}=game.facts
 assert.deepEqual([vehicle,mode,last,joint,suitcase,color],['service','run',true,true,'red',''])
 assert.equal(outcome,seen.end==='missed'?'missed':'caught')
 game.inspect()
 assert.ok(labels.includes('末班车'))
 assert.ok(!labels.some(t=>/火车|公交/.test(t)))
 assert.ok(colors.includes('#df4454'),'red suitcase')
 actors.length=0;labels.length=0;colors.length=0
 game.cameo(2.6,true)
 assert.equal(actors.length,2)
 assert.ok(actors.every(([,y])=>outcome==='missed'?y>260:y<220))
 assert.ok(colors.includes('#df4454'),'luggage stays with the travellers')
 assert.ok(labels.includes(outcome==='missed'?'没赶上':'上车了'))
}
for(const [memory,outcome] of [
 ['我追末班车。没有赶上。','missed'],
 ['我們拖著藍色行李箱追最後一班車，還是沒趕上。','missed'],
 ['我们追最后一班公交车。差点没赶上，但还是上了车。','caught'],
 ['我追末班火车，差点就没赶上，最后上了车。','caught'],
 ['我追末班车。','unsaid']
])assert.equal(read(memory)?.outcome,outcome,memory)
const bus=read('You ran after the last blue bus with a red suitcase but missed it.')
assert.deepEqual([bus.color,bus.suitcase,bus.runner],['blue','red','recipient'])
for(const m of ['我买了末班车票。','我在车站提着行李箱等末班车。','我赶上了报名的末班车。','我们等末班车时一起吃晚饭。'])assert.equal(read(m),null,m)
console.log('Last service passed. Independent boarding results, bilingual luggage, vehicle color and station exclusions.')
