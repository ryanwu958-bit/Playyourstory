// A rally from the receiver's end of the court. All artwork and trajectories are
// local. Keep helpers inside this factory so it can travel with an offline gift.
export function sportRally(k){
 const memory=String(k?.memory||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'")
 // A court name alone can be a place to meet. Require evidence of a game,
 // and prefer the played sport over a rejected alternative.
 let id='',best=0
 const equipment=/\b(?:rall(?:y|ies|ied|ying)|serv(?:e|es|ing|ed)|games?|matches?|returns?|returned|volley(?:ed)?|racc?quets?|rackets?|paddles?|shuttlecocks?|backhands?|forehands?|smash(?:ed)?|tournament|doubles|singles|practi[cs](?:e|ed|ing)|drill|rematch|sets?)\b|发球|發球|球拍|扣杀|扣殺|接球|回球|击球|擊球|对打|對打|球赛|球賽|比赛|比賽|切磋|练球|練球|杀球|殺球|对拉|對拉|一局|一场|一場/
 const objectUse=/\b(?:lost|found|left|forgot|dropped|stole|took)\s+(?:our|your|her|his|my|the)\s+(?!last|first|final|opening|next|second|third|squash|tennis|badminton|ping|match|set|game|serve|point|round|tournament|rally|championship|doubles|singles)[a-z]+(?: [a-z]+)?\s+(?:at|on|near|beside|in)\s+(?:the )?$/
 const play=/\b(?:play(?:ed|ing|s)?|beat|won|lost|win|rallied|served|returned|drill|hit|tried|practi[cs]ed|learn(?:ed|t|ing)?|teach(?:ing)?|taught|jugamos|jugando|jugar|joué|jouait|jouions)\b|(?:打|玩|练|練|学|學|教|赢|贏|输|輸|击|擊|对战|對戰|切磋|开球|開球|挥拍|揮拍|球赛|球賽|比赛|比賽|接发|接發|回击|回擊)/
 for(const match of memory.matchAll(/\b(?:table[ -]?tennis|ping[ -]?pong|tenis de mesa|tennis de table|squash|badminton|bádminton|pickle[ -]?ball|tennis|tenis)\b|羽毛球|匹克球|乒乓(?:球)?|桌球|壁球|网球|網球|スカッシュ|バドミントン|卓球|テニス/g)){
  const name=match[0],a=match.index,b=a+name.length
  const before=memory.slice(Math.max(0,a-76),a).split(/[.?!。！？;；,，]|\b(?:but|instead|then)\b|但是|而是|结果|結果|后来|後來/).pop()
  const after=memory.slice(b,b+76).split(/[.?!。！？;；,，]|\b(?:but|instead|then)\b|但是|而是|结果|結果|后来|後來/)[0]
  // The court can be named first. Only use the adjoining clause when it
  // describes playing with a racket or a specific stroke on that court.
  const next=memory.slice(b,b+144).split(/[,，:：]/)[1]?.split(/[;.!?。！？；]/)[0]||''
  const servingFood=/\bserv(?:e|ed|ing)\b.{0,18}\b(?:tea|coffee|food|lunch|dinner|drinks?|cake|sandwiches)\b/.test(next)
  const nearby=!servingFood&&/^\s*(?:court\b|[馆館场場])/.test(after)&&!/\b(?:not|never|didn't|watch(?:ed|ing)?|almost|planned)\b|没|沒|从未|差[点點]|不想|观看|觀看/.test(next)&&
   (/\b(?:serve[ds]?|volley(?:ed)?|rallied|forehand|backhand|smash(?:ed)?)\b|[发發]球|扣[杀殺]|回球|[对對]打/.test(next)||
    /\b(?:play(?:ed|ing)?|practi[cs]ed)\s+(?:(?:a |the )?(?:match|game|returns?|shots?)\s+)?(?:with|using)\b.{0,24}\b(?:racquet|racket|paddle|shuttlecock)s?\b|(?:[打练練].{0,9}球拍|球拍.{0,9}[打练練])/.test(next))
  const area=before+name+after,wall=/squash|壁球|スカッシュ/.test(name),table=/table|mesa|ping|乒乓|桌球|卓球/.test(name),shuttle=/badminton|bádminton|羽毛|バド/.test(name)
  if(/\b(?:no|not|never|didn't|don't|couldn't|skipped|cancelled|watch(?:ed|ing)?|instead of|rather than|dreamed of|planned to|wanted to|meant to|going to|supposed to)\b.{0,26}$|(?:没|沒|没有|不打|不想|不是|不玩|放弃|取消|观看|觀看|以为|以為|本想|想去|打算).{0,9}$/.test(before))continue
  if(/^\s*(?:was cancel|never happened|shoes?|sneakers?|bracelet|elbow|soup|seeds?|pie|bread|salad|ravioli|risotto|blossoms?|casserole|from the garden|没打|沒打|取消)/.test(after))continue
  if(wall&&/\b(?:soup|roast|recipe|kitchen|vegetable|pumpkin|lunch|dinner|supper|salad|puree|purée|oven)\b/.test(area)&&!/\b(?:played|rally|rallied|tournament|match)\b/.test(area))continue
  if(wall&&(/(?:butternut|acorn|spaghetti|roast(?:ed|ing)?|baked|mashed|pumpkin|yellow|cook(?:ed|ing)?)\s*$/.test(before)||/^\s+(?:the|a|our|my|your|that|this|his|her)\s+/.test(after)&&!/\b(?:play|played|playing|rally|rallied|court|match)\b/.test(area)))continue
  if(/(?:看|观看|觀看|观赏|觀賞)(?:了|完|着|著)?(?:一[场場])?$/.test(before)||/^\s*(?:海[报報]|poster\b|logo\b)/.test(after))continue
  if(/\bserv(?:e|ed|ing)\b[^.!?]{0,13}\b(?:tea|coffee|food|lunch|dinner|drinks?|cake|sandwiches)\b/.test(before))continue
  const local=nearby||play.test(area)||/[发發]出(?:第?[一二两兩][个個颗顆])?$/.test(before),game=equipment.test(area)
  if(objectUse.test(before)||/\b(?:found|looking for|searched|lost)\s+(?:my|your|his|her|the)\s+(?:glasses|keys|phone|watch|wallet|ring|bag|shoes)\b|(?:寻找|找到|丢了|弄丢|丟了|弄丟).{0,3}(?:钥匙|手機|手机|眼镜|眼鏡)/.test(area))continue
  if(/^\s*(?:balls?|球)(?!\w)/.test(after)&&!/(?:\b(?:rallied|rally|served?|returned?|forehand|backhand|volley|rackets?|paddles?)\b|接球|发球|發球|球拍|对打|對打)/.test(area))continue
  if(/\b(?:a |the )?(?:game of )?(?:catch|fetch|beer pong|trick shot|toss|golf|spoon race)\b|丢进|扔进|酒杯/.test(area))continue
  if(!game&&/(?:playing|played|play)\s+(?:with |near |beside |at |by )(?:the |a |an )?$/.test(before))continue
  if(!local&&/^(?: ball| rackets?| racquets?| paddles?|拍|球拍)/.test(after))continue
  if(!local&&!game&&!/^(?:our |my |your |first |a |one |last |more |again |[我们的你和第一次])*$/.test(before.trimStart()))continue
  if(!local&&!game&&after.trim().length>0&&!/^\s*(?:again|together|night|date|with |today|at |for |练习|練習|之夜)/.test(after))continue

  const weight=1+2*Number(local)+Number(game)+3*Number(/(?:play(?:ing|ed)?|a game of|a round of|打(?:了|过|過|一局|一场|一場|会儿|會兒)*)\s*$/.test(before))
  if(weight>=best){best=weight;id=wall?'squash':table?'tableTennis':shuttle?'badminton':/pickle|匹克球/.test(name)?'pickleball':'tennis'}
 }
 if(!id)return null
 const wall=id==='squash',table=id==='tableTennis',shuttle=id==='badminton',pickle=id==='pickleball',tennis=id==='tennis'
 const {abs,ceil,sin,cos,min,max,round,floor,PI}=Math,tau=PI*2
 const clamp=(u,l=0,h=1)=>min(h,max(l,u)),mix=(a,b,u)=>a+(b-a)*u,ease=u=>clamp(u)**2*(3-2*clamp(u))
 const tr=k.tr||((a,b)=>k.zh?b:a),still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const sports=tr({squash:'Squash',tableTennis:'Table tennis',badminton:'Badminton',pickleball:'Pickleball',tennis:'Tennis'},{squash:'壁球',tableTennis:'乒乓球',badminton:'羽毛球',pickleball:'匹克球',tennis:'网球'})
 const surface=wall?'front-wall':table?'table-net':shuttle?'badminton-net':pickle?'pickleball-net':'tennis-net'
 const projectile=wall?'squash-ball':table?'ping-pong-ball':shuttle?'shuttlecock':pickle?'pickleball':'tennis-ball'
 const tone={orange:'#ff8336',yellow:'#fbe740',blue:'#3d86e7',red:'#ec454c',green:'#59c869',purple:'#a475da',pink:'#ff83a4',black:'#332d43',white:'#fff9e4'}
 // Owner and player can differ. Only change hands when the words say so.
 // A shirt color is never evidence about a racket or a ball.
 const colors=Object.keys(tone),han='橙黄蓝红绿紫粉黑白'
 const rackets={sender:'',recipient:''}
 let racketColor='',ballColor=''
 const tools=/\b(?:(my|your|our|both|two|matching)(?: (?:matching|same|two|old|new|favorite|favourite|first|little|spare|borrowed|bright|dark|light)){0,3} )?(orange|yellow|blue|red|green|purple|pink|black|white) (?:(?:old|new|little|squash|tennis|table[ -]tennis|badminton|ping[ -]pong|pickleball|plastic|wooden|rubber|junior) ){0,2}(racket|racquet|paddle|bat|ball|shuttlecock)(s?)\b|([我你])?(?:的)?(?:那|一)?(?:把|支|个)?(?:旧|新)?([橙黄蓝红绿紫粉黑白])色?(?:的)?((?:羽毛|网|壁|乒乓|匹克)?球拍|拍子|(?:羽毛|网|壁|乒乓|匹克)?球)/gu
 const normalized=memory.replace(/[黃藍紅綠網舊個]/gu,ch=>'黄蓝红绿网旧个'['黃藍紅綠網舊個'.indexOf(ch)])
 for(const m of normalized.matchAll(tools)){
  const before=normalized.slice(max(0,m.index-70),m.index).split(/[,.;!?，。；！？]|\b(?:but|then)\b|但是|后来/).at(-1)
  if(/\b(?:not|without|instead of|didn't|never|forgot|left behind|lost|hoped to|wished for)\b.{0,25}$|没带|没用|不是|忘了|没有|丢了/u.test(before))continue
  const color=m[2]||colors[han.indexOf(m[6])],noun=m[3]||m[7]
  if(/^(?:ball|shuttlecock)$|球$/.test(noun)){ballColor=color;continue}
  const who=m[1]||m[5]
  let side=who==='my'||who==='我'?'sender':who==='your'||who==='你'?'recipient':''
  if(/\b(?:you (?:used|borrowed|held|swung|played with)|i (?:lent|handed|gave|passed) you) $|你(?:用|拿|借)(?:了|着)?$|我(?:借给|递给)你$/u.test(before))side='recipient'
  if(/\b(?:i (?:used|borrowed|held|swung|played with)|you (?:lent|handed|gave|passed) me) $|我(?:用|拿|借)(?:了|着)?$|你(?:借给|递给)我$/u.test(before))side='sender'
  racketColor||=color
  if(!side&&!(who||m[4]||/(?:两|兩)把$|各用|都用/.test(before)))side='recipient'
  if(side)rackets[side]=color
  else rackets.sender=rackets.recipient=color
 }
 const courtWord=memory.match(/\bcourt\s*(?:no\.?\s*|#)?(\d{1,2}\b|one|two|three|four|five|six|seven|eight|nine)\b|(?:第)?([0-9]{1,2}|[一二三四五六七八九])(?:号|號|区|區)(?:球场|球場|场|場)/)
 const num=courtWord?.[1]||courtWord?.[2]||''
 const court=Number(num)||max(0,['','one','two','three','four','five','six','seven','eight','nine'].indexOf(num),' 一二三四五六七八九'.indexOf(num))
 const hand=[...memory.matchAll(/\bleft[- ]hand(?:ed)?\b|\blefty\b|左手|左撇子/g)].find(m=>{
  const before=memory.slice(Math.max(0,m.index-29),m.index).split(/[,，.。!！;；]|\bbut\b/).at(-1)
  const after=memory.slice(m.index+m[0].length)
  return !/\b(?:not|wasn't|wasnt|never|didn't|almost|hurt|injured)\b|不是|没用|沒有用|并非/.test(before)&&!/^\s*(?:hurt|broke|was sore|was injured|受伤|痛|疼)/.test(after)
 })
 const left=!!hand,leftFriend=left&&/\b(?:i|me|my)\b(?!.*(?:\byou\b|\bi\b|\bmy\b))|我(?!.*你)/.test(memory.slice(max(0,hand.index-42),hand.index).replace(/\b(?:my|your) (?:last |first )?(?:serve|shot|lob|return)\b/g,''))
 // A coin toss, a lost item and a near miss are not the result of a game.
 // Evaluate separate clauses so a later real contact is still visible.
 const clauses=memory.split(/[,.?!;，。！？；]|\b(?:then|but|and (?=(?:you|i) (?:hit|clipped|touched)))\b|然而|可是|但是/)
 const events=clauses.filter(v=>!/\b(?:never|didn't|did not|didnt|almost|nearly|thought|imagined|without)\b|没|沒|差[点點]|[险險]些|以[为為]/.test(v))
 const score=memory.replace(/\b(?:won|lost) (?:the |our |my |your |a )?(?:coin toss|toss|lottery|balance|keys?|phone|wallet|watch|train|bus|racket|racquet|paddle|shoes?|bag|glasses)\b/g,'')
 const losses=/\bi (?:finally |still |just )?(?:lost\b|missed the last)|\byou (?:finally |still |just )?(?:beat me|won\b)|我(?:[终終][于於]|[还還]是|最[后後])?[输輸]|你(?:[终終][于於]|[还還]是|最[后後])?[赢贏]/.test(score)
 const wins=/\byou (?:finally |still |just )?(?:lost\b|missed the last)|\bi (?:finally |still |just )?(?:beat you|won\b)|你(?:[终終][于於]|[还還]是|最[后後])?[输輸]|我(?:[终終][于於]|[还還]是|最[后後])?[赢贏]/.test(score)
 const lost=losses===wins?'':losses?'sender':'recipient'
 const contact=events.filter(v=>wall?/\b(?:hit|clip(?:ped)?|struck|into|caught|off) (?:the )?tin\b|[击擊]中[铁鐵]皮|打到[铁鐵]皮|撞上[锡錫]板/.test(v):
  /\b(?:hit|touch(?:ed)?|tip(?:ped)?|clip(?:ped)?|caught|brushed|into|struck|kissed|in) (?:the )?(?:top of the )?net\b|(?:碰|撞|触|觸|擦|挂|掛|下|落在|卡在|打在|撞上|撞到)[网網]/.test(v)).at(-1)||''
 const tin=wall&&!!contact,net=!wall&&!!contact
 const lastShotSender=/\b(?:my |i )(?:last |final )?(?:shot|ball|serve|smash|return|hit|sent|clipped|drove).{0,28}\b(?:net|tin)\b|我(?:的|打的)?.{0,10}(?:擦|[触觸]|下|撞|[挂掛])[网網]/.test(contact)
 const facts={sport:id,surface,setting:wall?'squash-court':table?'table-tennis':shuttle?'badminton-court':pickle?'pickleball-court':'tennis-court',projectile,court,ballColor,racketColor,rackets,hand:left?(leftFriend?'sender':'recipient'):'',lost,
  end:tin?'tin':net?'net':lost?lost+'-lost':left?'left-return':'rally'}
 // Anchor a score to an explicit result. Dates and practice targets are
 // not final scores. Keep arcade points separate from the remembered result.
 const resultRows=[...memory.matchAll(/\b(you beat me|i beat you|i won|you won|you lost|i lost) (?:the (?:game|match) )?(?:by )?([0-9]{1,2})\s*(?:[-–—]|to)\s*([0-9]{1,2})\b|([我你])(?:以)?([0-9]{1,2})(?:比|[-–—:])([0-9]{1,2})(?:战胜|打败|赢了|贏了)/gu)]
 if(table&&resultRows.length===1&&!/\b(?:almost|nearly|if|maybe|would|imagined|thought|dreamed|wished|hoped|pretended|wanted|another game|doubles|rematch|next game)\b|差点|双打|假如|希望|想象|差點/u.test(memory)){
  const hit=resultRows[0],a=Number(hit[2]||hit[5]),b=Number(hit[3]||hit[6])
  const high=max(a,b),low=min(a,b)
  const first=hit[4]?hit[4]==='我':/^(?:i beat you|i won|you lost)$/.test(hit[1])
  const missed=/\bi (?:never returned|couldn't return|didn't return|did not return|missed every) (?:a single |any |one |your |of your )?serves?\b|我(?:一个|一個|连一个|連一個)?发球(?:都|也)?没接(?:到|住)/u.test(memory)?'sender':
   /\byou (?:never returned|couldn't return|didn't return|did not return|missed every) (?:a single |any |one |my |of my )?serves?\b|你(?:一个|一個|连一个|連一個)?发球(?:都|也)?没接(?:到|住)/u.test(memory)?'recipient':''
  if(high>low&&high<=40&&(!lost||lost===(first?'recipient':'sender'))){
   facts.matchScore={sender:first?high:low,recipient:first?low:high}
   if(!low&&high>=5&&missed===(first?'recipient':'sender'))facts.unreturned=missed
  }
 }
 const title=sports[id],prefix=tr(wall?'Watch it hit the wall, then bounce.':shuttle?'Catch the shuttle in midair.':table?'Wait for the bounce on your side.':pickle?'Bounce first. Stay out of the kitchen.':'Let it bounce inside the baseline.',
  wall?'先碰前墙，再落地一次。':shuttle?'趁羽毛球还在空中回击。':table?'等球在你这边弹起。':pickle?'先落地，站在禁区线后。':'让球在底线内弹起。')
 const tip=prefix+tr(' Tap the arrow when it turns gold.','箭头变金色时点击！')
 const special=tr(wall?'An early shot goes across the court, a later one down the line.':shuttle?'Strike early to smash, later to send a high clear.':table?'Hit on the rise for topspin, or wait and slice.':pickle?'Drive early or wait to dink into the kitchen.':'Hit early for a crosscourt drive, later for a lob.',
  wall?'早一点打斜线，晚一点打直线。':shuttle?'早一点扣杀，晚一点挑高球。':table?'抢上升期拉上旋，稍晚回削球。':pickle?'早一点抽球，晚一点轻吊进禁区。':'早一点打斜线，晚一点挑高球。')
 const goal=title+' · '+tip+tr(' You can also use ← and →. '+special+' Time it as the rings meet for extra points.','也可以用左右方向键。'+special+'双环重合时击球有额外加分。')
 const names=tr(wall?['Off the wall','Crosscourt','Long drives']:shuttle?['High clears','Drop shots','Fast exchanges']:table?['One bounce','Sidespin','Quick blocks']:pickle?['Two bounces','Kitchen line','Soft hands']:['Warm up','Wide angles','Match point'],
  wall?['碰壁反弹','斜线球','长抽球']:shuttle?['高远球','吊球','快节奏']:table?['弹一次','侧旋球','快挡']:pickle?['双方落地','禁区线','轻吊球']:['热身','大角度','赛点'])
 const waves=table?[16,17,18]:[18,19,20],goals=table?[520,1450,2900]:[460,1350,2650]
 const nearY=table?298:pickle?291:309,farY=wall?224:table?143:pickle?162:154,midY=table?212:215
 const netH=table?22:shuttle?54:pickle?26:32,front=183,ink='#291f3b',cream='#fff6db',gold='#ffd45b',coral='#ed535a'
 const dirAt=(side,friend)=>left&&(friend===leftFriend)?-1:-side
 const nearX=(side,depth)=>300+side*(wall?156:table?139:pickle?123:154)*(1-.17*depth)
 const farX=side=>300+side*(wall?81:table?86:pickle?75:94)
 const rx=table?40:pickle?42:shuttle?44:48,ry=shuttle?58:table?14:33
 const marker=table?31:13
 const spec={id,artScope:'stage',ownSet:true,noBurst:true,names,waves,goals,tip,goal,facts,make,
  inspect,cameo(t,end=false){preview(t,end)}}
 // Continuous 3D trajectory in projected court coordinates. A squash drive
 // changes direction at the front wall. Table shots touch the receiver's
 // half after crossing the net. A shuttle slows horizontally and never bounces.
 function flight(src,dst,mode,spin){
  const v=mode==='smash',high=mode==='clear'||mode==='lob',cut=mode==='slice',drive=mode==='drive'
  const outward=src.y>dst.y
  const hitWall=wall?.31:0,bounce=shuttle?0:wall?.64:!outward?.67:table?.74:pickle&&mode==='dink'?.685:.78
  const wx=clamp(mix(src.x,dst.x,.4)+spin*66,126,474),wh=drive?54:77
  function point(u){
   u=clamp(u)
   if(wall&&u<hitWall){
    const q=u/hitWall
    return {x:mix(src.x,wx,q),y:mix(src.y,front,q),z:mix(src.z,wh,q)+10*4*q*(1-q)}
   }
   const start=wall?{x:wx,y:front,z:wh}:src,w=(u-hitWall)/(1-hitWall)
   const sideCurve=table?spin*(cut?42:25):tennis?spin*13:0
   const q=shuttle?1-(1-w)**(v?1.16:1.65):w
   const x=mix(start.x,dst.x,q)+sideCurve*4*w*(1-w),y=mix(start.y,dst.y,q)
   let z
   if(shuttle){
    z=mix(start.z,dst.z,w)+4*w*(1-w)*(v?10:high?72:mode==='drop'?32:53)
   }else if(u<bounce){
    const h=(u-hitWall)/(bounce-hitWall)
    z=mix(start.z,0,h)+4*h*(1-h)*(wall?9:table?(cut?46:38):pickle?(mode==='dink'?62:45):high?86:57)
   }else{
    const h=(u-bounce)/(1-bounce)
    z=dst.z*h+4*h*(1-h)*(table?9:wall?12:16)
   }
   return {x,y,z:max(0,z)}
  }
  return {point,hitWall,bounce}
 }
 function make(s){
  const rand=()=>s.rnd?s.rnd():Math.random()
  let wave=0,phase='feed',age=0,duration=1,shots=0,row=0,lastSide=0,move='',shot
  let side=1,depth=0,peer=-1,near,far,px=300,ox=300,pold=300,oold=300,py=0,p0=0
  let swing=-1,other=-1,pressed=null,mistake='',humanDir=1,friendDir=-1,streak=0,wallHits=0,bounces=0
  let dust=[],trail=[],lastBall=null,missPoint=null
  const speed=()=>clamp(s.speed||1,.64,1.39)
  const elapsed=()=>age/duration
  function launch(serving){
   phase='incoming';age=0;pressed=null;mistake='';shots++
   side=rand()<.5?-1:1
   if(lastSide===side&&streak>=2)side=-side
   streak=side===lastSide?streak+1:1;lastSide=side
   depth=wave&&(shuttle||tennis)&&rand()<.45||pickle&&wave&&!serving?1:0
   near={x:nearX(side,depth),y:nearY-depth*31,z:shuttle&&depth?48:ry}
   pold=px;p0=py;humanDir=dirAt(side,false)
   const pace=pickle&&depth?.82:shuttle&&depth?.88:wall&&wave&&rand()<.4?.88:table&&wave===2&&rand()<.5?.90:1
   duration=(wall?1.68:table?1.31:shuttle?1.64:1.58)*pace/speed()*(serving?1.04:1)
   const effect=shuttle?(depth?'drop':'clear'):wall?(pace<1?'drive':'cross'):table?'topspin':pickle&&depth?'dink':depth?'lob':'drive'
   shot=flight(far,near,effect,wave?(rand()<.5?-1:1):0)
   other=.23
  }
  function reset(w){
   wave=w;phase='feed';age=0;duration=.62;shots=row=lastSide=streak=0;peer=rand()<.5?-1:1
   humanDir=dirAt(1,false);friendDir=dirAt(peer,true)
   far={x:farX(peer),y:farY,z:shuttle?44:table?24:28}
   px=300;py=nearY;ox=far.x-friendDir*(table?28:38);pold=px;oold=ox;p0=py
   swing=other=-1;pressed=null;mistake=move='';trail=[];dust=[];lastBall=null;missPoint=null
  }
  const open=()=>max(shuttle?.53:shot?.bounce||0,1-(.49+min(3,s.assist||0)*.04)/duration)
  const perfect=()=>mix(open(),1,.59)
  const armed=()=>phase==='incoming'&&elapsed()>=open()&&!pressed
  function input(d){
   if(!s.live||phase!=='incoming'||pressed)return
   const u=elapsed()
   pressed={at:u,side:d,clean:abs(u-perfect())*duration<=.095}
   if(d!==side)mistake=tr('Other side','另一边')
   else if(u<open())mistake=tr('Too soon','太早了')
   swing=mistake?.2:.28
  }
  function tap(x,y){
   if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>600||y<100||y>360)return
   input(x<300?-1:1)
  }
  function key(q){
   if(q==='ArrowLeft'||q==='a'||q==='A')input(-1)
   else if(q==='ArrowRight'||q==='d'||q==='D')input(1)
   else return false
   return true
  }
  function endShot(){
   const hit=pressed&&!mistake
   if(!hit){
    s.slip(near.x,near.y-80,mistake||tr('Too late','太晚了'))
    row=0;phase='miss';age=0;duration=.58;move='';missPoint=near
    return
   }
   const early=pressed.at<=perfect(),clean=pressed.clean
   move=wall?early?'cross':'drive':shuttle?early?'smash':'clear':table?early?'topspin':'slice':pickle&&!early?'dink':early?'drive':'lob'
   row++
   const label=tr({cross:'Crosscourt',drive:'Drive',smash:'Smash',clear:'Clear',topspin:'Topspin',slice:'Slice',lob:'Lob',dink:'Dink'}[move],
    {cross:'斜线',drive:'直线',smash:'扣杀',clear:'高远球',topspin:'上旋',slice:'削球',lob:'挑高球',dink:'轻吊球'}[move])
   s.add((clean?51:34)+min(9,row),near.x,near.y-91,(clean?'★ ':'')+label)
   peer=early?-side:side
   far={x:farX(peer),y:farY,z:shuttle?44:table?24:28}
   shot=flight(near,far,move,early?-side:side)
   duration=(wall?1.08:table?.76:shuttle?.92:.96)*(move==='smash'?.7:move==='lob'||move==='clear'||move==='slice'?1.26:1)/speed()
   age=0;phase='outgoing';swing=.27;oold=ox;friendDir=dirAt(peer,true)
   dust.push({point:near,t:0,clean})
  }
  function ball(){
   if(phase==='feed')return far
   if(phase==='miss'){
    const f=clamp(elapsed())
    return {x:missPoint.x+side*(shuttle?9:65)*f,y:missPoint.y+(table?50:24)*f,z:missPoint.z*max(0,1-4*f*f)}
   }
   return shot.point(elapsed())
  }
  function step(dt){
   if(!(dt>0))return
   swing-=dt;other-=dt
   dust=dust.filter(v=>(v.t+=dt)<.27)
   if(!still){
    if(!lastBall||s.age-lastBall>.026){trail.unshift(ball());if(trail.length>5)trail.pop();lastBall=s.age}
   }
   const u=elapsed()
   age+=dt
   const v=clamp(elapsed())
   if(phase==='incoming'||phase==='outgoing'){
    for(const time of [shot.hitWall,shot.bounce])if(time&&u<time&&time<=v){
     dust.push({point:shot.point(time),t:0,wall:time===shot.hitWall})
     if(time===shot.hitWall)wallHits++
     else bounces++
    }
   }
   if(phase==='incoming'){
    const approach=ease(v/.78)
    px=mix(pold,near.x-humanDir*rx,approach);py=mix(p0,near.y,approach)
    if(v>=1)endShot()
   }else if(phase==='outgoing'){
    ox=mix(oold,far.x-friendDir*(table?28:38),ease(v/.9))
    if(v>=1)launch(false)
   }else if(v>=1){
    trail=[];launch(true)
   }
  }
  function status(){
   const incoming=phase==='incoming',point=ball()
   return {...facts,phase,wave,shot:shots,move,row,wallHits,bounces,
    segment:incoming||phase==='outgoing'?shot.hitWall&&elapsed()<shot.hitWall?'to-wall':shot.bounce&&elapsed()>=shot.bounce?'after-bounce':wall?'off-wall':'in-air':phase,
    ball:{...point},side:incoming?side:0,ready:armed(),pressed:!!pressed,miss:mistake,
    cue:incoming?{x:near.x+humanDir*(table?32:0),y:near.y+marker,open:open()*duration,perfect:perfect()*duration,now:age,limit:duration}:null}
  }
  function paint(t,dt,end=0){
   if(end){preview(end,true);return}
   const point=ball(),live=phase==='incoming',a=live?clamp(elapsed()):0
   const r={x:px,y:py,z:ry,dir:humanDir,run:live&&a>.02&&a<.76&&abs(px-near.x+humanDir*rx)>2,
    swing:clamp(swing/.27),jump:shuttle&&live&&pressed&&!mistake?clamp((a-pressed.at)*5):0}
   const o={x:ox,y:farY,z:far.z,dir:friendDir,run:phase==='outgoing'&&abs(ox-far.x+friendDir*(table?28:38))>2,swing:clamp(other/.23)}
   const cue=live?{x:near.x+humanDir*(table?32:0),y:near.y+marker,u:a,side,open:open(),ideal:perfect(),ready:armed(),pressed,miss:mistake}:null
   render(t,r,o,point,trail,dust,cue,s)
  }
  reset(0)
  return {wave:reset,tap,key,step,paint,status,inspect,finale:still?.9:2.3,
   bot(){if(armed()&&elapsed()>=perfect()-.025)key(side<0?'ArrowLeft':'ArrowRight')}}
 }
 // Show a live exchange without HUD, overlays or side effects on a real run.
 function inspect(){
  const side=left&&leftFriend?-1:1,peer=-side,dir=dirAt(side,false),other=dirAt(peer,true)
  const a={x:nearX(side,0),y:nearY,z:ry},b={x:farX(peer),y:farY,z:shuttle?44:table?24:28}
  const path=flight(b,a,shuttle?'clear':'drive',wall?0:side)
  const moment=wall?.37:shuttle?.87:.84
  const trail=Array.from({length:5},(_,j)=>path.point(moment-.022*(j+1)))
  const r={x:a.x-dir*rx,y:a.y,dir,swing:shuttle?.9:0,jump:shuttle?.7:0}
  const o={x:b.x-other*(table?28:38),y:b.y,dir:other,swing:0}
  const dust=wall?[{point:path.point(path.hitWall),t:.10,wall:true}]:[]
  render(.83,r,o,path.point(moment),trail,dust,null,null)
 }
 // The closing shot belongs to the memory, independent of arcade score.
 function preview(t,end){
  const u=still?(end?1:.73):end?clamp(t/1.96):clamp(t/2.3)
  const failure=end&&(lost||tin||net)
  const a={x:nearX(1,0),y:nearY,z:ry},b={x:farX(-1),y:farY,z:shuttle?44:table?24:28}
  const fromUs=!failure||((tin||net)?!(lastShotSender||lost==='sender'):lost==='sender')
  const path=flight(fromUs?a:b,fromUs?b:a,shuttle?'clear':'cross',-1)
  const f=u*1.24
  let ball=path.point(f),trail=[]
  if(failure&&(tin||net)){
   const from=fromUs?a:b,q=clamp(u/.56),hit=wall?{x:273,y:front,z:12}:{x:316,y:midY,z:netH-6}
   const slide=clamp((u-.56)/.44)
   ball={x:mix(from.x,hit.x,q)+13*slide,y:mix(from.y,hit.y,q)+(fromUs?1:-1)*19*slide,
    z:mix(from.z,hit.z,q)+sin(q*PI)*24-hit.z*min(1,slide*1.8)+4*max(0,sin((slide-.55)*7))}
  }else if(failure&&f>1){
   ball={...ball,x:ball.x+(fromUs?-1:1)*(f-1)*188,z:ball.z*(1-clamp((f-1)*6))}
  }else if(!still)for(let i=1;i<6;i++)trail.push(path.point(f-i*.024))
  const dir=dirAt(1,false),other=dirAt(-1,true),meet=end&&!failure?ease((u-.62)/.38):0
  const r={x:mix(a.x-dir*rx,349,meet),y:mix(a.y,wall?285:shuttle?265:289,meet),dir:meet>.6?-1:dir,swing:fromUs?clamp(1-u*5):0,cheer:meet>.8}
  const o={x:mix(b.x-other*(table?28:38),251,meet),y:mix(b.y,wall?285:table?154:183,meet),dir:meet>.6?1:other,swing:!fromUs?clamp(1-u*5):failure?0:clamp(1-abs(f-1)*4),cheer:meet>.8}
  render(t,r,o,ball,trail,[],null,null)
  if(end)finalBoard()
 }
 let g,layer,hasStage=false
 function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(round(x),round(y),round(w),round(h))}
 function pen(points,color,width=1,fill=false){
  g.beginPath();g.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
  if(fill){g.closePath();g.fillStyle=color;g.fill()}
  else{g.lineWidth=width;g.strokeStyle=color;g.stroke()}
 }
 function poly(points,color,edge,w=2){pen(points,color,0,true);if(edge)pen(points.concat(points[0],points[1]),edge,w)}
 function oval(x,y,w,h,color,edge,width=2){
  g.beginPath();g.ellipse(x,y,max(.1,w),max(.1,h),0,0,tau)
  if(color){g.fillStyle=color;g.fill()}
  if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke()}
 }
 function wash(y,h,a,b){
  const fill=g.createLinearGradient(0,y,0,y+h)
  fill.addColorStop(0,a);fill.addColorStop(1,b);box(0,y,600,h,fill)
 }
 function word(m,x,y,size,color,w=180){
  g.font='900 '+size+'px system-ui, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=color
  g.fillText(String(m),x,y,w)
 }
 function star(x,y,r,color){
  const pts=[]
  for(let i=0;i<10;i++){const a=i*PI/5,z=i%2?r*.52:r;pts.push(x+z*sin(a),y-z*cos(a))}
  poly(pts,color)
 }
 const dark=/\b(?:night|midnight|evening|moonlight)\b|傍晚|夜|晚上/.test(memory)||k.p?.illustration?.light==='night'
 const sunset=/\b(?:golden hour|sunset|dusk|dawn)\b|黄昏|夕阳|落日/.test(memory)||k.p?.illustration?.light==='dusk'
 const outdoor=(tennis||pickle)&&!/\bindoor|室内|室內/.test(memory)||!wall&&/\b(?:outside|outdoors?|park|backyard|garden|beach|lawn|driveway)\b|院子|公园|公園|户外|戶外|室外/.test(memory)
 const clay=tennis&&/\bclay\b|红土|紅土/.test(memory)
 const grass=tennis&&/\b(?:grass|lawn)\b|草地/.test(memory)
 function terrain(){
  let seed=(k.arrangement||15)+7
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>8)/16777216
  const maple=y=>{
   wash(y,360-y,'#d68554','#ffd79c')
   // Project boards, end joints and grain towards a shared vanishing point.
   for(let i=-20;i<20;i++){
    const x=300+i*18,x2=300+i*34
    poly([x,y,x+17,y,x2+33,360,x2,360],rand()>.5?'#ffe0ac42':'#ffb55a24')
    pen([x+1,y,x2+1,360],'#fff0be85',1.1)
    const j=.2+rand()*.75,U=mix(x,x2,j),V=mix(y,360,j)
    pen([U,V,U+mix(18,34,j),V],'#8e454941',1)
    for(let n=0;n<8;n++){
     const f=rand(),o=rand()*.8,q=mix(x,x2,f)+mix(18,34,f)*o,v=mix(y,360,f)
     pen([q,v,q+(x2-x)*.1,v+(360-y)*.1],n%2?'#a8603c1c':'#fff6be40',.8)
    }
   }
  }
  function windows(){
   wash(0,155,dark?'#29305f':sunset?'#f48c7e':'#528ebc',dark?'#8c679b':sunset?'#ffdc8b':'#ffdfae')
   if(hasStage){g.save();g.globalAlpha=.75;g.drawImage(k.stage,0,-29,600,309);g.restore()}
   else{
    oval(447,71,26,26,dark?'#ffeec5':'#fff7c8')
    for(let i=0;i<25;i++){
     const x=rand()*600,y=12+rand()*62
     box(x,y,32*rand()+5,3,'#fff7cd8c');box(x-7,y+3,46*rand()+5,3,'#fff7cd78')
    }
    for(let i=0;i<31;i++){
     const x=i*21,y=63+rand()*45
     box(x,y,19,146-y,dark?'#483b62':'#766b91aa');box(x+3,y-4,6,4,'#7d7398')
     for(let n=0;n<6;n++)if(rand()>.23)box(x+4+n%2*7,y+4+floor(n/2)*7,4,4,dark?'#ffd494':'#fcf0bcaa')
    }
    for(let i=-1;i<30;i++){
     const x=i*22,y=104+rand()*14,r=14+rand()*11
     oval(x,y,r,r,'#25454f');oval(x,y-3,r-1,r-1,dark?'#387679':'#438267')
     for(let n=0;n<12;n++)box(x+(rand()-.5)*r*1.46,y-r+rand()*r*.75,6+rand()*5,4+rand()*4,dark?'#6a9094':'#99b957')
    }
   }
   if(outdoor){
    for(let x=-82;x<700;x+=14){pen([x,63,x+74,137],'#25375173');pen([x,63,x-74,137],'#25375173')}
    for(let x=10;x<609;x+=116){box(x,54,7,86,ink);box(x,54,3,86,'#557786')}
    box(0,57,600,5,'#3d566b');box(0,57,600,2,'#8fbdc9')
   }else{
    for(let x=-1;x<610;x+=66){
     const wide=(x+1)%198===0?12:5
     box(x,0,wide,124,'#40364e');box(x+wide-2,0,2,124,'#b48679')
    }
    for(let y of [46,87,112]){box(0,y,600,5,'#533650');box(0,y,600,2,'#b67a6f')}
    for(let x=-80;x<630;x+=135)poly([x,10,x+34,10,x-65,112,x-99,112],'#fffbd639')
    for(let x=0;x<601;x+=150){box(x-6,0,12,47,'#492c46');box(x-28,37,57,7,ink);box(x-26,40,53,4,'#fff7c8')}
   }
   if(dark)box(0,0,600,125,'#2c315741')
  }
  function pennants(){
   for(let j=0;j<3;j++){
    const x0=j*200
    let last=44
    for(let i=1;i<=10;i++){
     const x=x0+20*i,y=44+15*sin(PI*i/10)
     pen([x-20,last,x,y],ink,1.8)
     if(i%2)poly([x-19,last+1,x-3,y+1,x-10,y+17],['#ff6a59',gold,'#42c1b0'][(i+j)%3],ink,1.6)
     last=y
    }
   }
  }
  function bench(x,y){
   for(const a of [-1,1]){box(x+a*35,y-15,5,15,ink);box(x+a*35,y-15,2,15,'#a3babc')}
   for(let n=0;n<2;n++){box(x-45,y-19+n*3,90,4,n?ink:'#91523b');box(x-44,y-20+n*3,88,2,'#ffb878')}
   box(x-33,y-32,29,16,ink);box(x-30,y-30,23,11,'#fa7e50')
   pen([x-25,y-31,x-24,y-37,x-15,y-37,x-13,y-31],ink,3)
   box(x-26,y-29,3,10,cream);box(x-14,y-29,3,10,cream)
   box(x+21,y-36,9,17,ink);box(x+23,y-34,5,13,'#7cdee9');box(x+23,y-40,5,5,ink);box(x+21,y-29,9,4,'#fff9cb')
  }
  if(wall){
   maple(front)
   wash(0,front,dark?'#777596':'#f7c58d',dark?'#dcc2c5':'#fff1ce')
   if(hasStage){g.save();g.globalAlpha=.19;g.drawImage(k.stage,80,-75,440,255);g.restore()}
   for(let x=93;x<520;x+=43){
    box(x,0,2,front,'#87464b29');box(x-1,0,1,front,'#fff8d68a')
    for(let i=0;i<9;i++)box(x+rand()*39,60+rand()*102,rand()*6+1,1,'#99645131')
   }
   // Full front wall, service line and tin. Red out lines wrap the side walls.
   for(let j=0;j<2;j++){
    g.save();if(j){g.translate(600,0);g.scale(-1,1)}
    poly([0,0,89,0,89,front,0,288],dark?'#65688b':'#bd836d')
    poly([0,18,86,47,86,front,0,281],'#efbb958f')
    poly([0,81,88,54,88,61,0,92],'#be4246')
    poly([0,264,88,172,88,182,0,286],'#69444b')
    for(let i=1;i<=4;i++)box(18*i,4,1,278-21*i,'#673c434d')
    for(let i=0;i<3;i++){
     const x=7+i*25,y=94-i*7
     poly([x,y,x+17,y-6,x+17,y+44,x,y+58],'#684552')
     poly([x+2,y+3,x+15,y-2,x+15,y+42,x+2,y+53],dark?'#537590':'#8fd5d9')
     pen([x+5,y+12,x+12,y+4],cream,1)
     pen([x+4,y+23,x+12,y+15],cream,1)
    }
    poly([87,47,92,49,92,front,87,front+3],'#834855')
    g.restore()
   }
   for(const y of [55,122,163]){box(88,y,424,4,'#dc3d3a');box(88,y,424,1,'#fa7252')}
   box(89,167,422,15,'#956566');box(89,168,422,10,'#b7998b')
   for(let x=100;x<510;x+=18)box(x,171,2,3,'#69525c')
   for(let i=0;i<3;i++)poly([7+i*26,151-i*8,22+i*26,145-i*8,390+i*36,321,313+i*39,321],'#ffffd129')
   for(const y of [0,30]){box(0,y,600,10,'#47374e');box(0,y,600,3,'#a36c67')}
   for(let x=-80;x<680;x+=90)pen([x,35,x+48,0,x+90,35],'#654453',6)
   for(let x=134;x<=470;x+=166){
    box(x-28,35,56,12,ink);box(x-25,38,50,6,'#fffde1')
    poly([x-23,43,x+23,43,x+52,164,x-52,164],'#fffde125')
   }
   const stripe='#ce3b3c'
   pen([25,259,575,259],stripe,3.5);pen([300,259,300,360],stripe,4)
   for(let d of [-1,1]){
    const x=300+d*151
    pen([x,259,x+d*21,309,300+d*305,309],stripe,4)
    pen([300+d*211,182,300+d*326,319],'#a1403b',4)
   }
   if(court){
    box(274,73,52,38,'#a05748');box(277,76,46,32,'#fff5d5')
    word(court,300,93,25,'#ad4140',42)
   }
  }else{
   windows()
   if(!outdoor||table)pennants()
   if(table||!outdoor)maple(126)
   else wash(126,234,clay?'#ac523a':'#418f7e',grass?'#96bf52':clay?'#d9794a':'#6ec4a1')
   box(0,111,600,24,ink);box(0,113,600,18,'#544577');box(0,113,600,3,'#9079a4')
   for(let x=0;x<=600;x+=120){
    box(x,113,5,19,'#3d324e')
    for(let j=-1;j<=1;j++)star(x+61+j*14,122,j?3.5:6,j?cream:gold)
   }
   bench(54,166);bench(546,166)
   if(court){
    box(277,107,46,29,ink);box(280,110,40,23,cream)
    word(court,300,122,18,'#a53546',36)
   }
   if(table){
    oval(300,296,225,41,'#65304361')
    for(const x of [118,472]){
     box(x,278,11,50,ink);box(x+2,279,3,47,'#7686a6');box(x-6,325,23,5,ink)
     for(let d of [-1,1])oval(x+5+d*8,332,4,5,ink)
    }
    pen([125,302,475,302],ink,7);pen([125,301,475,301],'#667696',3)
    box(86,269,428,24,ink);box(90,274,420,15,'#49486f');box(90,278,420,4,'#9186aa')
    poly([163,143,437,143,513,275,87,275],'#24468a',ink,4)
    poly([164,145,436,145,507,272,93,272],'#357cc1',cream,3.5)
    poly([167,148,432,148,498,265,102,265],'#2e67ac')
    poly([167,148,225,148,404,267,356,267],'#e1fff61a')
    pen([300,146,300,273],cream,2)
    for(const x of [128,465])for(let j=0;j<3;j++)pen([x+6*j,280,x-3+6*j,286],j<2?gold:cream,2)
   }else{
    const outer=pickle?'#4ca399':clay?'#cd754d':grass?'#75a743':shuttle?'#187772':'#2b7fa2'
    const inside=pickle?'#6955a1':clay?'#ea8956':grass?'#80b34e':shuttle?'#24a48b':'#469cc1'
    poly([153,140,447,140,583,344,17,344],outer,ink,3)
    poly([160,146,440,146,568,337,32,337],inside,cream,3)
    for(let j=0;j<4;j++){
     const y=147+j*47,p=160-j*31.5
     poly([p,y,600-p,y,631-p,y+23,p-31,y+23],'#f6f7cd0d')
    }
    const offset=pickle?0:shuttle?24:32
    if(!pickle)for(let d of [-1,1])pen([300+d*(140-offset),147,300+d*(268-offset*1.67),336],cream,2.2)
    const f=shuttle||pickle?188:181,b=shuttle||pickle?244:263
    const margin=y=>160-(y-146)*.67+(shuttle?0:offset*(1+(y-146)*.0035))
    if(pickle)poly([margin(f),f,600-margin(f),f,600-margin(b),b,margin(b),b],'#4f9ac9')
    for(const y of [f,b])pen([margin(y),y,600-margin(y),y],cream,2.6)
    if(shuttle||pickle){
     pen([300,146,300,f],cream,2);pen([300,b,300,337],cream,2)
     if(shuttle)for(const y of [156,314])pen([margin(y),y,600-margin(y),y],cream,2)
    }else pen([300,f,300,b],cream,2)
    poly([168,147,210,147,393,335,304,335],'#fffab714')
    if(!outdoor)for(let i=0;i<3;i++)poly([38+180*i,136,80+180*i,136,292+180*i,360,200+180*i,360],'#fff5cb0c')
   }
  }
 }
 function netting(){
  const l=table?108:93,r=600-l,h=midY-netH
  box(l,h,r-l,netH,'#241d4260')
  for(let x=l+2;x<r;x+=table?6:9)box(x,h,1,netH,'#31233bc9')
  for(let y=h;y<=midY;y+=table?5:7)box(l,y,r-l,1,'#251d3cb9')
  box(l,h-3,r-l,6,ink);box(l,h-2,r-l,4,cream)
  box(l,midY-1,r-l,2,ink)
  for(const x of [l,r]){
   box(x-5,h-7,10,netH+12,ink);box(x-3,h-4,6,netH+7,'#8085a8')
   box(x-2,h-4,2,netH+5,'#ffe7c5')
   box(x-7,h-8,14,7,ink);box(x-5,h-6,10,3,coral)
   box(x-8,midY+2,16,6,ink)
  }
 }
 function actor(q,far,friend=far){
  const draw=k.drawPilot||(typeof pilot!=='undefined'?pilot:null)
  const z=far?(wall?1.36:1.27):1.5,x=q.x,y=q.y+(table?(far?-6:23):7)
  const leap=still?0:shuttle?(q.jump||0)*9:0,dir=q.dir
  oval(x,y,23*z,5.1*z,'#3217365a')
  draw?.(x,y-leap,z,q.cheer?'cheer':leap>4?'jump':q.run&&!still?'run':'idle',dir,friend)
  if(!draw){
   box(x-10,y-37,20,32,'#d44656');oval(x,y-52,21,22,'#ffb672',ink,3)
  }
  if(q.cheer)return
  g.save();g.translate(x,y-leap);g.scale(dir*z,z)
  const col=tone[friend?rackets.sender:rackets.recipient]||
   (friend?['red','orange'].includes(rackets.recipient)?'#32d4c5':'#ff6850':rackets.sender==='blue'?'#ffcd55':'#3eafe6')
  g.translate(11,-10)
  const swing=still?0:q.swing||0
  g.rotate((table?.84:pickle?.81:shuttle?.61:.89)+(swing?.52*sin((1-swing)*tau):0))
  pen([0,1,0,table?-13:-23],ink,5);pen([0,0,0,table?-12:-23],table?'#e1ae76':'#faf7ce',2)
  pen([0,-3,0,-9],ink,4);pen([0,-4,0,-8],col,2)
  if(pickle){
   poly([-7,-10,-10,-15,-10,-27,-6,-31,6,-31,10,-27,10,-15,7,-10],col,ink,2.6)
   pen([-8,-20,0,-25,8,-20],cream,2)
   pen([-8,-15,0,-20,8,-15],cream,2)
  }else if(table){
   oval(0,-17,8,9,col,ink,2.3);pen([-4,-22,0,-24,4,-22],'#ffeca9',1.2)
  }else{
   const neck=shuttle?28:23
   g.translate(0,-neck)
   oval(0,0,9,12,'#fffbd585',ink,4);oval(0,0,9,12,null,col,2.3)
   for(const a of [-5,-2,2,5]){const len=9-abs(a)*.34;pen([a,-len,a,len],'#45385399',.8)}
   for(const a of [-7,-4,0,4,7]){const len=7.9-abs(a)*.31;pen([-len,a,len,a],'#45385399',.8)}
   pen([-6,-8,-2,-11,2,-11],cream,1.35)
  }
  g.restore()
 }
 function drawBall(q,trail){
  const x=q.x,y=q.y-q.z,z=clamp(.68+(q.y-140)/440,.68,1.16)
  const color=tone[ballColor]||(wall?'#373447':table?'#ff812e':shuttle?'#fffbe9':'#e6ed42')
  oval(x,q.y+3,8*z,2.7*z,'#30163557')
  if(!still)for(let i=trail.length-1;i>=0;i--){
   const p=trail[i]
   g.save();g.globalAlpha=.44-.07*i;oval(p.x,p.y-p.z,(7-i)*z,(7-i)*z,wall?'#7a3e46':'#fffedf');g.restore()
  }
  g.save();g.translate(x,y);g.scale(z,z)
  if(shuttle){
   const last=trail[0];g.rotate(last?Math.atan2(y-last.y+last.z,x-last.x)-PI/2:.18)
   poly([-6,-1,-12,-19,-7,-22,-3,-20,0,-23,4,-20,8,-22,12,-19,6,-1],color,ink,2.7)
   for(let i=-1;i<=1;i++)pen([i*3,-3,i*6,-18],'#a37e70',1.3)
   box(-7,-6,14,5,'#cb3f47')
   oval(0,1,6.3,6.4,cream,ink,2.7)
  }else{
   const r=table?8:10
   oval(0,0,r+2.2,r+2.2,'#fff3bf')
   oval(0,0,r,r,color,ink,2.4)
   if(pickle)for(const [a,b] of [[-4,0],[3,5],[6,-1],[1,-5],[-4,5]])oval(a,b,1.6,1.6,ink)
   if(tennis)pen([-8,-5,-4,-1,-4,2,0,4,5,4,8,6],cream,2.2)
   if(wall){box(1,1,2,2,gold);box(4,1,2,2,gold)}
   oval(-3,-4,2.7,2.3,'#ffffffce')
  }
  g.restore()
 }
 function arrow(q){
  const x=q.x,y=q.y,ready=q.ready,done=q.pressed,wrong=q.miss,dir=q.side
  const fill=wrong?coral:done?'#7ae7ab':ready?gold:'#565775'
  const ring=clamp(q.u/q.ideal),radius=still?25:25+16*(1-ring)
  oval(x,y,25,25,ink)
  oval(x,y,20.5,20.5,fill,ready?cream:'#c5c7d4',2)
  if(!done){
   g.beginPath();g.arc(x,y,radius,-PI*.5,tau*ring-PI*.5);g.lineWidth=4;g.strokeStyle=ink;g.stroke()
   g.lineWidth=2.1;g.strokeStyle=ready?cream:gold;g.stroke()
  }
  const col=wrong||!ready&&!done?cream:ink
  if(wrong){
   pen([x-7,y+7,x+7,y-7],col,4);pen([x+7,y+7,x-7,y-7],col,4)
  }else if(done)pen([x-10,y,x-3,y+7,x+10,y-7],col,4)
  else{
   pen([x-10*dir,y,x+10*dir,y],col,4.3)
   pen([x+2*dir,y-8,x+10*dir,y,x+2*dir,y+8],col,4.3)
   if(ready&&!still)for(let n of [-1,1])pen([x+27*n,y,x+33*n,y],gold,3)
  }
 }
 function hud(s){
  const wave=s.wave||0,span=round(waves[wave]*(s.assist>2?.7:s.assist>1?.85:1)),low=s.left<=5
  function panel(x,w){
   poly([x,6,x+w,6,x+w-9,37,x-9,37],ink)
   pen([x+2,9,x+w-5,9],'#715875',2)
  }
  panel(18,146);panel(220,165);panel(458,135)
  word(s.score||0,56,23,19,gold,66)
  for(let i=0;i<3;i++)star(100+i*21,22,9.5,(s.stars?.()||0)>i?gold:'#80687c')
  word(title,275,22,15,cream,100)
  for(let i=0;i<3;i++)box(336+i*12,16,8,13,i<=wave?i===wave?gold:'#7de6cc':'#735b76')
  word(max(0,ceil(s.left)),479,22,18,low?'#ff9e78':cream,38)
  const width=s.mult>1?42:72
  box(502,18,width,9,'#62536d');box(502,18,width*clamp(s.left/span),9,low?coral:'#62dcca')
  if(s.mult>1)word('×'+s.mult,564,22,15,gold,30)

 }
 function finalBoard(){
  if(!facts.matchScore||!g)return
  const {sender,recipient}=facts.matchScore
  const a=k.friendOf?.[0]||tr('You','你'),b=k.friendOf?.[1]||tr('Me','我')
  g.save()
  box(175,157,250,81,ink)
  box(179,161,119,73,'#31538c');box(302,161,119,73,'#703444')
  for(const x of [183,306])box(x,184,111,3,'#281e38')
  word(a,239,175,15,cream,108);word(b,361,175,15,cream,108)
  word(recipient,239,211,35,recipient>sender?gold:cream,99);word(sender,361,211,35,sender>recipient?gold:cream,99)
  g.restore()
 }
 // Replay three representative serves from the winner’s side. The ball
 // bounces on both halves of the table. The receiver never hits it back.
 function serves(){
  const reverse=facts.unreturned==='recipient'
  const player=k.friendOf?.[reverse?1:0]
  const tip=tr('Tap when the ball crosses the gold zone. Land three serves.','球经过金色区域时轻点，发好三个球。')
  const goal=tr((player?'Serve as '+player+'. ':'')+'Press Space or tap in the gold zone to aim. The ball bounces on both sides. The final score is the one you remember.',
   (player?'替'+player+'发球。':'')+'白球经过金色区域时轻点或按空格。两边各弹一次后得分，最后会显示那场比赛的比分。')
  const targets=[219,384,249]
  const from={x:319,y:279,z:31}
  function draw(t,phase,turn,x,zone,age,review=false){
   const focus=targets[min(2,turn)],moving=phase==='flight',finish=phase==='done'
   const u=moving?clamp(age/1.23):finish?1:0
   // Project the two bounces to the near and far halves. The middle
   // arc rises over the net even when viewed on a small screen.
   const point=v=>{
    const gap=v<.23?v/.23:v<.74?(v-.23)/.51:(v-.74)/.26
    return {x:mix(from.x,x,v),y:mix(279,94,v),z:v<.23?31*(1-gap*gap):v<.74?38*4*gap*(1-gap):28*gap*(2-gap)}
   }
   const r={x:282,y:nearY,dir:1,swing:moving&&u<.25?1-u*4:0,cheer:finish}
   const o={x:300+(x<300?1:-1)*(moving?26:8),y:farY,dir:x<300?-1:1,swing:0}
   const dust=[.23,.74].filter(a=>moving&&u>=a&&u<a+.16).map(a=>({point:point(a),t:u-a,clean:true}))
   render(t,r,o,point(u),moving&&!still?[.025,.05,.075].map(h=>point(max(0,u-h))):[],dust,null,null,reverse)
   if(!g)return
   if(finish){finalBoard();return}
   g.save()
   if(!moving){
    const ready=abs(x-focus)<zone
    oval(focus,171,zone,12,ready?'#84ebbd':'#ffc04b',ink,3)
    pen([focus-zone*.65,171,focus+zone*.65,171],'#ffffb5',2)
    oval(x,171,9,9,cream,ink,2)
    pen([x,150,x,157],gold,3)
   }
   if(!review){
    box(401,311,156,38,ink)
    for(let j=0;j<3;j++)star(430+j*48,330,12,j<turn?gold:'#78637a')
   }
   g.restore()
  }
  function makeSet(s){
   const zone=34+min(3,s.assist||0)*5
   let phase='aim',turn=0,x=434,age=0,precision=0
   function serve(){
    if(!s.live||phase!=='aim')return
    const error=abs(x-targets[turn])/zone
    if(error>=1){s.note(x,123,tr('Wait for gold','等金色区域'),cream);return}
    precision+=1-error
    phase='flight';age=0
   }
   return {
    tap:serve,key(q){if(q===' '||q==='Enter')serve();else return false;return true},
    bot(){if(phase==='aim'&&abs(x-targets[turn])<8)serve()},
    status:()=>({phase,serves:turn,returns:0,zone,x,target:targets[turn],matchScore:facts.matchScore}),
    step(dt){
     if(!s.live||!dt||phase==='done')return
     age+=dt
     if(phase==='aim')x=300+134*(turn%2?-1:1)*cos(age*(still?.99:1.4+turn*.33)*clamp(s.speed||1,.64,1.2))
     else if(age>1.4){
      turn++;age=0
      if(turn===3){phase='done';s.add(round(190+120*precision),172,211);s.finishWave()}
      else{phase='aim';x=turn===1?166:434}
     }
    },
    inspect(){draw(0,'aim',0,218,34,0,true)},
    paint(t){draw(t,phase,turn,x,zone,age)},finale:3.4
   }
  }
  return {id,artScope:'stage',ownSet:true,showHeader:true,noRush:true,noBurst:true,names:[''],waves:[30],goals:[175,360,490],
   tip,goal,facts,make:makeSet,inspect(){draw(0,'aim',0,213,34,0,true)},
   cameo(t,end=false){draw(t,end?'done':'flight',end?3:0,219,34,still?.52:t%1.4,true)}}
 }
 function render(t,r,o,ball,trail,dust,cue,s,reverse=false){
  const ctx=k.sportCtx||(typeof c==='undefined'?null:c)
  if(!ctx)return
  const bg=!!(k.stage?.complete&&k.stage.naturalWidth)
  if(!layer||hasStage!==bg){
   hasStage=bg
   const canvas=k.newCanvas?.(600,360)||(typeof document!=='undefined'&&document.createElement?.('canvas'))
   if(canvas?.getContext&&canvas!==ctx.canvas){
    canvas.width=600;canvas.height=360;g=canvas.getContext('2d')
    if(g&&g!==ctx){terrain();layer=canvas}
   }
  }
  g=ctx;g.save();g.lineJoin='round';g.lineCap='round'
  if(layer){g.imageSmoothingEnabled=false;g.drawImage(layer,0,0,600,360)}
  else terrain()
  actor(o,true,!reverse)
  if(!wall&&ball.y<midY)drawBall(ball,trail)
  if(!wall)netting()
  actor(r,false,reverse)
  if(wall||ball.y>=midY)drawBall(ball,trail)
  if(!still)for(const v of dust){
   const q=v.point,x=q.x,y=q.y-q.z,u=v.t/.27
   g.save();g.globalAlpha=1-clamp(u)
   oval(x,y,10+u*20,(v.wall||v.clean?10:4)*(1+u),null,ink,3)
   oval(x,y,10+u*20,(v.wall||v.clean?10:4)*(1+u),null,v.clean?gold:cream,1.8)
   g.restore()
  }
  if(cue)arrow(cue)
  if(s)hud(s)
  g.restore()
 }
 return facts.unreturned?serves():spec
}
