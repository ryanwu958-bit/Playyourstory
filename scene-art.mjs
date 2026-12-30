export function gameScenes(){
// Inside lantern(), so the same plan also plays without a network connection.
function directScene(p){
 if(p?.scene==='original'&&Number.isInteger(p.id))return venues[p.id]
 // Keep legacy gift locations stable. The newer scene tokens also select
 // exactly one of the installed paintings, never a remote resource.
 const a={station:10,platform:10,kitchen:8,arcade:11,park:5,beach:39,city:38,cafe:20,court:6,
  library:12,home:15,garden:13,cinema:55,mountain:19,school:18,sky:37,river:32,market:25,studio:21,
  paris:2,singapore:3,seaside:14,harbor:1,skyline:22,brook:23,forest:43,rooftop:22,bakery:57,
  pier:11,ballroom:49,rainstreet:38,campsite:4,workshop:61,observatory:16,homefire:15,diner:56,
  farm:24,bedroom:63,snowfield:19,bridge:45,busstop:41,fair:11,aquarium:42,blossom:18,coast:28,
  artroom:21,teashop:60,parkway:40,trainhall:51,airport:51,stadium:17,bakerycafe:58,readingroom:64,lake:62}
 if(!p||!Object.hasOwn(a,p.scene))return
 const {pose,light,sky}=p.illustration||{}
 if(pose){
  const night=light==='night',lit=light==='noon'||light==='dawn'
  if(p.scene==='beach'&&night)return 50
  if(p.scene==='sky'&&night)return 16
  if(p.scene==='mountain'&&sky!=='snow'&&lit)return 9
  if(p.scene==='cafe'&&lit&&sky!=='rain')return 56
  if(p.scene==='city'&&sky!=='rain')return night?22:lit?53:46
  if(p.scene==='park'&&night)return 23
  if(p.scene==='river'&&night)return 45
  if(p.scene==='market'&&lit&&sky!=='rain')return 58
  if(p.scene==='kitchen'&&lit)return 56
  if(p.scene==='garden'&&sky==='leaves')return 48
 }
 return a[p.scene]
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
// Only fixed art identifiers enter either cache. A single color is insufficient
// to distinguish a tennis ball from a basketball, or a cone from a sundae.
const scenePigment={
 green:['#dbf689','#78d454','#287e55'],red:['#ffaca1','#ff515c','#b22043'],
 blue:['#a2ecff','#589dea','#345192'],pink:['#ffe0e3','#ff91b2','#d84077'],
 yellow:['#fff49d','#ffcc3c','#d77726'],brown:['#ffd193','#dc864e','#974137'],
 purple:['#eccfff','#b38be7','#67468e'],white:['#ffffff','#fff9df','#d8c8de'],
 orange:['#ffd588','#ff9539','#d34c2d'],black:['#79768b','#433955','#271d39'],
 grey:['#cbcde0','#9490b0','#635676']
}
function sceneFur(tint){
 return scenePigment[tint==='tux'?'black':tint==='tabby'?'brown':tint==='calico'?'white':tint]||scenePigment.brown
}
function sceneCoat(kind,words,defaultTint){
 const dog=kind==='dog'
 // Only nearby coat descriptions count. A brown cookie beside a white
 // kitten must not recolor the kitten.
 const nouns=dog?/\b(?:dog|pup|puppy|hound|doggy|doggie)\b/gi:/\b(?:cat|kitty|kitten)\b/gi
 let before=''
 for(const hit of words.matchAll(nouns)){
  const parts=words.slice(max(0,hit.index-45),hit.index).toLowerCase().trim().split(/[ -]+/)
  while(parts.length&&/^(?:black|white|and|&|grey|gray|orange|ginger|marmalade|yellow|brown|golden|chocolate|tan|striped|tiny|little|furry|fluffy|small|tabby|tuxedo|calico)$/.test(parts.at(-1)))
   before=parts.pop()+' '+before
  if(before)break
 }
 const cn=words.match(dog?/([黑白灰棕橘黄褐色小花的]{1,6})(?:狗|犬)/:/([黑白灰棕橘黄褐色小花的]{1,6})猫/)?.[1]||''
 if(/\b(?:tuxedo|black(?:[- &]+| and )white|white(?:[- &]+| and )black)\b/.test(before)||/黑白|白黑|奶牛猫/.test(cn)||!dog&&words.includes('奶牛猫'))return 'tux'
 if(/\bblack\b/.test(before)||cn.includes('黑'))return 'black'
 if(/\bgr[ae]y\b/.test(before)||cn.includes('灰'))return 'grey'
 if(/\bwhite\b/.test(before)||cn.includes('白'))return 'white'
 if(/\b(?:orange|ginger|marmalade)\b/.test(before)||cn.includes('橘'))return 'orange'
 if(/\b(?:tan|brown|chocolate)\b/.test(before)||/[棕褐]/.test(cn))return 'brown'
 if(/\b(?:golden|yellow)\b/.test(before)||cn.includes('黄'))return 'yellow'
 if(!dog&&/\btabby\b|狸花猫/i.test(words))return 'tabby'
 if(!dog&&/\bcalico\b|三花猫/i.test(words))return 'calico'
 return defaultTint
}
function scenePet(actor,body=''){
 const animal=actor==='dog'?/\b(?:dog|puppy|pup)\b/gi:/\b(?:cat|kitten|kitty)\b/gi
 for(const hit of body.matchAll(animal)){
  const left=body.slice(0,hit.index),right=body.slice(hit.index+hit[0].length)
  const named=right.match(/^(?: named| called|,)? [“"]?([A-Z][a-z]{1,14})\b/)?.[1]
  if(named)return named
  const prior=left.match(/\b([A-Z][a-z]{1,14}),? (?:our |the |my )(?:(?:black|white|and|yellow|ginger|orange|little|brown|grey|gray|tabby|tuxedo) ){0,4}$/)?.[1]
  if(prior&&!/^(?:After|Before|When|Once|While|With|That|Then|Today|Yesterday|First|And|But|Later|Until|Because|Even|From|For|As|All|To|In|At|On|By)$/.test(prior))return prior
 }
 return body.match(actor==='dog'?/(?:小狗|狗狗|狗)(?:名?叫)?[“「"]([\u4e00-\u9fff]{1,5})[”」"]/:/(?:小猫|猫咪|猫)(?:名?叫)?[“「"]([\u4e00-\u9fff]{1,5})[”」"]/)?.[1]||''
}
function sceneMotif({item,id,color,name='',source=''},body='',look){
 name=name||source
 if(item==='dog'||item==='cat')return sceneCoat(item,body+' '+name,color)
 // Favor the requested object label, then the writer's description. Use the
 // activity as a fallback only for sports with a specific piece of equipment.
 for(const s of [name.toLowerCase(),look?.kind==='court'?String(look.label||'').toLowerCase():'',body.toLowerCase()]){
  if(!s)continue
  if(item==='ball'){
   if(/table[ -]?tennis|ping[ -]?pong|乒乓/.test(s))return 'ping'
   if(/badminton|shuttlecock|羽毛球/.test(s))return 'birdie'
   if(/\btennis\b|网球/.test(s))return 'tennis'
   if(/volley[ -]?ball|排球/.test(s))return 'volley'
   if(/rugby|american football|touchdown|橄榄球/.test(s))return 'rugby'
   if(/soccer|foot[ -]?ball|足球/.test(s))return 'soccer'
   if(/base[ -]?ball|softball|棒球|垒球/.test(s))return 'baseball'
   if(/basket[ -]?ball|篮球/.test(s))return 'hoops'
   if(/squash|壁球/.test(s))return 'squash'
   if(/golf|高尔夫/.test(s))return 'golf'
   if(/\bbowling\b|保龄球/.test(s))return 'bowling'
   if(/beach ball|沙滩球/.test(s))return 'beach'
   if(/pickleball|匹克球/.test(s))return 'pickle'
  }
  if(item==='cookie'&&(/\bheart[- ]?shaped|\bheart (?:cookie|biscuit)|心形|爱心/.test(s)||s==='heart'))return 'heart'
  if(item==='fries'){
   if(/curly|spiral fries|卷卷薯|螺旋薯/.test(s))return 'curly'
   if(/\b(?:last|single|one) (?:french )?fry\b|一根薯条/.test(s))return 'single'
  }
  if(item==='pine'&&/snow|winter|frost|雪|冬/.test(s))return 'snow'
  if(item==='flower'){
   if(/sunflower|向日葵/.test(s))return 'sun'
   if(/dais(?:y|ies)|雏菊/.test(s))return 'daisy'
   if(/\broses?\b|玫瑰/.test(s))return 'rose'
   if(/cherry blossom|sakura|樱花/.test(s))return 'sakura'
   if(/bouquet|花束|捧花/.test(s))return 'bunch'
  }
  if(item==='icecream'&&/popsicle|ice pop|ice lolly|冰棍|雪糕棒/.test(s))return 'pop'
  if(item==='ticket'){
   if(/cinema|movie|film|电影/.test(s))return 'movie'
   if(/train|rail|metro|subway|platform|火车|高铁|地铁/.test(s))return 'train'
   if(/airline|plane|flight|boarding pass|airport|机票|登机/.test(s))return 'plane'
  }
  if(item==='camera'&&/instant|polaroid|拍立得/.test(s))return 'instant'
  if(item==='cup'&&/latte|mocha|cappuccino|coffee|咖啡|拿铁/.test(s))return 'latte'
  if(item==='boba'){
   if(/taro|芋头|芋泥/.test(s))return 'taro'
   if(/brown sugar|tiger milk|黑糖/.test(s))return 'sugar'
   if(/strawberr|草莓/.test(s))return 'berry'
  }
  if(item==='chocolate'&&/white choc|白巧/.test(s))return 'white'
  if(item==='chocolate'&&/dark choc|黑巧/.test(s))return 'dark'
  if(item==='book'&&/photo|album|picture book|相册|照片/.test(s))return 'album'
  if(item==='book'&&/music|piano|sheet|score|钢琴|乐谱/.test(s))return 'music'
  if(item==='glasses'&&/sunglasses|shades|墨镜|太阳镜/.test(s))return 'shades'
  if(item==='shoes'&&/\bslippers?\b|拖鞋/.test(s))return 'slippers'
  if(item==='shoes'&&/\bboots?\b|雨靴|靴子/.test(s))return 'boots'
  if(item==='ring'&&/\b(?:ruby|emerald|sapphire|pearl)s?\b|红宝石|祖母绿|蓝宝石|珍珠/.test(s))
   return /ruby|红宝石/.test(s)?'ruby':/emerald|祖母绿/.test(s)?'emerald':/sapphire|蓝宝石/.test(s)?'sapphire':'pearl'
  if(item==='star'&&/\b(?:crescent|moon)\b|月亮|月牙/.test(s)&&!/\bstars?\b.{0,6}\bmoon\b|月亮.{0,5}星星/.test(s))return 'moon'
 }
 if(item==='cake'||item==='icecream'){
  // Keep the cake and the ice cream distinct when a memory names both.
  const split=body.split(/[,;.!?，。；！？]|\b(?:and|but|beside|then|next to)\b|和|还有|然后/i)
  const type=item==='cake'?/cakes?|蛋糕|松饼|薄煎饼/i:/ice[ -]?cream|gelato|cones?|sundae|冰淇淋|冰激凌|蛋筒|甜筒/i
  const phrase=split.find(v=>type.test(v))||''
  const s=name+' '+phrase
  if(item==='cake'){
   if(/\bpancakes?\b|松饼|薄煎饼/i.test(s))return 'pancake'
   const flavor=v=>/strawberr|\bberry\b|草莓/i.test(v)?'berry':/chocolate|choc\b|巧克力/i.test(v)?'cocoa':''
   const lit=/birthday|candle|bday|生日|蜡烛/i.test(s)&&!/without (?:a )?candles?|no candles?|没有蜡烛/i.test(s)
   return (flavor(name)||flavor(phrase)||'cream')+(lit?'Lit':'')
  }
  const dish=/\bcones?\b|waffle|甜筒|蛋筒/i.test(s)?'cone':'sundae'
  const flavor=v=>/\bchips?\b|巧克力碎/i.test(v)?'Chip':/strawberr|\bberry\b|草莓/i.test(v)?'Berry':''
  return dish+(flavor(name)||flavor(phrase))
 }
 return item==='ball'?({0:'hoops',1:'baseball',2:'golf',3:'soccer',4:'tennis',5:'bowling',15:'volley',108:'ping',113:'pickle',114:'squash',116:'rugby'}[id]||'plain'):''
}
// Finish a new sheet once. A three-cell turned edge and a restrained set of
// color steps stay attached to each piece through clipping, spinning and play.
// This is optional so an earlier paperCuts implementation can draw the same art.
function sceneMaterial(rows,key){
 const plush=key.startsWith('toy/')
 const metal=/^object\/(ring|key|watch|glasses|camera|train|car|plane|bus|tower|skate)\//.test(key)
 const cloth=plush||/^object\/(scarf|shoes|cookie|cake|bear)\//.test(key)
 const ink='#381b39',h=rows.length,w=rows[0].length,source=rows.map(r=>r.slice())
 const paint=new Map()
 function tint(k,d){
  let swatch=paint.get(k)
  if(!swatch){swatch=new Array(9);paint.set(k,swatch)}
  const slot=d+4
  if(!swatch[slot]){
   const col=parseInt(k.slice(1),16)
   const bias=d>0?[255,251,218]:[56,22,66]
   const amt=d>0?d*.09:-d*.075
   let out=0
   for(let i=0;i<3;i++)out=(out<<8)+round(mix(col>>(16-8*i)&255,bias[i],amt))
   swatch[slot]='#'+out.toString(16).padStart(6,'0')
  }
  return swatch[slot]
 }
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const k=source[y][x]
  if(!k||k===ink||k.length!==7)continue
  const nw=source[y-2]?.[x-1],se=source[y+2]?.[x+1]
  const edge=(!nw||nw===ink?3:nw!==k?1:0)-(!se||se===ink?3:se!==k?1:0)
  const slope=x*.51+y-w*.73
  let d=edge+(slope< -41?1:slope>64?-2:slope>29?-1:0)
  if(metal&&(abs(slope+28)<6||abs(slope+15)<1.3))d+=3
  if(cloth){
   const u=x>>1,v=y>>1
   if((u*19+v*47+u*v*3)%29===0)d+=1
   if((u*31+v*41+u*v*7)%37===0)d-=1
  }
  if(d)rows[y][x]=tint(k,cap(d,-4,4))
 }
}
// Compose each sprite on a finer grid before caching. The source units still
// correspond to the 64-unit hit area. Unlike scaling an existing bitmap,
// arcs, slanted edges and highlights are rasterized at the new resolution.
function sceneStamp(key,x,y,scale,w,h,ox,oy,draw,angle){
 const z=3
 paperCuts(key,x,y,scale/z,w*z,h*z,ox*z,oy*z,(box,disc,line,fill,pt,rows)=>{
  const coords=values=>values.map(a=>a*z)
  draw((x,y,w,h,k)=>box(x*z,y*z,w*z,h*z,k),
   (x,y,r,s,k)=>disc(x*z,y*z,r*z,s*z,k),
   (k,w,...pts)=>line(k,w*z,...coords(pts)),
   (k,...pts)=>fill(k,...coords(pts)))
  if(rows)sceneMaterial(rows,key)
 },angle)
}
// A custom object is data only. Keep its actual silhouette, including holes.
// Avoid showing a stray single point, an empty tile or scattered palette noise.
function sceneStencil(rows){
 if(!Array.isArray(rows)||rows.length!==12||!rows.every(s=>typeof s==='string'&&/^[.0-9A-F]{12}$/.test(s)))return ''
 const grid=rows.join('').replace(/0/g,'.')
 const ink=grid.replaceAll('.','')
 if(ink.length<18||ink.length>126||new Set(ink).size<3||new Set(grid.match(/.{12}/g)).size<3)return ''
 const seen=new Set()
 let connected=0,pairs=0
 for(let j=0;j<144;j++){
  if(grid[j]==='.')continue
  if((j%12&&grid[j]===grid[j-1])||grid[j]===grid[j-12])pairs++
  if(seen.has(j))continue
  const cells=[j];seen.add(j)
  for(let z=0;z<cells.length;z++){
   const a=cells[z]
   for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){
    const b=a+v*12+u
    if(a%12+u<0||a%12+u>=12||b<0||b>=144||grid[b]==='.'||seen.has(b))continue
    seen.add(b);cells.push(b)
   }
  }
  connected=max(connected,cells.length)
 }
 return connected>=ink.length*.52&&pairs>=ink.length*.29?grid:''
}
function makeSceneInk(item,color,motif){
 const icons={frog:'🐸',cookie:'🍪',fries:'',ball:'🏀',star:'⭐',bear:'🧸',flower:'🌷',ring:'',heart:'♥',cup:'☕',book:'',cat:'🐈',dog:'🐶',icecream:'🍨',strawberry:'🍓',ticket:'🎟',gift:'🎁',
  key:'🔑',camera:'📷',letter:'✉',umbrella:'☂',scarf:'🧣',cake:'🎂',pizza:'🍕',boba:'🧋',shell:'',phone:'',shoes:'',chocolate:'',glasses:'',watch:'',
   chicken:'',steak:'',corn:'',hotdog:'',shrimp:'',skewer:'',donut:'',sandwich:'',burger:'',popcorn:'',candy:'',macaron:'',croissant:'',noodles:'',coffee:'',bottle:'',paperplane:'',bike:'',lantern:'',suitcase:'',backpack:'',guitar:'',headphones:'',controller:'',racket:'',kite:'',leaf:'',cactus:'',blanket:'',pancake:'',bread:'',waffle:'',smoothie:'',balloon:'',
  dumpling:'',bun:'',tart:'',egg:'',sushi:'',fish:'',hat:'',mitten:'',candle:'',moon:'',map:'',
  train:'',plane:'',car:'',bus:'',boat:'',pine:'',snowman:'',lighthouse:'',tower:'',skate:'',lemonade:'',smoothie:''}
 if(!Object.hasOwn(icons,item)||!Object.hasOwn(scenePigment,color))return
 if(motif===true)motif='heart'
 if(!motif)motif=item==='dog'||item==='cat'?color:''
 const symbol=icons[item],base='#381b39',milk='#fff6dc',sun='#ffd064',ruby='#e74e65',pool='#43cfc7',plum='#713556'
 const [hi,mid,lo]=scenePigment[color]
 // Animal eyes and whiskers are independent of fur. Closed eyelids use a
 // second cached cel, only in the intro and the mischievous pet animation.
 function animal(x,y,s,kind,tint='brown',angle=0,blink=false){
  const cat=kind==='cat',frog=kind==='frog',bear=kind==='bear',dark=tint==='tux'||tint==='black'
  const [hi,mid,lo]=sceneFur(tint)
  sceneStamp('toy/'+kind+'/'+tint+'/'+Number(blink),x,y,s/64,74,74,37,37,(b,o,l,f)=>{
   const cheek=(x,y,r,q,k)=>{o(x,y,r+2,q+2,base);o(x,y,r,q,k)}
   if(frog||bear){
    cheek(0,13,18,16,lo);o(0,14,15,13,mid);o(0,17,11,10,milk)
    for(let a of [-1,1]){
     cheek(a*16,24,8,bear?7:5,mid);o(a*16,22,5,1,hi)
     if(bear){o(a*16,25,4,3,'#ffb397');cheek(a*19,-22,9,9,mid);o(a*19,-22,5,5,'#ffb397')}
    }
   }
   if(cat)for(const a of [-1,1]){
    f(base,27*a,1,26*a,-29,6*a,-16);f(mid,24*a,-1,24*a,-25,8*a,-13)
    f('#ff9289',21*a,-7,21*a,-20,12*a,-12)
   }
   const v=frog?-8:bear?-9:1,R=bear?22:25
   cheek(0,v,R,bear?18:20,lo);o(-1,v-3,R-1,bear?15:17,mid);o(-5,v-12,11,4,hi)
   if(tint==='tux')f(milk,-11,6,-4,-5,0,-13,5,-6,11,6)
   if(tint==='calico'){
    f('#e98645',-24,-1,-24,-24,-8,-14,-3,-7,-9,-1,-19,2)
    f('#644554',24,0,24,-24,8,-14,4,-2,12,2)
    for(let d of [-1,1])f('#ff9289',21*d,-7,21*d,-19,13*d,-12)
   }
   if(cat&&(tint==='tabby'||tint==='orange'||tint==='grey')){
    for(let j=-1;j<=1;j++)f(lo,7*j-3,-15,7*j,-7-3*abs(j),7*j+3,-15)
    for(let a of [-1,1])for(let t of [0,5])f(lo,a*24,t-4,a*17,t-2,a*24,t)
   }
   if(!frog){o(0,v+9,bear?12:16,bear?8:10,milk);o(0,v+5,10,6,milk)}
   for(let a of [-1,1]){
    if(frog){
     cheek(14*a,-21,9,9,mid);o(14*a,-19,9,10,mid);o(14*a,-21,7,7,milk)
     l(hi,1,14*a-5,-27,14*a-2,-29,14*a+2,-29)
    }else if(!cat&&!bear){
     cheek(23*a,-9,7,13,lo);cheek(27*a,1,7,12,lo);o(25*a,-6,6,9,lo)
     o(25*a,-13,3,4,mid)
     l(mid,1.4,30*a,-4,31*a,1,29*a,6);o(26*a,-14,1.7,1.4,hi)
    }else if(cat){
     l(base,1,17*a,6,29*a,4);l(base,1,17*a,8,28*a,10)
    }
    const ex=(frog?14:10)*a,ey=frog?-21:v-4
    if(blink)l(dark?milk:base,2,ex-3,ey+1,ex,ey-1,ex+3,ey+1)
    else{
     if(dark||tint==='calico')o(ex,ey,3.8,4.7,dark?'#dfbd80':'#fff7db')
     o(ex,ey,3.1,4.3,'#29132d');o(ex+.35,ey+2.1,1.35,1.3,'#b56c53')
     o(ex-.85,ey-1.7,1.25,1.25,'#fff');b(ex+1.5,ey-.3,.67,.67,milk)
    }
    o(15*a,v+4,4,2,'#ff9992');l('#ffd0ae',.7,15*a-1,v+4,15*a,v+3)
    if(frog||bear){
     cheek((bear?13:9)*a,14,5,5,mid);b((bear?13:9)*a-2,12,3,1,hi)
    }
    if(!frog)l(base,2,0,v+5,3*a,v+8,6*a,v+6)
   }
   if(frog){
    l(base,1.7,-7,-4,-3,-1,3,-1,7,-4);o(-2.7,-9,.8,1.1,lo);o(2.7,-9,.8,1.1,lo)
    for(let d of [-1,1]){o(19*d,-9,1.5,1.6,hi);o(17*d,-11,1,1,hi)}
   }
   else{
    o(0,v+2,4,3,base);b(-1,v,3,1,'#efab92')
    if(bear){
     for(let a of [-1,1]){f(base,0,15,9*a,9,9*a,21);f(ruby,0,15,8*a,11,8*a,19)}
     o(0,15,3,3,base);o(0,15,2,2,sun)
    }else{
     o(0,11,3.3,4.15,base);o(0,12,2.7,3,ruby);l('#ff9ba6',.75,0,10,0,12)
     l(base,6,-11,21,0,23,11,21);l(ruby,4,-11,21,0,23,11,21)
     cheek(0,25,4.6,4.6,'#db842a');o(0,24,4,3.4,sun);b(-2,22,2,1.4,milk);b(-.35,25,.7,3.5,plum);o(0,25,1,1,plum)
    }
   }
  },angle)
 }
 // Motion is tied to the active simulation's clock. A receipt, puzzle tile
 // or downloaded still never borrows motion from another scene.
 function accent(time){
  const t=floor(time*20)/20
  if(item==='boba'){
   for(let j=0;j<4;j++){
    const q=(t*.48+j*.25)%1
    const x=-9+6*j+sin(8*q+j)*1.15,y=19-q*27,r=sin(q*PI)*1.25
    dot(x,y,r,'#fff1cc96');dot(x-.28,y-.28,r*.44,'#fff')
   }
  }else if(item==='lighthouse'){
   glow(0,-16,8+11*max(0,sin(t*2.7))**4,'#ffcf64')
  }else if(item==='cup'){
   for(let i=0;i<2;i++){
    const q=(t*.68+i*.4)%1,y=-21-10*q,x=-10+12*i+sin(t*6+i)*2
    dot(x,y,.9*sin(q*PI),milk)
    dot(x+1.7,y-1.4,.65*sin(q*PI),'#fff6ddba')
   }
  }else if(item==='watch'){
   const a=floor(2*t)*PI/30
   line(0,0,11*sin(a),-11*cos(a),ruby,.9);dot(0,0,1.5,ruby)
  }else if(item==='cake'&&motif.endsWith('Lit')){
   const d=.85*sin(t*7)
   glow(d,-26,8+sin(t*10),'#ffae57')
   poly('#fffbe1',-1.65,-26,.85*d,-31,1.65,-26,.3,-24)
  }else if(item==='phone'){
   const r=2.2+.35*pow(max(0,sin(t*6)),2)
   heart(0,-1,r,ruby)
  }else if(item==='umbrella'){
   for(let d of [-1,1]){
    const q=(t*.87+(d>0?.44:0))%1
    const y=5+19*q,drops=1.3*sin(PI*q)
    oval(d*29,y,drops,1.55*drops,'#a4eaff');dot(d*29-.3,y-.3,drops*.44,milk)
   }
  }else{
   const point={train:[-9,10],plane:[22,-8],car:[27,4],bus:[27,5],boat:[-8,26],
    pine:[-3,-24],snowman:[6,-28],tower:[0,-28],skate:[18,25],ring:[-6,-22],key:[5,-23],camera:[18,-10],glasses:[-20,-5],star:[-13,-5],ticket:[15,-12],gift:[-8,-19],chocolate:[5,-22],heart:[-18,-16],shell:[3,-23],letter:[-4,3],strawberry:[-11,-6],shoes:[16,13]}[item]
   if(!point)return
   const r=max(0,sin(t*3.1-.7))**4*(item==='camera'?9:5)
   if(r>.25){
    const [x,y]=point
    if(item==='camera'||item==='ring')glow(x,y,r*1.6,'#ffeba5')
    star(x,y,r,milk)
   }
  }
 }
 function prop(x,y,s,angle=0,time){
  const live=!instant&&Number.isFinite(time)&&s>=56
  const blink=live&&abs(time%3.83-1.13)<.07
  if(['dog','cat','frog','bear'].includes(item))return animal(x,y,item==='dog'?s*.885:s,item,item==='cat'||item==='dog'?motif:color,angle,blink)
  sceneStamp('object/'+item+'/'+color+'/'+motif,x,y,s/64,74,74,37,37,(b,o,l,f)=>{
   const shine=(x,y)=>{b(x-3,y,7,1,milk);b(x,y-3,1,7,milk);b(x-1,y-1,3,3,'#fff')}
   const coin=(x,y,r,k)=>{o(x,y,r,r,base);o(x,y,r-2,r-2,k)}
   const berry=(x,y)=>{
    o(x,y,6,6,base);o(x,y,5,5,'#db244e');o(x-1,y-1,4,4,'#ff5c67')
    f('#248d62',x-5,y-6,x,y-5,x+5,y-7,x+3,y-2,x,y-4,x-2,y-1)
    for(let [u,v] of [[-2,-1],[2,1],[-1,3]])b(x+u,y+v,1,2,milk)
   }
   if(item==='ball'){
    // Sports share a palette with the design, never a silhouette or seam.
    if(motif==='birdie'){
     for(let j=-2;j<=2;j++){
      const u=11*j,v=-25+j*j
      f(base,u-8,v+4,u-5,v-5,u,v-7,u+5,v-5,u+8,v+4,j*4,17,j*3-4,17)
      f(milk,u-6,v+4,u-3,v-4,u,v-5,u+3,v-4,u+5,v+4,j*4,12)
      l(lo,1,u,v-3,4*j,11)
     }
     l(base,6,-20,-5,-10,-6,10,-6,20,-5);l(mid,3,-20,-5,-10,-6,10,-6,20,-5)
     coin(0,17,15,milk);o(0,20,12,9,'#efd5b8');o(-2,22,9,6,milk)
     b(-16,6,33,13,base);b(-14,8,29,9,mid);b(-14,14,29,3,lo);b(-10,9,10,2,hi)
     return
    }
    if(motif==='rugby'){
     for(let j=-31;j<=31;j++){
      const h=19*(1-(j/34)**2)
      b(j,-h,1,2*h,base)
      if(abs(j)<29){b(j,3-h,1,2*h-6,lo);b(j,3-h,1,1.35*h-3,mid)}
     }
     for(let d of [-1,1])l(milk,4,22*d,-9,19*d,0,22*d,9)
     b(-12,-4,25,5,base);b(-11,-2,23,1,milk)
     for(let j=-9;j<11;j+=5)b(j,-6,2,10,milk)
     return
    }
    const black=motif==='squash'&&!['blue','red','pink','green','purple'].includes(color)
    coin(0,0,31,black?'#30253f':lo)
    o(-2,-3,26,25,black?'#4e4760':mid);o(-7,-10,18,15,black?'#736f83':hi)
    const seam=color==='white'?lo:'#fffded'
    if(motif==='soccer'){
     const nodes=[]
     for(let j=0;j<5;j++){
      const a=j*.4*PI-1.95,dx=cos(a),dy=sin(a)
      nodes.push(11*dx,11*dy)
      l(base,1.6,7*dx,7*dy,24*dx,24*dy)
      f(base,21*dx,21*dy,24*dx-8*dy,24*dy+8*dx,28*dx-6*dy,28*dy+6*dx,30*dx,30*dy,28*dx+6*dy,28*dy-6*dx,24*dx+8*dy,24*dy-8*dx)
      const h=a+.2*PI
      l(base,1.1,24*dx-7*dy,24*dy+7*dx,22*cos(h),22*sin(h),29*cos(h),29*sin(h))
      l(base,1.1,22*cos(h),22*sin(h),24*cos(a+.4*PI)+7*sin(a+.4*PI),24*sin(a+.4*PI)-7*cos(a+.4*PI))
     }
     f(base,...nodes)
    }else if(motif==='hoops'||motif==='tennis'||motif==='baseball'){
     for(let d of [-1,1]){
      const tennis=motif==='tennis',t=motif==='baseball',curve=[]
      for(let j=-23;j<=23;j++){
       const x=d*((tennis?9:11)+.019*j*j)
       if(x*x+j*j>860)continue
       curve.push(x,j)
       if(t&&j%5===0)l(ruby,1.6,x-2.5,j-d,x+2,j+d)
      }
      l(tennis?seam:t?ruby:base,tennis?2.8:t?1.25:2,...curve)
     }
     if(motif==='hoops'){b(-1,-29,2,58,base);b(-29,-1,58,2,base)}
    }else if(motif==='volley'){
     for(let j=0;j<3;j++){
      const a=j*PI*2/3-.16
      for(let u=0;u<3;u++){
       const pts=[]
       for(let k=0;k<=24;k++){
        const x=k*1.2-u*3.8,y=u*8.1+.018*k*k
        if(x*x+y*y>836)continue
        pts.push(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a))
       }
       l(u?seam:base,u?1.5:2.2,...pts)
      }
     }
    }else if(motif==='beach'){
     for(let j=0;j<6;j++){
      const d=PI*j/3
      f([mid,milk,ruby,milk,mid,milk][j],-3,-5,28*cos(d-PI/3),28*sin(d-PI/3),28*cos(d-.52),28*sin(d-.52),28*cos(d),28*sin(d))
     }
     coin(-3,-5,6,sun)
    }else if(motif==='bowling'){
     for(let [x,y] of [[-7,-14],[7,-13],[1,-2]]){o(x,y+2,4,4,hi);o(x,y,4,4,base)}
    }else if(motif==='golf'||motif==='pickle'){
     const golf=motif==='golf',s=golf?7:14
     for(let i=-3;i<4;i++)for(let j=-3;j<4;j++){
      const u=i*s+(j%2)*s/2,v=j*s
      if(u*u+v*v>(golf?650:555))continue
      o(u,v+1,golf?2:4,golf?2:4,milk);o(u,v,golf?2:4,golf?2:4,golf?lo:base)
     }
    }else if(motif==='squash'){
     o(6,-3,3,3,black?'#ffdc39':milk);o(15,2,3,3,black?'#ffdc39':milk)
    }
    l(milk,3,-20,-13,-16,-18,-12,-20);b(-23,-10,3,4,milk)
    if(motif==='ping'||motif==='plain')shine(-10,-20)
   }else if(item==='flower'){
    l(base,7,0,28,0,7,-3,-7);l('#2a9869',3,0,28,0,7,-3,-7)
    for(let d of [-1,1]){
     const y=d===1?18:26
     f(base,0,y-5,11*d,y-15,24*d,y-17,21*d,y-5,11*d,y+1,0,y+2)
     f('#42ad67',2*d,y-5,12*d,y-13,21*d,y-14,18*d,y-6,9*d,y-2,2*d,y)
     l('#cdea68',2,4*d,y-4,15*d,y-10)
    }
    if(motif==='sun'||motif==='daisy'||motif==='sakura'){
     const sakura=motif==='sakura',n=sakura?5:motif==='sun'?15:10
     for(let r=0;r<3;r++)for(let j=0;j<n;j++){
      const a=2*PI*j/n-PI/2,d=cos(a),e=sin(a),u=j%2?16:15
      l(r===0?base:r===1?mid:hi,(sakura?23:motif==='sun'?11:15)-r*3.4,d*7,e*7-8,d*(u+1-r),e*(u+1-r)-8)
      if(motif==='sun'&&r===2)l(lo,.7,d*13,e*13-8,d*18,e*18-8)
      if(sakura&&r===2)l(lo,2,d*6,e*6-8,d*12,e*12-8)
     }
     if(motif==='sun'){
      coin(0,-8,13,'#904230');o(-1,-10,9,8,'#b96435')
      for(let j=-7;j<9;j+=4)for(let i=-6;i<=6;i+=4)if(i*i+j*j<68)o(i+j%2,j-8,1,1,'#ffd185')
     }else{coin(0,-8,8,sun);o(-2,-10,3,3,milk)}
    }else if(motif==='bunch'){
     for(let [x,y] of [[-16,-6],[17,-5],[-8,-18],[8,-17],[0,-5]]){
      for(let d=0;d<5;d++)coin(x+5*cos(d*1.26),y+5*sin(d*1.26),6,d%2?hi:mid)
      o(x,y,3,3,sun)
     }
     f(base,-26,-4,0,6,26,-4,7,29,-7,29);f(milk,-22,0,0,9,22,0,5,27,-5,27)
     for(let d of [-1,1])f(ruby,0,16,d*13,11,d*13,20)
     coin(0,16,4,sun)
    }else if(motif==='rose'){
     coin(0,-10,21,lo);o(0,-12,17,16,mid);o(0,-17,12,10,lo)
     const leaf=(k,...p)=>{f(k,...p);l(base,1.6,...p)}
     leaf(mid,-11,-12,-14,-20,-6,-25,6,-24,11,-18,5,-14,-3,-17,-6,-13)
     leaf(lo,10,-15,19,-20,20,-10,14,0,1,8,-10,4,-10,-5)
     leaf(mid,-20,-18,-11,-14,-3,-14,6,-6,8,4,0,8,-11,5,-18,-3)
     l(hi,2,-16,-12,-10,-10,-5,-10,-1,-6);l(hi,1.5,-9,-20,-4,-22,2,-21)
     l(hi,2,11,-12,16,-16)
    }else{
     f(base,-22,-25,-9,-19,0,-32,10,-19,22,-25,20,-5,12,5,0,9,-12,5,-20,-5)
     f(lo,-19,-20,-9,-14,0,-28,9,-14,19,-20,17,-5,10,3,0,6,-10,3,-17,-5)
     f(mid,-18,-20,0,-10,17,-20,12,-4,2,3,-10,0)
     f(hi,-17,-19,-8,-14,-3,-2,-12,-4);o(-11,-12,3,3,milk)
    }
   }else if(item==='cake'){
    // The cut goes through the actual sponge, filling and piped frosting.
    if(motif==='pancake'){
     for(let y=16;y>=-10;y-=12){
      o(0,y,30,11,base);o(0,y,28,9,'#b44e24');o(-1,y-2,27,8,'#ffb255')
      o(-1,y-6,27,6,'#ffdd89');o(-1,y-7,22,5,'#e79441')
     }
     o(-2,-17,21,6,lo)
     for(let x of [-14,8,16]){o(x,-13,3,6,lo);b(x-2,-13,4,x===8?16:8,lo)}
     f(base,-13,-18,1,-24,13,-19,2,-11)
     f(hi,-10,-18,1,-22,10,-19,2,-14);l(milk,1.5,-8,-18,0,-21)
     return
    }
    const cocoa=motif.startsWith('cocoa'),lit=motif.endsWith('Lit')
    const crumb=cocoa?'#995337':'#ffcd83',crust=cocoa?'#5d2b31':'#d57842'
    const jam=cocoa?'#61272c':motif.startsWith('berry')?'#d53558':lo
    b(-27,-9,55,30,base);o(0,20,27,7,base)
    for(let j=-72;j<=72;j++){
     const u=j/3,h=4*(1-(u/24)**2),drop=4*max(0,sin(u*.65+.7))**2
     b(u,-8,.34,29+h,crust);b(u,-8,.34,26+h,crumb)
     b(u,5+h,.34,6,milk);b(u,6+h,.34,3,jam)
     b(u,-7,.34,10+h+drop,lo);b(u,-7,.34,8+h+drop,mid)
     if(abs(u)<20&&j%15===0)b(u,12+h+u%3,1,2,crust)
    }
    for(let j=0;j<12;j++)o(3.9*j-21.5,17+5*sin(j*PI/11),2.5,1.5,milk)
    o(0,-9,27,9,base);o(0,-9,25,7,mid);o(-2,-10,21,5,hi)
    for(let j=-2;j<3;j++){
     const x=j*10,y=-4-abs(j)*2
     o(x,y+1,5,3,lo);o(x,y,4,3,milk);o(x+1,y-2,2,2,'#fff')
    }
    if(lit){
     b(-4,-23,9,14,base);b(-2,-22,5,12,milk)
     for(let y=-19;y<=-12;y+=5)l(ruby,2,-2,y+1,2,y-2)
     o(0,-27,5,6,base);o(0,-27,3,5,sun);o(1,-26,1,2,'#fff')
    }
    for(let a of [-1,1]){
     if(motif.startsWith('berry'))berry(a*13,-17)
     else if(cocoa){
      f(base,a*8,-13,a*8,-24,a*21,-17,a*17,-10)
      f('#84412f',a*10,-15,a*10,-21,a*18,-17,a*16,-13)
      l('#ffce90',1,a*11,-19,a*16,-16)
     }else{o(a*13,-16,6,5,lo);o(a*13,-17,5,5,milk);o(a*12,-21,3,3,milk)}
    }
    if(!lit){o(0,-15,7,5,milk);o(0,-18,4,4,milk);if(motif==='berry')berry(0,-22)}
   }else if(item==='cookie'){
    if(motif==='heart'){
     for(let [k,r,h] of [[base,16,31],[lo,14,27],[mid,13,22]]){
      for(let a of [-1,1])o(13*a,-10,r,r,k)
      f(k,-13-r,-8,13+r,-8,23,6,0,h,-23,6)
     }
     l(hi,4,-22,-9,-21,-15,-15,-19,-10,-19)
    }else{
     coin(0,0,30,lo);o(-1,-3,27,24,mid);o(-5,-8,21,17,hi)
     for(let j=0;j<8;j++){
      const x=19*cos(.78*j),y=19*sin(.78*j)
      o(x,y,3,2,lo);o(x,y-2,3,2,mid)
     }
    }
    for(let [x,y] of [[-13,-8],[14,-14],[10,4],[-8,6],[1,15],[0,-3],[19,-6]]){
     o(x,y+1,3,3,lo);o(x,y,3,3,'#672b2e');b(x-2,y-2,3,1,'#c47753')
    }
    for(let [x,y] of [[-15,1],[8,-10],[-5,-9],[5,10],[-2,8],[-9,-16]]){b(x,y,2,2,lo);b(x,y-1,2,1,milk)}
   }else if(item==='icecream'){
    if(motif==='pop'){
     l(base,10,0,6,0,27);l('#f5a562',6,0,6,0,27)
     coin(0,-13,18,lo);b(-18,-13,37,31,base);b(-16,-14,33,29,lo)
     o(-2,-13,13,15,mid);b(-15,-15,26,27,mid)
     for(let x of [-10,2]){l(lo,5,x,-16,x,6);l(hi,2,x+2,-16,x+2,6)}
     shine(-8,-22);return
    }
    const cone=motif.startsWith('cone')
    if(cone){
     f(base,-20,-4,20,-4,4,31,0,33,-4,31)
     f('#dc8540',-17,-3,17,-3,1,30,-1,30)
     for(let d of [-1,1])for(let j=0;j<4;j++){
      const y=j*6-2,x=13-j*2.7
      l('#ffcd78',2,-x*d,y,(x*.7)*d,y+x)
     }
    }else{
     o(0,28,15,5,base);o(0,28,12,3,hi);b(-6,15,13,14,base);b(-3,15,7,14,'#60cadd')
     f(base,-29,-4,29,-4,26,9,13,19,0,22,-13,19,-26,9)
     f('#4b99bf',-25,-1,25,-1,23,7,11,16,0,19,-11,16,-23,7)
     f('#81e6e1',-24,1,21,1,18,7,8,14,0,15,-11,12,-20,7)
     b(-15,3,4,6,milk);b(-10,8,3,3,milk)
    }
    const scoop=(x,y,r,k)=>{
     coin(x,y,r,k);o(x-2,y-3,r-3,r-4,mid);o(x-4,y-5,r-6,r-7,hi)
     l(milk,2,x-r+4,y-2,x-r+6,y-6,x-2,y-r+4)
    }
    if(cone){
     scoop(0,-11,19,lo)
     for(let j=-2;j<3;j++){coin(j*8,0,6,lo);o(j*8,-2,5,5,mid)}
     o(12,5,3,6,lo);o(11,4,2,5,mid)
    }else{
     scoop(-13,-9,14,lo);scoop(13,-9,14,lo);scoop(0,-14,16,lo)
     b(-30,-4,61,7,base);b(-28,-2,57,3,milk)
    }
    if(motif.endsWith('Berry'))berry(4,-25)
    if(motif.endsWith('Chip'))for(let [x,y] of [[-12,-9],[7,-5],[-3,-16],[9,-18]])o(x,y,2.6,2.2,'#703b2a')
    for(let [x,y,k] of [[-10,-14,ruby],[-2,-18,milk],[3,-9,sun],[9,-16,'#71304f'],[-6,-8,pool]]){
     l(k,2,x,y,x+3,y-2)
    }
   }else if(item==='boba'){
    l(base,8,6,-8,13,-30);l(ruby,4,6,-8,13,-30)
    f(base,-23,-17,23,-17,17,27,11,31,-11,31,-17,27)
    f(lo,-20,-15,20,-15,14,26,9,28,-9,28,-14,26)
    f(mid,-19,-13,18,-13,12,19,8,22,-11,21)
    l(hi,4,10,-10,4,13,3,22)
    for(let [x,y] of [[-8,-4],[4,-6],[11,1],[-1,4],[-10,7]]){
     o(x,y+1,4,4,lo);o(x,y,4,4,hi);b(x-2,y-2,2,2,milk)
    }
    for(let [x,y] of [[-11,17],[-7,23],[0,17],[2,24],[10,21],[9,13],[-6,10]]){
     o(x,y,4,4,base);o(x,y-1,3,3,'#613249');b(x-2,y-2,2,1,'#e59c8f')
    }
    if(motif==='sugar')for(let x of [-16,-7,2,11])l('#843f30',2.5,x,-9,x-2,1,x+3,8)
    if(motif==='taro')for(let [x,y] of [[-5,-6],[6,-3],[-3,8]]){b(x-2,y-2,5,5,'#88509f');b(x-2,y-2,4,3,'#e3beff')}
    if(motif==='berry')berry(2,2)
    o(0,-16,24,7,base);o(0,-16,21,5,milk);o(-3,-17,14,3,hi)
    b(-25,-16,51,8,base);b(-23,-14,47,4,pool);b(-14,-7,3,10,milk)
   }else if(item==='cup'){
    o(0,21,30,8,base);o(0,20,27,6,lo);o(0,19,26,5,milk)
    coin(19,3,13,mid);coin(20,3,7,milk)
    o(-4,4,21,18,base);b(-25,-9,43,13,base);o(-4,3,18,16,lo)
    o(-7,1,15,14,mid);b(-22,-9,37,12,mid);b(-17,-5,4,13,hi)
    o(-4,-10,21,8,base);o(-4,-10,19,6,milk);o(-4,-9,16,5,'#844631')
    if(motif==='latte'){
     for(let j of [-1,1])o(-4+j*4,-10,4,2,milk)
     f(milk,-11,-10,3,-10,-4,-5)
    }else{
     l(milk,1,1,-10,11,-4,11,4);b(8,4,7,7,base);b(9,5,5,5,sun)
    }
    for(let x of [-11,1]){l(base,4,x,-20,x-3,-25,x+1,-30);l(milk,2,x,-20,x-3,-25,x+1,-30)}
   }else if(item==='pizza'){
    f(base,-31,-22,-17,-27,0,-29,17,-27,31,-22,2,31,-2,31)
    f(lo,-26,-20,0,-26,26,-20,0,29)
    f(mid,-23,-20,0,-25,23,-20,0,24)
    for(let [x,y] of [[-11,-9],[9,-7],[0,7],[0,-17]]){
     o(x,y,6,6,'#a7293b');o(x-1,y-1,5,5,'#f55243');b(x-3,y-3,3,2,'#ffae6b')
    }
    for(let x of [-17,-2,11]){b(x,-8,2,3,milk);b(x+5,-16,2,2,hi)}
    for(let [k,s] of [[base,12],['#b45634',8],['#ffb858',6]])l(k,s,-25,-20,-9,-24,9,-24,25,-20)
    l(milk,2,-20,-23,-10,-26,-3,-26)
   }else if(item==='strawberry'){
    f(base,-22,-14,20,-14,26,0,16,21,1,32,-4,32,-20,16,-26,-3)
    o(0,-7,26,15,base);o(0,-5,23,15,lo)
    f(lo,-23,-5,23,-5,14,18,1,29,-14,18)
    o(-2,-6,20,14,mid);f(mid,-20,-5,18,-5,10,16,0,25,-14,14)
    o(-11,-4,8,8,hi)
    for(let y=-5;y<21;y+=8)for(let x=-16+(y+5)/2;x<=16-(y+5)/2;x+=8){
     o(x,y+1,2,3,lo);o(x,y,1,2,milk)
    }
    l(base,7,-1,-15,4,-28);l('#51a45e',3,-1,-15,4,-28)
    for(let d of [1,-1]){f(base,0,-21,22*d,-25,13*d,-16,22*d,-12,10*d,-10,1,-16,0,-8,-6,-18);f('#70d366',0,-20,17*d,-23,9*d,-17,17*d,-13,9*d,-13,0,-18)}
    f('#299456',-6,-20,6,-19,0,-9)
   }else if(item==='fries'){
    if(motif==='single'){
     f(base,-19,-24,-8,-31,0,-30,21,21,10,31,2,30)
     f(lo,-16,-23,-7,-28,-2,-27,18,20,9,28,4,27)
     f(mid,-16,-23,-6,-24,12,22,5,27)
     f(hi,-16,-23,-8,-28,-2,-26,-6,-22)
     l(hi,2,-13,-21,5,22);b(-9,-14,2,3,milk);b(1,4,2,2,milk)
     for(let j=-3;j<=4;j++){const x=j*2-3,y=j*5; l(hi,1,x,y,x+4,y-2);b(x+1,y+1,1,1,milk)}
     return
    }
    if(motif==='curly'){
     for(let u of [-15,0,15])for(let [k,w] of [[base,9],[lo,6],[mid,4]]){
      const y=u===0?-27:-19
      l(k,w,u-5,y,u+4,y,u+7,y+4,u+5,y+7,u-5,y+8,u-7,y+12,u-5,y+15,u+4,y+16,u+5,y+24)
     }
    }else for(let j=-2;j<3;j++){
     let u=j*9,h=-28+(j===0?0:abs(j)*5)
     b(u-6,h-3,13,48,base);b(u-4,h,9,44,lo);b(u-4,h,7,40,mid);b(u-4,h,3,29,hi);b(u-4,h,7,3,milk)
    }
    f(base,-29,-9,0,-3,29,-9,23,29,-23,29);f(ruby,-25,-5,0,0,25,-5,20,26,-20,26)
    b(-19,21,39,5,'#ac2440');b(-21,-2,4,21,'#ff918c')
    for(let a of [-1,1])o(4*a,10,5,5,milk)
    f(milk,-9,10,9,10,0,20)
   }else if(item==='ring'){
    // Cut out the ring after layering its bevel, for a smooth hollow band.
    for(let [r,k] of [[25,base],[23,lo],[21,mid],[20,hi],[18,mid],[16,base],[14,null]])o(0,6,r,r,k)
    if(motif==='pearl'){coin(0,-18,14,'#dccadd');o(-2,-20,10,9,milk);shine(-7,-25);return}
    const gem=({ruby:['#ff8ea6','#c61d58','#ffbeca'],emerald:['#4cdfaf','#19825c','#aaffdf'],sapphire:['#559bea','#213588','#aed7ff']})[motif]||['#72d9fa','#778fea','#baf7ff']
    f(base,-18,-21,-10,-31,10,-31,18,-21,0,-4)
    f(gem[0],-14,-21,-8,-28,8,-28,14,-21,0,-9)
    f(gem[1],-14,-21,14,-21,0,-9);f(gem[2],-6,-21,6,-21,0,-9)
    l(milk,2,-11,-21,11,-21);l(milk,2,-8,-27,-5,-21,-1,-13);shine(18,11);shine(-10,-24)
   }else if(item==='train'){
    // Rounded commuter cab, pantograph, two rail shoes and a lit destination board.
    l(base,3,-8,-20,1,-28,10,-22);b(-8,-30,17,3,base);b(-6,-29,11,1,hi)
    for(let d of [-1,1]){
     l(base,5,10*d,16,23*d,30);l('#ac9ebb',2,10*d,16,23*d,30)
     b(d*13-4,17,8,9,base)
    }
    b(-24,29,48,2,base)
    f(base,-23,17,-23,-15,-20,-21,-14,-24,14,-24,20,-21,23,-15,23,17,19,22,-19,22)
    f(lo,-20,16,-20,-14,-18,-19,-13,-21,13,-21,18,-19,20,-14,20,16,17,19,-17,19)
    f(mid,-20,12,-20,-14,-18,-19,-13,-21,12,-21,17,-18,17,13)
    l(hi,2,-19,-12,-17,-18,-12,-20,10,-20)
    b(-10,-19,20,6,base);b(-7,-17,7,2,sun);b(2,-17,5,2,milk)
    b(-19,-12,38,16,base)
    for(let x of [-17,1]){
     b(x,-10,16,12,'#355680');f('#77c9e1',x,-10,x+16,-10,x+16,-6,x,0)
     f('#cff3ee',x+1,-10,x+5,-10,x+1,-4)
     l(base,1,x+6,1,x+12,-3)
     coin(x+8,10,4,sun);o(x+7,9,2,2,milk)
    }
    b(-20,4,40,2,milk);b(-19,15,38,2,hi)
    b(-5,13,10,7,base);b(-3,14,6,3,'#9591ab')
   }else if(item==='plane'){
    // A swept wing airliner banking up and to the right.
    f(base,-12,-1,-20,-26,-11,-28,11,-8)
    f(lo,-10,-2,-17,-24,-12,-25,8,-8)
    f(mid,-9,-5,-15,-22,-12,-23,6,-7)
    f(base,-26,6,-32,-8,-25,-10,-15,1,14,-11,23,-12,30,-9,33,-4,30,0,23,4,-15,15,-26,14,-31,12,-31,8)
    f('#d7cce1',-28,10,15,-9,23,-10,29,-7,30,-4,27,-1,21,2,-16,12,-26,12)
    f(milk,-25,9,15,-9,23,-10,29,-7,30,-5,-17,10)
    f(mid,-23,7,-29,-6,-26,-7,-14,3)
    l(lo,2,-24,10,24,-4)
    f(base,17,-9,23,-10,28,-7,19,-5);l('#76cbea',1,20,-8,24,-8)
    for(let i=0;i<7;i++)o(-12+i*4,5-i*1.45,1.12,1.33,base)
    f(base,-3,5,17,0,1,25,-10,28)
    f(lo,0,6,13,3,0,23,-7,25)
    f(mid,0,6,9,4,-2,21,-7,24)
    l(hi,1.6,1,7,-4,20);l(milk,2,-6,21,1,19)
   }else if(item==='car'){
    // Small coupe with roof rack and luggage.
    l(base,3,-15,-15,-13,-20,7,-20,8,-14)
    b(-11,-26,17,7,base);b(-9,-24,13,4,'#ed994f')
    for(let x of [-7,0])b(x,-24,2,4,milk)
    f(base,-31,13,-31,-4,-26,-9,-21,-10,-15,-17,8,-17,19,-6,28,-4,32,1,32,13,28,16,-27,16)
    f(lo,-28,12,-28,-3,-24,-7,-19,-8,-14,-14,7,-14,18,-3,27,-1,29,2,29,12,27,13,-26,13)
    f(mid,-28,8,-28,-3,-24,-7,-19,-8,-14,-14,7,-14,18,-3,27,-1,29,2,29,9)
    f(base,-22,-2,-14,-14,7,-14,18,-2)
    f('#78cde0',-18,-4,-13,-12,-6,-12,-6,-4)
    f('#78cde0',-3,-12,6,-12,13,-4,-3,-4)
    f('#cbf5f7',-3,-12,2,-12,-3,-5);f('#cbf5f7',-13,-12,-9,-12,-15,-4,-18,-4)
    l(hi,2,-24,-1,16,-1,25,1);b(-2,2,6,2,base);b(-29,0,4,5,ruby)
    b(24,2,6,4,sun);b(25,2,4,2,milk)
    for(let x of [-18,18]){
     coin(x,14,9,'#57516b');coin(x,14,6,milk);o(x,14,2,2,'#817893')
     b(x-3,10,4,1,'#fff')
    }
    b(-31,9,5,3,milk);b(26,9,5,3,milk)
   }else if(item==='bus'){
    // Three-quarter view with a recessed entry, number board and luggage rack.
    l(base,3,-18,-19,-18,-24,7,-24,7,-19)
    for(let x of [-12,-5,2])b(x,-24,2,5,base)
    f(base,-31,-17,-27,-22,24,-22,30,-17,32,16,28,19,-27,19,-31,15)
    f(lo,-28,-16,-25,-19,23,-19,27,-15,29,14,26,16,-25,16,-28,13)
    f(mid,-28,-15,-25,-19,21,-19,25,-16,27,12,-28,12)
    b(-26,-17,46,2,hi);b(-28,1,57,3,milk);b(-27,5,55,2,lo)
    b(-28,-14,30,13,base)
    for(let x of [-26,-17,-8]){
     b(x,-12,7,9,'#345477');b(x,-12,7,6,'#79c8df')
     f('#cef5f3',x,-12,x+4,-12,x,-6)
    }
    b(2,-14,10,28,base);b(4,-12,6,15,'#5699b9');b(4,-12,6,6,'#a0dbea')
    b(4,5,6,5,lo);b(4,11,6,1,hi)
    b(13,-18,12,5,base);b(15,-16,5,1,sun);b(21,-16,2,2,sun)
    f(base,13,-12,28,-12,29,1,13,1)
    f('#70c9db',15,-10,26,-10,27,-1,15,-1);f('#b9f6f4',16,-10,23,-10,16,-3)
    l(base,1,18,0,24,-3);b(26,4,3,5,sun);b(26,4,2,3,milk);b(-28,4,3,4,ruby)
    b(24,12,7,3,milk)
    for(let x of [-18,17]){
     coin(x,16,8,'#4d405a');coin(x,16,5,'#bdb6cb');o(x,16,2,2,base);o(x-2,14,1,1,milk)
    }
   }else if(item==='boat'){
    // Sloop with a pennant, a patched mainsail and two lines of foam.
    l(base,4,-3,-29,-3,15);l('#c97842',1.5,-3,-27,-3,11)
    f(base,-5,-31,15,-27,-5,-21);f(ruby,-3,-29,8,-27,-3,-24)
    f(base,-6,-26,-6,7,-30,7,-24,-7)
    f(milk,-8,-19,-8,4,-26,4,-22,-5)
    f('#edd5bc',-8,-17,-8,4,-13,4)
    f(base,0,-23,15,-16,23,-7,28,7,0,7)
    f(lo,2,-19,14,-13,21,-5,25,5,2,5)
    f(mid,2,-19,13,-12,19,-4,21,4,2,4)
    f(hi,2,-19,6,-16,6,4,2,4)
    f(milk,2,-9,16,-9,20,-4,2,-4)
    l(base,2,-19,10,-15,5,7,5,14,10)
    f(base,-31,9,31,9,25,19,14,26,-17,26,-26,20)
    f(lo,-27,12,26,12,22,18,13,23,-16,23,-23,19)
    f(mid,-27,12,26,12,21,18,-24,18)
    b(-25,12,49,2,hi)
    for(let x of [-12,0,12])coin(x,17,3.5,milk)
    for(let x of [-24,-8,8,24]){
     l(base,5,x-7,28,x,25,x+7,28);l(pool,2,x-7,28,x,25,x+7,28)
     b(x-3,25,5,1,milk)
    }
   }else if(item==='pine'){
    b(-7,11,14,20,base);b(-4,17,8,12,'#9d533d');b(-4,19,3,9,'#eeab68')
    for(let j=2;j>=0;j--){
     const w=15+6*j,y=-10+15*j,apex=-31+12*j
     const points=[0,apex,-w+7,y-8,-w,y,-w+10,y-2,-w+8,y+3,0,y,7,y+3,10,y-1,w,y,w-7,y-8,0,apex]
     l(base,5,...points);f(lo,...points)
     f(mid,0,apex,-w+7,y-8,-w,y,-w+12,y-3,-w+9,y+2,0,y-3,7,y+1,9,y-5,w-3,y-1)
     f(hi,0,apex,-w+7,y-8,-w+2,y-2,-10,y-5,-10,y-3)
     if(motif==='snow'){
      l(milk,3,-w+3,y-2,-w+10,y-4,-w+11,y,0,y-3,7,y,9,y-4,w-4,y-2)
     }
    }
   }else if(item==='snowman'){
    for(let d of [-1,1]){
     l(base,4,d*11,11,d*28,-1);l(base,3,d*23,2,d*23,-6)
     l('#ad6949',1.5,d*12,10,d*28,-1)
    }
    o(0,13,20,18,base);o(0,13,17.5,15.5,'#a5cddd');o(-2,11,15,14,milk)
    for(let y of [11,19])coin(-2,y,3,plum)
    o(0,-8,16,15,base);o(0,-8,14,13,'#abd3e2');o(-2,-9,12,12,milk)
    for(let x of [-9,3])o(x,-9,1.8,2.3,base)
    o(8,-5,3,2,'#ffb5a5')
    f(base,-3,-9,-16,-4,-3,-2);f('#ff913c',-4,-7,-13,-4,-4,-4)
    for(let x of [-5,-1,3])o(x,-.7-abs(x+1)*.38,1,1,base)
    l(base,9,10,4,13,17,20,20);l(mid,5,10,4,13,17,20,20)
    l(base,9,-13,2,-7,5,6,5,13,2);l(mid,5,-13,2,-7,5,6,5,13,2)
    l(hi,1.5,-13,1,-7,4,4,4)
    o(1,-23,14,8,base);o(1,-22,11.5,7,mid);o(-2,-22,7,5,hi)
    coin(6,-28,5.5,milk)
    b(-17,-20,34,8,base);b(-15,-18,30,4,lo)
    for(let x=-14;x<15;x+=4)b(x,-18,2,4,mid)
   }else if(item==='lighthouse'){
    // A banded masonry tower, balcony and glass lantern room.
    f(base,-25,30,-21,23,-16,22,-10,-11,10,-11,16,22,22,24,26,30)
    f(lo,-14,24,-8,-10,8,-10,14,24)
    f(mid,-14,24,-8,-10,4,-10,6,24)
    f(hi,-13,24,-8,-10,-5,-10,-9,24)
    for(let y of [-7,9]){
     const w=y<0?8.5:11
     f('#c3b4cf',-w,y,w,y,w+1, y+7,-w-1,y+7)
     f(milk,-w,y,5,y,6,y+7,-w-1,y+7)
    }
    b(-4,18,8,8,base);b(-2,19,4,7,'#8c4d45');b(-2,2,5,5,base);b(-1,3,2,2,sun)
    b(-12,-23,24,14,base);b(-9,-21,18,10,sun);b(-6,-21,9,10,milk)
    for(let x of [-6,4])b(x,-21,2,10,base)
    b(-16,-12,32,4,base);b(-14,-11,28,1,milk)
    for(let x of [-16,14])b(x,-16,2,5,base)
    f(base,-16,-21,-10,-28,0,-32,10,-28,16,-21)
    f(mid,-11,-23,0,-29,11,-23);f(hi,-10,-23,0,-29,-3,-23)
    b(-20,26,40,2,'#79607a')
    for(let d of [-1,1])for(let [k,w] of [[base,6],[pool,3]])l(k,w,d*12,27,d*18,25,d*24,28,d*28,26)
   }else if(item==='tower'){
    // Lattice legs are open, so the sky shows through the archway.
    l(base,3,0,-32,0,-23);coin(0,-28,3,sun)
    for(let d of [-1,1]){
     const edge=[0,-25,d*3,-25,d*7,0,d*14,15,d*24,28,d*13,28,d*10,21,d*5,17,0,16]
     l(base,4,...edge);f(lo,...edge)
     l(mid,3,d*1,-24,d*5,0,d*12,16,d*20,27)
     l(hi,1.5,d*1,-21,d*4,0,d*11,16,d*18,27)
     l(base,1.4,d*4,0,0,4,d*7,8,0,12)
     l(base,1.3,d*12,19,d*13,25,d*17,24)
     b(d*19-7,26,14,5,base);b(d*19-5,27,10,2,mid)
    }
    b(-2,-22,4,35,mid)
    for(let [w,y] of [[6,-24],[10,-4],[16,11]]){
     b(-w,y,w*2,6,base);b(-w+2,y+1,w*2-4,3,mid);b(-w+2,y+1,w*2-4,1,hi)
     for(let x=-w+3;x<w-2;x+=4)b(x,y+2,2,2,sun)
    }
   }else if(item==='skate'){
    // Silver runner, stacked heel and laces on an ice skate.
    for(let x of [-17,11]){
     b(x,10,7,16,base);b(x+2,14,3,11,'#9db2ca')
    }
    l(base,7,-25,26,19,26,25,23,28,18)
    l('#a6bfdb',3,-25,26,19,26,25,23,28,18)
    l(milk,1,-22,25,19,25,24,22)
    b(-24,11,19,8,base);b(-21,14,14,3,'#9e6150')
    f(base,-25,-28,0,-28,3,-10,12,-3,25,0,30,5,30,12,25,17,4,17,-7,13,-25,13)
    f(lo,-22,-25,-2,-25,0,-8,11,0,24,3,27,6,27,11,23,14,5,14,-7,10,-22,10)
    f(mid,-22,-25,-5,-25,-3,-7,9,1,24,3,27,6,26,10,5,10,-7,7,-22,7)
    l(hi,2.5,-19,-20,-19,3,-11,4);l(hi,2,11,3,22,5)
    b(-26,-29,28,9,base);b(-24,-27,24,5,milk);b(-24,-23,24,1,'#d2c4d8')
    for(let [x,y] of [[-9,-16],[-8,-10],[-6,-4],[-1,1],[5,5]]){
     coin(x,y,2.5,sun);l(base,3,x,y,x+8,y-3);l(milk,1.5,x,y,x+8,y-3)
    }
   }else if(item==='camera'){
    const instant=motif==='instant'
    b(-23,-24,14,8,base);b(-21,-22,10,6,ruby)
    b(-12,-27,27,13,base);b(-9,-24,21,12,lo);b(-6,-22,14,7,milk)
    b(-31,-19,63,40,base);b(-28,-16,57,34,lo);b(-28,-16,57,30,mid)
    b(-28,-16,56,7,hi);b(-28,10,57,4,base);b(-26,11,53,2,lo)
    for(let x of [-26,-23,-20])b(x,-6,2,14,lo)
    b(14,-14,12,9,base);b(16,-12,8,5,milk);b(16,-12,3,5,sun)
    coin(-1,-1,15,milk);coin(-1,-1,11,'#2e4775')
    o(-3,-4,6,4,'#68cce7');o(0,1,5,5,base);shine(-5,-5)
    if(instant){
     b(-14,15,29,18,base);b(-12,16,25,15,milk);b(-10,16,21,10,'#ffb883')
     o(5,19,2,2,milk);f('#367882',-10,26,-4,19,2,23,7,21,10,26)
    }else b(-23,15,46,2,hi)
   }else if(item==='letter'){
    b(-30,-17,61,39,base);b(-27,-15,55,34,lo)
    f(mid,-27,-13,0,1,27,-13,27,17,-27,17)
    for(let d of [-1,1])l(base,2,d*27,18,0,-1)
    f(base,-29,-13,-22,-19,22,-19,29,-13,0,8)
    f(hi,-25,-14,-22,-17,22,-17,25,-14,0,4)
    l(milk,2,-22,-15,-4,-15)
    for(let a of [-1,1])coin(a*4,3,7,ruby)
    f(base,-10,4,0,-1,10,4,0,15);f(ruby,-8,3,0,0,8,3,0,12);b(-5,1,3,2,milk)
   }else if(item==='ticket'){
    for(let d of [-1,1]){
     f(base,-31,0,-31,d*21,31,d*21,31,d*6,26,d*6,23,0)
     f(mid,-28,0,-28,d*18,28,d*18,28,d*9,24,d*8,20,0)
     b(-26,d>0?12:-15,53,3,hi)
    }
    for(let j=-17;j<=18;j+=6)b(12,j,2,4,base)
    for(let i=0;i<3;i++)b(15,-10+7*i,4,4,milk)
    if(motif==='plane'){
     f(milk,-23,-2,-18,-1,-9,-4,-12,-11,-8,-11,-1,-5,6,-6,9,-3,6,-1,-1,0,-4,10,-8,10,-8,1,-18,3,-23,2)
    }else if(motif==='train'){
     b(-19,-11,21,18,base);b(-16,-9,15,8,milk);b(-10,-9,2,8,base)
     for(let x of [-15,-2]){o(x,3,2,2,sun);l(base,3,x,5,x+(x===-15?-3:3),10)}
    }else{
     f(base,-22,-9,-14,-9,-9,-4,-4,-9,4,-9,4,9,-22,9)
     for(let j=0;j<4;j++){b(-20+6*j,-7,3,2,milk);b(-20+6*j,5,3,2,milk)}
     f(sun,-12,-4,-12,5,-4,0)
    }
   }else if(item==='gift'){
    for(let a of [-1,1]){
     coin(a*11,-19,11,ruby);coin(a*12,-20,6,hi)
     l(base,5,0,-13,a*13,-17);l(ruby,3,0,-13,a*13,-17)
    }
    b(-26,-9,53,38,base);b(-23,-5,47,31,mid);b(-23,-5,47,8,lo);b(-20,4,4,20,hi)
    b(-30,-15,61,14,base);b(-27,-12,55,8,mid);b(-27,-12,54,3,hi)
    b(-6,-15,13,43,base);b(-4,-14,9,40,ruby);b(-3,-13,3,39,'#ff8a8a');coin(0,-17,7,ruby)
    shine(-2,-20);shine(16,11)
   }else if(item==='key'){
    l(base,12,-25,24,5,-6);l(lo,8,-25,24,5,-6);l(hi,4,-26,22,4,-8)
    for(let j of [14,23]){
     l(base,9,-j+3,j+3,-j+9,j+8);l(mid,5,-j+1,j+1,-j+9,j+8)
    }
    for(let [r,k] of [[19,base],[17,lo],[15,mid],[13,hi],[11,mid],[8,base],[6,null]])o(12,-12,r,r,k)
    shine(6,-23)
   }else if(item==='umbrella'){
    l(base,8,0,-27,0,21,-4,26,-11,26,-14,19);l('#ffa647',4,0,-27,0,21,-4,26,-11,26,-14,19)
    const arc=(k,h,w)=>{for(let x=-w;x<=w;x++){
     const y=-23*sqrt(1-(x/w)**2)
     b(x,round(y)+h,1,round(4-y+2*cos(x*PI/10))-2*h,k)
    }}
    arc(base,0,31);arc(mid,2,28)
    for(let d of [-1,1]){
     l(lo,3,0,-21,9*d,-15,13*d,-7,14*d,0)
     l(hi,3,d*17,-14,d*22,-9,d*24,-4)
    }
    shine(-7,-11)
   }else if(item==='scarf'){
    for(let a of [-1,1]){
     const x=a*13,y=a===-1?0:-7
     for(let j=-6;j<=6;j+=5){b(x+j-2,y+17,6,13,base);b(x+j,y+17,2,11,mid)}
     b(x-11,y-13,22,38,base);b(x-8,y-11,16,33,mid)
     for(let j of [6,14])b(x-8,y+j,16,5,hi)
     b(x+3,y-9,5,30,lo)
    }
    o(0,-12,29,16,base);o(0,-12,26,13,mid);o(-2,-16,22,7,base)
    l(hi,3,-21,-14,-15,-7,0,-5,15,-8,21,-14)
    for(let j=-1;j<=1;j++)l(lo,2,j*9,-9,j*9-2,-2)
   }else if(item==='star'){
    if(motif==='moon'){
     coin(-2,0,30,lo);o(-4,-3,25,25,mid);o(-8,-7,18,19,hi)
     for(let j=0;j<50;j++){
      const a=PI*(.34+j*.021),x=12+22*cos(a),y=-11+22*sin(a)
      if((x+2)**2+y*y<28**2)o(x,y,2,2,base)
     }
     o(12,-11,21,21,null)
     for(let [u,v,r] of [[-18,4,4],[-13,13,2],[-23,-7,1]])o(u,v,r,r,lo)
     for(let [u,v] of [[6,-14],[19,-3]]){o(u,v,5,5,mid);shine(u,v)}
     return
    }
    for(let [r,y,k] of [[33,2,base],[28,2,lo],[25,0,mid],[20,-2,hi]]){
     const pts=[]
     for(let j=0;j<10;j++){
      const a=j*PI/5-PI/2,s=r*(j%2?.54:1)
      pts.push(s*cos(a),y+s*sin(a))
     }
     f(k,...pts)
    }
    for(let d of [-1,1]){o(d*7,1,2,3,base);o(10*d,5,3,2,ruby)}
    l(base,2,-3,5,0,7,3,5);shine(-15,-5)
   }else if(item==='heart'){
    for(let [k,r,h] of [[base,17,30],[lo,14,26],[mid,13,20]]){
     for(let a of [-1,1])o(13*a,-9,r,r,k)
     f(k,-13-r,-8,13+r,-8,24,6,0,h,-24,6)
    }
    l(hi,4,-23,-9,-22,-14,-17,-19,-12,-19);shine(-20,-16);o(19,4,3,2,hi)
   }else if(item==='shoes'){
    if(motif==='boots'){
     for(let x of [-15,9]){
      b(x-12,-28,21,53,base);b(x-9,-25,15,47,mid)
      o(x+4,17,15,11,base);o(x+4,16,12,8,mid);b(x-12,22,30,7,base);b(x-10,23,25,3,lo)
      b(x-10,-24,17,7,lo);b(x-8,-14,4,31,hi);shine(x+8,14)
     }
    }else if(motif==='slippers'){
     // A soft open-backed pair, seen from the front.
     for(const x of [-15,15]){
      o(x,17,14,9,base);o(x,16,12,7,'#ffe9c9');o(x,6,14,17,base);o(x,6,11.5,14.5,'#f6d3ab')
      f(base,x-14,4,x-11,-9,x,-13,x+11,-9,x+14,4,x+8,9,x-8,9);f(mid,x-11.5,4,x-9,-7,x,-10.5,x+9,-7,x+11.5,4,x+7,6.5,x-7,6.5)
      l(hi,2,x-7,-5,x-2,-8,x+3,-8);l(milk,2.4,x-9,5,x,7.4,x+9,5)
     }
    }else for(let v of [-23,2]){
     f(base,-29,v,-10,v,3,v+6,21,v+8,30,v+15,30,v+23,-29,v+23)
     f(mid,-26,v+3,-11,v+3,3,v+9,21,v+11,26,v+17,-26,v+17)
     b(-26,v+17,53,4,milk);b(-26,v+4,12,12,lo);b(-24,v+5,3,6,hi)
     for(let j=0;j<3;j++)l(milk,2,6*j-9,v+2*j+4,6*j-12,v+2*j+9)
     l(hi,2,-20,v+12,-12,v+14,8,v+13);b(14,v+12,7,3,milk)
    }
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
    l(base,6,-30,-7,-15,-5,0,-8,15,-5,30,-7);l(mid,2,-22,-5,0,-8,22,-5)
    for(let j of [-17,17]){
     o(j,0,14,14,base);o(j,0,12,12,mid);o(j,0,10,10,lo);o(j,0,9,9,motif==='shades'?'#283162':'#96e6ff')
     l(milk,3,j-6,1,j,-5);l(milk,2,j-4,6,j+4,-2)
    }
   }else if(item==='chocolate'){
    const [deep,body,gleam]=motif==='white'?['#e4ac81','#fff5d4','#ffffff']:motif==='dark'?['#361d31','#562d2c','#9d5742']:['#733230','#a85438','#ed9654']
    b(-23,-30,46,60,base);b(-20,-27,40,53,deep)
    for(let y=-25;y<=0;y+=13)for(let x=-18;x<=8;x+=13){
     b(x,y,11,11,body);b(x,y,10,2,gleam);b(x,y,2,8,gleam)
    }
    f(base,-23,-4,0,3,23,-8,23,30,-23,30)
    f(milk,-20,-1,0,6,20,-4,20,26,-20,26)
    b(-20,7,40,20,lo);b(-20,7,40,16,mid);b(-18,9,31,2,hi)
    l(milk,4,-5,15,0,19,5,14)
   }else if(item==='watch'){
    b(-12,-32,24,64,base);b(-9,-30,18,60,mid);b(-8,-29,3,58,hi)
    b(20,-3,6,9,base);o(0,0,23,23,base);o(0,0,20,20,lo);o(-1,-1,19,19,mid);o(0,0,16,16,milk)
    for(let j=0;j<12;j++)o(13*cos(j*PI/6),13*sin(j*PI/6),1,1,lo)
    l(base,3,-7,-6,0,0,8,-9);o(0,0,2,2,ruby);shine(-14,-13)
   }else if(item==='book'){
    b(-24,-30,49,60,base);b(-21,-27,43,54,lo);b(-18,16,40,9,milk);b(-15,19,36,2,'#dbad89')
    b(-20,-26,41,40,mid);b(-16,-26,3,40,hi);b(-9,-21,25,17,hi);b(-5,-16,16,2,base);b(-3,-11,12,2,lo);b(9,13,6,18,ruby);b(-15,7,34,2,lo);shine(11,5)
    if(motif==='album'){
     b(-10,-21,25,21,milk);b(-8,-19,21,16,'#f89b79');o(8,-14,3,3,sun)
     f('#39577b',-8,-3,-8,-9,-2,-15,3,-10,8,-12,13,-7,13,-3)
    }
    if(motif==='music'){
     b(-11,-21,27,24,hi);l(base,2,-3,-5,-3,-16,10,-18,10,-7)
     for(let x of [-6,7])o(x,x<0?-5:-7,4,3,base)
    }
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
     const star5=(x,y,r)=>{
      const pts=k=>Array.from({length:20},(_,n)=>{const j=n>>1,a=j*PI/5-PI/2,q=(j%2?.46:1)*k;return n%2?y+sin(a)*q:x+cos(a)*q})
      f(base,...pts(r+3));f(sun,...pts(r))
     }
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
     }else if(item==='dumpling'){
      // A folded crescent with a pleated seam, never a bun or a half cookie.
      o(0,20,27,5,'#5d213f55')
      f(base,-32,13,-29,-3,-20,-15,-7,-22,8,-22,21,-15,30,-3,32,13,24,20,-24,20)
      f('#e9b98a',-29,12,-26,-2,-18,-12,-6,-18,7,-18,19,-12,27,-2,29,12,23,17,-23,17)
      f('#ffe9c4',-27,9,-24,-2,-17,-10,-5,-15,7,-15,17,-10,24,-2,26,9,20,12,-20,12)
      f(milk,-22,4,-18,-5,-9,-11,1,-12,-8,-4,-13,5)
      for(let j=-3;j<=3;j++){
       const x=j*7.4,y=-18+j*j*1.7
       o(x,y,6,5,base);o(x,y,4,3.4,'#ffe2b4');l('#d99a68',1.7,x-1,y+2,x+j*.7,y+9)
      }
      for(const u of [-9,9]){o(u,4,2,2.7,base);o(u*1.65,8,3,1.7,'#ff9d92')}
      l(base,1.8,-3,8,0,10,3,8)
     }else if(item==='bun'){
      o(0,21,27,5,'#5d213f55')
      rim(0,4,28,18,'#e6b48b');o(-1,1,27,16,'#fff0d6');o(-7,-5,14,7,milk)
      for(let j=-2;j<=2;j++)l('#dda77f',2.2,0,-15,j*7,-9+abs(j)*1.5,j*9,-3)
      rim(0,-15,4,3,'#ffe2b4',2)
      for(const u of [-9,9]){o(u,6,2,2.7,base);o(u*1.6,10,3,1.7,'#ff9d92')}
      l(base,1.8,-3,10,0,12,3,10)
     }else if(item==='tart'){
      // Flaky fluted shell, glossy custard and the caramelized spots.
      f(base,-31,-5,-27,20,-20,25,20,25,27,20,31,-5)
      f('#d9833f',-28,-3,-24,18,-18,22,18,22,24,18,28,-3)
      for(let j=-3;j<=3;j++){f('#f6bc6a',j*7.6-2.6,0,j*7.6+2.6,0,j*6.3+2,21,j*6.3-2,21);l('#a9502f',1.2,j*7.6+3.6,1,j*6.3+3,20)}
      rim(0,-6,30,13,'#efa552');o(0,-7,26,10,'#b9612f');o(0,-7,24.5,9,'#ffc93f');o(-4,-10,15,4.4,'#ffe681')
      for(const [u,v,r] of [[9,-5,4.2],[-11,-4,3.2],[1,-2,2.6],[16,-9,2.4]]){o(u,v,r,r*.62,'#a8522b');o(u-.6,v-.4,r*.5,r*.28,'#7b3527')}
      l(milk,1.8,-17,-10,-12,-12,-6,-13)
     }else if(item==='egg'){
      f(base,0,-27,14,-20,23,0,21,16,10,26,-10,26,-21,16,-23,0,-14,-20)
      f('#eec4a0',0,-24,12,-18,20,0,18,14,9,23,-9,23,-18,14,-20,0,-12,-18)
      f('#fff1dd',0,-23,10,-17,16,0,13,12,3,19,-9,18,-17,10,-18,-1,-11,-17)
      o(-8,-8,4,7,milk)
     }else if(item==='sushi'){
      rim(0,12,28,12,milk);for(let j=-3;j<=3;j++){o(j*7.5,13+(j%2)*3,4,3,'#fff');l('#e2d3c6',1,j*7.5-2,17,j*7.5+2,18)}
      f(base,-31,4,-27,-12,-10,-19,14,-18,29,-9,32,4,18,10,-20,10)
      f(mid,-28,3,-24,-10,-9,-16,13,-15,26,-7,29,3,17,7,-19,7)
      f(hi,-22,-9,-9,-14,12,-13,22,-8,8,-9,-10,-8)
      for(const u of [-14,-2,10,20])l(milk,2,u-4,-12,u+3,5)
      b(-7,-19,14,42,base);b(-5,-18,10,40,'#2e6654')
     }else if(item==='fish'){
      f(base,16,0,33,-15,30,0,33,15);f(mid,19,0,29,-10,27,0,29,10)
      f(base,-31,1,-22,-12,-6,-18,10,-13,21,0,10,14,-6,19,-22,13);f(lo,-28,1,-21,-10,-6,-15,9,-11,18,0,9,12,-6,16,-21,11)
      f(mid,-27,0,-20,-9,-6,-14,9,-10,16,0,6,6,-10,8,-22,6)
      for(const u of [-3,5])for(const v of [-5,3])l(hi,2,u,v,u+4,v+3,u,v+6)
      o(-17,-3,4.4,4.6,milk);o(-18,-3,2.4,3,base);l(base,1.6,-28,5,-23,7)
     }else if(item==='hat'){
      rim(0,-24,7,7,milk);o(-2,-26,3,3,'#fff')
      f(base,-25,10,-22,-9,-12,-20,12,-20,22,-9,25,10);f(mid,-22,9,-19,-8,-11,-17,11,-17,19,-8,22,9)
      f(hi,-18,4,-15,-8,-8,-14,-3,-14,-8,-6,-10,5)
      for(let j=-2;j<=2;j++)l(lo,2,j*8,-13+abs(j)*3,j*9,6)
      badge(-26,8,52,13,lo);for(let j=-5;j<=5;j++)b(j*4.6-1.2,10,2.4,9,mid)
     }else if(item==='mitten'){
      f(base,-17,18,-18,-12,-9,-25,7,-25,15,-13,15,-4,24,-9,30,-1,25,9,15,14,15,19)
      f(mid,-14,17,-15,-11,-7,-21,6,-21,12,-12,12,2,23,-5,26,0,22,6,12,11,12,17)
      f(hi,-11,8,-11,-10,-5,-17,1,-17,-4,-8,-5,8);o(0,-3,5,5,milk);o(0,-3,3,3,lo)
      badge(-18,15,34,12,milk);for(let j=-3;j<=3;j++)b(j*4.8-2,17,1.6,8,'#e8c9b0')
     }else if(item==='candle'){
      o(0,25,25,6,base);o(0,24,22,4,sun);badge(-10,-8,20,31,milk);b(4,-8,6,31,mid);b(-8,-6,4,22,'#fff')
      f(milk,-10,-8,-10,2,-7,5,-4,-2,0,6,4,-3,10,0,10,-8);l(base,2.4,0,-8,0,-15)
      f('#ff8a3c',0,-33,8,-21,5,-13,-5,-13,-8,-21);f(sun,0,-28,5,-20,3,-14,-3,-14,-5,-20);o(0,-17,2,3,milk)
     }else if(item==='moon'){
      // Color dropped from a palette can stay pale. The crescent is the sign.
      const c1=color==='white'||color==='yellow'?'#ffe08a':mid
      f(base,6,-29,-10,-26,-24,-12,-27,4,-20,20,-5,29,12,27,25,15,12,17,0,11,-5,0,-3,-13)
      f(c1,1,-25,-10,-22,-21,-10,-24,4,-17,18,-4,25,10,24,17,20,6,19,-5,12,-9,0,-7,-14)
      l(milk,3,-17,-7,-20,4,-16,13);o(-9,16,2.6,2.2,'#e9a955');o(-15,3,1.8,1.6,'#e9a955')
      star5(17,-13,9);star5(23,3,5)
     }else if(item==='map'){
      f(base,-31,-19,-11,-25,10,-18,31,-24,31,19,10,26,-11,19,-31,25)
      f('#ffe9b9',-28,-16,-11,-21,-11,15,-28,21);f('#ffd894',-11,-21,10,-15,10,22,-11,15);f('#ffe9b9',10,-15,28,-20,28,16,10,22)
      l('#e07a5c',2.6,-23,11,-17,4,-8,6,-1,-3,8,2,17,-7)
      l('#d43a4f',3.4,14,-13,22,-5);l('#d43a4f',3.4,22,-13,14,-5)
      o(-23,11,3.4,3.4,'#2f8f7b')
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
  },angle)
  if(live)at(x,y,s/64,()=>accent(time),angle)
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
 const composed=composeScene(g,m),viewGame=composed?.kit?remaster(composed,{...composed.kit,memory:m?.body}):composed
 if(!viewGame?.framedScene)return viewGame
 const {cameo,framedScene}=viewGame
 return {...viewGame,cameo(t,finish=false){
  if(finish&&cine==='memory'&&view!==normalBounds)return framedScene(instant?0:t,cameo)
  return cameo(t,finish)
 }}
}
// A stage painted for one memory: the place where it happened, with nobody
// in it. While a game that owns one is drawing, stage() shows the painting in
// place of a library backdrop, and the game leaves its own floor, crowd and
// garlands off. The picture travels with the memory as a data URL.
let stageArt=null
const stagePlates=new Map()
function stagePlate(url){
 if(typeof url!=='string'||!/^data:image\/(?:jpeg|png|webp);base64,/.test(url)||typeof Image==='undefined')return null
 let im=stagePlates.get(url)
 if(!im){
  if(stagePlates.size>7)stagePlates.delete(stagePlates.keys().next().value)
  im=new Image();im.decoding='async';im.src=url;stagePlates.set(url,im)
 }
 return im
}
function paintStage(im,t){
 if(!im.complete||!im.naturalWidth)return false
 const {x,y,w,h}=view,s=max(w/im.naturalWidth,h/im.naturalHeight)*1.02,W=im.naturalWidth*s,H=im.naturalHeight*s
 c.save();c.imageSmoothingEnabled=true
 c.drawImage(im,x-(W-w)*(.5+(instant?0:.4*sin(t*.12))),y-(H-h)*.5,W,H)
 c.restore()
 return true
}
// Pictures painted for one memory: its own things, and the small things that
// belong around them. Each is a little PNG with a clear background. A picture
// that has not loaded yet lets the library drawing stand in.
const castPlates=new Map()
function castPlate(url){
 if(typeof url!=='string'||!url.startsWith('data:image/png;base64,')||url.length>24000||typeof Image==='undefined')return null
 let im=castPlates.get(url)
 if(!im){
  if(castPlates.size>90)castPlates.delete(castPlates.keys().next().value)
  im=new Image();im.decoding='async';im.src=url;castPlates.set(url,im)
  // A short name for this picture, made from the picture and nothing else,
  // so it can stand wherever the memory's stamp is shown.
  let h=2166136261
  for(let j=0;j<url.length;j++)h=Math.imul(h^url.charCodeAt(j),16777619)
  im.ink='!cast.'+(h>>>0).toString(36)+url.length.toString(36)
 }
 return im
}
function castProp(im,spare=null){
 return function(x,y,size,angle=0,time,flip=false){
  if(!im.complete||!im.naturalWidth){spare?.(x,y,size,angle,time);return}
  const w=im.naturalWidth,h=im.naturalHeight,s=size*1.14/max(w,h)
  c.save();c.translate(round(x),round(y));if(angle)c.rotate(angle);if(flip)c.scale(-1,1)
  c.imageSmoothingEnabled=false;c.drawImage(im,-w*s/2,-h*s/2,w*s,h*s);c.restore()
 }
}
// What was painted belongs to the words it was painted for.
// A painted piece of furniture is drawn into a box: as large as fits, standing
// on the bottom edge by default. It answers false until its picture is ready,
// and the game draws its own shape that frame.
function castBox(im,serving=false){
 // A picture is kept square with its object in the middle. Only the object
 // itself is fitted into the box, so a long board or a wide plate fills it.
 let part=null
 const trimmed=()=>{
  if(part)return part
  const iw=im.naturalWidth,ih=im.naturalHeight
  part=[0,0,iw,ih]
  try{
   const page=document.createElement('canvas');page.width=iw;page.height=ih
   const ink=page.getContext('2d',{willReadFrequently:true});ink.drawImage(im,0,0)
   const px=ink.getImageData(0,0,iw,ih).data
   let x0=iw,y0=ih,x1=-1,y1=-1
   for(let y=0;y<ih;y++)for(let x=0;x<iw;x++)if(px[(y*iw+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
   if(x1>=x0&&y1>=y0)part=[x0,y0,x1-x0+1,y1-y0+1]
  }catch{}
  return part
 }
 return function(x,y,w,h,foot=true,flip=false){
  if(!im.complete||!im.naturalWidth)return false
  const [sx,sy,sw,sh]=trimmed(),turn=serving&&sh>sw
  const s=turn?min(w/sh,h/sw):min(w/sw,h/sh),dw=sw*s,dh=sh*s
  c.save();c.imageSmoothingEnabled=false;c.translate(round(x),round(foot?y+h/2-dh/2:y));if(flip)c.scale(-1,1)
  if(turn)c.rotate(-Math.PI/2)
  c.drawImage(im,sx,sy,sw,sh,-dw/2,-dh/2,dw,dh);c.restore()
  return true
 }
}
function castOf(m){
 const cast=m?.cast
 if(!cast||cast.of!==String(m.body??'').trim()||!Array.isArray(cast.parts))return null
 const parts=cast.parts.slice(0,15).map(part=>({role:part?.role,name:String(part?.name??'').slice(0,32),motion:part?.motion,im:castPlate(part?.art)})).filter(part=>part.im)
 return parts.length||cast.air?{parts,air:typeof cast.air==='string'?cast.air:'',way:typeof cast.way==='string'?cast.way:''}:null
}
function composeScene(g,m){
 const p=m?.plan,i=directScene(p)
 if(!g||i==null||p.id!=null&&p.id!==g.id)return g
 const {item,actor,mode}=p
 const claw=mode==='claw',guard=mode==='guard',basket=mode==='catch',aim=mode==='aim',train=claw&&p.scene==='station'
 const name=trimLabel(String(p.name||item),18),place=trimLabel(String(p.place||m.place||g.title),22)
 // Replayed gifts keep the actor chosen in the saved plan. Extra scene
 // details only apply when both the item and the actor agree with the text.
 const incident=guard&&p.edition===2&&petTheft(m.body,p.item)
 const theft=incident&&incident.actor===actor?incident:null
 if(theft?.sleeping){
  const shade=sceneCoat(theft.sleeping,m.body,'')
  theft.sleepCoat={grey:'gray',tux:'blackwhite'}[shade]||shade
 }
 const petName=guard&&p.illustration?.culprit?p.illustration.culprit.name:guard&&actor!=='hand'?scenePet(actor,m.body):''
 const find=mode==='find',repair=mode==='repair',share=mode==='share'
 const motif=sceneMotif(p,m.body,mode==='catalog'?g.look:null)
 const grid=item==='memento'?p.illustration?.icon?.rows:null
 // The compact palette index is safe to carry in a charm token. Keep only
 // the pixels in the drawing cache, never the phrase or the surrounding story.
 const garnish=mode==='kitchen'?plateFinish(p.kitchen):''
 const sceneInk=grid?'!pixel.'+grid.join(''):'!'+item+'.'+p.color+(motif?'.'+motif:'')+garnish
 let stamp=sceneStamps.get(sceneInk)
 if(!stamp){
  stamp=makeSceneInk(grid?'gift':item,p.color,motif)
  if(grid&&stamp)stamp.prop=drawMemento(grid)
  if(garnish&&stamp)stamp.prop=sugarStamp(stamp.prop,item,p.color,garnish)
  if(!stamp)return g
  sceneStamps.set(sceneInk,stamp)
 }
 const {animal,symbol}=stamp
 // The memory's own object, painted for it, plays in place of the library one.
 const painted=castOf(m),lead=p.chosenArt==='local'?null:painted?.parts.find(part=>part.role==='main')
 const prop=lead?castProp(lead.im,stamp.prop):stamp.prop
 // The painted object is the memory's stamp too: on its card, on the lantern
 // above the letter and in the list of memories. Two more painted things
 // can be chosen as stamps beside it.
 const stampInk=lead?lead.im.ink:sceneInk
 if(lead&&!sceneStamps.has(stampInk))sceneStamps.set(stampInk,{prop})
 const base='#381b39',milk='#fff6dc',sun='#ffd064',ruby='#e74e65',pool='#43cfc7',plum='#713556'
 const N=cap(round(+p.count||3),1,5),need=claw||find||share?1:repair?N>=4?6:4:N
 const thief=['cat','dog'].includes(actor)?actor:'hand'
 const petTint=thief==='hand'?'brown':theft?.tint||sceneCoat(thief,m.body||'',thief==='cat'?'orange':'brown')
 const [,furColor,furShadow]=sceneFur(petTint)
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
  draw:makeSceneInk(detail.item,detail.color,sceneMotif(detail))?.prop}))
 // Derive layouts from the same short labels on every play, including offline.
 const arrangement=Array.from(name+' '+place).reduce((n,v)=>(31*n+v.codePointAt(0))%65521,0)
 const accents=bits.filter(k=>k.draw&&k.item!==item)
 const pixels=grid?'':sceneStencil(paperArt?.icon?.rows)
 function littleSprite(x,y,s,t){
  if(!pixels)return
  // Reconstruct at four times the design grid, then light at three times that
  // density. Cache only the fixed palette indices, not the quoted memory.
  const key='scene/extra/'+pixels
  sceneStamp(key,x,y,s/4,56,56,28,28,(box)=>{
   const tile=fineGrid(pixels.match(/.{12}/g),key)
   for(let j=-1;j<=48;j++)for(let i=-1;i<=48;i++){
    const k=parseInt(tile[j]?.[i],16)
    if(k)box(i-24,j-24,1,1,colors16[k])
    else if([tile[j-1]?.[i],tile[j+1]?.[i],tile[j]?.[i-1],tile[j]?.[i+1]].some(v=>v&&v!=='.'))
     box(i-24,j-24,1,1,'#381b39')
   }
  },instant?0:.075*sin(t*2))
 }
 function worldInk(t,full=false){
  if(!paperArt)return
  if(instant)t=0
  t=floor(t*15)/15
  const {sky,light}=paperArt
  c.save()
  // Keep the action legible and preserve highlights on evening paintings.
  const night=[0,1,3,7,10,11,15,16,19,22,23,27,32,38,41,45,49,50,55,62,63].includes(i)
  const inside=[7,8,12,15,20,21,42,49,51,55,56,57,58,60,61,63,64].includes(i)
  const glass=sceneSets[i]?.window
  const wash={dawn:['#ef995141','#ffb6700b'],noon:['#ffe3791a','#fff2d205'],
   night:night?null:['#17164e88','#16155739'],dusk:['#a3335945','#ffb5560b']}[light]
  if(wash)rect(0,0,600,360,grad(0,360,...wash))
  c.save()
  if(inside&&glass){
   const [x,y,r,b]=glass
   c.beginPath();c.rect(x,y,r-x,b-y);c.clip()
  }
  if(!inside||glass){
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
  if(sky==='stars'||light==='night'&&!night&&sky==='clear'){
   for(let j=0;j<29;j++)star((j*171+46)%592+4,(j*13+38)%162+5,2.5+1.5*sin(t*2+j),'#fff0b5db')
  }
  // Fog: a pale wash, then slow banks of it that thin out toward the ground.
  if(sky==='fog'){
   rect(0,0,600,360,grad(0,360,'#eee9f296','#f3eef43d'))
   for(let j=0;j<14;j++){
    const w=170+(j%4)*74,h=14+(j%3)*8,x=((j*197+t*(5+(j%4)*2.4))%(600+w))-w,y=62+(j*37)%222
    rect(x,y,w,h,j%2?'#fdfaff3d':'#fdfaff52',h/2)
   }
  }
  }
  c.restore()
  if(guard){c.restore();return}
  // Additional mementos sit on a ledge. Only the items that belong to the
  // action float, so a decoration cannot be mistaken for the next target.
  for(let n=0;n<min(bits.length,full?6:2);n++){
   const part=bits[n],side=n%2?1:-1,a=t*2+n*1.37
   const size=full?47:31
   const x=300+side*(full?258:270),y=(full?103:140)+floor(n/2)*81
   const float=part.motion==='glide'||part.motion==='twinkle'
   if(!float){
    oval(x,y+size*.53,size*.56,5,'#351c4470')
    rect(x-size*.68,y+size*.39,size*1.36,9,base,4)
    rect(x-size*.65,y+size*.4,size*1.3,4,'#f6b877',2)
   }
   const xp=x+(part.motion==='glide'?10*sin(a*.62):0)
   const yp=y+(float?3*sin(a):part.motion==='bounce'?-8*abs(sin(a)):0)
   if(float)glow(xp,yp,size*.7,'#ffd271')
   part.draw?.(xp,yp,size,float?sin(a)*.1:0,t)
   if(part.motion==='twinkle')star(xp+16,yp-14,4+sin(3*a)*2,'#ffea92')
  }
  if(pixels.length&&!full){
   dot(569,211,24,base);dot(569,211,21,'#fff0c7')
   littleSprite(569,211,2.9,t)
  }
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
const lastArt=lastBeat&&makeSceneInk(lastBeat.item,lastBeat.color,sceneMotif(lastBeat,m.body))?.prop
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
  glow(x,y,s*.86,'#ffcf60');art(x,y,s,a,t)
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
   const fur=furColor
   const wag=sin(t*(actor==='dog'?12:6))
   const tip=rx+105+7*wag,top=196+10*wag
   for(const [color,w] of [[base,24],[fur,16]]){
    line(rx+31,236,rx+88,228,color,w);line(rx+88,228,tip,top,color,w)
   }
   line(tip,top,mix(tip,rx+88,.32),mix(top,228,.32),milk,16)
   oval(rx,240,53,49,base);oval(rx,239,48,44,fur);oval(rx,246,36,35,milk)
   at(rx,ry,179/64,()=>{
    animal(0,0,64,actor,petTint,0,finish&&t>1.12||abs(t%3.1-.62)<.07)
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
     c.beginPath();c.rect(0,-95,100*k,190);c.clip();art(0,0,155,0,t)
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
     for(const [ink,w] of [[base,41],[furColor,33]])line(rx+k*39,227,x,y,ink,w)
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
  art(300,174,88,0,t)
  c.save();c.beginPath();c.arc(X,Y,r,0,2*PI);c.clip()
  dot(X,Y,r,grad(Y-r,Y+r,'#51365e','#825594','#ffb171'))
  stardust(X,Y,t,19,77,79);art(300+(300-X)*.44,174+(174-Y)*.44,143,0,t)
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
 function trackCards(){
  // The object about to be tracked is on the face of the leading card.
  const spread=move(0,.62),lift=jump(.38,1.18),display=finish?1:move(.18,.97)
  for(const side of sides){
   at(300+side*73*spread,219-27*spread,.9,()=>{
    rect(-54,-83,108,166,base,12);rect(-50,-79,100,158,milk,9)
    rect(-45,-74,90,148,plum,7);rect(-38,-66,76,132,'#973858',4)
    for(let dx of sides)for(let dy of sides)dot(dx*31,dy*60,3,sun)
    star(0,0,27,sun);star(0,0,16,ivory)
   },side*.28*spread)
  }
  oval(300,304,67,10,shade)
  const y=206-45*display-13*lift
  at(300,y,1+.08*lift,()=>{
   rect(-64,-96,128,192,base,15);rect(-60,-92,120,184,'#fff8dc',13)
   rect(-55,-87,110,174,'#aa4158',10);rect(-52,-84,104,168,'#ffe3ae',8)
   for(let d of sides)for(let e of sides)star(d*39,e*69,6,ruby)
   art(0,0,105,.03*breath,t)
  },.09*(1-display))
  for(let d of sides)flash(300+d*61,y-59*d,.91+.26*sin(t*4+d))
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
// Catalog games retain their own rules, scores, remedies and controls.
// Use the actual activity and its selected art to stage both story cuts.
// A tennis court, a night train and a shared meal shouldn't all open a box.
function illustratedBeat(t,finish){
 const pose=p.illustration?.pose
 const film=g.look?.kind==='cinema'||i===55&&[63,105].includes(g.id)
 const action=film?'film':g.id===80?'make':pose&&pose!=='auto'?pose:
   g.id>=78&&g.id<=83||g.id>=136&&g.id<=142?'make':
   g.id<17||g.id>=107&&g.id<=125?'rally':
   [62,77,89].includes(g.id)?'portrait':
   [103,105].includes(g.id)?'near':
   g.id>=68&&g.id<=76||g.id>=126&&g.id<=135||[84,145].includes(g.id)?'toast':
   g.id>=17&&g.id<=33||g.id>=146&&g.id<=165?'travel':
   [104,149,201].includes(g.id)?'wave':'discover'
 const tt=instant?2.5:floor(max(0,t)*24)/24
 const progress=(a,b)=>smooth((tt-a)/(b-a)),hop=(a,b)=>sin(PI*progress(a,b))
 const enter=progress(0,.67),lift=progress(.38,1.34),pop=hop(.67,1.5)
 const breathe=instant?0:sin(tt*3)
 const sides=[-1,1]
 const actual=(x,y,s,a=0)=>{
  if(s<=0)return
  const look=g.look
  if(look&&(!['cup','ticket','icecream','boba','cake','flower','pizza','cookie','fries','strawberry','chocolate','umbrella','cat','dog','ball'].includes(item)||look.kind==='paper')&&['paper','music','court','bat','diner','fruit','animal','drink','bowl','bake','boba','flower','canopy','sky','bus','sea','fish','slice','playball','cake','book','booth','fob','fire','prize','frost','grove','capsule','midway','reef'].includes(look.kind)&&studioPaint(c,look,x,y,s,a))return
  prop(x,y,s,a,tt)
 }
 const sparkle=(x,y,z=1)=>{
  if(!(z>0))return
  star(x,y,8*z,'#ffb94b');star(x,y,5*z,milk)
 }
 function actor(d,x,y,size,expression='idle',turn=0,walk=0){
  oval(x,y+1,14*size,2.6*size,'#2b123874')
  at(x,y,size,()=>{
   if(expression==='greet'||expression==='close'){
    const settle=expression==='close'
    castSprites.fly(0,0,1,'home',-d,d>0,{stride:walk,hello:settle?0:.56+.3*sin(tt*6),touch:settle?1:0,rest:settle?1:0})
   }else pilot(0,0,1,expression,-d,d>0)
  },turn)
 }
 function linen(y,col){
  rect(0,y,600,360-y,base)
  rect(0,y+4,600,356-y,grad(y,360,col,'#ae5056'))
  for(let j=-1;j<25;j++)rect(26*j,y+4,12,356-y,'#fff3cf31')
  for(let j=0;j<6;j++)rect(0,y+9+j*22,600,10,'#fff4bf30')
  rect(0,y+4,600,3,'#ffe9ac')
  for(let j=0;j<24;j++)rect(j*26,y+10,7,2,'#fffbdf77')
 }
 function seats(){
  for(let j=-3;j<=3;j++){
   const x=300+112*j,y=236+abs(j)*10
   rect(x-58,y-27,116,112,base,20);rect(x-54,y-24,108,105,'#bb3151',19)
   rect(x-48,y-17,96,93,'#81204b',16);rect(x-33,y-22,66,3,'#f6876d',3)
   for(let h of sides){dot(x+h*27,y+2,3,base);dot(x+h*27-1,y+1,1.4,'#ffbb79')}
  }
 }
 if(action==='film'||action==='near'){
  const cinema=action==='film',source=m.body||''
  const snuggle=!/\b(?:dog|cat|puppy|kitten|pet|toy|teddy|never|didn.t|don.t|not|without)\b|小狗|小猫|猫咪|玩偶|没有|并未|没能|不曾/i.test(source)&&
   (pose==='near'||paperArt?.echo?.act==='lean'||/\b(?:cuddl|snuggl|lean(?:t|ed|ing)? (?:on|against) |hugg|huddled|held hands)|依偎|抱在一起|靠在|相拥/i.test(source))
  if(cinema)seats()
  else if(i===15||i===63||i===64){
   rect(82,205,436,137,base,44);rect(89,210,422,127,'#cd5360',38);rect(98,216,404,107,'#9e3151',30)
   for(let n=0;n<9;n++){dot(123+n*44,244,5,plum);dot(122+n*44,242,3,'#ff997c')}
  }
  const close=snuggle?(finish?1:progress(.32,1.69)):0
  for(let side of sides){
   const x=300+side*(115-29*enter-21*close)
   actor(side,x,310+side*4*close,2.65,close>.6?'close':enter<1?'idle':'greet',side*(-.035-.098*close))
  }
  if(cinema){
   for(let side of sides){
    const x=300+side*211
    rect(x-30,284,60,68,base,11);rect(x-26,289,52,51,'#d44355',9);rect(x-21,291,42,6,'#ff9b7e',4)
    oval(x,296,14,6,base)
   }
   for(let j=-3;j<=3;j++){
    const x=300+119*j
    rect(x-60,302+abs(j)*2,120,80,base,20)
    rect(x-56,306+abs(j)*2,112,73,'#73204a',19)
    rect(x-43,311+abs(j)*2,86,3,'#f15a72',3)
   }
  }
  if(action==='near'&&i!==55&&item==='umbrella'){
   actual(300,119+6*breathe,257,.04*breathe)
  }else if(snuggle||finish){
   const u=finish?1:lift
   if(u>0){
    const y=77+7*breathe
    glow(300,y,43*u,'#ffb83c')
    if(snuggle){heart(300,y,6.4*u,base);heart(300,y,5.6*u,ruby)}
    else actual(300,y,72*u,.045*breathe)
    for(let d of sides)sparkle(300+d*36,y+6*d,u)
   }
  }else if(cinema){
   for(let side of sides)actual(300+side*41,78+4*sin(tt*2+side),78,.17*side)
  }
 }else if(action==='rally'){
  if(g.id===0&&item==='ball'){
   for(const d of sides)actor(d,300+190*d,319,2.6,d<0?'setshot':'cheer')
   swish()
  }else{
   const flight=instant?.5:cap((tt-.42)/1.22),back=finish?1-flight:flight
   for(let side of sides){
    const receiving=(side>0)!==finish
    const jump=receiving?hop(1.25,1.91):hop(.28,.99)
    actor(side,300+side*(191+32*(1-enter)),304-24*jump,2.81,receiving&&flight<.69?'idle':finish&&flight>.83?'cheer':'throw',side*.05*jump)
   }
   const x=mix(161,439,back),y=218-133*sin(PI*back)
   for(let j=1;j<8;j++){
    const v=cap(flight-j*.033)
    if(v>0)sparkle(mix(161,439,finish?1-v:v),218-133*sin(PI*v),.6-j*.07)
   }
   actual(x,y,100+17*pop,flight*2*PI)
  }
 }else if(action==='toast'||action==='make'){
  for(let side of sides)actor(side,300+side*(155+25*(1-enter)),301,3.25,finish&&lift>.5?'cheer':'fence',-.035*side)
  linen(245,action==='toast'?'#f9b673':'#d6926d')
  const z=121+25*pop,plateY=295
  if(action==='make'){
   rect(130,256,340,86,base,9);rect(134,259,332,79,'#185960',7)
   for(let j=0;j<19;j++)rect(138+18*j,262,1,72,'#ffeeb533')
   for(let j=0;j<5;j++)rect(138,262+18*j,324,1,'#ffeeb533')
   // A pencil and curls of card on the cutting mat.
   at(407,311,.96,()=>{
    rect(-48,-4,86,11,base,3);rect(-46,-2,81,7,sun);rect(-46,2,81,3,'#e48254')
    rect(-45,-2,13,7,ruby);rect(-32,-2,5,7,milk)
    poly(base,36,-4,50,1,36,7);poly(milk,36,-2,45,1,36,5)
   },-.27)
   for(let j=0;j<3;j++){
    const x=166+j*26,y=296+j*8
    poly(base,x-16,y+6,x+7,y-19,x+15,y+4)
    poly(j%2?milk:'#ff8f9b',x-12,y+4,x+6,y-16,x+12,y+2)
   }
  }else if(!['cup','boba'].includes(item)){
  oval(300,plateY+6,117,24,'#6224457a');oval(300,plateY,110,23,base)
  oval(300,plateY-2,106,20,milk);oval(300,plateY-3,96,16,plum);oval(300,plateY-3,91,14,'#ffefd4')
  }
  if(action==='toast'&&['cup','boba'].includes(item)){
   for(let side of sides){
    const x=300+side*(110-69*lift+12*progress(1.42,1.96)),y=241-83*lift-4*side+17*progress(1.42,1.96)
    oval(300+side*108,289,48,8,'#71385674');oval(300+side*108,286,42,7,milk)
    actual(x,y,118,-side*(.04+.15*lift))
   }
   if(lift>.86)for(let j=-2;j<=2;j++)sparkle(300+j*17,95+5*j*j,lift*.8)
  }else if(g.id===80&&g.look?.kind==='paper'){
   // Show the paper stock before the two matching halves close.
   const feed=finish?1:progress(.32,1.63)
   if(!finish&&feed<1){
    c.save();c.globalAlpha*=1-feed;prop(300,176-26*feed,155,-.18,tt);c.restore()
   }
   const fold=feed
   for(let side of sides){
    const x=300+side*(1-fold)*71
    c.save();c.globalAlpha*=fold;c.beginPath();c.rect(side<0?x-113:x,72,113,227);c.clip()
    actual(x,188-11*pop,211,-side*.42*(1-fold));c.restore()
   }
   sparkle(300,93,fold);sparkle(386,173,fold*.8)
  }else{
   const y=action==='toast'?235-22*lift-17*pop:230-65*lift-13*pop
   glow(300,y,99,'#ffc14a');actual(300,y,z+35*lift,.05*breathe)
   for(let side of sides)sparkle(300+side*87,y+side*19,.75+.23*breathe)
  }
 }else if(action==='portrait'){
  const ready=progress(.1,.8)
  for(let side of sides)actor(side,300+side*(88+53*(1-ready)),276-9*pop,2.95,finish||ready>.86?'cheer':'idle',-side*.066)
  for(let side of sides)for(let h of sides){
   const x=300+side*212,y=164+129*h
   for(let [k,w] of [[base,11],[milk,6]]){line(x,y,x-37*side,y,k,w);line(x,y,x,y-32*h,k,w)}
  }
  actual(300,270+4*breathe,101)
  if(!instant&&tt>.84&&tt<1.17){c.save();c.globalAlpha*=hop(.84,1.17)*.42;rect(79,30,442,269,'#fff1c0',8);c.restore()}
 }else if(action==='travel'||action==='wave'){
  const x=199-125*enter
  for(let side of sides){
   const run=action==='travel'&&enter<1
   actor(side,300+side*(x+35-28*lift),311+(run?4*sin(15*tt):0),2.91,run?'run':finish?'cheer':'greet')
  }
  const v=finish?1:lift,y=110+7*breathe
  for(let j=0;j<19;j++){
   const q=j/18,u=139+322*q,Y=y+56-72*sin(q*PI)
   if(q<=v)dot(u,Y,3.2,j%2?milk:sun)
  }
  actual(139+322*v,y+56-72*sin(v*PI),89,.14*breathe)
 }else{
  for(let d of sides)actor(d,300+d*(161+38*(1-enter)),305,2.84,finish?'cheer':'greet',d*-.042)
  const u=progress(0,.83),y=198-50*u-17*pop+5*breathe
  oval(300,295,73+13*breathe,10,shade)
  glow(300,y,101,'#ffdb66');actual(300,y,101+u*51,.043*breathe)
  for(let n=0;n<7;n++){
   const a=n*PI*2/7+tt*.29
   sparkle(300+100*cos(a),y+85*sin(a),.76+.32*sin(tt*3+n))
  }
 }
 if(finish&&!instant){
  for(let n=0;n<28;n++){
   const z=cap((tt-.2-rnd(n,7)*.45)/2)
   if(z===0||z===1)continue
   const x=300+(n%2?1:-1)*(83+rnd(n,6)*192)*z
   const y=201+183*z-255*sin(z*PI)*(rnd(n,23)*.6+.6)
   if(y>5&&y<350)at(x,y,sin(z*PI),()=>rect(-2,-5,5,9,[pool,ruby,sun,milk][n%4]),n+z*12)
  }
 }
}
 if(mode==='catalog'){c.save();illustratedBeat(t,finish);c.restore();return}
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
 else if(beat?.gesture==='collect'&&p.illustration?.pose)trackCards()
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

 // The readable memory card is full-bleed. Preserve its panoramic scenery,
 // then compose the 5:3 keepsake in the free space between the two panels.
 function framedScene(t,render){
  const outside=view,{x,y,w,h}=view
  const room=stageRoom(),unit=w/(cv.clientWidth||w)
  const top=room?y+room.top*unit:y+h*.115
  const bottom=room&&!inset?y+room.bottom*unit:y+h*.968
  const height=max(50,bottom-top)
  const scale=min(w*(inset?.454:.904)/630,height/418,1.45)
  const X=inset?x+w*.261:x+w*.5,Y=top+height*.5
  // Behind the framed picture: the painted place, when there is one.
  if(!(kit.stage&&paintStage(kit.stage,t)))backdrop(i,t,.5,1)
  rect(x,y,w,h,grad(y,y+h,'#311836a6','#44244973','#301434b2'))
  for(let n=1;n<14;n++){
   const u=(rnd(n,1)+.072*t)%1
   const a=x+w*rnd(n,4)+6*sin(1.9*t+n),b=y+h*(1-u)
   c.save();c.globalAlpha*=.78*sin(PI*u)
   if(n%3===0)lamp(a,b,.14+.16*rnd(n,3),true)
   else pin(a,b,1.7+rnd(n,12)*3,'#ffeda9')
   c.restore()
  }
  if(bottom<top+42)return
  c.save()
  try{
   c.translate(X,Y);c.scale(scale,scale);c.translate(-300,-180)
   rect(-16,-15,632,401,'#200d30ac',22)
   rect(-15,-20,630,398,base,20)
   rect(-11,-16,622,390,'#f8b775',16)
   rect(-11,-16,622,386,milk,16)
   rect(-3,-4,606,367,plum,9)
   c.save()
   try{
    c.beginPath()
    if(c.roundRect)c.roundRect(0,0,600,360,7)
    else c.rect(0,0,600,360)
    c.clip()
    view=normalBounds
    render(t,true)
   }finally{view=outside;c.restore()}
   for(const side of [-1,1]){
    const a=300+side*283,b=-10
    at(a,b,1,()=>{
     for(const [k,r] of [[base,18],['#d54b56',15],['#ffde80',11]])star(0,0,r,k)
     star(-2,-3,5,milk)
    },.28*side)
   }
  }finally{c.restore()}
 }
 function cameo(t,finish=false){
  if(guard)return supper.cameo(t,finish)
  if(instant)t=0
  // The still of the memory stands in its painted place too.
  stageArt=kit.stage||null;stage(g.id,t,i,0,paperArt?.sky);stageArt=null
  worldInk(t,true)
  sceneShort(t,finish)
  keepsake(t,finish)
 }
 // The playable layer receives the finished art. See scene-play.mjs.
 const roadFor=step=>composeScene(g,{...m,plan:{...p,mode:'journey',item:step.item,color:step.color,name:step.name,sequence:null,challenge:{...p.challenge,rounds:3,twist:'trail'},journey:{travel:['station','platform','trainhall'].includes(p.scene)?'run':'walk',destination:place,beats:[trimLabel(step.name,18),place,trimLabel(step.action,22)],pursuer:null}}})?.kit?.road
 // An object drawn for this memory is one of its things too, so the games
 // that scatter, hide or reward the memory's things can use it.
 const drawnBit=pixels?[{source:paperArt.icon.source,item:'icon',color:'yellow',motion:'perch',draw:drawMemento(paperArt.icon.rows)}]:[]
 // A painted stage is used by the games that play on an open floor or
 // around a board. Keep this list in step with stageWays in scene-editor.mjs.
 const staged=p.edition===2&&(p.play==='drive'||p.play==='herd')||['catch','aim','find','repair','claw','guard','rhythm','match','stack','slice','merge','beat','maze','rally','glide','fish','climb','simmer','snap','trace','dance','sneak','pour','echo','dash','balance','tend','share','kitchen','vigil','mishap','journey','sequence','recover','composed'].includes(p.mode==='catalog'?p.play:p.mode)
 // Painted things come first, so a game that shows a few of the memory's
 // things shows these before any library picture.
 const castBits=(painted?.parts||[]).filter(part=>part.role==='thing').map((part,j)=>({source:part.name,item:'cast'+j,color:'yellow',motion:'perch',ready:()=>part.im.complete&&part.im.naturalWidth>0,draw:castProp(part.im)}))
 const nuisance=painted?.parts.find(part=>part.role==='bother')
 const cast=painted?{air:painted.air,way:painted.way,things:castBits.length,props:castBits.map(bit=>({name:bit.source,draw:bit.draw,ready:bit.ready})),bother:nuisance?{name:nuisance.name,draw:castProp(nuisance.im)}:null,decor:painted.parts.filter(part=>part.role==='decor').map(part=>({name:part.name,motion:part.motion,draw:castProp(part.im)}))}:null
 // The game's own furniture, painted for this memory. A game asks for a piece
 // by its place ('basket', 'cart') and draws it into the box it gives.
 const furniture=new Map((painted?.parts||[]).filter(part=>part.role==='part').map(part=>[part.name,castBox(part.im)]))
 // Only the portion game cuts the trimmed sprite along its long side.
 const servingArt=lead&&mode==='share'?castBox(lead.im,true):null
 const kit={theft,paintedMain:!!lead,servingArt,part:slot=>furniture.get(slot)||null,stage:staged&&m?.stage&&m.stageOf===String(m.body??'').trim()?stagePlate(m.stage):null,cast,roadFor,g,p,i,prop,name,place,bits:[...castBits,...bits,...drawnBit],arrangement,thief,petTint,petName,animal,fur:furColor}
 const card={...g,kit,plan:p,sceneInk:stampInk,cameo,worldInk,framedScene,title:p.title||m.place||g.title,story:p.intro||g.story,ending:p.ending||g.ending}
 // Give the guard game its own cast. The game can be won even when the
 // original story ended with a theft. Only the epilogue replays that ending.
 if(mode==='composed')return card
 const supper=guard?guardCast():null
 function guardCast(){
  const info=paperArt?.culprit
  const coat=theft&&(!info?.coat||info.coat==='natural')?({grey:'gray',yellow:'golden',tux:'blackwhite'}[petTint]||petTint):info?.coat||'natural'
  const cat=thief==='cat',hand=thief==='hand',bbq=p.id===130
  const zh=/[\u3400-\u9fff]/.test(name+place+p.ending),tr=(a,b)=>zh?b:a
  const who=petName||tr(hand?'the hand':cat?'the cat':'the dog',hand?'小手':cat?'猫咪':'小狗')
  const steal=info?.outcome==='stole'
  if(theft&&bbq)kit.guardGrill=t=>pit(163,169,.6,t)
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
  const detail=bits.filter(q=>q.item!==item&&q.item!==thief&&q.item!==theft?.sleeping&&(q.draw||q.item==='lemonade'))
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
   stage(g.id,t,i,0,paperArt?.sky);worldInk(t,true)
   rect(0,0,600,360,'#34122533')
   // The opening stops at the reach. Only the last shot reveals the outcome.
   const resolved=finish&&(steal||info?.outcome==='missed')
   const take=finish&&steal,tryIt=smooth((t-.46)/.72),pull=theft&&!resolved?0:smooth((t-1.17)/.68)
   const leap=sin(PI*pull),hop=sin(PI*tryIt),right=take?pull:0
   const x=460-39*tryIt+48*pull,y=152-13*hop-8*leap+3*sin(3*t)
   if(bbq)pit(259,190,1.09,t)
   const reach=sin(PI*min(1,t/1.7))
   dockPilot(117,268-12*leap,3.12,-1,!!theft?.senderLap,0,0,side?reach:0,finish?pull:0)
   if(theft?.sleeping)petCircuitArt(c).sleep(117,240,1.16,instant?0:t,{animal:theft.sleeping,coat:theft.sleepCoat,landmark:''})
   if(!hand){
    petBody(x,y,1.41,t,1)
    face(x,y,1.47,t,-.09*tryIt+.15*right+.033*sin(4*t),-2,finish&&pull>.53&&(!theft||steal))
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
   glow(u,v,85,'#ffcd48');prop(u,v,119-(theft?54:17)*right,.25*right+.12*leap)
   if(resolved&&theft?.cover){
    // A late cover lands on an empty plate. An on-time one protects the food.
    const z=smooth((t-(take?1.63:1.05))/.47)
    if(z>0){
     c.save();c.translate(plate,285-127*(1-z));c.globalAlpha*=z
     c.beginPath();c.arc(0,0,97,PI,2*PI);c.fillStyle='#b6edff48';c.fill()
     c.lineWidth=8;c.strokeStyle=ink;c.stroke();c.lineWidth=4;c.strokeStyle='#9ed8e7';c.stroke()
     c.beginPath();c.arc(0,0,86,PI*1.17,PI*1.33);c.strokeStyle='#fff9dd';c.stroke()
     rect(-14,-111,28,17,ink,8);rect(-10,-107,20,9,sun,5)
     rect(-105,-6,210,14,ink,7);rect(-101,-2,202,6,'#80c4ce',3)
     c.restore()
    }
   }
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
  const pins=[{id:p.id,name,sceneInk:stampInk}]
  // An optional hand-drawn detail can be kept even when it is not in
  // the built-in library. Its key contains only the approved pixel grid.
  const icon=paperArt?.icon
  if(icon&&pixels.length){
   const id='!pixel.'+icon.rows.join('')
   if(!sceneStamps.has(id))sceneStamps.set(id,{prop:drawMemento(icon.rows)})
   pins.push({id:p.id,sceneInk:id,name:trimLabel(icon.source,22)})
  }
  // Things painted for the memory come before the library's.
  for(const part of (painted?.parts||[]).filter(part=>part.role==='thing')){
   if(pins.length>=3)break
   if(!sceneStamps.has(part.im.ink))sceneStamps.set(part.im.ink,{prop:castProp(part.im)})
   pins.push({id:p.id,sceneInk:part.im.ink,name:trimLabel(part.name,22)})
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
     const wide=step===2&&!flip&&!bake
     const u=300+d*(wide?245:step===1?215:193)
     pilot(u,wide?208:226-h,wide?2.16:2.45,cheer?'cheer':'idle',-d,d>0)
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
    stage(g.id,t,i,0,paperArt?.sky);worldInk(t);demo.draw(t,dt)
   }
  }
  let photo
  function kitchenCameo(t,end=false){
   stage(g.id,t,i,0,paperArt?.sky);worldInk(t,true)
   if(!photo)photo=kitchenGame(gameAPI())
   photo.tableau(t,end);keepsake(instant?0:t,end)
  }
  return {...card,kit:{...kit,food:{list,draws:ingredients,method,batter}},cameo:kitchenCameo,tip:cue,goal:help,timed:false,directed:true,preview,build:api=>kitchenGame(api)}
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
  if(p.edition===2&&people[0].toLowerCase()===people[1].toLowerCase()){people[0]=tr('You','你');people[1]=tr('Me','我')}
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
     if(paintSceneInk(ctx,stampInk,40,40,68))pixels=ctx.getImageData(0,0,80,80).data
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
   stage(g.id,t,i,0,paperArt?.sky);worldInk(t,true)
   rect(0,0,600,360,'#34122540')
   // A low wooden landing gives the handoff a floor even at a lake or pier.
   rect(0,234,600,126,coal)
   for(let j=0;j<6;j++){
    const y=237+22*j
    rect(0,y,600,20,j%2?'#ac5b4e':'#b96851')
    rect(0,y,600,3,'#f3a873')
    for(let k=0;k<5;k++){
     const x=(j%2?66:8)+k*131
     rect(x,y,3,20,'#793a42')
     for(let d of [-1,1])rect(x+7*d,y+9,3,3,coal)
     rect(x+20,y+6,39,2,'#f7b47666');rect(x+40,y+14,54,2,'#732d4066')
    }
   }
   if(bbq)pit(finish?68:300,finish?207:201,finish?.81:1.05,t)
   const u=smooth((t-.42)/1.19),reach=smooth((t-.22)/1.05)
   const amt=finish?reach:0
   for(const side of [-1,1]){
    const x=300+side*(154-71*amt)
    oval(x,302,61,10,'#31152e7a')
    dockPilot(x,303-(finish?0:side>0?6*sin(u*PI):0),2.84,-side,side>0?sender:!sender,amt,finish?0:side>0?u:0,finish?amt:side<0?1-u:0,finish?reach:0)
   }
   const gust=cause==='wind',lost=cause==='lost',spilled=cause==='spill'
   const y=finish?251-40*sin(PI*reach):lost?307:gust?199+111*u-112*sin(PI*u)-32*sin(4*PI*u):199+111*u-52*sin(PI*u)-23*abs(sin(PI*3*u))*(1-u)
   const x=finish?387-119*reach:lost?316:gust?205+111*u+65*sin(3*PI*u):205+111*u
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
   oval(x,finish?303:318,29,6,'#30193879');glow(x,y,44,'#ffe775');(finish?returned:prop)(x,y,finish?58:70,finish?.2*sin(PI*reach):lost?-.2:spilled?u*1.55:u*4.9)
   if((guide||partner)&&!route?.solo&&!route?.own&&(!finish||reach>.90)){
    for(const side of [-1,1]){
     const label=side>0?guide:partner
     if(!label)continue
     const px=300+side*(154-71*amt)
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
    fitInk(over?tr('Returned!','送回来了！'):handoff?tr('Hand it over','交还'):holding?tr('Bring it back','送回去'):tr('Pick it up','捡起来'),476,32,210,21,sun)
    tiles(t)
    const q=step>0&&!instant?1-step/.32:1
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
     const f=instant?.45:1-flashes/.56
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
    stage(g.id,t,i,0,paperArt?.sky);worldInk(t);demo.draw(elapsed,dt);elapsed+=dt
   }
  }
  return {...card,tip:recoverTip,goal:directions+shortcut,timed:!instant,directed:true,preview,cameo:introduction,build:api=>rescue(api)}
 }
 // Personal cookout. A slot represents one serving, sometimes a mixed plate.
 const grillMemory=p.edition===2&&p.play==='simmer'&&paperArt?.scorch
 if(mode==='catalog'&&(p.id===130&&p.challenge?.twist==='grill'||grillMemory)){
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
   // A fourth named dish can be the one that burned.
   if(grillMemory&&!show.some(x=>x.item===scorched.item)){
    const featured=menu.find(x=>x.item===scorched.item)
    if(featured)show[show.length-1]=featured
   }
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
  // Use only the cookout vignette. The current player keeps its own
  // controls and score, including when the remembered dish burned.
  if(grillMemory){
   const replay=(t,end=false)=>opening(end?max(2,t):t)
   return {...card,kit:{...kit,grillMemory:replay},cameo:replay}
  }
  return {...card,tip,goal,directed:true,timed:!instant,worldInk:null,preview,build:api=>cook(api),
   cameo:opening}
 }

 // A side-scrolling trip in three legs. All geometry and input stay local.
  // Whoever ran after them. A costume and an expression, never a likeness.
  // Feet at y. The same two-stride run as the pilots, drawn a little taller.
  // Drawn small, then enlarged on whole pixels like the rest of the cast.
  let sheet=null
  function figure(who,x,y,t,s=1,near=0,rest=false,shock=false){
   const W=112,H=124,ox=52,oy=114,main=c
   sheet??=document.createElement?.('canvas')||false
   if(sheet&&!sheet.getContext)sheet=false
   if(!sheet){likeness(who,x,y,t,s,near,rest,shock);effort(who,x,y,t,s,near,rest);return}
   if(sheet.width!==W){sheet.width=W;sheet.height=H}
   const pen=sheet.getContext('2d',{willReadFrequently:true})
   if(!pen?.getImageData){likeness(who,x,y,t,s,near,rest,shock);effort(who,x,y,t,s,near,rest);return}
   pen.setTransform(1,0,0,1,0,0);pen.clearRect(0,0,W,H)
   c=pen
   try{likeness(who,ox,oy,t,1,near,rest,shock)}finally{c=main}
   const cel=pen.getImageData(0,0,W,H),d=cel.data
   // Hard edges. The soft value is the ground shadow.
   for(let i=3;i<d.length;i+=4)d[i]=d[i]>140?255:d[i]>50?94:0
   pen.putImageData(cel,0,0)
   c.save();c.imageSmoothingEnabled=false
   c.drawImage(sheet,round(x-ox*s),round(y-oy*s),W*s,H*s);c.restore()
   effort(who,x,y,t,s,near,rest)
  }
  function likeness(who,x,y,t,s=1,near=0,rest=false,shock=false){
   const ink='#241e3c',ivory='#fff8e4',gold='#ffcf55',rose='#fc6e67',wrap=(v,n)=>(v%n+n)%n
   const look=who.look,cross=who.mood==='cross',fun=who.mood==='playful'
   const T=instant?0:t*11,leg=rest?0:sin(T),hop=rest?0:abs(cos(T))*3
   c.save();c.translate(round(x),round(y));c.scale(s,s)
   oval(0,1,25,5,'#160e335e')
   if(look==='dog'||look==='cat'||look==='goose'){
    c.translate(0,-hop)
    if(look==='goose'){
     for(const d of [-1,1]){line(d*5,-10,d*5+leg*d*7,-1,ink,5);line(d*5,-10,d*5+leg*d*7,-1,'#ff9b3d',2.4);rect(d*5+leg*d*7-3,-2,8,4,'#ff9b3d')}
     poly(ink,-27,-24,-34,-34,-15,-30);oval(-4,-20,23,15,ink);oval(-4,-21,20,12,ivory);oval(-8,-24,13,7,'#e4d9e6')
     line(10,-26,15,-47,ink,14);line(10,-26,15,-47,ivory,9);dot(17,-50,10,ink);dot(17,-50,7.4,ivory)
     poly(ink,22,-56,38,-49,22,-43);poly('#ff9b3d',23,-53,35,-49,23,-46);dot(19,-52,1.9,ink)
     if(cross)line(14,-57,22,-54,ink,2.4)
    }else{
     const [hi,fur,deep]=sceneFur(sceneCoat(look,m.body||'',look==='cat'?'orange':'brown'))
     for(const d of [-13,-7,8,14]){const k=(d%2?1:-1)*leg*7;line(d,-13,d+k,-2,ink,7);line(d,-13,d+k,-2,deep,3.6)}
     line(-18,-20,-31,-31+leg*3,ink,8);line(-18,-20,-31,-31+leg*3,fur,4)
     oval(-1,-18,21,12,ink);oval(-1,-19,18.4,9.4,fur);oval(-4,-23,12,4,hi)
     makeSceneInk(look,'brown',sceneCoat(look,m.body||'',look==='cat'?'orange':'brown'))?.prop(17,-31,33)
    }
   }else{
    const coat={waiter:['#fffaf0','#d9c9d6'],chef:['#fffaf0','#dccfda'],guard:['#4866b0','#2c3d78'],person:['#7a8f6a','#4d6350'],parent:['#b0604f','#7d3d42'],elder:['#7f86a8','#565c80']}[look]
    const pants={waiter:'#2f2a4a',chef:'#5a6484',guard:'#263058',person:'#55486b',parent:'#4b4a66',elder:'#5b5468'}[look]
    for(const d of [-1,1]){
     const kx=d*5+leg*d*7,fy=-3-max(0,leg*d)*5
     line(d*5,-17,kx,fy,ink,10);line(d*5,-17,kx,fy,pants,5.4)
     rect(kx-5,fy-1,13,6,ink,3);rect(kx-3,fy,9,3,'#6b3a3f',1)
    }
    c.translate(0,-hop*.7)
    // Back arm, torso, then the front arm with whatever the costume carries.
    line(-10,-33,-20,-26+leg*5,ink,9);line(-10,-33,-20,-26+leg*5,coat[1],5)
    rect(-14,-40,28,27,ink,8);rect(-11,-38,22,23,coat[0],6);rect(-11,-38,6,23,coat[1],5)
    if(look==='waiter'){
     poly('#342b52',-11,-37,-2,-37,1,-24,-2,-14,-11,-14);poly('#342b52',11,-37,4,-37,1,-24,4,-14,11,-14)
     poly(rose,-6,-38,0,-35,-6,-31);poly(rose,8,-38,2,-35,8,-31);rect(-9,-17,20,7,ink,2);rect(-8,-17,18,6,ivory,2)
    }else if(look==='chef'){
     for(const v of [-33,-26,-19]){dot(-2,v,1.6,ink);dot(5,v,1.6,ink)}
     poly(rose,-7,-39,9,-39,1,-31)
    }else if(look==='guard'){rect(-11,-22,22,4,ink);rect(-1,-22,5,4,gold);star(5,-31,4,gold)}
    else{rect(-1,-38,3,23,coat[1]);dot(0,-29,1.7,ink);dot(0,-21,1.7,ink)}
    const wave=rest?0:sin(T*.5)*3,hx=22,hy=rest&&!shock?-24:-46+wave
    line(10,-33,hx,hy,ink,9);line(10,-33,hx,hy,coat[0],5);dot(hx,hy,5.6,ink);dot(hx,hy,3.6,'#f3b48c')
    if(!rest&&(look==='waiter'||look==='person'&&fun===false)){
     // An unpaid bill reads instantly for a waiter. Other people just reach out.
     if(look==='waiter'){
      c.save();c.translate(hx+3,hy-11);c.rotate(.14*sin(T*.5));rect(-8,-13,17,24,ink,2);rect(-6,-11,13,20,ivory)
      for(const v of [-8,-4,0])rect(-4,v,9,1.6,'#a58a9c');rect(0,4,5,2.4,rose);c.restore()
     }
    }
    if(look==='chef'&&!rest){line(hx,hy,hx+6,hy-17,ink,5);line(hx,hy,hx+6,hy-17,'#d79b64',2.4);oval(hx+7,hy-20,6,7,ink);oval(hx+7,hy-20,3.8,5,'#e9b782')}
    // Large head, matching the pilots, with a readable mood.
    dot(0,-54,17.5,ink);dot(0,-54,15,'#f3b48c');oval(-5,-51,8,10,'#dd8f70');oval(2,-55,12,12,'#f7c19b')
    if(look==='chef'){rect(-14,-78,28,14,ink,7);dot(-9,-78,9,ink);dot(9,-78,9,ink);dot(0,-82,10,ink);rect(-11,-76,22,11,ivory,4);dot(-9,-78,6.5,ivory);dot(9,-78,6.5,ivory);dot(0,-82,7.5,ivory);rect(-13,-68,26,5,ink);rect(-11,-67,22,3,'#e2d6df')}
    else if(look==='guard'){rect(-17,-72,34,11,ink,5);rect(-14,-70,28,7,'#4866b0',3);rect(2,-63,19,5,ink,2);star(1,-67,4,gold)}
    else{
     const hair=look==='waiter'?'#3a2540':look==='elder'?'#e6e0ea':look==='parent'?'#4a3140':'#8a4a36'
     poly(ink,-19,-50,-19,-64,-11,-74,6,-75,17,-67,18,-57,9,-63,-7,-61,-13,-50)
     poly(hair,-16,-52,-16,-63,-9,-71,5,-72,14,-66,15,-61,8,-66,-9,-63,-13,-55)
    }
    if(look==='parent'||look==='elder'){for(const d of [-1,1]){dot(5+d*6.4,-53,5.6,ink);dot(5+d*6.4,-53,3.9,'#fff6e6')};line(3,-53,7,-53,ink,1.6)}
    for(const d of [-1,1]){
     dot(5+d*6,-53,2.5,ink);dot(4.4+d*6,-54,.9,ivory)
     if(cross)line(5+d*3,-57.5,5+d*10,-61,ink,2.8)
    }
    if(look==='waiter'){line(1,-46.5,5,-48.5,ink,3);line(5,-48.5,10,-46.5,ink,3)}
    if(cross&&look!=='waiter')line(1,-44,9,-45,ink,2.4)
    else if(shock){oval(5,-44,3.4,4.6,ink);oval(5,-43.4,1.8,2.8,'#c94f5e');for(const d of [-1,1])line(5+d*3,-61,5+d*9,-62.5,ink,2.2)}
    else if(!cross){line(1,-46,5,-43,ink,2);line(5,-43,10,-46,ink,2)}
    oval(-4,-47,3,1.8,'#ff8d80');oval(13,-47,2.4,1.8,'#ff8d80')
   }
   c.restore()
  }
  function effort(who,x,y,t,s,near,rest){
   const gold='#ffcf55',wrap=(v,n)=>(v%n+n)%n,cross=who.mood==='cross'
   if(!rest&&cross&&!instant){
    // Two puffs of steam. They grow when the gap closes.
    for(const d of [-1,1]){const q=wrap(t*1.6+(d>0?.5:0),1);dot(x+d*(17+q*9)*s,y-(74+q*9)*s,(2+3*q)*(1-q*.6)*s*(1+near*.6),'#fff6eccc')}
   }
   if(near>.6)for(const d of [-1,0,1])line(x+(25+abs(d)*-3)*s,y-(66+d*9)*s,x+(33-abs(d)*3)*s,y-(69+d*13)*s,gold,3)
  }
 // It wobbles, they try, and it goes anyway. The outcome is the punchline,
 // so nobody can lose and nobody can prevent it.
 if(mode==='mishap'&&p.mishap){
  const {fate,beats}=p.mishap,sink=fate==='sink',rule=p.rule||{}
  const struck=rule.struck&&makeSceneInk(rule.struck.item,rule.struck.color,sceneMotif(rule.struck,m.body))?.prop
  const {witness,talk}=rule,nervous=rule.nerves==='shaky'
  const zh=/[\u3400-\u9fff]/.test(beats.join('')),tr=(a,b)=>zh?b:a
  const tip=tr('Tap the high side to level it.','点翘起来的那一边，把它压平。')
  const goal=tr('Tap the left or right side to keep it level. It will wobble more and more. Arrow keys work too.','点左边或右边，让它保持平稳。它会越晃越厉害。也可以用左右方向键。')
  const total=beats.length*3.6+1.6,floorY=286
  const seedling=arrangement%2?1:-1
  function caption(line,alpha){
   if(alpha<=.02||!line)return
   c.save();c.globalAlpha=alpha
   const chars=Array.from(line);let a=line,b=''
   if(chars.length>(zh?20:40)){
    let cut=-1;chars.forEach((ch,k)=>{if((zh||ch===' ')&&(cut<0||abs(k-chars.length/2)<abs(cut-chars.length/2)))cut=k})
    if(cut>0){a=chars.slice(0,cut).join('').trim();b=chars.slice(cut).join('').trim()}
   }
   rect(46,8,508,56,'#241536e8',15);rect(49,11,502,50,'#fff3dcf4',12)
   if(b){fitInk(a,300,26,472,19,base);fitInk(b,300,48,472,19,base)}else fitInk(a,300,37,472,21,base)
   c.restore()
  }
  function water(t,y){
   rect(0,y,600,360-y,'#2c6f93e0');rect(0,y,600,4,'#c9f6ff')
   for(let j=0;j<34;j++){const x=((j*61-t*34)%640+640)%640-20;rect(x,y+10+(j*17)%(350-y),14+j%12,2,'#9fe6f266')}
  }
  // Somebody was in the middle of saying something. The lines fill in like
  // handwriting, and the last one is never finished. No invented words.
  function speech(x,y,q,u,t){
   const gone=cap(u*2.2,0,1)
   if(gone>=1)return
   c.save();c.translate(x,y-20*gone);c.globalAlpha=1-gone
   rect(-66,-62,132,64,base,15);poly(base,-14,0,14,0,x<300?18:-18,17);rect(-62,-58,124,56,'#fffaf0',12);poly('#fffaf0',-9,-3,9,-3,x<300?14:-14,11)
   const goal=2.62*q
   for(let j=0;j<3;j++){
    const len=cap(goal-j,0,1)*98
    for(let k=0;k<len;k+=4)rect(-49+k,-46+j*17+(instant?0:1.5*sin(k*.45+j)),3.4,3.4,j===2?'#b56a77':'#5d3b57')
    if(goal>j&&goal<j+1&&!u){dot(-49+len,-45+j*17,3.6,ruby)}
   }
   if(u)rect(-49+.62*98+4,-12,18,4,ruby)
   c.restore()
  }
  // angle in radians, u is how far the ending has run from 0 to 1
  const talker=talk?(/\byour?\b|你/iu.test(talk.source)?-1:1):0
  function scenery(t,angle,u,calm,q=.4,shake=0){
   if(shake&&!instant&&!u)angle+=shake*.045*sin(t*41)+shake*.02*sin(t*67)
   const drop=ease(cap(u*1.25,0,1)),laugh=u>.72||calm===2
   if(sink){
    const level=276,down=drop*62
    c.save();c.translate(300,level-6+down+(instant?0:3*sin(t*2)));c.rotate(angle*(1-drop*.5)+drop*.16*seedling)
    for(let j=-2;j<=2;j++){rect(j*50-25,-7,50,17,base,8);rect(j*50-22,-4,44,11,['#ff8d73','#ffd064','#6ed3c4','#ffd064','#ff8d73'][j+2],5)}
    prop(0,-34,54,0,t)
    for(const d of [-1,1])pilot(d*82,-6,1.6,laugh?'cheer':'idle',-d,d>0)
    c.restore()
    water(t,level+10)
    if(talker)speech(300+talker*82,level-96+down,q,u,t)
    if(u>.1)for(let j=0;j<14;j++){const q=((instant?.4:t*.9)+j*.17)%1;dot(300+(j-6.5)*24+6*sin(j+t*3),level+58-56*q,2+4*q,'#e6fbffb0')}
    return
   }
   oval(300,floorY+8,232,17,'#1d103066')
   const landX=300+seedling*(witness?74:102)
   if(witness){
    // Standing behind the tray, right where it is about to go wrong.
    figure({...witness,mood:'neutral'},landX,floorY-14,t,1.78,0,true,u>.3)
   }
   if(struck){const pop=u>.55&&u<.8?-9*sin((u-.55)/.25*PI):0;struck(landX,floorY-10+pop,witness?50:58,0,t)}
   for(const d of [-1,1])pilot(300+d*196,floorY+4,1.9,laugh?'cheer':u>.05?'jump':'throw',-d,d>0)
   if(talker)speech(300+talker*150,floorY-104,q,u,t)
   if(nervous&&!u){
    // Hearts beat faster and sweat flies, more with every correction.
    for(let j=0;j<3;j++){const k=(((instant?.3:t*(1+shake))+j*.33)%1),X=300-196+(j-1)*17;oval(X,floorY-104-22*k,2.6,4,'#a7e6ff'+round((1-k)*230).toString(16).padStart(2,'0'))}
   }
   const pivot=floorY-(witness?52:66)
   if(u<=0){
    // One long tray between them.
    c.save();c.translate(300,pivot);c.rotate(angle)
    rect(-150,-2,300,17,base,8);rect(-146,1,292,10,'#c77a4b',5);rect(-146,1,292,3,'#ffd9a0',2)
    for(const d of [-1,1]){dot(d*148,6,9,base);dot(d*148,6,6,'#ffc58d')}
    const slide=instant?0:angle*150
    c.translate(slide,0);oval(0,-1,34,6,'#4a1f3466');prop(0,-37,72,-angle*.4,t)
    c.restore();return
   }
   c.save();c.translate(300,pivot+drop*46);c.rotate(seedling*(.34+drop*.24));rect(-150,-2,300,17,base,8);rect(-146,1,292,10,'#c77a4b',5);c.restore()
   const x=300+seedling*((witness?30:56)+drop*(witness?48:46)),y=pivot-36+drop*(floorY-pivot+10)-(drop>=1?0:46*sin(PI*drop))
   if(fate==='break'&&drop>=.98){
    for(const d of [-1,1]){c.save();c.translate(x+d*21,y);c.rotate(d*.34);c.beginPath();c.rect(d<0?-42:0,-44,42,88);c.clip();prop(0,0,70,0,t);c.restore()}
    for(let j=0;j<7;j++)poly(j%2?sun:milk,x-52+j*17,floorY-2,x-46+j*17,floorY-11,x-41+j*17,floorY-1)
   }else prop(x,y,70,seedling*(drop*1.75+(fate==='fall'?.5*sin(9*u)*(1-u):0)),t)
   if(fate==='spill'&&drop>.55){
    const q=cap((drop-.55)/.45,0,1);oval(x+seedling*30,floorY+6,(26+54*q),9*q+3,base);oval(x+seedling*30,floorY+5,(22+52*q),7*q+2,p.item==='coffee'||p.item==='boba'?'#a5683f':'#e3a45c')
    for(let j=0;j<11;j++){const a=-PI*(.1+j*.08),r=(18+46*q)*(1-.4*q);oval(x+cos(a)*r*1.5,floorY-6+sin(a)*r,3.6,5,'#f0bd76')}
   }
   if(drop>=1&&u<.9)for(let j=0;j<8;j++){const a=j*PI/4;line(x+38*cos(a),floorY-26+26*sin(a),x+54*cos(a),floorY-26+37*sin(a),sun,4)}
  }
  function hold(api,auto=false){
   let q=0,angle=.05*seedling,speed=0,end=0,done=false,saves=0,whoa=0,after=0,shake=nervous?.35:0
   // Being nervous is the rule. Every hurried correction makes hands shake
   // harder, and a breath in between settles them.
   const push=d=>{if(done||q>=1)return;speed+=d*(nervous?.62+.5*shake*sin(q*60):.62);if(nervous)shake=min(2.6,shake+.42);if(abs(angle)>.12)saves++}
   function tap(x){push(x<300?-1:1)}
   function key(k){if(k==='ArrowLeft')push(-1);else if(k==='ArrowRight')push(1);else if(k===' '||k==='Enter')push(angle>0?-1:1);else return false;return true}
   function draw(t,dt){
    if(instant&&auto)dt=0
    if(q<1){
     q=min(1,q+dt/total)
     if(nervous)shake=max(.35+q*.9,shake-dt*.55)
     if(instant)angle=.14*seedling*(floor(q*8)%2?1:-1)*(.4+q)
     else{
      const rough=(api.easy?.6:1)*(.5+q*1.5)
      speed+=(angle*2.1*rough+.75*rough*sin(t*2.3+arrangement)+.42*rough*sin(t*4.1))*dt
      speed*=1-min(.9,dt*1.5);angle+=speed*dt
      // Someone always grabs it just in time. Until they don't.
      if(abs(angle)>.36){angle=.36*(angle>0?1:-1);speed=-speed*.55-.5*(angle>0?1:-1);whoa=.7}
      if(auto&&abs(angle)>.13&&speed*angle>0)push(angle>0?-1:1)
     }
    }else if(end<1){
     if(!end)api.fx(300,210,sun)
     end=min(1,end+(instant?dt*3:dt/1.9))
     if(end>=1){done=true;api.win()}
    }else after+=dt
    whoa=max(0,whoa-dt)
    scenery(t,angle,end,0,q,shake)
    const span=total/beats.length,n=min(beats.length-1,floor(q*total/span)),at=q*total-n*span
    caption(beats[n],end?1:min(1,at/.4))
    if(!end){
     const hint=nervous&&shake>1.7?tr('Breathe. Slower.','深呼吸，慢一点'):whoa?tr('Whoa!','哎呀！'):q>.86?tr('Oh no...','完了完了……'):tr('Keep it level','稳住')
     rect(205,322,190,31,base,10);fitInk(hint,300,338,172,18,whoa||q>.86?sun:milk)
     const side=angle>0?1:-1
     if(abs(angle)>.13||auto||q<.12){const x=300-side*244;glow(x,188,34,'#ffd064');dot(x,188,21,base);dot(x,188,18,sun);poly(base,x-8,184,x+8,184,x,197)}
    }
   }
   api.say(tip)
   return {tap,key,draw,move(){},finished:()=>done&&after>1,solvedView:draw}
  }
  function postcard(t,finish=false){
   if(instant)t=0
   stage(g.id,t,i,0,paperArt?.sky);worldInk(t)
   scenery(t,.13*sin(t*2.4),finish?1:0,finish?2:0,.45,nervous?.8:0)
   if(!finish){rect(174,14,252,42,base,12);fitInk(place,300,35,224,22,milk)}
  }
  function preview(){
   let demo
   return (t,dt)=>{
    if(!instant&&t<2.2)return postcard(t)
    if(!demo||demo.finished())demo=hold(gameAPI(),true)
    stage(g.id,t,i,0,paperArt?.sky);worldInk(t);demo.draw(t,dt)
   }
  }
  return {...card,kit:{...kit,fall:{scenery,figure,witness,struck,talker,speech,nervous}},cameo:postcard,tip,goal,timed:!instant,directed:true,preview,build:api=>hold(api)}
 }

  // Staying is the whole game. Press and hold, and the hours go by. Letting
 // go only pauses the night. Nothing is scored and nothing can be lost.
 if(mode==='vigil'&&p.vigil){
  const {together,from,to,beats}=p.vigil,rule=p.rule||{}
  const seat=rule.seat&&rule.seat!=='none'?rule.seat:'',ride=rule.road||null
  const rideArt=ride&&makeSceneInk({car:'car',train:'train',plane:'plane',bike:'bike',bus:'bus'}[ride.by]||'car','blue','')?.prop
  const zh=/[\u3400-\u9fff]/.test(beats.join('')),tr=(a,b)=>zh?b:a
  const apart=together==='apart',sky0=paperArt?.sky
  const tip=tr('Press and hold. Stay as long as it takes.','按住屏幕，一直陪着。')
  const goal=tr('Press and hold anywhere to stay. Let go whenever you like. The night waits for you. On a keyboard, tap Space or Enter.',
   '按住任意位置，陪着就好。随时可以松手，夜会等你。用键盘时，按空格或回车。')
  // Color of the air at each hour: top, bottom.
  const hours={day:['#fff3c622','#ffe9b010'],dusk:['#a2446e8c','#ff9a5a55'],night:['#120d3cd0','#2b1c5cb0'],dawn:['#ff9d7a55','#ffd98a40']}
  const channel=(h,k)=>parseInt(h.slice(1+k*2,3+k*2),16)
  const blend=(a,b,q)=>'#'+[0,1,2,3].map(k=>round(mix(channel(a,k),channel(b,k),q)).toString(16).padStart(2,'0')).join('')
  // Most vigils pass through the dark, even from dusk to dawn.
  const steps=from==='night'?['night',to]:to==='night'?[from,'night']:[from,'night',to]
  const span=4.4,total=beats.length*span+1.4
  // Holding also covers the distance. One milestone for each hour they came.
  const miles=ride?({two:2,three:3,four:4,five:5,six:6,seven:7,eight:8}[String(ride.length).toLowerCase().match(/[a-z]+/)?.[0]]||+(String(ride.length).match(/\d/)?.[0]||0)||({两:2,三:3,四:4,五:5,六:6,七:7,八:8}[String(ride.length)[0]])||3):0
  const roadTime=ride?2.2+miles*.95:0
  function road(q,t,held){
   const far=q*(miles*420),sky=mix(0,1,q)
   rect(0,0,600,360,grad(0,250,'#3a2c66',q>.6?'#e98a7c':'#b8627f'))
   for(let j=0;j<30;j++)star((j*173)%590+5,(j*47)%118+8,1.3+j%3*.6,'#fff2c0aa')
   for(const [k,h,col] of [[.12,64,'#54407e'],[.3,40,'#3d2f63']])for(let x=-40;x<640;x+=8){const w=x+far*k;rect(x,236-h-18*sin(w*.011)-9*sin(w*.027),9,150,col)}
   rect(0,236,600,124,'#2b2347');rect(0,236,600,4,'#d99a7a')
   for(let j=0;j<9;j++){const x=((j*86-far)%774+774)%774-90;rect(x,296,46,6,'#ffe3a8')}
   for(let j=0;j<5;j++){const x=((j*170-far*1.15)%850+850)%850-120;rect(x,150,5,92,'#1d1735');rect(x-2,146,30,6,'#1d1735');glow(x+25,158,42,'#ffc766');rect(x+17,151,14,6,'#ffe9a8')}
   for(let j=1;j<=miles;j++){
    const x=330+j*420-160-far
    if(x<-70||x>680)continue
    rect(x-3,196,6,50,'#1d1735');rect(x-29,164,58,36,'#1d1735',7);rect(x-26,167,52,30,q*miles>=j-.4?'#ffd064':'#3d8f80',5);fitInk(String(j),x,183,40,22,q*miles>=j-.4?base:milk)
   }
   if(ride.by==='walk'||ride.by==='run'){pilot(215,308,2,held?'run':'idle',1,false)}
   else{oval(222,306,74,9,'#120c26aa');glow(312,284,held?64:30,'#fff0b5');rideArt(222,268+(held&&!instant?1.4*sin(t*17):0),128,0,t)}
  }
  function bench(x,y){
   if(seat==='steps')for(let k=0;k<3;k++){rect(x-118-k*24,y-24+k*15,236+k*48,17,base,3);rect(x-115-k*24,y-21+k*15,230+k*48,11,['#d8a27c','#c48a69','#b0775a'][k],2);rect(x-115-k*24,y-21+k*15,230+k*48,3,'#f6cda3')}
   else if(seat==='bench'){for(const d of [-1,1])rect(x+d*92-5,y-14,10,34,base,2);for(const [v,h] of [[-54,12],[-36,12],[-14,14]]){rect(x-118,y+v,236,h,base,4);rect(x-115,y+v+3,230,h-6,'#c7794c',2)}}
   else if(seat==='curb'){rect(0,y-13,600,34,base);rect(0,y-10,600,12,'#d9cfd6');rect(0,y+2,600,16,'#8f8398');for(let k=0;k<8;k++)rect(k*82+10,y-10,3,28,'#6f6279')}
  }
  function air(q){
   const f=cap(q,0,.9999)*(steps.length-1),k=floor(f),u=smooth(f-k)
   const a=hours[steps[k]],b=hours[steps[k+1]]
   rect(0,0,600,360,grad(0,360,blend(a[0],b[0],u),blend(a[1],b[1],u)))
   const dark=(steps[k]==='night'?1-u:0)+(steps[k+1]==='night'?u:0)
   return dark
  }
  // The moon and the sun trade places on one arc. It is also the only clock.
  function heavens(q,t,dark){
   for(let j=0;j<26;j++){
    const x=(j*173+arrangement)%580+10,y=(j*47)%120+12
    star(x,y,(1.6+j%3)*(.75+.25*sin(t*1.7+j)),'#fff2c0'+round(dark*220).toString(16).padStart(2,'0'))
   }
   const at=(u,draw)=>{const a=PI*(1-u);draw(300+252*cos(a),176-138*sin(a))}
   const lastSun=to==='dawn'||to==='day',firstSun=from==='day'||from==='dusk'
   const moon=cap((q-(firstSun?.1:-.42))/(lastSun?1:1.1),0,1)
   if(dark>.06)at(moon,(x,y)=>{glow(x,y,52,'#cfd6ff');dot(x,y,17,base);dot(x,y,14.5,'#fff3cf');dot(x+5,y-4,3,'#ecd3a3');dot(x-4,y+5,2.2,'#ecd3a3')})
   if(lastSun&&q>.6){const u=(q-.6)/.4*.3;at(u,(x,y)=>{glow(x,y,95,'#ffbe62');dot(x,y,23,base);dot(x,y,20.5,'#ffd460');dot(x-5,y-5,9,'#fff0ae')})}
  }
  // A string of small lights between them. One lights for each moment held.
  const count=13
  function thread(q,t,x0,x1,y0,sag=30){
   let px,py
   for(let j=0;j<count;j++){
    const u=j/(count-1),x=mix(x0,x1,u),y=y0+sag*sin(PI*u)+(instant?0:1.5*sin(t*1.3+u*7))
    if(j)line(px,py,x,y,'#2b1838',3)
    px=x;py=y
   }
   for(let j=0;j<count;j++){
    const u=j/(count-1),x=mix(x0,x1,u),y=y0+sag*sin(PI*u)+(instant?0:1.5*sin(t*1.3+u*7))
    // Fill from both ends. They reach each other in the middle.
    const order=min(j,count-1-j)/((count-1)/2),lit=q>=order*.96+.02
    if(lit)glow(x,y,19,'#ffc75c')
    dot(x,y,5.6,base);dot(x,y,3.6,lit?'#ffe08a':'#6c5b86')
   }
  }
  function words(line,alpha,y=318){
   if(!line||alpha<=.02)return
   c.save();c.globalAlpha=alpha
   const chars=Array.from(line),wide=chars.length>(zh?20:40)
   let a=line,b=''
   if(wide){
    const mid=chars.length/2
    let cut=-1
    chars.forEach((ch,k)=>{if((zh||ch===' ')&&(cut<0||abs(k-mid)<abs(cut-mid)))cut=k})
    if(cut>0){a=chars.slice(0,cut).join('').trim();b=chars.slice(cut).join('').trim()}
   }
   rect(46,y-29,508,58,'#241536e0',16);rect(49,y-26,502,52,'#fff3dcf2',13)
   if(b){fitInk(a,300,y-11,472,20,base);fitInk(b,300,y+13,472,20,base)}
   else fitInk(a,300,y+1,472,22,base)
   c.restore()
  }
  // The first few seconds show one of them alone, and the other arriving.
  function room(q,t,held,done,came=1){
   const dark=air(q)
   heavens(q,t,dark)
   const breathe=instant?0:sin(t*1.5),warm=held||done?1:.55
   const gapX=apart?178:38,floorY=274
   if(seat&&!apart)bench(300,floorY-2)
   if(!apart){glow(300,floorY-40,150*warm,'#ffb65d');oval(300,floorY+2,96,12,'#1d103055')}
   for(const d of [-1,1]){
    const x=300+d*gapX
    if(apart){glow(x,floorY-34,86*warm,d<0?'#ffb65d':'#ffa27c');oval(x,floorY+2,58,10,'#1d103066')}
    const walker=ride&&d<0&&came<1,px=walker?mix(-60,x,smooth(came)):x
    pilot(px,floorY-(seat==='steps'?14:0),1.86+.012*breathe,walker?'run':'idle',walker?1:-d,d>0)
   }
   if(apart){
    // Each of them holds the same object, lit from inside.
    for(const d of [-1,1]){const x=300+d*(gapX-47),y=floorY-52+1.6*breathe*d;glow(x,y,34*warm,'#ffe3a0');prop(x,y,34,-.1*d,t)}
    thread(q,t,300-gapX+66,300+gapX-66,floorY-62)
   }else{
    // Sitting together, the lights make an arch over both of them.
    if(came>=1)thread(q,t,166,434,floorY-62,-86)
    const y=floorY-116+2*breathe
    if(came>=1){glow(300,y,34*warm,'#ffe3a0');prop(300,y,38,0,t)}
   }
   accents.slice(0,2).forEach((bit,k)=>bit.draw(k?548:52,floorY-6,38,0,t))
  }
  function stay(api,auto=false){
   let q=0,held=false,credit=0,idle=0,shown=0,done=false,after=0,trip=ride?0:1,came=ride?0:1
   const say=s=>api.say(s)
   const line=()=>min(beats.length-1,floor(q*total/span))
   function tap(){if(done)return;held=true;credit=max(credit,.35);idle=0}
   function letGo(){held=false}
   function key(k){
    if(k!==' '&&k!=='Enter')return false
    // Each press is worth a good while, so nobody has to hold a key down.
    if(!done){credit=max(credit,0)+1.6;idle=0}
    return true
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    const on=held||credit>0||auto
    if(!done){
     if(on&&trip<1){trip=min(1,trip+dt/roadTime);credit=max(0,credit-dt);shown=1;idle=0}
     else if(on&&came<1){came=min(1,came+dt/(instant?.1:1.5));credit=max(0,credit-dt);shown=1;idle=0}
     else if(on){q=min(1,q+dt/total);credit=max(0,credit-dt);shown=min(1,shown+dt*1.8);idle=0}
     else{idle+=dt;shown=max(.42,shown-dt*.7)}
     if(q>=1){done=true;api.win()}
    }else after+=dt
    if(trip<1){
     road(instant&&auto?.5:trip,t,on)
     words(ride.source,on||trip?1:0,60)
     if(!on){rect(132,298,336,40,'#241536e6',14);fitInk(trip?tr('Keep going. Hold.','继续开，按住'):tr('Hold to go to them','按住，去找对方'),300,319,312,20,'#ffe9b0')}
     if(!trip&&!instant){const r=(t*.7)%1;c.save();c.globalAlpha=(1-r)*.85;dot(222,268,30+40*r,'#fff3cf44');c.restore()}
     return
    }
    room(instant&&auto?.62:q,t,on,done,came)
    if(came<1)return
    const at=q*total-line()*span,fade=done?1:cap(min(at/.55,1),0,1)
    words(beats[line()],fade*shown*(q>0||auto?1:0))
    if(!done&&!on&&(q===0||idle>1.1)){
     const y=q===0?318:46,s=q===0?tr('Press and hold to stay','按住，陪着'):tr('The night is waiting. Hold to stay.','夜还在等。按住，继续陪着。')
     rect(300-168,y-20,336,40,'#241536e6',14);fitInk(s,300,y+1,312,20,'#ffe9b0')
    }
    if(!done&&(auto||q===0&&!on)){
     // A fingertip and a widening ring show the one thing there is to do.
     const r=instant?.5:(t*.7)%1,y=apart?198:226
     c.save();c.globalAlpha=(1-r)*.85;dot(300,y,14+26*r,'#fff3cf55');c.restore()
     dot(300,y,13,base);dot(300,y,10.5,'#fff3cf');dot(300,y,5,'#ffb65d')
    }
   }
   say(tip)
   return {tap,draw,key,up:letGo,cancel:letGo,move(){},wantsHold:()=>true,finished:()=>done&&after>1.4,solvedView:draw}
  }
  function postcard(t,finish=false){
   if(instant)t=0
   stage(g.id,t,i,0,sky0);worldInk(t)
   room(finish?1:.04,t,true,finish)
   if(!finish){rect(174,300,252,42,base,12);fitInk(place,300,321,224,22,milk)}
  }
  function preview(){
   let demo
   return (t,dt)=>{
    if(!instant&&t<2.4)return postcard(t)
    if(!demo||demo.finished())demo=stay(gameAPI(),true)
    stage(g.id,t,i,0,sky0);worldInk(t)
    demo.draw(t,dt)
   }
  }
  return {...card,kit:{...kit,night:{air,heavens,beats,apart,words,room,ride}},cameo:(t,finish=false)=>postcard(t,finish),tip,goal,timed:false,directed:true,preview,build:api=>stay(api)}
 }

 if(mode==='journey'&&p.journey){
  const {travel,destination,beats}=p.journey
  const runner=p.journey.pursuer||null
  // It came along because somebody was kind to it first. So the game starts
  // with that kindness, and a good turn brings it closer instead of away.
  const gift=runner&&p.rule?.gift||null,friend=!!gift&&runner.mood!=='cross'
  const giftArt=gift&&makeSceneInk(gift.item,gift.color,sceneMotif(gift,m.body))?.prop
  const zhRun=/[\u3400-\u9fff]/.test(beats.join(''))
  const trainRide=travel==='train',boat=travel==='boat',air=travel==='flight',bike=travel==='bike',car=travel==='road'
  const {light,sky}=paperArt||{}
  const rain=sky==='rain',snow=sky==='snow',night=light==='night'||sky==='stars',twilight=light==='dusk'||light==='dawn'
  const urban=['city','station','platform','school','market','cafe','home','cinema','arcade','library','rainstreet','singapore','paris','skyline','harbor','bridge','busstop','rooftop','trainhall','diner','bakery','bakerycafe','teashop','fair','pier','stadium'].includes(p.scene)
  const water=boat||p.scene==='river'||p.scene==='beach'
  const ink='#241e3c',ivory='#fff8e4',gold='#ffcf55',jade='#75edc4',rose='#fc6e67'
  const seed=Array.from(place+destination+name+beats.join('')).reduce((v,s)=>(v*31+s.codePointAt(0))>>>0,17)
  const routeItems=[{item,draw:prop,label:name}]
  for(const bit of bits)if(bit.draw&&!routeItems.some(o=>o.item===bit.item))
   routeItems.push({...bit,label:trimLabel(bit.source,20)})
  if(pixels.length&&item!=='memento')routeItems.push({item:'icon',label:trimLabel(paperArt.icon.source,20),draw:(x,y,s)=>littleSprite(x,y,s/12,0)})
  const shelter=rain&&(travel==='walk'||travel==='run')&&routeItems.some(o=>o.item==='umbrella')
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
   const custom=kit.stage?.complete&&kit.stage.naturalWidth?kit.stage:null
   if(custom||paperArt?.pose&&plate(i)){
    // Run through the same painting that the postcard and the map use. Two
    // mirrored copies wrap without a seam, with a weather pass on top.
    const im=custom||plate(i),w=760,h=w*im.height/im.width,top=custom?-h*.09:-h*.4
    const X=round(wrap(t*(air?24:38),w*2))
    c.save();c.beginPath();c.rect(0,0,600,130);c.clip();c.imageSmoothingEnabled=true
    for(let n=0;n<3;n++){
     const x=n*w-X
     if(x>600||x+w<0)continue
     c.save()
     if(n%2){c.translate(x+w,top);c.scale(-1,1);c.drawImage(im,0,0,w+1,h)}
     else{c.translate(x,top);c.drawImage(im,0,0,w+1,h)}
     c.restore()
    }
    const x=1520-X
    if(x<600){c.save();c.translate(x,top);c.drawImage(im,0,0,w+1,h);c.restore()}
    rect(0,0,600,130,grad(0,130,night?'#1c164c70':rain?'#38446a55':'#ffe7a80d',night?'#2a1a5230':'#ffb27a18'))
    if(rain||snow||sky==='petals'||sky==='leaves')for(let j=0;j<60;j++){
     const u=wrap(round(j*173-t*(rain?61:18)+6*sin(t+j)),612)-6,v=wrap(round(j*37+t*(rain?173:23)),141)-9
     if(rain)line(u,v,u-3,v+10,'#d4f1ffb8',1.6)
     else if(snow)rect(u,v,3,3,'#fff9ed')
     else{rect(u,v,6,3,greens[1]);rect(u+2,v-2,4,2,greens[0])}
    }
    c.restore()
    return
   }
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
    if(shelter){
     const shade=accent('umbrella')
     line(0,4,0,-42,b,4);r(-2,-50,4,7,b)
     // Outline the entire canopy before filling its three fabric panels.
     const widths=[13,25,34,42,48,51]
     for(let j=0;j<widths.length;j++){
      const n=widths[j]
      r(-n,-47+j*3,n*2,6,b)
     }
     for(let j=0;j<widths.length;j++){
      const n=widths[j]-3,y=-44+j*3,h=7+j*2
      r(-n,y,n*2,3,shade)
      r(-h,y,2*h,3,'#fff6cd72')
      for(let d of [-1,1])r(d*h-1,y,2,3,'#65304080')
     }
     for(const x of [-33,0,33]){
      r(x-12,-27,24,4,b);r(x-10,-27,20,2,shade)
     }
     r(-24,-40,7,3,'#fff3e4ce')
    }
   }
   c.restore()
  }
  const chaser=(x,y,t,k=1,near=0,rest=false)=>runner&&figure(runner,x,y,t,k,near,rest)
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
   let gap=friend?.02:.3,close=gap,trail=1,offer=friend&&giftArt?0:-1,given=0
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
   // The first tap hands it over. Everything after that is their fault.
   function handOver(){if(offer===0){offer=1;api.fx(300,226,gold);api.say(tip)}}
   function tap(x,y){
    if(offer>=0){handOver();return}
    if(y>=126)choose(round((y-168)/76))
   }
   function giving(t,dt){
    panorama(.4,0);road(.4,-1)
    if(offer===1){given=min(1,given+(instant?1:dt/1.25));if(given>=1)offer=-1}
    const u=smooth(given),bob=instant?0:2*sin(t*3)
    travelers(196,262,0,2.05,given>.5)
    figure({...runner,mood:'playful'},mix(438,392,u)+(given>.55&&!instant?5*sin(t*22):0),318,t,1.72,0,given<.6)
    const x=mix(290,372,u),y=mix(252,268,u)-54*sin(PI*u)
    if(given<.86){glow(x,y,44,'#ffd064');giftArt(x,y+bob,52,0,t)}
    else for(let j=0;j<3;j++)heart(392+(j-1)*24,205-9*abs(j-1)-(instant?0:6*sin(t*4+j)),8,rose)
    rect(120,10,360,46,ink,13);fitInk(zhRun?'点一下，把'+gift.name+'给它':'Tap to give it the '+gift.name.toLowerCase(),300,34,336,21,ivory)
    if(offer===0&&!instant){const r=(t*.8)%1;c.save();c.globalAlpha=1-r;dot(290,252,18+26*r,'#fff3cf66');c.restore()}
    if(auto&&offer===0&&t>.4&&dt)handOver()
   }
   function key(k){
    if(!['ArrowUp','ArrowDown','1','2','3',' ','Enter'].includes(k))return false
    if(offer>=0){handOver();return true}
    if(!done&&!wait){
     if(k==='ArrowUp'||k==='ArrowDown')lane=cap(lane+(k==='ArrowUp'?-1:1),0,2)
     else if(k===' '||k==='Enter')choose(lane)
     else choose(+k-1)
    }
    return true
   }
   function resolve(){
    success=lane===target()
    // The runner drops back after each good turn and gains on a wrong one.
    // It never catches them, because the story already happened.
    gap=friend?(success?min(1,gap+.16):max(0,gap-.12)):success?max(0,gap-.22):min(1,gap+.42)
    if(success){
     wait=instant?.22:turn%3===2?.88:.43
     api.fx(215,Y(lane),gold)
     if(turn===8){done=true;api.win()}
    }else{
     misses=min(3,misses+1);error=.8
     api.say((friend?trimLabel(runner.who,16)+' stops to wait for you. ':runner?trimLabel(runner.who,16)+' is right behind! ':'')+'Try lane '+(target()+1)+'.'+(runner?'':' You kept your progress.'))
     if(!instant)wait=.88
    }
   }
   function next(){
    if(success){turn++;misses=error=0;api.say(leg()===1?'Take the open lane.':tip)}
    elapsed=0;success=false
   }
   function draw(t,dt){
    if(instant&&auto)dt=0
    if(offer>=0){giving(t,dt);return}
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
     if(!runner){
      rect(7,y-23,39,46,ink,9);rect(10,y-20,33,40,selected?gold:'#594368',6)
      fitInk(j+1,26,y+1,26,25,selected?ink:ivory)
     }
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
    if(runner){
     trail=instant?lane:mix(trail,lane,min(1,dt*4.6));close=instant?gap:mix(close,gap,min(1,dt*3))
     chaser(mix(friend?34:47,friend?104:92,close),Y(trail)+25,street,.92,friend?0:close,done)
     if(friend&&close>.35)for(let j=0;j<floor(close*4);j++){const k=instant?.4:(street*.7+j*.31)%1;heart(mix(40,108,close)+j*9,Y(trail)-28-20*k,5*(1-k*.6),rose)}
     for(let j=0;j<3;j++){
      const y=Y(j),selected=lane===j
      rect(3,y-15,25,30,ink,7);rect(5,y-13,21,26,selected?gold:'#594368',5);fitInk(j+1,15.5,y+1,18,19,selected?ink:ivory)
     }
    }
    travelers(runner?160:120,Y(pos),street,runner?.92:1,hit)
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
   const x=300-(1-q)*80+(runner?48:0)
   if(runner)chaser(finish?mix(150,62,q):mix(20,142,q),334,u,1.92,finish?0:.3,finish&&q>.85)
   travelers(x,277,u,runner?2.1:2.36,finish&&q>.85)
   const row=routeItems.slice(0,5)
   for(let k=0;k<row.length;k++){
    const off=k-(row.length-1)/2,y=52+off*off*5
    glow(300+79*off,y,60,'#ffca5e')
    ticket(300+79*off,y,34,row[k],gold)
   }
   const labelY=shelter?124:139
   rect(174,labelY-22,252,45,ink,12)
   fitInk(finish?destination:place,300,labelY,224,23,ivory)
   for(let side of [-1,1])star(300+side*146,labelY,9+sin(3*u),gold)
  }
  function preview(){
   let demo
   return (t,dt)=>{
    if(!instant&&t<2.35)return postcard(t)
    if(!demo||demo.finished())demo=trip(gameAPI(),true)
    demo.draw(t,dt)
   }
  }
  const road3={Y,panorama,road,travelers,chaser,barrier,ticket,runner,routeItems,beats,destination,friend,gift,giftArt,special:air||boat}
  return {...card,kit:{...kit,road:road3},cameo:(t,finish=false)=>finish&&paperArt?.echo?cameo(t,true):postcard(t,finish),worldInk:null,tip,goal,timed:!instant,directed:true,preview,build:api=>trip(api)}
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
   // Shoot the entire frame once at 2x resolution. All three cuts come
   // from the same exposure, including the pilots' blinks and scarves.
   let negative,frameTime=-1,frameLap=-1,frameFinish=-1
   const K='#241937',rim='#ffb05d',sides=[-1,1]
   const close=p.illustration?.pose==='near'
   function expose(t,finish){
    if(!negative&&typeof document.createElement==='function'){
     const tile=document.createElement('canvas')
     tile.width=900;tile.height=420
     const art=tile.getContext('2d')
     if(art&&art.canvas===tile&&art!==c)negative=art
    }
    if(!negative||frameTime===t&&frameLap===lap&&frameFinish===finish)return
    const dest=c
    try{
     c=negative;c.save();c.scale(2,2);c.translate(-75,-70)
     picture(t,finish)
     frameTime=t;frameLap=lap;frameFinish=finish
    }finally{c.restore();c=dest}
   }
   function picture(t,u){
    // Each restored strip advances the action. A shorter program always
    // ends with the two actual pilots in the cinema.
    const scene=lap===rounds-1?3:lap,play=smooth(u*1.35),happy=u>.15
    const flash=instant||locks===3?0:sin(PI*cap(wait/.39))
    const travel=play*play,bob=sin(2.8*t),drift=sin(.57*t)
    const hash=j=>((j*173+seed*29+j*j*97)%1151)/1151
    const px=(x,y,w,h,col)=>rect(round(x),round(y),w,h,col)
    function rivets(x,y,n,step,col){
     for(let j=0;j<n;j++)px(x+j*step,y,2,2,col)
    }
    function flyers(x,y,gap,z,dir=0){
     for(const side of sides)pilot(x+side*gap,y+side*1.5*bob,z,happy?'cheer':'idle',dir||-side,side>0)
    }
    function sunbeam(x,y,r){
     glow(x,y,3*r,'#ffcc7b');dot(x,y,r+3,'#ffe49052');dot(x,y,r,'#fffee0')
    }
    function clouds(y,col,speed){
     for(let j=0;j<10;j++){
      const x=2*round(((j*179+round(t*speed))%608-106)/2),h=y+round(47*hash(j))
      for(let k=0;k<6;k++){
       const w=15+round(46*hash(j+k*17))
       px(x+k*14,h-k%4*3,w,4,col)
       px(x+k*14-7,h+6,w,1,col)
      }
     }
    }
    function sky(){
     for(let j=0;j<92;j++){
      const x=75+j*173%450,y=74+round(hash(j)*118)
      if(j%8)px(x,y,1+j%2,1+j%2,'#ffe8d5af')
      else star(x,y,2.5+sin(t*3+j),milk)
     }
    }
    function water(y,x,colors){
     rect(75,y,450,280-y,grad(y,280,...colors))
     rect(75,y,450,2,'#ffe4b8')
     for(let j=0;j<168;j++){
      const d=hash(j),a=75+j*173%451+sin(t*2+j)*(1+d*4)
      const flash=abs(a-x)<10+47*hash(j+2)
      px(a,y+d*(279-y),round(4+d*10),1+round(d),flash?j%4?'#fff4b9':'#ffba67':j%3?'#fbffff58':'#31183c45')
     }
    }
    function rocket(x,y,v,col){
     if(v<=0||v>=1)return
     const a=1-(1-v)**3
     for(let j=0;j<22;j++){
      const b=j*PI/11,r=a*(j%2?32:48),X=x+r*cos(b),Y=y+r*sin(b)+v*v*19
      px(X,Y,3,3,col)
      if(v<.82)px(X-6*cos(b),Y-6*sin(b)-2,2,2,milk)
      if(v<.48)px(X-11*cos(b),Y-11*sin(b)-3,2,2,col)
     }
    }
    if(scene===0){
     // A little varnished speedboat crossing the light path of the sun.
     rect(75,70,450,210,grad(70,202,'#6046a5','#fc8c86','#ffe58e'))
     sunbeam(450,135,34)
     clouds(89,'#ffeaba8f',6)
     for(let j=0;j<2;j++){
      const hills=[]
      for(let k=0;k<48;k++){
       const x=70+10*k
       hills.push(x,round(185-14*hash(k+9*j)-11*cos(k*.45+j*4)+9*j))
      }
      poly(j?'#664b83':'#ba6984',70,209,...hills,540,209)
     }
     water(200,450,['#fec689','#ba6f93','#47487e','#28365c'])
     // The stripe wraps around the tapered lighthouse.
     poly('#3c305d',72,187,114,181,151,174,173,190,189,194,204,202,72,202)
     poly('#211b47',71,189,103,191,109,187,138,192,146,201,71,201)
     at(136,183,1,()=>{
      poly('#37254e',-16,0,-9,-54,9,-54,16,0)
      poly('#f3b3a2',-13,0,-7,-53,7,-53,13,0)
      poly(milk,0,0,0,-53,7,-53,13,0)
      for(let k of [0,1]){
       const y=-39+k*23,w=9+3*k
       rect(-w,y,w,10,'#ae3158');rect(0,y,w,10,'#ff5a47')
       rect(2,y-8,4,6,K)
      }
      rect(-14,-57,28,5,K);rect(-9,-71,18,14,K);rect(-6,-69,12,11,sun)
      poly(K,-14,-71,0,-81,14,-71);rect(-1,-86,2,9,K)
      glow(0,-64,20+24*flash,rim);rect(-4,-68,8,9,white)
      if(!instant)poly('#fff3ba44',5,-66,227,-85+38*sin(t),227,-51+38*sin(t),5,-62)
     })
     for(let j=0;j<5;j++){
      const x=75+(j*31+110+t*14)%450,y=88+6*j+sin(t+j)*4
      for(const d of sides)poly('#562c58',x,y,x+5*d,y-3+sin(t*5+j)*3,x+10*d,y-2+sin(t*5+j)*5,x+4*d,y,x,y+3)
     }
     const boat=299+drift*3+42*travel
     for(let j=0;j<27;j++)px(boat-108-(j*29+t*110)%189,236+j*17%27,8+j%24,2,j%2?milk:'#ffc0a2')
     at(boat,235+3*bob,1,()=>{
      flyers(0,-6+10*play-4*flash,31+14*play,1.49+.42*play)
      poly(K,-146,-29,-48,-19,58,-21,151,-43,125,2,95,13,-120,13)
      poly(grad(-22,8,'#661f46','#ac2043','#7f2043'),-140,-24,-48,-15,58,-17,143,-37,122,0,94,10,-117,10)
      poly(grad(-23,0,'#ff8941','#f35445','#cc2740'),-138,-21,-48,-14,58,-15,140,-36,126,-13,66,-5,-122,0)
      poly('#fff4b2',-139,-23,-48,-16,58,-18,144,-38,138,-29,58,-12,-48,-10,-135,-16)
      poly('#ffae4e',-124,2,76,0,125,-8,121,-2,86,4,-121,6)
      for(let j=-2;j<=2;j++){
       for(const [r,col] of [[8,K],[6,rim],[4,'#425783']])dot(j*43,-5-2*j,r,col)
       dot(j*43-1,-7-2*j,1.7,white)
       if(j<2)rivets(j*43+13,-4-2*j,4,5,rim)
      }
      for(let j=0;j<39;j++){
       const x=-135+j*6.9
       oval(x,13+2*cos(t*7+j),9,3+j%3,j%3?'#fff8cd':'#ffcc99')
       if(j%3===1)px(x,8-(t*52+j*7)%19,3,3,white)
      }
     },-.026*cos(t*2.8)-.085*travel)
    }else if(scene===1){
     // A propeller turns, the summit drops away and a comet passes.
     rect(75,70,450,210,grad(70,245,'#192158','#275496','#67ddd9','#ffd799'))
     sky();sunbeam(163,133,32)
     for(let k=0;k<3;k++){
      const x=530-((t*63+k*188+230*play)%550),y=76+k*26+14*sin(t)
      poly('#fff5c877',x,y,x+86,y-27,x+7,y+1);star(x,y,3,milk)
     }
     clouds(131,'#e2feff7f',7)
     for(let j=0;j<10;j++){
      const x=70+(j*67+670-round(t*9)%670)%670-110,y=126+round(61*hash(j))
      poly('#385388',x-88,258,x-36,y+42,x-24,y+37,x,y,x+37,y+38,x+45,y+39,x+108,258)
      poly('#7597c3',x,y,x+17,y+47,x-5,y+29,x+49,259,x+116,259)
      poly('#defff2',x-36,y+42,x-24,y+37,x,y,x+37,y+38,x+45,y+39,x+51,y+48,x+21,y+32,x+28,y+44,x+2,y+20,x-13,y+43,x-12,y+28)
     }
     for(let j=0;j<2;j++)for(let k=0;k<42;k++){
      const x=62+(k*13+546-round(t*(24+23*j))%546)%546,y=219+26*j-14*sin(k*.31)-10*hash(k)
      const col=j?'#1c2e5b':'#30618b'
      rect(x-7,round(y+12),14,59,col)
      for(let n=0;n<3;n++)poly(col,x-6-n*2,y+9*n,x,y-17+7*n,x+6+n*2,y+9*n)
     }
     for(let j=0;j<9;j++){
      const x=75+(j*87+455-round(t*96)%455)%455
      px(x,136+round(95*hash(j)),10+j%6*5,2,'#fff5c856')
     }
     const plane=300+drift*3+34*travel
     at(plane,224+6*bob-29*travel,1,()=>{
      for(let j=0;j<16;j++){
       const r=(t*90+j*8)%128
       oval(-128-r,6+3*sin(t*5+j),3+r*.09,3+r*.055,'#fffae084')
      }
      // The far wing, scarf and windscreen all sit behind the cowling.
      poly(K,14,-3,-67,-36,-17,-39,70,-10)
      poly('#df3947',14,-6,-55,-34,-17,-36,64,-10)
      flyers(-3,3+10*play-4*flash,31+8*play,1.55+.17*play,1)
      poly('#afeaffaa',66,-23,66,-49,82,-44,94,-22)
      line(66,-49,82,-44,K,3);line(82,-44,94,-22,K,3)
      line(72,-43,78,-32,white,2)
      poly(K,-152,-51,-132,-50,-96,-16,-46,-14,90,-27,129,-16,129,17,77,29,-2,24,-145,1)
      poly(grad(-30,23,'#f74f39','#ca2946','#921b43'),-148,-47,-134,-46,-98,-12,-46,-10,90,-23,126,-13,126,14,77,25,-2,20,-142,-2)
      poly('#ff6645',-147,-46,-136,-46,-100,-12,-46,-10,97,-23,98,-9,-18,0,-145,-9)
      poly(milk,-144,-23,-118,-23,-112,-16,-144,-16)
      poly(sun,-141,-8,-19,-6,99,-17,99,-11,-19,-1,-139,-5)
      rect(102,-23,24,45,K,9);rect(106,-21,15,41,'#6b6787',5);rect(106,-13,15,5,milk)
      for(let k=0;k<7;k++)rect(55+6*k,-5,3,12,K,2)
      rect(120,-4,16,7,K)
      oval(134,0,8,49,'#fffae045')
      const span=47*cos(21*t)
      line(134,-span,134,span,'#fff0b4db',5)
      dot(134,0,9,K);dot(135,-1,6,sun)
      poly(K,-36,7,42,4,7,43,-90,43)
      poly(grad(8,40,'#f95142','#e43845','#b52242'),-35,10,33,8,5,40,-80,40)
      poly(milk,-61,28,17,26,11,33,-69,34)
      rivets(-31,14,10,6,rim);rivets(53,17,8,6,'#ff7948')
      rect(108,-7,11,3,'#a69eb6')
      line(106,11,117,11,'#403862',3)
      rect(-136,-37,9,3,rim)
      star(-103,-1,9,milk)
     },-.05*cos(t*2.8)-.13*travel)
    }else if(scene===2){
     rect(75,70,450,210,grad(70,250,'#331955','#9e407c','#ff9772','#ffdc7a'))
     sky();sunbeam(303,137,49)
     for(let j=0;j<22;j++){
      const x=71+j*22,y=187+floor(39*hash(j))
      rect(x,y,23,69,'#68305e');rivets(x+2,y+9,3,7,rim)
     }
     for(const d of sides)at(300+d*172,233,1,()=>{
      rect(-1,-138,2,44,K);dot(0,-130,4,sun)
      for(let k=0;k<4;k++){
       const y=-98+k*26,w=18+k*6
       rect(-w,y,2*w,29,K);rect(-w+4,y+6,2*w-8,17,'#de4c46')
       for(let j=8-w;j<w-7;j+=9)rect(j,y+8,5,12,sun)
       poly(K,-w-14,y-4,-w,y-3,0,y-19,w,y-3,w+14,y-4,w,y+4,-w,y+4)
       poly('#5a2454',-w-5,y-1,0,y-16,0,y-12,w-10,y-1)
       rect(-w,y+3,w*2,2,rim)
       for(let j=3-w;j<w-4;j+=6)rect(j,y+5,2,3,'#a83848')
       for(const side of sides)dot((w+8)*side,y+5,3,sun)
      }
     })
     water(232,300,['#bf5271','#492557'])
     function lamp(x,y,s){
      at(round(x),round(y),s,()=>{
       glow(0,0,42,'#ff9637')
       rect(-6,-17,12,34,K)
       rect(-13,-14,26,28,'#e13a3c',7)
       rect(-10,-14,20,28,'#ff943d',7);rect(-6,-14,12,28,sun,6)
       rect(-2,-12,4,24,milk);rect(-5,14,10,2,sun)
       for(let j=-2;j<=2;j++)rect(-11,j*5,22,1,'#f57d2c8c')
       rect(-3,17,6,3,rim);rect(-1,19,2,5,'#ef4147')
      })
     }
     for(let j=0;j<21;j++)lamp(80+(j*173)%447+5*sin(t+j),228-(j*43+t*(8+j%7))%174,.23+hash(j)*.48)
     rect(75,247,450,33,K);rect(75,247,450,5,'#b4404d');rect(75,252,450,3,rim)
     for(let k=0;k<12;k++)rect(79+k*40,260,35,20,'#682144')
     flyers(300,252,145-74*play,2.1)
     lamp(300,200-88*play+4*bob-9*flash,1.42+.09*flash)
     for(const d of sides)lamp(300+d*198,147+5*sin(t+d)-37*play,1.06)
    }else{
     // Back in the auditorium. Only an explicit close pose brings the
     // two pilots shoulder to shoulder. Otherwise they wave at the finale.
     rect(75,70,450,210,grad(70,233,'#221246','#574089','#fa7484','#ffd887'))
     sky()
     for(let j=0;j<29;j++){
      const x=73+j*16,y=143+floor(hash(j)*49)
      rect(x,y,17,91,'#432055');rect(x+5,y-4,7,5,K)
      for(let h=0;h<7;h++)px(x+3+7*(h%2),y+5+floor(h/2)*10,4,5,(h+j)%4?'#b34c77':sun)
     }
     for(const d of sides){
      rocket(300+d*151,122+9*d,u?cap(u*1.08+.05*d):.17+.35*(1+sin(1.7*t+d)),d>0?sun:'#89ffee')
      rocket(300+d*92,100,u?cap(1.18*u-.35):.39+.2*sin(2*t+d),milk)
     }
     function seat(x,y,w){
      rect(x-w,y,2*w,105,K,24)
      rect(x-w+3,y+3,2*w-6,100,grad(y,y+82,'#f5756f','#b52449','#53173f'),21)
      rect(x-w+9,y+8,2*w-18,96,grad(y,y+93,'#cd3954','#771545','#481535'),16)
      rect(x-w+14,y+6,2*w-28,2,'#ffb06b')
      for(let j=0;j<2*w-42;j+=6)rect(x-w+21+j,y+11,3,1,'#ff997a')
      for(const d of sides){
       dot(x+d*(w-19),y+26,4,'#611238');dot(x+d*(w-19),y+25,2,rim)
      }
     }
     for(let j=-2;j<=2;j++)seat(300+j*105,201+abs(j)*6,53)
     seat(300,184,140)
     const lean=close?play:0
     for(const d of sides){
      const x=300+d*(146-68*play-25*lean)
      at(x,276+4*d*lean,2.48,()=>{
       castSprites.fly(0,0,1,'home',-d,d>0,{stride:0,hello:close?0:play*(.64+.34*sin(8*t)),touch:lean,rest:lean})
      },-d*lean*.095)
     }
     for(let j=-2;j<=2;j++)seat(300+j*121,260+abs(j)*3,61)
     // A striped carton in the near row frames each side of the screen.
     for(const d of sides)at(300+d*191,247,1,()=>{
      for(let j=0;j<18;j++){
       const x=j*7%35-14,y=-7*floor(j/5)-4*hash(j)+5
       dot(x,y,6,'#bb5437');dot(x,y-1,5,sun);dot(x-2,y-3,3,milk)
      }
      poly(K,-24,-9,24,-9,18,35,-18,35)
      poly('#ffdf94',-21,-6,21,-6,16,34,-16,34)
      for(let j=-2;j<=2;j++)poly('#eb3549',8*j-3,-6,8*j+3,-6,6*j+2,34,6*j-2,34)
      rect(-22,-8,44,5,milk)
      dot(0,10,10,'#971d40');star(0,10,6,sun)
     },-d*.09)
     const y=119+bob*3-14*play
     glow(300,y,44,'#ffb837')
     if(close&&happy){heart(300,y,5,K);heart(300,y,4.3,ruby)}
     else prop(300,y,59+12*flash,.08*drift,t)
     for(const d of sides)star(300+d*36,y+d*6,5+cos(t*4),milk)
    }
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
    const finish=show?(instant?1:round(24*cap(1-wait/1.61))/24):0
    expose(film,finish)
    // Velvet side curtains drawn back with braided tiebacks. Leave the
    // central edge of the gate dark to isolate the timing marks.
    rect(0,0,600,360,'#231333b3')
    for(const side of sides)at(side<0?0:600,0,side<0?1:-1,()=>{
     for(let j=0;j<4;j++){
      const x=64-19*j,b=42-12*j
      poly('#451538',0,0,x+4,0,b+6,191,x+17,360,0,360)
      poly(grad(0,360,'#661333','#d0354b','#8b153d','#cd2847','#5c1539'),x-25,0,x,0,b,191,x+12,360,x-16,360,b-16,191)
      poly('#ff836f6b',x-6,0,x-3,0,b-2,191,x+8,360,x+3,360,b-5,191)
      poly('#4113369c',x-19,0,x-10,0,b-8,191,x-3,360,x-11,360,b-13,191)
     }
     for(let n=0;n<2;n++){
      const y=184+n*7
      line(0,y+7,42,y,'#5b1a3c',9);line(0,y+6,42,y,'#de7a34',6);line(0,y+5,42,y,sun,3)
      for(let j=0;j<6;j++)line(6*j,y+4-j,6*j+3,y+7-j,milk,1)
     }
     line(42,187,49,213,rim,2)
     poly('#611936',49,204,58,236,39,236)
     poly('#d87737',49,207,56,234,41,234)
     poly(sun,48,207,50,234,44,234)
     dot(49,212,6,'#79233e');dot(49,211,4,sun);dot(48,210,2,milk)
    },0,1)
    rect(57,51,486,248,show?gold:'#774059',16)
    rect(59,53,482,244,night,14)
    for(let k=0;k<23;k++)for(const y of [58,284])rect(77+k*20,y,8,7,show?sun:milk,2)
    const mid=175,hot=active()%3
    for(let j=0;j<3;j++){
     const x=75+150*j,lit=instant||j===hot
     const fixed=show||(!instant&&(j+3-[0,2,1,0][lap])%3<locks)
     const offset=fixed?0:instant?j===correct()?0:(j%2?-42:52):lit?shift():j%2?-57:49
     c.save();c.beginPath();c.rect(x,70,150,210);c.clip()
     rect(x,70,150,210,night)
     if(negative){
      c.imageSmoothingEnabled=false
      c.drawImage(negative.canvas,300*j,0,300,420,x,70+offset,150,210)
     }else{
      c.save();c.translate(0,offset);picture(film,finish);c.restore()
     }
     if(offset)for(let k=0;k<7;k++)rect(x+11+20*k,offset>0?56+offset:286+offset,9,8,'#ebe1ff77',2)
     if(!lit&&!fixed)rect(x,70,150,210,'#24193475')
     c.restore()
     if(show)continue
     if(!instant&&fixed){star(x+75,89,12,night);star(x+75,89,9,gold);continue}
     if(!lit)continue
     const aligned=!instant&&!error&&ready()
     const edge=aligned?gold:instant?milk:pool
     for(const d of [0,1]){
      rect(x+147*d,70,3,210,edge);rect(x,70+207*d,150,3,edge)
      const a=d?x+150:x,b=d?-1:1,y=mid+offset
      const w=instant?13:gap()
      rect(d?a-13:a,mid-w,13,w*2,night)
      rect(d?a-10:a,mid-w+3,10,w*2-6,gold)
      for(const h of [13,9])poly(h===13?night:white,a+b*(h===13?1:5),y,a+b*(h+10),y-h,a+b*(h+10),y+h)
     }
     if(instant){dot(x+75,90,15,night);fitInk(j+1,x+75,90,24,19,milk)}
    }
    rect(66,5,468,44,'#bd6d58',15);rect(67,6,466,42,night,14)
    for(const x of [78,522]){dot(x,27,3,rim);dot(x,26,1.5,milk)}
    rect(298,16,2,22,plum)
    fitInk(place,188,27,206,20,milk);fitInk('Reel '+(lap+1)+' / '+rounds,361,27,117,20,sun)
    for(let j=0;j<3;j++)star(441+j*33,27,10,j<locks?gold:'#70516d')
    const title=show?'Scene restored!':error?'Try again':instant?cue:ready()?'Tap now!':wait?'Locked!':'Line up the arrows'
    rect(91,301,418,50,show||!instant&&!error&&ready()?gold:'#9a4460',16)
    rect(93,303,414,46,night,14)
    if(!instant)for(const d of sides)for(let k=0;k<3;k++){
     const x=300+d*(190-5*k)
     rect(x,318+2*k,2,16-4*k,k?plum:rim)
    }
    fitInk(title,300,326,388,23,show||!instant&&!error&&ready()?gold:milk)
   }
   return {tap,key,draw,solvedView:draw,finished:()=>complete}
  }
  function preview(){
   let demo
   return (t,dt)=>{
    // The preview opens on the seats, as the playable memory does.
    if(t<2.32&&!instant)return cameo(t)
    if(!demo||demo.finished())demo=projector(gameAPI(),true)
    stage(g.id,t,i,0,paperArt?.sky);worldInk(t)
    demo.draw(t,dt)
   }
  }
  return {...card,tip:cue,goal:help,timed:!instant,directed:true,preview,build:api=>projector(api)}
 }

 // A sequence is a small scripted adventure. Only these five controls
 // interpret model data. Every frame, input and transition runs locally.

 // A route about a hurried dash or sudden change can use moving goals.
 // Both branches are keyboard playable, with still targets in quiet mode.
 const chase=mode==='sequence'&&p.illustration?.pose&&p.challenge?.twist==='rhythm'&&
   p.sequence?.steps?.every(step=>['collect','guide','time'].includes(step.gesture))
 if(mode==='sequence'&&p.sequence?.version===2&&!chase){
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
  const props=steps.map(k=>makeSceneInk(k.item,k.color,sceneMotif(k,m.body))?.prop)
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
    stage(g.id,t,i,0,paperArt?.sky);worldInk(t)
    c.save();game.draw(clock,dt);c.restore();clock+=dt
   }
  }
  return {...card,tip,goal,timed,directed:true,preview,build:api=>quest(api)}
 }

 // A sequence is a small scripted adventure. Only these five controls
 // interpret model data. Every frame, input and transition runs locally.
 if(mode==='sequence'&&p.sequence){
  const {objective}=p.sequence
  const steps=p.sequence.steps.map((step,j)=>j?step:{...step,item:p.item,color:p.color,name:p.name})
  const controls={
   collect:'Pick the matching keepsake.',
   guide:'Tap the glowing stops in order, or drag through them.',
   time:'Tap when the object swings into the gold ring.',
   mend:'Tap two pieces to swap them.',
   share:'Drag the cut until both plates match. Tap Split.'
  }
  if(!Array.isArray(steps)||steps.length<2||steps.length>3||
    steps.some(k=>!k||typeof k.action!=='string'||typeof k.name!=='string'))return card
  const props=steps.map(k=>makeSceneInk(k.item,k.color,sceneMotif(k,m.body))?.prop)
  if(props.some(x=>!x)||steps.some(k=>!Object.hasOwn(controls,k.gesture)))return card
  const staged=!!p.illustration?.pose
  if(staged)Object.assign(controls,{
   collect:instant?'Find the item twice.':'Tap the item. Track it through the shuffle and tap again.',
   guide:'Tap the numbered gate leading to the star.',
   time:instant?'Tap the centered object twice.':'Tap as the item enters each gold ring.'
  })
  const length=steps.length,tip=objective
  const goal=steps.map((k,j)=>(j+1)+'. '+k.action+' · '+controls[k.gesture]).join(' ')+(staged?' Use arrows and Enter, or tap.':'')
  const timed=staged?!instant&&steps.some(k=>!['mend','share'].includes(k.gesture)):steps.some(k=>k.gesture==='time')
  function quest(api,auto=false){
   let j=0,step,art,verb,child,age=0,cleared=false,pause=0,focus=0,wrong=0,hint='',failures=0
   let path=[],node=0,swing=0,X=0,Y=0,caughtX=0,caughtY=0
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
     if(done)check(x,31,.85)
     else fitInk(k+1,x,31,21,18,k===j?base:milk)
    }
   }
   let board
   // A generated chapter uses the same memory, art and input in preview
   // and play. One missed turn never erases an earlier chapter.
   function challenge(){
    const level=p.challenge,pace={relaxed:0,steady:1,brisk:2}[level?.pace]??1
    const rounds=level?.rounds||3,tempo=level?.twist==='rhythm'
    const seed=Array.from(step.name+objective+place).reduce((a,b)=>(a*31+b.codePointAt(0))>>>0,j+1)
    const staticPlay=instant||api.easy
    const collecting=verb==='collect',guide=verb==='guide'
    const lanes=guide?2:3
    const help=()=>staticPlay||failures>=2
    let turn=0,elapsed=0,limit=0,error='',picked=-1,answer=0,swaps=[],crossings=[]
    let trip=0,phase=0
    const middle=n=>121+179*n,row=n=>119+126*n
    const first=(seed%3),total=guide?(staticPlay?2:rounds):2
    const speed=()=>[1.15,.94,.78][pace]+.22*failures
    const ringX=()=>300+(turn?104:-104),arc=x=>220-89*((x-300)/228)**2
    const aligned=()=>abs(X-ringX())<=min(55,47-4*pace+7*failures)
    const span=()=>[2.55,2.23,2.03][pace]+failures*.38-(tempo&&turn ? .24 : 0)
    function setup(){
     elapsed=limit=0;error='';picked=-1;focus=-1
     if(collecting){
      answer=(first+failures)%3
      swaps=[]
      if(turn){
       // The unseen card changes slots in the first exchange. Other
       // exchanges can include either neighbour, including two decoys.
       for(let n=0;n<(help()?1:rounds);n++){
        const a=n?(seed+failures+floor(n/2))%2:answer===1?seed%2:min(answer,1)
        swaps.push(a)
        if(answer===a||answer===a+1)answer=2*a+1-answer
       }
       if(answer===(first+failures)%3){
        const a=min(answer,1);swaps.push(a);answer=2*a+1-answer
       }
       if(!help())limit=swaps.length*speed()+8-pace
      }
     }else if(guide){
      // At each bridge the two lanes cross without a junction.
      answer=(seed+floor(turn/2)+turn+failures)%2
      crossings=help()?[]:turn===0?[.5]:turn===1?[.29,.71]:
       (turn+seed)%2?[.25,.5,.75]:[.64]
      if(turn&&!help())limit=12-pace*2
     }else{
      answer=(first+turn+failures)%3
      X=300-228*cos(phase);Y=arc(X)
      if(!help())limit=span()*3
     }
     say(prompt())
    }
    const swapping=()=>collecting&&turn&&!staticPlay&&elapsed<swaps.length*speed()
    function prompt(){
     if(cleared)return step.name+' ✓'
     if(error)return error+' · Try again'
     if(collecting)return swapping()?'Follow the card':(turn&&!help()?'Where is ':'Tap ')+step.name+(turn&&!help()?'?':'')
     if(guide)return trip?'On the right track!':'Tap the gate that leads to the star'
     return help()?'Tap the centered '+step.name:aligned()?'Tap now!':'Tap when the ring lights up'
    }
    function fail(why,q){
     error=why;picked=q
     say(why+'. Tap Try again or press Enter.')
    }
    function choose(q){
     if(cleared||error||swapping()||trip)return
     const moving=!guide&&!collecting&&!help()
     if(moving?!aligned():q!==answer){
      fail(collecting?'Wrong card':guide?'Dead end':moving?'Outside the ring':'Off center',q)
      return
     }
     if(guide&&!staticPlay){trip=.001;return}
     next(guide?524:moving?X:middle(q),guide?row(answer^(crossings.length%2)):moving?Y:181)
    }
    function next(x,y){
     if(turn+1===total){finish(x,y);return}
     api.fx(x,y,sun)
     turn++;setup()
    }
    function retry(){
     failures++;phase=0
     if(collecting)turn=0
     setup()
    }
    function tap(x,y){
     if(error){
      if(x>=80&&x<=520&&y>=290)retry()
      return
     }
     if(!guide&&!collecting&&!help()){choose(-1);return}
     if(guide){
      if(x>232||x<55)return
      for(let n=0;n<2;n++)if(abs(y-row(n))<59)choose(n)
     }else if(y>=72&&y<=291){
      for(let n=0;n<3;n++)if(abs(x-middle(n))<85)choose(n)
     }
    }
    function key(k){
     if(k===' '||k==='Enter'){
      if(error)retry()
      else if(!collecting&&!guide&&!help()||focus>=0)choose(focus)
      else focus=0
     }else if(/^[123]$/.test(k)&&+k<=lanes){
      if(!error&&(collecting||guide||help()))choose(+k-1)
     }else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k)){
      const sign=k==='ArrowLeft'||k==='ArrowUp'?-1:1
      focus=focus<0?(sign<0?lanes-1:0):(focus+lanes+sign)%lanes
     }else return false
     return true
    }
    function badge(n,x,y,lit){
     const edge=picked===n?ruby:focus===n?pool:lit?sun:milk
     dot(x,y,24,base);dot(x,y,20,edge);fitInk(n+1,x,y,29,24,base)
    }
    function cards(){
     const start=(first+failures)%3
     const position=[0,1,2],lift=[0,0,0]
     if(turn&&!staticPlay){
      for(let i=0;i<swaps.length;i++){
       const a=swaps[i],s=elapsed/speed()-i
       if(s<=0)break
       const u=position.indexOf(a),v=position.indexOf(a+1)
       position[u]+=smooth(s);position[v]-=smooth(s)
       if(s<1){lift[u]=-57*sin(PI*s);lift[v]=-lift[u]}
      }
     }
     for(const n of [0,1,2].sort((a,b)=>lift[a]-lift[b])){
      const x=middle(staticPlay?turn?(n+3+answer-start)%3:n:position[n]),y=181+lift[n]
      const face=n===start?j:length===3?(j+(n+3-start)%3)%3:1-j
      const found=face===j,lit=found&&(error||cleared||!turn||help()||auto&&!swapping()&&elapsed>swaps.length*speed()+.45)
      const back=turn&&!help()&&!error&&!cleared
      const side=lit?sun:milk
      oval(x,279,62,9,'#36173f66')
      rect(x-75,y-82,150,166,base,18);rect(x-70,y-77,140,155,side,15)
      rect(x-65,y-72,130,144,back?grad(y-72,y+72,'#793877','#392b67'):grad(y-72,y+72,'#804376','#f88578','#ffc977'),12)
      if(back){
       for(let d of [-1,1])for(let h of [-1,1])star(x+49*d,y+56*h,6,'#f5b5c8')
       poly('#ba5591',x,y-57,x+50,y,x,y+57,x-50,y)
       poly(plum,x,y-49,x+42,y,x,y+49,x-42,y)
       star(x,y,30,sun);star(x,y,20,milk)
      }else{
       glow(x,y,56,lit?'#ffc25b':'#ffe5ba')
       props[face](x,y,101)
      }
     }
     if(!swapping())for(let n=0;n<3;n++)badge(n,middle(n),257,n===answer&&(cleared||!!error))
    }
    function bridges(){
     const end=answer^(crossings.length%2)
     let track
     const reveal=trip||error||cleared||failures>=2||auto&&elapsed>.9
     for(let n=0;n<2;n++){
      const y=row(n)
      line(64,182,147,y,base,22);line(64,182,147,y,milk,12)
     }
     // Draw whole roads separately so each overpass has an unbroken
     // dark edge. Dashed centerlines stay legible in monochrome.
     for(let n=0;n<2;n++){
      const points=[[145,row(n)]]
      for(let h=0;h<crossings.length;h++){
       const x=145+379*crossings[h]
       points.push([x-39,row(n^(h%2))],[x+39,row(n^((h+1)%2))])
      }
      points.push([524,row(n^(crossings.length%2))])
      if(n===answer)track=points
      const col=reveal&&answer===n?sun:picked===n?ruby:pool
      for(const [width,color] of [[30,base],[20,col],[12,base]]){
       for(let h=1;h<points.length;h++)line(...points[h-1],...points[h],color,width)
      }
      for(let h=1;h<points.length;h++){
       const [a,b]=points[h-1],[x,y]=points[h]
       const dots=round(Math.hypot(x-a,y-b)/16)
       for(let d=0;d<dots;d++)dot(mix(a,x,d/dots),mix(b,y,d/dots),2.6,milk)
      }
     }
     for(let n=0;n<2;n++){
      const y=row(n),lit=reveal&&n===answer
      rect(101,y-38,88,76,base,19)
      rect(106,y-33,78,66,lit||focus===n?sun:plum,14)
      badge(n,145,y,lit)
      if(n===end)glow(524,y,58,'#ffb431')
      dot(524,y,38,base);dot(524,y,33,n===end?sun:ruby)
      if(n===end)star(524,y,24,base)
      else for(let d of [-1,1])line(511,y-13*d,537,y+13*d,base,10)
     }
     let x=cleared?524:54,y=cleared?row(end):182
     if(trip){
      track.unshift([54,182])
      x=mix(54,524,smooth(trip))
      for(let h=1;h<track.length;h++){
       const [a,b]=track[h-1],[u,v]=track[h]
       if(x<=u){y=mix(b,v,(x-a)/(u-a));break}
      }
     }
     dot(x,y,46,base);dot(x,y,41,milk);art(x,y,78)
    }
    function ring(x,y,r,lit){
     for(const [w,k] of [[15,base],[8,lit?sun:milk]]){
      c.beginPath();c.arc(x,y,r,0,2*PI);c.strokeStyle=k;c.lineWidth=w;c.stroke()
     }
     for(let n=0;n<12;n++)dot(x+r*cos(n*PI/6),y+r*sin(n*PI/6),2,base)
    }
    function clockwork(){
     if(help()){
      for(let n=0;n<3;n++){
       const x=middle(n),y=181
       ring(x,y,57,true)
       art(x,y+(n===answer?0:(n+turn)%2?-58:58),76)
       badge(n,x,277,n===answer&&(error||cleared||auto&&elapsed>.7))
      }
      return
     }
     const x=ringX(),y=arc(x),ready=aligned()&&!error
     for(let n=0;n<=38;n++){
      const a=72+12*n
      dot(a,arc(a),5,base);dot(a,arc(a),2,milk)
     }
     for(const d of [-1,1]){
      const a=300+d*104,b=arc(a)
      if(a===x){
       glow(x,y,87,ready?'#ffcc55':'#ff8255')
       dot(x,y,55,ready?sun:plum)
       ring(x,y,55,true)
      }else{
       dot(a,b,32,base);dot(a,b,26,turn?pool:plum)
       if(turn)check(a,b,1.8)
       else fitInk('2',a,b,37,26,milk)
      }
      pilot(300+d*231,285,1.8,cleared?'cheer':'idle',-d,d>0)
     }
     if(ready)for(let d of [-1,1])star(x+d*74,y,13,milk)
     line(300,63,X,Y,base,9);line(300,63,X,Y,sun,4)
     dot(300,66,12,base);dot(300,66,7,sun)
     art(X,Y,84,.12*(X-300)/228,elapsed)

    }
    function draw(dt){
     if(trip){
      trip+=dt/(.69+crossings.length*.11)
      if(trip>=1){trip=0;next(524,row(answer^(crossings.length%2)))}
     }else if(!cleared&&!error){
      elapsed+=dt
      if(!collecting&&!guide&&!help()){
       phase+=PI*dt/span()
       X=300-228*cos(phase);Y=arc(X)
      }
      if(limit&&elapsed>=limit)fail('Time up',-1)
      else if(auto&&dt){
       if(collecting&&elapsed>(turn?swaps.length*speed()+.89:1.14))choose(answer)
       else if(guide&&elapsed>1.38)choose(answer)
       else if(!guide&&!collecting&&(help()?elapsed>1.22:aligned()&&(abs(X-ringX())<18||dt>.065)))choose(answer)
      }
     }
     if(collecting)cards()
     else if(guide)bridges()
     else clockwork()
     const cue=prompt(),lit=!guide&&!collecting&&!help()&&aligned()
     if(error){
      rect(80,290,440,64,base,17);rect(85,295,430,54,sun,14)
      fitInk(cue,300,322,413,25,base)
     }else{
      rect(22,303,556,49,base,14)
      rect(28,309,86,37,plum,10)
      fitInk((turn+1)+' / '+total,71,327,76,21,milk)
      fitInk(cue,342,327,437,23,lit||cleared?sun:milk)
      if(limit&&!cleared&&!trip){
       const remaining=cap(1-elapsed/limit)
       rect(36,298,528,8,base,4);rect(36,298,528*remaining,8,remaining<.25?ruby:sun,4)
      }
     }
     if(!error&&!cleared&&(help()||guide||collecting))say(cue)
    }
    setup()
    return {tap,key,draw}
   }
   function begin(){
    step=steps[j];art=props[j];verb=step.gesture
    child=null;age=focus=wrong=failures=pause=node=0;cleared=false
    board=null
    if(staged&&verb!=='mend'&&verb!=='share'){board=challenge();return}
    const instruction=verb==='collect'?'Tap '+step.name+'.':controls[verb]
    say(instruction)
    if(verb==='mend'||verb==='share'){
     const plan={...p,...step,challenge:null,sequence:null,mode:verb==='mend'?'repair':'share',count:2}
     child=directGame(g,{...m,plan}).build({...api,quest:true,auto,win:()=>finish(300,175)})
    }
    if(verb==='guide'){
     const k=(j%2?1:-1)
     path=[[80,182],[226,180+70*k],[376,180-66*k],[521,185]]
    }
   }
   function finish(x,y){
    if(cleared)return
    caughtX=x;caughtY=y;cleared=true;pause=0
    if(!child)api.fx(x,y,sun)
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
    if(board)return board.tap(x,y)
    if(child){child.tap(x,y);return}
    if(verb==='collect'){
     for(let q=0;q<length;q++)if(abs(x-center(q))<85&&y>=80&&y<=293)choose(focus=q)
    }else if(verb==='guide')move(x,y)
    else if(timedHit())finish(X,Y)
    else{miss();say('Watch for the gold glow.')}
   }
   function move(x,y){
    if(cleared)return
    if(board)return
    if(child){child.move(x,y);return}
    if(verb==='guide'){
     const [A,B]=path[node+1]
     if(Math.hypot(x-A,y-B)<57)advance()
    }
   }
   function key(k){
    if(cleared)return false
    if(board)return board.key(k)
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
     if(lit)star(x,y,13+2*sin(age*5),milk)
     else if(q<node)check(x,y,1.28)
     else if(q>node)fitInk(q,x,y,24,20,milk)
    }
    const [x,y]=path[node]
    glow(x,y,51,'#ffbc38');art(x,y,84,0,age)
    for(const d of [-1,1]){
     const X=300+215*d
     oval(X,315,39,7,'#351d417a')
     pilot(X,310,1.45,cleared?'cheer':d>0?'idle':'throw',-d,d>0)
    }
    if(!cleared&&auto&&age>.83*(node+1))advance()
   }
   function pendulum(){
    if(!cleared){
     swing=instant?[-.8,-.42,0,0,.42,.8,.42,0,0,-.42][floor(age*2.6)%10]:sin(age*(1.84-.15*min(4,failures))-PI/2)
     X=300+swing*193;Y=232-94*swing*swing
    }
    const ready=timedHit()
    line(300,67,X,Y,base,9);line(300,67,X,Y,sun,4)
    dot(300,67,13,base);dot(300,67,8,sun)
    glow(300,232,95,ready?'#ffcc47':'#d55b9a')
    dot(300,232,59,base);dot(300,232,54,ready?sun:plum);dot(300,232,44,base)
    for(let q=0;q<12;q++)dot(300+49*cos(q*PI/6),232+49*sin(q*PI/6),3,milk)
    if(ready)for(let d of [-1,1])star(300+d*77,232,13,sun)
    art(X,Y,97,swing*.18,age)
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
     if(pause>(staged?(instant?0:.53):.93)&&j+1<length){j++;begin()}
    }else age+=dt
    wrong=max(0,wrong-dt)
    if(board)board.draw(dt)
    else if(child)child.draw(t,dt)
    else if(verb==='collect')shelf()
    else if(verb==='guide')route()
    else pendulum()
    banner()
    if(!child&&!board){
     rect(150,307,300,40,base,10);rect(154,311,292,32,plum,7)
     fitInk(place,300,327,244,20,milk)
     for(const d of [-1,1])star(300+132*d,327,6,sun)
    }
    if(cleared&&!child)stardust(caughtX,caughtY,instant?0:t,19,64,53)
   }
   begin()
   return {tap,move,draw,key,solvedView:draw,done:()=>cleared&&j+1===length&&pause>.86}
  }
  function preview(){
   let game,clock=0
   return (t,dt)=>{
    if(t<2.7&&!instant)return cameo(t)
    if(!game||(staged?game.done():clock>length*4.1)){game=quest(gameAPI(),true);clock=0}
    stage(g.id,t,i,0,paperArt?.sky);worldInk(t)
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
  let lap=0,idle=0,misses=0,rest=0,feedback=0
  function miss(message){
   misses++;feedback=.72
   api.say(message)
  }
  // Enamel signs with a stepped brass lip and a dark, high-contrast face.
  function plaque(x,y,w,h,face=base){
   rect(x,y+2,w,h,base,9)
   rect(x,y,w,h-1,base,9)
   rect(x+3,y+3,w-6,h-6,'#b96354',6)
   rect(x+3,y+3,w-6,4,sun,2)
   rect(x+5,y+5,w-10,h-10,face,5)
   rect(x+10,y+3,18,2,milk)
  }
  const hint=()=>api.easy||misses>=2||idle>4+pace
  function restart(){
   lap++;feedback=rest=idle=misses=winAge=t=cue=0
   if(find){clue=0;hideClue()}
   else if(repair)shuffle()
   else deal()
   api.say(instruction)
  }
  function win(a,b){
   if(won||rest)return
   api.fx(a,b,sun)
   if(lap+1<rounds&&!(auto&&!api.quest)){rest=instant ? .24:.66;api.say('Round '+(lap+1)+' complete!');return}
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
    const mark=makeSceneInk(detail.item,detail.color,sceneMotif(detail))
    if(mark)clues.push([detail.item,trimLabel(detail.source,18),mark.prop,mark.symbol])
   }
   for(const q of [['🔑','key'],['🌷','flower'],['🎟','ticket'],['📷','camera'],['🌙','moon'],['⭐','star']])
    if(q[0]!==symbol)clues.push(q)
  }
  let clue=0,explored=0
  const depth=()=>!ch?1:rounds===2?4:rounds===3||lap>1?3:2
  const seeking=()=>clue+1<depth()?clues[(lap*2+clue)%clues.length]:null
  function hideClue(){
   const n=(seed+lap*11+clue*5)%14
   slot=n<7?n:n+1;u=x0(slot);v=y0(slot);a=300;b=184
   explored=feedback=idle=misses=0
  }
  function target(x,y,size){
   const q=seeking()
   if(q?.[2])q[2](x,y,size)
   else if(q)pixelCharm(q[0],x,y,size,t)
   else prop(x,y,size,.06*sin(t*3),t)
  }
  const near=()=>Math.hypot(a-u,b-v)
  function search(){
   const cleared=won||rest,z=smooth(winAge/.55),assist=ch&&hint()
   const r=ch?(assist?126:108-pace*9-lap*6):115-N*6
   if(ch?.twist==='drift'&&!instant&&!cleared){
    u=x0(slot)+8*sin(t*2+slot);v=y0(slot)+6*cos(t*2+slot)
   }
   if(auto&&!instant&&!cleared){
    const s=smooth((t-.68)/.87)
    a=mix(300+191*sin(3*t),u,s);b=mix(184+75*sin(5*t),v,s)
    if(t>1.99)tap(u,v)
   }
   const h=near(),lit=h<51
   if(!cleared){
    // Leave the painted venue readable. Clipped objects only appear through
    // the glass, and dimmed pins remember the places already inspected.
    const shade=c.createRadialGradient(a,b,r*.7,a,b,r+44)
    shade.addColorStop(0,'#fff1bc3b');shade.addColorStop(.4,'#ffeaa025')
    shade.addColorStop(1,'#23163e57');rect(0,0,600,360,shade)
    c.save()
    c.beginPath();c.arc(a,b,r,0,2*PI);c.clip()
    const q=seeking()
    for(let j=0;j<15;j++)if(j!==slot){
     const x=x0(j),y=y0(j),d=Math.hypot(a-x,b-y)
     if(d>r+40)continue
     if(d<=r-22)explored|=1<<j
     const n=(seed+j)%loot.length,same=q&&loot[n]===(q[3]||q[0])
     oval(x,y+30,27,6,'#29182f70')
     if(ch?.twist==='decoy'&&(j+lap)%4===0)target(x,y,64)
     else pixelCharm(loot[(n+(same?1:0))%loot.length],x,y,66,t)
    }
    if(h<=r+54){
     glow(u,v,58,'#ffd340');target(u,v,72)
     if(ch){
      dot(u+26,v-20,15,base);dot(u+26,v-20,12,plum)
      star(u+26,v-20,10,sun)
     }
    }
    c.restore()
    if(ch)for(let j=0;j<15;j++){
     const x=x0(j),y=y0(j)
     if(Math.hypot(a-x,b-y)<r+18)continue
     if(explored&1<<j){dot(x,y,5,base);dot(x,y,2,'#bb91ae');continue}
     dot(x,y,9,base);dot(x,y,6,sun);dot(x,y,3,plum);dot(x-3,y-3,2,milk)
    }
   }
   if(cleared){
    const x=mix(u,300,z),y=mix(v,174,z)
    glow(x,y,55+z*68,'#ffe563');prop(x,y,75+z*80,0,t)
    stardust(x,y,t,17,84,60)
   }else{
    const lens=lit?'#74ffe8':sun
    at(a,b,1,()=>{
     rect(r-5,-11,47,24,base,8);rect(r+4,-7,34,16,'#ad5443',4)
     rect(r+6,-6,29,5,'#ffac66')
     for(const x of [r+6,r+33])rect(x,-9,5,20,lens)
    },a>420?PI*.75:PI*.25)
    rim(a,b,r+5,base);rim(a,b,r+2,'#b05241');rim(a,b,r,lens)
    function gleam(radius,first,last,width){
     c.beginPath();c.arc(a,b,radius,first,last)
     c.lineWidth=width;c.strokeStyle='#fff7dcbf';c.stroke()
    }
    gleam(r-7,3.45,3.92,4);gleam(r-7,4,4.15,4);gleam(r-5,.35,.72,2)
    if(ch){
     if(assist&&!lit){
      for(let j=1;j<7;j++){
       const x=mix(a,u,j/7),y=mix(b,v,j/7)
       dot(x,y,4+j*.5,base);dot(x,y,2+j*.5,sun)
      }
      rim(u,v,41,base);rim(u,v,39,sun)
     }
     plaque(28,307,544,45)
     target(60,329,36)
     fitInk(lit?'Tap to collect':'Find '+(seeking()?.[1]||name),187,329,203,20,lit?pool:sun)
     const warmth=lit?'Here!':feedback?'Try again':h<116?'Hot':h<220?'Warm':'Cold'
     rect(295,317,102,25,plum,6)
     fitInk(warmth,346,330,90,18,lit?pool:h<116?'#ffb69e':h<220?sun:'#a6edff')
     for(let j=0;j<depth();j++){
      const x=482+33*(j-(depth()-1)/2)
      dot(x,329,13,j===clue?sun:plum)
      star(x,329,10,j<clue?pool:j===clue?base:'#bc7790')
     }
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
   feedback=0
   if(held===j){
    held=-1
    if(upside.delete(tiles[j])){
     idle=misses=0;api.fx(228+(j%cols+.5)*w,133+floor(j/cols)*h,sun)
     if(tiles.every(correctAt)){win(385,194);return}
    }
    // Re-selecting an upright tile is a cancellation, not a failed swap.
    api.say(instruction);return
   }
   if(held<0){held=j;api.say(upside.has(tiles[j])?'Tap it again to turn it upright.':'Tap another piece to swap.');return}
   const from=held,keep=tiles[held]
   tiles[held]=tiles[j];tiles[j]=keep
   held=-1
   if(tiles.every(correctAt)){win(385,194);return}
   if(tiles[j]===j||tiles[from]===from){
    idle=misses=0
    for(const spot of [j,from])if(correctAt(tiles[spot],spot))
     api.fx(228+(spot%cols+.5)*w,133+floor(spot/cols)*h,pool)
    api.say(upside.has(j)&&tiles[j]===j||upside.has(from)&&tiles[from]===from?'In place! Tap the red piece twice.':instruction)
   }else if(ch)miss('Put the numbers in order, starting at the top left.')
   else api.say(instruction)
  }
  // The jigsaw is a postcard from this stop. Use a single, still crop of
  // the installed painting for every fragment and the thumbnail.
  const corners=bits.filter(k=>k.draw&&k.item!==item)
  function picture(){
   rect(-156,-118,312,236,'#ffdbad')
   rect(-150,-112,300,224,'#9e4663')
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
    if(p.challenge&&corners.length){
     const start=(seed+lap)%corners.length
     corners[start].draw(-117,-52,51)
     if(corners.length>1)corners[(start+1)%corners.length].draw(116,70,49)
    }
    prop(0,22,169)
    return
   }
   const photo=plate(i)
   if(photo){
    const sw=min(photo.width,photo.height*290/214),sh=sw*214/290
    c.drawImage(photo,(photo.width-sw)*(.25+.17*lap),(photo.height-sh)/2,sw,sh,-145,-107,290,214)
    rect(-145,-107,290,214,lap%2?'#22306065':'#78304455')
   }else rect(-145,-107,290,214,lap%2?grad(-107,107,'#20366d','#3896a2','#fad898'):grad(-107,107,'#563c7c','#db7393','#ffbc84'))
   glow(0,0,107,'#fff3a0')
   for(const d of [-1,1]){
    const x=115*d
    for(let j=0;j<4;j++)star(x+7*d*(j%2),j*43-61,3+(j+lap)%4,milk)
    const extra=corners[(seed+lap+(d===1?1:0))%max(1,corners.length)]
    if(extra?.draw&&(d<0||corners.length>1))extra.draw(x,77*d,46)
    else if(d===1&&pixels)littleSprite(x,77,3.2,0)
    else {
     star(x,78*d,15,base);star(x,78*d,12,sun)
     star(x+12,78*d-13,5,milk)
    }
   }
   prop(0,0,198)
  }
  function mend(){
   const cleared=won||rest,gap=cleared?0:4
   const next=held>=0?(upside.has(tiles[held])?held:tiles[held]):tiles.findIndex((k,j)=>!correctAt(k,j))
   if(auto&&t>cue+.41&&!cleared){
    cue=t;focus=next;swap(focus)
   }
   const count=tiles.filter(correctAt).length
   plaque(24,98,176,168)
   at(112,168,.515,picture)
   fitInk(name,112,247,155,18,sun)
   if(ch){
    label(count+' / '+tiles.length+' in place',112,79,166,cleared?pool:milk)
    const turn=held>=0?upside.has(tiles[held]):upside.size>0
    const msg=cleared?'Complete!':feedback?'Match 1 to '+tiles.length:turn?'Tap red twice':held>=0?'Pick a second tile':'Order 1 to '+tiles.length
    label(msg,112,296,190,feedback||turn?'#ffb3aa':pool)
   }
   plaque(216,62,336,260)
   for(let j=0;j<tiles.length;j++){
    let x=228+j%cols*w,y=74+floor(j/cols)*h,k=tiles[j]
    c.save();c.beginPath();c.rect(x+gap,y+gap,w-2*gap,h-2*gap);c.clip()
    const turn=upside.has(k)
    if(turn)at(x+w/2,y+h/2,1,()=>at(156-(k%cols+.5)*w,118-(floor(k/cols)+.5)*h,1,picture),PI)
    else at(x+156-k%cols*w,y+118-floor(k/cols)*h,1,picture)
    c.restore()
    if(cleared)continue
    const selected=j===held,correct=correctAt(k,j),help=ch&&hint()&&j===next
    c.strokeStyle=selected?sun:turn?ruby:correct?pool:j===focus?milk:plum
    c.lineWidth=selected?6:3;c.strokeRect(x+4,y+4,w-8,h-8)
    if(j===focus&&!selected){
     rect(x+w/2-12,y+2,24,5,milk)
     poly(milk,x+w/2-10,y+5,x+w/2+10,y+5,x+w/2,y+14)
    }
    dot(x+21,y+22,16,base);dot(x+21,y+22,14,correct?pool:base);fitInk(k+1,x+21,y+22,23,18,correct?base:milk)
    if(turn){
     dot(x+w-23,y+h-24,19,base);dot(x+w-23,y+h-24,16,'#c8294c')
     fitInk('2×',x+w-23,y+h-24,25,18,milk)
    }
    if(help){dot(x+w/2,y+h/2,18,base);rim(x+w/2,y+h/2,17+sin(4*t),sun);star(x+w/2,y+h/2,9,sun)}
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
   // Lock in the accepted balance before clearing the wider hint tolerance.
   cut=balance;feedback=0
   serving=true;parting=instant?0:.42
   idle=misses=position=0
   serveHint()
  }
  const aligned=()=>abs(position-side)<(instant ? .1 : .19-.032*pace-.015*lap+(hint() ? .23:0))
  function sprinkle(){
   if(flight)return
   if(!aligned()){
    miss(instant?'Choose the lit plate.':'Wait for the star to enter the gold ring.')
    return
   }
   feedback=0
   flight=instant ? .12:.34;dropped=position
   api.fx(300+side*207,183,sun)
  }
  function button(msg,ready){
   rect(198,292,204,52,base,10)
   rect(202,296,196,43,ready?'#1a877d':'#c76c45',7)
   rect(202,296,196,38,ready?'#67e6cc':sun,7)
   rect(210,297,180,3,'#fff7dc95')
   fitInk(msg,300,316,182,21,base)
  }
  function topping(dt){
   if(flight){
    flight=max(0,flight-dt)
    if(!flight){
     if(++served===servings){win(300,162);return}
     idle=misses=position=0;side=-side;serveHint()
    }
   }else if(!instant){
    // Bounce from the middle to the requested plate. Each missed window
    // returns quickly, with no full trip to the wrong plate in between.
    const tempo=1.77+.22*pace+.08*lap
    const phase=idle*tempo+(ch.twist==='rhythm' ? .2*sin(4*idle):0)
    position=misses>=3?side:abs(sin(phase))*side
    if(auto&&aligned())sprinkle()
   }
   const lit=aligned(),x=300+side*207
   plaque(59,58,482,49)
   line(93,82,507,82,plum,10)
   for(let j=1;j<14;j++)dot(93+j*29.57,82,3,(j-7)*side>0?milk:'#bc7991')
   for(const d of [-1,1]){
    const X=300+d*207
    dot(X,82,23,base);dot(X,82,20,d===side?lit?pool:sun:plum);dot(X,82,15,base)
    if(d===side){
     poly(base,X+51*d,104,X+75*d,104,X+63*d,125)
     poly(sun,X+55*d,106,X+71*d,106,X+63*d,119)
    }
   }
   const z=flight&&!instant?1-flight/.34:0
   const X=mix(300+207*(flight?dropped:position),x,z),Y=82+104*z
   glow(X,Y,32,'#ffd450');star(X,Y,14,sun);star(X,Y,7,milk)
   const word=side===1?'Right':'Left'
   fitInk(word+' plate',300,146,180,22,base)
   for(let j=0;j<servings;j++){
    const x=300+(j-(servings-1)/2)*40
    dot(x,190,17,base)
    star(x,190,10,j<served?pool:j===served?sun:plum)
   }
   const prompt=instant?(feedback?'Try ':'Tap ')+word.toLowerCase()+' plate':lit?'Serve now!':feedback?'Wait for gold':'Watch the star'
   button(flight?'Served!':prompt,lit||instant)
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
  function table(z){
   // Woven picnic cloth, maple cutting board and glazed ceramic.
   rect(0,175,600,185,base);rect(0,180,600,180,'#ffe0b8')
   for(let j=0;j<19;j++)rect(j*32,180,16,180,'#cf505579')
   for(let j=0;j<8;j++){
    rect(0,180+j*25,600,12,'#ca46577d')
    rect(0,180+j*25,600,2,'#fff1bd66')
   }
   oval(300,238,133,17,'#6c1e4059')
   rect(182,61,236,190,base,20)
   rect(187,65,226,181,'#963b3c',15)
   rect(187,65,226,174,'#ffd482',15)
   rect(190,69,220,167,'#db824f',12)
   rect(195,73,210,158,'#9f443b',10)
   rect(198,76,204,152,'#ffd490',8)
   for(let j=0;j<7;j++){
    const y=81+j*20
    rect(199,y,202,18,j%2?'#f5ad6c':'#ffbf7b')
    for(let k=0;k<3;k++){
     const x=201+(j*19+k*57)%153
     rect(x,y+3+k*5,27+(j+k)%5*4,2,k===2?'#ffdf9e':'#e8985f')
    }
   }
   for(const d of [-1,1]){
    const x=300+d*207,active=serving&&!parting&&!won&&!rest&&side===d
    // Keep faces clear of the serving track and the food in front of them.
    pilot(x,176,serving?mix(1.65,1.15,z):1.65,won||rest?'cheer':'idle',-d,d>0)
    oval(x,216,78,12,'#6c1e4066')
    if(active)oval(x,196,84,35,aligned()?pool:sun)
    oval(x,198,78,30,base);oval(x,198,73,25,'#c8868b')
    oval(x,192,74,25,milk);oval(x,192,65,21,'#51979d')
    oval(x,192,61,19,milk);oval(x,193,55,16,'#e5ac95')
    oval(x,196,52,13,'#ffdfb9')
    for(let k=-1;k<=1;k++)dot(x+11*k,214,2.5,'#438890')
    if((balance-.5)*d>0){
     oval(x+28*d,199,20,6,'#87355287')
     prop(x+28*d,181,45)
    }
   }
  }
  function split(dt){
   if(auto&&!instant&&!won&&!serving&&!rest){
    cut=mix(balance>.5?.27:.73,balance,smooth((t-.55)/1.35))
    if(t>2.28)tap(300,314)
   }
   if(parting){parting=max(0,parting-dt);idle=0}
   // A cut within reach snaps to the exact midpoint of the combined food.
   // Keep the unrounded input so arrows can still slide out of the notch.
   const z=serving?smooth(1-parting/.42):smooth(winAge/.55),even=close()
   const half=300+((even?balance:cut)-.5)*132,left=even?50:round(50+56*(cut-balance))
   table(z)
   for(const d of [-1,1]){
    const x=300+d*207,starter=(balance-.5)*d>0
    const n=d<0?left:100-left
    rect(x-70,232,140,51,base,9);rect(x-63,267,126,10,plum,6)
    rect(x-63,267,n*1.26,10,even?pool:sun,6)
    fitInk(n+'%',x,249,104,23,even?pool:milk)
    const dest=x-(half-300)*.2-(starter?29:15)*d
    if(!z&&d===1)continue
    at(mix(300,dest,z),mix(153,184,z)-46*sin(z*PI),1-.64*z,()=>{
     if(z){c.beginPath();c.rect(half-300,-114,d*259,228);c.clip()}
     c.save();c.globalAlpha*=.28;prop(3,5,161);c.restore()
     prop(0,0,161)
    })
   }
   if(serving){
    for(let j=0;j<served;j++){
     const d=(seed+lap+j)%2?1:-1
     const x=300+d*207+(servings===2?0:j<2?-14:14)
     star(x,176,15,base);star(x,176,11,sun)
     if(!instant&&j===served-1)stardust(x,171,t,9,41,24)
    }
    if(won||rest){
     fitInk('Shared!',300,146,172,26,base)
     for(const d of [-1,1])star(300+23*d,188,14,base)
    }else if(!parting)topping(dt)
    return
   }
   if(won||rest)return
   line(half,68,half,251,'#fff2d8ee',7)
   for(let j=0;j<18;j++)rect(half-2,69+j*10,5,7,base)
   // The handle and keyboard move on the same scale as the dashed cut.
   rect(204,254,192,19,base,8)
   for(let j=-3;j<=3;j++)rect(299+j*18,259,3,9,plum)
   const dir=cut<balance?1:-1
   for(let d of [-1,1])if(!even){
    const x=300+81*d
    poly(d===dir?sun:plum,x+7*d,263,x-4*d,256,x-4*d,270)
   }
   dot(half,262,19,base);dot(half,262,15,even?pool:sun)
   for(let d=-1;d<=1;d++)rect(half+5*d-1,255,2,14,base)
   const adjust=!even&&(missedCut||hint())
   button(adjust?(dir>0?'Slide right':'Slide left'):'Split',even)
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
    }else if(ch){
     // The first press also begins a drag. A tap on a previously revealed
     // object is a selection, while exploring a new pin is never a mistake.
     const j=round((a-86)/107)+round((b-97)/87)*5
     if((explored&1<<j)&&Math.hypot(a-x0(j),b-y0(j))<39)
      miss('Look for the gold star on '+(seeking()?.[1]||name)+'.')
    }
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
   feedback=max(0,feedback-dt)
   if(!instant)t+=dt
   if(won||rest)winAge=instant?1:winAge+dt
   else idle+=dt
   if(find)search()
   else if(repair)mend()
   else split(dt)
   if(ch&&!api.album){
    plaque(78,7,444,46,plum)
    prop(108,30,34)
    const edge=490-(rounds-1)*37-26
    fitInk(place,129+(edge-129)/2,31,edge-144,20,milk)
    rect(edge-3,18,2,24,'#efa076')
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
  const quota=claw||aim?2:3
  const target=rounds*quota
  const cue=claw?'Tap on gold to lock onto '+name+'. Tap again to grip.':guard?supper.tip:basket?'Slide under '+name+'. Avoid red crosses.':'Drag the dots under the gold arrow. Release to throw.'
  const help=claw?'Tap when the guide turns gold. Wait for the jaws to turn gold, then tap to grip. Space also works.':
   guard?supper.goal:
   basket?'Slide, tap or use arrows. Catch three per round. A red cross slows the basket briefly.':
   'The arrow shows where the hoop will be. Drag until the dots turn gold and release, or use arrows and Space. Score twice per round.'
  const drift=twist==='drift',decoy=twist==='decoy',rotate=twist==='rotation',rhythm=twist==='rhythm',trail=twist==='trail',balance=twist==='balance'
  function levels(api,auto=false){
   let score=0,stageNo=0,age=0,beat=0,done=false,pause=0,finishAge=0,hit=0,miss=0,assist=0,streak=0
   let x=300,y=110,u=389,v=225,hold=false,locked=false,drop=0,dest=300,source=300
   let dish=1,next=2,flight=0,focus=1,sticky=0,spoiled=false,snag=0,chaser=300,carry=null
   const mirror=arrangement%2?1:-1
   let shot=null,ballX=300,phase=0,last=''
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
    say(s)
   }
   function point(a,b,hint){
    if(done||pause>0)return
    score++;hit=.45;streak++
    api.fx(a,b,sun)
    if(score===target){done=true;api.win();return}
    if(score%quota===0){pause=1.06;say('Next round · '+name);return}
    say(hint||(streak>=3?'Nice streak! '+cue:cue))
   }
   function resetRound(){
    stageNo++;age=beat=phase=0
    assist=max(0,assist-1);locked=hold=false
    drop=flight=0;shot=null;dest=basket?x:300;spoiled=false;focus=dish
    say(stageNo===rounds-1?'Final round · '+cue:cue)
   }

   // A horizontal lock and a separate depth pass. Missing the second
   // window never loses the first. Both coordinates change with the prize.
   function crane(dt){
    const side=stageNo%2?-mirror:mirror
    if(!locked){
     u=300+side*(stageNo%3===1?98:68)+(arrangement%21-10)+(stageNo||drift?31*sin(age*1.8):0)
     v=230+(rotate?14*sin(age*2):0)
     x=auto&&instant?u:300-side*171*cos(pulse(beat)*.87)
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
     if(extra)extra.draw(a,b,46,0,age)
     else pixelCharm(j%2&&item!=='bear'?'🧸':j%2?'🎁':'🐰',a,b,46,instant?0:beat)
    }
    for(let j=0;j<10;j++)star(114+j*40,137+j*67%71,3,milk)
    if(decoy){
     const fake=300-side*max(85,abs(u-300))
     dot(fake,v,35,plum);prop(fake,v,57);line(fake-25,v-22,fake+25,v+22,ruby,6)
    }
    if(!drop){
     glow(u,v,62,'#ffe66f')
     prop(u,v,75,rotate?.15*sin(beat*4):0,age)
     star(u+38,v-31,14,base);star(u+38,v-31,10,sun)
     if(!locked)for(let j=0;j<8;j++){
      const top=144+11*j
      dot(x,top,5,base);dot(x,top,3,ready?sun:milk)
     }
     if(trail&&!locked)for(let j=1;j<6;j++)star(300-side*171*cos(pulse(beat-.09*j)*.87),118,7-j,sun)
    }
    const atX=locked?u:x
    rect(atX-4,96,8,y-96,base);rect(atX-2,96,3,y-96,milk)
    if(drop)prop(u,y+18,74,0,age)
    for(let d of [-1,1]){
     const w=drop?27:42
     for(let [k,s] of [[base,12],[ready?sun:milk,6]]){
      line(atX,y,atX+d*w,y+13,k,s);line(atX+d*w,y+13,atX+d*(w-10),y+39,k,s)
     }
    }
    dot(atX,y,12,base);dot(atX,y,8,ready?sun:pool)
    cardText(drop?'Got it!':!ready?'Wait for gold…':locked?'Grip now!':'Lock now!',326)
    if(done&&train&&!instant){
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
    if(auto&&!instant&&!done&&!drop&&ready&&abs(locked?y+19-v:x-u)<16)tap(300,180)
   }

   // The paw telegraphs a lane first. The real escape plate only lights
   // after that tell. A miss repeats a single dodge at a kinder speed.
   const opening=()=>.66+(rhythm&&(score+stageNo)%2?.3:decoy?.16:0)
   function dodge(dt){
    const k=score+stageNo+arrangement%6
    next=(dish+1+((k+(rotate?1:0)+(k%3===2?1:0))%2))%3
    const at=lane(dish),to=lane(next),spare=lane(3-next-dish)
    const openAt=opening()
    const window=1.16+assist*.15
    const swing=cap((beat-openAt+.3)/(window+.3))
    const open=beat>=openAt&&swing<1&&!flight&&!done&&!pause
    const z=cap(flight/.4)
    supper.backdrop(age,!!flight&&!instant)
    for(let j=0;j<3;j++){
     const a=lane(j),lit=j===next&&open
     oval(a,258,86,37,'#63264366');oval(a,248,82,39,base);oval(a,245,79,36,milk)
     oval(a,244,73,29,lit?'#ffac28':pool);oval(a,244,68,25,milk)
     if(j===focus){dot(a,282,18,base);dot(a,282,16,pool)}
     dot(a,282,13,base);fitInk(j+1,a,282,21,18,milk)
    }
    if(open){
     glow(to,227,65,'#ffb735');dot(to,230,26,base);star(to,230,17,sun)
     const left=1-(beat-openAt)/window
     rect(159,302,282,12,base,5);rect(162,305,276*cap(left),6,left<.3?ruby:sun,3)
    }
    if(trail&&open)for(let j=1;j<7;j++)dot(mix(at,to,j/7),219-55*sin(j*PI/7),3,sun)
    if(open||decoy){line(spare-10,226,spare+10,246,ruby,7);line(spare+10,226,spare-10,246,ruby,7)}
    chaser=instant?at:mix(chaser,at,min(1,dt*12))
    snag=max(0,snag-dt*2.1)
    supper.stealPose(age,chaser,at,to,z,done||pause?0:flight?1-z:snag?snag:swing,snag,done,finishAge,carry)
    if(!done&&!pause)cardText(supper.status(flight,open,snag),334,390)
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
    // Each catch changes sides. Keep the landing on that side even
    // after retries, so an idle basket cannot clear a round.
    const side=score%2?mirror:-mirror,w=instant?20:rotate?81:drift?85:45
    const land=300+side*[116,201,144,218,168][q%5]
    const pathAt=f=>cap(land+mirror*w*(1-f)*sin(q+f*(rhythm?8:4)),60,540)
    const X=pathAt(z),Y=81+z*203
    // The hazard stays in the opposite lane and arrives early enough
    // to leave time to steer back to the prize.
    const badX=300-side*(145+(instant?0:42*sin(q+z*4))),badY=129+z*226
    if(auto)slide(instant?land:X)
    x=mix(x,dest,sticky>0?cap(dt*3):1)
    const aligned=abs(x-X)<room(70)
    if(!pause&&!done){
     if((decoy||stageNo>0)&&!spoiled&&badY<319){
      dot(badX,badY,29,base);dot(badX,badY,25,ruby)
      for(let d of [-1,1])line(badX-10,badY+10*d,badX+10,badY-10*d,milk,6)
      if(badY>264&&abs(x-badX)<70){sticky=.43;spoiled=true;say('Red slows you down. Follow the glow.')}
     }
     oval(X,339,28,5,'#34183888')
     if(assist>=2&&!auto){
      for(let j=1;j<6;j++)dot(pathAt(mix(z,1,j/6)),mix(Y,276,j/6),3,sun)
      line(land-25,274,land+25,274,base,10);line(land-25,274,land+25,274,sun,5)
     }else if(Y>185){
      for(let j=Y+40;j<278;j+=13){dot(X,j,5,base);dot(X,j,3,aligned?sun:milk)}
     }
     for(let j=0;j<(trail?7:3);j++)if(Y>104+17*j)star(X+9*cos(3*beat+j),Y-24-17*j,5,milk)
     glow(X,Y,55,'#ffc839');prop(X,Y,67,.24*sin(beat*3),age)
     if(z>=1){
      if(aligned)point(X,Y)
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
     rect(-72,2,144,11,sticky>0?ruby:aligned||pause||done?sun:milk,5);heart(0,23,4,ruby)
    })
   }
   let failures=0
   const slide=z=>dest=cap(z,66,534)

   // Predict the moving ring at impact. Releasing anywhere is legal.
   const rimAt=s=>300+mirror*(157*sin(pulse(s)-1.5)+(drift?32*sin(s*2.1):0))
   function shoot(dt){
    const speed=rate()*.94,seconds=1.12
    // Advance the ring and shot together, stopping exactly at impact
    // even when a slow frame would otherwise overshoot the forecast.
    if(!pause&&!done){
     const step=shot!==null?min(dt,seconds-shot):dt
     phase+=step*speed
     if(shot!==null)shot+=step
    }
    const ring=rimAt(phase),forecast=rimAt(phase+speed*seconds)
    if(shot===null)source=300+95*sin(score*3.8)
    if(decoy&&stageNo>0){
     oval(600-ring,166,41,13,base);oval(600-ring,166,35,8,plum)
     for(let d of [-1,1])line(590-ring,166+d*10,610-ring,166-d*10,ruby,5)
    }
    if(trail)for(let j=1;j<7;j++)dot(rimAt(phase+speed*j*.15),130,3,sun)
    if(auto&&shot===null&&!done&&!pause){dest=forecast;if(beat>.98)tap(dest,181)}
    const z=shot===null?0:cap(shot/seconds),landing=shot===null?dest:ballX
    for(let q=0;q<7;q++)line(ring-44+q*15,132,ring-31+q*10,181,milk,2)
    oval(ring,133,59,24,base);oval(ring,133,55,20,ruby);oval(ring,133,47,14,plum)
    for(let j=0;j<9;j++)dot(ring+51*cos(PI*j/8),133+16*sin(PI*j/8),3,milk)
    if(shot===null&&!done&&!pause){
     const aligned=abs(landing-forecast)<room(48)
     for(let j=1;j<=11;j++){
      const k=j/11,a=mix(source,landing,k),b=mix(278,136,k)-107*sin(k*PI),r=j===11?7:3
      dot(a,b,r+2,base);dot(a,b,r,aligned?sun:milk)
     }
     dot(dest,66,10,base);dot(dest,66,6,aligned?pool:milk)
     if(aligned)star(dest,66,5,base)
     if(assist>=2){
      const x=460
      rect(x-121,309,242,37,base,10)
      fitInk(aligned?'Shoot now!':'Aim for the gold arrow',x,327,228,19,milk)
     }
     for(let [color,width] of [[base,13],[sun,7]])
      for(let d of [-1,1])line(forecast+d*13,78,forecast,92,color,width)
    }
    const px=mix(source,landing,z),py=mix(278,136,z)-107*sin(PI*z)
    pilot(source-73,325,1.88,'throw',1)
    if(!pause&&!done)prop(px,py,72-z*16,z*5.7,age)
    else if(done)prop(ring,136+142*smooth(finishAge/.78),55,finishAge*3)
    if(z>=1&&!done&&!pause){
     shot=null;beat=0
     if(abs(px-ring)<room(48))point(ring,132)
     else mistake('Aim under the gold arrow. Try again.')
    }
   }
   function tap(a,b){
    if(done||pause)return
    if(claw){
     if(drop)return
     if(!locked){
      if(abs(x-u)>=room(38)){if(!miss)mistake('Wait until the dotted line turns gold.');return}
      locked=true;beat=0;point(u,125,'Tap again when the jaws glow.')
     }else if(abs(y+19-v)<room(19)){drop=.001;api.fx(u,v)}
     else if(!miss)mistake('Still lined up. Wait for gold.')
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
     else {beat=0;mistake('Try again. Choose the gold star.')}
    }else if(basket)slide(a)
    else if(shot===null){dest=cap(a,45,555);hold=true;if(auto)up(a,b)}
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
    if(!hold||done||pause||shot!==null)return
    hold=false;dest=cap(a,45,555)
    ballX=dest;shot=0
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
    if(instant&&auto){
     // Freeze the demo on the cue the player is looking for.
     dt=0
     if(guard)beat=opening()+.2
     if(basket)beat=1.1
    }
    age+=dt
    if(done)finishAge+=dt
    else if(pause>0){pause=max(0,pause-dt);if(!pause)resetRound()}
    else beat+=dt*rate()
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
    if(instant)t=0
    stage(g.id,t,i,0,paperArt?.sky);worldInk(t)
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
   if(!held){glow(tx,237,60,'#ffe66f');star(tx+37,213,8,milk);prop(tx,238,69,0,t)}
   rect(x-5,100,10,h-99,base);rect(x-2,100,3,h-99,milk)
   if(!drop)for(let a=h+29;a<218;a+=11)dot(x,a,3,abs(x-tx)<reach()?sun:'#e1fefa80')
   if(held)prop(tx,h+21,69,0,t)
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
    glow(X,Y,62,'#ffd24b');prop(X,Y,65,.13*sin(t*3),t)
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
   if(!done)prop(300,mix(277,115,u)-69*sin(PI*u),76-u*20,u*4.8,t)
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
  let sim,clock=0,end=0
  return (t,dt)=>{
   if(t<2.7&&!instant)return cameo(t)
   if(!sim||clock>end){
    // Let the demo finish one whole puzzle, including the last serve.
    end=calm?20:claw?3.45:5;clock=0
    sim=build(gameAPI(calm?{win:()=>{end=clock+.95}}:{}),true)
   }
   stage(g.id,t,i,0,paperArt?.sky);worldInk(t)
   c.save();sim.draw(clock,dt);c.restore();clock+=dt
  }
 }
 return {...card,tip,goal,timed:!calm||!!(share&&p.challenge&&!instant),directed:true,preview,build:api=>build(api)}
}

}
