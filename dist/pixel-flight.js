// Self-contained because the same function travels in downloaded gifts.
function lantern(payload,site,packed){
'use strict';
const games=[], groups=['Sports','Journeys','Puzzles','Night stage','Workshop','Wildflowers','Together'];
// Reconstruct the original hand-authored stamps on a four-times finer grid.
// Match touching contour colors across a diagonal without rounding corners
// of a solitary pixel, scoring dot or an animal's eye.
const inkwell=new Map()
function fineGrid(rows,id){
 const cached=inkwell.get(id)
 if(cached)return cached
 let a=rows
 for(let round=0;round<2;round++){
  const cols=Math.max(...a.map(r=>r.length)),newGrid=[]
  for(let y=0;y<a.length;y++){
   let top='',bottom=''
   for(let x=0;x<cols;x++){
    const n=a[y-1]?.[x]||'.',s=a[y+1]?.[x]||'.',w=a[y][x-1]||'.',e=a[y][x+1]||'.'
    const mid=a[y][x]||'.'
    if(n!==s&&w!==e){
     top+=(n===w?n:mid)+(n===e?n:mid);bottom+=(s===w?s:mid)+(s===e?s:mid)
    }else top+=mid+mid,bottom+=mid+mid
   }
   newGrid.push(top,bottom)
  }
  a=newGrid
 }
 if(inkwell.size>480)inkwell.delete(inkwell.keys().next().value)
 inkwell.set(id,a);return a
}
// A few items often appear at large sizes. These have their own drawings,
// including the same dozen curved seams on the ball in and out of play.
function keepsake(ctx,symbol,x,y,size,t,tilt=0){
 if(!['🏀','⭐','🎹','🎾','🍪','🧸','🌷','🍓','🧋','♫','♥'].includes(symbol))return false
 const saved=c;c=ctx
 const ink='#421d38',cream='#fff7d6',stitch='#ad4639',sun='#ffbf43',sea='#219485',mint='#85ebba',rose='#e72953'
 paperCuts('charm/'+symbol,x,y,size/64,66,66,33,33,(b,o,l,p,pt)=>{
  const button=(cx,cy,r,k)=>{o(cx,cy,r,r,ink);o(cx,cy,r-2,r-2,k)}
  const shine=(cx,cy)=>{b(cx-2,cy-2,4,4,'#fff');b(cx-4,cy,8,1,cream);b(cx,cy-4,1,8,cream)}
  if(symbol==='🏀'){
   o(0,0,31,31,ink);o(0,0,28.4,28.4,'#ac2e33');o(-2,-3,25.2,25.2,'#ea4b27');o(-4,-6,22,21,'#ff8228')
   o(-7,-9,16,15,'#ffaa3c')
   for(let j=-22;j<24;j+=5)for(let i=-22;i<25;i+=4)if(i*i+j*j<615)pt(i+(j%2),j,'#e85c2f')
   for(let u of [-1,1])for(let i=-24;i<=24;i++){
    const q=u*(10+.021*i*i);if(q*q+i*i<896)b(q-1,i,3,1,ink)
   }
   b(-1,-28,3,57,ink);b(-29,-1,59,3,ink)
   l(cream,2,-19,-14,-16,-18,-13,-20);b(-12,-22,3,2,cream);b(-23,-11,2,3,'#ffdb86')
  }else if(symbol==='⭐'){
   function body(k,s,up){
    const pts=[]
    for(let i=0;i<10;i++){
     const a=(i/5-.5)*Math.PI,r=i%2===0?s:s*.58
     pts.push(r*Math.cos(a),up+r*Math.sin(a))
    }
    p(k,...pts)
   }
   body(ink,33,1);body('#d96824',29,1);body('#ffce36',27,-1)
   body('#fff198',19,-4)
   p('#ffe358',-19,-6,19,-8,11,4,12,17,0,12,-13,16,-12,6)
   for(let j of [-1,1]){o(7*j,2,2,3.5,ink);b(7*j-1,0,2,2,cream);o(10*j,7,3,1.5,'#ff9f43')}
   l(ink,1,-2,7,0,9,2,7);shine(-4,-12)
  }else if(symbol==='🎾'){
   button(0,0,30,'#679e45');o(-3,-3,24,24,'#b0da45');o(-6,-6,18,18,'#e8f25d')
   for(let u of [-1,1])for(let i=-23;i<=23;i++){
     const y=u*(10+.024*i*i)
     if(i*i+y*y<754)b(i,y-2,1,4,cream)
   }
   shine(-13,-13)
  }else if(symbol==='🍪'){
   button(0,0,30,'#b75c2d');o(-1,-3,26,24,'#efa248');o(-3,-5,22,20,'#ffd077')
   for(let i=0;i<10;i++){
    let a=i*2.4,u=Math.cos(a)*Math.sqrt(i)*7.7,v=Math.sin(a)*Math.sqrt(i)*7.7
    o(u,v,3.5,4,'#853b31');o(u,v-.5,3,3,'#592034');b(u-2,v-2,2,1,'#c07949')
   }
   shine(-11,-17)
  }else if(symbol==='🧸'){
   const fur='#df8740',tan='#ffbc60',milk='#ffe0a2'
   for(const j of [-1,1]){button(j*17,-18,11,fur);o(j*17,-18,6,6,'#d4583e');button(j*16,9,10,fur)}
   button(0,12,16,fur);o(1,14,10,10,milk)
   for(const j of [-1,1]){button(j*14,21,10,tan);o(j*14,22,4,5,'#ef8270')}
   o(0,-9,21,18,ink);o(0,-9,18,15,tan);o(-3,-11,14,12,'#ffcb82')
   for(let j of [-1,1]){o(j*9,-10,2.5,3,ink);pt(j*9,-11,cream)}
   o(0,-4,8,6,milk);o(0,-6,3,2,ink);l(ink,1,-3,-3,0,-2,3,-3)
   p(rose,-10,7,0,10,10,7,10,15,0,12,-10,15);o(0,11,3,3,'#a0233b')
  }else if(symbol==='🧋'){
   l(ink,7,6,-11,16,-29);l(sea,3,6,-11,16,-29)
   p(ink,-24,-15,24,-15,17,30,-17,30);p('#f09c53',-21,-12,21,-12,14,27,-14,27)
   p('#ffe6a4',-20,-12,20,-12,17,-2,-18,3);b(-22,-18,45,9,ink);b(-20,-16,41,4,mint)
   for(let j=0;j<7;j++)o((j%4)*7-10+(j>3?3:0),j<4?21:14,3.2,3.2,ink)
   l(cream,2,-15,-6,-13,12);shine(10,-2)
  }else if(symbol==='🍓'){
   for(let u of [0,3]){
    const k=u?rose:ink
    p(k,-24+u,-7,-17,-16+u,17,-16+u,24-u,-7,20-u,9,8-u,26-u,0,30-u,-8+u,26-u,-20+u,9)
   }
   p('#ff755e',-18,-4,9,-7,15,1,6,13,-6,18,-16,9)
   for(let j=0;j<13;j++){let u=(j%4)*8-12,v=Math.floor(j/4)*6-2;if(Math.abs(u)+v<24)o(u,v,1,1.6,cream)}
   p(ink,-23,-16,-9,-18,-15,-27,1,-21,12,-29,11,-18,23,-15,12,-7,3,-10,-2,-5,-10,-12,-21,-10)
   p('#7ac544',-18,-15,-6,-16,-9,-22,0,-18,8,-23,7,-16,17,-15,11,-11,2,-13,-1,-10,-9,-15)
   shine(-14,-4)
  }else if(symbol==='🌷'){
   l(ink,6,0,28,3,-1);l(sea,3,0,28,3,-1)
   for(let j of [-1,1]){
    p(ink,0,25,5*j,11,21*j,5,17*j,18,4*j,27)
    p(mint,j,23,7*j,13,18*j,9,15*j,16,4*j,23)
   }
   p(ink,-20,-24,-9,-19,0,-30,8,-19,20,-25,19,-5,9,4,-8,4,-18,-4)
   p(rose,-17,-19,-8,-15,0,-25,7,-15,17,-20,16,-7,8,1,-7,1,-15,-6)
   p('#ff8197',-16,-18,0,-8,4,0,-7,0,-15,-6);shine(-10,-10)
  }else if(symbol==='🎹'){
   b(-30,-22,60,45,ink);b(-27,-19,54,38,'#7b3e46')
   b(-26,-17,52,5,'#e25451');b(-26,-12,52,2,sun)
   for(let k=0;k<7;k++){const x=-26+k*7.5;b(x,-8,6.6,26,'#ecbb91');b(x,-8,6.6,22,cream)}
   for(let k of [0,1,3,4,5]){let x=-21+k*7.5;b(x,-9,5.5,16,ink);b(x+1,-8,3.5,11,'#58527e')}
   b(10,-16,12,2,'#fff198')
  }else if(symbol==='♫'){
   for(const i of [0,26]){
    o(i-18,19-i*.27,11,8,ink);o(i-18,19-i*.27,8,5,'#49cbc6');b(i-12,-17-i*.3,6,36,ink)
   }
   p(ink,-12,-18,20,-27,20,-13,-12,-5);l('#ffba5e',5,-8,-13,16,-20)
  }else{
   for(const [s,k,dy] of [[29,ink,0],[26,'#bf2650',0],[23,'#ff5370',-2]]){
    const points=[]
    for(let j=0;j<80;j++){
     let a=j*PI/40;points.push(s*pow(sin(a),3),dy-s*(13*cos(a)-5*cos(a*2)-2*cos(a*3)-cos(a*4))/16-3)
    }
    p(k,...points)
   }
   l('#ffb991',4,-20,-9,-17,-14,-12,-17);shine(-14,-16)
  }
 },tilt)
 c=saved
 return true
}

let family=0;
function add(d){games.push({...d,id:games.length,group:family})}

;family=0;
;(()=>{
const sports=[
["Last light hoops","🏀","basketball hoops hoop court dunk ball shoot",
"All the lights at the park had gone out except the one over the far hoop. You moved your bike underneath it so I could see my shoes. I still hear you shouting when that last shot went in.",
"One floodlight stayed on for our last three shots.","The ball rattled home just as the light went out.","Hold to build power, then release to shoot. Aim the dotted arc at the rim. On the moving hoop, aim at the gold arrow. Sink three."],
["The ninth inning","⚾","baseball bat softball pitch home run stadium",
"The stadium ran out of paper trays, so we took turns holding the fries in your upside-down cap. I missed the home run because I was picking a grain of salt off your eyebrow.",
"The park needs three big hits before the fireworks.","Three baseballs are sailing over the fence.","Tap to call a pitch. Swing once as the ball crosses the gold stripe. Hit all three pitches, including a changeup."],
["Lighthouse links","⛳","golf mini putt lighthouse windmill",
"At the miniature golf place by the pier, you spent six shots getting past a tiny lighthouse. Then you wrote a two on my scorecard because it was my birthday. I’ve kept that little green pencil.",
"The tide is on its way up the putting green.","Two flags are fluttering above the tide.","Hold and slide to aim, then release to putt. A longer line hits harder. Go around the lighthouse and clear both holes."],
["Penalty night","⚽","soccer football keeper penalty goal match team",
"On that muddy field behind school, my first penalty hit the post. You tied our jackets together for a wider goal. I still think about you making the game fit me when I wanted to quit.",
"We have the whole field until dinner.","Three lucky goals, and the jackets are dry.","Hold to line up a shot, then release into the gold ring when the keeper moves away. Lead the last target. Score three goals."],
["After-school rally","🎾","tennis racket badminton doubles",
"We had ten minutes of court time left when you suggested counting all the shots we kept alive together. I forgot what the score had been before that. I remember we got to thirty-seven.",
"One more rally before the bell.","That last return deserved a high five.","Hold and slide to meet each return. Follow the landing marker. Build a rally of five."],
["Friday spares","🎳","bowling pins strike alley spare arcade",
"At the bowling alley near your old apartment, our shoes arrived in exactly the same size. You wrote LEFT and OTHER LEFT on our hands in pink marker. We laughed every time we looked down.",
"The alley saved one lane for us.","Even the stubborn corner pin went down.","Start a drag below the white line. Slide up the lane to aim, then release. Hit pins at an angle to scatter them and clear two racks."],
["Pinewood range","🏹","archery bow arrow target forest camp",
"I wore your flannel at the camp archery range because the morning air was freezing. Every time I lifted the bow the sleeves fell over my hands, so you rolled them up and tucked two clovers into the cuffs.",
"Three paper suns are hanging in the pines.","Each sun has a new pinhole for the light.","Press when the vertical sight crosses the target. Keep holding until the horizontal sight lines up, then release. Land three arrows."],
["Brush the ice","🥌","curling sweep ice winter rink snow",
"We arrived at the rink with brand new gloves and no idea how to curl. You gave the stone my nickname and yelled encouragement the whole way down the ice. I wore those gloves until both thumbs had holes.",
"Two stones have to make it across the frozen lake.","Both stones are resting on the painted rings.","Tap to launch. Rub left and right along the blue track to extend the dotted trail. Stop sweeping when its tip reaches the rings. Land two stones."],
["Ribbon run","🏃","running track marathon race hurdles sprint",
"At the last bend of my first race I saw a strip of blue ribbon tied around your wrist, just like the one around mine. You ran beside the fence the whole way to the finish, coat flapping behind you.",
"The ribbon is waiting at the finish line.","Two blue ribbons crossed the line together.","Tap to run. Tap to jump the white hurdles, hold longer for the tall red ones. Clear five with a checkpoint after the second."],
["Snow ribbon","🎿","ski snowboarding winter mountain downhill slalom",
"On the little slope behind the lodge, my skis drew two wobbly lines in the fresh snow. You went back up and traced them all the way down again, even the part where I almost went through a bush.",
"The flags mark a new trail down the mountain.","Our tracks run side by side to the lodge.","Hold and glide left or right to ski between six pairs of flags. Gates come in pairs. If you miss, touch again to retry that pair."],
["Bikes at dawn","🚲","cycling bikes bicycle ride hill trail spin",
"We coasted down Maple Street before the bakery was open. Your bell rang every time the front tire hit a crack. You rode the rough strip on purpose for a whole block just to make me laugh.",
"Breakfast is just over the hill.","The bakery door opens as we coast in.","Tap to start, then alternate pedals as the moving dots reach the gold notches. String together four clean pushes per hill."],
["Foil club","🤺","fencing sword foil spar duel",
"Before our first fencing lesson, you practiced bowing in the reflection of the vending machine. You bowed again when the machine finally dropped my stuck bag of chips. I was still laughing when they called us in.",
"The coach wants five clean parries and replies.","Both masks come off for a bow.","Read the other blade. Tap High or Low as the attack lands. Wait for the riposte ring to shrink onto gold, then tap Return. Win five touches."],
["Chalk hands","🧗","climbing boulder rock gym mountain hike",
"At the climbing gym I froze halfway up the yellow route. You sat on the mat talking about our grocery list until I felt brave enough to move. We bought three kinds of cereal on the way home.",
"The lookout is just a few good holds away.","Our chalky handprints are together at the top.","Reach the flag on two walls. Pay the grip shown on each hold. Green refills your grip. Undo a climb if the route runs out."],
["Pocket star","🎱","pool billiards snooker cue table",
"That hotel had a pool table with one missing ball. We made up rules involving a peppermint from the front desk, and you argued very seriously that eating it should count as a foul. I kept the wrapper.",
"Two striped balls are a long way from their pockets.","The last stripe rolled into the dark.","Hold and slide left or right along the rail to change the cut. Aim the dotted red path at a pocket. Release to shoot. Sink both stripes."],
["Windmill flips","🤸","gymnastics trampoline tumble flip aerial",
"We took turns trying flips on the old trampoline until the porch light came on. You counted my first lopsided landing as a perfect ten because I had managed to keep my glasses on.",
"The judges are looking for three clean landings.","Three perfect landings and a very formal bow.","Hold to jump and turn. Release when the needle reaches the gold zone. Land two single flips and one double."],
["Keep it up","🏐","volleyball beach sand juggling keep ups",
"On the empty beach in October we promised to keep the ball in the air until the sun disappeared. We dropped it a dozen times, and every single time you said the sun was still there so it didn’t count.",
"Keep the ball above the sand until sundown.","The sun finally slipped under the waves.","Tap the ball to serve. Tap each falling ball inside the gold band. Keep five in the air in a row."],
["Tug at the fair","🪢","tug of war carnival rope sports day team fair",
"The teacher handed us the far end of the rope because we were the shortest kids there. We slipped into the grass together. You pulled a daisy from my hair and pinned it to my shirt like a medal.",
"Our team has one last pull at the county fair.","The ribbon crosses our line to a thunder of boots.","Hold to pull while the other team rests. Let go when they brace to recover your strength. Get the ribbon past the gold post."]
]
sports.forEach(([title,icon,tags,example,story,ending,goal],i)=>add({title,icon,tags,example,story,ending,goal,build(g){
let flash=0,trail=[]
const glow=(X,T,b,k=A)=>{trail.unshift([X,T]);if(trail.length>10)trail.pop();trail.forEach(([j,m],i)=>d(j,m,max(1,b-b*i/10),k+"85"))},
{rect:r,dot:d,line:l,text:w,pilot:p,fx:f,tone:h,say:s,win,easy:E}=g,
{sin,cos,PI,abs,min,max,hypot:H}=Math,I="#22203e",W="#fff8e5",Y="#ffd45c",A="#5be8ce",R="#ff6079",B="#5b8cff",
clip=(v,a,b)=>max(a,min(v,b)),near=(x,y,a,b)=>H(x-a,y-b),L=(x,y,a,b,k=W)=>l(x,y,a,b,k,4),
bar=(x,y,a,b,k)=>{r(x-a/2,y-b/2,a,b,I,14);r(x-a/2+4,y-b/2+4,a-8,b-8,k,11)},
tag=(msg,x=300,y=32,b=210)=>{railSign(x-b/2,y-20,b,40);w(msg,x,y,21,'#fff6d8')},
floor=(color,top=280)=>{r(0,top,600,360-top,color);L(0,top,600,top);for(let j=0;j<10;j++)r(j*66,top+8,49,4,"#ffffff55")},
rings=(x,y,b)=>[I,W,R,W,Y].forEach((a,j)=>d(x,y,b*(1-j*.2),a)),
ball=(x,y,b=15,k=Y)=>{d(x,y,b+2,I);d(x,y,b,k);d(x-b*.35,y-b*.4,b*.28,"#ffffffad")},
good=(x,y,N)=>{f(x,y,Y);h(69+ ++n);flash=.85;s(n+" / "+N+"   •   Nicely done!");if(n>=N&&!done){done=1;win()}},
miss=msg=>{s(msg);h(47);err++}
let t=0,n=0,u=0,x=0,y=0,v=0,a=0,b=0,z=0,q=0,err=0,done=0,F=()=>{},tap=()=>{},up=()=>{},move=()=>{}
// Cut paper pennants, scarf-waving spectators and the warm brass scoreboard.
function pennants(from,to,top){
 const span=to-from
 for(let j=0;j<12;j++){
  const x=from+span*j/12,X=x+span/12,y=top+14*sin(PI*j/12),Yc=top+14*sin(PI*(j+1)/12)
  l(x,y,X,Yc,'#5b274a',2)
  const k=[R,'#ffd688','#6fe6cd','#f7b8c8'][j%4],sway=3*sin(t*3+j)
  poly('#622749',x+4,y+1,X-3,Yc+1,(x+X)/2+sway,y+18)
  poly(k,x+6,y+2,X-5,Yc+2,(x+X)/2+sway,y+15)
 }
}
function stands(Yc,left=0,right=600){
 r(left,Yc,right-left,25,'#252048d9')
 for(let j=left+11,slot=0;j<right-5;j+=21,slot++){
  const k=[R,A,Y,B,'#f399a7'][slot%5],skin=['#fdd3ae','#a6614f','#edaf80','#bf7773'][slot%4]
  const cheer=sin(j+t*4),y=Yc+14+(flash>0?6:2)*cheer
  r(j-7,y-4,14,13,I,5);r(j-6,y-3,12,11,k,4);r(j-.6,y-1,1.2,8,W)
  r(j-6.4,y-13,12.8,11,I,5);r(j-5.3,y-12,10.6,9,skin,4)
  for(const sign of [-1,1]){
   r(j+sign*2.45-.75,y-8.9,1.55,2.25,I,.7)
   r(j+sign*3.6-.96,y-6.22,1.92,1.2,'#ed666580',.6)
  }
  r(j-1,y-5.9,2,flash>0?1.8:.75,I,1)
  r(j-5.8,y-16,11.6,6,k,4)
  r(j-6.8,y-12.7,13.6,2.6,k,1.6)
  if(slot%3===0){r(j-2,y-19,4,4,W,2);r(j-6,y-4,13,3,W,2)}
  const lift=(flash>0?5:2)*(1+cheer)
  l(j+5,y+2,j+9,y-lift,k,3)
  r(j+7,y-2-lift,4,4,skin,2)
 }

 r(left,Yc+21,right-left,6,'#351431');r(left,Yc+21,right-left,2,'#de9779')
}
function lanternCount(X,T,amount,total){
 const w=total*27+21
 r(X-w/2,T-15,w,32,'#3f1d39',6)
 r(X-w/2+2,T-13,w-4,27,'#dd9457',5);r(X-w/2+4,T-11,w-8,23,'#714158',4)
 for(let i=0;i<total;i++){
  const x=X+(i-(total-1)*.5)*27
  r(x-6,T-11,12,4,'#2b1c34');r(x-6,T+7,12,4,'#2b1c34')
  r(x-9,T-8,18,16,i<amount?'#f9734d':'#311e35',5)
  r(x-5,T-8,10,16,i<amount?'#ffd776':'#866174',4)
  r(x-3,T-6,3,8,i<amount?'#fffac5':'#b59392')
 }
}
function streaks(X,T,angle,k=Y){
 for(let i=-1;i<=1;i++){
  const a=angle+i*.58
  l(X+23*cos(a),T+23*sin(a),X+44*cos(a),T+44*sin(a),k,3)
 }
}
switch(i){
case 0:{
// Enamel backboard and rotating, hand-stitched leather ball.
const pixel=(x,y,b,h,k)=>r(x,y,b,h,k,Math.min(1.75,b*.21,h*.21))
const glint=(x,y,v,k)=>{pixel(x-v,y-1,2*v,2,k);pixel(x-1,y-v,2,2*v,k)}
const cord=(x,y,x1,y1,k)=>l(x+1,y+1,x1+1,y1+1,k,1.5)
const hoop=(X,stretch,ok)=>{
 const dark='#25192f',trim='#794256',ice='#9ceef5',lip=ok?'#72ffe3':'#ff7434'
 // Height-adjustable painted standard, pin joints and weighted shoe.
 pixel(X+25,279,83,6,'#22183179');pixel(X+47,126,16,143,dark)
 pixel(X+50,126,10,122,'#4a4465');pixel(X+50,145,3,83,'#ffc494')
 for(let j=0;j<6;j++)pixel(X+56,156+9*j,3,4,'#171830')
 pixel(X+39,214,32,63,dark);pixel(X+43,217,25,60,'#96284d');pixel(X+43,217,17,60,'#de425d')
 pixel(X+43,217,21,4,'#ff8a6e');pixel(X+44,221,3,50,'#ff7454')
 for(let j=0;j<3;j++)pixel(X+50,233+12*j,14,2,trim)
 pixel(X+33,269,57,12,dark);pixel(X+37,271,49,6,'#59405b');pixel(X+40,271,17,2,ice)
 pixel(X+43,112,26,30,dark);pixel(X+53,116,11,20,'#73546f');pixel(X+56,120,5,5,Y)
 // Fluted side and a little perspective on the glass.
 pixel(X+32,52,20,88,dark);pixel(X+29,56,27,80,dark)
 pixel(X+32,58,12,72,'#47789d');pixel(X+35,60,7,67,'#90d8ec')
 pixel(X+45,56,6,75,'#bc7669');pixel(X+45,56,3,71,W)
 pixel(X+32,55,16,4,W);pixel(X+32,69,12,4,'#fd524a')
 pixel(X+32,71,3,38,'#fd524a');pixel(X+32,107,12,4,'#fd524a')
 for(let j=0;j<3;j++)pixel(X+32+j*3,97-j*4,3,6,'#caedff')
 pixel(X+30,121,23,11,dark);pixel(X+33,123,18,3,'#ffbc67')
 pixel(X-41,130,85,10,dark);pixel(X-38,127,74,4,dark)
 // Tied diamond mesh catches and releases the ball.
 for(let q=0;q<3;q++){
  let top=37-q*4,bot=top-4,y=137+q*(13+stretch),end=y+13+stretch
  for(let j=-3;j<3;j++){
   let a=top*j/3,b=top*(j+1)/3,c=bot*(j+.5)/3
   for(let k of [0,2]){
    cord(X+a+k,y,X+c+k,end,k?'#fcf4c1':'#352044')
    cord(X+b+k,y,X+c+k,end,k?'#bcecff':'#352044')
   }
  }
 }
 pixel(X-24,175+stretch*3,51,3,'#bcecff')
 pixel(X-38,130,79,6,'#bc2f48');pixel(X-38,130,79,4,lip)
 pixel(X-36,130,31,2,W)
 for(let j=-3;j<=3;j++)pixel(X+j*12,137,4,4,W)
}
const leather=(cx,cy,spin)=>keepsake(c,'🏀',cx,cy,35,0,-spin)
// A fixed release fixes only the ball's speed. The hoop keeps moving in flight.
const rim=at=>n===0?424:n===1?329:406+(E?42:64)*sin(at*(E?.71:1.03))
const charge=()=>E?2.05:1.54-.09*n
const landing=power=>222+306*power
const duration=power=>.76+.21*power
const path=(u,power)=>[108+(landing(power)-108)*u,218-84*u-(426+91*power)*u*(1-u)]
let held=-1,flight=-1,power=0,rebound=0,score=false,launch=0,impact=0,attempts=0,stamp=''
tap=()=>{
 if(flight>=0||rebound>0||held>=0)return
 held=t;power=0;h(52,.16);s((n===2?'Aim at the arrow':'Aim for the rim')+' • release to shoot')
}
up=()=>{
 if(held<0)return
 power=clip((t-held)/charge(),0,1)
 held=-1;flight=0;launch=t;score=false;attempts++;stamp=''
 h(54+Math.round(13*power),.28)
}
F=D=>{
 if(held>=0)power=clip((t-held)/charge(),0,1)
 const X=rim(t),dur=duration(power)
 if(flight>=0){
  flight=min(1,flight+D/dur)
  ;[x,y]=path(flight,power)
  const tolerance=E?32:22
  // A long attempt hits the glass on its way down before it can score.
  if(x-X>tolerance&&y>43&&flight>.61||flight>=1){
   const crossing=flight>=1?rim(launch+dur):X,delta=x-crossing
   score=flight>=1&&abs(delta)<=tolerance
   stamp=score?abs(delta)<7?'Swish!':'In!':delta<0?'Short':'Long'
   if(score){
    h(72);h(79,.32,.1);s(stamp+' • '+(n+1)+' of 3')
    x=crossing+delta*.72;y=134;a=0;b=200
   }else{
    if(delta>0){x=X+17;a=-160;b=-65}
    else if(delta>-53){a=-95;b=-129}
    else{a=81;b=178}
    f(x,y,delta>0?W:R);miss(delta<0?'Short • hold a little longer':'Long • release a little sooner')
   }
   impact=t;flight=-1;rebound=score?.57:.78
  }
 }else if(rebound>0){
  const age=t-impact
  if(score&&age<.21)x+=(X-x)*min(1,D*17)
  b+=D*852;x+=a*D;y+=b*D
  if(y>262&&b>0){y=262;b=-b*.51;a*=.77;h(44,.09)}
  rebound=max(0,rebound-D)
  if(!rebound){
   if(score)good(X,152,3)
   score=false;power=0
  }
 }
 for(let j=0;j<11;j++){
  let X=(j*223+t*(16+j))%636-14,y=(j*111+t*(9+j))%317
  pixel(X,y,3+Math.round(2*cos(j+t*6)),2,'#ffd5ca');pixel(X-1,y+2,3,2,'#ff83a5')
 }
 for(let j=0;j<6;j++){
  const k=279+14*j
  r(0,k,600,14,j%2?'#95434a':'#b45647')
  r(0,k,600,2,'#f09865')
  for(let i=0;i<4;i++)r((i*185+j*67)%600,k,3,14,'#833447')
 }
 r(0,288,600,4,'#fff0b7');r(0,342,600,3,'#fff0b7')
 pixel(46,278,67,5,'#1b153b8c');pixel(99,279,21,4,'#30123d75')
 if(n===2){
  pixel(368,279,201,6,I);pixel(370,279,197,2,'#ffa866')
  for(let j=0;j<13;j++)pixel(371+j*16,278,2,4,W)
 }
 const stretch=score?Math.round(7*sin(clip((t-impact)*3.7,0,1)*PI)):0
 hoop(Math.round(X),stretch,score)
 if(n===2&&flight<0&&!rebound){
  const target=rim(t+dur),Yc=84+3*sin(t*5)
  for(let j=0;j<3;j++){pixel(target-3,112+8*j,6,6,I);pixel(target-2,113+8*j,4,4,Y)}
  poly(I,target-16,Yc,target+16,Yc,target,112)
  poly(Y,target-11,Yc+3,target+11,Yc+3,target,107)
  pixel(target-4,Yc+5,8,3,W)
 }
 if(held>=0||flight>=0){
  for(let j=1;j<=18;j++){
   if(flight>=0&&j<flight*18)continue
   let [px,py]=path(j/18,power)
   pixel(px-4,py-4,8,8,I);pixel(px-3,py-3,6,6,j===18?Y:W)
  }
  if(held>=0){
   const [cx,cy]=path(1,power)
   for(let side of [-1,1]){
    pixel(cx+side*11-3,cy-9,6,18,I)
    pixel(cx+side*11-2,cy-7,4,14,W)
   }
   pixel(cx-6,cy-6,12,12,I);glint(cx,cy,7,Y);pixel(cx-2,cy-2,4,4,W)
  }
 }
 const bounce=(t/.72+.5)%1
 const active=flight>=0||rebound>0
 const crouch=held>=0?4+4*power:active?0:5*(2*bounce-1)**2
 p(59,280+crouch-(flight>=0?22*sin(flight*PI):0),1.6,flight>=0?'throw':held>=0?'setshot':'dribble')
 let xb=active?x:108,yb=active?y:held>=0?218:218+45*(2*bounce-1)**2
 if(flight>=0)for(let j=0;j<6;j++){
  let [tx,ty]=path(max(0,flight-.025*(1+j)),power)
  pixel(tx-6+j,ty-6+j,12-2*j,12-2*j,j<2?'#ffd472ba':'#ffae6399')
 }
 if(score)for(let j=0;j<7;j++){
  let a=j*PI/3.5,b=42+114*(t-impact)
  glint(X+cos(a)*b,134+sin(a)*b,4,Y)
 }
 const shadow=round(8+10*min(1,yb/258))
 pixel(xb-shadow,279,shadow*2,4,'#32172c88')
 leather(xb,yb,active?(t-launch)*9:.2*sin(t*5))
 if(score&&yb<164){pixel(X-38,133,79,4,'#d64534');pixel(X-37,132,77,2,'#ffe98e')}
 lanternCount(76,33,min(n+(score?1:0),3),3)
 if(held>=0&&power===1)tag('Full power',96,84,172)
 // The same release control is visible for every shot, regardless of accuracy.
 const action=held>=0?'Let go to shoot':rebound?stamp:flight>=0?'In flight':'Hold to aim'
 railSign(12,293,200,44)
 w(action,112,315,22,held>=0||score?'#ffe691':W)
 r(222,296,350,38,I,6);r(226,300,342,30,'#bf8156',5);r(229,303,336,24,'#432844',4)
 if(power>0){
  r(229,303,336*power,24,power>.92?R:Y,4)
  r(229,305,336*power,4,'#ffefd17d');r(229,323,336*power,4,'#b6544969')
 }
 for(let j=1;j<10;j++)r(229+j*33.6,305,2,7,W)
 pixel(225+336*power,298,8,33,I);pixel(227+336*power,299,4,31,W)
 if(n===2&&!active)tag('Lead the hoop',465,28,208)
 if(!attempts&&held<0)s('Hold anywhere • let go to shoot')
}
;break}
case 1:{
const plateX=155
let phase='wait',start=0,flight=0,bat=0,reach=0,attempt=0,feedback='',spot=0
x=510;y=180
const swingWindow=()=>E?55:39
const pitch=k=>[510-(510-plateX)*k,167+26*k-(n===2?110:55)*sin(k*PI)+11*sin(PI*k*2)]
tap=()=>{
 if(phase==='wait'){
  start=t;flight=([1.39,.87,1.59][n]+.054*sin(attempt*4))*(E?1.30:1)
  attempt++;phase='pitch';h(55);s('One swing • watch the stripe')
  return
 }
 if(phase!=='pitch')return
 bat=.26
 if(abs(x-plateX)<=swingWindow()){
  spot=abs(x-plateX);reach=0;phase='hit';f(x,y,Y);h(72,.15);h(79,.25,.12)
  feedback=spot<14?'Home run!':'Base hit!'
 }else{
  phase='out';feedback=x>plateX?'Early':'Late';miss(feedback+' • watch the ball cross the stripe')
  reach=0
 }
}
F=D=>{
 pennants(178,550,89)
 stands(165,204,492);floor('#289164',210)
 for(let j=0;j<12;j++)r(49*j,213,21,51,'#155b5266')
 for(let j=0;j<22;j++)r((j*53)%594,224+j*11%37,7,3,'#a0c36d')
 oval(515,226,57,9,'#cd7754');r(496,222,29,5,'#ffda9e')
 r(0,266,600,94,'#b55d42');r(0,270,600,90,'#cf8557')
 for(let j=0;j<40;j++)r((j*157)%600,273+(j*67)%81,6,3,'#a45338')
 L(154,261,19,330);L(154,261,571,303)
 poly(I,111,256,200,256,185,271,155,279,126,271)
 poly(W,116,258,195,258,183,268,155,276,127,268)
 let zone=swingWindow()
 r(plateX-zone,73,2*zone,178,'#ffce4461',8)
 for(let j of [-1,1])l(plateX+zone*j,75,plateX+zone*j,251,Y,3)
 r(plateX-zone,247,2*zone,7,Y)
 p(71,260,1.76,bat>0?'throw':'idle');p(536,222,1.2,phase==='pitch'?'throw':'idle',-1,true)
 bat=max(0,bat-D)
 let angle=bat>0?-1.61+2.51*sin((1-bat/.26)*PI):-.56-1.37
 let X=90+94*cos(angle),Z=203+94*sin(angle)
 l(90,203,X,Z,I,17);l(90,203,X,Z,'#bb6b3a',12)
 l(90+37*cos(angle),203+37*sin(angle),X,Z,Y,14)
 l(90+37*cos(angle),200+37*sin(angle),X,Z-3,W,3)
 if(phase==='pitch'){
  let m=max(0,(t-start-.11)/flight)
  ;[x,y]=pitch(m)
  if(x<plateX-zone){phase='out';feedback='Late';reach=0;miss('Late • swing a little sooner')}
 }else if(phase==='out'){
  reach+=D;x-=348*D;y+=96*D
  if(reach>.65){phase='wait';trail.length=0;[x,y]=pitch(0)}
 }else if(phase==='hit'){
  reach+=D;x+=D*548;y+=D*(spot<14?-430+449*reach:-309+483*reach)
  if(reach>1){good(475,57,3);phase='wait';trail.length=0;[x,y]=pitch(0)}
 }
 if(phase!=='wait')glow(x,y,9,phase==='hit'?Y:W)
 if(phase==='pitch')oval(x,273-45*(x-plateX)/355,16,5,'#34224363')
 if(phase==='hit'&&reach<.21)streaks(x,y,-.47)
 ball(x,y,14,W)
 at(x,y,1,()=>{for(let j=-1;j<2;j++){r(-8+j*j*3,j*6-2,4,4,R);r(5-j*j*3,j*6-2,4,4,R)}},phase==='wait'?0:t*7)
 tag(phase==='wait'?'Tap to pitch':phase==='pitch'?['First pitch','Fastball','Changeup'][n]||'Fastball':feedback,309,41,215)
 lanternCount(526,322,min(n,3),3)
}
;break}
case 2:{
x=113;y=265
let aiming=false,shots=0,ax=0,ay=0,remaining=0,duration=0,drain=0
const hole=()=>[485,n?274:87]
const island=()=>n?[242,45,361,215]:[242,143,361,310]
const aim=(X,T)=>{
 ax=X-x;ay=T-y
 const len=H(ax,ay),power=min(E?326:263,len)/(len||1)
 ax*=power;ay*=power
}
tap=(X,T)=>{if(!remaining&&!drain){aiming=true;aim(X,T)}}
move=(X,T)=>{if(aiming)aim(X,T)}
up=(X,T)=>{
 if(!aiming)return
 if(Number.isFinite(X)&&Number.isFinite(T))aim(X,T)
 aiming=false
 if(H(ax,ay)<8)return
 shots++;remaining=1;duration=.48+H(ax,ay)/440
 h(56,.16);s('Hole '+(n+1)+' of 2 • '+shots+(shots===1?' stroke':' strokes'))
}
// Step short distances to prevent a high-power shot crossing a wall.
function advance(state,delta){
 const [L,T,R,B]=island()
 const collide=(X,Y)=>X<41||X>559||Y<48||Y>320||X>L&&X<R&&Y>T&&Y<B
 const steps=max(1,Math.ceil(H(state[2],state[3])*delta/4))
 for(let k=0;k<steps;k++){
  const inc=delta/steps
  if(collide(state[0]+state[2]*inc,state[1]))state[2]*=-1
  state[0]+=state[2]*inc
  if(collide(state[0],state[1]+state[3]*inc))state[3]*=-1
  state[1]+=state[3]*inc
  if(near(state[0],state[1],...hole())<(E?30:19))return true
 }
}
F=D=>{
 const [X,T]=hole(),[Lx,Ty,Rx,By]=island(),postX=303,top=Ty+37
 bar(300,183,562,321,'#397c5c')
 for(let j=0;j<60;j++){
  const X=(j*401)%490+53,y=(j*89)%226+66
  r(X,y,6,2,'#96dc9570');r(X+4,y-2,3,2,'#96dc9590')
 }
 for(let k=0;k<10;k++)r(31+k*54,31,27,304,'#62b77033')
 for(let j of [35,333]){
  for(let k=0;k<20;k++)r(25+27*k,j-4,24,7,k%2?'#ffc764':'#d7825f')
 }
 for(let j of [30,570]){
  for(let k=0;k<11;k++)r(j-4,40+26*k,8,23,k%2?'#ffc764':'#d7825f')
 }
 r(Lx+11,Ty+11,Rx-Lx-22,By-Ty-22,I,10)
 r(Lx+15,Ty+15,Rx-Lx-30,By-Ty-31,'#267793',8)
 for(let k=0;k<18;k++)r(Lx+21+(21*k)%68+3*sin(t+k),Ty+19+(29*k)%125,8,2,'#b3f1ef')
 // The beacon sweeps the rocks and the sea without entering the fairway.
 for(let j=0;j<5;j++){
  const X=Lx+25+(37*j)%70,T=By-36-j*9%17
  d(X,T,9,'#254668');d(X-3,T-1,5,'#8da5ae')
 }
 r(273,top+75,60,19,'#193449',4);r(280,top+1,46,79,W,6)
 r(280,top+16,46,16,'#f95550');r(280,top+49,46,16,'#f95550')
 r(298,top+59,12,20,I,3)
 r(313,top+1,12,75,'#71395165');r(283,top+5,3,68,'#fff6d54f')
 for(let j of [11,40]){r(296,top+j,11,11,'#3d3151',3);r(299,top+j+2,5,6,'#ffb14f')};r(275,top-4,56,10,R,5)
 r(285,top-20,36,17,I,4);r(290,top-17,26,11,Y,3)
 poly(R,281,top-20,303,top-31,325,top-20)
 const theta=t*1.7
 poly('#fff7b44f',postX,top-12,postX+113*sin(theta-.31),top-12+47*cos(theta-.31),postX+113*sin(theta+.31),top-12+47*cos(theta+.31))
 star(postX,top-13,6+3*sin(t*4),W)
 d(X,T,E?30:22,Y);d(X,T,E?27:19,I)
 l(X,T-2,X,T-53,W,4)
 poly('#f5415c',X+2,T-55,X+32,T-46+4*sin(t*4),X+2,T-34)
 p(63,263,1,remaining?'throw':'idle')
 if(drain>0){
  drain=max(0,drain-D)
  if(!drain){good(X,T,2);x=108;y=90;shots=0}
 }else if(remaining>0){
  const previous=remaining
  remaining=max(0,remaining-D/duration)
  const state=[x,y,ax,ay],inCup=advance(state,previous**2-remaining**2)
  ;[x,y,ax,ay]=state
  if(inCup){
   x=X;y=T;remaining=0;drain=.31;h(75,.17)
  }
 }else if(aiming){
  const ghost=[x,y,ax,ay]
  for(let k=0;k<17;k++){
   const stop=advance(ghost,1/17)
   d(ghost[0],ghost[1],k===16?6:3,k===16?Y:W)
   if(stop)break
  }
 }
 oval(x+2,y+10,12,5,'#132e4761')
 ball(x,y,drain?max(1,drain*32):11,W)
 if(!drain){d(x+6,y+1,1.7,'#9abae2');d(x+2,y+5,1.7,'#9abae2')}
 if(!aiming&&!remaining&&!shots)tag('Hold to aim',n?479:116,n?61:52,164)
 else lanternCount(302,n?269:97,min(n,2),2)
}
;break}
case 3:{
let target=()=>[[172,106],[425,131],[300+108*sin(t*.92),92+22*sin(t*1.34)]][n]
let follow=0,result='',won=false,hold=0
let aiming=-1
tap=(X,T)=>{
 if(u||follow)return
 aiming=t;x=X;y=T;h(49,.10)
}
move=(X,T)=>{if(aiming>=0){x=X;y=T}}
up=(X,T)=>{
 if(aiming<0)return
 if(Number.isFinite(T))move(X,T)
 const age=t-aiming;aiming=-1
 if(age<.16){s('Hold to aim, then let go');return}
 if(x<69||x>531||y>198||y<32){s('Drag to the gold target inside the white frame');return}
 u=.001;h(55);trail.length=0
}
F=D=>{
 stands(120);floor('#337552',183)
 for(let j=0;j<8;j++){
  const x=j*94-66
  poly('#287543',x,220,x+47,220,300+(x-253)*1.3,360,300+(x-300)*1.3,360)
 }
 r(2,182,600,37,'#335f49')
 L(68,208,538,208);L(68,208,12,342);L(538,208,589,342)
 r(60,22,480,184,'#172344aa')
 const shake=won&&follow?19*follow*sin(21*follow):0
 for(let j=80;j<530;j+=25){
  const netJ=j+shake*Math.exp(-abs(j-x)*.017)
  l(j,30,netJ,117,'#fff6',2);l(netJ,117,j,201,'#fff6',2)
 }
 for(let j=50;j<200;j+=24){
  l(70,j,x,j+shake,'#fff6',2);l(x,j+shake,530,j,'#fff6',2)
 }
 r(60,22,480,10,W);[60,530].forEach(X=>r(X,32,10,174,W))
 const [tx,ty]=target(),radius=(E?79:57)-n*5
 const keeper=300+170*sin(t*(E?1.35:1.83+.14*n)),arm=E?48:67
 for(let j=0;j<24;j++){
  let angle=j*PI/12+t*.38
  d(tx+radius*cos(angle),ty+radius*sin(angle),j%2?3:5,Y)
 }
 d(tx,ty,radius-5,'#ffe97355');star(tx,ty,15,Y)
 const kick=follow&&result==='Saved!'?22*sin(follow*6):0
 oval(keeper,198,49,7,'#1822367f');p(keeper,194-kick,1.92,'jump',-1,true)
 for(let side of [-1,1]){
  l(keeper+side*22,148-kick,keeper+side*(arm-8),114-kick,I,12)
  l(keeper+side*22,148-kick,keeper+side*(arm-8),114-kick,Y,7)
  ball(keeper+side*(arm-8),114-kick,10,W)
 }
 p(245,331,1.48,u?'throw':'idle')
 if(u){
  u=min(1,u+D/(E?.33:.395))
  if(u>=1){
   won=near(x,y,tx,ty)<=radius&&abs(x-keeper)>arm
   result=won?'Goal!':abs(x-keeper)<=arm?'Saved!':'Outside target'
   u=0;hold=t;follow=.65
   if(won){f(x,y,Y);h(70)}else miss(result==='Saved!'?'Saved! Wait until the keeper moves away':'Aim inside the gold ring')
  }
 }
 if(aiming>=0){
  for(let k=1;k<11;k++){let q=k/11;d(300+(x-300)*q,296+(y-296)*q-37*sin(PI*q),3,W)}
  l(x-20,y,x+20,y,W,4);l(x,y-20,x,y+20,W,4);d(x,y,6,I)
 }
 const ratio=u||(follow?1:0)
 const J=300+(x-300)*ratio,K=296+(y-296)*ratio-37*sin(PI*ratio)+(won?0:follow?240*(t-hold):0)
 if(u){oval(J,K+39*sin(PI*ratio)+21,18,5,'#1822368c');glow(J,K,12,W)}else trail.length=0
 ball(J,K,20-7*ratio,W);at(J,K,1,()=>{d(0,0,5,I);for(let m=0;m<5;m++)d(10*cos(m*2*PI/5),10*sin(m*2*PI/5),2.4,I)},ratio*8)
 tag(follow?result:aiming>=0?t-aiming<.16?'Hold…':'Release':n===2?'Moving target':'Hold to aim',430,284,197)
 lanternCount(83,269,min(n,3),3)
 if(follow&&(follow=max(0,follow-D))===0&&won)good(x,y,3)
}
;break}
case 4:{
const sport=g.look?.key,bird=sport==='bird',pickle=sport==='pickle'
let target=300,streak=0,rally=0,opponent=300,goal=E?3:5,ready=true
const range=()=>E?94:65
let pointer=false
tap=X=>{
 q=clip(X,59,541);pointer=true
 if(ready){u=1;ready=false;rally++;x=q;y=243;a=300;b=-247;h(59);s('Slide to the landing marker')}
}
move=X=>{q=clip(X,59,541)}
up=()=>{pointer=false}
x=300;y=241;q=300
let player=300
F=D=>{
 r(14,5,572,332,'#193d46',8)
 r(18,9,564,324,'#297e70',7)
 r(24,30,552,268,bird?'#14715b':pickle?'#51488b':sport==='padel'?'#2185af':'#225e82')
 if(bird||pickle){
  for(let i of [45,271])r(73,i,454,15,'#e7bc553b')
  for(let i of [97,503])L(i,43,i,287,'#ffdf9e')
  for(let i of [113,202])L(73,i,527,i,'#ffdf9e')
  L(300,43,300,113);L(300,202,300,287)
 }
 for(let i=0;i<9;i++)r(24+i*62,30,31,268,'#3988954a')
 for(let j=0;j<70;j++){
  const X=38+(j*113)%528,Yc=49+(j*43)%229
  r(X,Yc,4,2,'#b4d7cc24')
 }
 for(let j of [73,527])L(j,34,j,292)
 for(let j of (bird||pickle?[43,287]:[43,96,211,287]))L(73,j,527,j)
 if(!bird&&!pickle)L(300,96,300,211)
 r(18,153,564,27,'#12365166')
 for(let j=30;j<=570;j+=11)l(j,146,j,169,'#f9fee59e',2)
 for(let j=147;j<=171;j+=8)l(22,j,578,j,'#fbffed9e',2)
 for(let X of [27,573]){r(X-7,131,14,51,I,4);r(X-4,134,8,44,'#d6a984',4)}
 L(18,147,582,147)
 player+=clip(q-player,-685*D,685*D)
 if(u){
  let endY=b<0?68:259,endX=b<0?a:target
  const ratio=min(1,D*abs(b)/max(.01,abs(y-endY)))
  x+=(endX-x)*ratio;y+=(endY-y)*ratio
  if(y<=68&&b<0){
   // The opponent changes sides even after a perfectly centered return.
   target=[123,445,182,493,121,407][(streak+rally-1)%6]+18*sin(rally+streak)
   b=(E?170:218)+streak*22;h(58)
   s('Return '+(streak+1)+' of '+goal+' • slide '+(target<300?'left':'right'))
  }
  if(y>=259&&b>0){
   if(abs(x-player)<range()+9){
    a=clip(300+(x-player)*2,103,497);b=-283-streak*13;streak++
    good(x,y,goal)
   }else{
    miss('Out! Tap for a fresh rally');u=0;ready=true;streak=n=0;trail.length=0
   }
  }
 }else{x=player;y=240}
 opponent+=clip((b<0?a:x)-opponent,-470*D,470*D)
 if(u&&b>0){
  for(let j of [-1,1])poly(Y,target+j*21,255,target+j*34,245,target+j*34,265)
  d(target,255,11,'#ffe89dcb');d(target,255,5,I)
 }
 p(player,336,1.09,pointer?'run':'idle');p(opponent,58,.93,'throw',-1,true)
 if(sport){
  studioPaint(c,{kind:'bat',key:sport},player+(player>480?-41:41),304,64,(player>480?-1:1)*(.56+.32*sin(t*4)))
  studioPaint(c,{kind:'bat',key:sport},opponent+(opponent<120?36:-36),36,55,-.57)
 }
 bar(opponent,59,117,19,R);bar(player,277,range()*2,22,Y)
 r(player-18,270,36,6,W)
 oval(x+3,y+8+21*sin(PI*(y-68)/191),15,5,'#0b233e69')
 if(u)glow(x,y,8,A)
 if(bird)studioPaint(c,{kind:'shuttle'},x,y,38,u?(b<0?PI:0)+.42*sin(PI*(y-68)/191):.28)
 else if(pickle){ball(x,y,14,'#ffe244');for(let j=0;j<6;j++)d(x+8*sin(t*4+j),y+8*cos(t*4+j),2.4,I)}
 else{
 ball(x,y,13,'#cfef5c')
 at(x,y,1,()=>{l(-9,-8,-4,0,W,2);l(-4,0,-9,8,W,2);l(9,-8,4,0,W,2);l(4,0,9,8,W,2)},u?t*5:0)}
 if(ready)tag('Touch to serve',300,115,211)
 lanternCount(opponent<300?481:119,23,min(n,goal),goal)
}
;break}
case 5:{
let pins=[],flying=[],aiming=false,throws=0,power=0
const reset=()=>{
 pins=[];flying=[];throws=0
 for(let j=0;j<3+n;j++)for(let k=0;k<=j;k++)pins.push([300+(k-j/2)*69,174-j*42])
}
reset();x=300;y=284
tap=(X,T)=>{
 if(u)return
 if(T<214){s('Start below the white line, then slide up');return}
 aiming=true;x=clip(X,130,470);power=0;a=0
}
move=(X,T)=>{
 if(!aiming)return
 power=max(0,284-T)
 a=clip((X-x)/max(45,power),-.88,.88)
}
up=(X,T)=>{
 if(!aiming)return
 if(Number.isFinite(T))move(X,T)
 aiming=false
 if(power<59){s('Drag farther up the lane to roll');return}
 throws++;u=1;h(54);b=326+min(265,power)*.56
 s('Rack '+(n+1)+' • roll '+throws)
}
function pin(X,Y,angle=0){
 at(X,Y,1,()=>{
  r(-14,-5,28,24,I,9);r(-11,-15,22,32,I,8);d(0,-20,11,I)
  r(-11,-4,22,19,W,7);r(-8,-13,16,27,W,6);d(0,-20,8,W)
  r(-8,-14,16,6,R);r(-7,2,4,8,'#e3a475')
 },angle)
}
F=D=>{
 bar(300,180,405,370,'#bf8256')
 r(106,0,18,360,'#713044');r(476,0,18,360,'#713044')
 for(let i=127;i<490;i+=35){
  r(i,0,3,360,'#844c40');r(i+4,0,4,360,'#f1b070')
 }
 for(let i=0;i<7;i++){
  const X=156+i*48
  poly('#8f4546',X,182,X+7,202,X-7,202)
 }
 L(114,222,486,222)
 p(58,329,1.39,u?'throw':'idle')
 lanternCount(548,50,n,2)
 for(let j=0;j<7;j++)d(167+j*44,242,3,'#704352')
 for(let j of [106,481])for(let k=0;k<20;k++)r(j,8+18*k,4,11,'#eab38544')
 if(!u){
  tag(aiming?'Release to roll':'Drag up to bowl',300,328,222)
  for(let j=1;j<18;j++){
   const X=x+j*14*a
   if(X<124||X>476)break
   d(X,284-14*j,3,W)
  }
 }
 if(u){
  x+=D*b*a;y-=D*b
  if(x<119||x>481){x=clip(x,114,486);a=0}
 }
 const spawn=[]
 for(let piece of flying){
  piece[0]+=piece[2]*D;piece[1]+=piece[3]*D;piece[4]+=D
 }
 pins=pins.filter(([X,T])=>{
  const struck=u&&abs(x-300)<177&&near(x,y,X,T)<(E?54:37)
  const chain=flying.find(p=>p[4]<.23&&near(p[0],p[1],X,T)<(E?39:27))
  if(struck||chain){
   const impact=struck?x:chain[0]
   let vx=clip((X-impact)*7+(struck?a*110:chain[2]*.26),-235,235)
   spawn.push([X,T,vx,-230,0]);f(X,T,W);h(69+Math.round(abs(vx)/41),.16)
   return false
  }
  oval(X+4,T+19,17,5,'#70354566');pin(X,T);return true
 })
 flying.push(...spawn);flying=flying.filter(p=>p[4]<.37)
 for(let [X,T,vx,vy,time] of flying)pin(X,T,time*(vx>0?12:-12))
 oval(x,y+16,24,7,'#522e4e88')
 ball(x,y,21,B)
 at(x,y,1,()=>{d(8,6,4,I);d(-8,6,4,I);d(0,-7,4,I)},a*(284-y)*.02)
 if(u&&y< -37&&!flying.length){
  u=0;x=300;y=284;a=0
  if(!pins.length){
   const summary=throws===1?'Strike!':throws===2?'Spare!':'Rack cleared!'
   good(300,66,2);reset();s(summary+' • '+n+' / 2')
  }
  else s(pins.length+(pins.length===1?' pin':' pins')+' left • try another angle')
 }
}
;break}
case 6:{
let X=365,Yc=175,press=-1,flight=-1,rest=0,struck=false
const radius=()=>[67,53,42][n]+(E?21:0)
const across=()=>X+139*sin(t*((E?1.32:1.78)+n*.16)-1.23)
const lift=()=>(E?[1.76,1.09,2.72]:[2.47,1.55,3.54])[n]
const high=()=>Yc-119*cos((t-press)*lift())
tap=()=>{
 if(press>=0||flight>=0||rest>0)return
 press=t;x=across();y=high();h(58);s('Release when both lines cross the rings')
}
up=()=>{
 if(press<0)return
 y=high();press=-1;flight=0;h(66)
}
F=D=>{
 const R0=radius()
 r(X-13,Yc+17,26,343-Yc-17,I,5)
 r(X-8,Yc+10,16,333-Yc-10,'#935049',4)
 for(let side of [-1,1])l(X,Yc+36,X+side*72,333,'#603743',9)
 r(X-84,333,168,6,'#331c426f')
 d(X+2,Yc+4,R0+7,'#271c3a')
 d(X,Yc,R0+5,'#cb8a5c')
 rings(X,Yc,R0)
 for(let j=0;j<4;j++){
  const xx=X+(R0-6)*cos(j*PI*.5+.25*PI),yy=Yc+(R0-6)*sin(j*PI*.5+.25*PI)
  d(xx,yy,3,'#f5cb84');d(xx-1,yy-1,1,'#fffac7')
 }
 // Three tiny wind flags turn with the fletching.
 for(let j=0;j<3;j++){
  const xx=39+41*j,yy=121+7*sin(t*2+j)
  r(xx,109,3,54,'#6c4053')
  poly(j<n?A:Y,xx+3,111,xx+26,yy,xx+3,133)
 }
 d(X,Yc,6,I)
 L(107,213,133,242,Y);L(133,242,101,289,Y)
 const anchor=press>=0?73:101
 l(107,213,anchor,247,W,2);l(anchor,247,101,289,W,2)
 p(68,296,1.6,press>=0||flight>=0?'throw':'idle')
 const idle=press<0&&flight<0&&rest<=0
 if(idle)x=across()
 if(press>=0)y=high()
 if(press>=0||idle){
  l(x,16,x,327,I,6);l(x,16,x,327,press>=0?A:W,3)
  if(press>=0){
   l(160,y,586,y,I,6);l(160,y,586,y,W,3)
   d(x,y,8,I);d(x,y,4,Y)
  }
 }
 if(flight>=0||rest>0){
  if(flight>=0){
   flight=min(1,flight+3.25*D)
   if(flight===1){
    flight=-1;rest=.54;struck=near(x,y,X,Yc)<=R0
    if(struck)h(74);else miss(abs(x-X)>R0?'Check the vertical sight first':'Adjust the height before releasing')
   }
  }
  let k=rest?1:flight,J=112+(x-112)*k,K=238+(y-238)*k-41*sin(k*PI)
  let tailX=J-73,tailY=K+27+(rest?7*rest*sin(rest*36):0)
  l(tailX,tailY,J,K,I,7);l(tailX,tailY,J,K,W,3)
  l(tailX,tailY,tailX+13,tailY-5,R,11)
  poly('#f1af5d',tailX,tailY,tailX-17,tailY-5,tailX-10,tailY+3,tailX-12,tailY+12)
  poly(I,J+6,K-3,J-8,K-4,J-5,K+7)
  d(J,K,5,I);d(J,K,3,struck?A:Y)
  if(rest&&(rest=max(0,rest-D))===0&&struck){
   good(x,y,3);X=n===1?302:424;Yc=n===1?227:135
  }
 }
 tag(rest?struck?'On target!':'Miss':press>=0?'Set height':flight>=0?'Arrow away':'Hold to lock',118,39,188)
}
;break}
case 7:{
let dest=422,velocity=0,brush=300,last=null,swipe=0,rest=0,ok=false
let acceleration=61
const band=()=>E?54:38
x=84
tap=(X,T)=>{
 if(rest)return
 if(!u){u=1;velocity=n?144:155;acceleration=n?71:61;h(56);s('Swipe below the rink • land on the rings')}
 last=T>240?X:null
}
move=(X,T)=>{
 if(!u||rest)return
 if(T<233){last=null;return}
 X=clip(X,97,503)
 if(last!=null){
  const drag=min(77,abs(X-last))
  velocity=Math.sqrt(velocity**2+2*acceleration*drag*(n?.276:.33))
  swipe+=drag
  if(swipe>72){swipe=0;h(67,.072);f(min(570,x+43),213,A)}
 }
 brush=last=X
}
up=()=>{last=null}
F=D=>{
 pennants(73,545,12)
 stands(101);floor('#acdcf0',130)
 r(0,131,600,8,'#e8fff9')
 for(let j=0;j<3;j++)r(0,149+j*41,600,2,'#80bbd4')
 for(let j=0;j<30;j++)l(j*23,152+(j*21)%78,j*23+33,146+(j*21)%78,'#f6ffff8a',2)
 rings(dest,196,band()+5)
 r(0,194,600,4,'#fff7')
 if(u){
  let step=min(D,velocity/acceleration)
  x+=step*(velocity-.5*acceleration*step);velocity=max(0,velocity-acceleration*D)
  if(!velocity||x>618){
   ok=abs(x-dest)<=band();rest=.68;u=0
   if(ok){f(dest,191,W);h(75)}else miss(x<dest?'Short • add another sweep':'Too far • stop sweeping sooner')
  }
 }
 q=u?x+velocity**2/(2*acceleration):x
 if(u){
  for(let j=x;j<min(588,q);j+=15)d(j,196,3,I)
  d(min(q,583),196,12,I);d(min(q,583),196,7,E&&abs(q-dest)<=band()?A:Y)
 }
 const X=min(566,x+38)
 p(X,162,1.35,last!==null?'throw':'run',-1)
 l(X+3,121,X-12+11*sin(brush/12),191,I,6)
 r(X-26+11*sin(brush/12),185,33,10,B,4)
 r(x-25,200,50,6,'#517c98af')
 // A granite stone and a shadow reflected on the ice.
 oval(x,204,31,9,'#47739059')
 r(x-26,184,52,23,I,8);r(x-23,187,46,16,'#9b929d',7);r(x-21,188,42,6,'#e8ddc8',5)
 r(x-23,196,46,4,'#776c84')
 r(x-18,179,36,9,I,4);r(x-14,178,28,7,R,3)
 r(x-8,169,7,12,I);r(x-10,166,24,7,I,3);r(x-8,167,20,4,R)
 bar(300,299,479,78,'#3d5487')
 for(let j=0;j<29;j++)r(101+14*j,j%3?285:278,2,j%3?8:15,'#779aca')
 for(let side of [-1,1]){
  let X=300+177*side
  l(X,308,X-side*38,308,W,5)
  poly(W,X,298,X,318,X+19*side,308)
 }
 const handle=u?brush:300
 r(handle-33,299,66,19,'#6ff7e4',4);r(handle-11,268,22,34,I,4)
 for(let j=0;j<7;j++)r(handle-30+9*j,313,6,12,'#99ffee')
 lanternCount(525,55,n,2)
 tag(rest?(ok?'Right in!':x<dest?'Too short':'Too far'):u?E&&abs(q-dest)<=band()?'Let it slide':'Aim the dotted trail':'Tap to launch',300,50,239)
 if(rest&&(rest=max(0,rest-D))===0){
  if(ok){good(dest,196,2);dest=487;if(!done)s('One more • rougher ice, longer sweep')}
  x=84;last=null;brush=300;swipe=0
 }
}
;break}
case 8:{
let race=false,held=false,age=0,stumble=0,hitPost=false,passed=false,scroll=0
const tall=()=>n===1||n===3||n===4
const speed=()=>E?190+n*8:224+n*12
x=526;y=256
tap=()=>{
 if(!race){race=true;h(57);s('Jump before the hurdle • hold for red');return}
 if(!stumble&&!u){u=1;held=true;age=0;v=-318;h(62)}
}
up=()=>{held=false}
F=D=>{
 for(let j=0;j<5;j++){
  const X=568-((scroll*.42+j*160)%800)+68
  r(X,90,4,81,'#4d3358')
  poly(j%2===0?Y:A,X-31,109+5*sin(t*3+j),X+3,90,X+3,122)
 }
 stands(166);floor('#b54a45',228)
 for(let i of [235,280,316,347])r(0,i,600,4,W)
 for(let j=0;j<8;j++)r((j*97+790-scroll%776)%776-64,300,42,5,'#ffdba6')
 const height=tall()?84:35
 if(race&&!stumble){
  x-=D*speed();scroll+=D*speed()
  if(!u)for(let i=0;i<5;i++){
   const z=(t*2.2+i*.2)%1
   r(68-53*z,252-11*sin(z*PI),6-4*z,5-3*z,'#ffe6b3af')
  }
 }
 if(u){
  const rising=held?max(0,min(D,.245-age)):0
  y+=v*D+456*D*D-671*rising*(D-rising*.5)
  v+=D*912-671*rising;age+=D
  if(y>=256){u=0;y=256;held=false}
 }
 if(n===4&&!passed){
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)r(x+35+9*j,281+9*i,9,9,(i+j)%2?I:W)
 }
 r(x-8,256-height,15,height,I)
 r(x-4,256-height,6,height,'#efb157')
 r(x-23,254,46,6,I)
 r(x-25,251-height,50,16,I)
 r(x-22,254-height,44,10,tall()?R:W)
 for(let k=-1;k<=1;k++)r(x-2+k*14,254-height,6,10,tall()?W:R)
 if(x<110&&x>67&&y>256-height-2&&!hitPost){
  hitPost=true;stumble=.61;f(x,253-height,R)
  miss(tall()?'Hold through takeoff for extra height':'Jump a little before the hurdle')
 }
 if(x<=64&&!passed&&!stumble){
  passed=true;good(99,181,5)
 }
 if(stumble){
  stumble=max(0,stumble-D)
  if(!stumble){n=n>=2?2:0;race=false;x=526;u=0;y=256;hitPost=false;passed=false}
 }else if(x< -35){x=E?[550,447,541,492,577][n%5]:553-40*(n%3);passed=false}
 oval(89,259,28,5,'#49274277')
 p(89,y+(stumble?7*sin(stumble*14):0),1.61,stumble?'idle':u?'jump':race?'run':'idle')
 tag(!race?n?'Tap to resume':'Tap to run':stumble?'Stumbled':tall()?'Tall • hold':'Low • tap',300,42,206)
 for(let k=0;k<5;k++){
  let x=222+k*39
  d(x,332,12,I);d(x,332,8,k<n?A:k===n?Y:'#5f4457')
  if(k===1)r(x+17,322,4,21,W)
 }
}
;break}
case 9:{
x=300;y=26;a=158;q=300
let down=false,freeze=0
const width=()=>E?100:77
const offsets=[151,430,159,461,124,428]
const speed=()=>E?136+n*9:161+n*13
tap=X=>{q=clip(X,41,559);down=true;u=1}
move=X=>{if(down)q=clip(X,41,559)}
up=()=>{down=false}
F=D=>{
 r(0,0,600,360,grad(0,360,'#b7d5ff19','#dcedff6d','#e1ecffd0'))
 for(let j=0;j<6;j++){
  let Q=(j*72+t*131)%433-14
  for(let X of [21,579])at(X+round(5*sin(j*8+X)),round(Q),.8+rnd(j,X)*.38,()=>{
   r(-4,-14,9,17,'#653c56');r(-3,-10,3,10,'#efae7c')
   for(let z=0;z<3;z++)for(let h=0;h<6;h++){
    let b=3+h*(3-.4*z),v=-38-z*14+h*5
    r(-b-2,v,b*2+5,7,'#282440');r(-b,v,b*2+1,6,h<3?'#f0f6ff':z===1?'#367879':'#245865')
    r(-b,v,b*.8,4,h<3?'#fff9e3':'#86c6bd');r(2,v,b-1,4,h<3?'#c3d9fe':'#184866')
   }
   r(-2,-68,5,4,'#fffce6')
  })
 }
 const k=width()
 for(let j of [-1,1]){
  for(let i=0;i<8;i++){
   const age=((t*1.91+i/8)%1)
   const drift=clip(v*.086,-39,39)
   const X=x+15*j-drift*age*.68
   r(X,202+75*age,4,7,'#83beed74')
   r(X+j*(6+11*age),187+85*age,6,5,'#ffffffe0')
  }
 }
 if(u&&!freeze){
  const desired=clip((q-x)*10,-680,680)
  v+=clip(desired-v,-3800*D,3800*D)
  x=clip(x+v*D,41,559);y+=D*speed()
 }
 for(let j of [-1,1]){
  let X=a+j*k
  L(X,y,X,y-65,I)
  const tip=X+j*(32+4*sin(5*t))
  poly(I,X,y-69,tip,y-62,tip,y-35,X,y-41)
  poly(n%2?B:R,X,y-66,tip-j*2,y-59,tip-j*2,y-39,X,y-44)
  l(X+5*j,y-58,X+22*j,y-54,W,3)
  l(x+j*14,246,x+j*14-v*.032,318,B,7)
  for(let i=0;i<6;i++)d(x+j*(20+i*2),237-((t*92+i*13)%86),4,W)
 }
 r(a-k,y-8,2*k,8,'#17ae9799')
 for(let z=0;z<3;z++)r(a-19+17*z,y-13,5,18,W)
 oval(x,290,32,8,'#38619069')
 at(x,288,1,()=>p(0,0,1.4,'run',v>=0?1:-1),v*.00042)
 if(!u)tag(n?'Touch to resume':'Hold to ski',300,113,219)
 if(freeze){
  freeze=max(0,freeze-D)
  tag('Gate missed',300,112,180)
  if(!freeze){u=0;v=0;x=q=300;y=32;a=offsets[n];down=false}
 }else if(y>=273){
  if(abs(x-a)<k&&down){
   good(x,259,6)
   if(!done){a=offsets[n];y=16}
  }else{
   miss(down?'Stay between the posts':'Keep holding as you cross the gate')
   n-=n%2;freeze=.64
  }
 }
 for(let j=0;j<6;j++){
  const cx=190+j*44
  r(cx,334,31,12,I,4);r(cx+2,336,27,8,j<n?A:j===n?Y:'#6a6c8d')
 }
}
;break}
case 10:{
let started=false,phase=-1,used=false,progress=0,chain=0,stage=0,hint='',show=0,flashSide=-1
const goal=E?3:4
const duration=()=>E?[1.11,.76,1.07][stage]:[.82,.68,.77][stage]
const award=side=>{
 flashSide=side;show=.28;hint='Good push';chain++
 f(300+(side?122:-122),301,Y);h([57,60,64,69][chain-1],.21)
 if(chain===goal){
  good(186,121,3);chain=0;stage=min(n,2);hint='Over the hill!'
 }
 s('Hill '+(stage+1)+' of 3 • '+chain+' of '+goal+' clean pushes')
}
const slip=why=>{
 show=.36;flashSide=-1;hint=why
 chain=E?max(0,chain-1):0
 miss(why+' • match the dot with the notch')
}
tap=(X,T)=>{
 if(!started){started=true;phase=0;s('Wait for the gold notch • left foot first');return}
 if(used||T<219)return
 let side=+(X>=300)
 used=true
 if(side!==a){slip('Other foot');return}
 const diff=phase-.70
 if(abs(diff)>(E?.24:.17)){slip(diff<0?'Early':'Late');return}
 award(side)
}
F=D=>{
 if(started&&!done){
  phase+=D/duration()
  if(phase>=1){
   if(!used)slip('Missed beat')
   phase-=1;a=1-a;used=false
  }
 }
 show=max(0,show-D)
 const next=min(300,(n+chain/goal)*100)
 progress+=min(1,D*5)*(next-progress)
 let alt=j=>174-36*sin((progress-j*.17)*.036)
 // A few distinct roadside silhouettes. The distant hills move more slowly than the wheels.
 for(let j=0;j<8;j++){
  const x=652-(progress*1.82+j*96+16*sin(13*j))%768,base=alt(x)
  const height=32+round(22*sin(j*1.3)**2)
  if(j===0||j===4){
   r(x-4,base-height-21,8,height+23,'#553448')
   r(x-2,base-height-18,3,height+15,'#d39676')
   r(x-14,base-height-7,28,16,I,4)
   r(x-11,base-height-5,22,11,j===0?'#ec7561':'#d8ae6d',3)
   r(x-7,base-height-1,13,3,W)
  }else if(j%3===0){
   for(let k=0;k<4;k++){
    const X=x+(k-1.5)*9
    r(X-1,base-17-5*k,3,26+5*k,'#426955')
    d(X,base-17-5*k,6,'#d6685c');d(X,base-17-5*k,3,Y)
   }
  }else{
   const berries=j===1||j===5
   r(x-5,base-height,10,height+2,'#603448')
   r(x-2,base-height,4,height-3,'#ba7650')
   for(let k=0;k<3;k++){
    const xx=x+(k-1)*(berries?9:6),yy=base-height-(k===1?8:0)+round(4*sin(j+k))
    const w=berries?25:17,h=berries?22:29
    r(xx-w*.5,yy-h*.5,w,h,'#224150',7)
    r(xx-w*.5+2,yy-h*.5+2,w-4,h-6,berries?['#7b405b','#cb665f','#a84b57'][k]:['#275f55','#43885f','#2e745b'][k],6)
    r(xx-w*.5+4,yy-h*.5+3,8,4,berries?'#ffa86f':'#8ac86d')
   }
   if(berries)for(let k of [0,1,2,3])r(x-9+5*k,base-height+6-8*(k%2),3,3,'#ffcd65')
  }
 }
 for(let j=0;j<600;j+=5){
  let y=alt(j);r(j,y,6,360-y,'#35545b');r(j,y,6,13,'#dc9957');r(j,y,6,4,Y)
 }
 for(let j=0;j<7;j++){
  const X=600-(j*96+progress*3)%672
  if(X<240)continue
  r(X-4,alt(X)-37,8,40,'#533954');r(X-2,alt(X)-34,4,35,'#ffd397')
  r(X+2,alt(X)-35,17,12,R)
 }
 for(let j of [153,228]){
  const Yc=alt(j)-22
  d(j,Yc,25,I);d(j,Yc,20,'#f3c884');d(j,Yc,17,'#4e4467')
  for(let k=0;k<4;k++){
   const ang=k*PI/2+progress*.14
   l(j,Yc,j+16*cos(ang),Yc+16*sin(ang),'#bfd7d6',2)
  }
  L(j,Yc,188,alt(192)-41,R)
  L(j,Yc,191,alt(192)-16,'#ed6b79')
 }
 p(189,alt(188)-32,1.25,started?'run':'idle')
 const cx=189,cy=alt(cx)-19,phi=phase*PI+a*PI
 d(cx,cy,9,I);d(cx,cy,5,W)
 for(let side of [-1,1]){
  const left=cx+side*15*cos(phi),top=cy+side*15*sin(phi)
  l(cx,cy,left,top,I,4);r(left-6,top-3,12,6,'#fff4d9')
 }
 tag(!started?'Tap to ride':show>0?hint:'Hill '+min(3,n+1)+' / 3',300,35,206)
 for(let j=0;j<goal;j++){
  let X=300+(j-(goal-1)/2)*25
  d(X,73,9,I);d(X,73,6,j<chain?A:'#825c75')
 }
 for(let j=0;j<2;j++){
  let X=176+j*248,Yc=289+(flashSide===j?show*20:0)
  bar(X,Yc,223,102,j===a&&!used?'#4b4578':'#433452')
  w(j?'Right':'Left',X,Yc+18,26,W)
  let k=X-88
  r(k,Yc-21,176,5,'#b19894',2)
  r(k+176*(.70-(E?.24:.17)),Yc-27,352*(E?.24:.17),17,'#d49058',5)
  r(k+121,Yc-34,5,33,Y,3)
  if(started&&a===j&&!used)ball(k+phase*176,Yc-18,11,A)
  if(!started&&j===0)ball(k,Yc-18,11,A)
 }
}
;break}
case 11:{
const guards=[0,1,1,0,1,0,0,1]
let phase='ready',start=0,delay=0,attack=0,count=0,outcome=''
const response=()=>E?1.10:.80-.04*n
const window=()=>E?.37:.25
function challenge(){
 phase='attack';start=t;delay=(E?1.63:1.24)+.21*sin(2.83*count)-.043*n
 attack=guards[count++%guards.length]
 s('Watch the blade • '+n+' of 5')
}
function lost(why){
 miss(why);outcome=why;phase='recover';start=t
}
tap=(X,T)=>{
 if(phase==='ready'){challenge();return}
 if(phase==='recover'||T<239)return
 let side=X<200?0:X>=400?1:2
 if(phase==='attack'){
  if(side!==attack){lost('Wrong guard');return}
  if(t-start<delay-window()){lost('Guard too early');return}
  phase='reply';start=t;h(64);f(300,119,Y);s('Return as the ring meets gold')
 }else{
  if(side!==2){lost('Use Return');return}
  if(t-start<response()-window()*.82){lost('Returned early');return}
  good(396,156,5);phase='recover';start=t;outcome='Touch!'
 }
}
F=D=>{
 const elapsed=t-start
 if(phase==='recover'&&elapsed>.87)challenge()
 if(phase==='attack'&&t-start>delay+.19)lost('Guard too late')
 if(phase==='reply'&&t-start>response()+window()*.82)lost('Returned late')
 const riposte=phase==='reply',progress=phase==='attack'?clip((t-start)/delay,0,1):0
 const lunge=progress**3,returning=phase==='recover'&&outcome==='Touch!'?sin(min(.87,t-start)*3.61):0
 const left=173+69*returning,right=441-69*lunge+26*returning
 stands(126);floor('#737e99',220)
 r(0,222,600,10,'#e5c59a')
 p(left,221,1.86,riposte||returning?'throw':'idle')
 p(right,221,1.86,riposte?'idle':'throw',-1,true)
 const Yc=attack?197:107
 if(phase==='reply'&&elapsed<.25)streaks(285,158,-PI/2)
 if(phase==='recover'&&outcome==='Touch!'&&elapsed<.33)streaks(384,155,-.39)
 l(left+32,164,returning?391:298,riposte?Yc:168,I,8)
 l(left+32,164,returning?391:298,riposte?Yc:168,W,4)
 l(right-25,163,phase==='ready'?339:321-99*lunge,riposte?81:Yc,I,8)
 l(right-25,163,phase==='ready'?339:321-99*lunge,riposte?81:Yc,Y,4)
 if(phase==='attack'){
  r(200,67,200,9,I);r(203,69,194*progress,5,Y)
  if(progress>.4)d(321-99*lunge,Yc,8,R)
 }
 lanternCount(495,229,min(n,5),5)
 tag(phase==='ready'?'Tap to fence':phase==='recover'?outcome:riposte?'Return on gold':attack?'Low blade':'High blade',300,35,243)
 ;['High','Return','Low'].forEach((word,j)=>{
  const X=100+j*200
  bar(X,297,176,82,riposte&&j===1?'#885668':'#413c68')
  if(j===1&&riposte){
   const size=35+33*(1-(t-start)/response())
   for(let i=0;i<23;i++){
    const a=i*PI*2/23
    d(X+62*cos(a),297+32*sin(a),2,Y)
    d(X+size*62/35*cos(a),297+size*32/35*sin(a),2.7,A)
   }
  }
  w(word,X,297,j===1&&riposte?19:24,W)
 })
}
;break}
case 12:{
const walls=[
 [[70,295,0],[173,238,1],[70,154,2],[196,96,1],[292,213,1],[278,305,2],[321,77,0],[413,173,2],[413,295,1],[535,85,1],[529,219,2]],
 [[523,302,0],[428,224,1],[535,105,2],[407,74,1],[307,233,2],[255,315,0],[307,92,2],[184,164,1],[135,285,1],[63,75,1],[65,192,2]]
]
let holds=walls[0],maxGrip=E?4:3,climb=[[0,maxGrip]],start=[0,0],steps=0
x=holds[0][0];y=holds[0][1];a=maxGrip;s('Wall 1 of 2 • follow reachable holds')
const allowed=j=>!climb.some(([id])=>id===j)&&near(x,y,...holds[j])<=152&&holds[j][2]<=a
tap=(X,T)=>{
 if(u)return
 if(X>431&&T<54){
  if(climb.length<2){s('Base camp • choose a glowing hold');return}
  climb.pop();[z,a]=climb.at(-1);[x,y]=holds[z];h(54);s('Back one step • '+a+' grip'+(a===1?'':'s'));return
 }
 const j=holds.findIndex(([px,py])=>near(X,T,px,py)<44)
 if(j<0||j===z)return
 if(!allowed(j)){
  const [J,K,k]=holds[j]
  s(climb.some(([id])=>id===j)?'Use Undo to step back':near(x,y,J,K)>152?'Just out of reach':'Find a green hold or undo a step')
  return
 }
 const cost=holds[j][2]
 start=[x,y];z=j;u=.001;a=cost?a-cost:maxGrip
 h(66-cost*3)
}
F=D=>{
 r(0,0,600,360,'#2934514a')
 for(let j=0;j<24;j++){
  const X=j*133%600,T=j*79%360
  r(X-20,T-8,40,16,'#5c32452d',9)
  r(X-13,T-8,25,3,'#ffd99b3e')
 }
 if(u){
  u=min(1,u+D*3.29)
  const [J,K]=holds[z]
  x=start[0]+(J-start[0])*u;y=start[1]+(K-start[1])*u-18*sin(u*PI)
  if(u===1){
   u=0;f(x,y,W);climb.push([z,a])
   if(z===9){
    good(x,y,2)
    if(!done){holds=walls[1];[x,y]=holds[0];a=maxGrip;z=0;climb=[[0,maxGrip]]}
   }else s(holds.some((_,j)=>allowed(j))?'Wall '+(n+1)+' of 2 • '+a+(a===1?' grip':' grips')+' left':'No holds in reach • Undo to retrace')
  }
 }
 let prev=[n?556:36,362]
 for(const [id] of climb){
  const X=holds[id]
  l(prev[0],prev[1],X[0],X[1],I,8);l(prev[0],prev[1],X[0],X[1],Y,4)
  for(let k=.09;k<1;k+=.15)r(prev[0]+k*(X[0]-prev[0])-1,prev[1]+k*(X[1]-prev[1])-1,3,3,'#e77c50')
  prev=X
 }
 l(prev[0],prev[1],x,y-10,Y,4)
 for(let j=0;j<holds.length;j++){
  let [X,T,k]=holds[j],ok=!u&&allowed(j)
  if(ok)d(X,T,32+sin(t*5)*2,W)
  const used=climb.some(([id])=>id===j)
  // Three cuts of rock so the cost is readable without color.
  r(X-22,T-16,43,35,I,8);r(X-17,T-21,34,45,I,9)
  let col=used?'#6a6180':[A,'#8fcfff','#ffad51'][k]
  r(X-19,T-13,38,29,col,8);r(X-13,T-18,26,37,col,6)
  r(X-11,T-17,21,3,'#fff6da9f');r(X-17,T-11,4,7,'#fff7');r(X-9,T+15,19,4,'#42194154')
  if(j===9){
   l(X-6,T+10,X-6,T-14,I,3)
   poly(I,X-5,T-14,X+16,T-6,X-5,T+1)
  }else w(used?'·':String(k||'+'),X,T,25,I)
 }
 p(x,y+9,1.08,u?'jump':'idle')
 tag('Grip '+a+' / '+maxGrip,93,27,157);tag('Undo',516,27,135)
}
;break}
case 13:{
let cue=[156,223],obj=[313,116],choice=300,dragging=false,shot=0,phase='aim',pressedAt=0
const pockets=[[72,66],[528,66]]
const setup=()=>{
 cue=n?[443,219]:[156,223];obj=n?[335,145]:[313,116]
 phase='aim';choice=300;shot=0;dragging=false
}
const lineUp=()=>{
 // Normal impulse at the real contact point, with tangential motion left on the cue ball.
 const ax=obj[0]-cue[0],ay=obj[1]-cue[1],dist=H(ax,ay)
 const cut=(choice-300)/(E?264:227),lead=Math.sqrt(1-cut*cut)
 const nx=(lead*ax-cut*ay)/dist,ny=(lead*ay+cut*ax)/dist
 const X=obj[0]-34*nx,T=obj[1]-34*ny
 const len=H(X-cue[0],T-cue[1]),vx=(X-cue[0])/len,vy=(T-cue[1])/len
 const speed=552,amount=speed*(nx*vx+ny*vy)
 return {X,T,nx,ny,touch:len/speed,ax:nx*amount,ay:ny*amount,cx:speed*vx-nx*amount,cy:speed*vy-ny*amount}
}
let layout=lineUp()
tap=(X,T)=>{
 if(phase!=='aim')return
 if(T<260){s('Move the cut slider below the table');return}
 dragging=true;pressedAt=t;move(X,T)
}
move=(X,T)=>{if(dragging){choice=clip(X,103,497);layout=lineUp()}}
up=(X,T)=>{
 if(!dragging)return
 if(Number.isFinite(X))move(X,T)
 dragging=false
 if(t-pressedAt<.14){s('Hold the rail while you aim');return}
 shot=0;phase='break';h(57,.16)
}
F=D=>{
 bar(300,138,578,261,'#462237');r(18,15,564,245,'#ce7e52',13)
 r(27,24,546,226,'#105347',10);r(35,31,530,210,'#217967',10)
 for(let k=0;k<6;k++)r(43+k*86,34,43,204,'#2069564d')
 for(let X of [25,575])for(let T of [26,246]){
  r(X-9,T-10,18,20,'#431b30',6);r(X-6,T-7,12,14,'#e39744',4);r(X-4,T-5,6,4,Y)
 }
 for(let X=64;X<560;X+=60)r(X,250,28,4,'#ffcf8f6d')
 for(let X=147;X<=473;X+=51){d(X,20,3,Y);d(X,255,3,Y)}
 for(const [X,T] of pockets){
  d(X,T,E?36:30,Y);d(X,T,E?32:26,I);d(X,T-4,E?28:22,'#150f27')
  star(X,T,7+2*sin(t*4+X),'#e6ba64')
 }
 const {X,T,nx,ny,touch}=layout
 if(phase==='aim'){
  for(let k=1;k<11;k++)d(cue[0]+(X-cue[0])*k/11,cue[1]+(T-cue[1])*k/11,3,W)
  d(X,T,17,'#d8f8ef70')
  for(let k=1;k<=(E?19:11);k++){
   const J=obj[0]+nx*k*14,K=obj[1]+ny*k*14
   if(J<31||J>570||K<34||K>246)break
   d(J,K,5,I);d(J,K,3,'#ff8799')
  }
  l(cue[0],cue[1],cue[0]+(cue[0]-X)*.29,cue[1]+(cue[1]-T)*.29,Y,7)
 }
 if(phase==='break'){
  shot+=D
  const a=clip(shot/touch,0,1)
  cue[0]=(n?443:156)*(1-a)+X*a;cue[1]=(n?219:223)*(1-a)+T*a
  if(a===1){h(68,.12);shot=0;phase='roll'}
 }
 if(phase==='roll'){
  shot+=D
  for(let k=0;k<3&&phase==='roll';k++){
   for(let [ball,vx,vy] of [[obj,'ax','ay'],[cue,'cx','cy']]){
    ball[0]+=layout[vx]*D/3;ball[1]+=layout[vy]*D/3
    layout[vx]*=1-.43*D;layout[vy]*=1-.43*D
    if(ball===obj&&pockets.some(p=>near(...ball,...p)<(E?34:25))){
     phase='score';shot=0;f(...obj,Y);h(77);break
    }
    if(ball[0]<51||ball[0]>549){ball[0]=clip(ball[0],51,549);layout[vx]*=-.75}
    if(ball[1]<48||ball[1]>224){ball[1]=clip(ball[1],48,224);layout[vy]*=-.75}
   }
  }
  if(shot>1.31){
   miss('Try a different angle • drag along the rail');setup();layout=lineUp()
  }
 }
 if(phase!=='score'){
  oval(obj[0]+4,obj[1]+12,17,7,'#0d19287b')
  ball(...obj,17,R)
  at(obj[0],obj[1],1,()=>{
   r(-15,-4,30,8,W);d(0,0,8,W);w(n?'11':'9',0,0,11,I)
  },phase==='roll'?shot*4:0)
 }
 else if((shot+=D)>.31){
  good(...obj,2);setup();layout=lineUp()
 }
 oval(cue[0]+4,cue[1]+12,16,7,'#0d19287b')
 ball(...cue,17,W);d(...cue,4,'#dfb590')
 bar(300,310,557,74,'#41284b')
 r(100,300,400,7,'#a57474')
 for(let j=0;j<21;j++)r(99+j*20,294,2,j===10?25:15,'#efca86')
 ball(choice,304,15,Y)
 w('Cut',60,305,20,W);w(min(2,n+1)+' / 2',541,305,20,W)
 w(dragging?'Release to shoot':'Slide to aim',300,332,17,W)
}
;break}
case 14:{
let elapsed=0,held=false,rest=0,ok=false,tip='',turn=0
const pace=()=>[.70,.93,1.14][n]*(E?.87:1)
const needed=()=>n===2?2:1
const slack=()=>E?.227:.135
const length=()=>[1.94,1.68,2.31][n]*(E?1.14:1)
tap=()=>{
 if(u||rest)return
 u=1;a=0;turn=0;elapsed=0;held=true;h(62);s('Release upright • '+needed()+(needed()===2?' turns':' turn'))
}
up=()=>{if(held){held=false;h(58,.13)}}
F=D=>{
 stands(184);floor('#536c78',285)
 for(let X of [118,471]){
  r(X,279,14,28,I);r(X+2,281,10,24,'#86cacc')
  for(let j=0;j<3;j++)r(X+2,284+7*j,10,3,'#33687c')
 }
 r(117,265,24,15,I);r(459,265,24,15,I)
 const wave=rest?13*sin(rest*21):u?4*sin(t*13):6*sin(t*6)
 l(105,266,300,266+wave,I,20);l(300,266+wave,495,266,I,20)
 l(105,266,300,266+wave,A,12);l(300,266+wave,495,266,A,12)
 if(u){
  elapsed+=D
  if(held)a+=D*pace()
  turn+=(a-turn)*(1-Math.exp(-D*14))
  if(elapsed>=length()){
   ok=!held&&abs(a-needed())<=slack()
   tip=ok?'Stuck it!':a>needed()?'Release sooner':'Hold longer'
   if(!ok)miss(tip)
   else h(75,.21)
   u=0;rest=.59;held=false
  }
 }
 const path=u?clip(elapsed/length(),0,1):0
 y=256-168*4*path*(1-path)+(u?0:wave)
 oval(300,269+wave,39-23*sin(path*PI),5,'#224a5e8c')
 if(u){
  for(let j=1;j<=6;j++)d(300-16*sin(a*2*PI-j*.22),y-35+21*cos(a*2*PI-j*.22),7-j,'#ffebb7a1')
 }
 const landing=rest&&ok?clip(rest/.55,0,1):1
 const angle=rest&&ok?(turn-needed())*landing:turn
 at(300,y-33,1,()=>p(0,33,1.42,u?'jump':rest&&ok?'cheer':'idle'),2*angle*PI)
 const unit=326/needed()
 bar(300,328,469,43,I)
 r(89+unit*(needed()-slack()),315,2*unit*slack(),25,Y,4)
 for(let j=0;j<needed();j++)r(88+j*unit,316,3,23,'#fffc')
 const cursor=89+min(428,a*unit)
 d(cursor,328,12,R);d(cursor,328,9,W)
 tag(rest?tip:needed()===2?'Double flip':'Single flip',111,36,183)
 lanternCount(510,34,n,3)
 if(rest&&ok){
  for(let j=0;j<6;j++)star(300+74*cos(j*PI/3),216+37*sin(j*PI/3),7,Y)
 }
 if(rest&&(rest=max(0,rest-D))===0){
  turn=a=0;if(ok)good(300,258,3)
 }
}
;break}
case 15:{
let phase='serve',cool=0,chain=0,wait=0
const depth=()=>E?141:172
x=250;y=161
const volley=()=>{
 b=-min(461,259+y*.59)
 a=[-131,189,-151,208,-190,138][chain]
 if(x<142)a=abs(a)
 if(x>437)a=-abs(a)
 phase='flying';h(63)
}
tap=(X,T)=>{
 if(wait||cool>0)return
 const hit=near(X,T,x,y)<(E?87:64)
 if(phase==='serve'){
  if(hit){volley();s('Watch it fall • tap in the gold band')}
  return
 }
 if(!hit||b<=0)return
 if(y<depth()){cool=E?.12:.28;s('Too soon • wait for gold');h(48,.12);return}
 if(y>272)return
 chain++;volley();good(x,y,E?3:5)
}
F=D=>{
 floor('#e3b571',320);r(0,215,600,105,'#2b94baaa')
 for(let j=0;j<20;j++)r(j*35-12+24*sin(t*2+j),245+25*sin(j),25,4,'#ffffff8e',2)
 L(0,316,600,316)
 r(0,depth(),600,272-depth(),'#ffe08845')
 for(let Yc of [depth(),272])for(let j=0;j<20;j++)r(j*30,Yc,18,4,Y)
 cool=max(0,cool-D)
 if(phase==='flying'){
  y+=D*b+D*D*238;b+=D*476;x+=D*a
  if(x<51||x>549){a=-a;x=clip(x,51,549)}
  if(y<29){b=15;y=29}
  if(y>307){phase='drop';wait=.56;miss('Dropped • tap the ball to serve');n=0;chain=0}
 }
 if(wait&&(wait=max(0,wait-D))===0){phase='serve';x=250;y=161;a=b=0;trail.length=0}
 for(let j=0;j<16;j++){
  const px=(j*313+13)%600
  r(px,328+(j*17)%29,4,3,'#be7a4d')
 }
 oval(x,321,24+min(1,y/272)*12,6,'#ad654879')
 p(clip(x-39,30,550),317,1.54,b<0?'throw':'idle')
 if(phase==='flying')glow(x,y,12,Y)
 const hot=b>0&&y>=depth()&&y<=272
 if(hot||phase==='serve')d(x,y,47+sin(t*7)*4,'#fff5')
 if(hot&&g.look)d(x,y,34,Y)
 if(!studioPaint(g.c,g.look,x,y,61,g.look?.key==='balloon'?.13*sin(t*2):t*2)){
 ball(x,y,28,hot?Y:W)
 at(x,y,1,()=>{
  for(let k=0;k<3;k++)at(0,0,1,()=>{
   const ink=[B,R,'#54b0bc'][k]
   l(0,0,14,-2,ink,6);l(14,-2,24,-11,ink,5)
   l(6,8,19,6,ink,4);l(19,6,26,2,ink,4)
  },k*2*PI/3)
 },t*3)}
 if(phase==='serve')tag(g.look?.key==='balloon'?'Tap the balloon':'Tap the ball')
 if(phase==='drop')tag('Dropped!')
 lanternCount(500,334,n,E?3:5)
}
;break}
case 16:{
let running=false,held=false,stamina=1,clock=0,turn=0,tired=false
x=366
const period=()=>[2.35,1.42,1.97,2.74,2.52][turn%5]
const split=()=>[.55,.63,.57,.53,.59][turn%5]
tap=()=>{running=held=true;h(57)}
up=()=>{if(held){h(53,.09);held=false}}
F=D=>{
 if(running){
  clock+=D
  if(clock>=period()){clock-=period();turn++;h(65,.11)}
 }
 const frac=clock/period(),brace=frac>split(),effort=held&&!tired
 if(held){
  stamina=max(0,stamina-D*(brace?.75:.52))
  if(stamina===0&&!tired){tired=true;miss('Let go to recover')}
 }else{
  stamina=min(1,stamina+D*1.10)
  if(stamina>.35)tired=false
 }
 if(running){
  // Let the opposing team plant their feet before the heavy counter-pull.
  // The boundary is visible in advance, and a short reaction delay is safe.
  const bracing=clock-period()*split()<.18
  const opponent=brace&&held?(bracing?22:168):13
  x=clip(x+D*(opponent-(effort?(brace?11:E?81:63):0)),210,378)
 }
 stands(171);floor('#4b7e4b',260)
 for(let j=0;j<35;j++)r((j*41)%600,268+j*47%91,8,5,'#95bb64')
 r(207,144,13,146,I,5);r(210,147,7,141,Y)
 poly(Y,213,145,171,157,213,170)
 for(let j of [-1,1]){
  let X=x+142*j,act=j<0?effort:brace
  const shift=act?9+3*sin(t*14):0
  p(X+j*58,260,1.52,act?'run':'idle',-j,j<0)
  p(X+j*shift,263,1.85,act?'throw':'idle',-j,j>0)
  if(act)for(let k=0;k<4;k++){
   const age=(t*2+k*.25)%1
   d(X+j*(38+21*age),258-13*sin(PI*age),6*(1-age),'#ffe5abbf')
  }
 }
 const bend=3*sin(t*(effort?19:4))
 for(let j=0;j<37;j++){
  const X=x-185+j*10,Yc=201+bend*cos(j*.32)
  r(X,Yc-8,12,15,I);r(X,Yc-5,12,9,j%2?'#f2bb70':'#bd784d')
 }
 poly('#6d243e',x-14,189,x+14,189,x+16,251,x,239,x-16,251)
 r(x-11,181,22,61,R,6);r(x-6,185,5,48,'#ffd3a6')
 bar(300,84,351,34,I)
 const span=336*split()
 r(132,74,span,20,'#319c80',5);r(132+span,74,336-span,20,'#a34a63',5)
 r(130+span,71,4,26,W)
 d(132+336*frac,84,12,I);d(132+336*frac,84,9,Y)
 tag(!running?'Hold to pull':tired?'Let go':brace?'Rest':'Pull!',300,36,207)
 bar(300,314,341,38,I)
 r(139,304,322*stamina,20,stamina>.26?B:R,9)
 if(x<=216&&!done)good(211,166,1)
}
;break}
}
return {draw(T,D){t=T;if(!done){r(0,0,600,360,"#1d133933");F(D||0)}if(flash>0){flash-=D||0}},tap(X,T){if(!done)tap(X,T)},move(X,T){if(!done)move(X,T)},up(X,T){if(!done)up(X,T)}}
}}))
})();

;family=1;
;(()=>{
const {abs:A,sin:S,cos:C,hypot:H,min:M,max:X,round:R,PI}=Math,
ink='#262943',cream='#fff4d5',sun='#ffcf52',mint='#6feaca',red='#fc7968',lake='#165575',
B=(a,l,h)=>X(l,M(h,a)),each=(n,f)=>{for(let i=0;i<n;i++)f(i)},
trip=(title,icon,tags,example,story,ending,goal,make)=>add({title,icon,tags,example,story,ending,goal,build(g){
let n=0,done=false,hint='',fade=0
const {rect:r,dot:d,line:l,text:w,pilot:p,fx,tone:play,say:message,easy:e}=g,
tone=i=>{play(i);if(i<50){fade=.78;hint='Try that move again'}},q=s=>{if(!done)message(fade>0?hint:s)},
hit=(x,y,z)=>{if(!done){fade=0;fx(x,y,sun);tone(69+n*2%10);if(++n>=z){done=true;message('Journey complete!');g.win()}}},
badge=(x,y,s,a=ink)=>{r(x-34,y-25,68,50,a,15);w(String(s),x,y,25,cream)},
wave=(y,t)=>{
 r(0,y,600,360-y,grad(y,360,'#67dbd9','#348fa5','#17618c','#183e67'))
 for(let i=0;i<5;i++){let h=y+28+i*54
  for(let j=0;j<50;j++)r(12*j,h+R(6*S(j*.28+i+t*.74)),12,50,'#4dd4c822')
 }
 each(94,i=>{
  let a=i/94,v=y+8+R(a*(351-y)+2*S(i+t*2)),u=(79*i+t*(5+17*a))%666-50
  let col=i%5===0?'#fff2beac':'#a7fff469'
  r(u,v,9+i%27,2,col);if(i%3===1)r(u+5,v+4,9,2,'#83ead18c')
 })
 for(let x=0;x<600;x+=6){let a=y+R(2*S(x/17+t));r(x,a-3,6,5,cream);r(x,a+2,6,3,'#b2f1d6')}
},
flag=(x,y)=>{l(x,y,x,y-45,cream,4);r(x,y-45,28,18,red,3);w('♥',x+14,y-36,16)},
a=make({look:g.look,canvas:g.c,r,d,l,w,p,fx,tone,q,e,hit,badge,wave,flag,N:()=>n,retry:()=>{n=X(0,n-1)}})
return {draw:(t,b)=>{if(!done){fade-=b;a.draw(t,b)}},tap:(...v)=>!done&&a.tap(...v),move:(...v)=>!done&&a.move?.(...v),up:(...v)=>!done&&a.up?.(...v)}
}})
trip('Cloud Post','📬','flight parcels sky jumping gift airport',
'You had written “Open above the clouds” on the blue envelope in my backpack. Halfway to Seattle I tore it open and found a pencil drawing of the two of us in row nineteen, already asleep.',
'A letter waits at the top of the floating islands.','The postbox rattles and a paper plane flies home.',
'Tap the next cloud to jump there. Lead its drift so you land on it. Go up for the letter and come back down.',
({N,r,p,w,d,hit,q,flag,e,tone})=>{
let f=0,t=0,x=52,y=304,splash=0
let pos=(i,T=t)=>52+81*i+(i&&i!==6?S(T*2+i)*32:0)
return{tap(px,py){
 if(f||splash>0)return
 let a=N()<6?N():12-N(),k=N()<6?1:-1
 if(H((px-pos(a+k))*.65,py-(304-38*(a+k)))>50){tone(46);splash=.31;return}
 f=.62;x=pos(a);tone(62)
},draw(T,b){
splash=X(0,splash-b)
let n=N(),a=e?44:29,k=n<6?1:-1,J=n<6?n:12-n
t+=b
if(f){f=X(0,f-b);if(!f){if(A(x+k*81-pos(J+k))<a){y-=38*k;hit(pos(J+k),y,12)}else {tone(47);splash=.5}n=N();J=n<6?n:12-n;k=n<6?1:-1}}
each(7,i=>{let u=pos(i),v=304-i*38;r(u-26,v,52,25,ink,9);each(6,h=>{r(u-21+7*h,v+12,6,11+7*S(h*7+i+t*2),'#765464',2);d(u-26+10*h,v+4,7,cream)});r(u-30,v,60,11,(n<6?i<=J:i>=J)?mint:cream,5);if(i===6&&n<6)w('✉️',u,v-28+S(t*3)*4,33);if(i===0&&n>=6)flag(u,v)})
let h=f?1-f/.62:0,u=f?x:pos(J),ok=A(u+k*81-pos(J+k,t+.62))<a
if(!f)each(10,i=>d(u+k*i*8,y-k*i*3.8-38*S(i*.314),3,e&&ok?mint:cream))
let xp=u+k*81*h,Y=y-h*38*k-38*S(PI*h);p(xp,Y,1,f?'jump':'idle',k);if(n>=6)w('✉️',xp+16,Y-11,20)
let next=J+k
if(next>=0&&next<=6){let top=304-38*next;d(pos(next),top-14,10+2*S(t*6),ink);w('↓',pos(next),top-14,16,sun)}
if(splash>0)w('☁',xp,Y-45,28,cream)
q((n<6?'Collect':'Deliver')+' '+n+'/12  ·  '+(f?'Airborne':'Aim for the marked cloud'))
}}
})
trip('Station Keys','🔑','lost train station metro maze keys city',
'At the station we checked every pocket twice. Then the lady selling oranges shouted down the steps and waved your key ring at us. We bought six oranges and ate them all before the next train.',
'The station is locked and our keys are on opposite platforms.','The first train whistles just as both locks turn.',
'Tap a lit dot to walk down an open passage. Get both keys, then head for the exit flag.',
({N,r,d,p,w,flag,hit,q})=>{
let i=0,x=176,y=56,K=[4,20],path=[0,1,2,4,7,8,9,10,11,12,14,15,17,19,20,21,22,23,24],X=i=>176+62*(i%5),Y=i=>56+62*Math.floor(i/5),
ok=k=>path.includes(k)&&H(X(i)-X(k),Y(i)-Y(k))===62
return{tap(a,b){let k=path.find(k=>ok(k)&&H(X(k)-a,Y(k)-b)<40);if(k==null)return;i=k;if(K.includes(i)){K=K.filter(v=>v!==i);hit(a,b,3)}else if(!K.length&&i===24)hit(a,b,3)},draw(t,b){
r(137,17,326,326,ink,22);each(12,j=>d(454,35+26*j,3,S(t*3+j*.5)>.5?sun:lake))
for(let k of path){let u=X(k),v=Y(k);r(u-29,v-29,58,58,ok(k)?mint:lake,9);if(ok(k))d(u,v,6,ink);if(K.includes(k))w('🔑',u,v+3*S(4*t),31)}
flag(416,320)
x+=(X(i)-x)*b*15;y+=(Y(i)-y)*b*15;p(x,y+20,.9,H(X(i)-x,Y(i)-y)>2?'run':'idle');for(let a of [0,1]){r(45,133+67*a,60,54,ink,12);w(a<2-K.length?'🔑':'🔒',75,160+67*a,30)}
q((2-K.length)+'/2 keys · '+(K.length?'Follow the mint tiles':'Find the flag'))
}}
})
trip('Cab After Midnight','🚕','taxi drive car road ride late downtown parking',
'When the taxi dropped us at the wrong number on Birch Street you made a show of inspecting the porch. “Nice place we have here,” you said. I would have walked another mile in those terrible shoes with you.',
'Six passengers need a ride before the last streetlights go out.','Our cab pulls up beside the only lit porch.',
'Tap where you want to coast or drag to aim. Steer around the red posts to reach all six fares.',
({look,canvas,N,r,d,p,w,hit,q,badge,e})=>{
let x=83,y=260,u=0,v=0,a,b,T=[[495,251],[94,90],[510,90],[72,258],[283,104],[496,250]],s=0,O=[[277,182],[416,114],[411,260]]
return{tap(i,j){a=i;b=j},move(i,j){a=i;b=j},up(i=a,j=b){if(a!=null){u=2*(i-x);v=2*(j-y);a=b=null}},draw(t,h){
r(18,42,564,288,ink,27)
if(look){
 const twilight=look.key==='camper'||look.key==='jeep'
 r(22,46,556,280,twilight?'#244551':'#39334f',23)
 for(let i=0;i<8;i++)for(let j=0;j<4;j++){
  const a=36+i*67,b=57+j*65
  r(a,b,55,54,twilight?'#20404a':'#2a2848',7)
  for(let f=0;f<4;f++){
   let x=a+5+f%2*24,y=b+4+(f>>1)*24
   if(twilight){
    d(x+10,y+11,9,'#1e5858');d(x+8,y+8,5,'#3a7462')
   }else{
    r(x,y,20,21,'#493b5f',3);r(x,y+2,20,16,'#393452')
    for(let z=0;z<3;z++)r(x+3+z*5,y+4,3,4,(i*7+f+j+z)%6?'#905573':'#ffa35a')
   }
  }
 }
 for(let i=0;i<6;i++){const [a,b]=T[i];if(i<N()){d(a,b,10,mint);d(a,b,6,ink)}}
}
else each(10,i=>r(45+54*i,182,26,4,cream))
const friction=Math.exp(-2*h);x+=u*(1-friction)/2;y+=v*(1-friction)/2;u*=friction;v*=friction
if(x<54||x>546)u*=-.68;if(y<76||y>298)v*=-.68
x=B(x,54,546);y=B(y,76,298)
if(!e)O.slice(0,N()>0?N()>2?3:1:0).forEach(([i,j])=>{
let h=t*4+i,z=H(x-i,y-j)||1;r(i-24,j-7,48,16,ink,7);d(i,j,21,cream);d(i,j,16,red);d(i,j,6,S(h)>0?sun:red)
if(z<44){let a=(x-i)/z,b=(y-j)/z;x=i+45*a;y=j+45*b;let j0=1.55*M(0,u*a+v*b);u-=a*j0;v-=b*j0}
})
let [m,n]=T[N()];for(let j=0;j<6;j++){d(227+j*30,24,9,ink);d(227+j*30,24,6,N()>j?sun:lake)}
d(m,n,38+3*S(6*t),mint);badge(m,n,N()+1+'')
if(look){
 canvas.save();canvas.translate(x,y);canvas.scale(u<0?-1:1,1)
 poly('#ffea9e38',24,0,51,-11,51,10,24,6)
 studioPaint(canvas,look,0,-6,72,.035*S(t*3))
 canvas.restore()
}else{r(x-18,y-31,36,28,lake,8);p(x,y,.7);r(x-31,y-11,62,25,sun,8);d(x-18,y+12,8,lake);d(x+18,y+12,8,lake);d(x-18,y+12,4,cream);d(x+18,y+12,4,cream);for(let j=0;j<5;j++)r(x-18+j*8,y-5,6,6,j%2?cream:ink)
}
s+=h*H(u,v);each(3,i=>d(x-21-i*10,y+4+S(t*9+i)*3,2+(s%2),cream));if(a!=null)each(11,i=>d(x+(a-x)*i/10,y+(b-y)*i/10,4,sun))
q(N()+'/6 stops · Release toward the mint circle')
if(H(m-x,n-y)<(e?56:40)){u=v=0;hit(m,n,6)}
}}
})
trip('Tacking Home','⛵','lake sailboat sailing ocean wind sail summer boat',
'The wind died in the middle of the lake. You put your sweater over my knees and fished half a peach out of your pocket. For the next hour our boat went nowhere and neither of us minded.',
'The tide is carrying our little sailboat sideways.','One last turn takes us into the quiet harbor.',
'Tap to turn up or down. Sail through four pairs of buoys. Turn early to allow for the current.',
({N,r,p,w,d,l,hit,q,wave,e,tone})=>{
let h=198,s=0,x=492,speed=0,tilt=0,miss=0
return{tap(){if(tilt>0)return;s=s?-s:-1;tilt=.17;tone(s<0?65:60)},draw(t,b){
wave(66,t);let y=[118,253,140,236][N()],span=e?53:36
tilt-=b;miss-=b
if(s){
 x-=b*(119+N()*12)
 speed+=(s*(91+N()*6)+S(t*2.7)*16-speed)*M(1,b*6.2)
 h=B(h+speed*b,81,309)
 if((h===81&&speed<0)||(h===309&&speed>0))speed=0
}
if(miss>0)each(7,i=>d(122+32*S(7*i+miss),h-25*S(i+.5)*miss*2,4,cream))
l(x,y-span,x,y+span,'#68eacc66',13)
for(let k of [-1,1]){let j=y+span*k;d(x,j,17,cream);d(x,j,12,k===1?red:mint)}
each(13,i=>r(83-i*7,h+5-i*s*.85+S(t*4+i)*3,5,3,cream))
r(69,h-3,101,8,cream,5);r(76,h+4,89,16,red,9);each(4,j=>d(91+j*19,h+10,4,ink));l(132,h,132,h-71,cream)
each(13,i=>r(135,h-68+i*4,2+i*2,4,s>0?sun:cream))
p(103,h,.84,'idle');r(132,h-71,26,9,red);each(5,j=>r(132+5*j,h-71+2*S(8*t+j),5,10,red));if(s)each(6,i=>d(188+i*17,h+(55+i*17)*s*.8,3,mint))
q((s?'Tap to turn':'Tap to leave port')+'  ·  '+N()+'/4 gates')
if(x<120){x=545;if(A(h-y)<span)hit(120,h,4);else{miss=.75;tone(46)}}
}}
})
trip('Paper Wings','🪁','kite soaring hang glider plane breeze windy hill flight',
'At the top of that hill we found the kite string in a knot the size of my fist. You sat right down in the wet grass to untangle it. I still have a photo of your green knees.',
'A gust has scattered our festival ribbons.','Four ribbons stream behind us all the way down the hill.',
'Hold to rise. Let go to glide down. Fly into the four spinning ribbons.',
({N,r,l,p,d,w,q,hit,e})=>{
let h=190,v=0,x=504,fly=false,on=false
return{tap(){fly=on=true},up(){on=false},draw(t,b){each(10,i=>{let x=640-(t*53+i*99)%720,y=76+251*S(i*.33);r(x,y,36,3,'#ffffff9c',2);r(x+13,y-6,36,3,'#ffffff6a',2)});
if(fly){x-=(e?99:129)*b;v=B(v+(on?-508:388)*b,-150,150);h=B(h+v*b,58,314);if(h===58||h===314)v=0}
let y=[108,266,171,235][N()]+12*S(2*t)
d(x,y,34,'#ffffff80');w('🎀',x,y,39+6*S(4*t))
each(19,i=>r(86-i*5,h+i*1.2+5*S(i*.6+5*t),6,6,i%5?red:sun))
l(77,h-26,119,h+10,cream);l(177,h-26,119,h+10,cream)
p(119,h+22,.86,'jump')
each(26,i=>r(68+i*4,h-32+.8*A(i-11),5,9,i%8<4?red:sun,2))
q(N()+'/4 ribbons · '+(on?'Climbing':'Hold to lift'))
if(H(x-120,y-h)<(e?64:48)){x=555;hit(120,h,4)}else if(x<-30)x=555
}}
})
trip('The Night Bus','🚌','bus traffic street road city travel commute running race',
'We had to run a block to catch the last bus. I made it through the doors and turned to see you still holding two paper cups, both full of hot chocolate. How did you do that?',
'Road crews are painting the lanes before dawn.','Our bus rolls in just before the bakery opens.',
'Tap a lane to move there. Pass seven roadworks through the open lane. A crash sends you back one stop.',
({look,canvas,N,r,l,p,d,w,q,hit,e,tone,retry})=>{
let lane=1,x=300,y=-40,go=0,wait=0,open=()=>[0,2,1,2,0,1,0][N()]
return{tap(a){if(wait>0||a<90||a>510)return;lane=B(Math.floor((a-90)/140),0,2);wait=.24;go=1},draw(t,b){
wait-=b
r(83,0,434,360,cream);r(87,0,426,360,ink);
if(look){
 for(let lane=0;lane<3;lane++){
  let l=95+140*lane
  r(l,0,127,360,lane===1?'#36334c':'#302d47')
  for(let i=0;i<12;i++){let j=(i*39+t*111)%455-36;r(l+(i*47+lane*23)%105,j,3,15,'#ffffff0c')}
 }
 for(let j=0;j<6;j++)for(let side of [-1,1]){
  const X=300+side*233,Y=(j*84+t*134)%504-66
  r(X-5,Y,10,35,ink);r(X-10,Y-5,20,22,ink,4);r(X-7,Y-2,14,15,sun);r(X-3,Y,5,9,cream)
  d(X,Y+6,22,'#ffee9833')
 }
}
for(let i of [78,516])each(9,j=>r(i,(j*46+t*134)%414-45,6,29,red));each(2,i=>each(6,j=>r(226+140*i,(j*71+y+700)%426-50,6,35,cream)))
y+=b*go*(e?98:108+10*N());x+=B(lane*140+160-x,-b*610,b*610)
each(3,i=>{let a=160+140*i
if(i===open()){l(a,0,a,210,'#6feaca33',44);r(a-58,y-15,116,30,lake,10);w('↓',a,y,26,mint)}
else{r(a-54,y-17,108,34,red,6);each(4,j=>l(a-42+25*j,y+11,a-28+25*j,y-11,cream,10));d(a,y-21,8,S(8*t)>0?sun:red)}})
if(!studioPaint(canvas,look,x,268,113,(x-160-lane*140)*.00051)){for(let i of [-1,1])r(x+43*i-6,238,12,58,ink,5);r(x-46,219,92,98,sun,14);r(x-40,226,80,62,lake,8);p(x,282,1,'idle')
for(let k of [-1,1]){d(x+28*k,302,8,cream);r(x+45*k-6,244,12,18,red,3)}r(x-12,300,24,3,ink)
}
q(N()+'/7  ·  Tap the open lane')
if(y>243){y=-36;if(A(x-160-140*open())<54&&lane===open())hit(x,242,7);else {retry();tone(47);go=0;wait=.36}}
}}
})
trip('Driftwood Ferry','🪵','river creek ferry logs hiking camping crossing woods bridge',
'Our boots were still dry when you declared that the log across the creek was perfectly safe. Exactly one sock made it across dry. We had to hang the other three from the side mirrors of your car.',
'Last night’s rain washed the footbridge downstream.','Two muddy bootprints appear on the other bank.',
'Tap where the next log will be when you land. Aim one row ahead. Fetch the tent, then return to shore.',
({N,r,l,d,p,q,w,hit,e,tone,wave})=>{
let t=0,j=0,x=300,k=0,goal=300,rings=0,missX=0,missY=0,span=e?95:72
const log=(i,when=t)=>i===4||i===0?300:300+172*S(when*(.73+i*.13)+i*2)
const row=n=>n<4?n:8-n,reach=()=>A(x-log(row(N()+1),t+.42))<219
return{tap(u,v){
 if(j||rings>0)return
 const next=row(N()+1)
 if(A(v-(323-66*next))>40||A(x-u)>236){tone(48);return}
 j=.42;k=x;goal=u;tone(66)
},draw(T,b){
t+=b;wave(56,t);r(0,312,600,48,'#438661');r(0,0,600,61,'#367e56')
let n=N(),a=row(n),dest=row(n+1),y=323-a*66
if(!j)x=log(a)
each(3,i=>{
 let u=log(i+1),v=257-i*66
 r(u-span-2,v+3,2*span+5,29,'#133e6288',12)
 r(u-span,v,2*span,25,'#5f3440',14);r(u-span+2,v+1,2*span-4,18,'#ae5535',12)
 r(u-span+4,v+1,2*span-9,6,i+1===dest?'#ffd96a':'#e89952',5)
 d(u+span-12,v+12,9,sun);d(u+span-12,v+12,5,'#b45739')
 each(4,h=>r(u-48+h*23,v+9+(h%2)*5,16,2,'#e89952'))
 for(const j of [-1,1])d(u+span*j,v+4*S(5*t+i+j)+9,3,cream)
})
each(6,i=>{let a=i<3?26:492,b=a+(i%3)*39;w('🌿',b,32+6*S(t+i),37)})
if(n<4){r(276,33,48,21,'#814535');poly('#ffbd4a',264,50,300,10,336,50);poly(ink,290,50,308,50,300,29)}
if(n===3||n===7)r(222,323-dest*66,156,8,sun,4)
if(!j)w(n<4?'↓':'↑',log(dest),323-dest*66-16,27,cream)
if(j){
 j=X(0,j-b);let f=1-j/.42;x=k+(goal-k)*f;y-=66*f*(n<4?1:-1)+27*S(f*PI)
 if(!j){
  if(A(goal-log(dest))<span-6)hit(x,y,8)
  else{rings=.51;missX=x;missY=y;tone(47)}
 }
}
if(rings>0){rings-=b;each(10,i=>d(missX+(1-rings)*37*C(i),missY+8*S(i)-14*S(6*rings),3,cream))}
p(x,y,1,j?'jump':'idle');if(n>=4)w('⛺',x+20,y-17,21)
q(n+'/8 · '+(j?'In the air':reach()?'Lead the gold log':'Wait for it to come closer'))
}}
})
trip('Pearl Diver','🤿','dive snorkeling swim pool scuba reef ocean beach underwater',
'You spent ten minutes trying to point out a tiny silver fish under the pier. Through the fog on my goggles I could only make out your hand, opening and closing like an excited little mouth.',
'Three pearls slipped out of the mermaid’s locket.','Our last bubble carries the locket back to the surface.',
'Touch and steer to gather three pearls. Swim up for air and return your treasure to the surface.',
({N,r,p,w,d,l,hit,q,wave,e})=>{
let x=300,y=81,a=x,v=y,o=1,back=0,K=[[62,282],[291,226],[535,290]]
function point(i,j){a=B(i,29,571);v=B(j,73,305)}
return{tap:point,move:point,draw(t,b){
wave(64,t);r(0,316,600,44,'#cf9359');each(6,i=>{let u=(143*i+t*23)%680-40,v=105+i*24+16*S(t*1.7+i);r(u-16,v-7,30,14,'#75cdd8',7);l(u-16,v,u-23,v-7,'#75cdd8',4);l(u-16,v,u-23,v+7,'#75cdd8',4);d(u+7,v-1,2,ink)});each(33,i=>d(18*i,325+11*C(i*6.6),3+i%6,i%3?cream:'#f7ad73'))
each(12,i=>{let h=307-i%4*9,j=i*52+8*S(i+3*t);l(i*52,323,j,h,mint,7);l(j,h+9,j-11,h,red,4);l(j,h+6,j+9,h-6,red,4)})
let h=back?73:v,u=M(1,161*b/X(.1,H(a-x,h-y)))
x+=(a-x)*u;y+=(h-y)*u
if(y<90){o=1;back=0}else if((o=X(0,o-b/(e?10:5)))===0)back=1
r(143,16,314,28,ink,12);r(149,21,302*o,18,o<.27?red:mint,8)
for(let [i,j] of K){d(i,j,28,'#ffdee488');d(i,j,16,cream);d(i-4,j-5,6,'white')}
each(N(),i=>{d(44+31*i,29,14,cream);d(41+31*i,25,5,'white')});each(5,i=>d(x+12+5*S(i+t*3),y-(18*i+t*45)%93,3+i/2,cream))
p(x,y+24,1,'jump');r(x-18,y-17,36,12,'#77d7ffad',6)
K=K.filter(([i,j])=>{if(H(i-x,j-y)>38)return true;hit(i,j,4)})
q(K.length?(back?'Surfacing for air':N()+'/3  ·  Swim to the pearls'):'Bring them up to the light!')
if(!K.length&&y<90)hit(x,y,4)
}}
})
trip('First Tracks','🎿','ski snow skiing winter mountain slalom vacation christmas',
'The first time we went skiing you stayed on the little slope with me all afternoon. Even the lift attendant knew our names. When I finally made one whole turn you fell over cheering.',
'Fresh snow has buried the trail to the lodge.','There are two thin tracks in the snow for the others to follow.',
'Tap each snow band to set a turn. Pass through all three stars and avoid rocks. Tap Ski for each of three runs.',
({N,r,p,w,d,l,hit,q,e,tone})=>{
let stops=[180,180,180],go=0,P=[[92,263,151],[267,126,223],[120,235,84]],Y=i=>116+90*i,
A0=()=>P[N()],ok=i=>A(stops[i]-A0()[i])<(e?69:49)
return{tap(x,y){if(go)return;if(x>449&&y>242){go=.001;tone(67)}
else if(x<440){let i=B(R((y-116)/90),0,2);stops[i]=B(x,43,389);tone(60+3*i)}},
draw(t,b){
r(17,20,399,326,'#d2ecf7ef',19)
let xs=[212,...stops],f=M(3,go),j=M(2,Math.floor(f))
each(3,i=>{let y=Y(i),x=A0()[i],u=stops[i],a=x<155?330:61
r(28,y-35,377,71,i%2?'#aedaf0':'#bde1ee',13)
l(xs[i],y-90,u,y,ok(i)?lake:'#9c5368',5)
w('🪨',a,y,45);d(x,y,27+3*S(t*4),cream);w('★',x,y,39,'#be650a')
for(let s of [-1,1]){let k=u+s*20;l(k,y-26,k,y+17,ink,4);r(k-9,y-26,18,13,ok(i)?mint:red)}
})
each(3,i=>w(i<N()?'🏅':'❄️',495,55+i*59,32))
r(439,249,146,84,ink,16);w(go?'Go!':'Ski',512,291,31,cream)
let x=xs[j]+(xs[j+1]-xs[j])*(f-j),y=42+90*f
l(x-16,y,x+16,y,sun,8);p(x,y,.8,go?'run':'idle')
q(go?'Skiing…':N()+'/3 runs · '+([0,1,2].every(ok)?'Ready to ski!':'Line up each star'))
if(go&&(go+=b*1.1)>3.1){go=0;if([0,1,2].every(ok)){stops=[180,180,180];hit(313,315,3)}else tone(48)}
}}
})
trip('Lift 17','🚡','hotel elevator cable car lift tower floors city',
'Room 1704 was right by the elevator. Every single ding made you sit up in bed and whisper “Room service?” even though we had only ordered one plate of fries and it had arrived an hour ago.',
'The hotel lift keeps getting called to the wrong floors.','Everyone is home and the night desk can rest.',
'Tap a floor to pick up a suitcase, then deliver it to the gold star. Carry one at a time.',
({N,r,p,w,d,l,hit,q,badge})=>{
let y=307,k=0,m=-1,T=[2,4,1],D=[3,0,2],Y=i=>307-65*i
return{tap(x,j){k=B(R((307-j)/65),0,4)},draw(t,b){
r(146,11,310,338,ink,12);for(let i of [119,481])each(9,j=>{let v=31+j*37;d(i,v,10,ink);d(i,v,5,j===(k*2)?mint:sun)})
each(5,i=>{let v=Y(i);r(162,v-26,275,56,lake,5);badge(199,v,i+1,i===k?'#138161':ink);if(T.includes(i))w('🧳',268,v+S(t*4+i)*3,34);if(m>=0&&D[m]===i)w('★',268,v,38,sun)})
l(377,8,377,y,cream)
y+=B(Y(k)-y,-b*146,b*146);r(317,y-31,112,65,sun,8);r(323,y-25,100,53,ink,6);p(351,y+24,.94)
if(m>=0)w('🧳',397,y,34)
if(y===Y(k)){if(m<0&&T.includes(k)){m=T.indexOf(k);T[m]=-1}
else if(m>=0&&D[m]===k){m=-1;hit(370,y,3)}}
q(N()+'/3  ·  '+(m<0?'Pick a suitcase':'Deliver to floor '+(D[m]+1)))
}}
})
trip('Midnight Express','🚂','railroad train rails station track railway travel conductor',
'The night train stopped in a town with no platform lights. You counted the windows glowing on the hill and picked out the one with a crooked chimney. We planned our whole kitchen before the train moved again.',
'The midnight express needs a conductor for five late stops.','Every carriage has a little light in its window.',
'Tap anywhere to cycle tracks. Line up with the lit platform before the engine reaches the fork.',
({N,r,p,w,d,l,hit,q,badge,e,tone})=>{
let x=44,i=0,a=0,on=0,Y=k=>82+k*100
return{tap(){if(x<290){on=1;i=(i+1)%3;tone(60+i*4)}},draw(t,b){
let k=[1,2,1,0,2][N()]
for(let j of [-1,0,1,2]){let h=j<0?18:290,v=j<0?290:503,y=j<0?182:Y(j)
each(10,i=>{let t=i/10,u=h+(v-h)*t,b=182+(y-182)*t;l(u,b-15,u,b+15,'#9c654d',10)});l(h,182,v,y,ink,24);l(h,182,v,y,j===i||j<0?mint:'#ac9a88',12)
if(j>=0)badge(520,y,j===k?'★':j+1,j===k?'#097669':ink)}
x+=b*on*(e?84:105+N()*8)
let y=182+100*(i-1)*X(0,x-290)/213
each(4,j=>d(x-j*11,y-44-j*11+S(t*7+j)*3,5+j,cream))
r(x-34,y-60,41,47,lake,7);r(x-39,y-62,50,7,sun,3);r(x+20,y-40,12,25,ink,3);p(x-12,y-9,.8);r(x-34,y-19,75,24,red,6);d(x-14,y+6,9,ink);d(x+24,y+6,9,ink)
q(N()+'/5 stations · '+(x<290?'Tap to switch tracks':'Approaching the station'))
if(x>490){x=44;on=0;if(k===i)hit(518,y,5);else tone(43)}
}}
})
trip('Rope Bridge','🧗','zipline cliff jungle adventure holiday travel rope swing woods camping',
'The rope bridge over the gorge had tiny gaps between the planks. You walked backward so I could keep looking at your face. I remember every bad joke you told on the way across.',
'The middle of the bridge is gone, but the ropes still swing.','The last plank settles beneath our shoes.',
'Tap to let go of the rope. Watch the dotted arc and land on four cliff ledges. You can swing as long as you like.',
({N,r,p,l,d,w,hit,e,q,tone,flag})=>{
let x=0,y=0,u=0,v=0,a=-PI/2,z=0,j=0,F=(h)=>[x+h*u,y+h*v+320*h*h]
return{tap(){if(!j&&x&&z<=0){j=1;tone(64)}},draw(t,b){
let k=[456,399,495,347][N()],span=e?85:58
r(k-span,274,span*2,86,'#974d41',8);r(k-span,267,span*2,20,mint,8);flag(k+20,267)
let rate=1.29+N()*.12,h=.93*S(a),m=210+190*S(h),n=34+190*C(h),speed=.93*C(a)*1.92*190
a+=b*rate;l(0,24,251,24,ink,22);each(12,i=>{let x=i*18+9,y=25+S(t+i)*6;l(x-5,y-5,x+6,y+6,'#5ca562',13);if(i%3)d(x,y+12,4,sun)});l(210,24,m,n-16,sun,7);d(m,n-16,9,ink)
if(z>0){p(x,267,1,'cheer');w('✦',x,181+S(10*t)*5,40,sun);z-=b;if(z<=0){a=-PI/2;x=0}return}
if(!j){
x=m;y=n+31;u=1.03*speed*C(h);v=-speed*S(h)
let f=(-v+Math.sqrt(v*v+1280*(267-y)))/640,ok=A(F(f)[0]-k)<span
each(15,i=>{let [a,b]=F(f*i/15);d(a,b,3.4,e&&ok?mint:cream)})
d(F(f)[0],266,8,e&&ok?mint:sun)
q(N()+'/4 · Aim your landing dot at the ledge')
}
else{
q('Flying!');x+=u*b;y+=v*b+320*b*b;v+=640*b
if(y>=267&&v>0){j=0;if(A(x-k)<span+15){z=.8;q('Safe landing');hit(k,266,4)}else{tone(47);a=-PI/2;x=0}}
}
p(x,y,.93,j?'jump':'throw')
}}
})
trip('Lunar Lullaby','🚀','space moon telescope landing rocket astronaut stars science',
'You brought a thermos of tea to the roof the night we tried to photograph the moon. Every picture was a white smudge, except the one where you turned the camera on me, freezing and happy.',
'The moon has three new landing pads for our little ship.','A tiny flag unfurls in the dust of the third crater.',
'Tap to descend. Hold to brake near the surface. Fuel is limited. Land three times with the speed gauge in the mint zone.',
({N,r,l,d,p,w,q,hit,e,tone})=>{
let h=76,v=0,go=false,on=false,x=219,fuel=1,crash=0,px=0
return{tap(){go=on=true},up(){on=false},draw(t,b){
let ok=e?78:58-N()*8
each(26,i=>d(22+i*23,65+72*(1+S(i*53)),1.7+S(t*2+i),cream));if(go){
 let steps=Math.max(1,Math.ceil(b*120))
 for(let i=0;i<steps&&h<294;i++){
  const dt=b/steps,braking=on&&fuel>0
  if(braking)fuel=X(0,fuel-dt/(e?2.5:1.77))
  let V=B(v+(braking?-148:87)*dt,braking?25:0,165)
  h+=(v+V)*.5*dt;v=V
 }
}
r(30,43,138,23,ink,9);r(34,47,130*fuel,15,fuel<.2?red:sun,6);w('FUEL',100,26,16,cream)
r(0,296,600,64,'#666690');each(10,i=>r(i*65-9,319+13*S(i*8),53,14,'#3b4164',7))
r(x-67,294,134,11,cream,4);for(let i of [-1,1]){d(x+59*i,288,6,S(4*t)>0?mint:ink);l(x+15*i,h-17,x+41*i,h,cream,6)}
r(478,76,43,176,ink,14);r(484,83,31,ok,mint,5);r(476,81+X(0,v),47,6,cream)
w(R(X(0,v))+' ↓',498,48,24,cream)
if(on&&fuel>0)each(6,i=>d(x,h-6+5*i+6*S(t*20+i),13-i*2,i<3?red:sun))
d(x,h-36,30,'#aad8f7af');d(x+18,h-49,6,cream);p(x,h-15,.92,'idle');r(x-33,h-22,66,15,cream,8)
crash=X(0,crash-b)
 if(crash>0)each(12,i=>d(px+S(i*8)*(1-crash)*56,291-58*S(crash*3.14)*(.45+.4*S(i)),crash*5,cream))
 q(N()+'/3 · '+(!go?(crash>0?'Too fast. Brake a little earlier.':'Tap to descend'):!fuel?'Empty tank':on?'Braking…':'Watch the speed gauge'))
if(h>=294){if(v<=ok){hit(x,294,3);x=N()===1?331:125}else{tone(46);crash=.98;px=x}
h=76;v=0;go=false;on=false;fuel=1}
}}
})
trip('Trolley Splice','🚋','railroad ride train tram trolley station city vacation passengers',
'The tram was so full that we stood back to back on the little turning platform. Each time it rounded a bend, you leaned over your shoulder and whispered the name of a street you had just invented.',
'The festival tram is missing half its carriages.','The last carriage clicks into place and the whole town climbs aboard.',
'Drag each marked carriage onto its matching moving outline. Couple two carriages per trip over three trips.',
({N,r,p,l,d,w,q,hit,tone,e})=>{
let k=-1,x=0,y=0,t=0,u=0,icons=['☀','♥','✦'],tag=i=>icons[(i+N())%3],colors=[red,lake,'#187760']
function car(i,a,b){r(a-59,b-39,118,76,ink,10);r(a-55,b-36,110,66,colors[i],8)
for(let j of [-1,1]){d(a+33*j,b+33,10,ink);d(a+33*j,b+33,4,sun);r(a+39*j-9,b-27,18,33,cream,4)}
w(icons[i],a,b-3,30,cream)}
return{tap(a,b){if(b>185){k=B(Math.floor(a/200),0,2);x=a;y=b;tone(63)}},
move(a,b){x=a;y=b},up(a=x,b=y){if(k<0)return
let j=k;k=-1
if(icons[j]===tag(0)&&H(a-u,b-102)<(e?106:76)){hit(u,102,6);if(!(N()%2))t=0}
else tone(48)},
draw(T,b){
t+=b;let m=N()%2,h=426+80*S(t*(.78+N()*.12));u=h-136*(m+1)
l(0,143,600,143,ink,13);each(17,i=>r((i*40+t*65)%680-38,151,24,10,ink))
l(u,110,h,110,ink,8);if(m)car((N()-1)%3,h-136,102)
r(h-63,80,116,55,red,11);r(h+13,58,26,28,ink,4);p(h-23,94,1.03)
for(let j of [-1,1]){d(h+34*j,133,15,ink);d(h+34*j,133,7,sun)}
each(4,i=>d(h+22-i*16,44-i*7+S(t*5+i)*4,4+i,cream))
r(u-63,58,126,88,mint,14);r(u-58,63,116,78,ink,11)
w(tag(0),u,102,32,mint)
each(3,i=>{let a=100+200*i;r(a-81,217,162,116,ink,18);if(i!==k)car(i,a,271)})
if(k>=0)car(k,x,y-18)
q((1+Math.floor(N()/2))+'/3 trips · Couple the '+['sun','heart','star'][N()%3])
}}
})
trip('Under the Boardwalk','🛹','skateboard skating pier boardwalk park beach seaside festival',
'The rental shop only had one skateboard left. You gave it to me and jogged the length of the boardwalk holding the back of my jacket. I felt fearless until I noticed you had let go.',
'The boardwalk is filling up with flags and beach toys.','We roll to a stop at the end of the pier.',
'Tap above the rail to jump over cones. Hold below it to duck under bunting. Clear six obstacles.',
({N,r,d,l,p,w,hit,q,tone,e})=>{
let j=0,k=0,x=560,go=0,miss=0
return{tap(i,y){go=1;if(y<181){k=0;if(!j){j=.96;tone(65)}}else k=1},up(){k=0},draw(t,b){
let low=[1,0,0,1,0,1][N()]
if(go)x-=b*(e?153:X(146,180+N()*14-miss*24))
j=X(0,j-b);let y=278-103*S(PI*j/.96)
r(0,192,600,102,'#287caa');each(26,i=>r((i*83+t*18)%667-45,203+i*17%81,24,3,'#87d2ed'));each(8,i=>{let u=(i*89+x)%712-51;r(u,172,11,123,'#935a42');r(u-4,163,19,14,cream,4)});l(0,182,600,182,'#513241',9);r(0,294,600,66,'#996340');each(13,i=>l((x+i*52)%656-35,296,(x+i*52)%656-43,357,cream))
l(0,182,600,182,'#ffffff99');r(16,95,140,38,ink,12);w('↑  Jump',86,115,23,cream)
r(16,310,140,38,ink,12);w('↓  Duck',86,329,23,cream)
if(low){each(7,i=>r(x-6-i*3,232+i*9,12+i*6,9,i===3?cream:red));r(x-31,289,62,6,ink)}
else {l(x,59,x,240,cream,7);each(6,i=>r(x-35+5*i,201+i*9,70-10*i,9,i%2?sun:red))}
p(148,y,k?.5:1.16,j?'jump':'idle')
r(104,y,88,9,sun,5)
for(let i of [-1,1])d(148+i*27,y+11,8,ink)
q(N()+'/6 · '+(!go?'Tap to roll':low?'Jump over the cone':'Hold low for the flag'))
if(x<149){x=574;if(low?y<229:k&&!j){miss=0;hit(148,y,6)}else{miss++;tone(46)}}
}}
})
trip('Lantern Patrol','🔦','camping hiking night forest trail campsite lantern torch dark park',
'Walking back from the camp showers, we tried turning off both flashlights for one whole minute. We lasted about six seconds. The first thing your beam landed on was my hand reaching for yours.',
'Our little campsite has lost its light.','A trail of lanterns leads back to the tent.',
'Drag the beam to find eight lost lanterns. Keep each in the light until it glows on its own.',
({N,r,p,d,w,l,hit,q,e})=>{
let x=137,y=136,K=[[480,90],[102,215],[334,165],[520,277]],F=[0,0,0,0],second=0
function aim(i,j){x=B(i,15,585);y=B(j,15,330)}
return{tap:aim,move:aim,draw(t,b){
r(0,0,600,360,grad(0,360,'#30173d75','#32275777','#27153073'))
if(second)each(4,i=>lamp(183+i*78,24+S(t+i)*3,.68,true))
const ax=288,ay=287,ang=Math.atan2(y-ay,x-ax),dx=-S(ang),dy=C(ang);
for(let j=0;j<4;j++){
 let f=54-j*12;poly('#fff9b423',ax+dx*5,ay+dy*5,x+dx*f,y+dy*f,x-dx*f,y-dy*f,ax-dx*5,ay-dy*5)
}
glow(x,y,88,'#fff3a1');
each(18,j=>{const f=j*PI/9+.31*t,u=x+56*C(f),v=y+56*S(f);r(u,v,3,3,j%2?'#ffe58c':'#fff8dd')});
let closest=600;if(N()===4&&!second){second=1;K=[[92,132],[233,256],[453,207],[322,63]];F.fill(0)}
K.forEach(([i,j],k)=>{
let f=F[k];if(f<1){i+=S(t*1.4+k)*(second?44:15);j+=C(t+k)*(second?20:13)}let h=H(i-x,j-y)
if(f<1){closest=M(closest,h);if(h<(e?71:56)){F[k]+=b*.92;if(F[k]>=1){K[k]=[i,j];hit(i,j,8)}}}
if(f||h<76){
 lamp(i,j,.83+.28*M(1,f),f>.45);
 if(f<1){r(i-26,j+24,52,8,'#623856',3);r(i-24,j+26,48*f,4,mint)}
}else {
 let a=i+6*S(t*4+k),b=j+5*C(t*3);glow(a,b,17,'#ffc844');pin(a,b,4+2*S(t*4+k),'#ffef80');r(a-1,b-1,3,3,'#fffbe2')
}
})
p(300,331,1.45,'throw',x<300?-1:1);at(ax,ay,1,()=>{r(-9,-6,24,12,'#321c42',3);r(-7,-4,19,8,'#56ae9d');r(8,-9,9,18,'#481e35');r(10,-7,7,14,'#ffca58');r(15,-6,2,12,'#fffbed')},ang)
q(N()+'/8 · '+(closest<60?'Hold steady':closest<132?'Getting warmer…':second?'Light the rest of the trail':'Follow the fireflies'))
}}
})
trip('Canal Keeper','🛶','canal boat gondola amsterdam venice honeymoon lock vacation water',
'Our guide let you turn the big wooden wheel that opened the canal gate. I could hear you laughing from the other side of the lock. At dinner you drew the whole mechanism on a napkin.',
'Three canal locks separate the ferry from the city lights.','The gates open onto a street of floating lights.',
'Hold + to raise the water or − to lower it. Match the dashed line and release to open each gate.',
({N,r,d,w,p,l,hit,q,tone,e})=>{
let y=235,k=0,h=0,x=178,f=0
return{tap(i){if(!f)k=i<300?-1:1},up(){k=0},draw(t,b){
let a=[115,233,158][N()],span=e?27:17
y=B(y+k*99*b,80,263);let ok=A(y-a)<span
for(let i of [0,1]){
let s=i?426:0,u=i?a:y;r(s,u,426,360-u,lake)
each(9,j=>{r(s+7+(j*48+17*t)%385,u+11+4*S(t*4+j),29,3,mint);r(s+7+(j*57+t*38)%427,u+j*15+20,43,3,'#287caa')})}
r(0,a-span,422,span*2,'#7af8e82f')
each(14,i=>r(i*30,a,18,4,ok?mint:cream))
h=ok&&!k?h+b:0
if(h>.39&&!f){f=1;tone(69)}
if(f){x+=b*199;if(x>675){x=69;h=0;f=0;hit(430,a,3)}}
let gate=X(0,258-X(0,x-178)*1.7);r(398,43,26,gate,ink,8);each(Math.floor(gate/24),i=>r(400,47+i*24,22,12,sun,2));d(411,44+gate,9,ok?mint:red)
p(x,y-9+S(t*3)*2,1.06,'idle')
r(x-30,y-65,59,7,red,5);for(let a of [-1,1])l(x+a*25,y-62,x+a*25,y-8,cream,5);r(x-62,y-8,124,16,red,8);r(x-49,y+8,98,9,sun,5)
for(let i of [-1,1]){let z=300+i*146;r(z-93,285,186,60,k===i?lake:ink,17);w(i<0?'+  Raise':'−  Lower',z,315,24,cream)}
q(N()+'/3 · '+(f?'Sailing through':ok?'Release now':y>a?'Raise the water':'Lower the water'))
}}
})
})();


;family=2;
;(function(){
const ink='#392039',wax='#ff8390',lemon='#ffdb74',foam='#fff4da',jade='#70e0bd',sky='#96dbfa',iris='#d5b0f8',pool='#4e466a',brass='#e59d65',shade='#161634e8',paint=[wax,sky,jade,lemon,iris],
A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sum=a=>a.reduce((i,v)=>i+Number(v),0),change=(s,i,v)=>s.slice(0,i)+v+s.slice(i+1),swap=(s,i,j)=>change(change(s,i,s[j]),j,s[i]),
near=(i,j,n)=>Math.abs(i%n-j%n)+Math.abs(Math.floor(i/n)-Math.floor(j/n))===1,xy=(i,w=3,d=99,x=217,y=180,h=d)=>[x+(i%w-(w-1)/2)*d,y+(Math.floor(i/w)-1)*h],pairs=(n,fn)=>A(n,i=>A(i,j=>fn(i,j))).flat().filter(Boolean),
bits=(s,i)=>change(s,i,1-s[i]),fix=t=>s=>[t.split('').findIndex((v,i)=>v!==s[i])];
function solve(s,next,ok){
 let q=[[s,null]],seen=new Set([s]);
 for(let i=0;i<q.length&&i<9500;i++){
  let [v,head]=q[i];
  for(let [action,n] of next(v))if(!seen.has(n)){
   let path=head||[].concat(action);
   if(ok(n))return path;
   seen.add(n);q.push([n,path])
  }
 }
 return []
}
let index=0;
function puzzle(title,icon,tags,example,story,ending,goal,initial,next,ok,board,suggest){
 let level=index++;
 add({title,icon,tags,example,story,ending,goal,build(g){
 let {rect:r,dot:d,line:l,text:write}=g,done=false,s=initial,sel=-1,h=[],undo=[],hits=[],age=1,last={},at={},pulse=1,bad=false,spot=[515,65];
 const hint=()=>suggest?suggest(s):solve(s,next,ok);
 function note(m){g.say(m)}
 function ping(){h=hint();sel=-1;if(!h.length){h=[-3];note('That path is blocked. Tap Undo.')}else note('Follow the gold ring.')}
 function hit(i,x,y,u=78,v=u){hits.push({i,x,y,u,v})}
 function motion(id,x,y){
  let [a,b]=last[id]||[x,y],f=(1-Math.min(1,age*4))**3;
  at[id]=[x,y];
  return [x+(a-x)*f,y+(b-y)*f-18*f*(1-f)*4]
 }
 // Each board sits inside a brass-bound picture frame beside a pilot's field notebook.
 const ruby='#913f47',edge='#733b45',paper='#ffe3b1',white='#fff9e8';
 let tick=0;
 const symbols={
  '🌽':['......kk......','.....kyyk.....','....kiyyok....','...kiyoyyok...','...kyoyoyok...','...kiyoyyok...','..kkyoyoyokk..','.kgkiyoyykGgk.','.kggkyoykGgGk.','.kGggkykGgGGk.','..kGggkggGGk..','...kGgggGGk...','....kkGGkk....','......kk......'],
  '🐔':['.....kk.kk.....','....krrkrrk....','...kkrrrrkk....','..kwwwwwwwk....','..kwkkwwwwk..kk','.kyokkwiiiwkkwk','kyyykwwwwwwwwik','.kkkrkwwiiwwik.','...krkwwwwwiik.','....kwwwwiiik..','.....kkkkkkk...','......o..o.....','.....oo.oo.....'],
  'bulb':['...kkk...','..kyyyk..','.kiwwyyk.','kiwyyyyok','kiyyyyyok','kyyyyyyok','.kyyyyok.','..koook..','..kkkkk..','..kwwsk..','..kkkkk..','...kkk...'],
  'back':['...k.......','..kk.......','.kkk.......','kkkkkkkkk..','.kkkkkkkkk.','..kk....kkk','...k.....kk','.........kk','........kk.','...kkkkkk..'],
  '✦':['...k...','...k...','..kkk..','kkkkkkk','..kkk..','...k...','...k...'],
  '↗':['...kkkk','.....kk','....k.k','...k..k','..k....','.k.....','k......'],
  '↘':['k......','.k.....','..k....','...k..k','....k.k','.....kk','...kkkk'],
  '✓':['.......k','......kk','.....kk.','k...kk..','kk.kk...','.kkk....','..k.....'],
  '▾':['kkkkkkk','.kkkkk.','..kkk..','...k...']
 };
 function w(a,x,y,z=24,b=foam){
  if(a==='★'||a==='✎')return pixelCharm(a==='★'?'⭐':'✏',x,y,z+8,tick);
  let arr=symbols[a];if(!arr)return write(a,x,y,z,b);
  const colors={k:b,g:'#abeb66',G:'#23866c',y:'#ffcf48',o:'#ec812f',w:white,i:'#ffe8b6',r:'#ff4145',s:sky};
  let unit=Math.max(1,Math.round(z/Math.max(arr.length,arr[0].length)));
  arr.forEach((row,j)=>[...row].forEach((p,i)=>{if(p!=='.')r(Math.round(x+unit*(i-row.length/2)),Math.round(y+unit*(j-arr.length/2)),unit,unit,colors[p])}))
 }
 function glint(x,y,q,b=white){
  x=Math.round(x);y=Math.round(y);q=Math.round(q);
  r(x-1,y-q,2,2*q,b);r(x-q,y-1,2*q,2,b);if(q>4)r(x-2,y-2,4,4,b)
 }
 function tile(x,y,u,v,b){
  let X=Math.round(x-u/2),Y=Math.round(y-v/2),dark=b===pool||b===ink;
  r(X,Y+3,u,v,'#2a183b99',10);
  r(X,Y,u,v,ink,10);r(X+2,Y+2,u-4,v-4,dark?'#352d52':b,9);
  r(X+2,Y+3,u-4,v-6,'#57203e59',8);r(X+2,Y+2,u-4,v-10,b,9);
  r(X+6,Y+2,u-12,3,dark?'#9a8bb3':'#fff8e5c2');
  r(X+2,Y+8,3,v-22,'#ffedca48');r(X+u-5,Y+8,3,v-21,'#47204230');
  r(X+8,Y+6,7,2,'#fff8e56e');r(X+u-13,Y+v-7,5,2,'#fff8e556')
 }
 function pad(i,x,y,label,color=pool,u=82,v=u,z=28){
  hit(i,x,y,u+6,v+6);
  const side=i<0,down=side&&pulse<.15&&spot[1]===y;
  if(down)y+=3;
  tile(x,y,u,v,color);
  if(side){
   w(i===-2?'bulb':'back',x-37,y-2,23,ink);
   if(i===-2){glint(x-50,y-11,3+Math.sin(tick*4));glint(x-25,y-14,3)}
  }
  if(level===15&&i>=0&&i<4)for(let j=0;j<7;j++)for(let h of [-1,1])r(x-26+j*8,y-2+h*31,4,2,'#6a314b7f');
  if(label!=='')w(''+label,x+(side?13:0),y-1,z,color===pool||color===ink?foam:ink)
 }
 function orb(i,x,y,a,color=sky,z=31){
  d(x,y+3,z,ink);d(x,y,z,ink);d(x,y,z-2,brass);d(x,y-2,z-3,foam);d(x,y-1,z-6,edge);d(x,y-1,z-8,color);
  glint(x-z*.62,y-z*.61,5);w(''+a,x,y,25,ink);hit(i,x,y,z*2+12)
 }
 function journal(t,bg){
  // Layered ivory pages, a folded corner and six copper rings.
  r(440,15,152,330,ink,15);r(443,16,146,325,ruby,13);r(445,17,142,319,brass,11);
  r(446,17,140,315,paper,9);r(446,15,140,311,white,9);r(448,21,136,304,'#ffebc8',9);
  for(let n=0;n<6;n++){
   let x=461+22*n;
   r(x-4,21,8,9,edge,4);r(x-3,8,7,19,ink,4);r(x-1,9,4,16,brass);r(x,10,2,9,foam)
  }
  for(let x=455;x<580;x+=9)for(let y of [111,148])r(x,y,5,2,'#d68d6a');
  for(let x=456;x<581;x+=10)r(x,310,5,2,'#ffd395');
  r(455,35,122,71,edge,8);r(457,37,118,67,'#9ddbf1',7);
  r(458,65,116,38,'#b4eff3');r(458,77,116,26,'#ffedc2');
  for(let x of [460,536]){
   let u=x+Math.round(Math.cos(t+x)*2),y=x<500?64:73;
   r(u,y,36,8,white,3);r(u+5,y-6,19,10,white,4);r(u+12,y-10,8,8,white)
  }
  for(let j=0;j<15;j++){
   let x=458+8*j,y=88+Math.round(5*Math.cos(j*.8));
   r(x,y,8,103-y,'#51b083',3);r(x,y+8,8,103-y-8,'#32807a');
   if(j%3===1)glint(x+2,y+5,3,j%2?lemon:foam)
  }
  r(489,99,54,4,'#245468',4);
  let by=55+Math.round(2*Math.sin(3*t));
  d(474,by,17,edge);d(474,by,15,foam);pixelCharm(badgeSymbol(34+level),474,by,27,t);
  glint(561,53,5+2*Math.cos(4*t));glint(549,61,3);
 }
 function draw(t,dt){
  age+=dt;pulse+=dt;hits=[];
  let tint=['#461f44','#163d53','#2b374d','#282457','#142548','#224141','#283558','#154c57','#3d2142','#13394a','#2c3762','#482f46','#144055','#10233b','#4d2b45','#14344b','#43315e'][level];
  tick=t;
  let bg=paint[level%5];
  // Leave the location visible through a tinted pane between the rails.
  for(let [x,y,u,v,b] of [[6,5,422,349,ink],[9,8,416,342,'#a7584e'],[10,8,414,339,'#ffcb84'],[12,10,410,335,edge],[14,12,406,331,brass]]){
   r(x+6,y,u-12,15-y,b);r(x+6,340,u-12,y+v-340,b);
   r(x,y+6,17-x,v-12,b);r(417,y+6,17-x,v-12,b)
  }
  r(17,15,400,325,tint+'b0',4);
  for(let x of [20,414])for(let y of [20,336]){
   d(x,y,8,ink);d(x,y,6,lemon);d(x,y,4,edge);d(x,y-1,3,bg);r(x-2,y-3,2,2,white)
  }
  for(let x of [11,419])for(let y of [43,293]){r(x,y,4,19,edge);r(x,y,3,15,lemon);r(x,y+2,3,3,white)}
  for(let j=0;j<9;j++){
   let a=t*1.8+j*13,u=Math.sin(a);
   if(u>0)glint(32+j*47,55+(j*191)%240,1+3*u,'#fff9df8c')
  }
  journal(t,bg);
  board({tile,glint,s,sel,t,r,d,l,w,pad,orb,hit,motion,age,prev:undo.at(-1)||s});
  if(pulse<.4){
   let q=pulse/.4;
   for(let j=0;j<15;j++){
    let a=j*6.283/15,h=20+33*q;
    d(spot[0]+h*Math.cos(a),spot[1]+h*Math.sin(a),4*(1-q),bad?wax:foam)
   }
  }
  g.pilot(521+(bad&&pulse<.4?6*Math.sin(56*pulse):0),101+2*Math.sin(t*4)-12*Math.sin(9*Math.min(.349,age)),1.23,age<.34?'jump':sel>=0?'throw':'idle',-1);
  if(sel>=0)pixelCharm('♥',562,64+5*Math.sin(4*t),20,t);
  w(undo.length+' move'+(undo.length===1?'':'s'),516,130,21,edge);
  pad(-2,516,194,'Hint',lemon,122,65,23);pad(-3,516,279,'Undo',undo.length?jade:'#ddc4ce',122,65,23);
  let aim=h[sel===h[0]?1:0];
  for(let {i,x,y,u,v} of hits){
   if(i===aim&&g.showHint)g.showHint(x,y);if(i===sel||i===aim){
    let b=i===sel?jade:lemon;
    let R=Math.min(u,v)/2;
    for(let j=0;j<16;j++){
     let a=t*1.8+j*Math.PI/8;
     d(x+R*Math.cos(a),y+R*Math.sin(a),3.6+Math.sin(5*t),b)
    }
   }
  }
 }
 if(g.easy)ping();else note('Need a hand? Tap Hint for the next move.');
 function tap(x,y){
  if(done)return;
  let k=hits.filter(v=>Math.abs(x-v.x)<=v.u/2&&Math.abs(y-v.y)<=v.v/2).sort((a,b)=>Math.hypot(x-a.x,y-a.y)-Math.hypot(x-b.x,y-b.y))[0];
  if(!k)return;
  let i=k.i;spot=[k.x,k.y];pulse=0;bad=false;
  if(i===-2){ping();return}
  if(i===-3){
   let advise=h[0]===-3;sel=-1;h=[];if(!undo.length)return;
   last=at;at={};age=0;s=undo.pop();note('One move back.');g.tone(52);if(g.easy)ping();return
  }
  if(level===12&&undo.length>=8){note('Eight pours used. Undo a pour to try another route.');g.tone(48);return}
  let choices=next(s),legal=choices.find(([a])=>Array.isArray(a)?a[0]===sel&&a[1]===i:a===i);
  if(!legal){
   let good=choices.some(([a])=>Array.isArray(a)&&a[0]===i);
   bad=!good;sel=good&&sel!==i?i:-1;
   note(sel>=0?(level===5||level===11?'Now tap the second piece.':'Now choose a destination.'):level===14&&i===3?'Use each digit at most once.':level===7?'Keep the hen safe with a pilot aboard.':'Try another spot, or tap Hint.');
   g.tone(good?62:45);return
  }
  last=at;at={};age=0;undo.push(s);s=legal[1];sel=-1;h=[];
  g.fx(k.x,k.y,jade);g.tone(60+[0,4,7,12,9][undo.length%5]);
  if(ok(s)){done=true;g.win();return}
  if(!next(s).length){h=[-3];note('No moves left. Undo and try another route.')}
  else if(g.easy)ping();else note(level===14&&i===3?'First count = right place. Second = wrong place.':level===15?'Do the calculation from left to right.':level===2?'The pipes must meet at every seam.':level===0?sum([...s])+' of 9 windows lit':level===4?sum([...s.slice(1)])+' of 8 lines drawn':level===8?sum([...s])+' of 4 queens placed':level===9?sum([...s])+' pearls left':level===12?(8-undo.length)+' pours left · '+flood(s).length+' of 25 tiles':'Move '+undo.length+'   ·   Hint shows your next step.')
 }
 return {draw,tap}
 }})
}

puzzle('Nine windows','🏮','lights apartment lantern night neighbors christmas electricity',
'The block went dark just before supper. From the fire escape we watched the neighbors light candles, one window at a time. You held up the torch under your chin until Mrs. Chen across the alley laughed.',
'Half the street is dark and the last bus needs a landmark.','Nine amber windows lead the driver safely around the bend.',
'Light every window. Tapping flips that window and the ones directly above, below and beside it.',
'010001110',s=>A(9,i=>[i,A(9,j=>i===j||near(i,j,3)?1-s[j]:s[j]).join('')]),s=>!s.includes('0'),
({tile,glint,s,t,pad,r,d,l,age,prev})=>A(9,i=>{
 let [x,y]=xy(i),on=+s[i];
 pad(i,x,y,'',on?lemon:pool);
 if(on){
  d(x,y,23+5*Math.sin(3*t+i),'#fff4aecc');
  if(i%3===2){
   let u=x+13+5*Math.sin(t*2+i);
   d(u,y+24,13,ink);d(u-2,y+9,11,ink);
   l(u-11,y-5,u-9,y+9,ink,4);l(u+7,y-5,u+5,y+9,ink,4);
   for(let z of [-1,1])d(u-2+z*5,y+8,Math.sin(3*t)>.95?.5:2,lemon)
  }
 }
 if(prev[i]!==s[i]&&age<.45)d(x,y,45*(1-age/.45),'#fff4dd88');
 l(x,y-40,x,y+40,ink,6);l(x-40,y,x+40,y,ink,6);
 r(x-46,y+33,92,10,brass,5);r(x-29,y+18,19,15,wax,4);
 for(let j of [-1,1])d(x-20+7*j,y+10+2*Math.sin(2*t+i+j),7,jade)
}))
puzzle('Broken postcard','🧩','postcard mountain photo souvenir trip puzzle mail',
'I found the torn postcard from our first trip in the lining of my suitcase. You taped the mountain back together at midnight on the kitchen floor. The peak is still a little crooked in its frame.',
'The sorting machine swallowed a corner of our photograph.','The peaks line up again, just like the view from our tent.',
'Slide tiles beside the gap to make 1, 2, 3 across the top and 4, 5, blank below.',
'054132',s=>A(6,i=>near(i,s.indexOf('0'),3)&&[i,swap(s,i,s.indexOf('0'))]).filter(Boolean),s=>s==='123450',
({tile,glint,s,t,r,d,l,w,hit,motion})=>{
 for(let k=0;k<19;k++)for(let y of [39,320])l(39+k*19,y+5,46+k*19,y-5,k%2?wax:sky,6);
 A(6,i=>{let [x,y]=xy(i,3,121,217,240,122);tile(x,y,116,116,pool);hit(i,x,y,116)});
 A(6,i=>{
  let n=+s[i];if(!n)return;
  let [x,y]=motion(n,...xy(i,3,121,217,240,122));
  tile(x,y,116,116,n<4?sky:'#458891');
  if(n===3){d(x+21,y-25,20+Math.sin(t*3),'#fff0c699');d(x+21,y-25,16,lemon);glint(x+30,y-34,5)}
  if(n<4){
   for(let j=-52;j<52;j+=4){
    let a=110*(n-2)+j,h=Math.max(0,92-Math.round(Math.abs(a)*.58))+Math.round(3*Math.cos(a/8));
    let u=x+j,b=y+47;
    if(h>0){r(u,b-h,4,h,a<0?'#7985be':'#58679a');if(h>60)r(u,b-h,4,h-60+Math.round(6*Math.sin(a/5)),foam)}
    let z=Math.round(12+7*Math.sin(a/29)+5*Math.cos(a/9));r(u,b-z,4,z,'#33758a')
   }
   for(let k=0;k<5;k++){
    let u=x-42+21*k,z=y+43-4*Math.round(3*Math.sin(k+n));
    r(u-2,z-7,4,y+47-z+7,'#483250');
    for(let h=0;h<3;h++)r(u-3-3*h,z-11+4*h,6+6*h,5,h===0?'#7ccb81':'#285c6b')
   }
  }else{
   for(let j=0;j<18;j++){
    let u=x-42+(j*39)%77+Math.round(5*Math.sin(2*t+j));
    r(u,y-40+(j*17)%83,8+j%13,2,j%3?jade:'#ffc697')
   }
   if(n===5)pixelCharm('⛵',x+11,y+6+Math.round(3*Math.cos(2*t)),57,t);
   else for(let j=0;j<3;j++){let u=x-26+j*25,b=y+15*Math.sin(j*2+t);d(u,b,8,'#236c61');pixelCharm('🌸',u,b-2,15,t)}
  }
  d(x-30,y-29,19,ink);w(n+'',x-30,y-28,25,foam)
 })
})
const pipes=[12,6,12,5,5,5,3,9,3],turn=n=>((n<<1)&15)|(n>>3),rot=(n,k)=>k?rot(turn(n),k-1):n;
puzzle('Under the glasshouse','🚰','garden water greenhouse repair pipes hose flowers',
'On the hottest afternoon in July, the hose burst in the greenhouse. We plugged it with your thumb and a strip of my T-shirt. The basil survived, and my favorite shirt still has that ridiculous fringe.',
'The fountain has run dry an hour before the flower show.','Spray catches the first sunlight on the glass.',
'Tap elbows to turn them clockwise. Connect all nine pipes from the left tap to the right spout.',
'132101312',s=>A(9,i=>[i,change(s,i,(+s[i]+1)%(pipes[i]===5?2:4))]),s=>s==='000000000',
({tile,glint,s,t,pad,d,l,w,prev,age})=>{
 for(let [x,y,z] of [[51,81,'IN'],[386,279,'OUT']]){l(x,y,x+(x<200?48:-48),y,sky,13);w(z,x,y-30,21,foam)}
 A(9,i=>{
 let [x,y]=xy(i);pad(i,x,y,'',pool,94);
 A(4,k=>{if(rot(pipes[i],+s[i])&(1<<k)){
 let a=(k-1)*Math.PI/2-(prev[i]!==s[i]?Math.PI/2*Math.max(0,1-5*age):0),u=Math.cos(a),v=Math.sin(a);
 l(x,y,x+50*u,y+50*v,ink,26);l(x,y,x+50*u,y+50*v,brass,22);l(x,y,x+50*u,y+50*v,'#326683',15);l(x,y,x+50*u,y+50*v,sky,10);
 for(let j of [-1,1])d(x+34*u+j*9*v,y+34*v+j*9*u,3,lemon);
 let f=(44*t+i*7)%46;d(x+u*f,y+v*f,4,foam)
 }});d(x,y,15,ink);d(x,y,13,brass);d(x,y,9,'#326683');d(x,y-1,7,sky);d(x-3,y-3,3,foam)
 })
},s=>[s.search(/[123]/)])
puzzle('Rings of Saturn','🪐','rings tower planet observatory science stargazing',
'We froze on the observatory steps for an hour to see Saturn. When my turn finally came, you held my glasses, both our hats and two cups of cocoa so I could lean all the way into the eyepiece.',
'The planetarium’s brass rings belong on the glowing spindle.','The model planet begins its slow dance around the sun.',
'Move the rings onto the right post. Tap a post then another. Never put a bigger ring on a smaller one.',
'000',s=>A(3,i=>A(3,j=>{
 let n=s.indexOf(i),b=s.indexOf(j);
 return n>=0&&(b<0||n<b)&&[[i,j],change(s,n,j)]
})).flat().filter(Boolean),s=>s==='222',
({tile,glint,s,t,sel,r,d,hit,motion,w})=>{
 d(218,119,85,'#7963b4aa');d(187,95,16,'#5748808e');
 for(let j=0;j<80;j++){let a=j*Math.PI/40;d(217+140*Math.cos(a),123+24*Math.sin(a)-42*Math.cos(a),4,'#f3c79699')}
 d(217+140*Math.cos(t),123+24*Math.sin(t)-42*Math.cos(t),11,foam);
 A(3,i=>{let x=84+i*133;hit(i,x,180,122,278);r(x-8,85,16,188,ink,7);r(x-6,85,12,188,brass,7);r(x-4,92,3,174,lemon);d(x,80,15,ink);d(x,80,13,i===2?lemon:brass);glint(x-4,76,5);
 if(i===2)pixelCharm('⭐',x,51+Math.sin(4*t)*3,28,t);
 tile(x,279,122,19,i===2?lemon:pool);w(['I','II','III'][i],x,310,22,foam)});
 A(3,i=>{let j=+s[i],[x,y]=motion(i,84+j*133,249-49*[...s.slice(i+1)].filter(k=>+k===j).length-(sel===j&&s.indexOf(j)===i?39+4*Math.sin(t*5):0)),b=32+13*i;
 tile(x,y,2*b,40,paint[i]);w(i+1+'',x,y+2,22,ink)})
})

const stars=[[96,275],[96,142],[217,55],[338,142],[338,275]],routes=[[0,1],[1,2],[2,3],[3,4],[4,0],[1,3],[0,3],[1,4]];
puzzle('The little house','✏️','drawing sketch home house pencil doodle',
'We sat at the diner sketching houses on the back of a paper placemat. Mine had a swimming pool. Yours had a crooked little window the exact height a dog would need to watch us coming home.',
'The mapmaker has enough ink left for a single unbroken line.','Smoke curls from the chimney of the house you drew.',
'Draw every line once. Tap a lower corner to start, then tap connected stars. Undo if you get stuck.',
'x00000000',s=>s[0]==='x'?[[0,'000000000'],[4,'400000000']]:routes.map(([a,b],i)=>s[i+1]==='0'&&(a==s[0]||b==s[0])&&[a+b-s[0],change(change(s,0,a+b-s[0]),i+1,1)]).filter(Boolean),s=>!s.slice(1).includes('0'),
({tile,glint,s,t,l,d,orb,motion,w})=>{
 routes.forEach(([a,b],j)=>{
 let on=+s[j+1];l(...stars[a],...stars[b],on?jade:'#979ac7',on?10:6);
 if(on){let u=(t*.7+j*.3)%1;d(...stars[a].map((v,k)=>v+u*(stars[b][k]-v)),4,foam)}
 });
 stars.forEach(([x,y],i)=>orb(i,x,y,i==s[0]?'✎':'✦',i==s[0]?lemon:sky));
 if(s[0]!=='x'){let [x,y]=motion(0,...stars[s[0]]);w('✎',x+17,y-27+4*Math.sin(t*4),38,lemon)}
})
const ring=A(7,i=>[217+149*Math.sin(i*6.2831853/7),180-129*Math.cos(i*6.2831853/7)]),clear=s=>[...s].every((n,i)=>[1,6].includes(Math.abs(n-s[(i+1)%7])));
puzzle('Tangled ribbons','🎀','holiday gifts ribbon tangle string wrapping tree',
'You were standing in the living room wearing an entire knot of red ribbon like a scarf. We had six presents left to wrap and no scissors. I still find pieces of ribbon in the little blue rug.',
'A gust of wind has twisted seven festival pennants together.','Seven ribbons lift neatly into the breeze.',
'Swap any two badges by tapping them. Get all seven connected without any ribbon crossings.',
'3041526',s=>pairs(7,(i,j)=>[[i,j],swap(s,i,j)]).flatMap((v)=>[v,[[v[0][1],v[0][0]],v[1]]]),clear,
({tile,glint,s,t,l,d,orb,motion})=>{
 let p=A(7,i=>motion(i,...ring[s.indexOf(i)]));
 p.forEach((a,i)=>{
 let b=p[(i+1)%7];l(...a,...b,ink,14);l(...a,...b,paint[i%5],8);
 for(let j=-1;j<=1;j++){
  let x=(a[0]+b[0])/2+10*j,y=(a[1]+b[1])/2+3*Math.sin(t*5+i+j);
  d(x,y,j?9:6,paint[i%5]);d(x,y,j?4:5,foam)
 }
 });p.forEach(([x,y],i)=>orb(s.indexOf(i),x,y,i+1,paint[i%5],32))
})
puzzle('Four liters','🪣','bucket camping water well measuring bath',
'On our first morning camping you walked down to the well in your socks because both boots were full of rain. Breakfast was instant oatmeal, served in mugs, and you gave me all the brown sugar.',
'The camp kettle needs four liters and the markings have washed off.','Steam spills over the kettle and out into the pines.',
'Get exactly 4 L in the large pail. Fill or empty either one. Pour until one empties or the other fills.',
'00',s=>{
 let [a,b]=[...s].map(Number),m=Math.min(a,3-b),n=Math.min(5-a,b);
 return ['5'+b,a+'3','0'+b,a+'0',''+(a-m)+(b+m),''+(a+n)+(b-n)].map((v,i)=>[i,v]).filter(a=>a[1]!==s)
},s=>s[0]==='4',
({tile,glint,s,t,r,w,pad,l,motion,prev,age,d})=>{
 if(age<.46&&(+s[0]+ +s[1])===(+prev[0]+ +prev[1])){
  for(let j=0;j<12;j++){
   let q=(age*2.3+j/24)%1;
   d(217+(q-.5)*(s[0]>prev[0]?-131:131),110-80*Math.sin(q*Math.PI),4+j%3,j%2?foam:sky)
  }
 }
 A(2,i=>{
 let x=115+204*i,h=i?84:140,[,u]=motion(i,x,171-28*s[i]);
 tile(x,172-h/2,120,h+14,brass);r(x-52,173-h,104,h,pool,6);
 for(let j of [-1,1]){r(x+j*62-6,179-h,12,29,ink,5);r(x+j*62-4,181-h,8,24,brass,4);d(x+j*62,191-h,3,foam)}
 r(x-52,u,104,Math.max(2,173-u),sky,5);
 for(let j=0;j<5;j++)l(x-47+j*18,u+4+2*Math.sin(t*5+j),x-30+j*18,u+4,foam,3);
 for(let j=1;j<h/28;j++)r(x-52,171-j*28,11,2,foam);
 r(x-46,131,92,35,ink,10);w(s[i]+' / '+(i?3:5)+' L',x,148,22,foam);
 pad(i,x-47,216,'Fill',jade,86,61,22);pad(i+2,x+47,216,'Empty',wax,90,61,21);pad(i+4,x,294,i?'Pour left':'Pour right',lemon,178,63,22)
 })
})
puzzle('The last ferry','🦊','river ferry fox hen grain farm boat riddle',
'The ferry captain asked us the fox and chicken riddle halfway across the river. You lined up three sugar packets on the railing to explain it. A gull stole the chicken before you could finish.',
'The fox, the hen and a sack of corn need a lift to the far bank.','The hen struts down the ramp with every feather intact.',
'Ferry all three right. Tap a passenger or Sail alone. Never leave fox with hen, or hen with corn, unsupervised.',
'0000',s=>A(4,i=>{
 if(i<3&&s[i]!==s[3])return;
 let v=bits(i<3?bits(s,i):s,3);
 return (v[1]===v[3]||(v[1]!==v[0]&&v[1]!==v[2]))&&[i,v]
}).filter(Boolean),s=>s==='1111',
({tile,glint,s,t,r,pad,l,d,motion,w})=>{
 r(123,21,188,313,'#37679a',14);
 for(let j=0;j<31;j++)for(let k of [-1,1]){
  let x=217+90*k+Math.round(3*Math.sin(.6*j+k)),y=25+10*j;
  r(x-7,y,14,10,'#8be1cc');r(x-5+3*k,y,10,10,'#459185');
  if(j%3===1){d(x+3*k,y,6,'#306651');glint(x+3*k,y,4,j%2?lemon:wax)}
 }
 for(let j=0;j<3;j++)pixelCharm('🌸',157+j*62,47+j%2*48+Math.sin(t+j)*3,22,t);
 for(let j=0;j<25;j++){let y=28+j*12,x=146+(j*77+22*t)%112;l(x,y,x+26,y,sky,3)}
 A(3,i=>{let [x,y]=motion(i,71+s[i]*292,68+i*91);pad(i,x,y,['🦊','🐔','🌽'][i],s[i]===s[3]?lemon:pool,79,76,44)});
 let [x]=motion(3,168+98*s[3],0),y=201+4*Math.sin(t*4);
 for(let j=0;j<5;j++)r(x-39+4*j,y+j*5,78-8*j,6,[ink,lemon,'#d17247','#a4473a',ink][j]);
 for(let j of [-1,0,1])d(x+j*18,y+11,3,ink);
 r(x-3,y-57,6,57,ink);r(x-1,y-57,3,57,foam);
 for(let j=0;j<10;j++)r(x+2+j*3,y-56+Math.round(2*Math.sin(t*5+j*.6)),3,21-j,wax);
 d(x,y-59,4,lemon);
 for(let j=0;j<9;j++)r(x-6-j*3,y-7-j*4,27-j*3,4,j===6?'#e9b991':foam);
 pad(3,217,291,'Sail alone',jade,160,64,22)
})

const attack=(i,j)=>i%4===j%4||i>>2===j>>2||Math.abs((i>>2)-(j>>2))===Math.abs(i%4-j%4);
puzzle('Four at court','♛','chess queens strategy park picnic tournament',
'That man in the park timed us with his old windup chess clock. I was down to two seconds when you offered me a draw. You had my king cornered and knew I needed a good day.',
'Four visiting queens have asked for separate lines of sight.','Peace returns to the courtyard just in time for tea.',
'Place four queens so none share a row, column or diagonal. Tap again to remove one.',
'0000000000000000',s=>A(16,i=>(+s[i]||![...s].some((b,j)=>+b&&attack(i,j)))&&[i,bits(s,i)]).filter(Boolean),s=>sum([...s])===4,
({tile,glint,s,t,r,d,w,hit})=>{
 A(16,i=>{
 let x=97+80*(i%4),y=60+80*(i>>2),taken=[...s].some((b,j)=>+b&&attack(i,j));
 let dark=(i+(i>>2))%2;
 tile(x,y,80,79,dark?'#65517c':'#ffdcaa');hit(i,x,y,78);
 for(let j of [-1,1])for(let k of [-1,1]){
  let u=x+28*j,v=y-2+26*k;
  r(u-1,v-1,3,3,dark?'#cda0bd':'#da9178')
 }
 if(+s[i]){
 d(x,y-2,31,ink);d(x,y-2,29,lemon);pixelCharm('♛',x,y-2+3*Math.sin(t*3+i),47,t);
 }else if(taken){
 w('×',x,y-2,26,dark?'#f4b9a1':'#a95b58')
 }else{
 let z=9+Math.round(Math.cos(4*t+i));d(x,y-2,z+2,ink);d(x,y-2,z,'#288989');d(x,y-4,z-2,jade);glint(x,y-5,4)
 }
 })
})
let pegs=[],jumps=[];
for(let y=0;y<4;y++)for(let x=0;x<=y;x++)pegs.push([x,y]);
pegs.forEach(([x,y],i)=>A(6,j=>{
 let dx=[1,1,0,-1,-1,0][j],dy=[0,1,1,0,-1,-1][j],p=n=>pegs.findIndex(([u,v])=>u===x+n*dx&&v===y+n*dy);
 if(p(2)>=0)jumps.push([i,p(1),p(2)])
}))
puzzle('One pearl left','🫧','marbles pearls beach board game diner shells',
'While we waited for our pancakes you found that little wooden game behind the syrup bottles. I can still hear the glass marbles rolling across the table and your triumphant shout when only one was left.',
'The pearl diver needs one last pearl for a tiny gold clasp.','A drop of white gleams on a strand of gold.',
'Tap a pearl and then a hole two spaces away. Hop over one pearl to take it away. Leave just one.',
'1011111111',s=>jumps.filter(([i,j,k])=>+s[i]&&+s[j]&&!+s[k]).map(([i,j,k])=>[[i,k],bits(bits(bits(s,i),j),k)]),s=>sum([...s])===1,
({tile,glint,s,t,d,hit,l,sel,motion,prev,age})=>{
 let p=pegs.map(([x,y])=>[217+(x-y*.5)*91,55+82*y]);
 for(let [i,j] of jumps)l(...p[i],...p[j],pool,8);
 let from=prev===s?null:jumps.find(([i,j,k])=>+prev[i]&&+prev[j]&&!+prev[k]&&!+s[i]&&!+s[j]&&+s[k]);
 p.forEach(([x,y],i)=>{
 d(x,y,34,brass);d(x,y,29,ink);hit(i,x,y,76);
 if(+s[i]){
 if(from&&i===from[2]&&age<.4){
   let f=age/.4,[a,b]=p[from[0]];
   x=a+(x-a)*f;y=b+(y-b)*f-38*Math.sin(f*Math.PI)
  }
  y-=sel===i?10:2;d(x,y,27,iris);d(x-3,y-4,22,foam);d(x+8,y+9,9,'#d4d7ff');d(x-10,y-14,5+2*Math.sin(t*5+i),'#fff')
 }
 })
})
const art='0100011011110110',clue=a=>a.match(/1+/g)?.map(k=>k.length).join(' ')||'0';
puzzle('The blue stamp','⛵','sailboat stamp letters postcards mail mosaic stamp',
'At the post office you asked the clerk to show us every stamp in the drawer. Our train left in ten minutes. You chose the little blue boat because it looked like the one we used to fold out of receipts.',
'The postmaster remembers the lengths of the blue stripes on a missing stamp.','A little blue sail appears on the envelope.',
'Tap to paint or erase. Numbers show the length of each blue run in that row or column, with gaps between runs.',
'0000000000000000',s=>A(16,i=>[i,bits(s,i)]),s=>s===art,
({tile,glint,s,t,pad,w,r,d})=>{
 A(4,i=>{
  let row=v=>clue(v.slice(i*4,i*4+4)),col=v=>clue(A(4,j=>v[j*4+i]).join(''));
  w(row(art),58,103+67*i,25,row(art)===row(s)?jade:foam);w(col(art),138+73*i,45,25,col(art)===col(s)?jade:foam)
 })
 A(16,i=>{
 let x=138+73*(i%4),y=103+67*(i>>2);
 pad(i,x,y,'',+s[i]?sky:pool,66,60);
 if(+s[i]){d(x-14,y-8+4*Math.sin(t*4+i),6,foam);d(x+9,y+6,9,'#5995bd')}
 })
},fix(art))
const sums=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],okSum=(s,a)=>sum(a.map(i=>s[i]))===15;
puzzle('Fifteen wishes','🎂','birthday numbers math arithmetic birthday candles',
'We turned fifteen a week apart. Neither family had enough birthday candles so we pooled both boxes. The odd pink candle that sang kept starting up in the trash, long after everyone was asleep.',
'The candles have shuffled themselves across the birthday cake.','Fifteen lights shine from every angle.',
'Swap two numbers at a time until every row, column and both diagonals add to 15. The center is fixed.',
'346851297',s=>pairs(9,(i,j)=>i!==4&&j!==4&&[[i,j],swap(s,i,j)]).flatMap(v=>[v,[[v[0][1],v[0][0]],v[1]]]),s=>sums.every(a=>okSum(s,a)),
({tile,glint,s,t,pad,w,d,l,motion,r})=>{
 A(9,i=>{
 let [x,y]=motion(s[i],...xy(i,3,89,203,178,85));pad(i,x,y,s[i],i===4?lemon:foam,72,68,32);
 if(Math.abs(x-203)<140){r(x-4,y-26,8,9,wax,2);d(x,y-30,6+2*Math.sin(t*5+i),wax);d(x+1,y-31,4,lemon)}
 });
 sums.forEach((a,j)=>{
 let z=sum(a.map(i=>s[i])),x=j<3?369:j<6?114+(j-3)*89:40,y=j<3?93+85*j:j<6?309:j===6?61:298;
 if(j>=6)w(j===6?'↘':'↗',x,y+(j===6?31:-31),23,foam);
 w(''+z,x,y,25,z===15?jade:lemon)
 })
},s=>{
 let opts=['816357492','618753294','438951276','834159672','294753618','492357816','672159834','276951438'];
 let best=opts.sort((a,b)=>[...s].reduce((v,n,i)=>v+(n===b[i])-(n===a[i]),0))[0],i=fix(best)(s)[0];return [i,s.indexOf(best[i])]
})

const flood=s=>{
 let a=[0];for(let i of a)for(let j=0;j<25;j++)if(s[0]===s[j]&&near(i,j,5)&&!a.includes(j))a.push(j);
 return a
}
puzzle('Sea glass','🟦','sea glass beach colors museum beachcombing rainbow',
'We spent an entire low tide looking for a piece of red sea glass for your collection. I finally found one tucked under a mussel shell. At the car you quietly slipped it back into my jacket pocket.',
'Four colors of saltwater are washing over the same little beach.','At high tide the whole cove shines in a single color.',
'Grow the patch at the star. Tap a color to repaint it and join matching neighbors. Cover the whole board in 8 pours. Undo a pour to change your route.',
'3212120012320313021303221',s=>{
 let a=flood(s);
 return A(4,k=>[k,[...s].map((v,i)=>a.includes(i)?k:v).join('')]).filter(([k,v])=>flood(v).length>a.length)
},s=>[...s].every(v=>v===s[0]),
({tile,glint,s,t,w,pad,d,r})=>{
 let a=flood(s),sign=['●','◆','▲','✿'];
 A(25,i=>{
  let x=95+61*(i%5),y=47+47*(i/5|0);
  if(a.includes(i))r(x-30,y-23,60,46,lemon,10);
  tile(x,y,55,41,paint[s[i]]);
  w(i?sign[s[i]]:'★',x,y+2*Math.sin(t*4+i),24,ink)
 });
 A(4,i=>pad(i,76+94*i,293,sign[i],paint[i],86,66,28))
})
const plates=[13,9,11,7,4,0,14,8],shine=s=>{
 let x=-1,y=3,u=1,v=0,p=[[-1,3]];
 for(let k=0;k<80;k++){
  x+=u;y+=v;p.push([x,y]);if(x<0||y<0||x>3||y>3)break;
  let i=plates.indexOf(x+4*y);
  if(i>=0)[u,v]=+s[i]?[-v,-u]:[v,u]
 }
 return p
}
puzzle('A signal at dusk','🔦','lighthouse mirrors signal flashlight science lamp camping',
'That summer our rooms faced each other across the courtyard. Two flashes meant come downstairs and three flashes meant bring snacks. Once when the batteries died you held up a drawing of a giant bag of chips.',
'The lighthouse keeper left a lamp and eight crooked mirrors.','A golden signal crosses the water and another light answers.',
'Tap mirrors to turn the lamp beam. Route it from the left lantern into the star on the top right.',
'00011010',s=>A(8,i=>[i,bits(s,i)]),s=>shine(s).at(-1).join()==='4,0',
({tile,glint,s,t,d,r,l,w,hit,age,prev})=>{
 let loc=([x,y])=>[109+x*72,72+y*72],p=shine(s).map(loc);
 A(16,i=>{let [x,y]=loc([i%4,i>>2]);tile(x,y,66,66,pool)});
 p.slice(1).forEach((z,i)=>{
  l(...p[i],...z,'#ffd86755',16);l(...p[i],...z,lemon,6);
  d(...z.map((v,j)=>v+(p[i][j]-v)*(1-t*1.8%1)),4,foam)
 });
 plates.forEach((m,i)=>{
  let [x,y]=loc([m%4,m>>2]),z=(+s[i]?23:-23)*(prev[i]!==s[i]?Math.min(1,-1+age*9):1);
  l(x-23,y+z,x+23,y-z,ink,15);l(x-23,y+z,x+23,y-z,foam,9);d(x,y,7,sky);hit(i,x,y,70)
 });
 w('🏮',39,287,35);w('★',394,72,36+3*Math.sin(3*t),lemon)
})
const seal='314',score=v=>{
 let a=[...v].filter((n,i)=>n===seal[i]).length;
 return a+'  /  '+([...new Set(v)].filter(n=>seal.includes(n)).length-a)
}
puzzle('Left luggage','🧳','suitcase lock travel suitcase station clues code holiday',
'The locker at the station swallowed our bags and we forgot the combination. You remembered hearing the ice cream truck when I chose the numbers. We tried the prices of our three favorite flavors, and the door clicked open.',
'The station locker is holding a small parcel under your name.','The latch clicks and the parcel slides into your hands.',
'Tap each dial to cycle 1–4, then check. Clues count exact digits first, then right digits in wrong places. No repeats.',
'111',s=>[...A(3,i=>[i,change(s,i,+s[i]%4+1)]),...(new Set(s.slice(0,3)).size===3?[[3,s.slice(0,3)+s.slice(0,12)]]:[])],s=>s.slice(3,6)===seal,
({tile,glint,s,t,r,w,pad,d,age,prev})=>{
 tile(217,99,384,144,'#994f53');tile(217,99,360,122,brass);
 for(let x of [48,386])for(let y of [57,139]){d(x,y,6,ink);d(x,y,4,lemon);glint(x-1,y-2,2)}
 A(3,i=>{pad(i,107+i*110,100+(prev[i]===s[i]?0:12*Math.max(0,1-5*age)),s[i],foam,85,80,40);w('▾',107+i*110,53+2*Math.sin(3*t),22,ink)});
 let can=new Set(s.slice(0,3)).size===3;
 pad(3,326,223,can?'Check':'Repeats',can?lemon:pool,152,67,22);
 w('Exact / Near',128,187,21,foam);
 A(4,i=>{let z=s.slice(3+3*i,6+3*i);if(z)w(z+'   ·   '+score(z),124,219+32*i,23,i?foam:jade)});
 w(can?'Ready':'Use three',327,288,23,foam);w(can?'to try':'different digits',327,315,21,foam)
},s=>s.slice(0,3)===seal?[3]:fix(seal)(s))
puzzle('Platform 29','🎟️','tickets train calculator mathematics quiz puzzle numbers 29',
'You drew a little equation on the back of my ticket while we waited for the last train. It took me four stops to realize that the answer was the date of our very first dinner.',
'The station clock is stuck and only one platform is still open.','The minute hand moves and two seats open on the express.',
'Make 29 using all four tickets once. Pick a number, then an operation and another number. Calculate as you go.',
'2345:',s=>{
 let [a,b,c]=s.split(':');
 if(!c&&b)return a==='....'?[]:A(3,i=>[i+4,s+':'+i]);
 return A(4,i=>{
  if(a[i]==='.')return;
  let n=+a[i],z=b?[+b+n,+b-n,+b*n][c]:n;
  return [i,change(a,i,'.')+':'+z]
 }).filter(Boolean)
},s=>s==='....:29',
({tile,glint,s,t,pad,w,d,r,prev,age})=>{
 let [a,b,c]=s.split(':');
 tile(217,72,382,90,pool);for(let j=0;j<8;j++)r(204,39+8*j,2,4,brass);w('Goal   29',109,72,27,lemon);w((b||'?')+' '+(c?'+−×'[c]:''),302,71,34,foam);
 A(4,i=>{
  let x=76+i*94;
  if(a[i]!=='.'){pad(i,x,186,a[i],paint[i],82,100,34);for(let k of [-1,1])d(x+41*k,185,6,ink)}
  else if(prev[i]!=='.'&&age<.42){
   let f=age/.42;
   w(prev[i],x+(302-x)*f,185-110*f-43*Math.sin(f*Math.PI),32,foam)
  }else w('✓',x,185,29,jade)
 });
 A(3,i=>pad(4+i,101+i*116,286,'+−×'[i],b&&!c?lemon:pool,103,66,33))
})
const neat=v=>!v||v.length===3&&new Set(v).size===1;
puzzle('Buttons by the jar','🧵','buttons sewing craft sort needle color grandmother mend',
'After the blue button came off my coat, you brought out that old biscuit tin full of spares. We sorted them by color on the carpet. You sewed on a yellow one because it looked like a little sun.',
'The tailor needs all the buttons sorted before the shutters come down.','The last yellow button finds a home on a blue coat.',
'Tap a jar then another to move its top button onto a matching color or into an empty jar. Make three full sets.',
'012,102,210,,',s=>{
 let a=s.split(',');
 return A(5,i=>A(5,j=>{
  let u=a[i],v=a[j];if(i===j||!u||v.length===3||v&&u.at(-1)!==v.at(-1))return;
  let b=a.slice();b[i]=u.slice(0,-1);b[j]+=u.at(-1);return [[i,j],b.join(',')]
 })).flat().filter(Boolean)
},s=>s.split(',').every(neat),
({tile,glint,s,t,r,d,l,w,hit,sel,motion})=>{
 let count=[0,0,0];
 s.split(',').forEach((v,i)=>{
 let x=61+78*i;
 hit(i,x,177,75,280);r(x-33,81,66,222,neat(v)&&v?'#548d84':pool,24);
 r(x-30,87,4,192,'#acecfa7f');r(x+25,87,4,192,'#acecfa7f');r(x-35,75,70,14,ink,4);r(x-33,77,66,9,brass,4);r(x-31,77,62,3,lemon);w(String(i+1),x,323,22,foam);
 [...v].forEach((n,j)=>{
  let [u,y]=motion(n+'-'+count[n]++,x,266-j*70-(sel===i&&j===v.length-1?48+5*Math.sin(t*4):0));
  d(u,y+4,29,ink);d(u,y,29,paint[n]);d(u,y,24,'#6f345977');d(u,y,22,paint[n]);d(u,y,21,'#ffffff55');glint(u-18,y-19,5);w(['♥','◆','✦'][n],u,y+1,27,ink)
 })
 })
})
})();

;family=3;
;(function(){
const {PI,sin,cos,abs,min,max,floor,round,atan2,hypot}=Math,ink='#201c40',fog='#433e72',gold='#ffd77e',milk='#fff7e9',mint='#81f1d7',red='#ffa1ad',pal=[mint,red,gold,'#b7adff'],notes=[60,64,67,69],each=(n,f)=>Array.from({length:n},(_,i)=>f(i)),near=(x,y,u,v,r=37)=>hypot(x-u,y-v)<r,shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){let j=floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function scene(title,icon,tags,example,story,ending,goal,init){
 add({title,icon,tags,example,story,ending,goal,build(g){
 const {c,rect:r,dot:d,line:l,text:w,pilot,tone:n,say:s,fx}=g
 let time=0,lit=-2,done=false,reach=[0,0],py=336,vy=336
 const hit=(x,y,p=76)=>{lit=time;reach=[x,y];vy=max(84,min(y+40,336));n(p);fx(x,y,mint)},win=()=>{if(!done){done=true;g.win()}},
 box=(x,y,b,h,col=ink)=>{if(col===ink&&h<=48){railSign(x,y,b,h);return}r(x-2,y-2,b+4,h+7,'#452038',10);r(x,y+3,b,h,'#9c5252',9);r(x,y,b,h,col,9);r(x+5,y+2,b-10,3,'#fff8dc77');r(x+5,y+h-5,b-10,3,'#6e28403e')},
 key=(a,x,y,b,h,col=milk,f=27)=>{box(x-b/2,y-h/2,b,h,col);w(a,x,y,f,ink)},
 label=(a,x=300,y=39,b=330)=>{box(x-b/2,y-21,b,42);w(a,x,y,23,gold)},
 pad=(j,m,b=420)=>300+b*((j+.5)/m-.5)
 const play=init({look:g.look,c,r,d,l,w,n,s,hit,win,box,key,label,pad,easy:g.easy,guide:g.showHint})
 return {draw(t,dt){time=t;c.save();play.draw(t,dt);c.restore()
 let v=lit>t-.36
 py+=((t-lit<1.85?vy:336)-py)*min(1,dt*9)
 d(37,py-23,30,'#211837b3')
 each(3,i=>d(25+i*12,py+1+(t*44+i*9)%19,5-((t*44+i*9)%19)*.22,i===1?mint:gold))
 r(10,py-4,54,9,gold,5)
 pilot(37,py-5*sin(4*t)**2,v?1.23:1.05,v?'cheer':'idle')
 w('♫',39+9*sin(2*t),py-68+7*sin(3*t),26,v?mint:gold)
 if(v){let a=(t-lit)/.36
 each(4,i=>{let b=max(0,a-i*.12)
 d(53+(reach[0]-53)*b,py-33+(reach[1]-py+33)*b-37*sin(PI*b),5-i,pal[i])})}},
 tap(x,y){if(!done)play.tap(x,y)},move(x,y){if(!done&&play.move)play.move(x,y)},up(x,y){if(!done&&play.up)play.up(x,y)}}
 }})
}

scene('Moonlight Duet','🎹','piano music duet song keys concert lesson practice',
'The piano in the station was missing a key. You leaned over my left shoulder and sang that one note every time I got to it. We missed our train by exactly one chorus.',
'The station piano needs a second pair of hands.','That last chord follows us all the way to the platform.',
'Tap to start. Tap the matching key as each tile crosses the gold line. Hit six of eight notes in each phrase. A missed phrase repeats.',
({look,c,r,d,l,w,n,s,hit,win,box,label,easy})=>{
 const voiced=look&&look.key!=='piano'
 const song=studioSong(look),x=i=>144+104*i
 const patterns=[[0,1,2,3,4,5,6,7],[0,1,2,3.25,4,5,5.8,7]]
 const results=Array(16).fill(0),needed=easy?4:6
 let phrase=0,i=0,clock=-2.3,flash=-1,t=0,glow=0,hits=0,combo=0,bass=0
 let playing=false,retry=false,beat=.58,feedback='',until=-1,lastPress=-1
 let played=0,litUntil=-1
 const tolerance=()=>easy?.30:.19
 const when=k=>patterns[phrase][k-phrase*8]
 function startPhrase(){
  clock=-2.3;playing=true;retry=false;hits=0;bass=0;flash=-1
  beat=easy?(phrase?.73:.8):(phrase?.48:.58)
  i=8*phrase;results.fill(0,i,i+8);feedback='';until=-1;lastPress=t
  n(55,.13);n(62,.16,.13);s('Phrase '+(phrase+1)+' of 2 • '+needed+' hits needed')
 }
 function missed(message){
  played=+song[i];litUntil=t+.21
  results[i++]=-1;combo=0;feedback=message;until=t+.35;n(43,.10)
 }
 return {draw(T,dt){
 t=T
 if(playing){
  clock+=dt/beat
  if(clock>=bass&&bass<8){n([48,45,41,43][2*phrase+floor(bass/4)]+[0,7,12,7][bass%4],.32);bass++}
  // Time never clamps to the next tile. Even a missed tile runs off the keys.
  while(i<8*(phrase+1)&&(clock-when(i))*beat>tolerance())missed('Missed')
  if(clock>8.45){
   playing=false
   if(hits>=needed){
    if(phrase===1){win();return}
    phrase++;startPhrase()
   }else {retry=true;combo=0;s(hits+' of 8 • tap to replay just this phrase')}
  }
 }
  // Lacquered walnut console with pearl naturals and a brass timing wire.
 const px=(x,y,b,h,k)=>r(round(x),round(y),b,h,k)
 const mahogany='#612d48',privateGold='#d48047',gilt='#fff5aa',dark='#261635'
 const tones=['#14776f','#b43661','#ac542c','#694aab']
 const star=(x,y,a,col)=>{px(x-a,y-1,2*a,2,col);px(x-1,y-a,2,2*a,col);px(x-2,y-2,4,4,milk)}
 const notch=(x,y,b,h,col)=>{
  px(x+4,y,b-8,4,col);px(x,y+4,b,h-8,col);px(x+4,y+h-4,b-8,4,col)
 }
 // Night sky still visible through the concert hall windows.
 px(89,22,422,203,'#21134074')
 each(4,j=>{
  let X=x(j)
  px(X-51,22,102,199,pal[j]+'18')
  if(j)px(X-53,23,2,198,'#fff2b469')
  if(flash===j&&t<glow)px(X-51,21,102,201,pal[j]+'52')
  each(5,k=>{
   let y=211-(k*39+t*(23+j*3))%178,a=1+round(2*sin(j+k+t*2)**2)
   let x=X+round(34*sin(k*5+j*3+t*.4))
   px(x,y,a,a,pal[j]);if(a>2&&k===3)star(x,y,4,gilt)
  })
 })
 if(voiced&&playing){
  d(560,110,33,dark);d(560,110,30,t<glow?gold:milk);studioPaint(c,look,560,110,58,t<glow?.09:0)
 }
 // Art deco progress strip, every four notes divided by pearl studs.
 notch(77,4,446,23,dark);px(83,6,434,2,privateGold);px(83,23,434,2,privateGold)
 for(let k=0;k<16;k++){
  let X=96+25*k+4*floor(k/4),col=pal[+song[k]]
  px(X,10,21,11,results[k]===-1?'#b62b51':results[k]===1?tones[+song[k]]:'#584068')
  px(X+2,11,17,7,results[k]===-1?'#ec5373':results[k]===1?col:'#372d50')
  if(results[k]===1)px(X+3,11,8,2,milk)
  if(k===i&&playing)px(X+1,19,19,3,gold)
  if(k%4===0)px(X-6,13,4,4,gilt)
 }
 // The side columns respond in stereo to every note.
 for(let side of [-1,1]){
  let X=300+side*216
  px(X-7,15,15,211,dark);px(X-5,18,11,202,mahogany)
  px(X-3,18,2,188,privateGold);px(X+3,19,2,190,'#a75043')
  for(let y of [31,47,180,206]){
    px(X-9,y,19,6,dark);px(X-7,y+1,15,4,privateGold);px(X-6,y+1,7,2,gilt)
  }
  for(let j=0;j<10;j++){
   let lit=j<2+4*sin(t*6+j*.1+side)**2+(t<glow?4:0),y=166-j*11
   px(X-3,y,7,7,lit?pal[j%4]:'#35223c')
   if(lit)px(X-3,y,4,2,milk)
  }
  star(X,15,6,gold)
 }
 notch(69,221,462,130,dark);notch(74,225,452,119,mahogany)
 px(77,335,446,4,privateGold);px(77,336,446,1,gilt)
 px(80,230,440,100,dark);px(85,223,430,12,'#9f2b4e')
 each(4,j=>{
  let X=x(j),on=flash===j&&t<glow,top=on?242:235,end=on?326:318
  let waiting=on&&t<glow
  if(voiced){
   const color=tones[j]
   notch(X-49,top,98,92,dark);notch(X-46,top+2,92,82,on?pal[j]:color)
   px(X-40,top+5,80,4,pal[j])
   d(X,top+40,29,dark);d(X,top+40,26,on?milk:pal[j]);d(X,top+40,23,milk)
   w('ASDF'[j],X,top+41,27,ink)
   px(X-22,top+74,44,3,pal[j])
   return
  }
  // Chamfered ivory, colored inlay and polished wood underneath.
  notch(X-50,top,100,331-top,'#875266')
  px(X-46,top+4,92,326-top,on?tones[j]:'#bd8d78')
  notch(X-50,top,100,end-top,on?pal[j]:'#ffdda4')
  px(X-47,top+1,94,end-top-6,on?pal[j]:'#fff1d4')
  px(X-44,top+3,4,end-top-12,'#fffef1')
  px(X-47,top+2,94,4,'#58324b49')
  px(X-44,end-7,88,3,'#fffefd')
  px(X-20,top+11,40,7,tones[j]);px(X-18,top+11,36,5,pal[j])
  w('ASDF'[j],X,top+50,31,ink)
  if(waiting){
   let dy=round(sin(t*8)*3)
   px(X-40,305,80,6,tones[j]);px(X-38,305,76,4,pal[j])
   for(let a of [-1,1])star(X+31*a,top+48+dy,7,tones[j])
  }
 })
 if(!voiced)each(3,j=>{
  let X=196+j*104
  notch(X-18,229,36,45,dark);px(X-14,231,28,34,'#4d3a5a')
  px(X-11,234,22,25,'#302037');px(X-14,231,4,28,'#947182')
  px(X-11,263,21,3,'#806789')
 })
 for(let side of [-1,1])for(let y of [238,318]){
  let X=300+side*217
  px(X-5,y-5,10,10,dark);px(X-3,y-3,6,6,privateGold);px(X-3,y-3,4,3,gilt)
 }
 px(82,217,436,9,dark);px(82,219,436,6,'#e38845');px(82,219,436,3,gilt)
 for(let j=0;j<4;j++)star(x(j),221,4+round(3*sin(t*5+j)**2),milk)

 if(t<litUntil){
  const X=x(played),ok=feedback==='On beat'||feedback==='Perfect'
  px(X-48,217,96,9,ok?pal[played]:red);px(X-45,219,90,3,milk)
  if(ok)for(let j=0;j<7;j++){
   const phase=1-(litUntil-t)/.21
   star(X+(j-3)*(9+4*phase),215-(24+15*(j%3))*phase,5-2*phase,pal[played])
  }
 }
 if(!playing){
  if(voiced){
   const y=121+2*sin(t*2)
   d(181,y+4,76,dark);d(181,y,74,privateGold);d(181,y,71,gilt);d(181,y,69,mahogany);d(181,y,65,milk)
   for(let j=0;j<12;j++)star(181+67*cos(j*PI/6),y+67*sin(j*PI/6),2,gold)
   studioPaint(c,look,181,y,128,.065*sin(t*1.7))
   for(let j=0;j<3;j++){const phase=j*2+t*1.6;star(326+j*60,69+8*sin(phase),5+sin(phase),j===1?mint:gold)}
   label(retry?'Retry phrase '+(phrase+1):'Tap to begin',384,115,226)
   box(271,149,226,36,ink)
   w(retry?hits+' / 8   ·   Try again':'Aim for '+needed+' of 8',384,166,20,milk)
  }else{
   label(retry?'Tap to retry phrase '+(phrase+1):'Tap to begin',300,116,296)
   box(143,149,314,36,ink)
   w((retry?hits+' / 8   ·   ':'')+'Aim for '+needed+' of 8',300,166,20,milk)
  }
  return
 }
 for(let k=8*phrase;k<8*(phrase+1);k++){
  const j=+song[k],y=round(222-(when(k)-clock)*89),miss=results[k]===-1
  if(y<30||y>308||results[k]===1)continue
  let X=x(j),tone=miss?'#fa7e8a':pal[j]
  c.save()
  if(y<52){c.beginPath();c.rect(89,27,422,287);c.clip()}
  if(miss)c.globalAlpha=max(.14,min(.65,(308-y)/90))
  for(let u of [-19,19])px(X+u-2,y-26,4,15,tone+'81')
  notch(X-42,y-18,84,40,dark);notch(X-39,y-16,78,34,miss?'#a93750':tones[j])
  notch(X-36,y-16,72,29,tone)
  px(X-31,y-15,36,3,milk);px(X-23,y+11,51,2,'#fff4ef9e')
  if(!miss){
   px(X-14,y-11,4,17,dark);px(X-13,y-11,9,4,dark);px(X-7,y-8,4,4,dark)
   px(X-22,y+2,12,7,dark);px(X-25,y+4,13,6,dark)
   w('ASDF'[j],X+13,y-1,25,dark)
   if(k===i)for(let side of [-1,1])star(X+32*side,y-2,4,milk)
  }else w('×',X,y-1,25,dark)
  c.restore()
 }
 if(t<until){
  const good=feedback==='On beat'||feedback==='Perfect'
  // Keep the timing feedback beside the next tile, never on top of it.
  let nextTile
  for(let k=i;k<(phrase+1)*8;k++)if(when(k)>clock+1.48&&when(k)<clock+2.55){nextTile=k;break}
  const X=nextTile===undefined?300:+song[nextTile]<2?402:198
  box(X-99,31,198,37,ink);w(feedback+(good&&combo>1?'   × '+combo:''),X,49,22,good?mint:'#ffacb1')
 }
 s('Phrase '+(phrase+1)+' of 2   •   '+hits+' of 8 notes'+(hits>=needed?'   •   Beautiful!':''))
 },tap(X,Y){
  if(!playing){startPhrase();return}
  const j=floor((X-92)/104)
  if(j<0||j>3||i>=8*(phrase+1)||t-lastPress<.10)return
  const delta=(clock-when(i))*beat
  lastPress=t
  if(delta< -tolerance()){
   if(delta> -tolerance()-.16)missed('Early')
   else {feedback='Wait for gold';until=t+.23;n(notes[j]-12,.09)}
   return
  }
  if(j!==+song[i]){missed('Other lane');return}
  if(delta>tolerance()){missed('Late');return}
  hit(x(j),222,notes[j]+(!voiced?0:['bass','cello','trombone'].includes(look.key)?-12:['flute','recorder'].includes(look.key)?12:0));flash=j;glow=t+.19
  feedback=abs(delta)<.078?'Perfect':'On beat';until=t+.32
  played=j;litUntil=t+.21
  results[i++]=1;hits++;combo++
 }}
})

scene('Tin Roof Samba','🥁','drums rain beat rhythm parade drum band',
'The rain was so loud on the bus shelter that you had to point to the puddle creeping up my shoes. Then you found a beat on the metal bench and I joined in with my umbrella.',
'A little drumline is waiting under the bus shelter.','Even the rain is keeping time now.',
'Tap to begin. Strike the center or the outer rim when the ring meets gold. Play three of four beats in each bar.',
({c,r,d,l,w,n,s,hit,win,label,easy})=>{
 const beats=[[0,1,0,0],[1,0,1,1],[1,1,0,1]]
 const needed=easy?2:3
 let section=0,marks=[],pulse=0,playing=false,message='',until=-1,time=0,period=0,rebound=.0,retry=false
 const start=()=>{
  playing=true;marks=[];pulse=0;message='';retry=false
  period=(easy?1.55:1.22)-section*(easy?.12:.125)
  s('Bar '+(section+1)+' of 3 • '+needed+' of 4 beats')
 }
 const strikes=()=>marks.filter(Boolean).length
 function record(result,msg){
  const i=floor(pulse),which=beats[section][i]
  if(i>3||marks[i]!=null)return
  marks[i]=!!result;message=msg;until=time+.30
  if(result){hit(300,which?113:185,which?65:41);n(which?77:53,.11,.036);rebound=1}
  else n(45,.12)
 }
 return {draw(t,dt){
  if(section>=3)return
  time=t;rebound=max(0,rebound-4*dt)
  if(playing){
   pulse+=dt/period
   if(pulse>=4){
    playing=false
    if(strikes()>=needed){if(++section===3){win();return}start()}
    else{retry=true;s(strikes()+' of 4 • tap to repeat this bar')}
   }
  }
  const i=floor(pulse),target=beats[section][i],beat=pulse-i
  if(playing&&beat>.71+(easy?.21:.155))record(false,'Late')
  const Y=193+4*rebound
  for(let j=0;j<14;j++){
   const X=100+(j*37+round(17*cos(t+j)))%430,A=(j*197+t*135)%368
   l(X,A,X-7,A+21,'#d1f8ff88',3)
  }
  // Drum shell, rope tensioners, brass eyelets and a painted vellum head.
  d(300,Y+18,139,ink);d(300,Y+15,134,'#762d50')
  for(let j=-5;j<=5;j++){
   const a=j*.26
   l(300+129*sin(a),Y+127*cos(a),300+131*sin(a+.09),Y+143*cos(a+.09),gold,3)
  }
  d(300,Y,139,ink);d(300,Y,134,'#ffe3ae');d(300,Y,128,'#a64a5f')
  d(300,Y,119,'#ca5d69');d(300,Y,79,ink);d(300,Y,75,'#eebc7c')
  d(300,Y,70,milk)
  for(let k=0;k<16;k++){
   let a=k*PI/8,X=300+128*cos(a),y=Y+128*sin(a)
   d(X,y,6,ink);d(X,y,4,gold)
   if(k%2===0)star(300+96*cos(a),Y+96*sin(a),6,'#ffe5be')
  }
  const aim=target?103:64,ready=playing&&marks[i]==null
  if(ready){
   for(let j=0;j<32;j++){
    const a=j*PI/16
    d(300+aim*cos(a),Y+aim*sin(a),4,ink);d(300+aim*cos(a),Y+aim*sin(a),2.5,gold)
   }
   const rad=aim+( .71-beat)*100
   c.beginPath();c.arc(300,Y,rad,0,PI*2);c.strokeStyle=ink;c.lineWidth=9;c.stroke()
   c.strokeStyle=mint;c.lineWidth=5;c.stroke()
  }
  for(let side of [-1,1]){
   const X=300+side*(target?94:48),tip=Y+81-59*rebound
   l(300+side*204,335,X,tip,ink,16);l(300+side*204,335,X,tip,gold,10)
   d(X,tip,11,ink);d(X,tip,8,milk)
  }
  w(!playing?retry?'Replay':'Start':time<until?message:target?'Rim':'Center',300,Y,23,ink)
  for(let j=0;j<4;j++){
   const X=228+j*49
   d(X,29,15,ink);d(X,29,10,marks[j]==null?(j===i?gold:fog):marks[j]?mint:red)
  }
  if(!playing)s((retry?'Replay bar ':'Tap to start bar ')+(section+1)+' of 3 • '+needed+' hits needed')
  else s('Bar '+(section+1)+' of 3   •   '+strikes()+' of 4 beats'+(strikes()>=needed?'   •   Nice!':''))
 },tap(X,Y){
  if(!playing){start();return}
  const i=floor(pulse),r=hypot(X-300,Y-193)
  if(i>3||marks[i]!=null)return
  if(abs(pulse-i-.71)>(easy?.21:.155)){record(false,'Early');return}
  if(r>145||Number(r>78)!==beats[section][i]){record(false,'Miss');return}
  record(true,'Beat!')
 }}
})

scene('Bell Tower Echo','🔔','bells chimes clock song memory church echo',
'We got up early to hear the old clock strike six. The birds were louder than the bells, so you hummed the whole tune on the walk home, with a very convincing pigeon at the end.',
'The bell keeper has left three phrases for us.','The tower answers one last time, just for us.',
'Watch and listen, then tap the bells in the same order. Echo three phrases. Replay lets you hear the current phrase again.',
({r,d,l,w,n,s,hit,win,key,label,easy})=>{
 const score=[[0,2,1],[1,3,2,0],[2,1,1,0,3]]
 // Later phrases vary between gifts while their replay stays faithful.
 const offset=floor(Math.random()*4)
 for(let j=1;j<score.length;j++)score[j]=score[j].map(i=>(i+offset)%4)
 if(easy){score[1].pop();score[2].pop()}
 let phrase=0,entered=0,cursor=-.72,shown=-1,ring=-2,lit=-1,time=0,wrong=-1
 function rewind(){
  shown=-1;entered=0;cursor=-.85;lit=-1
 }
 function playBell(i){
  lit=i;ring=time;n(notes[i],.55);n(notes[i]+12,.28,.04)
 }
 return {draw(t,dt){
  time=t;cursor+=dt/(easy?.94:.75)
  let b=floor(cursor),melody=score[phrase]
  if(b>=0&&b<melody.length&&shown!==b){shown=b;playBell(melody[b])}
  const listening=b<melody.length
  label(t<wrong?'Listen again':listening?'Listen…':'Your turn   '+entered+' / '+melody.length,300,36,282)
  r(74,72,450,12,ink,4);r(77,73,444,5,gold,4)
  each(4,i=>{
   const X=120+120*i,on=i===lit&&t-ring<.56,swing=on?sin((t-ring)*24)*.19*(1-(t-ring)/.56):0
   at(X,77,1,()=>{
    l(0,2,0,41,ink,6);l(-1,4,-1,43,gold,3)
    if(on)for(let j of [-1,1])star(49*j,70,7+3*sin(17*t),milk)
    d(0,125,15,ink);d(-5,125,9,gold)
    r(-16,30,32,25,ink,6);r(-10,34,20,17,gold,5)
    d(0,75,40,ink);r(-40,74,80,43,ink)
    d(0,76,35,on?milk:pal[i]);r(-35,75,70,34,on?milk:pal[i])
    r(-28,64,6,31,'#fff9')
    r(-49,98,98,23,ink,8);r(-45,102,90,14,on?gold:pal[i],6)
    w(on?'♫':i+1,0,74,30,ink)
   },swing)
  })
  for(let k=0;k<melody.length;k++){
   const X=300+37*(k-(melody.length-1)*.5)
   d(X,235,12,ink);d(X,235,8,listening&&b===k?gold:k<entered?mint:fog)
  }
  key('Replay',300,302,171,59)
  s('Phrase '+(phrase+1)+' of 3 • '+(listening?'listen for '+melody.length+' bells':'repeat the phrase'))
 },tap(x,y){
  if(y>262&&abs(x-300)<100){rewind();return}
  let i=floor((x-60)/120)
  if(cursor<score[phrase].length||i<0||i>3||y<76||y>228)return
  if(i!==score[phrase][entered]){wrong=time+.77;n(46,.17);rewind();return}
  lit=i;ring=time;hit(120+i*120,148,notes[i])
  if(++entered===score[phrase].length){
   if(phrase===2){win();return}
   phrase++;rewind()
  }
 }}
})

scene('Radio for Two','📻','radio drive distance highway road trip car station long distance',
'Outside town the only radio station was playing a gardening show. You turned the volume all the way up for the bit on tomatoes, and now every summer I plant two on our balcony.',
'Three small stations are still broadcasting along this road.','The signal comes through clear as a summer morning.',
'Hold the brass dial and slide until the two waves line up. Stay tuned as the frequency drifts. Find three stations.',
({r,d,l,w,n,s,hit,win,box,label,easy})=>{
 let a=.5,i=0,h=0,down=false,age=0,lock=false
 const set=x=>{a=max(0,min(1,(x-108)/384))}
 const total=()=>[1.15,1.50,1.86][i]
 return {
  tap(x,y){if(y<155)return;down=true;set(x)},
  move(x,y){if(down)set(x)},
  up(){down=false},
  draw(t,dt){
   if(i>=3)return
   age+=dt
   const b=[.24,.80+.068*sin(age*1.34),.39+.136*sin(age*1.24)][i]
   const e=abs(b-a),tuned=e<(easy?.065:.039)
   if(tuned&&!lock&&down)n(58+i*3,.16)
   lock=tuned&&down
   h=lock?h+dt:max(0,h-1.35*dt)
   r(202,9,196,51,ink,11);r(217,22,166,32,gold,8)
   box(73,45,454,239,'#a95153')
   for(let j=0;j<4;j++)r(96,55+5*j,121,2,'#693449')
   for(let j=0;j<3;j++){d(442+j*27,61,9,ink);d(442+j*27,61,6,j<i?mint:j===i?gold:fog)}
   box(92,77,416,111)
   for(let k=0;k<10;k++)r(113+41*k,86,1,89,'#d9edff3d')
   for(let k=0;k<4;k++)r(102,96+22*k,395,1,'#d9edff3d')
   for(let [v,col] of [[b,milk],[a,mint]])for(let k=0;k<130;k++){
    let f=j=>130+34*sin(j*(.08+.171*v)+t*2.7)
    l(105+k*3,f(k),108+k*3,f(k+1),col,v===b?5:3)
   }
   l(108,230,492,230,ink,11)
   each(21,k=>l(108+k*19.2,199,108+k*19.2,k%5?207:216,milk,3))
   const X=108+384*a
   d(X,230,26,ink);d(X,230,22,gold);d(X,230,15,'#9e4749')
   l(X,230,X+15*sin(a*PI*2),230-15*cos(a*PI*2),milk,4)
   r(107,261,386,12,ink,4)
   if(h)r(110,264,h/total()*380,6,mint,4)
   label(!down?'Hold the dial':tuned?'In tune':a<b?'Slide right':'Slide left',300,320,244)
   s('Station '+(i+1)+' of 3   •   '+floor(min(1,h/total())*10)*10+'% locked')
   if(h>=total()){
    hit(300,120,64+i*3);h=0;age=0
    if(++i===3)win()
   }
  }
 }
})

scene('Ribbon Harp','🪕','harp guitar strings violin lesson pluck string concert',
'The first week I owned that blue guitar, you came by after work with a packet of glittery star stickers. You put them on the frets so I could find the notes to your favorite song.',
'Tie three chords into the loose strings of a little harp.','The last ribbon is humming with the wind.',
'Tap a string to move its bead down one step. Match all five stars, then sweep left to right in one stroke. Play three chords.',
({w,l,d,r,n,s,hit,win,label,easy})=>{
 let j=0,h=[],z=[],a=0,drag=false,pluck=[],time=0,last=-1
 const X=i=>130+85*i,Y=i=>118+76*i,ready=()=>z.every((v,i)=>h[i]===v)
 const setup=()=>{
  h=['01210','20112','12020'][j].split('').map(Number)
  z=h.map((v,i)=>(v+(i+j)%3)%3)
  pluck=Array(5).fill(-2);a=0;drag=false;last=-1
  s('Chord '+(j+1)+' of 3 • move the beads to the stars')
 }
 setup()
 function sweep(i){
  if(!drag||i!==a)return
  pluck[i]=time;hit(X(i),Y(h[i]),[60,62,64,67,72][i]+[0,-3,-5][j])
  if(++a===5){
   drag=false
   if(j===2)win()
   else{j++;setup()}
  }
 }
 return {
  tap(x,y){
   const i=round((x-130)/85)
   if(i<0||i>4||y<76||y>314)return
   if(ready()){
    if(i!==0){s('Begin on the left string');return}
    a=0;drag=true;last=x;sweep(0);return
   }
   z[i]=(z[i]+1)%3;pluck[i]=time
   n(55+i*3+z[i],.36)
   if(z[i]===h[i])hit(X(i),Y(h[i]),[60,62,64,67,72][i])
   if(ready())s('Start on the left • sweep across all five')
  },
  move(x,y){
   if(!drag)return
   if(y<58||y>331||x<last-68){drag=false;a=0;s('Keep your sweep on the strings');return}
   last=max(last,x)
   for(let k=a;drag&&k<=min(4,floor((x-106)/85));k++)sweep(k)
  },
  up(){if(drag&&a<5){drag=false;a=0;s('Sweep across all five in one stroke')}},
  draw(t){
   time=t
   label(ready()?'Sweep left to right':'Chord '+(j+1)+' / 3',300,35,287)
   r(83,81,434,228,'#171530cf',18)
   for(let y of [78,306]){
    r(82,y-9,436,21,ink,7);r(87,y-5,426,12,'#c7774e',6)
    r(90,y-5,420,3,gold)
    for(let k=0;k<5;k++){d(X(k),y,9,ink);d(X(k),y,5,gold)}
   }
   each(5,i=>{
    let x=X(i),y=Y(z[i]),jitter=t-pluck[i]
    const dx=jitter<.40?sin(jitter*62)*8*(1-jitter/.40):0
    const matched=z[i]===h[i]
    l(x,84,x+dx,y,milk,3);l(x+dx,y,x,299,milk,3)
    for(let j=0;j<3;j++)d(x,Y(j),5,'#fff7')
    d(x+dx,y,28,ink);d(x+dx,y,24,matched?mint:fog)
    d(x+dx-9,y-10,6,'#ffffffab')
    const targetY=Y(h[i])
    if(!matched){d(x,targetY,22,ink);d(x,targetY,19,'#743e59')}
    const corners=[]
    for(let j=0;j<10;j++){
     const a=j*PI/5,r=(j%2?7:16)+(matched?0:1.4*sin(t*5+i))
     corners.push(x+(matched?dx:0)+r*sin(a),targetY-r*cos(a))
    }
    poly(matched?ink:gold,...corners)
    if(!matched)r(x-3,targetY-6,4,5,milk)
    if(ready()&&i===a){
     const Yc=65+3*sin(t*6)
     poly(ink,x-14,Yc-9,x+14,Yc-9,x,Yc+10)
     poly(mint,x-9,Yc-7,x+9,Yc-7,x,Yc+6)
    }
   })
   r(187,320,226,34,'#231429df',8)
   w(ready()?'→   →   →   →   →':z.filter((v,i)=>v===h[i]).length+' / 5 tuned',300,337,21,milk)
  }
 }
})

scene('Side B','💿','vinyl record spin turntable album dance DJ shop flea market',
'We spent the last of our change on a scratched record from the folding table outside the library. The same three seconds played forever. You kept dancing until I lifted the needle and ruined it.',
'The old turntable needs a gentle hand to get spinning again.','A hidden track begins just as we lift the needle.',
'Drag along the gold groove in the arrow direction. Follow it around three tracks, lifting your finger whenever you need to.',
({c,d,w,l,r,n,s,hit,win,label,easy})=>{
 let previous=null,angle=0,j=0,inside=false,x=0,y=0,feedback='',flash=0
 const radius=()=>[119,79,104][j]||104,direction=()=>j===1?-1:1
 const required=()=>PI*(easy?1.13:1.95)
 function move(X,Y){
  const dist=hypot(X-300,Y-182)
  if(abs(dist-radius())>(easy?38:27)){
   previous=null;inside=false;flash=.35;feedback='Trace the gold groove'
   return
  }
  const a=atan2(Y-182,X-300)
  if(previous!==null&&j<3){
   const diff=atan2(sin(a-previous),cos(a-previous))*direction(),p=angle
   if(abs(diff)>1.15){
    flash=.39;feedback='Try a smoother turn';previous=null;return
   }
   angle=max(0,angle+diff)
   if(diff<-.055){feedback='Follow the arrow';flash=.36}
   if(floor(p*1.55)<floor(angle*1.55))n([55,59,62,67,66,62,69,67,59,62,67][floor(angle*1.55)%11]+2*j,.27)
   if(angle>=required()){
    j++;angle=0;previous=null;inside=false;flash=0;hit(X,Y)
    if(j===3)win()
    return
   }
  }
  previous=a;inside=true;x=X;y=Y
 }
 return {
  tap(x,y){previous=null;move(x,y)},move,
  up(){previous=null;inside=false},
  draw(t,dt){
   if(j>=3)return
   flash=max(0,flash-dt)
   const groove=radius(),dir=direction()
   r(94,13,467,337,'#361e37',19);r(99,18,457,324,'#a45d45',14)
   for(let k=0;k<12;k++)r(110,26+26*k,436,4,'#ffda924a')
   d(300,182,158,ink);d(300,182,151,'#82739d');d(300,182,145,'#191830')
   each(13,i=>{
    c.beginPath();c.arc(300,182,139-7*i,0,PI*2);c.strokeStyle=fog;c.lineWidth=2;c.stroke()
   })
   for(let k=0;k<4;k++){
    const a=dir*angle+k*PI/2
    c.beginPath();c.arc(300,182,98,a,a+.16);c.strokeStyle='#d7f8ff20';c.lineWidth=82;c.stroke()
   }
   d(300,182,51,pal[j]||mint);d(300,182,44,ink)
   // Pixel-cut arrow stays legible even in offline gifts without a symbol font.
   at(300,182,1,()=>{
    for(let k=0;k<18;k++){
     let a=k*.27-.55
     l(dir*24*cos(a),24*sin(a),dir*24*cos(a+.27),24*sin(a+.27),milk,6)
    }
    poly(milk,dir*11,-24,dir*(-10),-13,dir*(-10),-35)
   },dir*.09*sin(3*t))
   c.beginPath();c.arc(300,182,groove,0,2*PI);c.strokeStyle='#ffe19469';c.lineWidth=26;c.stroke()
   c.strokeStyle=gold;c.lineWidth=4;c.stroke()
   for(let k=0;k<6;k++){
    const a=dir*(k*PI/3+t*.56)
    at(300+groove*cos(a),182+groove*sin(a),1,()=>{
     l(-9,-7,2,0,ink,8);l(-9,7,2,0,ink,8)
     l(-9,-7,2,0,gold,4);l(-9,7,2,0,gold,4)
    },a+dir*PI/2)
   }
   c.beginPath();c.arc(300,182,151,-PI/2,-PI/2+dir*angle*2*PI/required(),dir<0);c.strokeStyle=mint;c.lineWidth=8;c.stroke()
   if(inside)d(x,y,11,mint)
   w('♪',119,173+18*sin(4*t),38,milk)
   l(510,63,484,222,ink,19);l(510,63,484,222,gold,13)
   l(484,222,449,260,ink,14);l(484,222,449,260,milk,8)
   d(449,260,10,ink);d(449,260,6,gold);d(510,63,21,ink);d(510,63,15,gold)
   label((j+1)+' / 3',94,53,114)
   s(flash?feedback:(j===1?'Counterclockwise':'Clockwise')+' • '+floor(10*angle/required())*10+'%')
  }
 }
})

scene('Matching Mittens','🧤','winter snow pair gloves christmas holiday coat scarf',
'We emptied the entire coat closet looking for my other mitten. In the end you wore my red one and gave me your blue one. The photos make us look like we planned to match.',
'The cloakroom has five pairs of mittens and no labels.','Every pair is tucked inside a winter coat.',
'Turn over two mittens at a time. Keep matching the stitched symbols until all five pairs are together.',
({look,c,guide,w,d,r,n,hit,win,label,key,s,easy})=>{
 let flip=each(10,i=>0),a=shuffle('0123401234'),open=[],wait=0,got=[],peek=easy?3:1.7
 let X=i=>120+i%5*91,Y=i=>134+floor(i/5)*123
 return {draw(t,dt){
 if(wait>0&&(wait-=dt)<=0){open.forEach(i=>flip[i]=1);open=[]}
 peek-=dt
 if(guide){const j=a.findIndex((v,i)=>!got.includes(i)&&!open.includes(i)&&(!open.length||a[open[0]]===v));if(j>=0)guide(X(j),Y(j))}
 label(peek>0?(look?'Remember the pictures':'Remember the stitches'):got.length/2+' / 5 pairs')
 a.forEach((v,i)=>{
 flip[i]=max(0,flip[i]-dt*4)
 let x=X(i),y=Y(i)-12*sin(PI*flip[i])+2*sin(2*t+i),lit=got.includes(i),face=lit||open.includes(i)||peek>0
 let col=lit?mint:face?milk:fog
 if(look){
  const scale=1-.83*sin(PI*flip[i])
  c.save();c.translate(x,y);c.scale(scale,1)
  r(-38,-52,76,106,ink,9);r(-35,-49,70,98,face?col:'#943757',7)
  if(face)studioPaint(c,pairPiece(look.key,+v),0,-5,64)
  else{
   r(-31,-45,62,90,gold,6);r(-29,-43,58,86,'#6d254a',5)
   pixelCharm('♥',0,0,41,t)
   for(let j of [-1,1])for(let k of [-1,1])d(j*23,k*36,2,gold)
  }
  if(lit)w('✓',0,34,19,ink)
  c.restore();return
 }
 r(x-31,y-49,61,92,col,29);r(x-35,y+27,70,20,col,7);d(x+26,y+4,16,col)
 w(face?'★♥♫☂☾'[+v]:'?',x,y-8,38,face?ink:milk)
 if(lit)w('✓',x,y+31,22,ink)
 })
 },tap(x,y){
 if(wait>0)return
 let i=a.findIndex((v,j)=>abs(x-X(j))<43&&abs(y-Y(j))<56)
 if(i<0||got.includes(i)||open.includes(i))return
 flip[i]=1;peek=0;open.push(i);n(61+3*a[i])
 if(open.length===2){
 if(a[open[0]]===a[i]){got.push(...open);open=[];hit(x,y);if(got.length===10)win()}
 else wait=.92
 }
 }}
})

scene('Lantern Census','🏮','fireflies lanterns lights blink festival summer camping night',
'The power went out halfway through dinner at the campground. We sat on the cooler counting little flashes by the water, and every time you got to ten you made up a new constellation for me.',
'The fireflies have agreed to blink for the night train.','Our count is in the conductor’s notebook.',
'Count the flashes, including repeats. Pick the total after each show. Tap Replay if you lose count.',
({guide,w,d,l,r,n,s,hit,win,label,pad,key,easy})=>{
 let j=0,z=-1,b,h,m,q,seq,lastCount=-1
 function setup(){z=-1;b=-1.2;h=-1;q=0;m=3+j+floor(Math.random()*3);if(m===lastCount)m=3+j+(m-j-2)%3;lastCount=m;seq=each(m,()=>floor(Math.random()*6))}
 setup()
 return {draw(t,dt){
 b+=dt/(easy?.89:.63);h=floor(b)
 if(h>=0&&h<m&&h!==z){z=h;n(66+seq[z]);q=.36}
 q-=dt
 if(h>=m)guide?.(pad(m-3,5,460),276)
 label(h<m?'Count every flash':'How many flashes?',234,39,300)
 key('Replay',465,41,131,63,milk,23)
 each(6,i=>{let x=105+78*i,y=146+27*sin(i*2+t),v=q>0&&seq[z]===i
 l(x,82,x,y,ink,3);d(x,y,33,ink);r(x-25,y-27,50,55,v?gold:fog,19)
 if(v){d(x,y,16,milk);w('✧',x,y+50,29,gold)}
 })
 if(h>=m)each(5,i=>key(i+3,pad(i,5,460),276,82,76))
 },tap(x,y){
 if(y<85&&x>387){b=-1.2;z=-1;q=0;return}
 if(h<m||y<233||y>320||x<70||x>=530)return
 if(3+floor((x-70)/92)!==m){b=-1.2;z=-1;s('Let’s count that one again.');return}
 hit(x,y);if(++j===3)win();else{setup();s(j+' / 3 shows counted')}
 }}
})

scene('Teacup Theatre','☕','cafe tea coffee magic cups sugar cafe date magician',
'At the café across from the station you hid a sugar cube under an espresso cup. You shuffled the cups so hard the spoons fell off the saucers. I still remember the waiter applauding when I guessed right.',
'Our little café magician has one more trick.','The sugar cube drops into a waiting cup.',
'Follow the cup with the sugar cube underneath. Tap it after the cups stop. Find it three times.',
({guide,d,r,l,w,n,s,hit,win,label,easy})=>{
 let j=0,a,turn,timer,h,m,pair,goal,last=-1
 function setup(){turn=0;timer=-2.2;a=[0,1,2];goal=floor(Math.random()*3);m=j+3;pair=[goal,(goal+1)%3]}
 setup()
 return {draw(t,dt){
 timer+=dt/(easy?1.15:.79)
 if(turn<m&&timer>=1){
 let [b,c]=pair;[a[b],a[c]]=[a[c],a[b]];turn++;timer=0;n(57+turn);pair=shuffle([0,1,2]).slice(0,2)
 if(turn===m&&a.indexOf(goal)===last){m++;pair=[last,(last+1)%3]}
 }
 if(turn===m)guide?.(155+146*a.indexOf(goal),196)
 label(timer<0?'Look closely':turn<m?'Follow the cup':'Which cup?')
 r(45,245,510,55,'#914c46',17);r(49,246,502,12,gold,7)
 if(timer<-.35){
 r(138+146*goal,212,34,34,milk,6)
 w('✧',120+146*goal,222+7*sin(t*9),25,gold)
 }
 a.forEach((v,i)=>{
 let u=pair.indexOf(i),k=turn<m&&timer>0&&u>=0?timer:0
 let x=155+146*(i+((pair[1-u]??i)-i)*(.5-.5*cos(k*PI)))
 let y=195+(u?-59:59)*sin(k*PI)+(timer<-.35?-56:0)
 d(x+42,y,29,red);d(x+42,y,18,ink);r(x-50,y-41,100,85,milk,24);r(x-56,y+33,112,16,red,7);w('♥',x,y,32,red)
 })
 },tap(x,y){if(turn<m||abs(y-195)>65)return
 let i=round((x-155)/146)
 if(i<0||i>2)return
 if(a[i]===goal){last=i;hit(x,y);if(++j===3)return win();s(j+' / 3 found')}else s('Keep watching the same cup.')
 setup()
 }}
})

scene('Postcard Twins','📮','postcard trip holiday souvenir letters traveling shop stamp',
'We picked the exact same postcard in two different shops on the pier. You drew a tiny dog beside the lighthouse on yours. I still turn mine over every so often to read your explanation of his hat.',
'The postmaster has mixed up two almost identical stamp albums.','The right stamps are heading out on the morning ferry.',
'Compare the albums. Tap the four mismatches in either album. A wrong pick undoes one match.',
({guide,w,d,r,n,s,hit,win,label,key,box,easy})=>{
 let changed=shuffle(each(9,i=>i)).slice(0,4),a=shuffle('★✿▲■♫☂♥☀◆'),hint=-1,rest=0,bad=-1
 const found=[]
 let x=i=>91+80*(i%3),y=i=>117+79*floor(i/3)
 return {draw(t,dt){
 if(changed.length)guide?.(x(changed[0]),y(changed[0]))
 label((4-changed.length)+' / 4 differences',240,41,277)
 rest=max(0,rest-dt);key('Hint',466,39,119,58,gold,24)
 for(let off of [0,268]){
 box(43+off,69,253,252);each(11,k=>d(60+off+22*k,317,3+k%2,2+2*sin(t*4+k)>3?gold:fog))
 a.forEach((v,i)=>{
 let X=x(i)+off,Y=y(i),odd=changed.includes(i)
 key(off&&odd?a[(i+4)%9]:v,X,Y,66,66,pal[i%4],36)
 if(rest>0&&bad===i){r(X-30,Y+23,60,5,'#b02b40',3);w('×',X+23,Y-22,18,ink)}
 if(found.includes(i)){d(X+21,Y+22,11,ink);w('✓',X+21,Y+22,16,mint)}
 if(odd&&hint===i)w('⌄',X,Y-40+5*sin(6*t),35,milk)
 })
 }
 },tap(X,Y){
 if(Y<71&&X>401){hint=changed[0];return}
 let i=a.findIndex((_,k)=>abs(Y-y(k))<37&&min(abs(X-x(k)),abs(X-x(k)-268))<38)
 if(i<0)return
 if(rest>0||found.includes(i))return
 if(!changed.includes(i)){bad=i;rest=.68;n(46);if(found.length)changed.push(found.pop());s('Same stamps. Compare a different pair.');return}
 found.push(i);bad=-1;rest=.31
 changed=changed.filter(v=>v!==i);hit(x(i),y(i));hit(x(i)+268,y(i),81)
 s('That’s a match.');if(!changed.length)win()
 }}
})

scene('Left on the Train','🧳','travel train luggage suitcase lost trip airport vacation packing',
'You carefully packed my suitcase the night before my first trip alone. At the station I found a ridiculous pair of yellow socks tucked in with my shoes and a note saying I should try to look local.',
'The red suitcase is exactly one souvenir lighter than it should be.','Everything is packed, including the socks.',
'Study the souvenirs and close the case. Drag the missing item back into the suitcase. Pack three cases.',
({guide,r,d,w,n,s,hit,win,box,key,label,pad,easy})=>{
 let j=0,a,b,m,open,h=0,age=0,lastPick=-1,lift=null
 const setup=()=>{a=shuffle(['🧦','🧸','🪁','🧢','🧶','🔑','🍊','📕','🎷','📸','👓','⏰']);m=floor(Math.random()*(4+j));b=shuffle([a[m],a[8],a[9]]);if(b.indexOf(a[m])===lastPick)b.push(b.shift());open=true;age=0}
 setup()
 return {draw(t,dt){
 h=min(1,h+4*dt);age+=dt
 if(!open)guide?.(pad(b.indexOf(a[m]),3),281)
 label(open?'Study the souvenirs':'What’s missing?')
 box(76,95,448,123,'#762c42');r(84,102,432,107,'#ce6261',14)
 each(4+j,i=>{let X=pad(i,4+j)
 d(X,156,31,milk);w(!open&&i===m?'?':a[i],X,156+3*sin(2*t+i),38,ink)})
 if(h<1)r(79,98,442,119*sin(PI*h),'#952c41',14)
 if(open)key('Close suitcase',300,282,254,71,gold,24)
 else{
 b.forEach((v,i)=>key(v,pad(i,3),281,118,77,lift?.[0]===i?gold:milk,41))
 if(lift){d(lift[1],lift[2],34,ink);d(lift[1],lift[2],30,gold);w(b[lift[0]],lift[1],lift[2],40,ink)}
 }
 },tap(x,y){
 if(y<239||abs(x-300)>210||h<.97)return
 if(open){if(abs(x-300)>127||age<.82){s('Study the souvenirs, then tap Close suitcase.');return}open=false;h=0;n(58);return}
 if(Math.abs(x-pad(floor((x-90)/140),3))>60||y>321)return
 lift=[floor((x-90)/140),x,y];s('Drag it into the red suitcase.')
 },move(x,y){if(lift)lift=[lift[0],x,y]},up(x,y){
 if(!lift)return
 let i=lift[0];lift=null
 if(x<68||x>532||y<75||y>226){s('Slide a souvenir up into the case.');return}
 if(b[i]===a[m]){lastPick=i;hit(x,y);if(++j===3)return win();s(j+' / 3 cases packed');setup()}
 else{open=true;age=0;setup();s('Try a new set. Watch which souvenir disappears.')}
 h=0
 }}
})

scene('Double Exposure','📷','photo picture photography festival camera portrait sunset night star moon',
'We balanced the camera on a stone wall to get a picture of the moon between the two chimneys. The timer went off while you were still climbing down. My favorite part is your sneaker in the corner.',
'The moon has just enough time to pose for three photographs.','Three silver prints slide out of the camera.',
'Drag the viewfinder over the wandering moon and keep it centered until the photo develops.',
({c,r,l,w,d,s,hit,win,label,easy})=>{
 let x=300,y=180,j=0,h=0,glint=0,set=(X,Y)=>{x=X;y=Y}
 return {tap:set,move:set,draw(t,dt){
 let a=t*(.61+.19*j),u=300+178*sin(a),v=196+86*sin(a*1.5)
 d(u,v,41,'#ffe2a052');d(u,v,30,gold);d(u+11,v-5,25,ink)
 each(3,i=>w('✦',u+11+i*6,v+9-11*i,15,milk))
 let aligned=near(x,y,u,v,easy?59:38)
 h=max(0,h+dt*(aligned?1:-1.15))
 let col=aligned?mint:milk
 for(let l1 of [-1,1])for(let l2 of [-1,1]){
 let X=x+60*l1,Y=y+60*l2
 l(X,Y,X-25*l1,Y,col,6);l(X,Y,X,Y-25*l2,col,6)}
 d(x,y,4,col);r(x-62,y-78,h*101,10,mint,5)
 if(h>=1.2&&t>glint&&j<3){hit(x,y,83);glint=t+1.1;j++;h=0;if(j===3)win()}
 if(t<glint){let k=glint-t
 r(448-180*k,73+63*k,103,119,milk,3);d(500-180*k,120+63*k,37,ink);d(500-180*k,120+63*k,21,gold)}
 label('Prints   '+j+' / 3',300,38,207)
 }}
})

scene('Hidden in the Marquee','🎟️','movie cinema show film theater tickets popcorn spelling movie date',
'We had the whole midnight screening to ourselves. You held my jacket while I tried to get the last piece of popcorn out of the lining, and someone in the projection booth turned the lights back on for us.',
'The movie titles have slipped between the lights on the marquee.','The lobby bulbs come back on one row at a time.',
'Find STAR, FILM and LOVE. Tap the first and last letter of each word in a straight line.',
({r,d,w,l,s,n,hit,win,key,label,easy})=>{
 let a='ASBLDFBTCOZIWAQVRLNRIEPM',targets=[[1,19,'STAR'],[5,23,'FILM'],[3,21,'LOVE']],select=-1,got=[],hint=-1
 const X=i=>116+(i%6)*74,Y=i=>98+floor(i/6)*70
 return {draw(t){
 for(let x of [58,542]){
 r(x-9,72,18,264,ink,6)
 each(11,k=>d(x,83+k*24,5,cos(t*5+k)>0?gold:red))}
 targets.forEach(([u,v,z],i)=>key(z,149+i*118,36,106,47,got.includes(i)?mint:milk,23))
 key('Hint',494,36,92,47,gold,22)
 each(24,i=>{let ok=got.some(j=>{let [u,v]=targets[j];return each(4,k=>u+(v-u)*k/3).includes(i)})
 key(a[i],X(i),Y(i),65,62,i===select?red:ok?mint:milk,30)
 if(i===hint)d(X(i),Y(i)+21,5+2*sin(t*5),red)})
 },tap(x,y){
 if(y<=64&&x>438){let [u,v]=targets.find((q,i)=>!got.includes(i));hint=select===u?v:u;return}
 let i=each(24,j=>j).find(j=>abs(x-X(j))<=36&&abs(y-Y(j))<=34)
 if(i===undefined)return
 if(select<0){select=i;hint=-1;n(67);return}
 let k=targets.findIndex(([u,v])=>i===v&&select===u||i===u&&select===v)
 select=hint=-1
 if(k<0||got.includes(k)){s('Try another straight line.');return}
 got.push(k);hit(x,y);s(targets[k][2]+' is lit up!');if(got.length===3)win()
 }}
})

scene('Fridge Poetry','📝','poem poetry words fridge kitchen breakfast note birthday home',
'The first morning in the new apartment we ate cereal out of mugs and wrote each other poems with the plastic letters from the moving box. Yours stayed on the fridge for nearly two years, missing one vowel.',
'Someone slammed the fridge too hard and the poem came apart.','One last magnet holds the poem in place.',
'Remember the little poem. Tap the shuffled magnets in order. Peek if a word slips away.',
({guide,r,w,d,s,hit,win,key,label,pad,easy})=>{
 const verses=['You put the sun','in my coffee cup','and called it breakfast']
 let j=0,a,b,k,peek
 function setup(){a=verses[j].split(' ');b=shuffle(a);if(b.join(' ')===verses[j])b.reverse();k=0;peek=true}
 setup()
 return {draw(t){
 if(!peek&&guide){let i=b.indexOf(a[k]);if(i>=0)guide(183+231*(i%2),243+70*floor(i/2))}
 label('Line '+(j+1)+' / 3',300,36,168)
 r(72,74,466,127,milk,7);r(177,67,58,18,red+'ce',4)
 w(peek?verses[j]:a.slice(0,k).join(' ')+' …',305,128,29,ink)
 w('✿',474,173+4*sin(t*3),30,fog)
 if(peek)key('Mix the words',300,274,265,73,gold,26)
 else{
 key('Peek',140,37,106,53,gold,23)
 b.forEach((str,i)=>{if(str)key(str,183+231*(i%2),243+70*floor(i/2),213,60,pal[i],26)})
 }
 },tap(x,y){
 if(peek){if(y>=226)peek=false;return}
 if(x<200&&y<75){peek=true;return}
 if(y<210||y>347||x<72||x>529)return
 let i=(x<299?0:1)+(y>278?2:0)
 if(!b[i])return
 if(b[i]!==a[k]){s('Peek at this line and try the next word again.');return}
 hit(x,y,60+k*4);b[i]=''
 if(++k===4){if(++j===3)return win();setup();s('A new line for the fridge.')}
 }}
})

scene('Lost and Lettered','🪧','beach ocean sand boardwalk shell sunshine island lighthouse seaside',
'At the end of the pier, a gust blew my hat straight into the water. You found a postcard with the same view in the souvenir shop and drew the smallest blue hat floating between the boats.',
'The salt air has erased three little signs along the pier.','The way to the water is easy to find again.',
'Use each clue to guess the missing letters. Tap the alphabet tiles. Wrong guesses cost nothing.',
({s,w,r,l,d,n,hit,win,key,label,easy})=>{
 let words=['SHELL','WAVES','SUNSET'],clues=['A small home for a crab','Ridges that break on the shore','The sky at the end of the day'],j=0,chosen=''
 let X=i=>116+61*(i%7),Y=i=>141+58*floor(i/7)
 return {draw(t){
 let a=words[j]||''
 label(clues[j]||'You did it!',300,34,452)
 each(3,i=>{let X=443+39*i,y=317+6*sin(i+t*3)
 d(X,y,17,ink);w(i<j?'★':'☆',X,y,23,gold)})
 each(2,i=>{let X=94+410*i
 l(X,45,X+37-74*i,86,ink,6)
 d(X,46,9,gold)})
 r(120,62,360,45,'#633c39',10)
 each(a.length,i=>{let v=a[i]
 w(chosen.includes(v)||easy&&v===a[0]?v:'_',300+(i-(a.length-1)/2)*48,84,30,milk)})
 each(26,i=>{let v=String.fromCharCode(65+i)
 key(v,X(i),Y(i),55,51,chosen.includes(v)?a.includes(v)?mint:'#b6969b':milk,25)})
 },tap(x,y){
 let i=each(26,q=>q).find(q=>abs(x-X(q))<30.5&&abs(y-Y(q))<29)
 if(i===undefined)return
 let v=String.fromCharCode(i+65),a=words[j]
 if(chosen.includes(v))return
 chosen+=v
 if(!a.includes(v)){s('No '+v+' here. Try another letter.');n(52);return}
 hit(x,y);s(v+' belongs here!')
 if([...a].every((u,i)=>chosen.includes(u)||easy&&u===a[0])){
 if(++j===3)return win()
 chosen='';s(a+' restored! '+j+' / 3')
 }
 }}
})

scene('Paper Chain','🔗','words game road trip holiday car family long drive bridge',
'We were stuck on the bridge for a whole hour with my little brother asleep between us. We whispered our word game back and forth until you came up with “xylophone” for the third time and started shaking with silent laughter.',
'A paper chain needs six links to span the river.','The little bridge can carry us all the way across.',
'Start with MOON. Each word begins with the last letter of the word before. A mismatch unhooks the last link.',
({guide,d,w,l,r,s,n,hit,win,key,label,easy})=>{
 let b=shuffle(['NEST','TREE','ECHO','OPEN','NIGHT','TIDE']),chain=['MOON'],used=[]
 let X=i=>160+145*(i%3),Y=i=>201+91*floor(i/3)
 function valid(last,left){return !left.length||left.some(i=>b[i][0]===last&&valid(b[i].slice(-1),left.filter(j=>i!==j)))}
 return {draw(t){
 if(guide){let i=b.indexOf(['NEST','TREE','ECHO','OPEN','NIGHT','TIDE'][chain.length-1]);if(i>=0)guide(X(i),Y(i))}
 label(chain.at(-1)+'   ·   Next starts with '+chain.at(-1).slice(-1),300,42,378)
 each(7,i=>{let x=106+65*i,y=109+7*sin(t*3+i*.6)
 if(i)l(x-67,y,x,y,ink,8)
 d(x,y,24,ink);d(x,y,18,i<chain.length?mint:fog)
 if(i<chain.length)w(chain[i][0],x,y,22,ink)})
 b.forEach((v,i)=>key(v,X(i),Y(i),134,74,used.includes(i)?mint:easy&&v[0]===chain.at(-1).slice(-1)?gold:milk,24))
 },tap(x,y){
 let i=b.findIndex((v,k)=>abs(x-X(k))<69&&abs(y-Y(k))<40)
 if(i<0||used.includes(i))return
 if(b[i][0]!==chain.at(-1).slice(-1)){n(49);if(used.length){chain.pop();used.pop()}s('Find a word that starts with '+chain.at(-1).slice(-1));return}
 let left=b.map((v,k)=>k).filter(k=>k!==i&&!used.includes(k))
 if(!valid(b[i].slice(-1),left)){s('Save that word for a later link.');return}
 used.push(i);chain.push(b[i]);hit(x,y,58+used.length*3)
 if(used.length===6)win()
 }}
})

scene('Sunday Crossings','📰','crossword sunday morning newspaper puzzles breakfast cafe brunch family grandma',
'You always left the easy clues in the Sunday crossword for me. I only figured it out when I stopped by early and caught you erasing three answers as soon as you saw me coming up the steps.',
'We have time for three tiny crosswords before the kettle boils.','We finish the crossword in the same handwriting.',
'Tap a blank square, then choose its letter. Finish all three tiny crosswords.',
({w,r,s,hit,win,key,label,pad,easy})=>{
 let sets=[
 ['MCATP','CARTPMX','A pet that purrs','A folded guide'],
 ['CSUNP','SUITENG','Daytime star','A mug'],
 ['PTEAN','BATENRY','A hot drink','A writing tool']
 ]
 let j=0,letters,cells,given,k,across,down
 function setup(){[cells,letters,across,down]=sets[j];given=[cells[0],'','','',cells[4]];k=1}
 setup()
 const X=[176,101,176,251,176],Y=[62,139,139,139,216]
 return {draw(t){
 w('✎',250+4*sin(5*t),213,46,gold)
 each(5,i=>key(given[i]||'·',X[i],Y[i],68,69,i===k?gold:given[i]?mint:milk,33))
 label('Across',432,56,214);label(across,432,102,214)
 label('Down',432,174,214);label(down,432,220,214)
 each(7,i=>key(letters[i],pad(i,7,445),302,57,70,easy&&letters[i]===cells[k]?gold:milk,26))
 },tap(x,y){
 if(y<262){let i=X.findIndex((u,j)=>abs(x-u)<36&&abs(y-Y[j])<36);if(i>=0&&!given[i])k=i;return}
 let i=floor((x-77.5)*7/445)
 if(i<0||i>=7)return
 if(letters[i]!==cells[k]){s('Check the clue for the gold square.');return}
 hit(X[k],Y[k]);given[k]=cells[k];k=given.indexOf('')
 if(k===-1){if(++j===3)win();else{setup();s('Puzzle '+(j+1)+' / 3')}}else s('That fits. Try the next gold square.')
 }}
})
})();

;family=4;
;(()=>{
const {sin,cos,hypot,abs,PI,floor,round,min,max}=Math,Q=PI*2,I='#392442',W='#fff7de',R='#e6525e',O='#ffbd52',M='#6de3bf',P='#ec9fc1',B='#7b88df',each=(n,f)=>{for(let i=0;i<n;i++)f(i)},cl=(x,a,b)=>max(a,min(b,x)),near=(x,y,a,b,r=40)=>hypot(x-a,y-b)<r
// Keep the cut-paper inlays, but trace the edges at screen resolution.
function chip(x,y,w,h,ink){rect(x,y,w,h,ink,min(.81,w*.2,h*.2))}
function disc(x,y,rx,ry,ink){oval(x,y,rx,ry,ink)}
function rim(x,y,w,h,color){rect(x,y,w,h,color,11)}
function flecks(x,y,d,n,pal){
 each(n,i=>{let h=i*2.399,r=d*Math.sqrt((i+1)/n);chip(x+r*cos(h)-4,y+r*sin(h)-2,i%2?8:4,i%2?4:8,pal[i%pal.length])})
}
function bench(x,y,w,h){
 rim(x,y,w,h,I);rim(x+4,y+4,w-8,h-8,'#80404b');rim(x+5,y+4,w-10,h-17,'#c67551')
 chip(x+9,y+4,w-18,4,'#ffcd89')
 for(let j=13;j<h-18;j+=6)for(let i=0;i<5;i++){let a=(j*19+i*83)%(w-42);chip(x+10+a,y+j,7+(i*j)%19,2,i%2?'#ad5946':'#ed985f')}
}
function glint(x,y,ink=W){chip(x-2,y-7,4,14,ink);chip(x-7,y-2,14,4,ink)}
function pearl(x,y,d,col,shade){
 disc(x,y+2,d,d,I,3);disc(x,y,d-3,d-3,shade,3);disc(x-2,y-3,d-5,d-6,col,3)
 chip(x-d*.5,y-d*.56,d*.44,4,W);chip(x-d*.57,y-d*.44,4,5,W)
}
function stamp(glyph,x,y,size,ink){
 if(glyph==='✦'){each(7,i=>{let r=[1,2,4,7,4,2,1][i]*size/16;chip(x-r,y+(i-3)*size/8,2*r,size/8+1,ink)});return}
 if(glyph==='★'||glyph==='♥'||glyph==='✿'){pixelCharm(glyph==='★'?'⭐':glyph==='♥'?'♥':'🌸',x,y,size);return}
 if(glyph==='●'){disc(x,y,size*.29,size*.29,ink,2);return}
 if(glyph==='◆'){each(9,i=>{let r=(5-abs(4-i))*size/14;chip(x-r,y+(i-4)*size/14,2*r,size/14+1,ink)});return}
 if(glyph==='✓'){for(let i=0;i<10;i++)chip(x+(i-5)*size/14,y+(3-abs(i-3.5))*size/10,5,5,ink)}
}
function topping(i,x,y){
 if(i===0){pearl(x,y,26,'#ff6154','#be2742');each(5,j=>{chip(x+12*cos(j*1.257)-3,y+12*sin(j*1.257)-2,6,5,'#ffba69')})}
 if(i===1){each(7,j=>{let z=[6,11,14,16,14,10,5][j];disc(x+6*j-18,y+18-j*6,z,z,'#1a765d',3)});each(7,j=>{let z=[3,7,11,12,10,7,3][j];disc(x+6*j-20,y+15-j*6,z,z,'#64c764',3);chip(x+6*j-20,y+16-j*6,6,5,'#c9ed79')})}
 if(i===2)each(3,j=>{let a=x+16*cos(j*Q/3),b=y+16*sin(j*Q/3);pearl(a,b,14,'#855067',I);disc(a,b,5,5,'#ffd389',2)})
}
function food(f,x,y,d,t=0){
 if(pixelCharm(f,x,y,d,t))return
 c.save();c.translate(round(x),round(y));c.scale(d/40,d/40)
 if(f==='🍅'||f==='🍋'){
 let lemon=f==='🍋';pearl(0,3,17,lemon?'#ffe346':'#ff5548',lemon?'#ef9629':'#c02846')
 chip(-9,-12,20,5,'#21764b');chip(-3,-18,6,12,'#67bc54')
 }else if(f==='🫐')each(3,i=>pearl([-9,9,0][i],[-5,-5,8][i],11,'#9594ff','#3a459b'))
 else if(f==='🍫'){rim(-15,-18,30,36,I);each(6,i=>{let a=-12+13*(i%2),b=-15+floor(i/2)*10;chip(a,b,11,9,'#9d4f3c');chip(a,b,9,3,'#f7a065')})}
 else if(f==='🌽'){disc(0,0,13,20,I,2);disc(0,0,10,18,O,2);each(12,i=>chip(-8+i%3*6,-13+floor(i/3)*7,5,5,'#fff677'));each(5,i=>{for(let j of [-1,1])chip(j*(14-i*3)-3,3*i,7,7,'#36996c')})}
 else if(f==='🥬'){for(let i of [-1,1,0]){pearl(i*9,i?1:-7,12,'#89d85e','#22845a');chip(i*8-3,0,6,14,'#cef590')}chip(-10,10,20,7,W)}
 else if(f==='🍒'){for(let j of [-1,1]){each(5,i=>chip(j*i*2-2,-18+i*4,5,6,'#2d7950'));pearl(j*10,6,11,'#ff495d','#a72449')}}
 c.restore()
}
function make(icon,title,tags,example,story,ending,goal,start){
add({icon,title,tags,example,story,ending,goal,build(g){
let {rect:r,dot:o,line:l,text:w,c}=g,E=g.easy,T=0,C=0,X=52,F=0,D=false,touch=null,hint='',stake=0,spark=[]
const s=str=>{if(!D&&hint!==str){hint=str;g.say(str)}}
function a(x,y,end=false){spark.push({x,y,k:0});g.fx(x,y,M);g.tone(65+C++%8);F=.42;stake=.5;if(end&&!D){D=true;g.say('All done!');g.win()}}
function button(x,y,label,color=W,width=94){
 let X=x-width/2;rim(X,y-30,width,65,I);rim(X+4,y-27,width-8,56,color===M?'#338777':'#b87760');rim(X+4,y-27,width-8,48,color)
 chip(X+10,y-24,width-20,4,'#ffffffaa');chip(X+6,y-16,3,21,'#ffffff88')
 if(['🍅','🌽','🥬'].includes(label))food(label,x,y-2,41,T)
 else w(label,x,y,25,I)
}
function animal(x,y,j,z=1){pixelCharm(['🧸','🐈','🐰'][j],x,y,84*z,T+j)}
let [draw,tap,move,up]=start({look:g.look,r,o,l,w,c,E,s,a,button,animal})
function input(f,x,y){if(D)return;if(Number.isFinite(x)&&Number.isFinite(y)){touch=[x,y];F=.3}if(f)f(Number.isFinite(x)?x:touch?.[0]??0,Number.isFinite(y)?y:touch?.[1]??0)}
return {draw(t,d){
T+=d; F=max(0,F-d);bench(-12,309,624,57)
stake=max(0,stake-d)
draw(T,d)
let to=touch?cl(touch[0]*.11,33,62):44,walk=abs(X-to)>2
X+=(to-X)*min(1,d*10)
if(touch&&F>0)each(6,i=>{let k=i*Q/6,u=40-F*72;o(touch[0]+u*cos(k),touch[1]+u*sin(k),F*12,W)})
spark=spark.filter(v=>{
v.k=min(1,v.k+d*2.3);let h=v.k*v.k,x=v.x+(X-v.x)*h,y=v.y+(266-v.y)*h-54*sin(PI*v.k)
o(x,y,11*(1-h),O);o(x,y,6*(1-h),W)
return h<1
})
g.pilot(X,339-abs(sin(T*4))*3-12*sin(stake*Q),1.38,stake?'cheer':walk?'run':F?'throw':'idle',touch&&touch[0]<X?-1:1)
},tap:(x,y)=>input(tap,x,y),move:(x,y)=>input(move,x,y),up:(x,y)=>input(up,x,y)}
}})
}
make('🍪','Golden minute','cookies oven bake baking chocolate chips',
'The first snow came while the cookies were in the oven. We forgot the timer taking pictures of our footprints. You shaved the burnt bottoms off with a cheese grater and packed two in my coat pocket for the walk home.',
'The first snow is falling and six cookies are almost ready.',
'Two warm cookies disappear into the pilot’s coat.',
'Tap the tray to begin. Watch the rims. Tap when a cookie turns gold. An early tap cools it down. Save all six.',
({look,r,o,w,E,s,a,button})=>{
let v=[0,-2,-1,-4,-3,-5],n=0,bake=false,cooling=0
return [(t,d)=>{
rim(90,16,466,282,I);rim(96,21,454,268,'#88526a');rim(97,20,452,258,'#cca191')
rim(105,28,436,242,'#72435a');rim(111,34,424,230,'#9b5c56')
each(3,i=>{chip(121+i*146,24,68,4,W);chip(137+i*140,274,35,4,'#efa66e')})
each(6,i=>{
let x=183+i%3*137,y=95+125*floor(i/3),u=v[i]
if(bake&&u<9)v[i]=u>(E?3.5:3.05)?-.6:u+d*(E?.78:1)
let h=cl((u+3)/5,0,1)
disc(x,y+2,55,54,'#d98760');disc(x,y,55,54,u>=2?O:'#663849')
disc(x,y-2,48,47,'#844655');flecks(x,y,44,18,['#d68557','#ba6861','#f8ac69'])
if(u<10){c.save();c.translate(x,y);c.scale(i%2?-1:1,1);if(!studioPaint(c,look,0,0,79+23*h,(i-2)*.09))pixelCharm('🍪',0,0,72+26*h,u>=2?t:0);c.restore()}
each(11,j=>{if(j<h*11)chip(x+50*sin(j*Q/11)-3,y-50*cos(j*Q/11)-3,6,6,O)})
if(u>=2){if(u===10){disc(x,y,22,22,M);stamp('✓',x,y,36,I)}else{pixelCharm('⭐',x,y,51+sin(t*7)*4,t);glint(x+25,y-23+4*sin(t*7))}}

});if(!bake)button(314,159,look&&['dip','bonbon'].includes(look.key)?'Start dipping':'Start baking',M,195);cooling-=d;s(cooling>0?'Too soon! Wait for the gold rim.':n+(look?' of 6 ready':' of 6 baked'))
},(x,y)=>{if(!bake){bake=true;return}each(6,i=>{
if(near(x,y,183+i%3*137,95+125*floor(i/3),61)&&v[i]<9){
 if(v[i]>=2){v[i]=10;a(x,y,++n===6)}else{v[i]=min(v[i],.5);cooling=.78}}
})}]})
make('🍕','Half and half','pizza toppings pepperoni basil olives',
'At our first apartment we baked a pizza on the back of a roasting pan. You put olives on exactly half, right up to an imaginary border, then quietly traded slices when I decided I liked them after all.',
'The pie has three toppings and eight different requests.',
'The pilot slides eight perfect slices into the box.',
'Choose a topping on the right, then tap slices with its matching symbol. Fill all eight.',
({w,o,l,s,a,button})=>{
let k=0,n=0,drop=[],err=0,m=[1,0,2,1,0,2,0,1],f=['●','◆','✦'],b=[R,'#209c75',I]
return [(t,d)=>{
err=max(0,err-d)
for(let [y,d,k] of [[177,164,I],[175,160,'#963843'],[168,160,'#d86a34'],[164,155,'#ffac46'],[163,146,'#ffd776'],[169,140,'#c53d37'],[169,133,'#fcab3a'],[169,126,'#ffe58e']])disc(252,y,d,d,k)
each(57,j=>{let a=j*Q/57,x=252+148*cos(a),y=165+148*sin(a)
 chip(x-5,y-2,9,j%3===0?8:4,['#ffda79','#cc6336','#ffedaf'][j%3])
 if(j%2)disc(252+125*cos(a),169+125*sin(a),9+j%7,9+j%7,'#ffe58e')
})
flecks(252,169,127,172,['#ffb346','#fff1af','#ea7e37','#ffcd57','#f5ac42','#ffca55','#a2b24a'])

each(8,i=>{
let h=i*PI/4,x=252+96*cos(h),y=169+96*sin(h),j=abs(m[i]+1)-1
each(39,j=>{let a=252+j*4*cos(h+.393),b=169+j*4*sin(h+.393);chip(a-3,b,6,6,'#fff4b2');chip(a-2,b-2,5,5,'#ac4a37')})
o(252+146*cos(h),169+146*sin(h),5,'#e89032')
if(m[i]<0){
drop[i]=max(0,drop[i]-d);y-=drop[i]*145
topping(j,x,y)
}else {disc(x,y,24,24,'#ce7841');disc(x,y-3,23,23,W);stamp(f[j],x,y-3,34+3*sin(t*4),b[j])}
});each(3,i=>{button(510,85+87*i,'',i===k?M:W,113);stamp(f[i],486,83+87*i,28,b[i]);c.save();c.translate(532,82+87*i);c.scale(.7,.7);topping(i,0,0);c.restore()})
s(err?'Match the symbol with a topping':n+' of 8 • '+['Tomato','Basil','Olive'][k])
},(x,y)=>{
if(x>433)k=cl(round((y-85)/87),0,2)
else if(near(x,y,252,169,160)){
let i=(round(Math.atan2(y-169,x-252)*4/PI)+8)%8
if(m[i]===k){drop[i]=.32;m[i]=-k-2;err=0;a(x,y,++n===8)}else if(m[i]>=0)err=1
}
}]})
make('☕','The window seat','coffee barista mocha latte cafe cappuccino tea',
'All the other chairs were upside down on the tables. You saved the window seat for me and drew two tiny houses in the steam on the glass. I added a crooked bridge between them with my little finger.',
'Three neighbors are waiting for their usual coffees.',
'Three hands wave goodbye through the misted glass.',
'Hold to pour and release inside the mint band. Leave a little room for the last drops. Fill all three.',
({look,r,l,o,w,E,a,s})=>{
const palette=flavorBook[look?.flavor]
let n=0,u=0,v=0,h=0,b=0
return [(t,d)=>{
let goal=[120,170,87][n]||87,y=276-goal
v=cl(v+(h?440:-355)*d,0,E?70:95);u+=v*d
r(201,8,194,42,I,10);r(279,39,38,29,O,7);if(v)r(292,62,12,24,palette?.[2]||'#773627')
r(379,121,83,112,W,27);r(390,142,49,73,I,14);chip(449,147,8,65,'#eeb99b');chip(414,128,29,6,'#ffe3c4')
r(195,74,212,221,W,29);r(210,84,182,192,'#dbb991',17)
chip(199,94,7,167,'#fed4be');chip(394,98,8,164,'#e6998b')
chip(216,282,169,7,'#dfa094');chip(215,89,170,8,'#b88b74')
each(8,i=>{chip(368,104+i*22,i%2?10:18,4,'#b4836a')})
r(210,276-min(u,192),182,min(u,192),palette?.[1]||'#9f5034')
if(u>15)chip(212,285-u,177,u-10,palette?.[2]||'#833c34')
chip(220,100,8,153,'#fff8e24d');chip(232,103,5,55,'#fff8e252')
if(!studioPaint(c,look,301,231,75))pixelCharm('♥',301,239,42,t);if(v)r(292,82,12,max(1,194-u),palette?.[2]||'#773627')
if(u>23){
r(210,276-min(u,192),182,16,'#ffddb3',7)
each(8,i=>{let k=(i*.117+.4*t)%1;o(223+i*22+3*sin(8*k),274-u-k*58,5+4*k,'rgba(255,255,255,'+(.72-k*.7)+')')})
}
each(3,i=>o(251+i*43,22,8,n>i?M:O))
r(210,y-19,182,38,'#56ffbd99');l(186,y,411,y,M,5)
r(88,36,79,43,I,14);w(min(n+1,3)+' / 3',128,59,26);s(b>0?'A little less this time':h?'Pouring…':u>0?'Top it up a little':'Hold anywhere to pour');b-=d
if(u>goal+19){b=1;u=v=h=0}
else if(!h&&!v&&u>=goal-19){u=0;a(300,y,++n===3)}
},()=>h=1,null,()=>h=0]})

make('🥞','Sunday flips','pancake pan breakfast brunch syrup',
'You wanted to flip the pancake high enough to impress my little brother. It folded itself around the spatula instead. He clapped so hard you did it again, and now all our Sunday pancakes come folded like letters.',
'Can our pilot flip a pancake without folding it in half?',
'The last pancake lands flat and gets a syrup smile.',
'Tap to flip, then drag the pan or tap under the falling pancake. Catch it three times.',
({o,w,l,r,s,a,E})=>{
let p=290,x=p,h=0,v=0,n=0,j=0,miss=0
return [(t,d)=>{
miss=max(0,miss-d);if(h>0){v+=450*d;h-=v*d;x+=j*d
if(x<110||x>556){j=-j;x=cl(x,110,556)}
if(h<=0){h=0;if(abs(x-p)<(E?84:56))a(p,241,++n===3);else miss=1}
}else x=p
if(h>0){each(8,i=>o(x,251-i*h/10,2+sin(t*9+i),W))}
l(p-22,267,p-123,232,I,18);l(p-44,257,p-123,230,'#9b4a44',10);l(p-54,252,p-118,230,O,4)
rim(p-76,244,152,33,I);rim(p-70,248,140,22,'#494375');chip(p-68,251,136,6,B);chip(p-58,251,32,4,W)
let k=10+16*abs(cos(6*h/175)),y=239-h-k
disc(x,y+6,48,k+3,I,3);disc(x,y+5,45,k,'#aa5331',3);disc(x,y,45,k,'#ffce65',3);disc(x,y,38,k*.78,'#df7f38',3)
disc(x,y,29,k*.62,'#9e432b',3);chip(x-9,y-6,19,13,O);chip(x-9,y-8,18,10,'#fff7ad')
each(3,i=>{disc(240+i*59,322,23,23,I);if(i<n)pixelCharm('🥞',240+i*59,322,38,t);else w('·',240+i*59,322,27)})
;s(h?'Move under it!':miss?'So close! Tap to flip again':n+' caught • Tap to flip')
},x1=>{if(h)p=cl(x1,106,556);else {v=-383;h=1;j=[150,-179,213][n]||132}},x1=>p=cl(x1,106,556)]})
make('🍨','Sundae express','ice cream sundae recipe dessert scoop gelato mint',
'We had to run to catch the ferry with a paper cup of gelato between us. By the time we made it upstairs the flavors had melted together. You asked for a straw and handed me the first sip.',
'The ferry is leaving soon and there are three orders left.',
'The pilot carries three sundaes onto the ferry.',
'Build each sundae in ticket order from the left. Tap a flavor as it rolls past on the belt.',
({look,r,w,s,o,a})=>{
let n=0,k=0,cool=0,mistake=0,f=['🍓','🍋','🍫','🫐'],b=[P,O,'#a46543',B],p=[[0,2,1],[3,0,0],[1,3,2]],z=[]
const scoops=look?[look.flavor,...['strawberry','lemon','cocoa','blueberry','mint'].filter(q=>q!==look.flavor&&flavorBook[q][2]!==flavorBook[look.flavor][2]).slice(0,3)]:null
if(look){
 p=[[0,2,1],[3,0,0],[1,3,0]]
 b=scoops.map(q=>flavorBook[q][1]);f=scoops.map(q=>flavorBook[q][0])
}
function scoop(i,x,y,size,t){
 if(!look)return food(f[i],x,y,size,t)
 studioPaint(c,{kind:'topping',flavor:scoops[i]},x,y,size)
}
return [(t,d)=>{
mistake=max(0,mistake-d);if(cool>0&&(cool-=d)<=0){k=0;n++}
rim(109,11,372,67,I);rim(114,16,362,56,W);w(n+1,161,43,28,I);p[n].forEach((j,i)=>{let x=231+i*91;if(i<k)stamp('✓',x,42,31,I);else scoop(j,x,43,45,t)})
r(223,190,141,41,'#b2ebfa',23)
r(228,194,131,12,W,6);r(274,219,40,17,B,8)
each(k,i=>{let y=181-i*34;pearl(292,y,33,b[p[n][i]],'#bd6671');flecks(292,y,21,12,[W,'#ff8182',O]);if(look)scoop(p[n][i],292,y,36,t)})
each(n,i=>{if(!studioPaint(c,look,146+284*i,164+3*sin(t*3+i),85))pixelCharm('🍨',146+284*i,164+3*sin(t*3+i),70,t)})
if(look&&!n)studioPaint(c,look,453,152+3*sin(t*2),119,.1)
r(0,244,600,87,I,9)
each(8,i=>{let x=(t*75+i*101)%808-95;z[i]=x;rim(x-42,247,84,78,'#6b3f5e');pearl(x,285,37,b[i%4],'#a6595a');scoop(i%4,x,285,47,t)})

s(mistake?'Wrong flavor. Rebuild this sundae.':k===3?(look?'Order ready!':'Ready for the ferry!'):'Order '+(n+1)+' of 3 • Next '+f[p[n][k]])
},(x,y)=>{
if(mistake||cool>0||k===3)return
let i=z.findIndex(v=>near(x,y,v,286,48))
if(i<0)return
if(i%4!==p[n][k]){mistake=.85;k=0;return}
if(i%4===p[n][k]){
if(++k===3){if(n===2){a(x,y,true);return}cool=.53}
a(x,y)}
}]})
make('🎂','Birthday piping','cake birthday icing frosting decorate party',
'My cake said HAPPY BIR because you ran out of space for the rest. You got a second plate, wrote THDAY in icing and carried both in at once. I have a picture of that ridiculous perfect cake on my desk.',
'The cake needs a border before the candles go on.',
'The pilot saves the slice with the most icing for you.',
'Pipe a spiral of frosting. Trace the glowing tip, then tap six spots to add cherries.',
({look,o,w,a,s})=>{
const palette=flavorBook[look?.flavor];let k=0,fruit=[],cnt=0,spot=i=>[285+119*cos(Q*i/6),178+119*sin(Q*i/6)],pt=i=>[285+cos(i*.24)*(130-i*2.2),178+sin(i*.24)*(130-i*2.2)]
function pipe(x,y){if(k<46&&near(x,y,...pt(k),41)){if(++k%8===0||k===46)a(x,y)}}
return [(t)=>{
for(let [y,d,k] of [[184,166,I],[181,162,'#ffbd79'],[177,160,W],[187,149,'#b13a57'],[178,149,palette?.[2]||'#f15b81'],[168,148,palette?.[1]||'#ff96ab'],[168,136,'#ffbfca']])disc(285,y,d,d,k)
each(36,j=>{let x=285+141*cos(Q*j/36),y=169+141*sin(Q*j/36);disc(x,y+4,14,14,'#db637e',3);disc(x,y,14,14,'#fff0dc',3);disc(x-2,y-3,7,7,W,3);chip(x-3,y-3,6,6,j%2?'#ff7387':'#ffbe66')})
flecks(285,167,125,106,['#f99baa','#ffdee0','#ff879f',W,O])
each(46,i=>{let [x,y]=pt(i)
if(i<k){disc(x,y+4,16,16,'#bd5473',3);disc(x,y,16,16,'#ffe1ac',3);disc(x-2,y-4,12,12,W,3);chip(x-5,y-3,7,7,P)}
else o(x,y,5,I)})
if(k<46){o(...pt(k),21+sin(t*6)*3,O);pixelCharm('⭐',...pt(k),46,t)}
else each(6,i=>{let [x,y]=spot(i);o(x,y,26,I);if(fruit[i]){if(!look)food('🍒',x,y,42);else studioPaint(c,{...look,kind:'topping'},x,y,51)}else w('+',x,y,34,W)})
if(!studioPaint(c,look,514,157+6*sin(t*3),75))w('🎂',508,157+6*sin(t*3),62);s(k<46?round(k/46*100)+'% frosted':cnt+(look?' / 6 • Tap to decorate':' / 6 • Tap to add cherries'))
},(x,y)=>{if(k<46)return pipe(x,y);each(6,i=>{if(!fruit[i]&&near(x,y,...spot(i),51)){fruit[i]=1;a(x,y,++cnt===6)}})},pipe]})
make('🍜','The night counter','ramen noodles soup dinner diner spicy order',
'After the last bus went by we sat shoulder to shoulder at the noodle counter. You fished the egg out of your bowl and dropped it into mine without interrupting your story. I still remember which seat we had.',
'The night shift is hungry and the pilot has one soup pot.',
'Every bowl gets a little extra egg.',
'Tap a broth below, then tap a matching diner to serve. Keep an eye on all three seats.',
({look,r,w,button,s,a,l,o,animal})=>{
let served=0,f=['🍅','🌽','🥬'],seat=[1,0,2],n=0,k=-1,u=-1,h=0
return [(t,d)=>{
bench(95,155,466,64)
each(3,i=>{let x=161+162*i;r(x-53,9,106,55,W,18)
if(!studioPaint(c,look,x,35,57,0,seat[i]))food(f[seat[i]],x,35,42,t);animal(x,113+4*sin(t*4+i),[1,2,0][i],.92)
r(x-53,201,106,7,'#844539',3)
if(i===u&&h>0)each(5,j=>o(x-17+j*8,145-((j+4)*9+t*66)%44,3,W))
if(i===u&&h>0){if(!studioPaint(c,look,x,173,65,0,served))pixelCharm('🍜',x,173,56,t)}else {rim(x-25,162,50,26,'#eba285');chip(x-20,164,40,15,W);disc(x,162,26,8,'#9b6473');disc(x,162,20,4,'#ffc884')}
button(x,276,look?'':f[i],i===k?M:W,119);if(look)studioPaint(c,look,x,274,61,0,i)})
h-=d;if(k>=0)l(81,292,131+162*k,259,O,9)
s(look?n+'/7 orders • '+(k<0?'Choose a dish':'Serve the matching customer'):n+'/7 bowls • '+(k<0?'Pick broth':'Serve '+f[k]))
},(x,y)=>{
let i=cl(round((x-161)/162),0,2)
if(abs(x-161-162*i)>67||y>322||y<4)return
if(y>=227)k=i
else if(k===seat[i]){u=i;h=.55;served=k;seat[i]=(k+1+n%2)%3;k=-1;a(x,y,++n===7)}else k=-1
}]})
make('🍲','Stir the stars','stew soup stir cooking recipe curry pot',
'The power cut out in the middle of dinner. We ate curry by the light of your camping lantern and you showed me how to make little galaxies in the coconut milk with the back of my spoon.',
'The cream is settling to the bottom of the curry.',
'Stars of coconut milk rise to the surface.',
'Stir around the pot following the moving star. Change direction each full turn. Do three laps.',
({look,o,w,l,s,a})=>{
let k=0,u=0,f=0
function stir(x,y){
let b=Math.atan2(y-175,x-284),d=Math.atan2(sin(b-u),cos(b-u))*(k===1?-1:1)
if(near(x,y,284,175,171)&&!near(x,y,284,175,25)&&d>0&&d<1.9){u=b;f+=d
if(f>=Q-.15){f=0;a(x,y,++k===3)}}
}
return [(t)=>{
const soup=look?soupColors[look.key]:['#e66c30','#9e3435','#fc9839']
for(let [d,col] of [[167,I],[151,'#b8807f'],[148,W],[139,soup[1]],[133,soup[0]],[125,look?soup[0]:soup[2]]])disc(284,175,d,d,col)
each(19,i=>{let h=i*2.4-u*.45,r=35+i*4.5,x=284+r*cos(h),y=175+r*sin(h);disc(x,y,12,10,'#d76a31');disc(x-2,y-3,9,9,[O,'#85b453','#f65d33','#ffe380'][i%4]);chip(x-7,y-7,7,4,'#fff6aa')})
if(look){
 const noodles=['ramen','udon','pho','laksa','noodle'].includes(look.key)
 if(noodles){
  for(let j=0;j<5;j++)for(let i=1;i<55;i++){
   const pt=i=>{let z=i*.09+j+u*.28,r=50+11*j+7*sin(i*.37+j+t);return [284+r*cos(z),175+r*sin(z)]}
   l(...pt(i-1),...pt(i),soup[2],look.key==='udon'?8:4)
  }
  for(let j=0;j<2;j++){
   const x=284+63*cos(u*.45+j*PI),y=175+63*sin(u*.45+j*PI)
   disc(x,y,27,22,'#995137');disc(x,y-2,25,21,W);disc(x,y-1,15,14,'#fa9b12');disc(x-4,y-6,6,4,'#ffce39')
  }
 }else for(let j=0;j<3;j++)for(let i=0;i<22;i++){
  const h=i*.11+u+j*2.1,q=64+sin(i*.21+t)*16;o(284+q*cos(h),175+q*sin(h),4+i*.16,soup[2])
 }
 // Garnishes rotate with the spoon without covering the circular guide.
 for(let i=0;i<8;i++){
  let h=u*.77+Q*i/8,x=284+41*cos(h),y=175+41*sin(h)
  if(['miso','hotpot'].includes(look.key)&&!(i%2)){
   rim(x-11,y-10,23,24,'#bf835d');rim(x-11,y-12,22,19,'#ffedc1')
  }else{disc(x,y,6,5,'#285944');disc(x,y-1,4,3,'#85d766')}
 }
 if(noodles){
  disc(284,175,23,20,W);disc(284,175,15,14,'#ef7295');disc(284,175,11,10,W);disc(281,176,7,6,'#ef7295');disc(280,174,3,3,W)
 }else{
  disc(284,175,22,20,W);disc(284,175,15,12,soup[0])
  for(let j of [-1,1])disc(284+6*j,164,9,9,'#66b749')
 }
 studioPaint(c,look,517,62,84,.035*sin(t))
}else each(25,i=>{let b=i*.4+u+t*.25;o(284+i*5*sin(b),175+i*5*cos(b),7,i%2?W:M)})
each(24,i=>o(284+157*cos(Q*i/24),175+157*sin(Q*i/24),6,i/24<f/Q?M:'#866486'))
let p=u+(k===1?-1:1)*(.67+.2*sin(t*3))
pixelCharm('⭐',284+106*cos(p),175+106*sin(p),52,t)
let x=284+105*cos(u),y=175+105*sin(u);l(x,y,x+66,y-38,'#733036',16);o(x,y,19,W)
o(522,153,46,I);each(26,i=>{let a=.4+i*.194;chip(519+26*cos(a)*(k===1?-1:1),150+26*sin(a),7,7,W)})
each(5,i=>chip(522+(k===1?-1:1)*16-2*i,132+i*3,4*i+4,3,W));s(k+' / 3 • '+(k===1?'Counterclockwise':'Clockwise'))
},stir,stir]})

make('🍉','Picnic slices','watermelon fruit slice picnic knife summer beach',
'We bought an entire watermelon for two people and carried it to the dunes in a beach towel. You gave me the slice with the most seeds because I was losing our distance contest so badly.',
'The picnic basket needs six half moons of melon.',
'The pilot passes around the slices on a striped towel.',
'Swipe across all three melons along the dotted guides. Start outside one edge and finish beyond the other.',
({look,r,l,w,o,c,s,a})=>{
let m=[[191,115,0],[443,122,-.95],[313,270,.68]],p=0,b,q,n=0
function cut(x,y){
if(!b)return
q=[x,y]
let [X,Y,A]=m[p]||[],f=([x,y])=>(x-X)*cos(A)+(y-Y)*sin(A),h=([x,y])=>abs((y-Y)*cos(A)-(x-X)*sin(A))
if(h(q)>51||h(b)>51){b=null;return}
if(f(b)*f(q)<0&&min(abs(f(b)),abs(f(q)))>53&&h(b)+h(q)<75){b=null;a(X,Y,++p===3)}
}
return [(t,d)=>{
rim(88,14,456,335,'#ffcc99');each(7,i=>chip(88,26+46*i,456,22,'#e9585655'));each(10,i=>chip(96+45*i,14,22,334,'#e9585655'))
each(p,i=>stamp('✓',43,62+66*i,35,M))
each(14,i=>l(98+i*33,21,98+i*33,340,'#ffcfa1',3))
m.forEach(([x,y,k],i)=>{
c.save();c.translate(x,y);c.rotate(k)
for(let j of [-1,1]){
c.save();c.translate(0,j*(p>i?10:0))
if(look){
 c.beginPath();c.rect(-70,j<0?-70:0,140,70);c.clip()
 studioPaint(c,look,0,0,130);c.restore();continue
}
c.scale(1,j)
for(let [R,col]of [[64,I],[60,'#178758'],[55,'#6dc953'],[50,'#ffedc3'],[46,'#f24c65'],[37,'#ff716e']]){
for(let b=0;b<R;b+=4){let a=4*round(Math.sqrt(R*R-b*b)/4);chip(-a,b,2*a,4,col)}
}
each(5,h=>{let x=34*cos(.35+.61*h),y=34*sin(.35+.61*h);chip(x-3,y-3,6,9,I);chip(x-3,y-4,3,3,W)});c.restore()
}
if(i===p){l(-81,0,81,0,I,3);each(11,j=>o(-80+16*j,0,4+sin(t*6-j),W))}
c.restore()})
if(b)l(...b,...q,W,5)
s(p+(look?' / 3 • Slice in either direction':' / 3 melons • Slice in either direction'))
},(x,y)=>b=q=[x,y],cut,(x,y)=>{cut(x,y);b=null}]})
make('📷','Everyone say cheese','photo camera snapshot photography family group portrait reunion photos friends',
'We tried to take a serious family picture under the station clock. My brother kept blinking, your scarf kept blowing over your eyes, and you made a pigeon noise that got us all laughing at exactly the same time.',
'The pilot needs a picture of the crew before the train leaves.',
'The crew squeezes the best photo into a brass frame.',
'Tap each friend to get their attention. Tap Snap while all four have hearts. Take three photos.',
({r,l,w,o,button,s,a,E,animal})=>{
let v=[0,0,0,0],n=0,f=0,m=0,extra=0
return [(t,d)=>{
m=max(0,m-d);f=max(0,f-d)
rim(51,24,519,209,I);rim(56,29,509,199,'#e6ae74');rim(63,36,495,185,'#411b45aa');each(4,i=>{let x=i%2?532:70,y=i<2?44:212;chip(x,y,20,4,W);chip(x+(i%2?16:0),y+(i<2?0:-16),4,20,W)})
each(4,i=>{
v[i]=max(0,v[i]-d)
let x=129+i*122,y=v[i]?134:153+sin(t*6+i)*9
r(x-48,y+21,96,45,[R,M,B,O][i],18)
animal(x,y,(i+n)%3,1.18)
if(v[i]){
stamp('♥',x,65,33+sin(t*7)*4,R)
r(x-39,205,78,8,I,4);r(x-39,205,78*min(v[i]/4,1),8,M,4)
}else{
for(let q of [-1,1])chip(x+q*14-6,y+(i+n)%3*6-11,12,5,I)
w('z',x+23,y-51,26,W)
}
})
button(312,293,'Snap',v.every(x=>x>0)?M:W,162)
each(n,i=>{let x=430+i*45;r(x-20,253,42,65,W,6);animal(x,284,i,.51)})
if(f)r(50,24,520,209,'rgba(255,255,255,'+f*2.5+')',20)
s(m?'Wake the sleepy ones first':n+' of 3 photos • '+v.filter(Boolean).length+' ready')
},(x,y)=>{
if(y<239){
let i=cl(round((x-129)/122),0,3);if(abs(x-129-i*122)>57||y<50||y>211)return
v[i]=(E?4.5:3.25)-n*.4+i*.14+extra;m=0
}else if(abs(x-312)>91||abs(y-293)>44)return;else if(v.every(x=>x>0)){v.fill(0);extra=m=0;f=.22;a(308,137,++n===3)}
else{m=1;extra=min(1.2,extra+.35)}
}]})
make('🏺','The wobbly vase','clay pottery ceramics class art date craft vase studio',
'You had both hands wrapped around mine to keep the clay from flying off the wheel. It still came out crooked. The little vase on our kitchen shelf leans left as if it can hear us having breakfast.',
'The workshop needs a vase for the first spring flowers.',
'A single daisy settles against the crooked rim.',
'Drag each band sideways to the guides. Then tap as each spinning flower crosses the central strip.',
({r,o,l,s,w,a,E})=>{
let v=[122,125,79,69],m=[73,52,135,95],i=-1,k=-1,u=0,offset=0,petal=[M,P,O,B]
function drag(x,y){
if(i<0)return
let w=cl(abs(x-315),36,155)
v[i]=abs(w-m[i])<(E?24:17)?m[i]:w
if(v[i]===m[i]){i=-1;a(x,y);if(m.every((u,j)=>u===v[j]))k=0}
}
return [(t)=>{
r(143,295,344,35,I,16);r(146,286,338,30,O,13)
v.forEach((d,j)=>{
let y=39+62*j
rim(311-d,y-3,d*2+8,71,I);rim(315-d,y,d*2,66,k>j?petal[j]:d===m[j]?M:'#cd694e')
chip(317-d,y+15,d*.25,38,'#ffe2a63a');chip(310+d*.62,y+10,d*.35,46,'#4e203257');chip(325-d,y+58,d*2-20,4,'#66213861')
each(7,i=>chip(315+sin(t+i*1.7)*d*.72,y+18+i*5,8,2,'#ffaf8677'))
r(319-d,y+5,d*2-8,11,d===m[j]?W:'#f5b687',6)
each(4,k=>o(315+sin(t+k*1.57)*d*.83,y+37,5,'#ffdfad'))
if(k<0)for(let z of [-1,1])l(315+z*m[j],y+3,315+z*m[j],y+55,W,5);else if(j<k)stamp('✿',315,y+31,55,I)
})
if(k<0)s(v.filter((u,j)=>m[j]===u).length+' / 4 bands shaped')
else if(k<4){
u=sin(t*1.8+offset)*m[k]*.83
let y=70+k*62,h=E?42:28
r(315-h,y-30,h*2,60,W,9)
stamp('✿',315+u,y,46,abs(u)<h?'#1c764a':I)
s('Tap when centered • '+k+' / 4 flowers')
}
},(x,y)=>{if(k>=0){if(abs(u)<(E?42:28)){offset+=2.2;u=300;a(315,70+k*62,++k===4)}return}
i=cl(floor((y-39)/62),0,3);drag(x,y)},drag,()=>i=-1]})
make('🎨','Paintbox window','painting paint mix colors stained glass window rainbow art',
'In that tiny attic with the low ceiling we picked three different blues for one wall. You pressed your painty palm against mine to make the fourth. We left our handprints behind the door when we moved out.',
'The pilot needs three new colors to finish the window.',
'Colored light spills across the floorboards.',
'Tap a color, then drag a second color onto the window marked with a star. Mix its shade to fill the pane.',
({r,o,w,l,s,a})=>{
let col=[R,'#467ae5','#ffdf65'],go=['#a14aa8','#ff8b38','#55ba82'],k=-1,n=0,wrong=-1,brush=null
return [(t)=>{
each(3,i=>{
let x=154+i*149,y=119
r(x-66,90,132,128,I,9);r(x-60,95,120,117,i<n?go[i]:'#624056',8)
disc(x,y,68,68,I);disc(x,y,60,60,go[i])
each(8,j=>{let h=Q*(j+.5)/8,a=x+46*cos(h),b=y+46*sin(h);disc(a,b,11,11,'#ffeac450',3);chip(a-4,b-5,7,4,'#fff9d8ab')})
each(8,j=>l(x,y,x+61*cos(Q*j/8),y+61*sin(Q*j/8),I,4))
o(x,y,33,I)
if(i<n)each(8,j=>o(x+48*cos(Q*(j+.5)/8),y+48*sin(Q*(j+.5)/8),5+2*sin(t*5+j),W))
stamp(i<n?'✓':n===i?'★':'',x,y,45+sin(t*5)*3,W)
r(x-58,178,116,33,I,6);w(['Purple','Orange','Green'][i],x,195,22,W)
r(x-60,245,120,70,k===i?M:I,19);r(x-52,252,104,54,col[i],15)
w(['Red','Blue','Yellow'][i],x,280,22,i===2?I:W)
})
if(brush){
 let [j,x,y]=brush
 l(154+j*149,276,x,y,I,9);l(154+j*149,276,x,y,go[j+k-1],5)
 o(x,y,23,I);o(x,y,19,go[j+k-1]);o(x-5,y-7,5,W)
}
s(n+' / 3 • '+(wrong>=0?'Try another mix':brush?'Drag to the star':k<0?'Tap a color':['Red','Blue','Yellow'][k]+' + drag a second color'))
},(x,y)=>{
let i=cl(round((x-154)/149),0,2)
if(y<236||y>326||abs(x-154-i*149)>67)return
wrong=-1
if(k<0||k===i){k=i;return}
brush=[i,x,y]
},(x,y)=>{if(brush)brush=[brush[0],x,y]},(x,y)=>{
if(!brush)return
let j=k+brush[0]-1;brush=null;k=-1
if(j===n&&abs(x-154-149*n)<73&&y>=53&&y<=223)a(x,y,++n===3);else wrong=j
}]})
make('🌸','Four petal folds','origami paper folding flower craft wrapping handmade',
'At the little restaurant we folded the paper chopstick sleeves into flowers while we waited for dinner. You made a tiny bouquet and tucked it into the front pocket of my denim jacket. I found one petal in there last week.',
'The last flower in the bouquet still needs four folds.',
'The pilot tucks the paper flower behind one ear.',
'Drag each glowing paper tip to the center. Keep it there and release to crease the fold. Make all four petals.',
({r,o,l,w,s,c,a,E})=>{
let n=0,h=0,j=0,u=false,v=0,b=0
function corner(i){let k=i*PI/2;return [304+144*cos(k),177+144*sin(k)]}
function bend(x,y){
if(!u)return
if(near(x,y,304,177,E?63:49))v=1
else v=cl(1-hypot(x-304,y-177)/144,0,.99)
}
return [(t,d)=>{
b=max(0,b-d);h+=(v-h)*min(1,d*14)
r(230,103,148,148,I,3);r(233,106,142,142,W)
each(4,i=>{
c.save();c.translate(304,177);c.rotate(i*PI/2)
let done=i<n,z=done?1:i===n?h:0,x=144*(1-z)
c.fillStyle=done?[R,B,R,B][i]:[O,M,P,W][i]
c.beginPath();c.moveTo(72,-72);c.lineTo(x,0);c.lineTo(72,72);c.closePath();c.fill()
c.save();c.clip();each(22,j=>{let a=5+(47*j)%135,b=-60+(23*j)%121;chip(a,b,7,3,'#ad476a55');chip(a+2,b-2,3,7,'#ad476a55')});l(72,0,x,0,'#97405955',4);l(72,4,x,4,'#fff9d880',3);c.restore()
l(72,-72,72,72,I,3);l(72,-72,x,0,I,3);l(72,72,x,0,I,3)
if(done){o(46,0,12,W);o(46,0,6,O)}
else if(i===n){o(x,0,24+3*sin(t*6),I);o(x,0,15,O)}
c.restore()
})
disc(304,177,27,27,I);if(v===1)w('✓',304,177,33,M);else pixelCharm('🌸',304,177,44,t)
s(b?'Release on the flower':n+' / 4 folds • '+(v===1?'Release now':'Pull the gold tip inward'))
},(x,y)=>{u=near(x,y,...corner(n),58);b=0;v=0},bend,(x,y)=>{
if(!u)return
bend(x,y);u=false
if(v===1){h=0;a(304,177,++n===4)}else b=1
v=0
}]})
make('⚙️','Clock doctor','clockwork workshop gears watch repair tools toys clock',
'You took apart my alarm clock on the kitchen table with the smallest screwdriver I had ever seen. At the end we had one extra screw and a clock that ran three minutes fast. You said it knew me well.',
'The old station clock has stopped two minutes before departure.',
'The minute hand finally ticks forward and the whistle blows.',
'Drag a spare gear into the gap and release. Its teeth should touch both neighbors. Repair four clocks.',
({o,l,w,r,s,a})=>{
let px=0,py=0,held=-1,n=0,h=0,p=-1,b=[2,0,1,2],z=[22,44,66]
function gear(x,y,d,t,col){
let teeth=round(d/2)
each(teeth,i=>{let k=t+i*Q/teeth;l(x+cos(k)*(d-9),y+sin(k)*(d-9),x+cos(k)*(d+3),y+sin(k)*(d+3),col,9)})
disc(x,y+2,d-3,d-3,'#b7724d',2);disc(x,y-2,d-4,d-4,col,2);disc(x,y,d*.66,d*.66,I,2);each(6,i=>{let a=t+i*Q/6;chip(x+cos(a)*d*.81-2,y+sin(a)*d*.81-2,5,5,W)})
each(4,i=>{let k=t+i*Q/4;l(x,y,x+cos(k)*d*.75,y+sin(k)*d*.75,col,7)})
pearl(x,y,13,O,'#ad5142');disc(x,y,5,5,I,2)
}
return [(t,d)=>{
let j=b[n%4],u=z[j],ok=p===j
r(66,6,477,174,I,53)
for(let q of [-1,1])gear(302+q*(57+u),93,57,q<0||ok?t:0,M)
if(p>=0)gear(302,93,z[p],ok?-57*t/u:0,ok?O:R)
else w('?',302,92,31,W)
each(4,i=>{o(86+427*(i%2),27+131*floor(i/2),10,i<n?M:'#ad6d45');l(81+427*(i%2),26+131*floor(i/2),91+427*(i%2),30+131*floor(i/2),I,3)})
each(3,i=>{let x=144+164*i;o(x,269,77,I);if(i!==held)gear(x,269,z[i],.3*sin(t+i),O)})
if(held>=0)gear(px,py,z[held],t*.75,O)
s('Clock '+min(n+1,4)+' of 4 • '+(p<0?'Choose a wheel':ok?'Tick tock':p>j?'Too big':'Too small'))
if(p>=0&&(h-=d)<=0){p=-1;if(ok)a(302,92,++n===4)}
},(x,y)=>{if(p>=0)return
let i=cl(round((x-144)/164),0,2)
if(near(x,y,144+i*164,269,77)){held=i;px=x;py=y}
},(x,y)=>{px=x;py=y},(x,y)=>{
if(held>=0&&near(x,y,302,92,75)){p=held;h=.79}
held=-1}]})
make('🎆','Firework florist','fireworks festival sparks celebration new year lights night',
'The fireworks started while we were still in line for dumplings. You lifted the lid of the takeout box so we could watch them reflected in the shiny foil. I remember the smell of sesame oil every New Year now.',
'The festival needs one spark to set off each chain of fireworks.',
'The pilot saves the biggest bloom for the walk home.',
'Burst every star with four sparks. Hold a star to see which neighbors it will light. Slide to aim, then release.',
({w,o,l,c,s,a})=>{
let v=[[102,104],[182,136],[244,80],[373,86],[461,122],[526,60],[148,279],[222,235],[297,290],[379,256],[476,248]],b=[],n=0,show=1,hits=0,wait=0,aim=-1,pulses=[],fail=0
return [(t,d)=>{
v.forEach(([x,y],i)=>{
let k=[O,M,P][i%3]
if(!b[i]){
disc(x,y,27,27,'#40204ac4');pixelCharm('⭐',x,y,43+6*sin(4*t+i),t+i*.2);glint(x+18,y-16+3*sin(4*t+i),k)
}else if(b[i]>0){
let z=b[i]+=d,rad=69*sin(min(1,z)*1.57)
if(z>.78){b[i]=-1;n++;if(n===v.length)wait=.9;a(x,y,show===2&&n===v.length)}
each(18,j=>{let u=j*Q/18,h=cos(u),q=sin(u)
l(x+rad*h*.8,y+rad*q*.8,x+rad*h,y+rad*q,k,4)
o(x+rad*h,y+rad*q,3,W)})

}else glint(x,y)
})
if(wait>0&&show===1&&(wait-=d)<=0){show=2;b=[];n=0;hits=0;v=[[100,158],[188,143],[255,91],[343,76],[407,140],[483,109],[211,276],[291,261],[367,291],[439,251],[518,268]]}
pulses=pulses.filter(e=>(e[2]+=d)<.68)
for(let [x,y,t] of pulses)each(28,i=>o(x+105*cos(i*Q/28)*min(1,t*2.4),y+105*sin(i*Q/28)*min(1,t*2.4),max(.3,3-4*t),O))
if(aim>=0){let [x,y]=v[aim]
 each(40,i=>o(x+105*cos(i*Q/40),y+105*sin(i*Q/40),2.8,W))
 v.forEach(([a,z],j)=>{if(!b[j]&&near(a,z,x,y,105))glint(a,z-26,M)})
}
if(hits===4&&n<v.length&&!b.some(z=>z>0)){hits=0;n=0;b=[];fail=1.55}
fail-=d
s(fail>0?'Try again. Aim for a cluster.':'Show '+show+' / 2 • '+n+' stars • '+(4-hits)+' sparks left')
},(x,y)=>{
if(hits<4)aim=v.findIndex(([u,h],i)=>!b[i]&&near(x,y,u,h,44))
},(x,y)=>{if(hits<4)aim=v.findIndex(([u,h],i)=>!b[i]&&near(x,y,u,h,44))},()=>{
if(aim<0)return
let [X,Y]=v[aim];aim=-1;hits++;fail=0;pulses.push([X,Y,0])
v.forEach(([x,y],i)=>{if(!b[i]&&near(x,y,X,Y,105))b[i]=.01})
}]})
make('🧵','The patch pocket','sewing stitch embroidery scarf sweater pocket fabric thread needle',
'You mended the hole in my coat with a scrap of your old school scarf. On cold mornings I slide my hand into the pocket and feel the stripes from the wrong side. Nobody else knows they are there.',
'The pilot tore a pocket climbing into the balloon.',
'The new pocket is just big enough for a postcard.',
'Sew the two edges together. Tap a hole on the left, then the hole with the same symbol on the right. Join all four.',
({r,o,w,l,s,a})=>{
let m=[2,0,3,1],v=[],k=-1,n=0,h=0,close=0,tip=null,z=['★','♥','●','◆'],u=[O,P,M,W],Y=i=>56+i*81
return [(t,d)=>{
h=max(0,h-d)
close+=(n*28-close)*d*8
let j=close,L=160+j,H=461-j
r(82,13,L-27,332,'#a04864',12);r(H-48,13,592-H,332,'#356f7b',12)
each(11,i=>{chip(83,20+30*i,L-29,12,'#ef818e49');chip(H-46,20+30*i,587-H,12,'#83d4ca44')})
for(let x=95;x<L+47;x+=23){chip(x,16,9,322,'#ffb69d33');chip(620-x,16,9,322,'#5bd8cc44')}
each(16,i=>{l(L-47,18+20*i,L-47,28+20*i,W,3);l(H+44,18+20*i,H+44,28+20*i,M,3)})
each(4,i=>{
let y=Y(i),p=Y(m[i])
if(v[i]){l(L,y,H,p,I,12);l(L,y,H,p,u[i],7)}
for(let [x,d] of [[L,y],[H,p]]){
disc(x,d,34,34,k===i?O:I);disc(x,d,30,30,k===i?W:'#c68469');disc(x,d,26,26,I);stamp(v[i]?'✓':z[i],x,d,31,u[i])
}
if(k===i){let [x1,y1]=tip||[L+46,y+18*sin(t*6)]
l(L,y,x1,y1,u[i],6);l(x1,y1,x1+24,y1-22,W,5)}
})
if(n>0)each(n,i=>{let x=94+31*i;r(x,334,23,6,M,3)})
s(n+' / 4 • '+(h?'Match the shapes':k<0?'Pick a left stitch':'Find '+z[k]+' on the right'))
},(x,y)=>{
let i=cl(round((y-56)/81),0,3)
if(x<310){if(!v[i])k=i}
else stitch(x,y)
},(x,y)=>{if(k>=0)tip=[x,y]},(x,y)=>{if(tip&&x>=310)stitch(x,y);tip=null}]
function stitch(x,y){
if(k>=0){
if(cl(round((y-56)/81),0,3)===m[k]){v[k]=1;k=-1;a(x,y,++n===4)}else h=1
}
}})
make('🧋','Pearl divers','boba bubble tea milk tea straw pearls drink jasmine tapioca mango',
'The tea shop had two chairs and one of them was occupied by a sleepy orange cat. We took turns sitting down, trading our drinks each time. That was how we discovered we both liked yours better.',
'The last six pearls are hiding under the ice.',
'The pilot wipes a milk moustache off the goggles.',
'Drag the straw over each dark pearl to sip it up. Ice blocks the straw, so wait for a clear spot.',
({look,r,l,w,o,a,s})=>{
let X=302,Y=88,J=0,b=[0,0,0,0,0,0],n=0,h=0
function aim(x,y){X=cl(x,146,469);Y=cl(y,75,285);J=1}
return [(t,d)=>{
r(108,52,396,276,I,60);r(117,59,378,258,flavorBook[look?.flavor]?.[1]||'#ffc57a',52);
if(look){
 studioPaint(c,look,56,112,88,.08*sin(t*2))
 for(let i=0;i<6;i++){
  o(156+i*58,287+4*sin(t+i),7,'#ffffff50');o(156+i*58,285+4*sin(t+i),4,'#ffffff80')
 }
}
r(126,66,361,31,'#ffeac3',13)
each(11,i=>o(150+i*31,96+4*sin(t*4+i),18,'#ffeac3'))
each(18,i=>o(156+i*18,276-(i*86+t*27)%190,4,W))
let ice=[0,1,2].map(i=>[195+110*i+49*sin(t+i),172+67*cos(1.7*t+i*2)])
let jam=ice.some(([x,y])=>near(X,Y,x,y,37))
b.forEach((p,i)=>{
let x=196+110*(i%3)+31*cos(t+i),y=134+110*floor(i/3)+28*sin(t*1.4+i)
if(J&&near(x,y,X,Y,44)&&!jam&&p===0){b[i]=.01;a(x,y)}
if(p>0&&p<1){b[i]+=d*1.8;x=X;y=Y*(1-p);if(b[i]>=1)a(X,28,++n===6)}
if(p<1){pearl(x,y,23,'#58304b',I);chip(x+6,y+8,7,4,'#aa6871')}
})
ice.forEach(([x,y])=>{rim(x-24,y-24,48,48,'#7b95b8b5');rim(x-24,y-24,45,42,'#cbfaffcc');chip(x-17,y-18,23,5,W);chip(x-19,y-14,5,14,W);chip(x+6,y+8,13,6,'#83c2d6aa')})
each(6,i=>{o(531,64+46*i,17,I);if(i<n)stamp('✓',531,64+46*i,22,M)})
l(X,0,X,Y,R,24);l(X-5,0,X-5,Y,W,5);o(X,Y,13,jam?R:I)
s(n+' / 6 • '+(jam?'Ice in the way':'Drag to sip'))
},aim,aim,()=>J=0]})
})();

;family=5;
;(function(){
const W='#fff6dc',B='#35243d',Y='#ffd65b',P='#fa7c88',L='#96e19a',C='#8ee9fb',S='#875244',A='#348670'
const {sin:s,cos:k,abs:a,hypot:h,min,max}=Math,N=(n,f)=>Array.from({length:n},(_,i)=>f(i)),cl=(x,l,r)=>max(l,min(x,r))
// Small wildlife cels. Pixel boundaries stay on whole canvas coordinates as the animals bob.
const coat={k:'#382336',e:'#764039',b:'#a85439',s:'#cc7841',h:'#ffbc69',v:'#f6cca2',w:'#fff6dc',i:'#fff',f:'#ffdfbc',o:'#f28632',y:'#ffdc53',l:'#bde567',g:'#68b861',a:'#277a65',u:'#74d7f5',x:'#d9f8ff',j:'#538ac0',n:'#3e4f81',p:'#ff8f99',r:'#cd415f',m:'#9b674c',c:'#c3b4da',z:'#406d89'}
function cel(x,y,size,art,tint,flip=1){
 const rows=fineGrid(art.split('/'),'wild:'+art),ink=tint?{...coat,...tint}:coat
 const w=rows[0].length,h=rows.length
 c.save();c.translate(x,y);c.scale(1,flip)
 paperCuts('wild/'+art+JSON.stringify(tint||{}),0,0,size*.25,w,h,w/2,h/2,(b)=>{
  for(let j=0;j<h;j++){
   const r=rows[j]
   for(let i=0,k;i<w;i=k){
    k=i+1;while(k<w&&r[k]===r[i])k++
    if(r[i]!=='.')b(i-w/2,j-h/2,k-i,1,ink[r[i]])
   }
  }
 })
 c.restore()
}
const pup='.........kkkkkkk/......kkkhhhwwwhkkk/....kkhffhhhwwwhhhhkk/...ksskhhhhwwwwwhhhkssk/..kssehhhhswwwwwhhhhesbk/.kshsehhhhswwwwwhhhhesbbk/.ksbkhhhhhhwwwwwhhhhhkbbk/kssbkhhfhhwwwwwwwhhfhkbbbk/ksbbkhhkikhwwwwwhkikhkbbbk/kbbbkfhkkkhwwwwwhkkkhkbbbk/kbbekfpppwwwwwwwwwpppkebbk/.kkkefpppwwkikkkwwpppekkk/....kffwwwwwkkkwwwwwfk/.....kwwwwkwwkwwkwwwk/......kwwwkekkkekwwk/.....khekkkkrprkkkehk/....khhhherrrrrrehhhhk/...khhhfhhhrrrrhhhhfhhk/...khhfffhhykyhhhfffhhk/...kshfffhwwwwwhhfffhsk/...kshfffwwwwwwwwwffhsk/....kkkkkkkkkkkkkkkkkk'
const fleece='.....kkkkk/...kkwiwwwkk/..kwiwiwiwwwk/.kiwwwwwwwwwwk/kkwwvwwvwwvwwkk/kneevkkvkkveenk/.kkemmmmmmmekk/.kwmikmmmkimwk/kwvmkkmmmkkmvwk/kwwmppvkvppmwwk/kwwwmvvvvvmwwwk/.kvwwmmmmwwwvk/.knkvwwwwwvknk/..kkkekkkekkk/...kkk...kkk'
const bunny='..kkk.....kkk/.kiiwk...kiiwk/.kwppk...kppwk/.kwppk...kppwk/.kwppk...kppwk/.kwppk...kppwk/.kwppkkkkkppwk/.kwwwwwwwwwwwk/.kiwwwwwwwwwwk/kiwwwwwwwwwwwwk/kwwikwwwwwkiwwk/kwwkkwwwwwkkwwk/kwppwwwewwwppwk/kwwwwwkwkwwwwwk/.kvwwwwwwwwwvk/..kvrppppprvk/.kwwrrryrrrwwk/.kivwwwwwwwvik/..kkvvvvvvvkk/...kkkkkkkkk'
const burrow='.....kkkkk/...kkhmhmmkk/..khmhmmmmmmk/.khmmmmmmmeemk/.kmmikmmmkimmk/kmmmkkeeekkmmmk/kmmppvvkvvppmmk/.kmmvvkkkvvmmk/..kemvwwwvmek/.kvvekmmmkevvk/.kkkmmmmmmmkkk/....kkkkkkk'
const foam='..kkkkk/.kixxxuk/kixxxxxuk/kxxxxxxuk/kxxxxxxuk/kuxxxxjuk/.kuuuujk/..kkkkk'
function wild(title,icon,tags,example,story,ending,goal,target,setup){
 add({title,icon,tags,example,story,ending,goal,build(g){
 const finishAt=g.look?.kind==='sky'?skyPaths[g.look.key].length:target
 const {rect:r,dot:d,text:q,line:l,pilot:p,fx,tone,say}=g
 let t=0,n=0,done=false,dx=50,px=50,last=-5
 function joy(x,y){fx(x,y,Y);tone(66+n%8);dx=cl(x,30,570);last=t}
 function score(x,y,msg){if(done)return;joy(x,y);n++;say(n+' / '+finishAt+'  ·  '+msg);if(n>=finishAt){done=true;g.win()}}
 function chip(x,y,v,z=B){let w=21+v.length*13;x=cl(x,w/2+3,597-w/2);r(x-w/2,y-17,w,34,z,15);q(v,x,y,21,W)}
 function ring(x,y,m,j=W,b=4){let c=g.c;c.beginPath();c.arc(x,y,m,0,7);c.strokeStyle=j;c.lineWidth=b;c.stroke()}
 function eyes(x,y,m=1){for(let i of [-1,1]){d(x+i*9*m,y,3*m,B);d(x+i*14*m,y+6*m,3*m,P)}d(x,y+3*m,2*m,S)}
 function pet(x,y,z=W,m=1,j=S){
 let blink=s(2.12*t+x*.09)>.993
 if(m===4){
 cel(x,y,10.5,blink?pup.replaceAll('hkikh','hhhhh'):pup,{p:'#ff9c99',r:s(t*5)>0?'#db3658':'#ed5572'})
 }else if(j===W)cel(x,y-17,5.1,blink?bunny.replace('kwwikwwwwwkiwwk','kwwwwwwwwwwwwwk'):bunny)
 else if(z===W)cel(x,y,3.8,fleece,{m:blink?'#ae816e':'#976c5f'})
 else cel(x,y-(z===S?7:1),4.6,burrow,z===S?{m:'#c97540',h:'#ffb45a'}:{m:'#89625e',h:'#af806c'})
 }
 function bloom(x,y,z=P,m=1){
 const shade=z===P?'#c34566':z===W?'#efb584':z===C?'#41a4d0':'#6675a9'
 cel(x,y,3.55*m,'......kkkkk/.....kwiwwwk/..kkkkiwwwvkkkk/.kwiwvwwwvvwiwwk/.kiwwwvwwvwwwwvk/.kwwwvvkkkvwwwvk/..kvvkkhyhkkvvk/..kkkhyiyyyhkkk/.kwiwkyyyyykwiwk/kiwwwkhyyyhkwwwvk/kwwwvvkkkkkvwwwvk/.kvvwwvwwwvwwvvk/..kkkwvwwwvwkkk/....kwwwwwvvk/.....kvvvvvk/......kkkkk',{w:z,v:shade})
 if(s(t*4+x)>.55)cel(x+20*m,y-21*m,2.3*m,'..i/..i/iiiii/..i/..i')
 }



 function pond(y){r(0,y,600,360-y,'#185486b8');N(22,i=>{let x=i*127%620+8*s(i+t);r(x,y+7+i*39%(344-y),20+9*s(t+i),3,'#a7f9ff83',2)})}
 let z=setup({g,r,d,q,l,p,fx,tone,say,joy,score,chip,ring,eyes,pet,bloom,pond,get n(){return n}})
 const act=f=>(x,y)=>{if(!done&&f)f(x,y)}
 return {draw(u,b){t=u;z.draw(u,b);if(!z.own){px+=cl(dx-px,-b*260,b*260);p(px,346-14*s(cl((t-last)*7,0,3.14)),1,a(dx-px)>4?'run':t-last<.65?'cheer':'idle',dx<px?-1:1)}},tap:act(z.tap),move:act(z.move),up:act(z.up)}
 }})
}
wild('The quiet pier','🎣','fishing fish lake pier river camping',
'At the end of the dock, you put your jacket under my knees so I could see the fish. An hour went by without a bite. Walking home with our empty bucket, you asked if I wanted to go again tomorrow.',
'Three bright fins are trailing our balloon in the lake.','The little fish race our basket all the way to shore.',
'Tap the lake to cast. Tap again just as the float dips. Pull too soon or too late and the fish slips away. Catch three.',3,
u=>{
 let {d,r,l,p,pond,score,say,chip}=u,x=0,v=0,y=0,jump=0,jx=0
 let casts=0,delay=1.3,splash=0,sx=0,ping=false
 const slip=msg=>{sx=x;x=0;splash=.5;u.tone(48);say(msg+' Tap the lake to recast.')}
 return {own:true,tap(X,Z){
  if(jump>0||splash>0)return
  if(!x){
   if(Z<109)return say('Tap in the lake, below the dock.')
   x=cl(X,204,541);v=0;ping=false;delay=[1.31,1.74,1.04,1.47,1.87][casts++%5]
   u.tone(62);say('Watch the float…')
  }else if(v<delay)slip('Too early!')
  else{jump=1;jx=x;score(x,y,'Catch and release');x=0}
 },
 draw(t,b){
 pond(123);N(8,i=>d(23+i*77,329+6*s(i+t*3),5,C));r(0,102,138,24,S,7);N(6,i=>r(i*23,101,20,7,Y,3));r(95,123,20,50,S);p(90,103,1.2,x?'throw':'idle');l(98,75,177,27,B,6)
 v+=b
 if(x&&v>delay+.58-.06*u.n)slip('It got away!')
 if(splash>0){splash-=b;u.ring(sx,172,29-38*splash,C,2)}
 let bite=x&&v>=delay,fish=x?x+(x>412?-1:1)*max(0,112*(1-v/delay)):390+115*s(t)
 y=158+6*s(t*4)+(bite?29:0)
 if(bite){if(!ping){u.tone(75);ping=true}
 N(8,i=>d(x+38*s(i*1.75),184+(18+13*s(7*t))*k(i*1.75),3,C))}
 
 l(177,27,x||206,x?y:94,W,2)
 if(x){d(x,y,13,P);r(x-10,y-5,20,7,W);chip(x,111,bite?'Reel!':'Wait',bite?A:B)}
 else if(jump<=0&&splash<=0)chip(325,153,'Tap to cast')
 let f=234+8*s(t*4)-(x?40*min(1,v/delay):0);if(jump>0){fish=jx+42*s(jump*6.28);f-=142*s(jump*3.14);jump-=b*1.35};if(!studioPaint(u.g.c,u.g.look,fish,f,79,.12*s(t*7))){cel(fish+23,f+5*s(t*9),4,'...k/..kyk/.kyyk/kyhhk/.khhk/..khk/...k')
 cel(fish-4,f,4,'.....kkk/....kyyhk/..kkkrrrkkk/.kripppppprk/kppikpphpprrk/kppkkphhhprrk/kwpwwppppprk/.kwwwwwwvrk/..kkkkkkkk',{p:[P,C,Y][u.n%3],r:['#c14258','#4b8bb6','#ef8932'][u.n%3]})
}
 }} })
wild('Window box','🌷','flowers plants balcony gardening seeds rose tulips',
'We planted three bulbs in a chipped blue pot on the kitchen sill. You turned the pot a quarter turn every Sunday. When a flower finally opened, I woke up to a picture of it next to your giant grin.',
'The window boxes need a gardener before the spring parade.','Three flower heads lean over to see us off.',
'Pick sun or rain, then tap every pot asking for it. Grow three flowers from seed to full bloom.',3,
u=>{
 const {r,l,bloom,q,joy,score,say,d}=u,m=[0,0,0],sky=['☀️','💧']
 let tool=0,clouds=[]
 return {tap(x,y){if(y<98){tool=+(x>300);return}
 let i=cl(Math.floor(x/200),0,2)
 if(m[i]>=4)return
 if((i+m[i])%2!==tool)return say('Try the other weather.')
 clouds.push({x:i*200+100,y:239-32*m[i],w:tool,t:0});if(++m[i]===4)score(x,y,'In bloom');else joy(x,y)},
 draw(t,dt){sky.forEach((v,i)=>{r(158+i*150,13,134,72,i===tool?Y:B,26);weather(225+i*150,50,i)})
 function weather(x,y,i){cel(x,y,4.5,i?'....k/...kuk/...kuk/..kiuuk/.kixuuuk/.kiuuuuk/kuuuuujjk/kuuuujjjk/.kjjjjjk/..kkkkk':'.....k/..k..k..k/...kkkkk/..kyiyyyk/..kiyyyyk/kkyyyyyyhkk/..kyyyyhk/..khyyhhk/...kkkkk/..k..k..k/.....k',{k:i?'#29406b':'#954125'})}
 m.forEach((v,i)=>{let x=i*200+100,y=256-v*32
 l(x,273,x,y,A,10);N(v,j=>l(x,251-j*25,x+(j%2?21:-21),237-j*25,L,12))
 cel(x,284,6.4,'kkkkkkkkkkkkkkkkkkk/khhhffffhhhhhhhhhsk/ksssssssssssssssbsk/.kkkkkkkkkkkkkkkkk/..kshhsssssssssbek/..kshssssysssssbk/...khsssyyysssbk/...ksssssyssssbk/...kbssssssssbbk/....kkkkkkkkkkk')
 if(u.g.look){
  if(v===4)studioPaint(u.g.c,u.g.look,x,y+4,89,.085*s(t*2+i))
  else{
   studioPaint(u.g.c,u.g.look,x,284,39,0)
   weather(x,y-26+4*s(t*4),(i+v)%2)
  }
 }else if(v===4)bloom(x,y,[W,P,C][i],1.27)
 else weather(x,y-26+4*s(t*4),(i+v)%2)
 });clouds=clouds.filter(a=>(a.t+=dt)<.74);clouds.forEach(({x,y,w,t})=>N(9,i=>d(x+(w?34:50)*s(i*4),y+(w?118*t-106:58*k(i*4)*t),5-4*t,w?C:Y)))}}})
wild('A bath for Mochi','🐶','dog puppy muddy pet bath grooming bubbles puppy',
'At the trailhead, Mochi shook wet dirt across the front of your new shirt. You took one look at my horrified face and hugged him. The three of us smelled like pond water on the bus home.',
'Our smallest passenger has brought half a mud puddle aboard.','Mochi shakes off the last drop on our clean sleeves.',
'Rub across each muddy spot until it bubbles. When all six are clean, tap the shower to rinse Mochi.',7,
u=>{
 let {r,d,q,pet,score,chip}=u,a=[[214,101],[369,95],[302,144],[236,194],[378,199],[301,220]],x=475,y=171,wash=0
 const scrub=[0,0,0,0,0,0]
 let active=false
 function rub(X,Z){
  if(!active)return
  const steps=Math.ceil(h(x-X,y-Z)/7)||1,dx=(X-x)/steps,dy=(Z-y)/steps
  for(let m=0;m<steps;m++){x+=dx;y+=dy
   if(u.n<6)a.forEach(([i,j],b)=>{if(i&&h(x-i,y-j)<38){
    scrub[b]+=h(dx,dy)
    if(scrub[b]>74){a[b][0]=0;score(i,j,'Clean spots');if(u.n===6)u.say('All clean! Tap the shower on the right.')}
   }})
  }
 }
 return{tap(X,Z){active=true;x=X;y=Z;if(u.n===6&&h(x-509,y-105)<76&&!wash)wash=1},
 up(){active=false},move:rub,draw(t,b){let j=143+3*s(5*t+wash*45)
 if(!studioPaint(u.g.c,u.g.look,300,j-13,251,.026*s(t*3),wash?1:0))pet(300,j,'#f6bd79',4);a.forEach(([x,y],i)=>{if(x){cel(x,y,4.95-2.3*scrub[i]/75,'.......ee/...eee.emme/..ehmme.ee/.ehmmmme/eemmmmmmee/emmmmmmmbbe/ebmmmmmbbbe/.ebbbbmbee/..eeebbe/.....ee',{e:'#583132',m:'#935537',b:'#71372b'})}else cel(300+128*s(y),y-86*((t+y*.03)%1),4,foam,{k:'#fff',x:'#b4eefeac'})})
 r(118,249,364,70,B);r(125,255,350,57,'#3985ad');r(133,261,334,42,'#5cbfd4')
 N(3,i=>r(146+111*i,274,66,7,C));r(107,235,386,35,B);r(113,241,374,22,C);r(118,241,364,8,W)
 N(13,i=>cel(130+i*28,236+6*s(i+t*4),4.8+.8*s(i*3+t),foam,{k:'#a2d9ed',x:'#fff9e9',u:'#d3f4ff',j:'#a2d9ed'}))

 q('🚿',509,89,63);if(u.n===6&&!wash)chip(509,155,'Rinse!')
 if(wash){N(27,i=>d(177+i*10,29+(i*73+wash*195)%232,5,C));if((wash+=b)>2&&u.n===6)score(300,135,'Squeaky clean')}
 else q('🧽',x,y,46)
 }} })
wild('Whistle at dusk','🐑','sheep lamb farm shepherd herding countryside hills',
'On our walk above the farmhouse, you taught me to whistle through a blade of grass. All the sheep turned to look at us at once. I can still hear you whispering, very seriously, that the concert had sold out.',
'Four runaway lambs have wandered out of their pen.','The last lamb squeezes in and the farmer waves goodnight.',
'Tap behind the sheep to nudge them away from you. Steer all four into the fenced pasture on the right.',4,
u=>{
 let {r,l,pet,p,score,chip,fx}=u,px=53,py=238,flock=[[142,76],[232,238],[276,138],[375,275]],x=53,y=238,w=1
 return{own:true,tap(X,Y){x=X;y=Y;w=0;fx(x,y,C);for(let f of flock){let a=f[0]-x,b=f[1]-y,j=h(a,b)
 if(j<=174&&f[0]<478){f[2]=j<9?318:a/j*317;f[3]=j<9?0:b/j*224}}},
 draw(t,dt){w+=dt;r(454,0,146,360,'#438d66c0');N(6,i=>{l(463+i*26,12,463+i*26,72,S,11);l(463+i*26,289,463+i*26,341,S,11)})
 l(459,49,600,49,Y,8);l(459,320,600,320,Y,8);chip(526,24,'Home')
 if(w<.56)u.ring(x,y,165*w/.56,W,4)
 flock.forEach((f,i)=>{let [a,b,v=0,j=0]=f
 if(a<478){a=cl(a+dt*v,38,478);b=cl(b+dt*j,40,314);if(a>=478){a=516+i%2*55;b=113+88*(i>>1);score(a,b,'Home safe')}
 flock[i]=[a,b,v*Math.exp(-dt*3.3),j*Math.exp(-dt*3.3)]}
 pet(a,b+4*s(7*t+i),W,.95,B)})
 px+=cl(x-px,-dt*860,dt*860);py+=cl(y-py,-dt*660,dt*660);p(px,cl(py+22,54,352),1,w<.27?'run':w<.55?'throw':'idle')}}})
wild('Wildlife in focus','🦉','owls wildlife photos camera bird owl birds hike forest',
'At the campsite you spent twenty minutes holding a branch out of my way while I tried to photograph an owl. The picture came out blurry. The one I kept is the next frame, your face peeking between the leaves.',
'Three owls are taking turns posing for our travel album.','All three portraits turn out perfectly round.',
'Slide the lens over the owl. When the ring fills, tap the camera before the owl moves out. Take three portraits.',3,
u=>{
 let {r,d,l,q,eyes,ring,score,say}=u,x=298,y=177,f=0,bx,by
 return{tap(X,Y){if(X>464&&Y>230){if(f>=.99){score(bx,by,'Portraits');f=0}else say(u.g.look?'Keep the subject inside the ring until it turns gold.':'Keep the lens on the owl until it turns gold.')}
 else{x=X;y=Y}},move(X,Y){if(X<475||Y<230){x=X;y=Y}},
 draw(t,b){let i=u.n;bx=295+156*s(.54*t+i*3);by=123+53*k(.85*t+i*5)
 if(u.g.look){
  if(u.g.look.kind==='fish'){u.pond(0);for(let i=0;i<6;i++)ring(bx+51+i*4,by+19-(t*32+i*29)%110,3+i%4,W,1)}
  else{
   const tail=14*s(3*t)
   l(bx-11,by+23,bx-39,by+25,B,12);l(bx-39,by+25,bx-52,by+9+tail,B,12)
   l(bx-11,by+23,bx-39,by+25,S,8);l(bx-39,by+25,bx-52,by+9+tail,S,8)
   d(bx-52,by+9+tail,5,W)
   l(bx-64,by+37,bx+61,by+37,B,15);l(bx-64,by+36,bx+61,by+36,S,10);l(bx-61,by+33,bx+58,by+33,Y,2)
   for(let j of [-1,1]){
    l(bx+j*44,by+36,bx+j*56,by+23,L,7);l(bx+j*50,by+33,bx+j*65,by+30,A,6)
   }
  }
  studioPaint(u.g.c,u.g.look,bx,by,88,.07*s(t*2),i===1||t%3.86>3.69?1:0)
  if(u.g.look.kind!=='fish')for(let j of [-1,1]){
   d(bx+18*j,by+32,9,B);d(bx+18*j,by+32,7,W)
   for(let a of [-1,1])l(bx+18*j+a*2,by+35,bx+18*j+a*2,by+38,S,1.2)
  }
 }else{ l(bx-65,by+34,bx+80,by+33,S,11);cel(bx,by,4.9,'..k.........k/..kk..kkk..kk/..kbkkhhhkkbk/.kbhhhhhhhhhbk/.kbwwwbhbwwwbk/kbwiiwwwwwiiwbk/kbwikkwwwkkiwbk/kbwkkkkykkkkwbk/kbpwwwhhhwwwpbk/.kbhwwwywwwhbk/.kbbhfffffhbbk/.kkbhyfyfyhbkk/..kkbhfffhbkk/...kbbhhhbbk/....kyykyyk/....kkkkkkk',{b:[S,'#bd7045','#62517e'][i%3]})
}
 f=cl(f+b*(h(x-bx,y-by)<76?1.52:-.96),0,1)
 ring(x,y,76,B,8);ring(x,y,76,f>=.99?Y:W,4)
 let c=u.g.c;c.beginPath();c.arc(x,y,69,-1.57,-1.57+f*6.28);c.lineWidth=8;c.strokeStyle=Y;c.stroke()
 N(u.n,i=>{r(17+i*61,15,55,63,W,5);r(21+i*61,19,47,42,B);if(!studioPaint(u.g.c,u.g.look,44+i*61,41,45,0,i===1?1:0)){d(44+i*61,41,16,'#b88c65');eyes(44+i*61,43,.85)}});r(470,240,112,100,f>=.99?Y:B,26);q('📷',526,286,55)
 }}})
wild('Low tide treasures','🐚','beach shells sand coast sea ocean beachcombing bucket collecting',
'Below the old lifeguard tower we made a rule that we could only take the prettiest shell home. You picked a chipped one with a tiny spiral inside. I still put it in my coat pocket before long trips.',
'Our favorite shells are hiding under the tide.','A scallop shell joins the treasures tucked in our basket.',
'Use three rectangles to collect all six shells. Tap opposite corners to mark each one. A crab empties your bucket.',6,
u=>{
 let {r,q,say,score,pond}=u,box,trace=0,corners,bucket=[],casts=0,list=[[112,72],[272,64],[493,82],[129,245],[302,259],[475,232]],crabs=[[381,135],[207,168]]
 return {tap(x,y){if(!box){u.tone(63);return box=[x,y]}
 let [i,j]=box,test=([a,b])=>(a-i)*(a-x)<=0&&(b-j)*(b-y)<=0;corners=[min(x,i),min(y,j),a(x-i),a(y-j)];trace=.5;box=null
 let caughtCrab=crabs.some(test);casts++
 let pile=list.filter(test)
 if(!caughtCrab){list=list.filter(o=>!test(o));bucket.push(...pile)}
 if(!list.length){bucket.forEach(z=>score(...z,u.g.look?'Treasures':'Shells'));return}
 if(caughtCrab||casts===3){trace=.3;u.tone(46);list=list.concat(bucket);bucket=[];casts=0;return say((caughtCrab?'A crab got in!':'Out of nets.')+' Try long, narrow rectangles.')}
 if(pile.length)u.joy(...pile[0]);say(bucket.length+(u.g.look?' / 6 treasures · ':' / 6 shells · ')+(3-casts)+' nets left')},
 draw(t,b){r(0,0,600,360,'#ffc6749e');pond(298+7*s(t*2));if((trace-=b)>0)r(...corners,'#fff9')
 N(38,i=>u.d(i*153%600,i*173%292,3,W));if(box){let [i,j]=box;u.l(0,j,600,j,B,2);u.l(i,0,i,360,B,2);u.d(i,j,11,P)}
 list.forEach(([x,y])=>{y+=3*s(x+t*2);if(studioPaint(u.g.c,u.g.look,x,y,66,.1*s(t+x)))return
 cel(x,y,4,'.....kkkkkkk/...kkwppwppwkk/..kwpwppwppwpwk/.kipwpprwrppwpik/kiipwprrwrrpwpwik/kwppwprrwrrpwppwk/.krpwprrwrrpwprk/..krpwrrwrrwprk/...krpwwwwwprk/....kkippikk/.....kkkkkk')})

 crabs.forEach(([x,y])=>{let z=y+3*s(t*4+x)
 for(let j of [-1,1])cel(x+j*29,z-10+4*s(t*6+j),4,'.k..k/kpkkrk/kpprrk/.krrk/..kk/..kk')
 cel(x,z,4,'...kk...kk/..kwwk.kwwk/..kikk.kkik/.kprrrrrrrpk/kppprrrrrpppk/krrrppkkpprrk/.krrrhhhhrrk/kkkkrrrrrkkkk/k..kkkkkkk..k/..kk.....kk',{r:'#df3d50'})})

 u.chip(307,330,box?'Other corner':(3-casts)+' nets left')
 }}})
wild('Honey for two','🐝','honey bees bee bloom flower garden spring pollination picnic',
'There was a bumblebee in the jam jar at our picnic by the footbridge. You fished it out on a spoon. We sat with our knees touching until its little wings dried and it vanished into the lavender.',
'The old orchard needs one more honey run before the rain.','Even the branches above the picnic blanket are blooming.',
'Tap a star flower to gather pollen. Visit two plain flowers to share it. Refill at either star as needed.',6,
u=>{
 let {bloom,d,q,score,say,joy}=u,x=91,y=161,load=0,dest=-1,open=[],flowers=[[95,158],[508,158],[203,70],[310,74],[407,76],[180,243],[306,247],[419,234]]
 return {tap(a,b){dest=flowers.findIndex(([i,j])=>h(i-a,j-b)<58)},
 draw(t,dt){flowers.forEach(([i,j],b)=>{bloom(i,j,b<2?P:open[b]?W:'#98aece',1.4)
 if(b<2)q('★',i,j,30,B);if(open[b])q('♥',i,j,21,B)})
 if(dest>=0){let [i,j]=flowers[dest],m=h(i-x,j-y)||.01,z=min(1,dt*412/m);x+=(i-x)*z;y+=(j-y)*z
 if(m<6){if(dest<2){load=2;joy(x,y);say('Two loads of pollen ready.')}else if(!open[dest]){if(load){load--;open[dest]=1;score(x,y,'Flowers')}else say('Refill at a star flower.')}dest=-1}}
 if(dest>=0){let [a,b]=flowers[dest];N(6,i=>d(x+(a-x)*i/6,y+(b-y)*i/6,3,Y))};let j=y-29+5*s(t*7)
 cel(x-7,j-13+4*s(29*t),3.8,'.kkk..kkk/kixukkiixk/kxxxukxxuk/.kuuuuuuk/..kkkkkk')
 cel(x,j,3.5,'..........k..k/....kkkkkk.kk/...kyykeyykkk/..kyiykyyyyyyk/.kyyykyyyikyyk/kkyyykyyykkyyk/.khhhkhyyypprk/..khhkhhhhyhk/...kkkkkkkkk',{e:B})
 N(load,i=>cel(x-31-i*15,j,2.6,'..kk/.kiyk/kyyyyk/.khhk/..kk'))
 }}})
wild('To the breakers','🐢','turtle turtles coastal rescue ocean sea crossing hatchlings sand',
'We got up before sunrise on the last morning at the beach. You stood quietly beside me in the cool sand while the last tiny turtle made it to the surf. I was glad you knew when to stop taking photos.',
'A hatchling needs a path through the drifting logs.','The tide carries our little traveler back to the reef.',
'Tap a ring on the next row to swim there. Dodge the drifting logs as you land. A bump sends you back to shore.',5,
u=>{
 let {r,d,q,pond,say,joy}=u,lane=0,y=316,v=0,x=300,travel=0,wait=0,to=0,from=0
 const X=(i,t)=>((t*(95+14*i)+113*i)%716)-58
 const track=[3,2,3,3,2],cx=(i,j)=>[80,190,300,410,520][(j+[1,0,2,0,1][i])%5]
 return{tap(a,b){
  if(lane>=5||travel||wait>0)return
  let choices=N(track[lane],i=>cx(lane,i)),Z=choices.find(u=>h(a-u,b-(261-lane*55))<43)
  if(Z==null)return say('Tap a gold ring in the next row.')
  from=x;to=Z;travel=.54;u.tone(57+lane*2)
 },
 draw(t,b){v+=b;pond(16);r(0,299,600,61,'#fbc985')
 N(5,i=>{
  let j=261-i*55
  if(i===lane)N(track[i],z=>{let a=cx(i,z)
   u.ring(a,j,24+1.8*s(t*6+z),B,7);u.ring(a,j,24+1.8*s(t*6+z),Y,4)})
  for(let k=0;k<2;k++){
   let a=(X(i,v)+58+358*k)%716-58,xx=i%2?600-a:a
   r(xx-58,j-14,116,28,B,13);r(xx-55,j-12,110,24,S,10)
   r(xx-42,j-7,74,3,'#e3a464');r(xx-29,j+4,55,3,'#673740')
   d(xx+40,j,10,'#dea165');d(xx+40,j,5,S)
   u.l(xx-24,j-10,xx-9,j-17,L,8);u.l(xx-24,j-10,xx-31,j-20,A,9)
  }
 })
 if(wait>0){wait-=b;u.ring(x,y,39-45*wait,C,3)
  if(wait<=0){lane=0;x=300;y=316}}
 else if(travel){
  travel=max(0,travel-b);let z=1-travel/.54
  x=from+(to-from)*z;y=316-lane*55-z*55-22*s(z*3.14159)
  if(!travel){
   let dist=(a(lane%2?600-x-X(lane,v):x-X(lane,v)))%358
   if(min(dist,358-dist)<75){u.tone(46);wait=.48;u.fx(x,y,C);say('Caught by a log. Lead the gap as it moves.')}
   else{lane++;joy(x,y);say(lane+' / 5  ·  Toward the sea')}
  }
 }
  for(let i of [-1,1])for(let j of [-1,1])cel(x+i*21,y+j*11+s(t*8+i)*5,3.7,'..kk/.kllk/klgggk/kgggak/.kaak/..kk')
 cel(x,y-5,4,'....kkk/...klllgk/..klilllgk/..kkglggkk/...kgllgk/..kkkkkkk/.klyyylylk/klygaagylgk/kygaaaagygk/kgayggyagak/kgayggyagak/kgygaagygak/.kggyyggak/..kgaaagk/...kkkkk')

 if(lane===5){lane++;u.g.win()}
 }}})
wild('The fox in the stars','🌌','sky stars constellations night astronomy moon stargazing rooftop',
'On the roof above your apartment you traced a fox in the stars with my finger. The ears were obvious, the tail a bit of a stretch. Now I look for its face whenever I get home late.',
'The night fox has lost its outline in a cloud.','Two bright ears point us toward the next stretch of sky.',
'Join the stars from 1 to 8 to draw the night fox. Tap each star or slide along the trail.',8,
u=>{
 let {l,r,d,q,ring,score,say}=u,pts=skyPaths[u.g.look?.key]||[[303,290],[151,169],[120,55],[222,104],[361,104],[480,55],[447,169],[303,196]]
 function trace(x,y){let j=pts.findIndex(([a,b])=>h(a-x,b-y)<47)
 if(j===u.n){score(...pts[j],'Stars joined')}
 else if(j>u.n)say('Find star '+(1+u.n)+' next.')}
 return {tap:trace,move:trace,draw(t){r(0,0,600,360,'#201440ba')
 N(90,i=>d(3+i*137%593,i*93%354,1.8+s(t*4+i),W));let star=t*113%940-165;l(star,star*.28,star-51,star*.28-14,'#fff8',3);d(star,star*.28,4,Y)
 if(u.g.look){
  for(let [a,b] of starLinks(u.g.look.key)){
   const lit=Math.max(a,b)<u.n
   if(lit)l(...pts[a],...pts[b],'#fb872e60',12)
   l(...pts[a],...pts[b],lit?Y:'#aca5df86',lit?5:3)
  }
 }else{ for(let j=1;j<pts.length;j++){let b=j===7?0:j-1;l(...pts[b],...pts[j],j<u.n?Y:'#aca5df86',j<u.n?6:3)}
 if(u.n>=7){l(...pts[6],...pts[0],Y,6);l(...pts[1],...pts[6],C,3);for(let i of [-1,1])d(300+i*72,195,8,W)}
}
 pts.forEach(([x,y],i)=>{if(i===u.n)ring(x,y,33+4*s(5*t),Y);d(x,y,23,i<u.n?Y:B);q(i<u.n?'✦':String(i+1),x,y,27,i<u.n?B:W)})
 }}})
wild('Under the oak','🐿️','autumn acorns forest treasure park squirrels leaves picnic',
'At the park near your old school, a squirrel hid an acorn right between our shoes. We finished our lunch without moving our feet. You took the long way around the bench so you wouldn’t disturb his hiding spot.',
'A squirrel forgot where she buried two winter snacks.','She tucks one acorn into each cheek and bounds home.',
'Hold a leaf pile to dig. Its number counts steps across and down to the acorn. Bright piles fit the clues. Four digs each.',2,
u=>{
 let {r,q,d,chip,say,score}=u,seen={},goal=12,tries=4,round=0
 const dist=i=>a(i%6-goal%6)+a((i/6|0)-(goal/6|0))
 const valid=i=>Object.keys(seen).every(p=>a(i%6-p%6)+a((i/6|0)-(p/6|0))===seen[p])
 const bury=()=>{seen={};tries=4;goal=[4,15,7,1,14,9,11,16,12][round++%9]}
 let pressed=null
 function dig(x,y){let b=Math.round((x-80)/87),j=Math.round((y-109)/84),i=j*6+b
 if(b<0||b>5||j<0||j>2)return
 if(!valid(i))return say('Use the numbers. Only bright piles still fit.')
 if(!dist(i)){score(x,y,'Acorns found');bury();if(u.n===1){goal=16;seen[7]=dist(7)}}
 else if(!--tries){u.tone(52);bury();say('The squirrel moved it! Four new digs.')}
 else{seen[i]=dist(i);say(seen[i]===1?'One step away! Check a neighboring pile.':seen[i]+' steps away. Try another pile.');u.tone(73-seen[i])}}
 return {tap(x,y){if(y>65&&y<318)pressed=[x,y,0]},move(x,y){if(pressed&&h(x-pressed[0],y-pressed[1])>41)pressed=null},
 up(){if(pressed)say('Hold a pile until the ring fills.');pressed=null},
 draw(t,dt){if(pressed&&(pressed[2]+=dt)>.34){dig(...pressed);pressed=null}
 r(24,67,552,251,'#5d31489f',26);q('🐿️',196,35+4*s(t*6),57);N(u.n,i=>{r(421+i*41,32,25,28,S,12);r(417+i*41,22,33,15,Y,8)})
 chip(323,36,tries+' digs left')
 N(18,i=>{let x=80+i%6*87,y=109+(i/6|0)*84
 d(x,y,36,seen[i]?seen[i]===1?Y:W:'#743e2d')
 if(seen[i])q(String(seen[i]),x,y,31,B)
 else if(valid(i)){u.ring(x,y,34,Y,3);q('🍂',x-9,y+1,46);q('🍁',x+9,y+s(i+t*3)*4,40)}
 else{u.l(x-8,y-8,x+8,y+8,'#b27761',4);u.l(x+8,y-8,x-8,y+8,'#b27761',4)}
 if(pressed&&h(x-pressed[0],y-pressed[1])<43)N(Math.ceil(pressed[2]*72),i=>d(x+34*s(i*.262),y-34*k(i*.262),4,C))
 })}}})
wild('The radish raid','🐰','rabbits bunny vegetable farm garden carrot burrow critter',
'On our first visit to the community garden, a rabbit sat in the middle of the lettuce like a tiny landlord. You offered him a radish and announced we were all paid up through June.',
'A sleepy mole keeps turning up for the rabbits’ breakfast.','Everybody gets a radish and the mole goes back to bed.',
'Tap six rabbits as they pop up. A miss scares one away. Look for long pink ears and leave the moles alone.',6,
u=>{
 let {d,r,q,pet,say,score}=u,v=0,m=0,f=0,hide=0,spent=-1,spots=N(6,i=>[110+i%3*190,123+(i/3|0)*150])
 function next(){
  let jump=[2,3,1,4,2,5,3,1,3,2,5][f++%11]
  v=0;hide=.2;m=(m+jump)%6
  if(m===spent)m=(m+1)%6
 }
 return {tap(x,y){
  if(hide>0||v<.105)return
  let j=spots.findIndex(([i,b])=>h(i-x,b-y-41)<55)
  if(j===m){spent=m;score(x,y,'Rabbits fed');next()}
  else{say('It slipped away. Look for long pink ears!');u.tone(49);next();hide=.43}},
 draw(t,b){if(hide>0)hide-=b;else v+=b*(.64+u.n*.05)
 if(v>1)next()
 spots.forEach(([x,y],i)=>{r(x-62,y-23,124,46,S,24);r(x-55,y-20,110,35,B,19)
 if(hide<=0&&(m===i||i===(m+2)%6)){let a=y-25*min(1,v*6,(1-v)*6)
 if(i===m)pet(x,a,W,1.27,W)
 else pet(x,a,'#92725e',1.15,S)}
 r(x-61,y+9,122,15,A,8);N(8,k=>d(x-54+k*15,y+16,8,L))})
 radish(300,331);function radish(x,y){cel(x,y,4,'...k...k/.kkgk.klk/.klggklgk/..kkggkk/..kkkakk/.kipppprk/kipppprrrk/kpppprrrrk/.kwwwffvk/..kwwwvk/...kkwk/....kk')}
 }}})
wild('Wind on the meadow','🦋','butterfly butterflies sky flowers breeze fields wind flying',
'We walked through waist high grass behind the cottage and a blue butterfly settled on your sleeve. You held your arm still so long your elbow began to wobble. I got to carry your books the whole way home.',
'A blue butterfly needs a lift above the meadow.','A trail of blue dust follows the butterfly into the hills.',
'Tap to flap upward. Rest to float down. Brush past five blossoms as they drift by. Missed flowers return.',5,
u=>{
 let {d,l,bloom,joy,score}=u,y=172,v=0,x=536,m=0,open=false
 return {tap(){v=-141;open=true;u.tone(69)},
 draw(t,b){N(15,i=>{let a=(i*99+624-(t*39)%660)%660-22;l(a,361,a+3*s(i+t),329+10*s(i+t),A,5);d(a+3*s(i+t),329+10*s(i+t),5,W)});if(open){y=cl(y+v*b,40,288);v=min(v+213*b,120);if(y===288)v=0;x-=b*(111+u.n*11)}
 let j=[111,222,165,79,252][m]+s(t*2)*8
 l(x,358,x,j,A,7);l(x,j+75,x-25,j+54,L,10);bloom(x,j,u.n%2?P:W,1.3)
 if(h(x-170,y-j)<65){score(x,j,'Blooms visited');x=-65}
 if(x< -54){x=654;m=(m+1)%5}
 N(8,i=>d(163-i*14,y+3*s(i+t*4)+i*3,5-i*.47,Y))
 for(let i of [-1,1])cel(168,y+i*(17+6*s(t*15)),4,'........kkkk/......kknuink/.kkk.knuiiunk/kniunkuixuunk/knxuukuuxujk/knuujkjuujnk/.kjjpnjujnk/..knpjnnnk/...kkkkkk',null,i*(.83+.26*s(t*15)))
 cel(175,y,4.4,'...........k/..........k/.kkkkkkkkkkk/kcnnnnnnnkik/..kkkkkkkkkk/..........k/...........k')


 if(!open)u.chip(315,66,'Tap to fly')
 }}})
wild('One more bounce','🦭','aquarium seals sea ball pool show zoo circus juggling',
'In the front row of the seal show at the aquarium, we were the only ones without ponchos. You tried to shelter us under a single folded map. I kept that soggy blue scrap in my wallet all summer.',
'A curious seal has stolen our beach ball.','The seal balances the ball on his nose and takes a bow.',
'Tap or slide to guide the seal under the ball. Bounce it on his nose six times. A splash lets you try again.',6,
u=>{
 let {d,r,l,eyes,pond,score,say}=u,x=132,c=143,v=0,w=109,y=75,run=false
 function move(a){x=cl(a,34,566);run=true}
 return {tap:move,move,draw(t,b){pond(267)
 if(run){c+=w*b;y+=(v+=430*b)*b;if(c<24||c>576){w*=-1;c=cl(c,24,576)}
 if(y>=213&&y-v*b<213&&v>0&&a(x-c)<59){v=-354;y=213;w=cl(w+(c-x)*1.6,-188,188);if(a(w)<79)w=106;score(x,245,'Bounces')}
 if(y>334){run=false;c=x;y=74;v=0;say('Tap to serve again. Your bounces still count.')}}
 let j=267+3*s(4*t)
 cel(x,j,5.3,'......kkkkk/....kkxiuujkk/...kuxkkkkkjuk/..kuxxikkkxxxuk/..kxxxxwkwxxxxk/.kxikxwwkwwxkixk/.kxkkxwkwkwxkkxk/.kuppxxxxxxxppuk/.kuxxxxxxxxxxxuk/..kuxxxwwwxxxuk/..kjuxwwwwwxujk/.kjuuwwwwwwwuujk/kjuuwwwwwwwwwuujk/kuukwwwwwwwwwkuuk/.kkkuwwwwwwwukkk/...kjjuuuuujjk/....kkkkkkkkk',{u:'#aec7df',j:'#7b90b1'})
 for(let i of [-1,1]){l(x+i*28,j-20,x+i*54,j-27,W,3);l(x+i*29,j-15,x+i*58,j-11,W,3)}
 r(x-50,j+37,103,5,C);r(x-32,j+43,34,3,W)

 N(5,i=>d(c-w*.026*i,y-v*.026*i,9-i*1.55,'#fff9'));cel(c,y,4,'....kkkkk/...kuwwwwrk/..kuuiwwprrk/.kuuiwwwprrrk/.kuuuwwwprrrk/kxxuuuyypppppk/kxxxuyyyyppppk/kxxxuyyyyppppk/.kwwuuyywwwwk/.kppuujjwwwvk/..kppujjwwvk/...krrjjvvk/....kkkkk');l(c,207,c,224,Y,4)
 if(!run)u.chip(323,144,'Tap to serve')
 }}})
wild('Lily pad lunch','🐸','frog frogs creek pond pondlife fishing tadpole reeds flies',
'Down by the creek, we were trying to record the frogs for your little brother. Every time you pressed the button they went silent. The recording is forty seconds of us trying not to laugh and one perfect croak.',
'A green friend on a lily pad has ordered the special.','With a satisfied croak, the frog points out a shortcut.',
'Drag from the frog toward a blue fly. Release to snap it up. Catch five and avoid the ladybugs.',5,
u=>{
 const {d,l,r,pond,ring,q,say,score}=u
 let shoot=0,X=0,Y=-1,kick=0,hit=false,tired=0,caught=[],bugs=N(5,i=>[66+117*i,72+i%2*78])
 let aiming=false
 function aim(x,y){let z=h(x-300,y-260)||1;X=(x-300)/z;Y=(y-260)/z}
 return{tap(x,y){if(shoot>0||tired>0||h(x-300,y-260)>80)return;kick=0;aiming=true;X=0;Y=-1},
 move(x,y){if(aiming)aim(x,y)},up(x,y){if(!aiming)return;aiming=false
 if(y>224||h(x-300,y-260)<85)return
 aim(x,y);shoot=.44;hit=false;u.tone(59)},
 draw(t,b){tired-=b;if(tired>0)u.chip(303,319,'Oops!');pond(236);r(195,284,210,44,A,24);r(191,271,218,31,L,19);u.bloom(210,254,W,.67)
 if(aiming)N(19,i=>d(300+X*i*18,260+Y*i*18,2.6,W))
 let w=shoot>0?400*s(shoot/.44*3.14159):0
 N(6,i=>{l(8+i*16,338,8+i*16,240+i*13,A,6);d(8+i*16,240+i*13,7,Y)});if(shoot>0){l(300,260,300+w*X,260+w*Y,P,11);d(300+w*X,260+w*Y,12,P);shoot-=b}
 bugs.forEach(([i,j],n)=>{let x=i+33*s(t*1.7+n),y=j+18*s(t*2.8+i)
 if(caught.includes(n)||n===kick-1&&shoot>0)return
 if(n===2||n===4)cel(x,y,4,'.k.....k/..kkkkk/.kikkkik/.kkkkkkk/krprkrprk/krkrkrkrk/krrrkrrrk/.krkkkrk/..kkkkk')
 else{for(let a of [-1,1])cel(x+12*a,y-9+s(23*t)*5,3.6,'.kkk/kixxk/kxxuk/.kuk/..k');cel(x,y,3.8,'..kkk/.kiuuk/kiuuujk/kuukuuk/kuuuujk/.kjjjk/..kkk')}

 if(!hit&&shoot>0){let a=x-300,v=y-260,f=cl(a*X+v*Y,0,w)
 if(h(a-X*f,v-Y*f)<22){hit=true
 if(n===2||n===4){tired=1.2;u.tone(48);say('A ladybug! Aim for a blue fly.')}
 else{kick=n+1;caught.push(n);score(x,y,'Flies caught')
  if(caught.length===3){caught=[];for(let v of [0,1,3])bugs[v][1]=223-bugs[v][1]}}}}
 })
 cel(300,254+2*s(4*t),5,'....kkk.....kkk/...klllk...klllk/..kliwwgkkkgwwilk/..klwwwllgllwwwlk/..kgwwwlllllwwwgk/.kggglllglglllgggk/.kgppgggggggggppgk/klgggkkkkkkkkkggglk/kglgggwwwwwwwggglgk/kglkgwwwwwwwwwgklgk/.kgkgwggwwwggwgkgk/.kkkkglgwwglgkkkk/...kkkakkkakkk')
 for(let i of [-1,1])r(295+i*25+4*X,233,9,10,B)

 }}})
wild('Dewdrop weaver','🕸️','spider web cobweb mist dawn morning dew raindrops garden autumn',
'The garden gate had a spiderweb across it on my first morning at your house. In the fog, every strand had turned silver. You took me around through the kitchen just so the spider could finish her breakfast.',
'A tiny weaver wants to hang jewels between six twigs.','Dawn lights up a necklace of dew across the gate.',
'Tap three pegs to make a triangle around a dewdrop. Catch all four. You can try as many triangles as you like.',4,
u=>{
 let {d,l,r,eyes,q,score,say,ring}=u,drop=[[165,135],[366,94],[443,196],[263,241]],posts=[[73,94],[279,40],[530,69],[514,283],[302,301],[83,264]],sel=[],old=[],x=70,y=94
 let cross=(a,b,v)=>(b[0]-a[0])*(v[1]-a[1])-(b[1]-a[1])*(v[0]-a[0])
 function triangle(a,z,w){let t=[a,z,w];t.forEach((v,i)=>l(...v,...t[(i+1)%3],W,4))}
 return {tap(i,j){let p=posts.find(([a,b])=>h(i-a,j-b)<46);if(!p)return
 if(sel.includes(p)){sel=sel.filter(a=>a!==p);return}
 if(!sel.length)old=[]
 sel.push(p);u.tone(67+sel.length)
 if(sel.length===3){let a=drop.length
 drop=drop.filter(v=>{let signs=sel.map((p,i)=>cross(p,sel[(i+1)%3],v))
 if(min(...signs)<0&&max(...signs)>0)return true
 score(...v,'Dewdrops');return false})
 if(a===drop.length)say('Aim wider. Put the drop inside the triangle.')
 old=sel;sel=[]}},
 draw(t,b){r(0,0,600,360,'#13344566')
 posts.forEach((p,i)=>{l(...p,...posts[(i+1)%6],'#e3fbff7a',3);d(...p,28,S);d(...p,21,sel.includes(p)?Y:W)})
 if(old.length)triangle(...old)
 if(sel.length>1)l(...sel[0],...sel[1],W,5)
 drop.forEach(([a,b])=>{let v=b+4*k(a+3*t);d(a,v,18,C);d(a-6,v-6,5,W);ring(a,v,20,W,2)})
 let z=sel.at(-1)||old.at(-1)||posts[0]
 x+=(z[0]-x)*min(1,b*9);y+=(z[1]-y)*min(1,b*9)
 for(let i of [-1,1])N(4,j=>l(x,y+4*j-6,x+i*27,y+j*9-13+3*s(t*15+j),B,4))
 cel(x,y,4,'...kkk/..kicck/.kicccck/kcikckick/kckkckkck/kppcccppk/.kncccnk/..kkkkk')
 }}})
wild('Skates on the floe','🐧','penguins ice skating winter snow sled polar icebergs slide rink',
'The rink near the station rented little plastic penguins to beginners. You insisted we share one even though you could skate backwards. After three slow laps, I realized I had been holding on to your sleeve the whole time.',
'A penguin has lost three scarves in the snow.','Bundled in stripes, the penguin slides home to the colony.',
'Tap along the penguin’s row or column. Slide until you hit a rock or the edge. Use the rocks as brakes to reach all three scarves.',3,
u=>{
 let {r,q,l,d,score,say}=u,cell=0,target=0,blocks=[6,7,16],items=[1,5,13],x=115,y=53
 const xy=i=>[115+i%5*91,53+(i/5|0)*82]
 return {tap(a,b){if(cell!==target)return
 let X=Math.round((a-115)/91),Y=Math.round((b-53)/82),dx=X-cell%5,dy=Y-(cell/5|0)
 if(X<0||X>4||Y<0||Y>3||dx&&dy)return say('Tap in the same row or column.')
 let n=Math.sign(dx)+5*Math.sign(dy)
 if(n)while(target+n>=0&&target+n<20&&(n!==1||target%5<4)&&(n!==-1||target%5>0)&&!blocks.includes(target+n))target+=n
 if(cell===target)say('Try another direction.')},
 draw(t,b){let z=xy(target);x+=cl(z[0]-x,-b*338,b*338);y+=cl(z[1]-y,-b*338,b*338)
 if(x===z[0]&&y===z[1])cell=target
 N(20,i=>{let [v,j]=xy(i);r(v-42,j-38,84,76,i%5===cell%5||(i/5|0)===(cell/5|0)?'#fff5d9':'#bcf2ffdc',13);l(v-27,j+12,v-16,j+1,W,5);if(blocks.includes(i))q('🪨',v,j,50)
 if(items.includes(i)){let a=j+3*s(4*t+i);r(v-22,a-19,44,16,P,6);r(v-5,a-14,16,32,P,5);N(3,j=>r(v-5,a+j*7,16,3,W));if(h(x-v,y-j)<27){items=items.filter(m=>m!==i);score(v,j,'Scarves')}}})
 if(cell!==target)N(4,i=>d(x+(xy(cell)[0]-x)*i/5,y+(xy(cell)[1]-y)*i/5,6-i,C));let j=y+3*s(t*6)
 cel(x,j,4.3,'.....kkkkk/....knnnnnk/...knjnnnnnk/..knwwwnwwwnk/..kwikwwwkiwk/..kwkkwywkkwk/..knppyyyppnk/.knnnnnhnnnnnk/knnwwwwwwwwwnnk/knkwwwwwwwwwknk/kkkwwwwwwwwwkkk/...kwwwwwwwk/...knnwwwnnk/..kyyykkkyyyk/..kkkkk.kkkkk')
 N(u.n,i=>r(x-24,j+i*6,48,6,[P,L,Y][i],4))
 }}})
wild('Beaver brook','🦫','beaver river stream pond water nature dam waterfall woods',
'From the old railway bridge we watched a beaver pull a branch twice his size across the stream. You were halfway through a story when he surfaced again. We forgot the end of it and stayed on the bridge until dark.',
'Three ponds below the dam have almost dried up.','The beaver floats a twig past the last full pond.',
'Open each gate, then close it when the water reaches the gold line. Set all three ponds.',3,
u=>{
 let {r,d,l,q,pet,chip,say}=u,v=[0,0,0],on=[0,0,0],held=0,done=false,goal=[65,105,81]
 return {tap(x){let i=cl(Math.floor(x/200),0,2);on[i]^=1;u.tone(on[i]?68:56)},
 draw(t,b){pet(300,42,S,1.1,B)
 N(9,i=>{let x=i*85+22*s(t*2+i);r(x,41+7*k(t*3+i),40,6,C,3)})
 r(0,61,600,32,'#a56841',7)
 let good=0
 v.forEach((a,i)=>{let x=100+i*200;v[i]=cl(a+b*(on[i]?21+i*6:-8),0,147)
 let ok=Math.abs(a-goal[i])<(u.g.easy?27:17)
 if(ok&&!on[i]){good++;v[i]=a}
 r(x-69,141,138,164,B,18);if(a>0)r(x-62,298-a,124,a,C,8)
 if(on[i])N(4,j=>r(x-22+j*12,103,8,196-a,'#a4ebfff0',3))
 l(x-72,298-goal[i],x+72,298-goal[i],Y,6)
 if(on[i])N(6,j=>d(x-28+j*11,296-a-4*s(j+t*13),4,W));if(ok)chip(x,168,on[i]?'Close!':'Set',A)
 r(x-68,53,136,64,on[i]?A:S,13);q(on[i]?'Close':'Open',x,86,23,W)
 })
 let next=good===3?held+b:0
 if(!next&&held>0)say('Fill each pond to the line and close the gate.')
 held=next;chip(300,332,good===3?'Hold steady…':good+' / 3 ready')
 r(201,348,min(198,held*99)+1,7,Y,3)
 if(held>=2&&!done){done=true;u.g.win()}
 }}})
})();

const $=id=>document.getElementById('lf-'+id), root=document.getElementById('lantern');

const CSS="\n#lantern{--ink:#232340;--rose:#ae3344;--paper:#fff8e9;--muted:#6a5862;--mist:#eee3d4;--mint:#196157;color-scheme:light;isolation:isolate;box-sizing:border-box;background:var(--paper);color:var(--ink);font:16px/1.5 \"Trebuchet MS\",Avenir,system-ui,sans-serif;max-width:1080px;margin:0 auto;overflow:hidden;border-radius:18px;container-type:inline-size;}\n#lantern *{box-sizing:border-box;letter-spacing:normal}\n#lantern :is(h1,h2,h3,p){color:inherit;margin:0;padding:0;overflow-wrap:anywhere}\n#lantern :is(h1,h2,h3,.brand){font-family:Georgia,\"Times New Roman\",serif;font-weight:bold;line-height:1.06;letter-spacing:-.043em;text-wrap:balance}\n#lantern h1{font-size:clamp(38px,7.4cqw,74px)}#lantern h2{font-size:clamp(27px,4.5cqw,44px)}#lantern h3{font-size:23px}\n#lantern :is(button,input,textarea,select){font:inherit;color:inherit;padding:10px 14px;margin:0;border:1.5px solid #e2d3c5;border-radius:13px;min-width:0;background:white}\n#lantern button{cursor:pointer;font-weight:700;font-size:15px;min-height:43px;line-height:1.24;transition:transform .15s,background .15s;border-radius:24px;touch-action:manipulation}\n#lantern button:hover:not(:disabled){transform:translateY(-2px);border-color:#ab8076}\n#lantern button:active:not(:disabled){transform:scale(.96)}\n#lantern :focus-visible{outline:3px solid #269884;outline-offset:2px}\n#lantern button:disabled{opacity:.48;cursor:default}\n#lantern button.hot{color:#fffdf6;background:var(--rose);border-color:var(--rose);box-shadow:0 3px 0 #7a2337;padding:12px 21px}\n#lantern button.green,#lantern button.selected{color:white;background:var(--mint);border-color:var(--mint)}\n#lantern button.bare{background:transparent;color:inherit;border-color:transparent;padding:8px}\n#lantern button.brand{font-size:22px}\n#lantern input:not([type=checkbox]),#lantern textarea,#lantern select{width:100%;min-height:46px;outline-offset:2px;color:var(--ink)}\n#lantern label{display:grid;gap:5px;font-size:15px;font-weight:700;min-width:0}\n#lantern textarea,#lantern input{font-size:16px!important;font-weight:400;resize:vertical;line-height:1.5}\n#lantern canvas{display:block;max-width:100%;width:100%;height:auto}\n#lantern .nav,#lantern .row{display:flex;gap:9px;align-items:center;flex-wrap:wrap}\n#lantern .nav{padding:10px 3%;justify-content:space-between;font-size:16px;background:#fff8e9}\n#lantern .trim{height:5px;background:repeating-linear-gradient(120deg,#c64649 0 14px,transparent 14px 24px,#2f6a70 24px 38px,transparent 38px 48px)}\n#lantern .row.spread{justify-content:space-between}\n#lantern .stack{display:grid;gap:16px;align-content:start;min-width:0}\n#lantern .tight{gap:8px}\n#lantern .pad{padding:clamp(18px,4cqw,42px)}\n#lantern .label{font-size:13px;line-height:1.3;font-weight:800;text-transform:uppercase;letter-spacing:.14em;color:var(--rose)}\n#lantern .muted{font-size:15px;line-height:1.45;color:var(--muted)}\n#lantern .hero{position:relative;display:grid;align-items:center;background:#181731;min-height:clamp(390px,57cqw,555px);overflow:hidden}\n#lantern .hero canvas{height:100%;object-fit:cover;position:absolute;inset:0;object-position:60% center}\n#lantern .hero:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#141332f5,#1b183880 44%,transparent 70%)}\n#lantern .copy{position:relative;z-index:1;width:68%;padding:5.8%;display:grid;justify-items:start;gap:17px;color:#fff9eb}\n#lantern .copy em{font-family:Georgia,serif;color:#ffcd7f}\n#lantern .copy .label{color:#ffe9af}#lantern .copy p{max-width:310px;font-size:17px;line-height:1.45}\n#lantern .copy button:not(.hot){background:#fff6dc;color:var(--ink);border-color:#fff6dc}\n#lantern .copy button.hot{background:#e24949;border-color:#e24949;box-shadow:0 3px #88283e}\n#lantern .tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}\n#lantern .tile{overflow:hidden;border-radius:16px;background:#fffdf7;text-align:left;display:flex;flex-direction:column;align-items:stretch;padding:0;box-shadow:0 3px #ead8c4;font-size:16px}\n#lantern .tile div{padding:11px 12px;display:grid;gap:6px}\n#lantern .tile span{color:var(--muted);font-weight:500;font-size:14px}\n#lantern .tile canvas{aspect-ratio:5/3}\n#lantern .studio{display:grid;grid-template-columns:1fr 1fr;align-items:start;gap:25px}\n#lantern .studio.wide{grid-template-columns:1.18fr 1fr}\n#lantern .paper{padding:16px;border:1px solid #ebd5bf;border-radius:18px;background:#fffcf6}\n#lantern .polaroid{background:#fffdf4;padding:10px 10px 16px;box-shadow:1px 4px 13px #542a281a;border-radius:6px;transform:rotate(1deg);display:grid;gap:14px;text-align:center}\n#lantern .polaroid canvas{border-radius:4px}\n#lantern .duo{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n#lantern .mini{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n#lantern .mini button{padding:7px 11px;font-size:14px;min-height:40px}\n#lantern .mini button.swatch{width:42px;height:42px;border:4px solid #fff;border-radius:100%;box-shadow:0 0 0 1px #e4d3bd}\n#lantern .mini button.swatch.chosen{box-shadow:0 0 0 3px var(--ink)}\n#lantern .station{background:#faf0df;justify-content:space-evenly;padding:9px 3%;gap:4px}\n#lantern .station button{font-size:14px;padding:6px 10px}\n#lantern .writing{font:20px/1.48 Georgia,serif;white-space:pre-wrap;overflow-wrap:anywhere}\n#lantern .linepaper{background:repeating-linear-gradient(white 0 31px,#e0edea 31px 32px);font:19px/32px Georgia,serif!important;padding:7px 14px!important}\n#lantern button.option{border-radius:14px;text-align:left;padding:12px;display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center}\n#lantern button.option i{font-size:27px;font-style:normal}#lantern button.option small{display:block;font-size:14px;font-weight:400;line-height:1.4;margin-top:4px;color:#755964}\n#lantern .option.selected small{color:#e1f8ee}\n#lantern .press{height:8px;border-radius:10px;background:#f2dfc2;overflow:hidden}#lantern .press b{background:#d44644;display:block;height:100%;animation:sorter .8s ease-out}\n@keyframes sorter{from{width:0}to{width:100%}}\n#lantern .flight{background:#15162f;color:#fff6dc;padding:0 0 18px}\n#lantern .flight .label{color:#ffd484}\n#lantern .flight .muted{color:#dfdaeb}\n#lantern .flight .frame{position:relative;overflow:hidden;background:#1d1d3c}\n#lantern .flight .cap{padding:14px 18px;align-items:center}\n#lantern .flight .playbox{max-width:800px;margin:auto}\n#lantern .flight button{background:#302e4d;border-color:#534c6c;color:paper;color:#fff6dc}\n#lantern .flight button.hot{color:#3e1d28;background:#ffd475;border-color:#ffd475;box-shadow:0 3px #ae663d}\n#lantern .flight button.selected{background:#8bfae1;color:#20243c}\n#lantern .hud{background:#292541;padding:10px 16px;font-weight:bold;font-size:16px;min-height:45px;text-align:center;color:#ffdf91}\n#lantern .trail{display:flex;align-items:center;gap:6px}\n#lantern .trail i{height:12px;width:12px;border-radius:50%;background:#625c72;border:2px solid #faf2d844}\n#lantern .trail i.lit{background:#ffc654;box-shadow:0 0 14px #ffc65477}\n#lantern .letter{color:var(--ink);background:#fffbeb;border-radius:5px;box-shadow:0 6px 0 #dbc2a3;transform:rotate(-.6deg);padding:clamp(18px,4cqw,48px);margin:6px 5% 18px}\n#lantern .flight .letter .muted{color:var(--muted)}#lantern .letter .label{color:var(--rose)}\n#lantern .notice{color:#aa2943;font-weight:600}\n#lantern .gold{color:#ffd371}\n#lantern .enter{animation:pageIn .34s ease-out}\n@keyframes pageIn{from{opacity:.45;transform:translateY(6px)}}\n@container(max-width:740px){#lantern .studio,#lantern .studio.wide{grid-template-columns:minmax(0,1fr);gap:18px}#lantern .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}#lantern .polaroid{max-width:420px;margin:auto;width:100%}#lantern .station button{padding:7px 9px}#lantern .copy{width:73%}}\n@container(max-width:580px){#lantern .hero{min-height:0;padding-top:59%}#lantern .hero canvas{height:auto;object-fit:contain}#lantern .hero:after{background:linear-gradient(0deg,#181731 0%,#181731 48%,transparent 72%)}#lantern .copy{width:100%;margin-top:-9%;padding-top:0;gap:14px}#lantern .copy h1{font-size:clamp(35px,9.6cqw,55px)}#lantern .copy p{font-size:16px}#lantern .nav{padding:8px 9px;gap:2px}#lantern button.brand{font-size:19px;padding:5px}#lantern .row{gap:7px}#lantern .nav button{font-size:14px;padding:8px}#lantern .tile div{padding:10px}#lantern .flight .cap{padding:11px 12px}#lantern .tiles{gap:10px}#lantern .flight h2{font-size:24px}#lantern .flight .row button{font-size:14px;padding:9px 10px}#lantern .nav .more{display:none}}\n@media(prefers-reduced-motion:reduce){#lantern *{animation:none!important;transition:none!important}}\n";
const PIXEL_CSS="\nbody:is(.flying,.for-recipient),body:has(#lantern .flight){margin:0;background:#ffc795}\nbody #lantern:has(.flight),body #lantern:has(.delivery){max-width:none;overflow:visible;container-type:normal;border-radius:0;background:#ffd2aa;box-shadow:none}\nbody #lantern .enter:has(.flight),body #lantern .enter:has(.delivery){animation:none;transform:none;overflow:visible}\nbody #lantern canvas,canvas[data-cover]{image-rendering:pixelated}body #lantern #lf-world,body #lantern canvas[data-cover],body canvas[data-cover]{image-rendering:auto}\nbody #lantern .flight{\n --wine:#572a40;--edge:#662a40;--coral:#c5354f;--sheet:#fff6df;--rule:#e8bb82;--shade:#58213752;\n min-height:100svh;padding:0;position:relative;isolation:isolate;background:transparent;color:#50283e;display:grid;align-items:center\n}\nbody #lantern .flight:before,body #lantern .delivery:before{\n content:'';position:fixed;inset:0;z-index:-3;background:#ecc1bf var(--sky) center/cover no-repeat;image-rendering:pixelated\n}\nbody #lantern .flight:is(.intro,.playing):before{filter:saturate(.9);image-rendering:auto}\nbody #lantern .flight:is(.intro,.playing):after{content:'';position:fixed;inset:0;z-index:-2;background:linear-gradient(to bottom,#42124752,transparent 43%,#57294522 76%,#34173b44);pointer-events:none}\nbody #lantern .flight .playbox{width:min(calc(100% - 8vw),max(1000px,calc((100svh - 210px)*1.66 + 355px)),1460px);max-width:none;padding:30px 0;margin:auto;display:grid;gap:0 34px;grid-template-columns:minmax(0,1fr) clamp(300px,26vw,390px);grid-template-rows:auto 1fr auto;align-items:center}\nbody #lantern .flight .row.cap{grid-column:1/-1;z-index:2;min-width:0;display:flex;justify-content:space-between;padding:0 0 20px;gap:14px;align-items:center;flex-wrap:nowrap;text-align:left}\nbody #lantern .flight .row.cap>.stack{flex:1;gap:5px;align-content:center;justify-items:start}\nbody #lantern .flight .cap .label{font:700 12px/1.3 DM,system-ui,sans-serif;letter-spacing:.14em;color:#a02b3b}\nbody #lantern .flight .row.cap .label{color:#723444;background:#ffecb9;padding:4px 10px 4px 12px;box-shadow:0 2px 0 #8f3f55;clip-path:polygon(0 0,100% 0,calc(100% - 5px) 50%,100% 100%,0 100%)}\nbody #lantern .flight h2{font:700 clamp(31px,3.5vw,58px)/1.12 Story,Georgia,serif;letter-spacing:-.045em;text-shadow:0 3px #612841,0 0 9px #4c1e42,2px 1px #74354e,-1px -1px #542441;color:#fffbe5;text-wrap:balance}\nbody #lantern .flight .cap>.mini{margin-left:auto;gap:10px;justify-content:flex-end;max-width:48%}\nbody #lantern .flight .cap .trail{gap:0;display:flex;filter:drop-shadow(0 2px 1px #4f154622)}\nbody #lantern canvas.signal{width:32px;height:49px;max-width:none}\nbody #lantern .flight .frame,body #lantern .flight .frame:has(+.hud){width:100%;grid-area:2/1;align-self:end;border-radius:5px 5px 0 0;border:4px solid var(--wine);box-shadow:0 0 0 5px #fff5d6,0 0 0 8px var(--edge),0 8px 0 8px #8f464d,0 20px 26px #49153355;background:#ffc8a5;overflow:hidden}\nbody #lantern .flight .frame canvas{aspect-ratio:5/3;position:relative;z-index:0}\nbody #lantern .flight .hud{grid-area:3/1;align-self:start;color:#632944;background:#fff0c8;font:700 15px/1.35 DM,system-ui,sans-serif;padding:11px 12px 10px;border-radius:0 0 4px 4px;box-shadow:0 0 0 5px #fff5d6,0 0 0 8px var(--edge),0 6px 0 8px #92404b,0 16px 28px #49153342;z-index:1;min-height:42px;overflow-wrap:anywhere}\nbody #lantern .flight .frame:has(+.hud){border-bottom:0}\nbody #lantern .flight .hud:before,body #lantern .flight .hud:after{content:'\u2726';color:#d68637;margin:0 .7em}\nbody #lantern .flight .stack.cap{position:relative;grid-area:2/2/4/3;align-self:center;background:var(--sheet);display:flex;flex-direction:column;align-items:stretch;gap:15px;padding:clamp(19px,2vw,29px);color:var(--wine);border-radius:5px;box-shadow:inset 0 0 0 2px #ffd38d,0 0 0 4px #fff7dd,0 0 0 7px var(--edge),0 7px 0 7px #a94b4a,0 21px 30px #4b163e60;animation:unfold .42s cubic-bezier(.23,.94,.36,1.16) both;font:16px/1.5 DM,system-ui,sans-serif;text-align:left}\nbody #lantern .flight .stack.cap>.row:last-child{padding-top:15px;border-top:2px dashed var(--rule);display:flex;gap:12px;align-items:center}\nbody #lantern .flight .stack.cap .row .row{gap:11px}\nbody #lantern .flight .cap .muted{color:#7b4a52;font-size:14px}\nbody #lantern .flight p.gold{color:#a83147;font-weight:700;font-size:15px;line-height:1.46}\nbody #lantern .flight .writing{color:var(--wine);font:20px/1.42 Georgia,serif}\nbody #lantern .flight.intro .stack.cap>.writing{font:700 clamp(19px,1.6vw,25px)/1.26 Story,Georgia,serif;letter-spacing:-.026em}\nbody #lantern .flight .cap summary{font-size:15px;color:#a13743;font-weight:700}\nbody #lantern .flight .cap details[open] summary{margin-bottom:6px}\nbody #lantern .flight .cap button,body #lantern .delivery .copy button{\n color:#613142;line-height:1.19;background:#fff2cf;border:2px solid #6a3041;border-radius:6px;box-shadow:inset 0 3px #fffbee,inset 0 -3px #f0c290,0 3px 0 #6a3041;min-height:42px;font:700 15px/1.24 DM,system-ui,sans-serif;padding:10px 15px;position:relative;transition:transform .15s,filter .15s\n}\nbody #lantern .flight .row.cap button{font-size:14px;min-height:40px;padding:9px 14px}\nbody #lantern .flight .cap button.hot,body #lantern .delivery .copy button.hot{color:#fffdee;background:#c12b46;border-color:#641c37;box-shadow:inset 0 3px #ff7580,inset 0 -4px #9c1b3b,0 3px 0 #5c1d37;padding:12px 19px;font-size:16px;text-shadow:0 1px 0 #8b1e39}\nbody #lantern .flight .cap button.hot:after,body #lantern .delivery .copy button.hot:after{content:'';display:inline-block;border:5px solid transparent;border-left:7px solid currentColor;border-right:0;margin-left:11px}\nbody #lantern .flight .cap button.selected{background:#24705e;box-shadow:inset 0 3px #69ad83,inset 0 -4px #145451,0 3px 0 #5c1d37;color:white}\nbody #lantern .flight .cap button:hover,body #lantern .delivery .copy button:hover{transform:translateY(-2px);filter:brightness(1.05)}\nbody #lantern .flight .cap button:active,body #lantern .delivery .copy button:active{transform:translateY(2px)}\nbody #lantern .flight .stack.cap button.bare{background:none;border-color:transparent;box-shadow:none;color:#8c3242;text-decoration:underline;text-underline-offset:3px;padding:6px}\nbody #lantern .flight.playing #lf-goal{font:700 clamp(17px,1.45vw,21px)/1.45 DM,system-ui,sans-serif}\nbody #lantern .flight.playing .stack.cap>.row>.mini{max-width:none;display:grid;grid-template-columns:1fr 1fr;width:100%;gap:11px}\nbody #lantern .flight.playing .stack.cap button{font-size:14px;padding:10px 8px}\nbody #lantern .flight .stamp{display:flex;align-items:center;gap:11px;font:700 12px/1.3 DM,system-ui,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#a22e43}\nbody #lantern .flight .stamp canvas,body #lantern canvas.token{height:54px;width:54px;background:#ffe4a9;border:2px solid #c67e59;outline:2px dashed #b5614b;outline-offset:2px;transform:rotate(-5deg);flex:none;padding:5px}\nbody #lantern .flight .stamp:after{content:'';height:2px;background:#e6bd83;flex:auto}\nbody #lantern .flight:is(.voyage,.arrival,.memory,.letterview){align-items:stretch}\nbody #lantern .flight:is(.voyage,.arrival,.memory,.letterview) .playbox{width:100%;margin:0;padding:clamp(20px,3.5vh,46px) clamp(28px,4vw,78px) clamp(30px,4.5vh,63px);grid-template-columns:1fr;grid-template-rows:auto 1fr auto;min-height:100svh;align-items:start;gap:0}\nbody #lantern .flight:is(.voyage,.arrival,.memory,.letterview) .row.cap{padding:0 0 12px;align-self:start}\nbody #lantern .flight:is(.voyage,.arrival,.memory,.letterview) .frame{position:fixed;inset:0;width:100%;height:100%;grid-area:auto;border:0;border-radius:0;box-shadow:none;z-index:-1;background:transparent}\nbody #lantern .flight:is(.voyage,.arrival,.memory,.letterview) .frame canvas{width:100%;height:100%;aspect-ratio:auto;object-fit:fill}\nbody #lantern .flight:is(.voyage,.arrival) .stack.cap{grid-area:3/1;justify-self:center;width:min(910px,87vw);display:grid;grid-template-columns:1fr auto;gap:3px 22px;align-items:center;padding:18px 27px;align-self:end}\nbody #lantern .flight:is(.voyage,.arrival) .stack.cap>.row:last-child{grid-column:2;grid-row:1/4;align-self:center;padding:0;border:none;display:grid;gap:4px;justify-items:center}\nbody #lantern .flight:is(.voyage,.arrival) .writing{font-size:clamp(18px,1.5vw,22px);line-height:1.35}\nbody #lantern .flight #lf-cue{font-weight:700;text-align:center;font-size:13px;color:#9b3340}\nbody #lantern .flight #lf-cue:empty{display:none}\nbody #lantern .flight:is(.memory,.letterview) .stack.cap{grid-area:2/1/4;justify-self:end;width:min(49%,630px);padding:34px clamp(24px,3vw,48px) 27px;align-self:center;gap:22px;margin:18px min(2vw,30px) 0 0;--sheet:#fff8e7;background:linear-gradient(135deg,#ffefcc66,transparent 42%),var(--sheet);animation:postcardArrival .52s cubic-bezier(.21,.85,.3,1.06) both}\nbody #lantern .flight:is(.memory,.letterview) .stack.cap:before{content:'';position:absolute;top:6px;left:6px;right:6px;height:10px;background:repeating-linear-gradient(-49deg,#ba4055 0 13px,transparent 13px 23px,#508890 23px 36px,transparent 36px 46px)}\nbody #lantern .flight .letter{border-radius:0;background:transparent;box-shadow:none;padding:0;margin:0;gap:14px}\nbody #lantern .flight .letter .writing{font:clamp(18px,1.45vw,23px)/1.62 Georgia,serif;color:#492337}\nbody #lantern .flight .letter h3,body #lantern .flight.memory .stack.cap>p.gold{font:700 clamp(25px,2.4vw,36px)/1.12 Postscript,'Bradley Hand',cursive;color:#b93648;letter-spacing:0}\nbody #lantern .flight .letter .row{gap:15px}\nbody #lantern .flight .letter h3{text-align:right}\nbody #lantern .flight .paper{background:#fff0cf;border:1px solid #edcca2;border-radius:6px;padding:12px 16px}\nbody #lantern .flight .paper summary{display:flex;align-items:center;gap:10px}\nbody #lantern .flight .paper summary:after{content:'+';margin-left:auto}\nbody #lantern .flight .paper[open] summary:after{content:'\u2212'}\nbody #lantern .flight .paper summary canvas{width:26px;height:26px;flex:none}\nbody #lantern .flight .paper .writing{font-size:17px}\nbody #lantern .flight .letterview .stack{gap:12px}\nbody #lantern .delivery.hero{width:100%;max-width:none;border-radius:0;min-height:100svh;isolation:isolate;padding:0;background:#edba9f;box-shadow:none}\nbody #lantern .delivery.hero canvas{height:100%;position:absolute;inset:0;object-fit:cover;object-position:center}\nbody #lantern .delivery.hero:after{display:none}\nbody #lantern .delivery .copy{position:relative;width:min(40vw,485px);margin:10vh 0 10vh 8vw;padding:35px 39px;text-align:left;z-index:1;gap:17px;background:#fff3d9;border-radius:4px;color:#552939;box-shadow:0 0 0 4px #ffdc99,0 0 0 7px #65253c,0 8px 0 8px #ab4c4b}\nbody #lantern .delivery .copy .label,body #lantern .delivery .copy em{color:#b02b46}\nbody #lantern .delivery .copy p{color:#673943;font:20px/1.45 Georgia,serif}\nbody #lantern .delivery .copy h1{font:700 clamp(38px,4.25vw,74px)/1.08 Story,Georgia,serif}\nbody #lantern .match-scene{position:relative;isolation:isolate;display:grid;min-height:264px;place-items:center;align-content:center;gap:15px;text-align:center;overflow:hidden;background:#66385c var(--matchscene) center/cover;image-rendering:pixelated}\nbody #lantern .match-scene:before{position:absolute;content:'';inset:0;z-index:-1;background:#45224769}\nbody #lantern .match-scene .label,body #lantern .match-scene h3{color:ivory;text-shadow:1px 2px #561d47}\nbody #lantern .match-scene canvas{width:76px;height:76px;background:#ffecb7;padding:6px;box-shadow:0 0 0 3px #fff0bc,0 0 0 6px #592642;animation:spinPost .25s ease-out infinite alternate}\n@keyframes spinPost{to{transform:rotate(6deg) translateY(-3px)}}\n@keyframes unfold{from{opacity:.15}to{opacity:1}}\n@keyframes postcardArrival{from{opacity:.18}to{opacity:1}}\n@media(max-width:960px){\n body #lantern .flight:is(.intro,.playing) .playbox{width:min(91vw,calc(135svh - 191px),780px);min-width:min(91vw,520px);display:flex;flex-direction:column;gap:0;padding:19px 0 26px;align-items:stretch}\n body #lantern .flight:is(.intro,.playing) .stack.cap{width:100%;margin-top:29px;gap:9px;padding:17px 19px}\n body #lantern .flight.playing .stack.cap>.row>.mini{display:flex;width:auto;flex:1 1 auto;justify-content:start;gap:8px}\n body #lantern .flight.playing .stack.cap button{padding:7px 9px;font-size:13px;min-height:38px}\n body #lantern .flight .stack.cap>.row:last-child{padding-top:10px;gap:9px}\n body #lantern .flight .stack.cap>.row:last-child>.row{gap:10px}\n body #lantern .flight .cap .stamp{display:none}\n body #lantern .flight .hud{font-size:14px;padding:8px;min-height:36px}\n body #lantern .flight .hud:before,body #lantern .flight .hud:after{display:none}\n}\n@media(max-aspect-ratio:114/100){\n body #lantern .flight:is(.memory,.letterview) .playbox{grid-template-rows:auto 1fr;align-content:start}\n body #lantern .flight:is(.memory,.letterview) .stack.cap{width:min(99%,690px);justify-self:center;align-self:start;margin:0;padding:28px 21px 20px;gap:13px}\n body #lantern .flight:is(.memory,.letterview) .row.cap{min-height:49svh;align-items:start}\n body #lantern .flight:is(.memory,.letterview) .frame canvas{position:fixed}\n body #lantern .delivery.hero{display:flex;align-items:flex-end}\n body #lantern .delivery .copy{width:min(86vw,550px);margin:46svh auto 5vh;padding:23px;gap:12px}\n body #lantern .delivery.hero canvas{object-position:70% center}\n}\n@media(max-width:650px){\n body #lantern .flight .row.cap{gap:8px;align-items:start;padding-bottom:20px}\n body #lantern .flight .row.cap h2{font-size:clamp(22px,6vw,30px)}\n body #lantern .flight .cap .label{font-size:10px;letter-spacing:.075em;max-width:100%}\n body #lantern .flight .cap>.mini{gap:6px;max-width:46%;width:auto;margin:0;align-items:start;justify-content:flex-end}\n body #lantern .flight .row.cap button{font-size:12px;min-height:36px;padding:7px 8px}\n body #lantern .flight .cap .trail{width:100%;justify-content:end}\n body #lantern canvas.signal{height:31px;width:22px}\n body #lantern .flight:is(.voyage,.memory,.arrival,.letterview) .playbox{padding:19px 18px 25px}\n body #lantern .flight:is(.voyage,.arrival) .stack.cap{display:flex;width:100%;gap:9px;padding:15px 17px}\n body #lantern .flight:is(.voyage,.arrival) .stack.cap>.row:last-child{display:flex;justify-content:space-between;align-self:stretch;gap:8px}\n body #lantern .flight:is(.voyage,.arrival) .stack.cap>.row:last-child button{margin-left:auto;padding:10px;font-size:14px}\n body #lantern .flight #lf-cue{font-size:12px;flex:1;text-align:left}\n body #lantern .flight.intro .stack.cap{font-size:15px}\n body #lantern .flight .cap button,body #lantern .flight .cap button.hot{padding:10px 12px;font-size:14px}\n body #lantern .flight .stack.cap button.bare{padding:7px 1px;font-size:13px}\n body #lantern .flight .stack.cap .row{gap:7px}\n body #lantern .flight .letter .writing{font-size:17px}\n body #lantern .flight .stack.cap p.gold{font-size:14px}\n body #lantern .flight.memory .stack.cap p.gold{font-size:25px}\n body #lantern .flight .stack.cap>.row:last-child{flex-wrap:wrap}\n body #lantern .flight .stack.cap .row>.row{flex-wrap:wrap}\n body #lantern .flight .cap .row>.mini{max-width:none}\n body #lantern .flight .cap .row>.mini button{flex:1 1 auto}\n body #lantern .flight .frame+div.hud{font-size:13px}\n}\n@media(prefers-reduced-motion:reduce){body #lantern *,body #lantern *:before{animation:none!important;transition:none!important}}\nbody #lantern .flight .hud{width:100%}\nbody #lantern .flight .stack.cap :is(.row,.writing,.gold,.muted){min-width:0;overflow-wrap:anywhere}\nbody #lantern .flight .letter .row>.label{max-width:calc(100% - 72px);overflow-wrap:anywhere}\nbody #lantern .flight .row.cap .label{max-width:100%;overflow-wrap:anywhere}\nbody #lantern .flight .letter .row>.label,body #lantern .flight .letter h3{text-wrap:pretty}\n@media(max-width:650px){\n body #lantern .flight .stack.cap .row:last-child>.row{flex:1 0 auto;max-width:100%}\n body #lantern .flight.intro .stack.cap>.row>.row{gap:9px}\n body #lantern .flight .stack.cap .row>.row>button{flex:1}\n body #lantern .flight.playing .stack.cap .mini button{flex:1 1 19%}\n body #lantern .flight .cap .trail{height:33px}\n body #lantern .flight .row.cap>.stack{flex:auto}\n}\n";
const PI=Math.PI,{sin,cos,abs,floor,pow,max,min,round,sqrt}=Math,cap=(v,z=0,h=1)=>min(h,max(z,v)),mix=(a,b,v)=>a+(b-a)*v,smooth=t=>(t=cap(t),t*t*(3-2*t)),ease=t=>1-(1-cap(t))**3;
const ink='#221e39', paper='#fff4d7',red='#f4504f',gold='#ffd069',aqua='#8df6cf',places=['Snowfall Village','Sakura Bay','Paris','Singapore','Alpine Lake','Firefly Hill'], coats=['#f35650','#29a99d','#b283fa','#ec9a25','#4b86db'], skins=['#ffdfb4','#efb182','#ca8359','#a55e41','#754332'];
const str=x=>String(x??''),esc=x=>str(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(i,s)=>{let n=sin(i*185.2+s*75.31)*45672;return n-floor(n)};
const newMoment=()=>({body:'',place:'',id:-1,fixed:false,feel:-1}),blank=()=>({to:'',from:'',pet:0,suit:0,tone:0,place:0,item:0,joke:'',note:'',stops:[newMoment(),newMoment(),newMoment()]});
let instant=false;try{instant=matchMedia('(prefers-reduced-motion: reduce)').matches}catch{}
const charms=['⭐','🍪','🧋','🌷','🍓','🎾','🧸'],charmLabels=['Star','Cookie','Boba','Tulip','Strawberry','Tennis ball','Teddy'];
let draft=blank(),d=draft,saved=false,storeKey='lantern.flight.3',giftOnly=!!payload;
if(!payload)try{let x=JSON.parse(localStorage.getItem(storeKey));
 if(x?.stops?.length===3&&x.stops.every(m=>typeof m.body==='string'&&typeof m.place==='string'&&Number.isInteger(m.id)&&(games[m.id]||m.id===-1))&&['to','from','joke','note'].every(k=>typeof x[k]==='string')&&[x.pet,x.suit,x.tone,x.place,x.item??0].every((n,i)=>Number.isInteger(n)&&n>=0&&n<[4,5,5,6,7][i])){draft=d={...blank(),...x}
 for(const owner of [...draft.stops,draft]){
  delete owner.demoPrint
  if(owner.photo&&(!imageSource(owner)||(typeof FlightLinks!=='undefined'&&!FlightLinks.validPhoto?.(owner.photo))))delete owner.photo
 }
 saved=true}}catch{}
function save(){if(!payload)try{localStorage.setItem(storeKey,JSON.stringify(draft));saved=true}catch{saved=false}
 if(site&&$('saved'))$('saved').textContent=saved?'Draft saved in this browser':'Draft in this tab'
}
let page='',index=0,showAt=0,now=0,frame=0,c,cv,painting,update=null,track=[],audio=null,master=null,muted=false,volume=.063;
// "Window Seats" — an original 32-bar winter miniature, in a gentle
// three. Leave space between phrases for the sounds of the journey.
function winterScore(ctx){
 const rate=24000,beat=.828,bar=beat*3
 const chords=[
  [38,57,61,64,66],[37,57,59,64,68],[35,54,57,62,66],[33,55,59,62,64],
  [31,54,57,59,62],[42,57,61,62,66],[40,55,59,62,66],[33,55,59,61,64],
  [35,54,57,62,66],[42,57,61,64,69],[31,54,57,59,62],[38,54,57,61,64],
  [40,55,59,62,66],[37,52,57,59,64],[31,54,57,59,62],[33,52,55,59,62]
 ]
 // Events are in eighth notes. Tiny delays give answering phrases room.
 const melody=[
  [[0,69],[3,76],[5,73]],[[2,71]],[[1,66],[3,69],[4.5,74]],[],
  [[0,71],[4,69]],[[1,66],[3,64]],[[0,62],[2.5,66],[5,71]],[[1,69]],
  [[0,74],[3,73]],[[1,69],[4,64]],[[.5,66],[3,71],[5,69]],[],
  [[1,67],[4,66]],[[0,64],[3.5,61]],[[1,62],[3,69]],[[2,64]],
  [[1,66],[3,69],[5,76]],[[1,80],[3.5,76]],[[0,74],[4,69]],[[2,71]],
  [[.5,69],[2,71],[4,74]],[[1,73],[4,69]],[[1,67],[2.5,66]],[[0,64]],
  [[0,66],[4,62]],[[2,64],[4.5,69]],[[0,71],[3,74]],[[1,69]],
  [[0,67],[3,71],[5,66]],[[1,64]],[[1,62],[4,66]],[]
 ]
 const buffer=ctx.createBuffer(1,round(32*bar*rate),rate),out=buffer.getChannelData(0)
 const notes=new Map()
 function play(kind,n,t,gain){
  const key=kind*128+n
  let voice=notes.get(key)
  if(!voice){
   const dur=[3.7,2.3,3.2,1.23][kind],attack=[.26,.016,.021,.05][kind]
   voice=new Float32Array(round(dur*rate))
   const step=440*2**((n-69)/12)*2*PI/rate
   for(let j=0;j<voice.length;j++){
    const sec=j/rate,x=step*j,u=sec/dur
    const env=min(1,sec/attack)*(1-u)**3
    // Felt keys, a low bowed fifth, suspended glass and brushed jingles.
    if(kind===0)voice[j]=env*(.64*sin(x)+.36*sin(x*1.004)+.16*sin(x*2))
    if(kind===1)voice[j]=env*(.81*sin(x)+.15*sin(x*1.003)+(.24*sin(2.002*x)+.063*sin(3.01*x))*(1-u)**6)
    if(kind===2)voice[j]=env*(.72*sin(x)+.19*sin(2.014*x)+.09*sin(3.94*x))
    if(kind===3)voice[j]=env*(sin(x)+sin(1.27*x)+sin(1.642*x))*(.5+.5*sin(sec*56))
   }
   notes.set(key,voice)
  }
  const start=round(rate*t)
  for(let j=0;j<voice.length;j++)out[(start+j)%out.length]+=voice[j]*gain
 }
 melody.forEach((phrase,i)=>{
  const [bass,a,b,d,e]=chords[i%16],t=i*bar
  play(0,bass,t,.049);play(0,d,t+.12,.014)
  play(1,a,t+.024,.024)
  play(1,i%2?d:b,t+beat*(i%3?.55:1.03),.021)
  if(i%4!==3)play(1,e,t+beat*1.97,.017)
  for(const [count,n] of phrase){
   const at=t+count*beat*.5+.028*sin(n+i)+.04
   play(1,n,at,.058+.006*cos(i+n))
   play(1,n,at+beat*.74,.007)
  }
  if(i%4===2){play(2,e+12,t+beat*2.49,.016);play(3,99,t+beat*2.27,.0023)}
  if(i%8===3)play(2,b+12,t+beat*.56,.012)
 })
 return buffer
}
// Short original arrangements for the seven shelves. The game number selects
// a key, an answering phrase and a rhythmic variation within the arrangement.
function momentScore(ctx,g){
 const id=g.id,k=g.group
 const [tempo,root,pattern,steps]=[
  [112,48,[0,3,5,8,10,13,15],[0,4,2,5,4,1,2]],
  [98,50,[0,2,6,9,12,14],[0,2,4,6,5,2]],
  [86,48,[0,4,7,10,14],[2,4,3,1,2]],
  [104,45,[0,3,6,8,11,14],[0,2,3,5,4,2]],
  [108,50,[0,2,4,7,10,12,15],[2,1,2,4,2,0,1]],
  [78,48,[0,5,8,12],[4,3,1,2]],
  [91,47,[0,4,6,10,13],[0,2,4,3,2]]
 ][k]
 const rate=24000,unit=15/(tempo+(id%5-2)*2),bar=16*unit
 const buffer=ctx.createBuffer(1,round(rate*bar*8),rate),out=buffer.getChannelData(0)
 const scale=[0,2,4,5,7,9,11],key=root+id%4
 const phrase=[[0,4,5,3,0,2,3,4],[0,3,2,5,1,3,4,4],[5,3,0,4,5,1,3,4]][id%3]
 const waves=new Map()
 function note(degree,at,dur,level,kind){
  const midi=key+scale[degree%7]+12*floor(degree/7)
  const name=midi+'/'+kind+'/'+dur
  let wave=waves.get(name)
  if(!wave){
   wave=new Float32Array(round(dur*rate))
   const h=2*PI*440*2**((midi-69)/12)/rate
   for(let j=0;j<wave.length;j++){
    const x=h*j,v=j/wave.length
    const env=min(1,j/(kind===1?1040:218))*(1-v)**2
    wave[j]=env*(sin(x)+(.18+.13*cos(k))*sin(2.003*x)*(1-v)+.095*sin(3*x)*(1-v)**4)
   }
   waves.set(name,wave)
  }
  const start=round(at*rate)
  for(let j=0;j<wave.length;j++)out[(start+j)%out.length]+=wave[j]*level
 }
 phrase.forEach((chord,i)=>{
  const t=i*bar
  note(chord,t,bar*.78,.038,1)
  note(chord+4,t+8*unit,bar*.52,.023,1)
  note(chord+9,t+unit*.18,bar*.71,.012,1)
  pattern.forEach((pulse,j)=>{
   if((i===7||i===3)&&pulse>10)return
   const d=steps[(j+(i%2?1:0))%steps.length]
   const pitch=chord+7+d+(i>3&&j===2?id%3:0)
   note(pitch,t+unit*pulse,unit*(k===5?7:4),j===0?.032:.023,2)
   if((id+i+j)%4===1)note(pitch,t+unit*(pulse+3),unit*3,.006,2)
  })
 })
 return buffer
}
// These scores are performed by the player or are part of the puzzle.
// A second beat would obscure the cues that carry the game.
function performsMusic(id){return (id>=51&&id<=56)||(id>=186&&id<=190)}
let winter=null,moment=null,momentID=-1,scoreBus=null,scoreSource=null
let scoreAt=0,scoreStart=0,scoreLive=false,musicPaused=false,playingTrack='',momentAt=0
function stopScore(){
 if(scoreSource){
  const elapsed=max(0,audio.currentTime-scoreStart)
  if(playingTrack==='winter')scoreAt=(scoreAt+elapsed)%winter.duration
  else if(moment)momentAt=(momentAt+elapsed)%moment.duration
  try{scoreSource.stop()}catch{}
  scoreSource.disconnect();scoreSource=null
 }
 if(scoreBus){scoreBus.disconnect();scoreBus=null}
 scoreLive=false;playingTrack=''
}
function syncScore(){
 const available=audio&&route&&page==='flight'&&!muted&&!musicPaused&&!document.hidden
 const scene=available&&!route.solo&&(inTransit||['voyage','arrival','letterview'].includes(cine))
 const game=available&&!scene&&cine==='playing'?current():null
 const next=scene?'winter':game&&!performsMusic(game.id)?'game'+game.id:''
 if(next===playingTrack)return
 stopScore()
 if(!next)return
 try{
  if(scene)winter??=winterScore(audio)
  else if(momentID!==game.id){
   moment=momentScore(audio,game);momentID=game.id;momentAt=0
  }
  scoreBus=audio.createGain();scoreBus.connect(audio.destination)
  scoreSource=audio.createBufferSource();scoreSource.buffer=scene?winter:moment
  scoreSource.loop=true;scoreSource.connect(scoreBus)
  scoreStart=audio.currentTime;playingTrack=next
  scoreBus.gain.setValueAtTime(0,scoreStart)
  scoreBus.gain.linearRampToValueAtTime(scene?.62:.56,scoreStart+.27)
  scoreSource.start(scoreStart,scene?scoreAt:momentAt);scoreLive=true
 }catch{stopScore()}
}
function wake(){if(muted)return;try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{});syncScore()}catch{}}
function tone(n=66,dur=.4,delay=0,voice=''){
 if(!audio||muted||!Number.isFinite(n))return;try{
 const start=audio.currentTime+delay,f=440*2**((n-69)/12);
 for(let k of (voice==='clarinet'?[1,3,5,7]:voice==='flute'?[1,2]:voice?[1,2,3,4,5]:[1,2.001,3.004])){let osc=audio.createOscillator(),amp=audio.createGain();osc.frequency.value=f*k;osc.type='sine';osc.connect(amp);if(!master){master=audio.createGain();master.connect(audio.destination)}amp.connect(master);let vol=volume/(voice?Math.pow(k,voice==='clarinet'?1.1:1.6):k*k);amp.gain.setValueAtTime(.0001,start);amp.gain.linearRampToValueAtTime(vol,start+.009);amp.gain.exponentialRampToValueAtTime(.00005,start+dur);osc.start(start);osc.stop(start+dur+.03)}}catch{}}
function tune(ns,pace=.14){if(scoreLive)return;ns.forEach((n,i)=>tone(n,.69,pace*i))}
// Keep square seams for tiles and signed spans for meters. Let the actual
// display resolution determine the outline of shaped pieces.
function rect(x,y,w,h,col,r=0){
 c.fillStyle=col
 if(!(r>0&&w>1&&h>1&&c.roundRect)){c.fillRect(x,y,w,h);return}
 c.beginPath();c.roundRect(x,y,w,h,min(r*.81,w*.4,h*.4));c.fill()
}
function dot(x,y,r,col){if(r>0)oval(x,y,r,r,col)}
function oval(x,y,a,b,col){
 if(!(a>0&&b>0))return
 c.fillStyle=col;c.beginPath()
 c.ellipse(x,y,a,b,0,0,PI*2);c.fill()
}
function line(x,y,X,Y,col,w=3){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function poly(col,...p){c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()}
function text(s,x,y,size=24,col='#fff',align='center'){
 if(typeof s==='string'&&s.length<=6&&pixelCharm(s,x+(align==='left'?size*.5:align==='right'?-size*.5:0),y,size*1.19,instant?0:now))return;
 c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font='bold '+size+'px system-ui, sans-serif';c.fillText(String(s),x,y)}
function grad(y,h,...colors){let z=c.createLinearGradient(0,y,0,h);colors.forEach((a,i)=>z.addColorStop(i/(colors.length-1),a));return z}
function glow(x,y,r,col='#ffd974'){let a=c.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,col+'b9');a.addColorStop(1,col+'00');rect(x-r,y-r,r*2,r*2,a)}
function star(x,y,r,col=paper){poly(col,x,y-r*1.4,x+r*.22,y-r*.25,x+r,y,x+r*.22,y+r*.25,x,y+r*1.4,x-r*.22,y+r*.25,x-r,y,x-r*.22,y-r*.25)}
function at(x,y,s,fn,a=0,sY=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,sY);fn();c.restore()}
function heart(x,y,s,col=red){
 if(col===red)return keepsake(c,'♥',x,y,s*7.8,0)
 paperCuts('heart/'+col,x,y,s/8,62,58,31,29,(b,o,l,p)=>{
  const pts=[]
  for(let j=0;j<80;j++){
   const a=j*PI/40;pts.push(28*pow(sin(a),3),-26*(13*cos(a)-5*cos(a*2)-2*cos(a*3)-cos(a*4))/16-2)
  }
  p(col,...pts);l('#fff8',3,-20,-9,-16,-14,-12,-15)
 })
}

let particles=[];
function fx(x=300,y=190,col=gold){for(let i=0;i<16;i++){let a=i*2.4,r=30+Math.random()*125;particles.push({x,y,v:cos(a)*r,u:sin(a)*r-64,t:.55+Math.random()*.32,col})}}
function spray(dt){particles=particles.filter(p=>{p.x+=p.v*dt;p.y+=p.u*dt;p.u+=185*dt;p.t-=dt;if(p.t<=0)return false;star(p.x,p.y,Math.min(p.t*15,4.1),p.col);return true})}
// Hand-authored sprite cels. One atlas pixel spans two units on the playfield.
// Pieces are composited at their native resolution before the hand-off to canvas.
// A tiny scanline drawing kit. Artwork is drawn on its own grid, independent
// of the simulation. Only the small moving parts need to change frame by frame.
const paperCuts=(()=>{
 const bank=new Map()
 function make(w,h,ox,oy,draw){
  let a=Array.from({length:h},()=>new Array(w))
  function box(x,y,u,v,k){
   x=round(x)+ox;y=round(y)+oy;u=round(u);v=round(v)
   if(u<=0||v<=0||x+u<=0||x>=w||y>=h||y+v<=0)return
   for(let j=max(0,y);j<min(h,y+v);j++)a[j].fill(k,max(0,x),min(w,x+u))
  }
  const pt=(x,y,k)=>box(x,y,1,1,k)
  function disc(x,y,r,q,k){
   if(r<=0||q<=0)return
   for(let j=Math.ceil(y-q);j<=y+q;j++){
    const n=r*sqrt(max(0,1-((j-y)/(q+.12))**2)),u=Math.ceil(x-n)
    box(u,j,floor(x+n)-u+1,1,k)
   }
  }
  function chain(k,n,...ps){
   let r=(n-1)/2
   for(let i=2;i<ps.length;i+=2){
    let X=ps[i-2],Y=ps[i-1],U=ps[i],V=ps[i+1],z=max(1,Math.ceil(max(abs(X-U),abs(Y-V))))
    for(let j=0;j<=z;j++){
     let x=mix(X,U,j/z),y=mix(Y,V,j/z)
     if(n<=3)box(x-r,y-r,n,n,k)
     else disc(round(x),round(y),r+.2,r+.2,k)
    }
   }
  }
  function fill(k,...p){
   const ys=p.filter((_,i)=>i%2)
   for(let y=Math.ceil(min(...ys));y<=max(...ys);y++){
    let edges=[]
    for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
     const v=p[i+1],V=p[j+1]
     if((v<=y&&V>y)||(V<=y&&v>y))edges.push(p[i]+(y-v)*(p[j]-p[i])/(V-v))
    }
    edges.sort((a,b)=>a-b)
    for(let i=1;i<edges.length;i+=2){
     const x=Math.ceil(edges[i-1]);box(x,y,floor(edges[i])-x+1,1,k)
    }
   }
  }
  draw(box,disc,chain,fill,pt)
  // Trace adjacent color boundaries at up to four times the stamp's native
  // density, once per cached piece. Keep single points, stitches and corners.
  let factor=1
  if(typeof document.createElement==='function'){
   while(factor<4&&w*h<18500){
    const b=Array.from({length:h*2},()=>new Array(w*2))
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
     const up=a[j-1]?.[i],dn=a[j+1]?.[i],left=a[j][i-1],right=a[j][i+1],mid=a[j][i]
     const edge=up!==dn&&left!==right,k=i*2
     b[2*j][k]=edge&&up===left?up:mid
     b[2*j][k+1]=edge&&up===right?up:mid
     b[2*j+1][k]=edge&&dn===left?dn:mid
     b[2*j+1][k+1]=edge&&dn===right?dn:mid
    }
    a=b;w*=2;h*=2;factor*=2
   }
  }
  let runs=[]
  a.forEach((row,j)=>{for(let i=0;i<w;){
   const color=row[i],s=i++;while(i<w&&row[i]===color)i++
   if(color)runs.push([s,j,i-s,color])
  }})
  let surface
  try{
   const e=document.createElement('canvas');e.width=w;e.height=h
   let art=e.getContext('2d')
   if(art&&art!==c&&art.canvas===e){
    for(const [i,j,u,col] of runs){art.fillStyle=col;art.fillRect(i,j,u,1)}
    surface=e;runs=null
   }
  }catch{}
  return {surface,runs,factor}
 }
 function stamp(key,x,y,s,w,h,ox,oy,build,angle=0,side=1){
  let sheet=bank.get(key)
  if(!sheet){
   if(bank.size>=310)bank.delete(bank.keys().next().value)
   sheet=make(w,h,ox,oy,build);bank.set(key,sheet)
  }
  c.save();c.translate(x,y);if(angle)c.rotate(angle);c.scale(s*side,s)
  if(sheet.surface){
   const m=c.getTransform?.()
   c.imageSmoothingEnabled=!m||Math.hypot(m.a,m.b)<sheet.factor*.86
   c.drawImage(sheet.surface,-ox,-oy,w,h)
  }else{
   const f=sheet.factor
   for(const [u,v,n,k] of sheet.runs){c.fillStyle=k;c.fillRect(u/f-ox,v/f-oy,n/f,1/f)}
  }
  c.restore()
 }
 return stamp
})()

// Fixed palette steps and ordered ink dots. Sample once in the local
// coordinates of each piece so the texture travels with it as it moves.
const weave=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
function stipple(art,step,sprite=false){
 if(!art.getImageData||!art.canvas)return
 const {width:w,height:h}=art.canvas
 const frame=art.getImageData(0,0,w,h)
 if(!frame)return
 const p=frame.data
 for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j+=4){
  if(p[j+3]===0)continue
  const bias=(weave[(y&3)*4+(x&3)]-7.5)/16
  if(sprite){
   if(p[j+3]<104){p[j+3]=0;continue}
   p[j+3]=255
   if(p[j]<66&&p[j+1]<47)continue
  }
  const noise=bias*(sprite?.77:.64)
  for(let k=j;k<j+3;k++)p[k]=round(p[k]/step+noise)*step
 }
 art.save();art.resetTransform();art.putImageData(frame,0,0);art.restore()
}
// A bounded cache keeps large plates off the animation's hot path.
const prints=new Map()
function blockPrint(im){
 if(!im||typeof document.createElement!=='function')return im
 if(prints.has(im))return prints.get(im)
 let tile=im
 try{
  const sheet=document.createElement('canvas')
  sheet.width=min(im.width,1440)
  sheet.height=round(sheet.width*im.height/im.width)
  const art=sheet.getContext('2d')
  if(art?.canvas===sheet&&art!==c){
   art.imageSmoothingQuality='high'
   art.drawImage(im,0,0,sheet.width,sheet.height)
   stipple(art,15)
   tile=sheet
  }
 }catch{}
 if(prints.size>=5)prints.delete(prints.keys().next().value)
 prints.set(im,tile)
 return tile
}

const castSprites=(()=>{
 const thread={k:'#28162f',b:'#623047',a:'#954544',h:'#c96c41',o:'#e49243',y:'#ffd463',l:'#fff2a2',w:'#fff8e8',v:'#eed5aa',j:'#9f7782',n:'#2d345c',q:'#484c76',u:'#8ba0b3',e:'#a4f9fc',f:'#4fc3e8',g:'#3376a9',r:'#df3351',i:'#a82145',p:'#ff7f79',t:'#218684',z:'#65cfbe'}
 // Left side in shadow. Jacket colors correspond to the coat selectors.
 const colors=[
   {R:'#ec5a7b',D:'#b52348',H:'#ff93a1',F:'#1e9394',G:'#206074',V:'#82ead5'},
   {R:'#26b3a6',D:'#176278',H:'#83f0ce',F:'#ef4951',G:'#a32249',V:'#ff9981'},
   {R:'#ae78f1',D:'#6a3889',H:'#f8befc',F:'#ef556f',G:'#a8225d',V:'#ffb1a3'},
   {R:'#f8a43a',D:'#be4a29',H:'#ffdf81',F:'#268677',G:'#244957',V:'#9adec4'},
   {R:'#4481d5',D:'#31428c',H:'#8de4ff',F:'#ef5d4c',G:'#a32846',V:'#ffb27e'}
 ]
 const tint=[
   {s:'#ffcb99',d:'#ef986f',x:'#ff93a1'},
   {s:'#f8b37c',d:'#d77352',x:'#f57064'},
   {s:'#d7895e',d:'#ad5442',x:'#ee6358'},
   {s:'#ad6547',d:'#814042',x:'#ef7056'},
   {s:'#81493c',d:'#582d37',x:'#df655d'}
 ]
 // Draw the whole costume on a fine, independent grid. Curved silhouettes
 // keep diagonals clean at every camera angle. The facets stay hand drawn.
 const BR='#c67546',K='#291a40',W='#fff2cf',Y='#ffc85a',B='#54334c',N='#48477a'
 const library=new Map()
 function trim(key,x,y,w,h,ox,oy,draw,angle=0,side=1){
  const dest=c
  c.save();c.translate(x,y);c.rotate(angle);c.scale(side,1)
  c.lineJoin='round';c.lineCap='round'
  const tx=c.getTransform?.(),size=tx?Math.hypot(tx.a,tx.b):0
  const original=size>4?1.5:size>2.6?1.125:size>1.5?.875:.75
  const animal=/^(ear|muzzle|scarf)/.test(key)
  const res=animal&&d.pet!==0?original:max(.59,original*.79)
  const id=key+'@'+res
  let sheet=library.get(id)
  if(!sheet&&typeof document.createElement==='function'&&size>0){
   const tile=document.createElement('canvas')
   tile.width=Math.ceil(w*res);tile.height=Math.ceil(h*res)
   const art=tile.getContext('2d')
   if(art&&art.canvas===tile&&art!==c){
    art.scale(tile.width/w,tile.height/h);art.translate(ox,oy)
    art.lineCap='round';art.lineJoin='round'
    try{c=art;draw();stipple(art,24,true)}finally{c=dest}
    if(library.size>=84)library.delete(library.keys().next().value)
    sheet=tile;library.set(id,sheet)
   }
  }
  if(sheet){
   c.imageSmoothingEnabled=size<res*.86
   c.drawImage(sheet,-ox,-oy,w,h)
  }else draw()
  c.restore()
 }
 function mark(fill,edge,width){
  if(fill){c.fillStyle=fill;c.fill()}
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke()}
 }
 function shape(fill,edge,width,x,y,...pieces){
  c.beginPath();c.moveTo(x,y)
  for(let q of pieces){
   if(q.length===2)c.lineTo(...q)
   else if(q.length===4)c.quadraticCurveTo(...q)
   else c.bezierCurveTo(...q)
  }
  if(fill)c.closePath()
  mark(fill,edge,width)
 }
 const cut=(f,...q)=>shape(f,null,0,...q),sew=(k,w,...q)=>shape(null,k,w,...q)
 function disc(x,y,rx,ry,fill,edge,width=1,angle=0){
  c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*PI);mark(fill,edge,width)
 }
 function wash(y,h,...stops){
  const g=c.createLinearGradient(0,y,0,h)
  stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g
 }
 function patch(x,y,w,h,r,f,k,s=1){
  r=min(r,w/2,h/2)
  shape(f,k,s,x+r,y,[x+w-r,y],[x+w,y,x+w,y+r],[x+w,y+h-r],[x+w,y+h,x+w-r,y+h],[x+r,y+h],[x,y+h,x,y+h-r],[x,y+r],[x,y,x+r,y])
 }
 function twinkle(x,y,s,k=W){
  cut(k,x,y-s,[x+s*.24,y-s*.2],[x+s,y],[x+s*.24,y+s*.2],[x,y+s],[x-s*.24,y+s*.2],[x-s,y],[x-s*.24,y-s*.2])
 }
 function goggles(){
  patch(-34,-15,68,13,4,'#6b3141',K,2.6)
  sew('#c77043',1.65,-33,-12,[27,-12])
  for(let j=-29;j<29;j+=4)sew('#e9a256',.8,j,-7,[j+1.5,-7])
  patch(.5,-12,17,7,2.6,'#c56a38',K,2)
  patch(1,-11,15,2.7,1,'#ffde77')
  for(const side of [1,-1]){
   c.save();c.translate(side<0?-8:24,-10);c.rotate(.042*side)
   const w=side<0?30.5:27.3
   patch(-w/2,-12.5,w,25.7,7.4,'#50253b',K,2.7)
   patch(-w/2,-12.1,w,23.1,6.8,wash(-12,11,'#fff1a5','#ffbe40','#c45b33'))
   patch(1.9-w/2,-10.5,w-3.8,19.2,5.7,'#ffda65')
   patch(3.2-w/2,-9.1,w-6.4,16.2,4.9,wash(-9,7,'#263463','#1e7da3','#64d8df'),B,1.5)
   cut('#22598d',4.4-w/2,1,[-3,-2],[1,1],[5,-3],[w/2-4.3,0],[w/2-5.2,4.6],[1,5.7],[-w/2+6,5],[-w/2+4.6,3])
   sew('#66cce2',1.2,4.6-w/2,2,[-4,4.4,3,2.8],[6,2])
   cut('#c4fffb',-9,-1,[-9,-4],[-6,-7.5],[-1,-7.5],[-7,.7])
   cut('#ffffff92',-3,1.9,[3,-6.8],[5,-6.5],[.2,1.2])
   sew(W,1.5,4-w/2,-8.6,[5-w/2,-11.2,10-w/2,-11.2],[1,-11.2])
   twinkle(7,-5,2.05);disc(-7.4,-5,1,1,W)
   sew('#f49438',1.2,-7,9.3,[3,9.3])
   c.restore()
  }
  for(let j of [-1,1])disc(8+j*2,-9,.78,.78,W)
 }
 function headpiece(m,tone,alt){
  const {R,H,D}=colors[m],skin=tint[tone],hair='#54334c',lock='#855265'
  if(alt){
   shape(hair,K,2.4,-30,-9,[-41,4,-24,16,-38,32],[-32,32,-29,30],[-35,37],[-20,37,-13,31],[-14,39],[-2,34,0,25],[14,27],[31,34],[28,28],[39,29],[32,21,38,4,28,-11])
   sew(lock,2,-31,5,[-26,21,-31,27]);sew('#e08b47',1.2,-26,15,[-22,22,-24,27])
  }
  // The first pilot's low square chin, straight fringe and big brass visors.
  shape(wash(-37,17,H,R,D),K,2.55,-36,-1,[-36,-25,-24,-35,-5,-36],[4,-36],[24,-36,33,-23,34,-6],[33,15],[25,24],[-21,25],[-35,13])
  shape(hair,K,2.5,-26,-8,[32,-7],[33,11],[33,21,28,23,23,26],[17,29],[-8,29],[-26,27,-28,18,-28,10])
  shape(skin.d,K,2,-20,-5,[30,-3],[31.5,13],[31.4,19,28,22,24,24],[19,27],[16,28],[-5,28],[-12,27,-17,22,-18,14])
  cut(wash(2,26,skin.d,skin.s,skin.s),-15,1,[29,1],[30,16],[30,20,24,23],[16,25.5],[-6,25.5],[-13,23,-15,17])
  cut('#fff0c120',-8,13,[27,10],[28,16],[23,22],[14,23],[-7,19])
  cut('#ffe6aa5e',24,22,[29,16],[28,20],[25,22])
  // Locks curl around the ear and leave generous room for the eyes.
  shape(hair,K,1.4,-29,-9,[30,-8],[29,5],[25,3],[23,1],[21,4],[16,4],[13,2],[8,4],[3,5],[5,1],[-3,5],[-8,5],[-13,9],[-15,14],[-19,11],[-20,18],[-26,15])
  sew(lock,1.4,-18,2,[-16,7,-18,10]);sew(lock,1.2,-8,2,[-3,2,0,1])
  for(let x of [-10,25]){
   disc(x,18,5.4,2.55,skin.x)
   sew('#ffc397',1.1,x-2.5,18,[x-1.4,16.9]);sew('#ffc397',.9,x+.1,18.2,[x+1.3,17])
  }
  if(!alt){
   cut(D,10,-34,[24,-29,32,-19,32,-8],[23,-13],[15,-20])
   sew(H,4.5,-28,-20,[-19,-33,-6,-32]);sew(W,1.7,-26,-24,[-22,-29,-16,-29])
   sew(D,1.2,-7,-35,[-3,-31,-2,-20]);sew(H,.94,-5,-35,[-1,-31,0,-19])
   for(let j=0;j<5;j++)sew('#ffd195',.8,-28+j*2.3,-18-j*1.4,[-26.9+j*2.3,-18.8-j*1.4])
   patch(-39,-16,19,31,7,wash(-17,17,'#bc653b','#82383d','#5e2a39'),K,2.4)
   patch(-37,-9,19,27,6,'#a85434',K,2.5)
   patch(-34.5,-6,13.5,19.8,4.8,'#603140')
   patch(-32.5,-4,9.6,15.3,3.5,'#834335')
   twinkle(-28,3.1,4.8,'#ffbd47');disc(-28,3,1.5,1.5,W)
   sew('#ffcc72',1.1,-35,-1,[-35,-7,-30,-7])
   goggles()
  }else{
   disc(-6,-36,10,9,'#f4c593',K,2.1)
   disc(-7,-38,8,6.7,W);disc(-4,-40,3,2,'#fff')
   shape(wash(-36,-7,H,R,D),K,2.3,-35,-8,[-34,-29,-24,-36,-6,-36],[2,-36],[20,-36,32,-31,33,-8])
   for(let j=-4;j<=4;j++){
    let x=j*6.6,y=-33+abs(j)*1.84
    sew(D,1,x*.74-3,y,[x,-23,x,-10])
    sew(H,1.6,x*.74-.5,y+.4,[x+2,-23,x+2,-10])
   }
   for(let j=-3;j<=3;j++)twinkle(j*8,-18,3.6,j%2?Y:W)
   patch(-36,-12,72,13,4.3,'#eeba92',K,2.6);patch(-35,-11,70,8.4,3.1,W)
   for(let i=-32;i<=32;i+=4)sew('#c28373',.72,i,-9,[i+1,-3])
   disc(26,-5,4.75,4.75,Y,B,1);twinkle(26,-5,3.2)
  }
 }
 function eye(x,y,blink,gaze,joy=false){
  if(joy||blink>.94){
   sew(K,2.35,x-3.4,y+1,[x-1.5,y-3.8,x+1.4,y-3.8,x+3.5,y+1])
   return
  }
  c.save();c.translate(x+gaze,y);c.scale(1,1-blink*.88)
  patch(-2.85,-4.8,5.8,9.6,2.55,K)
  disc(.2,2.36,2,1.66,'#a44e39');disc(-.67,-2.35,1.35,1.35,'#fff')
  disc(1.24,2.23,.82,.82,'#ffda87');c.restore()
 }
 function portrait(x,y,t,m,tone,alt,feeling,roll){
  c.save();c.translate(x,y);c.rotate(roll)
  trim('cap'+m+tone+Number(alt),0,0,88,94,44,48,()=>headpiece(m,tone,alt))
  const happy=feeling===2,jump=feeling===3
  const blink=instant?0:cap(1-abs((t%3.71)-3.54)*9.8),gaze=instant?0:.62*sin(t*1.6)
  eye(-5.5,12.2,blink,gaze,happy);eye(21.5,12,blink,gaze,happy)
  if(happy||jump){
   shape('#7c3142',B,1.1,4,19,[12,19],[12,25,4,25,4,19])
   disc(8,22,2.6,1.1,'#ff8d84');if(happy)sew(W,1,5,19.55,[11,19.55])
  }else sew(B,1.7,4.9,19.7,[7.7,22.5,11.1,19.55])
  if(!alt&&!instant){
   const glint=t%4.7
   if(glint<.73){
    c.save();c.globalAlpha*=sin(PI*glint/.73)
    for(let j of [-8,24]){const u=j-7+glint*15;sew('#ddffff',1.35,u,-5,[u+6,-16]);twinkle(u+4,-13.2,2.1)}
    c.restore()
   }
  }
  c.restore()
 }
 function shoes(x,y,turn,back){
  trim('shoe'+Number(back),x,y,38,26,14,18,()=>{
   shape(wash(-14,2,'#bd7341',back?'#783947':'#9c4836','#60283a'),K,2.4,-10,-13,[7,-13],[8,-8],[16,-6],[20,-3,18,3],[15,4],[-8,4],[-11,2])
   patch(-10,-15,18,5,1.7,'#e49556',B,1.25);sew(W,1.12,-7,-13,[2,-13])
   sew('#ffca75',1.4,-8,.2,[16,.2]);sew('#ffd4a1',1.3,10,-5,[14,-4])
   for(let i=0;i<2;i++)sew(W,1.2,4+i*3,-7.5+i,[2+i*3,-5+i])
  },turn)
 }
 function coat(x,y,m){
  const {D,H,R,F,V,G}=colors[m]
  trim('jacket'+m,x,y,68,50,34,25,()=>{
   patch(-30,-14,17,31,5,'#9b4b38',K,2.5)
   patch(-29,-12,15,8,3,'#c97841',B,1.5)
   patch(-26,-7,5,7,1.5,Y,B);patch(-25,-5,3,2,1,B)
   shape(wash(-14,17,H,R,D),K,2.7,-17,-11,[-12,-17],[15,-15],[20,5],[20,13],[15,17],[-13,17],[-20,14],[-20,5])
   cut(D,-17,-7,[-8,-6],[-11,5],[-5,13],[17,13],[14,15],[-14,15],[-19,12])
   patch(-12,1,11,9,2.4,D,B,.9);sew(H,1.1,-11,2,[-4,3])
   sew(B,2.2,4,-9,[5,15]);sew(H,.9,6,-7,[7,14])
   for(let v of [-4,3,10]){disc(5,v,1.95,1.95,Y,B,.84);disc(4.6,v-.46,.68,.68,W)}
   sew('#fff8be',1.05,12,-3,[15,-2],[16,2])
   shape(G,K,2,-18,-15,[-1,-11,17,-15],[19,-6],[5,-2,-19,-6])
   sew(F,4,-16,-11,[0,-7,16,-11]);sew(V,1.2,-16,-12,[2,-9,15,-12])
   disc(-15,-9,5,4,F,G,1);sew(V,1,-17,-9,[-15,-12,-13,-10])
  })
 }
 function mitt(x,y,m,ang,dir,near){
  const {D,H,R}=colors[m]
  trim('glove'+m+Number(near),x,y,32,46,16,8,()=>{
   shape(wash(-4,20,near?H:R,near?R:D,D),K,2.2,-8,16,[-10,1,-6,-4,0,-4],[7,-4,9,2,8,16])
   sew(near?H:R,1.8,-5,3,[-6,8,-4,11])
   patch(-8,13,16,7,1.8,'#f4c592',K,1.8);patch(-7,14,14,3.9,1.4,W)
   for(let j=-4;j<=6;j+=3)sew('#c78263',.64,j,15,[j,18])
   shape(wash(20,34,'#eb9e57','#bf643d','#8e373b'),K,2.2,-6,20,[5,20],[7,24],[10,21,12,27,8,29],[5,37,-7,35,-7,27])
   sew('#ffe096',1.36,-3,23,[-5,26,-3,28]);sew(B,.8,5,26,[5,29])
  },ang,dir)
 }
 function fly(x,y,s=1,pose='idle',dir=1,alt=false,dock=null){
  const m=(d.suit+(alt?2:0))%5,tone=(d.tone+(alt?1:0))%5
  const {F,G,V}=colors[m],run=pose==='run',jump=pose==='jump',cheer=pose==='cheer',fling=pose==='throw'||pose==='setshot'||pose==='dribble'
  const t=instant?0:now*(dock?.36:1)+(alt?.41:0),phase=t*11.4,arc=sin(phase)
  const wave=sin(t*5.2),puff=1.25*sin(t*3.15)
  const reach=cheer?4*pow(max(0,wave),2):0
  const body=-34-(run?5*arc*arc:reach+puff),lean=run?5:fling?3:0
  c.save();c.translate(x,y);c.scale(s*(dir<0?-1:1)/2,s/2)
  // Two opposed strides. The rear shoe lifts during recovery only.
  for(let j of [-1,1]){
   const hip=j*11.5,flight=run?max(0,j*cos(phase)):0
   const foot=hip+(dock?dock.stride*j*8:run?j*arc*15:jump?j*5:fling?j*2:0)
   const ground=-5-(dock?max(0,j*dock.stride)*2.8:jump?(j<0?13:5):run?flight*10:reach*.6)
   const knee=hip+(foot-hip)*.45+(jump?7:run?flight*7:0),kY=body+19
   for(const [col,size] of [[K,15],[N,10],['#4a5883',4]]){
    const u=size===4?3:0
    line(hip+u,body+8,knee+u,kY,col,size);line(knee+u,kY,foot+u,ground-6,col,size)
   }
   shoes(foot,ground,run?-.48*flight+.21*arc*j:jump?-.32*j:0,j<0)
  }
  // Follow the collar with a continuous ribbon, folding the hem as it turns.
  const tail=run||jump?53:44,scarfY=i=>body-9+(3+3*i/tail)*sin(t*6-i*.118)+i*(run?-.18:jump?-.25:.078)
  const ribbon=(from,to,y,h,color,edge=null)=>{
   const trace=[]
   for(let i=from+1;i<=to;i++)trace.push([lean-15-i,scarfY(i)+y])
   for(let i=to;i>=from;i--)trace.push([lean-15-i,scarfY(i)+y+h])
   shape(color,edge,2.1,lean-15-from,scarfY(from)+y,...trace)
  }
  for(let j=0;j<4;j++){
   let u=lean-15-tail,y=scarfY(tail)+j*3
   sew(K,3.3,u,y,[u-4,y+sin(t*7+j)*1.4]);sew(j%2?W:V,1.75,u,y,[u-4,y+sin(t*7+j)*1.4])
  }
  ribbon(0,tail,-1,12,G,K);ribbon(0,tail,-.5,8,F);ribbon(0,tail,-.5,1.5,V)
  for(let i of [tail-13,tail-6]){
   ribbon(i,i+3,-.75,11,'#eac088');ribbon(i,i+3,-.75,8,W)
  }
  const near=dock?.27-.42*dock.stride:run?-arc*1.11:cheer?2.1+wave*.38:jump?1.93:.28+sin(t*3)*.07
  const far=dock?.26+.43*dock.stride+1.82*dock.hello+.91*dock.touch:pose==='dribble'?1.35+.55*cos(t*8.72):pose==='setshot'?2.18:fling?2.43:run?arc*1.11:cheer?2.36-wave*.3:jump?2.24:.25
  const arm=(side,angle)=>mitt(lean+side*14,body-7,m,-side*angle,side,side<0)
  if(!dock&&!cheer&&!jump&&!fling)arm(1,far)
  coat(lean,body,m)
  const head=body-41+(run?1.3*sin(phase*2+.3):cheer?-reach*.5:.62*sin(t*3.15-.82))
  portrait(lean+1,head,t,m,tone,alt,cheer?2:jump?3:1,dock?.05*dock.rest+.009*sin(t*2):run?.064+.023*arc:cheer?-.09+.05*wave:fling?-.08:.025*sin(t*2.7))
  if(dock||cheer||jump||fling)arm(1,far)
  arm(-1,near)
  c.restore()
 }
 function friend(x,y,s=1,dir=1,action='sit'){
  if(d.pet===3)return
  const t=instant?0:now*(action==='home'?.32:1),id=d.pet,bun=id===2,pup=id===1,cat=id===0
  const coat=bun?'#fff5dd':pup?'#ffb859':'#ffad58',fur=bun?'#edb7b2':pup?'#b45932':'#d96137',light=bun?'#fffdf9':'#ffdc86'
  const ribbon=bun?'#ef5486':pup?'#168f89':'#ea354a',deep=bun?'#b83c69':pup?'#24506d':'#a72c49'
  const scamper=action==='run',leg=sin(15*t),wave=action!=='home'&&!scamper&&t%5.87>4.42&&t%5.87<5.6
  const lift=scamper?abs(leg)*5:1.3*sin(4.48*t),yy=-39-lift,tt=sin(t*7)
  c.save();c.translate(x,y);c.scale(s*(dir<0?-1:1)/2,s/2)
  c.lineJoin=c.lineCap='round'
  if(bun)disc(-16,-12-lift,9,8,W,K,2.4)
  else{
   const dx=sin((pup?12:4)*t)*6,tx=-32+dx,ty=-30-lift+tt*4
   for(const [col,w] of [[K,13],[coat,8.5]])sew(col,w,-10,-9-lift,[-26,-1-lift,-33,-15-lift,tx,ty])
   if(cat)for(let k of [.34,.65])sew(fur,3.7,tx+dx*(k-1)*.42-3,ty+6+9*k,[tx+dx*(k-1)*.42+3,ty+5+9*k])
   sew(W,8.6,tx,ty,[tx-dx*.42,ty+5])
  }
  trim('scarf'+id,0,-16-lift,48,40,24,19,()=>{
   patch(-16,-10,32,24,9,wash(-8,12,fur,coat),K,2.7)
   disc(2,6,10.7,8,W)
   patch(-18,-10,36,10,4,deep,K,2.4);patch(-16,-9,32,6,3,ribbon)
   sew('#ffefbe',1.2,-11,-7,[3,-6])
   disc(4,-.7,4.5,4.5,Y,B,1.4);twinkle(4,-1,3.4)
   disc(4,1.7,.8,.8,B)
  })
  for(const side of [-1,1]){
   const up=wave&&side===1
   const u=side*(up?19:9)+(scamper?leg*side*5:0),v=up?-13+tt*2:-5-(scamper?max(0,side*leg)*6:0)
   disc(u,v,7.8,5.6,W,K,2.2,side*.13)
   if(up){
    disc(u,v+1,3.3,2.2,'#f78289')
    for(let j=-1;j<=1;j++)disc(u+j*3.5,v-2.1+abs(j),1,1,'#ef8187')
   }else for(let j=0;j<2;j++)sew('#d59583',1,u+j*3,v+4,[u+j*3,v+2.4])
  }
  c.translate(0,yy);c.rotate(.036*sin(2.2*t)+(wave?.082:0))
  const ear=side=>trim('ear'+id,side*(pup?22:14),pup?-10:-12,32,55,14,35,()=>{
   if(bun){
    shape(W,K,2.6,-7,4,[-10,-27,-4,-32,1,-32],[11,-32,9,-12,6,4])
    disc(.4,-13,3.6,13,'#ff9fab')
   }else if(cat){
    shape(coat,K,2.5,-9,-1,[6,-14],[10,-17,11,-11],[10,8])
    cut('#fd8580',-3,-.6,[7,-10],[7,4])
   }else{
    shape(wash(-7,18,'#c47339','#843743'),K,2.6,-4,-6,[7,-13,13,-1,11,10],[9,22,1,25,-5,16],[-8,9,-10,0,-4,-6])
    sew('#e59951',2.5,-2,-3,[4,-7,7,1])
   }
  },side*((bun?.24:.06)+.08*tt+(scamper?.2*leg:0)),side)
  if(!pup){ear(-1);ear(1)}
  trim('muzzle'+id,0,0,64,48,32,24,()=>{
   shape(wash(-20,17,light,coat,coat,fur),K,2.7,-22,-6,[-20,-18,-12,-20,0,-20],[16,-20,21,-14,23,-5],[25,4,28,10,19,15],[11,20,-10,19,-17,16],[-27,12,-25,6,-22,-6])
   if(pup)disc(-9,-3,10.2,11.7,'#c77037')
   if(cat){
    for(let j of [-1,0,1])cut(fur,j*7-2.3,-18,[j*6,-10-abs(j)*2],[j*7+2.3,-18])
    for(let side of [-1,1])for(let j of [-1,1])sew(B,1.05,18*side,7+j*1.4,[side*29,7+j*4])
   }
   cut(W,-16,14,[-13,5,-4,6,0,2],[4,-1,8,6,10,6],[17,6,19,12,16,14],[11,19,-9,19,-16,14])
   for(let i of [-1,1]){
    disc(i*14+2,5,4.1,2.3,'#fc857e')
    sew('#ffe5ca',1,i*14+1,4,[i*14+.3,5.4])
   }
   if(pup)patch(-.5,8,6,6.2,3,'#ef6775',B,1)
   sew(B,1.27,-3,7,[-1,11,2,8,2,6],[2,9,6,11,7,7])
   shape(pup?K:'#d65766',B,.7,-.7,4,[0,2,5,2,5,4],[3,7,1,7,-.7,4])
   disc(1.05,3.9,1,.55,W)
  })
  const blink=cap(1-abs((t+id*.43)%3.91-2.25)*10)
  for(let i of [-1,1])eye(i*(pup?8.3:10.6)+2,-1.5,blink,sin(1.92*t)*.56,(wave&&tt>.16)||(cat&&action==='home'))
  if(cat&&action==='home'){
   patch(-1,7.85,6.2,5.5,2.85,'#f87187',B,1.04)
   for(let side of [-1,1])for(let k=-1;k<=1;k++)sew('#e96154',.76,2+side*14+k*1.8,4,[1.4+side*14+k*1.8,6.4])
  }
  if(pup){ear(-1);ear(1)}
  c.restore()
 }
 return {fly,friend}
})()

function pilot(x,y,s=1,pose='idle',dir=1,alt=false){castSprites.fly(x,y,s,pose,dir,alt)}
function pet(x,y,s=1,dir=1,action='sit'){castSprites.friend(x,y,s,dir,action)}

;
// Small integer-grid sprites keep the silk, ropes and passengers in proportion
// at every zoom, including on the gift card and in the editor.
const skyToys=(()=>{
 const K='#381733',B='#712145',D='#aa2143',R='#e33450',P='#ff6b6e',
       W='#fff9dc',H='#ffe493',Y='#ffbd4d',O='#e47535',L='#ac4533';

 // All dimensions here are in the old balloon's coordinates so existing
 // journeys, touch targets, miniatures and scene layouts stay registered.
 function silk(t){
  paperCuts('silk3',0,0,1,236,245,118,355,(b,o,l,p,pt)=>{
   const ruby=['#711638','#922040','#af1940','#cb193d','#e72947','#f93a4b','#ff4b54','#ff685d','#ff8066','#ff9e78','#ffc48a','#ffedb2']
   const white=['#974041','#b5573a','#d27649','#eb954e','#f5ab61','#ffc477','#ffdb8e','#ffe592','#ffedb1','#fff4c4','#fffbdb','#ffffec']
   b(-15,-349,31,16,K);b(-12,-345,25,8,O);b(-10,-345,20,3,H)
   for(let i=-8;i<=10;i+=6)b(i,-343,2,4,B)
   const width=j=>{
    let u=j/215
    return u<.491?Math.sqrt(max(0,1-((u-.491)/.497)**2))*111:111-83*pow((u-.491)/.509,1.79)
   }
   for(let j=0;j<=215;j++){
    const y=-339+j,r=round(width(j))
    b(-r-3,y-1,2*r+7,4,K)
   }
   for(let j=0;j<=215;j++){
    const r=round(width(j)),y=-339+j
    for(let x=-r;x<=r;x++){
     const u=x/r,w=abs(u)
     const panel=w<.445?0:w<.775?1:2
     const start=panel===0?-.445:panel===1?.445:.775,end=panel===0?.445:panel===1?.775:1
     const f=panel===0?(u-start)/(end-start):x>0?(w-start)/(end-start):(end-w)/(end-start)
     // Directional reflected light on each inflated panel, plus tiny seam stitches.
     const radial=sin(.2+PI*f)
     let n=5.5+2.2*radial-1.42*u+1.9*cos((j+1)*.014)-.58*panel
     if(j<11)n-=1.35
     if(j>177)n-=1.8
     if(f<.04||f>.92)n-=1.8
     if(panel===2&&u<-.95)n+=1.1
     if(f>.19&&f<.32&&j>21+f*4&&j<47-f*23)n+=1.12
     if(j>88&&j<174&&x>0)n-=.5
     if(j>144+15*(1-w*w))n-=.72
     n+=((x+j*17)&3)===2?.19:0
     let k=(panel===1?white:ruby)[cap(round(n),0,11)]
     if(j>11&&j<197&&abs(w-.445)*r<1.2)k=B
     if(j>11&&j<192&&abs(w-.412)*r<.9&&j%7<4)k=x>0?'#ff8e74':'#fff7ab'
     if(j<160&&abs(w-.775)*r<1.1)k='#9a3934'
     if(w>.978&&x>0)k='#8d2444'
     if(w>.962&&x<0&&j>42&&j<107)k='#ffbd72'
     pt(x,y,k)
    }
   }
   // Double satin heart that catches the light on the upper-left curve.
   function heartPatch(cx,cy,size,col){
    const ps=[]
    for(let i=0;i<100;i++){
     const a=i*.062831853
     ps.push(cx+size*pow(sin(a),3),cy-size*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16)
    }
    p(col,...ps)
   }
   heartPatch(0,-255,36,K);heartPatch(0,-255,33,O);heartPatch(0,-257,31,Y)
   heartPatch(0,-256,28,W);heartPatch(-1,-257,24,'#fff2ba')
   heartPatch(0,-257,14,D);heartPatch(-1,-258,12,R)
   l('#ffaca1',3,-10,-262,-8,-264,-6,-264)
   l(W,2,-27,-273,-23,-276,-17,-277)
   for(const side of [-1,1]){
    for(let j=0;j<3;j++){
     let x=side*(75+j*7),y=-232-4*j
     p(j===1?O:Y,x-3,y,x,y-7,x+3,y,x,y+7)
    }
    const knots=[[0,-204],[48,-214],[106,-243]]
    for(let j=1;j<knots.length;j++){
     const [x1,y1]=knots[j-1],[x2,y2]=knots[j]
     for(let x=x1;x<=x2;x++){
      const u=(x-x1)/(x2-x1),y=round(mix(y1,y2,u)+sin(u*PI)*17)
      b(side*x,y-2,1,8,B);b(side*x,y-1,1,5,O);b(side*x,y-1,1,3,Y)
      if(x%4<2)pt(x*side,y-1,W)
      if(x%9===1){o(side*x,y+6,2,2,O);pt(side*x,y+6,L)}
     }
    }
    for(let [x,y] of knots){
     x*=side
     o(x,y,6,6,K);o(x,y,4,4,Y);o(x-1,y-1,2,2,W)
     l(O,2,x,y+6,x,y+13)
     p(B,x-4,y+13,x,y+9,x+4,y+13,x,y+20)
     p(H,x-2,y+13,x,y+11,x+2,y+13,x,y+17)
    }
   }
   b(-31,-131,63,16,K);b(-28,-128,57,10,O);b(-28,-128,56,3,L);b(-24,-120,49,2,H)
   for(let x=-22;x<26;x+=9){b(x,-127,3,9,L);b(x,-126,2,3,H)}
  })
  if(!instant){
   const glint=(t*1.09)%4
   for(let i=0;i<3;i++){
    const v=glint-i*.2
    if(v>=0&&v<.6)sparkle(-75+i*30,-291-i*12,6*sin(PI*v/.6))
   }
  }
 }
 function gondola(){
  paperCuts('woven4',0,0,.25,146,75,73,55,(b,o,l,p)=>{
   p(K,-58,-49,58,-49,52,9,-52,9)
   p(B,-51,-40,51,-40,48,5,-48,5)
   for(let j=0;j<6;j++){
    const y=-40+7*j
    for(let i=-48+(j%2)*3;i<48;i+=12){
     let k=(i+60+j*4)%7
     b(i,y,10,6,O);b(i,y,10,2,i<25?Y:'#ed8e3c')
     b(i,y+1,3,2,k<2?W:H);b(i,y+4,8,2,L);b(i+8,y+2,2,4,BRASS)
    }
   }
   b(-67,-53,135,18,K);b(-63,-50,127,12,L);b(-62,-49,125,7,O);b(-62,-49,124,4,Y);b(-60,-49,96,2,W)
   for(let i=-59;i<61;i+=7)b(i,-46,3,5,BRASS)
   for(let side of [-1,1]){
    const x=side*38
    b(x-7,-54,15,61,K);b(x-4,-53,9,57,L);b(x-4,-52,5,55,O)
    o(x,-45,6,6,K);o(x,-45,4,4,Y);b(x-2,-47,3,3,W)
    b(x-4,-18,8,4,Y);b(x-4,-17,2,3,W)
   }
   b(-51,1,103,6,K);b(-47,1,94,2,Y)
  })
 }
 const BRASS='#b15d33'
 function flag(t){
  const z=instant?.4:t*6
  for(let j=0;j<52;j++){
   const u=j/52,x=-14-j*.55,y=-10.7+sin(z-u*5)*(.36+1.15*u)+u*1.35
   const h=j>39?6-4*(j-39)/13:6
   rect(x,y-.62,.78,h+1.2,K)
   rect(x,y,.8,h,j%18>12?W:D)
   rect(x,y,.8,h*.66,j%18>12?W:R)
   rect(x,y,.8,.67,j%18>12?H:P)
  }
 }
 function burner(t){
  const v=instant?.6:.5+.33*sin(t*13)+.15*sin(t*36)
  glow(0,-33,16+v*5,'#ff9a44')
  rect(-4.5,-33,9,2,K);rect(-3.7,-33,7.4,1.4,O)
  poly('#ff7841',-3.2,-33,.6,-37-v*4.1,2.8,-33)
  poly('#ffe279',-1.7,-33,-.4,-37-v*1.7,1.6,-33)
  rect(-.9,-34.3,1.8,1.6,W)
 }
 function sparkle(x,y,r){
  if(r<.08)return
  rect(x-r,y-.32,2*r,.65,W);rect(x-.35,y-r,.7,2*r,W);rect(x-.64,y-.63,1.28,1.26,'#fff6c9')
 }
 function ship(x,y,s,seen,n){
  let t=instant?0:now,sway=instant?0:sin(t*1.51)*1.9+.21*sin(t*3.1)
  at(x,y,2*s,()=>{
   for(let j of [-1,1]){
    for(let [x1,y1,x2,y2] of [[21,-56,14,-12],[8,-39,11,-14]]){
     let a=sway+x1*j,b=x2*j
     line(a,y1,b,y2,K,1.71);line(a-.12,y1,b-.12,y2,Y,.7)
    }
    line(sway+j*17,-45,j*4,-32,B,1);line(sway+j*17,-45,j*4,-32,Y,.48)
   }
   c.save();c.translate(sway,0);c.scale(1/3,1/3);silk(t);c.restore()
   burner(t)
   if(seen){
    pilot(d.pet===3?0:-5,-5,.46,'idle')
    if(d.pet!==3)pet(7.45,-8,.472,-1)
   }
   flag(t);gondola()
   for(let i=0;i<n;i++){
    let sx=(i-(n-1)/2)*10,dy=1.2*sin(t*2.6+i)
    line(sx,-2,sx+dy,2,B,.8);lamp(sx+dy,3.6+(i%2),.32)
   }
  })
 }
 function light(x,y,s=1,on=true){
  const t=instant?0:now
  const burn=on?(instant?1:.9+sin(t*6+x*.1)*.06+sin(13*t)*.04):0
  const brass=on?Y:'#b5808d',rim=on?H:'#f2caa9'
  const grid=s*.39
  if(on)glow(x,y,s*(32+6*burn),'#ffad45')
  paperCuts('wick'+Number(on),x,y,grid,85,119,42,59,(b,o,l,p)=>{
   o(0,-42,11,14,K);o(0,-42,8,11,O);o(0,-42,6,9,K);o(0,-42,4,7,brass)
   b(-9,-37,19,7,K);b(-7,-36,15,3,brass)
   p(K,-38,-21,-32,-27,-9,-35,9,-35,32,-27,38,-21,37,-16,28,-14,26,26,32,29,31,37,11,39,6,43,-6,43,-11,39,-31,37,-32,29,-26,26,-28,-14,-37,-16)
   p(L,-34,-20,-30,-25,-6,-32,6,-32,30,-25,34,-20,32,-19,-32,-19)
   for(let j=-2;j<=2;j++){
    l(O,3,j*4,-31,j*13,-22)
    l(brass,2,j*4-1,-31,j*13-2,-23)
   }
   b(-33,-22,67,2,rim);b(-31,-20,62,1,Y)
   p(on?'#ec663c':'#614071',-24,-16,24,-16,21,26,-21,26)
   p(on?'#ffc451':'#977093',-20,-16,20,-16,17,26,-17,26)
   if(on){
    b(-16,-15,33,38,H);b(-15,-11,30,32,'#fff7be')
    o(0,7,12,16,W)
   }
   for(let j of [-1,1]){
    l(CHERRY,3,j*16,-15,j*16,26);l(brass,2,j*17,-14,j*17,23)
    b(j*21-1,-12,2,11,rim)
    b(16*j,5,2,3,W)
   }
   for(let i of [-1,0,1])b(i*14-5,24,11,2,L)
   b(-27,29,55,6,L);b(-27,29,55,2,brass);b(-22,29,19,1,W)
   b(-6,36,13,4,O);b(-4,38,8,1,Y);l(K,3,0,37,0,49)
   o(0,44,4,5,K);o(0,44,2,3,brass)
   p(K,0,45,6,54,-6,54);p(D,0,46,4,53,-4,53)
   b(0,48,1,5,P)
  })
  if(on)at(x,y,grid,()=>{
   const v=1.9*sin(9*t+x),u=sin(t*17)
   poly('#ff9c2d',-7,15,-9,9,-2,-1,1+v,-8+u,6,4,9,8,7,15,0,18)
   poly('#ffda4e',-5,14,-2,8,2+v*.7,2,3,7,5,11,3,16,-2,16)
   poly(W,-2,16,0,8,3,15,1,17)
   rect(-10,18,20,2,O)
   if(!instant)for(let j=0;j<3;j++){
    const a=(t*.65+j*.33)%1;rect(sin(a*8+j)*8,-a*14,1.75,2.5,'#ffab42')
   }
  })
 }
 const CHERRY='#823345'
 function letter(x,y,s,open){
  const t=instant?0:now
  at(x,y,s,()=>{
   paperCuts('post'+Number(open),0,0,1/3,224,225,112,148,(b,o,l,p)=>{
    if(open){
     p(K,-100,-55,0,-142,100,-55,99,0,-99,0)
     p('#da865e',-95,-51,0,-136,95,-51,92,0,-92,0)
     p('#95424a',-84,-58,0,-126,84,-58,84,5,-84,5)
     b(-82,-114,164,128,K);b(-78,-110,156,124,'#ffefbe');b(-76,-108,150,119,W)
     for(let i=0;i<5;i++)b(-58,-89+i*12,100+round(14*sin(i*7)),3,'#d69765')
     b(46,-98,14,14,R);b(48,-96,5,7,P)
    }
    p(K,-101,-62,open?0:-98,open?1:-65,99,-62,101,64,-101,64)
    p('#f9af72',-97,-56,0,3,97,-56,97,60,-97,60)
    p('#ffe2ad',-96,-53,-28,-7,-95,52)
    p(W,-96,56,-7,-16,7,-16,96,56,96,60,-96,60)
    l('#d78555',3,-93,56,-7,-16,7,-16,93,56)
    if(!open){
     b(-98,-61,196,10,W)
     p('#ce7549',-98,-55,98,-55,8,17,-8,17)
     p('#fff0cc',-98,-60,98,-60,8,11,-8,11)
     l(Y,2,-90,-58,-6,6,6,6,90,-58)
    }
    for(let j=0;j<17;j++)l(j%2?'#2b7e91':'#ec4762',3,-93+j*11,56,-89+j*11,51)
    o(0,7,21,21,B);o(0,5,18,18,D);o(0,4,15,15,P);o(0,5,13,13,R)
    p(H,-10,2,-6,-1,-1,1,5,-2,10,2,9,6,0,14,-10,5)
    b(-13,-6,5,2,W)
   })
   if(!instant)sparkle(21+sin(t*4),-14,max(0,sin(t*5))*5)
  })
 }
 function plane(x,y,s,a){
  at(x,y,s,()=>{
   poly(K,-24,-17,31,-5,-21,18,-14,3)
   poly('#ffdfa2',-21,-15,27,-5,-15,4)
   poly(W,-21,-15,25,-5,-15,0)
   poly('#e58e64',-14,2,22,-5,-17,14)
   poly(W,-11,3,24,-4,-18,14)
   line(-17,-10,-13,-8,'#f45958',1.4)
  },a)
 }

 return {ship,light,letter,plane}
})();
function balloon(x,y,s=1,seen=true,n=0){skyToys.ship(x,y,s,seen,n)}
function lamp(x,y,s=1,on=true){skyToys.light(x,y,s,on)}
function swoop(x,y,s,open=false){skyToys.letter(x,y,s,open)}
function wing(x,y,s,a){skyToys.plane(x,y,s,a)}

;
// A small sky atlas. Four hand-drawn ridgelines per sprite, ordered from
// the sunlit crown to the ragged base. Coordinates are on a 100-pixel grid.
const cloudArt = (() => {
 const designs = [
  [ // Bread oven, tall eastern curl
   '7,39 9,37 12,37 14,34 19,33 19,31 23,28 26,28 26,24 30,21 35,21 33,18 34,13 37,11 40,11 43,7 48,6 51,7 55,3 61,2 66,4 68,8 71,8 75,11 75,16 73,18 78,20 79,24 78,27 81,26 85,28 86,31 89,31 92,34 97,35',
   '9,40 19,38 20,34 24,32 28,32 31,30 35,30 36,26 41,23 41,18 45,15 49,15 51,11 56,10 60,12 61,14 65,15 67,18 65,22 69,21 73,24 74,29 79,31 82,30 90,35 94,36',
   '15,42 31,39 34,36 38,35 41,32 45,32 47,28 50,26 53,26 56,23 59,24 61,27 65,28 66,31 70,31 74,34 79,35 81,37 90,37',
   '7,40 17,42 26,41 33,44 43,45 50,44 51,42 60,43 64,41 74,41 75,39 88,39 97,35',
   [[0,43,23,1],[6,32,10,2],[10,45,9,1],[70,42,14,2],[80,23,10,2],[85,40,15,1],[35,9,4,1]]
  ],
  [ // Westbound, long slant with a split tail
   '3,21 7,20 9,17 12,17 14,13 19,11 22,12 21,10 23,6 26,5 29,6 33,2 39,2 43,4 45,7 50,7 54,10 53,13 58,11 64,12 67,16 75,16 78,18 90,20',
   '8,22 13,19 16,14 20,15 23,12 28,11 30,9 35,9 38,11 40,15 43,15 46,14 50,15 53,18 58,17 61,15 64,16 66,19 78,20 86,20',
   '9,23 21,21 25,17 29,16 34,17 39,21 44,19 49,19 51,21 61,22 72,21 80,20',
   '3,21 14,24 28,26 35,24 45,24 56,27 64,26 65,24 73,24 77,22 89,21 90,20',
   [[0,17,8,1],[10,26,17,2],[35,27,16,1],[63,23,34,1],[78,15,17,2],[91,20,9,1],[51,4,6,1]]
  ],
  [ // Twin peaks and the little saddle
   '5,40 11,39 14,35 18,34 16,31 18,26 22,25 20,23 21,19 25,17 28,17 28,13 32,10 37,10 41,14 41,18 43,17 46,18 48,21 51,17 49,14 49,10 53,7 57,7 59,3 63,1 69,1 72,3 74,7 77,8 79,12 79,17 77,19 81,20 84,24 83,29 87,29 90,32 91,37 96,39',
   '9,40 17,39 19,35 24,34 23,31 26,27 29,27 32,23 35,22 40,23 43,26 46,24 50,24 51,19 54,16 60,16 64,18 66,17 72,20 73,25 71,27 75,29 76,34 81,32 85,34 87,38 93,39',
   '11,42 18,40 32,40 35,36 39,35 41,32 46,31 49,33 53,30 59,29 64,31 66,36 70,36 74,39 80,38 92,41',
   '5,40 18,43 24,46 36,46 37,44 54,45 62,48 74,47 78,44 87,43 96,39',
   [[0,39,9,1],[4,46,18,1],[23,48,15,1],[31,7,7,1],[80,16,9,2],[83,44,17,2],[88,27,7,1]]
  ],
  [ // Ribbon cirrus
   '3,14 17,12 23,10 30,10 36,8 41,8 45,7 53,7 59,5 64,4 67,5 72,2 78,2 82,4 84,7 89,7 92,9 99,10',
   '10,14 24,12 33,12 41,10 47,11 52,9 56,9 63,7 68,9 74,7 79,6 82,9 86,9 91,10 97,10',
   '24,15 40,12 47,13 54,11 60,11 68,12 75,10 79,10 83,12 93,11',
   '3,14 16,15 26,15 32,14 41,15 48,14 60,14 61,15 77,14 84,12 99,10',
   [[0,11,22,1],[19,16,26,1],[27,6,12,1],[44,4,17,1],[58,16,23,1],[86,13,14,1]]
  ],
  [ // Shepherd's crook with a descending trail
   '3,27 12,25 16,23 21,23 23,19 28,17 35,18 39,17 37,14 38,10 41,8 45,8 48,5 54,5 60,7 63,12 68,11 72,8 78,8 81,11 86,13 86,17 84,19 89,20 91,23 97,24',
   '10,27 19,25 25,22 31,21 34,22 40,19 43,19 46,16 52,15 55,17 59,17 63,21 63,23 67,22 69,17 73,15 77,16 80,20 85,21 88,24 95,24',
   '13,28 22,26 31,27 37,24 43,22 47,24 51,28 55,26 61,25 65,27 73,27 76,24 81,23 87,25',
   '3,27 15,28 21,30 34,31 40,30 44,32 63,33 76,31 82,29 83,27 97,24',
   [[0,24,12,1],[6,29,9,1],[26,14,8,1],[48,2,10,1],[15,32,21,1],[84,29,16,2],[89,16,6,1]]
  ],
  [ // Summer squall line
   '2,25 8,24 10,19 15,17 19,17 20,14 18,10 22,8 25,8 27,5 33,4 38,6 41,9 45,9 49,12 55,12 58,16 63,14 68,14 71,16 74,16 76,13 80,12 84,14 86,19 90,21 96,21',
   '6,25 13,21 17,21 21,18 25,19 30,14 34,14 39,17 43,17 46,15 50,16 53,19 57,20 64,18 69,18 71,21 76,20 82,19 85,22 93,22',
   '8,26 19,24 25,23 30,20 34,21 40,25 47,23 50,21 57,23 60,25 67,24 74,23 81,25',
   '2,25 13,27 21,27 31,30 45,29 51,27 57,29 71,28 76,26 85,26 96,21',
   [[1,23,6,1],[9,30,17,1],[12,11,7,2],[39,4,7,1],[42,31,16,1],[59,11,6,1],[71,27,27,1],[89,18,11,1]]
  ],
  [ // Tall thunderhead, three flaring shelves
   '5,49 13,47 15,43 19,42 22,43 24,39 27,38 22,34 21,30 23,27 27,27 27,24 31,21 32,18 36,15 36,10 39,7 45,7 47,4 53,2 59,3 63,6 65,11 68,11 71,13 70,18 68,20 74,22 76,26 75,31 79,33 80,38 85,38 88,41 93,41 96,46',
   '10,49 17,48 23,45 28,45 29,39 34,36 34,34 32,29 34,26 39,24 40,18 45,15 50,16 54,21 59,21 62,24 62,28 59,32 65,32 68,34 70,39 77,40 81,43 88,44 94,46',
   '12,50 23,49 31,47 35,44 39,44 42,40 46,40 48,36 53,35 58,37 59,40 62,40 65,43 65,47 68,46 73,46 79,48 86,48',
   '5,49 19,51 23,53 33,53 36,55 51,55 56,54 62,56 72,54 78,51 89,51 96,46',
   [[0,51,20,1],[9,37,11,2],[14,33,5,1],[29,55,13,1],[32,13,6,1],[48,57,17,1],[76,19,7,2],[87,49,13,1],[87,36,7,1]]
  ],
  [ // Low pocket with a separate head drifting to the right
   '4,25 8,22 14,22 17,17 22,16 25,18 27,15 31,14 31,10 34,7 38,7 40,4 45,4 50,6 53,10 56,10 59,15 62,13 67,13 71,16 72,20 78,20 81,23 88,24 91,22 94,23 97,25',
   '6,25 14,24 18,20 22,20 25,22 28,19 34,19 36,15 42,13 47,14 49,18 53,19 56,22 56,24 60,21 65,20 69,22 73,22 75,24 81,25',
   '10,26 22,24 31,25 38,22 42,21 46,23 50,25 56,25 59,26 64,25 71,24 81,27',
   '4,25 16,26 21,28 29,28 36,30 46,31 57,29 62,30 75,29 79,27 93,27 97,25',
   [[0,27,11,1],[8,18,6,1],[35,3,5,1],[43,32,27,1],[63,30,19,1],[82,18,14,3],[90,28,10,1]]
  ],
  [ // Midsummer castle blowing out eastward
   '4,34 7,31 12,31 14,27 17,26 20,26 19,23 22,20 25,20 23,17 22,13 24,9 28,7 32,7 35,4 39,3 44,5 47,9 51,8 54,9 57,13 56,17 59,15 65,16 68,19 69,24 72,23 76,23 81,26 82,29 87,28 91,31 97,31',
   '9,36 19,32 21,29 27,28 29,25 34,24 32,20 34,16 39,14 44,16 46,19 51,19 56,23 58,29 63,26 66,27 69,31 74,29 78,29 82,33 89,33 94,31',
   '11,35 17,34 22,36 29,34 37,33 40,29 46,28 51,30 53,34 57,32 62,32 67,36 76,35 81,36',
   '4,34 12,36 19,39 27,38 32,40 39,41 44,40 55,42 62,41 69,39 82,38 88,35 97,31',
   [[0,36,10,1],[13,21,6,1],[17,40,16,2],[25,4,8,1],[53,43,11,1],[71,16,11,2],[87,36,13,1]]
  ],
  [ // Fading streak, long underlit spit
   '4,13 12,12 16,10 22,10 24,7 29,7 32,4 37,3 42,4 47,7 51,7 56,6 60,7 63,10 69,10 74,12 85,12 90,14 96,14',
   '6,14 20,13 26,10 31,11 35,8 40,8 44,10 51,11 56,10 64,12 71,13 76,13 88,14',
   '21,15 28,14 34,12 42,12 51,14 57,13 65,14 83,15',
   '4,13 15,15 29,15 39,17 52,15 58,16 70,15 84,16 96,14',
   [[0,10,8,1],[5,17,21,1],[14,7,7,1],[36,19,22,1],[43,2,10,1],[69,9,15,1],[77,18,23,1]]
  ]
 ]
 const colors=[
  ['#fff8cd','#ffe8a2','#ffcf87','#ffb482','#ff9583','#ef7e92','#d46a92','#af598b','#884e83','#664377'],
  ['#fff8de','#deedff','#c3cff7','#b4acec','#9b8add','#856ac9','#6757b1','#554693','#3e397f','#332d6e'],
  ['#ffffef','#ffeed3','#ffe2c7','#ffcbcc','#f5beda','#d7abe1','#bc9cde','#a48cd1','#817fc1','#696bb1']
 ]
 // Re-sample each original contour on a twelve-times finer grid. Each bank has
 // four independent sunlit ridges, a shadowed fold and free-floating wisps.
 const cache=new Map(),step=12
 function profile(path,n,k){
  const pts=path.split(' ').map(p=>p.split(',').map(Number))
  const row=new Float32Array(1200).fill(NaN)
  for(let i=1;i<pts.length;i++){
   let [a,b]=pts[i-1],[z,d]=pts[i]
   if(z<=a)continue
   const start=i>1?pts[i-2][1]:b,end=pts[i+1]?.[1]??d
   for(let x=a*step;x<=z*step;x++){
    let u=(x/step-a)/(z-a)
    const slope=(d-b)*.54,curve=((d-start)*.39-slope)*(1-u)+(slope-(end-b)*.39)*u
    const j=x/step+n*1.2+k*2.1
    const r=sin(j*1.24)*.67+sin(j*2.54)*.35+sin(j*5.16)*.18+sin(j*8.58)*.11+sin(x*2.6)*.039
    const h=step*(mix(b,d,u)+curve*u*(1-u)+r*(k===3?.22:.48))
    if(!Number.isFinite(row[x])||h<row[x])row[x]=h
   }
  }
  if(k===3)return row
  // Grow overlapping, asymmetric billows around each authored crest.
  // The undersides keep the broad flat shape of the old sprites.
  const puffs=row.slice()
  for(let i=16;i<1184;i+=17+floor(rnd(i,n+7)*24)){
   if(!Number.isFinite(row[i]))continue
   const r=18+41*rnd(i,n+8),v=.68+.49*rnd(i,n+6)
   for(let j=max(0,Math.ceil(i-r));j<=min(1199,i+r);j++){
    const f=(j-i)/r
    const y=row[i]+r*v*(.74-sqrt(max(0,1-f*f)))+1.5*sin(j*.24+n)+.82*sin(j*.68)
    if(y<puffs[j])puffs[j]=max(0,y)
   }
  }
  // Round sudden steps in the painted profile, including internal folds.
  // Blend the side light across each crest instead of extruding a cliff.
  for(let pass=0;pass<2;pass++){
   const src=puffs.slice()
   for(let i=0;i<puffs.length;i++){
    if(!Number.isFinite(src[i]))continue
    let sum=0,weights=0
    for(let d=-14;d<=14;d++){
     const h=src[i+d]
     if(Number.isFinite(h)){sum+=(15-abs(d))*h;weights+=15-abs(d)}
    }
    puffs[i]=sum/weights+.65*sin(i*.31+k)+.43*sin(i*.74+n)
   }
  }
  return puffs
 }
 function build(id,theme){
  const layout=designs[id],edges=layout.slice(0,4).map((v,j)=>profile(v,id,j)),height=round(max(...edges[3].filter(Number.isFinite),...layout[4].map(s=>s[1]*step)))+8
  let bitmap
  try{
   const tile=document.createElement('canvas');tile.width=1200;tile.height=height+16
   const p=tile.getContext('2d')
   if(p&&p.canvas===tile&&p.createImageData){
    const a=p.createImageData(1200,height+16),pixels=a.data,cols=colors[theme].map(s=>parseInt(s.slice(1),16))
    const grain=(x,y)=>{let h=Math.imul(x,9230129)^Math.imul(y,2246822519)^Math.imul(id,391);h=Math.imul(h^h>>>13,1597334677);return ((h^h>>>16)>>>0)/4294967296-.5}
    const mask=new Float32Array(1200),shadeWave=new Float32Array(2048)
    for(let j=0;j<2048;j++)shadeWave[j]=sin(j*PI/1024)
    for(let i=0;i<1200;i++){
     if(edges[0][i]<edges[3][i])mask[i]=(i?mask[i-1]:0)+1
    }
    for(let i=1198;i>=0;i--)mask[i]=min(mask[i],mask[i+1]+1)
    for(let i=0;i<1200;i++){
     const veil=smooth(mask[i]/106)
     const top=edges[0][i],bottom=edges[3][i]
     if(!(top<bottom))continue
     const slope=cap(((edges[0][i+5]||top)-(edges[0][i-5]||top))*.062,-.58,.58)
     const curl=sin(i*.018+id)*.27+sin(i*.0565)*.09
     for(let j=round(top);j<bottom;j++){
      const z=j>=edges[2][i]?2:j>=edges[1][i]?1:0
      let gap=j-edges[z][i],shade=sqrt(max(0,gap*.066))*(z===0?1.39:1.04)
      const noise=grain(i>>2,j>>1)*.36+grain(i>>1,j)*.29+grain(i,j)*.24
      const rim=cap(1-gap/36)
      const fold=shadeWave[(i*9.45+j*11.73+id*326)&2047]*.34+shadeWave[(i*4.56-j*5.87)&2047]*.57+shadeWave[(i*23.47+j*15.97)&2047]*.12
      let tone=[.16,1.77,3.57][z]+shade+1.25*j/height+noise+rim*(curl-slope)+fold*(1-rim)
      if(gap<4.8+noise*3.2&&z<2)tone=z===0?.23:1.62
      if(bottom-j<2)tone=4.25+noise
      const stop=cap(tone,0,9),index=floor(stop),blend=round((stop-index)*5)*.2
      const q=cols[index],next=cols[min(index+1,9)],start=((j+8)*1200+i)*4
      pixels[start]=mix(q>>16,next>>16,blend)
      pixels[start+1]=mix((q>>8)&255,(next>>8)&255,blend)
      pixels[start+2]=mix(q&255,next&255,blend)
      pixels[start+3]=255*veil*cap(min((j-top)*.53+.55,(bottom-j)*.093))
     }
    }
    // Soften abrupt cutoffs along the sides of individual billows.
    for(let j=0;j<height+16;j++){
     let L=0,R=0
     for(let i=0;i<1200;i++){
      const a=(j*1200+i)*4+3,b=(j*1200+1199-i)*4+3
      L=pixels[a]?L+1:0;R=pixels[b]?R+1:0
      if(L>0&&L<12)pixels[a]*=.12+.88*smooth(L/12)
      if(R>0&&R<12)pixels[b]*=.12+.88*smooth(R/12)
     }
    }
    p.putImageData(a,0,0);stipple(p,12);bitmap=tile
   }
  }catch{}
  return {bitmap,height,layout,edges}
 }
 function prime(i,pal){
  const id=i+pal*10
  let item=cache.get(id)
  if(!item){item=build(i,pal);cache.set(id,item)}
  return item
 }
 function paint(variant,x,y,width,theme=0,opacity=1,t=0){
  if(width<=0||opacity<=0)return
  const id=((variant|0)%designs.length+designs.length)%designs.length
  if(!colors[theme])theme=0
  const {bitmap,height,layout,edges}=prime(id,theme),s=width/1200
  c.save();c.globalAlpha*=cap(opacity);c.imageSmoothingEnabled=true
  c.translate(x-width*.5,y-height*s*.5);c.scale(s,s)
  c.imageSmoothingQuality="medium"
  if(bitmap){
   const m=c.getTransform?.()
   c.imageSmoothingEnabled=!m||Math.hypot(m.a,m.b)<.86
   c.drawImage(bitmap,0,-8)
  }
  else for(let i=0;i<1200;i+=6){
   if(edges[0][i]<edges[3][i])rect(i,edges[0][i],6.5,edges[3][i]-edges[0][i],colors[theme][3])
  }
  for(let i=0;i<layout[4].length;i++){
   let [u,v,w,h]=layout[4][i],p=t*.62+id*.837+i*2.6
   const dx=u*12+18*sin(p),dy=v*12+7*cos(p*.74)
   c.globalAlpha=cap(opacity)*(.32+.18*sin(p*1.33))
   const ice=colors[theme][v*12>height*.7?4:1];rect(dx,dy,w*1.3,h*.7,ice);rect(dx-2,dy-1,w*.69,h*.34,ice)
   rect(dx+w*1.9,dy+3,w*.58,.84,ice)
  }
  c.restore()
 }
 if(!instant&&typeof requestIdleCallback==='function'){
  let j=0
  const queue=[4,6,3,5,0,7,8,1,2,9]
  const warm=()=>{prime(queue[j%10],j<10?1:0);if(++j<20)requestIdleCallback(warm)}
  requestIdleCallback(warm)
 }
 return paint
})()

function paintCloud(variant,x,y,width,theme=0,opacity=1,t=0){cloudArt(variant,x,y,width,theme,opacity,t)}
function cloudBank(t,progress,night=false,reverse=false){
 if(progress<=0||progress>=1)return
 const p=reverse?1-progress:progress,offset=p-.5
 const palette=night?1:0
 // Different-size ridges surge up from below the basket, fan out, then
 // peel away in order. A faint pearl haze closes the spaces between.
 const banks=[
  [3,169,-29,650,1020,110],[5,490,5,697,1070,104],
  [0,144,44,525,1075,165],[7,549,112,610,1050,230],
  [8,115,182,712,1090,264],[6,484,192,637,1220,270],
  [4,259,230,687,1215,306],[1,99,339,644,1200,362],
  [2,495,369,641,1300,395],[9,273,390,666,1370,419]
 ]
 c.save()
 const haze=smooth(1-abs(offset)*4.65)
 if(haze>0){c.save();c.globalAlpha*=min(1,haze*1.57);c.fillStyle=night?'#b4acec':'#ffcdab';c.fillRect(0,0,600,360);c.restore()}
 for(const [v,x,y,w,speed,drift] of banks){
  const cy=y-speed*offset+sin(t*1.52+v)*6
  if(cy<-w*.32||cy>360+w*.32)continue
  paintCloud(v,x-offset*drift+sin(t+v)*12,cy,w,palette,Math.min(1,progress*7,(1-progress)*7),t)
 }
 c.restore()
}

;

// All locations use the same fixed world coordinates. Cinematic frames expand
// beyond that window. Game geometry and pointer math stay exactly 600 by 360.
const plateNames=['village','bay','paris','singapore','a0-0','a0-1','set-0','set-1','set-2','set-3',...Array.from({length:7},(_,i)=>'a0-'+(i+2)),...Array.from({length:9},(_,i)=>'a1-'+i),'flight-0','flight-1',...Array.from({length:36},(_,i)=>'a'+(2+floor(i/9))+'-'+i%9),'kitten-loft','crosswind'];
const venues=[
 6,17,14,18,6,29,30,31,32,19,28,33,34,35,36,18,11,
 37,10,38,39,40,41,14,42,19,4,10,43,16,44,11,5,45,
 46,2,13,16,21,15,47,48,49,35,12,11,50,14,51,18,52,
 7,25,53,54,7,54,0,5,20,40,51,22,55,15,14,12,20,
 8,57,20,56,58,8,59,59,5,2,60,21,40,61,3,52,20,
 62,13,15,24,9,50,36,14,22,5,48,9,42,23,13,31,23,
 64,25,46,63
];
const plateCache=new Map(),pathFor=i=>packed?.[i]||'pixel/'+plateNames[i]+'.webp';
function plate(i){
 if(typeof Image==='undefined')return null;
 if(!plateCache.has(i)){
  if(plateCache.size>=22&&!packed)plateCache.delete(plateCache.keys().next().value)
  const im=new Image();plateCache.set(i,im);
  im.onload=()=>{if(instant&&root.querySelectorAll)for(const el of root.querySelectorAll('canvas[data-cover]'))if(venues[+el.dataset.cover]===i)thumbnail(el,+el.dataset.cover,0)};
  im.src=pathFor(i)
 }
 const im=plateCache.get(i);
 if(plateCache.size>=20&&!packed){plateCache.delete(i);plateCache.set(i,im)}
 return im.width&&im.complete!==false?im:null
}
function warmScenes(value){
 for(let i of new Set([value.place,...value.stops.filter(m=>m.id>=0).map(m=>venues[m.id]),26,27,65]))plate(i)
}
const normalBounds={x:0,y:0,w:600,h:360},wideTypes=['voyage','arrival','memory','letterview'];
let view=normalBounds,cine='',inTransit=false,inset=false,narrow=false,screenKey='';
function camera(){
 if(!cv)return;
 let wide=wideTypes.includes(cine)||page==='gift',w=600,h=360,x=0,y=0;
 if(wide&&cv.clientWidth&&cv.clientHeight){
  const ar=cap(cv.clientWidth/cv.clientHeight,.28,3.5);
  narrow=ar<1.14;
  const book=cine==='memory'||cine==='letterview';
  inset=book&&!narrow;
  if(narrow){w=ar<.75?478:558;h=round(w/ar);x=round((600-w)/2);y=round(180-h*(book?.305:.425))}
  else {h=ar>2.2?360:405;w=round(ar*h);x=round(300-w*(book?.263:.5));y=round(180-h*(book?.51:.444))}
  if((cine==='voyage'||page==='gift')&&w<570){w=499;h=round(w/ar);x=51;y=round(180-h*.448)}
 }else inset=narrow=false;
 // Keep the 600 x 360 playfield and all touch coordinates stable. The actual
 // drawing buffer follows physical display pixels, including portrait scenes.
 const dpr=typeof window!=='undefined'?cap(window.devicePixelRatio||1,1,3):1
 const cssW=cv.clientWidth||w,cssH=cv.clientHeight||h
 const ratio=max(cssW/w,cssH/h)*dpr
 const density=min(max(wide?1.65:2,ratio*(dpr<1.5?1.16:1)),4.5,sqrt((wide?4194304:3110400)/(w*h)))
 const W=round(w*density),H=round(h*density)
 if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 view=wide?{x,y,w,h}:normalBounds;
 c.setTransform(W/w,0,0,H/h,-x*W/w,-y*H/h);c.imageSmoothingEnabled=false
}
function backdrop(i,t=0,pan=.5,scale=1,lift=0){
 const im=plate(i),{x,y,w,h}=view;
 if(im){
  const s=max(w/im.width,h/im.height)*scale,W=im.width*s,H=im.height*s;
  // Compute motion in subpixels rather than jumping one old pixel per frame.
  const L=x-(W-w)*pan,T=y-(H-h)*.5+lift
  c.save();c.imageSmoothingEnabled=true
  const print=c.canvas===cv?blockPrint(im):im
  c.imageSmoothingEnabled=print===im||W*(cv?.width||600)/view.w<print.width*.9
  c.drawImage(print,L-.5,T-.5,W+1,H+1)
  c.restore()
 }else{
  rect(x,y,w,h,grad(y,y+h,'#654794','#fc8f95','#ffdba4'));
  paintCloud(5,x+w*.75,y+h*.48,w*.56,0,.92,t);
  paintCloud(2,x+w*.12,y+h*.78,w*.72,0,1,t)
 }
}

function railSign(x,y,w,h){
 x=round(x);y=round(y);
 rect(x,y+2,w,h,'#381b3b',10);rect(x,y-1,w,h,'#5b263c',9);
 rect(x+2,y+1,w-4,h-5,'#f4b568',8);rect(x+4,y+3,w-8,h-9,'#70293e',6);
 rect(x+7,y+4,w-14,2,'#b45243')
 for(let i of [x+5,x+w-9]){rect(i,y+h/2-2,4,4,'#ffb35c');rect(i,y+h/2-2,2,2,'#fff5bd')}
}
function pin(x,y,r,col='ivory'){
 if(r<=.18)return
 const a=min(r*.42,1.28)
 c.fillStyle=col;c.beginPath();c.moveTo(x,y-r)
 c.quadraticCurveTo(x+a*.3,y-a*.3,x+r,y)
 c.quadraticCurveTo(x+a*.3,y+a*.3,x,y+r)
 c.quadraticCurveTo(x-a*.3,y+a*.3,x-r,y)
 c.quadraticCurveTo(x-a*.3,y-a*.3,x,y-r)
 c.fill()
}
function weather(i,t,a=1){
 const snow=i===0||i===19||i===27,petals=[1,6,9,18,23,25,28,32,36,40,41,46,48,53].includes(i),drip=i===25||i===38;
 const bubbles=i===42,glints=[4,5,11,14,22,23,32,39,45,50,62].includes(i);
 let {x,y,w,h}=view,amount=min(210,round(Math.sqrt(w*h/216000)*(snow?82:drip?55:petals?34:glints?40:24)));
 c.save();c.globalAlpha*=a;
 for(let j=0;j<amount;j++){
  const u=rnd(j,i+3),v=rnd(j,i*2+1),z=rnd(j,i+18),b=t*(.5+z)+v*40;
  let X=round(x+u*w),Y=round(y+v*h);
  if(snow||petals||drip){
   let speed=drip?218:petals?24:17;
   Y=round(y-4+((Y-y+t*speed*(.7+.86*z))%(h+8)));
   X=round(x-4+(X-x+60+sin(b)*14+t*(drip?0:11+z*6))%(w+8));
   if(drip){rect(X,Y,1,5+floor(9*z),'#acdafa85');if(j%6===1)rect(X-3,Y+6,6,1,'#cedfff80')}
   else if(snow){let r=1+floor(z*2.7);rect(X,Y,r,r,z>.61?'#fffcf3de':'#fffeff98');if(z>.9&&cos(b)>.6)pin(X,Y,3,'#fff4d9')}
   else{let flip=sin(b*1.6)>0;rect(X,Y,flip?3:1,2,i===48?'#ffb347':'#ffb5d2');rect(X+(flip?2:0),Y-1,2,1,'#fff3d9')}
  }else if(bubbles){
   Y=round(y+h-((Y-y+t*(7+z*24))%h));X+=round(sin(b)*8);
   oval(X,Y,3+3*z,3+3*z,'#b0ffff50');rect(X-1,Y-2,2,1,'white')
  }else{
   let tw=sin(t*(1+z*2)+u*150);
   if(glints){X+=round(10*cos(b));Y+=round(7*sin(1.3*b));if(tw>.15){glow(X,Y,6+z*7,'#ffe066');rect(X,Y,2,2,'#fff197')}}
   if(tw>.72)pin(X,Y,1+(tw-.72)*12,j%2?'#ffec9b':'#fff8ec')
  }
 }
 c.restore()
}
function stage(id,t,home=-1,scroll=0){
 const i=home<0?venues[id]??0:home;
 if(instant)t=0;
 backdrop(i,t,.5+.025*sin(t*.12+i),home>=0?1.025:1);
 weather(i,t,home>=0?1:.68)
}

family=6;
add({title:'Five more minutes',icon:'🐈',tags:'kitty cats adopt shelter kitten pet rescue nap couch yarn home',story:'The little window cat wants to play before bed.',ending:'A very tired cat curls up inside the spare mitten.',example:'It was already dark when the orange cat followed us all the way up the stairs. You sat on the cold landing for an hour, trailing a shoelace behind your shoe. We both knew he was staying when you whispered, “Do you think he likes the name Peach?”',goal:'Place the yarn a little in front of the cat. Leave a small gap and hold it still. Lure the cat into four pounces.',
build(g){
let x=216,y=254,X=413,Y=255,u=0,n=0,j=0,ax,ay,bx,by,nap=0,ang=0,moved=false;
function aim(a,b){
 if(j||nap>0)return
 let A=cap(a,68,530),B=cap(b,204,313)
 if(Math.hypot(X-A,Y-B)>9)u=0
 X=A;Y=B;moved=true
}
return{tap:aim,move:aim,draw(t,dt){
let D=Math.hypot(x-X,y-Y),w=cap((n+1)*.19);
const px=(a,b,w,h,k)=>rect(round(a),round(b),w,h,k)
const sprite=(rows,x,y,s,pal,face=1)=>{
 const art=fineGrid(rows.split('/'),'loft/'+rows)
 const w=art[0].length,h=art.length
 paperCuts('loft/'+rows,x+s*w/8,y+s*h/8,s/4,w,h,w/2,h/2,(b,o,l,p,pt)=>{
  art.forEach((row,v)=>{for(let i=0;i<w;i++)if(pal[row[i]])pt(i-w/2,v-h/2,pal[row[i]])})
 },0,face)
}
const colors={k:'#361938',r:'#8c3e39',s:'#d35d38',t:'#ff9648',u:'#ffc572',w:'#fff1d9',p:'#ff8c85',i:'#fff',c:'#5ef8ed',a:'#288ea3',b:'#07608a'}
// Lamplight, the moonlit window and a little dust in the air.
c.save();c.globalAlpha*=.32+.06*sin(t*3);glow(451,145,79,'#ffad55');c.restore()
for(let i=0;i<14;i++){
 let u=(t*.16+i*.31)%1
 c.save();c.globalAlpha*=sin(u*PI)*.6
 pin(121+(i*67)%359+8*sin(i+t),172-u*162,(i%3)+1,'#fff0bd');c.restore()
}
pilot(72,249,1.84,'throw')
for(let k=0;k<54;k++){
 let f=k/54,bend=29*sin(PI*f)
 px(103+(X-103)*f,201+(Y-201)*f+bend+sin(9*f+t*5)*4*sin(PI*f),3,3,'#f6e9d2')
}
for(let i=0;i<4;i++){
 let xx=249+34*i
 px(xx-13,13,27,25,'#391935');px(xx-10,16,21,19,i<n?'#913c3a':'#66364a')
 heart(xx,26,2.45,i<n?'#ff7979':'#d7aca0')
}
if(nap>0){nap-=dt;if(nap<=0){X=x<301?462:135;Y=y>249?222:289;moved=false}}
else if(j){
 j=cap(j+dt*2.16);
 x=mix(ax,bx,j);y=mix(ay,by,j)-79*sin(PI*j);
 if(j>=1){j=0;u=0;nap=.9;g.fx(x,y-37,gold);g.tone(66+2*n);if(++n===4)g.win()}
}else if(moved){
 if(D>119){let v=dt*130;x+=v*(X-x)/D;y+=v*(Y-y)/D}
 if(D<132&&D>58){u+=dt*(g.easy?1.8:1.3);if(u>=1){j=.01;ax=x;ay=y;bx=X;by=Y}}
 else u=0
}
const onFloor=j?mix(ay,by,j):y,face=X>=x?1:-1,z=nap>0,run=D>119&&moved&&!j&&!z
const bob=run?round(3*sin(19*t)):z?round(sin(4*t)):round(sin(3*t))
const base=round(y)+bob,head=base+(u>0?6:j?-5:0)
oval(x,onFloor+9,35-(j?9:0),6,'#3218338c')
for(let pass=0;pass<2;pass++)for(let k=0;k<=36;k++){
 const i=k/3,xx=x-face*(20+i*2.8),yy=base-6-i*2.45+5*sin(i*.39+6*t)
 dot(xx,yy,pass?4.25:6.67,pass?i>9?colors.w:i%4<2?colors.t:colors.s:colors.k)
}
const body='...kkkkkkkkkkk.../..kkuuttrtttukk../.kuutsttrtsttuk../kuttstttttsttttk./kttstttttttsttttk/kssttttttttttuuwk/ksstttttttuuuwwkk/.kssssuuuuwwwkkk./..kkkkkkkkkkk....'
sprite(body,x-35,base-28,4,colors,face)
for(let i of [-1,1]){
 let a=x+face*(i*18+2+(j?i*9:run?sin(t*19)*i*5:0)),b=base-1-(run?max(0,5*cos(t*19)*i):0)
 sprite('.kkkk./kttwwk/kuwwwk/.kkkk.',a-12,b,4,colors,face)
}
const cheeks='.kk.........kk./.ktk.......ktk./.kuuk.....kuuk./.kutkkkkkkktuk./.kptuttsuttupk./.kuttsttstttuk./kuttstttttsttuk/kutttttwtttttuk/ktttttwwwtttttk/kttwwwwwwwwwttk/kupwwwpppwwwpuk/.kuwwwkkkwwwuk./..kswwwwwwwsk../...kkkwwwkkk.../......kkk......'
let hx=x+face*16,hy=head-54
sprite(cheeks,hx-30,hy,4,colors,face)
for(let side of [-1,1]){
 let xx=hx+side*14,yy=hy+29
 if(z||sin(t*2.9)>.993)px(xx-5,yy+3,10,3,colors.k)
 else{oval(xx,yy+5,4.1,5.1,colors.k);dot(xx+face-1,yy+3,1.8,colors.i);dot(xx+1,yy+7,.85,colors.t)}
 px(hx+side*27-5,hy+39,12,2,colors.w);px(hx+side*31-6,hy+44,12,2,colors.w)
}
const ball='...kkkkk.../..kaiccck../.kiccaacck./kiccaaccack/kccacccaaak/kcaacaaacck/kaacaaaccck/kacaaacccbk/.kaaccabbk./..kbbbbbk../...kkkkk...'
if(!j&&!z){oval(X,Y+18,21,5,'#311d418c');sprite(ball,X-22,Y-22,4,colors,sin(t*2)>0&&run?-1:1)}
else sprite(ball,x+face*24-16,base-8,3,colors)
if(z)heart(x,base-69,3.3,red)
else if(u>0){px(x-32,head-70,64,11,ink);px(x-30,head-68,round(60*cap(u)),7,gold)}
 g.say(n+' / 4  ·  '+(nap>0?'Caught it!':u?'Hold still…':moved?(D<=58?'Move it away a little':'A little closer'):'Bring the yarn to the cat'))
}}
}});
add({title:'Room for two',icon:'☂️',tags:'umbrella sharing rain shelter puddle puddles walk walked rainstorm jacket coat held hands kiss hug comfort dancing',example:'Outside the bookstore the rain was coming down sideways. You said the umbrella was “plenty big enough” and tilted it so far toward me that your entire left sleeve went dark. At the crossing I switched sides. You switched the umbrella too.',story:'Two people, one tiny umbrella, and four streets of rain.',ending:'The porch is dry. One of us is still wearing two left gloves.',goal:'Slide the umbrella so both people stay dry. Line up the bar at their feet as the wind shifts. Every three dry seconds saves a heart.',
build(g){
let x=300,A=0,time=0,run=false,score=0,step=0;
function aim(u){x=cap(u,88,512);run=true}
return {tap:aim,move:aim,draw(t,dt){
 if(run)time+=dt*(g.easy?.64:1);
 let X=300+141*sin(time*.9)+27*sin(time*1.6),gap=46+13*cos(time*2.1),wind=sin(time*.7)*48;
 const px=(x,y,w,h,k)=>rect(round(x),round(y),w,h,k)
 const spark=(x,y,r,col)=>{px(x-r,y-1,2*r,2,col);px(x-1,y-r,2,2*r,col);px(x-1,y-1,2,2,paper)}
 const ripple=(x,y,r,col)=>{
  px(x-r*.7,y-2,round(r*1.4),1,col);px(x-r*.7,y+2,round(r*1.4),1,col)
  for(let s of [-1,1])px(x+r*s-2,y-1,4,3,col)
 }
 let safe=abs(X-(x+wind))+gap<(g.easy?120:106)
 rect(0,0,600,360,'#17133828');rect(0,271,600,89,'#35285050')
 // Rain on the cobblestones and broken reflections.
 for(let i=0;i<13;i++){
  let x=(i*149+900-time*59%694)%694-38,y=268+i*39%90
  for(let j=0;j<5;j++)px(x+6*sin(t*3+j),y+j*5,6+(j*17+i)%25,2,['#eb8f935d','#ffdca26e','#9cd9ee6f'][i%3])
 }
 for(let i=0;i<17;i++){
  let phase=(t*1.25+i*.36)%1,y=277+i*43%83,u=(i*151+825-time*59%664)%664-30
  ripple(u,y,4+phase*16,phase<.2?'#9bd7ffb5':phase<.64?'#a8c6ff8c':'#85abdf4d')
 }
 for(let i=0;i<115;i++){
  let v=(rnd(i,58)*381+t*(210+i%5*36))%381-10,u=(rnd(i,61)*708+706+wind*.0088*(v-120))%708-50
  if(v<120||v>305||abs(u-x-wind*(v-120)/113)>115){
   let trail=i%4===0?5:3
   for(let q=0;q<trail;q++)px(u+round(wind*.037*q),v+q*4,2,4,i%2?'#a3c7ef84':'#ccaefd65')
   if(i%4===0)px(u+round(wind*.037*trail),v+trail*4,2,4,'#ffeadfa3')
  }
 }
 const cx=round(x),cy=128+round(2*sin(t*3)),sep='#421b3b'
 // Brass crook and wood handle behind the travelers.
 px(cx-4,cy,8,110,sep);px(cx-2,cy,4,110,'#c06d37');px(cx-2,cy,2,108,'#fff8a7')
 px(cx-5,cy+77,10,29,sep);px(cx-2,cy+80,4,23,'#e69449')
 px(cx-20,cy+103,22,8,sep);px(cx-23,cy+94,9,14,sep)
 px(cx-20,cy+96,4,11,gold);px(cx-18,cy+104,18,4,gold)
 for(let i of [-1,1]){
  let z=X+gap*i
  px(z-30,288,60,5,'#22163593');px(z-24,293,48,2,'#22163570')
  if(run){
   let j=(t*3+i*.25)%1
   for(let q=0;q<3;q++)px(z-10-j*(q*9+8),289-(q*4+3)*sin(j*PI),3,3,'#cdf5fcbe')
  }
  pilot(z,289+sin(12*t+i)*2,1.43,run?'run':'idle',1,i===1)
 }
 // Scalloped canopy. Each rib has a different radius, bevel and velvet shade.
 let rise=round(wind*.08),joint=q=>cy+17+round(rise*q/130)
 for(let j=-44;j<=44;j++){
  let u=j*3,frac=abs(j/44),v=frac**1.7,bend=round(rise*frac*Math.sign(j))
  let top=cy-62+3*round(26*v)+bend,edge=joint(u)-3*round(4*abs(cos(u*.0596))),x0=cx+u
  let fold=abs(j)<=9?0:abs(j)<=27?1:2;
  let shine=fold===1?['#e6ad6c','#fff5be','#ffe6a4','#ffc579']:fold===2?['#821747','#ff7573','#e23a55','#c93252']:['#902557','#ff9281','#fd6158','#e13656']
  px(x0,top-3,3,edge-top+9,sep)
  if(edge>top){
   px(x0,top,3,edge-top,shine[2])
   px(x0,top,3,round((edge-top)*.27),shine[1])
   px(x0,edge-4,3,5,shine[0]);px(x0,edge-7,3,3,shine[3])
   px(x0,edge+1,3,2,'#ffe29b')
  }
 }
 for(let side of [-1,1]){
  for(let j=0;j<25;j++){
   let v=j/25,h=cy-60+j*3
   px(cx+side*round(27*v**.37),h+rise*v*.25*side,3,3,'#b63c4e')
   px(cx+side*round(79*v**.55),h+rise*v*.65*side,3,3,'#ab3551')
   if(j<16)px(cx+side*round(71*v**.55),h+rise*v*.65*side,3,3,'#fff6be')
  }
  for(let q of [26,79,131]){
   let x0=cx+side*q,y0=joint(q*side)
   px(x0-3,y0-2,7,9,sep);px(x0-1,y0,4,5,gold)
   let dr=(t*1.2+q*.51+side*.21)%1
   if(q!==26&&dr<.87){
    let yy=y0+8+round(118*dr*dr)
    px(x0-1,yy,3,7,'#96daf8');px(x0-2,yy+3,5,4,'#baf3ff')
   }
  }
 }
 for(let j=0;j<3;j++)px(cx-43+j*3,cy-36-j*3,6,3,paper)
 px(cx-4,cy-76,9,16,sep);px(cx-2,cy-75,4,11,gold)
 px(cx-10,cy-65,22,6,sep);px(cx-6,cy-65,13,4,gold)
 heart(cx,cy-24,4.4,'#a0244c');heart(cx,cy-26,3.7,paper)
 if(run&&safe)for(let j=0;j<4;j++)spark(cx+[-94,-43,55,100][j],cy+[-26,-55,-50,-24][j],3+round(3*sin(t*4+j*5)**2),paper)
 let target=x+wind
 px(target-108,304,216,7,'#251337ab');px(target-106,305,212,4,safe?aqua:gold)
 for(let j of [-1,1])spark(target+j*106,307,6,safe?aqua:gold)
 if(run&&!safe)score=max(step*3,score-dt*.84)
 if(run&&safe){score+=dt;if(floor(score/3)>step){step++;g.tone(62+step*3);g.fx(X,186,gold)}if(score>=12)g.win()}
 px(129,12,342,22,ink);px(124,16,352,14,ink)
 px(131,14,338,2,'#93627a');px(133,18,334,11,'#604269')
 px(134,19,round(332*cap(score/12)),10,'#39bda6');px(134,19,round(332*cap(score/12)),4,aqua)
 for(let i=0;i<4;i++){
  let xx=175+82*i
  heart(xx,24,4,ink);heart(xx,23,3.2,i<step?red:paper)
 }
 g.say(floor(score)+' / 12 seconds · '+(!run?'Touch the umbrella to start':safe?'Both dry!':X>target?'Move right':'Move left'))
}}
}});
add({title:'Still awake?',icon:'🌙',tags:'call phone text time zone overseas sleeping fell asleep long distance apart military goodbye video late chat facetime',example:'The sun had just reached my kitchen window when you called to say goodnight. You propped the phone against your water bottle so I could see the glow-in-the-dark stars above your bed. I ate my cereal very quietly and stayed until I heard you snore.',story:'One of us is eating breakfast. The other has to be up in six hours.',ending:'A tiny green light. Finally, you’re both awake.',goal:'Tap a gold hour on your clock. Add the time difference and tap the matching gold hour on theirs. Schedule three calls.',
build(g){
let selected=-1,phase=0,angle=0,lock=0;
const plans=[[5,[1,2,3],[3,5,8]],[8,[3,7,10],[0,3,8]],[7,[5,8,9],[3,6,9]]];
function pos(i,j,r=92){return[157+286*j+r*sin(i*PI/6),171-r*cos(i*PI/6)]}
let other=-1,feedback=''
return{tap(x,y){if(lock||phase===3)return
 let right=x>=300,mid=right?443:157
 if(Math.abs(Math.hypot(x-mid,y-171)-92)>32)return
 let [a,b,c]=plans[phase],hour=(round(Math.atan2(x-mid,171-y)*6/PI)+12)%12
 if(!right){
  if(!b.includes(hour)){feedback='Pick a gold hour on your clock.';g.tone(47);return}
  selected=angle=hour;other=-1;feedback='Now add '+a+' hours. Tap their gold hour.';g.tone(57+selected);return
 }
 if(selected<0){feedback='Choose your hour on the left first.';return}
 other=hour
 if(c.includes(hour)&&hour===(selected+a)%12){
  lock=.97;g.fx(300,302,gold);g.tone(79);feedback=''
 }else{
  g.tone(48);feedback=c.includes((selected+a)%12)?'Try adding '+a+' hours again.':'They’re busy then. Change your hour.'
 }
 },draw(t,dt){
 if(lock){lock=max(0,lock-dt);if(!lock){selected=other=-1;angle=0;if(++phase===3){g.win();return}}}
 let [a,b,c]=plans[phase];
 for(let j=0;j<2;j++){
 let X=157+j*286;
 dot(X,171,128,ink);dot(X,171,121,j?'#48417b':'#34647a');
 for(let i=0;i<12;i++){
 let [u,v]=pos(i,j),lit=(j?c:b).includes(i);dot(u,v,20,lit?gold:ink);text(i||12,u,v,21,lit?ink:paper)}
 let [x,y]=pos(j?other:angle,j,65);if(selected>=0&&(!j||other>=0)){line(X,171,x,y,lock?aqua:paper,6);dot(x,y,6,paper)}
 dot(X,171,8,red);text(j?'Them  +'+a+' h':'You',X,23,21,paper)
 }
 pilot(80,353,1.1);pilot(528,353,1.1,'idle',-1,true);
 for(let k=0;k<22;k++)dot(120+17*k,327+sin(k*.75+t*7)*(lock?11:3),3,lock?aqua:gold)
 if(lock)heart(302,319,5);g.say(phase+' / 3 calls · '+(lock?'Connected!':feedback||'Tap a gold hour on your clock'))
}}
}});
add({title:'Under the same blanket',icon:'🧣',tags:'blanket couch cuddle hugging hug comfort movie home cozy sofa bed quiet stayed safe sick sick day asleep nap warm together snuggle',
example:'You came over with soup when I had that awful cold and sat at the other end of the sofa. Every time I woke up you had paused the movie again. It took us nearly five hours to finish a ninety-minute comedy, and I couldn’t tell you a thing about the plot.',
story:'Someone’s feet are getting cold again.',ending:'Both pairs of feet are warm, and the film is still on pause.',
goal:'Tap a patch to warm it by one level. The two beside it cool a level. Keep all five patches warm at once.',
build(g){
let temp=[0,2,1,0,1],moves=0,bounce=-1,z=0,hot=['#6379c5','#fa9e5c','#ffc866','#ff7d5c'],suggestion=''
function warm(ls,i){return ls.map((v,j)=>cap(v+(i===j?1:abs(i-j)===1?-1:0),0,3))}
function next(){
 const stack=[[temp,[]]],seen=new Set;
 for(let [a,b] of stack){if(a.every(Boolean))return b[0]+1;if(seen.has(a.join()))continue;seen.add(a.join());for(let i=0;i<5;i++)stack.push([warm(a,i),[...b,i]])}
 return 'reset'
}
return {tap(x,y){
 if(y>289){if(x>200&&x<400)suggestion='Next patch from the left · '+next();return}
 if(y<151||x<48||x>553)return
 let i=cap(floor((x-48)/101),0,4);
 temp=warm(temp,i);suggestion='';
 moves++;g.tone(60+i*3);g.fx(101+101*i,200,gold);bounce=i;z=.42;
 if(temp.every(x=>x))g.win()
 },draw(t,dt){
 rect(16,65,568,218,'#582d4d',40);rect(25,72,550,164,'#a64b61',38);rect(48,85,220,105,'#eb7771',23);rect(329,85,220,105,'#f59b85',23);
 pilot(186,197,1.88);pilot(405,197,1.88,'idle',-1,true);pet(298,176,1.45);
 z=max(0,z-dt);
 for(let i=0;i<5;i++){
 let x=48+i*101,y=166+4*sin(2*t+i)-(bounce===i?sin(z*7.48)*11:0);
 rect(x,y,101,110,ink,14);rect(x+3,y+3,95,101,hot[temp[i]],12);for(let j=0;j<9;j++){rect(x+6+j*10,y+8,5,2,paper);rect(x+6+j*10,y+95,5,2,paper)}
 text(['Cold','Warm','Cozy','Hot'][temp[i]],x+50,y+70,22,temp[i]?ink:paper);
 if(temp[i])heart(x+50,y+35,temp[i]===1?4:6,red);else star(x+50,y+36,17,paper)}
 rect(207,294,186,53,ink,22);text('Hint',300,320,23,paper);
 g.say(suggestion||(temp.filter(Boolean).length+' / 5 warm · '+(moves>3?'Tap Hint for the next move.':'Cold, warm, cozy, then hot.')))
 }}
}});


const moods=['Play together','Go somewhere','Solve something','Hear it again','Make something','Slow down','Feel closer'];
const clues={
102:'cat|cats|kitten|kitty|tabby|stray|foster|meow|purr|purring|adopted|paws|cat cafe|cat food',
103:'umbrella|downpour|walked home|puddle|rainy walk|rainstorm|kiss|first kiss|hand in hand|held hands|holding hands|soaked|kissed|drenched|raincoat|shared jacket|walk in the rain',
104:'moved away|apart|separated|different cities|new country|overseas|time difference|distance|timezone|time zone|long distance|time zones|late night call|called|on the phone|all night|call|facetime|stayed up|goodnight|video call|fell asleep|phone call|miss you|missed you|midnight call|across the world',
105:'couch|sofa|snuggled|cuddled|cuddle|cuddling|sick|soup|quiet|hug|hugged|comfort|fell for|love you|loved you|held me|blanket|tucked|felt safe|hospital|care|held my hand|cozy|rest|fell asleep|took care|napped|wrapped up',

0:'basketball|shot hoops|shooting hoops|free throw|three pointer|three point|layup|shoot hoops|buzzer beater|slam dunk|nba|backboard|half court|jump shot',
1:'baseball|home run|softball|yankees|red sox|ballpark',2:'golf|putt putt',3:'soccer|football|penalty kick|goalkeeper|world cup',4:'tennis|badminton|racket|racquet',5:'bowling|bowled|gutter ball',6:'archery|arrow',7:'curling|ice rink',8:'finish line|marathon|morning run|5k|10k|hurdle|sprint',9:'snowboard|snowboarding|ski race',10:'bike|bicycle|cycling|cycled|pedal|biking|biked',11:'fencing|sword',12:'climbing|bouldering|climb|summit',13:'snooker|billiard|pool table|play pool|played pool',14:'trampoline|gymnastics',15:'volleyball|volley',16:'tug of war|county fair|carnival',
17:'flight|airport|boarding pass|flying home|airplane|hot air balloon|flew|luggage carousel',18:'subway|metro|underground|missed the train|got lost|wrong stop|wrong turn',19:'taxi|uber|cab|car ride|driving lesson|parking lot|first car',20:'sailing|sailboat|kayak|canoe|rowing|paddle',21:'kite|glider|paper airplane|paper plane|paragliding',22:'bus|bus stop|traffic jam',23:'creek|campfire|tent|river|ferry ride|ferry',24:'dive|snorkeling|snorkel|swimsuit|scuba|coral reef',25:'ski|skiing|skied|slalom|chairlift',26:'hotel|elevator|lift|airbnb|resort',27:'train|railway|railroad|last train|platform|station',28:'zipline|rope bridge|ravine|jungle|hike|hiked',29:'moon|rocket|astronaut|eclipse',30:'commute|tram|trolley|coupling|carriage|passengers',31:'skateboard|boardwalk',32:'camping|trek|hiking|camped|woodland|flashlight|forest|trail',33:'canal|venice|amsterdam|gondola',
34:'power outage|blackout|power went out|neighbors|new house|moved|balcony lights|moved house|new place',
35:'jigsaw|postcard puzzle|picture puzzle|broken postcard',36:'greenhouse|sprinkler|gardener|hose|plumbing',37:'planet|observatory|saturn|planetarium|rings of saturn',38:'doodle|drawing|drew|blueprint|sketch|first home|built a house',39:'gift wrap|wrapped|presents|christmas tree|tinsel|untangle|fairy lights',40:'bucket|pail|well water|liters',41:'riddle|logic problem|fox|chicken coop|barnyard',42:'chess|queen|checkmate|tournament',43:'board game|marble|game night|boardgame|puzzle night',44:'nonogram|mosaic|puzzle book|pixel art|grid',45:'wish|number|math class|mathematics|sudoku',46:'sea glass|rainbow|treasure|museum|exhibition|gallery',47:'lighthouse|signal|mirror|reflection|flashlights',
48:'lock|suitcase|escape room|password|combination lock|secret code',49:'calculator|homework|exam|math|study|studying|school|college|classroom|finals|test|high school',50:'button|grandma|grandmother|buttons|jar|nana|grandpa|grandfather',
51:'piano|keyboard|duet|song|concert|playlist|sing|singing|sang|music|musical|headphones|earbuds|recital',52:'drum|drummer|rhythm|raining|rain|rained|pouring rain|umbrella|storm|thunder|band|raindrops|downpour',53:'chime|church|bells|bell tower|cathedral|carol',54:'road trip|radio|voice note|highway|headset|midnight drive|stereo',55:'harp|guitar|violin|ukulele|cello|string quartet',56:'danced|dance|dancing|vinyl|record|disco|dancefloor|club|album',57:'snow|snowman|snowball|snowed|mittens|gloves|christmas|xmas|winter|blizzard',58:'fireflies|firefly|lantern|lights|lanterns|sunset festival',59:'magic trick|magic show|magician|hot tea|teacup|sugar cube|teapot',
60:'postcard|postcards|stamp collection|pen pal|post office',61:'lost luggage|packing|packed|lost bag|forgot|suitcases|baggage',62:'mountain sunset|full moon|sunset|sunrise|night photo|moonlight|moonrise',63:'cinema|movie|film|popcorn|netflix|show|theater|theatre|binge|watched|date night|screening',64:'poem|poetry|poet|fridge|note|wrote|lunchbox|sticky note|first text|texted|good morning',65:'sandcastle|sunshine|island|hangman|beach house',66:'word game|scrabble|conversation|talked|talking|laughed|chat|inside joke|joke|pun|nickname|all night',67:'crossword|newspaper|crosswords|sunday crossword|daily puzzle',
68:'cookie|baked|bake|oven|chocolate chip|cookies|baking|bakery|biscuits|brownies',69:'pizza|pizzeria|pepperoni|pizza slice',70:'hot chocolate|cocoa|coffee shop|coffee date|coffee|cafe|iced coffee|espresso|cappuccino|mocha|latte|tea|matcha|starbucks|café',71:'pancake|breakfast|waffle|toast|egg|brunch|crepes',72:'gelato|sundae|ice cream|sorbet|frozen yogurt|dessert',73:'birthday|cake|candle|candles|party|frosting',74:'ramen|noodles|diner|pho|restaurant|dinner|sushi|burger|fries|restaurant|hotpot|cheeseburger|chopsticks|takeout|lunch|spicy|takeaway|midnight snack',75:'cooked|cook|soup|stir|recipe|stove|curry|stew|dumpling|lasagna|taco|spaghetti|pasta|kitchen|homemade|cooking',76:'watermelon|picnic|fruit|melon|summer picnic',77:'photograph|photography|photographer|photo|selfie|pictures|camera|polaroid|picture|snapshot',78:'pottery|ceramics|clay|vase|pottery wheel|ceramics class',79:'paint|painting|art class|painted|artist|paintbrush|canvas',80:'wrap|wrapped|wrapping|gift|parcel|paper|origami|love letter|wrote me|letter|note',
81:'clock|watch repair|fixed|repair|repaired|build|fixing|tools|engineering|workshop',82:'fireworks|new year|midnight countdown|fourth of july|celebration|festival|diwali|july 4',83:'scarf|knitting|sweater|sewing|needle|sewed|stitched|knit|jacket|hoodie',84:'boba|bubble tea|milk tea|tapioca|pearl tea',
85:'fishing|fish|fished|pier|lake|dock|bait',86:'flowers|flower|plants|plant|bouquet|rose|tulip|daisy|gardening|sunflower|blossom|lilies|orchid|garden',87:'dog|puppy|pet|bathtub|pup|doggy|paws|muddy|dog park|puppies',88:'farm|sheep|herd|countryside|lamb|pasture',89:'owl|wildlife|bird|birdwatching|zoo|parrot|birdsong',90:'beach|shell|seashell|shore|seaside|coast|shoreline|sand|tide|waves|seashells',91:'bee|honey|blossoms|spring|cherry blossom|pollen',92:'turtle|tortoise|rescue|hatchling',93:'star|starry|night sky|stargazing|constellation|rooftop|stars|shooting star|meteor|milky way|looked up|telescope',94:'picnic blanket|squirrel|acorn|fall|autumn|leaves|park|trees|walk|walked|walking|path|stroll',95:'bunny|rabbit|bunnies|carrot|rabbit hole|vegetable',96:'butterfly|butterflies|meadow|field|wildflowers|hill|wind|breeze',97:'seal|circus|aquarium|dolphin',98:'frog|pond|tadpole|frog pond|lily pad|insects',99:'web|dew|morning dew|mist|spider|fog|raindrops',100:'penguin|ice skating|ice skate|skated|skating|sled|sledding|skates|ice rink',101:'beaver|dam|waterfall|brook|stream|rapids|rainwater|fountain'
};
const normalize=s=>str(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const stem=w=>w.length>3&&w.endsWith('s')&&!/(ss|us|is)$/.test(w)?w.slice(0,-1):w;
const words=s=>normalize(s).split(' ').map(stem).filter(Boolean);

function registerNew(meta){
 const {venue,clues:hint,...game}=meta
 clues[games.length]=hint
 venues.push(venue)
 games.push({...game,id:games.length})
}
;(()=>{
// The side courts. Every build owns its clock, controls, particles and score.
const {sin:S,cos:C,abs:A,hypot:H,min:lo,max:hi,PI,round:roundP,floor:fl}=Math
const I='#281b3e',P='#533155',W='#fff5d9',Y='#ffdb59',R='#fe5665',M='#74ffda',B='#529cfc',O='#ff9950',G='#158367',T='#27759c'
const clamp=(n,a,b)=>lo(hi(a,n),b),unit=n=>clamp(n,0,1),mix=(a,b,t)=>a+(b-a)*t
const block=(x,y,w,h,k)=>rect(x,y,w,h,k)
function stick(x,y,u,v,k,w=3){line(x,y,u,v,k,w)}
function badge(s,x,y,w,k=I,col=W,sz=20){
 const h=sz+13,l=x-w/2,v=y-h/2
 rect(l-3,v-2,w+6,h+8,I,11);rect(l,v,w,h,k,8)
 block(l+5,v+1,w-10,2,'#fff6de50');text(s,x,y+1,sz,col)
}
function bead(x,y,r,k){
 dot(x,y,r+2,I);dot(x,y,r,k);oval(x-r*.3,y-r*.38,r*.34,r*.22,'#fff9dfa8')
}
function kite(x,y,t,k=Y){
 stick(x,y,x,y-44,I,5);stick(x+1,y-1,x+1,y-43,W,2)
 for(let i=0;i<9;i++){
  const h=20-i*1.7
  block(x+2+i*3,y-40+(20-h)/2+S(t*6+i*.7)*2,3,h,i<2?W:k)
 }
}
function shadow(x,y,s=1){oval(x,y,19*s,4*s,'#28153662')}
function glints(x,y,t,s=1){
 for(let i=0;i<5;i++)star(x+S(i*5)*25*s,y+C(i*5)*19*s,(2+1.7*S(i+t*6))*s,W)
}
function target(x,y,t,r=25,k=Y){
 dot(x,y,r+3,I);dot(x,y,r,k);dot(x,y,r-5,I);dot(x,y,r-8,'#694150')
 for(let j=0;j<4;j++)star(x+C(j*1.571+t)*r,y+S(j*1.571+t)*r,3.5,W)
}
// Small cel details live in the same palette as the travelling keepsakes.
function leaf(x,y,t,k='#a7ce52'){
 at(x,y,1,()=>{
  block(-7,-2,14,5,'#513752');block(-5,-5,9,11,'#513752')
  block(-6,-2,11,3,k);block(-4,-4,6,8,k);block(-4,-2,7,2,'#fff1ae')
  block(-8,2,3,3,'#76364e')
 },.54*S(t)+.3)
}
function seabirds(t,y,n=3){
 for(let i=0;i<n;i++){
  let x=566-(t*(19+i*2)+53*i)%655,v=y+8*S(t*.8+.54*i)+i%2*12,h=5+5*C(t*6+i)
  for(let s of [-1,1]){
   stick(x,v,x+8*s,v-h,'#58426b',4);stick(x,v-2,x+8*s,v-h-2,W,2)
   block(x+9*s-2,v-h-1,5,2,W)
  }
 }
}
function blossom(x,y,k=W){
 for(let i=0;i<4;i++)block(x-2+4*S(i*1.571),y-2+4*C(i*1.571),5,5,k)
 block(x-1,y-1,4,4,Y)
}
function streamers(x1,x2,y,drop,t,n=12){
 let x=x1,v=y
 for(let i=0;i<n;i++){
  const u=mix(x1,x2,(i+1)/n),b=y+drop*S((i+1)*PI/n)
  line(x,v,u,b,I,3);line(x,v-1,u,b-1,W,1)
  let k=[R,'#f4ab41',M,W,'#d098ed'][i%5]
  const a=(x+u)*.5,c=(v+b)*.5
  for(let j=0;j<5;j++){
   let h=10-j*2,w=S(i*.8+t*3)*j
   block(a-h+w,c+j*4,h*2,4,k)
   if(j===1)block(a-h+w,c+j*4,h*2,2,'#fff9')
  }
  x=u;v=b
 }
}
function stand(y,t,dense=0){
 block(0,y-13,600,27,'#322449')
 for(let i=0;i<30;i++){
  let x=8+i*20,v=y-14-3*C(7*t+i*4.7)-[0,4,7,4,2][i%5],k=[R,Y,B,'#da96bf',M,O,'#aca6fd'][i%7]
  block(x-8,v+4,16,18,I);block(x-6,v+6,12,9,k)
  block(x-6,v-5,12,13,I);block(x-4,v-3,8,9,['#e48d64','#ffcb9d','#be725c'][i%3])
  block(x-6,v-5,12,4,k)
  if((i+dense)%4===0){block(x+7,v-1,4,10,k);block(x+7,v-4,4,5,W)}
 }
 block(0,y,600,11,I);block(0,y+1,600,4,'#c58759');block(0,y+2,600,2,W)
 for(let j=0;j<11;j++)block(57*j,y+4,5,8,'#6e4559')
}
function turf(y,h,t){
 for(let j=0;j<54;j++){
  let x=193*j%603,v=y+j*47%h
  block(x,v,5,2,'#15373d4a');block(x+2,v-3,2,4,'#e9ffa752')
  if(j%6===0)block(x+4+S(t+j),v-4,3,4,'#ffe67b8a')
 }
}
function waterlight(y,t){
 // Broken, peach-coloured reflections taper toward the horizon.
 for(let j=0;j<15;j++){
  let w=15+2*j+8*S(3*t+j*1.71),x=298+(13+j)*S(2*t+j*4.35),v=y+7+j*7
  block(x-w,v,2*w,5,'#ffb77539');block(x-w*.45,v+1,.8*w,2,'#ffdfa893')
  if(j%3===0)block(x+w*.85,v+3,w*.48,3,'#f9eedb82')
 }
}
function pool(y,t,k='#338fc2'){
 rect(0,y,600,365-y,grad(y,365,k,'#1e5589'))
 for(let i=0;i<8;i++){
  const v=y+(360-y)*i/8
  block(0,v,600,6,i%2?'#172d5f16':'#cfe8ed12')
 }
 for(let j=0;j<9;j++){
  const x=j*75,w=19+12*C(1.8*t+j)
  block(x-w,y+4,w*2,4,'#99fff788')
 }
 block(0,y,600,4,M)
 for(let i=0;i<31;i++){
  const a=(i*177+24*t) % 670-50,b=y+7+((i*67) % (355-y))
  block(a,b,25+14*S(i+t),2+i%2,i%3?'#9bf9ff80':'#ffffdbcc')
  if(i%5===0)block(a-8,b+5,12,2,W)
 }
}
function splash(x,y,t){
 if(t<0||t>.68)return
 for(let j=-4;j<=4;j++){
  const h=y-(127+44*C(j*3))*t+275*t*t
  if(h<y+4)block(x+22*j*t,h,6,4,A(j)%2?W:M)
 }
 const w=13+58*t;oval(x,y+1,w,5,W);oval(x,y+1,w-5,3,T)
}
function grass(y,t){
 rect(0,y,600,360-y,grad(y,360,'#91ba54','#397058'))
 for(let i=0;i<67;i++){
  let x=i*9,v=y-4+3*S(i*8.7)
  block(x,v,9,13,i%3?'#86b04f':'#abc65c')
  block(x+3+S(t+i),v-3,3,8,i%3?'#dafa88':'#689147')
 }
 for(let i=0;i<13;i++){
  let x=(i*211)%600,v=y+16+(i*29%(330-y))
  block(x-30,v,53,6,'#23614747');block(x-12,v-3,64,3,'#89c95880')
 }
 for(let x of [5,16,29,541,565,579,587]){
  let v=339+13*S(1.7*x)
  block(x,v,3,360-v,'#254743')
  leaf(x+5,v+8,t*.4)
  blossom(x,v,x%2?'#ffada1':W)
 }
 for(let i=0;i<40;i++){
  let x=i*193%610,v=y+7+i*31%(354-y)
  block(x,v,7,3,'#21574c77');block(x+4+S(t+i),v-4,3,5,'#c2e67b')
  if(i%9===0){dot(x,v-6,4,W);block(x-1,v-7,3,3,Y)}
 }
}
function trace(f,m=0,n=1,k=W,step=.04){
 for(let a=m;a<n+.001;a+=step){
  const [x,y]=f(a);block(x-3,y-3,6,6,I);block(x-2,y-2,4,4,k)
 }
}
function game(details,total,make){
 const art=details.art.split('/'),stamp=games.length
 registerNew({...details,art,group:0,build(api){
  let score=0,misses=0,progress='',mark=null,time=0,won=false
  const kit={get n(){return score},get misses(){return misses},get t(){return time},easy:api.easy,
   tell(s){if(s!==progress){progress=s;api.say(score+' / '+total+'  ·  '+s)}},
   sound:(note=59)=>api.tone(note,.14,0),
   ok(x,y,s='Lovely!'){
    if(score>=total)return
    score++
    const note=[62,64,67,69,71,74,76,79][lo(score-1,7)]
    api.fx(x,y,M);api.tone(note,.19,0);api.tone(note+7,.16,.09)
    progress='';this.tell(s||'Steady feet');mark=s?{x,y,s,good:true,age:0}:null
   },
   bad(x,y,s){
    misses++;api.fx(x,y,R);api.tone(49,.19,0);api.tone(46,.14,.075);this.tell(s);mark={x,y,s,good:false,age:0}
   }
  }
  const body=make(kit)
  const input=name=>(x,y)=>{if(score<total)body[name]?.(x,y)}
  return {tap:input('tap'),move:input('move'),up:input('up'),draw(t,dt){
   time=t
   const end=score>=total
   body.draw(t,end?0:dt)
   const w=clamp(total*10,62,75)
   rect(11,10,w+58,40,I,10);rect(15,14,w+50,31,'#51375b',8)
   block(18,14,w+44,2,'#865379')
   for(let a of [15,w+61]){block(a,22,4,14,'#a46966');block(a,23,4,4,Y)}
   pixelCharm(api.look?.badge||badgeSymbol(stamp),36,29,30,t)
   text(score+' / '+total,55+w/2,30,20,W)
   for(let j=0;j<total;j++)block(55+j*w/total,44,w/total-2,4,j<score?Y:'#896888')
   if(mark){
    const {s,x,y,good,age}=mark,b=hi(88,s.length*10.8+24)
    badge(s,clamp(x,b*.5+5,595-b*.5),clamp(y-39-age*30,69,325),b,good?G:'#943c54',W,18)
    if(dt){mark.age+=dt;if(score>=total&&!won&&mark.age>.51){won=true;api.win()}if(mark.age>.84)mark=null}
   }
  }}
 }})
}

// 106 · The horizontal impulse fades until the pebble kisses its own reflection.
game({
 title:'One more ripple',venue:62,icon:'🪨',tags:'stone skipping pebble rocks riverbank pond ripples',
 clues:'skipping rocks|skipping stones|skipped stones|skipped rocks|stone skipping|rock skipping|skimmed stones|skimming stones|flat pebble|skipping pebbles',
 example:'You sorted the flat stones by size along the dock while I rolled up my sleeves. My first pebble skipped once. You insisted the little wobble at the end counted as two.',
 story:'There are seven sleeping ripples between our dock and the reeds.',ending:'Even the last reed felt that one.',
 goal:'Tap to throw. Tap again each time the next ripple glows. Make seven skips across any number of throws.',
 demo:[[.45,158,167],[1.52,204,237],[2.51,307,237]],
 art:'....wwwii.../..wwinnnna../.winnaaavvl./innaaavvlllk/aaavvvlllllk/.vllllllkkk./....kkk...../............/..sstmmmmts./mm........mt/.ttmmMMmmtt./....sssss...'
},7,q=>{
 let index=0,u=0,phase=0,bounced=false,sprayAge=1,sprayX=0
 const sx=()=>96+index*109,duration=()=>q.easy?1.38:1.15-index*.07
 const cue=()=>1-(q.easy?.38:.28+lo(q.misses,3)*.035)
 function toss(){u=0;phase=1;bounced=false;q.sound(54)}
 return {tap(){
  if(!phase){index=0;toss();q.tell('Tap when the ring glows');return}
  if(phase!==1||bounced)return
  if(u<cue()){
   if(u>.22){phase=3;q.bad(sx()+109*u,150,'Too early')}
   return
  }
  bounced=true
 },draw(t,dt){
  if(dt&&phase){
   u+=dt/duration()
   if((phase===1||phase===3)&&u>=(bounced?1:1.09)){
    sprayAge=0;sprayX=sx()+109
    if(phase===1&&bounced){
     q.ok(sprayX,238,['Plink!','Two!','Ripple!','Across!'][index]);index++
     if(index<4&&q.n<7)toss();else{phase=2;u=0}
    }else{if(phase===1)q.bad(sprayX,239,'A bit late');phase=2;u=0}
   }else if(phase===2&&u>.8){phase=0;index=0;u=0}
  }
  sprayAge+=dt;pool(214,t,'#4387b6');waterlight(214,t)
  for(let j=0;j<6;j++){
   let a=440+j*25+5*S(j+t),b=312+12*S(j*4+t)
   oval(a,b+3,13,4,'#0e4962');oval(a,b,14,5,'#48a982');block(a-9,b-4,15,2,'#93d87c')
   if(j%3===0)blossom(a,b-5,'#ffa4bc')
  }
  for(let i=0;i<4;i++)leaf((111*i+t*13)%591,273+22*S(6*i+t),t+i,i%2?'#d44736':O)
  for(let i=0;i<6;i++){let x=564+i*7,y=255-40*C(i*4);stick(x,307,x+4*S(t+i),y,'#49805c',4);oval(x+4*S(t+i),y,5,12,'#993f32');block(x-2,y-10,3,7,O)}
  for(let i=0;i<4;i++){let x=205+109*i,r=28+3*S(t*4+i),hot=phase===1&&index===i&&u>=cue()
   oval(x,241,r+3,10,I);oval(x,240,r,8,hot?M:index===i&&phase?Y:W);oval(x,240,r-6,4,T)
   if(hot)glints(x,231,t)
  }
  for(let a of [12,76]){rect(a,252,14,57,'#68353d');block(a+3,258,4,39,'#b96043')}
  for(let i=0;i<4;i++){block(i*27,238,26,22,'#643347');block(i*27,238,26,10,'#df9451');block(i*27+3,240,13,2,W)}
  for(let i=0;i<3;i++){
   const x=i*27+21
   block(x,241,3,3,I);block(x-13,250,11,2,'#933646')
   block(x-12,254,17,2,'#cc643e')
  }
  for(let i=0;i<5;i++){block(74,273+5*i,18,4,I);block(77,273+5*i,14,3,i%2?O:W)}
  oval(83,311,17,3,'#1c477b');block(68,309,13,2,'#90cadc')
  pilot(51,239,1.63,phase===1?'throw':'idle')
  splash(sprayX,239,sprayAge)
  if(phase!==2){
   const path=a=>[sx()+109*a,236-37*(1-a)*(index?0:1)-4*(76-10*index)*a*(1-a)]
   trace(path,u,1,bounced?M:W,.12)
   const [x,y]=path(lo(1,u));oval(x,241,12,3,'#12335291')
   at(x,y,1,()=>{oval(0,0,14,7,I);oval(0,-1,12,5,'#9088ae');block(-7,-5,10,3,W)},S(18*t)*.26)
  }
  badge(!phase?'Tap to throw':phase===2?'New stone':phase===3?'Wait for the glow':bounced?'Ready!':u>=cue()?'Tap now':'Watch the ripple',331,312,208,bounced||u>=cue()&&phase===1?G:I)
 }}
})

// 107 · A travelling board and the short flight time of each brass dart.
game({
 title:'Five brass darts',venue:35,icon:'🎯',tags:'darts pub bullseye dartboard bar game',
 clues:'dart board|dartboard|darts|dart night|bullseye|bulls eye|played darts|threw darts',
 example:'I thought you were teaching me darts until you handed me the chalk and asked what the numbers meant. We spent the next hour trying to hit them in order.',
 story:'Someone has wound up the old clockwork dartboard.',ending:'The brass hands finally point to five.',
 goal:'Drag the sight above your finger. Aim just ahead of the gold number and release. Hit one through five.',
 demo:[[.52,317,281,388,157,.58],[2.16,201,240,344,283,.53]],
 art:'..........rrRR/.........rhhR./.........rR.../.......wyyRRR./......wyo..RR./.....wyo....../....wyo......./...wyo......../..wyo........./.sv.........../j.............'
},5,q=>{
 let aim=null,flight=null,cool=0,angle=-1.35
 const pin=(i,a=angle)=>[319+C(a+1.257*i)*91,181+S(a+1.257*i)*91]
 const rad=()=>q.easy?42:34
 function set(x,y){aim=[clamp(x,137,510),clamp(y-42,43,308)]}
 function dart(x,y,r){at(x,y,r,()=>{stick(0,0,31,-27,I,7);stick(1,-1,28,-25,Y,3);block(16,-36,16,15,I);block(21,-31,16,15,I);block(18,-34,11,12,R);block(24,-28,11,10,'#c32754');stick(18,-17,35,-34,Y,3);block(22,-33,4,5,W)})}
 return {tap(x,y){if(!flight&&!cool)set(x,y)},move(x,y){if(aim)set(x,y)},up(x,y){
  if(!aim)return;set(x,y);flight=[...aim,0];aim=null;q.sound(57)
 },draw(t,dt){
  if(dt){
   angle+=dt*(q.easy?.34:.43+.065*q.n);cool=hi(0,cool-dt)
   if(flight){
    flight[2]+=dt
    if(flight[2]>=.26){
     let [x,y]=flight,[u,v]=pin(q.n)
     if(H(x-u,y-v)<rad()){q.ok(u,v,'On target');cool=.38}
     else{q.bad(x,y,'Aim ahead');cool=.18}
     flight=null
    }
   }
  }
  for(let j=0;j<12;j++){const a=j*PI/6+angle;dot(319+136*C(a),181+136*S(a),17,I);dot(319+136*C(a),181+136*S(a),12,O)}
  ;[I,'#b86742',Y,'#53283b','#833f46','#341d39','#bb5947'].forEach((k,j)=>dot(319,181,[146,142,136,132,125,59,45][j],k))
  // Painted sectors and an enamel chapter ring spin together.
  for(let j=0;j<20;j++){
   const a=angle+j*PI/10+PI/20,v=a+PI/10
   if(j%2===0)poly('#543345',319+53*C(a),181+53*S(a),319+53*C(v),181+53*S(v),319+123*C(v),181+123*S(v),319+123*C(a),181+123*S(a))
   stick(319+52*C(a),181+52*S(a),319+119*C(a),181+119*S(a),'#efa87064',2)
   block(316+130*C(a),178+130*S(a),6,6,j%5?W:Y)
  }
  for(let j=0;j<10;j++){let a=j*PI/5+angle;block(316+52*C(a),178+52*S(a),6,6,O)}
  for(let i=0;i<5;i++){
   let [x,y]=pin(i),k=i===q.n?Y:i<q.n?M:W
   if(i===q.n){glow(x,y,62,Y);glints(x,y,t,1.75)}
   dot(x,y,rad()+3,I);dot(x,y,rad(),k);dot(x,y,rad()-5,i===q.n?'#9b471e':i<q.n?G:P)
   text(i+1,x,y,30,k)
   if(i<q.n)dart(x,y,1.35)
  }
  bead(319,181,32,Y);text(lo(q.n+1,5),319,181,36,I)
  rect(11,277,145,17,I,5);block(13,280,141,7,'#ae5a3e');block(13,280,141,2,'#edb765')
  block(22,293,14,54,'#703447');block(125,293,14,54,'#703447')
  pilot(72,286,2.05,flight?'throw':'idle')
  if(aim){
   let [x,y]=aim;target(x,y,t,17,M)
   line(x-22,y,x+22,y,W,2);line(x,y-22,x,y+22,W,2)
   trace(v=>[98+(x-98)*v,mix(251,y,v)-86*v*(1-v)],0,.91,W,.08)
  }else if(flight){
   let [x,y,d]=flight,v=d/.26;dart(98+(x-98)*v,mix(251,y,v)-86*v*(1-v),2-v)
  }else dart(100,249,1.34)
  badge(aim?'Release':'Drag',79,325,aim?115:90,aim?G:I)
 }}
})

// 108 · Read the free corner and send a forehand or a backhand.
game({
 title:'Kitchen table spin',venue:33,icon:'🏓',tags:'ping pong table tennis paddle backhand spin basement',
 clues:'ping pong|pingpong|table tennis|tabletennis|ping pong table|ping pong ball|table tennis club|ping pong paddle',
 example:'We stretched a scarf between two cans to make a ping pong net. You kept bouncing the ball off the pepper shaker and calling it a trick shot.',
 story:'The pepper shaker has claimed one side of the table.',ending:'Five clean winners and not a grain of pepper spilled.',
 goal:'Tap to serve. As the ball bounces near you, swipe left or right toward the gold corner. Win five points.',
 demo:[[.45,307,252],[1.57,239,275,117,242,.28],[2.86,326,274]],
 art:'...hhrrR...ww./..hpprrrR..*i./.hr*rrrrRR..../hrrrrrrrRR..../hrrrrrrRRR..../rrrrrrRRRR..../rrrrrRRRRR..../RrrRRRRRR...../.RRRRRyy....../..RRR..zdo..../........zdo.../.........zdo../..........zb..'
},5,q=>{
 let u=0,phase=0,press=null,side=0,answer=0,spin=0,attempt=0
 const lanes=[-1,1,1,-1,1,-1,-1],speed=()=>q.easy?.61:.74+.026*q.n
 function start(){phase=1;u=0;attempt++;side=lanes[(attempt-1)%7];spin=lanes[(attempt+2)%7];q.sound(60);q.tell('Swipe toward the gold corner on the bounce')}
 const bounce=()=>u>(q.easy?.58:.73)&&u<(q.easy?1.45:1.31)
 function fail(s){phase=3;u=0;press=null;q.bad(300,260,s)}
 function swipe(x){
  if(press===null||phase!==1||A(x-press)<(q.easy?22:32))return
  answer=Math.sign(x-press);press=null
  if(!bounce())return fail('Wait for bounce')
  phase=2;u=0;q.sound(74)
 }
 function bat(x,y,s,rot,k){at(x,y,s,()=>{rect(-9,8,18,46,I,6);rect(-5,15,10,36,O);oval(0,0,24,29,I);oval(0,-2,21,25,k);block(-12,-17,14,5,'#fff7')},rot)}
 return {tap(x){if(!phase)start();else if(phase===1)press=x},move(x){swipe(x)},up(x){swipe(x);press=null},draw(t,dt){
  if(dt&&phase){
   const old=u;u+=dt*(phase===1?speed():1.56)
   if(phase===1){if(old<.84&&u>=.84)q.sound(65);if(u>1.46)fail('Missed it')}
   else if(phase===2&&u>=1){if(answer===side){q.ok(300+side*127,123,'Winner!');phase=3;u=0}else fail('Other corner')}
   else if(phase===3&&u>.95&&q.n<5)start()
  }
  for(let x of [68,507]){block(x,282,24,57,I);block(x+3,291,7,45,T);block(x+2,329,19,5,O)}
  block(33,301,534,13,I);block(41,308,516,3,'#6595ae')
  pilot(300,113,1.4,'throw',-1,true)
  poly(I,122,93,478,93,573,307,27,307);poly('#1d7893',127,97,473,97,564,300,36,300)
  poly('#1d556f',94,169,506,169,564,300,36,300)
  for(let j=1;j<8;j++){
   const y=98+j*23,x=128-(y-98)*.43
   block(x,y,600-2*x,2,'#a6cce52b')
  }
  for(let j=1;j<=8;j++){
   const a=j/9;line(125+349*a,97,36+528*a,300,'#68b4c724',4)
  }
  for(let x of [-1,1]){
   stick(300+x*173,98,300+x*261,298,W,4)
   block(296+x*185,226,9,3,'#71c5d4')
  }
  for(let dir of [-1,1]){
   const x=300+127*dir
   if(dir===(side||-1)){rect(x-39,103,78,54,Y,7);star(x,128,15,I);glints(x,127,t,1.2)}
   else{rect(x-19,107,38,47,I,9);rect(x-15,110,30,40,'#ae6452',6);rect(x-12,105,24,9,W);block(x-12,119,24,8,W);block(x-13,130,4,14,'#f6bd8c');block(x+5,129,6,18,'#733c43');for(let a=0;a<3;a++)dot(x-7+7*a,109,2,I)}
  }
  block(297,97,6,204,W);block(77,158,446,22,I);for(let i=0;i<55;i++)block(82+i*8,160,3,17,'#a5ccd5')
  block(77,157,446,5,W);block(77,170,446,2,'#a6d7db');block(76,184,448,6,'#182c4c77')
  for(let x of [77,517]){block(x,151,8,36,I);block(x+2,152,4,23,O)}
  for(let j=1;j<=3;j++){let b=phase===1?u-j*.028:phase===2?1-u+j*.04:0
   if(b>0&&phase===1)block(mix(327,300+spin*84,b)-3,mix(93,248,b)-68*A(S(b*PI)),6,7,'#fffada8c')
  }
  const x0=300+spin*84
  if(phase===1&&bounce()) {oval(x0,255,64,17,M);oval(x0,255,55,13,G)}
  bat(349,88,.76,-.8,B)
  bat(phase===2?x0+answer*75*u:x0+46,257,1.1,phase===2?answer*1.4:-.6,R)
  const p=phase===1?u:phase===2?1-u:0,x=phase===2?mix(x0,300+127*answer,u):mix(327,x0,p)
  const y=phase===2?mix(244,127,u)-322*u*(1-u):phase===1?mix(93,248,u)-68*A(S(u*PI)):93
  if(phase!==3){shadow(x,120+131*p,.85);bead(x,y,13,W)}
  badge(!phase?'Tap to serve':phase===1&&bounce()?side<0?'Swipe left':'Swipe right':phase===2?'Spin!':'Watch the ball',300,327,187,phase===1&&bounce()?G:I)
 }}
})

// 109 · The spring tip shows its actual takeoff point and the line of flight.
game({
 title:'Half past splash',venue:1,icon:'🤿',tags:'diving diving board pool springboard splash high dive',
 clues:'diving board|springboard|high dive|cannonball|diving platform|pool party|belly flop|jumped off the dock|dove into the pool',
 example:'Every time I climbed the diving board you held my glasses up to your face so you could see the pool the way I did. I jumped toward the pink blur of your towel.',
 story:'Three striped floats have drifted under the springboard.',ending:'The dry seats got a little wet after all.',
 goal:'Hold until the dotted arc ends in the float. Release to jump. Tap on the way down to tuck. Make three splashes.',
 demo:[[.49,147,258,147,258,.79],[2.27,411,180]],
 art:'...sw....ww./.ttmm..wtm../.smM...mj.../....ss....../..ssjMMMMss./sssjBjjjmmtm/mmBBjjjjsmmM/MMBjjjjjjtMM/.BBCBBBBBBM./...CCCCCC...'
},3,q=>{
 let phase=0,force=.2,d=0,air=0,tuck=false,wet=1,x=0,trial=0
 const zone=()=>[391,282,509][lo(2,q.n)],span=()=>q.easy?56:43
 const reach=()=>210+345*force,aim=()=>A(reach()-zone())<span()
 function pos(p){return [mix(125,reach(),p),mix(136+30*force,262,p)-(453+130*force)*p*(1-p)]}
 function tuckNow(){
  if(air<.43){q.tell('Wait until you start falling');return}
  if(air<.97){tuck=true;q.sound(75);q.tell('Knees in!')}
 }
 return {tap(){
  if(phase===0){phase=1;d=0;force=0;q.sound(48);q.tell('Release above the stripes')}
  else if(phase===2&&!tuck)tuckNow()
 },up(){
  if(phase!==1)return
  phase=2;air=0;tuck=false;q.sound(63);q.tell('Tap to tuck on the way down')
 },draw(t,dt){
  if(dt){
   wet+=dt
   if(phase===1){d+=dt*(q.easy?.49:.67);force=1-A(d%2-1)}
   if(phase===2){air+=dt*(q.easy?.52:.69)
    if(air>=1){
     x=reach();wet=0;phase=3;trial++
     if(!aim())q.bad(x,257,x>zone()?'A little far':'More spring')
     else if(!tuck)q.bad(x,257,'Tap to tuck')
     else q.ok(x,257,'Cannonball!')
    }
   }else if(phase===3&&wet>.91){phase=0;force=.2}
  }
  pool(235,t,'#38bbc0')
  streamers(0,610,5,19,t,14)
  for(let i=0;i<14;i++){
   block(84+i*37,272+5*S(i+t*3),14,2,'#a6ffeb79')
   block(92+i*37,282+3*C(i+t*3),22,2,'#126ea966')
  }
  for(let j=0;j<14;j++){
   const y=329+2*S(t*3+j*.4)
   rect(42*j-3,y,41,13,I,7);rect(42*j,y+2,36,8,j%3?W:R,5);block(j*42+5,y+2,17,2,W)
  }
  for(let i=0;i<2;i++){
   block(21+52*i,174,11,123,I);block(24+52*i,175,5,120,'#578faa')
   if(!i)for(let j=0;j<6;j++){block(21,182+j*19,62,5,I);block(22,181+j*19,55,3,W)}
  }
  const flex=phase<2?30*force:phase===2?10*S(33*air)*Math.exp(-6*air):0
  rect(-6,162,100,21,I,6);rect(-6,164,95,10,R,6)
  for(let j=0;j<5;j++){let x=8+j*16,v=148+flex*(j/8)**2
   stick(x,v,x+8,163,I,5);stick(x+8,163,x+16,v,I,5)
   stick(x,v,x+8,162,'#86cfd5',2);stick(x+8,162,x+16,v,'#86cfd5',2)
  }
  for(let j=0;j<17;j++){
   let x=j*9,y=137+flex*(j/16)**2
   block(x,y,10,14,I);block(x,y,10,9,j%3?M:W)
  }
  const a=zone(),w=span(),y=265+3*S(t*3)
  oval(a,y,w+15,21,I);oval(a,y,w+12,18,aim()?M:O);oval(a,y,w,10,T)
  for(let s of [-1,1])block(a+s*(w+5)-4,y-8,9,17,W)
  if(phase<2){
   trace(pos,0,1,aim()?M:Y,.05)
   let r=reach();stick(r-7,235,r,243,W,4);stick(r,243,r+7,235,W,4)
   pilot(121,pos(0)[1],1.26,'idle')
  }else if(phase===2){
   let [x,y]=pos(air)
   at(x,y-26,1,()=>pilot(0,26,tuck?.95:1.22,tuck?'jump':'throw'),tuck?.58:-.16+air*.16)
  }
  if(wet<.7){splash(x,264,wet);splash(x-15,268,wet*.8);splash(x+14,263,wet)}
  badge(['Hold to spring',aim()?'Release!':'Line up the arc',tuck?'Tucked in':air>=.43?'Tap to tuck':'Ready…','Splash!'][phase],339,304,222,(phase===1&&aim())||(phase===2&&air>=.43)?G:I)
 }}
})

// 110 · A continuous carve with visible spray drifting through a ribbon of surf.
game({
 title:'Past the break',venue:39,icon:'🏄',tags:'surfing surfer waves surfboard sea beach wave board',
 clues:'surfing|surfed|surfboard|surf lesson|surfer|surf camp|caught a wave|caught my first wave|boogie board|riding waves|bodyboarding',
 example:'On the morning I caught my first wave you were already halfway back to the car. I saw you drop both sandals and run straight into the surf with your jeans on.',
 story:'A string of little suns is caught in the swell.',ending:'Seven little suns dry on the edge of the board.',
 goal:'Hold to carve up the wave. Let go to slide down. Ride through seven suns in all.',
 demo:[[.5,140,207,140,197,.55],[1.66,176,220,176,220,.68],[2.86,182,232,182,232,.45]],
 art:'.........wi../.......wizz../.....wwzzzo../....wwzzzr.../...wwzzrrr.../..wzzrrro...w/.wzzzzro..wms/yzzzo...ssmmB/zz...ssmmMBB./o..ssmmMBB.../..mmMMBB.....'
},7,q=>{
 let y=213,vy=0,held=false,go=false,offset=0,i=0,mark=0,trail=[]
 const levels=[171,236,126,207,141,222,157,181,159,217]
 const speed=()=>q.easy?109:135+q.n*4
 function water(t,x,back){return 94+back*37+11*S(t*3+x*.021)+9*C(t*2+x*.034)+hi(0,145-x)*-.24}
 return {tap(){held=go=true;q.tell('Hold to rise, release to drop')},up(){held=false},draw(t,dt){
  if(dt&&go){
   offset+=dt*speed()
   vy+=((held?-123:112)-vy)*lo(1,dt*7)
   y=clamp(y+vy*dt,94,288)
   if(y===94&&vy<0||y===288&&vy>0)vy=0
   trail.unshift(y);if(trail.length>31)trail.pop()
   let targetY=levels[i%10]
   if(!mark&&H(213-offset,targetY-y)<(q.easy?54:39)){q.ok(158,targetY,'Sunshine');mark=1}
   if(offset>267){
    if(!mark)q.bad(119,targetY,targetY<y?'Higher':'Lower')
    i++;mark=0;offset-=195
   }
  }
  seabirds(t,52)
  for(let j=0;j<3;j++){
   for(let x=0;x<602;x+=9){
    let v=water(t,x,j)
    block(x,v,9,365-v,['#4294c8c8','#167ea9da','#165999da'][j]);block(x,v,9,4,j?M:W)
    if((x/9+j*3)%5===0)block(x,v+10,13,3,'#91ddfbab')
   }
  }
  // Foam breaks into little hooked curls as the board cuts up the face.
  for(let j=0;j<44;j++){
   const x=640-(j*43+t*68)%688,y=124+j*63%208+9*S(x*.016+t*3),r=8+5*S(j+t)
   block(x-r,y,2*r,4,'#37a5bf88');block(x+1,y+3,r,3,'#1667ab77')
  }
  for(let i=0;i<4;i++){
   const x=29+i*8,Cy=107+37*i+10*S(t*2+.72*i)
   for(let j=0;j<32;j++){
    let a=PI+.052*j,r=59-i*7-j*.34,px=x+r*C(a),h=Cy+r*S(a)
    block(px,h,22,19,'#168fc2')
    block(px,h-4,17,8,'#68d8df')
    block(px,h-6,9,5,W)
   }
   for(let j=0;j<7;j++){
    const p=(j*.165+t*.98)%1
    block(x+53*p,Cy-51+5*i+29*p*p-10*S(p*PI),7-p*3,7-p*3,W)
   }
  }
  for(let j=0;j<36;j++)block(605-((j*127+offset+20*t)%656),102+j*47%204,28,3,'#a7f8fa85')
  for(let j=0;j<3;j++){
   const x=371+195*j-offset,v=levels[(i+j)%10]
   if(x>633||(!j&&mark))continue
   glow(x,v,39,Y)
   for(let a=0;a<8;a++){let f=a*PI/4+t*.48;block(x+C(f)*23-3,v+S(f)*23-3,7,7,W)}
   bead(x,v,17,Y);dot(x-5,v-2,2.3,I);dot(x+5,v-2,2.3,I);block(x-3,v+6,6,2,O)
  }
  for(let j=0;j<25;j++){
   let x=121-5*j,v=(trail[j]||y)+7+S(t*8+j)*3
   block(x,v-1,9,5,M);block(x,v-4,7,4,W);if(j%2===0)block(x,v-10-23*A(S(t*4+j)),5,5,W)
  }
  at(158,y,1,()=>{
   shadow(0,5,2.6)
   rect(-57,-6,111,14,I,10);rect(-53,-4,102,8,Y,7);rect(-49,-4,25,8,R)
   stick(48,0,65,-10,I,11);stick(47,-2,65,-12,Y,7)
   for(let i=-1;i<2;i++)block(31+6*i,-4,3,8,R)
   pilot(-6,-5,1.1,'throw')
  },vy*.0025+.035*S(5*t))
  badge(!go?'Hold to surf':held?'Carving up':'Sliding down',313,327,194,held?G:I)
 }}
})

// 111 · Rotate and stretch an ellipse, then catch the boomerang at its starting point.
game({
 title:'Back to your hand',venue:5,icon:'🪃',tags:'boomerang throw catch park playing lawn',
 clues:'boomerang|boomerangs|threw a boomerang|played catch|playing catch|boomerang throw',
 example:'I painted one wing of our boomerang yellow so it would be easy to find. You painted the other one green and wondered why we kept losing it in the grass.',
 story:'Three sleepy bells are hanging out of reach.',ending:'The last little chime follows the boomerang home.',
 goal:'Drag the loop through a bell and release to throw. Tap when the glove glows to catch it. Ring and catch three times.',
 demo:[[.43,238,180,419,121,.64],[2.86,94,246]],
 art:'..wzy......../.wzoo......ww/wzzoo.....wzz/zzorr.....zzr/.zorr....zyro/.zorr...wyyro/..zorr.zyyro./...zooyyroo../....zorrro.../.....RRo.....'
},3,q=>{
 let aim=[374,139],u=0,state=0,hit=false,caught=false,wait=0
 const bell=()=>[[419,121],[298,91],[497,192]][lo(2,q.n)]
 function arc(r){
  const a=r*2*PI,v=(1-C(a))/2
  return [104+(aim[0]-104)*v-32*S(a),231+(aim[1]-231)*v-74*S(a)]
 }
 function near(){let [x,y]=bell();for(let i=0;i<65;i++){let [u,v]=arc(i/64);if(H(x-u,y-v)<31)return true}return false}
 function set(x,y){aim=[clamp(x,248,539),clamp(y,86,239)]}
 function wood(x,y,a){
  at(x,y,1,()=>{for(let dir of [-1,1]){
   stick(0,7,dir*23,-14,I,13);stick(0,6,dir*23,-15,dir<0?M:Y,8)
   stick(dir*9,-5,dir*5,-1,R,8);block(dir*22-3,-18,6,5,W)
  }},a)
 }
 function reset(ok,msg){state=3;wait=.68;if(ok)q.ok(115,230,msg);else q.bad(142,230,msg)}
 return {tap(x,y){
  if(state===2){
   if(u>(q.easy?.69:.78)&&hit)caught=true
   else if(u>.52)reset(false,hit?'Wait a bit':'Missed bell')
  }else if(!state){state=1;set(x,y);q.tell('Line up the dotted loop with the bell')}
 },move(x,y){if(state===1)set(x,y)},up(x,y){if(state===1){set(x,y);state=2;hit=caught=false;u=0;q.sound(64);q.tell('Tap to catch when the glove glows')}},
 draw(t,dt){
  if(dt&&state===2){
   u+=dt*(q.easy?.423:.512+.039*q.n)
   const [x,y]=arc(u),[a,b]=bell()
   if(!hit&&H(x-a,y-b)<(q.easy?40:33)){hit=true;q.sound(79);q.sound(83)}
   if(u>1)reset(hit&&caught,hit?caught?'Got it!':'Catch on green':'Missed bell')
  }
  if(dt&&state===3&&(wait-=dt)<=0){state=0;hit=false}
  const [x,y]=bell(),lit=state===2?hit:near(),ready=state===2&&u>(q.easy?.69:.78)
  grass(277,t)
  for(let i=0;i<7;i++){
   let a=(57+91*i+t*17)%650-20,b=(i*41+t*12)%259
   leaf(a,b+9*S(i+t),i+t,i%2?'#f3a458':'#fcca72')
  }
  for(let x of [13,31,477,505,528,564]){
   const a=13+8*S(.39*x)
   stick(x,278,x+a*.35,253-a,'#45723f',3)
   blossom(x+a*.35,253-a,x%3?Y:W)
  }
  stick(x,0,x,y-15,I,4);stick(x,0,x,y-16,Y,2)
  for(let m=0;m<5;m++)block(x-2,4+m*16,5,4,O)
  for(let m of [-1,1]){
   rect(x-6+11*m,y-36,14,11,'#922e43',3)
   block(x-5+11*m,y-37,9,7,R)
   stick(x,y-35,x+14*m,y-19,R,5)
  }
  bead(x,y-31,4,Y)
  if(lit)glow(x,y,55,M)
  at(x,y,1,()=>{bead(0,21,7,O);rect(-18,-22,36,41,I,16);rect(-15,-19,30,36,lit?M:Y,12);block(-9,-13,5,15,W);rect(-23,11,46,12,I,5);block(-20,14,40,5,O)},hit?S(19*t)*.32:S(t)*.06)
  if(state<2){
   trace(arc,0,1,lit?M:W,.024)
   const [x,y]=arc((t*.47)%1)
   star(x,y,6,Y)
  }
  if(state===2)trace(arc,hi(0,u-.15),u,Y,.019)
  shadow(75,279,1.6);pilot(75,278,1.58,state===2?'throw':'idle')
  if(ready){glow(104,231,54,M);glints(104,231,t,1.2)}
  bead(109,232,13,ready?M:O)
  if(state===2){const [px,py]=arc(u);wood(px,py,u*33)}
  else wood(122,219,-.71)
  badge(state===2?(ready?'Catch!':hit?'Coming back':'Watch the bell'):lit&&state===1?'Release to throw':'Drag the loop',323,318,217,lit||ready?G:I)
 }}
})

// 112 · Each gap between the fielders buys a different length of time to run.
game({
 title:'Run for two',venue:17,icon:'🏏',tags:'cricket innings wicket bat runs batsman boundary bowler',
 clues:'cricket|cricket match|wicket|cricket bat|playing cricket|gully cricket|playing cricket together|test match|bowled me|six runs|cricket pitch',
 example:'The cricket pitch was our driveway and the stumps were three bottles of lemonade. I yelled for a second run and we both ended up at the same end, holding hands around the bat.',
 story:'The last over needs six runs from the two of us.',ending:'Six runs later, the lemonade is still standing.',
 goal:'Tap a mint gap between fielders. Hold Run at the far end until you cross. Score six runs in total.',
 demo:[[.51,328,148],[.85,447,322,446,322,1.01],[1.98,159,327,151,325,1.02]],
 art:'..........ww./.........wyz./........wyz../.......wyz.../......wyyz.../.....wyyz..../.hr.wyyz...../rwrRyyz....../rrRRyz......./.RRzb......../..bc........./.bb........../bc...........'
},6,q=>{
 let play=false,run=0,across=0,time=0,limit=0,ballX=0,out=0,turn=0,runs=0
 const field=t=>[124+55*S(1.61*t),329+115*S(1.33*t+1.7),485+47*S(2.44*t)]
 const length=()=>q.easy?.79:.95
 const howFar=(x,t)=>lo(...field(t).map(u=>A(u-x)))
 const left=()=>limit-time
 const runButton=()=>across?154:446
 function hit(x){
  ballX=clamp(x,63,544)
  const gap=howFar(ballX,q.t)
  limit=(gap>91?3.35:gap>52?2.51:gap>31?1.65:.74)+(q.easy?.4:0)
  q.tell(gap>52?'Good gap! Hold Run':'A nearby fielder. Mind the throw')
  play=true;time=0;run=0;runs=0;turn=q.t;q.sound(64)
 }
 function stumps(x){
  for(let j=-1;j<=1;j++){
   let u=x+j*12
   block(u-4,225,8,45,I);block(u-6,238,12,32,I)
   block(u-2,227,4,24,W);block(u-4,240,8,27,'#8fbc53');block(u-3,241,2,24,'#eaf58f')
   block(u-4,248,8,11,Y);block(u-2,251,4,5,W);block(u-4,225,8,4,R)
  }
  block(x-16,221,32,4,W)
 }
 return {tap(x,y){
  if(out>0)return
  if(!play){
   if(y<108||y>187||x<42||x>570){q.tell('First tap the mint strip between fielders');return}
   hit(x);return
  }
  if(run)return
  if(A(x-runButton())>116||y<284){q.tell('Hold Run at the '+(across?'left':'right')+' end');return}
  if(left()>.03){run=.0001;q.sound(57)}
 },up(){
  // A short press calls the runners back. They can coast across the final stretch.
  if(play&&run>0&&run<(q.easy?.54:.76)){
   run=-run;q.tell('Keep holding Run until you cross');q.sound(49)
  }
 },draw(t,dt){
  if(dt)out=hi(0,out-dt)
  if(play&&dt){
   time+=dt
   if(run<0)run=lo(0,run+dt*2.2)
   else if(run>0){run+=dt/length()
    if(run>=1&&left()>=0){run=0;across=1-across;runs++;q.ok(across?475:123,241,['One run','Two runs','Three!'][lo(2,runs-1)])}
   }
   if(left()<=0){
    if(run>0)q.bad(300,230,'Run out')
    else if(!runs&&limit<1.4)q.bad(ballX,142,'Too close')
    play=false;run=0;out=.65
   }
  }
  rect(0,140,600,220,grad(140,360,'#448054','#24604d'))
  turf(148,205,t)
  for(let j=0;j<16;j++){
   let a=11+38*j,b=306+S(.41*j)*5
   block(a,b,23,2,'#d1eb9bb3')
  }
  // The boundary rope disappears behind the bottle wickets.
  for(let j=0;j<45;j++){
   let x=14*j,b=171+21*((x-300)/300)**2
   block(x,b,14,7,I);block(x,b,14,4,j%3?W:R)
  }
  for(let j=0;j<14;j++){
   let x=j*39+21;block(x,153+(j%2)*4,9,2,'#c5d98a')
  }
  for(let i=0;i<8;i++)block(i*80,140,41,169,'#86d15231')
  for(let y=0;y<8;y++)block(0,142+y*3,600,1,'#c9f1a918')
  for(let x=65;x<560;x+=10){
   const gap=howFar(x,play?turn:t)
   block(x,144,9,9,gap>52?M:gap>31?Y:R)
  }
  for(let x of field(play?turn:t)){
   shadow(x,140,1.15);pilot(x,138,1.07,play?'throw':'idle',-1,true)
   block(x-21,141,43,3,R)
  }
  rect(58,210,484,84,'#815340',13);rect(58,210,484,76,'#ce965b',13)
  for(let j=0;j<26;j++){
   const x=89+j*16,h=213+68*(.5+.48*S(j*6.7))
   block(x,h,10,3,'#b9774a');block(x-2,h+2,18,2,'#ecb673')
  }
  for(let x of [125,475]){block(x-2,211,4,76,W);stumps(x<300?87:513)}
  const u=across?1-A(run):A(run)
  for(let i=0;i<2;i++){
   const x=122+356*(i?1-u:u),y=i?239:272,dir=(across!==i?-1:1)*(run<0?-1:1)
   shadow(x,y);pilot(x,y,1.1,run?'run':'idle',dir,!!i)
   stick(x+11*dir,y-17,x+38*dir,y+1,I,9);stick(x+18*dir,y-13,x+37*dir,y,O,6)
  }
  if(play){
   const v=time/limit,s=1-A(2*v-1),x=mix(v<.5?118:481,ballX,s),y=245-118*s-59*A(S(2*PI*v))
   shadow(x,245-118*s);bead(x,y,11,R);block(x-4,y+1,11,2,W)
   const can=left()>=length(),bar=across?298:44,button=runButton()
   rect(bar,313,258,24,I,7);rect(bar+5,318,248*unit(left()/limit),14,can?M:R,5)
   block(bar+5+248*unit(length()/limit),310,4,30,Y)
   if(can&&!run)glow(button,324,101,M)
   badge(run<0?'Back!':run?'Running…':can?'Hold Run':'Stay put',button,324,183,can&&!run?G:I)
  }else{
   bead(151,268,11,R)
   badge(out?'Next ball':'Tap a mint gap',300,325,211)
  }
 }}
})


// 113 · A soft third shot. The paddle pull controls direction and depth together.
game({
 title:'The kitchen line',venue:6,icon:'🥒',tags:'pickleball kitchen paddle dink doubles pickleball court',
 clues:'pickleball|pickle ball|pickleball game|pickleball court|drop shot|pickleball paddle|the kitchen line|played pickleball',
 example:'We wrote our initials on the pickleball in case it rolled under the fence. It did, and a little boy on the next court announced our names like we were up at Wimbledon.',
 story:'The club has put out four saucers for a soft shot contest.',ending:'The loudest sound on court is our two paddles tapping.',
 goal:'Pull down for distance and sideways to aim the opposite way. Release when the dots meet a saucer. Hit all four.',
 demo:[[.46,262,176,329,263,.72],[2.59,292,171,217,286,.59]],
 art:'...qqgGG..../..qqqgGGG.../.q*qGggGAG../.qqGGgGAAG../.qgggGGAAG../.gGggGAGA.../..GGGAAG.yy./..eyAAA.yyzz/..dz....zooz/.ed......zz./cb..........'
},4,q=>{
 let start=null,power=[-52,78],flight=0,rest=0
 const plates=[[190,131],[428,94],[353,136],[227,88]]
 const base=()=>[300+[-23,22,0,34][lo(3,q.n)],262]
 function shot(){
  const [a,b]=base(),[u,v]=power
  return [clamp(a-1.62*u,90,510),clamp(b-v*1.52,74,206)]
 }
 function point(p){
  const [a,b]=base(),[x,y]=shot()
  return [mix(a,x,p),mix(b-16,y,p)-303*p*(1-p)]
 }
 const plate=()=>plates[lo(q.n,3)]
 const near=()=>H(shot()[0]-plate()[0],(shot()[1]-plate()[1])*1.42)<(q.easy?45:32)
 function aim(x,y){power=[x-start[0],y-start[1]]}
 function pickle(x,y,r){
  bead(x,y,r,'#d8fa73')
  for(let j=0;j<7;j++)dot(x+(j?r*.61*C(j*1.047):0),y+(j?r*.61*S(j*1.047):0),r*.14,G)
 }
 return {tap(x,y){if(!flight&&!rest){start=[x,y];power=[0,0];q.sound(58);q.tell('Pull back until the dots meet the saucer')}},move(x,y){if(start)aim(x,y)},up(x,y){
  if(!start)return;aim(x,y);start=null
  if(power[1]<32){q.bad(300,264,'Pull down');rest=.36;return}
  q.sound(69);flight=.001
 },draw(t,dt){
  if(dt){
   rest=hi(0,rest-dt)
   if(flight&&(flight+=dt*1.04)>=1){
    const [x,y]=shot()
    if(near())q.ok(x,y,'Soft touch')
    else q.bad(x,y,y>166?'Over the net':y>plate()[1]+20?'More depth':y<plate()[1]-20?'Less depth':'Aim sideways')
    rest=.56;flight=0;power=[-52,78]
   }
  }
  rect(64,59,472,237,I,8);rect(69,64,462,226,'#2e7b78',5)
  block(88,77,424,201,W);block(92,81,416,193,'#4483bf')
  for(let i=0;i<2;i++){
   const x=55+484*i
   block(x-7,78,14,208,I);block(x-4,80,8,202,'#6e4851');block(x-3,82,3,198,'#ebac76')
   for(let j=0;j<8;j++){block(x-4,107+22*j,8,2,P);dot(x,99+22*j,2,W)}
  }
  for(let i=0;i<17;i++)block(93+24*i,81,11,193,'#255c9f24')
  for(let j=0;j<67;j++){
   let x=97+j*83%397,y=86+j*27%181
   block(x,y,3,2,'#ebece539')
  }
  block(298,79,4,193,W);block(90,146,420,65,W);block(90,149,420,59,'#228b75')
  for(let i=0;i<4;i++){
   let [x,y]=plates[i]
   if(i<q.n){shadow(x,y+5);pickle(x,y-3,11)}
   if(q.n!==i)continue
   const k=near()?M:Y
   glow(x,y,49,k);oval(x,y,40,24,I);oval(x,y-1,36,21,k);oval(x,y-2,29,15,W);oval(x,y-3,22,11,'#ca7380')
   heart(x,y-4,2.6,k);glints(x,y,t,1.2)
  }
  for(let x=62;x<540;x+=8)block(x,153,3,29,I)
  for(let y=152;y<=181;y+=7)block(61,y,477,2,I)
  for(let i=0;i<60;i++)block(62+8*i,184,4,12,'#05153342')
  block(61,181,477,3,'#263d50')
  block(55,149,490,5,W)
  for(let x of [58,536]){rect(x-5,143,14,46,I,4);block(x-2,147,6,31,Y)}
  const [a,b]=base(),[x,y]=shot()
  oval(a,b+7,47,7,I+'77')
  at(a-16,b,1,()=>{rect(-9,9,17,40,I,4);block(-5,14,9,33,O);rect(-26,-39,52,65,I,16);rect(-22,-35,44,56,'#f8606a',12);block(-19,-31,37,7,'#ffbe8d');heart(0,-8,3,W)
   for(let j=0;j<5;j++)block(-5,25+j*4,11,2,'#7c483f')
   for(let j=0;j<4;j++)block(-20,-22+j*9,4,6,'#ffbc8e')},flight?.59:-.47)
  if(!flight){
   trace(point,0,1,near()?M:W,.042)
   oval(x,y,17,10,I);oval(x,y,13,7,near()?M:Y);oval(x,y,9,5,I)
  }
  if(start){const [x,y]=start;line(x,y,x+power[0],y+power[1],I,9);line(x,y,x+power[0],y+power[1],near()?M:W,4);bead(x,y,8,Y)}
  const [bx,by]=point(flight)
  if(flight)shadow(bx,mix(b,y,flight)+3,.85)
  pickle(bx,by,15-flight*4)
  badge(start?(near()?'Release!':'Pull to aim'):flight?'A little dink':'Drag down to aim',300,326,235,start&&near()?G:I)
 }}
})

// 114 · Specular side-wall geometry in a glass-back squash court.
game({
 title:'Nick the corner',venue:33,icon:'🏸',tags:'squash racquet racket court wall boast sport training',
 clues:'squash|squash court|played squash|squash match|squash tournament|squash racket|squash practice|squash club|playing squash|squash courts|squash lesson|squash team|squash camp|squash training',
 example:'The squash court had no air conditioning, so between games we stood under the hand dryer on its cold setting. You drew the path of a perfect boast on the steamed-up glass.',
 story:'Four bits of tape are still on the front wall after practice.',ending:'Four quiet thuds and a very loud high five.',
 goal:'Slide on the mint wall until the dotted rebound reaches the star. Release to hit. Make four boasts.',
 demo:[[.58,95,154,91,198,.85],[2.84,510,226,516,158,.53]],
 art:'.......ssmm.../......s*mmMm../.....sttMtMmM./....smmMtMtmM./....tmMtMtMmm./....mmMtmMtmM./....mmMMmMmM../....jwmmMMm.../...jjj......../..jjB........./.jjB........../yyB.........../zo............'
},4,q=>{
 let active=false,y=178,travel=0,cool=0,last=0
 const side=()=>q.n%2?1:-1,wall=()=>300+side()*217
 const spot=()=>[354,402,157,227][lo(q.n,3)]
 const start=()=>[313,234,258,371][lo(q.n,3)]
 const limit=()=>q.easy?50:32
 const end=()=>wall()+(start()-wall())*(y-92)/(289-y)
 function path(t){
  const a=(289-y)/197
  return [t<=a?mix(start(),wall(),t/a):mix(wall(),end(),(t-a)/(1-a)),289-197*t]
 }
 function place(v){y=clamp(v,124,237)}
 const good=()=>A(end()-spot())<limit()
 return {tap(x,v){
   if(travel||cool)return
   if((x-300)*side()<=0){q.bad(x,v,'Other wall');return}
   active=true;place(v);q.sound(57);q.tell('Slide until your rebound reaches the star')
  },move(x,v){if(active)place(v)},up(x,v){if(active){place(v);active=false;travel=.0001;q.sound(68)}},
  draw(t,dt){
   if(dt){
    cool=hi(0,cool-dt)
    if(travel){
     const p=(289-y)/197
     if(travel<p&&travel+dt>=p){q.sound(61);last=.35}
     travel+=dt
     if(travel>=1){
      const x=clamp(end(),83,517)
      if(good()){q.ok(x,102,'Great boast!');y=176}
      else q.bad(x,140,(end()-spot())*side()>0?'Slide lower':'Slide higher')
      travel=0;cool=.56
     }
    }
    last=hi(0,last-dt)
   }
   rect(58,52,484,260,I,9);rect(63,56,474,252,'#80465b',8)
   block(82,58,436,34,'#edcad1');block(83,61,434,5,'#ca3648')
   block(83,86,434,5,'#815464')
   const floor=grad(92,300,'#d27946','#ffce87');rect(83,92,434,206,floor)
   for(let i=0;i<18;i++){
    block(84+i*24,92,2,205,'#72384a33')
    for(let j=0;j<3;j++)block(84+i*24,111+((i*41+j*65)%183),24,2,'#71383c40')
   }
   for(let j=0;j<5;j++){
    let x=89+j*89
    block(x,61,59,2,'#ff8e88');block(x,67,2,18,'#dc9e9d')
    for(let i=0;i<7;i++)block(x+4+i*2,95+i*7,48,5,'#fffee31d')
   }
   for(let i=0;i<39;i++){
    let x=105+i*173%382,y=101+i*107%184
    block(x,y,19,2,'#8a38313a');block(x-5,y+2,16,2,'#fffac04d')
   }
   const lines='#bc374b'
   for(let x of [59,520]){
    block(x,62,12,239,'#543051')
    for(let j=0;j<4;j++)block(x+3,108+j*54,5,4,O)
   }
   block(85,196,432,4,lines);block(298,196,4,102,lines)
   for(let dir of [-1,1]){
    let x=300+dir*217,k=dir===side()?M:'#d68d79'
    const l=x+(dir===1?0:-18)
    block(l,57,18,250,k);block(l+5,66,3,223,W)
    for(let j=0;j<7;j++)block(l+7,110+j*23,11,4,I)
    let b=dir>0?445:83
    block(b,253,72,4,lines);block(dir>0?445:151,198,4,59,lines)
   }
   const ok=good(),k=ok?M:Y
   glow(spot(),95,52,k);rect(spot()-limit(),71,limit()*2,35,I,6);rect(spot()-limit()+4,75,limit()*2-8,27,ok?G:P,6)
   star(spot(),90,11,k)
   const X=start()
   shadow(X+41,292,1.14);pilot(X+44,289,1.16,travel?'throw':'idle',-1)
   shadow(X+3,293,.83)
   at(X+4,269,1,()=>{stick(1,1,19,30,I,7);oval(0,0,14,19,I);oval(0,0,11,16,B)
    for(let i=-1;i<=1;i++){block(i*5,-13,2,27,W);block(-9,i*7,18,2,W)}
   },travel?-1:.49)
   if(travel){const [a,b]=path(hi(0,travel-.08));shadow(clamp(a,90,510),b+16,.64)}
   for(let j=0;j<=30;j++){
    const [x,v]=path(j/30)
    if(x>=80&&x<=520){block(x-3,v-3,6,6,I);block(x-2,v-2,4,4,k)}
   }
   if(last>0)glow(wall(),y,55,W)
   target(wall(),y,t,17,M);block(wall()-5,y-2,10,4,W)
   const [x,v]=path(travel)
   bead(clamp(x,80,520),v,9,I);dot(clamp(x,80,520)+3,v,1.65,Y);dot(clamp(x,80,520)-1,v+3,1.65,Y)
   badge(active&&ok?'Release!':travel?'Rebound':side()<0?'Slide on the left wall':'Slide on the right wall',300,334,279,active&&ok?G:I)
  }}
})

// 115 · First-person saves. One glove follows the finger across the crease.
game({
 title:'Last pair of gloves',venue:31,icon:'🏒',tags:'hockey ice goalie slapshot rink puck shinny goal crease',
 clues:'ice hockey|hockey|goaltender|goalie|hockey puck|slap shot|slapshot|pond hockey|hockey game|ice rink hockey|playing hockey',
 example:'You brought two left gloves to the hockey rink. I wore one backward and promised to make every save with the other hand. I still owe you three goals.',
 story:'The pond lights have come on for one last round of shots.',ending:'Six saves, two left gloves and a very surprised goalie.',
 goal:'Touch to start. Slide your glove over the flashing ring and keep it there until the puck arrives. Save six shots.',
 demo:[[.47,282,247,150,133,1.61],[2.3,159,133,473,248,.88]],
 art:'..ww........./..sB........./...js......../...jB......../....sB......./....jB......./.....jB....../wwwww.jB...../CCCBB..sB..../........jB.../........jBwww/.........BBBj'
},6,q=>{
 const marks=[[150,137],[459,227],[309,113],[120,247],[436,129],[295,242],[209,176],[400,181]]
 let glove=[300,260],step=0,u=0,phase=0,save=false
 const mark=()=>marks[step%marks.length]
 const radius=()=>q.easy?75:54
 const move=(x,y)=>{glove=[clamp(x,70,530),clamp(y,89,279)]}
 return {tap(x,y){move(x,y);if(!phase){phase=1;q.sound(56);q.tell('Cover the ring until the save')}},move,draw(t,dt){
  if(dt&&phase){
   if(phase===1){
    let old=u;u+=dt*(q.easy?.52:.66+.056*q.n)
    if(old<.5&&u>=.5)q.sound(55)
    if(u>=1){
     const [a,b]=mark();save=H(glove[0]-a,glove[1]-b)<radius()
     if(save)q.ok(a,b,'Glove save!')
     else q.bad(a,b,'Almost')
     u=0;phase=2
    }
   }else if((u+=dt)>.53){phase=1;step=q.n;u=0}
  }
  rect(0,178,600,182,grad(178,361,'#b4ccec','#e1f4f2'))
  for(let j=0;j<30;j++){
   const x=j*217%611,y=191+j*81%145
   block(x,y,21+14*S(j),3,'#6f8fbd3b');block(x-5,y+3,18,2,'#f6faffaa')
  }
  for(let j=0;j<23;j++){
   let x=(j*183+20*t)%641-20,y=(j*91+17*t)%258
   block(x,y,4,4,W);if(j%5===0){block(x-2,y+1,8,2,W);block(x+1,y-2,2,8,W)}
  }
  for(let j=0;j<11;j++)line(80*j-61,352,80*j+141,242,'#94afce7a',2)
  oval(300,294,216,32,'#89b4de');oval(300,294,198,28,'#b6e7ed')
  for(let x of [56,544]){
   rect(x-11,62,22,241,I,8);block(x-7,67,14,229,'#b32b49');block(x-6,71,5,224,R)
   for(let j=0;j<4;j++)block(x-7,93+j*56,14,7,W)
  }
  rect(45,54,510,22,I,8);block(50,59,500,12,'#d3344c');block(52,60,492,4,'#ff9b83')
  pilot(304,196,1.13,phase===1?'throw':'idle',1,true)
  stick(316,166,346,198,I,9);stick(345,198,306,198,I,10);stick(345,195,308,195,W,4)
  let [x,y]=mark(),[a,b]=glove,inReach=H(a-x,b-y)<radius(),k=inReach?M:Y
  if(phase!==2){
   for(let j=0;j<26;j++){
    let angle=j*PI/13+t*.73,r=radius()*(1.13-.13*u)
    let x1=x+C(angle)*r,y1=y+S(angle)*r
    block(x1-5,y1-5,10,10,I);block(x1-3,y1-3,6,6,k)
   }
   trace(r=>[mix(303,x,r),mix(196,y,r)-37*S(r*PI)],0,1,W,.11)
  }
  const r=phase===2?1:u**1.4,px=mix(302,x,r),py=mix(196,y,r)-37*S(r*PI)
  if(phase!==2||!save){
   oval(px,py,11+16*r,7+11*r,I);oval(px,py-4-r*4,9+15*r,4+10*r,'#625773')
   block(px-8,py-5-r*5,16,3,W)
  }
  at(a,b,phase===2&&save?1.11:1,()=>{
   rect(-33,9,67,58,I,14);rect(-28,38,57,23,'#cb3451',7);block(-26,42,53,6,W)
   oval(0,3,42,38,I);oval(0,4,36,33,'#954454')
   for(let j=-2;j<=2;j++){
    let x=j*15,y=-43+A(j)*7
    rect(x-9,y,19,47,I,8);rect(x-6,y+4,13,40,j%2?W:R,7);block(x-5,y+9,11,4,O)
   }
   for(let j=0;j<7;j++){
    let a=j*.44;block(-31*C(a)-2,6+31*S(a),4,4,Y)
   }
   for(let x of [-25,-17,-9,10,18])block(x,51,4,8,'#883446')
   rect(-48,-7,31,29,I,8);rect(-45,-2,24,21,W,8)
   oval(0,8,23,15,I);oval(0,7,19,11,save&&phase===2?P:inReach?M:'#df9b55')
   if(save&&phase===2)block(-10,3,20,4,W)
  },(a-300)*.0009)
  badge(!phase?'Touch to start':phase===2?save?'Caught!':'Next shot':inReach?'Hold it':'Cover the ring',300,330,189,inReach?G:I)
 }}
})

// 116 · Read the defensive line, then throw a legal backward pass.
game({
 title:'Out on the wing',venue:18,icon:'🏉',tags:'rugby football touch tag wing scrum ball tackle team try',
 clues:'rugby|rugby match|rugby practice|scrum|rugby ball|rugby game|touch rugby|rugby team|playing rugby|rugby field',
 example:'I was so pleased with my first rugby try that I forgot to put the ball down. You chased me ten yards past the line yelling, “It still counts if you stop now!”',
 story:'Every few strides a new gap opens on the wing.',ending:'We get the ball down just inside the chalk.',
 goal:'Tap to pass to the teammate in the gold lane. Stay put if you’re already there. Beat six defensive lines.',
 demo:[[.68,171,130],[2.41,163,300]],
 art:'.......wwcccc../.....wwzzddbb../...wwwzzddcbbw./..wwwzzwcccbbww/.wwwwzwcccbbwwi/.wwzzwwwbbwwwwi/wwzzzwwwcwwwwi./wzooowwwwiwwi../wooooccwwwww.../wobccbbwww...../bbbbbbww.......'
},6,q=>{
 let lane=1,change=null,x=559,step=0,go=false,wait=0,counted=false
 const lanes=[0,2,2,1,0,1,2,0],row=i=>136+i*79,free=()=>lanes[step%8]
 function rugby(x,y,a){
  at(x,y,1,()=>{oval(0,0,21,13,I);oval(0,0,18,10,'#af543c');block(-11,-7,4,14,W);block(7,-7,4,14,W);block(-5,-3,10,2,W);for(let j=-1;j<=1;j++)block(j*4-1,-5,2,6,W)},a)
 }
 return {tap(px,py){
  if(wait||change||counted)return
  go=true
  const n=clamp(roundP((py-136)/79),0,2)
  if(n===lane){q.tell('Stay here for this flag');return}
  change=[lane,n,0];q.sound(65);q.tell('Carry it through the flagged lane')
 },draw(t,dt){
  if(dt&&go){
   if(wait){wait=hi(0,wait-dt);if(!wait){x=559;step=q.n;counted=false}}
   else{
    if(change){change[2]+=dt*3.7;if(change[2]>=1){lane=change[1];change=null;q.sound(72)}}
    x-=dt*(q.easy?132:174+q.n*10)
    if(!counted&&x<274){
     counted=true
     if(lane===free()&&!change)q.ok(268,row(lane),'Breakaway')
     else q.bad(250,row(lane),'Tackled')
    }
    if(x<119)wait=.29
   }
  }
  rect(0,83,600,277,grad(83,360,'#68974d','#23735b'))
  stand(79,t,1);turf(94,224,t)
  for(let i=0;i<8;i++)block(((x+92*i)%736)-116,83,46,277,'#2447382b')
  for(let j=0;j<3;j++){
   const v=344+j*5
   for(let k=0;k<26;k++)block(24*k,v,14,2,j%2?'#3d986a':'#1a584c')
  }
  for(let y of [87,337])block(0,y,600,5,W)
  for(let j=0;j<3;j++){
   let y=row(j),lead=lane===j,player=lead?235:159
   if(j<2)for(let a=0;a<12;a++)block(50*a,y+26,29,3,'#fff4cf80')
   if(j===free()){
    rect(21,y-54,551,64,'#f9dc433d',11)
    block(22,y-57,555,3,Y);block(22,y+11,555,3,Y)
    kite(x,y-1,t,Y);shadow(x,y,1.2);glints(x+13,y-24,t)
   }else{
    shadow(x,y,1.23);pilot(x,y,1.16,'run',-1,true)
    rect(x-20,y-6,42,9,I,4);block(x-17,y-4,35,5,R)
   }
   shadow(player,y,1.25);pilot(player,y,1.18,go?'run':'idle')
   if(j!==lane){bead(71,y-26,18,j===free()?Y:W);text(j+1,71,y-26,20,I)}
  }
  if(change){
   let [a,b,v]=change;rugby(mix(253,181,v),mix(row(a),row(b),v)-23-S(v*PI)*27,5*v)
  }else rugby(257,row(lane)-24,-.42)
  badge(!go?'Tap the gold lane':counted?'Next line':lane===free()?'Keep running':'Pass to gold',331,41,228,lane===free()?G:I)
 }}
})

// 117 · Focus mitt drills combine single punches, combinations and defensive slips.
game({
 title:'Mitts at six',venue:33,icon:'🥊',tags:'boxing sparring box gym gloves punching workout padwork boxing class',
 clues:'boxing|kickboxing|punching bag|boxing ring|boxing gloves|hit the mitts|pad work|boxing class|martial arts|sparring',
 example:'I bought red boxing gloves the same week you bought blue. Sometimes we still settle who does the dishes with thirty seconds of very serious shadowboxing.',
 story:'Your coach has drawn a tiny star on each practice mitt.',ending:'Gloves together, then a very sweaty hug.',
 goal:'Tap the gold mitts in order. When both turn red, swipe down to duck. Finish six combinations.',
 demo:[[.53,174,142],[1.6,419,131],[2.11,180,147]],
 art:'...hhhrrr.../.hppprrrrrR./.h*prrrrrrRR/hppprrrrRRRR/hrprrrrrRDRR/hrRRrrrrDDRR/.rRDrrrRDDRR/..RrrrrDDRR./..RRRRDDRR../...wwwwwi.../...wiRiiw.../...RRRRRD...'
},6,q=>{
 const sets=[[0],[1,0],[2],[0,1],[1,2],[0,1,0]]
 let k=0,rest=0,go=false,clock=0,press=null,duck=0,fling=-1,impact=0
 const cue=()=>sets[lo(5,q.n)][k]??0
 function hit(i){
  if(rest||q.n>=6)return
  go=true
  if(i!==cue()){q.bad(300,167,cue()===2?'Swipe down':'Other mitt');clock=0;rest=.35;return}
  fling=i;impact=.28;duck=i===2?.49:0
  q.sound(i===2?58:71)
  k++;clock=0
  if(k===sets[q.n].length){q.ok(300,167,i===2?'Nice slip!':q.n===0?'Nice jab!':'Combo!');rest=.67;k=0}
  else{rest=.17;q.tell('One more move')}
 }
 function slip(y){if(press!==null&&y-press>(q.easy?24:38)){press=null;hit(2)}}
 function mitt(x,y,i,t){
  let yes=cue()===i,k=cue()===2?R:yes?Y:'#8189ba',j=fling===i?impact/.28:0
  at(x,y-j*17,1-.14*j,()=>{
   rect(-31,28,62,54,I,14);rect(-27,34,54,43,'#ac3d59',10);block(-24,55,48,11,W)
   oval(0,0,60,74,I);oval(0,0,55,69,k);oval(0,0,46,58,yes?'#b45c35':cue()===2?'#992c53':'#3b355f')
   for(let a=0;a<13;a++)block(-3+50*C(PI+.144*a),-2+60*S(PI+.144*a),7,7,'#fff7a78f')
   for(let a=0;a<24;a++)block(48*C(a*PI/12)-2,60*S(a*PI/12),4,4,I)
   if(yes){star(0,0,26,Y);star(0,0,14,W);glints(0,0,t,1.65)}
   else if(cue()===2){stick(-16,-5,0,15,W,8);stick(16,-5,0,15,W,8)}
  },(i?1:-1)*.15)
 }
 return {tap(x,y){
   if(rest)return
   if(cue()===2){press=y;return}
   if(H(x-(x<300?173:427),y-148)<94)hit(x<300?0:1)
  },move(x,y){slip(y)},up(x,y){slip(y);press=null},draw(t,dt){
   if(dt){
    impact=hi(0,impact-dt);duck=hi(0,duck-dt);rest=hi(0,rest-dt)
    if(go&&!rest&&(clock+=dt)>(q.easy?4.3:2.75)){clock=0;rest=.45;q.bad(300,193,'Try again')}
   }
   for(let s of [-1,1]){
    let x=300+s*258
    rect(x-13,121,26,184,I,9);block(x-8,129,16,171,'#364969');block(x-7,129,5,171,'#609ab3')
    rect(x-16,118,32,19,I,7);block(x-10,121,20,5,W)
    for(let i=0;i<3;i++){
     let h=176+45*i
     rect(x-20,h-18,40,39,I,10);rect(x-16,h-15,32,33,s<0?'#a52c52':'#365aa6',7)
     block(x-13,h-12,6,18,'#ffffff75')
    }
   }
   for(let j=0;j<3;j++){
    let y=176+45*j;block(0,y,600,11,I);block(0,y+1,600,6,[R,W,B][j])
   }
   rect(0,296,600,64,grad(296,360,'#a26780','#4d315d'));block(0,296,600,5,I)
   for(let i=0;i<8;i++)line(300+(i-4)*160,352,300+(i-4)*96,304,'#451f406b',3)
   block(0,326,600,4,'#fdb4cb49');shadow(300,302,5)
   pilot(300,271+48*duck,2.85,'cheer',1,true)
   for(let i=0;i<2;i++)mitt(i?427:173,147+6*S(t*3+i),i,t)
   for(let i=0;i<2;i++){
    const x=i?439:161,y=354-(fling===i?impact*431:0)+4*S(t*4+i)
    rect(x-42,y-39,84,85,I,25);rect(x-37,y-36,74,78,R,24);rect(x-27,y-31,55,16,'#ff9888',12);block(x-35,y+6,70,7,W)
   }
   const seq=sets[lo(5,q.n)]
   for(let j=0;j<seq.length;j++)badge(['Left','Right','Duck'][seq[j]],300+(j-.5*(seq.length-1))*97,36,84,j<k?G:j===k?P:I,j===k?Y:W,18)
   badge(cue()===2?'Swipe down':'Tap gold',300,307,161,cue()===2?'#a23253':I)
  }}
})


// 118 · Pump through the pipe floor, release uphill to clear the lip.
game({
 title:'Halfpipe at sunset',venue:11,icon:'🛹',tags:'skate park halfpipe skateboard kickflip trick skater ramp',
 clues:'halfpipe|half pipe|skate park|skatepark|skateboard ramp|kickflip|kick flip|skating tricks|ollie|vert ramp',
 example:'At the skate park I made you listen to the wheels on the halfpipe. The little pause in the middle was how you knew somebody had made it into the air.',
 story:'Four foil stars are taped just above the rim of the halfpipe.',ending:'We roll down with all four on the deck.',
 goal:'Tap to roll. Press the mint side as you enter it. Hold across the bottom, then release on gold. Collect four stars.',
 demo:[[.46,242,270],[1.41,281,279,418,224,.72],[3.28,295,270,212,217,.63]],
 art:'.............wy/............wyr/...........wzr./ww........wzr../wyr....wwwzr.../.oyyyyyyyrrB.../..orrrrrrBBj.../....BBB..jBj.../...BzzB...B..../...BjjB......../....BB.........'
},4,q=>{
 let play=false,u=0,dir=1,charge=0,held=false,ready=false,issued=false,flying=0
 const xAt=p=>300-223*dir*C(PI*p)
 const floor=x=>279-124*((x-300)/223)**4
 const dist=()=>dir*(xAt(u)-300)
 const recovering=()=>!flying&&dir!==(q.n%2?-1:1)
 const pumping=()=>dist()>=-(q.easy?142:120)&&dist()<=0
 const release=()=>dist()>=60&&dist()<=(q.easy?212:195)
 const rate=()=>q.easy?.326:.41+.023*q.n
 const threshold=()=>q.easy?.115:.181
 return {tap(x){
   if(!play){play=true;q.sound(56);q.tell('Press and hold on the mint side');return}
   if(flying||recovering())return
   if(pumping()&&!issued&&!ready){
    if((x<300)!==(dir>0)){q.tell('Press the side with the mint strip');return}
    held=true;q.sound(57)
   }
  },up(){
   if(!held)return
   held=false
   if(release()&&charge>=threshold()){ready=true;q.sound(76)}
   else{q.bad(xAt(u),225,charge<threshold()?'Hold longer':'Lift on gold');issued=true}
  },draw(t,dt){
   if(play&&dt){
    if(flying>0){
     flying+=dt*1.28
     if(flying>=1){flying=0;dir*=-1;u=0;charge=0;ready=false;issued=false}
    }else{
     u+=dt*rate()*(recovering()?1.82:1)
     if(held&&dist()<=65)charge+=dt
     if(u>=1){
      u=1;held=false
      if(ready){flying=.001;q.ok(xAt(1),133,'Air time!')}
      else{if(!issued&&!recovering())q.bad(xAt(1),180,charge?'Release sooner':'Press on mint');dir*=-1;u=0;charge=0;issued=false}
     }
    }
   }
   for(let i=0;i<2;i++){
    let x=i?518:14
    rect(x,151,68,172,I,6);rect(x+6,151,55,172,'#8c5667')
    for(let j=0;j<5;j++)block(x+7,170+32*j,54,5,'#dd8758')
    block(x+6,146,55,8,W)
   }
   for(let x=76;x<524;x+=5){
    const h=floor(x),p=dir*(x-300)
    block(x,h,5,340-h,I);block(x,h+8,5,338-h-8,fl(x/30)%2?'#b44d48':'#99474a')
    block(x,h+12,5,5,'#f8a465')
    let k=recovering()?W:p>=60&&p<=(q.easy?212:195)?Y:A(p)<=(q.easy?142:120)&&p<=0?M:W
    block(x,h+1,5,7,k)
   }
   // Weathered timber, wheel tracks and enamel star stickers along the pipe.
   for(let j=0;j<54;j++){
    let x=89+419*((j*19)%53)/53,y=mix(floor(x)+20,335,(.5+.49*S(j*11.34)))
    block(x,y,6+10*A(S(j)),3,'#5325414f')
    if(j%3===0)block(x-2,y-2,8,2,'#ef9d624b')
   }
   for(let x=91;x<516;x+=30){let a=floor(x)+29;bead(x,a,3,O)}
   for(let x of [48,132,465,552]){
    const a=x<90||x>520?215:271
    bead(x,a,14,x<200?B:R)
    star(x,a,9,W)
   }
   block(18,339,562,12,I);block(21,341,558,4,'#9a4a4e')
   const x=xAt(u),h=floor(x)-15-76*S(PI*flying)
   const k=q.n%2?68:532
   if(!flying){glow(k,79,46,Y);star(k,79+5*S(t*4),25,I);star(k,79+5*S(t*4),21,Y);star(k,79+5*S(t*4),9,W)}
   shadow(x,floor(x),1.72)
   at(x,h,1,()=>{
    for(let s of [-1,1]){bead(s*20,9,6,I);dot(s*20,9,3,Y)}
    rect(-37,-5,74,12,I,7);block(-34,-2,68,5,held?M:R)
    stick(-30,0,-41,-6,I,6);stick(30,0,41,-6,I,6)
    pilot(0,-3,held?.94:1.08,flying?'jump':held?'throw':'idle',dir)
   },flying?dir*S(flying*PI)*.45:Math.atan(-2.22*((x-300)/223)**3))
   if(held){rect(205,91,190,18,I,6);rect(210,96,180*unit(charge/threshold()),8,charge>=threshold()?Y:M,4)}
   const action=!play?'Tap to roll':flying?'Air time!':recovering()?'Coasting back':ready?'Up you go':release()&&held?'Release!':held?'Keep holding':pumping()&&!issued?'Hold now':'Watch the mint strip'
   if(play&&!ready&&!flying&&!held&&!issued&&!recovering()){
    const a=300-89*dir
    glow(a,252,pumping()?29:18,M)
    for(let i=-1;i<=1;i+=2)stick(a+10*i,246+4*S(t*8),a,256+4*S(t*8),M,5)
   }
   badge(action,300,45,256,held&&release()?'#a1542b':pumping()?G:I)
  }}
})

// 119 · Nudge against the crosswind. Correcting too hard swings the other way.
game({
 title:'The wobbly line',venue:24,icon:'🪢',tags:'slackline balance rope walking park outdoor acrobatics',
 clues:'slackline|slack line|slacklining|tightrope|tight rope|balancing on a rope|balance beam|rope walk',
 example:'Our first slackline was barely a foot above the grass. You held out one finger for me to lean on. Halfway across I noticed you were holding it an inch below my hand.',
 story:'It is only twelve steps from our tree to the picnic blanket.',ending:'There are two cold peaches waiting at the far end.',
 goal:'Tap left or right to nudge the gold bead into the mint band. Let it settle between taps to take twelve steps.',
 demo:[[.45,168,260],[1.3,150,265],[2.17,454,285],[2.91,453,313]],
 art:'ww...........wi/cc...........bc/dc....wyy....bc/dc....yzo....bc/ww.....o.....ww/wst.........stw/dcstm.....stmcb/dc.mmtttttmm.cb/dc..MMMMMMM..cb/bb...........bb'
},12,q=>{
 let lean=.28,step=0,flow=0,go=false,stun=0,glowL=0,glowR=0,active=0
 const width=()=>q.easy?.49:.34
 const wind=()=>[1,-1,-1,1,-1,1,1,-1][fl(flow/1.72)%8]
 const player=()=>89+35*(q.n+step)
 function rope(x){return 190+47*(1-((x-300)/247)**2)}
 return {tap(x){
   if(stun)return;go=true
   const d=x<300?-1:1
   lean=clamp(lean+d*(q.easy?.305:.37),-1.25,1.25)
   if(d<0)glowL=.22;else glowR=.22
   q.sound(d<0?60:65);active=1.58;q.tell(A(lean)<width()?'Let the bead settle':'Nudge toward the mint band')
  },draw(t,dt){
   if(dt){
    glowL=hi(0,glowL-dt);glowR=hi(0,glowR-dt)
    if(stun>0){stun=hi(0,stun-dt);if(!stun){lean=.12;go=false}}
    else if(go){
     flow+=dt;active=hi(0,active-dt)
     lean+=dt*(wind()*(q.easy?.26:.38)+lean*.28)
     // Plant a foot before the next step. Rapid corrections keep the pole rocking.
     if(A(lean)<width()&&active>0&&active<1.24){
      step+=lo(dt,1.24-active)*(q.easy?1.75:1.55)
      if(step>=1){step-=1;q.ok(player()+27,132,({2:'Steady!',5:'Halfway',8:'Nearly!',11:'Made it!'})[q.n]||'')}
     }
     if(A(lean)>1){stun=.69;step=0;q.bad(player(),210,'Feet down')}
    }
   }
   grass(239,t)
   for(let i=0;i<5;i++)leaf((517+i*113-18*t%632+632)%632-16,87+34*i+13*S(t+i),t*.4+i,i%2?Y:'#ff9752')
   for(let i=0;i<9;i++)for(let j=0;j<3;j++){
    block(413+i*14-j*6,268+j*10,14,10,(i+j)%2?'#ff9e8c':'#ffebc8')
    if(j===2)block(413+i*14-j*6,298,4,5,W)
   }
   for(let i=0;i<4;i++)block(405,269+7*i,130,2,'#b32e4c39')
   for(let x of [46,554]){
    rect(x-20,66,40,207,I,8);rect(x-16,66,31,201,'#914747',8)
    block(x-13,72,8,184,'#e28552');block(x+2,101,5,49,'#643a45')
    for(let i=0;i<13;i++){let a=x+9*S(i*1.7),b=83+i*13;block(a,b,2,8,'#55284173');block(a+2,b+2,2,6,'#ffbf766e')}
    oval(x,68,19,9,I);oval(x,67,16,6,O);oval(x+1,67,11,4,'#a35e46');oval(x+1,67,7,2,O)
    for(let j=0;j<3;j++){block(x-23,179+j*7,46,6,I);block(x-20,180+j*7,40,4,Y)}
   }
   for(let x=54;x<547;x+=6){block(x,rope(x),7,11,I);block(x,rope(x)+1,7,5,x%12?Y:O)}
   const x=player(),y=rope(x)+stun*45
   shadow(x,268,1.2)
   at(x,y,1,()=>{
    stick(-61,-31,61,-30,I,7);stick(-60,-32,60,-31,Y,4)
    for(let s of [-1,1])bead(s*62,-30,7,R)
    pilot(0,0,1.4,stun?'jump':step>.46?'run':'idle')
   },lean*.63)
   rect(150,42,300,37,I,9);block(158,54,284,11,'#aa405c')
   block(300-width()*138,51,width()*276,17,M);block(298,51,4,17,W)
   const pointer=300+clamp(lean,-1,1)*134
   if(go&&A(lean)<width()&&!stun){
    const settle=unit((1.58-active)/.34)
    block(pointer-16,81,32,8,I);block(pointer-13,83,26*settle,4,settle>=1?M:Y)
   }
   bead(pointer,60,10,Y)
   for(let i=0;i<4;i++){let s=wind(),x=300+((i*81+flow*77)%372-186)*s;block(x,97+i*6,25,2,W);block(x+s*11,95+i*6,8,2,W)}
   for(let s of [-1,1])badge(s<0?'Lean left':'Lean right',300+144*s,312,189,(s<0?glowL:glowR)>0?G:I)
   for(let i=0;i<2;i++){let x=508+i*24;shadow(x,272);bead(x,259,13,O);oval(x+6,246,7,4,'#91e979')}
  }}
})

// 120 · Follow the coach’s stroke diagram, with a different catch on each arm.
game({
 title:'The blue lane',venue:1,icon:'🏊',tags:'swimming laps freestyle swim team goggles backstroke butterfly pool swimmer',
 clues:'swimming laps|swimming pool|swim team|swim meet|swim practice|swimming lesson|swimming class|backstroke|freestyle|breaststroke|swim club|swimming|swam|swim|swam laps',
 example:'I could always tell which lane you were swimming in without my glasses. You were the only one who stopped at the wall to wave at me on every lap.',
 story:'The coach has drawn five strokes on the foggy pool glass.',ending:'We touch the wall to the sound of a single whistle.',
 goal:'Trace each stroke from the gold bead through the white beads in one drag. Follow all five paths.',
 demo:[[.53,111,279,478,183,1.28]],
 art:'...whhhrr..../..wphhrrRR.../.wphrrrrRRR../.wrrrrrrRRRR./..ssBBssBBss./.sj*Bjsj*Bjj./..BBBiBBBi.../....hrrrr..../............./..sttm...stm./stm..sstm..ms/.MM..MM..MM..'
},5,q=>{
 const forms=[
  [[111,279],[199,251],[292,229],[384,207],[478,183]],
  [[481,255],[381,214],[300,187],[199,214],[117,266]],
  [[126,201],[215,234],[287,287],[378,276],[465,215]],
  [[462,186],[378,232],[323,292],[234,256],[131,210]],
  [[138,280],[160,196],[294,238],[425,196],[462,278]]
 ]
 let index=0,drag=false,hand=null,rest=0,advance=0,stroke=0
 const form=()=>forms[lo(4,q.n)]
 function follow(x,y){
  if(!drag)return
  let [u,v]=form()[index]
  const r=q.easy?54:37
  if(hand){
   const [a,b]=hand,[dx,dy]=[x-a,y-b]
   const n=unit(((u-a)*dx+(v-b)*dy)/hi(1,dx*dx+dy*dy))
   if(H(a+n*dx-u,b+n*dy-v)<r){index++;q.sound(59+index*3);stroke=.4}
  }
  hand=[x,y]
  if(index===form().length){
   q.ok(x,y,'Glide!');rest=.58;index=0;drag=false;hand=null
  }
 }
 return {tap(x,y){
  if(rest)return
  const [a,b]=form()[0]
  if(H(x-a,y-b)<(q.easy?69:50)){drag=true;index=1;hand=[x,y];q.sound(62);q.tell('Follow the white beads without lifting')}
  else q.bad(x,y,'Start on gold')
 },move:follow,up(x,y){
  if(drag)follow(x,y)
  if(drag){q.bad(x,y,'One long stroke');index=0;drag=false;hand=null}
 },draw(t,dt){
  if(dt){advance+=(q.n+index/5-advance)*lo(1,dt*5);stroke=hi(0,stroke-dt);rest=hi(0,rest-dt)}
  pool(67,t,'#208bb6')
  // Shallow water tiles and caustics from the lane divider.
  for(let x=0;x<600;x+=43)block(x,70,2,288,'#21558167')
  for(let y=89;y<360;y+=39)block(0,y,600,2,'#1b567c66')
  for(let j=0;j<26;j++){
   const x=13+j*221%589,y=143+j*83%193
   let a=5*S(x+t*2)
   line(x-14,y+a,x+9,y,'#c1f5fd3d',2);line(x+9,y,x+14,y-12-a,'#cefdff30',3)
  }
  for(let i=0;i<12;i++){
   const x=33+i*49
   block(x,71,42,6,'#165790');block(x+3,72,34,2,'#7de7fd')
  }
  for(let i=0;i<20;i++){
   let x=30*i,y=157+2*S(5*t+i)
   rect(x,y,29,11,I,4);block(x+2,y+1,25,7,i%3?W:R)
  }
  for(let i=0;i<4;i++)block(25+i*5,84,3,66,i%2?I:W)
  const x=99+89*advance,y=119+3*S(t*3)
  for(let i=0;i<12;i++){let h=i*7;block(x-24-h,y+S(i+t*6)*10,10,3,W)}
  oval(x-30,y+10,37,13,I);oval(x-30,y+9,33,9,R)
  stick(x-17,y+6,x-39,y-6-24*stroke,I,12);stick(x-38,y-6-24*stroke,x-8,y-15-29*stroke,I,11)
  stick(x-17,y+5,x-39,y-7-24*stroke,O,7);stick(x-38,y-7-24*stroke,x-8,y-15-29*stroke,O,6)
  dot(x,y,22,I);dot(x,y,19,'#ffbc85');oval(x-1,y-10,20,11,'#fc5164');block(x-20,y-12,37,5,W)
  block(x-15,y-4,35,10,I);for(let j=0;j<2;j++)block(x-4+j*13,y-2,10,6,M)
  for(let j=0;j<8;j++){
   let z=(j/8+t*1.67)%1
   block(x-50-z*56,y+8-71*z*(1-z)*(1+stroke),6,5,W)
  }
  block(x-49,y+11,83,5,W);block(x-25,y+18,45,3,M)
  const pts=form()
  for(let j=1;j<pts.length;j++){let a=pts[j-1],b=pts[j];line(...a,...b,I,10);line(...a,...b,j<index?M:W,5)}
  if(hand)line(...pts[index-1],...hand,M,8)
  pts.forEach(([a,b],j)=>{
   if(j===index){glow(a,b,35,Y);glints(a,b,t,1.2)}
   bead(a,b,j===index?21:16,j<index?M:j===index?Y:W)
   text(j+1,a,b,18,I)
  })
  badge(rest?'Breathe…':drag?'Keep tracing':'Start on gold',310,328,192,drag?G:I)
 }}
})

// 121 · A short dogleg course. Every tree checks the entire disc path.
game({
 title:'A basket in the pines',venue:4,icon:'🥏',tags:'disc golf frisbee disc park basket flying trees field',
 clues:'frisbee golf|disc golf|frolf|frisbee|disc park|disc course|throwing a disc|playing frisbee|flying disc',
 example:'On our first round of disc golf I got my red frisbee caught in a pine tree. You shook the trunk once and a different red frisbee fell out.',
 story:'Three baskets are hiding behind the park’s tallest pines.',ending:'Our little red disc rattles the last chain.',
 goal:'Drag to preview a throw inside the dotted circle. Release to throw. Go around the pines to reach three baskets.',
 demo:[[.25,75,251,193,119,.4],[1.58,378,140],[2.48,515,243]],
 art:'....ssmmm...../..swwttmmMM.../.wwt.....mMM../wwt...rr..mMM./ssm..hhRR.mmM./sjmm....mmtmM./.sjMMMMMMMmM../..jjBBBBBBB.../....CCCCC.....'
},3,q=>{
 const holes=[
  {start:[73,253],end:[515,243],trees:[[301,224,46],[242,301,29]]},
  {start:[70,126],end:[501,111],trees:[[175,131,53],[366,207,39],[351,106,43]]},
  {start:[75,279],end:[519,128],trees:[[205,226,44],[308,155,37],[403,242,49],[459,309,33]]}
 ]
 const hole=()=>holes[lo(2,q.n)]
 let from=hole().start,to=null,u=0,rest=0,hit=null,preview=null
 const radius=()=>q.easy?250:205
 function aim(x,y){
  const [a,b]=from,l=H(x-a,y-b),n=lo(1,radius()/hi(1,l))
  return [clamp(mix(a,x,n),41,559),clamp(mix(b,y,n),90,302)]
 }
 function near(x,y){const [a,b]=hole().end;return H(x-a,y-b)<(q.easy?49:34)}
 function point(v){return [mix(from[0],to[0],v),mix(from[1],to[1],v)]}
 function tree(x,y,r){
  shadow(x,y+12,1.3);rect(x-8,y-18,16,37,I,4);block(x-5,y-17,8,34,O)
  for(let j=0;j<3;j++){
   const p=r*(1-j*.18)
   for(let i=0;i<10;i++){
    const w=p*(i+2)/11,h=y-36-j*r*.52+i*3
    block(x-w-2,h,2*w+4,6,I)
    let k=['#12574d','#238362','#55a75a'][j]
    block(x-w,h,2*w,4,k);block(x-w,h,hi(3,w*.33),4,i%3?'#9dc553':'#75b364')
    block(x+.35*w,h,.55*w,4,['#184644','#296449','#327259'][j])
    if(i%4===3)block(x-.4*w,h,4,4,'#ade25d')
   }
  }
 }
 function inTheWay(end){
  const dx=end[0]-from[0],dy=end[1]-from[1]
  return hole().trees.some(([a,b,r])=>{
   const p=unit(((a-from[0])*dx+(b-from[1])*dy)/hi(1,dx*dx+dy*dy))
   return H(from[0]+p*dx-a,from[1]+p*dy-b)<r*(q.easy?.77:1)+4
  })
 }
 return {tap(x,y){
  if(to||rest)return
  preview=aim(x,y);q.tell('Release on a clear line')
 },move(x,y){if(preview)preview=aim(x,y)},up(x,y){
  if(!preview)return
  const target=aim(x,y)
  preview=null
  if(H(target[0]-from[0],target[1]-from[1])<17){q.tell('Choose a spot farther from the disc');return}
  to=target;u=0;hit=null;q.sound(58);q.tell('Take another throw from where you land')
 },draw(t,dt){
  if(dt){
   rest=hi(0,rest-dt)
   if(to){
    u=lo(1,u+dt*1.39)
    const [x,y]=point(u)
    if(inTheWay([x,y])){
     q.bad(x,y,'Around the pine');hit=[x,y];to=null;rest=.48
    }else if(u===1){
     if(near(x,y)){q.ok(x,y,'Chains!');from=hole().start;rest=.71}
     else{from=to;q.sound(69)}
     to=null
    }
   }
  }
  rect(0,66,600,294,grad(66,360,'#91ac57','#407345'))
  for(let j=0;j<40;j++){
   let x=j*16,y=68+5*S(4*j)
   block(x,y-4,18,11,j%2?'#578449':'#376f46')
   block(x+3,y-6,13,8,'#6fa04b');block(x+9,y-9,5,6,'#8fbd60')
  }
  for(let j=0;j<27;j++){
   const x=11+j*317%581,y=80+j*77%251
   oval(x,y,37+17*S(j),8+4*C(j),'#2a75423f')
   block(x-14,y,28,3,'#d8f27843')
   if(j%5===0)blossom(x-19,y+5,j%2?'#fec3a9':Y)
  }
  // Short grass follows each fairway in bent, hand-mown strips.
  for(let i=0;i<96;i++){
   const p=i/95,[x,y]=hole().start,[a,b]=hole().end
   const u=mix(x,a,p),v=mix(y,b,p)+21*S(11*p),broad=26+9*C(10*p)
   block(u,v-broad,5,2*broad,fl(i/6)%2?'#daeb732a':'#bdeb7026')
   if(i%3===0)block(u,v-broad-3,5,4,'#8dad52')
  }
  for(let j=0;j<55;j++){
   const [x,y]=[j*193%605,84+j*43%264]
   block(x,y,3,7,'#356b42');block(x+3,y-2,2,5,'#c7d55c')
   if(j%7===0)dot(x,y-3,3,W)
  }
  let [a,b]=hole().end
  oval(a,b,39,21,'#33704a');oval(a,b,35,17,'#eadb85');oval(a,b,30,14,'#69aa6a')
  kite(a,b-34,t)
  for(let j=-2;j<=2;j++){stick(a+10*j,b-32,a+3*j,b,I,5);stick(a+10*j,b-32,a+3*j,b,W,2)}
  rect(a-27,b-36,54,10,I,4);block(a-24,b-34,48,6,R);rect(a-23,b-5,46,11,I,4);block(a-20,b-4,40,6,Y)
  for(let [x,y,r] of hole().trees){oval(x,y,r+6,r+5,I+'55');oval(x,y,r,r,'#326c46');tree(x,y,r*.86)}
  for(let j=0;j<100;j++){
   const x=from[0]+radius()*C(j*.06283),y=from[1]+radius()*S(j*.06283)
   if(y<73||y>318)continue
   block(x-3,y-3,6,6,I);block(x-2,y-2,4,4,W)
  }
  if(preview){
   const [a,b]=preview,k=inTheWay(preview)?R:M
   trace(t=>[mix(from[0],a,t),mix(from[1],b,t)],0,1,k,.055)
   oval(a,b,22,11,I);oval(a,b,20,9,k);oval(a,b,15,5,I)
  }
  let [x,y]=to?point(u):from
  shadow(x,y,1.2)
  if(to){trace(point,u,1,W,.11);y-=64*S(PI*u)}
  oval(x,y-8,24,11,I);oval(x,y-11,21,8,R);oval(x,y-12,12,4,Y);block(x-13,y-16,12,2,W)
  if(hit&&rest)glints(...hit,t,1.2)
  badge(to?'In flight':preview?inTheWay(preview)?'Pine ahead':'Clear shot':'Drag to aim',300,334,191,preview?inTheWay(preview)?'#9e3f5a':G:I)
 }}
})


// 122 · Jump once for a single rope, hold through a close pair.
game({
 title:'Double Dutch',venue:32,icon:'➰',tags:'jump rope skipping double dutch playground skipping rope jump',
 clues:'jump rope|jumping rope|jumped rope|double dutch|skipping rope|skip rope|jump ropes|playing jump rope',
 example:'I jumped rope with your cousins in the driveway. For the first time in years I remembered every word of the Double Dutch song, including the verse we weren’t supposed to sing at school.',
 story:'Two striped ropes are turning to a playground rhyme.',ending:'Everyone joins in on the last word.',
 goal:'Tap to start. Tap again as the bead enters the gold zone. Hold through both beads on double turns. Clear five rounds.',
 demo:[[.43,295,257],[1.54,305,245],[3.16,300,249,300,249,.48]],
 art:'....ssmmi...../..ssm..mMM..../.sm......Mm.../sm........Mm../sm..rrr...mM../Mm..rrr...sm../.Mm..rr..sm.../..Mm..rrsm..../...Mmtmrr...../....tm..rr..../...zy....rr.../..oo......DR..'
},5,q=>{
 let phase=0,u=0,air=0,held=false,hits=0,failed=false,jumped=false
 const pair=()=>[0,1,0,1,1][lo(q.n,4)]
 const period=()=>q.easy?1.61:1.27-.047*q.n
 const high=()=>air?lo(1,air/.12,(.77-air)/.14):0
 function rope(t,k,offset,front){
  const phase=hi(0,(t-offset)/period()),s=C(PI*phase)
  const y=170-111*s
  if((y>198)!==front)return
  for(let j=0;j<86;j++){
   let p=j/85,h=208+(y-208)*4*p*(1-p)
   block(89+4.96*j-4,h-4,9,9,I);block(89+4.96*j-3,h-3,7,6,j%6<2?W:k)
  }
 }
 function test(){
  if(high()<.33||hits===1&&!held){
   if(!failed)q.bad(300,256,hits===1?'Hold for both':'Jump on gold')
   failed=true
  }
  else{hits++;q.sound(73+hits*3)}
 }
 return {tap(){
  if(!phase){phase=1;q.sound(56);q.tell('Jump when the bead reaches gold');return}
  if(phase===1&&!jumped){jumped=held=true;air=.001;q.sound(63)}
 },up(){held=false},draw(t,dt){
  if(dt&&phase){
   if(air){air+=dt;if(!held&&air>.33&&air<.63)air=.63;if(air>.77)air=0}
   if(phase===1){
    const before=u;u+=dt
    if(before<period()&&u>=period())test()
    if(pair()&&before<period()+.302&&u>=period()+.302)test()
    if(u>=period()+(pair()?.52:.26)){
     if(!failed)q.ok(300,192,hits===2?'Double!':'Clear!')
     u=0;phase=2;held=false
    }
   }else if((u+=dt)>.49){phase=1;u=0;hits=0;failed=jumped=false;air=0}
  }
  const clock=phase===1?u:0
  grass(256,t)
  streamers(0,160,65,11,t,6);streamers(440,600,65,11,t,6)
  for(let j=0;j<3;j++){
   const x=51+j*57,y=300+j*10
   block(x-19,y-7,39,2,W);block(x-17,y+7,39,2,W)
   block(x-19,y-7,2,16,W);block(x+19,y-7,2,16,W)
  }
  for(let j=0;j<4;j++)stick(466+j*15,296,481+j*15,317,[W,R,Y,B][j],6)
  for(let i=0;i<2;i++){const x=i?536:64;shadow(x,269,1.4);pilot(x,269,1.76,'throw',i?-1:1,true)}
  rope(clock,Y,0,false);if(pair())rope(clock,M,.302,false)
  shadow(300,274,1.61-.62*high());pilot(300,273-high()*76,1.83,air?'jump':'idle')
  rope(clock,Y,0,true);if(pair())rope(clock,M,.302,true)
  const w=340,x=130,v=clock/period(),mark=130+w*.78
  rect(120,293,360,42,I,10);block(130,311,340,6,'#64496f')
  rect(mark-(q.easy?66:79),301,q.easy?76:89,26,'#997233',7);block(mark-4,300,8,28,Y)
  for(let j=0;j<=pair();j++){
   let p=x+w*.78*unit((clock-j*.302)/period())
   if(clock<period()+j*.302+.03)bead(p,314,10,j?M:Y)
  }
  const ready=v>=(q.easy?.75:.704)&&v<.97
  badge(!phase?'Tap to turn':phase===2?'Next round':jumped&&held&&pair()?'Keep holding':jumped?(air?'In the air':'Next try'):ready?pair()?'Jump and hold':'Jump now':pair()?'Two ropes':'One rope',306,53,225,ready?G:I)
 }}
})

// 123 · Keep the lead through a changing pack on a banked oval.
game({
 title:'On eight wheels',venue:6,icon:'🛼',tags:'roller derby skates rink rollerblade rollerblading skate pack',
 clues:'roller derby|roller skating|roller skates|roller rink|rollerblading|roller blades|rollerblades|roller skate|skating rink|quads',
 example:'You laced my roller skates three times because I kept saying one ankle felt funny. It took a full lap to figure out I had a second sock wedged in the toe.',
 story:'The whole team wants to see our new striped socks in front.',ending:'We roll through the finish shoulder to shoulder.',
 goal:'Hold Inside or Outside past the red blocker and through the gold star. Slide to change lanes. Collect six.',
 demo:[[.37,179,319,172,320,2.11],[2.61,427,316,435,319,.72]],
 art:'...wppp......./...pRrR......./...wwrR......./...rrrRww...../...wrrrwwz..../..wprrrrrrw.../..RrrrrRRRR.../..wwwwwwwww.../..BjjjBBjjB.../..BzzB.BzzB.../...BB...BB....'
},6,q=>{
 let running=false,lane=1,desired=1,angle=PI,dist=0,lap=0,collision=0,blocked=false,held=false,coast=0
 const gaps=[0,1,0,0,1,1,0,1,0,1,1]
 const next=i=>gaps[(lap+i)%gaps.length]
 const loc=(a,z)=>[300+(177+66*z)*C(a),163+(65+55*z)*S(a)]
 const spacing=PI*.64,approach=.55
 function wheel(x,y,r){bead(x,y,r,I);dot(x,y,r*.56,O)}
 function steer(x){
  const side=x<300?0:1
  if(!held||side!==desired)q.sound(side?68:62)
  desired=side;held=true
 }
 return {tap(x,y){
  if(y<268){q.tell('Use the two lane buttons below the track');return}
  running=true;steer(x);q.tell('Hold until you pass the star')
 },move(x){if(held)steer(x)},up(){held=false},draw(t,dt){
  if(dt&&running){
   if(held)coast=q.easy?.25:.14
   else coast=hi(0,coast-dt)
   const diff=desired-lane
   lane+=clamp(diff,-dt*4.5,dt*4.5)
   collision=hi(0,collision-dt)
   const advance=coast?dt*(q.easy?.74:1.02+.073*q.n):0
   angle+=advance;dist+=advance
   // The blocker guards an arc, so crossing the track into a star at the last instant clips it.
   if(coast&&dist>=spacing-approach&&!blocked&&A(lane-next(0))>(q.easy?.60:.46)){
    const [x,y]=loc(angle,lane)
    blocked=true;collision=.43;q.bad(x,y,'Clipped!')
   }
   if(dist>=spacing){
    const [x,y]=loc(angle,lane)
    if(!blocked){q.ok(x,y,'Passed!');lap++}
    dist-=spacing;blocked=false
   }
  }
  const center=163
  for(let [a,b,k] of [[281,153,I],[276,149,W],[271,145,'#ba5564'],[217,97,W],[212,93,'#5479ac'],[149,43,W],[143,38,I]])oval(300,center,a,b,k)
  for(let j=0;j<38;j++){
   let a=j*PI/19
   const [x,y]=loc(a,1.35),[u,v]=loc(a+.056,1.35)
   line(x,y,u,v,j%2?'#f39994':Y,4)
   const [p,h]=loc(a,-.32),[m,n]=loc(a+.056,-.32)
   line(p,h,m,n,'#b7dcff',3)
  }
  for(let k=0;k<3;k++){
   const a=k*PI*.67,z=angle*.4+a
   const [x,y]=loc(z,.48),[u,v]=loc(z-.13,.48)
   stick(u,v,x,y,'#815382',6);stick(u,v,x,y,'#fbddb4',3)
  }
  for(let dir of [-1,1]){let h=300+dir*107;star(h,163,10+2*S(t*5),Y);star(h,163,4,W)}
  for(let j=0;j<28;j++){
   let a=j*2*PI/28,[x,y]=loc(a,.5)
   block(x-4,y-2,8,4,'#fff7e1ab')
  }
  for(let j=1;j>=0;j--){
   const z=next(j),a=angle+spacing*(j+1)-dist,[x,y]=loc(a,z),[u,v]=loc(a-approach,1-z)
   const lit=!j&&!blocked
   if(lit){glow(x,y,45,Y);glints(x,y,t,1.1)}
   for(let i=0;i<5;i++){
    const [h,k]=loc(a-approach*(1-i/5),z)
    dot(h,k,5,I);dot(h,k,3,lit?Y:W)
   }
   bead(x,y,22,lit?I:'#646092');star(x,y,14,lit?Y:W)
   at(u,v,1,()=>{
    rect(-20,-20,40,40,I,12);rect(-16,-16,32,32,R,8)
    for(let s of [-1,1]){stick(-9,-9*s,9,9*s,W,5);wheel(21,s*12,4);wheel(-21,s*12,4)}
   },a-approach)
  }
  const [x,y]=loc(angle,lane)
  shadow(x,y,.95)
  at(x,y,1,()=>{
   pilot(0,-2,.89,collision?'jump':coast?'run':'idle',S(angle)>0?-1:1)
   block(-13,-5,26,6,Y);wheel(-10,1,5);wheel(10,1,5)
  },collision?S(18*collision)*.36:0)
  text(!held?'Hold '+(next(0)?'outside':'inside'):next(0)?'Outside':'Inside',300,163,22,Y)
  for(let j=0;j<2;j++)badge(j?'Outside':'Inside',169+262*j,330,208,held&&desired===j?G:I)
 }}
})

// 124 · One continuous handoff. Your hand follows the orange baton, not the runners.
game({
 title:'A clean exchange',venue:32,icon:'🏅',tags:'relay baton race track athletics exchange sports day teammate meet',
 clues:'relay|relay race|baton|passing the baton|4x100|4x400|track meet|track team|relay team|relay leg',
 example:'We practiced the relay handoff behind the cafeteria with an empty paper towel roll. The first time we got it right you kept running until I caught up to tell you.',
 story:'Four teammates are waiting for the little orange baton.',ending:'The last runner carries all our initials over the line.',
 goal:'Drag the orange baton into the next runner’s circle. Let go when the ring glows. Complete four exchanges.',
 demo:[[.53,199,183,372,182,.76],[1.88,205,169,348,147,.94]],
 art:'....*........y/....wi......yz/....i......yzr/.........wyor./........wzor../.......wyor.../......wyor..w./.....wyor..iw./....wyor....../...wyor......./..wyor......../.wyor........./byor..........'
},4,q=>{
 let drag=null,rest=0,clock=0,drop=0
 const get=()=>[199+13*S(clock*2),180+12*S(clock*3)]
 const dest=()=>[392+54*C(clock*1.53+q.n),174+(27+11*q.n)*S(2.1*clock-.28)]
 const lit=(x,y)=>{const [u,v]=dest();return H(x-u,y-v)<(q.easy?55:39)}
 function baton(x,y,r){at(x,y,1,()=>{
  rect(-9,-38,18,76,I,5);rect(-6,-35,12,69,O,4);block(-5,-28,4,52,Y)
  for(let j of [-1,1])block(-6,j*25-3,12,6,W)
 },r)}
 return {tap(x,y){
  if(rest)return
  const [a,b]=get()
  if(H(x-a,y-b)<(q.easy?78:58)){drag=[x,y];q.sound(60);q.tell('Follow the circle and release inside')}
  else q.bad(x,y,'Grab orange')
 },move(x,y){if(drag)drag=[x,y]},up(x,y){
  if(!drag)return
  if(lit(x,y)){q.ok(x,y,'Clean pass');rest=.82;drop=0}
  else{q.bad(x,y,'Try again');drop=.49;rest=.5}
  drag=null
 },draw(t,dt){
  if(dt){
   clock+=dt*(q.easy?.61:.88+q.n*.12);drop=hi(0,drop-dt);rest=hi(0,rest-dt)
  }
  const [x,y]=get(),[u,v]=dest(),hit=drag&&lit(...drag)
  stand(204,t,3)
  rect(0,211,600,149,grad(211,360,'#df814f','#ab4052'))
  for(let j=0;j<45;j++){
   let x=(j*193+731-clock*94%701)%701-60,h=221+j*67%128
   block(x,h,22,2,'#99394462');block(x+15,h+2,17,2,'#eaad7977')
  }
  for(let j=0;j<4;j++)block(0,212+45*j,600,4,W)
  for(let j=0;j<5;j++){
   let a=(1000+j*200-clock*113%200)%1000-90
   poly('#ffeeae88',a,215,a+12,215,a-55,348,a-68,348)
  }
  for(let j=0;j<3;j++)block(262+29*j,256,17,4,Y)
  shadow(x-39,y+52,1.6);pilot(x-39,y+51,1.86,rest&&!drop?'cheer':'run')
  shadow(u+48,v+53,1.6);pilot(u+48,v+52,1.84,rest&&!drop?'cheer':'run',-1,true)
  stick(x-19,y+14,x+1,y+1,I,12);stick(x-19,y+14,x+1,y+1,O,7)
  stick(u+30,v+19,u,v,I,13);stick(u+30,v+19,u,v+1,O,8)
  trace(a=>[mix(x,u,a),mix(y,v,a)-27*S(a*PI)],0,1,Y,.09)
  if(!rest||drop){
   const r=q.easy?52:38
   for(let j=0;j<19;j++){
    let a=t*1.6+2*PI*j/19;bead(u+r*C(a),v+r*S(a),4,hit?M:Y)
   }
   if(hit)glow(u,v,54,M)
  }
  if(drag)baton(...drag,.75)
  else if(drop)baton(x+48,y+86-104*drop,12*drop)
  else if(rest)baton(u,v,-.56)
  else{glints(x,y,t,1.3);baton(x,y,.39)}
  badge(hit?'Release!':drag?'Into the circle':rest&&!drop?'Next runner':'Drag the baton',300,312,212,hit?G:I)
 }}
})

// 125 · Trim the sail to the changing wind with a single rotary control.
game({
 title:'Follow the pennant',venue:14,icon:'⛵',tags:'windsurfing windsurf sailboard regatta windsurf sail wind board coast',
 clues:'windsurf|windsurfing|windsurfer|kite surf|kitesurfing|kiteboarding|sailboard|sail boarding|wind surfing|wind surfing lesson|windsurf lesson',
 example:'The windsurfing instructor told us to look at the lighthouse. You spent the entire lesson telling me it was a little to the left because I had forgotten my contacts.',
 story:'Five little gusts can carry us all the way to the lighthouse.',ending:'The pennant drops just as we reach the rocks.',
 goal:'Drag the yellow sail handle around its dial into the mint arc. Keep it there to catch a gust. Catch five gusts.',
 demo:[[.55,165,191,75,154,.62],[1.87,108,170,192,106,.86]],
 art:'.....w......./....sw......./...sswz....../..ssjwzz...../.ssjjwzyz..../ssjjjwzrrz.../sjjjjwrrrRz../jjjjjwrrRRD../.....w......./wwwyyyoorrwww/.mmmmMMMMMM../...ssmmsss...'
},5,q=>{
 let angle=-.33,charge=0,held=false,go=false,turn=0,rest=0,dist=0
 const aim=()=>[-2.72,-.71,1.26,2.43,-1.44][lo(4,q.n)]+.14*S(turn*1.61)
 const width=()=>q.easy?.58:.41
 const lineUp=()=>A(Math.atan2(S(angle-aim()),C(angle-aim())))<width()
 function move(x,y){
  if(held&&H(x-148,y-191)>22)angle=Math.atan2(y-191,x-148)
 }
 return {tap(x,y){go=held=true;move(x,y);q.sound(56);q.tell('Keep the yellow handle inside mint')},move,up(x,y){move(x,y);held=false},
 draw(t,dt){
  if(dt){
   if(go)turn+=dt
   dist+=(q.n+charge-dist)*lo(1,dt*3)
   if(rest)rest=hi(0,rest-dt)
   else if(go){
    if(lineUp())charge+=dt*(q.easy?1.35:.97)
    else{const old=charge;charge=hi(0,charge-dt*.58);if(old&&charge===0)q.bad(173,183,'Follow mint')}
    if(charge>=1){q.ok(347+31*q.n,171,'Good wind!');charge=0;rest=.56}
   }
  }
  pool(226,t,'#258ea4')
  waterlight(226,t);seabirds(t,73)
  for(let j=0;j<5;j++){
   const x=574+4*S(t*1.6+j*.3),y=193+j*20
   block(x-16,y,41,9,'#be665c')
   if(j===0){block(x-8,y-26,25,26,I);block(x-6,y-23,21,22,'#86434b');block(x-2,y-19,13,14,Y);glow(x+5,y-13,23,Y)}
   else{block(x-11,y-12,33,13,'#fff0c4');block(x+15,y-12,6,13,'#d6bd9c')}
  }
  for(let j=0;j<7;j++){let x=519+j*12;oval(x,273+4*S(j),16,10,I);oval(x,271+4*S(j),14,8,'#785469');block(x-6,265+4*S(j),12,3,'#ae8277')}
  const x=324+dist*32,y=277+5*S(4*t),breeze=lineUp()
  for(let j=0;j<7;j++){let p=(j*103+t*113)%670-70;block(p,64+j*20,24+j*4,3,W+'bb');block(p-16,70+j*20,9,3,W+'bb')}
  for(let i=0;i<17;i++){let a=x-26-i*6;block(a,y+S(t*6+i)*7,11,4,M);if(i%2)block(a,y-8-A(S(i+t*5))*19,6,6,W)}
  at(x,y,1,()=>{
   rect(-62,-4,132,16,I,9);rect(-57,-2,122,10,R,6);stick(55,2,78,-8,I,11);stick(54,0,77,-10,Y,7)
   block(-56,-1,84,4,W);pilot(-23,-3,1.19,'throw')
   at(12,-6,1,()=>{
    stick(0,0,0,-148,I,8);stick(0,0,0,-148,W,4)
    poly(I,3,-146,90,-37,3,-15);poly(breeze?M:Y,5,-132,81,-41,5,-20)
    poly('#db4861',5,-122,38,-80,5,-74);poly(W,5,-69,42,-75,55,-57,5,-49)
    for(let i=0;i<9;i++)block(-i*4,-147+4*S(i*.5+t*7),5,16-i,R)
   },.32*C(angle))
  },.055*S(t*4))
  dot(148,191,111,I);dot(148,191,105,'#b47758');dot(148,191,100,'#69455c');dot(148,191,96,'#2b2c51')
  for(let j=0;j<8;j++){
   const a=PI*j/4,r=j%2===0?57:39
   const x=148+C(a)*r,v=191+S(a)*r
   const u=C(a+1.571)*8,h=S(a+1.571)*8
   poly('#544872',148+u,191+h,x,v,148,191)
   poly('#413862',148-u,191-h,x,v,148,191)
   block(145+103*C(a),188+103*S(a),6,6,'#ffdc91')
  }
  for(let j=0;j<32;j++){
   const a=j*PI/16;block(145+90*C(a),188+90*S(a),6,6,j%4?W:Y)
  }
  const a=aim()
  for(let j=0;j<=30;j++){
   const theta=a-width()+2*width()*j/30
   stick(148+58*C(theta),191+58*S(theta),148+91*C(theta),191+91*S(theta),G,7)
   block(143+84*C(theta),186+84*S(theta),10,10,M)
  }
  stick(148,191,148+76*C(angle),191+76*S(angle),I,11)
  stick(148,191,148+76*C(angle),191+76*S(angle),Y,6)
  bead(148+76*C(angle),191+76*S(angle),15,Y);bead(148,191,12,W)
  rect(274,309,268,31,I,8);rect(280,315,256*unit(charge),19,M,5)
  badge(!go?'Drag the handle':breeze?'Steady…':'Find the wind',319,41,224,breeze?G:I)
 }}
})

})();

;(()=>{
// A shared painted kit of wood, enamel, steam and tiny bits of brass.
const cocoa='#3c1e36',tea='#7b3b42',honey='#ffcf69',milk='#fff6d8',mint='#9bf3d0',redJam='#e34c59',fir='#22655f',rose='#ffa0a1'
const near=(x,y,a,b,r)=>Math.hypot(x-a,y-b)<=r
const inside=(x,y,a,b,w,h)=>Math.abs(x-a)<w/2&&Math.abs(y-b)<h/2
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const mod=(v,n)=>((v%n)+n)%n
function tag(x,y,w,s,col=cocoa,fg=milk,z=19,h=36){
  rect(x-w/2,y-h/2+3,w,h,'#29133099',9)
  rect(x-w/2,y-h/2,w,h,col,9)
  text(s,x,y+1,z,fg)
}
function wood(y,col='#c97445',shine='#ffb867',dark='#8d4442'){
  rect(0,y-5,600,365-y,cocoa)
  rect(0,y,600,360-y,col)
  for(let b=y;b<360;b+=39){
    rect(0,b,600,4,shine)
    rect(0,b+36,600,3,dark)
    for(let i=0;i<5;i++){
      let u=mod(b*7+i*113,600)
      rect(u,b+10+i*7%20,23+i*13,2,i%2?dark+'84':shine+'ae')
      rect(u+11,b+15+i*7%16,11+i*5,2,i%2?dark+'84':shine+'ae')
    }
  }
}
function plaque(x,y,w,h,col=milk,edge=cocoa){
  rect(x-w/2-3,y-h/2-3,w+6,h+10,edge,12)
  rect(x-w/2,y-h/2,w,h,col,9)
  rect(x-w/2+7,y-h/2+2,w-14,3,'#ffffff5c')
}
function bar(x,y,w,p,col=mint){
  rect(x-3,y-3,w+6,20,cocoa,7)
  rect(x,y,w,14,'#814657',6)
  rect(x,y,w*cap(p),14,col,6)
  rect(x+4,y+2,max(0,w*cap(p)-8),3,'#fff8c485')
}
function border(x,y,w,h,col,z=4){
  rect(x,y,w,z,col);rect(x,y+h-z,w,z,col);rect(x,y,z,h,col);rect(x+w-z,y,z,h,col)
}
function steam(x,y,t,count=3){
  for(let i=0;i<count;i++)for(let j=0;j<9;j++){
    const phase=(j/9+t*.56+i*.36)%1
    rect(x+(i-(count-1)*.5)*19+round(3*sin(phase*8+i+t*3)),y-43*phase,5,5,phase>.79?'#fff4d337':'#fff8da96')
  }
}
function pulse(x,y,t,col=honey,s=1){
  const b=4+round(3*sin(5*t))
  at(x,y,s,()=>{
    for(const d of [-1,1])for(const n of [-1,1]){
      const u=(26+b)*d,v=(26+b)*n
      rect(u-2,v-2,-14*d,5,col);rect(u-2,v-2,5,-14*n,col)
    }
  })
}
function studioKit(api){
  let ttl=0,last='',won=false,hit=null,hold=0
  function say(s){if(s!==last&&!won){api.say(s);last=s}}
  return {
    ok(x,y,n=0,msg='',color=honey){
      if(won)return
      hit={x,y,good:true};ttl=.68
      api.fx(x,y,color);api.tone([60,64,67,71,74,76,79,83][n%8],.22)
      if(msg)say(msg)
    },
    no(x,y,msg){
      if(won)return
      hit={x,y,good:false};ttl=.97;api.tone(43,.12);api.tone(38,.12,.083);say(msg)
    },
    paint(dt,msg){
      if(ttl>0){
        ttl=max(0,ttl-dt)
        if(hit && ttl>(hit.good?.33:.55)){
          const f=(hit.good?.68:.97)-ttl
          const x=cap(hit.x+sin(f*38)*(hit.good?0:5),25,575),y=cap(hit.y-40*f,26,324)
          dot(x,y,17,cocoa)
          if(hit.good)heart(x,y,3.3,mint)
          else{line(x-6,y-6,x+6,y+6,rose,4);line(x-6,y+6,x+6,y-6,rose,4)}
        }
      }
      if(!ttl)say(msg)
      if(hold){
        hold=max(0,hold-dt)
        if(!hold)api.win()
      }
    },
    // Briefly leave a completed picture or dish on screen before the lantern appears.
    finish(seconds=0,message=''){
      if(won)return
      if(message)say(message)
      won=true;hold=seconds
      if(!hold)api.win()
    },
    get done(){return won}
  }
}
function creamPlate(x,y,a,b,col='#e5fff6'){
  oval(x,y+7,a+4,b+3,'#50233d91');oval(x,y+3,a+3,b+2,cocoa)
  oval(x,y,a,b,col);oval(x,y,a-7,b-6,'#60aaa9')
  oval(x,y,a-11,b-9,'#b9e2cf');oval(x,y+2,a-16,b-12,milk)
}
function bun(x,y,z,type,t){
  at(x,y,z,()=>{
    const c1=type===2?'#ffabb7':type?honey:milk,c2=type===2?'#d45a6d':type?'#d4743a':'#edbc8a'
    oval(0,10,32,11,'#5d213f78');oval(0,0,32,23,cocoa);oval(0,0,29,20,c2);oval(-2,-4,27,16,c1)
    for(const d of [-1,1]){
      line(2*d,-18,12*d,-11,c2,4);line(7*d,-18,18*d,-14,c2,3)
      rect(9*d-2,-4,4,sin(t*3.4)>.953?2:7,cocoa);rect(15*d-4,4,7,4,'#f57e75')
    }
    rect(-3,4,6,3,cocoa);star(-17,-11,4,'#ffffff')
    if(type===2){
      rect(-8,-23,15,7,cocoa);rect(-6,-22,11,5,'#e33e53')
      for(let s of [-1,1]){dot(s*5,-24,5,cocoa);dot(s*5,-24,3,'#ff4455')}
      rect(-4,-22,8,6,'#ff4455')
    }else if(type){rect(-8,-23,16,5,cocoa);rect(-6,-23,12,3,'#73ce71');rect(1,-26,5,4,'#379251')}
  })
}
// 126 · A two-lane dim sum conveyor. The jaw closes a little after a tap.
registerNew({
 title:'The last dumpling',group:4,venue:59,icon:'🥟',
 art:['......GGg.....','...wwwwiGGi...','..wiwwiwwiwi..','.wwwiiiwwiwwi.','wwwwwwwwwwwwii','wwwkwwwwwwkwii','wwhwwkwwkwwhii','iwwwwkkkkwwiie','.iiwwwwwwwiie.','..eeiiiiieee..'],
 tags:'dumpling buns gyoza jiaozi mandu dim sum steam basket bao chopsticks baozi yum cha xiaolongbao har gow',
 clues:'dumplings|gyoza|dim sum|yum cha|jiaozi|chopsticks|bao buns|xiao long bao|xiaolongbao|mandu|steamed buns',
 example:'You said the last soup dumpling was mine. We split it with the edges of two spoons, and all the soup went down my sleeve.',
 story:'Two rows of steamers go by our table one more time.',
 ending:'We both reach for the last one and split it in half.',
 goal:'Tap a belt as the next bun reaches the chopsticks. Fill the ticket in pairs. A wrong filling costs that pair.',
 demo:[[.48,300,139],[1.53,300,264],[2.45,300,267],[3.42,300,139],[4.25,300,263]],
 build(api){
  const k=studioKit(api),order=[0,2,0,1,2,0],lanes=[[0,1,0,1,0,1,1,0],[2,0,0,2,0,2,0,2]]
  const yy=[142,272],space=110,rate=api.easy?75:97
  let n=0,p=0,grab=null,delay=0
  function items(i){
    return lanes[i].map((color,j)=>({color,j,x:mod(300+space*j+(i?160-p: p-58)+72,space*8)-72}))
  }
  function tap(x,y){
    if(k.done||grab||delay>0||y<69)return
    grab={i:y<208?0:1,u:0,bun:null}
  }
  return {tap,draw(t,dt){
    delay=max(0,delay-dt);p+=dt*(rate+min(n,5)*(api.easy?3:7))
    if(grab){
      let a=grab;a.u+=dt
      if(a.u>=.12 && a.bun===null){
        const b=items(a.i).find(v=>Math.abs(v.x-300)<(api.easy?47:36))
        a.bun=b||false
        if(!b || b.color!==order[n]){
          const resend=b&&n%2===1
          if(resend)n--
          k.no(300,yy[a.i],!b?'Catch them between the chopsticks.':resend?'Wrong filling. Try that pair again.':'Find the bun in the highlighted box.')
          a.bun=false;delay=.63
        }else{
          n++;k.ok(300,yy[a.i],n,'Caught it! '+n+' of 6')
        }
      }
      if(a.u>.48){grab=null;if(n===6)k.finish(.46,'Six steaming buns, ready to share.')}
    }
    wood(85,'#905244','#e39a59','#6e303b')
    for(let i=0;i<2;i++){
      const y=yy[i],a=grab?.i===i?grab:null
      rect(0,y-48,600,96,cocoa);rect(0,y-42,600,83,'#56516c')
      for(const b of items(i)){
        if(b.x< -54||b.x>654)continue
        const x=b.x
        rect(x-53,y-37,106,72,'#3b3951',8)
        for(const d of [-1,1])rect(x-41,y+27*d,82,3,'#9b7b7b')
        oval(x,y+14,47,22,cocoa);oval(x,y+12,44,21,'#d38c46')
        oval(x,y+3,45,23,honey);oval(x,y+3,38,17,'#a8573c')
        rect(x-22,y+25,44,4,'#ffbf65')
        if(a?.bun?.j!==b.j)bun(x,y-7+sin(t*3+b.j)*2,1,b.color,t+b.j)
      }
      const close=a?min(1,a.u/.12)*cap((.48-a.u)*9):0,lift=a?smooth((a.u-.12)/.36):0
      const tip=y-38+32*close-57*lift
      for(let d of [-1,1]){
        line(300+d*32,y-65,300+d*(38-18*close),tip,cocoa,11)
        line(300+d*32,y-65,300+d*(38-18*close),tip,'#ffca82',6)
        rect(294+d*32,y-62,12,7,redJam)
      }
      if(a?.bun)bun(300,y-9-70*lift,1-lift*.65,a.bun.color,t)
      repeat(2,j=>{const x=268+j*64;rect(x,y+42,6,11,honey)})
      if(api.easy||!n)pulse(300,y-2,t,honey,1.35)
    }
    plaque(300,34,396,51,'#ffe8b8')
    for(let i=0;i<6;i++){
      const x=145+i*62
      if(i===n){rect(x-28,8,56,51,cocoa,6);rect(x-24,12,48,43,'#ee8250',5)}
      if(i<n)heart(x,34,4,fir);else bun(x,35,.66,order[i],t)
    }
    k.paint(dt,n+' / 6   ·   '+(['White bun on either belt','Gold bun on top','Pink bun on the bottom'][order[n]]||'Ready to share'))
  }}
 }
})
// 127 · The cooling rotor and the heat of the stove both have inertia.
registerNew({
 title:'First crack',group:4,venue:20,icon:'🫘',
 art:['.......bccb..','.....cddeedc.','...cddcceidcb','..cdcbbcdedcb','.cdcclbcdedcb','.ccblbddddcb.','cblbcdddccb..','bbbcddcccb...','lbbcccccbb...','.llbbbbb.....'],
 tags:'coffee beans espresso roasting bean roastery grinding grinder french press barista latte mocha cafe specialty cafe flat white cortado',
 clues:'coffee beans|roasted coffee|coffee roaster|roastery|barista|espresso machine|coffee grinder|flat white|cortado|coffee grounds|pour over|coffee tasting',
 example:'We ducked into that tiny roastery for the smell of coffee beans. You went home with a paper bag on which the barista had drawn our bicycles.',
 story:'The first beans begin to crackle in the brass drum.',
 ending:'Your cup gets the little saucer with the chipped rose.',
 goal:'Hold to fan the beans. Release to warm them. Keep the needle in the mint zone for ten seconds total.',
 demo:[[.45,462,207,462,207,.19],[1.7,462,207,462,207,.4],[2.55,462,207,462,207,.45],[3.45,462,207,462,207,.46],[4.33,462,207,462,207,.47],[5.15,462,207,462,207,.6]],
 build(api){
  const k=studioKit(api),power=api.easy?.67:1,zone=api.easy?.202:.141
  let heat=.35,v=0,fan=false,active=false,elapsed=0,roast=0,rot=0
  return {tap(){fan=active=true},up(){fan=false},draw(t,dt){
    const center=.53+.106*sin(elapsed*.89)
    if(active && !k.done){
      elapsed+=dt
      v+=((fan?-.48:.39+.062*sin(elapsed*1.5))*power-v)*min(1,dt*6.8)
      heat=cap(heat+dt*v,.015,.985)
      if(Math.abs(heat-center)<zone){
        let old=floor(roast*.5);roast+=dt
        if(floor(roast*.5)>old)k.ok(230,139,old+1,'A warm, nutty crackle.')
        if(roast>=10){fan=false;k.finish(1.04,'The first cup is yours.')}
      }
    }
    rot+=dt*(fan?15:2.7)
    wood(245)
    // Brass drum with moving beans behind its front glass.
    plaque(216,177,260,219,'#ac5937')
    for(let d of [-1,1]){
      rect(203+d*116,241,28,71,cocoa,8);rect(201+d*116,249,32,21,'#dd8964',6)
      rect(204+d*135,123,24,73,cocoa,7);rect(210+d*135,129,10,53,honey,3)
    }
    dot(215,165,114,cocoa);dot(215,165,108,'#dc8d51');dot(215,163,100,'#ffe699');dot(215,165,89,'#853f4a');dot(215,165,83,cocoa)
    for(let j=0;j<12;j++)dot(215+95*cos(PI*j/6),165+95*sin(PI*j/6),4,tea)
    for(let j=0;j<26;j++){
      const a=PI*2*j/26+t*(1.6+j%4*.2),r=36+31*sin(j*2.8)**2
      const x=215+r*cos(a),y=168+r*sin(a)*.82
      at(x,y,1,()=>{
        oval(0,0,14,9,cocoa);oval(0,0,12,7,roast>7?'#954433':roast>3?'#cd7839':'#e7ae62')
        line(-9,2,1,-2,tea,2);line(1,-2,9,0,tea,2)
      },-a*1.7)
    }
    for(let j=0;j<3;j++)at(215,165,1,()=>{rect(0,-4,80,9,'#b76c54');rect(0,-2,71,3,'#ffc770')},2.094*j+t*1.4)
    dot(215,165,15,tea);dot(215,165,10,honey)
    for(let j=0;j<8;j++){
      const x=131+24*j,f=.52+.32*heat+.18*sin(t*12+j),h=36*f
      oval(x,287,12,8,'#54263a');oval(x,285-h/3,10,h/2,'#ff5a3f');oval(x,286-h/5,6,h/3,honey)
    }
    steam(220,57,t,5)
    plaque(472,163,152,236,'#46777d')
    tag(472,74,116,k.done?'Ready!':ceilTime(10-roast),cocoa,milk,21)
    dot(472,163,66,cocoa);dot(472,163,59,'#23425b')
    if(k.done){
      at(469,174,1,()=>{
        oval(0,26,48,11,'#c18565');oval(0,24,46,9,milk)
        dot(32,-7,18,milk);dot(32,-7,10,'#23425b')
        rect(-33,-27,65,50,'#85c5c4',15);rect(-30,-25,58,43,'#f5efcb',14)
        oval(0,-27,33,11,milk);oval(0,-26,28,7,tea)
        heart(0,-1,3.6,redJam)
        steam(-3,-33,t,2)
      })
      tag(472,254,130,'For you',honey,cocoa,18)
    }else{
      for(let j=0;j<4;j++)at(472,163,1,()=>{
        oval(29,-8,25,13,'#3aa5a7');oval(27,-12,25,12,fan?mint:'#86d5cd')
      },rot+j*PI/2)
      dot(472,163,12,cocoa);dot(472,163,8,honey)
      tag(472,254,130,fan?'Fanning':'Hold to fan',fan?honey:cocoa,fan?cocoa:milk,18)
    }
    plaque(300,326,500,42,cocoa)
    rect(66,316,468,20,'#e6654c',6);rect(66,316,468*center,20,'#5887d7',6)
    rect(66+(center-zone)*468,316,zone*936,20,mint)
    const needle=66+468*heat
    rect(needle-5,307,10,37,cocoa);rect(needle-2,306,4,37,milk)
    k.paint(dt,!active?'Hold to start the fan':heat>center+zone?'Too hot · Hold to cool':heat<center-zone?'Too cool · Let go to warm':'Just right · '+floor(roast)+' of 10 seconds')
  }}
  function ceilTime(v){return max(0,Math.ceil(v))+' sec'}
 }
})
// 128 · Simulate a topological sort of the noodles visible on the bowl.
registerNew({
 title:'One noodle at a time',timed:false,group:4,venue:59,icon:'🍝',
 art:['..i...i...i...','...i.i.....i..','..i...i...i...','....wwrrgg....','..zyywwyqqyz..','.zeyzzzyzzyye.','wwwwwwwwwwwwww','jjsjjBjjjBjjjs','.jBjsjjsjsjjB.','..BBBBBBBBBB..','....ssjjjs....','....CCCCCC....'],
 tags:'noodles noodle ramen spaghetti pasta soba udon pho mee lo mein yakisoba laksa hand pulled linguine fettuccine',
 clues:'ramen noodles|noodle shop|pasta night|spaghetti|linguine|soba noodles|udon|ramen bar|hand pulled noodles|pho|lo mein|laksa',
 example:'At the ramen bar you tried to teach me to slurp one noodle at a time. I made an impressive noise and splattered your white shirt with broth.',
 story:'The chef has tied supper in a knot.',
 ending:'We save the longest noodle to share.',
 goal:'Tap the end of a noodle that has nothing lying across it. Lift all the noodles in three bowls.',
 demo:[[.6,94,217],[1.51,95,85],[2.39,94,151],[3.39,90,282]],
 build(api){
  const k=studioKit(api)
  const perm=[[2,0,3,1],[3,4,2,0,1],[4,2,5,1,3,0]],levels=[[3,1,0,2],[0,2,4,1,3],[1,3,4,0,5,2]]
  const colors=['#ffd35c','#fe846c','#96df82','#ffe9ad','#85f0da','#f5a2ca']
  let roundNo=0,live=levels[0].slice(),lift=null,flash=-1,ttl=0
  const py=i=>184+(i-(perm[roundNo].length-1)/2)*(perm[roundNo].length===4?66:51)
  const right=i=>perm[roundNo][i]
  function blockers(j){
    return live.slice(live.indexOf(j)+1).filter(i=>(j-i)*(right(j)-right(i))<0)
  }
  function tap(x,y){
    if(lift||k.done||ttl>.74)return
    const side=x<300
    if(Math.abs(x-300)<143){k.no(x,y,'Tap one end of the noodle at the rim.');return}
    const i=[...live].reverse().find(j=>Math.abs(mix(py(j),py(right(j)),cap((x-88)/424))-y)<(api.easy?31:25))
    if(i===undefined)return
    const over=blockers(i)
    if(over.length){
      flash=over.at(-1);ttl=1.05
      k.no(side?88:512,py(side?i:right(i)),'Another noodle crosses over it. Lift that one first.')
    }else{
      lift={i,q:0};live.splice(live.indexOf(i),1);ttl=0
      k.ok(x,y,5-live.length,'Lifted cleanly!')
    }
  }
  return {tap,draw(t,dt){
    ttl=max(0,ttl-dt)
    if(lift){
      lift.q+=dt*2.5
      if(lift.q>=1){
        lift=null
        if(!live.length){
          if(roundNo===2)k.finish()
          else live=levels[++roundNo].slice()
        }
      }
    }
    wood(111,'#99624d','#d39967','#6f3d40')
    creamPlate(300,185,294,162)
    oval(300,185,268,138,'#b55435');oval(300,183,265,132,'#eea552')
    for(let i=0;i<34;i++){
      const x=300+sin(8*i)*235*sin(i),y=183+cos(i)*119
      rect(x,y,8,5,i%2?'#8fc44d':'#cd6227')
      oval(x+12,y-5+sin(t*3+i),6,3,'#ffe7979c')
    }
    steam(300,94,t,6)
    const paint=(j,q)=>{
      const f=smooth(q),y=py(j)-f*345,Y=py(right(j))-f*345
      const ready=live.includes(j)&&!blockers(j).length,hint=(api.easy&&ready)||(ttl&&j===flash)
      const color=colors[j]
      function noodle(w,col,dy){
        let a=88,b=y+dy
        for(let u=1;u<=24;u++){
          const X=88+424*u/24,V=mix(y,Y,u/24)+sin(PI*u/24)*(5*sin(t+u*.77+j)+23*f)+dy
          line(a,b,X,V,col,w);a=X;b=V
        }
      }
      noodle(24,'#64354277',4);noodle(22,cocoa,0);noodle(15,color,0);noodle(4,'#fff4bca9',-3)
      for(const [x,h] of [[88,y],[512,Y]]){
        dot(x,h,22,cocoa);dot(x,h,18,color);dot(x,h,13,milk)
        rect(x-5,h-5,11,11,tea);rect(x-2,h-2,6,5,color)
        if(hint)pulse(x,h,t,mint,.83)
      }
    }
    for(const j of live)paint(j,0)
    if(lift)paint(lift.i,lift.q)
    tag(300,24,162,'Bowl '+(roundNo+1)+' of 3')
    k.paint(dt,'Tap a strand that lies on top · '+live.length+' left')
  }}
 }
})
// 129 · Build each layer close enough to keep the tall club sandwich stable.
registerNew({
 title:'The double decker',group:4,venue:56,icon:'🥪',
 art:['...eeeeeee...','.eiiwwiwiiee.','diiiiiiiiiiid','diiiiiwiiiiid','cdddddeddeddc','gGggqgGgqqgGg','.rrRhrrrRhrR.','yyyyyyzzzyyyy','..bcccbcccb..','gGggqqgGqgGgg','iiieeeeeeeeee','.cdddcdcdddc.'],
 tags:'sandwich BLT sub deli burger cheeseburger lunch sandwich shop picnic ham cheese tomato lettuce grilled cheese burgers',
 clues:'sandwich|sandwiches|blt|burger|cheeseburger|hamburger|deli|subway sandwich|grilled cheese|burger joint',
 example:'Our first apartment had one plate, so you made us a sandwich with three storeys and cut it right down the middle. We ate it sitting on the kitchen floor.',
 story:'A whole lunch party has turned up with one plate.',
 ending:'You put a little flag on top and cut it down the middle.',
 goal:'Tap to drop each moving layer into the guide above your sandwich. Stack all nine. Misses get another try.',
 demo:[[.94,300,180],[2.23,300,170],[3.47,300,149],[4.68,300,142]],
 build(api){
  const k=studioKit(api),layers=[0,1,2,3,4,1,3,2,5]
  const stack=[300],pickY=68
  let tick=0,fall=null,toast=0,misses=0
  function piece(x,y,j,angle=0){
    at(x,y,1,()=>{
      if(j===-1||j===5||j===4){
        rect(-91,-12,182,27,cocoa,13);rect(-87,-10,174,21,'#c55d2b',9)
        rect(-85,-11,171,16,'#ffaf50',8);rect(-78,-11,156,6,'#ffdb80')
        if(j===5){
          oval(0,-9,89,28,cocoa);oval(0,-9,85,24,'#ed933e');oval(-5,-17,72,15,'#ffbe53')
          for(let i=0;i<12;i++)rect(11*i-63,-24+10*sin(i*5.2),7,3,milk)
        }
      }else if(j===0||j===2){
        for(let i=0;i<9;i++){
          const X=-83+i*21,Y=sin(i*4)*3
          oval(X,Y,15,12,cocoa);oval(X,Y-1,13,10,j?'#da3343':'#25834c');oval(X,Y-3,12,5,j?'#ff7060':'#aade63')
        }
      }else if(j===1){
        rect(-87,-11,174,26,cocoa,11);rect(-84,-8,168,19,'#80382e',7)
        for(let i=0;i<14;i++)rect(-79+i*12,-7,8,9+4*sin(i*2.1),'#b95f39',3)
      }else{
        rect(-93,-9,186,17,cocoa,4);rect(-90,-6,180,11,'#ffe054')
        for(let a of [-54,23]){
          poly(cocoa,a-28,8,a+5,20,a+31,8);poly('#ffcc42',a-29,2,a+4,17,a+31,2)
        }
      }
    },angle)
  }
  const top=()=>stack.at(-1),tolerance=()=>api.easy?56:43+min(3,misses)*5
  const moving=()=>300+192*sin(tick-PI/2)
  function tap(){
    if(fall||k.done||stack.length>9)return
    fall={x:moving(),u:0,miss:Math.abs(moving()-top())>tolerance()}
    api.tone(53,.08)
  }
  return {tap,draw(t,dt){
    const n=stack.length-1,ty=273-18*n
    if(!fall)tick+=dt*(api.easy?1.42:1.67)*(1+.045*n)
    toast=max(0,toast-dt)
    wood(262)
    creamPlate(300,310,240,34)
    // Tomato salt shaker and kitchen helper.
    at(57,289,1,()=>{
      rect(-20,-54,40,60,cocoa,8);rect(-17,-49,34,51,'#e59c9b',5);rect(-13,-35,26,35,milk,5)
      rect(-20,-59,40,20,cocoa,7);rect(-16,-57,32,14,'#7eafbf',6)
      for(let i=-1;i<=1;i++)dot(i*8,-51,2,cocoa)
      text('S',0,-16,18,tea)
    })
    pilot(537,280,1.7,toast||k.done?'cheer':'idle',-1)
    if(n<9){
      rect(0,9,600,9,cocoa)
      rect(0,11,600,4,'#ffcb6a')
      if(!fall){
        rect(moving()-11,6,22,17,cocoa,5)
        rect(moving()-7,8,14,12,'#659696',5)
        line(moving(),21,moving(),57,cocoa,7)
        line(moving(),21,moving(),57,'#ffcc83',3)
      }
      rect(top()-tolerance(),86,tolerance()*2,ty-85,'#30183355')
    }else{
      const x=top(),y=26+sin(t*4)*4
      line(x,22,x,128,cocoa,9);line(x,22,x,127,honey,4)
      poly(cocoa,x,20,x+68,y+10,x+52,y+26,x+68,y+46,x,64)
      poly(redJam,x+3,25,x+60,y+13,x+46,y+26,x+60,y+42,x+3,60)
      heart(x+25,43,3,milk)
      for(const d of [-1,1])star(x+95*d,76+15*sin(t*6+d),10,milk)
    }
    tag(531,30,92,n+' / 9')
    for(let i=0;i<stack.length;i++)piece(stack[i],291-i*18+toast*11*sin(i*.5+toast*19),i?layers[i-1]:-1)
    const width=tolerance(),hit=Math.abs(moving()-top())<=width
    if(n<9){
      const gate=hit?mint:honey
      rect(top()-width,ty-12,width*2,23,'#3018369c')
      for(const d of [-1,1]){
        const X=top()+d*width
        for(let y=ty-12;y>=86;y-=13)rect(X-1,y,3,7,'#fff6d89c')
        rect(X-3,ty-15,6,29,cocoa);rect(X-2,ty-14,4,27,gate)
      }
      if(fall){
        const f=fall;f.u+=dt*2.65
        const y=mix(pickY,ty,min(1,f.u)**2),m=max(0,f.u-1),dir=f.x>=top()?1:-1
        piece(f.x+dir*m*190,y+m*m*350,layers[n],dir*m)
        if(f.u>=1&&!f.miss){
          stack.push(cap(mix(top(),f.x,.65),180,420));k.ok(f.x,ty,n,'Nice and steady.');toast=.31
          tick=n%2?0:PI;fall=null;misses=0
          if(stack.length===10)k.finish(1.08,'Nine layers and a little flag!')
        }else if(f.u>1.7){
          k.no(f.x,ty,'Aim the little triangle between the posts.')
          tick=n%2?PI:0;fall=null;misses++
        }
      }else{
        piece(moving(),pickY,layers[n])
        poly(cocoa,moving()-13,86,moving()+13,86,moving(),102)
        poly(gate,moving()-9,88,moving()+9,88,moving(),98)
        if(hit)star(moving()+105,pickY,8,mint)
      }
    }
    k.paint(dt,'Stacked '+n+' of 9 · Tap as the pointer turns mint')
  }}
 }
})
// 130 · The charcoal basket slides below the skewers, heating just the downward face.
registerNew({
 title:'Satay at sundown',group:4,venue:3,icon:'🍢',
 art:['..........c.','.......dddc.','......cychh.','......bcdhc.','.....gbcb...','..dddqG.....','.cdohdg.....','.bcccdb.....','..bcbb......','.ec.........','ec..........','c...........'],
 tags:'barbecue barbeque grill grilled satay skewers bbq kebabs satay street food chicken wings campfire cookout Singapore night hawker stalls',
 clues:'barbecue|grilling|bbq|barbeque|grill|satay|kebab|skewers|cookout|chicken wings|barbecue pit|charcoal',
 example:'At the satay stalls on Boon Tat Street, you counted our empty skewers twice. The extra one was mine. You let me have your last piece of cucumber anyway.',
 story:'The last order of satay is for the two cooks.',
 ending:'Three sticks and two bowls of peanut sauce, just for us.',
 goal:'Slide the coals under a skewer. Tap the skewer to flip at the mint marks, then tap again to serve. Grill three.',
 demo:[[.45,300,298,134,299,.58],[2.95,134,168]],
 build(api){
  const k=studioKit(api),xs=[136,300,464],pieces=xs.map(()=>({face:0,heat:0,flip:0}))
  let x=300,target=300,drag=null,lit=false,count=0
  const duration=api.easy?3.6:3.12,low=api.easy?.53:.59
  function tap(u,y){
    if(k.done)return
    if(y>=250){drag=u;if(lit)target=cap(u,90,510);return}
    const i=xs.findIndex(a=>Math.abs(u-a)<73)
    if(i<0)return
    const p=pieces[i]
    if(p.face===2||p.flip>0)return
    if(p.heat<low){k.no(xs[i],154,'Keep it over the coals until the meter reaches mint.');return}
    p.face++;p.heat=0;p.flip=.42
    const done=p.face===2
    k.ok(xs[i],127,i+(done?4:1),done?'Straight onto the plate.':'Turned! Now the other side.')
    if(done&&++count===3)k.finish(.86,'Supper is served!')
  }
  function move(u){
    if(drag===null)return
    if(Math.abs(u-drag)>21)lit=true
    if(lit)target=cap(u,90,510)
  }
  return {tap,move,up(u){
    move(u)
    if(drag!==null&&!lit)k.no(x,298,'Slide the tray along its rail to light it.')
    drag=null
  },draw(t,dt){
    x+=cap(target-x,-495*dt,495*dt)
    wood(241)
    rect(36,80,528,182,cocoa,17);rect(45,91,510,160,'#4a3040',8)
    for(let j=0;j<16;j++)rect(54+32*j,96,22,145,'#301a33',6)
    if(lit)for(let j=-4;j<=4;j++){
      const f=sin(t*9+j*2),y=224+f*6
      glow(x+j*14,y,32,'#f97935');oval(x+j*14,y,10,16+f*7,'#ed5536')
      oval(x+j*14,y+4,6,10+f*6,honey)
    }
    for(let i=0;i<5;i++){
      rect(41,99+i*34,518,8,'#7e6267');rect(41,99+i*34,518,3,'#c38777')
    }
    for(let i=0;i<3;i++){
      const X=xs[i],p=pieces[i],dist=Math.abs(X-x)
      p.flip=max(0,p.flip-dt)
      if(lit&&dist<67&&p.face<2&&!p.flip){
        p.heat+=dt/duration
        if(p.heat>1){p.heat=0;p.flip=.46;k.no(X,138,'A little too crispy. Try this side again.')}
        steam(X,112,t,3)
      }
      const done=p.face===2,hot=p.heat>=low
      if(done){
        plaque(X,167,114,137,'#2d6a68');heart(X,151,6,mint);text('Served',X,197,21,milk)
      }else{
        at(X,161-29*sin(p.flip*PI/.42),max(.09,Math.abs(cos(p.flip*PI/.42))),()=>{
          rect(-6,-105,12,191,cocoa,6);rect(-3,-102,6,183,'#ffdc94')
          for(let j=0;j<4;j++)at(0,-63+j*36,1,()=>{
            rect(-38,-16,76,35,cocoa,10)
            const warm=p.heat>.3
            rect(-34,-13,68,29,p.heat>.90?tea:hot?'#ae4b2b':warm?'#ea7542':'#f79385',8)
            rect(-30,-10,54,6,hot?'#ffa645':'#ffc399',5)
            for(let a=0;a<4;a++)rect(-24+a*14,-10+(a%2)*3,5,17,hot?'#5b2a38':'#c0543a')
            rect(-30,11,56,6,j%2?'#b4cf47':'#ffcb54')
          },.09*sin(j*9))
        },0,1)
        if(hot)pulse(X,157,t,mint,1.63)
      }
      tag(X,28,139,done?'Ready':hot?(p.face?'Serve now':'Flip now'):'Side '+(p.face+1),hot?mint:cocoa,hot?cocoa:milk,19,32)
      if(!done){
        bar(X-61,52,122,p.heat,p.heat<low?honey:mint)
        if(!hot)rect(X-61+122*low,52,122*(1-low),14,'#2b8f7c')
        rect(X-61+122*low,47,5,24,mint);rect(X+58,47,5,24,rose)
      }
    }
    rect(50,293,500,14,cocoa,6);rect(56,297,488,5,'#bd805b')
    plaque(x,298,142,65,'#963937')
    for(let j=-3;j<=3;j++){
      const X=x+j*18
      rect(X-8,272,16,20,cocoa,5);rect(X-6,274,12,9,lit?honey:'#d8865c',4)
    }
    text(lit?'Slide coals':'Move coals',x,312,19,milk)
    k.paint(dt,count+' / 3 served · '+(lit?'Tap to turn or serve in the mint zone':'Slide the coals to light them'))
  }}
 }
})
// 131 · These dough blisters squish into dimples. Their shadows show the relative size.
registerNew({
 title:'Flour on your nose',group:4,venue:8,icon:'🍞',timed:false,
 art:['..ddddddddd..','.diyiiiiiied.','diyiwwwwiieed','ceiiwwwwiieed','bcwiwwwwwiecb','.bwiwwwwwiec.','.biwwiweiiec.','.biwiwiwiiec.','.biiiiiiiiec.','.cceeeeeeecc.','..bbbbbbbbb..'],
 tags:'sourdough bread loaf yeast knead flour rolls baking homemade gluten bakery breadmaking focaccia buns dough',
 clues:'bread dough|sourdough|baking bread|bread making|breadmaking|bread roll|loaf|loaves|yeast|kneading|focaccia|bread flour',
 example:'You named our sourdough starter Dave and packed it in the car before either of us remembered the suitcases. For a week every loaf tasted faintly of the seaside.',
 story:'Dave the sourdough starter has been up all night.',
 ending:'Three small loaves cool on the windowsill beside Dave.',
 goal:'Press the dough bubbles from largest to smallest. A press leaves a dimple. Get three loaves ready for the oven.',
 demo:[[.6,269,209],[1.46,405,158],[2.3,168,132],[2.95,398,259]],
 build(api){
  const id=this.id,k=studioKit(api),boards=[
    [[168,132,36],[269,209,64],[405,158,52],[398,259,26]],
    [[174,228,48],[246,117,30],[318,211,61],[425,248,24],[400,111,39]],
    [[172,220,34],[219,119,51],[304,239,44],[329,131,27],[440,191,60],[233,276,20]]
  ]
  let stageN=0,removed=[],pressed=-1,wrong=-1,warn=0,ripple=0,bake=0,activeTime=0
  const largest=()=>boards[stageN].reduce((m,item,i)=>removed.includes(i)?m:m<0||item[2]>boards[stageN][m][2]?i:m,-1)
  function tap(x,y){
    if(k.done||bake||ripple>.23)return
    const i=boards[stageN].findIndex(([u,v,r],j)=>!removed.includes(j)&&near(x,y,u,v,max(28,r+5)))
    if(i===-1)return
    if(i!==largest()){warn=.92;wrong=i;k.no(x,y,'Look for a bigger bubble first.');return}
    pressed=i;removed.push(i);ripple=.38;warn=0;activeTime=0
    k.ok(x,y,removed.length,'A little pocket for the butter.',milk)
    if(largest()<0)bake=1.18
  }
  return {tap,draw(t,dt){
    ripple=max(0,ripple-dt);warn=max(0,warn-dt);activeTime+=dt
    if(bake){
      bake=max(0,bake-dt)
      if(!bake){
        if(stageN===2)k.finish()
        else{stageN++;removed=[];activeTime=0}
      }
    }
    wood(97)
    plaque(300,194,477,285,'#d78c50','#62343a')
    border(73,64,454,261,'#a8543a')
    for(let j=0;j<135;j++){
      const r=194+32*sin(j)
      rect(300+cos(j*3.7)*r,199+sin(j*3.7)*r*.61,4+j%7,3+j%6,'#fff5d4bc')
    }
    const golden=k.done||(bake&&bake<.89)
    at(300,191,1+.026*sin(ripple*19),()=>{
      oval(0,8,214,137,'#78343886');oval(0,0,213,135,tea)
      oval(0,0,208,131,golden?'#a84c2d':'#e0954b')
      oval(-2,-7,203,122,golden?'#e98b31':'#f7c677')
      oval(-6,-12,193,113,golden?'#fda844':'#ffe2a1')
      for(let j=0;j<53;j++){
        const x=sin(j*4)*175,y=cos(j*4)*103*sin(j*1.42)
        rect(x,y,7,3,golden?'#b95e29':'#dda773')
      }
    })
    boards[stageN].forEach(([x,y,r],i)=>{
      if(removed.includes(i)){
        const d=r*.54+((pressed===i)?r*ripple:0)
        oval(x,y,d,d*.64,milk);oval(x,y-4,d,d*.63,golden?'#ae582d':'#d3924e')
        oval(x,y-1,d*.75,d*.43,golden?'#e68b38':'#efb860')
        if(golden)rect(x-8,y-8,18,10,'#ffcd4b',3)
      }else{
        const u=x+(warn&&wrong===i?4*sin(t*38):0),v=y+2*sin(t*2+i)
        oval(u,v+6,r+3,r*.9,'#a352339c')
        dot(u,v,r,'#b76b36');dot(u,v-1,r-3,'#edac57')
        dot(u-1,v-3,r-6,'#ffe9b2')
        oval(u-.25*r,v-.42*r,r*.4,r*.17,milk)
        dot(u+r*.22,v-r*.4,max(2,r*.06),milk)
        if(i===largest()&&(warn||api.easy||activeTime>5))pulse(u,v,t,fir,r/29)
      }
    })
    // Dave in a glass jar, with his striped cloth cap.
    at(48,276,1,()=>{
      rect(-30,-38,60,87,cocoa,10);rect(-26,-35,52,80,'#b3ded0',8)
      rect(-23,-18+3*sin(t),46,58,'#f0ba79',6);rect(-24,-25+3*sin(t),48,16,milk,7)
      rect(-33,-49,66,20,tea,5)
      for(let i=0;i<5;i++)rect(-29+13*i,-46,7,22,rose)
      rect(-17,-6,34,20,milk,4)
      for(let s of [-1,1])dot(s*8,3,3,cocoa)
      rect(-2,8,5,2,redJam)
    })
    for(let i=0;i<3;i++){
      if(i<stageN||i===stageN&&golden)pixelCharm(badgeSymbol(id),555,113+i*70,64,t)
      else{dot(555,113+i*70,22,cocoa);text(i+1,555,113+i*70,21,milk)}
    }
    if(golden)steam(325,102,t,5)
    tag(300,29,157,'Loaf '+(stageN+1)+' of 3')
    k.paint(dt,bake?'Here comes the butter!':'Press the biggest bubble · '+(boards[stageN].length-removed.length)+' left')
  }}
 }
})
// 132 · The tray follows the hand with inertia. Stretch the tether too far and the tea sloshes.
registerNew({
 title:'Tea on wheels',group:4,venue:56,icon:'🫖',
 art:['......y.......','.....iyi......','..iwwwwwwii...','wwwssssssswii.','w.wswjssjswiii','.wwsjsssjwii.i','..wsssjsswii.i','..wwssjsswiii.','...jwwwwwwii..','....BBBBBB....'],
 tags:'afternoon tea clotted cream biscuits scones kettle teapot trolley tea time teacup tea party high tea teahouse',
 clues:'afternoon tea|high tea|scones|tea trolley|tea party|teapot|teahouse|tea ceremony|clotted cream',
 example:'At afternoon tea you let me try jam first on one scone and cream first on the other. I still think the best one was the half of yours you handed me under the table.',
 story:'Three cups need a gentle ride across the long table.',
 ending:'The last cup arrives with both sugar cubes aboard.',
 goal:'Drag the trolley gently to the mint star. Keep the cord short and let the cup catch up. Serve three cups.',
 demo:[[.5,85,218,494,132,2.71]],
 build(api){
  const k=studioKit(api),routes=[[85,218,494,132],[493,252,91,106],[80,111,509,248]]
  let x=85,y=218,X=x,Y=y,drag=null,n=0,wait=0,spill=0,jerk=0
  function tap(u,v){
    if(k.done||wait||spill)return
    if(!near(x,y,u,v,73)){k.no(x,y,'Start by holding the teacup.');return}
    drag=[x-u,y-v]
  }
  function move(u,v){if(drag){X=cap(u+drag[0],54,546);Y=cap(v+drag[1],84,286)}}
  function up(u,v){
    if(!drag)return
    move(u,v);drag=null
    X=x;Y=y;jerk=0
  }
  return {tap,move,up,draw(t,dt){
    const [a,b,targetX,targetY]=routes[n]
    const speed=api.easy?210:163-n*12,limit=api.easy?106:82
    if(wait){
      wait=max(0,wait-dt)
      if(!wait){
        if(n===2)k.finish()
        else{n++;[x,y]=routes[n];X=x;Y=y}
      }
    }else if(spill){
      spill=max(0,spill-dt)
      if(!spill){x=X=a;y=Y=b}
    }else if(drag){
      const r=Math.hypot(X-x,Y-y),q=min(1,dt*9,speed*dt/max(.01,r))
      x+=(X-x)*q;y+=(Y-y)*q
      jerk=r>limit?jerk+dt:max(0,jerk-2*dt)
      if(jerk>.22){
        k.no(x,y,'A splash! Slow down or lift to rest.')
        drag=null;spill=.65;jerk=0;X=x;Y=y
      }else if(near(x,y,targetX,targetY,33)&&r<limit*.83){
        k.ok(x,y,n+1,'Tea and two sugars.');wait=.86;drag=null;x=X=targetX;y=Y=targetY
      }
    }
    wood(68,'#c17450','#fac886','#87404a')
    // Gingham tea cloth edged with tiny buttonhole stitches.
    for(let i=0;i<20;i++)for(let j=0;j<9;j++){
      rect(i*30,77+j*30,30,30,(i+j)%2?'#e69c8e':i%2?'#c4696d':'#ffdabe')
    }
    for(let i=0;i<50;i++)for(let y0 of [85,337])rect(i*12,y0,8,3,milk)
    // The table's jam jars and a bun on a saucer.
    creamPlate(307,287,66,49);bun(307,287,1.28,0,t)
    for(let j=0;j<2;j++){
      const u=217+j*166
      rect(u-26,265,52,47,cocoa,9);rect(u-22,268,44,40,j?milk:'#ba3749',7)
      oval(u,267,26,10,cocoa);oval(u,266,22,8,j?'#ffe59b':'#ee687b')
      heart(u,291,3,j?tea:milk)
    }
    dot(targetX,targetY,56,fir);dot(targetX,targetY,51,mint);dot(targetX,targetY,39,'#58b6ac')
    for(let j=0;j<12;j++)dot(targetX+44*cos(j*PI/6),targetY+44*sin(j*PI/6),3,milk)
    star(targetX,targetY,17+3*sin(t*5),milk)
    for(let i=1;i<11;i++){
      const u=mix(x,targetX,i/11),v=mix(y,targetY,i/11)
      dot(u,v,4,fir);dot(u,v,2,mint)
    }
    const r=Math.hypot(X-x,Y-y)
    if(drag){line(x,y,X,Y,cocoa,11);line(x,y,X,Y,r>limit?rose:honey,6);dot(X,Y,13,cocoa);dot(X,Y,9,milk)}
    at(x,y,1,()=>{
      oval(0,19,58,33,'#71364272')
      for(let d of [-1,1]){dot(33*d,31,13,cocoa);dot(33*d,29,8,honey)}
      plaque(0,9,112,42,'#67b1a4')
      dot(33,-13,19,cocoa);dot(33,-13,15,milk);dot(33,-13,9,tea)
      oval(0,-8,37,28,cocoa);oval(0,-10,33,26,'#73afbb')
      rect(-36,-34,72,29,cocoa,7);rect(-32,-31,64,30,'#d4f5e6')
      oval(0,-33,36,13,cocoa);oval(0,-33,33,10,milk);oval(0,-32,28,6,'#995337')
      heart(0,-8,3.3,redJam);steam(0,-38,t,2)
    },spill?.49:cap((X-x)*.003,-.22,.22))
    if(!drag&&!wait&&!spill&&!k.done)pulse(x,y-8,t,honey,1.83)
    if(spill)for(let i=0;i<6;i++)dot(x+(i*21-50)*(.7-spill)*2,y-34-93*sin((.65-spill)*4+i*.25),6,tea)
    tag(119,35,194,'Cup '+(n+1)+' of 3')
    plaque(408,36,301,45,cocoa)
    bar(278,29,260,r/limit,r>limit?redJam:r>limit*.7?honey:mint)
    k.paint(dt,wait?'Delivered!':drag?(r>limit?'Pause your hand!':'Keep the meter below red'):'Drag the trolley toward the mint star')
  }}
 }
})
// 133 · One continuous chain per pull, with gravity and a guaranteed legal refill.
registerNew({
 title:'Penny sweets',timed:false,group:4,venue:58,icon:'🍬',
 art:['rhr........rhr','Rhh..wiii..hhr','rp.wwwhhwi..pr','.rwwhhrwwiiR..','..ihhrwwiih...','..ihrwwiiiir..','.r.iwwiiihi.r.','rhp.iihhie..ph','hrh.........hr'],
 tags:'candy candies sweets gummies lollies sweet shop sugar jelly beans gummy bears sweets taffy pick mix',
 clues:'candy shop|candy store|pick and mix|sweet shop|gummies|gummy bears|jelly beans|taffy|penny sweets|candy jar',
 example:'We took turns filling a paper bag at the penny sweet shop. I only noticed on the bus that you had picked out every green gummy bear for me.',
 story:'The corner shop has one paper bag left.',
 ending:'There are exactly enough green ones to share.',
 goal:'Drag through three or more matching sweets. Turn corners but skip diagonals. Bag 24 in all.',
 demo:[[.4,74,81,225,81,.88],[1.8,376,79,526,79,1]],
 build(api){
  const k=studioKit(api),cols=7,rows=4
  const grid=[0,0,0,2,1,1,1,2,1,0,2,0,0,3,2,1,1,3,3,0,3,2,0,1,3,0,3,3]
  const cx=i=>74+i%cols*75,cy=i=>81+floor(i/cols)*74
  const neighbor=(i,j)=>Math.abs(cx(i)-cx(j))+Math.abs(cy(i)-cy(j))<=75&&i!==j
  let path=[],drag=false,count=0,fall=0,last=null,turns=0
  const drops=grid.map(()=>0)
  function sample(x,y){
    const i=grid.findIndex((_,j)=>near(x,y,cx(j),cy(j),api.easy?38:32))
    if(i<0)return
    if(path.length>1&&path.at(-2)===i){path.pop();api.tone(55,.09);return}
    if(!path.length||(!path.includes(i)&&grid[i]===grid[path[0]]&&neighbor(i,path.at(-1)))){
      path.push(i);api.tone(56+min(path.length,10)*2,.11)
    }
  }
  function move(x,y){
    if(!drag)return
    const steps=max(1,Math.ceil(Math.hypot(x-last[0],y-last[1])/18))
    for(let j=1;j<=steps;j++)sample(mix(last[0],x,j/steps),mix(last[1],y,j/steps))
    last=[x,y]
  }
  function up(x,y){
    if(!drag)return
    move(x,y);drag=false
    if(path.length<3){
      if(path.length)k.no(x,y,'Link three matching sweets along an edge.')
      path=[];return
    }
    turns++;count+=path.length
    k.ok(x,y,path.length%8,path.length+' sweets in the bag.');fall=.41
    for(let col=0;col<cols;col++){
      const old=repeat(rows,r=>(rows-1-r)*cols+col).filter(i=>!path.includes(i))
      for(let r=0;r<rows;r++){
        const i=(rows-1-r)*cols+col,a=old[r]
        if(a!==undefined){grid[i]=grid[a];drops[i]=cy(i)-cy(a)}
        else{grid[i]=floor(rnd(turns*37+i*31+1,i+1)*4);drops[i]=(rows-old.length)*74}
      }
    }
    path=[]
    const legal=grid.some((v,i)=>grid.filter((u,j)=>u===v&&neighbor(i,j)).length>=2)
    if(!legal)grid[0]=grid[1]=grid[2]
    if(count>=24)k.finish(1.1,'All bagged up for the walk home.')
  }
  function sweet(x,y,v,t){
    at(x,y,1,()=>{
      if(v===0){
        for(const s of [-1,1]){
          rect(15*s-5,-4,12,9,cocoa)
          rect(20*s-6,-13,12,26,cocoa,4)
          rect(20*s-4,-10,8,20,'#ff8797',4)
        }
        dot(0,0,20,cocoa);dot(0,0,17,redJam)
        for(let i=-1;i<=1;i++)line(-7+i*9,10,6+i*9,-9,milk,4)
      }else if(v===1){
        for(const s of [-1,1]){dot(12*s,-15,8,cocoa);dot(12*s,-15,5,'#88da7a')}
        rect(-19,-17,38,38,cocoa,14);rect(-16,-15,32,32,'#45b478',10)
        rect(-13,-14,26,19,'#99e87c',8)
        dot(-6,-5,2,cocoa);dot(6,-5,2,cocoa);oval(0,3,6,4,milk);dot(0,2,2,cocoa)
      }else if(v===2){
        poly(cocoa,0,-24,23,0,0,24,-23,0)
        poly('#70a6ff',0,-19,18,0,0,19,-18,0)
        poly('#c1faff',0,-19,0,0,-18,0);poly('#6660bd',18,0,0,19,0,0)
      }else{
        dot(0,0,22,cocoa);dot(0,0,19,'#e07d32');dot(-2,-2,17,honey)
        dot(0,0,9,cocoa);dot(0,0,5,'#864659')
      }
      star(-9,-12,3+sin(t*3),milk)
    },.07*sin(t*3+x))
  }
  return {tap(x,y){if(!fall&&!k.done){drag=true;last=[x,y];sample(x,y)}},move,up,draw(t,dt){
    fall=max(0,fall-dt)
    plaque(300,191,530,298,'#843c57')
    for(let i=0;i<grid.length;i++){
      const x=cx(i),y=cy(i)
      rect(x-34,y-33,68,66,path.includes(i)?mint:'#f8bc8e',10)
      rect(x-31,y-28,62,58,path.includes(i)?'#66ccb7':'#ffe5b9',8)
    }
    for(let j=1;j<path.length;j++){
      const a=path[j-1],b=path[j]
      line(cx(a),cy(a),cx(b),cy(b),fir,15)
    }
    for(let i=0;i<grid.length;i++){
      const y=cy(i)-drops[i]*smooth(fall/.41)
      if(y>32)sweet(cx(i),y,grid[i],t+i)
    }
    if(k.done){
      at(300,188+94*smooth(fall/.41),1,()=>{
        oval(0,97,112,19,'#4b23438a')
        rect(-83,-50,166,148,cocoa,10)
        rect(-78,-45,156,136,'#935a42',9)
        for(let i=0;i<5;i++)sweet(-57+i*28,-56-33*sin(i*PI/4),i%4,t)
        poly(cocoa,-90,-40,89,-40,76,100,-76,100)
        poly('#ef944a',-84,-35,84,-35,71,95,-71,95)
        poly('#ffe2a0',-84,-35,59,-35,46,95,-71,95)
        for(let j=0;j<9;j++)rect(-78+j*15,-33,7,125,'#f4ad68')
        dot(-7,25,45,cocoa);dot(-7,25,40,milk)
        sweet(-7,27,1,t)
      })
    }
    tag(300,25,222,count+' of 24'+(path.length?'   +'+path.length:'   ·   Pick & mix'))
    k.paint(dt,count+' of 24 · Drag a chain of matching sweets')
  }}
 }
})
// 134 · Completed rows, columns and each bento compartment must contain one of every roll.
registerNew({
 title:'Bento for the train',timed:false,group:2,venue:59,icon:'🍣',
 art:['...rhhrrrhhr..','..rhhrrrhhrrr.','.rhhrrrhhrrrh.','rhhrrrhhrrrhhR','RRRRRRRRRRRRRR','.wwwiwkkiwwwi.','.wiwwwkkwiwwi.','.wwiwwkkwwwii.','..iiiekkieei..'],
 tags:'sushi sashimi bento maki nigiri Japanese food salmon rolls soy sauce rice seaweed lunch omakase restaurant',
 clues:'sushi|sashimi|nigiri|bento|maki rolls|salmon roll|omakase|sushi train|sushi bar|sushi date',
 example:'On the train to Kyoto we opened our bento boxes and traded my two salmon rolls for your egg ones. We still order sushi that way, even at home.',
 story:'Two wooden lunch boxes are waiting for the express.',
 ending:'Every compartment has both our favorites.',
 goal:'Choose a roll, then tap an empty spot. No repeats in a row, column or small box. Pack two lunches.',
 demo:[[.56,470,294],[1.08,127,75],[1.75,470,144],[2.25,254,77]],
 build(api){
  const k=studioKit(api),ID=this.id
  const layouts=[
    [0,1,0,3, 2,3,4,0, 1,0,3,4, 3,4,0,2],
    [2,0,1,0, 0,3,2,4, 3,0,0,1, 0,1,3,0]
  ]
  let lunch=0,b=layouts[0].slice(),pick=1,ouch=[],shake=0,ready=0,blocked=-1
  const x=i=>126+65*(i%4)+(i%4>=2?10:0)
  const y=i=>77+65*floor(i/4)+(i>=8?10:0)
  const region=i=>floor(i/8)*2+floor(i%4/2)
  const conflicts=(i,v)=>b.flatMap((p,j)=>p===v&&j!==i&&(i%4===j%4||floor(i/4)===floor(j/4)||region(i)===region(j))?[j]:[])
  function roll(v,X,Y,t){
    if(v===1)pixelCharm(badgeSymbol(ID),X,Y,55,t)
    else if(v===2){
      dot(X,Y,23,cocoa);dot(X,Y-2,20,'#185551');dot(X,Y-3,16,milk);dot(X,Y-3,11,'#7dbe53')
      rect(X-7,Y-8,11,10,'#fa7052',3);rect(X+2,Y+1,6,4,'#fbcc55')
    }else if(v===3){
      rect(X-23,Y-16,46,35,cocoa,8);rect(X-19,Y-10,38,24,milk,6)
      rect(X-24,Y-19,48,20,cocoa,5);rect(X-21,Y-16,42,14,'#ffc442',4)
      rect(X-19,Y-14,37,4,'#fff092');rect(X-5,Y-16,10,30,'#214455')
    }else if(v===4){
      poly(cocoa,X-26,Y-12,X+7,Y-11,X+8,Y+19,X-23,Y+22)
      rect(X-20,Y-9,39,27,'#ef8c62',9);rect(X-18,Y-7,36,23,'#f9f4dc',8)
      poly(cocoa,X-19,Y-19,X+17,Y-20,X+29,Y+8,X+10,Y+7,X-20,Y-1)
      rect(X-18,Y-16,34,14,'#bc7dd4',5);rect(X-14,Y-13,26,5,'#f8c7eb');rect(X+13,Y-5,9,9,'#bc7dd4')
    }
  }
  function tap(X,Y){
    if(ready||k.done)return
    if(X>396){
      const j=floor((Y-31)/75)
      if(j>=0&&j<4){pick=j+1;api.tone(65+j*3,.12);shake=0}
      return
    }
    const i=b.findIndex((_,idx)=>inside(X,Y,x(idx),y(idx),69,69))
    if(i===-1)return
    if(layouts[lunch][i]){k.no(x(i),y(i),'The chef packed that roll. Try an empty spot.');return}
    if(b[i]===pick){b[i]=0;shake=0;blocked=-1;api.tone(50,.14);return}
    ouch=conflicts(i,pick)
    if(ouch.length){shake=1;k.no(x(i),y(i),'That roll is already in its row, column or box.');return}
    shake=0;b[i]=pick;k.ok(x(i),y(i),pick,'Packed!')
    blocked=b.findIndex((value,j)=>!value&&[1,2,3,4].every(v=>conflicts(j,v).length))
    if(b.every(Boolean))ready=.88
  }
  return {tap,draw(t,dt){
    if(ready){
      ready=max(0,ready-dt)
      if(!ready){if(lunch===1)k.finish();else{b=layouts[++lunch].slice();pick=1}}
    }
    shake=max(0,shake-dt)
    wood(155)
    plaque(229,180,291,291,'#823d38')
    for(let i=0;i<16;i++){
      const X=x(i),Y=y(i),bad=shake&&ouch.includes(i)
      const hint=api.easy&&!b[i]&&!conflicts(i,pick).length
      rect(X-31,Y-31,62,62,bad?'#ff8070':hint?mint:layouts[lunch][i]?'#f1b365':'#ffebb1',7)
      if(i===blocked)pulse(X,Y,t,redJam,.91)
      if(b[i])roll(b[i],X+(bad?sin(t*33)*4:0),Y,t)
      else{dot(X,Y,8,'#c48151');dot(X,Y,5,hint?mint:milk)}
    }
    for(let j=1;j<=4;j++){
      const Y=69+75*(j-1)
      plaque(470,Y,103,60,j===pick?mint:milk)
      roll(j,470,Y,t+j)
      if(j===pick)poly(mint,389+5*sin(5*t),Y,409,Y-12,409,Y+12)
    }
    tag(229,21,168,'Box '+(lunch+1)+' of 2',cocoa,milk,17,29)
    const spaces=b.filter(a=>!a).length
    k.paint(dt,blocked>=0?'Blocked spot · Tap your roll again to clear it':'Box '+(lunch+1)+' of 2 · '+spaces+(spaces===1?' spot left':' spots left'))
  }}
 }
})
// 135 · Real beam motion reveals the difference between two portions.
registerNew({
 title:'The croissant scale',timed:false,group:2,venue:8,icon:'🥐',
 art:['....ccdddc....','..dcdeyyedcd..','.deccdyzecded.','cddeccddcdeddc','dcyeedddceyecd','dyeec....cyezd','zeec......ceez','.zo........oz.','.c..........c.'],
 tags:'croissants pastry pâtisserie patisserie bakery baker pastries butter breakfast morning bakery window boulangerie bakeries danish pain chocolat',
 clues:'croissant|croissants|pastry shop|patisserie|boulangerie|pain au chocolat|bakery window|pastries|danish pastry',
 example:'The woman at the bakery gave us three croissants for the price of two. We kept breaking the third one into smaller halves, trying to make the other person take the bigger piece.',
 story:'The baker promises to pack two equally heavy bags.',
 ending:'Both bags weigh the same, right down to the last flake.',
 goal:'Tap pastries to switch sides until both pans weigh the same. Balance three batches. The numbers show grams.',
 demo:[[.72,300,307],[2.06,110,307],[2.81,338,307]],
 build(api){
  const k=studioKit(api),id=this.id
  const batches=[[35,15,25,25,30],[28,14,32,20,12,22],[33,49,28,17,41,23,27]]
  let number=0,side=[],tilt=0,winWait=0
  const weights=()=>batches[number]
  const load=s=>weights().reduce((a,w,i)=>side[i]===s?a+w:a,0)
  const cx=i=>300+(i-(weights().length-1)/2)*76
  function setup(){side=weights().map((_,i)=>i%2?1:-1);tilt=cap((load(1)-load(-1))/82,-1,1)}
  setup()
  function tap(x,y){
    if(winWait||k.done)return
    const j=weights().findIndex((_,i)=>inside(x,y,cx(i),300,75,99))
    if(j===-1){k.no(300,291,'Tap a numbered pastry along the bottom.');return}
    const before=Math.abs(load(1)-load(-1))
    side[j]*=-1
    const gap=Math.abs(load(1)-load(-1))
    api.tone(gap<before?65:54,.17)
    if(gap===0){winWait=1.07;k.ok(300,162,number+3,'Even down to the last crumb.')}
  }
  return {tap,draw(t,dt){
    if(winWait){
      winWait=max(0,winWait-dt)
      if(!winWait){if(number===2)k.finish();else{number++;setup()}}
    }
    const gap=load(1)-load(-1),goal=cap(gap/82,-1,1)
    tilt+=(goal-tilt)*min(1,dt*7)
    wood(226)
    plaque(300,155,38,173,'#d08945');plaque(300,232,126,23,'#b76a31')
    line(150,86-29*tilt,450,86+29*tilt,cocoa,16);line(150,85-29*tilt,450,85+29*tilt,honey,9)
    dot(300,86,25,cocoa);dot(300,86,20,honey);dot(300,86,11,tea)
    if(winWait||k.done)heart(300,86,4,mint)
    for(const s of [-1,1]){
      const X=300+150*s,Y=86+29*tilt*s,col=s===1?'#4670af':'#b73a4a'
      for(const d of [-1,1]){
        line(X,Y,X+91*d,Y+88,cocoa,8)
        line(X,Y,X+91*d,Y+88,honey,4)
      }
      dot(X,Y,9,cocoa);dot(X,Y,6,milk)
      oval(X,Y+91,98,16,cocoa);oval(X,Y+88,96,12,honey)
      const bits=weights().filter((_,j)=>side[j]===s)
      for(let i=0;i<bits.length;i++){
        const stack=floor(i/3),width=min(3,bits.length-3*stack)
        pixelCharm(badgeSymbol(id),X+(i%3-(width-1)/2)*48,Y+70-stack*22,48,t+i)
      }
      tag(X,Y+112,116,load(s)+' g',col,milk,22,38)
      tag(X,29,97,s===1?'Right':'Left',col,milk,19)
    }
    tag(300,29,148,'Batch '+(number+1)+' of 3')
    for(let i=0;i<weights().length;i++){
      const X=cx(i),s=side[i],col=s===1?'#4670af':'#b73a4a'
      plaque(X,298,62,86,col)
      pixelCharm(badgeSymbol(id),X,276,49,t)
      text(weights()[i],X,314,23,milk)
      poly(milk,X+15*s,332,X-2*s,326,X-2*s,338)
    }
    k.paint(dt,!gap?'Balanced!':(gap>0?'Right':'Left')+' is '+Math.abs(gap)+' g heavier'+(api.easy?' · Aim for '+(load(1)+load(-1))/2+' g each':''))
  }}
 }
})
// 136 · Thread small charms onto turning rings through the open brass notch.
registerNew({
 title:'The charm counter',group:4,venue:52,icon:'📿',
 art:['...yy..yy...','..yp....py..','.rr......rr.','yy........yy','pt........tp','pp........pp','yy........yy','.rr......rr.','..yy....yy..','....yyyy....','....hRRh....','....pRrp....','.....rr.....'],
 tags:'bracelet bracelets necklaces locket beads friendship bracelets charms jewelry jewellery trinket beadwork handmade silver pendant',
 clues:'beaded bracelet|friendship bracelet|bracelets|charm bracelet|matching bracelets|beading|beads|pendant|jewelry|jewellery|necklace|locket',
 example:'We made matching bracelets from the little drawer of loose beads by the till. You used one tiny mismatched star so we could tell whose was whose.',
 story:'Two silver bracelets turn on a jeweler’s stand.',
 ending:'A tiny star on mine and a tiny heart on yours.',
 goal:'Tap when empty loops cross the bottom notch. Finish two bracelets. Two misses in a row cost one charm.',
 demo:[[.81,300,304],[1.57,300,299],[2.39,298,292]],
 build(api){
  const k=studioKit(api),p=PI*2
  let phase=0,thread=[],jewels=[],current=0,wait=0,gap=0,dir=1,wrong=0,strikes=0
  function reset(){
    jewels=current?[0,1,0,0,1,0,1,0,0,1]:[0,0,0,1,1,0,1,1]
    gap=p/jewels.length;phase=-gap
    dir=1;thread=[];strikes=0
  }
  reset()
  function place(i){return phase-gap*i}
  function tap(){
    if(wait||wrong||k.done)return
    const id=mod(round(phase/gap),jewels.length)
    if(jewels[id] || Math.abs(mod(place(id)+PI,p)-PI)>gap*(api.easy?.44:.31)){
      wrong=.54;strikes++
      if(strikes>=2&&thread.length){
        const loose=thread.pop(),a=place(loose)
        jewels[loose]=0;strikes=0
        k.no(300+100*sin(a),156+100*cos(a),'A charm slipped off. Wait for a silver loop.')
      }else k.no(300,299,'Wait for an empty silver loop in the notch.')
      return
    }
    jewels[id]=2;thread.push(id);strikes=0
    k.ok(300,263,thread.length,'One more charm on the chain.')
    if(current&&thread.length===3)dir=-1
    if(jewels.every(Boolean))wait=.77
  }
  return {tap,draw(t,dt){
    if(wait){
      wait=max(0,wait-dt)
      if(!wait){if(current)k.finish();else{current=1;reset()}}
    }else phase=mod(phase+dir*dt*gap*(api.easy?.96:1.26)*(current?1.19:1),p)
    wrong=max(0,wrong-dt)
    wood(214,'#804248','#bd7657','#52273d')
    oval(300,291,188,27,'#40193688')
    plaque(300,168,314,289,'#1c424f','#733841')
    border(154,33,292,271,'#be7d58')
    for(let i=0;i<4;i++)star(i<2?169:431,i%2?285:50,6+sin(t*2+i),honey)
    for(let i=0;i<jewels.length*5;i++){
      const a=place(i/5)
      dot(300+100*sin(a),158+100*cos(a),6,'#835440');dot(300+100*sin(a),156+100*cos(a),4,honey)
    }
    for(let i=0;i<jewels.length;i++){
      const a=place(i),x=300+100*sin(a),y=156+100*cos(a),v=jewels[i]
      dot(x,y,24,cocoa);dot(x,y-2,20,v===2?'#ffa2a8':v?honey:'#e8f8fc')
      dot(x,y-1,15,v===2?'#d54769':v?'#da6b39':'#294156')
      if(v===1)star(x,y-2,11,milk)
      if(v===2)heart(x,y-2,3,milk)
      if(!v&&Math.abs(mod(a+PI,p)-PI)<=gap*(api.easy?.44:.31))glow(x,y,28,mint)
      rect(x-10,y-15,7,3,milk)
    }
    text(current?'Second':'First',300,139,22,milk)
    if(current&&!k.done){
      const x=300+dir*8*sin(t*4)
      line(x-12*dir,201,x+9*dir,201,mint,4)
      poly(mint,x+17*dir,201,x+3*dir,194,x+3*dir,208)
    }
    text(jewels.filter(v=>!v).length+' left',300,171,21,honey)
    for(const d of [-1,1]){
      const x=300+32*d
      rect(x-3,235,6,52,wrong?rose:mint);rect(x-4,282,-13*d,5,wrong?rose:mint)
    }
    dot(300,313,25,cocoa);dot(300,311,21,redJam);heart(300,311,4,milk)
    // Small wooden trays hold the next matching pair.
    for(let i=0;i<2;i++){
      const X=73+i*454
      plaque(X,266,88,80,'#814150')
      for(let j=0;j<4;j++){
        const x=X-17+j%2*34,y=248+floor(j/2)*33
        dot(x,y,14,cocoa);dot(x,y,11,[honey,rose,mint,'#bd97ff'][(i+j)%4]);dot(x,y,4,tea);rect(x-6,y-7,4,3,milk)
      }
    }
    k.paint(dt,'Bracelet '+(current+1)+' of 2 · Tap at an empty loop')
  }}
 }
})
// 137 · A leaded rose window. Offset rings share two short edges per outer pane.
registerNew({
 title:'Rose window',timed:false,group:2,venue:12,icon:'🪟',
 art:['.....yyy.....','...rRyyyRr...','..hrrzyzrrh..','.hhRrzyzrRhh.','.MMjjBBBjjMM.','ttmjByyyBjmtt','tmmjBy*yBjmmt','ttmjByyyBjmtt','.MjBBjjjBBjM.','.MpppzyzpppM.','..pprzyzrpp..','...rRyyyRr...','.....yyy.....'],
 tags:'stained glass mosaic stained glass windows cathedral craft colorful art church studio glass art glasswork light suncatcher',
 clues:'stained glass|mosaic|glasswork|rose window|church window|cathedral window|suncatcher|window art|glass painting',
 example:'The stained glass at the end of the chapel put a red spot on your coat. I stood beside you until the light moved and gave me a matching one.',
 story:'The afternoon sun needs a few more pieces of glass.',
 ending:'Little squares of color land on both our shoes.',
 goal:'Choose a color, then tap glass to fill it. Neighbors sharing an edge must differ. Tap a matching pane again to clear it.',
 demo:[[.61,221,110],[1.29,478,295],[1.89,282,146],[2.61,479,66],[3.24,348,181],[4.01,480,219],[4.62,284,291]],
 build(api){
  const k=studioKit(api),cx=221,cy=181,tau=PI/3
  const colors=['#ffd057','#ff7387','#73e9cf','#a291ff'],titles=['Sun','Heart','Leaf','Moon']
  const panes=Array(12).fill(-1)
  panes[2]=1;panes[6]=2
  const fixed=i=>i===6||i===2
  let color=1,flash=0,blocked=[],shine=-1,ttl=0,boxed=-1
  const mid=i=>(i%6+(i>=6?.5:0))*tau-PI/2
  const point=(a,r)=>[cx+cos(a)*r,cy+sin(a)*r]
  function neighbors(i){
    const b=i<6?0:6
    return [b+mod(i-1,6),b+mod(i+1,6),...(i<6?[6+i,6+mod(i-1,6),12]:[i-6,mod(i+1,6)])]
  }
  function conflict(i,v){return neighbors(i).filter(j=>(j===12?0:panes[j])===v)}
  function symbol(x,y,index,s){
    if(index===0)star(x,y,s,cocoa)
    if(index===1)heart(x,y,s*.29,cocoa)
    if(index===2)poly(cocoa,x-s,y+3,x,y-s,x+s,y-3,x,y+s)
    if(index===3){dot(x,y,s,cocoa);dot(x+s*.36,y-s*.3,s*.83,colors[3])}
  }
  function tap(X,Y){
    if(k.done)return
    if(X>=405){
      const j=floor((Y-27)/77)
      if(j>=0&&j<4){color=j;api.tone(63+j*4,.14);flash=0}
      return
    }
    const r=Math.hypot(X-cx,Y-cy)
    if(r<39||r>169)return
    const side=(Math.atan2(Y-cy,X-cx)+PI/2)/tau,idx=r<101?mod(round(side),6):6+mod(floor(side),6)
    if(fixed(idx)){k.no(X,Y,'The two brass pins hold these pieces in place.');return}
    if(color===panes[idx]){panes[idx]=-1;boxed=-1;api.tone(52,.1);return}
    blocked=conflict(idx,color)
    if(blocked.length){
      flash=.85;k.no(X,Y,'The same color touches this edge. Try another.');return
    }
    flash=0;ttl=.6;shine=idx;panes[idx]=color
    boxed=panes.findIndex((v,i)=>v===-1&&colors.every((_,j)=>conflict(i,j).length))
    k.ok(X,Y,color+1,'The light shines through.',colors[color])
    if(!panes.includes(-1))k.finish(1.28,'The sun shines through every pane.')
  }
  return {tap,draw(t,dt){
    flash=max(0,flash-dt);ttl=max(0,ttl-dt)
    // Lead outlines and translucent enamel.
    dot(cx,cy,173,cocoa);dot(cx,cy,168,'#cf8756');dot(cx,cy,162,'#632f45');dot(cx,cy,158,cocoa)
    for(let i=0;i<30;i++){const [x,y]=point(i*PI/15,164);dot(x,y,3,honey)}
    for(let i=0;i<12;i++){
      const a=mid(i),lo=i<6?41:101,hi=i<6?101:155
      const pts=[]
      for(let j=0;j<=6;j++)pts.push(...point(a+tau*(j/6-.5),hi))
      for(let j=6;j>=0;j--)pts.push(...point(a+tau*(j/6-.5),lo))
      const v=panes[i],warn=flash&&blocked.includes(i)
      poly(v<0?'#564765':colors[v],...pts)
      poly(v<0?'#fff2d921':'#fff2ce58',...point(a-tau/2,hi),...point(a,hi),...point(a-tau/2,lo))
      poly('#481e5245',...point(a+tau/2,hi),...point(a+tau/2,lo),...point(a,lo))
      for(let j=0;j<pts.length;j+=2)line(pts[j],pts[j+1],pts[(j+2)%pts.length],pts[(j+3)%pts.length],warn?'#ffffff':cocoa,warn?8:4)
      const [x,y]=point(a,(lo+hi)*.5)
      if(v>=0)symbol(x,y,v,11)
      else if(api.easy&&!conflict(i,color).length){dot(x,y,13,colors[color]);symbol(x,y,color,8)}
      else{dot(x,y,7,cocoa);dot(x,y,3,'#dcc2ab')}
      if(fixed(i)){const [u,v]=point(a+.27,(lo+hi)*.5);dot(u,v,7,cocoa);dot(u,v,4,honey)}
      if(i===boxed)pulse(x,y,t,rose,.71)
      if(i===shine&&ttl)star(x+17,y-10,15*ttl,milk)
      if(k.done)star(x+17,y-12,4+8*(.5+.5*sin(9*t+i)),milk)
    }
    dot(cx,cy,43,flash&&blocked.includes(12)?milk:cocoa);dot(cx,cy,37,honey)
    for(let i=0;i<8;i++){const [x,y]=point(i*PI/4,27);dot(x,y,4,'#d57e42')}
    symbol(cx,cy,0,15)
    for(let i=0;i<4;i++){
      const y=66+i*77
      plaque(484,y,151,55,i===color?milk:'#4a2841',i===color?honey:cocoa)
      dot(441,y,19,colors[i]);symbol(441,y,i,11)
      text(titles[i],503,y,20,i===color?cocoa:milk)
    }
    k.paint(dt,boxed>=0?'A pane is boxed in · Change a neighbor':'Fill '+panes.filter(v=>v<0).length+' more · Brass pins stay put')
  }}
 }
})
// 138 · Carry one live flame through the moving drafts, pausing under a glass hood.
registerNew({
 title:'A row of wishes',group:4,venue:15,icon:'🕯️',
 art:['....y...','...yy...','...yzz..','..zyyzz.','..oywzo.','...ozo..','....b...','.wiiiww.','.wpiiuw.','.wppppw.','.whrrhw.','.wppppw.','cddyyddc'],
 tags:'wax candle candles flame match candlelight candle making cozy wishes fire fireplace candlelit dinner vanilla scented candle',
 clues:'candles|candlemaking|candle making|scented candle|candlelight|candlelit|birthday wishes|candle shop|candle wax|vanilla candle',
 example:'When the power went out we lit every scented candle in your flat. The kitchen smelled like a pine forest selling cinnamon rolls.',
 story:'A little draft keeps sneaking through the window.',
 ending:'Five tiny flames make a whole room glow.',
 goal:'Drag the flame through the gaps to the next wick. Lift to rest. A draft returns you to the last wick. Light five.',
 demo:[[.5,60,249,157,96,1.07],[2,157,96,260,208,.93],[3.37,252,230,349,112,1.02]],
 build(api){
  const k=studioKit(api),wicks=[[60,249],[157,96],[252,230],[349,112],[449,235],[543,120]]
  const passage=api.easy?76:53
  let n=0,x=60,y=249,pressed=false,clock=0,grace=0,start=false
  const windowY=i=>170+52*sin(clock*(.9+i*.12)+2.9*i-.29)
  function flame(X,Y,t,s){
    glow(X,Y,56*s,'#ffbf51')
    at(X,Y,s,()=>{
      const a=sin(10*t)*4
      oval(0,-5,14,18,'#f95828');poly('#ff932a',-14,-9,a,-37,13,-10)
      oval(0,-5,10,15,honey);oval(0,-2,6,9,milk)
    },sin(t*7)*.085)
  }
  function blocked(X,Y){
    for(let i=0;i<5;i++){
      const center=(wicks[i][0]+wicks[i+1][0])/2
      if(Math.abs(center-X)<13&&Math.abs(Y-windowY(i))>passage)return true
    }
    return false
  }
  function reset(){
    ;[x,y]=wicks[n];pressed=false;grace=.34
    k.no(x,y,'The draft blew it back. Slip between the mint bars.')
  }
  function move(X,Y){
    if(!pressed||k.done)return
    const a=x,b=y,length=Math.hypot(X-x,Y-y)
    for(let i=1;i<=Math.ceil(length/5);i++){
      x=mix(a,X,min(1,5*i/length));y=mix(b,Y,min(1,5*i/length))
      if(blocked(x,y)){reset();return}
      const [u,v]=wicks[n+1]
      if(near(x,y,u,v,api.easy?36:30)){
        x=u;y=v;n++;pressed=false
        k.ok(u,v,n,'Lit '+n+' of 5. Pick up the flame again.')
        if(n===5)k.finish(1,'All five candles are glowing.')
        return
      }
    }
  }
  function tap(X,Y){
    if(k.done||grace)return
    if(near(x,y,X,Y,api.easy?52:42)){pressed=true;start=true}
    else k.no(x,y,'Start on the flame with a gold halo.')
  }
  return {tap,move,up(X,Y){move(X,Y);pressed=false},draw(t,dt){
    if(start)clock+=dt*(api.easy?.57:1)
    grace=max(0,grace-dt)
    if(pressed&&dt&&blocked(x,y))reset()
    wood(272)
    for(let i=0;i<5;i++){
      const X=(wicks[i][0]+wicks[i+1][0])/2,Y=windowY(i)
      for(const sign of [-1,1]){
        const a=Y+sign*passage
        const minY=sign>0?a:0,maxY=sign>0?360:a
        rect(X-10,minY,20,maxY-minY,'#86dce89a')
        rect(X-7,minY,3,maxY-minY,'#e4fff6da')
        for(let j=0;j<maxY-minY-12;j+=28){
          let u=minY+mod(j+clock*52,maxY-minY)
          rect(X-3,u,6,7,milk)
        }
        rect(X-13,a-3,26,6,cocoa);rect(X-9,a-3,18,4,mint)
      }
    }
    for(let i=0;i<wicks.length;i++){
      const [X,Y]=wicks[i],color=['#fe8e7d','#85dad3','#ef8bba','#baa0ee','#8dd58d','#fac25d'][i]
      oval(X,318,39,10,cocoa);oval(X,315,36,8,honey)
      rect(X-29,Y+9,58,307-Y,cocoa,10);rect(X-25,Y+14,50,298-Y,color,7)
      rect(X+14,Y+15,9,291-Y,'#51255152')
      oval(X,Y+14,25,7,milk);rect(X-16,Y+14,6,27,milk,3);rect(X+10,Y+17,7,16,milk)
      rect(X-2,Y-5,4,21,cocoa)
      heart(X,287,3.7,milk)
      if(i<=n && (x!==X||y!==Y))flame(X,Y,t+i,.81)
      else if(i===n+1){dot(X,Y,17,fir);star(X,Y,10+3*sin(5*t),mint);pulse(X,Y,t,mint,.81)}
    }
    flame(x,y,t,1)
    if(!pressed&&!k.done)pulse(x,y-5,t,honey,1.09)
    k.paint(dt,'Lit '+n+' / 5 · Drag the gold flame to the mint star')
  }}
 }
})
// 139 · The raised hammer previews a strike. Different timbers resist it differently.
registerNew({
 title:'Two left thumbs',timed:false,group:4,venue:61,icon:'🔨',
 art:['...ssssBB...','..sjjsjjjjB.','.BssjBBBjsjB','..BBjcc..BB.','....ccdd....','...cddd.....','..ccdd......','.ccdd.......','bcdd........','bcd.........','.b..........'],
 tags:'woodwork woodshop plank carpentry woodworking building homemade handmade DIY tools project hammer nails furniture ikea birdhouse shelves bookshelf shed workbench',
 clues:'carpentry|woodshop|woodworking|carpenter|hammer|birdhouse|building furniture|ikea|shelves|workbench|bookshelf|toolbox|built a shelf|diy project',
 example:'We built a birdhouse on the balcony. I hammered my thumb twice, and you painted the roof the exact shade of the bruise so I could take credit for picking the color.',
 story:'The roof needs four nails before the sparrows move in.',
 ending:'The sparrows inspect the porch and chirp their approval.',
 goal:'Pull up, then release to hammer. Aim the gold mark at the mint band. Use several blows per nail. Finish four.',
 demo:[[.59,151,245,150,99,.46],[1.52,149,242,151,174,.51],[3.07,266,241,265,103,.53],[4.18,266,241,265,106,.51]],
 build(api){
  const k=studioKit(api),xs=[117,239,361,483],targets=[105,93,121,110]
  const strength=[.49,.34,.56,.41],slack=api.easy?15:10
  let n=0,p=0,held=false,startY=0,height=0,swing=0,delay=0,shiver=0
  const depth=()=>height*strength[n]
  function pull(x,y){if(held)height=cap(startY-y,0,150)}
  function tap(X,Y){if(k.done||swing||delay)return;startY=Y;held=true}
  function up(X,Y){
    if(!held)return
    pull(X,Y);held=false
    if(height<11){k.no(xs[n],182,'Start low and drag upward for a bigger swing.');height=0;return}
    swing=.28
  }
  return {tap,move:pull,up,draw(t,dt){
    if(swing){
      swing=max(0,swing-dt)
      if(!swing){
        const x=xs[n]
        p+=depth();height=0;shiver=.22
        api.tone(44,.13)
        if(Math.abs(p-targets[n])<=slack){
          k.ok(x,231,n,'Flush with the board!');delay=.52;p=targets[n]
        }else if(p>targets[n]){
          k.no(x,235,'Too deep! Try a shorter stroke.')
          p=targets[n]*.48
        }else api.fx(x,231,honey)
      }
    }
    if(delay){
      delay=max(0,delay-dt)
      if(!delay){if(n===3)k.finish();else{n++;p=0}}
    }
    shiver=max(0,shiver-dt)
    wood(276)
    at(0,shiver*18*sin(t*89),1,()=>{
      plaque(300,265,553,107,'#c06940')
      for(let i=0;i<5;i++){
        rect(32,218+20*i,536,4,'#864128')
        for(let j=0;j<8;j++)rect(40+67*j,226+20*i+(j%2)*6,27+15*sin(i+j),2,'#f39858')
      }
      const h=233
      for(let i=0;i<4;i++){
        const x=xs[i],y=h-targets[i]+(i<n?targets[i]:i===n?p:0)
        oval(x,h+5,34,10,tea)
        if(i===n&&!k.done){rect(x-51,h-slack,102,2*slack,fir);rect(x-51,h-2,102,4,mint)}
        rect(x-8,y,16,max(3,h-y+1),cocoa)
        rect(x-5,y,10,max(1,h-y),i%2?'#ffb647':'#6c8fab')
        rect(x-4,y,3,max(1,h-y),milk)
        plaque(x,y,42,10,i%2?honey:'#bdd7e0')
        if(i<n||i===n&&(delay||k.done))heart(x,275,4,mint)
        else if(i===n){
          const mark=y+depth()
          if(height){
            const spot=Math.abs(mark-h)<=slack
            rect(x-46,mark-5,92,10,cocoa);rect(x-44,mark-2,88,4,honey)
            if(spot)for(const d of [-1,1])star(x+51*d,h,9,milk)
          }
          const lift=height*(swing?swing/.28:1)
          at(x,max(71,y-14-min(58,lift*.36)-(!height?7+3*sin(t*4):0)),1,()=>{
            rect(-16,-42,37,43,cocoa,8);rect(-12,-38,29,35,'#8da5bb',6)
            rect(-27,-15,55,17,cocoa,5);rect(-22,-12,45,11,'#cee2f1',4)
            rect(-15,-46,34,16,cocoa,5);rect(-10,-42,24,8,'#ebf5e5')
            const d=i>1?-1:1
            rect(12*d,-33,d*87,19,cocoa);rect(13*d,-29,d*81,11,'#ea9d54')
            rect(65*d,-33,d*32,19,'#994430');rect(70*d,-29,d*23,5,'#db774e')
          },(i>1?1:-1)*height*.0014)
        }
      }
    })
    if(!n&&!p&&!held&&!swing){
      const y=275+7*sin(t*5)
      for(const d of [-1,1]){
        const X=xs[n]+d*45
        rect(X-4,y-6,8,24,cocoa)
        poly(cocoa,X-14,y-3,X,y-18,X+14,y-3)
        rect(X-2,y-5,4,21,milk)
        poly(milk,X-8,y-5,X,y-13,X+8,y-5)
      }
    }
    tag(n<2?468:132,30,184,'Nail '+(n+1)+' of 4')
    bar(129,333,342,height/150,honey)
    k.paint(dt,'Nail '+(n+1)+' · '+(!height?'Pull up and release':Math.abs(p+depth()-targets[n])<=slack?'Right there! Let go.':p+depth()>targets[n]?'Ease down a little':'Another blow may be needed'))
  }}
 }
})
// 140 · A small working loom. Warp selections persist between each pass of the shuttle.
registerNew({
 title:'Over and under',timed:false,group:4,venue:52,icon:'🧶',
 art:['...uuuppp...','..uppppppr..','.uppppprppr.','uppppprpprrR','upprprppRrrR','uppprprrrRrR','pprppprRrrrR','.prprRrRrrR.','..prrRRrRR..','...rRRRRRrr.','..........rr'],
 tags:'weaving loom woven handmade fabric yarn thread shuttle embroidery knitting pattern crafting textile textile class weave tapestry rug scarf crochet blanket',
 clues:'loom|weaving|tapestry|shuttle|yarn shop|crochet|crocheting|weave|knit a scarf|woven rug|woven scarf|textiles',
 example:'At the weaving class you missed a stripe in your scarf. I missed the same stripe on mine so that when we sat side by side it would look deliberate.',
 story:'A tiny loom is making stripes for two winter scarves.',
 ending:'A thread of your favorite teal runs through both scarves.',
 goal:'Tap threads to match the sample above. Swipe along the bottom arrow to weave the row. Finish five rows.',
 demo:[[.5,237,109],[1.12,365,108],[1.71,94,303,490,303,.82],[2.91,172,125]],
 build(api){
  const k=studioKit(api)
  const rows=['01010','11011','10101','10001','00100']
  const raised=[0,0,0,0,0],X=i=>172+64*i
  let row=0,drag=false,from=0,progress=0,slide=0,warn=-1,ttl=0
  const right=()=>row%2===0
  function tap(x,y){
    if(slide||k.done)return
    if(y>257){
      if((right()&&x>213)||(!right()&&x<387)){k.no(right()?91:509,301,'Start at the little wooden shuttle.');return}
      drag=true;from=x;progress=0;return
    }
    const j=raised.findIndex((v,i)=>Math.abs(x-X(i))<32)
    if(j<0)return
    raised[j]=1-raised[j];api.tone(57+j*3,.13);warn=-1
  }
  function move(x,y){if(drag)progress=cap((x-from)*(right()?1:-1)/380)}
  function up(x,y){
    if(!drag)return
    move(x,y);drag=false
    if(progress<(api.easy?.43:.63)){progress=0;k.no(300,299,'Sweep the shuttle farther along the arrow.');return}
    const j=raised.findIndex((v,i)=>v!==+rows[row][i])
    if(j>=0){progress=0;ttl=1;warn=j;k.no(X(j),151,'Change the marked thread to match the top row.');return}
    progress=1;slide=.47;k.ok(300,226,row+2,'A stripe for each of us.')
  }
  return {tap,move,up,draw(t,dt){
    ttl=max(0,ttl-dt)
    if(slide){
      slide=max(0,slide-dt)
      if(!slide){if(row===4)k.finish();else{row++;progress=0}}
    }
    wood(276)
    plaque(300,175,403,243,'#8e433d')
    for(const sign of [-1,1]){
      const x=300+sign*204
      plaque(x,176,28,242,'#cd753a')
      for(let y of [89,248]){dot(x,y,8,cocoa);dot(x,y,5,honey)}
    }
    plaque(300,37,332,52,'#ffda8d')
    for(let i=0;i<5;i++){
      const x=X(i),want=+rows[row][i],v=raised[i]
      rect(x-25,19,50,37,want?fir:'#a33552',7)
      if(want)star(x,38,11,mint);else heart(x,38,3.1,milk)
      for(let j=0;j<5;j++)rect(x-23+10*j,71,6,188,v?'#6fc4af':'#ef8a8b')
      plaque(x,113,51,65,v?fir:'#ac3e54')
      if(v)star(x,113,13,mint);else heart(x,113,3.7,milk)
      if((ttl&&warn===i)||(api.easy&&want!==v))pulse(x,113,t,honey,1.05)
      for(let j=0;j<5;j++){
        const y=247-j*20
        if(j<row||(j===row&&(slide||k.done))){
          const shade=+rows[j][i]?'#3f9185':'#ed7275'
          rect(x-32,y-8,64,19,shade)
          for(let v=0;v<7;v++)line(x-31+9*v,y+6,x-24+9*v,y-5,+rows[j][i]?mint:'#ffd398',3)
        }
      }
    }
    plaque(300,302,492,52,tea)
    for(let j=0;j<8;j++){
      const x=141+j*44,d=right()?1:-1
      line(x-7*d,294,x+6*d,302,honey,4);line(x-7*d,310,x+6*d,302,honey,4)
    }
    const shuttleX=right()?96+408*progress:504-408*progress
    line(right()?96:504,302,shuttleX,302,mint,5)
    at(shuttleX,302,1,()=>{
      poly(cocoa,-54,0,-24,-23,24,-23,54,0,24,23,-24,23)
      poly(honey,-47,0,-23,-19,23,-19,47,0,23,19,-23,19)
      rect(-26,-10,52,20,tea,6)
      for(let i=0;i<7;i++)rect(-18+5*i,-8,4,16,i%2?'#64c3ac':mint)
    })
    k.paint(dt,'Row '+(row+1)+' / 5 · '+(raised.join('')===rows[row]?(right()?'Slide right':'Slide left'):'Tap threads to match the top'))
  }}
 }
})
// 141 · Each of the three stencils carries part of one little illustration.
registerNew({
 title:'Fresh off the press',timed:false,group:4,venue:21,icon:'👕',
 art:['..jBB....BBj..','.jssjBBBBjssj.','jsssjssssjsssj','jsjjssjjssjjsj','BB.jsrhhrsj.BB','...jshrrhsj...','...jssrhssj...','...jssssssj...','...jssssssj...','...jjjjjjjj...'],
 tags:'shirt shirts printing printmaking print shop silkscreen merch craft class matching tees design screenprint tie dye hoodie',
 clues:'screen print|screen printing|silkscreen|printmaking|matching shirts|matching hoodies|t shirts|tie dye|merch|t shirt design',
 example:'We printed matching T-shirts in the garage. One of the cats came out with its eyes a little to the left, so you called dibs on that one.',
 story:'Three screens and a blank shirt sit on the workbench.',
 ending:'A little ginger cat peeks out of the finished shirt.',
 goal:'Turn the frame to put its heart at top left. Drag the frame onto the four pins. Tap Print for each of three colors.',
 demo:[[.56,494,151],[1.18,242,158,298,193,.7],[2.4,491,242]],
 build(api){
  const k=studioKit(api),inkColors=['#4c4168','#f3813e','#ffcf62']
  const mask=[
    '....1.........1.....',
    '....11.......11.....',
    '....121.....121.....',
    '....12211111221.....',
    '....12222222221.....',
    '...1222322232221....',
    '...1222222222221....',
    '...1211222221121....',
    '...1222221222221....',
    '...1322212122231....',
    '....12222222221.....',
    '.....111111111..11..',
    '.....122233221.1221.',
    '.....122333321.1221.',
    '....12223333221.121.',
    '....122233332211221.',
    '....12223333222221..',
    '....1222333322111...',
    '...1221111111221....',
    '...1111.....1111....'
  ]
  const cx=232,cy=187
  const first=[[176,152,3],[288,223,2],[208,230,1]]
  let n=0,[x,y,r]=first[0],spin=0,drag=null,press=0,shine=0
  const good=()=>r===0&&Math.abs(x-cx)<(api.easy?24:12)&&Math.abs(y-cy)<(api.easy?24:12)
  function logo(layer){
    for(let j=0;j<20;j++)for(let i=0;i<20;i++)if(+mask[j][i]===layer+1)rect(i*7-70,j*7-70,7.2,7.2,inkColors[layer])
  }
  function tap(X,Y){
    if(k.done||press)return
    if(inside(X,Y,489,148,154,65)){r=(r+1)%4;spin=-PI/2;api.tone(63,.12);return}
    if(inside(X,Y,489,239,154,65)){
      if(!good()){k.no(486,230,r?'Turn the little heart to the top left.':'Slide the frame to cover all four pins.');return}
      x=cx;y=cy;press=1.03;spin=0;api.tone(50,.28);return
    }
    if(inside(X,Y,x,y,245,245))drag=[X-x,Y-y]
    else k.no(x,y,'Drag anywhere inside the square frame.')
  }
  function move(X,Y){if(drag){x=cap(X-drag[0],109,303);y=cap(Y-drag[1],110,251)}}
  return {tap,move,up(X,Y){
    move(X,Y)
    if(drag&&good()){x=cx;y=cy;api.tone(74,.13);shine=.5}
    drag=null
  },draw(t,dt){
    spin=min(0,spin+dt*9);shine=max(0,shine-dt)
    if(press){
      press=max(0,press-dt)
      if(!press){
        k.ok(cx+76,cy-57,n*2,'The ink is dry.')
        if(n===2)k.finish(1.08,'One little ginger cat, fresh from the press.')
        else{n++;[x,y,r]=first[n]}
      }
    }
    wood(94,'#a84f43','#e98954','#663449')
    at(cx,cy,1,()=>{
      poly(cocoa,-48,-158,-142,-142,-196,-61,-140,-23,-119,-45,-119,156,119,156,119,-45,140,-23,196,-61,142,-142,48,-158)
      poly(milk,-48,-152,-139,-136,-187,-63,-144,-33,-113,-58,-113,149,113,149,113,-58,144,-33,187,-63,139,-136,48,-152)
      oval(0,-148,49,29,'#cc8d62');oval(0,-151,42,24,cocoa)
      for(let i=-103;i<106;i+=14)rect(i,133,8,3,'#e9ad78')
      for(let i=0;i<n;i++)logo(i)
      if(!k.done){
        for(const sx of [-1,1])for(const sy of [-1,1]){
          dot(sx*88,sy*88,11,cocoa);dot(sx*88,sy*88,7,honey)
        }
        heart(-90,-114,3.6,redJam)
      }
    })
    if(press>.29 || (!press&&!k.done)){
      at(x,y,1-.24*sin(-spin*2),()=>{
        rect(-97,-97,194,194,'#5b344425')
        logo(n)
        border(-101,-101,202,202,cocoa,13)
        border(-98,-98,196,196,good()?mint:'#d47945',8)
        for(let i of [-1,1])for(let j of [-1,1]){
          dot(i*88,j*88,13,cocoa);dot(i*88,j*88,10,good()?mint:'#dac9af');dot(i*88,j*88,6,good()?honey:tea)
        }
        dot(-88,-88,18,cocoa);heart(-88,-88,3.8,rose)
      },r*PI/2+spin)
    }else at(cx,cy,1,()=>logo(n))
    if(press>.29){
      const y0=cy-87+smooth((1.03-press)/.74)*174
      plaque(cx,y0,167,15,fir);rect(cx-61,y0+7,122,6,mint)
    }
    if(shine)star(cx+77,cy-65,16*shine,mint)
    tag(490,52,143,'Ink '+(n+1)+' of 3')
    for(let i=0;i<3;i++){dot(449+i*41,92,15,cocoa);dot(449+i*41,92,11,inkColors[i]);if(i<n||k.done)star(449+i*41,92,7,milk)}
    if(k.done){
      for(let i=0;i<3;i++)heart(442+i*47,178+16*sin(t*7+i),4.5,rose)
      pet(490,285,2.75)
    }else{
      plaque(490,150,146,58,milk);text('Turn',490,151,23,cocoa)
      plaque(490,240,146,58,good()?mint:honey);text('Print',490,240,23,cocoa)
    }
    k.paint(dt,press?'One color at a time…':good()?'Lined up! Tap Print.':r?'Turn until the heart reaches top left':'Match the four pins')
  }}
 }
})
// 142 · Each strip is held by the seam below. Work downward to undo the tangle.
registerNew({
 title:'The quilt fort',timed:false,group:2,venue:15,icon:'🧩',
 art:['rrrrihhibjjj','ruuriuuiBssj','ruuriuuiBssj','rrrrihhibjjj','iiiiiiiiiiii','mttmzyyzphhp','mwwmzyyzpuup','mttmzyyzphhp','iiiiiiiiiiii','uuupssjjrrrh','upppssjjuuuh','ppppjjjjhhhh'],
 tags:'quilting quilts quilt patchwork blanket fort cushion movie sleepover blankets homemade fabric patch patterned bedspread pillows tapestry',
 clues:'quilt fort|blanket fort|quilt|quilting|patchwork|bedspread|pillow fort|sewing class',
 example:'We made a fort out of your grandmother’s quilt and the backs of two chairs. I could tell which pieces were your old school shirts by the tiny ink spots.',
 story:'Two miniature quilts have slipped along their seams.',
 ending:'One quilt makes a roof. The other makes a door.',
 goal:'Swipe a row left or right to match the little quilt. The next row moves too. Work from top to bottom. Fix both.',
 demo:[[.54,298,82,188,82,.4],[1.57,177,149,284,147,.49],[2.41,184,218,284,218,.41]],
 build(api){
  const k=studioKit(api),sets=[['01310','12421','14341','21212'],['30103','03130','30303','13131']]
  const colors=['#72c7b6','#f38a85','#8868bb','#f9cd66','#cc3c66']
  let index=0,offsets=[1,0,3,1],drag=null,slide=0,jump=0,wave=0,gone=0
  function tap(x,y){
    if(k.done||slide||gone)return
    const i=floor((y-54)/65)
    if(i>=0&&i<=3&&x<390)drag={i,x}
  }
  function move(x,y){if(drag)wave=cap(x-drag.x,-55,55)}
  function up(x,y){
    if(!drag)return
    move(x,y)
    const {i}=drag;drag=null
    if(Math.abs(wave)<(api.easy?14:22)){wave=0;k.no(188,86+65*i,'Swipe a little farther across one row.');return}
    jump=i;slide=.21
    const dir=Math.sign(wave)
    for(let j=i;j<=min(i+1,3);j++)offsets[j]=mod(offsets[j]+dir,5)
    wave=-dir*(64-Math.abs(wave))
    if(!offsets[i])k.ok(332,86+65*i,i+1,'That strip matches.');else api.tone(52+i*3,.14)
    if(offsets.every(a=>a===0))gone=.88
  }
  function patch(x,y,w,v){
    rect(x-w/2,y-w/2,w-1,w-1,colors[v])
    at(x,y,w/64,()=>{
      for(let i=-25;i<30;i+=12)for(let j of [-1,1]){
        rect(i,27*j,7,2,'#fff6c798');rect(26*j,i,2,7,'#fff6c798')
      }
      if(v===0){star(0,0,14,milk);dot(0,0,5,fir)}
      if(v===1)heart(0,0,4,milk)
      if(v===2){dot(-4,0,17,milk);dot(4,-6,16,colors[v])}
      if(v===3){for(let j=0;j<6;j++)dot(12*cos(j*PI/3),12*sin(j*PI/3),7,milk);dot(0,0,6,'#c9684c')}
      if(v===4)poly(milk,0,-18,18,0,0,18,-18,0)
    })
  }
  return {tap,move,up,draw(t,dt){
    if(gone){
      gone=max(0,gone-dt)
      if(!gone){if(index===1)k.finish();else{index++;offsets=[3,1,2,4]}}
    }
    if(slide){
      const p=slide;slide=max(0,slide-dt);wave*=slide/p
    }
    wood(267)
    plaque(198,184,340,279,'#59364e')
    const ctx=api.c
    ctx.save();ctx.beginPath();ctx.rect(38,54,320,260);ctx.clip()
    for(let i=0;i<4;i++){
      const moving=drag?drag.i:jump,delta=(i===moving||i===moving+1)?wave:0
      for(let j=-1;j<6;j++){
        const x=70+j*64+delta
        patch(x,86+i*65,64,+sets[index][i][mod(j-offsets[i],5)])
      }
    }
    ctx.restore()
    const first=offsets.findIndex(a=>a!==0)
    for(let i=0;i<4;i++){
      const y=86+65*i
      if(!offsets[i]){dot(376,y,12,fir);star(376,y,7,mint)}
      else if(i===first){
        poly(honey,10,y-11,25,y,10,y+11)
        if(api.easy)text(offsets[i]>2?'→':'←',377,y,27,milk)
      }
    }
    plaque(490,169,175,147,cocoa)
    for(let i=0;i<4;i++)for(let j=0;j<5;j++)patch(426+j*32,121+i*32,32,+sets[index][i][j])
    tag(490,68,151,'Match this')
    tag(197,23,174,'Quilt '+(index+1)+' of 2')
    pet(471,323,1.65)
    k.paint(dt,first<0?'A snug fit.':'Swipe row '+(first+1)+' · Each swipe moves one patch')
  }}
 }
})
// 143 · The market cashier must make change with the coins left in a little till.
registerNew({
 title:'Keep the penny',timed:false,group:2,venue:40,icon:'🪙',
 art:['...zzzzzz...','..zyyyyiyz..','.zyybbbyyzo.','zyybyyyyyyzo','zyybbbbbyyzo','zyyyyyybyyzo','zyybbbbbyyzo','.zyyybyyyzo.','..zzzyyzzz..','....oooo....'],
 tags:'farmers market produce supermarket grocery shopping groceries stalls vendors cashier corner store lunch money pocket change coins savings thrift',
 clues:'farmers market|grocery shopping|grocery store|supermarket|groceries|cashier|fruit stand|market stalls|loose change|pocket money|spare change',
 example:'We counted out our loose change at the farmers market for a bag of peaches. The man behind the stall gave us a second bag because you had helped him carry the crates.',
 story:'At closing time, three neighbors need change for their fruit.',
 ending:'The fruit seller slips a peach into your apron pocket.',
 goal:'Each customer pays $1. Tap coins to add or remove them. Swipe the tray up to give exact change. Serve three.',
 demo:[[.55,83,304],[1.22,169,304],[2,255,304],[2.65,196,240,195,124,.64]],
 build(api){
  const k=studioKit(api),costs=[55,35,17],tills=[[25,10,10,5,5,1],[25,25,10,10,5,1],[50,25,10,5,5,1,1,1]]
  let index=0,picked=new Set(),wait=0,grab=null,lift=0
  const cx=i=>300+(i-(tills[index].length-1)/2)*(index<2?87:66)
  const total=()=>[...picked].reduce((v,j)=>v+tills[index][j],0)
  const target=()=>100-costs[index]
  function tap(x,y){
    if(wait||k.done)return
    if(total()===target()){
      if(y>166)grab=y
      else k.no(300,227,'Slide the tray up to hand over the change.')
      return
    }
    const i=tills[index].findIndex((_,j)=>inside(x,y,cx(j),picked.has(j)?243:302,index<2?82:65,80))
    if(i<0)return
    if(picked.has(i))picked.delete(i)
    else picked.add(i)
    api.tone(66+picked.size,.13)
    if(total()===target())k.ok(299,207,index+2,'Exact change. Swipe the tray up.',mint)
    else if(total()>target())k.no(cx(i),240,'Too much. Tap a raised coin to take it back.')
  }
  function move(x,y){if(grab!==null)lift=cap(grab-y,0,106)}
  function up(x,y){
    if(grab===null)return
    move(x,y);grab=null
    if(lift<(api.easy?28:47)){
      lift=0;k.no(299,215,'Slide the tray upward to pay the customer.')
    }else{
      wait=.82;k.ok(299,123,index+4,'Exactly right. Thank you!')
    }
  }
  function coin(X,Y,val,chosen){
    const shade=val===1?'#d77b46':val===25||val===50?'#ffce58':'#b8d3df'
    dot(X,Y+5,29,cocoa);dot(X,Y+4,26,'#934d36');dot(X,Y,26,shade);dot(X,Y,22,tea);dot(X,Y,20,shade)
    text(val,X,Y,21,cocoa)
    if(chosen)star(X+13,Y-21,7,mint)
  }
  return {tap,move,up,draw(t,dt){
    if(wait){
      lift+=(94-lift)*min(1,dt*11)
      wait=max(0,wait-dt)
      if(!wait){if(index===2)k.finish();else{index++;picked.clear();lift=0}}
    }
    wood(157)
    pilot(71,166,2.35,wait?'cheer':'idle')
    for(let i=0;i<6;i++){
      const x=122+i%3*31,y=164-(i>2?24:0)
      dot(x,y,19,tea);dot(x,y-2,17,['#f89756','#bbd251','#ea4f55'][index])
      rect(x-5,y-23,16,8,'#338d61',5);rect(x-11,y-11,8,6,'#fff19a',6)
    }
    plaque(417,102,296,149,'#633446')
    for(let i=0;i<3;i++){
      const strings=['Paid','Fruit','Change'],values=['$1.00',costs[index]+'¢',target()+'¢']
      text(strings[i],295,58+i*42,22,milk,'left')
      text(values[i],530,58+i*42,24,i===2?honey:milk,'right')
    }
    plaque(300,275,553,136,'#774046')
    const diff=target()-total()
    tills[index].forEach((v,i)=>{
      const x=cx(i)
      dot(x,303,27,'#57283e')
      if(!picked.has(i))coin(x,304,v,false)
    })
    at(0,-lift,1,()=>{
      rect(37,217,526,53,'#44243e',10)
      if(!diff){
        border(36,213,528,60,mint,4)
        if(!wait&&!k.done)for(const x of [168,432]){
          const y=186+7*sin(t*6)
          rect(x-6,y,12,21,cocoa)
          poly(cocoa,x-18,y+1,x,y-17,x+18,y+1)
          rect(x-4,y-2,8,21,mint)
          poly(mint,x-12,y-1,x,y-13,x+12,y-1)
        }
      }
      tag(300,194,194,wait||k.done?'Paid!':!diff?'Slide up':'Tray   '+total()+'¢',diff<0?redJam:!diff?fir:cocoa,milk,21,41)
      for(const i of picked)coin(cx(i),243,tills[index][i],true)
    })
    k.paint(dt,'Sale '+(index+1)+' of 3 · '+(diff>0?'Add '+diff+'¢':diff<0?'Take back '+(-diff)+'¢':'Swipe the tray up'))
  }}
 }
})
// 144 · The fruit box slides in four directions. A newly merged fruit rests for one move.
registerNew({
 title:'The juice box',timed:false,group:2,venue:58,icon:'🍊',
 art:['.....Gggg...','....GMGG....','...dzzd.....','.zyyyyzzzo..','zyiiyyyzzoo.','ziiyyyyzooo.','zyyyyyzzzoo.','ozyyyyzzooo.','ooyyzzooooo.','.coooooooc..','..ccccccc...'],
 tags:'juice smoothies orange fruit stand fresh pressed cherries plums berries lemonade summer fruit smoothie smoothie shop apples fruit salad watermelon',
 clues:'smoothies|smoothie|fruit juice|orange juice|fresh juice|juice bar|fruit salad|juicer|lemonade stand|watermelon juice',
 example:'At the juice bar we ordered different smoothies and swapped halfway through. You always drank a little less than half, just in case I liked yours better.',
 story:'Everything is ripe except the melon on the top shelf.',
 ending:'One very big melon makes two very cold drinks.',
 goal:'Swipe to slide every fruit. Matching pairs merge once per swipe. Make a striped melon in as few swipes as you can.',
 demo:[[.5,267,185,119,185,.45],[1.28,196,246,196,81,.42],[2.12,266,151,88,149,.47],[2.89,214,182,214,291,.41]],
 build(api){
  const k=studioKit(api)
  let b=[1,1,0,2,0,2,0,1,1,0,1,0,0,1,0,2]
  let drag=null,anim=0,turn=0,moving=[],best=2,blooms=[],victory=false
  const cx=i=>100+i%4*72,cy=i=>71+floor(i/4)*72
  function tap(x,y){if(!anim&&!k.done)drag=[x,y]}
  function up(x,y){
    if(!drag||anim||k.done)return
    const dx=x-drag[0],dy=y-drag[1];drag=null
    if(Math.hypot(dx,dy)<(api.easy?19:28)){k.no(205,195,'Swipe left, right, up or down.');return}
    const horizontal=Math.abs(dx)>Math.abs(dy),f=(horizontal?dx:dy)<0
    const n=Array(16).fill(0)
    moving=[];blooms=[]
    for(let a=0;a<4;a++){
      const ids=repeat(4,p=>horizontal?a*4+(f?p:3-p):a+4*(f?p:3-p))
      const vals=ids.filter(i=>b[i])
      for(let j=0,pos=0;j<vals.length;j++,pos++){
        const i=vals[j],dest=ids[pos];n[dest]=b[i]
        moving.push([i,dest,b[i]])
        if(j+1<vals.length&&b[i]===b[vals[j+1]]){
          moving.push([vals[++j],dest,b[i]]);n[dest]++
          blooms.push(dest);best=max(best,n[dest])
        }
      }
    }
    if(n.join('')===b.join('')){k.no(208,173,'No room that way. Swipe the other way.');return}
    b=n;turn++;anim=.22;api.tone(blooms.length?64+best*2:45,.16)
    victory=best===5
    if(victory)return
    const empty=repeat(16,i=>i).filter(i=>!b[i])
    if(empty.length)b[empty[(turn*5+7)%empty.length]]=turn%3===0||api.easy?2:1
    if(b.every(Boolean)&&!b.some((v,i)=>(i%4!==3&&v===b[i+1])||v===b[i+4])){
      b[b.indexOf(min(...b))]=0
      k.no(207,173,'No pairs left. We made one empty space for you.')
    }
  }
  function fruit(x,y,v,z=1){
    at(x,y,z,()=>{
      if(v===1){
        line(-11,5,3,-17,fir,4);line(11,7,3,-17,fir,4)
        for(let i of [-1,1]){dot(i*11,6,13,cocoa);dot(i*11,5,10,redJam);dot(i*11-3,1,3,rose)}
        oval(9,-18,9,4,'#5ab55f');return
      }
      const r=14+v*2
      dot(0,2,r+3,cocoa);dot(0,1,r,['','','#9c66ca','#f89124','#f6ce41','#439b52'][v])
      if(v===5){
        for(let i=-2;i<=2;i++)oval(i*8,1,2,22-Math.abs(i)*4,'#a6cf48')
      }else{
        oval(-r*.34,-r*.31,r*.32,r*.38,'#fff8d575');rect(-3,-r-5,6,13,tea);oval(7,-r-2,11,5,'#638f3f')
        if(v===4)rect(5,10,10,3,'#d39142')
      }
      rect(-r*.45,-r*.55,6,5,milk)
    })
  }
  return {tap,up,draw(t,dt){
    if(anim){
      anim=max(0,anim-dt)
      if(!anim){
        for(const j of blooms)api.fx(cx(j),cy(j),honey)
        if(victory)k.finish(1.05,'A melon in '+turn+' swipes!')
      }
    }
    wood(238)
    plaque(208,179,304,302,'#864841')
    for(let i=0;i<16;i++)rect(cx(i)-33,cy(i)-33,66,66,'#ffdea4',7)
    if(anim){
      for(const [from,to,v] of moving)fruit(mix(cx(to),cx(from),smooth(anim/.22)),mix(cy(to),cy(from),smooth(anim/.22)),v)
    }else b.forEach((v,j)=>{if(v)fruit(cx(j),cy(j),v,v===5?1.18+.12*sin(t*7):1)})
    plaque(473,180,152,304,'#fff2cb')
    for(let i=1;i<=5;i++){
      const y=67+(i-1)*56
      fruit(442,y,i,.89)
      text(['','1','2','4','8','16'][i],503,y,22,i<=best?fir:tea)
      if(i===5)star(523,y-12,7,'#e37520')
    }
    k.paint(dt,'Best fruit '+2**(best-1)+' / 16 · '+turn+(turn===1?' swipe':' swipes'))
  }}
 }
})
// 145 · Pull the wok back against a spring. Release into a high arc above the counter.
registerNew({
 title:'The midnight wok',timed:false,group:4,venue:3,icon:'🍳',
 art:['.............s','............sj','...........sj.','...CCCCC..sj..','..CwiiiwCBj...','.CwwyyiwwC....','CwwwyzzwiwC...','CwwwiyzwiwC...','CiwwwwwwiiC...','.CiiwwwwiC....','..CCBBBBB.....','....CCC.......'],
 tags:'wok hawker Singapore noodles char kway teow hokkien mee fried rice rice dish street food night market stir fry shrimp prawns chopsticks hainanese fried noodle',
 clues:'char kway teow|kway teow|hawker centre|hawker center|hawker food|wok|fried rice|stir fry|stir fried|singapore food|hokkien mee|fried noodles|chinatown food',
 example:'We walked three blocks for char kway teow after the hawker downstairs closed. You knew I wanted the last prawn, so you hid it under my noodles.',
 story:'At the midnight stall, the chef tosses supper over the counter.',
 ending:'Three hot suppers land neatly beside the chopsticks.',
 goal:'Drag down and left from the wok. Lift when the arc turns mint to toss dinner over the bottle. Land three bowls.',
 demo:[[.47,161,207,113,324,.67],[3.61,161,207,86,324,.68]],
 build(api){
  const k=studioKit(api)
  const targets=[[457,249,180],[515,218,153],[404,197,141]]
  const x0=161,y0=215,gravity=603
  let n=0,drag=false,dx=0,dy=0,flight=null,wait=0,miss=0,flame=0,spice=0
  const launch=()=>({u:118+dx*2.295,v:-175-dy*1.63,t:0})
  function pos(f,q){return [x0+f.u*q,y0+f.v*q+gravity*q*q*.5]}
  function land(f,y){return (-f.v+sqrt(max(0,f.v*f.v+2*gravity*(y-y0))))/gravity}
  function tap(X,Y){
    if(flight||wait||k.done)return
    if(!inside(X,Y,133,225,242,163)){k.no(133,224,'Start your pull on the wok.');return}
    drag={x:X,y:Y};dx=dy=0
  }
  function move(X,Y){
    if(!drag)return
    // A thumb that starts on the very end of the handle still has a full throw.
    dx=cap((drag.x-X)*120/cap(drag.x,35,120),0,155)
    dy=cap((Y-drag.y)*138/cap(359-drag.y,42,138),0,138)
  }
  function up(X,Y){
    if(!drag||k.done)return
    move(X,Y);drag=false
    if(dx<9||dy<6){dx=dy=0;k.no(135,232,'Pull diagonally toward the bottom left.');return}
    flight=launch();api.tone(59,.2);flame=.52
  }
  function stirFry(X,Y,s,a){
    at(X,Y,s,()=>{
      oval(0,2,38,18,tea)
      for(let j=0;j<19;j++){
        const x=27*sin(j*1.8),y=12*cos(j*1.34)
        rect(x-9,y-3,18,6,j%3?honey:'#da692e',4)
        if(j%3===1)rect(x+3,y-6,5,12,'#77b637')
      }
      oval(-8,-10,17,12,milk);dot(-8,-9,7,'#ff9d40');dot(18,-9,10,'#fb6649');dot(14,-5,7,honey)
    },a)
  }
  return {tap,move,up,draw(t,dt){
    const [tx,ty,wall]=targets[n],margin=api.easy?57:44
    if(wait){
      wait=max(0,wait-dt)
      if(!wait){if(n===2)k.finish();else{n++;spice=0}}
    }
    miss=max(0,miss-dt);flame=max(0,flame-dt)
    if(flight){
      const f=flight;f.t+=dt
      const [x,y]=pos(f,f.t),end=land(f,ty)
      if(x>=277&&pos(f,(294-x0)/f.u)[1]>wall-13){
        k.no(295,wall,'The bottle got in the way. Pull farther down.')
        flight=null;miss=.43
      }else if(f.t>=end){
        const X=pos(f,end)[0]
        if(Math.abs(X-tx)<=margin){k.ok(tx,ty,n+2,'Straight into the bowl!');wait=.85;spice=1}
        else{k.no(tx,ty,X<tx?'A little short. Pull farther left.':'A little long. Pull less to the left.');miss=.37}
        flight=null
      }
      if(!flight)dx=dy=0
    }
    wood(259,'#8d4338','#ca7959','#5f3347')
    for(let i=0;i<7;i++){
      const x=114+15*i,H=17+9*sin(i+t*9)+32*flame
      oval(x,271,12,H,'#fa5833');oval(x,275,7,H*.8,honey)
    }
    plaque(157,299,149,45,'#365875');dot(157,299,17,cocoa);dot(157,299,11,'#b3dfda');rect(153,284,6,15,milk)
    at(x0,y0+dy*.23,1,()=>{
      line(-28,33,-117,46,cocoa,21);line(-28,33,-117,46,'#b35b39',12)
      oval(0,10,78,40,cocoa);oval(0,4,75,39,'#4c6376')
      oval(0,-4,76,24,cocoa);oval(0,-5,70,17,'#331e32')
      if(!flight&&!wait&&!k.done){stirFry(0,-8,1.4,0);steam(0,-32,t)}
    },(drag?dx*.002:flame*1.1))
    const X=294+miss*8*sin(t*22)
    rect(X-25,wall+31,50,248-wall,cocoa,9);rect(X-21,wall+34,42,240-wall,'#934135',9)
    rect(X-14,wall,28,42,cocoa);rect(X-10,wall+5,20,37,'#c47745')
    rect(X-18,wall,36,15,redJam,6)
    rect(X-19,wall+49,38,43,'#ffe49e',6);heart(X,wall+70,3,redJam)
    rect(tx-42,ty+21,84,266-ty,cocoa,10);rect(tx-37,ty+23,74,260-ty,'#ae6c52',9)
    oval(tx,ty+16,57,25,cocoa);oval(tx,ty+13,53,22,'#87c9d3')
    oval(tx,ty,63,16,cocoa);oval(tx,ty-2,59,13,milk);oval(tx,ty-3,margin,8,mint)
    for(let i of [-1,1])rect(tx+margin*i-2,ty-13,4,14,fir)
    if(spice){stirFry(tx,ty-14,1.17,0);steam(tx,ty-38,t)}
    if(drag){
      const f=launch(),end=land(f,ty)
      const fits=Math.abs(pos(f,end)[0]-tx)<=margin&&pos(f,(294-x0)/f.u)[1]<=wall-13
      for(let j=0;j<=22;j++){
        const [x,y]=pos(f,end*j/22)
        dot(x,y,5,cocoa);dot(x,y,3,fits?mint:honey)
      }
      if(fits)star(tx,ty-36,11,mint)
    }else if(flight){
      const [x,y]=pos(flight,flight.t)
      stirFry(x,y,.72,flight.t*PI*2)
    }else if(!wait&&!k.done){
      const v=.5+.5*sin(t*3)
      line(113,246,76-27*v,280+31*v,cocoa,12)
      line(113,246,76-27*v,280+31*v,honey,6)
      poly(honey,64-27*v,294+31*v,65-27*v,270+31*v,87-27*v,290+31*v)
    }
    tag(471,43,185,'Plate '+(n+1)+' of 3')
    k.paint(dt,'Plate '+(n+1)+' of 3 · '+(drag?'Aim for a mint arc':'Pull down and left from the wok'))
  }}
 }
})
})();

;(()=>{
// Twenty tickets. A small set of painted materials keeps the vehicles and maps in one world.
const plum='#34203f',wine='#7b3454',amber='#ffbd56',lemon='#ffe589',cream='#fff1d4',mint='#81f3ce',sea='#166b71',rose='#ea5861',sky='#83d6ef',mid='#293460',spruce='#29635f'
const each=(n,f)=>{for(let i=0;i<n;i++)f(i)},dist=(x,y,X,Y)=>Math.hypot(x-X,y-Y),hit=(x,y,X,Y,w,h)=>abs(x-X)<=w/2&&abs(y-Y)<=h/2
function paint(x,y,w,h,col,border=plum){
 rect(x,y+4,w,h,border,13);rect(x,y,w,h,border,13);rect(x+3,y+3,w-6,h-6,col,10)
 rect(x+10,y+4,w-20,2,'#fff6dc44')
 rect(x+8,y+h-8,w-16,5,'#34173842')
 rect(x+4,y+10,3,h-20,'#fff5cd29')
 rect(x+w-7,y+10,3,h-20,'#2c193135')
}
function tag(label,x,y,w=138,h=40,bg=plum,fg=cream,size=19){
 paint(x-w/2,y-h/2,w,h,bg)
 if(h>=46&&w>94){
  for(const z of [-1,1]){
   let u=x+z*(w/2-11)
   rect(u-2,y-h/2+9,4,4,'#ffedbb66');rect(u-2,y+h/2-14,4,4,'#ffedbb55')
  }
 }
 text(label,x,y,size,fg)
}
function arrow(x,y,a=0,s=1,col=cream){
 at(x,y,s,()=>{rect(-15,-4,23,8,col);poly(col,1,-13,17,0,1,13)},a)
}
const dots=(x,y,X,Y,col,n=10)=>each(n,i=>dot(mix(x,X,(i+.5)/n),mix(y,Y,(i+.5)/n),2,col))
function roadCar(x,y,k=1,col=rose,v=0,a=0){
 at(x,y,k,()=>{
  oval(0,1,43,5,'#211c3a66')
  rect(-29,-34,46,27,plum,10);rect(-26,-31,40,17,col,7)
  rect(-23,-36,32,4,plum)
  rect(-19,-42,26,8,wine,3);rect(-15,-42,3,7,amber);rect(1,-42,3,7,amber);rect(-16,-44,18,2,cream)
  rect(-20,-28,13,11,sky);rect(-3,-28,16,11,sky)
  rect(-19,-28,8,2,cream);rect(-3,-28,6,2,cream)
  rect(-18,-21,5,4,mid);rect(4,-25,6,8,plum);rect(7,-24,4,3,cream)
  rect(-42,-20,84,18,plum,9);rect(-39,-17,78,12,col,8)
  rect(-38,-15,69,3,'#ffdf9588');rect(32,-15,7,5,lemon);rect(-40,-14,5,5,cream)
  rect(-38,-9,75,3,'#58203955');rect(-12,-14,7,2,plum);rect(9,-14,7,2,plum)
  rect(-43,-9,7,4,cream);rect(36,-9,8,4,cream);rect(-4,-16,2,9,'#49293877')
  for(let u of [-25,25]){dot(u,-5,9,plum);dot(u,-5,5,cream);dot(u+cos(v)*2,-5+sin(v)*2,2,mid)}
 },a)
}
function ship(x,y,s,t,col=rose){
 at(x,y+sin(3*t)*2,s,()=>{
  oval(1,2,54,5,'#3b255755');rect(-19,-34,32,25,plum,7);rect(-16,-31,26,19,cream)
  rect(-12,-26,8,7,sky);rect(0,-26,9,7,sky);rect(-9,-48,4,15,plum)
  poly(col,-5,-48,12,-43+sin(t*7)*2,-5,-38)
  rect(-21,-36,36,4,col);rect(-18,-33,30,2,lemon);rect(-10,-27,4,3,cream);rect(3,-26,4,3,cream)
  rect(-31,-28,8,14,plum);rect(-30,-28,6,6,rose)
  for(let m=0;m<3;m++){
   const u=(m*.32+t*.55)%1
   dot(-26-u*15,-31-u*21,3+3*u,u<.7?'#f1f5fa77':'#fff1df42')
  }
  poly(plum,-42,-18,46,-18,29,2,-31,2);poly(col,-36,-15,39,-15,26,-2,-28,-2)
  rect(-32,-14,65,3,cream);rect(-27,-5,55,3,'#54274475')
  each(3,i=>{dot(-13+i*13,-8,3,plum);dot(-13+i*13,-8,1,cream)})
  each(5,i=>rect(-46+i*18,1+sin(t*4+i)*2,10,2,'#bcfaff'))
 },sin(t*3)*.04)
}
function fir(x,y,s=1){
 at(x,y,s,()=>{rect(-4,-28,8,29,wine);for(let i=0;i<3;i++){
  let Y=-8-i*14,w=22-i*4
  poly(plum,-w,Y,0,Y-32,w,Y);poly(spruce,-w+3,Y-2,0,Y-30,w-3,Y-2)
  poly('#70b58b',-w+4,Y-4,0,Y-31,-3,Y-8)
  rect(-w+5,Y-8,w-3,4,'#7cc6a3');rect(-w+10,Y-14,8,5,'#b7d498')
  rect(2,Y-5,w-4,4,'#214c4c');rect(8,Y-11,6,3,'#418471')
 }})
}
// At a stop the residents wear the same coats as the puzzle markers.
// Colored sleeves, cap and scarf move separately so a wave reads at 30px.
function buddy(x,y,s,t,col=amber,hat=0){
 const K='#3e2038',L='#fff5d8',P='#ff9672',D='#75304c'
 const n=hat%5,skin=['#ffce9d','#da8e61','#ffc087','#9d583f','#eaa072'][n]
 const shade=['#df8057','#a7513b','#e97f4c','#783b36','#c35a46'][n]
 const hair=['#6f3337','#44263a','#c45a38','#382234','#7f3131'][n]
 const key='town/'+col+'/'+hat
 const bob=instant?0:sin(t*3.5+hat)*1.1,wave=instant?0:pow(max(0,sin(t*2+hat)),3)
 const blink=sin(t*2.9+hat*7.2)>.993
 c.save();c.translate(x,y);c.scale(s/3,s/3)
 oval(0,4,55,10,'#301a3b56')
 for(let side of [-1,1]){
  paperCuts('town/shoe',side*17,0,1,39,40,17,35,(b,o,l,p)=>{
   b(-10,-32,21,29,K);b(-5,-31,12,22,'#735376');b(-5,-21,11,4,'#ad7081')
   o(3,-10,17,12,K);b(-12,-12,31,14,K);o(3,-11,13,7,D)
   b(-7,-7,22,4,'#ca785a');b(8,-15,6,3,L)
  },0,side)
 }
 c.translate(0,bob)
 paperCuts('coat/'+col,0,-47,1,92,74,46,38,(b,o,l,p)=>{
  p(K,-28,-30,28,-30,40,18,37,29,0,33,-37,29,-40,18)
  p(col,-25,-25,25,-25,35,17,31,24,0,26,-31,24,-35,17)
  b(-28,20,57,5,'#80374f73');b(1,-6,4,30,'#7735498c')
  for(let j=0;j<3;j++){o(9,j*10-5,3,3,D);o(9,j*10-6,2,2,lemon)}
  l('#fff1c989',3,-31,16,-26,6,-19,14)
  l('#fff1c989',3,18,12,25,5,31,16)
 })
 for(let side of [-1,1]){
  let angle=side===1?-.34-wave*(1.96+.31*sin(t*12)):.32-.12*cos(t*3)
  paperCuts('town/mitt'+col,31*side,-58,1,35,56,18,14,(b,o,l,p)=>{
   o(0,9,15,21,K);o(0,9,10,16,col);b(-10,9,19,5,'#8a384769')
   b(-12,14,25,11,K);b(-9,17,19,5,L)
   o(0,29,11,11,K);o(0,29,7,7,'#f9b26c');o(-3,26,4,4,L)
  },angle,side)
 }
 paperCuts(key+'/collar',0,-59,1,90,48,45,13,(b,o,l,p)=>{
  p(K,-40,-8,39,-8,34,10,-7,14,-11,32,-29,29,-24,12,-38,9)
  p('#eca977',-35,-6,34,-6,30,7,-11,10,-14,27,-24,26,-20,7,-33,5)
  l(L,7,-33,0,0,5,32,0);l(L,7,-16,6,-20,22)
  b(-23,18,10,3,D);b(-23,22,10,2,rose)
 })
 c.translate(0,-89);c.rotate(.05*sin(t*2.3+hat))
 paperCuts(key,0,0,1,124,120,62,78,(b,o,l,p)=>{
  for(let j of [-1,1]){o(j*40,9,10,12,K);o(j*40,9,6,7,shade)}
  o(0,-2,46,38,K);o(0,-2,41,34,hair);o(0,6,40,31,K)
  o(0,6,36,27,shade);o(0,3,35,25,skin);o(2,13,32,16,skin)
  for(let j of [-1,1]){
   o(32*j,-9,7,14,hair);o(25*j,15,7,4,P)
   b(25*j-3,13,5,2,'#ffc597');b(16*j-5,-5,9,3,hair)
  }
  p(hair,-40,-22,32,-19,36,-7,16,-13,4,-7,1,-13,-11,-9,-8,-14,-31,-6)
  l(D,3,-5,17,0,20,6,16)
  if(hat%2){
   o(0,-28,44,32,K);o(0,-28,39,27,col)
   for(let i=-2;i<=2;i++)l('#72294257',3,i*10,-49,i*15,-30)
   o(0,-61,14,14,K);o(0,-61,10,10,L);o(-4,-65,4,4,'#fff')
   b(-46,-35,93,22,K);b(-41,-31,83,14,col)
   for(let i=-38;i<42;i+=6)b(i,-29,2,11,'#86354877')
   b(-37,-30,68,2,'#fff5cacc')
  }else{
   p(K,-48,-24,-36,-49,-16,-56,24,-50,39,-43,45,-20)
   p(col,-42,-24,-32,-46,-13,-51,21,-47,34,-40,40,-21)
   b(-44,-35,87,13,D);b(-43,-33,84,4,L)
   o(0,-21,59,10,K);o(0,-22,54,5,col)
   b(-32,-24,49,2,'#ffecd8')
  }
  o(20,-31,10,10,D);o(20,-32,8,8,amber);o(19,-33,5,5,L);b(19,-36,2,6,rose);b(19,-32,4,2,rose)
  l('#fff9db',3,-29,-42,-22,-46,-16,-47)
 })
 for(let i of [-1,1]){
  let xx=i*16
  if(blink){line(xx-5,6,xx+5,6,K,3);continue}
  oval(xx,6,5.4,7.2,K);dot(xx-1,3,2.1,L);dot(xx+1,10,1.3,amber)
 }
 c.restore()
}

// HUD feedback lasts across frames and pauses with the game.
function journal(api){
 let hold=0,msg='',prev='',done=false
 return {
  good(x,y,words='',n=68){api.fx(x,y,mint);api.tone(n,.24,0);api.tone(n+5,.23,.10);hold=.84;msg=words},
  bad(x,y,words){api.fx(x,y,'#ff9276');api.tone(47,.16,0);hold=1.35;msg=words},
  tick(dt,fallback){hold=max(0,hold-dt);const v=hold>0&&msg?msg:fallback;if(v!==prev){api.say(v);prev=v}},
  win(){if(!done){done=true;api.win()}}
 }
}
function ticket(meta){registerNew({...meta,group:1,art:meta.art.split('/')})}

// 146. Reject a placement only if there is no way to seat all remaining pairs.
ticket({timed:false,title:'Side by side',venue:10,icon:'💺',art:'..hhhhhhh.../.hrrrrrrrh../.hrwyyyyyrh./.hrwrrrrrrh./.hrwrrrrrrh./.hrwrrrrrrh./.hrRRRRRRRh./iiwiiiiiiiii/ccRRRRRRRRcc/ccrrrrrrrrcc/.biiiiiiiib./.bb......bb.',
 tags:'train seats booking carriage trainride sleeper aisle tickets conductor coach window commute passengers railroad',
 clues:'train ride|window seat|saved a seat|train ticket|aisle seat|sitting together|train journey|rail pass|railway carriage|train station',
 example:'On the train ride up the coast, you traded your window seat for the squeaky one beside me. Every bend in the track made us laugh.',
 story:'Five pairs of friends want neighboring seats on the night train.',ending:'The conductor handed us two tickets with the corners folded together.',
 goal:'Tap two empty seats in the direction on the ticket. Seat five pairs in each of two carriages. Bags stay put.',
 demo:[[.5,104,95],[1,192,95],[1.7,280,95],[2.25,280,180]],
 build(api){
  const j=journal(api),plans=[[[8,11],[1,4,1,4,1]],[[2,6],[4,1,4,1,4]]],colors=[rose,mint,amber,sky,'#dfa2ec']
  let level=0,start=-1,pairs=[],delay=0,tip=-1
  const pos=i=>[104+88*(i%4),95+85*floor(i/4)]
  const options=(free,n)=>n===5?[]:free.filter(i=>{const q=plans[level][1][n];return (q===4||i%4!==3)&&free.includes(i+q)})
  function moves(free,n){
   if(n===5)return [null]
   const q=plans[level][1][n]
   return options(free,n).filter(i=>moves(free.filter(k=>k!==i&&k!==i+q),n+1).length)
  }
  const free=()=>Array.from({length:12},(_,i)=>i).filter(v=>!plans[level][0].includes(v)&&!pairs.flat().includes(v))
  return {
   tap(x,y){
    if(delay||pairs.length===5)return
    const choices=moves(free(),pairs.length),q=plans[level][1][pairs.length]
    if(hit(x,y,501,289,145,62)){tip=choices[0];start=-1;api.tone(65,.15,0);return}
    const i=free().find(v=>hit(x,y,...pos(v),83,81))
    if(i===undefined){if(hit(x,y,231,180,355,257))j.bad(x,y,'That seat is taken. Try a numbered seat.');return}
    tip=-1
    if(start<0||i===start){start=i===start?-1:i;api.tone(61,.18,0);return}
    const a=min(start,i),b=max(start,i);start=-1
    if(b-a!==q||q===1&&a%4===3)return j.bad(x,y,q===4?'Pick two seats above one another.':'Pick two seats side by side.')
    if(!choices.includes(a)){tip=choices[0];return j.bad(x,y,'That leaves a friend alone. Try the gold pair.')}
    pairs.push([a,b]);j.good(x,y,'All aboard!',62+2*pairs.length);if(pairs.length===5)delay=.76
   },
   draw(t,dt){
    if(delay>0&&(delay-=dt)<=0){if(level===1){j.win();delay=0}else{level++;pairs=[];delay=0}}
    paint(35,32,389,296,'#9b5657');paint(61,54,349,252,'#512f48')
    each(3,r=>{
     const y=95+r*85
     rect(42,y-28,13,57,plum,4)
     rect(45,y-25,7,50,'#526694')
     rect(45,y-25,7,17,'#ffa77c')
     rect(45,y+13,7,5,sky)
     rect(45,y,7,4,cream)
    })
    each(4,i=>{
     const x=104+88*i
     rect(x-26,39,52,9,plum,5);rect(x-22,40,44,6,'#ffc771',4)
     glow(x,43,30,amber)
     rect(x-33,314,66,5,'#76354d')
     each(5,v=>rect(x-31+15*v,314,6,4,'#ed9767'))
    })
    each(12,i=>{
     const [x,y]=pos(i),p=pairs.findIndex(a=>a.includes(i)),q=plans[level][1][pairs.length]
     const lit=i===start||api.easy&&start>=0&&abs(i-start)===q&&(q===4||floor(i/4)===floor(start/4))||tip>=0&&(i===tip||i===tip+q)
     if(lit)glow(x,y,50,amber)
     paint(x-37,y-35,74,67,p>=0?colors[p]:lit?amber:'#347886',lit?lemon:plum)
     rect(x-30,y+10,60,15,p>=0?plum:'#225364',5)
     rect(x-32,y-22,4,37,'#dcf6e550')
     rect(x-28,y-27,56,7,'#ddf8eb60',4)
     for(let a of [-1,1]){rect(x+a*33-4,y+2,8,24,plum);rect(x+a*33-3,y+3,6,13,'#ca966d')}
     each(4,f=>rect(x-23+13*f,y+13,7,2,'#fff7bf55'))
     if(plans[level][0].includes(i))pixelCharm('🧳',x,y,54,t)
     else if(p>=0)buddy(x,y+20,.97,t,colors[p],p)
     else if(lit)heart(x,y,3.4,wine)
     else text(i+1,x,y-5,21,'#effdf8')
    })
    tag('Car '+(level+1)+' / 2',501,51,142)
    paint(428,88,146,154,cream);text('Pair '+min(5,pairs.length+1),501,109,20,wine)
    dots(432,128,570,128,'#c78863',12)
    for(let x of [430,571])dot(x,128,5,wine)
    const vert=plans[level][1][pairs.length]===4
    each(2,i=>{const a=i-.5
     const x=501+(vert?0:a*51),y=183+(vert?a*46:0)
     paint(x-20,y-20,40,37,colors[min(4,pairs.length)])
     buddy(x,y+15,.63,t,colors[min(4,pairs.length)],pairs.length)
    })
    tag('Hint',501,289,139,56,sea)
    j.tick(dt,pairs.length+' / 5 pairs · '+(vert?'Up and down':'Side by side'))
   }
  }
 }
})


// 147. Scroll distance depends on actual speed. Rewind only the missed stretch.
ticket({title:'The long climb',venue:28,icon:'🚗',
 art:'...hhhhhh.../..hsskrssh../.hrsjkrssrh./.rrjjkrjjrr./hrrrrrrrrrrh/rwwyrrrrywwr/rwwyrrrrywwr/RRRRiiiiRRRR/..CC....CC..',
 tags:'rental convertible roadtrip road drive mountain driving highway hairpins cliff picnic scenic route coast van jeep',
 clues:'mountain pass|long drive|coastal drive|rental car|hairpin|car window|winding road|drove up|scenic route|roadtrip|road trip|drove along',
 example:'Halfway up the mountain pass, we discovered the rental car had heated seats. You turned mine on at every hairpin to see how long it took me to notice.',
 story:'Our little red car has six bends left before the picnic stop.',ending:'There was just enough room for two jackets at the overlook.',
 goal:'Hold to accelerate and let go to slow down. Cross all six signs with the needle in mint. Missed bends repeat.',
 demo:[[.4,475,300,475,300,1.23],[2.1,475,300,475,300,.59]],
 build(api){
  const j=journal(api),targets=[65,33,75,47,29,69],gap=475
  let car=0,v=20,n=0,gas=false,run=false,wait=0,miss=0
  const y=u=>212+27*sin(u/119)+12*sin(.022*u)
  return {
   tap(){run=gas=true},up(){gas=false},
   draw(t,dt){
    const tol=api.easy?18:12
    if(wait>0)wait=max(0,wait-dt)
    else if(run&&n<6){
     const d=dt*(api.easy?.77:1)
     v=cap(v+d*(gas?39:-24),10,96);car+=d*(77+1.56*v)
     if(car>=(n+1)*gap){
      if(abs(v-targets[n])<=tol){
       j.good(117,y(car)-32,'Smooth turn!',62+2*n);if(++n===6)j.win()
      }else{
       j.bad(117,y(car)-32,v>targets[n]?'Too fast. Coast into the bend.':'Give it more gas.');miss=.95;wait=.6;car=n*gap+96
      }
     }
    }
    const target=targets[min(n,5)],rise=x=>y(x+car-117),color=abs(v-target)<=tol?mint:lemon
    miss=max(0,miss-dt)
    each(9,i=>{const x=i*101-(car*.65%101)-76
     const z=i+floor(car*.65/101)
     if(z%3===1){
      const h=rise(x)-4
      rect(x-6,h-85,8,85,plum);rect(x-2,h-85,3,85,'#a96856')
      rect(x-19,h-73,37,6,plum);rect(x-13,h-81,7,11,wine);rect(x+6,h-81,7,11,wine)
      rect(x-14,h-83,8,4,lemon);rect(x+5,h-83,8,4,lemon)
      line(x-10,h-81,x+87,h-55,'#351e39aa',2)
      line(x+87,h-55,x+293,rise(x+303)-85,'#351e39aa',2)
     }else fir(x,rise(x)+3,.7+.25*sin(7*z))
    })
    for(let x=0;x<=600;x+=4){
     const Y=round(rise(x))
     rect(x,Y,4,360-Y,'#744058');rect(x,Y,4,54,'#a86059')
     rect(x,Y,4,24,plum);rect(x,Y+1,4,5,'#dba475')
     if((x+car)%61<29)rect(x,Y+13,4,3,cream)
     if((x+car)%93<15)rect(x,Y+39,4,4,'#eead7288')
    }
    each(24,i=>{
     const x=(i*113-car%113)-110
     if(x<0||x>604)return
     const r=rise(x),f=(i+floor(car/113))%3
     rect(x-16,r+32,37,4,'#ffbd8155')
     rect(x-7,r+41,16,3,'#823954')
     rect(x+12,r+48,14,6,'#f09d6c55')
     for(let a=0;a<6;a++){
      const X=x-46+a*21
      if(X>=0&&X<600&&a!==3)rect(X,rise(X)+65+(a%2)*6,8+f*4,4,'#e9896555')
     }
    })
    each(27,i=>{
     const x=(i*31-car%31)-38
     if(x<0||x>604)return
     const y=rise(x)+23
     rect(x-2,y-3,4,17,'#59344a');rect(x-5,y+8,11,5,'#5c925d')
     if((i+floor(car/31))%3===1){rect(x-8,y+4,14,7,'#87b879');rect(x+1,y,5,6,lemon)}
    })
    const sign=117+(n+1)*gap-car
    if(n<6){
     const display=min(sign,535)
     const Y=rise(display),label=max(Y-74,110)
     rect(display-5,label,10,Y-label,plum)
     rect(display-2,label,3,Y-label,'#f2aa61')
     tag('Bend '+(n+1),display,label,95,40,amber,plum,18)
     if(sign>535)arrow(566,label+32,0,.82,lemon)
     if(sign-117<120)glow(sign,Y-46,39,lemon)
    }
    each(3,i=>{if(run&&!wait)dot(64-i*11,y(car)-10-6*sin(t*8-i),3+i,'#f0deb9aa')})
    roadCar(117,y(car)-4+sin(t*27)*Number(gas),1.06,miss?wine:rose,car/6,Math.atan((y(car+10)-y(car-10))/20))
    paint(38,16,406,65,mid)
    rect(54,45,320,13,plum,5);rect(54+(target-tol)*3.2,42,tol*6.4,19,mint,4)
    each(9,i=>rect(54+32*(i+1),45,2,9,'#1f193f77'))
    rect(52+v*3.2,31,5,37,cream);poly(cream,45+v*3.2,28,63+v*3.2,28,54+v*3.2,41)
    text(round(v),406,49,24,color);tag(n+' / 6',510,49,100)
    rect(55,68,318,4,'#171832');rect(55,68,318*cap(car/gap-n),4,amber)
    tag(!run?'Hold to drive':gas?'Gas':'Coast',467,307,195,55,gas?sea:wine)
    tag(miss?'Try again':abs(v-target)<=tol?'On target':v<target?'More gas':'Let go',166,307,235,55,plum,color)
    j.tick(dt,n+' / 6 bends · Aim for '+(target-tol)+' to '+(target+tol))
   }
  }
 }
})

// 148. A canal bridge must be in position before dispatching the next arrival.
ticket({timed:false,title:'A lift for the bay',venue:45,icon:'🌉',
 art:'..z.........z../.iwi.......iwi./.RrR.......RrR./.RrRi.....iRrR./iRrR.ieeei.RrRi/.RrR..iii..RrR./zzzzzzzzzzzzzzz/bbbbbbbbbbbbbbb/.RbR.......RbR./.RbR..tmt..RbR./mmttmmmmmmmttmm',
 tags:'boats traffic drawbridge Amsterdam river cruise waterway trams canal raised locks riverboat barges motorboat dutch',
 clues:'drawbridge|canal boat|river cruise|amsterdam|lift bridge|canal cruise|houseboat|barge|venice|boat tour|waiting at the bridge',
 example:'In Amsterdam the drawbridge went up just as we reached it. We stayed for the next two boats, waving so hard that somebody on the last barge waved a tea towel back.',
 story:'The bridge keeper has left us six tickets and the controls.',ending:'Even the grumpiest captain waved from the wheelhouse.',
 goal:'Read the next ticket. Lift for boats or lower for cars. Tap the waiting vehicle on the right, left or water to send six across.',
 demo:[[.4,296,313],[1.45,300,248],[3.09,302,313],[4.03,106,157]],
 build(api){
  const j=journal(api),queue=[2,0,1,2,1,2],names=['Left car','Right car','Boat']
  let lift=0,goal=0,progress=0,n=0,moving=-1,flash=0,wrong=-1
  return {
   tap(x,y){
    if(moving>=0||n>=6)return
    if(hit(x,y,300,316,200,66)){goal=1-goal;api.tone(goal?64:54,.33,0);return}
    const pick=hit(x,y,300,247,144,72)?2:hit(x,y,106,155,150,98)?0:hit(x,y,494,155,150,98)?1:-1
    if(pick<0)return
    if(pick!==queue[n]){wrong=pick;flash=.48;return j.bad(x,y,'The ticket calls for the '+names[queue[n]].toLowerCase()+'.')}
    if(abs(lift-(pick===2?1:0))>.01||lift!==goal)return j.bad(x,y,pick===2?'Lift the bridge all the way.':'Road first. Lower the bridge.')
    moving=pick;progress=0;api.tone(71,.21,0)
   },
   draw(t,dt){
    flash=max(0,flash-dt)
    lift+=cap(goal-lift,-dt*1.5,dt*1.5)
    if(moving>=0){
     progress=min(1,progress+dt*.79)
     if(progress===1){j.good(300,142,'Made it across.',62+n*2);moving=-1;if(++n===6)j.win()}
    }
    rect(0,187,600,176,grad(187,360,'#35648a','#153452'))
    each(44,i=>rect((i*73+sin(t+i)*8+600)%600,195+i*11%154,9+i%3*6,3,i%3?'#86d5df66':'#ffcf8b88'))
    for(let q of [0,1])each(5,i=>{
     const x=[95,504][q]+sin(t*3+i)*6
     rect(x-23,287+i*9,51-i*3,4,'#ffc97477')
    })
    if(moving===2)ship(300,250-200*progress,1.11-progress*.43,t)
    for(const dir of [1,-1])at(dir===1?0:600,182,dir,()=>{
     rect(0,0,202,103,plum);rect(0,8,197,88,'#a45554')
     each(5,i=>{
      rect(0,12+i*17,197,3,wine)
      each(5,h=>{
       const X=9+i%2*21+h*43
       if(X>195)return
       rect(X,12+i*17,3,17,wine)
       rect(X+4,15+i*17,min(27,193-X),3,'#f9b47766')
      })
     })
     // The masonry arches and lamp reflections are laid over the canal.
     oval(84,79,45,49,plum);rect(39,78,90,54,plum)
     for(let h=0;h<9;h++){
      const a=PI+h*PI/8
      at(84+46*cos(a),79+46*sin(a),1,()=>{rect(-8,-7,16,14,plum);rect(-6,-5,12,12,'#da9972')},a)
     }
     rect(27,74,14,38,'#dc8f68');rect(127,74,14,38,'#dc8f68')
     rect(0,92,201,8,'#462844')
     rect(39,87,90,45,'#1e3754')
     glow(84,71,39,amber);rect(75,48,18,24,plum,4);rect(79,51,10,16,lemon,4);rect(82,41,4,8,plum)
     each(5,i=>rect(65+sin(t*3+i)*5,87+i*8,37-i*3,3,'#ffba6999'))
     rect(166,23,23,93,plum);rect(169,24,16,88,'#8e594f');rect(169,34,16,12,'#ecd092')
     rect(169,38,16,3,wine);rect(172,62,3,42,'#c98e64')
     for(const u of [4,49,95,141]){
      rect(u,-36,5,36,plum);rect(u,-34,2,33,'#bc7d5c')
      dot(u+2,-36,5,plum);dot(u+2,-36,3,amber)
     }
     rect(0,-32,193,4,plum)
     rect(0,-6,209,19,plum);rect(0,-5,209,5,cream)
     rect(191,-87,12,88,plum);dot(197,-87,11,plum);dot(197,-87,7,lift===0?mint:amber)
     const a=-lift*1.04
     line(197,-70,201+93*cos(a),93*sin(a),lemon,3)
     at(201,0,1,()=>{rect(-2,-6,102,16,plum);rect(0,-4,98,4,cream);rect(1,2,95,5,rose);dot(0,0,8,plum);dot(0,0,4,amber)},a)
    },0,1)
    each(3,i=>{
     if(!queue.slice(n).includes(i)||moving===i)return
     const x=[104,496,300][i],y=i===2?255:169
     if(i===queue[n]&&(api.easy||n<2||flash))glow(x,y-15,68,lemon)
     if(flash&&wrong===i)oval(x,y,48,10,rose)
     if(i===2){ship(x,y,1.26,t);if(i===queue[n])arrow(x-82+3*sin(t*5),237,0,.95,lemon)}
     else {at(x,y+3,i===0?1:-1,()=>roadCar(0,0,1.25,i?sky:rose),0,1);if(i===queue[n])arrow(x,99+4*sin(t*5),PI/2,.89,lemon)}
    })
    if(moving>=0&&moving<2)at(moving===0?104+555*progress:496-555*progress,172,moving===0?1:-1,()=>roadCar(0,0,1.2,moving===0?rose:sky,progress*28),0,1)
    tag('Next ticket',119,43,152,46,mid)
    tag(n===6?'Home!':names[queue[n]],302,43,187,46,cream,plum,23)
    tag(n+' / 6',493,43,112)
    tag(goal?'Lower bridge':'Lift bridge',300,315,192,56,goal?sea:wine)
    j.tick(dt,n+' / 6 across · '+(moving>=0?'On the way':lift!==goal?'Bridge moving':lift?'Ready for boats':'Ready for cars'))
   }
  }
 }
})


// 149. Both maps read the same directions, but walls hold one traveller still.
ticket({timed:false,title:'Meet me on the square',venue:47,icon:'🗺️',
 art:'....i..tt..../..wwimtmmww../iwwziwttmwwwi/iwzyiwmmtigwi/iyggigyywqgwi/iwggiqwyzqggi/iwgwiwwzyiwwi/itwwiyywiwtti/imyyzzwwittmi/itmwiwwwiqgwi/..wwiwwwiww../....i..wi....',
 tags:'meeting meet rendezvous plaza directions streets square walk together map route destination arrived travel walking reunited paths city',
 clues:'met in the middle|city square|piazza|town square|different directions|meeting point|street map|meet halfway|crossed paths|found each other',
 example:'We walked to the piazza from different directions, each carrying a bag of grapes for the other. I still think about us trying to finish all of them on that cold stone bench.',
 story:'Two folded maps have the same heart marked in pencil.',ending:'Two paths ended at the very same bench.',
 goal:'Move both travelers with the arrows. A wall keeps one still. Get both onto their hearts at once on two maps.',
 demo:[[.55,382,318],[1.13,222,318],[1.7,222,318],[2.29,222,318],[2.92,382,318],[3.54,302,318],[4.21,302,318],[4.83,302,318],[5.42,382,318]],
 build(api){
  const j=journal(api)
  const maps=[
   [[0,8,5,13,15],[12,4,6,8,3]],
   [[3,5,6,8,14,12],[14,9,7,2,4,0]]
  ]
  let roundNo=0,where=[0,12],hint=-1,clock=0,slide=0,from=where,steps=0
  const pos=(s,n)=>[68+s*282+n%4*61,65+floor(n/4)*61]
  function step(v,k){
   return v.map((n,s)=>{
    const map=maps[roundNo][s],q=n+[-1,-4,4,1][k]
    return q<0||q>=16||abs(q%4-n%4)>1||map.slice(1,-1).includes(q)?n:q
   })
  }
  const done=v=>v.every((n,i)=>maps[roundNo][i].at(-1)===n)
  function solve(){
   let queue=[[where,-1]],seen=new Set([where.join('/')])
   for(const [a,first] of queue){
    if(done(a))return first
    for(let k=0;k<4;k++){let q=step(a,k),key=q.join('/');if(!seen.has(key)){seen.add(key);queue.push([q,first<0?k:first])}}
   }
   return -1
  }
  const buttons=[142,222,302,382]
  return {
   tap(x,y){
    if(clock||slide>0)return
    if(hit(x,y,504,317,117,62)){hint=solve();api.tone(74,.22,0);return}
    const k=buttons.findIndex(X=>hit(x,y,X,317,78,62))
    if(k<0)return
    const q=step(where,k)
    if(q.every((v,i)=>v===where[i]))return j.bad(x,y,'A wall blocks both paths.')
    from=where;where=q;slide=.17;hint=-1;steps++
    api.tone(61+k*2,.14,0)
    if(done(where)){clock=.81;j.good(...pos(0,where[0]),'We found each other!');api.fx(...pos(1,where[1]),mint)}
   },
   draw(t,dt){
    if(clock>0&&(clock-=dt)<=0){
     if(roundNo===1){clock=0;j.win()}
     else {roundNo++;from=where=maps[roundNo].map(m=>m[0]);steps=0;clock=0;hint=-1}
    }
    slide=max(0,slide-dt)
    if(api.easy&&hint<0&&!clock&&slide===0)hint=solve()
    each(2,s=>{
     const m=maps[roundNo][s]
     paint(31+s*282,28,257,253,s?'#975863':'#a9725a')
     each(16,n=>{
      let [x,y]=pos(s,n),wall=m.slice(1,-1).includes(n),goal=n===m.at(-1)
      rect(x-29,y-29,58,58,wall?'#52907b':goal?lemon:(n+floor(n/4))%2?'#f8d799':cream,7)
      if(wall){rect(x-18,y-8,36,29,wine,5);rect(x-13,y-7,26,23,'#e49465');rect(x-6,y+3,11,17,mid);poly(plum,x-24,y-3,x,y-24,x+24,y-3);poly(rose,x-20,y-5,x,y-21,x+20,y-5)
       rect(x-10,y-17,19,4,'#ffb792');rect(x-14,y+3,6,8,lemon);rect(x+8,y+3,6,8,sky)
       rect(x-16,y+15,8,3,'#d5c475');rect(x+9,y+14,12,6,'#75b87a')
       rect(x+11,y+11,5,6,'#b6d578');rect(x+14,y+10,3,3,rose)
      }
      else if(goal){glow(x,y,25,lemon);heart(x,y,5+.43*sin(t*4),wine)}
      else {
       rect(x-3,y-3,6,6,'#db9d77')
       const dir=(n+s)%2?1:-1
       rect(x+dir*16-5,y-16,9,3,'#deb38777')
       rect(x+dir*19-6,y-11,7,3,'#e7a97566')
       rect(x-dir*17-6,y+17,13,3,'#df99785c')
       if((n+s)%4===1){
        rect(x-20,y-18,4,10,'#82916a')
        rect(x-24,y-14,4,4,'#9fab61')
        rect(x-21,y-22,6,6,'#df6f68')
       }
      }
     })
     const [x,y]=pos(s,where[s]),[X,Y]=pos(s,from[s]),q=smooth(1-slide/.17)
     buddy(mix(X,x,q),mix(Y,y,q)+20-9*sin(q*PI),1,t,s?sky:rose,s)
     if(m.at(-1)===where[s])heart(x+16,y-20,3)
    })
    buttons.forEach((x,i)=>{paint(x-35,290,70,53,hint===i?amber:mid);arrow(x,316,[PI,-PI/2,PI/2,0][i],1.28,hint===i?plum:cream)})
    tag('Hint',504,316,110,53,sea)
    tag(roundNo+1+' / 2',58,317,77,45)
    j.tick(dt,'Square '+(roundNo+1)+' · '+(steps?steps+(steps===1?' step · ':' steps · '):'')+'Both hearts at once')
   }
  }
 }
})

// 150. The warning light precedes each turn. Freezing in place is always safe.
ticket({title:'Quiet feet',venue:33,icon:'🏛️',
 art:'......yy....../....iywwyi..../..iywwzywwyi../iywwwyyywwwgyi/eeeeeeeeeeeeee/.wii.wii.wii../.wiw.wiw.wiw../.wiw.wiw.wiw../.wiw.wiw.wiw../.wii.wii.wii../wiiiwiiiwiiiwi/eeeeeeeeeeeeee',
 tags:'exhibit dinosaur art gallery museum paintings sculpture portraits statue museums gallery paintings historical history marble hall quiet tiptoe',
 clues:'museum|gallery|art exhibit|exhibition|art museum|sculptures|natural history|dinosaur bones|paintings|oil painting|art show|art gallery',
 example:'At the museum we tried to creep past every portrait without catching anybody’s eye. I had almost managed it when you saluted the woman with the enormous pearl earrings.',
 story:'The portraits are playing statues in the marble hall.',ending:'The lady in the last portrait winked as we passed.',
 goal:'Hold to tiptoe to the exit. Release on amber. Freeze while the portrait watches in red or return to your last rug.',
 demo:[[.38,345,306,345,306,1.66],[4.15,346,299,346,299,1.12]],
 build(api){
  const j=journal(api),rugs=[51,170,282,395,542],lengths=[1.78,1.44,1.99,1.38,1.68,1.47]
  let x=51,last=0,phase=0,k=0,hold=false,run=false,error=0,scared=false
  return {
   tap(){run=hold=true},up(){hold=false;scared=false},
   draw(t,dt){
    const extra=api.easy?.37:0
    if(run&&x<542){
     phase+=dt
     if(phase>=lengths[k]+extra+1.65){phase=0;k=(k+1)%lengths.length}
    }
    const rest=lengths[k]+extra-phase,watching=rest<-(.67+extra),warn=!watching&&rest<=0
    error=max(0,error-dt)
    if(hold&&watching&&!scared&&dt>0){
     error=.5;scared=true;x=rugs[last];j.bad(x,255,'Spotted! Release until green.')
    }else if(hold&&!scared&&!watching&&x<542&&dt>0){
     x+=dt*54
     if(x>=rugs[last+1]){last++;j.good(x,244,last===4?'Made it!':'Rug saved.',62+last*2);if(last===4){x=542;j.win()}}
    }
    const col=watching?rose:warn?amber:mint
    paint(186,12,228,151,'#c98046')
    paint(197,22,206,130,'#513353',lemon)
    for(const x of [198,402]){
     rect(x-4,30,8,104,'#e4a45c');rect(x-3,33,3,94,lemon)
     for(const y of [26,147]){dot(x,y,12,plum);dot(x,y,9,amber);dot(x,y,5,cream)}
    }
    for(let i=0;i<4;i++){
     const x=222+(i%2)*155,y=49+floor(i/2)*71
     star(x,y,5+sin(t*4+i)*1.5,'#efaa69')
    }
    oval(300,88,60,59,'#271f42')
    oval(300,96,43,47,'#653642')
    rect(265,53,70,70,'#fab685',19)
    for(let a of [-1,1]){dot(300+41*a,81,16,'#733544');dot(300+39*a,110,13,'#773844')}
    rect(261,44,78,21,'#74313c',9);rect(260,55,17,28,'#74313c');rect(319,55,21,17,'#74313c')
    rect(271,50,41,6,'#9e4e51');rect(264,55,16,6,'#9e4e51')
    rect(284,64,23,4,'#e38a6e')
    for(let z of [-1,1]){
     const X=300+z*16
     rect(X-7,74,15,3,wine);rect(300+z*21-5,96,10,5,'#ed8c74')
     if(watching){
      rect(X-8,80,16,13,cream,3);rect(X-4+cap((x-300)/48,-5,5),82,8,10,plum)
     }else rect(X-6,86,13,warn?5:3,plum)
     dot(300+z*34,105,7,lemon);dot(300+z*34,102,4,cream)
    }
    rect(294,104,13,warn?7:4,wine,4)
    poly(wine,244,141,265,117,334,117,356,141)
    each(9,i=>dot(260+i*10,121+10*sin(i*PI/8),5,lemon))
    for(const X of [117,483]){
     glow(X,87,46,col);rect(X-5,84,10,47,plum);rect(X-23,60,46,51,plum,9);rect(X-17,65,34,38,col,8);rect(X-11,71,9,20,cream)
    }
    if(watching)poly('#ff60743e',272,92,329,92,608,280,-4,280)
    rect(0,256,600,110,'#4b2a41');rect(0,256,600,10,'#ffe0a6')
    rugs.forEach((v,i)=>{rect(v-36,253,72,24,plum,5);rect(v-33,256,66,17,i<=last?mint:amber,5);rect(v-29,260,58,9,i<=last?sea:wine)})
    for(const x of [18,211,338,478]){
     rect(x,226,12,30,'#622c36');rect(x+3,228,3,26,'#efb367');dot(x+6,224,7,plum);dot(x+6,224,4,amber)
    }
    for(let i=0;i<3;i++){
     const a=[24,217,344,484]
     line(a[i],228,(a[i]+a[i+1])/2,244,wine,4)
     line((a[i]+a[i+1])/2,244,a[i+1],228,wine,4)
    }
    rect(521,171,44,82,plum,6);rect(526,178,34,75,amber,7);heart(543,200,3,wine)
    pilot(x,257+2*sin(t*15)*Number(hold&&!scared&&!watching),1.39,hold&&!scared&&!watching?'run':'idle',1)
    if(error)star(x+18,194,11,rose)
    tag(!run?'Hold to tiptoe':scared?'Let go':watching?'Freeze!':warn?'Let go':'Tiptoe',300,311,234,52,col,plum,23)
    tag(last+' / 4',503,311,97)
    j.tick(dt,(4-last)+(last===3?' rug left · ':' rugs left · ')+(scared?'Release to reset':watching?'Stay still':warn?'Eyes opening':'Eyes closed'))
   }
  }
 }
})

// 151. Learn the stamp and repair controls first. Later printer faults vary on each visit.
ticket({timed:false,title:'The tiny customs desk',venue:51,icon:'🛂',
 art:'.BBBBBBBBBB./BjjjjjjjjjjB/BjBBBBBBBBjB/BjByyyyyyBjB/BjByByBByBjB/BjByyyyyyBjB/BjByByBByBjB/BjByyyyyyBjB/BjBBBBBBBBjB/BjBwwwwwwBjB/BjjBBBBBBjjB/.BBBBBBBBBB.',
 tags:'passport customs visitor stamps language customs international security abroad backpack crossing vacation visa travel immigration luggage',
 clues:'passport|passports|customs|immigration|visa|international trip|stamp in my passport|abroad|going abroad|border crossing|passport stamps',
 example:'The first stamp in my new passport was upside down. On the flight back you drew a tiny upside-down house in your notebook so I could picture us living there.',
 story:'The sleepy passport printer has mixed up the visitors’ papers.',ending:'A neat row of little stamps and one upside-down heart.',
 goal:'Check eight passports against their arrival cards. Stamp a match. If they differ, tap Fix, then the incorrect detail on the passport.',
 demo:[[.5,188,304],[1.55,407,306],[2.42,472,116]],
 build(api){
  const j=journal(api),names=['Pip','Tilly','Finn','Mochi','Kit','Sunny','Luna','Olive'],icons=['🌷','🌿','🐰','🍪','⚽','🎨','🐝','🎂']
  const faults=[0,1,2,0,3,0,0,2]
  for(let i=7;i>2;i--){
   const other=2+floor(Math.random()*(i-1))
   ;[faults[i],faults[other]]=[faults[other],faults[i]]
  }
  const typos=['Pipp','Tily','Fin','Mochy','Kim','Sonny','Lulu','Ollie']
  let n=0,stamped=0,miss=0,fix=false
  return {
   tap(x,y){
    if(stamped||miss||n===8)return
    if(fix){
     if(!hit(x,y,427,156,215,165)||(y<194&&x<414))return
     const selected=y<150?1:y<194?2:3
     if(selected!==faults[n]){miss=.84;j.bad(x,y,'That part matches. Try the highlighted detail.');return}
     fix=false
    }else{
     if(!hit(x,y,300,307,436,66)||abs(x-300)<10)return
     if(Boolean(faults[n])!==(x>300)){miss=1.1;j.bad(x,y,faults[n]?'Something differs. Tap Fix.':'These two match.');return}
     if(faults[n]){fix=true;api.tone(66,.16,0);return}
    }
    stamped=.63;j.good(x,y,faults[n]?'Corrected!':'Welcome!',60+n)
   },
   draw(t,dt){
    miss=max(0,miss-dt)
    if(stamped>0&&(stamped-=dt)<=0){stamped=0;if(++n===8)j.win()}
    const h=min(7,n)
    each(2,i=>{
     let x=i?427:173,f=i&&!stamped?faults[h]:0
     if(stamped>0)x+=i?60*max(0,.35-stamped):-60*max(0,.35-stamped)
     paint(x-118,31,236,221,i?mid:wine)
     text(i?'Passport':'Arrival card',x,55,22,cream)
     paint(x-106,78,212,162,cream)
     rect(x-89,94,76,89,'#eab290',8)
     each(6,k=>rect(x-84,102+13*k,66,2,'#fbd79a77'))
     each(5,k=>{rect(x+99,97+k*23,5,12,'#cea97b');rect(x-104,99+k*23,5,11,'#cea97b')})
     for(const z of [-1,1]){star(x+z*90,55,6,i?mint:lemon)}
     each(31,k=>rect(x-85+k*5.45,229,2+k%2,4+(k*3+h)%3,'#57274599'))
     buddy(x-51,169,1.3,t,[rose,mint,amber,sky][h%4],h)
     each(3,k=>{
      const mark=(miss||api.easy)&&!stamped&&faults[h]===k+1
      if(i&&fix||mark){
       const u=x+[2,2,-92][k],v=[87,152,195][k],w=k===2?184:90,l=[61,39,33][k]
       rect(u,v,w,l,mark?wine:sea,6)
       rect(u+3,v+3,w-6,l-6,mark?'#ff9688':mint,4)
      }
     })
     pixelCharm(icons[(h+(f===1?1:0))%8],x+47,118,53,t)
     text(431+h*37+(f===2?10:0),x+47,171,24,mid)
     text(f===3?typos[h]:names[h],x,211,23,plum)
     if(i&&stamped>0)at(x,152,1,()=>{tag(faults[h]?'Fixed':'Welcome',0,0,156,55,sea,cream,22)},-.24)
    })
    if(fix){
     tag('Tap the error on the right',300,306,424,55,plum,cream,21)
     arrow(476,306+3*sin(5*t),-PI/2,.95,mint)
    }
    else {tag('Stamp',186,306,198,57,sea,cream,23);tag('Fix',414,306,198,57,wine,cream,23)}
    j.tick(dt,n+' / 8 travelers · '+(fix?'Which detail needs fixing?':'Compare the emblem, number and name'))
   }
  }
 }
})


// 152. Parcels inherit a little of the balloon's momentum and drift with the windsock.
ticket({title:'Chimney service',venue:0,icon:'🪂',
 art:'...rrrrrr.../..rrwwwwrr../.rrwwrrwwrr./.rwwrrrrwwr./rrwwrrrrwwrr/rrwwrrrrwwrr/.i..i..i..i./..i.i..i.i../...ii..ii.../....iiii..../....ryrr..../....ryrr..../....zzzz....',
 tags:'parcel holiday balloon drifting chimney presents parachute christmas delivery rooftop santa reindeer village stocking roof presents gifts',
 clues:'christmas morning|christmas eve|chimney|stockings|santa|santa claus|christmas gifts|christmas presents|parachute|balloon ride|hot air balloon|secret santa',
 example:'On Christmas Eve you left a drawing of a parachute by the fireplace. It took me a minute to realize you were worried about Santa getting stuck in our tiny chimney.',
 story:'Our balloon has four parcels and a very windy delivery route.',ending:'Four ribbons fluttered from four snowy roofs.',
 goal:'Tap to drop a parcel over the glowing chimney. Hold left or right of the parachute to steer. Land four parcels.',
 demo:[[.79,263,106,219,235,2.05],[3.89,475,104,532,237,2.04]],
 build(api){
  const j=journal(api),order=[1,3,0,2],wind=[24,-41,47,-54]
  let box=null,hold=false,aim=0,n=0,phase=-.95,pause=0,mark=null
  const home=i=>75+150*i
  const reach=api.easy?59:41
  return {
   tap(x){if(n===4||pause)return;aim=x;hold=true;if(!box){box={x:300+231*sin(phase),y:103,v:32*cos(phase)};api.tone(72,.3,0)}},
   move(x){if(hold)aim=x},up(){hold=false},
   draw(t,dt){
    phase+=dt*(api.easy?.62:.88);pause=max(0,pause-dt)
    const X=300+231*sin(phase),dest=home(order[min(3,n)]),w=wind[min(3,n)]
    if(box&&dt){
     const ease=api.easy?.85:1
     box.v+=cap(dt*7,0,1)*(w*ease+(hold?cap((aim-box.x)*4,-156,156):0)-box.v)
     box.x=cap(box.x+dt*box.v,18,582);box.y+=dt*78*ease
     if(box.y>=265){
      let good=abs(box.x-dest)<=reach
      mark={x:box.x,good};pause=.66
      if(good){j.good(box.x,259,'Special delivery!',66+n);if(++n===4)j.win()}
      else j.bad(box.x,265,'A bit wide. Try the glowing roof again.')
      box=null
     }
    }
    each(4,i=>{
     const x=home(i),on=order[n]===i
     rect(x-63,315,126,51,i%2?sea:wine)
     poly(plum,x-76,326,x,274,x+76,326)
     poly(i%2?rose:'#955469',x-65,320,x,280,x+65,320)
     poly(cream,x-73,320,x,271,x+73,320,x+57,318,x,282,x-65,323)
     each(3,u=>{rect(x-50+u*41,331,18,25,plum);rect(x-47+u*41,335,12,15,order.indexOf(i)<n?lemon:'#9b7193')})
     rect(x-62,320,124,5,'#49223c77')
     each(7,j=>{
      const X=x-56+18*j,Y=278+abs(3-j)*12
      rect(X,Y,10,4,'#d1edf6');rect(X+1,Y+3,4,7+j%3*4,sky)
      rect(X+1,Y+3,2,5+j%3*4,cream)
     })
     if(on){glow(x,268,76,amber);star(x,231+4*sin(t*5),15,plum);star(x,231+4*sin(t*5),12,lemon)}
     paint(x-27,267,54,39,i%2?wine:sea)
     each(2,j=>{rect(x-23,281+12*j,47,3,'#461f3d77');rect(x-13+18*j,275+11*j,3,9,'#42183177')})
     rect(x-34,263,68,12,plum);rect(x-31,266,62,6,on?mint:cream)
     for(let j=0;j<5;j++){const X=x-48+24*j
      dot(X,327,4,plum);dot(X,327,3,(i+j)%2===0?rose:lemon)
      if(order.indexOf(i)<n)glow(X,327,11,amber)
     }
     if(order.indexOf(i)<n)each(3,k=>{let a=(t*.45+k/3)%1;dot(x+12*sin(i+k*.4+t)+w*a*.4,256-a*46,3+7*a,a<.6?'#f6e1e49a':'#fcebea44')})
     if(on)rect(x-reach,257,reach*2,5,mint)
     if(order.indexOf(i)<n)heart(x,255,4,rose)
    })
    if(pause&&mark){if(mark.good)star(mark.x,225-23*(1-pause),12,lemon);else pixelCharm('🎀',mark.x,246,28,t)}
    if(box){
     const {x,y}=box
     const drift=cap(x+(265-y)*w/78,13,587)
     if(api.easy)dots(x,y+4,drift,259,cream,9)
     at(x,y,1,()=>{
      for(let a of [-1,1])line(31*a,-25,9*a,0,cream,2)
      oval(0,-31,33,14,plum);oval(0,-32,30,11,rose);oval(0,-32,12,12,cream);rect(-31,-30,62,6,rose)
      rect(-14,-10,28,24,plum);rect(-11,-7,22,18,rose);rect(-3,-8,6,18,lemon);rect(-11,-4,22,5,lemon)
     },box.v*.0016)
    }else if(!pause){
     const dx=cap(X+2*w,16,584)
     each(12,i=>{let u=(i+.5)/12,x=mix(X,dx,u),y=mix(100,254,u);dot(x,y,3.6,'#36163599');dot(x,y,2.1,cream)})
     rect(dx-11,251,22,4,plum);rect(dx-9,252,18,2,cream)
    }
    at(X,80,.83,()=>{
     line(-22,-24,-13,15,plum);line(22,-24,13,15,plum)
     oval(0,-45,44,41,plum);oval(0,-45,40,38,rose);oval(0,-45,27,38,lemon);oval(0,-45,12,38,rose)
     oval(-15,-65,6,10,'#fff7caaa')
     rect(-10,-12,20,7,plum);rect(-8,-12,16,4,'#e2a44b')
     for(const z of [-1,1]){rect(z*31,-44,3,12,'#ac244877');rect(z*19,-61,3,13,'#f5a54a')}
     oval(0,-5,6,10,amber);oval(0,-3,3,7,lemon)
     paint(-20,3,40,24,'#b57450')
     each(3,i=>rect(-15+11*i,9,5,13,wine))
     heart(0,15,2,cream)
    })
    each(29,i=>{
     const x=((i*137+t*w*.39)%628+628)%628-14
     const y=(i*43+t*(30+i%4*7))%330
     rect(round(x),round(y),i%2?2:3,i%2?2:3,'#fffce2af')
    })
    const side=X>300?93:507
    tag('Wind',side,43,138,43,mid,cream,18);arrow(side+43*Math.sign(w),44,w>0?0:PI,.71,mint)
    const a=side-Math.sign(w)*11
    for(let i=0;i<3;i++)rect(a+Math.sign(w)*i*7-2,71,5,6+i*3,i<round(abs(w)/18)?lemon:'#37203680')
    j.tick(dt,n+' / 4 parcels · '+(box?'Hold on either side to steer':'Tap to drop • watch the wind'))
   }
  }
 }
})

// 153. Each ferry fare is printed on its route. Search the six-island network for a legal suffix.
ticket({timed:false,title:'Seven little islands',venue:39,icon:'🏝️',
 art:'..GGgg.GGGg.../.gqqGggGqqGg../..GqggggggG.../ggGggbcbgGgg../.GGGbcb.GG..G./.G..cb..G...../....cb......y./....bc....yyy./....bc.....y../..eeyzee....../.iyyyzzzzzei../ttttmmmmmmmttt/..jjttjjjtjj..',
 tags:'islands ferry boat island hopping budget sailing tropical cruise tour itinerary map ports tickets holiday hopping archipelago',
 clues:'island hopping|island trip|islands|boat trip|ferry tickets|tropical holiday|ferries|greek islands|archipelago|boat ride',
 example:'On our island hopping trip, I spent the ferry money on two straw hats. You found a cheaper route on the back of the timetable and we got an extra island out of it.',
 story:'We have a pocket of coins and a string of islands to visit.',ending:'Two straw hats and one last ferry ride together.',
 goal:'Tap a connected island to sail there. Visit every star and finish at the flag within your coin budget on three trips.',
 demo:[[.51,171,68],[1.23,301,152],[1.94,430,242],[2.62,553,154]],
 build(api){
  const j=journal(api)
  const sites=[[51,154],[171,68],[171,242],[300,154],[429,68],[429,242],[549,154]]
  const ways=[[0,1,2],[0,2,3],[1,3,2],[2,3,2],[3,4,1],[3,5,2],[4,6,3],[5,6,2],[1,2,3],[4,5,3],[1,4,5],[2,5,4]]
  const goals=[[1,5],[2,4,5],[1,2,4,5]],purses=[8,11,14]
  const exits=n=>ways.filter(([a,b])=>a===n||b===n).map(([a,b,c])=>[n===a?b:a,c])
  let stageNo=0,path=[0],spent=[],tip=-1,flight=0,celebrate=0
  const cash=()=>purses[stageNo]-spent.reduce((a,b)=>a+b,0)
  function advice(n,coins,todo){
   if(n===6)return todo.length?-1:6
   for(const [b,cost] of exits(n).sort((a,b)=>Number(todo.includes(b[0]))-Number(todo.includes(a[0]))||b[0]-a[0])){
    if(cost<=coins&&advice(b,coins-cost,todo.filter(i=>i!==b))>=0)return b
   }
   return -1
  }
  const missing=()=>goals[stageNo].filter(n=>!path.includes(n))
  return {
   tap(x,y){
    if(flight||celebrate)return
    const now=path.at(-1)
    if(hit(x,y,500,315,125,58)){tip=advice(now,cash(),missing());api.tone(72,.2,0);return}
    if(hit(x,y,101,315,125,58)){tip=-1;if(path.length>1){path.pop();spent.pop();api.tone(53,.22,0)}return}
    const to=sites.findIndex(([a,b])=>dist(x,y,a,b)<=45)
    if(to<0||to===now)return
    const cost=exits(now).find(v=>v[0]===to)?.[1]
    if(!cost)return j.bad(x,y,'Follow a dotted ferry route.')
    const left=missing().filter(i=>i!==to)
    if(to===6&&left.length)return j.bad(x,y,'Visit every star first.')
    if(cost>cash()||advice(to,cash()-cost,left)<0){
     tip=advice(now,cash(),missing());return j.bad(x,y,'Too expensive. Try the bright route.')
    }
    path.push(to);spent.push(cost);tip=-1;flight=.55;api.tone(60,.22,0)
   },
   draw(t,dt){
    if(celebrate>0&&(celebrate-=dt)<=0){
     celebrate=0;if(stageNo===2)j.win();else {stageNo++;path=[0];spent=[];tip=-1}
    }
    const now=path.at(-1),prev=path.at(-2)??0
    if(flight>0&&(flight-=dt)<=0){
     flight=0;j.good(...sites[now],now===6?'Made the ferry!':'Land ahoy!',65+now)
     if(now===6)celebrate=.72
    }
    if(api.easy&&tip<0&&!flight&&!celebrate&&now!==6)tip=advice(now,cash(),missing())
    rect(0,0,600,360,'#20395a58')
    for(const [a,b,cost] of ways){
     const [x,y]=sites[a],[X,Y]=sites[b],lit=(a===now&&b===tip)||(b===now&&a===tip)
     line(x,y,X,Y,lit?mint:'#153642b0',lit?9:5);dots(x,y,X,Y,lit?lemon:cream,15)
     const u=(x+X)/2,v=(y+Y)/2
     dot(u,v,15,plum);dot(u,v,12,lit?mint:lemon);text(cost,u,v,17,plum)
    }
    sites.forEach(([x,y],i)=>{
     const starHere=goals[stageNo].includes(i)
     if(i===tip)glow(x,y,56,mint)
     oval(x,y+6,38,23,plum);oval(x,y+6,35,20,sky);oval(x,y+4,31,18,lemon);oval(x,y,26,14,'#70bf79')
     for(let z of [-1,1]){
      rect(x+z*30-5,y+19+sin(t*4+i+z)*3,11,3,cream)
      rect(x+z*19-4,y+4,10,3,'#37835c')
      dot(x+z*13,y+4,3,'#e9bc65')
     }
     if(i!==6){
      const z=i%2?-1:1
      at(x+z*18,y-4,.92,()=>{
       rect(-2,-17,5,19,'#965e49')
       rect(-1,-16,2,15,'#eb9e50')
       for(let a of [-1,1]){
        rect(a*7-6,-22,15,6,plum)
        rect(a*9-5,-20,11,4,'#34785a')
        rect(a*11-3,-16,7,4,'#88c668')
        rect(a*6-4,-26,8,6,'#acdc70')
       }
       dot(0,-16,3,'#8e5e44')
      })
     }
     if(i===6){rect(x-6,y-38,5,47,plum);poly(rose,x-1,y-39,x+24,y-29+sin(3*t)*3,x-1,y-20)}
     else if(starHere){
      if(missing().includes(i)){
       const Y=y-20+3*sin(t*4+i)
       glow(x,Y,37,amber);dot(x,Y,17,plum);dot(x,Y,14,wine);star(x,Y,14,lemon)
      }
      else heart(x,y-14,3.4,rose)
     }else {rect(x-15,y-12,20,15,wine);rect(x-12,y-11,13,10,cream);rect(x-9,y-6,6,9,sea);poly(rose,x-19,y-10,x-6,y-21,x+8,y-10)}
    })
    const u=smooth(1-flight/.55)
    ship(mix(sites[prev][0],sites[now][0],u),mix(sites[prev][1],sites[now][1],u)+22,.65,t)
    tag('Trip '+(stageNo+1),60,35,100,39);tag('Undo',101,315,125,53,wine);tag('Hint',500,315,125,53,sea)
    tag(cash()+(cash()===1?' coin':' coins'),300,315,172,53,lemon,plum,23)
    j.tick(dt,'Trip '+(stageNo+1)+' / 3 · '+(missing().length?missing().length+(missing().length===1?' star left':' stars left'):'Sail to the flag'))
   }
  }
 }
})

// 154. Mirror a pair of semaphore flags across the water.
ticket({timed:false,title:'Through the fog',venue:14,icon:'🚨',
 art:'......y....../.....wyw...../....RRRRR..../...RRRRRRR.../....iyyyi..../...wy***yw.../....iyyyi..../...RRRRRRR.../....wiiiw..../....RRRRR..../...wiiiiiw.../...RRRRRRR.../..wwwwwwwww../..RRRCCCRRR../..rrrCCCRrr..',
 tags:'lighthouse fog signals flags keeper semaphore beacon code beam torch coast cape lighthouse keeper boats coastguard mirror',
 clues:'lighthouse|fog horn|foghorn|semaphore|beacon|foggy|sea fog|waving flags|coast guard|signal flags',
 example:'Standing on the steps of the lighthouse you held a red towel in one hand and a striped one in the other. We tried to send each other messages across the cove until the fog swallowed the steps.',
 story:'A sailor across the bay is waving two flags at the lighthouse.',ending:'The final signal meant there was room for us on board.',
 goal:'Tap the circles around the keeper on the left. Make a mirror image of the sailor’s flags on the right. Match six signals.',
 demo:[[.46,77,95],[1.14,247,172],[2.4,78,249],[3.05,227,96]],
 build(api){
  const j=journal(api),signals=[[0,1],[2,0],[1,2],[0,0],[2,1],[0,2]]
  let n=0,chosen=[-1,-1],wait=0,wrong=-1,shake=0
  const point=(side,arm,k)=>[150+side*300+(arm?1:-1)*(k===1?106:75),171+(k-1)*73]
  return {
   tap(x,y){
    if(wait||n>=6)return
    for(let a=0;a<2;a++)for(let k=0;k<3;k++){
     if(dist(x,y,...point(0,a,k))>38)continue
     if(k!==signals[n][a]){wrong=a*3+k;shake=.62;return j.bad(x,y,'Match the same color at the same height.')}
     if(chosen[a]!==k){chosen[a]=k;j.good(x,y,'',65+n)}
     if(chosen[0]>=0&&chosen[1]>=0)wait=.64
     return
    }
   },
   draw(t,dt){
    if(wait>0&&(wait-=dt)<=0){wait=0;chosen=[-1,-1];if(++n===6)j.win()}
    shake=max(0,shake-dt)
    const answer=signals[min(n,5)]
    rect(0,266,600,94,grad(266,360,'#5d9cba','#302c5c'))
    each(15,k=>{let x=29+k*44,y=262+sin(t*3+k)*4;oval(x,y,27,6,sky);rect(x-17,y-4,25,3,cream)})
    each(9,i=>rect(402+sin(t*4+i)*13,309+i*6,75-i*6,3,'#ffdb8c66'))
    each(25,k=>rect((k*43+sin(t*2+k)*10+600)%600,273+(k*23)%80,10+k%4*6,3,'#bcf0fc88'))
    paint(88,240,124,135,cream)
    each(3,k=>rect(92,261+k*36,116,18,rose))
    rect(129,285,42,75,mid,11);rect(138,292,24,23,lemon);rect(149,292,4,23,wine);rect(138,299,24,4,wine);glow(153,306,25,amber);rect(161,324,5,5,amber)
    line(300,64,300,277,plum,7)
    dots(300,67,300,274,cream,16)
    rect(410,237,83,6,plum);rect(413,240,77,4,amber);rect(423,242,5,29,plum);rect(477,242,5,29,plum)
    ship(451,309,1.74,t,sea)
    each(2,s=>{
     let X=150+300*s
     tag(s?'Sailor':'You',X,37,146,44,s?mid:sea)
     if(!s)each(6,i=>{
      const a=floor(i/3),k=i%3,[x,y]=point(0,a,k),guide=api.easy&&answer[a]===k
      dot(x,y,28,plum)
      dot(x,y,24,shake&&wrong===i?rose:guide?mint:'#4a4464')
      dot(x,y,13,a?lemon:'#ff8795')
      if(!a)rect(x-8,y-2,16,4,cream);else dot(x,y,5,wine)
     })
     each(2,a=>{
      const i=s?1-a:a,k=s?answer[i]:chosen[i]
      const [x,y]=k<0?[X+(a?34:-34),223]:point(s,a,k)
      line(X,184,x,y,plum,9);line(X,184,x,y,cream,4)
      if(k<0){dot(x,y,6,amber);return}
      if(!s){glow(x,y,32,mint);dot(x,y,26,mint);dot(x,y,22,plum)}
      const dr=a?1:-1
      at(x,y,dr,()=>{
       rect(-6,-22,5,42,plum)
       poly(plum,-6,-23,28,-18+sin(t*6)*3,28,13,-6,8)
       poly(i?lemon:rose,-2,-19,25,-15+sin(t*6)*3,25,9,-2,4)
       if(!i)rect(2,-11,18,4,cream)
       else dot(12,-5,5,wine)
      },0,1)
     })
     buddy(X,239,1.88,t,s?mid:rose,s)
     if(wait)heart(X,117,4,mint)
    })
    tag(min(n,6)+' / 6',300,318,101)
    j.tick(dt,n+' / 6 signals · Red on your left, gold on your right')
   }
  }
 }
})

// 155. A cloth dragon is a chain of articulated sections. Its head follows a finger at walking speed.
ticket({title:'A dragon down our street',venue:25,icon:'🐲',
 art:'..z....z...../..iz..iz..q../.qrqrrqqrqg../grwwrrwwrro../.rwkrrwkrrozo/.hrrhhrrrRo../yiyhkrrkhyyy./.rhhhhhhrro../.RwwwkwwwR.../..RPPPPPR..../...oyyyo...../....zzr......',
 tags:'dragon parade chinese lunar new years lion feast drum streets lantern parade china chinatown spring festival red envelope cultural dancers',
 clues:'lunar new year|chinese new year|lion dance|dragon dance|chinatown|street parade|red envelopes|dragon parade|lantern festival|festival parade',
 example:'At the Lunar New Year parade in Chinatown you lifted the back of my coat so the dragon could pass. The kid holding the tail turned around and bowed to you.',
 story:'The paper dragon wants to light the lanterns down our street.',ending:'The tail did one last wiggle for the crowd.',
 goal:'Drag to lead the dragon to the eight glowing lanterns in order. Steer around the striped stalls. Let go to rest.',
 demo:[[.5,65,279,76,67,1.05],[1.78,76,67,263,60,1.04],[3.04,263,60,292,166,.75],[4.03,292,166,155,202,.86]],
 build(api){
  const j=journal(api)
  const lamps=[[77,67],[263,60],[292,166],[155,202],[247,294],[439,293],[525,177],[461,58]]
  const blocks=[[174,130],[373,219],[385,95],[132,294]]
  const path=Array.from({length:16},(_,i)=>[53,273+i*15])
  let target=null,n=0,clang=0,anim=0,face=0
  const release=()=>{target=null}
  return {
   tap(x,y){target=[x,y]},move(x,y){if(target)target=[x,y]},up:release,
   draw(t,dt){
    clang=max(0,clang-dt)
    if(target&&dt&&n<8){
     const [x,y]=path[0],distance=dist(x,y,...target)
     const step=min(distance,(api.easy?157:184)*dt)
     if(distance>.5){
      const X=cap(x+(target[0]-x)*step/distance,18,582),Y=cap(y+(target[1]-y)*step/distance,23,338)
      face=Math.atan2(Y-y,X-x);anim+=step/20
      const bad=blocks.find(([a,b])=>hit(X,Y,a,b,api.easy?66:82,api.easy?45:62))
      if(bad){
       if(!clang)j.bad(x,y,'A stall! Curve around the striped roof.')
       clang=.48
      }else{
       path[0]=[X,Y]
       for(let k=1;k<path.length;k++){
        const [a,b]=path[k-1],[u,v]=path[k],d=dist(a,b,u,v)
        if(d>16)path[k]=[a+(u-a)*16/d,b+(v-b)*16/d]
       }
       if(dist(X,Y,...lamps[n])<(api.easy?40:31)){
        j.good(...lamps[n],'',61+2*n);if(++n===8)j.win()
       }
      }
     }
    }
    rect(0,0,600,360,'#1c1a3c44')
    blocks.forEach(([x,y],i)=>{
     oval(x,y+32,47,8,'#21122999');paint(x-34,y-15,68,43,wine)
     for(let q of [-1,1]){dot(x+q*22,y+30,7,plum);dot(x+q*22,y+30,4,amber);dot(x+q*22,y+30,2,wine)}
     rect(x-28,y-7,56,19,amber);rect(x-30,y-21,4,42,'#be6751');rect(x+26,y-21,4,42,'#be6751')
     rect(x-32,y+9,64,7,'#c6885c')
     for(let m=0;m<7;m++){
      const a=x-42+12*m
      rect(a,y-28,12,25,m%2?cream:rose)
      oval(a+6,y-5,6,5,m%2?cream:rose)
     }
     pixelCharm(i%2?'🍪':'🌷',x,y+10,24,t);rect(x-28,y+19,56,4,'#5f2342')
    })
    lamps.forEach(([x,y],i)=>{
     const a=i===n,col=i<n?mint:a?amber:'#8d6376'
     if(a){glow(x,y,59+6*sin(6*t),lemon);star(x-26,y+3*sin(t*6),7,cream);star(x+28,y+9,6,cream)}
     paint(x-12,y-25,24,48,plum);rect(x-8,y-23,16,5,i>n?wine:lemon);oval(x,y,22,20,plum);oval(x,y,19,17,col)
     for(let z of [-1,1])rect(x+z*14-1,y-11,3,21,'#63335155')
     rect(x-2,y+19,4,8,i>n?rose:lemon);rect(x-5+sin(t*2)*2,y+26,10,7,col)
     text(i+1,x,y,21,i>n?cream:plum)
    })
    if(target)dots(...path[0],...target,'#fff7dfa2',6)
    for(let i=path.length-1;i>0;i--){
     const [x,y]=path[i],a=sin(anim-i*.82+t*1.9)*3
     if(i%2===0){rect(x-2,y+5+a,5,14,plum);dot(x,y+19+a,4,lemon)}
     const r=13-max(0,i-11)*2
     dot(x,y+a,r+2,plum);dot(x,y+a,r,i%3?rose:amber);dot(x-3,y+a-4,max(2,r*.42),lemon);rect(x-r*.5,y+a+3,r,3,'#a4334c88')
    }
    at(...path[0],1,()=>{
     for(const a of [-1,1]){
      line(-9,11*a,-21,a*24,amber,5);dot(-22,a*24,4,lemon)
      poly('#59b38d',-8,0,-36,a*20,-21,0)
     }
     rect(-16,-19,37,38,plum,9);rect(-13,-16,31,32,clang?wine:rose,8)
     for(const a of [-1,1]){
      dot(3,a*10,7,cream);dot(6,10*a,4,plum)
      line(21,a*7,31,a*(14+3*sin(t*8)),lemon,2)
     }
     rect(11,-9,15,18,amber,6);for(const a of [-1,1])dot(21,4*a,2,plum)
    },face)
    j.tick(dt,n+' / 8 lit · '+(target?'Avoid the striped roofs':'Drag toward the next gold lantern'))
   }
  }
 }
})

// 156. A lightly damped pendulum. The ballast changes torque, not the cabin angle directly.
ticket({title:'The swaying cabin',venue:4,icon:'🚡',
 art:'...........CCB/......CCCBB.../.CCCBB.ll...../......cl....../...rrrrrrrr.../..hhhhhhhhhR../.rwwwiwwwiwrR./.rssjiwsjiwrR./.rsjjiwsjiwrR./.ryyyyyyyyyRr./.rrrrrRrrrrRR./..RRRRRRRRRR../...bbbbbbbb...',
 tags:'cable gondola mountain peaks chairlift tram ropeway alpine ridge view swinging wind hillside hike snowy winter resort heights balance',
 clues:'cable car|ski lift|gondola lift|tramway|chair lift|chairlift|funicular|ropeway|alps|afraid of heights|top of the mountain',
 example:'I sat in the middle of the cable car so I wouldn’t see how high we were. At the top you told me the whole valley had been the same color as my scarf.',
 story:'Everyone keeps moving to the window to look at the valley.',ending:'The last cabin settled gently into the summit station.',
 goal:'Slide the suitcase along the bottom rail to counter the tilt. Keep the cabin level in the mint band for ten seconds total.',
 demo:[[.48,295,303,174,310,.73],[3.61,174,304,403,308,.57]],
 build(api){
  const j=journal(api),load=[.61,-.5,.73,-.73,.34]
  let shift=0,theta=-.27,omega=0,travel=0,hold=false,run=false,warn=0,steady=0,stalled=0
  const set=x=>{shift=cap((x-300)/207,-1,1)}
  return {
   tap(x,y){if(y>237){hold=run=true;set(x)}},move(x){if(hold)set(x)},up(){hold=false},
   draw(t,dt){
    const k=min(4,floor(travel/2)),passenger=load[k],tolerance=api.easy?.15:.097
    const d=run?dt:0
    omega+=d*(-21*(theta+.43*(passenger+shift))-6.6*omega)
    theta+=omega*d
    const okay=abs(theta)<tolerance&&abs(passenger+shift)<(api.easy?.38:.25)
    if(d>0&&travel<10){
     steady=okay?steady+d:0
     stalled=okay?0:stalled+d
     if(steady>.23){
      travel=min(10,travel+d)
      if(floor(travel/2)>k){j.good(300,78,'Level!',64+k*2);if(travel===10)j.win()}
      warn=0
     }else if(!warn&&abs(theta)>.35){
      j.bad(300,200,'Move the case toward the high side.');warn=1
     }
    }
    const offset=(travel*97)%154
    line(0,74,600,6,plum,7);line(0,70,600,2,cream,1)
    each(5,i=>{const x=i*154-offset;rect(x,70-x*.113,10,9,mid)})
    at(300,43,1,()=>{
     rect(-7,-2,14,61,plum);rect(-3,-2,6,61,'#e8b375')
     paint(-119,47,238,138,wine)
     rect(-110,60,220,75,grad(60,135,'#78b6d6','#f5d89d'),7)
     rect(-108,62,211,5,cream)
     rect(-99,68,198,3,'#f2cf8999')
     rect(-110,130,220,3,'#7a5253')
     each(3,i=>{const x=-83+i*77;poly('#fff7ee50',x,67,x+22,67,x-8,123,x-27,123)})
     buddy(0,132,1.1,t,rose)
     buddy(110*passenger,132,1.15,t,amber,1)
     for(let x of [-37,37])rect(x-4,53,8,87,plum)
     rect(-116,133,232,32,rose,6);rect(-111,143,222,5,cream)
     rect(-110,154,220,23,plum)
     rect(shift*82-20,151,40,24,amber,4)
     rect(shift*82-7,146,14,7,plum,4);rect(shift*82-4,149,8,3,cream)
     for(let z of [-1,1]){
      rect(shift*82+z*12-2,151,4,24,wine)
      dot(z*99,141,6,plum);dot(z*99,141,4,lemon)
      rect(z*59-3,147,6,10,wine)
     }
     each(4,i=>{const xx=-87+i*52;rect(xx,49,20,4,'#df9662')})
    },-theta)
    dot(300,43,14,plum);dot(300,43,7,amber)
    tag(floor(travel)+' / 10 s',89,35,124,46,mid)
    rect(43,49,95,4,plum);rect(43,49,95*travel/10,4,mint)
    paint(463,60,116,47,plum);rect(521-90*tolerance,69,180*tolerance,29,mint)
    rect(518+cap(theta*90,-47,47),68,7,30,cream)
    if(!okay){
     const dir=passenger+shift>0?-1:1,X=300+dir*202,Y=174+3*sin(t*4)
     dot(X,Y,28,plum);arrow(X,Y,dir<0?PI:0,1.37,lemon)
    }
    else heart(511,161+sin(t*5)*4,5,mint)
    paint(44,270,512,70,mid);rect(93,303,414,8,plum);rect(93,304,414,3,cream)
    each(9,i=>rect(92+i*51.75,300,3,14,lemon))
    if(api.easy||stalled>3){const X=300-passenger*207;glow(X,306,42,mint);rect(X-28,300,56,14,mint,6)}
    pixelCharm('🧳',300+207*shift,303,63,t)
    j.tick(dt,floor(travel)+' / 10 seconds · '+(okay?'Level!':passenger+shift>0?'Move the suitcase left':'Move the suitcase right'))
   }
  }
 }
})

// 157. Polyominoes travel with a highlighted anchor. A placed item can be lifted directly.
ticket({timed:false,title:'One carry-on',venue:15,icon:'🎒',
 art:'....cccc..../...c....c.../...hrrrrrh../..hrhrrrhR../.hrhrrrrrhR./.rrrriiirrR./.rrrryyrrrR./.RRRRRRRRRR./.RiiiiiiiiR./.RiyyoyyyiR./.RiiiiiiiiR./.RRRRRRRRRR./..bbbbbbbb..',
 tags:'carryon packing backpack suitcase belongings fit packed vacation weekend clothes shoes souvenirs carry luggage travel packing holiday suitcase shorts',
 clues:'packing list|pack a bag|packing|suitcase|carry on|carryon|backpack|packed our bags|packed my bag|overpacked|packing together|backpacking',
 example:'I packed two sweaters for our weekend away. You managed to fit a whole bag of oranges into the same carry-on, down to the very last one in the toe of a shoe.',
 story:'Can we get the lid closed with all our souvenirs inside?',ending:'The zipper slid shut with one very satisfying click.',
 goal:'Tap a piece, then a square for its white dot. Fit all four pieces in each suitcase. Tap a packed piece to lift it.',
 demo:[[.43,401,119],[1.02,73,112],[1.7,518,119],[2.31,283,112]],
 build(api){
  const j=journal(api)
  const layouts=[
   [[[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[0,1]],[[0,0],[-1,1],[0,1]]],
   [[[0,0],[0,1],[1,1],[1,2]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[-1,1],[0,1],[0,2]],[[0,0],[0,1],[1,1],[2,1]]]
  ]
  const colors=[rose,'#5ec8bb',amber,'#aa99dc'],pads=[[404,107],[519,107],[404,223],[519,223]]
  let k=0,selected=-1,wait=0,placed=[null,null,null,null],hint=-1,miss=0
  const y0=()=>k===0?112:74,rows=()=>3+k
  function cells(p,n){
   const x=n%4,y=floor(n/4),out=[]
   for(const [dx,dy] of layouts[k][p]){
    if(x+dx>=4||x+dx<0||y+dy>=rows()||y+dy<0)return null
    out.push(n+dx+dy*4)
   }
   return out
  }
  function advice(p,used,others){
   for(let a=0;a<rows()*4;a++){
    const q=cells(p,a)
    if(q&&q.every(v=>!used.includes(v))&&(!others.length||advice(others[0],used.concat(q),others.slice(1))>=0))return a
   }
   return -1
  }
  function choose(){
   const free=[0,1,2,3].filter(i=>!placed[i])
   if(!free.length)return
   if(selected===-1)selected=free[0]
   hint=advice(selected,placed.flat().filter(v=>v!==null),free.filter(i=>i!==selected))
  }
  return {
   tap(x,y){
    if(wait)return
    const p=pads.findIndex(([u,v])=>hit(x,y,u,v,110,110))
    if(hit(x,y,461,317,218,56)){choose();api.tone(68,.15,0);return}
    if(p>=0){selected=p;placed[p]=null;hint=-1;api.tone(62+p,.14,0);if(api.easy)choose();return}
    const c=round((x-73)/70),r=round((y-y0())/70)
    if(c<0||c>=4||r<0||r>=rows())return
    const n=c+r*4,prev=placed.findIndex(a=>a?.includes(n))
    if(prev>=0){placed[prev]=null;selected=prev;hint=-1;api.tone(58,.18,0);return}
    if(selected<0)return j.bad(x,y,'Pick a piece on the right first.')
    const q=cells(selected,n),used=placed.flat(),others=[0,1,2,3].filter(i=>!placed[i]&&i!==selected)
    if(!q||q.some(v=>used.includes(v))){miss=.47;return j.bad(x,y,'The white dot marks the anchor square.')}
    if(others.length&&advice(others[0],used.concat(q),others.slice(1))<0){
     choose();miss=.5;return j.bad(x,y,'That blocks a piece. Try the glowing square.')
    }
    placed[selected]=q;selected=-1;hint=-1;j.good(x,y,'A perfect fit!');if(!others.length)wait=.75
   },
   draw(t,dt){
    if(wait>0&&(wait-=dt)<=0){
     wait=0;if(k===1)j.win()
     else{k++;placed=[null,null,null,null];hint=-1;selected=-1}
    }
    miss=max(0,miss-dt)
    const top=y0()-43,bottom=top+rows()*70+20
    rect(134,top-17,90,38,plum,9);rect(142,top-10,74,22,cream,7)
    paint(23,top,311,bottom-top,'#a95454');paint(34,top+6,289,bottom-top-14,mid)
    for(const x of [25,322])for(const y of [top+29,bottom-56]){rect(x,y,8,34,plum);rect(x+1,y+3,6,27,amber);rect(x+2,y+7,4,6,cream)}
    for(let x of [63,261])rect(x,top+4,24,6,'#f0ba79')
    each(rows()*4,n=>{
     const x=73+n%4*70,y=y0()+floor(n/4)*70,p=placed.findIndex(a=>a?.includes(n))
     rect(x-32,y-32,64,64,p>=0?colors[p]:'#48527c',8)
     if(p<0){rect(x-23,y-23,11,3,'#acb2db55');rect(x-23,y-20,3,8,'#acb2db55');rect(x+13,y+21,11,3,'#29346077');rect(x+21,y+13,3,8,'#29346077')}
     if(p>=0){rect(x-31,y-31,62,6,'#fff8d356');rect(x-30,y+22,60,8,'#3c234557');if(placed[p][0]===n)pixelCharm(['🧣','🍪','📷','🐰'][p],x,y,46,t)}
     if(n===hint){glow(x,y,40,mint);dot(x,y,14+sin(5*t)*2,cream);dot(x,y,7,sea)}
    })
    tag('Bag '+(k+1)+' / 2',465,27,169,36)
    pads.forEach(([x,y],i)=>{
     paint(x-52,y-51,104,102,selected===i?miss?rose:amber:plum)
     if(placed[i]){heart(x,y,4,mint);return}
     const parts=layouts[k][i]
     const xs=parts.map(v=>v[0]),ys=parts.map(v=>v[1])
     parts.forEach(([u,v],m)=>{
      const X=x+27*(u-(Math.min(...xs)+Math.max(...xs))/2),Y=y+27*(v-Math.max(...ys)/2)
      rect(X-13,Y-13,26,26,colors[i],4);rect(X-10,Y-11,20,3,'#fffbeb77')
      if(m===0){dot(X,Y,9,plum);dot(X,Y,6,cream)}else if(m===1)pixelCharm(['🧣','🍪','📷','🐰'][i],X,Y,19,t)
     })
    })
    tag('Show a spot',461,317,217,48,sea)
    j.tick(dt,placed.filter(Boolean).length+' / 4 packed · '+(selected<0?'Choose a piece':'Place its white dot'))
   }
  }
 }
})


// 158. Directions are relative to the courier, including after a U-turn.
ticket({timed:false,title:'Turn at the bakery',venue:44,icon:'🛵',
 art:'.........yy.../.........bk.../..bb...rrb..../.cbbb..yrbrr../...b...bbrrr../..rrrrrb..r.../.rhyrrrbr..r../.rrRRRRRrrrr../.ccc...b..bbb./kBBBk....kBBBk/kByBk....kByBk/.kkk......kkk.',
 tags:'scooter moped courier vespa navigation delivery bakery corners driving traffic city italy streets vacation exploring directions route neighborhoods',
 clues:'scooter|vespa|moped|delivery driver|turn left|turn right|driving around|italy|lisbon|rome|city streets|street corners',
 example:'On the scooter in Lisbon, I kept calling out directions a block too late. We passed the same bakery four times before you pulled over and bought us two custard tarts.',
 story:'Our pastry delivery list starts at the far end of town.',ending:'Five warm boxes delivered and a custard tart for the road.',
 goal:'Give directions from the rider’s seat. Each button turns the scooter and moves one block. Visit five gold addresses.',
 demo:[[.38,212,316],[1.06,212,316],[1.74,212,316],[2.43,338,316]],
 build(api){
  const j=journal(api),orders=[1,6,11,8,2],deltas=[-4,1,4,-1],signs=['Left','Ahead','Right','U-turn'],turns=[-1,0,1,2]
  const pos=n=>[87+142*(n%4),43+72*floor(n/4)]
  let loc=12,old=12,dir=0,oldDir=0,slide=0,n=0,bump=-1,delay=0
  const valid=(p,d)=>{let next=p+deltas[d];return next>=0&&next<16&&abs(next%4-p%4)<=1}
  const metric=p=>abs(p%4-orders[n]%4)+abs(floor(p/4)-floor(orders[n]/4))
  return {
   tap(x,y){
    if(n===5||slide>0)return
    let i=signs.findIndex((s,k)=>hit(x,y,89+k*141,315,137,63))
    if(i<0)return
    const d=(dir+turns[i]+4)%4
    if(!valid(loc,d)){delay=.46;bump=i;return j.bad(x,y,'That way runs into the river.')}
    old=loc;oldDir=d-turns[i];dir=d;loc+=deltas[dir];slide=.46;api.tone(60+i,.2,0)
   },
   draw(t,dt){
    if(slide>0&&(slide-=dt)<=0){slide=0;if(loc===orders[n]){j.good(...pos(loc),'Delivered!',63+n);if(++n===5)j.win()}}
    delay=max(0,delay-dt)
    paint(46,9,508,274,mid)
    each(4,i=>{
     const [x]=pos(i),[,y]=pos(i*4)
     rect(x-24,15,48,260,'#62617c',8);rect(53,y-23,493,46,'#62617c',8)
    })
    each(16,i=>{
     const [x,y]=pos(i)
     if(i%4<3){
      for(let r=0;r<5;r++){rect(x+26,y+r*8-17,6,4,'#feeabfa8');rect(x+110,y+r*8-17,6,4,'#feeabfa8')}
      for(let h=0;h<3;h++)rect(x+42+22*h,y-1,13,3,'#f9d07899')
      rect(x+33,y-19,75,2,'#ffe8c966');rect(x+33,y+19,75,2,'#ffdbc966')
     }
     if(i<12){rect(x-1,y+23,3,12,'#f7cd8188');rect(x-1,y+41,3,10,'#f7cd8188')}
     if(i%4<3&&i<12){
      const col=[rose,sky,mint,amber][(i+floor(i/4))%4]
      rect(x+29,y+22,84,30,plum,5);rect(x+31,y+23,80,25,'#9c9365',3)
      let side=i%2?26:0
      if(i===5){
       rect(x+34,y+25,74,21,'#72a878',3)
       oval(x+71,y+35,15,10,mid);oval(x+71,y+35,11,7,sky)
       rect(x+69,y+27,4,8,cream)
      }else{
       rect(x+34+side,y+25,53,22,wine)
       rect(x+37+side,y+20,47,20,col,4)
       rect(x+41+side,y+19,36,4,cream);rect(x+39+side,y+30,42,3,'#62334b66')
       rect(x+42+side,y+23,12,6,'#eee0bc')
       rect(x+63+side,y+23,9,5,'#643850aa')
       each(3,k=>rect(x+41+side+15*k,y+39,9,6,k===1?mid:cream))
       if(i%3===0){rect(x+67+side,y+15,7,9,wine);rect(x+65+side,y+14,11,4,'#87364d')}
      }
      for(let b of i===5?[34,102]:[97-side*2]){
       dot(x+b+1,y+37,12,plum);dot(x+b+1,y+35,10,spruce);dot(x+b-2,y+32,8,'#73b576')
       rect(x+b-6,y+27,6,4,'#b9db83')
      }
     }
     if(i===orders[n]){
      glow(x,y,36,lemon);dot(x,y,24,plum);dot(x,y,21,lemon)
      text(n+1,x,y,23,wine);star(x+18,y-15+3*sin(4*t),7,cream)
     }
    })
    const [x,y]=pos(old),[X,Y]=pos(loc),f=smooth(1-slide/.46),a=mix(oldDir,dir,min(1,f*3))*PI/2
    at(mix(x,X,f),mix(y,Y,f),1,()=>{
     rect(-6,-24,12,49,plum,6);rect(-13,-17,26,37,plum,8);rect(-10,-14,20,31,rose,5)
     rect(-17,-11,34,6,plum)
     dot(0,0,12,plum);dot(0,0,9,amber);rect(-6,-5,12,4,cream)
     rect(-9,11,18,7,wine);rect(-10,10,20,7,'#e3a573');rect(-1,10,3,7,cream)
     rect(-18,-14,5,6,sky);rect(13,-14,5,6,sky)
     poly(plum,-16,-17,0,-35,16,-17);poly(mint,-10,-20,0,-31,10,-20)
    },a)
    signs.forEach((s,i)=>{
     const d=(dir+turns[i]+4)%4,good=valid(loc,d),tip=n<5&&api.easy&&good&&metric(loc+deltas[d])<metric(loc)
     const X=89+i*141
     paint(X-66,288,132,53,bump===i&&delay?rose:tip?sea:good?mid:plum)
     arrow(X-42,314,(d-1)*PI/2,.78,good?mint:'#9b8593')
     text(s,X+15,315,19,good?cream:'#d0acb5')
    })
    j.tick(dt,n+' / 5 delivered · Mint arrows show where you’ll go')
   }
  }
 }
})

// 159. Every probe gives an exact radial distance. Two rings usually leave just two candidates.
ticket({timed:false,title:'The sunken key',venue:42,icon:'🧭',
 art:'.....iyyii...../...iyzzzzzyi.../..yzCCCCCzzy../.yzCjsCsjCCzy./izCjsCCCsjjCzi/yzCCsCChrCCCzy/yzCssChrCCsszy/yzCCCw*rCCCCzy/yzCsswCCCCsszy/yzCCwiCCCCCCzy/izCisCCCjjsCzi/.yzCjsCsjCCzy./..yzCCCCCzzy../...iyzzzzyi.../.....iyyi.....',
 tags:'treasure reef map key sonar lagoon shipwreck diver coral ocean adventure treasure hunt sunken captain sand lost island pirates',
 clues:'buried treasure|treasure hunt|shipwreck|sunken|sonar|lost my keys|treasure map|lost keys|snorkel trip|lagoon|pirate|treasure chest',
 example:'You called the shallow end of the lagoon a shipwreck site because I lost my keys there. They were exactly where the tiny yellow fish kept circling.',
 story:'Three brass keys slipped through the boards above the lagoon.',ending:'The last brass key came up with a strand of pink seaweed.',
 goal:'Tap a shell to send a sonar ring. The key lies on the edge of every ring. Find three keys where the rings meet.',
 demo:[[.41,299,222],[1.31,229,150],[2.25,369,294]],
 build(api){
  const j=journal(api),keys=[25,5,18],colors=[lemon,mint,'#ffa6cf']
  let pings=[],n=0,wait=0,bump=0
  const pos=i=>[89+(i%7)*70,78+floor(i/7)*72]
  function fits(i){return pings.every(p=>abs(dist(...pos(i),...pos(p.i))-p.r)<.001)}
  return {
   tap(x,y){
    if(wait||n===3||bump)return
    const i=round((x-89)/70)+round((y-78)/72)*7
    if(i<0||i>=28||dist(x,y,...pos(i))>38)return
    if(i===keys[n]){wait=.92;j.good(...pos(i),'There it is!',70+n);return}
    if(pings.find(p=>p.i===i))return j.bad(x,y,'Try a different shell on the ring.')
    const r=dist(...pos(i),...pos(keys[n]))
    pings.push({i,r,age:0});if(pings.length>3)pings.shift()
    bump=.42;api.tone(75-r/13,.45,0)
    if(pings.length>1&&!pings.slice(0,-1).every(p=>abs(dist(...pos(p.i),...pos(i))-p.r)<.001))
     j.bad(x,y,'Try a shell on both circles.')
   },
   draw(t,dt){
    bump=max(0,bump-dt)
    if(wait>0&&(wait-=dt)<=0){wait=0;pings=[];if(++n===3)j.win()}
    rect(0,0,600,360,'#11284177')
    each(17,i=>{
     const x=12+(i*191)%565+sin(i+t)*6,y=350-((i*43+t*(19+i%4))%354)
     dot(x,y,4+i%3,'#a9ffff46');rect(x-2,y-3,3,2,'#ebffffbc')
    })
    each(28,i=>{
     const [x,y]=pos(i),ping=pings.some(a=>a.i===i)
     const hint=(api.easy||pings.length===3)&&pings.length&&fits(i)
     if(hint)glow(x,y,38,lemon)
     oval(x,y+11,24,10,'#21203b99')
     if(wait&&keys[n]===i){glow(x,y,42,lemon);pixelCharm('🔑',x,y-8,52,t);return}
     for(let r=-2;r<=2;r++)at(x,y+11,.95,()=>{
      rect(-7,-28,14,28,plum,6)
      rect(-5,-26,10,24,ping?'#45708a':hint?lemon:['#efaaa1','#b5aadf','#e89790','#f6c88c'][i%4],4)
      rect(-3,-25,3,17,cream);rect(2,-20,2,12,'#8f486577')
     },r*.367)
     rect(x-8,y+8,16,6,amber)
     dot(x,y,5,plum);dot(x,y,2,cream)
    })
    pings.forEach((p,i)=>{
     p.age+=dt
     const [x,y]=pos(p.i),r=p.r*smooth(p.age/.39)
     const c=api.c
     c.beginPath();c.arc(x,y,r,0,PI*2);c.lineWidth=7;c.strokeStyle='#17183d99';c.stroke()
     c.lineWidth=4;c.strokeStyle=colors[i];c.stroke()
     dot(x,y,7,plum);dot(x,y,4,colors[i])
    })
    tag(n+' / 3 keys',300,24,150,36)
    if(pings.length)tag(pings.length===1?'Try the edge of the ring':'Find where the rings cross',300,339,334,36,mid,cream,19)
    j.tick(dt,n+' / 3 keys · '+(!pings.length?'Pick any shell':pings.length===1?'Try the edge of this ring':'Find a crossing on a shell'))
   }
  }
 }
})

// 160. A continuous row of eight different shopfronts. Each has three independent clues.
ticket({timed:false,title:'Find our café',venue:2,icon:'🏘️',
 art:'..RRRRRRRR.../.rrrwwwrrrR../.rrrwwwrrrR../rwwrrrwwwrrrR/RiiRRRiiiRRRi/ciiiiiiiiiiic/ciCCCiiCCCiii/ciCjsiiCssiii/ciCjsiiCjsii./bbCCCiiCCCbbb/GggggiiCCCggG/cbbbciiCCCbbc/eeeeeeeeeeeee',
 tags:'cafe sightseeing paris neighborhood streets storefront awning window shopping patisserie souvenir tourists sidewalk walking travel address directions flowers store',
 clues:'street cafe|sidewalk cafe|little cafe|our cafe|paris|patisserie|french bakery|window shopping|shopping street|old town|strolling|street market|street café',
 example:'In Paris we walked the length of our street twice before we found the little café again. You remembered the awning and I remembered the tulips in an empty jar of mustard.',
 story:'Four scribbled addresses are missing their house numbers.',ending:'Our table was still free beside the geraniums.',
 goal:'Swipe the street left or right. Find the striped awning, sign and planter on the card, then tap the shop door. Find four places.',
 demo:[[.38,421,213,235,215,.46],[1.07,438,214,245,209,.43],[1.82,305,233],[2.65,187,219,383,220,.49]],
 build(api){
  const j=journal(api),wants=[2,7,4,1],sign=['☕','🍪'],plant=['🌷','🌿'],palette=['#e8575e','#236b91']
  let n=0,scroll=0,start=0,drag=false,down=0,wait=0,wrong=0,walk=0
  function canopy(x,y,w,c){
   const u=w/9
   for(let i=0;i<9;i++){
    const a=x-w/2+i*u
    rect(a,y,u+.5,w*.157,i%2?cream:c)
    oval(a+u*.5,y+w*.155,u*.5,w*.041,i%2?'#e9c690':c)
   }
  }
  const loop=i=>(i%8+8)%8
  function choose(x,y){
   if(y<109||y>312)return
   const i=round(scroll+(x-300)/206)
   if(loop(i)===wants[n]){scroll=i;wait=.78;j.good(x,y,'We found it!',65+n)}
   else {wrong=.78;j.bad(x,y,'Check the awning, the sign and the plant.')}
  }
  return {
   tap(x,y){if(wait||n===4)return;start=x;down=scroll;drag=true;walk=0},
   move(x){if(drag){walk=max(walk,abs(x-start));scroll=down+(start-x)/206}},
   up(x,y){if(!drag)return;drag=false;scroll=round(scroll);if(walk<11&&abs(x-start)<11)choose(x,y)},
   draw(t,dt){
    wrong=max(0,wrong-dt)
    if(wait>0&&(wait-=dt)<=0){wait=0;if(++n===4)j.win()}
    const target=wants[min(3,n)]
    rect(0,300,600,60,'#70465b');rect(0,306,600,7,'#c4847d')
    each(3,k=>each(8,i=>{const x=i*85-65+40*(k%2);rect(x,315+k*16,80,3,'#c0807770');rect(x,316+k*16,3,13,'#55284677')}))
    for(let i=round(scroll)-2;i<=round(scroll)+2;i++){
     const v=loop(i),x=300+(i-scroll)*206,clr=palette[v%2],match=target===v
     if(x<-110||x>710)continue
     paint(x-100,117,200,185,['#e4957c','#e0b976','#80b6aa','#cb8d9d'][v%4])
     rect(x-102,108,204,17,plum,4);rect(x-98,111,196,6,'#edbd84')
     rect(x-97,158,194,10,'#80335244');rect(x-95,185,7,94,'#91445555')
     rect(x-83,165,104,110,plum,7);rect(x-78,170,94,100,mid)
     rect(x-76,177,90,76,'#326783')
     rect(x-36,168,7,93,plum)
     poly('#ffffff33',x-74,181,x-45,180,x-70,242,x-76,242)
     rect(x+33,160,55,143,plum,5);rect(x+39,166,43,130,clr,4)
     rect(x+45,175,31,58,amber);rect(x+45,256,31,29,'#ffffff44')
     rect(x+59,175,4,58,clr);rect(x+45,197,31,4,clr);rect(x+45,214,31,4,clr)
     rect(x+47,258,27,22,'#401f3a44');rect(x+53,159,16,7,lemon)
     rect(x+25,294,70,9,plum);rect(x+28,296,64,4,'#c99d74')
     rect(x+19,301,83,7,'#bd7e6e')
     dot(x+72,245,4,lemon)
     canopy(x,121,189,clr)
     rect(x-86,163,9,28,wine);glow(x-82,181,26,amber);dot(x-82,183,7,lemon)
     each(7,b=>{dot(x-65+22*b,161,3,(v+b)%3?amber:mint)})
     paint(x-66,171,70,58,cream);pixelCharm(sign[(v>>1)&1],x-31,201,51,t)
     rect(x-70,279,75,23,wine,6);rect(x-74,275,83,7,'#b5664f')
     each(5,u=>{rect(x-66+14*u,282,9,14,'#ba6755');rect(x-65+14*u,282,2,12,'#efb178')})
     for(let r=-1;r<=1;r++)pixelCharm(plant[v>>2],x-32+23*r,260+sin(t+r)*3,36,t)
     if(match&&(api.easy||wait))glow(x+61,222,44,mint)
     if(match&&wait)heart(x+61,197,5)
    }
    paint(121,7,358,87,wrong?amber:cream)
    each(5,k=>{rect(261,20+k*13,3,6,'#c99872');rect(356,20+k*13,3,6,'#c99872')})
    canopy(199,40,106,palette[target%2]);pixelCharm(sign[(target>>1)&1],309,51,56,t);pixelCharm(plant[target>>2],404,49,56,t)
    tag(min(4,n+1)+' / 4',65,48,92)
    if(!wait){arrow(126,332,PI,1,lemon);arrow(473,332,0,1,lemon);tag('Swipe to explore',300,332,240,38,wine,cream,21)}
    j.tick(dt,n+' / 4 places · Match all three clues')
   }
  }
 }
})


// 161. A compact resource puzzle. Future trades are visible from the first move.
ticket({timed:false,title:'The six-mile trail',venue:34,icon:'🥾',
 art:'...ccddeii..../...cebeiii..../...cbbeeec..../...bbbeeed..../...bcceeec..../...bcdeiiic.../...cbccceeddc./...bcddddeeedc/..bcdddddeeeec/..bbbbbbbbbbbc/..ClClClClClCl',
 tags:'trail hike hiking backpack supplies packed lunch forest mountain climb hiking boots camping tent campers provisions campsite outdoors summit trailhead cliff',
 clues:'trailhead|hike|hiking|trek|hiked|backpacking trip|summit|camping trip|campsite|nature trail|mountain trail|national park|hiking boots',
 example:'On the hike to the summit you rationed the trail mix by counting out almonds into my palm. Somehow all the chocolate ended up in my share.',
 story:'Six forks in the trail stand between us and the campsite.',ending:'We saved the last chocolate chip for the view at the top.',
 goal:'Pick one card per mile. Keep water and snacks at zero or above. Each holds five. Reach mile six. Undo to try another route.',
 demo:[[.45,75,222],[1,165,131],[1.62,255,131],[2.48,345,129]],
 build(api){
  const j=journal(api)
  const route=[[[-2,1],[1,-2]],[[-2,2],[1,-2]],[[2,-3],[-3,2]],[[-2,1],[1,-2]],[[2,-2],[-2,1]],[[-1,-2],[-2,-1]]]
  const walk=[],stock=[[4,4]]
  let hint=-1,bad=-1,flash=0,timer=0
  const next=(past,cost)=>[min(5,past[0]+cost[0]),min(5,past[1]+cost[1])]
  function solve(v,i){
   if(i===6)return 2
   for(let k=0;k<2;k++){const b=next(v,route[i][k]);if(min(...b)>=0&&solve(b,i+1)>=0)return k}
   return -1
  }
  return {
   tap(x,y){
    if(timer||walk.length===6)return
    const i=walk.length
    if(hit(x,y,76,312,127,57)){
     if(i){walk.pop();stock.pop();api.tone(54,.2,0)}
     hint=-1;return
    }
    if(hit(x,y,525,312,126,57)){
     hint=solve(stock.at(-1),i)
     if(hint===-1)j.bad(76,312,'Undo a mile, then try a different path.')
     else api.tone(70,.21,0)
     return
    }
    const k=hit(x,y,75+i*90,129,89,85)?0:hit(x,y,75+i*90,223,89,85)?1:-1
    if(k<0)return
    const s=next(stock.at(-1),route[i][k])
    if(min(...s)<0){bad=k;flash=.63;return j.bad(x,y,s[0]<0?'Too little water. Try the other card or Undo.':'Not enough snacks. Try the other card or Undo.')}
    walk.push(k);stock.push(s);hint=-1;j.good(x,y,'',61+2*i)
    if(i===5)timer=.7
   },
   draw(t,dt){
    if(timer>0&&(timer-=dt)<=0){j.win();timer=0}
    const n=walk.length,s=stock.at(-1)
    flash=max(0,flash-dt)
    if(api.easy&&n<6&&hint<0)hint=solve(s,n)
    each(2,h=>{
     let x=39+h*269
     paint(x,15,249,54,mid)
     pixelCharm(h?'🍪':'💧',x+31,42,37,t)
     each(5,m=>rect(x+58+m*29,31,23,22,m<s[h]?h?amber:sky:plum,5))
     text(s[h],x+223,42,23,cream)
    })
    route.forEach((pair,i)=>{
     pair.forEach((cost,k)=>{
      const x=75+i*90,y=129+k*94,past=i<n,active=i===n
      const selected=walk[i]===k
      if(past&&!selected){dot(x,y,6,lemon);return}
      if(active)glow(x,y,60,amber)
      paint(x-39,y-41,78,80,active&&flash&&bad===k?rose:selected?sea:active?hint===k?mint:lemon:mid)
      rect(x-26,y-2,53,2,active?'#ad875987':'#efe2c94b')
      if(active){rect(x-15,y-45,30,6,cream);rect(x-8,y+37,15,6,amber)}
      if(selected){dot(x+28,y-32,9,plum);dot(x+28,y-32,6,mint)}
      each(2,h=>{
       const Y=y-17+h*32
       pixelCharm(h?'🍪':'💧',x-18,Y,27,t)
       text((cost[h]>=0?'+':'')+cost[h],x+15,Y,21,active?plum:cream)
      })
     })
    })
    tag('Undo',76,312,118,47,wine);tag('Hint',525,312,118,47,sea)
    rect(172,313,254,6,plum);each(7,i=>dot(172+i*42,316,7,i<=n?mint:cream))
    poly(plum,388,323,411,293,440,323);poly(amber,393,320,412,298,433,320);poly(wine,406,320,413,303,419,320)
    fir(434,318,.56);buddy(172+42*n,311,.76,t,amber,1)
    j.tick(dt,n+' / 6 miles · '+(n<6&&solve(s,n)<0?'Undo and choose another route':'Choose one gold card'))
   }
  }
 }
})

// 162. Rotate a telescope with the rim. Move along the vertical focuser to change magnification.
ticket({timed:false,title:'Look through here',venue:16,icon:'🔭',
 art:'..........yy../.........yjsy./.......Byjssy./......BgijssB./....BbyiijBB../...BjiiiBB..../.BBijiBB....../BjsjBBz......./..BB.ccc....../....c.c.c...../...c..c..c..../..c...c...c.../.c....c....c..',
 tags:'telescope astronomy observatory constellation planetarium star charts sky magnification lens Saturn astronomy camp milky way constellations planets stargaze',
 clues:'telescope|star chart|planetarium|observatory|night hike|astronomy|milky way|shooting stars|stargazed|stargazing|star map',
 example:'At the observatory you kept saying “look through here” and stepping away from the telescope. I liked watching your face each time you found something more than I liked looking at Saturn.',
 story:'Three patterns are just out of focus in the old hilltop telescope.',ending:'For a second every light in the sky had a twin.',
 goal:'Turn the star wheel by dragging around it. Slide the zoom on the right. Fit the gold stars into the mint rings three times.',
 demo:[[.42,386,178,245,37,1.03],[1.94,505,178,505,113,.75]],
 build(api){
  const j=journal(api),patterns=[[[67,0],[18,-47],[-15,-24],[-58,-63],[-41,35]],[[55,39],[24,-46],[-26,23],[-65,-14],[-33,-48],[63,-10]],[[0,-71],[-24,-11],[-70,24],[-28,62],[21,45],[64,-17]]]
  const angles=[-PI/2,.97,-2.3],scales=[1.27,.69,1.16]
  let angle=0,zoom=1,n=0,mode=0,prev=0,wait=0,close=0,pulse=0
  const move=(x,y)=>{
   if(mode===1&&dist(x,y,245,178)>22){
    let a=Math.atan2(y-178,x-245)
    angle+=Math.atan2(sin(a-prev),cos(a-prev));prev=a
   }else if(mode===2)zoom=cap(1+(178-y)/240,.56,1.44)
  }
  return {
   tap(x,y){
    if(wait||n===3)return
    if(x>=425){mode=2;move(x,y)}
    else if(dist(x,y,245,178)>23){mode=1;prev=Math.atan2(y-178,x-245)}
   },move,up(){mode=0},
   draw(t,dt){
    if(wait>0&&(wait-=dt)<=0){wait=0;close=0;angle=0;zoom=1;if(++n===3)j.win()}
    const k=min(n,2),goal=angles[k],size=scales[k]
    const error=Math.atan2(sin(goal-angle),cos(goal-angle)),aim=abs(error)<(api.easy?.23:.135),focus=abs(zoom-size)<(api.easy?.175:.116)
    const ready=aim&&focus
    if(!wait){
     close=ready?min(.37,close+dt):0
     if(close>=.37){wait=.72;mode=0;angle=goal;zoom=size;j.good(245,178,'Sharp and clear!',66+3*n)}
    }
    if(mode&&!ready&&dt>0){pulse+=dt;if(pulse>3.2){pulse=0;j.bad(245,178,aim?'Use the zoom slider.':'Follow the little arrow on the rim.')}}
    else pulse=0
    for(let i=0;i<8;i++){
     const a=i*PI/4,x=245+154*cos(a),y=178+154*sin(a)
     dot(x,y,12,plum);dot(x,y,9,'#c18a56');dot(x,y,5,lemon);rect(x-4,y-1,7,2,wine)
    }
    dot(245,178,156,plum);dot(245,178,150,aim?mint:'#99644d');dot(245,178,143,mid);dot(245,178,125,plum);dot(245,178,121,'#1d224c')
    glow(213,142,86,'#464578');glow(298,203,75,'#472e66')
    each(36,i=>{
     const a=i*PI/18,r=132,l=i%3?5:10
     line(245+r*cos(a),178+r*sin(a),245+(r+l)*cos(a),178+(r+l)*sin(a),i%3?sky:cream,2)
    })
    each(42,i=>{
     const a=i*21,r=21+i*17%97
     dot(245+r*cos(a),178+r*sin(a),1+.5*sin(t+i),sky)
    })
    function point([u,v],a,s){return [245+(u*cos(a)-v*sin(a))*s,178+(v*cos(a)+u*sin(a))*s]}
    const pts=patterns[k]
    pts.forEach((v,i)=>{
     const [x,y]=point(v,goal,size)
     if(i)dots(...point(pts[i-1],goal,size),x,y,'#a8ffe49b',8)
     dot(x,y,14,mint);dot(x,y,10,plum)
    })
    pts.forEach((v,i)=>{
     const [x,y]=point(v,angle,zoom)
     if(i)line(...point(pts[i-1],angle,zoom),x,y,'#ecd6a6b5',2)
     glow(x,y,17,lemon);star(x,y,10,lemon)
    })
    const rx=245+141*cos(angle),ry=178+141*sin(angle)
    dot(rx,ry,19,plum);dot(rx,ry,15,amber)
    if(!aim)arrow(rx,ry,angle+Math.sign(error)*PI/2,.68,plum)
    else heart(rx,ry,2.6,sea)
    paint(442,30,123,285,mid)
    text('Zoom',503,57,20,cream)
    rect(493,72,20,212,plum,7);rect(490,178-(size-1)*240-12,26,24,mint,5)
    each(9,i=>rect(477,73+26*i,10,2,cream))
    const Y=178-(zoom-1)*240
    paint(464,Y-12,78,24,focus?mint:amber)
    each(5,i=>rect(477+12*i,Y-6,4,11,'#51264275'))
    tag((k+1)+' / 3',55,43,81)
    j.tick(dt,n+' / 3 skies · '+(ready?'Hold it there':!aim?'Drag around the rim':'Slide the zoom to the mint marker'))
   }
  }
 }
})

// 163. A little barter market with three merchants and a changing shopping list.
ticket({timed:false,title:'Barter by lantern light',venue:59,icon:'🏮',
 art:'.....czc...../....yiiiy..../...RRRRRRR.../..RhrooorhR../.RhrroyorrhR./.RhrroyorrhR./.RhrroyorrhR./.RhrroyorrhR./.RhrroyorrhR./..RhrooorhR../...RRRRRRR.../....yyyzz..../.....cec...../....rrrrr....',
 tags:'night market street vendor bargain gifts shop stalls hawker stall barter swap trading bazaar souvenirs haggling stalls exchange traveling hawkers',
 clues:'night market|market stalls|hawker centre|hawker center|souvenir shop|barter|trading|flea market|street vendor|bargain|bargaining|bazaar|street food|haggling',
 example:'At the night market I traded two cookies for the flower you wanted. You came back with a whole bag of the same cookies because you thought I had dropped mine.',
 story:'The market takes cookies, tulips and paper lanterns as payment.',ending:'One lantern for the way home and plenty of cookies for the bus.',
 goal:'Tap stalls to trade what’s on the left for what’s on the right. Match the shopping list exactly on three visits. Undo anytime.',
 demo:[[.41,114,183],[1.08,114,183],[1.75,299,183],[2.95,483,183]],
 build(api){
  const j=journal(api),visits=[[[5,1,0],[1,1,1]],[[2,1,2],[1,1,2]],[[0,5,2],[4,2,2]]]
  const marks=['🍪','🌷','🏮'],colors=[rose,sea,'#835d9e'],stalls=[114,300,486]
  const deals=[[2,1],[2,1],[1,3]]
  let n=0,history=[visits[0][0]],wait=0,flash=0,picked=-1,hint=-1,miss=false
  function offer(v,i){
   if(v[i]<deals[i][0])return null
   let q=v.slice();q[i]-=deals[i][0];q[(i+1)%3]+=deals[i][1];return q
  }
  const ready=q=>q.every((v,i)=>v===visits[min(2,n)][1][i])
  function best(v){
   const list=[[v,-1]],seen=new Set([v.join('/')])
   for(const [set,first] of list)for(let i=0;i<3;i++){
    const q=offer(set,i)
    if(!q||seen.has(q.join('/')))continue
    const step=first<0?i:first
    if(ready(q))return step
    seen.add(q.join('/'));list.push([q,step])
   }
   return -1
  }
  return {
   tap(x,y){
    if(wait||n===3||flash>.31)return
    const held=history.at(-1)
    if(hit(x,y,71,309,117,68)){if(history.length>1){history.pop();api.tone(55,.19,0)}hint=-1;flash=0;return}
    if(hit(x,y,530,309,115,68)){hint=best(held);api.tone(74,.16,0);return}
    const i=stalls.findIndex(a=>hit(x,y,a,177,176,138))
    if(i<0)return
    picked=i;flash=.48
    const q=offer(held,i)
    if(!q){miss=true;return j.bad(x,y,'You need more '+['cookies.','tulips.','lanterns.'][i])}
    if(!ready(q)&&best(q)<0){
     miss=true;hint=best(held)
     return j.bad(x,y,'That leaves too little to trade. Try the lit stall.')
    }
    hint=-1;miss=false;history.push(q);j.good(x,y,'',61+i*4)
    if(ready(q))wait=.89
   },
   draw(t,dt){
    if(wait>0&&(wait-=dt)<=0){
     wait=0;if(++n===3)j.win()
     else history=[visits[n][0]]
    }
    flash=max(0,flash-dt)
    const my=history.at(-1),want=visits[min(2,n)][1]
    if(api.easy&&!wait&&hint<0&&n<3)hint=best(my)
    paint(34,12,532,63,mid)
    for(let r of [1,-1]){rect(300+r*255-3,24,5,39,'#cb8668');rect(300+r*250-3,24,2,39,'#ffc476')}
    text('List '+min(3,n+1)+' / 3',114,44,22,cream)
    paint(138,257,325,91,plum)
    each(8,i=>{rect(144+i*39,337,28,3,'#996349');rect(146+i*39,341,32,3,'#b16d4a')})
    text('Your basket',300,276,18,cream)
    each(3,i=>{
     const x=stalls[i],y=183-((i===picked&&flash>0)?sin(flash/.48*PI)*8:0)
     const X=239+i*125,X2=197+i*102,match=my[i]===want[i]
     rect(X-36,23,85,41,match?sea:plum,9)
     pixelCharm(marks[i],X-12,43,36,t);text(want[i],X+26,43,24,cream)
     rect(X2-41,293,84,43,match?sea:mid,9)
     pixelCharm(marks[i],X2-18,315,38,t);text(my[i],X2+19,314,23,match?mint:cream)
     if(i===hint)glow(x,y-15,109,lemon)
     const roof=colors[i]
     paint(x-83,y-65,166,117,i===picked&&miss&&flash?'#fb9682':i===hint?lemon:cream,i===hint?amber:plum)
     each(9,k=>{const u=x-81+k*18
      rect(u,y-84,18,26,k%2?cream:roof)
      oval(u+9,y-58,9,7,k%2?'#eec9a5':roof)
     })
     rect(x-82,y-89,164,6,wine,4)
     for(let r of [1,-1]){
      rect(x+r*76-3,y-51,6,96,'#a45c45');rect(x+r*76-1,y-48,2,88,'#d69760')
      dot(x+r*74,y-50,6,plum);dot(x+r*74,y-50,4,amber)
     }
     if(i===hint)star(x,y-67,10,mint)
     for(let z of [-1,1]){
      pixelCharm(marks[z<0?i:(i+1)%3],x+43*z,y-17,48,t)
      text(deals[i][z<0?0:1],x+43*z,y+24,25,plum)
     }
     arrow(x,y-10,0,1.1,roof)
     if(i===picked&&flash&&!miss)heart(x,y+23,3,rose)
    })
    tag('Undo',71,309,113,57,wine);tag('Hint',530,309,111,57,sea)
    j.tick(dt,min(n+1,3)+' / 3 visits · Match your basket to the list above')
   }
  }
 }
})

// 164. A parking lot with real headings, a finite turning radius and a brake on release.
ticket({title:'One last parking spot',venue:38,icon:'🅿️',
 art:'.wwwwwwwww./wjjjjjjjjjw/wjBBBBBBBjw/wjBwwwwwBjw/wjBwBBBwBjw/wjBwBBBwBjw/wjBwwwwwBjw/wjBwBBBBBjw/wjBwBBBBBjw/wjjjjjjjjjw/.wwwwwwwww.',
 tags:'parking parked driveway car driving lessons test parallel lot garage driving school permit learner practice first wheels',
 clues:'parking|parallel parking|parked|parking space|driving lesson|driving test|learning to drive|parking garage|parking spot|driving license|driver’s license',
 example:'When I finally managed to park between the two chalk lines, you rolled down the window and asked the empty parking lot for a round of applause.',
 story:'Three empty spots are waiting under the rooftop lights.',ending:'You still made the little applause sound as we got out.',
 goal:'Hold Go to drive, Left or Right to curve, or Back to reverse. Release inside the mint box, facing its arrow. Park three times.',
 demo:[[.38,290,27],[.97,234,308,234,308,4.42]],
 build(api){
  const j=journal(api),spaces=[[492,155,0],[477,118,-.77],[99,91,PI]]
  const buttons=['Left','Go','Right','Back'],starts=[[85,155,0],[85,208,0],[510,183,PI]]
  const guides=[[[1,407]],[[1,254],[0,77*PI/4],[1,109]],[[2,77*.75],[1,76],[0,77*.75],[1,251]]]
  let guide=false
  let x=85,y=155,a=0,k=-1,n=0,pause=0,park=0,flash=0,wasDriving=false,trail=[],tick=0
  function reset(){[x,y,a]=starts[n];k=-1;wasDriving=false;trail=[]}
  function button(X,Y){return Y>=256?min(3,max(0,floor((X-22)/139))):-1}
  const angleOk=A=>abs(Math.atan2(sin(a-A),cos(a-A)))<(api.easy?.78:.52)
  const inside=(X,Y,A)=>{const u=(x-X)*cos(A)+(y-Y)*sin(A),v=(y-Y)*cos(A)-(x-X)*sin(A);return abs(u)<(api.easy?52:39)&&abs(v)<(api.easy?36:24)}
  function advance(X,Y,A,ds,key){
   const delta=key===0?-ds/77:key===2?ds/77:0
   if(key===3)ds*=-.67
   return [X+ds*cos(A+delta/2),Y+ds*sin(A+delta/2),A+delta]
  }
  function route(){
   let p=starts[min(2,n)]
   for(const [key,length] of guides[min(2,n)]){
    const steps=Math.ceil(length/12),col=[sky,cream,amber][key]
    dot(p[0],p[1],7,plum);dot(p[0],p[1],5,col)
    each(steps,()=>{
     p=advance(...p,length/steps,key)
     dot(p[0],p[1],3,col)
    })
   }
  }
  function topCar(X,Y,A,col,active=false){
   at(X,Y,1,()=>{
    rect(-33,-16,68,37,'#20142c99',10)
    rect(-35,-19,70,37,plum,9)
    for(let z of [-1,1]){rect(-24,z*18-2,11,6,plum);rect(14,z*18-2,11,6,plum)}
    rect(-32,-16,64,31,col,9);rect(-23,-13,38,25,mid,6)
    rect(-30,-10,4,6,amber);rect(-30,4,4,6,amber)
    rect(18,-7,6,2,'#66162f77');rect(18,4,6,2,'#66162f77')
    rect(-14,-12,21,23,col,5);rect(10,-10,3,20,sky)
    rect(-20,-8,3,15,sky);rect(23,-11,6,6,lemon);rect(23,5,6,6,lemon)
    if(active){arrow(0,0,0,.69,cream);poly('#fff1a33d',31,-12,61,-18,61,18,31,10)}
   },A)
  }
  return {
   tap(X,Y){
    if(n>=3||pause||park)return
    if(hit(X,Y,521,27,124,49)){reset();api.tone(58,.15,0);return}
    if(hit(X,Y,290,27,239,49)&&!(inside(...spaces[n])&&angleOk(spaces[n][2]))){guide=!guide;api.tone(guide?69:55,.15,0);return}
    k=button(X,Y);wasDriving=k>=0
   },
   move(X,Y){if(wasDriving&&Y>=250)k=button(X,Y)},
   up(){
    if(!wasDriving||pause||park||n===3)return
    wasDriving=false;k=-1
    if(inside(...spaces[n])){
     if(angleOk(spaces[n][2])){j.good(x,y,'Right between the lines!',68+n);park=.84}
     else j.bad(x,y,'Point the car the same way as the arrow.')
    }
   },
   draw(t,dt){
    pause=max(0,pause-dt);flash=max(0,flash-dt)
    if(park>0&&(park-=dt)<=0){park=0;if(++n===3)j.win();else reset()}
    const target=spaces[min(n,2)],[X,Y,A]=target
    if(k>=0&&dt&&!park){
     tick+=dt
     if(tick>.108){tick=0;trail.push([x,y,a]);if(trail.length>20)trail.shift()}
     ;[x,y,a]=advance(x,y,a,dt*(api.easy?70:91),k)
     if(x<38||x>562||y<58||y>222){
      j.bad(x,y,'Curb! Try this spot again.');flash=.5;pause=.48;reset()
     }
    }
    const ready=inside(...target)&&angleOk(A)
    paint(11,43,578,209,'#46465f')
    rect(16,63,568,167,grad(63,230,'#383550','#534967','#393450'))
    each(9,i=>{
     const X=22+i*62
     rect(X,50,30,8,amber);rect(X+30,50,30,8,plum)
     rect(X,52,29,2,cream);rect(X,237,29,4,cream)
     if(i%2){rect(X+13,69,3,45,'#e1d6d144');rect(X+13,187,3,37,'#e1d6d144')}
    })
    for(let x of [26,574]){
     for(let y of [71,219]){
      rect(x-9,y-14,18,28,plum,5);rect(x-5,y-10,10,20,flash?rose:amber,4)
      glow(x,y,28,flash?rose:amber);rect(x-2,y-7,4,14,cream)
     }
     each(5,i=>rect(x-5,108+i*20,10,10,plum))
    }
    for(let x of [69,281,409,535]){
     for(let i=0;i<8;i++){
      const py=(i*33+x*37)%152+71,px=x+18*sin(x+i)
      rect(px,py,12+i%3*4,3,i%3?'#8a88aa44':'#edb8993d')
     }
    }
    each(17,i=>rect(21+i*34,148,17,3,'#c89a8388'))
    trail.forEach(([x,y,a],i)=>{
     for(const h of [-10,10])rect(x-sin(a)*h-2,y+cos(a)*h-2,4,4,i<trail.length/2?'#21143255':'#21143299')
    })
    if(guide)route()
    at(X,Y,1,()=>{
     rect(-61,-35,122,70,ready?'#6bd4a699':'#36918755')
     for(let z of [-1,1]){rect(-61,z*34-2,122,4,mint);rect(z*60-2,-35,4,70,mint)}
     arrow(0,0,0,1.25,mint)
     for(let z of [-1,1]){rect(40,z*17,13,4,mint);rect(-52,z*17,13,4,mint)}
    },A)
    for(const [idx,z] of [-1,1].entries()){
     let a1=x,b1=y,c1=a
     if(k===-1&&!ready&&!guide)each(9,()=>{
      ;[a1,b1,c1]=advance(a1,b1,c1,12,idx*2)
      if(a1>21&&a1<578&&b1>56&&b1<239)dot(a1,b1,2.6,z===1?amber:sky)
     })
    }
    topCar(x,y,a,flash?wine:rose,true)
    if(ready)glow(x,y,55,mint)
    tag('Lot '+min(n+1,3)+' / 3',75,26,127,40)
    tag(park?'Parked!':ready?'Release here':guide?'Hide route':'Show route',290,26,237,40,ready||guide?sea:mid)
    tag('Reset',520,26,118,40,wine)
    buttons.forEach((s,i)=>{
     const a1=i===0?sky:i===2?amber:cream
     const midX=91+139*i
     tag(s,midX,306,129,73,k===i?sea:mid,a1,21)
     if(i===0||i===2){rect(midX-38,328,76,4,a1);arrow(midX+(i===0?-42:42),306,i===0?PI:0,.59,a1)}
     else each(3,z=>rect(midX-18+14*z,328,9,4,'#eef1ce77'))
    })
    j.tick(dt,n+' / 3 parked · '+(ready?'Release to park':guide?'Blue left · White ahead · Gold right':'Blue curves left, gold curves right'))
   }
  }
 }
})

// 165. A tower can be seen from the pier only if it rises above every nearer roof.
ticket({timed:false,title:'From both piers',venue:3,icon:'🌆',
 art:'......y......./......b......./.....jjj....../.....jij..B.../..z..jij.BBB../.rrr.jij.BiB../.rir.jij.BiB../.rir.jij.BiB../.rir.jij.BiB../.rir.jij.BiB../.rrr.jjj.BBB../tttttmmmmmmttt/.rr..jjjj.BB..',
 tags:'skyscrapers towers skyline city architecture buildings marina bay harbor harbour skyscraper singapore waterfront bridges skyline skyscrapers viewpoints observation deck highrise',
 clues:'skyline|skyscraper|skyscrapers|city lights|marina bay|singapore skyline|hong kong|new york skyline|manhattan|observation deck|harbour view|harbor view',
 example:'From one pier we could see four towers. From the other we counted six. You spent half the ride home drawing the Singapore skyline on the steamed-up window of the bus.',
 story:'Two friends on opposite piers are counting the rooftops.',ending:'We counted the same skyline from both ends of the harbor.',
 goal:'Tap two towers to swap them. Match the roof counts at both piers. Taller towers hide shorter ones. Solve three skylines.',
 demo:[[.48,111,192],[1.17,415,174],[3.8,299,317]],
 build(api){
  const j=journal(api),cards=[[3,2],[2,4],[3,3]],starts=[[6,2,4,1,3,5],[2,5,1,3,6,4],[4,1,6,2,5,3]]
  let n=0,towers=starts[0].slice(),sel=-1,wait=0,hint=[],slide=0,swapped=[0,0],attempts=0
  const colors=[rose,'#519cc3','#9779b3',sea,'#c26e4b',wine]
  function seen(list){
   let high=0
   return list.map(v=>{const yes=v>high;high=max(high,v);return yes})
  }
  const totals=q=>[seen(q).filter(Boolean).length,seen([...q].reverse()).filter(Boolean).length]
  const solved=q=>totals(q).every((v,i)=>v===cards[min(2,n)][i])
  function advice(){
   let queue=[[towers,null]],visited=new Set([towers.join('')])
   for(const [r,first] of queue){
    for(let a=0;a<5;a++)for(let b=a+1;b<6;b++){
     const q=r.slice();q[a]=r[b];q[b]=r[a]
     if(visited.has(q.join('')))continue
     if(solved(q))return first||[a,b]
     visited.add(q.join(''));queue.push([q,first||[a,b]])
    }
   }
   return []
  }
  const X=i=>110+76*i
  return {
   tap(x,y){
    if(wait||slide||n===3)return
    if(hit(x,y,300,320,132,59)){hint=advice();sel=-1;api.tone(73,.21,0);return}
    let i=round((x-110)/76)
    if(i<0||i>=6||y<67||y>287)return
    if(sel===i){sel=-1;return}
    if(sel<0){sel=i;api.tone(59+towers[i],.21,0);return}
    const old=towers[sel],before=totals(towers)
    towers[sel]=towers[i];towers[i]=old;swapped=[sel,i];slide=.39;sel=-1;hint=[];attempts++
    if(solved(towers)){wait=1.19;j.good(300,120,'The view is perfect!',66+n)}
    else {
     const [a,b]=totals(towers),[u,v]=cards[n]
     const gain=abs(before[0]-u)+abs(before[1]-v)-abs(a-u)-abs(b-v)
     if(gain>0)j.good(300,134,'Getting closer!',65)
     else if(gain===0)api.tone(60,.15,0)
     else if(a!==u)j.bad(79,33,a<u?'Uncover more roofs on the left.':'Hide more roofs on the left.')
     else j.bad(521,33,b<v?'Uncover more roofs on the right.':'Hide more roofs on the right.')
    }
   },
   draw(t,dt){
    slide=max(0,slide-dt)
    if(wait>0&&(wait-=dt)<=0){
     wait=0;if(++n===3)j.win()
     else {towers=starts[n].slice();attempts=0}
    }
    if(api.easy&&attempts>=1&&!hint.length&&!wait&&n<3)hint=advice()
    const target=cards[min(n,2)],visible=[seen(towers),seen([...towers].reverse()).reverse()]
    const cnt=totals(towers)
    rect(0,271,600,89,grad(271,360,'#29426c','#201638'))
    each(6,i=>{
     const h=towers[i],j=swapped.indexOf(i),k=slide&&j!==-1?smooth(slide/.39):0
     const x=mix(X(i),X(swapped[1-j]??i),k),y=max(83,221-h*22-(sel===i?12:0)-sin(k*PI)*(j?0:19)),col=colors[h-1]
     if(hint.includes(i)||sel===i)glow(x,y+10,59,amber)
     paint(x-32,y,64,267-y,col,hint.includes(i)||sel===i?lemon:plum)
     rect(x-27,y+7,6,248-y,'#ffe59533')
     rect(x+18,y+5,10,254-y,'#321b3944')
     rect(x-20,y-8,40,9,plum);rect(x-16,y-5,32,4,col)
     if(h===5||h===3){rect(x-9,y-12,18,9,plum);rect(x-6,y-11,12,5,amber)}
     if(h===1||h===4){rect(x-24,y-5,8,6,plum);rect(x+17,y-5,8,6,plum)}
     rect(x-1,y-16,3,11,cream);dot(x,y-17,4,lemon)
     if((t+h)%3<1)glow(x,y-17,12,amber)
     each(h,row=>{
      if(h%3===2)rect(x-27,y+21+row*21,54,4,'#38163a55')
      each(3,j=>{
       const X=x-23+j*17,Y=y+10+row*21
       const light=(h+row+j)%5
       rect(X-1,Y-2,12,15,'#39243b99')
       rect(X,Y,10,12,light?(h===4||h===2?'#cffcff':lemon):'#533952')
       if(h%2!==0){rect(X+4,Y,2,12,'#75516699');rect(X,Y+4,10,2,'#75516699')}
       else if(light)rect(X,Y,4,12,cream)
      })
     })
     rect(x-25,232,51,30,'#1c1d4166',7)
     rect(x-26,229,52,3,'#fff4d766')
     text(h,x,247,23,cream)
     if(visible[0][i])arrow(x-16,y-18,PI,.67,sky)
     if(visible[1][i])arrow(x+16,y-18,0,.67,amber)
     each(8,k=>{
      const X=x-26+sin(t*3+i+k)*6,Y=275+8*k
      rect(X,Y,53-k*5,5,col+'88')
      rect(X+8+k,Y,14-k,3,k%2?'#ffd97099':'#cef5fd77')
     })
    })
    each(2,i=>{
     const x=i?493:107,ok=cnt[i]===target[i]
     tag((i?'Right ':'Left ')+cnt[i]+' / '+target[i],x,27,182,38,ok?sea:mid,i?lemon:sky,21)
     buddy(i?561:40,273,1.2,t,i?amber:sky,i)
     if(ok)heart(i?559:42,190+sin(t*3)*3,4,mint)
    })
    tag(min(3,n+1)+' / 3',300,27,104,38)
    tag('Hint',300,319,124,50,sea)
    j.tick(dt,'Blue marks the left view · Gold marks the right')
   }
  }
 }
})
})();


// Wildflowers. The shared ink, paper edges and score sounds belong to this collection.
;(()=>{
const K='#34213e', D='#442640', W='#fff6d7', S='#ffca62', R='#ec5060', M='#69e6c2', G='#157361', V='#7766be', B='#4384bf'
const tau=2*PI, hyp=Math.hypot, dist=(x,y,p,q)=>hyp(x-p,y-q), times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const hit=(x,y,p,q,w,h)=>abs(x-p)<=w/2&&abs(y-q)<=h/2
function board(x,y,w,h,fill,edge=K,r=8){
 rect(x-w/2-3,y-h/2-2,w+6,h+7,edge,r+2)
 rect(x-w/2,y-h/2,w,h,fill,r)
}
function sign(str,x,y,w,fill=K,col=W,sz=19,h=32){
 board(x,y,w,h,fill,fill===K?'#291737cc':K,7)
 text(str,x,y+.5,sz,col)
}
function label(str,x,y,col=W,sz=20){
 text(str,x+1,y+2,sz,K)
 text(str,x,y,sz,col)
}
function path(x,y,a,b,color,width=3,step=12){
 const n=max(1,round(hyp(a-x,b-y)/step))
 for(let i=0;i<=n;i++)dot(mix(x,a,i/n),mix(y,b,i/n),width,color)
}
function pos(x,y,a,r){return [x+cos(a)*r,y+sin(a)*r]}
function wreath(x,y,r,t,color=S,n=12){
 for(let i=0;i<n;i++){
  const [a,b]=pos(x,y,i*tau/n+t*.38,r)
  if(i%3===0)star(a,b,5+sin(t*4),color)
  else rect(a-2,b-2,5,5,color)
 }
}
function flecks(t,n=20,color=W){
 for(let i=0;i<n;i++){
  const x=8+i*139%583+6*sin(i*4+t*.57), y=12+(i*107%329)+8*sin(i+t*.65)
  const a=sin(t*1.8+i*.97)
  if(a>.33)star(x,y,4.5*a,color)
  else if(a>-.3)rect(x,y,2,2,color)
 }
}
function ripple(x,y,r,t,col='#c2fff2'){
 let a=t-floor(t)
 for(let j of [-1,1]){
  rect(x+(r+a*14)*j-7,y,12,2,col)
  rect(x-13,y+j*(r+a*14)*.22,26,2,col)
  rect(x+(r+a*14)*j*.75-7,y+j*5,16,2,col)
 }
}
function blossom(x,y,s,color='#f78aaa'){
 at(x,y,s,()=>{
  for(let i=0;i<5;i++)dot(...pos(0,0,i*tau/5-1.57,6),4.8,color)
  dot(0,0,4.2,'#db813e');dot(0,-1,3.8,S);rect(-2,-3,3,2,W)
 })
}
function sprig(x,y,s,t,flower=''){
 at(x,y,s,()=>{
  const w=3*sin(t*1.7+x)
  line(0,0,w,-28,'#246359',4)
  for(let i=0;i<3;i++){
   const d=i%2?1:-1, Y=-3-i*6
   poly('#275d55',w/3,Y,w/3+d*4,Y-11,w/3+d*15,Y-13,w/3+d*11,Y-4)
   poly(i===1?'#72c95e':'#8fce7c',w/3,Y,w/3+d*5,Y-10,w/3+d*14,Y-12,w/3+d*10,Y-6)
  }
  if(flower)blossom(w,-31,1,flower)
 },0)
}
function turf(y,t,dusk=false){
 rect(0,y,600,360-y,dusk?'#285367':'#408161')
 rect(0,y,600,6,dusk?'#7fb5aa':'#c8df70')
 for(let i=0;i<30;i++){
  let x=i*21-5,h=3+(i*2%7)
  rect(x,y-h,12,h+6,dusk?'#7fb5aa':'#c8df70');rect(x+5,y+8+i%5,9,3,dusk?'#408a91':'#71b75e')
 }
 for(let x of [6,37,561,595])sprig(x,y+8,.8+x%5*.11,t,x%2?W:'#ff8a87')
}
function weatherCloud(x,y,s=1,dark=false){
 at(x,y,s,()=>{
  for(let i=0;i<2;i++){
   const col=i?(dark?'#a1a4dd':'#ffeddf'):(dark?'#615b9c':'#c386a1')
   const v=6-8*i
   rect(-56,-7+v,118,27,col,10);dot(-36,-8+v,18,col);dot(-10,-18+v,24,col);dot(19,-11+v,20,col);dot(47,-2+v,16,col)
  }
  rect(-22,-37,20,4,dark?'#d3e4ff':'#fffaf4')
  rect(-17,-5,5,8,K);rect(11,-5,5,8,K);rect(-5,4,10,3,K)
  rect(-30,3,9,4,'#f38998');rect(19,3,9,4,'#f38998')
 })
}
// Hints run on demand only and never move a piece. Limit the search on a blocked board.
function firstMove(start,moves,next,solved,key){
 const q=[[start,null]],seen=new Set([key(start)])
 for(let n=0;n<q.length&&n<10000;n++){
  const [state,first]=q[n]
  for(let step of moves){
   const child=next(state,step)
   if(!child)continue
   const id=key(child)
   if(seen.has(id))continue
   seen.add(id)
   if(solved(child))return first??step
   q.push([child,first??step])
  }
 }
 return null
}
// Each build owns its clock and feedback so trials, thumbnails and gifts stay independent.
function wild(meta,create){
 const idx=games.length
 registerNew({group:5,...meta,art:meta.art.split('/'),build(api){
  let time=0,blink=null,wait=-1,won=false,note=''
  const say=s=>{if(note!==s){note=s;api.say(s)}}
  function yes(x,y,msg,n=76){
   api.tone(n,.16,0);api.tone(n+4,.24,.08);api.fx(x,y,S)
   blink={x,y,age:0,ok:true}
   if(msg)say(msg)
  }
  function no(x,y,msg){
   api.tone(48,.16,0);api.tone(44,.2,.09)
   blink={x:cap(x,18,582),y:cap(y,16,344),age:0,ok:false}
   if(msg)say(msg)
  }
  function win(x=300,y=166,msg=''){
   if(wait>=0||won)return
   yes(x,y,msg,79);wait=.58
  }
  function paint(x,y,size,t=0,dir=1){
   at(x,y,dir,()=>pixelCharm(badgeSymbol(idx),0,0,size,t),0,1)
  }
  const game=create({look:api.look,easy:api.easy,say,yes,no,win,paint,sound:(n,d=.12)=>api.tone(n,d,0),get time(){return time}})
  const out={draw(t,dt){
   if(dt>0)time+=dt
   game.draw(time,wait<0?dt:0)
   if(blink){
    const q=blink.age*2.2,x=blink.x,y=blink.y-17*q
    if(blink.ok){
     for(let k=0;k<6;k++)star(...pos(x,y,tau*k/6+q*.32,14+q*38),6*(1-q)+1,k%2?W:S)
    }else{
     const x0=x+sin(q*12)*4
     dot(x0,y,13,K);dot(x0,y,10,R)
     line(x0-4,y-4,x0+4,y+4,W,3);line(x0+4,y-4,x0-4,y+4,W,3)
    }
    if((blink.age+=dt)>.45)blink=null
   }
   if(wait>=0&&!won&&dt>0){wait-=dt;if(wait<=0){won=true;wait=0;api.win()}}
  }}
  for(const method of ['tap','move','up'])if(game[method])out[method]=(x,y)=>{if(wait<0)game[method](x,y)}
  return out
 }})
}

// 166 · Spot rhythm rather than color.
wild({
 title:'Blink twice for me',icon:'🪲',venue:23,group:6,
 art:'...k...k.../....k.k..../..wwkkkww../.wsskikssw./wsmkkwkksmw/wmt.kbk.tmw/.m.kyzyk.m./...y*yyz.../...ywwyz.../....zzo....',
 tags:'firefly fireflies lightning bug blink summer dusk marsh insect',
 clues:'fireflies|firefly|lightning bugs|lightning bug|glowworms|glow worms|caught fireflies',
 example:'We promised we would let the fireflies go before bedtime. You unscrewed the jar under my window, and we lay there blinking our flashlight back at them.',
 story:'Six little lights have lost the other half of their conversation.',
 ending:'Three pairs of tiny lamps blink goodnight at our window.',
 goal:'Tap two fireflies that blink together. Find three pairs on each of two nights.',
 demo:[[.65,111,100],[1.43,301,244],[2.44,489,100],[3.08,111,247]]
},u=>{
 const layouts=[[0,1,2,2,0,1],[2,1,0,1,0,2]]
 let round=0,chosen=-1,miss=-1,rest=0,pairs=[],change=0
 const pt=(i,t)=>[111+189*(i%3)+12*sin(t*.72+i*4),105+139*floor(i/3)+11*cos(t*.94+i*2)]
 return {
  tap(x,y){
   if(rest>0||change>0)return
   const i=layouts[round].findIndex((_,i)=>!pairs.includes(i)&&dist(x,y,...pt(i,u.time))<(u.easy?65:55))
   if(i<0)return u.no(x,y,'Tap a drifting firefly inside its glow.')
   if(i===chosen){chosen=-1;u.sound(62);return}
   if(chosen<0){chosen=i;u.sound(70);u.say('Look for the light that grows bright at the same time.');return}
   if(layouts[round][i]!==layouts[round][chosen]){
    miss=i;rest=.63;u.no(x,y,'Out of step. Keep watching the first light.');return
   }
   pairs.push(chosen,i);chosen=-1
   u.yes(x,y,pairs.length/2+' of 3 pairs',68+pairs.length)
   if(pairs.length===6){
    if(round)u.win(300,173,'All the lights found their partners.')
    else {change=1;u.say('All paired up. A new flock is coming.') }
   }
  },
  draw(t,dt){
   if(rest>0&&(rest-=dt)<=0)miss=-1
   if(change>0&&(change-=dt)<=0){round=1;pairs=[];u.say('One more night. Find three pairs.')}
   rect(0,0,600,360,'#160e38a5');flecks(t,35,'#ffd89d')
   sign('Night '+(round+1)+' / 2',78,26,119)
   for(let i=0;i<pairs.length;i+=2){
    const [x,y]=pt(pairs[i],t),[a,b]=pt(pairs[i+1],t)
    path(x,y,a,b,'#ffed878a',2,13);heart((x+a)/2,(y+b)/2,3.3)
   }
   layouts[round].forEach((id,i)=>{
    const [x,y]=pt(i,t),done=pairs.includes(i)
    const k=done?.84:(.5+.5*cos(t*(u.easy?2.55:3.55)+tau*id/3))**2
    if(i===chosen)wreath(x,y,53,t,M)
    if(i===miss)wreath(x,y,51,-t,R)
    glow(x,y+8,23+62*k,'#fff377')
    u.paint(x,y,done?52:59+9*k,t)
    dot(x,y+12,11+5*k,'#694253')
    dot(x,y+11,9+5*k,k>.2?'#fff66e':'#9b623e')
    if(k>.42)star(x,y+11,10*k,W)
    if(done)heart(x+22,y-15,3.2)
    else if(u.easy)for(let j=0;j<=id;j++)dot(x+10*(j-id/2),y+36,3.5,W)
   })
   for(let i=0;i<15;i++)sprig(i*44,372,1.1+i%3*.25,t,i%3?'':'#fab589')
  }
 }
})

// 167 · A raindrop follows the actual downhill path of the drawn gutter.
wild({
 title:'One cloud, four pots',timed:false,icon:'🌧️',venue:13,
 art:'....wwww.../...wwwwwi../.wwwiwwwwi./wwwwwwwwwii/isssssssssi/..j..s..j../.js.js.js../.s..s..s...',
 tags:'rainwater balcony pots watering seedlings basil mint windowsill drizzle rainy day plants herbs rain barrel',
 clues:'rain barrel|potted plants|plant pots|basil|watering can|balcony garden|watering plants|herb garden|mint plant',
 example:'The rain missed our balcony by a foot. You leaned a baking tray over the railing and I held the basil underneath it until both our sleeves were soaked.',
 story:'The greenhouse roof has one useful leak and four thirsty pots.',
 ending:'Even that little basil cutting has put out a leaf.',
 goal:'Drag a downhill gutter from under the cloud to above the marked pot. Avoid vines. Water all four.',
 demo:[[.51,130,112,353,217,.88],[2.84,462,113,187,216,.73]]
},u=>{
 const plan=[[130,358],[464,190],[237,510],[423,85]],pots=plan.map(p=>p[1])
 let level=0,start=null,end=null,drop=null,watered=false
 const fit=(x,y)=>[cap(x,20,580),cap(y,99,250)]
 function caught(a,b,c,d){
  if(level<2||abs(c-a)<1)return false
  const x=level===2?349:238,f=(x-a)/(c-a)
  if(f<0||f>1)return false
  const y=mix(b,d,f)
  return level===2?y<178:y>146
 }
 function move(x,y){if(start&&!drop)end=fit(x,y)}
 function tap(x,y){
  if(drop)return
  if(y<75||y>269)return u.no(x,y,'Draw below the cloud and above the pots.')
  start=end=fit(x,y);u.sound(61)
 }
 function up(x,y){
  if(!start||drop)return
  move(x,y)
  let [a,b]=start,[c,d]=end,[source,target]=plan[level]
  if(b>d){[a,c]=[c,a];[b,d]=[d,b];[start,end]=[end,start]}
  const slack=u.easy?45:29
  const catches=(source-a)*Math.sign(c-a)>=-slack && (source-c)*Math.sign(c-a)<=slack
  if(abs(c-a)<40||d-b<(u.easy?10:23)||!catches){
   u.no(c,d,!catches?'Start the high end under the dotted rain.':'Slope the gutter down toward the pot.')
   start=end=null;return
  }
  if(caught(a,b,c,d)){
   u.no(level===2?349:238,165,level===2?'Pass below the hanging vine.':'Pass above the tall vine.')
   start=end=null;return
  }
  const f=cap((source-a)/(c-a)),h=mix(b,d,f)
  drop={x:c,t:0,via:[mix(a,c,f),h],last:d,target}
  u.sound(72)
 }
 return {tap,move,up,draw(t,dt){
  const [source,target]=plan[level]
  rect(0,0,600,360,'#44235738')
  rect(0,298,600,62,'#623143');rect(0,298,600,12,'#e9985d');rect(0,300,600,4,'#ffe29d')
  for(let i=0;i<9;i++)rect(38+i*75,312,4,45,'#42273c')
  sign((level+1)+' / 4',60,32,76)
  weatherCloud(source,54+3*sin(t*2),.96,true)
  path(source,84,source,245,'#c9effc',2.5,14)
  for(let i=0;i<5;i++)rect(source-21+i*10,84+(i*10+t*73)%44,4,10,'#a4e7fb')
  if(level>=2){
   const vine=level===2?349:238,top=level===2,dir=top?1:-1
   const base=top?0:306,tip=top?160:164
   line(vine,base,vine,tip,K,9);line(vine-1,base,vine-1,tip,G,6)
   for(let j=0;j<6;j++){
    const y=base+dir*(11+j*23),d=j%2?1:-1
    poly(G,vine,y,vine+d*13,y+dir*16,vine+d*26,y+dir*14,vine+d*20,y)
    poly('#9dd65f',vine,y,vine+d*13,y+dir*12,vine+d*24,y+dir*10,vine+d*18,y)
   }
   blossom(vine,tip,1.39,'#f77e86')
  }
  pots.forEach((x,i)=>{
   if(i<level||watered)sprig(x,266,1.42,t,i%2?S:'#ff8cac')
   if(i===level&&!watered){glow(x,273,59);wreath(x,277,49,t)}
   poly(K,x-39,260,x+39,260,x+29,318,x-29,318)
   poly(i<level||watered?G:'#c95443',x-35,260,x+35,260,x+26,314,x-26,314)
   rect(x-27,269,9,34,'#fff5ac77');board(x,262,78,12,i<level||watered?M:'#ff9e68')
   rect(x-33,254,66,6,K)
   if(i===level&&!watered)star(x,290,12,W)
   if(i<level||watered)heart(x,291,3.7,W)
  })
  if(!start) return
  const [a,b]=start,[c,d]=end
  path(c,d,c,254,abs(c-target)<(u.easy?55:40)?M:W,3,9)
  line(a,b,c,d,K,16);line(a,b-2,c,d-2,caught(a,b,c,d)?R:'#dd974b',10);line(a,b-5,c,d-5,W,4)
  for(let p of [start,end]){dot(...p,11,K);dot(...p,8,S)}
  if(!drop)return
  const q=drop, f=q.t, [sx,sy]=q.via
  const px=f<.35?mix(source,sx,f/.35):mix(sx,c,cap((f-.35)/.54))
  const py=f<.35?mix(81,sy,f/.35):f<.89?mix(sy,d,(f-.35)/.54):mix(d,268,cap((f-.89)/.31)**2)
  pixelCharm('💧',px,py-14,40)
  if((q.t+=dt)>=1.2){
   drop=start=end=null
   if(abs(c-target)>(u.easy?55:40)){u.no(c,260,'A little wide. End above the star.');return}
   if(level===3){watered=true;u.win(c,254,'All four got a drink.');return}
   level++;u.yes(c,250,level===2?'Now route the gutter below the vine.':level===3?'Keep the gutter above this vine.':'Watch the cloud move.')
  }
 }}
})

// 168 · A turn-based parade. Each following duck occupies the previous bird's square.
wild({
 title:'Make way for seven',timed:false,icon:'🦆',venue:23,
 art:'....GGG..../...GmgGG.../...GwkGG.../..ooGnGG.../...owwww.../....bbbc..e/..ccedccccc/.cdiwiddcc./.bbcccccbb./..jjjsssjj.',
 tags:'ducklings duck geese parade pond park pond family mallard ducks picnic swan',
 clues:'duck|duckling|ducks|ducklings|ducks in a row|fed the ducks|duck pond|mallard|swan pond|swans',
 example:'We stopped our bikes for a line of ducklings. We counted six and started off, then one very late duck came tearing out of the grass.',
 story:'The smallest duckling insists on walking at the end of the line.',
 ending:'Six little tails make ripples all the way home.',
 goal:'Tap adjacent squares to gather six ducklings. Avoid rocks and your tail, then reach the nest.',
 demo:[[.5,160,180],[1.06,230,180],[1.52,230,113],[2.1,300,113],[2.8,368,113]]
},u=>{
 let train=[14],babies=[16,4,12,25,22,7],history=[],bad=-1,shake=0
 const rocks=u.easy?[17]:[1,17,26]
 const pt=i=>[96+i%7*68,54+floor(i/7)*65]
 function duckling(x,y,t,d,joined){
  ripple(x,y+13,15,t*.75)
  at(x,y+sin(3*t)*2,d,()=>{
   oval(0,7,17,11,K);oval(0,5,16,10,S)
   dot(5,-6,12,K);dot(5,-6,10,'#ffe788');dot(9,-8,2.4,K)
   rect(13,-6,7,4,'#f77b37');oval(-5,4,7,5,W)
   if(joined){rect(-2,0,14,4,R);rect(-4,3,5,5,R)}
  },0,1)
 }
 function undo(){
  const p=history.pop()
  if(!p)return u.no(76,331,'Nothing to undo yet.')
  train=p.train;babies=p.babies;u.sound(60);u.say('Back one ripple.')
 }
 function step(x,y,drag=false){
  const row=round((y-54)/65),col=round((x-96)/68),i=row*7+col,h=train[0]
  if(row<0||row>3||col<0||col>6||i===h)return
  if(abs(col-h%7)+abs(row-floor(h/7))!==1){
   if(!drag)u.no(x,y,'Move one square up, down, left or right.');return
  }
  const got=babies.includes(i)
  if(rocks.includes(i)||train.slice(0,got?train.length:-1).includes(i)){
   if(shake>0&&bad===i)return
   bad=i;shake=.45;u.no(x,y,'That way is blocked. Try another step or Undo.');return
  }
  history.push({train,babies})
  if(history.length>150)history.shift()
  train=[i,...train];if(!got)train.pop()
  babies=babies.filter(n=>n!==i)
  if(!babies.length&&i===27){u.win(x,y,'Everyone made it home.');return}
  if(got)u.yes(x,y,babies.length?6-babies.length+' of 6 following':'Bring the parade to the nest.',69+train.length)
  else u.sound(60+i%4,.06)
 }
 return {
  tap(x,y){
   if(hit(x,y,93,324,108,52))undo()
   else if(hit(x,y,508,324,108,52)){train=[14];babies=[16,4,12,25,22,7];history=[];u.sound(62);u.say('Fresh start. Gather all six ducklings.')}
   else step(x,y)
  },
  move(x,y){step(x,y,true)},
  draw(t,dt){
   if(shake>0)shake-=dt
   board(300,152,478,263,'#21526c')
   for(let i=0;i<28;i++){
    const [x,y]=pt(i),rock=rocks.includes(i)
    rect(x-32,y-30,64,61,i%2?'#388796':'#4297a2',6)
    rect(x-28,y-27,54,3,'#93d8cd75')
    if(rock){
     oval(x,y+13,24,9,'#244b63');oval(x,y-2,21,16,'#655d72')
     oval(x-4,y-8,16,10,'#b5aaa8');rect(x-12,y-13,10,4,W)
     sprig(x+10,y+6,.46,t)
    }else if(i===27){
     oval(x,y+6,27,19,'#85454c');oval(x,y+2,25,14,'#e3a352')
     oval(x,y-2,21,10,'#743f3d')
     for(let j=0;j<5;j++)line(x-17+j*7,y+7,x-10+j*7,y+13,W,3)
     if(!babies.length)wreath(x,y,27,t)
     star(x,y-10,11,W)
    }else if(babies.includes(i)){
     duckling(x,y,t+i,1,false)
    }else{
     rect(x-18+sin(t+i)*6,y+7,26,2,'#8ebdc5')
     if(dist(x,y,...pt(train[0]))<=69&&!train.includes(i))dot(x,y,5,'#ddffe6')
    }
    if(bad===i&&shake>0)wreath(x,y,25,t,R,8)
   }
   for(let j=train.length-1;j>=0;j--){
    const [x,y]=pt(train[j])
    if(j>0)line(x,y,...pt(train[j-1]),'#c2ffeb',4)
    if(!j)wreath(x,y,29,t,M,8)
    if(j)duckling(x,y,t+j,train[j-1]<train[j]?-1:1,true)
    else u.paint(x,y+sin(t*4)*2,60,t)
   }
   sign('Undo',93,324,96,W,K,19,39)
   sign('Reset',508,324,96,W,K,19,39)
   sign(babies.length?(6-babies.length)+' / 6 following':'Home to the star',314,324,192)
  }
 }
})

// 169 · Switch rings as the hedgehog rolls through a round garden.
wild({
 title:'Bramble spin',icon:'🦔',venue:5,
 art:'..b..b..b..../.bdbbdbbcb.../.bdcecdccbb../bbcbcbccdebb./.bbcbdeeeee../bcbceeiwiiei./.bbceiiikiiek/..bbdeiihiib./...bccdeecb../...bb...bb...',
 tags:'hedgehog berries brambles foraging berry picking blackberries picnic spinning playground',
 clues:'hedgehog|hedgehogs|blackberries|bramble|berry picking|picking berries|blackberry bush',
 example:'You held the brambles apart with a stick so I could get the biggest blackberries. A hedgehog arrived halfway through and ate all the ones we dropped.',
 story:'A little hedgehog has discovered a round blackberry patch.',
 ending:'Eight purple smudges decorate one happy nose.',
 goal:'Tap to start. Tap again to switch tracks. Roll over eight berries and avoid the thorns.',
 demo:[[.53,300,180],[1.95,300,180]]
},u=>{
 const rings=[1,0,1,1,0,1,0,0],r=i=>84+55*i
 let a=PI,start=false,outer=1,radius=r(1),count=0,next=PI+1.55,rest=0,finished=false,touch=null
 return {
  tap(x,y){touch=rest>0?null:[x,y]},
  up(x,y){
   if(rest>0||!touch)return
   const moved=dist(...touch,x,y);touch=null
   if(moved>72)return u.no(x,y,'A short tap switches tracks. No dragging needed.')
   if(!start){start=true;u.sound(68);u.say('Tap to switch tracks before each berry.');return}
   outer=1-outer;u.sound(outer?69:63)
  },
  draw(t,dt){
   if(rest>0)rest-=dt
   else if(start&&dt>0){
    a+=dt*(u.easy?.86:1.18)
    radius+=cap(r(outer)-radius,-dt*247,dt*247)
    if(a>=next-.64){
     const p=pos(300,180,a,radius)
     if(abs(radius-r(rings[count]))>21){
      u.no(...p,'Wrong track. Switch before the thorns.')
      rest=.48;a=next-1.91
     }else if(a>=next){
      if(count===7){finished=true;u.win(...p,'Enough berries for a pie!')}
      else{count++;next+=1.96;u.yes(...p,count+' of 8 picked.',68+count)}
     }
    }
   }
   rect(0,0,600,360,'#64274b3c')
   dot(300,180,170,'#303f3c');dot(300,180,165,'#547848')
   for(let rr of [139,84]){
    dot(300,180,rr+24,'#30523c')
    dot(300,180,rr+20,'#c29261')
    dot(300,180,rr-20,'#30523c')
    dot(300,180,rr-24,'#5d9749')
    for(let j=0;j<36;j++)dot(...pos(300,180,j*tau/36,rr),2.6,'#ffda92')
   }
   for(let i=0;i<13;i++)blossom(...pos(300,180,i*tau/13,166),.64,i%2?W:S)
   sign(start?(finished?8:count)+' / 8':'Start',300,180,78,W,K,19,42)
   const [x,y]=pos(300,180,next,r(rings[count])),[tx,ty]=pos(300,180,next,r(1-rings[count]))
   glow(x,y,37);wreath(x,y,23,t,W,8)
   sprig(x,y+9,.88,t)
   for(let i=0;i<3;i++)for(let j=0;j<3-i;j++){
    const px=x+(j-1)*11+i*5.5,py=y-8+i*9
    dot(px,py,8,K);dot(px,py,6.6,i===0?'#a465aa':'#663981');dot(px-2,py-2,2.4,'#ffbbd8')
   }
   for(let j=1;j<=6;j++){
    const [cx,cy]=pos(300,180,next-.11*j,r(1-rings[count]))
    dot(cx,cy,9,K);dot(cx,cy,6,R)
    const h=next-.11*j
    for(let s of [-1,1])poly(K,...pos(cx,cy,h-.42,s*7),...pos(cx,cy,h,s*14),...pos(cx,cy,h+.42,s*7))
   }
   for(let j=0;j<8;j++)poly(K,...pos(tx,ty,j*tau/8-.38,13),...pos(tx,ty,j*tau/8,22),...pos(tx,ty,j*tau/8+.38,13))
   dot(tx,ty,15,K);dot(tx,ty,12,R)
   line(tx-5,ty-5,tx+5,ty+5,W,4);line(tx-5,ty+5,tx+5,ty-5,W,4)
   const [hx,hy]=pos(300,180,a,radius)
   at(hx,hy,1,()=>u.paint(0,0,56,t),a+PI/2)
   for(let k=1;k<=3;k++)star(...pos(300,180,a-k*.12,radius),6-k,W)
   board(67,176,103,64,K)
   text('Tap to',67,164,19,W);text('switch',67,188,19,W)
   if(u.easy&&rings[count]!==outer)sign('Switch!',533,176,112,M,K,18,38)
  }
 }
})

// 170 · Listen for the echo. Only the objects swept by the sonar light up.
wild({
 title:'Midnight mangoes',icon:'🦇',venue:50,
 art:'k.............k/kBk.k.....k.kBk/kFBkkk...kkkBFk/kfFBBkkkkkBBFfk/.FfFBFFFFFBFfF./.kFFFnFfFnFFFk./..k.kwwwwwk.k../.....kPkPk...../......kkk......',
 tags:'fruit bat mango flying fox caves sunset dark sonar echo',
 clues:'bats|fruit bat|bat cave|bats flying|mangoes|mangos|flying fox|sonar',
 example:'We were sharing a bag of mangoes when the first bats came out. I thought there were maybe ten, then the whole roof lifted into the sky.',
 story:'Our fruit bat needs a snack before the sun comes up.',
 ending:'The cave echoes with the sound of very enthusiastic chewing.',
 goal:'Tap the bat to send a ripple. Pick the three mangoes it reveals. Clear three groves.',
 demo:[[.52,300,175],[1.64,105,92],[2.19,492,92],[2.84,233,253]]
},u=>{
 const trees=[[0,3,5],[1,4,7],[0,2,6]],pt=i=>[105+(i%4)*130,85+184*floor(i/4)]
 let picked=[],level=0,pulse=-10,pause=0,shift=0
 return {
  tap(x,y){
   if(pause>0||shift>0)return
   if(dist(x,y,300,176)<55){
    pulse=u.time;u.sound(89,.27);u.say('Remember the gold fruit. Leave the thorn pods.');return
   }
   const i=times(8,i=>i).find(i=>dist(x,y,...pt(i))<54)
   if(i==null||picked.includes(i))return u.no(x,y,'Tap the bat to see the remaining fruit.')
   if(pulse<0)return u.no(x,y,'First tap the bat in the middle.')
   if((u.time-pulse)*320<dist(...pt(i),300,176))return u.no(x,y,'Let the echo reach the branch first.')
   if(!trees[level].includes(i)){
    pulse=-10;pause=.52;u.no(x,y,'Thorns! Try another echo.');return
   }
   picked.push(i)
   if(picked.length===3){
    if(level===2)u.win(x,y,'Nine mangoes in the basket!')
    else {shift=.88;u.yes(x,y,'Full basket. Try the next grove.')}
   }else u.yes(x,y,picked.length+' of 3 mangoes')
  },
  draw(t,dt){
   if(pause>0)pause-=dt
   if(shift>0&&(shift-=dt)<=0){picked=[];level++;pulse=-10;u.say('Tap for a fresh echo.')}
   rect(0,0,600,360,'#170d34ca');flecks(t)
   const radius=(t-pulse)*320
   if(radius<400)for(let j of [0,24,56]){
    const r=radius-j
    if(r>0)for(let i=0;i<68;i++)dot(...pos(300,176,tau*i/68,r),j===0?3:1.6,j===0?M:'#c29fe8')
   }
   times(8,i=>{
    const [x,y]=pt(i),d=radius-dist(x,y,300,176),ripe=trees[level].includes(i)
    const reveal=d>0&&d<(u.easy?825:372)
    line(x,y-61,x,y-15,'#468379',4)
    if(picked.includes(i)){star(x,y,14,S);return}
    if(reveal){
     if(ripe){
      glow(x,y,64)
      at(x,y,1,()=>{
       oval(0,1,25,32,K);oval(0,0,22,29,'#e77437');oval(-2,-5,19,23,S)
       oval(-8,-13,5,9,W);poly('#79cf69',2,-26,15,-40,35,-39,20,-25)
      },.45)
     }else{
      for(let j=0;j<9;j++)poly(R,...pos(x,y,j*tau/9-.34,21),...pos(x,y,j*tau/9,36),...pos(x,y,j*tau/9+.34,21))
      dot(x,y,22,'#a93651');line(x-7,y-8,x+7,y+8,W,5);line(x-7,y+8,x+7,y-8,W,5)
     }
    }else{dot(x,y,34,'#31183d');dot(x,y,29,'#684881');dot(x-8,y-9,18,'#775796');label('?',x,y,W,27)}
   })
   wreath(300,176,48,t,pulse<0?S:M);glow(300,177,63,'#efa5fd');u.paint(300,176+5*sin(5*t),102,t)
   sign('Grove '+(level+1)+' / 3',300,26,135)
   sign(pulse<0?'Tap for echo':picked.length+' / 3 mangoes',300,332,167)
  }
 }
})

// 171 · Turn a formation, with either end of the wing as your handle.
wild({
 title:'A gap in the clouds',timed:false,icon:'🪿',venue:26,group:1,
 art:'....kkkk..../...kwikw.../..ookkwk..../....kwk...../....kwk...b./....kiwbbbc./.kkkiiwiccb./kwiiiiiccbb./.kbbbbbkk.../...oo.oo....',
 tags:'migration geese swans winter birds flock flying clouds wings birdwatching sky',
 clues:'flock of birds|flock of geese|geese|migrating birds|bird migration|flying south|cloud watching|clouds parted',
 example:'You made me pull over to watch the geese flying south. We sat on the hood while they rearranged themselves into one long wobbly line.',
 story:'Five young geese are making their first trip south.',
 ending:'Five wings brush the clouds and five beaks smell the sea.',
 goal:'Drag around the lead goose to match the gap. Keep the flock lined up for five passes.',
 demo:[[.5,409,174,383,102,.88],[3.12,409,162,386,216,.31]]
},u=>{
 const turns=[-.72,.42,-1.21,.94,-.34]
 const offset=a=>Math.atan2(sin(2*a),cos(2*a))/2
 let angle=0,target=0,pass=0,align=0,level=0,begin=false
 function point(x,y){
  if(pass>0||dist(x,y,300,177)<21)return
  target=Math.atan2(y-177,x-300)
  if(!begin){begin=true;u.sound(65);u.say('Point the wingtip toward a gold star.')}
 }
 return {tap:point,move:point,draw(t,dt){
  const gap=turns[level],dif=offset(target-angle)
  angle+=cap(dif,-dt*4,dt*4)
  const ok=abs(offset(angle-gap))<(u.easy?.31:.194)
  if(pass>0){
   if((pass-=dt)<=0){
    level++;align=0;u.say('Turn to meet the next opening.')
   }
  }else if(begin){
   align=ok?align+dt:max(0,align-dt*1.9)
   if(align>=1.11){
    if(level===4)u.win(300,177,'All the geese made it south!')
    else {pass=.78;u.yes(300,177,'Through the clouds!',69+level)}
   }
  }
  rect(0,0,600,360,'#72346049')
  for(let j=0;j<9;j++){
   const y=(t*28+83*j)%500-60
   weatherCloud(j%2?539:60,y,.52+(j%3)*.19)
  }
  const stretch=pass>0?1+(.78-pass)*1.7:1
  at(300,177,stretch,()=>{
   for(let d of [-1,1]){
    // Soft, uneven banks of cloud open around the flight path.
    for(let layer=0;layer<3;layer++){
     const fill=['#ba7da4','#f5cfe0','#fff2dc'][layer]
     for(let i=-3;i<=3;i++){
      const k=cos(d*8+i*5),px=42*i+sin(i+d+t)*3
      const h=d*(77+6*k+sin(i+t*1.4)*3+layer*4)
      oval(px,h,33+k*7,35+7*k-layer*2,fill)
      if(i%2===0)oval(px+11,h+d*28,36,29+5*k,fill)
     }
    }
    for(let i=-2;i<=2;i++)rect(i*48,d*(70+i%2*18),20,4,'#fffaff')
    line(-128,d*34,128,d*34,ok?G:K,8)
    line(-128,d*34,128,d*34,ok?M:S,4)
    star(d*142,0,14,K);star(d*142,0,11,S)
   }
   path(-120,0,120,0,S)
  },gap)
  for(let i=-2;i<=2;i++){
   const [x,y]=pos(300,177,angle,i*50)
   oval(x,y+13,22,7,'#693c6666')
   at(x,y,1,()=>{
    for(let d of [-1,1]){
     const h=sin(t*7+i)*10
     poly(K,d*5,0,d*23,h-11,d*22,h-1,d*7,9)
     poly(W,d*4,-1,d*21,h-9,d*20,h-3,d*4,7)
    }
    u.paint(0,0,i?40:55,t)
   })
  }
  if(!begin)wreath(300,177,109,t,W,18)
  sign('Gap '+(level+1)+' / 5',79,28,118)
  board(300,334,190,21,K)
  rect(209,327,182,14,'#785474',5);if(align>0)rect(209,327,182*cap(align/1.11),14,M,4)
  sign(ok?'Steady…':'Turn flock',518,330,125,ok?M:W,K,19)
 }}
})

// 172 · Freehand spells compare shape, independent of size and exact placement.
wild({
 title:'The hatchling’s spell',timed:false,icon:'🐉',venue:37,
 art:'.y...........y/.zz..g...g..zz/.gGggqgggqggGg/..GgqqqqqqqgG./.AgwwgqggwwgA./.AgwkgqggwkgA./.AgggqqqqgggA./..AGmttttmGA../...AttMtMttA../..gmAmmmmmAgm./..gAggiiiigAg./..Ggggieeiggg./..AggGiiiiGggA/..wggAAAAAggw.',
 tags:'dragons fantasy magic fairy tale castle drawing spells hatchling wizard wand lightning',
 clues:'dragon egg|dragons|little dragon|hatchling|wizard|magic spell|wand|fairy tales|dragon costume',
 example:'We drew stars and lightning bolts on a pebble you swore was a dragon egg. It spent the rest of the summer tucked inside my slipper.',
 story:'A shy baby dragon is listening for the scratch of a magic wand.',
 ending:'A green nose breaks through the shell and sneezes a tiny heart.',
 goal:'Copy the shape above the egg onto the dark pad in one stroke. Start at the star. Cast four spells.',
 demo:[[.54,75,96,321,96,1.17,[[200,252]]]]
},u=>{
 const glyphs=[
  [[0,0],[.5,1],[1,0]],
  [[0,0],[1,0],[0,1],[1,1]],
  [[0,1],[.5,0],[1,1],[0,1]],
  [[0,1],[0,0],[.5,.64],[1,0],[1,1]]
 ]
 let step=0,ink=[],fade=0,held=false,bad=0
 // Sample the stroke at equal intervals along its path. A slow hand scores the same as a quick one.
 function samples(stroke){
  const xs=stroke.map(p=>p[0]),ys=stroke.map(p=>p[1])
  const x=min(...xs),y=min(...ys),w=max(...xs)-x,h=max(...ys)-y
  if(w<=0||h<=0)return []
  const p=stroke.map(([a,b])=>[(a-x)/w,(b-y)/h]),len=[0]
  for(let i=1;i<p.length;i++)len.push(len[i-1]+dist(...p[i],...p[i-1]))
  let j=1
  return times(25,i=>{
   const d=len[len.length-1]*i/24
   while(j<p.length-1&&len[j]<d)j++
   const f=(d-len[j-1])/(len[j]-len[j-1]||1)
   return [mix(p[j-1][0],p[j][0],f),mix(p[j-1][1],p[j][1],f)]
  })
 }
 const fit=(x,y)=>[cap(x,36,356),cap(y,39,318)]
 function move(x,y){
  if(!held)return
  const p=fit(x,y)
  if(dist(...p,...ink[ink.length-1])>3&&ink.length<360)ink.push(p)
 }
 function stroke(pts,col,n){
  for(let i=1;i<pts.length;i++)line(...pts[i-1],...pts[i],col,n)
  pts.forEach(p=>dot(...p,n/2,col))
 }
 return {
  tap(x,y){
   if(fade>0)return
   if(!hit(x,y,196,179,356,328))return u.no(x,y,'Draw on the large dark pad.')
   held=true;bad=0;ink=[fit(x,y)];u.sound(66)
  },move,up(x,y){
   if(!held)return
   move(x,y);held=false
   const xs=ink.map(p=>p[0]),ys=ink.map(p=>p[1])
   if(min(max(...xs)-min(...xs),max(...ys)-min(...ys))<40){
    bad=.64;return u.no(x,y,'Try a bigger drawing on the pad.')
   }
   const pattern=samples(glyphs[step]),p=samples(ink)
   const error=path=>path.reduce((n,q,i)=>n+dist(...q,...pattern[i]),0)/path.length
   if(min(error(p),error(p.slice().reverse()))>(u.easy?.244:.175)){
    bad=.64;return u.no(x,y,'Check the corners and try again. Each new stroke clears the pad.')
   }
   fade=.87
   if(step===3)u.win(469,187,'Your little dragon is awake!')
   else u.yes(x,y,'A little crack appeared in the shell.')
  },
  draw(t,dt){
   if(fade>0&&(fade-=dt)<=0){step++;ink=[]}
   if(bad>0&&(bad-=dt)<=0)ink=[]
   board(196,179,344,313,'#2e214bee')
   for(let j=0;j<7;j++)for(let i=0;i<7;i++)dot(61+45*i,60+j*40,2.2,'#8b81a699')
   flecks(t,20,'#fbe49e')
   if(!ink.length)label('Draw here',196,179,'#cfc3dd',27)
   else{
    stroke(ink,'#3c214a',15);stroke(ink,bad>0?R:fade>0?M:S,9)
    star(...ink[0],13,W)
   }
   board(477,89,169,154,K)
   text('Spell '+(step+1)+' / 4',477,34,18,W)
   const pts=glyphs[step].map(([x,y])=>[425+104*x,65+79*y])
   stroke(pts,S,8)
   const p=pts[0]
   glow(...p,28);star(...p,15,W)
   const f=t*1.5%(pts.length-1),a=pts[floor(f)],b=pts[floor(f)+1]
   dot(mix(a[0],b[0],f%1),mix(a[1],b[1],f%1),5,M)
   oval(477,309,88,29,K);oval(477,305,84,29,'#da804a');oval(477,300,73,22,'#833d49')
   for(let i=0;i<7;i++)line(420+i*18,320,431+i*18,326,S,4)
   const open=step===3&&fade>0
   glow(476,254,97,open?'#62ffe5':'#ffda6a')
   if(open){u.paint(476,252,152,t);heart(539,184,5);return}
   at(475,247,.84,()=>{
    oval(0,8,61,73,K);oval(0,-21,52,60,K);oval(0,6,57,71,'#ca75aa')
    oval(0,-22,49,56,'#e7acd1');oval(-10,-2,46,63,'#ffd8e2')
    for(let [x,y,r] of [[7,-43,17],[-33,5,12],[25,17,20],[-6,53,10]])dot(x,y,r,'#a4619c')
    oval(-29,-41,7,14,W)
    for(let i=0;i<=step-(fade<=0?1:0);i++){
     const x=-36+i*20,y=-48+i*26
     line(x+18,y-12,x-5,y,K,5);line(x-5,y,x+18,y+16,K,5)
    }
   },sin(t*15)*(fade>0?.16:.022))
  }
 }
})

// 173 · Every edit is reflected into the other five arms, including its radius.
wild({
 title:'Snowflake studio',timed:false,icon:'❄️',venue:27,group:4,
 art:'..s..t..s../...s.t.s.../..sssssss../s...wtw...s/.sstwwwtss./..stwtwts../.sstwwwtss./s...wtw...s/..sssssss../...s.t.s.../..s..t..s..',
 tags:'snowflake ice winter crystal frost frozen snow mitten window crafts',
 clues:'ice crystals|snowflakes|snowflake|first snow|paper snowflakes|frost on the window|catching snow',
 example:'We tried to draw the snowflakes on your mitten before the sun got them. Mine all looked like tiny forks. You kept them on the fridge until June.',
 story:'Our window needs three ice crystals before morning.',
 ending:'A whole garden of ice blooms on the glass.',
 goal:'Tap any dot on the big snowflake to change that ring on all six arms. Copy three small snowflakes.',
 demo:[[.6,184,91],[1.15,184,46],[1.68,184,46],[2.54,184,136]]
},u=>{
 const designs=[[1,1,2],[3,2,1],[2,3,3]],col=['#7cb3d0',W,M,S]
 let pattern=[0,0,0],level=0,rest=0
 const point=(i,j)=>pos(184,180,i*tau/6-PI/2,47+j*46)
 function drawStar(x,y,s,spec,t,big){
  at(x,y,s,()=>{
   for(let i=0;i<6;i++)at(0,0,1,()=>{
    line(0,0,0,-145,'#c8f5ff',5)
    for(let j=0;j<3;j++){
     const y=-47-j*46,k=spec[j],c=col[k]
     if(k===0){dot(0,y,12,'#22325d');dot(0,y,8,c);dot(-2,y-2,3,W)}
     if(k===1){
      line(-19,y-14,0,y,c,7);line(19,y-14,0,y,c,7)
      dot(0,y,6,c)
     }
     if(k===2){
      poly(c,0,y-19,14,y,0,y+18,-14,y);poly('#277b92',0,y-10,7,y,0,y+10,-7,y)
     }
     if(k===3){dot(0,y,14,'#c67961');dot(0,y,12,c);dot(-3,y-4,4,W)}
     if(big&&u.easy&&designs[level][j]!==k&&i===0)wreath(0,y,21,t,W,8)
    }
   },tau*i/6)
   dot(0,0,21,'#89e4f7');star(0,0,18,W)
  })
 }
 return {
  tap(x,y){
   if(rest>0)return
   let best=u.easy?41:33,select=-1
   for(let i=0;i<6;i++)for(let j=0;j<3;j++){
    const m=dist(x,y,...point(i,j))
    if(m<best){best=m;select=j}
   }
   if(select<0)return u.no(x,y,'Tap a blue dot or ornament on the large crystal.')
   pattern[select]=(pattern[select]+1)%4
   const count=pattern.filter((e,i)=>e===designs[level][i]).length
   if(count===3){
    if(level===2)u.win(184,180,'A perfect trio of crystals.')
    else{rest=1;u.yes(184,180,'Matching crystal! The next one is forming.')}
   }else{u.sound(69+pattern[select]*4);u.say(count+' of 3 rings match. Tap again to change a shape.')}
  },
  draw(t,dt){
   if(rest>0&&(rest-=dt)<=0){level++;pattern=[0,0,0];u.say('Copy the small crystal on the right.')}
   rect(0,0,600,360,'#25194073')
   dot(184,180,169,'#241e46e3');dot(184,180,165,'#24648adb')
   wreath(184,180,161,t,M,24)
   sign('Copy '+(level+1)+' / 3',471,40,138)
   dot(472,171,106,'#17172fcf');dot(472,171,101,'#235780e3')
   drawStar(184,180,1,pattern,t,true)
   drawStar(472,171,.61,designs[level],t,false)
   sign('Tap to change',471,316,171)
   flecks(t,15,'#befeff')
  }
 }
})

// 174 · Snail pushes a strawberry exactly one square. Plans can be rewound.
wild({
 title:'Jam for snails',timed:false,icon:'🐌',venue:40,group:2,
 art:'...bbbbb....k.k/..bozzzzb...k.k/.boziiizzo..g.g/.bzoobbbzo..gqg/.bzoibzbooggqwq/.bzoibbbooggggg/..bzoozboGGggG./gggGbbbbGgggg../.GGggggggggG...',
 tags:'snail strawberry jam garden market breakfast preserve berries rain picnic',
 clues:'snails|snail|strawberry picking|strawberry jam|strawberry patch|strawberries|making jam',
 example:'We picked strawberries until our fingers were pink. You found a snail on the last one and carried it all the way back to the garden on a spoon.',
 story:'A determined little snail has volunteered for breakfast duty.',
 ending:'The toast is hot and the garden smells like jam.',
 goal:'Tap next to the snail to move. Push each strawberry onto a saucer. Clear three gardens.',
 demo:[[.42,208,180],[1.07,208,239],[1.74,270,239],[2.32,270,179],[3.05,270,240]]
},u=>{
 const levels=[
  [12,[14,16],[8,10],[0,1,6,18,24,25,28,29]],
  [15,[9,16],[4,22],[0,6,8,11,20,23,24,29]],
  [24,[9,14,22],[1,15,23],[0,5,7,13,25,28]]
 ]
 const pt=i=>[147.5+i%6*61,60+floor(i/6)*60]
 let level=0,snail,boxes,goals,walls,history,rest=0,face=1,hint=-1
 function reset(){
  ;[snail,boxes,goals,walls]=levels[level]
  history=[];face=1;hint=-1
 }
 reset()
 function push([s,fruit],d){
  const i=s+d,j=i+d
  if(i<0||i>=30||abs(s%6-i%6)>1||walls.includes(i))return null
  if(!fruit.includes(i))return [i,fruit]
  if(j<0||j>=30||abs(j%6-i%6)>1||walls.includes(j)||fruit.includes(j))return null
  return [i,fruit.map(v=>v===i?j:v)]
 }
 function step(x,y,drag=false){
  if(rest>0)return
  const a=round((x-147.5)/61),b=round((y-60)/60),i=b*6+a,d=i-snail
  if(i===snail||a<0||a>5||b<0||b>4)return
  if(abs(a-snail%6)+abs(b-floor(snail/6))!==1){
   if(!drag)u.no(x,y,'Tap one square next to the snail.');return
  }
  const pushing=boxes.includes(i),j=i+d
  const result=push([snail,boxes],d)
  if(!result){
   if(!drag)u.no(x,y,'That way is blocked. You can always undo.');return
  }
  history.push([snail,boxes,face])
  if(history.length>100)history.shift()
  ;[snail,boxes]=result;hint=-1;if(abs(d)===1)face=d
  if(!pushing){u.sound(61,.06);return}
  if(boxes.every(v=>goals.includes(v))){
   if(level===2)u.win(...pt(j),'Breakfast is served.')
   else{rest=.91;u.yes(...pt(j),'Garden cleared. On to the next!')}
  }else if(goals.includes(j))u.yes(...pt(j),'One more saucer filled.')
  else{u.sound(67);u.say('Careful near the wall. The snail can only push.')}
 }
 return {
  tap(x,y){
   if(rest>0)return
   hint=-1
   if(hit(x,y,57,177,100,74)){
    const direction=firstMove([snail,boxes],[1,-1,6,-6],push,([s,b])=>b.every(v=>goals.includes(v)),([s,b])=>s+','+b.reduce((m,n)=>m|(1<<n),0))
    if(direction===null)return u.no(x,y,'No clear route from here. Undo a push or reset.')
    hint=snail+direction;u.sound(70);u.say('Tap the square with the green corners.');return
   }
   if(hit(x,y,57,267,100,74)){
    if(!history.length)return u.no(x,y,'Nothing to undo yet.')
    ;[snail,boxes,face]=history.pop();u.sound(56);u.say('Back one step.');return
   }
   if(hit(x,y,543,267,100,74)){reset();u.sound(63);u.say('Fresh start.');return}
   step(x,y)
  },
  move(x,y){step(x,y,true)},
  draw(t,dt){
   if(rest>0&&(rest-=dt)<=0){level++;reset();u.say('Fill the saucers.')}
   board(300,180,368,303,'#57323b')
   for(let i=0;i<30;i++){
    const [x,y]=pt(i),wall=walls.includes(i),goal=goals.includes(i),fruit=boxes.includes(i)
    rect(x-29,y-28.5,58,57,wall?'#225448':(i+floor(i/6))%2?'#deb580':'#f1c693',6)
    if(wall){
     for(let k=0;k<5;k++)dot(...pos(x,y,1.27*k,14),14,'#458c49')
     dot(x,y-2,17,'#699f46');blossom(x-6,y-7,.86,(i%2?W:S));continue
    }
    if(goal){
     oval(x,y+7,26,17,'#44627c');oval(x,y+4,26,17,W);oval(x,y+4,20,12,'#84bed0')
     if(!fruit)star(x,y+4,9,W)
     else wreath(x,y,25,t,G,8)
    }
    if(fruit){
     const Y=y-(goal?5:0)
     if(!studioPaint(c,u.look,x,Y,52)){
     oval(x,Y,18,19,K);oval(x,Y-4,21,13,K);oval(x,Y-3,18,13,R)
     poly(R,x-16,Y+3,x+16,Y+3,x,Y+19)
     poly(G,x-17,Y-18,x-5,Y-16,x+1,Y-24,x+7,Y-15,x+16,Y-18,x,Y-8)
     for(let k=0;k<3;k++)dot(x-9+k*9,Y-3,2,S)
     dot(x-5,Y+6,2,W);dot(x+5,Y+6,2,W)}
    }
    if((!fruit||u.easy)&&!goal&&dist(x,y,...pt(snail))<=62&&i!==snail)dot(x,y,4,W)
   }
   u.paint(...pt(snail),57,t,face)
   if(hint>=0){
    const [a,b]=pt(hint)
    for(let d of [-1,1])for(let e of [-1,1]){
     const x=a+d*24,y=b+e*24
     for(let [r,col] of [[8,K],[4,M]]){
      line(x,y,x-d*14,y,col,r);line(x,y,x,y-e*14,col,r)
     }
    }
   }
   sign('Hint',57,177,85,S,K,19,45)
   sign('Undo',57,267,85,W,K,19,45)
   sign('Reset',543,267,85,W,K,19,45)
   sign((level+1)+' / 3',57,62,86)
   for(let j=0;j<goals.length;j++){
    const done=boxes.includes(goals[j])
    dot(542,56+j*42,16,K);star(542,56+j*42,11,done?S:W)
   }
  }
 }
})

// 175 · A branch is a lever. The same owl counts for more at the far end.
wild({
 title:'The owl night shift',timed:false,icon:'🦉',venue:50,group:2,
 art:'b.........b/bbb.....bbb/bdbbbbbbbdb/bboobbboobb/bziiibiiizb/bikwiikwkib/bziiiziiizb/cbdbozobdbc/ccdeeeeedcc/.bczzzeecb./.bcididicb./..bbcccbb../..oo...oo..',
 tags:'owls owl perch seesaw weight balance branch tree night science child woods',
 clues:'owls|owl hooting|barn owl|baby owls|tree branch|see saw balance|balancing act',
 example:'We heard two owls hooting from the tree above our tent. I tried to copy them. You waited until I was done to tell me one of the owls was you.',
 story:'The night shift can only nap on a perfectly level branch.',
 ending:'The branch is level and the whole wood starts snoring.',
 goal:'Drag owls to the right. Weight × perch number gives each owl’s pull. Balance three branches.',
 demo:[[.43,300,299,471,152,.8],[2.5,242,297,470,151,.72]]
},u=>{
 const levels=[[[[3,2]],[2]],[[[4,3]],[2,3]],[[[4,4],[1,3]],[1,2,3]]]
 let level=0,slots=[],chosen=-1,pointer=null,hold=0,tilt=0
 function sums(){
  const [left,right]=levels[level]
  return [left.reduce((n,[w,i])=>n+w*i,0),right.reduce((n,w,i)=>n+w*(slots[i]||0),0)]
 }
 const perch=n=>[300+57*n,178+n*tilt]
 const bird=i=>slots[i]?perch(slots[i]):[300+105*(i-(levels[level][1].length-1)/2),290]
 function place(x,y){
  if(chosen<0)return
  const s=round((x-300)/57),i=chosen
  pointer=null
  if(y>245){slots[i]=0;chosen=-1;u.sound(65);return}
  if(s<1||s>4||dist(x,y,...perch(s))>62)return u.no(x,y,'Choose one of the four right perches.')
  const j=slots.indexOf(s)
  if(j!==-1&&j!==i)slots[j]=slots[i]||0
  slots[i]=s;chosen=-1
  const [a,b]=sums()
  if(a===b&&slots.filter(Boolean).length===levels[level][1].length){
   if(level===2){tilt=0;u.win(300,174,'All three branches are level.')}
   else{hold=1.15;u.yes(...perch(s),'Perfectly level!')}
  }else{u.sound(66+s);u.say(a===b?'Place all the owls.':b>a?'Too heavy. Move an owl closer to the trunk.':'The right needs '+(a-b)+' more.')}
 }
 function owl(x,y,w,dir=1,t=0){
  u.paint(x,y-4,52,t,dir);dot(x,y+13,14,K);dot(x,y+13,12,S);text(w,x,y+14,19,K)
 }
 return {
  tap(x,y){
   if(hold>0)return
   pointer=null
   const i=levels[level][1].findIndex((_,i)=>dist(x,y,...bird(i))<35)
   if(i>=0){chosen=i;u.sound(72);return}
   if(chosen>=0)place(x,y)
   else u.no(x,y,'Pick a numbered owl from the right or below.')
  },
  move(x,y){if(chosen>=0)pointer=[x,y]},
  up(x,y){if(pointer)place(x,y)},
  draw(t,dt){
   if(hold>0&&(hold-=dt)<=0){level++;slots=[];u.say('Make the new totals equal.')}
   const [a,b]=sums(),[left,right]=levels[level]
   tilt=mix(tilt,cap((b-a)*.82,-6,6),cap(dt*7))
   rect(0,0,600,360,'#1e104866');flecks(t)
   sign('Branch '+(level+1)+' / 3',300,29,146)
   sign('Left   '+a,115,76,152,W,K,21,37)
   sign('Right   '+b,485,76,152,a===b?M:S,K,21,37)
   poly(K,257,267,300,178,343,267);poly('#ca7050',265,264,300,185,335,264)
   const L=perch(-4.6),H=perch(4.6)
   for(let [v,col,r] of [[33,K,27],[33,'#bf6a45',21],[27,'#f9ab56',6]])line(L[0],L[1]+v,H[0],H[1]+v,col,r)
   for(let n=-4;n<=4;n++)if(n){
    const [x,y]=perch(n)
    if(n>0&&!slots.includes(n)){dot(x,y,19,'#43234f99');wreath(x,y,22,t,u.easy?M:W,8)}
    sign(String(abs(n)),x,y+40,33,n>0?M:W,K,19,25)
   }
   dot(300,211,14,K);dot(300,211,9,S)
   board(300,294,330,69,'#3b295588')
   left.forEach(([w,n])=>owl(...perch(-n),w,1,t))
   right.forEach((w,i)=>{
    const p=chosen===i&&pointer?pointer:bird(i)
    if(chosen===i)wreath(...p,36,t,S)
    owl(...p,w,-1,t)
   })
   if(u.easy&&chosen>=0){
    for(let n=1;n<=4;n++)sign(String(n*right[chosen]),perch(n)[0],117,37,M,K,18,22)
   }
  }
 }
})

// 176 · The swiping blade is a segment swept between touch events, never just a point.
wild({
 title:'Catch a falling wish',icon:'☄️',venue:16,group:3,
 art:'..........y.oy/.........z.oy./.......yooyy../...yy.yozzy..w/..ywwyzzy...s./..yyyyyzy.z.../yywiiyyyooy.../.yiikykyo...../..ziiyyo...s../..oyyyyy....../.yyo..yz....../.o......o.....',
 tags:'shooting stars meteor shower stargazing astronomy meteor comets dark sky wishes',
 clues:'meteor shower|meteor|meteors|shooting stars|falling stars|perseids|comets|shooting star',
 example:'We waited an hour for the meteor shower. You saw the first shooting star while I was pouring cocoa, so you drew its whole flight on the back of my hand.',
 story:'Some wishes are falling too fast to hear.',
 ending:'Two wishes streak off together, leaving one long golden tail.',
 goal:'Use quick swipes to catch 12 stars. Get two double catches and avoid smoky rocks.',
 demo:[[.6,44,79,206,145,.39],[2.89,317,111,470,152,.36]]
},u=>{
 const wave=[[109,93,14],[413,123,-18],[274,93,13],[432,113,-13],[149,113,15]]
 const speed=u.easy?91:130
 let items=[],clock=0,count=0,pairs=0,batch=0,next=0,trail=[],pressed=false,started=false,combo=0,last=0,born=0
 function spawn(){
  const [cx,y,vx]=wave[batch%5]
  for(let d of [-1,1])items.push({x:cx+48*d,y:(batch?-30:y)+d*7,vx,rock:false})
  if(!u.easy||batch%2)items.push({x:cx===274?447:cx<290?330:188,y:batch?-45:83,vx:-vx,rock:true})
  batch++;next=clock+1.27
 }
 spawn()
 function slice(x,y){
  if(!pressed)return
  if(clock-born>(u.easy?.86:.61)){pressed=false;u.say('Lift and swipe again through two nearby stars.');return}
  const a=trail[trail.length-1]
  if(!a)return
  const dx=x-a.x,dy=y-a.y,r=dx*dx+dy*dy
  if(r<10)return
  trail.push({x,y,t:clock})
  for(const q of items){
   if(q.gone)continue
   const f=cap(((q.x-a.x)*dx+(q.y-a.y)*dy)/r)
   if(dist(a.x+f*dx,a.y+f*dy,q.x,q.y)>(q.rock?22:u.easy?42:32))continue
   q.gone=true
   if(q.rock){
    count=max(0,count-1);pressed=false;combo=0
    u.no(q.x,q.y,'A rock cost a star. Try a shorter swipe.');return
   }
   count=min(12,count+1)
   combo=clock-last<.55?combo+1:1;last=clock
   if(combo===2)pairs=min(2,pairs+1)
   if(count===12&&pairs===2)return u.win(q.x,q.y,'Twelve wishes caught!')
   u.yes(q.x,q.y,combo>=2?'Double wish!':count===12?'Swipe through two neighbors together.':count+' stars caught.',68+min(combo,4)*3)
  }
 }
 return {
  tap(x,y){started=pressed=true;born=clock;trail=[{x,y,t:clock}];combo=0;u.sound(68,.07)},
  move:slice,up(x,y){slice(x,y);pressed=false},
  draw(t,dt){
   if(started){
    clock+=dt
    if(clock>=next)spawn()
    items=items.filter(q=>q.y<396&&!q.gone)
    for(let q of items){q.y+=dt*speed;q.x+=dt*q.vx}
   }
   rect(0,0,600,360,'#180c4066');flecks(t,38)
   for(let q of items){
    const x=q.x,y=q.y+(started?0:sin(t*2)*5)
    if(q.rock){
     for(let j=0;j<4;j++)dot(x-j*q.vx/14+sin(t*9+j)*3,y-j*12,12-j,'#ac97ad94')
     dot(x,y,23,K);dot(x,y,19,'#6b5e72');dot(x-8,y-9,5,'#a399a3')
     line(x-6,y-2,x+6,y+10,W,4);line(x-6,y+10,x+6,y-2,W,4)
    }else{
     for(let j=0;j<5;j++)star(x-j*q.vx/8,y-14*j,9-j,S)
     glow(x,y,51);u.paint(x,y,65,t)
    }
   }
   while(trail.length>(pressed?1:0)&&clock-trail[0].t>.23)trail.shift()
   for(let i=1;i<trail.length;i++){
    const a=trail[i-1],b=trail[i]
    line(a.x,a.y,b.x,b.y,M,13);line(a.x,a.y,b.x,b.y,W,5)
   }
   if(!started){
    sign('Swipe through two',300,307,222)
    path(54,96,169,96,W,2.3)
   }
   sign(count+' / 12 stars',86,29,147)
   sign(pairs+' / 2 doubles',496,29,174,pairs===2?M:K,pairs===2?K:W)
  }
 }
})

// 177 · Plan a short repeating route, then watch the scout execute it.
wild({
 title:'March of the crumbs',icon:'🐜',group:2,venue:48,timed:false,
 art:'.........k...k./..........k.k../...k..k..kbbbk./.kkkklk.kkwiik./kbbblkkklbbkbbk/kbccklbklkbbbk./kbcblkbbklkkk../.kkkklkkk.k..../..k..k..k..k.../.kk.kk..kk.kk..',
 tags:'ants picnic crumbs march insects nature trails bug hiking sandwiches',
 clues:'ants|ant trail|ant hill|ant colony|marching ants|sandwich crumbs|bread crumbs|picnic blanket',
 example:'We followed a line of ants from our picnic blanket to a hole in the wall. You broke off the tiniest corner of your sandwich for the ones at the back.',
 story:'One scout is testing a shortcut to the picnic.',
 ending:'Here comes a parade of very small sandwiches.',
 goal:'Tap arrows to plan a loop. Press Go to repeat it. Gather every crumb and reach the flag on three maps.',
 demo:[[.49,483,127],[1.1,546,183],[1.8,528,310]]
},u=>{
 const maps=[
  [15,3,2,3,[10,6,2],[1,8,13,16,18]],
  [15,9,3,2,[16,12,14],[1,3,7,10,11,18,19]],
  [10,14,4,2,[5,11,7,13],[1,3,9,15,18]]
 ]
 const arrows=['↑','→','↓','←'],buttons=[[486,125],[550,186],[486,246],[422,186]]
 const pt=i=>[54+68*(i%5),76+68*floor(i/5)]
 let level=0,code=[],running=false,wait=0,count=0,ant=15,from=15,left=maps[0][4],solved=0,face=1
 function start(){
  running=false;wait=count=0;ant=from=maps[level][0];left=maps[level][4]
 }
 function advance(){
  const [home,goal,len,reps,bits,stones]=maps[level]
  if(count===len*reps){
   if(ant===goal&&left.length===0){
    running=false
    if(level===2)u.win(...pt(ant),'Lunch is on the way!')
    else {solved=.82;u.yes(...pt(ant),'March complete. New picnic ahead.')}
   }else{u.no(...pt(ant),'A crumb or the flag was missed. Edit with Back.');start()}
   return
  }
  const action=code[count%len],next=ant+[-5,1,5,-1][action]
  if(next<0||next>=20||abs(next%5-ant%5)>1||stones.includes(next)){
   u.no(...pt(ant),'Blocked on step '+(count+1)+'. Tap Back to edit.');start();return
  }
  if(action%2)face=action===1?1:-1
  from=ant;ant=next;count++;wait=.3
  if(left.includes(ant)){
   left=left.filter(i=>i!==ant);u.yes(...pt(ant),'Crumb collected!',66+count)
  }else u.sound(60+action,.06)
 }
 return {
  tap(x,y){
   if(running||solved>0)return
   const len=maps[level][2],k=buttons.findIndex(p=>dist(x,y,...p)<39)
   if(k>=0){
    if(code.length>=len)return u.no(x,y,'The loop is full. Tap Go or Back.')
    code.push(k);u.sound(68+k*2);u.say(code.length===len?'Press Go to march.':'Add another arrow.');return
   }
   if(hit(x,y,430,310,93,60)){
    if(!code.length)return u.no(x,y,'Choose the first arrow.')
    code.pop();u.sound(57);u.say('Last step erased.');return
   }
   if(hit(x,y,539,310,93,60)){
    if(code.length!==len)return u.no(x,y,'Fill all '+len+' arrow boxes before you go.')
    running=true;advance();return
   }
   u.no(x,y,'Use the arrows on the right.')
  },
  draw(t,dt){
   if(solved>0&&(solved-=dt)<=0){level++;code=[];start();u.say('Write a new loop.')}
   if(running&&(wait-=dt)<=0)advance()
   const [home,goal,len,reps,bits,stones]=maps[level]
   sign('Map '+(level+1)+' / 3',90,22,130)
   board(190,178,342,272,'#503b40')
   for(let i=0;i<20;i++){
    const [x,y]=pt(i)
    rect(x-32,y-32,64,64,i%2?'#d59260':'#e6af72',7)
    if(stones.includes(i)){
     rect(x-30,y-29,60,58,'#77433e',7);rect(x-30,y-29,60,51,'#af5c41',7)
     rect(x-24,y-24,45,6,'#d98850');sprig(x+6,y+10,.78,t)
    }else if(left.includes(i)){
     glow(x,y,35)
     for(let j=0;j<3;j++){
      const [a,b]=pos(x,y,j*tau/3+t*.48,8)
      dot(a,b,7,'#904d35');dot(a,b-2,6,W)
     }
    }else if(i===goal){
     line(x-8,y+19,x-8,y-21,K,5)
     poly(R,x-7,y-21,x+19,y-12,x-7,y-3);star(x+1,y-13,6,S)
    }else if(i===home)oval(x,y+3,21,13,'#834d3a')
    else{rect(x-14,y-6,7,4,'#c27c52');rect(x+8,y+11,8,3,'#cb855b')}
   }
   const [a,b]=pt(from),[c,d]=pt(ant),q=cap(1-wait/.26)
   u.paint(mix(a,c,q),mix(b,d,q)-sin(q*PI)*8,57,t,face)
   board(486,180,207,329,'#42253bcc')
   for(let j=0;j<len;j++){
    const x=486+45*(j-(len-1)/2)
    board(x,48,38,36,running&&(count-1)%len===j?S:W)
    text(arrows[code[j]]||'·',x,49,26,K)
   }
   text('Repeat × '+reps,486,84,18,W)
   buttons.forEach(([x,y],i)=>sign(arrows[i],x,y,54,W,K,30,49))
   text('× '+reps,486,186,19,S)
   sign('Back',433,309,82,W,K,19,44);sign('Go',539,309,82,M,K,19,44)
  }
 }
})

// 178 · Forward only. The shortest-route hint uses the same move rules as a tap.
wild({
 title:'Frogs on the ferry',icon:'🐸',venue:32,group:2,timed:false,
 art:'..GGG...GGG../.GqwwG.GqwwG./.GwkkgGgwkkG./AgwwkgqgwkwwA/AgqqgqqqqqqgA/.AGwGGGGGwwA./..AqwwwwwqA../.GGgqqqqqgGG./GgGAgwwwgAGgG/.AAggAAAggAA./..qqg...gqq..',
 tags:'frogs leapfrog toads pond lilypads ferry garden spring lake',
 clues:'leapfrog|frog pond|toads|tadpoles|frogs singing|frogs croaking|lily pads|frogs in the pond',
 example:'You taught me to play leapfrog on the grass by the pond. The real frogs kept croaking each time I missed.',
 story:'The frogs are taking the evening ferry in opposite directions.',
 ending:'Both families make their connections with a hop to spare.',
 goal:'Tap a frog to hop forward or jump the other color into the gap. Swap the groups on two ponds.',
 demo:[[.46,222,175],[1.15,378,175],[1.87,456,175],[2.56,300,175]]
},u=>{
 const initial=n=>Array(n).fill(1).concat(0,Array(n).fill(-1))
 let level=0,pads=initial(2),past=[],hint=-1,hold=0,flying=null
 const x=i=>300+(i-(pads.length-1)/2)*78
 const done=a=>a.every((v,i)=>v===-initial((a.length-1)/2)[i])
 function valid(a,i){
  if(!a[i])return false
  const stride=(a.indexOf(0)-i)*a[i]
  return stride===1||stride===2&&a[i+a[i]]===-a[i]
 }
 const after=(a,i)=>a.map((n,j)=>i===j?0:n||a[i])
 function help(){
  const q=[[pads,-1]],seen=new Set()
  for(let n=0;n<q.length;n++){
   const [p,j]=q[n],key=p.join()
   if(seen.has(key))continue
   seen.add(key)
   if(done(p))return j
   for(let i=0;i<p.length;i++)if(valid(p,i))q.push([after(p,i),j<0?i:j])
  }
  return -1
 }
 return {
  tap(a,b){
   if(hold>0||flying)return
   hint=-1
   if(hit(a,b,299,309,116,58)){
    hint=help()
    if(hint>=0){u.sound(69);u.say('Tap the frog in the gold ring.')}
    else u.no(a,b,'This route is blocked. Undo a step or reset the pond.')
    return
   }
   if(hit(a,b,113,309,121,58)){
    if(!past.length)return u.no(a,b,'No hops to undo yet.')
    pads=past.pop();u.sound(61);u.say('One hop back.');return
   }
   if(hit(a,b,489,309,121,58)){
    pads=initial(level+2);past=[];u.sound(60);u.say('Everyone back on the starting pads.');return
   }
   const i=round((a-300)/78)+(pads.length-1)/2
   if(i<0||i>=pads.length||!valid(pads,i)||abs(b-177)>81){
    u.no(a,b,'Hop forward to the opening. Only jump the opposite color.');return
   }
   const j=pads.indexOf(0)
   flying={i,j,t:0};past.push(pads);pads=after(pads,i)
   if(done(pads)){
    if(level===1){flying=null;u.win(x(j),168,'All aboard!')}
    else{hold=1.08;u.yes(x(j),168,'Everyone across. Here come two more!')}
   }else if(!pads.some((_,k)=>valid(pads,k)))u.no(x(j),154,'No hops left. Try Undo.')
   else{u.sound(abs(j-i)===2?75:68);u.say('Make room for the next frog.')}
  },
  draw(t,dt){
   if(flying&&(flying.t+=dt)>.25)flying=null
   if(hold>0&&(hold-=dt)<=0){level++;pads=initial(3);past=[];hint=-1;u.say('Swap the two larger groups.')}
   rect(0,199,600,161,'#2e788adb');rect(0,199,600,5,'#83ddd2')
   sign('Pond '+(level+1)+' / 2',300,32,137)
   sign('←  Pink home',113,77,155,'#ff9dae',K)
   sign('Blue home  →',487,77,155,'#7be6fc',K)
   for(let i=0;i<pads.length;i++){
    const px=x(i),d=pads[i]
    ripple(px,225,28,t*.62+i)
    oval(px,213,36,16,'#1a564c');oval(px,208,36,15,'#89c950')
    poly('#337e78',px,208,px-15,190,px+3,190)
    if(!d){wreath(px,184,30,t,W,8);continue}
    let a=px,b=174+sin(t*3+i)*3
    if(flying&&flying.j===i){
     const q=cap(flying.t/.25)
     a=mix(x(flying.i),px,q);b-=sin(PI*q)*66
    }
    if(i===hint)wreath(a,b,38,t,S)
    u.paint(a,b,67,t,d)
    sign(d===1?'→':'←',a,b+18,38,d===1?'#7be6fc':'#ff9dae',K,23,20)
   }
   for(let [x,s] of [[113,'Undo'],[299,'Hint'],[489,'Reset']])sign(s,x,309,111,x===299?S:W,K,19,45)
  }
 }
})

// 179 · Position a bubble, grow it around the swimmers and let go before a spine touches.
wild({
 title:'Jellies in a bubble',icon:'🪼',venue:42,
 art:'....mmmmm..../..mmsttttm.../.mss*tttttm../.ms*ttttttm../mttttttttttm./mttktttktttm./mtthttthtttm./.mmmtmmtmmm../..tmt..tm.t../.tt.mm.m..tm./.t..m..tm..m./....t...t....',
 tags:'jellyfish aquarium bubble blue sea reef coral ocean tide pool seaside underwater kelp',
 clues:'jellyfish|jellies|sea jellies|blue jellyfish|jelly fish|aquarium glass|anemone|tide pools',
 example:'We were the last two at the aquarium glass. You pressed your sleeve against my nose to hide our reflections and for a second the jellyfish were swimming in the room with us.',
 story:'The baby jellies like to ride upstairs together.',
 ending:'Four bubbles carry four pairs of friends up into the light.',
 goal:'Hold between the blue jellies. Release with both in the bubble and red spines out. Catch four pairs.',
 demo:[[.5,183,174,183,174,1.13]]
},u=>{
 const reefs=[[183,174,57,.02,132,6],[394,217,66,.54,-142,-43],[289,140,71,-.95,126,13],[335,170,84,.32,-69,-115]]
 let level=0,bubble=null,ride=0
 function swimmers(t){
  const [x,y,r,a,dx,dy]=reefs[level],f=u.easy?.56:1
  const X=x+sin(t*.94)*f*22,Y=y+sin(t*1.15+level)*f*15
  const p=[-1,1].map(s=>pos(X,Y,a+.39*sin(t*.9),s*(r+f*12*sin(t*1.35))))
  return [...p,[x+dx+f*22*sin(t*1.26),y+dy+f*24*cos(t*1.58)]]
 }
 function state(t){
  const [a,b,c]=swimmers(t),d=p=>dist(...p,bubble.x,bubble.y)
  return d(c)<bubble.r+19?-1:max(d(a),d(b))<=bubble.r?1:0
 }
 return {
  tap(x,y){
   if(ride>0)return
   bubble={x,y,r:7};u.sound(66)
  },
  up(){
   if(!bubble||ride>0)return
   const v=state(u.time),{x,y}=bubble
   if(v!==1){
    bubble=null
    return u.no(x,y,v<0?'A red spine touched it. Release earlier.':'Cover both jelly centers. Start halfway between them.')
   }
   ride=1
   if(level===3)u.win(x,y,'All eight jellies are safe.')
   else u.yes(x,y,'Two little riders heading up!')
  },
  draw(t,dt){
   if(ride>0&&(ride-=dt)<=0){level++;bubble=null;u.say('Catch another pair in a single bubble.')}
   if(bubble&&ride<=0)bubble.r=min(155,bubble.r+dt*(u.easy?65:79))
   rect(0,0,600,360,'#104c764d')
   for(let i=0;i<14;i++){
    const y=360-(t*(14+i)+91*i)%370,x=11+(i*137%566)+6*sin(t+i)
    dot(x,y,5,'#c0ffe89f');dot(x-1,y-2,2,W)
   }
   const rise=ride>0?335*(1-ride)**2:0,pts=swimmers(t)
   if(bubble){
    const {x,y,r}=bubble
    const mode=ride>0?1:state(t),color=mode>0?M:mode<0?R:W
    dot(x,y-rise,r,'#85fffd44')
    for(let j=0;j<64;j++){
     const p=pos(x,y-rise,j*tau/64,r),q=pos(x,y-rise,(j+1)*tau/64,r)
     line(...p,...q,color,4)
    }
    dot(x-r*.56,y-rise-r*.58,r*.11,W)
    if(!ride)sign(mode===1?'Release!':mode<0?'Spines!':'Growing…',300,329,170,color,K)
   }
   for(let i=0;i<2;i++){
    const x=pts[i][0],y=pts[i][1]-rise
    glow(x,y,48,'#87fff4')
    at(x,y,1,()=>u.paint(0,0,68,t),sin(t*1.4+i)*.18,1+sin(t*3+i)*.08)
    dot(x,y,4,W)
    if(bubble&&dist(x,y+rise,bubble.x,bubble.y)<=bubble.r)wreath(x,y,34,t,M,8)
   }
   const [x,y]=pts[2]
   for(let j=0;j<12;j++){
    const a=t*.45+j*tau/12
    poly('#872548',...pos(x,y,a-.38,18),...pos(x,y,a,36),...pos(x,y,a+.38,18))
   }
   dot(x,y,24,K);dot(x,y,20,R)
   for(let d of [-1,1]){dot(x+8*d,y-2,5,W);dot(x+7*d,y-2,2.7,K);line(x+3*d,y-5,x+13*d,y-11,K,3)}
   line(x-6,y+10,x,y+6,K,3);line(x+6,y+10,x,y+6,K,3)
   sign('Lift '+(level+1)+' / 4',79,31,115)
  }
 }
})

// 180 · Boards are generated by reversible rotations so the target is always reachable.
wild({
 title:'Turn the tulips',icon:'🌷',venue:36,group:2,timed:false,
 art:'..R.....R../..Rh.R.hR../..RhhRhhR../..RrhhhRR../..DrhhrrD../...DRrrD.../....DGD..A./.g...G..ggA/.gg..G.ggA./.Agg.GggA../..AGGGAA.../....AG...../.....G.....',
 tags:'flowers tulips windmill garden bouquet daisy spring flower field rows patch flower shop',
 clues:'tulips|tulip field|daisies|tulip farm|windmills|flower fields|flower beds|cut flowers',
 example:'The wind at the tulip farm blew my hat across three rows of flowers. You brought it back with a yellow petal still tucked in the band.',
 story:'The windmill has mixed up every row in our garden.',
 ending:'Three neat stripes of petals lead all the way to the mill.',
 goal:'Tap arrows to wrap rows right or columns down. Make each row one flower type in three gardens.',
 demo:[[.46,303,45],[1.24,303,45],[2.08,227,45],[2.95,227,45]]
},u=>{
 const maps=[[0,1],[1,4,2],[2,5,1,3]],base=[0,0,0,1,1,1,2,2,2]
 const pt=i=>[226+76*(i%3),115+76*floor(i/3)]
 const arrow=k=>k<3?[226+76*k,44]:[153,115+76*(k-3)]
 function shift(a,k,d=1){
  const b=a.slice()
  for(let j=0;j<3;j++){
   const f=n=>k<3?k+3*n:n+(k-3)*3
   b[f((j+d+3)%3)]=a[f(j)]
  }
  return b
 }
 let level=0,field=[],history=[],rest=0,move=null,hint=-1
 function reset(){field=maps[level].reduce((b,i)=>shift(b,i),base);history=[];move=null;hint=-1}
 reset()
 const solid=(v,i)=>v[3*i]===v[3*i+1]&&v[3*i+1]===v[3*i+2]
 const matching=i=>solid(field,i)
 function flower(x,y,v,t){
  if(v===0)u.paint(x,y,58,t)
  else if(v===1){
   sprig(x,y+24,1,t)
   for(let j=0;j<10;j++)dot(...pos(x,y-6,j*tau/10,16),7,'#ffbf36')
   dot(x,y-6,13,'#783e38');dot(x-3,y-9,6,'#ae6340')
   for(let j=0;j<4;j++)dot(...pos(x,y-6,j*tau/4,8),2,S)
  }else{sprig(x,y+24,.91,t);blossom(x,y-6,2.04,W)}
 }
 return {
  tap(x,y){
   if(rest>0)return
   move=null;hint=-1
   if(hit(x,y,511,132,116,61)){
    hint=firstMove(field,[0,1,2,3,4,5],shift,v=>[0,1,2].every(i=>solid(v,i)),v=>v.join(''))
    if(hint===null)return u.no(x,y,'Try undoing the last move.')
    u.sound(70);u.say('Tap the arrow with the gold border.');return
   }
   if(hit(x,y,511,203,116,61)){
    if(!history.length)return u.no(x,y,'No moves to undo.')
    field=history.pop();u.sound(61);u.say('Wind turned back one step.');return
   }
   if(hit(x,y,511,282,116,61)){reset();u.sound(61);u.say('Back to the original garden.');return}
   const k=times(6,i=>i).find(i=>dist(x,y,...arrow(i))<34)
   if(k==null)return u.no(x,y,'Use an arrow at the top or on the left.')
   history.push(field);if(history.length>90)history.shift()
   field=shift(field,k);move={k,t:0}
   if([0,1,2].every(matching)){
    if(level===2){move=null;u.win(302,192,'The whole garden is in bloom.')}
    else{rest=.91;u.yes(302,192,'Three tidy rows. The wind is turning.')}
   }else{u.sound(63+k);u.say('Line up one kind of flower per row.')}
  },
  draw(t,dt){
   if(rest>0&&(rest-=dt)<=0){level++;reset();u.say('Can you arrange the next garden?')}
   if(move&&(move.t+=dt)>.21)move=null
   board(302,191,233,230,'#683941')
   for(let i=0;i<9;i++){
    const [x,y]=pt(i)
    rect(x-36,y-36,72,72,matching(floor(i/3))?'#82c67a':i%2?'#d8a276':'#efb785',7)
    rect(x-25,y+25,50,5,'#90583e',4)
   }
   for(let i=0;i<9;i++){
    let [x,y]=pt(i),scale=1
    if(move){
     const v=move.k<3,p=v?i%3:3+floor(i/3),d=v?floor(i/3):i%3
     if(p===move.k){
      const a=1-move.t/.21
      if(d===0)scale=1-.65*a
      else if(v)y-=76*a
      else x-=76*a
     }
    }
    at(x,y,scale,()=>flower(0,0,field[i],t+i))
   }
   for(let j=0;j<6;j++)sign(j<3?'↓':'→',...arrow(j),54,move&&move.k===j?M:W,K,27,46)
   if(hint>=0&&hint!==null){
    const [x,y]=arrow(hint)
    wreath(x,y,36,t,S)
    sign(hint<3?'↓':'→',x,y,54,S,K,27,46)
   }
   sign('Plot '+(level+1)+' / 3',512,52,121)
   sign('Hint',511,132,103,S,K,19,46)
   sign('Undo',511,203,103,W,K,19,46)
   sign('Reset',511,282,103,W,K,19,46)
   for(let i=0;i<3;i++)if(matching(i)){glow(80,115+i*76,28);star(80,115+i*76,14,S)}
  }
 }
})

// 181 · Each track stays continuous through the crossings on its way to exactly one den.
wild({
 title:'Fox in the snow',icon:'🦊',venue:19,timed:false,
 art:'d..........d/dc........cd/dic......cid/dwccddddccwd/dcdoooooddcd/.dodooodooo./.dokooookod./.wwdoooodww./..wwdiidww../...wwkkww.../....wwww....',
 tags:'winter snow fox foxes woodland hiking footprints snowy animal tracks forest cabin',
 clues:'fox tracks|foxes|snow fox|footprints in the snow|fox cub|red fox|animal tracks|snowy footprints',
 example:'A red fox stole our picnic napkin and ran into the trees. We followed the footprints in the snow until we found it hanging from a low branch.',
 story:'A family of foxes left a tangle of tracks on the way home.',
 ending:'A very cold nose peeks out of the right den.',
 goal:'Follow the gold fox’s trail from left to right. Tap its den. Solve five snowy crossings.',
 demo:[[1.4,540,65],[3.05,540,219]]
},u=>{
 // Each digit swaps two adjacent trails. Multiple swaps can occur side by side.
 const paths=[
  [1,['0','2','1','2']],
  [3,['02','1','2','1','0']],
  [0,['0','1','02','1','2','2']],
  [2,['02','1','0','02','1','2']],
  [3,['1','02','1','0','1','02','1']]
 ]
 const py=i=>65+77*i
 let level=0,tracks=[],answer=0,reveal=0,mistake=-1,mist=0
 function layout(){
  const [which,columns]=paths[level]
  tracks=times(4,i=>[i])
  for(let col of columns)for(let tr of tracks){
   const a=tr[tr.length-1]
   tr.push(col.includes(String(a))?a+1:col.includes(String(a-1))?a-1:a)
  }
  answer=tracks[which][columns.length]
 }
 layout()
 function trail(p,i,light){
  const dx=398/(p.length-1),y0=py(p[i]),y1=py(p[i+1])
  const ink=light?S:'#65537b',rim=light?'#714140':W
  const pt=f=>[101+dx*(i+f),mix(y0,y1,f*f*(3-2*f))]
  for(const [col,w] of [[rim,light?22:21],[ink,light?16:14]]){
   for(let j=0;j<12;j++)line(...pt(j/12),...pt((j+1)/12),col,w)
  }
  for(let j=0;j<4;j++){
   const [x,y]=pt((j+.5)/4)
   oval(x,y+2*(j%2?1:-1),3.4,2.7,light?K:'#ffcda5')
  }
 }
 return {
  tap(x,y){
   if(reveal>0||mist>0)return
   const i=round((y-65)/77)
   if(x<491||i<0||i>=4)return u.no(x,y,'Trace it with your eyes. Tap a den on the right.')
   if(i!==answer){
    mistake=i;mist=.57
    return u.no(x,y,'That trail belongs to a different fox. Look for the smooth curve.')
   }
   reveal=.98
   if(level===4)u.win(542,py(i),'Every cub is home.')
   else u.yes(542,py(i),'One warm den. Follow the next fox.')
  },
  draw(t,dt){
   if(mist>0&&(mist-=dt)<=0)mistake=-1
   if(reveal>0&&(reveal-=dt)<=0){level++;layout()}
   const which=paths[level][0]
   board(300,181,562,300,'#e7f8ffe8','#695b88')
   sign('Fox '+(level+1)+' / 5',300,22,121)
   for(let i=0;i<4;i++){
    line(70,py(i),102,py(i),i===which?S:'#65537b',14)
    line(498,py(i),532,py(i),'#65537b',14)
   }
   for(let i=0;i<tracks[0].length-1;i++)tracks.forEach(p=>trail(p,i,false))
   const lit=reveal>0?tracks[which].length-1:1
   for(let i=0;i<lit;i++)trail(tracks[which],i,true)
   for(let i=0;i<4;i++){
    const y=py(i)
    if(i===which){glow(55,y,52);wreath(55,y,33,t,'#df752e')}
    u.paint(55,y+sin(3*t+i)*2,i===which?56:40,t)
    if(i===which)star(31,y-20,10,S)
    oval(541,y+4,32,29,'#653c50')
    oval(541,y+11,23,22,'#281e36')
    rect(509,y-19,64,12,W,5);oval(535,y-20,23,8,W)
    if(reveal>0&&answer===i)u.paint(542,y+6,41,t)
    else label(String(i+1),541,y+7,i===mistake?R:W,20)
   }
  }
 }
})

// 182 · A live stream of seeds. Each one retains the wind and launch velocity it was given.
wild({
 title:'Blow the dandelion',icon:'🌬️',venue:9,
 art:'...w.w.w.../.w..wtw..w./..w..w..w../.w.www.w.w./w..wwyww..w/.ww.yzy.ww./w..wwyww..w/.w.w.w.w.w./..w..g..w../....g....../..gg.A...../..gGg.Ag.../...GggGg.../....G......',
 tags:'dandelion wind wishes hillside seeds wildflower breeze spring summer meadow sky',
 clues:'dandelion|dandelions|dandelion seeds|blowing wishes|blow a wish|wildflower meadow|make a wish',
 example:'You blew a dandelion right into my hair. We spent the walk home giving each seed a different wish as you picked them out.',
 story:'One fluffy dandelion has enough wishes for the whole meadow.',
 ending:'The breeze carries three handfuls of wishes over the hill.',
 goal:'Hold to blow seeds. Slide up or down to aim the stream. Send five seeds through each gold hoop.',
 demo:[[.51,164,118,164,118,1.58],[2.9,213,162,213,162,.45]]
},u=>{
 const rounds=[[213,124,58],[418,214,-31],[511,205,56]]
 const speed=457,g=432,origin=[65,270],size=u.easy?52:39
 let level=0,angle=-.62,particles=[],held=false,next=0,tally=0,rest=0
 const point=(angle,wind,s)=>[65+speed*cos(angle)*s+wind*s*s/2,270+speed*sin(angle)*s+g*s*s/2]
 function aim(x,y){
  if(rest>0)return
  angle=cap(Math.atan2(y-origin[1],max(25,x-origin[0])),-1.33,.06)
  held=true
 }
 const target=t=>[rounds[level][0],rounds[level][1]+(u.easy?7:16)*sin(1.54*t)]
 return {
  tap(x,y){aim(x,y);u.sound(67)},move:aim,up(){held=false},
  draw(t,dt){
   if(rest>0&&(rest-=dt)<=0){level++;tally=0;particles=[];u.say('A new breeze. Aim at the next hoop.')}
   const [x,y]=target(t),wind=rounds[level][2]
   if(held&&rest<=0&&dt>0&&(next-=dt)<=0){
    particles.push({angle:angle+.014*sin(13*t),s:0})
    next=.18
   }
   turf(311,t)
   sign('Hoop '+(level+1)+' / 3',83,31,124)
   sign(wind>0?'Wind  →':'Wind  ←',302,31,123)
   sign(tally+' / 5 seeds',509,31,143)
   for(let i=0;i<12;i++){
    const x=(55*i+1200+t*wind*.85%600)%600,y=70+27*i%230+sin(i+t*2)*7
    line(x,y,x+wind*.31,y,W,2);rect(x-6,y+6,10,2,W)
   }
   const sx=65+sin(t*1.1)*6
   line(38,328,sx,270,G,9);sprig(42,327,.98,t)
   u.paint(65,274+2*sin(t*2),84,t)
   for(let i=1;i<23;i++){
    const [a,b]=point(angle,wind,i*.074)
    if(a<595&&b>25&&b<350)dot(a,b,3.1,i%2?W:S)
   }
   line(x,y+size,x,316,'#6e4649',8);line(x-1,y+size,x-1,316,S,3)
   dot(x,y,size+6,'#3b2046');dot(x,y,size+2,S);dot(x,y,size-4,'#996352')
   wreath(x,y,size+9,t,W,10);star(x,y,15,W)
   for(let j=0;j<tally;j++)blossom(x+(j-2)*28,313-j%2*8,.94,j%2?W:'#ff92ae')
   for(let q of particles){
    q.s+=dt
    const [a,b]=point(q.angle,wind,q.s)
    if(rest<=0&&!q.gone&&dist(x,y,a,b)<size){
     q.gone=true;tally++
     if(tally===5){
      rest=.8;held=false
      if(level===2)u.win(x,y,'Fifteen wishes in the wind.')
      else u.yes(x,y,'Hoop full! Watch the wind change.')
     }else u.sound(65+tally*2)
    }
    if(!q.gone){
     at(a,b,1,()=>{
      line(0,8,0,-4,K,3)
      for(let d of [-1,0,1])line(0,-3,d*7,-8,W,4)
      dot(0,8,3,S)
     },q.s*5)
    }
   }
   particles=particles.filter(q=>!q.gone&&q.s<2.5)
  }
 }
})

// 183 · Extend a straight fence across the meadow, keeping every animal clear of the posts.
wild({
 title:'One fence at dusk',icon:'🐑',venue:4,group:2,timed:false,
 art:'..wwww...www../.wwiwww.wwwww./wwwwwwwwbiwbb./wwiwwwwbbbbb../wwwwwwwbkwbk../.wwwwiwwbibb../.iiwwwiiwwb.../..b.b..b.b..../..k.k..k.k....',
 tags:'wolf sheep farm fields fence shepherd countryside animals lamb dusk pasture',
 clues:'sheep farm|woolly sheep|lambs|wolves|wolf|pasture|fence posts|flock of sheep|farm fence',
 example:'You lifted me onto the fence to count the lambs. Every time we got to twelve, one of the little ones went behind its mum and we had to start again.',
 story:'The lambs and the little wolves have different bedtimes.',
 ending:'One fence, two lullabies and a very quiet field.',
 goal:'Drag a straight fence to separate lambs from wolves. Give them room. Divide four fields.',
 demo:[[.43,299,76,287,299,.9],[2.46,94,98,488,261,.83]]
},u=>{
 const fields=[
  [[[120,100],[193,196],[164,257]],[[384,106],[455,238]]],
  [[[284,95],[432,130],[508,182]],[[100,205],[182,242],[407,274]]],
  [[[170,98],[205,176],[128,250]],[[433,89],[349,183],[302,271]]],
  [[[181,290],[329,237],[494,156],[453,246]],[[105,218],[208,151],[375,97]]]
 ]
 let level=0,a=null,b=null,hold=0,miss=0
 const point=(x,y)=>[cap(x,40,560),cap(y,54,318)]
 function verdict(){
  const dx=b[0]-a[0],dy=b[1]-a[1],len=hyp(dx,dy)
  if(len<72)return {short:true}
  const q=fields[level].map((team,i)=>team.map(([x,y])=>(dx*(y-a[1])-dy*(x-a[0]))/len*(i?1:-1))).flat()
  const touch=q.some(n=>abs(n)<(u.easy?19:26))
  const valid=!touch&&(min(...q)>0||max(...q)<0)
  let lo=-1e4,hi=1e4
  for(let [v,d,m,M] of [[a[0],dx,40,560],[a[1],dy,54,318]])if(abs(d)>.001){
   const p=(m-v)/d,q=(M-v)/d
   lo=max(lo,min(p,q));hi=min(hi,max(p,q))
  }
  const p=t=>[a[0]+dx*t,a[1]+dy*t]
  return {touch,valid,start:p(lo),end:p(hi)}
 }
 function move(x,y){if(a&&hold<=0&&miss<=0)b=point(x,y)}
 return {
  tap(x,y){if(hold>0)return;miss=0;a=b=point(x,y);u.sound(58)},move,
  up(x,y){
   if(!a||hold>0||miss>0)return
   move(x,y)
   const state=verdict()
   if(!state.valid){
    miss=.66
    u.no(x,y,state.short?'Drag a longer line across the meadow.':state.touch?'Too close. Leave room for every animal.':'Keep every lamb on one side and every wolf on the other.')
   }else{
    hold=.92
    if(level===3)u.win(300,180,'Both families can rest.')
    else u.yes(x,y,'Good fence. Everyone has a place to sleep.')
   }
  },
  draw(t,dt){
   if(hold>0&&(hold-=dt)<=0){level++;a=b=null;u.say('A new field needs a fence.')}
   if(miss>0&&(miss-=dt)<=0)a=b=null
   board(300,186,533,273,'#6eaa57','#553f42')
   for(let j=0;j<25;j++){
    const x=49+117*j%500,y=69+79*j%231
    rect(x,y,13,4,'#8bc467');rect(x+5,y-5,5,5,'#96ce65')
    if(j%4===0)blossom(x,y,.52,S)
   }
   for(let y of [53,319]){
    line(29,y,571,y,K,10);line(29,y-2,571,y-2,'#e3a369',6)
    for(let i=0;i<10;i++)board(34+59*i,y,10,19,'#cd824f')
   }
   sign('Field '+(level+1)+' / 4',300,26,139)
   fields[level].forEach((team,i)=>team.forEach(([x,y],n)=>{
    oval(x,y+19,24,7,'#28534794')
    if(!i){u.paint(x,y+sin(t*3+n)*2,65,t,level===3?-1:1);return}
    at(x,y+sin(t*3+n)*2,1,()=>{
     for(let s of [-1,1]){
      poly(K,s*21,-1,s*20,-25,s*4,-12);poly('#9395b3',s*18,-3,s*17,-19,s*8,-9)
     }
     oval(0,1,24,20,K);oval(0,0,21,18,'#7d799f')
     for(let s of [-1,1]){oval(s*10,8,11,10,'#d2d2db');dot(s*10,0,3,K)}
     dot(0,8,5,K);rect(-4,13,8,3,W)
    })
   }))
   if(a){
    const state=verdict(),p=state.start||a,q=state.end||b,col=state.valid?M:miss>0||state.touch?R:S
    line(...p,...q,K,13);line(...p,...q,col,7)
    const n=max(1,round(dist(...p,...q)/38))
    for(let i=0;i<=n;i++){
     const x=mix(p[0],q[0],i/n),y=mix(p[1],q[1],i/n)
     board(x,y,8,22,'#d68950',K,2);rect(x-4,y-10,8,5,W)
    }
    if(state.valid&&!hold)sign('Release!',300,337,126,M,K,19,29)
   }
  }
 }
})

// 184 · Dig a channel. Each grain can fall only into an empty cell below it.
wild({
 title:'A pocketful of sand',icon:'🪣',venue:39,
 art:'...bbbb..../..b....b.../.b......b../.b......b../.eieieiei../rrRRRRRRRrr/rrhhrrrrrrR/.rhhrwwrrR./.rhhrwrrrR./.rhhrrrrrR./..RrrrrrR../..RRRRRRR..',
 tags:'sand bucket sandcastle beach summer seaside shovels shore digging dune seashell vacation',
 clues:'sandcastle|sandcastles|sand bucket|sand pail|bucket and spade|sand in my shoes|digging in the sand|digging holes',
 example:'We were halfway home from the beach before I noticed the sand in my shoes. There was enough left in your bucket to build one last castle on the steps.',
 story:'A tiny pail is waiting under a very large dune.',
 ending:'Three little castles stand just above the tide.',
 goal:'Drag to dig a slope from the sand to the bucket. Catch 16 grains on each beach. Refill to retry.',
 demo:[[.43,184,77,294,231,.84],[1.29,294,231,317,287,.37],[2.6,384,103,329,222,.7]]
},u=>{
 const maps=[[13,28,[]],[39,22,[[36,11,9]]],[11,29,[[7,12,7],[28,15,11]]]]
 const w=54,h=29,size=9,x=i=>61.5+i*size,y=j=>44.5+j*size
 let level=0,terrain=[],sand=[],hold=0,clock=0,active=false,last=null,caught=0,spill=0,settled=28
 function reset(){
  const [start,goal,rocks]=maps[level]
  terrain=times(h,()=>times(w,()=>1))
  sand=[];active=false;last=null;clock=0;caught=spill=0;settled=28
  for(let j=0;j<6;j++)for(let i=start-4;i<=start+4;i++){
   terrain[j][i]=0
   if(abs(i-start)<4&&j>=1)sand.push({i,j})
  }
  for(let [a,b,r] of rocks)for(let j=b;j<b+2;j++)for(let i=a;i<a+r;i++)terrain[j][i]=2
 }
 reset()
 function dig(a,b){
  if(hold>0||!active)return
  const [p,q]=last||[a,b],n=max(1,Math.ceil(dist(a,b,p,q)/5))
  for(let k=1;k<=n;k++){
   const cx=(mix(p,a,k/n)-x(0))/size,cy=(mix(q,b,k/n)-y(0))/size
   for(let j=max(0,floor(cy)-3);j<=min(h-1,floor(cy)+3);j++)
    for(let i=max(0,floor(cx)-3);i<=min(w-1,floor(cx)+3);i++){
     if(terrain[j][i]===1&&dist(cx,cy,i,j)<(u.easy?3.2:2.68))terrain[j][i]=0
    }
  }
  last=[a,b];settled=0
 }
 function fall(){
  const goal=maps[level][1]
  const filled=new Set(sand.map(p=>p.j*w+p.i))
  sand.sort((a,b)=>b.j-a.j)
  let moved=0
  for(let p of sand){
   const i=p.i,j=p.j,dir=i<=goal?1:-1
   if(j===h-1){
    filled.delete(j*w+i);p.gone=true;moved++
    if(abs(i-goal)<=(u.easy?7:5)){
     caught++
     if(caught===16){
      hold=1.02;active=false
      if(level===2)u.win(x(goal),302,'Three pails of golden sand.')
      else u.yes(x(goal),295,'Bucket full! On to the next beach.')
      return
     }
     if(caught%3===1)u.sound(65+caught,.09)
    }else spill++
    continue
   }
   for(let d of [0,dir,-dir]){
    const a=i+d,k=(j+1)*w+a
    if(a<0||a>=w||terrain[j+1][a]||filled.has(k))continue
    filled.delete(j*w+i);p.i=a;p.j++;filled.add(k);moved++;break
   }
  }
  sand=sand.filter(p=>!p.gone)
  if(spill>19){u.no(x(goal),302,'Some spilled. Tap Refill and try a slope into the bucket.');reset();return}
  if(moved)settled=0
  else if(++settled===28)u.say('Dig under the stalled grains or tap Refill.')
 }
 return {
  tap(a,b){
   if(hold>0)return
   if(hit(a,b,479,20,129,47)){
    reset();u.sound(59);u.say('A fresh dune. Dig a smooth slope.');return
   }
   if(!hit(a,b,300,175,518,282))return u.no(a,b,'Drag through the dune to carve a channel.')
   active=true;last=null;u.sound(54,.09);dig(a,b)
  },move:dig,up(a,b){dig(a,b);last=null;active=false},
  draw(t,dt){
   if(hold>0&&(hold-=dt)<=0){level++;reset();u.say('Dig around the rocks.')}
   if(hold<=0&&dt>0){
    clock+=dt
    while(clock>=(u.easy?.076:.055)&&hold<=0){
     clock-=u.easy?.076:.055
     if(settled<28)fall()
    }
   }
   board(300,170.5,486,261,'#714049')
   for(let j=0;j<h;j++){
    const row=terrain[j]
    for(let i=0;i<w;){
     let k=i+1;while(k<w&&row[k]===row[i])k++
     const l=(k-i)*size
     if(row[i]===1){
      rect(x(i)-4.5,y(j)-4.5,l,9,['#ffde93','#f8c578','#efab69','#de945a'][floor(j/8)])
      for(let v=i;v<k;v++)if((v*7+j*13)%9===0)rect(x(v),y(j),5,3,(j+v)%2?'#ffefb1':'#cd8450')
     }
     if(row[i]===2){
      rect(x(i)-4.5,y(j)-4.5,l,10,K)
      rect(x(i)-2.5,y(j)-2.5,l-4,6,'#978899')
     }
     i=k
    }
   }
   // Fossils reveal layers of the dune and disappear wherever the finger digs.
   for(let [i,j] of [[5,8],[48,5],[26,10],[15,19],[41,22],[4,24],[34,25]]){
    if(terrain[j][i]!==1||terrain[j-1][i]!==1||terrain[j][i-1]!==1||terrain[j][i+1]!==1)continue
    const a=x(i),b=y(j)
    if(j%2){
     for(let k=0;k<5;k++){
      const h=k*tau/5+i
      poly('#c576425c',...pos(a,b,h-.75,6),...pos(a,b,h,14),...pos(a,b,h+.75,6))
     }
     dot(a,b,3,'#ffdb94')
    }else{
     for(let d=-2;d<=2;d++)line(a,b+6,a+d*5,b-8+d*d,'#c3694370',5)
     for(let d=-2;d<=2;d++)line(a,b+6,a+d*5,b-8+d*d,'#ffdc92',2)
    }
   }
   const goal=x(maps[level][1])
   for(let p of sand)if(!p.gone){
    rect(x(p.i)-4,y(p.j)-4,8,8,'#ffbb32',2);rect(x(p.i)-3,y(p.j)-3,4,3,W)
   }
   poly(K,goal-55,302,goal+55,302,goal+42,354,goal-42,354)
   poly(R,goal-50,303,goal+50,303,goal+39,350,goal-39,350)
   board(goal,308,112,8,'#ff8991')
   rect(goal-38,346-caught*1.9,76,caught*1.9,S,3)
   label(caught+' / 16',goal,331,W,19)
   sign('Beach '+(level+1)+' / 3',132,19,144,K,W,18,26)
   sign('Refill',479,19,118,W,K,19,28)
  }
 }
})

// 185 · Fly off on the tangent of a planet. Gravity catches the traveler at the next orbit.
wild({
 title:'Orbit to orbit',icon:'🪐',venue:16,group:1,
 art:'..........zz./....ffnn.zzz./...fnsnnzzFF./..Fnsnnzzfff./.FffffzzfffF./.FnfzzFFFffF./.FFzzfffnffF./.izzFFfnffF../izzCffffff.../iz..CFFFF..../zz...........',
 tags:'planet planetarium universe stars space travel orbit sky gravity night galaxy telescope',
 clues:'planetarium|planets|orbit|saturn|solar system|gravity|space travel|universe|space museum',
 example:'At the planetarium you leaned over and whispered that Saturn looked like a hula hoop. I still think of you every time someone points it out.',
 story:'One little star is hitching a ride through the solar system.',
 ending:'Five planets later, the little star is home in our window.',
 goal:'Hold to orbit. Release when the dotted path turns green. Fly to five planets.',
 demo:[[.44,304,180,304,180,1.28],[2.91,335,177,335,177,.5]]
},u=>{
 const route=[[96,186],[300,93],[502,252],[128,256],[478,94],[292,181]],ring=54,catchR=u.easy?77:56
 let level=0,angle=-3.13,held=false,flight=null,cool=0,dir=1,ready=false,charge=0,arrived=false
 function pathNow(){
  const p=route[level],dest=route[level+1],a=pos(...p,angle,ring),b=angle+dir*PI/2
  const [tx,ty]=dest,projection=(tx-a[0])*cos(b)+(ty-a[1])*sin(b)
  const hit=projection>0&&dist(tx,ty,...pos(...a,b,projection))<=catchR
  return {a,b,hit}
 }
 function planet([x,y],t,dest){
  const col=dest?S:M
  glow(x,y,66,dest?'#f0ab46':'#3addff')
  dot(x,y,35,K);dot(x,y,31,dest?'#b55a47':'#236995')
  dot(x-3,y-4,27,dest?'#f19953':'#55b6d2')
  oval(x-12,y-10,9,6,col)
  rect(x-4,y+10,19,6,col)
  if(dest){wreath(x,y,catchR,t,S,17);star(x,y,13,W)}
  else u.paint(x,y,84,t)
 }
 return {
  tap(){
   if(cool>0||flight)return
   held=true;charge=0;ready=false;u.sound(62)
  },
  up(){
   if(!held||flight||cool>0)return
   held=false
   if(charge<.22){u.no(...pathNow().a,'Hold a little longer to start orbiting.');return}
   flight={...pathNow(),s:0};u.sound(76,.16)
  },
  draw(t,dt){
   const home=route[level],dest=route[level+1]
   if(cool>0)cool-=dt
   rect(0,0,600,360,'#120e38ac')
   flecks(t,66)
   if(held){
    charge+=dt
    angle+=dir*dt*(u.easy?.78:1.18)
    const good=charge>=.22&&pathNow().hit
    if(!ready&&good)u.sound(80,.13)
    ready=good
   }
   const {a,b}=pathNow(),hit=held&&ready
   for(let j=0;j<42;j++)dot(...pos(...home,j*tau/42,ring),2,'#90dbf3')
   planet(home,t,false);planet(dest,t,true)
   let [x,y]=a
   if(arrived){[x,y]=dest}
   else if(flight){
    const q=flight
    q.s+=dt*389
    ;[x,y]=pos(...q.a,q.b,q.s)
    for(let k=1;k<8;k++)dot(...pos(x,y,q.b,-k*8),8-k,k%2?S:W)
    if(dist(x,y,...dest)<=catchR+1){
     flight=null;cool=.35
     if(level===4){arrived=true;u.win(...dest,'A full tour of the sky.')}
     else{
      level++;angle=Math.atan2(y-dest[1],x-dest[0]);dir=-dir;ready=false
      u.yes(...dest,'Captured! Hold to orbit the new planet.')
     }
    }else if(x<0||x>600||y<0||y>360){
     flight=null;cool=.42;angle-=dir*1.03;ready=false
     u.no(x,y,'Missed it. Wait for the green trail.')
    }
   }else{
    for(let j=0;j<39;j++)dot(...pos(x,y,b,17+j*15),hit?4.2:2.6,hit?M:W)
    poly(hit?M:W,...pos(x,y,b,33),...pos(x,y,b+.48,17),...pos(x,y,b-.48,17))
   }
   glow(x,y,41);star(x,y,16,S);star(x,y,10,W)
   sign((arrived?5:level)+' / 5',73,28,93)
   if(!flight&&!arrived)sign(held?(hit?'Release!':'Keep holding'):'Hold to orbit',300,328,176,held&&hit?M:K,held&&hit?K:W,19)
  }
 }
})
})();

;(()=>{
// Little rituals • one set of hand-lettered badges and twenty self-contained stops.
const {PI,sin,cos,min,max,abs,hypot,round,floor,atan2}=Math,TAU=PI*2
const ink='#281b3b',plum='#583052',auburn='#914755',wood='#c67859',honey='#ffb154',gold='#ffdc6d',milk='#fff8df',paper='#ffe2ae',pink='#ff91a0',rose='#f05265',aqua='#80efcf',lagoon='#23777c',sky='#8ee1fa',iris='#c9afff',night='#39365f'
const pastels=[pink,gold,aqua,sky,iris,'#ffa77c'],deep=['#bc3f66','#ad6326','#138779','#3775ad','#7958aa','#cb5834']
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),clamp=(i,a,b)=>max(a,min(b,i)),hit=(x,y,u,v,w,h=w)=>abs(x-u)<=w/2&&abs(y-v)<=h/2
const R=(x,y,w,h,c,r=0)=>rect(round(x),round(y),round(w),round(h),c,r)
const badge=(x,y,w,h,color=ink)=>{
 R(x-w/2-3,y-h/2-3,w+6,h+8,ink,12)
 R(x-w/2,y-h/2,w,h,color,9)
 R(x-w/2+7,y-h/2,w-14,3,'#fffde835')
}
function card(x,y,w,h,col=plum){
 R(x-w/2-7,y-h/2-6,w+14,h+18,ink,15)
 R(x-w/2-4,y-h/2-3,w+8,h+12,auburn,11)
 R(x-w/2-4,y-h/2-4,w+8,h+8,honey,12)
 R(x-w/2,y-h/2,w,h,col,8)
 for(let a of [-1,1])for(let b of [-1,1]){
  R(x+a*(w/2-8)-2,y+b*(h/2-8)-2,5,5,wood);R(x+a*(w/2-8)-2,y+b*(h/2-8)-2,3,3,milk)
 }
}
function button(x,y,w,h,label,col=paper,size=21){
 badge(x,y+2,w,h,auburn)
 R(x-w/2,y-h/2-1,w,h-5,col,10)
 R(x-w/2+8,y-h/2+1,w-16,4,'#fff9dfaf');R(x-w/2+4,y-h/2+9,3,h-23,'#fffffe76')
 if(label)text(label,x,y-2,size,ink)
}
function tag(label,x=300,y=32,w=270,size=20,col=milk){
 badge(x,y,w,38,plum);text(label,x,y+1,size,col)
}
function gem(x,y,r,color,shadow=auburn){
 dot(x,y+3,r+3,ink);dot(x,y,r+2,ink);dot(x,y,r,shadow);dot(x,y-2,r-2,color)
 R(x-r*.6,y-r*.62,r*.63,3,'#fffbe9d9');R(x-r*.68,y-r*.41,3,r*.3,'#fffbe988')
}
function dots(n,k,x,y,p=22,r=6){
 times(n,i=>{let u=x+p*(i-(n-1)/2);dot(u,y,r+3,ink);dot(u,y,r,i<k?aqua:'#71567b');if(i<k)R(u-2,y-r+1,4,3,milk)})
}
function check(x,y,s=1,col=ink){
 at(x,y,s,()=>times(9,i=>R(-15+i*3,5-abs(i-3)*3,5,5,col)))
}
function arrow(x,y,dir,col=ink,s=1){
 at(x,y,s,()=>{R(-14,-3,25,7,col);times(5,i=>{for(let j of [-1,1])R(10-3*i,j*3*i-3,6,6,col)})},dir*PI/2)
}
function bunting(t,y=0){
 let px=-4,py=y
 times(18,i=>{let x=38*i-4,v=y+15*abs(sin(i*PI/8))+sin(t*2+i)*2
  line(px,py,x,v,ink,4);line(px,py-1,x,v-1,paper,2)
  let a=(x+px)/2,b=(v+py)/2
  for(let j=0;j<6;j++)R(a-12+2*j+sin(i+3*t)*j*.55,b+4*j,24-4*j,4,j===0?milk:pastels[i%6])
  px=x;py=v
 })
}
function floorboards(y=280){
 R(0,y,600,360-y,auburn);R(0,y,600,5,ink);R(0,y+5,600,3,honey)
 for(let j=0;j<(360-y)/20;j++){
  R(0,y+9+j*20,600,17,j%2?wood:'#ac5b4f')
  times(8,i=>{let x=(i*103+j*79)%600;R(x,y+13+j*20,13+((i+4*j)*9)%29,2,'#ffda9066');if(i%3===0)R(x+60,y+9+j*20,3,17,plum)})
 }
}
function pair(x,y,gap,s,t,dance=false){
 for(let sign of [-1,1]){
  let v=sin(t*4+sign*1.5),u=x+gap*sign
  oval(u,y,26*s,6*s,'#42173777')
  pilot(u,y-(dance?10:3)*max(0,v),s,dance?'cheer':'idle',-sign,sign===1)
 }
}
// Hand-pixelled foreground props. Cache horizontal runs, paint with the game's own palette.
function embroidery(pattern){
 const rows=fineGrid(pattern.split('/'),'stitch/'+pattern),width=max(...rows.map(r=>r.length)),runs=[]
 rows.forEach((r,j)=>{
  for(let i=0,u;i<r.length;i=u){
   u=i+1;while(u<r.length&&r[u]===r[i])u++
   if(r[i]!=='.')runs.push([i,j,u-i,r[i]])
  }
 })
 return (x,y,s=2)=>{
  const h=rows.length
  paperCuts('stitch/'+pattern,x,y,s*.25,width,h,width/2,h/2,(b)=>{
   for(let [i,j,n,k] of runs)b(i-width/2,j-h/2,n,1,charmInks[k]||ink)
  })
 }
}
const mirrorBall=embroidery('......kk......./.....kyyk....../....kkkkkk...../...ksswjssjk.../..kwsjnswjnFk../.kssnwnjjwBFk./.knnsjnwssFFk./kwwjssjnjnnFFBk/knswjnnjwnnFBFk/kjjnsjsnjFjFBBk/.kFsjnjFFBFjk../.kjFnjFjFBBFk../..kBFnFjBBBk.../...kBFBFBkk..../....kkkkkk.....')
const gramophone=embroidery('...........kkkk../.........kkyyyyk./.......kkyzowwzyk/.....kkzoobcwyoyk/....kyoobbbczoozk/...kyzbbblbczooyk/..kyokkbklbczzzk./..kzk..kkbbczzk../..kzk....kkzyk.../..kzk......kk..../..kzk............/.kkkkkkkkkkkkkk../kbbbkkjjjkkbbbbk./kzzzzzzzzzzzzzzk./kccyyyyyyyyyycck./kbbcMMMMMMMMcbbk./kbbcmttmmttmcbbk./kbbcmMMMMMMMcbbk./.kkkcccccccckkk../.kk.kkkkkkkk.kk..')
const holly=embroidery('....G......G.../.g..gg....gG.../.gg.gGG..qg.Gg./..GggGG.GGggg../..GggGGGGggG.../.GGGGGhrrGGGGG./...GGrhRRGG..../..GGrhRRrhrG.../.GG.GrRRrRRGG../........RRG.G..')
const pumpkin=embroidery('.......kggk....../......kGGk......./....kkkGk.kkk..../..kkzzzkkyzookk../.kyzzzzzozzoocck./kzyzkzzzozzkzoock/koykkkzzzzkkkzock/kozyyyzzkzzyyzoak/koyzzzzzozzzzoock/kookoookkkzookcck/.kookkkzzkkkocck./..kccccooooccck../...kkkkkkkkkkk...')
function confetti(t,n,x,y,w,h){
 times(n,i=>{
  let z=(t*(.26+i%5*.023)+i*.3183)%1,u=x+(i*79)%w+6*sin(z*6+i),v=y+z*h
  R(u,v,2+5*abs(sin(i+t*6)),i%2?7:4,pastels[i%6])
 })
}
function curtain(side,t,y=4){
 for(let j=0;j<6;j++){
  let h=68-j*6+3*sin(t*1.5+j*.38),x=side<0?j*14:580-j*14
  R(x,y-6,21,h,ink,7);R(x+2,y-6,16,h-3,'#a82951',7)
  R(x+3,y-6,5,h-10,'#ee5162',4);R(x+1,y+h-12,18,4,honey)
  R(x+4,y+h-12,8,2,milk)
 }
}
function chapter(meta,init){
 const id=games.length
 registerNew({...meta,art:meta.art.split('/'),build(api){
  let message='',last='',warn=0,done=false,bubbles=[],time=0
  const say=s=>{if(!warn)message=s}
  const good=(x,y,n=72,col=aqua)=>{warn=0;api.tone(n,.29,0);api.fx(x,y,col);bubbles.push({x,y,col,a:0})}
  const miss=(x,y,s)=>{if(warn<.53){api.tone(45,.15,0);bubbles.push({x:clamp(x,21,579),y:clamp(y,21,339),col:pink,a:0,no:1})}message=s;warn=1.03}
  const win=(x=300,y=180)=>{if(!done){done=true;api.fx(x,y,gold);api.win()}}
  const action=init({say,good,miss,win,easy:api.easy,note:api.tone,mark:(x,y,z,t=0)=>pixelCharm(badgeSymbol(id),x,y,z,t)})
  return {tap(x,y){if(!done)action.tap?.(x,y)},move(x,y){if(!done)action.move?.(x,y)},up(x,y){if(!done)action.up?.(x,y)},draw(t,dt){
   time+=dt;warn=max(0,warn-dt)
   if(!done)action.draw(time,dt)
   if(message!==last){api.say(message);last=message}
   bubbles=bubbles.filter(p=>{
    p.a+=dt*2.7
    if(p.a>=1)return false
    if(p.no){
     const x=p.x+4*sin(21*p.a),y=p.y-p.a*15
     dot(x,y,14,ink)
     for(let sign of [-1,1])times(5,i=>R(x-8+i*3,y+sign*(i-2)*3-2,5,5,pink))
    }else times(6,i=>{let a=TAU*i/6+p.a,r=15+31*p.a;star(p.x+r*cos(a),p.y+r*sin(a),6*(1-p.a),i%2?milk:p.col)})
    return true
   })
  }}
 }})
}
// 186. Movements are recognized anywhere on the parquet. A missed beat waits for the dancer.
chapter({timed:false,title:'Dancing in socks',group:3,venue:33,icon:'🩰',
 art:'..r.....r.../.p.p...p.p../r...p.r...p./.p.r...p.r../..p.....p.../.p.r...r.p../r...p.p...r./PpppP.PpppP./PuuuP.PuuuP./PrrrP.PrrrP./.rPr...rPr../.RPR...RPR..',
 tags:'dance danced dancing ballroom waltz prom recital ballet dancing in socks kitchen lesson homecoming',
 clues:'dancing in socks|our first dance|dance floor|slow dance|prom night|prom|at prom|danced|dancing|dance|slow dancing|ballet|homecoming dance|dancing in the kitchen',
 example:'Our first dance was in the kitchen, both of us in socks. You pushed the table against the fridge and announced we had room for exactly three steps.',
 story:'The kitchen tiles will do nicely for a ballroom.',ending:'One last spin and we’re back in front of the fridge.',
 goal:'Swipe anywhere in the direction of the gold arrow. Dance three rows together.',
 demo:[[.6,220,180,361,180,.3],[1.43,311,210,311,117,.3],[2.28,333,188,207,188,.3]]},
 ({say,good,miss,win,note,easy})=>{
 const bars=[[0,3,2,1],[2,2,1,0,3],[3,0,1,2,2,0]],melody=[60,64,67,72,69,67,64,62,67,65,69,72,76,74,72]
 let row=0,k=0,n=0,hold=null,beat=0,motion=-1,off=0
 function drag(x,y){
  if(!hold)return
  let [u,v]=hold,a=x-u,b=y-v
  if(hypot(a,b)<(easy?19:30))return
  hold=null
  let dir=abs(a)>abs(b)?a>0?0:2:b>0?1:3
  if(dir!==bars[row][k])return miss(x,y,'Follow the gold arrow · '+['right','down','left','up'][bars[row][k]])
  motion=dir;beat=.5;good(300+(k-(bars[row].length-1)/2)*76,72,melody[n++],gold)
  off=clamp(off+(dir===0?33:dir===2?-33:0),-78,78)
  if(++k===bars[row].length){
   if(row===2){win(300,175);return}
   row++;k=0;note(79,.35,.14)
  }
 }
 return {tap(x,y){hold=[x,y]},move:drag,up(x,y){drag(x,y);hold=null},draw(t,d){
  beat=max(0,beat-d)
  for(let a of [-1,1]){
   let x=300+a*260,y=58+5*sin(t*2+a)
   let u=x-a*151+sin(t*1.8+a)*49
   poly('#ffe6983a',x-12,y,x+12,y,u+57,225,u-60,225)
   R(x-2,0,4,y-17,ink);glow(x,y,54,'#fff789');mirrorBall(x,y,4)
   star(x+11*sin(t*4+a),y-5,8+3*sin(t*5),milk)
  }
  R(0,215,600,145,ink)
  let py=220
  for(let j=0;j<5;j++){
   let w=52+j*9,h=18+5*j
   for(let i=-6;i<7;i++){
    let x=300+(i-.5)*w,bright=abs(i-motion*2)<1.5&&beat>.12
    R(x,py,w-3,h-3,bright?(i%2?aqua:pink):(i+j)%2?'#9a535c':'#d98b69',4)
    R(x+5,py+2,w-13,3,'#fff2b54c')
   }
   py+=h
  }
  times(4,i=>{let u=73+450*(i%2),q=(t*.57+i*.24)%1
   pixelCharm('♫',u+18*sin(q*7+i),207-76*q,24+14*q,t)
  })
  let f=sin(beat*TAU),u=300+off,v=264-f*(motion===3?40:motion===1?-20:10)
  glow(u,v-49,118,'#ffb244')
  for(let a of [-1,1]){
   let x=u+a*(55-10*f),y=v-5*max(0,sin(t*4+a))
   oval(x,263,43,11,'#251d436f')
   let turn=motion===3&&f>.55
   pilot(x,y,1.95,beat>0?(motion<2?'cheer':'run'):'idle',turn?a:-a,a===1)
   if(f>0)times(3,i=>star(x+a*(42+i*12),y-12+6*i+sin(i+t*8)*9,5*f,gold))
  }
  heart(u,v-99-4*sin(4*t),4.2,pink)
  for(let a of [-1,1]){let p=300+a*221;oval(p,247,37,9,'#45234299');pet(p,247-5*abs(sin(t*4)),1.24,-a)}
  let rowData=bars[row]
  rowData.forEach((dir,i)=>{let x=300+(i-(rowData.length-1)/2)*76,y=72-(k===i?4*abs(sin(t*4)):0);gem(x,y,30,i===k?gold:i<k?aqua:paper)
   if(i<k)check(x,y);else arrow(x,y,dir,ink,i===k?1.22:.95)})
  tag('Dance '+(row+1)+' of 3',300,321,170)
  say(n+' / 15 steps  ·  Swipe '+['right','down','left','up'][rowData[k]??0])
 }}
})
// 187. Sing the contour. The score rolls continuously and missed syllables loop around.
chapter({title:'The high note',group:3,venue:55,icon:'🎤',
 art:'.......kkk.../......kwssk../.....kwsjjsk./.....ksjBjsj./.....kjsjBsj./.....kBBBjjk./....kkwBBBk../...kBjkkkk.../..kBjBk....../.kBjBk......./ksjBk......../kBBk........./.kk..........',
 tags:'karaoke singing sang sing singer microphone chorus duet vocal belting lyrics concert high note song',
 clues:'karaoke|high note|sang along|sang together|singing along|duet|microphone|sang karaoke|to karaoke|karaoke night|at karaoke|karaoke bar|singing in the car',
 example:'I lost my nerve halfway through karaoke. You reached over with your plastic spoon for a microphone and took the high note with me.',
 story:'Our duet has one part left to sing.',ending:'The booth next door joins in for the final note.',
 goal:'Touch and slide up or down to sing. Meet 16 notes at the gold line. Missed notes come back.',
 demo:[[.45,100,180,112,180,.92],[1.46,112,176,115,124,.6],[2.15,117,125,117,90,.68]]},
 ({say,good,miss,win,easy,mark})=>{
 const levels=[0,1,2,1,-1,-2,0,1,-1,0,2,1,0,-1,1,2],notes=[57,60,62,64,67]
 let run=false,p=0,i=0,score=0,y=180,prev=0
 const py=j=>180-44*levels[j],aim=(x,v)=>{run=true;y=clamp(v,76,284)}
 return {tap:aim,move:aim,draw(t,d){
  let speed=easy?.99:1.32
  if(run)p+=d*speed
  const range=easy?39:29
  if(p>=i+1){
   if(abs(y-py(i))<=range){good(117,py(i),notes[2+levels[i%16]]);if(++score===16)win(117,y)}
   else{levels.push(levels[i]);miss(117,py(i),py(i)<y?'Slide a little higher':'Slide a little lower')}
   prev=py(i);i++
   if(i>=32){levels.splice(0,i);p-=i;i=0}
  }
  for(let side of [-1,1])curtain(side,t)
  card(310,184,536,242,'#282345ee')
  for(let j=0;j<9;j++){
   let x=465+j*10,v=6+12*abs(sin(t*2+j))+(run?15:0)*abs(cos(t*5+j))
   R(x,292-v,6,v,'#5d528f')
   R(x,292-v,6,3,run?pastels[j%6]:iris)
  }
  times(5,j=>R(55,92+j*44,509,2,'#a296c958'))
  let anchor=117-93*(p-i),v=prev||180
  times(min(7,levels.length-i),j=>{let x=anchor+j*93,u=py(i+j)
   times(14,k=>{let X=x+k*93/14;if(X>49&&X<568)R(X,v+(u-v)*k/14,5,4,'#ddb5f2')})
   if(x+93<=557){
    let a=x+93
    dot(a,u,14,ink);dot(a,u,11,pastels[2+levels[i+j]]);R(a+6,u-29,5,30,milk);R(a+7,u-29,12,5,milk)
   }
   v=u
  })
  R(115,69,4,228,gold);R(109,y-range,16,2,milk);R(109,y+range,16,2,milk)
  glow(117,y,42,'#ffa961');gem(117,y,26,gold);mark(117,y,40,t)
  pilot(53,y+32,1.34,run?'cheer':'idle')
  if(!run){arrow(54,115,3,milk);arrow(54,236,1,milk)}
  else for(let i=0;i<3;i++){let a=t*2+i
   star(82+9*sin(a),y+34*cos(a),5,score%2?gold:aqua)
  }
  tag('Sing along',300,31,174);dots(16,score,300,332,23,6)
  say(score+' / 16  ·  '+(!run?'Touch to sing':abs(y-py(i))<=range?'Hold this note':py(i)<y?'Slide up':'Slide down'))
 }}
})
// 188. A compact sequencer. Read the score and punch it into a music box.
chapter({timed:false,title:'Wind it up',group:3,venue:61,icon:'🎼',
 art:'......y....../.....ywz...../.....yz....../....yz..k..../....zy.ym.../..yyyyyym.../.zy..yy.m.../.y...yy.m.../.zy..yzmm.../..zyyykMM.../.....z....../...y.y....../...zyz......',
 tags:'music box wind song sheet music composing melody winding lullaby grandmother nursery tune bedtime',
 clues:'music box|sheet music|wound it|lullaby|composed a song|wrote a melody|wind it up',
 example:'Grandma’s music box only had half a lullaby left in it. You wrote a melody for the missing half on the back of the electricity bill.',
 story:'Grandma’s music box has lost two lines of its lullaby.',ending:'The tiny brass dancer remembers her steps.',
 goal:'Tap one hole per column to copy each tune. In the second tune, read from right to left. Press Play.',
 demo:[[.63,99,235],[1.27,166,184],[1.96,233,133],[2.7,300,82]]},
 ({say,good,miss,win,note,easy,mark})=>{
 let row=0,pins=times(6,()=>-1),play=0,atNote=-1,matched=false,show=false
 const seq=[[3,2,1,0,1,2],[2,3,1,2,0,1]],X=i=>99+i*67,Y=j=>82+j*51,keys=[72,69,67,64],proper=i=>seq[row][row?5-i:i]
 return {tap(x,y){
  if(play>0)return
  let i=round((x-99)/67),j=round((y-82)/51)
  if(hit(x,y,515,246,117,68)){
   if(pins.includes(-1))return miss(x,y,'Punch one hole in every column first')
   play=.001;atNote=-1;matched=pins.every((v,k)=>v===proper(k));return
  }
  if(i<0||i>5||j<0||j>3||abs(Y(j)-y)>27)return
  pins[i]=j;note(keys[j],.32,0)
 },draw(t,d){
  if(play&&d){
   play+=d
   let idx=floor(play/.29)
   if(idx<6&&idx!==atNote){atNote=idx;note(keys[pins[idx]],.5,0)}
   if(idx>=6){
    play=0;atNote=-1
    if(matched){
     good(509,121,76,gold);if(row===1)win()
     else {row=1;show=false;pins.fill(-1)}
    }else{show=true;miss(516,246,'Check the pink columns, then play again')}
   }
  }
  card(269,160,409,225,auburn)
  times(6,i=>{
   let x=X(i),ok=pins[i]===proper(i)
   R(x-31,54,62,210,atNote===i?gold:show&&!ok?pink:paper,5)
   times(4,j=>{let y=Y(j);dot(x,y,14,wood);dot(x,y-2,12,ink)
    if(pins[i]===j)gem(x,y,18,pastels[j])
    else if((easy||show)&&j===proper(i))star(x,y,8,aqua)
    else text(j+1,x,y-1,19,milk)
   })
  })
  card(268,311,407,53,night)
  seq[row].forEach((v,i)=>{gem(X(i),310,20,pastels[v]);text(v+1,X(i),309,22,ink)})
  tag(row?'Read right to left':'Read left to right',267,23,249,19)
  arrow(row?110:423,24,row?2:0,milk)
  card(523,112,89,131,plum)
  gramophone(522,91+(play?3*sin(t*14):0),4)
  if(play){pixelCharm('♫',544+11*sin(t*5),45-16*sin(t*3),25,t);glow(544,56,37,'#ffdc53')}
  dots(2,row,523,151,25)
  for(let side of [0,1]){
   let x=63+410*side
   times(6,j=>{let y=78+j*33
    R(x-7,y-6,14,12,ink,4);R(x-5,y-3,10,6,wood);R(x-5,y-3,9,3,paper)
   })
  }
  let a=play?play*8:0;R(517,174,13,40,ink);R(520,174,7,40,honey)
  line(523,195,523+25*cos(a),195+13*sin(a),wood,9)
  gem(523+25*cos(a),195+13*sin(a),8,gold)
  button(524,245,90,62,play?'♪':'Play',play?aqua:gold,24)
  say('Tune '+(row+1)+' of 2  ·  '+(play?'Listen to your melody':row?'Play the bottom row backwards':'Copy the numbers along the bottom'))
 }}
})
// 189. Sustain a singer through each individual phrase and release in the breathing space.
chapter({title:'Back row choir',group:3,venue:7,icon:'🐥',
 art:'......zz.y...../......yzyy...../....wwyyyyz..../...wyyyyyyyz.../..wwyyyyyyyyz../..wykyyyyykyz../..yykyyyyykyz../..ypiyoooyipz../..yyyorrroyyz../...yyyyyyyyz.../.ozyyzwwwwyzzo./.yyyzwwwwwiyyz./..yzwwwwwwizz../...zyiiiiyzz.../....oo...oo..../...ooo...ooo...',
 tags:'choir rehearsal caroling recital singing concert voices harmony choir practice chorus choir singers',
 clues:'choir|caroling|singing harmony|voice lessons|choir practice|sang harmonies|choir rehearsal|in the choir|choir concert|sang in choir',
 example:'At choir practice you made me laugh ten seconds before my solo. I had to sing the first few words straight into my scarf.',
 story:'Three ducklings have their very first solo tonight.',ending:'Their mother asks for an encore from the back row.',
 goal:'Hold the glowing duckling to sing. Release in the green band. Finish eight solos.',
 demo:[[.48,143,182,143,182,.92],[1.88,457,182,457,182,1.18]]},
 ({say,good,miss,win,easy,note,mark})=>{
 let k=0,on=false,age=0,again=0,beat=0
 const order=[0,2,1,0,1,2,1,0],lengths=[.9,1.16,.71,1.33,.93,.71,1.29,1.1],xOf=i=>143+i*157,limit=()=>lengths[k]||1,extra=easy?.34:.21
 return {tap(x,y){
  if(again||on)return
  if(!hit(x,y,xOf(order[k]),188,139,167))return miss(x,y,'The duckling in the spotlight sings next')
  on=true;beat=-1
 },up(){
  if(!on)return
  const x=xOf(order[k])
  if(abs(age-limit())<=extra){good(x,187,76,gold);if(++k===8)win(x,155)}
  else miss(x,145,'A little longer · wait for green')
  age=0;on=false;again=.21
 },draw(t,d){
  again=max(0,again-d)
  if(on&&d){
   age+=d
   if(floor(age/.26)!==beat){beat=floor(age/.26);note([62,66,69][order[k]]+(beat%3===2?5:0),.42,0)}
   if(age>limit()+extra){miss(xOf(order[k]),160,'Time to breathe · release sooner');on=false;age=0;again=.29}
  }
  floorboards(237)
  for(let side of [-1,1]){
   curtain(side,t)
   let x=side<0?47:553
   R(x-4,188,8,52,ink);R(x-18,236,36,5,ink)
   badge(x,180,64,47,night)
   times(4,j=>R(x-22,166+j*9,45,2,iris))
   pixelCharm('♫',x,178,34,t)
  }
  let lead=order[k]??1
  poly('#ffea9266',xOf(lead)-15,0,xOf(lead)+15,0,xOf(lead)+92,245,xOf(lead)-92,245)
  times(3,i=>{
   let x=xOf(i),l=i===lead,b=l&&on?11*abs(sin(11*t)):3*sin(i+4*t)
   oval(x,245,64,14,l?gold:'#512846');oval(x,245,48,10,l?milk:wood)
   if(l)glow(x,186,81,'#ffdc75')
   mark(x,182-b,l?160:132,t)
   R(x-33,202-b,66,12,deep[i],4);R(x-30,201-b,60,7,pastels[i],3);R(x+20,207-b,11,17,deep[i])
   if(l&&on){
    oval(x,180-b,14,8+3*sin(t*14),ink);oval(x,185-b,11,4,pink)
    times(3,j=>{let k=(j/3+t)%1;pixelCharm('♫',x+44+sin(5*k)*15,168-77*k,24+k*9,t)})
   }
  })
  dots(8,k,300,36,38,9)
  card(300,301,490,54,night)
  const xx=v=>71+v*265
  R(71,293,458,14,auburn,5);R(xx(limit()-extra),282,530*extra,36,aqua,5)
  times(12,i=>R(72+41*i,295,2,10,ink));gem(xx(age),300,15,gold)
  say(k+' / 8  ·  '+(!on?'Hold the duckling in the light':age>=limit()-extra?'Release now':'Keep singing'))
 }}
})
// 190. International Morse code for the messages US and OK, with a visual duration scale.
chapter({title:'Knocks through the wall',group:6,venue:19,icon:'📟',
 art:'..z......z../.ayy....yya./.byz....zyb./.kkkkkkkkkk./.CjjjjjjjjC./.CktmmtmmkC./.CkMmMMmMkC./.CkkkkkkkkC./.CwzwzwzzwC./.CkkkkkkkkC./.BBBBBBBBBB./..CCCCCCCC..',
 tags:'secret code morse tapping knocks wall messages siblings childhood sleepover bedroom bunk beds signal',
 clues:'morse code|secret code|knocked on the wall|knocks through|tapped on the wall|bunk beds',
 example:'We invented a secret code for knocking between our bunk beds. My mother thought the radiator was acting up until she heard it say goodnight twice.',
 story:'A friend upstairs has a secret message for us.',ending:'Two knocks come back through the ceiling.',
 goal:'Send US, then OK. Tap for a dot. For a dash, hold until the needle reaches Dash, then release.',
 demo:[[.54,281,251],[1.14,281,251],[1.72,304,232,304,237,.94]]},
 ({say,good,miss,win,note,easy,mark})=>{
 const sequence='..-...----.-',cut=easy?.48:.4
 let k=0,down=false,len=0,sounded=0,echo=0
 return {tap(){
  if(echo)return
  down=true;len=0;sounded=0;note(67,.17,0)
 },up(){
  if(!down)return
  down=false
  if((len>=cut)===(sequence[k]==='-')){
   good(124+(k%3)*68+(k%6>=3?218:0),82,69,gold);k++
   if(k===12)win()
   else if(k%3===0){echo=.78;note(76,.1,.13);note(76,.1,.28);note(76,.3,.43)}
  }else miss(300,235,len>=cut?'Just a quick tap for this dot':'Hold longer to send a dash')
  len=0
 },draw(t,d){
  echo=max(0,echo-d)
  if(down&&d){len+=d;if(len>=cut&&!sounded){sounded=1;note(72,.37,0)}}
  floorboards(267)
  for(let j=0;j<2;j++){
   let x=192+j*218;card(x,69,196,90,night)
   text('USOK'[j+(k>=6?2:0)],x,48,25,milk)
   times(3,i=>{let n=j*3+i+(k>=6?6:0),u=x+(i-1)*68,col=k===n?gold:k>n?aqua:milk
    if(k===n)glow(u,84,30,'#ff9972')
    if(sequence[n]==='-')R(u-21,78,42,12,col,6);else dot(u,84,11,col)
    if(k===n)R(u-15,102,30,3,gold)
   })
  }
  card(299,174,340,57,plum)
  R(141,157,111,34,sky,6);R(254,157,203,34,aqua,6)
  text('Dot',194,174,21,ink);text('Dash',355,174,21,ink)
  let x=141+min(310,len/cut*113)
  poly(gold,x-10,144,x+10,144,x,160);R(x-2,146,4,52,gold)
  for(let j=0;j<42;j++){
   let u=355+j*3.2,v=274+49*sin(j*PI/41)+3*cos(j*.34)
   R(u,v,7,7,ink);R(u+1,v+1,4,3,echo||down?gold:wood)
  }
  pilot(71,305,1.71,echo?'cheer':'idle');mark(521,267,85,t)
  if(down||echo)for(let radius of [14,23,32])for(let j=-4;j<=4;j++){
   let a=j*.25
   R(523+radius*sin(a),219-radius*cos(a),4,4,milk)
  }
  card(299,302,304,42,wood)
  R(353,255,36,35,ink);R(359,255,24,35,gold);R(207,260,24,31,ink);R(212,260,14,31,honey)
  at(371,264,1,()=>{
   R(-160,-8,188,18,ink,8);R(-154,-5,178,9,paper,5)
   R(-162,-22,42,16,ink,5);R(-177,-43,72,28,ink,9);R(-173,-40,64,18,rose,8);R(-166,-38,42,4,pink)
  },down?.015:.21)
  gem(371,264,12,gold)
  if(down||echo>0)glow(521,249,57,'#ffdc48')
  if(echo>0)times(3,i=>{let y=199-48*(1-echo)-21*i;star(511+20*sin(i+t*9),y,9,gold)})
  dots(12,k,300,304,21,5)
  say(k+' / 12  ·  '+(echo?'An answer!':sequence[k]==='-'?'Hold to reach Dash, then release':'Tap once for a dot'))
 }}
})

// 191. Weave in the fresh flower on the card. Arcs really cross as the two cords trade places.
chapter({timed:false,title:'A ribbon for the bouquet',group:6,venue:47,icon:'💐',
 art:'...p.....w..../..pyp...wyw.../...P..yy.ii.g./g....y*zo..G../.G.rr.yy.pPp../..rwyrG.pwyp../...hrgG..pP.../.G..GGg.GG..g./..G..GGGG.gG../...G.GgGGG..../..PpphhppP..../..pPPhrPPp..../...r.GGG.r..../..R..GAG..R...',
 tags:'wedding flower girl bridesmaid bouquet aisle braid ribbon bride flowers marriage bridesmaids weddings',
 clues:'wedding bouquet|flower girl|wedding day|down the aisle|bridesmaid|our wedding|braided ribbons',
 example:'On your wedding day I carried a spare pair of shoes and the wedding bouquet all the way down the aisle. You made me promise to save a piece of the blue ribbon.',
 story:'The flower girl is one ribbon short of a wedding bouquet.',ending:'The bride ties the last loop around your wrist.',
 goal:'Drag the matching outside flower to the middle ring. Follow the card to braid all 12 stitches.',
 demo:[[.48,108,288,228,288,.57],[1.5,348,288,228,288,.57],[2.52,348,288,228,288,.57]]},
 ({say,good,miss,win,easy,mark})=>{
 let strands=[0,1,2],past=[],k=0,twist=0,last=0,hand=null
 const moves=[0,2,2,0,2,0,0,2,0,2,2,0],a=strands.slice()
 const targets=moves.map(i=>{[a[i],a[1]]=[a[1],a[i]];return a[1]})
 function bloom(x,y,i,z,t){
  let r=z*.32
  times([5,6,4][i],j=>{let a=j*TAU/[5,6,4][i]+t*.4
   let u=x+cos(a)*r,v=y+sin(a)*r
   dot(u,v,r*.75+2,ink);dot(u,v,r*.75,pastels[i]);dot(u,v,r*.49,deep[i])})
  dot(x,y,r*.71,ink);dot(x,y,r*.56,milk)
  if(i===0)heart(x,y,r*.1,rose)
  if(i===1)star(x,y,r*.42,wood)
  if(i===2)dot(x,y,r*.32,lagoon)
 }
 function middle(x,y){return hit(x,y,228,286,easy?131:107,easy?136:114)}
 return {tap(x,y){
  if(twist>.1)return
  let i=x<228?0:2
  if(!hit(x,y,108+120*i,288,121,108))return miss(x,y,'Start at one of the two outside flowers')
  hand={i,x,y,from:x}
 },move(x,y){
  if(!hand)return
  hand.x=clamp(x,35,418);hand.y=clamp(y,40,321)
 },up(x,y){
  if(!hand)return
  let {i,from}=hand;hand=null
  if(!middle(x,y)||abs(x-from)<44)return miss(x,y,'Pull the flower into the middle ring')
  if(strands[i]!==targets[k])return miss(228,286,'Match the flower in the gold frame')
  past.push([strands.slice(),i]);last=i;twist=.34
  ;[strands[i],strands[1]]=[strands[1],strands[i]]
  good(228,286,60+k*2)
  if(++k===targets.length)win(230,92)
 },draw(t,d){
  twist=max(0,twist-d)
  let tail=79+k*14
  confetti(t,22,18,3,550,350)
  for(let side of [-1,1]){
   let x=228+side*84
   for(let j=0;j<6;j++){
    let u=x+6*sin(j*.9+t*1.25),y=84+j*28
    line(u,y,u+side*(10+6*cos(j)),y-11,lagoon,5)
    oval(u+side*11,y-12,9,5,aqua)
    if(j%2)pixelCharm('🌸',u+side*14,y-11,32,t)
   }
  }
  card(228,165,151,205,'#442743e0')
  function cord(x,y,u,v,i){
   const n=max(3,round(hypot(u-x,v-y)/3))
   for(let j=0;j<=n;j++){
    let q=j/n,h=round(x+(u-x)*q*q*(3-2*q)),b=round(y+(v-y)*q)
    R(h-10,b-4,20,8,ink);R(h-8,b-4,16,8,deep[i]);R(h-6,b-4,10,8,pastels[i]);R(h-5,b-4,3,8,'#fff8dc99')
   }
  }
  past.forEach(([s,i],j)=>{[2-i,1,i].forEach(m=>cord(189+m*39,79+j*14,189+(m===i?1:m===1?i:m)*39,93+j*14,s[m]))})
  let f=twist/.34,p=f*f*(3-2*f)
  gem(228,287,41,hand&&middle(hand.x,hand.y)?aqua:gold);dot(228,285,32,night)
  strands.forEach((col,i)=>{
   if(i===hand?.i)return
   let x=108+120*(i+((i===last?1:i)-i)*p)
   cord(189+i*39,tail,x,i===1?248:287,col)
  })
  mark(228,53,102,t)
  times(3,i=>{
   if(i===1){
    if(!hand)bloom(228,285,strands[1],47,t)
    else star(228,285,13+2*sin(t*5),milk)
    return
   }
   if(i===hand?.i)return
   let x=108+120*(i+((i===last?1:i)-i)*p),y=287-4*sin(3*t+i)-(i===last?sin(PI*p)*32:0)
   let v=easy&&moves[k]===i
   if(v)glow(x,y,68,'#ffdb6e')
   gem(x,y,44+((last===i)?twist*9:0),v?gold:milk)
   bloom(x,y,strands[i],58,t)
   if(!hand&&!twist)arrow(i===0?166:290,284,i===0?0:2,milk,.76)
  })
  if(hand){
   let {x,y,i}=hand
   cord(189+i*39,tail,x,y,strands[i])
   gem(x,y-5,37,milk);bloom(x,y-5,strands[i],54,t)
  }
  card(504,179,127,301,night)
  text('Next',504,51,20,milk)
  for(let j=0;j<3;j++){let n=k+j,y=102+j*76
   if(n>=targets.length){check(505,y,1,aqua);continue}
   if(!j)badge(504,y,86,66,gold)
   bloom(504,y,targets[n],j?44:50,t)
  }
  text(k+' / '+targets.length,504,306,19,milk)
  say(k+' / 12  ·  '+(hand&&middle(hand.x,hand.y)?'Release in the ring':'Drag the '+['pink','yellow','mint'][targets[k]??0]+' flower to the middle'))
 }}
})
// 192. All twelve possible cuts lie between candle sockets. Every valid partition is accepted.
chapter({timed:false,title:'A wish for everyone',group:2,venue:56,icon:'🍰',
 art:'.......y....../......zwo...../.......o....../......pP....../....wwpPww..../..wwpiwwuww../.wwiuwwwwuuw./wwwwwwwwwwwwu/wceicececeecd/wwwwwwwwwwwwi/wrrhrrhrrhrhd/wwwwwwwwwwwwi/..iiiiiiiiii.',
 tags:'birthday cake slices candles cousins shared wishes birthday party twins triplets blowing candles',
 clues:'birthday candles|blow out the candles|blew out|blew out the candles|blew out my candles|birthday cake|shared a birthday|made a wish|slices of cake',
 example:'At my birthday party you gave us each a slice of cake with our own candles. The three of us made a wish at the same time and got frosting on our noses.',
 story:'Three cousins want the same number of wishes.',ending:'They blow out their candles in one enormous breath.',
 goal:'Tap three gold marks to cut three slices with equal candle counts. Tap a cut to undo it. Solve both cakes.',
 demo:[[.53,217,41],[1.48,337,249],[2.42,97,249]]},
 ({say,good,miss,win,easy,mark})=>{
 const tables=[[0,2,5,7,8,11],[0,1,2,3,5,6,7,9,10]],point=(i,r)=>[217+r*sin(i*PI/6),180-r*cos(i*PI/6)]
 let cuts=[],row=0,hold=0
 function arcs(){return cuts.map((start,i)=>{
  let end=cuts[i+1]??cuts[0]+12
  return {start,end,count:tables[row].filter(j=>(j-start+12)%12<end-start).length}
 })}
 const quota=()=>row+2
 return {tap(x,y){
  if(hold)return
  if(hit(x,y,502,297,129,58)){cuts=[];return}
  let k=times(12,i=>i).find(i=>{let [u,v]=point(i,139);return hypot(x-u,y-v)<35})
  if(k==null)return miss(x,y,'Tap a gold mark on the rim')
  if(cuts.includes(k))cuts.splice(cuts.indexOf(k),1)
  else if(cuts.length===3)return miss(x,y,'Tap a cut to lift it first')
  else cuts.push(k)
  cuts.sort((a,b)=>a-b);good(...point(k,139),62+cuts.length*3,gold)
  if(cuts.length===3&&arcs().every(a=>a.count===quota())){hold=.81;if(row===1)win(217,180)}
 },draw(t,d){
  if(hold&&d&&(hold=max(0,hold-d))===0&&row===0){cuts=[];row=1}
  oval(217,197,166,151,'#60233b80')
  ;[[163,ink,7],[158,paper,7],[154,milk,2],[136,auburn,6],[134,pink,1],[119,milk,1],[106,'#ffe3cb',0]].forEach(([r,c,b])=>dot(217,180+b,r,c))
  for(let i=0;i<76;i++){
   let r=28+(53*i%78),x=217+sin(i*2.4)*r,y=180+cos(i*2.4)*r
   R(x,y,i%2?3:6,i%2?6:3,pastels[i%6])
  }
  times(36,i=>{let [x,y]=point(i/3,118);dot(x,y,11,'#cc5f75');dot(x,y-3,10,milk);R(x-4,y-9,8,4,pink)})
  tables[row].forEach((i,j)=>{
   let [x,y]=point(i+.5,86);oval(x,y+9,14,6,'#cb7658')
   R(x-8,y-21,16,33,ink,4);R(x-5,y-19,10,29,pastels[j%5])
   times(3,k=>R(x-5,y+3-k*9,10,4,milk))
   if(!hold){glow(x,y-26,18,'#ff9227');oval(x+sin(t*8+j)*2,y-26,8,12+sin(t*6+j)*2,rose);oval(x,y-24,5,9,gold);R(x-2,y-26,4,8,milk)}
   else star(x,y-31-(1-hold)*22,7,gold)
  })
  times(12,i=>{let [x,y]=point(i,139),on=cuts.includes(i)
   if(on){line(217,180,x,y,ink,7);line(217,180,x,y,aqua,3)}
   gem(x,y,15,on?aqua:gold)
   if(on)check(x,y,.7);else dot(x,y,4,wood)
  })
  if(cuts.length<2){
   heart(217,180,8,pink);heart(217,180,6.5,rose);heart(217,180,4,milk)
  }
  if(cuts.length===3||easy&&cuts.length===2)arcs().forEach(({start,end,count})=>{
   let [x,y]=point((start+end)/2,45);gem(x,y,17,count===quota()?aqua:pink);text(count,x,y,20,ink)
  })
  card(499,135,146,229,plum)
  mark(499,76,79,t);text('3 slices',499,135,21,milk);text(quota()+' candles',499,166,21,gold);text('each',499,191,20,gold)
  dots(3,cuts.length,499,223,29)
  button(500,297,133,54,'Reset')
  say('Cake '+(row+1)+' of 2  ·  '+(hold?'Make a wish!':cuts.length===3?'Tap a cut to move it':'Give each slice '+quota()+' candles'))
 }}
})
// Find the first move of a shortest solution, including from an arbitrary detour.
function guide(start,solved,next){
 const seen=new Set([JSON.stringify(start)]),queue=[[start,null]]
 for(let i=0;i<queue.length&&i<12000;i++){
  let [state,first]=queue[i]
  for(let [m,after] of next(state)){
   let key=JSON.stringify(after);if(seen.has(key))continue
   if(solved(after))return first??m
   seen.add(key);queue.push([after,first??m])
  }
 }
 return null
}
// 193. Reversals on a narrow book trolley.
chapter({timed:false,title:'Library cart',group:2,venue:12,icon:'📚',
 art:'....rRRRRRRRR/.rrrppppppprR/rRRiiiiiiiiR./RrrwwwwwwwwR./..CjjjjjjjjjB/.Cj********jB/.CjiiiiiiiijB/..BBBBBBBBBBB/GgggggggggG../Gg********G../GgiiiiiiiiG../AGGGGGGGGGA..',
 tags:'books bookshelf bookstore library study bookshelves novel reading readers shelves novels borrowed bookshop',
 clues:'library|bookshelf|bookstore|bookshop|our books|borrowed a book|favorite book|study hall',
 example:'The library cart squeaked whenever you rolled it past my seat in study hall. I kept a stack of books to return just so you would have to come back.',
 story:'There’s only room on the cart to flip a whole stack.',ending:'The librarian saves us two seats by the window.',
 goal:'Tap a book to reverse it and every book to its left. Start with 1 and put both shelves in order.',
 demo:[[.54,218,202],[1.54,300,202],[2.56,382,202]]},
 ({say,good,miss,win,easy,note,mark})=>{
 const decks=['32415','361425'],x=i=>300+(i-(s.length-1)/2)*82,
 reverse=(a,i)=>[...a.slice(0,i+1)].reverse().join('')+a.slice(i+1),
 solved=a=>a==='12345'||a==='123456',next=a=>times(a.length-1,i=>[i+1,reverse(a,i+1)])
 let row=0,s=decks[0],before=s,hint=null,flip=.0,last=0,hold=0,steps=0
 const help=()=>{hint=guide(s,solved,next)}
 if(easy)help()
 return {tap(u,v){
  if(hold||flip>.08)return
  if(hit(u,v,472,311,147,59)){help();note(72,.2,0);return}
  if(hit(u,v,126,311,147,59)){s=before=decks[row];steps=0;hint=null;if(easy)help();return}
  let i=round((u-x(0))/82)
  if(v<74||v>262||i<1||i>=s.length)return miss(u,v,'Tap book two or farther to the right')
  before=s;s=reverse(s,i);last=i;steps++;flip=.45;hint=null
  good(x(i),215,61+i*2)
  if(solved(s)){hold=.81;if(row===1)win()}
  else if(easy)help()
 },draw(t,d){
  flip=max(0,flip-d)
  if(d&&hold&&(hold=max(0,hold-d))===0&&row===0){row++;steps=0;s=before=decks[row];hint=null;if(easy)help()}
  card(300,164,529,185,'#3b1b37dc')
  for(let i=0;i<19;i++){
   let x=45+i*28
   R(x,78,3,163,'#b1644a45')
   if(i%2===0)R(x+10,95,3,140,'#29203a65')
  }
  R(29,245,542,14,wood);R(33,245,535,4,honey)
  times(11,i=>{R(62+46*i,251,14+i%5*4,3,auburn);R(61+46*i,256,10,2,paper)})
  for(let z of [-1,1]){let x=300+z*218
   pixelCharm(z===1?'✏':'🌿',x,32,49,t);star(x+z*29,34,5+3*sin(3*t),gold)
  }
  times(s.length,i=>{
   let v=+s[i],h=72+15*v,q=flip/.45,k=i<=last?last-i:i
   let u=x(i)+(x(k)-x(i))*(q*q*(3-2*q)),y=242-(i<=last?sin(PI*q)*(24+i*4):0)
   if(i===hint){glow(u,y-h,61,'#ffb320');arrow(u,y-h-16,1,gold,1.1)}
   R(u-38,y-h,76,h+2,ink,7);R(u-34,y-h+4,68,h-5,deep[v-1],7)
   R(u-28,y-h+5,49,h-8,pastels[v-1],4);R(u-25,y-h+9,5,h-17,'#fffad970')
   for(let y0 of [y-h+12,y-16]){R(u-34,y0,67,4,gold);R(u-34,y0+6,67,2,milk)}
   badge(u,y-48,43,39,plum);text(v,u,y-47,25,milk)
   if(h>109)pixelCharm(['⭐','🍂','☕','🌸','🦊','📷'][v-1],u,y-h+39,34,t)
  })
  tag('1   ·   2   ·   3   ·   4   ·   5'+(row?'   ·   6':''),300,31,288,20)
  button(126,311,139,53,'Reset');button(472,311,139,53,'Hint',gold)
  badge(301,310,149,42,plum);text('Shelf '+(row+1)+'/2',301,310,20,milk)
  say(hold?'In order!':hint!==null?'Flip through the gold arrow':steps+' flips  ·  Tap the right end of a stack')
 }}
})
// 194. A five-heart deduction puzzle. Every numbered clue includes all eight neighbors.
chapter({timed:false,title:'A heart in the margins',group:2,venue:54,icon:'💟',
 art:'nnnnnnnnnnnn/nfFffffffFfn/nFrrFffFrrFn/nrppRFFRppRn/nrppprrpppRn/nRppppppppRn/nfRppppppRfn/nffRppppRffn/nfffRppRfffn/nffffRRffffn/nffffffffffn/nnnnnnnnnnnn',
 tags:'heart puzzle math class homework note margins doodles sketch notebook graph paper school logic valentine secrets',
 clues:'graph paper|math class|in the margins|doodled|drew a heart|passed notes|valentine card',
 example:'We passed notes on graph paper in math class. I still have the page where you drew a heart one square at a time in the margins.',
 story:'Five tiny hearts are hiding in the arithmetic.',ending:'The notebook falls open to our secret page.',
 goal:'Tap empty squares to place five hearts. Each number counts hearts touching it, even diagonally. Tap a heart to erase.',
 demo:[[.54,150,69],[1.37,262,69],[2.2,316,180]]},
 ({say,good,miss,win,easy,note,mark})=>{
 const target='.*2*1...2.*.12*12*2..11.0',X=i=>94+(i%5)*55,Y=i=>68+floor(i/5)*55,A=new Set
 const clues=times(25,i=>i).filter(i=>!isNaN(+target[i]))
 const near=(i,j)=>abs(X(i)-X(j))<=55&&abs(Y(i)-Y(j))<=55
 const count=i=>[...A].filter(k=>near(i,k)).length,ok=i=>count(i)===+target[i]
 let hint=-1,hot=-1,glint=.0
 const find=()=>{hint=[...A].find(i=>target[i]!== '*')??times(25,i=>i).find(i=>!A.has(i)&&target[i]==='*')??-1}
 if(easy)find()
 return {tap(x,y){
  if(hit(x,y,478,295,157,58)){find();return}
  if(hit(x,y,478,226,157,56)){A.clear();hint=hot=-1;if(easy)find();return}
  let i=times(25,i=>i).find(i=>hit(x,y,X(i),Y(i),55))
  if(i==null)return
  if(clues.includes(i)){hot=i;glint=2.27;note(60+2*count(i),.17,0);return}
  if(A.has(i)){A.delete(i);note(55,.15,0)}
  else{
   if(A.size===5)return miss(x,y,'Tap one of the five hearts to move it')
   A.add(i);good(X(i),Y(i),63+2*A.size,pink)
  }
  hint=hot=-1;if(easy)find()
  if(A.size===5&&clues.every(ok))win(201,179)
 },draw(t,d){
  if(glint&&d&&(glint=max(0,glint-d))===0)hot=-1
  card(203,179,314,315,paper)
  R(50,24,6,308,auburn)
  times(12,j=>{
   let y=33+j*26
   dot(53,y,6,ink);R(28,y-6,27,10,ink,4);R(30,y-4,24,6,iris,3);R(33,y-4,14,2,milk)
  })
  for(let j=0;j<3;j++){
   let y=77+j*77
   R(357,y,22,46,ink,4);R(357,y+3,18,39,pastels[j],4);R(362,y+6,4,29,milk)
  }
  times(25,i=>{
   let x=X(i),y=Y(i),clue=clues.includes(i),excess=clue&&count(i)>+target[i]
   R(x-26,y-26,52,52,clue?ok(i)?lagoon:excess?rose:night:hot>=0&&near(i,hot)?gold:milk,5)
   if(clue){
    text(target[i],x,y-3,25,milk)
    if(excess)R(x-10,y+14,20,4,milk)
    else times(+target[i],j=>dot(x+(j-(+target[i]-1)/2)*11,y+15,4,count(i)>j?aqua:wood))
   }else if(A.has(i))heart(x,y,5,rose)
   else dot(x,y,3,wood)
   if(i===hint){badge(x,y,41,41,gold);if(A.has(i))text('×',x,y,29,ink);else heart(x,y,4,rose)}
  })
  card(477,109,179,150,night)
  mark(477,68,53,t);text(A.size+' / 5 hearts',477,112,20,milk);text('Match all '+clues.length,477,147,18,aqua)
  button(478,226,155,54,'Clear')
  button(478,295,155,55,'Hint',gold)
  say(clues.filter(ok).length+' / '+clues.length+' clues  ·  '+(hint>=0?'Change the gold square':hot>=0?count(hot)+' touching this clue':'Tap any clue to see its neighbors'))
 }}
})
// 195. Any legal orientation is accepted. Undo and the search guide prevent dead ends.
chapter({timed:false,title:'Domino night',group:6,venue:35,icon:'🎲',
 art:'...wwwwwww.../...wkwkwkw.../...wwwwwww.../...wkwkwkw.../...wwwwwww.../...wwwwwww.../...wlblblw.../...wwwwwww.../...wRwwwRw.../...wwwRwww.../...wRwwwRw.../...wwwwwww.../...iiiiiii...',
 tags:'domino dominoes board game tabletop family games tile dots grandpa played game night',
 clues:'dominoes|domino night|domino game|game night|played domino|board game night',
 example:'Grandpa rapped a domino on the table every time he won. By the end of game night you had taught me to tap back with my spoon.',
 story:'One last train of dominoes before the table gets cleared.',ending:'Grandpa drums his fingers in applause.',
 goal:'Tap a tile with a matching end. Use every domino to go from 1 to 6. Tap Undo to back up.',
 demo:[[.54,230,207],[1.46,370,207],[2.31,90,294]]},
 ({say,good,miss,win,easy})=>{
 const pieces=[[2,6],[1,3],[3,5],[2,4],[5,4],[1,2],[1,4],[4,2]]
 const tail=()=>played.length?played.at(-1)[1]:1
 const step=(s,i)=>{let pair=pieces[i];if(!(s[1]&(1<<i))&&pair.includes(s[0]))return [pair[0]+pair[1]-s[0],s[1]|(1<<i)]}
 const next=s=>pieces.map((p,i)=>[i,step(s,i)]).filter(a=>a[1]),sol=s=>s[1]===255&&s[0]===6
 const X=i=>90+i%4*140,Y=i=>207+floor(i/4)*87
 let played=[],used=0,hint=null
 const help=()=>{hint=guide([tail(),used],sol,next)}
 if(easy)help()
 function spots(x,y,num,s){
  let p=[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]
  p.slice(0,num<4?num-(num%2):num===5?4:num).forEach(([a,b])=>dot(x+11*s*a,y+13*s*b,4.7*s,plum))
  if(num%2)dot(x,y,5*s,rose)
 }
 function tile(x,y,p,q,s,hi){
  at(x,y,s,()=>{button(0,0,106,61,'',hi?gold:milk);R(-2,-27,4,48,auburn);spots(-26,-3,p,1);spots(26,-3,q,1)})
 }
 return {tap(x,y){
  if(hit(x,y,132,111,117,53)){
   if(played.length)used^=1<<played.pop()[2]
   hint=null;if(easy)help();return
  }
  if(hit(x,y,468,111,117,53)){help();if(hint==null)miss(x,y,'Undo the last tile to find another path');return}
  let i=pieces.findIndex((p,i)=>hit(x,y,X(i),Y(i),128,75));if(i<0||used&(1<<i))return
  let n=step([tail(),used],i)
  if(!n)return miss(x,y,'Choose a domino with '+tail()+' on one end')
  played.push([tail(),n[0],i]);used=n[1];hint=null;good(x,y,58+2*played.length,gold)
  if(sol(n))win()
  else if(easy)help()
 },draw(t,d){
  card(300,244,552,171,'#286462')
  // Felt texture and wooden inlay.
  times(88,i=>{let x=38+i*73%521,y=169+i*47%148
   R(x,y,4+i%4,2,i%2?'#d6fff128':'#12243842')
  })
  for(let side of [-1,1]){
   let x=300+side*267
   times(5,i=>R(x-3,174+i*36,6,7,gold))
   pixelCharm('⭐',x,113,31+3*sin(t*3),t)
  }
  badge(300,40,565,46,plum)
  times(8,i=>{let x=64+i*67,p=played[i]
   if(p)tile(x,39,p[0],p[1],.58)
   else if(i===7)text('6',x,39,24,gold)
   else R(x-26,37,53,4,'#ffdda76a')
  })
  button(132,112,116,51,'Undo');button(468,112,116,51,'Hint',gold)
  badge(300,111,170,47,plum);text('Play a '+tail(),300,111,23,milk)
  pieces.forEach(([p,q],i)=>{
   let x=X(i),y=Y(i)
   if(used&(1<<i)){check(x,y,1.3,aqua);return}
   if(i===hint)glow(x,y,76,'#ffd444')
   tile(x,y+(i===hint?4*sin(t*5):0),p,q,1,i===hint)
  })
  say(played.length+' / 8  ·  '+(!next([tail(),used]).length?'Undo to try another route':hint==null?'Match the exposed number':'Play the gold tile'))
 }}
})

// 196. A miniature endgame against the pilot’s companion. Multiples of (limit + 1) are safe.
chapter({timed:false,title:'The very last sweet',group:6,venue:22,icon:'🍬',
 art:'..rr............/.rpr.....yyy..../.rpr...zywyyy.../.rpr..zwrwwrrr../..Pr.zwrwwrrwr../...pPRwwwrrwwr../...rPwwrrwwrro../....Rrrwwrrwz.../....zrwwrrwzP.../.....zzzzzz.rPr./............rprr/............rprr/.............rr.',
 tags:'candy sweets halloween party trick treat cousin strawberry candies birthday favors wrappers holidays sleepover',
 clues:'trick or treat|trick or treating|halloween candy|candy bowl|last sweet|party favors|last piece of candy',
 example:'You emptied your Halloween candy on my carpet and pushed all the strawberry ones over to me. I knew you liked those best because your mouth was pink.',
 story:'One strawberry sweet gets saved for the winner.',ending:'We split the final sweet into two very sticky halves.',
 goal:'Take turns with the pup. Tap how many sweets to take. Take the last one to win each bowl.',
 demo:[[.65,385,304],[2.31,215,304]]},
 ({say,good,miss,win,easy,note,mark})=>{
 const amount=[11,14],per=[3,4]
 let bowl=0,left=amount[0],turn=0,mode=0,tip=easy,who='Your turn',fly=[],p=0
 const maxTake=()=>per[bowl],size=()=>maxTake()+1,S=i=>[165+(i%6)*54+(floor(i/6)%2)*23,203-floor(i/6)*48],
 X=i=>300+(i-(maxTake()+1)/2)*85
 function reset(){left=amount[bowl];turn=0;mode=0;who='Your turn';fly=[];p=0}
 function take(k,theirs){
  for(let i=0;i<k;i++){left--;fly.push({v:-i*.067,src:S(left),theirs})}
  const x=theirs?545:55
  if(!theirs){p++;good(x,144,67)}
  else note(58,.25,0)
  turn=.9
  if(!left){
   mode=theirs?3:2;turn=1.19;who=theirs?'Pup gets this one':'You got it!'
   if(theirs)tip=true
   return
  }
  mode=theirs?0:1;who=theirs?'Pup took '+k:'Pup’s turn'
  if(theirs)turn=.47
 }
 return {tap(x,y){
  if(mode||turn)return
  if(hit(x,y,536,44,100,58)){tip=!tip;return}
  const k=times(maxTake(),i=>i+1).find(i=>hit(x,y,X(i),304,82,68))
  if(!k||k>left)return miss(x,y,'Pick a number below the bowl')
  take(k,false)
 },draw(t,d){
  if(d&&turn&&(turn=max(0,turn-d))===0){
   if(mode===1)take(left%size()||1+(p+bowl)%maxTake(),true)
   else if(mode===2){if(bowl===1)win();else{bowl++;reset()}}
   else if(mode===3)reset()
   else who='Your turn'
  }
  floorboards(226)
  for(let i=0;i<4;i++){
   let q=(t*.12+i*.27)%1,x=-22+644*q,y=87+18*sin(i*5+q*8)
   let b=sin(12*t+2*i)*5
   for(let side of [-1,1]){
    poly(ink,x,y,x+side*8,y-9+b,x+side*18,y-8+b,x+side*13,y+1,x+side*7,y,x,y+5)
    R(x+side*5-2,y-6,3,8,ink)
   }
   dot(x,y,6,ink);R(x-3,y-2,2,2,gold);R(x+2,y-2,2,2,gold)
  }
  for(let side of [-1,1]){let x=300+side*255
   glow(x,293,60,'#ffac33');pumpkin(x,297,4);star(x,252,4+sin(t*4)*2,gold)
  }
  pilot(54,229,1.62,mode===2?'cheer':'idle');pet(548,227-(mode===1?6*abs(sin(t*8)):0),1.53,-1)
  oval(300,224,196,43,ink);oval(300,218,191,41,wood);oval(300,209,196,42,ink);oval(300,207,190,37,paper)
  oval(300,204,171,27,auburn)
  times(left,i=>{let [x,y]=S(i);mark(x,y+1.6*sin(t*4+i),52,t+i)})
  fly=fly.filter(o=>{o.v+=d*1.65;let f=max(0,o.v);if(f>1)return false
   mark(o.src[0]+((o.theirs?546:54)-o.src[0])*f,o.src[1]*(1-f)+172*f-94*sin(PI*f),44,t);return true
  })
  tag(left+' left  ·  '+who,291,36,331,20)
  button(533,40,96,50,tip?'Hide':'Hint',gold,19)
  if(tip&&!mode){let goodTake=left%size()
   tag(goodTake?'Leave '+(left-goodTake)+' for the pup':'Try leaving a multiple of '+size(),300,76,320,18,aqua)}
  for(let i=1;i<=maxTake();i++){
   const active=!turn&&!mode&&left>=i;button(X(i),304,72,62,i,active?(tip&&i===left%size()?aqua:gold):'#b5a3aa',26)
  }
  say('Bowl '+(bowl+1)+' of 2  ·  '+(mode===3?'Try again with a hint':mode?who:'Take 1 to '+maxTake()+' sweets'))
 }}
})
// 197. Two comparisons locate the one light parcel out of nine.
chapter({timed:false,title:'Nine paper bags',group:2,venue:58,icon:'🛍️',
 art:'..ccc...ccc../.c...c.c...c./.c...c.c...c./.c...c.c...c./yyyyyyyyyyyyy/ywiiiiiiiieez/ywiRRiiRRieez/ywiRhhRhRieez/ywiRhhhRRieez/ywiiRhRRiieez/ywiiiRRiiieez/yeeeeeeeeeeez/zzzzzzzzzzzzo',
 tags:'grocery market shopping bags mom groceries scales scale market fruit missing errand supermarket corner store',
 clues:'grocery shopping|paper bags|corner store|went grocery shopping|shopping bags|bag of fruit|peaches|bag of peaches|market stall',
 example:'The man at the corner store wrapped our peaches in nine little paper bags. You weighed every one in your hands to decide which I should eat first.',
 story:'One bag is a peach short, and the scale knows which.',ending:'The missing peach rolls out of a coat pocket.',
 goal:'Drag the higher bags to the basket. If both sides are level, drag the spare bags. Find the light bag three times.',
 demo:[[.61,161,125,502,292,.58],[2.46,300,273,502,292,.64]]},
 ({say,good,miss,win,easy,mark})=>{
 const answer=[2,4,6],xs=[161,439,300]
 let k=0,picks=times(9,i=>i+1),angle=0,hold=0,start=0,bounce=0,carry=null
 const wanted=()=>picks.length===9?floor(answer[k]/3):answer[k]%3
 function tiles(i){let n=picks.length/3;return picks.slice(n*i,n*(i+1))}
 return {tap(x,y){
  if(hold||start<.5)return
  let i=xs.findIndex((v,j)=>hit(x,y,v,j===2?289:156+angle*(j===0?1:-1),214,j===2?103:133))
  if(i<0)return miss(x,y,'Pick up the bags first')
  carry={i,x,y}
 },move(x,y){if(carry){carry.x=x;carry.y=y}},up(x,y){
  if(!carry)return
  let {i}=carry;carry=null
  if(!hit(x,y,504,295,160,107))return miss(x,y,'Drag the bags to the basket on the right')
  if(i!==wanted()){bounce=.42;return miss(x,y,wanted()===2?'Level pans! Try the spare bags':'The lighter side rises')}
  good(504,292,picks.length===9?67:74)
  hold=.63
 },draw(t,d){
  start+=d
  if(hold&&d&&(hold=max(0,hold-d))===0){
   if(picks.length===3){if(k===2)win();else{k++;picks=times(9,i=>i+1)}}
   else picks=tiles(wanted())
   start=0
  }
  let target=wanted()===2?0:wanted()===0?-32:32
  angle=target+sin(13*start)*17*Math.exp(-4*start)
  bounce=max(0,bounce-d)
  floorboards(256)
  R(284,88,32,166,ink,6);R(290,88,20,161,wood);R(295,110,5,129,gold)
  R(255,229,90,17,ink,6);R(258,231,84,9,honey)
  line(161,95+angle,439,95-angle,ink,19);line(161,94+angle,439,94-angle,wood,12);line(161,91+angle,439,91-angle,gold,4)
  gem(300,95,24,honey)
  tag('Find the lighter bag',300,30,256)
  if(easy||bounce)tag(wanted()===2?'Level':'Higher',300,161,107,18,aqua)
  times(3,i=>{
   let x=xs[i],y=i===2?306:187+angle*(i===0?1:-1),sel=i===wanted()&&(easy||hold)
   if(sel)glow(x,y-40,95,'#ffe761')
   if(i!==2){
    for(let a of [-1,1])line(x,94+(i===0?1:-1)*angle,x+a*95,y-1,ink,5)
    gem(x,y-92,9,gold)
    oval(x,y,103,18,ink);oval(x,y-3,99,15,wood);oval(x,y-5,95,9,honey)
   }else badge(x,y+1,209,23,plum)
   if(i!==carry?.i)tiles(i).forEach((n,j)=>{
    let v=x+63*(j-(picks.length/3-1)/2),u=y-33-(hold&&sel?8*sin(hold*5):0)
    mark(v,u,66,t+n)
   })
   if(sel)star(x+72,y,11,aqua)
  })
  tag('Spare bags',300,334,181,18)
  dots(3,k,85,334,31)
  pet(85,313,1.3,1)
  let inBox=carry&&hit(carry.x,carry.y,504,295,160,107)
  if(inBox||hold)glow(504,295,80,'#ffcf64')
  oval(504,272,73,16,ink);oval(504,271,68,10,auburn)
  R(433,272,142,65,ink,10);R(439,275,130,56,wood,8)
  times(5,j=>times(7,i=>R(443+18*i,276+j*11,15,8,(i+j)%2?honey:paper,3)))
  R(429,271,150,8,inBox?aqua:gold,4)
  badge(504,304,106,34,plum);text('Basket',504,304,19,milk)
  if(carry){
   tiles(carry.i).forEach((n,j)=>{
    let x=clamp(carry.x,66,532)+39*(j-(picks.length/3-1)/2),y=clamp(carry.y-20,29,319)
    mark(x,y,52,t+n)
   })
  }
  if(hold&&picks.length===3){
   let q=1-hold/.63,x=xs[wanted()],y=wanted()===2?264:135
   let u=x+(494-x)*q,v=y+(305-y)*q-89*sin(q*PI)
   dot(u,v,15,ink);dot(u,v,13,honey);dot(u+4,v-1,9,pink);oval(u+4,v-16,9,4,aqua)
   star(u-8,v-5,5,milk)
  }
  say('Shop '+(k+1)+' of 3  ·  '+(inBox?'Release into the basket':carry?'Bring the bags to the basket':picks.length===9?'Drag a group to the basket':'Drag one bag to the basket'))
 }}
})
// 198. A damped rocking beam. Releasing both controls brakes the marble.
chapter({title:'Recess seesaw',group:6,venue:18,icon:'🛝',
 art:'.............y./............yzy/...........z.zy/....rR.....zz../...rhrR..zzo.../...prRRzzo...../.....zzoc....../...zzoccd....../.zzo..c.cd...../zo...cd..cd..../....cddddcd..../...cddddddcb.../..cbbbbbbbbb...',
 tags:'recess playground seesaw teeter totter elementary school park friends childhood after school swings marbles',
 clues:'seesaw|recess|teeter totter|playground|after school|met at school|elementary school',
 example:'At recess you would keep one foot on the ground so the seesaw stayed level while we raced marbles along it. The red one is still in my pencil case.',
 story:'One red marble has challenged us to a balancing act.',ending:'It comes to rest right between us.',
 goal:'Hold Left or Right to roll the marble. Release to brake. Rest on each of five gold spots.',
 demo:[[.48,151,301,151,301,.60],[2.01,449,301,449,301,1.02]]},
 ({say,good,miss,win,easy})=>{
 let x=300,v=0,a=0,press=0,k=0,stable=0,shake=0
 const spots=[176,404,237,469,300],radius=easy?44:31
 function steer(u,y){press=abs(u-300)<28?0:u<300?-1:1}
 return {tap:steer,move:steer,up(){press=0},draw(t,d){
  a+=(press*.186-a)*min(1,10*d)
  if(d){
   if(press)v+=(press*(easy?165:236)-v)*min(1,6*d)
   else v*=Math.exp(-10*d)
   x+=v*d;shake=max(0,shake-d)
   if(x<101||x>499){
    if(abs(v)>120&&!shake){miss(x,159,'Ease off a little earlier');shake=.34}
    x=clamp(x,101,499);v=0
   }
   if(!press&&abs(x-spots[k])<=radius&&abs(v)<35){
    stable+=d
    if(stable>.56){good(spots[k],180,63+k*3,gold);stable=0;if(++k===5)win()}
   }else stable=0
  }
  let target=spots[k]??300
  oval(300,250,236,22,'#30233568')
  times(39,i=>{
   let x=i*16,y=260+12*sin(i*5),dx=4*sin(t*2+i)
   line(x,y,x+dx,y-10,'#27604c',3)
   R(x-5+dx,y-7,8,4,'#63b879')
   if(i%4===0){dot(x+dx,y-13,6,i%2?pink:milk);dot(x+dx,y-13,3,honey)}
  })
  poly(ink,245,252,300,146,355,252);poly(wood,257,244,300,157,343,244);R(249,243,102,9,ink)
  at(300,185,1,()=>{
   R(-272,-6,544,30,ink,8);R(-269,-3,538,21,auburn,8);R(-267,-4,534,11,honey)
   times(16,i=>R(-241+i*32,8,15,4,wood))
   R(target-300-radius,-8,2*radius,16,stable?aqua:gold,3)
   for(let i of [-1,1])R(target-300+i*radius-2,-19,5,20,milk)
   pilot(-239,-6,1.39,'idle',1);pilot(239,-6,1.39,'idle',-1,true)
   glow(target-300,-34,41,'#ffca46')
   star(target-300,-44-6*sin(5*t),14,gold)
   let h=shake*30*abs(sin(t*15))
   gem(x-300,-27-h,19,rose);dot(x-299+9*cos(x*.05),-27-h+9*sin(x*.05),4,milk)
   if(!press&&abs(v)>19)R(x-300+v/10-3,-65,6,13,aqua)
  },a)
  gem(300,193,17,gold);star(300,192,9,auburn);heart(300,228,3.7,paper)
  dots(5,k,300,37,40,10)
  button(149,303,220,68,'Left',press===-1?gold:milk,24);button(451,303,220,68,'Right',press===1?gold:milk,24)
  arrow(89,300,2);arrow(508,300,0)
  if(stable)R(268,313,64*stable/.56,7,aqua)
  say(k+' / 5  ·  '+(stable?'Perfect, stay still':abs(x+v*.094-target)<=radius?'Release now':target<x?'Roll left':'Roll right'))
 }}
})
// 199. Two reversible sliding rooms. Each sofa spans two floor tiles.
chapter({timed:false,title:'Through the front door',group:2,venue:21,icon:'🛋️',
 art:'...RRRRRRRR.../..rhhprhhppr../..rppprppppR../..rppprppppR../.iirRRRRRriwi./iewrhhhhhhrweii/ieirrrrrrriiei/.cRRRRRRRRRRc./.b.b......b.b.',
 tags:'sofa couch moving day first apartment furniture roommates move house boxes flat new place unpacking',
 clues:'moving day|carried the couch|moved in together|moving in|first apartment|new apartment|our first apartment|moving furniture|couch|sofa|furniture',
 example:'On moving day we got the sofa stuck halfway through the door of our first apartment. The neighbor climbed over it twice carrying bags of groceries before he stopped to help.',
 story:'We did measure the sofa, didn’t we?',ending:'The sofa fits, and the neighbor stays for tea.',
 goal:'Slide each sofa along its length. Get the pink sofa to the right door in both rooms. Use Hint if stuck.',
 demo:[[.5,196,58,136,58,.49],[1.38,196,212,196,70,.75],[2.47,106,178,239,178,.63]]},
 ({say,good,miss,win,easy,note,mark})=>{
 const rooms=[[10,1,20,14,12,23,4],[10,7,3,19,9,22]],axes=[[0,0,0,1,1,0,1],[0,1,0,1,1,0]]
 const X=i=>76+i%5*60,Y=i=>58+floor(i/5)*60
 let stage=0,s=rooms[0].slice(),drag=null,hint=null,hold=0,pulse=0
 const step=j=>axes[stage][j]?5:1
 function options(a){
  let packed=new Set(a.flatMap((v,j)=>[v,v+step(j)])),list=[]
  a.forEach((v,j)=>{let d=step(j),start=d===1?v%5:floor(v/5)
   for(let u of [-1,1]){
    if(u===-1?start===0||packed.has(v-d):start===3||packed.has(v+2*d))continue
    let out=a.slice();out[j]+=d*u;list.push([[j,u],out])
   }
  });return list
 }
 const solved=a=>a[0]===13,help=()=>{hint=guide(s,solved,options)}
 if(easy)help()
 function move(x,y){
  if(!drag||hold)return
  let j=drag.j,v=step(j)===5,dist=v?y-drag.y:x-drag.x
  let goal=Math.sign(dist)*clamp(floor((abs(dist)+(easy?39:30))/60),0,3)
  let delta=goal-drag.steps
  if(!delta)return
  let sign=Math.sign(delta),moves=abs(delta),count=0
  for(let i=0;i<moves;i++){
   let change=options(s).find(([[u,z]])=>u===j&&z===sign)
   if(!change)break
   s=change[1];count++
  }
  if(!count){if(!drag.rebuffed)miss(x,y,'Slide a different sofa out of the way');drag.rebuffed=true;return}
  drag.steps+=sign*count
  note(57+j*3,.17,0);drag.rebuffed=false;hint=null;pulse=.2
  if(solved(s)){hold=.75;drag=null;good(346,177,76);if(stage===1)win()}
  else if(easy)help()
 }
 return {tap(x,y){
  if(hold)return
  if(hit(x,y,479,227,160,56)){help();return}
  if(hit(x,y,479,298,160,55)){s=rooms[stage].slice();hint=null;if(easy)help();return}
  let j=s.findIndex((v,i)=>hit(x,y,(X(v)+X(v+step(i)))/2,(Y(v)+Y(v+step(i)))/2,step(i)===1?120:60,step(i)===1?60:120))
  drag=j<0?null:{j,x,y,steps:0}
 },move,up(x,y){move(x,y);drag=null},draw(t,d){
  pulse=max(0,pulse-d)
  if(hold&&d&&(hold=max(0,hold-d))===0&&stage===0){stage++;s=rooms[stage].slice();if(easy)help()}
  card(196,178,308,308,auburn)
  times(25,i=>{
   let x=X(i),y=Y(i)
   R(x-29,y-29,58,58,i%2?'#d68c63':'#e09d71',3)
   R(x-27,y-27,53,3,'#fff6c673')
   times(3,j=>R(x-22+(13*i+11*j)%24,y-15+15*j,14+(i+j)%9,2,'#99494751'))
   if(i>=10&&i<=14)R(x-14,y+4,28,4,'#fff3ca7a')
  })
  badge(360,178,50,54,gold);arrow(362+3*sin(5*t),178,0)
  s.forEach((v,j)=>{
   let dir=step(j)===1?0:1,x=X(v)+(dir?0:30),y=Y(v)+(dir?30:0)
   let h=hint?.[0]===j,col=pastels[j%5],edge=deep[j%5]
   if(j===6){col='#c9a486';edge=auburn}
   if(j===5){col='#ffa46b';edge='#a74826'}
   if(h)glow(x,y,74,'#ffdc63')
   at(x,y,drag?.j===j?1+.08*pulse:1,()=>{
    R(-58,-29,116,58,ink,9);R(-55,-25,110,50,edge,9)
    R(-53,-25,106,16,col,6)
    for(let a of [-1,1]){
     R(-21+a*22,-7,42,24,col,5);R(-18+a*22,-6,36,4,'#ffffff85')
     R(-7+47*a,-18,14,39,edge,6);R(-6+47*a,-17,12,31,col,4)
    }
    if(h){gem(0,-1,18,gold);arrow(0,-2,hint[1]===1?0:2,ink,.81)}
    else if(j===0){heart(0,-1,3,ink);heart(0,-2,2.4,milk)}
    else {arrow(-18,5,2,edge,.57);arrow(18,5,0,edge,.57)}
   },dir*PI/2)
  })
  tag('Room '+(stage+1)+' of 2',477,53,159)
  if(hold)pair(481,163,32,1.2,t,true)
  else{
   R(406,165,145,10,ink,4);R(409,166,139,6,paper)
   mark(480,133,109,t);pet(487+9*sin(t),114,1.07,-1)
  }
  button(479,227,150,51,'Hint',gold);button(479,298,150,51,'Reset')
  say(hold?'Made it through!':hint?'Swipe along the gold arrow':'Slide the pink sofa to the door')
 }}
})
// 200. A turning dryer and a hamper that waits for the sock on the laundry ticket.
chapter({title:'One sock short',group:6,venue:21,icon:'🧦',
 art:'..ppppp......./..RrrrR......./..wwwww..mmmmm/..rrppr..MMMMM/..pprrr..wwwww/..ppprr..ttmmm/..ppprr..mmmtt/..wwppp..mmmtt/..wwppprrwwmtt/..rrrppppwwmtm/...rrrrrRmmmtt/.........mmmtt/.........Mmmtt/.........MmmmM',
 tags:'laundry washing washingmachine laundromat socks dryer tumble dorm chores housework clothes laundry day',
 clues:'laundry day|laundromat|washing machine|dryer|socks|doing laundry|washed clothes',
 example:'The laundromat dryer ate your left sock and gave us a tiny striped one instead. We pinned it to the corkboard above the washing machine at home.',
 story:'The dryer has mixed up everyone’s best socks.',ending:'A tiny striped sock gets a place of honor on the corkboard.',
 goal:'Drag the sock on the ticket out of the spinning dryer and into the basket. Find all eight.',
 demo:[[.46,218,85,493,268,.74],[1.79,252,282,492,261,.82]]},
 ({say,good,miss,win,easy,mark})=>{
 const order=[0,3,1,5,2,6,4,7],color=i=>i%4
 let moving=false,k=0,angle=0,hand=null,age=0
 const pos=i=>[207+108*sin(angle+i*PI/4),183-108*cos(angle+i*PI/4)]
 function sock(x,y,i,s=1,a=0){
  let u=color(i),c=pastels[u],b=deep[u]
  at(x,y,s,()=>{
   R(-20,-29,35,51,ink,6);R(-20,5,48,25,ink,8)
   R(-17,-26,29,44,c,4);R(-17,8,41,18,c,6)
   R(-17,-26,29,9,milk);R(-17,-17,29,4,b);R(-17,11,11,13,b,4);R(14,8,10,18,b,5)
   if(i<4){R(-17,-5,29,7,b);R(-17,-9,29,4,milk)}
   else{heart(-3,-2,2.96,b);heart(-3,-3,1.9,milk)}
   R(-14,-11,4,21,'#ffffff55')
  },a)
 }
 function drop(x,y){
  if(!hand)return
  let n=hand.n;hand=null
  if(!hit(x,y,494,263,193,158))return miss(x,y,'Release over the basket on the right')
  if(n!==order[k])return miss(x,y,'Look for the same color and pattern')
  good(495,250,63+k*2);age=.42
  if(++k===order.length)win(495,250)
 }
 return {tap(x,y){
  moving=true
  let n=order.slice(k).find(i=>{let [u,v]=pos(i);return hypot(x-u,y-v)<43})
  if(n!=null)hand={n,x,y}
 },move(x,y){if(hand){hand.x=x;hand.y=y}},up:drop,draw(t,d){
  age=max(0,age-d)
  if(moving&&!hand)angle+=d*(easy?.27:.56)*(1+k*.068)
  card(208,181,326,319,'#83b7c5')
  times(3,i=>{let x=61+i*15;dot(x,39,6,ink);dot(x,38,4,pastels[i])})
  R(314,31,42,16,ink,5)
  times(4,i=>R(318+9*i,35,6,7,k>i*2?aqua:lagoon))
  for(let j=0;j<6;j++){
   let x=361+j*4+11*sin(t*2+j),y=184-(j*49+42*t)%154
   dot(x,y,j%3*3+5,'#b5f1ff91');R(x-3,y-4,4,3,milk)
  }
  dot(207,183,155,ink);dot(207,183,151,sky);dot(207,183,144,milk);dot(207,183,136,lagoon);dot(207,183,130,'#2b345f')
  times(20,i=>{let a=angle+i*TAU/20;dot(207+139*sin(a),183-139*cos(a),4,i%2?lagoon:ink)})
  times(12,i=>{let a=t*.47+i*2.4,r=49+13*(i%5);dot(207+r*sin(a),183+r*cos(a),4+i%7,'#9edbfa60')})
  for(let n of order.slice(k)){
   if(n===hand?.n)continue
   let [x,y]=pos(n)
   if(easy&&n===order[k])glow(x,y,54,'#ffe374')
   sock(x,y,n,.94,.23*sin(angle*2+n))
  }
  mark(207,183,66,t)
  card(492,93,146,126,paper)
  text('Find me',493,53,20,ink);sock(493,107,order[k]??0,1.19)
  let soft=hand&&hand.x>409&&hand.y>180
  if(soft)glow(494,236,104,'#fff28c')
  oval(493,242,87,31,ink);oval(493,238,80,22,auburn)
  order.slice(0,k).forEach((n,i)=>sock(449+31*(i%4),231-12*floor(i/4)-(i===k-1?48*age:0),n,.65,sin(i)*.5))
  R(412,241,162,84,ink,16);R(418,245,150,74,wood,12)
  times(4,j=>times(6,i=>R(420+i*24,253+j*15,21,12,(i+j)%2?honey:paper,4)))
  R(405,238,175,12,soft?aqua:honey,7);dots(8,k,493,339,19,5)
  if(hand)sock(hand.x,hand.y-12,hand.n,1.23,.13*sin(t*8))
  say(k+' / 8  ·  '+(soft?'Release here':'Find the '+['pink','yellow','mint','blue'][color(order[k]??0)]+(order[k]<4?' stripe':' heart')))
 }}
})

// 201. Each cap takes a different number of beats to reach its apex.
// Players can plan at their own pace, then run the shared choreography.
chapter({timed:false,title:'Caps in the air',group:6,venue:17,icon:'🎓',
 art:'.......C......./.....CCBCC...../...CCBBjjBCC.../.CCBjjBBjjBBCC./CBBjjBBBBBBByBC/CCBBBCBBBBByBCC/..CCBBBBBCC.y../...CBCCCBC..y../...CjjjjBC..z../...CBBBBC..oyo./....CCCC.......',
 tags:'graduation graduated caps diploma school friends class seniors commencement senior year last day',
 clues:'graduation|graduated|we graduated|you graduated|i graduated|graduation day|commencement|senior year|graduation caps|last day of school|class of',
 example:'At graduation I threw my cap behind the row of chairs. You handed me yours for the photo and went looking for mine in the grass.',
 story:'The class has agreed to meet at the top of the sky.',ending:'For one beat the caps hang together above the stadium.',
 goal:'Tap to change each launch beat. Launch plus rise must match the number below. Press Toss. Finish three rounds.',
 demo:[[.51,126,251],[1.03,126,251],[1.63,473,251],[2.21,493,315]]},
 ({say,good,miss,win,note,easy,mark})=>{
 const flights=[[1,3,2],[2,1,3,4],[4,2,3,1]],targets=[4,5,6]
 let row=0,launch=[1,1,1],time=0,pause=0,tried=false,beat=-1
 const n=()=>launch.length,goal=()=>targets[row],rise=i=>flights[row][i],
 xOf=i=>300+524/n()*(i-(n()-1)/2),ok=i=>launch[i]+rise(i)===goal()
 function run(){time=.001;beat=-1}
 return {tap(x,y){
  if(time||pause)return
  if(hit(x,y,490,317,162,65)){run();return}
  let i=launch.findIndex((_,j)=>hit(x,y,xOf(j),180,524/n(),205))
  if(i<0)return miss(x,y,'Change the launch numbers below the caps')
  launch[i]=launch[i]%(goal()-1)+1;note(60+launch[i]*3,.22,0)
 },draw(t,d){
  if(pause&&d&&(pause=max(0,pause-d))===0){
   if(launch.every((_,i)=>ok(i))){
    if(row===2)win(300,78)
    else{row++;launch=flights[row].map(()=>1);tried=false}
   }
   time=0
  }
  if(time&&d&&!pause){
   time=min(goal(),time+d*2)
   if(floor(time)!==beat){beat=floor(time);note(60+beat*3,.18,0)}
   if(time===goal()){
    pause=1.03;tried=true
    let all=true
    launch.forEach((_,i)=>{if(ok(i))good(xOf(i),54,70+2*i,gold);else all=false})
    if(!all)miss(301,125,'Change the pink numbers, then toss again')
   }
  }
  let g=goal()
  bunting(t,-13)
  if(pause&&launch.every((_,i)=>ok(i)))confetti(t,76,4,12,588,215)
  times(n(),i=>{
   let x=xOf(i),delta=max(0,time-launch[i]),q=clamp(delta/rise(i),0,2),v=115-64*q*(2-q)
   oval(x,209,39,8,'#36162d80')
   pilot(x,211,1.28,q>0&&q<2?'cheer':'idle',i%2?-1:1,i%2===1)
   if(time){
    R(x-53,52,106,4,gold)
    if(pause&&ok(i))glow(x,51,59,'#ffe263')
    if(q>0&&q<2)times(3,j=>star(x+11*sin(t*8+j*2+i),v+26+11*j,5-j,gold))
   }else{
    badge(x,45,111,43,night)
    text('Rise '+rise(i),x,45,21,milk)
    R(x-2,68,5,20,gold)
   }
   at(x+9*sin(q*PI),v,1,()=>mark(0,0,74,t),q*PI*(i%2?-1:1))
   let marked=tried||easy
   button(x,251,min(142,514/n()-10),52,'Launch '+launch[i],marked?(ok(i)?aqua:pink):milk,19)
  })
  if(time){
   times(g,i=>{let x=224+(i-(g-1)/2)*45;gem(x,316,16,time>=i+1?gold:paper);text(i+1,x,315,16,ink)})
  }else tag('Launch + Rise = '+g,202,317,260,21)
  button(490,316,150,54,time?pause?'Peak!':'Rising':'Toss',time?paper:gold,22)
  say('Round '+(row+1)+' of 3  ·  '+(time?'The class is in the air':tried?'Change pink numbers to reach '+g:'Tap to set each launch beat'))
 }}
})
// 202. Match two independent features of a gift. Each paper color has a separate printed motif.
chapter({timed:false,title:'Every last present',group:2,venue:15,icon:'🎁',
 art:'..yy......yy../.y..y....y..y./.z..zy..yz..z./..zzzzzzzzzz../rrrrrryyrrrrrr/rphhhryyrhhhhr/RRRRRRzzRRRRRR/.mtttmyymtttm./.mtttmyymtttm./.mmttmyymttmm./.mmttmyymttmm./.MMMMMzzMMMMM.',
 tags:'presents wrapping christmas gift box holidays december christmas tree secret santa holiday gifts presents family',
 clues:'christmas presents|wrapping paper|gift box|wrapped gifts|christmas morning|secret santa|wrapped presents',
 example:'We used the Sunday comics for wrapping paper on Christmas morning. You saved the funny page with the dog for the smallest gift box.',
 story:'Someone shuffled the parcels for three families of triplets.',ending:'Every last present finds the right stocking.',
 goal:'Tap three presents matching both rules on the card. Check the paper and tag. Tap again to undo. Find three sets.',
 demo:[[.47,91,109],[1.24,365,109],[2.09,226,249]]},
 ({say,good,miss,win,easy,note,mark})=>{
 const boxes=[['00','11','02','20','01','12'],['00','01','11','22','10','21'],['01','12','00','11','20','21']]
 const X=i=>93+i%3*133,Y=i=>108+139*floor(i/3)
 let set=0,picks=[],pause=0,bad=0,hint=null
 function matches(a,feature){
  let group=new Set(a.map(i=>boxes[set][i][feature]))
  return !a.length||group.size===(set===feature?1:a.length)
 }
 function solve(a){
  if(!matches(a,0)||!matches(a,1))return null
  if(a.length===3)return a
  for(let i=0;i<6;i++)if(!a.includes(i)){
   let b=solve([...a,i]);if(b)return b
  }
  return null
 }
 function help(){
  let route=solve(picks)
  if(!route){picks=[];route=solve(picks);miss(511,224,'Those gifts clash. Try the glowing one.')}
  hint=route[picks.length]
 }
 if(easy)help()
 function box(x,y,c,j,sel,t,guide){
  let color=pastels[c],base=deep[c]
  oval(x,y+42,54,12,'#3a17277a')
  if(sel||guide){glow(x,y,76,guide?'#ffdc55':'#80efcf');badge(x,y,109,116,guide?gold:aqua)}
  R(x-43,y-20,86,68,ink,4);R(x-38,y-18,76,61,base);R(x-35,y-16,64,56,color)
  for(let s of [-1,1])for(let k=0;k<3;k++){
   let u=x+s*25,v=y-4+k*16
   if(c===0)dot(u,v,4,base)
   else if(c===1){R(u-4,v-4,9,8,base);R(u-2,v-2,5,4,paper)}
   else{R(u-6,v-2,12,4,base);R(u-2,v-6,4,12,base)}
  }
  R(x-48,y-29,96,22,ink,5);R(x-44,y-25,88,14,base,4);R(x-44,y-25,88,8,color,3)
  R(x-6,y-29,12,72,milk)
  for(let s of [-1,1]){
   oval(x+s*12,y-35,16,10,ink);oval(x+s*12,y-35,12,7,paper);oval(x+s*12,y-35,6,4,auburn)
  }
  dot(x,y-28,7,gold)
  badge(x,y+12,36,39,milk)
  if(j===0)heart(x,y+13,3.7,rose)
  else if(j===1)star(x,y+12,12,deep[4])
  else{dot(x,y+12,12,lagoon);dot(x,y+12,6,aqua)}
  if(sel){gem(x+35,y-28,13,aqua);check(x+35,y-28,.65)}
 }
 return {tap(x,y){
  if(pause||bad)return
  if(hit(x,y,507,305,128,59)){help();note(74,.3,0);return}
  let i=boxes[set].findIndex((_,j)=>hit(x,y,X(j),Y(j),125,131))
  if(i<0)return
  hint=null
  if(picks.includes(i)){picks.splice(picks.indexOf(i),1);note(53,.21,0)}
  else{picks.push(i);note(59+picks.length*4,.22,0)}
  if(picks.length===3){
   if(!matches(picks,0)||!matches(picks,1)){
    bad=.87
    let f=matches(picks,0)?1:0
    miss(x,y,(f?'Tags':'Papers')+(set===f?' need to match':' must all be different'))
   }else{pause=.93;good(X(i),Y(i),76,gold)}
  }else if(easy)help()
 },draw(t,d){
  if(d&&bad&&(bad=max(0,bad-d))===0){picks=[];if(easy)help()}
  if(d&&pause&&(pause=max(0,pause-d))===0){
   if(set===2)win()
   else{set++;picks=[];if(easy)help()}
  }
  floorboards(261)
  card(225,178,389,274,'#2a2545c9')
  for(let s of [-1,1]){
   holly(225+s*170,40,3)
   star(225+s*132,41,6+sin(t*4),gold)
  }
  boxes[set].forEach((p,i)=>{
   let selected=picks.includes(i)
   box(X(i)+(bad&&selected?5*sin(t*31):0),Y(i)-(selected?5:0)-(pause&&selected?10*sin(pause*PI):0),+p[0],+p[1],selected,t,hint===i)
  })
  card(511,147,141,230,paper)
  mark(511,68,58,t)
  for(let j=0;j<2;j++){
   text(j?'Tags':'Paper',511,114+60*j,20,plum)
   text(set===j?'All alike':'All different',511,141+60*j,18,ink)
  }
  dots(3,picks.length,510,235,27)
  button(509,306,126,55,'Hint',gold)
  say('Family '+(set+1)+' of 3  ·  '+(pause?'Perfect trio!':'Check both the wrapping and the tag'))
 }}
})
// 203. Two bands with independent inertia. No reaction window expires while switching hands.
chapter({title:'Two little rings',group:6,venue:13,icon:'💍',
 art:'....sswss..../...swjwjjs.../....jswsj..../.....jjj...../...yyyyyyy.../..ywzzzzzyz../.ywz.....zyz./.yz.......yz./.yz.......yz./.yz.......yz./..yz.....yz../...yz...yz.../....zzzzz....',
 tags:'engaged engagement ring proposal proposed marry marriage wedding anniversary yes jewelry diamond bands love forever',
 clues:'proposed|proposed to|proposal|got engaged|engagement ring|marry me|said yes|wedding rings|engagement|engaged|wedding band',
 example:'You proposed on the patch of grass where we first met. I said yes three times before you got the ring out of your pocket.',
 story:'The jeweler has left three tiny wishes on each band.',ending:'The last two stars meet just as you say yes.',
 goal:'Hold a band to turn its gem. Release just before the gold star so the gem coasts into place. Align three pairs.',
 demo:[[.52,169,181,169,181,.71],[1.75,430,168,430,168,.79]]},
 ({say,good,miss,win,easy,mark})=>{
 let k=0,angle=[-PI/2,-PI/2],speed=[0,0],lock=[false,false],held=-1,pause=0
 const target=[[0,-PI],[-PI*.93,-PI*1.73],[-PI*.5,-PI*2.75]],spin=i=>i?-1:1,
 radius=easy?.47:.33,diff=(x,y)=>atan2(sin(x-y),cos(x-y)),X=i=>i?431:169
 return {tap(x,y){
  let j=x>300?1:0
  if(lock[j])return miss(x,y,'Turn the other ring now')
  held=j
 },up(){held=-1},draw(t,d){
  if(d&&pause&&(pause=max(0,pause-d))===0){
   if(k===2)win()
   else{k++;lock.fill(false);held=-1}
  }
  for(let i=0;i<2;i++){
   if(lock[i]||!d)continue
   speed[i]+=(held===i?spin(i)*(easy?1.46:2.11)-speed[i]:-speed[i])*min(1,d*(held===i?10:7.8))
   angle[i]+=speed[i]*d
   if(held!==i&&speed[i]!==0&&abs(speed[i])<.15){
    speed[i]=0
    if(abs(diff(angle[i],target[k][i]))<=radius){
     lock[i]=true;angle[i]=target[k][i];good(X(i)+85*cos(angle[i]),170+85*sin(angle[i]),i?76:69,gold)
     if(lock.every(Boolean))pause=.78
    }else miss(X(i),167,'Hold again to turn a little farther')
   }
  }
  // Hinges, embossed velvet lining, and a shared latch.
  R(277,101,47,139,ink,5);R(280,103,40,132,wood)
  for(let y of [115,209]){
   R(281,y,38,20,gold);R(281,y+3,38,6,paper)
  }
  for(let i=0;i<2;i++){
   let x=X(i),y=171,q=target[k][i],u=x+89*cos(q),v=y+89*sin(q),p=angle[i],on=abs(diff(p+speed[i]/8,q))<radius
   card(x,y,225,225,lock[i]?'#24595d':plum)
   for(let sx of [-1,1])for(let sy of [-1,1]){
    R(x+sx*90-7,y+sy*88-2,14,4,wood);R(x+sx*90-2,y+sy*88-7,4,14,wood)
    star(x+sx*82,y+sy*80,6,honey)
   }
   dot(x,y,99,ink);dot(x,y,95,wood);dot(x,y,91,gold);dot(x,y,86,honey);dot(x,y,81,ink);dot(x,y,77,on&&held===i?lagoon:night)
   times(20,j=>{let a=p+j*TAU/20;R(x+88*cos(a)-3,y+88*sin(a)-3,6,6,j%2?paper:wood)})
   if(!lock[i]){
    times(16,j=>{let z=q-radius+radius*2*j/15;dot(x+89*cos(z),y+89*sin(z),10,on?aqua:gold)})
    glow(u,v,38,'#ffd852');star(u,v,19,ink);star(u,v,14,gold)
   }
   let j=x+89*cos(p),l=y+89*sin(p)
   gem(j,l,18,lock[i]?aqua:sky,deep[3]);star(j,l,10,milk)
   if(lock[i]){check(x,y,2,aqua);heart(x,y+42,3,pink)}
   else if(held===i){text(on?'Release':'Turning',x,y,21,on?aqua:milk);arrow(x,y+31,i?0:2,gold)}
   else{mark(x,y-15,61,t);text('Hold',x,y+34,20,milk)}
  }
  gem(300,170,17,honey);heart(300,169,3,rose)
  if(pause)times(12,i=>heart(300+201*cos(i*2.44),45+(i*23+t*72)%235,2.6,pink))
  dots(3,k+Number(!!pause),300,28,35,9)
  tag(pause?'A perfect match':'Bring each gem to its star',300,321,338)
  say('Pair '+(k+1)+' of 3  ·  '+(held<0?'Hold either band to turn it':'Release when the center turns green'))
 }}
})
// 204. Brass leaves slide over each other. Every tooth must be present exactly once.
chapter({timed:false,title:'Keys to our place',group:2,venue:0,icon:'🔐',
 art:'....yyyyy..../...yz...zy.../..yy.....yy../..yz.....zy../..yz.....zy../.mmmmmmmmmmm./.mttttttttmM./.mtttCCtttmM./.mttCCCCttmM./.mtttCCtttmM./.mtttCCtttmM./.MMMMMMMMMMM.',
 tags:'house front door apartment spare keys address neighbors housewarming moved house rented rent home key hallway',
 clues:'house keys|spare key|our keys|front door|housewarming|our address|apartment keys|got the keys',
 example:'You put our house keys on the same ring before we remembered we worked different hours. For a week our spare key lived in the toe of my boot.',
 story:'The little brass keys have come apart in the move.',ending:'The last key turns, and someone starts the kettle.',
 goal:'Tap pieces to fill the gold slots exactly once. Pink teeth stick out or overlap. Tap to remove. Make three keys.',
 demo:[[.55,107,200],[1.44,489,200],[2.84,300,198]]},
 ({say,good,miss,win,easy,note,mark})=>{
 const trays=[['1000101','0110100','0100010','1001100','0011010','1100001'],['1010001','0010100','0010110','1100001','0111000','1001000'],['0100011','1001000','0011001','0010100','0110100','1000011']]
 const goals=['1100111','1011100','1111111'],solutions=[[0,2],[1,5],[0,1,3]]
 let stage=0,selected=[],hold=0,hint=-1
 const X=i=>111+i%3*189,Y=i=>204+94*floor(i/3)
 const count=j=>selected.reduce((s,i)=>s+Number(trays[stage][i][j]),0)
 function help(){
  hint=selected.find(i=>!solutions[stage].includes(i))??solutions[stage].find(i=>!selected.includes(i))??-1
 }
 if(easy)help()
 function fragment(x,y,b,on){
  dot(x-56,y+7,18,ink);dot(x-56,y+7,14,on?aqua:gold);dot(x-56,y+7,7,ink)
  R(x-45,y-3,119,22,ink,3);R(x-45,y,116,13,on?lagoon:wood)
  R(x-45,y+1,116,5,on?aqua:gold)
  for(let i=0;i<7;i++){
   let u=x-42+i*16
   if(b[i]==='1'){R(u-1,y-24,16,24,ink);R(u+2,y-20,10,22,on?aqua:gold);R(u+2,y-20,10,4,milk)}
   else R(u+4,y-11,5,5,'#ffffff62')
  }
 }
 return {tap(x,y){
  if(hold)return
  if(hit(x,y,519,108,124,58)){help();note(72,.23,0);return}
  let i=trays[stage].findIndex((v,j)=>hit(x,y,X(j),Y(j),180,87))
  if(i<0)return
  hint=-1
  if(selected.includes(i)){selected.splice(selected.indexOf(i),1);note(53,.2,0)}
  else{
   selected.push(i);note(61+2*selected.length,.21,0)
   if(times(7,j=>count(j)===+goals[stage][j]).every(Boolean)){hold=.88;good(224,88,76,gold)}
   else if(times(7,j=>count(j)>+goals[stage][j]).some(Boolean))miss(x,y,'Remove a piece with a pink tooth')
  }
  if(easy)help()
 },draw(t,d){
  if(hold&&d&&(hold=max(0,hold-d))===0){
   if(stage===2)win(224,88)
   else{stage++;selected=[];if(easy)help()}
  }
  card(227,86,391,123,night)
  R(146,118,235,10,'#24173488',4)
  times(13,i=>R(85+i*24,133,8,3,'#daa46688'))
  gem(92,91,44,gold);dot(92,89,22,ink);dot(92,89,17,night)
  R(124,78,269,38,ink,6);R(124,82,263,29,wood,4);R(124,82,263,15,gold)
  times(7,j=>{
   let x=137+36*j,n=count(j),target=+goals[stage][j]
   let c=n>target?pink:n===target?aqua:gold
   if(!target&&!n){R(x+7,62,11,6,'#f4ca9667');return}
   R(x-3,39,35,43,ink,4);R(x+1,43,27,43,c,4)
   if(!n){R(x+6,48,17,35,night);star(x+14,62,5,gold)}
   else if(n===target)check(x+14,62,.71)
   else text('×',x+14,63,23,ink)
  })
  if(hold){glow(92,90,57,'#ffc65d');heart(92,89,4,rose)}
  else R(167,103,167,4,'#ffe297')
  tag('Key '+(stage+1)+' of 3',515,48,123,19)
  button(515,110,120,52,'Hint',gold)
  trays[stage].forEach((p,i)=>{
   let x=X(i),y=Y(i),on=selected.includes(i)
   badge(x,y,171,78,hint===i?wood:on?lagoon:plum)
   for(let a of [-1,1]){R(x+71*a,y+25,4,4,honey);R(x+71*a,y-29,4,4,honey)}
   if(hint===i){glow(x,y,56,'#ffcd60');arrow(x,y-34,1,gold,.74)}
   fragment(x,y+3,p,on)
  })
  say('Key '+(stage+1)+' of 3  ·  '+(hint>=0?(selected.includes(hint)?'Remove the marked piece':'Try the marked piece'):hold?'It fits!':'Fill every gold slot once'))
 }}
})
// 205. Two different countdowns. Memorize the hidden balloons or ask a friend to shine the lights again.
chapter({title:'Ten seconds to midnight',group:6,venue:3,icon:'🎈',
 art:'....rRRR...../..rphhhPRR.../.rwwhhhhhRR../.pwhhhhhhrR../.pwhhhhhrRR../.phhhhrrrRR../.rhhhrrrrRD../..rhhrRRRD.../...rrRRRD..../.....RR....../....rrr....../.....w......./......w....../.....w.......',
 tags:'new year years countdown midnight eve balloons confetti january party celebration fireworks december holiday',
 clues:'new years eve|new year|countdown|midnight on|midnight fireworks|happy new year|new years party',
 example:'The balloons came loose during our New Year’s Eve countdown and got caught in the ceiling fan. At midnight you were still standing on a chair with a wooden spoon.',
 story:'Tonight the last balloon brings in the new year.',ending:'The city lights up a whole second before our watches.',
 goal:'Tap balloons from 5 to 1, then from 10 to 1. When numbers fade, tap Peek to light them up.',
 demo:[[.58,102,130],[1.26,396,130],[2.03,202,130],[2.9,498,130]]},
 ({say,good,miss,win,note,easy,mark})=>{
 let roundNo=0,next=5,light=0,wait=0,started=false,burst=[],pop=0
 const values=[[5,3,1,4,2],[4,7,1,9,6,2,10,5,8,3]],X=(i,t)=>100+100*(i%5)+7*sin(1.6*t+i*4),Y=(i,t)=>roundNo?91+floor(i/5)*121+6*sin(2*t+i*2):140+9*sin(2*t+i*2)
 let phase=0
 return {tap(x,y){
  if(wait||pop>.13)return
  if(roundNo&&hit(x,y,476,314,145,64)){light=easy?5:2.45;note(74,.26,0);return}
  let i=values[roundNo].findIndex((v,j)=>v<=next&&hypot(X(j,phase)-x,Y(j,phase)-y)<51)
  if(i<0)return
  if(values[roundNo][i]!==next){light=1.67;return miss(x,y,'Find number '+next+' first')}
  good(X(i,phase),Y(i,phase),81-next*2,pastels[i%6]);burst.push({x,y,i,age:0});pop=.2
  if(!started){started=true;light=easy?9:2.74}
  if(--next===0)wait=.94
 },draw(t,d){
  phase=t;light=max(0,light-d);pop=max(0,pop-d)
  if(wait&&d&&(wait=max(0,wait-d))===0){
   if(roundNo)win()
   else{roundNo=1;next=10;started=false;burst=[];light=0}
  }
  bunting(t,-6)
  values[roundNo].forEach((v,i)=>{
   if(v>next)return
   let x=X(i,t),y=Y(i,t),c=pastels[i%6]
   times(13,j=>R(x+4*sin(j*.7+t*4)-1,y+42+j*3,3,4,milk))
   poly(ink,x,y+33,x-8,y+50,x+8,y+50);poly(c,x,y+33,x-5,y+47,x+5,y+47)
   oval(x,y,40,46,ink);oval(x,y,37,43,deep[i%6]);oval(x-3,y-4,33,38,c)
   R(x-23,y-26,12,5,milk);R(x-26,y-21,5,11,milk)
   if(!roundNo||!started||light>0||easy)text(v,x+1,y+2,29,ink)
   else heart(x,y,3.7,deep[i%6])
  })
  burst=burst.filter(p=>{
   p.age+=d;let h=p.age;if(h>1)return false
   times(28,i=>{let a=i*2.4,r=(75+i%5*22)*h,x=p.x+sin(a)*r,y=p.y+cos(a)*r+88*h*h
    R(x,y,6,9-6*h,pastels[(i+p.i)%6])
   });return true
  })
  if(wait){
   if(roundNo){
    for(let j=0;j<4;j++){
     let x=76+j*149,y=85+67*(j%2),p=1-wait/.94,r=92*sin(p*1.5)
     times(18,i=>{let a=i*TAU/18;star(x+r*sin(a),y+r*cos(a)+45*p*p,3+4*wait,pastels[(j+i)%6])})
     glow(x,y,50*wait,'#fff3a9')
    }
   }
   glow(300,157,94,'#ffe14a');tag(roundNo?'Happy New Year!':'Here we go!',300,157,253,23)
  }
  if(!roundNo){pair(300,306,64,1.32,t,true);pet(300,306,1.1)}
  else button(474,315,139,54,'Peek',light?aqua:gold)
  tag('Next   '+(next||'★'),roundNo?176:300,roundNo?316:330,165,22)
  say(next?'Tap '+next+(roundNo?'  ·  Peek for another look':'  ·  Count down from five'):'A little confetti for everyone')
 }}
})
})();

const common=new Set(words('the that her his our and a with you for on two from off them was it like how us what knew much we just all can will would has when there other not but about only out very said know your made still its i me own took to have got by in is but had first our were even this over so back after my let more my be she he their at one until no because did then kept time every next together up down put last an before never could into little day same ever around been home want again went between saw told everything through side way right night ago stayed'));
const norms=s=>words(s).join(' '),give=(s)=>new Set(words(s).filter(w=>w.length>2&&!common.has(w)));
// Topic phrases are weighed before single-word tags. Details such as the day of the week carry little weight.
for(const [id,topics] of Object.entries({
 0:'shooting hoops|basket ball|hoop|free throws|shot a three|at the buzzer|three pointer|at the rec center',
 4:'tennis lessons|tennis practice|tennis match|tennis court|played tennis',
 17:'flew together|airplane window|departures|departure gate|our first flight',
 27:'train station|last train|missed our train|railway station',
 51:'played the piano|piano lesson|piano recital|piano practice|piano keys|played a song',
 57:'snowman|snowball|built a snowman|snow angels|snow day',
 70:'first coffee|coffee together|coffee shop|iced coffee|cappuccino|at the cafe',
 74:'bowl of ramen|ate ramen|late night ramen|ramen restaurant',
 77:'took a picture|group picture|family photo|photo booth|posing for|silly pictures',
 86:'bought me flowers|gave me flowers|sent flowers|flower shop|picked flowers',
 102:'new cat|our kitten|orange tabby|adopted a cat|found a kitten|our cat',
 103:'walking in the rain|in the rain|walked in the rain|caught in the rain|shared an umbrella',
 104:'video chat|phone calls|called me|called you|miss him|miss her|different time zones',
 105:'there for me|took care of me|tucked me in|sat with me|needed a hug|sick in bed',
 114:'squash practice|played squash|squash court',
 186:'first dance|prom date|dance lesson|wedding dance',
 192:'blown out the candles|blowing out the candles|birthday wish|blew the candles',
 201:'our graduation|graduation ceremony|cap and gown|finishing school|graduating|grad ceremony',
 203:'got married|married|marriage|our vows|exchanged rings|our anniversary|wedding anniversary|our first anniversary',
 205:'new years eve|new year’s eve|happy new year|midnight on new years'
}))if(games[id])clues[id]=(clues[id]||'')+'|'+topics
const idx=games.map(g=>({keys:[...new Set((clues[g.id]||'').split('|').map(norms).filter(Boolean))],tags:give(g.tags),memo:give(g.example)}));
let freq={};for(let m of idx)for(let k of new Set([...m.tags,...m.keys]))freq[k]=(freq[k]||0)+1;
// Resolve from the two fields already carried in every link. No mutable shared game definitions.
const studioLooks=new Map(), studioMemo=new Map()
const flavorBook={
 strawberry:['Strawberry','#ff5570','#b31845','strawberr(?:y|ies)|strawbery|草莓'],
 blueberry:['Blueberry','#7983e5','#36316b','blueberr(?:y|ies)|蓝莓'],
 raspberry:['Raspberry','#e63773','#881644','raspberr(?:y|ies)|覆盆子'],
 cherry:['Cherry','#ed2344','#8d0a33','cherr(?:y|ies)|樱桃'],
 peach:['Peach','#ffac78','#e6535f','peach(?:es)?|桃子'],
 mango:['Mango','#ffc441','#eb7216','mango(?:es|s)?|芒果'],
 lemon:['Lemon','#ffe955','#db8c16','lemons?|柠檬'],
 orange:['Orange','#ff9f21','#cc4b10','oranges?|mandarins?|橙子'],
 apple:['Apple','#f64a43','#9e1b38','apples?|苹果'],
 banana:['Banana','#ffe577','#db9122','bananas?|香蕉'],
 grape:['Grape','#ae77e5','#572d88','grapes?|葡萄'],
 watermelon:['Watermelon','#ff6862','#d43047','watermelons?|西瓜'],
 pear:['Pear','#c0da4d','#639740','pears?|梨子'],
 kiwi:['Kiwi','#abda52','#66943a','kiwis?|猕猴桃'],
 cocoa:['Chocolate','#99503c','#492031','chocolates?|choc(?:o)?|choclate|chocola(?:t|te)y|cocoa|巧克力'],
 matcha:['Matcha','#a6cc65','#537635','matcha|green tea|抹茶'],
 pistachio:['Pistachio','#c4db89','#79923e','pistachios?|开心果'],
 vanilla:['Vanilla','#fff1c9','#dfaa72','vanilla|香草'],
 mint:['Mint','#81e1bd','#2d907e','mint(?:y)?|薄荷'],
 caramel:['Caramel','#e29440','#9b411b','(?:salted )?caramel|toffee|焦糖'],
 coffee:['Coffee','#b66d46','#70321d','coffee|espresso|cappuccino|拿铁|咖啡'],
 taro:['Taro','#c79ae4','#8257b8','taro|ube|芋泥'],
 oreo:['Cookies & cream','#ddd2c6','#463644','oreos?|cookies (?:and )?cream'],
 peanut:['Peanut butter','#d49451','#92541d','peanut butter|花生酱'],
 coconut:['Coconut','#fff9ea','#c9996d','coconuts?|椰子']
}
const playersBook={
 clarinet:['Clarinet','clarinets?|clarinett?ist|clarinette|单簧管|黑管'],
 flute:['Flute','flutes?|flutist|flautist|长笛'],
 oboe:['Oboe','oboes?|oboist|双簧管'],
 recorder:['Recorder','(?:play|playing|played|learned) (?:a |the |my )?recorder|recorder (?:lesson|recital)|竖笛'],
 sax:['Saxophone','(?:alto |tenor |baritone )?sax(?:ophone|ophonist)?|萨克斯'],
 trumpet:['Trumpet','trumpets?|trumpeter|小号'],
 trombone:['Trombone','trombones?|trombonist|长号'],
 violin:['Violin','violins?|violinist|fiddle|小提琴'],
 viola:['Viola','violas?|violist|中提琴'],
 cello:['Cello','cellos?|cellist|大提琴'],
 electric:['Electric guitar','electric guitar|电吉他'],
 bass:['Bass guitar','bass guitar|electric bass|playing bass|贝斯'],
 guitar:['Guitar','(?:acoustic )?guitars?|guitarist|吉他'],
 ukulele:['Ukulele','ukuleles?|ukelele|尤克里里'],
 harp:['Harp','harps?|harpist|竖琴'],
 piano:['Piano','pianos?|pianist|钢琴']
}
// Each entry names a playable variation. The same key drives the editor,
// preview, game pieces and the recipient's copy, including offline replays.
const secondCollection={
 pet:[
 ['corgi','Corgi','corgis?|柯基'],['golden','Golden retriever','golden retrievers?|golden pups?|golden puppies|金毛'],['shiba','Shiba','shibas?|shiba inu|柴犬'],['husky','Husky','husk(?:y|ies)|哈士奇'],['pandaDog','Border collie','border collies?|边牧'],['spot','Dalmatian','dalmatians?|斑点狗'],['beagle','Beagle','beagles?|比格犬'],['pug','Pug','pugs?|巴哥犬'],['lab','Labrador','labradors?|lab|拉布拉多'],['poodle','Poodle','poodles?|maltipoo|goldendoodle|labradoodle|贵宾犬'],['hound','Dachshund','dachshunds?|sausage dogs?|腊肠犬'],['dog','Puppy','pupp(?:y|ies)|pups?|dogs?|doggy|doggie|小狗|狗狗|遛狗']
 ],
 animal:[
 ['tabby','Orange tabby','(?:orange|ginger) (?:cats?|kittens?|tabby)|tabb(?:y|ies)|橘猫'],['tux','Tuxedo cat','tuxedo (?:cats?|kittens?)|black and white cat|奶牛猫'],['siamese','Siamese cat','siamese|暹罗猫'],['calico','Calico cat','calicos?|三花猫'],['black','Black cat','black (?:cats?|kittens?)|黑猫'],['cat','Kitten','kittens?|cats?|kitt(?:y|ies)|小猫|猫咪'],['rabbit','Bunny','rabbits?|bunn(?:y|ies)|小兔|兔子'],['hamster','Hamster','hamsters?|仓鼠'],['panda','Panda','pandas?|熊猫'],['koala','Koala','koalas?|考拉'],['fox','Fox','fox(?:es)?|狐狸'],['otter','Otter','otters?|水獭'],['seal','Seal','baby seals?|sea lions?|seals|海豹'],['penguin','Penguin','penguins?|企鹅'],['owl','Owl','owls?|猫头鹰'],['parrot','Parrot','parrots?|parakeets?|budgies?|鹦鹉'],['duck','Duckling','ducks?|ducklings?|小鸭'],['bear','Bear','grizzly|polar bears?|bear cubs?|bears|棕熊']
 ],
 road:[
 ['camper','Camper','camper ?vans?|campers?|rv trip|motorhomes?|van life|房车'],['convertible','Convertible','convertibles?|open top car|top down|敞篷车'],['coupe','Sports car','sports cars?|race ?cars?|racing cars?|跑车'],['jeep','Off-roader','jeeps?|off road|four wheeling|suvs?|越野车'],['taxi','Taxi','taxi(?:s|cab)?|cabs?|uber|lyft|出租车'],['truck','Pickup','pickup trucks?|pick up truck|皮卡'],['sedan','Road trip','road ?trips?|long drive|driving lesson|first car|driving home|long car ride|drove home|自驾游']
 ],
 bus:[['school','School bus','school (?:bus|trip)|校车'],['double','Double-decker','double decker|london bus|双层巴士'],['coach','Coach','coach trip|greyhound bus|tour bus|airport shuttle|长途巴士'],['city','Night bus','bus rides?|night bus|city bus|last bus|on the bus|bus stop|公交车|巴士']],
 sea:[['starfish','Starfish','starfish|sea stars?|海星'],['glass','Sea glass','sea ?glass|beach glass|海玻璃'],['shell','Seashell','sea ?shells?|scallop shells?|shell collecting|贝壳'],['conch','Conch','conch(?:es)?|spiral shells?|海螺'],['dollar','Sand dollar','sand dollars?|沙钱'],['pearl','Pearl','oyster shells?|pearl diving|珍珠贝']],
 fish:[['koi','Koi','koi(?: carp)?|锦鲤'],['goldfish','Goldfish','goldfish|金鱼'],['clown','Clownfish','clown ?fish|小丑鱼'],['blue','Blue tang','blue tangs?|蓝唐王鱼'],['trout','Trout','(?:rainbow )?trout|fly fishing|鳟鱼'],['bass','Bass','bass fishing|fishing for bass|largemouth bass|鲈鱼'],['salmon','Salmon','salmon fishing|salmon run|fishing for salmon|钓鲑鱼']],
 bowl:[['ramen','Ramen','ramen|tonkotsu|拉面'],['pho','Pho','pho|越南粉'],['udon','Udon','udon|乌冬'],['laksa','Laksa','laksa|叻沙'],['hotpot','Hot pot','hot ?pot|shabu shabu|火锅'],['curry','Curry','curry|咖喱'],['tomato','Tomato soup','tomato soup|tomato bisque|番茄汤'],['miso','Miso soup','miso soup|味噌汤'],['pumpkin','Pumpkin soup','pumpkin soup|butternut squash soup|南瓜汤'],['noodle','Noodles','noodle soup|instant noodles|cup noodles|泡面']],
 playball:[['beach','Beach ball','beach balls?|沙滩球'],['volley','Volleyball','volley ?ball|排球'],['football','Football','soccer juggling|football juggling|soccer keep ups|kick ups|颠球'],['balloon','Balloon','balloon volleyball|balloon game|keep the balloon up|拍气球']],
 pairs:[['christmas','Christmas market','christmas markets?|christmas stockings?|christmas shopping|stocking stuffers?|secret santa|圣诞集市'],['toys','Toy shop','toy stores?|toy shops?|plushies|stuffed animals|claw machines?|抓娃娃'],['bakery','Pastry case','pastry shops?|bakeries|bakery dates?|patisserie|面包店'],['zoo','Zoo tickets','zoo trip|at the zoo|went to the zoo|zoo date|动物园'],['aquarium','Aquarium','aquariums?|oceanariums?|水族馆'],['garden','Flower market','flower shops?|flower markets?|florists?|花店'],['orchestra','Orchestra','orchestra concerts?|orchestra rehearsal|symphony orchestra|交响乐团'],['market','Fruit market','fruit stands?|fruit markets?|farmers markets?|水果摊'],['cafe','Tea room','afternoon tea|high tea|tea party|下午茶'],['festival','Food festival','food festivals?|food fairs?|food courts?|美食节']],
 sky:[['heart','Heart','heart shaped stars|heart constellation|heart in the stars|valentines? night|星星爱心'],['dipper','Big Dipper','big dipper|ursa major|plough constellation|北斗七星'],['kite','Kite','kite constellation|kite in the stars|风筝星座'],['whale','Whale','whale constellation|whale in the stars|鲸鱼星座'],['crown','Crown','crown constellation|northern crown|corona borealis|北冕座'],['butterfly','Butterfly','butterfly constellation|butterfly in the stars|蝴蝶星座']]
}
const skyPaths={
 heart:[[302,287],[164,211],[119,108],[204,52],[300,116],[398,52],[480,108],[437,211]],
 dipper:[[90,90],[154,59],[226,89],[283,145],[456,113],[417,224],[305,236]],
 kite:[[300,35],[437,113],[310,211],[178,118],[300,119],[339,264],[256,280],[180,314]],
 whale:[[94,81],[160,134],[276,100],[408,96],[486,179],[406,257],[226,235],[155,192]],
 crown:[[138,256],[89,84],[211,171],[300,55],[389,171],[512,84],[462,256],[300,271]],
 butterfly:[[300,182],[186,51],[93,126],[170,257],[292,282],[431,259],[505,114],[414,55]]
}
const skyEdges={butterfly:[[0,1],[1,2],[2,0],[0,3],[3,4],[4,5],[5,0],[0,6],[6,7],[7,0],[0,4]],dipper:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],kite:[[0,1],[1,2],[2,3],[3,0],[0,4],[3,4],[1,4],[2,4],[2,5],[5,6],[6,7]]}
const pairArt={
 christmas:'bake:ginger:caramel flower:rose:red bake:cookie:chip drink:cocoa:cocoa road:camper:green',
 toys:'animal:rabbit pet:corgi animal:panda animal:penguin animal:tabby',
 bakery:'bake:waffle:caramel bake:donut:strawberry bake:croissant:caramel bake:cookie:chip bake:cupcake:vanilla',
 zoo:'animal:panda animal:koala animal:fox animal:parrot animal:penguin',
 aquarium:'fish:koi fish:blue sea:starfish fish:clown animal:seal',
 garden:'flower:tulip:pink flower:daisy:white flower:rose:red flower:sunflower:yellow flower:lavender:purple',
 orchestra:'music:violin music:trumpet music:clarinet music:harp music:piano',
 market:'fruit:apple:apple fruit:banana:banana fruit:grape:grape fruit:watermelon:watermelon fruit:strawberry:strawberry',
 cafe:'bake:macaron:raspberry bake:croissant:caramel drink:tea:lemon cake:cake:strawberry bake:cookie:chip',
 festival:'diner:sushi diner:burger diner:dumpling diner:fries diner:taco'
}
function pairPiece(k,i){
 const [kind,key,flavor='']=pairArt[k].split(' ')[i].split(':')
 return {kind,key,flavor}
}
const soupColors={
 ramen:['#dd783c','#a63e2e','#fff1a5'],pho:['#bd844a','#6f3825','#fff6df'],udon:['#ba5a2d','#743523','#ffedcc'],laksa:['#ff682a','#a42e21','#ffe3af'],hotpot:['#cb3426','#871b2f','#ff7a36'],curry:['#cc711e','#8d401f','#f3bd55'],tomato:['#da3024','#911344','#fa7249'],miso:['#d5a56e','#a86637','#fff0db'],pumpkin:['#ffa729','#be661d','#ffdb70'],noodle:['#e18c29','#944929','#ffef80']
}
function starLinks(k){
 return skyEdges[k]||skyPaths[k].map((p,i,a)=>[i,(i+1)%a.length])
}

function studioRead(m){
 const body=normalize(m.body||''),place=normalize(m.place||''),memo=body+'|'+place
 if(studioMemo.has(memo))return studioMemo.get(memo)
 let src=(body+' '+place).replace(/\b(?:playnig|playign|palying)\b/g,'playing').replace(/\b(?:icecream|icecreams|ice creem)\b/g,'ice cream').replace(/\bten+n+i+s+\b/g,'tennis')
 const pos=rx=>{
  let out=-1
  for(const a of src.matchAll(new RegExp('(?:^| )('+rx.split('|').filter(v=>!/[一-龥]/.test(v)).join('|')+')(?= |$)','g'))){
   const i=a.index+(a[0].startsWith(' ')?1:0)
   if(/(?:^| )(?:no|not|never|skipped|hate|hated|without|instead of|didnt|dont|couldnt|wasnt|allergic to)(?: (?:play|playing|eat|eating|like|have|a|the|any|want|some|try|our|my)){0,4} $/.test(src.slice(0,i)))continue
   out=i;break
  }
  for(const v of rx.split('|'))if(/[一-龥]/.test(v)&&src.includes(v))out=src.indexOf(v)
  return out
 }
 const list=[]
 function addLook(id,kind,key,label,at,base,flavor='',title,story,ending,goal){
  if(at<0)return
  const code=kind+'_'+key+'_'+flavor
  const look={id,kind,key,label,flavor,code,title,story,ending,goal,badge:'@'+code}
  const verb=/\b(?:play(?:ing|ed)?|practice[d]?|practicing|learned|taught|baking|baked|making|made|eat|ate|ordered|shared|bought|picked|picking|drank|tried|cooked|played with)(?: (?:a|the|our|my|your|some|first|favorite|warm|fresh|hot|cold|dark|two)){0,3} $/.test(src.slice(0,at))
  const performing=['court','music','playball'].includes(kind)&&(
   /\b(?:play(?:ing|ed)?|practicing|practiced|learning|learned|rehearsing|rehearsed|performing|performed)(?: (?:a|the|our|my|your|first|some)){0,3} $/.test(src.slice(0,at))||
   /^[^ ]+(?: [^ ]+)? (?:match|recital|lesson|practice|tournament|concert|game)\b/.test(src.slice(at)))
  const portrait=id===89&&/\b(?:(?:photos?|pictures?|portraits?) of|saw|watching|watched|photographed|see)(?: (?:a|the|our|my|your|some|baby|little)){0,3} $/.test(src.slice(0,at))
  list.push({look,priority:base+(performing||portrait?24:verb?10:0)+(at<body.length?2:0)-at*.0001})
  studioLooks.set(code,look)
 }
 const court=(id,key,name,rx,title,story,ending)=>addLook(id,'court',key,name,pos(rx),31,'',title,story,ending)
 court(108,'pong','Ping-pong','ping ?pong|table ?tennis|乒乓球','Ping-pong after hours','One white ball, two paddles and a table all to ourselves.','Five points later, we’re still laughing about that last bounce.')
 if(!/\b(?:butternut|acorn|spaghetti|summer|roasted|pumpkin|zucchini) squash\b|\bsquash (?:soup|juice|recipe|salad|pie)\b/.test(src))
 court(114,'squash','Squash','squash|sqaush|sqush|壁球','Squash · Nick the corner','The court is quiet enough to hear the double yellow dot hit the wall.','One last boast, then we sit against the glass to cool down.')
 court(4,'bird','Badminton','bad ?mint[oa]n|badmitton|badm[i]?ton|shuttlecocks?|羽毛球','Badminton at dusk','A feather catches the light above the net. Can you keep the shuttle up?','We leave with a frayed shuttle and a new record.')
 court(4,'pickle','Pickleball','pickle ?ball|匹克球','Pickleball doubles','Two paddles and a ball bright as a lemon.','One last paddle tap before we leave the court.')
 court(4,'padel','Padel','padel|paddle tennis|板式网球','Padel under glass','Our reflections are playing doubles on the glass.','The lights click off one court at a time.')
 if(!/\b(?:table|paddle) tennis\b|\btennis (?:shoes|bracelet|sneakers)\b/.test(src))
 court(4,'tennis','Tennis','tennis|tenis|网球','Tennis · One more rally','The new balls still smell like the inside of the can.','The last rally outlasted the sunset.')
 for(const [key,[name,rx]] of Object.entries(playersBook)){
  const i=pos(rx)
  if(i<0)continue
  if(key==='guitar'&&/\b(?:bass|electric) guitar/.test(src))continue
  addLook(51,'music',key,name,i,30,'',name+' · Our duet','I’ll play the accompaniment. Take the melody on '+name.toLowerCase()+'.','The last note fades. I can still hear your part.','Tap to begin. Play the matching pad as each note crosses gold. Hit six of eight in both phrases.')
 }
 const tastes=Object.entries(flavorBook).map(([k,v])=>[k,pos(v[3])]).filter(([,i])=>i>=0)
 const fruit=tastes.filter(([k])=>Object.keys(flavorBook).indexOf(k)<14)
 for(const [k,i] of fruit){
  if(k==='cherry'&&/cherry blossoms?/.test(src))continue
  if(k==='apple'&&/\bapple (?:store|music|watch|pay|pencil|tv)\b/.test(src)||k==='orange'&&!/\boranges\b|橙子|\b(?:peel|picked|ate|fruit|slice|eating|orange juice|orange grove)\b/.test(src))continue
  const label=flavorBook[k][0]
  addLook(174,'fruit',k,label,i,/\b(?:orchard|patch|picking|picked)\b/.test(src)?27:16,k,label+' garden','A little snail is helping us bring in the '+label.toLowerCase()+' harvest.','The last saucer is for the two of us.','Tap next to the snail to move. Push each '+label.toLowerCase()+' onto a saucer. Clear three gardens.')
 }
 const flavor=(i,def)=>tastes.filter(([,j])=>j>=i-31&&j<=i+22&&!/\b(?:then|after|before|while|also|with my|but)\b/.test(src.slice(Math.min(i,j),Math.max(i,j)))).sort((a,b)=>Math.abs(a[1]-i)-Math.abs(b[1]-i))[0]?.[0]||def
 const choc=pos(flavorBook.cocoa[3])
 if(choc>=0&&!/^chocolate lab(?:rador)?s?\b/.test(src.slice(choc))&&!/\b(?:hot chocolate|hot cocoa|chocolate (?:milk|latte|chip cookies?))\b|热巧克力/.test(src)){
  const dipped=/\b(?:covered|dipped|dipping|fondue)\b/.test(src)&&fruit.length
  addLook(68,'bake',dipped?'dip':'bonbon','Chocolate',choc,dipped?32:18,dipped?fruit[0][0]:'cocoa',dipped?'Chocolate & '+flavorBook[fruit[0][0]][0].toLowerCase():'The chocolate box','Six little treats need a glossy chocolate coat.','One for you, one for me. Somehow there’s only one left.','Tap to begin. Tap each treat when its rim turns gold. An early tap resets that piece.')
 }
 for(const [key,label,rx,def] of [
 ['cookie','cookie','cookies?|cookiess|biscuits?|曲奇|饼干','butter'],['brownie','brownie','brownies?|布朗尼','cocoa'],['donut','donut','doughnuts?|donuts?|甜甜圈','strawberry'],['macaron','macaron','macarons?|马卡龙','raspberry'],['cupcake','cupcake','cupcakes?|muffins?|纸杯蛋糕','vanilla'],['waffle','waffle','waffles?|华夫饼','caramel'],['croissant','croissant','croissants?|可颂','caramel'],['pretzel','pretzel','pretzels?|椒盐卷饼','caramel'],['ginger','gingerbread','gingerbread|姜饼','caramel']]){
  const i=pos(rx);if(i<0||key==='cookie'&&/cookies (?:and )?cream|gingerbread cookies?/.test(src))continue
  let f=flavor(i,def)
  if(key==='cookie'&&/choc(?:olate)? chips?/.test(src))f='chip'
  const name=(f==='chip'?'Chocolate chip ':f===def?'':flavorBook[f][0]+' ')+label
  addLook(68,'bake',key,label,i,30,f,name[0].toUpperCase()+name.slice(1)+' kitchen','Six '+label+(key==='ginger'?' figures':'s')+' on the tray. Save the best one for me.','We share the warmest one on the walk home.','Tap to begin. Tap each treat when its rim turns gold. An early tap cools it down.')
 }
 for(const [id,key,rx] of [[72,'scoop','ice creams?|icecream|gelato|sundaes?|sorbet|froyo|frozen yogurt|soft serve|冰淇淋|冰激凌'],[73,'cake','cakes?|cheesecakes?|蛋糕']]){
  const i=pos(rx);if(i<0||key==='cake'&&/ice cream cake|cupcake|纸杯蛋糕/.test(src))continue
  const f=flavor(i,key==='cake'?'strawberry':'vanilla'),label=flavorBook[f][0]
  addLook(id,key,key,label,i,34,f,(!tastes.length?(id===72?'The ice cream counter':'One more slice'):label+(id===72?' ice cream':' cake')),id===72?'Your favorite scoop goes into every order. Watch the ticket from left to right.':'The cake is cool enough to decorate.',id===72?'Two spoons disappear into the last sundae.':'We cut a slice and share the frosting on the knife.',id===72?games[id].goal:'Trace the spiral, then tap the six circles to add the finishing touches.')
 }
 for(const [k,name,rx,f] of [['cocoa','Hot chocolate','hot chocolate|hot cocoa|chocolate milk|热巧克力','cocoa'],['matcha','Matcha','matcha|green tea|抹茶','matcha'],['latte','Latte','latte[s]?|cappuccinos?|拿铁','vanilla'],['coffee','Coffee','coffee[s]?|americano|espresso|咖啡','coffee'],['chai','Chai','chai|milk tea latte|masala tea','caramel'],['tea','Tea','tea|earl grey|茶','lemon'],['juice','Juice','juice|lemonade|果汁','orange']]){
  let i=pos(rx);if(i<0||/boba|bubble tea|milk tea|奶茶/.test(src)||k==='tea'&&/bubble tea|milk tea|boba|抹茶|奶茶|green tea/.test(src))continue
  const v=flavor(i,k==='juice'&&/lemonade/.test(src)?'lemon':f)
  addLook(70,'drink',k,name,i,k==='cocoa'?33:k==='tea'?15:k==='latte'||k==='juice'?26:19,v,(v!==f?flavorBook[v][0]+' '+name.toLowerCase():name)+' for two','We’ve got the window seat. Can you pour three cups of '+name.toLowerCase()+'?','I drew a heart in the mist on the window.')
 }
 for(const [key,name,rx] of [['hotdog','Hot dog','hot ?dogs?|热狗'],['sushi','Sushi','sushi|nigiri|maki|sashimi|寿司'],['burger','Burger','(?:cheese)?burgers?|hamburgers?|汉堡'],['taco','Taco','tacos?|墨西哥卷饼'],['dumpling','Dumpling','dumplings?|gyoza|包子|饺子'],['sandwich','Sandwich','sandwich(?:es)?|subs|三明治'],['fries','Fries','(?:french )?fries|薯条']]){
  addLook(74,'diner',key,name,pos(rx),28,'',name+' rush','Three hungry friends are waiting at our counter.','We split the last order on the way home.','Choose the picture below that matches an order above, then tap its customer. Serve seven orders.')
 }
 for(const [key,name,rx] of [['rose','Rose','roses?|玫瑰'],['tulip','Tulip','tulips?|郁金香'],['sunflower','Sunflower','sunflowers?|向日葵'],['daisy','Daisy','daisy|daisies|雏菊'],['lily','Lily','lily|lilies|百合花'],['sakura','Cherry blossom','cherry blossoms?|sakura|樱花'],['lavender','Lavender','lavender|薰衣草'],['peony','Peony','peony|peonies|牡丹'],['lotus','Lotus','lotus|荷花']]){
  const i=pos(rx)
  if(i<0||key==='rose'&&/\b(?:we|i|he|she|sun|moon|water|it|you|they) rose\b|rose (?:up|above|from|to|out|early|again|gold|wine)/.test(src))continue
  const color=src.slice(0,i).match(/\b(red|pink|white|yellow|purple|blue) $/)?.[1]||''
  const title=color?color[0].toUpperCase()+color.slice(1)+' '+name.toLowerCase():name
  addLook(86,'flower',key,name,i,key==='sakura'?34:24,color,title+' window','The first '+name.toLowerCase()+' bud is just about to open.','Three blooms lean toward your side of the window.')
 }
 const descriptor=at=>src.slice(0,at).match(/(?:^| )(red|blue|green|pink|white|black|yellow|orange|purple|silver|gold|brown) (?:little |tiny |old |new )?$/)?.[1]||''
 const capName=s=>s[0].toUpperCase()+s.slice(1)
 for(const [kind,rows] of Object.entries(secondCollection)){
  for(const [key,label,rx] of rows){
   const at=pos(rx)
   if(at<0)continue
   const word=label.toLowerCase(),color=descriptor(at)
   const title=color?capName(color)+' '+word:label
   const named=(id,power,title,story,ending,goal='',detail='')=>addLook(id,kind,key,label,at,power,detail,title,story,ending,goal)
   if(kind==='pet'){
    if((/\bhot dogs?\b/.test(src)&&key==='dog')||(key==='lab'&&!/labrador|(?:black|chocolate|yellow|golden) lab|拉布拉多/.test(src)))continue
    const bath=/\b(bath|bathed|bath time|muddy|mud|shampoo|washed|wash|grooming|dirty|puddle)\b|洗澡/.test(src)
    if(!bath){
     addLook(89,'animal',key,label,at,key==='dog'?17:28,color,title+' portraits','Those ears perk up every time the camera clicks.','We keep all three, even the one with the crooked ears.','Follow the pup with the lens. Tap the camera while the ring is gold. Take three portraits.')
    }else named(87,33,title+' bath time','One very muddy '+word+' is peeking over the tub.','A single shake and now we need towels too.','Rub each muddy patch until it bubbles. Tap the shower to rinse all six away.',color)
   }
   if(kind==='animal'){
    if(key==='cat'&&/\bcat (?:nap|eye)\b/.test(src))continue
    const bath=['cat','tabby','black','tux','calico','siamese'].includes(key)&&/\b(bath|bathed|muddy|shampoo|washed|grooming)\b|洗澡/.test(src)
    if(bath)addLook(87,'pet',key,label,at,key==='cat'?29:34,'',label+' bath time','Two paws, six muddy patches and a tub full of bubbles.','Dry at last, and already looking for the next adventure.')
    else named(89,key==='cat'?16:24,label+' portraits','Hold still for just one second, little '+word+'.','Three little portraits, tucked into the same pocket.','Slide the lens over the '+word+'. Tap the camera while the ring is gold. Take three portraits.')
   }
   if(kind==='bus')named(22,26,label+' express','The streetlights are blinking out, one by one.','We watch the last road sign slip past our window.','',color)
   if(kind==='road')named(19,24,title+' at dusk','We circled six stops on the map. The first one is glowing.','We park under the last streetlight and finish our song.','Drag to aim, then release to coast. Reach all six circles and avoid the red posts.',color)
   if(kind==='sea')named(90,26,label+' tide','Six little treasures are waiting in the shallows.','We leave the beach just as the tide covers our footprints.','Tap opposite corners to draw a net. Gather six treasures with three nets. Avoid both crabs.')
   if(kind==='fish'){
    const photo=/\b(?:aquarium|tank|photograph|photo|pictures?|watching|saw|watched|pond)\b/.test(src)||['clown','blue','goldfish','koi'].includes(key)&&!/\b(?:caught|catch|fish(?:ing|ed)?)\b/.test(src)
    if(photo)named(89,27,label+' in focus','Light from the water dances across the lens.','Three frames of a very quick swimmer.','Slide the lens over the fish. Tap the camera when the ring turns gold. Take three portraits.')
    else named(85,31,label+' on the line','A flash of silver just below the surface.','Three ripples head back into the deep end.')
   }
   if(kind==='bowl')named(75,29,label+' for two','Steam curls up from the '+word+'. It’s your turn to stir.','I slide the bigger bowl across the table to you.','Follow the glowing star around the pot. Switch direction each lap. Stir three laps.')
   if(kind==='pairs')named(57,28,label+' pairs','One quick look before the cards turn over.','Five pairs, and we each have a favorite.','Remember the pictures. Turn over two cards at a time to find all five pairs.')
   if(kind==='playball')named(15,key==='volley'?29:34,label+' at sunset','One more round before the last light slips away.','Five touches, and the sunset is still ours.','Tap to start. Tap again on the way down inside the gold band. Get five in a row.')
   if(kind==='sky')named(93,38,label+' in the stars','One point of light at a time, a familiar shape appears.','I’ll look for it again when we’re apart.','Follow the numbers from 1 to '+skyPaths[key].length+'. Tap the stars or slide between them.')
  }
 }
 const tea=pos('bubble tea|bobas?|milk teas?|pearl tea|tapioca tea|bubble milk tea|奶茶|珍珠奶茶')
 if(tea>=0){
  const f=flavor(tea,/brown sugar|黑糖/.test(src)?'caramel':'classic')
  const label=f==='classic'?'Milk tea':/brown sugar|黑糖/.test(src)?'Brown sugar boba':flavorBook[f][0]+' boba'
  addLook(84,'boba','cup',label,tea,36,f,label+' break','Six pearls are hiding under the ice.','We trade cups to see whose is sweeter.')
 }
 for(const [k,i] of fruit){
  if(!['watermelon','orange','lemon','kiwi','apple','pear','peach','mango'].includes(k))continue
  if(!/\b(?:slic(?:e|ing|ed|es)|cut(?:ting)?|chop(?:ped|ping)?|picnic)\b|切水果/.test(src))continue
  const label=flavorBook[k][0]
  addLook(76,'slice',k,label,i,32,k,label+' picnic','Three pieces of fruit for the picnic basket.','We split the last slice right down the middle.','Swipe along the dotted line through each fruit. Start beyond one edge and finish past the other.')
 }
 list.sort((a,b)=>b.priority-a.priority)
 const by=new Map()
 for(const {look} of list)if(!by.has(look.id))by.set(look.id,look)
 if(studioMemo.size>=100)studioMemo.clear()
 studioMemo.set(memo,by);return by
}
function studioSong(look){
 const n=Object.keys(playersBook).indexOf(look?.key)
 return n<0||look.key==='piano'?'0121321023123102':['0212321021303210','1021232032102310','2312010213202120','0123201321023210'][n%4]
}
function styledGame(g,v){
 if(!g||!v)return g
 if(v.key==='piano')return {...g,look:v,story:'The piano is waiting for a second pair of hands.',ending:'The last chord stays with us all the way home.'}
 return {...g,...(v.kind==='sky'?{demo:skyPaths[v.key].map(([x,y],i)=>[.55+.61*i,x,y])}:{}),title:v.title,story:v.story,ending:v.ending,goal:v.goal||g.goal,look:v,
  build(api){return g.build({...api,look:v})}}
}
function storyGame(m){
 const variants=studioRead(m),g=styledGame(games[m.id],variants.get(m.id))
 if(!g)return g
 // Let a second, separate detail follow the player onto the memory card.
 // Flavor ingredients already depicted on the first stamp are not repeated.
 for(const v of variants.values()){
  if(v===g.look||v.flavor&&v.flavor===g.look?.flavor)continue
  if(g.look&&([v.kind,g.look.kind].every(k=>['fish','animal','pet'].includes(k))||v.key===g.look.key))continue
  if(g.look&&[v.kind,g.look.kind].every(k=>['boba','fruit','slice','bowl','drink','scoop','cake','bake'].includes(k)))continue
  if(g.look?.kind==='flower'&&v.key==='cherry')continue
  return {...g,kept:v}
 }
 return g
}
function emblem(g){return g.look?.badge||badgeSymbol(g.id)}
// Each stamp is inked once at sprite resolution. The game can swing or rotate
// it at subpixel positions without regenerating the art or touching the hit boxes.
const studioSheets=new Map()
function studioPaint(ctx,v,x,y,size,angle=0,index=0){
 if(!v||size<=0||typeof Path2D==='undefined'||typeof document.createElement!=='function'||!ctx.drawImage)return false
 const {key:k,kind,flavor:f}=v,cache=kind+'_'+k+'_'+f+'_'+index
 let sheet=studioSheets.get(cache)
 if(!sheet){
  sheet=document.createElement('canvas');sheet.width=sheet.height=88
  const p=sheet.getContext('2d');if(!p?.getImageData||p.canvas!==sheet)return false
  p.scale(.88,.88);p.lineJoin=p.lineCap='round'
  const I='#3c1934',W='#fff8dc',G='#ffc450',H='#fff3a1',D='#ac5026',R='#e93650',M='#53c775',B='#4cbbdf',K='#26213f',S='#add2df'
  const [,C,T]=flavorBook[f]||['','#f6ac4c','#b55b25']
  function paint(path,col,edge=I,r=3){
   if(col){p.fillStyle=col;p.fill(path)}
   if(edge){p.lineWidth=r;p.strokeStyle=edge;p.stroke(path)}
  }
  function q(s,...args){paint(new Path2D(s),...args)}
  function l(s,col=I,r=3){q(s,null,col,r)}
  function dot(a,b,r,col,h=r,edge=null,w=3){let t=new Path2D();t.ellipse(a,b,r,h,0,0,7);paint(t,col,edge,w)}
  function box(x,y,w,h,c,r=0,e=null,d=3){let t=new Path2D();t.roundRect(x,y,w,h,r);paint(t,c,e,d)}
  function at(a,b,z,rot,fn){p.save();p.translate(a,b);p.rotate(rot);p.scale(z,z);p.translate(-50,-50);fn();p.restore()}
  function shine(x,y){l('M'+x+' '+y+'l3 -5 6 -3',W,4);dot(x-2,y+6,1.7,W)}
  function leaf(){q('M48 25Q49 2 80 8Q75 30 48 25',M);l('M50 23L69 13','#207052',2)}
  function fruit(a){
   if(a==='strawberry'){
    q('M50 90C30 84 1 42 21 26Q49 6 79 26C99 45 69 85 50 90',T)
    q('M48 82C31 71 9 42 26 28Q49 15 76 29Q88 58 48 82',C,null)
    for(let [x,y] of [[29,47],[39,60],[50,72],[61,60],[71,47],[50,48],[57,35],[40,35]])dot(x,y,2,H,3)
    q('M49 23L26 13L34 28L22 33L43 32L48 41L56 31L79 33L67 24L73 13L55 21L48 7Z',M,'#22513f',2.5);shine(25,40)
   }else if(a==='watermelon'){
    q('M7 65L53 8L94 68Q54 108 7 65','#389961')
    q('M11 62L53 12L90 65Q55 96 11 62',W,null);q('M15 57L53 12L86 60Q54 90 15 57',C,null)
    for(let i=0;i<5;i++)dot(30+i*10,53-i%2*16,2,I,4)
   }else if(a==='banana'){
    q('M10 61Q63 77 66 22L64 9L76 8L77 21C99 57 57 116 10 68Z',T)
    q('M13 65Q62 74 70 27Q67 91 13 65',C,null);l('M17 66Q55 76 68 41',H,4);l('M65 10L76 9',I,5)
   }else if(a==='cherry'){
    l('M26 64Q52 40 54 13Q71 28 72 63',I,6);l('M26 64Q52 40 54 13Q71 28 72 63','#759137',3);leaf()
    for(let x of [28,69]){dot(x,68,21,T,22,I);dot(x-3,63,16,C);shine(x-12,62)}
   }else if(['grape','blueberry','raspberry'].includes(a)){
    const r=a==='raspberry'?10:a==='grape'?14:21
    for(let j=0;j<(r===10?4:r===14?3:2);j++)for(let i=0,n=(r===10?4:r===14?3:2)-j;i<n;i++){
     let x=50+(i-(n-1)/2)*r*1.75,y=37+j*r*1.5
     dot(x,y,r,T,r,I,2);dot(x-2,y-2,r*.83,C);dot(x-r*.4,y-r*.4,r*.18,W)
     if(r===21)dot(x+4,y-2,6,T,5,I,2)
    }leaf()
   }else if(a==='kiwi'||a==='lemon'||a==='orange'){
    dot(50,52,39,a==='kiwi'?'#8c582e':T,39,I);dot(50,52,34,W);dot(50,52,31,C)
    for(let i=0;i<12;i++)at(50,52,1,i*Math.PI/6,()=>a==='kiwi'?dot(50,32,1.5,I,3):l('M50 45L50 20',W,2))
    dot(50,52,a==='kiwi'?11:6,H);shine(24,41)
   }else{
    let s=a==='apple'?'M50 29C3 6 0 79 38 90L51 86C86 105 108 8 50 29':a==='pear'?'M50 16C27 16 39 36 19 55C-8 113 111 101 81 52C61 33 77 18 50 16':a==='mango'?'M63 20C26 16 48 54 12 62C16 108 91 94 87 44Q85 23 63 20':'M50 25C-9 9 7 77 51 92C102 73 98 8 50 25'
    q(s,T);at(47,49,.89,0,()=>q(s,C,null));l('M50 30L43 9',I,5);leaf()
    if(a==='peach')l('M49 26Q66 44 54 59',T,3)
    shine(a==='pear'||a==='mango'?39:26,43)
   }
  }
  function sweet(){
   if(k==='dip'){
    fruit(f);q('M19 51Q35 64 51 53T80 55Q65 92 49 91Q30 84 19 51','#67302b');l('M31 64L53 79M48 62L64 73M59 57L71 64',W,3)
   }else if(k==='bonbon'){
    q('M9 56L17 84Q51 100 84 83L92 55Z','#ba3a54');for(let j=0;j<7;j++)box(20+10*j,67,4,16,'#ff99a4')
    dot(50,56,41,G,19,I);q('M16 56C14 1 85 0 84 56Q51 83 16 56',T)
    dot(47,41,26,C,21);shine(27,38);l('M18 48L50 20M23 58L66 24M38 65L77 32M55 65L82 46','#ffd5a0',4)
    q('M50 25C29 12 46 2 50 12C58 2 70 12 50 25',R)
   }else if(k==='waffle'||k==='brownie'){
    q('M8 34L61 12L92 29L91 70L39 91L8 70Z',T);q('M8 34L60 10L92 29L40 54Z',C);l('M40 55V89',I)
    if(k==='waffle'){for(let j=0;j<4;j++){l('M'+(17+j*11)+' '+(31-j*5)+'l31 18',D,4);l('M'+(16+j*7)+' '+(39+j*4)+'l49 -23',D,4)}q('M33 29L55 19L67 25L45 36Z',H,D,2)}
    else for(let j=0;j<12;j++)box(20+j*17%52,32+j*23%11,6,4,j%3?T:H,1)
    l('M14 46L32 57M49 60L84 45','#fff3d255',3)
   }else if(k==='macaron'){
    for(let side of [1,-1])at(50,50,1,side<0?Math.PI:0,()=>{q('M10 45C12 4 88 4 90 45Z',C);box(9,40,82,10,T,4,I);for(let i=0;i<9;i++)dot(16+i*8,44,2,C)})
    box(9,46,82,10,W,5,I,2);shine(25,33)
   }else if(k==='croissant'){
    for(let z of [0,Math.PI]){p.save();if(z){p.translate(100,0);p.scale(-1,1)}
     q('M27 32Q-1 52 14 83Q29 66 47 60',T);q('M40 22Q16 20 13 52L36 69L51 60Z',G);l('M21 46L28 34',H,5);p.restore()}
    q('M28 20Q50 9 72 20L62 63Q49 70 38 63Z',C);l('M36 26L55 22',H,6);l('M37 52Q50 59 64 52',D,5)
   }else if(k==='ginger'){
    q('M35 37C9 -3 92 -1 65 37C105 23 95 63 67 54C104 98 61 105 50 69C39 105 -3 98 33 54C5 63 -5 23 35 37',C)
    for(let x of [43,57])dot(x,21,3,I);l('M42 29Q50 37 58 29M16 38L21 52M80 52L85 38M25 72L40 82M60 82L75 72',W,3)
    dot(50,47,4,R);dot(50,59,4,M)
   }else if(k==='pretzel'){
    let s='M25 78C86 33 89 3 60 26C49 33 28 87 14 57C6 32 24 7 45 30L78 78M14 59Q50 98 86 59Q96 35 76 22'
    l(s,I,19);l(s,C,13);l(s,G,5);for(let i=0;i<8;i++)dot(22+i*8,65+i%3*6,2,W)
   }else if(k==='cupcake'){
    q('M14 48H86L75 89Q50 98 25 89Z',R)
    for(let j=0;j<6;j++)box(28+8*j,59,4,28,'#ff9982')
    q('M14 55Q4 42 25 38Q14 27 43 23Q58 19 47 7Q77 11 69 30Q90 30 78 41Q104 57 68 57Z',C)
    l('M26 39Q54 46 79 39M36 27Q50 32 68 29',T,3);dot(56,11,7,R,7,I);dot(54,9,2,W)
   }else{
    let donut=k==='donut'
    dot(50,54,42,D,40,I);dot(50,48,42,donut?'#f1a24b':C,39,I)
    if(donut){q('M11 48C12 0 91 -1 89 48Q84 79 77 62Q66 84 50 74Q37 86 31 67Q15 78 11 48',C,T);dot(50,47,14,D,13,I);dot(50,49,10,I,9)}
    else {l('M18 65Q46 96 83 64',T,5);l('M19 35Q29 14 58 16','#fff1be99',4)}
    for(let j=0;j<14;j++){
     const a=j*2.4,r=donut?27+j%6:7+j*2.1,x=49+r*Math.cos(a),y=46+r*.89*Math.sin(a)
     if(f==='butter'){dot(x,y,2.3,j%2?'#ffedaa':'#c26d24')}else if(donut)at(x,y,1,a,()=>box(48,45,3,8,[W,G,R,B][j%4],1))
     else {dot(x,y,4+j%3,f==='cocoa'?'#46202c':'#763b28',4+j%3,I,1.5);dot(x-1,y-2,1.5,'#e19a65')}
    }
   }
  }
  function instrument(){
   if(k==='piano'){
    box(6,20,88,62,I,6);box(9,24,82,11,D,2);box(10,28,80,4,G)
    for(let j=0;j<7;j++)box(10+j*11.5,37,10,40,W,1)
    for(let j of [1,2,4,5,6])box(5+j*11.5,36,8,26,K,1)
   }else if(k==='sax'){
    let tube='M20 15Q43 8 44 34L45 67C46 92 77 89 77 61'
    l(tube,I,19);l(tube,G,13);l(tube,H,5)
    l('M20 14L11 21',K,8)
    q('M68 65L55 38L92 35L84 66Z',G);dot(73,36,20,D,8,I);dot(72,37,13,I,4)
    for(let i=0;i<5;i++)dot(37,32+9*i,4,W,4,D,2)
   }else if(k==='trumpet'||k==='trombone'){
    for(let a of [[I,13],[G,8],[H,3]]){
     l(k==='trumpet'?'M11 43H56Q74 43 65 66H29Q16 66 23 53H70':'M10 39H79Q97 41 83 63H22Q9 60 17 48H66',...a)
    }
    if(k==='trumpet')for(let i=0;i<3;i++){box(28+11*i,28,8,45,G,3,I,2);box(26+11*i,23,12,6,W,2,I,2)}
    q('M57 43Q74 43 82 21V77Q74 56 57 56Z',G)
    dot(83,49,9,D,28,I);dot(84,49,4,I,18);box(6,32,7,19,W,2,I,2)
   }else if(k==='harp'){
    for(let j=0;j<8;j++)box(20+8*j,26,2,10+6*j,H,0,D,1)
    l('M14 25C40 10 48 45 78 14L73 88L14 25',I,14)
    l('M14 25C40 10 48 45 78 14L73 88L14 25',G,9);box(59,86,29,8,G,2,I)
   }else if(['clarinet','oboe','flute','recorder'].includes(k)){
    let flute=k==='flute',wood=k==='recorder',body=wood?'#e9a965':flute?S:K
    box(41,15,18,64,body,4,I)
    q(flute?'M40 23V6H60V23Z':'M42 20L45 4H54L58 20Z',body)
    q(flute||wood?'M41 72H59V93H41Z':k==='oboe'?'M42 72H58L63 94H37Z':'M42 72H58Q59 86 69 92H31Q41 86 42 72',body)
    box(43,21,3,53,'#ffffff77')
    for(let y of [18,24,48,72,90])box(y===90&&!flute&&!wood?34:40,y,y===90&&!flute&&!wood?32:20,4,flute?'#5685a0':wood?D:W,1,I,1.3)
    if(!wood)l('M59 29L62 32V68L54 69',S,3)
    for(let j=0;j<6;j++){let y=31+j*7+(j>2?4:0);dot(50,y,3.5,wood?I:flute?'#517395':S,3.5,I,1);if(!wood){dot(49,y-1,1.5,W);dot(59,y+1,2.5,G)}}
    if(flute)dot(50,13,4,K);else l('M49 6L48 13',H,2)
   }else{
    const bowed=['violin','cello','viola'].includes(k),electric=k==='electric'||k==='bass',color=bowed?(k==='violin'?'#ec7728':k==='viola'?'#b25539':'#923327'):electric?k==='bass'?B:R:k==='ukulele'?'#e08749':'#ecad50'
    if(bowed){l('M78 7L78 87',I,6);l('M76 8L76 80',W,2);box(71,78,8,9,G)}
    box(44,15,12,51,D,2,I);box(42,4,16,16,color,4,I)
    for(let i=0;i<(k==='guitar'?3:2);i++)for(let a of [-1,1])dot(50+a*11,8+5*i,3,G,2,I,1.5)
    const s=bowed?'M50 40C26 32 24 56 33 53Q43 61 28 68C17 100 83 100 72 68Q57 61 67 53C76 56 74 32 50 40':electric?'M45 43Q34 57 26 36Q35 57 21 72C10 99 84 102 74 70Q62 57 77 40Q55 60 56 44Z':'M50 41Q23 37 32 59C-10 106 110 106 68 59Q76 36 50 41'
    q(s,color);l('M32 72L30 78L34 83',H,3)
    if(bowed){for(let x of [36,60])l('M'+x+' 74q6 0 2 -7t2 -6',I,2);q('M44 72H56L53 90H47Z',K)}
    else if(electric)box(41,54,20,21,W,4,I)
    else dot(50,61,10,I,10,H)
    box(44,19,12,34,K);box(39,76,22,6,K)
    for(let i=0;i<4;i++)box(45+i*3,11,1.4,68,W)
    if(!bowed)for(let j=0;j<7;j++)box(43,22+j*4,14,1,G)
   }
  }
  function racket(){
   const pong=k==='pong',flat=pong||k==='pickle',bird=k==='bird'
   box(44,43,12,52,pong?'#eda460':K,4,I);for(let i=0;i<4;i++)box(44,75+i*5,12,2,pong?D:S)
   if(flat){box(19,8,62,60,pong?R:B,pong?28:13,I);box(24,13,51,47,pong?'#ff5665':'#7de5db',24);shine(31,34);l('M28 48L65 58M30 41L70 51',pong?'#ba203e':'#226388',4)}
   else{
    let rx=bird||k==='squash'?21:26
    if(!bird)q('M30 53L50 76L70 53Z',R)
    dot(50,35,rx+4, k==='squash'?G:bird?B:R,31,I)
    dot(50,35,rx,'#243c58',26,I,2)
    for(let i=-3;i<=3;i++){
     let y=25*Math.sqrt(1-i*i/16),x=(rx-1)*Math.sqrt(1-i*i/16)
     box(49+i*rx/4,35-y,1.7,y*2,W);box(50-x,34+i*6.5,x*2,1.7,W)
    }
    shine(35,19)
   }
  }
  function shuttle(){
   q('M9 15Q48 0 91 15L64 69H36Z',W)
   for(let i=-2;i<=2;i++)l('M'+(50+15*i)+' 14L'+(50+i*6)+' 62','#7896b5',3)
   l('M21 35Q50 25 79 35M28 46Q50 39 72 46','#85c9e5',4)
   q('M31 63H69V76C69 99 31 99 31 76Z',W);box(30,59,40,12,'#238474',3,I);box(33,61,19,3,M)
  }
  function dish(){
   let a=[R,G,M][index],b=['#ba2142','#cf641f','#238856'][index]
   if(k==='hotdog'){
    at(50,50,1,-.5,()=>{
     box(6,23,88,56,'#e78a37',24,I);box(4,30,92,33,'#ae3924',16,I)
     box(6,33,88,18,'#ef6b42',9);box(8,52,84,23,'#ffbb55',10,I)
     l('M19 44q8 -11 14 0t14 0t14 0t14 0',a,5);l('M23 60H57',H,3)
    })
   }else if(k==='sushi'){
    box(14,41,72,44,W,20,I);for(let i=0;i<12;i++)box(20+i*13%55,52+i*19%26,5,3,'#e3bf9a')
    q('M7 54Q5 13 41 17H69Q92 16 94 58Q47 40 7 54',a)
    for(let i=0;i<4;i++)l('M'+(17+14*i)+' 41l13 -18',W,4)
    box(44,18,15,64,'#244135',1,I);box(48,21,4,53,'#567956')
   }else if(k==='burger'||k==='sandwich'){
    box(10,59,80,27,G,13,I);box(7,54,86,15,'#793625',7,I)
    q('M9 47H91L66 68L31 56L13 63Z',a)
    box(7,39,86,12,a,6,I);box(11,14,78,29,k==='burger'?G:W,k==='burger'?[22,22,3,3]:6,I)
    for(let i=0;i<9;i++)box(23+i*17%53,21+i*7%15,5,2,W)
   }else if(k==='fries'){
    for(let j=0;j<6;j++)at(21+j*11,38,1,(j-2)*.1,()=>box(45,20-j%3*6,10,50,G,1,D,2))
    q('M11 38Q50 65 89 38L81 89H21Z',a);dot(50,68,11,H)
   }else if(k==='taco'){
    q('M7 72Q23 -22 89 56L86 76Z',G)
    for(let j=0;j<6;j++)dot(17+j*12,45-j%2*8,10,a,10,I,2)
    q('M11 78Q47 3 94 67L91 79Z',G)
    for(let j=0;j<9;j++)dot(36+j*11%46,60+j*5%16,2,D)
   }else{
    q('M6 73Q9 50 30 33L40 19L53 24L66 17L73 33Q92 46 94 71Q53 92 6 73',a)
    for(let j=0;j<5;j++)l('M'+(24+12*j)+' 67Q'+(24+j*11)+' 47 51 28',b,4)
    l('M25 70Q50 80 81 68',H,4)
   }
   if(index===0)dot(73,73,11,R,11,I)
   if(index===1)q('M72 59L86 73L72 87L58 73Z',G)
   if(index===2)q('M73 57L88 85H58Z',M)
  }
  function topping(){
   if(Object.keys(flavorBook).indexOf(f)<14)return fruit(f)
   if(f==='cocoa'){box(15,17,70,66,T,5,I);for(let i=0;i<4;i++){let x=20+i%2*32,y=21+(i>>1)*30;box(x,y,28,25,C,3,I);box(x+3,y+3,18,3,'#efa780')}}
   else if(f==='matcha'||f==='mint'||f==='pistachio'){q('M14 83Q10 12 89 11Q89 92 14 83',C);l('M13 84L74 24M34 64L33 42M53 46L72 48',T,5)}
   else if(f==='oreo'){dot(50,50,37,T,37,I);dot(50,54,31,W);dot(50,45,31,K,30,I);dot(50,45,18,T,18,S)}
   else if(f==='coffee'){dot(50,51,30,C,40,I);l('M46 12C14 48 92 59 50 91',T,8)}
   else{for(let i=0;i<5;i++)at(50,50,1,i*1.257,()=>dot(50,28,14,C,22,T));dot(50,50,11,G,11,I)}
  }
  function flower(){
   const tint=({white:W,red:R,blue:'#67bef7',pink:'#ffaac2',yellow:G,purple:'#c597ed'})[f]||({lily:W,rose:'#ed244c',daisy:W,sakura:'#ffb7c9',peony:'#ff83a6',lotus:'#ffbcd9',sunflower:G,tulip:'#ff4869',lavender:'#ae87ec'})[k]
   const shadow=k==='sunflower'?'#9a4b23':tint===W?'#c97969':k==='lavender'?'#502a70':'#972744'
   l('M50 92V46','#1f533f',7)
   q('M50 89Q21 91 14 61Q45 61 50 89M51 82Q57 57 85 57Q82 84 51 82',M,'#225039')
   l('M25 70L41 82M60 74L77 63','#a3e460',2)
   if(k==='lavender'){
    for(let j=0;j<3;j++)at(50,55,1,(j-1)*.49,()=>{
     l('M50 82V29','#25583c',4)
     for(let z=0;z<6;z++)dot(50+(z%2?4:-4),54-z*8,7,z%3===1?'#d8adff':tint,9,shadow,2)
    })
   }else if(k==='rose'){
    q('M18 22Q45 -9 82 23Q88 66 49 72Q11 66 18 22',tint)
    dot(50,26,25,'#b41843',17,shadow);l('M38 31Q22 12 58 16Q78 26 53 33Q34 31 48 24L55 24',tint,6)
    q('M17 23Q53 46 78 41Q76 66 48 70Q9 63 17 23',tint,shadow)
    q('M83 21Q79 38 46 45Q30 52 33 65Q84 83 83 21',tint,I)
    l('M39 56Q46 48 59 47M26 38L29 48','#fff5dc',3)
   }else if(k==='tulip'){
    q('M22 37L49 5L79 41V52H22Z',tint)
    q('M14 13Q64 35 67 64C45 82 9 63 14 13',tint)
    q('M86 12C91 70 52 81 34 65Q43 27 86 12',tint)
    l('M48 55Q55 37 73 28M24 30L28 42',W,4)
   }else if(k==='lotus'){
    for(let j of [-2,2,-1,1,0])at(50,69,1,j*.51,()=>q('M50 70Q23 50 50 12Q77 50 50 70',tint,shadow))
    l('M48 55L47 40',W,4)
   }else{
    const n=({daisy:12,lily:6,sakura:5,sunflower:15,peony:9})[k]||8
    for(let j=0;j<n;j++)at(50,41,1,j*6.283/n,()=>{
     if(k==='sakura')q('M50 43Q19 9 43 6L50 13L57 6Q81 9 50 43',tint,shadow,2)
     else if(k==='lily'||k==='sunflower')q('M50 43Q28 30 50 4Q72 32 50 43',tint,shadow,2)
     else dot(50,22,k==='daisy'?8:13,tint,17,shadow,2)
     l('M50 36L48 23',k==='sakura'?'#ff768b':'#ffc270',2)
    })
    if(k==='peony')for(let j=0;j<7;j++)at(50,41,1,j*.9,()=>dot(50,26,9,'#ffadc4',12,shadow,2))
    dot(50,41,k==='sunflower'?19:10,k==='sunflower'?'#662737':G,k==='sunflower'?19:10,shadow)
    for(let j=0;j<8;j++)dot(50+Math.cos(j*2.4)*(j+2),41+Math.sin(j*2.4)*(j+2),1.8,H)
   }
  }
  const enamel={blue:'#428fe3',red:'#f5324c',pink:'#f7849f',green:'#27ac80',white:'#fff5db',silver:'#a9c7dc',brown:'#a65b39',black:'#3a3346',orange:'#fd8937',yellow:'#ffcd38',purple:'#9f71dd',gold:G}
  function portrait(){
   const dark='#34243b',pink='#ff8d91',cream='#fff2d7',tan='#eca451',chestnut='#ae572e'
   const colors={pug:'#e9bf88',corgi:'#ed9136',golden:'#ffbc55',shiba:'#f39243',husky:'#58617b',pandaDog:'#403446',spot:W,beagle:'#cb7542',lab:'#73422f',poodle:'#eab183',hound:'#9c4d2c',tux:dark,black:'#413349',siamese:'#edcea3',cat:'#b19a98',calico:W,fox:'#f4792c',rabbit:W,tabby:'#ff9939',koala:'#9ba4c1',panda:W,otter:'#985d3c',penguin:'#263759',seal:'#abd8e2',hamster:tan,owl:'#ad6253',parrot:'#22c58d',duck:'#ffda4a',bear:'#ae693e'}
   const coat=enamel[f]||colors[k]||tan
   const has=(...a)=>a.includes(k)
   const feline=has('black','tabby','calico','cat','tux','siamese')
   const floppy=has('lab','dog','beagle','spot','golden','pug','hound','poodle')
   const bird=has('penguin','owl','duck','parrot')
   const mask=has('siamese','pug')?'#5f3840':has('black','lab','hound','poodle','bear')?coat:cream
   function mirror(fn){for(const j of [-1,1]){p.save();if(j<0){p.translate(100,0);p.scale(-1,1)}fn(j);p.restore()}}
   if(has('rabbit'))mirror(()=>{q('M23 41Q8 6 24 4Q38 3 43 41',coat);q('M27 36Q17 11 24 10Q30 8 36 36',pink,null)})
   else if(has('panda','koala','hamster','bear','otter','poodle'))mirror(()=>{
    dot(21,31,16,k==='panda'?dark:coat,16,I);dot(21,31,10,k==='panda'?'#614553':pink)
    if(k==='koala')for(let i=0;i<6;i++)dot(20+11*Math.cos(i),30+11*Math.sin(i),4,coat)
   })
   else if(!floppy&&!has('seal','duck','penguin','parrot')){
    mirror(j=>{const outside=k==='calico'?(j<0?dark:tan):k==='siamese'?dark:coat
     q('M12 49L12 13Q13 3 21 9L45 32Z',outside)
     q('M18 38L18 15L38 32Z',pink,'#964046',1.8)
    })
   }
   dot(50,56,40,coat,33,I,3.5)
   if(!floppy&&!has('seal','panda','koala','hamster','otter','bear','rabbit')&&(!bird||k==='owl'))mirror(j=>{
    q('M13 46L17 35L30 25L42 27L35 40Z',k==='calico'?(j<0?dark:tan):coat,null)
   })
   if(floppy)mirror(j=>{
    const ear=has('beagle','pug','spot')?dark:k==='golden'?'#df873a':k==='hound'?'#7a3928':chestnut
    if(k==='pug')q('M8 42Q8 12 36 25L17 44Z',ear)
    else{q('M28 29Q15 17 8 40Q-3 78 16 74Q26 72 23 54Z',ear);l('M12 60Q11 42 19 33','#ffffff55',3)}
   })
   if(k==='poodle')for(let i=0;i<5;i++)dot(26+i*12,32-4*Math.sin(i*.8),10,coat,9,chestnut,1.5)
   if(has('husky','shiba','corgi','beagle','pandaDog','tux','golden','fox','hamster','otter')){
    q('M14 60Q23 51 35 59Q49 52 49 38Q56 52 66 59Q80 50 86 60Q80 86 50 87Q20 86 14 60',cream,null)
    if(has('corgi','pandaDog','beagle'))q('M42 60Q46 44 46 25H54L59 62Z',cream,null)
   }
   if(k==='pug')dot(50,60,30,'#654143',20)
   if(k==='siamese')dot(50,54,31,mask,25)
   if(has('tabby','cat','fox')){for(let j of [-1,0,1])l('M'+(50+11*j)+' 27l'+(-j*4)+' '+(j?8:12),k==='cat'?'#75555c':chestnut,5)}
   if(k==='spot'){dot(68,46,12,dark);dot(37,32,6,dark);dot(26,42,4,dark)}
   if(k==='calico'){dot(30,37,13,tan);dot(67,44,15,dark)}
   if(k==='parrot')q('M27 31Q52 12 79 39Q50 27 42 45Z',R,null)
   if(k==='duck')q('M42 31Q23 6 51 23Q51 6 62 27',coat)
   if(k==='penguin')q('M50 48C14 2 -4 85 50 86C105 84 90 2 50 48',W,null)
   if(has('seal','otter','koala'))mirror(()=>dot(39,63,12,cream,10))
   mirror(j=>{
    if(k==='panda')dot(33,52,13,dark,15)
    if(has('owl','parrot'))dot(33,49,16,cream,16,I,2)
    if(has('pandaDog','shiba','husky','hound'))dot(32,41,5,cream,2.4)
    if(index===1)l('M27 54Q33 43 39 54',I,4)
    else{
     dot(33,52,6,has('siamese','husky')?'#4fbbfa':'#3f2542',7,I,1.8)
     dot(31,49,2.7,W);dot(35,55,1.3,H)
    }
    dot(26,62,5,pink,2.8)
    if(feline||k==='seal'){l('M19 60L6 57M19 64L7 67',I,1.9)}
    if(!bird){dot(45,66,8,has('black','pug','siamese')?'#956364':cream,6);l('M50 65Q47 72 41 68',I,2)}
   })
   if(bird)q(k==='duck'?'M35 65Q50 56 65 65Q50 79 35 65':'M42 62Q50 55 58 62L50 72Z','#ff912b',I,2)
   else if(k==='koala')dot(50,61,7,dark,10)
   else{
    q('M45 61Q50 59 55 61L50 66Z',feline?pink:I,I,1.5)
    if(!has('koala','panda','rabbit'))q('M45 70L50 68L55 70Q51 82 45 70',pink,I,1.5)
   }
   if(kind==='pet')mirror(()=>{dot(25,82,11,cream,9,I);l('M21 83V88M29 83V88','#c48765',1.7)})
  }
  function aquatic(){
   const tint=({koi:W,goldfish:'#ff9227',clown:'#ff7127',trout:'#66c1a2',salmon:'#fa825f',bass:'#8fbd67',blue:'#3469e9'})[k]
   const fin=k==='blue'?G:k==='koi'?R:tint
   q('M37 36L53 19Q65 19 67 38M38 67L54 82L64 64',fin)
   q('M64 50Q87 26 93 33L89 51L94 70Q84 73 64 50',fin)
   dot(43,51,35,tint,22,I)
   if(k==='clown')for(let x of [32,55])l('M'+x+' 32q-7 16 2 36',I,12),l('M'+x+' 32q-7 16 2 36',W,8)
   if(k==='koi'){dot(32,38,9,R,7);dot(56,46,11,'#ff642f');dot(45,56,6,I)}
   if(k==='blue')q('M26 36Q60 16 75 50L45 51Q60 42 26 36',K,K,1)
   if(k==='salmon'||k==='trout'||k==='bass'){
    l('M34 58Q52 64 71 51',k==='trout'?'#f4798c':'#ffe4b6',5)
    for(let i=0;i<8;i++)dot(34+i*4,36+i%3*4,1.5,I)
   }
   q('M41 52L58 54Q58 69 41 52',fin,I,2)
   dot(22,47,5,K);dot(21,45,2,W);dot(27,56,4,'#ff8784',2)
   l('M13 57Q18 61 21 57',I,2);l('M32 65L43 68','#ffffff99',3)
   
  }
  function treasure(){
   if(k==='starfish'){
    q('M50 7L62 36L95 40L69 60L77 92L50 73L23 92L31 60L5 40L38 36Z','#ff754d')
    for(let a=0;a<5;a++)at(50,53,1,a*1.257,()=>{dot(50,26,2.5,W);dot(50,34,2,H)})
   }else if(k==='glass'){
    q('M12 60L26 20L66 10L90 31L78 70L44 90L19 76Z','#188989')
    q('M13 59L29 22L65 13L86 32L66 62L38 74Z','#6ee6c6',null);l('M25 48L34 27L63 19',W,5)
   }else if(k==='dollar'){
    dot(50,53,40,'#ef9568',39,I);dot(49,49,37,W)
    for(let j=0;j<5;j++)at(49,49,1,j*1.257,()=>{dot(50,33,4,'#d38161',10);dot(50,19,2,D)})
   }else if(k==='conch'){
    q('M8 64L17 51L20 38L30 36L37 22Q67 3 83 35L94 43L88 79Q53 96 36 66Z','#ffb5a3')
    l('M24 42L29 57M40 29Q52 39 45 57M52 23Q69 28 66 48',W,5)
    q('M42 68Q76 63 80 39Q98 80 65 82Z','#dc5a72',I,2)
   }else{
    q('M43 87Q-5 67 9 43Q5 26 21 23Q32 10 47 20Q62 6 76 24Q99 23 89 47Q101 63 58 87Z','#ffb0bd')
    for(let j=0;j<5;j++)l('M51 78L'+(17+j*16)+' '+(j%4?28:42),'#dc5e78',4)
    if(k==='pearl'){dot(50,49,20,S,20,I);dot(46,45,14,W);dot(41,40,5,'white')}
   }
   if(k==='starfish'){for(let x of [41,59])dot(x,50,3,K,4);l('M44 58Q50 64 56 58',I,2)}
  }
  function carriage(){
   const col=enamel[f]||({taxi:G,sedan:'#e74a64',convertible:'#ef597a',camper:'#46bea6',jeep:'#699348',coupe:'#fb4732',truck:'#438beb',double:'#e32648',city:'#5585c8',school:G,coach:'#5eb7ac'})[k]
   function tire(x,y){dot(x,y,11,I);dot(x,y,6,S);dot(x-1,y-2,3,W)}
   if(kind==='bus'){
    box(20,13,13,78,I,5);box(68,13,13,78,I,5)
    box(14,6,72,82,col,12,I);box(21,14,58,k==='double'?20:12,K,4,I)
    if(k==='double')for(let x of [24,43,62])box(x,17,14,14,B,1)
    else{box(30,18,40,4,H);box(38,18,2,4,I)}
    box(21,36,58,29,'#285573',5,I);box(23,38,25,14,B);box(52,38,24,14,B)
    l('M29 48L36 40M58 48L65 40','#ffffffbb',3)
    for(let x of [12,88])box(x-5,36,10,16,col,4,I)
    for(let x of [28,72])dot(x,75,6,H,5,I)
    box(38,71,24,7,I,2);box(22,83,56,4,S,2)
   }else{
    if(k==='camper'){
     box(6,20,72,53,W,10,I);box(11,28,24,24,S,4,I)
     box(43,29,17,41,'#ffae54',3,I);box(48,34,8,14,B)
     box(19,12,34,8,'#9c4a3f',2,I);box(39,12,5,8,G)
    }else if(k==='convertible'){box(27,42,12,20,K,4);l('M59 33L72 54',I,5)}
    else{
     const x=k==='truck'?43:19
     q('M'+x+' 55L'+(x+8)+' 30H63L79 55Z',col)
     q('M'+(x+6)+' 51L'+(x+11)+' 35H60L71 51Z','#70c8de',I,2)
     if(x===19)box(44,32,4,24,I)
     l('M54 44L58 38',W,3)
    }
    if(k==='taxi'){box(36,21,21,9,G,3,I);box(40,24,12,3,K)}
    if(k==='jeep'){box(4,37,10,28,K,3,I);box(25,24,42,6,S,2,I)}
    box(5,51,90,25,col,k==='coupe'?[4,20,4,5]:6,I)
    box(12,55,60,3,'#fff6e5ad');box(85,60,8,7,W,2);box(6,58,6,8,R)
    if(k==='taxi')for(let j=0;j<6;j++)box(34+5*j,61+j%2*4,5,4,I)
    if(k==='camper'||k==='coupe')box(9,62,72,4,W)
    tire(24,74);tire(77,74)
   }
   
  }
  function soup(){
   const broth=soupColors[k]
   box(31,80,38,11,K,3);q('M7 42Q10 87 50 86Q90 86 93 42Z',k==='ramen'?R:'#3777a7')
   l('M19 66Q50 82 81 66',W,4)
   dot(50,43,43,W,22,I);dot(50,45,38,broth[0],16,broth[1],2)
   if(['ramen','udon','laksa','pho','noodle'].includes(k))for(let a=0;a<3;a++)l('M21 '+(43+a*5)+'q10 -6 19 0t18 0t20 0',broth[2],4)
   else l('M27 44Q46 30 69 41Q85 55 45 52Q30 47 55 45',W,3)
   if(k==='ramen'||k==='laksa'){dot(36,43,13,W,10,I,1.8);dot(36,43,7,G,6)}
   for(let i=0;i<4;i++)box(46+i*6,36+i%2*7,5,5,M)
   for(let a of [0,7]){l('M54 38L'+(77+a*1.5)+' 6',I,6);l('M54 38L'+(77+a*1.5)+' 6',G,2)}
   l('M29 26Q19 19 28 8M45 26Q38 19 44 12','#ffc498',3)
  }
  function ballStamp(){
   if(k==='balloon'){q('M50 86C-16 37 24 4 50 5C88 3 104 51 50 86L59 94H42Z',R);shine(27,33);l('M68 66L76 56','#ab2244',6);return}
   dot(50,50,43,W,43,I,4)
   if(k==='football'){
    for(let i=0;i<5;i++)at(50,50,1,i*1.257,()=>{l('M50 38V16',K,2);q('M38 11L50 23L62 11Z',K)})
    q('M49 32L68 45L62 65L39 65L32 45Z',K)
   }else if(k==='beach'){
    for(let i=0;i<3;i++)at(50,50,1,i*2.094,()=>q('M50 50Q12 36 23 19Q39 4 61 10Q38 23 50 50',[R,G,B][i],null))
    dot(50,50,11,W,11,I,2)
   }else for(let i=0;i<3;i++)at(50,50,1,i*2.094,()=>{l('M51 51Q59 25 34 14M62 59Q75 33 54 14',[R,B,'#45b28c'][i],6)})
   shine(22,34)
  }
  function teaCup(){
   const color=f==='classic'?'#eca967':C
   l('M55 46L70 6',I,13);l('M55 46L70 6',R,8)
   q('M17 29L28 88Q48 97 72 88L83 29Z',color)
   q('M24 36H77L74 48Q66 37 50 47Q45 51 25 45Z',W,null)
   for(let i=0;i<7;i++)dot(34+i*5.4,70+i%2*12,5,I)
   box(12,23,76,12,W,4,I);box(24,26,41,3,H)
   at(50,53,.36,0,()=>{if(f==='classic'){dot(50,50,37,W);q('M50 80C-27 28 39 0 50 34C64 2 128 29 50 80',R)}else topping()})
   l('M25 41L28 62',W,3)
  }
  function roundFruit(){
   const tint={apple:'#fff4c2',kiwi:'#b0d949',orange:'#ffb12b',watermelon:'#f14c5a',mango:'#ffc336',pear:'#fff2ba',peach:'#ffb479',lemon:'#ffdc52'}[k]
   dot(50,50,47,k==='watermelon'?'#3b9c6d':T,47,I)
   dot(50,50,42,W);dot(50,50,39,tint)
   if(k==='orange'||k==='lemon')for(let i=0;i<9;i++)at(50,50,1,i*6.283/9,()=>l('M50 10V48',W,2))
   else if(k==='peach'||k==='mango')dot(50,50,14,D,21,I)
   else for(let i=0;i<(k==='kiwi'?14:6);i++)at(50,50,1,i*6.283/(k==='kiwi'?14:6),()=>dot(50,k==='watermelon'?23:k==='kiwi'?29:39,2.4,I,4))
   if(k==='kiwi'||k==='orange'||k==='lemon')dot(50,50,k==='kiwi'?13:6,W)
   shine(22,31)
  }
  if(kind==='animal'||kind==='pet')portrait()
  else if(kind==='sea')treasure()
  else if(kind==='fish')aquatic()
  else if(kind==='bus'||kind==='road')carriage()
  else if(kind==='bowl')soup()
  else if(kind==='boba')teaCup()
  else if(kind==='playball')ballStamp()
  else if(kind==='slice')roundFruit()
  else if(kind==='sky'){
   dot(50,50,47,'#3b275e',47,I)
   const pt=skyPaths[k].map(([x,y])=>[10+x*.136,20+y*.17])
   for(const [i,j] of starLinks(k))l('M'+pt[i]+'L'+pt[j],S,2)
   for(const [x,y] of pt)dot(x,y,4,H)
  }
  else if(kind==='pairs'){
   for(let a of [-1,1])at(50+a*13,50,.68,a*.2,()=>{box(13,4,74,92,a===1?W:R,8,I,4);if(a<0)dot(46,43,12,G)})
   studioPaint(p,pairPiece(k,0),62,51,46,.21)
  }
  else if(kind==='flower')flower()
  else if(kind==='music')at(50,50,.97,k==='flute'?1.18:k==='piano'||k==='sax'?0:k==='trumpet'||k==='trombone'?-.41:.46,instrument)
  else if(kind==='court'){
   at(44,46,.95,.63,racket)
   if(k==='bird')at(76,72,.48,-.44,shuttle)
   else{dot(75,73,18,k==='squash'?K:k==='pong'?W:'#dcf951',18,I);shine(64,71)
    if(k==='pickle')for(let i=0;i<6;i++)dot(75+11*Math.cos(i),73+11*Math.sin(i),3,I)
    if(k==='squash'){dot(81,75,3,G);dot(75,81,3,G)}
   }
  }else if(kind==='bat')racket()
  else if(kind==='shuttle')shuttle()
  else if(kind==='fruit')fruit(k)
  else if(kind==='bake')sweet()
  else if(kind==='topping')topping()
  else if(kind==='diner')dish()
  else if(kind==='drink'){
   box(58,39,35,36,W,15,I);box(64,47,21,19,T,7,I)
   box(11,29,65,58,C,15,I);dot(43,32,32,T,12,I);dot(43,32,24,C,8);l('M20 48V63',W,4)
   for(let i of [25,42,59])l('M'+i+' 19q8 -6 0 -13',W,4)
   at(48,61,.38,0,topping)
  }else if(kind==='cake'){
   box(12,32,76,53,C,12,I);box(13,61,74,8,W);dot(50,34,38,W,14,I);at(50,24,.48,0,topping)
  }else{
   q('M18 44L48 95H53L82 44Z',G);for(let j=0;j<3;j++){l('M'+(22+j*6)+' '+(51+j*10)+'l'+(39-j*6)+' -9',D,2);l('M'+(34+j*12)+' 53l12 17',D,2)}
   dot(50,34,31,C,28,I);for(let j=0;j<4;j++)dot(24+j*17,48,12,C,10,I,2)
   box(20,38,60,11,C);shine(29,30);at(58,29,.44,.18,topping)
  }
  const img=p.getImageData(0,0,88,88)
  for(let i=3;i<img.data.length;i+=4)img.data[i]=img.data[i]>104?255:0
  p.resetTransform();p.clearRect(0,0,88,88);p.putImageData(img,0,0)
  if(studioSheets.size>=180)studioSheets.clear()
  studioSheets.set(cache,sheet)
 }
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(x,y);ctx.rotate(angle);ctx.drawImage(sheet,-size/2,-size/2,size,size);ctx.restore();return true
}

function studioExample(v,q){
 const topic=q.trim().slice(0,140)||v.label
 const notes={
  road:'You unfolded the whole map and covered the windscreen. We laughed so hard we missed the turn.',
  bus:'I saved you the window seat. You drew a smile in the steam on the glass.',
  boba:'One cup had a little heart beside the order number. You insisted it was mine.',
  slice:'There was only one clean plate, so we ate the slices straight from the cutting board.',
  playball:'We said we could leave after one more rally. The sun had other ideas.',
  animal:'I was trying to get a picture and you were making funny noises just behind the camera.',
  pet:'By the time we finished the bath, both of us needed a change of clothes.',
  sea:'We made a little collection in a line along the sand and watched the water take it back.',
  fish:'You saw the first flash of color. We watched the ripples until the sun went down.',
  sky:'You held my hand and traced the outline across the sky. I can still find it.',
  pairs:'We picked the same favorite without saying a word. I should have known.',
  bowl:'You gave me your last bite, and I pretended I hadn’t been hoping you would.',
  flower:'You kept one bloom pressed inside the book we were reading. I still turn to that page first.',court:'We were supposed to leave at six. You kept saying one more point, and I kept serving.',music:'You played the same four bars until I could hum them in my sleep. Now I do.',drink:'You drew a tiny heart in the mist on the window while I warmed my hands on the cup.',fruit:'We ate half of what we picked on the walk home. I still have a stain on my shirt.',bake:'You set aside the prettiest one for me. I broke it down the middle so we could share.',cake:'There was icing on your nose. I let you make a wish before I told you.',scoop:'You always ask for one little taste. This time I brought two spoons.',diner:'We ordered the exact same thing, then took a bite of each other’s just to check.'}
 return topic[0].toUpperCase()+topic.slice(1)+(/[.!?]$/.test(topic)?' ':'. ')+notes[v.kind]
}
function sameScene(p,id,looks){
 if(p.id!==id)return false
 const other=studioRead(p).get(id),look=looks.get(id)
 return !look||other?.code===look.code
}
function rank(m,slot=0,stops=draft.stops){
 const looks=studioRead(m),best=looks.keys().next().value
 const activity=normalize(m.body).match(/\b(?:played|playing|practicing|play|went|watching|practiced|learning|learned|learnt) (?:the )?(basketball|soccer|baseball|volleyball|football|skiing|swimming|bowling|golf|hockey|karaoke|hiking|skating|surfing|fishing)\b/)?.[1]
 const src=m.body+' '+m.place,joined=' '+norms(src)+' ',tokens=give(src);
 let ranked=games.map(g=>{
 let {tags,memo,keys}=idx[g.id],hits=[],score=0,why=[],n=g.id;
 const negated=k=>{let i=joined.indexOf(' '+k+' ');return i!==-1&&/(?:^| )(?:didnt|couldnt|dont|wasnt|wasn|not|no|never|without|skipped|hate|instead of)(?: (?:play|playing|go|want|to|the|a|any|like|watch|try|have|on|into|our)){0,3}$/.test(joined.slice(0,i))};
 const record=(val,key)=>{if(negated(key))return;score+=val;let original=src.split(/[^\p{L}\p{N}’']+/u).filter(Boolean).find(w=>norms(w)===key);hits.push([original||key,val])};
 for(let key of keys){let pos=joined.indexOf(' '+key+' ');if(pos===-1)continue;
 let neg=/(?:\bnot|\bno|\bnever|\bskipped|\bwithout|\bhate|\binstead of)(?: [^ ]+)?$/.test(joined.slice(0,pos));
 let v=key.includes(' ')?12:6+3/(freq[key]||1);
 if(common.has(key))v=1;
 if(key==='first date'||key==='got lost'||key==='airport'||key==='flight'||key==='birthday'||key==='school')v*=.62;
 if(['time','trip','gifts','gift','walk','late','night','ball','first','home','hill','school','morning','water','street','party','lights','place','rain','park','winter','summer','walked','dinner','date','station','watch','fall','sing','laughed','talked'].includes(key))v*=.5;
 if(neg)v*=.08;
 if(!neg&&/\b(play|played|playing|making|made|saw|bought|ordering|ordered|grabbed|watched|watching|had|ate|eating|cooked|baked|listening to|take|took|learned|riding|went|caught|got|shot|share|shared)(?: a| the| our)?$/.test(joined.slice(0,pos)))v+=4;
 if(keys.some(k=>k!==key&&k.includes(' ')&&(' '+k+' ').includes(' '+key+' ')&&joined.includes(' '+k+' ')))continue;
 record(v,key)}
 for(let w of tokens)if(!keys.includes(w)&&tags.has(w)&&!['year','fell','new','thing','got','kind','sleeping','felt','ever','old','used','turn','class','some','dark','walking','talking','her','asked','won','more','lost','blue','picnic','friends','home','room','full','hand','school','life','people','first','love','call','held','need','trying','time','late'].includes(w)&&!['game','first','love','night','team','gift','memory','date','time','late','play','day','city','trip','holiday','summer','travel','postcard','dream','morning','shot','winter'].includes(w))record(1.9+2.4/(freq[w]||1),w);
 let related=[...tokens].filter(x=>memo.has(x)&&!tags.has(x)&&x.length>=4);score+=min(2.3,related.length*.66);
 if(n===best){
  score+=38;hits.push([looks.get(n).label,38])
 }
 // Give the stated activity precedence over a snack or souvenir in the same sentence.
 if(activity&&keys.includes(activity)&&!negated(activity))record(52,activity)
 if(n===87&&/\bhot ?dogs?\b/.test(src.toLowerCase())&&!looks.has(87))score=0
 if(n===114&&!looks.has(n)&&/squash/.test(joined))score=0
 if(n===75&&/squash soup|butternut squash/.test(joined))record(20,'soup')
 if(n===4&&!looks.has(n)&&/(table tennis|tennis (shoes?|sneakers?|bracelet))/.test(joined))score=0
 if(normalize(m.body)===normalize(g.example))record(130,'example');
 if([35,44,60].includes(n)&&!/\b(stamp|postcard|nonogram|jigsaw|grid|mosaic|puzzle|pen pal)\b/.test(joined))score=0;
 hits.sort((a,b)=>b[1]-a[1]);let evidence=score>=3.5&&hits[0]?.[1]>2.5;
 if(m.feel>=0&&g.group===m.feel){score+=32}
 let used=stops.filter((p,i)=>i!==slot&&p.id>=0);
 if(used.some(p=>games[p.id]?.group===g.group))score-=1.35;
 if(used.some(p=>sameScene(p,n,looks)))score-=60;
 let h=hits.filter(q=>q[1]>=2.5).map(q=>q[0]);
 let whyText=h.length&&evidence?(h[0]==='example'?'Paired with this example':'Picked up “'+h.slice(0,2).join('” and “')+'”'):m.feel===g.group?moods[g.group]:'A different way to play';
 if(!evidence){score+=rnd(n,[...src].reduce((h,c)=>(h*31+c.charCodeAt(0))%8913,slot+2))*1.25;if([35,44,60].includes(n))score-=20}
 return {g,score,why:whyText,evidence}
 }).sort((a,b)=>b.score-a.score);
 for(let x of ranked){if(stops.some((other,j)=>j!==slot&&sameScene(other,x.g.id,looks)))x.score=-99;if([35,44,60].includes(x.g.id)&&!x.evidence)x.score=-99}ranked.sort((a,b)=>b.score-a.score);const main=ranked.find(v=>v.evidence&&v.score>0);
 if(!main){
 const prev=stops.find((u,i)=>slot!==i&&u.id!==-1&&idx[u.id]&&idx[u.id].keys.some(k=>joined.includes(' '+k+' ')));
 if(prev){let kin=ranked.find(v=>v.score>=0&&v.g.group===games[prev.id].group&&![35,44,60].includes(v.g.id));if(kin){kin.score+=4;kin.why='A new game in '+groups[kin.g.group];kin.evidence=true;ranked.sort((a,b)=>b.score-a.score)}}
 }
 let good=ranked.find(r=>r.score>1.1&&r.evidence),has=!!good||m.feel>=0;
 const rel=[[0,4,8,3,9,11,15,16],[4,5,10,12,13,14,16],[17,18,19,22,27,30,26,48,61],[20,23,24,33,41,65,90,85,97,92],[25,9,57,100,7,83,39],[28,12,21,31,14],[29,37,93,62,47,34],[32,23,94,89,85,28,98,101],[35,44,60,46],[36,86,91,95,96,99],[38,78,79,80,83,50],[40,42,43,45,49,48,50,81],[51,53,52,55,56,54],[63,64,65,66,67,105],[68,71,72,73,70,84,59],[69,74,75,76,70,82],[77,62,89,58,56],[34,39,45,73,82,57],[87,102,95,88,89,97],[103,52,94,105,99],[104,54,66,64,93,53],[105,57,63,102,103]];
 const first=ranked[0];if(first.evidence||m.feel>=0){const kin=rel.filter(a=>a.includes(first.g.id)).flat();
 for(let it of ranked){if(it.score<0||it===first||it.evidence)continue;let j=it.g.id;
 if(kin.includes(j)){it.score=min(first.score-.15,2.65+it.score*.23);it.why='Another idea · '+moods[it.g.group]}
 else if(it.g.group===first.g.group){it.score=min(first.score-.2,1.9+it.score*.18);it.why='More from '+groups[it.g.group]}
 else it.score*=.5}
 ranked.sort((a,b)=>b.score-a.score)}
 const options=[];for(let pass=0;pass<2;pass++)for(let it of ranked){if(options.length>=4)break;if(it.score<-10||options.includes(it))continue;if(pass===0&&!it.evidence&&it.why==='A different way to play'&&options.some(j=>j.g.group===it.g.group))continue;options.push(it)}
 return {options,has,choice:has?(m.feel>=0?ranked[0]:good).g.id:-1}
}


let handlers={},count=0,turn=0,shown=false,thumbs=[],last=0,onKey=null,onBackground=null;
function btn(label,fn,style='',extra=''){let key='i'+(++count);handlers[key]=fn;return '<button type="button" class="'+style+'" data-run="'+key+'" '+extra+'>'+label+'</button>'}
function act(e){let b=e.target.closest('button[data-run]');if(!b||b.disabled)return;wake();handlers[b.dataset.run]?.()}
root.addEventListener('click',act);
// The travel keepsakes are pixel rows, shared across the canvas and paper UI.
// '.' is transparent. '*' is pearl-white enamel that catches a glint of light.
const charmInks={
 k:'#341d38',l:'#5e314a',v:'#995778',a:'#c78393',b:'#814036',c:'#bc6441',d:'#ee9561',
 w:'#fff8e2','*':'#fffde9',i:'#ffe4b4',e:'#ffcc87',y:'#ffe05c',z:'#ffc542',o:'#f98a31',
 r:'#ff5150',h:'#ff8978',R:'#cb2646',D:'#971c46',P:'#f94f86',p:'#ff98b2',u:'#ffd4d7',
 M:'#218884',m:'#55cbc5',t:'#9effe3',s:'#baf4ff',j:'#5996de',B:'#364887',C:'#24305d',
 f:'#9f86d3',F:'#62499a',n:'#dfd3fc',g:'#86d459',G:'#3ca751',A:'#27604c',q:'#d3ef79'
}
const charmArt={
 '⭐':[
 '......y.......',
 '.....wyz......',
 '.....*yzo.....',
 '....i*yyz.....',
 'iwwwyyyyyyzzzo',
 '.wyyyyyyyyzzo.',
 '..yzkyyykyzo..',
 '...yhyyyhzo...',
 '...yyyyyyzo...',
 '..iyyzzzyzz...',
 '..iyzo..zzo...',
 '..zz.....zo...',
 '.zo.......o...'
 ],
 '♥':[
 '..hrr....hrr..',
 '.hpprr..hprrr.',
 'h*wphrrrrhrrrR',
 'h*phrrrrrrrrrR',
 'rphrrrrrrrrrrR',
 'rrrrrrrrrrrrRR',
 '.rrrrrrrrrrRR.',
 '..rrrrrrrrRR..',
 '...rrrrrrRR...',
 '....rrrRRR....',
 '.....rRRR.....',
 '......RD......'
 ],
 '✉':[
 'hhhhhhhhhhhhhh',
 'wwwwwwwwwwwwwu',
 'vbwwwwwwwwwwbv',
 'uwbvwwwwwwvbwu',
 'iwwrrRwwrrRwwi',
 'iwwr*rrrrrRwwi',
 'iwwirrrrrRiwie',
 'iwwvirrrRivwie',
 'iwvwiwRRiwivwe',
 'ivwwwwwwwwwive',
 'eeeeeeeeeeeeee'
 ],
 '🍪':[
 '....ieeee.....',
 '..i**eedcee...',
 '.i*eeelbceee..',
 '.iecbebceeede.',
 'iedbkeieedcddd',
 'eedlkeebeldbdd',
 'ieeeeedcbbdedd',
 'eeeddddebbeedc',
 'dddbkdeedeeccc',
 '.ddlbeeebbccc.',
 '.cdeddddbbccc.',
 '..cddddddccc..',
 '....ccccbb....'
 ],
 '🧋':[
 '.........rr..',
 '........hR...',
 '.......hR....',
 '....wwsvus...',
 '..w**wwwwws..',
 '.wswwiiiiiiu.',
 'mmtttttttmmMM',
 '.nwwwwwwwwf..',
 '.w*eeeiedin..',
 '.w*iedeedin..',
 '..wieeeedf...',
 '..wkdekkdf...',
 '..ukkkcdkf...',
 '...ikkkbi....',
 '...nnnnff....'
 ],
 '🌷':[
 '..r..h..r....',
 '..rhhrRhr....',
 '.h*rh*rrrR...',
 '.hprrprrrR...',
 '.hrrrprrRR...',
 '..RrrhrRR....',
 '...RRRRD.....',
 '.....GA...gq.',
 '.qg..gA..ggG.',
 '.gqg.gA.qgG..',
 '..ggGgAGgG...',
 '...gggGG.....',
 '....GgA......',
 '.....GA......'
 ],
 '🍓':[
 '......gG......',
 '..qgggGggggq..',
 '....GgqggG....',
 '..hGgRGGrRGr..',
 '.h*RrrrGrrrrR.',
 'h*pryrrryrrrRD',
 'hprrrryrrryrRD',
 'hryrrrrryrrrRD',
 '.rrryrrrrryRD.',
 '.ryrrrzyrrrRD.',
 '..rrryrrryRD..',
 '...ryrrrrRD...',
 '....rryrRD....',
 '.....RRRD.....'
 ],
 '🎾':[
 '....yyqqqq....',
 '..w*iqgqqqwg..',
 '.q**qqggqqwwG.',
 '.qwqqqqqqqgwG.',
 'wwqqqqqqqggiwG',
 'qiwwqqqqgggiwG',
 'qqqiwwqqgggwwG',
 'qqgggiwqggwgGg',
 '.gggggwwgwwGG.',
 '.ggggggwwggGG.',
 '..GGgggwiGGG..',
 '....GGwGGG....'
 ],
 '🧸':[
 '.ee........ee.',
 'd*ed.eeeedd*ed',
 'ebded*eeeeddbe',
 'ced*eeeeeeedec',
 '.deeekeekeeed.',
 '.dedhikkihded.',
 '..cdedkkdedc..',
 'deddredderdded',
 'eiecRrrrRRceie',
 'dedcdeeeedccdc',
 '.dcdeiiiiedcc.',
 'deedeeiiiedeec',
 'eibeedeeedeibe',
 'dibbebbbbdeibd',
 '.cdc......cdc.'
 ],
 '🏀':[
 '....dhkkzd....',
 '..k*ezokooko..',
 '.hkzzookookoo.',
 '.hkzzookoooko.',
 'ohhkoookoorkor',
 'zohkrrrkrorkrr',
 'kkkkkkkkkkkkkk',
 'rorkoookoookrR',
 '.orkoookookrR.',
 '.rkoorrkrrkrR.',
 '..krorrkrrkR..',
 '....RRkRRR....'
 ],
 '⚾':[
 '....wwwwww....',
 '..w*rwwwwhrw..',
 '.wwrrwwwwhrrw.',
 '.wrrwwwwwwhrr.',
 'wrrwwwwwwwwhrn',
 'whrwwwwwwwwhRn',
 'whrwwwwwwwwrRn',
 'wrrwwwwwwwhrnn',
 '.rrhwwwwwhrrn.',
 '.nrrwwwwnhrrn.',
 '..nrrnnnnrRn..',
 '....nnnnff....'
 ],
 '⚽':[
 '....kCCkk....',
 '..wwnkkknww..',
 '.kwnwwkwwwkk.',
 '.knwwkkkwwkk.',
 'nkkkCkkkCkkww',
 'wwwnkkkkkwwwn',
 'wwnwwkkkwwwnn',
 '.nnwknnnkwnf.',
 '.kkkwnnnkknf.',
 '..kkwnnnkkk..',
 '....nffnn....'
 ],
 '⛳':[
 '.....kk.......',
 '.....vrhrr....',
 '.....vrrrrrrr.',
 '.....vrrRR....',
 '.....vrR......',
 '.....v........',
 '.....v....ww..',
 '...ggvgg..wn..',
 '.gggGkGGggggg.',
 'ggggClCgggggGG',
 'GggggggggGGGGG',
 '.GGGGGGGGAAAA.',
 '...AAAAAAA....'
 ],
 '🎳':[
 '......ww....',
 '.....w*wn...',
 '.....wwwn...',
 '......wn....',
 '.....rrrR...',
 '.....wwwn...',
 '.....rrrR...',
 '....wwwwnn..',
 '..ffFwwwwnn.',
 '.f*nFBwwwnn.',
 'ffkffFBwwnn.',
 'ffkfkFBwwnn.',
 '.BBFBBBnnf..',
 '..BBBB......'
 ],
 '🏅':[
 'rrR......jBB',
 '.rrR....jjB.',
 '..rrR..jjB..',
 '...rrRjjB...',
 '....ozzo....',
 '...z*yyyzo..',
 '..z*zzzzzo..',
 '.zyzzkkzyzo.',
 '.zyzzzkzyzo.',
 '.zyzzzkzyzo.',
 '..zyykkyzo..',
 '...zyyyzo...',
 '....zooo....'
 ],
 '🎱':[
 '....BCCC....',
 '..*fjBBCkk..',
 '.*jBnnnnkkl.',
 '.jBnwkkwnkk.',
 'BBnwkwwkwnkk',
 'CCnwwkkwwnkk',
 'CCnwkwwkwnkk',
 '.CCnwkkwnkk.',
 '.kCCnnnnkkk.',
 '..kkkkkkkl..',
 '....kkkk....'
 ],
 '🎯':[
 '....hrrrr...t.',
 '..hruuiiRR.mm.',
 '.hrwrrrrwnmkM.',
 '.rwrwwwwtmrR..',
 'hwrwhrrtmnwrR.',
 'rwrwrRtmwnwrR.',
 'rwrwRrrrwnwrR.',
 'rwrwnnnnnnwrR.',
 '.rwrRRRRRwrR..',
 '.RriwwwwirRR..',
 '..RRrrrrRRR...',
 '....RRRRR.....'
 ],
 '🔑':[
 '.......yzzzo..',
 '......y*yyzzo.',
 '.....yyz..ozzo',
 '.....wzo..oyzo',
 '.....zyoooozzo',
 '.....zzyyyzzo.',
 '....yzoozzo...',
 '...yzo........',
 '..yzo.........',
 '.yzzzo........',
 'yzozo.........',
 'yzzo..........',
 '.oo...........'
 ],
 '⛵':[
 '......iRrr....',
 '.....wzzR.....',
 '....wwkz......',
 '...wwnkiw.....',
 '..wwwnkiww....',
 '.wwwnnkiwwu...',
 'wwwwnnkiwwuu..',
 'nnnnffkiiiii..',
 '......k.......',
 'hrrrrrrrrrrrrR',
 '.dccbcbbbcbbc.',
 '..cccccccbcc..',
 '.tttmmMtttmmM.'
 ],
 '🪁':[
 '....rr.......',
 '...rhrp......',
 '..rrirpp.....',
 '.rriirppp....',
 'rrrirrpppp...',
 '.yiiizmmM....',
 '..yyizmM.....',
 '...yyzM......',
 '....yo.......',
 '....l........',
 '...pklp......',
 '...pllp..mm..',
 '......llmzz..',
 '........l..ll'
 ],
 '🚂':[
 '.w.nwwn.......',
 '..wnnnw...ny..',
 '...ww....rrrr.',
 '..CCCC..RGGGR.',
 '...BC...RwsmR.',
 '...BC...RwmMR.',
 '.yyyzzzzRGRRG.',
 'rMMMMMMMRGRRG.',
 'rttmmmmMRGGGG.',
 'DMMmMMMMGGRRD.',
 'rrRRRRRRRRRrrR',
 '.kkBkkkBkkkBk.',
 '.kzk..ko..kzk.',
 '..k....k...k..'
 ],
 '🚀':[
 '..........rhR',
 '........rrrRR',
 '.......rrrRDR',
 '......w*irRD.',
 '.....wjBjiu..',
 '..rrwwttjuu..',
 '.rRwiwjjiun..',
 'rrRinwnnnuRR.',
 '...nffnnnRR..',
 '..oziinnRR...',
 '.z*yoo..R....',
 'yzzo.........',
 'yo...........'
 ],
 '🏮':[
 '.....zz.....',
 '....k..k....',
 '..CllbbllC..',
 '...zzzzzz...',
 '..RhrhrrRR..',
 '.RhrhyyhrRR.',
 'RhroywiyhrRD',
 'Rrozw*wyzrRD',
 'Rrozw*wyzrRD',
 '.RroywiyrRD.',
 '..RrryrrRD..',
 '...zzzzzz...',
 '..CllbbllC..',
 '.....zz.....',
 '....rhRR....'
 ],
 '🎟':[
 '.rrRRRRRRRrr.',
 'hhprhrrrurrrR',
 'h*yewwwyeuwwR',
 '.hwiRiywiurr.',
 '..wiRirwiuw..',
 '.hwiRRywiurr.',
 'hrwiiiiiiurrR',
 'hrhhhhhhhrRRR',
 '.rrrrrrrrRRR.'
 ],
 '🧳':[
 '....kbbbkk....',
 '...bk....bk...',
 '..hheeeeheed..',
 '.deeelddeldee.',
 '.bllglbbblbbb.',
 '.bwwzbddzbbtb.',
 '.djuubdddbmtb.',
 '.ddddbdddbddd.',
 '.dbcdbdddbddd.',
 '.bcklbbbbbccc.',
 '..llklllklbk..',
 '..k........k..'
 ],
 '🚕':[
 '.....wwww.....',
 '.....CllC.....',
 '...yyyzzyzz...',
 '..ysmjkssmjo..',
 '.ysmmjksmmjjo.',
 'yyzzzzzyzzzzzo',
 'iwzzkBkBzzzrrD',
 'ozCzzBjCzzzooo',
 '.kkkbbbbbbkkk.',
 '.knk......knk.',
 '..k........k..'
 ],
 '💎':[
 '...stttsss...',
 '..s**sshstm..',
 '.sw*jsttsjmm.',
 'swjtsssjstjmM',
 'jmmjjjjjjjjBB',
 '.BsjsttsmjfB.',
 '..BjsttsMjB..',
 '...BstsmjB...',
 '....BsmBB....',
 '.....BMB.....',
 '......B......'
 ],
 '🪐':[
 '...........ez.',
 '....nnfff.zz.y',
 '..n*fffffy..z.',
 '..fssjjfj..y..',
 '.ftffFFjjyzj..',
 '.fnffjjyyBjjF.',
 'eyfjBzyiBFFFB.',
 'y.jyyiffeffBF.',
 'yzzjffjjjFBB..',
 'oo..jfffFBB...',
 '.....BBBB.....'
 ],
 '✏':[
 '.........ppr.',
 '........puhpR',
 '.......nfprR.',
 '......infnR..',
 '.....izynf...',
 '....izozz....',
 '...izozz.....',
 '..izozz......',
 '.izozz.......',
 '.iweo........',
 '.kie.........',
 'kl...........'
 ],
 '🎀':[
 '.hrrr....rhrr.',
 'h*uurr..rruhhr',
 'rprRRrrrrRRrhr',
 'rRrrrhzrrrRrrR',
 'rrrrRhrrRrrRRR',
 '.RRRDrrrRRRRR.',
 '...rrR..Rpr...',
 '..hrrR..Rphr..',
 '.hrrR....Rphr.',
 'rhrR......Rrrr',
 'r.RR......RR.r',
 '...R......R...'
 ],
 '🦊':[
 'dd..........dd',
 'cpc........cpc',
 'dRccdddddccuRd',
 'dbrdddeeddcbbd',
 '.cdd*eeedddbc.',
 '.ddeddddddccc.',
 'cedeekddkedcdc',
 'ieekkeeekkcedi',
 '.ieuhwwwwhuei.',
 '..iwwwkkwwwi..',
 '...iiwkkwii...',
 '.....iwwi.....'
 ],
 '♛':[
 '.....wz.....',
 'y....zo....y',
 'zo...zy...zz',
 'zz..y*zo..zo',
 '.yy.yzzo.yo.',
 '.zzyyyozzoz.',
 '.zhrzyymjzz.',
 '..zrzzzmzo..',
 '..oyyyyyzo..',
 '..booooobb..',
 '.zyyyyyyzzo.'
 ],
 '🫧':[
 '........ssw...',
 '.......s*wnt..',
 '...sss.snnmt..',
 '..s**tssmmM...',
 '.s*tnntts.....',
 's*wnnnnnts....',
 'ssnnnnpnns....',
 'snnnnupupt....',
 'tnnuuuupum....',
 '.tnuwwuupm....',
 '..mnnnfft..tw.',
 '...mtttm..t*sm',
 '..........mmM.'
 ],
 '🎂':[
 '......z......',
 '.....y*o.....',
 '......r......',
 '.....wn......',
 '...wwhwrrww..',
 '.rwwwwerrwwr.',
 '.hrrwwpwwrrp.',
 'wiwuuwwppwwww',
 'wwwhwwwhwwwhu',
 'eiiuiiuwiiuud',
 'rpppppppppppR',
 'deeeeeeeeeedd',
 '.ddddddddddc.',
 'Bnnnnnnnnnnnf'
 ],
 '🎹':[
 '...nnnnnnn...',
 '..CBBFfBBBk..',
 '..Byywtoozk..',
 '.CmmMmmMmMMk.',
 '.CBkCBkkCBkk.',
 'CBBkBBBkkBkkk',
 'knkknknkkknnk',
 'kwkkwkwkknwwk',
 'kwknwkwknkwwk',
 'kwknwkwkwkwwk',
 'knknnknknknnk',
 'kkkkkkkkkkkkk'
 ],
 '♫':[
 '.........ttm',
 '......ttmmMM',
 '...tttmmMjjj',
 '...mmMjjjjjB',
 '...jB.....jB',
 '...jB.....jB',
 '...jB.....jB',
 '...jB..ttmjB',
 '...jB.stmmjB',
 '.ttmB.mmmjjB',
 'stmmB..jjBB.',
 'mmmjB.......',
 '.jjB........'
 ],
 '🥁':[
 '...dz....ze..',
 '...cz...zd...',
 '....cz.jd....',
 '...nieyndfn..',
 '.nnwiwywiwnn.',
 'BnnniiiinnnnB',
 'yyyyzzzzzzzoo',
 'RyRrRyRrRyRrD',
 'RRyryryryryRD',
 'RRRyrRryRryDD',
 'zzzzzzzzzzooo',
 '.fBBBCCCBBBB.'
 ],
 '🔔':[
 '.....yy......',
 '.....oo......',
 '...zzzyzzo...',
 '..z*yyyzzzo..',
 '..*yyyzzyzo..',
 '..yyzyyyyzo..',
 '..yyzzzzzzo..',
 '.y*yzzyzyzzo.',
 '.yyoozzzzooo.',
 'zyyyyyyzzzzzo',
 'ocbblbbblbbco',
 '.....yzo.....',
 '.....oo......'
 ],
 '☕':[
 '...w...s.....',
 '..i...ww.....',
 '...w...i.....',
 '.wwwwwwwww...',
 'wcbllllbcuw..',
 'webbbbbewwwwu',
 'wwwiiiiwwu..e',
 'wwwuRRuwwu..e',
 '.wurrRuwiuwe.',
 '.iwuRuwieu...',
 '..iwiiiei....',
 'nnnuvvvunwnnn',
 '.ffffnnnffff.'
 ],
 '📷':[
 '.ij..CBBBC....',
 '.kk..jnnnB....',
 'BnnnfBBBBfffnB',
 'CCrrBBjjBCCiBC',
 'kCBBjs**jjBCBk',
 'kkCjtCCCBfjkkk',
 'kkBjsCw*CBjBkk',
 'kkBfmCBBCtjBkk',
 'kkCBjttttjBkkk',
 'kCCCBffjjBCCCk',
 'CBBBCCCCBBBBBC'
 ],
 '🌙':[
 '....yi.......',
 '...y*i.....s.',
 '..y*e.....sws',
 '.ywe.......s.',
 '.yyz.........',
 'ywyzo........',
 'ywyzo......y.',
 'yzyyz.....y*y',
 '.yzyyzo....y.',
 '.oyzyyyyzyyz.',
 '..ozyyyyyyo..',
 '....oooooo...'
 ],
 '🧤':[
 '..frrrR...rrrR..',
 '.rp*rrR..rp*rrR.',
 '.rprrrR..rprrrR.',
 '.rrrrrR..rrrrrR.',
 '.rwwwrRRRrwwwrR.',
 '.rrwrrRprrrwrrR.',
 '.rrrrrRphrrrrrR.',
 '..RRRRR..RRRRR..',
 '..wwwnn..wwwnn..',
 '..nnnnf..nnnnf..'
 ],
 '🍕':[
 '..dzzzddddd..',
 '.ezzzyyyzzzd.',
 'd*oddccddocco',
 '.ddyyrrrryyz.',
 '.yyrwrRRyzyz.',
 '..yrRryyyzzo.',
 '..zyyyrrrzo..',
 '...yzrrRRzo..',
 '...yyRryzo...',
 '....yzyyz....',
 '....zryzo....',
 '.....yzo.....',
 '.....zo......'
 ],
 '🥞':[
 '....iizzw....',
 '..ieizyzzie..',
 '.ezzddoozzzi.',
 'ewzzccodddzzo',
 'ceeddzzcdeedc',
 '.bbbcobbdcbc.',
 'deeecoddcdded',
 '.bccoodbbccb.',
 'deeccdddddeed',
 'wccccbbbbbccw',
 '.nnwwwwwwwnn.',
 '..ffnnnnnff..'
 ],
 '🍨':[
 '.......gg....',
 '......G......',
 '.....rhR.....',
 '...wwrRRnp...',
 '..e**euuupP..',
 '..ewiuwwwuP..',
 '.rohuuhppzzy.',
 'hhrrhhpPRzyzi',
 'rswwttstttmmM',
 '.tstsssstmmM.',
 '..mtssssmmM..',
 '....mmMMm....',
 '.....wmM.....',
 '...sstttmm...'
 ],
 '🍜':[
 '..y........z..',
 '...z..ww..o...',
 '....o..i.oo...',
 '...yyzwwzrr...',
 '.gqeyoyyyorrw.',
 'wgyoeoyyyzroww',
 'wiiozzoyyyyiiw',
 'BRrrrrrrrrrrRB',
 '.trwwrrwwrttM.',
 '.mttwrrrwmmmM.',
 '..MmmmmmmmmM..',
 '...MMMMMMMM...',
 '....RRRRRR....'
 ],
 '🍉':[
 'rrrrrrrrrrrrr',
 'hhkrhrhrhrhhr',
 'rrrhrrkrrhkrr',
 'rrkrrhrrrrrrr',
 'ihrrrhrrkrrri',
 'giirrkrrrrrig',
 '.giirrrrrrigG',
 '..GgiwwiiigG.',
 '...GgggggGG..',
 '....AAAAA....'
 ],
 '🎨':[
 '....ieeeee...',
 '..iwrrieeeed.',
 '.iwirrreejjed',
 'iweeyyeejjjed',
 'wweyeyeeeebbd',
 'iegggeeeeb...',
 'iegggeeed....',
 'ieeeemmmeed..',
 '.edddmmmeed..',
 '..eeddddddd..',
 '...ccccccc...'
 ],
 '🌸':[
 '....p..p....',
 '...p*ppup...',
 '...puuupp...',
 '.pppuuupppp.',
 'p*uuuppuuupP',
 '.pupuyyuppP.',
 'ppupyyzppupP',
 '.PpppzPpppP.',
 '..PuuPPpuP..',
 '..puppPpup..',
 '..uupP.Pup..',
 '..PP....PP..'
 ],
 '🐶':[
 '...ieeieei...',
 '..i*wweewii..',
 '.ddweeiiwecd.',
 'dccweeiweeccc',
 'cbciekiekkcbc',
 'cbciekiekkcbc',
 'bbciuwkkwubcb',
 '.bbiewkkwiib.',
 '..eiiwrrwie..',
 '...ciiwiiic..',
 '...DrrrrrD...',
 '.....zz......'
 ],
 '🐈':[
 'e..........e',
 'de...ed...ed',
 'dpeeeddeeedc',
 'dpueddddeupe',
 'deeededeeeec',
 'deeeeeeeeeec',
 'dieekiikeeec',
 'eihkiwwikhei',
 'miuwwwkwwuum',
 '.euiwkkkwiu.',
 '..iwwwwwwi..',
 '...rRzrrR...'
 ],
 '🐰':[
 '.ww......ww.',
 'w*un....wwun',
 'wwpn....wwpn',
 'nupp...nnpun',
 '.nun...wpun.',
 '.wwwwwwwwnn.',
 'wwwwwiwwwwwn',
 'wwkwwwwwwkwn',
 'wwkwwrwwwkwn',
 'wpuwiikiwupn',
 '.uwwwwwwwwn.',
 '..uwwwwwwu..',
 '...nrrrrn...'
 ],
 '🦉':[
 'd..........d',
 'dc...dd...dc',
 '.dcdeeedddc.',
 '.deeeeeeeec.',
 '.eiiieeiiie.',
 'be*kkirkk*eb',
 'ceikkiokkiec',
 'cdeetooieedc',
 'cceiiiiyiedc',
 '.cedededeec.',
 '..ccdddedc..',
 '...ccddcc...',
 '...zo..oz...'
 ],
 '🐝':[
 '...s.....s...',
 '..swt...swt..',
 '..tstmmsttt..',
 '...mMmmMmm...',
 '...yyyyz.....',
 '..z*yklkkzo..',
 '.oyyyklykoz..',
 'kyzyyklykkok.',
 '.oyzyklkkzo..',
 '..ozzzzzzo...',
 '....oooo.....'
 ],
 '🦋':[
 '..............',
 'mp....kk....pm',
 'mttk..kk..ktmm',
 'm*sttk..ktt*sm',
 'ftsnfmkkmfnstf',
 '.ffnfjkkjfnff.',
 '..FBjCkkCjBF..',
 '..pFPjkkjPFp..',
 '.PpuhPkkPhupP.',
 '.puhpFkkFphup.',
 '..hFF....FFh..'
 ],
 '🐸':[
 '..qgg...qgg..',
 '.gwwggggwwgG.',
 '.gkwiqqgkwig.',
 'gqqgggqgggggG',
 'ggggqqqqggggG',
 'ghgggGgGggghG',
 '.ggiikkkiigG.',
 '..GgwwwwngG..',
 '..ggwwwwigG..',
 '.ggGiwwiiGgG.',
 '.GggggggggGG.',
 '...AA...AA...'
 ],
 '☂':[
 '......i......',
 '.....rrR.....',
 '...rhwwhrr...',
 '..rhwwwwwrR..',
 '.rhwwrwwwrRR.',
 'rhwwrrrrwwrRR',
 'rwwhrhhrrwrRR',
 'RwR..RzR..RwR',
 '......y......',
 '......e......',
 '......z......',
 '......o..y...',
 '......c..z...',
 '.......oo....'
 ],
 '🍂':[
 '.......d.....',
 '.......hd....',
 '...r..rro....',
 '..rr..rro..h.',
 '..rhrrooohrr.',
 '...rhrrooor..',
 'rhhroorrrrorh',
 '.rhrroorrorr.',
 '..rroorroor..',
 '...orrrroo...',
 '..RRRrcRRR...',
 '.....c.......',
 '....b........'
 ],
 '🎁':[
 '...rr....rr...',
 '..r**r..r*hR..',
 '..r..prrp.RR..',
 '...RrryrrRR...',
 'wiiiiiRRiiiiie',
 'yyyyzyRRyyyyzo',
 '.rDDDDRRDDDDR.',
 '.tmmmyRymmmMM.',
 '.mtmmyRymmmMM.',
 '.mmmmyRymmmMM.',
 '.mmMMyRyMMMMM.',
 '.MMMAyRyAAAAM.'
 ],
 '💧':[
 '.....s.....',
 '....tsm....',
 '...sttmj...',
 '..s**ttmj..',
 '.swssttmjB.',
 '.twsstmmjB.',
 '.tsttmmmjB.',
 '..mtmmjjB..',
 '...mjjBB...',
 '....BBB....'
 ],
 '🌿':[
 '......qggggq.',
 '.....gqgggGG.',
 '.....gqGGGG..',
 '.....gGGG....',
 '....gG.......',
 'qgg.gG.ggqgg.',
 '.gggG.gqgGGG.',
 '..ggGGgGGG...',
 '....gGG......',
 '....GA.......'
 ],
 '🧵':[
 'wwwiiiiiiiw',
 'ccddeddcbbc',
 '.rpphppprR.',
 '.PpphprRrD.',
 '.PrphppprR.',
 '.rphprrrrr.',
 '.RpPrrRRRD.',
 '.RprhhpprR.',
 '.RpprRrrrD.',
 '.RrrrrRRRD.',
 'iweeeeeeedb',
 'ccbbbbbbbbb'
 ],
 '🧣':[
 '.rr....rrr..',
 '.rhrrrprrr..',
 '.rrrhprRRR..',
 '.wwwrrRDDD..',
 '.rrrRRRRRd..',
 '..RRprrrR...',
 '..RrrrRRRr..',
 '..rwrRrwrrr.',
 '..rwrRrrwwr.',
 '..rrrDrrrww.',
 '..DDD..DRrD.',
 '..r.r..r.r..'
 ]
}
// Critical puzzle marks are tiny sprites, independent of the device's emoji fonts.
for(const [v,art] of Object.entries({
 '🧦':'....wwww./....hrrR./....rwwR./....rhrR./....wwRR./...rhrrw./..rhrrrw./.wwrrRR../.wwRRR.../..RR.....',
 '🧢':'...jjjj.../..sj*jjB../.jjjwwjBB./.jjjjjjBB./.BBBBBBBB./.jjjjjBB../jjjBBBB...',
 '🧶':'...pppp.../.pPppPPp../pPpPhhpPP./ppPppPppPP/ppPpPppPP./PppPhpPP../.PPppPP..p/..PPPpppp.',
 '🍊':'.....bggG./....byy.G./..zzzzzz../.zy*zzzzo./.z*zzzzzo./.zzzzzzoo./.zzzzoooo./..oooooo..',
 '📕':'..hhhhhR../.hrrrrrR../.hryyyrR../.hrrrrrR../.hrrrrrR../.hrrrrrR../.hDDDDDD../.Dwwwwww../.DDDDDDD..',
 '🎷':'..yyy..z../....z.yyy./....z..z../...yzz.z../....z..z../...yz..z../....zyyz../....oooo..',
 '👓':'b........b/b........b/kkkk..kkkk/ks*skks*sk/kjssk.kssk/.kkk..kkk.',
 '⏰':'.RR....RR./RrhR..RhrR/.RkkkkkkR./.kwwkwwwk./.kwwkwwwk./.kwwkkywk./.kwwwwwwk./..kkkkkk../..b....b..',
 '★':'....y..../...yyy.../...yyz.../yyyyyyzzz/.yyzzzzz./..yzzzo../.yzzzzz../.zz...zo./.o.....o.',
 '✿':'...ppp.../...pPp.../.pppPppp./pPPyyPPp./.ppyypp../..pPPp.../.pp..pp..',
 '☾':'....yy../..yy.../.yy..w./.yz..../.yzo.../..yzyyy/...zzz..',
 '☀':'....y..../.y..y..y./...zzz.../..zyyyz../yzzyyyzzy/..zyyz.../...zz..../.y..y..y./....y....',
 '🪨':'...vvv.../..vnnvv../.vnnvvvl./.vvvvvvl./vvvvvllvl/vvlllllll',
 '🔒':'..CCC.../.B...B../.B...B../yyyyyyz./zzzczzo./zzzczzo./ooooooo.',
 '❄':'...s.../.s.s.s./..sss../ssswsss/..sss../.s.s.s./...s...',
 '⛺':'....z..../...zyz.../...zyo.../..zyyyo../.zyykyyo./.zykkkyoo/zykkkkkyo',
 '🐔':'...r.r.../..rRrr.../.wwwwww../wwwwwwkw./wwwwwwzzo/.iiwiwR../..iiiR.../..o..o...',
 '🚿':'....BBB../...B***B./..BBsssB./..ssBBBB./..j...B../.j..j..../...j..j../.j...j...',
 '🧽':'..yyyyy../.ywzyzzy./.yyyyyyy./.zyyyyzz./.yyyyzzy./..ooooo..',
 '↗':'..wwwww/.....ww/....w.w/...w..w/..w...w/.w...../w......',
 '↘':'w....../.w...../..w...w/...w..w/....w.w/.....ww/..wwwww',
 '✧':'....w..../...w.w.../..w...w../ww.....ww/..w...w../...w.w.../....w....'
}))charmArt[v]=art.split('/')

const charmAlias={'❤':'♥','💕':'♥','💌':'✉','💖':'♥','📮':'✉','🎵':'♫','🎶':'♫','♪':'♫','🌂':'☂','☔':'☂','🐕':'🐶','🐩':'🐶','🐇':'🐰','🐱':'🐈','📸':'📷','🍁':'🍂','🟦':'💎','🌼':'🌸','💐':'🌷','🌹':'🌷','💿':'♫','🥣':'🍜','🍲':'🍜'}
const charmCache=new Map()
const charmBadges=(
 '🏀 ⚾ ⛳ ⚽ 🎾 🎳 🎯 🎯 🏅 🧣 🏅 🏅 🏅 🎱 🏅 ⚽ 🎀 '+
 '✉ 🔑 🚕 ⛵ 🪁 🚕 ⛵ 🫧 🧤 🚕 🚂 🏅 🚀 🚂 ⭐ 🏮 ⛵ '+
 '🏮 ✉ 🌿 🪐 ✏ 🎀 💧 🦊 ♛ 🫧 ⛵ 🎂 💎 🏮 🧳 🎟 🧵 '+
 '🎹 🥁 🔔 ♫ ♫ ♫ 🧤 🏮 ☕ ✉ 🧳 📷 🎟 ✏ ✏ 🎀 ✏ '+
 '🍪 🍕 ☕ 🥞 🍨 🎂 🍜 🍜 🍉 📷 🌷 🎨 🌸 🔑 ⭐ 🧵 🧋 '+
 '⛵ 🌷 🐶 🌿 🦉 💎 🐝 💧 🦊 🍂 🐰 🦋 🫧 🐸 💧 🧤 🌿 '+
 '🐈 ☂ 🌙 🧣').split(' ')
function badgeSymbol(id){return charmBadges[id]||'⭐'}
function charmDesign(symbol){
 const key=String(symbol).replace(/[\ufe0e\ufe0f]/g,''), glyph=Object.hasOwn(charmArt,key)?key:charmAlias[key]||key
 if(charmCache.has(glyph))return charmCache.get(glyph)
 if(!Object.prototype.hasOwnProperty.call(charmArt,glyph))return null
 const src=fineGrid(charmArt[glyph],glyph),rows=src.length,cols=Math.max(...src.map(s=>s.length)),runs=[]
 const cell=(x,y)=>{const s=src[y]?.[x];return !s||s==='.'?'':s}
 const edge=(x,y)=>cell(x-1,y)||cell(x+1,y)||cell(x,y-1)||cell(x,y+1)
 for(let y=-1;y<=rows;y++){
  let start=-1,last=''
  for(let x=-1;x<=cols+1;x++){
   const col=cell(x,y)||(edge(x,y)?'k':'')
   if(col!==last){
    if(last)runs.push([start,y,x-start,last])
    start=x;last=col
   }
  }
 }
 const sprite={cols,rows,runs,glyph}
 charmCache.set(glyph,sprite)
 return sprite
}
function paintCharm(ctx,symbol,x,y,size,t){
 if(typeof symbol==='string'&&symbol[0]==='@')return studioPaint(ctx,studioLooks.get(symbol.slice(1)),x,y,size,instant?0:.05*sin(t*2))
 const item=charmDesign(symbol)
 if(!item)return false
 if(size<=0)return true
 if(keepsake(ctx,item.glyph,x,y,size,t))return true
 const {cols,rows,runs}=item,unit=size/(Math.max(cols,rows)+8)
 const saved=c;c=ctx
 paperCuts('sigil/'+item.glyph,x,y,unit,cols+2,rows+2,1+cols/2,1+rows/2,(b)=>{
  for(const [u,v,length,key] of runs)b(u-cols/2,v-rows/2,length,1,charmInks[key]||charmInks.k)
 })
 c=saved
 return true
}
function pixelCharm(symbol,x,y,size,t=0){return paintCharm(c,symbol,x,y,size,t)}
function charmCanvas(canvas,symbol,t=0){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 ctx.clearRect(0,0,w,h)
 return paintCharm(ctx,symbol,w/2,h/2,Math.min(w,h),t)
}

;
// Extra tokens for the sports, railway and wildflower collections.
for (const [glyph,rows] of Object.entries({
  '🤸':'....i....i../....d...d.../.....nnj...d/..hh.jjM..cb/.hrrrBmmmd../.ciibBMmM.../..ukicmMj.../...d..jkj.../..s..d..d.../....cc..cc..',
  '🏹':'.d.......zzz/..dz...zdzz./.c..w.zdzz../.c...zd...../.d..zdw...../..dzd..w..../..zdc...w.../.zddcd..w.../mr..dcdcbed./m....dccc...',
  '🥌':'....rrrRR../...rhrRR.../......rR.../..kkkkkkk../.CCjnnnnCB./CnssnnnfjjC/CnfjffffffC/CCCBBBBBCBC/.CCCCCCCCC.',
  '🏃':'..mm......./.m*sm....../tmmmjj...../ssjjjnm..../.ksjjmm..../.knjmjnmkk./..kBmmjjiwm/..wwwwwwwwm/..RrrrrrrrR',
  '🎿':'...mm....zz/.m*tm..z*zz/.mmM...zz../.mmM..zoo../.BB...zz.../mmM..zyo.../mmM..CCC.../jB...zz..../mM..zzo..../mM..zzo....',
  '🚲':'......kbb../...kk..kd../..mr..kr.../.mmrrrrrr../kkrrkrkrkk./k.kk.krkk.k/k.kkrkrkk.k/.kk..z..kk.',
  '🤺':'.........sn/........ssn/.......ssn./......ssn../.....ssn.../..o.ssB..../..ozsB...../...zo....../..brzo...../.zb..o...../zo.........',
  '🧗':'....tt....../..mttttmm.../.mMt..tMM.../.mM....tM.../.mm....oo.../.mm....zz.../..mM...oo.../..tmM.mMM.../...tmmMM..../....MMM.....',
  '🏐':'...wwwii.../.wwnwwwiiw./.wwnnwwwin./wwwnwwnnwii/wwnwwnwwwwi/nnwwnwwwnni/wnnnnnnnwin/.iwiwwnnin./.niinwwnnn./...finnf...',
  '🪢':'..e.....oe./.eec...eec./e..oceec..c/.ec.ee..cc./..eweoece../.eecccccee./.ec.e..e.c./..eccceccc./...ec.co.../..eo..cc...',
  '📬':'...zz....r../.nmrrMmmrrr./mttmrrMmrrr./mMmmrMMMrr../MwwwrMmmrm../MwiuwmmmmM../MiwuwmmmmM../MmmmmMMMMM../....ic....../....db......',
  '🚌':'..zyyyyyzo../.yzzzzzyzzo./z*sjjsjjsszo/yiMwjMwjMMzz/ysmjsmmjsmzz/ynnyyyynnnzo/rryrrrrrrroo/.kkk....kkk./.knk....knk./..k......k..',
  '🪵':'.......bb.../.....cdcccb./...cdcccbbe./.dbcedcbbeec/ddebbbdbbccc/cibbcbdbccc./ceicbcbbbc../ciiicbcbb.../.dddcb....../.bcb........',
  '🤿':'.........mmR/.........mM./.........mM./.CyzzCCzzyC./CsstjjsttjjC/CswtjBw*tjjC/CwttfBBstffC/.CCjjCCjjCC./.....rR..mM./.....rRmtmM./......mmmM..',
  '🚡':'.........b./....bbbbbc./bbb..vv..../.....bk..../..rrrRRRR../.r*ssssssR./.rmsjmjssR./.rjjjBjjmR./.ryyywyyyo./.rrrrrrrrR./..DDDDDDD..',
  '🚋':'....kok..../...bo.o..../....kok..../..bllllbb../.cwwCwwidb./.bmtBtmjbb./.bsjCjfBbb./.bjjBBCCbb./.zoyoyyyob./.rdcccdccR./.bbBlblbbl.',
  '🛹':'.........mM./.......mmMM./.....mmmMjk./....mttMj.k./..mtttMjj.../.mbmmjjB..../mmmMMjB...../.jjBlkb...../..kk.k......',
  '🔦':'.......ozyy./......oew*wy/.....obeiiiy/....dcbweidz/..jmbccbeezo/.jmmmccbbbo./jmmMMBBbb.../BMMjBB....../.BjjB......./..BB........',
  '🛶':'....c......./....zc....../.....c....../.....oc...../d.....cd...d/decdooodcded/.ebcbccccdb./.ccbcccbbdcb/..bbbbbbb.dz/...........d',
  '🧩':'....gqGG..../....ggGG..../.....gg...../gqqqgggggg../gqggggggGG../gggqggggggqq/.GGggggggggG/..GgggggggGG/.GggggggGG../GGGgG..gGG../GGGGG..GGG..',
  '🚰':'..r.rr..r.../..rrrRrrr.../....fn....../....Bj....ib/...swsssssni/..BnByjbbbbj/..Bf......fl/..jj......bb/..s........./.stj......../..j.........',
  '🪣':'...nnnnn..../..nB...nB.../.nB.....nB../.nnnnnnnnn../nttttttttmnB/r**hrrrrrrRD/.rhpprrrrRD./.RrprrrrRRD./.RrprrrrRRD./..rprrrRRD../..rrrrrrRD..',
  '📻':'..z........./...o......../....b......./..rrRRbRRR../.rhhttmmrrR./rrkkkkkkkkRR/rjjtffjj*erR/rjlllklzzrrR/rjljCklzzrrR/rjjllljmrRRR/RrrrrrrrrrRD/.k........k.',
  '🪕':'........zzo./.......zozz./.......dzo../......cb..../....bcbb..../..eideb...../.ewwwie...../zwwBwyi...../zywkiie...../oeiiiid...../.zeeed....../..odd.......',
  '📝':'iiwwwwww.../i******w.hh/ibbbbbwshhp/iw**wwizzp./ibbbwiizo../iw**iizo.../iwwiizo..../iwbirnw..../iwiibww..../iwwwwww..../eeeeeee....',
  '🪧':'.......z..../...wwwwwww../..dideiwdid./.dididedebid/dbbdbbbcbddd/.zeeeceeezo./.....lb...../.....cb...../.....cb...../.....cb.....',
  '🔗':'.......jjB./......nstmB/.....nff.mt/....nf...mm/...ns..fnjB/.jjjjsnjBB./jttsffB..../tn.jjf...../tm..mj...../Bfmmj....../.BBj.......',
  '📰':'...nnnnnnnnn/...n**i*iiin/...nClCbnbvn/nnnniuuiiiin/nnnnjjnffvnn/ninnMnnffvnn/n.nniiiiiiif/n.nnbbbbbbnf/n.nniiiiiiif/n.nnfvvfvbnf/.nfffnnnnff.',
  '🏺':'..idddii../..deiiic../...dedc.../...dedd.../..ccdedc../.czyeeyzc./cze**eieec/ctmmmmmmMc/diiytmtzid/ccMMMMMMMc/.cddedddc./..bbccbb../..dedddc..',
  '⚙':'....nnf..../.t..njB..j./.jjffnnnjB./.njjfffjff./..jfjjBBf../nntfj..BFjB/fftnj..FFfB/BBjjfffjjjB/..jjBFFFj../.nnjjjfjfj./.fB..jj..B.',
  '🎆':'.....y....../..t..z...p../...m.z..P.../....t..p..../.yyy.w..ssj./....*..t..../..t..y..p.../.m...z...P../....o......./.....z......',
  '🎣':'.........b./..zz...bc../.dyzzo..bc./dy*eyyyzoc./iykyyiwybbo/zzirryezobb/ozzzeeeozcb/.ozzoooyzoo/..ooc...dzo/...........',
  '🐑':'...www....../..w*nnwww.../.wwiwwwwwn../w*nbbbbbwnn./wwbcdeecbwn./weckdkdkdbdd/wwblbdbblcnn/.wnllkkkbn../..wnnvvnn.../..bl...bl...',
  '🐚':'.....iiw..../...i*wuuii../.iiw**iiupi./iwuwwiiiuphi/uwufwiuyiiie/uufwyeuiyiii/.unuupuuudu./.piuupupued./..piipuuud../....udded.../....upeu....',
  '🐢':'........qgg./.......ggqkG/....gqgAAggG/..ggAAgggGG./.gGGGAqqgA../gGqgGAqgGA../AGGGAAggGAGG/.AyyyyyyyoGg/..gG....gG..',
  '🌌':'CCCCCCnnCCC/CfCCCCCffjC/CCnnCCCnnnC/CCnfnnnCnCC/CffnnnyffCC/Cnn*ny*ffCC/CfnyynnnCCB/CnfffnBfCCC/CnnffBB*BBC/BBBnCCCBBBC/CCBBBBBBBBC',
  '🐿':'.....gG...../...GGeegGG../..dlclceble./.lcecelcelcl/bccccbbccbbB/.deiddeedcb./.deiidddccb./.cdedddccbb./..ccddccbb../...ccbbb..../.....bb.....',
  '🦭':'...wwww...../..w*wwnn..../.wnkhkwwn.../.wnwiwwnn.../.nwnknnff.../.wnwwnnnfff./.jnwwwnn...j/..nwwwntnnns/..fwwnnfnnnf/...nnnffnnnf',
  '🕸':'.....i...../.u...u...u./..unnnnnu../..nu.u.un../..n.u.u.n../nnuuuwuuunn/..n.u.u.n../..nu.u.un../..unuuunu../.u...n...u./.....n.....',
  '🐧':'...kCCk..../..jjCCkk.../.CjjjCkkk../.Cwwwwnnk../.Clkwkkwk../.Cshyohwk../.CCwwwnkk../Bknwwwwkkk./kCnwwwwnkk./.Cnnwwwnk../..Cnnnnk.../..zo..oz...',
  '🦫':'..dd....dd../.ceec..ceeb./..cdddddcb../.dddeeeeddb./.cekkckkccb./.deeeCeeccb./..ceeCeecc../.ddcwnwcccb./.ccbwnwbbbb./..bccbbbcc../...bbbbbb...'
}))charmArt[glyph]=rows.split('/')
for(const entry of games){
 const name=entry.icon.replace(/[\ufe0e\ufe0f]/g,'')
 if(charmArt[name])charmBadges[entry.id]=name
}



for (const g of games.slice(106)){
 const glyph=g.icon.replace(/[\ufe0e\ufe0f]/g,'')
 const badge=g.badge||glyph
 if(g.art)charmArt['stamp'+g.id]=typeof g.art==='string'?g.art.split('/'):g.art
 charmBadges[g.id]=g.art?'stamp'+g.id:badge
}

function token(g,small=false){return '<canvas aria-hidden="true" data-ink="'+(g.look?.code||'')+'" data-token="'+g.id+'" width="112" height="112"'+(small?'':' class="token"')+'></canvas>'}
function stamp(g,title){return '<div class="stamp">'+token(g)+' '+title+'</div>'}
function fillTokens(){
 if(!root.querySelectorAll)return
 let active=c;
 for(const mark of root.querySelectorAll('canvas[data-catch]'))charmCanvas(mark,charms[+mark.dataset.catch]);
 for(const node of root.querySelectorAll('canvas[data-signal]')){
  c=node.getContext('2d');c.imageSmoothingEnabled=false;
  lamp(22,34,1.38,node.dataset.signal==='1')
 }
 c=active;
 for(const node of root.querySelectorAll('canvas[data-token]'))charmCanvas(node,node.dataset.ink?'@'+node.dataset.ink:badgeSymbol(+node.dataset.token))
}
// Small pixel stamps for the stationery. Rasterize once, including in offline gifts.
let stamps
function giftTrim(){
 if(stamps!=null)return stamps
 stamps=''
 if(typeof document.createElement!=='function'||typeof Path2D==='undefined')return stamps
 const a=document.createElement('canvas')
 if(!a.toDataURL)return stamps
 a.width=96;a.height=65
 const p=a.getContext('2d')
 if(!p||p.canvas!==a)return stamps
 const ink='#510e27',ivory='#fff3d6',gold='#ffaf32'
 function shape(color,path,edge,w=2){
  const q=new Path2D(path)
  if(edge){p.lineJoin='round';p.lineWidth=w;p.strokeStyle=edge;p.stroke(q)}
  p.fillStyle=color;p.fill(q)
 }
 function sprite(){
  const img=p.getImageData(0,0,a.width,a.height)
  for(let i=3;i<img.data.length;i+=4)img.data[i]=img.data[i]>104?255:0
  p.putImageData(img,0,0)
  return 'url('+a.toDataURL()+')'
 }
 for(let side of [1,-1]){
  p.save()
  if(side<0){p.translate(96,0);p.scale(-1,1)}
  shape('#bd0624','M48 25Q19 32 10 60L25 53L31 63Q34 44 51 30Z',ink,4)
  shape('#fa1732','M45 28Q23 33 13 56L24 50Q29 37 45 28')
  shape('#ff8084','M31 36L36 38L32 41L27 40Z')
  shape('#f2122e','M46 24C37 1 12 -10 5 20C-3 44 29 37 46 30Z',ink,4)
  shape('#a0021d','M6 21Q12 2 43 25L43 29Q8 46 6 21',ink,2)
  shape('#700119','M7 22Q15 5 42 28Q19 18 12 29Z')
  shape('#ff5364','M5 22Q11 1 40 22Q15 6 5 22M8 27Q17 40 42 29Q15 36 8 27')
  shape('#ff7880','M16 5Q20 2 27 5L23 13L15 12Z')
  shape('#ffdfbd','M17 5H23V7H17ZM13 8H16V10H13Z')
  shape('#b3001d','M31 8Q41 15 44 24L37 20Z')
  p.restore()
 }
 shape('#ca001d','M40 21Q47 17 56 21L55 34Q48 38 40 34Z',ink,4)
 shape('#ff2b43','M41 22Q48 19 55 22L53 30L42 29Z')
 shape('#ffb6a5','M42 22H49V24H44V27H42Z')
 const bow=sprite()
 a.height=48
 shape('#fa8b25','M28 40C6 48 -6 18 12 18C26 18 8 35 30 31Z',ink,4)
 shape(ivory,'M5 28Q5 16 15 20L16 24L10 29Z')
 shape('#be4017','M10 34L18 29L20 32L14 38Z')
 shape('#ff9e2f','M24 26Q19 -4 31 3L42 10Q52 7 65 10Q86 -10 82 23Q94 43 58 43Q16 45 24 26Z',ink,4)
 shape('#ff9194','M27 20L27 6L38 12ZM69 12L79 5L79 20Z')
 shape('#c94d14','M41 11L47 10L49 19L46 19ZM51 10H57L56 20H53ZM62 11L66 12L62 18H60ZM24 24L33 26L24 28ZM83 24L74 26L84 28Z')
 shape(ivory,'M28 36Q35 30 46 31Q53 18 61 31Q71 28 80 36Q57 47 28 36')
 for(let x of [41,66]){
  shape(ink,'M'+(x-5)+' 28q5 -14 11 0h-3q-3 -7 -6 0Z')
  p.fillStyle='#ff8480';p.fillRect(x-4,30,8,3)
  shape(ivory,'M'+(x-7)+' 42q-1 -10 8 -8q8 0 6 10q-7 5 -14 -2',ink,3)
  p.fillStyle='#db946d';p.fillRect(x-2,42,1,3);p.fillRect(x+3,42,1,3)
 }
 shape('#ed5565','M49 30H58Q54 42 49 30',ink)
 shape(ink,'M51 26H56L54 30Z')
 shape(gold,'M88 7L90 13L96 15L90 16L88 22L86 16L81 15L86 13Z')
 return stamps='body #lantern .flight .stack.cap:after{background-image:'+bow+'}body #lantern .flight:is(.intro,.playing) .stack.cap:before{background-image:'+sprite()+'}'
}

const JOURNEY_STYLE=`
/* This stitched line stays in the same relative position for all three stops. */
body #lantern .skyline-route{display:flex;align-items:center;justify-content:space-between;position:relative;gap:0;margin:0 7px 0 0;padding:0;list-style:none;flex:0 0 auto;width:clamp(152px,16vw,240px);isolation:isolate}
body #lantern .skyline-route li{display:block;position:relative;flex:1;padding:0;margin:0}
body #lantern .skyline-route li:last-child{flex:0}
body #lantern .skyline-route li:last-child:before{display:none}
body #lantern .skyline-route li:before{content:"";position:absolute;left:12px;right:-18px;top:calc(50% - 2px);border-top:3px dashed #ffe8ae;z-index:-1;filter:drop-shadow(0 1px 1px #461832)}
body #lantern .skyline-route li.lit:before{border-top:4px solid #ffd363;box-shadow:0 2px 0 #a14c39,0 -1px 0 #691b42}
body #lantern .skyline-route i{font:800 16px/1 system-ui;display:grid;place-content:center;background:#61324c;color:#fff7d9;border-radius:50%;width:31px;height:31px;box-shadow:0 0 0 2px #562944,0 3px 0 2px #51244190;border:2px solid #ffdda6;box-sizing:border-box}
body #lantern .skyline-route .current i{color:#681e31;background:#ffca60;border-color:#fff2b3;box-shadow:0 0 0 2px #832747,0 0 0 5px #ffda6970,0 0 18px #ffdf6d;transform:scale(1.09)}
body #lantern .skyline-route .lit i{background:#11665d;color:#fff7c3;border-color:#ffe285}
body #lantern .skyline-route.enroute li.lit:has(+.current):after{content:"";display:block;position:absolute;left:35px;top:calc(50% - 4px);background:#fff9cf;width:9px;height:9px;box-shadow:0 0 10px 4px #ffa020;transform:rotate(45deg);animation:flightBeacon 1.6s ease-in-out infinite}
@keyframes flightBeacon{0%{opacity:0}15%,70%{opacity:1}95%,100%{left:calc(100% - 6px);opacity:0}}
body #lantern .flight .arrival-cue{display:flex;align-items:center;text-align:left;line-height:1.4;color:#794456;font:700 14px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
body #lantern .flight .arrival-cue:before{content:'✦';color:#aa2d42;margin-right:7px}
body #lantern .flight .stops-caption{font-weight:700;line-height:1.4;color:#753553}
body #lantern .flight .stack.cap .to-stop{color:#942e45;font-size:16px;font-weight:700;line-height:1.35;overflow-wrap:anywhere}
body #lantern .flight .cap>.mini{flex-wrap:wrap;align-items:center}
body #lantern .flight .row.cap>.stack{overflow-wrap:anywhere;min-width:0}
body #lantern .flight .row.cap h2{line-height:1.14}
body #lantern .departed,body #lantern .departed *{pointer-events:none!important}
body #lantern .departed .stack.cap{animation:none!important}
body #lantern .flight .skyline-route i{font-style:normal}
@media(max-width:860px){
 body #lantern .flight .row.cap>.mini{gap:9px;max-width:44%;align-content:start}
 body #lantern .flight .skyline-route{width:139px;margin:4px 3px 5px}
 body #lantern .flight .skyline-route i{width:26px;height:26px;font-size:14px}
}
@media(max-width:490px){
 body #lantern .flight .skyline-route{width:117px;margin:2px 3px 5px}
 body #lantern .flight .row.cap>.mini{max-width:42%;gap:6px}
 body #lantern .flight .skyline-route i{width:24px;height:24px;font-size:13px}
 body #lantern .flight .row.cap button{min-height:33px;padding:5px 7px;font-size:12px}
 body #lantern .flight .row.cap .label{font-size:10px;letter-spacing:.04em;line-height:1.3}
 body #lantern .flight .skyline-route.enroute li.lit:has(+.current):after{left:25px}
}
@media(max-width:360px){body #lantern .flight .skyline-route{width:99px}}
@media(prefers-reduced-motion:reduce){body #lantern .skyline-route.enroute li.lit:has(+.current):after{animation:none;display:none}}

body #lantern .flight-score{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;line-height:1.3;color:#6a263c;font:700 14px/1.3 DM,system-ui,sans-serif}
body #lantern .flight-score span{display:inline-flex;gap:2px;flex-wrap:nowrap}
body #lantern .flight-score i{display:inline-block;font:normal 18px/1.15 Arial,sans-serif;color:#dcc9ae}
body #lantern .flight-score i.lit{color:#ffc043;text-shadow:1px 1px #873e20,0 -1px #c46c20,-1px 0 #b05b14}
body #lantern #lf-flyon{align-self:center}
body #lantern .flight:is(.intro,.playing){
 --case:0 0 0 2px #ffe9b9,0 0 0 4px #ff9081,0 0 0 9px #fa4457,0 0 0 11px #ad183a,0 0 0 13px #501632,0 6px 0 13px #a71339,0 9px 0 13px #501632,0 22px 32px #3e112c77
}
body #lantern .flight:is(.intro,.playing) .frame:has(+.hud){
 border-color:#401335;border-radius:10px 10px 0 0;box-shadow:var(--case)
}
body #lantern .flight:is(.intro,.playing) .frame+.hud{
 border:4px solid #401335;border-top-width:2px;border-radius:0 0 10px 10px;
 background:linear-gradient(#fffbdf,#ffe8ae);box-shadow:var(--case);
 clip-path:inset(0 -40px -55px)
}
body #lantern .flight .stack.cap:after,body #lantern .flight:is(.intro,.playing) .stack.cap:before{
 content:'';position:absolute;pointer-events:none;background-size:contain;background-repeat:no-repeat;image-rendering:pixelated;filter:drop-shadow(0 3px 0 #73153735)
}
body #lantern .flight .stack.cap:after{width:66px;height:45px;top:-27px;right:-20px;transform:rotate(14deg)}
body #lantern .flight:is(.intro,.playing) .stack.cap:before{width:84px;height:42px;top:-42px;left:18px}
body #lantern .flight .stack.cap button.hot{
 background:linear-gradient(#f63a50,#cd1236 48%,#b40930 50%,#c91732);
 border-color:#601330;box-shadow:inset 0 2px #ffaca1,inset 0 -3px #8f072a,0 3px #571831;
 text-shadow:0 1px #6d0223
}
body #lantern .flight .stack.cap button.hot:hover{filter:brightness(1.08)}
@media(max-width:980px),(max-height:660px){
 body #lantern .flight:is(.intro,.playing){--case:0 0 0 1px #fff0bb,0 0 0 3px #ff897b,0 0 0 6px #ef2947,0 0 0 8px #45152e,0 4px 0 8px #991331,0 6px 0 8px #45152e}
 body #lantern .flight .stack.cap:after{width:43px;height:30px;top:-20px;right:-9px}
 body #lantern .flight:is(.intro,.playing) .stack.cap:before{display:none}
}

body #lantern .playing:not(:has(#lf-sky-score)) .frame canvas{
 mask-image:repeating-conic-gradient(#fff 0 25%,#fffffff6 0 50%);mask-size:4px 4px
}
body #lantern :is(#lf-flyon,#lf-touchdown):disabled{visibility:hidden!important;pointer-events:none!important}
body #lantern .departed :is(.hot,.bare,button){pointer-events:none!important}
body #lantern .flight .frame:has(canvas[tabindex]){touch-action:none}
`
// The photo and letter travel inside the same gift. This code also ships in
// offline games. Only previews staged by the storefront use sample artwork.
const printStyles=`
body #lantern .print-slot{min-width:0}
body #lantern .print-slot .attach,body #lantern .print-tools{
 display:flex;align-items:center;gap:14px;width:100%;padding:12px 15px;text-align:left;
 border:1.5px dashed #cea78d;border-radius:14px;background:#fff6e7;color:#79304a
}
body #lantern .print-slot .attach:hover,body #lantern .print-slot.hover :is(.attach,.print-tools){border-color:#ad2542;background:#ffeddf}
body #lantern .print-slot svg{width:42px;flex:none}
body #lantern .print-slot strong{display:block;font-size:16px;line-height:1.4}
body #lantern .print-slot small{display:block;font:400 14px/1.4 DM,system-ui,sans-serif;color:#76505b}
body #lantern .print-slot .photo-message:not(:empty){margin-top:8px;color:#792e48;font-size:14px}
body #lantern .print-tools{border:1px solid #ead3ba;padding:12px 15px;gap:20px}
body #lantern .print-tools .row{gap:4px 12px}
body #lantern .print-slot .print-tools .bare{font-size:14px;text-decoration:underline;text-underline-offset:3px;padding:0;min-height:36px}
body #lantern .print-tools .replace{color:#166056}
body #lantern .print-tools .remove{color:#9e2841}
body #lantern .with-print{display:flow-root;overflow-wrap:anywhere;min-width:0}
body #lantern .with-print :is(p,.writing){white-space:pre-wrap}
body #lantern button.print,body #lantern .flight .stack.cap button.print{
 --lean:-4deg;position:relative;display:block;width:fit-content;flex:none;max-width:100%;
 min-height:0;padding:6px 6px 15px;color:#773a4b;background:#fffdf7;border:1px solid #ecd6bd;
 border-radius:2px;box-shadow:0 2px 0 #caa58b,1px 6px 12px #62263438;cursor:zoom-in;
 transform:rotate(var(--lean));transition:transform .21s ease;isolation:isolate
}
body #lantern .print img{display:block;max-width:100%;width:auto;height:auto;object-fit:contain;image-rendering:auto}
body #lantern .print:before{
 content:"";position:absolute;width:46%;max-width:84px;left:27%;top:-7px;height:16px;transform:rotate(3deg);
 background:repeating-linear-gradient(118deg,#fbd499cf 0 6px,#ffe6b8d9 6px 12px);
 clip-path:polygon(0 0,100% 0,97% 24%,100% 50%,97% 74%,100% 100%,0 100%,3% 75%,0 50%,3% 25%)
}
body #lantern .print:after{
 content:"";position:absolute;bottom:3px;left:calc(50% - 5px);width:10px;height:9px;background:#cb3950;
 clip-path:polygon(0 16%,16% 16%,16% 0,40% 0,40% 16%,60% 16%,60% 0,84% 0,84% 16%,100% 16%,100% 56%,82% 56%,82% 72%,66% 72%,66% 87%,56% 87%,56% 100%,44% 100%,44% 87%,32% 87%,32% 72%,16% 72%,16% 56%,0 56%)
}
body #lantern .print-tools .print img,body #lantern .review-print .print img{max-height:90px;max-width:min(112px,24vw)}
body #lantern .review-print .print{float:left;margin:10px 19px 10px 5px}
body #lantern .flight .stack.cap .with-print .print{
 float:left;margin:12px 21px 13px 3px;max-width:44%;animation:printArrives .55s .15s backwards cubic-bezier(.22,.94,.32,1.1)
}
body #lantern .flight .stack.cap .with-print .print img{max-width:100%;max-height:clamp(144px,21vh,236px)}
body #lantern .flight .stack.cap .print[data-slot="1"],body #lantern .flight .stack.cap .print[data-slot="3"]{
 --lean:4deg;float:right;margin:10px 4px 12px 20px
}
body #lantern .flight .stack.cap .paper .with-print{padding-top:10px}
body #lantern .flight .stack.cap .paper .print img{max-height:124px}
body #lantern .flight .stack.cap .print:hover,body #lantern button.print:hover:not(:disabled){transform:rotate(0) scale(1.04);z-index:1;filter:none}
@keyframes printArrives{from{opacity:0;transform:rotate(-10deg) translateY(-14px) scale(.93)}}
body #lantern .print-view{
 color:#56223c;background:#fffaf0;border:0;box-shadow:0 18px 65px #27091e77;padding:clamp(8px,1.6vw,16px);
 max-width:94vw;max-height:94dvh;border-radius:5px;margin:auto;overscroll-behavior:contain
}
body #lantern .print-view::backdrop{background:#2d112ac9;backdrop-filter:blur(5px)}
body #lantern .print-view img{display:block;margin:auto;max-width:min(88vw,1100px);max-height:calc(90dvh - 98px);object-fit:contain;image-rendering:auto}
body #lantern .print-view div{padding:12px 4px 0;display:flex;align-items:center;justify-content:space-between;gap:16px}
body #lantern .print-view span{font:700 clamp(18px,2.5vw,27px)/1.1 Postscript,Georgia,serif;max-width:60vw;overflow-wrap:anywhere}
body #lantern .print-view button{background:#fff2db;color:#84213f;border-color:#e7b797}
html:has(#lf-view:modal){overflow:hidden}
@media(max-width:600px){
 body #lantern .print-slot .attach,body #lantern .print-tools{padding:10px;gap:12px}
 body #lantern .print-tools .print img{max-height:76px;max-width:22vw}
 body #lantern .flight .stack.cap .with-print .print{margin:9px 14px 9px 4px}
 body #lantern .flight .stack.cap .with-print .print:is([data-slot="1"],[data-slot="3"]){margin:9px 4px 9px 14px}
 body #lantern .flight .stack.cap .with-print .print img{max-height:152px}
 body #lantern .flight:is(.memory,.letterview):has(.print) .row.cap{min-height:39svh}
}
@media(max-width:365px){body #lantern .print-slot .attach svg{width:32px}}
`
const cameraArt='<svg aria-hidden="true" viewBox="0 0 32 27" shape-rendering="crispEdges"><path fill="#57243e" d="M1 7h2V4h6V2h2V0h11v2h2v3h5v2h2v17h-2v2H3v-2H1z"/><path fill="#fa5966" d="M3 8h26v15H3z"/><path fill="#b12546" d="M3 20h26v4H3z"/><path fill="#ffdca6" d="M3 7h8V4h2V2h7v2h2v3h7v4H3z"/><path fill="#57243e" d="M9 11h2V9h2V7h7v2h2v2h2v8h-2v2h-2v2h-7v-2h-2v-2H9z"/><path fill="#8cdac9" d="M11 12h2v-2h7v2h2v6h-2v2h-7v-2h-2z"/><path fill="#3c607c" d="M13 13h2v-1h4v2h1v4h-7z"/><path fill="#fffce9" d="M13 12h3v3h-3zM24 8h4v2h-4zM4 7h4v1H4z"/></svg>'
function imageSource(owner){
 // No external images or arbitrary URL schemes in gifts.
 const s=owner?.photo
 if(typeof s==='string'&&s.length<=146691&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(s))return s
 if(site&&owner?.demoPrint&&/^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(owner.demoPrint))return owner.demoPrint
 return ''
}
function viewPrint(src,title){
 const modal=document.createElement('dialog')
 modal.className='print-view';modal.id='lf-view';modal.setAttribute('aria-label',title)
 modal.innerHTML='<img><div><span></span><button type="button" autofocus>Close</button></div>'
 const img=modal.querySelector('img')
 img.alt=title;img.src=src
 modal.querySelector('span').textContent=title
 modal.querySelector('button').onclick=()=>modal.close()
 modal.onclick=e=>{if(e.target===modal||e.target===img)modal.close()}
 modal.onclose=()=>modal.remove()
 root.appendChild(modal);modal.showModal()
}
function printPhoto(owner,n){
 const src=imageSource(owner)
 if(!src)return ''
 const title=n===3?'A photo for '+(owner.to||'the letter'):owner.place||'Memory '+(n+1)
 return btn('<img alt="" src="'+src+'">',()=>viewPrint(src,title),'print','data-slot="'+n+'" aria-label="Enlarge photo · '+esc(title)+'" title="Enlarge photo"')
}
function illustrated(owner,n,text,review=false){
 const print=printPhoto(owner,n)
 return print?'<div class="with-print'+(review?' review-print':'')+'">'+print+text+'</div>':text
}
async function preparePrint(file){
 if(!file||file.size>25*1024*1024)throw Error('Choose a photo smaller than 25 MB.')
 const unsupported='Choose a JPG, PNG or WebP photo. If it’s a HEIC, try exporting as JPG.'
 if(!file.size||!/^image\/(jpeg|png|webp|avif|heic|heif)$/i.test(file.type))throw Error(unsupported)
 const url=URL.createObjectURL(file),img=new Image(),page=document.createElement('canvas')
 try{
  img.src=url
  try{await img.decode()}catch{throw Error(unsupported)}
  const w=img.naturalWidth,h=img.naturalHeight
  if(!w||!h||w*h>64000000)throw Error('Try a smaller photo, up to 64 megapixels.')
  // Preserve orientation and the entire composition. Re-encoding the pixels
  // drops EXIF location and filenames before local storage or checkout.
  const ctx=page.getContext('2d',{alpha:false})
  for(const [edge,quality] of [[1200,.86],[1080,.78],[960,.72],[840,.67],[720,.60],[600,.55],[480,.5],[360,.5]]){
   const scale=Math.min(1,edge/Math.max(w,h))
   page.width=Math.max(1,Math.round(w*scale));page.height=Math.max(1,Math.round(h*scale))
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'
   ctx.fillStyle='#fffaf2';ctx.fillRect(0,0,page.width,page.height);ctx.drawImage(img,0,0,page.width,page.height)
   const src=page.toDataURL('image/jpeg',quality)
   if(src.length<=146687&&src.startsWith('data:image/jpeg;base64,')&&
    (typeof FlightLinks==='undefined'||FlightLinks.validPhoto?.(src)))return src
  }
  throw Error('This photo couldn’t be resized. Try another JPG or PNG.')
 }finally{URL.revokeObjectURL(url);page.width=page.height=1}
}
const printField='<div class="print-slot" id="lf-prints"><input type="file" id="lf-photo" hidden accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif" aria-label="Choose a photo"><div id="lf-print-actions"></div><p id="lf-print-message" class="photo-message" role="status"></p></div>'
function photoEditor(owner,n,notify=()=>{}){
 const panel=$('prints'),file=$('photo'),actions=$('print-actions'),message=$('print-message')
 if(!panel||!file||!actions)return
 let busy=false
 const choose=()=>file.click()
 function update(){
  const photo=printPhoto(owner,n)
  actions.innerHTML=photo?'<div class="print-tools">'+photo+'<div><strong>'+(n===3?'Letter photo':'Memory photo')+'</strong><div class="row">'+btn('Replace',choose,'bare replace')+btn('Remove',()=>commit(''),'bare remove')+'</div></div></div>':
   btn(cameraArt+'<span><strong>Add a photo</strong><small>Optional · '+(n===3?'Revealed with your letter':'Revealed after this game')+'</small></span>',choose,'attach')
 }
 function commit(src){
  if(src)owner.photo=src
  else delete owner.photo
  save();update();notify()
  message.textContent=saved?(src?'':'Photo removed.'):'This draft is only in this tab. Free up browser storage to keep it after closing.'
  actions.querySelector('button')?.focus({preventScroll:true})
 }
 async function receive(image){
  if(!image||busy)return
  busy=true;message.textContent='Preparing your photo…'
  const lock=[...root.querySelectorAll('button:not(:disabled)')]
  lock.forEach(b=>b.disabled=true)
  try{
   const src=await preparePrint(image)
   if(panel.isConnected)commit(src)
  }catch(err){
   if(panel.isConnected)message.textContent=err instanceof Error&&err.name==='Error'?err.message:'Couldn’t read this photo. Try a smaller JPG or PNG.'
  }finally{lock.forEach(b=>b.disabled=false);busy=false}
 }
 file.onchange=()=>{const image=file.files[0];file.value='';receive(image)}
 panel.ondragover=e=>{e.preventDefault();panel.classList.add('hover')}
 panel.ondragleave=()=>panel.classList.remove('hover')
 panel.ondrop=e=>{e.preventDefault();panel.classList.remove('hover');receive(e.dataTransfer.files[0])}
 panel.onpaste=e=>{if(e.clipboardData?.files?.length){e.preventDefault();receive(e.clipboardData.files[0])}}
 update()
}

function shell(html,mode,paint,ttl){
 const transition=keepScene(mode,html)
 if(site)site.appear(mode);
 const nav=giftOnly||site||mode==='flight'?'':'<div class="trim"></div><div class="nav">'+btn('<span style="color:#d5444a">♥</span> PlayYourStory',home,'bare brand')+'<div class="row">'+btn('Games',()=>shelf(),'bare')+btn('Make a gift',()=>edit(0),'hot')+'</div></div>';
 page=mode;onKey=onBackground=null;update=null;painting=paint;turn++;particles=[];last=0;thumbs=[];track=[];showAt=0;
 root.innerHTML='<style>'+CSS+PIXEL_CSS+JOURNEY_STYLE+printStyles+giftTrim()+(packed?'':'@font-face{font-family:Postscript;src:url(pixel/Caveat_700Bold.ttf);font-weight:700;font-display:swap}')+'</style>'+nav+'<div class="enter">'+html+'</div>';
 cv=$('world');c=cv?.getContext('2d');view=normalBounds;
 cine=html.match(/class="flight ([a-z]+)"/)?.[1]||'';
 inTransit=html.includes('id="lf-sky-score"');musicPaused=false
 if(cine==='playing'&&!inTransit){stopScore();momentAt=0}
 syncScore()
 fillTokens();
 if(cv){c.setTransform(cv.width/600,0,0,cv.height/360,0,0);cv.setAttribute('aria-label',ttl||'Your pilot on the lantern route')}
 transition?.()
 if((site||giftOnly)&&typeof window!=='undefined'&&window.scrollTo)window.scrollTo(0,0);else if(shown&&root.getBoundingClientRect().top<-12)root.scrollIntoView({block:'start',behavior:'instant'});shown=true
 for(let k in handlers)if(!root.querySelector('[data-run="'+k+'"]'))delete handlers[k]
}
function canvas(){return '<canvas id="lf-world" width="600" height="360" role="img"></canvas>'}
function frameLoop(ms){
 // Story cues follow elapsed foreground time. A slow paint may drop a
 // frame but cannot stretch a shot. Physics still uses bounded steps.
 const elapsed=last&&!document.hidden?max(0,(ms-last)/1000):0
 last=ms
 const story=inTransit||wideTypes.includes(cine)||cine==='intro'
 const dt=min(elapsed,inTransit?.18:story?.17:.055)
 now+=dt;showAt+=story?elapsed:dt
 if(painting&&cv){camera();c.save();painting(showAt,dt);c.restore();spray(dt)}
 if(update)update(showAt,dt);
 if(thumbs.length&&ms-frame>85){frame=ms;thumbs.forEach(a=>{if(instant&&a.done)return;if(site){let box=a.el.getBoundingClientRect();if(box.bottom<0||box.top>innerHeight||document.body.classList.contains('stillPage'))return}thumbnail(a.el,a.id,now-a.start,a.game);if(instant&&plate(venues[a.id]))a.done=true})}
 requestAnimationFrame(frameLoop)
}
function gameAPI(opts={}){return {get c(){return c},rect,dot,text,line,pilot,fx:opts.fx||(()=>{}),tone:opts.tone||(()=>{}),say:opts.say||(()=>{}),win:opts.win||(()=>{}),easy:!!opts.easy}}
function thumbnail(el,id,t,game){
 if(!el)return
 if(el.clientWidth){
  const ratio=typeof window==='undefined'?1:cap(window.devicePixelRatio||1,1,3)
  const width=cap(5*round(el.clientWidth*ratio/5),600,1200)
  if(el.width!==width){el.width=width;el.height=width*.6}
 }
 let C=c,prevView=view;view=normalBounds;c=el.getContext('2d');c.save();c.setTransform(el.width/600,0,0,el.height/360,0,0);
 stage(id,instant?0:t);rect(0,0,600,360,'#41113a22');
 const obj=game||games[id].build(gameAPI());c.save();obj.draw(instant?0:t,instant?0:.04);c.restore();c.restore();c=C;view=prevView
}
function previews(container=root){thumbs=[];let C=c;for(let el of container.querySelectorAll('canvas[data-cover]')){let id=+el.dataset.cover;c=el.getContext('2d');let game=styledGame(games[id],studioLooks.get(el.dataset.ink)).build(gameAPI());thumbnail(el,id,0,game);if(!instant||!plate(venues[id]))thumbs.push({el,id,game,start:now})}c=C}
function cover(g){return '<canvas width="600" height="360" data-cover="'+g.id+'" data-ink="'+(g.look?.code||'')+'" aria-label="'+esc(g.title)+'" role="img"></canvas>'}
function cards(ls,fn){return '<div class="tiles">'+ls.map(g=>btn(cover(g)+'<div>'+esc(g.title)+'<span>'+groups[g.group]+' · Play</span></div>',()=>fn(g),'tile','aria-label="Play '+esc(g.title)+'"')).join('')+'</div>'}
function home(){
 if(site)return site.go('home');
 d=draft;handlers={};let more=draft.to||draft.stops.some(s=>s.body);
 shell('<div class="hero">'+canvas()+'<section class="copy"><div class="label">The Lantern Flight</div><h1>Three memories.<br><em>One little flight.</em></h1><p>Turn three moments you shared into a game that ends at their door.</p><div class="row">'+btn('Play a sample',()=>start(sample(),home),'hot')+btn(more?'Continue draft':'Create yours',()=>edit(0))+'</div></section></div><div class="pad stack"><div class="row spread"><div class="stack tight"><div class="label">Pick a stop</div><h2>Take a game for a spin.</h2></div>'+btn('Browse all '+games.length,()=>shelf())+'</div>'+cards([0,51,103,68,102,47].map(x=>games[x]),g=>trial(g,home))+'<div class="row spread"><span class="muted">A gift you can play offline</span>'+btn('Save the whole studio',()=>exportFile(null),'bare')+'</div><span class="muted" id="lf-export"></span></div>','home',(t)=>{
 let year=instant?0:t;
 stage(0,year,0);for(let i=0;i<17;i++)lamp(i*39,19+sin(i*.47)*12,.42+sin(i)*.04);balloon(root.clientWidth<580?310:448,245+8*sin(year*1.5),.925,true,3);
 paintCloud(6,65,323,236,1,.97,year);paintCloud(3,308,346,355,1,.9,year);paintCloud(8,571,310,261,1,1,year);
 })
 previews()
}
function shelf(returnTo=home,choose=null,filter=-1,q='',offset=0,memory=null){
 d=draft;
 const featured=[0,51,103,106,126,146,166,186,102,68,32,47,25,82,93,104,5].filter(id=>games[id]);
 const order=games.map((_,i)=>(i*37+3)%games.length);
 const pool=[...new Set([...featured,...order])].map(id=>games[id]);
 const back=()=>shelf(returnTo,choose,filter,q,offset,memory);
 const pageSize=9;
 let output=()=>{
  const terms=words(q).filter(k=>!common.has(k)), full=norms(q);
  const picks=studioRead({body:q}),best=picks.keys().next().value;let shown=pool.filter(g=>filter===groups.length?g.id>=106:filter<0||g.group===filter).map(g=>{
   const title=norms(g.title), keywords=norms([g.tags,groups[g.group],clues[g.id]].join(' '));
   const context=norms([g.goal,g.example].join(' '));
   const score=terms.reduce((a,k)=>a+(title.includes(k)?9:0)+(keywords.includes(k)?5:0)+(idx[g.id].keys.includes(k)?8:0)+(context.includes(k)?1:0),0);
   if(memory)g=styledGame(g,studioRead(memory).get(g.id))
   const v=picks.get(g.id)
   if(g.id===best&&!choose&&v)g={...styledGame(g,v),example:studioExample(v,q)}
   return {g,n:score+(full&&title.includes(full)?30:0)+(g.id===best?80:0)}
  }).filter(z=>!full||z.n).sort((a,b)=>b.n-a.n).map(z=>z.g);
  const end=Math.min(shown.length,offset+pageSize);
  const nav=()=>'<div class="mini">'+(offset?btn('Previous',()=>{offset-=pageSize;back()}):'')+(shown.length>end?btn('Next games',()=>{offset+=pageSize;back()},'green'):'')+'</div>';
  $('hits').innerHTML='<div class="row spread"><b aria-live="polite">'+(shown.length?(offset+1)+'–'+end+' of '+shown.length+(shown.length===1?' game':' games'):'No matches')+'</b>'+nav()+'</div>'+(shown.length?cards(shown.slice(offset,end),g=>trial(g,back,choose?()=>choose(g):null)):'<p>Try a different word or collection.</p>')+(shown.length>pageSize?'<div class="row spread"><span></span>'+nav()+'</div>':'');
  previews()
 };
 const header=choose?'<div class="row spread"><h2>Choose a game</h2>'+btn('Back to memory',returnTo)+'</div><p>Try a game or pick it for this stop. Your memory stays the same. Name the detail in your memory to customize the artwork.</p>':
 '<div class="room-title"><div class="label">The Lantern Flight</div><h1>Find your <em>game.</em></h1><p>Try one of '+games.length+' games or '+btn('play the three-stop demo',()=>start(sample(),back),'bare inline')+'.</p></div>';
 shell('<div class="pad stack room">'+header+'<input type="search" placeholder="Search by game, activity or memory" aria-label="Search games" id="lf-q" value="'+esc(q)+'"><div class="mini filters-lf">'+['All',...groups,'New games'].map((s,i)=>btn(s,()=>shelf(returnTo,choose,i-1,q,0,memory),filter===i-1?'selected':'','aria-pressed="'+(filter===i-1)+'"')).join('')+'</div><div class="stack" id="lf-hits"></div></div>','library');
 $('q').oninput=e=>{q=e.target.value;offset=0;output()};output()
}
function sample(){
 let ex=blank();Object.assign(ex,{from:'Leo',to:'Mia',pet:0,place:0,tone:1,joke:'the lucky mitten',note:'Mia,\n\nI kept the ticket from that train we missed. It’s in my coat pocket with the mitten you said I’d lose. Every time I put my hand in there I get that whole night back.\n\nIf you’re free on Saturday, let’s take the long way home again. I’ll bring the sheet music.'});
 ex.stops=[{place:'Behind the school',id:0,body:'We said just one last shot, then another and another. The light over the basketball court went out. You held up your phone for me to see the hoop, with my red mitten between your teeth.'},{place:'The station piano',id:51,body:games[51].example},{place:'The walk home',id:32,body:'We cut through the park with the streetlights behind us, looking for the other mitten. You kept pointing out fireflies with your phone until I realized the lights were moving exactly when you did.'}];return ex
}
function swatches(field,colors,labels){return '<div class="mini">'+colors.map((v,i)=>btn('',()=>{draft[field]=i;save();edit(0)},'swatch '+(draft[field]===i?'chosen':''),'style="background:'+v+'" aria-label="'+labels[i]+'" aria-pressed="'+(draft[field]===i)+'"')).join('')+'</div>'}
function field(name,title,value,limit,ph=''){return '<label>'+title+'<input maxlength="'+limit+'" id="lf-'+name+'" value="'+esc(value)+'" placeholder="'+esc(ph)+'"></label>'}
function formError(s){$('err').textContent=s;if(s&&site)$('err').scrollIntoView({block:'nearest'})}
const validMoment=m=>m.body.trim()&&games[m.id];
function edit(step=0){
 if(site)site.editing(step);
 d=draft;let of=step-1,m=d.stops[of];
 let top='<div class="row station">'+['Pilot','1st stop','2nd stop','3rd stop','Letter','Review'].map((s,i)=>btn(s,()=>edit(i),step===i?'selected':'bare')).join('')+'</div><section class="pad stack">';
 let end='<div role="alert" id="lf-err" class="notice"></div></section>';
 if(!step){
 shell(top+'<div class="studio"><section class="stack"><h2>Who’s flying?</h2>'+(site?'<p class="muted" data-price>Free previews · $11.99 USD per gift</p>':'')+'<div class="duo">'+field('to','For',d.to,36,'Their name')+field('from','From',d.from,36,'Your name')+'</div><label>Where will you meet?<select id="lf-place">'+places.map((p,i)=>'<option value="'+i+'" '+(i===d.place?'selected':'')+'>'+p+'</option>').join('')+'</select></label><div class="stack tight"><b>Choose a coat</b>'+swatches('suit',coats,['Cherry','Ocean','Lilac','Honey','Indigo'])+'<b>Skin tone</b>'+swatches('tone',skins,['Light','Warm','Medium','Brown','Deep'])+'</div><div class="mini">'+['Cat','Pup','Rabbit','Solo'].map((s,i)=>btn(s,()=>{d.pet=i;save();edit(0)},i===d.pet?'selected':'')).join('')+'</div><div class="stack tight"><b>Catch these on the way home</b><div class="mini charms">'+charms.map((item,i)=>btn('<canvas aria-hidden="true" data-catch="'+i+'" width="32" height="32"></canvas>',()=>{d.item=i;save();edit(0)},(d.item||0)===i?'selected':'','aria-label="'+charmLabels[i]+'" aria-pressed="'+((d.item||0)===i)+'"')).join('')+'</div></div>'+field('joke','Name your collectible (optional)',d.joke,38,'the lucky mitten')+'</section><div class="stack proof"><div class="polaroid">'+canvas()+'<h3 id="lf-names"></h3><span id="lf-dest" class="muted"></span></div><div class="row spread">'+btn('Back',home,'bare')+btn('Add a memory',()=>{if(!d.from.trim()||!d.to.trim())return formError('Add both names to print your ticket.');edit(1)},'hot')+'</div>'+(site?'<div class="row spread"><span id="lf-saved" class="muted">'+(saved?'Draft saved in this browser':'Draft in this tab')+'</span>'+btn('Start over',()=>site.reset(),'bare')+'</div>':'')+'</div></div>'+end,'style',t=>{
 stage(0,instant?0:t,d.place);let b=instant?0:sin(t*1.75);
 balloon(161,288+7*b,.98,false);pilot(328,313,2.23,'idle');pet(420,313,1.82,-1);lamp(247,161+b*4,.97);stardust(433,203,t,11,54,42);text(charms[d.item||0],433,203+5*b,39)
 });
 if(site)site.pricing(root);
 function names(){$('names').textContent='For '+(d.to||'someone special')+' · From '+(d.from||'you');$('dest').textContent=places[d.place]+' · '+charms[d.item||0]+' '+(d.joke||charmLabels[d.item||0])}
 for(let k of ['to','from','joke','place'])$(k).oninput=e=>{d[k]=k==='place'?+e.target.value:e.target.value;names();save()};names();return
 }
 if(m){
 // A memory gets one game. Run the draw only when its writer locks it in.
 const asks=['What do you still picture?','What made you laugh?','What stayed with you?']
 const hints=['Where were you? Add one detail only the two of you would recognize.','Write down the line, the look, or the tiny disaster. What happened next?','Think of something they did for you that they might have forgotten.']
 const placeholders=['We were waiting for the last train when…','We were trying so hard not to laugh…','I still remember the way you…']
 const back=()=>edit(step)
 let active=!!(m.fixed&&validMoment(m)), drawing=false
 let startTime=0, reel=[], winner=null, tick=-1
 const written=()=>m.body.trim().length>0
 const handpicked=()=>m.manual===true || (m.manual==null&&m.fixed&&games[m.id])
 const lead='<div class="stack moment-text"><div class="label">Memory '+step+' of 3</div><h2>'+asks[of]+'</h2><p class="muted">'+hints[of]+'</p>'
 const fields=field('loc','Name this stop (optional)',m.place,48,['The station at midnight','Our favorite café','The walk home'][of])+
  '<label>Your memory<textarea id="lf-body" rows="5" class="linepaper" maxlength="1100" placeholder="'+placeholders[of]+'">'+esc(m.body)+'</textarea></label>'
 const tools='<div class="row spread moment-meta"><span class="muted" id="lf-meter"></span><div id="lf-tools"></div></div><div class="notice" role="alert" id="lf-err"></div><div id="lf-next" class="row spread"></div></div>'
 const scene=()=>'<div class="postcard-scene">'+canvas()+'<div id="lf-draw-label" role="status">A game for '+esc(d.to||'your person')+'</div></div>'
 shell(top+'<div class="studio wide moments">'+lead+fields+printField+tools+'<div id="lf-panel" class="stack">'+scene()+'</div></div></section>','memory',paintDraw,'Your pilot waiting for a memory')
 const box=$('panel'),area=$('body'),place=$('loc')
 function meter(){
  const n=written()?m.body.trim().split(/\s+/).length:0
  $('meter').textContent=(n===1?'1 word':n+' words')+' · '+(saved?'Saved':'In this tab')
 }
 function scrollPanel(){
  if(site&&root.clientWidth<=760)box.scrollIntoView({block:'start',behavior:instant?'instant':'smooth'})
 }
 function nav(){
  const locked=active||drawing
  area.readOnly=place.readOnly=locked
  $('tools').innerHTML=active?btn('Edit memory',unlock,'bare moment-link'):drawing?'':btn('Need an idea?',()=>{ideas();scrollPanel()},'bare moment-link','id="lf-openExample"')
  $('next').innerHTML=btn('Back',()=>edit(step-1),'bare')+(locked?(drawing?'<span class="muted">Drawing…</span>':''):btn(handpicked()?'Lock my pick':'Lock &amp; match',()=>draw(false),'hot','id="lf-lock"'))
 }
 function unlock(){
  m.fixed=false;m.manual=false;m.feel=-1;m.id=-1;save()
  back();$('body').focus()
 }
 function paintDraw(t){
  const a=instant?0:t
  stage(0,a,d.place)
  if(!drawing){
   balloon(300+8*sin(a*.73),249+6*sin(a*1.58),.72,true,of)
   paintCloud(6,62,307,250,1,.96,a);paintCloud(3,551,316,280,1,.97,a)
   stardust(302,147,a,15,140,115)
   return
  }
  // An illustrated ticket reel eases into the exact match selected by rank().
  const progress=cap((performance.now()-startTime)/1650)
  const stop=reel.length-2
  const offset=1+(stop-1)*(1-(1-progress)**2.35)
  rect(0,0,600,360,'#36153466')
  const nearest=round(offset)
  if(nearest!==tick){tick=nearest;tone(61+tick,.12)}
  for(let j=0;j<reel.length;j++){
   const dx=j-offset
   if(abs(dx)>2.46)continue
   const x=round(300+dx*159),weight=1-cap(abs(dx)),s=round(110+42*weight)
   const y=round(180-weight*10),xx=x-s/2,yy=y-s/2
   rect(xx-5,yy-5,s+10,s+17,'#56233f',12)
   rect(xx,yy,s,s,weight>.5?'#ffdf87':'#fff2d8',8)
   rect(xx+7,yy+7,s-14,s-14,'#fff9e7',6)
   pixelCharm(emblem(reel[j]),x,y,s*.76,t)
   for(let k=1;k<6;k++){
    rect(xx-1,yy+round(s*k/6)-3,5,6,'#56233f')
    rect(xx+s-4,yy+round(s*k/6)-3,5,6,'#56233f')
   }
  }
  poly('#5b2641',281,51,319,51,300,79)
  poly('#ffd765',287,55,313,55,300,73)
  if(progress>=.94)stardust(300,170,t,22,113,117)
 }
 function shortlist(){
  const r=rank({...m,feel:-1},of)
  const looks=studioRead(m),free=id=>games[id]&&!d.stops.some((p,i)=>i!==of&&sameScene(p,id,looks))
  // For an abstract memory, pick a gentle scene even without an activity keyword.
  const words=norms(m.body+' '+m.place)
  const gentle=/\b(laugh|funny|joke|silly|smile)\b/.test(words)?[77,59,102]:
    /\b(miss|distance|apart|phone|call)\b/.test(words)?[104,47,54]:
    /\b(kind|hug|love|thank|care|comfort|proud|grateful|thanks)\b/.test(words)?[105,194,103,188]:
    /\b(date|met|stranger|crush|together)\b/.test(words)?[70,186,103,93]:
    [[32,93,188],[77,194,59],[105,203,103]][of]
  const relevant=r.options.filter(a=>a.evidence||a.why!=='A different way to play').map(a=>a.g.id)
  return [...new Set([r.choice,...relevant,...gentle,...r.options.map(a=>a.g.id),51,53,47,80,93,86,77,57,21])].filter(free).map(i=>styledGame(games[i],looks.get(i)))
 }
 function draw(another){
  if(drawing)return
  if(!written()){formError('Write a memory first, even just one sentence.');area.focus();return}
  formError('')
  const choices=shortlist()
  if(another){
   let i=choices.findIndex(g=>g.id===m.id)
   winner=choices[(i+1)%choices.length]
  }else winner=handpicked()&&games[m.id]?storyGame(m):choices[0]
  const manual=!!(another||handpicked())
  const others=choices.filter(g=>g.id!==winner.id)
  reel=[...others.slice(0,9).reverse(),winner,others[0]]
  active=false;drawing=true;tick=-1;thumbs=[]
  nav();box.innerHTML=scene()
  cv=$('world');c=cv.getContext('2d');painting=paintDraw;startTime=performance.now()
  $('draw-label').textContent=manual?'Packing your pick…':'Finding your best match…'
  scrollPanel();plate(venues[winner.id])
  const finish=()=>{
   if(!box.isConnected||!drawing)return
   m.id=winner.id;m.fixed=true;m.manual=manual;m.feel=-1
   active=true;drawing=false;save();meter();nav();reveal(true)
   if(!instant)tune([69,73,76],.09)
  }
  if(instant)finish()
  else setTimeout(finish,1990)
 }
 function set(g,copy=false){
  d=draft
  if(copy)m.body=g.example
  m.id=g.id;m.fixed=written();m.manual=true;m.feel=-1;save();back()
 }
 function reveal(fresh=false){
  painting=null;cv=null;thumbs=[]
  const g=storyGame(m)
  const play=()=>trial({...g,example:m.body},back,()=>set(g),m)
  box.innerHTML='<article class="match-ticket'+(fresh?' just-drawn':'')+'"><div class="match-title" role="status">'+token(g,true)+'<div><div class="label">'+(handpicked()?'Your pick':'Best match')+'</div><h3>'+esc(g.title)+'</h3></div></div>'+
   btn(cover(g)+'<span>▶ &nbsp; Play game</span>',play,'try-match','aria-label="Play '+esc(g.title)+'"')+
   '<p class="muted">'+esc(g.goal)+'</p><div class="row spread">'+btn('Change game',change,'bare moment-link')+btn(step===3?'Write the letter':'Next memory',()=>edit(step+1),'hot','id="lf-continue"')+'</div></article>'
  fillTokens();previews(box)
  if(fresh){$('continue').focus({preventScroll:true});scrollPanel()}
 }
 function change(){
  const target=box.querySelector('.match-ticket .row')
  target.innerHTML=btn('Try another',()=>draw(true),'green')+btn('Browse games',()=>shelf(back,g=>set(g),-1,'',0,m))+btn('Cancel',()=>reveal(),'bare')
  target.querySelector('button').focus({preventScroll:true})
 }
 let pending=0,searchTerm='',offset=0
 function writing(){
 pending++;thumbs=[];let el=$('panel');el.innerHTML='<div class="paper stack"><div class="row spread"><h3>Piece it together</h3>'+btn('Close',back,'bare')+'</div><p class="muted">Write a sentence or two for each. Keep the details only you would know.</p>'+['Where were you? What could you hear, smell or see?','What did they do or say? Keep the exact words if you remember them.','Why do you remember it now?'].map((v,i)=>'<label>'+v+'<textarea id="lf-bit'+i+'" rows="3" maxlength="330" placeholder="'+['We missed the bus outside the bakery. I could smell cinnamon through the vent.','You held up a paper bag and said, “Good. We have time for another one.”','I wish I could miss that bus with you again.'][i]+'"></textarea></label>').join('')+btn('Add to my memory',()=>{let words=[0,1,2].map(i=>$('bit'+i).value.trim()).filter(Boolean).join(' ');if(!words)return formError('Fill in one part to get started.');let val=[m.body.trim(),words].filter(Boolean).join(' ');if(val.length>1100)return formError('Shorten the scene by '+(val.length-1100)+' characters.');m.body=val;m.fixed=false;m.id=-1;m.manual=false;save();back()},'green')+'</div>';
 $('bit0').focus()
 }

 function ideas(){
 pending++;thumbs=[];painting=null;cv=null;let box=$('panel');box.innerHTML='<div class="row spread"><h3>Borrow a detail</h3>'+btn('Close',back,'bare')+'</div><input type="search" aria-label="Find memory examples" id="lf-search" placeholder="Search all '+games.length+' examples" value="'+esc(searchTerm)+'"><div id="lf-inspire" class="stack tight"></div>';
 function draw(){
 let query=norms(searchTerm);let rows=games.filter(g=>!query||norms([g.example,g.tags,g.title,clues[g.id]].join(' ')).includes(query));
 if(!query)rows=Array.from({length:games.length},(_,i)=>games[(i*37+of*23+51)%games.length]);
 if(query){
  const best=studioRead({body:searchTerm}).values().next().value
  if(best)rows=[{...styledGame(games[best.id],best),example:studioExample(best,searchTerm)},...rows.filter(g=>g.id!==best.id)]
 }
 let g=rows[offset%rows.length],el=$('inspire');
 if(!g){el.innerHTML='<p>Try a single detail like rain, ramen, or dog.</p>';return}
 el.innerHTML='<div class="paper stack"><div class="label">'+g.icon+' '+esc(g.title)+'</div><p class="writing">“'+esc(g.example)+'”</p><div class="row">'+btn(m.body.trim()?'Replace with example':'Use this example',()=>{if(m.body.trim()&&m.body!==g.example){el.innerHTML='<p>Replace your current draft for this stop?</p><div class="row">'+btn('Replace',()=>set(g,true),'green')+btn('Keep draft',draw)+'</div>'}else set(g,true)},'green')+btn('Try game',()=>trial(g,()=>{back();$('openExample')?.click()},()=>set(g)))+'</div></div><div class="row spread">'+btn('Previous',()=>{offset=(offset+rows.length-1)%rows.length;draw()})+'<span class="muted">'+(offset%rows.length+1)+' / '+rows.length+'</span>'+btn('Another',()=>{offset++;draw()})+'</div>'
 }
 box.insertAdjacentHTML('beforeend',btn('Help me write',writing,'bare moment-link'))
 $('search').oninput=e=>{offset=0;searchTerm=e.target.value;draw()};draw()
 }

 function changed(){
  if(active||drawing)return
  formError('');m.body=area.value;m.place=place.value
  if(!handpicked())m.id=-1
  save();meter()
 }
 area.oninput=place.oninput=changed
 meter();nav();photoEditor(m,of,meter)
 if(active)reveal()
 return
 }
 if(step===4){
 shell(top+'<div class="studio wide"><div class="stack"><div class="label">Waiting at the door</div><h2>A letter for '+esc(d.to||'them')+'</h2><label>Write what you want them to take home<textarea id="lf-letter" class="linepaper" maxlength="5000" rows="9" placeholder="There’s something I never told you about that day…">'+esc(d.note)+'</textarea></label>'+printField+'</div><div class="stack paper"><h3>Need a first line?</h3><p class="muted">Tap to add one. Finish it in your own words.</p>'+['I didn’t tell you at the time, but ','Of all the things we did together, I hope we never stop ','When you get here, the first thing I want to do is '].map(t=>btn(esc(t)+'…',()=>{let el=$('letter');el.value=(el.value+(el.value?'\n\n':'')+t).slice(0,5000);d.note=el.value;save();el.focus()},'bare')).join('')+'</div></div><div class="row spread">'+btn('Back',()=>edit(3)) +btn('Review the flight',()=>edit(5),'hot')+'</div>'+end,'letter');photoEditor(d,3);$('letter').oninput=e=>{d.note=e.target.value;save()};return
 }
 const missing=!d.to.trim()||!d.from.trim()?0:d.stops.some(m=>!validMoment(m))?1+d.stops.findIndex(m=>!validMoment(m)):!d.note.trim()?4:-1;
 shell(top+'<h2>Your flight plan</h2><p>'+esc(d.from||'You')+' to '+esc(d.to||'…')+' · '+places[d.place]+'</p>'+(site&&missing<0?'<section id="lf-sharing" class="paper stack"></section>':'')+d.stops.map((m,i)=>'<div class="paper stack tight"><div class="row spread"><h3>'+(i+1)+' · '+esc(m.place||storyGame(m)?.title||'Add a memory')+'</h3><div class="mini">'+(i>0?btn('Move up',()=>{[d.stops[i-1],d.stops[i]]=[d.stops[i],d.stops[i-1]];save();edit(5)}):'')+btn('Edit',()=>edit(i+1))+'</div></div>'+illustrated(m,i,'<p>'+esc(m.body)+'</p>',true)+'<b>'+esc(storyGame(m)?.title||'Choose a game')+'</b></div>').join('')+'<div class="paper stack tight"><div class="row spread"><h3>Your letter</h3>'+btn('Edit',()=>edit(4))+'</div>'+illustrated(d,3,'<p class="writing">'+esc(d.note)+'</p>',true)+'</div>'+(missing>=0?btn(['Add names','Finish memory one','Finish memory two','Finish memory three','Write a letter'][missing],()=>edit(missing),'hot'):site?'':'<div class="row">'+btn('Preview full gift',()=>start(draft,()=>edit(5)),'green')+btn('Save gift as HTML',()=>exportFile(draft),'hot')+'</div><p class="muted">The downloaded file plays in a browser without an account. Anyone with the file can read the memories, photos and letter.</p>')+'<p id="lf-export" role="status"></p>'+end,'review')
 if(site&&missing<0)site.share($('sharing'),draft,()=>start(draft,()=>edit(5)))
}



function bunting(t){
 const {x,y,w}=view;
 for(let i=0;i<13;i++){
  let X=x+w*(i+.3)/13,Y=y+8+10*sin(i*.53+t*.68);
  rect(round(X),round(y),1,round(Y-y+1),'#6b2c45');
  lamp(X,Y+6,.39+.13*sin(i*.68)**2,true)
 }
}
function stardust(x,y,t,n=18,rx=72,ry=51){
 for(let i=0;i<n;i++){
  let a=t*(.71+rnd(i,5))+.7*i,r=(t*.54+rnd(i,9))%1;
  pin(x+rx*r*cos(a),y+ry*r*sin(a)-12*r,4.4*sin(r*PI),i%3===0?'#fffcec':i%3===1?'#ffde76':'#ffa99a')
 }
}
function fireworks(t,n=9){
 let {x,y,w,h}=view;
 const colors=['#ff98ac','#ffd058','#93ffeb','#ffad6c','#e4b4ff','#fff6c4','#91daff'];
 for(let i=0;i<n;i++){
  let u=(t+i*.674)%6.1,heartBurst=i%3===0;
  if(u>2.18)continue;
  let X=x+w*[.24,.77,.13,.67,.54,.92,.33,.81,.41][i],Y=y+h*(.172+.19*rnd(i,67));
  if(inset&&i%2===1)X=x+w*(.09+.32*rnd(i,4));
  const col=colors[i%colors.length],R=.83+rnd(i,9)*.54;
  if(u<.5){
   for(let j=0;j<9;j++)pin(X+3*sin(j+u*19),Y+(1-u*2)**2*240+j*3,3-j*.36,j<2?'#fff7c4':col)
   continue
  }
  u-=.5;
  if(u<.46)glow(X,Y,82*(1-u/.46),col);
  let count=heartBurst?49:32;
  for(let j=0;j<count;j++){
   let a=j*PI*2/count,dx=heartBurst?3.35*16*sin(a)**3:cos(a)*(j%2?62:39),dy=heartBurst?-3.35*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)):sin(a)*(j%2?62:39);
   for(let l=2;l>=0;l--){
    let step=max(0,u-l*.051),z=(1-Math.exp(-3.8*step))*R;
    let k=(3.3-l*.78)*(1-step*.65)+.3*cos(t*16+j);
    if(k<.65)continue;
    let xx=X+dx*z,yy=Y+dy*z+step*step*22;
    if(l===0&&j%2===0&&k>1)glow(xx,yy,k*3,col);rect(xx,yy,k,k,l===0&&j%3===0?'#fffbea':col);
    if(l===0&&j%5===1&&step<.93)pin(xx,yy,k+1,'#fff9ca')
   }
  }
 }
}
function fogPass(t,prog,night,reverse=false){
 if(instant||prog<=0||prog>=1)return;
 c.save();c.translate(view.x,view.y)
 // On a portrait screen, crop a landscape cloud instead of stretching it
 // vertically into a tower. Run each layer at its own parallax speed.
 const scale=max(view.w/600,view.h/360)
 c.translate((view.w-600*scale)/2,(view.h-360*scale)/2);c.scale(scale,scale)
 cloudBank(t,prog,night,reverse);c.restore()
}
// Individual formations choreographed relative to the moving camera.
function currents(t,night=false,alt=0){
 const {x,y,w,h}=view;
 const cloudLine=night?[[6,.93,.61,226,14],[9,.18,.28,226,12],[4,.84,.36,142,18],[2,.32,.73,248,25],[7,.12,.57,153,17]]:[[3,.3,.18,236,12],[8,1.24,.52,244,21],[1,.42,.65,222,31],[5,.79,.32,174,17],[0,.11,.76,267,29]];
 for(const [v,p,q,s,speed] of cloudLine){
  let X=x+((w*p+s*.51-t*speed+4*(w+s))%(w+s))-s*.51;
  paintCloud(v,X,y+h*q+alt+3*sin(t*.77+v),s,night?1:0,.87,t)
 }
}

// A little wooden landing stage on stilts. The moving shoreline stays visible
// beneath it, including on tall phones.
function boardwalk(y=284){
 const {x,w}=view;
 const a=x+round(w*.052),span=round(w*.896),frost=d.place===0;
 const plank=(x,h)=>{
  rect(x-10,y+4,21,h,'#3b223f');
  rect(x-7,y+5,15,h-4,'#8f4545');rect(x-6,y+9,4,h-10,'#c2714c');
  for(let i=0;i<3;i++){rect(x-10,y+31+i*5,20,4,'#603036');rect(x-10,y+30+i*5,19,2,'#e9a75d')}
 };
 const posts=3+floor(span/116),gap=span/posts;
 for(let j=0;j<=posts;j++){
  let xx=round(a+gap*j);plank(xx,80+floor(8*sin(j)));
  if(j===posts)continue
  const sag=33+2*sin((instant?0:now)*1.7+j)
  for(const [color,weight] of [['#401d3c',3.3],['#ffc567',1.35]]){
   c.beginPath();c.moveTo(xx,y+32);c.quadraticCurveTo(xx+gap*.5,y+32+sag,xx+gap,y+32)
   c.lineWidth=weight;c.strokeStyle=color;c.stroke()
  }
  for(let k=1;k<=5;k++){
   const u=k/6,Y=y+32+2*sag*u*(1-u),X=xx+u*gap
   const flicker=sin((instant?0:now)*2+j*.84+k*1.21)
   glow(X,Y+4,10+flicker*2,'#ffac5c')
   oval(X,Y+4,2.36,3.26,'#ff9841');oval(X,Y+4,1.47,2.16,'#fff8c2')
  }
 }

 rect(a-22,y-2,span+44,28,'#42213b',6);
 for(let i=0;i<2;i++){
  let Y=y+i*12;
  rect(a-19,Y,span+38,10,i===0?'#d78148':'#a94f41');
  for(let j=0;j<span+20;j+=57){
   let X=a-14+j;
   rect(X,Y+3,3,6,'#823347');rect(X+5,Y+2,2,3,'#773145');
   rect(X+14,Y+5,19,1,'#fba55b');rect(X+9,Y+7,25,1,'#80343d')
  }
 }
 rect(a-19,y-2,span+38,5,frost?'#d1dcff':'#ffa953');rect(a-19,y-3,span+38,3,frost?'#fffdfa':'#ffe299');
 for(let side of [a,a+span]){
  rect(side-8,y-36,17,43,'#5a2840',3);rect(side-5,y-34,11,36,'#a34f42');
  rect(side-4,y-32,3,32,'#df9657');lamp(side,y-45,.69,true)
 }
 if(frost)for(let j=0;j<span;j+=8){
  let ic=round(rnd(j,9)*11);
  rect(a+j,y+24,5,ic,'#7995d4');rect(a+j,y+24,3,ic-2,'#c7faff')
 }
 const drift=instant?0:now
 paintCloud(4,a+span*.17+25*sin(drift*.47),y+128+sin(drift)*6,span*.88,frost?1:0,.89,drift);
 paintCloud(6,a+span*.87-21*sin(drift*.54),y+126+cos(drift)*5,span*.71,frost?1:0,.83,drift)
}
function floatingStep(x,y,t,variant=7){
 const night=[0,1,3].includes(d.place);
 let s=sin(t*1.4)*2-14;
 paintCloud(variant,x-20,y+33+s,233,night?1:0,.88,t);
 paintCloud(9,x+25,y+19+s,218,night?1:0,1,t);
 for(let j=0;j<8;j++)pin(x-82+j*22,y+28+s+9*sin(j*4+t),3*cos(t*3+j),'#ffe7a4')
}
// One fixed establishing shot. Send the balloon up and away while the
// pier stays in place. Small moving lights lead the eye to the basket.
function departure(t,n){
 const clock=2*t
 const place=d.place,ground=narrow?267:281
 const run=smooth(t/1.26),hop=cap((t-.84)/.51),lift=smooth((t-1.42)/1.42)
 const left=narrow?160:113,mooring=narrow?349:375
 const X=mooring+lift*51,Y=ground-4-104*lift+sin(t*2.9)*1.5
 backdrop(place,clock,.5,1)
 weather(place,clock,.78)
 for(let i=0;i<4;i++){
  const v=(clock*.095+i*.27)%1,x=view.x+view.w*(.19+i*.178)+9*sin(i+t)
  c.save();c.globalAlpha*=sin(PI*v)*.69
  lamp(x,ground-15-v*225,.23+i*.016,true);c.restore()
 }
 boardwalk(ground)
 oval(mooring,ground+2,34-23*lift,4,'#53203c75')
 const onboard=t>=1.34,air=.655-.175*lift
 balloon(X,Y,air,onboard,0)
 if(!onboard){
  const x=mix(left,mooring-6,run),y=ground-2-44*sin(hop*PI)-14*hop
  oval(x,ground,20-8*sin(hop*PI),4,'#41254388')
  const follow=smooth(max(0,t-.13)/1.17)
  const px=mix(left-39,mooring+9,follow),ph=cap((t-.98)/.36)
  pet(px,ground-2-abs(sin(14*t))*3-31*sin(PI*ph)-13*ph,1.12-.48*ph,1,'run')
  pilot(x,y,1.39-.64*hop,hop>0?'jump':'run')
 }else{
  for(let i=0;i<17;i++){
   const age=(lift+i/17)%1
   pin(X-43*age+sin(6*age+i)*14,Y+age*65-6,2.9*(1-age),'#ffea99')
  }
 }
}

function vignette(g,elapsed,finish=false){
 let t=elapsed*.5
 if(instant)t=finish?2.32:1.63;
 let i=venues[g.id],k=g.group;
 backdrop(i,t,.5,1);
 weather(i,instant?0:elapsed,.96);
 const badge=emblem(g);
 if(finish){
  const into=ease(t/1.6),cx=297,ground=narrow?252:283;
  let Y=ground-61-into*126+sin(t*2)*5;
  glow(cx,Y,94,'#ffae4b');stardust(cx,Y,t,25,84,63);
  lamp(cx,Y,1.73,true);
  let P=cap(t*.88);
  if(P<1)pixelCharm(badge,cx-40+40*P,Y-32*sin(PI*P),47*(1-P),t);
  if(g.kept&&P>.25){
   const a=smooth((P-.25)/.75),x=cx+86*a,y=Y-15+4*sin(t*2)
   c.save();c.globalAlpha*=a
   glow(x,y,38,'#ffd657');dot(x,y,31,'#481a38');dot(x,y,29,'#ffc65a');dot(x,y,26,'#fff2d7')
   studioPaint(c,g.kept,x,y,47,.08*sin(t*2));c.restore()
  }
  for(let j=0;j<12;j++){
   let v=(t*.21+j/12)%1;
   let a=cx+(j%2?-1:1)*(90+125*rnd(j,3))+12*sin(t+j);
   c.save();c.globalAlpha*=.77*sin(v*PI);
   lamp(a,ground+44-v*348,.18+.22*rnd(j,2),true);c.restore()
  }
  if(narrow||[4,5,14,16,22,23,25,26,27,32,36,37,38,39,42,43,45,50,56,62].includes(i))floatingStep(300,ground,t,[5,7,1][route.n]);oval(cx-28,ground,41,6,'#40234170');oval(cx+53,ground+1,28,5,'#40234170');
  pilot(cx-28,ground-3-abs(sin(PI*min(t*1.8,2)))*13,1.79,'cheer');
  pet(cx+53,ground-abs(sin(t*4))*4,1.59,-1);
  if(t>.52)heart(cx+46,ground-78+3*sin(t*2.4),2.3,'#fe6268');
  if(!instant&&t<.53)fogPass(t,.5+t/.53*.5,route.n!==1);
  return
 }
 const q=smooth(t/.87),p=cap((t-.65)/1.28),X=81+q*146,Y=283,run=q<1;
 oval(X,Y+1,35,5,'#4023417a');
 let bx=362,by=178,dance=0;
 if(k===0){bx=254+153*p;by=206-113*sin(PI*p);dance=17*sin(PI*p)}
 if(k===1){bx=465-178*p;by=121+104*p-31*sin(PI*p);wing(bx+33,by-40,.78,PI-.4*sin(p*PI))}
 if(k===2){bx=325+39*cos(p*PI*2);by=165+41*sin(PI*2*p);for(let j=0;j<3;j++)pin(332+74*sin(t+j*2.094),165+74*cos(t+j*2.094),5)}
 if(k===3){dance=abs(sin(t*7))*8;bx=305+100*p;by=195-79*p;for(let j=0;j<4;j++){let f=(t*.64+j*.25)%1;pixelCharm('🎵',X+39+f*62,201-129*f,23*sin(f*PI),t)}}
 if(k===4){bx=317;by=223-sin(p*PI)*97;for(let a=0;a<6;a++)pin(317+sin(a+t)*60,by+48*cos(a+t),4,'#ffd67d')}
 if(k===5){bx=416-123*p;by=102+80*p+sin(t*5)*23;dance=15*sin(p*PI)}
 if(k===6){bx=319;by=213-75*sin(p*PI);pilot(402,Y,1.81,'cheer',-1,true)}
 pilot(X,Y-dance,1.83,run?'run':k===0||k===4?'throw':'cheer');
 pet(122+q*46,Y-2-abs(sin(t*5))*4,1.52,1,run?'run':'sit');
 glow(bx,by,47,'#ffbd53');stardust(bx,by,t,14,48,46);
 pixelCharm(badge,bx,by,(g.look?86:53)+6*sin(t*4),t);
 if(!instant&&t<.72)fogPass(t,.5+t/.72*.5,!!(route&&route.n!==1))
}
function landing(elapsed,letter=false){
 const t=instant?9:elapsed*.5+(letter?8.6:0)
 const ground=narrow?260:282,feet=ground-2
 if(t<2.14){
  backdrop(27,t,.52+.13*t,1.08);currents(t,true,11-24*t)
  balloon(246+45*t,213+27*t,.69+sin(t)*.08,true,3)
 }else{
  backdrop(d.place,t,.5,1)
  const land=smooth((t-2.12)/1.93),leave=smooth((t-4.92)/1.75)
  const cross=smooth((t-4.05)/.82),follow=smooth((t-4.36)/.72)
  const walk=smooth((t-4.87)/1.5),meet=smooth((t-4.76)/1.59)
  const touch=smooth((t-6.1)/.57),rest=smooth((t-6.7)/.73)
  const reveal=smooth((t-6.37)/.66)
  if(t>5.88){
   c.save();c.globalAlpha*=smooth((t-5.88)/.9)*(letter?.27:.69)
   fireworks((t-5.88)*1.38,letter?3:5);c.restore()
  }
  for(let j=0;j<8;j++){
   const u=(j*.224+max(0,t-3)*.046)%1
   const X=view.x+view.w*(.05+.89*rnd(j,18))+9*sin(j+t*.6)
   c.save();c.globalAlpha*=.68*sin(PI*u);lamp(X,ground+43-u*330,.24+.23*rnd(j,42),t>2.6+j*.18);c.restore()
  }
  // The dock never moves under the actors. The basket settles first,
  // then its occupants step over the rim at different times.
  boardwalk(ground+3)
  const ax=166+(1-land)*58-leave*(narrow?264:82)
  const ay=feet-8-(1-land)*192-leave*47+leave*1.35*sin(t*1.62)
  const scale=.73-.215*leave
  oval(ax,ground,26*land,3.7*land,'#41233f50')
  balloon(ax,ay,scale,false,3)
  function overRim(u,draw){
   // Keep feet behind the basket lip until they clear it, one at a time.
   c.save()
   if(u<.2){
    c.beginPath();c.rect(ax-110,ay-220,220,220-26.5*scale);c.clip()
   }
   draw()
   c.restore()
  }
  const right=(narrow?422:441)-((narrow?422:441)-344)*meet
  oval(right,ground,32,4.1,'#371d3966')
  const hello=smooth((t-2.97)/.64)*(1-smooth((t-4.16)/.65))
  dockPilot(right,feet,1.69,-1,true,meet,hello,touch,rest)
  const start=ax-(d.pet===3?0:7)
  const px=mix(start,215,cross)+49*walk
  const py=mix(ay-7.3,feet,cross)-32*sin(PI*cross)
  // One continuous step out, then two slowing steps toward the letter.
  oval(px,ground,29*cross,4*cross,'#371d3966')
  overRim(cross,()=>dockPilot(px,py,mix(scale*.92,1.69,cross),1,false,walk,0,touch,rest))
  if(d.pet!==3){
   const run=smooth((t-5.08)/1.42)
   const X=mix(ax+10,146,follow)+43*run,Y=mix(ay-12,feet,follow)-23*sin(PI*follow)
   oval(X,ground,20*follow,3.6*follow,'#371d3966')
   overRim(follow,()=>pet(X,Y,mix(scale*.944,1.49,follow),1,'home'))
  }
  if(reveal>0){
   const Y=ground-117-19*reveal+1.7*sin(t*1.9)
   c.save();c.globalAlpha*=reveal
   glow(304,Y,38,'#ff8663')
   for(let i=0;i<8;i++){
    const a=i*PI/4+t*.24,r=24+10*reveal+sin(t*2+i)*2
    pin(304+r*cos(a),Y+r*.74*sin(a),1.9+sin(i+t*2),'#ffeda2')
   }
   keepsake(c,'♥',304,Y,34*reveal,t,.035*sin(t*1.7))
   c.restore()
  }
  if(touch>0&&!letter){
   c.save();c.globalAlpha*=touch
   swoop(304,ground-26-touch*10,.49*touch)
   c.restore()
  }
  weather(d.place,instant?0:elapsed,.72)
  if(t>=4.9)skylineStars(t,letter)
 }
 fogPass(t,(t-1.43)/1.42,true)
}
function dockPilot(x,y,size,dir,alt,travel,hello,touch,rest){
 const stride=sin(travel*4*PI)*sin(PI*travel)
 castSprites.fly(x,y-2.1*abs(stride),size,'home',dir,alt,{stride,hello,touch,rest})
}

// Each interlude has its own course. A retry can improve a leg, never double-count it.
function collected(){
 return (route?.haul||[]).reduce((a,b)=>a+(b||0),0)
}
function recordFlight(n,score){
 route.haul??=[0,0]
 route.haul[n-1]=max(route.haul[n-1],score)
}
function starStrip(){
 const n=collected()
 const label=n+' of 10 stars'
 return '<div class="flight-score" aria-label="'+label+'"><span aria-hidden="true">'+
  Array.from({length:10},(_,i)=>'<i class="'+(i<n?'lit':'')+'">★</i>').join('')+
  '</span><b>'+label+'</b></div>'
}
function skylineStars(t,letter){
 const n=collected(),center=inset?292:308
 const reach=min(narrow?174:inset?min(188,view.w*.207):185,max(0,n-1)*(narrow?24:28))
 const height=cap(reach*.16,0,26),top=narrow?28:59
 // A visible constellation traces the number actually caught. No motion needed to read it.
 let prev=null
 for(let i=0;i<n;i++){
  const u=n===1?.5:i/(n-1),fade=instant||letter?1:ease((t-4.9-i*.25)/.42)
  if(!fade)continue
  const X=center+(u-.5)*reach*2,Y=top+height*(1-sin(PI*u))+3*sin(t*1.5+i*.72)
  c.save();c.globalAlpha*=fade*(letter?.8:1)
  if(prev){
   line(prev[0],prev[1],X,Y,'#ffeaa5c4',1.3)
   const bead=instant?.5:.5+.18*sin(t*1.8+i*.55)
   pin(mix(prev[0],X,bead),mix(prev[1],Y,bead),1.85,'#fff6d7')
  }
  glow(X,Y,27,'#ffc048');pixelCharm('⭐',X,Y,(inset&&n>7?min(28,reach*1.67/(n-1)):n===10?29:32)*(1+.045*sin(t*4+i))*(.5+.5*fade),t+i*.28)
  pin(X+12,Y-13,3+2*sin(t*3+i),'#fff6d7')
  prev=[X,Y];c.restore()
 }
}
// Coordinates are the center of the balloon. The pilot can cross all five paths at either speed.
function flightCourse(n){
 const night=n===2
 const heights=night?[233,92,187,257,121]:[112,230,143,82,240]
 const times=night?[2.5,4.56,6.36,8.18,10.26]:[2.8,5.1,7.1,9.2,11.5]
 const speed=night?161:144
 const tokens=times.map((t,i)=>({t,x:0,y:heights[i],got:false,miss:false}))
 const flight={x:132,y:174,goal:174,t:0,started:false,finished:false,score:0,tokens,
  steer(y){
   if(this.finished)return
   this.goal=cap(y,73,275);this.started=true
  },
  step(dt){
   if(this.finished)return
   if(this.started)this.t+=dt
   const t=this.t
   this.y+=cap(this.goal-this.y,-dt*223,dt*223)
   for(const [i,a] of tokens.entries()){
    a.x=this.x+(a.t-t)*speed
    a.y=heights[i]+(night?23:9)*sin((t-a.t)*(night?2.35:1.55)+i*PI)
    if(!this.started||a.miss||a.got)continue
    const dx=a.x-this.x,dy=a.y-this.y
    if((dx/41)**2+(dy/38)**2<=1){
     a.got=true;a.when=t;this.score++
    }else if(dx< -41){a.miss=true;a.when=t}
   }
   if(t>times[4]+.88)this.finished=true
  }
 }
 flight.step(0)
 return flight
}
function crossing(n){
 const f=flightCourse(n),night=n===2
 const introTime=instant?0:5.16
 const title=night?'The midnight current':'The apricot sky'
 const item=d.item||0
 let reachedAt=null,held=null,seen=0,done=false,paused=false,shownTip=''
 const goal='Drag up or down to fly through five '+(item?'gold rings. Catch '+(d.joke?'“'+esc(d.joke)+'”':'the '+charmLabels[item].toLowerCase())+' in each one to earn a star.':'stars. Keep the center of the balloon on their path.')
 const controls=()=>btn('Pause',pause,'','id="lf-flightpause"')+btn('Reset',()=>crossing(n))
 // Waiting at the gate is the only opportunity to opt out. The route
 // continues to the next marker after the fifth ring leaves the screen.
 let gate=null
 function offer(next){
  if(next===gate)return
  gate=next
  const button=$('flyon')
  button.disabled=next==='closed'
  if(next==='land'){
   button.className='hot';button.textContent='Land at stop '+(n+1)
   $('flightdetail').textContent='At '+stopName(n)+' · '+collected()+' of 10 stars collected.'
  }
 }
 const proceed=()=>{
  if(gate==='closed'||paused||(!done&&f.started))return
  offer('closed');recordFlight(n,f.score);intro()
 }
 function setCourse(y){
  offer('closed')
  if(!f.started)last=0
  f.steer(y)
 }
 const scoreLine=()=>'Flight '+n+' of 2 · '+f.score+' of 5 stars'
 const help=stamp(current(),'On the way to stop '+(n+1))+'<p class="to-stop">Next · '+esc(stopName(n))+'</p>'+'<p id="lf-fly-help" class="writing">'+goal+'</p><p class="muted" id="lf-flightdetail">Tap the sky or use ↑ and ↓. Flying is optional.</p>'
 const bar='<div class="mini" id="lf-piloting">'+controls()+'</div>'+btn('Skip flight',proceed,'bare','id="lf-flyon" disabled')
 const sky=titlebar(title,'Flying to stop '+(n+1)+' of 3',n,'playing',true).replace('--sky:url('+pathFor(venues[current().id])+')','--sky:url('+pathFor(night?27:26)+')')
 shell(sky+'<div class="hud" role="status" id="lf-sky-score">Touch the sky to begin · 0 of 5</div>'+closeup(help,bar),'flight',paint,title+' · '+goal)
 offer('closed')
 cv.style.touchAction='none';cv.style.cursor='ns-resize';onBackground=()=>{if(!paused&&!done&&f.started)pause()};cv.style.userSelect='none';cv.tabIndex=0
 function pause(){
  if(done)return
  paused=!paused;musicPaused=paused;syncScore();last=0;held=null;if(paused)offer('closed');$('flightpause').textContent=paused?'Resume':'Pause'
 }
 function steer(e){
  const box=cv.getBoundingClientRect()
  if(paused)pause()
  setCourse(360*(e.clientY-box.top)/box.height)
 }
 cv.onpointerdown=e=>{
  if(held!==null||e.button>0||done)return
  e.preventDefault();wake();held=e.pointerId
  try{cv.setPointerCapture(held)}catch{}
  steer(e)
 }
 cv.onpointermove=e=>{if(!done&&!paused&&held!==null&&e.pointerId===held)steer(e)}
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{if(e.pointerId===held)held=null}
 onKey=e=>{
  if(done||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='Escape'&&!e.repeat){pause();return}
  const way=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0
  if(way){e.preventDefault();if(paused)pause();setCourse(f.goal+way*(e.repeat?14:36))}
 }
 function finish(){
  done=true;recordFlight(n,f.score)
  const best=route.haul[n-1]
  $('fly-help').textContent=f.score===5?'All five stars! A perfect flight.':f.score?'Your stars will shine over '+places[d.place]+'.':'The wind carried us safely across.'
  $('flightdetail').textContent='Best flight here · '+best+' of 5 stars. Your total is '+collected()+' of 10.'
  $('piloting').innerHTML=btn('Fly again',()=>crossing(n))
  if(instant)offer('land')
  tune(f.score===5?[64,67,71,76,79]:[60,64,67],.11)
 }
 function paint(t,dt){
  if(!f.started&&!paused&&t<introTime){
   if(shownTip!=='chart'){
    shownTip='chart';$('sky-score').textContent='Flying to stop '+(n+1)+' of 3'
   }
   flightAtlas(t*.5,n,smooth((t-.44)/3.96)*.57,false)
   if(t>introTime-.96)fogPass(t,(t-introTime+.96)/1.92,night)
   return
  }
  if(!f.started&&!paused&&(instant||t>=introTime+.96))offer('skip')
  const clock=instant?0:t
  if(!done&&!paused){
   // Sample the path in small increments so a dropped frame cannot skip a ring.
   const steps=Math.max(1,Math.ceil(dt/.035))
   for(let j=0;j<steps;j++)f.step(dt/steps)
   if(f.score>seen){
    seen=f.score;fx(f.x+19,f.y,gold);tone(62+seen*3,.49);tone(74+seen*3,.29,.09)
    recordFlight(n,seen)
   }
   if(f.finished){finish();reachedAt=t}
  }
  const tip=paused?'Flight paused':done?scoreLine():!f.started?'Touch the sky to begin · 0 of 5':scoreLine()
  if(tip!==shownTip){$('sky-score').textContent=shownTip=tip}
  backdrop(night?27:26,clock,.1+.77*cap(f.t/12),1.13)
  currents(clock,night);weather(night?27:26,clock,.74)
  if(!instant&&night)for(let j=0;j<4;j++){
   let p=(clock*.23+j*.37)%1,x=(873-(p*1098+j*157)%910),y=25+j*57+p*84
   for(let k=0;k<10;k++)pin(x+k*7,y-k*2,4-k*.4,k%2?'#cdadff':'#fff9c7')
  }
  if(done&&!instant&&t-reachedAt>3.3){
   const beat=(t-reachedAt-3.3)*.5
   const position=.57+.43*smooth(beat/1.31)
   flightAtlas(beat+2.59,n,position,false)
   if(position===1)offer('land')
   for(let j=0;j<5;j++){
    const x=224+38*j,y=319-6*sin(j*PI/4)
    dot(x,y,17,'#48203bd9')
    if(j<f.score)pixelCharm('⭐',x,y,28+3*sin(beat*4-j*.5),clock)
    else star(x,y,7,'#ebb996')
   }
   if(beat<.48)fogPass(t,.5+beat/.96,night,true)
   return
  }
  const X=f.x,Y=f.y
  if(!done){
   for(const a of f.tokens){
    if(a.got){
     const v=(f.t-a.when)/.7
     if(v>=0&&v<1)pixelCharm('⭐',mix(X,298,ease(v)),mix(Y,25,ease(v))-44*sin(PI*v),42-v*21,t)
     continue
    }
    if(a.x>644||a.x< -40)continue
    const {x,y}=a
    c.save();c.globalAlpha=a.miss?.35:1
    glow(x,y,45,'#ffdd62');dot(x,y,28,'#572740');dot(x,y,25,gold);dot(x,y,22,'#80384a')
    pixelCharm(charms[item],x,y,40+sin(clock*4)*2,clock)
    stardust(x,y,clock,8,36,35)
    c.restore()
   }
   const nearest=f.tokens.find(a=>!a.miss&&!a.got)
   if(nearest){
    const diff=nearest.y-Y
    for(let j=1;j<10;j++){
     const u=j/10;pin(X+u*(nearest.x-X),Y+u*diff,2.6,'#fff7c5')
    }
    if(abs(diff)>32){
     let dir=Math.sign(diff),h=Y+dir*44
     for(let j=0;j<2;j++)poly(j?gold:'#572740',X+46+j*4,h,X+72-j*4,h,X+59,h+dir*(16-j*5))
    }
   }
  }
  if(done){
   for(let j=0;j<5;j++) {
    let x=235+72*j,y=181-35*sin(PI*j/4)
    if(j<f.score){glow(x,y,45);pixelCharm('⭐',x,y,54,clock)}
    else{dot(x,y,20,'#4f2546a0');star(x,y,11,'#ffe4ae')}
   }
  }
  const bob=instant||paused?0:sin(t*2.4)*3
  for(let j=0;j<20;j++){const p=j/20;pin(X-30-109*p,Y+25+sin(j*.35+clock*6)*9,4.8*(1-p),j%2?aqua:gold)}
  balloon(X,Y+51+bob,.51,true,n)
  if(!f.started||paused){
   railSign(196,260,276,51);text(paused?'Paused':'Tap or drag to fly',334,285,21,'#fff8db')
  }
  for(let j=0;j<5;j++){
   const x=234+j*33
   dot(x,24,15,'#381b3bce')
   if(j<f.score)pixelCharm('⭐',x,24,26,clock)
   else star(x,24,7,'#dbb398')
  }
  if(done&&!instant&&t-reachedAt>2.34)fogPass(t,(t-reachedAt-2.34)/1.92,night,true)
  if(!f.started&&!instant&&!paused&&t<introTime+.96)fogPass(t,.5+(t-introTime)/1.92,night)
 }
}

function coach(g){
 let state,T=0,old=0,count=0,point=null,marker=null,lab=[],glowT=-1,pending=false;
 let simple=(x,y,t=.8)=>[t,x,y],drag=(t,x,y,u,v,d)=>[t,x,y,u,v,d];
 const plans=[
 [[.56,182,258,182,258,1.02],[3.4,182,258,182,258,.51]],
 [[.54,395,221],[2.04,155,191],[3.45,355,195],[4.386,155,189]],
 [[.55,113,265,183,83,.69],[2.27,183,83,440,87,.74],[4.34,440,87,485,87,.73]],
 [[.53,300,282,170,108,.61],[2.28,300,282,425,128,.46],[4.29,300,282,202,80,2.11]],
 [[.56,300,280,135,280,1.31],[2.47,140,280,453,280,1.17],[3.91,453,280,174,280,1.1]],
 [[.53,281,276,332,76,.77],[2.65,346,277,203,66,.76]],
 [[.69,356,175,354,176,.64],[3.87,303,212,303,212,1.01]],
 [[.56,100,298,500,298,.86],[1.53,496,298,451,298,.23]],
 [[.56,319,214],[2.18,168,197],[4.2,215,188,215,188,.4]],
 [[.65,314,300,141,290,1.71],[2.43,149,290,430,286,1.46],[4.03,430,286,146,294,1.32],[5.52,146,294,465,290,1.41]],
 [[.43,156,292],[1.005,178,282],[1.825,424,282],[2.645,178,282],[3.465,424,282],[4.135,178,282],[4.815,424,282],[5.495,178,282],[6.175,424,282]],
 [[.48,300,291],[1.67,102,290],[2.47,300,298],[4.59,497,298],[5.36,300,298]],
 [[.51,173,238],[1.24,292,213],[1.96,321,77],[2.75,413,173],[3.51,535,85]],
 [[.56,300,309,400,305,1.13],[3.39,300,305,228,305,1.65]],
 [[.56,234,283,234,283,1.42],[3.41,231,263,231,263,1.07]],
 [[.56,250,161],[2.185,68,215],[3.81,371,213],[5.445,127,209]],
 [[.51,326,253,326,253,1.2],[2.91,306,187,306,187,.79],[4.305,287,202,287,202,1.04]],
 [[.56,162,266],[1.31,119+80,228],[2.75,314,191]],
 [[.71,238,56],[1.35,300,56],[2,300,118]],
 [[.66,83,260,495,251,.55],[2.75,470,251,123,259,.58],[4.92,123,259,94,90,.55]],
 [[.45,280,140],[1.35,297,190],[2.64,282,116]],
 [[.51,200,211,200,211,.51],[1.51,210,133,210,133,.39],[2.31,215,111,215,111,.81]],
 [[.76,153,270],[3.7,442,215]],
 [[1.29,306,241]],
 [[.7,294,90,291,226,1.01],[2.15,291,226,69,281,.86]],
 [[.45,92,116],[.98,263,206],[1.54,151,296],[2.13,500,293]],
 [[.68,334,177],[2,341,112]],
 [[.63,241,138]],
 [[1.74,349,180]],[[.55,306,184],[2.32,312,210,312,210,1.57]],
 [[.57,100,263,383,102,.96]],
 [[.36,205,145],[2.18,146,119]],
 [[.48,235,130,478,90,.71],[2,478,90,337,159,.69]],
 [[.52,150,312,150,312,1.21]]
 ];
 let stage2=[
 [[.55,144,280],[1.89,144,280],[2.47,248,280],[3.05,352,280],[3.63,248,280],[4.21,456,280],[4.79,352,280],[5.37,248,280],[5.95,144,280]],
 [[.58,300,192],[1.45,300,192],[2.67,400,193],[3.89,300,192],[5.11,300,192]],
 [[3.23,120,164],[3.91,360,164],[4.62,240,164]],
 [[.56,300,232,200,232,.67],[1.33,200,232,200,232,1.26],[2.74,200,232,441,232,.8],[3.65,441,232,427,232,.62]],
 [[.55,215,187],[1.06,215,187],[1.54,300,265],[2.03,470,191],[2.57,470,191],[3.23,130,175,475,175,1.05]],
 [[.5,300,63,384,98,.36],[.94,384,98,419,182,.36],[1.38,419,182,384,266,.36],[1.82,384,266,300,301,.36],[2.26,300,301,216,266,.36],[2.7,216,266,181,182,.36],[3.14,181,182,216,98,.36],[3.58,216,98,300,63,.36]],
 [[2.2,-1,-1],[3.05,-1,-1],[4.25,-1,-1],[5.1,-1,-1]],
 [[4.56,-1,-1]],[[4.96,-1,-1]],[[1.53,-1,-1],[3.33,-1,-1]],
 [[2.25,300,280],[3.66,-1,-1,301,155,.91]],[[.4,300,180,401,242,.54],[1,401,242,446,269,.47]],
 [[.66,190,98],[1.36,190,308]],[[1.52,300,273],[2.32,-1,-1],[3.2,-1,-1]],
 [[.82,360,257],[1.64,116,199]],
 [[.86,-1,-1],[1.88,-1,-1],[2.82,-1,-1]],[[.7,109,302],[1.36,173,302],[2.1,299,302]],
 [[.47,315,160],[2.78,183,95],[3.78,457,95],[4.78,320,95]],
 [[.63,509,171],[1.46,355,169]],
 [[.7,300,236,300,236,1.23]],
 [[.57,291,234,524,258,1.47]],
 [[.68,360,284],[1.53,221,284]],
 [],[[.68,323,276],[1.36,161,140]],
 [],[[.65,88,115,293,115,.65]],
 [[.49,129,139],[.93,251,143],[1.35,373,156],[1.79,495,147],[2.26,312,291]],
 [[.68,435,71,388,71,.68]],
 [[.77,154,278],[1.54,303,277,154,115,.83]],
 [[.67,447,177,304,177,.73]],
 [[.87,472,263,302,92,1.02],[3.55,144,267,302,92,.81]],[[.72,181,136,181,136,.84],[2.45,460,122,460,122,.62]],
 [[.76,160,55],[1.51,461,218]],[[.72,302,83,196,153,.91]],
 [[.52,352,182],[2.12,355,177]],
 [[.55,223,51],[1.28,100,222],[1.8,376,49],[2.45,300,222]],
 [[.7,177,102,252,101,.5],[1.33,252,101,177,101,.36],[2,332,95,407,95,.4],[2.56,407,95,332,95,.44]],
 [[.7,56,86],[1.66,138,85]],
 [[.75,356,166,425,125,1.07],[2.1,528,288]],
 [[.5,64,37],[1.44,317,112]],
 [[.71,95,158],[1.49,203,70],[2.35,310,74]],
 [[.47,190,261],[1.22,190,206]],
 [[.51,303,290,151,169,.55],[1.16,151,169,120,55,.54]],
 [[.6,341,193,341,193,.47],[1.95,166,276,166,276,.43]],
 [[.42,110,100],[1.07,491,99]],
 [[.53,281,133],[1.24,280,133],[1.96,278,137]],
 [[.5,162,269,315,255,1.24]],
 [[.69,300,257,173,136,.63],[2.6,300,260,52,80,.75]],
 [[.56,73,94],[1.18,279,40],[1.88,83,264]],
 [[.67,476,52],[1.47,476,297]],
 [[.51,98,89],[3.57,98,89]],[[.5,410,247,316,238,.64],[3.78,310,215,212,257,.65]],[[.45,300,126,400,126,1.13],[1.9,404,120,280,124,1.56]],[[.81,249,171],[1.95,363,217],[3.55,111,251],[4.53,535,171]],[[.52,100,207],[1.28,100,210],[2.1,304,210],[2.77,304,210]]
 ];
 // Demonstrate the same lane sequence, flavors and orders as the actual stop.
 if(g.id===51)stage2[0]=[[.55,144,280],...Array.from(studioSong(g.look).slice(0,8),(j,i)=>[1.89+i*.58,144+104*j,280])]
 if(g.id===72)stage2[21]=[0,2,1].map((j,i)=>{const t=1.93+i*1.15;return [t,t*75+j*101-95,285]})
 if(g.id===74)stage2[23]=[[.58,323,276],[1.31,161,114],[2.24,161,276],[3.17,323,113],[4.1,485,276],[4.95,485,113]]
 const events=g.demo||(g.id<34?plans[g.id]:g.id>=51?stage2[g.id-51]:[[.6,516,194],[1.63,-1,-1],[2.54,-1,-1]]);
 const hints={28:'Try to land the rope on the next platform.',58:'Watch the lanterns. A second blink counts twice.',59:'Keep your eyes on the cup with the sugar cube.',60:'Scan the two albums row by row.',66:'MOON ends with N. Look for an N next.'};
 const init=()=>{lab=[];T=0;count=0;pending=false;glowT=-1;marker=null;point=null;let api=gameAPI({fx,tone:()=>{}});api.showHint=(x,y)=>{marker=[x,y]};state=g.build(api)};
 init();
 return function(t,dt){
 if(t<4.7||instant){vignette(g,t);return}
 if(T>({20:5,21:3.9,24:3.7,31:3.98,97:2.4}[g.id]||6.25)){init()}
 dt=min(.049,dt);T+=dt;
 stage(g.id,instant?0:T);rect(0,0,600,360,'#2a13342e');
 c.save();state.draw(T,dt);c.restore();
 if(t<5.96){c.save();c.globalAlpha=1-smooth((t-4.7)/1.26);vignette(g,t);c.restore()}
 if(g.id===73||g.id===75){
 let k=cap((T-.53)*(g.id===73?.31:.51)),a=k*(g.id===73?11.04:7.24),h=g.id===73?130-101*k:105;
 point=[(g.id===73?285:284)+cos(a)*h,177+sin(a)*h];
 if(k>0&&k<1){if(count++===0)state.tap(...point);else state.move?.(...point);glowT=T}
 else if(g.id===73&&T>=4&&count){
  const j=floor((T-4)/.42)
  if(j<5){point=[285+119*cos(j*PI/3),178+119*sin(j*PI/3)]
   if(pending!==j){state.tap(...point);glowT=T;pending=j}}
 }
 }else if(events?.length){
 let v=events[count];if(v){
 let [tm,x,y,a,b,dur,via]=v;
 if(x<0&&marker){[x,y]=marker}
 let dt=T-tm;
 if(dt>-.44&&x>=0){
 if(dt>=0&&!pending){state.tap?.(x,y);pending=true;glowT=T}
 if(pending&&dur){
   const path=[[x,y],...(via||[]),[a,b]],z=cap(dt/dur)*(path.length-1),j=min(path.length-2,floor(z))
   x=mix(path[j][0],path[j+1][0],z-j);y=mix(path[j][1],path[j+1][1],z-j)
   state.move?.(x,y)
  }
 if(dt<0&&point){
  let a=cap((dt+.44)/.44),z=1-(1-a)**1.6
  point=[mix(point[0],x,z),mix(point[1],y,z)-1.8*sin(PI*a)]
 }else point=[x,y]
 if(pending&&dt>=(dur||.055)){state.up?.(x,y);pending=false;count++}
 }
 }
 }
 if(point&&T<6.11){let [x,y]=point,k=T-glowT;let a=k<.25?.85:1;
 if(k<.48&&k>=0){c.beginPath();c.arc(x,y,14+40*k,0,2*PI);c.strokeStyle=gold;c.lineWidth=4;c.stroke()}
 at(x,y,a,()=>{dot(0,0,10,ink);dot(0,0,7,paper);poly(ink,2,2,37,19,23,22,18,37);poly(paper,6,6,29,18,21,19,18,29)},x>560?PI/2:y>308?-PI/2:0)
 }
 }
}


let route=null;
function start(gift,back){
 stopScore();scoreAt=0;d=gift;warmScenes(d);route={back,solo:false,n:0,passes:[],q:null};launch(0)
}
function trial(g,back,use=null,source=null){
 let ex=blank();Object.assign(ex,{suit:draft.suit,tone:draft.tone,pet:draft.pet,place:draft.place,to:draft.to||'Mia',from:draft.from||'Leo'});ex.stops[0]={id:g.id,body:g.example,place:source?.place||'',photo:source?.photo};
 d=ex;plate(venues[g.id]);plate(ex.place);route={back,solo:true,n:0,passes:[],use,preview:g};intro()
}
function current(){return route.preview||storyGame(d.stops[route.n])}
// One itinerary follows the player from the boarding scene to the last letter.
// A name supplied by the sender takes priority over the game title.
const stopName=i=>d.stops[i].place?.trim()||storyGame(d.stops[i]).title
function itinerary(kind,lit,between){
 if(route.solo)return ''
 const n=route.n,complete=kind==='arrival'||kind==='letterview',booking=kind==='voyage'
 const label=complete?'All three stops complete':booking?'Three stops before home':between?'Flying to stop '+(n+1)+' of 3':kind==='memory'?'Stop '+lit+' of 3 complete':'Stop '+(n+1)+' of 3'
 const dots=d.stops.map((m,i)=>{
  const done=i<lit,active=!done&&i===n
  return '<li class="'+(done?'lit':active?'current':'future')+'"'+(active?' aria-current="step"':'')+' aria-label="'+esc('Stop '+(i+1)+' of 3, '+stopName(i)+(done?', complete':active?', current':', ahead'))+'"><i aria-hidden="true">'+(done?'✓':i+1)+'</i></li>'
 }).join('')
 return '<ol class="skyline-route'+(between?' enroute':'')+'" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+dots+'</ol>'
}
// Dissolve the last painted frame into the next without losing the old
// camera position. No timeout gates a control, even if animations are off.
function keepScene(mode,html){
 if(instant||mode!=='flight'||!cv||!cv.animate||!cv.isConnected||route?.solo)return
 const parent=cv.closest('.enter')
 if(!parent||!parent.animate||!root.appendChild)return
 const next=html.match(/class="flight ([a-z]+)"/)?.[1]||''
 if(cine==='playing'&&next==='playing'&&!inTransit)return
 const bounds=parent.getBoundingClientRect()
 if(!bounds.width||!bounds.height)return
 parent.setAttribute('aria-hidden','true');parent.inert=true
 for(const el of parent.querySelectorAll('[id],[data-run]')){
  el.removeAttribute('id');el.removeAttribute('data-run')
 }
 parent.style.cssText='position:fixed!important;inset:auto!important;left:'+bounds.left+'px!important;top:'+bounds.top+'px!important;width:'+bounds.width+'px!important;height:'+bounds.height+'px!important;pointer-events:none!important;overflow:hidden!important;z-index:22!important;animation:none!important;isolation:isolate!important;'
 parent.classList.add('departed')
 const speed=next==='playing'&&!html.includes('lf-sky-score')?550:1110
 return ()=>{
  root.appendChild(parent)
  const fades=parent.animate([{opacity:1,offset:0},{opacity:.99,offset:.06},{opacity:0,offset:1}],{duration:speed,easing:'cubic-bezier(.35,0,.29,1)',fill:'forwards'})
  const remove=()=>parent.remove()
  fades.onfinish=remove;fades.oncancel=remove
 }
}
// All landmarks are pinned to the same crop as the illustrated bay. Moving
// the chart sideways reveals different parts of the coast on each leg.
function harbor(t,pan){
 const im=plate(65)
 if(!im)return
 const {x,y,w,h}=view
 const z=max(w/im.width,h/im.height),W=z*im.width,H=z*im.height
 c.save()
 c.translate(x-(W-w)*pan-.5,y-(H-h)*.5-.5)
 c.scale((W+1)/900,(H+1)/506.52)
 c.lineCap='round';c.lineJoin='round'
 // Northern lights curl above the cliffs. Each ribbon has an independent crest.
 c.save();c.globalCompositeOperation='screen'
 for(let j=0;j<3;j++){
  const tint=c.createLinearGradient(0,18,0,137)
  tint.addColorStop(0,'#63cbff00');tint.addColorStop(.6,['#52ffe637','#9090f624','#7afef328'][j]);tint.addColorStop(1,'#5bdcee00')
  c.beginPath()
  for(let k=0;k<=58;k++){
   let a=k/58,X=670+a*239,Y=110-a*50+sin(a*12+t*.77+j)*9+sin(a*24-2*t)*2.4+6*j
   if(!k)c.moveTo(X,Y);else c.lineTo(X,Y)
  }
  for(let k=58;k>=0;k--){
   const a=k/58
   c.lineTo(670+a*239,110-a*50+sin(a*12+t*.77+j)*9+sin(a*24-2*t)*2.4+6*j-sin(PI*a)*(19+7*sin(t*1.74+k*.35)))
  }
  c.fillStyle=tint;c.fill()
 }
 for(let j=0;j<26;j++){
  const x=579+310*rnd(j,33),y=9+113*rnd(j,6),a=.5+.5*sin(2.5*t+j*1.7)
  star(x,y,.4+1.5*a*a,'#fffcdb')
 }
 const flare=(t+1.2)%10
 if(flare<2.6){
  const a=flare/2.6,X=580-a*275,Y=23+a*94
  c.globalAlpha=sin(a*PI)
  for(let i=1;i<27;i++)line(X+2.1*i,Y-.72*i,X+2.1*i+2.1,Y-.72*(i+1),'#fff0aa',2.2-i*.078)
  glow(X,Y,16);star(X,Y,4)
 }
 c.globalAlpha=.56+.26*sin(t*.97)
 glow(71,173,83,'#ffc658')
 // Lighthouse lens pans in an ellipse, briefly glinting at the viewer.
 const angle=t*.72+2.1,dx=226*sin(angle)
 c.globalAlpha=.55+.35*cos(angle)
 const beam=c.createLinearGradient(859.7,205,859.7+dx,185)
 beam.addColorStop(0,'#ffffd8db');beam.addColorStop(1,'#ffdf9c00')
 poly(beam,858,203,860+dx,169,860+dx,213,859,206)
 glow(860,205,14+13*max(0,cos(angle)),'#ffbd45')
 c.restore()
 // Replace only the carriages in the illustration with a traveling night train.
 c.save();c.imageSmoothingEnabled=true
 c.drawImage(im,570*im.width/900,216*im.height/506.52,82*im.width/900,7*im.height/506.52,570,222.25,82,6.4)
 c.beginPath();c.rect(549,192,119,38);c.clip()
 const engine=539+((t*11.4+88)%229)
 for(let j=4;j>=0;j--){
  const X=engine-j*18
  rect(X-16,224,16,5,'#692243',1);line(X-15,223.6,X-2,223.6,'#e79962',1)
  for(let a=0;a<4;a++)rect(X-14+a*3.45,225,2.16,1.98,a%3?'#fff7ad':'#ffcf61',.4)
  for(const x of [X-14,X-3])dot(x,229,1.05,'#372033')
  if(!j){
   rect(X-8,224,9,5,'#4d354b',1);rect(X-4,221,2,4,'#4f3349');glow(X+1,226,6,'#ffe37e')
   dot(X+1,226,1.1,'#fff8cf')
  }
 }
 for(let j=0;j<12;j++){
  let a=(t*.44+j/12)%1
  c.globalAlpha=.69*(1-a)
  oval(engine-3-39*a,221-16*a+1.1*sin(j*2+3*t),1+6*a,1+3.8*a,'#fff4de')
 }
 c.restore()
 // River foam, broken reflections below the jetty, and the blossom falls.
 for(const [X,Y,D] of [[530,376,72],[431,315,59],[613,268,56],[108,406,36],[276,267,29],[571,454,40],[365,302,52],[73,228,26]]){
  for(let j=0;j<11;j++){
   const p=j*2.37+X,a=.5+.5*sin(t*2+p)
   const u=X+sin(p)*D*.85+sin(t+p)*4,v=Y+cos(2*p)*10+sin(t*3+p)
   line(u,v,u+1+a*7,v,j%2?'#ffecb790':'#fff2fa94',.22+.83*a)
  }
 }
 for(let j=0;j<28;j++){
  const u=(t*(.91+.22*rnd(j,15))+j*.73)%1,X=96+21*rnd(j,5)
  const fall=a=>[X+14*a+6*a*a,321+49*a*a]
  line(...fall(u),...fall(min(u+.096,1)),'#fbfdffb0',.35+rnd(j,6)*1.2)
  oval(X+21+8*u,375+sin(j)*4-8*sin(u*PI),1+u,1,'#fff9ff8a')
 }
 // A small late ferry, progressively hidden by the front bank of mist.
 const a=(t*.044+.27)%1
 c.save();c.globalAlpha=cap(min(a,1-a)*7)
 c.translate(461+128*a,379+sin(2*PI*a)*3+sin(t*2.8)*.7)
 for(let j=0;j<9;j++)line(-4-j*3,sin(j+t)*.45+j*.49,-10-j*3,j*.49,'#fee4bc9e',.92)
 c.rotate(sin(t*2)*.053)
 poly('#4c2748',-12,-4,13,-5,8,0,-7,0);line(-11,-4,12,-5,'#ffb465',1.25)
 line(-1,-4,-1,-27,'#61334d',1.25)
 poly('#fff1c9',-3,-24,-3,-7,-13,-8);poly('#ff9679',.4,-22,9,-8,.5,-7)
 poly('#d43c57',-1,-27,-8,-26+sin(t*4),-1,-24)
 glow(4,-5,6);dot(4,-5,1.2,'#fffae2')
 c.restore();c.restore()
}
function shoreBreeze(t){
 const {x,y,w,h}=view
 // Close petals move on a different plane from the flocks and the cloud bank.
 for(let j=0;j<18;j++){
  const p=(t*(.047+.038*rnd(j,17))+j*.618)%1
  const X=x+w*(.03+.93*rnd(j,22)+p*.19-.085)+19*sin(t*1.1+j)
  const Y=y+h*(.625+.43*p)+8*cos(j+t*2)
  c.save();c.globalAlpha*=sin(p*PI)*.89;c.translate(X,Y);c.rotate(t*1.9+j)
  const k=(.39+1.03*rnd(j,15))*(.7+p*.6)
  c.scale(k,.3+.83*abs(cos(t*2.2+j)))
  c.beginPath();c.moveTo(-3,0);c.bezierCurveTo(-1,-3.8,2,-2.8,3,0);c.quadraticCurveTo(-.2,3.5,-3,0)
  c.fillStyle=j%3?'#ffc6c3':'#fff4b3';c.fill()
  line(-2,0,1.6,-.2,'#fc8f88',.66);c.restore()
 }
}

function flightAtlas(t,leg,progress,full){
 const {x,y,w,h}=view,slim=full&&w/h<.89,mini=!full
 const s=mini?.94:slim?w/413:cap(w/720,.88,1.32)
 const r=mini?25:slim?23*s:26*s
 const offset=instant?0:t*2
 const currentStep=leg===0?0:leg-1+progress
 const pan=full?.5:.31+.34*currentStep/2
 backdrop(65,t,pan,1)
 harbor(offset,pan)
 c.save()
 if(!instant)for(let j=0;j<4;j++){
  const X=x+w*((.067+(offset*.046+j*.026))%1),Y=y+.248*h+sin(offset*1.7+j)*4+j%2*5
  const flap=sin(offset*5.1+j*.78)
  line(X,Y,X-4*s,Y+flap*2.7*s-1,'#fff5d2',1.2)
  line(X,Y,X+4*s,Y+flap*2.7*s-1,'#fff5d2',1.2)
 }
 c.restore()
 paintCloud(3,x+w*.05+sin(.33*offset)*41,y+h*.78+9*cos(offset*.42),w*.415,0,.71,offset)
 paintCloud(6,x+w*.94+cos(.31*offset)*40,y+h*.79+11*sin(offset*.53),w*.39,1,.77,offset)
 paintCloud(9,x+w*.55+sin(.26*offset)*74,y+h*.97,w*.56,0,.67,offset)
 shoreBreeze(offset)
 const first=slim?.17:.182,span=(1-first*2)*w
 const point=u=>{
  const a=cap(u/2)
  return [x+w*first+u*span*.5,y+h*(slim?.499:mini?.565:.51)-sin(a*PI)*(slim?h*.135:h*.17)-sin(a*PI*2)*s*5]
 }
 const arrive=instant||leg?1:ease(t/.84)
 const trace=leg?currentStep:0
 // A double braid of bright gold framed in oxblood, edged with lamp wire.
 for(const [thick,col,dy] of [[5.6,'#411931ae',1.35],[5,'#6f283b',0],[3.35,'#cc6940',0],[1.55,'#ffcf73',-.55]]){
  c.beginPath();c.lineWidth=thick*s;c.lineCap='round';c.strokeStyle=col
  for(let k=0;k<=96;k++){
   const [a,b]=point(arrive*k/48)
   if(!k)c.moveTo(a,b+dy*s);else c.lineTo(a,b+dy*s)
  }
  c.stroke()
 }
 for(let k=1;k<48*arrive;k++){
  const u=k/24,[a,b]=point(u)
  if(k%3){dot(a,b-.33*s,1.17*s,'#fff8cc');continue}
  dot(a,b,2.13*s,'#893346');dot(a,b,1.53*s,u<trace?'#74f6d2':'#ffec83')
 }
 // Crystal ornaments catch the light as the balloon approaches each stop.
 for(const u of [.36,.52,.68,1.32,1.48,1.64]){
  if(u>2*arrive)continue
  const [a,b]=point(u),mid=abs(u-1)>.44&&abs(u-1)<.55
  const len=mid?17:9
  c.save();c.translate(a,b);c.scale(s,s);c.rotate(.17*sin(offset*1.94+u*6))
  line(0,2,0,len,'#87344c',1.35);line(-.25,2,-.25,len,'#ffc462',.68)
  dot(0,1,2.1,'#ffe198');dot(0,len,1.6,'#ffcc56')
  const Y=len+4,R=mid?6:3.5
  glow(0,Y,R*2.9,'#ffb961')
  star(0,Y,R+1,'#863744');star(0,Y,R,'#ffbe44');star(0,Y,R*.61,'#fffbd2')
  c.restore()
 }

 for(let i=0;i<3;i++){
  let [X,Y]=point(i),isDone=i<leg,chosen=i===leg
  // A soft bead of gold travels along the thread towards the next stop.
  if(i<2&&arrive>.02){
   const u=(offset*.32+i*.5)%1
   if(i+u<arrive*2){
    const [px,py]=point(i+u)
    glow(px,py,12*s,'#ffd064');star(px,py,(1+2*sin(u*PI))*s,'#fff4ba')
   }
  }
  let intro=instant||leg?1:ease((t-i*.105)/.33)
  if(intro<=0)continue
  c.save();c.globalAlpha*=intro
  const lit=chosen||isDone,color=lit?'#ffcd60':'#ffefd4'
  const settled=instant?1:leg?cap((progress-.88)/.12):cap((t-.68)/.56)
  c.translate(X,Y);c.scale(intro,intro)
  if(chosen&&settled>0){
   c.save();c.globalAlpha*=settled
   for(let k=0;k<6;k++){
    const a=k*PI/3+offset*.34,distance=r+7*s+3*sin(offset*2+k)
    star(cos(a)*distance,sin(a)*distance,s*(1.6+sin(offset*3+k)),'#fff3ac')
   }
   c.restore()
  }
  if(chosen){
   glow(0,0,2.45*r,'#ffb346')
   c.save();c.globalAlpha*=.82
   const swing=(instant?0:(offset*.6)%1)
   c.strokeStyle='#fff2a3';c.lineWidth=2*s;c.globalAlpha*=1-swing
   c.beginPath();c.arc(0,0,r+3*s+11*s*swing,0,PI*2);c.stroke();c.restore()
  }
  // Each charm sits inside a small enamel brooch. The moving highlight
  // follows the rim, never crossing a game icon or a stop name.
  const dark='#491630',ruby=chosen?'#e62146':isDone?'#167569':'#703052'
  if(chosen||isDone){
   for(let j of [-1,1]){
    c.save();c.scale(j,1)
    poly(dark,r*.52,r*.48,r*1.52,r*.42,r*1.25,r*.75,r*1.51,r*1.06,r*.52,r*.91)
    poly(ruby,r*.57,r*.53,r*1.4,r*.48,r*1.15,r*.75,r*1.39,r*.98,r*.57,r*.84)
    line(.77*r,.61*r,1.22*r,.57*r,'#ffca92',.83*s)
    c.restore()
   }
  }
  dot(0,2*s,r+2*s,dark)
  dot(0,0,r+1.6*s,dark)
  dot(0,0,r+.15*s,grad(-r,r,'#fff7b5','#ffbb42','#af4826','#ffdc74'))
  dot(0,0,r-1.83*s,ruby)
  for(let j=0;j<24;j++){
   const a=PI*j/12
   dot((r-3.6*s)*cos(a),(r-3.6*s)*sin(a),.72*s,j%2?'#ffd888':'#ffefb0')
  }
  dot(0,0,r-5.1*s,'#ffdb80')
  dot(0,0,r-6*s,'#883349')
  dot(0,0,r-6.85*s,grad(-r,r,...(isDone?['#252045','#853043']:chosen?['#fff9e4','#ffdc81']:['#fff5ef','#ffd1b2'])))
  if(isDone)lamp(0,0,r/31,true)
  else pixelCharm(emblem(storyGame(d.stops[i])),0,0,1.21*r,offset)
  const gleam=1.15+.75*sin(offset*2.2+i)
  star(-r*.79,-r*.58,2.24*gleam*s,'#fffde0')
  const xx=r*.793,yy=-r*.758
  dot(xx,yy+s,10.76*s,dark)
  dot(xx,yy,10.1*s,'#ffcf71')
  dot(xx,yy,8.94*s,grad(yy-9*s,yy+8*s,chosen?'#ff6274':isDone?'#39ba91':'#995171',ruby,dark))
  oval(xx-4.25*s,yy-5.2*s,1.65*s,.74*s,'#ffefe5')

  if(isDone){line(xx-4*s,yy,xx-s,yy+3*s,WARM_WHITE,2*s);line(xx-s,yy+3*s,xx+5*s,yy-4*s,WARM_WHITE,2*s)}
  else text(String(i+1),xx,yy+.15*s,13*s,WARM_WHITE)
  c.restore()
  const maxWidth=min(w*(slim?.311:.294),215*s),baseSize=slim?13.6*s:mini?13.6:12.9*s
  c.save();c.globalAlpha*=intro;c.font='700 '+baseSize+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle'
  const maxText=maxWidth-21*s,measure=str=>c.measureText(str).width
  const letters=Array.from(stopName(i).replace(/\s+/g,' ')),lines=[]
  while(letters.length&&lines.length<2){
   let fit=1,gap=0
   while(fit<letters.length&&measure(letters.slice(0,fit+1).join(''))<=maxText){
    if(letters[fit]===' ')gap=fit
    fit++
   }
   if(fit<letters.length&&gap&&lines.length===0&&letters[fit]!==' ')fit=gap
   if(lines.length&&fit<letters.length){
    while(fit>1&&measure(letters.slice(0,fit).join('')+'…')>maxText)fit--
    lines.push(letters.splice(0,fit).join('').trim()+'…')
   }else lines.push(letters.splice(0,fit).join('').trim())
   while(letters[0]===' ')letters.shift()
  }
  const width=min(maxWidth,max(60*s,...lines.map(v=>measure(v)+21*s))),base=Y+r+18*s
  const step=baseSize*1.14,add=(lines.length-1)*step
  const L=X-width/2,top=base-11.4*s,H=23*s+add
  rect(L-1.55*s,top-1.5*s,width+3.1*s,H+4.45*s,'#421331',6*s)
  rect(L,top,width,H,grad(top,top+H,'#fff3ac','#f8b154','#ffe496'),5*s)
  rect(L+1.35*s,top+1.35*s,width-2.7*s,H-2.7*s,chosen?grad(top,top+H,'#e7475e','#a70e35','#861333'):isDone?'#155650':'#442141',4*s)
  for(const j of [-1,1])star(X+j*(width/2-6.2*s),top+H/2,2.13*s,'#ffdc83')
  c.fillStyle='#fff5d6'
  lines.forEach((name,j)=>c.fillText(name,X,base+.3*s+j*step,maxWidth-7*s))
  c.restore()
 }
 const vehicle=leg?currentStep:mix(-.38,0,smooth(t/1.24)),[X,Y]=point(vehicle)
 const lift=sin(PI*progress)*(mini?16:26)+sin(offset*2)*2
 const size=mini?.31:slim?.315*s:.335*s
 const low=Y-r-11*s-lift
 // The basket hovers above the current pin. The number remains unobscured.
 c.save();c.translate(X-9*s+sin(offset*1.36)*3,low+1.9*sin(offset*2.6))
 c.rotate(.053*sin(offset*1.4));balloon(0,0,size,true,leg);c.restore()
 for(let j=0;j<6;j++){
  const a=(j/6+offset*.42)%1
  pin(X-18*s-a*47*s,low-16*s+6*sin(a*4+j),2.7*(1-a)*s,'#ffefac')
 }
}
const WARM_WHITE='#fff9dd'
function boarding(elapsed){
 const t=elapsed*.5
 if(instant){flightAtlas(2,0,1,true);return}
 if(t<2.69)departure(t,0)
 else flightAtlas(t-2.69,0,1,true)
 if(t>1.99&&t<3.39)fogPass(t,(t-1.99)/1.4,true)
}

function titlebar(title,desc,lit,kind='voyage',between=false){
 const bg=['memory','intro','playing'].includes(kind)?venues[current().id]:kind==='voyage'&&route.n?route.n===1?26:27:d.place;
 return '<div class="flight '+kind+'" style="--sky:url('+pathFor(bg)+')"><div class="playbox"><div class="row cap spread"><div class="stack tight"><div class="label">'+esc(desc)+'</div><h2>'+esc(title)+'</h2></div><div class="mini">'+itinerary(kind,lit,between)
+btn(muted?'Sound off':'Sound on',()=>{muted=!muted;syncScore();if(master)master.gain.value=muted?0:1;if(!muted){wake();tone(69)}$('sound').textContent=muted?'Sound off':'Sound on'},'bare','id="lf-sound"')+(route.back?btn(route.solo?'Back':'Exit',()=>{d=draft;route.back()},'bare'):'')+'</div></div><div class="frame">'+canvas()+'</div>'
}
function closeup(html,buttons){return '<div class="stack cap">'+html+'<div class="row spread">'+buttons+'</div></div></div></div>'}
function playclip(title,kicker,body,button,fn,paint,lit,delay,ns){
 let landed=instant
 const land=btn(button,()=>{if(landed)fn()},'hot','id="lf-touchdown"'+(landed?'':' disabled'))
 shell(titlebar(title,kicker,lit)+closeup(body,'<span class="muted" role="status" id="lf-cue"></span>'+land),'flight',paint,title)
 if(!instant)tune(ns,.2)
 update=t=>{
  if(instant||t>=delay){
   landed=true;$('touchdown').disabled=false;$('cue').textContent='First · '+stopName(0);update=null
   return
  }
  const hint=t<2.68?'Boarding…':t<5.38?'Lifting off…':'Tracing your route…'
  if($('cue').textContent!==hint)$('cue').textContent=hint
 }
}
function launch(n){
 route.n=n;route.q=null;
 if(n>0)return crossing(n);
 const msg='Three stops. One lantern at each. Light all three to find your way home to '+esc(places[d.place])+'.'
 const line='<p class="writing">'+msg+'</p><p class="muted">Look for '+esc(d.joke||charmLabels[d.item||0])+' '+charms[d.item||0]+' between stops to light up the sky.</p>'
 playclip('All aboard, '+d.to+'!','A gift from '+d.from,line,'Land at stop 1',intro,boarding,0,7.96,[55,62,67,71,74,79])
}
function intro(){
 const g=current(),m=d.stops[route.n],pick=route.use,solo=route.solo;
 let tag=solo?groups[g.group]+' · Game preview':'Stop '+(route.n+1)+' of 3 · '+(m.place||groups[g.group]);
 let first=m.body.trim().split(/(?<=[.!?。])\s+/)[0]||'',fresh=first.length<120?first:first.slice(0,117).replace(/\s+\S*$/,'')+'…';
 let words=stamp(g,'At this stop')+(!solo&&fresh?'<p class="gold">'+esc(d.from)+' · “'+esc(fresh)+'”</p>':'')+'<p class="writing">'+esc(g.story)+'</p><p>'+esc(g.goal)+'</p>';
 if(solo)words+='<details><summary style="cursor:pointer">Read an example memory</summary><p class="muted" style="margin-top:9px">'+esc(g.example)+'</p></details>';
 let preview,alter=false;
 shell(titlebar(g.title,tag,route.n,'intro')+'<div class="hud" id="lf-previewline">'+esc(instant?'Read the directions, then start when ready.':g.title+' · Opening scene')+'</div>'+closeup(words,'<div class="row">'+btn('Start game',()=>play(false),'hot')+'</div>'+(pick?btn('Use game',pick,'selected'):solo?btn('Use in my gift',()=>takeGame(g)) :btn('Story only',()=>winScene(true),'bare'))),'flight',(t,dt)=>{(preview??=coach(g))(t,dt);if(!alter&&t>5.22&&!instant){alter=true;$('previewline').textContent=g.id===28?'Demo · Wait until the launch arc turns green':g.id===58?'Demo · Each flash counts, including repeats':g.id===59?'Demo · Keep your eye on the sugar':g.id===60?'Demo · Check the stamps row by row':g.id===66?'Demo · MOON ends in N. What starts with N?':'Demo · Press Start game when you’re ready'}},g.title+' introduction');tune([60,64+g.group%2,67+g.group],.16)
}
function takeGame(g){
 const previous=d;d=draft;let i=d.stops.findIndex(m=>!m.body.trim());
 if(i<0){shell('<div class="pad stack"><h2>Choose a stop</h2><p>Keep your memories and change the game to '+esc(g.title)+'.</p>'+d.stops.map((m,n)=>btn((n+1)+' · '+esc(m.place||m.body.slice(0,56)),()=>{m.id=g.id;m.fixed=true;m.manual=true;save();edit(n+1)})).join('')+btn('Cancel',()=>{d=previous;intro()})+'</div>','choose');return}
 Object.assign(d.stops[i],{id:g.id,fixed:true,manual:true,body:g.example});save();edit(i+1)
}
function play(easy=false){
 const g=current(),checkpoint=route.n;
 let time=0,freeze=0,over=false,paused=false,pressed=null,lastPoint=null,bonus=0,fingers=[],handler,painted=false;
 function status(s){let el=$('hud');if(el&&el.textContent!==str(s)&&!over)el.textContent=str(s)}
 function win(){if(over)return;over=true;musicPaused=true;syncScore();fx(300,166);fx(192,220,aqua);fx(418,220,'#ff7884');tune([72,76,79,84],.115);$('hud').textContent='You did it! Your lantern is ready.'}
 function draw(t,dt){
 const step=paused||over?0:dt;
 if(!paused&&!over)time+=step;
 stage(g.id,instant?0:time);
 rect(0,0,600,360,grad(0,360,'#39143316','#29113032','#1c10312e'));
 c.save();if(!over){handler.draw(time,step);painted=true}else{

 stardust(300,159,t,55,186,133);lamp(300,166-88*smooth(freeze),1.85+min(1,freeze));pilot(211,271,2.25,'cheer');pet(382,268,1.85,-1);freeze+=dt}
 c.restore();
 for(let h of fingers){h.t+=dt;let z=cap(h.t/.35);c.save();c.globalAlpha=1-z;c.lineWidth=3;c.strokeStyle='#fffad9';c.beginPath();c.arc(h.x,h.y,9+32*z,0,2*PI);c.stroke();c.restore()}fingers=fingers.filter(h=>h.t<.35);
 if(paused&&!over){rect(218,145,164,70,'#592544',12);rect(221,148,158,62,paper,11);text('Paused',300,180,28,'#73243d')}
 }
 // Hide pause for untimed puzzles and other turn-based boards.
 const timed=g.timed??!(g.group===2||[2,5,12,13,18,25,26,30,55,56,60,61,63,64,65,66,67,79,81,86,87,88,90,91,93,94,99,100,102,104,105].includes(g.id))
 const pauseGame=()=>{
  if(over||!timed)return
  if(!paused&&pressed!==null)release()
  paused=!paused;musicPaused=paused;syncScore()
  $('pause').textContent=paused?'Resume':'Pause'
 }
 onBackground=()=>{if(timed&&!paused&&!over)pauseGame()}
 shell(titlebar(g.title,route.solo?groups[g.group]:'Stop '+(checkpoint+1)+' of 3',checkpoint,'playing')+'<div id="lf-hud" class="hud" aria-live="polite">Ready when you are</div>'+closeup(stamp(g,'How to play')+'<p id="lf-goal">'+esc(g.goal)+(g.id===51?' You can also press A S D F.':'')+'</p>',
 '<div class="mini">'+(timed?btn('Pause',pauseGame,'','id="lf-pause"'):'')+btn('Reset',()=>play(easy))+'</div>'+(route.solo?'':btn('Story only',()=>winScene(true),'bare'))),'flight',draw,g.title+' · '+g.goal);
 const voice=g.look?.kind==='music'&&g.look.key!=='piano'?g.look.key:''
 handler=g.build(gameAPI({tone:voice?(n,d=.4,t)=>tone(n,d,t,voice):tone,fx,win,say:status,easy}));
 update=()=>{if(over&&freeze>.71)winScene(false)};
 cv.style.touchAction='none';cv.style.cursor='crosshair';cv.style.userSelect='none';
 function pos(e){let r=cv.getBoundingClientRect();return [cap(600*(e.clientX-r.left)/r.width,0,599.99),cap(360*(e.clientY-r.top)/r.height,0,359.99)]}
 function touch(x,y){if(!painted||over)return;if(paused){pauseGame();return}fingers.push({x,y,t:0});handler.tap?.(x,y)}
 function release(e){if(pressed===null||e&&e.pointerId!==pressed)return;pressed=null;if(!over&&lastPoint)handler.up?.(...(e?.type==='pointerup'?pos(e):lastPoint))}
 cv.onpointerdown=e=>{if(pressed!==null||e.button>0)return;e.preventDefault();wake();if(paused){pauseGame();return}if(!painted||over)return;pressed=e.pointerId;try{cv.setPointerCapture(pressed)}catch{}lastPoint=pos(e);touch(...lastPoint)};
 cv.onpointermove=e=>{if(e.pointerId===pressed&&!over&&!paused){lastPoint=pos(e);handler.move?.(...lastPoint)}};
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=release;
 onKey=e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
 let j='asdf'.indexOf(e.key.toLowerCase());
 if(g.id===51&&j>=0){wake();touch(144+j*104,270);e.preventDefault()}else if(e.key==='Escape'&&timed)pauseGame()};
}
document.addEventListener('keydown',e=>{if(onKey)onKey(e)});
document.addEventListener('visibilitychange',()=>{last=0;syncScore();if(document.hidden)onBackground?.()});
function winScene(skip){
 let m=d.stops[route.n],g=current(),n=route.n+1;route.passes[n-1]=skip;
 const cue=route.solo?'':'<p class="arrival-cue">'+(n<3?'Next · Stop '+(n+1)+' of 3 · '+esc(stopName(n)):'All three lanterns lit · Home to '+esc(places[d.place]))+'</p>'
 let action=route.solo?btn('Play again',intro)+(route.use?btn('Use game',route.use,'hot'):btn('Browse games',()=>site?site.go('games'):shelf(),'hot')):btn('Replay',intro)+btn(n<3?'Take off again':'Fly home',n<3?()=>launch(n):arrive,'hot');
 shell(titlebar(m.place||g.title,route.solo?'Game preview':'Stop '+n+' of 3 · Lantern lit',n,'memory')+closeup('<p class="gold">'+esc(skip?'We carried this light together.':g.ending)+'</p><article class="letter stack tight" style="margin:5px 0"><div class="row">'+token(g)+(g.kept?token({id:g.kept.id,look:g.kept}):'')+'<span class="label">'+esc(route.solo?'Example memory':'A memory from '+d.from)+'</span></div>'+illustrated(m,n-1,'<p class="writing">'+esc(m.body)+'</p>')+'</article>'+cue,action),'flight',t=>vignette(g,t,true),'A lantern lights up above your memory');
 tune([55,62,67,71,74,76+route.n],.14)
}
function arrive(){
 let msg=['Three lanterns. One last descent.','Someone left the porch light on.','Look who’s waiting for you.','You made it, '+d.to+'.'];
 shell(titlebar(places[d.place],'3 of 3 · The last mile',3,'arrival')+closeup('<p id="lf-caption" class="writing">'+esc(msg[0])+'</p>'+starStrip(),btn('Replay landing',arrive,'bare')+btn('Open the letter',readLetter,'hot')),'flight',t=>landing(t), 'The balloon descends, the lights return, and two friends reunite');
 tune([48,55,60,64,67,72],.32);let beat=0,capN=-1;
 update=t=>{let i=instant?3:t<5.6?0:t<9.4?1:t<14.8?2:3;
 if(i!==capN){capN=i;$('caption').textContent=msg[i]}
 if(!scoreLive&&!muted&&!document.hidden&&!instant&&t>4.8+beat*.9&&beat<15){tone([60,64,67,72,74,69,65,60,62,67,71,74,72,67,60][beat++],1);if(beat%4===1)tone(48+beat%8,1.8)}}
}
function readLetter(){
 let farewell=btn('Watch the landing',arrive)+(site?btn('Make a gift',()=>site.go('create'),'selected'):'')+btn('Fly again',()=>start(d,route.back),'hot');
 shell(titlebar('For '+d.to,'Home at last',3,'letterview')+closeup('<article class="letter stack"><div class="row spread"><span style="color:#ba4845">♥</span><span class="label">'+esc(places[d.place])+'</span></div>'+illustrated(d,3,'<p class="writing">'+esc(d.note)+'</p>')+'<h3>'+esc(d.from)+'</h3>'+starStrip()+(d.joke?'<span class="muted">P.S. '+esc(d.joke)+' made it home too.</span>':'')+'</article><div class="stack tight">'+d.stops.map((m,i)=>'<details class="paper" style="color:#262342"><summary style="cursor:pointer">'+token(storyGame(m),true)+' '+esc(m.place||storyGame(m).title)+'</summary>'+illustrated(m,i,'<p class="writing" style="padding-top:10px">'+esc(m.body)+'</p>')+'</details>').join('')+'</div>',farewell),'flight',t=>landing(t,true),'Fireworks above your destination');
 tune([60,62,64,67,72,71,67,60],.28)
}
async function exportFile(value){
 const target=$('export')||document.createElement('span');
 const artwork={};
 if(typeof FileReader!=='undefined'&&typeof fetch!=='undefined'){
  target.textContent='Packing the scenery for your flight…';
  const ids=value?new Set([value.place,26,27,65,...value.stops.map(m=>venues[m.id])]):plateNames.map((_,i)=>i);
  try{
   await Promise.all(Array.from(ids,async i=>{
    if(packed?.[i]){artwork[i]=packed[i];return}
    const response=await fetch(pathFor(i));
    if(!response.ok)throw Error('Missing art');
    const file=await response.blob();
    if(!file.type.startsWith('image/'))throw Error('Missing art');
    artwork[i]=await new Promise((res,rej)=>{const rd=new FileReader();rd.onload=()=>res(rd.result);rd.onerror=rej;rd.readAsDataURL(file)})
   }));
  }catch{target.textContent='The scenery couldn’t download. Check your connection and try again.';return}
 }
 const data=JSON.stringify(value).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
 const src='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Lantern Flight</title><body style="margin:0;background:#f7bc91"><div id="lantern"></div><scr'+'ipt>('+lantern.toString()+')('+data+',null,'+JSON.stringify(artwork)+')</scr'+'ipt>';
 try{const a=document.createElement('a');const uri=URL.createObjectURL(new Blob([src],{type:'text/html;charset=utf-8'}));a.href=uri;a.download=value?'Your-Lantern-Flight.html':'PlayYourStory-Studio.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(uri),5000);
 target.textContent='Open the downloaded HTML file in a browser to play offline.'}catch{target.textContent='Download failed. Please use the gift link instead.'}
}
// Host adapters never run for downloaded gifts or the dedicated recipient page.
function storefront(){
 // The shop keeps native lettering and controls. Print the large illustrations
 // on the same fine grid as the world paintings, once per source image.
 if(typeof document.createElement==='function'&&document.head?.appendChild){
  const style=document.createElement('style')
  style.textContent=`
  .holiday picture img,.place img,.still img,canvas[data-cover],.pilotLetter canvas{image-rendering:pixelated}
  .holiday picture img,.place img,.still img,.sampleCard img,canvas[data-cover]{
   mask-image:conic-gradient(from 90deg,#000 25%,#000e 25% 50%,#000 50% 75%,#000e 75%);mask-size:3px 3px
  }
  .holiday picture img{mask-image:conic-gradient(from 90deg,#000 25%,#000000f0 25% 50%,#000 50% 75%,#000000f0 75%)}
  body header,body footer,#app .faq details,#app .gamebox,#app .btn,#lantern .paper,#lantern button{
   background-image:repeating-conic-gradient(#7a34370b 0 25%,#fff9da0b 0 50%);
   background-size:4px 4px
  }`
  document.head.appendChild(style)
 }
 plate(0);
 function clear(){
  turn++;thumbs=[];particles=[];update=painting=onKey=onBackground=cv=c=route=null;handlers={};d=draft;
  root.replaceChildren();root.hidden=true;
  stopScore();scoreAt=0;if(master){master.disconnect();master=null}
 }
 function reset(){
  draft=d=blank();saved=false;
  try{for(let key of [storeKey,'pysDraft','longway'])localStorage.removeItem(key)}catch{}
 }
 function named(s,max){return typeof s==='string'?s.slice(0,max):''}
 // Versions through 8 used different game and world IDs. Match stories again, never reinterpret those IDs.
 function migrate(){
  try{
   if(localStorage.getItem(storeKey))return;
   const o=JSON.parse(localStorage.getItem('pysDraft')||localStorage.getItem('longway'));
   if(!Array.isArray(o?.stories)||o.stories.length!==3)return;
   const n=blank();n.to=named(o.to,36);n.from=named(o.from,36);
   n.note=named(o.note,4900);if(n.note&&o.sign)n.note+='\n\n'+named(o.sign,35);
   n.place=[1,2,3,0][o.world]??0;n.suit=[0,2,1,3][o.suit]??0;n.pet=[0,1,2,3][o.pet]??0;
   n.tone=[0,1,2,3,4][o.tone]??0;n.joke=named(o.joke,38);n.item=[1,2,3,4,5,6][o.item]??0;
   n.stops.forEach((m,i)=>{m.body=named(o.stories[i],1100);m.place=named(o.titles?.[i],48);if(m.body)m.id=rank(m,i,n.stops).choice});
   draft=d=n;save()
  }catch{}
 }
 migrate();
 return {
  games,groups,places,rank,cover,previews,wake,clear,reset,edit,sample,exportFile,
  gifts(){
   shell('<section class="pad stack"><h2>My gifts</h2><div id="lf-sharing" class="paper stack"></div><p id="lf-export" role="status"></p></section>','orders');
   return $('sharing')
  },
  cameo(node,gift,mail=false){
   let old=c,prev=d;d=gift||draft
   if(!node.dataset.inkSize)node.dataset.inkSize=node.width+','+node.height
   const [w,h]=node.dataset.inkSize.split(',').map(Number)
   node.width=w*3;node.height=h*3;node.style.imageRendering='auto'
   c=node.getContext('2d');c.setTransform(3,0,0,3,0,0);c.imageSmoothingEnabled=false;
   if(mail){pilot(116,118,2.02,'throw');swoop(184,69,.91,true)}else{pilot(135,92,1.58,'cheer');pet(196,92,1.58,-1)}
   d=prev;c=old
  },
  decorate(node,id){charmCanvas(node,badgeSymbol(id))},
  browse(){shelf()},
  featured(i){if(games[i])trial(games[i],home)},
  use(i){if(games[i]){trial(games[i],home);takeGame(games[i])}},
  play(gift,back=home){start(gift||sample(),back)},
  choose(place){draft.place=place;save();site.go('create')},
  hasDraft(){return !!(draft.from||draft.to||draft.note||draft.photo||draft.stops.some(s=>s.body.trim()||s.photo))},
  adopt(gift){
   if(this.hasDraft()&&!confirm('Use this story in place of the current draft? Your names will stay.'))return;
   draft=d={...gift,to:draft.to,from:draft.from,stops:gift.stops.map(m=>({...m}))};
   for(const owner of [...draft.stops,draft])delete owner.demoPrint
   save();site.go('create')
  }
 }
}

if(payload){
 d=payload;warmScenes(d);route={n:0,solo:false,passes:[],back:null};
 shell('<div class="delivery hero">'+canvas()+'<section class="copy"><div class="label">A special delivery from '+esc(d.from)+'</div><h1>For <em>'+esc(d.to)+'</em></h1><p>Three stops. A little pilot. Someone is waiting for you.</p>'+btn('Open my gift',()=>start(d,null),'hot')+'</section></div>','gift',t=>{if(instant)t=0
  backdrop(d.place,t,.5,1);weather(d.place,t,.72)
  const {x,y,w,h}=view
  const scale=narrow?min(.72,h*.278/239):.68
  balloon(x+w*(narrow?.52:.706)+sin(t*.65)*8,y+h*(narrow?.391:.63)+sin(t*1.8)*4,scale,true)
  if(!narrow)bunting(t)})
}else if(!site)home()
requestAnimationFrame(frameLoop)
if(site) return storefront()
}
