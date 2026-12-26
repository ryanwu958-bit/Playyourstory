import assert from 'node:assert/strict'
import {transitRideFacts as read} from './transit-ride.mjs'

for(const [memory,n] of [
 ['We missed our train stop by three stations.',3],
 ['We missed our subway stop and got off two stops later.',2],
 ['We missed our subway stop and went five more stops.',5],
 ['We missed our subway stop and went another four stops.',4],
 ['We missed our train stop. Two stops later, we hopped off.',2],
 ['You missed your stop on the train and got off at the next station.',1],
 ['We rode the train twelve stations too far.',12],
 ['I rode the train for five stops and missed my stop.',0],
 ['I missed my subway stop and got off in Kyoto.',0],
 ['I missed my subway stop and got off three minutes later.',0],
 ['The bus ran on time. We missed our stop. We rode three stops on the return trip.',0],
 ['我们坐地铁时坐过了七站，后来一起下车。',7],
 ['我们坐地铁坐过站了，三站后才下车。',3],
 ['我們一起搭了最後一班公車，坐過了十二站。',12],
 ['我们坐地铁过了五站才睡着，后来坐过站了。',0]
]){
 const q=read(memory)
 assert.ok(q?.missedStop,memory)
 assert.equal(q.extra,n,memory)
}
console.log('Transit counts passed. Extra distances and later exits stay separate from travel duration and approach distance.')
