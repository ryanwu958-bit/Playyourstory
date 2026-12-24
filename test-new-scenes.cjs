// Run node build-stories.mjs first. Plays the quiet, chase and mishap scenes
// in the bundled offline player with touch, keys, easy and reduced motion.
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync('.wrangler/story/dist/pixel-flight.js','utf8')
const noop=()=>{},gradient=()=>({addColorStop:noop}),words=new Set()
let depth=0
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:gradient,createRadialGradient:gradient,measureText:t=>({width:10*String(t).length}),fillText:t=>words.add(String(t)),
 save(){depth++},restore(){assert(--depth>=0)}},{get(o,k){return k in o?o[k]:(...args)=>{for(const x of args)if(typeof x==='number')assert(Number.isFinite(x),'Bad coordinate in '+String(k))}}})
const dom={addEventListener:noop,getElementById:()=>({addEventListener:noop})}
const inject='c=ctx;d.to="Mia";d.from="Leo";route={n:0};return {storyGame,gameAPI,frame(t){now=t},motion(v){instant=v}};'
const app=new Function('ctx','document','requestAnimationFrame',src.replace('if(payload){\n d=payload;',()=>inject+'if(payload){\n d=payload;')+'\nreturn lantern(null,{})')(ctx,dom,noop)
const art={light:'night',sky:'rain',details:[],icon:null,pose:'auto'}
const base={count:1,color:'blue',actor:'none',scene:'bedroom',title:'That night',place:'Home',name:'Phone',item:'phone',intro:'Remember this?',ending:'We barely said anything.',illustration:art,challenge:{pace:'relaxed',rounds:3,twist:'trail',setup:'Stay a while.',payoff:'Still here.'}}
const vigil={...base,id:105,mode:'vigil',vigil:{together:'apart',from:'night',to:'dawn',beats:['You stayed on the phone','We barely said anything.']}}
const near={...vigil,vigil:{together:'near',from:'dusk',to:'night',beats:['谁都没有说话']}}
const mishap=(fate,item)=>({...base,id:20,mode:'mishap',item,scene:'lake',mishap:{fate,beats:['We built a raft','and it sank']},challenge:{...base.challenge,twist:'balance'}})
const chase=look=>({...base,id:8,mode:'journey',item:'tart',color:'yellow',scene:'rainstreet',journey:{travel:'run',destination:'The corner',beats:['Out the door!','Through puddles','Around the corner'],pursuer:{who:'grumpy waiter',look,mood:'cross',source:'chased us'}}})
const seenDemo=new Set()
function play(plan,{instant=false,easy=false}={}){
 app.motion(instant)
 const g=app.storyGame({id:plan.id,fixed:true,body:'A memory.',plan});assert(g.directed,plan.mode)
 const s={wins:0,t:0,g,hud:''},game=g.build(app.gameAPI({say:x=>s.hud=x,win:()=>s.wins++,easy}))
 s.run=sec=>{for(let i=0;i<sec*15;i++){s.t+=1/15;app.frame(s.t);words.clear();game.draw(s.t,1/15,1/15);assert.equal(depth,0)}return s}
 s.game=game
 const key=plan.mode+instant+JSON.stringify(plan.rule||'')+(plan.mishap?.fate||plan.journey?.pursuer.look||plan.vigil.together)
 if(!seenDemo.has(key)){seenDemo.add(key);const demo=g.preview();for(let t=0;t<14;t+=1/8){app.frame(t);demo(t,1/8);assert.equal(depth,0)}}
 for(const end of [false,true])for(const t of [0,.4,2]){g.cameo(t,end);assert.equal(depth,0)}
 return s
}
for(const plan of [vigil,near])for(const opts of [{},{instant:true},{easy:true}]){
 let s=play(plan,opts).run(20);assert.equal(s.wins,0,'The night waits')
 s.game.tap(300,200);s.run(1.5);s.game.up();s.run(30);assert.equal(s.wins,0,'Letting go only pauses')
 s.game.tap(300,200);s.run(20);assert.equal(s.wins,1)
 s=play(plan,opts);for(let i=0;i<14;i++){assert(s.game.key(' '));s.run(1)}assert.equal(s.wins,1,'Keys work without a hold')
}
for(const [fate,item] of [['spill','cup'],['sink','boat'],['fall','cake'],['break','cookie']])for(const opts of [{},{instant:true},{easy:true}]){
 let s=play(mishap(fate,item),opts).run(20);assert.equal(s.wins,1,'It always goes, once')
 s=play(mishap(fate,item),opts);for(let i=0;i<60;i++){s.game.tap(i%2?20:580,200);s.game.key(i%3?'ArrowLeft':'ArrowRight');s.run(.2)}s.run(6);assert.equal(s.wins,1)
}
for(const look of ['waiter','chef','guard','person','dog','cat','goose']){
 const s=play(chase(look));s.run(4);assert.match(s.hud,/right behind/)
 for(let i=0;i<900&&!s.wins;i++){const lane=s.hud.match(/lane (\d)/);if(lane)s.game.key(lane[1]);s.run(.15)}
 assert.equal(s.wins,1,look)
}
for(const lane of [1]){const s=play(chase('waiter'),{instant:true});for(let i=0;i<60&&!s.wins;i++){for(const k of ['1','2','3']){s.game.key(k);s.run(.5)}}assert.equal(s.wins,1)}
// The part that makes it theirs changes the rules, and never the ending.
const none={witness:null,struck:null,nerves:'calm',talk:null,gift:null,road:null,seat:'none'}
const shoes={item:'shoes',color:'blue',name:'拖鞋',source:'拖鞋'},pizza={item:'pizza',color:'yellow',name:'Slice of pizza',source:'one slice'}
for(const instant of [false,true]){
 for(const rule of [{...none,witness:{who:'我爸',look:'parent',source:'我爸'},struck:shoes,nerves:'shaky'},{...none,talk:{source:'your speech'}},{...none,witness:{who:'Grandma',look:'elder',source:'Grandma'}}])
  for(const fate of ['spill','sink']){const s=play({...mishap(fate,'cup'),rule},{instant});for(let i=0;i<25;i++){s.game.tap(i%2?20:580,200);s.run(.45)}s.run(8);assert.equal(s.wins,1)}
 for(const [by,seat] of [['car','steps'],['train','bench'],['walk','curb'],['bike','none']]){
  const s=play({...near,rule:{...none,road:{by,length:'four hours',source:'you drove four hours'},seat}},{instant});s.run(6);assert.equal(s.wins,0)
  s.game.tap(300,200);s.run(20);assert.equal(s.wins,1)
 }
 const dog={...chase('dog'),rule:{...none,gift:pizza}};dog.journey={...dog.journey,pursuer:{who:'stray dog',look:'dog',mood:'neutral',source:'followed us'}}
 const s=play(dog,{instant});s.run(3);assert.equal(s.wins,0)
 s.game.tap(300,200);s.run(6);if(!instant)assert.match(s.hud,/waits? for you|wait for you/)
 for(let i=0;i<400&&!s.wins;i++){for(const k of instant?['1','2','3']:[s.hud.match(/lane (\d)/)?.[1]||'2'])s.game.key(k);s.run(.25)}assert.equal(s.wins,1)
}
console.log('Quiet scenes wait and cannot be lost, mishaps always end as they did, and every pursuer can be outrun.')
