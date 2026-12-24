export function gameScenes(){
// Inside lantern(), so the same plan also plays without a network connection.
function directScene(p){
 if(p?.scene==='original'&&Number.isInteger(p.id))return venues[p.id]
 const a={station:10,platform:10,kitchen:8,arcade:11,park:5,beach:39,city:38,cafe:20,court:6,
  library:12,home:15,garden:13,cinema:55,mountain:19,school:18,sky:37,river:32,market:25,studio:21}
 if(p&&Object.hasOwn(a,p.scene))return a[p.scene]
}
// Cache only approved artwork, never a story, name or other form content.
// The map, receipt and finale use the same sprite as the playable stop.
const sceneStamps=new Map()
 const colors16=['','#361c36','#fff4d6','#dd374f','#f88899','#e6944a','#ffdb66','#64cce3','#244365','#6ce5ba','#24725c','#71392c','#d0996a','#a483ce','#fffdf8','#ed7039']
function drawMemento(grid){
 const rows=[]
 for(let j=0;j<12;j++){
  let x=0
  while(x<12){
   const k=grid[j][x],i=x++
   while(grid[j][x]===k)x++
   if(k!=='.'&&k!=='0')rows.push([i-6,j-6,x-i,colors16[parseInt(k,16)]])
  }
 }
 return function(x,y,size,angle=0){
  at(round(x),round(y),size/12,()=>{
   for(const [i,j,w,ink] of rows)rect(i,j,w+.026,1.026,ink)
  },angle)
 }
}
function paintSceneInk(ctx,key,x,y,size){
 const stamp=sceneStamps.get(key)
 if(!stamp)return false
 const previous=c
 c=ctx
 try{if(size>0)stamp.prop(x,y,size);return true}
 finally{c=previous}
}
function makeSceneInk(item,color,biscuit){
 const colors={green:'qgG',red:'hrR',blue:'sjB',pink:'upP',yellow:'yzo',brown:'edc',purple:'nfF',white:'win',orange:'yod'}
 const icons={frog:['🐸','qgG'],cookie:['🍪','edc'],fries:['','yzo'],ball:['🏀','yod'],star:['⭐','yzo'],bear:['🧸','edc'],flower:['🌷','hrR'],ring:['','yzo'],heart:['♥','hrR'],cup:['☕','wiu'],book:['','sjB'],cat:['🐈','edc'],dog:['🐶','ied'],icecream:['🍨','upP'],strawberry:['🍓','hrR'],ticket:['🎟','hrR'],gift:['🎁','tmM'],
  key:['🔑','yzo'],camera:['📷','jBC'],letter:['✉','hrR'],umbrella:['☂','hrR'],scarf:['🧣','hrR'],
  cake:['🎂','prR'],pizza:['🍕','yzo'],boba:['🧋','ied'],shell:['','upP'],phone:['','sjB'],shoes:['','qgG'],
  chocolate:['','edc'],glasses:['','nfF'],watch:['','yzo'],
  donut:['','edc'],sandwich:['','edc'],burger:['','edc'],popcorn:['','edc'],candy:['','edc'],macaron:['','edc'],croissant:['','edc'],noodles:['','edc'],coffee:['','edc'],bottle:['','edc'],paperplane:['','edc'],bike:['','edc'],lantern:['','edc'],suitcase:['','edc'],backpack:['','edc'],guitar:['','edc'],headphones:['','edc'],controller:['','edc'],racket:['','edc'],kite:['','edc'],leaf:['','edc'],cactus:['','edc'],blanket:['','edc'],balloon:['','edc'],
  pancake:['','edc'],bread:['','edc'],waffle:['','edc'],lemonade:['','yzo'],smoothie:['','edc'],chicken:['','edc'],steak:['','edc'],corn:['','edc'],hotdog:['','edc'],shrimp:['','edc'],skewer:['','edc']}
 if(!Object.hasOwn(icons,item)||!Object.hasOwn(colors,color))return
 if(icons[item][0]&&!charmDesign(icons[item][0]))return
 const [symbol,src]=icons[item],dst=colors[color],base='#381b39',milk='#fff6dc',sun='#ffd064',ruby='#e74e65',pool='#43cfc7',plum='#713556'
 // Re-ink just the material, preserving eyes, outlines and highlights.
 function animal(x,y,s,kind,tints='edc',angle=0){
  const cat=kind==='cat',frog=kind==='frog',hi=charmInks[tints[0]],mid=charmInks[tints[1]],lo=charmInks[tints[2]]
  paperCuts('toy/'+kind+tints,x,y,s/64,74,74,37,37,(b,o,l,f)=>{
   const cheek=(x,y,r,q,k)=>{o(x,y,r+2,q+2,base);o(x,y,r,q,k)}
   if(frog){
    cheek(0,13,19,16,lo);o(0,14,15,13,milk)
    for(let d of [-1,1]){cheek(d*16,24,8,5,mid);o(d*16,22,5,1,hi)}
   }
   if(cat)for(const a of [-1,1]){
    f(base,27*a,1,26*a,-29,6*a,-16);f(mid,24*a,-1,24*a,-25,8*a,-13)
    f('#ff9289',21*a,-7,21*a,-20,12*a,-12)
   }
   const v=frog?-8:1
   cheek(0,v,25,20,lo);o(-1,v-3,24,17,mid);o(-4,v-12,13,5,hi)
   if(!frog){o(0,v+9,16,10,milk);o(0,v+5,12,7,milk)}
   for(let a of [-1,1]){
    if(frog){
     cheek(14*a,-21,9,9,mid);o(14*a,-19,9,10,mid);o(14*a,-21,7,7,milk)
    }else if(!cat){
     cheek(23*a,-9,7,13,lo);cheek(27*a,1,7,12,lo);o(25*a,-6,6,9,lo)
     o(25*a,-13,3,4,mid)
    }else{
     l(base,1,17*a,6,29*a,4);l(base,1,17*a,8,28*a,10)
    }
    const ex=(frog?14:10)*a,ey=frog?-21:-3
    o(ex,ey,3,4,base);b(ex-1,ey-3,2,2,'#fff')
    o(15*a,v+4,4,2,'#ff9992')
    if(frog){cheek(9*a,14,5,5,mid);b(9*a-2,14,1,3,lo)}
    else l(base,2,0,6,3*a,9,6*a,7)
   }
   if(frog)l(base,2,-6,-4,-3,-1,3,-1,6,-4)
   else{
    o(0,3,4,3,base);b(-1,1,3,1,'#efab92');o(0,11,3,4,ruby)
    b(-10,21,21,5,ruby);cheek(0,25,4,4,sun);b(-2,23,3,2,milk)
   }
  },angle)
 }
 function prop(x,y,s,angle=0){
  if(['dog','cat','frog'].includes(item))return animal(x,y,s,item,dst,angle)
  const art=symbol&&charmDesign(biscuit?'♥':symbol),ink=k=>charmInks[dst[src.indexOf(k)]||k]||base
  paperCuts('object/'+item+color+biscuit,x,y,s/64,74,74,37,37,(b,o,l,f)=>{
   if(!symbol){
    const hi=ink(src[0]),mid=ink(src[1]),lo=ink(src[2])
    if(item==='fries'){
     for(let j=-2;j<3;j++){
      let u=j*9,h=-28+(j===0?0:abs(j)*5)
      b(u-6,h-3,13,48,base);b(u-4,h,9,44,lo);b(u-4,h,7,40,mid);b(u-4,h,3,29,hi);b(u-4,h,7,3,milk)
     }
     f(base,-29,-9,0,-3,29,-9,23,29,-23,29);f(ruby,-25,-5,0,0,25,-5,20,26,-20,26)
     b(-19,21,39,5,'#ac2440');o(0,11,8,8,milk);b(-4,10,9,2,ruby);b(0,6,2,10,ruby)
    }else if(item==='ring'){
     for(let j=0;j<42;j++){const a=j*.15;for(const [r,k] of [[6,base],[4,mid],[2,hi]])o(round(20*cos(a)),round(8+20*sin(a)),r,r,k)}
     f(base,-18,-21,-10,-31,10,-31,18,-21,0,-4)
     f('#7ae7ff',-13,-21,-8,-28,8,-28,13,-21,0,-9);b(-10,-24,13,3,milk);b(-5,-28,3,10,milk)
    }else if(item==='shell'){
     for(let j=-3;j<=3;j++){
      const u=7*j,v=-20+j*j*2
      l(base,21,0,19,u,v)
      l(lo,16,0,19,u,v)
      l(mid,12,0,19,u,v)
      l(hi,5,j,14,u-1,v-4)
     }
     o(0,20,13,9,base);o(0,20,10,6,lo);o(0,18,8,4,hi)
    }else if(item==='phone'){
     b(-19,-32,38,64,base);b(-16,-29,32,58,lo);b(-16,-29,30,56,mid)
     b(-14,-22,28,42,base);b(-12,-20,24,37,hi);b(-5,-27,10,2,base)
     b(-3,21,6,4,milk);l(milk,3,-10,-11,-5,-16)
     f(ruby,-9,-4,-5,-8,0,-4,5,-8,9,-4,9,-1,0,8,-9,-1)
    }else if(item==='glasses'){
     b(-30,-12,60,7,base);b(-15,-6,30,6,base);b(-11,-5,22,3,mid)
     for(let j of [-15,15]){
      o(j,0,15,15,base);o(j,0,13,13,mid);o(j,0,10,10,lo);o(j,0,9,9,'#96e6ff')
      l(milk,3,j-6,1,j,-5);l(milk,2,j-4,6,j+4,-2)
     }
    }else if(item==='chocolate'){
     b(-23,-30,46,60,base);b(-20,-27,40,53,'#733230')
     for(let y=-25;y<=0;y+=13)for(let x=-18;x<=8;x+=13){
      b(x,y,11,11,'#a85438');b(x,y,10,2,'#ed9654');b(x,y,2,8,'#da7749')
     }
     f(base,-23,-4,0,3,23,-8,23,30,-23,30)
     f(milk,-20,-1,0,6,20,-4,20,26,-20,26)
     b(-20,7,40,20,lo);b(-20,7,40,16,mid);b(-18,9,31,2,hi)
     l(milk,4,-5,15,0,19,5,14)
    }else if(item==='watch'){
     b(-12,-32,24,64,base);b(-9,-30,18,60,mid);b(-8,-29,3,58,hi)
     b(20,-3,6,9,base);o(0,0,23,23,base);o(0,0,20,20,lo);o(-1,-1,19,19,mid);o(0,0,16,16,milk)
     for(let j=0;j<12;j++)o(13*cos(j*PI/6),13*sin(j*PI/6),1,1,lo)
     l(base,3,-7,-6,0,0,8,-9);o(0,0,2,2,ruby)
    }else if(item==='shoes'){
     for(let v of [-20,4]){
      f(base,-29,v,-10,v,3,v+7,21,v+8,30,v+15,30,v+21,-29,v+21)
      f(lo,-26,v+3,-11,v+3,3,v+10,21,v+11,26,v+16,-26,v+16)
      b(-26,v+16,53,3,milk);b(-26,v+4,12,10,mid);b(-24,v+5,3,6,hi)
      for(let j=0;j<3;j++)l(milk,2,6*j-9,v+2*j+4,6*j-12,v+2*j+9)
     }
    }else if(item==='book'){
     b(-24,-30,49,60,base);b(-21,-27,43,54,lo);b(-18,16,40,9,milk);b(-15,19,36,2,'#dbad89')
     b(-20,-26,41,40,mid);b(-16,-26,3,40,hi);b(-9,-18,25,12,hi);b(-5,-13,16,2,base);b(9,13,6,18,ruby)
    }else{
     // Small enamel keepsakes. Tint the material, keep the trim and markings.
     const {e:wheat,d:toast,c:crust,b:cocoa,q:lime,g:grass,G:fern,t:mint,n:mist}=charmInks
     const rim=(x,y,r,h,k,t=3)=>{o(x,y,r+t,h+t,base);o(x,y,r,h,k)}
     const pipe=(k,n,...p)=>{l(base,n+5,...p);l(k,n,...p)}
     const patch=(x,y,w,h,r,k)=>{
      b(x+r,y,w-2*r,h,k);b(x,y+r,w,h-2*r,k)
      for(const u of [x+r,x+w-r-1])for(const v of [y+r,y+h-r-1])o(u,v,r,r,k)
     }
     const badge=(x,y,w,h,k)=>{patch(x-3,y-3,w+6,h+6,6,base);patch(x,y,w,h,4,k)}
     const glint=(x,y)=>{b(x-3,y-1,7,3,milk);b(x-1,y-3,3,7,milk)}
     if(item==='chicken'){
      // Lacquered drumstick with a toasted seam, grill marks and a forked bone.
      pipe('#fff2c5',10,0,0,22,-22)
      rim(18,-25,6,6,'#fff5d0');rim(26,-18,6,6,'#fff5d0')
      l('#fff5d0',8,17,-20,24,-17,19,-25)
      l('#daa574',3,9,-6,22,-17)
      f(base,-25,-7,-9,-15,5,-15,16,-7,13,8,3,23,-11,31,-24,24,-32,14,-31,2)
      rim(-12,11,18,17,'#913634',2)
      rim(1,-2,13,13,'#ac4231',2)
      f('#b34b27',-26,-4,-8,-11,4,-13,12,-7,10,7,-3,22,-16,26,-28,16)
      o(-13,7,15,15,'#e4772f');o(-2,-1,12,10,'#e4772f')
      o(-15,4,11,11,'#f69033');o(-4,-4,8,6,'#ffad40')
      l('#ffe48a',3,-24,6,-22,0,-17,-4,-11,-5);b(-6,-8,5,3,'#fff2cb')
      for(let j=0;j<3;j++){
       const x=-19+7*j,y=6-5*j
       l('#a33e28',4,x,y,x+4,y+7,x+11,y+11)
       l('#742b2b',2,x+1,y,x+6,y+6,x+11,y+9)
      }
      b(-26,11,4,3,'#ffb344');b(-19,18,3,4,'#ffb344')
      b(-1,8,3,2,'#ffd585');b(-11,-2,4,2,'#ffeba4')
     }else if(item==='steak'){
      rim(-7,6,23,19,'#973c43')
      rim(13,-4,17,17,'#993943')
      f('#a44243',-24,-5,5,-19,17,-13,21,9,3,20,-14,18)
      o(-8,2,22,16,'#ffe6b5');o(12,-8,17,13,'#ffe6b5')
      o(-8,1,19,14,'#d85947');o(12,-8,14,10,'#d85947')
      for(let j=0;j<3;j++)l('#8f3941',3,-21+j*8,-3-j*3,-8+j*8,10-j*3)
      l('#ffb899',2,-21,-4,-18,-8,-12,-10)
      o(18,-10,5,5,'#fff4cf');o(18,-10,2,2,'#ac4d44')
     }else if(item==='corn'){
      pipe('#e28f22',24,-11,13,17,-17);l('#ffd453',20,-11,13,17,-17)
      for(let j=0;j<7;j++)for(let k=0;k<3;k++){
       const x=-18+5*j+5*k,y=9-5*j+5*k
       o(x,y,3,3,k===2?'#e87a27':'#ffbb25');b(x-2,y-2,3,3,k===2?'#ffd45a':'#fff599')
      }
      f(base,-20,24,-31,-8,-19,-1,-11,16,11,17,-5,28,-21,30)
      f(grass,-20,22,-28,-2,-21,1,-14,18,5,20,-9,26,-19,26)
      l(lime,3,-20,20,-24,4);l(fern,2,-20,23,-9,20,1,21)
     }else if(item==='hotdog'){
      pipe('#cc7131',26,-16,14,15,-12);l('#ffe09c',23,-16,10,13,-14)
      pipe('#cf3e28',12,-24,17,21,-20);l('#ff7a32',3,-24,14,20,-22)
      pipe('#e59843',11,-12,22,23,-8);l('#ffce77',7,-13,20,22,-9)
      l('#ffe75f',4,-19,11,-9,12,-12,2,-2,3,-1,-6,8,-5,6,-14,16,-14)
     }else if(item==='shrimp'){
      f(base,9,12,27,9,22,20,28,27,5,24,-4,17)
      f('#f35446',6,16,22,12,18,20,22,24,7,21)
      for(let j=0;j<6;j++){
       const a=.9+j*.7,x=round(16*cos(a)),y=round(15*sin(a))
       rim(x,y,6+j,6+j,'#ea5840')
       o(x-1,y-3,5+j,3+j,j%2?'#ffa476':'#ffd1a1')
      }
      o(3,-17,3,3,base);b(2,-19,2,2,milk)
      l('#db493a',2,11,-13,27,-9,30,-18)
     }else if(item==='skewer'){
      pipe('#ffce7f',5,-25,28,25,-28)
      for(let j=0;j<5;j++){
       const x=-17+j*9,y=-x,w=j%2?7:10
       badge(x-w,y-w,w*2,w*2,j%2?grass:'#db6139')
       b(x-w+2,y-w+2,w,3,j%2?lime:'#ffb46b')
       if(!(j%2))for(const a of [-4,3])l('#93393a',3,x+a-2,y-4,x+a+1,y+4)
      }
     }else if(item==='donut'){
      rim(0,0,28,27,crust);o(0,-2,28,25,toast);o(-1,-5,26,22,wheat)
      for(let j=0;j<10;j++){
       const u=round(20*cos(j*PI/5)),v=round(16*sin(j*PI/5))-4
       o(u,v+2,6,8,lo);o(u,v-1,6,6,mid)
      }
      o(0,-5,23,19,mid);l(hi,5,-20,-11,-14,-18,-8,-20)
      o(0,-3,11,10,lo);rim(0,-5,8,7,crust,2);o(0,-2,8,5,wheat)
      o(0,-3,6,5,base);o(0,-2,5,3,null)
      for(const [u,v,k] of [[-15,-6,sun],[-12,9,milk],[5,11,pool],[15,2,ruby],[14,-17,milk],[1,-19,ruby],[-19,3,pool],[20,-8,sun]])l(k,3,u,v,u+3,v+(u*v<0?-3:3))
      glint(-15,-17)
     }else if(item==='sandwich'){
      f(base,-32,4,0,-28,32,3,32,24,27,28,-28,28,-32,23)
      b(-29,12,59,12,crust);b(-29,14,59,7,wheat)
      f(base,-32,9,32,9,32,16,18,16,9,22,-2,16,-32,16)
      f(sun,-29,9,29,9,29,13,17,13,9,18,-3,13,-29,13)
      b(-29,5,59,8,ruby)
      for(let j=-2;j<=2;j++){o(j*12,5,7,5,fern);o(j*12-1,4,5,4,lime)}
      f(base,-32,6,-32,0,-3,-29,4,-29,32,0,32,6)
      f(toast,-29,3,0,-27,29,3);f(milk,-24,0,0,-23,24,0)
      for(const [u,v] of [[-9,-6],[2,-16],[10,-5]])o(u,v,2,1,wheat)
      f(mid,-4,-3,0,-8,4,-3,0,1)
      if(color!=='brown'&&color!=='yellow')b(-28,10,57,3,mid)
     }else if(item==='burger'){
      badge(-26,8,53,17,crust);patch(-26,10,51,11,5,toast);b(-21,16,29,3,wheat)
      badge(-29,2,59,12,cocoa);l(crust,3,-23,8,-15,8,-9,10)
      f(base,-32,-3,32,-3,32,5,21,5,11,14,0,5,-32,5)
      f(sun,-29,-1,29,-1,29,2,20,2,11,10,-1,2,-29,2)
      b(-27,-6,55,7,color==='brown'||color==='orange'||color==='yellow'?ruby:mid)
      for(let j=-2;j<=2;j++){o(j*12,-6,7,5,fern);o(j*12-1,-7,5,4,lime)}
      f(base,-31,-6,-31,-12,-26,-21,-13,-27,13,-27,26,-21,31,-12,31,-6)
      f(crust,-28,-9,-28,-12,-24,-19,-12,-24,12,-24,24,-19,28,-12,28,-9)
      f(color==='brown'||color==='orange'||color==='yellow'?mid:toast,-27,-12,-23,-19,-12,-24,12,-24,22,-19,25,-12)
      l(wheat,3,-22,-16,-14,-21,-5,-22)
      for(const [u,v] of [[-13,-16],[-4,-19],[5,-15],[12,-20],[18,-16]])o(u,v,2,1,milk)
     }else if(item==='popcorn'){
      for(const [u,v] of [[-13,-19],[4,-22],[18,-16],[-22,-10],[-5,-10],[12,-7]]){
       rim(u,v,9,8,toast);o(u-1,v-2,8,7,sun)
       for(const d of [-1,1])o(u+d*4,v-3,4,4,milk)
       o(u,v-5,4,4,milk);o(u-2,v+1,4,3,milk)
      }
      f(base,-31,-9,31,-9,23,30,-23,30)
      f(lo,-27,-6,27,-6,20,27,-20,27);f(mid,-27,-6,23,-6,16,24,-21,24)
      for(let j=-1;j<=1;j++)f(milk,16*j-4,-6,16*j+4,-6,12*j+3,27,12*j-3,27)
      b(-29,-6,59,4,hi);rim(0,10,10,9,lo,2);o(0,9,10,8,mid)
      f(sun,0,2,2,7,8,7,4,11,5,16,0,13,-5,16,-4,11,-8,7,-2,7)
     }else if(item==='candy'){
      for(const d of [-1,1]){
       f(base,12*d,-7,32*d,-17,30*d,-4,34*d,3,31*d,16,12*d,7)
       f(lo,14*d,-4,28*d,-12,27*d,-3,31*d,4,29*d,12,14*d,5)
       f(hi,14*d,-4,28*d,-12,27*d,-4);f(mid,14*d,0,27*d,-2,31*d,4,28*d,8)
      }
      rim(0,0,17,17,lo);o(-1,-2,16,15,mid)
      for(const j of [-1,1])l(milk,4,j*6,-14*j,j*11,-6*j,j*9,3*j,j*3,8*j,-j*5,7*j,-j*6,2*j)
      o(0,-1,4,4,hi);glint(-9,-9)
     }else if(item==='macaron'){
      rim(0,7,27,13,lo);o(-1,7,26,10,mid)
      badge(-26,-4,53,12,wheat);patch(-25,-4,49,9,3,milk)
      rim(0,-11,27,13,lo);o(-1,-12,25,12,mid);o(-7,-16,13,4,hi)
      b(-28,-8,57,8,base);patch(-26,0,53,7,3,milk)
      for(const v of [-7,10])for(let j=-3;j<=3;j++){
       o(j*8,v,4,3,lo);o(j*8-1,v-1,3,2,mid);b(j*8-2,v-2,2,1,hi)
      }
      l(milk,3,-18,-15,-12,-18,-6,-18)
     }else if(item==='croissant'){
      for(const d of [-1,1]){
       f(base,14*d,-6,30*d,-4,33*d,11,25*d,24,20*d,23,18*d,9,12*d,8)
       f(toast,16*d,-5,27*d,-1,30*d,10,23*d,21,21*d,7,15*d,5)
       l(wheat,3,d*27,6,d*25,14)
       f(base,6*d,-20,19*d,-18,30*d,-8,30*d,0,13*d,11,7*d,10)
       f(crust,8*d,-17,18*d,-15,27*d,-7,27*d,-2,13*d,8,9*d,7)
       f(toast,8*d,-15,17*d,-13,25*d,-6,25*d,-3,14*d,4,9*d,5)
       l(wheat,4,16*d,-11,21*d,-7)
      }
      f(base,-17,-18,-9,-24,9,-24,17,-18,9,8,-9,8)
      f(crust,-14,-17,-8,-21,8,-21,14,-17,7,5,-7,5)
      f(color==='yellow'?mid:toast,-13,-17,-8,-21,8,-21,11,-17,5,2,-7,2)
      if(color!=='yellow'&&color!=='brown'&&color!=='orange')for(const d of [-1,1])l(mid,4,d*10,-15,d*6,-6,d*5,2)
      l(wheat,5,-8,-13,-5,-17,5,-17);l(milk,3,-7,-15,-3,-17)
     }else if(item==='noodles'){
      badge(-13,20,27,8,lo);rim(0,0,27,23,lo)
      o(-2,-1,25,21,mid);b(-31,-28,63,26,null)
      for(const d of [0,8])pipe(toast,3,-6+d,-2,18+d,-30)
      for(let j=-2;j<3;j++){o(j*10,-5,9,9,base);o(j*10,-5,7,7,sun);o(j*10,-5,5,5,crust);o(j*10,-5,3,3,sun)}
      rim(-14,-12,10,10,milk);o(-14,-11,6,6,sun);o(-15,-13,4,3,wheat)
      for(const u of [4,14,21])o(u,-10+u%3,3,3,fern)
      badge(-29,-3,59,6,hi);b(-25,-3,39,2,milk)
      l(hi,3,-22,8,-17,14,-12,16)
      l(milk,3,-6,10,0,15,6,10)
     }else if(item==='coffee'){
      f(base,-23,-20,23,-20,17,31,-17,31)
      f(wheat,-20,-17,20,-17,14,28,-14,28);f(milk,-20,-17,15,-17,10,25,-14,25)
      f(base,-23,-10,23,-10,19,17,-19,17)
      f(lo,-20,-7,20,-7,16,14,-16,14);f(mid,-20,-7,15,-7,12,14,-16,14)
      l(hi,3,-16,-4,-14,8)
      badge(-20,-28,41,9,cocoa);b(-17,-27,24,3,toast)
      badge(-24,-22,49,6,cocoa);b(-22,-22,34,3,crust)
      o(0,3,10,9,milk);o(0,3,6,7,cocoa);l(wheat,2,1,-3,-1,1,1,5,-1,9)
     }else if(item==='bottle'){
      badge(-9,-23,19,15,mint)
      badge(-11,-30,23,8,lo);b(-8,-30,16,5,mid)
      for(let u=-6;u<8;u+=6)b(u,-29,2,6,hi)
      badge(-16,-12,33,41,lo)
      f(base,-19,-6,-11,-19,11,-19,19,-6)
      f('#aeeef4',-16,-5,-9,-17,9,-17,16,-5)
      patch(-15,-10,27,37,6,'#8bdbea');l(milk,3,-11,22,-11,-9,-7,-14)
      b(-16,17,32,3,pool);b(-16,-5,33,21,base);b(-16,-3,33,17,mid);b(11,-3,6,17,lo);b(-13,-3,4,17,hi)
      f(milk,0,-2,6,7,4,11,-4,11,-6,7);b(-3,6,2,3,pool)
     }else if(item==='paperplane'){
      f(base,-35,-5,34,-25,11,26,-4,16,-19,25,-18,6)
      f(lo,-15,4,24,-18,-15,19)
      f(mid,-28,-4,25,-20,-17,3);f(hi,-28,-4,19,-17,-21,-2)
      f(base,-13,9,31,-24,7,19);f(mid,-8,9,28,-19,10,21)
      f(hi,-8,9,24,-15,0,10);l(milk,2,-17,-5,-5,-9)
     }else if(item==='bike'){
      for(const d of [-19,19]){
       rim(d,9,12,12,mist,4);o(d,9,10,10,null)
       for(const [u,v] of [[0,10],[9,5],[9,-5]])l(mist,1,d-u,9-v,d+u,9+v)
       rim(d,9,2,2,sun,2)
      }
      const frame=[-19,9,-7,-9,11,-9,-2,9,-19,9]
      pipe(mid,4,...frame);pipe(mid,4,-2,9,-10,-17);pipe(mid,4,19,9,8,-20,15,-20)
      l(mid,4,...frame);l(hi,2,-7,-10,11,-10);l(hi,2,10,-13,16,3)
      pipe(cocoa,3,-16,-18,-5,-18);pipe(lo,2,12,-20,18,-20)
      rim(-2,9,4,4,milk,2);l(base,3,-2,9,2,15,6,15)
     }else if(item==='lantern'){
      pipe(lo,2,-9,-20,-7,-28,0,-32,7,-28,9,-20)
      l(base,6,0,16,0,31);l(sun,3,0,16,0,30)
      rim(0,25,4,4,ruby,2);b(-4,28,9,6,base);b(-2,28,5,5,ruby)
      badge(-11,-23,23,40,cocoa);b(-9,-22,19,2,sun);b(-9,14,19,2,sun)
      rim(0,-4,24,20,lo);o(-1,-5,21,19,mid);o(-5,-6,14,17,hi)
      for(const j of [-2,-1,0,1,2]){
       const t=j*7-5,w=22-j*j*2
       l(lo,2,-w,t,0,t+3,w,t);l(hi,2,-w+3,t-2,-9,t,1,t+1)
      }
      rim(0,-3,9,10,sun,2);o(-1,-4,8,9,milk)
      f(ruby,0,-11,2,-5,7,-3,2,-1,0,5,-2,-1,-7,-3,-2,-5)
     }else if(item==='suitcase'){
      for(const d of [-18,18])rim(d,24,3,4,lo)
      badge(-10,-26,21,14,cocoa);b(-6,-21,13,10,null)
      badge(-27,-14,55,36,lo);patch(-27,-14,51,32,4,mid)
      l(hi,3,-24,7,-24,-9,12,-9)
      for(const d of [-16,16]){
       b(d-4,-15,9,38,base);b(d-2,-15,5,38,crust);b(d-2,-15,2,33,wheat)
       b(d-5,-4,11,10,base);b(d-3,-2,7,6,sun);b(d-2,0,5,2,cocoa)
      }
      f(milk,-11,-2,4,-6,8,5,-7,9);l(pool,4,-6,5,-2,0,0,2,3,-1)
      o(5,10,5,5,milk);o(5,10,3,3,ruby)
     }else if(item==='backpack'){
      badge(-9,-29,19,13,lo);b(-5,-25,11,11,null)
      badge(-25,1,51,24,lo)
      badge(-20,-20,41,48,lo);patch(-20,-20,37,43,5,mid)
      badge(-20,-21,41,22,lo);patch(-20,-21,41,18,5,mid)
      l(hi,3,-17,-10,-15,-17,-5,-17)
      f(base,0,-19,9,-10,0,-1,-9,-10);f(wheat,0,-16,6,-10,0,-4,-6,-10)
      for(const d of [-2,2])b(d-1,-12,2,5,cocoa)
      badge(-15,7,31,16,mid);b(-15,10,31,3,lo);b(-10,10,6,8,base);b(-9,10,4,6,sun)
      b(-12,20,23,2,hi)
     }else if(item==='guitar'){
      pipe(crust,8,-5,6,23,-23)
      for(let d of [-1,1])for(let j=0;j<3;j++)o(19+j*4+d*5,-19-j*4+d*5,3,3,base)
      pipe(mid,8,19,-19,27,-27);l(hi,2,17,-20,25,-28)
      for(const [u,v,r] of [[-14,14,16],[-1,1,13]])rim(u,v,r,r,lo)
      o(-13,13,15,15,mid);o(-2,2,13,13,mid)
      l(hi,4,-27,12,-24,6,-18,3);l(hi,3,-13,-1,-9,-7,-3,-9)
      rim(-5,5,8,8,wheat,2);o(-5,5,6,6,base)
      l(cocoa,8,-1,1,18,-18)
      for(let j=4;j<19;j+=5)l(base,2,j-3,-j-3,j+3,-j+3)
      for(let d of [-2,2])l(milk,1,-16+d,16+d,20+d,-20+d)
      pipe(cocoa,3,-21,11,-11,21)
     }else if(item==='headphones'){
      const arc=[-24,7,-24,-7,-20,-17,-12,-24,-5,-26,5,-26,12,-24,20,-17,24,-7,24,7]
      pipe(lo,7,...arc);l(mid,5,...arc);l(hi,3,-21,-13,-13,-22,-6,-25,4,-25)
      for(const d of [-1,1]){
       badge(24*d-5,0,11,20,lo);badge(17*d-7,-3,15,29,mid)
       b(13*d-2,0,5,23,lo);b(20*d-2,1,4,15,hi)
       o(25*d,9,4,5,base);o(25*d,9,2,3,sun)
      }
     }else if(item==='controller'){
      for(let d of [-1,1]){
       pipe(lo,16,d*21,-7,d*23,14)
       l(mid,13,d*21,-8,d*23,11)
      }
      badge(-28,-17,57,26,lo);patch(-28,-17,57,22,5,mid)
      l(hi,3,-24,-11,-21,-14,16,-14)
      b(-24,-7,15,6,base);b(-19,-12,5,16,base);b(-18,-10,3,4,mist)
      for(const [u,v,k] of [[11,-4,pool],[18,-10,sun],[24,-4,ruby],[17,2,grass]])rim(u,v,3,3,k,1)
      for(const d of [-1,1]){rim(d*7,6,5,5,base,2);o(d*7,5,4,4,plum);b(d*7-2,2,4,2,mist)}
      b(-5,-8,10,4,base);b(-4,-7,6,2,milk)
     }else if(item==='racket'){
      pipe(lo,5,-23,24,-7,8)
      for(const d of [-1,1])pipe(mid,3,-11,12,-7+8*d,1+8*d)
      pipe(mid,8,-25,26,-14,15)
      for(let j=15;j<29;j+=5)l(hi,2,-j-2,j-2,-j+2,j+2)
      rim(8,-9,18,20,lo);o(7,-10,17,19,mid);o(8,-9,15,17,base);o(8,-9,13,15,null)
      for(let d=-2;d<=2;d++){
       const h=14-d*d
       l(milk,2,8+5*d,-9-h,8+5*d,-9+h);l(milk,2,10-h,-9+d*6,6+h,-9+d*6)
      }
      l(hi,3,-8,-12,-6,-20,2,-26,8,-27)
      rim(20,20,8,8,lime);l(milk,2,14,14,18,19,24,22,28,21)
     }else if(item==='kite'){
      pipe(milk,1,-4,11,-12,24,-20,29,-28,28)
      for(const [u,v] of [[-10,20],[-21,28]]){
       f(base,u-6,v-7,u,v-2,u+8,v-1,u+4,v+7,u,v+2,u-7,v)
       f(sun,u-4,v-5,u,v,u+5,v,u+3,v+4,u,v,u-5,v-1)
      }
      f(base,-24,-19,12,-33,28,-1,-5,21)
      f(mid,-20,-17,11,-29,24,-2,-4,17)
      f(hi,-20,-17,11,-29,4,-9);f(lo,4,-9,24,-2,-4,17);f(sun,4,-9,-4,17,-20,-17)
      l(base,2,11,-30,-4,18);l(base,2,-21,-17,4,-9,24,-2)
      rim(4,-9,3,3,milk,1);l(milk,2,-10,-18,2,-22)
     }else if(item==='leaf'){
      pipe(toast,4,-25,26,-3,6)
      f(base,-20,21,-24,10,-22,-6,-13,-18,0,-23,15,-25,27,-32,26,-8,23,6,14,16,0,22)
      f(lo,-18,18,-21,9,-19,-5,-11,-15,1,-20,16,-22,24,-27,23,-8,20,4,12,14,0,19)
      f(mid,-18,18,-21,9,-19,-5,-11,-15,1,-20,16,-22,24,-27,17,-5,11,5,0,12)
      f(hi,-17,14,-17,0,-10,-12,0,-17,14,-20,2,-15,-9,-5)
      l(base,3,-19,20,3,-1,18,-19)
      for(let j=0;j<3;j++){
       const u=-10+j*9,v=10-j*10
       l(lo,3,u,v-2,u+1,v-(j===2?7:12));l(mid,3,u+4,v,u+12,v-2)
      }
      l(hi,2,-14,13,2,-2,14,-16)
     }else if(item==='cactus'){
      for(const d of [-1,1]){
       const y=d*4-2
       pipe(lo,9,0,y,16*d,y,20*d,y-4,20*d,y-12);l(mid,6,0,y-1,16*d,y-1,19*d,y-5,19*d,y-12)
       b(19*d-2,y-13,3,5,hi)
      }
      badge(-9,-22,19,40,lo);patch(-9,-23,16,39,7,mid);l(hi,3,-6,6,-6,-15,-3,-19)
      for(const [u,v] of [[1,-12],[4,-3],[-1,3],[-4,-6]])b(u,v,2,3,milk)
      for(const [u,v] of [[-5,-27],[3,-28],[7,-23],[0,-21]])rim(u,v,4,4,ruby,1)
      o(1,-25,4,4,sun);o(-1,-27,2,2,milk)
      f(base,-19,11,19,11,14,31,-14,31);f(crust,-16,12,16,12,11,28,-11,28)
      f(toast,-16,14,11,14,7,26,-11,26);badge(-19,9,39,6,toast);b(-17,9,28,3,wheat)
      l(milk,2,-5,20,0,24,5,20)
     }else if(item==='blanket'){
      for(let j=-22;j<=24;j+=7)pipe(j%2===0?hi:mid,3,j,18,j-2,26)
      badge(-27,-2,55,24,lo);patch(-26,0,49,18,7,mid)
      b(-20,13,43,4,milk);b(-20,18,43,2,lo)
      badge(-27,-22,55,28,lo);patch(-27,-22,55,24,6,mid)
      for(let j=-20;j<=21;j+=13){
       b(j,-22,5,24,lo);b(j+5,-22,2,24,milk)
       for(const v of [-18,-6])b(j,v,5,5,mid)
      }
      for(const v of [-19,-7]){b(-26,v,53,3,milk);b(-26,v+4,53,2,lo)}
      badge(9,-20,17,22,lo);patch(12,-16,14,15,6,mid)
      l(milk,3,25,-5,18,-5,16,-10,19,-13,22,-12)
      l(milk,2,-22,-20,3,-20)
     }else if(item==='pancake'){
      for(const y of [16,5,-6]){
       rim(0,y,28,11,crust)
       o(0,y-3,28,10,wheat);o(0,y-5,27,10,toast)
       l(milk,2,-25,y,-21,y+3,-14,y+4)
      }
      o(-2,-12,22,7,crust);o(1,-13,18,6,cocoa)
      for(const u of [-13,11])l(cocoa,6,u,-12,u,-3,u+2,u<0?7:1)
      l(toast,2,-14,-6,-13,4)
      f(base,-11,-20,-1,-26,12,-21,12,-15,1,-10,-11,-14)
      f(sun,-9,-19,0,-24,10,-20,10,-16,1,-12,-9,-15)
      f(milk,-9,-19,0,-24,10,-20,1,-16)
      if(!['brown','yellow','orange'].includes(color))for(const u of [-17,16]){rim(u,-19,5,4,mid,2);o(u-1,-21,2,1,hi)}
     }else if(item==='bread'){
      badge(-27,-8,55,29,crust);rim(0,-6,30,17,crust)
      o(-2,-8,28,15,toast);patch(-24,-4,45,21,6,toast)
      badge(-27,-1,33,20,wheat);rim(-11,-5,19,16,wheat);o(-11,-5,16,13,milk);patch(-24,-3,27,19,5,milk)
      for(const [u,v] of [[-16,-11],[-3,-4],[-17,6],[-9,11]])o(u,v,2,2,wheat)
      for(let u=8;u<22;u+=10)l(wheat,4,u,-17,u+4,-13,u+6,-8)
      l(crust,3,11,5,11,14)
     }else if(item==='waffle'){
      badge(-25,-25,51,51,crust);patch(-25,-25,49,49,6,wheat)
      for(let y=-21;y<16;y+=11)for(let x=-21;x<16;x+=11){
       patch(x,y,9,9,2,crust);patch(x+1,y+2,8,7,2,toast)
      }
      l(cocoa,5,-19,-7,-9,-10,13,-13,13,-10,-13,1,-11,4,17,1,17,4,-8,15)
      f(base,-9,-4,4,-10,10,4,-4,10);f(sun,-6,-3,3,-7,7,3,-3,7)
      l(milk,2,-5,-2,2,-5)
     }else if(item==='lemonade'){
      pipe(ruby,4,4,4,12,-26,22,-30)
      f(base,-23,-15,23,-15,16,31,-16,31);f(milk,-19,-12,19,-12,13,27,-13,27)
      f(color==='pink'?'#ff8193':'#ffb62e',-18,-5,18,-5,12,24,-12,24)
      f(color==='pink'?'#ffb1ca':'#ffdf56',-18,-5,15,-5,7,20,-12,20)
      l('#8bd8d6',3,-16,-10,-13,8);l(milk,3,-12,2,-10,14)
      for(const [u,v] of [[-5,4],[8,9],[6,-6]])patch(u-4,v-4,8,8,2,'#fff9d8')
      l(milk,2,-18,-14,18,-14)
      rim(-15,-14,12,12,'#f4ad25',2);o(-15,-14,10,10,'#ffed6a')
      for(let q=0;q<6;q++)l(milk,2,-15,-14,-15+10*cos(q*PI/3),-14+10*sin(q*PI/3))
      l(milk,2,-10,26,10,26)
     }else if(item==='smoothie'){
      pipe(pool,4,3,-6,11,-26,20,-30)
      f(base,-23,-11,23,-11,16,30,-16,30);f(lo,-20,-8,20,-8,13,27,-13,27)
      f(mid,-19,-8,16,-8,10,24,-13,24)
      rim(0,-10,21,7,hi);o(0,-9,18,4,mid)
      l(milk,3,-15,0,-12,18);l(hi,3,-7,24,8,24)
      for(const [u,v] of [[-6,4],[4,8],[9,1],[-3,16],[6,18]])o(u,v,2,2,lo)
      rim(-13,-18,10,9,wheat);o(-13,-18,8,7,ruby)
      for(const d of [-1,1])l(milk,2,-13,-18,-13+d*6,-22)
      l(milk,2,-13,-18,-13,-12)
     }else if(item==='balloon'){
      pipe(milk,1,0,13,-2,20,1,26,-4,32)
      f(base,0,8,8,20,-8,20);f(lo,0,11,5,18,-5,18)
      rim(0,-9,21,22,lo);o(0,-2,18,16,lo)
      o(-2,-11,19,20,mid);o(-7,-16,13,12,hi);o(-4,-13,11,11,mid)
      l(milk,4,-15,-14,-12,-20,-9,-22);o(-5,-24,2,2,milk)
      l(hi,3,7,5,12,0,15,-6)
      b(-4,12,9,3,base);b(-2,12,5,2,sun)
     }
    }
   }else{
    const {cols:w,rows:h,runs}=art,ox=floor(w/2),oy=floor(h/2)
    for(const [u,v,z,k] of runs)b(u-ox,v-oy,z,1,biscuit?ink(({h:'e',p:'e',r:'d',R:'c',D:'b'})[k]||k):ink(k))
    if(biscuit)for(const [x,y] of [[-12,-8],[10,-12],[4,6],[-6,1],[16,-4]]){o(x,y,3,3,'#642b2c');b(x-1,y-2,3,1,'#b65d3c')}
   }
  },angle)
 }
 return {prop,animal,symbol}
}
// Offer only pictures from this game. A player's choice belongs to the
// current trip, never the draft, the share link, or the sender's text.
function pinForLetter(g,skip){
 if(skip||route.solo||!g.pins?.length)return ''
 const stop=route.n,zh=/[\u3400-\u9fff]/.test(g.plan.name+g.plan.place)
 const prompt=zh?'把纪念章别在信上':'Pin to the letter'
 const label=pin=>pin?(zh?'已别上 · ':'Pinned · ')+pin.name:prompt
 const selected=()=>route.letterPins?.[stop]
 function choose(pin){
  route.letterPins??=[]
  route.letterPins[stop]=selected()?.sceneInk===pin.sceneInk?null:pin
  const picked=selected()
  $('pin-choice').textContent=label(picked)
  g.pins.forEach((p,j)=>{
   const active=p.sceneInk===picked?.sceneInk,button=$('pin-'+j)
   button.setAttribute('aria-pressed',String(active))
   button.style.borderColor=active?'#812d4d':'#c18c75'
   button.style.background=active?'#ffcb62':'#fff6de'
  })
 }
 const buttons=g.pins.map((pin,j)=>{
  const active=selected()?.sceneInk===pin.sceneInk
  const text=(zh?'别上 ':'Pin ')+pin.name
  const thumb=token(pin,true).replace('<canvas ','<canvas style="width:34px;height:34px" ')
  return btn(thumb,()=>choose(pin),'','id="lf-pin-'+j+'" aria-label="'+esc(text)+'" title="'+esc(pin.name)+'" aria-pressed="'+active+'" style="display:flex;flex:0 0 46px;align-items:center;justify-content:center;height:46px;padding:3px;border:2px solid '+(active?'#812d4d':'#c18c75')+';background:'+(active?'#ffcb62':'#fff6de')+';border-radius:50%;box-shadow:none"')
 }).join('')
 return '<div role="group" aria-label="'+prompt+'" style="display:flex;flex-wrap:wrap;align-items:center;gap:7px">'+buttons+'<span id="lf-pin-choice" dir="auto" role="status" style="color:#712944;font-weight:700;font-size:15px">'+esc(label(selected()))+'</span></div>'
}
function letterStamps(){
 return (route.letterPins||[]).filter(Boolean).map(pin=>'<span class="pin-tag">'+token(pin,true)+'<bdi>'+esc(pin.name)+'</bdi></span>').join('')
}
// A food drawing is identified by finite palette choices, never the recipe,
// memory, or a generated caption. Lettering accepts a single A–Z stencil.
function plateFinish(recipe){
 const d=recipe?.decoration
 if(!d)return ''
 const letter=d.motif==='initial'?(d.source.match(/(?:^|[^a-zA-Z])([A-Z])(?=[^a-zA-Z]|$)/g)||[]).pop()?.slice(-1)||'':''
 const shape=['moon','heart','star','flower','smile'].includes(d.motif)?d.motif:letter?'initial':'none'
 const crust=['both','burnt','wonky'].includes(d.texture)?d.texture:'plain'
 const trim=['chocolate','honey','matcha','strawberry','fruit','butter','lemon','pearl'].filter(key=>
  d.toppings.includes(key)&&recipe.ingredients.some(k=>k.item===key)).slice(0,3)
 return shape==='none'&&crust==='plain'&&!trim.length?'':'.dish.'+[shape,crust,letter,...trim].join('.')
}
function sugarStamp(original,item,color,pattern){
 const [shape,texture,letter,...toppings]=pattern.slice(6).split('.')
 const uneven=texture==='wonky'||texture==='both',charred=texture==='burnt'||texture==='both'
 const moon=shape==='moon',smiling=shape==='smile',flat=['cookie','pancake','waffle','donut'].includes(item)
 const grid=item==='waffle',cookie=item==='cookie',hole=item==='donut'&&shape==='none'
 const ink='#381b39',sugar='#fff9da',sun='#ffcf50',jam='#fa4852',dark='#50253b',cocoa='#823637'
 const has=k=>toppings.includes(k)
 const warm=color==='pink'?'#ffacc1':color==='green'?'#b4d769':color==='purple'?'#cdb5e8':'#ffc46f'
 const syrup=has('chocolate')?cocoa:has('honey')?'#f08021':null
 const chips=toppings.filter(k=>!['chocolate','honey','matcha'].includes(k))
 const key='iced/'+item+'/'+color+pattern
 // Signed silhouettes are rasterized only on first use. The outside is left
 // transparent so a crescent can actually reveal the pan and plate beneath.
 function bake(b,o,l,f){
  const w=84,cells=new Uint8Array(w*w)
  const starPoints=[]
  for(let j=0;j<10;j++){
   const a=(j*.2-.5)*PI,r=j%2?18:35
   starPoints.push([r*cos(a),r*sin(a)])
  }
  function inside(u,v){
   let x=u,y=v+1
   if(uneven){x+=1.7*sin(.18*v)+1.2*cos(.39*u);y+=1.7*cos(.17*u)+sin(.37*(v+u))}
   const r=Math.hypot(x,y)
   if(moon)return r<32&&Math.hypot(x-15,y+12)>26
   if(shape==='heart')return y>=-9?abs(x)<32-(y+9)*.78:Math.hypot(abs(x)-16,y+9)<16.1
   if(shape==='star'){
    let on=false
    for(let i=0,j=9;i<10;j=i++){
     const [a,b]=starPoints[i],[c,d]=starPoints[j]
     if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)on=!on
    }
    return on
   }
   if(shape==='flower'){
    if(r<16)return true
    for(let j=0;j<5;j++){
     const a=(j*.4-.5)*PI
     if(Math.hypot(x-19*cos(a),y-19*sin(a))<13.5)return true
    }
    return false
   }
   if(grid)return Math.hypot(max(0,abs(x)-19),max(0,abs(y)-19))<9
   return r<31&&(!hole||r>=9)
  }
  // Erode the same silhouette to get a toasted border even around cutouts.
  for(let y=-37;y<=37;y++)for(let x=-37;x<=37;x++)if(inside(x,y))cells[(42+y)*w+42+x]=1
  for(let k=1;k<=5;k++)for(let i=w+1;i<cells.length-w-1;i++){
   if(cells[i]===k&&min(cells[i-1],cells[i+1],cells[i-w],cells[i+w])>=k)cells[i]++
  }
  const dist=(x,y)=>cells[(42+y)*w+42+x]||0
  const toast=charred?'#6f3839':'#dc7133',edge=charred?'#4c2b39':'#a84434'
  const face=charred?'#b06741':has('matcha')?'#a4cd60':moon?'#ffda6b':cookie?'#f7af62':warm
  const lit=charred?'#f69d51':has('matcha')?'#e7fa94':'#ffec9f'
  for(let y=-39;y<=40;y++)for(let x=-39;x<=39;x++){
   const d=dist(x,y),bottom=dist(x,y-4),salt=(x*13+y*37+x*x+8*y*y+10240)%71
   if(!d&&!bottom)continue
   const up=dist(x-1,y-1)<d
   let k=!d?bottom===1?ink:edge:d===1?ink:d===2?edge:d===3?toast:d===4?up?sugar:toast:d===5?lit:face
   if(d>5){
    const patch=sin(x*.26)+cos(y*.29)+sin(.33*(x+y))
    if(charred&&patch>-.1)k=patch>1.4?'#3e2536':'#6d3432'
    else if(grid){
     const i=(x+55)%10,j=(y+55)%10
     if(i<8&&j<8)k=i<2||j<2?edge:toast
     else if(j===9||i===9)k=lit
    }else if(salt<4||patch>2.42)k=salt<2?lit:toast
    if(has('matcha')&&salt%5===0)k='#6c983b'
    if(syrup){
     const u=y+x*.43+1.9*cos(x*.18),drizzle=(u+79)%14
     if(drizzle<5.5&&(!moon||y>3)&&!smiling&&!letter)k=drizzle<1?dark:drizzle<2?has('chocolate')?'#ce7963':'#fff992':syrup
    }
   }
   b(x,y,1,1,k)
  }
  if(moon)for(const [x,y,r] of [[-18,-14,4],[-23,-5,2],[-12,-19,2]]){
   o(x,y+1,r,r,lit);o(x,y,r,r,toast);o(x,y,r-1,r-1,charred?edge:'#ffac46')
  }
  if(shape==='flower'){o(0,0,10,10,edge);o(0,-1,9,9,sun);o(-3,-4,4,3,lit)}
  if(smiling){
   for(const d of [-1,1]){
    o(11*d,-6,4,5,ink);o(11*d-1,-8,1,2,sugar);o(16*d,3,4,2,'#f06765')
   }
   l(ink,4,-9,5,-5,10,0,11,5,10,9,5)
  }
  if(cookie&&!smiling&&!letter)for(const [x,y] of [[-18,-5],[-9,8],[15,4],[-7,-14],[2,16],[3,-4],[17,-10]]){
   if(dist(x,y)<5)continue
   o(x,y,2,2,has('chocolate')?dark:toast);b(x-1,y-1,2,1,has('chocolate')?'#c57a60':lit)
  }
 }
 function topping(kind,x,y,s,rot){
  if(s<.05)return
  paperCuts('garnish/'+kind,x,y,s,32,32,16,16,(b,o,l,f)=>{
   if(kind==='strawberry'){
    f(ink,-13,-6,-7,-11,6,-11,13,-6,11,4,3,14,-3,14,-11,4)
    f('#bc2044',-11,-5,-6,-9,6,-9,11,-5,9,4,2,12,-2,12,-9,4)
    o(-2,-2,8,7,jam);o(-2,3,6,6,jam)
    l('#ff9180',3,-8,-2,-6,-5,-2,-6)
    for(const [a,v] of [[-5,2],[0,-2],[6,-1],[3,5],[-2,7]])b(a,v,2,2,'#ffe384')
    f(ink,-11,-13,-3,-11,0,-16,4,-11,11,-13,7,-6,1,-5,-5,-7)
    f('#54b351',-8,-11,-2,-9,0,-14,3,-9,8,-11,5,-7,1,-6,-4,-7)
    l('#bce967',2,-4,-9,0,-8,3,-10)
   }else if(kind==='butter'){
    f(ink,-13,-4,0,-11,13,-4,13,4,0,11,-13,4)
    f(sun,-11,-3,0,-9,11,-3,11,3,0,9,-11,3);f(sugar,-11,-3,0,-9,11,-3,0,3)
   }else if(kind==='lemon'){
    o(0,0,13,13,ink);o(0,0,11,11,sun);o(0,0,9,9,'#ffed60')
    for(let j=0;j<6;j++)l(sugar,2,0,0,10*cos(j*PI/3),10*sin(j*PI/3))
   }else if(kind==='pearl'){
    for(const [a,v] of [[-6,-4],[5,-6],[2,5]]){o(a,v,7,7,ink);o(a,v,5,5,cocoa);o(a-1,v-2,2,2,sugar)}
   }else if(kind==='fruit'){
    o(0,1,12,11,ink);o(0,1,10,9,jam);o(-5,-2,2,3,sugar);l(ink,3,0,-6,1,-13)
    f('#62b449',1,-9,5,-14,12,-14,7,-9)
   }else{
    b(-11,-11,23,23,ink);b(-9,-9,19,19,cocoa)
    for(const a of [-8,1])for(const v of [-8,1]){
     b(a,v,8,8,dark);b(a,v,7,6,'#aa543b');b(a+1,v,5,2,'#ef9767')
    }
   }
  },rot)
 }
 function paint(x,y,size,angle=0,growth=1){
  at(x,y,size/80,()=>{
   if(flat)paperCuts(key,0,0,1,84,84,42,42,bake)
   else{
    original(0,0,80,uneven?-.15:0)
    if(charred)paperCuts('toast/'+item,0,0,1,80,80,40,40,(b,o,l,f)=>{
     const loaf=item==='bread'
     for(const [u,v,r] of (loaf?[[-16,-13,13],[-4,3,8],[17,-16,8],[-18,13,8]]:[[9,-12,9],[-8,-11,10],[-6,5,7],[12,5,8]])){
      o(u,v,r,r*.67,'#bc6336');o(u,v,r*.86,r*.58,'#6c3437');o(u-1,v+1,r*.66,r*.39,'#412333')
      for(let j=0;j<5;j++)o(u+cos(j)*r,v+sin(j)*r*.68,1,1,'#7d3832')
     }
    })
    if(shape!=='none'&&!letter){
     const cx=item==='bread'?-11:0,cy=item==='cake'?-1:2
     paperCuts('pipings/'+shape,cx,cy,1,42,42,21,21,(b,o,l,f)=>{
      for(const [k,w] of [[dark,5],[sugar,2]]){
       if(shape==='heart')l(k,w,0,11,-13,-1,-13,-7,-9,-11,-4,-11,0,-6,4,-11,9,-11,13,-7,13,-1,0,11)
       if(smiling){o(-7,-6,w*.7,w,k);o(7,-6,w*.7,w,k);l(k,w,-10,3,-5,8,0,10,5,8,10,3)}
       if(shape==='star'){
        const a=[]
        for(let j=0;j<=10;j++){const t=(j*.2-.5)*PI,r=j%2?7:15;a.push(r*cos(t),r*sin(t))}
        l(k,w,...a)
       }
       if(shape==='flower'){
        for(let j=0;j<5;j++)o(9*cos(j*PI*.4),9*sin(j*PI*.4),w+2,w+2,k)
        o(0,0,5,5,sun)
       }
       if(moon)l(k,w,-1,-14,-9,-10,-13,-2,-10,8,-4,12,5,13,13,6,3,6,-4,0,-4,-8,-1,-14)
      }
     })
    }
    if(has('matcha')){
     for(let j=0;j<12;j++)dot(12*sin(2*j),-11+2*cos(j),1.9,j%2?'#83a744':'#b4df68')
    }
   }
   if(letter){
    const col=charred?sugar:dark
    const cx=item==='bread'?-12:0
    if(!flat){dot(cx,1,14,dark);dot(cx,1,12,sugar)}
    fitInk(letter,cx,1,29,flat?35:21,sun);fitInk(letter,cx,-1,29,flat?35:21,flat?col:ink)
   }
   if(moon&&flat){
    star(15,-11,9,ink);star(15,-11,7,sun);star(15,-11,4,sugar)
    star(28,-22,3,sugar)
   }
   const pieces=chips.slice(0)
   if(has('chocolate')&&(!cookie||smiling||letter))pieces.push('chocolate')
   if(has('honey')&&(!flat||letter||smiling||has('chocolate'))){
    for(const [u,v] of [[-10,17],[-5,21],[0,17]])oval(u,v,3,4,'#fba229')
   }
   const positions=!flat?[[14,-17],[-15,-12],[11,16]]:moon?[[4,23],[-18,11],[-22,-7]]:smiling||letter?[[18,-20],[-16,-21],[0,24]]:[[12,-13],[-14,8],[13,15]]
   for(let j=pieces.length-1;j>=0;j--){
    const k=pieces[j],[u,v]=positions[j],z=cap(growth*1.36-.17*j)
    const r=(k==='chocolate'?.65:.88)*(z+.22*sin(PI*z))
    if(r<.02)continue
    oval(u+1,v+3,12*r,9*r,'#6c193864')
    topping(k,u,v-36*(1-z),r,(j%2?-.35:.25)+.8*(1-z))
   }
  },angle)
 }
 return paint
}
function directGame(g,m){
 const p=m?.plan,i=directScene(p)
 if(!g||i==null||p.id!=null&&p.id!==g.id)return g
 const {item,actor,mode}=p
 const claw=mode==='claw',guard=mode==='guard',basket=mode==='catch',aim=mode==='aim',train=claw&&p.scene==='station'
 const name=trimLabel(String(p.name||item),18),place=trimLabel(String(p.place||m.place||g.title),22)
 const petName=guard&&p.illustration?.culprit?p.illustration.culprit.name:m.body?.match(/\b(?:dog|puppy|kitten|cat)(?: named)? ([A-Z][a-z]{1,14})\b/)?.[1]||m.body?.match(/\b([A-Z][a-z]{1,14})[,]? (?:our |the |my )(?:dog|puppy|kitten|cat)\b/)?.[1]
 const find=mode==='find',repair=mode==='repair',share=mode==='share'
 const biscuit=item==='cookie'&&/heart|心形|爱心/i.test(name+' '+m.body)
 const grid=item==='memento'?p.illustration?.icon?.rows:null
 // The compact palette index is safe to carry in a charm token. Keep only
 // the pixels in the drawing cache, never the phrase or the surrounding story.
 const garnish=mode==='kitchen'?plateFinish(p.kitchen):''
 const sceneInk=grid?'!pixel.'+grid.join(''):'!'+item+'.'+p.color+(biscuit?'.heart':'')+garnish
 let stamp=sceneStamps.get(sceneInk)
 if(!stamp){
  stamp=makeSceneInk(grid?'gift':item,p.color,biscuit)
  if(grid&&stamp)stamp.prop=drawMemento(grid)
  if(garnish&&stamp)stamp.prop=sugarStamp(stamp.prop,item,p.color,garnish)
  if(!stamp)return g
  sceneStamps.set(sceneInk,stamp)
 }
 const {prop,animal,symbol}=stamp
 const base='#381b39',milk='#fff6dc',sun='#ffd064',ruby='#e74e65',pool='#43cfc7',plum='#713556'
 const N=cap(round(+p.count||3),1,5),need=claw||find||share?1:repair?N>=4?6:4:N
 const thief=['cat','dog'].includes(actor)?actor:'hand'
 const number=need===1?'once':need+' times'
 const puzzleTip=p.challenge&&(find?'Drag the lens. Tap the starred clue.':repair?'Tap two pieces to swap. Tap a red piece twice to turn it.':share?'Drag to 50/50. Split, then serve both plates.':'')
 const tip=puzzleTip||(find?'Drag the lens. Tap '+name+'.':repair?'Tap two pieces to swap them.':share?'Balance the plates. Tap Split.':
  claw?'Tap to drop the claw over '+name+'.':guard?'Tap the empty plate to dodge the '+thief+'.':basket?'Slide the basket under '+name+'.':'Tap to shoot when the ring lines up.')
 const goal=puzzleTip?(find?'Follow '+p.challenge.rounds+' trails to '+name+'. '+tip+' Use arrows and Enter, or tap.':
  repair?'Mend '+p.challenge.rounds+' pictures of '+name+'. '+tip+' Match the small picture, left to right. Press a piece’s number to select it, or use arrows and Enter.':
  'Share '+name+' for '+p.challenge.rounds+' rounds. '+tip+(instant?' Tap the lit plate or use arrows and Enter.':' Tap when the star crosses each ring. Or use arrows and Enter.')):find?tip+' Follow the clues or move with the arrow keys and press Enter.':
  repair?'Rebuild '+name+' to match the picture on the left. '+tip+' You can also use arrows and Enter.':
  share?'One plate has a head start. Drag across '+name+' to balance the portions, then tap Split. Or use left, right and Enter.':
  claw?tip+(train?' Beat the last train! Miss it and try again.':' Aim for the glowing prize.'):guard?tip+' Save it '+number+'.':basket?tip+' Catch '+number+'.':'Launch '+name+' through the moving ring '+number+'.'
 function sign(t,count,sec){
  const w=sec==null?382:480,x=300-w/2
  rect(x,9,w,44,base,12);rect(x+3,12,w-6,37,sun,10);rect(x+5,14,w-10,33,plum,8)
  for(let dx of [12,w-12])dot(x+dx,30,2,milk)
  fitInk(place,x+126,31,209,20,milk)
  rect(x+239,20,2,22,'#ffdd9177')
  prop(x+266,31,32)
  fitInk(count+' / '+need,x+318,31,66,21,sun)
  if(sec!=null){rect(x+358,20,2,22,'#ffdd9177');fitInk('0:'+String(max(0,Math.ceil(sec))).padStart(2,'0'),x+410,31,77,21,sec<3?'#ff9a94':milk)}
 }
 // Weather and keepsakes are decorations, drawn behind the hit targets.
 // The small optional picture is a bounded grid of palette indices.
 const paperArt=p.illustration
 const bits=(paperArt?.details||[]).map((detail,j)=>({...detail,
  draw:makeSceneInk(detail.item,detail.color,detail.item==='cookie'&&/heart|心形/i.test(detail.source))?.prop}))
 // Derive layouts from the same short labels on every play, including offline.
 const arrangement=Array.from(name+' '+place).reduce((n,v)=>(31*n+v.codePointAt(0))%65521,0)
 const accents=bits.filter(k=>k.draw&&k.item!==item)
 const pixels=[]
 if(paperArt?.icon&&!grid){
  for(const [row,s] of paperArt.icon.rows.entries())for(let x=0;x<12;x++){
   const k=parseInt(s[x],16)
   if(k)pixels.push([x-6,row-6,colors16[k]])
  }
 }
 function littleSprite(x,y,s,t){
  c.save();c.translate(round(x),round(y));c.rotate(.075*sin(t*2))
  for(const [a,b,color] of pixels)rect(a*s,b*s,s,s,color)
  c.restore()
 }
 function worldInk(t,full=false){
  if(!paperArt)return
  if(instant)t=0
  t=floor(t*15)/15
  const {sky,light}=paperArt
  c.save()
  const wash={dawn:'#ed94762e',noon:'#ffe17914',night:'#1810345f',dusk:'#a8325438'}[light]
  if(wash)rect(0,0,600,360,wash)
  if(sky==='rain'||sky==='snow'||sky==='petals'||sky==='leaves'){
   const rain=sky==='rain',fall=rain?225:sky==='snow'?26:46
   for(let j=0;j<(rain?86:37);j++){
    const x=(622+(j*191+t*(rain?-58:10)+17*sin(j*45+t*1.4))%622)%622-11
    const y=(j*137+t*(fall+j%11))%382-12
    if(rain)line(x,y,x-4,y+12,'#d4f5ff9c',1+j%2)
    else if(sky==='snow')dot(x,y,1+j%3,'#fffef2d9')
    else{
     const color=sky==='petals'?['#ffe6da','#ff9fbc']:['#ffbf67','#e77243']
     rect(x,y,6,3,color[j%2]);rect(x+2*sin(t*3+j),y+2,4,3,color[j%2])
    }
   }
  }
  if(light==='night'||sky==='stars'){
   for(let j=0;j<29;j++)star((j*171+46)%592+4,(j*13+38)%162+5,2.5+1.5*sin(t*2+j),'#fff0b5db')
  }
  if(guard){c.restore();return}
 const row=bits.slice(0,full?6:3)
  for(let n=0;n<row.length;n++){
   const part=row[n],side=n%2?1:-1,a=t*2+n*1.3
   const x=300+side*(full?258:265)+(part.motion==='glide'?14*sin(a*.63):0)
   const y=(full?88:100)+floor(n/2)*(full?86:113)+(part.motion==='bounce'?-9*abs(sin(a)):part.motion==='perch'?0:4*sin(a))
   const size=full?48:32
   glow(x,y,size*.84,'#ffd271')
   part.draw?.(x,y,size,part.motion==='perch'?0:sin(a)*.1)
   if(part.motion==='twinkle')star(x+17,y-15,4+sin(3*a)*2,'#ffea92')
  }
  if(pixels.length&&!full)littleSprite(558,249+4*sin(t*2),3,t)
  c.restore()
 }
 function keepsake(t,finish){
  if(!pixels.length)return
  const side=finish?1:-1,x=300+side*218,y=83+5*sin(2*t)
  glow(x,y,70,'#ffd47a');dot(x,y,41,base);dot(x,y,38,milk)
  littleSprite(x,y,5,t)
  star(x+29,y-31,6+2*cos(t*2),sun)
 }


// Draw a little wordless prologue or epilogue on the existing stage. Time
// starts at the cut. Each action resolves once, then holds a breathing pose.
const reel=mode==='sequence'?p.sequence?.steps:null
const lastBeat=reel?.[reel.length-1]
const lastArt=lastBeat&&makeSceneInk(lastBeat.item,lastBeat.color,
 lastBeat.item==='cookie'&&/heart|心形|爱心/i.test(lastBeat.name+' '+m.body))?.prop
// Only the reviewed action can change a character's posture. The small
// supporting quote stays part of this memory; no inferred relationship.
function echoMoment(t,echo){
 const kind=echo.act,film=p.challenge?.twist==='reels'
 const hush=kind==='lean',shelter=kind==='shelter',goodbye=kind==='wave'
 const present=kind==='give',clink=kind==='toast',laugh=kind==='laugh'
 const phase=(a,b)=>smooth((t-a)/(b-a))
 const arrive=phase(.06,1.38),reach=phase(.62,1.54),rest=phase(1.1,1.92)
 const twinkle=(x,y,r)=>{
  if(r>0){star(x,y,r,'#ffb542');star(x,y,r*.6,milk)}
 }
 const friends=[-1,1],floorY=film?316:311
 const X=goodbye?109+63*arrive:mix(hush?111:184,hush?49:shelter?61:present?106:clink?91:laugh?103:69,arrive)
 const tint=film?'#1c0f39ca':goodbye?'#35205369':'#40224733'
 c.save()
 rect(0,0,600,360,grad(0,360,tint,'#3214371a','#25133899'))
 if(film){
  // Curtains, aisle lights and the reflected beam from the projector.
  poly('#ffe2a91a',295,2,304,2,542,310,58,310)
  for(const side of friends){
   for(let j=0;j<5;j++){
    const x=300+side*(237+j*16)
    rect(x-9,0,19,360,['#631338','#a92548','#db4655','#9a2248','#5b1435'][j])
    rect(x-7,0,4,360,'#ff807637')
   }
   for(let j=0;j<6;j++)dot(300+side*222,82+j*41,3.7,j%2?sun:milk)
  }
  for(let j=0;j<24;j++){
   const x=300+sin(j*11)*191,y=42+(j*113+9*t)%204
   if(abs(x-300)<y*.75)dot(x,y,1+j%2,'#ffeac38c')
  }
 }
 if(shelter){
  const rainy=paperArt?.sky==='rain'
  if(rainy)for(let k=0;k<16;k++){
   const x=55+k*73%496,y=318+k*13%34
   oval(x,y,8+6*sin(t*5+k),1.4,'#caf6ff94')
  }
  line(295,75,295,240,base,9);line(296,75,296,240,milk,3)
 }
 const distance=floorY-1
 for(const side of friends){
  const x=300+side*X
  oval(x,distance+6,60,12,'#28153380')
  if(film){
   rect(x-57,241,114,99,base,16);rect(x-53,245,106,90,'#9d1947',14)
   rect(x-47,251,94,55,'#cc354e',13)
  }
 }
 for(const side of friends){
  const x=300+side*X,delay=side>0?.16:0
  const hop=laugh?abs(sin(max(0,t-.29-delay)*7))*15*(1-phase(1.7,2.72)):
   kind==='meet'?sin(PI*cap((t-1.03-delay)/.7))*21:0
  const greet=goodbye?.82+.15*sin(t*6+side):kind==='meet'?1-arrive:0
  const angle=hush?-side*.097*rest:laugh?-side*.07*sin(6*t):0
  at(x,floorY-hop,1,()=>{
   dockPilot(0,0,film?2.61:shelter?2.73:3.06,-side,side>0,film?1:arrive,greet,goodbye?0:reach,goodbye?.1:rest)
  },angle)
 }
 if(film){
  for(let j=0;j<6;j++){
   const x=29+j*109
   rect(x-54,296,108,87,base,16);rect(x-50,300,100,87,'#931643',16)
   rect(x-43,304,86,8,'#e5445a',6);rect(x-41,320,82,40,'#761038',8)
  }
 }
 if(shelter){
  const tint={pink:'#fc8daa',blue:'#4da1d6',purple:'#a36dc1',red:'#ef4e5c',orange:'#ff905c',green:'#41b294',yellow:'#ffd456',white:'#fff4e7',brown:'#ba6e47'}
  const ink=tint[item==='umbrella'?p.color:bits.find(b=>b.item==='umbrella')?.color]||sun
  const open=instant?1:.6+.4*arrive
  at(296,108,open,()=>{
   rect(-4,-96,8,24,base)
   for(let j=0;j<32;j++){
    const a=PI*j/32,b=PI*(j+1)/32
    poly(base,0,-86,-177*cos(a),-85*sin(a),-177*cos(b),-85*sin(b),0,0)
   }
   for(let j=0;j<8;j++){
    const a=PI*j/8,b=PI*(j+1)/8,x=-171*cos(a),z=-171*cos(b)
    poly(j%2?ink:milk,0,-79,x,-78*sin(a),x,-4,z,-4,z,-78*sin(b))
    oval((x+z)/2,-3,(z-x)/2+2,11,base);oval((x+z)/2,-6,(z-x)/2,10,j%2?ink:milk)
   }
   dot(0,-80,6,base);dot(0,-80,3,sun)
  },.015*sin(t*3))
 }else if(present){
  const pass=phase(.38,1.76),x=mix(179,383,pass)
  const y=246-80*sin(PI*pass)
  glow(x,y,77,'#ffcd52');prop(x,y,87,sin(PI*pass)*.22)
  if(rest>.1)twinkle(x+43,y-32,11*rest)
 }else if(clink){
  for(const side of friends)prop(300+side*(86-59*reach+6*rest),264-37*reach+5*rest,64,-side*.2*reach)
  twinkle(300,182,18*max(0,sin(PI*cap((t-1.13)/.76))))
 }else if(goodbye){
  const x=mix(191,384,reach),y=111-42*sin(PI*reach)
  for(let j=0;j<18;j++)if(j/18<reach)dot(191+193*j/18,111-42*sin(PI*j/18),3,milk)
  prop(x,y,69,.16*sin(PI*reach))
 }else{
  const y=83+4*sin(t*2)
  glow(300,y,81,'#ffcf60')
  if(hush&&item!=='heart'){
   prop(300,y,74,.08*sin(2*t))
   if(rest>0)heart(346,y-20,4.5*rest,ruby)
  }else prop(300,y,82+7*rest,.09*sin(2*t))
  for(const s of friends){
   twinkle(300+s*51,y-19*s,9+2*sin(4*t+s))
   if(laugh)for(let j=0;j<3;j++){
    const a=.6+j*.4,dx=s*cos(a),dy=-sin(a),size=1+.16*cos(8*t)
    line(300+s*(X+48)+dx*8,167+dy*8,300+s*(X+48)+dx*28*size,167+dy*28*size,sun,6)
   }
  }
 }
 if(!goodbye)for(const side of friends){
  for(let j=0;j<5;j++){
   const u=cap((t-.87-j*.13)/1.56)
   if(u>0&&u<1)twinkle(300+side*(97+j*22+12*sin(u*PI)),247-u*(137+17*j),sin(u*PI)*(5+j))
  }
 }
 c.restore()
}

function sceneShort(t,finish=false){
 if(finish&&paperArt?.echo)return echoMoment(instant?2.54:floor(max(0,t)*24)/24,paperArt.echo)
 const beat=finish?lastBeat:reel?.[0],art=finish&&lastArt||prop
 const act=({share:'share',mend:'repair',guide:'guide',time:'time',collect:'parcel'})[beat?.gesture]||mode
 const meal=act==='guard'||act==='share',paws=act==='guard'&&(actor==='cat'||actor==='dog')
 const ivory='#fffbe3',peach='#ffac89',cherry='#b32952',teal='#257286',shade='#35164079',sides=[-1,1]
 // Snap only choreography, not the frame clock or the user's controls.
 t=instant?2.34:floor(max(0,t)*24)/24
 const move=(a,b)=>smooth((t-a)/(b-a)),jump=(a,b)=>{const u=cap((t-a)/(b-a));return 4*u*(1-u)}
 const breath=sin(t*3.8),pop=jump(.55,1.1)
 function flash(x,y,s=1){
  if(s<.09)return
  glow(x,y,17*s,'#ffb548');star(x,y,10*s,sun);star(x,y,7*s,ivory)
 }
 function jewel(x,y,s,a=0){
  glow(x,y,s*.86,'#ffcf60');art(x,y,s,a)
  for(const k of sides)flash(x+k*s*.48,y-s*(k>0?.32:.08),.75+.34*cos(t*5+k*2))
 }
 // Hand-strung lamps at the outer edges. Keep the middle open for a throw,
 // the crane cable or a high jump.
 function lamps(){
  const rope=x=>34-((x-69)/18)**2
  for(const d of sides){
   for(let j=0;j<18;j++){
    const a=j*10
    line(d>0?a:600-a,rope(a),d>0?a+10:590-a,rope(a+10),base,3)
   }
   for(let j=0;j<5;j++){
    const x=16+31*j,y=rope(x),h=j%2?7:12
    at(d>0?x:600-x,y,1,()=>{
     const col=[ruby,sun,pool,peach,sun][j]
     line(0,0,0,h,base,3);rect(-5,h-1,10,6,base,2)
     glow(0,h+12,23+5*sin(4*t+j),'#ffc653')
     oval(0,h+12,9,11,base);oval(0,h+12,7,9,col);oval(-1,h+10,5,6,'#fff3bc')
     rect(-4,h+6,3,6,ivory,2);rect(-3,h+21,6,3,sun)
    },.14*sin(t*2.7+.35*j+d))
   }
  }
 }
 function cast(){
  for(const k of sides){
   if(k>0&&paws)continue
   const lag=k>0?.14:0,step=move(lag,lag+.56),bounce=jump(.18+lag,.61+lag)
   const joy=finish&&t>.61+lag,hop=joy?(jump(.66+lag,1.21+lag)+.42*jump(1.28+lag,1.65+lag)):0
   const stride=step<1&&!meal,rest=act==='guard'||act==='share'?'fence':'idle'
   const tell=(act==='aim'&&k<0)||(act==='catch'&&k>0)||act==='guide'
   const pose=joy?'cheer':stride?'run':tell?(t<1.02?'setshot':'throw'):rest
   const x=300+k*((meal?174:182)+42*(1-step)-(meal?9:5)*sin(step*PI))
   const y=meal?296:314,s=meal?3.95:act==='repair'?3.05:3.33
   if(!meal){
    oval(x,y+2,60-13*hop,11,shade);oval(x,y+1,39-9*hop,6,'#431c4a74')
    if(bounce>0)for(let m=1;m<4;m++)oval(x+k*(36+m*7),y-4-m*6*bounce,3+m*bounce,3*bounce,'#ffedcdad')
   }
   pilot(x,y-7*bounce-(meal?12:34)*hop,s,pose,-k,k>0)
  }
 }
 function picnic(){
  const swipe=move(.65,1.26)-move(1.36,1.88)
  const follow=finish?move(.32,.94):move(1.08,1.56)
  const rx=462-swipe*26,ry=160+5*sin(4*t)-jump(.68,1.25)*11
  if(paws){
   const fur=charmInks.d
   const wag=sin(t*(actor==='dog'?12:6))
   const tip=rx+105+7*wag,top=196+10*wag
   for(const [color,w] of [[base,24],[fur,16]]){
    line(rx+31,236,rx+88,228,color,w);line(rx+88,228,tip,top,color,w)
   }
   line(tip,top,mix(tip,rx+88,.32),mix(top,228,.32),milk,16)
   oval(rx,240,53,49,base);oval(rx,239,48,44,fur);oval(rx,246,36,35,milk)
   at(rx,ry,179/64,()=>{
    animal(0,0,64,actor,'edc')
    // A blink as the paw lands, a sheepish grin after the dodge.
    if(finish&&t>1.12||abs(t%3.1-.62)<.07)for(let d of sides){
     const x=d*10+1
     oval(x,-2.5,4.1,5,fur)
     line(x-3,-2,x,-5,base,2);line(x,-5,x+3,-2,base,2)
    }
    if(actor==='cat')for(const k of [-1,0,1])poly(charmInks.c,5*k-1,-15,5*k+2,-15,5*k,-10-abs(k)*2)
   },-.07-.16*swipe+.075*breath)
  }
  rect(0,238,600,122,base);rect(0,243,600,117,'#ffdaa9')
  for(let j=0;j<20;j++)rect(j*32,243,16,117,'#df565a4a')
  for(let j=0;j<4;j++)rect(0,245+j*32,600,16,'#df565a4a')
  rect(0,343,600,4,plum);rect(0,347,600,13,cherry)
  for(let j=0;j<25;j++){oval(12+j*24,347,12,8,milk);dot(12+j*24,348,2.3,ruby)}
  const plate=(x,r)=>{
   for(const [v,scale,color] of [[298,1.08,'#98384a66'],[291,1,base],[289,.96,ivory],[288,.87,teal],[288,.83,milk],[285,.71,'#efb89e'],[287,.65,'#f7d8b6']])
    oval(x,v,r*scale,31*scale,color)
   for(let j=-2;j<=2;j++)dot(x+j*13,311-1.8*abs(j),2.4,teal)
  }
  if(act==='share'){
   const part=finish?move(.35,1.22):move(1.25,1.85)*.12
   for(let k of sides)plate(300+k*156,88)
   for(let k of sides){
    const y=204+55*part-47*sin(part*PI)+2*breath
    at(300+k*130*part,y,1-part*.24,()=>{
     c.beginPath();c.rect(0,-95,100*k,190);c.clip();art(0,0,155)
    },k*.14*part)
   }
   for(let k of sides)flash(300+k*(8+94*part),135+67*part+4*breath,.87+.26*sin(t*6+k))
   if(!finish)for(let j=0;j<14;j++)rect(298,137+10*j,4,6,j%2?ivory:sun)
  }else{
   const x=328-(finish?132:97)*follow
   plate(x,113)
   if(!paws){
    const dx=411-68*swipe
    for(const [col,w] of [[base,36],['#bf6844',28]]){
     line(433,224,dx,236+12*swipe,col,w)
     line(dx,236+12*swipe,dx+4,225+12*swipe,col,w*.65)
    }
    line(dx-9,231+12*swipe,dx-5,227+12*swipe,milk,4)
    if(swipe>.14)for(let [ink,w] of [[base,17],[milk,11]])line(408,219,416,240,ink,w)
   }else{
    for(const k of sides){
     const u=k===-1?swipe:0,x=rx+k*44-76*u,y=249+9*u
     for(const [ink,w] of [[base,41],['#ecaa68',33]])line(rx+k*39,227,x,y,ink,w)
     oval(x,y,27,20,base);oval(x,y-1,23,17,milk)
     for(let j of sides)line(x+j*8,y+7,x+j*8,y+13,'#c47c60',3)
    }
   }
   jewel(x,239-16*sin(PI*follow),122,.085*sin(follow*PI*2))
   if(swipe>.1)for(const d of sides)line(361+d*8,183,359+d*14,169,sun,5*swipe)
  }
 }
 function crane(){
  const lift=finish?move(.44,1.3):0,drop=finish?1:move(.66,1.63)
  const x=300+(finish?11*lift*sin(5*t):66*(1-drop)*sin(3.6*t))
  const y=58+96*drop-121*lift,grip=finish?1:move(1.65,2.23)*.55
  for(let j=0;j<10;j++)pixelCharm(['🐰','🧸','⭐','🐈'][j%4],28+j*61,314+5*sin(j*2),72,t)
  oval(300,305,68,12,shade)
  rect(x-6,-1,12,y+2,base);rect(x-3,-1,6,y+1,'#88d5da');rect(x-2,-1,2,y+1,milk)
  jewel(finish?x:300,250-121*lift,119,.055*lift*sin(t*6))
  for(const k of sides){
   const dx=x+k*(78-grip*15),v=y+42
   for(const [col,w] of [[base,22],['#50adb9',14],[ivory,7]]){
    line(x,y,dx,v,col,w);line(dx,v,dx-11*k,v+65,col,w)
   }
   dot(dx,v,10,base);dot(dx,v,6,sun);dot(dx-2,v-2,2,milk)
  }
  dot(x,y,26,base);dot(x,y,22,ruby);dot(x,y,17,cherry);heart(x,y,3.4,sun)
  rect(25,314,550,35,base,9);rect(30,318,540,26,ruby,6)
  rect(30,336,540,8,cherry,3)
  for(let j=0;j<25;j++){const u=48+j*21;dot(u,329,6,plum);dot(u,329,4,(j+floor(t*5))%3?sun:ivory)}
 }
 function catchIt(){
  const fall=cap((t-.35)/1.53),rise=move(.35,1.22)
  const x=300+(finish?0:72*(1-move(.22,1.45))*sin(t*3.3)),bump=finish?pop:jump(1.7,2.18)
  const y=252+8*bump,fy=finish?244-101*rise-45*pop:84+140*fall*fall-14*jump(1.88,2.25)
  oval(x,324,93,14,shade);oval(x,y,92,29,base);oval(x,y,86,24,plum)
  for(let j=0;j<5;j++)flash(300+22*sin(t*4+j),fy+(finish?1:-1)*(62+19*j),.74-j*.13)
  jewel(300,fy,117,.15*sin(4*t))
  at(x,y,1,()=>{
   poly(base,-92,0,92,0,69,74,-69,74);poly('#b75945',-85,3,85,3,65,68,-65,68)
   for(let j=0;j<4;j++)for(let q=-4;q<=4;q++){
    const u=(q-.5)*(16-j),v=16+12*j
    rect(u,v,15-j,10,(j+q)%2===0?'#ffdd96':'#ef9549',3);rect(u+1,v,11-j,3,milk)
   }
   rect(-94,-4,188,22,base,10);rect(-90,0,180,14,sun,8);rect(-86,1,172,5,ivory,3)
   heart(0,34,6.4,base);heart(0,34,5.4,ruby)
  })
 }
 function swish(){
  const flight=finish?cap((t-.17)/1.21):move(.66,1.05)*.03
  const release=finish?1:move(.25,.9)
  const x=mix(169+32*release,382,flight)
  const y=mix(216-48*release,269,flight)-118*4*flight*(1-flight)-12*jump(1.38,1.8)
  const rx=finish?332:324+26*sin(t*3),py=128
  rect(rx-11,136,22,177,base);rect(rx-7,136,14,175,teal);rect(rx-6,136,4,166,pool)
  rect(rx-80,54,160,107,base,12);rect(rx-75,59,150,97,ivory,9);rect(rx-69,65,138,85,'#99dfe6',5)
  rect(rx-40,83,80,48,ruby,5);rect(rx-35,88,70,42,milk,3)
  for(const d of sides)star(rx+d*55,86,8,ivory)
  for(let j=1;j<=7;j++){
   const u=j/8*.74
   if(flight>u)continue
   const dx=mix(201,382,u),dy=mix(168,269,u)-118*4*u*(1-u)
   dot(dx,dy,5,base);dot(dx,dy,3,j%2?ivory:sun)
  }
  const bulge=finish?jump(.89,1.25)*16:0
  oval(rx,py,58,19,base);oval(rx,py,54,15,ruby);oval(rx,py,47,10,plum)
  const ball=()=>jewel(x,y,84+10*flight,.7*flight*PI*2)
  if(flight>.49)ball()
  for(let j=-3;j<=3;j++){
   const l=rx+j*16,h=rx+j*11
   for(let k of sides)line(l,py+9,h+k*9,187+bulge,milk,3)
  }
  line(rx-40,187+bulge,rx+40,187+bulge,milk,4)
  for(let j=0;j<14;j++){
   const a=j*PI/14,b=a+PI/14
   for(let [ink,w] of [[base,11],[sun,6]])line(rx+54*cos(a),py+14*sin(a),rx+54*cos(b),py+14*sin(b),ink,w)
  }
  if(flight<=.49)ball()
 }
 function photo(){
  const split=finish?1-move(.34,1.02):move(.49,1.42),shine=move(1.05,1.95)
  oval(300,311,92,11,shade)
  for(let k of sides){
   const x=300+k*12*split
   at(x,182+k*split*10,1,()=>{
    const clipY=v=>v%2?9:-9
    c.beginPath();c.moveTo(k*98,-117);c.lineTo(k*98,116)
    for(let n=10;n>=0;n--)c.lineTo(clipY(n),22*n-110)
    c.closePath();c.clip()
    rect(-93,-105,186,211,base,7);rect(-88,-100,176,201,ivory,4)
    rect(-77,-90,154,158,grad(-90,70,'#45315e','#e8718d','#ffc48d'))
    for(let j=0;j<12;j++)star(j*41%138-68,j*37%143-83,2+j%4,milk)
    art(0,-10,138)
    line(-47,85,-24,85,peach,3);line(24,85,47,85,peach,3);heart(0,85,3.4,ruby)
    if(split>.1)for(let n=0;n<10;n++)line(clipY(n),22*n-110,clipY(n+1),22*n-88,'#ffd7af',4)
    if(finish){
     const xx=-135+264*shine
     poly('#fff7ec6b',xx-43,66,xx+20,-89,xx+56,-89,xx-7,66)
    }
   },-k*.125*split)
  }
  flash(391,90,.9+.3*breath);flash(209,278,.86+.2*breath)
 }
 // A brass-rimmed lens sweeping a little still life.
 function lens(){
  const lock=finish?move(.1,.78):move(1.55,2.42)*.78
  const X=300+46*(1-lock)*sin(4*t-1.2),Y=174+(1-lock)*30*sin(6*t)
  const r=76+15*lock
  rect(0,0,600,360,'#2019422d')
  const objects=['🎁','💎','🎀','📷','🍓','⭐'].filter(s=>s!==symbol)
  for(let n=0;n<5;n++){
   const u=185+57*n,v=282+15*cos(n*2)
   oval(u,v+21,37,7,shade);pixelCharm(objects[n],u,v,74,t)
  }
  line(X+r*.61,Y+r*.61,X+r*1.25,Y+r*1.25,base,29)
  line(X+r*.61,Y+r*.61,X+r*1.25,Y+r*1.25,'#cb7548',21)
  line(X+r*.71,Y+r*.65,X+r*1.2,Y+r*1.16,peach,5)
  art(300,174,88)
  c.save();c.beginPath();c.arc(X,Y,r,0,2*PI);c.clip()
  dot(X,Y,r,grad(Y-r,Y+r,'#51365e','#825594','#ffb171'))
  stardust(X,Y,t,19,77,79);art(300+(300-X)*.44,174+(174-Y)*.44,143)
  c.restore()
  for(const [k,w] of [[base,15],[sun,9],[milk,3]]){
   c.beginPath();c.arc(X,Y,r,0,2*PI);c.lineWidth=w;c.strokeStyle=k;c.stroke()
  }
  line(X-.74*r,Y-.28*r,X-.38*r,Y-.71*r,'#fff8decc',8)
  flash(X+.62*r,Y-.78*r,1.1+.3*breath)
 }
 function clock(){
  const lock=finish?move(.48,1.08):0
  const a=.7*sin(t*3-1)*(1-lock)
  dot(300,182,100,base);dot(300,182,94,sun);dot(300,182,86,plum)
  for(let j=0;j<12;j++)dot(300+76*sin(j*PI/6),182+76*cos(j*PI/6),5,ivory)
  line(300,72,300+142*sin(a),72+142*cos(a),base,10)
  line(300,72,300+142*sin(a),72+142*cos(a),sun,5)
  dot(300,70,16,base);dot(300,70,11,ruby);star(300,70,7,sun)
  jewel(300+142*sin(a),72+142*cos(a),111,a*.68)
 }
 function trail(){
  const u=finish?move(.16,1.38):move(.62,2.12)*.54
  const x=q=>185+230*q,y=q=>229-101*sin(PI*q)-25*sin(2*PI*q)
  for(let j=0;j<=30;j++){
   const q=j/30
   dot(x(q),y(q),7,base);dot(x(q),y(q),4,q<=u?sun:milk)
   if(j%10===0){
    dot(x(q),y(q),17,base);dot(x(q),y(q),13,q<=u?pool:plum);star(x(q),y(q),9,sun)
   }
  }
  jewel(x(u),y(u)-24+2*breath,97,.1*sin(5*t))
 }
 function parcel(){
  const open=move(.38,1.25),x=300+sin(24*t)*4*(1-open)
  oval(300,310,98,15,shade)
  rect(x-80,220,160,90,base,8);rect(x-75,223,150,81,cherry,7)
  rect(x-75,228,150,65,ruby,6);rect(x-16,224,32,80,sun);rect(x-12,225,7,77,milk)
  at(x-104*open,218-133*open,1-.22*open,()=>{
   for(const d of sides){
    oval(d*26,-29,27,19,base);oval(d*26,-29,23,15,sun);oval(d*26,-27,14,9,cherry)
   }
   rect(-88,-15,176,33,base,7);rect(-84,-11,168,24,ruby,7);rect(-81,-10,162,7,peach,6)
   rect(-16,-12,32,26,sun);heart(0,-18,6,base);heart(0,-19,5,sun)
  },-.52*open)
  if(open>0)jewel(300,216-77*open-34*pop+3*breath,147*open,.045*breath)
  heart(x,265,5,base);heart(x,264,4,milk)
 }
 c.save()
 rect(0,0,600,360,grad(0,360,'#411d4040','#572b5520','#39193770'))
 lamps();cast()
 if(meal)picnic()
 else if(act==='claw')crane()
 else if(act==='catch')catchIt()
 else if(act==='aim')swish()
 else if(act==='repair')photo()
 else if(act==='find')lens()
 else if(act==='time')clock()
 else if(act==='guide')trail()
 else parcel()
 if(finish){
  // Stagger both sparks and hearts so the keepsake stays easy to read.
  for(let j=0;j<34;j++){
   const u=cap((t-.64-.32*rnd(j,5))/1.64)
   if(u<=0||u>=1)continue
   const a=PI*(.16+.68*rnd(j,1)),v=183+99*rnd(j,6)
   const x=300+cos(a)*v*u*1.7,y=195-3*v*sin(a)*u+590*u*u
   if(y<0||y>358)continue
   if(j%4===0)flash(x,y,.67*sin(PI*u))
   else at(x,y,sin(PI*u),()=>rect(-3,-5,6,10,[ruby,pool,ivory,sun][j%4]),u*11+j)
  }
  for(const d of sides){
   const f=move(.82+.13*d,1.43+.13*d)
   if(f<=0)continue
   const x=300+d*(116+3*f),y=93-48*f+4*sin(3*t+d)
   heart(x,y,5.1*f,base);heart(x,y,4.2*f,ruby)
   flash(x-d*26,y-9,.8*f)
  }
 }
 c.restore()
}

 function cameo(t,finish=false){
  if(guard)return supper.cameo(t,finish)
  if(instant)t=0
  stage(g.id,t,i)
  worldInk(t,true)
  sceneShort(t,finish)
  keepsake(t,finish)
 }
 const card={...g,plan:p,sceneInk,cameo,worldInk,title:p.title||m.place||g.title,story:p.intro||g.story,ending:p.ending||g.ending}
 // Give the guard game its own cast. The game can be won even when the
 // original story ended with a theft. Only the epilogue replays that ending.
 const supper=guard?guardCast():null
 function guardCast(){
  const info=paperArt?.culprit,coat=info?.coat||'natural'
  const cat=thief==='cat',hand=thief==='hand',bbq=p.id===130
  const zh=/[\u3400-\u9fff]/.test(name+place+p.ending),tr=(a,b)=>zh?b:a
  const who=petName||tr(hand?'the hand':cat?'the cat':'the dog',hand?'小手':cat?'猫咪':'小狗')
  const steal=info?.outcome==='stole'
  const creamInk='#ffefc4',ink='#301935',white='#fff8df',gold='#ffce59',blush='#ff9692',cherry='#c53052',shade='#40203c55'
  const dark=coat==='black'||coat==='blackwhite',patchy=coat==='blackwhite'||coat==='brownwhite'||coat==='calico'
  const [light,fur,deep]=({
   black:['#60506c','#413854','#29223e'],blackwhite:['#756481','#4a4059','#2c253f'],
   brown:['#cb8264','#a55a42','#6e3340'],brownwhite:['#e89862','#b86145','#7d3d3a'],
   white:['#fffef7','#fff1d5','#cfadb5'],cream:['#fff8df','#ffdfab','#dc926b'],
   gray:['#dac8d3','#a598b3','#69627e'],orange:['#ffcd78','#ff9c4e','#c95132'],
   golden:['#ffe392','#ffbf59','#cd7040'],calico:['#fffaf2','#fff0d6','#d29883'],
   tabby:['#fac685','#df965d','#9c4a39']
  })[coat]||['#ffce85','#ed995e','#b9553e']
  const sock=patchy||coat==='white'?white:fur
  const detail=bits.filter(q=>q.item!==item&&q.item!==thief&&(q.draw||q.item==='lemonade'))
  const lemon=s=>/(?:lemonade|лимонад|柠檬水|檸檬水|柠檬汁|柠檬茶|檸檬茶|レモネード|limonade)/iu.test(s||'')
  const citrus=detail.find(q=>q.item==='lemonade'||lemon(q.source))
  const iconLemon=lemon(paperArt?.icon?.source)
  const beverage=citrus||detail.find(q=>['cup','bottle','smoothie','boba','coffee'].includes(q.item))
  const showIcon=pixels.length&&!(bbq&&/barbe[cq]ue|grill|bbq|烧烤/i.test(paperArt.icon.source))
  const side=citrus||iconLemon?lemonade:beverage?.draw||detail[0]?.draw||(showIcon?((x,y,s)=>littleSprite(x,y,s/12,0)):null)
  const extra=detail.filter(q=>q.draw!==side&&q!==citrus)
  if(showIcon&&!iconLemon&&detail.length)extra.unshift({draw:(x,y,s)=>littleSprite(x,y,s/12,0)})
  function lemonade(x,y,s,a=0){
   paperCuts('guard/lemonade',x,y,s/60,66,66,33,33,(b,o,l,f)=>{
    l(ink,7,3,-5,12,-24,21,-28);l(ruby,3,3,-5,12,-24,21,-28)
    f(ink,-22,-14,22,-14,15,29,-15,29);f('#c2f9fa',-19,-11,19,-11,13,26,-13,26)
    f('#ffb032',-17,-5,17,-5,12,25,-12,25);f('#ffe758',-17,-5,12,-5,7,23,-11,23)
    o(0,-5,17,4,'#fff896');l(white,3,-13,-1,-11,15)
    for(const [u,v] of [[-4,4],[5,13],[7,0]])b(u-2,v-3,5,5,white)
    o(-13,-15,12,12,ink);o(-13,-15,10,10,gold);o(-13,-15,8,8,white)
    o(-13,-15,6,6,'#ffe543')
    for(let d=0;d<6;d++)l(white,1,-13,-15,-13+7*cos(d*PI/3),-15+7*sin(d*PI/3))
   },a)
  }
  // Cache the coat, not a name or any other user text. Blinking, whiskers,
  // eye direction and paws are posed separately from the pixel silhouette.
  function face(x,y,s,t,lean,look,happy){
   at(x,y,s,()=>{
    paperCuts('guard/head/'+thief+'/'+coat,0,0,1,130,110,65,55,(b,o,l,f)=>{
     if(cat)for(const d of [-1,1]){
      f(ink,47*d,0,44*d,-47,8*d,-24)
      f(fur,43*d,-3,40*d,-40,13*d,-23)
      f(blush,36*d,-14,37*d,-33,21*d,-23)
     }
     o(0,0,49,39,ink);o(0,0,45,35,deep);o(0,-3,45,32,fur)
     o(-4,-20,24,12,light);o(-5,-16,26,10,fur)
     if(coat==='calico'){
      o(-19,-14,21,18,'#f79a54');o(20,-14,20,17,'#4c4053')
      o(17,-6,15,16,'#4c4053')
     }
     if(patchy){
      f(white,-14,18,-2,-32,3,-32,14,18)
      o(0,13,26,19,white)
     }
     if(coat==='tabby'||cat&&coat==='orange')for(let j=-1;j<=1;j++){
      f(deep,9*j-4,-31,9*j+4,-31,7*j,-14-abs(j)*4)
      for(const d of [-1,1])f(deep,d*42,j*9-4,d*42,j*9+3,d*32,j*8)
     }
     for(const d of [-1,1]){
      if(!cat){
       const ear=coat==='calico'?(d<0?'#c25f37':'#42334d'):deep
       o(d*41,-9,14,24,ink);o(d*48,5,15,21,ink)
       o(d*42,-10,10,19,ear);o(d*48,4,11,18,ear)
       o(d*44,-13,5,10,fur)
      }else{
       l(ink,2,d*30,10,d*51,6);l(ink,2,d*30,13,d*51,17)
      }
      o(21*d,11,6,3,blush)
      o(8*d,13,12,10,white)
     }
     o(0,19,14,10,white);o(0,7,7,5,ink);b(-3,4,5,2,blush)
     l(ink,2,0,10,0,15,-6,18,-11,15);l(ink,2,0,15,6,18,11,15)
     if(!cat){o(0,22,6,5,cherry);o(0,24,5,5,blush);b(0,21,1,5,ruby)}
    })
    for(const d of [-1,1]){
     const u=17*d,v=-3
     if(happy||!instant&&abs(t%3.7-2.61)<.075){
      const k=dark||coat==='calico'&&d>0?white:ink
      line(u-6,v+1,u,v-4,k,3.7);line(u,v-4,u+6,v+1,k,3.7)
     }else{
      oval(u,v,8,10,white);oval(u+look,v+2,5.8,7.5,ink)
      dot(u+look-2,v-1,2.3,white)
     }
    }
   },lean)
  }
  function paw(x,y,X,Y,s){
   for(const [k,w] of [[ink,28],[hand?pool:fur,21]])line(x,y,X,Y,k,w*s)
   at(X,Y,s,()=>{
    if(hand){
     rect(-21,-27,42,16,ink,6);rect(-18,-24,36,10,white,4)
     for(const [k,w] of [[ink,14],['#ffbf8d',9]]){
      line(-11,-6,-21,2,k,w)
      for(let j=-1;j<=1;j++)line(j*11,-7,j*11,12-abs(j)*5,k,w)
     }
     oval(0,-3,15,10,'#ffbf8d')
    }else{
     oval(0,0,24,17,ink);oval(0,-1,21,14,sock)
     for(const d of [-1,1])line(d*7,6,d*7,12,deep,2.4)
     oval(-4,-6,8,3,light)
    }
   })
  }
  function tag(x,y,scale){
   if(!petName)return
   const w=min(148,max(82,Array.from(petName).length*14+22))*scale
   rect(x-w/2,y-15*scale,w,30*scale,ink,12)
   rect(x-w/2+2,y-13*scale,w-4,26*scale,cherry,10)
   fitInk(petName,x,y,w-12,18*scale,white)
  }
  function pit(x,y,s,t){
   at(x,y,s,()=>{
    for(const d of [-1,1]){
     line(19*d,6,29*d,47,ink,9);line(19*d,6,29*d,47,'#ac8890',4)
    }
    oval(0,1,51,35,ink);oval(0,0,47,31,cherry)
    oval(-6,1,39,26,ruby);oval(-27,16,11,4,'#ffab7d')
    oval(0,-4,54,19,ink);oval(0,-4,49,15,'#8a3741')
    for(let j=-3;j<=3;j++){
     const a=8+4*sin(5*t+j*2)
     oval(12*j,-6,8,a+4,'#ff6037');oval(12*j,-4,6,a,gold)
    }
    for(let j=-2;j<=2;j++)line(-46+abs(j)*3,-4+j*5,46-abs(j)*3,-4+j*5,ink,3)
    for(let j=0;j<4;j++){
     const a=(.47*t+j/4)%1
     dot(17*sin(j*7+a*4),-17-47*a,5+8*a,'#fff7e64a')
    }
   })
  }
  function table(y){
   rect(0,y-5,600,365-y,base);rect(0,y,600,360-y,'#ffdfa9')
   for(let j=0;j<16;j++){rect(j*38,y,19,360-y,'#ed715747');if(j<5)rect(0,y+9+38*j,600,19,'#e654604b')}
   rect(0,y,600,4,'#fff3bd')
   rect(0,347,600,13,cherry)
   for(let u=12;u<600;u+=24){oval(u,347,12,8,milk);dot(u,348,2.3,ruby)}
  }
  function petBody(x,y,s,t,d){
   const wag=sin(t*(cat?5:10))
   at(x,y,s,()=>{
    for(const [col,w] of [[ink,17],[fur,11]]){
     line(d*24,52,d*53,44,col,w);line(d*53,44,d*(61+6*wag),22+9*wag,col,w)
    }
    oval(0,49,39,35,ink);oval(0,49,35,32,fur);oval(0,53,24,26,white)
    rect(-29,26,58,15,ink,5);rect(-27,28,54,11,ruby,4)
    dot(0,40,8,ink);dot(0,39,6,sun);dot(-1,38,2,white)
   })
  }
  function backdrop(t,sipping=false){
   if(instant)t=0
   if(bbq)pit(209,152,.75,t)
   pilot(391,198,1.88,'idle',-1,false)
   if(side){
    const z=.5+.5*cos(3*t)
    if(!sipping)side(432,150-z*4,63,.07*sin(t*3))
   }
   if(!bbq&&extra[0])extra[0].draw(210,143,62)
   table(184)
   const aux=extra.slice(bbq?0:1)
   for(let j=0;j<min(6,aux.length);j++)aux[j].draw(j%2?578:22,[92,146,323][floor(j/2)],39)
  }
  function stealPose(t,x,target,to,z,reach,snag,done,last,carry){
   if(instant)t=0
   const d=x>300?-1:1
   const strike=instant?0:smooth(reach),missed=snag&&!instant?sin(snag*PI):0
   const px=mix(x+d*26,target,strike),py=184+37*strike-50*missed
   const grin=done||missed>.5
   const y=135+5*strike+2*sin(t*4)-5*missed
   c.save();c.beginPath();c.rect(0,0,600,180);c.clip()
   if(!hand){
    petBody(x,y,.89,t,-d)
    face(x,y,.9,t,d*(.04*strike+.03*sin(t*5)),to>target?2:-2,grin)
   }else pilot(x,204,2.06,'grip',d,true)
   c.restore()
   paw(x-24*d,169,x-31*d,186,.76)
   paw(x+d*20,166,px,py,.9)
   tag(x,72,1)
   if(strike>.45&&!grin&&z===0)for(const j of [-1,1]){
    line(x+j*52,107,x+j*61,94,ink,8);line(x+j*52,107,x+j*61,94,sun,4)
   }
   if(side&&z>0&&!instant&&reach>0&&z<1){
    const sip=sin(PI*z)
    side(432-20*sip,150-13*sip,63,-.39*sip)
    for(const d of [-1,1])star(430+d*34,119-12*sip,8*sip,sun)
   }
   const move=instant?+(z>.5):smooth(z)
   const u=mix(target,to,move),v=220-(instant?0:48*sin(z*PI))
   const win=done?(instant?1:smooth(last/.51)):0
   const a=mix(u,300,win),b=v-42*missed-45*win
   if(done||missed)glow(a,b,86,sun)
   if(carry?.moved){
    oval(carry.x,246,35,9,shade);glow(carry.x,carry.y,57,sun)
    prop(carry.x,carry.y,98,instant?0:.08*(carry.x>target?1:-1))
   }else prop(a,b,94+49*win-23*missed,instant?0:.22*sin(z*PI)+.18*missed)
   if(done)for(const d of [-1,1])star(a+d*82,b+12*d,9+3*cos(t*6),sun)
  }
  function cameo(t,finish){
   t=instant?2.6:floor(t*24)/24
   stage(g.id,t,i);worldInk(t,true)
   rect(0,0,600,360,'#34122533')
   const take=finish&&steal,tryIt=smooth((t-.46)/.72),pull=smooth((t-1.17)/.68)
   const leap=sin(PI*pull),hop=sin(PI*tryIt),right=take?pull:0
   const x=460-39*tryIt+48*pull,y=152-13*hop-8*leap+3*sin(3*t)
   if(bbq)pit(259,190,1.09,t)
   const reach=sin(PI*min(1,t/1.7))
   dockPilot(117,268-12*leap,3.12,-1,false,0,0,side?reach:0,finish?pull:0)
   if(!hand){
    petBody(x,y,1.41,t,1)
    face(x,y,1.47,t,-.09*tryIt+.15*right+.033*sin(4*t),-2,finish&&pull>.53)
   }else pilot(x,267-10*hop,3.02,'grip',-1,true)
   table(239)
   const snatch=tryIt-pull
   paw(x+34,205,x+43,242,1.15)
   paw(x-35,203,x-45-84*snatch,246+13*snatch-29*right,1.22)
   tag(x,47,1.13)
   const plate=take?292:292-70*pull
   oval(plate,296,115,28,shade);oval(plate,285,111,34,ink);oval(plate,283,106,31,milk)
   oval(plate,283,96,25,pool);oval(plate,283,90,21,creamInk)
   const u=take?mix(292,x-18,pull):plate,v=242-42*right-42*leap+2*sin(t*4)
   glow(u,v,85,'#ffcd48');prop(u,v,119-17*right,.25*right+.12*leap)
   if(side){
    side(67-6*reach,257-30*reach,81,-.17*reach)
   }
   for(let j=0;j<min(6,extra.length);j++)extra[j].draw(j%2?558:42,[79,141,305][floor(j/2)],48)
   if(tryIt>.35&&pull<.72)for(let j=0;j<3;j++)line(165+12*j,105,169+16*j,85+6*abs(j-1),sun,6)
   if(pull>.62)for(let d of [-1,1])star(u+d*57,v-21*d,10+4*sin(6*t),sun)
   rect(44,20,251,50,ink,17);rect(47,23,245,44,plum,14)
   for(const d of [-1,1])star(169+d*106,44,7+2*cos(3*t),sun)
   fitInk(name,169,45,184,22,white)
  }

  const tip=tr('Tap the plate with the gold star.','点金星，把'+name+'挪过去。')
  const goal=tr('Watch '+who+'. Wait for the star. Drag '+name+' to its plate, tap it or press 1, 2 or 3.','盯住'+who+'，等金星出现。把食物拖到金星处，点盘子或按 1、2、3。')
  function status(flight,open,snag){
   if(flight)return tr('Saved · '+name,name+'保住了！')
   if(snag)return tr('Another chance · '+name,'再试一次 · '+name)
   if(open)return tr('Move '+name+' to the star!','把'+name+'挪到金星！')
   if(petName)return tr('Watch '+petName+'…','盯住'+petName+'…')
   return tr('Watch the plates…','留意盘子…')
  }
  return {backdrop,stealPose,cameo,tip,goal,status,tr}
 }
 if(p.challenge){
  const pins=[{id:p.id,name,sceneInk}]
  // An optional hand-drawn detail can be kept even when it is not in
  // the built-in library. Its key contains only the approved pixel grid.
  const icon=paperArt?.icon
  if(icon&&pixels.length){
   const id='!pixel.'+icon.rows.join('')
   if(!sceneStamps.has(id))sceneStamps.set(id,{prop:drawMemento(icon.rows)})
   pins.push({id:p.id,sceneInk:id,name:trimLabel(icon.source,22)})
  }
  for(const detail of accents){
   if(pins.length>=3)break
   const heart=detail.item==='cookie'&&/heart|心形|爱心/i.test(detail.source)
   const id='!'+detail.item+'.'+detail.color+(heart?'.heart':'')
   if(pins.some(pin=>pin.sceneInk===id))continue
   if(!sceneStamps.has(id))sceneStamps.set(id,makeSceneInk(detail.item,detail.color,heart))
   pins.push({id:p.id,sceneInk:id,name:trimLabel(detail.source,22)})
  }
  card.pins=pins
 }
 if(mode==='kitchen'&&p.kitchen?.ingredients?.length>=2&&p.kitchen.ingredients.length<=4){
  const {method,ingredients:list,finish}=p.kitchen,n=list.length
  const wonky=garnish?['wonky','both'].includes(p.kitchen.decoration.texture):item==='pancake'&&/wonky|lumpy|crooked|uneven|lopsided|不圆|歪|奇形|不规则/i.test(name+' '+m.body)
  const bake=method==='bake',flip=method==='flip',brew=method==='brew'
  const zh=/[\u3400-\u9fff]/.test(name+list[0].name),tr=(a,b)=>zh?b:a
  const hot='#ffaf69',tea='#9d4f3d',jade='#117c77',mint='#92f6d5',cream='#fff2bd',foam='#fffdec'
  const seed=Array.from(name+place).reduce((v,k)=>v+k.codePointAt(0),0)
  const order=Array.from({length:n},(_,j)=>(j+1+seed%(n-1))%n)
  const xAt=j=>300+(j-(n-1)/2)*136
  const points=[[300,103],[416,191],[300,279],[184,191]]
  const arrows=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft']
  const goalKey=flip?0:bake?2:1
  const [A,B]=flip?[[300,251],[300,95]]:bake?[[300,163],[300,278]]:[[170,185],[430,185]]
  const action=flip?tr('Swipe up to flip','向上滑，翻面'):bake?tr('Pull the tray down','向下拉出烤盘'):brew?tr('Slide right to pour','向右滑，倒进杯里'):tr('Slide right to serve','向右滑，端上桌')
  const stir=tr('Stir clockwise','顺时针沿星星搅拌')
  const add=j=>tr('Add '+list[j].name,'加入'+list[j].name)
  const cue=tr('Tap or drag to the bowl. ','点选或拖进碗里。')+add(0)
  const help=tr('Tap the named ingredients or drag them into the bowl. Use the number keys or arrows and Enter. Stir clockwise, starting at the top, by dragging, tapping stars or pressing the matching arrows. ','按提示点选食材或拖进碗里，也可以按数字键或方向键加回车。由上方开始，顺时针搅拌，沿途点星星或按对应的方向键。')+action+tr(', or tap the two ends in order. Arrow keys work too.','，也可依次点两端或按方向键。')
  const flavors={flour:cream,egg:sun,milk:foam,butter:'#ffdf59',sugar:foam,salt:foam,matcha:'#a7cc54',tea:'#df934b',pearl:'#5b2940',lemon:'#ffdc44',coffee:'#89452d',strawberry:'#ff7992',chocolate:'#994e38',ice:'#b2edff',water:'#86d9ef',honey:'#ffb62a',fruit:'#ff9775'}
  const batter=list.some(k=>k.item==='matcha')?'#b3ce76':list.some(k=>k.item==='chocolate'||k.item==='coffee')?'#ae6642':list.some(k=>k.item==='strawberry')?'#ff9ba1':brew?'#e7a465':'#ffda8c'
  const ingredients=list.map(k=>{
   const key=k.item,shade=flavors[key]||cream
   const icon=({strawberry:'strawberry',chocolate:'chocolate',coffee:'coffee',water:'bottle'})[key]
   if(icon)return makeSceneInk(icon,k.color)?.prop
   return (x,y,s,angle=0)=>paperCuts('recipe/'+key+k.color,x,y,s/48,54,54,27,27,(b,o,l,f)=>{
    const oval=(x,y,r,h,k)=>{o(x,y,r+2,h+2,base);o(x,y,r,h,k)}
    const pack=(x,y,w,h,k)=>{b(x-2,y-2,w+4,h+4,base);b(x,y,w,h,k)}
    const tint=({green:'#7acf5e',red:ruby,pink:'#ff8ea8',yellow:sun,orange:hot,blue:'#579cdb',purple:'#ae76d3',white:foam,brown:tea})[k.color]||shade
    if(key==='egg'){
     oval(0,4,16,16,hot);o(0,-3,14,17,base);o(0,-3,12,15,cream);o(-2,2,14,15,cream)
     o(-5,-9,4,6,foam);o(6,9,2,2,hot);b(9,3,2,2,hot)
    }else if(key==='butter'){
     oval(0,11,22,8,jade);o(0,9,21,7,mint)
     pack(-17,-8,34,18,'#eb9536');b(-17,-8,26,18,sun)
     f(base,-19,-8,-10,-17,18,-17,19,-6);f(cream,-17,-7,-9,-15,16,-15,8,-7)
     l(foam,3,-13,5,-13,-5,-1,-5)
    }else if(key==='milk'){
     pack(-15,-11,31,31,foam);b(8,-11,8,31,'#77bdda')
     f(base,-17,-11,-10,-21,10,-21,18,-11);f('#5297cc',-14,-11,-9,-19,8,-19,14,-11)
     pack(-10,-22,20,4,'#8bdaff');b(-15,-10,23,6,'#78cbed');b(-15,14,23,6,'#78cbed')
     f('#4986bf',-4,-3,2,6,0,11,-8,11,-10,6);b(-7,5,2,3,foam)
    }else if(key==='matcha'||key==='tea'||key==='pearl'){
     oval(0,3,20,15,jade);o(-2,3,17,12,mint);oval(0,-4,21,8,foam);o(0,-4,19,6,shade)
     if(key==='pearl')for(const [u,v] of [[-13,-5],[-4,-10],[6,-10],[13,-5],[1,-4]]){oval(u,v,4,4,'#6a3847');b(u-2,v-2,2,2,cream)}
     else if(key==='matcha'){f('#8ebb4d',-18,-4,-6,-15,3,-16,18,-4);l('#d8f67c',3,-10,-9,-5,-13,2,-13)}
     else{f('#407343',0,-6,2,-16,15,-20,12,-10);l('#a8db61',2,1,-7,10,-15)}
     l(foam,2,-13,6,-8,10,-4,10)
    }else if(key==='fruit'||key==='lemon'){
     oval(0,3,18,17,key==='lemon'?shade:tint)
     if(key==='lemon'){
      o(0,3,15,14,cream);o(0,3,12,11,sun)
      for(let a=0;a<6;a++)l(foam,2,0,3,13*cos(a*PI/3),3+12*sin(a*PI/3))
     }else{l(base,4,0,-10,3,-19);l(foam,4,-12,0,-8,-6)}
     f(base,2,-12,4,-21,18,-22,15,-13,7,-10);f('#83c95b',4,-13,6,-19,15,-20,12,-14)
    }else if(key==='ice'){
     for(const [u,v] of [[-6,-8],[5,6]]){
      pack(u-13,v-11,25,23,'#609ced');b(u-13,v-11,20,18,shade);l(foam,3,u-9,v,u-9,v-7,u+2,v-7)
      l(foam,2,u-6,v+3,u+5,v-6)
     }
    }else if(key==='honey'||key==='salt'){
     pack(-13,-14,27,33,key==='salt'?'#92c9df':hot);pack(-15,-18,31,8,key==='salt'?'#99a5b8':tea)
     for(let u=-9;u<=9;u+=6)b(u,-17,3,3,base)
     b(-13,-3,27,20,shade);b(-10,-9,3,20,foam)
     if(key==='honey'){o(2,6,8,7,cream);l(tea,4,-2,5,5,5);b(0,3,3,6,tea)}
     else for(let u=-4;u<10;u+=5)b(u,7,2,2,'#90bbd0')
    }else{
     pack(-15,-13,31,33,key==='sugar'?'#ff98ae':'#efba73');pack(-16,-19,33,6,key==='sugar'?ruby:tea)
     b(-15,-12,25,30,shade);b(-12,-9,3,24,foam)
     if(key==='sugar'){pack(-6,1,10,9,foam);pack(1,-6,9,9,foam)}
     else{l(tea,2,1,-9,1,14);for(const d of [-1,1])for(let j=0;j<3;j++)l(tea,3,1,j*5,1+d*5,j*5-4)}
    }
   },angle)
  })
  function kitchenGame(api,auto=false){
   let step=0,added=0,turn=0,index=-1,wrong=-1,warning=0,idle=0,t=0,age=0,clock=0,won=false
   let hand=null,fly=null,armed=false,travel=0,last='',spoon=0
   const turns=api.easy?4:8
   const note=s=>{if(s!==last)api.say(s);last=s}
   const near=(x,y,[u,v],r)=>Math.hypot(x-u,y-v)<=r
   function next(){
    step++;age=idle=clock=warning=0;hand=null;armed=false;travel=0
    if(step===1)note(tr('Follow the stars clockwise, starting at the top.','从上方开始，顺时针沿星星搅拌。'))
    if(step===2)note(action)
    if(step===3)note(finish||name)
   }
   function addFood(slot,x=xAt(slot),y=276){
    if(step||slot<0||slot>=n)return
    index=slot;idle=0
    if(order[slot]!==added){
     warning=1.2;wrong=slot;note(tr('Look for ','找一找')+list[added].name)
     return
    }
    warning=0;wrong=-1;index=-1
    fly=instant?null:{x,y,j:added,z:0}
    if(!instant)api.fx(300,146,sun)
    if(++added===n)next()
    else note(add(added))
   }
   function whisk(x,y){
    if(step!==1)return
    const [u,v]=points[turn%4]
    if(!near(x,y,[u,v],api.easy||idle>4?67:52))return
    if(!instant)api.fx(u,v,mint)
    idle=0;turn++
    if(turn===turns)next()
    else note(stir+' · '+turn+'/'+turns)
   }
   function tap(x,y){
    if(step===0){
     const j=round((x-xAt(0))/136)
     if(j>=0&&j<n&&y>=229){hand={x,y,j,ox:x,oy:y};index=j}
     else note(add(added))
    }else if(step===1){hand={x,y};whisk(x,y)}
    else if(step===2){
     if(armed&&(near(x,y,B,67)||garnish&&flip&&near(x,y,[412,95],67))){next();return}
     if(near(x,y,A,72)||garnish&&flip&&near(x,y,[412,251],66)){hand={x,y};armed=true;idle=0;note(tr('Follow the arrow to the star','跟着箭头到星星'))}
     else note(action)
    }
   }
   function move(x,y){
    if(!hand)return
    if(step===1){
     const {x:a,y:b}=hand,len=Math.ceil(Math.hypot(x-a,y-b)/18)
     for(let j=1;j<=len&&step===1;j++)whisk(mix(a,x,j/len),mix(b,y,j/len))
    }else if(step===2){
     const d=flip||bake?1:0
     travel=cap(((d?y:x)-A[d])/(B[d]-A[d]))
    }
    if(hand){hand.x=x;hand.y=y}
   }
   function cancel(){hand=null;armed=false;travel=0}
   function up(x,y){
    if(!hand)return
    const s=step
    move(x,y)
    if(!hand||step!==s)return
    if(!step){
     const {j,ox,oy}=hand
     if(near(x,y,[ox,oy],33)||abs(x-300)<136&&y<232&&y>60)addFood(j,x,y)
     else{idle=5;note(tr('Drop it in the bowl or tap it.','拖进碗里，或轻点食材。'))}
    }else if(step===2){
     if(travel>.62||near(x,y,B,56))next()
     else{travel=0;note(tr('Now tap the star','再点星星'))}
    }
    hand=null
   }
   function key(k){
    const j=arrows.indexOf(k),enter=k==='Enter'||k===' '
    if(step===3)return false
    if(!step){
     if(/^[1-4]$/.test(k)&&+k<=n){cancel();addFood(+k-1)}
     else if(j>=0){index=(index<0?(j===0||j===3?n-1:0):(index+(j===0||j===3?n-1:1))%n);note(list[order[index]].name+' · '+add(added))}
     else if(enter){cancel();if(index<0)index=0;addFood(index)}
     else return false
    }else if(step===1&&j>=0){
     if(j===turn%4)whisk(...points[j])
     else note(stir+' '+['↑','→','↓','←'][turn%4])
    }else if(step===2&&(j>=0||enter)){
     if(j===goalKey||enter&&armed)next()
     else{armed=true;note(action+' '+['↑','→','↓'][goalKey])}
    }else return false
    return true
   }
   function autoplay(dt){
    if(instant||step===3)return
    clock+=dt
    if(!step){
     index=order.indexOf(added)
     if(clock>.67){clock=0;addFood(index)}
    }else if(step===1){
     if(clock>.31){clock=0;whisk(...points[turn%4])}
    }else{
     armed=clock>.46
     travel=smooth((clock-.58)/.85)
     if(clock>1.45)next()
    }
   }
   function wood(y){
    rect(0,y-6,600,360-y+6,base)
    rect(0,y,600,360-y,grad(y,360,'#ffe1a2','#eea464','#c87550'))
    rect(0,y,600,6,'#fff0bc')
    for(let u=y+29;u<360;u+=33){
     rect(0,u,600,3,'#a549404f');rect(0,u+3,600,2,'#fff9cb80')
     for(let j=0;j<7;j++)rect((u*29+109*j)%620-15,u-18+j%4,20+j*6,3,j%2?'#d3754c70':'#ffe7a968',3)
    }
    for(const x of [10,500]){
     rect(x,y+2,90,360-y,'#fff0c7')
     for(let j=0;j<5;j++)rect(x+j*20,y+2,10,360-y,'#f459647f')
     for(let v=y+5;v<360;v+=20)rect(x,v,90,10,'#e6415b75')
    }
   }
   function actors(cheer){
    for(const d of [-1,1]){
     const h=cheer&&!instant?abs(sin(5*t+d*.3))*12:0
     const u=300+d*(step===1?215:193)
     pilot(u,226-h,2.45,cheer?'cheer':'idle',-d,d>0)
     if(cheer){heart(u+24*d,86-h,4,base);heart(u+24*d,85-h,3.3,ruby)}
    }
   }
   function label(txt,x,y,w,ink=milk){
    rect(x-w/2,y-20,w,42,base,16);rect(x-w/2+3,y-17,w-6,35,plum,13)
    fitInk(txt,x,y,w-22,21,ink)
   }
   function header(title){
    rect(26,6,548,48,base,16);rect(29,9,542,42,sun,13);rect(31,11,538,38,plum,11)
    prop(57,30,38);fitInk(name,164,30,170,22,milk)
    rect(257,17,2,26,'#ffd57980')
    fitInk(title,387,30,232,21,sun)
    for(let j=0;j<3;j++){
     dot(524+16*j,30,6,j<step?mint:j===step?sun:'#b7717d')
     if(j===step)dot(524+16*j,30,3,plum)
    }
   }
   function bowl(){
    oval(300,224,125,13,'#71354263')
    rect(245,205,110,20,base,10);rect(249,208,102,12,pool,7)
    c.save();c.beginPath();c.rect(180,139,240,100);c.clip()
    oval(300,145,109,76,base);oval(300,145,104,71,jade);oval(286,145,90,65,pool)
    c.restore()
    for(const d of [-1,1])for(let j=1;j<=3;j++)star(300+24*j*d,190-3*j,4+j*.6,milk)
    heart(300,190,5,base);heart(300,188,4,ruby)
    oval(300,139,115,39,base);oval(300,139,110,34,mint);oval(300,138,103,27,jade)
    oval(300,142,99,23,added?batter:cream)
    for(let j=0;j<added;j++){
     if(fly?.j===j)continue
     const u=300+(j-(added-1)/2)*40
     oval(u,143,19,10,flavors[list[j].item]);oval(u-6,138,6,3,foam)
     for(let a=0;a<3;a++)dot(u+16-a*5,143+a*4,3,flavors[list[j].item])
    }
    if(hand){oval(300,138,91,20,'#fffef34d');star(300,138,16,sun)}
   }
   function shelf(){
    const hint=api.easy||idle>4||warning>0
    for(let j=0;j<n;j++){
     const a=order[j],x=xAt(j),used=a<added,lit=hint&&a===added,err=wrong===j&&warning>0
     if(lit)glow(x,284,93,'#ffdd50')
     rect(x-64,234,128,118,base,14);rect(x-60,238,120,110,used?jade:err?ruby:lit?sun:j===index?pool:'#e59b64',10)
     if(used){
      dot(x,278,24,mint);line(x-11,278,x-2,287,jade,6);line(x-2,287,x+12,268,jade,6)
     }else{
      rect(x-56,242,112,102,milk,9)
      if(hand?.j!==j)ingredients[a](x,278,67,err?.11*sin(t*28):0)
      dot(x-40,257,12,base);fitInk(j+1,x-40,257,21,16,milk)
      if(lit)star(x+40,256,9,plum)
     }
     fitInk(list[a].name,x,326,106,20,used?milk:base)
    }
    if(hand)ingredients[order[hand.j]](hand.x,hand.y-15,76,-.17)
   }
   function swirl(dt){
    const v=191
    oval(300,219,168,115,'#56254368')
    for(const [r,h,k] of [[161,129,base],[156,124,jade],[153,118,pool],[147,111,mint],[139,105,base],[134,100,cream],[129,95,batter]])oval(300,v,r,h,k)
    spoon=instant?turn:mix(spoon,turn,min(1,dt*11))
    for(let j=0;j<3;j++){
     for(let a=0;a<18;a++){
      const b=a/11+spoon*PI/2+j*2*PI/3,r=48+a*2.5
      oval(300+r*cos(b),v+.72*r*sin(b),6+a*.15,5,j%2?'#fff8da99':'#e5844c78')
     }
    }
    for(let j=0;j<n;j++){
     const a=j*2*PI/n+spoon*PI/2,r=69*(1-turn/turns)
     oval(300+r*cos(a),v+r*.74*sin(a),14-turn,9-turn*.52,flavors[list[j].item])
    }
    const a=(spoon-2)*PI/2,x=300+67*cos(a),y=v+48*sin(a)
    line(x,y,x+51,y-74,base,18);line(x,y,x+51,y-74,tea,11);line(x-1,y-2,x+49,y-74,hot,4)
    at(x,y,1,()=>{oval(0,0,18,25,base);oval(0,0,14,21,hot);oval(0,2,10,15,tea);oval(-3,-4,3,7,cream)},.58)
    points.forEach(([u,w],j)=>{
     const hot=j===turn%4,full=j<turn%4
     if(hot)glow(u,w,54,'#ffcc45')
     dot(u,w,hot?29:21,base);dot(u,w,hot?25:17,hot?sun:full?mint:plum)
     star(u,w,hot?17:10,hot?plum:milk)
     if(hot)star(u,w,10,milk)
    })
    label(tr('Stir','搅拌')+'  '+turn+' / '+turns,300,333,181)
   }
   function dish(x,y,s=1){
    at(x,y,s,()=>{
     oval(0,11,99,28,'#47203250');oval(0,0,99,31,base);oval(0,0,94,26,pool)
     oval(0,-4,91,23,foam);oval(0,-5,72,16,'#ffd494')
     oval(0,-4,67,13,cream)
    })
   }
   function finishStep(){
    const z=travel
    if(flip){
     oval(300,266,132,23,'#5e274858')
     line(371,221,484,186,base,30);line(371,221,484,186,tea,20);line(402,207,467,187,hot,6)
     for(const [y,r,h,k] of [[219,120,55,base],[214,116,53,'#756282'],[205,119,51,base],[205,111,44,'#a8a4bb'],[205,105,39,'#453857']])oval(300,y,r,h,k)
     if(garnish){
      const q=instant?0:z
      at(300,193-66*q,1,()=>prop(0,0,184,wonky?-.18:0,0),-.08+.16*q,max(.15,abs(cos(q*PI))*(.62+.28*q)))
     }else if(item==='pancake'){
      at(300,197-z*58,1,()=>{
       oval(0,0,77,34,tea);oval(0,-4,76,33,hot);oval(-3,-6,68,29,cream)
       if(wonky)for(let j=0;j<7;j++){const x=61*cos(3.7*j),y=26*sin(3.7*j);oval(x,y,23,15,hot);oval(x,y-3,20,14,cream)}
       for(let j=0;j<10;j++)oval(52*cos(j*3.7),21*sin(j*2),4+j%3,3,'#eca85b')
      },-.04,max(.1,abs(cos(z*PI))))
     }else prop(300,179-64*z,106,z*PI)
    }else if(bake){
     rect(146,65,308,202,base,20);rect(152,71,296,188,'#bd424a',16)
     rect(158,76,284,36,'#ff8d67',12)
     for(const x of [184,221,378,415]){dot(x,94,13,base);dot(x,94,9,cream);line(x,94,x+4,88,tea,4)}
     rect(259,81,82,26,base,7)
     for(let j=0;j<3;j++)star(278+j*22,94,7,sun)
     rect(166,116,268,130,base,12);rect(173,122,254,115,'#762d42',10)
     for(let j=0;j<4;j++)rect(189+56*j,134,46,40,'#dc5a41',15)
     glow(300,166,98,'#ff9b32')
     const h=z*77
     rect(178,163+h,244,42,base,11);rect(182,167+h,236,34,'#9a7990',9)
     rect(187,170+h,226,17,'#ffe5b4',6)
     if(garnish)prop(300,155+h,113,wonky?-.13:0,.62+.38*z)
     else for(let j=-1;j<=1;j++)if(item==='cookie'||!j)prop(300+72*j,155+h,item==='cookie'?67:96,j*.17)
     rect(206,192+h,188,17,base,7);rect(211,196+h,178,7,cream,4)
    }else if(brew){
     dish(430,267,.79)
     poly(base,373,138,487,138,473,267,387,267)
     poly('#cfecf1',379,144,481,144,468,261,392,261)
     const h=252-z*88
     poly(batter,392-z*10,h,468+z*10,h,468,261,392,261)
     if(item==='boba')for(let j=0;j<7;j++)dot(400+10*j,252-j%2*7,6,base)
     line(394,153,402,228,foam,6)
     if(z>.25){
      const a=z*.81,x=170+156*z+68*cos(a)+56*sin(a),y=181-47*z+68*sin(a)-56*cos(a)
      line(x,y,429,h,batter,10);oval(430,h,28,6,cream)
     }
     at(170+156*z,181-47*z,1,()=>{
      oval(-49,0,33,39,base);oval(-49,0,28,34,hot);oval(-49,0,21,26,base);oval(-49,0,16,21,tea)
      poly(base,-55,-60,75,-60,53,-33,53,45,42,60,-44,60,-55,45)
      poly(mint,-49,-54,64,-54,47,-35,47,43,39,54,-39,54,-49,43)
      rect(-44,-30,86,77,batter,12)
      for(let j=0;j<4;j++)rect(14,-20+j*17,22,4,cream,3)
      rect(-37,-40,8,72,foam,4)
     },z*.81)
    }else{
     dish(430,242);dish(170,242,.83)
     prop(170+260*z,185-30*sin(z*PI),124,-.13*sin(z*PI))
    }
    const [x,y]=garnish&&flip?[412,251]:garnish&&bake?[300,202]:A,[u,v]=garnish&&flip?[412,95]:B,z0=armed?z:0
    const p=mix(x,u,z0),q=mix(y,v,z0)
    for(let j=1;j<=8;j++){
     const a=mix(p,u,j/9),b=mix(q,v,j/9)
     dot(a,b,5,base);dot(a,b,3,sun)
    }
    if(!armed){
     dot(x,y,23,base);dot(x,y,19,mint)
     at(x,y,1,()=>{line(-10,0,9,0,base,5);line(2,-8,10,0,base,5);line(2,8,10,0,base,5)},(goalKey-1)*PI/2)
    }
    glow(u,v,49,'#ffcc66');dot(u,v,24,base);dot(u,v,20,sun);star(u,v,14,plum);star(u,v,8,foam)
    label(finish||name,300,330,414)
   }
   function plated(){
    if(garnish){
     const land=instant?1:smooth(age/.56),drop=instant?1:smooth((age-.38)/.48)
     const pop=sin(land*PI),height=sin(drop*PI)
     glow(300,177,174,'#ffce62')
     at(300,185+13*pop,1,()=>{
      oval(0,13,129,98,'#5414395e')
      for(const [a,b,k] of [[128,105,base],[124,101,jade],[122,97,mint],[118,93,foam],[103,84,'#e7c495'],[100,81,cream]])oval(0,0,a,b,k)
      for(let j=0;j<26;j++){
       const q=j*PI/13
       oval(110*cos(q),88*sin(q),3,2,j%2?pool:hot)
      }
     },-.07,1-.35*pop)
     oval(300,218,79-16*pop,28-13*pop,'#68333835')
     const rot=flip?2*PI*land:0
     at(300,176-43*pop+5*height,1,()=>prop(0,0,211+17*pop+8*height,wonky?-.16:0,drop),-.06*pop,flip?max(.12,abs(cos(rot/2))):1)
     for(let j=0;j<9;j++){
      const a=j*2*PI/9+.17,r=117+14*height+5*sin(t*4+j)
      star(300+1.19*r*cos(a),178+.89*r*sin(a),7+height*5+2*cos(t*4+j),j%2?sun:foam)
     }
     label(name,300,329,420,sun)
     return
    }
    const z=instant?1:smooth(age/.62)
    glow(300,174,167,'#ffce62');dish(300,257,1.42)
    prop(300,172-36*sin(z*PI),164+14*sin(z*PI),flip?2*PI*z+(wonky?-.13:0):0)
    for(let j=0;j<10;j++){
     const a=j*2.4,r=99+18*sin(4*t+j)
     star(300+1.24*r*cos(a),172+r*sin(a),8+2*cos(3*t+j),j%2?sun:foam)
    }
    label(name,300,329,420,sun)
   }
   function draw(time,dt=.016){
    if(instant)dt=0
    if(auto)autoplay(dt)
    t+=dt;idle+=dt;age+=dt;warning=max(0,warning-dt)
    rect(0,0,600,360,'#3a183d41')
    actors(step===3||!!fly);wood(step===1?197:185)
    if(step===0){bowl();shelf();label(add(added),300,79,285,sun)}
    else if(step===1)swirl(dt)
    else if(step===2)finishStep()
    else plated()
    if(fly){
     fly.z=cap(fly.z+dt*3.15)
     const {x,y,j,z}=fly
     ingredients[j](mix(x,300,z),mix(y,144,z)-77*sin(z*PI),58*(1-z*.72),z*.61)
     if(z>=1)fly=null
    }
    header([tr('Ingredients','配料')+'  '+added+' / '+n,stir,action,tr('Ready!','做好啦！')][step])
    if(step===3&&!won&&(instant||age>1.13)){won=true;api.win()}
   }
   function tableau(time,end){
    t=age=instant?2.1:max(0,time)
    step=end?3:0;added=end?n:0
    rect(0,0,600,360,'#3a183d41');actors(end);wood(185)
    if(end){plated();return}
    bowl()
    for(let j=0;j<n;j++){
     const x=300+(j-(n-1)/2)*115,delay=j*.23
     const u=instant?1:smooth((t-delay)/.55)
     dish(x,309,.58)
     ingredients[j](x,274-60*(1-u)-16*sin(u*PI),80*u,.1*sin(t*3+j))
    }
    label(place,300,38,282,sun)
    for(const d of [-1,1])star(300+d*110,109,8+2*cos(3*t+d),sun)
   }
   return {draw,tap,move,up,key,cancel,solvedView:draw,finished:()=>won,tableau}
  }
  function preview(){
   let demo
   return (t,dt)=>{
    if(!demo||demo.finished())demo=kitchenGame(gameAPI(),true)
    stage(g.id,t,i);worldInk(t);demo.draw(t,dt)
   }
  }
  let photo
  function kitchenCameo(t,end=false){
   stage(g.id,t,i);worldInk(t,true)
   if(!photo)photo=kitchenGame(gameAPI())
   photo.tableau(t,end);keepsake(instant?0:t,end)
  }
  return {...card,cameo:kitchenCameo,tip:cue,goal:help,timed:false,directed:true,preview,build:api=>kitchenGame(api)}
 }
 // An accident and the other person's response are one story, with a single
 // object that travels from their hands to the ground and back again.
 // A single shared snack. Existing balance rounds and album steps stay intact.
 if(mode==='share'&&p.challenge?.twist==='portion'){
  const {kind='equal',who='both'}=p.sharing||{}
  const {rounds,pace}=p.challenge
  const bigger=kind==='larger',save=kind==='save',guest=who==='sender'?1:0
  const loose=['fries','popcorn','icecream','noodles'].includes(item)
  const zh=/[\u3400-\u9fff]/.test(name+place),tr=(a,b)=>zh?b:a
  const people=[trimLabel(String(d.to||'').trim()||tr('Recipient','收礼人'),13),trimLabel(String(d.from||'').trim()||tr('Sender','送礼人'),13)]
  const ink='#411f38',paper='#fff7dc',peach='#ffc395',berry='#d44859',mint='#84eed0'
  const tint=[mint,'#ffabb1'],plate=j=>91+418*j,board=j=>233+134*j
  const target=[0,1].map(j=>rounds+(bigger&&j===guest?2:0))
  const recipe=j=>save&&j===guest?tr('Save','留好'):bigger?j===guest?tr('Larger','大份'):tr('Smaller','小份'):tr('Half','一半')
  const cue=loose?tr('Tap a bowl to fill it. Match the counts.','轻点小碗，按数量分好。'):tr('Trace the cut from 1, or tap each dot.','从 1 开始滑动，或依次轻点圆点。')
  const help=cue+' '+(instant?tr('Tap the matching plate to serve.','轻点同色的盘子上菜。'):tr('Tap the named portion. Tap again when it reaches the plate.','轻点送出，滑到盘子上时再点一次。'))+
   (save?tr(' Fold the saved portion into a parcel.',' 把留下的那份包好。'):'')+tr(' Use arrows to choose a bowl or plate and Enter to act.',' 方向键选碗或盘子，回车键确认。')
  // Project only the local food sprite onto a sloping cut. Weight by opacity
  // so a hole in a doughnut or the narrow end of a slice does not count.
  const slope=(arrangement%2?-1:1)*(.1+arrangement%5*.032)
  const ratio=bigger?(guest===0?.65:.35):.5,centers=[-43,43]
  let offset=(ratio-.5)*174
  if(!loose&&typeof document.createElement==='function'){
   const old=c
   try{
    const tile=document.createElement('canvas')
    tile.width=tile.height=128
    const cx=tile.getContext('2d')
    if(cx?.getImageData){
     c=cx;prop(64,64,108);c=old
     const rgba=cx.getImageData(0,0,128,128).data
     const sums=Array(257).fill(0)
     let total=0
     for(let j=0;j<16384;j++){
      const v=rgba[j*4+3],x=j%128-63.5,y=floor(j/128)-63.5
      sums[128+round(x-slope*y)]+=v;total+=v
     }
     if(total){
      let n=0,k=0
      while(n<total*ratio)n+=sums[k++]
      const scale=196/108
      offset=(k-128.5)*scale
      for(let j of [0,1]){
       const group=j?sums.slice(k):sums.slice(0,k)
       const mass=group.reduce((a,b)=>a+b,0)
       if(mass)centers[j]=scale*group.reduce((a,b,z)=>a+b*(z+(j?k:0)-128),0)/mass
      }
     }
    }
   }catch{}finally{c=old}
  }
  const marks=Array.from({length:rounds+2},(_,j)=>{
   const y=84+182*j/(rounds+1)
   return [300+offset+slope*(y-175),y]
  })
  function chip(x,y,w,label,color=paper,size=19){
   rect(x-w/2,y-17,w,36,ink,12)
   fitInk(label,x,y+1,w-13,size,color)
  }
  function plateArt(x,y,r,color){
   oval(x,y+6,r+2,r*.73,ink);oval(x,y,r,r*.74,paper)
   oval(x,y,r-6,r*.74-6,color);oval(x,y,r-11,r*.74-11,paper)
   oval(x,y+2,r-20,(r-20)*.61,'#f8daba')
  }
  function spoonful(x,y,k){
   at(x,y,1,()=>{
    if(item==='fries'){
     rect(-6,-23,13,46,ink,3);rect(-4,-21,9,42,'#ed872e',2)
     rect(-4,-21,7,38,sun,2);rect(-3,-19,3,33,paper)
    }else if(item==='noodles'){
     for(let j=0;j<4;j++){oval(0,5-4*j,13-j,6,ink);oval(0,5-4*j,11-j,4,sun)}
    }else if(item==='icecream') {
     dot(0,0,15,ink);dot(0,0,12,({brown:'#b36c54',green:'#9bd87b',yellow:'#ffd365',white:paper,purple:'#ccb0ff',blue:'#8de3fa'})[p.color]||'#ff9fbd');dot(-4,-4,4,paper)
    }else for(const [a,b] of [[-6,3],[6,2],[0,-5]]){
     dot(a,b,9,ink);dot(a,b,7,paper);dot(a+2,b+2,4,sun)
    }
   },(k%3-1)*.18)
  }
  function piece(j,x,y,q,n){
   at(x,y,q,()=>{
    if(loose){
     plateArt(0,0,53,tint[j])
     for(let k=0;k<n;k++)spoonful((k-(n-1)/2)*min(24,74/max(1,n-1)),(k%2)*10-7,k)
    }else{
     c.save();c.translate(-centers[j],0);c.beginPath()
     c.moveTo(offset-slope*130,-130);c.lineTo(offset+slope*130,130)
     c.lineTo(j?150:-150,130);c.lineTo(j?150:-150,-130);c.closePath();c.clip()
     prop(0,0,196);c.restore()
    }
   })
  }
  function meal(api,auto=false,photo=false){
   let stageNo=0,next=0,amount=[0,0],active=save?1-guest:guest,focus=0,age=0,clock=0
   let prev=null,moving=false,passed=[false,false],tries=0,wrong=0,fold=0,done=false,last='',pour=null
   if(photo){stageNo=3;passed=[true,true];done=true;fold=2;amount=target.slice()}
   const say=s=>{if(!auto&&s!==last){last=s;api.say(s)}}
   const fail=()=>{tries++;wrong=.8}
   const assisted=()=>api.easy||tries>=2||age>9
   const reset=()=>{tries=wrong=age=clock=0;moving=false;prev=null;focus=0}
   const finish=()=>{if(!done){done=true;stageNo=3;reset();api.win()}}
   const start=()=>{stageNo=1;reset();focus=active;pour=null}
   const time=()=>({brisk:1.24,steady:1.55,relaxed:1.94})[pace]||1.55
   const progress=()=>!moving?0:assisted()?min(1,clock/time()):1-abs((clock/time())%2-1)
   const close=()=>progress()>=(api.easy||tries?.67:.77)
   function serve(){
    if(!moving&&focus!==active){fail();return}
    if(!instant&&!moving){moving=true;clock=0;wrong=0;return}
    if(!instant&&!close()){fail();return}
    passed[active]=true
    if(!instant)api.fx(plate(active),199,mint)
    if(passed[1-active]){
     if(save){stageNo=2;reset();focus=guest}
     else finish()
    }else{active=1-active;reset();focus=active}
   }
   function fill(j){
    if(amount[j]===target[j]){fail();return}
    const n=amount[j]++
    wrong=0
    if(!instant)pour={j,n,age:0}
    if(amount.every((z,k)=>z===target[k]))start()
   }
   function trace(x,y,dragging=false){
    // Catch all crossed dots, including when the device coalesces an entire swipe.
    const [a,b]=prev||[x,y],dx=x-a,dy=y-b
    const before=next
    while(next<marks.length){
     const [u,v]=marks[next],q=cap(((u-a)*dx+(v-b)*dy)/max(1,dx*dx+dy*dy))
     if(Math.hypot(u-a-dx*q,v-b-dy*q)>(assisted()?34:25))break
     next++
     if(!instant)api.fx(u,v,sun)
    }
    if(next===marks.length)start()
    else if(next!==before){prev=[x,y];wrong=0}
    else if(!dragging)fail()
    else prev=[x,y]
   }
   function wrap(j){
    if(j!==guest){fail();return}
    clock=wrong=0
    if(!instant)api.fx(plate(guest),205,sun)
    if(++fold===2)finish()
   }
   function tap(x,y){
    if(done)return
    focus=x>=300?1:0
    if(stageNo===0){
     if(loose)fill(focus)
     else {prev=null;trace(x,y)}
    }else if(stageNo===1)serve()
    else wrap(focus)
   }
   function move(x,y){if(prev&&stageNo===0&&!loose)trace(x,y,true)}
   function up(){prev=null}
   function key(k){
    if(done)return false
    if(k==='ArrowLeft'||k==='ArrowRight')focus=k==='ArrowLeft'?0:1
    else if(k==='Enter'||k===' '||k==='ArrowDown'&&!stageNo&&!loose){
     if(!stageNo){if(loose)fill(focus);else trace(...marks[next])}
     else if(stageNo===1)serve()
     else wrap(focus)
    }else return false
    return true
   }
   function hint(){
    if(done)return save?tr('Saved for ','留给')+people[guest]:tr('One for each of you','一人一份')
    if(!stageNo)return loose?wrong?tr('That bowl is full. Try the other one.','这碗满了，换另一碗。'):cue:
     next||wrong?tr('Follow the cut to ','沿切线滑到 ')+(next+1):cue
    if(stageNo===2)return (fold?tr('Seal the parcel for ','封好这份，送给'):tr('Tap the box for ','轻点餐盒，留给'))+people[guest]
    if(instant)return tr('Tap the plate for ','轻点盘子，送给')+people[active]
    if(!moving)return (wrong?tr('First serve ','先送给'):tr('Tap to slide to ','轻点送给'))+people[active]
    return close()?tr('Tap to catch!','快点接住！'):wrong?tr('Wait for the plate to light up','等盘子亮起'):tr('Catch it on the plate','滑到盘子上再接住')
   }
   function previewStep(){
    if(!stageNo&&clock>.53){
     clock=0
     if(loose)fill(amount[0]<target[0]&&(amount[1]>=target[1]||amount[0]<=amount[1])?0:1)
     else trace(...marks[next])
    }else if(stageNo===1&&(moving?progress()>.9:clock>.75))serve()
    else if(stageNo===2&&clock>.83){clock=0;wrap(guest)}
   }
   function draw(t,dt){
    if(instant){t=0;if(auto)dt=0}
    age+=dt;clock+=dt;wrong=max(0,wrong-dt)
    if(auto&&!done&&dt)previewStep()
    const message=hint()
    say(message)
    // The location behind the table remains the actual gift backdrop.
    rect(0,0,600,155,'#36173146')
    for(let j=0;j<2;j++){
     const x=plate(j),happy=passed[j],reach=stageNo===1&&active===j?progress():0
     dockPilot(x,151,1.75,j?-1:1,!!j,0,happy?.6:0,reach,happy?1:0)
     bits[j]?.draw?.(j?565:35,103,48)
    }
    rect(0,133,600,227,ink);rect(0,138,600,222,'#f3ae84')
    for(let j=0;j<15;j++)rect(j*42,138,20,222,'#c33e5544')
    for(let j=0;j<6;j++)rect(0,144+j*42,600,20,'#c33e5544')
    rect(162,52,276,243,ink,27);rect(166,56,268,234,'#b85840',22)
    rect(166,56,268,227,'#ffca80',22)
    for(let k=0;k<7;k++){
     rect(180+k*36,62,2,215,'#c46c4645')
     rect(190+k*36,80+k*13,3,70,'#ffedb361')
    }
    for(let j of [-1,1])for(let k of [-1,1]){
     const x=300+j*120,y=170+k*97
     dot(x,y,5,'#ac5b43');dot(x-1,y-1,3,'#f3a957')
    }
    chip(300,27,256,name,sun,22)
    for(let j=0;j<2;j++){
     const x=plate(j),aim=stageNo===1&&active===j,catchIt=aim&&close()
     chip(x,27,144,people[j],tint[j],19)
     if(aim||stageNo===2&&j===guest)glow(x,205,93,'#ffdb65')
     plateArt(x,205,73,catchIt?mint:aim?sun:tint[j])
     if(aim&&!passed[j]){
      for(let k=0;k<12;k++)dot(x+45*cos(k*PI/6),204+30*sin(k*PI/6),3,catchIt?mint:berry)
     }
     if(!stageNo)chip(x,279,125,recipe(j),tint[j],18)
     if((stageNo===1||!stageNo&&loose||stageNo===2)&&focus===j&&!moving){
      const a=stageNo===2||instant&&stageNo===1?plate(j):board(j)
      const h=stageNo===2?145:instant&&stageNo===1?145:stageNo===1?84:182
      poly(ink,a-13,h-7,a,h+9,a+13,h-7)
      poly(sun,a-7,h-4,a,h+4,a+7,h-4)
     }
    }
    if(!stageNo&&!loose){
     prop(300,175,196)
     const [a,b]=marks[0],[x,y]=marks.at(-1)
     line(a,b,x,y,paper,5)
     for(let j=0;j<19;j++)dot(mix(a,x,j/19),mix(b,y,j/19),2,ink)
     if(next)line(a,b,...marks[next-1],berry,5)
     for(let j=0;j<marks.length;j++){
      const [u,v]=marks[j],r=j===next?16:11
      if(j===next)glow(u,v,31,sun)
      dot(u,v,r+3,ink);dot(u,v,r,j<next?mint:j===next?sun:paper)
      fitInk(j+1,u,v+1,r*1.6,r+5,ink)
     }
    }else if(!stageNo){
     prop(300,122,130)
     for(let j=0;j<2;j++){
      piece(j,board(j),222,1,amount[j]-(pour?.j===j?1:0))
      chip(board(j),270,103,amount[j]+' / '+target[j],tint[j])
     }
    }else{
     for(let j=0;j<2;j++){
      const z=passed[j]?1:j===active?progress():0
      const x=mix(board(j),plate(j),z),y=mix(170,202,z)-14*sin(z*PI)
      if(save&&j===guest&&passed[j]){
       rect(x-59,152,118,91,ink,10);rect(x-55,156,110,83,'#cf8061',8)
       rect(x-48,162,96,70,'#9e5141',8)
      }
      if(!(save&&j===guest&&fold))piece(j,x,y,loose?1-z*.18:.73-z*.21,amount[j])
      if(!passed[j])chip(board(j),254,121,people[j],tint[j],18)
      if(passed[j])heart(plate(j),268,3.1,berry)
     }
     if(save&&passed[guest]){
      const x=plate(guest)
      if(fold||stageNo===2){
       rect(x-59,211,118,39,ink,9);rect(x-56,214,112,32,peach,7)
       if(fold){
        rect(x-59,152,118,76,ink,8);rect(x-56,155,112,69,peach,6)
        rect(x-52,159,104,4,paper)
        rect(x-56,186,112,12,berry)
       }
       rect(x-8,fold?155:214,16,fold?91:32,berry)
       if(done){
        for(let d of [-1,1]){
         oval(x+d*14,193,14,12,ink);oval(x+d*14,193,11,9,berry);oval(x+d*14,193,6,4,peach)
        }
        heart(x,193,3.7,paper)
       }
      }
     }
     if(stageNo===2){
      at(300,171,1,()=>{
       rect(-101,-59,202,125,ink,15);rect(-97,-55,194,117,paper,11)
       for(let k=-3;k<=3;k++)rect(k*25-8,-46,15,4,berry)
       heart(0,-13,5,berry)
       fitInk(tr('For ','送给 ')+people[guest],0,22,176,23,ink)
       rect(-63,41,126,3,peach)
      },guest?.067:-.067)
     }
     if(done){
      heart(300,139,11+sin(t*3)*.5,berry);heart(300,139,8,paper)
      fitInk(people[0]+' + '+people[1],300,202,217,21,ink)
      stardust(300,164,t,18,112,78);chip(300,243,227,place)
     }
    }
    if(pour){
     const z=cap(pour.age/.33)
     spoonful(mix(300,board(pour.j),z),mix(117,216,z)-38*sin(PI*z),pour.n)
     if((pour.age+=dt)>=.33)pour=null
    }
    chip(300,325,518,message,wrong?sun:paper,22)

   }
   return {tap,move,up,cancel:up,key,draw,solvedView:draw,finished:()=>done}
  }
  function preview(){
   let demo,rest=0
   return (t,dt)=>{
    if(!demo||rest>1.6){demo=meal(gameAPI(),true);rest=0}
    stage(g.id,instant?0:t,i);demo.draw(t,dt)
    if(demo.finished())rest+=dt
   }
  }
  let photo
  function vignette(t,finish=false){
   if(!finish||paperArt?.echo)return cameo(t,finish)
   if(!photo)photo=meal(gameAPI(),true,true)
   stage(g.id,instant?0:t,i);photo.draw(t,0)
  }
  return {...card,tip:cue,goal:help,timed:!instant,directed:true,worldInk:null,cameo:vignette,preview,build:api=>meal(api)}
 }

 if(mode==='recover'&&p.recovery){
  const {helper,cause}=p.recovery
  const sender=helper==='sender',bbq=p.id===130
  const zh=/[\u3400-\u9fff]/.test(name+place+p.recovery.reply),tr=(en,cn)=>zh?cn:en
  const coal='#331e3a',cream='#fff5d0',mint='#96edd3',fire='#ff8c43'
  const recoverTip=tr('Tap a footprint to reach '+name+'.','点脚印，去捡'+name+'。')
  const returnTip=tr('Bring it to the waving hand.','送到挥手的人身边。')
  // A care step exists only when explicitly directed by the verified recovery.
  const care=p.recovery.care,careAct=care?.act,wipe=careAct==='wipe',wrap=careAct==='wrap'
  const snow=wipe&&/snow|frost|slush|雪|霜/i.test(care.source)
  const dust=wipe&&/dirt|dust|sand|mud|soil|grit|gravel|沙|泥|尘|土/i.test(care.source)
  const wet=wipe&&/water|rain|wet|dry|puddle|drops|水|雨|湿/i.test(care.source)
  const careTip=wipe?(snow?tr('Wipe off the snow.','擦掉积雪。'):dust?tr('Brush off the dirt.','掸掉泥沙。'):wet?tr('Wipe away the drops.','擦掉水珠。'):tr('Wipe it clean.','擦干净。')):
   wrap?tr('Wrap it up.','包好它。'):tr('Fit the two pieces together.','把两半拼好。')
  const careKeys=tr(' Drag or tap, or use arrows and Enter.','拖动或轻点，也可用方向键和回车键。')
  function parcel(a,b,w,r=0){
   at(a,b,w/100,()=>{
    rect(-49,-35,98,77,coal,8);rect(-45,-31,90,68,'#c05f57',6)
    rect(-49,-35,98,65,coal,8);rect(-45,-31,90,57,'#ffbc78',5)
    rect(-46,-28,90,5,cream)
    rect(-44,-9,88,12,ruby);rect(-6,-31,12,68,ruby)
    for(let j of [-1,1]){
     oval(j*13,-3,14,11,coal);oval(j*13,-3,11,8,ruby);oval(j*13,-3,6,3,cream)
    }
    heart(0,-3,2.9,cream)
    // A tiny illustration on the tag identifies the object inside.
    at(25,13,.95,()=>{
     rect(-16,-15,32,34,coal,4);rect(-14,-13,28,30,cream,3)
     prop(0,3,24)
    },.2)
   },r)
  }
  const returned=wrap?parcel:prop
  function careScene(api,auto,say){
   const blue='#395577',teal='#276568',gold='#ffd569',paper='#ffbe80'
   const near=(x,y,a,b)=>Math.hypot(x-a,y-b)
   const arrows=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']
   const tabs=[[154,177],[446,177],[300,278],[300,76]],keys=[1,0,2,3]
   const spots=[],joins=[false,false]
   let chosen=0,count=0,miss=0,quiet=0,finish=0,held=null,pull=0,focus=0,snap=null,cloth=null
   const assisted=()=>api.easy||miss>=2||quiet>5
   // Pick sites on ink, even when the object is a custom 12 x 12 drawing.
   if(wipe){
    let pixels
    try{
     const tile=document.createElement('canvas')
     tile.width=tile.height=80
     const ctx=tile.getContext('2d')
     if(paintSceneInk(ctx,sceneInk,40,40,68))pixels=ctx.getImageData(0,0,80,80).data
    }catch{}
    for(const [dx,dy] of [[0,-65],[-58,-34],[56,-32],[-12,0],[-54,42],[56,36],[7,69]]){
     let x=300+dx,y=177+dy
     if(pixels){
      let best=Infinity,a=x,b=y
      for(let n=0;n<6400;n++)if(pixels[n*4+3]>120){
       const u=300+(n%80-39.5)*3,v=177+(floor(n/80)-39.5)*3
       const dist=(u-x)**2+(v-y)**2
       if(dist<best&&!spots.some(o=>near(o.x,o.y,u,v)<32)){a=u;b=v;best=dist}
      }
      if(!Number.isFinite(best)&&spots.length>=3)continue
      x=a;y=b
     }
     spots.push({x,y,gone:false})
    }
   }
   const total=wipe?spots.length:wrap?5:2
   const cue=()=>finish?tr('Ready to return!','可以送回去了！'):wipe?tr('Swipe or tap the marks','滑动或轻点污点'):
    wrap?count===4?tr('Tap the parcel to tie it','轻点纸包，系上丝带'):tr('Fold the gold flap in','把金色纸边向里折'):
    held?tr('Move it into the outline','把它移到轮廓中'):tr('Drag a piece or tap it, then tap the outline','拖动碎片，或选中后点轮廓')
   function score(a,b){
    count++;quiet=miss=0;held=null;pull=0
    if(!auto&&!instant)api.fx(a,b,gold)
    if(count===total){finish=instant?.24:.81;snap=null;cloth=null}
   }
   function clearSpot(j){
    const o=spots[j]
    if(o.gone)return
    o.gone=true;score(o.x,o.y)
    if(count<total)chosen=spots.findIndex(q=>!q.gone)
   }
   function stroke(x,y){
    const a=cloth?.x??x,b=cloth?.y??y,dx=x-a,dy=y-b
    const w=assisted()?44:27
    for(let j=0;j<spots.length;j++){
     const o=spots[j],z=cap(((o.x-a)*dx+(o.y-b)*dy)/max(1,dx*dx+dy*dy))
     if(near(o.x,o.y,a+z*dx,b+z*dy)<w)clearSpot(j)
    }
    if(!finish)cloth={x,y}
   }
   const home=j=>[300+(j?43:-43),177]
   const loose=j=>[300+(j?170:-170),177+(j?21:-21)]
   function attach(){
    joins[focus]=true
    score(...home(focus));focus=1-focus;snap=null
   }
   function tap(x,y){
    if(finish)return
    if(wipe){
     cloth=null
     const before=count
     stroke(x,y)
     if(before===count)miss++
    }else if(wrap){
     if(count===4){if(near(x,y,300,177)<109)score(300,177);else miss++;return}
     const [a,b]=tabs[count]
     if(near(x,y,a,b)<(assisted()?92:63))held={x,y}
     else miss++
    }else{
     if(snap&&near(x,y,...home(focus))<(assisted()?105:74)){attach();return}
     const j=x<300?0:1
     if(!joins[j]&&near(x,y,...loose(j))<100){
      focus=j;snap=true;held={x,y};quiet=0
     }else if(assisted()&&!joins[j]&&near(x,y,...home(j))<85){focus=j;attach()}
     else miss++
    }
   }
   function move(x,y){
    if(finish)return
    if(wipe){if(cloth)stroke(x,y);return}
    if(!held)return
    if(wrap){
     const [a,b]=tabs[count]
     pull=cap(((x-held.x)*Math.sign(300-a)+(y-held.y)*Math.sign(177-b))/79)
    }else{
     const [a,b]=loose(focus)
     held.pos=[cap(a+x-held.x,65,535),cap(b+y-held.y,112,244)]
    }
   }
   function cancel(){held=cloth=null;pull=0}
   function up(x,y){
    if(finish)return
    if(Number.isFinite(x)&&Number.isFinite(y))move(x,y)
    if(held){
     if(wrap){
      if(pull>.36||!Number.isFinite(x)||near(x,y,held.x,held.y)<15)score(300,177)
      else miss++
     }else if(held.pos&&near(...held.pos,...home(focus))<(assisted()?84:51))attach()
     else if(held.pos&&near(...held.pos,...loose(focus))>18)miss++
    }
    cancel()
   }
   function keypress(k){
    const i=arrows.indexOf(k),enter=k==='Enter'||k===' '
    if(i<0&&!enter)return false
    if(finish)return true
    cancel()
    if(wipe){
     if(enter)clearSpot(chosen)
     else do{chosen=(chosen+spots.length+(i===0||i===2?-1:1))%spots.length}while(spots[chosen].gone)
    }else if(wrap){
     if(enter||i===keys[count])score(300,177)
     else miss++
    }else if(enter)attach()
    else{
     const j=i===0||i===2?0:1
     if(!joins[j]){focus=j;snap=true}
    }
    return true
   }
   function frost(x,y,j){
    const white='#fffeec',edge=snow?'#6aabd2':dust?'#693441':'#246987'
    if(wet&&!snow&&!dust){
     for(const [r,col] of [[16,coal],[13,'#58daf4']]){
      poly(col,x,y-r*1.5,x-r,y+3,x+r,y+3);dot(x,y+4,r,col)
     }
     oval(x-5,y+4,3,7,white);dot(x+5,y+11,2,cream)
    }else if(dust&&!snow){
     at(x,y,1,()=>{
      for(const [pad,col] of [[3,edge],[0,'#995538']]){
       for(const [a,b,r] of [[-8,-7,8],[4,1,12],[1,12,5],[13,-6,5],[-14,8,3],[16,11,2]])dot(a,b,r+pad,col)
      }
      rect(-9,-10,6,3,'#e6ab68');rect(6,-1,5,4,'#673433')
     },j*2)
    }else{
     const fill=snow?white:'#85c6cd'
     at(x,y,j%2?.89:1,()=>{
      for(const [pad,color] of [[3,edge],[0,fill]])for(const [a,b,r] of [[-11,2,9],[10,3,10],[1,-4,12],[0,4,10]])dot(a,b,r+pad,color)
      rect(-12,7,27,4,snow?'#c5e6ff':edge);star(3,-3,7,snow?'#89cdf2':white)
     },.13*(j%3-1))
    }
   }
   function parcelArt(){
    if(finish)return parcel(300,177,208)
    const folded=k=>count>k?1:k===count?pull:0
    rect(184,91,232,172,coal,10);rect(188,95,224,164,'#f5d49f',7)
    if(count<4)prop(300,177,143)
    for(let j=0;j<4;j++){
     const [x,y]=tabs[j],u=folded(j),side=j<2?j?1:-1:j===2?1:-1
     const dx=j<2?side:0,dy=j<2?0:side
     const col=count===j?gold:u>=1?j%2?'#ed9466':paper:'#d7a16b'
     const a=300+dx*109,b=177+dy*80,r=j<2?77:109
     const end=mix(j<2?61:25,j<2?-120:-102,u)
     poly(coal,a+dy*r,b-dx*r,a-dy*r,b+dx*r,a+dx*end,b+dy*end)
     poly(col,a+dy*(r-5),b-dx*(r-5),a-dy*(r-5),b+dx*(r-5),a+dx*end*.93,b+dy*end*.93)
     if(count===j){
      const fx=mix(x,300,u),fy=mix(y,177,u)
      dot(fx,fy,23,coal);dot(fx,fy,19,gold)
      for(const h of [-1,1])line(fx+dx*5+dy*h*8,fy+dy*5-dx*h*8,fx-dx*5,fy-dy*5,coal,5)
     }
    }
    if(count===4){dot(300,177,30,coal);dot(300,177,25,cream);heart(300,177,4.5,ruby)}
   }
   function joinArt(){
    if(finish)return prop(300,177,188)
    c.save();c.globalAlpha=.24;prop(300,177,188);c.restore()
    for(let j=0;j<2;j++){
     const side=j?1:-1,joined=joins[j]
     const [u,v]=joined?home(j):j===focus&&held?.pos?held.pos:loose(j)
     if(!joined){
      const [a,b]=home(j)
      for(let k=0;k<12;k++)dot(a+38*cos(k*PI/6),b+73*sin(k*PI/6),3,focus===j?gold:cream)
      if(j===focus){glow(u,v,75,'#ffcc58');star(u,v-78,8,gold)}
     }
     at(u-side*43,v,1,()=>{
      c.beginPath();c.moveTo(0,-118)
      for(const [x,y] of [[0,-55],[-14,-30],[9,-10],[-8,7],[10,28],[0,54],[0,118]])c.lineTo(x,y)
      c.lineTo(125*side,118);c.lineTo(125*side,-118);c.closePath();c.clip()
      prop(0,0,188)
     })
    }
   }
   function draw(t,dt){
    quiet+=dt
    if(auto&&!finish){
     const phase=cap(quiet/(wipe?.56:wrap?.81:1.19))
     const ease=.5-.5*cos(PI*cap(phase*1.32-.16))
     if(wipe){
      const last=spots[chosen-1]||{x:455,y:225},mark=spots[chosen]
      cloth={x:mix(last.x,mark.x,ease),y:mix(last.y,mark.y,ease)}
     }else if(wrap)pull=ease
     else held={pos:home(focus).map((v,i)=>mix(loose(focus)[i],v,ease))}
     if(phase===1)keypress('Enter')
    }
    rect(0,0,600,360,'#26133799')
    rect(14,8,572,345,coal,22);rect(19,13,562,335,'#fcba76',18)
    rect(23,17,554,327,coal,17)
    rect(30,50,540,252,wrap?teal:blue,12)
    for(let j=0;j<18;j++)for(let k=0;k<8;k++)dot(45+j*30,70+k*30,2,'#fff8d429')
    fitInk(name+'  ·  '+careTip,249,31,416,20,cream)
    fitInk(count+' / '+total,515,31,82,20,mint)
    const text=cue()
    fitInk(text,300,325,517,21,finish?mint:cream)
    say(text)
    if(wipe){
     prop(300,177,204)
     for(const [j,o] of spots.entries())if(!o.gone){
      if(j===chosen||assisted())glow(o.x,o.y,39,'#ffe168')
      frost(o.x,o.y,j)
      if(j===chosen)for(let h=0;h<10;h++)dot(o.x+25*cos(h*PI/5),o.y+24*sin(h*PI/5),2.7,gold)
     }
     if(!finish){
      const x=cloth?cap(cloth.x,70,530):455,y=cloth?cap(cloth.y,80,272):225
      at(x,y,1,()=>{
       rect(-28,-19,56,44,coal,8);rect(-24,-15,48,36,mint,6)
       rect(-19,-9,38,3,cream);rect(-19,9,38,3,cream)
       rect(-15,-14,3,34,'#389988');rect(11,-14,3,34,'#389988')
      },-.33)
     }
    }else if(wrap)parcelArt()
    else joinArt()
    if(finish){
     stardust(300,177,t,24,136,111)
     finish=max(0,finish-dt)
     if(!finish)return true
    }
    return false
   }
   return {tap,move,up,cancel,key:keypress,draw}
  }

  const directions=tr('Move one tile at a time. Tap footprints, use arrows, or press Enter for a guided step. Tap the object when you are beside it. Cross at the bright gaps. Pick up '+name+(p.recovery.care?'. '+careTip+careKeys+' Bring':' and bring')+' it back. Tap or press Enter to hand it over when the rings meet.',
    '点脚印、用方向键或按回车走一步。到旁边点物品。从亮起的缺口穿过，捡起'+name+(p.recovery.care?'。'+careTip+careKeys+'再':'并')+'带回去。两圈重叠时点按或按回车交给对方。')
  const heat=({relaxed:1.85,steady:1.52,brisk:1.28})[p.challenge?.pace]||1.52
  const grillFood=key=>['chicken','corn','burger','skewer','steak','hotdog','shrimp'].includes(key)
  const cookout=grillFood(item)?prop:bits.find(part=>grillFood(part.item))?.draw
  const key=Array.from(name+place+p.recovery.reply).reduce((a,ch)=>(a+ch.codePointAt(0))%4093,0)
  const X=j=>57+81*j,Y=j=>105+j*63
  const position=key%2?2:3,homeRow=key%2?0:1
  const scenery=bits.filter(b=>b.draw&&b.item!==item)
  // Visiting a real second object is a choice. It opens every row of
  // the return gate. No bonus, chore or invented prop for a single item.
  const extra=scenery[0]||(pixels.length?{source:paperArt.icon.source,draw:(a,b,w)=>littleSprite(a,b,w/12,0)}:null)
  const giftRow=position===2?0:1
  const point=extra?trimLabel(extra.source,22):''
  const shortcut=extra?tr(' Optional: step on '+point+' to clear the way back.','也可以走到'+point+'旁，打开回去的通道。'):''
  const guide=String((sender?d.from:d.to)||'').trim()
  const partner=String((sender?d.to:d.from)||'').trim()
  const partnerName=partner&&!route?.solo&&!route?.own?trimLabel(partner,16):tr('your friend','对方')
  function pit(x,y,scale,t){
   at(x,y,scale,()=>{
    for(const side of [-1,1]){
     line(24*side,3,37*side,43,coal,9)
     line(24*side,3,37*side,43,'#a57967',4)
    }
    oval(0,8,56,23,coal);oval(0,7,51,20,'#b73543')
    rect(-55,-5,110,14,coal,5);oval(0,-5,56,14,coal)
    for(let i=-3;i<=3;i++){
     const off=3*cos(t*5+i)+3
     oval(i*12,-6,8,9+off,'#f05538');oval(i*12,-6,5,5+off,sun)
    }
    for(let j=-2;j<=2;j++)line(-49,-5+j*4,49,-5+j*4,'#664057',2)
    if(cookout)for(const k of [-1,1])cookout(19*k,-18,40,.5*k)
    for(let j=0;j<4;j++){
     const chance=(.38*t+j*.25)%1
     dot(31*cos(j*8)+sin(t+j)*6,-29-43*chance,4+9*chance,'#fff7e536')
    }
   })
  }
  function introduction(t,finish=false){
   t=instant?2.45:floor(t*20)/20
   stage(g.id,t,i);worldInk(t,true)
   rect(0,0,600,360,'#34122540')
   if(bbq)pit(300,134,1.28,t)
   const u=smooth((t-.42)/1.19),reach=smooth((t-.22)/1.05)
   const amt=finish?reach:0
   for(const side of [-1,1]){
    const x=300+side*(154-79*amt)
    oval(x,302,61,10,'#31152e7a')
    dockPilot(x,303-(finish?0:side>0?6*sin(u*PI):0),2.84,-side,side>0?sender:!sender,amt,finish?0:side>0?u:0,finish?amt:side<0?1-u:0,finish?reach:0)
   }
   const gust=cause==='wind',lost=cause==='lost',spilled=cause==='spill'
   const y=finish?220-59*sin(PI*reach):lost?307:gust?199+111*u-112*sin(PI*u)-32*sin(4*PI*u):199+111*u-52*sin(PI*u)-23*abs(sin(PI*3*u))*(1-u)
   const x=finish?379-147*reach:lost?316:gust?205+111*u+65*sin(3*PI*u):205+111*u
   if(!finish&&gust)for(let n=0;n<6;n++){
    const sx=(t*211+n*85)%690-60,sy=64+n*35+9*cos(t*4+n)
    line(sx,sy,sx+25+n*4,sy-2,cream,3)
   }
   if(!finish&&lost){
    fitInk('?',148,105+sin(5*t)*6,74,48,cream)
    if(u<.73)return
   }
   if(!finish&&spilled&&u>.73){
    const v=smooth((u-.73)/.27)
    oval(x,313,68*v,12*v,'#a4593366')
    for(let j=-4;j<=4;j++)oval(x+j*19*v,312-(j%2?39:55)*sin(PI*v),4,6,'#ffdf91')
   }
   oval(x,318,29,6,'#30193879');glow(x,y,44,'#ffe775');(finish?returned:prop)(x,y,70,finish?.2*sin(PI*reach):lost?-.2:spilled?u*1.55:u*4.9)
   if((guide||partner)&&!route?.solo&&!route?.own&&(!finish||reach>.90)){
    for(const side of [-1,1]){
     const label=side>0?guide:partner
     if(!label)continue
     const px=300+side*(154-79*amt)
     rect(px-71,316,142,33,coal,9)
     fitInk(trimLabel(label,14),px,333,128,18,cream)
    }
   }
   if(!finish&&u===1)for(const k of [-1,1])star(x+k*35,y-28,9+sin(t*5)*3,sun)
   if(finish&&reach>.43){const v=smooth((reach-.43)/.57);heart(300,95,7*v,ruby);star(336,75,9*v,sun)}
   if(!finish&&!lost&&u>.2)for(const s of [-1,0,1])line(143+s*11,126,143+s*20,105,sun,6)
  }
  function rescue(api,auto=false){
   let x=6,y=1,ox=x,oy=y,step=0,age=0,wait=0,holding=false,over=false,misses=0,still=0,arrow=0
   let cleared=false,handoff=false,handAge=0,angle=0,approach=false,flashes=0,flashX=0,flashY=0,last='',choices=0,guess=0
   const say=s=>{if(!auto&&s!==last){last=s;api.say(s)}}
   let tending=null
   const doors=[1,5],blocks=[0,1,2,3,2,1]
   const exit=j=>instant||api.easy?((j===1?key+1:key)%3+1):blocks[(floor(age/heat)+(j===1?key:key+3))%6]
   const allowed=(a,b)=>a>=0&&b>=0&&a<=6&&b<=3&&(!doors.includes(a)||a===1&&cleared||exit(a)===b||a===x&&b===y)
   const goalX=()=>holding?0:3,goalY=()=>holding?homeRow:position
   function next(){
    const dx=Math.sign(goalX()-x)
    if(dx&&allowed(x+dx,y))return [x+dx,y]
    const v=dx?exit(x+dx):goalY()
    return [x,y+Math.sign(v-y)]
   }
   const steer=[[1,0],[0,1],[-1,0],[0,-1]]
   function celebrate(a,b){
    if(!auto)api.fx(a,b,sun)
    flashX=a;flashY=b;flashes=.56
   }
   function arrive(){
    if(extra&&!cleared&&x===4&&y===giftRow){
     cleared=true;celebrate(X(x),Y(y))
     say(tr('Shortcut open! The return path is clear.','捷径打开了！回去的路已畅通。'))
    }
    if(x!==goalX()||y!==goalY()){
     if(abs(goalX()-x)+abs(goalY()-y)===1)say(holding?tr('Tap '+partnerName+'.','点一下'+partnerName+'。'):tr('Tap '+name+' to pick it up.','点一下'+name+'捡起来。'))
     return
    }
    celebrate(X(x),Y(y));wait=instant?0:.52
    if(!holding){
     holding=true
     if(careAct){tending=careScene(api,auto,say);wait=0;flashes=0;say(careTip)}
     else say(returnTip)
    }
    else{handoff=true;handAge=0;misses=0;say(tr('Tap when the rings meet.','两圈重叠时点按。'))}
   }
   function stepTo(a,b){
    if(over||handoff||wait>0||step>0)return
    if(abs(x-a)+abs(y-b)!==1||!allowed(a,b)){
     misses=min(4,misses+1);guess=.4;say(tr('Follow the footprints, one tile at a time.','跟着脚印走，一次走一格。'));return
    }
    // Once a player starts lining up with the opening, hold it until they cross.
    const near=x+Math.sign(goalX()-x)
    approach=x===a&&doors.includes(near)&&abs(exit(near)-b)<abs(exit(near)-y)
    ox=x;oy=y;x=a;y=b;choices++;if(x===1||x===5)misses=0;step=instant?.08:.32;still=0
    say(holding?returnTip:recoverTip)
   }
   const handRadius=()=>instant||api.easy||misses>=3?41:42+27*cos(angle)
   const giveNow=()=>abs(handRadius()-42)<9+misses*5
   function pass(){
    if(over||wait>0||!handoff)return
    if(!giveNow()){misses++;guess=.34;say(tr('Wait for both rings to meet.','等两个圆圈重叠再点。'));return}
    over=true;celebrate(300,180);if(!auto)api.win()
   }
   function tap(a,b){
    if(tending){tending.tap(a,b);return}
    if(handoff){pass();return}
    if(over||wait||step)return
    const col=round((a-X(0))/81),row=round((b-Y(0))/63)
    if((col===goalX()&&row===goalY()||col===x&&row===y&&still>4)&&abs(goalX()-x)+abs(goalY()-y)!==1){stepTo(...next());return}
    stepTo(col,row)
   }
   function keypress(k){
    if(tending)return tending.key(k)
    if(k===' '||k==='Enter'){if(handoff)pass();else stepTo(...next());return true}
    const ix=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(k)
    if(ix<0)return false
    stepTo(x+steer[ix][0],y+steer[ix][1]);return true
   }
   function tiles(t){
    rect(9,65,582,272,coal,15);rect(14,69,572,263,'#e39969',12)
    for(let j=0;j<7;j++)for(let q=0;q<4;q++){
     const a=X(j),b=Y(q),gate=doors.includes(j),hot=gate&&!allowed(j,q)
     const col=hot?'#54304b':gate?'#167669':(j+q)%2?'#ffdc98':'#f0b978'
     rect(a-39,b-29,78,61,'#894350',9);rect(a-38,b-30,76,58,col,8)
     if(hot){
      if(bbq){
       for(let k=-1;k<2;k++){
        const h=14+4*cos(k+t*6+q)
        oval(a+15*k,b+3,10,h,coal);oval(a+15*k,b+2,8,h-2,'#f85a3d');oval(a+15*k,b+7,6,h*.5,sun)
       }
       for(const v of [-15,16])rect(a-28,b+v,56,3,'#b98678')
      }else{
       rect(a-30,b-10,60,20,cream,3)
       for(let m=0;m<3;m++)poly(ruby,a-30+m*18,b+10,a-19+m*18,b-10,a-9+m*18,b-10,a-20+m*18,b+10)
       rect(a-24,b+10,5,9,cream);rect(a+20,b+10,5,9,cream)
      }
     }else if(gate){
      rect(a-30,b-24,60,4,mint);rect(a-30,b+17,60,4,mint)
      for(const z of [-1,1])poly(cream,a-16+z*10,b-2,a-2+z*10,b-12,a-2+z*10,b+8)
     }else{
      rect(a-31,b-24,22,3,'#ffedbc9a');rect(a+22,b+17,8,3,'#c48154')
      if((j*8+q+key)%3===0)for(const k of [-1,1])dot(a+12*k,b-7*k,3,'#c473414f')
     }
    }
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    if(instant)t=0
    if(!over&&!tending){
     if(wait>0)wait=max(0,wait-dt)
     else if(handoff){handAge+=dt;angle+=dt*(2.24-.28*misses);if(auto&&handAge>.4&&giveNow())pass()}
     else if(step>0){step=max(0,step-dt);if(!step)arrive()}
     else{
      if(!approach&&misses<3&&still<5&&!(x===1||x===5))age+=dt
      still+=dt
      if(auto&&still>.61)stepTo(...next())
     }
     guess=max(0,guess-dt)
    }
    if(tending){
     if(tending.draw(t,dt)){tending=null;still=0;wait=0;say(returnTip)}
     return
    }
    rect(0,0,600,360,'#2613376b')
    if(bbq)pit(300,34,.63,t)
    else if(cleared&&extra)extra.draw(300,34,52)
    rect(9,7,230,49,coal,10);rect(359,7,232,49,coal,10)
    prop(39,32,45);fitInk(name,142,32,148,20,cream)
    fitInk(handoff?tr('Hand it over','交还'):holding?tr('Bring it back','送回去'):tr('Pick it up','捡起来'),476,32,210,21,sun)
    tiles(t)
    const q=step>0?1-step/(instant?.08:.32):1
    const u=mix(X(ox),X(x),q),v=mix(Y(oy),Y(y),q)-(instant?0:17*sin(q*PI))
    const ux=X(0),vy=Y(homeRow)
    if(extra&&!cleared){
     const xx=X(4),yy=Y(giftRow)
     dot(xx,yy,25,coal);dot(xx,yy,22,mint);extra.draw(xx,yy,42)
     star(xx+23,yy-17,7+2*sin(t*3),cream)
    }
    if(!holding){glow(X(3),Y(position),57,'#ffd350');prop(X(3),Y(position)-3+3*sin(4*t),58,.17)}
    if(!holding||x!==0||y!==homeRow){
     dockPilot(ux,vy+24,1.14,1,!sender,0,.7+.24*sin(t*5),0,0)
     if(holding)star(ux+25,vy-18,8+sin(t*4),sun)
    }
    if(!step&&!wait&&!handoff&&!over){
     const suggested=next()
     for(const [dx,dy] of steer){
      const a=x+dx,b=y+dy
      if(!allowed(a,b))continue
      if(a===goalX()&&b===goalY()||extra&&!cleared&&a===4&&b===giftRow){
       const px=X(a),py=Y(b)
       for(const sx of [-1,1])for(const sy of [-1,1]){
        const l=px+sx*(32+2*sin(t*5)),top=py+sy*(24+2*sin(t*5))
        for(const [ink,w] of [[coal,8],[mint,4]]){
         line(l,top,l-12*sx,top,ink,w)
         line(l,top,l,top-10*sy,ink,w)
        }
       }
       continue
      }
      const px=X(a),py=Y(b),help=suggested[0]===a&&suggested[1]===b&&(still>1.35||!choices||misses>0||api.easy)
      if(help){dot(px,py,26,coal);dot(px,py,23,mint)}
      at(px,py,1,()=>{
       for(let j of [-1,1]){
        oval(j*7,-j*5,5,8,coal);oval(j*7,-j*5+10,4,3,coal)
       }
      },Math.atan2(dx,-dy))
     }
    }
    oval(u,v+20,25,7,'#351e4077');pilot(u,v+24,1.22,step?'run':'idle',-1,sender)
    if(holding)returned(u+18,v+3,40,.14)
    if(guess&&!instant)rect(8,340,584*guess/.4,4,ruby)
    if(handoff){
     rect(9,65,582,272,'#301433d9',15)
     const match=giveNow(),col=match?mint:sun
     const region=handRadius()
     for(let j=0;j<60;j++){
      const an=j*PI/30
      dot(300+42*cos(an),182+42*sin(an),3,cream)
      dot(300+region*cos(an),182+region*sin(an),3.6,col)
     }
     for(const z of [-1,1])dockPilot(300+z*129,253,2.28,-z,z>0?sender:!sender,0,0,.8,over?1:0)
     returned(300,182,61,.1*sin(t*3))
     fitInk(over?tr('Returned!','交还成功！'):match?tr('Tap to give it back','点按交还'):tr('Wait for the rings','等待圆圈重叠'),300,289,465,24,col)
    }
    if(flashes>0){
     const f=1-flashes/.56
     for(let j=0;j<7;j++){const a=j*2*PI/7;star(flashX+(21+41*f)*cos(a),flashY+(21+41*f)*sin(a),8*(1-f),sun)}
     flashes=max(0,flashes-dt)
    }
   }
   if(careAct)return {draw,tap,key:keypress,solvedView:draw,finished:()=>over,
    move:(a,b)=>tending?.move(a,b),up:(a,b)=>tending?.up(a,b),cancel:()=>tending?.cancel()}
   return {draw,tap,key:keypress,solvedView:draw,finished:()=>over}
  }
  function preview(){
   let demo,elapsed=0
   return (t,dt)=>{
    if(t<2.47&&!instant)return introduction(t)
    if(!demo||demo.finished()||elapsed>35){demo=rescue(gameAPI(),true);elapsed=0}
    stage(g.id,t,i);worldInk(t);demo.draw(elapsed,dt);elapsed+=dt
   }
  }
  return {...card,tip:recoverTip,goal:directions+shortcut,timed:!instant,directed:true,preview,cameo:introduction,build:api=>rescue(api)}
 }
 // Personal cookout. A slot represents one serving, sometimes a mixed plate.
 if(mode==='catalog'&&p.id===130&&p.challenge?.twist==='grill'){
  const {rounds,pace}=p.challenge
  const foods=['chicken','steak','hotdog','corn','shrimp','skewer','burger']
  const menu=[{item,draw:prop,label:name}],extras=[]
  for(const bit of bits){
   if(!bit.draw||bit.item===item)continue
   if(foods.includes(bit.item)){
    if(!menu.some(o=>o.item===bit.item))menu.push({...bit,label:trimLabel(bit.source,18)})
   }else extras.push(bit)
  }
  const pitch=528/rounds,X=j=>36+pitch*(j+.5)
  const slot=x=>cap(floor((x-36)/pitch),0,rounds-1)
  const plates=Array.from({length:rounds},(_,j)=>menu.length<=rounds?[menu[j%menu.length]]:menu.filter((o,k)=>k%rounds===j))
  const ink='#2b1831',cherry='#c9394c',gold='#ffd266',mint='#7dffd0',ivory='#fff4d6',ember='#fd6b35'
  const tip=instant?'Choose a coal spot, then tap Flip and Serve.':'Slide the coals. Tap at Flip or Serve.'
  const goal='Cook '+rounds+' servings. Drag the coal tray or tap a numbered spot at the bottom. '+(instant?
   'Tap the food to flip, then tap again to serve. Take your time.':
   'Wait for the meter to reach mint. Tap the food to flip it, then wait for mint and tap again to serve. A burnt side gets another try.')+
   ' Left and right or number keys move the tray. Enter or Space flips and serves.'
  const light=paperArt?.light,sky=paperArt?.sky
  const dusk=light==='dusk'||light==='dawn',dark=light==='night'||sky==='stars'
  // Use the illustrated venue through the whole cookout. The table stays
  // still for touch aiming while the lights and shoreline move behind it.
  const shore=p.scene==='beach'||p.scene==='river'
  function horizon(t){
   stage(g.id,t,i)
   if(dark||dusk)rect(0,0,600,270,dark?'#16183477':'#f0716633')
   if(shore){
    const day=!dusk&&!dark
    rect(0,0,600,237,grad(0,111,...(dark?['#202044','#63588e','#df9c9b']:dusk?['#755274','#fa9276','#ffe499']:['#589ad1','#ffd49f','#fffaad'])))
    const x=day?508:103
    glow(x,30,56,day?'#fff8c2':'#ffae7a')
    dot(x,30,16,dark?'#f4f1df':'#fff5b1')
    for(let j=0;j<151;j++){
     const sy=round(39+6*sin(j*.083)+5*sin(j*.16)+2*sin(j*.67))
     rect(j*4,sy,4,45,dark?'#263648':'#457c82')
     if(j%5===0&&p.scene==='river')poly('#285057',j*4-7,sy+11,j*4,sy-7-j%7,j*4+7,sy+11)
    }
    rect(0,51,600,192,grad(51,144,...(dark?['#564779','#172844']:['#77c6c2','#4897bd','#275670'])))
    for(let j=0;j<100;j++){
     const a=(j*83)%600,y=52+(j*7)%48
     const light=abs(a-x)<15+(y-52)*.5
     rect(a+4*cos(j+t*1.7),y,3+(j*7)%19,2,light?'#ffe2a6':j%3?'#ffeab88f':'#38447566')
    }
    for(let j of [0,1,2]){
     const a=round(24+j*27)
     poly('#154d49',a-8,79,a-3,46+j*4,a+10,79)
     poly('#366f63',600-a-5,79,600-a+11,29+j*3,600-a+6,79)
    }
   }
   if(sky==='rain'||sky==='snow'||dark)for(let j=0;j<39;j++){
    const x=(j*179)%600,y=((j*39+t*(sky==='rain'?119:27))%109)-10
    if(sky==='rain')line(x,y,x-5,y+14,'#b8e7fa96',2)
    else if(sky==='snow')dot(x,y,2,ivory)
    else if(dark)rect(x,(j*53)%46,2,2,ivory)
   }
  }
  function yard(t,cheer=false){
   horizon(t)
   for(const side of [-1,1]){
    for(let j=0;j<9;j++){
     const x=300+side*(138+j*21),h=round(19*sin(PI*j/8))
     if(j<8)line(x,h-4,x+21*side,round(19*sin(PI*(j+1)/8))-4,ink,3)
     if(!(j%2))continue
     const y=h+6
     rect(x-2,y-10,4,6,ink);rect(x-6,y-5,12,12,ink,4)
     rect(x-4,y-3,8,9,j%4===1?'#ff9871':gold,3);glow(x,y,19,'#ffb64e');rect(x-2,y-2,3,5,ivory)
    }
    const a=side<0?0:1
    pilot(300+side*211,cheer?97:87,1.1,cheer?'cheer':'idle',-side,!!a)
    const sideProp=extras[a]
    if(sideProp)sideProp.draw(300+side*267,53,44)
    else if(a&&pixels.length)littleSprite(566,60,4,t)
   }
   rect(0,258,600,102,'#954547')
   for(let j=0;j<4;j++){
    const y=264+j*28
    rect(0,y,600,25,j%2?'#cb6847':'#da7951');rect(0,y,600,3,'#f19c63')
    for(let k=0;k<7;k++)rect((k*89+j*31)%600,y+12+(k%3)*3,15+k*6,2,'#aa434064')
   }
  }
  function plaque(top,bottom){
   rect(153,7,294,66,ink,16);rect(156,10,288,58,gold,13);rect(159,13,282,52,'#672239',11)
   for(let j of [-1,1]){dot(300+j*129,39,4,ink);dot(299+j*129,38,2,ivory)}
   fitInk(top,300,28,236,21,ivory)
   fitInk(bottom,300,51,237,18,gold)
  }
  function serving(list,x,y,size,angle=0){
   const n=list.length
   for(let j=0;j<n;j++){
    const a=n===1?0:(j-(n-1)/2)*(n===2?.55:.43)
    list[j].draw(x+a*size,y+(n===1?0:j%2?11:-8),size*(n===1?1:n===2?.72:.57),angle+a*.29)
   }
  }
  function opening(t,finish=false){
   if(finish)return paperArt?.echo?cameo(t,true):party(instant?0:t)
   t=instant?2.25:floor(t*24)/24
   horizon(t)
   const scorched=paperArt?.scorch
   const s=scorched?score(t):0
   function score(t){return smooth((t-.5)/1.36)}
   for(const z of [-1,1]){
    const x=300+z*195,y=274-(z>0?3:9)*sin(s*PI)
    oval(x,280,58,13,'#29132c7d')
    dockPilot(x,y,2.48,-z,z===-1,0,s*(z>0?1:.25),.7,0)
    if(s>.18)for(const w of [-1,1])line(x+w*16,124,x+w*30,100-s*4,gold,5)
   }
   rect(0,301,600,59,'#884453');rect(0,305,600,51,'#e28b55')
   rect(0,309,600,5,'#ffcd80')
   for(let j=0;j<10;j++)rect(j*60,336+8*sin(3*j),39,3,'#bd6549')
   for(const d of [-1,1]){
    line(300+d*88,232,300+d*105,323,ink,14)
    line(300+d*88,232,300+d*105,323,'#d27e60',6)
   }
   oval(300,220,147,60,ink);oval(300,217,141,54,'#c83247')
   oval(300,199,146,53,ink);oval(300,200,140,46,'#511c37')
   for(let j=-5;j<=5;j++){
    const r=12+5*sin(t*5+j)
    oval(300+j*22,207,13,r+5,ember)
    oval(300+j*22,212,10,r,gold)
   }
   for(let j=-2;j<=2;j++)line(300-136+6*j*j,200+14*j,436-6*j*j,200+14*j,'#81626a',6)
   const show=menu.slice(0,3)
   for(let j=0;j<show.length;j++){
    const x=300+(j-(show.length-1)*.5)*96
    const hot=scorched?.item===show[j].item
    at(x,175+sin(5*t+j)*3,1,()=>{
     show[j].draw(0,0,show.length===1?124:95,.1*cos(3*t+j))
     if(hot)for(let k=-1;k<=1;k++)line(-23+k*10,-19-k*5,4+k*10,12-k*5,'#521d2d',6)
    })
    for(let n=0;n<4;n++){
     const u=(t*.65+n*.25)%1
     dot(x+16*sin(u*PI*2+n),145-91*u,4+8*u,hot?'#402b4cb3':'#fffae272')
    }
   }
   plaque(place,menu.map(x=>x.label).slice(0,2).join(' + '))
  }
  function party(t){
   yard(t,true)
   plaque(place,rounds+' / '+rounds+' served')
   rect(0,94,600,180,'#a94353')
   for(let j=0;j<30;j++)for(let k=0;k<9;k++){
    const z=j%2+k%2
    if(z)rect(j*20,k*20+94,20,20,z===1?'#df7365':'#f49b7e')
   }
   oval(300,214,275,113,ink);oval(300,205,271,112,'#8ebcc0')
   oval(300,200,271,110,ivory);oval(300,199,258,100,'#2a827d');oval(300,199,252,94,'#fff3cb')
   for(let j=0;j<23;j++){
    const a=j*2*PI/23
    dot(300+263*cos(a),199+96*sin(a),2,'#ef9d66')
   }
   for(let j=0;j<rounds;j++){
    const x=300+(j-(rounds-1)/2)*(452/rounds),y=197+(j%2?13:-10)
    oval(x,y+28,54,15,'#9d55404a')
    serving(plates[j],x,y,min(137,438/rounds),sin(j)*.2)
    if(!instant)star(x+36,y-34,5+sin(t*6+j)*3,gold)
   }
   stardust(300,188,t,38,279,121)
   rect(152,292,296,53,ink,17);rect(156,296,288,44,cherry,12)
   fitInk('Supper is served!',300,319,245,24,ivory)
   for(let d of [-1,1])heart(300+d*171,316,3.4+sin(t*4)*.3,'#ff8692')
  }
  function cook(api,auto=false){
   const pans=plates.map(list=>({list,face:0,heat:0,flip:0,miss:0,smoke:0,early:0}))
   let count=0,target=-1,x=300,drag=null,hold=0,grace=0,warning='',last='',done=false
   const time=({relaxed:4.7,steady:4,brisk:3.4})[pace]||4
   const temp=o=>api.easy||o.miss?.49:.6
   const ready=o=>o.face<2&&o.heat>=temp(o)
   const say=s=>{if(!auto&&last!==s){last=s;api.say(s)}}
   const hot=()=>target>=0&&abs(x-X(target))<6&&!drag
   const hint=s=>{warning=s;grace=.82;say(s)}
   function dock(j){
    if(done)return
    target=cap(j,0,rounds-1);drag=null;grace=0;hold=0
    if(instant){x=X(target);pans[target].heat=.72}
   }
   function turn(j){
    if(done||drag)return
    const o=pans[j]
    if(!o||o.face===2){hint('Move the coals to another spot.');return}
    if(j!==target||!hot()){hint('Move the coals under the food.');return}
    if(o.flip||o.smoke)return
    if(!ready(o)){
     o.early=.42
     hint(o.face?'Wait for Serve.':'Wait for Flip.')
     return
    }
    o.face++;o.heat=instant?.72:0;o.flip=instant?0:.48;o.early=0
    grace=0;hold=0
    if(!instant)api.fx(X(j),174,o.face===2?mint:gold)
    if(o.face===2&&++count===rounds){
     done=true;drag=null;say('Supper is served!');api.win()
    }
   }
   function tap(a,b){
    if(done)return
    if(b>=265){
     drag={a,from:x,old:target,moved:false,grip:abs(a-x)<=62}
     if(!drag.grip)x=cap(a,X(0),X(rounds-1))
    }else if(b>=74)turn(slot(a))
   }
   function move(a){
    if(!drag||done)return
    if(abs(a-drag.a)>6)drag.moved=true
    if(drag.moved)x=cap(drag.grip?drag.from+a-drag.a:a,X(0),X(rounds-1))
   }
   function up(a){
    if(!drag||done)return
    if(Number.isFinite(a))move(a)
    dock(slot(drag.moved?x:drag.a))
   }
   function cancel(){
    if(!drag)return
    x=drag.from;target=drag.old;drag=null
   }
   function key(k){
    if(done)return false
    if(k==='ArrowLeft'||k==='ArrowRight'){
     const n=k==='ArrowLeft'?-1:1
     dock(target<0?n<0?0:rounds-1:target+n)
    }else if(/^[1-4]$/.test(k)&&+k<=rounds)dock(+k-1)
    else if(k===' '||k==='Enter'){
     if(target<0)dock(0)
     else turn(target)
    }else return false
    return true
   }
   function tick(dt){
    if(!dt||done)return
    grace=max(0,grace-dt)
    if(auto&&!instant){
     hold+=dt
     if((target<0||pans[target].face===2)&&hold>.74)dock(pans.findIndex(o=>o.face!==2))
     else if(target>=0&&pans[target].heat>.68)turn(target)
    }
    if(done)return
    if(!drag&&target>=0)x+=cap(X(target)-x,-dt*720,dt*720)
    for(let j=0;j<rounds;j++){
     const o=pans[j]
     o.flip=max(0,o.flip-dt);o.smoke=max(0,o.smoke-dt);o.early=max(0,o.early-dt)
     if(!instant&&hot()&&target===j&&o.face<2&&!o.flip&&!o.smoke){
      o.heat+=dt/(time+(api.easy?.8:0)+o.miss*.6)
      if(o.heat>1){
       if(api.easy||o.miss>=2)o.heat=1
       else{
        o.heat=0;o.smoke=.94;o.miss++
        hint('Too hot! Try this side again.')
       }
      }
     }
    }
   }
   function flames(x,t,w){
    glow(x,224,w*.83,'#ff6a36')
    for(let j=-4;j<=4;j++){
     const u=x+j*w/9,z=sin(t*7+3*j),h=27+10*z+(j%2?0:9)+abs(j)*3
     rect(u-9,241-h,18,h,'#c9372c',6);rect(u-6,237-h,12,h+5,ember,5)
     rect(u-3,243-h*.74,7,h*.74,gold,3);rect(u-2,228,4,10,ivory)
     const q=(t*(.7+.06*j)+j*4.331+42)%1
     rect(u+sin(t*3+j)*8,231-q*82,3,5,j%2?gold:'#ff974e')
    }
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    tick(dt)
    if(instant)t=0
    if(done)return party(t)
    const active=pans[target],heat=hot()&&active?.face<2,food=active?.list[0]?.label||name
    const cue=drag?'Release under the food':!active||active.face===2?'Slide the coals':!hot()?'Moving coals':active.smoke?'Try this side again':ready(active)?
     (active.face?'Tap to serve':'Tap to flip'):(active.face?'Wait for Serve':'Wait for Flip')
    say(grace&&!(heat&&ready(active))?warning:cue)
    yard(t)
    plaque(target<0?place:food,count+' / '+rounds+' served')
    rect(17,73,566,198,ink,21);rect(22,78,556,187,'#bd5840',15);rect(23,78,554,179,'#feac61',15)
    rect(28,83,544,170,'#3a1d30',11)
    for(let j=0;j<4;j++)for(let k=0;k<23;k++){
     const a=36+k*23,b=128+j*29
     rect(a,b,20,24,'#28162a',5);rect(a+2,b+2,13,4,'#512839',3)
    }
    if(heat)flames(X(target),t,min(160,pitch-7))
    for(let j=0;j<6;j++){
     const y=132+j*21
     rect(32,y,536,7,'#191727');rect(32,y,536,3,'#97656b');rect(32,y,536,1,'#f5a66a')
    }
    for(let j=0;j<rounds;j++){
     const o=pans[j],u=X(j),selected=target===j&&hot(),served=o.face===2,lit=selected&&ready(o)
     const w=min(170,pitch-9)
     if(j)rect(u-pitch/2-2,89,4,155,ink)
     if(served){
      oval(u,190,57,45,ink);oval(u,186,55,44,ivory);oval(u,187,48,37,'#78c6ad');oval(u,187,44,33,ivory)
      serving(o.list,u,185,75,.06)
      dot(u+37,215,15,ink);dot(u+37,215,12,mint)
      line(u+31,215,u+36,220,ink,3);line(u+36,220,u+44,210,ink,3)
     }else{
      const a=o.flip/.48,hop=21*sin(PI*a),size=min(102,pitch-20)
      if(lit)glow(u,184,70,'#ffd481')
      if(selected&&!o.smoke)for(let k=0;k<8;k++){
       const v=t*2+k*PI/4
       if(lit||k%2===0)star(u+55*cos(v),187+40*sin(v),lit?6:3,lit?mint:gold)
      }
      oval(u,221,52,13,'#160b255e')
      if(o.flip&&a>.14){
       const z=sin(PI*a)
       c.save();c.translate(u+58-54*z,225-20*z);c.rotate(-.78)
       rect(-4,-6,9,55,ink,3);rect(-2,-4,4,49,'#c9d4df',2)
       rect(-7,33,15,33,ink,4);rect(-4,35,9,27,cherry,3)
       rect(-20,-34,40,35,ink,6);rect(-17,-31,34,29,'#f8eae0',4)
       for(let k=-1;k<=1;k++)rect(k*9-2,-26,5,18,'#8d6981',2)
       c.restore()
      }
      c.save();c.translate(u,183-hop);c.scale(1,max(.12,abs(cos(PI*a))))
      serving(o.list,0,0,size,(o.face?.17:-.12)+.1*sin(5*j))
      c.restore()
      if(o.smoke||selected&&o.heat>.12)for(let k=0;k<5;k++){
       const z=(t*.8+k*.2)%1
       const v=u+sin(t*4+k)*8+(k%2?-1:1)*37
       oval(v,196-z*59,4+z*5,6+z*7,o.smoke?'#c4a1b6bf':'#fff1b252')
      }
     }
     if(lit){for(let side of [-1,1])star(u+side*57,175+4*sin(t*6+side),6,mint)}
     const label=served?'Served':o.smoke?'Too hot!':lit?(o.face?'Serve':'Flip'):o.early?'Wait':o.flip?'Turned!':'Side '+(o.face+1)
     rect(u-w/2,88,w,30,ink,8);rect(u-w/2+2,90,w-4,26,lit||served?mint:o.smoke?cherry:selected?'#924531':'#503048',6)
     fitInk(label,u,104,w-11,20,lit||served?ink:ivory)
     if(!served){
      const left=u-w/2+4,bw=w-8,limit=left+temp(o)*bw
      rect(left-3,118,bw+6,16,ink,4);rect(left,121,bw,10,'#885166',3)
      rect(limit,121,bw*(1-temp(o)),10,'#267b6b')
      rect(left,121,bw*o.heat,10,lit?mint:gold)
      rect(limit-2,117,4,18,mint);rect(left+bw-3,119,4,13,cherry)
     }
    }
    for(const u of [44,556]){
     dot(u,259,5,ink);dot(u,258,3,gold);rect(u-2,257,4,2,ink)
    }
    rect(31,289,538,17,ink,7);rect(36,294,528,5,'#725267')
    for(let j=0;j<rounds;j++){
     const u=X(j)
     dot(u,298,23,ink);dot(u,298,19,pans[j].face===2?mint:ivory)
     fitInk(j+1,u,299,29,22,ink)
    }
    if(!active&&!drag)for(const d of [-1,1]){
     const a=x+d*((rounds===4?117:73)+4*sin(t*5))
     line(a,287,a+d*10,298,ink,9);line(a,309,a+d*10,298,ink,9)
     line(a,287,a+d*10,298,ivory,4);line(a,309,a+d*10,298,ivory,4)
    }
    rect(x-58,270,116,53,ink,12);rect(x-54,275,108,43,'#a53a36',8)
    for(let j=-3;j<=3;j++){
     const u=x+14*j,y=284+3*abs(j%2)
     rect(u-7,y-6,15,14,ink,4);rect(u-5,y-5,11,10,heat?ember:'#dc6035',3);rect(u-4,y-4,8,4,gold)
    }
    fitInk(target<0||drag?'Slide':'Coals '+(target+1),x,307,92,17,ivory)
    rect(125,325,350,34,ink,11)
    fitInk(grace&&!(heat&&ready(active))?warning:cue,300,343,326,20,heat&&ready(active)?mint:ivory)
   }
   return {tap,move,up,cancel,key,draw,solvedView:draw,finished:()=>done}
  }
  function preview(){
   let demo,time=0
   return (t,dt)=>{
    if(!demo||demo.finished()&&time>1.7){demo=cook(gameAPI(),true);time=0}
    if(demo.finished())time+=dt
    demo.draw(t,dt)
   }
  }
  return {...card,tip,goal,directed:true,timed:!instant,worldInk:null,preview,build:api=>cook(api),
   cameo:opening}
 }

 // A side-scrolling trip in three legs. All geometry and input stay local.
 if(mode==='journey'&&p.journey){
  const {travel,destination,beats}=p.journey
  const trainRide=travel==='train',boat=travel==='boat',air=travel==='flight',bike=travel==='bike',car=travel==='road'
  const {light,sky}=paperArt||{}
  const rain=sky==='rain',snow=sky==='snow',night=light==='night'||sky==='stars',twilight=light==='dusk'||light==='dawn'
  const urban=['city','station','platform','school','market','cafe','home','cinema','arcade','library'].includes(p.scene)
  const water=boat||p.scene==='river'||p.scene==='beach'
  const ink='#241e3c',ivory='#fff8e4',gold='#ffcf55',jade='#75edc4',rose='#fc6e67'
  const seed=Array.from(place+destination+name+beats.join('')).reduce((v,s)=>(v*31+s.codePointAt(0))>>>0,17)
  const routeItems=[{item,draw:prop,label:name}]
  for(const bit of bits)if(bit.draw&&!routeItems.some(o=>o.item===bit.item))
   routeItems.push({...bit,label:trimLabel(bit.source,20)})
  if(pixels.length&&item!=='memento')routeItems.push({item:'icon',label:trimLabel(paperArt.icon.source,20),draw:(x,y,s)=>littleSprite(x,y,s/12,0)})
  // Never ask someone to distinguish a tiny recolor from the same shape.
  const signs=routeItems.slice()
  for(const [item,color] of [['heart','red'],['star','yellow'],['flower','pink'],['shell','orange']]){
   if(!signs.some(o=>o.item===item))signs.push({item,draw:makeSceneInk(item,color,false)?.prop})
  }
  const colors={red:'#ff5b5e',green:'#62d893',pink:'#ff9ac2',blue:'#65b9f8',purple:'#c495ff',white:ivory,orange:'#ff9b47',yellow:gold,brown:'#c78252'}
  const accent=k=>colors[k===item?p.color:bits.find(b=>b.item===k)?.color]||rose
  const tip='Tap the lane with the matching picture.'
  const goal=tip+' Use the picture at the top left. '+(instant?
   'Take your time. Tap a row or press 1, 2 or 3. You can also choose with ↑ or ↓ and confirm with Enter.':
   'Steer before the pictures reach the dotted line. Tap any part of a row, use ↑ or ↓, or press 1, 2 or 3. Change lanes until you cross.')+
   ' Follow the open lane at barriers. Finish three legs. Miss a turn and you can retry it.'
  const skyPalette=night?['#202045','#554484','#e58b97']:rain?['#42527d','#789bbc','#f5c3ac']:
   light==='dawn'?['#826ba6','#f39990','#ffe7a0']:twilight?['#674590','#f98679','#ffda81']:
   snow?['#6b92be','#bcddec','#fffdf3']:['#579eda','#92dcf5','#ffedba']
  const horizon=night?['#685188','#463866','#2c284d']:rain?['#8293b3','#556482','#373b60']:
   twilight?['#c0718a','#974f78','#52365f']:['#7bb4b6','#5289a3','#365677']
  const greens=snow?['#f9f5fb','#c3d9e9','#6692ab']:sky==='leaves'?['#ffbf58','#f47747','#a63948']:
   sky==='petals'?['#fff2de','#ffa8b5','#bb5a85']:night?['#75aeb2','#46758c','#263e61']:['#c0dc7f','#58b389','#2f766f']
  const wrap=(x,n)=>(x%n+n)%n
  // Layered two-pixel skyline. The three legs gradually bring the foreground closer.
  function panorama(t,leg){
   const X=round(t*36)
   rect(0,0,600,360,grad(0,132,...skyPalette))
   if(night)for(let j=0;j<43;j++){
    const x=wrap(j*217+seed,600),y=47+j*23%68
    if(j%8===0)star(x,y,2+sin(j+t),'#ffe6aa')
    else rect(x,y,2,2,'#fff4c7')
   }
   const sx=410-leg*49,sy=night?79:twilight?94:82
   if(!rain&&!snow){
    glow(sx,sy,62,'#ffe3a0')
    for(let j=-9;j<=9;j++){
     const w=2*round(sqrt(90-j*j))
     rect(sx-w,sy+j*2,w*2,2,j<0?'#fffad3':'#ffe8a0')
    }
   }
   // Each distance layer wraps in world coordinates, beyond the visible edges.
   const drift=(x,s=1)=>wrap(x-round(36*t*s)+106,1080)-106
   const town=urban||trainRide,high=p.scene==='mountain'
   const far=horizon[0],mid=horizon[1],near=horizon[2]
   const lit=night||twilight||rain
   for(let j=0;j<10;j++){
    const x=drift(j*108+(j*37)%51,.19),y=66+(j*13)%34
    const col=rain?'#a7bbcf86':night?'#cbace955':'#fff5dfa6',n=10+j*17%37
    rect(x,y,24+n,3,col);rect(x+7,y-4,n,4,col)
    if(j%3!==1){rect(x+13,y-8,n/2,4,col);rect(x+n,y+5,n,2,col)}
   }
   // A continuous uneven ridge with light on just the western faces.
   const ridge=[[0,22],[38,31],[70,24],[102,42],[115,41],[138,48],[207,21],[240,29],[264,26],[319,18],[351,26],[396,12],[458,27],[478,24],[538,44],[559,38],[588,41],[632,19],[685,28],[726,24],[788,39],[802,36],[829,49],[859,34],[888,36],[936,20],[981,27],[1007,17],[1080,22]]
   for(let j=1;j<ridge.length;j++){
    const [a,h]=ridge[j-1],[b,k]=ridge[j]
    const x=drift(a+seed%83,.24)
    if(x>600||x+b-a<0)continue
    for(let q=0;q<b-a;q+=4){
     const v=round(mix(h,k,q/(b-a))*(air?.39:high?1.22:town?.62:.91))
     rect(x+q,126-v,min(4,b-a-q)+1,v,far)
     const shade=k>h?6+round(q*.32):round(q*.11)
     if(v>shade)rect(x+q,126-v+shade,min(4,b-a-q)+1,v-shade,mid)
     if(high&&v>44)rect(x+q,126-v,5,round((v-41)*.54)+(q%12===0?3:0),k>h?ivory:'#e8abc6')
    }
   }
   if(air){
    for(let j=0;j<19;j++){
     const x=drift(j*60,.77),h=4+(j*19)%20
     rect(x-2,126-h,65,h,'#fde6ef');rect(x+8,122-h,35,4,'#fde6ef')
     rect(x-2,133-h,65,h,'#c4abd6')
    }
   }else if(town&&!water){
    for(let j=0;j<34;j++){
     const x=drift(32*j,.56),h=14+(j*37+seed)%36,y=126-h,w=18+j*7%18
     if(x>600||x< -42)continue
     const color=j%3===1?mid:near
     rect(x,y,w,h,color)
     if(j%3===1){rect(x+4,y-5,w-10,5,color);rect(x+6,y-14,2,9,color);rect(x+6,y-15,2,3,rose)}
     if(j%4===0)rect(x-2,y,w+4,3,'#ec8f7c')
     rect(x+w-6,y,6,h,'#28245055')
     for(let k=0;k*7+9<w;k++)for(let n=0;n<4&&n*8+10<h;n++)if((k*7+j+n*3)%5>1)
      rect(x+4+k*7,y+5+n*8,j%5?4:6,j%2?4:2,(j+n)%4?'#ffd686':'#aef5f6')
    }
    for(let x of [drift(199,1),drift(759,1)]){
     if(x< -72||x>672)continue
     // Pitched station canopy and a clock with hands, masonry and a copper spire.
     rect(x-62,98,124,25,near);rect(x-68,93,136,6,ink);rect(x-60,90,120,3,mid)
     for(let n of [-54,-36,23,41]){
      rect(x+n,101,12,11,'#ef9964');rect(x+n+2,101,7,8,'#ffe49c');rect(x+n+4,101,2,11,near)
     }
     if(x===drift(759,1)){
      for(let j=0;j<12;j++)rect(x-60+j*10,90,10,8,j%2?ivory:rose)
      rect(x-14,80,28,34,ink);rect(x-11,83,22,13,gold)
      for(let j=0;j<3;j++)rect(x-8+j*6,86,3,7,ink)
      continue
     }
     rect(x-15,77,30,43,ink);rect(x-11,79,22,40,'#a45569')
     rect(x-6,97,12,22,ink);rect(x-4,100,8,15,'#ffcb79')
     for(let k=0;k<5;k++)rect(x-3-k*3,64+k*3,6+6*k,3,k===4?ink:'#39728a')
     rect(x-1,61,2,6,gold)
     dot(x,85,11,ink);dot(x,85,8,ivory);line(x,85,x,79,ink,2);line(x,85,x+4,87,ink,2)
    }
    for(let j of [22,360,482,627,886,949]){
     const x=drift(j,1.55),y=j%3?83:75
     rect(x,y,4,48,ink);rect(x-6,y-7,16,14,ink);rect(x-8,y-9,20,4,ink);rect(x-3,y-13,10,5,ink)
     rect(x-3,y-5,10,9,lit?'#ffbd62':ivory)
     if(lit)glow(x+2,y,29,'#ffbf65')
    }
    rect(0,114,600,14,near);rect(0,114,600,3,'#e8c48d')
    for(let x=-60+wrap(-round(56*t),64);x<600;x+=64)rect(x,119,56,9,mid)
   }else if(water){
    rect(0,106,600,26,night?'#393567':'#509bb9')
    for(let j=0;j<52;j++){
     const x=wrap(47*j-X,620)-16
     rect(x,108+3*(j%6),8+j%13,2,abs(x-sx)<46?'#ffe8a0':'#a5ebed85')
    }
    const x=drift(197,.68)
    rect(x-37,104,74,5,near);rect(x-17,99,42,6,near)
    for(let j=0;j<6;j++)rect(x-6-j,76+4*j,12+j*2,4,j%3?ivory:rose)
    rect(x-11,74,22,5,ink);rect(x-7,65,14,10,ink);rect(x-5,67,10,7,gold)
    rect(x-10,65,20,3,rose);glow(x,71,21,'#ffce69')
    for(let j of [52,427,520,791]){
     const a=drift(j,.92),b=j%2?106:112
     rect(a-12,b,24,4,near);rect(a-8,b+4,16,2,near)
     rect(a,b-21,2,21,near)
     for(let k=0;k<6;k++)rect(a-2-2*k,b-19+k*3,2+2*k,3,j%2?ivory:'#ff9c62')
    }
   }else{
    const bank=snow?'#c5daea':night?'#394d6e':twilight?'#6a5873':'#589c81'
    for(let u=0;u<600;u+=6){
     const a=u+round(17*t),h=round(16+5*sin(a*.021)+3*cos(a*.048))
     rect(u,126-h,7,h,bank);rect(u,126-h,7,3,'#ffe8aa66')
    }
    // Weathered cottages, staggered wood fences and wildflowers.
    for(let j of [204,648,973]){
     const x=drift(j,.86),y=j===648?82:91
     rect(x-24,y+4,50,32,ink);rect(x-21,y+4,44,31,'#df9e72')
     rect(x+12,y-14,6,16,ink)
     for(let k=0;k<6;k++)rect(x-18-k*2,y-9+k*3,36+k*4,3,k===5?ink:snow?ivory:'#bc5351')
     rect(x-5,y+11,10,17,ink)
     for(let n of [-18,9]){
      rect(x+n,y+10,10,11,ink);rect(x+n+2,y+12,6,7,'#ffdb77');rect(x+n+4,y+12,2,7,'#c96a52')
     }
    }
    for(let j of [71,358,761]){
     const x=drift(j,1.18)
     rect(x-38,113,82,5,ink);rect(x-38,113,82,2,'#f1bf89')
     for(let k=0;k<5;k++){rect(x-36+18*k,109,5,16,ink);rect(x-36+18*k,109,3,11,'#f1bf89')}
    }
    // Branches and canopies differ in width, lean and distance between trunks.
    for(const [a,h,w] of [[23,42,19],[58,26,15],[163,35,16],[312,44,23],[462,26,13],[485,51,23],[532,34,16],[696,47,21],[849,30,20],[907,40,17],[1028,25,15]]){
     const x=drift(a,1.4),y=121-h
     if(x< -49||x>649)continue
     rect(x-4,y,8,h,'#512e49');rect(x-2,y,3,h,'#a96056')
     for(let k=0;k<6;k++)rect(x-3+(a%2?-2:2)*k,y+18-k*2,6,3,'#512e49')
     for(let z of [-1,1,0]){
      const dx=x+z*round(w*.69)+(z?0:a%9-4),dy=y+(z?3+wrap(a*z,9):-2),r=z?w-4:w
      for(let n=-3;n<=3;n++){
       const width=round(r*[.47,.79,.95,1,.94,.73,.46][n+3])
       rect(dx-width,dy+n*4,width*2,4,greens[n===-3?0:n<2?1:2])
      }
      rect(dx-r+4,dy-4,6,3,greens[0]);rect(dx+4,dy+3,6,3,greens[2])
     }
    }
    rect(0,120,600,8,bank)
    for(let j=0;j<23;j++){
     const x=wrap(j*47-round(51*t),1081)-12
     rect(x,117,17,7,bank);rect(x+6,114,7,4,bank)
     if(j%3){rect(x+4,117,4,3,greens[0]);rect(x+11,115,3,3,ivory)}
    }
   }
   if(rain||snow||sky==='petals'||sky==='leaves')for(let j=0;j<65;j++){
    const x=wrap(round(j*173-X*(rain?1.7:.5)+6*sin(t+j)),612)-6,y=wrap(round(j*37+t*(rain?153:23)),141)-9
    if(rain)line(x,y,x-3,y+9,'#bde9ffac',1.6)
    else if(snow)rect(x,y,3,3,'#fff9ed')
    else {rect(x,y,6,3,greens[1]);rect(x+2,y-2,4,2,greens[0])}
   }
  }
  const Y=j=>168+76*j
  function road(t,selected){
   const dark=night||rain||twilight
   const hue=air?(dark?'#595188':'#76add1'):boat?(dark?'#254269':'#337e9d'):
    trainRide?(dark?'#493650':'#74505b'):urban||car?(dark?'#353754':'#586683'):snow?'#9dbdd4':dark?'#644357':'#b87758'
   rect(0,126,600,234,hue)
   for(let j=0;j<3;j++){
    const y=Y(j)
    if(j%2)rect(0,y-38,600,76,'#20204521')
    if(selected===j){
     rect(0,y-37,600,74,'#ffce5536')
     for(let d of [-1,1])rect(0,y+d*34-1,600,2,'#ffdf769e')
    }
    if(trainRide){
     for(let x=wrap(-round(t*135),28)-20;x<600;x+=28){
      rect(x,y+12,12,22,'#34223e');rect(x+2,y+12,8,20,'#97615a')
     }
     for(let h of [14,26]){rect(0,y+h,600,6,ink);rect(0,y+h,600,2,'#ffdfb7')}
    }else for(let k=0;k<24;k++){
     let x=wrap(k*77-round(t*(boat?95:116)),648)-38,b=y+(k*17)%57-28
     if(air){rect(x,b,36,4,'#fff5ef59');rect(x+6,b-4,18,4,'#fff5ef59')}
     else if(boat||rain){
      rect(x,b,22,2,'#8adced65');rect(x+6,b+4,12,2,'#aaf2ed57')
      if(boat)rect(x+16,b-3,9,3,'#c7ffff89')
     }else{
      rect(x,b,6+k%4*2,3,'#371c412c');rect(x+2,b-2,6,2,'#fffcd743')
     }
    }
    if(!trainRide&&!air&&!boat)for(let h=0;h<5;h++){
     const x=wrap(h*160+j*53-round(t*125),800)-110
     if(rain){
      for(let k=0;k<5;k++){
       const u=x+6*sin(t*4+k)
       rect(round(u),y+5+k*4,23-k*3,2,'#ffcd8266')
      }
     }else if(snow){
      for(let k=0;k<3;k++)rect(x-4*k,y+16+3*k,10+k*10,4,'#fffaf1ca')
     }else if(!urban){
      for(let k=0;k<3;k++)rect(x+4*k,y+18-(k%2)*4,3,5,greens[k])
     }
    }
    if(j)for(let x=wrap(-round(t*128),42)-40;x<600;x+=42)rect(x,y-39,25,3,'#fff3c57a')
   }
   if(!air&&!boat){rect(0,126,600,5,ink);rect(0,127,600,2,snow?ivory:'#f5bc82')}
  }
  function travelers(x,y,t,s=1,happy=false){
   c.save()
   c.translate(round(x),round(y));c.scale(s,s)
   const bob=(boat||air)?round(2*sin(4*t)):0
   if(!air)oval(0,25,54,7,'#160e335e')
   c.translate(0,bob)
   const r=rect,b=ink,w=ivory
   const wheel=(x,y,n)=>{
    dot(x,y,n,b);dot(x,y,n-3,w);dot(x,y,n-5,'#51405d')
    const a=t*9
    for(let j=0;j<4;j++)line(x,y,x+(n-4)*cos(a+j*PI/2),y+(n-4)*sin(a+j*PI/2),'#ffe8a1',1.3)
    dot(x,y,2,b)
   }
   if(bike){
    // Tandem crank and both pairs of shoes share the same phase.
    for(let x of [-39,39])wheel(x,12,15)
    const tube=(a,b,x,y)=>{line(a,b,x,y,ink,6);line(a,b,x,y,accent('bike'),3)}
    tube(-39,12,-24,-6);tube(-39,12,22,12);tube(31,-7,39,12)
    tube(-24,-6,31,-7);tube(22,12,31,-7)
    for(const u of [-18,16]){
     tube(u-6,-6,u,12);tube(u,12,u+14,-6)
     line(u+13,-6,u+11,-15,b,4);line(u+5,-15,u+11,-15,b,4)
     dot(u,12,6,b);dot(u,12,4,gold)
     const pedalX=6*cos(t*9),pedalY=6*sin(t*9)
     castSprites.fly(u-3,10,.61,'cycle',1,u<0,null,null,{pedalX,pedalY,happy})
    }
    r(36,-7,7,6,w)
   }else if(air||car||trainRide||boat){
    if(trainRide||car){
     r(-44,-24,72,42,b,9);r(-40,-20,65,27,trainRide?'#f59945':'#e84052',5)
     r(-37,-18,58,24,'#a5e5ed',5);r(-8,-18,5,24,b)
     if(trainRide){
      r(-54,-25,12,36,b);r(-51,-18,6,18,'#88bcd5');r(-41,-28,56,5,b)
      r(27,-19,10,26,b);r(30,-17,5,14,w);r(34,-13,5,14,b)
     }
    }
    if(air){
     r(-55,-26,14,40,b);r(-53,-24,10,32,rose);r(-53,-19,10,4,w)
     r(-45,-14,10,29,b);r(-44,-12,7,23,rose)
    }
    if(boat){
     line(-36,-25,-36,4,b,4);r(-52,-24,15,9,rose);r(-52,-21,15,2,w)
    }
    for(let j of [-1,1])pilot(j*15-6,air?6:10,air?.64:.56,happy?'cheer':'idle',1,j<0)
    if(boat){
     for(let j=0;j<7;j++){
      r(-51+j*3,4+j*3,103-j*6,3,b)
      if(j&&j<6)r(-46+j*3,4+j*3,93-j*6,3,j>3?rose:w)
     }
     for(let j of [-25,0,25]){dot(j,11,4,b);dot(j,11,2,'#7ccfd5')}
     for(let j of [-1,1]){r(j*38-18,24,36,3,w);r(j*38-28,28,30,2,'#97eeff')}
    }else if(air){
     r(-53,1,103,14,b,6);r(-33,-4,78,25,b,9);r(38,2,14,15,b,6)
     r(-49,4,99,7,w);r(-30,-1,72,18,w,6);r(-27,11,68,5,'#809ccc')
     r(-48,6,92,4,rose);r(44,2,7,12,rose);r(52,-13,3,34,b)
     r(50,2,8,5,gold)
     for(let j=0;j<7;j++){r(-5-j*4,7+j*3,23,4,b);r(-3-j*4,7+j*3,18,3,j>4?rose:w)}
    }else{
     r(-55,0,105,21,b,5);r(-52,3,98,14,trainRide?w:rose,4)
     r(-51,5,96,4,trainRide?rose:'#ff9f82')
     if(trainRide){r(-55,9,103,5,'#309b97');r(-55,16,103,5,b)}
     r(38,5,8,7,gold);r(40,6,6,4,w);r(-53,5,6,6,'#bb2946')
     for(let u of [-33,29])wheel(u,19,trainRide?8:10)
    }
   }else{
    for(let j of [-1,1]){
     const walk=travel==='walk'&&!happy?{stride:sin(7*t+j),hello:0,touch:0,rest:0}:null
     castSprites.fly(j*20,24,1,happy?'cheer':walk?'idle':'run',1,j<0,walk)
    }
    if(rain&&routeItems.some(o=>o.item==='umbrella')){
     const red=accent('umbrella')
     line(0,4,0,-33,b,4);r(-2,-45,4,7,b)
     for(let j=0;j<5;j++){
      let n=[18,33,41,47,51][j]
      r(-n,-43+j*4,n*2,5,b);r(-n+3,-41+j*4,n*2-6,3,red);r(-n*.49,-41+j*4,n*.89,3,'#fff0ce61')
     }
     r(-19,-39,10,4,'#fff3e4ac')
    }
   }
   c.restore()
  }
  function ticket(x,y,s,o,edge=ivory){
   dot(x,y+2,s+2,ink);dot(x,y,s,edge);dot(x,y,s-3,ink);dot(x,y,s-5,ivory)
   o.draw(x,y,s*1.48)
  }
  function barrier(x,y){
   if(air){
    for(let k of [-1,1,0]){
     const h=y+(k?0:-9)
     dot(x+17*k,h,16,ink);dot(x+17*k,h,13,'#8371b7')
    }
    rect(x-19,y-9,38,22,'#8371b7')
    poly(gold,x-3,y-6,x+9,y-6,x+2,y+5,x+10,y+5,x-9,y+26,x-4,y+12,x-13,y+12)
   }else if(boat){
    rect(x-22,y+14,44,7,ink)
    rect(x-15,y-16,30,30,ink,9);rect(x-12,y-14,24,30,rose,8)
    rect(x-12,y-2,24,8,ivory);rect(x-4,y-23,8,8,gold)
    rect(x-31,y+19,52,3,ivory);rect(x-15,y+24,47,3,'#a1fcff')
   }else{
    for(let j of [-1,1]){
     const u=x+j*18
     rect(u-5,y-11,10,35,ink);rect(u-2,y+4,4,17,'#d98653')
     rect(u-9,y+20,18,5,ink);dot(u,y-16,8,ink);dot(u,y-16,5,gold)
    }
    rect(x-33,y-14,66,24,ink,5);rect(x-30,y-11,60,18,ivory)
    for(let j=0;j<3;j++){
     const u=x-30+j*20
     poly('#df4654',u,y+7,u+10,y-11,u+20,y-11,u+10,y+7)
    }
   }
  }
  function trip(api,auto=false){
   let turn=0,lane=1,pos=lane,elapsed=0,street=0,wait=0,error=0,misses=0,success=false,done=false
   const leg=()=>min(2,floor(turn/3))
   const pace=({relaxed:1.2,steady:1,brisk:.88})[p.challenge?.pace]||1
   const assisted=()=>api.easy||misses>=2
   const duration=()=>((turn===0?3:2.33)-leg()*.26)*pace+(api.easy?.63:0)+misses*.68
   const path=[]
   let last=1,rng=seed
   for(let j=0;j<9;j++){
    rng=(Math.imul(rng,1664525)+1013904223)>>>0
    last=(last+1+(rng>>>31))%3
    // Every leg visits all three lanes, with a different start where possible.
    if(j%3===2)last=3-path[j-1]-path[j-2]
    path.push(last)
   }
   const target=()=>path[turn]
   const itemFor=()=>routeItems[(turn===8?0:turn)%routeItems.length]
   function choose(row){
    if(wait>0||done)return
    lane=cap(row,0,2)
    if(instant)resolve()
   }
   function tap(x,y){
    if(y>=126)choose(round((y-168)/76))
   }
   function key(k){
    if(!['ArrowUp','ArrowDown','1','2','3',' ','Enter'].includes(k))return false
    if(!done&&!wait){
     if(k==='ArrowUp'||k==='ArrowDown')lane=cap(lane+(k==='ArrowUp'?-1:1),0,2)
     else if(k===' '||k==='Enter')choose(lane)
     else choose(+k-1)
    }
    return true
   }
   function resolve(){
    success=lane===target()
    if(success){
     wait=instant?.22:turn%3===2?.88:.43
     api.fx(215,Y(lane),gold)
     if(turn===8){done=true;api.win()}
    }else{
     misses=min(3,misses+1);error=.8
     api.say('Try lane '+(target()+1)+'. You kept your progress.')
     if(!instant)wait=.88
    }
   }
   function next(){
    if(success){turn++;misses=0;api.say(leg()===1?'Take the open lane.':tip)}
    elapsed=0;success=false
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    if(!instant&&!done)street+=dt
    if(!done&&dt>0){
     error=max(0,error-dt)
     if(wait>0){
      wait=max(0,wait-dt)
      if(!wait)next()
     }else if(!instant){
      elapsed+=dt
      if(auto&&elapsed>duration()*.45)lane=target()
      if(elapsed>=duration()){
       // After two misses the crossing holds until the player steers to it.
       if(misses>=2&&lane!==target())elapsed=duration()
       else resolve()
      }
     }
    }
    const active=target(),part=leg(),o=itemFor(),hit=success&&!!wait
    const progress=instant?.43:cap(elapsed/duration())
    const x=hit?217:round(mix(555,217,progress))
    const help=assisted()||!!error||hit
    const row=Y(active)
    panorama(street,part);road(street,lane)
    for(let h=135;h<355;h+=13)rect(215,h,4,7,'#ffefbdc4')
    for(let j=0;j<3;j++){
     const y=Y(j),selected=lane===j,match=j===active
     rect(7,y-23,39,46,ink,9);rect(10,y-20,33,40,selected?gold:'#594368',6)
     fitInk(j+1,26,y+1,26,25,selected?ink:ivory)
     if(help&&match){
      rect(48,y-32,544,64,'#fff2a822',13)
      for(let u of [55,568]){line(u,y-8,u+9,y,gold,5);line(u+9,y,u,y+8,gold,5)}
     }
     if(hit&&!match)continue
     if(!match&&(part===1||part===2&&j===(active+1)%3))barrier(x,y)
     else{
      const other=signs.filter(s=>s.item!==o.item)
      const decoy=other[(seed+turn+(j-active+3)%3)%other.length]
      if(help&&match)glow(x,y,56,'#ffca5e')
      ticket(x,y,31,match?o:decoy,help&&match?gold:ivory)
     }
    }
    pos=instant?lane:mix(pos,lane,min(1,dt*17))
    travelers(120,Y(pos),street,1,hit)
    if(hit){
     stardust(x,row,street,13,53,30)
     rect(291,row-22,270,44,ink,10)
     fitInk(done?destination:turn%3===2?o.label+'  ✓':o.label,426,row+1,244,22,gold)
    }
    rect(7,6,349,58,ink,13)
    ticket(40,34,27,o,gold)
    fitInk(beats[part],206,22,264,20,ivory)
    fitInk((error||misses>=2)&&!hit?'Try lane '+(active+1):part===1?'Open lane':o.label,206,46,259,19,gold)
    rect(367,6,226,58,ink,13)
    fitInk(part===0?place:destination,480,24,204,21,ivory)
    for(let j=0;j<9;j++){
     const u=382+j*21+floor(j/3)*6
     rect(u,43,17,9,j<turn||j===turn&&hit?jade:j===turn?gold:'#675476',3)
    }
   }
   return {key,tap,draw,finished:()=>done,solvedView:draw}
  }
  // A wide, quiet postcard for the opening and the memory page.
  function postcard(t,finish=false){
   const u=instant?0:finish?min(1.45,t):t
   const q=instant?1:ease(u/1.45)
   c.save()
   c.translate(-150,-4);c.scale(1.5,1.65)
   panorama(u,finish?2:0);road(u,-1)
   c.restore()
   const x=300-(1-q)*80
   travelers(x,277,u,2.36,finish&&q>.85)
   const row=routeItems.slice(0,5)
   for(let k=0;k<row.length;k++){
    const off=k-(row.length-1)/2,y=52+off*off*5
    glow(300+79*off,y,60,'#ffca5e')
    ticket(300+79*off,y,34,row[k],gold)
   }
   rect(174,117,252,45,ink,12)
   fitInk(finish?destination:place,300,139,224,23,ivory)
   for(let side of [-1,1])star(300+side*146,140,9+sin(3*u),gold)
  }
  function preview(){
   let demo
   return (t,dt)=>{
    if(!instant&&t<2.35)return postcard(t)
    if(!demo||demo.finished())demo=trip(gameAPI(),true)
    demo.draw(t,dt)
   }
  }
  return {...card,cameo:(t,finish=false)=>finish&&paperArt?.echo?cameo(t,true):postcard(t,finish),worldInk:null,tip,goal,timed:!instant,directed:true,preview,build:api=>trip(api)}
 }

 // Only newly directed cinema memories use the projector. Old gifts keep their original game.
 if(mode==='catalog'&&(p.id===63||p.id===105)&&p.challenge?.twist==='reels'){
  const {pace,rounds}=p.challenge
  const cue=instant?'Choose the strip with arrows on gold.':'Tap when the white arrows meet gold.'
  const help=instant?'One strip is lined up. Tap it or press 1, 2 or 3. Find three matches to reveal each scene.':
   'Watch the lit strip. Tap anywhere or press Space or Enter when its arrows reach the gold marks. Lock three strips to play the scene. Missed it? Wait for the next pass.'
  const seed=Array.from(place+name).reduce((n,s)=>n+s.codePointAt(0),0)
  function projector(api,auto=false){
   const night='#211834',gold='#ffcc4c',white='#fffdf0'
   let lap=0,locks=0,elapsed=0,phase=0,miss=0,wait=0,error=0,complete=false,retries=0
   const active=()=>[0,2,1,0][lap]+locks
   const correct=()=>[0,2,1,2,0,1,0,1,2,1,0,2][(seed+lap*3+locks)%12]
   const gap=()=>min(46,23-lap*2+miss*7+(api.easy?8:0))
   const shift=()=>round((locks%2?-1:1)*75*cos(phase))
   const ready=()=>abs(shift())<=gap()
   function tap(x){
    if(wait||complete||error>0&&!instant)return
    const j=instant?cap(floor((x-75)/150),0,2):active()%3
    if(instant?j!==correct():!ready()){
     miss=min(miss+1,4);error=.33
     retries++
     api.say(instant?'Look for arrows level with both gold marks.':retries>=2?'The arrows will wait on gold.':'Try again. Watch for the gold flash.')
     return
    }
    api.fx(150+150*j,174,gold)
    locks++;phase=miss=error=0
    if(locks===3){
     wait=instant?.75:1.61
     api.say('Reel '+(lap+1)+' restored!')
    }else{
     wait=instant?.2:.39
     api.say(locks===2?'One more! '+cue:cue)
    }
   }
   function key(k){
    if(instant&&/^[123]$/.test(k))tap(+k*150)
    else if(!instant&&(k===' '||k==='Enter'))tap(300)
    else return false
    return true
   }
   // All three strips share one little animated panorama. Draw it continuously
   // once the joins lock, so the restored frame holds through the applause.
   function picture(t){
    const snug=paperArt?.echo?.act==='lean'
    const view=(seed+lap)%4
    const colors=[['#452576','#e25d88','#ffd786'],['#22396e','#389cb4','#ffefbe'],
     ['#251b53','#6053a0','#f6a7a6'],['#278aa9','#82d9db','#ffdd96']][view]
    rect(75,70,450,214,grad(70,284,...colors))
    for(let k=0;k<28;k++)star(81+k*83%447,82+k*29%91,2+sin(t*3+k),milk)
    const moon=lap%2?413:185
    glow(moon,135,69,'#ffe08a');dot(moon,135,29,milk)
    if(view===2)dot(moon+9,128,25,'#494189')
    if(view===0||view===2){
     for(let j=0;j<20;j++){
      const x=75+j*24,y=198-(j*13%54)
      rect(x,y,25,250-y,'#422d61')
      rect(x+6,y-6,11,8,'#422d61')
      for(let k=0;k<6;k++)rect(x+4+k%2*10,y+7+floor(k/2)*12,5,6,(k+j)%3?sun:'#a35781')
     }
     for(let j=0;j<9;j++){
      const x=100+j*51+6*sin(t+j),y=184-(j*33+t*12)%107
      glow(x,y,19,'#ff9b49');rect(x-5,y-7,11,15,ruby,4);rect(x-3,y-6,7,11,sun);rect(x-2,y+2,5,5,white)
     }
    }else{
     for(let j=0;j<6;j++){
      const x=69+j*94,y=150+j*33%48
      poly('#40557e',x-85,227,x,y,x+89,227)
      poly('#fff0dd',x-25,y+24,x,y,x+27,y+24,x+10,y+20,x+2,y+27,x-9,y+17)
     }
     rect(75,207,450,55,'#367f9b')
     for(let k=0;k<28;k++)rect(80+k*171%426+6*cos(t*2+k),212+k*7%40,7+k%13,3,k%3?pool:milk)
    }
    rect(75,245,450,50,night);rect(75,244,450,6,'#eb7890')
    for(const side of [-1,1]){
     const moveIn=snug?cap((lap+(locks===3?(instant?1:1-smooth(wait/1.61)/3):locks/3))/rounds):0
     const x=300+side*mix(123,37,moveIn)
     rect(x-45,219,90,68,'#981f49',18);rect(x-40,222,80,64,'#e44655',14)
     if(snug)at(x,263,1,()=>dockPilot(0,0,2.06,-side,side>0,1,0,moveIn,moveIn),-side*.09*moveIn)
     else pilot(x,263-(locks===3?abs(sin(4*t))*11:0),2.05,locks===3?'cheer':'idle',-side,side>0)
     rect(x-46,252,92,34,'#811e45',12);rect(x-42,254,84,7,ruby,4)
    }
    const y=(snug?117:181)+4*cos(t*2)
    const cameoArt=bits[lap-1]?.draw||prop
    glow(300,y,67,'#ffbe52');cameoArt(300,y,snug?50:74,.09*sin(2*t))
    for(const side of [-1,1])star(300+side*43,y+side*22,8+3*cos(3*t),milk)
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    elapsed+=dt
    if(wait){
     wait=max(0,wait-dt)
     if(!wait&&locks===3&&!complete){
      if(lap+1===rounds){complete=true;api.win()}
      else{lap++;locks=0;phase=0;api.say(cue)}
     }
    }else if(!complete){
     error=max(0,error-dt)
     if(!instant&&!(retries>=2&&ready()))phase+=dt*({relaxed:.79,steady:.9,brisk:1.08}[pace]||1)*(1+.09*lap+.055*locks)/(1+.16*miss)
     if(auto&&ready()&&abs(shift())<8)tap(300)
    }
    const film=instant?0:floor(elapsed*16)/16,show=locks===3
    rect(0,0,600,360,'#231333aa')
    for(const s of [-1,1])for(let j=0;j<4;j++){
     const x=300+s*(244+j*18)
     rect(x-10,0,21,360,['#651934','#a32147','#cf3952','#811539'][j])
     rect(x-9,0,4,360,'#ff76824d')
    }
    rect(59,53,482,244,night,14)
    for(let k=0;k<23;k++)for(const y of [58,284])rect(77+k*20,y,8,7,show?sun:milk,2)
    const mid=175,hot=active()%3
    for(let j=0;j<3;j++){
     const x=75+150*j,lit=instant||j===hot
     const fixed=show||(!instant&&(j+3-[0,2,1,0][lap])%3<locks)
     const offset=fixed?0:instant?j===correct()?0:(j%2?-42:52):lit?shift():j%2?-57:49
     c.save();c.beginPath();c.rect(x,70,150,210);c.clip()
     rect(x,70,150,210,night)
     c.save();c.translate(0,offset);picture(film);c.restore()
     if(offset)for(let k=0;k<7;k++)rect(x+11+20*k,offset>0?56+offset:286+offset,9,8,'#ebe1ff77',2)
     if(!lit&&!fixed)rect(x,70,150,210,'#24193487')
     c.restore()
     if(show)continue
     if(!instant&&fixed){star(x+75,89,12,night);star(x+75,89,9,gold);continue}
     if(!lit)continue
     const aligned=!instant&&ready()
     const edge=aligned?gold:instant?milk:pool
     for(const d of [0,1]){
      rect(x+147*d,70,3,210,edge);rect(x,70+207*d,150,3,edge)
      const a=d?x+150:x,b=d?-1:1,y=mid+offset
      const w=instant?13:gap()
      rect(d?a-13:a,mid-w,13,w*2,night)
      rect(d?a-10:a,mid-w+3,10,w*2-6,gold)
      for(const h of [13,9])poly(h===13?night:white,a+b*6,y,a+b*(h+16),y-h,a+b*(h+16),y+h)
     }
     if(instant){dot(x+75,90,15,night);fitInk(j+1,x+75,90,24,19,milk)}
    }
    rect(67,6,466,42,night,14)
    fitInk(place,188,27,206,20,milk);fitInk('Reel '+(lap+1)+' / '+rounds,361,27,117,20,sun)
    for(let j=0;j<3;j++)star(441+j*33,27,10,j<locks?gold:'#70516d')
    const title=show?'Scene restored!':error?'Try again':instant?cue:ready()?'Tap now!':wait?'Locked!':'Line up the arrows'
    rect(93,303,414,46,night,14)
    fitInk(title,300,326,388,23,show||!instant&&ready()?gold:milk)
   }
   return {tap,key,draw,solvedView:draw,finished:()=>complete}
  }
  function preview(){
   let demo
   return (t,dt)=>{
    if(!demo||demo.finished())demo=projector(gameAPI(),true)
    stage(g.id,t,i);worldInk(t)
    demo.draw(t,dt)
   }
  }
  return {...card,tip:cue,goal:help,timed:!instant,directed:true,preview,build:api=>projector(api)}
 }

 // A sequence is a small scripted adventure. Only these five controls
 // interpret model data. Every frame, input and transition runs locally.
 if(mode==='sequence'&&p.sequence){
  const {objective}=p.sequence
  const steps=p.sequence.steps.map((step,j)=>j?step:{...step,item:p.item,color:p.color,name:p.name})
  const album=p.sequence.version===2
  const controls=album?{
   collect:'Turn over two cards at a time. Match every pair.',
   guide:'Turn the path pieces to connect both ends.',
   time:'Tap when the keepsake reaches each gold ring.',
   mend:'Swap the pieces. Tap a red one twice to turn it.',
   share:'Balance the portions. Split and serve both plates.'
  }:{
   collect:'Pick the matching keepsake.',
   guide:'Tap the glowing stops in order, or drag through them.',
   time:'Tap when the object swings into the gold ring.',
   mend:'Tap two pieces to swap them.',
   share:'Drag the cut until both plates match. Tap Split.'
  }
  if(!Array.isArray(steps)||steps.length<2||steps.length>3||
    steps.some(k=>!k||typeof k.action!=='string'||typeof k.name!=='string'))return card
  const props=steps.map(k=>makeSceneInk(k.item,k.color,k.item==='cookie'&&/heart|心形|爱心/i.test(k.name+' '+m.body))?.prop)
  if(props.some(x=>!x)||steps.some(k=>!Object.hasOwn(controls,k.gesture)))return card
  const length=steps.length,tip=objective
  const goal=steps.map((k,j)=>(j+1)+'. '+k.action+' · '+controls[k.gesture]).join(' ')+(album?' Use taps, or arrows and Enter.':'')
  const timed=steps.some(k=>k.gesture==='time'||album&&k.gesture==='share'&&!instant)
  // Each page is determined by the accepted artwork and the written action.
  // No random redraws between the demonstration and the actual game.
  function albumPage(api,auto,page,finish){
   const step=steps[page],art=props[page]
   const pairs=step.gesture==='collect',map=step.gesture==='guide'
   const pace=api.easy?0:p.challenge?.pace==='brisk'?2:p.challenge?.pace==='steady'?1:0
   const seed=Array.from(step.action+step.name).reduce((n,s)=>(n*31+s.codePointAt(0))%65521,arrangement+page)
   let state=seed
   const pick=maxValue=>{state=state*16807%2147483647||73;return state%maxValue}
   const pictures=[art,...accents.map(k=>k.draw)]
   const labels=[step.name,...accents.map(k=>k.source)]
   if(pixels.length){pictures.push((x,y,s)=>littleSprite(x,y,s/12,0));labels.push(paperArt.icon.source)}
   for(let q=1;q<length;q++){
    pictures.push(props[(page+q)%length]);labels.push(steps[(page+q)%length].name)
   }
   for(const [object,ink] of [['heart','red'],['star','yellow'],['flower','pink'],['gift','green']]){
    if(pictures.length>=4)break
    if(!steps.some(s=>s.item===object)&&!accents.some(s=>s.item===object))pictures.push(makeSceneInk(object,ink).prop)
   }
   const fullPage=length===2
   let clock=0,last=0,attempts=0,focus=0,done=false,idle=0
   const help=()=>api.easy||attempts>=2||idle>5+pace
   const cols=pairs&&!fullPage?3:4
   const stepX=pairs?126:108
   const point=q=>[300+(q%cols-(cols-1)/2)*stepX,124+108*floor(q/cols)]
   function close(x,y){if(done)return;done=true;finish(x,y)}
   function strip(caption){
    rect(38,299,524,48,base,12);rect(42,303,516,40,plum,9)
    fitInk(place,134,323,163,18,milk)
    rect(226,310,2,26,sun)
    fitInk(caption,391,323,303,19,sun)
   }
   function frame(x,y,edge){
    rect(x-52,y-50,104,100,base,13);rect(x-49,y-47,98,94,edge,11)
    rect(x-44,y-42,88,84,plum,9)
   }
   // Leave an incorrect pair face up until the next choice. Never remove
   // a correct pair and never run an automatic timer on the player's turn.
   let first=-1,other=-1,matched=0
   const deck=Array.from({length:cols*2},(_,q)=>q%cols)
   const saved=new Set()
   if(pairs){
    for(let i=deck.length-1;i>0;i--){
     const k=pick(i+1)
     ;[deck[k],deck[i]]=[deck[i],deck[k]]
    }
   }
   const mate=q=>deck.findIndex((id,k)=>k!==q&&id===deck[q])
   function flip(q){
    if(saved.has(q))return
    if(other>=0)first=other=-1
    if(first===q)return
    if(first<0){first=q;return}
    if(deck[first]!==deck[q]){
     other=q;attempts++
     api.say(help()?'Turn one over. Look for the gold corner.':'Try another pair.')
     return
    }
    saved.add(first);saved.add(q);matched++
    first=other=-1;attempts=idle=0
    const [x,y]=point(q)
    if(matched===cols)close(x,y)
    else{api.fx(x,y,sun);api.say(controls.collect)}
   }
   function cards(){
    const guide=help()&&first>=0&&other<0?mate(first):-1
    for(let q=0;q<deck.length;q++){
     const [x,y]=point(q),kept=saved.has(q),face=kept||q===first||q===other
     const edge=q===focus?milk:kept?pool:face&&other>=0?ruby:face||q===guide?sun:'#cc865c'
     frame(x,y,edge)
     if(face){
      rect(x-43,y-41,86,82,kept?'#fff0c7':'#f9c98e',8)
      pictures[deck[q]](x,y,72)
      if(kept){dot(x+33,y+32,13,base);dot(x+33,y+32,10,pool);checkMark(x+33,y+32)}
     }else{
      for(const d of [-1,1]){
       line(x-34,y+d*29,x-22,y+d*29,'#c5858c',3)
       line(x+34,y+d*29,x+22,y+d*29,'#c5858c',3)
      }
      dot(x,y,23,base);dot(x,y,20,q===guide?sun:'#945276')
      fitInk(q+1,x,y,30,23,q===guide?base:milk)
      if(q===guide){star(x+32,y-30,14,base);star(x+32,y-30,10,sun)}
     }
    }
    const wanted=labels[deck[first]]
    strip(matched+' / '+cols+'   '+(other>=0?'Try a new pair':first>=0?wanted?'Match '+trimLabel(wanted,18):'Find its match':'Match the pictures'))
    if(auto&&!instant&&!done&&clock-last>.61){
     last=clock;focus=first<0?deck.findIndex((_,q)=>!saved.has(q)):mate(first);flip(focus)
    }
   }
   function checkMark(x,y){
    line(x-5,y,x-1,y+4,base,3);line(x-1,y+4,x+5,y-4,base,3)
   }
   // A route has a single entry and exit per tile. West to east, with
   // two or three vertical crossings. Correct connected pieces stay put.
   const pieces=[],tiles=[],solved=new Set()
   const turn=mask=>(mask<<1&15)|(mask>>3)
   const from=seed%2
   let row=from,travelled=0
   if(map){
    const skip=pick(cols),extra=fullPage?-1:(skip+2)%cols
    for(let k=0;k<cols;k++){
     const change=k!==skip&&k!==extra
     const add=(target)=>{
      const q=k+row*cols
      let pose=target
      const turns=target===10?1:1+pick(3)
      for(let n=0;n<turns;n++)pose=turn(pose)
      pieces.push(q);tiles[q]={pose,target}
     }
     if(change){add(8|(row?1:4));row=1-row;add(2|(row?1:4))}
     else add(10)
    }
    focus=pieces[0]
   }
   function twist(q){
    const tile=tiles[q]
    if(!tile||solved.has(q))return
    tile.pose=turn(tile.pose)
    if(tile.pose!==tile.target){attempts++;return}
    solved.add(q);idle=attempts=0
    while(travelled<pieces.length&&solved.has(pieces[travelled]))travelled++
    if(travelled===pieces.length)close(557,124+108*row)
    else api.fx(...point(q),pool)
   }
   function roads(){
    const A=124+108*from,B=124+108*row
    for(const [x,y,d] of [[60,A,1],[540,B,-1]]){
     line(x,y,x+26*d,y,base,21);line(x,y,x+26*d,y,pool,11)
    }
    const current=pieces[travelled]
    for(let q=0;q<8;q++){
     const [x,y]=point(q),tile=tiles[q]
     if(!tile){
      dot(x,y,34,base);dot(x,y,30,milk)
      if(accents.length)accents[q%accents.length].draw(x,y,48)
      else if(pixels.length)littleSprite(x,y,3,0)
      else{star(x,y,20,plum);star(x,y,13,sun)}
      continue
     }
     const fixed=solved.has(q),lit=q===current
     frame(x,y,q===focus?milk:fixed?pool:lit?sun:'#c5917e')
     for(const [bit,dx,dy] of [[1,0,-1],[2,1,0],[4,0,1],[8,-1,0]]){
      if(!(tile.pose&bit))continue
      line(x,y,x+dx*51,y+dy*51,base,21)
      line(x,y,x+dx*51,y+dy*51,fixed?pool:lit?sun:milk,11)
     }
     if(fixed){dot(x,y,14,pool);checkMark(x,y)}
     else{
      dot(x,y,19,base);dot(x,y,16,lit?sun:plum)
      const ink=lit?base:milk
      for(let n=0;n<9;n++){
       const a=(n+1)*PI/6,b=a+PI/6
       line(x+9*cos(a),y+9*sin(a),x+9*cos(b),y+9*sin(b),ink,3)
      }
      poly(ink,x+2,y-13,x+12,y-5,x+1,y-3)
      if(lit&&help()){star(x+31,y-29,14,base);star(x+31,y-29,10,sun)}
     }
    }
    const [x,y]=travelled?point(pieces[travelled-1]):[44,A]
    const endpoint=props[page+1]||props[0]
    dot(557,B,38,base);dot(557,B,34,milk)
    if(!done)endpoint(557,B,53)
    const u=done?557:x,v=done?B:y
    dot(u,v,37,base);dot(u,v,33,sun);art(u,v,61)
    strip(help()?'Turn the starred piece':'Turn pieces to join the path')
    if(auto&&!instant&&!done&&clock-last>.45){last=clock;twist(current)}
   }
   // A continuous swing, with one new mark at a time. Late attempts
   // widen the window, then park the keepsake inside its next ring.
   const side=seed%2?1:-1
   const marks=fullPage?[.62,-.62,.62,-.62,0]:[.62,-.62,0]
   let won=0,angle=0,swing=-1,radius=.23
   const target=()=>marks[min(won,marks.length-1)]
   const ready=()=>abs(swing-target())<radius
   function catchMark(){
    if(!ready()){attempts++;api.say('Wait for the gold ring.');return}
    const x=300+side*189*swing,y=200-69*swing*swing
    if(++won===marks.length){close(x,y);return}
    radius=.23;idle=attempts=0;api.fx(x,y,sun);api.say(controls.time)
   }
   function swingGame(dt){
    radius=.23+min(3,attempts)*.04
    if(!done&&!(attempts>=3&&ready())){
     angle+=dt*(1.32+pace*.17-.14*min(3,attempts))
     swing=instant?[-1,-.62,0,.62,1,.62,0,-.62][floor(angle*1.9)%8]:-cos(angle)
    }
    const x=300+side*189*swing,y=200-69*swing*swing
    const a=300+side*189*target(),b=200-69*target()*target()
    for(let n=0;n<marks.length;n++){
     const X=300+36*(n-(marks.length-1)/2)
     dot(X,275,16,base);star(X,275,10,n<won?pool:n===won?sun:plum)
    }
    line(300,74,x,y,base,9);line(300,74,x,y,sun,4)
    dot(300,74,12,base);dot(300,74,7,sun)
    glow(a,b,84,ready()?'#ffef73':'#ff8c58')
    dot(a,b,58,base);dot(a,b,53,ready()?sun:plum);dot(a,b,42,base)
    for(let q=0;q<12;q++)dot(a+48*cos(q*PI/6),b+48*sin(q*PI/6),3,milk)
    if(ready())for(let d of [-1,1])star(a+d*70,b,11,sun)
    art(x,y,84,instant?0:swing*.18)
    for(const d of [-1,1])pilot(300+d*218,285,1.43,done?'cheer':'idle',-d,d>0)
    strip(ready()?'Catch now!':'Wait for the gold ring')
    if(auto&&!instant&&ready()&&!done&&abs(swing-target())<.1)catchMark()
   }
   function select(q){
    if(map&&(!tiles[q]||solved.has(q)))return
    focus=q
    if(pairs)flip(q)
    else twist(q)
   }
   function tap(x,y){
    if(done)return
    if(!pairs&&!map)return catchMark()
    for(let q=0;q<cols*2;q++){
     const [a,b]=point(q)
     if(abs(x-a)<=stepX/2&&abs(y-b)<=54){select(q);return}
    }
   }
   function key(k){
    if(done)return false
    const n=cols*2,dx=+(k==='ArrowRight')-(k==='ArrowLeft'),dy=+(k==='ArrowDown')-(k==='ArrowUp')
    if((pairs||map)&&(dx||dy)){
     const next=(focus+dx+dy*cols+n)%n
     focus=next
     if(map)for(let count=0;count<n&&(!tiles[focus]||solved.has(focus));count++)focus=(focus+(dx||dy)+n)%n
    }else if(pairs&&/^[1-8]$/.test(k)&&+k<=n)select(+k-1)
    else if(k==='Enter'||k===' '){
     if(pairs||map)select(focus)
     else catchMark()
    }else return false
    return true
   }
   function draw(time,dt){
    if(!done){idle+=dt;clock+=dt}
    if(pairs)cards()
    else if(map)roads()
    else swingGame(dt)
   }
   return {draw,key,tap,move(){}}
  }
  function quest(api,auto=false){
   let j=0,step,art,verb,child,age=0,cleared=false,pause=0,focus=0,wrong=0,hint='',failures=0
   let path=[],node=0,swing=0,angle=0,X=0,Y=0,caughtX=0,caughtY=0
   const say=s=>{if(hint!==s){hint=s;api.say(s)}}
   function check(x,y,s){
    line(x-7*s,y,x-2*s,y+5*s,base,3*s);line(x-2*s,y+5*s,x+8*s,y-6*s,base,3*s)
   }
   function banner(){
    rect(9,5,582,52,base,13);rect(12,8,576,46,plum,11)
    art(40,31,40)
    const chars=Array.from(step.action),lines=chars.length>28
    if(lines){
     const at=Math.ceil(chars.length/2),space=chars.lastIndexOf(' ',at+3)
     const b=space>=at-6?space:at
     fitInk(chars.slice(0,b).join(''),274,21,416,18,milk)
     fitInk(chars.slice(b).join('').trim(),274,41,416,18,milk)
    }else fitInk(step.action,274,31,416,21,milk)
    for(let k=0;k<length;k++){
     const x=565-(length-k-1)*31,done=k<j||k===j&&cleared
     dot(x,31,14,done?pool:k===j?sun:base)
     if(done&&album){
      dot(x,31,13,milk);props[k](x,31,23)
     }else if(done)check(x,31,.85)
     else fitInk(k+1,x,31,21,18,k===j?base:milk)
    }
   }
   function begin(){
    step=steps[j];art=props[j];verb=step.gesture
    child=null;age=focus=wrong=failures=pause=node=0;cleared=false
    const instruction=!album&&verb==='collect'?'Tap '+step.name+'.':controls[verb]
    say(instruction)
    if(verb==='mend'||verb==='share'){
     const challenge=album?{...p.challenge,rounds:1}:null
     const plan={...p,...step,challenge,sequence:null,mode:verb==='mend'?'repair':'share',count:2}
     child=directGame(g,{...m,plan}).build({...api,quest:true,album,fullPage:album&&length===2,auto,win:()=>finish(300,175)})
    }else if(album){
     child=albumPage(api,auto,j,finish)
     return
    }
    angle=0
    if(verb==='guide'){
     const n=arrangement+47*j,k=n%2?1:-1
     path=[[83,174],[207+n%34,178+(48+n%27)*k],[365+floor(n/7)%31,178-(48+floor(n/11)%26)*k],[517,174]]
    }
   }
   function finish(x,y){
    if(cleared)return
    caughtX=x;caughtY=y;cleared=true;pause=0
    if(!child||album&&verb!=='mend'&&verb!=='share')api.fx(x,y,sun)
    if(j+1===length)api.win()
    else say(step.name+' ✓')
   }
   function miss(){wrong=.46;failures++}
   const rank=q=>(q+length-1)%length
   const center=q=>300+(q-(length-1)/2)*181
   const timedHit=()=>abs(X-300)<47+min(18,failures*5)
   function choose(q){
    if(rank(q)===j)finish(center(q),173)
    else{miss();say('Look for '+step.name+'.')}
   }
   function advance(){
    if(++node===path.length-1)finish(...path[node])
    else api.fx(...path[node],sun)
   }
   function tap(x,y){
    if(cleared)return
    if(child){child.tap(x,y);return}
    if(verb==='collect'){
     for(let q=0;q<length;q++)if(abs(x-center(q))<85&&y>=80&&y<=293)choose(focus=q)
    }else if(verb==='guide')move(x,y)
    else if(timedHit())finish(X,Y)
    else{miss();say('Watch for the gold glow.')}
   }
   function move(x,y){
    if(cleared)return
    if(child){child.move(x,y);return}
    if(verb==='guide'){
     const [A,B]=path[node+1]
     if(Math.hypot(x-A,y-B)<57)advance()
    }
   }
   function key(k){
    if(cleared)return false
    if(child)return child.key(k)
    if(verb==='collect'&&/^[123]$/.test(k)&&+k<=length)choose(focus=+k-1)
    else if(verb==='collect'&&['ArrowLeft','ArrowRight'].includes(k))focus=(focus+length+(k==='ArrowLeft'?-1:1))%length
    else if(k==='Enter'||k===' '){
     if(verb==='collect')choose(focus)
     else if(verb==='guide')advance()
     else tap(300,170)
    }else return false
    return true
   }
   function shelf(){
    for(let q=0;q<length;q++){
     const k=rank(q),x=center(q),glint=(auto&&age>1.32||failures||cleared)&&k===j
     const y=170+(instant?0:4*sin(age*2.9+q))
     const edge=glint?sun:focus===q?milk:'#dfa576'
     rect(x-79,87,158,203,base,23);rect(x-75,91,150,195,edge,20)
     rect(x-71,95,142,187,grad(95,282,'#64376b','#ce6173','#ffd288'),17)
     for(let d of [-1,1])star(x+d*55,119,6,edge)
     oval(x,224,54,9,'#6a314d72');glow(x,y,66,glint?'#ffde66':'#ffe9ad')
     props[k](x+(focus===q&&wrong&&!instant?6*sin(38*wrong):0),y,106)
     rect(x-69,243,138,37,base,10);fitInk(steps[k].name,x,261,129,19,milk)
     dot(x,90,19,base);dot(x,90,15,edge);fitInk(q+1,x,90,21,19,base)
     if(auto&&age>1.88&&k===j&&!cleared)choose(q)
    }
   }
   function route(){
    for(let q=1;q<path.length;q++){
     const [x,y]=path[q-1],[u,v]=path[q]
     line(x,y,u,v,base,12);line(x,y,u,v,q<=node?pool:'#aa6084',7)
     for(let h=1;h<8;h++)dot(mix(x,u,h/8),mix(y,v,h/8),2,milk)
    }
    for(let q=0;q<path.length;q++){
     const [x,y]=path[q],lit=q===node+1
     if(lit)glow(x,y,58,'#ffd05a')
     dot(x,y,27,base);dot(x,y,23,q<=node?pool:lit?sun:plum)
     if(lit){star(x,y,17,base);star(x,y,instant?12:12+2*sin(age*5),milk)}
     else if(q<node)check(x,y,1.28)
     else if(q>node)fitInk(q,x,y,24,20,milk)
    }
    // Show the next step at the destination, like a stamp on a ticket.
    const arrival=props[j+1]||accents[0]?.draw
    if(arrival&&node<path.length-1){
     const [x,y]=path[path.length-1]
     line(x,y-24,x,y-35,base,6)
     dot(x,y-57,27,base);dot(x,y-57,23,milk);arrival(x,y-57,41)
    }
    const [x,y]=path[node]
    glow(x,y,51,'#ffbc38');art(x,y,84)
    for(const d of [-1,1]){
     const X=300+215*d
     oval(X,315,39,7,'#351d417a')
     pilot(X,310,1.45,cleared?'cheer':d>0?'idle':'throw',-d,d>0)
    }
    if(!cleared&&auto&&age>.83*(node+1))advance()
   }
   function pendulum(dt){
    if(!cleared){
     // Integrate the next movement. Changing speed after a miss must
     // never re-evaluate the entire history at the slower speed.
     angle+=dt*(1.84-.15*min(4,failures))
     swing=instant?[-.8,-.42,0,0,.42,.8,.42,0,0,-.42][floor(age*2.6)%10]:sin(angle-PI/2)
     X=300+swing*193;Y=232-94*swing*swing
    }
    const ready=timedHit()
    line(300,67,X,Y,base,9);line(300,67,X,Y,sun,4)
    dot(300,67,13,base);dot(300,67,8,sun)
    glow(300,232,95,ready?'#ffcc47':'#d55b9a')
    dot(300,232,59,base);dot(300,232,54,ready?sun:plum);dot(300,232,44,base)
    for(let q=0;q<12;q++)dot(300+49*cos(q*PI/6),232+49*sin(q*PI/6),3,milk)
    if(ready)for(let d of [-1,1])star(300+d*77,232,13,sun)
    art(X,Y,97,swing*.18)
    for(const d of [-1,1]){
     const x=300+d*189
     oval(x,292,37,7,'#351d417a');pilot(x,289,1.64,cleared?'cheer':'idle',-d,d>0)
    }
    if(auto&&age>1.7&&ready&&!cleared)finish(X,Y)
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    if(cleared){
     pause+=dt
     if(pause>.93&&j+1<length){j++;begin()}
    }else age+=dt
    wrong=max(0,wrong-dt)
    if(child)child.draw(t,dt)
    else if(verb==='collect')shelf()
    else if(verb==='guide')route()
    else pendulum(dt)
    banner()
    if(!child){
     rect(150,307,300,40,base,10);rect(154,311,292,32,plum,7)
     const timing=verb==='time'&&!cleared
     const prompt=timing&&timedHit()?'Catch now!':timing&&failures?'Wait for gold…':place
     fitInk(prompt,300,327,244,20,timing&&timedHit()?sun:milk)
     for(const d of [-1,1])star(300+132*d,327,6,sun)
    }
    if(cleared&&album){
     // Collect the finished pages as a row of keepsakes.
     rect(42,294,516,60,base,12)
     const offset=300-(j+1)*25
     for(let k=0;k<=j;k++){
      const x=offset+50*k+25
      dot(x,324,23,k===j?sun:pool);dot(x,324,20,milk);props[k](x,324,37)
     }
     fitInk(step.name,144,324,145,19,milk)
     fitInk(place,456,324,145,19,sun)
    }
    if(cleared&&(!child||album))stardust(caughtX,caughtY,instant?0:t,19,64,53)
   }
   begin()
   return {tap,move,draw,key,solvedView:draw,finished:()=>cleared&&j+1===length&&pause>.95}
  }
  function preview(){
   let game,clock=0
   return (t,dt)=>{
    if(t<2.7&&!instant)return cameo(t)
    if(!game||(album?game.finished()||clock>length*15:clock>length*4.1)){game=quest(gameAPI(),true);clock=0}
    stage(g.id,t,i);worldInk(t)
    c.save();game.draw(clock,dt);c.restore();clock+=dt
   }
  }
  return {...card,tip,goal,timed,directed:true,preview,build:api=>quest(api)}
 }

 if(mode==='catalog'&&p.challenge){
  const pins=card.pins
  const racket=item==='racket'?p:accents.find(bit=>bit.item==='racket')
  const racketColor=racket&&({green:'#42bf77',red:'#ed3444',blue:'#5089ef',pink:'#fc79a9',yellow:'#ffcb3f',brown:'#b57144',purple:'#a66add',white:'#fff5de',orange:'#ef7733'})[racket.color]
  return {...card,pins,build(api){
   const badge=route?.letterPins?.[route.n]?.sceneInk
   return g.build({...api,storyBadge:'@'+(pins.some(pin=>pin.sceneInk===badge)?badge:sceneInk),racketColor})
  }}
 }
 const calm=find||repair||share
 if(!claw&&!guard&&!basket&&!aim&&!calm)return card
 // Slower memories have no countdown. Each goal works with taps, a drag
 // (for the lens and the cut), or arrows followed by Enter.
 function puzzle(api,auto){
  let t=0,cue=0,won=false,winAge=0,held=-1
  const seed=Array.from(name+place).reduce((a,v,j)=>a+(j+1)*v.codePointAt(0),0)
  // Older gifts and individual steps of a sequence use their original one board.
  const ch=(!api.quest||api.album)&&p.challenge,rounds=ch?.rounds||1
  const instruction=api.quest&&!api.album?(repair?'Tap two pieces to swap them.':'Balance the plates. Tap Split.'):tip
  const pace=api.easy?0:ch?.pace==='brisk'?2:ch?.pace==='steady'?1:0
  let lap=0,idle=0,misses=0,rest=0
  const hint=()=>api.easy||misses>=2||idle>4+pace
  function restart(){
   lap++;rest=idle=misses=winAge=t=cue=0
   if(find){clue=0;hideClue()}
   else if(repair)shuffle()
   else deal()
   api.say(instruction)
  }
  function win(a,b){
   if(won||rest)return
   api.fx(a,b,sun)
   if(lap+1<rounds){rest=instant ? .28:.83;api.say('Round '+(lap+1)+' complete!');return}
   won=true;api.win()
  }
  function label(str,x,y,w,accent=milk){
   rect(x-w/2,y-17,w,34,base,9);fitInk(str,x,y,w-15,18,accent)
  }
  function rim(x,y,r,k){
   c.beginPath();c.arc(x,y,r,0,2*PI);c.strokeStyle=k;c.lineWidth=4;c.stroke()
  }

  // Find one lost keepsake. Its position and the nearby objects are fixed
  // for this stop, including the preview, replay and downloaded gift.
  const seat=seed%14
  let slot=seat<7?seat:seat+1
  const x0=j=>86+(j%5)*107,y0=j=>97+floor(j/5)*87
  let a=300,b=184
  let u=x0(slot),v=y0(slot)
  const loot=['🧤','🔑','🌷','🎟','🐰','✉','📷','🧣','💎','🎀','🌙','🍓','☂','🎁','⭐'].filter(h=>h!==symbol)
  // A new picture clue leads to the keepsake. Advance in a full cycle
  // through the hiding places, never leaving it under the previous clue.
  const clues=[]
  if(ch&&find){
   // Prefer details from this memory to the generic trail markers.
   for(const detail of p.illustration?.details||[]){
    if(detail.item===item||clues.some(k=>k[0]===detail.item))continue
    const mark=makeSceneInk(detail.item,detail.color,detail.item==='cookie'&&/heart|心形|爱心/i.test(detail.source))
    if(mark)clues.push([detail.item,trimLabel(detail.source,18),mark.prop,mark.symbol])
   }
   for(const q of [['🔑','key'],['🌷','flower'],['🎟','ticket'],['📷','camera'],['🌙','moon'],['⭐','star']])
    if(q[0]!==symbol)clues.push(q)
  }
  let clue=0
  const depth=()=>!ch?1:rounds===2?4:rounds===3||lap>1?3:2
  const seeking=()=>clue+1<depth()?clues[(lap*2+clue)%clues.length]:null
  function hideClue(){
   const n=(seed+lap*11+clue*5)%14
   slot=n<7?n:n+1;u=x0(slot);v=y0(slot);a=300;b=184
   idle=misses=0
  }
  function target(x,y,size){
   const q=seeking()
   if(q?.[2])q[2](x,y,size)
   else if(q)pixelCharm(q[0],x,y,size,t)
   else prop(x,y,size,.06*sin(t*3))
  }
  const near=()=>Math.hypot(a-u,b-v)
  function search(){
   const cleared=won||rest,z=smooth(winAge/.55),assist=ch&&hint()
   const r=ch?(assist?126:108-pace*9-lap*6):115-N*6
   if(ch&&!cleared){
    if(ch.twist==='drift'&&!instant){
     u=x0(slot)+8*sin(t*2+slot);v=y0(slot)+6*cos(t*2+slot)
    }
    for(let j=0;j<15;j++){dot(x0(j),y0(j),6,base);dot(x0(j),y0(j),3,milk)}
   }
   if(auto&&!instant&&!cleared){
    const s=smooth((t-1.55)/1.22)
    a=mix(300+191*sin(3*t),u,s);b=mix(184+75*sin(5*t),v,s)
    if(t>3.12)tap(u,v)
   }
   const shade=c.createRadialGradient(mix(a,300,z),mix(b,174,z),0,mix(a,300,z),mix(b,174,z),r+42)
   shade.addColorStop(0,'#ffdb5833');shade.addColorStop(.59,'#ffe7a731')
   shade.addColorStop(1,'#1b1339df');rect(0,0,600,360,shade)
   c.save()
   c.beginPath();c.arc(a,b,r,0,2*PI);c.clip()
   if(!cleared)for(let j=0;j<15;j++)if(j!==slot){
    const x=x0(j),y=y0(j)
    if(abs(a-x)<r+50&&abs(b-y)<r+50){
     if(ch?.twist==='decoy'&&(j+lap)%4===0)target(x,y,70)
     else{
      // A generic object that looks like this clue is a decoy too.
      const q=seeking(),n=(seed+j)%loot.length
      const same=q&&loot[n]===(q[3]||q[0])
      pixelCharm(loot[(n+(same?1:0))%loot.length],x,y,75,t)
     }
    }
   }
   if(!cleared){
    glow(u,v,57,'#ffd340');target(u,v,75)
    if(ch){dot(u+29,v-21,14,base);star(u+29,v-21,10,sun)}
   }
   c.restore()
   if(cleared){
    const x=mix(u,300,z),y=mix(v,174,z)
    glow(x,y,55+z*68,'#ffe563');prop(x,y,75+z*80)
    stardust(x,y,t,17,84,60)
   }else{
    line(a+.72*r,b+.72*r,a+r,b+r,base,19);line(a+.72*r,b+.72*r,a+r,b+r,sun,11)
    rim(a,b,r+3,base);rim(a,b,r,sun)
    const h=near()
    if(ch){
     if(assist&&h>48){
      for(let j=1;j<7;j++)dot(mix(a,u,j/7),mix(b,v,j/7),2+j*.55,sun)
      rim(u,v,40+2*sin(t*4),sun)
     }
     rect(33,307,534,44,base,12);target(61,329,36)
     fitInk(h<48?'Tap to collect':'Find '+(seeking()?.[1]||name),197,329,222,20,sun)
     for(let j=0;j<5;j++)rect(320+j*20,333-j*3,16,8+j*3,h<305-j*57?pool:plum,3)
     for(let j=0;j<depth();j++)star(442+34*j,329,11,j<clue?pool:j===clue?sun:plum)
    }else label(h<48?'Tap to pick up':h<110?'Very close':h<215?'Nearby':'Keep looking',300,327,186,h<110?sun:milk)
   }
  }

  // Each piece is a clipped region of the same illustration. Marks in the
  // corners help distinguish almost symmetrical halves of a ring or letter.
  let cols=N>=4?3:2,w=312/cols,h=118
  let tiles=Array.from({length:2*cols},(_,j)=>(j+1+seed%(2*cols-1))%(2*cols))
  let focus=0
  const upside=new Set()
  function shuffle(){
   held=-1;focus=0
   cols=api.album||rounds===2||lap>=(rounds===4?2:1)?3:2;w=312/cols
   const n=cols*2
   // A single cycle guarantees a fresh scramble with n-1 useful swaps.
   tiles=Array.from({length:n},(_,j)=>j)
   for(let j=n-1;j>0;j--){
    const k=(seed*(j+1)+lap*7+j*j+pace+(ch.twist==='rotation'?1:0))%j
    ;[tiles[j],tiles[k]]=[tiles[k],tiles[j]]
   }
   upside.clear()
   if(api.album||lap||ch.twist==='rotation')upside.add((seed+lap)%n)
   if(api.fullPage||lap&&pace===2)upside.add((seed+lap+3)%n)
  }
  const correctAt=(k,j)=>k===j&&!upside.has(k)
  function swap(j){
   if(held===j){
    held=-1
    if(upside.delete(tiles[j])){
     idle=misses=0;api.fx(228+(j%cols+.5)*w,133+floor(j/cols)*h,sun)
     if(tiles.every(correctAt)){win(385,194);return}
    }else misses++
    api.say(instruction);return
   }
   if(held<0){held=j;api.say(upside.has(tiles[j])?'Tap it again to turn it upright.':'Tap another piece to swap.');return}
   const from=held,keep=tiles[held]
   tiles[held]=tiles[j];tiles[j]=keep
   held=-1
   if(ch){
    if(tiles[j]===j||tiles[from]===from)idle=misses=0
    else misses++
   }
   if(tiles.every(correctAt))win(385,194)
   else{
    if(tiles[j]===j)api.fx(228+(j%cols+.5)*w,133+floor(j/cols)*h,pool)
    api.say(instruction)
   }
  }
  function picture(){
   rect(-156,-118,312,236,'#ffdbad')
   rect(-150,-112,300,224,'#9e4663')
   rect(-145,-107,290,214,lap%2?grad(-107,107,'#20366d','#3896a2','#fad898'):grad(-107,107,'#563c7c','#db7393','#ffbc84'))
   if(p.scene==='court'&&item==='racket'){
    // Distinct top, floor and sidelines keep even the thin handle pieces legible.
    rect(-145,-107,290,155,lap%2?'#9dcfdd':'#acd7d9')
    rect(-145,-104,290,9,'#395779')
    for(const x of [-109,-65,65,109]){
     rect(x-11,-102,22,9,base)
     rect(x-9,-101,18,5,milk)
    }
    for(const y of [-49,35])rect(-145,y,290,6,ruby)
    rect(-145,47,290,60,'#e8985e')
    for(let j=0;j<6;j++)rect(-145,51+j*10,290,3,'#ffbc79')
    for(const side of [-1,1]){
     line(86*side,49,115*side,106,milk,5)
     line(99*side,77,145*side,77,milk,5)
    }
    rect(-105,-88,210,31,base,6)
    fitInk(place,0,-72,194,21,milk)
   }else{
    dot(97,-66,23,sun)
    for(let j=0;j<12;j++)star(j%2?118-j:12*j-135,(j*49)%174-86,3+j%4,milk)
   }
   if(ch&&accents.length){
    // Draw the same corner stamps on the guide and every clipped piece.
    const start=(arrangement+lap)%accents.length
    accents[start].draw(-117,-52,51)
    if(accents.length>1)accents[(start+1)%accents.length].draw(116,70,49)
   }
   if(p.scene==='court'&&item==='racket')prop(0,22,169)
   else prop(0,0,209)
  }
  function mend(){
   const cleared=won||rest,gap=cleared?0:5
   const next=held>=0?(upside.has(tiles[held])?held:tiles[held]):tiles.findIndex((k,j)=>!correctAt(k,j))
   if(auto&&t>cue+.44&&!cleared){
    cue=t;focus=next;swap(focus)
   }
   rect(35,99,163,139,base,9)
   at(116,168,.49,picture);label(name,116,264,177,sun)
   if(ch){
    label(api.album?'Match this':'Round '+(lap+1),116,79,159)
    const turn=upside.size>0
    label(turn?'Red? Tap twice':'Swap two pieces',116,312,195,turn?'#ffb3aa':pool)
   }
   rect(218,64,332,256,base,9)
   for(let j=0;j<tiles.length;j++){
    let x=228+j%cols*w,y=74+floor(j/cols)*h,k=tiles[j]
    c.save();c.beginPath();c.rect(x+gap,y+gap,w-2*gap,h-2*gap);c.clip()
    const turn=upside.has(k)
    if(turn)at(x+w/2,y+h/2,1,()=>at(156-(k%cols+.5)*w,118-(floor(k/cols)+.5)*h,1,picture),PI)
    else at(x+156-k%cols*w,y+118-floor(k/cols)*h,1,picture)
    c.restore()
    if(cleared)continue
    const selected=j===held,correct=correctAt(k,j),help=ch&&hint()&&j===next
    c.strokeStyle=selected?sun:j===focus?milk:turn?ruby:correct?pool:plum
    c.lineWidth=selected?6:3;c.strokeRect(x+4,y+4,w-8,h-8)
    dot(x+21,y+22,14,correct?pool:base);fitInk(k+1,x+21,y+22,23,18,correct?base:milk)
    if(turn){
     dot(x+w-23,y+h-24,17,base);dot(x+w-23,y+h-24,14,ruby)
     fitInk('2×',x+w-23,y+h-24,25,18,milk)
    }
    if(help){rim(x+w/2,y+h/2,24+2*sin(4*t),sun);star(x+w/2,y+h/2,9,sun)}
    if(selected)star(x+w-18,y+19,9,sun)
   }
  }

  // Two plates start with different portions. The cut previews both totals
  // before committing. The final animation parts the actual keepsake.
  let balance=[.31,.63,.39,.68][seed%4]
  let cut=balance>.5?.27:.73
  const tolerance=()=>ch ? .092-.011*pace-.007*lap+(hint() ? .042:0) : .087-.007*N
  const close=()=>abs(cut-balance)<=tolerance()
  const servings=api.fullPage||rounds===2?4:2
  let serving=false,served=0,side=0,position=0,flight=0,dropped=0,parting=0
  function deal(){
   balance=[.31,.63,.39,.68][(seed+lap)%4]
   cut=balance>.5?.27:.73
   serving=missedCut=false
   served=position=flight=dropped=0
   side=(seed+lap)%2?1:-1
  }
  function serveHint(){
   const plate=side===1?'right':'left'
   api.say(instant?'Pick the '+plate+' plate. Tap it, or use arrows and Enter.':'Serve when the star reaches the '+plate+' ring.')
  }
  function serve(){
   // Lock the accepted split before reset of the wider hint tolerance.
   cut=balance
   serving=true;parting=instant?0:.53
   idle=misses=position=0
   serveHint()
  }
  const aligned=()=>abs(position-side)<(instant ? .1 : .19-.032*pace-.015*lap+(hint() ? .23:0))
  function sprinkle(){
   if(flight)return
   if(!aligned()){misses++;serveHint();return}
   flight=instant ? .12:.44;dropped=position
   api.fx(300+side*207,183,sun)
  }
  function topping(dt){
   if(flight){
    flight=max(0,flight-dt)
    if(!flight){
     if(++served===servings){win(300,162);return}
     idle=misses=0;side=-side;serveHint()
    }
   }else if(!instant){
    // The star slows near each plate. After repeated misses it waits there.
    const tempo=1.66+.23*pace+.08*lap
    const phase=idle*tempo+(ch.twist==='rhythm' ? .2*sin(4*idle):0)
    position=misses>=3?side:sin(phase)*side
    if(auto&&aligned())sprinkle()
   }
   const lit=aligned(),x=300+side*207
   rect(61,65,478,53,base,18)
   line(93,91,507,91,plum,10)
   for(let j=1;j<14;j++)dot(93+j*29.57,91,3,milk)
   for(const d of [-1,1]){
    const X=300+d*207
    dot(X,91,24,d===side?sun:pool);dot(X,91,19,plum)
    if(d===side){
     line(X,116,X,151,sun,5)
     poly(sun,X-12,141,X,160,X+12,141)
    }else if(served)star(X,91,13,milk)
   }
   const z=flight&&!instant?1-flight/.44:0
   const X=mix(300+207*(flight?dropped:position),x,z),Y=91+86*z
   glow(X,Y,34,'#ffd450');star(X,Y,16,sun);star(X,Y,9,milk)
   rect(187,291,226,53,base,12);rect(192,296,216,42,lit?pool:sun,8)
   fitInk(instant?'Choose a plate':lit?'Serve now!':'Watch the star',300,317,200,21,base)
   for(let j=0;j<servings;j++){
    const x=300+(j-(servings-1)/2)*37
    dot(x,258,15,base);star(x,258,10,j<served?pool:j===served?sun:plum)
   }
  }
  // Keep the hint in sync after a miss, including a drag past the midpoint.
  let missedCut=false
  function hintCut(){
   if(won||rest||auto||serving)return
   api.say(close()?'Even! Tap Split.':missedCut?'Move the cut a little '+(cut<balance?'right.':'left.'):instruction)
  }
  function setCut(value){
   if(won||rest||serving)return
   cut=cap(value,.08,.92)
   hintCut()
  }
  function split(dt){
   if(auto&&!instant&&!won&&!serving&&!rest){
    cut=mix(balance>.5?.27:.73,balance,smooth((t-.75)/1.72))
    if(t>2.88)tap(300,314)
   }
   if(parting){parting=max(0,parting-dt);idle=0}
   const z=serving?smooth(1-parting/.53):smooth(winAge/.66),half=300+(cut-.5)*132
   rect(0,193,600,167,base);rect(0,197,600,163,'#d18574')
   for(let j=0;j<7;j++)rect(0,201+j*28,600,11,'#efb28e')
   oval(300,201,124,48,base);oval(300,198,119,45,milk)
   for(const d of [-1,1]){
    const x=300+d*207
    pilot(x,172,1.66,won?'cheer':'idle',-d,d>0)
    oval(x,199,75,27,base);oval(x,195,72,25,milk);oval(x,195,57,17,'#e6a98f')
    const starter=(balance-.5)*d>0
    if(starter)prop(x+28*d,177,54)
    const n=close()?50:round(50+56*(balance-cut)*d)
    rect(x-70,228,140,53,base,10);rect(x-65,264,130,11,plum,6)
    rect(x-65,264,n*1.3,11,close()?pool:sun,6)
    fitInk(n+'%',x,246,81,22,milk)
    const dest=x-(half-300)*.33-(starter?34:16)*d
    at(mix(300,dest,z),mix(150,187,z)-52*sin(z*PI),1-.61*z,()=>{
     c.save();c.beginPath();c.rect(half-300,-114,d*259,228);c.clip();prop(0,0,178);c.restore()
    })
   }
   if(serving){
    for(let j=0;j<served;j++){
     const d=(seed+lap+j)%2?1:-1
     const x=300+d*207+(servings===2?0:j<2?-14:14)
     star(x,176,15,base);star(x,176,11,sun)
     if(!instant&&j===served-1)stardust(x,171,t,9,41,24)
    }
    if(!won&&!rest&&!parting)topping(dt)
    return
   }
   if(won||rest)return
   line(half,65,half,243,'#fff2d8dd',7)
   for(let j=0;j<18;j++)rect(half-2,66+j*10,5,7,base)
   dot(half,251,17,base);dot(half,251,13,sun)
   rect(206,291,188,53,base,12);rect(211,296,178,41,close()?pool:sun,9)
   fitInk('Split',300,315,151,22,base)
  }
  function move(x,y){
   if(won||rest||serving)return
   if(find){a=cap(x,56,544);b=cap(y,79,291)}
   else if(share&&y<284)setCut(.5+(x-300)/132)
  }
  function tap(x,y){
   if(won||rest||flight||parting)return
   if(serving){
    if(instant&&abs(x-300)>88)position=x<300?-1:1
    sprinkle()
   }else if(find){
    move(x,y)
    if(near()<51){
     if(seeking()){
      api.fx(u,v,pool);clue++;t=0;hideClue()
      api.say('Next, find '+(seeking()?.[1]||name)+'.')
     }else win(u,v)
    }else if(ch)misses++
   }else if(repair){
    if(x>=228&&x<540&&y>=74&&y<310)swap(focus=floor((x-228)/w)+cols*floor((y-74)/h))
   }else if(y>=284&&abs(x-300)<103){
    if(close()){if(ch)serve();else win(300,162)}
    else{misses++;missedCut=true;hintCut()}
   }else move(x,y)
  }
  function key(k){
   const dx=+(k==='ArrowRight')-(k==='ArrowLeft'),dy=+(k==='ArrowDown')-(k==='ArrowUp')
   if(dx||dy){
    if(find)move(a+dx*53,b+dy*44)
    if(share&&dx){
     if(serving){if(instant&&!flight)position=dx}
     else setCut(cut+.05*dx)
    }
    if(repair)focus=cap(focus+dx+cols*dy,0,tiles.length-1)
   }else if(repair&&ch&&/^[1-6]$/.test(k)){
    // The number belongs to the illustrated fragment even after a swap.
    const j=tiles.indexOf(Number(k)-1)
    if(j<0)return false
    if(!won&&!rest)swap(focus=j)
   }else if(k==='Enter'||k===' '){
    if(!won&&!rest){if(repair)swap(focus);else if(find)tap(a,b);else tap(300,314)}
   }else return false
   return true
  }
  if(ch){
   if(find)hideClue()
   else if(repair)shuffle()
   else deal()
  }
  function draw(time,dt){
   if(instant&&auto)dt=0
   if(rest&&(rest-=dt)<=0)restart()
   if(!instant)t+=dt
   if(won||rest)winAge=instant?1:winAge+dt
   else idle+=dt
   if(find)search()
   else if(repair)mend()
   else split(dt)
   if(ch&&!api.album){
    rect(78,8,444,45,base,12);rect(82,12,436,37,plum,9)
    prop(110,30,34);fitInk(place,238,31,214,20,milk)
    for(let j=0;j<rounds;j++){
     const x=490-(rounds-j-1)*37,done=j<lap||j===lap&&(won||rest)
     dot(x,30,16,done?pool:j===lap?sun:base)
     if(done)star(x,30,9,base)
     else fitInk(j+1,x,31,22,18,j===lap?base:milk)
    }
    if(rest)label('Round '+(lap+1)+' complete!',300,327,242,sun)
   }else if(!api.quest)sign(t,repair?tiles.filter(correctAt).length:+won)
  }
  return {draw,move,tap,key,solvedView:draw}
 }

 // Challenge plans are versioned by presence. Existing links keep their
 // original controls below. No model text can supply a movement function.
 if(!calm&&p.challenge){
  const {twist,setup,payoff}=p.challenge
  const rounds=cap(round(+p.challenge.rounds||3),2,4)
  const tempo=({relaxed:.82,steady:1,brisk:1.13}[p.challenge.pace]||1)*(rounds===2?(basket?.86:.76):1)
  const quota=claw?2:aim?2:3
  const target=rounds*quota
  const cue=claw?'Tap over '+name+'. Tap again to grip.':guard?supper.tip:basket?'Slide under '+name+'. Avoid red crosses.':'Drag to aim. Release ahead of the hoop.'
  const help=claw?'Stop the claw over the glow. Squeeze when the jaws go gold. Space also works.':
   guard?supper.goal:
   basket?'Slide, tap or use arrows. Catch three per round. A red cross slows the basket briefly.':
   'Point at the gold forecast. Drag to adjust the dotted arc and release to throw, or use arrows and Space. Score twice per round.'
  const drift=twist==='drift',decoy=twist==='decoy',rotate=twist==='rotation',rhythm=twist==='rhythm',trail=twist==='trail',balance=twist==='balance'
  function levels(api,auto=false){
   let score=0,stageNo=0,age=0,beat=0,done=false,pause=0,finishAge=0,hit=0,miss=0,assist=0,streak=0
   let x=300,y=110,u=389,v=225,hold=false,locked=false,drop=0,dest=300,source=300
   let dish=1,next=2,flight=0,focus=1,sticky=0,spoiled=false,snag=0,chaser=300,carry=null
   const mirror=arrangement%2?1:-1
   let shot=0,ballX=300,phase=0,last='',delay=0
   const say=s=>{if(last!==s){last=s;api.say(s)}}
   const rate=()=>tempo*(1+.105*stageNo)*(instant?.78:balance?.93:trail?1.05:1)/(1+.18*assist)
   const room=n=>n+assist*7+(balance?6:0)
   const lane=j=>118+j*182
   const pulse=s=>rhythm?s+.22*sin(s*3.1):rotate?s+.24*sin(s*1.5):s
   function cardText(s,Y,W=300,H=35){
    rect(300-W/2,Y-H/2,W,H,base,10)
    fitInk(s,300,Y,W-14,19,milk)
   }
   function header(){
    rect(41,7,518,46,base,12);rect(45,11,510,38,plum,10)
    fitInk(place,154,30,190,19,milk)
    prop(278,30,38);fitInk('Round '+(stageNo+1)+' / '+rounds,364,30,118,18,sun)
    const earned=score-stageNo*quota
    for(let q=0;q<quota;q++){
     const a=443+q*37
     dot(a,30,15,base);star(a,30,9+(q===earned-1?hit*6:0),q<earned?sun:'#965877')
    }
    if(pause>0&&!done){
     glow(300,guard?325:170,94,'#ffcc54');cardText('Round '+(stageNo+1)+' clear',guard?325:173,215,47)
    }
    if(miss>0&&!done){rect(42,53,516*miss/.43,4,ruby)}
    if(done&&payoff)cardText(payoff,323,540,44)
   }
   function mistake(s){
    assist=min(5,assist+1);streak=0;miss=.43
    delay=.24;say(s)
   }
   function point(a,b){
    if(done||pause>0)return
    score++;hit=.45;streak++
    api.fx(a,b,sun)
    if(score===target){done=true;api.win();return}
    if(score%quota===0){pause=1.06;say('Next round · '+name);return}
    say(streak>=3?'Nice streak! '+cue:cue)
   }
   function resetRound(){
    stageNo++;age=beat=phase=delay=0
    assist=max(0,assist-1);locked=hold=false
    drop=flight=shot=0;dest=basket?x:300;spoiled=false;focus=dish
    say(stageNo===rounds-1?'Final round · '+cue:cue)
   }

   // A horizontal lock and a separate depth pass. Missing the second
   // window never loses the first. Both coordinates change with the prize.
   function crane(dt){
    const side=stageNo%2?-mirror:mirror
    if(!locked){
     u=300+side*(stageNo%3===1?98:68)+(arrangement%21-10)+(stageNo||drift?31*sin(age*1.8):0)
     v=230+(rotate?14*sin(age*2):0)
     x=300-side*171*cos(pulse(beat)*.87)
    }
    if(drop)y=mix(v-19,106,smooth(drop/.83))
    else y=locked?110+109*(1-cos(pulse(beat)*1.69))*.5:110
    const ready=locked?abs(y+19-v)<room(19):abs(x-u)<room(38)
    rect(67,71,466,240,base,21);rect(72,75,456,229,ruby,17)
    rect(86,92,428,194,base,10);rect(90,96,420,186,grad(96,282,'#382b60','#775ea1','#f59987'))
    for(let j=0;j<17;j++)dot(99+j*25,85,4,j%2===floor(beat*3)%2?milk:sun)
    for(let j=0;j<9;j++){
     const a=120+j*45,b=254+(instant?0:4*sin(j+beat))
     const extra=accents.length&&j%3===1?accents[(floor(j/3)+stageNo)%accents.length]:null
     if(extra)extra.draw(a,b,46)
     else pixelCharm(j%2&&item!=='bear'?'🧸':j%2?'🎁':'🐰',a,b,46,instant?0:beat)
    }
    for(let j=0;j<10;j++)star(114+j*40,137+j*67%71,3,milk)
    if(decoy){dot(600-u,v,35,plum);prop(600-u,v,57);line(575-u,v-22,625-u,v+22,ruby,6)}
    if(!drop){
     glow(u,v,62,'#ffe66f')
     prop(u,v,75,rotate?.15*sin(beat*4):0)
     star(u+38,v-31,14,base);star(u+38,v-31,10,sun)
     if(!locked)for(let j=0;j<8;j++){
      const top=144+11*j
      dot(x,top,5,base);dot(x,top,3,ready?sun:milk)
     }
     if(trail&&!locked)for(let j=1;j<6;j++)star(300-side*171*cos(pulse(beat-.09*j)*.87),118,7-j,sun)
    }
    const atX=locked?u:x
    rect(atX-4,96,8,y-96,base);rect(atX-2,96,3,y-96,milk)
    if(drop)prop(u,y+18,74)
    for(let d of [-1,1]){
     const w=drop?27:42
     for(let [k,s] of [[base,12],[ready?sun:milk,6]]){
      line(atX,y,atX+d*w,y+13,k,s);line(atX+d*w,y+13,atX+d*(w-10),y+39,k,s)
     }
    }
    dot(atX,y,12,base);dot(atX,y,8,ready?sun:pool)
    cardText(drop?'Got it!':locked?ready?'Grip now!':'Wait for gold…':ready?'Lock now!':name,326)
    if(done&&train){
     const X=590-1200*smooth(finishAge/.86)
     for(let j=0;j<3;j++){
      const a=X+j*208
      rect(a,188,208,66,base,7);rect(a+3,191,202,60,milk,6);rect(a+3,233,202,8,ruby)
      for(let k=0;k<6;k++){rect(a+8+33*k,195,27,31,base,4);rect(a+11+33*k,198,21,24,sun)}
      for(let d of [27,173])dot(a+d,255,8,base)
     }
    }
    if(drop&&!done&&pause<=0){
     drop+=dt
     if(drop>.83)point(u,y)
    }
    if(auto&&!done&&!drop&&ready&&abs(locked?y+19-v:x-u)<16)tap(300,180)
   }

   // The paw telegraphs a lane first. The real escape plate only lights
   // after that tell. A miss repeats a single dodge at a kinder speed.
   const opening=()=>.66+(rhythm&&(score+stageNo)%2?.3:decoy?.16:0)
   function dodge(dt){
    const k=score+stageNo+arrangement%6
    next=(dish+1+((k+(rotate?1:0)+(k%3===2?1:0))%2))%3
    const at=lane(dish),to=lane(next),spare=lane(3-next-dish)
    const openAt=opening()
    const open=beat>=openAt&&!flight&&!done
    const swing=cap((beat-openAt+.3)/(1.46+assist*.15))
    const z=cap(flight/.4)
    supper.backdrop(age,!!flight&&!instant)
    for(let j=0;j<3;j++){
     const a=lane(j),lit=j===next&&open
     oval(a,258,86,37,'#63264366');oval(a,248,82,39,base);oval(a,245,79,36,milk)
     oval(a,244,73,29,lit?'#ffac28':pool);oval(a,244,68,25,milk)
     if(j===focus){dot(a,286,20,base);dot(a,286,18,pool)}
     dot(a,286,15,base);fitInk(j+1,a,286,21,18,milk)
    }
    if(open){glow(to,227,65,'#ffb735');star(to,230,25,base);star(to,230,16,sun)}
    if(trail&&open)for(let j=1;j<7;j++)dot(mix(at,to,j/7),219-55*sin(j*PI/7),3,sun)
    if(open||decoy){line(spare-10,226,spare+10,246,ruby,7);line(spare+10,226,spare-10,246,ruby,7)}
    chaser=instant?at:mix(chaser,at,min(1,dt*12))
    snag=max(0,snag-dt*2.1)
    supper.stealPose(age,chaser,at,to,z,done||pause?0:flight?1-z:snag?snag:swing,snag,done,finishAge,carry)
    if(!done&&!pause)cardText(supper.status(flight,open,snag),327,390)
    if(done||pause>0)return
    if(flight){
     flight+=dt
     if(flight>.4){dish=focus=next;flight=beat=0;point(to,215)}
    }else if(swing>=1){carry=null;snag=1;beat=0;mistake('Try again. Look for the gold star.')}
    else if(auto&&open&&beat>openAt+.33)tap(to,236)
   }

   // The glow over the basket is a forecast, not a collision. Crossing
   // the rim with the right item is the only way to score.
   function fall(dt){
    const q=stageNo+score+failures+arrangement%7
    const z=cap(beat/((rounds===4?1.67:1.84)+.1*(score%2)))
    const w=rotate?81:drift?85:45,L=[175,421,208,390,151,437,300][q%7]
    const pathAt=f=>cap(300+mirror*(L-300+w*sin(q+f*(rhythm?8:4))),50,550)
    const X=pathAt(z),Y=81+z*203
    // Keep the cross on one side for this entire drop, even at center.
    const badX=X+mirror*(L<300?155:-155),badY=106+z*194
    if(auto)slide(mix(x,X,cap(dt*7)))
    x=mix(x,dest,sticky>0?cap(dt*3):1)
    if(!pause&&!done){
     if(decoy||stageNo>0){
      dot(badX,badY,29,base);dot(badX,badY,25,ruby)
      for(let d of [-1,1])line(badX-10,badY+10*d,badX+10,badY-10*d,milk,6)
      if(!spoiled&&badY>261&&abs(x-badX)<52){sticky=.43;spoiled=true;say('Red slows you down. Follow the glow.')}
     }
     if(assist>=2&&!auto){
      const goal=pathAt(1)
      for(let j=1;j<6;j++)dot(pathAt(mix(z,1,j/6)),mix(Y,280,j/6),3,sun)
      line(goal-25,278,goal+25,278,base,10);line(goal-25,278,goal+25,278,sun,5)
     }
     oval(X,339,28,5,'#34183888')
     for(let j=0;j<(trail?7:3);j++)if(Y>104+17*j)star(X+9*cos(3*beat+j),Y-24-17*j,5,milk)
     glow(X,Y,55,'#ffc839');prop(X,Y,67,.24*sin(beat*3))
     if(z>=1){
      if(abs(x-X)<room(70))point(X,Y)
      else {failures++;mistake('Catch at the rim. Follow the glow.')}
      beat=0;spoiled=false
     }
    }
    oval(x,342,74,7,'#2c15379c')
    at(x,295,1,()=>{
     oval(0,0,73,18,base);oval(0,0,68,14,plum)
     for(let j=0;j<score%3+(pause||done?3:0);j++)prop((j-1)*32,-7,45)
     poly(base,-72,0,72,0,55,47,-55,47);poly('#b4543c',-68,4,68,4,52,43,-52,43)
     for(let j=0;j<3;j++)for(let k=-4;k<5;k++)rect(k*11-5+(j%2)*3,14+j*10,9,7,(k+j)%2?'#ffc989':'#ec9e5a',2)
     rect(-72,2,144,11,sticky>0?ruby:sun,5);heart(0,23,4,ruby)
    })
   }
   let failures=0
   const slide=z=>dest=cap(z,66,534)

   // Predict the moving ring at impact. Releasing anywhere is legal.
   const rimAt=s=>300+mirror*(157*sin(pulse(s)-1.5)+(drift?32*sin(s*2.1):0))
   const wind=()=>stageNo&&drift?25*sin(phase):0
   function shoot(dt){
    const speed=rate()*.94,seconds=1.12
    // The arrow is the release coordinate, including drift. Advance only
    // as far as impact so slow displays see the same hit as fast displays.
    if(!pause&&!done){
     const delta=shot?min(dt,seconds-shot):dt
     phase+=delta*speed
     if(shot)shot=min(seconds,shot+delta)
    }
    const ring=rimAt(phase),dx=wind(),forecast=rimAt(phase+speed*seconds)-dx
    if(!shot)source=300+95*sin(score*3.8)
    if(decoy&&stageNo>0){
     oval(600-ring,166,41,13,base);oval(600-ring,166,35,8,plum)
     for(let d of [-1,1])line(590-ring,166+d*10,610-ring,166-d*10,ruby,5)
    }
    if(trail)for(let j=1;j<7;j++)dot(rimAt(phase+speed*j*.15),130,3,sun)
    const z=cap(shot/seconds),landing=shot?ballX:cap(dest+dx,45,555)
    if(!shot&&!done&&!pause){
     if(auto){dest=forecast;if(beat>.98)tap(dest,181)}
     for(let j=1;j<=11;j++){
      const k=j/11
      const a=mix(source,landing,k),b=mix(278,136,k)-107*sin(k*PI)
      dot(a,b,j===11?8:5,base);dot(a,b,j===11?6:3,j===11?sun:milk)
     }
     for(let d of [-1,1])line(forecast+d*13,78,forecast,92,base,12)
     for(let d of [-1,1])line(forecast+d*13,78,forecast,92,sun,7)
     // The reticle remains visible when the hoop covers the end of the arc.
     const ready=abs(dest-forecast)<room(48)
     dot(dest,76,10,base);dot(dest,76,6,ready?pool:milk)
     if(ready)star(dest,76,5,base)
     if(assist>=2)cardText(ready?'Shoot now!':'Aim for the gold arrow',322,253,37)
    }
    for(let q=0;q<7;q++)line(ring-44+q*15,132,ring-31+q*10,181,milk,2)
    oval(ring,133,59,24,base);oval(ring,133,55,20,ruby);oval(ring,133,47,14,plum)
    for(let j=0;j<9;j++)dot(ring+51*cos(PI*j/8),133+16*sin(PI*j/8),3,milk)
    const px=mix(source,landing,z),py=mix(278,136,z)-107*sin(PI*z)
    pilot(source-73,325,1.88,'throw',1)
    if(!pause&&!done)prop(px,py,72-z*16,z*5.7)
    else if(done)prop(ring,136+142*smooth(finishAge/.78),55,finishAge*3)
    if(shot&&z>=1&&!done&&!pause){
     shot=beat=0
     if(abs(px-ring)<room(48))point(ring,132)
     else mistake('Aim under the gold arrow. Try again.')
    }
   }
   function tap(a,b){
    if(done||pause||delay>0&&!basket)return
    if(claw){
     if(drop)return
     if(!locked){
      if(abs(x-u)>room(38)){mistake('Wait until the dotted line turns gold.');return}
      locked=true;beat=0;api.fx(u,125);say('Tap again when the jaws glow.')
     }else if(abs(y+19-v)<room(19)){drop=.001;point(u,v)}
     else mistake('Still lined up. Wait for gold.')
    }else if(guard){
     if(flight||b<143)return
     if(!auto&&abs(a-lane(dish))<77&&b>=164&&b<278){
      carry={x:a,y:b,ox:a,oy:b,moved:false}
      if(beat<opening())say(supper.tr('Wait for the star.','等金星出现。'))
      return
     }
     focus=cap(floor((a-27)/182),0,2)
     const open=opening()
     if(beat<open){say('Wait for the gold plate.');return}
     if(focus===next){carry=null;flight=.001}
     else mistake('Move to the gold star.')
    }else if(basket)slide(a)
    else if(!shot){dest=cap(a,45,555);hold=true;if(auto)up(a,b)}
   }
   function up(a,b){
    if(guard){
     const start=carry
     carry=null
     if(!start||done||pause||flight||!Number.isFinite(a)||!Number.isFinite(b)||abs(a-lane(dish))<84)return
     if(b>=134&&b<=315)tap(a,b)
     if(flight)flight=.32
     return
    }
    if(!hold||done||pause||shot)return
    hold=false;dest=cap(a,45,555)
    ballX=cap(dest+wind(),45,555);shot=1e-6
   }
   function move(a,b){
    if(done||pause)return
    if(guard&&carry&&Number.isFinite(a)&&Number.isFinite(b)){
     carry.x=cap(a,46,554);carry.y=cap(b-24,149,250)
     if(abs(a-carry.ox)+abs(b-carry.oy)>11)carry.moved=true
    }
    if(basket)slide(a)
    else if(aim&&hold)dest=cap(a,45,555)
   }
   function key(k){
    if(done||pause)return false
    const d=+(k==='ArrowRight')-(k==='ArrowLeft')
    if(guard&&/^[123]$/.test(k))tap(lane(+k-1),236)
    else if(d&&basket)slide(dest+d*54)
    else if(d&&guard)focus=(focus+3+d)%3
    else if(d&&aim)dest=cap(dest+d*25,45,555)
    else if((k==='Enter'||k===' ')&&!basket){tap(aim?dest:lane(focus),236);if(aim)up(dest)}
    else return false
    return true
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    age+=dt
    if(done)finishAge+=dt
    else if(pause>0){pause=max(0,pause-dt);if(!pause)resetRound()}
    else beat+=dt*rate()
    delay=max(0,delay-dt)
    if(aim)shoot(dt)
    else if(claw)crane(dt)
    else if(guard)dodge(dt)
    else fall(dt)
    hit=max(0,hit-dt);miss=max(0,miss-dt);sticky=max(0,sticky-dt)
    header()
   }
   return {finished:()=>done&&finishAge>1.1,tap,key,move,up,cancel(){hold=false;carry=null},draw,solvedView:draw}
  }
  function watch(){
   let demo,age=0
   return (t,dt)=>{
    if(t<2.7&&!instant)return cameo(t)
    if(!demo||demo.finished()||age>36){demo=levels(gameAPI(),true);age=0}
    stage(g.id,t,i);worldInk(t)
    c.save();demo.draw(age,dt);c.restore();age+=dt
   }
  }
  return {...card,tip:cue,goal:help,timed:true,directed:true,preview:watch,build:api=>levels(api)}
 }

 function build(api,auto=false){
  if(calm)return puzzle(api,auto||!!api.auto)
  let age=0,n=0,done=false,clock=12,depart=0,drop=0,success=false,paused=0,errors=0
  let x=300,X=190,Y=80,lead=0,flash=0,left=true,flying=0
  const tx=386,reach=()=>min(62,40+errors*6)
  const slide=z=>x=cap(z,67,533)
  const plateX=()=>left?177:423
  function burst(a,b){
   n++;flash=.4;api.fx(a,b,sun)
   if(n>=need){done=true;api.win()}
   else api.say(n+' / '+need+' · '+tip)
  }
  function tap(a,b){
   if(done||paused>0||depart>0)return
   if(claw){
    if(drop)return
    success=abs(x-tx)<=reach();drop=.001;api.say(success?'Hold on tight…':'Almost! Try the glowing spot.')
   }else if(guard){
    if(flying>0)return
    if(abs(a-(600-plateX()))>110||b<133){api.say('Tap the empty plate.');return}
    flying=.001
   }else if(basket)slide(a)
   else if(!drop)drop=.001
  }
  function rails(a){
   // A three-car local train with lit windows and a striped destination board.
   at(630-1340*a*a,129,1,()=>{
    for(let j=0;j<3;j++){
     const u=212*j
     rect(u,0,215,60,base,7);rect(u+3,3,207,52,'#ffedd2',6)
     rect(u+3,37,207,9,ruby);rect(u+3,48,207,4,'#bb8190')
     for(let k=0;k<6;k++){
      const l=u+9+k*33
      rect(l,9,26,k===1?45:24,base,4)
      rect(l+2,11,22,20,k===1?'#608898':sun,3)
      if(k!==1)rect(l+4,12,18,7,milk)
      else rect(l+12,11,2,42,'#b2867a')
     }
     for(const d of [22,158]){rect(u+d,56,30,7,base);dot(u+d+7,60,4,plum);dot(u+d+23,60,4,plum)}
     if(!j){rect(1,10,8,24,base);dot(5,42,4,milk);glow(5,42,22,'#ffae59')}
    }
   })
  }
  function machine(t,dt,final){
   if(depart>0){
    depart+=dt
    if(depart>1.18){depart=0;clock=12;errors++;api.say('Another train! '+tip)}
   }else if(!drop&&!final){
    x=300+181*sin(age*(errors>1?1.25:1.72)-1.1)
    if(train&&(clock-=dt)<=0){depart=.01;api.say('It left! Another try…')}
    if(auto&&abs(x-tx)<21)tap(x,200)
   }
   if(drop&&!done){
    drop+=dt
    if(drop>1.05){if(success)burst(tx,146);else{drop=0;errors++;api.say(tip)}}
   }
   if(train){
    rails(final?min(1,paused/.84):depart)
    if(final||depart>0){
     c.save()
     c.translate(0,174*smooth((final?paused:depart)*3)*(final?1:smooth((1.18-depart)*3)))
    }
   }
   rect(77,67,446,249,base,19);rect(80,70,440,241,ruby,18)
   rect(88,84,424,204,base,9);rect(92,88,416,194,grad(88,282,'#3f2a60','#655fa6','#ffa690'))
   for(let j=0;j<26;j++){
    const a=106+(j*67)%382,b=108+(j*91)%156
    star(a,b,2+sin(t*2+j),'#f6d3e3')
   }
   for(let j=0;j<17;j++)dot(104+24.4*j,77,4,j%2===floor(t*3)%2?milk:sun)
   rect(95,93,410,5,pool);rect(95,99,410,3,base)
   const z=cap(drop/.5)-cap((drop-.55)/.5),h=115+z*103,held=success&&drop>.49
   for(let j=0;j<11;j++)pixelCharm(j%2?'🧸':'🐰',111+j*38,259+7*sin(j*2),49,t)
   for(let j=0;j<4;j++)pixelCharm(['🐈','♥','🐶','⭐'][j],151+j*70,241-8*(j%2),66,t)
   if(!held){glow(tx,237,60,'#ffe66f');star(tx+37,213,8,milk);prop(tx,238,69)}
   rect(x-5,100,10,h-99,base);rect(x-2,100,3,h-99,milk)
   if(!drop)for(let a=h+29;a<218;a+=11)dot(x,a,3,abs(x-tx)<reach()?sun:'#e1fefa80')
   if(held)prop(tx,h+21,69)
   const span=held?24:40,u=held?tx:x
   for(let d of [-1,1]){
    for(const [k,w] of [[base,11],[milk,5]]){
     line(x,h,u+span*d,h+12,k,w);line(u+span*d,h+12,u+(span-8)*d,h+32,k,w)
    }
   }
   dot(x,h,12,base);dot(x,h,8,sun);star(x,h,5,milk)
   rect(91,288,418,18,plum,6);for(let j=0;j<19;j++)dot(112+j*21,297,3,sun)
   rect(169,306,262,41,base,12);fitInk(name,300,326,240,22,milk);if(train&&(final||depart>0))c.restore()
  }
  function feast(t,dt,final){
   if(flying){
    flying+=dt
    if(flying>.39){flying=lead=0;left=!left;burst(plateX(),203)}
   }else if(!final){
    lead+=dt/(2.4-.16*n+errors*.4)
    if(auto&&lead>.58)tap(600-plateX(),246)
    if(lead>1.12){lead=0;errors++;api.say('Nearly gone! '+tip)}
   }
   const target=plateX(),other=600-target,z=cap(flying/.39),u=final?cap(paused/.7):cap(lead+z*.65)
   supper.backdrop(t)
   for(let a of [177,423]){
    oval(a,266,104,42,'#862f4455');oval(a,251,98,40,base);oval(a,248,95,38,milk)
    oval(a,248,85,31,'#4ebabb');oval(a,248,81,28,milk);oval(a,245,71,21,'#f4ccae')
   }
   if(!final&&!flying){glow(other,230,65,'#fff6bd');star(other,233+6*sin(5*t),17,plum);star(other,231+6*sin(5*t),13,sun)}
   supper.stealPose(t,target,target,other,z,final?0:u,0,final,paused)
   rect(153,306,294,40,base,10);fitInk(name,300,326,262,22,milk)
  }
  function gather(t,dt,final){
   if(!final){
    Y+=dt*(126+n*13)/(1+.12*min(errors,5))
    const j=n+errors
    X=[156,430,218,478,112,340][j%6]+26*sin(j+Y*.018)
    if(auto)slide(mix(x,X,cap(dt*6)))
    if(Y>=277&&abs(x-X)<76){
     burst(X,Y);Y=80
    }else if(Y>364){errors++;Y=80;api.say('Try the next one. '+tip)}
   }
   if(!done){
    oval(X,341,27,4,'#51254799')
    for(let j=1;j<4;j++)if(Y>84+20*j)star(X+13*sin(t*4+j),Y-21*j,6-j,milk)
    glow(X,Y,62,'#ffd24b');prop(X,Y,65,.13*sin(t*3))
   }
   oval(x,343,72,8,'#30193696')
   at(x,294,1,()=>{
    oval(0,0,73,19,base);oval(0,0,66,14,plum)
    for(let j=0;j<n;j++)prop((j-(n-1)/2)*22,-10,48,(j-1)*.1)
    poly(base,-72,0,72,0,55,47,-55,47);poly('#bd604a',-68,4,68,4,52,43,-52,43)
    for(let j=0;j<3;j++)for(let k=-4;k<5;k++)rect(k*11-5+(j%2)*3,14+j*10,9,7,(k+j)%2?'#ffd68b':'#f8ac62',2)
    rect(-72,3,144,10,sun,4);rect(-70,4,140,3,milk)
    heart(0,24,4,ruby)
   })
   for(let d of [-1,1]){
    let u=x+d*89
    if(u>22&&u<578){dot(u,313,17,plum);poly(milk,u-5*d,305,u+6*d,313,u-5*d,321)}
   }
  }
  function throwIt(t,dt,final){
   if(!drop&&!final){
    X=300+183*sin(age*(1.5+.14*n)/(1+.12*min(errors,5))-1.1)
    if(auto&&abs(X-300)<24)tap(X,222)
   }
   const lit=abs(X-300)<reach(),u=cap(drop/.59)
   if(!final&&drop){
    drop+=dt
    if(drop>.59){
     drop=0
     if(lit)burst(X,117)
     else{errors++;api.say('Watch for gold. Tap a little earlier.')}
    }
   }
   for(let z=0;z<2;z++)for(let j=0;j<7;j++){
    const f=j/6
    line(X-40+f*80,119,X+(f-.5)*53+9*(z?1:-1),162,'#fff2e2c0',2)
   }
   line(X-22,163,X+22,163,milk,4)
   glow(X,115,82,lit?'#ffcd33':'#f76f97')
   oval(X,115,59,26,base);oval(X,115,55,22,lit?sun:ruby);oval(X,115,46,15,plum)
   for(let j=0;j<9;j++)dot(X+50*cos(PI*j/8),115+18*sin(PI*j/8),3,milk)
   for(let j=0;j<5;j++)dot(300,169+j*18,lit?5:3,lit?sun:milk)
   oval(300,333,86,11,'#2d1238ac')
   pilot(228,327,2,'throw',1)
   if(thief!=='hand')animal(382,302,68,thief)
   if(!done)prop(300,mix(277,115,u)-69*sin(PI*u),76-u*20,u*4.8)
   if(lit)for(let a of [-1,1])star(X+a*77,112,9,sun)
  }
  function draw(t,dt){
   if(done&&auto)paused+=dt;else if(done&&!paused)return
   if(instant&&auto)dt=0
   age+=dt
   if(instant)t=0
   if(claw)machine(t,dt,done)
   else if(guard)feast(t,dt,done)
   else if(basket)gather(t,dt,done)
   else throwIt(t,dt,done)
   sign(t,n,train?clock:null)
   if(flash>0){
    flash-=dt
    for(let a of [-1,1])star(300+a*(97+38*flash),30,12*cap(flash*4),sun)
   }
  }
  function key(k){
   if(basket&&(k==='ArrowLeft'||k==='ArrowRight'))slide(x+(k==='ArrowLeft'?-60:60))
   else if(!basket&&(k===' '||k==='Enter'))tap(600-plateX(),246)
   else return false
   return true
  }
  return {draw,tap,key,move:basket?slide:undefined,solvedView(t,dt){paused+=dt||.0001;draw(t,dt)}}
 }
 function preview(){
  let sim,clock=0
  return (t,dt)=>{
   if(t<2.7&&!instant)return cameo(t)
   if(!sim||clock>(claw?3.45:repair?6.5:5)){sim=build(gameAPI(),true);clock=0}
   stage(g.id,t,i);worldInk(t)
   c.save();sim.draw(clock,dt);c.restore();clock+=dt
  }
 }
 return {...card,tip,goal,timed:!calm||!!(share&&p.challenge&&!instant),directed:true,preview,build:api=>build(api)}
}

}
