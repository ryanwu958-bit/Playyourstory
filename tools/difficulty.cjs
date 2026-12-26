// Run node build-stories.mjs first, then node tools/difficulty.cjs from the
// repository root. Plays the first try of every template five ways, five times
// each, and prints the middle score beside the three star goals:
//   expert  the built-in player on every frame
//   good    the built-in player on three frames in four, with a stray tap every 5 s
//   casual  the built-in player on two frames in five, with a stray tap every 2.2 s
//   mash    random taps and short drags, four or five a second
//   lazy    one tap in the middle every second
// Mash and lazy should never reach a star. The built-in players are faster than
// people in the reflex games, so set a first star well under expert.
// ONLY="simmer merge" limits the run to those templates.
const assert=require('node:assert/strict')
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
const plans={
 catch:{id:12,mode:'catch'},aim:{id:0,mode:'aim'},guard:{id:68,mode:'guard',actor:'dog'},claw:{id:136,mode:'claw'},find:{id:30,mode:'find'},repair:{id:81,mode:'repair'},
 share:{id:85,mode:'share',item:'cake',sharing:{kind:'larger',who:'recipient'},challenge:{...base.challenge,twist:'portion'}},
 kitchen:{id:126,mode:'kitchen',item:'pancake',kitchen:{method:'flip',ingredients:[{name:'Flour',color:'white',item:'flour'},{name:'Eggs',color:'yellow',item:'egg'}],finish:'Flip'}},
 recover:{id:104,mode:'recover',item:'icecream',recovery:{cause:'drop',helper:'sender',event:'You dropped it',reply:'I got it'}},
 mishap:{id:20,mode:'mishap',mishap:{fate:'spill',beats:['I was nervous','I spilled the tea']},rule:rule({nerves:'shaky'})},
 chase:{id:8,mode:'journey',item:'tart',journey:{...run,pursuer:{who:'waiter',look:'waiter',mood:'cross',source:'x'}}},
 walk:{id:8,mode:'journey',item:'tart',journey:{...run,pursuer:null}},
 ...Object.fromEntries('stack merge slice climb rhythm match fish drive ski beat simmer maze rally glide snap trace dance row sneak pour echo dash balance dive herd tend'.split(' ').map(play=>[play,{play}]))
}
let seed=1;const rnd=()=>{seed=(Math.imul(seed,1103515245)+12345)>>>0;return (seed>>>8)/16777216}
function play(name,patch,kind){
 const plan={...base,...patch};assert(app.validStory(plan,plan.id),name+' valid')
 app.motion(false)
 const g=app.storyGame({id:plan.id,fixed:true,body:'A memory.',plan});let wins=0,mark=null
 const h=g.build(app.gameAPI({win:()=>wins++,result:r=>mark=r}));
 h.tap(300,200)
 let first=null,lastTap=0,started=false,peak=0
 for(let t=0;t<150&&!wins;t+=1/30){
  app.frame(t)
  const s=h.state
  if(s.phase==='play'){
   started=true
   if(kind==='bot')h.bot(1/30)
   else if(kind==='good'){if(rnd()<.75)h.bot(1/30);if(t-lastTap>5){lastTap=t;const x=40+rnd()*520,y=70+rnd()*270;h.tap(x,y);h.up(x,y)}}
   else if(kind==='casual'){if(rnd()<.4)h.bot(1/30);if(t-lastTap>2.2){lastTap=t;const x=40+rnd()*520,y=70+rnd()*270;h.tap(x,y);h.up(x,y)}}
   else if(kind==='mash'){if(t-lastTap>.22){lastTap=t;const x=40+rnd()*520,y=70+rnd()*270;h.tap(x,y);h.move(x+rnd()*80-40,y+rnd()*80-40);h.up(x,y)}}
   else if(kind==='lazy'){if(t-lastTap>1){lastTap=t;h.tap(300,200);h.up(300,200)}}
  }
  h.draw(t,1/30)
  peak=Math.max(peak,s.score)
  if(started&&s.phase==='tally'&&first===null)first={score:s.score,stars:s.stars(),hits:s.hits,misses:s.misses,top:s.top,lost:s.lost}
  if(first)break
 }
 return first||{score:peak,stars:-1}
}
const specGoals=name=>{const m=src.match(new RegExp("arcadeBook\\."+name+"=k=>\\(\\{id:'"+name+"'[^\\n]*?goals:\\[(\\d+),(\\d+),(\\d+)\\]"));return m?m.slice(1).map(Number):null}
const modeOf={chase:'journey',walk:'journey'}
console.log('template   goals                 expert       good         casual       mash         lazy')
const only=(process.env.ONLY||'').split(' ').filter(Boolean)
for(const [name,patch] of Object.entries(plans)){
 if(only.length&&!only.includes(name))continue
 const g=specGoals(modeOf[name]||patch.play||patch.mode)||[]
 const cell=r=>(String(r.score).padStart(5)+' '+'★'.repeat(Math.max(0,r.stars))+'·'.repeat(3-Math.max(0,r.stars))).padEnd(12)
 const row=['bot','good','casual','mash','lazy'].map(k=>{seed=7;const a=[0,1,2,3,4].map(()=>play(name,patch,k));a.sort((x,y)=>x.score-y.score);return {...a[2],lo:a[0].score,hi:a[4].score}})
 console.log(name.padEnd(10),('['+g.join(',')+']').padEnd(21),row.map(cell).join(' '), 'e lo-hi',row[0].lo+'-'+row[0].hi,'lazy lo-hi',row[4].lo+'-'+row[4].hi,'h/m e',row[0].hits+'/'+row[0].misses,'g',row[1].hits+'/'+row[1].misses,'c',row[2].hits+'/'+row[2].misses,'mash lo-hi',row[3].lo+'-'+row[3].hi,'mash h/m',row[3].hits+'/'+row[3].misses,'lazy h/m',row[4].hits+'/'+row[4].misses)
}
