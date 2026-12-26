import assert from 'node:assert/strict'
import test from 'node:test'
import {memories} from './memory-edge-cases.mjs'
import {fixture} from './outcome-fixtures.mjs'
import {observeEdge} from './audit-memory-edges.mjs'

const control=id=>memories.find(x=>x.id===id)
function judge(id,chapter){
 const c=control(id),p=c.proposal
 const game={stage:'win',valid:true,wins:1,scoreCallbacks:0,chapters:[{id:p.mode,item:p.item,...chapter}]}
 return observeEdge(c,{http:200,reviewed:true,answer:{plan:p}},game).status
}
test('Supplemental cases quote their own evidence without sending labels to the Worker',()=>{
 assert.equal(memories.length,26)
 assert.equal(new Set(memories.map(c=>c.id)).size,26)
 for(const {id,memory,locale,proposal}of memories){
  const f=fixture({id,memory,locale},proposal)
  assert.ok(memory.includes(f.draft.evidence),id)
  assert.ok(!Object.hasOwn(f.draft,'label'))
 }
})
test('A completed run cannot hide a prize, a bite, or a false discovery',()=>{
 const claw={facts:{lastCoin:true},status:{coins:1,prizes:0,phase:'done',outcome:'slipped'}}
 assert.equal(judge('H01',claw),'retained')
 claw.status.prizes=1
 assert.equal(judge('H01',claw),'changed')
 const fish={facts:{lastPlace:true},status:{bites:0,landed:0,cast:3,phase:'done',released:false,outcome:'no-bite'}}
 assert.equal(judge('H03',fish),'retained')
 fish.status.bites=1
 assert.equal(judge('H03',fish),'changed')
 assert.equal(judge('H07',{counts:{foundMain:1}}),'changed')
 assert.equal(judge('H07',{quiet:true,status:{end:'missing',discovered:false,spots:6,checked:6}}),'retained')
})
test('Keep separate evidence for amounts, roles and actual photo effects',()=>{
 assert.equal(judge('H22',{quiet:true,placement:'apart'}),'changed')
 const portion={portion:{whole:false},beneficiary:'recipient',steps:['cut','done'],portions:{sender:1,recipient:3}}
 assert.equal(judge('H16',portion),'retained')
 portion.portions={sender:3,recipient:1}
 assert.equal(judge('H16',portion),'changed')
 assert.equal(judge('H20',{facts:{count:2},status:{delivered:18}}),'changed')
 assert.equal(judge('H21',{facts:{item:'corn',count:2},status:{item:'corn',served:2}}),'retained')
 assert.equal(judge('H21',{facts:{item:'corn',count:2},status:{item:'steak',served:2}}),'changed')
 const photo={facts:{blur:true,subject:'moon'},status:{shots:1}}
 assert.equal(judge('H25',photo),'changed')
 photo.counts={blurredPrint:3}
 assert.equal(judge('H25',photo),'retained')
 assert.equal(judge('H26',{status:{end:'sender-lost'}}),'partial')
 assert.equal(judge('H26',{facts:{matchScore:{sender:0,recipient:11},unreturned:'sender'},status:{end:'sender-lost'}}),'retained')
})
