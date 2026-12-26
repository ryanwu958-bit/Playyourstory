// Run node build-stories.mjs first, then node tools/playable.cjs from the
// repository root. Plays the first try of every template with the built-in
// player on two frames in five (RATE=1 for every frame) and prints:
//   first pt     seconds of play before the first point
//   longest gap  the longest stretch of play with no point
//   pts/wave     points earned in each wave; a wave at 0 means the player is stuck
//   keys         how many of the arrow keys, Space, Enter and 1 to 3 the game answers
// A slow first point, a long gap or an empty wave is a level that can strand a
// player (a ledge out of reach, a prize that cannot be caught), or a built-in
// player that needs teaching. ONLY="climb claw" limits the run.
globalThis.paintNow=()=>false
const src=require('node:fs').readFileSync('.wrangler/story/dist/pixel-flight.js','utf8').replace(' world.paint(t,dt,',' if(paintNow())world.paint(t,dt,')
const noop=()=>{},gradient=()=>({addColorStop:noop})
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,measureText:t=>({width:10*String(t).length}),save(){},restore(){}},{get(o,k){return k in o?o[k]:()=>{}}})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop})}
const inject='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,validStory,gameAPI,frame(t){now=t},motion(v){instant=v}};'
const app=new Function('ctx','document','requestAnimationFrame',src.replace('if(payload){\n d=payload;',()=>inject+'if(payload){\n d=payload;')+'\nreturn lantern(null,{})')(ctx,dom,noop)
const base={id:17,mode:'catalog',count:3,color:'red',actor:'none',scene:'park',title:'That day',place:'Home',name:'Cup',item:'cup',intro:'Remember this?',ending:'We laughed.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
const rule=o=>({witness:null,struck:null,nerves:'calm',talk:null,gift:null,road:null,seat:'none',...o})
const run={travel:'run',destination:'The corner',beats:['Out the door','Through puddles','Around the corner']}
const plays='stack merge slice climb rhythm match fish drive ski beat simmer maze rally glide snap trace dance row sneak pour echo dash balance dive herd tend'.split(' ')
const plans={catch:{id:12,mode:'catch'},aim:{id:0,mode:'aim'},guard:{id:68,mode:'guard',actor:'dog'},claw:{id:136,mode:'claw'},find:{id:30,mode:'find'},repair:{id:81,mode:'repair'},
 share:{id:85,mode:'share',item:'cake',sharing:{kind:'larger',who:'recipient'},challenge:{...base.challenge,twist:'portion'}},
 kitchen:{id:126,mode:'kitchen',item:'pancake',kitchen:{method:'flip',ingredients:[{name:'Flour',color:'white',item:'flour'},{name:'Eggs',color:'yellow',item:'egg'}],finish:'Flip'}},
 recover:{id:104,mode:'recover',item:'icecream',recovery:{cause:'drop',helper:'sender',event:'You dropped it',reply:'I got it'}},
 mishap:{id:20,mode:'mishap',mishap:{fate:'spill',beats:['I was nervous','I spilled the tea']},rule:rule({nerves:'shaky'})},
 chase:{id:8,mode:'journey',item:'tart',journey:{...run,pursuer:{who:'waiter',look:'waiter',mood:'cross',source:'x'}}},
 ...Object.fromEntries(plays.map(play=>[play,{play}]))}
let seed=5;const rnd=()=>{seed=(Math.imul(seed,1103515245)+12345)>>>0;return (seed>>>8)/16777216}
console.log('template  first pt  longest gap  pts/wave              keys')
const only=(process.env.ONLY||'').split(' ').filter(Boolean)
for(const [name,patch] of Object.entries(plans)){if(only.length&&!only.includes(name))continue
 const plan={...base,...patch};app.motion(false)
 const g=app.storyGame({id:plan.id,fixed:true,body:'A memory.',plan});let wins=0
 const h=g.build(app.gameAPI({win:()=>wins++}));h.tap(300,200)
 const s=h.state;let t0=null,first=null,lastHit=null,gap=0,hits=0,per=[0,0,0],prev=0
 for(let t=0;t<160;t+=1/30){app.frame(t);if(s.phase==='play'){if(t0===null)t0=t;if(rnd()<(+process.env.RATE||.4))h.bot(1/30)}h.draw(t,1/30)
  if(s.phase==='play'){if(s.hits>hits){hits=s.hits;if(first===null)first=t-t0;lastHit=t}else if(lastHit!==null)gap=Math.max(gap,t-lastHit);per[s.wave]+=Math.max(0,s.score-prev)}else lastHit=null
  prev=s.score;if(s.phase==='tally')break}
 let keys=0;try{for(const k of ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter','1','2','3'])if(h.world.key&&h.world.key(k))keys++}catch(e){keys='err'}
 console.log(name.padEnd(9),String(first===null?'never':first.toFixed(1)+'s').padEnd(9),(gap.toFixed(1)+'s').padEnd(12),per.map(Math.round).join(' / ').padEnd(21),String(keys))
}
