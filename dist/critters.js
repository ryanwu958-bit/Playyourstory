// Storefront sprites and the living layer over each painting.
// Everything is plotted on whole pixels at twelve frames a second, with one key
// light from the upper left, so it belongs to the same world as the game cast.
const winterArt=(()=>{
 const {PI,sin,cos,abs,min,max,floor,round,ceil,sqrt}=Math
 const mod=(v,n)=>((v%n)+n)%n,cap=(v,a=0,b=1)=>max(a,min(b,v))
 const rnd=(i,s)=>{const n=sin(i*127.1+s*311.7)*43758.5453;return n-floor(n)}
 const R={
  cherry:['#560f2c','#8e1a3c','#bf2947','#ee4a56','#ff8f7b','#ffe0bd'],
  leaf:['#0f3037','#1a5047','#267a58','#3fa86a','#93dc89','#e6ffc0'],
  teal:['#0d2f45','#135064','#1b7f83','#2cb5a2','#7ceebf','#dcffdf'],
  violet:['#2f1550','#54308a','#7a4cc0','#ab79f0','#dcb0ff','#fdeaff'],
  gold:['#592033','#a4512f','#d98a35','#ffc04c','#ffe588','#fffbd8'],
  cream:['#7b4350','#b98276','#dcb592','#f7e2ba','#fff6dc','#ffffff'],
  snow:['#5d5a8a','#8d95cf','#bccbf2','#e4edff','#fbfdff','#ffffff'],
  milk:['#6d4052','#ad8390','#d9b9b4','#f8e6d3','#fff8e8','#ffffff'],
  cocoa:['#3f1a2a','#70343a','#a45a3f','#cf8450','#f0b06e','#ffdca0'],
  ginger:['#5c1f2e','#a5432f','#d96c34','#fb9f45','#ffcb6e','#ffeaa8'],
  night:['#1a1233','#2a2450','#3d3a72','#5a5a98','#8c90c8','#c3cdf0'],
  wood:['#3a1830','#6a3038','#994c40','#c57648','#eda55e','#ffd58c'],
  skin:['#8d3f4c','#dd7c66','#f3a583','#ffd1a6','#ffe7c6','#ff8f8a'],
  ice:['#1b2a5e','#24508c','#2f86b8','#57c4dd','#a9f5ee','#ffffff']}
 const INK='#2a1238'
 // --- a tiny plotting kit --------------------------------------------------
 function kit(W,H,ox,oy){
  const g=new Array(W*H),M=new Uint8Array(W*H);let list=[]
  const inside=(x,y)=>x>=-ox&&x<W-ox&&y>=-oy&&y<H-oy,at=(x,y)=>(y+oy)*W+x+ox
  const on=(x,y)=>{if(inside(x,y)&&!M[at(x,y)]){M[at(x,y)]=1;list.push(at(x,y))}}
  const k={
   dot(x,y,c){x=round(x);y=round(y);if(c&&inside(x,y))g[at(x,y)]=c},
   box(x,y,w,h){x=round(x);y=round(y);for(let j=0;j<h;j++)for(let i=0;i<w;i++)on(x+i,y+j)},
   oval(cx,cy,a,b=a){for(let y=ceil(cy-b);y<=cy+b;y++)for(let x=ceil(cx-a);x<=cx+a;x++)if(((x-cx)/a)**2+((y-cy)/b)**2<=1)on(x,y)},
   pebble(cx,cy,a,b,p=2.5){for(let y=ceil(cy-b);y<=cy+b;y++)for(let x=ceil(cx-a);x<=cx+a;x++)if(abs((x-cx)/a)**p+abs((y-cy)/b)**p<=1)on(x,y)},
   poly(...p){
    let lo=1e9,hi=-1e9;for(let i=1;i<p.length;i+=2){lo=min(lo,p[i]);hi=max(hi,p[i])}
    for(let y=ceil(lo-.5);y<=hi+.5;y++){const e=[],q=cap(y,lo+.01,hi-.01)
     for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const a=p[i+1],b=p[j+1];if((a<=q&&b>q)||(b<=q&&a>q))e.push(p[i]+(q-a)*(p[j]-p[i])/(b-a))}
     e.sort((a,b)=>a-b);for(let i=1;i<e.length;i+=2)for(let x=ceil(e[i-1]-.35);x<=e[i]+.35;x++)on(x,y)}
   },
   limb(x,y,X,Y,r){const n=max(1,ceil(Math.hypot(X-x,Y-y)*2));for(let i=0;i<=n;i++){const u=i/n;k.oval(x+(X-x)*u,y+(Y-y)*u,r)}},
   ink(ramp,tone,edge=ramp[0]){
    let x0=99,x1=-99,y0=99,y1=-99
    for(const i of list){const x=i%W-ox,y=floor(i/W)-oy;x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}
    const cx=(x0+x1)/2,cy=(y0+y1)/2,rw=max(1,(x1-x0)/2),rh=max(1,(y1-y0)/2)
    if(edge)for(const i of list){const x=i%W-ox,y=floor(i/W)-oy;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(inside(x+a,y+b)&&!M[at(x+a,y+b)])g[at(x+a,y+b)]=edge}
    for(const i of list){const x=i%W-ox,y=floor(i/W)-oy,u=(x-cx)/rw,v=(y-cy)/rh
     let q=tone&&tone(x,y,u,v);if(q===undefined){const l=-(.6*u+.72*v);q=l>.62?4:l>-.34?3:l>-.86?2:1}
     g[i]=typeof q==='string'?q:ramp[q]}
    for(const i of list)M[i]=0;list=[]
   },
   stamp(x,y,rows,keys){rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')k.dot(x+i,y+j,keys[r[i]])})},
   out(){const e=document.createElement('canvas');e.width=W;e.height=H;const a=e.getContext('2d');for(let i=0;i<g.length;i++)if(g[i]){a.fillStyle=g[i];a.fillRect(i%W,floor(i/W),1,1)}return e}
  }
  return k
 }
 const sheets=new Map()
 function cel(name,W,H,ox,oy,f,draw){
  const id=name+f;if(sheets.has(id))return sheets.get(id)
  const k=kit(W,H,ox,oy);draw(k,f);const s=k.out();sheets.set(id,s);return s
 }
 // --- shared pieces ---------------------------------------------------------
 const eyes=(k,x,y,gap,mode)=>{for(const a of [-gap,gap]){
  if(mode===2)k.stamp(x+a-1,y+1,['.kk.','k..k'],{k:INK})
  else if(mode===1)k.stamp(x+a-1,y+2,['k..k','.kk.'],{k:INK})
  else k.stamp(x+a-1,y-1,['.kk.','kwwk','kwkk','kkkk','.ki.'],{k:INK,w:'#ffffff',i:'#a65a53'})}}
 const blush=(k,x,y,gap)=>{for(const a of [-gap,gap]){k.dot(x+a,y,'#ff9a92');k.dot(x+a+1,y,'#ff9a92');k.dot(x+a,y+1,'#ffb3a5')}}
 const heart=(k,x,y,s=1)=>{const r=s>1?['.oo...oo.','orro.orro','orprrrrro','orrrrrrro','.orrrrro.','..orrro..','...oro...','....o....']:['.oo.oo.','orprrro','orrrrro','.orrro.','..oro..','...o...'];k.stamp(x-floor(r[0].length/2),y,r,{o:R.cherry[0],r:R.cherry[3],p:'#ffd3c4'})}
 const spark=(k,x,y,s)=>{const c='#fff3b0',o='#ffb648';if(s<=0)return;k.dot(x,y,'#ffffff');if(s>1)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])k.dot(x+a,y+b,c);if(s>2)for(const [a,b] of [[2,0],[-2,0],[0,2],[0,-2]])k.dot(x+a,y+b,o)}
 const parcel=(k,x,y,w,h,lift=0)=>{
  k.box(x-w/2,y-h,w,h);k.ink(R.cherry,(a,b,u,v)=>v>.7?1:u>.55?2:u<-.7||v<-.6?4:3)
  k.box(x-1.5,y-h,3,h);k.ink(R.gold,(a,b,u)=>u<0?4:3,R.cherry[1])
  k.box(x-w/2-1,y-h-4-lift,w+2,4);k.ink(R.cherry,(a,b,u,v)=>v<-.3?4:v>.5?2:3)
  k.box(x-1.5,y-h-4-lift,3,4);k.ink(R.gold,()=>4,R.cherry[1])
  k.poly(x-1,y-h-5-lift,x-6,y-h-9-lift,x-6,y-h-5-lift);k.ink(R.gold,(a,b,u,v)=>v<0?4:3)
  k.poly(x+1,y-h-5-lift,x+6,y-h-9-lift,x+6,y-h-5-lift);k.ink(R.gold,(a,b,u,v)=>v<0?4:2)}
 const scarf=(k,x,y,w,ramp,tail)=>{
  k.pebble(x,y,w,2.6,3);k.ink(ramp,(a,b,u,v)=>v<-.3?(mod(a,3)?4:5):v>.4?2:3)
  k.box(x-w+2,y+1,4,8+tail);k.ink(ramp,(a,b,u,v)=>v>.45&&v<.75?R.cream[4]:u<0?4:2)}
 const santa=(k,x,y,w,ramp,tip)=>{
  k.poly(x-w,y,x-w*.55,y-8,x+w*.2,y-10,x+w*.9,y-4,x+w,y);k.ink(ramp,(a,b,u,v)=>u<-.2&&v<.3?4:u>.5?2:3)
  k.oval(x-w-1+tip,y-5,2.7);k.ink(R.cream,(a,b,u,v)=>u+v<0?5:3)
  k.pebble(x,y,w+1.6,2.3,3);k.ink(R.cream,(a,b,u,v)=>v<-.3?5:mod(a*3+b,5)===0?2:4)}
 const envelope=(k,x,y,w=17,h=12)=>{
  k.box(x,y,w,h);k.ink(R.cream,(a,b,u,v)=>v>.75?2:4)
  const m=x+(w-1)/2;for(let i=0;i<=w/2;i++){const j=round(i*(h*.55)/(w/2));k.dot(x+i,y+j,R.cream[1]);k.dot(x+w-1-i,y+j,R.cream[1]);if(j>0){k.dot(x+i+1,y+j-1,'#ffffff')}}
  for(let i=0;i<w/2-3;i++){const j=h-1-round(i*.7);if(j>h*.55){k.dot(x+i,y+j,R.cream[2]);k.dot(x+w-1-i,y+j,R.cream[2])}}
  heart(k,round(m),y+round(h*.32))}

 // --- the characters --------------------------------------------------------
 const cast={
  bunny:{W:52,H:68,ox:25,oy:65,n:16,fps:7,draw(k,f){
   const br=[0,0,0,1,1,1,1,0][f%8],tw=f===5||f===7?2:f===6?3:0,lid=[0,0,0,0,0,0,0,0,0,1,3,4,4,3,1,0][f],y=-br
   k.oval(12,-9,4);k.ink(R.snow,(a,b,u,v)=>u+v<0?4:2)
   for(const s of [-1,1]){const t=s>0?tw:0,x=s*5
    k.poly(x-3.4,-40+y,x-3.6+t,-54+y,x-1+t,-60+y,x+2+t,-60+y,x+3.8+t,-53+y,x+3.4,-40+y);k.ink(R.milk,(a,b,u)=>s<0&&u<-.2?4:s>0&&u>.5?2:3)
    k.poly(x-1.2,-43+y,x-1.4+t,-53+y,x+t,-57+y,x+1.4+t,-53+y,x+1.2,-43+y);k.ink(R.milk,(a,b,u)=>u<0?'#ffb7b2':'#f5878f',R.milk[2])}
   k.pebble(0,-10+y*.5,11,10.6,2.3);k.ink(R.milk,(a,b,u,v)=>u<-.35&&v<.3?4:u>.6||v>.72?2:3)
   k.pebble(-6,-2,4.4,2.8);k.ink(R.milk,(a,b,u,v)=>v>.4?2:4);k.pebble(6,-2,4.4,2.8);k.ink(R.milk,(a,b,u,v)=>v>.4?2:3)
   k.pebble(0,-31+y,13,10.5,2.4);k.oval(0,-27+y,13.6,6.6);k.ink(R.milk,(a,b,u,v)=>v>.78||u>.8?2:u+v<-.72?4:3)
   eyes(k,0,-31+y,6,f===12||f===13?2:f===2?1:0);blush(k,-.5,-26+y,9)
   k.stamp(-1,-28+y,['nnn','.n.'],{n:'#f0788a'});k.stamp(-3,-26+y,['m..m..m','.mm.mm.'],{m:'#6d3a4c'})
   scarf(k,0,-20+y,9.5,R.cherry,f%8>3?1:0)
   parcel(k,2,-3,14,8,lid)
   for(const s of [-1,1]){k.oval(2+s*8,-8+y*.5,2.8,3);k.ink(R.milk,(a,b,u,v)=>v>.4?2:4)}
   if(lid>1)heart(k,18,-26-lid*2)
   if(f>9&&f<15)spark(k,14,-24-f%3,f%3+1)
  }},
  bear:{W:52,H:66,ox:25,oy:63,n:16,fps:7,draw(k,f){
   const br=[0,0,0,1,1,1,1,0][f%8],y=-br,wave=f>6&&f<14,w=wave?[0,3,0,-3][f%4]:0
   if(wave){k.limb(9,-14,15,-23,3.2);k.ink(R.cocoa,(a,b,u,v)=>u+v<0?4:2);k.pebble(16+w,-27,4,4);k.ink(R.cocoa,(a,b,u,v)=>u+v<-.2?4:3);k.pebble(16+w,-26,1.8,1.6);k.ink(R.cocoa,()=>5,null)}
   for(const s of [-1,1]){k.oval(s*10,-40+y,4.6);k.ink(R.cocoa,(a,b,u,v)=>s<0?(u+v<0?4:3):2);k.oval(s*10,-39.4+y,2.2);k.ink(R.cocoa,()=>5,null)}
   k.pebble(0,-10+y*.5,12,10.6,2.3);k.ink(R.cocoa,(a,b,u,v)=>u<-.4&&v<.3?4:u>.55||v>.72?2:3)
   k.oval(0,-8,7,7);k.ink(R.cocoa,(a,b,u,v)=>v>.5?4:5,null)
   k.pebble(-6.5,-2,4.6,3);k.ink(R.cocoa,(a,b,u,v)=>v>.3?2:4);k.pebble(6.5,-2,4.6,3);k.ink(R.cocoa,(a,b,u,v)=>v>.3?1:3)
   k.pebble(0,-30+y,13.6,11,2.4);k.oval(0,-26+y,14,7);k.ink(R.cocoa,(a,b,u,v)=>v>.76||u>.78?2:u+v<-.72?4:3)
   k.oval(0,-25+y,6.4,4.6);k.ink(R.cocoa,(a,b,u,v)=>v>.5?4:5,null)
   eyes(k,0,-31+y,7,wave?2:f===3?1:0);blush(k,-.5,-26+y,10)
   k.stamp(-1,-28+y,['kkk','.k.'],{k:'#3b1730'});k.stamp(-3,-25+y,['m..m..m','.mm.mm.'],{m:'#5b2838'})
   scarf(k,0,-19+y,10,R.cherry,f%8>3?1:0)
   k.oval(-11,-11,3.4,4.4);k.ink(R.cocoa,(a,b,u,v)=>u+v<0?4:2);if(!wave){k.oval(11,-11,3.4,4.4);k.ink(R.cocoa,(a,b,u,v)=>u+v<0?3:2)}
   k.poly(-10,-39+y,-9,-46+y,-3,-49+y,4,-49+y,9,-46+y,10,-39+y);k.ink(R.leaf,(a,b,u)=>mod(a,4)===0?2:u<-.2?4:3)
   k.box(-11,-41+y,23,4);k.ink(R.cream,(a,b)=>mod(a,3)===0?2:b<-40+y?5:4)
   k.oval(0,-52+y-(f%8===4?1:0),4);k.ink(R.cream,(a,b,u,v)=>u+v<-.3?5:mod(a*5+b*7,6)===0?2:4)
  }},
  letter:{W:64,H:36,ox:32,oy:18,n:8,fps:10,draw(k,f){
   const a=[-8,-5,0,5,8,6,1,-5][f]
   for(const s of [-1,1]){for(let i=2;i>=0;i--){const L=19-i*4.4,tipY=a*(1-i*.14)+i*2.6
    k.poly(s*8,-3+i*2,s*(12+L*.45),-5+tipY*.7+i*2,s*(9+L),tipY-1+i*1.5,s*(8+L*.86),tipY+3+i*1.4,s*8,3+i*1.6);k.ink(R.snow,(x,y,u,v)=>i?(v<0?3:2):v<-.1?5:4)}}
   envelope(k,-9,-6+(f>2&&f<6?-1:0),19,13)
  }},
  balloon:{W:64,H:106,ox:32,oy:102,n:16,fps:8,draw(k,f){
   const sw=round(sin(f*PI/8)*1.2),wave=[0,1,2,1][f%4]
   // silk
   const cx=sw,cy=-76
   k.oval(cx,cy,24,23);k.poly(cx-22,cy+8,cx+22,cy+8,cx+7,cy+30,cx-7,cy+30)
   k.ink(R.cherry,(x,y)=>{
    const dx=x-cx,dy=y-cy,rr=dy<8?sqrt(max(1,24*24*(1-(dy/23)**2))):max(6,23-(dy-8)*.72),u=dx/max(5,rr),band=abs(u)<.3?0:abs(u)<.72?1:2
    const ramp=band===1?R.cream:R.cherry,l=-u*.55-dy/30
    if(abs(abs(u)-.3)<.035||abs(abs(u)-.72)<.03)return R.cherry[1]
    return ramp[l>.62?5:l>.18?4:l>-.42?3:l>-.85?2:1]})
   k.stamp(cx-4,cy-8,['.oo...oo.','orro.orro','orprrrrro','orrrrrrro','.orrrrro.','..orrro..','...oro...','....o....'],{o:R.gold[2],r:R.cream[5],p:'#ffd3c4'})
   for(let i=-22;i<=22;i++){const yy=round(cy+9+3.4*sin((i+22)/44*PI*4)**2);k.dot(cx+i,yy,R.gold[4]);k.dot(cx+i,yy+1,R.gold[2]);if(mod(i,11)===0){k.dot(cx+i,yy+2,R.gold[4]);k.dot(cx+i,yy+3,R.gold[5])}}
   k.box(cx-7,cy+30,15,3);k.ink(R.gold,(x,y,u)=>u<-.2?4:2)
   for(const s of [-1,1])for(let j=0;j<=29;j++){const u=j/29;k.dot(cx+s*7+(s*13-s*7-sw)*u,cy+33+j,R.gold[j%2?2:4])}
   const h=[5,7,6,8][f%4];k.poly(cx-3,cy+34+3,cx,cy+34-h+4,cx+3,cy+34+3);k.ink(R.gold,(x,y,u,v)=>v>0?5:4,'#ff8b3d')
   // two aviators
   const head=(x,y,ramp,wool)=>{
    k.pebble(x,y,7.6,6.8,2.5);k.ink(R.skin,(a,b,u,v)=>v<-.1?2:v>.8||u>.85?2:3)
    for(const e of [-2,4]){k.dot(x+e,y,INK);k.dot(x+e,y+1,INK);k.dot(x+e+1,y,INK);k.dot(x+e+1,y+1,INK);k.dot(x+e+1,y+2,'#a65a53');k.dot(x+e,y,'#ffffff')}
    k.dot(x-4,y+3,'#ff8f8a');k.dot(x-3,y+3,'#ff8f8a');k.dot(x+7,y+3,'#ff8f8a');k.dot(x+1,y+4,R.skin[0]);k.dot(x+2,y+4,R.skin[0]);k.dot(x+3,y+3,R.skin[0])
    k.poly(x-8,y-2,x-8,y-7,x-4,y-10,x+4,y-10,x+8,y-7,x+8,y-2);k.ink(ramp,(a,b,u,v)=>u+v<-.5?4:u>.5?2:3)
    if(wool){k.box(x-9,y-4,18,3);k.ink(R.cream,(a)=>mod(a,3)?4:2);k.oval(x-1,y-13,3);k.ink(R.cream,(a,b,u,v)=>u+v<0?5:3)}
    else{for(const e of [-4,2]){k.box(x+e,y-7,5,4);k.ink(R.ice,(a,b,u,v)=>u+v<-.2?5:u+v<.8?3:2,R.gold[3])}k.box(x-9,y-2,3,6);k.ink(R.wood,(a,b,u)=>u<0?4:3)}}
   k.limb(-13,-17,-18,-25-wave,1.8);k.ink(R.cherry,(a,b,u,v)=>4);k.oval(-18,-28-wave,2.2);k.ink(R.wood,(a,b,u,v)=>u+v<0?5:4)
   head(-7,-22-(f%8>3?1:0),R.cherry,false);head(8,-22-(f%8<4?1:0),R.violet,true)
   k.poly(-14,-11,14,-11,12,2,-12,2);k.ink(R.wood,(x,y,u,v)=>{const q=mod(x+floor(y/3)*3,6);return mod(y,3)===2?1:q===0?1:u<-.2?4:q<3?3:2})
   k.box(-16,-13,32,3);k.ink(R.wood,(x,y,u,v)=>v<0?5:u<.2?4:3)
   for(let j=0;j<11;j++){const y=round(-9+sin(j*.6-f*PI/4)*1.4);k.dot(-17-j,y,R.cherry[4]);k.dot(-17-j,y+1,mod(j,5)>2?R.cream[4]:R.cherry[3]);k.dot(-17-j,y+2,R.cherry[2])}
  }},
  penguin:{W:48,H:56,ox:24,oy:52,n:12,fps:8,draw(k,f){
   const s=[0,1,1,0,-1,-1,0,1,1,0,-1,-1][f],up=f%3===1?1:0
   k.pebble(-6,-1-(s>0?2:0),4.6,2.4);k.ink(R.gold,(a,b,u,v)=>v>.3?2:4);k.pebble(6,-1-(s<0?2:0),4.6,2.4);k.ink(R.gold,(a,b,u,v)=>v>.3?2:3)
   k.oval(-14+s,-14,3,7);k.ink(R.night,(a,b,u)=>u<0?4:3)
   k.pebble(s,-14-up,12.6,13,2.3);k.ink(R.night,(a,b,u,v)=>u<-.45&&v<.2?4:u>.5||v>.6?2:3)
   k.oval(s,-10-up,8.6,9);k.ink(R.snow,(a,b,u,v)=>u>.6||v>.6?2:4,null)
   k.pebble(s,-28-up,12.4,10,2.4);k.ink(R.night,(a,b,u,v)=>u<-.35&&v<0?4:u>.6?2:3)
   k.oval(s-5,-26-up,5.6,6);k.oval(s+5,-26-up,5.6,6);k.ink(R.snow,(a,b,u,v)=>v>.75?2:4,null)
   eyes(k,s,-28-up,5,f===4?1:0);blush(k,s-.5,-23-up,8)
   k.pebble(s+.5,-23-up,2.6,1.7);k.ink(R.gold,(a,b,u,v)=>v<0?4:2)
   santa(k,s,-36-up,9,R.cherry,s)
   scarf(k,s,-17-up,9.5,R.cherry,up)
   k.oval(14+s,-13,2.8,6);k.ink(R.night,()=>2);envelope(k,s+2,-13-up,13,9)
  }},
  kitten:{W:48,H:62,ox:24,oy:58,n:16,fps:8,draw(k,f){
   const p=[0,0,1,2,3,3,3,3,3,3,3,2,1,0,0,0][f],y=-p,wag=[0,1,2,2,1,0,-1,-1][f%8]
   k.limb(12,-12,18,-16,2);k.limb(18,-16,19+wag,-24,2);k.ink(R.ginger,(a,b)=>b<-22?5:mod(a+b,5)<2?2:3)
   for(const s of [-1,1]){k.poly(s*9-4.6,-30+y,s*9+s*1.5,-39+y,s*9+4.6,-31+y);k.ink(R.ginger,(a,b,u)=>s<0&&u<0?4:s>0&&u>.3?2:3);k.poly(s*9-2,-31+y,s*9+s,-36+y,s*9+2,-31+y);k.ink(R.ginger,()=>'#ff9d94',null)}
   k.pebble(0,-24+y,13,10,2.5);k.oval(0,-20+y,13.6,6);k.ink(R.ginger,(a,b,u,v)=>v>.76||u>.8?2:u+v<-.72?4:3)
   for(const [a,n] of [[-1,4],[-5,3],[3,3]])for(let j=0;j<n;j++){k.dot(a,-33+y+j,R.ginger[2]);k.dot(a+1,-33+y+j,R.ginger[2])}
   k.oval(0,-19+y,6.6,4);k.ink(R.snow,(a,b,u,v)=>v>.5?2:4,null)
   eyes(k,0,-25+y,6.5,p>2?2:f===14?1:0);blush(k,-.5,-20+y,9.5)
   k.stamp(-1,-22+y,['nnn','.n.'],{n:'#e4596a'});k.stamp(-3,-20+y,['m..m..m','.mm.mm.'],{m:'#5a2540'})
   for(const s of [-1,1])for(const b of [-1,2])for(let i=0;i<3;i++)k.dot(s*(12+i),-21+y+b+(i>1&&b>0?1:0),R.ginger[0])
   // box, bow and two paws on the rim
   k.box(-14,-12,28,12);k.ink(R.cherry,(a,b,u,v)=>v>.65?1:u>.6?2:u<-.8?4:mod(a+b*2,9)===0?4:3)
   k.box(-2,-12,4,12);k.ink(R.gold,(a,b,u)=>u<0?4:3,R.cherry[1])
   k.box(-16,-15,32,4);k.ink(R.cherry,(a,b,u,v)=>v<-.3?4:v>.5?2:3);k.box(-2,-15,4,4);k.ink(R.gold,()=>4,R.cherry[1])
   k.poly(-1,-12,-8,-15,-8,-8);k.ink(R.gold,(a,b,u,v)=>v<0?4:2);k.poly(1,-12,8,-15,8,-8);k.ink(R.gold,(a,b,u,v)=>v<0?4:2);k.box(-2,-13,4,4);k.ink(R.gold,()=>5)
   for(const s of [-1,1]){k.pebble(s*9,-15+(p?0:1),3.4,2.6);k.ink(R.snow,(a,b,u,v)=>v>.3?2:4)}
   if(p>1)heart(k,0,-50-f%3,1);if(f>5&&f<11)spark(k,-17,-34+f%2,f%3+1)
  }},
  mail:{W:92,H:106,ox:46,oy:102,n:24,fps:9,draw(k,f){
   // Snow mound, turned post, lamp-lit letterbox, a robin, and the post itself.
   k.oval(0,0,30,3.6);k.oval(-9,-2,12,3.4);k.oval(12,-1,11,3);k.ink(R.snow,(a,b,u,v)=>v>.55?2:v>.1&&u>-.2?3:4,null)
   k.box(-5,-34,10,33);k.ink(R.wood,(a,b,u)=>(a===1&&mod(b,13)<8)||(a===-2&&mod(b+6,17)<7)?2:u<-.5?4:u>.5?1:3)
   k.poly(5,-22,16,-33,5,-33);k.ink(R.wood,(a,b,u)=>u<0?3:2)
   k.poly(-5,-2,-9,0,-7,-6);k.poly(5,-2,10,0,7,-5);k.ink(R.snow,()=>4,null)
   k.pebble(4,-48,27,14,3.4);k.box(-23,-42,54,8);k.ink(R.cherry,(a,b,u,v)=>v>.7?1:u>.7?2:v<-.2&&u<.3?4:v>.35?2:3)
   k.box(-23,-37,54,2);k.ink(R.gold,(a,b,u)=>u<.2?4:3,null)
   // door
   k.pebble(-15,-45,10.6,12.6,2.8);k.ink(R.cherry,(a,b,u,v)=>u+v<-.6?4:v>.6?1:2)
   k.pebble(-15,-45,8,10,2.8);k.ink(R.night,(a,b,u,v)=>v>.4?2:1)
   const out=[0,0,0,1,2,3,4,5,6,6,6,6][min(11,f)]
   if(f<12)envelope(k,-26-out,-49,16,11);else{const u=(f-12)/12,x=-27+u*10-9*sin(u*2.6),y=-49-u*42;if(u<.86){envelope(k,round(x),round(y),15,10);const w=f%4<2?-3:2;for(const s of [-1,1]){const X=x+7+s*8;k.poly(X,y+3,X+s*8,y+w,X+s*7,y+w+4,X,y+7);k.ink(R.snow,(a,b,u,v)=>v<0?5:3)}}}
   // brass flag flips up as the letter leaves
   const up=f>4&&f<20
   if(up){k.box(22,-68,3,18);k.ink(R.gold,(a,b,u)=>u<0?4:2);k.poly(24,-68,35,-68,31,-64,35,-60,24,-60);k.ink(R.gold,(a,b,u,v)=>v<-.2?5:v>.4?2:3)}
   else{k.box(22,-50,16,3);k.ink(R.gold,(a,b,u,v)=>v<0?4:2);k.poly(36,-50,44,-50,44,-41,40,-44,36,-41);k.ink(R.gold,(a,b,u,v)=>v<0?4:2)}
   k.oval(23,-49,2.4);k.ink(R.gold,()=>5);heart(k,9,-49,2)
   // snow cap
   for(let i=-22;i<32;i++){const t=1-abs((i-4)/28)**3,h=round(5.4*max(0,t)+1.1*sin(i*.5)+1.3*sin(i*.21+1)),b=round(-60+12*abs((i-4)/28)**3.6);if(t>.02)k.box(i,b-h,1,h+2+(i>-6?round(1.6+1.6*sin(i*.7)):1))}
   k.ink(R.snow,(a,b,u,v)=>u+v<-.35?5:v>.5?2:u>.55?3:4)
   // robin hops along the cap
   const hop=[0,0,0,0,0,0,2,4,3,0,0,0,0,0,2,4,3,0,0,0,0,0,0,0][f],bx=2+(f>5&&f<9?(f-5)*2:f>=9&&f<14?6:f>=14&&f<17?6-(f-13)*2:0),by=-73-hop,peck=f===11||f===20
   k.dot(bx-1,by+7,INK);k.dot(bx+2,by+7,INK);k.dot(bx-1,by+8,INK);k.dot(bx+2,by+8,INK)
   k.poly(bx-6,by+1,bx-14,by-1,bx-13,by+4,bx-5,by+5);k.ink(R.cocoa,(a,b,u,v)=>v<0?3:2)
   k.oval(bx,by+1,7,5.8);k.ink(R.cocoa,(a,b,u,v)=>u<-.2&&v<0?4:3)
   k.oval(bx+3,by+2,4.8,4.6);k.ink(R.cherry,(a,b,u,v)=>v>.4?2:u<0?4:3,null)
   const hx=bx+5+(peck?2:0),hy=by-6+(peck?3:0)
   k.pebble(hx,hy,5.6,5);k.ink(R.cocoa,(a,b,u,v)=>u<0&&v<0?4:3);k.oval(hx+2,hy+2,3.2,2.8);k.ink(R.cherry,()=>3,null)
   if(f===2||f===17)k.dot(hx+1,hy,INK),k.dot(hx+2,hy,INK);else{k.dot(hx+1,hy-1,INK);k.dot(hx+2,hy-1,INK);k.dot(hx+1,hy,INK);k.dot(hx+2,hy,INK);k.dot(hx+1,hy-1,'#ffffff')}
   k.poly(hx+5,hy,hx+9,hy+1+(peck?1:0),hx+5,hy+2);k.ink(R.gold,()=>4)
   santa(k,hx-1,hy-4,4.6,R.leaf,f%6>2?1:0)
   if(hop>2){k.poly(bx-3,by-1,bx-8,by-7,bx+1,by-3);k.ink(R.cocoa,()=>4)}
  }},
  camera:{W:24,H:24,ox:0,oy:0,n:12,fps:7,draw(k,f){
   k.box(4,4,6,3);k.ink(R.night,()=>3);k.pebble(11.5,12.5,9.6,6.6,4);k.ink(R.cream,(a,b,u,v)=>v>.6?2:v<-.5?5:4)
   k.box(3,11,18,4);k.ink(R.cherry,(a,b,u)=>u<-.4?4:3,null)
   k.oval(12,13,5);k.ink(R.night,(a,b,u,v)=>u+v<-.6?4:2);k.oval(12,13,3);k.ink(R.ice,(a,b,u,v)=>u+v<-.4?5:u+v<.4?3:2,null)
   k.box(16,7,3,2);k.ink(R.gold,()=>4)
   if(f===8||f===9){spark(k,18,4,3);k.dot(15,2,'#ffffff');k.dot(21,3,'#ffffff');k.dot(20,7,'#fff3b0')}}},
  pad:{W:24,H:24,ox:0,oy:0,n:12,fps:7,draw(k,f){
   const a=f===3||f===4,b=f===8||f===9
   k.pebble(11.5,11.5,9.8,5.6,3);k.oval(5,15,4,4.4);k.oval(18,15,4,4.4);k.ink(R.violet,(x,y,u,v)=>v<-.4?5:v>.55?2:u>.7?2:4)
   k.box(5,9,2,6);k.box(3,11,6,2);k.ink(R.night,(x,y,u,v)=>a?1:v<0?3:2,null)
   k.oval(16,13+(b?1:0),1.7);k.ink(R.cherry,()=>b?2:4);k.oval(19,10,1.7);k.ink(R.gold,()=>4)
   k.dot(11,14,R.violet[1]);k.dot(13,14,R.violet[1]);if(b)spark(k,20,5,2);if(a)spark(k,4,5,2)}},
  seal:{W:24,H:24,ox:0,oy:0,n:12,fps:7,draw(k,f){envelope(k,2,6,20,13);const b=f===3||f===4||f===7;if(b){heart(k,12,9,2)}if(f>4&&f<10)spark(k,20,4,f%3+1)}}
 }

 // --- players -------------------------------------------------------------
 const live=new Set();let timer=0,last=0
 const calm=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
 const watcher=typeof IntersectionObserver==='function'?new IntersectionObserver(es=>{for(const e of es)if(e.target.living)e.target.living.seen=e.isIntersecting},{rootMargin:'80px'}):null
 function tick(ms){
  timer=0
  if(!live.size)return
  if(ms-last>80&&!document.hidden&&!document.body.classList.contains('stillPage')){
   last=ms
   for(const el of live){if(!el.isConnected){watcher?.unobserve(el);live.delete(el);continue}if(el.living.seen)el.living.draw(ms/1000)}
  }
  if(live.size&&!calm)timer=requestAnimationFrame(tick)
 }
 function enlist(el,draw,first=0){
  el.living={seen:!watcher,draw};draw(first)
  if(calm)return
  live.add(el);watcher?.observe(el);if(!timer)timer=requestAnimationFrame(tick)
 }
 function sprite(name,phase=0){
  const s=cast[name],el=document.createElement('canvas')
  el.width=s.W;el.height=s.H;el.className='px px-'+name;el.setAttribute('aria-hidden','true')
  const a=el.getContext('2d');let shown=-1
  enlist(el,t=>{const f=floor((t+phase)*s.fps)%s.n;if(f===shown)return;shown=f;a.clearRect(0,0,s.W,s.H);a.drawImage(cel(name,s.W,s.H,s.ox,s.oy,f,s.draw),0,0)})
  return el
 }
 // A cord of glass bulbs. Each one glows on its own beat.
 function garland(){
  const el=document.createElement('canvas'),W=156,H=62,a=el.getContext('2d');el.width=W;el.height=H;el.className='px';el.setAttribute('aria-hidden','true')
  const C=[['#ff5a62','#ffd9c2','#a81f3f'],['#ffc545','#fff8cf','#c0672a'],['#48cfa0','#dcffe4','#1c7a6d'],['#ff8f4e','#ffe9bd','#b1442f'],['#6db6ff','#e8f6ff','#3158a8']]
  const yy=x=>{const u=x/W;return 8+118*u*(1-u)*1.1-u*u*10}
  enlist(el,t=>{
   a.clearRect(0,0,W,H)
   for(let x=0;x<W;x++){const y=round(yy(x));a.fillStyle='#3d2a35';a.fillRect(x,y,1,2);if(x%7===0){a.fillStyle='#2f6b55';a.fillRect(x-1,y-1,3,1)}}
   for(let i=0;i<10;i++){
    const x=6+i*15.4,y=round(yy(x)+2),X=round(x+sin(t*1.3+i)*.8),k=C[i%5],on=sin(t*2.2+i*2.1)>-.55
    if(on){for(const [r,o] of [[8,.10],[6,.14],[4,.2]]){a.globalAlpha=o;a.fillStyle=k[0];a.fillRect(X-r,y+6-r+2,r*2+1,r*2-3);a.fillRect(X-r+2,y+6-r,r*2-3,r*2+1)}a.globalAlpha=1}
    a.fillStyle='#2b2030';a.fillRect(X-1,y,3,3);a.fillStyle='#4a2036';a.fillRect(X-3,y+3,7,7);a.fillRect(X-2,y+2,5,10)
    a.fillStyle=on?k[0]:k[2];a.fillRect(X-2,y+3,5,7);a.fillRect(X-1,y+10,3,1);a.fillStyle=k[2];a.fillRect(X+2,y+5,1,5);a.fillRect(X-1,y+10,3,1)
    a.fillStyle=on?k[1]:k[0];a.fillRect(X-1,y+4,2,on?4:2)
   }
  })
  return el
 }
 // Stepped snowdrifts instead of vector waves.
 function bank(){
  const step=(f,lift)=>{let p='M0 92';for(let x=0;x<=1440;x+=8){const y=round(f(x)/3)*3-lift;p+='V'+y+'H'+(x+8)}return p+'V92Z'}
  const w=(p,q)=>x=>45+25*sin(x/229+p)+7*sin(x/71+q)+2.4*sin(x/21+p*3)
  const shade=n=>'style="fill:color-mix(in srgb,currentColor '+n+'%,#c3aee6)" fill="currentColor"'
  return '<svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" shape-rendering="crispEdges"><path '+shade(62)+' d="'+step(w(4.5,1),11)+'"/><path '+shade(84)+' d="'+step(w(4.8,2.2),5)+'"/><path d="'+step(w(5,.7),-3)+'" fill="currentColor"/></svg>'
 }

 // --- living layer ----------------------------------------------------------
 // Lights were traced from each painting onto a coarse grid. The canvas shares
 // the picture's crop, so a bulb stays on its bulb at every screen size.
 const LIGHTS={"winter":{"w":475,"h":207,"p":[[47,171],[434,119],[412,171],[416,169],[449,118],[422,170],[17,81],[464,56],[24,127],[470,128],[415,178],[434,138],[14,141],[473,101],[427,143],[465,106],[11,86],[462,106],[459,62],[434,141],[45,177],[448,145],[439,97],[30,127],[472,80],[356,146],[469,154],[426,158],[32,86],[457,134],[461,43],[462,154],[455,105],[459,154],[447,158],[17,148],[33,170],[18,38],[0,61],[468,157],[43,183],[461,55],[14,152],[44,180],[2,86],[415,143],[370,174],[25,84],[379,134],[445,99],[78,121],[413,124],[456,53],[114,166],[4,60],[58,183],[464,79],[20,56],[468,104],[464,42],[94,177],[430,169],[3,146],[373,139],[54,175],[28,87],[57,179],[430,165],[384,130],[432,172],[420,129],[433,165],[59,99],[366,177],[371,179],[11,41],[388,127],[392,121],[143,174],[89,176],[353,170],[98,178],[418,101],[430,83],[370,150],[379,176],[89,135],[67,108],[0,42],[417,127],[351,152],[74,117],[105,136],[53,171],[429,70],[426,81],[53,106],[4,41],[368,159],[107,128],[345,154],[95,160],[355,127],[432,72],[99,126],[344,170],[450,130],[99,104],[353,133],[329,171],[90,116],[98,114],[101,113],[95,128],[15,125],[180,177],[167,174],[154,172],[362,167],[115,174]]},"phone":{"w":235,"h":418,"p":[[27,359],[30,361],[21,359],[11,328],[27,337],[45,330],[207,300],[179,338],[27,370],[28,366],[208,362],[207,359],[39,365],[201,334],[179,342],[232,303],[168,330],[201,366],[213,277],[224,286],[182,343],[223,343],[59,365],[226,307],[222,269],[208,355],[211,335],[6,291],[220,307],[62,363],[13,270],[220,276],[234,345],[228,265],[31,308],[218,289],[223,319],[173,330],[213,362],[171,361],[215,355],[38,302],[9,273],[46,312],[7,260],[13,254],[180,323],[191,312],[232,286],[183,321],[10,257],[48,315],[51,318],[216,304],[43,309],[0,339],[177,354],[34,306],[1,294],[177,357],[193,332],[1,274],[200,351],[201,289],[176,327],[186,317],[226,298],[209,277],[176,349],[185,298],[198,288],[142,322],[229,294],[1,261],[151,328]]},"market":{"w":543,"h":181,"p":[[475,101],[461,69],[496,97],[500,118],[383,95],[167,126],[119,76],[393,118],[519,102],[53,119],[83,117],[131,123],[468,86],[496,126],[457,69],[394,124],[343,130],[128,115],[512,3],[102,126],[102,118],[182,119],[268,142],[184,123],[327,105],[369,121],[353,129],[74,94],[75,122],[30,121],[219,98],[49,118],[437,131],[284,69],[434,104],[116,81],[250,137],[63,107],[271,104],[324,137],[105,135],[27,25],[459,123],[403,116],[497,108],[68,122],[392,94],[443,139],[19,50],[489,136],[432,116],[361,120],[192,77],[330,115],[51,112],[43,124],[75,119],[257,85],[283,75],[181,89],[538,74],[457,159],[127,152],[10,81],[432,139],[476,106],[529,86],[194,87],[386,127],[533,81],[395,134],[390,81],[89,165],[20,24],[312,96],[95,75],[237,119],[119,104],[143,86],[511,39],[103,103],[505,82],[194,91],[430,92],[298,119],[86,101],[107,103],[356,174],[200,83],[429,163],[175,165],[292,133],[217,113],[382,163],[327,138],[451,164],[339,170],[226,150],[407,111],[359,114],[123,157],[237,149],[449,170],[262,135],[206,163],[5,115],[28,109],[157,115],[363,138],[154,167],[426,153],[250,123],[83,163],[364,159],[211,138],[408,171],[275,157],[326,155],[149,125],[166,165],[55,157],[68,88],[187,156],[188,169],[358,160],[418,125],[525,135],[202,148],[218,116],[458,88],[323,171],[291,171],[437,82],[509,54],[57,145],[326,178],[70,149],[393,148],[257,129],[162,158],[264,151],[52,85],[51,85],[110,53],[452,49],[535,123],[73,87],[250,127],[396,85],[378,142]]},"village":{"w":360,"h":203,"p":[[27,145],[35,96],[24,94],[94,85],[103,104],[91,97],[80,75],[339,100],[331,145],[59,114],[92,33],[317,103],[35,101],[82,93],[87,33],[92,55],[119,145],[98,109],[102,85],[25,120],[97,104],[91,110],[99,80],[94,68],[108,103],[12,104],[54,110],[90,39],[92,163],[313,119],[210,161],[59,161],[86,45],[324,139],[103,132],[237,161],[274,94],[19,120],[280,130],[80,137],[108,135],[162,162],[153,162],[54,101],[119,112],[102,135],[317,161],[309,162],[32,112],[169,104],[132,161],[252,129],[280,127],[281,107],[33,164],[271,85],[252,117],[96,133],[166,127],[328,161],[83,141],[147,127],[316,111],[28,153],[340,93],[33,161],[147,123],[262,115],[281,118],[45,161],[167,116],[213,100],[18,77],[25,153],[229,117],[269,116],[23,74],[223,108],[26,72],[334,153],[315,94],[120,153],[117,153],[189,116],[122,182],[79,131],[268,101],[211,111],[18,109],[229,98]]},"bay":{"w":360,"h":203,"p":[[335,86],[15,106],[341,91],[15,95],[29,131],[335,91],[40,130],[32,75],[40,127],[341,183],[32,134],[344,186],[3,130],[48,134],[14,100],[21,80],[15,125],[15,130],[7,130],[43,127],[7,138],[51,84],[148,136],[10,79],[48,80],[28,76],[25,75],[37,133],[301,191],[319,171],[268,135],[314,136],[335,122],[154,141],[34,121],[3,79],[96,116],[59,121],[224,162],[316,167],[283,36],[308,174],[302,167],[63,114],[231,150],[226,143],[37,152],[184,167],[308,167],[278,40],[232,157],[55,113],[32,114],[285,32],[95,111],[228,128],[317,92],[6,86],[25,115],[199,167],[269,167],[41,142],[285,29],[347,91],[3,82],[320,167],[236,128],[189,167],[147,167],[225,165],[328,165],[224,128],[332,155],[173,167],[253,167],[22,139],[274,167],[317,80],[221,128],[179,167],[143,167],[36,147],[154,167],[237,144],[284,167],[77,167],[328,84],[44,142],[280,167],[95,167]]},"paris":{"w":360,"h":203,"p":[[75,135],[40,51],[83,73],[98,73],[0,110],[4,122],[68,93],[64,93],[14,70],[44,126],[45,119],[20,127],[14,76],[40,67],[29,69],[17,73],[44,116],[17,121],[3,109],[78,135],[255,116],[21,62],[48,76],[56,94],[51,97],[116,124],[32,133],[239,127],[300,112],[245,127],[103,130],[246,117],[179,130],[309,51],[334,124],[51,94],[74,81],[89,124],[209,136],[58,82],[267,138],[152,122],[27,103],[207,129],[55,68],[294,112],[48,107],[31,106],[58,102],[343,139],[103,123],[164,121],[12,142],[327,111],[337,138],[74,123],[304,150],[161,119],[338,131],[326,138],[157,109],[303,144],[152,110],[276,115],[61,81],[250,120],[320,106],[50,147],[148,104],[162,139],[67,124],[353,139],[279,125],[106,123],[130,144],[340,120],[295,106],[314,125],[302,120],[301,132],[250,126],[255,125],[132,102],[122,99],[292,138],[214,105],[143,124],[302,88],[202,125],[83,97]]},"singapore":{"w":360,"h":203,"p":[[15,86],[139,126],[43,132],[21,131],[232,127],[112,134],[16,144],[154,136],[311,127],[28,143],[232,122],[125,138],[149,134],[119,122],[202,117],[129,129],[216,117],[115,129],[125,141],[125,144],[205,117],[96,122],[81,119],[121,133],[133,122],[54,117],[78,134],[120,160],[61,122],[141,64],[223,133],[105,129],[353,160],[125,127],[298,160],[146,126],[223,128],[65,160],[94,140],[160,119],[221,117],[255,122],[94,133],[283,127],[44,136],[241,160],[158,129],[310,92],[61,135],[220,132],[90,121],[81,129],[265,119],[92,97],[92,136],[291,124],[126,75],[174,119],[143,105],[194,134],[111,69],[255,128],[110,92],[126,72],[81,134],[264,128],[88,77],[264,132],[227,133],[323,128],[320,128],[158,97],[81,64],[55,133],[197,128],[88,97],[73,150],[49,143],[94,90],[251,128],[337,128],[169,153],[93,67],[117,61],[44,120],[194,128],[110,64],[310,122],[127,62],[311,78]]},"a0-0":{"w":360,"h":178,"p":[[16,94],[174,172],[62,125],[62,96],[121,177],[214,175],[26,94],[53,93],[61,93],[56,125],[285,175],[62,83],[146,173],[209,175],[114,112],[66,122],[68,96],[56,97],[166,173],[78,150],[316,165],[25,85],[233,175],[137,173],[16,129],[132,165],[239,174],[281,176],[78,175],[288,154],[347,176],[51,71],[133,174],[323,14],[304,24],[81,174],[50,99],[62,136],[312,23],[81,131],[292,124],[97,118],[197,16],[119,152],[273,166],[53,74],[193,19],[55,158],[344,39],[319,166],[267,163],[165,162],[101,23],[257,25],[209,26],[195,137],[142,36],[195,148],[201,36],[88,112],[193,155],[207,22],[116,158],[195,28],[61,114],[137,161],[273,47],[113,154],[242,37],[112,33],[261,25],[111,149],[118,155],[110,162],[80,31],[194,14],[46,115],[312,11],[114,150],[41,160],[129,31],[49,163],[318,95],[203,146],[161,25],[150,168],[258,132],[106,160],[290,70],[149,59]]},"a0-1":{"w":360,"h":178,"p":[[174,124],[317,160],[16,153],[113,156],[80,124],[160,19],[96,160],[98,14],[174,20],[120,9],[157,170],[177,7],[137,119],[218,24],[166,154],[176,140],[273,135],[72,76],[349,160],[234,29],[97,106],[65,11],[135,172],[132,118],[181,140],[131,170],[72,71],[179,160],[239,14],[150,132],[87,170],[163,172],[84,103],[99,96],[44,99],[73,82],[67,112],[232,106],[270,97],[188,140],[66,120],[23,118],[66,14],[138,12],[281,136],[135,30],[278,135],[210,171],[69,116],[243,144],[125,117],[123,164],[299,86],[228,18],[225,25],[277,141],[262,1],[253,15],[127,110],[216,110],[245,104],[205,8],[112,116],[287,88],[236,154],[69,74],[103,40],[57,85],[307,14],[188,11],[68,104],[79,46],[154,41],[161,53],[164,59],[25,133],[294,81],[20,78],[276,96],[332,148],[116,114],[345,173],[296,143],[86,24],[134,11],[293,91],[174,32],[264,126],[151,114],[165,40]]}}
 const scenes={
  winter:{smoke:[[.147,.345,1,'#fff0e2'],[.789,.52,.7,'#fff0e2']],lamps:[[.054,.585,9],[.756,.683,7]],hearts:[.4835,.68],birds:[.3,.62],comet:1},
  phone:{smoke:[[.188,.67,1,'#fff0e2'],[.735,.735,.7,'#fff0e2']],lamps:[[.057,.775,8],[.702,.79,6]],hearts:[.482,.806]},
  market:{smoke:[[.134,.225,1.1,'#7fa79f'],[.797,.24,1.1,'#7fa79f']],lamps:[[.08,.49,10],[.37,.86,7],[.598,.905,7],[.767,.83,8]],snow:46,comet:1},
  village:{smoke:[[.104,.24,.8,'#9f7ad6'],[.937,.29,.8,'#9f7ad6']],lamps:[[.08,.72,7],[.33,.72,7],[.673,.72,7],[.927,.72,7]],water:[[.2,.83,.57,.74]],snow:42,comet:1},
  bay:{lamps:[[.94,.43,8],[.052,.6,6]],water:[[.2,.93,.64,.76]],petals:['#ffb9d8','#ff8fbd','#ffe3ef'],boat:.655,moon:[.785,.165]},
  paris:{lamps:[[.183,.46,8]],water:[[.25,1,.68,.79]],petals:['#ff9a3c','#e8562f','#ffc65a'],tower:[.858,.165,.58]},
  singapore:{lamps:[[.022,.79,4],[.18,.79,4],[.333,.79,4],[.5,.79,4],[.667,.79,4],[.825,.79,4]],water:[[.16,1,.655,.775]],beams:[[.21,.285],[.3,.29],[.395,.3]],fireworks:[[.62,.2],[.78,.13],[.52,.12]]},
  'a0-0':{smoke:[[.143,.41,1,'#c9b8e6']],water:[[.28,.86,.61,.93]],birds:[.55,.2],lamps:[[.165,.53,5]]},
  'a0-1':{fireflies:34,birds:[.62,.3],sun:[.528,.47]}
 }
 function paintLife(a,W,H,L,s,t,key){
  a.clearRect(0,0,W,H)
  const q=(x,y,w,h,k,o=1)=>{a.globalAlpha=cap(o);a.fillStyle=k;a.fillRect(round(x),round(y),w,h)}
  const plus=(x,y,r,k)=>{x=round(x);y=round(y);q(x,y,1,1,'#ffffff');if(r>0){q(x-r,y,r,1,k);q(x+1,y,r,1,k);q(x,y-r,1,r,k);q(x,y+1,1,r,k)}}
  a.globalCompositeOperation='lighter'
  for(const [u,v,r] of s.lamps||[]){const f=1+.09*sin(t*7+u*40)+.06*sin(t*13+u*9),x=u*W,y=v*H;for(let i=3;i>0;i--){const n=round(r*f*(i*.42+.25));q(x-n,y-n*.55,n*2,round(n*1.1),'#ff9b3a',.075);q(x-n*.55,y-n,round(n*1.1),n*2,'#ff9b3a',.075)}}
  if(s.sun){const n=round(10+1.5*sin(t*1.2));for(let i=1;i<4;i++)q(s.sun[0]*W-n*i,s.sun[1]*H-n*i*.4,n*i*2,round(n*i*.8),'#ffb45a',.07)}
  if(s.moon){const n=9;for(let i=1;i<4;i++)q(s.moon[0]*W-n*i*.7,s.moon[1]*H-n*i*.7,round(n*i*1.4),round(n*i*1.4),'#aab4ff',.045+.015*sin(t))}
  for(const [i,[u,v]] of (s.beams||[]).entries()){const ang=.55*sin(t*.5+i*1.9),k=['#7fd8ff','#ff9ae8','#ffe08a'][i],x=u*W,y=v*H;for(let j=0;j<y;j+=2){const w=1+floor(j*.05);q(x+sin(ang)*j-w/2,y-j,w,2,k,.24*(1-j/y))}}
  a.globalCompositeOperation='source-over'
  // Bulbs: most hold steady, a few dip, a few catch a star.
  L.p.forEach(([x,y],i)=>{const b=sin(t*(1.6+rnd(i,2)*2.2)+rnd(i,5)*6.3)
   if(b>.86)plus(x,y,b>.975?2:1,'#ffe79a');else if(b>.45)q(x,y,1,1,'#fffbe0',.9);else if(b<-.72)q(x,y,1,1,'#8a3a2c',.5)})
  if(s.tower){const [u,v,b]=s.tower;for(let i=0;i<16;i++){const f=floor(t*6)+i*7,p=rnd(f,i),y=v+(b-v)*p,sp=.004+.045*p*p;if(rnd(f,i+9)>.42)plus((u+(rnd(f,i+4)-.5)*2*sp)*W,y*H,rnd(f,3)>.8?1:0,'#fff2b8')}}
  for(const [x0,x1,y0,y1] of s.water||[])for(let i=0;i<64;i++){
   const v=rnd(i,1),y=(y0+(y1-y0)*v)*H,b=sin(t*(1.2+rnd(i,3))+i*2.4);if(b<.15)continue
   const x=(x0+(x1-x0)*rnd(i,2))*W+3*sin(t*.5+i),w=1+round((1+3.4*v)*b);q(x-w/2,y,w,1,i%3===0?'#ffe6b0':i%3===1?'#cfd6ff':'#ffc9a0',.25+.5*b)}
  if(s.boat){const u=mod(t*.012+.35,1.1)-.05,x=(.2+u*.75)*W,y=s.boat*H+round(.6*sin(t*2));q(x-5,y,11,2,'#3a1b3d');q(x-3,y-1,6,1,'#ff8f5a');q(x,y-8,1,7,'#4b2440');for(let j=0;j<6;j++)q(x+1,y-7+j,1+floor(j*.8),1,'#fff0d2');q(x-8,y+2,16,1,'#ffc9a0',.5);plus(x-3,y-2,0,'#ffe08a')}
  for(const [i,[u,v,n,k]] of (s.smoke||[]).entries())for(let j=0;j<11;j++){
   const p=mod(t*.085*(1+.1*i)+j/11,1),r=(1+p*5.2)*n,x=u*W+(p*p*22+2.4*sin(p*8+t*.8+j))*n*(i%2?-1:1)*.8,y=v*H-p*38*n
   a.fillStyle=k
   for(let b=-ceil(r);b<=r;b++)for(let c=-ceil(r);c<=r;c++)if(c*c+b*b<=r*r&&(p<.66||mod(round(x)+c+(round(y)+b),2)===0)){a.globalAlpha=.6*(1-p)**1.15;a.fillRect(round(x)+c,round(y)+b,1,1)}}
  for(let i=0;i<(s.snow||0);i++){const z=rnd(i,4),y=mod(rnd(i,1)*H+t*(7+z*13),H+4)-2,x=mod(rnd(i,2)*W+4*sin(t*.8+i)+t*2.4,W);q(x,y,z>.72?2:1,z>.72?2:1,'#ffffff',.45+z*.5)}
  if(s.petals)for(let i=0;i<20;i++){const z=rnd(i,6),y=mod(rnd(i,1)*H*1.2+t*(6+z*8),H*1.2)-H*.1,x=mod(rnd(i,2)*W+t*(5+z*6)+8*sin(t*.9+i),W+8)-4,f=floor(t*4+i)%4;q(x,y,f%2?1:3,f%2?2:1,s.petals[i%3]);if(f===2)q(x+1,y+1,2,1,s.petals[(i+1)%3])}
  for(let i=0;i<(s.fireflies||0);i++){const x=(rnd(i,1)+.04*sin(t*.4+i))*W,y=(.32+.62*rnd(i,2)+.03*sin(t*.7+i*3))*H,b=sin(t*(1+rnd(i,3))+i*4);if(b<0)continue;a.globalCompositeOperation='lighter';const n=1+round(b*2);q(x-n,y-1,n*2+1,3,'#d7a02a',.3*b);q(x-1,y-n,3,n*2+1,'#d7a02a',.3*b);a.globalCompositeOperation='source-over';q(x,y,1,1,'#fffcc0',b*1.4)}
  if(s.birds)for(let i=0;i<5;i++){const u=mod(t*.011+.16*(i>2?1:0)+i*.022,1.3)-.15,x=u*W,y=s.birds[1]*H+[0,3,6,-9,-5][i]+2*sin(t*.6+i),f=floor(t*5+i*1.7)%4,d=f===0?-1:f===2?1:0;q(x-2,y+d,2,1,'#6a3560',.8);q(x+1,y+d,2,1,'#6a3560',.8);q(x,y,1,1,'#6a3560',.8)}
  if(s.comet){const p=mod(t,11)/1.1;if(p<1){const x=(.78-.34*p)*W,y=(.05+.2*p)*H;for(let j=0;j<16;j++)q(x+j*1.6,y-j*.94*(H/W)*1.4,j<4?2:1,1,j<3?'#ffffff':'#ffe9b0',(1-j/16)*sin(p*PI))}}
  for(const [i,[u,v]] of (s.fireworks||[]).entries()){const p=mod(t*.42+i*.37,1.35);if(p>1)continue;const k=['#ffd76a','#ff8fc6','#8fe8ff'][i]
   if(p<.28){q(u*W,(v+(1-p/.28)*.4)*H,1,4,'#fff3c0')}else{const r=(1-(1-(p-.28)/.72)**2.4)*20;for(let j=0;j<18;j++){const g=j*PI/9;for(let l=0;l<3;l++){const z=r-l*2.4;if(z>0)q(u*W+cos(g)*z,v*H+sin(g)*z+(p-.28)**2*13,1,1,l?k:'#ffffff',(1.12-p)*(1-l*.28))}}}}
  if(s.hearts)for(let i=0;i<3;i++){const p=mod(t*.16+i/3,1),x=round(s.hearts[0]*W+3.6*sin(p*7+i*2)),y=round(s.hearts[1]*H-p*30),o=p<.1?p*10:p>.7?(1-p)/.3:1,big=i%2===0
   const rows=big?['.r.r.','rpRrr','rRRRr','.rRr.','..r..']:['r.r','RRR','.R.'];rows.forEach((r,j)=>{for(let c=0;c<r.length;c++)if(r[c]!=='.')q(x+c-2,y+j,1,1,r[c]==='p'?'#ffd9cf':r[c]==='R'?'#ea3f58':'#8e1a3c',o)})}
  a.globalAlpha=1;a.globalCompositeOperation='source-over'
 }
 function living(key){
  const L=LIGHTS[key],s=scenes[key];if(!L||!s)return null
  const el=document.createElement('canvas');el.width=L.w;el.height=L.h;el.className='living';el.setAttribute('aria-hidden','true')
  const a=el.getContext('2d');if(calm)return el
  enlist(el,t=>paintLife(a,L.w,L.h,L,s,t,key));return el
 }
 return {sprite,garland,bank,living}
})()
