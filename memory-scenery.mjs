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
  transit:'station platform busstop trainhall',
  garden:'park garden forest campsite farm blossom parkway',
  coast:'beach river seaside harbor brook pier coast lake',
  mountain:'mountain snowfield',court:'court stadium',nightSky:'sky observatory'
 }
 return Object.keys(kinds).find(k=>kinds[k].split(' ').includes(scene))||'interior'
}

// Shared by the editor and the offline player. A 16 by 10 thumbnail is
// enough to identify a transparent frame or a smooth wash without details.
// Require spatial detail in the upper scene. A plain floor is intentional.
export function visibleMemoryStage(rgba){
 if(rgba?.length!==640)return false
 const delta=(i,j)=>Math.abs(rgba[i]-rgba[j])+Math.abs(rgba[i+1]-rgba[j+1])+Math.abs(rgba[i+2]-rgba[j+2])
 let solid=0,contrast=0,details=0
 for(let i=0;i<640;i+=4){
  if(rgba[i+3]>224)solid++
  if(delta(i,0)>24)contrast++
  if(i<448&&i%64>=4&&i%64<60&&rgba[i+3]>224){
   const edge=Math.abs(2*rgba[i]-rgba[i-4]-rgba[i+4])+
    Math.abs(2*rgba[i+1]-rgba[i-3]-rgba[i+5])+Math.abs(2*rgba[i+2]-rgba[i-2]-rgba[i+6])
   if(edge>17)details++
  }
 }
 return solid>=148&&contrast>=12&&details>=5
}

export function paintMemoryLandscape(g,env){
 const {sin,cos,abs,round,min,max,floor}=Math
 const {L,R,U,B,scene,kind,inside,weather,night,dusk,dawn,seed,water,horizon:h,panes:tint,features,roomPlan}=env
 const snow=weather==='snow'||scene==='snowfield',rain=weather==='rain'||weather==='fog'
 const urban=kind==='street'||kind==='transit',trees=kind==='garden'||kind==='mountain'
 const sky=night?['#211f4a','#3d4179','#697eb3','#cd9cad']:
  rain?['#5a719d','#83a4ba','#b5c5cc','#f0d8c1']:
  dusk?['#654e96','#c36d9a','#fa9b7e','#ffdc91']:
  dawn?['#8173a4','#cf9caf','#ffc497','#ffedbe']:
  snow?['#638cbb','#92bcd6','#cfe0ea','#fff1d5']:['#528dc1','#7cbfdf','#b7e4e4','#ffebbb']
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
 function light(x,y,radius,col){
  const q=g.createRadialGradient(x,y,1,x,y,radius)
  q.addColorStop(0,col+'ab');q.addColorStop(.4,col+'4a');q.addColorStop(1,col+'00')
  box(x-radius,y-radius,2*radius,2*radius,q)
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
 }
 function street(){
  floorBoards(h,rain||night?['#887080','#4f4763','#302c51']:['#d7ab90','#9f797b','#675570'])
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
  }else{
   if(!['rooftop','skyline','bridge','singapore'].includes(scene)){
    for(let i=3;i>=0;i--)for(let d of [-1,1]){
     at(i*52+d*73)
     const x=[-4,83,154,217][i],w=[94,77,67,51][i],y=28+33*i+round(17*r())
     apartment(d<0?x:600-x-w,y,w,d)
    }
    for(let x=-90;x>L-100;x-=85)apartment(x,23,88,1)
    for(let x=599;x<R;x+=85)apartment(x,23,88,-1)
    box(L,h-2,R-L,7,deep);box(L,h-2,R-L,2,'#ffc99a')
   }else fence(h)
   for(const [x,z] of [[93,.83],[530,1.13]])lamp(x,h+13,z)
  }
  if(rain||night){
   at(94)
   for(let j=0;j<126;j++){
    const x=(j%2?80:483)+r()*68,y=h+8+r()*123
    box(x-20+r()*30,y,2+r()*26,1+r()*3,pick(['#ffd88752','#fcb67e50','#9fbfee61']))
   }
  }
 }
 function seaside(){
  const a=h-54,b=h+26,sea=night?['#425782','#5b6593','#345271']:['#4287a0','#64afbc','#7cc4bf']
  wash(L,a,R-L,b-a,...sea)
  box(L,a,R-L,2,'#fffbd87a')
  at(53)
  for(let j=0;j<300;j++){
   const x=L+r()*(R-L),q=r()
   box(x,a+q*(b-a),1+r()*q*24,1+r(),pick(['#fff3c84a','#fffbe974','#3285954a','#47426d22']))
  }
  if(['pier','harbor','bridge','singapore','river'].includes(scene)){
   floorBoards(b,[night?'#725868':'#bf8d74',deep])
   fence(b);return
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
 }
 function landscape(){
  wash(L,h,R-L,B-h,leaf[3],leaf[2],leaf[1])
  for(let x=L;x<R;x+=46)bush(x,h+6,36,8+r()*4)
  if(kind!=='nightSky'&&!features.tree){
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
  for(let d of [-1,1])for(let j=0;j<6;j++){
   const x=d<0?j*26:600-j*26
   bush(x,325+j*10,46,23-j*1.4)
  }

 }
 // The rear wall is built around glazing, leaving the distant scenery
 // untouched through the openings. It is baked once per score and crop.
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
   light(a,80,night?67:39,'#ffb45c')
  }
  box(L,h-11,R-L,12,trim);box(L,h-11,R-L,3,edge)
  if(hall||style===3){
   wash(L,h,R-L,B-h,base,ground)
   for(let j=0;j<9;j++)box(L,h+j*(j+8)*2,R-L,2,shadow)
   for(let j=-8;j<=8;j++)streak(300+j*60,h,300+j*(60+.69*(B-h)),B,1,shadow)
  }else floorBoards(h,[base,ground])
  wash(L,h,R-L,30,'#34173c45','#45285500')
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
  const kitchen=kind==='kitchen',book=['library','readingroom','school'].includes(scene)
  const cinema=scene==='cinema',cafe=['cafe','teashop','diner','bakery','bakerycafe'].includes(scene)
  const style=(seed>>>10)%3
  const wall=night?'#785066':kitchen?['#68968b','#dbb276','#b78086'][style]:kind==='studio'?'#9b7787':'#d0856d'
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
   const panels=[4,3,2][style]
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
   if(scene==='arcade'){
    const u=d>0?x-69:rim+13
    for(let i=0;i<2;i++){
     const b=u-d*i*65
     box(b,67,57,117,ink);box(b+4,71,49,109,deep)
     const hue=i?'#faa1cd':'#81e2cf'
     box(b+6,74,45,14,hue);box(b+5,93,47,48,ink)
     box(b+9,97,39,40,'#3a4363')
     for(let j=0;j<4;j++)box(b+15+j*6,118-r()*12,4,5+j*3,hue)
     box(b+2,144,53,7,ink);box(b+2,144,53,2,hue)
    }
   }else if(kind==='studio'&&features.music){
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
     if(book){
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
  if(cafe){
   for(let j=0;j<16;j++){
    const w=(rim-x)/16,a=x+j*w
    box(a,y,w+1,20,j%2?wood:cream);box(a+1,y+20,w-2,3,j%2?deep:copper)
   }
  }
  box(L,32,R-L,12,deep);box(L,40,R-L,3,copper)
  for(const a of [x+18,rim-18]){
   box(a-1,44,3,27,ink)
   box(a-11,65,23,7,wood);box(a-17,71,35,6,deep)
   box(a-6,77,13,6,shine);light(a,81,42,'#ffb665')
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
 function court(){
  const indoor=features.squash,red=features.clay
  if(indoor){
   wash(L,U,R-L,h-U,'#7a909c','#c6cfbc')
   for(let x=L;x<R;x+=40)box(x,0,1,h,'#52677954')
   box(L,78,R-L,5,'#a45152');box(L,141,R-L,4,'#a45152')
   box(L,h-20,R-L,21,'#879a9c');box(L,h-20,R-L,5,'#b85453')
   for(let j=0;j<4;j++)box(43+j*149,51,70,6,'#fff1ca')
   floorBoards(h,['#f4c28f','#d9946f','#b56256'])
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
   }
  }
  const paint=indoor?'#a64b4b':'#fff2c8b0'
  for(const d of [-1,1]){
   streak(300+d*132,h+7,300+d*302,361,3,paint)
   streak(300+d*104,h+7,300+d*243,361,3,paint)
  }
  box(167,h+7,268,2,paint);box(139,h+73,324,3,paint);box(299,h+7,3,67,paint)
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
 }else if(!rain&&!night&&!snow){
  const sun=101+seed%386
  light(sun,103,123,dusk?'#ff9e57':'#ffe593')
  tuft(sun,103,19,19,'#fff7cd',1)
 }
 if(!night||rain||snow)clouds()
 if(features.yard){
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
  ridge(h-65,a,501,night?'#414579':dusk?'#a06986':'#729ab3',snow?'#ebeef6':null)
  ridge(h-44,a*.65,419,night?'#373d67':dusk?'#604b70':'#588490',snow?'#c9def0':null)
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
 if(features.riding)street()
 else if(inside)room()
 else if(water)seaside()
 else if(kind==='court')court()
 else if(urban)street()
 else landscape()
 if(weather==='fog')wash(L,U,R-L,B-U,'#b6c5d920','#d0dce06b','#cad2e42b')
 // The middle distance is deliberately quieter than the edges. The pieces
 // and their silhouettes are painted afterwards, at full contrast.
 wash(L,0,R-L,360,'#21103522','#38264413','#26183035')
 if(night)box(L,U,R-L,B-U,'#27286036')
 if(dawn||dusk)box(L,U,R-L,B-U,dawn?'#ffb07518':'#ed745124')
}

export function drawMemoryScenery(kit,t,progress=0,beat=null){
 const {round,floor,min,max,sin,cos,abs}=Math
 const {p,stage,cast}=kit,{score,scene,illustration:art={}}=p
 const kind=score.backdrop,still=instant||kit.reducedMotion
 const T=still?0:floor(t*24)/24
 const done=max(0,min(1,progress)),norm=s=>String(s||'').toLowerCase().normalize('NFKC')
 const L=floor(min(0,view.x)),R=Math.ceil(max(600,view.x+view.w))
 const U=floor(min(0,view.y)),B=Math.ceil(max(360,view.y+view.h))
 const cache=drawMemoryScenery.frames??=new WeakMap()
 const key=[L,R,U,B,kind,scene,art.light,art.sky,kit.arrangement].join('/')
 let env=cache.get(score)
 if(env?.key!==key){
  const memory=norm(kit.memory)
  const has=pattern=>Array.from(memory.matchAll(pattern)).some(([phrase])=>confirmedMention(memory,phrase))
  const held=rx=>score.objects.some(o=>rx.test(o.source))
  const domestic=kind==='interior'&&['home','bedroom','homefire','ballroom'].includes(scene)
  const features={
   tree:held(/\b(?:(?:oak |apple |pine )?trees?|oaks?|pines?)\b|树|樹/iu),
   hall:domestic&&has(/\b(?:hallway|corridor|hospital|airport|terminal|waiting room|lobby)\b|走廊|医院|醫院|机场|機場|候诊|候診/gu),
   stairs:domestic&&has(/\b(?:stairs|staircase|stairwell|stairway)\b|楼梯|樓梯/gu)&&!held(/\bstairs?\b|楼梯|樓梯/iu),
   squash:kind==='court'&&has(/\b(?:squash|racquetball)\b|壁球/gu),
   clay:kind==='court'&&has(/\b(?:red )?clay\b|红土|紅土/gu),
   music:kind==='studio'&&has(/\b(?:rehearsal|music|recording|soundcheck|piano|guitar|violin|clarinet|cello|trumpet|recital|song|sang|duet)\b|音乐|音樂|钢琴|鋼琴|吉他|排练|二重奏/gu)&&
    !held(/\b(?:speakers?|amps?)\b|音箱|扬声器/iu),
   yard:kind==='garden'&&has(/\b(?:our yard|back\s?yard|back garden|rear garden|patio|jardín trasero|arrière-cour)\b|后院|後院|自家院子/gu),
   riding:kind==='transit'&&has(/\b(?:inside|aboard|on|in|rode|riding|took) (?:the |a |our )?(?:(?:last|morning|evening|night|first|local|express|[a-z]+-bound) )?(?:train|bus|tram|subway|metro|carriage)(?! (?:station|terminal|platform|stop|tracks?))\b|\b(?:en el|dans le) (?:train|bus|tren|metro|métro)\b|(?:火车|火車|地铁|地鐵|列车|列車|公交车|公車|巴士|动车|高铁|高鐵)(?:上|里|裡|内|內)|车厢|車廂/gu),
   rainStops:art.sky==='rain'&&has(/\b(?:the )?rain (?:finally )?(?:stopped|ended|let up|cleared)\b|雨(?:终于|終於)?停(?:了|下)?/gu),
   bulbs:has(/\b(?:fairy lights|strings? of lights|festoon lights|string lights)\b|彩灯|彩燈|灯串|燈串/gu)&&!held(/\blights?\b|灯|燈/iu),
   flags:has(/\b(?:bunting|paper flags|pennants)\b|彩旗|三角旗/gu)&&!held(/\b(?:bunting|flags?|pennants?)\b|旗/iu)
  }
  // The same object can play a very different role on a later stop. Include
  // its first action in the run of colors, light and architectural details.
  const seed=Array.from((p.place||'')+' '+score.objects.map(a=>a.source).join('/')+' '+(score.beats?.[0]?.source||'')).reduce(
   (n,v)=>(Math.imul(n,31)+v.codePointAt(0))>>>0,kit.arrangement||0)
  const weather=art.sky||'clear',night=art.light==='night'||kind==='nightSky'||weather==='stars'
  const water=kind==='coast',inside=['interior','kitchen','studio'].includes(kind)||features.riding
  const edge=122+seed%45
  const panes=features.riding?[L,61,R,154]:[edge,58,600-edge,169]
  if(kind==='kitchen'){
   const style=(seed>>>10)%3
   if(style===1)panes.splice(0,4,105,51,424,175)
   if(style===2)panes.splice(0,4,187,61,491,159)
  }
  // The glass rectangles are also the bounds for drifting snow or rain.
  // Off-center rooms have a broad solid wall beside the light source.
  let roomPlan=null
  if(domestic){
   const style=features.hall?3:features.stairs?1:scene==='ballroom'?0:seed%7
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
   const lamps=features.stairs?[flip?418:182]:style===1?[flip?101:499]:style===4?[flip?69:531]:
    style===6?[92,508]:style===0?[38,562]:style===3?[102,498]:[109,491]
   roomPlan={style,windows,lamps,arch,flip,view:(seed>>>16)%3}
  }
  const horizon=inside?205:water?186:kind==='court'?184:197
  env={key,L,R,U,B,scene,kind,weather,night,dusk:art.light==='dusk',dawn:art.light==='dawn',
   seed,water,inside,panes,horizon,features,roomPlan}
  cache.set(score,env)
 }
 const {inside,horizon,weather,features,night,seed}=env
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
  env.tested=stage;env.blank=false
  try{
   const sample=canvas(16,10)
   if(sample?.getImageData){
    sample.drawImage(stage,0,0,16,10)
    env.blank=!visibleMemoryStage(sample.getImageData(0,0,16,10).data)
   }
  }catch{}
 }
 c.save()
 try{
  const painted=stage&&!env.blank&&paintStage(stage,T)
  if(!painted){
   if(!env.layer){
    const ctx=canvas(R-L,B-U)
    if(ctx?.canvas&&ctx.translate){
     ctx.translate(-L,-U);paintMemoryLandscape(ctx,env);env.layer=ctx.canvas
    }
   }
   if(env.layer){c.imageSmoothingEnabled=false;c.drawImage(env.layer,L,U)}
   else paintMemoryLandscape(c,env)
  }
  const px=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
  const halo=(x,y,size,col,amount)=>{
   c.save();c.globalAlpha*=amount;glow(x,y,size,col);c.restore()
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
   for(let j=0;j<45;j++){
    const q=.5+.5*sin(.93*T+j*13.34),x=L+random(j)*(R-L)+4*sin(T+j)
    const y=horizon-48+41*random(j+54)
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
  if(!painted&&inside&&!features.riding){
   for(const x of env.roomPlan?.lamps||[env.panes[0]+18,env.panes[2]-18])halo(x,80,51,'#ffcb72',.25+.07*sin(T*1.8+x))
  }
  if(!painted&&kind==='street'&&(night||weather==='rain'||env.dusk)){
   for(const [x,z] of [[93,.83],[530,1.13]])halo(x,horizon+13-82*z,38*z,'#ffbe67',.49+.09*sin(T*1.35+x))
  }
  if(!features.squash&&!(inside&&scene==='cinema')){
   c.save()
   if(inside){
    const [x,y,r,b]=env.panes
    c.beginPath()
    if(features.riding){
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
  if(features.rainStops&&done>.75)halo(300,82,253,'#ffd69c',(done-.75)*.86)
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
