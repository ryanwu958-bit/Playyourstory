// The playable layer. Every function here is copied into the player after
// scene-art.mjs, so it can use the engine's drawing tools and the props made
// for one memory. scene-art decides what a memory looks like. This file
// decides how it feels to play.
//
// Each game is a short run of three waves that get busier. There is always
// more than one thing to look at, a safe choice and a greedy one, and a score
// worth beating. Nobody gets locked out of a gift: a run that ends below one
// star restarts shorter and easier, and the third try only asks for a score.
export function arcadeGames(){

const playInk={base:'#381b39',milk:'#fff6dc',sun:'#ffd064',ruby:'#e74e65',pool:'#43cfc7',plum:'#713556',peach:'#ffb58c',leaf:'#5fae7a',deep:'#2b1533'}
const charmShelf=new Map()
function charmProp(item,color='yellow'){
 const key=item+'.'+color
 if(!charmShelf.has(key))charmShelf.set(key,makeSceneInk(item,color,false)?.prop||null)
 return charmShelf.get(key)
}
const sceneKind=(()=>{
 const sets={inside:'kitchen arcade cafe library home cinema studio bedroom workshop artroom teashop bakery diner bakerycafe readingroom ballroom trainhall airport aquarium',
  water:'beach river harbor pier coast lake seaside',nature:'park garden mountain forest brook farm campsite blossom snowfield parkway sky observatory',
  sport:'court stadium school fair'}
 return scene=>Object.keys(sets).find(k=>sets[k].split(' ').includes(scene))||'city'
})()

// ---------------------------------------------------------------- scenery
// The paintings are wide and quiet. These layers put life between the
// painting and the game: people watching, lights, birds, and plants and
// keepsakes near the camera. They never sit where a target can appear.
function folk(x,y,s,seed,t,joy=0){
 const {base,milk}=playInk
 const pick=(list,k)=>list[floor(rnd(seed,k)*list.length)]
 const skin=pick(['#f7c19b','#e9a57c','#c98258','#8d5638','#ffd9b8'],1),coat=pick(['#e8596a','#4f8fd6','#f1a63f','#5cb588','#a274cf','#f28bb0','#4fb8b4'],2)
 const hair=pick(['#3a2540','#6b3a2c','#a8623a','#e0b066','#2a2338'],3),hat=rnd(seed,4)>.62
 const hop=instant?0:abs(sin(t*(3+rnd(seed,5)*2)+seed))*(1.5+7*joy),up=joy>.35&&!instant
 c.save();c.translate(round(x),round(y-hop*s));c.scale(s,s)
 rect(-9,-21,18,22,base,5);rect(-7,-19,14,19,coat,4);rect(-7,-19,4,19,'#ffffff2c',2)
 for(const d of [-1,1]){
  const a=up?-31-3*sin(t*9+seed+d):-9
  line(d*8,-15,d*13,a,base,6);line(d*8,-15,d*13,a,coat,3);dot(d*13,a,2.6,skin)
 }
 dot(0,-29,11,base);dot(0,-29,9,skin)
 if(hat){rect(-11,-39,22,9,base,4);rect(-9,-38,18,6,coat,3);dot(0,-41,3.4,base);dot(0,-41,2.2,milk)}
 else{poly(base,-11,-28,-10,-38,-3,-42,6,-41,11,-36,11,-28,7,-33,-6,-34);poly(hair,-9,-30,-8,-37,-2,-40,5,-39,9,-35,9,-31,6,-35,-5,-36)}
 for(const d of [-1,1])dot(d*3.4,-28,1.4,base)
 if(up)oval(0,-24,2.6,2,base);else rect(-2,-24.5,4,1.4,base)
 c.restore()
}
// One flat shape, so a see-through cloud never shows its overlaps.
function puffCloud(x,y,s=1,col='#fff1e6',alpha=.5){c.save();c.globalAlpha*=alpha;c.fillStyle=col;c.beginPath();for(const [a,b,r] of [[0,0,19],[23,5,15],[-22,6,14],[9,8,15],[-9,9,14]]){c.moveTo(x+a*s+r*s,y+b*s);c.arc(x+a*s,y+b*s,r*s,0,2*PI)}c.fill();c.restore()}
const setPieces={
 bush(x,y,s,k){
  const tone=[['#2f6b5a','#4f9a70','#8fcf83'],['#7b4a6e','#b9668c','#f2a3b8'],['#8a4a2e','#d8763c','#ffc062']][k%3]
  for(const [a,b,r] of [[-19,0,15],[18,1,16],[0,-9,19]])dot(x+a*s,y+b*s,(r+2.4)*s,playInk.base)
  for(const [a,b,r] of [[-19,0,15],[18,1,16],[0,-9,19]]){dot(x+a*s,y+b*s,r*s,tone[0]);dot(x+(a-2)*s,y+(b-4)*s,r*.76*s,tone[1]);dot(x+(a-5)*s,y+(b-8)*s,r*.34*s,tone[2])}
  for(let j=0;j<6;j++){const a=x+(rnd(j,k)*56-28)*s,b=y+(rnd(j,k+4)*26-20)*s;dot(a,b,3.4*s,playInk.base);dot(a,b,2.3*s,['#fff3cf','#ff9ab0','#ffd45f'][(j+k)%3])}
 },
 lamp(x,y,s){
  rect(x-3*s,y-96*s,7*s,98*s,playInk.base,2);rect(x-1*s,y-94*s,2.6*s,94*s,'#8b5a6d')
  rect(x-12*s,y-122*s,25*s,29*s,playInk.base,5);rect(x-9*s,y-119*s,19*s,22*s,'#ffcf6b',3);rect(x-6*s,y-116*s,6*s,15*s,'#fff3c4',2)
  poly(playInk.base,x-15*s,y-121*s,x+.5*s,y-133*s,x+16*s,y-121*s);rect(x-9*s,y-4*s,19*s,6*s,playInk.base,2)
 },
 crate(x,y,s){
  rect(x-24*s,y-27*s,48*s,29*s,playInk.base,3);rect(x-21*s,y-24*s,42*s,23*s,'#d28a54',2)
  for(let j=0;j<3;j++)rect(x-21*s,y-24*s+j*8*s,42*s,2*s,'#8d4f3b');for(const d of [-17,12])rect(x+d*s,y-24*s,5*s,23*s,'#eeb072')
 },
 pot(x,y,s,k){
  for(let j=-2;j<=2;j++){const a=x+j*8*s,b=y-(36-abs(j)*5)*s;line(x+j*2*s,y-15*s,a,b,playInk.base,5*s);line(x+j*2*s,y-15*s,a,b,'#5aa777',2.6*s)
   dot(a,b,6.4*s,playInk.base);dot(a,b,4.6*s,['#ff8fa6','#ffd15e','#fff1d4'][(j+k+4)%3]);dot(a,b,1.8*s,'#e8763f')}
  poly(playInk.base,x-16*s,y-18*s,x+16*s,y-18*s,x+11*s,y+2*s,x-11*s,y+2*s);poly('#c8604a',x-13*s,y-15*s,x+13*s,y-15*s,x+9*s,y-1*s,x-9*s,y-1*s);rect(x-13*s,y-15*s,26*s,4*s,'#f08e68')
 },
 fence(x,y,w){
  rect(x,y-20,w,5,playInk.base);rect(x,y-19,w,3,'#f0b98a');rect(x,y-9,w,5,playInk.base);rect(x,y-8,w,3,'#d9936a')
  for(let a=x+4;a<x+w-6;a+=18){rect(a,y-28,10,30,playInk.base,3);rect(a+2,y-26,6,27,'#fbd3a4',2);rect(a+6,y-26,2,27,'#cf8a66')}
 },
 grass(x,y,s,k){
  for(let j=0;j<7;j++){const a=x+(j-3)*6*s,h=(13+rnd(j,k)*13)*s;line(a,y,a+(rnd(j,k+2)*10-5)*s,y-h,playInk.base,5*s);line(a,y,a+(rnd(j,k+2)*10-5)*s,y-h,j%2?'#5fae7a':'#8cc97b',2.6*s)}
 },
 shelf(x,y,w){rect(x,y,w,9,playInk.base,3);rect(x+2,y+2,w-4,4,'#e4a06c',2);for(const d of [10,w-16])poly(playInk.base,x+d,y+8,x+d+7,y+8,x+d,y+19)}
}
// The colour of a painted place, as a dark shade for the score bar and a
// darker one for its tracks. A grey place keeps the usual plum.
function stageTint(im){
 if(!im||!im.complete||!im.naturalWidth)return null
 if(im.tint!==undefined)return im.tint
 im.tint=null
 try{
  const page=document.createElement('canvas');page.width=12;page.height=8
  const ink=page.getContext('2d');ink.drawImage(im,0,0,12,8)
  const px=ink.getImageData(0,0,12,8).data,n=px.length/4
  let r=0,g=0,b=0
  for(let i=0;i<px.length;i+=4){r+=px[i]/n;g+=px[i+1]/n;b+=px[i+2]/n}
  const hi=max(r,g,b),d=hi-min(r,g,b)
  if(d>=12){
   const h=(60*(hi===r?(g-b)/d+6:hi===g?(b-r)/d+2:(r-g)/d+4))%360
   const shade=v=>{const q=v*.5,x=q*(1-abs(h/60%2-1)),m=v-q,[R,G,B]=h<60?[q,x,0]:h<120?[x,q,0]:h<180?[0,q,x]:h<240?[0,x,q]:h<300?[x,0,q]:[q,0,x];return '#'+[R,G,B].map(u=>('0'+round((u+m)*255).toString(16)).slice(-2)).join('')}
   im.tint={bar:shade(.43),track:shade(.28)}
  }
 }catch{}
 return im.tint
}
// Weather and small moving things in the air of a memory, drawn behind the
// pieces. The director names one, and every one is drawn here in code.
const airKinds=['steam','snow','rain','petals','leaves','sparkles','fireflies','bubbles','notes','hearts','dust']
function airFx(kind,t,seed){
 const T=instant?0:t,al=v=>('0'+round(cap(v,0,1)*255).toString(16)).slice(-2),R=j=>rnd(j,seed)
 if(kind==='steam')for(let j=0;j<10;j++){const u=(T*.16+R(j))%1,x=60+R(j+20)*480+16*sin(T*.8+j*2)*u,y=268-u*180;dot(x,y,6+12*u,'#fff6ea'+al(.22*sin(PI*u)))}
 else if(kind==='snow')for(let j=0;j<34;j++){const u=(T*(.05+.04*R(j))+R(j+9))%1,x=(R(j+40)*640+22*sin(T*.7+j))%620-10,y=44+u*320;dot(x,y,1.4+1.6*R(j+3),'#ffffffd8')}
 else if(kind==='rain')for(let j=0;j<30;j++){const u=(T*(.7+.3*R(j))+R(j+9))%1,x=R(j+40)*660-30-u*40,y=40+u*330;line(x,y,x-5,y+13,'#cfe6ff8c',1.6)}
 else if(kind==='petals'||kind==='leaves'){
  const cols=kind==='petals'?['#ffc2d4','#ff9fbd','#fff0f4']:['#f2a23c','#d9662e','#b8c24a']
  for(let j=0;j<18;j++){const u=(T*(.045+.03*R(j))+R(j+9))%1,x=R(j+40)*700-50+u*70+18*sin(T*1.1+j),y=44+u*320,w=instant?.8:abs(sin(T*2.2+j*1.7));oval(x,y,4.6*w+.8,3.2,cols[j%3]+'e6')}
 }
 else if(kind==='sparkles')for(let j=0;j<16;j++){
  const x=30+R(j)*540,y=60+R(j+7)*230,p=instant?(j%3?0:.6):sin(T*2.4+j*1.9)
  if(p<.2)continue
  const r=2+4*p;line(x-r,y,x+r,y,'#fff3c4',1.6);line(x,y-r,x,y+r,'#fff3c4',1.6);dot(x,y,1.3,'#ffffff')
 }
 else if(kind==='fireflies')for(let j=0;j<12;j++){const x=40+R(j)*520+26*sin(T*.5+j*2.1),y=90+R(j+7)*200+16*sin(T*.7+j),p=.5+.5*sin(T*2+j*1.3);glow(x,y,9+5*p,'#e9ff8a');dot(x,y,1.6,'#fbffd0')}
 else if(kind==='bubbles')for(let j=0;j<14;j++){
  const u=(T*(.07+.05*R(j))+R(j+9))%1,x=40+R(j+40)*520+10*sin(T*1.3+j),y=340-u*290,r=3+5*R(j+3)
  c.save();c.strokeStyle='#eafcff'+al(.75*(1-u*.6));c.lineWidth=1.4;c.beginPath();c.arc(x,y,r,0,2*PI);c.stroke();c.restore();dot(x-r*.35,y-r*.35,r*.22,'#ffffffc0')
 }
 else if(kind==='notes')for(let j=0;j<9;j++){
  const u=(T*(.06+.04*R(j))+R(j+9))%1,x=50+R(j+40)*500+12*sin(T*1.2+j*2),y=300-u*240,col=['#fff6dc','#ffd064','#ffb0c1'][j%3]+al(.9*sin(PI*u))
  dot(x,y,3.2,col);line(x+2.6,y,x+2.6,y-10,col,1.8);line(x+2.6,y-10,x+7.5,y-8,col,1.8)
 }
 else if(kind==='hearts')for(let j=0;j<10;j++){
  const u=(T*(.055+.04*R(j))+R(j+9))%1,x=50+R(j+40)*500+10*sin(T*1.4+j*2),y=310-u*250,col=['#ff8fa8','#ffc2d4','#e74e65'][j%3]+al(.85*sin(PI*u)),z=.8+.6*R(j+3)
  dot(x-2.2*z,y,2.7*z,col);dot(x+2.2*z,y,2.7*z,col);poly(col,x-4.6*z,y+1.2*z,x+4.6*z,y+1.2*z,x,y+6.6*z)
 }
 else if(kind==='dust')for(let j=0;j<16;j++){const x=(j*83+seed*7+T*(5+j%4))%620-10,y=66+(j*47)%200+7*sin(T*.8+j);dot(x,y,1.3+j%3*.5,'#ffe9b48c')}
}
// The small painted things of a memory go where no game puts a target, a
// control or a player. Each game names its own free places: things hung on
// threads from above, and things standing near the camera. Movers cross the
// floor wherever a game puts its ground line, and the rest drift in the air.
// A spot is [x, y, size].
const castSpots={
 // row: places on the floor at the back, behind the players, for what is left over.
 any:{hang:[[26,114,32],[574,114,32],[26,184,30],[574,184,30]],near:[],row:[[112,262,38],[204,258,36],[396,258,36],[488,262,38]]},
 catch:{string:true,hang:[[70,96,34],[185,108,34],[300,98,34],[415,108,34],[530,96,34]],near:[[36,326,54],[100,340,36]]},
 aim:{string:true,hang:[[70,96,34],[185,108,34],[300,98,34],[415,108,34],[530,96,34]],near:[[566,328,50]],row:[]},
 stack:{string:true,hang:[[60,96,34],[150,110,34],[450,110,34],[540,96,34]],near:[[564,326,54]],row:[]},
 slice:{string:true,hang:[[70,96,34],[185,108,34],[300,98,34],[415,108,34],[530,96,34]],near:[],row:[]},
 match:{hang:[[36,118,32],[98,162,32],[564,118,32],[502,162,32]]},
 beat:{hang:[[36,118,32],[98,162,32],[564,118,32],[502,162,32]],row:[]},
 merge:{hang:[[38,152,30],[100,192,30],[562,152,30],[500,192,30]]},
 rhythm:{hang:[[24,112,28],[576,112,28]],row:[]},
 claw:{hang:[[27,112,28],[27,176,28],[573,112,28],[573,176,28]]},
 repair:{hang:[[40,102,30],[108,114,30],[560,102,30],[492,114,30]]},
 guard:{hang:[[36,104,30],[98,122,30],[564,104,30],[502,122,30]]},
 maze:{hang:[[578,150,30]],row:[]},
 fish:{row:[]},glide:{row:[]},climb:{row:[]},rally:{row:[]},
 simmer:{hang:[[230,84,32],[370,84,32]],near:[[34,328,44],[566,328,44]]},
 share:{hang:[]},
 kitchen:{hang:[]},
 // These games are played with the memory's things, so nothing else stands behind them.
 mishap:{hang:[[574,118,32]],row:[]},
 echo:{row:[]},balance:{row:[]},dash:{row:[]},dance:{row:[]},pour:{row:[]},sneak:{row:[]},trace:{row:[]},snap:{row:[]},
}
function castDressing(k,seed){
 const cast=k.playArt&&k.cast?{...k.cast,props:[]}:k.cast
 if(!cast||!cast.decor.length&&!cast.air&&!cast.props?.length)return null
 const {base}=playInk,now=t=>instant?0:t,by=m=>cast.decor.filter(d=>d.motion===m)
 const way=k.p.mode==='catalog'?k.p.play:k.p.mode,spots={...castSpots.any,...castSpots[way]}
 const hang=by('hang'),near=by('corner'),cross=by('cross'),drift=by('float')
 // A decoration that names no place takes the emptier of the two still ones.
 for(const d of cast.decor)if(!['hang','corner','cross','float'].includes(d.motion))(hang.length<=near.length?hang:near).push(d)
 // A game with no room near the camera hangs those things too, and the other way round.
 const up=[...hang,...(spots.near.length?near.slice(spots.near.length):near)].slice(0,spots.hang.length)
 // A place near the camera that no decoration took goes to one of the
 // memory's own things, so a short list still fills the picture.
 const stood=[...near,...hang.slice(spots.hang.length)],low=[...stood,...(cast.props||[]).slice(0,max(0,spots.near.length-stood.length))].slice(0,spots.near.length)
 const placed=new Set([...up,...low,...cross,...drift]),rest=[...cast.decor.filter(d=>!placed.has(d)),...(cast.props||[]).filter(d=>!placed.has(d))].slice(0,spots.row.length)
 // A game that never draws a ground line has nowhere for a thing to walk,
 // so after its first frames those things hang with the others.
 let walked=false,frames=0
 const hung=()=>walked||frames<3?up:[...up,...cross].slice(0,spots.hang.length)
 // Behind the game: the air, what drifts in it, and what hangs from above.
 function back(t){
  const T=now(t),up=hung()
  frames++
  if(cast.air)airFx(cast.air,t,seed)
  drift.slice(0,2).forEach((d,j)=>{
   const u=instant?170+240*j:(T*(7+3*j)+j*300+seed*31)%760-80,x=j%2?600-u:u
   d.draw(x,150+40*j+8*sin(T*.8+j*2),50,.08*sin(T*.9+j),t,j%2===1)
  })
  if(spots.string&&up.length){
   let px,py
   for(let j=0;j<=26;j++){
    const u=j/26,x=u*600,a=58+15*sin(PI*((u*2)%1))+1.4*sin(T*1.2+j*.7)
    if(j)line(px,py,x,a,base,2.6)
    px=x;py=a
    if(j%2&&j!==1&&j!==25){const lit=instant||sin(T*2.2+j*1.7)>-.45;if(lit)glow(x,a+6,12,'#ffc65c');rect(x-3,a+1,6,8,base,3);rect(x-1.8,a+2.6,3.6,5,lit?['#ffe08a','#ff9f8f','#9ff0dd'][j%3]:'#a07a86',2)}
   }
  }
  // What found no other place stands on the floor at the back.
  rest.forEach((d,j)=>{
   const [x,y,z]=spots.row[j],size=z*1.25
   oval(x,y+size*.46,size*.4,4,'#2a17383a')
   d.draw(x,y,size,0,t,j%2===1)
  })
  up.forEach((d,j)=>{
   // The pictures keep enough pixels to be shown larger than the spots were first laid out for.
   const [x,y,z]=spots.hang[j],size=z*1.3,swing=.12*sin(T*1.3+j*1.9),top=spots.string?58+15*sin(PI*((x/600*2)%1)):44
   line(x,top,x+(y-top-size*.45)*sin(swing),y-size*.45,base,1.8)
   d.draw(x+(y-top)*sin(swing),y,size,swing,t,j%2===1)
  })
 }
 // In front of it: the things that stand near the camera.
 function front(t){
  const T=now(t)
  low.forEach((d,j)=>{
   const [x,y0,z]=spots.near[j],size=z*1.25,y=y0-z*.12
   oval(x,y+size*.48,size*.42,4.5,'#2a17384d')
   d.draw(x,y+1.4*sin(T*1.6+j*2),size,.035*sin(T*1.1+j),t,j%2===1)
  })
 }
 function crowd(t,y,joy=0,from=0,to=600,s=.92){
  const T=now(t),span=to-from+120
  walked=true
  cross.slice(0,3).forEach((d,j)=>{
   const dir=j%2?-1:1,u=instant?(.24+.3*j)*span:(T*(15+8*j)+j*211+seed*17)%span,x=dir>0?from-60+u:to+60-u
   if(x<from+18||x>to-18)return
   const hop=instant?0:abs(sin(T*5+j*2))*(3+7*joy)
   oval(x,y+2,15*s,3.5,'#2a17384d')
   d.draw(x,y-21*s-hop,54*s,0,t,dir<0)
  })
 }
 return {back,front,crowd}
}
// A game is played with the memory's own things. These are the pictures a
// game shows in turn wherever it has something to hit, catch, land on or win:
// the painted things, or else the library's other things for this memory.
// With neither, a game shows what it always did.
// Keep the playable inventory local to one kit. Painted objects also appear
// in bits, and several games share cached draw functions. Never tag a cached
// function or change an earlier gift's art when preparing another scene.
function groundPlayArt(k){
 if(k.p.edition!==2)return
 const mode=k.p.mode==='catalog'?k.p.play:k.p.mode,memory=String(k.memory||'')
 const key=s=>String(s||'').normalize('NFKC').toLowerCase().trim()
  .replace(/^(?:a|an|the|my|our|your|their)\s+/,'')
  .replace(/^(?:(?:red|blue|green|orange|yellow|pink|purple|brown|black|white|tiny|little|old)\s+|[红紅橙黄黃绿綠蓝藍紫粉黑白]色?的?)/,'')
  .replace(/\s+/g,' ').trim()
 const personal=/(?:^|\s)(?:dog|cat|puppy|puppie|kitten|pets?|baby|mom|mum|dad|grandma|grandpa|phone|ring|photo|glasses|watch|keys?|wallet|passport|letter|scarf|medicine|inhaler|wheelchair)s?\b|[狗猫貓]|宝宝|妈妈|爸爸|外婆|奶奶|手机|電話|电话|戒指|照片|眼镜|钥匙|围巾|药|輪椅|轮椅/u
 const token=/\b(?:shells?|flowers?|petals?|leaves|leaf|fish|coins?|stickers?|marbles?|pebbles?|stars?|berries|strawberr(?:y|ies)|apples?|cherr(?:y|ies)|oranges?|cookies?|cand(?:y|ies)|dumplings?)\b|贝壳|貝殼|花朵|花瓣|树叶|硬币|贴纸|弹珠|鹅卵石|星星|草莓|苹果|梨子|樱桃|橘子|饼干|糖果|饺子/u
 const oneOff=['vigil','mishap','recover','repair','share','sequence'].includes(k.p.mode)
 const main=new Set([k.name,k.p.name,k.item,k.p.item,k.item==='memento'&&k.p.illustration?.icon?.source].map(key).filter(Boolean))
 const bits=[],draws=new Set([k.prop]),names=new Set(main),items=new Set([k.item])
 const painted=new Map((k.cast?.props||[]).map(part=>[part.draw,part]))
 const wrap=(draw,trophy)=>Object.assign((...args)=>draw(...args),{trophy})
 const props=[],pictures=[]
 for(const bit of k.bits||[]){
  const source=bit.source||'',name=key(source),item=bit.item
  if(!name||typeof bit.draw!=='function'||draws.has(bit.draw)||names.has(name)||items.has(item))continue
  if(!confirmedMention(memory,source))continue
  const sourceAndItem=name+' '+item,active=!oneOff&&(!personal.test(sourceAndItem)||mode==='snap')
  const draw=wrap(bit.draw,active&&token.test(sourceAndItem))
  draws.add(bit.draw);names.add(name);items.add(item)
  bits.push({...bit,draw})
  if(painted.has(bit.draw))props.push({...painted.get(bit.draw),draw})
  if(active&&pictures.length<4&&(mode!=='fish'||/\bfish\b|鱼|魚/u.test(sourceAndItem)))pictures.push(draw)
 }
 // Four distinct pads, or use the existing four-light pattern. No recycled
 // art to make a pair of pads look like the same input.
 if(mode==='echo'&&pictures.length<3)pictures.length=0
 k.bits=bits;k.playArt=pictures
 if(k.cast)k.cast={...k.cast,props,things:props.length}
 if(k.prop)k.prop=wrap(k.prop,false)
}
// The main subject remains in play. Only a few distinct collectibles may
// become souvenirs. Untagged art keeps legacy piles and trails unchanged.
function showTrophy(draw,seen){
 if(typeof draw!=='function')return false
 if(draw.trophy===undefined)return true
 if(!draw.trophy||seen.has(draw)||seen.size>=3)return false
 seen.add(draw);return true
}
// Extra pairs and search targets are game pieces. A shape and symbol work
// without color and never introduce another pet or a second personal item.
function storyMark(k,id,imprint=false){
 const {base}=playInk
 const i=id%6,n=floor(id/6)
 const [label,zh,shadow,color,light,path]=[
  ['Gold','金','#b6592f','#ffb335','#ffe39a',null],
  ['Blue','蓝','#216cac','#50cff1','#c3f5ff',[0,-24,24,0,0,24,-24,0]],
  ['Lilac','紫','#4965ad','#aba5ff','#e1daff',[-20,-21,20,-21,20,4,13,16,0,23,-13,16,-20,4]],
  ['Pink','粉','#ab3a67','#ff819c','#ffd5de',[0,-24,9,-14,24,-14,19,0,24,14,9,14,0,24,-9,14,-24,14,-19,0,-24,-14,-9,-14]],
  ['Mint','绿','#157766','#5cdda1','#ccffcb',[-11,-22,11,-22,11,-11,22,-11,22,11,11,11,11,22,-11,22,-11,11,-22,11,-22,-11,-11,-11]],
  ['Peach','橙','#9c4828','#ff9660','#ffdbc0',[-21,-20,12,-20,21,-11,21,20,-21,20]]
 ][i]
 const [motif,hue,caption]=[['heart','red','心'],['star','yellow','星'],['leaf','green','叶'],['flower','pink','花'],['moon','yellow','月'],['bolt','yellow','闪电']][n]
 const stamp=imprint?k.prop:motif==='bolt'?null:charmProp(motif,hue)
 const draw=(x,y,w,angle=0)=>{
  c.save();c.translate(x,y);c.rotate(angle*.23);c.scale(w/48,w/48)
  for(const [z,dy,ink] of [[1,1,base],[.88,1,shadow],[.84,-1.4,color],[.67,-1.4,light]]){
   c.save();c.translate(0,dy);c.scale(z,z)
   if(path)poly(ink,...path)
   else dot(0,0,22,ink)
   c.restore()
  }
  if(stamp)stamp(0,-1,imprint?27:28)
  else{
   poly(base,-3,-16,12,-16,6,-6,14,-6,-10,16,-6,3,-14,3)
   poly('#fcac31',-2,-13,8,-13,2,-3,7,-3,-5,9,-2,0,-10,0)
  }
  c.restore()
 }
 return {name:k.tr(label+' '+motif,zh+caption),draw,mark:id}
}
function playPics(k){
 if(k.playArt)return k.playArt
 const own=(k.cast?.props||[]).map(part=>part.draw)
 return own.length?own:k.bits.filter(b=>b.draw&&b.item!==k.item).map(b=>b.draw)
}
// What is won stays in sight. Each thing flies from where it was won to a
// pile, and the piles grow through the run, so the screen fills with the
// memory as the game is played. spots: where each pile stands, [x, y].
function haulOf(pics,spots,{size=27,cols=3,most=12}={}){
 const piles=spots.map(()=>[]),fly=[],seen=new Set()
 let turn=0
 const place=(to,j)=>[spots[to][0]+((j%cols)-(cols-1)/2)*size*.78+(floor(j/cols)%2?size*.26:0),spots[to][1]-size*.44-floor(j/cols)*size*.56]
 return {
  count:()=>piles.reduce((n,pile)=>n+pile.length,0),
  // pic: the number of the picture. x, y: where it was won. to: which pile.
  take(pic,x,y,to=turn++%spots.length){
   if(!pics.length||!showTrophy(pics[pic%pics.length],seen))return
   const pile=piles[to]
   if(pile.length>=most)pile.shift()
   fly.push({pic,x,y,to,at:pile.length,t:0});pile.push(pic)
  },
  step(dt){for(const f of fly)f.t+=dt;while(fly.length&&fly[0].t>=.5)fly.shift()},
  paint(t){
   if(!pics.length)return
   piles.forEach((pile,to)=>{
    if(pile.length)oval(spots[to][0],spots[to][1],size*(cols*.42+.2),size*.26,'#2a17383a')
    pile.forEach((n,j)=>{if(fly.some(f=>f.to===to&&f.at===j))return;const [x,y]=place(to,j);pics[n%pics.length](x,y,size,.12*sin(j*2.1+to),t)})
   })
   for(const f of fly){const e=instant?1:f.t/.5,[x,y]=place(f.to,f.at);pics[f.pic%pics.length](mix(f.x,x,e),mix(f.y,y,e)-70*sin(PI*e),size*1.1,e*5,t)}
  }
 }
}
// What is gathered on the move follows whoever gathered it, in a line, like
// the tail of a kite. drift: how the world slides past, in pixels a second,
// for a game whose player stays in one place while everything else moves.
function trailOf(pics,{size=24,gap=.11,most=9,drift=[0,0]}={}){
 const path=[],tail=[]
 let clock=0
 const at=d=>{const when=clock-d;let q=path[path.length-1];for(const p of path){if(p[2]<=when){q=p;break}}return q?[q[0]+drift[0]*d,q[1]+drift[1]*d]:null}
 return {
  count:()=>tail.length,
  // The leader has jumped somewhere else: the line gathers there.
  reset(){path.length=0},
  // Hand over the one nearest the leader: its number, or nothing when the line is empty.
  drop(){return tail.shift()?.pic},
  add(pic){if(!pics.length)return;tail.push({pic,born:clock});if(tail.length>most)tail.shift()},
  // Call every step with where the leader is now.
  follow(x,y,dt){
   if(!dt)return
   clock+=dt;path.unshift([x,y,clock])
   while(path.length>2&&path[path.length-1][2]<clock-gap*(most+2))path.pop()
  },
  // map turns the leader's own coordinates into the screen's.
  paint(t,map=(x,y)=>[x,y]){
   // Keep the logical queue intact. Dive still hands every catch to the dock.
   const seen=new Set()
   for(let j=tail.length-1;j>=0;j--){
    const q=tail[j]
    if(!showTrophy(pics[q.pic%pics.length],seen))continue
    const p=at(gap*(seen.size||tail.length-j)+.05)
    if(!p)continue
    const [x,y]=map(p[0],p[1]),grown=instant?1:min(1,(clock-q.born)*5)
    pics[q.pic%pics.length](x,y+(instant?0:2.5*sin(t*5+j*1.3)),size*grown,.14*sin(t*3+j),t)
   }
  }
 }
}
// Decorative spectators, flags and animals need their own evidence.
 // Player characters, necessary opponents and the user's painted objects
 // are drawn separately. Legacy gifts keep their original art.
function sceneExtras(k){
 const text=String(k.memory||'').normalize('NFKC').toLowerCase()
 const mentions=pattern=>Array.from(text.matchAll(pattern)).some(([quote])=>confirmedMention(text,quote))
 const empty=/\b(?:alone|empty|deserted|in private|no one else|just us|(?:just|only) the two of us|(?:crowd|audience) (?:had )?(?:left|gone|dispersed))\b|只有我们|只有我們|空荡|空蕩|没别人|沒別人|没人|沒人|安静|安靜|散场|散場/u.test(text)
 return {
  crowd:!empty&&mentions(/\b(?:spectators|crowds?|audience|cheering fans|bleachers full of people)\b|观众|觀眾|围观的人|圍觀的人|人群/gu),
  bulbs:mentions(/\b(?:fairy lights|strings? of lights|twinkle lights|festoon lights|string lights)\b|彩灯|彩燈|灯串|燈串/gu),
  flags:mentions(/\b(?:bunting|paper flags|pennants)\b|彩旗|三角旗/gu),
  birds:mentions(/\bbirds?\b|飞鸟|飛鳥|小鸟|小鳥/gu),
  dog:mentions(/\b(?:dog|puppy)\b|狗/gu),cat:mentions(/\b(?:cat|kitten)\b|猫|貓/gu),
  butterflies:mentions(/\b(?:butterfly|butterflies)\b|蝴蝶/gu)
 }
}
function dressing(k){
 const kind=sceneKind(k.p.scene),seed=k.arrangement%97,{base,milk,sun}=playInk,own=castDressing(k,seed)
 // A stage painted for this memory has its own floor, walls and things, so
 // the library dressing stays off it. A soft shade under the players is all
 // the game adds, to keep them and the pieces easy to read.
 const extras=k.sceneExtras,winter=k.p.illustration?.sky==='snow'
 const keep=k.playArt?[]:k.bits.filter(b=>b.draw&&b.item!==k.item).slice(0,4)
 // A line of lights or paper flags, hung on two hooks and moving a little.
 function garland(t,y=58,sag=17){
  if(extras&&!extras.bulbs&&!extras.flags)return
  const lights=extras?extras.bulbs:kind==='inside'||kind==='city'
  let px,py
  for(let j=0;j<=26;j++){
   const u=j/26,x=u*600,a=y+sag*sin(PI*((u*2)%1))+(instant?0:1.4*sin(t*1.2+j*.7))
   if(j)line(px,py,x,a,base,2.6)
   px=x;py=a
   if(j%2===0||!j||j===26)continue
   if(lights){const lit=instant||sin(t*2.2+j*1.7)>-.45;if(lit)glow(x,a+7,15,'#ffc65c');rect(x-4,a+1,8,11,base,3);rect(x-2.4,a+3,5,7.5,lit?['#ffe08a','#ff9f8f','#9ff0dd'][j%3]:'#a07a86',2)}
   else{const col=['#ff7d84','#ffd268','#6fd6c6','#fff2d6'][floor(j/2)%4],w=instant?0:1.6*sin(t*2+j);poly(base,x-9,a,x+9,a,x+w,a+18);poly(col,x-6,a+2,x+6,a+2,x+w,a+14)}
  }
 }
 function sky(t){
  if(kind==='inside'){
   for(let j=0;j<16;j++){const x=(j*83+seed*7+(instant?0:t*(5+j%4)))%620-10,y=66+(j*47)%200+(instant?0:7*sin(t*.8+j));dot(x,y,1.3+j%3*.5,'#ffe9b48c')}
   return
  }
  if(!extras||extras.birds)for(let j=0;j<4;j++){
   const v=20+7*j,x=(j*211+seed*5+(instant?0:t*v))%720-60,y=70+j*23,f=instant?0:sin(t*9+j*2)*5
   for(const d of [-1,1]){line(x,y,x+d*9,y-5-f,base,4.4);line(x,y,x+d*9,y-5-f,winter?milk:'#fff1dd',2)}
   dot(x,y,2.6,base)
  }
  if(extras?extras.butterflies:kind!=='city')for(let j=0;j<5;j++){
   const a=(instant?0:t)*(.5+j*.07)+j*1.9,x=300+260*sin(a*.6+j),y=185+42*sin(a*1.3+j),w=instant?1:.35+.65*abs(sin(t*10+j))
   for(const d of [-1,1]){oval(x+d*4*w,y,4.6*w+.6,5,base);oval(x+d*4*w,y,3.2*w+.3,3.6,['#ffb0c1','#ffd76e','#a6ecdf'][j%3])}
  }
 }
 // A row of people along the ground line, behind a fence or a counter.
 // A floor with some texture, in place of a dark band.
 function ground(t,y){
  if(extras){
   rect(0,y-16,600,376-y,grad(y-16,360,'#26193000','#20102c75','#1f172bd1'))
   return
  }
  const [a,b2,dot2]={inside:['#a9694e','#7d4841','#c98a63'],water:['#e9c18f','#c28f6d','#fbe0b4'],nature:['#5f9a6c','#35645a','#a5d489'],sport:['#c9705a','#8d4650','#f0a57f'],city:['#8a6a80','#5a4263','#b494a4']}[winter?'city':kind]
  rect(0,y,600,360-y,grad(y,360,winter?'#e8f0f8':a,winter?'#a9bfd6':b2));rect(0,y,600,3,'#ffffff4a')
  for(let j=0;j<44;j++){const x=(j*137+seed)%600,Y=y+8+(j*53)%(350-y);if(kind==='inside')rect((j%8)*78+(j%2)*30,y+6+floor(j/8)*17,70,2,base+'33');else if(kind==='nature')line(x,Y,x+3,Y-6,dot2,2);else rect(x,Y,5+j%3*3,2.6,dot2+'99',1)}
 }
 function crowd(t,y,joy=0,from=0,to=600,s=.92){
  if(extras&&!extras.crowd)return
  const n=floor((to-from)/31)
  for(let j=0;j<n;j++){
   const x=from+(j+.5)*(to-from)/n+rnd(j,seed)*8-4
   if(!extras&&(j*7+seed)%9===4)pixelCharm((j+seed)%2?'🐈':'🐶',x,y-17-(instant?0:abs(sin(t*4+j))*(1+6*joy)),29,t)
   else folk(x,y,s,j*13+seed,t,joy)
  }
  if(kind==='inside'){rect(from,y-17,to-from,27,base);rect(from,y-14,to-from,22,'#9a5a4c');rect(from,y-14,to-from,5,'#e4a06c');for(let x=from+14;x<to;x+=40)rect(x,y-6,28,11,'#7f4642',2)}
  else setPieces.fence(from,y+9,to-from)
 }
 // Near the camera. Corners only, so nothing hides a control or a target.
 function front(t,low=false){
  if(extras)return
  const sway=instant?0:1.6*sin(t*1.1)
  const y=low?356:350
  if(kind==='inside'){
   setPieces.pot(25+sway*.4,y,1.12,seed);setPieces.pot(577-sway*.4,y,1.02,seed+1);setPieces.crate(70,y+5,.86)
  }else{
   setPieces.bush(18+sway*.5,y-2,1.12,winter?1:seed%3);setPieces.bush(584-sway*.5,y-2,1.18,(seed+1)%3)
   setPieces.grass(62,y+7,1,seed);setPieces.grass(536,y+7,1,seed+3)
   if(kind==='city')setPieces.lamp(40,y+2,1.18)
  }
  keep.forEach((bit,j)=>{if(j<2)bit.draw(j?556:70,y-25+(instant?0:1.5*sin(t*1.8+j)),31,0,t)})
 }
 // A stage painted for the memory keeps the string of lights, which hangs
 // well in any place, and leaves out the library's crowd, pots and fence.
 // Things painted for the memory bring a string of their own.
 if(k.staged)return {kind,garland:own?()=>{}:garland,sky(){},crowd:own?.crowd||(()=>{}),front(){},ground(t,y){rect(0,y-6,600,366-y,grad(y-6,360,'#2a173800','#2a173838'))}}
 // On a library scene the painted things join what is already there.
 if(own)return {kind,ground,garland,sky,front,crowd(t,y,joy,from,to,s){crowd(t,y,joy,from,to,s);own.crowd(t,y,joy,from,to,s)}}
 return {kind,garland,sky,crowd,front,ground}
}

// ---------------------------------------------------------------- the tale
// The sender's own words, told a line at a time: one before each wave, and
// the last one when the run is won. Nothing is written for them. A sentence
// only breaks where it turns (a comma, "and", "until"), and a memory that
// has no turn in it stays whole. The player still gets the full memory, with
// its highlight, after the game.
function taleOf(memory,waves=3){
 if(typeof memoryLines!=='function')return null
 const text=String(memory||'').replace(/\s+/g,' ').trim()
 if(Array.from(text).length<8)return null
 const size=l=>Array.from(l).length,wordy=(l,n)=>/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(l)?size(l)>=n+2:l.trim().split(' ').length>=n
 const joint=/[,;:，；：、]\s*|\s+(?=(?:and|but|because|so|until|while|when|then|before|after)\b)|(?=(?:然后|但是|可是|因为|所以|直到|后来|结果))/giu
 let parts=[]
 for(const line of memoryLines(text,84)){
  let from=0
  for(const hit of line.matchAll(joint)){
   const at=hit.index+hit[0].length,head=line.slice(from,hit.index),rest=line.slice(at),list=/^\s*and\b/i.test(line.slice(hit.index))
   if(!wordy(head,list?4:3)||!wordy(rest,3))continue
   parts.push(head);from=/[,;:，；：、]/u.test(hit[0])?at:hit.index
  }
  parts.push(line.slice(from))
 }
 parts=parts.map(l=>l.trim().replace(/[,;:，；：、]+$/u,'').trim()).filter(l=>size(l)>1)
 if(!parts.length)return null
 // More turns than waves: neighbours share a card while they fit on it.
 const room=74
 while(parts.length>waves+1){
  let best=-1
  for(let j=0;j<parts.length-1;j++){const n=size(parts[j])+size(parts[j+1]);if(n<=room&&(best<0||n<size(parts[best])+size(parts[best+1])))best=j}
  if(best<0)break
  const a=parts[best],b=parts[best+1],cjk=/[\u3400-\u9fff\u3040-\u30ff]/.test(a.slice(-2)+b[0]),stop=/[.!?。！？…]$/u.test(a)
  parts.splice(best,2,a+(cjk?stop?'':'，':stop||/^(?:and|but|because|so|until|while|when|then|before|after)\b/i.test(b)?' ':', ')+b)
 }
 // Still too many: the opening, the middle and the way it ended.
 if(parts.length>waves+1){const n=parts.length,keep=new Set([n-1]);for(let j=0;j<waves;j++)keep.add(round(j*(n-2)/max(1,waves-1)));parts=parts.filter((_,j)=>keep.has(j))}
 const open=l=>/^[\p{Ll}]/u.test(l)?'…'+l:l,held=l=>/[.!?。！？…"”’」』]$/u.test(l)?l:l+'…'
 const told=parts.map((l,j)=>(j?open(l):l)).map((l,j)=>j<parts.length-1?held(l):/[.!?。！？…"”’」』]$/u.test(l)?l:l+'.')
 const lines=Array(waves).fill(null),last=told.length>1?told.pop():null
 told.forEach((l,j)=>{lines[told.length<2?0:round(j*(waves-1)/(told.length-1))]=l})
 return {lines,last}
}

// ------------------------------------------------------------- shared run
let playCount=0
function arcadeRun(api,k,spec,auto=false){
 // Scoring throws up a handful of the memory's own things, more of them when
 // the combo grows, so every point looks like this memory and no other.
 // A quiet episode ends on the remembered scene. It still completes the
 // stop, without a score, record, victory panel or route mark.
 const unscored=k.p.edition===2&&spec.quiet
 const popPics=spec.noBurst||k.p.edition===2?[]:[...(k.cast?.props||[]).map(part=>part.draw),k.prop].filter(Boolean),pops=[]
 function pop(x,y,n){
  if(instant||!popPics.length)return
  for(let j=0;j<n&&pops.length<70;j++)pops.push({x,y,vx:(Math.random()-.5)*300,vy:-110-Math.random()*190,t:0,life:.65+Math.random()*.4,pic:popPics[floor(Math.random()*popPics.length)],spin:(Math.random()-.5)*10,size:15+Math.random()*11})
 }
 function burst(dt,t){
  for(let j=pops.length-1;j>=0;j--){
   const q=pops[j];q.t+=dt||0
   if(q.t>=q.life){pops.splice(j,1);continue}
   q.x+=q.vx*(dt||0);q.y+=q.vy*(dt||0);q.vy+=520*(dt||0)
   const u=q.t/q.life
   c.save();c.globalAlpha=u>.6?(1-u)/.4:1;q.pic(q.x,q.y,q.size*(u<.15?.5+u/.3:1),q.spin*q.t,t);c.restore()
  }
 }
 const {base,milk,sun,ruby,pool,plum}=playInk
 const zh=k.zh,tr=(a,b)=>zh?b:a
 const pace=({relaxed:.92,steady:1,brisk:1.08}[k.p.challenge?.pace]||1)*(instant?.8:1)
 let hash=k.arrangement+1+(auto?0:playCount++)*7919
 // A painted stage with no painted things still gets the air of its moment:
 // the weather the memory gave, or the quiet dust of a room.
 const sky=k.p.illustration?.sky,calm=k.staged&&!k.cast?(['snow','rain','leaves','petals'].includes(sky)?sky:sky==='stars'?'sparkles':sceneKind(k.p.scene)==='inside'?'dust':k.p.illustration?.light==='night'?'fireflies':''):''
 const decor=spec.ownSet?null:castDressing(k,k.arrangement%97)||(calm?{back(t){airFx(calm,t,k.arrangement%97)},front(){}}:null)
 const bestKey='pys.best.'+spec.id+'.'+k.arrangement
 let record=0
 try{if(!auto&&!unscored)record=+localStorage.getItem(bestKey)||0}catch{}
 const waves=spec.waves.length
 // The last six seconds of the last wave pay double: the run ends on its
 // fastest stretch, and a player just short of a star still has a way there.
 const rush=()=>!spec.noRush&&!spec.quiet&&s.wave===waves-1&&s.left<=6&&s.left>0
 let rushed=false,told=0
 const s={score:0,combo:0,top:0,wave:0,left:spec.waves[0],speed:pace,age:0,assist:0,auto,hits:0,misses:0,lost:0,tr,zh,joy:0,
  rnd(){hash=(Math.imul(hash,1103515245)+12345)>>>0;return (hash>>>8)/16777216},
  get mult(){return min(5,1+floor(s.combo/6))},get live(){return phase==='play'},get phase(){return phase},
  add(points,x,y,label=''){
   if(phase!=='play')return 0
   if(unscored){s.hits++;return 0}
   const was=s.mult
   s.combo++;s.top=max(s.top,s.combo);s.hits++
   const got=round(points*s.mult*(rush()?2:1));s.score+=got;s.joy=min(1,s.joy+.34)
   if(!spec.quiet)float({x,y,t:0,label:(label?label+' ':'')+'+'+got,col:label?sun:milk,big:!!label||s.mult>2})
   buzz(s.mult>was?[9,30,14]:7)
   api.fx(x,y,s.mult>2?'#ff9b6a':sun);api.tone(60+[0,2,4,7,9,12,14,16,19,21,24][min(10,s.combo-1)],.22)
   pop(x,y,s.mult>was?9:2+min(4,s.mult))
   if(s.mult>was&&!spec.quiet)shout(tr('Combo ×','连击 ×')+s.mult)
   if(!auto)api.say(cue())
   return got
  },
  bonus(points,x,y,label){if(unscored||phase!=='play')return;if(rush())points*=2;s.score+=round(points);s.joy=1;float({x,y,t:0,label:label+' +'+round(points),col:sun,big:true});api.fx(x,y,sun);api.tone(76,.3);api.tone(83,.4,.09);pop(x,y,8)},
  slip(x,y,label=''){
   if(phase!=='play')return
   s.misses++;s.joy=0;buzz(34)
   if(s.combo>3)shout(tr('Combo lost','连击断了'))
   // A mistake costs a little of what was earned, so tapping at random
   // loses ground. A throw that falls short costs nothing.
   const fee=spec.soft||spec.quiet?0:min(s.score,toll)
   s.score-=fee;s.lost+=fee
   s.combo=spec.soft?floor(s.combo/2):0;shake=.3;float({x,y,t:0,label:(label||tr('Missed','哎呀'))+(fee?' −'+fee:''),col:'#ffb1a6',big:false});api.tone(45,.3)
  },
  note(x,y,label,col=milk){float({x,y,t:0,label,col,big:false})},
  shout(m){shout(m)},
  stars(){const g=goals();if(spec.quiet)return 1+(s.score>=g[1])+(s.score>=g[2]);return (s.score>=g[0])+(s.score>=g[1])+(s.score>=g[2])},
  finishWave(){if(phase==='play'&&s.left>.01){if(s.left>1)s.bonus(ceilTen(s.left*4),300,150,tr('Time bonus','时间奖励'));s.left=0}}
 }
 const ceilTen=n=>Math.ceil(n/5)*5
 // The first try is the real game. Each retry asks for less, and from the
 // third it is shorter too. The floor is two fifths of the first goal, which
 // still takes playing: no try is won by tapping at random.
 const ease=()=>[1,.75,.55,.4][min(3,s.assist)]
 const span=j=>round(spec.waves[j]*(s.assist>2?.7:s.assist>1?.85:1))
 const goals=()=>spec.goals.map((g,j)=>j?g:max(5,round(g*ease()/5)*5))
 const nextGoal=()=>max(5,round(spec.goals[0]*[1,.75,.55,.4][min(3,s.assist+1)]/5)*5)
 // What one mistake costs: a fortieth of the first star, in fives.
 // Keep a meaningful penalty on boards with many tappable targets,
 // even when we lower the first-star score.
 const toll=k.p.edition===2&&spec.id==='match'?15:k.p.edition===2&&spec.id==='find'?10:max(5,round(spec.goals[0]/40/5)*5)
 let phase='ready',clock=0,shake=0,banner='',bannerAge=9,shown=0,finished=false,after=0
 let floats=[],world=null
 // Announce the wave in the score strip. Matching cards, rhythm targets
 // and incoming hazards are already live when a wave starts.
 const dock=k.p.edition===2&&!spec.ownSet&&!unscored
 const clearField=dock&&(!!k.theft||['find','merge','ski','maze','row','herd','dive','glide','rhythm','dance','match','fish','share','trace'].includes(spec.id))
 const inStrip=()=>dock&&spec.id!=='echo'&&banner&&bannerAge<1.05&&phase!=='tally'&&!(instant&&auto)
 // A line of the memory before each wave. The demo stays wordless.
 const tale=auto||spec.quiet?null:k.tale||null
 const instructions=fullInk(spec.tip,37,19,4)
 const pages=tale?.lines.map(line=>line&&fullInk(line,31,17,6))
 const ending=tale?.last?fullInk(tale.last,40,20,4):[]
 const reading=m=>m?cap(.95+Array.from(m).length*(zh?.085:.04),1.7,3.3):0
 const page=j=>s.assist?null:tale?.lines[j]||null
 const lead=()=>reading(page(0)),pause=()=>reading(page(s.wave+1))||1.05
 const closing=()=>tale?.last&&s.stars()?min(1.7,.5+reading(tale.last)*.45):0
 let buzzed=0
 const buzz=n=>{if(auto||instant||clock===buzzed&&typeof n==='number')return;buzzed=clock;try{if(typeof navigator!=='undefined')navigator.vibrate?.(n)}catch{}}
 // Messages step aside for each other instead of piling up.
 const float=f=>{if(f.big||f.label.length>7)floats=floats.filter(o=>abs(o.x-f.x)>120||abs(o.y-f.y)>26||o.t>.5);while(floats.some(o=>abs(o.x-f.x)<70&&abs(o.y-f.y)<17&&o.t<.25)&&f.y>84)f.y-=19;floats.push(f);if(floats.length>7)floats.shift()}
 const shout=m=>{banner=m;bannerAge=0}
 const cue=()=>trimLabel(spec.tip,90)
 function fresh(){
  s.score=s.combo=s.top=s.wave=s.age=s.hits=s.misses=s.lost=s.joy=0;s.left=span(0);floats=[];shown=0;told=0;rushed=false
  s.speed=pace*(1-.08*min(3,s.assist));world=spec.make(s);world.wave?.(0)
 }
 fresh()
 function begin(){if(phase==='ready'){phase='count';clock=0;api.tone(64,.2)}}
 const live=()=>phase==='play'
 function tap(x,y){
  if(phase==='ready'){begin();world.aim?.(x,y);return}
  // A second tap turns the page for someone who has read it.
  if(tale&&clock>.5){if(phase==='count'&&clock<lead())clock=lead();else if(phase==='between'&&page(s.wave+1))clock=max(clock,pause()-.08)}
  if(live())world.tap?.(x,y)
 }
 function move(x,y){if(live()||phase==='count')world.move?.(x,y)}
 function up(x,y){if(live())world.up?.(x,y);else world.cancel?.()}
 function key(q){
  if(phase==='ready'&&/^(Arrow|Enter| |[1-9]$)/.test(q)){begin();return true}
  if(tale&&clock>.5&&/^(Enter| )/.test(q)){if(phase==='count'&&clock<lead())clock=lead();else if(phase==='between'&&page(s.wave+1))clock=max(clock,pause()-.08)}
  if(!live())return /^(Arrow|Enter| )/.test(q)
  return !!world.key?.(q)
 }
 function advance(dt){
  clock+=dt;bannerAge+=dt;shake=max(0,shake-dt);s.joy=max(0,s.joy-dt*.45)
  floats=floats.filter(f=>(f.t+=dt)<.95)
  shown=s.score-shown<1?s.score:mix(shown,s.score,min(1,dt*9))
  if(phase==='ready'){if(auto&&clock>.5)begin()}
  else if(phase==='count'){if(clock>lead()+(instant?.5:1.35)){phase='play';clock=0;shout(spec.names[0]);api.tone(76,.3);buzz(12)}}
  else if(phase==='play'){
   s.age+=dt;s.left-=dt
   if(!spec.quiet&&!auto){
    // Say so the moment a star is earned, so nobody plays on wondering.
    const n=s.stars();if(n>told){told=n;shout(['',tr('★ First star!','★ 第一颗星！'),tr('★★ Two stars!','★★ 两颗星！'),tr('★★★ Three stars!','★★★ 三颗星！')][n]);api.tone(84,.3);api.tone(91,.45,.1);buzz([10,40,20])}
    if(rush()&&!rushed){rushed=true;shout(tr('Double points!','双倍得分！'));api.tone(88,.3)}
   }
   if(auto)world.bot?.(dt)
   if(s.left<=0){
    s.left=0;clock=0;world.cancel?.()
    if(s.wave<waves-1){phase='between';if(spec.quiet)clock=1.06;else if(!page(s.wave+1))shout(tr('Wave ','第 ')+(s.wave+2)+tr('',' 关')+' · '+spec.names[s.wave+1]);if(!spec.quiet){api.tone(72,.25);api.tone(79,.35,.12);buzz(16)}}
    else{phase=world.finale&&!(instant&&auto)?'finale':'tally';if(!auto)settle()}
   }
  }else if(phase==='between'){
   if(clock>pause()){if(page(s.wave+1))shout(spec.names[s.wave+1]);s.wave++;s.left=span(s.wave);s.speed=pace*(1+.16*s.wave)*(1-.08*min(3,s.assist));world.wave?.(s.wave);phase='play';clock=0}
  }else if(phase==='finale'){if(clock>world.finale){phase='tally';clock=0}
  }else if(phase==='tally'){
   if(!unscored)for(let j=0;j<3;j++){const at=.45+.36*j;if(clock-dt<at&&clock>=at&&s.stars()>j){api.fx(214+86*j,150,sun);api.tone(67+5*j,.4);buzz(18)}}
   if(s.stars()<1){if(clock>2.3){s.assist++;fresh();phase=auto?'ready':'count';clock=0}}
   else if(clock>2.35+closing()&&!finished){finished=true;api.win()}
   else if(finished)after+=dt
  }
 }
 function settle(){
  const stars=s.stars()
  if(unscored||!stars)return
  const best=max(record,s.score)
  api.result?.({stars,score:s.score,best,fresh:s.score>record&&record>0,top:s.top})
  try{localStorage.setItem(bestKey,String(best))}catch{}
 }
 function header(){
  const g=goals(),w=258,x=158
  // On a painted place the score bar takes that place's colour.
  const tint=stageTint(k.stage),track=tint?.track||'#4d2241'
  rect(8,6,584,43,base,13);rect(11,9,578,37,tint?.bar||plum,11);rect(14,10,572,3,'#ffffff24',2)
  const title=inStrip(),feedback=clearField&&floats.at(-1)
  const compact=title||feedback,mult=dock&&s.mult>1
  k.prop(32,28,31);fitInk(round(shown),mult?80:98,29,mult?59:92,mult?22:25,sun)
  if(mult){rect(113,15,37,26,base,9);rect(115,17,33,22,s.mult>3?'#bc344b':'#ae4826',7);fitInk('×'+s.mult,132,29,31,18,milk)}
  const cy=compact?41:28,h=compact?4:12
  if(compact){
   rect(152,10,286,26,title?'#a92e50':'#351936',9);fitInk(title?banner:feedback.label,295,24,272,20,title?milk:feedback.col)
  }
  rect(x-3,cy-h/2-3,w+6,h+6,base,8);rect(x,cy-h/2,w,h,track,6)
  const f=cap(shown/g[2]);if(f>.02)rect(x,cy-h/2,w*f,h,f>=1?sun:pool,6);if(f>.05&&!compact)rect(x+3,23,w*f-6,3,'#ffffff66',2)
  g.forEach((v,j)=>{const a=x+w*min(1,v/g[2]),on=s.score>=v;dot(a,cy,compact?5.5:on?12:10.5,base);star(a,cy,compact?4:on?9.5:7,on?sun:'#a9788f')})
  // Time as a shrinking ring of light, so there is no number to watch.
  const u=cap(s.left/span(s.wave)),low=live()&&s.left<5
  for(let j=0;j<waves;j++){const a=463+j*22;dot(a,28,8,base);dot(a,28,5.6,j<s.wave||phase==='tally'?pool:j===s.wave?sun:'#8a5a76')}
  const tx=562;dot(tx,28,18,base);dot(tx,28,15,track)
  c.beginPath();c.moveTo(tx,28);c.arc(tx,28,14,-PI/2,-PI/2+2*PI*u);c.closePath();c.fillStyle=low&&sin(clock*12)>0?ruby:low?'#ff9a7c':sun;c.fill()
  dot(tx,28,8,base);fitInk(Math.ceil(s.left),tx,29,17,14,milk)
  if(!dock&&s.mult>1){const r=instant?0:sin(s.age*8)*1.5;glow(566,74,40,'#ff9b4a');rect(539-r,60-r,54+2*r,28+2*r,base,11);rect(542-r,63-r,48+2*r,22+2*r,s.mult>3?ruby:'#ef7d3f',9);fitInk('×'+s.mult,566,75,44,20,milk)}
 }
 function overlay(){
  if(!clearField)for(const f of floats){c.save();c.globalAlpha=cap((.95-f.t)*3);const y=f.y-(instant?12:34*smooth(f.t/.7)),z=f.big?21:17;label(f.label,cap(f.x,60,540),max(66,y),z,f.col);c.restore()}
  if(!inStrip()&&(!spec.ownSet||spec.showHeader)&&bannerAge<1.05&&banner&&phase!=='tally'){
   const u=instant?1:smooth(bannerAge/.16),out=cap((1.05-bannerAge)*5);c.save();c.globalAlpha=out
   if(spec.id==='echo'){
    rect(8,55,215,33,base,12);rect(11,58,209,27,'#c9425a',9);fitInk(banner,115,72,195,17,milk)
   }else{
    const wide=min(470,70+Array.from(banner).length*(zh?22:13.5));rect(300-wide/2*u,112,wide*u,44,base,14);rect(300-wide/2*u+4,116,max(0,wide*u-8),36,'#c9425a',11);if(u>.8)fitInk(banner,300,135,wide-26,23,milk)
   }
   c.restore()
  }
  const told=phase==='count'&&clock<lead()?0:phase==='between'&&page(s.wave+1)?s.wave+1:-1
  if(told>=0)chapter(told,told?pause():lead())
  else if(phase==='ready'||phase==='count'&&clock-lead()<1.35){
   rect(0,52,600,308,'#2415363d')
   const go=phase==='count'&&clock-lead()>.72
   const lines=instructions,tall=max(0,lines.length-2)*23
   rect(96,140-tall/2,408,98+tall,base,18);rect(100,144-tall/2,400,90+tall,'#fff3dc',15);rect(105,149-tall/2,390,3,'#ffffffb0')
   if(phase==='count'){fitInk(spec.quiet?tr('Stay a while','陪一会儿'):go?tr('Go!','开始！'):tr('Ready…','准备……'),300,193,340,38,go?'#c9425a':base)}
   else{
    lines.forEach((l,j)=>fitInk(l,300,(lines.length>1?168:180)-tall/2+j*23,374,19,base))
    const r=instant?0:sin(clock*5)*2,Y=216+tall/2;rect(222-r,Y-r,156+2*r,34+2*r,base,13);rect(226-r,Y+4-r,148+2*r,26+2*r,sun,10);fitInk(tr('Tap to start','点一下开始'),300,Y+18,138,18,base)
   }
  }
  if(!unscored&&phase==='tally'){
   const n=s.stars(),u=instant?1:smooth(clock/.3)
   rect(0,52,600,308,'#24153670')
   c.save();c.translate(300,196);c.scale(u,u);c.translate(-300,-196)
   // Make room below the score for the full ending, within 360 pixels.
   const endingHeight=12+ending.length*19
   if(closing())c.translate(0,-max(0,endingHeight-49))
   rect(128,92,344,204,base,22);rect(133,97,334,194,'#fff3dc',18);rect(133,97,334,40,'#ffe1a8',18)
   fitInk(spec.quiet?tr('Still here','一直都在'):n===3?tr('Perfect run!','完美！'):n===2?tr('So good!','太棒了！'):n?tr('You did it!','过关！'):s.score>=goals()[0]*.7?tr('So close!','差一点！'):tr('Not yet!','还没到！'),300,118,300,24,'#a22b49')
   for(let j=0;j<3;j++){
    const on=n>j&&clock>.45+.36*j,z=on&&!instant?1+.5*max(0,1-(clock-.45-.36*j)/.22):1,x=214+86*j,y=j===1?168:174
    dot(x,y,31,base);dot(x,y,27,on?'#fff0b4':'#e6c9b8');star(x,y,25*z,base);star(x,y,20.5*z,on?sun:'#c9a2a0')
   }
   fitInk(round(shown),300,226,240,33,base)
   const beat=record&&s.score>record
   if(closing()&&clock>1.25){
    c.save();c.globalAlpha*=instant?1:smooth((clock-1.25)/.3)
    rect(96,302,408,endingHeight+6,base,14);rect(100,306,400,endingHeight-2,'#fff3dc',11)
    ending.forEach((l,j)=>fitInk(l,300,321+j*19,384,17,'#a22b49'));c.restore()
   }
   fitInk(spec.quiet?tr('lights gathered','收集到的光'):n?beat?tr('New best!','新纪录！'):record?tr('Best ','最高 ')+record:tr('Best combo ','最高连击 ')+s.top:tr('First star at '+goals()[0]+'. ','一颗星要 '+goals()[0]+' 分。')+(s.assist>2?tr('Once more.','再来一次。'):tr('Next try: '+nextGoal()+'.','下次只要 '+nextGoal()+' 分。')),300,262,300,18,beat?'#c9425a':'#81506a')
   c.restore()
  }
 }
 // One line of the memory on a page of its own, while the game holds still.
 function chapter(wave,length){
  const m=pages[wave],h=50+m.length*26,y=round(196-h/2)
  const a=instant?1:min(smooth(clock/.22),smooth((length-clock)/.2)),rise=instant?0:(1-smooth(clock/.22))*12
  rect(0,52,600,308,'#24153650')
  c.save();c.globalAlpha*=cap(a);c.translate(0,rise)
  rect(76,y,448,h,base,20);rect(80,y+4,440,h-8,'#fff3dc',17);rect(86,y+9,428,3,'#ffffffb0',2)
  rect(246,y-14,108,28,base,11);rect(249,y-11,102,22,'#c9425a',9);fitInk(tr('Wave ','第 ')+(wave+1)+tr('',' 关'),300,y+1,92,15,milk)
  m.forEach((l,j)=>fitInk(l,300,y+41+j*26,412,21,base))
  for(let j=0;j<waves;j++)dot(300+(j-(waves-1)/2)*15,y+h-13,j===wave?4.4:3,j<=wave?'#c9425a':'#dcbfae')
  c.restore()
 }
 function label(m,x,y,size,col){
  const n=min(dock?572:Infinity,Array.from(m).length*size*(zh?.8:.56)+18)
  if(dock){x=cap(x,n/2+6,594-n/2);y=cap(y,55+size*.72,354-size*.72)}
  rect(x-n/2,y-size*.72,n,size*1.44,'#381b39e0',9);fitInk(m,x,y+1,n-10,size,col)
 }
 // A disposable auto-run renders the action without a countdown, score
 // display or caption. It has no access to a live run or a player's record.
 function reviewFrame(t){
  if(!auto)return
  if(typeof world.inspect==='function')return world.inspect('play')
  phase='play'
  for(let j=0;j<46;j++){s.age+=.05;s.left-=.05;world.bot?.(.05);world.step(.05)}
  c.save();decor?.back(t);world.paint(t,0,0);decor?.front(t);c.restore()
 }
 function draw(t,dt,elapsed=dt){
  dt=min(dt,.06)
  // Demos should open on the action, not an instruction card. The real
  // player still receives the countdown before accepting a first gesture.
  if(auto&&spec.ownSet&&!instant&&phase==='ready'){phase='play';clock=0}
  if(instant&&auto)dt=0
  if(instant&&auto&&phase==='ready'){phase='play';for(let j=0;j<46;j++){s.age+=.05;world.bot?.(.05);world.step(.05)}}
  // Slow frames should give players time to react without stretching
  // the countdown, chapter cards and ending. A frozen frame earns no time.
  const waiting=phase==='count'||phase==='between'||phase==='finale'||phase==='tally'
  advance(!auto&&waiting&&dt>0?max(dt,min(elapsed,.25)):dt)
  if(!['tally','ready','finale'].includes(phase))world.step(phase==='play'?dt:0)
  c.save()
  if(shake>0&&!instant)c.translate(sin(shake*70)*shake*15,cos(shake*55)*shake*9)
  // What was painted for the memory goes behind and in front of its game.
  decor?.back(t)
  world.paint(t,dt,phase==='finale'?clock:phase==='tally'&&world.finale?world.finale:0)
  decor?.front(t)
  burst(dt,t)
  c.restore()
  if((!spec.ownSet||spec.showHeader)&&!unscored)header()
  if(!(instant&&auto))overlay()
 }
 return {tap,move,up,key,draw,reviewFrame,hover:!!spec.hover,cancel(){world.cancel?.()},finished:()=>finished&&after>.5,solvedView:draw,state:s,get world(){return world},begin,bot(dt){if(phase==='play')world.bot?.(dt)}}
}
function wrapInk(m,n){
 const words=/\s/.test(m)?m.split(' '):Array.from(m),gap=/\s/.test(m)?' ':'',out=['']
 for(const w of words){const next=out.at(-1)?out.at(-1)+gap+w:w;if(next.length>n&&out.at(-1))out.push(w);else out[out.length-1]=next}
 return out
}
// Keep every word of the supplied instruction or memory. Most text fits
// unchanged. Long words, mixed scripts and emoji need a second pass.
// Called once per card rather than once per frame.
function fullInk(value,latin,wide,rows){
 const text=String(value||'').trim().replace(/\s+/gu,' ')
 const n=/[\u3000-\u30ff\u3400-\u9fff\uac00-\ud7af]/u.test(text)?wide:latin
 const plain=wrapInk(text,n)
 if(plain.length<=rows&&plain.every(l=>l.length<=n)&&!/[\p{Mark}\u200d\p{Extended_Pictographic}]/u.test(text))return plain
 const chars=typeof Intl!=='undefined'&&Intl.Segmenter?
  Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text),q=>q.segment):Array.from(text)
 const lines=[]
 for(let start=0;start<chars.length;){
  const left=rows-lines.length,width=max(n,Math.ceil((chars.length-start)/left))
  let end=min(chars.length,start+width)
  if(end<chars.length){
   const gap=chars.lastIndexOf(' ',end)
   if(gap>start&&chars.length-gap-1<=(left-1)*width)end=gap
  }
  lines.push(chars.slice(start,end).join('').trim())
  start=end+(chars[end]===' '?1:0)
 }
 return lines
}
const arcadeBook={}

// ------------------------------------------------------------------ catch
// Things rain down in patterns. Stack them as high as you dare: a tall stack
// is worth far more at the cart, but it is slow, and one knock spills half.
arcadeBook.catch=k=>({id:'catch',waves:[17,19,21],goals:[2000,3600,5400],hover:true,
 names:k.tr(['Here they come',k.cast?.bother?'Watch out':'Watch the prickles','Everything at once'],['来了来了',k.cast?.bother?'小心':'小心带刺的','全都掉下来了']),
 // A memory with its own nuisance painted for it dodges that, not the cactus.
 tip:k.tr('Catch '+k.name+'. A taller stack is worth more at the cart. Dodge the '+(k.cast?.bother?.name||'cactus')+'!','接住'+k.name+'。叠得越高，送到推车越值钱。躲开'+(k.cast?.bother?.name||'仙人掌')+'！'),
 goal:k.tr('Move the basket with your finger, the mouse or the arrow keys. Catch the falling things, then take them to the cart on the right to bank them. Tall stacks pay more but move slowly. '+(k.cast?.bother?'The '+k.cast.bother.name:'A cactus')+' knocks half of them out.',
  '用手指、鼠标或方向键移动篮子。接住掉下来的东西，再送到右边的推车。叠得越高越值钱，但也越慢。碰到仙人掌会掉一半。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,bad=k.cast?.bother?.draw||charmProp(k.item==='cactus'?'pinecone':'cactus','green')||charmProp('star','red'),look=dressing(k)
  const treats=k.bits.filter(b=>b.draw&&b.item!==k.item)
  let x=300,goal=300,falling=[],queue=[],stack=[],next=.2,hurt=0,sent=[],lean=0,bird=null,birdIn=6,full=0
  const CART=548,rim=()=>284
  const drop=(kind,at,wait=0,o={})=>queue.push({kind,x:cap(at,56,462),wait,...o})
  function pattern(){
   const r=s.rnd,w=s.wave,a=80+r()*370,q=floor(r()*(w?6:3)),dir=a>270?-1:1
   if(q===0){for(let j=0;j<4+w;j++)drop('main',a+dir*j*48,j*.26);next=1.5}
   else if(q===1){drop('main',a);drop('main',a+dir*200,.62);drop('main',a+dir*40,1.24);next=1.75}
   else if(q===2){for(let j=0;j<3;j++)drop('main',a+(j%2?34:-34),j*.24);if(w)drop('bad',a+dir*105,.3);next=1.2}
   else if(q===3){drop('bad',a);drop('treat',a+dir*58,.1);drop('bad',a+dir*116,.2);next=1.15}
   else if(q===4){for(let j=0;j<5;j++)drop(j===2?'treat':'main',270+170*sin(j*1.25+a),j*.23);drop('bad',a,.5);next=1.6}
   else{for(let j=0;j<4;j++)drop('bad',90+j*110+(r()*40-20),.12*j);drop('gold',a,.95);next=1.6}
   next/=min(1.6,s.speed*(w===2?1.12:1))
  }
  const heavy=()=>cap(stack.length/14)
  function bank(){
   const n=stack.length;if(n<1)return
   s.bonus(n*n*3+n*4,CART-34,206,n>=9?s.tr('Huge haul!','大丰收！'):n>=5?s.tr('Nice stack!','叠得好！'):s.tr('Banked','入账'))
   stack.forEach((v,j)=>sent.push({v,x,y:rim()-14-j*13,t:-j*.035}));stack=[]
  }
  return {
   aim(a){goal=cap(a,52,548)},tap(a){goal=cap(a,52,548)},move(a){goal=cap(a,52,548)},
   key(q){if(q==='ArrowLeft')goal=cap(x-(105-40*heavy()),52,548);else if(q==='ArrowRight')goal=cap(x+(105-40*heavy()),52,548);else if(q==='ArrowDown'||q===' ')goal=x;else return false;return true},
   wave(){queue=[];next=.3},
   step(dt){
    if(!dt)return
    hurt=max(0,hurt-dt);full=max(0,full-dt)
    if((next-=dt)<=0)pattern()
    for(const q of queue)q.wait-=dt
    for(const q of queue.filter(q=>q.wait<=0))falling.push({...q,y:52,v:(132+26*s.wave)*(q.kind==='gold'?1.25:q.kind==='bad'?.93:1)*(.92+s.rnd()*.16)*min(1.35,s.speed),turn:s.rnd()*6,swing:s.wave?s.rnd()*30:0})
    queue=queue.filter(q=>q.wait>0)
    if((birdIn-=dt)<=0&&!bird){bird={x:-30,dir:1,drop:120+s.rnd()*280,done:false};if(s.rnd()>.5){bird.x=630;bird.dir=-1}birdIn=9}
    if(bird){bird.x+=bird.dir*150*dt;if(!bird.done&&(bird.x-bird.drop)*bird.dir>0){bird.done=true;falling.push({kind:'gold',x:bird.x,y:104,v:120,turn:0,swing:0})}if(bird.x<-40||bird.x>640)bird=null}
    const vmax=(700-250*heavy())*(hurt?.4:1),was=x
    x+=cap((goal-x)*13*dt,-vmax*dt,vmax*dt);lean=mix(lean,cap((x-was)/max(dt,.001)/900,-1,1),min(1,dt*7))
    const top=rim()-stack.length*13*.0
    for(const f of falling){
     const old=f.y;f.y+=f.v*dt;f.turn+=dt*2;f.X=f.x+f.swing*sin(f.y*.03)
     if(old<top+4&&f.y>=top-6&&abs(f.X-x)<(f.kind==='bad'?42:55)){
      f.gone=true
      if(f.kind==='bad'){
       const lost=Math.ceil(stack.length/2);for(let j=0;j<lost;j++){const v=stack.pop();falling.push({kind:'lost',v,x,y:rim()-30,v0:0,v:-160-60*s.rnd(),turn:0,swing:0,push:(s.rnd()-.5)*260})}
       hurt=.55;s.slip(x,250,k.cast?.bother?s.tr('Oops!','哎呀！'):s.tr('Ouch!','扎到了！'))
      }else{
       const treat=f.kind==='treat'
       if(stack.length<14)stack.push(f.kind==='gold'?'gold':treat?f.pick??0:'main')
       s.add(f.kind==='gold'?40:treat?20:10,f.X,250,f.kind==='gold'?s.tr('Golden','金色的'):treat?trimLabel(treats[f.pick??0]?.source||s.tr('Treat','惊喜'),14):'')
       if(stack.length>=14&&!(full>0)){full=2.4;s.shout(s.tr('Full! To the cart →','满了！去推车 →'))}
       else if(stack.length===5&&!s.told){s.told=true;s.shout(s.tr('Cart them for a bonus →','送去推车拿奖励 →'))}
      }
     }else if(f.y>352){f.gone=true;if(f.kind==='main'){s.combo=max(0,s.combo-2);api_soft(f)}}
    }
    falling=falling.filter(f=>!f.gone)
    for(const f of falling)if(f.kind==='lost'){f.v+=640*dt;f.x+=f.push*dt}
    if(x>CART-62&&stack.length&&s.live)bank()
    for(const f of sent)f.t+=dt
    sent=sent.filter(f=>f.t<.5)
   },
   bot(){
    const soon=falling.filter(f=>f.kind!=='lost'&&f.kind!=='bad'&&f.y<276).sort((a,b)=>(284-a.y)/a.v-(284-b.y)/b.v)
    const risk=falling.find(f=>f.kind==='bad'&&f.y>190&&f.y<290&&abs(f.X-x)<62)
    if(stack.length>=9&&(!soon[0]||soon[0].y<170)||s.left<1.4&&stack.length)goal=530
    else if(risk)goal=x+(risk.X>x?-80:80)
    else if(soon[0])goal=soon[0].X??soon[0].x
   },
   paint(t){
    look.sky(t);look.garland(t);look.crowd(t,262,s.joy,0,600)
    look.ground(t,271)
    oval(CART,330,54,9,'#2b153377')
    // The cart, with everything already banked piled inside.
    const load=min(9,floor(s.score/130))
    for(let j=0;j<load;j++)k.prop(CART-27+(j%4)*18,272-floor(j/4)*14,27)
    // The cart and the basket are painted for the memory when they can be.
    if(!k.part('cart')?.(CART,299,108,74)){
     poly(base,CART-48,268,CART+48,268,CART+38,318,CART-38,318);poly('#d9704f',CART-43,273,CART+43,273,CART+35,313,CART-35,313);for(let j=0;j<4;j++)rect(CART-36+j*20,273,4,40,'#a84a44');rect(CART-46,268,92,8,base,3);rect(CART-44,270,88,3,sun)
     for(const d of [-1,1]){dot(CART+d*24,322,12,base);dot(CART+d*24,322,8,'#ffd99c');dot(CART+d*24,322,3,base)}
    }
    if(stack.length>2){const b=instant?0:4*sin(t*7);poly(base,CART-16,226+b,CART+16,226+b,CART,250+b);poly(sun,CART-10,230+b,CART+10,230+b,CART,245+b)}
    if(bird){const f=instant?0:sin(t*14)*9;for(const d of [-1,1]){line(bird.x,96,bird.x+d*19,88-f,base,8);line(bird.x,96,bird.x+d*19,88-f,milk,4)}oval(bird.x,97,14,9,base);oval(bird.x,97,11.5,6.6,'#7fc4e8');poly('#ffb340',bird.x+bird.dir*11,94,bird.x+bird.dir*20,97,bird.x+bird.dir*11,100);if(!bird.done){glow(bird.x,120,26,sun);k.prop(bird.x,118,30)}}
    for(const f of falling){
     const a=f.X??f.x,lost=f.kind==='lost'
     if(!lost)oval(a,337,12+f.y*.05,4,'#1f0f2a55')
     if(f.kind==='bad'){dot(a,f.y,24,ruby+'55');bad(a,f.y,44,instant?0:.3*sin(f.turn),t)}
     else if(f.kind==='gold'){glow(a,f.y,46,'#ffd23f');k.prop(a,f.y,46,.3*sin(f.turn),t);star(a+17,f.y-16,8,sun)}
     else if(f.kind==='treat'){f.pick??=floor(s.rnd()*max(1,treats.length));glow(a,f.y,38,'#9ff3e2');(treats[f.pick]?.draw||charmProp('gift','pink'))(a,f.y,42,.2*sin(f.turn),t)}
     else if(lost&&typeof f.v==='number')k.prop(a,f.y,30,f.y*.05)
     else k.prop(a,f.y,41,.3*sin(f.turn),t)
    }
    // Two of you, one basket, and a stack that leans when you hurry.
    for(const d of [-1,1])pilot(x+d*64,332,1.18,s.joy>.75?'cheer':abs(lean)>.12?'run':'idle',lean<-.05?-1:1,d>0)
    const shown=stack.slice(-14);shown.forEach((v,j)=>{const w=lean*-1*(j*j)*.55+(instant?0:sin(t*5+j*.5)*j*.12);(typeof v==='number'?treats[v]?.draw||k.prop:k.prop)(x+w+(j%2?6:-6),rim()-4-j*12.5,29,w*.01);if(v==='gold')star(x+w+14,rim()-10-j*12.5,5,sun)})
    if(k.part('basket')?.(x,rim()+19,116,54)){if(hurt||stack.length>=14)rect(x-50,rim()-3,100,5,hurt?ruby:pool,3)}
    else{
     poly(base,x-52,rim(),x+52,rim(),x+39,rim()+42,x-39,rim()+42);poly('#b4543c',x-47,rim()+4,x+47,rim()+4,x+36,rim()+38,x-36,rim()+38)
     for(let j=0;j<3;j++)for(let q=-3;q<4;q++)rect(x+q*11-5+(j%2)*3,rim()+11+j*9,9,6,(q+j)%2?'#ffc989':'#ec9e5a',2)
     rect(x-53,rim()-4,106,11,base,5);rect(x-50,rim()-2,100,6,hurt?ruby:stack.length>=14?pool:sun,3)
    }
    if(stack.length>2){dot(x,rim()+25,12,base);fitInk(stack.length,x,rim()+26,20,16,milk)}
    for(const f of sent)if(f.t>0){const u=f.t/.5;k.prop(mix(f.x,CART,u),mix(f.y,280,u)-60*sin(PI*u),26)}
    look.front(t)
   }
  }
  function api_soft(f){if(s.combo)s.note(f.X??f.x,322,s.tr('Dropped','掉了'),'#ffc9bd')}
 }})

// ------------------------------------------------------------------- toss
// Pull back and let go, anywhere on the screen. Near baskets are safe, far
// ones pay more, and the best one never stops moving.
arcadeBook.aim=k=>({id:'aim',soft:true,waves:[17,19,20],goals:[250,550,950],
 names:k.tr(['Find your arm','They’re moving','Into the wind'],['先找手感','篮子动起来了','起风了']),
 tip:k.tr('Pull back, then let go to throw '+k.name+'. Far baskets pay more.','往后拉再松手，把'+k.name+'扔出去。越远分越高。'),
 goal:k.tr('Press anywhere, pull back like a slingshot and release. Longer pulls throw harder. Dead center counts as a swish. With a keyboard, use the arrows to aim and Space to throw.',
  '按住屏幕往后拉，像弹弓一样松手。拉得越长越用力。正中篮心有额外分。用键盘时，方向键瞄准，空格扔出。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,G=640,O=[104,258],look=dressing(k)
  const treat=k.bits.find(b=>b.draw&&b.item!==k.item)
  let from=null,pull=[-78,52],shots=[],reload=0,wind=0,gust=0,aimAge=0
  // What is tossed is the memory's things, one after another, with the main object first.
  // What goes in lands in a pile on the floor below.
  const set=[k.prop,...playPics(k)],haul=haulOf(set.length>1?set:[],[[250,348],[420,348]],{size:27,cols:4,most:12});let turn=0
  const spots=[[262,292,36,10],[352,236,31,15],[448,292,33,15],[468,178,27,25],[552,232,25,30],[330,150,26,25],[548,142,22,40]]
  let baskets=[]
  function place(b,j){
   const taken=baskets.filter(o=>o!==b).map(o=>o.slot);let q
   const pool=s.wave===0?[0,1,2,3]:s.wave===1?[1,2,3,4,5]:[1,2,3,4,5,6]
   do q=pool[floor(s.rnd()*pool.length)];while(taken.includes(q)||q===b.slot)
   const [x,y,r,v]=spots[q];Object.assign(b,{slot:q,x0:x,y0:y,r,v,born:0,swing:s.wave&&(j||s.wave>1)?20+s.rnd()*22:0,rate:1.1+s.rnd()*.8,phase:s.rnd()*6,treat:s.wave>0&&j===2})
  }
  const at=(b,t)=>[b.x0+b.swing*sin(t*b.rate+b.phase),b.y0+(b.slot>2?b.swing*.35*cos(t*b.rate*.8+b.phase):0)]
  const speed=()=>{const m=min(120,Math.hypot(...pull))||1;const f=m/Math.hypot(...pull);return [-pull[0]*f*5.35,-pull[1]*f*5.35]}
  function fire(){if(reload>0)return;const [vx,vy]=speed();if(Math.hypot(vx,vy)<120)return;shots.push({x:O[0],y:O[1],vx,vy,t:0,bank:0,pic:turn++%set.length});reload=.32;s.threw=(s.threw||0)+1}
  const blocker=()=>s.wave?[318+60*sin(s.age*.9),190+44*cos(s.age*1.25)]:null
  return {
   tap(x,y){from=[x,y];pull=[0,0];aimAge=0},
   move(x,y){if(from){pull=[x-from[0],y-from[1]]}},
   up(x,y){if(!from)return;if(Number.isFinite(x))pull=[x-from[0],y-from[1]];from=null;if(Math.hypot(...pull)>24)fire();else s.note(140,206,s.tr('Pull back further','再往后拉一点'))},
   cancel(){from=null},
   key(q){
    const a=Math.atan2(pull[1],pull[0]),m=min(120,max(60,Math.hypot(...pull)));let A=a,M=m
    if(q==='ArrowUp')A-=.07;else if(q==='ArrowDown')A+=.07;else if(q==='ArrowRight')M=min(120,m+6);else if(q==='ArrowLeft')M=max(50,m-6);else if(q===' '||q==='Enter'){fire();return true}else return false
    pull=[M*cos(A),M*sin(A)];aimAge=0;return true
   },
   wave(n){if(!n){baskets=[{},{},{}];baskets.forEach(place)}else baskets.forEach(place);wind=n===2?(s.rnd()>.5?1:-1)*70:0},
   step(dt){
    if(!dt)return
    reload=max(0,reload-dt);aimAge+=dt;haul.step(dt)
    if(s.wave===2&&(gust+=dt)>6){gust=0;wind=-wind;s.shout(wind>0?s.tr('Wind →','风 →'):s.tr('← Wind','← 风'))}
    for(const b of baskets)b.born+=dt
    const wall=blocker()
    for(const q of shots){
     const steps=3
     for(let j=0;j<steps&&!q.done;j++){
      const h=dt/steps,oy=q.y;q.t+=h;q.vx+=wind*h;q.vy+=G*h;q.x+=q.vx*h;q.y+=q.vy*h
      if(wall&&!q.hit&&Math.hypot(q.x-wall[0],q.y-wall[1])<31){q.hit=true;q.vx*=-.45;q.vy=-abs(q.vy)*.4;s.note(wall[0],wall[1]-30,s.tr('Blocked!','被挡住了！'),'#ffb1a6')}
      for(const b of baskets){
       const [x,y]=at(b,s.age)
       if(b.born>.15&&q.vy>0&&oy<y&&q.y>=y&&abs(q.x-x)<b.r){
        q.done=true;const clean=abs(q.x-x)<b.r*.36
        haul.take(q.pic,x,y);s.add(b.v*(b.treat?1.6:1)*(clean?1.5:1)*(q.bank?1.5:1),x,y-26,q.bank?s.tr('Off the bounce!','反弹进！'):clean?s.tr('Swish!','空心！'):b.treat?trimLabel(treat?.source||s.tr('Bonus','奖励'),12):'')
        place(b,baskets.indexOf(b));break
       }
       if(q.vy>0&&oy<y+3&&q.y>=y-3&&abs(abs(q.x-x)-b.r)<7){q.vy*=-.42;q.vx+=q.x>x?60:-60;q.y=y-4}
      }
      if(q.y>326&&!q.done){q.y=326;q.vy*=-.55;q.vx*=.7;q.bank++;if(q.bank>1||abs(q.vy)<60)q.done=q.miss=true}
      if(q.x>592){q.x=592;q.vx=-abs(q.vx)*.6;q.bank=max(1,q.bank)}
      if(q.x<-30)q.done=q.miss=true
     }
     if(q.miss)s.slip(cap(q.x,60,540),300,s.tr('Miss','没进'))
    }
    shots=shots.filter(q=>!q.done)
   },
   bot(){
    if(reload>0||shots.length>1||aimAge<.42)return
    let plan
    for(const b of baskets.slice().sort((a,z)=>z.v-a.v)){
     for(let T=.55;T<1.35;T+=.04){const [x,y]=at(b,s.age+T),vx=(x-O[0])/T-.5*wind*T,vy=(y-O[1]-.5*G*T*T)/T;if(Math.hypot(vx,vy)<636&&vy+G*T>90){plan=[vx,vy];break}}
     if(plan)break
    }
    if(plan){const e=(s.rnd()-.5)*14;pull=[-(plan[0]+e)/5.35,-(plan[1]+e)/5.35];fire();aimAge=0}
   },
   paint(t){
    look.sky(t);look.garland(t);look.crowd(t,300,s.joy,150,600,.86)
    look.ground(t,306);haul.paint(t)
    for(let j=0;j<9;j++)rect(j*70-((j*13)%9),326+j%3*9,38,2,'#ffe0b033')
    if(wind)for(let j=0;j<16;j++){const x=((j*97+s.age*wind*3.4)%640+640)%640-20,y=74+(j*53)%210;line(x,y,x-(wind>0?18:-18),y+2,'#fff5dfaa',2)}
    const wall=blocker()
    for(const b of baskets.slice().sort((a,z)=>a.y0-z.y0)){
     const [x,y]=at(b,s.age),r=b.r,u=instant?1:smooth(b.born/.22)
     if(b.slot===0||b.slot===2){rect(x-3,y+24,6,30,base)}else{line(x,y+20,x,y+34,base,4);setPieces.shelf(x-r-8,y+33,r*2+16)}
     c.save();c.translate(x,y);c.scale(u,u)
     if(b.v>=25)glow(0,4,r+26,b.treat?'#7fe9da':'#ffbe55')
     if(!k.part('basket')?.(0,16,r*2+12,44)){
      oval(0,0,r+4,9,base);oval(0,0,r+1,6.5,'#4d2241')
      poly(base,-r-3,1,r+3,1,r*.7+3,36,-r*.7-3,36);poly(b.treat?'#2f9d93':b.v>=25?'#d95a4a':'#c77e4f',-r,4,r,4,r*.7,32,-r*.7,32)
      for(let j=-2;j<=2;j++)rect(j*r*.34-1.5,6,3,26,'#ffffff3a');rect(-r-4,-3,r*2+8,7,base,3);rect(-r-2,-1.4,r*2+4,3.4,sun,2)
     }
     if(b.treat&&treat)treat.draw(0,19,25);else{dot(0,19,12,base);fitInk(b.v,0,20,21,15,milk)}
     c.restore()
    }
    if(wall){const [x,y]=wall;line(x,52,x,y-24,base,3);dot(x,y,31,base);dot(x,y,28,'#8a4f7c');dot(x-6,y-7,18,'#b06f9d');pixelCharm('🐈',x,y,42,t)}
    // The arc is honest, but it stops halfway. The rest is yours to judge.
    const [vx,vy]=speed(),ready=from||s.auto||aimAge<6
    if(ready&&Math.hypot(vx,vy)>120&&s.phase==='play')for(let j=1;j<=9;j++){const T=j*.055,x=O[0]+vx*T+.5*wind*T*T,y=O[1]+vy*T+.5*G*T*T;dot(x,y,6-j*.35,base);dot(x,y,4-j*.28,Math.hypot(...pull)>=118?'#ffb48c':milk)}
    if(!from&&s.phase==='play'&&!shots.length&&!s.threw){const u=instant?.6:(t*.7)%1;const x=O[0]+30-70*u,y=O[1]-6+44*u;dot(x,y,14,'#381b3999');dot(x,y,11,'#fff3dccc')}
    pilot(62,322,1.72,from||shots.some(q=>q.t<.25)?'throw':s.joy>.6?'cheer':'idle',1);pilot(k.sceneExtras?32:24,330,k.sceneExtras?1.17:1.32,s.joy>.35?'cheer':'idle',1,true)
    if(!shots.some(q=>q.t<.2)){const f=from?min(1,Math.hypot(...pull)/120):0,[a,b]=from?[pull[0]*.22*f,pull[1]*.22*f]:[0,0];line(O[0]-7,O[1]+8,O[0]+a,O[1]+b,base,4);set[turn%set.length](O[0]+a,O[1]+b,38+4*f,0,t)}
    for(const q of shots){for(let j=1;j<4;j++)dot(q.x-q.vx*.018*j,q.y-q.vy*.018*j,7-j*1.6,'#fff2c477');set[q.pic](q.x,q.y,36,q.t*7,t)}
    look.front(t,true)
   }
  }
 }})

// ------------------------------------------------------------------ guard
// The thief comes from everywhere. Boop the nose before it reaches the food,
// but keep your hands off your friend.
arcadeBook.guard=k=>({id:'guard',waves:[17,19,21],goals:[900,2200,4000],
 names:k.tr(['Here comes trouble','Sneakier','A full raid'],['小偷来了','越来越贼','全面偷袭']),
 tip:k.tr('Boop '+k.who+' before '+k.name+' gets taken. Don’t boop your friend!','在'+k.name+'被拿走前，点'+k.who+'一下。别点到自己人！'),
 goal:k.tr('Tap '+k.who+' as soon as it pops up. Faster boops score more. If it gets away with food, tap it as it runs to win the food back. On a keyboard, press the number shown at each spot.',
  k.who+'一冒头就点它，越快分越高。要是它叼着吃的跑了，趁它跑的时候再点一下就能抢回来。用键盘时，按位置上的数字。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,look=dressing(k),{thief,animal,petTint,theft}=k
  const single=theft?.single,lap=!!theft?.senderLap
  const friend=lap?k.friendOf[0]:k.friend
  // Behind the table, then from under its front edge.
  const holes=[[96,196],[232,192],[368,192],[504,196],[88,332],[300,338],[512,332]]
  const FOOD=9;let food=FOOD,pops=[],next=.4,run=null,boops=[],calm=0
  const span=()=>max(.82,1.75-.24*s.wave)/min(1.4,s.speed)
  function spawn(){
   const free=holes.map((_,j)=>j).filter(j=>!pops.some(p=>p.hole===j));if(!free.length)return
   const hole=free[floor(s.rnd()*free.length)],q=s.rnd()
   const kind=q<.17?'friend':s.wave&&q<.36?'tough':s.wave&&q<.5?'fake':'thief'
   pops.push({hole,kind,t:0,span:span()*(kind==='tough'?1.45:kind==='fake'?.55:kind==='friend'?1.1:1),need:kind==='tough'?2:1,hit:0,alt:s.rnd()>.5})
  }
  function strike(p){
   const [x,y]=holes[p.hole]
   if(p.hit||p.gone)return
   if(p.kind==='friend'){p.hit=.01;s.slip(x,y-52,s.tr('That’s '+friend+'!','那是'+friend+'！'));return}
   if(--p.need>0){s.note(x,y-58,s.tr('Again!','再来一下！'),sun);p.bump=.2;api_boop(x,y);return}
   p.hit=.01;const quick=1-cap(p.t/p.span)
   s.add(10+round(14*quick),x,y-54,p.kind==='fake'?s.tr('Too fast for you!','眼疾手快！'):quick>.62?s.tr('Boop!','点中！'):'');api_boop(x,y)
  }
  const api_boop=(x,y)=>boops.push({x,y,t:0})
  function draw(p,lead){
   const [x,y]=holes[p.hole],front=p.hole>3,u=instant?1:p.hit?1-cap(p.hit/.22):min(smooth(p.t/.16),cap((p.span-p.t)/.12))
   const rise=(1-u)*62,Y=y+rise,shy=p.hit?-.2:0
   if(p.kind==='friend'){pilot(x,Y+(front?14:20),front?2:1.72,'cheer',x>300?-1:1,!lap);return}
   const s1=front?62:54
   if(thief==='hand'){
    const reach=cap(p.t/p.span),a=Math.atan2(222-Y,300-x);c.save();c.translate(x,Y);c.rotate(p.hit?a+PI:a)
    rect(-74,-13,72+20*reach,26,base,9);rect(-72,-10,58,20,p.kind==='tough'?'#a5405f':'#4f8fd6',7);rect(-18,-9,24+20*reach,18,'#f3b48c',7)
    for(let j=-1;j<2;j++){rect(4+20*reach,j*7-4,17,7,base,3);rect(4+20*reach,j*7-2.4,15,4.4,'#f7c19b',2)}c.restore()
   }else{
    if(p.kind==='tough')glow(x,Y-20,48,'#ff7a5a')
    if(!theft||lead)animal(x,Y-18,s1,thief,petTint,shy+(instant?0:.08*sin(p.t*14)),!!p.hit)
    else{
     // Multiple simultaneous targets belong to the same pet.
     dot(x,Y-18,29,base);dot(x,Y-18,26,milk)
     oval(x,Y-10,14,10,base);oval(x,Y-11,10,7,k.fur)
     for(const d of [-1,1])for(const j of [0,1]){
      const X=x+d*(6+11*j),v=Y-30+5*j
      oval(X,v,5,6,base);oval(X,v,3,4,k.fur)
     }
    }
    if(p.kind==='tough'){rect(x-23,Y-58,46,9,base,4);rect(x-14,Y-74,28,19,base,5);rect(x-12,Y-72,24,15,p.need>1?'#6b3f86':'#a5405f',4);rect(x-21,Y-57,42,5,p.need>1?'#6b3f86':'#a5405f',2)}
    if(p.hit)for(let j=0;j<3;j++)star(x+22*cos(p.hit*15+j*2.1),Y-48+7*sin(p.hit*15+j*2.1),5,sun)
    else if(!theft||lead)for(const d of [-1,1]){oval(x+d*21,Y+10,9.5,7,base);oval(x+d*21,Y+9.4,7.4,5,k.fur)}
   }
   // A shrinking ring says how long is left before it grabs.
   if(!p.hit){const z=1-cap(p.t/p.span);c.beginPath();c.arc(x,Y-20,s1*.62,-PI/2,-PI/2+2*PI*z);c.lineWidth=5;c.strokeStyle=z<.35?ruby:sun;c.stroke()}
  }
  return {
   tap(x,y){
    if(run&&Math.hypot(x-run.x,y-(run.y-14))<52){food=min(FOOD,food+1);s.add(30,run.x,run.y-46,s.tr('Got it back!','抢回来了！'));api_boop(run.x,run.y);run=null;return}
    const p=pops.filter(p=>!p.hit).map(p=>({p,d:Math.hypot(x-holes[p.hole][0],y-(holes[p.hole][1]-18))})).sort((a,b)=>a.d-b.d)[0]
    if(p&&p.d<58)strike(p.p);else if((calm+=1)>1){s.combo=max(0,s.combo-1);boops.push({x,y,t:0,miss:true})}
   },
   key(q){if(!/^[1-7]$/.test(q))return false;if(+q===4&&run){run=null;food=min(FOOD,food+1);s.add(30,400,220);return true}const p=pops.find(p=>p.hole===+q-1&&!p.hit);if(p)strike(p);return true},
   wave(n){pops=[];next=.35;run=null;if(n)food=min(FOOD,food+3)},
   step(dt){
    if(!dt)return
    if((next-=dt)<=0){spawn();if(s.wave&&s.rnd()<.24+.18*s.wave)spawn();next=(1.02-.17*s.wave)*(.75+s.rnd()*.5)/min(1.45,s.speed)}
    for(const p of pops){
     p.t+=dt;p.bump=max(0,(p.bump||0)-dt);if(p.hit)p.hit+=dt
     if(!p.hit&&p.t>=p.span){
      p.gone=true;const [x,y]=holes[p.hole]
      if(p.kind==='friend'){s.bonus(15,x,y-54,s.tr('Helped!','帮忙！'));food=min(FOOD,food+1)}
      else if(p.kind!=='fake'){food=max(0,food-1);s.slip(x,y-50,s.tr('Stolen!','被偷了！'));if(!run)run={x,y:max(214,y-40),dir:x>300?1:-1,t:0}}
     }
    }
    pops=pops.filter(p=>!p.gone&&p.hit<.24)
    if(run){run.t+=dt;run.x+=run.dir*(150+40*s.wave)*dt;if(run.x<-40||run.x>640)run=null}
    for(const b of boops)b.t+=dt;boops=boops.filter(b=>b.t<.3)
    if(!food){food=4;s.combo=0;s.score=round(s.score*.85);s.shout(s.tr('Plate empty! Refill','盘子空了！补一点'))}
   },
   bot(){const p=pops.filter(p=>!p.hit&&p.kind!=='friend'&&p.t>.3).sort((a,b)=>(a.span-a.t)-(b.span-b.t))[0];if(p)strike(p);else if(run&&run.t>.3)this.tap(run.x,run.y-14)},
   // A single representative reach for the disposable reviewer. No
   // countdown, extra pets, miss effects or random bystanders.
   inspect:theft?function(){this.paint(1.45,0,0,true)}:undefined,
   paint(t,dt,finish,review=false){
    const shown=review?[{kind:'thief',hole:theft?.under?6:3,t:.45,span:1.45,hit:0}]:pops
    look.sky(t);look.garland(t);look.crowd(t,152,s.joy,0,600,.74)
    pilot(300,k.sceneExtras?203:196,1.5,s.joy>.5?'cheer':'idle',1,lap)
    k.guardGrill?.(instant?0:t)
    const lead=theft&&!run?shown.find(p=>p.kind!=='friend'&&!p.hit):null
    if(theft?.sleeping)petCircuitArt(c).sleep(300,201,.86,instant?0:t,{animal:theft.sleeping,coat:theft.sleepCoat,landmark:''})
    for(const p of shown)if(p.hole<4)draw(p,p===lead)
    if(run&&!single&&run.y<250){runner(t)}
    // Table, cloth, and everything on it.
    rect(0,204,600,156,base);rect(0,208,600,152,'#fff0d6');for(let j=0;j<16;j++)rect(j*40,208,20,152,'#e2667359');for(let j=0;j<4;j++)rect(0,214+j*40,600,20,'#e2667347');rect(0,208,600,4,'#ffffffb0')
    for(let j=0;j<20;j++){dot(15+j*30,205,8,base);dot(15+j*30,205,5.6,milk)}
    const extra=k.bits.filter(b=>b.draw&&b.item!==k.item&&(!theft||b.item!==thief&&b.item!==theft.sleeping));const spot=[[118,262],[482,262],[196,300],[404,300]]
    spot.forEach(([x,y],j)=>{if(k.sceneExtras&&j>=extra.length)return;oval(x,y+15,34,12,'#6c1e4044');oval(x,y+12,32,11,base);oval(x,y+11,29.6,9,milk);const e=extra[j%max(1,extra.length)];(extra.length&&j<extra.length*2?e.draw:charmProp(['strawberry','cup','flower','bread'][j],['red','blue','pink','brown'][j]))(x,y-2,36)})
    oval(300,276,98,33,'#6c1e4055');if(!k.part('plate')?.(300,267,198,70,false)){oval(300,268,96,33,base);oval(300,266,92,30,milk);oval(300,265,78,24,'#8ed9d2');oval(300,264,73,21.5,milk)}
    // Preserve the existing nine chances without multiplying the last
    // cookie. With the food in a runner's mouth, the plate stays empty.
    if(single){
     if(!run)k.prop(300,245,69)
     if(!review)for(let j=0;j<FOOD;j++){
      const x=244+j*14
      dot(x,282,5.5,base);dot(x,282,3.4,j<food?sun:'#865975')
     }
    }else for(let j=0;j<food;j++){const row=j<4?0:j<7?1:2,n=[4,3,2][row],q=j-[0,4,7][row];k.prop(300+(q-(n-1)/2)*33,258-row*21,37)}
    if(run&&(single||run.y>=250))runner(t)
    for(const p of shown)if(p.hole>3)draw(p,p===lead)
    for(const b of boops){const u=b.t/.3;c.beginPath();c.arc(b.x,b.y-18,12+34*u,0,2*PI);c.lineWidth=6*(1-u)+1;c.strokeStyle=b.miss?'#ffffff66':sun;c.stroke()}
    if(!review&&(s.age<.1||s.keys))holes.forEach(([x,y],j)=>fitInk(j+1,x,y,20,16,milk))
   }
  }
  function runner(t){
   const hop=instant?0:abs(sin(run.t*12))*12;glow(run.x,run.y-20,50,'#ffd35c')
   if(thief==='hand'){dot(run.x,run.y-12-hop,19,base);dot(run.x,run.y-12-hop,16,'#f7c19b')}else animal(run.x,run.y-14-hop,58,thief,petTint,.1*sin(run.t*20))
   k.prop(run.x+run.dir*24,run.y-4-hop,29)
  }
 }})

// ------------------------------------------------------------------- claw
// A real grab: the claw swings when you hurry, an edge grip starts to slip,
// and tapping fast is how you hang on.
arcadeBook.claw=k=>({id:'claw',waves:[20,21,22],goals:[220,500,900],
 names:k.tr(['Fresh coins','The belt moves','Last coins'],['投币开始','传送带动了','最后几枚币']),
 tip:k.tr('Hold to slide the claw. Let go to drop it. If it slips, tap fast!','按住移动爪子，松手落下。要滑掉时快速连点！'),
 goal:k.tr('Hold and drag to move the claw, then release over a prize. A centered grip holds. An off-center one slips, so tap quickly to hang on. '+k.name+' is worth the most. On a keyboard, use the arrows, then Space.',
  '按住拖动爪子，对准奖品松手。抓得正就稳，抓歪了会滑，快速连点可以抓住。'+k.name+'分数最高。用键盘时，方向键移动，空格落下。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k)
  const others=[['bear','brown'],['star','yellow'],['heart','pink'],['cat','orange'],['gift','purple'],['ball','orange'],['flower','red'],['dog','brown']].filter(([a])=>a!==k.item)
  const extra=k.bits.filter(b=>b.draw&&b.item!==k.item)
  const L=92,R=508,TOP=92,FLOOR=258,CHUTE=126;let prizes=[],x=300,goal=300,v=0,ang=0,va=0,state='aim',y=TOP,got=null,grip=0,t0=0,holding=false,won=[],taps=0,offset=0
  function toy(at,main){
   const r=s.rnd(),e=extra.length&&(k.cast?.things>=3||r<.3)?extra[floor(s.rnd()*extra.length)]:null,o=others[floor(s.rnd()*others.length)]
   return {x:at,main,draw:main?k.prop:e?e.draw:charmProp(...o),v:main?45:e&&r<.8?28:15,size:main?56:44,back:s.rnd()>.5,turn:(s.rnd()-.5)*.5,label:e?trimLabel(e.source,12):''}
  }
  function fill(){prizes=[];for(let j=0;j<9;j++)prizes.push(toy(178+j*38,j%4===1+s.wave%2))}
  const belt=()=>s.wave?(s.wave===2?52:34)*(sin(s.age*.5)>0?1:-1):0
  const tip=()=>[x+sin(ang)*(y-TOP+34),y+34]
  function drop(){if(state==='aim'){state='down';holding=false;va*=.5}}
  return {
   tap(a){if(state==='aim'){holding=true;goal=cap(a,L+26,R-26)}else if(state==='up'||state==='carry'){taps++;grip=min(1.15,grip+.16);s.wobble=.12}},
   move(a){if(state==='aim'&&holding)goal=cap(a,L+26,R-26)},
   up(){if(holding)drop()},cancel(){holding=false},
   key(q){if(q==='ArrowLeft')goal=cap(goal-26,L+26,R-26);else if(q==='ArrowRight')goal=cap(goal+26,L+26,R-26);else if(q===' '||q==='Enter'){if(state==='aim')drop();else this.tap(0)}else return false;return true},
   wave(){fill();state='aim';got=null;y=TOP;s.shout(s.tr('',''))},
   step(dt){
    if(!dt)return
    s.wobble=max(0,(s.wobble||0)-dt)
    const b=belt();for(const p of prizes)if(p!==got){p.x+=b*dt;if(p.x>488)p.x-=342;if(p.x<146)p.x+=342}
    const was=v
    if(state==='aim'){v=cap((goal-x)*6.5,-360,360);x+=v*dt}else v=0
    // The cable is a pendulum. Quick stops make it swing.
    va+=(-(ang)*26-va*2.4)*dt-(v-was)*.0042;ang=cap(ang+va*dt,-.6,.6)
    if(state==='down'){
     y+=(400+45*s.wave)*dt
     if(y>=FLOOR-44){
      const [tx]=tip(),near=prizes.map(p=>({p,d:abs(p.x-tx)})).sort((a,z)=>a.d-(a.p.main?5:0)-(z.d-(z.p.main?5:0)))[0]
      state='up'
      if(near&&near.d<25){got=near.p;offset=near.d;grip=near.d<8?1.15:1.02-near.d*.022;taps=0;s.note(tx,196,near.d<8?s.tr('Perfect grip','抓得真正'):s.tr('Slipping! Tap!','要滑了！快点！'),near.d<8?sun:'#ffb1a6')}
      else{got=null;s.slip(tx,220,s.tr('Empty','抓空了'))}
     }
    }else if(state==='up'){
     y-=(got?178:380)*dt;if(got)grip-=dt*(offset<8?.12:.62+.12*s.wave)
     if(y<=TOP){y=TOP;state=got?'carry':'aim';goal=x}
    }else if(state==='carry'){
     x+=cap((CHUTE-x)*8,-470,470)*dt;grip-=dt*(offset<8?.1:.5)
     if(abs(x-CHUTE)<6){won.push({p:got,t:0});s.add(got.v,CHUTE+30,190,got.main?k.name:got.label);const n=prizes.indexOf(got);prizes[n]=toy(got.x<300?470:170,!prizes.some(p=>p!==got&&p.main)||s.rnd()<.3);got=null;state='aim';goal=x}
    }
    if(got&&grip<=0){const [tx,ty]=tip();got.fall=ty;got.x=cap(tx,160,480);s.slip(tx,ty,s.tr('It slipped!','滑掉了！'));got=null;state=y>TOP?'up':'aim';goal=x}
    for(const p of prizes)if(p.fall!==undefined){p.fall+=300*dt;if(p.fall>=FLOOR)delete p.fall}
    for(const w of won)w.t+=dt;won=won.filter(w=>w.t<.6)
   },
   bot(){
    if(state==='aim'){const reach=(FLOOR-44-TOP)/(400+45*s.wave),p=prizes.slice().sort((a,z)=>(z.v-abs(z.x-x)*.12)-(a.v-abs(a.x-x)*.12))[0],to=cap(p.x+belt()*reach,L+26,R-26);goal=to;holding=true;if(abs(x-to)<7&&abs(ang)<.06)drop()}
    else if((state==='up'||state==='carry')&&got&&grip<.45)this.tap(0)
   },
   paint(t){
    look.sky(t);look.crowd(t,300,s.joy,0,600,.9)
    rect(58,54,484,262,base,22);rect(62,58,476,254,ruby,19);rect(62,58,476,10,'#ff8f92',8);rect(74,72,452,214,base,12);rect(78,76,444,206,grad(76,282,'#35285f','#6d58a0','#f29a86'),9)
    for(let j=0;j<21;j++)dot(84+j*21.6,65,4,(j+floor(t*4))%2?milk:sun)
    for(let j=0;j<22;j++)star(94+(j*61)%416,92+(j*37)%92,2+(j%3)*.6,'#ffe9f266')
    // A glass shelf of toys behind, the heap in front.
    for(let j=0;j<8;j++)(k.cast?.things>=3?extra[(j+k.arrangement)%extra.length].draw:charmProp(...others[(j*3+k.arrangement)%others.length]))(182+j*42,214+(j%2)*5,36,.1*sin(j),0)
    rect(150,238,372,46,base);rect(150,242,372,42,'#4b2d66');for(let j=0;j<14;j++){const a=150+(((j*28+s.age*belt())%372)+372)%372;rect(a,244,3,38,'#7a55a0')}
    rect(82,232,64,50,base,5);rect(86,236,56,46,'#2a1a3d',4);fitInk('▼',114,254,30,20,sun);rect(80,230,70,8,base,3);rect(82,232,66,3,sun)
    for(const pass of [true,false])for(const p of prizes)if(p!==got&&p.back===pass){const Y=p.fall??FLOOR-(p.back?12:0);if(p.main)glow(p.x,Y,42,'#ffe06a');p.draw(p.x,Y,p.size,p.turn);if(p.main)star(p.x+21,Y-20,6+(instant?0:sin(t*5)),sun)}
    const [tx,ty]=tip(),open=state==='aim'||state==='down'?17:got?11:15,shiver=got&&grip<.45&&!instant?sin(t*60)*2:0
    if(state==='aim'&&s.live)for(let j=0;j<7;j++){dot(tx,ty+24+j*15,4,base);dot(tx,ty+24+j*15,2.4,prizes.some(p=>abs(p.x-tx)<9)?sun:milk)}
    rect(x-24,72,48,17,base,5);rect(x-21,75,42,10,'#9fb4d8',4);line(x,86,tx,ty-12,base,8);line(x,86,tx,ty-12,'#d6deee',4)
    if(got)got.draw(tx+shiver,ty+20,got.size,ang+shiver*.04)
    for(const d of [-1,1]){for(const [col,w] of [[base,11],[milk,5.4]]){line(tx,ty-6,tx+d*(open+8),ty+8,col,w);line(tx+d*(open+8),ty+8,tx+d*open*.72,ty+27,col,w)}}
    dot(tx,ty-9,11,base);dot(tx,ty-9,7.6,got?grip<.45?ruby:pool:sun)
    if(got){rect(tx-32,ty+48,64,11,base,5);rect(tx-29,ty+51,58*cap(grip),5,grip<.45?ruby:pool,3);if(grip<.55)fitInk(s.tr('Tap!','快点！'),tx,ty+70,70,19,sin(t*18)>0?sun:milk)}
    for(const w of won){const u=w.t/.6;w.p.draw(CHUTE-6,mix(150,262,u*u),w.p.size*(1-.3*u),u*3)}
    rect(78,76,60,3,'#ffffff55');poly('#ffffff14',430,76,484,76,404,282,350,282)
    pilot(28,340,1.5,s.joy>.5?'cheer':'idle',1);pilot(572,340,1.5,s.joy>.3?'cheer':'idle',-1,true)
    rect(236,318,128,27,base,9);rect(240,321,120,20,plum,7);fitInk(k.name,300,332,110,16,milk)
   }
  }
 }})

// ---------------------------------------------------------------- journey
// Three lanes and a crowd of things in the way. Pickups fill a dash. The
// pursuer is always on screen, and every bump lets them catch up a little.
arcadeBook.journey=k=>({id:'journey',waves:[17,19,21],goals:[5000,8000,11000],
 names:k.road.beats,
 tip:k.tr('Tap a lane to dodge. Grab '+k.name+' to fill your dash, then tap your own lane to use it.','点车道躲开障碍。捡'+k.name+'攒冲刺，攒满后点自己的车道冲出去。'),
 goal:k.tr('Tap one of the three lanes, swipe up or down, or press the arrow keys. Pick things up for points and to fill the dash meter. When it is full, tap the lane you are in, or press Space, to smash through everything.'+(k.road.runner?(k.road.friend?' Keep '+k.road.runner.who+' close behind you.':' Bumps let '+k.road.runner.who+' catch up.'):''),
  '点三条车道之一，上下滑动，或用方向键。捡东西得分，也能攒冲刺。攒满后点自己所在的车道或按空格，一路撞过去。'+(k.road.runner?'撞到东西会让'+k.road.runner.who+'追上来。':'')),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,{Y,panorama,road,travelers,chaser,barrier,ticket,runner,routeItems,friend,gift,giftArt}=k.road
  const PX=runner?178:138;let lane=1,pos=1,trail=1,street=0,things=friend&&giftArt?[{x:470,row:1,kind:'gift'}]:[],next=90,open=1,meter=0,dash=0,hurt=0,gap=.28,changed=9,press=null,rows=0,trailDust=[]
  const speed=()=>(235+42*s.wave)*min(1.45,s.speed)*(dash>0?1.75:hurt>0?.55:1)
  const city=['#ffcf6b','#ff8f7c','#8fe0d2']
  function choose(j){if(j===lane&&meter>=1){dash=2.3;meter=0;s.shout(s.tr('Dash!','冲啊！'));api_puff(9);return}if(j!==lane){lane=cap(j,0,2);changed=0}}
  const api_puff=n=>{for(let j=0;j<n;j++)trailDust.push({x:PX-20-s.rnd()*30,y:Y(pos)+16+s.rnd()*12,t:0})}
  function row(){
   rows++
   const step=floor(s.rnd()*3)-1;const old=open;open=cap(open+step,0,2)
   const hard=s.wave+(rows%4===0?1:0),block=[0,1,2].filter(j=>j!==open)
   if(rows%6===0){for(let j=0;j<5;j++)things.push({x:640+j*44,row:open,kind:'item',pick:(rows+j)%routeItems.length});next=250;return}
   if(hard<1||s.rnd()<.28)block.splice(floor(s.rnd()*2),1)
   for(const j of block){
    const mover=s.wave&&block.length===1&&s.rnd()<.55
    things.push({x:640,row:j,kind:'block',look:floor(s.rnd()*4),to:mover?(open===1?j:j===1?open===0?2:0:j):null})
   }
   things.push({x:640,row:open,kind:s.rnd()<.16?'gold':'item',pick:rows%routeItems.length})
   if(old!==open)things.push({x:575,row:old,kind:'item',pick:0,small:true})
   next=(rows%3?150:182)-6*s.wave+(speed()-235)*.24
  }
  return {
   tap(x,y){press=[x,y];if(y>=126)choose(cap(round((y-168)/76),0,2))},
   move(x,y){if(press&&abs(y-press[1])>46){choose(cap(lane+(y>press[1]?1:-1),0,2));press=[x,y]}},up(){press=null},
   key(q){if(q==='ArrowUp')choose(max(0,lane-1)===lane?lane-.5:lane-1);else if(q==='ArrowDown')choose(lane===2?2.5:lane+1);else if(/^[123]$/.test(q))choose(+q-1);else if(q===' '||q==='Enter')choose(lane);else return false;lane=round(cap(lane,0,2));return true},
   wave(){things=things.filter(o=>o.x<300);next=60},
   step(dt){
    if(!dt){street+=.016;return}
    const v=speed(),dx=v*dt;street+=dx/118;next-=dx;changed+=dt;hurt=max(0,hurt-dt)
    if(dash>0){dash-=dt;if(s.rnd()<.6)api_puff(1)}
    if(next<=0)row()
    pos=mix(pos,lane,min(1,dt*15));trail=mix(trail,lane,min(1,dt*4));gap=friend?gap:max(.12,gap-dt*.03)
    for(const o of things){
     o.x-=dx*(o.kind==='block'&&o.look===3?1.12:1)
     if(o.to!==null&&o.to!==undefined&&o.x<430)o.shift=min(1,(o.shift||0)+dt*3)
     const r=mix(o.row,o.to??o.row,smooth(o.shift||0)),near=abs(o.x-PX)<(o.kind==='block'?37:43)&&abs(r-pos)<.5
     o.r=r
     if(near&&!o.done){
      o.done=true
      if(o.kind==='block'){
       if(dash>0){s.add(20,o.x,Y(r)-24,s.tr('Smash!','撞飞！'));o.fly=.01}
       else if(!hurt){hurt=.7;gap=friend?max(.05,gap-.2):min(1,gap+.33);s.slip(PX,Y(pos)-40,s.tr('Bump!','撞上了！'));o.fly=.01;meter=max(0,meter-.3)
        if(gap>=1&&runner&&!friend){gap=.42;s.score=round(s.score*.88);s.shout(s.tr('Almost caught!','差点被抓住！'))}}
       else o.done=false
      }else if(o.kind==='gift'){gap=.62;s.add(30,o.x,Y(r)-24,gift.name);s.shout(k.zh?runner.who+'跟上来了！':trimLabel(runner.who,16)+' is following!')}
      else{if(friend)gap=min(.95,gap+.03);meter=min(1,meter+(o.kind==='gold'?.34:.1));if(meter>=1&&!s.dashed){s.dashed=true;s.shout(s.tr('Dash ready! Tap your lane','冲刺好了！点自己的车道'))};s.add(o.kind==='gold'?35:o.small?6:10,o.x,Y(r)-24,o.kind==='gold'?s.tr('Golden','金色的'):'')}
     }
     if(!o.passed&&o.x<PX-34){o.passed=true;if(o.kind==='block'&&!o.done&&changed<.34&&abs(r-pos)<1.25){s.bonus(12,PX+16,Y(pos)-44,s.tr('Close one!','好险！'))}}
     if(o.fly)o.fly+=dt
    }
    things=things.filter(o=>o.x>-50&&!(o.done&&o.kind!=='block')&&!(o.fly>.6))
    for(const p of trailDust){p.t+=dt;p.x-=dx*.7}trailDust=trailDust.filter(p=>p.t<.5)
   },
   bot(){
    const ahead=things.filter(o=>!o.done&&o.x>PX-20&&o.x<PX+190).sort((a,b)=>a.x-b.x),bad=j=>ahead.some(o=>o.kind==='block'&&(o.to??o.row)===j&&o.x<PX+150||o.kind==='block'&&abs((o.r??o.row)-j)<.6&&o.x<PX+80)
    if(meter>=1&&ahead.some(o=>o.kind==='block')){choose(lane);return}
    const want=ahead.find(o=>o.kind!=='block'),ways=[0,1,2].filter(j=>!bad(j)&&abs(j-lane)<2)
    if(bad(lane)&&ways.length)choose(ways.includes(want?.row)?want.row:ways.sort((a,b)=>abs(a-lane)-abs(b-lane))[0]);else if(want&&want.row!==lane&&!bad(cap(lane+(want.row>lane?1:-1),0,2)))choose(cap(lane+(want.row>lane?1:-1),0,2))
   },
   paint(t){
    panorama(street,s.wave);road(street,dash>0?lane:-1)
    // A crowd is part of some stories and absent in others.
    if(k.sceneExtras?.crowd!==false)for(let j=0;j<18;j++){
     const x=((j*61-street*118*.92)%1098+1098)%1098-80;if(x>660||x<-60)continue
     const q=(j*5+k.arrangement)%6
     if(q<3)folk(x,133,.86,j*17+k.arrangement,t,s.joy);else if(q===3)setPieces.lamp(x,134,.62);else if(q===4)setPieces.pot(x,133,.7,j);else setPieces.crate(x,133,.7)
    }
    // Paint and puddles so an empty lane never reads as a blank strip.
    for(let j=0;j<26;j++){const x=((j*89-street*118)%1068+1068)%1068-90,y=Y(j%3)+((j*31)%36)-14,q=(j*7+3)%5
     if(q<2){oval(x,y+8,25,6,'#ffffff16');oval(x+7,y+6,12,3,'#ffffff22')}else if(q===2){for(let n=0;n<3;n++)rect(x+n*13,y+4,8,4,'#ffe7b42e',2)}else if(q===3){dot(x,y+6,9,'#0000002a');dot(x,y+5,7,'#ffffff14')}else for(let n=0;n<4;n++)rect(x+n*7-(n%2)*3,y+(n*5)%11,4,3,city[n%3]+'88')}
    if(dash>0&&!instant)for(let j=0;j<12;j++){const x=((j*67-t*900)%660+660)%660-30;line(x,140+(j*41)%210,x+54,140+(j*41)%210,'#fff5cf66',3)}
    for(const p of trailDust){const u=p.t/.5;dot(p.x,p.y-10*u,3+6*u,'#fff3dc'+['99','77','55','33'][min(3,floor(u*4))])}
    const order=things.slice().sort((a,b)=>(a.r??a.row)-(b.r??b.row));let drawn=false
    const me=()=>{
     drawn=true
     if(runner){chaser(mix(26,104,gap),Y(trail)+25,street,.94,friend?0:gap);if(friend&&gap>.4&&!instant)for(let j=0;j<3;j++){const u=(street*.7+j*.33)%1;heart(60+gap*60+j*9,Y(trail)-30-20*u,5*(1-u*.6),'#fc6e67')}}
     if(dash>0){glow(PX,Y(pos),86,'#ffb53f');for(let j=1;j<4;j++){c.save();c.globalAlpha=.22;travelers(PX-24*j,Y(pos),street,.95);c.restore()}}
     if(!(hurt>0&&sin(hurt*50)>.2))travelers(PX,Y(pos)-(hurt>0?6:0),street,.98,dash>0)
    }
    for(const o of order){
     const r=o.r??o.row,y=Y(r)
     if(!drawn&&r>pos)me()
     if(o.kind==='block'){
      const u=o.fly?o.fly/.6:0;c.save();c.translate(o.x+u*150,y-u*110);c.rotate(u*4)
      if(o.to!==null&&o.to!==undefined&&!(o.shift>=1)&&o.x<560){const d=o.to>o.row?1:-1,b=instant?0:3*sin(t*12);poly(base,-13,d*(31+b),13,d*(31+b),0,d*(48+b));poly(sun,-8,d*(33+b),8,d*(33+b),0,d*(44+b))}
      if(o.look===0||k.road.special)barrier(0,0);else if(o.look===1){setPieces.crate(0,22,1.08);setPieces.crate(4,-3,.76)}else if(o.look===2){oval(0,20,34,9,base);oval(0,19,31,7,'#7cc7ee');oval(-7,17,13,3,'#d9f4ff');rect(-5,-20,10,36,base,3);poly(base,-21,-16,0,-32,21,-16,0,1);poly(sun,-15,-16,0,-27,15,-16,0,-4);fitInk('!',0,-15,12,17,base)}else{pixelCharm(k.arrangement%2?'🐈':'🐶',0,0,54,t)}
      c.restore()
     }else if(o.kind==='gift'){glow(o.x,y,52,'#ffd064');giftArt(o.x,y,48,0,t)}
     else{
      const it=routeItems[(o.pick||0)%routeItems.length],b=instant?0:3*sin(t*5+o.x*.02)
      if(o.kind==='gold'){glow(o.x,y,48,'#ffd23f');ticket(o.x,y+b,25,it,sun);star(o.x+20,y-19+b,8,sun)}else{oval(o.x,y+25,15,4,'#1b102b44');glow(o.x,y+b,27,'#ffe39a');it.draw(o.x,y+b,o.small?27:37)}
     }
    }
    if(!drawn)me()
    // Dash meter, just above the thumb.
    const w=126,full=meter>=1;rect(12,326,w+10,25,base,10);rect(16,330,w+2,17,'#4d2241',7);if(meter>.02)rect(17,331,w*meter,15,full?(sin(t*12)>0?sun:'#ff9a4a'):pool,6);fitInk(full?s.tr('Tap lane to dash!','点车道冲刺！'):s.tr('Dash','冲刺'),17+w/2,339,w-8,15,full?base:milk)
   }
  }
 }})

// ------------------------------------------------------------------- find
// A scene that is properly full. Three things to spot at a time, each one
// replaced as you find it, and the lights go out for the last round.
arcadeBook.find=k=>({id:'find',waves:[21,22,25],goals:[450,1000,1900],hover:true,
 names:k.tr(['Eyes open','Everything moves','Lights out'],['睁大眼睛','东西会动','熄灯了']),
 tip:k.p.edition===2?k.tr('Find '+k.name+' and the pictures below. Match each symbol and frame.','找出'+k.name+'和下方的图案。图案和边框都要相同。'):k.tr('Find the pictures shown at the bottom. Quick finds build a combo.','找出下面显示的东西。找得快有连击。'),
 goal:k.tr('Tap the things pictured along the bottom, in any order. Finding '+k.name+' is worth double. A wrong tap costs a little time. In the last round, move the light around. With a keyboard, use the arrows and Enter.',
  '点出底部显示的东西，顺序不限。找到'+k.name+'分数加倍。点错会扣一点时间。最后一轮移动灯光来找。用键盘时，方向键移动，回车点选。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk
  const shelf='frog cookie bear flower ring cup book cat dog strawberry gift key camera letter umbrella scarf shell phone shoes glasses watch donut candy macaron croissant coffee paperplane lantern suitcase backpack guitar headphones controller kite leaf cactus balloon waffle train car boat pine skate hat mitten candle moon map star heart ball'.split(' ')
  const hues=['red','blue','green','yellow','pink','orange','purple','brown']
  const special=k.bits.filter(b=>b.draw&&b.item!==k.item)
  let items=[],wants=[],cx=300,cy=180,foundAt=0,ping=[],idle=0,main=0
  function lay(n){
   const cols=n>30?9:8,rows=4,cells=[];for(let a=0;a<cols;a++)for(let b=0;b<rows;b++)cells.push([a,b])
   for(let j=cells.length-1;j>0;j--){const q=floor(s.rnd()*(j+1));[cells[j],cells[q]]=[cells[q],cells[j]]}
   const names=shelf.filter(x=>x!==k.item&&!special.some(b=>b.item===x));for(let j=names.length-1;j>0;j--){const q=floor(s.rnd()*(j+1));[names[j],names[q]]=[names[q],names[j]]}
   items=cells.slice(0,n).map(([a,b],j)=>{
    const own=j===0?{name:k.name,draw:k.prop,main:true}:j<=special.length?{name:trimLabel(special[j-1].source,14),draw:special[j-1].draw,own:true}:null
    const item=names[j%names.length],color=hues[(j*5+floor(s.rnd()*3))%8]
    const tile=own||(k.p.edition===2?storyMark(k,(j*13+k.arrangement+s.wave*5)%36):{name:item,draw:charmProp(item,color)})
    if(tile.mark!=null&&[k.name,...special.map(q=>q.source)].some(name=>String(name).toLowerCase()===tile.name.toLowerCase()))tile.name+=k.tr(' seal','章')
    return {...tile,x:38+a*(524/(cols-1))+s.rnd()*18-9,y:88+b*58+s.rnd()*16-8,size:(own?44:42)+s.rnd()*9,turn:(s.rnd()-.5)*.7,phase:s.rnd()*6}
   }).filter(o=>o.draw)
   wants=[];for(let j=0;j<3;j++)ask()
  }
  function ask(){
   const free=items.filter(o=>!o.found&&!wants.includes(o));if(!free.length)return
   const mine=free.find(o=>o.main||o.own),got=items.filter(o=>o.found).length
   const next=mine&&got%3===2?mine:free[floor(s.rnd()*free.length)]
   wants.push(k.p.edition===2&&!got&&mine?mine:next)
  }
  const spot=o=>{
   const x=o.x+(s.wave&&!o.found&&!instant?9*sin(s.age*1.3+o.phase):0),y=o.y+(s.wave&&!o.found&&!instant?5*cos(s.age*1.7+o.phase):0)
   if(k.p.edition!==2)return [x,y]
   // A moving target and its touch area stop at the same edge.
   const r=o.size*(o.main||o.own ? .69 : .55)+2
   return [cap(x,r,600-r),cap(y,52+r,304-r)]
  }
  function pick(x,y){
   cx=x;cy=y
   const near=items.filter(o=>!o.found).map(o=>{const [a,b]=spot(o);return {o,d:Math.hypot(a-x,b-y)-(wants.includes(o)?9:0)}}).sort((a,b)=>a.d-b.d)[0]
   if(!near||near.d>31)return
   const o=near.o
   if(wants.includes(o)){
    const quick=s.age-foundAt<2.6;o.found=.01;foundAt=s.age;idle=0
    s.add((o.main?30:o.own?20:12)+(quick?6:0),x,y-26,o.main||o.own?o.name:quick?s.tr('Quick!','真快！'):'')
    wants=wants.filter(w=>w!==o);ask();if(!wants.length)s.finishWave()
   }else{s.slip(x,y-20,s.tr('Not that one','不是这个'));s.left=max(.5,s.left-1);o.shake=.4}
  }
  return {
   tap(x,y){if(y<306)pick(x,y)},move(x,y){cx=x;cy=y},aim(x,y){cx=x;cy=y},
   key(q){if(q==='ArrowLeft')cx=cap(cx-32,20,580);else if(q==='ArrowRight')cx=cap(cx+32,20,580);else if(q==='ArrowUp')cy=cap(cy-28,70,300);else if(q==='ArrowDown')cy=cap(cy+28,70,300);else if(q==='Enter'||q===' ')pick(cx,cy);else return false;s.pointer=true;return true},
   wave(n){lay([27,32,34][n]);foundAt=0},
   step(dt){if(!dt)return;idle+=dt;for(const o of items){if(o.found)o.found+=dt;o.shake=max(0,(o.shake||0)-dt)}},
   bot(dt){this.wait=(this.wait||1)-dt;if(this.wait<0){const o=wants[floor(s.rnd()*wants.length)];if(o){const [x,y]=spot(o);pick(x,y)}this.wait=1.05+s.rnd()*.9}else if(wants[0]){const [x,y]=spot(wants[0]);cx=mix(cx,x,min(1,dt*3));cy=mix(cy,y,min(1,dt*3))}},
   paint(t){
    rect(0,52,600,254,'#2b153352')
    // Shelves, so the clutter sits somewhere.
    for(let j=0;j<4;j++){rect(0,108+j*58,600,9,'#381b39');rect(0,110+j*58,600,4,['#d99a6c','#c98560','#e4a878','#b9745a'][j]);rect(0,117+j*58,600,6,'#1f0f2a44')}
    for(let j=0;j<5;j++)rect(j*148+2,52,7,254,'#381b3977')
    for(const o of items){
     const [x,y]=spot(o);if(o.found>.5||o.found&&o.main&&k.p.edition===2)continue
     const u=o.found?o.found/.5:0,h=idle>7&&wants[0]===o&&!instant?.16*sin(t*11):0
     c.save();c.globalAlpha=1-u*.8;if(u)glow(x,y,56,'#ffe06a');else if(o.main||o.own)glow(x,y,30,'#ffe9b0');o.draw(x+(o.shake?sin(o.shake*60)*4:0),y-40*u,o.size*(1+.5*u),o.turn+h);c.restore()
    }
    if(s.wave===2){
     const r=instant?104:92+5*sin(t*2);c.save();c.beginPath();c.rect(0,50,600,256);c.arc(cx,cy,r,0,2*PI,true);c.fillStyle='#150a26f2';c.fill()
     c.beginPath();c.arc(cx,cy,r,0,2*PI);c.lineWidth=16;c.strokeStyle='#ffd98a22';c.stroke();c.lineWidth=5;c.strokeStyle='#ffd98a88';c.stroke();c.restore()
     for(let j=0;j<7;j++){const x=(j*97+40)%590,y=80+(j*61)%210;if(Math.hypot(x-cx,y-cy)>r+10&&sin(t*1.3+j)>-.6)for(const d of [-1,1])oval(x+d*5,y,3,4,'#ffe27a')}
    }
    if(s.pointer){c.beginPath();c.arc(cx,cy,25,0,2*PI);c.lineWidth=7;c.strokeStyle=base;c.stroke();c.lineWidth=3.4;c.strokeStyle=sun;c.stroke()}
    rect(0,304,600,56,base);rect(0,307,600,50,plum);rect(0,307,600,3,'#ffffff2e')
    if(k.p.edition===2&&items[0]?.found){
     const q=items[0],u=instant?1:cap(q.found/.44),f=u*(2-u)
     dot(46,332,22,sun);dot(46,332,19,milk)
     k.prop(mix(q.x,46,f),mix(q.y,332,f),mix(q.size,32,f),q.turn*(1-f))
    }
    else fitInk(s.tr('Find','找'),46,334,62,22,sun)
    wants.forEach((o,j)=>{const x=150+j*160;rect(x-52,310,140,45,base,12);rect(x-49,313,134,39,o.main?'#ffe39a':milk,10);o.draw(x-26,332,33);fitInk(o.name,x+36,333,86,17,base)})
   }
  }
 }})

// ------------------------------------------------------------------ share
// Cut the actual shape. It turns, it moves, and the scale is unforgiving.
arcadeBook.share=k=>({id:'share',waves:[18,20,20],goals:[600,1500,3000],
 names:k.tr(['Steady hands','It’s turning','The last piece'],['手要稳','它在转','最后一块']),
 tip:k.tr('Swipe across '+k.name+' to cut it. Match the order as closely as you can.','划过'+k.name+'切开它，尽量切成要求的比例。'),
 goal:k.tr('Swipe a straight line through '+k.name+'. Each order asks for a different split, and closer cuts score more. On a keyboard, use left and right to move the knife, up and down to tilt it, and Enter to cut.',
  '在'+k.name+'上划一条直线切开。每单要求的比例不同，切得越准分越高。用键盘时，左右移动刀，上下倾斜，回车切下。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,look=dressing(k),SIZE=158,N=44
  // Weigh the drawing itself, so a bite out of a doughnut counts.
  const cells=(()=>{
   const out=[];const old=c
   try{const tile=document.createElement('canvas');tile.width=tile.height=132;const x=tile.getContext('2d',{willReadFrequently:true});c=x;k.prop(66,66,110);c=old;const px=x.getImageData(0,0,132,132).data;for(let b=0;b<N;b++)for(let a=0;a<N;a++)if(px[(b*3+1)*132*4+(a*3+1)*4+3]>120)out.push([(a*3+1-66)*SIZE/110,(b*3+1-66)*SIZE/110])}catch{}finally{c=old}
   if(out.length<60)for(let b=0;b<N;b++)for(let a=0;a<N;a++){const u=(a/N-.5)*SIZE,v=(b/N-.5)*SIZE;if(Math.hypot(u,v*1.15)<SIZE*.42)out.push([u,v])}
   return out
  })()
  const story=k.p.sharing||{},big=story.kind==='larger',mine=big?story.who==='sender'?1:0:null
  let want=50,who=0,turn=0,ox=0,stroke=null,cut=null,knife=[0,PI/2],served=0
  function order(){
   served++;const list=s.wave?[50,60,40,70,25,75,33]:[50,50,60,70];want=list[floor(s.rnd()*list.length)];who=s.rnd()>.5?1:0
   if(big&&served%3===0){want=70;who=mine}
   cut=null;stroke=null;ox=0;turn=s.wave?s.rnd()*6:0
  }
  const spin=()=>s.wave?.42*s.wave*min(1.3,s.speed):0
  function slice(a,b){
   if(cut)return
   const X=300+ox,Yc=176,dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);if(n<30)return
   const nx=-dy/n,ny=dx/n,ca=cos(turn),sa=sin(turn);let one=0
   for(const [u,v] of cells)if((X+u*ca-v*sa-a[0])*nx+(Yc+u*sa+v*ca-a[1])*ny>0)one++
   const part=100*one/cells.length;if(part<2||part>98){s.note(300,250,s.tr('Cut through it','要切穿哦'));return}
   const small=abs(part-want)<abs(100-part-want)?part:100-part,first=small===part,err=abs(small-want)
   cut={t:0,nx,ny,a,first,got:small,err,turn}
   const pts=err<1.2?60:err<3?42:err<6?28:err<10?14:0
   if(pts)s.add(pts,300,112,err<1.2?s.tr('Perfect cut!','完美一刀！'):err<3?s.tr('So close!','好准！'):err<6?s.tr('Nice','不错'):'');else s.slip(300,112,s.tr('Off by ','差了 ')+round(err)+'%')
  }
  return {
   tap(x,y){if(!cut)stroke=[[x,y],[x,y]]},move(x,y){if(stroke)stroke[1]=[x,y]},up(x,y){if(!stroke)return;if(Number.isFinite(x))stroke[1]=[x,y];const q=stroke;stroke=null;slice(...q)},cancel(){stroke=null},
   key(q){if(q==='ArrowLeft')knife[0]-=7;else if(q==='ArrowRight')knife[0]+=7;else if(q==='ArrowUp')knife[1]+=.12;else if(q==='ArrowDown')knife[1]-=.12;else if(q==='Enter'||q===' '){const X=300+ox+knife[0],u=cos(knife[1])*120,v=sin(knife[1])*120;slice([X-u,176-v],[X+u,176+v]);return true}else return false;knife[0]=cap(knife[0],-80,80);s.pointer=true;return true},
   wave(){order()},
   step(dt){if(!dt)return;if(cut){cut.t+=dt;if(cut.t>(instant?.7:.95))order()}else{turn+=spin()*dt;if(s.wave===2)ox=46*sin(s.age*1.1)}},
   bot(dt){this.w=(this.w||1.1)-dt;if(this.w>0||cut)return;this.w=1.35;const f=s.rnd()*.02;let lo=-90,hi=90;const X=300+ox,ca=cos(turn),sa=sin(turn);for(let j=0;j<16;j++){const m=(lo+hi)/2;let n=0;for(const [u,v] of cells)if(u*ca-v*sa<m)n++;if(n/cells.length*100<want+f*100)lo=m;else hi=m}slice([X+lo,60],[X+lo,290])},
   paint(t){
    look.sky(t);look.garland(t);look.crowd(t,150,s.joy,0,600,.72)
    rect(0,196,600,164,base);rect(0,200,600,160,'#ffe7c4');for(let j=0;j<15;j++)rect(j*40,200,20,160,'#cf505544');for(let j=0;j<4;j++)rect(0,208+j*40,600,20,'#cf505538');rect(0,200,600,4,'#ffffffaa')
    for(const d of [-1,1]){
     const x=300+d*208,active=(d>0?1:0)===who
     pilot(x,206,1.62,cut&&cut.err<6?'cheer':'idle',-d,d>0)
     oval(x,270,84,30,'#6c1e4044');if(k.part('plate')?.(x,261,170,62,false)){if(active)oval(x,259,70,22,'#8ee6d84d')}else{oval(x,262,82,30,base);oval(x,260,78,27,milk);oval(x,259,66,21,active?'#8ee6d8':'#ffc3c0');oval(x,258,61,18.5,milk)}
     rect(x-56,300,112,34,base,11);rect(x-52,304,104,26,active?pool:'#f0a89c',8);fitInk((d<0?k.friendOf[0]:k.friendOf[1])+' '+((d>0?1:0)===who?want:100-want)+'%',x,318,98,18,base)
    }
    const extra=k.bits.filter(b=>b.draw&&b.item!==k.item)
    if(k.sceneExtras)extra.slice(0,4).forEach((p,j)=>p.draw(210+j*60,337,29))
    else [[128,342],[472,342],[222,344],[378,344]].forEach(([x,y],j)=>(extra.length&&j<2?extra[j%extra.length].draw:charmProp(['cup','strawberry','flower','candle'][j],['blue','red','pink','orange'][j]))(x,y-8,30))
    const X=300+ox,Yc=176
    oval(X,Yc+66,112,27,'#6c1e4055');oval(X,Yc+58,108,25,base);oval(X,Yc+56,104,22,'#d58c54');oval(X,Yc+54,96,18,'#f3b878')
    if(cut){
     const u=instant?1:smooth(cut.t/.5),side=who?1:-1
     for(const z of [1,-1]){
      const goes=(z>0)===cut.first?side:-side
      c.save();c.translate(goes*150*u*u+z*cut.nx*9,z*cut.ny*9+50*u*u);c.beginPath();const [ax,ay]=cut.a,tx=cut.ny,ty=-cut.nx,F=700
      c.moveTo(ax-tx*F,ay-ty*F);c.lineTo(ax+tx*F,ay+ty*F);c.lineTo(ax+tx*F+z*cut.nx*F,ay+ty*F+z*cut.ny*F);c.lineTo(ax-tx*F+z*cut.nx*F,ay-ty*F+z*cut.ny*F);c.closePath();c.clip();k.prop(X,Yc,SIZE,cut.turn);c.restore()
     }
     rect(212,64,176,40,base,13);rect(216,68,168,32,cut.err<3?sun:milk,10);fitInk(cut.got.toFixed(1)+'%  /  '+want+'%',300,85,154,21,base)
    }else{
     k.prop(X,Yc,SIZE,turn)
     rect(196,62,208,36,base,12);rect(200,66,200,28,'#fff3dc',9);fitInk(want===50?s.tr('Cut it in half','对半切'):s.tr('Cut ','切出 ')+want+'%'+s.tr(' for ',' 给')+(who?k.friendOf[1]:k.friendOf[0]),300,81,186,18,base)
     const show=stroke||(s.pointer?[[X+knife[0]-cos(knife[1])*96,Yc-sin(knife[1])*96],[X+knife[0]+cos(knife[1])*96,Yc+sin(knife[1])*96]]:null)
     if(show){const [[a,b],[p,q]]=show;line(a,b,p,q,base,8);line(a,b,p,q,milk,4);dot(p,q,9,base);dot(p,q,6,sun)}
     else if(s.phase==='play'&&served<2){const u=instant?.6:(t*.8)%1;line(X,Yc-84,X,Yc-84+168*u,'#fff6dccc',4);dot(X,Yc-84+168*u,12,base);dot(X,Yc-84+168*u,8.5,milk)}
    }
    look.front(t,true)
   }
  }
 }})

// ---------------------------------------------------------------- kitchen
// Orders on the rail, a belt that will not stop, and a hot finish to time.
arcadeBook.kitchen=k=>({id:'kitchen',waves:[20,22,22],goals:[700,1800,3400],
 names:k.tr(['First orders','Double belt','Rush hour'],['第一批订单','两条传送带','用餐高峰']),
 tip:k.p.edition===2?k.tr('Pick the ingredients from left to right, then tap in the gold.','按订单从左往右选食材，指针到金色时点一下。'):k.tr('Tap what the order needs as it goes by, then hit the gold to finish.','点传送带上订单要的材料，最后在金色处点一下完成。'),
 goal:k.p.edition===2?k.tr('Follow the gold square from left to right. Tap each ingredient on the belt in order. Finish by tapping as the pointer crosses gold. On a keyboard use the ingredient numbers, then Space.',
  '按照上方的金框，从左往右在传送带上点选食材。指针划过金色时点一下。用键盘时，按食材上的数字，再按空格完成。'):k.tr('Watch the order at the top. Tap the ingredients it asks for on the moving belt and leave the rest. When the bowl is ready, tap as the marker crosses gold. On a keyboard, press the number of an ingredient, then Space to finish.',
  '看上面的订单，点传送带上需要的材料，别的不要碰。材料齐了以后，指针到金色处点一下。用键盘时，按材料的数字，再按空格完成。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),{list,draws,method,batter}=k.food
  // A recipe supplies its own challenge. The next step, not an
  // unrelated obstacle, decides which of the ingredients to take.
  const recipe=k.p.edition===2
  const junk=recipe?[]:[['shoes','red'],['key','yellow'],['book','blue'],['phone','purple'],['cactus','green']].map(([a,b])=>charmProp(a,b))
  let belt=[],next=0,need=[],stage='add',mark=0,dir=1,zone=.5,toss=[],plate=null,done=0,patience=1,stir=0
  const verb=method==='flip'?s.tr('Flip!','翻面！'):method==='bake'?s.tr('Take it out!','出炉！'):method==='brew'?s.tr('Pour!','倒！'):s.tr('Serve!','上菜！')
  function order(){const n=min(list.length+(s.wave>1?1:0),2+s.wave+(done%2)),pool=list.map((_,j)=>j);need=[];for(let j=0;j<max(2,n);j++)need.push({j:j<pool.length?(j+done)%pool.length:floor(s.rnd()*pool.length),ok:false});stage='add';patience=1}
  const eligible=j=>recipe?need.find(q=>!q.ok)?.j===j:need.some(q=>!q.ok&&q.j===j)
  const rowY=r=>r?325:264
  function take(o){
   if(stage!=='add'||o.gone)return
   const slot=eligible(o.j)&&need.find(q=>!q.ok&&q.j===o.j)
   o.gone=true
   if(slot){slot.ok=true;toss.push({o,x:o.x,y:rowY(o.row),t:0});s.add(8,o.x,rowY(o.row)-26);if(need.every(q=>q.ok)){stage='cook';mark=0;dir=1;zone=.28+s.rnd()*.46}}
   else{s.slip(o.x,rowY(o.row)-26,recipe?s.tr('Follow the order','按顺序来'):o.j<0?s.tr('Not food!','这不能吃！'):s.tr('Not needed','不需要'));toss.push({o,x:o.x,y:rowY(o.row),t:0,bad:true})}
  }
  function finish(){
   if(stage!=='cook')return
   const e=abs(mark-zone),w=.115-.014*s.wave
   if(e<w){const best=e<w*.35;s.add((best?40:24)+round(12*patience),300,150,best?s.tr('Perfect!','完美！'):verb);plate={t:0,best};done++;stage='serve'}
   else s.slip(300,150,mark<zone?s.tr('Too early','早了'):s.tr('Too late','晚了'))
  }
  return {
   tap(x,y){if(stage==='cook'){finish();return}const o=belt.filter(o=>!o.gone).map(o=>({o,d:Math.hypot(x-o.x,(y-rowY(o.row))*.9)})).sort((a,b)=>a.d-b.d)[0];if(o&&o.d<42)take(o.o)},
   key(q){if(q===' '||q==='Enter'){finish();return true}if(/^[1-4]$/.test(q)){if(stage==='cook')return true;const o=belt.filter(o=>!o.gone&&o.j===+q-1&&o.x>30&&o.x<570).sort((a,b)=>abs(a.x-300)-abs(b.x-300))[0];if(o)take(o);return true}return false},
   wave(){belt=[];next=0;order();for(let j=0;j<7;j++)add(520-j*82)},
   step(dt){
    if(!dt)return
    const v=(74+15*s.wave)*min(1.4,s.speed);stir+=dt;patience=max(0,patience-dt/(11-1.4*s.wave))
    for(const o of belt)o.x+=(o.row?-1:1)*v*dt
    belt=belt.filter(o=>!o.gone&&o.x>-40&&o.x<640);if((next-=v*dt)<=0){add(-34);next=80}
    for(const f of toss)f.t+=dt;toss=toss.filter(f=>f.t<.4)
    if(stage==='cook'){mark+=dir*dt*(.82+.14*s.wave)*min(1.4,s.speed);if(mark>1){mark=1;dir=-1}if(mark<0){mark=0;dir=1}}
    if(plate){plate.t+=dt;if(plate.t>.75){plate=null;order()}}
    if(patience<=0&&stage==='add'){s.slip(300,120,s.tr('Too slow!','太慢了！'));order()}
   },
   bot(dt){this.w=(this.w||.5)-dt;if(stage==='cook'){if(abs(mark-zone)<.03)finish();return}if(this.w>0)return;const o=belt.find(o=>o.x>20&&o.x<580&&eligible(o.j));if(o){take(o);this.w=.55}},
   paint(t){
    look.garland(t,56,13);look.sky(t)
    // Wall shelves and a counter, both in use.
    setPieces.shelf(8,122,150);setPieces.shelf(442,122,150);const deco=[['cup','blue'],['bottle','green'],['bread','brown'],['candle','orange']];for(let j=0;j<4;j++){charmProp(...deco[j])(28+j*36,106,30);charmProp(...deco[3-j])(464+j*36,106,30)}
    rect(0,206,600,154,base);rect(0,210,600,150,'#c8835a');rect(0,210,600,5,'#ffd2a0')
    for(const r of s.wave?[0,1]:[0]){const y=rowY(r);rect(0,y-29,600,58,base);rect(0,y-26,600,52,'#54495f');for(let j=0;j<20;j++){const x=(((j*32+(r?-1:1)*stir*(74+15*s.wave))%640)+640)%640-20;rect(x,y-26,3,52,'#6d6079')}rect(0,y-28,600,4,'#d9a77c');rect(0,y+24,600,4,'#d9a77c')}
    if(!s.wave&&recipe){
     const w=min(138,540/list.length)
     draws.forEach((draw,j)=>{
      const x=300+(j-(draws.length-1)/2)*w
      rect(x-w/2+3,302,w-6,46,base,10);rect(x-w/2+6,305,w-12,40,'#fff0d3',8)
      draw(x-w/2+28,325,34,0,t);fitInk(list[j].name,x+18,326,w-60,15,base)
     })
    }
    if(!s.wave&&!recipe)for(let j=0;j<7;j++)(j<list.length?draws[j]:charmProp(['strawberry','cup','bread','flower','cookie','book','candle'][j],['red','blue','brown','pink','brown','green','orange'][j]))(48+j*84,330,34)
    pilot(136,212,1.72,s.joy>.5?'cheer':'idle',1);pilot(464,212,1.72,s.joy>.3?'cheer':'idle',-1,true)
    if(plate){const u=instant?1:smooth(plate.t/.35),y=170-56*sin(PI*u);if(plate.best)glow(300,y,90,'#ffd95e');oval(300,204,66,15,base);oval(300,202,62,12,milk);k.prop(300,y,92,method==='flip'&&!instant?u*2*PI:0,t)}
    else{
     const n=need.filter(q=>q.ok).length;for(let j=0;j<3;j++){if(stage==='cook'||n)dot(300+(j-1)*20+(instant?0:4*sin(t*3+j)),128-((instant?0:t*22+j*13)%26),5,'#fff6e455')}
     poly(base,234,150,366,150,342,206,258,206);poly('#3fb8ad',240,154,360,154,338,201,262,201);oval(300,152,67,16,base);oval(300,151,62,12.5,n?batter:'#d9f5ee');if(n)for(let j=0;j<n*3;j++)dot(300+40*cos(stir*2+j*1.7),151+6*sin(stir*2+j*1.7),3.4,'#fff5d8');heart(300,182,5,milk)
    }
    for(const o of belt){if(o.gone)continue;const y=rowY(o.row),on=stage==='add'&&eligible(o.j);if(on&&s.wave<1)glow(o.x,y,33,'#ffe28a');oval(o.x,y+17,20,5,'#2b153366');(o.j<0?junk[o.k]:draws[o.j])(o.x,y-1,42,0,t);if(o.j>=0){dot(o.x+17,y-17,8.5,base);fitInk(o.j+1,o.x+17,y-16,12,13,milk)}}
    for(const f of toss){const u=f.t/.4,d=f.o.j<0?junk[f.o.k]:draws[f.o.j];d(mix(f.x,f.bad?f.x:300,u),mix(f.y,f.bad?400:150,u)-70*sin(PI*u),38*(1-.4*u),u*5)}
    // The order, with the patience of whoever is waiting.
    const w=need.length*44+22;rect(300-w/2-5,55,w+10,58,base,12);rect(300-w/2,59,w,50,'#fff3dc',9);need.forEach((q,j)=>{const x=300+(j-(need.length-1)/2)*44
     if(recipe){
      if(stage==='add'&&q===need.find(v=>!v.ok)){rect(x-21,60,42,38,'#c76b12',7);rect(x-18,63,36,32,sun,5)}
      if(!q.ok){dot(x+14,67,8,base);fitInk(q.j+1,x+14,67,12,12,milk)}
     }
     draws[q.j](x,79,33);if(q.ok){dot(x+11,68,9,base);dot(x+11,68,7,pool);line(x+7,68,x+10,71,base,2.6);line(x+10,71,x+15,64,base,2.6)}});rect(300-w/2+8,99,(w-16)*patience,5,patience<.3?ruby:pool,2)
    if(stage==='cook'){rect(120,220,360,48,base,14);rect(125,225,350,38,'#4d2241',11);const x=n=>137+326*n,ww=(.115-.014*s.wave)*326;rect(x(zone)-ww,229,ww*2,30,'#e59a3c',7);rect(x(zone)-ww*.35,229,ww*.7,30,sun,5);rect(x(mark)-5,222,10,44,base,4);rect(x(mark)-2.6,225,5.2,38,milk,2);fitInk(verb,300,287,150,22,milk)}
   }
  }
  function add(x){
   const row=s.wave&&belt.length%2?1:0,r=s.rnd(),miss=need.filter(q=>!q.ok)
   if(recipe){
    // The second belt enters from the right and travels
    // left. Replenish the next missing ingredient from either end.
    const missing=miss.find(q=>!belt.some(o=>!o.gone&&o.j===q.j&&(o.row?o.x>90:o.x<510)))
    const j=missing?missing.j:r<.3&&miss.length?miss[0].j:floor(s.rnd()*list.length)
    belt.push({x:row?600-x:x,row,j})
    return
   }
   const bad=r<.16+.05*s.wave,j=bad?-1:r<.62&&miss.length?miss[floor(s.rnd()*miss.length)].j:floor(s.rnd()*list.length)
   belt.push({x:row?600-x:x,row,j,k:floor(s.rnd()*junk.length)})
  }
 }})

// ------------------------------------------------------------------- beat
// One moving light, one gold arc, and it turns around every time you hit it.
arcadeBook.beat=k=>({id:'beat',waves:[15,16,17],goals:[400,950,1700],
 names:k.tr(['Find the beat','Faster','Don’t blink'],['跟上节奏','快一点','别眨眼']),
 tip:playPics(k).length?k.tr('Tap when the light reaches the gold, where the next thing waits. It turns back every time.','光点走到金色那一段、下一样东西等着的地方时点一下。每次点中它都会掉头。'):k.tr('Tap when the light crosses the gold. It turns back every time.','光点经过金色时点一下。每次点中它都会掉头。'),
 goal:k.tr('Tap anywhere, or press Space, while the moving light is inside the gold arc. The light changes direction after every hit and speeds up as your combo grows.','光点进入金色弧线时，点一下屏幕或按空格。每次点中光点会掉头，连击越高越快。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),X=300,Yc=202,R=96
  let a=-PI/2,dir=1,goal=.6,wide=.34,flash=0,past=false,ring=[]
  // The gold arc is where one of the memory's things waits. A hit sends it
  // to the pile beside one of the players and the next thing takes a new place.
  const pics=playPics(k),haul=haulOf(pics,[[42,338],[558,338]],{size:30})
  let pic=0,shown=0
  const gapTo=()=>{let q=(goal-a)*dir;q=((q+PI)%(2*PI)+2*PI)%(2*PI)-PI;return q}
  const speed=()=>(2.15+.32*s.wave+min(1.25,s.combo*.055))*min(1.35,s.speed)
  function turn(){dir=-dir;const d=.95+s.rnd()*1.9;goal=a+dir*d;wide=max(.17,.34-.045*s.wave-.004*min(12,s.combo));past=false}
  function hit(){const q=gapTo();if(abs(q)<wide+.05){const best=abs(q)<wide*.34;s.add(best?18:11,X+R*cos(a),Yc+R*sin(a)-14,best?s.tr('Perfect','完美'):'');haul.take(pic++,X+(R+41)*cos(goal),Yc+(R+41)*sin(goal));shown=0;flash=.25;ring.push(0);turn()}else{s.slip(X,Yc-126,q>0?s.tr('Early','早了'):s.tr('Late','晚了'));turn()}}
  return {tap(){hit()},key(q){if(q!==' '&&q!=='Enter')return false;hit();return true},wave(){turn()},
   step(dt){if(!dt)return;haul.step(dt);shown+=dt;flash=max(0,flash-dt);a+=dir*speed()*dt;const q=gapTo();if(q<-wide-.14&&q>-1.2){s.slip(X,Yc-126,s.tr('Missed it','错过了'));turn()}ring=ring.map(r=>r+dt).filter(r=>r<.5)},
   bot(){if(abs(gapTo())<.05)hit()},
   paint(t){
    if(k.ensemble)k.ensemble.stage(t)
    else{look.sky(t);look.garland(t);look.crowd(t,312,s.joy,0,600);look.ground(t,316)}
    glow(X,Yc,170,'#ffbe6a')
    for(const r of ring){c.beginPath();c.arc(X,Yc,R+90*r,0,2*PI);c.lineWidth=7*(1-r*2);c.strokeStyle='#ffe28a99';c.stroke()}
    dot(X,Yc,R+25,base);dot(X,Yc,R+21,plum);const arc=(from,to,col,w)=>{c.beginPath();c.arc(X,Yc,R,from,to);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
    arc(0,2*PI,'#4d2241',26);for(let j=0;j<24;j++){const u=j*PI/12;dot(X+R*cos(u),Yc+R*sin(u),2.2,'#a9788f')}
    c.lineCap='round';arc(goal-wide,goal+wide,base,28);arc(goal-wide,goal+wide,'#ef9d3e',21);arc(goal-wide*.34,goal+wide*.34,sun,21);c.lineCap='butt'
    dot(X,Yc,R-15,base);dot(X,Yc,R-19,flash?'#fff0b8':'#ffe3bb');k.prop(X,Yc+(instant?0:3*sin(t*3)),94+flash*70,flash*.5,t)
    if(pics.length){const gx=X+(R+41)*cos(goal),gy=Yc+(R+41)*sin(goal),grown=instant?1:min(1,shown*6);glow(gx,gy,30,'#ffe07a');pics[pic%pics.length](gx,gy+(instant?0:2*sin(t*5)),38*grown,.1*sin(t*3),t)}
    for(let j=1;j<6&&!instant;j++){const u=a-dir*j*.075;dot(X+R*cos(u),Yc+R*sin(u),9-j*1.4,'#fff6dc55')}
    const x=X+R*cos(a),y=Yc+R*sin(a);glow(x,y,26,'#ffffff');dot(x,y,14,base);dot(x,y,10.5,abs(gapTo())<wide?pool:milk);dot(x-3,y-3,3,'#ffffff')
    haul.paint(t)
    if(k.ensemble)k.ensemble.people(flash>0,flash>0?1:0)
    else{pilot(104,338,1.9,s.joy>.4?'cheer':'idle',1);pilot(496,338,1.9,s.joy>.25?'cheer':'idle',-1,true);look.front(t,true)}
   }
  }
 }})

// ---------------------------------------------------------------- recover
// Cross the busy bit, pick up what fell, and get back to the person waiting.
arcadeBook.recover=k=>({id:'recover',waves:[20,21,22],goals:[350,800,1500],
 names:k.tr(['Mind the traffic','Rush hour','One more trip'],['小心来往的','高峰来了','再跑一趟']),
 tip:k.jointRescue?k.tr('Hop together to bring '+k.name+' back!','一起跳过去，把'+k.name+'带回来！'):k.tr('Tap the way you want to hop. Bring '+k.name+' back to '+k.waiting+'!','点哪边就往哪边跳。把'+k.name+'带回给'+k.waiting+'！'),
 goal:k.jointRescue?k.tr('Tap a direction or use the arrows to hop together. Dodge traffic, pick up '+k.name+' at the top and bring it back down.',
  '点按方向或用方向键一起跳。避开来往的车，在最上面捡起'+k.name+'，再一起带回来。'):k.tr('Tap above, below or beside your pilot to hop one step, or use the arrow keys. Cross the lanes without getting bumped, pick up '+k.name+' at the top and carry it back down to '+k.waiting+'. Grab stars along the way.',
  '点小人的上下左右跳一格，也可以用方向键。穿过来往的车和人，在最上面捡起'+k.name+'，再带回最下面给'+k.waiting+'。路上的星星有加分。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,look=dressing(k),wet=look.kind==='water',ROW=r=>335-r*41,CW=46,COL=q=>24+q*CW,COLS=13
  const lanes=[1,2,4,5];let q=6,r=0,px=COL(6),py=ROW(0),hop=0,hurt=0,face=1,got=false,item=6,movers=[],coins=[],trips=0,best=0,sent=0,queue=[]
  const kinds=wet?['wave','crab','ball','folk']:look.kind==='inside'?['cart','cat','folk','ball']:['bike','cart','dog','folk']
  function mover(row,x){const d=(row+k.arrangement)%2?1:-1,kind=kinds[(row+floor(s.rnd()*2))%4];return {row,d,x,kind,seed:floor(s.rnd()*99),w:kind==='cart'||kind==='wave'?33:kind==='bike'?29:21}}
  const pace=row=>(({1:62,2:96,4:78,5:118})[row]+16*s.wave)*min(1.4,s.speed)
  const room=row=>({1:205,2:232,4:196,5:262})[row]-15*s.wave
  function star2(){for(let j=0;j<3;j++){const row=1+floor(s.rnd()*5);coins.push({q:1+floor(s.rnd()*11),row})}}
  function step2(dx,dy){
   if(hurt>.25)return
   const Q=cap(q+dx,0,COLS-1),R=cap(r+dy,0,6);if(Q===q&&R===r)return
   q=Q;r=R;hop=.16;if(dx)face=dx
   if(!got&&dy>0&&r>best){best=r;s.score+=3}
   const c2=coins.findIndex(o=>o.q===q&&o.row===r);if(c2>=0){coins.splice(c2,1);s.add(14,COL(q),ROW(r)-30)}
   if(!got&&r===6&&abs(q-item)<1){got=true;s.add(25,COL(q),ROW(6)-6,s.tr('Got it! Now back','拿到了！快回去'));best=0}
   if(got&&r===0){got=false;trips++;sent=.8;best=0;s.add(45,COL(q),ROW(0)-46,s.tr('Delivered!','送到了！'));item=1+floor(s.rnd()*11);if(coins.length<3)star2()}
  }
  function press(x,y){const dx=x-px,dy=y-(py-14);if(abs(dx)>abs(dy)*1.15)step2(dx>0?1:-1,0);else step2(0,dy<0?1:-1)}
  return {
   tap:press,key(z){const m={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[z];if(!m)return false;step2(...m);return true},
   wave(n){movers=[];for(const row of lanes)for(let x=-40;x<680;x+=room(row)*(.85+s.rnd()*.4))movers.push(mover(row,x));if(!n)star2()},
   step(dt){
    px=mix(px,COL(q),dt?min(1,dt*17):1);py=mix(py,ROW(r),dt?min(1,dt*17):1);if(!dt)return
    hop=max(0,hop-dt);hurt=max(0,hurt-dt);sent=max(0,sent-dt)
    if(k.p.recovery?.cause==='wind'&&!got)item=6+4.4*sin(s.age*.55)
    for(const m of movers){
     m.x+=m.d*pace(m.row)*dt
     if(m.d>0&&m.x>650||m.d<0&&m.x<-50){m.x=m.d>0?-50-s.rnd()*40:650+s.rnd()*40;const ahead=movers.filter(o=>o!==m&&o.row===m.row).sort((a,b)=>a.d*(a.x-b.x))[0];if(ahead&&(ahead.x-m.x)*m.d<room(m.row)*.72)m.x=ahead.x-m.d*room(m.row)*.8}
     if(!hurt&&m.row===r&&hop<.09&&abs(m.x-px)<m.w+9){
      hurt=.75;s.slip(px,py-34,s.tr('Bonk!','撞到了！'));const safe=r>3&&!(got&&r<3)?3:0;r=got?r<3?3:6:safe;if(got&&r===6){}
     }else if(!m.near&&m.row===r&&!hurt&&abs(m.x-px)<m.w+24&&(m.x-px)*m.d>0){m.near=true}
     if(abs(m.x-px)>120)m.near=false
    }
   },
   bot(dt){
    this.w=(this.w||.2)-dt;if(this.w>0)return
    const clear=(row,Q)=>!movers.some(m=>m.row===row&&abs(m.x+m.d*pace(row)*.16-COL(Q))<m.w+22||m.row===row&&abs(m.x-COL(Q))<m.w+18)
    const goal=got?0:6,dy=goal>r?1:-1,target=got?q:item
    if(r===goal&&!got){step2(target>q?1:-1,0);this.w=.2;return}
    if(clear(r+dy,q)){step2(0,dy);this.w=.17}else if(!clear(r,q)){const d2=clear(r,q+1)?1:-1;step2(d2,0);this.w=.12}else this.w=.04
   },
   paint(t){
    const lane=wet?'#4b9cb8':look.kind==='inside'?'#a8745c':'#565a78',safe=wet?'#f0c991':look.kind==='inside'?'#d9a071':'#7eb27c'
    const framed=k.p.edition===2
    if(!framed)rect(0,50,600,310,base)
    for(let row=0;row<7;row++){
     const y=ROW(row)-20,road=lanes.includes(row)
     if(framed){
      const col=road?lane:safe
      rect(0,y-1,600,42,grad(y-1,y+41,col+(road?'ce':'83'),col+(road?'dc':'ac')))
      if(!road){rect(0,y-1,600,3,'#fff4c457');rect(0,y+38,600,3,'#1f132f65')}
     }else rect(0,y-1,600,42,road?lane:safe)
     if(road){
      if(wet)for(let j=0;j<11;j++){const x=((j*61+t*14*(row%2?1:-1))%660+660)%660-30;rect(x,y+9+(j%3)*10,24,3,'#b5eef055',1)}
      else for(let j=0;j<11;j++)rect(j*58+10,y+39,28,3,'#ffe9b855',1)
      if(row===1||row===4)rect(0,y+40,600,3,'#381b3966')
     }else for(let j=0;j<26;j++){const x=(j*47+row*31)%600,Y=y+5+(j*13)%30;if(j%3)rect(x,Y,5,3,wet?'#d9a86c':'#ffffff26',1);else{dot(x,Y+3,2.7,['#ff9ab0','#ffe07a','#fff4dc'][j%3+row%3>2?0:row%3])}}
    }
    if(!k.sceneExtras)for(const [x,row,z] of [[60,3,0],[238,3,1],[382,3,2],[548,3,1],[18,6,1],[582,6,2],[582,0,0],[18,0,2]]){if(z===0)setPieces.pot(x,ROW(row)+13,.72,row);else if(z===1)setPieces.bush(x,ROW(row)+5,.56,(row+k.arrangement)%3);else setPieces.crate(x,ROW(row)+13,.62)}
    if(k.sceneExtras?.crowd!==false)for(let j=0;j<6;j++)folk(112+j*78+(j%2)*9,ROW(6)-3,.62,j*19+k.arrangement,t,s.joy)
    if(!k.jointRescue){const wait=cap(q+1.4,1,k.sceneExtras?11.1:11.4);pilot(COL(wait),ROW(0)+16,1.12,sent?'cheer':got?'cheer':'idle',-1,!k.helperAlt);if(!sent&&!got){rect(COL(wait)+18,ROW(0)-37,38,30,'#381b39',9);rect(COL(wait)+21,ROW(0)-34,32,24,milk,7);k.prop(COL(wait)+37,ROW(0)-22,20)}}
    for(const o of coins){const x=COL(o.q),y=ROW(o.row)-2+(instant?0:2*sin(t*4+o.q));glow(x,y,20,'#ffe07a');star(x,y,12,base);star(x,y,9,sun)}
    if(!got){const x=COL(item),y=ROW(6)-4;glow(x,y,42,'#ffe27a');k.prop(x,y,36,instant?0:.1*sin(t*4));const b=instant?0:4*sin(t*6);poly(base,x-9,y-37+b,x+9,y-37+b,x,y-24+b);poly(sun,x-5,y-35+b,x+5,y-35+b,x,y-27+b)}
    const drawMe=()=>{const u=hop/.16,Y=py+15-13*sin(PI*u),sx=hurt>.3?sin(hurt*60)*3:0;oval(px,py+17,15,4,'#1b102b55');if(got)glow(px,Y-54,28,'#ffe07a');
     const pose=hurt>.3?'jump':hop?'run':'idle'
     if(k.jointRescue){pilot(px+sx-10,Y,.89,pose,face,true);pilot(px+sx+10,Y,.89,pose,face,false)}
     else pilot(px+sx,Y,1.1,pose,face,k.helperAlt)
     if(got)k.prop(px+sx,Y-60,27)
    }
    for(let row=6;row>=0;row--){
     for(const m of movers)if(m.row===row){
      const y=ROW(row)+13,f=instant?0:t*10+m.seed
      oval(m.x,y+3,m.w,4,'#1b102b55')
      if(k.sceneExtras&&(m.kind==='cart'||(m.kind==='dog'||m.kind==='cat')&&!k.sceneExtras[m.kind])){
       const w=m.w-2,x=m.x
       rect(x-w,y-26,w*2,23,base,6);rect(x-w+3,y-23,w*2-6,16,'#f5ae4a',4)
       for(let j=-w+9;j<w-5;j+=12)line(x+j+4*m.d,y-21,x+j-4*m.d,y-9,'#6c3141',5)
       for(const a of [-1,1]){dot(x+a*(w-8),y-4,6,base);dot(x+a*(w-8),y-4,2.4,milk)}
      }else if(m.kind==='folk'){c.save();folk(m.x,y,.98,m.seed,t,.2);c.restore()}
      else if(m.kind==='dog'||m.kind==='cat')pixelCharm(m.kind==='dog'?'🐶':'🐈',m.x,y-16-abs(sin(f))*6,36,t)
      else if(m.kind==='ball'){c.save();c.translate(m.x,y-15);c.rotate(m.d*f*.6);dot(0,0,17,base);dot(0,0,14.5,milk);poly(ruby,0,0,14,-4,9,11);poly('#4f8fd6',0,0,-13,5,-10,-10);poly(sun,0,0,-3,-14,9,-11);c.restore()}
      else if(m.kind==='crab'){oval(m.x,y-10,18,12,base);oval(m.x,y-11,15,9,'#ff7a5c');for(const d2 of [-1,1]){line(m.x+d2*13,y-13,m.x+d2*23,y-22-2*sin(f),base,6);dot(m.x+d2*24,y-23-2*sin(f),6.4,base);dot(m.x+d2*24,y-23-2*sin(f),4,'#ff7a5c');dot(m.x+d2*5,y-21,3.6,base);dot(m.x+d2*5,y-21.6,2,milk);line(m.x+d2*10,y-4,m.x+d2*17,y+1+sin(f+d2)*2,base,3)}}
      else if(m.kind==='wave'){poly(base,m.x-36,y+4,m.x-24,y-17,m.x-4,y-28,m.x+16,y-22,m.x+34,y+4);poly('#7fdbe6',m.x-30,y+1,m.x-20,y-14,m.x-3,y-24,m.x+13,y-19,m.x+28,y+1);for(let j=0;j<4;j++)dot(m.x-14+j*10,y-19+(j%2)*5,5,milk)}
      else if(m.kind==='bike'){for(const d2 of [-1,1]){dot(m.x+d2*17,y-7,11,base);dot(m.x+d2*17,y-7,7.4,'#f6e3cc');dot(m.x+d2*17,y-7,2.4,base)}line(m.x-17,y-7,m.x,y-20,base,6);line(m.x,y-20,m.x+17,y-7,base,6);line(m.x-17,y-7,m.x,y-20,ruby,3);line(m.x,y-20,m.x+17,y-7,ruby,3);folk(m.x-2,y-14,.8,m.seed,t,0)}
      else{setPieces.crate(m.x,y-6,1.12);for(const d2 of [-1,1]){dot(m.x+d2*17,y-2,8,base);dot(m.x+d2*17,y-2,4.6,'#ffd99c')}charmProp(['flower','bread','cake','gift'][m.seed%4],['pink','brown','pink','red'][m.seed%4])(m.x,y-43,26)}
     }
     if(row===r)drawMe()
    }
    if(s.live&&trips<1&&s.age<5){
     const sign=framed?(px<215?505:95):300
     if(framed)rect(sign-78,ROW(3)-14,156,28,'#fff3d6ed',9)
     fitInk(got?s.tr('Back down!','往回走！'):s.tr('Up there!','在上面！'),sign,ROW(3)+1,150,18,base)
    }
   }
  }
 }})

// ----------------------------------------------------------------- mishap
// It goes wrong in the end, because it did. Until then it is a balancing act
// with a reason to lean too far.
arcadeBook.mishap=k=>({id:'mishap',waves:[16,17,18],goals:[600,1300,2100],
 names:k.tr(['Easy does it','Here comes the wind','Uh oh'],['慢慢来','起风了','完了完了']),
 tip:k.tr('Slide left and right to balance '+k.name+'. Roll over what lands on the board, near the edge if you dare!','左右滑动保持平衡，别让'+k.name+'掉下去。滚过去接住落在板上的东西，敢的话去抢边上的！'),
 goal:k.tr('Drag left or right, or use the arrow keys, to tilt. '+k.name+' rolls toward the low side. Roll it over what lands on the board for points and catch it before the edge. It cannot last forever, and that is the point.',
  '左右拖动或用方向键来倾斜。'+k.name+'会往低的一边滚。滚过落在板上的东西得分，别滚出边缘。它迟早会掉，因为当时就是这样。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,look=dressing(k),{scenery,figure,witness,struck,talker,speech,nervous}=k.fall,sink=k.p.mishap.fate==='sink',L=190;let shake=0
  let u=0,v=0,a=0,want=0,gust=0,gustIn=3,stars=[],fallen=0,edge=false,birds=[],sway=0,splash=[]
  // The game is played with the memory's own things. They drop onto the board
  // from above, the main object is rolled over them, and what is saved piles
  // up beside each player. The thing that got in the way lands there too.
  const pics=playPics(k),pest=pics.length?k.cast?.bother:null
  const DROP=pics.length?.6:0,saved=[[],[]]
  let fly=[],bad=null,badIn=5,next=0
  const spot=()=>{let q,n=0;do q=(s.rnd()*2-1)*.9;while(abs(q-u)<.32||pics.length&&n++<8&&stars.some(o=>abs(o.u-q)<.24));return q}
  const seed=()=>{stars=[];for(const j of pics.length?[0,1,2]:[0,1])stars.push({u:spot(),t:0,big:j===1&&s.wave>0,pic:next++})}
  const at=(q,h=0)=>[300+cos(a)*q*L+sin(a)*h,238+sin(a)*q*L-cos(a)*h+(sink?6*sin(s.age*1.6):0)]
  return {
   tap(x){want=cap((x-300)/230,-1,1)},move(x){want=cap((x-300)/230,-1,1)},up(){want*=.35},cancel(){},
   key(q){if(q==='ArrowLeft')want=cap(want-.42,-1,1);else if(q==='ArrowRight')want=cap(want+.42,-1,1);else if(q==='ArrowDown'||q===' ')want=0;else return false;return true},
   wave(){seed();gustIn=2.2;bad=null;badIn=3.5},
   step(dt){
    if(!dt)return
    const f=min(1.5,s.speed);sway+=dt
    gustIn-=dt;if(gustIn<=0){gust=(s.rnd()>.5?1:-1)*(s.wave?.75+.3*s.wave:.35);gustIn=3.1-.5*s.wave+s.rnd();if(s.wave)s.note(300+gust*90,120,gust>0?s.tr('Wind →','风 →'):s.tr('← Wind','← 风'))}
    gust*=1-dt*.9
    if(nervous){shake=max(0,shake-dt*1.3);if(s.last!==undefined)shake=min(2.2,shake+abs(want-s.last)*1.1);s.last=want}
    a=mix(a,want*.42+shake*.05*sin(sway*33)+.05*sin(sway*1.9)*(1+s.wave)+gust*.08,min(1,dt*7))
    if(fallen>0){fallen-=dt;if(fallen<=0){u=0;v=0}return}
    v+=(sin(a)*4.4+gust*.55)*f*dt;v*=1-dt*.42;u+=v*dt
    for(const o of stars){o.t+=dt;if(o.t>=DROP&&abs(o.u-u)<.115){const [x,y]=at(o.u,44);s.add(o.big?22:12,x,y-16,abs(o.u)>.74?s.tr('Daring!','胆子大！'):'')
      if(pics.length){const side=o.u<0?0:1;fly.push({pic:o.pic,x,y,side,n:saved[side].length,t:0});saved[side].push(o.pic);if(saved[side].length>12)saved[side].shift()}
      Object.assign(o,{u:spot(),t:0,big:s.rnd()<.2+.12*s.wave,pic:next++});edge=false}else if(o.t>5.5+DROP)Object.assign(o,{u:spot(),t:0,pic:next++})}
    for(const q of fly)q.t+=dt;fly=fly.filter(q=>q.t<.5)
    // The thing in the way drops in from the second round on. Rolling into it knocks the object back.
    if(pest&&s.wave>0){
     if(bad){bad.t+=dt;if(bad.t>=DROP&&abs(bad.u-u)<.1){const [x,y]=at(bad.u,30);v=(u>bad.u?1:-1)*1.15;s.slip(x,y-24,s.tr('Oops!','哎呀！'));bad=null;badIn=4.5}else if(bad.t>4.6)bad=null}
     else if((badIn-=dt)<=0){let q,n=0;do q=(s.rnd()*2-1)*.8;while(n++<12&&(abs(q-u)<.5||stars.some(o=>abs(o.u-q)<.2)));if(abs(q-u)>=.5)bad={u:q,t:0};badIn=5.5-s.wave+s.rnd()*2}
    }
    if(abs(u)>.88)edge=true;else if(edge&&abs(u)<.62){edge=false;const [x,y]=at(u,60);s.bonus(12,x,y,s.tr('Nice save!','救回来了！'))}
    if(abs(u)>1.06){const [x,y]=at(u,20);fallen=1;edge=false;splash.push({x,y:290,t:0});s.slip(x,y-30,s.tr('Whoops!','哎呀！'))}
    for(const q of splash)q.t+=dt;splash=splash.filter(q=>q.t<.7)
   },
   bot(){const clear=o=>!bad||(bad.u-u)*(bad.u-o.u)>0||abs(bad.u-u)>abs(o.u-u),near=stars.filter(o=>o.t>=DROP*.5&&clear(o)).sort((p,q)=>abs(p.u-u)-abs(q.u-u))[0],to=near?cap(near.u,-.84,.84):bad?cap(u+(u>bad.u?.3:-.3),-.8,.8):0;want=cap((to-u)*2.6-v*1.75-gust*.3,-1,1)},
   // The true ending plays once the last wave is over.
   finale:2.9,
   paint(t,dt,fin=0){
    look.sky(t);look.garland(t);look.crowd(t,sink?214:300,s.joy,0,600,.86)
    if(gust&&abs(gust)>.2)for(let j=0;j<14;j++){const x=((j*97+t*gust*420)%660+660)%660-30,y=80+(j*41)%190;line(x,y,x-gust*24,y,'#fff5dfaa',2)}
    if(fin){scenery(t,a,cap(fin/2.2),0,1,0);fitBeat(k.p.mishap.beats.at(-1),min(1,(fin-.5)*3));return}
    if(sink){rect(0,262,600,98,'#2f7fa0');for(let row=0;row<5;row++)for(let j=0;j<14;j++){const x=((j*50+row*23+t*(16+row*5))%680+680)%680-40;rect(x,268+row*19,27,3,'#a9ecf266',1)}}
    else{look.ground(t,300);if(!k.part('stand')?.(300,277,62,58)){poly(base,276,304,324,304,310,250,290,250);poly('#c8604a',281,301,319,301,307,253,293,253)}}
    if(witness&&!sink)figure({...witness,mood:'neutral'},300+L*.62,292,t,1.7,0,true,fallen>0)
    if(struck&&!sink)struck(300+L*.62,300,46,0,t)
    c.save()
    c.save();c.translate(300,238+(sink?6*sin(s.age*1.6):0));c.rotate(a)
    for(const d2 of [-1,1])pilot(d2*(L+4),-2,1.42,fallen>0?'jump':abs(a)>.22&&(a>0)!==(d2>0)?'cheer':'idle',-d2,d2>0)
    if(sink){for(let j=0;j<7;j++){rect(-L-26+j*61,0,58,21,base,6);rect(-L-23+j*61,3,52,14,j%2?'#d9935c':'#eab077',5);rect(-L-20+j*61,5,40,2.4,'#ffe0b0')}}
    // The board is the memory's own, painted as one short piece and laid end to end.
    else{const piece=k.part('plank'),n=max(2,round((L*2+48)/66)),w=(L*2+48)/n;let made=!!piece;for(let j=0;j<n&&made;j++)made=piece(-L-24+w*(j+.5),9,w+2,24,false)
     if(!made){rect(-L-24,0,L*2+48,18,base,8);rect(-L-21,3,L*2+42,11,'#e0a06a',6);rect(-L-18,4,L*2+36,3,'#ffd9a0',2)}}
    for(const d2 of [-1,1]){rect(d2*L*.95-3,-7,6,8,ruby,2)}
    c.restore()
    // What was saved, piled beside each player.
    saved.forEach((pile,side)=>{const X=side?548:52;if(pile.length)oval(X,334,34,7,'#2a17383a');pile.forEach((n,j)=>{if(!fly.some(q=>q.side===side&&q.n===j&&q.t<.5))pics[n%pics.length](X+((j%3)-1)*21+(floor(j/3)%2?7:0),322-floor(j/3)*15,27,.12*sin(j*2.1),t)})})
    for(const o of stars){
     const drop=instant||!DROP?1:min(1,o.t/DROP),h=38+(1-drop)*(1-drop)*250,[x,y]=at(o.u,h+(instant||drop<1?0:3*sin(t*4+o.u*9))),q=min(1,o.t*4,max(0,(5.5+DROP-o.t)*2))
     if(!pics.length){glow(x,y,30,'#ffe07a');star(x,y,(o.big?16:12)*q,base);star(x,y,(o.big?12.5:9)*q,o.big?'#ff9b5a':sun);continue}
     if(drop<1){const [gx,gy]=at(o.u,22);oval(gx,gy,10+8*drop,3,'#2a173855')}else glow(x,y,o.big?36:30,o.big?'#ffb37a':'#ffe07a')
     pics[o.pic%pics.length](x,y,(o.big?42:34)*q,drop<1?(1-drop)*2.4:.1*sin(t*3+o.u*7),t)
     if(o.big&&drop>=1)star(x+17,y-15,7,sun)
    }
    if(bad){const drop=instant?1:min(1,bad.t/DROP),[x,y]=at(bad.u,30+(1-drop)*(1-drop)*250),q=min(1,max(0,(4.6-bad.t)*2));if(drop>=1)dot(x,y,22,ruby+'44');pest.draw(x,y,36*q,drop<1?(1-drop)*-2.4:.08*sin(t*5),t)}
    for(const f of fly){const e=f.t/.5,X=f.side?548:52,tx=X+((f.n%3)-1)*21,ty=322-floor(f.n/3)*15;pics[f.pic%pics.length](mix(f.x,tx,e),mix(f.y,ty,e)-70*sin(PI*e),30,e*5,t)}
    let [x,y]=at(u,25),turn=u*3.2
    if(fallen>0){const q=1-fallen;x+=(u>0?1:-1)*46*q;y+=230*q*q-40*q;turn+=q*8}
    k.prop(x,y,50,turn,t)
    c.restore()
    for(const q of splash)for(let j=0;j<7;j++)dot(q.x+(j-3)*13*q.t*2.4,q.y-70*q.t*(1-q.t)*2.4-abs(3-j)*-6*q.t,5*(1-q.t),sink?'#d9f7ff':'#ffe3b0')
    if(sink){rect(0,304,600,56,'#2f7fa0cc');for(let j=0;j<13;j++){const X=((j*53-t*26)%680+680)%680-40;rect(X,309+(j%3)*13,30,3,'#c9f6fa88',1)}}
    if(talker)speech(300+talker*(sink?150:L+20),150,min(.96,(s.wave+1-s.left/18)/3),0,t)
    look.front(t,true)
    if(s.live){const w=150,X=300+want*w/2;rect(300-w/2-6,334,w+12,15,base,7);rect(300-w/2-3,337,w+6,9,'#4d2241',4);dot(X,341,9,base);dot(X,341,6.4,pool)}
   }
  }
  function fitBeat(line2,alpha){if(!line2)return;c.save();c.globalAlpha=alpha;const m=wrapInk(line2,k.zh?20:36).slice(0,2);rect(70,62,460,26+26*m.length,base,15);rect(74,66,452,18+26*m.length,'#fff3dc',12);m.forEach((l,j)=>fitInk(l,300,88+j*26-(m.length>1?2:0),430,20,base));c.restore()}
 }})

// ------------------------------------------------------------------ vigil
// Still one finger, still nothing to lose. Hold and your light rises, let go
// and it drifts down. Gathering stars brings the two lights together, and the
// sender's own lines pass by as the night goes on.
arcadeBook.vigil=k=>({id:'vigil',quiet:true,waves:[15,15,15],goals:[5,850,2000],names:['','',''],
 tip:k.tr('Hold to rise. Let go to drift down. Gather the lights.','按住上升，松手飘落。把光收集起来。'),
 goal:k.tr('Hold anywhere to float up and let go to drift down. Gather the small lights and slip between the clouds. You cannot lose. On a keyboard, tap Space or the up arrow.',
  '按住任意位置往上飘，松手慢慢落下。收集小小的光，从云之间穿过去。不会输。用键盘时，点空格或上方向键。'),
 make(s){
  const {base,milk,sun}=playInk,{air,heavens,apart:away,words,room,ride}=k.night,apart=away||!!ride,beats=ride?[ride.source,...k.night.beats]:k.night.beats;let y=205,v=0,hold=false,puff=0,world=0,lights=[],clouds=[],next=60,dim=0,trail=[],got=0,seen=0,lane=190,q=0
  const speed=()=>(112+13*s.wave)*min(1.2,s.speed)
  function lay(){
   const n=5+floor(s.rnd()*3),to=cap(lane+(s.rnd()-.5)*190,92,262),bend=(s.rnd()-.5)*70
   for(let j=0;j<n;j++){const f=j/(n-1);lights.push({x:640+j*37,y:cap(mix(lane,to,smooth(f))+bend*sin(PI*f),82,272),big:j===n-1&&s.rnd()<.45})}
   seen+=n
   if(s.wave||s.rnd()<.6){const up=(lane+to)/2>178;clouds.push({x:660+n*20,y:up?92+s.rnd()*24:262-s.rnd()*22,s:.95+.17*s.wave+s.rnd()*.2,v:8+s.rnd()*12})}
   if(s.wave>1)clouds.push({x:660+n*37+62,y:to>178?100:252,s:1.1,v:14})
   lane=to;next=n*37+118
  }
  return {
   tap(){hold=true},up(){hold=false},cancel(){hold=false},
   key(z){if(z!==' '&&z!=='ArrowUp'&&z!=='Enter')return false;puff=.24;return true},
   step(dt){
    if(!dt)return
    q=min(1,(s.wave*15+(15-s.left))/45);world+=speed()*dt;next-=speed()*dt;if(next<=0)lay()
    puff=max(0,puff-dt);v+=(hold||puff>0?-430:300)*dt;v=cap(v*(1-dt*1.1),-172,158);y+=v*dt
    if(y<76){y=76;v=max(0,v)}if(y>280){y=280;v=min(0,v)}
    dim=max(0,dim-dt)
    for(const o of lights){o.x-=speed()*dt;if(!o.got&&Math.hypot(o.x-168,o.y-y)<31){o.got=true;got++;s.add(o.big?14:6,o.x,o.y-18)}}
    for(const o of clouds){o.x-=(speed()+o.v)*dt;if(!o.hit&&abs(o.x-168)<50*o.s&&abs(o.y-y)<25*o.s){o.hit=true;dim=1.1;s.combo=floor(s.combo/2);v*=.3}}
    lights=lights.filter(o=>!o.got&&o.x>-20);clouds=clouds.filter(o=>o.x>-110)
    trail.push([168,y]);if(trail.length>26)trail.shift()
   },
   bot(){const o=lights.find(o=>o.x>176),c2=clouds.find(o=>o.x>120&&o.x<270);let to=o?o.y:185;if(c2&&abs(c2.y-to)<44)to=c2.y>178?c2.y-56:c2.y+56;hold=y+v*.16>to},
   finale:3.4,
   paint(t,dt,fin=0){
    if(fin){room(1,t,true,true);words(beats.at(-1),min(1,fin*2),326);return}
    const p2=s.phase==='tally'?1:q,dark=air(p2);heavens(p2,t,dark)
    for(let j=0;j<4;j++){const w=[190,240,170,210][j];for(let n=0;n<5;n++){const x=((n*w+j*70-world*(.12+.09*j))%(w*5)+w*5)%(w*5)-w;oval(x,344+j*7,w*.62,34-j*5,['#2a1d52aa','#231747bb','#1c123bcc','#160e2f'][j])}}
    // Small lit windows, so the world below is awake too.
    for(let j=0;j<17;j++){const x=((j*71-world*.36)%1207+1207)%1207-90;if(x>640)continue;const h=14+(j*37)%25;rect(x,330-h,25,h+30,'#120b28');for(let n=0;n<3;n++)if((j*3+n)%4)rect(x+4+(n%2)*10,334-h+floor(n/2)*9,6,5,(j+n+floor(t*.3))%5?'#ffcf7d':'#5a4a78')}
    for(const o of clouds){for(const [a,b,r] of [[-31,5,22],[29,6,24],[0,-6,31],[-4,11,29]])dot(o.x+a*o.s,o.y+b*o.s,(r+2.6)*o.s,'#1d1240aa');for(const [a,b,r] of [[-31,5,22],[29,6,24],[0,-6,31],[-4,11,29]])dot(o.x+a*o.s,o.y+b*o.s,r*o.s,'#554a86');for(const [a,b,r] of [[-29,-1,13],[2,-15,18]])dot(o.x+a*o.s,o.y+b*o.s,r*o.s,'#7d73ae')}
    for(const o of lights){glow(o.x,o.y,o.big?34:21,'#ffdf8f');star(o.x,o.y,(o.big?13:8.5)+(instant?0:1.3*sin(t*4+o.x*.03)),o.big?'#fff0b8':'#ffe39a')}
    // Your light, and theirs. The gap closes with every star you gather.
    const near=cap(got/max(12,seen*.72)),ox=apart?mix(498,262,near):222,oy=apart?mix(150+22*sin(t*.8),y-6,near):y-4
    trail.forEach(([,b],j)=>{if(j%3===0)dot(168-(26-j)*4.6,b,1+j*.11,'#ffdf8f'+(20+j*4).toString(16).padStart(2,'0'))})
    line(168,y-36,ox,oy-36,'#ffdf8f'+(near>.3?'99':'44'),2);for(let j=1;j<8;j++){const f=j/8;dot(mix(168,ox,f),mix(y-36,oy-36,f)+10*sin(PI*f),2.4,'#fff0bf')}
    for(const [x,b,alt] of [[ox,oy,true],[168,y,false]]){
     const lit=alt?1:1-.65*dim;glow(x,b-34,64*lit+14,'#ffc65f');glow(x,b-34,30*lit,'#fff2c0')
     line(x-13,b-14,x-9,b-24,base,3);line(x+13,b-14,x+9,b-24,base,3)
     oval(x,b-42,19,23,base);oval(x,b-42,16,20,dim&&!alt?'#c9824f':'#ff9d52');oval(x-3,b-44,8,15,'#ffe39a');rect(x-9,b-25,18,5,base,2)
     pilot(x,b+17,.98,alt&&near>.92?'cheer':'idle',alt?-1:1,alt);poly(base,x-21,b+3,x+21,b+3,x+15,b+21,x-15,b+21);poly('#a85c4a',x-17,b+6,x+17,b+6,x+12,b+18,x-12,b+18)
    }
    const part=min(beats.length-1,floor(p2*beats.length*.999)),f=p2*beats.length-part;if(s.phase!=='tally'&&s.age>.3)words(beats[part],cap(min(f*7,(1-f)*7,1)),326)
   }
  }
 }})

// ----------------------------------------------------------------- repair
// A real jigsaw with knobs, dropped on the table in pieces.
arcadeBook.repair=k=>({id:'repair',waves:[22,28,32],goals:[200,500,900],
 names:k.tr(['Pick up the pieces','Some are upside down','They won’t sit still'],['捡起碎片','有的倒过来了','碎片在乱跑']),
 tip:k.tr('Drag each piece to its place. Tap a piece to turn it the right way up.','把碎片拖到对的位置。倒着的点一下就转正。'),
 goal:k.tr('Drag the pieces onto the board to rebuild '+k.name+'. A piece snaps in when it is close and the right way up. Tap a piece to turn it. Finishing early earns a bonus. On a keyboard, left and right pick a piece, up and down pick a gap, R turns it and Enter places it.',
  '把碎片拖到板子上，拼回'+k.name+'。位置接近并且方向正确就会吸住。点一下碎片可以转向。提前拼完有时间奖励。用键盘时，左右选碎片，上下选空位，R 旋转，回车放下。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),W=268,H=204,X0=166,Y0=70;let cols=3,rows=2,pieces=[],held=null,off=[0,0],moved=false,pic=null,sel=0,gap2=0,pop=[]
  const extras=k.bits.filter(b=>b.draw&&b.item!==k.item)
  function picture(){
   const photo=plate(k.i);if(photo){const sw=min(photo.width,photo.height*W/H),sh=sw*H/W;c.drawImage(photo,(photo.width-sw)*(.2+.25*s.wave),(photo.height-sh)/2,sw,sh,0,0,W,H);rect(0,0,W,H,['#7a2f5522','#1f335a44','#5a2f7a33'][s.wave])}
   else rect(0,0,W,H,grad(0,H,...[['#563c7c','#db7393','#ffbc84'],['#20366d','#3896a2','#fad898'],['#40265e','#c45d7f','#ffd09a']][s.wave]))
   for(let j=0;j<9;j++)star(16+(j*53)%W,14+(j*37)%H,3+j%3,'#fff4d0')
   glow(W/2,H/2,104,'#fff0a8');k.prop(W/2,H/2+2,158)
   const put=[[34,H-34],[W-34,34],[W-34,H-34],[34,34]];put.forEach(([x,y],j)=>{const e=extras[j];if(e&&j<3)e.draw(x,y,46);else charmProp(['heart','star','flower','leaf'][(j+s.wave)%4],['pink','yellow','red','green'][(j+s.wave)%4])(x,y,36)})
   for(const [a,b,w,h] of [[0,0,W,5],[0,H-5,W,5],[0,0,5,H],[W-5,0,5,H]])rect(a,b,w,h,'#fff2d2')
  }
  function bake(){pic=null;const old=c;try{const el=document.createElement('canvas');el.width=W*2;el.height=H*2;const x=el.getContext('2d');if(x&&x.drawImage){c=x;c.scale(2,2);picture();pic=el}}catch{pic=null}finally{c=old}}
  const pw=()=>W/cols,ph=()=>H/rows
  // One path for the clip, the outline and the shadow. Knobs always agree.
  function shape(q){
   const w=pw(),h=ph(),n=min(w,h)*.17,[a,b]=[q.a,q.b],sgn=(u,v2,d2)=>((u*3+v2*5+d2+k.arrangement+s.wave)%2?1:-1)
   const side=(x1,y1,x2,y2,g)=>{if(!g){c.lineTo(x2,y2);return}const dx=(x2-x1),dy=(y2-y1),l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,nx=uy*g,ny=-ux*g,mx=(x1+x2)/2,my=(y1+y2)/2;c.lineTo(mx-ux*n*.8,my-uy*n*.8);c.bezierCurveTo(mx-ux*n*1.5+nx*n*1.5,my-uy*n*1.5+ny*n*1.5,mx+ux*n*1.5+nx*n*1.5,my+uy*n*1.5+ny*n*1.5,mx+ux*n*.8,my+uy*n*.8);c.lineTo(x2,y2)}
   const x=-w/2,y=-h/2;c.beginPath();c.moveTo(x,y)
   side(x,y,x+w,y,b?-sgn(a,b-1,1):0);side(x+w,y,x+w,y+h,a<cols-1?sgn(a,b,0):0);side(x+w,y+h,x,y+h,b<rows-1?sgn(a,b,1):0);side(x,y+h,x,y,a?-sgn(a-1,b,0):0);c.closePath()
  }
  function deal(){
   [cols,rows]=[[3,2],[4,2],[4,3]][s.wave];bake();pieces=[];held=null
   const list=[];for(let b=0;b<rows;b++)for(let a=0;a<cols;a++)list.push([a,b]);for(let j=list.length-1;j>0;j--){const q=floor(s.rnd()*(j+1));[list[j],list[q]]=[list[q],list[j]]}
   list.forEach(([a,b],j)=>{const left=j%2,row=floor(j/2),n=Math.ceil(list.length/2);pieces.push({a,b,x:left?74+s.rnd()*20-10:526+s.rnd()*20-10,y:cap(82+(row+.5)*(250/n)+s.rnd()*8,96,318),turn:s.wave&&s.rnd()<.42?PI:0,ang:0,home:false,sx:s.rnd()*6})});for(const q of pieces)q.ang=q.turn;sel=0
  }
  const seat=q=>[X0+(q.a+.5)*pw(),Y0+(q.b+.5)*ph()]
  const loose=()=>pieces.filter(q=>!q.home)
  function settle2(q){const [x,y]=seat(q);q.home=true;q.x=x;q.y=y;pop.push({x,y,t:0});s.add(12+(s.wave>1?4:0),x,y-20);if(!loose().length)setDone=.7}
  let setDone=0
  return {
   tap(x,y){const hit=loose().map(q=>({q,d:max(abs(q.x-x)/pw(),abs(q.y-y)/ph())})).filter(o=>o.d<.72).sort((a,b)=>a.d-b.d)[0];if(!hit)return;held=hit.q;off=[held.x-x,held.y-y];moved=false;pieces.splice(pieces.indexOf(held),1);pieces.push(held);this.from=[x,y]},
   move(x,y){if(!held)return;if(Math.hypot(x-this.from[0],y-this.from[1])>9)moved=true;held.x=cap(x+off[0],20,580);held.y=cap(y+off[1],64,346)},
   up(){if(!held)return;const q=held;held=null;if(!moved){q.turn=q.turn?0:PI;if(!s.auto)api_turn();return}
    const [x,y]=seat(q);if(Math.hypot(q.x-x,q.y-y)<min(pw(),ph())*.44){if(q.turn)s.note(q.x,q.y-34,s.tr('Upside down! Tap it','倒了，点一下'),'#ffd0c4');else settle2(q)}
    else if(q.x>X0-8&&q.x<X0+W+8&&q.y>Y0&&q.y<Y0+H){s.slip(q.x,q.y-30,s.tr('Not there','不是这里'));q.x=q.x<300?74:526}},
   cancel(){held=null},
   key(z){const l=loose();if(!l.length)return false;sel=cap(sel,0,l.length-1);const open=l.slice().sort((p,q)=>p.b-q.b||p.a-q.a);s.pointer=true
    if(z==='ArrowLeft')sel=(sel+l.length-1)%l.length;else if(z==='ArrowRight')sel=(sel+1)%l.length;else if(z==='ArrowUp')gap2=(gap2+open.length-1)%open.length;else if(z==='ArrowDown')gap2=(gap2+1)%open.length;else if(/^r$/i.test(z))l[sel].turn=l[sel].turn?0:PI
    else if(z==='Enter'||z===' '){const q=l[sel];if(open[gap2%open.length]===q&&!q.turn){settle2(q);sel=gap2=0}else s.slip(300,60,q.turn?s.tr('Turn it with R','按 R 转正'):s.tr('Not there','不是这里'))}else return false;return true},
   wave(){deal()},
   step(dt){
    if(!dt)return
    for(const q of pieces){q.ang=mix(q.ang,q.turn,min(1,dt*14));if(!q.home&&q!==held&&s.wave===2&&!instant){q.x+=sin(s.age*1.2+q.sx)*17*dt;q.y+=cos(s.age*.9+q.sx)*13*dt}}
    for(const q of pop)q.t+=dt;pop=pop.filter(q=>q.t<.4)
    if(setDone>0&&(setDone-=dt)<=0)s.finishWave()
   },
   bot(dt){this.w=(this.w||1.2)-dt;if(this.w>0)return;const q=loose()[0];if(q){if(q.turn){q.turn=0;this.w=.5}else{settle2(q);this.w=1.35}}},
   paint(t){
    look.sky(t);look.garland(t,54,8)
    rect(0,64,600,296,'#2b153355');for(let j=0;j<7;j++){rect(0,76+j*42,600,40,j%2?'#b9744e':'#c88458');for(let n=0;n<4;n++)rect((n*171+j*67)%600,84+j*42+(n*9)%24,60,2.4,'#8f523c66')}
    rect(X0-15,Y0-13,W+30,H+28,base,14);rect(X0-11,Y0-9,W+22,H+20,'#e7b67c',11);rect(X0-3,Y0-3,W+6,H+6,base,5);rect(X0,Y0,W,H,'#6b3f58',2)
    c.save();c.globalAlpha=.17;pic?c.drawImage(pic,X0,Y0,W,H):0;c.restore()
    const one=(q,lift)=>{
     c.save();c.translate(q.x,q.y);const big=lift?1.07:1;c.scale(big,big);if(q.ang)c.rotate(q.ang)
     if(!q.home){c.save();c.translate(0,lift?9:4);shape(q);c.fillStyle='#1b0d2466';c.fill();c.restore()}
     c.save();shape(q);c.clip();const x=-(q.a+.5)*pw(),y=-(q.b+.5)*ph();if(pic)c.drawImage(pic,x,y,W,H);else{c.translate(x,y);picture()}c.restore()
     shape(q);c.lineWidth=q.home?1.6:3.4;c.strokeStyle=q.home?'#381b3966':q.turn?ruby:lift?sun:base;c.stroke();c.restore()
    }
    for(const q of pieces)if(q.home)one(q)
    if(s.pointer){const l=loose(),open=l.slice().sort((p,q)=>p.b-q.b||p.a-q.a)[gap2%max(1,l.length)];if(open){const [x,y]=seat(open);c.lineWidth=4;c.strokeStyle=sun;c.strokeRect(x-pw()/2,y-ph()/2,pw(),ph())}if(l[sel]){dot(l[sel].x,l[sel].y-ph()/2-9,6,sun)}}
    for(const q of pieces)if(!q.home&&q!==held)one(q)
    if(held)one(held,true)
    for(const q of pop){const u=q.t/.4;c.beginPath();c.arc(q.x,q.y,20+46*u,0,2*PI);c.lineWidth=6*(1-u)+1;c.strokeStyle='#ffe28a';c.stroke()}
    if(setDone){glow(300,172,170,'#ffe28a')}
    for(const d2 of [-1,1])pilot(300+d2*97,352,1.16,s.joy>.4?'cheer':'idle',-d2,d2>0)
    k.prop(300,330,40);rect(262,303,76,3,'#ffffff00')
   }
  }
  function api_turn(){s.note(cap(pieces.at(-1).x,60,540),pieces.at(-1).y-40,'↻')}
 }})

// ------------------------------------------------------------------ stack
// Drop each one on the last. Whatever hangs over the edge is lost.
arcadeBook.stack=k=>({id:'stack',waves:[18,19,20],goals:[300,750,1500],
 names:k.tr(['Steady base','Windy up here','Touch the sky'],['先打底','上面风大','直冲云霄']),
 tip:k.tr('Tap to drop '+k.name+' on the tower. Line it up. Perfect drops keep it wide!','点一下放下'+k.name+'，对齐叠上去。放得正就不会变窄！'),
 goal:k.tr('Tap or press Space to drop the moving piece. The part that misses falls off, so the tower gets narrower. A perfect drop scores more, and three in a row make it wider again.','点一下或按空格放下来回移动的一层。没对齐的部分会掉下去，塔会变窄。放得正分更高，连续三次正会变宽。'),
 make(s){
  const {base,milk,sun,pool}=playInk,look=dressing(k),set=[k.prop,...playPics(k)],H=25,hues=['#ff8d8d','#ffc066','#7fd6b8','#8bb8f2','#c9a0ea','#ff9fc0'];let tower=[{x:300,w:176,h:0}],move={x:80,d:1},chips=[],cam=0,perfect=0,wob=0
  const speed=()=>(172+9*min(20,tower.length)+24*s.wave)*min(1.35,s.speed)
  function drop(){
   const top=tower.at(-1),off=move.x-top.x,lap=top.w-abs(off)
   if(lap<9){s.slip(move.x,190,s.tr('Missed!','没放上！'));chips.push({x:move.x,y:tower.length,w:top.w,v:0,t:0,c:tower.length});perfect=0;move.x=move.d>0?40:560;if(tower.length>4)tower.splice(-2);const w=tower.at(-1);w.w=max(w.w,74);return}
   if(abs(off)<6){perfect++;const wide=perfect%3===0?min(176,top.w+26):top.w;tower.push({x:top.x,w:wide,h:tower.length});s.add(14+perfect*2,top.x,200,perfect%3===0?s.tr('Wider!','变宽了！'):s.tr('Perfect!','正中！'))}
   else{perfect=0;const x=top.x+off/2;tower.push({x,w:lap,h:tower.length});chips.push({x:off>0?x+lap/2+abs(off)/2:x-lap/2-abs(off)/2,y:tower.length-1,w:abs(off),v:0,t:0,c:tower.length-1});s.add(8,x,204);wob=.4*(off>0?1:-1)}
   move.d=s.rnd()>.5?1:-1;move.x=move.d>0?30:570
  }
  return {tap(){drop()},key(q){if(q!==' '&&q!=='Enter'&&q!=='ArrowDown')return false;drop();return true},wave(){},
   step(dt){if(!dt)return;move.x+=move.d*speed()*dt;if(move.x>566){move.x=566;move.d=-1}if(move.x<34){move.x=34;move.d=1}cam=mix(cam,max(0,(tower.length-5)*H),min(1,dt*5));wob*=1-dt*3;for(const p of chips){p.t+=dt;p.v+=600*dt}chips=chips.filter(p=>p.t<1.1)},
   bot(){if(abs(move.x-tower.at(-1).x)<3.4)drop()},
   paint(t){
    const sky2=cap(cam/520);rect(0,50,600,310,grad(50,360,'#1b1450'+round(sky2*200).toString(16).padStart(2,'0'),'#7a4a8a'+round(sky2*120).toString(16).padStart(2,'0')));if(sky2>.3)for(let j=0;j<26;j++)star((j*97)%600,56+(j*61)%240,2+j%3,'#fff2c0aa')
    look.sky(t);c.save();c.translate(0,cam);look.ground(t,318);look.crowd(t,300,s.joy,0,600,.95);look.front(t);for(let n=0;n<6;n++){const y=40-n*190;for(const x of [90,470])puffCloud(x+(n%2)*60+(instant?0:8*sin(t*.3+n)),y,1,'#fff5ea',.45)}c.restore()
    const Y=h=>318-H*(h+1)+cam,sway=q=>instant?0:wob*q.h*.7*sin(t*9)+(s.wave?sin(t*1.6)*q.h*.35*s.wave:0)
    const layer=(x,y,w,n)=>{
     // A row stands on a shelf painted for the memory, laid from short pieces.
     const piece=n&&w>=12?k.part('plank'):null,q=max(1,round(w/46));let made=!!piece;if(made)rect(x-w/2,y+H-10,w,6,base,3);for(let j=0;j<q&&made;j++)made=piece(x-w/2+w/q*(j+.5),y+H-7,w/q+2,13,false)
     if(!made){const col=n?hues[n%6]:'#a9694e';rect(x-w/2-2,y-2,w+4,H+3,base,6);rect(x-w/2+1,y+1,w-2,H-4,col,5);rect(x-w/2+3,y+2,w-6,4,'#ffffff66',2);rect(x-w/2+2,y+H-8,w-4,4,'#00000022',2)}
     const m=max(0,floor(w/34)),pic=n?set[(n-1)%set.length]:k.prop;for(let j=0;j<m;j++)pic(x+(j-(m-1)/2)*33,y+H/2-(made?3:1),made?24:22)}
    for(const q of tower){const y=Y(q.h);if(y>40&&y<380)layer(q.x+sway(q),y,q.w,q.h)}
    for(const q of chips){c.save();c.translate(q.x,Y(q.y)+q.v*q.t*.5);c.rotate(q.t*2);layer(0,-H/2,q.w,q.c);c.restore()}
    const top=tower.at(-1),y=Y(tower.length)-14;for(let j=0;j<7;j++)dot(top.x-top.w/2,y+j*4,1.6,milk),dot(top.x+top.w/2,y+j*4,1.6,milk);line(move.x,52,move.x,y,base,3);layer(move.x,y,top.w,tower.length);if(abs(move.x-top.x)<6)glow(move.x,y+10,60,sun)
    rect(14,316,78,34,base,11);rect(18,320,70,26,milk,8);fitInk('↑ '+(tower.length-1),53,334,58,18,base)
    pilot(172,326+cam,1.4,s.joy>.5?'cheer':'idle',1);pilot(432,326+cam,1.4,s.joy>.3?'cheer':'idle',-1,true)
   }}
 }})

// ------------------------------------------------------------------ merge
// Drop, bump, and watch two of a kind become something bigger.
arcadeBook.merge=k=>({id:'merge',waves:[22,22,24],goals:k.p.edition===2?[455,960,1600]:[1600,3200,5000],noRush:k.p.edition===2,hover:true,
 names:k.tr(['Drop and match','It’s getting full','Make the big one'],['两个变一个','快装满了','合成最大的']),
 tip:k.p.edition===2?k.tr('Tap a glowing match or its column to drop.','点发光的同类或它所在的一列。'):k.tr('Drop things in the box. Two of the same merge into a bigger one. Make '+k.name+'!','往盒子里放东西，两个一样的会合成更大的。最后合成'+k.name+'！'),
 goal:k.p.edition===2?k.tr('Land directly on a matching piece to score. If none is glowing, leave space for the next piece. Build up to '+k.name+' before the pile spills. Use the arrows and Space or tap a column.','瞄准发光的同类，直接落在上面才能得分。没有可配对的，就给下一块留出位置。用方向键和空格，或轻点一列。'):k.tr('Move to choose where to drop, then tap. Two matching things that touch turn into the next, bigger thing. The biggest is '+k.name+' and it is worth the most by far. If the pile crosses the line it spills and takes a fifth of your score with it. On a keyboard, use the arrows and Space.','移动选位置，点一下放下。两个一样的碰到一起会变成更大的，最大的是'+k.name+'，也最值钱。堆过线就会满出来，扣掉五分之一的分数。用键盘时，方向键移动，空格放下。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,look=dressing(k),L=178,R=422,F=346,TOP=124,own=k.bits.filter(b=>b.draw&&b.item!==k.item).map(b=>b.draw)
  const precise=k.p.edition===2
  const chain=[charmProp('candy','pink'),own[3]||charmProp('strawberry','red'),own[4]||charmProp('star','yellow'),own[0]||charmProp('flower','pink'),own[1]||charmProp('cup','blue'),own[2]||charmProp('gift','purple'),k.prop],rad=[13,18,24,31,39,48,58],tint=['#ffb9cf','#ff9a9a','#ffe08a','#ffc9dc','#a9d4f7','#d9bdf2','#ffe9ad']
  if(precise){
   // Show the two common pieces first. An absent object never becomes
   // a made-up ingredient. Small numbered chips fill gaps in the ladder.
   const pics=playPics(k)
   for(let j=0;j<6;j++)chain[j]=pics[j]||((x,y,w)=>fitInk(String(j+1),x,y+1,w,Math.min(28,w*.85),base))
  }
  let balls=[],x=300,cur=0,nxt=1,cool=0,over=0,big=0,chain2=0,lastMatch=null
  const pickNext=()=>floor(s.rnd()*(3.7+.6*s.wave))
  const visible=b=>b.n===cur&&!balls.some(o=>o!==b&&abs(o.x-b.x)<rad[o.n]*.8&&o.y<b.y-8)
  const margin=()=>12+min(3,s.assist)*3
  function drop(){
   if(cool>0)return
   const r=rad[cur],target=precise?balls.filter(visible).filter(b=>abs(x-b.x)<=margin()).sort((a,b)=>a.y-b.y)[0]:null
   const X=cap(target?target.x:x,L+r,R-r)+s.rnd()*.6
   balls.push({x:X,y:TOP-24,vx:0,vy:40,n:cur,t:0,target})
   cur=nxt;nxt=pickNext();cool=.62
  }
  return {tap(a,y){
    x=a
    // On a small screen a fingertip can land on the lit piece while
    // missing its narrow column. Snap only inside the nearer glow.
    if(precise&&Number.isFinite(y)){
     let best=min(20,rad[cur]+4)
     for(const b of balls)if(visible(b)){
      const d=Math.hypot(a-b.x,y-b.y)
      if(d<best){best=d;x=b.x}
     }
    }
    drop()
   },move(a){x=a},aim(a){x=a},key(q){if(q==='ArrowLeft')x-=18;else if(q==='ArrowRight')x+=18;else if(q===' '||q==='Enter'||q==='ArrowDown')drop();else return false;x=cap(x,L+14,R-14);return true},wave(){},
   step(dt){
    if(!dt)return
    if(chain2>0&&(chain2-=dt)<=0)s.combo=0
    cool=max(0,cool-dt);x=cap(x,L+rad[cur],R-rad[cur]);const h=dt/4
    for(let q=0;q<4;q++){
     for(const b of balls){b.t+=h;b.vy+=900*h;b.vx*=1-h*1.4;b.x+=b.vx*h;b.y+=b.vy*h;const r=rad[b.n];if(b.x<L+r){b.x=L+r;b.vx=abs(b.vx)*.3}if(b.x>R-r){b.x=R-r;b.vx=-abs(b.vx)*.3}if(b.y>F-r){b.y=F-r;b.vy*=-.18;b.vx*=.93}}
     for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){
      const a=balls[i],b=balls[j];if(a.gone||b.gone)continue
      const dx=b.x-a.x,dy=b.y-a.y,D=Math.hypot(dx,dy)||.01,min2=rad[a.n]+rad[b.n];if(D>=min2)continue
      if(a.n===b.n&&a.t>.08&&b.t>.08){
       a.gone=b.gone=true;const X=(a.x+b.x)/2,Y=(a.y+b.y)/2
       if(a.n<6){balls.push({x:X,y:Y,vx:0,vy:-70,n:a.n+1,t:0});big=max(big,a.n+1)}
       if(precise){
        // Gravity still clears the board, but a random chain reaction
        // cannot pay as much as a run of aimed, first-contact matches.
        const aimed=a.target===b||b.target===a
        if(aimed){
         const together=lastMatch!==null&&abs(X-lastMatch)<15
         chain2=2.4;lastMatch=X
         s.add(together?14:34+7*a.n,X,Y-rad[a.n],together?s.tr('Match','配对'):s.tr('Matched!','配对！'))
        }
        else if(a.n>=4&&s.hits>0)s.bonus(8,X,Y,s.tr('Chain','连锁'))
       }else if(a.n<6){chain2=1.15;s.add([2,4,8,20,60,400][a.n],X,Y-rad[a.n],a.n===5?k.name+'!':'')}
       else s.add(500,X,Y,s.tr('Double!','双份！'))
       continue
      }
      if(precise){a.target=null;b.target=null}
      const nx=dx/D,ny=dy/D,p=(min2-D)/2,ma=rad[a.n]**2,mb=rad[b.n]**2,T=ma+mb;a.x-=nx*p*2*mb/T;a.y-=ny*p*2*mb/T;b.x+=nx*p*2*ma/T;b.y+=ny*p*2*ma/T
      const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){const J=-v*1.12;a.vx-=nx*J*mb/T;a.vy-=ny*J*mb/T;b.vx+=nx*J*ma/T;b.vy+=ny*J*ma/T}
     }
     balls=balls.filter(b=>!b.gone)
    }
    if(balls.some(b=>b.t>1.2&&b.y-rad[b.n]<TOP))over+=dt;else over=max(0,over-dt*2)
    if(over>1.5){over=0;const gone=round(s.score*.2);s.score-=gone;s.lost+=gone;s.slip(300,150,s.tr('Spilled over!','满出来了！')+(gone?' −'+gone:''));balls.sort((a,b)=>a.y-b.y).splice(0,max(3,floor(balls.length*.4)))
     // A few large pieces can still block the entire drop after a spill.
     // Keep the penalty, but leave one diameter for the incoming piece.
     if(precise)balls=balls.filter(b=>b.y-rad[b.n]>=TOP+2*rad[cur])
    }
   },
   bot(dt){this.w=(this.w||.4)-dt;if(this.w>0||cool>0)return;const m=balls.filter(b=>b.n===cur&&!balls.some(o=>o!==b&&abs(o.x-b.x)<rad[o.n]*.8&&o.y<b.y-8)).sort((a,b)=>a.y-b.y)[0];x=m?m.x:cur<2?L+30+s.rnd()*80:R-40-s.rnd()*90;drop();this.w=.52},
   paint(t){
    look.sky(t);look.garland(t);look.ground(t,322);look.crowd(t,302,s.joy,0,600)
    for(const d of [-1,1]){pilot(300+d*196,334,1.75,s.joy>.4?'cheer':'idle',-d,d>0)}
    rect(L-17,TOP-6,R-L+34,F-TOP+20,base,16);rect(L-12,TOP-1,R-L+24,F-TOP+10,'#c98a5e',12);rect(L-4,TOP-6,R-L+8,F-TOP+8,base,6);rect(L,TOP-6,R-L,F-TOP+6,'#ffefd4',4);rect(L,F-5,R-L,5,'#e9c79c')
    for(let j=0;j<14;j++)rect(L+6+j*19,TOP+2,11,3,over>.3&&sin(t*16)>0?ruby:'#e2677399',1)
    if(precise&&s.live){
     for(const b of balls)if(visible(b)){
      const r=rad[b.n]+(instant?5:5+2*sin(5*t)),ready=abs(x-b.x)<=margin()
      dot(b.x,b.y,r+2,base);dot(b.x,b.y,r,ready?pool:sun)
      if(ready)line(b.x,TOP-8,b.x,b.y-r,pool,3)
     }
    }
    const blocked=precise&&cool>0&&balls.some(b=>Math.hypot(b.x-x,b.y-TOP+24)<rad[b.n]+rad[cur]+3)
    if(s.live&&!blocked){const r=rad[cur];line(x,TOP-10,x,F-8,'#b56a7755',2);dot(x,TOP-24,r+2,base);dot(x,TOP-24,r,tint[cur]);chain[cur](x,TOP-24,r*1.62)}
    for(const b of balls){const r=rad[b.n]*(instant?1:min(1,.55+b.t*4));dot(b.x,b.y,r+1.5,base);dot(b.x,b.y,r-1,tint[b.n]);dot(b.x-r*.35,b.y-r*.42,r*.2,'#ffffffaa');chain[b.n](b.x,b.y,r*1.62,b.x*.012)}
    if(precise){
     const next=blocked?cur:nxt
     rect(12,62,142,63,base,12);rect(16,66,134,55,milk,9)
     fitInk(s.tr('Next','下一个'),52,94,58,18,base)
     dot(115,94,23,base);dot(115,94,20,tint[next]);chain[next](115,94,31)
     // Light the picture from below as higher levels are reached.
     const fill=(big+1)/7,Y=185-94*fill
     rect(446,62,142,163,base,13);rect(450,66,134,155,milk,10)
     fitInk(s.tr('Goal','目标')+'  '+(big+1)+'/7',517,80,120,18,base)
     rect(456,92,122,94,base,9);rect(459,95,116,88,'#e9c8b5',6)
     c.save();c.beginPath();c.rect(459,Math.max(95,Y),116,183-Math.max(95,Y));c.clip()
     rect(459,95,116,88,'#ffdc85',6);c.restore()
     if(big===6)glow(517,139,52,sun)
     else{star(469,Y,5,milk);star(563,Y,5,milk)}
     k.prop(517,139,76)
     fitInk(k.name,517,198,117,17,base)
     for(let j=0;j<7;j++){const X=463+j*18;dot(X,215,6.7,base);dot(X,215,4.7,big>=j?tint[j]:'#8a5a76')}
     return
    }
    // The whole ladder, so the goal is always in sight.
    rect(12,62,142,56,base,12);rect(16,66,134,48,milk,9);fitInk(s.tr('Next','下一个'),50,80,60,15,base);chain[nxt](112,90,34)
    rect(446,62,142,56,base,12);rect(450,66,134,48,milk,9);fitInk(s.tr('Goal','目标'),486,80,60,15,base);if(big>5)glow(548,90,34,sun);k.prop(548,90,40)
    for(let j=0;j<7;j++){const X=462+j*18;dot(X,132,8,base);dot(X,132,6,big>=j?tint[j]:'#8a5a76')}
   }}
 }})

// ------------------------------------------------------------------ slice
// Swipe what flies up. Leave the cactus alone.
arcadeBook.slice=k=>({id:'slice',waves:[17,18,20],goals:[1600,3400,5400],
 names:k.tr(['Sharpen up','Two at a time','Frenzy'],['热热身','一刀两个','狂切模式']),
 tip:k.tr('Swipe through '+k.name+' as it flies. One swipe through several is worth more. Not the '+(k.cast?.bother?.name||'cactus')+'!','划开飞起来的'+k.name+'，一刀多个分更高。别碰'+(k.cast?.bother?.name||'仙人掌')+'！'),
 goal:k.tr('Drag quickly across the flying things to slice them. Slice several in one stroke for a bonus. '+(k.cast?.bother?'The '+k.cast.bother.name:'A cactus')+' costs your combo. On a keyboard, the arrows aim and Space slices.','快速划过飞起来的东西把它切开，一刀切多个有额外分。切到仙人掌连击会断。用键盘时，方向键瞄准，空格切。'),
 make(s){
  const {base,milk,sun,ruby}=playInk,look=dressing(k),bad=k.cast?.bother?.draw||charmProp('cactus','green'),treats=k.bits.filter(b=>b.draw&&b.item!==k.item),others=[charmProp('strawberry','red'),charmProp('ball','orange'),charmProp('leaf','green')]
  let air2=[],cuts=[],blade=[],stroke=0,next=.4,aimX=300,aimY=190,splats=[]
  function toss(kind,x){const v=505+s.rnd()*95;air2.push({x,y:372,vx:(300-x)*(.35+s.rnd()*.3)+(s.rnd()-.5)*60,vy:-v,kind,draw:kind==='main'?k.prop:kind==='bad'?bad:kind==='gold'?k.prop:treats.length?treats[floor(s.rnd()*treats.length)].draw:others[floor(s.rnd()*3)],turn:s.rnd()*6,spin:(s.rnd()-.5)*7})}
  function volley(){const n=1+floor(s.rnd()*(2+s.wave*1.3)),mid=150+s.rnd()*300;for(let j=0;j<n;j++)toss(s.rnd()<.62?'main':'other',mid+(j-(n-1)/2)*(60+s.rnd()*30));if(s.rnd()<.24+.17*s.wave)toss('bad',90+s.rnd()*420);if(s.rnd()<.09)toss('gold',mid);next=(1.12-.18*s.wave)/min(1.4,s.speed)}
  function through(a,b){
   const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);if(n<3)return
   for(const o of air2){if(o.cut)continue;const u=cap(((o.x-a[0])*dx+(o.y-a[1])*dy)/n/n);if(Math.hypot(a[0]+dx*u-o.x,a[1]+dy*u-o.y)>30)continue
    o.cut=true;if(o.kind==='bad'){s.slip(o.x,o.y,k.cast?.bother?s.tr('Oops!','哎呀！'):s.tr('Prickly!','扎手！'));s.score=max(0,s.score-20);continue}
    stroke++;const p=o.kind==='gold'?40:o.kind==='main'?12:8;s.add(p+(stroke>1?6*(stroke-1):0),o.x,o.y-22,stroke>1?stroke+' ×':o.kind==='gold'?s.tr('Golden','金色的'):'')
    cuts.push({...o,a:Math.atan2(dy,dx),t:0});splats.push({x:o.x,y:o.y,t:0,c:o.kind==='gold'?'#ffd84a':['#ff8a7a','#ffc36b','#9fe0c8'][floor(s.rnd()*3)]})}
  }
  return {tap(x,y){blade=[[x,y,0]];stroke=0},move(x,y){const l=blade.at(-1);if(l)through(l,[x,y]);blade.push([x,y,0]);if(blade.length>14)blade.shift()},up(){blade=[];stroke=0},cancel(){blade=[];stroke=0},
   key(q){if(q==='ArrowLeft')aimX-=42;else if(q==='ArrowRight')aimX+=42;else if(q==='ArrowUp')aimY-=34;else if(q==='ArrowDown')aimY+=34;else if(q===' '||q==='Enter'){stroke=0;blade=[[aimX-85,aimY+24,0],[aimX+85,aimY-24,0]];through([aimX-85,aimY+24],[aimX+85,aimY-24])}else return false;aimX=cap(aimX,60,540);aimY=cap(aimY,90,310);s.pointer=true;return true},
   wave(){next=.2},
   step(dt){if(!dt)return;if((next-=dt)<=0)volley();for(const o of air2){o.vy+=560*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.turn+=o.spin*dt;if(o.y>400&&o.vy>0){o.gone=true;if(!o.cut&&o.kind!=='bad'){s.combo=max(0,s.combo-2)}}}air2=air2.filter(o=>!o.gone&&!o.cut);for(const o of cuts)o.t+=dt;cuts=cuts.filter(o=>o.t<.9);for(const o of splats)o.t+=dt;splats=splats.filter(o=>o.t<1.4);for(const b of blade)b[2]+=dt;blade=blade.filter(b=>b[2]<.16||b===blade.at(-1)&&s.live)},
   bot(dt){this.w=(this.w||.5)-dt;if(this.w>0)return;const o=air2.filter(o=>o.kind!=='bad'&&o.vy>-190&&o.y<300&&!air2.some(z=>z.kind==='bad'&&Math.hypot(z.x-o.x,z.y-o.y)<75))[0];if(o){stroke=0;blade=[[o.x-46,o.y+18,0],[o.x+46,o.y-18,0]];through([o.x-46,o.y+18],[o.x+46,o.y-18]);this.w=.2}},
   paint(t){
    look.sky(t);look.garland(t);look.ground(t,300);look.crowd(t,280,s.joy,0,600)
    for(const p of splats){c.save();c.globalAlpha=.5*(1-p.t/1.4);dot(p.x,p.y,25,p.c);for(let j=0;j<6;j++)dot(p.x+34*cos(j*1.05),p.y+29*sin(j*1.05),6+j%3*2,p.c);c.restore()}
    rect(0,326,600,34,base);rect(0,330,600,30,'#b9744e');rect(0,330,600,4,'#ffd2a0');for(let j=0;j<9;j++)rect(j*70+6,340,52,3,'#8f523c77')
    pilot(66,340,1.6,s.joy>.4?'cheer':'idle',1);pilot(534,340,1.6,s.joy>.25?'cheer':'idle',-1,true)
    for(const o of air2){if(o.kind==='gold')glow(o.x,o.y,48,'#ffd23f');if(o.kind==='bad')dot(o.x,o.y,29,ruby+'55');o.draw(o.x,o.y,o.kind==='main'||o.kind==='gold'?58:48,o.turn)}
    for(const o of cuts)for(const d of [-1,1]){const u=o.t;c.save();c.globalAlpha=cap((.9-u)*3);c.translate(o.x+o.vx*u*.5-sin(o.a)*d*70*u,o.y+260*u*u-60*u+cos(o.a)*d*70*u);c.rotate(o.a);c.beginPath();c.rect(-60,d>0?0:-60,120,60);c.clip();o.draw(0,0,58,o.turn-o.a+d*u*2);c.restore()}
    if(blade.length>1){for(const [w,col] of [[15,'#ffffff55'],[8,'#ffffffcc'],[3.4,'#fff7c4']])for(let j=1;j<blade.length;j++)line(blade[j-1][0],blade[j-1][1],blade[j][0],blade[j][1],col,w*j/blade.length)}
    if(s.pointer){c.beginPath();c.arc(aimX,aimY,22,0,2*PI);c.lineWidth=4;c.strokeStyle=sun;c.stroke()}
   }}
 }})

// ------------------------------------------------------------------ climb
// Bounce from ledge to ledge. Some move, some crumble, springs send you up.
function climbLanding(previous,kind,aim,modern){
 const travel=kind==='move'?70:0
 // Leave enough room for a late launch from the slower side of a
 // moving platform. Model the whole sweep, not only the center.
 const lo=modern?max(66,previous[1]-255+travel):66
 const hi=modern?min(534,previous[0]+255-travel):534
 const center=cap(aim,lo,hi)
 if(kind!=='crumble')return {center,range:[max(50,center-travel),min(550,center+travel)]}
 const spare=modern?(hi-center>=center-lo?min(hi,center+146):max(lo,center-146)):
  center>300?center-190:center+190
 return {center,spare,range:[min(center,spare),max(center,spare)]}
}
arcadeBook.climb=k=>({id:'climb',waves:[18,19,20],goals:[750,1500,2400],hover:true,
 names:k.tr(['Up we go','Loose footing','Nearly there'],['出发，往上','有的会塌','快到顶了']),
 tip:k.tr('You bounce by yourself. Slide left and right to land on the ledges. Grab '+k.name+'!','会自己跳，左右滑动踩到平台上。顺路拿'+k.name+'！'),
 goal:k.tr('Slide left and right, or use the arrow keys, to steer in the air. Land on ledges to bounce higher. Pale ledges crumble. Springs throw you far. Falling only costs you a little height.','左右滑动或用方向键在空中移动，踩到平台会弹起。浅色的会塌，弹簧能飞很高。掉下去只会退一点。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,look=dressing(k);let x=300,y=0,vx=0,vy=525,goal=300,cam=0,led=[],items=[],top=0,peak=0,face=1,boost=0,puffs=[],last=300
  // What waits on the ledges is the memory's things, one after another, and
  // what is gathered climbs along behind in a line.
  const pics=playPics(k),set=[k.prop,...pics],tail=trailOf(set,{size:25,gap:.1,most:9})
  let next=0
  // A crumbling ledge may have vanished. Its side landing must lead
  // to a usable next jump, even when the next ledge moves away.
  const modern=k.p.edition===2
  let bounds=[300,300]
  function grow(){
   while(top<cam+520){
    top+=52+s.rnd()*(16+9*s.wave)
    const kind=s.rnd()<.1?'spring':s.rnd()<.12+.12*s.wave?'crumble':s.rnd()<.12+.16*s.wave?'move':'solid'
    const reach=190+25*s.wave,aim=last+(s.rnd()<.5?-1:1)*(70+s.rnd()*(reach-70))
    const {center:X,spare,range}=climbLanding(bounds,kind,aim,modern)
    last=X;bounds=range
    led.push({x:X,x0:X,y:top,w:kind==='move'?74:84-7*s.wave,kind,ph:s.rnd()*6})
    if(kind==='crumble')led.push({x:spare,x0:spare,y:top+9,w:76,kind:'solid',ph:0})
    if(s.rnd()<.6){
     const big=s.rnd()<.13
     items.push({x:X+(s.rnd()-.5)*40,y:top+44,big,pic:big||!pics.length?0:1+next++%pics.length})
    }
   }
  }
  led.push({x:300,x0:300,y:-6,w:560,kind:'solid',ph:0});grow()
  return {tap(a){goal=a},move(a){goal=a},aim(a){goal=a},key(q){if(q==='ArrowLeft')goal=cap(x-110,10,590);else if(q==='ArrowRight')goal=cap(x+110,10,590);else if(q==='ArrowUp'||q===' ')return true;else return false;return true},wave(){},
   step(dt){
    if(!dt)return
    const was=y;vx=mix(vx,cap((goal-x)*7,-390,390),min(1,dt*11));x=cap(x+vx*dt,16,584);if(abs(vx)>30)face=vx>0?1:-1;vy-=840*dt;y+=vy*dt;boost=max(0,boost-dt)
    for(const l of led)if(l.kind==='move')l.x=cap(l.x0+70*sin(s.age*1.4+l.ph),50,550)
    if(vy<0)for(const l of led)if(!l.gone&&was>=l.y&&y<=l.y&&abs(x-l.x)<l.w/2+11){y=l.y;vy=l.kind==='spring'?790:525;if(l.kind==='spring'){boost=.7;s.bonus(10,x,300-y+cam-20,s.tr('Boing!','弹飞！'))}if(l.kind==='crumble')l.gone=.01;for(let j=0;j<4;j++)puffs.push({x:x+(j-1.5)*9,y,t:0});break}
    for(const l of led)if(l.gone)l.gone+=dt
    if(y>peak+50){peak=y;s.score+=3}
    for(const o of items)if(!o.got&&abs(o.x-x)<30&&abs(o.y-y-26)<34){o.got=true;tail.add(o.pic);s.add(o.big?32:11,o.x,300-o.y+cam-14,o.big?s.tr('Golden','金色的'):'')}
    tail.follow(x,y,dt)
    cam=max(cam,mix(cam,y-120,min(1,dt*6)));grow()
    if(y<cam-88){s.slip(x,300,s.tr('Whoa!','哎呀！'));const l=led.filter(l=>!l.gone&&l.y>cam-10&&l.y<cam+90&&l.kind!=='crumble').sort((a,b)=>a.y-b.y)[0]||{x:300,y:cam};x=goal=l.x;y=l.y+4;vy=525}
    led=led.filter(l=>l.y>cam-130&&!(l.gone>.5));items=items.filter(o=>!o.got&&o.y>cam-130);for(const p of puffs)p.t+=dt;puffs=puffs.filter(p=>p.t<.35)
   },
   bot(){
    // Choose a ledge at the bounce and stay with it. Changing course in the air misses both.
    if(vy>470||!this.to||this.to.gone||this.to.y>y+170||this.to.y<y-150){const reach=vy>0?vy*vy/1680:0,apex=y+reach,ok=led.filter(l=>!l.gone&&l.y<apex-10&&l.y>y-140).map(l=>{const T=(vy+Math.sqrt(max(0,vy*vy+1680*(y-l.y))))/840;return {l,slack:300*T-abs(l.x-x)}}).filter(o=>o.slack>0),up=ok.filter(o=>o.l.y>y+20),o=(up.length?up:ok).sort((a,b)=>(b.l.y-a.l.y)*.6+(b.slack-a.slack)*.25+(b.l.kind==='spring'?40:0)-(a.l.kind==='spring'?40:0))[0];this.to=o?o.l:null}
    goal=this.to?this.to.x:x
    if(k.p.edition===2&&this.to?.kind==='move'){
     const flight=(vy+Math.sqrt(max(0,vy*vy+1680*(y-this.to.y))))/840
     goal=cap(this.to.x0+70*sin((s.age+min(.28,flight))*1.4+this.to.ph),50,550)
    }
   },
   paint(t){
    const Y=v=>300-v+cam,h=cap(cam/2600)
    rect(0,50,600,310,grad(50,360,'#241a5a'+round(h*170).toString(16).padStart(2,'0'),'#8a4a7a'+round(h*110).toString(16).padStart(2,'0')))
    for(let j=0;j<9;j++){const y2=((j*117+cam*.35)%470+470)%470-20;puffCloud((j*173)%600,y2,1,'#fff1e6',.4)}
    look.sky(t);if(cam<330){c.save();c.translate(0,cam);look.ground(t,306);look.crowd(t,300,s.joy,0,600);look.front(t);c.restore()}
    // Rock on both sides, passing by at its own speed.
    for(const d of [0,1])for(let j=0;j<9;j++){const y2=((j*48+cam*.8)%432+432)%432-30,w=17+((j*37+d*11)%22);rect(d?600-w:0,y2,w,50,base);rect(d?603-w:0,y2+2,w-3,46,['#7a5068','#8c5f73','#6b4560'][j%3]);if(j%3===0)setPieces.grass(d?590:10,y2+4,.7,j)}
    for(const l of led){const y2=Y(l.y);if(y2<40||y2>380)continue;const g2=l.gone?l.gone*300:0,w=l.w;c.save();c.globalAlpha=l.gone?cap(1-l.gone*2):1
     // A ledge is laid from short painted pieces. A loose one is pale and cracked, a moving one has a blue edge.
     const piece=k.part('plank'),q=max(1,round(w/44));let made=!!piece;if(made)rect(l.x-w/2+2,y2+4+g2,w-4,8,base,4);for(let j=0;j<q&&made;j++)made=piece(l.x-w/2+w/q*(j+.5),y2+8+g2,w/q+2,17,false)
     if(made){if(l.kind==='crumble')rect(l.x-w/2,y2+g2,w,16,'#fff3e6a6',5);if(l.kind==='move'){rect(l.x-w/2-2,y2+13+g2,w+4,5,base,3);rect(l.x-w/2,y2+14+g2,w,3,'#8bd0ff',2)}}
     else{rect(l.x-w/2-2,y2+g2,w+4,17,base,7);rect(l.x-w/2+1,y2+3+g2,w-2,10,l.kind==='crumble'?'#d9c2b4':l.kind==='move'?'#8bb8f2':'#b9744e',5);rect(l.x-w/2+2,y2+2+g2,w-4,5,l.kind==='crumble'?'#f3e4d6':l.kind==='move'?'#c5dcfb':'#7fc98a',4)}
     if(l.kind==='crumble')for(let j=0;j<3;j++)line(l.x-20+j*18,y2+4+g2,l.x-14+j*18,y2+12+g2,base,1.8);if(l.kind==='spring'){rect(l.x-13,y2-13,26,14,base,4);rect(l.x-10,y2-11,20,5,ruby,2);for(let j=0;j<2;j++)rect(l.x-8,y2-5+j*3,16,1.8,milk)}c.restore()}
    for(const o of items){const y2=Y(o.y);if(y2<50||y2>370)continue;glow(o.x,y2,o.big?36:22,'#ffe07a');set[o.pic](o.x,y2+(instant?0:2*sin(t*4+o.x)),o.big?42:32);if(o.big)star(o.x+16,y2-14,7,sun)}
    for(const p of puffs)dot(p.x,Y(p.y)-6*p.t*6,4*(1-p.t*2.6),'#fff3dcaa')
    tail.paint(t,(a,b)=>[a,Y(b)-14])
    const y2=Y(y);if(boost>0)for(let j=1;j<6;j++)star(x-j*2,y2+j*13,8-j,sun);pilot(x,y2,1.2,vy>120?'jump':vy<-200?'cheer':'idle',face);c.save();c.globalAlpha=.95;pilot(x-face*25,y2+9,.86,vy>120?'jump':'idle',face,true);c.restore();line(x-face*20,y2-16,x-face*4,y2-22,'#ffd99c',3)
    rect(500,318,86,32,base,10);rect(504,322,78,24,milk,8);fitInk('↑ '+round(peak/16)+' m',543,335,66,16,base)
   }}
 }})

// ----------------------------------------------------------------- rhythm
// Four lanes, falling notes, and a tune that fills in as you keep up.
arcadeBook.rhythm=k=>({id:'rhythm',waves:[17,18,20],goals:[1600,3600,6500],
 names:k.tr(['First verse','Chorus','Encore'],['第一段','副歌','返场']),
 tip:k.tr('Tap each lane as the note reaches the glowing line. Keep the song going!','音符落到发光的线上时，点那一道。别让歌断了！'),
 goal:k.tr('Tap a lane when its note crosses the line. Right on time counts as perfect. Two notes together need two taps. On a keyboard, use A S D F or 1 to 4.','音符到线上的时候点那一道，越准分越高。两个一起来就点两下。用键盘时，按 A S D F 或 1 到 4。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,look=dressing(k),X=j=>156+j*96,LINE=304,cols=['#ff7f8c','#ffc55c','#6fd6c6','#a9a0f5'],song=[60,62,64,67,69,67,64,62,60,64,67,72,71,67,64,65,69,72,69,65,67,71,74,71,67,64,62,60];let notes=[],beat2=0,n=0,last=1,press=[0,0,0,0],flash=[]
  // The notes are the memory's things, one after another, and each one played
  // on time goes to the pile over the player on that side.
  const pics=playPics(k),haul=haulOf(pics,[[50,256],[550,256]],{size:24,cols:2,most:8})
  let turn=0
  const gap3=()=>[.52,.42,.35][s.wave]/min(1.35,s.speed),fall=()=>[1.5,1.28,1.1][s.wave]
  function hit(j){
   press[j]=.16;const o=notes.filter(o=>o.j===j&&!o.done).sort((a,b)=>b.p-a.p)[0]
   if(!o||o.p<.76){if(o&&o.p>.6)s.note(X(j),250,s.tr('Early','早了'));else s.combo=max(0,s.combo-1);return}
   const e=abs(o.p-1)*fall();o.done=true;const best=e<.075;s.add(best?14:8,X(j),LINE-26,best?s.tr('Perfect','完美'):'');if(!o.big)haul.take(o.pic,X(j),LINE,j<2?0:1);flash.push({j,t:0,best})
  }
  return {tap(x){hit(cap(round((x-156)/96),0,3))},key(q){const j='asdf'.indexOf(q.toLowerCase()),z=j>=0?j:'1234'.indexOf(q);if(z<0||q==='')return false;hit(z);return true},wave(){beat2=.2},
   step(dt){
    if(!dt)return
    for(let j=0;j<4;j++)press[j]=max(0,press[j]-dt)
    haul.step(dt)
    if((beat2-=dt)<=0){n++;let j=floor(s.rnd()*4);if(j===last&&s.rnd()<.7)j=(j+1+floor(s.rnd()*3))%4;last=j;if(!(s.wave===0&&n%4===0)){notes.push({j,p:0,big:n%8===0,pic:turn++});if(s.wave&&n%(s.wave>1?4:7)===0)notes.push({j:(j+2)%4,p:0,pic:turn++})}beat2+=gap3()}
    for(const o of notes){o.p+=dt/fall();if(!o.done&&o.p>1.17){o.done=o.miss=true;s.slip(X(o.j),LINE-20,s.tr('Missed','漏了'))}}
    notes=notes.filter(o=>!o.done||o.miss&&o.p<1.3);for(const f of flash)f.t+=dt;flash=flash.filter(f=>f.t<.3)
   },
   bot(){for(const o of notes)if(!o.done&&o.p>.985&&o.p<1.1)hit(o.j)},
   paint(t){
    if(k.ensemble)k.ensemble.stage(t)
    else {look.garland(t);look.crowd(t,236,s.joy,0,600,.9)}
    for(const d of [-1,1]){const u=instant?0:.13*sin(t*1.4+d);poly('#ffe9a822',300+d*270,50,300+d*(120+u*500),360,300+d*(230+u*500),360)}
    rect(98,50,404,310,base,10);rect(102,50,396,310,'#33204dee',8)
    for(let j=0;j<4;j++){rect(X(j)-46,50,92,310,j%2?'#ffffff0b':'#ffffff14');if(press[j]>0)rect(X(j)-46,150,92,210,grad(150,360,cols[j]+'00',cols[j]+'88'));line(X(j)+48,50,X(j)+48,360,'#ffffff1c',2)}
    rect(102,LINE-3,396,7,'#fff3c4');glow(300,LINE,190,'#ffd06a');for(let j=0;j<4;j++){dot(X(j),LINE,30-(press[j]?3:0),base);dot(X(j),LINE,26-(press[j]?3:0),press[j]?cols[j]:'#4d3566');dot(X(j),LINE,20-(press[j]?3:0),'#2b1a42');fitInk('ASDF'[j],X(j),LINE+1,20,16,'#cdb8e4')}
    for(const o of notes){const y=mix(56,LINE,o.p);c.save();if(o.miss)c.globalAlpha=.35;dot(X(o.j),y,25,base);dot(X(o.j),y,22,cols[o.j]);dot(X(o.j),y,16.5,'#fff3dc');if(o.big){glow(X(o.j),y,36,sun);k.prop(X(o.j),y,31)}else if(pics.length)pics[o.pic%pics.length](X(o.j),y,32,0,t);else pixelCharm('♫',X(o.j),y,24,0);c.restore()}
    for(const f of flash){const u=f.t/.3;c.beginPath();c.arc(X(f.j),LINE,28+38*u,0,2*PI);c.lineWidth=6*(1-u)+1;c.strokeStyle=f.best?'#ffe28a':cols[f.j];c.stroke()}
    if(k.ensemble)k.ensemble.people(flash.length>0,flash.length?1:0)
    else{const hop=instant?0:abs(sin(t*6))*5*(s.joy>.1?1:.2);pilot(50,338-hop,1.7,s.joy>.25?'cheer':'idle',1);pilot(550,338-hop,1.7,s.joy>.25?'cheer':'idle',-1,true)}
    if(pics.length)haul.paint(t);else if(!k.playArt&&!k.ensemble){k.prop(50,250,38,instant?0:.12*sin(t*4));k.prop(550,250,38,instant?0:-.12*sin(t*4))}
   }}
 }})

// ------------------------------------------------------------------ match
// Pairs, face down. The board gets bigger and then it starts to shuffle.
arcadeBook.match=k=>({id:'match',waves:[22,30,34],goals:[200,450,750],
 names:k.tr(['Six cards','Twelve cards','They’re moving!'],['六张牌','十二张牌','牌在换位置！']),
 tip:k.p.edition===2?k.tr('Flip two cards. Match the picture and its frame.','翻开两张牌，配对相同的图案和边框。'):k.tr('Turn over two cards. Find the pairs from your story.','每次翻两张，把故事里的东西配成对。'),
 goal:k.tr('Tap two cards to turn them over. Matching pairs stay open. Remembering quickly builds a combo. In the last round two cards swap places now and then, so watch closely. On a keyboard, use the arrows and Enter.','点两张牌翻开，一样的就留下。记得快有连击。最后一轮牌会偷偷换位置，看仔细。用键盘时，方向键选，回车翻。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k);let cards=[],open=[],wait=0,ended=0,peek=0,cols=3,focus=0,swap=4,done=0
  function deal(){
   const n=[3,6,6][s.wave];cols=[3,4,4][s.wave];const own=[{d:k.prop,n:k.name},...k.bits.filter(b=>b.draw&&b.item!==k.item).map(b=>({d:b.draw,n:b.source}))]
   const faces=own.slice(0,n)
   if(k.p.edition===2){
    // Keep the subject in every missing pair and never give two identical
    // pictures different IDs, e.g. a flower beside a stock flower.
    while(faces.length<n)faces.push({medal:true,d:storyMark(k,(faces.length+k.arrangement+s.wave)%6,true).draw})
   }else{
    const pool2=[['heart','red'],['star','yellow'],['flower','pink'],['cup','blue'],['camera','purple'],['balloon','orange'],['leaf','green'],['moon','yellow']].map(([a,b])=>({d:charmProp(a,b)}))
    faces.push(...pool2.slice(s.wave,s.wave+n-faces.length))
   }
   let deck=[...faces,...faces].map((f,j)=>({f,id:j%n}));for(let j=deck.length-1;j>0;j--){const q=floor(s.rnd()*(j+1));[deck[j],deck[q]]=[deck[q],deck[j]]}
   cards=deck.map((o,j)=>({...o,slot:j,x:0,y:0,up:0,open:true,home:false}));for(const q of cards)[q.x,q.y]=place(q.slot);open=[];peek=s.wave?1.7:1.2;swap=4.4;done=0
  }
  const rows=()=>cards.length/cols,CW=()=>s.wave?96:104,CH=()=>s.wave?88:116
  const place=j=>[300+(j%cols-(cols-1)/2)*CW(),202+(floor(j/cols)-(rows()-1)/2)*CH()]
  function turn(q){
   if(!q||q.open||q.home||wait>0||peek>0||open.length>1)return
   q.open=true;open.push(q);if(open.length<2)return
   const [a,b]=open;if(a.id===b.id){a.home=b.home=true;done++;s.add((a.id===0?26:16)+(q.seen?0:8),b.x,b.y-30,a.id===0?k.name:'');open=[];if(cards.every(q=>q.home))ended=.7}else{const blame=a.seen||b.seen;wait=.62;if(blame)s.slip(b.x,b.y-30,s.tr('Not a pair','不是一对'));a.seen=b.seen=true}
  }
  return {tap(x,y){turn(cards.find(q=>abs(q.x-x)<CW()/2-3&&abs(q.y-y)<CH()/2-3))},key(q){const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[q];s.pointer=true;if(d)focus=(focus+d+cards.length)%cards.length;else if(q===' '||q==='Enter')turn(cards.find(o=>o.slot===focus));else return false;return true},wave(){deal()},
   step(dt){
    if(!dt)return
    if(peek>0&&(peek-=dt)<=0)for(const q of cards)q.open=false
    if(wait>0&&(wait-=dt)<=0){
     // The preview player tests this timer before taking its next turn.
     if(k.p.edition===2)wait=0
     for(const q of open)q.open=false;open=[]
    }
    if(ended>0&&(ended-=dt)<=0)s.finishWave()
    if(s.wave===2&&!open.length&&peek<=0&&(swap-=dt)<=0){const l=cards.filter(q=>!q.home&&!q.open);if(l.length>3){const a=l[floor(s.rnd()*l.length)],b=l.filter(q=>q!==a)[floor(s.rnd()*(l.length-1))];[a.slot,b.slot]=[b.slot,a.slot];s.note((a.x+b.x)/2,(a.y+b.y)/2,s.tr('Swap!','换！'),'#ffe28a')}swap=5}
    for(const q of cards){q.up=mix(q.up,q.open||q.home?1:0,min(1,dt*13));const [x,y]=place(q.slot);q.x=mix(q.x,x,min(1,dt*6));q.y=mix(q.y,y,min(1,dt*6))}
   },
   bot(dt){this.w=(this.w||1.5)-dt;if(this.w>0||wait||peek>0)return;const l=cards.filter(q=>!q.home&&!q.open);if(open.length)turn(l.find(q=>q.id===open[0].id));else turn(l[0]);this.w=.5},
   paint(t){
    look.sky(t);look.garland(t);look.ground(t,300);look.crowd(t,286,s.joy,0,600);pilot(48,342,1.55,s.joy>.4?'cheer':'idle',1);pilot(552,342,1.55,s.joy>.25?'cheer':'idle',-1,true)
    for(const q of cards){
     const w=CW()-12,h=CH()-10,f=abs(q.up*2-1),face=q.up>.5,lift=q.home&&!instant?2*sin(t*3+q.slot):0;c.save();c.translate(q.x,q.y+lift);c.scale(max(.05,f),1)
     rect(-w/2-3,-h/2+2,w+6,h+6,'#1b0d2455',12);rect(-w/2-2,-h/2-2,w+4,h+4,q.home?sun:s.pointer&&q.slot===focus?pool:base,12)
     if(face){rect(-w/2+2,-h/2+2,w-4,h-4,q.home?'#fff3c9':milk,9);q.f.d(0,q.f.n&&!s.wave?-8:0,min(w,h)*(q.f.medal ? .9 : .66));if(q.f.n&&!s.wave)fitInk(q.f.n,0,h/2-13,w-12,14,base)}
     else if(!k.part('card')?.(0,0,w-4,h-4,false)){
      if(k.p.edition===2){
       const [hi,mid,lo]=scenePigment[k.color]||scenePigment.blue
       rect(-w/2+2,-h/2+2,w-4,h-4,lo,9);rect(-w/2+6,-h/2+6,w-12,h-12,mid,7)
       rect(-w/2+9,-h/2+9,w-18,h-18,base,6);rect(-w/2+11,-h/2+11,w-22,h-22,lo,5)
       for(const i of [-1,1])for(const j of [-1,1])star(i*(w/2-17),j*(h/2-17),3,hi)
       for(const [r,col] of [[25,base],[21,mid],[15,hi]])poly(col,0,-r-3,r,0,0,r+3,-r,0)
       star(0,0,9,base);star(0,0,6,sun)
      }else{rect(-w/2+2,-h/2+2,w-4,h-4,'#a5405f',9);rect(-w/2+7,-h/2+7,w-14,h-14,'#c9556f',7);for(let a=0;a<3;a++)for(let b=0;b<3;b++)star((a-1)*w*.27,(b-1)*h*.27,4,'#ffd9a266');heart(0,1,9,milk)}
     }
     c.restore()
    }
   }}
 }})

// ------------------------------------------------------------------- fish
// Wait for the bite, then fight it. Too much pull and the line snaps.
arcadeBook.fish=k=>({id:'fish',waves:[21,22,23],goals:[180,380,600],
 names:k.tr(['Cast off','Deeper water','The big one'],['下竿','往深处去','大家伙来了']),
 tip:k.tr('Tap when the float dips. Then hold to reel in, and ease off before the line turns red.','浮标下沉时点一下。然后按住收线，线变红前松一松。'),
 goal:k.tr('When the float goes under, tap to hook it. Hold to reel in, let go to rest the line. If the line stays red it snaps. Bigger shadows are worth more. On a keyboard, tap Space.','浮标沉下去时点一下上钩。按住收线，松开让线歇一歇，线一直红会断。影子越大越值钱。用键盘时，点空格。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,look=dressing(k),own=k.bits.filter(b=>b.draw&&b.item!==k.item),shop=[['fish','blue',14],['fish','orange',18],['shell','pink',12],['shoes','brown',8],['fish','purple',26],['bottle','green',10]]
  let state='wait',t0=1.2,fx2=390,hold=false,tension=.3,dist=1,what=null,fight=0,red=0,catch2=[],shadows=[...Array(7)].map((_,j)=>({x:j*97,y:250+j*13%80,s:.6+j%3*.35,v:14+j*5})),burst=0,pulse=0
  // With things painted for the memory, those are what swims past under the
  // water and what is pulled out of it, and the catch piles up on the dock.
  const pics=k.playArt||(k.cast?.props?.length?playPics(k):[]),haul=haulOf(pics,[[36,236]],{size:26,cols:3,most:12})
  let turn=0
  function next(){state='wait';t0=.6+s.rnd()*1.3;tension=.3;dist=1;red=0;const r=s.rnd();what=r<.2+.1*s.wave?{draw:k.prop,v:45,big:1.3,name:k.name}:pics.length?(()=>{const n=turn++,q=shop[floor(s.rnd()*(s.wave?6:4))],v=r<.5?28:q[2];return {draw:pics[n%pics.length],pic:n,v,big:r<.5?1:v>20?1.25:.9,name:''}})():!k.playArt&&own.length&&r<.5?{draw:own[floor(s.rnd()*own.length)].draw,pic:-1,v:28,big:1,name:''}:(()=>{const q=shop[floor(s.rnd()*(s.wave?6:4))];return {draw:charmProp(k.playArt?'fish':q[0],q[1]),v:q[2],big:q[2]>20?1.25:.9,name:''}})();fx2=350+s.rnd()*150}
  next()
  function press(){if(state==='bite'){state='reel';s.note(fx2,196,s.tr('Hooked!','上钩了！'),sun);t0=0}else if(state==='wait'&&s.live){s.combo=max(0,s.combo-1);s.note(fx2,196,s.tr('Too soon','太早了'));t0=max(t0,.7)}}
  return {tap(){hold=true;press()},up(){hold=false},cancel(){hold=false},key(q){if(q!==' '&&q!=='Enter')return false;if(state==='reel')pulse=.3;else press();return true},wave(){next()},
   step(dt){
    if(!dt)return
    haul.step(dt);burst=max(0,burst-dt);pulse=max(0,pulse-dt);for(const q of shadows){q.x+=q.v*dt;if(q.x>660)q.x=-60}for(const q of catch2)q.t+=dt;catch2=catch2.filter(q=>q.t<1)
    t0-=dt
    if(state==='wait'&&t0<=0){state='bite';t0=.85-.1*s.wave}
    else if(state==='bite'&&t0<=0){s.slip(fx2,200,s.tr('It got away','跑掉了'));next()}
    else if(state==='reel'){
     fight+=dt*(1.7+.5*s.wave);const pull=(.5+.5*sin(fight*2.1))*(.5+.5*sin(fight*.83+1))*what.big,on=hold||pulse>0
     tension=cap(tension+(on?.62+pull*.85:-.95)*dt,0,1.05);dist-=on?(.56-.14*pull)/what.big*dt*min(1.4,s.speed):-.05*dt;dist=min(1.05,dist)
     if(tension>.82)red+=dt;else red=max(0,red-dt*1.6)
     if(red>.62){s.slip(fx2,190,s.tr('Snap!','断了！'));next()}
     else if(dist<=0){s.add(what.v+(red<.05?10:0),150,190,what.name||(red<.05?s.tr('Smooth!','漂亮！'):''));if(pics.length&&what.pic>=0)haul.take(what.pic,214,214,0);else catch2.push({draw:what.draw,t:0});burst=.5;next()}
    }
   },
   bot(){if(state==='bite')press();hold=state==='reel'&&tension<.7;if(state!=='reel')hold=false},
   paint(t){
    look.sky(t);look.garland(t);look.crowd(t,196,s.joy,250,600,.8)
    rect(0,206,600,154,grad(206,360,'#3f9cc0','#1c4a78'));rect(0,206,600,4,'#d6f7ff')
    for(let r=0;r<6;r++)for(let j=0;j<11;j++){const x=((j*64+r*31+t*(12+r*4))%700+700)%700-50;rect(x,214+r*24,24-r*2,2.6,'#bdeffa55',1)}
    for(const [j,q] of shadows.entries()){c.save();c.globalAlpha=.32;if(pics.length&&(!k.playArt||j<pics.length)){c.globalAlpha=.42;pics[j%pics.length](q.x,q.y+3*sin(t+q.x*.02),44*q.s,.15*sin(t*1.3+j),t);c.restore();continue}oval(q.x,q.y+3*sin(t+q.x*.02),25*q.s,10*q.s,'#0d2a4d');poly('#0d2a4d',q.x-22*q.s,q.y,q.x-38*q.s,q.y-9*q.s,q.x-38*q.s,q.y+9*q.s);c.restore()}
    for(let j=0;j<6;j++){const x=290+j*60,y=338+(j%2)*10;oval(x,y,23,8,'#1b4d4a');oval(x,y-2,20,6,'#4fae7c');if(j%2)dot(x+3,y-7,5,'#ffb3c8')}
    // The dock, a bucket that fills, and two of you.
    rect(0,232,196,15,base,3);rect(0,235,193,9,'#c98a5e',2);for(const x of [18,92,168]){rect(x,244,14,116,base);rect(x+3,246,8,114,'#8f5b46')}for(let j=0;j<6;j++)rect(j*33,235,2,9,'#8f523c')
    if(pics.length)haul.paint(t);else{const n=min(5,floor(s.hits/2));for(let j=0;j<n;j++)charmProp('fish',['blue','orange','purple'][j%3])(33+(j%3)*12-12,203-floor(j/3)*9,22)}
    if(!pics.length&&!k.part('basket')?.(33,219,56,34,false)){poly(base,10,204,56,204,51,234,15,234);poly('#d9704f',14,208,52,208,48,231,18,231);rect(8,202,50,6,base,2)}
    const pulling=state==='reel'&&(hold||pulse>0),lean=state==='reel'?.12+tension*.16:0;pilot(84,234,1.5,s.joy>.4?'cheer':'idle',1,true);pilot(140,234,1.62,pulling?'heave':s.joy>.4?'cheer':'idle',1)
    const X=state==='reel'?mix(206,fx2,cap(dist)):fx2,dip=state==='bite'?9:state==='reel'?6+4*sin(t*20):2*sin(t*3),tipX=206+lean*70,tipY=150+lean*130;line(152,206,tipX,tipY,base,7);line(152,206,tipX,tipY,'#e0a36c',3.4)
    const hot=tension>.82;c.beginPath();c.moveTo(tipX,tipY);c.quadraticCurveTo((tipX+X)/2,state==='reel'?mix(210,150,tension):226,X,212+dip);c.lineWidth=2.6;c.strokeStyle=hot&&sin(t*40)>0?ruby:milk;c.stroke()
    if(state==='reel'){c.save();c.globalAlpha=.8;what.draw(X,238+5*sin(t*9),34*what.big,.2*sin(t*11));c.restore();for(let j=0;j<6;j++)dot(X+(j-2.5)*11,210-abs(sin(t*10+j))*13,3,'#e8fbff')}
    else{const r=instant?.5:(t*.8)%1;c.beginPath();c.ellipse?.(X,215,10+22*r,3+6*r,0,0,2*PI);c.lineWidth=2;c.strokeStyle='#e8fbff'+(r<.5?'aa':'55');c.stroke();dot(X,209+dip,9,base);dot(X,209+dip,6.6,ruby);rect(X-6,204+dip,12,5,milk,2);if(state==='bite'){glow(X,195,36,sun);fitInk('!',X,180,30,34,sun)}}
    for(const q of catch2){const u=q.t;q.draw(mix(214,36,smooth(u)),mix(214,200,u)-90*sin(PI*cap(u)),48,u*7)}
    if(state==='reel'){rect(222,72,220,48,base,13);rect(226,76,212,40,'#fff3dc',10);fitInk(s.tr('Line','线'),250,97,38,16,base);rect(274,88,152,16,base,7);rect(277,91,146*cap(tension),10,hot?ruby:tension>.6?'#ffa64d':pool,5);rect(277+146*.82,86,3,20,ruby);if(hot)fitInk(s.tr('Let go!','松手！'),332,138,130,22,sin(t*20)>0?sun:milk)}
   }}
 }})

// ----------------------------------------------------------------- simmer
// One pot on the table and everything in it cooking at its own speed. The
// skill is keeping several going at once, and the greed is in the pot: the
// more there is cooking, the more each piece is worth and the easier it is
// to leave one in too long.
// A grill is cooked on the same way as a pot is cooked in: pieces go on,
// each at its own speed, and come off while the ring is in the gold.
const overCoals=k=>/\bgrill|barbecue|barbeque|\bbbq\b|skewers?|satay|kebab|yakitori|campfire|烧烤|燒烤|烤肉|烤串|篝火/iu.test(String(k.memory||'')+' '+k.name)&&!/hot ?pot|fondue|shabu|火锅|火鍋/iu.test(String(k.memory||''))
arcadeBook.simmer=k=>overCoals(k)?(spec=>({...spec,names:k.tr(['First plates','Hot coals','Last round'],['第一盘','炭火旺了','最后一轮']),
  tip:k.tr('Tap a plate to put a piece on the grill. Take it off while its ring is in the gold.','点盘子把食材放上烤架。圈转到金色时，点它拿下来。'),
  goal:k.zh?spec.goal.replaceAll('下锅','上烤架').replace('锅里同时煮得越多','烤架上同时烤得越多').replaceAll('捞起','拿下'):spec.goal.replace('drop a piece into the pot','put a piece on the grill').replace('lift it out','take it off').replace('The fuller the pot','The fuller the grill').replace('to lift the one','to take off the one')}))(simmerGame(k)):simmerGame(k)
const simmerGame=k=>({id:'simmer',waves:[20,21,22],goals:[900,2400,4800],
 names:k.tr(['First plates','Rolling boil','Last round'],['第一盘','汤滚了','最后一轮']),
 tip:k.tr('Tap a plate to drop a piece in. Lift it out while its ring is in the gold.','点盘子下锅。圈转到金色时，点它捞起来。'),
 goal:k.tr('Tap a plate to drop a piece into the pot. Each plate cooks at its own speed. More dots mean a longer wait. Tap a piece to lift it out while its ring is in the gold: too soon is raw, too late is overcooked. The fuller the pot, the more each piece scores. When the flame flares, everything cooks faster. On a keyboard, press 1, 2 or 3 to add and Space to lift the one that is ready.',
  '点盘子把食材下锅，盘子下面的圆点越多，等的时间越长。圈转到金色时点它捞起来：太早没熟，太晚就老了。锅里同时煮得越多，每块分数越高。火一旺，全都熟得更快。用键盘时，按 1、2、3 下锅，按空格捞起熟了的那块。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),said=String(k.memory||'')+' '+k.name
  const coals=overCoals(k)
  const sweet=/fondue|chocolate|巧克力/iu.test(said),split=!sweet&&/hot ?pot|shabu|malatang|steamboat|火锅|火鍋|涮|麻辣|打边炉|打邊爐/iu.test(said)
  const table='steak chicken shrimp dumpling fish egg bun sushi corn noodles skewer hotdog strawberry bread cookie donut tart croissant candy macaron cake waffle'.split(' ')
  const quick='steak chicken strawberry candy macaron'.split(' '),slow='corn noodles bread egg bun cake waffle croissant'.split(' ')
  const plain=(x,y,z)=>{dot(x,y,z*.42,base);dot(x,y,z*.36,sun)}
  // Three plates: quick, middling and slow. What the memory names goes first.
  const kinds=(sweet?[['strawberry','red'],['donut','pink'],['bread','brown']]:[['steak','red'],['shrimp','orange'],['corn','yellow']]).map(([item,col])=>({item,draw:charmProp(item,col)||plain}))
  const mine=[...(table.includes(k.item)?[{item:k.item,draw:k.prop}]:[]),...k.bits.filter(b=>b.draw&&table.includes(b.item)&&b.item!==k.item).map(b=>({item:b.item,draw:b.draw}))]
  for(const m of mine){let j=kinds.findIndex(q=>q.item===m.item);if(j<0){j=quick.includes(m.item)?0:slow.includes(m.item)?2:1;if(kinds[j].own)j=kinds.findIndex(q=>!q.own)}if(j>=0)kinds[j]={...m,own:true}}
  // Foods painted for this memory are what goes into the pot. The director
  // is asked for three of them for this game, so things painted for another
  // game stay out of it.
  // The link carries the chosen plan, not the draft's artist brief. Only
  // infer its game for automatic edition 2 plans. groundPlayArt has already
  // limited the props to distinct names in the original memory.
  const paintedFor=k.cast?.way||(k.p.edition===2&&!k.p.chosenPlay?k.p.play:'')
  // With one remembered food, vary portion size instead of filling the
  // other two plates with ingredients that were never on the table.
  const menu=k.p.edition===2?mine.filter((q,i)=>mine.findIndex(v=>v.item===q.item)===i).slice(0,3):[]
  if(menu.length){
   const remaining=menu.slice()
   for(let j=0;j<3;j++){
    const i=remaining.findIndex(q=>j===0?quick.includes(q.item):j===2?slow.includes(q.item):!quick.includes(q.item)&&!slow.includes(q.item))
    if(i>=0)kinds[j]={...remaining.splice(i,1)[0],own:true}
    else kinds[j]=null
   }
   for(let j=0;j<3;j++)if(!kinds[j])kinds[j]={...(remaining.shift()||menu[j%menu.length]),own:true}
  }else if(k.p.edition===2&&k.item==='memento'&&k.p.illustration?.icon?.source){
   for(let j=0;j<3;j++)kinds[j]={item:k.item,draw:k.prop,own:true}
  }else if(paintedFor==='simmer'&&k.cast?.props?.length>=3)k.cast.props.slice(0,3).forEach((part,j)=>{kinds[j]={item:'cast'+j,draw:part.draw,own:true}})
  // Seconds to the gold, seconds of gold, and what a piece is worth.
  const COOK=[[1.6,.95,14],[3.1,1.15,22],[4.9,1.4,32]],LATE=.9
  const SP=[[300,176],[212,184],[388,184],[254,217],[346,217]],PX=[178,300,422],PY=318
  let pot=SP.map(()=>null),want=0,wantT=0,flare={state:'idle',t:6},goldPile=-1,goldT=5,toss=[],smoke=[],cool=0,side=0,served=0
  const open=()=>3+min(2,s.wave)
  const span=o=>{const [a,w]=COOK[o.j];return [a,w*(1-.12*s.wave)*(o.gold?.6:1)]}
  const cooking=()=>pot.filter(Boolean).length
  function crave(){want=(want+1+floor(s.rnd()*2))%3;wantT=7+s.rnd()*3}
  function add(j){
   if(cool>0)return
   const i=pot.findIndex((o,n)=>!o&&n<open())
   if(i<0){s.note(300,128,coals?s.tr('The grill is full','烤架满了'):s.tr('The pot is full','锅满了'));return}
   pot[i]={j,p:0,gold:goldPile===j,age:0};cool=.16;if(goldPile===j){goldPile=-1;goldT=4+s.rnd()*3}
   api_plop(SP[i][0],SP[i][1])
  }
  function api_plop(x,y){smoke.push({x,y,t:0,splash:true})}
  function lift(i){
   const o=pot[i];if(!o)return
   const [a,w]=span(o),e=o.p-a,[x,y]=SP[i],others=cooking()-1
   pot[i]=null
   if(e<-.1){s.slip(x,98,s.tr('Still raw','还没熟'));return}
   if(e>w+.1){s.slip(x,98,s.tr('Overcooked','煮老了'));return}
   const best=e>w*.2&&e<w*.8,mult=1+.25*others
   s.add(COOK[o.j][2]*(best?1:.6)*mult*(o.gold?3:1),x,y-34,o.gold?s.tr('Golden!','金色！'):best?s.tr('Perfect','完美'):'')
   served++;side=1-side
   const treat=o.j===want
   toss.push({draw:kinds[o.j].draw,x,y,to:treat?1:side,t:0})
   if(treat){s.bonus(10+10*s.wave,506,150,s.tr('Yum!','好吃！'));crave()}
  }
  const ripest=()=>{let at=-1,most=-9;pot.forEach((o,i)=>{if(!o)return;const [a,w]=span(o),e=o.p-a,v=e>=-.1&&e<=w+.1?100+e:o.p-a-w>0?50:o.p/a;if(v>most){most=v;at=i}});return at}
  return {
   tap(x,y){
    const hit=pot.map((o,i)=>o?{i,d:Math.hypot(x-SP[i][0],y-SP[i][1])}:null).filter(Boolean).sort((a,b)=>a.d-b.d)[0]
    if(hit&&hit.d<37){lift(hit.i);return}
    const j=PX.findIndex(X=>Math.hypot(x-X,(y-PY)*.9)<48);if(j>=0)add(j)
   },
   key(q){if(/^[1-3]$/.test(q)){add(+q-1);return true}if(q===' '||q==='Enter'){const i=ripest();if(i>=0)lift(i);return true}return false},
   wave(){pot=SP.map(()=>null);toss=[];crave();flare={state:'idle',t:5+s.rnd()*2};goldPile=-1;goldT=3+s.rnd()*2},
   step(dt){
    if(!dt)return
    cool=max(0,cool-dt)
    for(const f of toss)f.t+=dt;toss=toss.filter(f=>f.t<.5)
    for(const f of smoke)f.t+=dt;smoke=smoke.filter(f=>f.t<(f.splash?.35:.9))
    if((wantT-=dt)<=0)crave()
    if(s.wave>0){
     flare.t-=dt
     if(flare.t<=0){
      if(flare.state==='idle'){flare={state:'warn',t:.9};s.note(300,128,s.tr('The flame is rising!','火要旺了！'),sun)}
      else if(flare.state==='warn')flare={state:'hot',t:2.4}
      else flare={state:'idle',t:6.5-s.wave+s.rnd()*3}
     }
    }
    if(s.wave>1&&(goldT-=dt)<=0){if(goldPile<0){goldPile=floor(s.rnd()*3);goldT=3.2}else{goldPile=-1;goldT=4+s.rnd()*3}}
    const rate=min(1.45,s.speed)*(flare.state==='hot'?1.9:1)
    pot.forEach((o,i)=>{
     if(!o)return
     o.p+=dt*rate;o.age+=dt
     const [a,w]=span(o)
     if(o.p>a+w+LATE){pot[i]=null;smoke.push({x:SP[i][0],y:SP[i][1],t:0});s.slip(SP[i][0],98,coals?s.tr('Burnt!','烤焦了！'):s.tr('Boiled away!','煮烂了！'))}
    })
   },
   bot(dt){
    this.w=(this.w||.3)-dt
    pot.forEach((o,i)=>{if(!o)return;const [a,w]=span(o);if(o.p-a>w*.3)lift(i)})
    if(this.w>0||cooking()>=open())return
    add(s.rnd()<.5?want:floor(s.rnd()*3));this.w=.42
   },
   finale:k.grillMemory?(instant?.6:1.65):0,
   paint(t,dt,end){
    if(end&&k.grillMemory)return k.grillMemory(t,true)
    const hot=flare.state==='hot',warn=flare.state==='warn',n=cooking()
    look.sky(t);look.garland(t);look.crowd(t,150,s.joy,0,600,.72)
    // The table, two people, and a bowl each.
    rect(0,228,600,132,base);rect(0,232,600,128,'#ffe7c4');for(let j=0;j<15;j++)rect(j*40,232,20,128,'#cf505544');for(let j=0;j<4;j++)rect(0,240+j*34,600,17,'#cf505538');rect(0,232,600,4,'#ffffffaa')
    pilot(58,238,1.7,s.joy>.5?'cheer':'idle',1);pilot(542,238,1.7,s.joy>.3?'cheer':'idle',-1,true)
    for(const d of [-1,1]){const x=300+d*212;oval(x,277,34,9,'#6c1e4044');if(k.part('bowl')?.(x,266,72,36,false))continue;poly(base,x-31,256,x+31,256,x+21,280,x-21,280);poly(d<0?'#8ee6d8':'#ffc3c0',x-27,259,x+27,259,x+19,277,x-19,277);oval(x,257,31,7,base);oval(x,256.5,27,5,milk)}
    // The burner. Its flame says what is coming.
    rect(226,268,148,16,base,6);rect(230,271,140,10,'#5a4263',4)
    for(let j=0;j<8;j++){const x=244+j*16,h=(hot?25:warn?(instant||sin(t*30)>0?19:9):8)+(instant?0:3*sin(t*11+j*1.9));poly(hot||warn?'#ff6a3c':'#ff9a4c',x-7,272,x+7,272,x,272-h);poly('#ffe08a',x-3.4,272,x+3.4,272,x,272-h*.55)}
    if(hot||warn)glow(300,262,150,'#ff8a3c')
    // The pot.
    const body=sweet?'#d9584a':coals?'#4a3a4e':'#9aa1b6',lip=sweet?'#f0a79a':coals?'#8d8496':'#d9dde9'
    poly(base,118,198,482,198,450,268,150,268);poly(body,124,200,476,200,446,264,154,264);poly('#ffffff33',132,204,178,204,196,260,160,260)
    for(const d of [-1,1]){rect(300+d*186-14,190,28,13,base,5);rect(300+d*186-10,193,20,7,lip,3)}
    oval(300,197,184,61,base);oval(300,196,178,56,lip);oval(300,198,165,50,base)
    c.save();c.beginPath();c.ellipse?.(300,199,160,46,0,0,2*PI);c.clip?.()
    if(split){rect(138,150,162,100,'#d8452f');rect(300,150,162,100,'#f4e2b6');for(let j=0;j<9;j++){const x=156+(j*37)%132,y=166+(j*23)%66;oval(x,y,5,2.4,'#8f2018');dot(x+9,y+7,1.8,'#ffd98a')}for(let j=0;j<6;j++)oval(318+(j*41)%128,168+(j*29)%62,4,2.6,'#8fbf6a')}
    else if(coals){
     // Coals under a grate, in place of broth.
     rect(138,150,324,100,'#2b1d2c')
     for(let j=0;j<22;j++){const x=150+(j*61)%300,y=160+(j*37)%80,lit=instant?.6:.5+.5*sin(t*(hot?7:3)+j*1.7);oval(x,y,9+j%3*2,5,'#5a2f33');oval(x,y,6+j%3,3,lit>.55||hot?'#ff8a3c':'#b8452f');if(lit>.8)dot(x,y,2,'#ffe08a')}
     for(let x=148;x<456;x+=18){line(x,150,x,250,base,4.6);line(x,150,x,250,'#a8a2b4',2)}
     line(140,199,460,199,base,4.6);line(140,199,460,199,'#a8a2b4',2)
    }
    else rect(138,150,324,100,sweet?'#7a4a32':'#eda94a')
    for(let j=0;j<(coals?0:hot?26:14);j++){const x=150+(j*83)%300,y=162+(j*47)%76,u=instant?.5:((t*(hot?2.6:1.1)+j*.37)%1);c.globalAlpha=1-u;dot(x,y-5*u,2+4*u,'#ffffffaa');c.globalAlpha=1}
    c.restore()
    if(split){line(300,154,300,246,base,9);line(300,155,300,245,lip,4)}
    for(let j=0;j<3&&!instant;j++){const x=236+j*64,u=(t*.5+j*.33)%1;c.save();c.globalAlpha=.3*(1-u);oval(x+8*sin(t*1.4+j*2),150-46*u,10+9*u,7+5*u,'#ffffff');c.restore()}
    // What is cooking, each with its own ring.
    pot.forEach((o,i)=>{
     if(!o)return
     const [a,w]=span(o),T=a+w+LATE,[x,Y]=SP[i],y=Y+(instant?0:1.6*sin(t*3+i*2)),e=o.p-a,on=e>=0&&e<=w,over=e>w,R=26,at=u=>-PI/2+2*PI*u
     if(on)glow(x,y,46,'#ffe28a')
     const arc=(from,to,col,wide)=>{c.beginPath();c.arc(x,y,R,at(from),at(to));c.lineWidth=wide;c.strokeStyle=col;c.stroke()}
     arc(0,1,base,11);arc(0,1,'#5a3350',7);arc(a/T,(a+w)/T,sun,7);arc((a+w)/T,1,ruby,7);arc(0,min(1,o.p/T),'#fff6dccc',2.4)
     const z=instant?1:min(1,.6+o.age*5);kinds[o.j].draw(x,y,37*z,instant?0:.14*sin(t*2.3+i),t)
     if(over){c.save();c.globalAlpha=.42*cap((e-w)/LATE*1.4+.3);dot(x,y,17,'#2b1533');c.restore()}
     if(o.gold)star(x+18,y-18,8,sun)
     const u=at(min(1,o.p/T)),hx=x+R*cos(u),hy=y+R*sin(u);dot(hx,hy,7.5,base);dot(hx,hy,5.4,on?pool:over?ruby:milk);dot(hx-1.6,hy-1.6,1.6,'#ffffff')
    })
    for(const f of smoke){const u=f.t/(f.splash?.35:.9);c.save();c.globalAlpha=1-u;if(f.splash)for(let j=0;j<6;j++)dot(f.x+(14+16*u)*cos(j*1.05),f.y-8*sin(PI*u)+(8+8*u)*sin(j*1.05)*.5,3.2*(1-u)+1,'#fffbe8');else for(let j=0;j<3;j++)dot(f.x+(j-1)*9,f.y-40*u-j*6,9+8*u,'#4a3550');c.restore()}
    // The fuller the pot, the more the next piece is worth.
    if(n>1){rect(264,236,72,22,base,9);rect(267,239,66,16,n>3?ruby:'#ef7d3f',7);fitInk((coals?s.tr('Grill ×','烤架 ×'):s.tr('Pot ×','满锅 ×'))+(1+.25*(n-1)),300,248,60,13,milk)}
    // Three plates, slower to the right, and a gold one now and then.
    PX.forEach((X,j)=>{
     if(goldPile===j){glow(X,PY-4,58,'#ffd23f');star(X-30,PY-22,7,sun)}
     else if(!j&&!served&&!n&&s.live&&(instant||sin(t*7)>-.2))glow(X,PY-2,54,'#fff3b0')
     oval(X,PY+15,45,11,'#6c1e4044');if(!k.part('plate')?.(X,PY+9,96,34,false)){oval(X,PY+10,43,13,base);oval(X,PY+9,39,10.5,milk);oval(X,PY+8,30,7,'#f1dfc6')}
     const d=kinds[j].draw
     if(k.p.edition===2&&kinds.every(q=>q.own)){
      if(j===0)d(X,PY-5,36,0,t)
      if(j>=1){d(X-13,PY-2,32,0,t);d(X+13,PY-2,32,0,t)}
      if(j===2)d(X,PY-13,32,0,t)
     }else{d(X-11,PY-1,27);d(X+11,PY,27);d(X,PY-9,33,0,t)}
     dot(X+34,PY-18,9.5,base);fitInk(j+1,X+34,PY-17,12,13,milk)
     for(let q=0;q<=j;q++){const x=X+(q-j/2)*14;dot(x,PY+31,4.6,base);dot(x,PY+31,3.1,sun)}
    })
    // Somebody across the table has their eye on one of them.
    rect(480,84,62,54,base,15);rect(484,88,54,46,milk,12);poly(base,512,134,528,134,530,150);poly(milk,515,132,525,132,528,144)
    kinds[want].draw(511,111+(instant?0:1.5*sin(t*4)),33,0,t)
    if(k.p.edition===2)for(let j=0;j<=want;j++)dot(511+(j-want/2)*10,130,3,base)
    for(const f of toss){const u=smooth(f.t/.5),bx=300+(f.to?212:-212);f.draw(mix(f.x,bx,u),mix(f.y,252,u)-64*sin(PI*u),34*(1-.25*u),u*5)}
    look.front(t,true)
   }
  }
 }})

// ------------------------------------------------------------------- maze
// Lost, and finding the way. A tap chooses a way and the two of them run to
// the next turning, so every choice is at a junction and none is wasted.
arcadeBook.maze=k=>({id:'maze',waves:[20,21,22],goals:[500,1300,2600],
 names:k.tr(['Which way?','Fog rolls in','The way out'],['往哪走？','起雾了','找到出口']),
 tip:k.tr('Tap or swipe the way to go. You run to the next turning. Find '+k.name+'!','点一下或滑动选方向，会一直跑到下个路口。找到'+k.name+'！'),
 goal:k.tr('Tap beside your character, swipe, or use the arrow keys to choose a way. You run until the next turning. Reach '+k.name+' to open a new maze: the quicker, the bigger the bonus. What waits down the side paths is worth a detour. Running into a wall costs your combo. From the second wave, fog hides what you have not walked past, and the arrow in the corner points to '+k.name+'.',
  '点角色旁边、滑动，或用方向键选方向，会一直跑到下个路口。找到'+k.name+'就换一座新迷宫，越快奖励越多。岔路上的东西值得绕一下。撞墙会断连击。第二关起有雾，没走过的地方看不见，角落的箭头指向'+k.name+'。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),D=[[1,0],[-1,0],[0,1],[0,-1]]
  let W=7,H=4,Z=62,X0=0,Y0=0,walls=[],cx=0,cy=0,px=0,py=0,dir=null,next=null,exit=[0,0],stars=[],seen=[],trail=[],t0=0,par=9,face=1,bump=0,down=null,found=0
  // What waits down the side paths is the memory's things, and what is found
  // follows the two of them through the maze.
  const pics=playPics(k),tail=trailOf(pics,{size:22,gap:.16,most:8})
  let turn=0
  const open=(x,y,j)=>!(walls[y*W+x]>>j&1),way=(dx,dy)=>abs(dx)>abs(dy)?(dx>0?0:1):(dy>0?2:3)
  function flood(x,y){const d=Array(W*H).fill(-1),q=[[x,y]];d[y*W+x]=0;for(let i=0;i<q.length;i++){const [a,b]=q[i];D.forEach(([dx,dy],j)=>{const u=a+dx,v=b+dy;if(open(a,b,j)&&d[v*W+u]<0){d[v*W+u]=d[b*W+a]+1;q.push([u,v])}})}return d}
  function reveal(){flood(cx,cy).forEach((v,i)=>{if(v>=0&&v<=2)seen[i]=true})}
  function build(){
   W=[7,9,11][s.wave];H=[4,5,6][s.wave];Z=[62,54,46][s.wave];X0=300-W*Z/2;Y0=204-H*Z/2
   walls=Array(W*H).fill(15);cx=0;cy=floor(H/2)
   const made=Array(W*H).fill(false),path=[[cx,cy]];made[cy*W]=true
   while(path.length){
    const [x,y]=path[path.length-1],to=D.map((d,j)=>[x+d[0],y+d[1],j]).filter(([a,b])=>a>=0&&b>=0&&a<W&&b<H&&!made[b*W+a])
    if(!to.length){path.pop();continue}
    const [a,b,j]=to[floor(s.rnd()*to.length)];walls[y*W+x]&=~(1<<j);walls[b*W+a]&=~(1<<(j^1));made[b*W+a]=true;path.push([a,b])
   }
   // A few more openings, so there is more than one way and a choice to make.
   for(let n=0;n<W;n++){const x=floor(s.rnd()*(W-1)),y=floor(s.rnd()*H);walls[y*W+x]&=~1;walls[y*W+x+1]&=~2}
   px=cx;py=cy;dir=next=null;trail=[]
   const d=flood(cx,cy);let far=0;d.forEach((v,i)=>{if(v>d[far])far=i});exit=[far%W,floor(far/W)]
   stars=[];for(let n=0;n<12&&stars.length<3+s.wave;n++){const x=floor(s.rnd()*W),y=floor(s.rnd()*H);if(d[y*W+x]>1&&(x!==exit[0]||y!==exit[1])&&!stars.some(o=>o.x===x&&o.y===y))stars.push({x,y,pic:turn++})}
   tail.reset();seen=Array(W*H).fill(false);t0=s.age;par=d[far]*.4+3.5;reveal()
  }
  function go(j){
   if(dir!==null){next=j;return}
   if(open(cx,cy,j)){dir=j;if(D[j][0])face=D[j][0]}
   else if(!bump){bump=.3;s.slip(X0+(cx+.5)*Z,Y0+(cy+.5)*Z-22,s.tr('No way through','此路不通'))}
  }
  function arrive(){
   const X=X0+(cx+.5)*Z,Y=Y0+(cy+.5)*Z,n=stars.findIndex(o=>o.x===cx&&o.y===cy)
   if(n>=0){tail.add(stars[n].pic);stars.splice(n,1);s.add(15,X,Y-20,'')}
   if(cx!==exit[0]||cy!==exit[1])return false
   const quick=par-(s.age-t0);s.add(45+15*s.wave,X,Y-20,s.tr('Found it!','找到了！'));if(quick>.5)s.bonus(quick*7,300,92,s.tr('Quick!','真快！'));found++;build();return true
  }
  build()
  return {
   tap(x,y){down={x,y,used:false}},
   move(x,y){if(down&&!down.used&&Math.hypot(x-down.x,y-down.y)>32){down.used=true;go(way(x-down.x,y-down.y))}},
   up(){if(down&&!down.used)go(way(down.x-(X0+(px+.5)*Z),down.y-(Y0+(py+.5)*Z)));down=null},cancel(){down=null},
   key(q){const j=['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].indexOf(q);if(j<0)return false;go(j);return true},
   wave(){build()},
   step(dt){
    if(!dt)return
    bump=max(0,bump-dt);tail.follow(px,py,dt)
    if(dir===null)return
    const v=7.5*min(1.35,s.speed)*dt,[dx,dy]=D[dir],tx=cx+dx,ty=cy+dy
    px+=dx*v;py+=dy*v
    if((px-tx)*dx<0||(py-ty)*dy<0)return
    trail.push([cx,cy]);if(trail.length>2)trail.shift()
    cx=tx;cy=ty;px=cx;py=cy;reveal();if(arrive())return
    const ways=D.map((d,j)=>j).filter(j=>open(cx,cy,j))
    if(next!==null&&open(cx,cy,next)&&next!==(dir^1)){dir=next;next=null}
    else if(ways.length===2&&!open(cx,cy,dir)){dir=ways.find(j=>j!==(dir^1));next=null}
    else if(ways.length>2||!open(cx,cy,dir)){dir=null;next=null}
    if(dir!==null&&D[dir][0])face=D[dir][0]
   },
   bot(){
    if(dir!==null)return
    const here=flood(cx,cy),near=stars.filter(o=>here[o.y*W+o.x]<=4).sort((a,b)=>here[a.y*W+a.x]-here[b.y*W+b.x])[0],to=near?[near.x,near.y]:exit,d=flood(to[0],to[1])
    const j=D.map((v,j)=>j).filter(j=>open(cx,cy,j)).sort((a,b)=>d[(cy+D[a][1])*W+cx+D[a][0]]-d[(cy+D[b][1])*W+cx+D[b][0]])[0]
    if(j!==undefined)go(j)
   },
   paint(t){
    const hedge='#4f9a63',dark=s.wave>0,X=x=>X0+x*Z,Y=y=>Y0+y*Z
    look.sky(t)
    if(k.p.edition===2){
     rect(X0-13,Y0-13,W*Z+26,H*Z+26,'#1e183b53',15)
     rect(X0-9,Y0-9,W*Z+18,H*Z+18,grad(Y0,Y0+H*Z,'#fff1c9c9','#ffeed1db'),12)
     c.save();c.strokeStyle=base;c.lineWidth=6;c.strokeRect(X0-4,Y0-4,W*Z+8,H*Z+8);c.restore()
    }else{rect(X0-13,Y0-13,W*Z+26,H*Z+26,base,15);rect(X0-9,Y0-9,W*Z+18,H*Z+18,hedge,12);rect(X0-2,Y0-2,W*Z+4,H*Z+4,'#f3e2c0',5)}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const lit=!dark||seen[y*W+x];if(!lit)rect(X(x),Y(y),Z+.6,Z+.6,'#3b2f5c');else if((x+y)%2)rect(X(x),Y(y),Z,Z,k.p.edition===2?'#eac67a55':'#ecd6ae')}
    for(const o of stars)if(!dark||seen[o.y*W+o.x]){glow(X(o.x+.5),Y(o.y+.5),Z*.42,'#ffe07a');if(pics.length)pics[o.pic%pics.length](X(o.x+.5),Y(o.y+.5)+(instant?0:1.5*sin(t*4+o.x)),Z*.6,0,t);else{const u=X(o.x+.5),v=Y(o.y+.5)+(instant?0:1.5*sin(t*4+o.x));if(k.p.edition===2)star(u,v,Z*.26,base);star(u,v,Z*.2,sun)}}
    if(!dark||seen[exit[1]*W+exit[0]]){const a=X(exit[0]+.5),b=Y(exit[1]+.5);glow(a,b,Z*.62,'#ffd23f');k.prop(a,b+(instant?0:2*sin(t*3)),Z*.74,0,t)}
    // A wall is laid from short pieces painted for the memory.
    const piece=k.part('plank'),wall=(x1,y1,x2,y2)=>{
     const len=Math.hypot(x2-x1,y2-y1)+8,n=max(1,round(len/32));let made=!!piece
     if(made)line(x1,y1,x2,y2,base,6)
     for(let j=0;j<n&&made;j++){const u=(j+.5)/n;c.save();c.translate(mix(x1,x2,u),mix(y1,y2,u));if(x1===x2)c.rotate(PI/2);made=piece(0,0,len/n+2,13,false);c.restore()}
     if(!made){line(x1,y1-(x1===x2?3:0),x2,y2+(x1===x2?3:0),base,9);line(x1,y1,x2,y2,hedge,5)}
    }
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
     const lit=!dark||seen[y*W+x]
     if(x<W-1&&!open(x,y,0)&&(lit||seen[y*W+x+1]))wall(X(x+1),Y(y),X(x+1),Y(y+1))
     if(y<H-1&&!open(x,y,2)&&(lit||seen[(y+1)*W+x]))wall(X(x),Y(y+1),X(x+1),Y(y+1))
    }
    if(piece){wall(X(0),Y(0)-4,X(W),Y(0)-4);wall(X(0),Y(H)+4,X(W),Y(H)+4);wall(X(0)-4,Y(0),X(0)-4,Y(H));wall(X(W)+4,Y(0),X(W)+4,Y(H))}
    tail.paint(t,(a,b)=>[X(a+.5),Y(b+.5)+Z*.12])
    const z=Z/74,tr0=trail[trail.length-1]||[cx-face,cy],fx=mix(X(tr0[0]+.5),X(px+.5),.45),fy=mix(Y(tr0[1]+.5),Y(py+.5),.45)
    c.save();c.globalAlpha=.92;pilot(fx,fy+Z*.34,z*.86,dir!==null?'run':'idle',face,true);c.restore()
    pilot(X(px+.5),Y(py+.5)+Z*.36,z,dir!==null?'run':s.joy>.6?'cheer':'idle',face)
    // Which way it lies, for when the fog hides it.
    const ang=Math.atan2(exit[1]-py,exit[0]-px),ax=40,ay=128
    dot(ax,ay,19,base);dot(ax,ay,16,milk);poly(ruby,ax+13*cos(ang),ay+13*sin(ang),ax+7*cos(ang+2.5),ay+7*sin(ang+2.5),ax+7*cos(ang-2.5),ay+7*sin(ang-2.5))
    const quick=par-(s.age-t0);if(quick>.5&&s.live){rect(16,70,74,26,base,10);rect(19,73,68,20,quick<2?ruby:pool,8);fitInk('+'+round(quick*7),53,84,60,14,milk)}
   }
  }
 }})

// ------------------------------------------------------------------ rally
// Back and forth, and every return is worth more than the last. The other
// one never misses, so the rally is yours to keep or to lose.
arcadeBook.rally=k=>({id:'rally',waves:[20,21,22],goals:[800,2000,4200],hover:true,
 names:k.tr(['Warm up','It curves','Two at once'],['热身','会拐弯','两个一起']),
 tip:k.tr('Slide up and down to get in front of it. Keep the rally going!','上下滑动挡在它前面，别让它过去！'),
 goal:k.tr('Slide up and down, or use the arrow keys, to stand where it is coming. Every return is worth more than the last, and a miss starts the count again. Meet it in the middle of your reach for a clean hit. Meet it near the edge to send it back at an angle, through what is out on the court if you can. From the second wave it curves, and in the third there are two.',
  '上下滑动或用方向键，站到它飞来的地方。每接住一次都比上一次更值钱，漏掉就从头数。用正中间接住最漂亮；用边上接，可以斜着打回去，最好穿过场上的东西。第二关开始会拐弯，第三关有两个。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),L=78,R=522,T=80,B=336,REACH=38
  const own='ball balloon snowball frisbee shuttlecock'.split(' ').includes(k.item)
  let py=208,goal=208,fy=208,balls=[],rally=0,marks=[],swing=0,fswing=0
  // What it is sent through is the memory's things, three on the court at a
  // time, and each one won goes to the pile in a corner.
  const pics=playPics(k),haul=haulOf(pics,[[32,356],[568,356]],{size:23,cols:3,most:9}),MARKS=pics.length?3:1
  let turn=0
  const pace=()=>min(560,250+15*min(rally,18))*min(1.3,s.speed)
  function serve(hold){balls.push({x:R-24,y:fy,vx:0,vy:0,spin:0,hold,rot:0,trail:[]})}
  function mark(){let x,y,n=0;do{x=(MARKS>1?170:250)+s.rnd()*(MARKS>1?260:150);y=T+34+s.rnd()*(B-T-68)}while(n++<12&&marks.some(m=>Math.hypot(m.x-x,m.y-y)<64));marks.push({x,y,t:0,pic:turn++})}
  // Where a ball will cross the player's line, walls and curve included.
  function meet(b){let x=b.x,y=b.y,vx=b.vx,vy=b.vy,sp=b.spin;for(let n=0;n<400&&x>L+24;n++){vy+=sp/90;x+=vx/90;y+=vy/90;if(y<T+12){y=T+12;vy=abs(vy);sp*=-.5}if(y>B-12){y=B-12;vy=-abs(vy);sp*=-.5}}return y}
  return {
   tap(x,y){goal=y},move(x,y){goal=y},aim(x,y){goal=y},
   key(q){if(q==='ArrowUp')goal=max(T+20,goal-52);else if(q==='ArrowDown')goal=min(B-20,goal+52);else return false;return true},
   wave(w){balls=[];marks=[];serve(.7);if(w>1)serve(2.6);for(let j=0;j<MARKS;j++)mark()},
   step(dt){
    if(!dt)return
    py=cap(mix(py,goal,min(1,dt*15)),T+24,B-24);swing=max(0,swing-dt);fswing=max(0,fswing-dt)
    for(const m of marks)m.t+=dt
    haul.step(dt)
    const coming=balls.filter(b=>b.vx>0).sort((a,b)=>b.x-a.x)[0];if(coming)fy=cap(mix(fy,coming.y,min(1,dt*12)),T+24,B-24)
    for(const b of balls.slice()){
     if(b.hold>0){b.hold-=dt;b.x=R-24;b.y=fy;if(b.hold<=0){b.vx=-pace();b.vy=(s.rnd()-.5)*200}continue}
     b.vy+=b.spin*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.rot+=dt*9;b.trail.push([b.x,b.y]);if(b.trail.length>6)b.trail.shift()
     if(b.y<T+12){b.y=T+12;b.vy=abs(b.vy);b.spin*=-.5}
     if(b.y>B-12){b.y=B-12;b.vy=-abs(b.vy);b.spin*=-.5}
     if(b.vx>0){
      for(const m of marks.slice())if(Math.hypot(b.x-m.x,b.y-m.y)<24){marks.splice(marks.indexOf(m),1);haul.take(m.pic,m.x,m.y);s.bonus(MARKS>1?10+5*s.wave:20+10*s.wave,m.x,m.y-16,MARKS>1?s.tr('Got it','拿到了'):s.tr('Through the star','穿过星星'));mark()}
      if(b.x>=R-24){const sp=pace();b.x=R-24;fy=b.y;b.vx=-sp;b.vy=(s.rnd()-.5)*sp*.85;b.spin=s.wave?(s.rnd()-.5)*(240+130*s.wave):0;fswing=.22}
     }else if(!b.gone&&b.x<=L+24){
      const off=b.y-py
      if(abs(off)<=REACH+8){
       rally++;const clean=abs(off)<13,sp=abs(b.vx)
       s.add((8+2*min(rally,15))*(clean?1.5:1),L+46,b.y-24,clean?s.tr('Clean!','漂亮！'):rally>2?s.tr('Rally ','连续 ')+rally:'')
       b.x=L+24;b.vx=sp;b.vy=cap(off*8+b.vy*.2,-sp,sp);b.spin=0;swing=.22
      }else b.gone=true
     }
     if(b.gone&&b.x<L-34){balls.splice(balls.indexOf(b),1);rally=0;s.slip(L+34,cap(b.y,T+24,B-24),s.tr('Past you!','没接到！'));serve(.9)}
    }
   },
   bot(){const b=balls.filter(b=>b.vx<0&&!b.gone).sort((a,z)=>(a.x-L)/-a.vx-(z.x-L)/-z.vx)[0];if(b)goal=meet(b)},
   paint(t){
    look.sky(t);look.crowd(t,T-6,s.joy,0,600,.7)
    // On a painted place the court is that place's own floor, marked out in chalk.
    if(k.staged)rect(L-18,T+4,R-L+36,B-T-8,'#2a173826',6)
    else if(k.p.edition===2){
     rect(L-52,T-8,R-L+104,B-T+16,'#153c3e77',14)
     rect(L-48,T-4,R-L+96,B-T+8,grad(T,B,'#2c80569e','#3b956ebb','#246949ca'),11)
     for(let j=0;j<7;j++)rect(L-18+j*((R-L+36)/7),T+4,(R-L+36)/14,B-T-8,'#ffffff10')
    }else{rect(L-52,T-8,R-L+104,B-T+16,base,14);rect(L-48,T-4,R-L+96,B-T+8,'#5fae6e',11);rect(L-18,T+4,R-L+36,B-T-8,'#6dbf7c',6)
     for(let j=0;j<7;j++)rect(L-18+j*((R-L+36)/7),T+4,(R-L+36)/14,B-T-8,'#ffffff10')}
    line(L-18,T+4,R+18,T+4,milk,3);line(L-18,B-4,R+18,B-4,milk,3);line(L-18,T+4,L-18,B-4,milk,3);line(R+18,T+4,R+18,B-4,milk,3)
    for(let y=T+8;y<B-8;y+=18)rect(298,y,4,10,milk,2)
    for(const m of marks){const u=min(1,m.t*3);glow(m.x,m.y,30*u,'#ffe07a');if(pics.length)pics[m.pic%pics.length](m.x,m.y+(instant?0:2*sin(t*4+m.x)),36*u,.1*sin(t*3+m.y),t);else star(m.x,m.y,(13+(instant?0:1.5*sin(t*5)))*u,sun)}
    haul.paint(t)
    // Your reach, and its middle.
    rect(L+18,py-REACH-8,10,2*REACH+16,base,5);rect(L+20,py-REACH-6,6,2*REACH+12,swing>0?sun:milk,3);rect(L+20,py-13,6,26,pool,3)
    pilot(L-4,py+30,1.08,swing>0||s.joy>.6?'cheer':'idle',1);pilot(R+6,fy+30,1.08,fswing>0?'cheer':'idle',-1,true)
    for(const b of balls){
     b.trail.forEach(([x,y],j)=>{c.save();c.globalAlpha=.08+j*.05;dot(x,y,4+j,'#ffffff');c.restore()})
     c.save();c.translate(b.x,b.y);c.rotate(instant?0:b.rot);const made=k.part('ball')?.(0,0,30,30,false);c.restore()
     if(made)continue
     if(own)k.prop(b.x,b.y,34,b.rot,t);else{dot(b.x,b.y,12,base);dot(b.x,b.y,9.6,'#f4ee6a');dot(b.x-3,b.y-3,3,'#ffffffcc')}
    }
    if(!own)k.prop(300,T-2,30,0,t)
    if(rally>1){rect(262,B-30,76,24,base,9);rect(265,B-27,70,18,rally>9?ruby:'#ef7d3f',7);fitInk(s.tr('Rally ','连续 ')+rally,300,B-18,62,13,milk)}
   }
  }
 }})

// ------------------------------------------------------------------ glide
// One button and the air. A tap lifts, letting go sinks, and the way through
// is never wide.
arcadeBook.glide=k=>({id:'glide',waves:[20,21,22],goals:[400,1000,2000],
 names:k.tr(['Lift off','The gaps move','Gusty'],['起飞','缺口会动','起风了']),
 tip:k.tr('Tap to rise. Stop tapping to sink. Fly through the gaps and grab '+k.name+'.','点一下往上，不点就下落。穿过缺口，拿到'+k.name+'。'),
 goal:k.tr('Tap, or press Space, to rise a little. Stop and you sink. Fly through each gap: the middle of it scores more. '+k.name+' floats between them. Touching a post or the ground costs your combo. From the second wave the gaps move, and in the third the wind pushes you about.',
  '点一下或按空格，就往上升一点，不点就下落。穿过每个缺口，从正中间穿过分更高。'+k.name+'飘在它们之间。碰到柱子或地面会断连击。第二关起缺口会动，第三关有风推你。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),PX=150,TOP=62,FLOOR=340
  let y=190,vy=0,gates=[],items=[],next=120,hurt=0,flap=0,gust=0,push=0,puffs=[]
  // The memory's things float between the posts, one after another, and what
  // is gathered streams out behind like the tail of a kite.
  const pics=playPics(k),set=[k.prop,...pics],tail=trailOf(set,{size:24,gap:.13,most:9,drift:[-165,0]})
  let turn=0
  const gap=()=>150-12*s.wave,BODY=-14,mid=g=>g.c+(s.wave?(16+13*s.wave)*sin(s.age*1.5+g.ph):0)
  function rise(){vy=-285;flap=.2;puffs.push({x:PX-6,y:y+16,t:0})}
  return {
   tap(){rise()},key(q){if(q===' '||q==='ArrowUp'||q==='Enter'){rise();return true}return false},
   wave(){gust=3+s.rnd()*2},
   step(dt){
    if(!dt)return
    const v=165*min(1.4,s.speed)
    hurt=max(0,hurt-dt);flap=max(0,flap-dt);push*=1-min(1,dt*2.5)
    if(s.wave>1&&(gust-=dt)<=0){gust=3+s.rnd()*2.5;push=(s.rnd()<.5?-1:1)*520;s.note(PX+60,push<0?TOP+40:FLOOR-40,push<0?s.tr('Updraft!','上升气流！'):s.tr('Downdraft!','下沉气流！'),milk)}
    vy+=(880+push)*dt;y+=vy*dt;tail.follow(PX-30,y-6,dt)
    if(y<TOP+48){y=TOP+48;vy=max(vy,30)}
    if(y>FLOOR-22){y=FLOOR-22;vy=-250;if(!hurt){hurt=.9;s.slip(PX,y-26,s.tr('Too low!','太低了！'))}}
    if((next-=v*dt)<=0){
     next=238-10*s.wave
     const g={x:650,c:TOP+gap()/2+34+s.rnd()*(FLOOR-TOP-gap()-68),ph:s.rnd()*6,done:false};gates.push(g)
     items.push({x:650+next/2,y:cap(g.c+(s.rnd()-.5)*150,TOP+34,FLOOR-34),got:false,pic:turn++%set.length})
    }
    for(const g of gates){
     g.x-=v*dt
     const m=mid(g)
     if(!g.done&&!hurt&&abs(g.x-PX)<34&&abs(y+BODY-m)>gap()/2-30){g.done=true;hurt=1;vy=y+BODY<m?150:-230;s.slip(PX,y-26,s.tr('Bump!','撞到了！'))}
     else if(!g.done&&g.x<PX-36){g.done=true;const clean=abs(y+BODY-m)<gap()*.18;s.add(clean?18:12,PX+34,y-26,clean?s.tr('Clean!','漂亮！'):'')}
    }
    for(const o of items){o.x-=v*dt;if(!o.got&&abs(o.x-PX)<28&&abs(o.y-y-BODY)<34){o.got=true;tail.add(o.pic);s.add(15,o.x,o.y-18,'')}}
    gates=gates.filter(g=>g.x>-40);items=items.filter(o=>!o.got&&o.x>-30)
    for(const p of puffs){p.t+=dt;p.x-=v*dt}puffs=puffs.filter(p=>p.t<.4)
   },
   bot(){const g=gates.filter(g=>g.x>PX-30).sort((a,b)=>a.x-b.x)[0],o=items.filter(o=>o.x>PX&&(!g||o.x<g.x-90)).sort((a,b)=>a.x-b.x)[0],to=(o?o.y:g?mid(g)+gap()*.08:200)-BODY;if(y>to&&vy>-70)rise()},
   paint(t){
    look.sky(t)
    for(let j=0;j<6;j++){const x=((j*137-s.age*22)%720+720)%720-60;puffCloud(x,92+(j*53)%150,.9+.3*(j%3),'#fff1e6',.45)}
    if(abs(push)>60&&!instant)for(let j=0;j<7;j++){const x=(j*97+t*90)%600,y2=TOP+20+(j*41)%240;line(x,y2,x+10,y2+(push>0?26:-26),'#ffffff66',2.5)}
    for(const g of gates){
     const m=mid(g),a=m-gap()/2,b=m+gap()/2
     for(const [y0,y1,up] of [[TOP-12,a,true],[b,FLOOR+4,false]]){
      // A post is built from short painted pieces, stacked from the gap outwards.
      const piece=k.part('post');let made=!!piece;if(made)rect(g.x-15,y0,30,y1-y0,base,6);for(let q=0;made&&q<8;q++){const yc=up?y1-22-44*q:y0+22+44*q;if(up?yc+22<TOP-12:yc-22>FLOOR+4)break;made=piece(g.x,yc,50,45,false)}
      if(made)continue
      rect(g.x-22,y0,44,y1-y0,base,8);rect(g.x-18,y0+3,36,y1-y0-6,milk,6)
      for(let q=0;q<(y1-y0)/22;q+=2){const a2=max(y0+3,up?y1-3-22*(q+1):y0+3+22*q),b2=min(y1-3,up?y1-3-22*q:y0+3+22*(q+1));if(b2>a2)rect(g.x-18,a2,36,b2-a2,ruby,0)}
      rect(g.x-28,up?y1-14:y0,56,14,base,6);rect(g.x-25,up?y1-11:y0+3,50,8,sun,4)
     }
    }
    if(k.staged)rect(0,FLOOR-4,600,28,grad(FLOOR-4,360,'#2a173800','#2a173866'));else{rect(0,FLOOR,600,24,base);rect(0,FLOOR+3,600,20,'#7fc98a');for(let j=0;j<16;j++){const x=((j*40-s.age*165)%640+640)%640-20;rect(x,FLOOR+3,20,20,'#6dbb7a')}}
    for(const o of items){glow(o.x,o.y,26,'#ffe07a');set[o.pic](o.x,o.y+(instant?0:2*sin(t*4+o.x*.05)),32,0,t)}
    for(const p of puffs)dot(p.x,p.y+p.t*30,6*(1-p.t*2.2)+1,'#ffffffaa')
    tail.paint(t)
    if(hurt&&!instant&&sin(t*40)>0)return
    const tilt=cap(vy/700,-.4,.5)
    line(PX,y-10,PX-2,y-26,base,2);oval(PX-2,y-38,13,15,base);oval(PX-2,y-38,10.8,12.8,ruby);oval(PX-5,y-43,3.4,4.4,'#ffffff88')
    line(PX-24,y,PX-26,y-14,base,2);oval(PX-26,y-24,10,12,base);oval(PX-26,y-24,8,10,pool)
    c.save();c.translate(PX,y);c.rotate(tilt*.5);pilot(-24,21,.56,'jump',1,true);pilot(0,20,.72,flap>0?'cheer':'jump',1);c.restore()
   }
  }
 }})

// ------------------------------------------------------------------- snap
// A camera and a short roll of film. Everything keeps moving, each of them
// has its moment, and there are fewer frames than moments.
arcadeBook.snap=k=>({id:'snap',waves:[20,21,22],goals:[500,1400,3000],hover:true,
 names:k.tr(['First roll','They won’t sit still','Last roll'],['第一卷','它们不肯停','最后一卷']),
 tip:k.tr('Move the frame over one of them and shoot when it sparkles. Film is short!','把取景框移到它上面，等它闪光再拍。胶卷不多！'),
 goal:k.tr('Slide to move the frame and let go to take the picture. With a mouse, move and click. Each of them sparkles for a moment now and then: a picture taken then, with it in the middle of the frame, scores most. '+k.name+' is worth double. An empty picture costs your combo, and each wave has only so many frames. On a keyboard, use the arrows and Space.',
  '滑动移动取景框，松手就拍；用鼠标就移动后点击。它们每隔一会儿会闪一下光：这时拍到，而且在取景框正中，分数最高。'+k.name+'算双倍。拍空会断连击，每一关的胶卷张数有限。用键盘时，方向键移动，空格拍照。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k)
  const cast=[['balloon','red'],['kite','blue'],['paperplane','white'],['cat','orange'],['dog','brown'],['frog','green']].filter(([a])=>a!==k.item).map(([a,b])=>charmProp(a,b)).filter(Boolean),extra=k.bits.filter(b=>b.draw&&b.item!==k.item).map(b=>b.draw)
  let fx=300,fy=200,gx=300,gy=200,film=10,cool=0,flash=0,subs=[],album=[],down=false
  const hold=()=>.95-.12*s.wave,WIND=.3
  // With things painted for the memory, nothing else comes in front of the camera, and no two are the same.
  const mine=k.playArt||(k.cast?.props?.length?playPics(k):null)
  function sub(star,replace){const all=mine||[...extra,...cast],free=mine?all.filter(d=>!subs.some(o=>o!==replace&&o.draw===d)):all,from=free.length?free:all;return {star,draw:star?k.prop:from[floor(s.rnd()*from.length)]||k.prop,cx:130+s.rnd()*340,cy:140+s.rnd()*110,ax:60+s.rnd()*100,ay:26+s.rnd()*50,wx:(.6+s.rnd()*.7)*(s.rnd()<.5?-1:1),wy:.8+s.rnd()*.9,ph:s.rnd()*6,u:s.rnd()*9,wait:1+s.rnd()*2.6,pose:0,x:300,y:200}}
  const posing=o=>o.pose>0&&o.pose<=hold()
  function shoot(){
   if(cool>0||film<=0)return
   film--;cool=.5;flash=.22
   const hit=subs.map(o=>({o,d:Math.hypot(o.x-fx,o.y-fy)})).filter(q=>q.d<52).sort((a,b)=>a.d-b.d)[0]
   if(!hit)s.slip(fx,fy-46,s.tr('Nobody in it','拍空了'))
   else{
    const o=hit.o,now=posing(o),mid=hit.d<18
    s.add((now?30:8)*(mid?1.5:1)*(o.star?2:1),fx,fy-46,now&&mid?s.tr('Perfect shot!','完美一张！'):now?s.tr('Got the moment','抓到了'):mid?'':s.tr('Blurry','糊了'))
    if(k.playArt)album=album.filter(photo=>photo.draw!==o.draw)
    album.push({draw:o.draw,t:0,x:o.x,y:o.y,good:now});if(album.length>6)album.shift()
    if(now)subs[subs.indexOf(o)]=sub(o.star,k.playArt?o:null)
   }
   if(film<=0&&s.left>1.4)s.left=1.4
  }
  return {
   tap(x,y){down=true;gx=fx=x;gy=fy=y},move(x,y){gx=x;gy=y},aim(x,y){gx=x;gy=y},up(){if(down){down=false;shoot()}},cancel(){down=false},
   key(q){const j=['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].indexOf(q);if(j>=0){gx=cap(gx+[40,-40,0,0][j],40,560);gy=cap(gy+[0,0,36,-36][j],90,310)}else if(q===' '||q==='Enter')shoot();else return false;return true},
   wave(w){film=10+w;subs=[];const n=3+(w?1:0)+(mine?1:0);for(let j=0;j<(k.playArt?min(n,mine.length+1):n);j++)subs.push(sub(!j));cool=.4},
   step(dt){
    if(!dt)return
    cool=max(0,cool-dt);flash=max(0,flash-dt);fx=mix(fx,cap(gx,30,570),min(1,dt*20));fy=mix(fy,cap(gy,80,320),min(1,dt*20))
    const sp=min(1.4,s.speed)*(1+.2*s.wave)
    for(const o of subs){
     if(o.pose>0){o.pose-=dt;if(o.pose<=0){o.pose=0;o.wait=1.6+s.rnd()*2.6}}
     else if((o.wait-=dt)<=0)o.pose=hold()+WIND
     o.u+=dt*sp*(o.pose>0?.3:1);o.x=cap(o.cx+o.ax*sin(o.u*o.wx+o.ph),46,554);o.y=cap(o.cy+o.ay*sin(o.u*o.wy+o.ph*1.7),96,300)
    }
    for(const a of album)a.t+=dt
   },
   bot(){
    const o=subs.slice().sort((a,b)=>(posing(b)?9:b.pose>0?5:-b.wait)+(b.star?.5:0)-((posing(a)?9:a.pose>0?5:-a.wait)+(a.star?.5:0)))[0];if(!o)return
    gx=o.x;gy=o.y
    const d=Math.hypot(o.x-fx,o.y-fy);if(d<13&&(posing(o)||s.left<film*.6+.6))shoot()
   },
   paint(t){
    look.sky(t);look.garland(t);look.ground(t,306);look.crowd(t,300,s.joy,0,600)
    pilot(44,340,1.02,s.joy>.5?'cheer':'idle',1);pilot(556,340,1.02,s.joy>.3?'cheer':'idle',-1,true)
    for(const o of subs){
     const now=posing(o),wind=o.pose>hold(),z=(o.star?48:40)*(now?1.22:wind?.86:1)
     if(now){glow(o.x,o.y,z*.95,'#ffe58a');for(let j=0;j<6;j++){const a=t*3+j*1.05;star(o.x+z*.78*cos(a),o.y+z*.6*sin(a),4.5,sun)}}
     o.draw(o.x,o.y+(instant?0:2*sin(t*5+o.ph)),z,instant?0:.12*sin(t*3+o.ph),t)
     if(o.star)star(o.x+z*.5,o.y-z*.5,6,sun)
    }
    // The frame.
    const lit=subs.some(o=>posing(o)&&Math.hypot(o.x-fx,o.y-fy)<18),col=lit?sun:milk,W=52,H=40,L=16
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const x=fx+a*W,y=fy+b*H;line(x,y,x-a*L,y,base,7);line(x,y,x,y-b*L,base,7);line(x,y,x-a*L,y,col,3.4);line(x,y,x,y-b*L,col,3.4)}
    line(fx-7,fy,fx+7,fy,base,5);line(fx,fy-7,fx,fy+7,base,5);line(fx-6,fy,fx+6,fy,col,2.2);line(fx,fy-6,fx,fy+6,col,2.2)
    if(flash>0){c.save();c.globalAlpha=flash*3.2;rect(fx-W,fy-H,2*W,2*H,'#ffffff',4);c.restore()}
    // What is left of the roll, and what is on it so far.
    rect(88,322,18+film*11,24,base,9);for(let j=0;j<film;j++)rect(98+j*11,328,7,12,j<3&&film<4?ruby:milk,2)
    album.forEach((a,j)=>{const u=smooth(min(1,a.t/.35)),x=mix(a.x,330+j*30,u),y=mix(a.y,334,u),z=mix(1.6,1,u);rect(x-12*z,y-13*z,24*z,27*z,base,3);rect(x-10*z,y-11*z,20*z,23*z,'#fffaf0',2);rect(x-8*z,y-9*z,16*z,15*z,a.good?'#ffe9a8':'#cfd8e6',1);a.draw(x,y-2*z,15*z)})
   }
  }
 }})

// ------------------------------------------------------------------ trace
// One line, drawn through each point in turn without leaving the path:
// a constellation, a signature, icing on a cake, a sparkler in the dark.
arcadeBook.trace=k=>({id:'trace',waves:[20,21,22],goals:[500,1300,2800],
 names:k.tr(['Join them up','Before it fades','One long line'],['连起来','趁它没暗','一笔画完']),
 tip:playPics(k).length?k.tr('Start on the glowing one and drag through each thing in turn. Stay on the dotted line.','从发光的那一个开始，按顺序一笔连过去，别离开虚线。'):k.tr('Start on the glowing star and drag through each one in turn. Stay on the dotted line.','从发光的星星开始，按顺序一笔连过去，别离开虚线。'),
 goal:k.tr('Press on the glowing star and drag along the dotted line through each star in turn, all the way to '+k.name+'. Drifting off the line breaks it: start again from the last star you reached. A finished line scores a bonus, and a quick one scores more. From the second wave the line fades if you take too long. On a keyboard, steer with the arrows.',
  '按住发光的星星，沿虚线依次划过每颗星星，一直连到'+k.name+'。偏离虚线线就断了，要从上一颗连到的星星重新开始。连完有奖励，连得快奖励更多。第二关起太慢线会暗掉。用键盘时，用方向键来画。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k)
  let pts=[[200,200],[300,160],[400,200]],at=0,pen=null,drawing=false,t0=0,limit=0,done=[]
  // The line runs from one of the memory's things to the next, and a
  // finished line sends them all to the piles beside the two players.
  const pics=playPics(k),haul=haulOf(pics,[[86,354],[514,354]],{size:24,cols:4,most:12})
  let kinds=[],turn=0
  const wide=()=>30-5*s.wave
  // A line that crosses itself cannot be read at a glance.
  const side=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]),cross=(p,q,r,z)=>side(p,q,r)*side(p,q,z)<0&&side(r,z,p)*side(r,z,q)<0
  function figure(){
   const n=5+2*s.wave+floor(s.rnd()*2)
   for(let tries=0;tries<40;tries++){
    const a=[[150+s.rnd()*300,130+s.rnd()*150]];let dir=s.rnd()*6.28
    while(a.length<n){
     let ok=false
     for(let q=0;q<16&&!ok;q++){const d=dir+(s.rnd()<.5?-1:1)*(.7+s.rnd()*1.3),len=72+s.rnd()*58,[u,v]=a[a.length-1],x=u+cos(d)*len,y=v+sin(d)*len;if(x<70||x>530||y<98||y>314||a.some(([e,f])=>Math.hypot(e-x,f-y)<48)||a.some((p,i)=>i&&i<a.length-1&&cross(a[i-1],p,[u,v],[x,y])))continue;a.push([x,y]);dir=d;ok=true}
     if(!ok)break
    }
    if(a.length>=min(n,4)){pts=a;if(a.length===n)break}
   }
   kinds=pts.map(()=>turn++)
   at=0;pen=null;drawing=false;t0=s.age;limit=s.wave?pts.length*(1.3-.2*s.wave)+2.5:0
  }
  function follow(x,y){
   if(!drawing||at>=pts.length-1)return
   pen=[x,y]
   const [ax,ay]=pts[at],[bx,by]=pts[at+1],dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy,u=((x-ax)*dx+(y-ay)*dy)/L2,v=cap(u),off=Math.hypot(x-ax-dx*v,y-ay-dy*v),near=Math.hypot(x-bx,y-by)
   if(near<22||u>=1&&near<wide()+12){
    at++;s.add(6,bx,by-18,'')
    if(at===pts.length-1){const quick=limit?max(0,limit-(s.age-t0)):0;s.bonus(25+10*s.wave+quick*6,bx,by-40,s.tr('Drawn!','画好了！'));done.push({pts,t:0});pts.slice(0,-1).forEach(([x,y],j)=>haul.take(kinds[j],x,y));figure()}
    return
   }
   if(off>wide()||u<-.25&&Math.hypot(x-ax,y-ay)>wide()){drawing=false;pen=null;s.slip(x,y-18,s.tr('Off the line','画歪了'))}
  }
  figure()
  return {
   tap(x,y){if(Math.hypot(x-pts[at][0],y-pts[at][1])<40){drawing=true;pen=[x,y]}else s.slip(x,y-16,s.tr('Start on the glowing one','从发光的那颗开始'))},
   move(x,y){follow(x,y)},up(){drawing=false;pen=null},cancel(){drawing=false;pen=null},
   key(q){const j=['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].indexOf(q);if(j<0)return false;if(!drawing||!pen){drawing=true;pen=[...pts[at]]}follow(pen[0]+[16,-16,0,0][j],pen[1]+[0,0,16,-16][j]);return true},
   wave(){done=[];figure()},
   step(dt){
    if(!dt)return
    for(const d of done)d.t+=dt;done=done.filter(d=>d.t<.7);haul.step(dt)
    if(limit&&s.age-t0>limit){s.slip(300,110,s.tr('It faded!','暗掉了！'));figure()}
   },
   bot(dt){
    if(at>=pts.length-1)return
    if(!drawing||!pen){drawing=true;pen=[...pts[at]]}
    const [bx,by]=pts[at+1],d=Math.hypot(bx-pen[0],by-pen[1]),step=min(d,(260+40*s.wave)*dt)
    follow(pen[0]+(bx-pen[0])/max(1,d)*step,pen[1]+(by-pen[1])/max(1,d)*step)
   },
   paint(t){
    look.sky(t)
    c.save();c.globalAlpha=pics.length?.5:.62;rect(0,50,600,310,'#1b1440');c.restore()
    for(let j=0;j<34;j++){const x=(j*97)%600,y=60+(j*53)%280;dot(x,y,1+(j%3)*.5,(j+floor(t*2))%7?'#ffffff66':'#ffffffcc')}
    for(const d of done){c.save();c.globalAlpha=1-d.t/.7;for(let j=1;j<d.pts.length;j++)line(d.pts[j-1][0],d.pts[j-1][1],d.pts[j][0],d.pts[j][1],sun,6);c.restore()}
    const fade=limit?cap(1-(s.age-t0)/limit):1
    // The path still to draw, as a dotted line that dims as time runs out.
    c.save();c.globalAlpha=.35+.65*fade
    for(let j=max(1,at+1);j<pts.length;j++){const [ax,ay]=pts[j-1],[bx,by]=pts[j],n=max(2,round(Math.hypot(bx-ax,by-ay)/13));for(let q=1;q<n;q++)dot(mix(ax,bx,q/n),mix(ay,by,q/n),j===at+1?2.8:2,j===at+1?'#fff3c4':'#ffffff99')}
    c.restore()
    for(let j=1;j<=at;j++){line(pts[j-1][0],pts[j-1][1],pts[j][0],pts[j][1],base,9);line(pts[j-1][0],pts[j-1][1],pts[j][0],pts[j][1],sun,5)}
    if(pen&&drawing){line(pts[at][0],pts[at][1],pen[0],pen[1],base,8);line(pts[at][0],pts[at][1],pen[0],pen[1],pool,4.5);dot(pen[0],pen[1],7,base);dot(pen[0],pen[1],5,milk)}
    pts.forEach(([x,y],j)=>{
     if(j===pts.length-1){glow(x,y,30,'#ffe07a');k.prop(x,y+(instant?0:1.5*sin(t*3)),34,0,t);return}
     if(pics.length){const pic=pics[kinds[j]%pics.length];if(j===at){glow(x,y,30+(instant?0:4*sin(t*6)),'#ffe58a');pic(x,y,33+(instant?0:2*sin(t*6)),0,t);star(x+15,y-15,6,sun)}else{if(j<at)glow(x,y,20,'#ffe07a');c.save();if(j>at)c.globalAlpha*=.82;pic(x,y,j<at?29:26,0,t);c.restore()}return}
     if(j===at){glow(x,y,26+(instant?0:4*sin(t*6)),'#ffe58a');star(x,y,13+(instant?0:1.5*sin(t*6)),sun)}
     else star(x,y,j<at?9:8,j<at?sun:milk)
    })
    if(limit){rect(240,330,120,12,base,6);rect(243,333,114*fade,6,fade<.3?ruby:pool,3)}
    haul.paint(t)
    pilot(34,346,.95,s.joy>.5?'cheer':'idle',1);pilot(566,346,.95,s.joy>.3?'cheer':'idle',-1,true)
   }
  }
 }})

// ------------------------------------------------------------------ dance
// Arrows on the beat, and the two of them dance what you swipe.
arcadeBook.dance=k=>({id:'dance',waves:[20,21,22],goals:[450,1200,2600],
 names:k.tr(['Find the beat','Quicker feet','The big finish'],['找到节拍','脚步加快','最后一段']),
 tip:k.tr('Swipe the way each arrow points as it reaches the ring. A hand means hold still!','箭头到圈里时，朝它指的方向滑。出现手掌就别动！'),
 goal:k.tr('Swipe up, down, left or right, or press that arrow key, as each arrow reaches the ring. The nearer the middle of the ring, the more it scores. A hand means hold still and let it pass. A swipe the wrong way, or with nothing in the ring, costs your combo. Each wave is quicker.',
  '箭头到圈里时，朝上、下、左或右滑，或按对应的方向键。越靠近圈的正中，分数越高。出现手掌就别动，让它过去。滑错方向，或者圈里没有箭头时乱滑，会断连击。每一关都更快。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),RX=150,RY=124,SPEED=260,D=[[1,0],[-1,0],[0,1],[0,-1]],hue=[ruby,pool,'#62c48a',sun]
  let notes=[],next=1,down=null,moves=0,face=1,hit=0,miss=0
  // Each arrow brings one of the memory's things along the track. A move
  // danced right wins it, and it lands on the floor round the two of them.
  const pics=playPics(k),set=[k.prop,...pics],haul=haulOf(pics.length?set:[],[[136,344],[464,344]],{size:27,cols:4,most:16})
  let turn=0
  const gapT=()=>[.76,.62,.52][s.wave]/min(1.2,s.speed),way=(dx,dy)=>abs(dx)>abs(dy)?(dx>0?0:1):(dy>0?2:3)
  function judge(d){
   const n=notes.filter(n=>!n.done&&abs(n.t-s.age)<.24).sort((a,b)=>abs(a.t-s.age)-abs(b.t-s.age))[0]
   if(!n){miss=.25;s.slip(RX,RY-38,s.tr('Nothing there yet','还没到呢'));return}
   n.done=true
   if(n.d===4){miss=.25;s.slip(RX,RY-38,s.tr('Hold still!','别动！'));return}
   if(n.d!==d){miss=.25;s.slip(RX,RY-38,s.tr('Other way','方向反了'));return}
   const e=abs(n.t-s.age);hit=.2;moves++;if(d<2)face=d?-1:1
   s.add(e<.08?12:8,RX,RY-38,e<.08?s.tr('Perfect','完美'):'');haul.take(n.pic,RX,RY+40)
  }
  return {
   tap(x,y){down={x,y,used:false}},
   move(x,y){if(down&&!down.used&&Math.hypot(x-down.x,y-down.y)>30){down.used=true;judge(way(x-down.x,y-down.y))}},
   up(){down=null},cancel(){down=null},
   key(q){const j=['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].indexOf(q);if(j<0)return false;judge(j);return true},
   wave(){notes=notes.filter(n=>n.done);next=s.age+1.1},
   step(dt){
    if(!dt)return
    hit=max(0,hit-dt);miss=max(0,miss-dt);haul.step(dt)
    while(next<s.age+2.3){notes.push({t:next,d:s.wave&&s.rnd()<.13?4:floor(s.rnd()*4),done:false,pic:turn++%set.length});next+=gapT()*(s.rnd()<.2?2:1)}
    for(const n of notes)if(!n.done&&s.age-n.t>.24){n.done=true;if(n.d===4)s.add(6,RX,RY-38,s.tr('Held','稳住了'));else{miss=.25;s.slip(RX,RY-38,s.tr('Missed','错过了'))}}
    notes=notes.filter(n=>s.age-n.t<.6)
   },
   bot(){const n=notes.find(n=>!n.done&&n.d!==4&&abs(n.t-s.age)<.035);if(n)judge(n.d)},
   paint(t){
    look.sky(t);look.garland(t);look.ground(t,306);look.crowd(t,300,s.joy,0,600)
    // The floor, a light, and the two of them.
    oval(300,330,150,22,'#3a1d3a44');c.save();c.globalAlpha=.16+.1*s.joy;poly('#fff3c4',300,60,150,332,450,332);c.restore()
    const bob=instant?0:5*abs(sin(s.age*PI/gapT())),pose=['cheer','jump','cheer','idle'][moves%4]
    k.prop(300,196+(instant?0:3*sin(t*3)),34,instant?0:.2*sin(t*2),t);haul.paint(t)
    pilot(262,324-bob,1.62,hit>0?pose:s.joy>.5?'cheer':'idle',face);pilot(338,324-bob,1.62,hit>0?pose:s.joy>.3?'cheer':'idle',-face,true)
    // The track and its ring.
    c.save();c.globalAlpha=.82;rect(34,RY-31,532,62,base,31);c.restore()
    dot(RX,RY,31,miss>0?'#ffb1a6':hit>0?sun:milk);dot(RX,RY,24,'#4a2b55');dot(RX,RY,6,miss>0?'#ffb1a6':hit>0?sun:milk)
    for(const n of notes){
     const x=RX+(n.t-s.age)*SPEED;if(x>560||x<60)continue
     c.save();c.globalAlpha=n.done?.25:1
     dot(x,RY,21,base);dot(x,RY,18,n.d===4?milk:hue[n.d])
     if(pics.length&&n.d!==4&&!n.done)set[n.pic](x,RY+44+(instant?0:2.5*sin(t*6+n.t*9)),30,.12*sin(t*4+n.t*5),t)
     if(n.d===4){rect(x-8,RY-1,16,11,base,4);for(let j=0;j<4;j++)rect(x-8+j*4.2,RY-11,3.4,12,base,1.6)}
     else{const [dx,dy]=D[n.d];poly(base,x+dx*12,RY+dy*12,x-dx*7-dy*10,RY-dy*7+dx*10,x-dx*7+dy*10,RY-dy*7-dx*10);poly(milk,x+dx*8,RY+dy*8,x-dx*4-dy*6,RY-dy*4+dx*6,x-dx*4+dy*6,RY-dy*4-dx*6)}
     c.restore()
    }
    look.front(t,true)
   }
  }
 }})

// -------------------------------------------------------------------- row
// Two oars and a rhythm: left, right, left, right. Rush it and it splashes,
// stay on one side and the boat drifts that way.
arcadeBook.row=k=>({id:'row',waves:[20,21,22],goals:[300,800,1500],
 names:k.tr(['Find a rhythm','Rocks ahead','Fast water'],['找到节奏','前面有石头','水流急了']),
 tip:k.tr('Tap left, right, left, right to row. Twice on one side drifts that way.','左、右、左、右轮流点来划船。同一边连点两下，就往那边漂。'),
 goal:k.tr('Tap the left half, then the right half, in a steady rhythm to row. An even stroke scores and keeps you moving. Two strokes on one side drift the boat that way: steer round the rocks and through '+k.name+'. Strokes too close together only splash, and a rock or the bank costs your combo. On a keyboard, use the left and right arrows.',
  '轮流点左半边和右半边，保持稳定的节奏来划船。划得匀就得分，船也一直往前。同一边连划两下，船就往那边漂：绕开石头，去捡'+k.name+'。划得太急只会溅水花，撞到石头或岸边会断连击。用键盘时，按左右方向键。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),BY=268,L=140,R=460
  let x=300,vx=0,v=0,last=-1,since=9,rocks=[],items=[],nextRock=260,nextItem=110,run=0,oar=[0,0],hurt=0,bank=0
  // The memory's things float down the river one after another, and what is
  // picked up bobs along behind the boat.
  const pics=playPics(k),set=[k.prop,...pics],tail=trailOf(set,{size:22,gap:.12,most:6,drift:[0,105]})
  let turn=0
  function pull(side){
   if(since<.3){since=0;s.slip(x,BY-56,s.tr('Splash! Too quick','太急了，只溅起水花'));return}
   oar[side]=.26
   if(side!==last){const even=since<.95;v=min(250,v+(even?100:60));if(even&&last>=0)s.add(5,x,BY-56,'')}
   else{vx+=(side?1:-1)*150;v=min(250,v+25)}
   last=side;since=0
  }
  return {
   tap(a){pull(a<300?0:1)},key(q){if(q==='ArrowLeft')pull(0);else if(q==='ArrowRight')pull(1);else return false;return true},
   wave(){nextRock=min(nextRock,200)},
   step(dt){
    if(!dt)return
    since+=dt;hurt=max(0,hurt-dt);bank=max(0,bank-dt);oar[0]=max(0,oar[0]-dt);oar[1]=max(0,oar[1]-dt)
    v*=1-min(1,dt*(.8+.12*s.wave));vx*=1-min(1,dt*3)
    x+=vx*dt;tail.follow(x,BY+44,dt)
    if(x<L+26||x>R-26){x=cap(x,L+26,R-26);if(!bank&&abs(vx)>40){bank=1;s.slip(x,BY-56,s.tr('The bank!','撞岸了！'))}vx=0}
    const f=v*min(1.3,s.speed)*dt;run+=f
    if((nextRock-=f)<=0){rocks.push({x:L+44+s.rnd()*(R-L-88),y:30,r:19+s.rnd()*9});nextRock=(240-45*s.wave)*(.8+s.rnd()*.5)}
    if((nextItem-=f)<=0){items.push({x:L+50+s.rnd()*(R-L-100),y:30,got:false,pic:turn++%set.length});nextItem=150+s.rnd()*90}
    for(const o of rocks){o.y+=f;if(!hurt&&abs(o.x-x)<o.r+17&&abs(o.y-BY)<o.r+24){hurt=1;v=0;vx=(x<o.x?-1:1)*130;s.slip(x,BY-56,s.tr('Bump!','撞到了！'))}}
    for(const o of items){o.y+=f;if(!o.got&&abs(o.x-x)<32&&abs(o.y-BY)<32){o.got=true;tail.add(o.pic);s.add(15,o.x,o.y-20,'')}}
    rocks=rocks.filter(o=>o.y<400);items=items.filter(o=>!o.got&&o.y<400)
   },
   bot(dt){
    this.w=(this.w||.2)-dt;if(this.w>0)return;this.w=.36
    const ahead=o=>o.y<BY+10&&o.y>BY-190,rock=rocks.filter(o=>ahead(o)&&abs(o.x-x)<o.r+34).sort((a,b)=>b.y-a.y)[0],item=items.filter(o=>ahead(o)&&abs(o.x-x)>22).sort((a,b)=>b.y-a.y)[0]
    const want=x<L+60?1:x>R-60?-1:rock?(x<rock.x?-1:1):item&&!rocks.some(o=>ahead(o)&&abs(o.x-item.x)<o.r+30)?Math.sign(item.x-x):0
    pull(want?(want>0?1:0):last===0?1:0)
   },
   paint(t){
    look.sky(t)
    if(k.p.edition===2){
     rect(0,50,600,310,grad(50,360,'#20193f0a','#12243736','#0e283867'))
     rect(L,50,R-L,310,grad(50,360,'#387caaac','#1d86abcc','#176488ef'))
     for(const side of [-1,1]){
      const edge=side<0?L:R
      rect(edge-5,50,10,310,'#162849')
      rect(edge-2,50,5,310,'#d8b56f')
      rect(edge-side*8-2,50,4,310,'#93f3ee8c')
      for(let j=0;j<10;j++){
       const y=((j*37+run)%370)+30
       rect(edge-5,y,10,4,'#4a3041')
       rect(edge-2,y+5,4,4,'#fff1a3')
       rect(edge-side*11-2,y+4,4,15,'#c8ffff70',2)
      }
     }
     for(let j=0;j<26;j++){
      const y=(j*47+run*1.06)%320+49,u=L+26+(j*61)%(R-L-70)
      rect(u,y,12+j%4*5,2,'#aeffff66',1);if(j%2)rect(u+11,y+6,9,2,'#ffffff55')
     }
    }else{
     rect(0,56,600,304,'#6dbb7a');for(let j=0;j<10;j++){const y=((j*44+run)%440+440)%440-20;setPieces.grass(40+(j*53)%70,56+y,.9,j);setPieces.grass(520+(j*37)%60,56+y,.9,j+3)}
     rect(L-8,56,R-L+16,304,base);rect(L-4,56,R-L+8,304,'#4aa3d8');rect(L+6,56,R-L-12,304,'#5cb8e6')
     for(let j=0;j<12;j++){const y=((j*37+run*1.15)%330+330)%330+50,x2=L+24+(j*71)%(R-L-60);rect(x2,y,26,3,'#ffffff55',2)}
    }
    for(const o of rocks){oval(o.x,o.y+4,o.r+9,o.r*.7+6,'#ffffff66');oval(o.x,o.y,o.r+3,o.r*.8+3,base);oval(o.x,o.y,o.r,o.r*.8,'#8d8fa3');oval(o.x-o.r*.3,o.y-o.r*.3,o.r*.4,o.r*.25,'#b9bbcb')}
    for(const o of items){oval(o.x,o.y+6,20,8,'#ffffff55');glow(o.x,o.y,26,'#ffe07a');set[o.pic](o.x,o.y+(instant?0:2*sin(t*4+o.x)),32,0,t)}
    tail.paint(t)
    if(hurt&&!instant&&sin(t*40)>0)return
    // The boat, its two oars and the two of them.
    const lean=cap(vx/300,-.3,.3)
    c.save();c.translate(x,BY);c.rotate(lean)
    for(let j=0;j<3;j++)oval((j-1)*9,44+j*9+(instant?0:2*sin(t*6+j)),10-j*2,4,'#ffffff77')
    for(const d of [0,1]){const a=(d?1:-1),sw=oar[d]>0?sin(oar[d]/.26*PI):0,ox=a*(44+6*sw),oy=4+22*sw-10;line(a*16,0,ox,oy,base,6);line(a*16,0,ox,oy,'#c98d54',3);oval(ox+a*6,oy+2,9,5,base);oval(ox+a*6,oy+2,7,3.4,'#e2b075');if(sw>.3)oval(ox+a*8,oy+8,10,4,'#ffffffaa')}
    poly(base,0,-44,22,-18,22,26,12,40,-12,40,-22,26,-22,-18);poly('#c98d54',0,-38,18,-15,18,24,10,36,-10,36,-18,24,-18,-15);rect(-15,-4,30,5,'#8c5a34',2);rect(-14,16,28,5,'#8c5a34',2)
    pilot(0,6,.6,oar[0]>0||oar[1]>0?'heave':'idle',1,true);pilot(0,28,.66,oar[0]>0||oar[1]>0?'heave':'idle',1)
    c.restore()
    for(const d of [0,1]){const a=d?1:-1;c.save();c.globalAlpha=k.p.edition===2?(last===d?.74:1):(last===d?.35:.8);rect(300+a*262-24,300,48,40,base,12);rect(300+a*262-20,304,40,32,since>=.3&&last!==d?sun:milk,9);poly(base,300+a*262+a*10,320,300+a*262-a*6,310,300+a*262-a*6,330);c.restore()}
   }
  }
 }})

// ------------------------------------------------------------------ sneak
// Trying not to laugh, or not to be caught. Hold to let it out while nobody
// is looking, and stop before they look. Holding it in too long bursts.
arcadeBook.sneak=k=>({id:'sneak',waves:[20,21,22],goals:[700,1500,2400],
 names:k.tr(['Shh…','A light sleeper','One eye open'],['嘘……','它睡得浅','睁一只眼']),
 tip:k.part('watcher')?k.tr('Hold to laugh while it sleeps. Let go before it wakes!','它睡着时按住偷笑，它醒之前赶紧松手！'):k.tr('Hold to laugh while the cat sleeps. Let go before it wakes!','猫睡着时按住偷笑，它醒之前赶紧松手！'),
 goal:k.tr('Hold anywhere to let the laugh out while the cat is asleep: the longer you keep it going, the more it scores. Let go when its ears go up, before its eyes open. Letting go at the last moment scores a bonus. If you hold it in too long the laugh bursts out by itself. From the second wave the cat sometimes only twitches. On a keyboard, press Space to start and again to stop.',
  '猫睡着时按住屏幕偷笑，笑得越久分越多。它耳朵竖起来就松手，要赶在它睁眼之前。最后一刻才松手有奖励。憋太久会自己笑出声。第二关起，猫有时只是动一下耳朵。用键盘时，按空格开始，再按一次停下。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),cat=charmProp('cat','orange')||k.prop,CX=456,CY=150
  let state='sleep',clock=2.4,fake=false,holding=false,tick=0,urge=0,burst=0,caught=0,ha=[],run=0
  // The memory's things wait in a heap under the one who must not notice.
  // Every laugh that gets away with it slips one more of them across to the
  // two players, and what they got away with piles up beside them.
  const pics=playPics(k),haul=haulOf(pics,[[40,342],[268,342]],{size:28,cols:3,most:12}),watch=k.part('watcher')
  let turn=0
  const warn=()=>[.6,.48,.4][s.wave]/min(1.15,s.speed)
  function stop(late){if(!holding)return;holding=false;if(late&&state==='stir'&&!fake&&clock<.17&&run>.5)s.bonus(15+5*s.wave,150,170,s.tr('Close one!','好险！'));run=0}
  return {
   tap(){if(burst<=0)holding=true},up(){stop(true)},cancel(){stop(false)},
   key(q){if(q!==' '&&q!=='Enter')return false;if(holding)stop(true);else if(burst<=0)holding=true;return true},
   wave(){state='sleep';clock=1.8+s.rnd();fake=false},
   step(dt){
    if(!dt)return
    haul.step(dt);caught=max(0,caught-dt);for(const h of ha)h.t+=dt;ha=ha.filter(h=>h.t<.7)
    if(burst>0){burst-=dt;if(burst<=0)holding=false}
    const loud=holding||burst>0
    if((clock-=dt)<=0){
     if(state==='sleep'){state='stir';clock=warn();fake=s.wave>0&&s.rnd()<.28}
     else if(state==='stir'){if(fake){state='sleep';clock=1.2+s.rnd()*1.6}else{state='awake';clock=1+s.rnd()*.9}}
     else{state='sleep';clock=1.7+s.rnd()*(2.2-.3*s.wave)}
    }
    if(state==='awake'&&loud&&!caught){caught=1.1;holding=false;burst=0;run=0;urge=0;clock=max(clock,1.2);s.slip(CX-60,CY-40,s.tr('Caught!','被发现了！'))}
    if(loud&&state!=='awake'){
     run+=dt;urge=max(0,urge-dt*1.6)
     // Only a laugh let out on purpose scores. One that bursts out is just a risk.
     if((tick+=dt)>=.34){tick=0;if(holding){s.add(4+min(6,floor(run)),150+s.rnd()*40-20,214,'');haul.take(turn++,CX-96+16*(turn%4),296)}ha.push({x:110+s.rnd()*90,y:196,t:0})}
    }else{
     tick=0
     // Held in, it builds. Faster while the coast is clear and wasted.
     urge+=dt*(state==='sleep'?.3:.12)
     if(urge>=1&&burst<=0&&!caught){urge=0;burst=.9;s.note(150,170,s.tr('It burst out!','憋不住了！'),'#ffb1a6')}
    }
   },
   bot(){
    if(state==='sleep'&&burst<=0&&!caught)holding=true
    else if(holding&&(state==='awake'||state==='stir'&&clock<.15))stop(true)
   },
   paint(t){
    look.sky(t);look.garland(t);look.ground(t,306);look.crowd(t,300,s.joy*.4,0,600)
    // The one who must not hear: asleep, ears up, or wide awake.
    const awake=state==='awake',stir=state==='stir'
    if(!k.part('stand')?.(CX,(CY+44+306)/2,130,306-CY-44)){rect(CX-70,CY+38,140,16,base,7);rect(CX-66,CY+41,132,9,'#b9744e',5);rect(CX-8,CY+52,16,254-CY,base,4);rect(CX-5,CY+52,10,254-CY,'#8c5a34',3)}
    if(awake)glow(CX,CY,110,'#ff6a5a')
    const shake=stir&&!instant?3*sin(t*46):0
    const own=!!watch?.(CX+shake,CY-6,awake?112:100,awake?100:90)
    if(!own)cat(CX+shake,CY-4,awake?104:92,awake?0:-.06,t)
    if(!own&&!awake&&!stir)for(const d of [-1,1]){rect(CX+d*17-9,CY-16,18,13,'#f2a04a',4);line(CX+d*17-7,CY-8,CX+d*17+7,CY-8,base,3)}
    if(awake){rect(CX-16,CY-74,32,34,base,9);rect(CX-13,CY-71,26,28,ruby,7);fitInk('!',CX,CY-56,20,22,milk)}
    else if(stir){rect(CX-16,CY-74,32,34,base,9);rect(CX-13,CY-71,26,28,sun,7);fitInk('?',CX,CY-56,20,22,base)}
    else for(let j=0;j<3;j++){const u=instant?.5:(t*.5+j*.33)%1;c.save();c.globalAlpha=1-u;fitInk('z',CX+34+j*12+10*u,CY-44-30*u-j*8,16,13+j*3,milk);c.restore()}
    // The two of them, and what set them off.
    const loud=holding||burst>0,bob=loud&&!instant?4*abs(sin(t*18)):0
    k.prop(150,268+(instant?0:2*sin(t*3)),34,0,t)
    if(pics.length){oval(CX-66,312,54,8,'#2a17383a');for(let j=5;j>=0;j--)pics[(turn+j)%pics.length](CX-104+j*16+(j%2)*4,300-(j%2)*11-(j===0&&loud&&!instant?6*abs(sin(t*18)):0),j?26:30,.15*(j-2.5),t)}
    haul.paint(t)
    pilot(108,318-bob,1.62,loud?'cheer':'idle',1);pilot(196,318-(loud&&!instant?4*abs(sin(t*18+1)):0),1.62,loud?'cheer':'idle',-1,true)
    for(const h of ha){c.save();c.globalAlpha=1-h.t/.7;fitInk(s.tr('ha','哈'),h.x,h.y-40*h.t,30,15,sun);c.restore()}
    // How badly it wants out.
    rect(96,150,112,16,base,8);rect(99,153,106*cap(urge),10,urge>.7?ruby:'#ef7d3f',5);if(burst>0&&(instant||sin(t*30)>0))rect(99,153,106,10,ruby,5)
    look.front(t,true)
   }
  }
 }})

// ------------------------------------------------------------------- pour
// One pour per glass, to the line and no further. The stream takes a moment
// to stop, every glass fills at its own speed, and later they will not wait.
arcadeBook.pour=k=>({id:'pour',waves:[20,21,22],goals:[400,1100,2200],
 names:k.tr(['To the line','Every shape','On the move'],['倒到线上','杯子各不同','杯子在动']),
 tip:k.tr('Hold to pour. Let go as it reaches the line. One pour per glass!','按住倒，快到线时松手。每杯只能倒一次！'),
 goal:k.tr('Hold anywhere to pour and let go as the drink reaches the dotted line. The stream takes a moment to stop, so let go a little early. Each glass gets one pour: on the line scores most, a little off scores less, and far off or over the top costs your combo. Narrow glasses fill faster. In the third wave the glasses slide past. On a keyboard, press Space to start and again to stop.',
  '按住屏幕倒饮料，快到虚线时松手。水流要一小会儿才停，所以要稍微早一点松。每个杯子只能倒一次：正好到线分最高，差一点分少一些，差太多或溢出来会断连击。细杯子满得快。第三关杯子会从面前滑过。用键盘时，按空格开始，再按一次停下。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),GX=300,FLOOR=300,TOP=104
  const drink={red:'#e2574c',brown:'#a9683f',yellow:'#f2c14e',green:'#7fc98a',blue:'#6db3f2',pink:'#f2a7c3',purple:'#b48ae0',white:'#f1e6cf',orange:'#f29a4c'}[k.color]||'#f29a4c'
  let g=null,holding=false,drip=0,served=[],gone=[]
  // Each glass comes with one of the memory's things beside it. A good pour
  // serves them both, and what was served stands along the counter.
  const pics=playPics(k),haul=haulOf(pics,[[172,FLOOR+3],[250,FLOOR+3]],{size:28,cols:3,most:9})
  let turn=0
  const rate=()=>(.6+.09*s.wave)*58/g.w*min(1.25,s.speed),over=()=>g&&abs(g.x-GX)<g.w/2+6
  function glass(){const w=s.wave?[46,58,74][floor(s.rnd()*3)]:58;g={w,h:112,line:.42+s.rnd()*.46,level:0,poured:false,done:false,x:s.wave>1?GX-w/2-44:GX,slide:s.wave>1,in:0,pic:turn++}}
  function judge(spilt){
   const e=g.level-g.line,x=g.x,y=FLOOR-g.h-22
   if(spilt)s.slip(x,y,s.tr('Over the top!','溢出来了！'))
   else if(abs(e)<.035)s.add(20,x,y,s.tr('On the line!','正好！'))
   else if(abs(e)<.09)s.add(10,x,y,e>0?s.tr('A drop over','多了一点'):s.tr('A drop under','少了一点'))
   else s.slip(x,y,e>0?s.tr('Too much','太多了'):s.tr('Too little','太少了'))
   g.done=true;holding=false;drip=0;gone.push({...g,t:0,good:!spilt&&abs(e)<.09});if(!spilt&&abs(e)<.09){haul.take(g.pic,g.x-g.w/2-30,FLOOR-18);served.push(g.level);if(served.length>7)served.shift()}glass()
  }
  glass()
  return {
   tap(){if(g&&!g.poured&&over())holding=true},up(){holding=false},cancel(){holding=false},
   key(q){if(q!==' '&&q!=='Enter')return false;if(holding)holding=false;else if(g&&!g.poured&&over())holding=true;return true},
   wave(){holding=false;drip=0;glass()},
   step(dt){
    if(!dt)return
    for(const o of gone)o.t+=dt;gone=gone.filter(o=>o.t<.5);haul.step(dt)
    g.in=min(1,g.in+dt*4)
    if(g.slide){g.x+=34*min(1.2,s.speed)*dt;if(g.x>GX+g.w/2+10&&!holding&&drip<=0){if(g.poured)judge(false);else{s.slip(GX,FLOOR-g.h-22,s.tr('It went by','错过了'));glass()}return}}
    if(holding)drip=.12;else drip=max(0,drip-dt)
    if((holding||drip>0)&&over()){g.poured=true;g.level+=rate()*dt;if(g.level>1.03){judge(true);return}}
    else if(holding&&!over())holding=false
    if(!holding&&drip<=0&&g.poured)judge(false)
   },
   bot(){
    if(!g)return
    if(!g.poured&&over()&&abs(g.x-GX)<(g.slide?g.w/2-8:99))holding=true
    else if(holding&&g.level>=g.line-rate()*.12-.004)holding=false
   },
   paint(t){
    look.sky(t);look.garland(t);look.crowd(t,206,s.joy,0,600,.8)
    rect(0,FLOOR,600,60,base);rect(0,FLOOR+4,600,56,'#b9744e');rect(0,FLOOR+4,600,6,'#d79a6a')
    pilot(84,FLOOR+2,1.5,s.joy>.5?'cheer':'idle',1);pilot(516,FLOOR+2,1.5,s.joy>.3?'cheer':'idle',-1,true)
    // The spout and its stream.
    const flowing=(holding||drip>0)&&over()
    rect(GX-9,56,18,TOP-56,base,4);rect(GX-6,56,12,TOP-58,'#c9ccd8',3);rect(GX-15,TOP-8,30,12,base,5);rect(GX-12,TOP-6,24,8,'#e1e4ee',4)
    k.prop(GX+44,78+(instant?0:2*sin(t*3)),34,0,t)
    const cup=(o,alpha)=>{
     const x=o.x,w=o.w,h=o.h,top=FLOOR-h,lv=cap(o.level,0,1.03),ly=FLOOR-4-(h-8)*lv
     c.save();c.globalAlpha=alpha
     poly(base,x-w/2-9,top-4,x+w/2+9,top-4,x+w/2+3,FLOOR+2,x-w/2-3,FLOOR+2);poly('#eaf4fb',x-w/2-5,top,x+w/2+5,top,x+w/2,FLOOR-2,x-w/2,FLOOR-2)
     if(lv>0){const k2=(FLOOR-2-ly)/(h-2),half=w/2+5*k2;poly(drink,x-half,ly,x+half,ly,x+w/2,FLOOR-2,x-w/2,FLOOR-2);rect(x-half,ly,2*half,4,'#ffffff77')}
     const yl=FLOOR-4-(h-8)*o.line;for(let q=-3;q<=3;q++)rect(x+q*((w+8)/7)-3,yl-1.5,6,3,base,1);poly(ruby,x+w/2+8,yl,x+w/2+20,yl-7,x+w/2+20,yl+7)
     rect(x-w/2-1,top+6,5,h-18,'#ffffff66',2)
     c.restore()
    }
    haul.paint(t)
    for(const o of gone){const u=o.t/.5;cup({...o,x:o.x+(o.good?150:0)*smooth(u)},1-u)}
    if(g){if(flowing){const lv=FLOOR-4-(g.h-8)*cap(g.level,0,1.03);rect(GX-4,TOP+4,8,lv-TOP-4,drink,3);rect(GX-1.5,TOP+4,3,lv-TOP-4,'#ffffff55',1)}c.save();c.globalAlpha=g.in;cup(g,g.in);if(pics.length)pics[g.pic%pics.length](g.x-g.w/2-30,FLOOR-18+(instant?0:1.5*sin(t*4)),36,0,t);c.restore()}
    served.forEach((lv,j)=>{const x=392+j*16;poly(base,x-7,FLOOR-30,x+7,FLOOR-30,x+5,FLOOR-2,x-5,FLOOR-2);poly(drink,x-5.5,FLOOR-4-22*lv,x+5.5,FLOOR-4-22*lv,x+4,FLOOR-4,x-4,FLOOR-4)})
    look.front(t,true)
   }
  }
 }})

// ------------------------------------------------------------------- echo
// One of them shows, the other repeats, and every time it is right it grows.
arcadeBook.echo=k=>({id:'echo',waves:[20,21,22],goals:[400,1000,2000],
 names:k.tr(['Watch, then repeat','A little longer','Quicker now'],['先看，再照做','再长一点','加快了']),
 tip:playPics(k).length?k.tr('Watch the four things light up, then tap them in the same order.','先看这四样东西怎么亮，再按同样的顺序点。'):k.tr('Watch the four lights, then tap them in the same order.','先看四个灯怎么亮，再按同样的顺序点。'),
 goal:k.tr('Watch the four pads light up one after another. When it says your turn, tap them in the same order, or press 1 to 4. Each one right scores, a whole run right scores a bonus and makes the next one longer. A wrong tap costs your combo and the run is shown again. Each wave shows it faster.',
  '先看四个灯一个接一个亮起来。轮到你时，按同样的顺序点它们，或者按 1 到 4。点对一个得分，整串都对有奖励，下一串会更长。点错会断连击，再给你看一遍。每一关都放得更快。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),P=[[228,158],[372,158],[228,262],[372,262]],hue=[ruby,pool,sun,'#62c48a'],R=46
  const flower=charmProp('flower','pink')
  // The four pads are the memory's own things. A run tapped back right sends
  // each of its things to the piles beside the two of them.
  const pics=playPics(k),set=pics.length?[k.prop,...pics]:null,haul=haulOf(set||[],[[38,342],[562,342]],{size:28})
  let seq=[],phase='show',show=0,wait=.6,at=0,lit=-1,litT=0,len=2,w=0
  const beat=()=>[.56,.47,.39][s.wave]/min(1.2,s.speed)
  function fresh(){seq=[];for(let j=0;j<len;j++){let n=floor(s.rnd()*4);if(j>1&&n===seq[j-1]&&n===seq[j-2])n=(n+1)%4;seq.push(n)}replay(.6)}
  function replay(pause){phase='show';show=0;wait=pause;at=0;lit=-1}
  function press(j){
   if(phase!=='input'){s.note(300,104,s.tr('Watch first','先看完'));return}
   const [x,y]=P[j];lit=j;litT=.2
   if(j!==seq[at]){s.slip(x,y-56,s.tr('Not that one','不是这个'));replay(.7);return}
   at++;s.add(5+at,x,y-56,'')
   if(at===seq.length){if(set)seq.forEach(n=>haul.take(n%set.length,P[n][0],P[n][1]));s.bonus(8*seq.length,300,104,s.tr('That’s it!','就是这样！'));len=min(9,len+1);fresh()}
  }
  return {
   tap(x,y){const j=P.map(([a,b],j)=>[Math.hypot(x-a,y-b),j]).sort((a,b)=>a[0]-b[0])[0];if(j[0]<R+12)press(j[1])},
   key(q){if(!/^[1-4]$/.test(q))return false;press(+q-1);return true},
   wave(wv){len=max(len,2+wv);fresh()},
   step(dt){
    if(!dt)return
    haul.step(dt)
    litT=max(0,litT-dt);if(litT<=0&&phase==='input')lit=-1
    if(phase!=='show')return
    if((wait-=dt)>0)return
    if(show<seq.length){lit=seq[show++];litT=beat()*.68;wait=beat()}else{phase='input';lit=-1}
   },
   bot(dt){if(phase!=='input'){w=.3;return}if((w-=dt)<=0){w=.25;press(seq[at])}},
   paint(t){
    if(k.ensemble)k.ensemble.stage(t)
    else {look.sky(t);look.garland(t);look.ground(t,306);look.crowd(t,300,s.joy,0,600)}
    if(k.ensemble)k.ensemble.people(phase==='input',litT>0?1:0)
    else {pilot(96,322,1.6,phase==='show'?'cheer':'idle',1,true);pilot(504,322,1.6,phase==='input'?(litT>0?'cheer':'idle'):'idle',-1)}
    rect(138,92,324,236,base,26);rect(143,97,314,226,'#4a2b55',22)
    P.forEach(([x,y],j)=>{
     const on=lit===j&&litT>0
     if(on)glow(x,y,R+26,hue[j])
     dot(x,y,R,base);dot(x,y,R-4,on?hue[j]:hue[j]+'66');dot(x-R*.3,y-R*.3,R*.22,'#ffffff'+(on?'aa':'33'))
     c.save();c.globalAlpha=on?1:.75
     if(set)set[j%set.length](x,y,48,0,t);else if(j===0)k.prop(x,y,40,0,t);else if(j===1)heart(x,y,6,milk);else if(j===2)star(x,y,19,milk);else if(flower)flower(x,y,40,0,t);else dot(x,y,13,milk)
     c.restore()
     dot(x+R-9,y+R-9,10,base);fitInk(j+1,x+R-9,y+R-8,12,13,milk)
    })
    const say=phase==='show'?s.tr('Watch…','看好……'):s.tr('Your turn','轮到你了')
    rect(232,66,136,26,base,11);rect(235,69,130,20,phase==='show'?'#ef7d3f':pool,9);fitInk(say,300,80,118,14,milk)
    for(let j=0;j<seq.length;j++){const x=300+(j-(seq.length-1)/2)*(set?19:14),done=phase==='input'&&j<at;if(set&&done)set[seq[j]%set.length](x,340,19,0,t);else dot(x,338,5,done?sun:'#ffffff55')}
    haul.paint(t)
    if(!k.ensemble)look.front(t,true)
   }
  }
 }})

// ------------------------------------------------------------------- dash
// A run with things in the way: hop the hurdles, take two jumps over the
// water, and keep your feet on the ground under the low signs.
arcadeBook.dash=k=>({id:'dash',waves:[20,21,22],goals:k.p.edition===2?[650,1450,3000]:[500,1300,2600],noRush:k.p.edition===2,
 names:k.tr(['Find your stride','Mind your head','Two at a time'],['找到节奏','小心碰头','一次两个']),
 tip:k.tr('Tap to jump. Tap again in the air to go further. Stay down under the low signs.','点一下跳。在空中再点一下跳得更远。遇到低牌子别跳。'),
 goal:k.tr('You run by yourselves. Tap, or press Space, to jump a hurdle. Tap again in the air for a second jump: water and two hurdles in a row need it. From the second wave low signs hang over the path: do not jump under them. Everything you clear scores, '+k.name+' scores more, and tripping costs your combo.',
  '你们会自己往前跑。点一下或按空格跳过栏架。在空中再点一下可以二段跳：水坑和连着的两个栏架都需要。第二关起路上挂着低牌子，从下面过的时候不要跳。每过一个障碍得分，拿到'+k.name+'分更高，绊倒会断连击。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),PX=150,FLOOR=304
  let h=0,vy=0,jumps=0,things=[],items=[],next=260,hurt=0,trail=[],dust=[]
  // The memory's things wait along the path, one after another, and what is
  // gathered runs along behind the two of them. What they jump is painted
  // for the memory, and the thing that got in the way lies where the water was.
  const pics=playPics(k),set=[k.prop,...pics],tail=trailOf(set,{size:24,gap:.1,most:8,drift:[-230,0]}),pest=k.cast?.bother
  let turn=0
  const speed=()=>(205+24*s.wave)*min(1.3,s.speed)
  function jump(){
   if(jumps>1)return
   if(k.p.edition===2&&!jumps){
    const gate=things.find(o=>!o.done&&o.kind!=='sign'&&o.x+o.w/2>PX)
    if(gate){
     const lead=(gate.x-gate.w/2-PX)/speed()
     gate.early=lead<.035||lead>(gate.kind==='hurdle'?.36:.28)
     gate.timed=Math.abs(lead-(gate.kind==='hurdle'?.2:.135))<.09
    }
   }
   vy=jumps?330:430;jumps++;dust.push({x:PX-8,y:FLOOR-h,t:0})
  }
  function trip(o,label){o.done=true;if(hurt>0)return;hurt=.8;s.slip(PX,FLOOR-h-62,label)}
  return {
   tap(){jump()},key(q){if(q===' '||q==='ArrowUp'||q==='Enter'){jump();return true}return false},
   wave(){},
   step(dt){
    if(!dt)return
    const v=speed()
    hurt=max(0,hurt-dt)
    if(h>0||vy>0){vy-=1500*dt;h+=vy*dt;if(h<=0){h=0;vy=0;jumps=0}}
    trail.push(h);if(trail.length>9)trail.shift()
    tail.follow(PX-62,FLOOR-17-(trail[0]||0),dt)
    if((next-=v*dt)<=0){
     const r=s.rnd(),kind=s.wave>0&&r<.24?'sign':s.wave>1&&r<.5?'pair':r<.7?'hurdle':'water'
     const w={hurdle:16,water:104,sign:24,pair:86}[kind]
     things.push({kind,x:660+w/2,w,done:false})
     next=w+215-12*s.wave+s.rnd()*110
     if(s.rnd()<.7)items.push({x:660+w+next*.5,up:s.rnd()<.5?58:6,got:false,pic:turn++%set.length})
    }
    for(const o of things){
     o.x-=v*dt
     const d=o.x-PX
     if(!o.done){
      if(o.kind==='hurdle'&&abs(d)<o.w/2+9&&h<26)trip(o,s.tr('Tripped!','绊倒了！'))
      else if(o.kind==='pair'&&(abs(d-35)<17||abs(d+35)<17)&&h<26)trip(o,s.tr('Tripped!','绊倒了！'))
      else if(o.kind==='water'&&abs(d)<o.w/2-10&&h<=0)trip(o,pest?s.tr('Oops!','哎呀！'):s.tr('Splash!','踩水了！'))
      else if(o.kind==='sign'&&abs(d)<o.w/2+9&&h>12)trip(o,s.tr('Mind your head!','小心头！'))
      else if(d<-o.w/2-14){
       o.done=true
       const points=o.timed?19:o.early?5:o.kind==='hurdle'?10:14
       s.add(points,PX+30,FLOOR-h-62,o.kind==='sign'?s.tr('Under!','钻过去！'):o.timed?s.tr('On time!','正好！'):'')
      }
     }
    }
    for(const o of items){o.x-=v*dt;if(!o.got&&abs(o.x-PX)<24&&abs(o.up-h)<34){o.got=true;tail.add(o.pic);s.add(k.p.edition===2?6:12,o.x,FLOOR-o.up-40,'')}}
    things=things.filter(o=>o.x>-80);items=items.filter(o=>!o.got&&o.x>-30)
    for(const q of dust){q.t+=dt;q.x-=v*dt}dust=dust.filter(q=>q.t<.35)
   },
   bot(){
    const v=speed(),o=things.filter(o=>!o.done&&o.x+o.w/2>PX-12).sort((a,b)=>a.x-b.x)[0]
    if(!o)return
    const near=o.x-o.w/2-PX
    if(o.kind==='sign')return
    if(o.kind==='hurdle'){if(!jumps&&near<v*.2&&near>-4)jump()}
    else{if(!jumps&&near<v*.1+12&&near>-8)jump();else if(jumps===1&&vy<40)jump()}
   },
   paint(t){
    look.sky(t);look.garland(t);look.crowd(t,FLOOR-8,s.joy,0,600)
    // On a painted place the path is that place's own floor, with marks that run past.
    if(k.staged)rect(0,FLOOR-4,600,60,grad(FLOOR-4,360,'#2a173800','#2a173855'));else{rect(0,FLOOR,600,56,base);rect(0,FLOOR+4,600,52,'#d8a26f');rect(0,FLOOR+4,600,5,'#eec394')}
    for(let j=0;j<10;j++){const x=((j*70-s.age*speed())%700+700)%700-50;rect(x,FLOOR+26,34,5,k.staged?'#2a173840':'#c48e5c',2)}
    for(const o of things){
     const x=o.x
     if(o.kind==='water'&&pest){oval(x,FLOOR+9,o.w/2,7,'#2a173840');for(const dx of [-32,0,32])pest.draw(x+dx,FLOOR-6-(dx?0:5),38,dx*.004,t)}
     else if(o.kind==='water'){oval(x,FLOOR+9,o.w/2,8,base);oval(x,FLOOR+9,o.w/2-3,5.5,pool);oval(x-o.w*.18,FLOOR+7,o.w*.14,1.8,'#ffffff88')}
     else if(o.kind==='sign'){
      rect(x-5,56,10,FLOOR-56-58,base,3);rect(x-2.5,56,5,FLOOR-56-60,'#c9ccd8',2)
      if(k.part('hang')?.(x,FLOOR-80,72,52,false))continue
      rect(x-34,FLOOR-98,68,44,base,8);rect(x-30,FLOOR-94,60,36,sun,6);poly(base,x-12,FLOOR-84,x+12,FLOOR-84,x,FLOOR-66)
     }else for(const dx of o.kind==='pair'?[-35,35]:[0]){
      if(k.part('hurdle')?.(x+dx,FLOOR-18,34,40))continue
      rect(x+dx-9,FLOOR-34,4,36,base,1);rect(x+dx+5,FLOOR-34,4,36,base,1);rect(x+dx-12,FLOOR-38,24,12,base,3);rect(x+dx-9,FLOOR-35,18,6,milk,2);rect(x+dx-9,FLOOR-35,6,6,ruby,0);rect(x+dx+3,FLOOR-35,6,6,ruby,0)
     }
    }
    for(const o of items){glow(o.x,FLOOR-o.up-22,24,'#ffe07a');set[o.pic](o.x,FLOOR-o.up-22+(instant?0:2*sin(t*4+o.x*.05)),32,0,t)}
    tail.paint(t)
    for(const q of dust)dot(q.x,q.y-2,5*(1-q.t*2.4)+1,'#ffffffaa')
    const blink=hurt&&!instant&&sin(t*40)>0
    oval(PX-50,FLOOR+6,16,4,'#00000022');oval(PX,FLOOR+6,18,4.5,'#00000022')
    if(!blink){pilot(PX-50,FLOOR+2-(trail[0]||0),1.25,(trail[0]||0)>2?'jump':'run',1,true);pilot(PX,FLOOR+2-h,1.4,h>2?'jump':'run',1)}
    look.front(t,true)
   }
  }
 }})

// ---------------------------------------------------------------- balance
// A pile carried on a tray. It stands by itself and sways when the tray
// moves: the taller it is, the less of a jerk it forgives. Each piece is
// tossed to a marked spot, and the pile has to be under it in time.
arcadeBook.balance=k=>({id:'balance',waves:[20,21,22],goals:[300,750,1200],hover:true,
 names:k.tr(['Keep it up','A bit of wind','Higher and higher'],['别让它倒','起风了','越叠越高']),
 tip:k.tr('Slide the tray under the marked spot before '+k.name+' lands. Move smoothly: a jerk tips the pile.','在'+k.name+'落下之前，把托盘移到标记的位置下面。动作要稳：猛一下就会倒。'),
 goal:k.tr('Move the pointer or drag, or use the arrow keys, to slide the tray. Each '+k.name+' is tossed to the ringed spot: have the top of the pile there when it lands. The pile sways when you move, and a taller pile sways more, so glide rather than jerk. Every catch makes the pile taller and worth more. If it topples you lose half of it and your combo. From the second wave the wind pushes it.',
  '移动鼠标、拖动，或用方向键来移动托盘。每个'+k.name+'都会被抛向有圆圈的位置：落下时让这一摞的顶端在那里。你一动它就会晃，越高晃得越厉害，所以要滑过去，不要猛拉。每接住一个，这一摞就更高、分更多。倒了会丢掉一半，并断连击。第二关起有风吹它。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),FLOOR=304,HY=FLOOR-78,K1=30,K2=11
  let hx=300,vx=0,tx=300,a=0,w=0,n=3,item=null,wait=1.2,safe=0,gust=4,blow=0,fallen=[],glide=300
  // The pile is built from the memory's things, a different one each toss.
  // The next few wait in a heap by the one who tosses them, and when the pile
  // is as tall as it gets, the bottom piece is set down at the other side.
  const pics=playPics(k),set=[k.prop,...pics],haul=haulOf(set,[[52,FLOOR+40]],{size:25,cols:4,most:16})
  let kinds=[0,0,0],next=pics.length?1:0
  const L=()=>18+15*n,stiff=()=>40/(1+.25*n),pull=()=>.0133+(n-3)*.003,top=()=>[hx+L()*sin(a),HY-L()*cos(a)],LO=60,HI=520,FROM=[566,FLOOR-52]
  // The other one tosses the next piece to a marked spot. Be under it when it lands.
  function drop(){const [x]=top(),T=(1.9-.12*s.wave)/min(1.15,s.speed);let to=x+(s.rnd()<.5?-1:1)*(45+s.rnd()*(70+15*s.wave))/(1+.12*(n-3));if(to<130||to>450)to=2*x-to;item={x:cap(to,130,450),t:T,T,y:HY-L()-4,pic:next};next=pics.length?(next+1)%set.length:0}
  const flight=()=>{const q=1-item.t/item.T;return [FROM[0]+(item.x-FROM[0])*q,FROM[1]+(item.y-FROM[1])*q-110*4*q*(1-q)]}
  return {
   tap(x){tx=cap(x,LO,HI)},move(x){tx=cap(x,LO,HI)},
   key(q){if(q==='ArrowLeft'||q==='a'){tx=cap(hx-52,LO,HI);return true}if(q==='ArrowRight'||q==='d'){tx=cap(hx+52,LO,HI);return true}return false},
   wave(){gust=3+s.rnd()*2;wait=min(wait,.6)},
   step(dt){
    if(!dt)return
    haul.step(dt)
    for(const f of fallen){f.t+=dt;f.x+=f.vx*dt;f.vy+=900*dt;f.y+=f.vy*dt}fallen=fallen.filter(f=>f.t<.9)
    const ax=(tx-hx)*K1-vx*K2
    vx+=ax*dt;hx+=vx*dt;if(hx<LO||hx>HI){hx=cap(hx,LO,HI);vx=0}
    safe=max(0,safe-dt);blow*=1-min(1,dt*3)
    if(s.wave>0&&(gust-=dt)<=0){gust=3.4+s.rnd()*2.6-.5*s.wave;blow=(s.rnd()<.5?-1:1)*(2.2+.6*s.wave);s.note(300,96,s.tr('Wind!','起风了！'),milk)}
    w+=(-stiff()*a-2.2*w-ax*pull()+blow)*dt;a+=w*dt
    if(abs(a)>.6){
     const lost=n-max(2,Math.ceil(n/2));for(let j=0;j<lost;j++)fallen.push({x:hx+L()*sin(a)*(1-j/n),y:HY-L()*cos(a)*(1-j/n),vx:(a>0?1:-1)*(90+40*j),vy:-60,t:0,pic:kinds.pop()})
     n-=lost;if(!safe)s.slip(hx,HY-L()-20,s.tr('It toppled!','倒了！'));a=0;w=0;safe=1
    }
    if(item){
     if((item.t-=dt)<=0){
      const [x,y]=top()
      if(abs(item.x-x)<30){const dead=abs(item.x-x)<9;n=min(6+s.wave,n+1);kinds.push(item.pic);while(kinds.length>n)haul.take(kinds.shift(),hx,HY-12,0);s.add(8+3*n+(dead?6:0),x,y-30,dead?s.tr('Dead centre!','正中间！'):n>5?s.tr('So tall!','好高！'):'')}
      else{s.note(item.x,item.y-24,s.tr('Missed','没接到'));fallen.push({x:item.x,y:item.y,vx:0,vy:40,t:0,pic:item.pic})}
      item=null;wait=.3
     }
    }else if((wait-=dt)<=0)drop()
   },
   bot(dt){
    // Glide, never jump: slower the taller the pile.
    const to=item?item.x-L()*sin(a)*.6:hx,far=max(60,215-18*n)*(abs(a)>.2?.25:1)*(dt||1/30)
    glide=cap(glide+cap(to-glide,-far,far),LO,HI);tx=glide
   },
   paint(t){
    look.sky(t);look.garland(t);look.ground(t,FLOOR);look.crowd(t,FLOOR-6,s.joy,0,600)
    if(abs(blow)>.2&&!instant)for(let j=0;j<7;j++){const y=90+(j*37)%170,x=(j*83+t*260*(blow>0?1:-1)+6000)%600;line(x,y,x+(blow>0?26:-26),y,'#ffffff77',2.5)}
    pilot(FROM[0],FLOOR+18,1.4,item&&item.t>item.T-.3?'heave':item?'idle':'cheer',-1,true)
    if(item){const [ix,iy]=flight(),q=item.t/item.T;for(let j=0;j<10;j++){const an=j/10*PI*2;dot(item.x+(13+16*q)*cos(an),item.y+(5+6*q)*sin(an),2.2,j%2?milk:sun)}line(item.x,item.y+8,item.x,FLOOR+12,'#ffffff33',2);glow(ix,iy,22,'#ffe07a');set[item.pic](ix,iy,30,0,t)}
    oval(hx,FLOOR+20,20,5,'#00000022');pilot(hx,FLOOR+18,1.45,'heave',vx<0?-1:1)
    if(!k.part('plate')?.(hx,HY+4,78,22,false)){rect(hx-34,HY-2,68,9,base,4);rect(hx-31,HY,62,5,'#e1e4ee',2)}
    c.save();c.translate(hx,HY);c.rotate(a)
    for(let j=0;j<n;j++){const y=-12-15*j,dx=(j%2?3:-3);set[kinds[j]||0](dx,y,27,0,0)}
    c.restore()
    for(const f of fallen)set[f.pic||0](f.x,f.y,25,f.t*6,0)
    const [x,y]=top();if(abs(a)>.36&&!instant&&sin(t*24)>0){dot(x,y-16,5,ruby)}
    haul.paint(t)
    if(pics.length)for(let j=3;j>=0;j--)set[(next+j)%set.length](530+j*15,FLOOR+44-(j%2)*9,j?21:25,.2*(j-1.5),t)
    look.front(t,true)
   }
  }
 }})

// ------------------------------------------------------------------- dive
// Hold to go down, let go to come up, and mind the air. The good things
// are always a little deeper than is comfortable.
arcadeBook.dive=k=>({id:'dive',waves:[20,21,22],goals:[300,650,1000],
 names:k.tr(['Take a breath','Jellyfish','Deeper'],['吸一口气','有水母','更深处']),
 tip:k.tr('Hold to dive, let go to come up for air. Deeper is worth more.','按住下潜，松开浮上来换气。越深分越高。'),
 goal:k.tr('Hold anywhere to swim down and let go to float up. On a keyboard, Space switches between the two. Swim into '+k.name+': the deeper it lies, the more it scores. Your air runs down under water and fills again at the top. Run out and you lose your combo and are pulled up. From the second wave jellyfish drift about: touching one stings.',
  '按住屏幕往下游，松开就浮上来。用键盘时，按空格在两者之间切换。游过去拿'+k.name+'：越深分越高。在水下空气会慢慢减少，回到水面就补满。用完会断连击，并被拉回水面。第二关起有水母漂来漂去，碰到会被蜇。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),PX=170,TOP=132,BED=326,DEEP=BED-TOP-22
  let d=0,vy=0,down=false,air=1,gasp=0,hurt=0,things=[],jellies=[],next=120,bubbles=[]
  // What lies under the water is the memory's things. They follow the diver,
  // and at the surface they go up into the boat, which fills through the run.
  // The thing that got in the way drifts where the jellyfish were.
  const pics=playPics(k),set=[k.prop,...pics],tail=trailOf(set,{size:22,gap:.12,most:8,drift:[-120,0]}),haul=haulOf(set,[[143,TOP-10]],{size:18,cols:3,most:9}),pest=k.cast?.bother
  let turn=0,hand=0
  const speed=()=>(112+14*s.wave)*min(1.3,s.speed),lasts=()=>6.6-.7*s.wave
  return {
   tap(){down=true},up(){down=false},cancel(){down=false},
   key(q){if(q===' '||q==='Enter'||q==='ArrowDown'){down=q==='ArrowDown'?true:!down;return true}if(q==='ArrowUp'){down=false;return true}return false},
   wave(){},
   step(dt){
    if(!dt)return
    const v=speed()
    hurt=max(0,hurt-dt);gasp=max(0,gasp-dt)
    const dive=down&&!gasp
    vy=cap(vy+(dive?520:-430)*dt,-150,165);d=cap(d+vy*dt,0,DEEP);if(d<=0||d>=DEEP)vy=0
    if(d>12){air-=dt/lasts();if(!instant&&s.rnd()<dt*5)bubbles.push({x:PX+14,y:TOP+d-8,t:0})}else air=min(1,air+dt*1.6)
    tail.follow(PX-22,TOP+d,dt);haul.step(dt)
    if(d<=12&&tail.count()&&(hand-=dt)<=0){hand=.13;haul.take(tail.drop(),PX,TOP+d,0)}
    if(air<=0&&!gasp){air=.02;gasp=1.3;s.slip(PX,TOP+d-30,s.tr('Out of breath!','没气了！'))}
    if((next-=v*dt)<=0){
     next=120+s.rnd()*90
     const deep=s.rnd()<.3+.1*s.wave
     things.push({x:640,d:deep?DEEP-6-s.rnd()*18:44+s.rnd()*(DEEP-90),deep,got:false,pic:deep||!pics.length?0:1+turn++%pics.length})
     if(s.wave>0&&s.rnd()<.2+.1*s.wave)jellies.push({x:640+next/2,d:60+s.rnd()*(DEEP-100),ph:s.rnd()*6,hit:false})
    }
    for(const o of things){o.x-=v*dt;if(!o.got&&abs(o.x-PX)<26&&abs(o.d-d)<26){o.got=true;tail.add(o.pic);s.add(o.deep?24:6+round(o.d/20),o.x,TOP+o.d-22,o.deep?s.tr('Deep one!','好深！'):'')}}
    for(const j of jellies){j.x-=v*.8*dt;const jd=j.d+26*sin(s.age*1.3+j.ph);if(!j.hit&&!hurt&&abs(j.x-PX)<24&&abs(jd-d)<26){j.hit=true;hurt=.9;air=max(.05,air-.2);s.slip(PX,TOP+d-30,pest?s.tr('Oops!','哎呀！'):s.tr('Stung!','被蜇了！'))}}
    things=things.filter(o=>!o.got&&o.x>-30);jellies=jellies.filter(j=>j.x>-40)
    for(const b of bubbles){b.t+=dt;b.y-=46*dt;b.x-=v*.3*dt}bubbles=bubbles.filter(b=>b.t<1.2&&b.y>TOP)
   },
   bot(){
    const v=speed(),o=things.filter(o=>o.x>PX-8&&o.x<PX+330).sort((a,b)=>a.x-b.x)[0]
    let to=o?o.d:0
    // Enough air to get there and back, or go up first.
    const back=max(d,to)/150*1.3+1.1
    if(air*lasts()<back)to=0
    for(const j of jellies)if(!j.hit&&j.x>PX-34&&j.x<PX+130){const jd=j.d+26*sin(s.age*1.3+j.ph);if(abs(jd-to)<52||(d<jd)!==(to<jd))to=d<jd?max(0,jd-70):min(DEEP,jd+70)}
    down=d<to-6
   },
   paint(t){
    look.sky(t);look.garland(t)
    if(k.p.edition===2){
     rect(0,TOP,600,BED-TOP+34,grad(TOP,BED,'#37c7d5cc','#279abaed','#1369a0ff','#174c88ff'))
     for(let j=0;j<7;j++){
      const u=j*108-70+(instant?0:6*sin(t*.68+j))
      poly('#c8fffa19',u,TOP,u+26+j%3*14,TOP,u+127,BED,u+51,BED)
      rect(u+24,TOP+13+j%3*6,20,2,'#c8fffa66',1)
     }
    }else{rect(0,TOP,600,BED-TOP+34,'#3d8fd1');for(let j=0;j<5;j++)rect(0,TOP+j*42,600,42,['#58a9e0','#4c9bd6','#418dcb','#377fbf','#2e71b2'][j])}
    for(let j=0;j<9;j++){const x=((j*80-s.age*speed())%720+720)%720-60;oval(x,TOP+2,34,5,'#bfe3fa')}
    rect(0,BED,600,34,base);rect(0,BED+3,600,31,'#e8cf9a')
    for(let j=0;j<8;j++){const x=((j*90-s.age*speed())%720+720)%720-60,sw=instant?0:6*sin(t*1.6+j);line(x,BED+2,x+sw,BED-26,'#3aa37a',5);line(x+12,BED+2,x+12-sw,BED-18,'#57c08f',4)}
    // The boat waits at the top with whoever stayed dry.
    pilot(110,TOP-6,1.05,d>12?'idle':'cheer',1,true)
    if(!k.part('boat')?.(110,TOP-1,104,30,false)){poly(base,70,TOP-12,150,TOP-12,138,TOP+8,82,TOP+8);poly('#c9774e',74,TOP-9,146,TOP-9,136,TOP+5,84,TOP+5)}
    haul.paint(t)
    for(const o of things){glow(o.x,TOP+o.d,o.deep?28:22,o.deep?'#ffe07a':'#bfe3fa');set[o.pic](o.x,TOP+o.d+(instant?0:2*sin(t*3+o.x*.05)),o.deep?34:30,0,t)}
    for(const j of jellies){
     const y=TOP+j.d+26*sin(s.age*1.3+j.ph),x=j.x
     if(pest){dot(x,y,21,'#e74e6533');pest.draw(x,y,38,instant?0:.12*sin(t*3+j.ph),t);continue}
     for(let q=-2;q<=2;q++)line(x+q*5,y+4,x+q*5+(instant?0:3*sin(t*5+q)),y+24,'#f7b6d8',2.5)
     oval(x,y,17,13,base);oval(x,y,14.5,10.5,'#f48fc0');oval(x-5,y-4,4,3,'#ffffffaa');rect(x-17,y+1,34,6,'#3d8fd100',0)
    }
    for(const b of bubbles)dot(b.x,b.y,2.5+b.t*2,'#ffffff88')
    tail.paint(t)
    const y=TOP+d
    if(!(hurt&&!instant&&sin(t*40)>0)){c.save();c.translate(PX,y);c.rotate(cap(vy/260,-.5,.55)+ (d>12?.9:0));pilot(0,22,1.1,d>12?'jump':'idle',1);c.restore()}
    // Air, where the eye already is.
    const w=54;rect(PX-w/2-3,y-52,w+6,12,base,5);rect(PX-w/2,y-49,w,6,'#ffffff33',3);rect(PX-w/2,y-49,w*cap(air,0,1),6,air<.3?ruby:'#9be4f7',3)
    if(air<.3&&d>12&&!instant&&sin(t*14)>0)fitInk(s.tr('Air!','换气！'),PX,y-64,60,13,milk)
    look.front(t,true)
   }
  }
 }})

// ------------------------------------------------------------------- herd
// They run from you, so get behind them. Walk them through the gate before
// they wander off the other way.
arcadeBook.herd=k=>({id:'herd',waves:[20,21,22],goals:[200,400,600],hover:true,
 names:k.tr(['Through the gate','More of them','They scatter'],['赶进门里','越来越多','四处乱跑']),
 tip:k.tr('They run away from you. Get behind '+k.name+' and walk it through the gate.',k.name+'会躲着你跑。绕到它后面，把它赶进门里。'),
 goal:k.tr('Move the pointer or drag, or use the arrow keys, to walk. Each '+k.name+' runs away from you, so get on the far side of it and walk it to the gate in the fence on the right. Every one through the gate scores, and two close together score more. Leave one alone and it wanders off to the left, which costs your combo. Later waves bring more of them, and they are quicker.',
  '移动鼠标、拖动，或用方向键来走动。'+k.name+'会躲着你跑，所以要绕到它的另一边，把它赶向右边栅栏上的门。每赶进一个得分，接连赶进两个分更高。不管它的话，它会慢慢往左走丢，会断连击。后面几关数量更多，跑得也更快。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),TOP=132,BED=332,FX=486,GA=186,GB=278
  let px=250,py=230,tx=250,ty=230,face=1,herd=[],wait=.4,last=-9,inPen=[]
  // What runs loose on the field is the memory's things, one after another, and the pen fills with them.
  const target=k.flock?.count||0
  const set=target?[k.prop]:[k.prop,...playPics(k)];let turn=0
  const many=()=>target?target-inPen.length:2+s.wave,quick=()=>(1+.14*s.wave)*min(1.25,s.speed)
  function fresh(){herd.push({x:190+s.rnd()*170,y:TOP+26+s.rnd()*(BED-TOP-52),vx:0,vy:0,ph:s.rnd()*6,t:0,pic:turn++%set.length})}
  if(target)for(let j=0;j<target;j++)fresh()
  let walking=false
  return {
   status(){return {delivered:inPen.length,loose:herd.length,bolted:!!(k.flock?.bolted&&inPen.length===target)}},
   finale:target?2.1:0,
   tap(x,y){walking=true;tx=cap(x,24,FX-14);ty=cap(y,TOP+8,BED-8)},move(x,y){walking=true;tx=cap(x,24,FX-14);ty=cap(y,TOP+8,BED-8)},
   key(q){const d={ArrowLeft:[-46,0],ArrowRight:[46,0],ArrowUp:[0,-46],ArrowDown:[0,46],a:[-46,0],d:[46,0],w:[0,-46],s:[0,46]}[q];if(!d)return false;walking=true;tx=cap(px+d[0],24,FX-14);ty=cap(py+d[1],TOP+8,BED-8);return true},
   wave(){wait=min(wait,.4)},
   step(dt){
    if(!dt||target&&(!walking||inPen.length>=target))return
    const dx=tx-px,dy=ty-py,far=Math.hypot(dx,dy),go=min(far,265*dt);if(far>1){px+=dx/far*go;py+=dy/far*go;if(abs(dx)>2)face=dx>0?1:-1}
    if(herd.length<many()&&(wait-=dt)<=0){fresh();wait=.7-.15*s.wave}
    for(const a of herd){
     a.t+=dt
     const ex=a.x-px,ey=a.y-py,near=Math.hypot(ex,ey)||1,scare=cap((92-near)/92,0,1)
     // Run from the player, otherwise drift for the far side of the field.
     const wx=-(6+2*s.wave)+12*sin(s.age*.9+a.ph),wy=16*cos(s.age*.7+a.ph*2)
     const gx=scare?ex/near*(60+150*scare)*quick():wx,gy=scare?ey/near*(60+150*scare)*quick():wy
     a.vx+=(gx-a.vx)*min(1,dt*5);a.vy+=(gy-a.vy)*min(1,dt*5)
     let nx=a.x+a.vx*dt,ny=cap(a.y+a.vy*dt,TOP+10,BED-10)
     if(nx>FX-12&&!(ny>GA+8&&ny<GB-8)&&a.x<=FX-12){nx=FX-12;a.vx=0}
     a.x=nx;a.y=ny
     if(target&&a.x>FX+10){
      a.gone=true
      inPen.push({y:220+35*floor(inPen.length/2),ph:inPen.length%2*2.5,pic:0})
      if(inPen.length===target){
       s.add(s.age<8+7*target?490:s.age<14+8*target?360:210,435,145)
       s.finishWave()
      }else s.note(454,145,inPen.length+' / '+target,sun)
     }else if(target&&a.x<60){a.x=60;a.vx=max(0,a.vx)}
     else if(a.x>FX+10){a.gone=true;const pair=s.age-last<2.2;last=s.age;s.add(pair?30:20,FX-8,a.y-24,pair?s.tr('Two together!','连着两个！'):'');inPen.push({y:a.y,ph:a.ph,pic:a.pic});if(inPen.length>12)inPen.shift()}
     else if(a.x<10){a.gone=true;s.slip(30,a.y-20,s.tr('It wandered off','走丢了'))}
    }
    herd=herd.filter(a=>!a.gone)
   },
   bot(){
    // The one about to wander off first, otherwise the one nearest the gate.
    walking=true
    const a=herd.filter(o=>o.x<120).sort((p,q)=>p.x-q.x)[0]||herd.slice().sort((p,q)=>q.x-p.x)[0]
    if(!a){tx=300;ty=230;return}
    const mid=(GA+GB)/2,close=a.x>FX-80,gx=close?FX+24:FX-70,gy=close?cap(a.y,GA+18,GB-18):mid
    const ux=gx-a.x,uy=gy-a.y,u=Math.hypot(ux,uy)||1,nx=ux/u,ny=uy/u
    const rx=px-a.x,ry=py-a.y,along=rx*nx+ry*ny,side=rx*-ny+ry*nx
    let qx,qy
    // In front of it or beside it: walk round, well clear. Behind it: lean in.
    if(along>-14){const k2=side>=0?1:-1;qx=a.x-ny*k2*74-nx*30;qy=a.y+nx*k2*74-ny*30}
    else if(abs(side)>22){qx=a.x-nx*46;qy=a.y-ny*46}
    else{qx=a.x-nx*24;qy=a.y-ny*24}
    tx=cap(qx,24,FX-14);ty=cap(qy,TOP+8,BED-8)
   },
   paint(t){
    if(target)k.yard(c,t)
    else{look.sky(t);look.garland(t);look.ground(t,TOP-6)}
    const meadow=k.p.edition===2
    rect(0,TOP,600,BED-TOP+30,meadow?grad(TOP,BED+30,'#81ce8480','#63b57cb5','#4c925fe0'):'#8fd18a')
    for(let j=0;j<14;j++){const x=(j*83)%600,y=TOP+14+(j*47)%(BED-TOP-20);rect(x,y,14,4,'#7cc47a',2);rect(x+6,y-5,4,5,'#7cc47a',2)}
    // The pen and its gate.
    rect(FX+6,TOP,114,BED-TOP+30,meadow?'#bdd97e8a':'#a6dba0')
    for(const o of inPen)if(target)k.companion(FX+34+(o.ph*17)%60,o.y+12,.66,t,-1)
    else set[o.pic](FX+34+(o.ph*17)%60,cap(o.y,TOP+20,BED-14),26,0,t)
    for(const [a,b] of [[TOP-4,GA],[GB,BED+8]]){rect(FX-5,a,10,b-a,base,3);rect(FX-2.5,a+2,5,b-a-4,'#d9a066',2);for(let y=a+10;y<b-4;y+=22)rect(FX-9,y,18,5,base,2)}
    rect(FX-9,GA-12,18,14,base,4);rect(FX-6,GA-9,12,8,sun,3);rect(FX-9,GB-2,18,14,base,4);rect(FX-6,GB+1,12,8,sun,3)
    if(target&&inPen.length===target&&k.flock.bolted){
     for(let j=0;j<4;j++){rect(FX-14,GA+j*23,28,24,base,3);rect(FX-11,GA+3+j*23,22,18,'#e19c67',2)}
     rect(FX-21,225,42,16,base,3);rect(FX-17,228,34,9,sun)
    }else poly('#ffffff55',FX-40,(GA+GB)/2-10,FX-40,(GA+GB)/2+10,FX-20,(GA+GB)/2)
    const all=[...herd.map(a=>({y:a.y,draw:()=>{const run=Math.hypot(a.vx,a.vy)>40;oval(a.x,a.y+11,13,4,'#00000022');if(target)k.companion(a.x,a.y+12,.74,t,a.vx<0?-1:1,run);else set[a.pic](a.x,a.y-(run&&!instant?abs(3*sin(t*16+a.ph)):0),32,0,t);if(a.x<70&&!instant&&sin(t*10)>0)fitInk('!',a.x,a.y-26,14,16,ruby)}})),
     {y:py,draw:()=>{oval(px,py+12,15,4.5,'#00000022');pilot(px,py+12,1.15,Math.hypot(tx-px,ty-py)>6?'run':'idle',face)}}]
    for(const o of all.sort((a,b)=>a.y-b.y))o.draw()
    pilot(FX+62,TOP+60,1.1,s.joy>.4?'cheer':'idle',-1,true)
    look.front(t,true)
   }
  }
 }})

// ------------------------------------------------------------------- tend
// Several pots, each drying at its own speed. Too little and it wilts, too
// much and it drowns: keep them all in the green and they flower.
arcadeBook.tend=k=>({id:k.garden?'memoryGarden':'tend',ownSet:!!k.garden,showHeader:!!k.garden,
 artScope:k.garden?.local?'local':k.garden?.leaves?'stage':'all',cameo:k.garden?.cameo,
 // One pot can bloom 14 times in 63 seconds. With combo bonuses even
 // a perfect run stops at 755 points. Leave room for one late watering.
 waves:[20,21,22],goals:k.garden?.count===1?[165,410,575]:k.garden?[165,410,760].map(n=>n*k.garden.count):[800,2000,3600],
 names:k.garden?.names||k.tr(['Three pots','A hot spell','Then it rains'],['三个花盆','天气变热','又下雨了']),
 tip:k.garden?.tip||k.tr('Tap a pot to water it. Keep every pot in the green: not dry, not drowned.','点花盆给它浇水。让每一盆都保持在绿色范围：不能干，也不能淹。'),
 goal:k.garden?.goal||k.tr('Tap a pot, or press its number, to water it. Each pot dries at its own speed. While its gauge is in the green band it grows, and every few seconds it flowers and scores: more for each flower it already has. Let it run dry or pour in too much and it loses its flowers and your combo. From the second wave hot spells dry everything faster, and in the third a shower can top every pot up when you least want it.',
  '点花盆或按它的数字给它浇水。每一盆干得快慢不同。水位在绿色范围内它就会长，每隔几秒开一朵花并得分：已经开的花越多，分越高。干透了或浇太多，花会掉光，并断连击。第二关起天热时都干得更快，第三关的阵雨会在你最不想要的时候给每一盆加水。'),
 make(s){
  const {base,milk,sun,ruby,pool,plum}=playInk,look=dressing(k),FLOOR=306
  // Shorter retries keep a full set of opportunities to grow.
  const bloom=4.4*(k.garden&&s.left>0?s.left/20:1)
  let pots=[],can={x:300,t:0},hot=0,spell=5,rain=0,shower=7,drops=[]
  const xs=n=>k.garden?.xs()||Array.from({length:n},(_,j)=>300+(j-(n-1)/2)*min(104,420/n))
  function lay(){const n=k.garden?.count||3+s.wave,x=xs(n);pots=x.map((px,j)=>pots[j]?{...pots[j],x:px}:{x:px,m:.6,rate:.065+.05*s.rnd(),g:0,n:0,sad:0})}
  function water(j){
   const o=pots[j];if(!o)return
   can={x:o.x,t:k.garden?.slow?.57:.35}
   if(k.garden?.slow){o.pour=(o.pour||0)+.31;return}
   o.m+=.34
   if(o.m>1.02){o.m=.62;o.g=0;o.n=0;o.sad=1;s.slip(o.x,FLOOR-120,k.garden?.full||s.tr('Too much water!','浇太多了！'))}
  }
  lay()
  return {
   status(){return {count:pots.length,plants:pots.map(o=>({x:o.x,level:o.n,moisture:o.m})),facts:k.garden?.facts}},
   tap(x){const j=pots.map((o,j)=>[abs(o.x-x),j]).sort((a,b)=>a[0]-b[0])[0];if(j&&j[0]<46)water(j[1])},
   key(q){if(!/^[1-5]$/.test(q))return false;water(+q-1);return true},
   wave(){lay();spell=3+s.rnd()*2;shower=4+s.rnd()*3},
   step(dt){
    if(!dt)return
    can.t=max(0,can.t-dt);hot=max(0,hot-dt);rain=max(0,rain-dt)
    if(!k.garden&&s.wave>0&&(spell-=dt)<=0){spell=6+s.rnd()*3;hot=3;s.note(300,96,s.tr('Hot spell!','天热了！'),sun)}
    if(!k.garden&&s.wave>1&&(shower-=dt)<=0){shower=7+s.rnd()*4;rain=1;for(const o of pots)o.m+=.2;s.note(300,120,s.tr('A shower!','下雨了！'),milk);for(const o of pots)if(o.m>1.02){o.m=.62;o.g=0;o.n=0;o.sad=1;s.slip(o.x,FLOOR-120,s.tr('Flooded!','淹了！'))}}
    for(const o of pots){
     o.sad=max(0,o.sad-dt)
     if(o.pour>0){
      const step=min(o.pour,dt*.54)
      o.pour-=step;o.m+=step
      if(o.m>1.02){o.m=.62;o.pour=0;o.g=0;o.n=0;o.sad=1;s.slip(o.x,FLOOR-120,k.garden.full)}
     }
     o.m-=o.rate*(1+(k.garden?.16:.1)*s.wave)*(hot?1.7:1)*min(1.3,s.speed)*dt
     if(o.m<=0){o.m=.45;o.g=0;o.n=0;o.sad=1;s.slip(o.x,FLOOR-120,k.garden?.wilt||s.tr('It wilted','蔫了'));continue}
     if(o.m>.35&&o.m<.85&&(o.g+=dt/bloom)>=1){o.g=0;s.add(10+3*o.n,o.x,FLOOR-130-10*o.n,o.n>2?k.garden?.grow||s.tr('In full flower!','开满了！'):'');o.n=min(5,o.n+1)}
    }
    if(rain&&!instant&&s.rnd()<dt*40)drops.push({x:s.rnd()*600,y:70,t:0})
    for(const d of drops){d.t+=dt;d.y+=420*dt}drops=drops.filter(d=>d.y<FLOOR)
   },
   bot(){
    // The thirstiest first, and never into the top of the band.
    const j=pots.map((o,j)=>[o.m,j]).sort((a,b)=>a[0]-b[0])[0]
    if(j&&j[0]<(s.wave>1?.38:.44)&&can.t<=0)water(j[1])
   },
   paint(t){
    if(k.garden)k.garden.background(t)
    else{look.sky(t);look.garland(t);look.ground(t,FLOOR);look.crowd(t,FLOOR-6,s.joy,0,600)}
    if(hot){glow(520,96,60,'#ffd35a');dot(520,96,22,base);dot(520,96,19,sun)}
    pilot(40,FLOOR+18,1.35,s.joy>.5?'cheer':'idle',1);pilot(560,FLOOR+18,1.35,can.t>0?'heave':'idle',-1,true)
    rect(28,FLOOR+2,544,10,base,4);rect(31,FLOOR+4,538,5,'#b9744e',2)
    pots.forEach((o,j)=>{
     const x=o.x,y=FLOOR+2,h=34+9*o.n,droop=o.sad>0||o.m<.2
     if(k.garden?.leaves)k.garden.herb(x,y,j,o.n,droop,t)
     else{
     // stem and flowers
     line(x,y-30,x+(droop?10:0),y-30-h,'#3aa37a',5)
     for(let q=0;q<max(1,o.n);q++){const fy=y-34-h+q*14,fx=x+(droop?10:0)+(q%2?11:-11)*(q>0?1:0);if(o.n===0){oval(fx,fy+4,7,4,'#57c08f')}else k.prop(fx,fy,22,0,t)}
     if(o.g>0&&o.n<5)dot(x+(droop?10:0),y-34-h-8,3+4*o.g,'#ffd6e8')
     }
     // pot
     if(k.garden?.leaves)k.garden.pot(x,y,j)
     else if(!k.part('flowerpot')?.(x,y-18,62,44)){poly(base,x-27,y-34,x+27,y-34,x+20,y+1,x-20,y+1);poly('#d98a5b',x-23,y-31,x+23,y-31,x+17,y-2,x-17,y-2);rect(x-29,y-38,58,9,base,4);rect(x-26,y-36,52,5,'#e7a074',2)}
     // gauge: dry at the bottom, the green band, drowned at the top
     const gx=x+34,gy=y-78,gh=74
     rect(gx-6,gy-3,12,gh+6,base,5);rect(gx-3.5,gy,7,gh,'#ffffff33',3)
     rect(gx+7,gy+gh*.15-1,7,gh*.5+2,base,2);rect(gx+8.5,gy+gh*.15+.5,4,gh*.5-1,'#62c48a',1)
     const my=gy+gh*(1-cap(o.m,0,1));rect(gx-3.5,my,7,gy+gh-my,o.m<.35?ruby:o.m>.85?plum:pool,3);rect(gx-8,my-1.5,16,3,milk,1)
     dot(x,y-14,9,base);fitInk(j+1,x,y-13,11,12,milk)
     if(o.m<.25&&!instant&&sin(t*12)>0)fitInk('!',x,y-60-h,14,18,ruby)
    })
    if(can.t>0){const x=can.x-26,y=FLOOR-150;rect(x-16,y-10,30,22,base,5);rect(x-13,y-7,24,16,pool,3);line(x+12,y-2,x+30,y+10,base,6);line(x+12,y-2,x+30,y+10,pool,3);for(let q=0;q<4;q++)dot(x+32+q*2,y+16+q*12+(instant?0:(t*200)%12),2.5,'#9be4f7')}
    for(const d of drops)line(d.x,d.y,d.x-3,d.y+12,'#bfe3fa',2)
    if(!k.garden)look.front(t,true)
   }
  }
 }})

// ------------------------------------------------------------------ drive
// Hills, a wobbly load on the roof, and one pedal.
// A ride has a destination and two moving riders. Keep the familiar slope
// controls but reserve the pickup lane for game markers, not the bicycles.
function cyclingRoute(k){
 if(k.p.edition!==2||k.p.chosenPlay)return null
 const route=k.p.journey,words=String(k.memory||''),target=String(route?.destination||'')
 const bike=route?.travel==='bike'||!route&&/\b(?:cycled|pedal(?:ed|led|ing|ling)|(?:rode|riding|on) (?:our|my|your|a|the|two) (?:mountain )?(?:bi)?cycles?|(?:rode|riding|on) (?:our|my|your|a|the|two) bikes?)\b|骑.{0,6}(?:单车|自行车)|騎.{0,6}(?:單車|自行車)/iu.test(words)
 if(!bike||route?.pursuer)return null
 const lighthouse=/\blight\s?house\b|灯塔|燈塔|\bphare\b/iu.test(target+' '+words)
 const scarf=/(?:scarf|écharpe|围巾|圍巾).{0,28}(?:handlebars?|guidon|车把|車把)|(?:handlebars?|guidon|车把|車把).{0,28}(?:scarf|écharpe|围巾|圍巾)/iu.test(words)
 const hue={red:'#ec4c50',pink:'#ff92b7',blue:'#468bea',green:'#55b489',purple:'#ac85ed',yellow:'#ffcd53',orange:'#ed8837',white:'#fff7dd',black:'#40344d',brown:'#9c5d50'}
 const color=item=>hue[item===k.item?k.color:k.bits?.find(b=>b.item===item)?.color]
 const frames=[color('bike')||'#5ab1be',color('bike')==='#ec4c50'?'#5ab1be':'#ec6854']
 const ribbon=color('scarf')||hue[words.match(/\b(red|blue|green|pink|purple|yellow|orange|white|brown|black) scarf\b/i)?.[1]?.toLowerCase()]||'#fa5654'
 const {base,milk,sun}=playInk
 function coast(t,wave,x){
  if(!lighthouse)return
  rect(0,126,600,234,grad(126,310,'#83c5c7','#275880'))
  for(let j=0;j<48;j++){
   const y=132+j*47%74,xx=((j*151-x*.036+(instant?0:6*t))%646+646)%646-32
   rect(xx,y,8+j*13%23,2,j%3?'#d1fff453':'#317da457')
  }
  c.save();c.translate(513-20*wave-16*sin(x/3200),144);c.scale(.68+.14*wave,.68+.14*wave)
  poly('#3f4a6c',-100,24,-75,8,-46,3,-19,-7,11,-6,36,3,52,2,93,24)
  poly('#6b8e83',-75,8,-22,-9,14,-8,44,4,12,2,-13,3)
  for(let j=0;j<8;j++)rect(-72+j*19,12+(j%3)*4,12,4,'#576581')
  poly(base,-17,-5,-10,-53,10,-53,17,-5)
  poly(milk,-13,-8,-7,-51,7,-51,13,-8)
  for(const j of [0,1]){const w=9+j*2,y=-47+j*21;poly('#cc5862',-w,y,w,y,w+1,y+10,-w-1,y+10)}
  rect(-3,-19,7,13,base);rect(-14,-56,28,5,base);rect(-10,-70,20,14,base);rect(-7,-68,14,10,sun)
  poly(base,-15,-70,0,-81,15,-70);poly('#fa7466',-10,-72,0,-78,10,-72)
  const dx=instant?-1:cos(t*1.4)
  poly('#fff7a42b',0,-65,dx*176,-91,dx*176,-55,0,-60)
  glow(0,-63,22,'#fff296');rect(-4,-66,8,7,milk)
  c.restore()
 }
 function rider(cx,cy,lean,phase,rear,happy){
  c.save();c.translate(cx,cy);c.rotate(-lean)
  const tire=15,body=frames[+rear],offset=instant?0:phase/32
  for(const h of [-23,23]){
   dot(h,-tire,tire+1,base);dot(h,-tire,tire-2,'#fff2c8');dot(h,-tire,tire-4,'#5a5971')
   for(let j=0;j<6;j++){const a=j*PI/3+offset*2;line(h,-tire,h+11*cos(a),-tire+11*sin(a),'#d2f5ee',1.4)}
   dot(h,-tire,3,base)
  }
  const paths=[[-23,-15,-9,-34],[-23,-15,0,-15],[-9,-34,0,-15],[-9,-34,15,-34],[0,-15,15,-34],[15,-34,23,-15]]
  for(const width of [6,3])for(const piece of paths)line(...piece,width===6?base:body,width)
  line(15,-34,14,-43,base,4);line(9,-43,19,-43,base,4)
  dot(0,-15,7,base);dot(0,-15,4,sun);rect(18,-37,7,5,milk,1)
  const a=offset+(rear?PI/3:0)
  castSprites.fly(-3,-17,.79,'cycle',1,rear,null,null,{pedalX:7*cos(a),pedalY:7*sin(a),happy})
  if(scarf&&rear){
   const ty=j=>-41+4*j+2*sin(offset+j)
   for(let j=0;j<5;j++){
    const xx=18-j*4
    line(xx,ty(j),xx-4,ty(j+1),base,8);line(xx,ty(j),xx-4,ty(j+1),j===3?milk:ribbon,5)
   }
   dot(18,-42,6,base);dot(18,-42,4,ribbon)
  }
  c.restore()
 }
 function marker(x,y,z){
  star(x,y,z*.42,base);star(x,y,z*.34,sun);star(x-1,y-1,z*.18,milk)
 }
 return {coast,rider,marker,lighthouse,scarf}
}
arcadeBook.drive=k=>({id:k.cycle?'cycling':'drive',ownSet:!!k.cycle,showHeader:!!k.cycle,artScope:k.cycle?'stage':'all',waves:[19,20,21],goals:[1200,2800,4800],
 names:k.cycle?k.road?.beats||k.tr(['Pedal together','Over the hills','Last bend'],['一起出发','翻过小山','最后一个弯']):k.road?.beats||k.tr(['Open road','Big hills','Full send'],['上路了','大坡来了','油门到底']),
 tip:k.cycle?k.tr('Hold to pedal. Release in the air to land on both wheels.','按住踩踏板，腾空时松手，双轮落地。'):k.tr('Hold to drive. Let go in the air to land flat. Jumps and flips pay!','按住踩油门，空中松手才能平稳落地。飞跃和翻转有加分！'),
 goal:k.cycle?k.tr('Pedal over the hills together. Hold to speed up and lean back. Release to level out. Collect stars and land on both wheels. On a keyboard, press Right to pedal or Left to coast.',
  '一起骑过山坡。按住加速后仰，松开调整车身，收集星星，双轮落地。键盘按右键踩踏，左键滑行。'):k.tr('Hold to accelerate and lean back, let go to coast and lean forward. Fly off the hills for air time, land on your wheels, and pick up '+k.name+' on the way. On a keyboard, press the right arrow for gas and the left arrow to ease off.','按住加速并后仰，松开滑行并前倾。从坡上飞起来有滞空分，用轮子落地，沿路捡'+k.name+'。用键盘时，右键加油，左键松开。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,look=dressing(k),seed=k.arrangement%50,picks=k.cycle?[k.cycle.marker]:[k.prop,...playPics(k)];let camera=0,picked=0,x=0,y=0,vx=70,vy=0,a=0,va=0,air3=0,gas=false,spin=0,items=[],nextItem=260,hurt=0,puffs=[],best=0
  const hill=q=>{const amp=.62+.3*min(2,q/2600);return 66*sin(q*.0062+seed)*amp+30*sin(q*.0137+1.7*seed)*amp+9*sin(q*.031)},slope=q=>(hill(q+4)-hill(q-4))/8
  return {status(){return {cycling:!!k.cycle,lighthouse:!!k.cycle?.lighthouse,scarf:!!k.cycle?.scarf,pedaling:gas,x,air:air3}},tap(){gas=true},up(){gas=false},cancel(){gas=false},key(q){if(q==='ArrowRight'||q==='ArrowUp'||q===' ')gas=!gas||q!==' ';else if(q==='ArrowLeft'||q==='ArrowDown')gas=false;else return false;return true},wave(){},
   step(dt){
    if(!dt)return
    const h=dt/2;hurt=max(0,hurt-dt)
    for(let j=0;j<2;j++){
     const g=hill(x),m=slope(x),ground=air3<=0
     if(ground){const push=gas?265:-34,along=push-m*330;vx+=along*h/(1+m*m);vx*=1-h*.36;vx=cap(vx,-30,365+22*s.wave);x+=vx*h;const g2=hill(x),climb=(g2-g)/h;y=g2;va=0;a=mix(a,Math.atan(slope(x)),min(1,h*15));if(climb<vy-265*h*2.2&&vx>120){air3=.001;y=g+vy*h;va=gas?.9:-.3;spin=0}else vy=climb}
     else{air3+=h;vy-=430*h;x+=vx*h;y+=vy*h;va+=(gas?5.2:-3.6)*h;va*=1-h*.5;a+=va*h;spin+=va*h
      if(y<=hill(x)){y=hill(x);const flat=((a-Math.atan(slope(x)))%(2*PI)+3*PI)%(2*PI)-PI,turns=round(abs(spin)/(2*PI))
       if(abs(flat)<.95){if(air3>.42){const v=round(air3*16);s.add(v+turns*45,300,150,turns?s.tr('Flip! ','翻转！'):air3>1?s.tr('Big air! ','大飞跃！'):s.tr('Air ','滞空'))}a=Math.atan(slope(x));vx*=abs(flat)>.55?.72:1;if(abs(flat)<.16&&air3>.42)s.bonus(8,230,210,s.tr('Smooth landing','平稳落地'))}
       else{hurt=1;s.slip(230,190,s.tr('Oof!','翻车了！'));vx=60;a=Math.atan(slope(x))}
       for(let n=0;n<6;n++)puffs.push({x:x+(n-3)*9,y,t:0});air3=0;vy=slope(x)*vx;va=0;spin=0}}
    }
    if(k.cycle){
     // Frame both riders at crests and dips. Cushion the motion and keep a
     // margin for the wheels even when a long jump separates them.
     const trailing=hill(x-83),low=min(y,trailing),high=max(y,trailing)
     const desired=(y+trailing)*.5-6
     camera=min(low+59,max(high-147,instant?desired:mix(camera,desired,min(1,dt*7))))
    }
    if(x>nextItem){for(let j=0;j<4;j++){const h=30+(s.rnd()<.4?56:0),big=j===3&&s.rnd()<.3;items.push({x:nextItem+520+j*46,h,big,pic:big?0:picked++%picks.length})}nextItem+=330+s.rnd()*150}
    for(const o of items){const dx=o.x-x,dy=hill(o.x)+o.h-(y+26);if(!o.got&&abs(dx)<38&&abs(dy)<40){o.got=true;s.add(o.big?30:9,170+dx,Y(hill(o.x)+o.h)-12,o.big?s.tr('Golden','金色的'):'')}}
    items=items.filter(o=>!o.got&&o.x>x-260);if(x>best+400){best=x;s.score+=5}
    if(gas&&air3<=0&&s.rnd()<.4)puffs.push({x:x-34,y:y+3,t:0});for(const p of puffs)p.t+=dt;puffs=puffs.filter(p=>p.t<.5)
   },
   bot(){const flat=a-Math.atan(slope(x+vx*.25));gas=air3>0?flat<-.05:true},
   paint(t){
    k.road?.panorama?.(x/118,s.wave);if(k.road)rect(0,126,600,234,grad(126,300,'#6a5a9a','#8a5a7a'));look.sky(t);if(!k.cycle?.lighthouse)look.garland(t)
    for(const [f,h0,col] of [[.12,205,'#5b4a86aa'],[.28,236,'#4a3b70cc']]){c.beginPath();c.moveTo(0,360);for(let q=0;q<=600;q+=20)c.lineTo(q,h0-28*sin((q+x*f)*.011+seed)-13*sin((q+x*f)*.027));c.lineTo(600,360);c.closePath();c.fillStyle=col;c.fill()}
    k.cycle?.coast(t,s.wave,x)
    if(!k.cycle?.lighthouse)for(let j=0;j<22;j++){const q=((j*61-x*.2)%1342+1342)%1342-60;if(q>620)continue;const h0=18+(j*37)%34,b=262-13*sin((q+x*.2)*.011);rect(q,b-h0,30,h0+60,'#352a5e');for(let n=0;n<6;n++)if((j+n*3)%4)rect(q+5+(n%3)*8,b-h0+6+floor(n/3)*10,4,5,'#ffcf7dcc')}
    if(!k.cycle?.lighthouse)for(let j=0;j<7;j++){const q=((j*131-x*.5)%917+917)%917-120;if(q<650){const y2=250-18*sin((q+x*.5)*.01);j%3?setPieces.bush(q,y2+12,.8,j%3):setPieces.lamp(q,y2+18,.7)}}
    const path=()=>{c.beginPath();c.moveTo(-5,365);for(let q=-5;q<=605;q+=6)c.lineTo(q,Y(hill(x+q-170)));c.lineTo(605,365);c.closePath()}
    path();c.fillStyle=['#8a5a5e','#6d6a90','#7a5a80'][seed%3];c.fill();c.save();path();c.clip();for(let j=0;j<40;j++){const w=floor((x-190)/27)+j,q=w*27-x+170,y2=Y(hill(w*27))+22+((w*47)%60+60)%60;rect(q,y2,12+w%3*4,4,'#00000022',2)}c.restore()
    for(const [w,col,o] of [[13,base,0],[8,{nature:'#7fc98a',water:'#f3d9a0',inside:'#e4a878'}[look.kind]||'#c9b2c9',0],[2.4,'#ffffff77',-3]]){c.beginPath();for(let q=-5;q<=605;q+=6){const y2=Y(hill(x+q-170))+o;q<0?c.moveTo(q,y2):c.lineTo(q,y2)}c.lineWidth=w;c.strokeStyle=col;c.stroke()}
    for(let j=0;j<16;j++){const w=floor((x-200)/52)+j,q=w*52-x+170,y2=Y(hill(w*52));const z=((w*7+seed)%9+9)%9;if(z<2&&!k.cycle&&k.sceneExtras?.crowd!==false)folk(q,y2-2,.76,w+99,t,s.joy);else if(z===3&&!k.cycle&&!k.sceneExtras)setPieces.pot(q,y2,.6,w);else if(z<6)setPieces.grass(q,y2+2,.7,((w%20)+20)%20)}
    for(const o of items){const q=o.x-x+170,y2=Y(hill(o.x)+o.h);if(q>-30&&q<630){glow(q,y2,o.big?34:20,'#ffe07a');picks[o.pic](q,y2+(instant?0:2*sin(t*4+q*.05)),o.big?40:31)}}
    for(const p of puffs)dot(p.x-x+170,Y(p.y)-12*p.t*2,(4+9*p.t)*(1-p.t),'#fff3dc99')
    if(k.cycle){
     const delay=83,back=x-delay
     k.cycle.rider(170-delay,Y(hill(back)),Math.atan(slope(back)),back,true,s.joy>.45)
     k.cycle.rider(170,Y(y),a,x,false,s.joy>.45)
    }else{
    c.save();c.translate(170,Y(y)-13);c.rotate(-a);if(hurt&&!instant)c.translate(3*sin(t*50),0)
    for(const d of [-1,1])pilot(d*17-4,-10,.8,air3>.2||s.joy>.5?'cheer':'idle',1,d<0)
    rect(-42,-20,84,24,base,9);rect(-39,-17,78,18,'#e8505f',7);rect(-39,-17,78,5,'#ff9aa0',4);rect(24,-13,13,8,sun,3);rect(-46,-6,92,9,base,4);rect(-43,-4,86,5,'#a93348',2);k.prop(-32,-32+(instant?0:abs(sin(x*.05))*3),25)
    for(const d of [-1,1]){dot(d*25,4,13,base);dot(d*25,4,8.5,'#fbe3c4');for(let j=0;j<3;j++)line(d*25,4,d*25+8*cos(x*.09+j*2.1),4+8*sin(x*.09+j*2.1),'#a5785c',2)}c.restore()
    }
    if(air3>.4){const m=air3.toFixed(1)+' s';fitInk(m,170,Y(y)-92,80,20,sun)}
    // One pedal, always under the thumb.
    rect(520,300,66,50,base,13);rect(524,(gas?308:304),58,40,gas?'#3fa35f':'#7fd08d',10);fitInk(k.cycle?s.tr('Pedal','踩踏'):s.tr('Gas','油门'),553,gas?329:325,48,17,milk)
   }}
  function Y(v){return 268-v+(camera)}
 }})

// -------------------------------------------------------------------- ski
// Downhill, always faster. Gates are worth more when you cut them close.
arcadeBook.ski=k=>({id:'ski',waves:[17,18,20],goals:[1800,3800,6200],hover:true,
 names:k.tr(['Fresh run','Tighter gates','Black slope'],['新雪开滑','门变窄了','黑道']),
 tip:k.tr('Slide left and right to go through the gates. Dodge the trees, hit the ramps!','左右滑动穿过旗门。躲开树，冲上跳台！'),
 goal:k.tr('Move left and right with your finger, mouse or arrow keys. Pass between the flags, avoid trees and rocks, and grab '+k.name+'. Ramps launch you over everything.','用手指、鼠标或方向键左右移动。从两面旗中间穿过，躲开树和石头，拿到'+k.name+'。跳台能让你飞过所有东西。'),
 make(s){
  const {base,milk,sun,ruby,pool}=playInk,snow=!['water','inside'].includes(sceneKind(k.p.scene))||k.p.illustration?.sky==='snow',wet=sceneKind(k.p.scene)==='water'&&k.p.illustration?.sky!=='snow';let x=300,goal=300,vx=0,things=[],next=0,lane=300,jump=0,hurt=0,run=0,trail=[]
  // What is picked up on the way down is the memory's things, one after another.
  const picks=[k.prop,...playPics(k)];let picked=0
  const v=()=>(178+32*s.wave)*min(1.45,s.speed)*(hurt>0?.45:1)*(jump>0?1.18:1)
  function lay(){
   const r=s.rnd();lane=cap(lane+(s.rnd()-.5)*(210+40*s.wave),110,490)
   if(r<.52)things.push({kind:'gate',x:lane,w:56-7*s.wave,y:380});else if(r<.64)things.push({kind:'ramp',x:lane,y:380});else for(let j=0;j<4;j++){const big=j===3&&s.rnd()<.3;things.push({kind:'item',x:lane+22*sin(j*1.1),y:380+j*30,big,pic:big?0:picked++%picks.length})}
   for(let j=0;j<3+s.wave;j++){const X=20+s.rnd()*560;if(abs(X-lane)>68)things.push({kind:s.rnd()<.7?'tree':'rock',x:X,y:380+s.rnd()*90,s:.8+s.rnd()*.4})}
   next=112-6*s.wave
  }
  return {tap(a){goal=a},move(a){goal=a},aim(a){goal=a},key(q){if(q==='ArrowLeft')goal=cap(x-95,20,580);else if(q==='ArrowRight')goal=cap(x+95,20,580);else if(q==='ArrowDown'||q===' ')goal=x;else return false;return true},wave(){},
   step(dt){
    if(!dt)return
    const d=v()*dt;run+=d;next-=d;if(next<=0)lay();hurt=max(0,hurt-dt);jump=max(0,jump-dt);vx=mix(vx,cap((goal-x)*6.5,-330,330),min(1,dt*9));x=cap(x+vx*dt,16,584)
    for(const o of things){const was=o.y;o.y-=d
     if(o.kind==='gate'&&was>=150&&o.y<150){const e=abs(x-o.x);if(e<o.w){const close2=e>o.w-15;o.ok=true;s.add(close2?20:13,o.x,130,close2?s.tr('So close!','擦边过！'):'')}else{o.no=true;s.combo=max(0,s.combo-3);s.note(o.x,132,s.tr('Missed gate','漏了门'),'#ffb1a6')}}
     else if(o.kind==='item'&&!o.got&&abs(o.y-150)<26&&abs(o.x-x)<30){o.got=true;s.add(o.big?32:9,o.x,132,o.big?s.tr('Golden','金色的'):'')}
     else if(o.kind==='ramp'&&!o.got&&abs(o.y-150)<18&&abs(o.x-x)<36&&!jump){o.got=true;jump=1;s.bonus(12,x,120,s.tr('Whee!','飞起来了！'))}
     else if((o.kind==='tree'||o.kind==='rock')&&!jump&&!hurt&&abs(o.y-150)<15&&abs(o.x-x)<21*o.s){hurt=.8;o.hit=true;s.slip(x,120,s.tr('Bonk!','撞上了！'));goal=x+(x>o.x?70:-70)}
     else if((o.kind==='tree'||o.kind==='rock')&&was>=150&&o.y<150&&!jump&&!hurt&&abs(o.x-x)<36*o.s)s.bonus(6,x,124,s.tr('Close!','好险！'))}
    things=things.filter(o=>o.y>30&&!(o.got&&o.kind==='item'));trail.push([x,run]);if(trail.length>50)trail.shift()
   },
   bot(){const o=things.filter(o=>o.y>158&&['gate','item','ramp'].includes(o.kind)&&!o.got).sort((a,b)=>a.y-b.y)[0];let to=o?o.x:300;for(const b of things)if((b.kind==='tree'||b.kind==='rock')&&b.y>150&&b.y<255&&abs(b.x-to)<34)to+=b.x>to?-42:42;goal=to},
   paint(t){
    const [ground,shade,line2]=wet?['#4aa3c4','#3b86ad','#bdeffa']:snow?['#eef4fb','#cfdef0','#b4c8e2']:['#f0d3a2','#dfb684','#c99a6b']
    if(k.p.edition===2){
     rect(29,50,542,310,grad(50,360,ground+'82',ground+'dc',ground+'ed'))
     for(const u of [28,572])rect(u-6,50,12,310,shade+'b8')
    }else rect(0,50,600,310,ground)
    for(let j=0;j<38;j++){const y=((j*37-run)%370+370)%370+45,X=(j*157)%600;oval(X,y,34+j%4*9,7,shade+'99')}for(let j=0;j<26;j++){const y=((j*59-run)%380+380)%380+42;rect((j*211)%600,y,3,12,line2,1)}
    for(let j=1;j<trail.length;j++){const [a,p]=trail[j-1],[b,q]=trail[j],y1=150-(run-p),y2=150-(run-q);if(y1<46)continue;for(const d of [-6,6])line(a+d,y1,b+d,y2,line2,3)}
    // The edge of the run: a crowd behind netting, scrolling by.
    for(const d of [0,1])for(let j=0;j<8;j++){const y=((j*52-run)%416+416)%416+36;if(k.sceneExtras?.crowd!==false)folk(d?590:10,y,.8,j*7+d*31,t,s.joy);line(d?572:28,y-20,d?572:28,y+32,'#e8505f',4)}
    for(const o of things.slice().sort((a,b)=>a.y-b.y)){
     if(o.kind==='gate'){for(const d of [-1,1]){const X=o.x+d*o.w,col=o.ok?'#43c08a':o.no?'#a99ab5':d>0?'#4f8fd6':'#ef5350';rect(X-2.5,o.y-37,5,42,base,1);poly(base,X-1,o.y-39,X+d*-27,o.y-29,X-1,o.y-18);poly(col,X,o.y-36,X+d*-21,o.y-29,X,o.y-21)}if(!o.ok&&!o.no)for(let j=-2;j<=2;j++)dot(o.x+j*o.w*.33,o.y,2.6,'#ffb34d')}
     else if(o.kind==='item'){glow(o.x,o.y,o.big?36:20,'#ffd25a');picks[o.pic](o.x,o.y,o.big?42:31)}
     else if(o.kind==='ramp'){poly(base,o.x-37,o.y+15,o.x+37,o.y+15,o.x+28,o.y-13,o.x-28,o.y-13);poly('#ffb052',o.x-32,o.y+11,o.x+32,o.y+11,o.x+24,o.y-10,o.x-24,o.y-10);for(let j=0;j<2;j++){const y=o.y+4-j*9;poly(milk,o.x-9,y,o.x,y-6,o.x+9,y,o.x+9,y+4,o.x,y-2,o.x-9,y+4)}}
     else if(o.kind==='tree'&&!wet){const z=o.s*(o.hit?1+.06*sin(t*40):1);oval(o.x,o.y+4,17*z,5,'#24324e44');rect(o.x-4*z,o.y-9*z,8*z,13*z,base);for(let j=0;j<3;j++){const w=(23-j*5)*z,y=o.y-(7+j*14)*z;poly(base,o.x-w-3,y+3,o.x,y-25*z,o.x+w+3,y+3);poly('#2f7d68',o.x-w,y,o.x,y-21*z,o.x+w,y);if(snow)poly('#ffffffdd',o.x-w*.55,y-9*z,o.x,y-21*z,o.x+w*.55,y-9*z)}}
     else{oval(o.x,o.y+3,19*o.s,6,'#24324e44');poly(base,o.x-20*o.s,o.y+4,o.x-13*o.s,o.y-15*o.s,o.x+4*o.s,o.y-21*o.s,o.x+19*o.s,o.y-5*o.s,o.x+20*o.s,o.y+4);poly('#8b83a5',o.x-16*o.s,o.y+1,o.x-10*o.s,o.y-12*o.s,o.x+3*o.s,o.y-17*o.s,o.x+15*o.s,o.y-3*o.s,o.x+16*o.s,o.y+1)}
    }
    const h=jump>0?(k.p.edition===2?27:46)*sin(PI*jump):0,lean=cap(vx/330,-1,1);oval(x,156,24-h*.2,6,'#24324e55')
    for(const [ox,oy,alt] of [[-22-lean*8,-12,true],[0,0,false]]){c.save();c.translate(x+ox,154+oy-h);c.rotate(lean*.2+(hurt>.3?sin(t*30)*.25:0));if(wet){oval(0,2,25,7,base);oval(0,1,22,4.6,'#ffd064')}else for(const d of [-1,1]){line(d*7-4,3,d*7+15,6,base,5);line(d*7-4,3,d*7+15,6,alt?'#a274cf':'#ef5350',2.4)}pilot(0,1,1.02,jump>0?'cheer':hurt>.3?'jump':'idle',lean<0?-1:1,alt);c.restore()}
    if(snow)for(let j=0;j<30;j++)dot(((j*83+t*25)%620)-10,50+((j*47+t*70)%310),1.5+j%3*.6,'#ffffffcc')
   }}
 }})

// --------------------------------------------------------------- sequence
// A memory with several steps plays as several short games, back to back.
function arcadeStory(api,steps,auto){
 const actions=steps.map(({k})=>fullInk(k.action,22,11,4))
 let at=-1,run=null,card=0,total=0,stars=[],done=false
 const {base,milk,sun,plum}=playInk
 // A demonstration cycles through every action. Real players still have
 // to finish each chapter and earn its stars before the next one opens.
 function next(){at=auto?(at+1)%steps.length:at+1;if(at>=steps.length){done=true;const mean=round(stars.reduce((a,b)=>a+b,0)/stars.length);api.result?.({stars:cap(mean,1,3),score:total,best:0,top:0});api.win();return}
  const {k,spec}=steps[at],child={...api,win(){},result(r){stars[at]=r.stars;total+=r.score}};run=arcadeRun(child,k,spec,auto)
  card=auto?(instant?0:.95):1.6
  if(!auto||!instant)run.begin()
  api.say(k.action)
 }
 next()
 return {
  tap(x,y){if(card<=0)run.tap(x,y);else if(card<1.1)card=.01},move(x,y){if(card<=0)run.move(x,y)},up(x,y){if(card<=0)run.up(x,y)},key(q){if(card>0){card=.01;return true}return run.key(q)},cancel(){run.cancel()},get hover(){return run.hover},
  finished:()=>done,bot(dt){if(card<=0)run.bot(dt)},
  reviewFrame(t,index){
   // Seek the chapter on a disposable auto-run, without touching the
   // preview's positions, score, chapter progress or controls.
   if(!auto||!steps[index])return
   const {k,spec}=steps[index]
   arcadeRun(api,k,spec,true).reviewFrame(t)
  },
  draw(t,dt,elapsed=dt){
   if(auto&&run.state.age>=4.2)next()
   if(card>0){
    card-=!auto&&dt>0?min(elapsed,.25):min(dt,.05);run.draw(t,0);const {k}=steps[at]
    rect(0,0,600,360,'#241536b8');rect(88,96,424,168,base,22);rect(93,101,414,158,'#fff3dc',18);rect(93,101,414,38,'#ffe1a8',18)
    steps.forEach((_,j)=>{const x=300+(j-(steps.length-1)/2)*34;dot(x,120,14,base);dot(x,120,11,j<at?'#43cfc7':j===at?sun:'#e5c6b4');fitInk(j+1,x,121,18,16,base)})
    glow(158,200,62,'#ffd064');k.prop(158,200,78,instant?0:.08*sin(t*4));const m=actions[at]
    m.forEach((l,j)=>fitInk(l,356,200+(j-(m.length-1)/2)*26,270,23,base))
    return
   }
   run.draw(t,dt,elapsed);if(run.finished()&&!done)next()
  },solvedView(t){run.draw(t,0)}
 }
}

// ------------------------------------------------------------------ entry
// scene-art hands over the finished card and the pieces it was made from.
function remaster(card,kit){
 const {p,name,place}=kit,wheels=p.mode==='journey'&&!p.journey?.pursuer&&['road','bike'].includes(p.journey?.travel),mode=p.mode==='catalog'?p.play||'':wheels?'drive':p.mode
 if(!p.challenge||!card?.framedScene&&!card?.cameo)return card
 const zh=/[\u3400-\u9fff]/.test(name+place+(p.intro||'')),tr=(a,b)=>zh?b:a
 const to=trimLabel(String(d.to||'').trim()||tr('you','你'),9),from=trimLabel(String(d.from||'').trim()||tr('me','我'),9)
 // A pair of matching (or identically clipped) names must not leave a
 // player guessing which side belongs to whom.
 const same=to.toLowerCase()===from.toLowerCase()
 const pair=same?[tr('You','你'),tr('Me','我')]:[to,from]
 const k={...kit,item:p.item,color:p.color,zh,tr,friend:pair[1],friendOf:pair,who:kit.petName||tr(kit.thief==='cat'?'the cat':kit.thief==='dog'?'the dog':'the hand',kit.thief==='cat'?'小猫':kit.thief==='dog'?'小狗':'小手')}
 k.helperAlt=p.recovery?.helper==='sender';k.waiting=k.helperAlt?to:from
 // A joint correction also applies to the lane game when quoted evidence
 // is too weak to stage a detailed rescue. Keep one player hitbox.
 k.jointRescue=p.chosenHelper==='together'
 k.staged=!!kit.stage
 if(mode==='composed')return playMemoryScore(card,k)
 // Trips and quiet nights already speak in the sender's words.
 k.tale=['sequence','journey','vigil','drive'].includes(mode)&&(mode!=='drive'||k.road?.beats)?null:taleOf(kit.memory)
 let spec
 if(p.edition===2&&!p.chosenPlay){
  if(!['vigil','recover','mishap','sequence','share'].includes(mode))spec=petCircuit(k,k.memory)
  if(mode==='share')spec=passThePlate(k)
  if(mode==='recover')spec=memoryRescue(k)
  if(!spec&&mode==='find')spec=memorySearch(k)
  if(!spec&&(mode==='fish'||mode==='claw'))spec=rememberedAttempt(k,mode)
  k.sceneBack=t=>{
   stageArt=kit.stage||null
   try{stage(kit.g.id,t,kit.i,0,p.illustration?.sky)}finally{stageArt=null}
  }
  if(!spec&&mode==='simmer')spec=fixedGrill(k)
  if(!spec&&(mode==='kitchen'||mode==='stack'))spec=pancakeFlip(k)
  if(!spec&&mode==='tend'&&(k.garden=memoryGarden(k)))spec=arcadeBook.tend(k)
  if(!spec&&['snap','find','aim','catch','beat'].includes(mode)){
   k.cameraBackdrop=t=>stage(kit.g.id,t,kit.i,0,p.illustration?.sky)
   spec=framingGame(k)
  }
  if(!spec&&(['echo','beat','rhythm'].includes(mode)||p.id===190&&p.mode==='catalog'))spec=knockBack(k)
  if(!spec&&['stack','herd'].includes(mode)){
   const facts=memoryQuantity(k,mode)
   if(facts){
    if(mode==='stack')spec=stackVolumes(k,facts)
    else{
     k.flock=facts
     k.yard=petCircuitYard(k)
     k.companion=(x,y,z,t,dir=1,run=false)=>petCircuitArt(c).pet(x,y,z,dir,instant?0:t,run&&!instant,{animal:k.item,coat:/beagles?/i.test(k.memory)?'beagle':k.color})
     const n=facts.count,animal=k.item==='dog'?tr(n===1?'dog':'dogs','只狗'):tr(n===1?'cat':'cats','只猫')
     const tip=tr('Walk behind '+n+' '+animal+' and guide '+(n===1?'it':'them')+' through the gate on the right.','跟在'+n+animal+'后面，赶进右边的门。')
     spec={...arcadeBook.herd(k),facts,id:'smallHerd',ownSet:true,showHeader:true,artScope:'stage',noBurst:true,noRush:true,names:[''],waves:[34+9*n],
      goals:[180,340,500],tip,goal:tip+tr(' Drag or use the arrow keys to walk. Slow down as you reach the fence.','拖动或使用方向键走动。快到栅栏时走慢些。'),
      cameo(t,end=false){
       k.yard(c,t)
       const x=end?505:270
       for(let j=0;j<n;j++)k.companion(x+(j%2)*56-14,227+44*floor(j/2),.74,t,end?-1:1,!end)
       pilot(end?402:144,279,1.55,end?'cheer':'idle',1)
       for(const y of [117,266])for(let i=0;i<4;i++){rect(446,y+i*20,42,11,playInk.base,3);rect(448,y+2+i*20,38,6,'#d98e58',1)}
       if(end&&facts.bolted){rect(450,190,36,83,playInk.base,4);rect(454,193,28,77,'#d98e58');rect(446,224,44,9,playInk.sun)}
      }}
    }
   }
  }
  if(!spec&&mode==='rally')spec=sportRally(k)
  if(!spec&&['journey','drive','dash','maze','balance','beat'].includes(mode))spec=transitRide(k)
  if(!spec&&mode==='drive'&&(k.cycle=cyclingRoute(k)))spec=arcadeBook.drive(k)
  if(spec){k.tale=null;k.cast=null}
 }
 if(!spec){groundPlayArt(k);if(p.edition===2)k.sceneExtras=sceneExtras(k)}
 if(!spec&&mode==='sequence'){
  const game={collect:p.challenge.twist==='rhythm'?'catch':'find',guide:'journey',time:'beat',share:'share',mend:'repair'}
  // As in the original sequence player, the first object follows edits
  // to the main name and color. Later objects retain their own palettes.
  const steps=p.sequence?.version===2?p.sequence.steps.map((q,j)=>j?q:{...q,name:p.name,color:p.color}):null
  if(!steps||steps.some(q=>!game[q.gesture]))return card
  const parts=steps.map((step,j)=>{
   const prop=j?makeSceneInk(step.item,step.color,false)?.prop:kit.prop,own={...k,tale:null,prop,name:trimLabel(step.name,18),item:step.item,color:step.color,action:step.action,arrangement:kit.arrangement+j*31,bits:[...kit.bits,...steps.filter(q=>q!==step).map(q=>({...q,source:q.name,draw:makeSceneInk(q.item,q.color,false)?.prop}))]}
   groundPlayArt(own)
   const fallback=step.gesture==='collect'&&/^(?:find|look|spot|search)|找/iu.test(step.action)?'find':game[step.gesture]
   const kind=p.edition===2?stepMechanic(step,k.memory,fallback):fallback
   if(kind==='journey')own.road=kit.roadFor(step)
   if(!prop||kind==='journey'&&!own.road)return null
   const full=arcadeBook[kind](own),short=steps.length>2
   return {k:own,spec:{...full,id:'step'+j+full.id,waves:full.waves.slice(0,2).map(w=>round(w*(short?.55:.68))),goals:full.goals.map(g=>g*(short?.15:.2)),names:[trimLabel(step.name,18),full.names[1]]}}
  })
  if(parts.some(q=>!q))return card
  return {...card,stageArt:kit.stage||null,chapterTips:parts.map(q=>q.spec.tip),tip:p.sequence.objective,goal:parts.map((q,j)=>(j+1)+'. '+q.k.action+' · '+q.spec.tip).join(' '),timed:true,directed:true,preview:demo((api,auto)=>arcadeStory(api,parts,auto)),build:api=>arcadeStory(api,parts,false)}
 }
 if(!spec&&(!Object.hasOwn(arcadeBook,mode)||mode==='share'&&(['noodles_','popcorn','icecream','noodles'].includes(p.item)||p.edition===2&&p.item==='fries')||mode==='journey'&&!k.road||mode==='kitchen'&&!k.food||mode==='vigil'&&!k.night))return card
 if(!spec){
  if(['echo','rhythm','beat'].includes(mode))k.ensemble=memoryInstrument(k,mode,t=>{
   stageArt=kit.stage||null
   try{stage(kit.g.id,t,kit.i,0,p.illustration?.sky)}finally{stageArt=null}
   card.worldInk?.(t,true)
  })
  spec=arcadeBook[mode](k)
  if(mode==='guard'&&k.theft){
   const {lang}=k.theft
   if(lang==='es'){
    const who=k.petName||'la mascota'
    spec.tip='Toca a '+who+' o sus huellas. Evita a tu acompañante.'
    spec.goal='Toca a '+who+' o sus huellas cuando aparezcan. Si huye con la comida, toca a '+who+' para recuperarla. Con el teclado, usa el número de cada sitio.'
    spec.names=['¡Ya viene!','Más sigilo','Última ronda']
   }else if(lang==='fr'){
    const who=k.petName||'la mascotte'
    spec.tip='Touche '+who+' ou ses empreintes. Évite ton partenaire.'
    spec.goal='Touche '+who+' ou ses empreintes dès leur apparition. En cas de fuite, touche encore '+who+' pour récupérer le repas. Au clavier, utilise le numéro affiché.'
    spec.names=['Attention !','En douce','Dernière manche']
   }else{
    spec.tip=k.tr('Tap '+k.who+' or the paw prints. Avoid your friend!','点'+k.who+'或爪印，不要点到同伴！')
   }
  }
  if(k.ensemble)spec={...spec,cameo:k.ensemble.cameo,facts:k.ensemble.facts}
  if(p.edition===2){
   // First star should require purposeful input. Two and three stars
   // reward consistency even when we bring the first goal closer.
   const bands={
    catch:[2850,5100,7500],claw:[350,950,1600],find:[165,520,1250],
    stack:[90,375,890],beat:[145,570,1120],row:[130,420,970],
    recover:[120,550,1060],aim:[310,800,1420],guard:[1200,4500,8600],
    drive:[1450,3900,7800],ski:[2100,6200,11200],simmer:[1000,4500,9600],
    maze:[800,4200,8100],snap:[500,1400,2250],pour:[365,900,1580],
    match:[175,425,770],mishap:[650,1450,3050],
    journey:p.journey?.pursuer?[7900,9700,13000]:[5000,9100,13000]
   }
   if(bands[mode])spec={...spec,goals:bands[mode]}
  }
 }
 if(!spec.ownSet&&!zh&&!/^(?:the|a|an|my|our|your|his|her|their|some)\b/i.test(name)&&!/^\S+['’]s\s/u.test(name)){
  // "Catch the crooked note", but "under the Eiffel Tower": a word keeps its
  // capital only when the sender wrote it that way in the middle of a sentence.
  const said=String(kit.memory||''),named=w=>{for(let at=said.indexOf(w);at>=0;at=said.indexOf(w,at+1)){const lead=said.slice(0,at).trimEnd();if(lead&&!/[.!?…:"“‘(\n]$/u.test(lead)&&!/[\p{L}\p{N}]/u.test(said[at-1]||'')&&!/[\p{L}\p{N}]/u.test(said[at+w.length]||''))return true}return false}
  const own='the '+name.split(' ').map(w=>/^\p{Lu}\p{Ll}/u.test(w)&&!named(w)&&![d.to,d.from].some(n=>n&&String(n).trim().toLowerCase()===w.toLowerCase())?w[0].toLowerCase()+w.slice(1):w).join(' ');spec={...spec,tip:spec.tip.replaceAll(name,own).replace(/(^|[.!?] )the /g,'$1The '),goal:spec.goal.replaceAll(name,own).replace(/(^|[.!?] )the /g,'$1The ')}}
 const helper=mode==='recover'?spec.facts?.helper||(k.jointRescue?'together':k.helperAlt?'sender':'recipient'):null
 return {...card,helper,instrument:k.ensemble?.facts.instrument||'',specialist:spec.ownSet?spec.id:'',artScope:spec.artScope||(spec.ownSet?'main':'all'),cameo:spec.cameo||card.cameo,stageArt:kit.stage||null,tale:k.tale,tip:spec.tip,goal:spec.goal,timed:true,directed:true,preview:demo((api,auto)=>arcadeRun(api,k,spec,auto)),build:api=>arcadeRun(api,k,spec)}
 function demo(make){
  return ()=>{
   let run,age=0
   return (t,dt,review=false,chapter=0)=>{
    if(mode!=='sequence'&&t<2.35&&!instant&&!spec?.ownSet)return (k.ensemble?.cameo||card.cameo)(t)
    if(!run||mode!=='sequence'&&age>Math.max(26,(spec?.ownSet&&spec.waves?.[0]||0)+7)){run=make(gameAPI(),true);age=0}
    age+=dt;if(!k.road){stageArt=kit.stage||null;stage(kit.g.id,instant?0:t,kit.i,0,p.illustration?.sky);stageArt=null;card.worldInk?.(instant?0:t)}
    c.save();if(review&&run.reviewFrame)run.reviewFrame(t,chapter);else run.draw(t,dt);c.restore()
   }
  }
 }
}
}
