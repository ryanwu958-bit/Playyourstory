// Build first. All inputs are invented, and the player runs offline.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {measuredPortion,portionFromWords,validStory} from './scene-design.mjs'

const h15='You saved the very last dumpling for me after my late shift. I ate it whole while you watched.'
const h16='At the ice rink I split a chocolate bar into quarters. I gave you three pieces and kept just one for myself.'
const reversed='We split the chocolate bar into four equal pieces. I kept three pieces and gave you just one.'
const cases=[
 [h16,1,3],[reversed,3,1],
 ['I quartered the bar. I kept one quarter and gave you the other three.',1,3],
 ['You gave me three quarters and kept a quarter for yourself.',3,1],
 ['I split it into quarters, gave three to you, and kept one.',1,3],
 ['You gave me ¾ and kept ¼.',3,1],
 ['I got 1/4 and you got 3/4.',1,3],
 ['I gave you one piece and kept three.',3,1],
 ['I ate three quarters of the pizza while you ate one quarter.',3,1],
 ['我把巧克力分成四份，给你三块，自己只留下一块。',1,3],
 ['I cut the cake into 4 equal pieces. You had 3 and I had 1.',1,3],
 ['You split the cake into quarters. You had two pieces and I had two.',2,2],
 ['我把巧克力分成四份，给你三块，留了一块。',1,3],
 ['你把巧克力分成四份，給了我三塊，自己留了一塊。',3,1],
 ['你把巧克力分成四份，我拿了1份，你拿了3份。',1,3],
 ['I got the whole dumpling and you got none.',1,0],
 ['You ate it whole and I got nothing.',0,1]
]
for(const [body,sender,recipient] of cases){
 const kind=sender+recipient===1?'save':sender===recipient?'equal':'larger'
 const who=sender===recipient?'both':sender>recipient?'sender':'recipient'
 assert.deepEqual(measuredPortion(body),{kind,who,sender,recipient},body)
 assert.deepEqual(portionFromWords(body),{kind,who},body)
}
for(const body of [
 'I quartered the bar. I did not give you three pieces and kept one.',
 'I wanted to give you three pieces and kept just one.',
 'I split the bar into quarters. I gave your brother three pieces and kept one.',
 'I gave you three pieces and you kept one.',
 'I cut the chocolate into quarters. I kept one. You kept one.',
 'I cut the chocolate into quarters. I kept three pieces and you got two.',
 'We split the bar into five. I gave you three pieces and kept one.',
 'We split the bar evenly. I gave you three pieces and kept one.',
 'We split the bill into quarters. I gave you three and kept one.',
 '我把巧克力分成四份，没给你三块，自己留了一块。'
]){
 assert.equal(measuredPortion(body),null,body)
 assert.equal(portionFromWords(body),null,body)
}
assert.deepEqual(portionFromWords(h15),{kind:'save',who:'sender'})
assert.deepEqual(portionFromWords('You waited for three quarters of an hour. I saved the last one for you.'),{kind:'save',who:'recipient'})
assert.equal(measuredPortion('I gave you the bigger half.'),undefined)

// Exercise the same compiled logic used for saved links and transient previews.
const noop=()=>{},gradient=()=>({addColorStop:noop})
let depth=0,labels=[],faces=[],rotations=[]
const ctx=new Proxy({
 canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,
 measureText:t=>({width:10*String(t).length}),save(){depth++},restore(){assert(--depth>=0)},
 fillText(t,x,y){if(y===279)labels.push([x,String(t)])},rotate(a){rotations.push(a)},
 face(x,pose){if(x===132||x===468)faces.push([x,pose])}
},{get:(o,k)=>k in o?o[k]:noop})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(){
 const canvas={},ink=Object.create(ctx)
 ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined
 canvas.getContext=()=>ink
 return canvas
}}
const marker='if(payload){\n d=payload;'
const inject='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,gameAPI,castBox,frame(t){now=t},motion(v){instant=v}};'
const src=readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
assert(src.includes(marker))
const player=src.replace(marker,()=>inject+marker).replace('castSprites.fly(x,y,s,pose,dir,alt)','ctx.face(x,pose);castSprites.fly(x,y,s,pose,dir,alt)')
const app=new Function('ctx','document','requestAnimationFrame',player+'\nreturn lantern(null,{})')(ctx,dom,noop)
// Upright sprites rotate only for the quarter-serving painter, never for furniture.
for(const serving of [false,true]){
 rotations=[]
 app.castBox({complete:true,naturalWidth:20,naturalHeight:80},serving)(0,0,120,120,false)
 assert.deepEqual(rotations,serving?[-Math.PI/2]:[])
}
const base={edition:2,id:76,mode:'share',count:1,color:'brown',actor:'none',scene:'stadium',title:'Chocolate',place:'Rink',name:'chocolate bar',item:'chocolate',intro:'Remember?',ending:'Together.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},challenge:{pace:'steady',rounds:3,twist:'portion',setup:'Ready?',payoff:'Done.'}}
function play(body,still=false,edited={}){
 const plan={...base,sharing:portionFromWords(body),...edited}
 assert(validStory(plan,plan.id),body)
 app.motion(still)
 const g=app.storyGame({body,plan,id:plan.id,fixed:true})
 let wins=0,mark=null,t=0
 const h=g.build(app.gameAPI({win:()=>wins++,result:r=>mark=r}))
 function frames(n){
  for(let j=0;j<n;j++){app.frame(t);h.draw(t,.05);t+=.05;assert.equal(depth,0)}
 }
 labels=[];faces=[]
 g.cameo(1,true)
 const finalLabels=labels,finalFaces=faces
 labels=[];faces=[]
 g.preview()(2.9,.05,true)
 const previewLabels=labels
 h.tap(300,210);frames(35)
 return {h,frames,finalLabels,finalFaces,previewLabels,finish(){
  assert.equal(h.world.stepName,'done')
  frames(105)
  assert.equal(wins,1);assert(mark.stars>=1)
 }}
}
for(const [body,dir] of [[h16,-1],[reversed,1]])for(const still of [false,true])for(const keys of [false,true]){
 const expected={sender:dir>0?3:1,recipient:dir<0?3:1}
 const {h,frames,finalLabels,previewLabels,finish}=play(body,still,keys?{chosenArt:'local'}:{})
 assert.deepEqual(h.world.portions,expected)
 assert.equal(h.world.beneficiary,dir<0?'recipient':'sender')
 assert.equal(h.world.stepName,'cut')
 for(const [list,x1,x2] of [[finalLabels,132,468],[previewLabels,207,393]]){
  assert.deepEqual(new Map(list),new Map([[x1,String(expected.recipient)],[x2,String(expected.sender)]]))
 }
 const key=d=>h.key(d<0?'ArrowLeft':'ArrowRight')
 if(keys){
  for(let j=0;j<6;j++)key(-dir)
  h.key('Enter')
 }else{
  h.tap(300,150);h.up(300,280)
  assert.equal(h.world.stepName,'cut','An even cut is rejected')
  const knife=300-dir*30+4
  h.tap(knife,150);h.move(knife,225);h.up(knife,280)
 }
 assert.equal(h.world.stepName,'choose');frames(10)
 if(keys){key(dir);h.key('Enter')}
 else{
  const select=d=>{h.tap(300+d*93,222);h.up(300+d*93,222)}
  select(-dir);assert.equal(h.world.stepName,'choose')
  select(dir)
 }
 assert.equal(h.world.stepName,'serve')
 if(keys){key(dir);h.key('Enter')}
 else{
  const slide=d=>{h.tap(300,224);h.move(300+d*120,224);h.up(300+d*165,225)}
  slide(-dir);assert.equal(h.world.stepName,'serve');assert.equal(h.state.score,0)
  slide(dir)
 }
 frames(16);labels=[];frames(1)
 assert.deepEqual(new Map(labels),new Map([[132,String(expected.recipient)],[468,String(expected.sender)]]))
 finish()
}
for(const [body,dir] of [[h15,1],['I saved the last dumpling for you. You ate it whole while I watched.',-1]]){
 const {h,finalLabels,finalFaces,finish}=play(body,false,{item:'dumpling',name:'dumpling'})
 assert.deepEqual(h.world.portions,dir>0?{sender:1,recipient:0}:{sender:0,recipient:1})
 assert.deepEqual(finalLabels,[])
 assert.deepEqual(finalFaces,[[132,dir<0?'cheer':'idle'],[468,dir>0?'cheer':'idle']])
 assert.equal(h.world.stepName,'pickup')
 h.tap(300,224);h.up(300-dir*168,225)
 assert.equal(h.world.stepName,'serve')
 h.tap(300,224);h.up(300+dir*168,225)
 finish()
}
for(const sharing of [{kind:'larger',who:'sender'},{kind:'equal',who:'both'},{kind:'save',who:'sender'}]){
 const {h,finalLabels}=play(h16,false,{sharing})
 assert.equal(h.world.beneficiary,sharing.who)
 assert.deepEqual(finalLabels,[])
 assert.deepEqual(h.world.portions,sharing.kind==='save'?{sender:1,recipient:0}:null)
 assert.equal(h.world.stepName,sharing.kind==='save'?'pickup':'cut')
}
console.log('Exact servings passed. English and Chinese counts, role reversal, touch, keys, reduced motion, reviewer, outcome, overrides and art orientation.')
