// Output-independent mechanics checks. No estimate here is a human rating.
// The live player and these experiments share the same state integrator.
import {memoryPerformance,playMemoryScore} from './memory-score-play.mjs'
import {memoryWorld} from './memory-world.mjs'

export const weights={memory:25,decisions:20,emotion:15,art:15,physics:10,originality:10,clarity:5}
export function quality(ratings){
 let sum=0
 for(const [key,weight] of Object.entries(weights)){
  const n=ratings?.[key]
  if(!Number.isInteger(n)||n<0||n>10)return 0
  sum+=weight*n
 }
 return sum/10
}
export const designFamilies='aim timing pursuit stealth balance rhythm shelter reveal drawing temperature coordination pouring movement assembly discovery handoff tension care'
export const mechanicCodes='heat projectile catch snatch stealth search wrap balance liquid rhythm draw weather carry trace steady intercept release uncover echo stay'
export const brainstorm=`Pitch exactly six different ways to turn this memory into a playable system. Merely swapping an object, changing colors or varying speed is the same pitch. Start with the core decision the player makes and what visibly changes because of it. Identify one real, exact quote as the anchor. Include which state (trajectory, doneness, balance, exposure, visibility, pattern, drawing, position or another physical property) a later action inherits. The central mechanic deserves the most time. Use distinct families and give each fidelity and agency from 0 to 10. Use only the facts here. A quiet moment can be about the quality of the player's care. Explore six different physical interpretations of the same gesture if necessary. Do not invent related events to make six. These are short internal pitches. The player will never read them.`
export const physicalRules=`Build the selected idea as a small connected world. The concept is a starting direction only, never evidence. Set physics.centralBeat to the zero-based action where the player's decision matters most. Choose mass, surface resistance and response for what actually moves. A light object reacts more, a resistant surface responds gradually, and springy throws travel farther. These settings affect simulation and the controls.
The runtime interprets relationships, including these combinations:
- When something is tossed or flipped and then caught, use release on that thing then intercept with the receiver as subject and that thing as target, effect meet. A changed release alters the trajectory and the next catch. For a flip use spin and the actual number of turns. The final flip leads directly into the catch.
- If an animal steals something, the previous gesture prepares the theft. Use the animal as subject and stolen thing or loaded plate as target, alone, trace + leave. The actual snatch and retreat then happen automatically. Do NOT instruct the player to draw a route, chase or catch an animal unless that is a distinct action that also happened.
- For a person stealing a bite, put the actual theft verb on a steady approach with the food as subject. They can only move while unobserved. For food reserved at the right doneness use steady then carry. A drink pouring into a cup uses the drink as subject and the cup as receiver. A spill must visibly spill.
- A lost item hides, then uncover with the actual object covering it as target. Use carry + give to wrap a found scarf around the other person. Preserve its color. For a shape being drawn, the drawing is subject and the marked surface is target. Something that belongs on the other person has target -1.
The action labels should be short objectives. Let the runtime supply the actual input instructions. Never direct the player to tap or trace an automatic ending. Don't use a trace for a transfer to a person. Use trace for a drawn line or meaningful route only. No generic memory symbols. Match every action to the memory's own language.`

export const rubric=`Score the single candidate you would deliver, after reviewing all the supplied playtest results. These are editorial estimates, never claims of measured enjoyment. Return integer ratings 0 to 10 for each dimension. Memory-specific gameplay 25%, meaningful decisions and enjoyment 20%, emotional consequence 15%, expected art and animation 15%, physical responsiveness 10%, originality 10%, legibility and accessibility 5%. 10 is excellent, 9 is strong, 8 is good, 6 means a visible weakness. A candidate needs 85/100 weighted to pass. Refuse the choice if an important object is absent or wrong, the ending contradicts the memory, mindless repeated taps suffice, instructions mismatch the real control or the player's decisions have no effect. A final automatic reaction after a real decision is fine. For any repeated central mechanic within a gift, allow only when the actual event clearly warrants the same system. Give a concise reason in repeatReason only for this exception, null otherwise. Different action codes may share one central mechanic. Return issues and a precise remedy on any failure.`
export function shortlist(concepts,memory,avoid=[]){
 const used=new Set(avoid.flatMap(x=>[x.core,...(x.controls||[])]))
 const seen=new Set()
 const valid=Array.isArray(concepts)?concepts.filter(c=>c&&designFamilies.split(' ').includes(c.family)&&
   typeof c.anchor==='string'&&c.anchor.trim()&&memory.includes(c.anchor)&&
   [c.decision,c.consequence].every(x=>typeof x==='string'&&x.trim()&&x.length<=150&&!/[<>\p{Cc}]/u.test(x))&&
   [c.fidelity,c.agency].every(x=>Number.isInteger(x)&&x>=0&&x<=10)):[]
 const penalty={temperature:'heat',reveal:'search',drawing:'draw',shelter:'weather',pouring:'liquid',aim:'projectile',timing:'intercept',handoff:'carry'}
 const value=c=>3*c.fidelity+2*c.agency-(used.has(penalty[c.family]||c.family)?4:0)
 return valid.sort((a,b)=>value(b)-value(a)).filter(c=>{
  const idea=c.decision.trim().toLowerCase()
  if(seen.has(c.family)||seen.has(idea))return false
  seen.add(c.family);seen.add(idea)
  return true
 }).slice(0,3)
}

// Reference path at the same logical resolution as the player. The player
// adds its own illustration-specific contours. Input physics, transfers,
// catches, failures, cooked state and inherited positions run unchanged.
export function rehearsalPath(b){
 const anchors={left:[136,210],right:[464,210],top:[300,96],bottom:[300,259],center:[300,180]}
 const [x,y]=anchors[b.from],[X,Y]=anchors[b.to]
 const at=t=>{
  const d=b.curve==='loop'?Math.sin(2*Math.PI*t)*79:0
  const h=b.curve==='loop'?(1-Math.cos(2*Math.PI*t))*37:b.curve==='arc'?Math.sin(Math.PI*t)*38:
   b.curve==='wave'?Math.sin(Math.PI*2*t)*21:b.curve==='zigzag'?Math.sin(Math.PI*4*t)*14:0
  return {x:x+(X-x)*t+d,y:y+(Y-y)*t-h}
 }
 return {start:at(0),end:at(1),at,side:X>=x?1:-1,steps:6,length:Math.max(80,Math.hypot(X-x,Y-y))}
}
export function rehearse(score,acts,bias=0,strategy='follow',fps=24){
 const w=memoryWorld(score,acts),dt=1/fps
 const results=[],rounded=v=>Math.round(v*10)/10
 let effort=0,caught=0
 for(const [i,b] of score.beats.entries()){
  const repeats=b.control==='echo'?1:b.count
  for(let n=0;n<repeats;n++){
   const a=w.start(i,n,rehearsalPath(b))
   const timing=b.control==='release',skill=a.kind==='catch'||a.kind==='stealth'
   if(a.kind!=='snatch')effort++
   if(skill||a.kind==='snatch'){
    for(let j=0;j<fps*10&&!a.success&&!a.miss;j++){
     const target=strategy==='stationary'?300:a.landing.x+(strategy==='imprecise'?23:0)
     w.tick(dt,{held:a.kind!=='stealth'||a.glance<.66,x:target})
    }
    if(!a.success)return {completed:false,fail:a.kind,results,effort,caught}
    if(a.kind==='catch')caught++
   }else{
    const duration=timing?1.4+bias*.22:b.control==='stay'?2.3:1
    for(let j=0;j<fps*duration;j++){
     const u=j/(fps*duration),point=a.path.at(u)
     w.tick(dt,{held:true,x:point.x+bias*13,idealX:point.x,progress:u})
    }
    if(timing)w.launch(1+bias*.18,.18)
   }
   const x=a.end.x+(skill?0:bias*20)
   w.resolve({accuracy:skill?a.accuracy:1-Math.abs(bias)*.46,x,y:a.end.y})
   if(![a.end.x,a.end.y,a.start.x,a.start.y,a.heat,a.tilt].every(Number.isFinite))return {completed:false,fail:'invalid'}
   results.push({kind:a.kind,step:i,from:[rounded(a.start.x),rounded(a.start.y)],
    to:[rounded(w.history.at(-1).end.x),rounded(a.end.y)],...(timing?{landing:rounded(a.landing.x)}:{}),
    ...(a.kind==='heat'?{heat:rounded(a.heat)}:{})})
  }
 }
 return {completed:true,results,effort,caught,objects:w.objects}
}
export function audition(plan,memory,confirmedMention,avoid=[]){
 const {score}=plan,acts=memoryPerformance(score,memory,confirmedMention)
 const {core,kinds}=memoryWorld(score,acts)
 const played=[rehearse(score,acts,-.74,'follow',20),rehearse(score,acts,.73,'imprecise',30)]
 const failure=played.find(r=>!r.completed)
 if(failure)return {reject:'Simulation stopped during '+failure.fail+'. Repair the unreachable action.'}
 const [a,b]=played
 const different=a.results.filter((step,i)=>JSON.stringify(step)!==JSON.stringify(b.results[i])).length
 const gestures=score.beats.flatMap((step,i)=>kinds[i]==='snatch'?[]:[step.control])
 const taps=gestures.every(c=>c==='intercept'||c==='echo')
 if(!a.effort||core==='snatch')return {reject:'Put the central decision on a playable action before any automatic payoff.'}
 if(taps&&score.beats.filter(b=>b.control==='echo').every(b=>b.count<2)&&gestures.every(c=>c==='echo'))
  return {reject:'A series of isolated taps needs an actual physical goal.'}
 // Compare decisions when available. Stealth and judging doneness can
 // share steady/carry on the wire but have different input and feedback.
 const repeated=avoid.some(x=>x.core?x.core===core:x.controls?.join('/')===score.beats.map(b=>b.control).join('/'))
 if(controlConflict(score,kinds))return {reject:'An explicit instruction conflicts with the actual control. Name the physical objective and leave prompts to the player.'}
 const touch=tryControls(plan,memory,confirmedMention)
 if(!touch.passed)return {reject:'The touch run stalled on action '+(touch.beat+1)+'. Change the control or route.'}
 const tapping=tryControls(plan,memory,confirmedMention,'tap')
 if(tapping.passed)return {reject:'Repeated taps in one place solve this program. Add a meaningful movement, timing or choice.'}
 const summary={core,repeated,systems:kinds,decisions:a.effort,completed:played.length,touch,tapsStoppedAt:tapping.beat,
  variedStates:different,timingOnly:taps,early:a.results,late:b.results}
 if(kinds.includes('catch')){
  const passive=rehearse(score,acts,.92,'stationary',24)
  summary.stationaryCatch=passive.completed
  if(!different||passive.completed)return {reject:'Movement should make a difference to the catch.'}
 }
 return summary
}

// One bounded touch run through the player's actual input API. The solver
// observes the current targets but cannot set positions, solve a beat, or
// advance the score. No DOM, dynamic evaluation, user photos or saved state.
export function tryControls(plan,memory,mention,policy='follow'){
 const card=playMemoryScore({},{p:plan,memory,mention,arrangement:0,rehearsal:true})
 let wins=0,frames=0,presses=0,moves=0
 const inputs=[]
 const player=card.build({win:()=>wins++})
 const state=player.state,read=()=>player.world.status(true)
 const live=()=>state.phase==='play'
 function advance(){player.advance(1/24);frames++}
 function until(done,max=480){
  for(let n=0;n<max&&!done();n++)advance()
  return done()
 }
 function down({x,y}){presses++;player.tap(x,y)}
 function move({x,y}){moves++;player.move(x,y)}
 function up({x,y}){player.up(x,y)}
 function tap(p){down(p);up(p)}
 const report=(failure='')=>({passed:wins===1&&!failure&&state.phase==='done',
  beat:state.beat,frames,presses,moves,inputs,misses:state.misses,score:state.score,...(failure?{failure}:{})})
 player.begin()
 const maxSteps=plan.score.beats.reduce((n,b)=>n+b.count,0)
 for(let j=0;j<maxSteps&&live();j++){
  const q=player.world.status(),b=q.control,origin=q.subject
  inputs[state.beat]=q.sear?'sear':q.search?'search':(['catch','snatch','stealth'].includes(q.kind)?q.kind:b)
  if(q.kind==='snatch'){
   until(()=>!live())
  }else if(policy==='tap'){
   // Hold the screen position fixed across every action in this trial.
   for(let n=0;n<216&&live();n++){
    if(n%4===0)tap({x:300,y:180})
    advance()
   }
  }else if(q.kind==='catch'){
   down(q.plate)
   move({x:q.landing.x,y:q.plate.y})
   until(()=>!live())
   up(q.landing)
  }else if(q.kind==='stealth'){
   for(let n=0;n<240&&live();n++){
    const {held,glance}=read()
    if(held&&glance>.45)up(origin)
    else if(!held&&glance<.4)down(origin)
    advance()
   }
  }else if(q.sear){
   down(origin)
   until(()=>read().window)
   up(origin)
  }else if(q.search){
   const side=q.cover.x>300?-1:1
   down(q.cover)
   up({x:q.cover.x+side*119,y:q.cover.y})
   const {subject,uncovered}=read()
   if(!uncovered)return report('cover')
   down(subject)
   up({x:subject.x-side*69,y:subject.y})
  }else if(b==='echo'){
   const reply=[]
   for(let n=0;n<480;n++){
    const {light,watching}=read()
    if(!watching)break
    if(light>=0&&light!==reply.at(-1))reply.push(light)
    advance()
   }
   for(const i of reply)tap(q.nodes[i])
  }else if(b==='release'){
   down(origin)
   until(()=>{const r=read();return r.window&&r.charge>=.96})
   up(origin)
   until(()=>!live())
  }else if(b==='stay'){
   down(origin)
   until(()=>!live())
   up(origin)
  }else if(b==='intercept'){
   until(()=>{const r=read();return r.window&&r.position>.989})
   tap(q.destination)
  }else if(b==='steady'){
   down(origin)
   for(let n=0;n<240&&live();n++){move(read().subject);advance()}
   up(origin)
  }else if(b==='uncover'){
   const {x,y}=q.mist
   down({x:x-55,y:y-36})
   for(let i=0;i<5&&live();i++){
    move({x:x+(i%2?55:-55),y:y-36+18*i})
    move({x:x+(i%2?-55:55),y:y-36+18*i})
   }
   up({x,y})
  }else{
   down(origin)
   for(const pt of q.points)move(pt)
   up(q.destination)
  }
  if(state.phase!=='resolve')return report(b)
  if(!until(()=>live()||state.phase==='done',160))return report('transition')
 }
 return report()
}

// Control instructions come from the player. A writer may describe tapping
// a real drum or tracing a real shape, even if the gesture differs.
export function controlConflict(score,kinds){
 for(const [i,b] of score.beats.entries()){
  const label=b.action.normalize('NFKC').trim().toLowerCase()
  const source=b.source.normalize('NFKC').toLowerCase()
  const intent=/^(?:please )?(tap|click|drag|swipe|trace|rub|press|release|hold down|hold and release)\b|^(点击|點擊|拖动|拖動|长按|長按|滑动屏幕|滑動螢幕|松开|鬆開)/u.exec(label)
  if(!intent)continue
  const word=intent[1]||intent[2],kind=kinds[i]
  if(kind==='snatch')return true
  if(source.includes(word)&&!/^(?:click|hold down|点击|點擊|长按|長按)$/u.test(word))continue
  const contact=['catch','wrap','search'].includes(kind)?'carry':kind==='stealth'?'stay':b.control
  if(/^(?:click|tap|点击|點擊)$/u.test(word)&&!['intercept','echo'].includes(contact))return true
  if(/^(?:trace|rub)$/u.test(word)&&contact!==(word==='rub'?'uncover':'trace'))return true
  if(/^(?:drag|swipe|拖动|拖動|滑动屏幕|滑動螢幕)$/u.test(word)&&!['carry','trace','uncover','steady'].includes(contact))return true
  if(/^(?:release|press|hold down|hold and release|长按|長按|松开|鬆開)$/u.test(word)&&!['release','stay','steady'].includes(contact))return true
 }
 return false
}
