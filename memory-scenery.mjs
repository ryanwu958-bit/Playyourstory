// An environment belongs to the generated score. It never changes the hit
// boxes or contains actors, game pieces, imported photos or the writer's text.
// These functions are copied into lantern() for the downloadable player.

// Used when a writer changes the location by hand. A generated score keeps
// its original art direction, e.g. the sunset shore of a city, until then.
export function memoryBackdropFor(scene){
 const kinds={
  interior:'cafe library home cinema school ballroom homefire diner bedroom aquarium teashop readingroom',
  kitchen:'kitchen bakery bakerycafe',
  studio:'studio workshop artroom arcade',
  street:'city market paris singapore skyline rooftop rainstreet bridge fair',
  transit:'station platform busstop trainhall airport',
  garden:'park garden forest campsite farm blossom parkway',
  coast:'beach river seaside harbor brook pier coast lake',
  mountain:'mountain snowfield',court:'court stadium',nightSky:'sky observatory'
 }
 return Object.keys(kinds).find(k=>kinds[k].split(' ').includes(scene))||'interior'
}

// Shared by the location chooser and player. Keep actual clock values out
// of the generated score. A sign only gets digits from the writer's text.
export function memoryTravelContext(memory,confirmedMention){
 const text=String(memory||'').normalize('NFKC')
 const airfield=/\b(?:airports?|airfield|flight gate|departure (?:lounge|gate|terminal|hall)|arrivals? (?:hall|terminal)|boarding gate|jet ?bridge|(?:baggage|luggage) (?:claim|carousel|reclaim|hall|drop|belt)|aeropuerto|aéroport|salle d['’]embarquement|puerta de embarque)\b|(?:飛|飞)?[机機][场場]|航站[楼樓]|候[机機][室厅廳楼樓]|登[机機][口門门]|行李(?:提取[处處]?|[转轉][盘盤])|到[达達]大[厅廳]/giu
 const flight=/\b(?:red[ -]eye(?: flight)?|boarding (?:pass|call)|connecting flight|flight(?! (?:of|simulator|mode|school|jacket|attendant|path|plan|risk|deck)\b)|gate [a-z]\d{1,3}|(?:check(?:ed|ing)?|collect(?:ed|ing)?|claim(?:ed|ing)?) (?:my |your |our |the )?baggage)\b|(?:[红紅]眼)?航班|登[机機]牌|登[机機]广播|[转轉][机機]|托[运運]行李/giu
 let airport='',clock=null
 for(const rx of [airfield,flight]){
  for(const m of text.matchAll(rx)){
   const before=text.slice(0,m.index),after=text.slice(m.index+m[0].length)
   if(!confirmedMention(text,m[0])||
    /\b(?:toy|model|postcard of|photo of|picture of|movie about|on the way to|train to|bus to) (?:the |an? )?$|(?:模型|照片上的|去往|开往|前往)$/iu.test(before)||
    /^ (?:bus|shuttle|train|express|metro|station|railway|taxi|hotel|road|poster|photo|map|model|sauce|gravy)\b|^(?:大巴|快[线線]|巴士|地[铁鐵]|站|酒店|模型)/iu.test(after))continue
   airport=m[0];break
  }
  if(airport)break
 }
 // Accept meridiem, 24-hour and Chinese civil times. Bare numbers such as
 // a gate, duration or seat number never go on a clock.
 const hours=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve']
 const timeText=text.replace(/\b[a-z]+(?=\s+(?:[ap]\.?\s?m\b|in the (?:morning|evening|afternoon)\b|at night\b))/giu,
  word=>String(hours.indexOf(word.toLowerCase())+1||word))
 const times=/(?<![\d:])(?:(?:凌晨|早上|上午|下午|傍晚|晚上|午夜|深夜)\s*)?(?:([01]?\d|2[0-3])(?::([0-5]\d)(?:\s*[ap]\.?\s?m\.?)?|(?:\s*[ap]\.?\s?m\.?|\s+in the (?:morning|evening|afternoon)|\s+at night))\b|([\d零〇一二两兩三四五六七八九十]{1,3})[点點時时](半|[\d零〇一二三四五六七八九十]{1,3}分)?(?!钟?后|鐘?後|小[时時]))/giu
 const numeral=s=>{
  if(/^\d+$/u.test(s))return +s
  const number=v=>v?'零一二三四五六七八九'.indexOf(v):0
  const [a,b]=s.replace(/[两兩]/gu,'二').replace(/^[零〇]/u,'').split('十')
  return b==null?number(a):10*(a?number(a):1)+number(b)
 }
 for(const m of timeText.matchAll(times)){
  const phrase=m[0].trim()
  if(!confirmedMention(timeText,phrase)||/^[:\d]/u.test(timeText.slice(m.index+m[0].length)))continue
  let hour=m[1]==null?numeral(m[3]):+m[1]
  const minute=m[4]==='半'?30:m[4]?numeral(m[4].slice(0,-1)):+m[2]||0
  const period=/at night|深夜/iu.test(phrase)?(hour<6||hour===12?'AM':'PM'):
   /p\.?\s?m|afternoon|evening|下午|傍晚|晚上/iu.test(phrase)?'PM':
   /a\.?\s?m|morning|凌晨|早上|上午|午夜/iu.test(phrase)?'AM':''
  if(hour<0||hour>23||minute<0||minute>59||period&&hour>12)continue
  if(period)hour=hour%12+(period==='PM'?12:0)
  clock={hour,minute,period}
  break
 }
 const overnight=airport&&Array.from(text.matchAll(/\bred[ -]eye\b|[红紅]眼航班/giu)).some(m=>confirmedMention(text,m[0]))
 const h=clock?.hour,light=h==null?(overnight?'night':null):
  h<5||h>=20?'night':h<7?'dawn':h>=18?'dusk':h===12?'noon':'natural'
 return {airport,clock,light}
}

// Shared by the editor and the offline player. A 16 by 10 thumbnail is
// enough to identify a transparent frame or a smooth wash without details.
// Require spatial detail in the upper scene. A plain floor is intentional.
export function visibleMemoryStage(rgba){
 if(rgba?.length!==640)return false
 const delta=(i,j)=>Math.abs(rgba[i]-rgba[j])+Math.abs(rgba[i+1]-rgba[j+1])+Math.abs(rgba[i+2]-rgba[j+2])
 let solid=0,contrast=0,details=0,vertical=0,light=0,shade=0,extreme=0
 const columns=new Set()
 for(let i=0;i<640;i+=4){
  if(rgba[i+3]<=224)continue
  solid++
  if(Math.max(rgba[i],rgba[i+1],rgba[i+2])>=20)light++
  if(Math.min(rgba[i],rgba[i+1],rgba[i+2])<=235)shade++
  if(delta(i,0)>24)contrast++
  if(i>=64&&delta(i,i-64)>16)vertical++
  if(i%64&&delta(i,i-4)>510)extreme++
  if(i<448&&i%64>=4&&i%64<60){
   const edge=Math.abs(2*rgba[i]-rgba[i-4]-rgba[i+4])+
    Math.abs(2*rgba[i+1]-rgba[i-3]-rgba[i+5])+Math.abs(2*rgba[i+2]-rgba[i-2]-rgba[i+6])
   if(edge>17){details++;columns.add(i%64)}
  }
 }
 // A blank JPEG can have a noisy black floor, a single sharp seam or a
 // full-frame checker. Keep dark scenes with localized pools of light.
 return solid>=148&&light>=5&&shade>=5&&contrast>=12&&vertical>=5&&details>=5&&columns.size>=4&&extreme<110
}

export function paintMemoryLandscape(g,env){
 const {sin,cos,abs,round,min,max,floor}=Math
 const {L,R,U,B,scene,kind,inside,weather,night,dusk,dawn,noon,seed,water,horizon:h,panes:tint,features,roomPlan}=env
 const snow=weather==='snow'||scene==='snowfield',rain=weather==='rain'||weather==='fog'
 const urban=kind==='street'||kind==='transit',trees=kind==='garden'||kind==='mountain'
 const sky=night?(urban?['#151436','#28244f','#5b477e','#ec8374']:water?['#101f46','#194375','#466697','#d09596']:
  ['#14143e','#282e63','#455b98','#b491b6']):
  rain?['#5a719d','#83a4ba','#b5c5cc','#f0d8c1']:
  dusk?['#654e96','#c36d9a','#fa9b7e','#ffdc91']:
  dawn?['#8173a4','#cf9caf','#ffc497','#ffedbe']:
  snow?['#638cbb','#92bcd6','#cfe0ea','#fff1d5']:
  noon?['#3886c0','#79cdec','#b8f1ee','#fff5d3']:['#528dc1','#7cbfdf','#b7e4e4','#ffebbb']
 const ink=night?'#272441':'#443047',deep=night?'#333457':'#654360',wood=night?'#714958':'#ae6354'
 const copper=night?'#bb7461':'#ea9561',cream='#ffde9d',shine=night?'#fff2ba':'#fff8d6'
 const leaf=snow?['#3d5879','#617899','#b9d0df','#e9f6f7']:
  night?['#1f304b','#274259','#35616d','#56877e']:
  weather==='petals'||scene==='blossom'?['#634360','#b45e7a','#f395a8','#ffd0c7']:
  weather==='leaves'?['#644255','#a75248','#e97a42','#ffc168']:
  dusk?['#383751','#595060','#9c775b','#dba85c']:
  [['#234e56','#337467','#68a360','#b0cc68'],['#283e58','#317079','#6da98a','#d0d68e'],
   ['#303c50','#456856','#8ca55f','#dccb74']][(seed>>>11)%3]
 // Reproducible in previews and in the gift. Use different runs of the
 // generator per layer so a new crop never moves the principal buildings.
 let state=seed
 function at(seedOffset){state=(seed+seedOffset)>>>0}
 function r(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
 const pick=a=>a[floor(r()*a.length)]
 function box(x,y,w,h,col){
  if(w<=0||h<=0)return
  g.fillStyle=col;g.fillRect(round(x),round(y),max(1,round(w)),max(1,round(h)))
 }
 function wash(x,y,w,h,...cols){
  const q=g.createLinearGradient(0,y,0,y+h)
  cols.forEach((v,j)=>q.addColorStop(j/(cols.length-1),v));box(x,y,w,h,q)
 }
 function light(x,y,radius,col,amount=1){
  const alpha=g.globalAlpha
  if(amount!==1)g.globalAlpha=alpha*amount
  const q=g.createRadialGradient(x,y,1,x,y,radius)
  q.addColorStop(0,col+'ab');q.addColorStop(.4,col+'4a');q.addColorStop(1,col+'00')
  box(x-radius,y-radius,2*radius,2*radius,q)
  if(amount!==1)g.globalAlpha=alpha
 }
 const fixtures=[]
 function fixture(x,y,radius){
  light(x,y,radius,'#ffb665');fixtures.push([x,y])
 }
 function pool(x,y,width,depth,col,alpha=1){
  const value=g.globalAlpha
  g.globalAlpha=alpha*value
  for(let i=0;i<6;i++){
   const f=1-i*.133
   tuft(x,y,width*f,depth*f,col+'14',2)
  }
  g.globalAlpha=value
 }
 function cone(x,y,z,width,col){
  for(let i=0;i<3;i++){
   const w=width*(1-i*.3)
   facet(col+'08',[x-4,y],[x+4,y],[x+w,z],[x-w,z])
  }
  pool(x,z,width*1.22,width*.24,col)
 }
 // Integer scan lines give the architecture, trees and banks of clouds
 // the same square edges as the character art, even on a retina screen.
 function tuft(x,y,w,h,col,step=2){
  for(let a=-h;a<h;a+=step){
   const k=round(w*Math.sqrt(max(0,1-((a+.5*step)/h)**2))/step)*step
   if(k)box(x-k,y+a,k*2,step,col)
  }
 }
 function streak(x,y,u,v,w,col){
  const dx=u-x,dy=v-y,n=max(1,abs(dx),abs(dy))
  for(let j=0;j<=n;j++)box(x+j*dx/n,y+j*dy/n,w,w,col)
 }
 // Scanline fills keep slanted wings, roof panels and reflections crisp
 // even when the gift is exported to a low-resolution canvas.
 function facet(col,...points){
  const heights=points.map(p=>p[1])
  const bottom=max(...heights)
  for(let y=round(min(...heights));y<bottom;y++){
   let l=Infinity,r=-Infinity
   for(let j=0;j<points.length;j++){
    const [x0,y0]=points[j],[x1,y1]=points[(j+1)%points.length]
    if((y0>y)===(y1>y))continue
    const x=x0+(x1-x0)*(y-y0)/(y1-y0)
    l=min(l,x);r=max(r,x)
   }
   if(l<r)box(round(l),y,round(r)-round(l),1,col)
  }
 }
 function clouds(){
  at(40)
  const tones=night?['#8380b729','#c59fbc2d']:dusk||dawn?['#d7819766','#ffcca279']:['#d3e6ee68','#fff9daab']
  for(let n=0;n<10;n++){
   const x=round(r()*640)-20,y=25+floor(r()*92),w=21+floor(r()*64)
   // One connected shape with an uneven crest and a long, thin edge.
   const lobes=3+floor(r()*5),crest=1+floor(r()*(lobes-2)),height=4+r()*18
   for(let i=0;i<lobes;i++){
    const u=x+(i/(lobes-1)-.5)*w*1.4,a=(height+4*r())/(1+.8*abs(i-crest))
    tuft(u,y-a*.6,w*(1/lobes+.13*r()),a,tones[0])
    tuft(u-3,y-a*.94,w*(1/lobes+.07),a*.67,tones[1])
   }
   for(let j=0;j<4;j++)box(x-w+r()*w*1.6,y+j*2,w*(.2+r()*.7),1+r()*2,tones[1])
  }
 }
 function ridge(y,amplitude,key,col,lit){
  at(key)
  const phase=r()*12,scale=45+r()*20
  for(let x=L;x<R;x+=2){
   const b=y-amplitude*(.55+.26*sin(x/scale+phase)+.19*sin(x/27+.3*key)+.1*cos(x/8)+.04*r())
   box(x,b,2,h-b+3,col)
   if(lit)box(x,b,2,1+floor(r()*3),lit)
  }
 }
 function skyline(y,far){
  const face=night?['#353863','#4c4770','#544b77']:dusk?['#87516d','#a15f75','#ba6d78']:['#668298','#839ca6','#92adb6']
  const shade=night?'#2b3158':dusk?'#714764':'#5c778e'
  const step=far?24:38
  for(let j=floor(L/step)-1;j<=Math.ceil(R/step);j++){
   at(j*137+(far?50:23))
   const x=j*step,w=step+2+floor(r()*8),roof=y-floor((far?58:35)*r())-15,front=floor(w*.68)
   box(x,roof,w,y-roof,shade);box(x,roof,front,y-roof,pick(face))
   box(x+3,roof-3,w-8,3,shade);box(x,roof,w,2,'#fff2c640')
   if(r()>.65){box(x+w/2,roof-11,3,11,shade);box(x+w/2,roof-13,3,2,cream)}
   for(let a=roof+6;a<y-3;a+=8)for(let b=x+4;b<x+front-2;b+=6){
    if(r()<.38)box(b,a,3,4,night||dusk?pick(['#fcd49c','#f19a80','#9897bd']):'#d9eef586')
    else box(b,a,3,4,'#2c345436')
   }
   if((night||dusk)&&!far&&j%3===0){
    box(x+8,roof-13,2,11,shade);box(x+8,roof-14,2,3,'#ffa284')
    light(x+9,roof-13,12,'#ff7162',.7)
    light(x+front*.55,roof+14,33,j%2?'#ffb468':'#8cd5fd',.32)
   }
  }
 }
 function bush(x,y,w,scale,shade=leaf){
  for(let j=0;j<12;j++){
   const a=(j/11-.5)*w,b=y-scale*(.3+.8*r()+.6*sin(j*.285)),z=scale*(.54+r()*.7)
   tuft(x+a,b,z*1.32,z,shade[0]);tuft(x+a-1,b-z*.3,z*1.15,z*.78,shade[1])
   tuft(x+a-2,b-z*.66,z*.91,z*.44,shade[2])
   for(let i=0;i<9;i++)box(x+a-z+2*r()*z,b-z*(.5+.66*r()),2+3*r(),2,r()<.42?shade[3]:shade[1])
  }
 }
 function tree(x,y,z){
  const trunk=night?'#2c2944':'#68434b',dir=x<300?1:-1
  const a=x+dir*16*z,b=y-108*z
  streak(x,y-8*z,x-4*z,y-69*z,12*z,trunk);streak(x-4*z,y-69*z,a,b,10*z,trunk)
  streak(x,y-10*z,x-4*z,y-68*z,3*z,wood)
  for(let i=0;i<6;i++){
   const u=a+z*(i-2.5)*17,v=b-z*(16+r()*28)
   streak(a,b+18*z,u,v,5*z,trunk);bush(u,v,32*z,11*z)
  }
  bush(a,b-z*48,64*z,14*z)
 }
 function floorBoards(y,colors){
  wash(L,y,R-L,B-y,...colors)
  let n=0
  for(let a=y;a<B;a+=max(6,round((a-y)*.21+6))){
   const depth=max(6,round((a-y)*.21+6)),span=round(depth*3.9)
   box(L,a,R-L,1,'#3c244a44');box(L,a+1,R-L,1,'#fff4d433')
   for(let j=floor(L/span)-1;j*span<R;j++){
    const x=j*span+(n%2)*span*.5
    box(x,a+1,1,depth-1,'#30143828')
    if(depth>9)box(x+4,a+depth*.54,span*.32,2,'#ffddad16')
   }
   n++
  }
 }
 function lamp(x,y,z){
  box(x-2*z,y-74*z,5*z,76*z,ink);box(x-z,y-75*z,z,74*z,wood)
  box(x-6*z,y-6*z,13*z,8*z,ink)
  box(x-9*z,y-94*z,19*z,25*z,deep);box(x-6*z,y-91*z,13*z,18*z,cream)
  box(x-4*z,y-89*z,5*z,14*z,shine);box(x-12*z,y-95*z,25*z,4*z,ink)
  box(x-8*z,y-98*z,17*z,3*z,wood);box(x-3*z,y-102*z,7*z,5*z,ink)
  if(night||dusk||rain)light(x,y-82*z,34*z,'#ffbf62')
 }
 function fence(y){
  box(L,y-21,R-L,6,deep);box(L,y-21,R-L,2,copper)
  box(L,y-9,R-L,3,ink)
  for(let x=floor(L/28)*28;x<R;x+=28){
   box(x,y-25,5,27,ink);box(x+1,y-25,2,24,wood);box(x-1,y-26,7,2,cream)
  }
 }
 function apartment(x,y,w,dir){
  const wall=night?['#493553','#605069','#63435d']:['#be7661','#62948b','#af6753','#d4966b']
  const roof=pick([deep,wood,night?'#355168':'#47797b'])
  box(x,y,w,h-y,ink);box(x+3,y+4,w-6,h-y-7,pick(wall))
  for(let j=0;j<7;j++)box(x-3+j*3,y-j*2,w+6-j*6,3,j%2?deep:roof)
  for(let f=y+14;f<h-73;f+=31){
   for(let k=10;k<w-14;k+=23){
    box(x+k-1,f-2,17,24,ink);box(x+k+1,f,13,18,r()>.48?cream:'#8c94af')
    box(x+k+7,f,2,18,deep);box(x+k+1,f+6,13,2,deep)
    box(x+k-2,f+19,19,3,wood);box(x+k-2,f+19,19,1,copper)
   }
  }
  box(x-4,h-61,w+8,9,deep);box(x+6,h-54,w-12,44,ink)
  for(let b=x+9;b<x+w-15;b+=16){
   box(b,h-49,13,27,night||rain?'#fabe7c':'#9acad0')
   box(b,h-46,13,5,'#fff3d764')
  }
  for(let b=x-5,j=0;b<x+w+5;b+=10,j++){
   box(b,h-63,10,16,j%2?roof:'#f6ce93')
   box(b+1,h-48,8,4,j%2?deep:wood)
  }
  box(x+(dir===1?w-6:0),y+2,5,h-y,ink)
  box(x,h-7,w,7,deep);box(x,h-7,w,2,copper)
  if(scene==='paris'){
   // Slate mansards, dormers and the long iron balcony rails.
   for(let i=0;i<12;i++)box(x+i,y-i*2,w-2*i,3,i%3?'#51485e':'#686277')
   for(let k=9;k<w-12;k+=22){
    box(x+k,y-16,12,15,deep);box(x+k+2,y-13,8,10,night?cream:'#c4d2cc')
    box(x+k-2,y-17,16,3,copper)
   }
   for(let j=y+28;j<h-69;j+=31){
    box(x+2,j,w-4,2,ink);box(x,j+7,w,4,deep)
    for(let k=x+4;k<x+w;k+=6)box(k,j,1,7,ink)
   }
  }
 }
 function stationClock(x,y){
  if(features.clock)return
  box(x-4,y-29,8,19,ink)
  tuft(x,y,19,19,ink,1);tuft(x,y,16,16,copper,1);tuft(x,y,14,14,cream,1)
  for(let j=0;j<12;j++)box(x+11*sin(j*Math.PI/6)-1,y+11*cos(j*Math.PI/6)-1,2,2,wood)
  const {hour=10,minute=3}=features.clockTime||{}
  for(const [n,z] of [[hour*5+minute/12,7],[minute,10]]){
   const angle=n*Math.PI/30
   streak(x-1,y-1,x-1+z*sin(angle),y-1-z*cos(angle),2,deep)
  }
 }
 function departures(){
  const dark='#171d36',face='#283457',accent='#ffce77',lit='#ffe498'
  for(const a of [48,142]){
   box(a,39,6,29,dark);box(a+2,48,2,20,'#778bad')
  }
  box(18,65,155,53,dark);box(20,64,151,51,'#587697')
  box(22,67,147,46,dark);box(22,68,147,2,'#364669')
  box(25,71,37,38,accent);box(25,105,37,4,'#da8145')
  // Outbound airplane pictogram. No arbitrary flight or gate numbers.
  streak(32,94,53,82,4,dark);streak(40,90,34,83,4,dark)
  streak(48,87,48,98,3,dark);streak(32,95,30,91,3,dark)
  box(31,101,24,2,dark)
  const clock=features.clockTime
  if(clock&&!features.clock){
   const {hour,minute,period}=clock
   const hh=period?(hour%12||12).toString():String(hour).padStart(2,'0')
   const value=hh+':'+String(minute).padStart(2,'0')
   const digits=['75557','26227','71747','71717','55711','74717','74757','71111','75757','75717']
   // Three-column split-flap numerals, plus the narrower colon.
   const glyph=(a,b,rows,z,w=3)=>{
    for(let j=0;j<5;j++)for(let i=0;i<w;i++){
     if(rows[j]&(1<<w-i-1))box(a+i*z,b+j*z,z,z,lit)
    }
   }
   let x=70+(hh.length===1?7:0)
   for(const ch of value){
    if(ch===':'){
     box(x,83,3,4,lit);box(x,92,3,4,lit);x+=7
    }else{
     box(x-2,77,14,26,face);box(x-2,89,14,2,dark)
     glyph(x,80,digits[+ch],4);x+=16
    }
   }
   if(period){
    glyph(x+2,89,period==='AM'?'25755':'65744',2)
    glyph(x+10,89,[17,27,21,17,17],2,5)
   }
   light(104,85,54,'#edb362',.17)
  }else for(let j=0;j<4;j++){
   const y=73+j*9
   box(68,y,97,8,face)
   for(let i=0;i<10;i++)box(72+i*6+(i>3?5:0),y+2,4,4,pick(['#8bbcc6','#eead67','#7c869c']))
   box(147,y+2,12,4,j===1?accent:'#65d2c5')
  }
 }
 function jet(){
  // A parked narrow-body viewed through the long pane. The far wing is
  // behind the fuselage and the near turbofan hangs under the near wing.
  const shadow='#303a60',belly=night?'#53638f':'#7f96ab',body=night?'#a7cfdf':'#f4e9d2'
  const fin=seed%2?'#d16177':'#3285a7'
  tuft(343,178,129,5,'#202548a0')
  for(const x of [238,352,364]){
   box(x,153,4,22,shadow);box(x,156,2,18,'#91a6b4')
   tuft(x+1,174,5,5,ink,1);box(x,173,3,3,'#98b9c5')
  }
  facet(belly,[288,135],[377,111],[391,112],[350,136])
  facet(shadow,[385,138],[434,77],[453,77],[447,135])
  facet(fin,[388,137],[435,79],[451,79],[446,132])
  facet('#f3c69e',[396,128],[445,96],[451,94],[406,130])
  facet('#ffffff4b',[435,79],[440,79],[406,121],[396,128])
  facet(body,[197,146],[201,141],[217,130],[226,128],[402,128],[459,133],[464,138],[427,149],[396,157],[221,157],[205,154],[197,150])
  facet(belly,[197,148],[219,152],[379,152],[462,137],[441,147],[398,161],[222,161],[204,156],[197,151])
  box(226,128,175,3,'#fff9d6')
  box(224,158,170,4,shadow);box(230,148,170,2,fin)
  facet(shadow,[206,138],[217,131],[232,131],[227,138])
  box(218,132,2,6,body)
  for(let x=244;x<=406;x+=7){
   box(x,138,4,6,shadow)
   if(r()>.29)box(x,139,3,4,r()<.5?'#ffe5a3':'#a9d5eb')
  }
  for(const x of [233,300,382]){
   box(x,133,9,19,belly);box(x+1,134,7,16,body);box(x+3,137,4,5,shadow)
  }
  facet(shadow,[423,137],[441,137],[483,144],[480,149],[459,147])
  facet(body,[423,136],[442,135],[483,143],[479,146])
  facet(shadow,[289,147],[349,147],[425,175],[398,176],[322,162])
  facet('#91abbf',[296,147],[349,145],[425,173],[402,174])
  streak(312,150,402,172,2,body)
  facet(fin,[410,171],[425,170],[435,158],[430,173],[418,175])
  box(335,156,15,11,shadow)
  box(323,157,26,17,belly);box(322,157,25,4,body)
  tuft(321,166,10,10,body,1);tuft(321,166,8,8,shadow,1)
  tuft(321,166,5,5,'#26304e',1);box(319,164,4,4,'#7c95ad')
  box(349,160,5,11,shadow);box(354,162,4,7,'#243055')
  for(const [a,b] of [[440,78],[432,159],[276,127]]){
   light(a,b,9,'#fc695b');box(a-1,b-1,3,2,'#ffc9a1')
  }
 }
 function airfield(){
  at(180)
  if(night)wash(L,U,R-L,147-U,'#0c183b','#17295b','#294976','#715585')
  if(night&&!rain&&!snow)for(let i=0;i<145;i++){
   const a=L+r()*(R-L),z=51+r()*78
   box(a,z,1+r(),1+r(),'#cde0ffb7')
  }
  // Distant apron buildings and the glass control tower.
  for(let a=L;a<R;a+=28){
   const z=143-r()*18
   box(a,z,29,145-z,'#33416a');box(a+4,z-2,11,2,'#304261')
   for(let d=2;d<26;d+=5)if(r()>.32)box(a+d,z+3,3,2,pick(['#ffaa75','#90d5eb','#738eb8']))
  }
  const steel='#334361',lit=night?'#9fdff2':'#f3ecd1'
  box(207,98,13,47,steel);box(209,105,5,39,'#586b89')
  facet(steel,[194,87],[232,87],[227,100],[200,100])
  for(let j=0;j<5;j++)box(199+j*6,89,4,6,j===2?cream:lit)
  box(191,84,44,4,steel);box(202,79,22,6,steel)
  box(212,69,2,11,steel);box(212,68,3,3,'#f28b70')
  light(213,69,12,'#ff646c')
  wash(L,142,R-L,59,night?'#282e52':'#6b8297',night?'#48567b':'#91a3aa')
  for(const y of [143,152,168,183]){
   for(let x=L;x<R;x+=6+(y-140)*.52){
    const col=pick(['#88c7ff','#ffcc88','#7af5ea','#f6a365'])
    box(x,y,3,2,col)
    if(r()<.36)light(x,y,7,col)
    if(y>160)box(x,y+3,2,5,col+'57')
   }
  }
  for(let a=L;a<R;a+=48)box(a,161,24,2,'#e8cb864d')
  if(!features.plane)jet()
  for(const x of [135,502]){
   box(x,99,3,61,steel);box(x-9,99,21,4,steel)
   box(x-7,102,17,3,cream);light(x+1,105,26,'#ffb86c')
  }
  for(let j=0;j<2;j++){
   const x=84+j*365
   box(x,169,32,8,steel);box(x,165,11,7,'#c88056')
   box(x+3,166,7,4,lit);box(x+14,163,17,11,'#788ca4')
   box(x+4,176,5,4,ink);box(x+22,176,5,4,ink)
  }
 }
 // Highlights on polished stone are broad and broken into bands. Keeping
 // the reflections low in contrast leaves room for the gesture outlines.
 function concourseFloor(y,cool){
  const dark=cool||night
  wash(L,y,R-L,B-y,...(dark?['#636d95','#46466d','#282d50']:['#dfc6a0','#b08576','#6d4b60']))
  at(671)
  for(let i=-2;i<9;i++){
   const x=18+i*91,col=i%3?'#87e6ff':'#ffa975'
   wash(x-17,y,34,163,col+'4e',col+'00')
   wash(x-6,y,11,133,col+'47',col+'00')
   for(let j=0;j<38;j++)box(x-12+r()*24,y+r()*138,2+r()*17,1+r(),col+'46')
  }
  for(let j=-8;j<=8;j++){
   const end=300+j*(48+(B-y)*.53)
   streak(300+j*48,y,end,B,1,'#11183e63');streak(301+j*48,y,end+1,B,1,'#ffecd130')
  }
  for(let i=0;i<12;i++){
   const z=y+6+i*(9+i*5)
   if(z>B)break
   box(L,z,R-L,2,'#171b424d');box(L,z+2,R-L,1,'#f7cea14a')
  }
 }
 function seatRow(x,y,n,z){
  if(features.bench)return
  const w=32*z,edge='#202745'
  for(let i=0;i<n;i++){
   const a=x+i*w
   const seat=(dx,dy,u,v,col)=>box(a+dx*z,y+dy*z,u*z,v*z,col)
   seat(4,-15,4,15,edge);seat(1,-3,11,3,edge)
   seat(0,-44,31,31,edge);seat(2,-46,27,34,edge)
   seat(2,-43,27,23,'#365577');seat(3,-43,25,2,'#75b4bc')
   seat(5,-40,21,16,'#284568')
   seat(0,-19,31,7,edge);seat(2,-19,27,4,'#517994');seat(3,-19,26,1,'#aad2d8')
   seat(-1,-26,3,14,'#657796');seat(-2,-28,6,3,'#c4bdac')
   if(i===n-1){seat(25,-14,4,14,edge);seat(22,-3,11,3,edge)}
  }
 }
 function carryOn(a,y){
  if(features.luggage)return
  const edge='#232843'
  for(const x of [a+9,a+21]){
   box(x,y-60,3,24,edge);box(x+1,y-56,1,16,'#91b5bd')
   box(x-3,y-6,6,6,edge)
  }
  box(a+7,y-60,18,4,edge)
  box(a,y-41,32,35,edge);box(a+2,y-44,28,37,edge)
  box(a+2,y-40,28,31,'#2b777a');box(a+3,y-41,24,3,'#87d4bd')
  box(a+23,y-38,7,27,'#214765')
  for(let i=0;i<4;i++)box(a+5+i*5,y-36,2,24,'#54a597')
  box(a+18,y-37,7,10,'#f2b771');box(a+18,y-34,7,2,'#f9e0b4')
 }
 function planter(x,y,w){
  if(features.plant)return
  // Overlapping split leaves silhouette a foreground edge without
  // extending into the lower controls. The rim catches the wall light.
  tuft(x,y+39,w+11,9,'#2316326e')
  for(let i=0;i<21;i++){
   const base=x+(r()-.5)*w*1.5,dx=-32+64*r(),z=13+r()*23
   const bend=base+dx*.58,tip=base+dx
   facet(leaf[(i+1)%2],[base-5,y],[bend-9,y-z*.74],[tip,y-z],[bend+5,y-z*.72],[base+3,y])
   streak(base,y-4,tip,y-z,2,i%4?leaf[2]:leaf[3])
  }
  const clay=night?'#4a4668':'#9d5852'
  facet(ink,[x-w,y],[x+w,y],[x+w-6,y+45],[x-w+6,y+45])
  facet(clay,[x-w+4,y+6],[x+w-5,y+6],[x+w-10,y+41],[x-w+10,y+41])
  for(let j=-w+13;j<w-8;j+=8)box(x+j,y+10,2,27,'#ffd39326')
  box(x-w-2,y-3,w*2+4,10,ink);box(x-w-1,y-2,w*2+2,5,wood);box(x-w,y-2,w*2,2,copper)
 }
 function bench(x,y,z=1){
  if(features.bench)return
  const w=108*z
  tuft(x+w/2,y+2,w*.61,6*z,'#25183968')
  for(const u of [x+9*z,x+w-16*z]){
   box(u,y-42*z,7*z,42*z,ink)
   box(u+z,y-40*z,2*z,38*z,'#9688a1')
  }
  for(const [dy,dx] of [[46,0],[36,0],[23,-3],[16,-4]]){
   const u=x+dx*z,b=y-dy*z
   box(u,b,w,9*z,ink);box(u+z,b,w-2*z,6*z,wood)
   box(u+z,b,w-2*z,2*z,copper)
   for(const a of [10,95])box(u+a*z,b+3*z,2*z,2*z,cream)
  }
 }
 function terminal(){
  at(249)
  const frame='#202941',steel='#4b6284',rim='#87b9c8',lamp='#ffe4a9'
  // Repeating bays continue into the wide-screen margins. The largest
  // pane is left unbroken across the aircraft.
  for(let x=L-20;x<R;x+=67){
   facet('#bcdef311',[x,59],[x+12,59],[x+68,189],[x+53,189])
   if(r()>.5)facet('#a7ffff19',[x+19,60],[x+24,60],[x+78,149],[x+75,149])
  }
  for(const x of [7,85,181,487,564]){
   box(x,45,7,149,frame);box(x,50,2,138,steel);box(x+6,52,1,136,rim)
   box(x-2,172,11,18,frame);box(x-2,172,9,2,steel)
  }
  box(L,185,R-L,16,frame);box(L,186,R-L,4,steel);box(L,186,R-L,2,rim)
  box(L,196,R-L,2,'#76c8d4')
  for(const [x,d] of [[6,1],[584,-1]]){
   streak(x,119,x+d*75,44,9,frame);streak(x+1,119,x+1+d*75,44,3,steel)
   box(x-6,55,18,143,frame);box(x+3,61,4,137,steel)
  }
  // Arched soffit with inset amber and ice-white luminous panels.
  wash(L,U,R-L,40-U,'#141832',frame)
  for(let x=36*floor(L/36);x<R;x+=36){
   const b=300+(x-300)*.84
   facet('#51608857',[x,0],[x+23,0],[b+20,39],[b,39])
   streak(x,0,b,40,1,'#8edde648')
  }
  for(let x=L;x<R;x+=2){
   const z=49+min(37,((x-300)/54)**2)
   box(x,36,2,z-36,steel);box(x,z-16,2,24,frame)
   box(x,z-9,2,3,'#395272');box(x,z+4,2,2,rim)
   if((x+960)%88<65)box(x,z-4,2,3,'#e5bd85')
  }
  for(const x of [64,187,414,536]){
   box(x-12,56,23,3,lamp);light(x,61,41,'#fdb664')
  }
  concourseFloor(200,night)
  for(const x of [64,531]){
   tuft(x,219,110,9,'#191c44a3')
   facet('#20264833',[x-64,213],[x+68,213],[x+69+(x-300)*.16,264],[x-74+(x-300)*.16,264])
  }
  seatRow(-6,215,5,1.05)
  if(features.kiosk){
   box(488,92,120,123,frame);wash(494,110,106,72,'#be7857','#652e44')
   for(let x=495;x<600;x+=17){
    box(x,96,14,8,wood);box(x,111,14,3,lamp)
    for(let j=0;j<3;j++)box(x+2,129+j*16,8,11,j===0?cream:copper)
   }
   for(const z of [141,158,174])box(494,z,106,4,frame)
   box(484,180,119,35,wood);box(480,177,123,6,copper)
   for(const x of [516,565]){
    box(x,71,2,47,frame);tuft(x,116,10,6,frame);box(x-6,120,12,3,lamp);fixture(x,124,33)
    box(x-14,134,22,40,ink);box(x-12,136,18,32,'#41626b')
    for(let i=0;i<4;i++)box(x-10,141+i*6,8+i%3*3,2,'#eddbbb')
    box(x-19,186,36,26,'#8b5458');box(x-17,188,32,22,wood)
   }
   wash(514,215,75,110,'#ff994356','#ffd18700')
  }else seatRow(470,218,4,1.1)
  carryOn(143,228)
  departures()
  // Near rows frame the floor without putting a seat behind either face.
  seatRow(-53,369,2,1.95);seatRow(535,382,2,2)
  if(features.kiosk)light(564,207,72,'#fe9e4c',.42)
 }
 function busShelter(){
  const x=seed%2?28:324,w=248
  wash(L,h-55,R-L,55,'#706076','#464055')
  box(L,h-56,R-L,4,deep);box(L,h-4,R-L,8,deep);box(L,h-3,R-L,3,copper)
  for(let a=L;a<R;a+=72)box(a,h-30,37,3,'#ffefb2a0')
  // Glass lean-to on the pavement. The vehicle stays in the action layer.
  box(x,72,w,119,'#81cbd038');box(x,117,w,7,'#bdebe892')
  for(let n=0;n<3;n++){
   const u=x+17+75*n
   for(let k=0;k<70;k+=2)box(u+.43*k,75+k,10,2,'#f7ffdf32')
  }
  for(const u of [x,x+w/2-4,x+w-8]){
   box(u,65,9,138,ink);box(u+2,72,3,129,'#94beba');box(u-2,h-2,14,7,deep)
  }
  box(x-12,60,w+24,14,ink);box(x-9,61,w+18,8,'#347375');box(x-8,62,w+16,3,'#93cdb4')
  box(x+10,74,w-20,3,shine)
  const sign=seed%2?x+33:x+w-70
  box(sign,88,38,55,deep);box(sign+3,91,32,49,'#ecd299')
  box(sign+3,91,32,9,wood)
  for(let i=0;i<5;i++)box(sign+7,105+i*7,24-i%3*4,2,'#967268')
  const post=seed%2?514:86
  box(post-3,90,7,109,ink);box(post-2,95,2,101,cream)
  for(const [z,col] of [[24,ink],[21,wood],[16,cream]])tuft(post,83,z,z,col,1)
  box(post-9,75,18,14,deep);box(post-6,77,12,5,cream)
  for(const s of [-1,1])box(post+s*6-2,85,4,6,deep)
  bench(x+79,204,.88)
  planter(x<100?x+31:x+w-33,174,22)
  if(night||rain||dusk){
   for(const u of [x+44,x+194]){
    light(u,77,60,'#e4fcf0',.6)
    wash(u-26,209,52,94,'#ffcf7442','#f1a65b00')
   }
   light(post-3,82,47,'#ffa05f',.69)
  }
 }
 function railDetails(){
  at(393)
  const hall=scene==='trainhall',riding=features.riding
  if(riding){
   // Overhead route diagram, floor grips, edge mouldings and a bench
   // facing the windows. Distant lights slide by behind the handles.
   box(168,30,266,28,ink);box(171,32,260,24,'#bfd2bc')
   for(let i=0;i<12;i++){
    const x=187+i*20
    if(i<11)box(x,44,21,3,i<7?'#b55051':'#487380')
    tuft(x,45,4,4,ink,1);box(x-1,44,3,3,shine)
    box(x-3,36,11+i%2*4,2,'#636985')
   }
   box(L,202,R-L,7,ink);box(L,207,R-L,2,'#e6a56c')
   wash(L,209,R-L,B-209,night?'#576a80':'#b2b5a7',night?'#2b274a':'#656684')
   for(let v=0;v<13;v++){
    const b=215+v*(9+v)
    for(let x=L;x<R;x+=9+v)box(x,b,4+v*.5,2,'#1e1b432b')
   }
   for(const a of [49,548]){
    facet('#2b203d6b',[a-1,211],[a+6,211],[a+46,317],[a+31,317])
    box(a-3,201,13,13,ink);box(a-2,201,11,3,'#96bac3')
   }
   seatRow(-60,370,2,2);seatRow(539,370,2,2)
   return
  }
  if(hall){
   concourseFloor(h,night)
   seatRow(25,220,4,.97);seatRow(453,220,4,.97)
   carryOn(411,225)
   for(const x of [81,495]){
    box(x-11,41,105,24,ink);box(x-8,44,99,18,'#20485e')
    for(let i=0;i<4;i++){
     const a=x+i*21
     box(a,48,15,3,i%2?cream:copper);box(a,54,8+i%3*4,2,'#afc6c9')
    }
   }
   planter(21,313,44);bench(486,375,1.7)
   return
  }
  if(scene==='station'||scene==='platform'){
   const station=scene==='station'
   // Ribbed canopy, overhead electrics and platform signs. Keep the edge
   // strip continuous, even where the camera extends beyond the rails.
   wash(L,U,R-L,44-U,'#1b1933','#404464')
   for(let a=L;a<R;a+=23){
    box(a,2,2,40,'#1718337b');box(a+2,2,1,40,'#71749270')
    if((a-L)%92===0)box(a,34,73,4,'#fddba1')
   }
   for(const a of [47,558]){
    box(a,79,12,95,'#383049');box(a+1,82,3,88,'#a87578')
    for(let i=0;i<9;i++)box(a+6,89+i*10,2,2,'#ffc37b')
   }
   for(const y of [106,115])box(L,y,R-L,1,'#1d204a7e')
   for(let j=0;j<5;j++){
    const a=j*113+79
    box(a,105,2,11,'#34375a')
    if(!station||j%2){
     box(a-14,55,33,8,ink);box(a-12,61,29,4,shine)
     if(night||rain||dusk)light(a,67,44,'#ffc67c',.76)
    }
   }
   const sign=station?434:110
   for(const a of [sign-40,sign+39])box(a,52,3,33,ink)
   box(sign-57,77,114,33,ink);box(sign-55,79,110,29,'#36496a')
   box(sign-46,85,46,5,'#fcbc74');box(sign-46,96,64,4,'#9fdfdb')
   for(let i=0;i<3;i++){
    streak(sign+29+i*5,87,sign+34+i*5,93,2,cream)
    streak(sign+29+i*5,99,sign+34+i*5,93,2,cream)
   }
   if(!station)stationClock(482,83)
   for(const a of [53,545]){
    facet('#201c4052',[a-4,196],[a+12,196],[a+29,255],[a+12,255])
    box(a-7,175,23,27,ink);box(a-7,174,23,3,'#c87c64')
   }
   for(let x=L;x<R;x+=8)box(x,203,3,3,'#d6a27b')
   for(let x=L;x<R;x+=108){
    wash(x+19,216,31,113,'#fdd3902b','#f9ca8010')
    for(let j=0;j<19;j++)box(x+17+r()*22,217+r()*101,r()*16,2,'#ffe7ac32')
   }
   if(night||rain||dusk)for(const a of station?[192,418]:[79,192,305,418,531])cone(a,67,256,60,'#ffc588')
   bench(station?438:51,228,.92)
   if(station)carryOn(402,231)
   if(station){planter(41,317,43);bench(517,372,1.68)}
   else{bench(-80,365,1.68);planter(565,314,54)}
  }else if(scene==='busstop'){
   // Streetlight on the near curb and water gathering in the gutter.
   const a=seed%2?470:124
   lamp(a,h+14,1.35)
   if(night||rain||dusk)cone(a,100,238,65,'#ffd080')
   box(L,304,R-L,7,deep);box(L,305,R-L,2,'#ffc8828a')
   wash(L,311,R-L,B-311,'#534661','#272941')
   for(let i=0;i<12;i++){
    const x=a-71+r()*129
    box(x,315+r()*35,15+r()*24,2,'#ffd79f58')
   }
   planter(seed%2?40:560,319,56)
  }
 }
 function stalls(){
  const fair=scene==='fair'
  for(let j=0;j<4;j++){
   const w=j===0||j===3?123:88,x=[-4,125,385,481][j],y=h-(w-24)
   const fabric=[wood,'#477979','#ba5971','#826194'][j]
   box(x,y,w,h-y,deep)
   for(let a=x+5;a<x+w-5;a+=13)box(a,y+18,7,h-y-23,'#321b4040')
   for(let a=0;a<10;a++){
    const z=w/10
    for(let v=0;v<16;v+=2){
     const u=fair?.08+v/15:.77+v/54
     box(x+w/2+z*(a-5)*u,y-2+v*(fair?2:1)-(fair?14:0),z*u+1,fair?4:2,a%2?fabric:cream)
    }
    box(x+z*a+1,y+14,z-1,5,a%2?fabric:copper)
   }
   if(fair){
    for(let a=x+5;a<x+w-5;a+=18){box(a,y+19,4,4,shine);light(a,y+21,12,'#ffba6e')}
    // Painted ticket windows and carnival lights.
    const z=h-42
    box(x+8,z-5,w-16,45,ink);box(x+10,z,w-20,37,fabric)
    box(x+8,z-2,w-16,4,copper);box(x+9,z-1,w-18,2,cream)
    for(let a=x+13;a<x+w-17;a+=12){
     box(a,h-32,4,30,'#ffd39852')
     if(w>100){tuft(a,z-21,4,5,fabric);box(a-2,z-24,3,3,cream)}
    }
   }else{
    box(x,h-25,w,24,wood);box(x,h-26,w,5,copper)
    for(let a=x+4;a<x+w-4;a+=12)box(a,h-20,2,18,deep+'66')
    for(let i=0;i<3;i++){
     const z=x+4+i*(w-6)/3
     box(z,h-37,w/3-4,12,ink);box(z+1,h-35,w/3-6,9,'#9e6047')
     for(let q=0;q<7;q++){
      const a=z+5+r()*(w/3-14),v=h-36-r()*(w>110?12:4)
      tuft(a,v,5,5,['#bd5853','#659155','#dfa04e'][i])
      box(a-3,v-3,3,2,'#ffcd9b')
     }
    }
    if(w>110)for(let i=0;i<3;i++){
     const a=x+22+i*37,b=y+30+i%2*8
     box(a,y+15,2,23,ink);tuft(a,b,8,10,'#c04a45')
     box(a-5,b-6,10,10,'#ffae5f');box(a-7,b+7,15,3,deep)
     light(a,b,22,'#ffb442',.72)
    }
   }
  }
 }
 function fairWheel(){
  const x=300,y=103,z=52
  for(let j=0;j<20;j++){
   const a=j*Math.PI*.1
   const [u,v]=[x+z*cos(a),y+z*sin(a)]
   if(j%2===0){
    streak(x,y,u,v,2,'#6a5571')
    box(u-6,v-3,13,9,ink);box(u-5,v-2,11,4,cream);box(u-5,v+3,11,3,j%4?'#66a4a4':'#de7059')
   }
   const b=a+Math.PI*.1
   streak(u,v,x+z*cos(b),y+z*sin(b),2,j%2?'#cb7666':'#ffd289')
   if(night||dusk)light(u,v-1,12,'#ffac7a',.75)
  }
  for(const d of [-1,1])streak(x,y,x+29*d,h,5,deep)
  tuft(x,y,11,11,wood);tuft(x,y,7,7,cream);tuft(x,y,4,4,'#dc6958')
  light(x,y,23,'#ffb979',.65)
 }
 function cityEdges(){
  const lower=night||dusk||rain
  const road=['city','rainstreet'].includes(scene)
  if(road){
   // A curb, wet tyre tracks and a broken crosswalk receding toward the
   // shops. Reflected lamps stay broad instead of reading as score dots.
   wash(L,239,R-L,B-239,lower?'#4e4868':'#a77f79',lower?'#2b2849':'#54465b')
   for(let j=0;j<10;j++){
    const y=242+j*(7+j*1.24)
    if(y>354)break
    const x=278+(y-236)*.31,w=45+(y-236)*.61
    box(x-w,y,w*2,4+j*.67,lower?'#cce9ef2e':'#ffebcd57')
   }
   for(const y of [233,347]){
    box(L,y,R-L,9,deep);box(L,y,R-L,2,'#eba570')
    for(let i=L;i<R;i+=46)box(i,y+1,42,3,'#dbb39472')
   }
   for(let i=0;i<185;i++)box(L+r()*(R-L),242+r()*102,3+r()*18,2,'#1728471d')
  }else{
   // The paving follows the same perspective as the storefronts.
   for(let j=-6;j<=6;j++){
    const x=300+j*54
    streak(x,199,x+80*j,360,1,'#54345763')
    streak(x+1,199,x+1+80*j,360,1,'#fff1ce31')
   }
   for(let j=0;j<85;j++){
    const x=r()*610,y=h+17+r()*(357-h)
    box(x,y,r()*17+4,2,'#e1ac8c30')
   }
  }
  if(lower){
   for(const [x,z] of [[93,.83],[530,1.13]]){
    cone(x,h+13-83*z,232,68*z,'#ffc272')
    pool(x,295,40,11,'#ffa76a',.47)
    wash(x-19,h+10,37,124,'#ffe09938','#ffb68200')
   }
   if(road||scene==='paris'||scene==='fair'||scene==='market'){
    for(const x of [12,114,177,413,479,564]){
     const shade=scene==='rainstreet'&&x%2===0?'#71d6f2':'#ff9f58'
     light(x,179,53,shade,.57)
     facet(shade+'1d',[x-20,198],[x+20,198],[x+14+(x-300)*.19,245],[x-19+(x-300)*.19,245])
    }
   }
  }
  if(scene==='bridge'){
   for(const a of [61,523]){
    for(let j=0;j<13;j++)box(a+9,44+j*12,3,3,cream)
    if(lower)light(a+7,40,24,'#ff965d')
   }
   for(let x=49;x<560;x+=28){
    const y=46+79*(1-((x-300)/230)**2)
    box(x,y,4,4,cream);if(lower)light(x+2,y+2,12,'#ffb567')
   }
   for(const d of [-1,1]){
    const x=d<0?0:600
    for(let i=0;i<4;i++)box(x-d*(10+i*31)-7,301+i*13,16,75,ink)
    streak(x,287,x-120*d,342,12,ink);streak(x,286,x-120*d,341,5,copper)
   }
  }else if(scene==='rooftop'){
   for(const x of [113,470]){
    box(x-2,73,5,122,ink)
    for(let j=0;j<4;j++)box(x-18,77+j*9,37,2,'#8b7997')
    if(lower)light(x,73,16,'#ff483f')
   }
   for(let i=0;i<3;i++){
    box(L,302+i*14,91-L,13,ink);box(L,302+i*14,91-L,3,'#7d94a8')
    tuft(92,309+i*14,4,5,deep)
   }
   planter(553,311,46)
  }else if(road){
   for(const x of [28,564]){
    tuft(x,340,25,7,'#1f143753');box(x-10,286,20,53,ink)
    box(x-7,288,7,49,'#6d6681');box(x-10,294,20,8,copper)
    tuft(x,286,10,3,'#979ab0')
   }
   planter(scene==='city'?54:546,194,40)
  }else if(scene==='fair'||scene==='market'){
   for(const x of [-20,524]){
    box(x,306,96,57,ink);box(x+3,319,90,40,wood)
    for(let i=0;i<5;i++)box(x+9+i*17,319,11,41,scene==='fair'?'#cf6c6c':'#ba805d')
    box(x,304,96,10,copper);box(x,304,96,3,cream)
    for(let i=0;i<5;i++)tuft(x+8+i*19,313,8,6,i%2?wood:cream)
   }
  }else{
   bench(scene==='paris'?461:31,228,.84)
   for(const x of [18,586])planter(x,312,57)
  }
 }
 function deck(){
  if(scene==='bridge'){
   for(let x=2*floor(L/2);x<R;x+=2){
    const y=48+79*(1-((x-300)/230)**2)
    box(x,y,2,6,deep);box(x,y,2,2,copper)
    if(x%28===0)box(x,y+4,2,h-y-7,deep)
   }
   for(const a of [61,523]){
    box(a,38,17,h-38,ink);box(a+2,39,11,h-39,wood)
    box(a+3,40,3,h-40,copper);box(a-4,34,25,7,deep)
   }
  }else if(scene==='rooftop'){
   box(L,h-31,R-L,35,deep);box(L,h-34,R-L,8,wood)
   for(let a=L;a<R;a+=43)box(a,h-33,40,3,cream)
   for(const a of [24,478]){
    box(a,134,92,61,deep);box(a+3,136,86,57,'#607388')
    for(let j=0;j<6;j++)box(a+6,144+j*7,80,4,ink)
   }
   return
  }else if(scene==='singapore'){
   // The curving top of the bay complex has three towers set back across
   // the water. Platform lights catch the underside of the deck.
   for(let i=0;i<3;i++){
    const x=158+i*47
    facet('#537593',[x,84],[x+31,84],[x+34,h-36],[x-10,h-36])
    for(let j=0;j<8;j++)box(x,88+j*9,28,4,night?'#ffbb89':'#95c8d5')
   }
   facet('#365471',[126,74],[321,74],[302,85],[137,85])
   box(130,75,188,4,cream)
   for(let i=0;i<4;i++){
    const x=[34,88,432,493][i],y=[69,37,63,88][i]
    box(x,y,48,h-y,deep)
    for(let j=0;j<6;j++)box(x+2+j*7,y+3,6,h-y-3,j<4?'#5593a3':'#477089')
    for(let v=y+4;v<h;v+=9)box(x+1,v,46,2,night?cream:'#94b4be')
   }
   wash(L,h-37,R-L,39,'#7eb4bc','#376276')
   for(let j=0;j<70;j++)box(L+r()*(R-L),h-36+r()*31,5+17*r(),1,'#fff8bd73')
  }
  fence(h)
 }
 function street(){
  const wet=rain||scene==='rainstreet'
  floorBoards(h,wet||night?['#887080','#4f4763','#302c51']:['#d7ab90','#9f797b','#675570'])
  if(features.riding){
   box(L,U,R-L,61-U,deep);box(L,51,R-L,10,ink);box(L,53,R-L,3,copper)
   box(L,29,R-L,14,ink);box(L,31,R-L,2,wood)
   for(let x=floor(L/148)*148;x<R;x+=148){
    box(x+14,30,125,12,deep);box(x+19,32,114,6,cream);box(x+22,33,109,3,shine)
    light(x+76,35,35,'#ffbd64')
    for(let i=0;i<4;i++)box(x+43,6+i*4,56,2,ink)
   }
   // Seen from inside a carriage. The track stays outside the picture.
   box(L,h-43,R-L,47,deep);box(L,h-43,R-L,4,ink)
   for(let j=floor(L/145);j<=Math.ceil(R/145);j++){
    const x=j*145+10
    box(x-9,60,18,h-99,ink);box(x-6,60,12,h-97,wood)
    box(x-4,60,4,h-97,copper)
    box(x+66,61,4,13,deep);box(x+64,61,2,13,cream)
    for(const n of [-1,1])streak(x+66,72,x+66+n*9,86,3,cream)
    box(x+58,86,20,3,cream)
    box(x+17,148,110,3,'#c7e0e984')
    for(let q=0;q<3;q++){
     const b=x+q*45+5
     box(b,163,44,39,ink);box(b+2,165,40,32,'#437586')
     box(b+3,166,38,4,'#78b1ae');box(b+3,186,38,4,'#294962')
     box(b+2,190,40,5,'#61959c');box(b+2,191,40,2,'#8dbeaf')
    }
   }
   for(const x of [49,548]){
    box(x,39,7,h-23,ink);box(x+1,41,4,h-25,'#92a0b2');box(x+1,44,1,h-32,cream)
   }
   return
  }else if(scene==='busstop'){
   busShelter()
  }else if(kind==='transit'){
   // Platform, girders and tactile paving. No duplicate train or bus.
   box(L,h-53,R-L,55,deep)
   for(let x=L;x<R;x+=18){box(x,h-48,11,29,ink);box(x,h-46,9,23,wood)}
   for(const y of [h-48,h-25]){box(L,y,R-L,6,ink);box(L,y,R-L,2,'#d9c2b7')}
   for(let x=L;x<R;x+=14)box(x,h+7,11,5,cream)
   box(L,U,R-L,55-U,ink);box(L,47,R-L,8,wood);box(L,54,R-L,3,copper)
   for(let j=floor(L/150);j<=Math.ceil(R/150);j++){
    const x=j*150+9
    box(x,57,9,7,deep);box(x+1,64,7,3,cream)
    if(j>0&&j<4)continue
    const u=j<=0?x+37:x-52,f=j<=0?1:-1
    box(u,55,13,h-55,ink);box(u+2,55,3,h-55,wood)
    streak(u+4,102,u+4+f*42,55,5,deep);box(u-5,h-18,22,17,ink)
   }
   if(scene==='station'){
    for(let i=0;i<6;i++)for(let j=0;j<104;j+=2){
     const y=58+28*(1-sin(j*Math.PI/104))
     box(i*104+j,57,2,y-57,'#737490');box(i*104+j,y,2,5,ink)
    }
    stationClock(95,94)
   }
  }else{
   if(scene==='fair')fairWheel()
   if(!['rooftop','skyline','bridge','singapore'].includes(scene)){
    for(let i=3;i>=0;i--)for(let d of [-1,1]){
     at(i*52+d*73)
     const x=[-4,83,154,217][i],w=[94,77,67,51][i],y=28+33*i+round(17*r())
     apartment(d<0?x:600-x-w,y,w,d)
    }
    for(let x=-90;x>L-100;x-=85)apartment(x,23,88,1)
    for(let x=599;x<R;x+=85)apartment(x,23,88,-1)
    if(scene==='market'||scene==='fair')stalls()
    box(L,h-2,R-L,7,deep);box(L,h-2,R-L,2,'#ffc99a')
   }else deck()
   for(const [x,z] of [[93,.83],[530,1.13]])lamp(x,h+13,z)
   cityEdges()
  }
  if(wet||night){
   at(94)
   for(let j=0;j<126;j++){
    const x=(j%2?80:483)+r()*68,y=h+8+r()*123
    box(x-20+r()*30,y,2+r()*26,1+r()*3,pick(['#ffd88752','#fcb67e50','#9fbfee61']))
   }
   if(scene==='rainstreet')for(let j=0;j<18;j++){
    const x=L+r()*(R-L),y=h+15+r()*115
    tuft(x,y,12+r()*31,4,'#34335d6a');box(x-6,y-3,22,1,'#c3e6fe7f')
   }
  }
 }
 function reeds(x,y,size,count,range){
  for(let j=0;j<count;j++){
   const dx=r()*38-19,u=x+range*(r()-.5),v=y+r()*10,z=size*(r()+.34)
   facet(pick(leaf.slice(0,3)),[u-4,v],[u+dx,v-z],[u+3,v])
   streak(u,v,u+dx,v-z,1,r()>.55?leaf[3]:leaf[1])
  }
 }
 function stone(x,y,z){
  const dark=night?'#272e52':'#754b5a',middle=night?'#3c4267':'#9f7468'
  const lit=snow?'#f6f9fb':night?'#6981a4':'#e4ab7e'
  tuft(x,y,z*1.2,z*.47,'#24153953')
  facet(dark,[x-z,y],[x-z*.7,y-z*.7],[x+z*.24,y-z],[x+z*.83,y-z*.53],[x+z,y],[x+z*.6,y+z*.29],[x-z*.5,y+z*.22])
  facet(middle,[x-z,y],[x-z*.68,y-z*.68],[x+z*.3,y-z*.92],[x+z*.6,y-z*.38],[x-.3*z,y+.1*z])
  facet(lit,[x-z*.79,y-.29*z],[x-z*.63,y-z*.7],[x+z*.26,y-z*.98],[x+z*.54,y-z*.65],[x-z*.25,y-z*.6])
 }
 function banks(){
  // At the water's edge the ground turns into hummocks of wild grass
  // and exposed, sunlit stone, with splashes of light beyond the reeds.
  for(const d of [1,-1]){
   const edge=d===1?0:600
   for(let j=0;j<10;j++){
    const a=edge+d*(j*16+r()*8),y=290+j*8
    bush(a,y+4,45,23-j)
    if(j%3===1)stone(a,y+4,17+r()*12)
    reeds(a,y+6,12+r()*26,18,36)
   }
   if(features.tree)continue
   const z=scene==='brook'?1.22:scene==='river'?.82:1.08
   tree(edge+d*9,208,z)
   bush(edge+d*21,217,42,12)
   reeds(edge+d*13,219,24,20,35)
   if(scene==='lake'){
    for(let i=0;i<21;i++){
     const a=edge+d*i*6,v=38+r()*48
     for(let j=0;j<13;j++){
      const x=a+4*sin(j*.44+i)
      box(x,v+j*6,2,7,leaf[0]);box(x-3,v+j*6+4,5,4,pick(leaf))
     }
    }
   }
  }
  for(let j=0;j<14;j++){
   const x=r()*600,y=h+56+2*r()*58
   pool(x,y,12+r()*28,5,'#f9dda3',.35)
  }
 }
 function glintBand(y,depth){
  if(rain||snow)return
  const x=101+seed%386
  const col=night?'#95ccff':dusk||dawn?'#ffb269':'#fff5d8'
  for(let j=0;j<128;j++){
   const t=r(),a=x+(r()+r()-1)*(35+t*68)
   box(a,y+t*depth,5+r()*19,1+2*r(),col+(j%3===0?'95':'4b'))
  }
  pool(x,y+depth*.48,55,depth*.56,col,.8)
 }
 function waterfront(a,b){
  // A headland climbs into one side of the bay. Broad bands of light
  // below each hull follow the surface and break up in the ripples.
  const side=seed%2?1:-1,edge=side===1?0:600
  if(scene==='beach'||scene==='coast'||scene==='pier'){
   for(let i=0;i<93;i++){
    const x=edge+i*side*2,z=round((40+6*sin(i*.12)+3*cos(i*.27))*(1-i/93)+r()*4)
    box(x,a-z,2,z+7,night?'#354768':'#577c85')
    box(x,a-z,2,4,leaf[2])
    if(i%2===1)box(x,a+7,2+r()*5,1+r(),'#fff8cb99')
    if(i%6===4)box(x,a-z+4,3,z,'#17365752')
   }
  }
  if(scene==='pier'||scene==='harbor'){
   if(!features.boat){
    for(let i=0;i<3;i++){
     const x=154+i*141+r()*20,y=a+24+(i%2)*13,z=25+r()*27
     box(x,y-z,2,z,ink)
     facet(i%2?cream:'#d9846d',[x+3,y-z],[x+z*.54,y-8],[x+3,y-10])
     facet('#a9c8d9',[x-2,y-z*.8],[x-3,y-9],[x-z*.5,y-6])
     facet(deep,[x-z*.62,y-6],[x+z*.65,y-6],[x+z*.42,y+3],[x-z*.41,y+3])
     box(x-z*.54,y-5,z*1.1,2,copper)
     for(let j=0;j<9;j++)box(x-z*.5+r()*z,y+3+j*1.5,6+r()*8,2,'#fbad705b')
     if(night){box(x,y-z,2,3,shine);light(x+1,y-z,12,'#ff9964')}
    }
   }
   for(const x of [77,526]){
    lamp(x,b+12,1.13)
    if(night||dusk)cone(x,b-82,257,61,'#ffb663')
    for(let i=0;i<5;i++)box(x-3+sin(i*1.3)*3,b+18+i*14,9+i*2,3,'#f99e6d59')
   }
   for(let i=0;i<5;i++)for(let j=0;j<110;j+=2){
    const z=b-32+16*sin(j*Math.PI/110)
    box(14+i*115+j,z,2,3,ink);box(14+i*115+j,z,2,1,copper)
   }
   for(const x of [31,565]){
    tuft(x,333,56,10,'#281f4388')
    box(x-27,283,55,53,ink);box(x-21,284,42,49,wood)
    tuft(x,283,28,8,ink);tuft(x,282,23,6,copper)
    for(let j=0;j<4;j++){
     box(x-30,299+j*6,60,6,deep);box(x-31,299+j*6,62,4,'#cd9b76')
     for(let i=0;i<10;i++)box(x-29+i*6,300+j*6,2,3,cream)
    }
   }
  }else if(scene==='coast'){
   wash(L,b+9,R-L,B-b-9,'#29374615','#25345099')
   for(let i=0;i<370;i++)box(L+r()*(R-L),b+12+r()*140,r()*9,1,'#fff6e649')
   for(const a of [23,569]){
    box(a,135,7,94,deep);box(a,136,2,93,'#c8d5da')
    box(a-17,140,42,28,ink);box(a-15,142,38,24,'#ffc064')
    for(let j=0;j<2;j++){
     const x=a+4+17*j-13*side
     streak(x,144,x+9*side,153,4,ink);streak(x,162,x+9*side,153,4,ink)
    }
    bush(a,337,97,22)
   }
   box(L,337,R-L,3,'#e7c9a4')
  }else{
   const warm=dusk||dawn
   wash(L,b-2,R-L,64,warm?'#e97d6944':'#407e7e4e','#d9d4a500')
   for(let x=L;x<R;x+=2){
    const v=b+10+6*sin(x/58)+3*cos(x/22)
    box(x,v,2,2+r()*3,'#fff5d763')
    if(r()<.53)box(x,v+4,3+r()*5,1+r()*2,'#fff4d14d')
   }
   for(const d of [1,-1]){
    for(let j=0;j<5;j++){
     const x=(d>0?0:600)+d*j*22,y=291+j*13
     stone(x,y,28+r()*12);reeds(x-8,y-6,28,18,31)
    }
   }
  }
 }
 function seaside(){
  const inland=['lake','brook','river'].includes(scene),brook=scene==='brook'
  const a=h-54,b=h+26,sea=night?['#425782','#5b6593','#345271']:inland?['#337777','#66a898','#518e83']:['#4287a0','#64afbc','#7cc4bf']
  if(inland&&!features.tree)for(let x=L;x<R;x+=55)bush(x,a+5,56,9+r()*8)
  if(scene==='seaside'||scene==='harbor')for(let x=L;x<R;x+=55){
   const y=a-16-r()*28
   box(x,y,51,a-y,pick([wood,'#bd8976','#799796']))
   for(let j=0;j<8;j++)box(x-2+3*j,y-j*2,54-6*j,3,deep)
   for(let i=0;i<3;i++)box(x+5+i*16,y+5,8,9,night?cream:'#4e6173')
  }
  wash(L,a,R-L,b-a,...sea)
  box(L,a,R-L,2,'#fffbd87a')
  at(53)
  for(let j=0;j<300;j++){
   const x=L+r()*(R-L),q=r()
   box(x,a+q*(b-a),1+r()*q*24,1+r(),pick(['#fff3c84a','#fffbe974','#3285954a','#47426d22']))
  }
  if(inland){
   // A quiet shoreline, not a breaking sea wave. The stream narrows
   // between low banks. Reflections stay within the channel.
   const river=scene==='river',channel=brook?27:river?48:63
   wash(L,a+channel,R-L,B-a-channel,leaf[3],leaf[2],leaf[1])
   for(let x=L;x<R;x+=3){
    const depth=channel-10+(brook?4:7)*sin(x/55)+cos(x/23)*2
    box(x,a+depth,3,channel-depth+1,leaf[3])
    box(x,a+depth-3,3,3,leaf[0])
    if(r()>.7)box(x,a+depth-5,6,2,'#b7e9c98a')
   }
   for(let j=0;j<160;j++)box(L+r()*(R-L),a+channel+r()*(B-a-channel),5+r()*8,2,'#223b4633')
   if(river){
    // Follow the current, with elongated ripples and a sloping far bank.
    for(let x=L;x<R;x+=3){
     const z=17*(1+cos(x/154))*.5
     box(x,a-2,3,z,leaf[1]);box(x,a+z-3,3,2,leaf[3])
    }
    for(let j=0;j<48;j++)box(L+r()*(R-L),a+17+r()*16,8+41*r(),1,'#d9ffe995')
   }
   for(let j=0;j<65;j++){
    const x=j%2?72*r():600-72*r(),y=a+channel-4+7*r(),z=6+r()*27
    streak(x,y,x-4+r()*8,y-z,2,pick(leaf.slice(0,3)))
    if(j%5===1)box(x-1,y-z-5,4,9,wood)
   }
   if(brook)for(let j=0;j<19;j++){
    const x=r()*600,y=a+8+r()*13
    tuft(x,y,6+r()*9,4,deep);tuft(x-2,y-2,6,3,'#898693')
    box(x+6,y,12,1,shine)
   }
   glintBand(a+5,channel-17)
   if(scene==='lake')for(let j=0;j<20;j++){
    const x=j%2?65+r()*77:468+r()*67,y=a+23+r()*23
    tuft(x,y,10,3,leaf[0]);tuft(x,y-2,9,3,leaf[2]);box(x-7,y-3,8,1,leaf[3])
    if(j%5===0&&!features.flower){tuft(x,y-5,5,3,'#ed8d9f');box(x-2,y-10,4,4,cream)}
   }
   banks()
   return
  }
  glintBand(a+1,64)
  if(['pier','harbor','bridge','singapore','coast'].includes(scene)){
   if(scene==='coast'){
    wash(L,b,R-L,B-b,'#a5908d','#544860')
    for(let x=L;x<R;x+=69)box(x,b+77,35,5,'#f4daba98')
    box(L,b,R-L,7,copper);box(L,b+2,R-L,2,cream)
   }else floorBoards(b,[night?'#725868':'#bf8d74',deep])
   if(scene==='pier'||scene==='harbor')for(let a=7;a<600;a+=115){
    box(a,b-49,15,55,deep);box(a+2,b-46,9,50,wood)
    box(a-2,b-50,19,4,copper)
    for(let k=0;k<3;k++)box(a-1,b-43+k*3,17,2,cream)
   }
   fence(b);waterfront(a,b);return
  }
  wash(L,b-7,R-L,B-b+8,...(night?['#8c7893','#684f6c','#423757']:['#fbd897','#eabe8d','#bb866e']))
  for(let x=L;x<R;x+=3){
   const y=b-24+7*sin(x/48)+3*cos(x/13)-r()*2
   box(x,y,3,b-y-5,sea[2]);box(x,y-2,3,4+r()*4,'#fffbde9a')
   if(r()>.51)box(x,y+2+r()*12,4+r()*8,2,'#fff4da63')
  }
  for(let j=0;j<172;j++)box(L+r()*(R-L),b+r()*(B-b),1+r()*4,1+r(),'#74425c35')
  for(const d of [-1,1]){
   for(let j=0;j<19;j++){
    const z=r(),x=d===1?R-92*z:L+92*z,y=350-45*(1-z)+r()*32
    tuft(x,y,12+15*r(),6+5*r(),deep)
    tuft(x-2,y-4,11+11*r(),6,night?'#535075':'#986b65')
    box(x-7,y-10,9,2,night?'#9b8ba6':'#e7b181')
   }
  }
  waterfront(a,b)
 }
 function landscape(){
  wash(L,h,R-L,B-h,leaf[3],leaf[2],leaf[1])
  if(kind==='mountain'){
   // Broken snow lines, shadow faces and scree, rather than three flat
   // contour lines. Back peaks rise above the nearer foothills.
   for(let i=0;i<5;i++){
    const u=i*151+34+r()*46,v=48+r()*37,f=u+37
    facet(night?'#3e507f':'#799cb4',[u-136,163],[u-44,v+31],[u,v],[u+107,153])
    facet(night?'#292f5a':'#537689',[u,v],[u+44,v+32],[u+113,154],[f,154])
    const cap=snow?43:27
    for(let j=0;j<cap;j+=2){
     const a=u-1.32*j,w=1.37*j
     box(a,v+j,w+2,2,night?'#94afc9':'#f2f4de')
     box(u+j*.06,v+j,j*1.12,2,night?'#6983aa':'#bfd1d1')
    }
    for(let k=0;k<12;k++){
     const x=u-cap*1.31+k*cap*.2
     facet(k<7?(night?'#94afc9':'#f2f4de'):(night?'#6983aa':'#bfd1d1'),[x,v+cap-2],[x+cap*.21,v+cap-2],[x+(x>u?9:-9),v+cap+4+r()*14])
    }
   }
   ridge(h-55,42,105,night?'#253657':'#547e8c')
  }
  if(scene==='farm'){
   const x=seed%2?140:340
   box(x,h-89,114,89,'#984753')
   for(let j=0;j<19;j++)box(x+2+j*6,h-89,2,84,'#cb6455')
   for(let j=0;j<22;j++)box(x-6+2.8*j,h-89-2*j,126-5.6*j,3,j%2?deep:ink)
   box(x+27,h-61,60,61,cream);box(x+31,h-57,52,57,wood)
   streak(x+31,h-57,x+80,h-9,3,cream);streak(x+31,h-9,x+80,h-57,3,cream)
   box(x+48,h-83,18,15,deep)
  }
  if((scene==='forest'||kind==='mountain')&&!features.tree)for(let x=L;x<R;x+=19){
   const y=57+51*r(),width=20+16*r()
   const top=kind==='mountain'?y+69:y
   box(x,top,6,h-top,leaf[0]);box(x+1,top,2,h-top,leaf[1])
   for(let j=0;j<36;j++){
    const w=round((1+j%12)*width/17+j*.23)
    const v=top+(kind==='mountain'?j:j*2)
    if(v>=h)continue
    box(x-w,v,2*w,3,j%12===0?leaf[0]:leaf[1])
    box(x-w,v,max(w*.37,2),2,leaf[2])
   }
  }
  if(scene==='observatory'){
   const x=seed%2?106:495
   tuft(x,h-71,74,71,deep);tuft(x-1,h-72,70,66,'#7988a6')
   tuft(x-10,h-76,58,61,night?'#696e9c':'#bccbd1')
   for(let i=0;i<6;i++){
    const a=11+i*12
    for(let j=0;j<68;j+=2)box(x-a*Math.sqrt(1-(j/68)**2),h-72-j,2,2,'#48527190')
   }
   for(let j=0;j<63;j+=2){
    const a=x+16+(62-j)*.37
    box(a,h-73-j,16,2,ink);box(a+16,h-73-j,4,2,deep)
   }
   box(x-73,h-73,146,73,deep);box(x-68,h-70,136,70,night?'#5b587d':'#9aa6ba')
   box(x-78,h-77,156,8,ink);box(x-78,h-76,156,3,cream)
   for(let i=0;i<7;i++)box(x-55+17*i,h-56,10,18,night?cream:deep)
  }
  for(let x=L;x<R;x+=46)bush(x,h+6,36,8+r()*4)
  if(kind!=='nightSky'&&!features.tree&&kind!=='mountain'){
   at(330)
   for(const dir of [-1,1]){
    const edge=dir<0?600:0
    const gap=54+floor(r()*62),thicket=scene==='forest'||r()>.55
    if(thicket)tree(edge+dir*(gap+66),h+2,.42+r()*.27)
    if(thicket||r()>.38)tree(edge+dir*gap,h+8,.65+r()*.32)
    tree(edge+dir*(7+r()*36),h+13,1+r()*.35)
   }
  }
  if(features.yard){
   for(let x=L;x<R;x+=19){
    const y=h-37+3*r()
    box(x,y,18,55,wood);box(x,y,18,2,cream);box(x,y+2,4,51,copper)
    box(x+12,y+8,2,10+22*r(),deep+'42')
   }
   for(const y of [h-27,h+5]){box(L,y,R-L,7,deep);box(L,y,R-L,4,copper)}
  }else if(kind==='garden'&&['park','parkway','garden','farm'].includes(scene))fence(h+23)
  for(let j=0;j<300;j++){
   const x=L+r()*(R-L),y=h+r()*(B-h)
   box(x,y,2+6*r(),1+r()*2,r()>.45?'#fffcc631':'#2a365423')
  }
  if(trees){
   // Dappled light near the tree line, well below the moving silhouettes.
   for(let j=0;j<92;j++){
    const x=j%2?L+110*r():R-110*r(),y=h+16+r()*92
    tuft(x,y,5+r()*18,1+r()*2,j%5?'#172d4413':'#fff3bd22',1)
   }
  }
  if(kind==='garden'&&scene!=='farm'&&!features.yard){
   for(let y=h+18;y<B;y+=3){
    const d=(y-h)/155,w=25+(122+seed%54)*d
    const x=300+sin(d*3.2+seed%19)*53+((seed>>>14)%139-69)*max(0,1-d)
    box(x-w,y,w*2,3,r()>.5?'#fed19f71':'#fbc89768')
    for(const sign of [-1,1])box(x+sign*w-10+r()*14,y,7+r()*7,2,'#fce7b866')
   }
  }
  if(scene==='garden'&&!features.yard){
   // Planted borders flank the path. Avoid a repeat of a quest flower.
   for(const d of [-1,1])for(let j=0;j<8;j++){
    const x=300+d*(145+j*21),y=h+57+j*2
    bush(x,y,19,9+r()*5)
    if(!features.flower)for(let z=0;z<6;z++){
     const a=x-11+r()*23,b=y-17-r()*23
     tuft(a,b,3,3,pick(['#ffe095','#d57476','#edacb0']));box(a,b,2,2,cream)
    }
   }
  }else if(scene==='parkway'){
   for(const x of [45,154,462,555])lamp(x,h+32,x>100&&x<500?.71:1.13)
  }else if(scene==='campsite'&&!features.tent){
   const x=seed%2?82:392
   for(let j=0;j<73;j+=2){
    box(x+55-j*.73,h-66+j,73+j*1.5,3,wood)
    box(x+55-j*.73,h-66+j,j*1.48+1,3,copper)
    if(j>13)box(x+55-(j-13)*.45,h-66+j,j-13,3,deep)
   }
   streak(x+55,h-66,x+110,h+8,3,cream)
  }
  woodland()
  for(let d of [-1,1])for(let j=0;j<6;j++){
   const x=d<0?j*26:600-j*26
   bush(x,325+j*10,46,23-j*1.4)
  }
  if(!snow)for(let d of [-1,1])for(let j=0;j<6;j++){
   const x=d<0?j*24:600-j*24
   reeds(x,319+j*10,30-j*3,18,37)
   if(j%2)stone(x,325+j*10,9+r()*12)
  }
 }
 function woodland(){
  at(333)
  if(kind==='mountain'){
   for(let j=0;j<8;j++){
    const a=j%2?24+r()*47:527+r()*48
    stone(a,215+13*r(),12+r()*31)
   }
   if(snow){
    for(let j=0;j<140;j++){
     const x=r()*600,y=h+12+r()*148
     box(x,y,6+r()*23,2,'#fffefd5c')
    }
    for(const d of [-1,1])for(let j=0;j<8;j++){
     const a=300+d*(247+j*22),b=263+j*6
     tuft(a,b,47,13,'#54709c');tuft(a,b-5,47,13,'#d4e1ed')
    }
   }else for(let v=0;v<23;v++){
    const u=300+63*sin(v*.25+seed%4),x=u+(r()-.5)*(14+v*6)
    tuft(x,209+v*7,5+v*.55,2+v*.11,'#ccbe837a')
   }
  }else if(kind==='nightSky'){
   if(night)for(let i=0;i<63;i++){
    const x=r()*600
    if(scene==='observatory'&&abs(x-(seed%2?106:495))<84)continue
    const y=h-32+r()*16
    box(x,y,2+r()*3,2,cream);if(i%5===0)light(x,y,14,'#ff9661',.66)
   }
   if(scene==='observatory'){
    const x=seed%2?106:495
    box(x-13,146,26,52,ink);box(x-10,149,20,45,wood);box(x-7,152,14,16,cream)
    box(x-18,195,36,6,deep);box(x-26,201,52,4,copper)
    for(let j=0;j<8;j++){
     const b=210+j*8+j*j
     box(x-18-j*6,b,36+j*12,4+j*.7,'#998c94')
     box(x-18-j*6,b,36+j*12,2,'#cfbac0')
    }
    for(let i=0;i<7;i++)box(x-55+17*i,146,10,2,night?'#fcbe86':'#587894')
    if(night)light(x,172,55,'#f3ba65',.75)
   }
   for(const x of [32,575]){
    stone(x,236,27);reeds(x,241,33,21,62)
   }
  }else if(scene==='farm'){
   const x=seed%2?314:241
   tuft(x,113,25,25,'#8d8393');box(x-25,112,50,84,'#aaa6a0')
   box(x-22,116,12,75,'#d5c097')
   for(let j=0;j<6;j++)box(x-24,114+j*13,48,2,deep+'91')
   for(let i=0;i<140;i++){
    const u=i%2?r()*213:397+r()*203,v=h+78+r()*8,z=19+r()*25
    box(u,v-z,2,z,'#a07c3d');tuft(u,v-z,3,6,i%2?'#ffcf6d':'#df9143')
    box(u-2,v-z-5,3,4,'#ffe19c')
   }
  }else if(scene==='park'){
   const x=seed%2?86:384
   bench(x,h+46,1.13)
   if(!features.lamp){
    const a=x<300?529:71
    lamp(a,h+30,1.24)
    if(night||dusk)cone(a,126,239,62,'#ffbd6a')
   }
  }else if(scene==='garden'||scene==='blossom'){
   if(!features.yard&&!features.flower){
    const origin=seed%2?39:450
    for(let i=0;i<5;i++)box(origin+i*23,105,5,92,wood)
    for(let i=0;i<6;i++)box(origin-7,108+i*16,111,4,copper)
    for(let i=0;i<40;i++){
     const a=origin+r()*98,b=i%2?112+r()*19:147+r()*49
     tuft(a,b,9,6,pick(leaf));tuft(a,b-4,4,4,scene==='blossom'?'#ffbec7':i%3?'#d47071':'#ffeeae')
    }
   }
  }else if(scene==='campsite'&&!features.tent){
   const x=seed%2?82:392
   for(const d of [-1,1]){
    const a=x+54+78*d
    streak(x+55,136,a,213,2,'#f7d799');box(a-2,205,5,13,ink)
   }
   if(night||dusk){
    light(x+55,184,67,'#ff8b4a',.86)
    pool(x+58,217,75,19,'#ffb251')
   }
   if(!features.lamp){
    const u=x<300?490:115
    stone(u,243,31);box(u-10,192,20,28,ink);box(u-6,195,12,19,cream)
    box(u-12,190,24,6,wood);box(u-4,186,8,4,ink)
    light(u,205,56,'#ffb95d',night?.94:.28)
   }
  }
  if(!night&&!rain&&!snow){
   for(let i=0;i<56;i++){
    const x=i%2?51+r()*134:398+r()*141,y=h+21+r()*82
    tuft(x,y,5+r()*25,1+r()*3,i%4?'#2439441e':'#ffec9e33')
   }
  }
 }
 // The rear wall is built around glazing, leaving the distant scenery
 // untouched through the openings. It is baked once per score and crop.
 function hearth(x){
  box(x-65,36,130,h-36,deep)
  for(let j=0;j<15;j++)for(let i=0;i<5;i++){
   const a=x-63+27*i-(j%2?9:0)
   box(max(x-63,a),39+j*11,min(x+63,a+25)-max(x-63,a),9,pick([wood,'#975453','#804956']))
  }
  box(x-79,83,158,11,ink);box(x-78,83,156,5,copper)
  box(x-73,94,146,5,wood)
  box(x-49,141,98,57,ink);tuft(x,142,49,33,ink)
  for(let i=0;i<11;i++){
   const a=(i-5)*.3
   box(x+55*sin(a)-5,134-31*cos(a),11,10,copper)
  }
  for(let j=0;j<5;j++){
   box(x-36+j*14,181-4*(j%2),14,8,wood)
   box(x-34+j*14,182-4*(j%2),10,2,copper)
  }
  if(features.flame){
   for(let i=0;i<7;i++){
    const a=x+(i-3)*9,z=17+r()*20
    for(let j=0;j<z;j+=2){
     const w=round(10*(1-j/z))
     box(a-w+4*sin(j/8),181-j,w*2,2,j<9?cream:j<19?'#ffa445':'#e95338')
    }
   }
   light(x,164,76,'#ff8c34')
  }
  box(x-78,191,156,15,deep);box(x-78,190,156,4,copper)
 }
 function bed(x,flip,accent){
  const side=flip?-1:1
  box(x-91,196,184,14,'#38203f52')
  const board=x+(flip?-90:74)
  box(board,123,16,82,deep);box(board+3,118,10,78,wood);tuft(board+8,118,9,7,copper)
  if(!features.pillow){
   const p=x+side*47
   tuft(p,153,29,14,'#c48578');tuft(p,150,27,12,'#f4d4ad');box(p-16,142,27,3,shine)
  }
  box(x-85,159,170,32,deep);box(x-82,162,164,23,'#eabf9c')
  box(x-82,162,164,5,'#feebbc')
  const fabric=x-(flip?32:83)
  box(fabric,155,115,37,accent);box(fabric,155,115,5,'#ffd4b64d')
  for(let i=1;i<8;i++)box(fabric+i*14,157,4,34,'#52204935')
  box(fabric+2,183,111,3,'#ffe6bb81')
  for(let a of [x-86,x+72]){
   box(a,190,12,17,deep);box(a+2,191,6,12,wood)
  }
 }
 function livingRoom(){
  const {style,windows,lamps,arch,flip}=roomPlan
  const hall=features.hall
  const choice=hall?[0,3,5][(seed>>>22)%3]:(seed>>>22)%6
  const [paint,panel,trim,edge,base,ground,accent]=[
   ['#7aaba1','#447375','#424056','#e0a069','#d4a06b','#874f50','#ae645e'],
   ['#ce9078','#9c595e','#5a384e','#efb680','#dcac81','#8f5760','#874567'],
   ['#baa0b2','#7d6382','#503c5c','#dfad8c','#c89475','#79506a','#77486a'],
   ['#99b7c5','#537894','#324563','#9fc8c5','#aad1cf','#576a87','#457294'],
   ['#d6ac79','#946253','#63364b','#f1c175','#b06c5c','#662f45','#537670'],
   ['#8f9db9','#615782','#38304e','#d8a579','#cb9e83','#6d415c','#534766']
  ][choice]
  const [,y,,sill]=tint,rail=min(sill+2,150)
  const trimGap=hall?26:33+seed%18,shadow='#3b214731',glint='#ffeac353'
  function wall(x,w){
   if(w<=0)return
   wash(x,U,w,h-U,panel,paint,paint)
   // Recessed panels and sparse wallpaper dots stay behind the movers.
   for(let a=x+8;a<x+w-11;a+=trimGap){
    const span=min(trimGap-6,x+w-a-5)
    if(span<9)continue
    box(a,42,span,rail-46,shadow);box(a+2,44,span-4,rail-50,paint)
    box(a+2,44,span-4,1,glint);box(a+2,44,1,rail-51,glint)
    if(!hall&&span>25)for(let j=55;j<rail-7;j+=19){
     const mid=a+span/2
     box(mid-1,j-4,3,3,glint);box(mid-1,j+3,3,3,glint)
     box(mid-4,j-1,3,4,glint);box(mid+2,j-1,3,4,glint)
    }
   }
   box(x,rail,w,h-rail,panel);box(x,rail-3,w,6,trim);box(x,rail-3,w,2,edge)
   for(let a=x+4;a<x+w;a+=12)box(a,rail+3,2,h-rail,shadow)
  }
  let cursor=L
  for(const [a,top,b,bottom] of windows){
   wall(cursor,a-cursor)
   const w=b-a
   box(a,U,w,top-U,panel);box(a,bottom,w,h-bottom,panel)
   box(a,top,w,bottom-top,night?'#582f5e29':'#ffe8bf31')
   wash(a,top,w,bottom-top,'#36315542','#ffe6b104','#fff4e425')
   const divisions=style===3?2:style===1||style===6?4:w>200?3:2
   for(let j=1;j<divisions;j++){
    const u=a+w*j/divisions
    box(u-2,top,5,bottom-top,trim);box(u-1,top,2,bottom-top,edge)
   }
   const cross=top+(arch||24)
   box(a,cross,w,5,trim);box(a,cross,w,2,edge)
   for(let i=0;i<divisions;i++)for(let v=0;v<bottom-cross-13;v+=2){
    const u=a+12+i*w/divisions+v*.21
    box(u,cross+6+v,7,2,'#fff5d11f');box(u+10,cross+6+v,3,2,'#fff5d114')
   }
   if(arch){
    for(let i=0;i<w;i+=2){
     const z=2*(i+1)/w-1,rise=round(arch*(1-Math.sqrt(1-z*z)))
     box(a+i,top-8,2,rise+8,paint)
     box(a+i,top+rise-6,2,9,trim)
     box(a+i,top+rise-4,2,3,edge)
    }
   }else{
    box(a-5,top-7,w+10,8,trim);box(a-2,top-5,w+4,3,edge)
    if(style===1||style===5)for(let j=0;j<3;j++){
     box(a,top+j*5,w,4,accent);box(a,top+j*5,w,1,glint)
    }
   }
   for(const u of [a-6,b-1]){
    box(u,top+arch*.72,7,bottom-top-arch*.72,trim)
    box(u+2,top+arch*.72,2,bottom-top-arch*.72,edge)
   }
   box(a-11,bottom,w+22,10,trim);box(a-11,bottom,w+22,5,edge)
   box(a-11,bottom,w+22,2,glint)
   for(let u=a+4;u<b;u+=12)box(u,bottom+10,2,h-bottom-10,shadow)
   cursor=b
  }
  wall(cursor,R-cursor)
  box(L,U,R-L,17-U,trim);box(L,16,R-L,3,panel)
  box(L,20,R-L,13,trim);box(L,32,R-L,4,edge);box(L,37,R-L,5,shadow)
  if(features.stairs){
   const origin=flip?0:600,dir=flip?1:-1
   for(let i=0;i<10;i++){
    const a=origin+dir*(i+1)*24,b=64+i*14
    const u=dir>0?a-24:a
    box(u,b,24,h-b,panel);box(u,b,24,7,trim);box(u,b,24,2,edge)
    box(u+6,b-35,5,35,trim);box(u+6,b-35,2,35,edge)
   }
   streak(origin,21,origin+dir*238,160,6,trim)
   streak(origin,21,origin+dir*238,160,2,edge)
  }
  for(const a of lamps){
   box(a-2,32,4,35,trim)
   if(style===3){
    box(a-35,63,70,9,trim);box(a-30,71,60,4,shine)
   }else if(style===0||style===6){
    tuft(a,76,13,15,trim);tuft(a,76,10,12,cream);tuft(a-4,73,4,7,shine)
    box(a-6,88,12,4,trim)
   }else{
    for(let j=0;j<7;j++)box(a-6-2*j,64+j*2,12+j*4,2,j%2?accent:trim)
    box(a-12,78,24,4,cream);box(a-6,82,12,3,shine)
   }
   fixture(a,80,night?67:39)
  }
  box(L,h-11,R-L,12,trim);box(L,h-11,R-L,3,edge)
  if(hall||style===3){
   wash(L,h,R-L,B-h,base,ground)
   for(let j=0;j<9;j++)box(L,h+j*(j+8)*2,R-L,2,shadow)
   for(let j=-8;j<=8;j++)streak(300+j*60,h,300+j*(60+.69*(B-h)),B,1,shadow)
  }else floorBoards(h,[base,ground])
  wash(L,h,R-L,30,'#34173c45','#45285500')
  if(kind==='transit')stationClock(199,78)
  if(scene==='ballroom')for(const x of [142,458]){
   box(x-1,32,3,41,edge)
   for(let j=-3;j<=3;j++){
    const y=80-j*j
    box(x+10*j-2,y-8,5,12,edge);box(x+10*j-3,y-11,7,5,shine)
    box(x+10*j-5,y+3,11,3,trim)
    tuft(x+10*j,y+11,2,4,cream)
   }
    fixture(x,76,53)
  }
  if(scene==='homefire')hearth(flip?132:468)
  if(scene==='bedroom'&&!features.bed)bed(flip?135:465,flip,accent)
  // The angle and spacing of the light on the floor follow the glass.
  for(const [a,,b] of windows){
   const patches=1+floor((b-a)/76),w=(b-a)/patches
   for(let j=0;j<patches;j++)for(let v=0;v<114;v+=2){
    box(a+j*w+(flip?-.59:.59)*v,h+6+v,w-7,2,night?'#bdc9ff12':v<61?'#ffeeb929':'#ffeeb914')
   }
  }
  // Side reveals and cloth frame the near corners, outside the finger path.
  for(const d of [-1,1]){
   const from=d>0?0:600,cloth=!hall&&(style===0||style===6||style===1&&d===(flip?-1:1))
   const band=(w,y,z,col)=>box(d>0?L:from-w,y,w+(d>0?-L:R-600),z,col)
   if(cloth){
    for(let b=0;b<B;b+=3){
     const w=10+round(43*(1-min(1,b/161))**2+min(.0012*max(0,b-195)**2,52))
     band(w,b,3,trim);band(w-3,b,3,accent);band(w*.59,b,3,shadow);band(w*.36,b,3,accent)
     box(d>0?w-6:from-w+4,b,2,3,glint)
    }
    band(17,150,5,edge);band(16,151,2,cream)
   }else{
    band(15,0,282,trim);band(9,0,282,panel);band(4,0,282,glint)
    for(let i=0;i<4;i++)band(18+3*i,277+5*i,5,i%2?trim:panel)
   }
  }
 }
 function room(){
  if(roomPlan)return livingRoom()
  if(scene==='arcade')return // The arcade has no outdoor view.
  const kitchen=kind==='kitchen',book=['library','readingroom','school'].includes(scene)
  const cinema=scene==='cinema',cafe=['cafe','teashop','diner','bakery','bakerycafe'].includes(scene)
  const style=(seed>>>10)%3
  const wall=night?'#785066':kitchen?['#68968b','#dbb276','#b78086'][style]:
   scene==='diner'?'#a5545c':scene==='school'?'#94ad96':scene==='teashop'?'#90a77f':
   kind==='studio'?'#9b7787':'#d0856d'
  // Everything outside the window is behind the walls. The same panes
  // bound the moving weather, so snow and rain stay outside the room.
  const [x,y,rim,sill]=tint
  box(L,U,R-L,y-U,wall);box(L,y,x-L,sill-y,wall);box(rim,y,R-rim,sill-y,wall)
  box(L,sill,R-L,h-sill,wall)
  for(let a=L;a<R;a+=14){
   box(a,sill,2,h-sill,'#481f3e2e')
   if(a<x-4||a>=rim)box(a,0,2,sill,'#51263821')
  }
  if(!(kitchen||book||kind==='studio'||cafe)){
   for(let j=floor(L/49);j<=Math.ceil(R/49);j++){
    const u=j*49
    if(u+42>x-8&&u<rim+8)continue
    box(u+2,61,43,98,deep+'60');box(u+4,63,39,93,wall)
    box(u+5,64,36,2,'#ffd8a652');box(u+5,64,2,90,'#ffd8a652')
    tuft(u+23,109,6,10,'#ffd8a630');tuft(u+23,109,3,6,'#4414323c')
   }
   box(L,sill,R-L,6,wood);box(L,sill,R-L,2,copper)
  }
  for(let j=0;j<3;j++){
   const off=10-j*4,col=[deep,wood,copper][j]
   box(x-off,y-off,rim-x+2*off,4,col);box(x-off,y,4,sill-y,col);box(rim+off-4,y,4,sill-y,col)
  }
  box(x-14,sill,rim-x+28,11,deep);box(x-14,sill,rim-x+28,5,copper);box(x-14,sill,rim-x+28,2,cream)
  if(cinema){
   wash(x,y,rim-x,sill-y,'#d2b4bb','#f5d7bc')
   for(let i=0;i<17;i++){
    const width=210-i*8
    tuft(300,64,width,32-i, i%2?'#8f334c':'#722949')
   }
  }else if(scene==='aquarium'){
   wash(x,y,rim-x,sill-y,'#84d2ce','#348aab','#29496f')
   for(let i=0;i<6;i++){
    const a=x+42+r()*(rim-x-54)
    for(let j=0;j<100;j+=2)box(a-j*.4,y+j,8+i*2,2,'#cfffbf1e')
   }
   for(let a=x;a<rim;a+=4){
    const depth=8+r()*13+10*cos(a*.16)
    box(a,sill-depth,4,depth,'#2b5663')
    if(r()<.5)for(let j=0;j<25;j++)box(a+sin(j*.35+a)*3,sill-j,3,3,'#59a796')
   }
  }else{
   const panels=scene==='school'?3:scene==='cafe'?5:scene==='diner'?2:[4,3,2][style]
   for(let j=1;j<panels;j++){
    const a=x+(rim-x)*j/panels
    box(a-3,y,6,sill-y,deep);box(a-2,y,2,sill-y,copper)
   }
   const top=y+[31,21,46][style]
   box(x,top,rim-x,5,deep);box(x,top,rim-x,2,copper)
   if(kitchen&&style===2&&!cafe)for(let a=0;a<4;a++){
    box(x,y+a*6,rim-x,5,wood);box(x,y+a*6,rim-x,2,copper)
   }
   for(let i=0;i<6;i++){
    const a=x+12+i*floor((rim-x-12)/6)
    for(let b=0;b<sill-y-21;b+=2)box(a+floor(b*.22),y+b,2+i%3*4,2,'#fff6d518')
   }
  }
  for(const d of [1,-1]){
   const side=d>0?x-8:rim+8
   if(scene==='school'){
    if(d>0)continue
    box(rim+16,54,83,115,wood);box(rim+21,59,73,105,'#db9f72')
    for(let n=0;n<6;n++){
     const v=rim+28+n%2*32,b=65+floor(n/2)*32+r()*5
     box(v,b,23,24,pick(['#e9c582','#b0ccb6','#f3dcad']))
     box(v+9,b-2,5,5,wood)
    }
   }else if(kind==='studio'&&features.music&&scene==='studio'){
    const u=d>0?x-96:rim+12
    box(u,53,84,130,ink);box(u+3,56,78,124,deep)
    for(let j=0;j<10;j++)box(u+5+j*8,56,2,122,'#28163285')
    for(const [b,z] of [[86,21],[143,31]]){
     tuft(u+42,b,z,z,ink);tuft(u+42,b,z-4,z-4,copper)
     tuft(u+42,b,z-6,z-6,deep);tuft(u+42,b,z*.4,z*.4,ink)
     tuft(u+40,b-3,z*.25,z*.25,'#635c73')
    }
   }else if(kitchen||book||kind==='studio'||cafe){
    const w=d>0?x-9:600-rim-9,l=d>0?0:rim+9
    box(l,44,w,h-44,deep)
    for(let j=0;j<4;j++){
     const a=50+j*35
     box(l+4,a,w-8,32,ink);box(l+4,a+3,w-8,23,'#ffffff0b')
     box(l,a+31,w,4,wood);box(l,a+30,w,2,copper)
     if(book&&!features.book){
      for(let dx=7;dx<w-15;){
       const z=floor(r()*7)+5,b=14+floor(r()*16)
       box(l+dx,a+30-b,z,b,pick(['#df9471','#55959a','#759e88','#bc5760','#bb8358']))
       box(l+dx,a+32-b,z,2,'#ffe4b172');box(l+dx+1,a+25,z-2,1,cream)
       dx+=z+1
      }
     }else if(kind==='studio'&&j<3){
      for(let v=0;v<4;v++)for(let q=0;q<floor((w-10)/8);q++)
       box(l+8+q*8,a+3+v*6,2,2,'#ffcd9260')
      if(j===1)for(let n=0;n<5;n++){
       const u=l+11+n*21
       box(u,a+3,14,22,pick(['#d56d73','#66c1aa','#f6ad6c','#ede9c6']))
       box(u+3,a+6,9,14,'#421e4866');box(u+4,a+1,5,4,cream)
      }
     }else if(kitchen&&j>=(style===1?1:2)){
      const tiles=floor((w-8)/(style===1?24:16)),step=(w-9)/tiles
      for(let v=0;v<2;v++)for(let q=0;q<tiles;q++){
       const u=l+5+q*step,b=a+v*15
       box(u,b,step-1,14,wall);box(u+1,b+1,step-3,12,style===1?'#ffeac998':'#bcdfc380')
       if(style===1)box(u+1,b+1,step-4,2,shine)
       else box(u+step/2-2,b+5,4,4,style===2?'#90445b91':'#416f7490')
      }
     }else{
      const face=kind==='studio'||cafe?'#926269':kitchen?[wood,'#4d7c78','#93526b'][style]:wood
      for(let n=0;n<2;n++){
       const b=l+5+n*(w/2-4),z=w/2-5
       box(b,a,z,29,face);box(b+4,a+3,z-8,21,'#6736456b');box(b+5,a+4,z-10,20,face)
       box(b+4,a+3,z-9,2,'#fff2b24a');box(b+(n===0?z-9:4),a+16,5,4,ink)
       box(b+(n===0?z-9:4),a+15,4,3,cream)
      }
     }
    }
    if((scene==='readingroom'||scene==='diner')&&!features.bench){
     const cloth=scene==='diner'?'#b94753':'#4f7667'
     box(l+5,130,w-10,64,deep);box(l+8,134,w-16,55,cloth)
     for(let j=12;j<w-16;j+=12)box(l+j,135,4,51,'#fff1c931')
     box(l+5,162,w-10,8,deep);box(l+4,163,w-8,4,cream)
    }
    if(scene==='artroom'){
     for(let j=0;j<2;j++){
      const a=l+16+j*10,b=54+j*53
      box(a,b,73,50,wood);box(a+4,b+4,65,42,cream)
      for(let v=0;v<3;v++)for(let k=0;k<5;k++)
       box(a+8+k*12,b+8+v*12,9,9,pick(['#5c9296','#ce8357','#965475','#dda848','#7b9e6e']))
     }
    }
    if(scene==='workshop'){
     box(l,148,w,12,deep);box(l,148,w,5,copper)
     for(let n=0;n<2;n++)for(let j=0;j<4;j++){
      const a=l+5+j*(w-10)/4,b=162+n*14
      box(a,b,(w-10)/4-2,12,'#5c777b');box(a+6,b+4,9,4,ink)
     }
    }
   }else{
    const velvet=cinema?['#541f41','#912c49','#c64a4f']:night?['#493154','#834459','#bd6571']:['#774156','#be5c65','#e38474']
    for(let a=38;a<h;a+=2){
     const z=(a-38)/(h-38),b=round(55-46*sin(z*2.5)+max(z-.72,0)*62)
     for(let i=0;i<6;i++){
      const width=round(6+b*.2),u=side+d*(b-i*width)
      box(d>0?u-width:u,a,width,2,velvet[1]);box(d>0?u-width:u,a,3,2,velvet[0])
      box(d>0?u-width+3:u+3,a,2,2,velvet[2])
     }
    }
    box(side-22,146,44,5,copper);box(side-22,146,44,2,cream)
   }
  }
  if(scene==='teashop'){
   for(let a=x;a<rim;a+=4)box(a,y,3,18+r()*3,'#548068')
   if(!features.lamp)for(const u of [x+72,rim-72]){
    fixture(u,y+49,35)
    box(u-2,y+17,3,22,deep)
    tuft(u,y+49,13,17,wood);tuft(u-3,y+48,8,14,'#dc895c')
    for(let j=-2;j<=2;j++)box(u-12,y+49+j*5,24,1,cream)
    box(u-3,y+65,6,9,wood)
   }
  }else if(scene==='bakery'||scene==='bakerycafe'){
   for(let a=x;a<rim-9;a+=20){
    const col=scene==='bakery'?wood:'#447970'
    box(a,y,20,14,col);tuft(a+10,y+14,10,8,col)
    box(a,y,2,15,cream)
   }
  }else if(scene==='cafe'){
   for(let j=0;j<16;j++){
    const w=(rim-x)/16,a=x+j*w
    box(a,y,w+1,20,j%2?wood:cream);box(a+1,y+20,w-2,3,j%2?deep:copper)
   }
  }
  box(L,32,R-L,12,deep);box(L,40,R-L,3,copper)
  if(!features.lamp&&['kitchen','cinema','aquarium'].includes(scene))for(const a of [x+18,rim-18]){
   box(a-1,44,3,27,ink)
   box(a-11,65,23,7,wood);box(a-17,71,35,6,deep)
   box(a-6,77,13,6,shine);fixture(a,81,42)
  }
  box(L,h-9,R-L,12,deep);box(L,h-9,R-L,3,copper)
  floorBoards(h+2,cinema?['#a25165','#55203e']:kitchen?[['#d4ad88','#945b59'],['#ddbf8b','#865858'],['#be958b','#815166']][style]:['#d59670','#8e4c50'])
  const rays=[4,3,2][style]
  if(!cinema)for(let j=0;j<rays;j++){
   for(let a=0;a<92;a+=2)box(x+12+j*(rim-x)/rays+a*(style===1?-.58:.53),h+8+a,(rim-x)/rays-11,2,'#ffebac22')
  }
  if(cinema){
   for(let j=0;j<2;j++)for(let i=0;i<6;i++)for(const d of [-1,1]){
    const x0=300+d*(62+i*50+j*22)-23,y0=165+j*30
    box(x0,y0+6,48,32,ink);box(x0+4,y0,40,35,ink)
    box(x0+6,y0+4,36,26,'#943954');box(x0+9,y0+4,30,4,'#c05262')
    box(x0+4,y0+29,40,5,'#611e3c')
   }
   for(let i=0;i<4;i++)for(let d of [-1,1])box(300+d*(44+i*19),219+i*16,5,3,cream)
  }
 }
 // Furniture at camera depth is larger than the wall fittings. Keep the
 // silhouettes below the actors' feet or against a wall, with only subdued
 // carpet and floor textures under the playable route.
 function furnish(){
  if(scene==='cinema'||scene==='ballroom')return
  at(4771)
  const left=(seed>>>21)%2===0,side=left?0:600,near=left?1:-1
  const walnut='#744151',rim='#cb7954',oak='#e2a265',metal='#837388'
  const jade='#386666',jadeHi='#6d9f8b',ruby='#a74955',rubyHi='#df7762'
  const [x,y,right,sill]=tint
  function panel(x,y,w,z,face,shine){
   box(x,y,w,z,ink);box(x+3,y+3,w-6,z-6,face)
   box(x+3,y+3,w-6,3,shine);box(x+4,y+6,2,z-10,shine+'60')
   box(x+w-6,y+6,3,z-9,ink+'66')
  }
  function rug(teal,runner=false){
   if(features.carpet)return
   const colors=teal?['#527477','#577872','#7d9982']:['#905062','#ad6b63','#bf7966']
   if(runner){
    const diamond=scene==='readingroom'||scene==='teashop'||scene==='bedroom'
    for(let j=0;j<76;j+=2){
     const w=156+j*.84,z=270+j
     box(300-w,z,w*2,2,colors[0])
     for(const dir of [-1,1]){
      box(300+dir*(w-12),z,4,2,'#ffe09c78')
      box(300+dir*(w-5),z,2,2,colors[2])
     }
     if(j<6||j>68)box(310-w,z,w*2-20,2,'#ffdda977')
     if(diamond){
      const r=abs(12-j%24),mid=w/5
      for(let n=-3;n<=3;n++){
       const a=300+n*mid
       box(a-r,z,2*r,2,'#ffeaaa20')
       box(a-r,z,3,2,'#ffefb43c');box(a+r,z,3,2,'#ffefb43c')
      }
     }else{
      if(j%14<2)box(320-w,z,w*2-40,2,'#efd6a332')
      if(j%14<6)for(let i=-4;i<=4;i++)box(296+i*w/5,z,9,2,'#f9d98b2b')
     }
    }
    for(let i=0;i<41;i++)box(97+i*10,346,4,5,colors[1])
    return
   }
   const bands=[0,1,2,5,11,14,17]
   for(const [j,d] of bands.entries()){
    const col=j===0?'#391f4180':j===3||j===5?'#cd987d':colors[j%3]
    tuft(300,304+(j===0?6:0),207-d*2,47-d,col,2)
   }
   for(let i=0;i<46;i++){
    const u=i*Math.PI/23
    const a=300+183*cos(u),b=304+35*sin(u)
    box(a-3,b-1,7,3,'#ffe4b354')
   }
   for(let i=0;i<5;i++){
    const u=300+(i-2)*49
    for(let j=-8;j<=8;j+=2){
     const d=17-2*abs(j)
     box(u-d,304+j,d*2,2,'#ffe8b530')
    }
   }
  }
  function linoleum(){
   // Pale perspective grids let the classroom stay bright without
   // competing with route dots. Small scuffs catch the window light.
   wash(L,h,R-L,B-h,'#b4b28d','#948c74','#727270')
   for(let j=0;j<8;j++){
    const v=h+4+j*(11+j*2)
    box(L,v,R-L,2,'#48355237');box(L,v+2,R-L,1,'#ffe5a866')
   }
   for(let j=-7;j<=7;j++)streak(300+j*54,h,300+j*(54+.43*(B-h)),B,1,'#46364951')
   for(let j=0;j<55;j++)box(L+r()*(R-L),h+r()*148,5+r()*20,2,'#f8edd620')
   for(let i=0;i<3;i++)for(let a=0;a<104;a+=2)box(x+15+i*70-a*.83,h+8+a,58,2,'#fff2a72b')
  }
  function tiles(neon){
   const shade=neon?'#34274a':'#ad7975',pale=neon?'#52355f':'#e2bf9d'
   const line=neon?'#a269ac7d':'#5733505a'
   wash(L,h,R-L,B-h,shade,pale)
   for(let j=0;j<10;j++){
    const a=h+j*(j+4)*3,b=h+(j+1)*(j+5)*3
    if(a>B)break
    for(let k=0;k<b-a;k+=2){
     const width=26+(a+k-h)*.25
     for(let i=floor((L-300)/width);i<(R-300)/width;i++){
      const u=300+i*width
      box(u,a+k,Math.ceil(width),2,(i+j)%2===0?pale:shade)
      box(u,a+k,2,2,line)
     }
    }
    box(L,a,R-L,2,line)
   }
   wash(L,h,R-L,B-h,neon?'#67487e22':'#a6696338',neon?'#211d4f6b':'#91605a58')
  }
  function greenery(cx,base,hang=false){
   if(features.plant)return
   if(hang)for(const dx of [-12,12])streak(cx,34,cx+dx,base-6,2,'#e0b089')
   // Soft variegated leaves, with drooping stems on either side of a pot.
   for(let i=0;i<12;i++){
    const dx=(i-5.5)*4,a=cx+dx,z=base-16-r()*13+abs(dx)*.35
    streak(cx,base-2,a,z,2,'#294e54')
    tuft(a,z,5+r()*4,6,ink)
    tuft(a,z-2,6,5,i%2?jade:'#528864')
    box(a-4,z-6,6,2,'#abcd75')
   }
   for(let j=0;j<14;j++){
    const w=14-floor(j/3)
    box(cx-w,base+j,w*2,1,j===13?ink:wood);box(cx-w+3,base+j,w+2,1,copper)
   }
   box(cx-16,base-4,32,6,ink);box(cx-15,base-3,30,3,'#ffc58b')
   if(hang)for(const dir of [-1,1]){
    for(let j=0;j<7;j++){
     const a=cx+dir*(18+sin(j)*4),z=base-7+j*6
     box(a,z,2,8,jade);tuft(a+(j%2?4:-3),z,4,4,j%2?'#4c865d':'#386045')
     box(a-2,z-3,5,2,'#97c06a')
    }
   }
  }
  function lampShade(a,z,stand){
   if(features.lamp)return
   if(stand){
    box(a-3,z+4,6,66,ink);box(a-1,z+8,2,61,oak)
    tuft(a,z+71,21,5,ink);tuft(a,z+69,17,3,copper)
   }else box(a-2,39,4,z-44,ink)
   fixture(a,z+1,66)
   for(let j=0;j<24;j++){
    const width=15+floor(j/2)
    box(a-width,z+j-23,width*2,1,ink)
    if(j>1)box(a-width+3,z+j-23,width*2-6,1,j>17?cream:'#df9161')
   }
   box(a-11,z-17,4,14,'#fed290')
   box(a-28,z,56,4,ink);tuft(a,z+5,10,4,shine)
  }
  function chair(a,z,upholstered){
   if(features.bench)return
   const w=upholstered?55:36
   panel(a-w,z+8,w*2,71,walnut,oak)
   if(upholstered){
    tuft(a,z+12,w-3,12,ruby);box(a-w+4,z+11,w*2-8,61,ruby)
    for(let j=-3;j<4;j++){
     const u=a+j*14
     box(u,z+11,3,58,rubyHi);box(u+3,z+11,2,58,walnut)
    }
    box(a-w+1,z+9,w*2-2,4,cream);box(a-w,z+60,w*2,6,ink)
   }else{
    panel(a-w+7,z+24,w*2-14,42,deep,walnut)
    for(let i=-1;i<=1;i++)box(a+i*13-2,z+25,6,39,rim)
    panel(a-w-3,z,w*2+6,20,rim,oak)
   }
  }
  function desk(a,z,w=134){
   if(features.desk)return
   panel(a-w/2+8,z+12,w-16,92,walnut,rim)
   panel(a-w/2,z,w,24,rim,oak);box(a-w/2+6,z+6,w-12,5,'#febd79')
   for(let i=0;i<3;i++)box(a-w/2+14,z+31+i*9,w-28,3,ink+'61')
  }
  function books(a,z,w){
   if(features.book)return
   for(let j=0;j<3;j++){
    const l=a-w/2+r()*8
    panel(l,z-10-j*9,w,11,[jade,ruby,wood][j],cream)
    box(l+5,z-j*9-5,w-15,3,'#ddaf89')
   }
  }
  function bistro(a){
   if(features.desk)return
   panel(a-7,301,14,73,deep,metal)
   tuft(a,305,63,13,ink);tuft(a,301,60,13,wood)
   tuft(a,298,59,11,oak);box(a-27,294,47,2,'#ffe8c391')
  }
  function pastries(a,z,w){
   panel(a,z,w,91,deep,oak)
   for(let j=0;j<2;j++){
    const v=z+j*36+7
    box(a+6,v,w-12,29,'#6a4145');box(a+6,v+28,w-12,4,copper)
    box(a+7,v,w-14,2,'#ffe1a0')
    for(let i=0;i<4;i++){
     const u=a+15+i*(w-21)/4
     if(!features.bread){
      const size=6+r()*4
      tuft(u,v+20,10,size,'#a75136');tuft(u,v+18,9,size-1,j?oak:'#df9054')
      if(j){box(u-5,v+13,2,6,cream);box(u,v+13,2,5,cream)}
      else{box(u-6,v+13,11,3,cream);box(u-2,v+10,4,4,ruby)}
     }else panel(u-8,v+8,18,20,i%2?jade:wood,cream)
    }
    box(a+6,v,w-12,28,'#fcebc11c')
    for(let j=0;j<25;j++)box(a+14+j*.5,v+j,4,1,'#fffadc59')
   }
  }
  function shadeWindow(blinds){
   box(x,y,right-x,sill-y,'#85414e18')
   for(let j=0;j<blinds;j++){
    box(x,y+j*6,right-x,4,wood);box(x,y+j*6,right-x,1,cream)
   }
   for(const a of [x+18,right-18])box(a,y,2,blinds*6+5,ink)
  }
  function mixer(a){
   panel(a,288,155,88,'#473651',metal)
   for(let i=0;i<7;i++){
    const u=a+12+i*20
    tuft(u,302,5,5,ink);tuft(u,301,3,3,i%3?jadeHi:oak)
    box(u-2,314,5,42,ink);box(u-7,318+r()*33,15,6,i%2?'#bea797':rim)
    for(let j=0;j<6;j++)box(u+6,315+j*7,3,2,metal)
   }
  }
  if(scene==='arcade'){
   wash(L,U,R-L,h-U,'#252047','#514272','#334377')
   box(L,27,R-L,7,'#85d2dd');box(L,44,R-L,3,'#ae709e')
   for(let x=L;x<R;x+=14)box(x,38,2,h-38,'#1516414d')
   for(let j=0;j<3;j++){
    const w=136-j*12,a=59+j*13
    box(300-w,a,2*w,4,j===1?'#9d85be':'#7cb1c5')
    for(const d of [-1,1])streak(300+w*d,a,300+(w+70)*d,a+93,3,'#916b9c')
   }
   // Cabinets recede in perspective toward the central aisle. Keep the
   // decorative screens dimmer than the route, even in their lit frames.
   for(const dir of [-1,1])for(let j=2;j>=0;j--){
    const z=1-j*.17,u=dir<0?292:308
    const cx=u+dir*(264-78*j),a=h-152*z,w=79*z
    const shade=(j+dir===0||j===0)?'#b86ca6':'#538ba5'
    panel(cx-w/2,a,w,153*z,'#453050',shade)
    box(cx-w/2+5,a+6,w-10,17*z,shade)
    for(let n=0;n<3;n++)box(cx-w/2+11+n*12,a+9,8,6,'#f6d8db69')
    panel(cx-w*.42,a+27*z,w*.84,62*z,'#283260',shade)
    for(let i=0;i<6;i++){
     const b=r()*26*z
     box(cx+(i-3)*7*z,a+79*z-b,6*z,b,j?'#598da7':'#ad72ad')
    }
    for(let i=0;i<9;i++)box(cx-w*.35,a+39*z+i*5*z,w*.7,1,'#14193a60')
    panel(cx-w*.56,a+91*z,w*1.12,19*z,shade,'#9380b5')
    box(cx-w*.27,a+81*z,4,15*z,ink);tuft(cx-w*.27,a+81*z,6*z,5*z,rubyHi)
    box(cx-6,a+124*z,12,14*z,ink);box(cx-4,a+127*z,8,2,shade)
   }
   tiles(true)
   for(const dir of [-1,1]){
    const cx=dir===1?574:26
    panel(cx-85,309,170,67,'#413556','#ae72a1')
    if(!features.stick){
     tuft(cx,321,20,6,ink);box(cx-4,286,8,36,ink);box(cx-3,287,3,33,metal)
     tuft(cx,288,15,14,ink);tuft(cx-1,287,11,10,ruby);tuft(cx-4,283,5,3,rubyHi)
    }
    for(let i=0;i<3;i++){
     const u=cx-dir*(27+i*18)
     tuft(u,335,10,6,ink);tuft(u,332,8,5,i%2?jadeHi:'#9b78ae')
    }
   }
   return
  }
  if(kind==='studio'){
   const music=scene==='studio'&&features.music
   if(music){
    // Soundproof window looking into the recording room.
    box(x,y,right-x,sill-y,'#2c3254')
    for(let a=x+6;a<right-9;a+=18){
     box(a,y+2,13,sill-y-4,'#423c56');box(a,y+4,4,sill-y-8,'#643f60')
    }
    panel(x+20,y+15,right-x-40,73,'#283048',metal)
    for(let j=0;j<21;j++){
     const a=x+32+j*(right-x-62)/21
     for(let n=0;n<4+r()*7;n++)box(a,y+76-n*5,6,3,n>6?rim:jadeHi)
    }
    for(let j=0;j<3;j++){
     const cable=j%2?'#47284c72':'#2d244889'
     for(let i=0;i<205;i++){
      const a=396+i,b=310+23*sin(i*.021+j*.24)+i*.19
      box(a,b,2,4,cable)
     }
    }
    mixer(477)
   }else if(scene==='artroom'){
    desk(557,308);if(!features.desk)books(566,305,49)
    streak(-10,360,41,274,10,ink);streak(74,360,41,274,10,ink)
    panel(5,289,77,55,oak,cream);box(12,296,63,41,'#dcc69b')
    for(let i=0;i<6;i++)tuft(31+5*i,315+sin(i)*7,7,5,i%2?jadeHi:rubyHi)
   }else if(!features.desk){
    desk(540,301)
    for(let i=0;i<3;i++)panel(492+i*32,277,29,25,i%2?jade:walnut,metal)
   }
   if(scene!=='artroom'){
    chair(25,282,false)
    if(!music)greenery(x+37,sill-14)
   }
   if(!music)lampShade(103,88,false)
   if(scene==='studio'&&!music)rug(true)
   return
  }
  if(scene==='home'||scene==='bedroom'||scene==='homefire'||scene==='original'){
   if(features.hall){
    if(kind!=='transit'&&!features.bench)for(const a of [6,476])for(let i=0;i<3;i++){
     panel(a+i*41,146,39,51,jade,jadeHi);box(a+i*41,181,39,5,metal)
    }
    return
   }
   rug(left,scene==='bedroom')
   const a=side+near*44
   greenery(600-a,82,true)
   if(!features.stairs&&(!roomPlan||roomPlan.lamps.every(x=>abs(x-a)>84)))lampShade(a,128,true)
   if(!features.stairs&&scene==='home'&&!features.hall){
    panel(600-a-39,155,78,61,walnut,copper)
    for(let i=0;i<3;i++){
     panel(600-a-33,161+16*i,66,17,wood,rim);box(600-a-4,168+i*16,8,3,cream)
    }
   }
   desk(side+near*6,310,141)
   if(!features.desk){
    if(scene==='bedroom'||left)books(side+near*23,311,49)
    else greenery(side+near*16,297)
   }
   chair(600-side-near*10,279,true)
  }else if(scene==='cafe'||scene==='teashop'){
   const tea=scene==='teashop'
   rug(tea,true)
   panel(474,57,110,90,wood,oak)
   box(482,65,94,73,'#3c5953')
   for(let j=0;j<4;j++){
    const z=81+j*13
    box(491,z,7,6,cream);box(503,z,22+r()*31,2,'#eeddb6ae')
    box(554,z-1,13,4,'#ffb77d8c')
   }
   greenery(48,89,true)
   if(tea)greenery(right-33,sill-15)
   else{lampShade(153,91,false);lampShade(368,91,false)}
   bistro(16);chair(59,296,false)
   bistro(573);if(!features.desk)greenery(585,282)
  }else if(scene==='diner'){
   tiles(false);shadeWindow(7)
   for(const a of [0,right+9]){
    const w=a?600-a:x-8
    panel(a,46,w,84,walnut,metal)
    for(let j=0;j<3;j++)box(a+4,55+j*7,w-8,3,j===1?'#fdd194':'#f5778f')
    for(let j=0;j<5;j++)for(let i=0;i<2;i++)box(a+6+j*(w-11)/5,90+i*14,(w-12)/5-3,11,(j+i)%2?metal:cream)
   }
   lampShade(x+36,94,false);lampShade(right-36,94,false)
   for(let a=x;a<right;a+=53)panel(a,sill+17,min(54,right-a),34,ruby,rubyHi)
   for(const a of [18,582]){
    chair(a,272,true)
    panel(a-67,323,134,40,metal,cream)
    box(a-59,329,118,13,'#eec2a6')
   }
  }else if(kind==='kitchen'){
   const bakery=scene!=='kitchen'
   if(bakery){
    pastries(6,107,101);pastries(491,107,101)
    if(scene==='bakerycafe')greenery(51,74,true)
    else lampShade(51,88,false)
    lampShade(549,88,false)
    for(let i=0;i<5;i++){
     const a=123+72*i
     panel(a,158,70,41,wood,oak)
     box(a+13,173,44,4,rim);box(a+21,176,28,2,deep)
    }
    box(117,150,365,9,deep);box(118,151,363,3,oak)
   }else{
    greenery(x+56,sill-14)
    if(!features.utensil){
     // Copper utensils tucked under the cabinets on a brass hanging rail.
     box(17,89,74,6,ink);box(17,90,74,2,copper)
     for(let i=0;i<3;i++){
      const a=30+i*22,b=129+i%2*8
      box(a-2,93,5,b-92,ink);box(a-1,95,2,b-94,oak)
      if(i===2){
       panel(a-7,b-7,15,19,oak,cream)
       for(let j=-1;j<2;j++)box(a+j*3,b-3,2,10,wood)
      }else{
       tuft(a,b,9,12,ink);tuft(a,b,7,10,copper)
       tuft(a+2,b+1,5,8,wood);box(a-5,b-6,3,6,cream)
      }
     }
    }
    const u=max(480,right+7)
    panel(u,72,100,72,jade,oak)
    for(let j=0;j<4;j++){
     const a=u+10+j*21
     panel(a,95-j%2*9,17,27+j%2*9,j%2?wood:metal,cream);box(a,90-j%2*9,17,6,deep)
    }
    box(u+4,122,93,4,rim)
   }
   desk(0,295,117);desk(600,295,117)
  }else if(scene==='school'||scene==='library'||scene==='readingroom'){
   if(scene==='school'){
    linoleum()
    panel(19,55,236,107,wood,oak)
    box(27,63,220,90,'#365e57')
    for(const [a,b,u,v] of [[35,125,65,79],[65,79,100,125],[35,125,100,125],[65,79,65,125]]){
     streak(a,b,u,v,2,'#e6daac')
    }
    tuft(165,105,24,24,'#bdd9bf');tuft(165,105,22,22,'#365e57')
    streak(165,105,185,94,2,'#e6daac');streak(165,105,171,127,2,'#e6daac')
    for(let j=0;j<5;j++)box(206+j*5,91,3,30-j*3,'#a7d5bb8c')
    box(16,151,243,6,rim);box(27,148,14,3,cream);box(203,144,23,7,deep)
    panel(24,174,222,27,wood,oak)
    for(let n=0;n<6;n++){
     const a=27+n*36
     panel(a,177,35,21,jade,jadeHi)
     box(a+11,184,14,4,'#e1d7aa');box(a+13,190,9,2,ink)
    }
    shadeWindow(4)
   }else{
    rug(scene==='readingroom',scene==='readingroom');greenery(53,71,true)
    lampShade(548,106,false)
   }
   desk(26,316,142);if(!features.desk)books(27,315,51)
   chair(554,291,false)
  }
 }
 function court(){
  const indoor=features.squash||features.gym,red=features.clay
  if(indoor){
   wash(L,U,R-L,h-U,'#7a909c','#c6cfbc')
   for(let x=L;x<R;x+=40)box(x,0,1,h,'#52677954')
   for(let x=L;x<R;x+=64){
    streak(x,24,x+32,52,4,'#65798b')
    streak(x+32,52,x+64,24,4,'#65798b')
   }
   box(L,49,R-L,7,deep)
   if(features.squash){
    box(L,78,R-L,5,'#a45152');box(L,141,R-L,4,'#a45152')
   }else{
    for(let i=0;i<5;i++){
     const x=28+118*i
     box(x,66,76,29,deep);box(x+3,69,70,23,night?'#496286':'#b3d4df')
     box(x+37,69,3,23,deep);box(x,96,76,2,cream)
    }
   }
   box(L,h-20,R-L,21,'#879a9c');box(L,h-20,R-L,5,'#b85453')
   for(let j=0;j<4;j++){
    const x=43+j*149
    box(x,51,70,6,'#fff1ca');light(x+35,54,72,'#ffd89a',.52)
   }
   floorBoards(h,['#f4c28f','#d9946f','#b56256'])
   for(let j=0;j<4;j++)cone(78+j*149,56,236,63,'#ffeaab')
  }else{
   for(let j=0;j<4;j++){
    const y=h-68+j*16
    box(L,y,R-L,16,j%2?'#4d6175':'#47677a');box(L,y,R-L,3,'#8e97a0')
    for(let x=L;x<R;x+=16)box(x+2,y+5,11,10,pick(['#726080','#556a88','#5d858f']))
   }
   box(L,h-14,R-L,14,'#355568')
   wash(L,h,R-L,B-h,...(red?['#e7a273','#b26556','#7e434b']:['#65b2ad','#367f83','#275761']))
   for(const side of [-1,1]){
    const x=side<0?65:514
    for(let j=0;j<2;j++)box(x+j*5,76,3,60,deep)
    box(x-19,67,46,20,deep)
    for(let j=0;j<5;j++)for(let k=0;k<2;k++)box(x-17+j*8,69+k*8,6,6,shine)
    light(x+4,75,39,'#ffc979')
    for(let j=0;j<8;j++){
     const u=x-14+j*5
     streak(u,88,x+3,117,1,'#3e426c')
    }
   }
   for(let j=0;j<6;j++){
    const x=18+102*j
    box(x,124,5,50,ink)
    for(let i=0;i<5;i++)box(x-10-i,126+10*i,26+i*2,3,'#96a9ae')
    box(x+6,106,2,18,deep)
    facet(j%2?'#d9975e':'#689b9a',[x+6,105],[x+28,107],[x+6,115])
   }
  }
  for(const x of [24,486]){
   if(!features.bench&&scene!=='stadium')bench(x,205,.84)
   else if(scene==='stadium'){
    box(x,154,84,27,'#304d64');box(x,154,84,4,'#a55e67')
    for(let j=0;j<4;j++)box(x+4+j*20,161,15,17,'#6a6780')
   }
  }
  if(scene==='stadium'&&!indoor){
   wash(L,h,R-L,B-h,'#85b575','#458767','#316154')
   for(let j=0;j<6;j++)box(L,h+j*51,R-L,24,'#ffe9951a')
   for(let j=0;j<320;j++){
    const a=j*Math.PI/160
    box(300+97*cos(a),h+74+46*sin(a),3,3,cream)
   }
   box(298,h+6,3,B-h-6,cream);box(L,h+6,R-L,3,cream)
   for(const x of [0,517]){
    box(x,326,84,38,'#285061');box(x,322,84,5,'#f3c26b')
    for(let j=0;j<3;j++)box(x+5+j*28,331,18,21,'#3d6e71')
   }
  }else{
   const paint=indoor?'#a64b4b':'#fff2c8b0'
   if(features.basketball){
    for(const a of [123,477]){
     box(a-2,113,6,87,ink)
     box(a-35,83,70,47,deep);box(a-31,86,62,40,'#d9dcce')
     box(a-16,101,32,22,wood);box(a-13,104,26,17,'#e9cfb6')
     if(!features.hoop){
      for(let i=0;i<12;i++)streak(a-17+i*3,123,a-9+i*1.6,141,1,shine)
      box(a-20,121,40,5,'#cf5e45')
     }
    }
    for(let i=0;i<195;i++)box(300+67*cos(i*.033),266+31*sin(i*.033),3,3,paint)
    box(299,h,2,B-h,paint)
   }else{
    for(const d of [-1,1]){
     streak(300+d*132,h+7,300+d*302,361,3,paint)
     streak(300+d*104,h+7,300+d*243,361,3,paint)
    }
    box(167,h+7,268,2,paint);box(139,h+73,324,3,paint);box(299,h+7,3,67,paint)
   }
  }
  if(!indoor)for(let j=0;j<310;j++){
   const x=r()*600,y=h+r()*(B-h)
   box(x,y,3+r()*9,1+r()*2,r()>.69?'#ffe18f22':'#26244318')
  }
  if(!indoor&&(night||dusk||rain))for(const a of [68,518])cone(a,86,280,89,'#ffe599')
 }
 // One atmosphere pass for the local sets only. Tuck light into recesses
 // and catch it on the floor, while the actors and gestures stay untinted.
 function atmosphere(){
  at(157)
  const dim=night||dusk||rain
  if(inside&&kind!=='court'){
   if(scene==='arcade'){
    for(const x of [32,568]){
     light(x,128,115,'#f381ed',.59);pool(x,243,79,30,'#f261ed')
     light(x,288,75,'#87e3ff',.41)
    }
    light(300,91,109,'#6ec8fb',.31)
   }else if(scene==='airport'){
    for(const x of [187,414]){
     light(x,102,90,'#65c7ff',.24);pool(x,254,79,19,'#92cffa',.45)
    }
    light(56,133,85,'#ffb369',.24)
   }else if(features.riding){
    for(const x of [75,220,375,525])cone(x,43,254,73,'#ffe79e')
   }else if(scene==='cinema'||scene==='aquarium'||features.music){
    const col=scene==='aquarium'?'#81ecff':scene==='cinema'?'#ffd798':'#7ae4d1'
    pool(300,245,184,57,col,.6)
    light(300,122,157,col,.34)
   }else{
    const [a,b,u,v]=tint
    const alpha=night?'#abdaff0e':rain?'#c7eafb14':dawn||dusk?'#ffd88026':'#ffecae1a'
    const angle=seed%2?1:-1
    for(let j=0;j<3;j++){
     const x=roomPlan?roomPlan.windows[j%roomPlan.windows.length][0]+12+j*24:a+22+j*(u-a)*.29
     facet(alpha,[x,b+19],[x+32,b+19],[x+83+angle*74,254],[x+angle*74,254])
     pool(x+40+angle*66,250,62,18,night?'#89c4ed':'#ffd975',.45)
    }
    light((a+u)/2,v,138,night?'#577dff':'#ffd599',.18)
   }
   wash(L,h-3,R-L,55,'#1a173746','#29193600')
   for(const [x,y] of fixtures){
    if(dim)cone(x,y,h+30,48,'#ffbb68')
    light(x,y+33,90,'#ffa74f',dim?.55:.33)
    pool(x,h+36,83,21,'#ffb95e',dim?.8:.4)
    wash(x-8,h+9,17,73,'#ffcc7835','#ffca7c00')
   }
   if(features.flame){
    const x=roomPlan.flip?132:468
    light(x,180,107,'#ff892e',.57);pool(x,230,77,27,'#ff9a45')
   }
   if(kind!=='transit'){
    // Foreground legs and the underside of cabinets cast soft shadows
    // toward the aisle. Fine glints on each side imply the floor grain.
    for(const a of [41,566]){
     pool(a,308,101,36,'#221633',.83)
     for(let j=0;j<36;j++)box(a-60+r()*127,196+r()*112,2+r()*10,1,'#fff4c724')
    }
   }
  }else if(!inside){
   if(trees||kind==='nightSky'||water){
    const sun=101+seed%386
    if(!rain&&!snow){
     if(!night)for(let i=0;i<3;i++){
      const x=sun+25*i,z=sun>300?-103:103
      facet(dusk?'#ffdb750f':'#ffedbf0e',[x,84],[x+11,84],[x+z+78,h+61],[x+z,h+61])
     }
     pool(sun,h+50,174,81,night?'#739fe4':'#ffd065',.31)
    }
    if(!water)for(const x of [23,568]){
     pool(x,211,88,19,'#211838',.8)
     facet('#2118382b',[x-10,206],[x+10,206],[x+68,287],[x+35,287])
    }
   }
  }
  // A low-saturation vignette ties the nearest props back to the frame.
  const shade=g.createRadialGradient(300,168,100,300,168,370)
  shade.addColorStop(0,'#100f3200');shade.addColorStop(.55,'#1d17340a')
  shade.addColorStop(1,night?'#13153679':'#1e15385a')
  box(L,U,R-L,B-U,shade)
 }
 // The gradient spans the true camera bounds, including the letter view.
 box(L,U,R-L,B-U,sky[0]);wash(L,min(0,U),R-L,h-min(0,U),...sky)
 if(night&&!rain&&!snow){
  at(78)
  for(let i=0;i<225;i++){
   const x=L+r()*(R-L),y=U+r()*(137-U),q=r()
   box(x,y,1+q,1+q,'#ffefcb98')
   if(q>.965){box(x-2,y,6,1,shine);box(x,y-2,1,6,shine)}
  }
  if(!inside){
   const x=101+seed%386,y=scene==='sky'?73:66
   if(kind==='nightSky'){
    for(let i=0;i<190;i++){
     const a=r()*600,b=139-a*.22+(r()+r()-1)*61
     box(a,b,1+r(),2,'#ffc6eea9')
     if(i%9===0)light(a,b,24+r()*27,'#7a7edf',.17)
    }
   }
   if(!features.moon){
    light(x,y,88,'#78bfff',.89)
    tuft(x,y,16,16,'#ffe7c6',1);tuft(x+4,y-4,12,11,'#fff6d4',1)
    for(const [u,v,w] of [[-7,2,4],[-4,9,3],[6,-4,3]])tuft(x+u,y+v,w,w-1,'#efceae9e',1)
   }
  }
 }else if(!rain&&!night&&!snow){
  const sun=101+seed%386,y=noon?39:dawn||dusk?92:70
  light(sun,y,123,dusk?'#ff9e57':'#ffe593')
  tuft(sun,y,19,19,'#fff7cd',1)
 }
 if(!night||rain||snow)clouds()
 if(scene==='airport')airfield()
 else if(features.yard){
  for(let x=L-32;x<R;x+=92){
   const y=h-45-floor(22*r()),steep=r()>.42,face=pick(night?['#514062','#66405c','#633e58']:['#cb8d71','#cd9778','#bb6861','#9a8b7e'])
   const roof=pick([deep,'#6f475a','#526172'])
   box(x,y,92,h-y,face)
   if(r()>.46){
    box(x+61,y-27,9,26,face);box(x+59,y-28,13,4,roof)
   }
   for(let i=0;i<12;i++)box(x+4*i-3,y-(steep?2:1)*i,96-i*8,3,i%2?roof:wood)
   box(x-2,y+1,94,3,roof)
   for(const b of [16,58]){
    box(x+b,y+7,15,21,deep);box(x+b+2,y+9,11,17,night?cream:'#b1c4d1')
    box(x+b+6,y+9,2,17,deep);box(x+b+2,y+15,11,2,deep)
   }
  }
 }else if(water||trees||kind==='nightSky'||kind==='court'||roomPlan?.view===1||kind==='kitchen'&&(seed>>>10)%3===1){
  const a=kind==='mountain'?88:42
  ridge(h-65,a,501,night?'#414579':dusk?'#a06986':'#729ab3',null)
  ridge(h-44,a*.65,419,night?'#373d67':dusk?'#604b70':'#588490',null)
  ridge(h-24,a*.35,631,leaf[1],leaf[2])
  if((roomPlan?.view===1||kind==='kitchen')&&!features.tree){
   at(210)
   for(let x=50;x<600;x+=60)bush(x,h-32,70,12+r()*15)
  }
 }else if(roomPlan?.view===2||kind==='kitchen'&&(seed>>>10)%3===2){
  ridge(h-57,43,601,night?'#424b77':'#7ca2ae')
  at(241)
  for(let x=0;x<600;x+=68){
   const y=h-54-r()*33
   box(x,y,68,h-y,pick(night?['#564865','#404266']:['#c18374','#9d8b84','#6a8993']))
   for(let n=0;n<10;n++)box(x-4+n*3,y-2*n,75-6*n,3,n%2?deep:wood)
   for(let n=0;n<3;n++){
    box(x+8+20*n,y+6,11,15,deep)
    box(x+10+20*n,y+8,7,11,night?cream:'#abc2ca')
   }
  }
  wash(L,67,R-L,h-67,'#ffffff00','#ffd59d4a')
 }else{
  skyline(h-58,true)
  wash(L,67,R-L,h-67,'#ffffff00','#ffd59d4a')
  skyline(h-12,false)
 }
 if(scene==='airport')terminal()
 else if(features.riding)street()
 else if(kind==='court')court()
 else if(inside)room()
 else if(water)seaside()
 else if(urban)street()
 else landscape()
 if(kind==='transit'&&scene!=='airport')railDetails()
 if(['interior','kitchen','studio'].includes(kind))furnish()
 atmosphere()
 if(weather==='fog')wash(L,U,R-L,B-U,'#b6c5d920','#d0dce06b','#cad2e42b')
 // The middle distance is deliberately quieter than the edges. The pieces
 // and their silhouettes are painted afterwards, at full contrast.
 wash(L,0,R-L,360,'#21103522','#38264413','#26183035')
 if(night)box(L,U,R-L,B-U,'#27286036')
 if(noon&&!night)wash(L,U,R-L,B-U,'#fff4c72a','#fff4be0d','#ffdcaa14')
 if(dawn||dusk)box(L,U,R-L,B-U,dawn?'#ffb07518':'#ed745124')
 return fixtures
}

export function drawMemoryScenery(kit,t,progress=0,beat=null){
 const {round,floor,min,max,sin,cos,abs}=Math
 const {p,stage,cast}=kit,{score,illustration:art={}}=p
 const still=instant||kit.reducedMotion
 const T=still?0:floor(t*24)/24
 const done=max(0,min(1,progress)),norm=s=>String(s||'').toLowerCase().normalize('NFKC')
 const L=floor(min(0,view.x)),R=Math.ceil(max(600,view.x+view.w))
 const U=floor(min(0,view.y)),B=Math.ceil(max(360,view.y+view.h))
 const cache=drawMemoryScenery.frames??=new WeakMap()
 const key=[L,R,U,B,score.backdrop,p.scene,p.place,art.light,art.sky,kit.arrangement,kit.memory].join('/')
 let env=cache.get(score)
 if(env?.key!==key){
  const memory=norm(kit.memory)
  // Old gifts had no airport enum. Migrate only a station *named* for
  // the airport, preserving later edits to other locations.
  const legacy=score.backdrop==='transit'&&p.scene==='station'&&!!memoryTravelContext(p.place,confirmedMention).airport
  const scene=legacy?'airport':p.scene,airport=scene==='airport'
  const kind=airport?'transit':score.backdrop
  const travel=kind==='transit'?memoryTravelContext(memory,confirmedMention):null
  const has=pattern=>Array.from(memory.matchAll(pattern)).some(([phrase])=>confirmedMention(memory,phrase))
  const held=rx=>score.objects.some(o=>rx.test(o.source)||rx.test(o.item))||
   cast?.decor?.some(o=>rx.test(o.name)&&confirmedMention(memory,o.name))||false
  const carriage=kind==='transit'&&!airport&&has(/\b(?:inside|aboard|on|in|rode|riding|took|boarded|boarding) (?:the |a |our )?(?:(?:last|morning|evening|night|first|local|express|school|packed|crowded|empty|red|blue|green|yellow|[a-z]+-bound) ){0,2}(?:train|bus|tram|subway|metro|carriage)(?! (?:station|terminal|platform|stop|tracks?|hall|shelter))\b|\b(?:en el|dans le) (?:train|bus|tren|metro|métro)\b|(?:火车|火車|地铁|地鐵|列车|列車|公交车|公車|巴士|动车|高铁|高鐵)(?:上|里|裡|内|內)|(?:上了|坐上|搭上|登上|乘坐)(?:末班|最后一班)?(?:火车|火車|地铁|地鐵|列车|列車|公交车|公車|巴士|动车|高铁|高鐵)(?!站)|车厢|車廂/gu)
  const concourse=kind==='transit'&&scene==='trainhall'&&!carriage
  const domestic=kind==='interior'&&['home','bedroom','homefire','ballroom'].includes(scene)
  const features={
   tree:held(/\b(?:(?:oak |apple |pine )?trees?|oaks?|pines?)\b|树|樹/iu),
   flower:held(/\b(?:flowers?|roses?|bouquet)\b|花/iu),
   bench:held(/\b(?:bench|seat|sofa|couch|chair|stool)\b|椅|凳|沙发|沙發/iu),
   desk:held(/\b(?:table|desk|counter)\b|桌|柜台|櫃台/iu),
   book:held(/\bbooks?\b|书|書/iu),
   bread:held(/\b(?:bread|loaf|loaves|rolls?|pastries|pastry|buns?)\b|面包|麵包/iu),
   plant:held(/\b(?:plants?|fern|cactus|ivy|pot|flowers?)\b|仙人掌|盆栽|植物|花/iu),
   carpet:held(/\b(?:carpet|rug|mat)\b|毯子|地毯/iu),
   stick:scene==='arcade'&&held(/\b(?:joystick|controller)\b|摇杆|手柄/iu),
   lamp:held(/\b(?:lamps?|lights?|lanterns?)\b|灯|燈/iu),
   tent:held(/\btents?\b|帐篷|帳篷/iu),
   clock:held(/\bclock\b|时钟|時鐘/iu),
   plane:held(/\b(?:planes?|aircraft|airplanes?|aeroplanes?|jets?)\b|[飞飛][机機]/iu),
   boat:held(/\b(?:boats?|ships?|sailboats?|yachts?)\b|船|舟/iu),
   moon:held(/\bmoon\b|月亮/iu),
   utensil:held(/\b(?:spoons?|ladles?|spatulas?|kitchen tools?)\b|[汤湯]勺|勺子|木勺|[铲鏟]子/iu),
   basketball:kind==='court'&&has(/\bbasketball\b|[篮籃]球/gu),
   hoop:held(/\b(?:hoops?|baskets?)\b|[篮籃][筐框]/iu),
   luggage:held(/\b(?:luggage|suitcases?|carry[ -]?on|baggage|backpacks?|bags?|trunks?)\b|行李|背包|拉杆箱|拉桿箱/iu)||
    /\b(?:no|without|lost|missing|forgot) (?:any |the |my |our )?(?:luggage|suitcases?|baggage|bags?)\b|[没沒]有?行李/u.test(memory),
   kiosk:airport&&has(/\b(?:caf[eé]|coffee(?: ?shop| ?stand| ?bar)?|espresso|latte|cappuccino)(?!\p{L})|咖啡|拿[铁鐵]/gu),
   clockTime:travel?.clock,
   bed:scene==='bedroom'&&held(/\bbed\b|床/iu),
   pillow:scene==='bedroom'&&held(/\bpillows?\b|枕/iu),
   flame:domestic&&scene==='homefire'&&!held(/\b(?:fire|flames?)\b|火焰/iu)&&
    !/\b(?:unlit|cold|extinguished|died out|went out|put out|no fire)\b|熄灭|熄滅|没生火/u.test(memory),
   hall:concourse||domestic&&has(/\b(?:hallway|corridor|hospital|airport|terminal|waiting room|lobby)\b|走廊|医院|醫院|机场|機場|候诊|候診/gu),
   stairs:domestic&&scene==='home'&&has(/\b(?:stairs|staircase|stairwell|stairway)\b|楼梯|樓梯/gu)&&!held(/\bstairs?\b|楼梯|樓梯/iu),
   squash:kind==='court'&&has(/\b(?:squash|racquetball)\b|壁球/gu),
   gym:kind==='court'&&has(/\b(?:indoor|indoors|gymnasium|gym|sports hall)\b|室内|室內|体育馆|體育館|球馆|球館/gu),
   clay:kind==='court'&&has(/\b(?:red )?clay\b|红土|紅土/gu),
   music:kind==='studio'&&scene==='studio'&&has(/\b(?:rehearsal|music|recording|soundcheck|piano|guitar|violin|clarinet|cello|trumpet|recital|song|sang|duet)\b|音乐|音樂|钢琴|鋼琴|吉他|排练|二重奏/gu)&&
    !held(/\b(?:speakers?|amps?)\b|音箱|扬声器/iu),
   yard:kind==='garden'&&has(/\b(?:our yard|back\s?yard|back garden|rear garden|patio|jardín trasero|arrière-cour)\b|后院|後院|自家院子/gu),
   riding:carriage,
   rainStops:art.sky==='rain'&&has(/\b(?:the )?rain (?:finally )?(?:stopped|ended|let up|cleared)\b|\bstopped raining\b|雨(?:终于|終於)?停(?:了|下)?/gu),
   bulbs:has(/\b(?:fairy lights|strings? of lights|festoon lights|string lights)\b|彩灯|彩燈|灯串|燈串/gu)&&!held(/\blights?\b|灯|燈/iu),
   flags:has(/\b(?:bunting|paper flags|pennants)\b|彩旗|三角旗/gu)&&!held(/\b(?:bunting|flags?|pennants?)\b|旗/iu)
  }
  // The same object can play a very different role on a later stop. Include
  // its first action in the run of colors, light and architectural details.
  const seed=Array.from((p.place||'')+' '+score.objects.map(a=>a.source).join('/')+' '+(score.beats?.[0]?.source||'')).reduce(
   (n,v)=>(Math.imul(n,31)+v.codePointAt(0))>>>0,kit.arrangement||0)
  const light=legacy&&art.light==='natural'&&travel.light?travel.light:art.light||travel?.light
  const weather=art.sky||'clear',night=light==='night'||weather==='stars'&&!['dawn','noon','dusk'].includes(light)
  const water=kind==='coast',inside=['interior','kitchen','studio'].includes(kind)||airport||carriage||concourse||features.gym||features.squash
  const edge=122+seed%45
  const panes=features.riding?[L,61,R,154]:[edge,58,600-edge,169]
  if(airport)panes.splice(0,4,L,69,R,187)
  else if(scene==='school')panes.splice(0,4,270,51,493,171)
  else if(scene==='diner')panes.splice(0,4,150,56,450,135)
  else if(scene==='cafe')panes.splice(0,4,92,54,438,173)
  else if(scene==='readingroom')panes.splice(0,4,176,45,428,147)
  else if(scene==='teashop')panes.splice(0,4,135,52,440,165)
  else if(scene==='artroom')panes.splice(0,4,159,45,465,175)
  else if(scene==='workshop')panes.splice(0,4,121,53,408,137)
  else if(scene==='bakery'||scene==='bakerycafe')panes.splice(0,4,167,50,433,138)
  else if(kind==='kitchen'){
   const style=(seed>>>10)%3
   if(style===1)panes.splice(0,4,105,51,424,175)
   if(style===2)panes.splice(0,4,187,61,491,159)
  }
  // The glass rectangles are also the bounds for drifting snow or rain.
  // Off-center rooms have a broad solid wall beside the light source.
  let roomPlan=null
  if(domestic||concourse){
   const style=scene==='homefire'||scene==='bedroom'?1:features.hall?3:features.stairs?1:scene==='ballroom'?0:seed%7
   const shift=(seed>>>5)%21-10,flip=!!((seed>>>10)&1)
   const [y,b,arch,openings]=[
    [40,179,32,[[81,257],[343,519]]],
    [55,165,0,[[53,335]]],
    [49,175,0,[[51,155],[186,414],[445,549]]],
    [55,152,0,[[26,184],[221,379],[416,574]]],
    [42,173,22,[[65,285],[328,457]]],
    [43,127,0,[[64,288],[312,536]]],
    [33,171,52,[[158,442]]]
   ][style]
   const windows=openings.map(([a,z])=>[a+shift,y,z+shift,b])
   if(flip)for(const rect of windows)[rect[0],rect[2]]=[600-rect[2],600-rect[0]]
   if(flip)windows.reverse()
   panes.splice(0,4,windows[0][0],y,windows.at(-1)[2],b)
   const lamps=features.lamp||scene==='home'&&!features.hall&&!features.stairs?[]:
    features.stairs||scene==='homefire'?[flip?418:182]:style===1?[flip?101:499]:style===4?[flip?69:531]:
    style===6?[92,508]:style===0?[38,562]:style===3?[102,498]:[109,491]
   roomPlan={style,windows,lamps,arch,flip,view:(seed>>>16)%3}
  }
  const horizon=inside?205:water?186:kind==='court'?184:197
  env={key,L,R,U,B,scene,kind,weather,night,dusk:light==='dusk',dawn:light==='dawn',noon:light==='noon',
   seed,water,inside,panes,horizon,features,roomPlan}
  cache.set(score,env)
 }
 const {inside,horizon,weather,features,night,seed,kind,scene}=env
 const phase=seed%913
 const random=i=>{const q=sin(i*178.13+phase*18.42)*18476.4;return q-floor(q)}
 const canvas=(w,h)=>{
  const layer=kit.newCanvas?.(w,h)||(typeof document!=='undefined'&&document.createElement?.('canvas'))
  if(!layer)return null
  layer.width=w;layer.height=h
  const ctx=layer.getContext?.('2d')
  return ctx&&ctx!==c?ctx:null
 }
 // Reject transparent or flat provider frames. Sample once on load, never
 // during animation. An unreadable image still gets the normal draw path.
 if(stage?.complete&&stage.naturalWidth&&env.tested!==stage){
  env.tested=stage;env.blank=false;env.brightness=120
  env.planes=null;env.highlights=[]
  // The three painted planes share a file in the gift. Never sample or
  // display the packing layout itself as if it were the painting.
  const atlas=stage.naturalWidth===1200&&stage.naturalHeight===736
  if(atlas){
   try{if(typeof memoryPlanes==='function')env.planes=memoryPlanes(stage)}catch{}
   if(!env.planes?.far)env.blank=true
  }
  try{
   const sample=canvas(16,10)
   if(!env.blank&&sample?.getImageData){
    sample.drawImage(env.planes?.far||stage,0,0,16,10)
    const rgba=sample.getImageData(0,0,16,10).data
    env.blank=!visibleMemoryStage(rgba)
    const luma=i=>(rgba[i]+2*rgba[i+1]+rgba[i+2])*.25
    let sum=0
    for(let i=0;i<640;i+=4)sum+=luma(i)
    env.brightness=sum/160
    // Find small light sources or openings in the far artwork, rather
    // than placing glints at the same invented coordinates in every gift.
    const cells=[]
    for(let row=1;row<=5;row++)for(let col=1;col<15;col++){
     const i=(row*16+col)*4,level=luma(i)
     const contrast=level-(luma(i-4)+luma(i+4)+luma(i-64)+luma(i+64))*.25
     if(level<max(95,env.brightness+30)||contrast<31)continue
     const color=rgba[i]>rgba[i+2]+16?'#ffbc71':rgba[i+2]>rgba[i]+10?'#84ceff':'#fff1c2'
     cells.push({x:(col+.5)/16,y:(row+.5)/10,color,contrast})
    }
    for(const q of cells.sort((a,b)=>b.contrast-a.contrast)){
     if(!env.highlights.some(p=>abs(q.x-p.x)<.16&&abs(q.y-p.y)<.21))env.highlights.push(q)
     if(env.highlights.length===4)break
    }
   }
  }catch{}
 }
 const planes=stage&&env.tested===stage&&!env.blank&&env.planes
 // Keep the artist's composition at full logical size. Only pixels at
 // the outer edge stretch to fill a very wide camera or the few extra
 // columns revealed by parallax. No layer zooms in and out.
 const drift=still?0:sin(T*.31)
 const farX=round(2*drift)
 function paintLayers(){
  const {far,middle}=planes
  c.imageSmoothingEnabled=false
  if(L<farX)c.drawImage(far,0,0,1,360,L,0,farX-L,360)
  if(R>farX+600)c.drawImage(far,599,0,1,360,farX+600,0,R-farX-600,360)
  if(U<0)c.drawImage(far,0,0,600,1,L,U,R-L,-U)
  if(B>360)c.drawImage(far,0,359,600,1,L,360,R-L,B-360)
  c.drawImage(far,farX,0,600,360)
  if(middle){
   const x=round(4*drift)
   if(x>0)c.drawImage(middle,0,0,1,360,0,0,x,360)
   if(x<0)c.drawImage(middle,599,0,1,360,600+x,0,-x,360)
   c.drawImage(middle,x,0,600,360)
  }
  return true
 }
 c.save()
 try{
  const painted=planes?paintLayers():stage&&!env.blank&&paintStage(stage,T)
  if(!painted){
   if(!env.layer){
    const ctx=canvas(R-L,B-U)
    if(ctx?.canvas&&ctx.translate){
     ctx.translate(-L,-U);env.fixtures=paintMemoryLandscape(ctx,env);env.layer=ctx.canvas
    }
   }
   if(env.layer){c.imageSmoothingEnabled=false;c.drawImage(env.layer,L,U)}
   else env.fixtures=paintMemoryLandscape(c,env)
  }
  const px=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
  const halo=(x,y,size,col,amount)=>{
   c.save();c.globalAlpha*=amount;glow(x,y,size,col);c.restore()
  }
  // A painted set has its own geometry. Color the light across it, without
  // projecting the locally generated windows or extra fixtures onto it.
  // Scale night exposure back for an already dark commissioned image.
  if(painted){
   const tint=(a,b,d,strength=1)=>{
    const wash=c.createLinearGradient(0,0,0,360)
    wash.addColorStop(0,a);wash.addColorStop(.44,b);wash.addColorStop(1,d)
    c.save();c.globalAlpha*=strength;px(L,U,R-L,B-U,wash);c.restore()
   }
   if(night)tint('#18164ed4','#272658ae','#271e4dba',max(.09,min(.95,(env.brightness-40)/143)))
   else if(env.dawn)tint('#9772bc52','#ffc78249','#ffb47629')
   else if(env.dusk)tint('#5f32767a','#fa936550','#722d5451')
   else if(env.noon)tint('#fff3b337','#fffbd41d','#ffc06e18')
   if(weather==='fog')tint('#c6def233','#bad5e670','#a8cfe630',inside?.45:1)
   if(weather==='rain')tint('#38497850','#5e759a30','#38487941',features.rainStops?1-done:.78)
   if(weather==='snow')tint('#a9daf128','#f2fbff19','#c7e3fc30')
   if(env.highlights?.length&&(planes||stage.naturalHeight)){
    const scale=planes?1:1.02*max(view.w/stage.naturalWidth,view.h/stage.naturalHeight)
    const w=planes?600:scale*stage.naturalWidth,h=planes?360:scale*stage.naturalHeight
    const a=planes?farX:view.x-(w-view.w)*(.5+.4*sin(T*.12)),z=planes?0:view.y-(h-view.h)*.5
    for(const q of env.highlights){
     const x=a+w*q.x,y=z+h*q.y
     if(x<L||x>R||y<U||y>B)continue
     const strength=min(.31,.1+q.contrast*.001)+(still?0:.045*sin(T*1.25+q.x*13))
     halo(x,y,night?48:36,q.color,strength)
    }
   }
  }
  if(!painted&&(features.bulbs||features.flags)){
   for(let j=0;j<200;j++){
    const x=j*3,y=48+17*abs(sin(x*Math.PI/300))
    px(x,y,3,2,'#462a498c')
    if(j%9===4){
     if(features.bulbs){
      px(x,y,3,6,'#473147');px(x-1,y+4,5,6,'#ffe6a3')
      halo(x+1,y+7,14,'#ffbd66',.46+.19*sin(T*1.5+j))
     }else for(let i=0;i<6;i++)px(x-6+i,y+2*i,12-2*i,2,['#ffd589','#d75765','#5fbeba'][floor(j/9)%3])
    }
   }
  }
  // Motion follows the setting, not an arbitrary particle shower. Rain on a
  // kitchen window stays outside. A coast gets surface light and ripples.
  if(!painted&&env.water){
   const depth=({brook:8,lake:39,river:13})[scene]||41
   for(let j=0;j<45;j++){
    const q=.5+.5*sin(.93*T+j*13.34),x=L+random(j)*(R-L)+4*sin(T+j)
    const y=horizon-(scene==='river'?36:48)+depth*random(j+54)
    px(x,y,2+q*13,1+q,q>.7?'#fff2c6bb':'#e9ffff70')
   }
  }
  if(!painted&&['garden','mountain','nightSky'].includes(kind)){
   // Small clusters of leaf highlights live at the two near banks. The
   // breeze stays below the pilots' feet and clear of any path or target.
   for(let i=0;i<54;i++){
    const side=i%2?1:-1,edge=random(i+32)*126
    const x=(side>0?0:600)+side*edge,y=299+edge*.52+14*random(i+90)
    const lean=1.6*sin(T*1.78+edge*.03)+1.7*sin(T*.56+i*.11)
    px(x,y,2,6,'#17324399');px(x+lean,y-3,2,4,'#1943499a')
    px(x+lean*1.6-1,y-3,4,2,night?'#95d4b644':weather==='snow'?'#fffdf0a8':'#efe89691')
   }
  }
  if(!painted&&!night&&weather==='clear'&&!inside){
   const x=(T*6+phase)%860-130
   halo(x,165,151,'#fff4bd',.10)
  }
  if(!painted&&scene==='airport'){
   for(const [x,y] of [[213,69],[134,104],[501,104],[440,78],[432,159],[276,127]]){
    if(features.plane&&x>220&&x<500||features.kiosk&&x===501)continue
    const brightness=.44+.4*sin(3*T+x)**5
    halo(x,y,15,y===104?'#ffd398':'#ff5568',brightness)
   }
   for(let j=0;j<9;j++){
    const x=21+((j*117+40)%550),y=184
    halo(x,y,9,j%3?'#5fd4ff':'#ffbb75',.52+.32*sin(T*2+j))
   }
  }
  if(!painted&&scene==='fair'){
   for(let j=0;j<10;j++){
    const a=j*Math.PI*.2
    halo(300+52*cos(a),102+52*sin(a),10,'#ffe38f',.3+.27*sin(T*1.75+j))
   }
  }
  if(!painted&&features.music){
   const [x,y,r]=env.panes
   for(let j=0;j<21;j++){
    const level=3+round((1+sin(T*2+j*2.1))*2.5)
    px(x+32+j*(r-x-62)/21,y+76-level*5,6,3,'#f9cd6980')
   }
  }
  if(!painted&&scene==='arcade'){
   for(const a of [29,571]){
    halo(a,91,64,'#ba71d1',.21+.09*sin(T*2+a))
    px(a-23,92+round((T*.42%1)*36),46,2,'#baf1fe42')
   }
  }else if(!painted&&inside&&!features.riding&&kind!=='court'){
   if(features.flame)halo(env.roomPlan?.flip?132:468,165,72,'#ff8c31',.34+.08*sin(T*4.7)+.06*sin(T*7.2))
   for(const [x,y] of env.fixtures)halo(x,y,51,'#ffcb72',.25+.07*sin(T*1.8+x))
  }
  if(!painted&&kind==='street'&&(night||weather==='rain'||env.dusk)){
   for(const [x,z] of [[93,.83],[530,1.13]])halo(x,horizon+13-82*z,38*z,'#ffbe67',.49+.09*sin(T*1.35+x))
  }
  if(!features.squash&&!features.gym&&!(inside&&(['cinema','arcade'].includes(scene)||features.music||painted))){
   c.save()
   if(inside){
    const [x,y,r,b]=env.panes
    c.beginPath()
    if(scene==='airport'){
     c.rect(20,119,64,47);c.rect(93,119,88,47)
     c.rect(190,69,297,115)
     if(!features.kiosk)c.rect(495,85,67,79)
    }else if(features.riding){
     for(let j=floor(L/145);j<=Math.ceil(R/145);j++)c.rect(j*145+19,y,127,b-y)
    }else if(env.roomPlan){
     for(const [a,y0,z,b0] of env.roomPlan.windows){
      const top=y0+env.roomPlan.arch
      c.rect(a+2,top,z-a-4,b0-top-2)
     }
    }else c.rect(x,y,r-x,b-y)
    c.clip()
   }
   if(features.riding&&!painted)for(let j=0;j<11;j++){
    const x=R-(random(j+39)*(R-L)+T*91)%(R-L)
    px(x,100+random(j+44)*48,9,1,night?'#ffda9099':'#fff3c269')
   }
   if(inside&&scene==='aquarium'){
    for(let j=0;j<18;j++){
     const x=env.panes[0]+15+random(j)*(env.panes[2]-env.panes[0]-30)+sin(T+j)*4
     const y=env.panes[3]-(random(j+32)*104+T*(8+random(j+12)*9))%104
     px(x,y,3,3,'#dcffff69');px(x,y,1,1,'#ffffffb4')
    }
   }else if(['rain','snow','leaves','petals'].includes(weather)){
    const rain=weather==='rain',snow=weather==='snow'
    const h=inside?env.panes[3]-env.panes[1]:B-U,w=inside?env.panes[2]-env.panes[0]:R-L
    const left=inside?env.panes[0]:L,top=inside?env.panes[1]:U
    if(features.rainStops)c.globalAlpha*=min(1,(1-done)*4)
    for(let j=0;j<(inside?27:67);j++){
     const q=random(j+100),u=(random(j)+T*(rain?200+135*q:snow?18+11*q:24+12*q)/h)%1
     const x=left+w*random(j+260)+(rain?-16*u:9*sin(j+T*.83)),y=top+h*u
     if(rain){
      px(x,y,1,3+4*q,'#e5f8ff88');px(x-1,y+3+4*q,1,3+q,'#d3eaff5a')
      if(!inside&&u>.85)px(x-3,y,6,1,'#fdebd877')
     }else if(snow)px(x,y,1+2*q,1+2*q,q>.44?'#fff9eece':'#f7f8fc77')
     else {
      const k=abs(cos(j+T*1.6))
      px(x,y,1+4*k,2,weather==='petals'?'#ffc1d4':'#ffa552')
      px(x+1,y+2,1+k*2,1,weather==='petals'?'#fff2e7':'#ffe694')
     }
    }
   }else if(night){
    for(let j=0;j<24;j++){
     const u=sin(T*1.46+j*13.2)
     if(u>.4){
      const x=L+random(j)*(R-L),y=U+(127-U)*random(j+50)
      px(x-2,y,5,1,'#fff9d58b');px(x,y-2,1,5,'#ffe599bc')
     }
    }
   }
   c.restore()
  }
  if(features.rainStops&&done>.65){
   const clearing=(done-.65)/.35
   const col=night?'#8cbeff':'#ffd69c'
   halo(101+seed%386,82,253,col,clearing*(night?.13:.25))
   if(!inside){
    const lift=c.createLinearGradient(0,0,0,horizon+64)
    lift.addColorStop(0,night?'#151f5b61':'#80c8ff5c')
    lift.addColorStop(.57,night?'#637dd735':'#ffd5924a')
    lift.addColorStop(1,'#ffdcad00')
    c.save();c.globalAlpha*=clearing;px(L,U,R-L,horizon-U+64,lift);c.restore()
   }
  }
  // Keep the low-contrast shafts at the sides of the play area. A gradual
  // warm reflection follows completed actions. Tender scenes stay still.
  if(!still&&score.tone!=='tender'){
   const x=beat?.to==='left'?55:beat?.to==='right'?545:phase%2?64:536
   halo(x,horizon-80,120,'#ffca78',.09+.12*done)
  }
  if(cast?.air&&cast.air!==weather&&!['rain','snow','leaves','petals','none'].includes(cast.air)){
   const quiet=score.tone==='tender'
   if(!quiet||['dust','steam','bubbles'].includes(cast.air)){
    c.save();c.globalAlpha*=.55;airFx(cast.air,T,phase);c.restore()
   }
  }
  if(cast?.decor?.length){
   const id=v=>norm(v).replace(/^(?:(?:a|my|our|your|the|small|tiny|little|red|green|blue|yellow|white|black|brown|orange|pink)\s+|[红紅蓝藍黄黃绿綠白黑橙粉]色?的?)+/u,'').replace(/[\s-]/gu,'')
   const seen=new Set(score.objects.flatMap(q=>[q.item,q.name,q.source].map(id)))
   let slot=0
   for(const part of cast.decor){
    const name=id(part.name)
    if(!name||seen.has(name)||!confirmedMention(kit.memory||'',part.name)||typeof part.draw!=='function')continue
    seen.add(name)
    const side=slot%2?1:-1,x=300+side*254
    if(part.motion==='float')part.draw(x+11*sin(T*.71+slot),99+20*cos(T*.68+slot),39,.1*sin(T),T,side>0)
    else if(part.motion==='hang'){
     px(x,0,2,69,'#3b2747a8')
     part.draw(x+2*sin(T),85,39,.06*sin(T),T,side>0)
    }else{
     const move=part.motion==='cross',u=sin(T*.76+slot)
     part.draw(x+(move?u*21:0),318-(move?abs(sin(T*5))*3:0),43,0,T,move&&cos(T*.76+slot)<0)
    }
    if(++slot===2)break
   }
  }
 }finally{c.restore()}
}

// The player calls this after the actors and gesture, before its HUD.
// Even a malformed matte cannot cover faces or spill into the center.
// The small top band softens any overlap with the actors' feet.
export function memoryForeground(kit,t=0){
 const env=drawMemoryScenery.frames?.get(kit.p.score)
 if(!env||env.tested!==kit.stage||env.blank||!env.planes?.near)return
 const near=env.planes.near
 const dx=instant||kit.reducedMotion?0:Math.round(7*Math.sin(Math.floor(t*24)/24*.31))
 c.save()
 try{
  c.imageSmoothingEnabled=false
  const alpha=c.globalAlpha
  for(const [y,h,opacity] of [[267,11,.42],[278,82,1]]){
   c.globalAlpha=alpha*opacity
   c.drawImage(near,0,y,148,h,dx,y,148,h)
   c.drawImage(near,452,y,148,h,452+dx,y,148,h)
   if(dx>0)c.drawImage(near,0,y,1,h,0,y,dx,h)
   if(dx<0)c.drawImage(near,599,y,1,h,600+dx,y,-dx,h)
  }
 }finally{c.restore()}
}
