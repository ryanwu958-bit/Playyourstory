import test from 'node:test'
import assert from 'node:assert/strict'
import {memoryGarden} from './memory-garden.mjs'

const herbs=(memory,options={})=>memoryGarden({p:{play:'tend',edition:2,...options},memory})
test('The pot count comes from the plants in the words, including the French breakfast garden',()=>{
 for(const [text,n] of [
  ['At 5 I watered two little basil pots on our windowsill.',2],
  ['On arrosait les trois pots de basilic avant le petit déjeuner. Tu versais l’eau lentement.',3],
  ['我们在阳台种了四盆薄荷，清晨一点点浇水。',4],
  ['Regamos cinco macetas de albahaca en el balcón.',5],
  ['I watered one tiny potted plant in room 53.',1]
 ]){
  const g=herbs(text)
  assert.equal(g.count,n,text)
  assert.equal(g.xs().length,n)
  assert(g.xs().every(x=>x>96&&x<504))
  assert.equal(new Set(g.xs()).size,n)
 }
 const f=herbs('Sur le balcon, on arrosait les trois pots de basilic avant le petit déjeuner. Tu versais l’eau lentement.')
 assert(f.local&&f.slow&&f.facts.basil&&f.facts.morning)
 assert.match(f.goal,/3 jauges/)
})
test('No invented count for unspecified, ambiguous, negated, or explicitly overridden gardens',()=>{
 const words='We planted two basil pots.'
 for(const text of ['I watered the basil at 3.', 'We planted 12 pots.', 'I photographed three basil pots.','I watered two plants and three pots.','We never watered three pots.','十六盆花都浇了。'])assert.equal(herbs(text),null,text)
 assert.equal(herbs(words,{edition:1}),null)
 assert.equal(herbs(words,{chosenPlay:'tend'}),null)
})
test('A cactus keeps its own shape, language and count, independent of the day or address',()=>{
 for(const memory of ['Durante las vacaciones regaste mis dos cactus de la cocina cada domingo.',
  'En el piso 4 regamos dos cactus.','Cada domingo regasteis mis dos cactus.']){
  const g=herbs(memory)
  assert.equal(g.count,2)
  assert(g.facts.cactus&&g.leaves)
  assert.equal(g.grow,'Creciendo')
 }
 assert.equal(herbs('We watered three little cacti on the balcony.').count,3)
 assert.equal(herbs('在窗边我浇了三盆仙人掌。').count,3)
 assert.equal(herbs('I watered the mint beside two plastic cactus plants.'),null)
})
