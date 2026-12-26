// Observe an ordinary playthrough inside the real built offline player. The
// inserted observer calls only read values, never modify choices or timing.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const noop=()=>{}
const sourceURL=new URL('../.wrangler/story/dist/pixel-flight.js',import.meta.url)
const digest=src=>createHash('sha256').update(src).digest('hex')
const unique=(list,value)=>{if(value!==null&&value!==undefined&&!list.includes(value))list.push(value)}
function noPaint(){
 const grad=()=>({addColorStop:noop})
 const canvas={width:600,height:360}
 let depth=0
 const ctx={canvas,createLinearGradient:grad,createRadialGradient:grad,measureText:t=>({width:10*String(t).length}),
  save(){depth++},restore(){assert(--depth>=0,'canvas underflow')},getTransform:()=>({a:1,b:0}),
  globalAlpha:1}
 for(const fn of 'arc arcTo beginPath bezierCurveTo clearRect clip closePath drawImage ellipse fill fillRect fillText lineTo moveTo putImageData quadraticCurveTo rect reset resetTransform rotate roundRect scale setLineDash setTransform stroke strokeRect strokeText transform translate'.split(' '))ctx[fn]=noop
 canvas.getContext=()=>ctx
 return canvas
}
function instrument(bundle){
 const hooks=[]
 const after=(needle,add,required=false)=>{
  if(!bundle.includes(needle)){
   if(required)throw Error('Missing required player entry '+needle)
   hooks.push(needle.slice(0,46)); return
  }
  assert.equal(bundle.split(needle).length,2,'ambiguous point '+needle)
  bundle=bundle.replace(needle,()=>needle+add)
 }
 after('function arcadeRun(api,k,spec,auto=false){','\n if(!auto) pysObserve.begin(k,spec)',true)
 after('world.paint(t,dt,phase===\'finale\'?clock:phase===\'tally\'&&world.finale?world.finale:0)','\n  if(!auto) pysObserve.frame(k,spec,s,world,phase)',true)
 after('subs.push(sub(!j));cool=.4',';pysObserve.snap(w,film,subs.length,subs.filter(x=>x.draw===k.prop).length)')
 after('film--;cool=.5;flash=.22',';pysObserve.counter("shutter")')
 after('o.found=.01;foundAt=s.age;idle=0',';pysObserve.counter(o.main?"foundMain":o.own?"foundDetail":"foundOther")')
 after('slot.ok=true;toss.push({o,x:o.x,y:rowY(o.row),t:0});','pysObserve.food(list[o.j].item);')
 after('plate={t:0,best};done++;stage=\'serve\'',';pysObserve.counter("served")')
 after('const y=rowY(o.row),on=stage===\'add\'&&eligible(o.j);','if(o.j<0&&o.x>0&&o.x<600)pysObserve.decoy(o.k);')
 const count=bundle.includes('const n=k.garden?.count||3+s.wave,x=xs(n)')?'k.garden?.count||3+s.wave':'3+s.wave'
 after('const n='+count+',x=xs(n);','pysObserve.pots(n);')
 after('function paint(x,y,size,angle=0,growth=1){','pysObserve.decorated(item,shape,texture);')
 after('const hot=scorched?.item===show[j].item',';if(hot)pysObserve.scorch(show[j].item)')
 after('const take=finish&&steal,tryIt=smooth((t-.46)/.72),pull=smooth((t-1.17)/.68)',";if(finish)pysObserve.theft(take?'stole':'missed')")
 after('const coals=overCoals(k)',';pysObserve.stove(coals)')
 after('const SP=[[300,176],[212,184],[388,184],[254,217],[346,217]],PX=[178,300,422],PY=318',';pysObserve.menu(kinds.map(q=>q.item))')
 after('served++;side=1-side',';pysObserve.served(kinds[o.j].item)')
 after('function meal(api,auto=false,photo=false){','if(!auto&&!photo)pysObserve.meal(item,kind,who,target,loose);')
 after('const n=amount[j]++',';if(!auto&&!photo)pysObserve.fill(j)')
 after('passed[active]=true',';if(!auto&&!photo)pysObserve.plate(active)')
 const inject='c=ctx;d.to="Mia";d.from="Leo";d.suit=1;d.crew=[1,2,1,0,0,0,1,1,1,2,0,0,0];route={n:0};return {storyGame,validStory,gameAPI,frame(t){now=t},motion(v){instant=v}};'
 assert(bundle.includes('if(payload){\n d=payload;'))
 return {src:bundle.replace('if(payload){\n d=payload;',()=>inject+'if(payload){\n d=payload;'),hooks}
}

// The game uses a deterministic local RNG for mechanics. Particle effects can
// use Math.random, which is irrelevant to all readings here.
export function makePlayer(){
 const source=readFileSync(sourceURL,'utf8')
 const {src,hooks}=instrument(source)
 const ctx=noPaint().getContext('2d')
 const dom={getElementById:()=>({addEventListener:noop}),addEventListener:noop,createElement:noPaint}
 const storage={getItem:()=>null,setItem:noop}
 let chapters=null,current=null
 const fields=('progress good total lap helper acting owner item end cause ready done marks step action outcome discovered checked spots '+
  'courtNo cycling lighthouse scarf answered leader reply rhythm played judged boarded shots lit changed setting surface sleeveColor benchColor '+
  'animal blocker mode result shot side segment wallHits bounces wave vehicle phase past started').split(' ')
 const track={
  begin(k,spec){
   if(!chapters)return
   current={id:spec.id,item:k.item,name:k.name,scene:k.p.scene,quiet:!!spec.quiet,
    bits:[...new Set(k.bits.filter(b=>!!b.draw).map(b=>b.item))],facts:spec.facts||null,
    waves:[],phases:[],steps:[],counts:{},status:null}
   if(spec.id==='guard')current.thief=k.thief
   if(k.cast?.props?.length)current.cast=k.cast.props.map(q=>q.name)
   if(k.food)current.kitchen={available:k.food.list.map(q=>q.item),method:k.food.method,taken:[],decoys:[]}
   chapters.push(current)
  },
  frame(k,spec,s,w,phase){
   if(!current)return
   unique(current.phases,phase)
   if(phase!=='play'&&phase!=='finale')return
   unique(current.waves,s.wave)
   if(w.beneficiary)current.beneficiary=w.beneficiary
   if(w.stepName)unique(current.steps,w.stepName)
   const status=typeof w.status==='function'?w.status():null
   if(status){
    unique(current.steps,status.phase)
    current.status=Object.fromEntries(fields.filter(key=>key in status).map(key=>[key,status[key]]))
    // Count subjects geometrically. A claimed 'ready' state is not proof
    // that every subject actually fits inside a frozen camera frame.
    if(status.shots&&Array.isArray(status.targets)&&status.frame){
     const {x,y,w,h}=status.frame
     current.status.subjects=status.targets.length
     current.status.inFrame=status.targets.filter(q=>q.left>=x-w/2&&q.right<=x+w/2&&q.top>=y-h/2&&q.bottom<=y+h/2).length
    }
   }
   current.hits=s.hits;current.misses=s.misses
  },
  counter(key){if(current)current.counts[key]=(current.counts[key]||0)+1},
  meal(item,kind,who,target,loose){
   if(!chapters)return
   current={id:'meal',item,kind,beneficiary:who,target:target.slice(),loose,amount:[0,0],passed:[]}
   chapters.push(current)
  },
  fill(j){if(current?.amount)current.amount[j]++},
  plate(j){if(current?.passed)current.passed.push(j)},
  food(item){if(current?.kitchen)unique(current.kitchen.taken,item)},
  decoy(j){if(current?.kitchen)unique(current.kitchen.decoys,['shoes','key','book','phone','cactus'][j])},
  snap(w,film,total,lead){if(current)(current.snap??=[]).push({wave:w,film,total,lead})},
  pots(n){if(current)unique(current.pots??=[],n)},
  stove(coals){if(current)current.stove=coals?'grill':'pot'},
  decorated(item,shape,texture){if(current?.kitchen&&current.item===item)current.decorated={shape,texture}},
  theft(outcome){if(current?.id==='guard')current.epilogue=outcome},
  scorch(item){if(current?.id==='simmer')current.scorched=item},
  menu(items){if(current)current.menu=items},
  served(item){if(current)unique(current.dishes??=[],item)},

 }
 const app=Function('ctx','document','requestAnimationFrame','localStorage','pysObserve','Path2D','fetch',src+
  '\nreturn lantern(null,{})')(ctx,dom,noop,storage,track,undefined,()=>{throw Error('Player network disabled')})
 function run(record,{maxSteps=8200,dt=.05}={}){
  const plan=record.answer.plan
  if(!plan)return {question:!!record.answer.question}
  let stage='validate'
  const result={valid:app.validStory(plan,plan.id),wins:0,scoreCallbacks:0,chapters:[]}
  try{
   assert.equal(result.valid,true)
   stage='build'
   app.motion(false)
   app.frame(0)
   const card=app.storyGame({id:plan.id,fixed:true,plan:structuredClone(plan),body:record.memory})
   result.directed=!!card.directed
   result.timed=!!card.timed
   result.tip=card.tip||''
   result.goal=card.goal||''
   stage='controls'
   chapters=result.chapters;current=null
   const live=card.build(app.gameAPI({win:()=>result.wins++,result:data=>{result.scoreCallbacks++;result.score=data.score}}))
   result.bot=typeof live.bot==='function'
   result.api=Object.keys(live).filter(k=>['world','state','step','draw','key','tap','move','up','bot','begin'].includes(k))
   stage='start'
   const portions=current?.id==='meal'&&current.loose
   let nextPress=0
   if(portions)result.keyboard=true
   else live.tap?.(300,220)
   for(let i=0;i<maxSteps&&!result.wins;i++){
    const t=i*dt;app.frame(t)
    stage='bot';live.bot?.(dt)
    if(portions&&t>=nextPress){
     const j=current.amount.findIndex((v,j)=>v<current.target[j])
     if(j!==-1)live.key(j?'ArrowRight':'ArrowLeft')
     live.key('Enter')
     nextPress=t+(j===-1?1.35:.32)
    }
    stage='draw';live.draw(t,dt)
    result.seconds=+(t+dt).toFixed(2)
    if(!result.bot&&!result.keyboard&&i>160)break
   }
   if(live.state)result.retries=live.state.assist
   if(plan.mode==='guard'&&result.wins){stage='epilogue';card.cameo?.(2.2,true)}
   result.stage=result.wins===1?'win':result.bot?'cutoff':'unobserved-no-bot'
   return result
  }catch(e){
   result.error={at:stage,message:String(e.message).slice(0,132),where:String(e.stack||'').split('\n')[1]?.slice(0,132)}
   return result
  }finally{chapters=null;current=null}
 }
 return {run,hooks,hash:digest(source)}
}
