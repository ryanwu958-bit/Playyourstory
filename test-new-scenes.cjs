// Run node build-stories.mjs first. Plays every template in scene-play.mjs in
// the bundled player: a skilled player wins, doing nothing never does, and no
// frame draws a bad coordinate.
const assert=require('node:assert/strict')
let frames=0;globalThis.paintNow=()=>frames++%90===0
const src=require('node:fs').readFileSync('.wrangler/story/dist/pixel-flight.js','utf8').replace(' world.paint(t,dt,',' if(paintNow())world.paint(t,dt,')
const noop=()=>{},gradient=()=>({addColorStop:noop});let depth=0
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,measureText:t=>({width:10*String(t).length}),save(){depth++},restore(){assert(--depth>=0)}},{get(o,k){return k in o?o[k]:(...args)=>{for(const x of args)if(typeof x==='number')assert(Number.isFinite(x),'Bad coordinate in '+String(k))}}})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop})}
const inject='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,validStory,gameAPI,frame(t){now=t},motion(v){instant=v}};'
const app=new Function('ctx','document','requestAnimationFrame',src.replace('if(payload){\n d=payload;',()=>inject+'if(payload){\n d=payload;')+'\nreturn lantern(null,{})')(ctx,dom,noop)
const base={id:17,mode:'catalog',count:3,color:'red',actor:'none',scene:'park',title:'That day',place:'Home',name:'Cup',item:'cup',intro:'Remember this?',ending:'We laughed.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
const rule=o=>({witness:null,struck:null,nerves:'calm',talk:null,gift:null,road:null,seat:'none',...o})
const run={travel:'run',destination:'The corner',beats:['Out the door','Through puddles','Around the corner']}
const plans={
 catch:{id:12,mode:'catch'},aim:{id:0,mode:'aim'},guard:{id:68,mode:'guard',actor:'dog'},claw:{id:136,mode:'claw'},find:{id:30,mode:'find'},repair:{id:81,mode:'repair'},
 share:{id:85,mode:'share',item:'cake',sharing:{kind:'larger',who:'recipient'},challenge:{...base.challenge,twist:'portion'}},
 kitchen:{id:126,mode:'kitchen',item:'pancake',kitchen:{method:'flip',ingredients:[{name:'Flour',color:'white',item:'flour'},{name:'Eggs',color:'yellow',item:'egg'}],finish:'Flip'}},
 recover:{id:104,mode:'recover',item:'icecream',recovery:{cause:'drop',helper:'sender',event:'You dropped it',reply:'I got it'}},
 vigil:{id:105,mode:'vigil',item:'phone',vigil:{together:'near',from:'dusk',to:'night',beats:['You drove to me','You stayed']},rule:rule({road:{by:'car',length:'four hours',source:'You drove four hours'},seat:'steps'})},
 mishap:{id:20,mode:'mishap',mishap:{fate:'spill',beats:['I was nervous','I spilled the tea']},rule:rule({witness:{who:'your dad',look:'parent',source:'your dad'},struck:{item:'shoes',color:'brown',name:'Slippers',source:'slippers'},nerves:'shaky',talk:{source:'your speech'}})},
 sink:{id:20,mode:'mishap',item:'boat',mishap:{fate:'sink',beats:['It sank']},rule:rule({talk:{source:'my speech'}})},
 chase:{id:8,mode:'journey',item:'tart',journey:{...run,pursuer:{who:'waiter',look:'waiter',mood:'cross',source:'x'}}},
 friend:{id:8,mode:'journey',item:'tart',journey:{...run,pursuer:{who:'the stray',look:'dog',mood:'playful',source:'x'}},rule:rule({gift:{item:'pizza',color:'yellow',name:'Pizza',source:'pizza'}})},
 trip:{id:8,mode:'journey',journey:{...run,travel:'road',pursuer:null}},
 ...Object.fromEntries('stack merge slice climb rhythm match fish drive ski beat'.split(' ').map(play=>[play,{play}]))
}
function play(name,patch,{instant=false,bot=true}={}){
 const plan={...base,...patch};assert(app.validStory(plan,plan.id),name+' is a valid plan')
 app.motion(instant)
 const g=app.storyGame({id:plan.id,fixed:true,body:'A memory.',plan});let wins=0,mark=null
 const h=g.build(app.gameAPI({win:()=>wins++,result:r=>mark=r}));assert(h.state,name+' uses the playable layer')
 if(bot)h.tap(300,200)
 for(let t=0;t<(bot?110:40)&&!wins;t+=1/30){app.frame(t);if(bot)h.bot(1/30);h.draw(t,1/30);assert.equal(depth,0)}
 return {g,wins,mark}
}
for(const [name,patch] of Object.entries(plans)){
 const {g,wins,mark}=play(name,patch);assert.equal(wins,1,name+' can be won');assert(mark.stars>=1&&mark.score>0,name)
 assert.equal(play(name,patch,{bot:false}).wins,0,name+' is never won by doing nothing')
 assert.equal(play(name,patch,{instant:true}).wins,1,name+' works with reduced motion')
 app.motion(false);const demo=g.preview();for(let t=0;t<4;t+=1/4){app.frame(t);demo(t,1/10);assert.equal(depth,0)}
 for(const end of [false,true])for(const t of [0,1.4]){g.cameo(t,end);assert.equal(depth,0)}
}
assert(!app.validStory({...base,mode:'catch',play:'stack'},17),'A template belongs to catalog plans only')
console.log(Object.keys(plans).length+' templates can be won, need a player, and draw cleanly.')
