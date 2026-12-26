// No network or model. Run node --test test-edition2-meaning.mjs.
import test from 'node:test'
import assert from 'node:assert/strict'
import {petCircuitFacts as pet} from './pet-circuit.mjs'
import {transitRideFacts as transit} from './transit-ride.mjs'
import {sportRally} from './sport-rally.mjs'
import {stepMechanic,tableDetails} from './memory-play.mjs'
import {portionFromWords as portion,quietPlan,racketSport} from './scene-design.mjs'

test('An unrealized chase, ownership and wood as a material',()=>{
 for(const m of [
  'You nearly chased the kitten around a table.',
  '她说你从未追过小狗绕树跑。',
  '小猫追着我的球绕石头跑了两圈。'
 ])assert.equal(pet(m),null,m)
 for(const m of [
  'The puppy nearly snatched a sock. You chased him around an oak bench twice.',
  '小狗差点叼走袜子，你追着它绕长凳跑了两圈。'
 ]){
  const q=pet(m)
  assert.equal(q.landmark,'bench')
  assert.equal(q.carries,'')
  assert.equal(q.chaser,'person')
 }
 assert.equal(pet('I was chased around a chair by your dog.').chaser,'pet')
 assert.equal(pet('Your dog was chased around a chair by me.').chaser,'person')
})

test('Distinguish riding past a stop, missing a train and who actually waved',()=>{
 assert.equal(transit('We rode the train past our stop and stepped off together.').missedStop,true)
 assert.equal(transit('我坐地铁时差点坐过站。').missedStop,false)
 assert.equal(transit('我跑去赶火车，没赶上。').outcome,'missed')
 assert.equal(transit('你在码头下了高铁，我没下车。').runner,'recipient')
 assert.equal(transit('我们追着巴士跑，向司机挥手。').wave,false)
 assert.equal(transit('我们追着巴士跑，司机向我们挥手。').wave,true)
 assert.equal(transit('We ran out of the market together to catch our bus.').mode,'run')
 assert.equal(transit('错过公交车后，你把一半面包给了我。'),null)
})

test('A nearby court is evidence only with a concrete play',()=>{
 const demo='On squash court three, I taught you to play with my orange racket. You won when my last shot hit the tin.'
 const q=sportRally({memory:demo})?.facts
 assert.ok(q)
 assert.deepEqual([q.sport,q.court,q.racketColor,q.lost,q.end],['squash',3,'orange','sender','tin'])
 for(const memory of [
  'On squash court three, I took a picture of your orange racket.',
  'On squash court three, we never played with our rackets.',
  'You served coffee at the tennis club.',
  '我们都在看网球比赛。','我们在羽毛球海报上画了一只球拍。'
 ])assert.equal(sportRally({memory}),null,memory)
 assert.equal(racketSport('You served coffee at the tennis club.'),null)
 assert.equal(racketSport('We watched tennis.'),null)
})

test('A bigger piece is tied to its own verb. Company or a bill is not food.',()=>{
 for(const m of ['I kept you company for hours.','I split the bill evenly.','你把帳單對半分。','我差点把最后一块糖留给你。'])assert.equal(portion(m),null,m)
 for(const [m,who] of [
  ['You gave me the smaller portion and kept the larger one.','recipient'],
  ['I handed you the smaller piece, and kept the larger one.','sender'],
  ['你把小的那半给我，大的留给自己。','recipient'],
  ['我从你这里拿到比较大的那块蛋糕。','sender']
 ])assert.deepEqual(portion(m),{kind:'larger',who},m)
 assert.deepEqual(portion('We split a roll down the middle.'),{kind:'equal',who:'both'})
 assert.equal(tableDetails('小狗从来不在椅子下睡觉。').animal,'')
})

test('Preserve Traditional Chinese presence and reject an undone step',()=>{
 assert.equal(quietPlan('我們通著視訊電話直到天亮。').vigil.together,'apart')
 for(const [action,memory,expected] of [
  ['Water the flowers','I forgot to water the flowers.','beat'],
  ['浇水','我忘记给花浇水了。','beat'],
  ['划船','两人一起划小船。','row'],
  ['Write a card','I wrote a card instead of calling.','trace'],
  ['跳舞','我们跳了一支舞。','dance'],
  ['拍照','我們拍了星空的照片。','snap'],
  ['倒茶','茶倒進兩個杯子。','pour']
 ])assert.equal(stepMechanic({gesture:'time',action},memory,'beat'),expected,memory)
})
