// Self-contained because the same function travels in downloaded gifts.
function lantern(payload,site){
'use strict';
const games=[], groups=['Sports','Journeys','Puzzles','Night stage','Workshop','Wildflowers','Together'];
let family=0;
function add(d){games.push({...d,id:games.length,group:family})}

;family=0;
;(()=>{
const sports=[
["Last light hoops","🏀","basketball hoops hoop court dunk ball shoot",
"All the lights at the park had gone out except the one over the far hoop. You moved your bike underneath it so I could see my shoes. I still hear you shouting when that last shot went in.",
"One floodlight stayed on for our last three shots.","The ball rattled home just as the light went out.","Tap when the dotted shot lands in the hoop. Sink three, including a moving basket."],
["The ninth inning","⚾","baseball bat softball pitch home run stadium",
"The stadium ran out of paper trays, so we took turns holding the fries in your upside-down cap. I missed the home run because I was picking a grain of salt off your eyebrow.",
"The park needs three big hits before the fireworks.","Three baseballs are sailing over the fence.","Tap to swing as the ball crosses the gold stripe. Hit three pitches."],
["Lighthouse links","⛳","golf mini putt lighthouse windmill",
"At the miniature golf place by the pier, you spent six shots getting past a tiny lighthouse. Then you wrote a two on my scorecard because it was my birthday. I’ve kept that little green pencil.",
"The tide is on its way up the putting green.","Two flags are fluttering above the tide.","Tap to putt toward a spot. Distance sets power. Bank off the rails and clear two holes."],
["Penalty night","⚽","soccer football keeper penalty goal match team",
"On that muddy field behind school, my first penalty hit the post. You tied our jackets together for a wider goal. I still think about you making the game fit me when I wanted to quit.",
"We have the whole field until dinner.","Three lucky goals, and the jackets are dry.","Tap inside the net away from the diving keeper. After the first goal, aim for the gold zone."],
["After-school rally","🎾","tennis ping pong squash racket badminton doubles",
"We had ten minutes of court time left when you suggested counting all the shots we kept alive together. I forgot what the score had been before that. I remember we got to thirty-seven.",
"One more rally before the bell.","That last return deserved a high five.","Tap to serve. Slide your finger to move the pilot and return five balls. Misses keep your score."],
["Friday spares","🎳","bowling pins strike alley spare arcade",
"At the bowling alley near your old apartment, our shoes arrived in exactly the same size. You wrote LEFT and OTHER LEFT on our hands in pink marker. We laughed every time we looked down.",
"The alley saved one lane for us.","Even the stubborn corner pin went down.","Tap near the bottom to line up. Tap up the lane to roll. Clear both racks, with unlimited spares."],
["Pinewood range","🏹","archery bow arrow target forest camp",
"I wore your flannel at the camp archery range because the morning air was freezing. Every time I lifted the bow the sleeves fell over my hands, so you rolled them up and tucked two clovers into the cuffs.",
"Three paper suns are hanging in the pines.","Each sun has a new pinhole for the light.","Tap to lock the moving vertical line, then tap to lock the horizontal one. Hit three targets."],
["Brush the ice","🥌","curling sweep ice winter rink snow",
"We arrived at the rink with brand new gloves and no idea how to curl. You gave the stone my nickname and yelled encouragement the whole way down the ice. I wore those gloves until both thumbs had holes.",
"Two stones have to make it across the frozen lake.","Both stones are resting on the painted rings.","Tap to launch. Tap again to sweep and extend the dotted stop marker into the rings. Land two stones."],
["Ribbon run","🏃","running track marathon race hurdles sprint",
"At the last bend of my first race I saw a strip of blue ribbon tied around your wrist, just like the one around mine. You ran beside the fence the whole way to the finish, coat flapping behind you.",
"The ribbon is waiting at the finish line.","Two blue ribbons crossed the line together.","Tap to run. Tap again to jump over each hurdle. Clear five. A stumble sends another hurdle your way."],
["Snow ribbon","🎿","ski snowboarding winter mountain downhill slalom",
"On the little slope behind the lodge, my skis drew two wobbly lines in the fresh snow. You went back up and traced them all the way down again, even the part where I almost went through a bush.",
"The flags mark a new trail down the mountain.","Our tracks run side by side to the lodge.","Touch to start. Slide left or right to steer down the slope. Pass between six pairs of flags."],
["Bikes at dawn","🚲","cycling bikes bicycle ride hill trail spin",
"We coasted down Maple Street before the bakery was open. Your bell rang every time the front tire hit a crack. You rode the rough strip on purpose for a whole block just to make me laugh.",
"Breakfast is just over the hill.","The bakery door opens as we coast in.","Alternate the two pedals to ride 300 metres. Tap faster on hills and coast on the way down."],
["Foil club","🤺","fencing sword foil spar duel",
"Before our first fencing lesson, you practiced bowing in the reflection of the vending machine. You bowed again when the machine finally dropped my stuck bag of chips. I was still laughing when they called us in.",
"The coach wants five clean parries and replies.","Both masks come off for a bow.","Tap High or Low to match the raised foil. Then tap Return before the ring empties. Win five points."],
["Chalk hands","🧗","climbing boulder rock gym mountain hike",
"At the climbing gym I froze halfway up the yellow route. You sat on the mat talking about our grocery list until I felt brave enough to move. We bought three kinds of cereal on the way home.",
"The lookout is just a few good holds away.","Our chalky handprints are together at the top.","Tap a hold in reach. Orange costs two grips, blue costs one. Green restores you. Climb both walls."],
["Pocket star","🎱","pool billiards snooker cue table",
"That hotel had a pool table with one missing ball. We made up rules involving a peppermint from the front desk, and you argued very seriously that eating it should count as a foul. I kept the wrapper.",
"Two striped balls are a long way from their pockets.","The last stripe rolled into the dark.","Tap to aim the white ball. Hit a stripe into either glowing pocket. Sink both."],
["Windmill flips","🤸","gymnastics trampoline tumble flip aerial",
"We took turns trying flips on the old trampoline until the porch light came on. You counted my first lopsided landing as a perfect ten because I had managed to keep my glasses on.",
"The judges are looking for three clean landings.","Three perfect landings and a very formal bow.","Tap to jump. Hold in the air to rotate once. Release upright before landing. Stick three flips."],
["Keep it up","🏐","volleyball beach sand juggling keep ups",
"On the empty beach in October we promised to keep the ball in the air until the sun disappeared. We dropped it a dozen times, and every single time you said the sun was still there so it didn’t count.",
"Keep the ball above the sand until sundown.","The sun finally slipped under the waves.","Tap the falling ball to volley it. A lower tap gives more lift. Bounce it seven times in total."],
["Tug at the fair","🪢","tug of war carnival rope sports day team fair",
"The teacher handed us the far end of the rope because we were the shortest kids there. We slipped into the grass together. You pulled a daisy from my hair and pinned it to my shirt like a medal.",
"Our team has one last pull at the county fair.","The ribbon crosses our line to a thunder of boots.","Hold to pull the ribbon left of the gold post. Rest before the blue stamina bar runs out."]
]
sports.forEach(([title,icon,tags,example,story,ending,goal],i)=>add({title,icon,tags,example,story,ending,goal,build(g){
let flash=0,toast="",trail=[]
const glow=(X,T,b,k=A)=>{trail.unshift([X,T]);if(trail.length>10)trail.pop();trail.forEach(([j,m],i)=>d(j,m,max(1,b-b*i/10),k+"85"))},
stands=(Yc,left=0,right=600)=>{
r(left,Yc,right-left,24,"#252048be")
for(let j=left+9;j<right-5;j+=17){let y=Yc+12+4*sin(j+t*6)
r(j-5,y,10,8,[R,A,Y,B][j%4],2);d(j,y-4,4,[W,"#edb788","#a36148"][j%3])}
},
{rect:r,dot:d,line:l,text:w,pilot:p,fx:f,tone:h,say:s,win,easy:E}=g,
{sin,cos,PI,abs,min,max,hypot:H}=Math,I="#22203e",W="#fff8e5",Y="#ffd45c",A="#5be8ce",R="#ff6079",B="#5b8cff",
clip=(v,a,b)=>max(a,min(v,b)),near=(x,y,a,b)=>H(x-a,y-b),L=(x,y,a,b,k=W)=>l(x,y,a,b,k,4),
bar=(x,y,a,b,k)=>{r(x-a/2,y-b/2,a,b,I,14);r(x-a/2+4,y-b/2+4,a-8,b-8,k,11)},
tag=(msg,x=300,y=32,b=210)=>{r(x-b/2,y-20,b,40,I,13);w(msg,x,y,22,W)},
floor=(color,top=280)=>{r(0,top,600,360-top,color);L(0,top,600,top);for(let j=0;j<10;j++)r(j*66,top+8,49,4,"#ffffff55")},
rings=(x,y,b)=>[I,W,R,W,Y].forEach((a,j)=>d(x,y,b*(1-j*.2),a)),
ball=(x,y,b=15,k=Y)=>{d(x,y,b+2,I);d(x,y,b,k);d(x-b*.35,y-b*.4,b*.28,"#ffffffad")},
good=(x,y,N)=>{f(x,y,Y);h(69+ ++n);toast=n+" / "+N;flash=.85;s(n+" / "+N+"   •   Nicely done!");if(n>=N&&!done){done=1;win()}},
miss=msg=>{s(msg);h(47);err++}
let t=0,n=0,u=0,x=0,y=0,v=0,a=0,b=0,z=0,q=0,err=0,done=0,F=()=>{},tap=()=>{},up=()=>{},move=()=>{}
switch(i){
case 0:{
let aim=()=>388+101*sin(t*(1.6+.2*n)),rim=()=>[424,333,395+45*sin(t)][n]||410
tap=()=>{if(!u){x=aim();a=rim();u=.01;h(56)}}
F=D=>{
stands(227);r(0,251,600,29,"#423558")
floor("#ac5e49");for(let j=1;j<16;j++)l(276+(j-8)*44,281,296+(j-8)*54,360,"#69372b",2)
r(230,281,303,52,"#ff8664a6");L(230,281,230,333);L(230,333,533,333)
for(let j=0;j<14;j++){let U=j*PI/14,V=(j+1)*PI/14;l(230-63*sin(U),307+26*cos(U),230-63*sin(V),307+26*cos(V),W,3)}
L(25,340,585,340);L(200,280,160,340)
let X=u?a:rim(),k=E?45:min(44,32-4*n+3*err),P=u?x:aim(),ok=abs(X-P)<k
r(X+39,69,9,211,I);r(X+33,68,14,77,W)
r(X+38,220,28,60,R,4);r(X+33,84,14,40,R)
L(X-24,167,X+24,167);L(X-26,152,X+26,152)
for(let j=-3;j<=3;j++)L(X+11*j,137,X+6*j,178)
r(X-40,130,80,8,R,3)
let path=v=>[108+(P-108)*v,219-85*v-514*v*(1-v)]
for(let j=0;j<17;j++){d(...path(j/16),5,I);d(...path(j/16),3,ok?A:W)}
if(!u&&ok)tag("Shoot!",96,71,134)
p(77,280-(u?20*sin(u*PI):0),1.6,u?"throw":"idle")
if(u>.9&&ok)for(let j=-2;j<=2;j++)L(X+14*j,139,X+9*j,178+14*sin((u-.9)*PI*4),W)
let [Xb,Yb]=path(u)
if(u)glow(Xb,Yb,10,Y);else{trail.length=0;Yb+=45*abs(sin(t*5))}
ball(Xb,Yb,16,"#ff8838");l(Xb-15,Yb,Xb+15,Yb,I,2);l(Xb,Yb-15,Xb,Yb+15,I,2)
if(u&&(u+=D)>1.15){u=0;ok?good(X,152,3):miss(x<X?"Short • aim farther":"Long • try less power")}
};break}
case 1:{
let hit=0
tap=()=>{if(hit)return
if(!u){u=.01;h(53);s("Swing in the gold stripe");return}
if(abs(x-155)<(E?95:min(111,60+err*4))){hit=.01;f(x,y,Y);h(73)}
else {miss("Try again • tap to pitch");u=0}}
F=D=>{
stands(173,240,487);floor("#2c906d",228)
r(0,265,600,95,"#a5693f")
L(154,261,19,330);L(154,261,571,303);r(119,261,73,17,W,4)
if(u)glow(x,y,8,hit?Y:W);else trail.length=0
r(88,96,134,165,"#f7d45955",14);r(88,251,134,10,Y)
p(74,261,1.8,u?"throw":"idle");p(538,224,1.1,"throw",-1)
l(97,204,hit?174:75,hit?162:105,Y,12)
if(!hit){if(u)u+=D*(.53+n*.072);x=515-360*u;y=177+22*u-65*sin(PI*u)}
ball(x,y,14,W);d(x+5,y,4,R)
if(hit){hit+=D;x+=D*520;y-=D*235;if(x>610){good(480,60,3);u=hit=0}}
else if(u>1.21){miss("Next pitch • tap to start");u=0}
if(!u)tag("Tap to pitch");else if(!hit&&abs(x-155)<(E?86:60+err*4))tag("Swing!")
};break}
case 2:{
x=113;y=265
tap=(X,Y)=>{if(!u){a=X-x;b=Y-y;u=1;h(60)}}
F=D=>{
let X=485,Y=n?272:94,Aa=n?136:188
bar(300,185,565,321,"#36815a");r(256,Aa,94,115,I,10);r(264,Aa+7,78,102,"#245749",10)
for(let j=0;j<4;j++){let X=272+j%2*62,T=Aa+45+37*(j>>1);d(X,T,13,"#41975d");d(X-3,T-5,7,A)}
let top=Aa+25
r(285,top,36,79,W,6);r(285,top+25,36,17,R);r(285,top+59,36,17,R)
r(276,top-6,53,13,R,5);r(285,top-25,36,20,I,4);r(290,top-21,26,11,Y,3)
l(303,top-15,303+113*sin(t*1.88),top-15+46*cos(t*1.88),"#fff6b56e",11)
d(X,Y,24,I);L(X,Y,X,Y-51);r(X,Y-59,34,23,R)
p(61,255,1.2,u?"throw":"idle")
if(u){glow(x,y,8,W)
let j=x,k=y
x+=a*D*4;y+=b*D*4
if(x<37||x>563||x>244&&x<362&&k>Aa-12&&k<Aa+127){x=j;a=-a}
if(y<46||y>324||x>244&&x<362&&y>Aa-12&&y<Aa+127){y=k;b=-b}
a*=1-4*D;b*=1-4*D
if(H(a,b)<1)u=0
if(near(x,y,X,Y)<(E?40:27)){good(X,Y,2);u=0;x=110;y=80}}
ball(x,y,11,W)
};break}
case 3:{
tap=(X,Y)=>{if(!u&&X>=70&&X<=530&&Y<=200&&Y>=32){x=X;y=Y;u=.01;h(55)}else if(!u)s("Tap inside the white frame")}
F=D=>{
stands(122,0,600);floor("#337552",183);r(2,182,600,37,"#335f49");L(68,208,538,208);L(68,208,12,342);L(538,208,589,342);r(60,22,480,184,"#172344aa");if(!u)tag(n?"Aim for gold":"Tap the net",300,250,176)
for(let j=80;j<530;j+=25)r(j,30,2,171,"#fff5")
for(let j=50;j<200;j+=24)r(70,j,461,2,"#fff5")
r(60,22,480,10,W);[60,530].forEach(X=>r(X,32,10,174,W))
let X=300+164*sin(t*1.85),T=n===1?420:180
if(n){r(T-73,32,146,167,"#ffd45c88");L(T-73,33,T-73,197,Y);L(T+73,33,T+73,197,Y)}
p(X,189,2,"jump");L(X-60,126,X+60,126,Y)
p(265,322,1.4,u?"throw":"idle")
let J=300+(x-300)*u,K=298+(y-298)*u;if(u)glow(J,K,12,W);else trail.length=0;ball(J,K,20-7*u,W);d(J,K,6,I)
if(u&&(u+=2.5*D)>=1){
u=0
if(n&&abs(x-T)>73)miss("Aim in the gold zone")
else if(abs(x-X)<(E?44:70))miss("Saved! Try the other side")
else good(x,y,3)}
};break}
case 4:{
x=300;y=240;a=160;b=-235;q=300
tap=move=X=>{q=clip(X,48,552);u=1}
F=D=>{
bar(300,168,572,327,"#287d75");r(24,30,552,268,"#225e82");for(let j of [73,527])L(j,34,j,292);for(let j=30;j<=570;j+=16)L(j,146,j,169);L(300,10,300,323);L(18,157,582,157)
p(q,336,1.07,"run");p(x,56,.92,"throw")
let k=E?115:85
r(x-52,48,104,13,R,6);r(q-k,274,k*2,17,Y,9)
if(u){x+=a*D;y+=b*D
if(x>565||x<35){a=-a;x=clip(x,35,565)}
if(y<=68){y=68;b=205+n*22;h(58)}
if(y>=259&&b>0&&abs(x-q)<k+12){b=-260;y=259;a=clip((x-q)*3,-210,210);good(x,y,5)}
if(y>345){miss("Tap to serve again");x=q;y=232;b=-237;u=0}}
else tag("Tap to serve",300,124)
glow(x,y,8,A);ball(x,y,13,A)
};break}
case 5:{
let pins=[],reset=()=>{pins=[];for(let j=0;j<3+n;j++)for(let i=0;i<=j;i++)pins.push([300+(i-j/2)*68,174-j*42])}
reset();x=300;y=284
tap=(X,Y)=>{if(!u){if(Y>=226)x=clip(X,130,470);else{a=(X-x)/(284-Y);u=1;h(54)}}}
F=D=>{
bar(300,180,398,360,"#c07c54");p(60,327,1.5,u?"throw":"idle")
for(let i=120;i<490;i+=40)r(i,8,3,340,"#ffffff29")
L(115,226,485,226);if(!u){tag("Line up",300,329);for(let j=205;j>48;j-=15)d(x,j,4,"#ffffffaa")}
ball(x,y,22,B);d(x+8,y+5,4,I);d(x-8,y+5,4,I);d(x,y-8,4,I)
if(u){x+=D*301*a;y-=D*301}
pins=pins.filter(([X,Y])=>{
r(X-12,Y-27,24,41,W,11);r(X-11,Y-16,22,7,R)
if(u&&near(x,y,X,Y)<(E?58:40)){f(X,Y,W);h(72);return false}
return true})
if(y<-20||x<94||x>506){u=0;x=300;y=284;if(!pins.length){good(300,66,2);reset()}else s(pins.length+" pins left • roll again")}
};break}
case 6:{
let X=365,Yc=175,wait=0
tap=()=>{
if(wait)return
if(!u){u=1;h(61);s("Now lock the horizontal line")}
else{wait=.55;u=2;h(68)}}
F=D=>{
let radius=(E?96:80)-10*n+min(err*4,17)
bar(X,Yc,12,320,I);rings(X,Yc,radius+22)
L(107,213,133,242,Y);L(133,242,101,289,Y);l(107,213,101,289,W,2)
p(68,296,1.6,u?"throw":"idle")
if(!u)x=X+159*sin(t*(1.6+.15*n))
if(u<2)y=Yc+135*cos(t*2.14)
L(x,25,x,328,u?A:W);if(u)L(133,y,580,y,W)
if(wait){let k=min(1,(.55-wait)*4),J=112+(x-112)*k,K=238+(y-238)*k-41*sin(k*PI)
l(J-81,K+46,J,K,I,7);l(J-81,K+46,J-66,K+38,R,11)
if((wait-=D)<=0){
if(near(x,y,X,Yc)<radius){good(x,y,3);X=340+45*sin(n*4);Yc=173+51*cos(n*3)}
else miss("Aim inside the rings")
wait=u=0}}
else tag(u?"Lock height":"Lock across",117,40)
};break}
case 7:{
let dest=422,tick=0
tap=()=>{
if(!u){u=1;v=162;x=95;s("Sweep to reach the rings")}
else{v+=25;tick=.25;f(x+26,212,A)}
h(64)}
x=95
F=D=>{
stands(109);floor("#aad5eb",138)
rings(dest,227,E?72:61)
r(0,224,600,4,"#fff7")
if(u){
x+=v*D;v=max(0,v-64*D)
if(!v||x>614){
if(abs(x-dest)<(E?69:57)){good(dest,228,2);dest=495}
else miss(x<dest?"Sweep more":"Too far • sweep less")
u=0;x=95}}
q=u?x+v*v/128:300
for(let j=x;j<min(588,q);j+=15)d(j,227,3,I)
d(min(q,583),226,12,I);d(min(q,583),226,7,abs(q-dest)<57?A:Y)
tick=max(0,tick-D)
p(min(570,x+37),196,1.4,tick?"throw":"run",-1)
l(x+42,157,x+35+13*sin(tick*30),224,I,6)
r(x+18+13*sin(tick*30),218,33,10,B,4)
ball(x,227,18,R);r(x-9,203,19,9,I,4)
tag(!u?"Launch":q>dest+57?"Too far":q<dest-57?"Sweep":"Let it slide",300,70)
};break}
case 8:{
x=503
let race=0
tap=()=>{if(!race){race=1;h(57)}else if(!u){u=.001;h(63)}}
F=D=>{
stands(204);floor("#cf5e4d",252);L(0,314,600,314)
for(let i=0;i<7;i++)r((i*100+x)%700-80,278,48,5,W)
if(race)x-=D*(E?166:212+15*n);else tag("Tap to run")
if(u)u=min(1,u+D/1.14)
y=256-124*sin(PI*u)
if(u>=1)u=0
r(x-6,199,12,58,I);r(x-24,197,48,14,W);r(x-6,197,12,14,R)
if(x<120&&x>57&&y>203&&!a){a=1;f(x,212,R);miss("Stumble • try a little earlier")}
p(89,y,1.61,u?"jump":"run");d(88,259,5,I)
if(x<43){if(!a)good(93,178,5);a=0;x=560-47*(n%3)}
if(x>142&&x<(E?221:250)&&!u)tag("Jump!",120,126,116)
};break}
case 9:{
x=300;y=75;a=300;q=300
tap=move=X=>{q=clip(X,45,555);u=1}
F=D=>{
r(0,0,600,360,"#e8f7ff98")
for(let j=0;j<6;j++){let Q=(j*57+t*131)%390
for(let X of [18,574]){r(X,Q-27,8,26,"#705141");d(X+3,Q-27,17,"#1a7165");d(X+3,Q-41,14,"#359561");d(X+3,Q-49,10,W)}}

x+=clip(q-x,-680*D,680*D)
let k=E?126:93
if(u)y+=D*(122+n*12);else tag("Touch to ski",300,141,178)
for(let j of [-1,1]){
let X=a+j*k
L(X,y,X,y-65,I);r(X,y-67,29,24,R,4)
l(x+j*14,246,x+j*14-(q-x)*.066,318,B,7)
for(let i=0;i<6;i++)d(x+j*(20+i*2),237-((t*92+i*13)%86),4,W)}
r(a-k,y-8,2*k,8,"#17ae9766")
p(x,288,1.4,"run",q>=x?1:-1)
if(y>273){
abs(x-a)<k?good(x,259,6):miss("Stay between the posts")
a=[163,425,251,443,183,352][z++%6];y=0}
};break}
case 10:{
a=1
tap=X=>{
if((X<300?1:-1)===a){
a=-a;v=min(76,v+21);h(a>0?58:62);f(300,284,Y)}
else s(a>0?"Left pedal next":"Right pedal next")}
F=D=>{
let slope=cos(x*.036),alt=j=>184-43*sin((x-j*.17)*.036)
v=clip(v-D*(12+12*slope),0,76)
x+=D*v
for(let j=0;j<=600;j+=6){
let Yc=alt(j);r(j,Yc,7,360-Yc,"#37595b");r(j,Yc,6,12,Y)}
for(let j of [153,228]){
let Yc=alt(j)-22;d(j,Yc,25,I);d(j,Yc,19,A);L(j+17*sin(x*.2),Yc+17*cos(x*.2),j,Yc,I);L(j,Yc,188,alt(192)-44,R)}
p(188,alt(188)-32,1.25,v?"run":"idle")
tag(Math.floor(min(x,300))+" m  /  300 m",300,36)
for(let j of [-1,1]){
let X=300-j*123,Yc=303+(j===a?-9:6)
bar(X,Yc,215,75,j===a?Y:"#657398");w(j===1?"Left":"Right",X,Yc,27,j===a?I:W)}
if(x>=300&&!done)good(180,145,1)
};break}
case 11:{
let guards=[0,1,1,0,1,0,0,1],cool=0
tap=X=>{
if(cool>0)return
let side=X<200?0:X>=400?1:2
if(u&&side===2){good(393,153,5);u=0;z++;cool=.67}
else if(!u&&side===guards[z%8]){u=E?3:1.82;s("Return!");f(300,122,Y);h(64)}
else{miss("Watch the blade");u=0;z++}}
F=D=>{
stands(126);floor("#737e99",220);cool=max(0,cool-D)
if(u&&(u-=D)<=0){miss("Try again");u=0;z++}
let low=guards[z%8],X=405+18*sin(t*3)+55*sin(cool*4.5)
p(193+64*sin(cool*4.5),221,2,(u||cool)?"throw":"idle");p(X,221,2,u?"idle":"throw",-1)
L(223+64*sin(cool*4.5),167,cool?419:324,u?119:167)
L(X-34,165,267,u?91:low?203:100,Y)
tag(cool?"Touch!":u?"Return!":low?"Low":"High")
r(200,57,u*66,8,A)
;["High","Return","Low"].forEach((a,j)=>{
let lit=u?j===1:j===low*2
bar(100+j*200,302,177,85,lit?Y:"#46526c");w(a,100+j*200,302,25,lit?I:W)})
};break}
case 12:{
let holds=[[102,303,0],[202,248,1],[94,181,2],[203,112,1],[304,205,0],[312,307,2],[329,73,2],[431,147,1],[439,269,2],[535,57,1],[527,192,0]]
let climb=[[40,354]],jStuck=()=>!holds.some(([X,T,k],j)=>j!==z&&near(x,y,X,T)<152&&k<=a)
x=102;y=303;a=3;climb.push([x,y])
tap=(X,T)=>{
if(u)return
let j=holds.findIndex(([l,h])=>near(X,T,l,h)<53)
if(j<0||j===z)return
let [J,K,k]=holds[j]
if(near(x,y,J,K)>152){s("Just out of reach");return}
if(k>a){s("Use the green rest or start again");return}
a=k?a-k:3;h(70-k*4);u=1;z=j
}
F=D=>{
if(u){let [J,K]=holds[z];x+=clip(J-x,-500*D,500*D);y+=clip(K-y,-500*D,500*D)
if(near(x,y,J,K)<2){u=0;f(x,y,W);climb.push([J,K]);if(z===9){good(x,y,2);holds=holds.map(([X,Y,c],j)=>[600-X,Y,[0,2,1,2,0,1,0,2,1,1,0][j]]);x=498;y=303;a=3;z=0;climb=[[560,354],[x,y]]}}}
for(let j=0;j<climb.length-1;j++)l(...climb[j],...climb[j+1],Y,4)
for(let [X,T,k] of holds){
let ok=near(x,y,X,T)<=152&&k<=a
if(ok)d(X,T,29+sin(t*5)*2,W)
ball(X,T,24,[A,B,"#ff953f"][k])
w(T===57?"⚑":String(k||"+"),X,T,27,I)}
l(...climb[climb.length-1],x,y-10,Y,4);p(x,y+6,1.03,u?"jump":"idle")
tag("Grip  "+a+" / 3",300,25,162)
if(!u&&!done&&jStuck()){climb=climb.slice(0,1);z=0;a=3;u=1;s("Back to base camp")}
};break}
case 13:{
let ox=349,oy=183,vx=0,vy=0,drop=0
x=174;y=290
tap=(X,T)=>{
if(!u){if(near(ox,oy,X,T)<(E?65:42)){X=ox;T=oy}
let m=H(X-x,T-y)||1;a=400*(X-x)/m;b=400*(T-y)/m;u=1;h(55)}}
F=D=>{
bar(300,182,580,325,"#126953")
for(let j of [72,528]){d(j,73,E?45:37,Y);d(j,73,31,I)}
p(x-37,327,1.11,u?"throw":"idle");if(!u)l(x,y,x+(x-ox)*.6,y+(y-oy)*.6,Y,7)
let J=ox-x,K=oy-y,m=H(J,K)||1
if(u)glow(ox,oy,10,R);else trail.length=0
if(!u)for(let j=0;j<9;j++)d(x+J*j/10,y+K*j/10,3,W)
if(!drop){ball(ox,oy,17,R);r(ox-15,oy-4,30,8,W)}
ball(x,y,17,W)
if(!u)return
if(m<38&&!drop&&!vx&&!vy){
let s=(a*J+b*K)/m
if(s>0){vx=J*s/m;vy=K*s/m;a=b=0;h(66)}}
let drag=1-D*1.05
x+=a*D;y+=b*D;ox+=vx*D;oy+=vy*D
a*=drag;b*=drag;vx*=drag;vy*=drag
if(x<43||x>557||y<50||y>318)a=b=0
if(ox<42||ox>558){ox=clip(ox,42,558);vx*=-1}
if(oy<50||oy>318){oy=clip(oy,50,318);vy*=-1}
if([72,528].some(j=>near(ox,oy,j,73)<(E?57:39))){good(ox,oy,2);vx=vy=0;ox=240;oy=179;drop=1}
if(H(a,b,vx,vy)<38){x=n?402:174;y=n?280:290;u=drop=vx=vy=0
if(!n){ox=349;oy=183}else{ox=240;oy=179}}
};break}
case 14:{
tap=()=>{if(!u){u=.001;a=0;h(62)}b=1}
up=()=>b=0
F=D=>{
stands(179);floor("#536c78",329)
r(117,288,24,42,I);r(459,288,24,42,I)
let wave=9*sin(t*13);l(105,282,300,282+wave,A,17);l(300,282+wave,495,282,A,17)
if(u){
u+=D/2.4;if(b)a+=D*.72
if(u>=1){
if(abs(a-1)<(E?.27:.17))good(300,258,3)
else miss(a>1?"Let go sooner":"Hold a little longer")
u=b=0}}
y=267-177*sin(PI*u)
let c=g.c;c.save();c.translate(300,y-33);c.rotate(a*2*PI);p(0,33,1.3,u?"jump":"idle");c.restore()
bar(300,327,374,30,I)
r(124+220*(E?.73:.83),317,220*(E?.54:.34),20,A,6)
d(124+220*min(1.6,a),327,11,W)
if(!u)tag("Hold to flip");else if(b&&a>.86)tag("Release!")
};break}
case 15:{
x=250;y=150;b=0
tap=(X,T)=>{
if(near(X,T,x,y)<(E?111:89)&&b>=0){
u=1;b=-min(448,244+y*.6);a=clip(1.7*(x-X)+(n%2?91:-81),-177,177);good(x,y,7)}
else if(!u)s("Tap the ball to start")}
F=D=>{
floor("#e3b571",320);r(0,215,600,105,"#2b94baaa");for(let j=0;j<20;j++)r(j*35-12+24*sin(t*2+j),245+25*sin(j),25,4,"#ffffff8e",2);L(0,316,600,316)
if(u){
b+=D*440;x+=D*a;y+=D*b
if(x<51||x>549){a=-a;x=clip(x,51,549)}
if(y<28){b=10;y=28}
if(y>304){u=0;b=0;y=149;miss("Tap the ball to serve again")}}
p(x-33,317,1.54,b<0?"throw":"idle")
if(u)glow(x,y,12,Y);else trail.length=0
if(b>=0)d(x,y,55+sin(t*7)*5,"#fff5")
ball(x,y,28,b>=0?Y:W)
l(x-25,y-11,x+23,y+12,B,6);l(x-12,y+24,x+12,y-24,R,5)
if(!u)tag("Tap the ball")
};break}
case 16:{
x=361;a=1
tap=()=>{u=1;h(58)}
up=()=>u=0
F=D=>{
stands(175);floor("#4b7e4b",260);r(207,140,12,170,Y,5)
let pull=u&&a>0&&!b,force=34+19*sin(t*3)
if(u&&!b){a=max(0,a-.53*D);if(!a){b=1;miss("Take a breath • let go")}}
else if(!u){a=min(1,a+.89*D);if(a>.32)b=0}
if(u||a<1||x<347)x=clip(x+D*(force-(pull?(E?95:84):0)),210,368)
for(let j of [-1,1]){
let X=x+147*j
p(X,263,1.85,j<0&&pull?"throw":"idle",-j)
p(X+j*59,260,1.5,"run",-j)}
l(x-177,201,x+177,201,I,15);l(x-177,201,x+177,201,"#d8995a",9)
r(x-11,181,22,61,R,6)
bar(300,75,341,38,I)
r(139,65,322*a,20,a>.25?B:R,9)
tag(u?(b?"Let go":a<.21?"Rest now":"Pull!"):(a<.63?"Recovering":"Hold to pull"),300,122)
if(x<=216&&!done)good(211,168,1)
};break}
}
return {draw(T,D){t=T;if(!done){r(0,0,600,360,"#1d133933");F(D||0)}if(flash>0){tag(toast,537,60-32*(1-flash),101);flash-=D||0}},tap(X,T){if(!done)tap(X,T)},move,up}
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
wave=(y,t)=>{r(0,y,600,360-y,lake);each(7,i=>r(0,y+i*33,600,33,'rgba(56,199,192,'+(.45-i*.068)+')'));each(41,i=>r((50*i+(17+i%9)*t)%650-45,y+8+i*27%(350-y)+3*S(i+t*2),13+i%17,3,i%4?'#4aa7be':'#87ddd5',2))},
flag=(x,y)=>{l(x,y,x,y-45,cream,4);r(x,y-45,28,18,red,3);w('♥',x+14,y-36,16)},
a=make({r,d,l,w,p,fx,tone,q,e,hit,badge,wave,flag,N:()=>n})
return {draw:(t,b)=>{if(!done){fade-=b;a.draw(t,b)}},tap:(...v)=>!done&&a.tap(...v),move:(...v)=>!done&&a.move?.(...v),up:(...v)=>!done&&a.up?.(...v)}
}})
trip('Cloud Post','📬','flight parcels sky jumping gift airport',
'You had written “Open above the clouds” on the blue envelope in my backpack. Halfway to Seattle I tore it open and found a pencil drawing of the two of us in row nineteen, already asleep.',
'A letter waits at the top of the floating islands.','The postbox rattles and a paper plane flies home.',
'Tap to leap when the next island lines up beneath the dotted arc. Bring the letter back down.',
({N,r,p,w,d,hit,q,flag,e,tone})=>{
let f=0,t=0,x=52,y=304
let pos=(i,T=t)=>52+81*i+(i&&i!==6?S(T*2+i)*32:0)
return{tap(){if(!f){f=.62;x=pos(N()<6?N():12-N());tone(62)}},draw(T,b){
let n=N(),a=e?44:29,k=n<6?1:-1,J=n<6?n:12-n
t+=b
if(f){f=X(0,f-b);if(!f){if(A(x+k*81-pos(J+k))<a){y-=38*k;hit(pos(J+k),y,12)}else tone(47);n=N();J=n<6?n:12-n;k=n<6?1:-1}}
each(7,i=>{let u=pos(i),v=304-i*38;r(u-26,v,52,25,ink,9);each(6,h=>{r(u-21+7*h,v+12,6,11+7*S(h*7+i+t*2),'#765464',2);d(u-26+10*h,v+4,7,cream)});r(u-30,v,60,11,(n<6?i<=J:i>=J)?mint:cream,5);if(i===6&&n<6)w('✉️',u,v-28+S(t*3)*4,33);if(i===0&&n>=6)flag(u,v)})
let h=f?1-f/.62:0,u=f?x:pos(J),ok=A(u+k*81-pos(J+k,t+.62))<a
if(!f)each(10,i=>d(u+k*i*8,y-k*i*3.8-38*S(i*.314),3,ok?mint:ink))
let xp=u+k*81*h,Y=y-h*38*k-38*S(PI*h);p(xp,Y,1,f?'jump':'idle',k);if(n>=6)w('✉️',xp+16,Y-11,20)
q((n<6?'Collect':'Deliver')+' '+n+'/12  ·  '+(f?'Airborne':ok?'Jump now!':'Wait for green'))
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
'The last cab has six fares and barely any fuel.','Our cab pulls up beside the only lit porch.',
'Tap where you want to coast or drag to aim. Steer around the red posts to reach all six fares.',
({N,r,d,p,w,hit,q,badge,e})=>{
let x=83,y=260,u=0,v=0,a,b,T=[[495,251],[94,90],[510,90],[72,258],[283,104],[496,250]],s=0,O=[[277,182],[416,114],[411,260]]
return{tap(i,j){a=i;b=j},move(i,j){a=i;b=j},up(i=a,j=b){if(a!=null){u=2*(i-x);v=2*(j-y);a=b=null}},draw(t,h){
r(18,42,564,288,ink,27);each(10,i=>r(45+54*i,182,26,4,cream))
x+=u*h;y+=v*h;u*=1-h*2;v*=1-h*2
if(x<54||x>546)u*=-.68;if(y<76||y>298)v*=-.68
x=B(x,54,546);y=B(y,76,298)
if(!e)O.slice(0,N()>0?N()>2?3:1:0).forEach(([i,j])=>{
let h=t*4+i,z=H(x-i,y-j)||1;r(i-24,j-7,48,16,ink,7);d(i,j,21,cream);d(i,j,16,red);d(i,j,6,S(h)>0?sun:red)
if(z<44){let a=(x-i)/z,b=(y-j)/z;x=i+45*a;y=j+45*b;let j0=1.55*M(0,u*a+v*b);u-=a*j0;v-=b*j0}
})
let [m,n]=T[N()];for(let j=0;j<6;j++){d(227+j*30,24,9,ink);d(227+j*30,24,6,N()>j?sun:lake)}
d(m,n,38+3*S(6*t),mint);badge(m,n,N()+1+'')
r(x-18,y-31,36,28,lake,8);p(x,y,.7);r(x-31,y-11,62,25,sun,8);d(x-18,y+12,8,lake);d(x+18,y+12,8,lake);d(x-18,y+12,4,cream);d(x+18,y+12,4,cream);for(let j=0;j<5;j++)r(x-18+j*8,y-5,6,6,j%2?cream:ink)
s+=h*H(u,v);each(3,i=>d(x-21-i*10,y+4+S(t*9+i)*3,2+(s%2),cream));if(a!=null)each(11,i=>d(x+(a-x)*i/10,y+(b-y)*i/10,4,sun))
q(N()+'/6 stops · Release toward the mint circle')
if(H(m-x,n-y)<(e?56:40)){u=v=0;hit(m,n,6)}
}}
})
trip('Tacking Home','⛵','lake sailboat sailing ocean wind sail summer boat',
'The wind died in the middle of the lake. You put your sweater over my knees and fished half a peach out of your pocket. For the next hour our boat went nowhere and neither of us minded.',
'The tide is carrying our little sailboat sideways.','One last turn takes us into the quiet harbor.',
'Tap to change tack. Weave up and down through four pairs of buoys. A missed gate circles back.',
({N,r,p,w,d,l,hit,q,wave,e,tone})=>{
let h=198,s=0,x=492
return{tap(){s=s?-s:-1;tone(62)},draw(t,b){
wave(66,t);let y=[126,247,150,220][N()],span=e?70:53
if(s){x-=b*(105+N()*11);h=B(h+s*b*85,83,314);if(h===83||h===314)s*=-1}
l(x,y-span,x,y+span,'#68eacc66',13)
for(let k of [-1,1]){let j=y+span*k;d(x,j,17,cream);d(x,j,12,k===1?red:mint)}
each(13,i=>r(83-i*7,h+5-i*s*.85+S(t*4+i)*3,5,3,cream))
r(69,h-3,101,8,cream,5);r(76,h+4,89,16,red,9);each(4,j=>d(91+j*19,h+10,4,ink));l(132,h,132,h-71,cream)
each(13,i=>r(135,h-68+i*4,2+i*2,4,s>0?sun:cream))
p(103,h,.84,'idle');r(132,h-71,26,9,red);each(5,j=>r(132+5*j,h-71+2*S(8*t+j),5,10,red));if(s)each(6,i=>d(188+i*17,h+(55+i*17)*s*.8,3,mint))
q((s?'Tap to turn':'Tap to leave port')+'  ·  '+N()+'/4 gates')
if(x<120){x=517;if(A(h-y)<span)hit(120,h,4);else tone(46)}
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
'Tap a lane to move there. Pass seven roadworks through the open lane. Try again at any missed barrier.',
({N,r,l,p,d,w,q,hit,e,tone})=>{
let lane=1,x=300,y=-40,go=0,open=()=>[0,2,1,2,0,1,0][N()]
return{tap(a){lane=B(Math.floor((a-90)/140),0,2);go=1},draw(t,b){
r(83,0,434,360,cream);r(87,0,426,360,ink);for(let i of [78,516])each(9,j=>r(i,(j*46+t*134)%414-45,6,29,red));each(2,i=>each(6,j=>r(226+140*i,(j*71+y+700)%426-50,6,35,cream)))
y+=b*go*(e?98:108+10*N());x+=B(lane*140+160-x,-b*610,b*610)
each(3,i=>{let a=160+140*i
if(i===open()){l(a,0,a,210,'#6feaca33',44);r(a-58,y-15,116,30,lake,10);w('↓',a,y,26,mint)}
else{r(a-54,y-17,108,34,red,6);each(4,j=>l(a-42+25*j,y+11,a-28+25*j,y-11,cream,10));d(a,y-21,8,S(8*t)>0?sun:red)}})
for(let i of [-1,1])r(x+43*i-6,238,12,58,ink,5);r(x-46,219,92,98,sun,14);r(x-40,226,80,62,lake,8);p(x,282,1,'idle')
for(let k of [-1,1]){d(x+28*k,302,8,cream);r(x+45*k-6,244,12,18,red,3)}r(x-12,300,24,3,ink)
q(N()+'/7  ·  Tap the open lane')
if(y>243){y=-36;if(A(x-160-140*open())<62)hit(x,242,7);else tone(47)}
}}
})
trip('Driftwood Ferry','🪵','river creek ferry logs hiking camping crossing woods bridge',
'Our boots were still dry when you declared that the log across the creek was perfectly safe. Exactly one sock made it across dry. We had to hang the other three from the side mirrors of your car.',
'Last night’s rain washed the footbridge downstream.','Two muddy bootprints appear on the other bank.',
'Tap to hop when the next log passes under your pilot. Collect the tent and come back.',
({N,r,l,d,p,q,w,hit,e,tone,wave})=>{
let t=0,j=0,x=300,k=0,span=e?98:74,log=i=>i===4?300:300+172*S(t*(.73+i*.13)+i*2)
let row=n=>n<4?n:8-n,reach=()=>N()===7||A(x-log(row(N()+1)))<span+10
return{tap(){if(j)return;if(reach()){j=.52;k=x;tone(69)}else tone(48)},draw(T,b){
t+=b;wave(56,t);r(0,312,600,48,'#438661');r(0,0,600,61,'#367e56')
let n=N(),a=row(n),dest=row(n+1),y=323-a*66
if(!j&&a)x=log(a)
each(3,i=>{let u=log(i+1),v=257-i*66;r(u-span,v,2*span,27,'#85493a',14);r(u-span,v,2*span,9,i+1===dest&&reach()?mint:'#e89952',4);d(u+span-11,v+13,9,sun);l(u-19,v+13,u+8,v+13,'#e89952')})
each(6,i=>{let a=i<3?26:492,b=a+(i%3)*39;w('🌿',b,32+6*S(t+i),37)});if(n<4)w('⛺',300,29,42)
if(n===3)r(210,54,180,9,reach()?mint:sun,4)
if(j){j=X(0,j-b);let f=1-j/.52;x=k+((n===7?k:log(dest))-k)*f;y-=66*f*(n<4?1:-1)+22*S(f*PI);if(!j)hit(x,y,8)}
p(x,y,1,j?'jump':'idle');if(n>=4)w('⛺',x+20,y-17,21)
q(n+'/8 · '+(j?'In the air':reach()?'Hop now!':n<4?'Wait for the next log':'Return with the tent'))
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
each(15,i=>{let [a,b]=F(f*i/15);d(a,b,3.4,ok?mint:ink)})
d(F(f)[0],266,8,ok?mint:red)
q(N()+'/4 · '+(ok?'Release now!':'Wait for a green arc'))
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
'Hold to brake. Release to descend. Touch down three times with the speed gauge in the mint zone.',
({N,r,l,d,p,w,q,hit,e,tone})=>{
let h=76,v=0,go=false,on=false,x=219
return{tap(){go=on=true},up(){on=false},draw(t,b){
let ok=e?78:58-N()*8
each(26,i=>d(22+i*23,65+72*(1+S(i*53)),1.7+S(t*2+i),cream));if(go){v=B(v+(on?-148:87)*b,on?25:0,165);h+=v*b;if(h<74){h=74;v=0}}
r(0,296,600,64,'#666690');each(10,i=>r(i*65-9,319+13*S(i*8),53,14,'#3b4164',7))
r(x-67,294,134,11,cream,4);for(let i of [-1,1]){d(x+59*i,288,6,S(4*t)>0?mint:ink);l(x+15*i,h-17,x+41*i,h,cream,6)}
r(478,76,43,176,ink,14);r(484,83,31,ok,mint,5);r(476,81+X(0,v),47,6,cream)
w(R(X(0,v))+' ↓',498,48,24,cream)
if(on)each(6,i=>d(x,h-6+5*i+6*S(t*20+i),13-i*2,i<3?red:sun))
d(x,h-36,30,'#aad8f7af');d(x+18,h-49,6,cream);p(x,h-15,.92,'idle');r(x-33,h-22,66,15,cream,8)
q(N()+'/3 · '+(!go?'Tap to descend':on?(v<=ok?'Keep holding':'Braking…'):294-h<(v*v-ok*ok)/296+51?'Hold to brake!':'Coast a little longer'))
if(h>=294){if(v<=ok){hit(x,294,3);x=N()===1?331:125}else tone(46)
h=76;v=0;go=false;on=false}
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
t+=b;let m=N()%2,h=426+99*S(t*(.78+N()*.12));u=h-136*(m+1)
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
q(N()+'/6 · '+(!go?'Tap to roll':low?(x<320?'Jump now!':'Cone ahead'):'Hold low for the flag'))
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
r(0,0,600,360,'#101330c9')
each(13,i=>{let u=i*55-35,v=342-i*19%56;r(u-5,v,10,45,'#201730');each(10,j=>r(u-3-3*j,v-66+8*j,6+6*j,9,i%2?'#23515a':'#28756e',2))});if(second)each(4,i=>{let u=i*83+173;d(u,22,14,'#fff49e44');d(u,22,6,sun)})
l(287,288,x,y,'#fff8a335',28);d(x,y,61,'#fff8bd55');d(x,y,48,'#ffffd044')
let closest=600;if(N()===4&&!second){second=1;K=[[92,132],[233,256],[453,207],[322,63]];F.fill(0)}
K.forEach(([i,j],k)=>{
let f=F[k];if(f<1){i+=S(t*1.4+k)*(second?44:15);j+=C(t+k)*(second?20:13)}let h=H(i-x,j-y)
if(f<1){closest=M(closest,h);if(h<(e?71:56)){F[k]+=b*.92;if(F[k]>=1){K[k]=[i,j];hit(i,j,8)}}}
if(f||h<76){d(i,j,16+27*M(1,f),'#ffdf7b55');r(i-4,j-24,8,54,sun,2);r(i-16,j-18,32,36,red,12);r(i-9,j-18,18,36,'#ffcb78',9);r(i-3,j-17,6,34,cream,4);r(i-10,j-21,20,5,ink,2);r(i-10,j+16,20,5,ink,2);if(f<1)r(i-24,j+23,48*f,7,mint)}
else d(i+6*S(t*4+k),j+5*C(t*3),2+1.6*S(t*4+k),sun)
})
p(300,331,1.24,'throw',x<300?-1:1)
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
const ink='#22203e',wax='#ff737e',lemon='#ffda78',foam='#fff4dd',jade='#57d9bc',sky='#8dcfff',iris='#ccadff',pool='#3c4266',brass='#d8a768',shade='#161634e8',paint=[wax,sky,jade,lemon,iris],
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
 let {rect:r,dot:d,line:l,text:w}=g,done=false,s=initial,sel=-1,h=[],undo=[],hits=[],age=1,last={},at={},pulse=1,bad=false,spot=[515,65];
 const hint=()=>suggest?suggest(s):solve(s,next,ok);
 function note(m){g.say(m)}
 function ping(){h=hint();sel=-1;if(!h.length){h=[-3];note('That path is blocked. Tap Undo.')}else note('Follow the gold ring.')}
 function hit(i,x,y,u=78,v=u){hits.push({i,x,y,u,v})}
 function motion(id,x,y){
  let [a,b]=last[id]||[x,y],f=(1-Math.min(1,age*4))**3;
  at[id]=[x,y];
  return [x+(a-x)*f,y+(b-y)*f-18*f*(1-f)*4]
 }
 function pad(i,x,y,label,color=pool,u=82,v=u,z=28){
  hit(i,x,y,u+6,v+6);
  r(x-u/2,y-v/2+5,u,v,ink,14);r(x-u/2,y-v/2,u,v,color,14);
  r(x-u/2+9,y-v/2+5,u-18,3,'#ffffff38',2);
  if(label!=='')w(''+label,x,y+1,z,color===pool||color===ink?foam:ink)
 }
 function orb(i,x,y,a,color=sky,z=31){
  d(x,y+4,z,ink);d(x,y,z,color);d(x-z*.33,y-z*.54,z*.18,'#ffffff77');
  w(''+a,x,y+2,26,ink);hit(i,x,y,z*2+12)
 }
 function draw(t,dt){
  age+=dt;pulse+=dt;hits=[];
  let tint=['#461f44','#163d53','#2b374d','#282457','#142548','#224141','#283558','#154c57','#3d2142','#13394a','#2c3762','#482f46','#144055','#10233b','#4d2b45','#14344b','#43315e'][level];
  let bg=paint[initial.length%5];
  r(7,9,420,343,tint+'ac',22);r(441,19,150,320,shade,24);
  for(let k of [19,415])for(let y of [24,337])d(k,y,4,bg);
  for(let i=0;i<18;i++){
   let u=(t*.22+i*.37)%1,x=27+(29+i*211)%372,y=314-270*u;
   d(x+12*Math.sin(t+i),y,(2+i%3)*Math.abs(Math.sin(Math.PI*u)),bg+'66')
  }
  for(let i=0;i<9;i++)d(458+i*14,102,2+1.6*Math.cos(i+t*5),bg)

  board({s,sel,t,r,d,l,w,pad,orb,hit,motion,age,prev:undo.at(-1)||s});
  if(pulse<.4){
   let q=pulse/.4;
   for(let j=0;j<15;j++){
    let a=j*6.283/15,h=20+33*q;
    d(spot[0]+h*Math.cos(a),spot[1]+h*Math.sin(a),4*(1-q),bad?wax:foam)
   }
  }
  g.pilot(514+(bad&&pulse<.4?6*Math.sin(56*pulse):0),101+2*Math.sin(t*4)-12*Math.sin(9*Math.min(.349,age)),1.23,age<.34?'jump':sel>=0?'throw':'idle',-1);
  if(sel>=0)w(icon,565,64+5*Math.sin(4*t),26,foam);
  w(undo.length+' move'+(undo.length===1?'':'s'),516,129,22,foam);
  pad(-2,516,194,'Hint',lemon,122,65,24);pad(-3,516,279,'Undo',undo.length?sky:pool,122,65,24);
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
  else if(g.easy)ping();else note(level===14&&i===3?'First count = right place. Second = wrong place.':level===15?'Do the calculation from left to right.':level===2?'The pipes must meet at every seam.':level===0?sum([...s])+' of 9 windows lit':level===4?sum([...s.slice(1)])+' of 8 lines drawn':level===8?sum([...s])+' of 4 queens placed':level===9?sum([...s])+' pearls left':level===12?flood(s).length+' of 25 pieces connected':'Move '+undo.length+'   ·   Hint shows your next step.')
 }
 return {draw,tap}
 }})
}

puzzle('Nine windows','🏮','lights apartment lantern night neighbors christmas electricity',
'The block went dark just before supper. From the fire escape we watched the neighbors light candles, one window at a time. You held up the torch under your chin until Mrs. Chen across the alley laughed.',
'Half the street is dark and the last bus needs a landmark.','Nine amber windows lead the driver safely around the bend.',
'Light every window. Tapping flips that window and the ones directly above, below and beside it.',
'010001110',s=>A(9,i=>[i,A(9,j=>i===j||near(i,j,3)?1-s[j]:s[j]).join('')]),s=>!s.includes('0'),
({s,t,pad,r,d,l,age,prev})=>A(9,i=>{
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
({s,t,r,d,l,w,hit,motion})=>{
 for(let k=0;k<19;k++)for(let y of [39,320])l(39+k*19,y+5,46+k*19,y-5,k%2?wax:sky,6);
 A(6,i=>{let [x,y]=xy(i,3,121,217,240,122);r(x-58,y-58,116,116,pool,10);hit(i,x,y,116)});
 A(6,i=>{
  let n=+s[i];if(!n)return;
  let [x,y]=motion(n,...xy(i,3,121,217,240,122));
  r(x-58,y-58,116,116,n<4?sky:'#37727b',10);
  if(n===3)d(x+20,y-23,17+2*Math.cos(t*3),lemon);
  for(let j=-54;j<=54;j+=4){
   let f=Math.max(0,90-Math.abs(119*(n-2)+j)*.55);
   if(f){
    l(x+j,y+55-f,x+j,y+55,'#497aa1',4);
    if(f>59)l(x+j,y+55-f,x+j,y-4+6*Math.sin(j/5),foam,4)
   }
  }
  if(n>=4)for(let j=-2;j<3;j++)l(x-38+8*Math.sin(t+j),y+j*17,x+39,y+j*17,jade,3);
  d(x-30,y-29,19,ink);w(n+'',x-30,y-28,25,foam)
 })
})
const pipes=[12,6,12,5,5,5,3,9,3],turn=n=>((n<<1)&15)|(n>>3),rot=(n,k)=>k?rot(turn(n),k-1):n;
puzzle('Under the glasshouse','🚰','garden water greenhouse repair pipes hose flowers',
'On the hottest afternoon in July, the hose burst in the greenhouse. We plugged it with your thumb and a strip of my T-shirt. The basil survived, and my favorite shirt still has that ridiculous fringe.',
'The fountain has run dry an hour before the flower show.','Spray catches the first sunlight on the glass.',
'Tap elbows to turn them clockwise. Connect all nine pipes from the left tap to the right spout.',
'132101312',s=>A(9,i=>[i,change(s,i,(+s[i]+1)%(pipes[i]===5?2:4))]),s=>s==='000000000',
({s,t,pad,d,l,w,prev,age})=>{
 for(let [x,y,z] of [[51,81,'IN'],[386,279,'OUT']]){l(x,y,x+(x<200?48:-48),y,sky,13);w(z,x,y-30,21,foam)}
 A(9,i=>{
 let [x,y]=xy(i);pad(i,x,y,'',pool,94);
 A(4,k=>{if(rot(pipes[i],+s[i])&(1<<k)){
 let a=(k-1)*Math.PI/2-(prev[i]!==s[i]?Math.PI/2*Math.max(0,1-5*age):0),u=Math.cos(a),v=Math.sin(a);
 l(x,y,x+50*u,y+50*v,brass,24);l(x,y,x+50*u,y+50*v,sky,12);
 let f=(44*t+i*7)%46;d(x+u*f,y+v*f,4,foam)
 }});d(x,y,13,brass);d(x,y,7,sky)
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
({s,t,sel,r,d,hit,motion,w})=>{
 d(218,119,85,'#7963b4aa');d(187,95,16,'#5748808e');
 for(let j=0;j<80;j++){let a=j*Math.PI/40;d(217+140*Math.cos(a),123+24*Math.sin(a)-42*Math.cos(a),4,'#f3c79699')}
 d(217+140*Math.cos(t),123+24*Math.sin(t)-42*Math.cos(t),11,foam);
 A(3,i=>{let x=84+i*133;hit(i,x,180,122,278);r(x-7,85,14,188,brass,7);d(x,80,13,i===2?lemon:brass);r(x-61,271,122,13,i===2?lemon:pool,6);w(['I','II','III'][i],x,310,22,foam)});
 A(3,i=>{let j=+s[i],[x,y]=motion(i,84+j*133,249-49*[...s.slice(i+1)].filter(k=>+k===j).length-(sel===j&&s.indexOf(j)===i?39+4*Math.sin(t*5):0)),b=32+13*i;
 r(x-b,y-21,2*b,40,paint[i],13);r(x-b+7,y-15,b,5,foam,2);w(i+1+'',x,y+2,22,ink)})
})

const stars=[[96,275],[96,142],[217,55],[338,142],[338,275]],routes=[[0,1],[1,2],[2,3],[3,4],[4,0],[1,3],[0,3],[1,4]];
puzzle('The little house','✏️','drawing sketch home house pencil doodle',
'We sat at the diner sketching houses on the back of a paper placemat. Mine had a swimming pool. Yours had a crooked little window the exact height a dog would need to watch us coming home.',
'The mapmaker has enough ink left for a single unbroken line.','Smoke curls from the chimney of the house you drew.',
'Draw every line once. Tap a lower corner to start, then tap connected stars. Undo if you get stuck.',
'x00000000',s=>s[0]==='x'?[[0,'000000000'],[4,'400000000']]:routes.map(([a,b],i)=>s[i+1]==='0'&&(a==s[0]||b==s[0])&&[a+b-s[0],change(change(s,0,a+b-s[0]),i+1,1)]).filter(Boolean),s=>!s.slice(1).includes('0'),
({s,t,l,d,orb,motion,w})=>{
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
({s,t,l,d,orb,motion})=>{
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
({s,t,r,w,pad,l,motion,prev,age,d})=>{
 if(age<.46&&(+s[0]+ +s[1])===(+prev[0]+ +prev[1])){
  for(let j=0;j<12;j++){
   let q=(age*2.3+j/24)%1;
   d(217+(q-.5)*(s[0]>prev[0]?-131:131),110-80*Math.sin(q*Math.PI),4+j%3,j%2?foam:sky)
  }
 }
 A(2,i=>{
 let x=115+204*i,h=i?84:140,[,u]=motion(i,x,171-28*s[i]);
 r(x-60,165-h,120,h+14,brass,13);r(x-52,173-h,104,h,pool,6);
 r(x-52,u,104,Math.max(2,173-u),sky,5);
 for(let j=0;j<5;j++)l(x-47+j*18,u+4+2*Math.sin(t*5+j),x-30+j*18,u+4,foam,3);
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
({s,t,r,pad,l,d,motion,w})=>{
 r(123,21,188,313,'#37679a',14);
 for(let j=0;j<25;j++){let y=28+j*12,x=146+(j*77+22*t)%112;l(x,y,x+26,y,sky,3)}
 A(3,i=>{let [x,y]=motion(i,71+s[i]*292,68+i*91);pad(i,x,y,['🦊','🐔','🌽'][i],s[i]===s[3]?lemon:pool,79,76,44)});
 let [x]=motion(3,168+98*s[3],0),y=201+4*Math.sin(t*4);
 r(x-36,y,72,34,brass,16);l(x,y,x,y-56,foam,6);r(x,y-57,30,23,wax,5);
 pad(3,217,291,'Sail alone',jade,160,64,22)
})

const attack=(i,j)=>i%4===j%4||i>>2===j>>2||Math.abs((i>>2)-(j>>2))===Math.abs(i%4-j%4);
puzzle('Four at court','♛','chess queens strategy park picnic tournament',
'That man in the park timed us with his old windup chess clock. I was down to two seconds when you offered me a draw. You had my king cornered and knew I needed a good day.',
'Four visiting queens have asked for separate lines of sight.','Peace returns to the courtyard just in time for tea.',
'Place four queens so none share a row, column or diagonal. Tap again to remove one.',
'0000000000000000',s=>A(16,i=>(+s[i]||![...s].some((b,j)=>+b&&attack(i,j)))&&[i,bits(s,i)]).filter(Boolean),s=>sum([...s])===4,
({s,t,r,d,w,hit})=>{
 A(16,i=>{
 let x=97+80*(i%4),y=60+80*(i>>2),taken=[...s].some((b,j)=>+b&&attack(i,j));
 r(x-39,y-39,78,78,(i+(i>>2))%2?pool:'#615487',8);hit(i,x,y,78);
 if(+s[i]){
 d(x,y,32,lemon);w('♛',x,y+3*Math.sin(t*3+i),44,ink);
 }else if(taken){
 w('×',x,y,24,'#f4b9a1')
 }else{
 d(x,y,9+2*Math.cos(4*t+i),jade);d(x,y,4,foam)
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
({s,t,d,hit,l,sel,motion,prev,age})=>{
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
({s,t,pad,w,r,d})=>{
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
({s,t,pad,w,d,l,motion,r})=>{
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
'Three colors of saltwater are washing over the same little beach.','At high tide the whole cove shines in a single color.',
'Grow the patch at the star. Tap a color to repaint it and join matching neighbors. Cover the whole board.',
'0110221012102002021100210',s=>{
 let a=flood(s);
 return A(3,k=>[k,[...s].map((v,i)=>a.includes(i)?k:v).join('')]).filter(([k,v])=>flood(v).length>a.length)
},s=>[...s].every(v=>v===s[0]),
({s,t,w,pad,d,r})=>{
 let a=flood(s),sign=['●','◆','▲'];
 A(25,i=>{
  let x=95+61*(i%5),y=47+47*(i/5|0);
  if(a.includes(i))r(x-30,y-23,60,46,lemon,10);
  r(x-27,y-20,54,40,paint[s[i]],8);
  w(i?sign[s[i]]:'★',x,y+2*Math.sin(t*4+i),24,ink)
 });
 A(3,i=>pad(i,97+120*i,293,sign[i],paint[i],106,66,28))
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
({s,t,d,r,l,w,hit,age,prev})=>{
 let loc=([x,y])=>[109+x*72,72+y*72],p=shine(s).map(loc);
 A(16,i=>{let [x,y]=loc([i%4,i>>2]);r(x-33,y-33,66,66,pool,10)});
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
({s,t,r,w,pad,d,age,prev})=>{
 r(25,28,384,144,'#994f53',19);r(37,39,360,122,brass,17);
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
({s,t,pad,w,d,r,prev,age})=>{
 let [a,b,c]=s.split(':');
 r(26,27,382,90,pool,15);w('Goal   29',109,72,27,lemon);w((b||'?')+' '+(c?'+−×'[c]:''),302,71,34,foam);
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
({s,t,r,d,l,w,hit,sel,motion})=>{
 let count=[0,0,0];
 s.split(',').forEach((v,i)=>{
 let x=61+78*i;
 hit(i,x,177,75,280);r(x-33,81,66,222,neat(v)&&v?'#548d84':pool,24);
 r(x-36,75,72,12,brass,4);w(String(i+1),x,323,22,foam);
 [...v].forEach((n,j)=>{
  let [u,y]=motion(n+'-'+count[n]++,x,266-j*70-(sel===i&&j===v.length-1?48+5*Math.sin(t*4):0));
  d(u,y+4,29,ink);d(u,y,29,paint[n]);d(u,y,23,'#ffffff55');w(['♥','◆','✦'][n],u,y+1,27,ink)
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
 box=(x,y,b,h,col=ink)=>{r(x,y+5,b,h,'#120f2abc',13);r(x,y,b,h,col,13)},
 key=(a,x,y,b,h,col=milk,f=27)=>{box(x-b/2,y-h/2,b,h,col);w(a,x,y,f,ink)},
 label=(a,x=300,y=39,b=330)=>{box(x-b/2,y-21,b,42);w(a,x,y,23,gold)},
 pad=(j,m,b=420)=>300+b*((j+.5)/m-.5)
 const play=init({c,r,d,l,w,n,s,hit,win,box,key,label,pad,easy:g.easy})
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
'Tap each key when its falling note reaches the gold line. A note will wait if you need it.',
({c,r,d,l,w,n,s,hit,win,box,easy})=>{
 const song='0121321023123102',x=i=>144+104*i,beat=easy?.72:.48
 let i=0,clock=-1.6,flash=-1,t=0,glow=0,good=0,bass=0
 return {draw(T,dt){
 t=T;clock=min(i+.09,clock+dt/beat)
 if(i<16&&clock>=bass){n([48,45,41,43][floor(bass/4)]+[0,7,12,7][bass%4]);bass++}
 for(let X of [37,561]){
 r(X-30,0,60,355,'#38164fa3',22)
 for(let i=0;i<10;i++)r(X-17,320-i*31,34,17,i<2+4*sin(t*8+i*.1)**2+(t<glow?4:0)?pal[i%4]:fog,5)
 }
 box(84,9,432,332,'#181639e8')
 each(16,k=>r(103+25*k,9,20,6,k<i?pal[+song[k]]:fog,3))
 each(4,j=>{
 let X=x(j),on=flash===j&&t<glow
 r(X-49,17,98,208,pal[j]+'16',9)
 each(6,k=>d(X+31*sin(k*5+j*3),218-(k*37+t*28)%191,1.7,pal[j]))
 r(X-49,244,98,89,'#ad9196',9);r(X-49,on?245:235,98,87,on?pal[j]:milk,9)
 w('CEGA'[j],X,293,28,ink)
 })
 l(88,222,512,222,gold,4)
 each(3,j=>{r(178+104*j,232,36,41,ink,6);r(185+104*j,235,22,29,fog,5)})
 if(i===16)return
 if(clock>=i+.08)r(x(+song[i])-39,313,78,6+2*sin(7*t),mint,4)
 each(4,k=>{let j=+song[i+k],y=222-(i+k-clock)*89
 if(y<32||isNaN(j))return
 c.shadowBlur=13;c.shadowColor=pal[j]
 r(x(j)-40,y-17,80,34,pal[j],13);c.shadowBlur=0;w('♪',x(j),y,24,ink)
 })
 s(i+' / 16  ·  '+(clock<i-.48?'Follow the lights':clock>=i+.08?'Tap '+ 'CEGA'[song[i]]:'Play now')+'  ·  '+good+' on beat')
 },tap(X,Y){
 let j=floor((X-92)/104)
 if(j<0||j>3||i>=16)return
 if(j!=song[i]||clock<i-.53){n(notes[j]-12);return}
 if(clock<i+.08)good++
 hit(x(j),222,notes[j]);flash=j;glow=t+.18
 if(++i===16)win()
 }}
})

scene('Tin Roof Samba','🥁','drums rain beat rhythm parade drum band',
'The rain was so loud on the bus shelter that you had to point to the puddle creeping up my shoes. Then you found a beat on the metal bench and I joined in with my umbrella.',
'A little drumline is waiting under the bus shelter.','Even the rain is keeping time now.',
'Tap anywhere as the shrinking ring meets the drum rim. Play eight beats. Unplayed beats return.',
({c,d,l,w,n,s,hit,win,label,easy})=>{
 let a=0,i=0,pop=0
 return {draw(t,dt){
 a+=dt*(i<4?.64:1.23);if(a>1.3)a=-.3
 pop=max(0,pop-dt*4)
 for(let k=0;k<12;k++)l(300+135*cos(k*PI/6),188+135*sin(k*PI/6),300+154*cos(k*PI/6),188+154*sin(k*PI/6),gold,4)
 d(300,201,99,ink);d(300,194,94,red);d(300,184,90,ink);d(300,184,81+pop*7,milk)
 let ok=abs(a-1)<(easy?.3:.19)
 c.beginPath();c.arc(300,184,86+55*(1-a),0,7);c.strokeStyle=ok?mint:red;c.lineWidth=8;c.stroke()
 w(ok?'TAP':'♫',300,184,36,ink)
 for(let j of [-1,1])l(300+j*168,306,300+j*40,201-50*(1-pop),gold,12)
 label(i+' / 8',300,36,126)
 },tap(){if(abs(a-1)<(easy?.3:.19)){s(i===3?"Double time!":"On the beat!");hit(300,185,i%2?57:40);pop=1;a=0;if(++i===8)win()}else s('Wait until the ring meets the cream drum.')}}
})

scene('Bell Tower Echo','🔔','bells chimes clock song memory church echo',
'We got up early to hear the old clock strike six. The birds were louder than the bells, so you hummed the whole tune on the walk home, with a very convincing pigeon at the end.',
'The bell keeper has left two phrases for us.','The tower answers with both phrases together.',
'Watch the bells, then repeat each phrase. Tap Replay to hear the current one again.',
({r,d,l,w,n,s,hit,win,key,label})=>{
 let a=['021','1320'],j=0,k=0,b=-1,z=-1,lit=-1,q=0
 return {draw(t,dt){
 q-=dt;b+=dt/.79;let h=floor(b)
 if(h>=0&&h<a[j].length&&z!==h){lit=+a[j][z=h];n(notes[lit]);q=.55}
 label(h<a[j].length?'Listen…':'Your turn   '+k+' / '+a[j].length)
 each(4,i=>{let x=120+120*i,y=163+(i===lit&&q>0?10:0)
 l(x,74,x,y,ink,5);d(x,y+42,16,ink);d(x,y,40,pal[i]);r(x-40,y,80,35,pal[i]);r(x-48,y+24,96,19,i===lit&&q>0?milk:pal[i],8);w(i===lit&&q>0?'♫':i+1,x,y,31,ink)})
 key('Replay',300,297,159,61)
 },tap(x,y){
 if(y>251){b=-1;z=-1;k=0;return}
 let i=floor((x-60)/120)
 if(b<a[j].length||i<0||i>3)return
 q=.39;lit=i;hit(x,y,notes[i])
 if(i!=a[j][k]){b=-1;z=-1;k=0;s('Listen again from the first bell.');return}
 if(++k===a[j].length){if(j===1)win();else{j=1;b=-1;z=-1;k=0;s('One more phrase.')}}}}
})

scene('Radio for Two','📻','radio drive distance highway road trip car station long distance',
'Outside town the only radio station was playing a gardening show. You turned the volume all the way up for the bit on tomatoes, and now every summer I plant two on our balcony.',
'Three small stations are still broadcasting along this road.','The signal comes through clear as a summer morning.',
'Slide the radio dial until the two waves line up. Hold it steady there to tune in three stations.',
({r,d,l,w,n,s,hit,win,box,label,easy})=>{
 let a=.5,i=0,h=0,set=x=>{a=max(0,min(1,(x-108)/384))}
 return {tap:set,move:set,draw(t,dt){
 let b=[.24,.85,.35][i]||0,e=abs(b-a)
 r(204,10,192,48,ink,12);r(217,20,166,32,gold,8)
 box(73,45,454,239,'#ac5455')
 each(3,j=>d(194+39*j,266,7,j<i?mint:ink));box(92,68,416,116)
 for(let [v,col] of [[b,milk],[a,mint]])for(let k=0;k<130;k++){
 let f=j=>124+35*sin(j*(.08+.22*v)+t*3)
 l(105+k*3,f(k),108+k*3,f(k+1),col,4)}
 l(108,232,492,232,ink,11);each(21,k=>l(108+k*19.2,202,108+k*19.2,214,milk))
 d(108+384*a,232,24,gold);d(108+384*a,232,12,ink)
 h=e<(easy?.052:.027)?h+dt:0
 label(h?'Receiving…':a<b?'Slide right':'Slide left',300,320,248)
 r(108,263,h*380,8,mint,4)
 if(h>=.94&&i<3){hit(300,120,64+i*3);h=0;if(++i===3)win();else s(i+' / 3 stations found')}
 }}
})

scene('Ribbon Harp','🪕','harp guitar strings violin lesson pluck string concert',
'The first week I owned that blue guitar, you came by after work with a packet of glittery star stickers. You put them on the frets so I could find the notes to your favorite song.',
'Tie three chords into the loose strings of a little harp.','The last ribbon is humming with the wind.',
'Tap strings to move the beads onto their gold stars. Strum across all five stars in one sweep.',
({w,l,d,r,n,s,hit,win,label,easy})=>{
 let j=0,h=[],z=[],a=0,old=-1
 const X=i=>130+85*i,Y=i=>118+76*i,ready=()=>z.every((v,i)=>h[i]===v),
 setup=()=>{h=['01210','20112','12020'][j].split('').map(Number);z=h.map((v,i)=>(v+(j+i)%3)%3);a=0}
 setup()
 function play(x,y){
 let i=round((x-130)/85)
 if(i<0||i>4||i===old||y<76||y>315)return
 old=i
 if(!ready()){z[i]=(z[i]+1)%3;n(55+i*3+z[i]);if(ready())s('Start at the arrow. Sweep left to right.');return}
 if(i===a){hit(X(i),Y(h[i]),[60,62,64,67,72][i]+[0,-3,-5][j]);if(++a===5){if(++j===3)win();else{setup();s('Move the beads to make a new chord.')}}}
 }
 return {tap(x,y){old=-1;play(x,y)},move(x,y){if(ready()&&old>=0&&x>X(old)){for(let k=old+1;k<=min(4,round((x-130)/85));k++)play(X(k),y)}},up(){old=-1},draw(t){
 label(ready()?'Play left to right':'Chord '+(j+1)+' / 3')
 r(83,81,434,228,'#171530cf',18)
 for(let y of [78,306])l(94,y,506,y,gold,14)
 each(5,i=>{let x=X(i),y=Y(z[i])
 l(x,86,x,298,milk,3);d(x,y,25,i<a?mint:fog)
 w('★',x,Y(h[i]),32+3*sin(t*5+i),i<a?ink:gold)
 if(ready()&&i===a)w('▼',x,64+3*sin(t*6),23,mint)
 })
 }}
})

scene('Side B','💿','vinyl record spin turntable album dance DJ shop flea market',
'We spent the last of our change on a scratched record from the folding table outside the library. The same three seconds played forever. You kept dancing until I lifted the needle and ruined it.',
'The old turntable needs a gentle hand to get spinning again.','A hidden track begins just as we lift the needle.',
'Drag around the vinyl in the direction shown. You can lift your finger and pick up where you stopped.',
({c,d,w,l,r,n,s,hit,win,label,easy})=>{
 let a=null,v=0,j=0,u=0
 function move(x,y){
 if(hypot(x-300,y-182)<34){a=null;return}
 let b=atan2(y-182,x-300)
 if(a!==null&&j<3){let diff=atan2(sin(b-a),cos(b-a))*(j===1?-1:1),p=v
 v=max(0,v+diff)
 if(floor(p*1.6)<floor(v*1.6))n([55,59,62,67,66,62,69,67,59,62,67][floor(v*1.6)%11])
 if(v>=PI*(easy?1.12:1.88)){j++;v=0;a=null;hit(x,y);if(j===3)win();return}}
 a=b
 }
 return {tap(x,y){a=null;move(x,y)},move,up(){a=null},draw(t,dt){
 d(300,182,152,ink)
 each(11,i=>{d(300,182,143-8*i,fog);d(300,182,141-8*i,'#19182f')})
 d(300,182,56,pal[j]);w(j===1?'↺':'↻',300,182,58,ink)
 let dir=j===1?-1:1
 each(6,i=>{let angle=dir*(i*PI/3+v);d(300+121*cos(angle),182+121*sin(angle),7,pal[j])})
 c.beginPath();c.arc(300,182,150,-PI/2,-PI/2+dir*v*2/(easy?1.12:1.88),dir<0);c.strokeStyle=gold;c.lineWidth=8;c.stroke()
 w('♪',115,176+18*sin(4*t),44,milk)
 l(510,63,484,222,gold,13);l(484,222,412,251,milk,12);d(510,63,21,ink)
 label((j+1)+' / 3',94,53,114)
 s(j===1?'Turn counterclockwise':'Turn clockwise')
 }}
})

scene('Matching Mittens','🧤','winter snow pair gloves christmas holiday coat scarf',
'We emptied the entire coat closet looking for my other mitten. In the end you wore my red one and gave me your blue one. The photos make us look like we planned to match.',
'The cloakroom has five pairs of mittens and no labels.','Every pair is tucked inside a winter coat.',
'Turn over two mittens at a time. Keep matching the stitched symbols until all five pairs are together.',
({w,d,r,n,hit,win,label,key,s,easy})=>{
 let flip=each(10,i=>0),a=shuffle('0123401234'),open=[],wait=0,got=[],peek=easy?3:1.7
 let X=i=>120+i%5*91,Y=i=>134+floor(i/5)*123
 return {draw(t,dt){
 if(wait>0&&(wait-=dt)<=0){open.forEach(i=>flip[i]=1);open=[]}
 peek-=dt
 label(peek>0?'Remember the stitches':got.length/2+' / 5 pairs')
 a.forEach((v,i)=>{
 flip[i]=max(0,flip[i]-dt*4)
 let x=X(i),y=Y(i)-12*sin(PI*flip[i])+2*sin(2*t+i),lit=got.includes(i),face=lit||open.includes(i)||peek>0
 let col=lit?mint:face?milk:fog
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
({w,d,l,r,n,s,hit,win,label,pad,key,easy})=>{
 let j=0,z=-1,b,h,m,q,seq
 function setup(){z=-1;b=-1.2;h=-1;q=0;m=3+j+floor(Math.random()*3);seq=each(m,()=>floor(Math.random()*6))}
 setup()
 return {draw(t,dt){
 b+=dt/(easy?.89:.63);h=floor(b)
 if(h>=0&&h<m&&h!==z){z=h;n(66+seq[z]);q=.36}
 q-=dt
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
({d,r,l,w,n,s,hit,win,label,easy})=>{
 let j=0,a,turn,timer,h,m,pair,goal
 function setup(){turn=0;timer=-2.2;a=[0,1,2];goal=floor(Math.random()*3);m=j+3;pair=[goal,(goal+1)%3]}
 setup()
 return {draw(t,dt){
 timer+=dt/(easy?1.15:.79)
 if(turn<m&&timer>=1){
 let [b,c]=pair;[a[b],a[c]]=[a[c],a[b]];turn++;timer=0;n(57+turn);pair=shuffle([0,1,2]).slice(0,2)
 }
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
 if(a[i]===goal){hit(x,y);if(++j===3)return win();s(j+' / 3 found')}else s('Keep watching the same cup.')
 setup()
 }}
})

scene('Postcard Twins','📮','postcard trip holiday souvenir letters traveling shop stamp',
'We picked the exact same postcard in two different shops on the pier. You drew a tiny dog beside the lighthouse on yours. I still turn mine over every so often to read your explanation of his hat.',
'The postmaster has mixed up two almost identical stamp albums.','The right stamps are heading out on the morning ferry.',
'Compare the albums. Tap the four mismatched stamps in either one to make them match.',
({w,d,r,n,s,hit,win,label,key,box,easy})=>{
 let changed=shuffle(each(9,i=>i)).slice(0,4),a=shuffle('★✿▲■♫☂♥☀◆'),hint=-1
 let x=i=>91+80*(i%3),y=i=>117+79*floor(i/3)
 return {draw(t,dt){
 label((4-changed.length)+' / 4 differences',240,41,277)
 key('Hint',466,39,119,58,gold,24)
 for(let off of [0,268]){
 box(43+off,69,253,252);each(11,k=>d(60+off+22*k,317,3+k%2,2+2*sin(t*4+k)>3?gold:fog))
 a.forEach((v,i)=>{
 let X=x(i)+off,Y=y(i),odd=changed.includes(i)
 key(off&&odd?a[(i+4)%9]:v,X,Y,66,66,pal[i%4],36)
 if(odd&&hint===i)w('⌄',X,Y-40+5*sin(6*t),35,milk)
 })
 }
 },tap(X,Y){
 if(Y<71&&X>401){hint=changed[0];return}
 let i=a.findIndex((_,k)=>abs(Y-y(k))<37&&min(abs(X-x(k)),abs(X-x(k)-268))<38)
 if(i<0)return
 if(!changed.includes(i)){s('Those two stamps already match.');return}
 changed=changed.filter(v=>v!==i);hit(x(i),y(i));hit(x(i)+268,y(i),81)
 s('That’s a match.');if(!changed.length)win()
 }}
})

scene('Left on the Train','🧳','travel train luggage suitcase lost trip airport vacation packing',
'You carefully packed my suitcase the night before my first trip alone. At the station I found a ridiculous pair of yellow socks tucked in with my shoes and a note saying I should try to look local.',
'The red suitcase is exactly one souvenir lighter than it should be.','Everything is packed, including the socks.',
'Study the suitcase, tap Close, then pick the missing object from the three choices. Pack three cases.',
({r,d,w,n,s,hit,win,box,key,label,pad,easy})=>{
 let j=0,a,b,m,open,h=0
 const setup=()=>{a=shuffle(['🧦','🧸','🪁','🧢','🧶','🔑','🍊','📕','🎷','📸','👓','⏰']);m=floor(Math.random()*(4+j));b=shuffle([a[m],a[8],a[9]]);open=true}
 setup()
 return {draw(t,dt){
 h=min(1,h+4*dt)
 label(open?'Study the souvenirs':'What’s missing?')
 box(76,95,448,123,'#762c42');r(84,102,432,107,'#ce6261',14)
 each(4+j,i=>{let X=pad(i,4+j)
 d(X,156,31,milk);w(!open&&i===m?'?':a[i],X,156+3*sin(2*t+i),38,ink)})
 if(h<1)r(79,98,442,119*sin(PI*h),'#952c41',14)
 if(open)key('Close suitcase',300,282,254,71,gold,24)
 else b.forEach((v,i)=>key(v,pad(i,3),281,118,77,milk,41))
 },tap(x,y){
 if(y<239||abs(x-300)>210||h<.97)return
 if(open){open=false;h=0;n(58);return}
 if(b[floor((x-90)/140)]===a[m]){hit(x,y);if(++j===3)return win();s(j+' / 3 cases packed');setup()}
 else{open=true;s('Take another look inside.')}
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
({r,w,d,s,hit,win,key,label,pad,easy})=>{
 const verses=['You put the sun','in my coffee cup','and called it breakfast']
 let j=0,a,b,k,peek
 function setup(){a=verses[j].split(' ');b=shuffle(a);if(b.join(' ')===verses[j])b.reverse();k=0;peek=true}
 setup()
 return {draw(t){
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
'Start with MOON. Pick a word beginning with the last letter of the previous word until every link fits.',
({d,w,l,r,s,n,hit,win,key,label,easy})=>{
 let b=shuffle(['NEST','TREE','ECHO','OPEN','NIGHT','TIDE']),chain=['MOON'],used=[]
 let X=i=>160+145*(i%3),Y=i=>201+91*floor(i/3)
 function valid(last,left){return !left.length||left.some(i=>b[i][0]===last&&valid(b[i].slice(-1),left.filter(j=>i!==j)))}
 return {draw(t){
 label(chain.at(-1)+'   ·   Next starts with '+chain.at(-1).slice(-1),300,42,378)
 each(7,i=>{let x=106+65*i,y=109+7*sin(t*3+i*.6)
 if(i)l(x-67,y,x,y,ink,8)
 d(x,y,24,ink);d(x,y,18,i<chain.length?mint:fog)
 if(i<chain.length)w(chain[i][0],x,y,22,ink)})
 b.forEach((v,i)=>key(v,X(i),Y(i),134,74,used.includes(i)?mint:easy&&v[0]===chain.at(-1).slice(-1)?gold:milk,24))
 },tap(x,y){
 let i=b.findIndex((v,k)=>abs(x-X(k))<69&&abs(y-Y(k))<40)
 if(i<0||used.includes(i))return
 if(b[i][0]!==chain.at(-1).slice(-1)){s('Find a word that starts with '+chain.at(-1).slice(-1));return}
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
function make(icon,title,tags,example,story,ending,goal,start){
add({icon,title,tags,example,story,ending,goal,build(g){
let {rect:r,dot:o,line:l,text:w,c}=g,E=g.easy,T=0,C=0,X=52,F=0,D=false,touch=null,hint='',stake=0,spark=[]
const s=str=>{if(!D&&hint!==str){hint=str;g.say(str)}}
function a(x,y,end=false){spark.push({x,y,k:0});g.fx(x,y,M);g.tone(65+C++%8);F=.42;stake=.5;if(end&&!D){D=true;g.say('All done!');g.win()}}
function button(x,y,label,color=W,width=94){r(x-width/2,y-29,width,65,I,17);r(x-width/2+3,y-31,width-6,58,color,15);w(label,x,y,25,I)}
function animal(x,y,j,z=1){
let fur=['#bc7b58','#f1b34b',W][j]
c.save();c.translate(x,y);c.scale(z,z)
for(let m of [-1,1]){
if(j===2){r(m*16-10,-48,20,43,I,10);r(m*16-8,-46,16,40,W,8);r(m*16-4,-42,8,33,P,5)}
else if(j===1){l(m*18,-14,m*26,-35,I,17);l(m*18,-15,m*26,-35,fur,12)}
else {o(m*24,-23,15,I);o(m*24,-23,12,fur);o(m*24,-23,7,P)}
}
o(0,0,35,I);o(0,0,32,fur)
o(0,10,13,'#ffe1c0')
for(let m of [-1,1]){
o(m*21,8,6,P)
if(sin(3*T+j)>.97)l(m*14-4,-2,m*14+4,-2,I,3)
else{o(m*14,-2,5,I);o(m*14+2,-4,1.6,W)}
if(j===1)for(let h of [-1,1])l(m*26,11,m*38,11+h*4,I,2)
l(0,10,m*4,14,I,2);l(m*4,14,m*7,11,I,2)
}
o(0,6,4,I);c.restore()
}
let [draw,tap,move,up]=start({r,o,l,w,c,E,s,a,button,animal})
function input(f,x,y){if(D)return;if(Number.isFinite(x)&&Number.isFinite(y)){touch=[x,y];F=.3}if(f)f(Number.isFinite(x)?x:touch?.[0]??0,Number.isFinite(y)?y:touch?.[1]??0)}
return {draw(t,d){
T+=d; F=max(0,F-d);r(0,311,600,49,'#622f4e',0);r(0,310,600,8,'#ce8058')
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
'Tap the tray to begin. When a cookie earns its star, tap to take it out. Missed cookies bake again.',
({r,o,w,E,s,a,button})=>{
let v=[0,-2,-1,-4,-3,-5],n=0,bake=false
return [(t,d)=>{
r(90,16,466,282,I,28);r(102,29,442,254,'#8e4b45',18)
each(6,i=>{
let x=183+i%3*137,y=95+125*floor(i/3),u=v[i]
if(bake&&u<9)v[i]=u>3.5?0:u+d*(E?.58:1)
o(x,y+6,54,'#5b3238');o(x,y,53,u>=2?M:'#c97849')
let h=cl((u+3)/5,0,1)
o(x,y,30+17*h,u==10?W:u<2?'#f8d59b':'#ffae41')
each(11,j=>{if(j<h*11)o(x+47*sin(j*Q/11),y-47*cos(j*Q/11),4,O)})
each(7,j=>o(x+sin(j*5)*j*6,y+cos(j*5)*j*6,6,'#65353c'))
if(u>=2){o(x,y,22,W);w(u==10?'✓':'★',x,y,36+sin(t*7)*4,I)}
});if(!bake)button(314,159,'Start baking',M,195);s(n+' of 6 baked')
},(x,y)=>{if(!bake){bake=true;return}each(6,i=>{
if(near(x,y,183+i%3*137,95+125*floor(i/3),61)&&v[i]>=2&&v[i]<9){v[i]=10;a(x,y,++n===6)}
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
o(252,175,166,I);o(252,172,159,'#bd6139');o(252,169,151,O);o(252,169,138,R);o(252,169,130,'#ffe1a0')
each(8,i=>{
let h=i*PI/4,x=252+96*cos(h),y=169+96*sin(h),j=abs(m[i]+1)-1
l(252,169,252+145*cos(h+.393),169+145*sin(h+.393),'#bd6139')
o(252+146*cos(h),169+146*sin(h),5,'#e89032')
if(m[i]<0){
drop[i]=max(0,drop[i]-d);y-=drop[i]*145
if(j===0){o(x,y,27,'#a5223e');o(x,y,24,R);each(6,q=>o(x+15*cos(q),y+15*sin(q),3,O))}
if(j===1){l(x-18,y+17,x+18,y-17,b[j],29);l(x-19,y+19,x+19,y-19,M,3)}
if(j===2)each(3,q=>{let u=x+17*cos(q*Q/3),v=y+17*sin(q*Q/3);o(u,v,14,I);o(u,v,6,O)})
}else w(f[j],x,y,34+3*sin(t*4),b[j])
});each(3,i=>button(510,85+87*i,f[i],i===k?M:W))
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
({r,l,o,w,E,a,s})=>{
let n=0,u=0,v=0,h=0,b=0
return [(t,d)=>{
let goal=[120,170,87][n]||87,y=276-goal
v=cl(v+(h?440:-355)*d,0,E?70:95);u+=v*d
r(201,8,194,42,I,10);r(279,39,38,29,O,7);if(v)r(292,62,12,24,'#773627')
r(379,121,83,112,W,27);r(390,142,49,73,I,14)
r(195,74,212,221,W,29);r(210,84,182,192,'#dbb991',17)
r(210,276-min(u,192),182,min(u,192),'#9f5034');if(v)r(292,82,12,max(1,194-u),'#773627')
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
if(h<=0){h=0;if(abs(x-p)<(E?106:79))a(p,241,++n===3);else miss=1}
}else x=p
if(h>0){each(8,i=>o(x,251-i*h/10,2+sin(t*9+i),W))}
l(p-22,267,p-123,232,I,18);r(p-76,244,152,31,I,18);r(p-76,244,152,9,B,4)
let k=10+16*abs(cos(6*h/175))
r(x-47,247-h-k*2,94,2*k,'#b54b32',k)
r(x-47,241-h-2*k,94,k*1.64,O,k*.8);o(x,233-h-k,6,W)
each(3,i=>{o(240+i*59,322,23,I);w(i<n?'🥞':'·',240+i*59,322,27)});s(h?'Move under it!':miss?'So close! Tap to flip again':n+' caught • Tap to flip')
},x1=>{if(h)p=cl(x1,106,556);else {v=-383;h=1;j=[150,-179,213][n]||132}},x1=>p=cl(x1,106,556)]})
make('🍨','Sundae express','ice cream sundae recipe dessert scoop gelato mint',
'We had to run to catch the ferry with a paper cup of gelato between us. By the time we made it upstairs the flavors had melted together. You asked for a straw and handed me the first sip.',
'The ferry is leaving soon and there are three orders left.',
'The pilot carries three sundaes onto the ferry.',
'Build each sundae in ticket order from the left. Tap a flavor as it rolls past on the belt.',
({r,w,s,o,a})=>{
let n=0,k=0,cool=0,f=['🍓','🍋','🍫','🫐'],b=[P,O,'#a46543',B],p=[[0,2,1],[3,0,0],[1,3,2]],z=[]
return [(t,d)=>{
if(cool>0&&(cool-=d)<=0){k=0;n++}
r(99,16,396,57,W,9);w((n+1)+'   '+p[n].map((j,i)=>i<k?'✓':f[j]).join('   '),291,43,29,I)
r(223,190,141,41,'#b2ebfa',23)
r(228,194,131,12,W,6);r(274,219,40,17,B,8)
each(k,i=>{o(292,184-i*34,29,b[p[n][i]]);o(285,173-i*34,7,W)})
each(n,i=>w('🍨',146+284*i,164+3*sin(t*3+i),64))
r(0,244,600,87,I,9)
each(8,i=>{let x=(t*75+i*101)%808-95;z[i]=x;o(x,285,37,b[i%4]);w(f[i%4],x,285,33)})
s(k===3?'Ready for the ferry!':'Order '+(n+1)+' of 3 • Next '+f[p[n][k]])
},(x,y)=>{
let i=z.findIndex(v=>near(x,y,v,286,48));if(i>=0&&i%4===p[n][k]){
if(++k===3){if(n===2){a(x,y,true);return}cool=.53}
a(x,y)}
}]})
make('🎂','Birthday piping','cake birthday icing frosting decorate party',
'My cake said HAPPY BIR because you ran out of space for the rest. You got a second plate, wrote THDAY in icing and carried both in at once. I have a picture of that ridiculous perfect cake on my desk.',
'The cake needs a border before the candles go on.',
'The pilot saves the slice with the most icing for you.',
'Pipe a spiral of frosting. Trace the glowing tip, then tap six spots to add cherries.',
({o,w,a,s})=>{
let k=0,fruit=[],cnt=0,spot=i=>[285+119*cos(Q*i/6),178+119*sin(Q*i/6)],pt=i=>[285+cos(i*.24)*(130-i*2.2),178+sin(i*.24)*(130-i*2.2)]
function pipe(x,y){if(k<46&&near(x,y,...pt(k),41)){if(++k%8===0||k===46)a(x,y)}}
return [(t)=>{
o(285,184,165,I);o(285,180,161,W);o(285,187,149,'#a74754');o(285,172,149,P)
each(46,i=>{let [x,y]=pt(i)
if(i<k){o(x,y+4,16,'#bd5473');o(x,y,16,W);o(x-4,y-3,4,P)}
else o(x,y,5,I)})
if(k<46){o(...pt(k),21+sin(t*6)*3,O);w('✦',...pt(k),27,I)}
else each(6,i=>{let [x,y]=spot(i);o(x,y,26,I);w(fruit[i]?'🍒':'+',x,y,34,W)})
w('🎂',508,157+6*sin(t*3),62);s(k<46?round(k/46*100)+'% frosted':cnt+' / 6 • Tap to add cherries')
},(x,y)=>{if(k<46)return pipe(x,y);each(6,i=>{if(!fruit[i]&&near(x,y,...spot(i),51)){fruit[i]=1;a(x,y,++cnt===6)}})},pipe]})
make('🍜','The night counter','ramen noodles soup dinner diner spicy order',
'After the last bus went by we sat shoulder to shoulder at the noodle counter. You fished the egg out of your bowl and dropped it into mine without interrupting your story. I still remember which seat we had.',
'The night shift is hungry and the pilot has one soup pot.',
'Every bowl gets a little extra egg.',
'Tap a broth below, then tap a matching diner to serve. Keep an eye on all three seats.',
({r,w,button,s,a,l,o,animal})=>{
let f=['🍅','🌽','🥬'],seat=[1,0,2],n=0,k=-1,u=-1,h=0
return [(t,d)=>{
r(95,155,466,64,'#bf7658',9)
each(3,i=>{let x=161+162*i;r(x-53,9,106,55,W,18)
w(f[seat[i]],x,35,35);animal(x,113+4*sin(t*4+i),[1,2,0][i],.92)
r(x-53,201,106,7,'#844539',3)
if(i===u&&h>0)each(5,j=>o(x-17+j*8,145-((j+4)*9+t*66)%44,3,W))
w(i===u&&h>0?'🍜':'🥣',x,173,48)
button(x,276,f[i],i===k?M:W,119)})
h-=d;if(k>=0)l(81,292,131+162*k,259,O,9)
s(n+'/7 bowls • '+(k<0?'Pick broth':'Serve '+f[k]))
},(x,y)=>{
let i=cl(round((x-161)/162),0,2)
if(y>=227)k=i
else if(k===seat[i]){u=i;h=.55;seat[i]=(k+1+n%2)%3;k=-1;a(x,y,++n===7)}
}]})
make('🍲','Stir the stars','stew soup stir cooking recipe curry pot',
'The power cut out in the middle of dinner. We ate curry by the light of your camping lantern and you showed me how to make little galaxies in the coconut milk with the back of my spoon.',
'The cream is settling to the bottom of the curry.',
'Stars of coconut milk rise to the surface.',
'Stir around the pot following the moving star. Change direction each full turn. Do three laps.',
({o,w,l,s,a})=>{
let k=0,u=0,f=0
function stir(x,y){
let b=Math.atan2(y-175,x-284),d=Math.atan2(sin(b-u),cos(b-u))*(k===1?-1:1)
if(near(x,y,284,175,171)&&!near(x,y,284,175,25)&&d>0&&d<1.9){u=b;f+=d
if(f>=Q-.15){f=0;a(x,y,++k===3)}}
}
return [(t)=>{
o(284,175,167,I);o(284,175,150,W);o(284,175,136,'#e98435')
each(25,i=>{let b=i*.4+u+t*.25;o(284+i*5*sin(b),175+i*5*cos(b),7,i%2?W:M)})
each(24,i=>o(284+157*cos(Q*i/24),175+157*sin(Q*i/24),6,i/24<f/Q?M:'#866486'))
let p=u+(k===1?-1:1)*(.67+.2*sin(t*3))
w('★',284+106*cos(p),175+106*sin(p),49,I)
let x=284+105*cos(u),y=175+105*sin(u);l(x,y,x+66,y-38,'#733036',16);o(x,y,19,W)
o(522,153,46,I);w(k===1?'↺':'↻',522,153,63,W);s(k+' / 3 • '+(k===1?'Counterclockwise':'Clockwise'))
},stir,stir]})

make('🍉','Picnic slices','watermelon fruit slice picnic knife summer beach',
'We bought an entire watermelon for two people and carried it to the dunes in a beach towel. You gave me the slice with the most seeds because I was losing our distance contest so badly.',
'The picnic basket needs six half moons of melon.',
'The pilot passes around the slices on a striped towel.',
'Swipe across all three melons along the dotted guides. Start outside one edge and finish beyond the other.',
({r,l,w,o,c,s,a})=>{
let m=[[191,115,0],[443,122,-.95],[313,270,.68]],p=0,b,q,n=0
function cut(x,y){
if(!b)return
q=[x,y]
let [X,Y,A]=m[p]||[],f=([x,y])=>(x-X)*cos(A)+(y-Y)*sin(A),h=([x,y])=>abs((y-Y)*cos(A)-(x-X)*sin(A))
if(f(b)*f(q)<0&&min(abs(f(b)),abs(f(q)))>53&&h(b)+h(q)<84){b=null;a(X,Y,++p===3)}
}
return [(t,d)=>{
r(88,14,456,335,'#ffbd86',29)
each(p,i=>w('✓',43,62+66*i,35,M))
each(14,i=>l(98+i*33,21,98+i*33,340,'#ffcfa1',3))
m.forEach(([x,y,k],i)=>{
c.save();c.translate(x,y);c.rotate(k)
for(let j of [-1,1]){
c.save();c.translate(0,j*(p>i?10:0));c.scale(1,j)
for(let [R,col]of [[62,'#159e6f'],[55,M],[48,'#f15661']]){
c.fillStyle=col;c.beginPath();c.arc(0,0,R,0,PI);c.fill()
}
each(4,h=>o(35*cos(.45+.75*h),35*sin(.45+.75*h),3,I));c.restore()
}
if(i===p){l(-81,0,81,0,I,3);each(11,j=>o(-80+16*j,0,4+sin(t*6-j),W))}
c.restore()})
if(b)l(...b,...q,W,5)
s(p+' / 3 melons • Slice in either direction')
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
r(51,24,519,209,I,21);r(58,32,505,192,'#f6c4a4',16)
each(4,i=>{
v[i]=max(0,v[i]-d)
let x=129+i*122,y=v[i]?134:153+sin(t*6+i)*9
r(x-48,y+21,96,45,[R,M,B,O][i],18)
animal(x,y,(i+n)%3,1.18)
if(v[i]){
w('♥',x,65,33+sin(t*7)*4,R)
r(x-39,205,78,8,I,4);r(x-39,205,78*min(v[i]/4,1),8,M,4)
}else{
l(x-22,y-4,x+22,y-4,I,10)
w('z',x+23,y-51,26,I)
}
})
button(312,293,'Snap',v.every(x=>x>0)?M:W,162)
each(n,i=>{let x=430+i*45;r(x-20,253,42,65,W,6);animal(x,284,i,.51)})
if(f)r(50,24,520,209,'rgba(255,255,255,'+f*2.5+')',20)
s(m?'Wake the sleepy ones first':n+' of 3 photos • '+v.filter(Boolean).length+' ready')
},(x,y)=>{
if(y<239){
let i=cl(round((x-129)/122),0,3)
v[i]=(E?6:4)-n*.5+i*.24+extra;m=0
}else if(v.every(x=>x>0)){v.fill(0);extra=m=0;f=.22;a(308,137,++n===3)}
else{m=1;extra=min(5,extra+.8)}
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
r(315-d,y,d*2,66,k>j?petal[j]:d===m[j]?M:'#cd694e',15)
r(319-d,y+5,d*2-8,11,d===m[j]?W:'#f5b687',6)
each(4,k=>o(315+sin(t+k*1.57)*d*.83,y+37,5,'#ffdfad'))
if(k<0)for(let z of [-1,1])l(315+z*m[j],y+3,315+z*m[j],y+55,W,5);else if(j<k)w('✿',315,y+31,55,I)
})
if(k<0)s(v.filter((u,j)=>m[j]===u).length+' / 4 bands shaped')
else if(k<4){
u=sin(t*1.8+offset)*m[k]*.83
let y=70+k*62,h=E?42:28
r(315-h,y-30,h*2,60,W,9)
w('✿',315+u,y,46,abs(u)<h?'#1c764a':I)
s('Tap when centered • '+k+' / 4 flowers')
}
},(x,y)=>{if(k>=0){if(abs(u)<(E?42:28)){offset+=2.2;u=300;a(315,70+k*62,++k===4)}return}
i=cl(floor((y-39)/62),0,3);drag(x,y)},drag,()=>i=-1]})
make('🎨','Paintbox window','painting paint mix colors stained glass window rainbow art',
'In that tiny attic with the low ceiling we picked three different blues for one wall. You pressed your painty palm against mine to make the fourth. We left our handprints behind the door when we moved out.',
'The pilot needs three new colors to finish the window.',
'Colored light spills across the floorboards.',
'Mix two different paint pots to match each window. A wrong shade rinses clean, so try another pair.',
({r,o,w,l,s,a})=>{
let col=[R,'#467ae5','#ffdf65'],go=['#a14aa8','#ff8b38','#55ba82'],k=-1,n=0,wrong=-1
return [(t)=>{
each(3,i=>{
let x=154+i*149,y=119
r(x-66,90,132,128,I,9);r(x-60,95,120,117,i<n?go[i]:'#624056',8)
o(x,y,68,I);o(x,y,60,go[i])
each(8,j=>l(x,y,x+61*cos(Q*j/8),y+61*sin(Q*j/8),I,4))
o(x,y,33,I)
if(i<n)each(8,j=>o(x+48*cos(Q*(j+.5)/8),y+48*sin(Q*(j+.5)/8),5+2*sin(t*5+j),W))
w(i<n?'✓':n===i?'★':'',x,y,45+sin(t*5)*3,W)
r(x-58,178,116,33,I,6);w(['Purple','Orange','Green'][i],x,195,22,W)
r(x-60,245,120,70,k===i?M:I,19);r(x-52,252,104,54,col[i],15)
w(['Red','Blue','Yellow'][i],x,280,22,i===2?I:W)
})
s(n+' / 3 • '+(wrong>=0?'Try a different pair':k<0?'Choose a color':['Red','Blue','Yellow'][k]+' + ?'))
},(x,y)=>{
if(y<211)return
let i=cl(round((x-154)/149),0,2)
wrong=-1
if(k<0||k===i){k=i;return}
let j=k+i-1;k=-1
if(j===n)a(x,y,++n===3);else wrong=j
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
l(72,-72,72,72,I,3);l(72,-72,x,0,I,3);l(72,72,x,0,I,3)
if(done){o(46,0,12,W);o(46,0,6,O)}
else if(i===n){o(x,0,24+3*sin(t*6),I);o(x,0,15,O)}
c.restore()
})
o(304,177,27,I);w(v===1?'✓':'✿',304,177,33,v===1?M:W)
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
'Fit each missing gear. Tap the wheel that will just touch both neighbors. Repair four clocks.',
({o,l,w,r,s,a})=>{
let n=0,h=0,p=-1,b=[2,0,1,2],z=[22,44,66]
function gear(x,y,d,t,col){
let teeth=round(d/2)
each(teeth,i=>{let k=t+i*Q/teeth;l(x+cos(k)*(d-9),y+sin(k)*(d-9),x+cos(k)*(d+3),y+sin(k)*(d+3),col,9)})
o(x,y,d-4,col);o(x,y,d*.66,I)
each(4,i=>{let k=t+i*Q/4;l(x,y,x+cos(k)*d*.75,y+sin(k)*d*.75,col,7)})
o(x,y,11,W);o(x,y,5,I)
}
return [(t,d)=>{
let j=b[n%4],u=z[j],ok=p===j
r(66,6,477,174,I,53)
for(let q of [-1,1])gear(302+q*(57+u),93,57,q<0||ok?t:0,M)
if(p>=0)gear(302,93,z[p],ok?-57*t/u:0,ok?O:R)
else w('?',302,92,31,W)
each(4,i=>{o(86+427*(i%2),27+131*floor(i/2),10,i<n?M:'#ad6d45');l(81+427*(i%2),26+131*floor(i/2),91+427*(i%2),30+131*floor(i/2),I,3)})
each(3,i=>{let x=144+164*i;o(x,269,77,I);gear(x,269,z[i],.3*sin(t+i),O)})
s('Clock '+min(n+1,4)+' of 4 • '+(p<0?'Choose a wheel':ok?'Tick tock':p>j?'Too big':'Too small'))
if(ok&&(h-=d)<=0){p=-1;a(302,92,++n===4)}
},(x,y)=>{if(y>183&&p!==b[n%4]){p=cl(round((x-144)/164),0,2);h=.85}}]})
make('🎆','Firework florist','fireworks festival sparks celebration new year lights night',
'The fireworks started while we were still in line for dumplings. You lifted the lid of the takeout box so we could watch them reflected in the shiny foil. I remember the smell of sesame oil every New Year now.',
'The festival needs one spark to set off each chain of fireworks.',
'The pilot saves the biggest bloom for the walk home.',
'Light both firework displays. Tap sparks to burst nearby stars as well. See how few taps you need.',
({w,o,l,c,s,a})=>{
let v=[[102,104],[182,136],[244,80],[373,86],[461,122],[526,60],[148,279],[222,235],[297,290],[379,256],[476,248]],b=[],n=0,show=1,hits=0,wait=0
return [(t,d)=>{
v.forEach(([x,y],i)=>{
let k=[O,M,P][i%3]
if(!b[i]){
o(x,y,26,I);w('✦',x,y,39+6*sin(4*t+i),k)
}else if(b[i]>0){
let z=b[i]+=d,rad=112*sin(min(1,z)*1.57)
if(z>.78){b[i]=-1;n++;if(n===v.length)wait=.9;a(x,y,show===2&&n===v.length)}
each(18,j=>{let u=j*Q/18,h=cos(u),q=sin(u)
l(x+rad*h*.8,y+rad*q*.8,x+rad*h,y+rad*q,k,4)
o(x+rad*h,y+rad*q,3,W)})
v.forEach(([u,h],j)=>{if(!b[j]&&near(u,h,x,y,rad))b[j]=.01})
}else w('✦',x,y,20,W)
})
if(wait>0&&show===1&&(wait-=d)<=0){show=2;b=[];n=0;v=[[100,158],[188,143],[255,91],[343,76],[407,140],[483,109],[211,276],[291,261],[367,291],[439,251],[518,268]]}
s('Show '+show+' / 2 • '+n+' stars • '+hits+' taps')
},(x,y)=>{
let j=v.findIndex(([u,h])=>near(x,y,u,h,47))
if(j>=0&&!b[j]){b[j]=.01;hits++}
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
each(16,i=>{l(L-47,18+20*i,L-47,28+20*i,W,3);l(H+44,18+20*i,H+44,28+20*i,M,3)})
each(4,i=>{
let y=Y(i),p=Y(m[i])
if(v[i]){l(L,y,H,p,I,12);l(L,y,H,p,u[i],7)}
for(let [x,d] of [[L,y],[H,p]]){
o(x,d,33,k===i?O:I);o(x,d,26,I);w(v[i]?'✓':z[i],x,d,31,u[i])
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
({r,l,w,o,a,s})=>{
let X=302,Y=88,J=0,b=[0,0,0,0,0,0],n=0,h=0
function aim(x,y){X=cl(x,146,469);Y=cl(y,75,285);J=1}
return [(t,d)=>{
r(108,52,396,276,I,60);r(117,59,378,258,'#ffc57a',52);r(126,66,361,31,'#ffeac3',13)
each(11,i=>o(150+i*31,96+4*sin(t*4+i),18,'#ffeac3'))
each(18,i=>o(156+i*18,276-(i*86+t*27)%190,4,W))
let ice=[0,1,2].map(i=>[195+110*i+49*sin(t+i),172+67*cos(1.7*t+i*2)])
let jam=ice.some(([x,y])=>near(X,Y,x,y,37))
b.forEach((p,i)=>{
let x=196+110*(i%3)+31*cos(t+i),y=134+110*floor(i/3)+28*sin(t*1.4+i)
if(J&&near(x,y,X,Y,44)&&!jam&&p===0){b[i]=.01;a(x,y)}
if(p>0&&p<1){b[i]+=d*1.8;x=X;y=Y*(1-p);if(b[i]>=1)a(X,28,++n===6)}
if(p<1){o(x,y,23,I);o(x-8,y-8,6,W)}
})
ice.forEach(([x,y])=>{r(x-24,y-24,48,48,'#cbfaffcc',10);l(x-13,y-11,x,y-11,W,6)})
each(6,i=>{o(531,64+46*i,17,I);if(i<n)w('✓',531,64+46*i,22,M)})
l(X,0,X,Y,R,24);l(X-5,0,X-5,Y,W,5);o(X,Y,13,jam?R:I)
s(n+' / 6 • '+(jam?'Ice in the way':'Drag to sip'))
},aim,aim,()=>J=0]})
})();


;family=5;
;(function(){
const W='#fff6dc',B='#35243d',Y='#ffd65b',P='#fa7c88',L='#96e19a',C='#8ee9fb',S='#875244',A='#348670'
const {sin:s,cos:k,abs:a,hypot:h,min,max}=Math,N=(n,f)=>Array.from({length:n},(_,i)=>f(i)),cl=(x,l,r)=>max(l,min(x,r))
function wild(title,icon,tags,example,story,ending,goal,target,setup){
 add({title,icon,tags,example,story,ending,goal,build(g){
 const {rect:r,dot:d,text:q,line:l,pilot:p,fx,tone,say}=g
 let t=0,n=0,done=false,dx=50,px=50,last=-5
 function joy(x,y){fx(x,y,Y);tone(66+n%8);dx=cl(x,30,570);last=t}
 function score(x,y,msg){if(done)return;joy(x,y);n++;say(n+' / '+target+'  ·  '+msg);if(n>=target){done=true;g.win()}}
 function chip(x,y,v,z=B){let w=21+v.length*13;x=cl(x,w/2+3,597-w/2);r(x-w/2,y-17,w,34,z,15);q(v,x,y,21,W)}
 function ring(x,y,m,j=W,b=4){let c=g.c;c.beginPath();c.arc(x,y,m,0,7);c.strokeStyle=j;c.lineWidth=b;c.stroke()}
 function eyes(x,y,m=1){for(let i of [-1,1]){d(x+i*9*m,y,3*m,B);d(x+i*14*m,y+6*m,3*m,P)}d(x,y+3*m,2*m,S)}
 function pet(x,y,z=W,m=1,j=S){
 for(let i of [-1,1]){d(x+17*m*i,y-13*m,12*m,j);d(x+11*m*i,y+21*m,8*m,j)}
 d(x,y+8*m,21*m,z);d(x,y-4*m,23*m,z);eyes(x,y-5*m,m)}
 function bloom(x,y,z=P,m=1){N(6,i=>{let u=i*1.047+t*.45;d(x+k(u)*16*m,y+s(u)*16*m,13*m,z)});d(x,y,11*m,Y);d(x-3*m,y-3*m,4*m,W)}
 function pond(y){r(0,y,600,360-y,'#185486b8');N(22,i=>{let x=i*127%620+8*s(i+t);r(x,y+7+i*39%(344-y),20+9*s(t+i),3,'#a7f9ff83',2)})}
 let z=setup({g,r,d,q,l,p,fx,tone,say,joy,score,chip,ring,eyes,pet,bloom,pond,get n(){return n}})
 const act=f=>(x,y)=>{if(!done&&f)f(x,y)}
 return {draw(u,b){t=u;z.draw(u,b);if(!z.own){px+=cl(dx-px,-b*260,b*260);p(px,346-14*s(cl((t-last)*7,0,3.14)),1,a(dx-px)>4?'run':t-last<.65?'cheer':'idle',dx<px?-1:1)}},tap:act(z.tap),move:act(z.move),up:act(z.up)}
 }})
}
wild('The quiet pier','🎣','fishing fish lake pier river camping',
'At the end of the dock, you put your jacket under my knees so I could see the fish. An hour went by without a bite. Walking home with our empty bucket, you asked if I wanted to go again tomorrow.',
'Three bright fins are trailing our balloon in the lake.','The little fish race our basket all the way to shore.',
'Tap the water to cast. Wait until the float dips and says Reel, then tap again. Catch three fish.',3,
u=>{
 let {d,r,l,p,pond,score,say,chip}=u,x=0,v=0,y=0,jump=0,jx=0
 return {own:true,tap(X){if(!x){x=cl(X,204,552);v=0;say('Watch the float…')}else if(v>=1.3){jump=1;jx=x;score(x,y,'Catch and release');x=0}else say('Almost! Wait for the dip.')},
 draw(t,b){
 pond(123);N(8,i=>d(23+i*77,329+6*s(i+t*3),5,C));r(0,102,138,24,S,7);N(6,i=>r(i*23,101,20,7,Y,3));r(95,123,20,50,S);p(90,103,1.2,x?'throw':'idle');l(98,75,177,27,B,6)
 v+=b;let bite=v>=1.3,fish=(x||390)+(!x?115*s(t):max(0,115-89*v));y=158+6*s(t*4)+(bite?27:0)
 l(177,27,x||206,x?y:94,W,2)
 if(x){d(x,y,13,P);r(x-10,y-5,20,7,W);chip(x,111,bite?'Reel!':'Wait',bite?A:B)}
 else chip(325,153,'Tap to cast')
 let f=234+8*s(t*4);if(jump>0){fish=jx+42*s(jump*6.28);f-=142*s(jump*3.14);jump-=b*1.35};d(fish+27,f+6*s(9*t),12,Y);r(fish-25,f-14,45,30,[P,C,Y][u.n%3],15);d(fish-14,f-3,4,B);d(fish-28,f-12,4,W)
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
 draw(t,dt){sky.forEach((v,i)=>{r(158+i*150,13,134,72,i===tool?Y:B,26);q(v,225+i*150,50,41)})
 m.forEach((v,i)=>{let x=i*200+100,y=256-v*32
 l(x,273,x,y,A,10);N(v,j=>l(x,251-j*25,x+(j%2?21:-21),237-j*25,L,12))
 r(x-50,260,100,56,S,13);r(x-60,252,120,18,'#ec9471',9)
 if(v===4)bloom(x,y,[W,P,C][i],1.27)
 else q(sky[(i+v)%2],x,y-26+4*s(t*4),44)
 });clouds=clouds.filter(a=>(a.t+=dt)<.74);clouds.forEach(({x,y,w,t})=>N(9,i=>d(x+(w?34:50)*s(i*4),y+(w?118*t-106:58*k(i*4)*t),5-4*t,w?C:Y)))}}})
wild('A bath for Mochi','🐶','dog puppy muddy pet bath grooming bubbles puppy',
'At the trailhead, Mochi shook wet dirt across the front of your new shirt. You took one look at my horrified face and hugged him. The three of us smelled like pond water on the bus home.',
'Our smallest passenger has brought half a mud puddle aboard.','Mochi shakes off the last drop on our clean sleeves.',
'Rub each muddy spot into bubbles, then rinse the puppy with the shower. Tap repeatedly or drag.',7,
u=>{
 let {r,d,q,pet,score,chip}=u,a=[[214,101],[369,95],[302,144],[236,194],[378,199],[301,220]],x=475,y=171,wash=0
 function rub(X,Y){x=X;y=Y;if(u.n<6){a.forEach(([i,j],b)=>{if(i&&h(x-i,y-j)<49){a[b][0]=0;score(i,j,'Mud washed off')}})}
 else if(x>433&&!wash)wash=1}
 return{tap:rub,move:rub,draw(t,b){let j=143+3*s(5*t+wash*45)
 pet(300,j,'#f6bd79',4);a.forEach(([x,y])=>{if(x){d(x,y,26,S);d(x+15,y-18,10,S)}else d(300+88*s(y),y-50*(t%1),19,'#fff9')})
 r(110,242,380,75,C,30);N(11,i=>d(134+i*33,244+6*s(i+t*4),22,W))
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
'Tap to aim the lens. Keep the owl inside until the ring fills, then tap the camera. Take three portraits.',3,
u=>{
 let {r,d,l,q,eyes,ring,score,say}=u,x=298,y=177,f=0,bx,by
 return{tap(X,Y){if(X>464&&Y>230){if(f>=.99){score(bx,by,'Portraits');f=0}else say('Keep the lens on the owl until it turns gold.')}
 else{x=X;y=Y}},
 draw(t,b){let i=u.n;bx=295+156*s(.54*t+i*3);by=123+53*k(.85*t+i*5)
 l(bx-65,by+34,bx+80,by+33,S,11);d(bx,by,38,[S,'#b88c65','#63597e'][i%3]);for(let j of [-1,1]){d(bx+j*20,by-27,13,S);d(bx+j*12,by-5,15,W)}eyes(bx,by,1.2)
 if(f<.99)f=cl(f+b*(h(x-bx,y-by)<76?1.65:-.48),0,1)
 ring(x,y,76,B,8);ring(x,y,76,f>=.99?Y:W,4)
 let c=u.g.c;c.beginPath();c.arc(x,y,69,-1.57,-1.57+f*6.28);c.lineWidth=8;c.strokeStyle=Y;c.stroke()
 N(u.n,i=>{r(17+i*61,15,55,63,W,5);r(21+i*61,19,47,42,B);d(44+i*61,41,16,'#b88c65');eyes(44+i*61,43,.85)});r(470,240,112,100,f>=.99?Y:B,26);q('📷',526,286,55)
 }}})
wild('Low tide treasures','🐚','beach shells sand coast sea ocean beachcombing bucket collecting',
'Below the old lifeguard tower we made a rule that we could only take the prettiest shell home. You picked a chipped one with a tiny spiral inside. I still put it in my coat pocket before long trips.',
'Our favorite shells are hiding under the tide.','A scallop shell joins the treasures tucked in our basket.',
'Mark a rectangle with two opposite corners. Gather shells inside it, but leave the crabs alone.',6,
u=>{
 let {r,q,say,score,pond}=u,box,trace=0,corners,list=[[112,72],[272,64],[493,82],[129,245],[302,259],[475,232]],crabs=[[381,135],[207,168]]
 return {tap(x,y){if(!box){u.tone(63);return box=[x,y]}
 let [i,j]=box,test=([a,b])=>(a-i)*(a-x)<=0&&(b-j)*(b-y)<=0;corners=[min(x,i),min(y,j),a(x-i),a(y-j)];trace=.5;box=null
 if(crabs.some(test))return say('A crab lives here. Try a smaller patch.')
 let n=list.length;list=list.filter(o=>{if(!test(o))return true;score(...o,'Shells');return false})
 if(n===list.length)say('Tap above a shell, then below it on the other side.')},
 draw(t,b){r(0,0,600,360,'#ffc6749e');pond(298+7*s(t*2));if((trace-=b)>0)r(...corners,'#fff9')
 N(38,i=>u.d(i*153%600,i*173%292,3,W));if(box){let [i,j]=box;u.l(0,j,600,j,B,2);u.l(i,0,i,360,B,2);u.d(i,j,11,P)}
 list.forEach(([x,y])=>{y+=3*s(x+t*2)
 N(7,i=>{let a=(i-3)*.34;u.l(x,y+18,x+30*s(a),y+16-31*k(a),i%2?P:'#f6b395',13);u.d(x+30*s(a),y+16-31*k(a),4,W)})
 r(x-13,y+13,26,12,W,6)})
 crabs.forEach(([x,y])=>{let z=y+3*s(t*4+x)
 for(let j of [-1,1]){u.l(x,z,x+j*30,z-13,P,7);u.d(x+j*30,z-17,10,P);N(3,i=>u.l(x+j*13,z,x+j*(21+i*4),z+7+i*5+k(t*6+i)*3,'#ca5055',4))}
 r(x-23,z-14,46,28,'#ef5362',13);u.eyes(x,z-2)})
 u.chip(307,330,box?'Other corner':'First corner')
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
 if(dest>=0){let [a,b]=flowers[dest];N(6,i=>d(x+(a-x)*i/6,y+(b-y)*i/6,3,Y))};let j=y-29+5*s(t*7);for(let i of [-1,1])d(x-8+i*7,j-13+s(32*t)*4,10,W)
 u.r(x-22,j-11,44,25,Y,14);u.r(x-9,j-11,8,25,B);d(x+11,j-3,3,B);N(load,i=>d(x-26-i*14,j,6,Y))
 }}})
wild('To the breakers','🐢','turtle turtles coastal rescue ocean sea crossing hatchlings sand',
'We got up before sunrise on the last morning at the beach. You stood quietly beside me in the cool sand while the last tiny turtle made it to the surf. I was glad you knew when to stop taking photos.',
'A hatchling needs a path through the drifting logs.','The tide carries our little traveler back to the reef.',
'Tap anywhere to move up one row. Wait for a gap between drifting logs. A bump only sends you back one row.',5,
u=>{
 let {r,d,q,pond,say,joy}=u,lane=0,y=316,v=0,X=i=>((v*(49+i*7)+159*i)%714)-57
 return{tap(){if(lane>=5||a(316-lane*55-y)>2)return
 if(lane<4&&a(X(lane)-300)<91){if(!u.g.easy)lane=max(0,lane-1);say('Log ahead. Wait for a gap.');return}
 lane++;joy(300,y);say(lane+' / 5  ·  Toward the sea')},
 draw(t,b){v+=b;pond(16);r(0,299,600,61,'#fbc985')
 N(4,i=>{let x=X(i),j=261-i*55;r(x-53,j-13,106,26,S,13);d(x+40,j,10,'#dea165');d(x+40,j,5,S);lilypad(x-24,j-10);function lilypad(a,b){u.l(a,b,a-9,b-17,L,8);u.l(a,b,a+7,b-20,A,9)}})
 if(lane<5){let ok=lane===4||a(X(lane)-300)>=91;u.chip(495,314,ok?"Swim!":"Wait",ok?A:B);if(ok)u.ring(300,261-lane*55,27+s(6*t)*3,Y)}
 y+=cl(316-lane*55-y,-b*250,b*250)
 for(let i of [-1,1])for(let j of [-1,1])d(300+i*21,y+j*11+s(t*8+i)*5,8,L)
 d(300,y-20,11,L);d(300,y,21,A);d(300,y,14,L);d(300,y,9,A)
 if(y<=41&&lane===5){lane++;u.g.win()}
 }}})
wild('The fox in the stars','🌌','sky stars constellations night astronomy moon stargazing rooftop',
'On the roof above your apartment you traced a fox in the stars with my finger. The ears were obvious, the tail a bit of a stretch. Now I look for its face whenever I get home late.',
'The night fox has lost its outline in a cloud.','Two bright ears point us toward the next stretch of sky.',
'Join the stars from 1 to 8 to draw the night fox. Tap each star or slide along the trail.',8,
u=>{
 let {l,r,d,q,ring,score,say}=u,pts=[[303,290],[151,169],[120,55],[222,104],[361,104],[480,55],[447,169],[303,196]]
 function trace(x,y){let j=pts.findIndex(([a,b])=>h(a-x,b-y)<47)
 if(j===u.n){score(...pts[j],'Stars joined')}
 else if(j>u.n)say('Find star '+(1+u.n)+' next.')}
 return {tap:trace,move:trace,draw(t){r(0,0,600,360,'#201440ba')
 N(90,i=>d(3+i*137%593,i*93%354,1.8+s(t*4+i),W));let star=t*113%940-165;l(star,star*.28,star-51,star*.28-14,'#fff8',3);d(star,star*.28,4,Y)
 for(let j=1;j<pts.length;j++){let b=j===7?0:j-1;l(...pts[b],...pts[j],j<u.n?Y:'#aca5df86',j<u.n?6:3)}
 if(u.n>=7){l(...pts[6],...pts[0],Y,6);l(...pts[1],...pts[6],C,3);for(let i of [-1,1])d(300+i*72,195,8,W)}
 pts.forEach(([x,y],i)=>{if(i===u.n)ring(x,y,33+4*s(5*t),Y);d(x,y,23,i<u.n?Y:B);q(i<u.n?'✦':String(i+1),x,y,27,i<u.n?B:W)})
 }}})
wild('Under the oak','🐿️','autumn acorns forest treasure park squirrels leaves picnic',
'At the park near your old school, a squirrel hid an acorn right between our shoes. We finished our lunch without moving our feet. You took the long way around the bench so you wouldn’t disturb his hiding spot.',
'A squirrel forgot where she buried two winter snacks.','She tucks one acorn into each cheek and bounds home.',
'Tap leaf piles to search. Each clue counts the steps up, down or sideways to the hidden acorn. Find both.',2,
u=>{
 let {r,q,d,chip,say,score}=u,seen={},goal=12
 const dist=i=>a(i%6-goal%6)+a((i/6|0)-(goal/6|0))
 return {tap(x,y){let b=Math.round((x-80)/87),j=Math.round((y-109)/84),i=j*6+b
 if(b<0||b>5||j<0||j>2)return
 if(!dist(i)){score(x,y,'Acorns found');seen={};goal=4}
 else{seen[i]=dist(i);say(seen[i]===1?'One step away! Check a neighboring pile.':seen[i]+' steps away. Try another pile.');u.tone(73-seen[i])}},
 draw(t){r(24,67,552,251,'#5d31489f',26);q('🐿️',196,35+4*s(t*6),57);N(u.n,i=>{r(421+i*41,32,25,28,S,12);r(417+i*41,22,33,15,Y,8)})
 chip(323,36,u.n+' / 2 acorns')
 N(18,i=>{let x=80+i%6*87,y=109+(i/6|0)*84
 d(x,y,36,seen[i]?seen[i]===1?Y:W:'#743e2d')
 if(seen[i])q(String(seen[i]),x,y,31,B)
 else{q('🍂',x-9,y+1,46);q('🍁',x+9,y+s(i+t*3)*4,40)}
 })}}})
wild('The radish raid','🐰','rabbits bunny vegetable farm garden carrot burrow critter',
'On our first visit to the community garden, a rabbit sat in the middle of the lettuce like a tiny landlord. You offered him a radish and announced we were all paid up through June.',
'A sleepy mole keeps turning up for the rabbits’ breakfast.','Everybody gets a radish and the mole goes back to bed.',
'Give six rabbits a radish by tapping their long ears as they pop up. Let the round little moles sleep.',6,
u=>{
 let {d,r,q,pet,say,score}=u,v=0,m=0,f=0,spots=N(6,i=>[110+i%3*190,123+(i/3|0)*150])
 return {tap(x,y){let j=spots.findIndex(([i,b])=>h(i-x,b-y-42)<75)
 if(j===m){score(x,y,'Rabbits fed');v=0;f++;m=(m+f%3+1)%6}
 else if(j!==-1)say('Look for two long pink ears!')},
 draw(t,b){v+=b*(.56+u.n*.04)
 if(v>1){v=0;m=(m+5)%6}
 spots.forEach(([x,y],i)=>{r(x-62,y-23,124,46,S,24);r(x-55,y-20,110,35,B,19)
 if(m===i||i===(m+2)%6){let a=y-25*min(1,v*6,(1-v)*6)
 if(i===m){for(let j of [-1,1]){r(x+16*j-10,a-71,20,55,W,10);r(x+16*j-5,a-66,10,42,P,5)}pet(x,a,W,1.27,W)}
 else pet(x,a,'#92725e',1.15,S)}
 r(x-61,y+9,122,15,A,8);N(8,k=>d(x-54+k*15,y+16,8,L))})
 radish(300,331);function radish(x,y){u.l(x,y-9,x+10,y-24,L,6);u.l(x,y-9,x-6,y-24,A,7);u.d(x,y,17,P);u.d(x-6,y-6,5,W);u.l(x,y+13,x-5,y+24,P,3)}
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
 for(let i of [-1,1]){let z=16+8*s(t*15)
 d(168,y+i*z,23,'#5d57a4');d(168,y+i*z,18,C);d(155,y+i*z,10,W);d(188,y+i*z,9,'#7a8ff1')}
 u.r(155,y-6,40,12,B,6);d(194,y-3,7,B);d(196,y-4,2,W)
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
 if(y>=213&&y<=232&&v>0&&a(x-c)<71){v=-365;w=cl(w+(c-x)*1.6,-188,188);if(a(w)<79)w=106;score(x,245,'Bounces')}
 if(y>334){run=false;c=x;y=74;v=0;say('Tap to serve again. Your bounces still count.')}}
 let j=267+3*s(4*t);r(x-39,j-5,78,54,'#8195ad',32);d(x,j-4,37,'#b3cada');eyes(x,j-4,1.8);d(x,j-29,10,B)
 for(let i of [-1,1]){l(x+i*8,j-25,x+i*58,j-34,W,4);l(x+i*8,j-22,x+i*58,j-15,W,4)}
 N(5,i=>d(c-w*.026*i,y-v*.026*i,9-i*1.55,'#fff9'));d(c,y,24,P);r(c-22,y-8,44,16,W,8);d(c,y,10,Y);l(c,207,c,224,Y,4)
 if(!run)u.chip(323,144,'Tap to serve')
 }}})
wild('Lily pad lunch','🐸','frog frogs creek pond pondlife fishing tadpole reeds flies',
'Down by the creek, we were trying to record the frogs for your little brother. Every time you pressed the button they went silent. The recording is forty seconds of us trying not to laugh and one perfect croak.',
'A green friend on a lily pad has ordered the special.','With a satisfied croak, the frog points out a shortcut.',
'Aim by tapping above the frog. Its tongue shoots straight out. Catch five blue flies, sparing the ladybugs.',5,
u=>{
 const {d,l,r,pond,ring,q,say,score}=u
 let shoot=0,X=0,Y=-1,kick=0,hit=false,bugs=N(5,i=>[66+117*i,72+i%2*78])
 return{tap(x,y){if(shoot>0||y>273)return;kick=0;let z=h(x-300,y-260)||1;X=(x-300)/z;Y=(y-260)/z;shoot=.44;hit=false;u.tone(59)},
 draw(t,b){pond(236);r(195,284,210,44,A,24);r(191,271,218,31,L,19);u.bloom(210,254,W,.67)
 let w=shoot>0?400*s(shoot/.44*3.14159):0
 N(6,i=>{l(8+i*16,338,8+i*16,240+i*13,A,6);d(8+i*16,240+i*13,7,Y)});if(shoot>0){l(300,260,300+w*X,260+w*Y,P,11);d(300+w*X,260+w*Y,12,P);shoot-=b}
 bugs.forEach(([i,j],n)=>{let x=i+33*s(t*1.7+n),y=j+18*s(t*2.8+i)
 if(n===kick-1&&shoot>0)return
 if(n===2||n===4)q('🐞',x,y,44)
 else{for(let a of [-1,1])d(x+12*a,y-9+s(23*t)*5,11,W);d(x,y,15,B);d(x,y,10,C);d(x+7,y-5,3,W)}
 if(!hit&&shoot>0){let a=x-300,v=y-260,f=cl(a*X+v*Y,0,w)
 if(h(a-X*f,v-Y*f)<34){hit=true
 if(n===2||n===4)say('A ladybug! Aim for a blue fly.')
 else{kick=n+1;score(x,y,'Flies caught');bugs[n][1]=223-j}}}
 })
 r(257,241,86,44,L,20);for(let i of [-1,1]){d(300+i*20,239,17,L);d(300+i*20,239,12,W);d(300+i*20+4*X,234,5,B)}
 l(278,259,322,259,A,4)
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
 d(x,y,18,B);d(x,y,14,'#ce9dd9');eyes(x,y,.75)
 }}})
wild('Skates on the floe','🐧','penguins ice skating winter snow sled polar icebergs slide rink',
'The rink near the station rented little plastic penguins to beginners. You insisted we share one even though you could skate backwards. After three slow laps, I realized I had been holding on to your sleeve the whole time.',
'A penguin has lost three scarves in the snow.','Bundled in stripes, the penguin slides home to the colony.',
'Tap along the penguin’s row or column to slide to the edge. Rocks stop you. Collect all three scarves.',3,
u=>{
 let {r,q,l,d,score,say}=u,cell=0,target=0,blocks=[6,13],items=[9,17,1],x=115,y=53
 const xy=i=>[115+i%5*91,53+(i/5|0)*82]
 return {tap(a,b){if(cell!==target)return
 let X=Math.round((a-115)/91),Y=Math.round((b-53)/82),dx=X-cell%5,dy=Y-(cell/5|0)
 if(dx&&dy)return say('Tap in the same row or column.')
 let n=Math.sign(dx)+5*Math.sign(dy)
 if(n)while(target+n>=0&&target+n<20&&(n!==1||target%5<4)&&(n!==-1||target%5>0)&&!blocks.includes(target+n))target+=n
 if(cell===target)say('Try another direction.')},
 draw(t,b){let z=xy(target);x+=cl(z[0]-x,-b*338,b*338);y+=cl(z[1]-y,-b*338,b*338)
 if(x===z[0]&&y===z[1])cell=target
 N(20,i=>{let [v,j]=xy(i);r(v-42,j-38,84,76,i%5===cell%5||(i/5|0)===(cell/5|0)?'#fff5d9':'#bcf2ffdc',13);l(v-27,j+12,v-16,j+1,W,5);if(blocks.includes(i))q('🪨',v,j,50)
 if(items.includes(i)){let a=j+3*s(4*t+i);r(v-22,a-19,44,16,P,6);r(v-5,a-14,16,32,P,5);N(3,j=>r(v-5,a+j*7,16,3,W));if(h(x-v,y-j)<27){items=items.filter(m=>m!==i);score(v,j,'Scarves')}}})
 if(cell!==target)N(4,i=>d(x+(xy(cell)[0]-x)*i/5,y+(xy(cell)[1]-y)*i/5,6-i,C));let j=y+3*s(t*6);r(x-24,j-29,48,57,B,20);d(x,j+10,16,W)
 for(let i of [-1,1]){d(x+10*i,j-12,4,W);d(x+12*i,j+25,7,Y)}r(x-7,j-7,14,8,Y,3);N(u.n,i=>r(x-24,j+1+i*6,48,6,[P,L,Y][i],4))
 }}})
wild('Beaver brook','🦫','beaver river stream pond water nature dam waterfall woods',
'From the old railway bridge we watched a beaver pull a branch twice his size across the stream. You were halfway through a story when he surfaced again. We forgot the end of it and stayed on the bridge until dark.',
'Three ponds below the dam have almost dried up.','The beaver floats a twig past the last full pond.',
'Open each gate, then close it when the water reaches the gold line. Set all three ponds.',3,
u=>{
 let {r,d,l,q,pet,chip,say}=u,v=[0,0,0],on=[0,0,0],held=0,done=false,goal=[65,105,81]
 return {tap(x){let i=cl(Math.floor(x/200),0,2);on[i]^=1;u.tone(on[i]?68:56)},
 draw(t,b){pet(300,42,S,1.1,B);r(294,41,12,13,W,2)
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
const PI=Math.PI,{sin,cos,abs,floor,pow,max,min,round,sqrt}=Math,cap=(v,z=0,h=1)=>min(h,max(z,v)),mix=(a,b,v)=>a+(b-a)*v,smooth=t=>(t=cap(t),t*t*(3-2*t)),ease=t=>1-(1-cap(t))**3;
const ink='#221e39', paper='#fff4d7',red='#f4504f',gold='#ffd069',aqua='#8df6cf',places=['Snowfall Village','Sakura Bay','Paris','Singapore','Alpine Lake','Firefly Hill'], coats=['#f35650','#29a99d','#b283fa','#ec9a25','#4b86db'], skins=['#ffdfb4','#efb182','#ca8359','#a55e41','#754332'];
const str=x=>String(x??''),esc=x=>str(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(i,s)=>{let n=sin(i*185.2+s*75.31)*45672;return n-floor(n)};
const newMoment=()=>({body:'',place:'',id:-1,fixed:false,feel:-1}),blank=()=>({to:'',from:'',pet:0,suit:0,tone:0,place:0,item:0,joke:'',note:'',stops:[newMoment(),newMoment(),newMoment()]});
let instant=false;try{instant=matchMedia('(prefers-reduced-motion: reduce)').matches}catch{}
const charms=['⭐','🍪','🧋','🌷','🍓','🎾','🧸'],charmLabels=['Star','Cookie','Boba','Tulip','Strawberry','Tennis ball','Teddy'];
let draft=blank(),d=draft,saved=false,storeKey='lantern.flight.3',giftOnly=!!payload;
if(!payload)try{let x=JSON.parse(localStorage.getItem(storeKey));
 if(x?.stops?.length===3&&x.stops.every(m=>typeof m.body==='string'&&typeof m.place==='string'&&Number.isInteger(m.id)&&(games[m.id]||m.id===-1))&&['to','from','joke','note'].every(k=>typeof x[k]==='string')&&[x.pet,x.suit,x.tone,x.place,x.item??0].every((n,i)=>Number.isInteger(n)&&n>=0&&n<[4,5,5,6,7][i])){draft=d={...blank(),...x};saved=true}}catch{}
function save(){if(!payload)try{localStorage.setItem(storeKey,JSON.stringify(draft));saved=true}catch{saved=false}
 if(site&&$('saved'))$('saved').textContent=saved?'Draft saved in this browser':'Draft in this tab'
}
let page='',index=0,showAt=0,now=0,frame=0,c,cv,painting,update=null,track=[],audio=null,master=null,muted=false,slow=false,volume=.085;
function wake(){if(muted)return;try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
function tone(n=66,dur=.4,delay=0){
 if(!audio||muted||!Number.isFinite(n))return;try{
 const start=audio.currentTime+delay,f=440*2**((n-69)/12);
 for(let k of [1,2.001,3.004]){let osc=audio.createOscillator(),amp=audio.createGain();osc.frequency.value=f*k;osc.type='sine';osc.connect(amp);if(!master){master=audio.createGain();master.connect(audio.destination)}amp.connect(master);let vol=volume/(k*k);amp.gain.setValueAtTime(.0001,start);amp.gain.linearRampToValueAtTime(vol,start+.009);amp.gain.exponentialRampToValueAtTime(.00005,start+dur);osc.start(start);osc.stop(start+dur+.03)}}catch{}}
function tune(ns,pace=.14){ns.forEach((n,i)=>tone(n,.69,pace*i))}
function rect(x,y,w,h,col,r=0){c.fillStyle=col;if(!r||!c.roundRect)c.fillRect(x,y,w,h);else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,max(0,r),0,PI*2);c.fill()}
function oval(x,y,a,b,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,max(0,a),max(0,b),0,0,2*PI);c.fill()}
function line(x,y,X,Y,col,w=3){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function poly(col,...p){c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()}
function text(s,x,y,size=24,col='#fff',align='center'){c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font='bold '+size+'px system-ui, sans-serif';c.fillText(String(s),x,y)}
function grad(y,h,...colors){let z=c.createLinearGradient(0,y,0,h);colors.forEach((a,i)=>z.addColorStop(i/(colors.length-1),a));return z}
function glow(x,y,r,col='#ffd974'){let a=c.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,col+'b9');a.addColorStop(1,col+'00');rect(x-r,y-r,r*2,r*2,a)}
function star(x,y,r,col=paper){poly(col,x,y-r*1.4,x+r*.22,y-r*.25,x+r,y,x+r*.22,y+r*.25,x,y+r*1.4,x-r*.22,y+r*.25,x-r,y,x-r*.22,y-r*.25)}
function at(x,y,s,fn,a=0,sY=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,sY);fn();c.restore()}
function heart(x,y,s,col=red){at(x,y,s,()=>{['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((r,j)=>[...r].forEach((k,i)=>{if(+k)rect(i-3.5,j-3,1.05,1.05,col)}));rect(-2.5,-2,1,1,'#fff8')})}
let particles=[];
function fx(x=300,y=190,col=gold){for(let i=0;i<16;i++){let a=i*2.4,r=30+Math.random()*125;particles.push({x,y,v:cos(a)*r,u:sin(a)*r-64,t:.55+Math.random()*.32,col})}}
function spray(dt){particles=particles.filter(p=>{p.x+=p.v*dt;p.y+=p.u*dt;p.u+=185*dt;p.t-=dt;if(p.t<=0)return false;star(p.x,p.y,Math.min(p.t*15,4.1),p.col);return true})}
function pilot(x,y,s=1,pose='idle',dir=1,alt=false){
 let run=pose==='run',f=now*14,step=run?sin(f):0,lift=pose==='cheer'?abs(sin(now*5))*5:run?abs(step)*2:1.4*sin(now*3),up=pose==='cheer'||pose==='jump',coat=coats[alt?(d.suit+2)%5:d.suit],skin=skins[alt?(d.tone+1)%5:d.tone];
 at(x,y,s,()=>{c.scale(dir,1);c.translate(0,-lift);let wool=alt?'#593b55':'#652f33';
 for(let k of [-1,1]){let X=k*(6+step*5),Y=-6+min(2,step*k*5)-(pose==='jump'&&k<0?6:0);line(k*5,-14,X,Y,ink,8);rect(X-5,Y,12,7,ink,2);rect(X-3,Y+1,8,2,'#ab6852')}
 rect(-12,-23,24,16,ink,5);rect(-9,-22,18,12,coat,3);rect(-1,-21,3,12,paper);rect(4,-15,4,3,gold);
 for(let i=0;i<7;i++)rect(-12-i*3,-24+sin(i*.75+now*6)*2,4,5,i%3?gold:'#fff0bd');
 for(let k of [-1,1]){let X=k*14+step*4,Y=-12+step*k*4;if(up||pose==='throw'&&k>0){X=18*k;Y=up?-31:-24}
 line(k*9,-20,X,Y,ink,9);line(k*9,-20,X,Y,coat,5);dot(X,Y,4.7,ink);dot(X,Y,3.1,paper)}
 rect(-13,-26,26,5,gold,2);rect(-16,-48,32,25,ink,9);rect(-14,-46,28,21,wool,7);rect(-11,-39,24,14,skin,5);rect(-12,-39,7,6,wool,2);
 for(let k of [-1,1]){rect(3+k*6,-35,2.6,sin(now*2)>.986?1:5,ink,1);rect(2+k*8,-30,4,2,'#e56e6499',1)}
 if(up)rect(2,-30,4,3,ink,2);else rect(2,-29,3,1.4,ink);
 rect(-16,-50,32,12,ink,6);rect(-14,-49,28,8,coat,5);rect(-10,-48,12,2,'#fff7');
 if(alt){rect(-16,-42,33,5,paper,2);dot(-2,-52,5,paper)}
 else for(let k of [-1,1]){let X=2+7*k;rect(X-7,-46,14,10,ink,4);rect(X-6,-45,12,8,'#ed9f37',3);rect(X-4,-44,9,6,'#5794b7',2);line(X-2,-40,X,-43,paper,1.5)}
 })
}
function pet(x,y,s=1,dir=1){
 if(d.pet===3)return;
 let dog=d.pet===1,rabbit=d.pet===2,fur=dog?'#fcce88':rabbit?'#fff5ef':'#ee9654';
 at(x,y,s,()=>{c.scale(dir,1);c.translate(0,-abs(sin(now*5))*2);line(-6,-6,-13,-11,ink,6);line(-13,-11,-13+sin(now*7)*3,-15,paper,4);rect(-10,-15,20,15,ink,5);rect(-8,-13,16,11,fur,4);
 for(let i of [-1,1]){let a=1+i*7;rect(a-3,rabbit?-34:-24,7,rabbit?16:10,ink,3);rect(a-2,rabbit?-32:-22,5,rabbit?13:8,fur,3)}
 rect(-10,-21,23,15,ink,4);rect(-8,-19,19,11,fur,3);
 for(let i of [-1,1]){if(dog)rect(1+i*10-2,-21,6,13,'#754535',3);dot(3+5*i,-14,1.6,ink)}
 dot(3,-11,2,ink);rect(-7,-7,16,3,red,1);rect(-4,-3,4,3,paper);rect(4,-3,4,3,paper)})
}
function lamp(x,y,s=1,on=true){
 at(x,y,s,()=>{if(on)glow(0,0,42);line(-7,-12,0,-20,ink,2);line(7,-12,0,-20,ink,2);rect(-10,-11,20,23,'#6e3230',5);rect(-8,-10,16,20,on?grad(-11,10,'#fff7ab','#ffae44','#ff5439'):'#745967',4);rect(-11,-13,22,4,ink,2);rect(-10,10,20,4,ink,2);if(on)star(0,0,5);line(0,14,0,18,gold,2)})
}
function balloon(x,y,s=1,seen=true,n=0){
 at(x,y,s,()=>{for(let k of [-1,1]){line(k*24,-20,k*48,-105,ink,3);line(k*5,-19,k*19,-84,'#68334a',2)}
 if(seen){pilot(-7,-12,.96,'idle');pet(14,-11,.9)}
 rect(-28,-23,56,29,'#442039',5);rect(-25,-19,50,21,'#b95d34',4);
 for(let i=-22;i<=22;i+=8)rect(i,-19,4,19,'#e99349',1);
 rect(-31,-25,62,7,'#fdb758',3);heart(0,-10,2.3);
 for(let k=0;k<n;k++)lamp((k-1)*19,-1,.61);
 glow(0,-63,34);oval(0,-65,6,10+sin(now*19)*2,paper);
 rect(-21,-82,42,10,ink,3);
 for(let [w,col] of [[74,ink],[71,'#b53a4e'],[61,'#ffaf75'],[51,'#fffae2'],[38,'#f05646'],[18,'#ff8472']]){
 let l=w/74;c.fillStyle=col;c.beginPath();c.moveTo(-17*l,-77);c.bezierCurveTo(-w,-123,-w,-142,-w,-169);c.bezierCurveTo(-w,-249,w,-249,w,-169);c.bezierCurveTo(w,-142,w,-123,17*l,-77);c.fill()}
 for(let i=-2;i<2;i++){let a=i*31;for(let j=0;j<9;j++)dot(a+j*3.8,-155+11*sin(PI*j/8),2.4,gold)}
 oval(-34,-206,12,5,'#fff8');heart(0,-170,5.5,paper);
 rect(-20,-83,40,7,'#ffba52',3)
 },.036*sin(now*1.7))
}


const skies=[
['#171641','#53488c','#ffaca0','#432b59','#98a7e5'],['#57315d','#ed849c','#ffdeb3','#673963','#f9a6ad'],['#332753','#a34370','#ffb766','#432245','#bf6f63'],['#0d2649','#075978','#81ead8','#0f364a','#2095a2'],['#293869','#5693cc','#ffe9be','#2e4468','#529aad'],['#182635','#486b76','#f3c579','#203842','#689576'],['#283862','#467aaa','#f69aa4','#252a4a','#685a92'],['#003853','#157575','#ffc389','#17384e','#307872'],['#673361','#ca6a42','#ffdc89','#542c4d','#dc805c'],['#29274d','#8563c4','#ffc7d6','#3f3068','#c284cf'],['#60486b','#bc8094','#fcd595','#622c4e','#c06768'],['#142f59','#4667a2','#eeafaa','#34314f','#85a3db']
];
function cloud(x,y,s,a){at(x,y,s,()=>{for(let i=0;i<7;i++){let z=i*15;oval(z,-2,21,10+sin(i*2)*4,a);dot(z+4,-4,22-abs(i-3)*5,a)}rect(-18,-11,129,17,a,9)})}
function house(x,y,s,j,col,snow){
 at(x,y,s,()=>{
 let h=45+j%3*7,roof=['#973446','#372547','#2e4e63','#943e42'][j%4];
 rect(-34,-h,68,h,col);rect(-28,-h,6,h,'#ffffff19');rect(17,-h-31,8,22,col);
 poly(roof,-39,-h,0,-h-40,39,-h);poly('#0002',-35,-h,0,-h-30,35,-h);
 for(let k of [-1,1])line(k*38,-h,0,-h-38,snow?'#f4eeff':'#ec996e',snow?7:3);
 for(let i of [-1,1])for(let k of [1,2]){let X=20*i,Y=-16*k-4;glow(X,Y,17);rect(X-5,Y-6,10,12,'#ffc463',1);rect(X-4,Y-6,3,11,'#fff6ba');rect(X-5,Y-1,10,2,col)}
 rect(-7,-25,14,25,'#47273b',2);dot(4,-10,1,gold);
 dot(0,-h-10,6,gold);glow(0,-h-10,15);
 if(snow)rect(-34,-3,68,5,'#dabde5',3)
 })
}
function pine(x,y,s,col,snow){
 at(x,y,s,()=>{rect(-3,-28,6,29,ink);for(let j=0;j<4;j++){let w=23-4*j,Y=-7-j*15;poly(col,-w,Y,0,Y-34,w,Y);if(snow)poly('#c9d1f4',-w+6,Y-9,0,Y-34,w-7,Y-9,0,Y-16)}})
}
function wheel(x,y,s,col,t){
 at(x,y,s,()=>{for(let i of [-1,1])line(i*31,82,0,0,col,7);for(let i=0;i<16;i++){let a=PI*i/8+t*.08,X=cos(a)*69,Y=sin(a)*69;line(0,0,X,Y,col,2);line(X,Y,cos(a+.393)*69,sin(a+.393)*69,gold,2);rect(X-6,Y,12,9,i%2?'#f0746c':'#ffca8b',3);rect(X-4,Y+2,8,4,paper,2)}dot(0,0,8,gold)})
}
function tower(x,y,s,col){
 at(x,y,s,()=>{for(let j of [-1,1]){for(let i=0;i<18;i++){let a=(i**3)/82,b=((i+1)**3)/82;line(j*(2+a),-188+10*i,j*(2+b),-178+10*i,col,4+i*.38);line(j*(2+a),-188+10*i,j*(9+b*.45),-178+10*i,col,2);dot(j*(3+a),-188+i*10,1.32,gold)}}
 for(let i of [3,9,13]){let w=11+i*i*i/82;rect(-w,-188+10*i,w*2,7,col);rect(-w,-188+10*i,w*2,2,gold)}
 line(0,-205,0,-185,col,4);glow(0,-205,16);star(0,-205,5)})
}
function boat(x,y,s,col){at(x,y,s,()=>{poly(col,-20,-6,22,-6,15,0,-12,0);line(0,-32,0,-5,col,2);poly('#fff0ba',-2,-31,-2,-9,-16,-9);poly('#e47962',2,-26,2,-9,15,-9);rect(-8,3,24,2,'#fff5')})}
function bridge(x,y,w,col){
 for(let i of [.24,.76]){let z=x+i*w;rect(z-4,y-62,8,94,col);star(z,y-65,4,gold)}
 for(let j=0;j<39;j++){let r=j/38,u=x+r*w,v=y-(r<.24||r>.76?12+50*min(r,1-r)/.24:14+48*((r-.5)/.26)**2);line(u,y,u,v,col,1);dot(u,v,2,gold)}rect(x,y,w,7,col)}
function windmill(x,y,s,t,col){
 at(x,y,s,()=>{poly('#f2b579',-22,0,-12,-84,12,-84,22,0);poly(col,-18,-80,0,-105,18,-80);rect(-7,-20,14,20,col,6);
 for(let i=0;i<4;i++)at(0,-74,1,()=>{line(0,0,0,-56,col,4);rect(-11,-54,10,36,paper)},t*.52+i*PI/2);dot(0,-74,7,col)})}
function blossoms(x,y,s,col,fol){
 at(x,y,s,()=>{line(0,0,0,-82,col,12);for(let i=0;i<11;i++){let X=sin(i*5)*44,Y=-56-abs(cos(i*5))*39;line(0,-38,X,Y,col,5);dot(X,Y,22,fol);dot(X-3,Y-9,14,'#fff3');for(let j=0;j<5;j++)dot(X+cos(j*5)*14,Y+sin(j*3)*11,2,paper)}})}
function stage(id,t,home=-1,scroll=0){
 const special=home>=0,k=special?[0,1,2,3,4,5][home]:[12,3,11,7,1,8,5,0,10,13,9,2,4,16,15,14,6,14,10,3,11,9,12,5,1,13,8,7,4,16,6,2,0,15,3,2,1,16,0,6,5,7,9,4,8,10,14,11,13,12,15,7,3,10,11,1,8,0,14,2,6,12,16,15,5,4,13,9,0,3,2,9,6,10,1,5,4,12,15,16,14,7,8,13,11,11,8,2,9,5,3,1,15,16,10,0,14,6,4,12,13,7,8,2,3,0][id],
 seed=special?89+home:id+4,
 lang=special?home:(k*5+floor(id/17)*7)%12,[top,mid,end,col,accent]=skies[lang],snow=special?home===0:k===0||k===13||k===4&&id%2===0;
 const rand=i=>rnd(i,seed),p=instant?0:t,town=special||[0,1,2,3,6,7,8,10,11,12,15,16].includes(k);
 rect(0,0,600,360,grad(0,225,top,mid,end));
 let sun=92+rand(744)*403,h=43+rand(53)*73;
 glow(sun,h,84,'#ffda95');dot(sun,h,21+rand(3)*9,'#fff4bb');
 if(lang%3===0){for(let i=0;i<12;i++){let x=i*52-20,Y=sin(i*.61+p*.31)*17;poly('#94ffce17',x,0,x+53,0,x+68,85+Y,x,78+Y)}}
 for(let i=0;i<68;i++){let X=rand(i*5)*600,Y=rand(i+101)*145;dot(X,Y,.4+rand(i)*.85,'#ffffffe0');if(i%10===0)star(X,Y,2+1.4*sin(p*2+i))}
 for(let i=0;i<8;i++){c.save();c.globalAlpha=.16+rand(i)*.17;cloud((rand(i+8)*900+7*p+scroll*.24)%900-170,65+rand(i+17)*107,.4+rand(i+37),paper);c.restore()}
 for(let layer of [0,1,2]){
 c.save();c.globalAlpha=[.24,.45,.75][layer];
 for(let i=-1;i<12;i++){let X=i*74-((scroll*(.2+.14*layer))%74),Y=116+rand(i+49*layer)*(town?58:28)+layer*33-(town?0:49),w=63+64*rand(i+45);poly(col,X-w,253,X,Y,X+w,253);if(snow||k===4||k===13)poly('#eae6ff',X-w*.23,Y+(253-Y)*.23,X,Y,X+w*.27,Y+(253-Y)*.27,X+2,Y+19,X-w*.1,Y+27)}
 c.restore()}
 if(town)for(let i=0;i<30;i++){
 let x=i*24-(scroll%24),y=228-rand(i+34)*((k===3||k===7||k===12)?108:43);
 rect(x,y,25,252-y,col);for(let j=0;j<12;j++)if(rand(j+i*45)>.37&&y+7+floor(j/3)*11<246)rect(x+(j%3)*7+3,y+6+floor(j/3)*11,4,6,j%2?'#ffc88394':'#f2dcbb5e')
 }
 let X=rand(83)>.5?444:139;let S=.85+rand(86)*.32;
 switch(k){
 case 0: for(let i=0;i<10;i++){house(i*71,253,.6+.55*rand(i+57),i,i%2?col:'#794359',true);pine(i*71+28,251,1.3*rand(i+2),col,true)}pine(300,255,2.42,'#155751',true);for(let i=0;i<38;i++)dot(300+sin(i*1.9)*(i+2),103+i*3.7,2,i%3?gold:red);star(300,63,11,gold);break;
 case 1:for(let i=0;i<4;i++)blossoms(i*155+40,251,.8+rand(i)*.4,col,'#ef93ae');rect(X-48,183,95,53,col);for(let j=0;j<4;j++){let w=72-j*11,y=211-j*32;rect(X-w*.5,y-26,w,28,col);poly(col,X-w,y-9,X,y-23,X+w,y-9,X+w-11,y,X-w+11,y);for(let i=-2;i<=2;i++)rect(X+i*w*.17-4,y+3,7,8,gold)}break;
 case 2:tower(X,248,1,col);bridge(155,230,285,col);break;
 case 3:for(let i of [0,1,2]){rect(308+i*46,109,32,131,col);for(let j=0;j<16;j++)rect(310+i*46,117+j*7,27,2,j%3?accent:gold)}rect(280,99,176,15,col,10);rect(300,96,148,3,aqua);wheel(133,164,.94,col,p);break;
 case 4:for(let i=0;i<16;i++)pine(i*40,253,(.3+rand(i)*1.7)*(abs(i-7)+1)/6,col,snow);house(X,252,.76,7,col,snow);break;
 case 5:for(let i of [-1,0,1,2]){oval(50+i*267,260,184,79*rand(i)+30,col);blossoms(50+i*267,223,1.05,col,'#42656a')}break;
 case 6:wheel(X,144,1.27,col,p);for(let j=0;j<4;j++){let x=(X+210+j*91)%615;poly(red,x-49,225,x,166,x+49,225);poly(paper,x-19,225,x,166,x+19,225);rect(x-40,225,80,30,col)}break;
 case 7:bridge(-30,221,665,col);for(let i=0;i<5;i++){let x=((p*58+1320+i*64)%850)-140;rect(x,202,61,18,'#cb4141',4);for(let j=0;j<6;j++)rect(x+j*9+4,205,7,8,paper,1)}break;
 case 8:for(let i=0;i<6;i++){let x=i*112+21;house(x,252,1.43,i,col,false);for(let j=0;j<7;j++)rect(x-49+j*14,201,14,17,j%2?paper:red,3)}break;
 case 9:for(let i=0;i<4;i++)windmill(i*167+50,245,.55+rand(3+i)*.78,p,col);break;
 case 10:for(let i=0;i<10;i++){let x=i*64;rect(x,182,65,67,col);rect(x+9,193,46,55,mid,23)}rect(X-30,108,60,140,col);poly(col,X-38,110,X,54,X+38,110);dot(X,141,20,paper);line(X,141,X+11,141,col);line(X,141,X,126,col);break;
 case 11:poly('#ffe5be',X-25,249,X-11,133,X+11,133,X+25,249);for(let i=0;i<3;i++)rect(X-14-i*4,144+i*35,28+i*8,16,'#d44a50');rect(X-18,113,36,24,col);poly(col,X-23,114,X,94,X+23,114);glow(X,125,44);poly('#fff7b94d',X,125,X+360*cos(p),82,X+360*cos(p),144);break;
 case 12:for(let x of [65,532]){line(x,243,x,87,col,6);for(let i=0;i<12;i++){let l=x-23+i%4*15,b=70+floor(i/4)*12;dot(l,b,6,paper);glow(l,b,19)}}break;
 case 13:line(-40,173,636,43,ink,2);for(let j=0;j<4;j++){let x=(p*24+j*190)%760-65,y=166-x*.192;line(x,y,x,y+17,col);rect(x-18,y+15,36,31,red,9);rect(x-14,y+20,28,14,paper,5)}break;
 case 14:for(let j=0;j<8;j++){let x=rand(j)*600,y=178+rand(j+14)*55;oval(x,y,48,18,col);pine(x+12,y,rand(j)*.9,col,false);rect(x-5,y,11,54,col)}break;
 case 15:for(let j=0;j<6;j++){let x=j*110+21;for(let a of [-1,1])line(x,238,x+a*34,135,col,4);rect(x-6,110,12,146,col);oval(x,126,48,21,col);oval(x,116,47,10,accent);glow(x,138,34)}break;
 case 16:for(let j=0;j<4;j++){let x=j*196+30;dot(x,200,73,col);rect(x-73,200,146,53,col);rect(x-11,128,22,80,mid);line(x,160,x+41,104,ink,20);line(x,160,x+41,104,accent,12);star(x+48,94,7,gold)}break
 }
 const water=[1,2,3,4,6,7,10,11,15].includes(k);
 rect(0,246,600,114,grad(246,360,water?accent:col,top));
 if(water){for(let i=0;i<115;i++){let x=rand(i)*595,y=246+rand(i+22)*96;rect(x+sin(i+p)*6,y,6+rand(i+43)*32,1+rand(i)*2,i%4?'#ffeac348':'#ffc87998')}boat((p*9+rand(5)*680)%690-50,267+sin(p*2)*1.5,.83,col)}
 else for(let j=0;j<76;j++){let x=rand(j)*600,y=254+rand(j+3)*82;line(x,y,x+2,y-6,accent,2);dot(x+2,y-7,1+rand(j+21)*3,snow?paper:j%5?accent:gold)}
 if(!special){
 let group=floor(id/17);
 if(group===0){rect(0,298,600,62,'#b8683c99');for(let i=0;i<3;i++)line(0,306+i*24,600,306+i*24,'#ffdda9aa',2)}
 if(group===2||group===4){for(let j=0;j<6;j++){rect(0,275+j*15,600,15,j%2?'#863e49':'#703543');rect(0,275+j*15,600,1,'#ffce9a88');for(let i=0;i<12;i++)rect(rand(i+43*j)*600,280+j*15+rand(i)*6,24,1,'#fba16455')}}
 if(group===3){for(let x of [0,600]){poly('#ffd8a330',x,0,x*.63+18,351,x*.6+182,351);for(let i=0;i<4;i++)oval(x,0,62-i*12,229-i*20,i%2?'#913b59':'#662043')}}
 if(group===4){for(let j=0;j<14;j++)rect(j*44,0,44,23+rand(j)*14,j%2?'#fff0c7':'#ec6858',8)}
 if(group===5){for(let i=0;i<12;i++)pine(i<6?i*11:600-(i-6)*11,352,rand(i)*1.8,col,snow)}
 }else{
 rect(0,304,600,56,snow?'#ede4ff':'#70404a');for(let i=0;i<8;i++)rect(0,307+i*8,600,2,snow?'#c1bce0':'#512d46');
 for(let x of [36,556]){line(x,305,x,206,col,7);lamp(x,202,1.4)}
 }
 for(let i=0;i<40;i++){let x=(rand(i*23)*600+sin(i+p)*6+600)%600,y=(rand(i*51)*360+p*(snow?18:-9)+720000)%360;
 if(snow)dot(x,y,.7+rand(i+10)*1.8,'#ffffffe6');else if(k===1)oval(x,y,3,1.7,'#fcc9de');else if(i<18&&(k===5||i<5)){glow(x,y,8);dot(x,y,1.7,gold)}}
}


family=6;
add({title:'Five more minutes',icon:'🐈',tags:'kitty cats adopt shelter kitten pet rescue nap couch yarn home',story:'The little window cat wants to play before bed.',ending:'A very tired cat curls up inside the spare mitten.',example:'It was already dark when the orange cat followed us all the way up the stairs. You sat on the cold landing for an hour, trailing a shoelace behind your shoe. We both knew he was staying when you whispered, “Do you think he likes the name Peach?”',goal:'Move the yarn close to the cat. When the cat crouches, hold it still for a pounce. Play four times.',
build(g){
let x=216,y=254,X=413,Y=255,u=0,n=0,j=0,ax,ay,bx,by,nap=0,ang=0,moved=false;
function aim(a,b){if(j||nap>0)return;X=cap(a,68,530);Y=cap(b,165,297);moved=true}
return{tap:aim,move:aim,draw(t,dt){
let D=Math.hypot(x-X,y-Y),w=cap((n+1)*.19);
rect(0,201,600,159,grad(201,360,'#a8584e','#512b45'));
for(let i=0;i<9;i++)line(0,206+i*21,600,206+i*21,'#622e43',2);
for(let i of [0,1]){let z=i?516:84;rect(z-86,102,171,96,'#61223d',24);rect(z-78,111,155,70,'#bf475c',17);rect(z-81,152,163,42,'#f68c70',19);heart(z,133,4,paper)}
oval(300,263,229,90,'#3c253b');oval(300,260,229,88,'#e79164');oval(300,259,219,82,'#ffcf8a');oval(300,259,210,77,'#b95056');
for(let k=0;k<31;k++)star(300+199*cos(.203*k),259+67*sin(.203*k),4,paper);
pilot(74,225,1.95,'throw');
for(let k=0;k<33;k++)dot(108+(X-108)*k/33,177+(Y-177)*k/33+26*sin(PI*k/33),1.8,paper);
if(nap>0){nap-=dt;if(nap<=0){X=x<301?462:135;Y=y>225?176:277;moved=false}}
else if(j){
 j=cap(j+dt*2.16);
 x=mix(ax,bx,j);y=mix(ay,by,j)-79*sin(PI*j);
 if(j>=1){j=0;u=0;nap=.9;g.fx(x,y-37,gold);g.tone(66+2*n);if(++n===4)g.win()}
}else if(moved){
 if(D>119){let v=dt*130;x+=v*(X-x)/D;y+=v*(Y-y)/D}
 if(D<132){u+=dt*(g.easy?1.8:1.3);if(u>=1){j=.01;ax=x;ay=y;bx=X;by=Y}}
 else u=0
}
dot(X,Y,18,ink);dot(X,Y,15,'#6ff0ef');for(let i=-1;i<=1;i++)line(X-9+i*6,Y+9+i*5,X+6+i*6,Y-9+i*5,'#2c8e98',2);
at(x,y+13,1,()=>{
 let f=sin(t*9)*6,k=u>0?6:0;
 c.scale(X>=x?1:-1,1);
 for(let i=0;i<22;i++)dot(-21-i,-20-i*1.28+sin(i*.19+t*6)*5,7,i>16?paper:'#f19448');
 oval(-4,-16,34,18,'#e2773c');for(let i of [-1,1])oval(16+i*14,-4,11,7,paper);
 for(let i of [-1,1])poly('#f39b4f',14+i*24,-39+k,13+i*22,-68+k,13,-44+k);
 oval(14,-35+k,28,22,'#ffaf59');for(let i of [-1,1]){
 dot(14+i*11,-37+k,nap>0?1:4.4,ink);oval(14+7*i,-26+k,9,6,paper);
 for(let a of [0,1])line(14+i*17,-30+k+a*4,14+i*34,-33+k+a*7,ink,1.5)}
 dot(14,-30+k,3,ink)
 });
 if(nap>0)heart(x,y-66,3);else if(u>0){rect(x-33,y-66,66,10,ink,4);rect(x-30,y-64,60*cap(u),6,gold,3)}
 g.say(n+' / 4  ·  '+(nap>0?'Caught it!':u?'Hold still…':moved?'A little closer':'Bring the yarn to the cat'))
}}
}});
add({title:'Room for two',icon:'☂️',tags:'umbrella sharing rain shelter puddle puddles walk walked rainstorm jacket coat held hands kiss hug comfort dancing',example:'Outside the bookstore the rain was coming down sideways. You said the umbrella was “plenty big enough” and tilted it so far toward me that your entire left sleeve went dark. At the crossing I switched sides. You switched the umbrella too.',story:'Two people, one tiny umbrella, and four streets of rain.',ending:'The porch is dry. One of us is still wearing two left gloves.',goal:'Slide the umbrella to keep both travelers dry. Watch the wind bend the rain. Shelter them for 12 seconds altogether.',
build(g){
let x=300,A=0,time=0,run=false,score=0,step=0;
function aim(u){x=cap(u,88,512);run=true}
return {tap:aim,move:aim,draw(t,dt){
 if(run)time+=dt*(g.easy?.64:1);
 let X=300+141*sin(time*.9)+27*sin(time*1.6),gap=46+13*cos(time*2.1),wind=sin(time*.7)*48;
 rect(0,0,600,360,'#1a245058');rect(0,265,600,96,grad(266,360,'#506585','#282343'));
 for(let i=0;i<15;i++)oval((i*53+1200-(time*59)%760)%760-60,290+(i*57%71),66,6,'#edefff25');
 for(let i=0;i<125;i++){let u=rnd(i,61)*620-10,v=(rnd(i,58)*361+t*286)%360;
 if(v<114||v>286||abs(u-x-wind*(v-120)/113)>111)line(u,v,u+wind*.17,v+19,'#bddbf58c',1.6)}
 for(let i of [-1,1]){let z=X+gap*i;oval(z,294,44,6,'#18163565');pilot(z,289+sin(12*t+i)*2,1.43,run?'run':'idle',1,i===1)}
 let safe=abs(X-(x+wind))+gap<(g.easy?158:125);
 at(x,130,1,()=>{
 line(0,0,0,106,ink,9);line(0,0,0,106,'#ffd480',4);line(-3,106,-13,112,gold,7);
 poly('#782944',-134,19,-103,-29,-47,-57,0,-66,47,-57,103,-29,134,19);
 for(let j=0;j<5;j++){let a=-130+52*j;
 poly(j%2?paper:'#ef6059',0,-61,a,16,a+26,4,a+52,16)}
 for(let i of [-1,1])dot(i*129,19,4,red);
 line(0,-63,0,-73,ink,5);heart(0,-24,4,red)
 },-wind*.001);
 let target=x+wind;line(target-108,307,target+108,307,safe?aqua:gold,5);
 if(run&&safe){score+=dt;if(floor(score/3)>step){step++;g.tone(62+step*3);g.fx(X,186,gold)}if(score>=12)g.win()}
 rect(128,13,344,22,ink,11);rect(134,19,332*cap(score/12),10,aqua,5);
 for(let i=0;i<4;i++)heart(175+82*i,24,3.2,i<step?red:paper);
 g.say(floor(score)+' / 12 seconds · '+(!run?'Touch the umbrella to start':safe?'Both dry!':X>target?'Move right':'Move left'))
}}
}});
add({title:'Still awake?',icon:'🌙',tags:'call phone text time zone overseas sleeping fell asleep long distance apart military goodbye video late chat facetime',example:'The sun had just reached my kitchen window when you called to say goodnight. You propped the phone against your water bottle so I could see the glow-in-the-dark stars above your bed. I ate my cereal very quietly and stayed until I heard you snore.',story:'One of us is eating breakfast. The other has to be up in six hours.',ending:'A tiny green light. Finally, you’re both awake.',goal:'Choose a time on the left clock when both hands point to a gold dot. The clocks move together. Find three call times.',
build(g){
let selected=-1,phase=0,angle=0,lock=0;
const plans=[[5,[1,2,3],[3,5,8]],[8,[3,7,10],[0,3,8]],[7,[5,8,9],[3,6,9]]];
function pos(i,j,r=92){return[157+286*j+r*sin(i*PI/6),171-r*cos(i*PI/6)]}
return{tap(x,y){if(lock||phase===3||x>300)return;
 if(Math.hypot(x-157,y-171)<35)return;
 selected=(round(Math.atan2(x-157,171-y)*6/PI)+12)%12;
 let [a,b,c]=plans[phase];angle=selected;g.tone(57+selected);
 if(b.includes(selected)&&c.includes((selected+a)%12)){lock=.97;g.fx(300,302,gold);g.tone(79)}
 },draw(t,dt){
 if(lock){lock=max(0,lock-dt);if(!lock){selected=-1;angle=0;if(++phase===3){g.win();return}}}
 let [a,b,c]=plans[phase];
 for(let j=0;j<2;j++){
 let X=157+j*286;
 dot(X,171,128,ink);dot(X,171,121,j?'#48417b':'#34647a');
 for(let i=0;i<12;i++){
 let [u,v]=pos(i,j),lit=(j?c:b).includes(i);dot(u,v,20,lit?gold:ink);text(i||12,u,v,21,lit?ink:paper)}
 let [x,y]=pos(angle+j*a,j,65);if(selected>=0){line(X,171,x,y,lock?aqua:paper,6);dot(x,y,6,paper)}
 dot(X,171,8,red);text(j?'Them  +'+a+' h':'You',X,23,21,paper)
 }
 pilot(80,353,1.1);pilot(528,353,1.1,'idle',-1,true);
 for(let k=0;k<22;k++)dot(120+17*k,327+sin(k*.75+t*7)*(lock?11:3),3,lock?aqua:gold)
 if(lock)heart(302,319,5);g.say(phase+' / 3 calls · '+(lock?'Connected!':selected<0?'Tap a gold hour on your clock':'Try the other gold hours'))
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
 if(y>289){if(x>300){suggestion='Next patch from the left · '+next();return}suggestion='';temp=[0,2,1,0,1];moves=0;g.tone(51);return}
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
 rect(99,294,186,53,ink,22);text('Reset',192,320,23,paper);rect(317,294,186,53,ink,22);text('Hint',410,320,23,paper);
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
1:'baseball|home run|softball|yankees|red sox|ballpark',2:'golf|putt putt',3:'soccer|football|penalty kick|goalkeeper|world cup',4:'squash|tennis|badminton|ping pong|pickleball|racket|racquet',5:'bowling|bowled|gutter ball',6:'archery|arrow',7:'curling|ice rink',8:'finish line|marathon|morning run|5k|10k|hurdle|sprint',9:'snowboard|snowboarding|ski race',10:'bike|bicycle|cycling|cycled|pedal|biking|biked',11:'fencing|sword',12:'climbing|bouldering|climb|summit',13:'snooker|billiard|pool table|play pool|played pool',14:'trampoline|gymnastics',15:'volleyball|volley',16:'tug of war|county fair|carnival',
17:'flight|airport|boarding pass|flying home|airplane|hot air balloon|flew|luggage carousel',18:'subway|metro|underground|missed the train|got lost|wrong stop|wrong turn',19:'taxi|uber|cab|car ride|driving lesson|parking lot|first car',20:'sailing|sailboat|kayak|canoe|rowing|paddle',21:'kite|glider|paper airplane|paper plane|paragliding',22:'bus|bus stop|traffic jam',23:'creek|campfire|tent|river|ferry ride|ferry',24:'swimming|swam|dive|snorkeling|snorkel|swim|swimsuit|scuba|coral reef',25:'ski|skiing|skied|slalom|chairlift',26:'hotel|elevator|lift|airbnb|resort',27:'train|railway|railroad|last train|platform|station',28:'zipline|rope bridge|ravine|jungle|hike|hiked',29:'moon|rocket|astronaut|eclipse',30:'commute|tram|trolley|coupling|carriage|passengers',31:'skateboard|boardwalk|rollerblades|skate park',32:'camping|trek|hiking|camped|woodland|flashlight|forest|trail',33:'canal|venice|amsterdam|gondola',
34:'new apartment|first apartment|moved in|moving in|power outage|blackout|power went out|neighbors|new house|moved|balcony lights|moved house|new place',
35:'jigsaw|postcard puzzle|picture puzzle|broken postcard',36:'greenhouse|sprinkler|gardener|hose|plumbing',37:'planet|observatory|saturn|rings|engagement ring|proposal|proposed|marry|wedding|anniversary',38:'doodle|drawing|drew|blueprint|sketch|first home|built a house',39:'gift wrap|wrapped|presents|christmas tree|tinsel|untangle|fairy lights',40:'bucket|pail|well water|liters',41:'riddle|logic problem|fox|chicken coop|barnyard',42:'chess|queen|checkmate|tournament',43:'board game|marble|game night|boardgame|puzzle night',44:'nonogram|mosaic|puzzle book|pixel art|grid',45:'wish|number|math class|mathematics|sudoku',46:'sea glass|rainbow|treasure|museum|exhibition|gallery',47:'lighthouse|signal|mirror|reflection|flashlights',
48:'lock|suitcase|escape room|password|combination lock|secret code',49:'calculator|homework|exam|math|study|studying|school|college|classroom|library|finals|test|graduation|high school',50:'button|grandma|grandmother|buttons|jar|nana|grandpa|grandfather',
51:'piano|keyboard|duet|song|concert|playlist|sing|singing|sang|karaoke|music|musical|choir|headphones|earbuds|recital',52:'drum|drummer|rhythm|raining|rain|rained|pouring rain|umbrella|storm|thunder|band|raindrops|downpour',53:'chime|church|bells|bell tower|cathedral|carol',54:'road trip|radio|voice note|highway|headset|midnight drive|stereo',55:'harp|guitar|violin|ukulele|cello|string quartet',56:'danced|dance|dancing|vinyl|record|prom|disco|dancefloor|club|album|first dance',57:'snow|snowman|snowball|snowed|mittens|gloves|christmas|xmas|winter|blizzard',58:'fireflies|firefly|lantern|lights|lanterns|sunset festival',59:'magic trick|magic show|magician|hot tea|teacup|sugar cube|teapot',
60:'postcard|postcards|stamp collection|pen pal|post office',61:'lost luggage|packing|packed|lost bag|forgot|suitcases|baggage',62:'mountain sunset|full moon|sunset|sunrise|night photo|moonlight|moonrise',63:'cinema|movie|film|popcorn|netflix|show|theater|theatre|binge|watched|date night|screening',64:'poem|poetry|poet|fridge|note|wrote|lunchbox|sticky note|first text|texted|good morning',65:'sandcastle|sunshine|island|hangman|surfing|beach house',66:'word game|scrabble|conversation|talked|talking|laughed|chat|inside joke|joke|pun|nickname|all night',67:'crossword|newspaper|sunday|crosswords|sunday morning|weekend|brunch',
68:'cookie|baked|bake|oven|chocolate chip|cookies|baking|bakery|biscuits|brownies',69:'pizza|pizzeria|pepperoni|pizza slice',70:'hot chocolate|cocoa|coffee shop|coffee date|coffee|cafe|iced coffee|espresso|cappuccino|mocha|latte|tea|matcha|starbucks|café',71:'pancake|breakfast|waffle|toast|egg|brunch|crepes',72:'gelato|sundae|ice cream|sorbet|frozen yogurt|dessert',73:'birthday|cake|candle|candles|party|blew out|frosting',74:'ramen|noodles|diner|pho|restaurant|dinner|sushi|burger|fries|restaurant|hotpot|cheeseburger|chopsticks|takeout|lunch|spicy|takeaway|midnight snack',75:'cooked|cook|soup|stir|recipe|stove|curry|stew|dumpling|lasagna|taco|spaghetti|pasta|kitchen|homemade|cooking',76:'watermelon|picnic|fruit|melon|summer picnic',77:'photograph|photography|photographer|photo|selfie|pictures|camera|polaroid|picture|snapshot',78:'pottery|ceramics|clay|vase|wheel|first date|first time we met',79:'paint|painting|art class|painted|artist|paintbrush|canvas',80:'wrap|wrapped|wrapping|gift|parcel|paper|origami|love letter|wrote me|letter|note',
81:'clock|watch repair|fixed|repair|repaired|build|fixing|tools|engineering|workshop',82:'fireworks|new year|midnight countdown|wedding day|fourth of july|celebration|festival|diwali|july 4|graduated',83:'scarf|knitting|sweater|sewing|needle|sewed|stitched|knit|jacket|hoodie',84:'boba|bubble tea|milk tea|tapioca|pearl tea',
85:'fishing|fish|fished|pier|lake|dock|bait',86:'flowers|flower|plants|plant|bouquet|rose|tulip|daisy|gardening|sunflower|blossom|lilies|orchid|garden',87:'dog|puppy|pet|bathtub|pup|doggy|paws|muddy|dog park|puppies',88:'farm|sheep|herd|countryside|lamb|pasture',89:'owl|wildlife|bird|birdwatching|zoo|parrot|birdsong',90:'beach|shell|seashell|shore|seaside|coast|shoreline|sand|tide|waves|seashells',91:'bee|honey|blossoms|spring|cherry blossom|pollen',92:'turtle|tortoise|rescue|hatchling',93:'star|starry|night sky|stargazing|constellation|rooftop|stars|shooting star|meteor|milky way|looked up|telescope',94:'picnic blanket|squirrel|acorn|fall|autumn|leaves|park|trees|walk|walked|walking|path|stroll',95:'bunny|rabbit|bunnies|carrot|rabbit hole|vegetable',96:'butterfly|butterflies|meadow|field|wildflowers|hill|wind|breeze',97:'seal|circus|aquarium|dolphin|swimming pool|pool',98:'frog|pond|tadpole|frog pond|lily pad|insects',99:'web|dew|morning dew|mist|spider|fog|raindrops',100:'penguin|ice skating|ice skate|skated|skating|sled|sledding|skates|ice rink',101:'beaver|dam|waterfall|brook|stream|rapids|rainwater|fountain'
};
const normalize=s=>str(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const stem=w=>w.length>3&&w.endsWith('s')&&!/(ss|us|is)$/.test(w)?w.slice(0,-1):w;
const words=s=>normalize(s).split(' ').map(stem).filter(Boolean);
const common=new Set(words('the that her his our and a with you for on two from off them was it like how us what knew much we just all can will would has when there other not but about only out very said know your made still its i me own took to have got by in is but had first our were even this over so back after my let more my be she he their at one until no because did then kept time every next together up down put last an before never could into little day same ever around been home want again went between saw told everything through side way right night ago stayed'));
const norms=s=>words(s).join(' '),give=(s)=>new Set(words(s).filter(w=>w.length>2&&!common.has(w)));
const idx=games.map(g=>({keys:[...new Set((clues[g.id]||'').split('|').map(norms).filter(Boolean))],tags:give(g.tags),memo:give(g.example)}));
let freq={};for(let m of idx)for(let k of new Set([...m.tags,...m.keys]))freq[k]=(freq[k]||0)+1;
function rank(m,slot=0,stops=draft.stops){
 const src=m.body+' '+m.place,joined=' '+norms(src)+' ',tokens=give(src);
 let ranked=games.map(g=>{
 let {tags,memo,keys}=idx[g.id],hits=[],score=0,why=[],n=g.id;
 const negated=k=>{let i=joined.indexOf(' '+k+' ');return i!==-1&&/(?:^| )(?:didnt|couldnt|dont|wasnt|wasn|not|no|never|without|skipped|hate|instead of)(?: (?:play|playing|go|want|to|the|a|any|like|watch|try|have|on|into|our)){0,3}$/.test(joined.slice(0,i))};
 const record=(val,key)=>{if(negated(key))return;score+=val;let original=src.split(/[^\p{L}\p{N}’']+/u).filter(Boolean).find(w=>norms(w)===key);hits.push([original||key,val])};
 for(let key of keys){let pos=joined.indexOf(' '+key+' ');if(pos===-1)continue;
 let neg=/(?:\bnot|\bno|\bnever|\bskipped|\bwithout|\bhate|\binstead of)(?: [^ ]+)?$/.test(joined.slice(0,pos));
 let v=key.includes(' ')?12:6+3/(freq[key]||1);
 if(common.has(key))v=1;
 if(['time','trip','gifts','gift','walk','late','night','ball','first','home','hill','school','morning','water','street','party','lights','place','rain','park','winter','summer','walked','dinner','date','station','watch','fall','sing','laughed','talked'].includes(key))v*=.5;
 if(neg)v*=.08;
 if(!neg&&/\b(play|played|playing|making|made|saw|bought|ordering|ordered|grabbed|watched|watching|had|ate|eating|cooked|baked|listening to|take|took|learned|riding|went|caught|got|shot|share|shared)(?: a| the| our)?$/.test(joined.slice(0,pos)))v+=4;
 if(keys.some(k=>k!==key&&k.includes(' ')&&(' '+k+' ').includes(' '+key+' ')&&joined.includes(' '+k+' ')))continue;
 record(v,key)}
 for(let w of tokens)if(!keys.includes(w)&&tags.has(w)&&!['year','fell','new','thing','got','kind','sleeping','felt','ever','old','used','turn','class','some','dark','walking','talking','her','asked','won','more','lost','blue','picnic','friends','home','room','full','hand','school','life','people','first','love','call','held','need','trying','time','late'].includes(w)&&!['game','first','love','night','team','gift','memory','date','time','late','play','day','city','trip','holiday','summer','travel','postcard','dream','morning','shot','winter'].includes(w))record(1.9+2.4/(freq[w]||1),w);
 let related=[...tokens].filter(x=>memo.has(x)&&!tags.has(x)&&x.length>=4);score+=min(2.3,related.length*.66);
 if(normalize(m.body)===normalize(g.example))record(80,'example');
 if([35,44,60].includes(n)&&!/\b(stamp|postcard|nonogram|jigsaw|grid|mosaic|puzzle|pen pal)\b/.test(joined))score=0;
 hits.sort((a,b)=>b[1]-a[1]);let evidence=score>=3.5&&hits[0]?.[1]>2.5;
 if(m.feel>=0&&g.group===m.feel){score+=32}
 let used=stops.filter((p,i)=>i!==slot&&p.id>=0);
 if(used.some(p=>games[p.id]?.group===g.group))score-=1.35;
 if(used.some(p=>p.id===n))score-=60;
 let h=hits.filter(q=>q[1]>=2.5).map(q=>q[0]);
 let whyText=h.length&&evidence?(h[0]==='example'?'Paired with this example':'Picked up “'+h.slice(0,2).join('” and “')+'”'):m.feel===g.group?moods[g.group]:'A different way to play';
 if(!evidence){score+=rnd(n,[...src].reduce((h,c)=>(h*31+c.charCodeAt(0))%8913,slot+2))*1.25;if([35,44,60].includes(n))score-=20}
 return {g,score,why:whyText,evidence}
 }).sort((a,b)=>b.score-a.score);
 for(let x of ranked){if(stops.some((other,j)=>j!==slot&&other.id===x.g.id))x.score=-99;if([35,44,60].includes(x.g.id)&&!x.evidence)x.score=-99}ranked.sort((a,b)=>b.score-a.score);const main=ranked.find(v=>v.evidence&&v.score>0);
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


let handlers={},count=0,turn=0,shown=false,thumbs=[],last=0,onKey=null;
function btn(label,fn,style='',extra=''){let key='i'+(++count);handlers[key]=fn;return '<button type="button" class="'+style+'" data-run="'+key+'" '+extra+'>'+label+'</button>'}
function act(e){let b=e.target.closest('button[data-run]');if(!b||b.disabled)return;wake();handlers[b.dataset.run]?.()}
root.addEventListener('click',act);
function shell(html,mode,paint,ttl){
 if(site)site.appear(mode);
 const nav=giftOnly||site||mode==='flight'?'':'<div class="trim"></div><div class="nav">'+btn('<span style="color:#d5444a">♥</span> PlayYourStory',home,'bare brand')+'<div class="row">'+btn('Games',()=>shelf(),'bare')+btn('Make a gift',()=>edit(0),'hot')+'</div></div>';
 page=mode;onKey=null;update=null;painting=paint;turn++;particles=[];last=0;thumbs=[];track=[];showAt=0;
 root.innerHTML='<style>'+CSS+'</style>'+nav+'<div class="enter">'+html+'</div>';
 cv=$('world');c=cv?.getContext('2d');
 if(cv){c.setTransform(cv.width/600,0,0,cv.height/360,0,0);cv.setAttribute('aria-label',ttl||'Your pilot on the lantern route')}
 if(site)window.scrollTo(0,0);else if(shown&&root.getBoundingClientRect().top<-12)root.scrollIntoView({block:'start',behavior:'instant'});shown=true
 for(let k in handlers)if(!root.querySelector('[data-run="'+k+'"]'))delete handlers[k]
}
function canvas(){return '<canvas id="lf-world" width="1200" height="720" role="img"></canvas>'}
function frameLoop(ms){
 let dt=last?cap((ms-last)/1000,0,.04):0;last=ms;
 now+=dt;showAt+=dt;
 if(painting&&cv){c.save();painting(showAt,dt);c.restore();spray(dt)}
 if(update)update(showAt,dt);
 if(thumbs.length&&ms-frame>85){frame=ms;thumbs.forEach(a=>{if(site){let box=a.el.getBoundingClientRect();if(box.bottom<0||box.top>innerHeight||document.body.classList.contains('stillPage'))return}thumbnail(a.el,a.id,now-a.start,a.game)})}
 requestAnimationFrame(frameLoop)
}
function gameAPI(opts={}){return {get c(){return c},rect,dot,text,line,pilot,fx:opts.fx||(()=>{}),tone:opts.tone||(()=>{}),say:opts.say||(()=>{}),win:opts.win||(()=>{}),easy:!!opts.easy}}
function thumbnail(el,id,t,game){
 if(!el)return;let C=c;c=el.getContext('2d');c.save();c.setTransform(el.width/600,0,0,el.height/360,0,0);
 stage(id,instant?0:t);rect(0,0,600,360,'#1d153744');
 const obj=game||games[id].build(gameAPI());c.save();obj.draw(instant?0:t,instant?0:.04);c.restore();c.restore();c=C
}
function previews(container=root){thumbs=[];let C=c;for(let el of container.querySelectorAll('canvas[data-cover]')){let id=+el.dataset.cover;c=el.getContext('2d');let game=games[id].build(gameAPI());thumbnail(el,id,0,game);if(!instant)thumbs.push({el,id,game,start:now})}c=C}
function cover(g){return '<canvas width="480" height="288" data-cover="'+g.id+'" aria-label="'+esc(g.title)+'" role="img"></canvas>'}
function cards(ls,fn){return '<div class="tiles">'+ls.map(g=>btn(cover(g)+'<div>'+esc(g.title)+'<span>'+groups[g.group]+' · Play</span></div>',()=>fn(g),'tile','aria-label="Play '+esc(g.title)+'"')).join('')+'</div>'}
function home(){
 if(site)return site.go('home');
 d=draft;handlers={};let more=draft.to||draft.stops.some(s=>s.body);
 shell('<div class="hero">'+canvas()+'<section class="copy"><div class="label">The Lantern Flight</div><h1>Three memories.<br><em>One little flight.</em></h1><p>Turn three moments you shared into a game that ends at their door.</p><div class="row">'+btn('Play a sample',()=>start(sample(),home),'hot')+btn(more?'Continue draft':'Create yours',()=>edit(0))+'</div></section></div><div class="pad stack"><div class="row spread"><div class="stack tight"><div class="label">Pick a stop</div><h2>Take a game for a spin.</h2></div>'+btn('Browse all '+games.length,()=>shelf())+'</div>'+cards([0,51,103,68,102,47].map(x=>games[x]),g=>trial(g,home))+'<div class="row spread"><span class="muted">A gift you can play offline</span>'+btn('Save the whole studio',()=>exportFile(null),'bare')+'</div><span class="muted" id="lf-export"></span></div>','home',(t)=>{
 let year=instant?0:t;
 stage(0,year,0);for(let i=0;i<17;i++)lamp(i*39,19+sin(i*.47)*12,.42+sin(i)*.04);balloon(root.clientWidth<580?310:448,245+8*sin(year*1.5),.925,true,3);
 for(let i=0;i<6;i++){let x=(i*146+year*22)%880-160;cloud(x,294+16*sin(year+i),.98,'#efe7ff99')}
 for(let i=0;i<8;i++)cloud(-73+112*i,343+10*sin(i*5+year*.45),1.42,'#d4d9fe');
 pet(500,332,1.45,-1)
 })
 previews()
}
function shelf(returnTo=home,choose=null,filter=-1,q='',offset=0){
 d=draft;
 const featured=[0,51,103,68,32,47,102,25,82,93,104,5];
 const order=games.map((_,i)=>(i*37+3)%games.length);
 const pool=[...new Set([...featured,...order])].map(id=>games[id]);
 const back=()=>shelf(returnTo,choose,filter,q,offset);
 const pageSize=9;
 let output=()=>{
  const terms=words(q).filter(k=>!common.has(k)), full=norms(q);
  let shown=pool.filter(g=>filter<0||g.group===filter).map(g=>{
   const title=norms(g.title), keywords=norms([g.tags,groups[g.group],clues[g.id]].join(' '));
   const context=norms([g.goal,g.example].join(' '));
   const score=terms.reduce((a,k)=>a+(title.includes(k)?9:0)+(keywords.includes(k)?5:0)+(idx[g.id].keys.includes(k)?8:0)+(context.includes(k)?1:0),0);
   return {g,n:score+(full&&title.includes(full)?30:0)}
  }).filter(z=>!full||z.n).sort((a,b)=>b.n-a.n).map(z=>z.g);
  const end=Math.min(shown.length,offset+pageSize);
  const nav=()=>'<div class="mini">'+(offset?btn('Previous',()=>{offset-=pageSize;back()}):'')+(shown.length>end?btn('Next games',()=>{offset+=pageSize;back()},'green'):'')+'</div>';
  $('hits').innerHTML='<div class="row spread"><b aria-live="polite">'+(shown.length?(offset+1)+'–'+end+' of '+shown.length+(shown.length===1?' game':' games'):'No matches')+'</b>'+nav()+'</div>'+(shown.length?cards(shown.slice(offset,end),g=>trial(g,back,choose?()=>choose(g):null)):'<p>Try a different word or collection.</p>')+(shown.length>pageSize?'<div class="row spread"><span></span>'+nav()+'</div>':'');
  previews()
 };
 const header=choose?'<div class="row spread"><h2>Choose a game</h2>'+btn('Back to memory',returnTo)+'</div><p>Try a game or pick it for this stop. Your memory stays the same.</p>':
 '<div class="room-title"><div class="label">The Lantern Flight</div><h1>Find your <em>game.</em></h1><p>Try one of '+games.length+' games or '+btn('play the three-stop demo',()=>start(sample(),back),'bare inline')+'.</p></div>';
 shell('<div class="pad stack room">'+header+'<input type="search" placeholder="Search by game, activity or memory" aria-label="Search games" id="lf-q" value="'+esc(q)+'"><div class="mini filters-lf">'+['All',...groups].map((s,i)=>btn(s,()=>shelf(returnTo,choose,i-1,q,0),filter===i-1?'selected':'','aria-pressed="'+(filter===i-1)+'"')).join('')+'</div><div class="stack" id="lf-hits"></div></div>','library');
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
 shell(top+'<div class="studio"><section class="stack"><h2>Who’s flying?</h2>'+(site?'<p class="muted" data-price>Free previews · $11.99 USD per gift</p>':'')+'<div class="duo">'+field('to','For',d.to,36,'Their name')+field('from','From',d.from,36,'Your name')+'</div><label>Where will you meet?<select id="lf-place">'+places.map((p,i)=>'<option value="'+i+'" '+(i===d.place?'selected':'')+'>'+p+'</option>').join('')+'</select></label><div class="stack tight"><b>Choose a coat</b>'+swatches('suit',coats,['Cherry','Ocean','Lilac','Honey','Indigo'])+'<b>Skin tone</b>'+swatches('tone',skins,['Light','Warm','Medium','Brown','Deep'])+'</div><div class="mini">'+['Cat','Pup','Rabbit','Solo'].map((s,i)=>btn(s,()=>{d.pet=i;save();edit(0)},i===d.pet?'selected':'')).join('')+'</div><div class="stack tight"><b>Catch these on the way home</b><div class="mini charms">'+charms.map((item,i)=>btn(item,()=>{d.item=i;save();edit(0)},(d.item||0)===i?'selected':'','aria-label="'+charmLabels[i]+'" aria-pressed="'+((d.item||0)===i)+'"')).join('')+'</div></div>'+field('joke','Name your collectible (optional)',d.joke,38,'the lucky mitten')+'</section><div class="stack proof"><div class="polaroid">'+canvas()+'<h3 id="lf-names"></h3><span id="lf-dest" class="muted"></span></div><div class="row spread">'+btn('Back',home,'bare')+btn('Add a memory',()=>{if(!d.from.trim()||!d.to.trim())return formError('Add both names to print your ticket.');edit(1)},'hot')+'</div>'+(site?'<div class="row spread"><span id="lf-saved" class="muted">'+(saved?'Draft saved in this browser':'Draft in this tab')+'</span>'+btn('Start over',()=>site.reset(),'bare')+'</div>':'')+'</div></div>'+end,'style',t=>{
 stage(0,instant?0:t,d.place);balloon(170,300,.99,false);pilot(328,313,2.25,'idle');pet(413,313,1.8,-1);lamp(274,290,1.2);text(charms[d.item||0],449,233+5*sin(t*2),30)
 });
 function names(){$('names').textContent='For '+(d.to||'someone special')+' · From '+(d.from||'you');$('dest').textContent=places[d.place]+' · '+charms[d.item||0]+' '+(d.joke||charmLabels[d.item||0])}
 if(site)site.pricing(root);
 for(let k of ['to','from','joke','place'])$(k).oninput=e=>{d[k]=k==='place'?+e.target.value:e.target.value;names();save()};names();return
 }
 if(m){
 let ask=['What do you still picture?','What made you laugh?','What stayed with you?'][of],prompt=['Start with a place. Add one detail that would give this moment away even without your names.','Write down the line, the look, or the tiny disaster. What did the other person do next?','Try an ordinary kindness. What did they do that you still think about, and why?'][of];
 shell(top+'<div class="studio wide"><div class="stack"><div class="label">Memory '+step+' of 3</div><h2>'+ask+'</h2><p class="muted">'+prompt+'</p>'+field('loc','Name this stop (optional)',m.place,48,'The station at midnight')+'<label>Your memory<textarea id="lf-body" rows="6" class="linepaper" maxlength="1100" placeholder="We were waiting for the last train when…">'+esc(m.body)+'</textarea></label><div class="row spread"><span class="muted" id="lf-meter"></span>'+btn('Browse examples',()=>{ideas();if(site&&root.clientWidth<741)$('panel').scrollIntoView({block:'start'})},'','id="lf-openExample"')+'</div><div class="row">'+btn(m.fixed?'Find a new match':'Match my game',()=>{m.fixed=false;m.feel=-1;match(true)},'green')+btn('Help me write',()=>{writing();if(site&&root.clientWidth<741)$('panel').scrollIntoView({block:'start'})})+'</div><div id="lf-next" class="row spread"></div></div><div id="lf-panel" class="stack"></div></div>'+end,'memory');
 let pending=0,searchTerm='',offset=0;
 function writing(){
 pending++;thumbs=[];let el=$('panel');el.innerHTML='<div class="paper stack"><div class="row spread"><h3>Piece it together</h3>'+btn('Close',back,'bare')+'</div><p class="muted">Write a sentence or two for each. Keep the details only you would know.</p>'+['Where were you? What could you hear, smell or see?','What did they do or say? Keep the exact words if you remember them.','Why do you remember it now?'].map((v,i)=>'<label>'+v+'<textarea id="lf-bit'+i+'" rows="3" maxlength="330" placeholder="'+['We missed the bus outside the bakery. I could smell cinnamon through the vent.','You held up a paper bag and said, “Good. We have time for another one.”','I wish I could miss that bus with you again.'][i]+'"></textarea></label>').join('')+btn('Add to my memory',()=>{let words=[0,1,2].map(i=>$('bit'+i).value.trim()).filter(Boolean).join(' ');if(!words)return formError('Fill in one part to get started.');let val=[m.body.trim(),words].filter(Boolean).join(' ');if(val.length>1100)return formError('Shorten the scene by '+(val.length-1100)+' characters.');m.body=val;m.fixed=false;m.id=-1;save();back()},'green')+'</div>';
 $('bit0').focus()
 }

 const back=()=>edit(step),later=()=>{if(!m.body.trim())return formError('Write a moment first.');if(m.id<0){match(false);if(m.id>=0){m.fixed=true;save();edit(step+1);return}return formError('Pick the game or the feeling that fits best.')}m.fixed=true;save();edit(step+1)};
 function set(g,copy=false){if(copy)m.body=g.example;m.id=g.id;m.fixed=true;save();back()}
 function suggest(){shelf(back,g=>set(g))}
 function meter(){$('meter').textContent=(m.body.trim()?m.body.trim().split(/\s+/).length:0)+' words · '+(saved?'Draft saved':'In this session')}
 function more(){$('next').innerHTML=btn('Back',()=>edit(step-1),'bare')+btn(step===3?'Write the letter':'Next memory',later,'hot')}
 function ideas(){
 pending++;thumbs=[];let box=$('panel');box.innerHTML='<div class="row spread"><h3>Borrow a detail</h3>'+btn('Close',back,'bare')+'</div><input type="search" aria-label="Find memory examples" id="lf-search" placeholder="Search all '+games.length+' examples" value="'+esc(searchTerm)+'"><div id="lf-inspire" class="stack tight"></div>';
 function draw(){
 let query=norms(searchTerm);let rows=games.filter(g=>!query||norms([g.example,g.tags,g.title,clues[g.id]].join(' ')).includes(query));
 if(!query)rows=Array.from({length:games.length},(_,i)=>games[(i*37+of*23+51)%games.length]);
 let g=rows[offset%rows.length],el=$('inspire');
 if(!g){el.innerHTML='<p>Try a single detail like rain, ramen, or dog.</p>';return}
 el.innerHTML='<div class="paper stack"><div class="label">'+g.icon+' '+esc(g.title)+'</div><p class="writing">“'+esc(g.example)+'”</p><div class="row">'+btn(m.body.trim()?'Replace with example':'Use this example',()=>{if(m.body.trim()&&m.body!==g.example){el.innerHTML='<p>Replace your current draft for this stop?</p><div class="row">'+btn('Replace',()=>set(g,true),'green')+btn('Keep draft',draw)+'</div>'}else set(g,true)},'green')+btn('Try game',()=>trial(g,()=>{back();$('openExample')?.click()},()=>set(g)))+'</div></div><div class="row spread">'+btn('Previous',()=>{offset=(offset+rows.length-1)%rows.length;draw()})+'<span class="muted">'+(offset%rows.length+1)+' / '+rows.length+'</span>'+btn('Another',()=>{offset++;draw()})+'</div>'
 }
 $('search').oninput=e=>{offset=0;searchTerm=e.target.value;draw()};draw()
 }
 function match(animate=false){
 let token=++pending;formError('');save();meter();more();
 if(animate&&site&&root.clientWidth<741)$('panel').scrollIntoView({block:'start',behavior:instant?'instant':'smooth'});if(!m.body.trim()&&m.id<0){ideas();return}
 let r=rank(m,of);if(!m.fixed)m.id=r.choice;save();
 let box=$('panel');let g=games[m.id];let picks=r.options.filter(a=>a.g.id!==m.id);
 const show=()=>{
 if(token!==pending||!box.isConnected)return;
 box.innerHTML=(g?'<div class="stack tight"><div class="label">'+(m.fixed?'Your pick':esc(r.options.find(v=>v.g.id===m.id)?.why||moods[m.feel]||'Your match'))+'</div><h3>'+esc(g.title)+'</h3><div style="border-radius:15px;overflow:hidden">'+cover(g)+'</div><p class="muted">'+esc(g.goal)+'</p><div class="row">'+btn('Play this game',()=>trial(g,back,()=>set(g)),'green')+btn('All '+games.length,suggest)+'</div></div>':'<h3>What felt right?</h3><p class="muted">There’s no obvious match yet. Choose the part you want them to relive.</p>')+
 '<div class="mini">'+moods.map((s,i)=>btn(s,()=>{m.feel=m.feel===i?-1:i;m.fixed=false;match(false)},m.feel===i?'selected':'')).join('')+'</div><div class="stack tight"><b>'+(g?'Other possibilities':'')+'</b>'+(g?picks.filter(a=>a.evidence||a.why!=='A different way to play'||m.feel>=0).slice(0,3):[]).map(({g,why})=>btn('<i>'+g.icon+'</i><span>'+esc(g.title)+'<small>'+esc(why)+' · '+groups[g.group]+'</small></span><span>Pick</span>',()=>set(g),'option')).join('')+(!g?btn('Browse all games',suggest):'')+'</div>';
 previews()
 };
 if(!animate||instant){show();return}
 thumbs=[];box.innerHTML='<div class="paper stack"><div class="label">Finding your game</div><div class="press"><b></b></div><h3 id="lf-spin"></h3></div>';
 let u=0;function spin(){if(token!==pending||!box.isConnected)return;if(u>=4){show();return}let sel=r.options[3-u].g;$('spin').textContent=sel.icon+' '+sel.title;tone(60+u*3);setTimeout(spin,135+u++*58)}spin()
 }
 let timer;function changed(){formError('');pending++;m.place=$('loc').value;m.body=$('body').value;if(!m.fixed)m.id=-1;save();meter();if(!m.body.trim()&&!m.fixed){ideas();return}clearTimeout(timer);let cur=turn,id=pending;timer=setTimeout(()=>{if(turn===cur&&id===pending&&m.body.trim())match(false)},520)}
 $('loc').oninput=$('body').oninput=changed;meter();match(false);return
 }
 if(step===4){
 shell(top+'<div class="studio wide"><div class="stack"><div class="label">Waiting at the door</div><h2>A letter for '+esc(d.to||'them')+'</h2><label>Write what you want them to take home<textarea id="lf-letter" class="linepaper" maxlength="5000" rows="9" placeholder="There’s something I never told you about that day…">'+esc(d.note)+'</textarea></label></div><div class="stack paper"><h3>Need a first line?</h3><p class="muted">Tap to add one. Finish it in your own words.</p>'+['I didn’t tell you at the time, but ','Of all the things we did together, I hope we never stop ','When you get here, the first thing I want to do is '].map(t=>btn(esc(t)+'…',()=>{let el=$('letter');el.value=(el.value+(el.value?'\n\n':'')+t).slice(0,5000);d.note=el.value;save();el.focus()},'bare')).join('')+'</div></div><div class="row spread">'+btn('Back',()=>edit(3)) +btn('Review the flight',()=>edit(5),'hot')+'</div>'+end,'letter');$('letter').oninput=e=>{d.note=e.target.value;save()};return
 }
 const missing=!d.to.trim()||!d.from.trim()?0:d.stops.some(m=>!validMoment(m))?1+d.stops.findIndex(m=>!validMoment(m)):!d.note.trim()?4:-1;
 shell(top+'<h2>Your flight plan</h2><p>'+esc(d.from||'You')+' to '+esc(d.to||'…')+' · '+places[d.place]+'</p>'+(site&&missing<0?'<section id="lf-sharing" class="paper stack"></section>':'')+d.stops.map((m,i)=>'<div class="paper stack tight"><div class="row spread"><h3>'+(i+1)+' · '+esc(m.place||games[m.id]?.title||'Add a memory')+'</h3><div class="mini">'+(i>0?btn('Move up',()=>{[d.stops[i-1],d.stops[i]]=[d.stops[i],d.stops[i-1]];save();edit(5)}):'')+btn('Edit',()=>edit(i+1))+'</div></div><p>'+esc(m.body)+'</p><b>'+esc(games[m.id]?.title||'Choose a game')+'</b></div>').join('')+'<div class="paper stack tight"><div class="row spread"><h3>Your letter</h3>'+btn('Edit',()=>edit(4))+'</div><p class="writing">'+esc(d.note)+'</p></div>'+(missing>=0?btn(['Add names','Finish memory one','Finish memory two','Finish memory three','Write a letter'][missing],()=>edit(missing),'hot'):site?'':'<div class="row">'+btn('Preview full gift',()=>start(draft,()=>edit(5)),'green')+btn('Save gift as HTML',()=>exportFile(draft),'hot')+'</div><p class="muted">The downloaded file plays in a browser without an account. Anyone with the file can read the memories and letter.</p>')+'<p id="lf-export" role="status"></p>'+end,'review')
 if(site&&missing<0)site.share($('sharing'),draft,()=>start(draft,()=>edit(5)))
}


function bunting(t){
 for(let i=0;i<30;i++){let x=i*21,y=12+abs(sin(x/123))*22;
 let to=12+abs(sin((x+21)/123))*22;line(x,y,x+21,to,ink,2);dot(x,y+3,3.6,[paper,gold,aqua,'#ff8b9a'][i%4]);if(i%3===0)glow(x,y+3,14+sin(t*3+i)*4)}
}
function swoop(x,y,s,open=false){at(x,y,s,()=>{rect(-33,-21,66,44,ink,5);rect(-30,-18,60,38,'#efd4ae',2);poly(open?paper:'#ffdcb3',-30,-17,0,open?-45:5,30,-17);if(open){rect(-27,-35,54,38,paper,3);for(let i=0;i<3;i++)line(-18,-25+i*6,16-i*3,-25+i*6,'#c8ac94',1.5)}poly('#fff8dc',-30,-17,0,1,30,-17,30,19,-30,19);line(-29,18,-6,0,'#e6bd9b',1.5);line(29,18,6,0,'#e6bd9b',1.5);heart(0,1,2.85)})}
function wing(x,y,s,a){at(x,y,s,()=>{poly(paper,-31,-16,32,0,-31,16,-19,0);poly('#e0b9a5',-19,0,32,0,-14,4,-11,16);line(-18,0,26,0,'#b46e67',1.3)},a)}
function fireworks(t,n=7){
 for(let i=0;i<n;i++){let u=t-.49*i;if(u<0)continue;
 let X=69+((i*183+13)%454),Y=32+((i*71+20)%134),color=[gold,'#fb718b','#a2f6fc','#ffdca6','#f5aaff'][i%5],f=u%3.8;
 if(f<.7){let y=mix(360,Y,1-pow(1-f/.7,2));line(X,y,X,y+24,'#ffd6809e',2);star(X,y,5,color)}
 else if(f<2.25){f=(f-.7)/1.55;c.save();c.globalAlpha=1-f*f;for(let j=0;j<44;j++){
 let a=PI*j/22,r=(1-pow(1-f,3))*(35+33*rnd(i,j+2)),dx=cos(a),dy=sin(a),x=X+r*dx,y=Y+r*dy+45*f*f;
 if(j%3===0)line(x,y,x-8*dx,y-8*dy,color,1.5);star(x,y,1.3+1.9*abs(sin(j+f*17)),j%5?color:paper)
 }c.restore()}
 }
}
function landing(t,letter=false){
 let P=instant?9:t;if(letter)P+=9;
 stage(0,instant?0:P,d.place);const a=smooth(P/3.6),b=smooth((P-3.2)/1.6),walk=smooth((P-4.7)/2.5),del=smooth((P-7.6)/1.1);
 let snow=d.place===0;rect(0,0,600,360,'#21153533');
 if(!instant&&P>6.8)fireworks(P-6.8);
 bunting(P);
 const houseX=505;
 at(houseX,307,1.7,()=>{
 rect(-48,-66,96,66,'#993e4c');for(let i=0;i<9;i++)rect(-47,-64+7*i,94,1,'#ffae8933');
 rect(20,-105,14,24,'#733244');poly('#57293e',-56,-66,0,-121,56,-66);
 for(let i of [-1,1]){line(0,-120,i*55,-65,snow?paper:'#f58955',7);for(let j=0;j<9;j++){let x=i*j*6,y=-111+j*6;dot(x,y,2,j%2?gold:paper);glow(x,y,8)}}
 heart(0,-84,2.65,'#ffcc6b');glow(0,-84,22);rect(-13,-41,26,41,ink,3);
 for(let i of [-1,1]){rect(28*i-10,-48,20,23,ink,2);rect(28*i-8,-46,16,19,P>3?'#ffd577':'#77658b');if(P>3)glow(28*i,-39,20);line(28*i,-46,28*i,-27,'#784352',1.5);line(28*i-9,-36,28*i+9,-36,'#784352',1.5)}
 let w=smooth((P-3)/.85);rect(-11,-39,22,39,grad(-40,0,'#fff9c9','#ffc476'));rect(-11,-39,22*(1-w),39,'#336061');rect(-57,0,114,4,paper,1);
 });
 let X=445-78*walk;
 if(P>3.1)pilot(505-126*smooth((P-3.1)/3),309,1.31,walk>.9?'cheer':'run',-1,true);
 const bx=mix(-100,115,a),by=mix(47,290,a);balloon(bx,by,1.01,P<3.2,0);
 if(P>=3.2){
 let x=116+97*b+131*walk;
 pilot(x,297+17*b-67*sin(PI*b),1.35,b<1?'jump':walk<1?'run':'cheer');
 pet(x-33,307+10*b-40*sin(PI*b),1.17)
 }
 for(let i=0;i<3;i++){
 let r=smooth((P-2.35-i*.85)/1.5),x=mix(bx+(i-1)*21,178+i*48,r),y=mix(by,270,r)-sin(PI*r)*120;
 if(r>.97){line(x,303,x,247,ink,4);glow(x,292,37)}
 lamp(x,y,1+r*.46)
 }
 if(P>6.4){for(let j=0;j<3;j++)heart(368+sin(j*9)*20,214+sin(P*4+j)*7-j*17,1+smooth((P-6.5-j*.2)*2)*1.7,j===1?gold:red)}
 if(!letter&&del>0){rect(0,0,600,360,'rgba(27,23,53,'+(.56*del)+')');let x=385-85*del,y=262-88*del;glow(x,y,del*160);swoop(x,y,del*3.8)}
}
function departure(t,n){
 let P=instant?5:t,rise=smooth((P-1.2)/3.3),board=smooth((P-.48)/1.04);
 let Z=n?games[d.stops[n-1].id]:null;
 stage(Z?.id||0,P,n?-1:d.place,270*rise);
 let x=292+174*rise,y=302-127*rise+sin(P*3)*3;
 for(let i=0;i<4;i++)cloud((130*i-330*rise+740)%750-125,340-67*rise+sin(P+i)*5,1.2,'#fdf0e777');
 balloon(x,y,1.14-.52*rise,board===1,n);
 if(board<1){pilot(71+119*min(1,P/.48)+97*board,315-24*board-72*sin(PI*board),1.34,board?'jump':'run');pet(35+115*min(1,P/.48)+140*board,319-39*board-41*sin(PI*board),1.05)}
 for(let i=0;i<12;i++)if(rise>.1)star(x-11*i-34,y-17-22*sin(.32*i+P*4),2+sin(i+P*6),gold);
 if(rise>.59)wing(120+40*sin(P),135+15*cos(P*3),1.1,.15*sin(P*4))
}
function vignette(g,t,finish=false){
 let T=instant?3.2:t,cl=g.group,P=smooth(T/1.72),x=42+138*P,bob=sin(3*T)*5;
 stage(g.id,T);rect(0,0,600,360,grad(0,360,'#1c183009','#1c153146','#120f31aa'));bunting(T);
 if(finish&&!instant)fireworks(T,3);
 oval(300,304,222,24,'#100e2855');
 let sparkP=smooth((T-1.2)/1.5);
 const token=(X,Y,sz=1)=>{glow(X,Y,60*sz);dot(X,Y,38*sz,ink);dot(X,Y,35*sz,gold);dot(X,Y,31*sz,paper);text(g.icon,X,Y+1,38*sz,ink)};
 if(!finish){
 if(cl===0){
 for(let i=0;i<18;i++)rect(i*35,285,34,64,'#c47348bb');
 line(0,293,600,293,'#fff7b9',3);line(495,130,495,289,ink,9);rect(447,103,67,62,paper,4);rect(453,109,55,48,red,4);rect(458,114,45,37,paper,4);
 for(let i=0;i<7;i++)line(404+9*i,154,412+6*i,192,paper,2);
 let z=(T*.4)%1;token(192+242*min(z/.74,1),215-75*sin(z*PI)-94*sin(min(z/.72,1)*PI)+68*smooth((z-.75)*4),.58);
 line(401,155,460,155,red,7)
 }else if(cl===1){let route=[[210,252],[280,180],[368,203],[459,100]];for(let i=0;i<3;i++){let [u,v]=route[i],[a,b]=route[i+1];for(let j=0;j<12;j++)dot(mix(u,a,j/12),mix(v,b,j/12),j===0?6:2,paper)}
 let k=(T*.67)%3,n=floor(k),[a,b]=route[n],[j,h]=route[n+1];wing(mix(a,j,k-n),mix(b,h,k-n)-24,1.03,Math.atan2(h-b,j-a));token(459,100,.78)
 }else if(cl===2){for(let j=0;j<6;j++){let a=j*PI/3+T*.51,X=366+97*cos(a),Y=177+97*sin(a);
 line(366,177,X,Y,'#ffc467ab',3);dot(X,Y,21,ink);star(X,Y,15,j<1+floor(T*2)%7?gold:'#6d6093')}token(366,177)
 }else if(cl===3){for(let j=0;j<5;j++)line(241,96+j*16,530,96+j*16,'#f5beac8c',2);
 for(let j=0;j<11;j++){let k=floor(T*4)%11===j;rect(234+j*27,231+(k?10:0),25,61,k?gold:paper,3);if(![2,6,9].includes(j))rect(252+j*27,231,14,30,ink,2);text(j%2?'♫':'♪',252+j*26,122+38*sin(T*3+j),j%3?25:38,j%3?paper:gold)}
 token(370,188+.7*bob,.74)
 }else if(cl===4){
 rect(236,228,274,18,'#eaab6e',6);rect(250,245,243,60,'#98464b',3);rect(259,249,218,4,'#ffbd86');
 for(let i=0;i<3;i++){let x=302+i*73;rect(x-26,178,52,51,'#f9decf',10);rect(x-20,191,40,32,[red,'#579798',gold][i],6);rect(x-26,172,52,9,ink,3);heart(x,207,2,paper)}
 token(371,104+bob,.95);for(let i=0;i<5;i++)star(287+i*41,132-18*sin(T*3+i),6,cream())
 }else{for(let j=0;j<10;j++){let x=252+j*29,y=240+32*sin(T+j);line(x,299,x,y,'#80bb74',5);for(let i=0;i<5;i++)dot(x+cos(i*1.26)*10,y+sin(i*1.26)*10,8,j%2?'#ff7889':paper);dot(x,y,6,gold)}token(372+sin(T*2)*62,127+14*cos(T*3),1)}
 }else{
 let z=smooth((T-.4)/1.5);lamp(399,182+bob,2.45+1.47*z,z>.62);if(z<1)token(mix(181,399,z),196-110*sin(z*PI),1-z*.9);
 for(let j=0;j<13;j++){let a=j*.484+T;star(399+cos(a)*(80+24*z),182+sin(a)*(82+31*z),z*5.5,j%2?gold:paper)}
 }
 pilot(x,306-(finish?18*abs(sin(T*5)):0),1.88,P<1?'run':finish?'cheer':cl===0?'throw':'idle');
 pet(x-72,309,1.68);
}
function cream(){return paper}

function crossing(n){
 let dest=current().id,base=games[d.stops[n-1].id].id,alt=180,craft=175,started=false,count=0,grab=[],k=n===1,points=k?[100,228,144]:[251,118,197];
 const steer=e=>{let box=cv.getBoundingClientRect();alt=cap(360*(e.clientY-box.top)/box.height,70,289);started=true};
 cv.style.touchAction='none';cv.onpointerdown=e=>{steer(e);try{cv.setPointerCapture(e.pointerId)}catch{}};cv.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')steer(e)};
 painting=(t,dt)=>{
 if(t<1.9)departure(t,n);
 let u=max(0,t-1.22),r=smooth(u/.66);
 if(r>0){
 c.save();c.globalAlpha=r;
 let progress=cap(u/7);
 stage(dest,u,-1,progress*470);
 let a=1-smooth((u-3.7)/2.55);
 rect(0,0,600,360,grad(0,360,k?'#8f2758bd':'#0a144eaa',k?'#fc8d6b90':'#20238ea0',k?'#ffc57011':'#ac8dff28'));
 if(!k)for(let i=0;i<35;i++)star((622+i*98-u*42%622)%622,42+rnd(i,42)*268,1.8+sin(u*3+i));
 for(let i=0;i<6;i++){let x=(760+216*i-(u*(44+7*i))%870)%870-164;c.save();c.globalAlpha=.62;cloud(x,67+i*54+12*sin(u+i),.52+.5*rnd(i,n),i%2?paper:'#ffe6f3');c.restore()}
 craft+=cap(alt-craft,-dt*280,dt*280);let X=183+sin(t*1.38)*12,Y=craft+sin(t*2)*4;
 for(let j=0;j<19;j++){let v=j/19;star(X-29-118*v,Y+23+sin(j*.35+u*6)*11,4*(1-v),j%2?aqua:gold)}
 balloon(X,Y+82,.65,true,n);for(let i=0;i<3;i++){
 let x=625+i*244-181*u,y=points[i]+sin(t*1.4+i)*9;
 if(x<640&&x>-60&&!grab[i]){glow(x,y,52);if(d.item)text(charms[d.item],x,y+1,36);else{star(x,y,21,gold);star(x,y,10,paper)}if(abs(x-X)<54&&abs(y-Y)<68&&started){grab[i]=true;count++;route.stars=(route.stars||0)+1;fx(x,y,gold);tone(68+count*4)}}
 }
 rect(407,16,170,42,ink,19);
 for(let i=0;i<3;i++)star(445+47*i,37,12,grab[i]?gold:'#8d859d');
 c.restore();
 if(u>5.89){let rush=smooth((u-5.89)/1.12);for(let i=0;i<6;i++)cloud(620+80*sin(i)-rush*780,i*80,3,'#fffbecdf')}
 }
 };
 update=t=>{let tip=t<2?'Lift off':t<7?(started?'Caught '+(d.item?charms[d.item]:'★')+' · '+count+' / 3':'Drag up or down to catch '+(d.item?charms[d.item]:'stars')+' as you fly'):'Coming in to land…';if($('cue').textContent!==tip)$('cue').textContent=tip;
 if(t>8.15){intro()}}
}


function coach(g){
 let state,T=0,old=0,count=0,point=null,marker=null,lab=[],glowT=-1,pending=false;
 let simple=(x,y,t=.8)=>[t,x,y],drag=(t,x,y,u,v,d)=>[t,x,y,u,v,d];
 const plans=[
 [[1.78,424,136]],
 [[.51,355,220],[2.34,156,177]],
 [[.72,180,128]],
 [[.83,125,77]],
 [[.6,304,280,542,280,1.4]],
 [[.6,295,285],[1.24,300,170]],
 [[1.95,365,185],[2.19,365,175]],
 [[.55,85,220],[1.2,250,210],[1.64,339,210]],
 [[.55,112,245],[2.05,150,182]],
 [[.7,300,126,345,123,1.3]],
 [[.52,164,302],[.95,418,302],[1.3,169,302],[1.66,421,302],[2.07,169,302]],
 [[.67,93,295],[1.42,300,290]],
 [[.7,202,248],[1.5,304,205],[2.34,329,73]],
 [[.7,348,182]],
 [[.66,300,251,300,251,1.39]],
 [[.87,246,150]],
 [[.69,259,240,259,240,1.6]],
 [[.56,124,264]],
 [[.71,238,56],[1.35,300,56],[2,300,118]],
 [[.7,83,260,162,175,.53]],
 [[.45,280,140],[1.35,297,190],[2.64,282,116]],
 [[.51,200,211,200,211,.51],[1.51,210,133,210,133,.39],[2.31,215,111,215,111,.81]],
 [[.76,153,270]],
 [[1.29,306,241]],
 [[.7,294,90,291,226,1.01],[2.15,291,226,69,281,.86]],
 [[.45,92,116],[.98,263,206],[1.54,151,296],[2.13,500,293]],
 [[.68,334,177],[2,341,112]],
 [[.63,241,138]],
 [[1.74,349,180]],[[.45,306,184,306,184,.18],[2,312,210,312,210,3.6]],
 [[.57,100,263,383,102,.96]],
 [[.36,205,145],[2.18,146,119]],
 [[.48,235,130,478,90,.71],[2,478,90,337,159,.69]],
 [[.52,150,312,150,312,1.21]]
 ];
 let stage2=[
 [[.8,144,280],[1.27,248,280],[1.76,352,280],[2.24,248,280],[2.73,456,280]],
 [[1.55,300,181]],
 [[3.45,120,165],[4.02,360,165],[4.61,240,165]],
 [[.65,300,265,201,265,.76]],
 [[.6,215,187],[1.34,215,187],[2,300,265]],
 [[.5,300,57,424,182,.48],[1.14,424,182,300,297,.48],[1.78,300,297,178,182,.48]],
 [[2,120,134],[2.54,211,134]],[],[],[],
 [[2.2,300,280]],[[.4,300,180,401,242,.54],[1,401,242,446,269,.47]],
 [[.66,190,98],[1.36,190,308]],[[1.4,300,273],[2.4,140,37]],
 [[.82,360,257],[1.64,116,199]],
 [],[[.7,109,302],[1.36,173,302],[2.1,299,302]],
 [[.47,315,160],[2.65,183,95],[3.62,457,95]],
 [[.63,509,171],[1.46,355,169]],
 [[.7,300,236,300,236,1.23]],
 [[.57,291,234,524,258,1.47]],
 [[.68,360,284],[1.53,221,284]],
 [],[[.68,323,276],[1.36,161,140]],
 [],[[.65,88,115,293,115,.65]],
 [[.49,129,139],[.93,251,143],[1.35,373,156],[1.79,495,147],[2.26,312,291]],
 [[.68,435,71,388,71,.68]],
 [[.77,154,278],[1.24,303,277]],
 [[.67,447,177,304,177,.73]],
 [[.87,472,263]],[[.72,181,136]],
 [[.76,160,55],[1.51,461,218]],[[.72,302,83,196,153,.91]],
 [[.52,352,182],[2.12,355,177]],
 [[.55,223,51],[1.28,100,222],[1.8,376,49],[2.45,300,222]],
 [[.7,213,102,377,94,.48],[1.5,302,144,237,197,.56]],
 [[.7,56,86],[1.66,138,85]],
 [[.75,383,132],[2.1,528,288]],
 [[.5,64,37],[1.44,317,112]],
 [[.71,95,158],[1.49,203,70],[2.35,310,74]],
 [[.47,305,266],[1.12,305,209]],
 [[.51,303,290,151,169,.55],[1.16,151,169,120,55,.54]],
 [[.6,341,193],[1.54,166,276]],
 [[.42,110,100],[1.07,491,99]],
 [[.53,281,133],[1.24,280,133],[1.96,278,137]],
 [[.5,162,269,315,255,1.24]],
 [[.69,188,145]],
 [[.56,73,94],[1.18,279,40],[1.88,83,264]],
 [[.67,476,52],[1.47,476,297]],
 [[.51,98,89],[3.57,98,89]],[[.5,410,247,271,238,.7]],[[.45,300,126,400,126,1.13],[1.9,404,120,280,124,1.56]],[[.81,249,171]],[[.52,100,207],[1.28,100,210],[2.1,304,210],[2.77,304,210]]
 ];
 const events=g.id<34?plans[g.id]:g.id>=51?stage2[g.id-51]:[[.6,516,194],[1.63,-1,-1],[2.54,-1,-1]];
 const hints={28:'Wait for a mint arc. That’s your launch window.',58:'Watch the lanterns. A second blink counts twice.',59:'Keep your eyes on the cup with the sugar cube.',60:'Scan the two albums row by row.',66:'MOON ends with N. Look for an N next.'};
 const init=()=>{lab=[];T=0;count=0;pending=false;glowT=-1;marker=null;point=null;let api=gameAPI({fx,tone:()=>{}});api.showHint=(x,y)=>{marker=[x,y]};state=g.build(api)};
 init();
 return function(t,dt){
 if(t<2.35||instant){vignette(g,t);return}
 if(T>({4:2.7,8:3.13,9:3.5,15:1.75,17:3.4,20:5,21:3.9,22:4,24:3.7,31:3.98,97:2.4}[g.id]||6.25)){init()}
 T+=dt;
 stage(g.id,instant?0:T);rect(0,0,600,360,'#15143155');
 c.save();state.draw(T,dt);c.restore();
 if(t<2.98){c.save();c.globalAlpha=1-smooth((t-2.35)/.63);vignette(g,t);c.restore()}
 if(g.id===73||g.id===75){
 let k=cap((T-.53)*.51),a=k*7.24,h=g.id===73?130-65*k:105;
 point=[(g.id===73?285:284)+cos(a)*h,177+sin(a)*h];
 if(k>0&&k<1){if(count++===0)state.tap(...point);else state.move?.(...point);glowT=T}
 }else if(events?.length){
 let v=events[count];if(v){
 let [tm,x,y,a,b,dur]=v;
 if(x<0&&marker){[x,y]=marker}
 let dt=T-tm;
 if(dt>-.44&&x>=0){
 if(dt>=0&&!pending){state.tap?.(x,y);pending=true;glowT=T}
 if(pending&&dur){let u=cap(dt/dur);x=mix(x,a,u);y=mix(y,b,u);state.move?.(x,y)}
 point=[x,y];
 if(pending&&dt>=(dur||.055)){state.up?.(x,y);pending=false;count++}
 }
 }
 }
 if(point&&T<5.4){let [x,y]=point,k=T-glowT;let a=k<.25?.85:1;
 if(k<.48&&k>=0){c.beginPath();c.arc(x,y,14+40*k,0,2*PI);c.strokeStyle=gold;c.lineWidth=4;c.stroke()}
 at(x,y,a,()=>{dot(0,0,10,ink);dot(0,0,7,paper);poly(ink,2,2,37,19,23,22,18,37);poly(paper,6,6,29,18,21,19,18,29)},x>560?PI/2:y>308?-PI/2:0)
 }
 }
}


let route=null;
function start(gift,back){
 d=gift;route={back,solo:false,n:0,passes:[],q:null};launch(0)
}
function trial(g,back,use=null){
 let ex=blank();Object.assign(ex,{suit:draft.suit,tone:draft.tone,pet:draft.pet,place:draft.place,to:draft.to||'Mia',from:draft.from||'Leo'});ex.stops[0]={id:g.id,body:g.example,place:''};
 d=ex;route={back,solo:true,n:0,passes:[],use};intro()
}
function current(){return games[d.stops[route.n].id]}
function titlebar(title,desc,lit){
 return '<div class="flight"><div class="playbox"><div class="row cap spread"><div class="stack tight"><div class="label">'+esc(desc)+'</div><h2>'+esc(title)+'</h2></div><div class="mini">'+(!route.solo?'<div class="trail" aria-label="'+lit+' lanterns glowing">'+[0,1,2].map(i=>'<i class="'+(i<lit?'lit':'')+'"></i>').join('')+'</div>':'')+btn(muted?'Sound off':'Sound on',()=>{muted=!muted;if(master)master.gain.value=muted?0:1;if(!muted){wake();tone(69)}$('sound').textContent=muted?'Sound off':'Sound on'},'bare','id="lf-sound"')+(route.back?btn(route.solo?'Back':'Exit',()=>{d=draft;route.back()},'bare'):'')+'</div></div><div class="frame">'+canvas()+'</div>'
}
function closeup(html,buttons){return '<div class="stack cap">'+html+'<div class="row spread">'+buttons+'</div></div></div></div>'}
function playclip(title,kicker,body,button,fn,paint,lit,delay,ns){
 shell(titlebar(title,kicker,lit)+closeup(body,'<span class="muted" id="lf-cue"></span>'+btn(button,fn,'hot')),'flight',paint,title);
 if(!instant)tune(ns,.2);
 update=t=>{if(instant||t>=delay){$('cue').textContent='';update=null}else $('cue').textContent='Playing scene · '+Math.ceil(delay-t)+'s'}
}
function launch(n){
 route.n=n;route.q=null;
 let step=d.stops[n],msg=n===0?'The landing lights in '+esc(places[d.place])+' have gone out. We’ll need three lanterns to guide us in.':n===1?'One light is burning. The wind is turning toward '+esc(step.place||current().title)+'.':'Two lights on the basket. We can see the rooftops of '+esc(places[d.place])+' from here.';
 playclip(n?'Back into the sky':'All aboard, '+d.to+'!',n?'Flight '+(n+1)+' of 3':'A gift from '+d.from,'<p class="writing">'+msg+'</p>'+((d.joke||d.item)&&n===0?'<p class="muted">Packed for the journey · '+(d.item?charms[d.item]+' ':'')+esc(d.joke||charmLabels[d.item])+'</p>':''),'Land at stop '+(n+1),intro,t=>departure(t,n),n,4.8,[55,62,67,71,74,79]);
 if(!instant){if(n>0)crossing(n);else{let watch=update;const run=t=>{watch(t);if(t>=5.3)intro();else update=run};update=run}}
}
function intro(){
 const g=current(),m=d.stops[route.n],pick=route.use,solo=route.solo;
 let tag=solo?groups[g.group]+' · Game preview':'Stop '+(route.n+1)+' · '+(m.place||groups[g.group]);
 let first=m.body.trim().split(/(?<=[.!?。])\s+/)[0]||'',fresh=first.length<120?first:first.slice(0,117).replace(/\s+\S*$/,'')+'…';
 let words=(!solo&&fresh?'<p class="gold">'+esc(d.from)+' · “'+esc(fresh)+'”</p>':'')+'<p class="writing">'+esc(g.story)+'</p><p>'+esc(g.goal)+'</p>';
 if(solo)words+='<details><summary style="cursor:pointer">Read an example memory</summary><p class="muted" style="margin-top:9px">'+esc(g.example)+'</p></details>';
 let preview,alter=false;
 shell(titlebar(g.title,tag,route.n)+'<div class="hud" id="lf-previewline">'+esc(instant?'Read the directions, then choose your pace.':g.title+' · Opening scene')+'</div>'+closeup(words,'<div class="row">'+btn('Start game',()=>play(false),'hot')+btn('Gentle pace',()=>play(true))+'</div>'+(pick?btn('Use game',pick,'selected'):solo?btn('Use in my gift',()=>takeGame(g)) :btn('Story only',()=>winScene(true),'bare'))),'flight',(t,dt)=>{(preview??=coach(g))(t,dt);if(!alter&&t>2.48&&!instant){alter=true;$('previewline').textContent=g.id===28?'Demo · Wait until the launch arc turns green':g.id===58?'Demo · Each flash counts, including repeats':g.id===59?'Demo · Keep your eye on the sugar':g.id===60?'Demo · Check the stamps row by row':g.id===66?'Demo · MOON ends in N. What starts with N?':'Demo · Press Start game when you’re ready'}},g.title+' introduction');tune([60,64+g.group%2,67+g.group],.16)
}
function takeGame(g){
 const previous=d;d=draft;let i=d.stops.findIndex(m=>!m.body.trim());
 if(i<0){shell('<div class="pad stack"><h2>Choose a stop</h2><p>Keep your memories and change the game to '+esc(g.title)+'.</p>'+d.stops.map((m,n)=>btn((n+1)+' · '+esc(m.place||m.body.slice(0,56)),()=>{m.id=g.id;m.fixed=true;save();edit(n+1)})).join('')+btn('Cancel',()=>{d=previous;intro()})+'</div>','choose');return}
 Object.assign(d.stops[i],{id:g.id,fixed:true,body:g.example});save();edit(i+1)
}
function play(easy){
 const g=current(),checkpoint=route.n;
 let time=0,freeze=0,over=false,paused=false,pressed=null,lastPoint=null,bonus=0,fingers=[],handler,painted=false;
 function status(s){let el=$('hud');if(el&&el.textContent!==str(s)&&!over)el.textContent=str(s)}
 function win(){if(over)return;over=true;fx(300,166);fx(192,220,aqua);fx(418,220,'#ff7884');tune([72,76,79,84],.115);$('hud').textContent='You did it! Your lantern is ready.'}
 function draw(t,dt){
 const step=paused||over?0:dt*(slow?.72:1);
 if(!paused&&!over)time+=step;
 stage(g.id,instant?0:time);
 rect(0,0,600,360,grad(0,360,'#1713334d','#2b184526','#17133452'));
 c.save();if(!over){handler.draw(time,step);painted=true}else{

 rect(0,0,600,360,'#17123c66');lamp(300,166-88*smooth(freeze),1.85+min(1,freeze));pilot(211,271,2.25,'cheer');pet(382,268,1.85,-1);freeze+=dt}
 c.restore();
 for(let h of fingers){h.t+=dt;let z=cap(h.t/.35);c.save();c.globalAlpha=1-z;c.lineWidth=3;c.strokeStyle='#fffad9';c.beginPath();c.arc(h.x,h.y,9+32*z,0,2*PI);c.stroke();c.restore()}fingers=fingers.filter(h=>h.t<.35);
 if(paused&&!over){rect(0,0,600,360,'#181331bf');text('Paused',300,180,36,paper)}
 }
 slow=false;
 shell(titlebar(g.title,route.solo?groups[g.group]:'Stop '+(checkpoint+1)+' of 3',checkpoint)+'<div id="lf-hud" class="hud" aria-live="polite">Ready when you are</div>'+closeup('<p id="lf-goal">'+esc(g.goal)+(g.id===51?' You can also press A S D F.':'')+'</p>',
 '<div class="mini">'+btn('Pause',()=>{if(over)return;if(!paused)release();paused=!paused;$('pause').textContent=paused?'Resume':'Pause'},'','id="lf-pause"')+btn('Slower',()=>{slow=!slow;$('slow').className=slow?'selected':'';$('slow').setAttribute('aria-pressed',slow)},'','id="lf-slow" aria-pressed="false"')+btn('Restart',()=>play(easy))+(easy?'':btn('Try gentle',()=>play(true)))+'</div>'+(route.solo?'':btn('Story only',()=>winScene(true),'bare'))),'flight',draw,g.title+' · '+g.goal);
 handler=g.build(gameAPI({tone,fx,win,say:status,easy}));
 update=()=>{if(over&&freeze>.71)winScene(false)};
 cv.style.touchAction='none';cv.style.cursor='crosshair';cv.style.userSelect='none';
 function pos(e){let r=cv.getBoundingClientRect();return [cap(600*(e.clientX-r.left)/r.width,0,599.99),cap(360*(e.clientY-r.top)/r.height,0,359.99)]}
 function touch(x,y){if(!painted||over)return;if(paused){paused=false;$('pause').textContent='Pause';return}fingers.push({x,y,t:0});handler.tap?.(x,y)}
 function release(e){if(pressed===null||e&&e.pointerId!==pressed)return;pressed=null;if(!over&&lastPoint)handler.up?.(...(e?.type==='pointerup'?pos(e):lastPoint))}
 cv.onpointerdown=e=>{if(pressed!==null||e.button>0)return;e.preventDefault();wake();pressed=e.pointerId;try{cv.setPointerCapture(pressed)}catch{}lastPoint=pos(e);touch(...lastPoint)};
 cv.onpointermove=e=>{if(e.pointerId===pressed&&!over&&!paused){lastPoint=pos(e);handler.move?.(...lastPoint)}};
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=release;
 onKey=e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
 let j='asdf'.indexOf(e.key.toLowerCase());
 if(g.id===51&&j>=0){wake();touch(144+j*104,270);e.preventDefault()}else if(e.key==='Escape')$('pause').click()};
}
document.addEventListener('keydown',e=>{if(onKey)onKey(e)});
function winScene(skip){
 let m=d.stops[route.n],g=games[m.id],n=route.n+1;route.passes[n-1]=skip;
 let action=route.solo?btn('Play again',intro)+(route.use?btn('Use game',route.use,'hot'):btn('Browse games',()=>site?site.go('games'):shelf(),'hot')):btn('Replay',intro)+btn(n<3?'Take off again':'Fly home',n<3?()=>launch(n):arrive,'hot');
 shell(titlebar(m.place||g.title,'Lantern '+n+' · '+(skip?'Story mode':'Lit'),n)+closeup('<p class="gold">'+esc(skip?'We carried this light together.':g.ending)+'</p><article class="letter stack tight" style="margin:5px 0"><span class="label">'+esc(route.solo?'Example memory':'A memory from '+d.from)+'</span><p class="writing">'+esc(m.body)+'</p></article>',action),'flight',t=>vignette(g,t,true),'A lantern lights up above your memory');
 tune([55,62,67,71,74,76+route.n],.14)
}
function arrive(){
 let msg=['Three lanterns. One last descent.','Someone left the porch light on.','Look who’s waiting for you.','You made it, '+d.to+'.'];
 shell(titlebar(places[d.place],'The last mile',3)+closeup('<p id="lf-caption" class="writing">'+esc(msg[0])+'</p>'+(route.stars?'<p class="gold">'+route.stars+' '+(d.item?charms[d.item]:'★')+' caught on the way home</p>':''),btn('Replay landing',arrive,'bare')+btn('Open the letter',readLetter,'hot')),'flight',t=>landing(t), 'The balloon descends, the lights return, and two friends reunite');
 tune([48,55,60,64,67,72],.32);let beat=0,capN=-1;
 update=t=>{let i=instant?3:t<2.8?0:t<4.7?1:t<7.4?2:3;
 if(i!==capN){capN=i;$('caption').textContent=msg[i]}
 if(!instant&&t>2.4+beat*.45&&beat<15){tone([60,64,67,72,74,69,65,60,62,67,71,74,72,67,60][beat++],1);if(beat%4===1)tone(48+beat%8,1.8)}}
}
function readLetter(){
 let farewell=btn('Watch the landing',arrive)+(site?btn('Make a gift',()=>site.go('create'),'selected'):'')+btn('Fly again',()=>start(d,route.back),'hot');
 shell(titlebar('For '+d.to,'Home at last',3)+closeup('<article class="letter stack"><div class="row spread"><span style="color:#ba4845">♥</span><span class="label">'+esc(places[d.place])+'</span></div><p class="writing">'+esc(d.note)+'</p><h3>'+esc(d.from)+'</h3>'+(d.joke?'<span class="muted">P.S. '+esc(d.joke)+' made it home too.</span>':'')+'</article><div class="stack tight">'+d.stops.map((m,i)=>'<details class="paper" style="color:#262342"><summary style="cursor:pointer">'+games[m.id].icon+' '+esc(m.place||games[m.id].title)+'</summary><p class="writing" style="padding-top:10px">'+esc(m.body)+'</p></details>').join('')+'</div>',farewell),'flight',t=>landing(t,true),'Fireworks above your destination');
 tune([60,62,64,67,72,71,67,60],.28)
}
function exportFile(value){
 const target=$('export');
 const data=JSON.stringify(value).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
 const src='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Lantern Flight</title><body style="margin:0;background:#17182e"><div id="lantern"></div><scr'+'ipt>('+lantern.toString()+')('+data+')</scr'+'ipt>';
 try{const a=document.createElement('a');const uri=URL.createObjectURL(new Blob([src],{type:'text/html;charset=utf-8'}));a.href=uri;a.download=value?'Your-Lantern-Flight.html':'PlayYourStory-Studio.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(uri),5000);
 target.textContent='Open the downloaded HTML file in a browser to play offline.'}catch{target.textContent='Download failed. Please use the gift link instead.'}
}
// Host adapters never run for downloaded gifts or the dedicated recipient page.
function storefront(){
 function clear(){
  turn++;thumbs=[];particles=[];update=painting=onKey=cv=c=route=null;handlers={};d=draft;
  root.replaceChildren();root.hidden=true;
  if(master){master.disconnect();master=null}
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
  browse(){shelf()},
  featured(i){if(games[i])trial(games[i],home)},
  use(i){if(games[i]){trial(games[i],home);takeGame(games[i])}},
  play(gift,back=home){start(gift||sample(),back)},
  choose(place){draft.place=place;save();site.go('create')},
  hasDraft(){return !!(draft.from||draft.to||draft.note||draft.stops.some(s=>s.body.trim()))},
  adopt(gift){
   if(this.hasDraft()&&!confirm('Use this story in place of the current draft? Your names will stay.'))return;
   draft=d={...gift,to:draft.to,from:draft.from};save();site.go('create')
  }
 }
}

if(payload){
 d=payload;route={n:0,solo:false,passes:[],back:null};
 shell('<div class="hero">'+canvas()+'<section class="copy"><div class="label">A special delivery from '+esc(d.from)+'</div><h1>For <em>'+esc(d.to)+'</em></h1><p>Three stops. A little pilot. Someone is waiting for you.</p>'+btn('Open my gift',()=>start(d,null),'hot')+'</section></div>','gift',t=>{stage(0,t,d.place);balloon(root.clientWidth<580?310:448,257+sin(t*1.8)*7,1.01,false);bunting(t)})
}else if(!site)home()
requestAnimationFrame(frameLoop)
if(site) return storefront()
}
