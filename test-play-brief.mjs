// A different game can take over from the planner's first choice.
// Run after build-stories. No network, credentials or browser.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {backdropPrompt} from './scene-design.mjs'
const text='At our backyard barbecue our beagle Pickles stole the last chicken wing off a blue plate. You chased him around the yellow lawn chair twice, then we sat on the grass laughing.'
const meal='In the garden our beagle slept under the yellow lawn chair. You split the last chicken wing on a blue plate and gave me the bigger piece.'
const setting=(s,mode)=>JSON.parse(backdropPrompt(s,mode).split('\n').at(-1))
for(const way of ['guard','journey','dash']){
 const words=setting(text,way)
 assert.doesNotMatch(words,/lawn chair|yellow chair|wing|blue plate/i)
 assert.match(words,/backyard barbecue/)
 assert.match(backdropPrompt(text,way),/No movable furniture/)
}
assert.doesNotMatch(setting(meal,'share'),/chair|wing|plate/i)
assert.match(setting(meal,'share'),/garden/)
assert.doesNotMatch(setting('小狗叼走了鸡翅。你绕着黄色椅子追了两圈。','guard'),/鸡翅|椅子/)
assert.match(setting('We took the last train through Kyoto.','journey'),/Kyoto/)
assert.doesNotMatch(setting('We took the last train through Kyoto.','journey'),/\btrain\b/)
assert.equal(setting('At the library we repaired your wooden chair.','repair'),'At the library we repaired your wooden chair.')
assert.match(backdropPrompt('We played squash at the gym.','rally'),/No rackets/)
const file=readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const marker='if(payload){\n d=payload;'
const code=file.replace(marker,()=>"d.from='Leo';d.to='Mia';c=ctx;route={n:0};return {storyGame,gameAPI,sceneCue,quickCue};"+marker)
const noop=()=>{},gradient=()=>({addColorStop:noop}),printed=[]
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,fillText:m=>printed.push(m),measureText:t=>({width:String(t).length*8})},{get:(a,b)=>b in a?a[b]:noop})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop}),createElement(){
 const canvas={},ink=Object.create(ctx);ink.canvas=canvas;ink.getImageData=ink.createImageData=undefined
 canvas.getContext=()=>ink;return canvas
}}
const app=Function('document','ctx','requestAnimationFrame',code+'\nreturn lantern(null,{})')(dom,ctx,noop)
const plan={edition:2,id:130,mode:'guard',count:2,color:'yellow',actor:'dog',scene:'garden',title:'Two laps',place:'Backyard',item:'chicken',name:'Chicken wing',intro:'Remember Pickles?',ending:'We laughed.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Move the wing to the starred plate.',payoff:'Safe on the plate.'}}
const card=app.storyGame({id:130,fixed:true,body:text,plan})
assert.equal(card.specialist,'petCircuit')
assert.match(app.sceneCue(card),/paw/)
assert.equal(app.quickCue(card),app.sceneCue(card))
assert.match(card.goal,/2 laps/)
assert.doesNotMatch(app.sceneCue(card),/starred plate/)
assert.equal(app.sceneCue({plan}),plan.challenge.setup)
assert.equal(app.sceneCue({plan:{...plan,chosenPlay:'aim'},tip:'Tap to aim.'}),'Tap to aim.')
const preview=card.preview()
preview(.01,.02);preview(.18,.05);preview(.27,.05)
assert(!printed.some(t=>/Ready…|Go!|Tap the board to start/.test(t)))
assert(file.includes('esc(sceneCue(g))')&&file.includes('!skip&&!g.specialist'))
console.log('Backdrop exclusions, first-frame clarity and accurate sidebar instructions passed.')
