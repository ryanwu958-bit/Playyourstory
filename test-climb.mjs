import {arcadeGames} from './scene-play.mjs'
import assert from 'node:assert/strict'
const code=arcadeGames.toString(),start=code.indexOf('function climbLanding('),end=code.indexOf('arcadeBook.climb=k=>',start)
assert(start>0&&end>start)
const landing=Function('cap','max','min',code.slice(start,end)+'return climbLanding')((x,a,b)=>Math.max(a,Math.min(b,x)),Math.max,Math.min)
const kinds=['crumble','move','solid','spring']
let seed=147
const roll=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
for(let run=0;run<500;run++){
 let range=[300,300]
 for(let j=0;j<120;j++){
  const kind=kinds[Math.floor(roll()*kinds.length)],aim=roll()*790-95
  const {center,spare,range:next}=landing(range,kind,aim,true)
  assert(center>=66&&center<=534)
  assert(next[0]>=50&&next[1]<=550)
  if(kind==='crumble')assert(Math.abs(center-spare)>=90,'both ledges have enough room')
  for(const from of range)for(const to of next)assert(Math.abs(from-to)<=255.001)
  range=next
 }
}
// Legacy layout and the formerly stranded side ledge at x=454.
assert.equal(landing([264,454],'solid',101,false).center,101)
assert(landing([264,454],'solid',101,true).center>=199)
console.log('60,000 ledges checked at both ends of every moving or crumbling platform.')
