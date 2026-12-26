// Fresh challenge checks, separate from the 240-case bilingual set.
import {sportRally} from './sport-rally.mjs'
import {racketSport} from './scene-design.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
const read=memory=>sportRally({memory})?.facts
test('A score, a near miss and an unrelated loss are different things',()=>{
 for(const [m,lost] of [
  ['We played table tennis. I won the game.','recipient'],
  ['We played table tennis. You won the game.','sender'],
  ['We played table tennis. I won the coin toss. You won the match.','sender'],
  ['We played table tennis. You won the coin toss. I won the match.','recipient'],
  ['We played table tennis. I lost my balance, but I beat you.','recipient'],
  ['We played table tennis. You lost your balance, but you beat me.','sender'],
  ['We played table tennis. I lost my balance.',''],
  ['We played table tennis. You almost won.',''],
  ['We played table tennis. I won when you nearly hit the net.','recipient'],
  ['我们打乒乓球，你没赢，我赢了。','recipient'],
  ['我们打乒乓球，我没赢，你赢了。','sender'],
  ['我們打了桌球，你差點贏了。',''],
  ['我們打了桌球，我差點輸了。','']
 ])assert.equal(read(m)?.lost,lost,m)
})
test('Use only the completed contact with the net or tin',()=>{
 for(const [m,end] of [
  ['We played squash. My return clipped the tin.','tin'],
  ['We played squash. My return nearly clipped the tin.','rally'],
  ['We played squash. My return never hit the tin. Your return struck the tin.','tin'],
  ['We played badminton. Your last serve almost touched the net.','rally'],
  ['We played badminton. Your last serve touched the net.','net'],
  ['We played tennis. I did not hit the net but you hit the net.','net'],
  ['我们打羽毛球，我差点擦网。','rally'],
  ['我们打羽毛球，我擦网了。','net'],
  ['我們打桌球，我最後一球差點掛網。','rally']
 ])assert.equal(read(m)?.end,end,m)
})
test('A named court does not entail a match',()=>{
 const yes=[
  'On squash court three, I taught you to play with my orange racket. You won when my last shot hit the tin.',
  'On the tennis court, we practised returns with a purple racquet.',
  '在羽毛球场，我教你用球拍发球。'
 ]
 const no=[
  'On the tennis court, we photographed your blue racket.',
  'On squash court three, I taught you to play the guitar with my racket nearby.',
  '在羽毛球场，我们用相机拍了一张照片。',
  'On court three in the squash club, we did not play a match.',
  'On the tennis court, I served coffee to the group.',
  'We visited the tennis club for lunch.'
 ]
 for(const m of yes){assert.ok(read(m),m);assert.ok(racketSport(m),m)}
 for(const m of no){assert.equal(read(m),undefined,m);assert.equal(racketSport(m),null,m)}
})

test('An injured left hand does not imply a left-handed swing',()=>{
 assert.equal(read('We played tennis. My left hand was sore.').hand,'')
 assert.equal(read('We played tennis. I was not left-handed.').hand,'')
 assert.equal(read('We played tennis. I served left-handed.').hand,'sender')
 assert.equal(read('我们打羽毛球，你用左手发球。').hand,'recipient')
})
