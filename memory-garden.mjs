// Extract quantities from the words around the plants. The number of
// rounds, the clock time and an address are not evidence for a pot count.
export function memoryGarden(k){
 if(k.p?.edition!==2||k.p?.play!=='tend'||k.p.chosenPlay)return null
 const memory=String(k.memory||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'")
 if(!/\b(?:water(?:ed|ing)?|grew|tend(?:ed|ing)?|planted|garden(?:ed|ing)?|arros\p{L}*|cultiv\p{L}*|regamos|regaste(?:is)?|regó|regaron|regué|regar|regaba\p{L}*)\b|种|種|浇|澆|灌|养|養|栽/u.test(memory))return null
 const nums={one:1,two:2,three:3,four:4,five:5,un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,一:1,两:2,兩:2,二:2,三:3,四:4,五:5}
 const number=String.raw`(?:\b(one|two|three|four|five|un|une|deux|trois|quatre|cinq|uno|una|dos|tres|cuatro|cinco|[1-5])\s+|(?<![\d十百])([一两兩二三四五1-5])\s*)`
 const objects=String.raw`(?:(?:(?:little|tiny|red|blue|green|white|flower|clay|potted|terracotta|basil|tomato|mint|herb|rose|petits?|petites?|petit[eo]s?)\s+){0,3}(?:pots?|flowerpots?|seedlings?|houseplants?|plants?|plantes?|jardinières?|macetas?|plantas?|cact(?:us(?:es)?|i))\b|(?:小|大|个|個)?(?:盆|棵|株))`
 const hits=[...memory.matchAll(new RegExp(number+objects,'gu'))]
 if(hits.length!==1||/\b(?:would|planned to|instead of|never|didn't|couldn't|wanted to|not|without|sans|jamais|pas|nunca|sin)\b|没浇|不浇|沒澆|不澆/u.test(memory.slice(Math.max(0,hits[0].index-35),hits[0].index)))return null
 const value=hits[0][1]||hits[0][2],count=nums[value]||Number(value)
 const basil=/\bbasil(?:ic)?\b|[罗羅]勒|九[层層]塔|albahaca/u.test(memory)
 const mint=/\b(?:mint|menthe|menta)\b|薄荷/u.test(memory)
 const balcony=/\b(?:balcony|balcon|balcón)\b|阳台|陽台/u.test(memory)
 const sill=/\b(?:windowsill|window sill|fenêtre|ventana)\b|窗(?:边|邊|台|臺)/u.test(memory)
 const morning=/\b(?:morning|sunrise|breakfast|matin|déjeuner|mañana|desayuno)\b|清晨|早(?:晨|上|饭|餐)|日出/u.test(memory)
 const slow=/\b(?:slowly|a little at a time|lentement|doucement|despacio)\b|慢慢|一点点|一點點/u.test(memory)
 const cactus=/\bcact(?:us(?:es)?|i)\b|仙人[掌球]/u.test(memory)
 if(cactus&&(basil||mint||/\b(?:toy|plastic|stuffed|fake|sticker|painting|pegatinas?|artificial(?:es)?)\b/.test(memory)))return null
 const kitchen=/\b(?:kitchen|cocina|cuisine)\b|厨房|廚房/.test(memory)
 const leaves=basil||mint||cactus,local=leaves&&(balcony||sill||kitchen)&&!k.stage
 const zh=k.zh||/[\u3400-\u9fff]/u.test(memory),fr=/\b(?:basilic|arros\p{L}*|plantes|notre|matin|petit déjeuner)\b/u.test(memory),es=/\b(?:macetas?|plantas?|regamos|regaste(?:is)?|regó|regaron|regué|regaba|desayuno|albahaca)\b/u.test(memory)
 const text=(a,b,c,d)=>zh?b:fr?c:es?d:a
 const tip=text('Tap a pot to water it. Keep '+(count===1?'its gauge':'all '+count+' gauges')+' in the green.','点花盆浇水，让'+count+'盆植物的水位保持在绿色范围。','Touche un pot pour l’arroser. Garde '+(count===1?'la jauge':'les '+count+' jauges')+' dans le vert.','Toca una maceta para regarla. Mantén el nivel en verde.')
 const goal=tip+' '+text('Each pot dries at its own speed. Press its number to water it with the keyboard. Wait before watering again.','每盆植物干得快慢不同。也可以按数字键浇水。水位降低后再浇。','Chaque pot sèche à son rythme. Appuie sur son numéro au clavier pour l’arroser. Attends que le niveau baisse avant de recommencer.','Cada maceta se seca a su ritmo. Pulsa su número para regarla. Espera a que el nivel baje antes de volver a regar.')
 const names=text(['First drops','Growing together','New growth'],['第一滴水','一起长大','长出新芽'],['Premières gouttes','On grandit','Nouvelles pousses'],['Primeras gotas','Creciendo','Nuevos brotes'])
 const facts={count,basil,mint,cactus,kitchen,balcony,sill,morning,slow}
 const xs=()=>Array.from({length:count},(_,j)=>300+(j-(count-1)/2)*Math.min(132,465/count))
 function background(t){
  const ink='#3e2844',light='#ffe7b3'
  const dawn=morning?['#8a95c5','#ffd0ac','#fff3bf']:['#71abc4','#b6dcd4','#f9e6b2']
  if(!local)k.sceneBack?.(t)
  if(local){
   rect(0,0,600,281,grad(0,168,dawn[0],dawn[1],dawn[2]))
   glow(145,119,94,'#fff6b5');dot(145,119,30,'#fff4bf')
   for(let band=0;band<2;band++){
    const main=band?'#80617a':'#b6919b',edge=band?'#594763':'#987688'
    for(let j=0;j<16;j++){
     const x=j*44-33+band*8,w=34+j*13%20,y=128+40*band+(j*29+band*163)%46
     rect(x,y,w,135,main);rect(x,y,w,5,edge)
     if((j+band)%4===0){rect(x+7,y-18,6,20,edge);rect(x+6,y-19,8,4,main)}
     if(j%3)poly(edge,x-4,y,x+w/2,y-13,x+w+4,y)
     for(let f=0;f<4;f++)for(let h=0;h<2;h++){
      const gx=x+7+h*16,gy=y+10+f*16
      rect(gx,gy,8,10,edge);rect(gx+2,gy+1,5,7,(j+f+h)%3?'#edd3a8':'#956b7b')
     }
    }
   }
   rect(0,202,600,80,'#5046655e')
   if(sill||kitchen){
    for(const x of [0,132,455,584]){rect(x,44,16,240,ink);rect(x+3,44,9,240,'#bf7d64');rect(x+3,44,3,240,'#ffd495')}
    poly('#fff1bc2e',0,45,88,45,284,269,182,269)
   }else{
    for(let j=0;j<16;j++){const x=j*40+2;rect(x,205,6,66,ink);rect(x+1,206,2,61,'#996970');dot(x+3,227,6,ink)}
    rect(0,197,600,12,ink);rect(0,199,600,5,'#d69775')
   }
  }
  if(local&&kitchen){
   for(const left of [0,465]){
    rect(left,45,136,237,ink)
    for(let j=0;j<5;j++)for(let i=0;i<3;i++){
     const x=left+i*44+2,y=50+j*44
     rect(x,y,43,43,'#528e87');rect(x+2,y+1,39,40,'#86b9a3')
     poly('#5d9c8e',x+21,y+5,x+38,y+21,x+21,y+37,x+5,y+21)
     dot(x+21,y+21,5,'#fae8b5')
    }
    rect(left+9,60,116,88,ink,5)
    rect(left+12,63,110,81,'#ae6453',4)
    for(let i=0;i<2;i++){
     const x=left+16+i*53
     rect(x,66,49,73,'#733f46',3);rect(x+3,69,43,67,'#c27958',3)
     rect(x+3,69,43,4,'#f0a26a');dot(x+38-i*27,123,5,ink);dot(x+38-i*27,122,3,'#ffd589')
    }
   }
   rect(126,58,350,9,ink);rect(126,60,350,4,'#c87758')
   for(let i=0;i<17;i++){const x=127+i*20;rect(x,68,23,25,'#643947',4);rect(x+1,67,21,24,i%2===0?'#ffe1aa':'#c95854',4)}
  }
  if(local||balcony||sill){
   rect(0,269,600,91,ink);rect(0,274,600,64,'#e4a472')
   for(let j=0;j<3;j++){
    const y=276+j*21
    rect(0,y,600,3,light);rect(0,y+18,600,2,'#b5705a')
    for(let q=0;q<8;q++)rect((q*193+29*j)%600,y+4+q*17%13,20+q*11%33,2,'#d88c69')
   }
   rect(0,341,600,16,'#935665');rect(0,342,600,4,'#c78267')
  }
 }
 function herb(x,y,j,level,droop,t){
  if(cactus){
   const yy=y-31,h=37+level*7
   const stem=(x,y,h,w)=>{
    rect(x-w/2-2,y-h-2,w+4,h+4,'#204b49',w/2)
    rect(x-w/2,y-h,w,h,droop?'#aca163':'#4da48b',w/2)
    rect(x-w*.31,y-h+5,w*.21,h-10,droop?'#d8b968':'#8ee4ab',2)
    rect(x+w*.2,y-h+6,w*.13,h-11,'#296451',2)
    for(let j=0;j<h/14-1;j++){
     const b=y-h+11+j*14
     for(let d of [-1,1])line(x+d*w*.37,b+3*d,x+d*(w*.5+2),b-3+3*d,'#fcdf9c',1.5)
    }
   }
   const dir=j%2?1:-1
   for(const d of [-1,1]){
    const at=yy-4-level*2
    if(d===dir||level>1){
     line(x,at,x+d*18,at,'#204b49',14);line(x,at,x+d*18,at,'#478c72',9)
     stem(x+d*19,at+5,21+level*(d===dir?4:2),12)
    }
   }
   stem(x,yy+7,h+7,23)
   if(level>2&&!droop){
    for(const d of [-1,1]){dot(x+d*5,yy-h+1,5,'#c73c69');dot(x+d*4,yy-h-4,4,'#ff8795')}
    dot(x,yy-h-2,3,'#ffdf6c')
   }
   return
  }
  const dark=mint?'#154b45':'#1e4e39',green=mint?'#38a685':'#639f4a',shade=mint?'#277c62':'#3b794b',high=mint?'#97e7a3':'#b1d853'
  const ground=y-31,height=26+8*level,angle=instant?0:2*sin(t*2+j*2.1)
  line(x,ground,x+angle,ground-height,dark,6)
  line(x,ground,x+angle,ground-height,green,3)
  for(let v=0;v<2+Math.floor(level*.65);v++){
   const yy=ground-height+v*11,dx=angle*(height-v*11)/height
   for(const side of [-1,1]){
    const len=Math.round(13+(v+j)%3*2+level*1.4),u=x+dx,fy=yy+side*3
    const tilt=droop?10:-6-(v+side*j)%4,fx=u+side*len
    line(u,fy,fx,fy+tilt,dark,5)
    const x0=Math.round(u+side*len*.3),y0=Math.round(fy+tilt*.55)
    for(let q=0;q<8;q++){
     const xx=x0+(q-1)*3*side,h=[3,5,7,9,8,6,4,2][q],by=y0+Math.round((q-3)*tilt*.13)
     rect(xx-2,by-h-1,5,2*h+2,dark);rect(xx-1,by-h+1,3,h,green);rect(xx-1,by+1,3,h-1,shade)
     if(q>0&&q<6)rect(xx-1,by-h+1,3,2,high)
    }
    line(x0,fy+tilt*.45,x0+side*15,y0+tilt*.24,dark,1.8)
   }
  }
 }
 function pot(x,y,j){
  const inks=['#a94845','#b45b41','#974250'],mud=inks[j%inks.length],dark='#48243c'
  oval(x,y,34,7,'#46213d62')
  rect(x-26,y-4,52,8,dark,3);rect(x-23,y-2,46,4,'#b7664f',2)
  poly(dark,x-27,y-30,x+27,y-30,x+20,y,x-20,y)
  poly(mud,x-23,y-27,x+23,y-27,x+17,y-4,x-17,y-4)
  poly('#e79060',x-22,y-25,x-7,y-25,x-6,y-5,x-16,y-5)
  rect(x-29,y-35,58,12,dark,2);rect(x-26,y-32,52,6,'#f0986c')
  rect(x-22,y-32,9,4,'#ffd598');rect(x+16,y-32,9,6,mud)
 }
 function cameo(t,end=false){
  if(!local)return
  background(t)
  pilot(43,314,1.25,end?'cheer':'idle',1)
  pilot(556,314,1.25,end?'cheer':'idle',-1,true)
  xs().forEach((x,i)=>{herb(x,304,i,end?5:1,false,t);pot(x,304,i)})
 }
 return {count,local,leaves,slow,tip,goal,facts,names,xs,background,herb,pot,cameo:local?cameo:null,
  wilt:text('Wilted','蔫了','Flétri','Marchita'),full:text('Let it drain','等一等','Laisse sécher','Deja secar'),
  grow:cactus?text('Growing','长高了','Ça pousse','Creciendo'):text('New leaves','长新叶了','Nouvelles feuilles','Hojas nuevas')}
}
