// Storefront pictures that are drawn, not loaded: the night that closes the
// page above the footer, and the three small scenes under "Give it like a
// real gift". Whole pixels, twelve frames a second, lit from the upper left,
// so they sit beside the painted worlds and the cast without arguing.
// Nothing here animates when motion is reduced or the page is paused.
(()=>{
 const {sin,cos,floor,round,ceil,max,min,abs,PI,hypot}=Math
 const rnd=(i,s)=>{const n=sin(i*127.1+s*311.7)*43758.5453;return n-floor(n)}
 const cap=(v,a=0,b=1)=>max(a,min(b,v)),smooth=t=>(t=cap(t),t*t*(3-2*t))
 const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
 let calm=false
 try{const q=matchMedia('(prefers-reduced-motion: reduce)');calm=q.matches;q.addEventListener?.('change',()=>{calm=q.matches})}catch{}
 const still=()=>calm||document.body.classList.contains('stillPage')
 const INK='#4a1a35',PAPER='#fff8e6',SHADE='#f1d9bd',RED='#e2445c',DEEP='#b3213f',BLUSH='#ffb3bb',GOLD='#ffd458',AMBER='#f0a03c',MINT='#2cb5a2'

 // --- a small plotting kit on a low canvas ----------------------------------
 function plot(a){
  const k={
   box(x,y,w,h,c){a.fillStyle=c;a.fillRect(round(x),round(y),round(w),round(h))},
   clear(x,y,w,h){a.clearRect(round(x),round(y),round(w),round(h))},
   dot(x,y,c){a.fillStyle=c;a.fillRect(round(x),round(y),1,1)},
   frame(x,y,w,h,fill,edge=INK){k.box(x+1,y,w-2,h,edge);k.box(x,y+1,w,h-2,edge);k.box(x+1,y+1,w-2,h-2,fill)},
   line(x,y,X,Y,c){
    x=round(x);y=round(y);X=round(X);Y=round(Y)
    const dx=abs(X-x),dy=-abs(Y-y),sx=x<X?1:-1,sy=y<Y?1:-1;let e=dx+dy
    for(let n=0;n<400;n++){k.dot(x,y,c);if(x===X&&y===Y)break;const e2=2*e;if(e2>=dy){e+=dy;x+=sx}if(e2<=dx){e+=dx;y+=sy}}
   },
   disc(cx,cy,r,c){for(let y=ceil(cy-r);y<=cy+r;y++)for(let x=ceil(cx-r);x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r+.3)k.dot(x,y,c)},
   art(x,y,rows,keys){rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const c=keys[row[i]];if(c)k.dot(x+i,y+j,c)}})},
   glint(x,y,s,c='#fff6c9'){if(s<=0)return;k.dot(x,y,c);if(s>.45){k.dot(x-1,y,c);k.dot(x+1,y,c);k.dot(x,y-1,c);k.dot(x,y+1,c)}if(s>.85){k.dot(x-2,y,c);k.dot(x+2,y,c);k.dot(x,y-2,c);k.dot(x,y+2,c)}}
  }
  return k
 }
 const heart=['.RR.RR.','RHRRRRD','RRRRRRD','.RRRRD.','..RRD..','...D...'],heartKeys={R:RED,H:BLUSH,D:DEEP}

 // --- three small scenes ------------------------------------------------------
 const scenes={
  // An envelope with a wax heart, and the printed card that goes inside it.
  card(k,t){
   k.box(7,33,36,1,'#e9cfc4');k.box(10,34,30,1,'#f3e2d6')
   k.frame(3,14,28,19,'#ffd3cf');k.box(4,29,26,3,'#f3b4b6')
   k.line(4,15,16,24,INK);k.line(29,15,17,24,INK);k.line(5,15,16,23,'#ffe6e0');k.line(28,15,17,23,'#ffe6e0')
   k.line(4,31,11,24,'#e79aa2');k.line(29,31,22,24,'#e79aa2')
   k.art(13,21,heart,heartKeys);k.box(13,27,7,1,'#c98289')
   const lift=still()?0:round(1.2*sin(t*1.6))
   const x=25,y=3+lift
   k.box(x+2,y+27-lift,17,1,'#d8b9b0')
   k.frame(x,y,20,27,PAPER);k.box(x+1,y+24,18,2,SHADE);k.box(x+17,y+1,2,23,'#fbeed6')
   k.box(x+3,y+3,14,9,'#ffe1c4');k.box(x+3,y+10,14,2,'#f6b9a8')
   // the two of them, very small
   k.box(x+4,y+9,5,3,MINT);k.box(x+4,y+5,5,4,'#ffd1a6');k.box(x+4,y+4,5,2,'#7a4030');k.dot(x+4,y+6,'#7a4030')
   k.dot(x+5,y+7,INK);k.dot(x+7,y+7,INK)
   k.box(x+11,y+9,5,3,RED);k.box(x+11,y+5,5,4,'#f6c39a');k.box(x+11,y+4,5,2,'#2a1238');k.box(x+10,y+5,1,4,'#2a1238');k.box(x+16,y+5,1,4,'#2a1238')
   k.dot(x+12,y+7,INK);k.dot(x+14,y+7,INK)
   k.dot(x+9,y+5,RED);k.dot(x+10,y+4,RED);k.dot(x+9,y+3,'#ff8f9b')
   k.box(x+3,y+14,7,1,'#c9a38f');k.box(x+3,y+16,5,1,'#dcc0ad');k.box(x+3,y+20,6,1,RED)
   // a code to scan
   const qx=x+11,qy=y+14
   k.box(qx,qy,7,7,INK)
   for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(rnd(i*5+j,9)>.45||(i<2&&j<2)||(i>2&&j<2)||(i<2&&j>2))continue;else k.dot(qx+1+i,qy+1+j,PAPER)
   k.dot(qx+1,qy+1,PAPER);k.dot(qx+5,qy+1,PAPER);k.dot(qx+1,qy+5,PAPER);k.dot(qx+3,qy+3,PAPER)
   const s=still()?.6:.5+.5*sin(t*2.3)
   k.glint(x+21,y-1,s);k.glint(5,9,1-s,'#ffe9a8')
  },
  // The print they keep: the night they lit above, the letter below.
  keep(k,t){
   k.box(9,33,32,1,'#e9cfc4');k.box(12,34,26,1,'#f3e2d6')
   const lift=still()?0:round(1.1*sin(t*1.4)),x=12,y=4+lift
   k.box(x+3,y+28-lift,20,1,'#d8b9b0')
   k.frame(x,y,24,28,PAPER);k.box(x+1,y+25,22,2,SHADE)
   k.box(x+2,y+2,20,12,'#34265f');k.box(x+2,y+10,20,2,'#56408c');k.box(x+2,y+12,20,2,'#f1e4f0')
   const lit=still()?3:1+floor(t*.8)%3
   ;[x+6,x+12,x+18].forEach((lx,i)=>{k.dot(lx,y+2,INK);k.box(lx-1,y+3,3,3,i<lit?GOLD:'#8a79b5');if(i<lit){k.dot(lx,y+4,'#fff6c9');k.dot(lx,y+6,AMBER)}})
   k.box(x+8,y+9,3,4,MINT);k.box(x+8,y+7,3,2,'#ffd1a6');k.box(x+8,y+7,3,1,'#7a4030')
   k.box(x+13,y+9,3,4,RED);k.box(x+13,y+7,3,2,'#f6c39a');k.box(x+13,y+7,3,1,'#2a1238')
   k.dot(x+11,y+8,'#ff8f9b')
   k.box(x+3,y+16,10,1,DEEP);k.box(x+3,y+19,18,1,'#c9a38f');k.box(x+3,y+21,16,1,'#dcc0ad');k.box(x+3,y+23,9,1,'#dcc0ad');k.box(x+16,y+23,5,1,DEEP)
   k.box(x+8,y-2,8,3,'#ffe3a1');k.box(x+8,y-2,8,1,'#fff1c9')
   const s=still()?.6:.5+.5*sin(t*2.3)
   k.glint(x+27,y+2,s);k.glint(6,12,1-s,'#ffe9a8')
  },
  // A wrapped box waiting beside a clock. It hops when the hand reaches twelve.
  moment(k,t){
   const step=still()?10:floor(t*1.6)%12,pop=!still()&&step===0?1:0
   k.box(5,33,38,1,'#e9cfc4');k.box(9,34,30,1,'#f3e2d6')
   // gift
   const gy=17-pop
   k.frame(3,gy+4,19,12+pop,RED);k.box(4,gy+13+pop,17,2,DEEP);k.box(4,gy+5,2,8,'#f47a86')
   k.frame(2,gy,21,6,'#f25c70');k.box(3,gy+1,19,1,'#ff97a2')
   k.box(11,gy+1,3,15+pop,GOLD);k.box(13,gy+1,1,15+pop,AMBER)
   k.art(7,gy-5,['.KK...KK.','KGGK.KGGK','KGAGKGAGK','.KGGAGGK.','..KKGKK..'],{K:INK,G:GOLD,A:AMBER})
   // clock
   const cx=34,cy=17
   k.box(cx-7,cy+9,3,3,INK);k.box(cx+5,cy+9,3,3,INK);k.box(cx-6,cy+9,1,2,AMBER);k.box(cx+6,cy+9,1,2,AMBER)
   k.disc(cx-6,cy-9,3,INK);k.disc(cx+6,cy-9,3,INK);k.disc(cx-6,cy-9,2,GOLD);k.disc(cx+6,cy-9,2,GOLD);k.dot(cx-7,cy-10,'#fff3b8');k.dot(cx+5,cy-10,'#fff3b8')
   k.box(cx-1,cy-13,3,3,INK);k.dot(cx,cy-12,GOLD)
   k.disc(cx,cy,10,INK);k.disc(cx,cy,9,AMBER);k.disc(cx-.5,cy-.5,8.2,GOLD);k.disc(cx,cy,7,PAPER)
   for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++)if(x*x+y*y<=49&&x+y>6)k.dot(cx+x,cy+y,SHADE)
   for(let n=0;n<12;n++){const a=n*PI/6;k.dot(cx+round(sin(a)*6),cy-round(cos(a)*6),n%3?'#c9a38f':INK)}
   k.line(cx,cy,cx-3,cy-2,INK)
   const a=step*PI/6;k.line(cx,cy,cx+round(sin(a)*5),cy-round(cos(a)*5),RED)
   k.dot(cx,cy,INK)
   if(pop){k.glint(13,gy-8,1);k.glint(1,gy+1,.6,'#ffe9a8');k.glint(24,gy-2,.6,'#ffe9a8')}
   // the bells ring
   if(pop){k.dot(cx-10,cy-12,INK);k.dot(cx-11,cy-10,INK);k.dot(cx+10,cy-12,INK);k.dot(cx+11,cy-10,INK)}
  },
  // A page of the letter, and a pencil going back over one line.
  fix(k,t){
   const loop=still()?.78:(t*.42)%1,write=smooth((loop-.08)/.52),done=loop>.66
   k.box(6,33,34,1,'#e9cfc4');k.box(9,34,28,1,'#f3e2d6')
   k.frame(4,3,30,30,PAPER);k.box(5,30,28,2,SHADE);k.box(31,4,2,26,'#fbeed6')
   for(let j=0;j<6;j++)k.clear(28+j,3+j,6-j,1)
   k.line(27,3,33,9,INK);k.line(27,4,27,9,INK);k.line(27,9,33,9,INK);for(let j=0;j<5;j++)k.box(28,4+j,1+j,1,j<2?PAPER:SHADE)
   k.box(8,8,14,1,'#c9a38f');k.box(8,12,19,1,'#dcc0ad');k.box(8,24,17,1,'#dcc0ad');k.box(8,28,9,1,'#dcc0ad')
   // the old words, struck through, and the new ones above the line
   const len=round(17*write)
   k.box(8,20,19,1,'#ecd5c2');if(len>0)k.box(8,18,len,1,RED)
   if(len>3)k.box(8,16,min(len-3,9),1,'#f08a94')
   if(done)k.art(27,14,['R.R','RRR','.R.'],{R:RED})
   // pencil, held at the tip
   const tx=8+len,ty=18-(done?round(3*smooth((loop-.66)/.2)):0)+(still()||done?0:round(sin(t*17))*.5)
   const body=['.........KKK','........KPPK','.......KPPKK','......KSSK..','.....KGGK...','....KGAK....','...KGAK.....','..KGAK......','.KWAK.......','KWWK........','KIK.........','K...........']
   k.art(tx,ty-11,body,{K:INK,P:BLUSH,S:'#c9c2d8',G:GOLD,A:AMBER,W:'#ffe7c4',I:'#5a3a4a'})
   if(done)k.glint(30,11,cap((loop-.7)/.12)*(1-smooth((loop-.9)/.1)))
  }
 }
 // --- the workshop: what a sender watches while their game is designed --------
 // A little diorama is sketched, filled, furnished and finally visited by two
 // small people. Its five lanterns follow the same clock as the status line.
 const marks=[0,6.5,14.5,23,34.5]
 const person=(k,x,y,hair,coat,step,flip)=>{
  k.box(x+1,y,3,2,hair);k.dot(x,y+1,hair);k.dot(x+4,y+1,hair)
  k.box(x+1,y+2,3,2,'#ffd1a6');k.dot(flip?x+1:x+3,y+2,INK)
  k.box(x,y+4,5,3,coat);k.dot(flip?x+4:x,y+5,'#ffd1a6')
  k.dot(x+1,y+7,step?INK:'#6b3a4a');k.dot(x+3,y+7,step?'#6b3a4a':INK)
  if(step)k.dot(x+(flip?0:4),y+7,INK)
 }
 scenes.workshop=(k,t,a)=>{
  const quiet=still();if(quiet)t=60
  const W=120,H=64,L=5,T=4,R=115,B=49,G=38
  // parchment, with the faint grid a level is planned on
  k.frame(1,0,W-2,54,'#fff4dc');k.box(2,51,W-4,2,'#f1dcb8')
  for(let y=T+2;y<B;y+=6)for(let x=L+3;x<R;x+=6)k.dot(x,y,'#ead6b2')
  const sky=['#4a2f7c','#6a3a8c','#93478f','#c25f92','#ea7f8c','#ffa983','#ffd0a0']
  // 1. a pencil finds the horizon and two hills
  const draw=cap(t/4),hills=cap((t-2)/4)
  const hillY=x=>G-round(9*max(0,sin((x-12)/46*PI))**1.4)-round(6*max(0,sin((x-58)/52*PI))**1.6)
  if(t<9){
   for(let x=L;x<L+(R-L)*draw;x++)k.dot(x,G,'#c9a38f')
   for(let x=L;x<L+(R-L)*hills;x+=2)k.dot(x,hillY(x),'#d9b9a6')
  }
  // 2. colour arrives: sky from the top, ground from below, then the sun
  const fill=cap((t-6.5)/5),land=cap((t-9)/4)
  if(fill>0){
   const rows=round((G-T)*fill)
   for(let y=T;y<T+rows;y++)for(let x=L;x<R;x++){
    const v=(y-T)/(G-T)*(sky.length-1)+(bayer[(y&3)*4+(x&3)]-7.5)/18,edge=y>=T+rows-2&&fill<1&&(x+y)%2
    if(!edge)k.dot(x,y,sky[cap(round(v),0,sky.length-1)])
   }
  }
  const sun=cap((t-11)/.6)
  if(sun>0){const r=5*(sun<1?1.25-.25*sun:1)*min(1,sun*1.4);a.globalAlpha=.25;k.disc(86,27,r+3,'#ffe9b0');a.globalAlpha=1;k.disc(86,27,r,'#fff0c2');k.disc(85,26,r*.55,'#fffbe6')}
  if(land>0)for(let x=L;x<R;x++){
   const top=hillY(x),rise=round((B-top)*land)
   for(let y=B-1;y>=B-rise;y--)k.dot(x,y,y===top?'#9be08a':y<top+3?'#57b06c':y<G+4?'#3f8f62':'#2f7358')
  }
  if(t>13)for(let i=0;i<9;i++){const x=L+8+floor(rnd(i,5)*(R-L-16)),y=hillY(x)+2+floor(rnd(i,9)*5);if(y<B-1)k.dot(x,y,i%3?'#ffe08a':'#ff9fb0')}
  // 3. furniture drops in, one piece at a time, and the controls blink on
  const drop=at=>{const u=cap((t-at)/.45);return u<=0?null:round(-7*(1-u)*(1-u)+(u<1?0:0)-(u>.7&&u<1?1:0))}
  const tree=(x,d)=>{const y=hillY(x)+d;k.box(x,y-3,1,4,'#6a3a2e');k.disc(x,y-7,3.4,'#1f5f4c');k.disc(x-.6,y-7.8,2.3,'#2f8a5e');k.dot(x-1,y-9,'#8fe08a')}
  let d
  if((d=drop(15))!==null)tree(20,d)
  if((d=drop(16.5))!==null){
   const x=40,y=hillY(44)+d
   k.box(x,y-6,9,7,'#fff1d6');k.box(x,y-6,1,7,'#e9cfa8');k.box(x+3,y-3,2,4,'#8e2442')
   for(let j=0;j<4;j++)k.box(x-1+j,y-7-j,11-j*2,1,j?'#c3304a':'#8e2442')
   k.box(x+6,y-5,2,2,t>34.5?'#ffd458':'#7fb3d8');k.box(x+7,y-11,1,3,'#8e2442')
  }
  if((d=drop(18))!==null)tree(72,d)
  if((d=drop(19.5))!==null){
   const x=99,y=hillY(x)+d,lit=t>34.5
   k.box(x,y-9,1,10,INK);k.box(x-1,y-12,3,3,lit?'#ffd458':'#b9a6c9');k.box(x-1,y-13,3,1,INK)
   if(lit){a.globalAlpha=.22+(quiet?0:.06*sin(t*5));k.disc(x,y-10,5,'#ff9a3c');a.globalAlpha=1;k.dot(x,y-11,'#fff6d2')}
  }
  if(t>14.5&&t<23&&!quiet){
   // the brush follows the newest piece
   const bx=t<16.5?20:t<18?44:t<19.5?72:99,by=hillY(bx)-16+round(sin(t*9))
   k.art(bx+2,by,['....K','...KW','..KW.','.KO..','KR...'],{K:INK,W:'#f1d9bd',O:AMBER,R:RED})
  }
  const pad=cap((t-20.5)/.5)
  if(pad>0&&(quiet||pad>=1||floor(t*10)%2)){
   k.frame(R-20,B-10,18,8,'#3a1838',INK)
   k.box(R-17,B-7,5,1,'#ffe9c4');k.box(R-15,B-9,1,5,'#ffe9c4')
   k.box(R-9,B-8,2,2,RED);k.box(R-6,B-6,2,2,GOLD)
  }
  // 4. the two of them walk in from either side
  const walk=cap((t-23)/6.5),lx=round(-6+(50+6)*smooth(walk)),rx=round(W+1-(W+1-64)*smooth(walk))
  if(t>23){
   const step=walk<1&&!quiet&&floor(t*6)%2===0
   person(k,lx,hillY(lx+2)-8,'#7a4030',MINT,step,false)
   person(k,rx,hillY(rx+2)-8,'#2a1238',RED,step,true)
  }
  const star=cap((t-30)/.5)
  if(star>0&&t<34.5)k.glint(59,hillY(59)-19-round(2*sin(t*3)),.5+.5*abs(sin(t*4)),'#fff3b8')
  // 5. and recognise the place
  if(t>34.5){
   const up=quiet?0:round(1.5*sin(t*2.4)),pop=cap((t-34.5)/.4)
   if(pop>=1||floor(t*12)%2)k.art(56,hillY(59)-17+up,heart,heartKeys)
   for(let i=0;i<7;i++){const tw=quiet?.8:.5+.5*sin(t*(1.2+rnd(i,3))+i*2);if(tw>.5)k.dot(L+6+floor(rnd(i,31)*(R-L-12)),T+2+floor(rnd(i,37)*12),tw>.8?'#fff6d8':'#d9c4f0')}
  }
  // five lanterns keep count underneath
  for(let i=0;i<5;i++){
   const x=W/2-28+i*14,on=t>=marks[i],now=on&&(i===4?t<marks[4]+3:t<marks[i+1])
   k.box(x,57,3,1,INK);k.box(x-1,58,5,5,INK);k.box(x,59,3,3,on?(now&&!quiet&&floor(t*3)%2?'#fff3c4':'#ffc04c'):'#e3cdb0')
   if(on){a.globalAlpha=.25;k.box(x-2,57,7,7,'#ff9a3c');a.globalAlpha=1;k.box(x,59,3,3,now&&!quiet&&floor(t*3)%2?'#fff3c4':'#ffc04c')}
  }
 }
 function workshop(panel){
  const status=panel.querySelector('.scene-status')
  if(!status||!status.textContent.trim()||panel.querySelector('canvas.scene-wait'))return
  const el=document.createElement('canvas')
  el.className='scene-wait';el.width=120;el.height=64;el.setAttribute('aria-hidden','true')
  status.after(el)
  const a=el.getContext('2d');if(!a)return
  const k=plot(a),start=performance.now()
  let last=-1
  function frame(ms){
   if(!el.isConnected)return
   if(panel.getAttribute('aria-busy')!=='true'){el.remove();return}
   const tick=still()?0:floor(ms/83)
   if(tick!==last){last=tick;a.clearRect(0,0,120,64);scenes.workshop(k,(ms-start)/1000,a)}
   requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
 // Nothing has been sent from this browser yet: a letterbox with its door open,
 // its flag down, and one moth looking in.
 scenes.empty=(k,t)=>{
  const quiet=still(),bob=quiet?0:round(sin(t*1.7)*1.5)
  k.box(10,33,28,1,'#e9cfc4');k.box(14,34,20,1,'#f3e2d6')
  k.box(22,20,4,13,'#8a5338');k.box(22,20,1,13,'#b9774c');k.box(25,20,1,13,'#6a3a2e')
  k.frame(9,7,30,14,RED);k.box(10,8,28,2,'#f47a86');k.box(10,18,28,2,DEEP);k.box(11,6,26,1,INK);k.box(12,6,24,1,'#f47a86');k.box(11,7,26,1,RED)
  k.frame(10,9,11,11,'#2a1238',INK);k.box(11,17,9,2,'#3d2148')
  k.frame(2,17,10,4,'#ffb3bb',INK);k.box(3,18,8,1,'#ffd9dd')
  k.box(36,14,2,5,INK);k.frame(36,17,9,5,GOLD,INK);k.box(37,18,7,1,'#fff3b8')
  k.art(24,11,heart,{R:'#f9a8b2',H:'#ffd9dd',D:'#e98a96'})
  const mx=16+round((quiet?0:3*sin(t*1.1))),my=3+bob,open=quiet||floor(t*10)%2
  k.dot(mx,my,'#5a3b4d');if(open){k.box(mx-2,my-1,2,2,'#f1d9bd');k.box(mx+1,my-1,2,2,'#f1d9bd')}else{k.box(mx-1,my-2,1,2,'#e3c9a8');k.box(mx+1,my-2,1,2,'#e3c9a8')}
  k.glint(41,6,quiet?.6:.5+.5*sin(t*2.2),'#ffe9a8')
 }
 function vignette(el){
  const kind=el.dataset.art
  if(!scenes[kind]||kind==='workshop'||el.dataset.ready)return
  el.dataset.ready='1';el.width=48;el.height=36
  const a=el.getContext('2d');if(!a)return
  const k=plot(a)
  let last=-1,seen=true
  try{new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(el)}catch{}
  const start=performance.now()-rnd(kind.length,3)*4000
  function frame(ms){
   if(!el.isConnected)return
   const tick=still()?0:floor(ms/83)
   if(seen&&tick!==last){last=tick;a.clearRect(0,0,48,36);scenes[kind](k,(ms-start)/1000)}
   requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }

 // --- the night above the footer --------------------------------------------
 const balloon=['....KKKKK....','..KKRRWRRKK..','.KRRWWRWWRRK.','KHRWWRRRWWRDK','KHRWWRRRWWRDK','KHRWWRRRWWRDK','KRRWWRRRWWRDK','.KRRWWRWWRDK.','.KRRWWRWWRDK.','..KRRWRWRDK..','...KRRRRDK...','....KGGGK....','....K...K....','.....K.K.....','....KOOOK....','....KOAOK....','.....KKK.....']
 const balloonKeys={K:'#231033',R:'#e2445c',W:'#fff1d6',H:'#ff8f9b',D:'#a51f3d',O:'#c57648',A:'#eda55e',G:'#ffd458'}
 function horizon(el){
  if(el.dataset.ready)return
  el.dataset.ready='1'
  const a=el.getContext('2d');if(!a)return
  const k=plot(a),H=76
  let W=0,S=3,last=-1,seen=false,woke=0,back=null
  const sky=['#1b1440','#21184a','#2a1c56','#372262','#4a2a70','#63347d','#834287','#a8528c','#cf668c','#f08588','#ffad86']
  const NIGHT='#2b1433',FAR='#3b2566',FARLIT='#4d3180',MID='#321c4f',SNOW='#fffaf3',SNOWSHADE='#e8dcf2'
  function size(){
   const w=el.clientWidth||innerWidth
   S=w>=900?3:2
   const next=ceil(w/S)
   if(next===W)return
   W=next;seat=round(W*(W<260?.3:.36));el.width=W;el.height=H;el.style.height=H*S+'px';back=null;last=-1
  }
  const ridge=(x,seed,base,amp)=>base-amp*(.5+.5*sin(x*.021+seed))-amp*.45*(.5+.5*sin(x*.057+seed*2.3))-amp*.2*sin(x*.13+seed*5)
  const farY=x=>round(ridge(x,1.7,50,15)),midY=x=>round(ridge(x,4.2,60,9)),nearY=x=>round(62+4*sin(x*.03+2)+2*sin(x*.083))
  // Everything that never moves is drawn once.
  function still_layer(){
   const e=document.createElement('canvas');e.width=W;e.height=H
   const b=e.getContext('2d'),p=plot(b)
   // sky in stepped bands, lightest at the horizon
   const top=5,low=47
   for(let y=0;y<low+11;y++)for(let x=0;x<W;x++){
    const v=cap((y-top)/(low-top))**1.35*(sky.length-1)+(bayer[(y&3)*4+(x&3)]-7.5)/16*.9
    p.dot(x,y,sky[cap(round(v),0,sky.length-1)])
   }
   p.box(0,low+11,W,H-low-11,NIGHT)
   // far range with a little moonlight on the left of each peak
   for(let x=0;x<W;x++){const y=farY(x);p.box(x,y,1,H-y,FAR);if(farY(x+1)>y||farY(x+2)>y){p.dot(x,y,FARLIT);p.dot(x,y+1,FARLIT);if(farY(x+1)>y+1)p.dot(x,y+2,FARLIT)}}
   // the middle hills carry the village
   for(let x=0;x<W;x++){const y=midY(x);p.box(x,y,1,H-y,MID);p.dot(x,y,'#43276a')}
   const pine=(x,y,h,c)=>{for(let j=0;j<h;j++){const w=1+floor(j*.7)-(j%3===2?1:0);p.box(x-w,y-h+j,w*2+1,1,c)}p.box(x,y,1,2,c)}
   for(let i=0;i<W/9;i++){const x=round(rnd(i,3)*W),y=midY(x);if(rnd(i,8)>.3)pine(x,y+1,4+floor(rnd(i,5)*4),'#2a163f')}
   // near ground, the colour of the footer below it
   for(let x=0;x<W;x++){const y=nearY(x);p.box(x,y,1,H-y,NIGHT);p.dot(x,y,'#3a1c46')}
   for(let i=0;i<W/14;i++){const x=round(rnd(i,21)*W),y=nearY(x);if(abs(x-seat)>12)pine(x,y+1,6+floor(rnd(i,25)*6),'#1f0e28')}
   return e
  }
  const houses=()=>{
   const out=[],n=max(3,round(W/38))
   for(let i=0;i<n;i++){const x=round((i+.5+(rnd(i,41)-.5)*.6)*W/n);out.push({x,y:midY(x+4)+2,w:9+floor(rnd(i,44)*4),tall:rnd(i,47)>.6})}
   return out
  }
  let town=[],seat=0
  const snowy=document.documentElement.dataset.season==='christmas'
  function paint(t){
   back??=(town=houses(),still_layer())
   a.clearRect(0,0,W,H);a.drawImage(back,0,0)
   const motion=!still()
   // stars and one that falls now and then
   for(let i=0;i<W/3.2;i++){
    const x=floor(rnd(i,61)*W),y=7+floor(rnd(i,67)**1.6*30)
    if(y>farY(x)-3)continue
    const tw=motion?.5+.5*sin(t*(.6+rnd(i,71)*1.8)+i):.7,big=rnd(i,73)>.9
    if(tw<.25)continue
    k.dot(x,y,tw>.7?'#fff6d8':'#b9a6e6')
    if(big&&tw>.6){k.dot(x-1,y,'#c9b8f0');k.dot(x+1,y,'#c9b8f0');k.dot(x,y-1,'#c9b8f0');k.dot(x,y+1,'#c9b8f0')}
   }
   if(motion){const life=(t%17)/1.1;if(life<1){const x=W*(.2+.5*rnd(floor(t/17),5))+life*26,y=11+life*9;for(let j=0;j<6;j++)k.dot(x-j*2,y-j*.7,j<2?'#fff6d8':j<4?'#c9b8f0':'#7d68b8')}}
   // crescent moon
   const mx=round(W*(W<260?.8:.86)),my=20
   for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){
    if(x*x+y*y>30.3||(x-2.6)**2+(y+1.8)**2<=22)continue
    k.dot(mx+x,my+y,x<-3||y>3?'#ffe08a':'#fff3cc')
   }
   a.globalAlpha=.12;k.disc(mx-1,my,9,'#ffe9b0');a.globalAlpha=1
   // the balloon crosses the whole sky in about two minutes
   const trip=motion?(t/130+.18)%1:.32,bx=round(-14+(W+28)*trip),by=round(18+3*sin(t*.5)+4*sin(trip*9))
   k.art(bx,by,balloon,balloonKeys)
   if(motion&&floor(t*3)%7<3){k.dot(bx+6,by+12,'#ffd98a');k.dot(bx+6,by+13,'#ffb45a')}
   // the village: warm windows, a little smoke
   town.forEach((h,i)=>{
    const {x,y,w}=h,wall=h.tall?8:6,top=y-wall,half=ceil(w/2)
    // chimney first, so the roof overlaps its foot
    k.box(x+w-3,top-half+1,2,half,'#1a0b24');k.box(x+w-4,top-half,4,1,snowy?'#fffaf3':'#6a3a78')
    k.box(x,top,w,wall,'#2a1538');k.box(x,top,2,wall,'#472a5e');k.box(x+w-1,top,1,wall,'#1d0d28')
    for(let j=0;j<half;j++){const inset=half-1-j;k.box(x-1+inset,top-half+j,w+2-inset*2,1,snowy?(j<2?'#fffaf3':'#d9cdf0'):(j<1?'#f08fa0':j<3?'#c95f7c':'#9c4470'))}
    k.box(x-1,top,w+2,1,'#8f7fc0')
    const lit=woke>i/town.length
    const glow=lit?(motion&&sin(t*(1.1+rnd(i,81))+i*2)>.93?'#ffb45a':'#ffd98a'):'#3d2757'
    k.box(x+2,top+2,2,3,glow);k.box(x+w-4,top+2,2,3,lit&&rnd(i,83)>.3?glow:'#3d2757')
    if(h.tall)k.box(x+round(w/2)-1,top+5,2,3,'#1a0b24')
    if(lit){a.globalAlpha=.18;k.box(x+1,top+1,4,5,'#ffb45a');a.globalAlpha=1;k.box(x+2,top+2,2,3,glow)}
    if(motion&&lit&&rnd(i,87)>.35)for(let j=0;j<3;j++){const age=(t*.35+j/3+rnd(i,89))%1;if(age<.9)k.dot(x+w-3+round(sin(age*5+i)*1.5+age*2),top-half-1-round(age*8),age<.5?'#b3a4d8':'#7d68b8')}
   })
   // a string of lanterns across the near ground comes on one at a time
   const n=max(4,round(W/30)),sag=x=>round(nearY(x)-13+5*sin(PI*((x%(W/2))/(W/2))))
   for(let x=0;x<W;x++)if(x%2===0)k.dot(x,sag(x)-2,'#1a0b24')
   for(let i=0;i<n;i++){
    const x=round((i+.5)*W/n),y=sag(x),lit=woke*n>i+.4,f=motion?.5+.5*sin(t*2.3+i*1.9):.8
    k.box(x-1,y-2,3,1,'#1a0b24');k.box(x-1,y-1,3,4,lit?'#ffb45a':'#4a2c58');k.box(x-1,y+3,3,1,'#1a0b24')
    if(lit){k.dot(x,y,'#fff3c4');k.dot(x,y+1,f>.5?'#fff3c4':'#ffd98a')
     a.globalAlpha=.1+.05*f;k.disc(x,y+1,6,'#ff9a3c');a.globalAlpha=.16+.07*f;k.disc(x,y+1,3.6,'#ffae52');a.globalAlpha=1
     k.box(x-1,y-1,3,4,'#ffb45a');k.dot(x,y,'#fff3c4');k.dot(x,y+1,f>.5?'#fff3c4':'#ffd98a')}
   }
   // two people and a cat on a bench, with a lantern of their own to see by
   {
    const by=nearY(seat)-8,lx=seat+11,lit=woke>.5,f=motion?.5+.5*sin(t*2.1+1):.8
    k.box(lx,by-4,1,13,'#150919');k.box(lx-1,by-8,3,1,'#150919');k.box(lx-1,by-7,3,4,lit?'#ffb45a':'#4a2c58')
    if(lit){a.globalAlpha=.13+.05*f;k.disc(lx,by-4,12,'#ff9a3c');a.globalAlpha=.2+.06*f;k.disc(lx,by-5,6.5,'#ffae52');a.globalAlpha=1;k.box(lx-1,by-7,3,4,'#ffb45a');k.dot(lx,by-6,'#fff3c4');k.dot(lx,by-5,f>.5?'#fff3c4':'#ffd98a')}
    k.art(seat-8,by,['..SS...SS......','.SSSW.SSSW.....','.SSSW.SSSW.S.S.','..SS...SS..SSS.','.SSSSSSSSW.SSW.','SSSSSSSSSSSSSS.','BBBBBBBBBBBBBBB','.B...........B.','.B...........B.'],{S:'#150919',W:lit?'#e89a52':'#3a2148',B:lit?'#5a2f3c':'#2a1530'})
   }
   // the page ends in a snowy edge, like every other section
   for(let x=0;x<W;x++){
    const y=round(3.2+2.2*sin(x*.045+1)+1.6*sin(x*.11+3)+.9*sin(x*.31))
    k.box(x,0,1,y,SNOW);k.dot(x,y,SNOWSHADE);if(rnd(x,91)>.6)k.dot(x,y+1,'#cfc3ea')
   }
  }
  try{new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!woke)woke=.0001},{rootMargin:'40px'}).observe(el)}catch{seen=true;woke=1}
  addEventListener('resize',size,{passive:true})
  size()
  let began=0
  function frame(ms){
   if(!el.isConnected)return
   if(!el.clientWidth){requestAnimationFrame(frame);return}
   if(!W)size()
   const tick=still()?0:floor(ms/83)
   if(woke&&woke<1){began||=ms;woke=still()?1:cap((ms-began)/2600,.0001,1);last=-1}
   if((seen||last<0)&&tick!==last){last=tick;paint(ms/1000)}
   requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }

 // --- a gift has just been paid for: sky lanterns go up over the page ---------
 // Once per gift, only on the way back from checkout, and never with motion reduced.
 const released=new Set()
 function release(panel){
  if(calm||!/^#return/.test(location.hash)||released.has(location.hash))return
  released.add(location.hash)
  const el=document.createElement('canvas'),S=innerWidth>=900?4:3
  el.setAttribute('aria-hidden','true')
  el.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:60;pointer-events:none;image-rendering:pixelated'
  const W=el.width=ceil(innerWidth/S),H=el.height=ceil(innerHeight/S),a=el.getContext('2d')
  if(!a)return
  document.body.append(el)
  const k=plot(a),n=max(14,min(30,round(W/11))),start=performance.now(),life=6.2
  const lamp=['.KKK.','KAAAK','KAYAK','KAYAK','KAAAK','.KKK.','..F..'],keys={K:'#5a2038',A:'#ffb45a',Y:'#fff3c4',F:'#ff7a3c'}
  function frame(ms){
   const t=(ms-start)/1000
   if(t>life||!el.isConnected){el.remove();return}
   a.clearRect(0,0,W,H)
   const fade=cap(t/.4)*cap((life-t)/1.2)
   for(let i=0;i<n;i++){
    const u=rnd(i,11),delay=rnd(i,13)*1.6,speed=.5+.5*rnd(i,17),age=t-delay
    if(age<0)continue
    const x=round((.04+.92*u)*W+6*sin(age*(.9+rnd(i,19))+i)),y=round(H+8-age*speed*H*.24)
    if(y<-12)continue
    const big=rnd(i,23)>.72
    a.globalAlpha=fade*.14;k.disc(x+2,y+3,big?13:9,'#ff9a3c');a.globalAlpha=fade*.22;k.disc(x+2,y+3,big?7:5,'#ffb45a')
    a.globalAlpha=fade
    if(big){k.frame(x-2,y-2,9,11,'#ffb45a','#5a2038');k.box(x+1,y+1,3,5,'#fff3c4');k.box(x,y+9,5,1,'#5a2038');k.dot(x+2,y+10,'#ff7a3c')}
    else k.art(x,y,lamp,keys)
    if(floor(t*8+i)%5===0)k.dot(x+2+round(3*sin(i*7+t*3)),y+12+floor(rnd(i,29)*8),'#ffe9a8')
   }
   a.globalAlpha=1
   requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
 // "This is the place they'll light back up": the six worlds wait in the dark
 // and come on one by one the first time they are scrolled into view.
 function worlds(){
  const grid=document.getElementById('worlds')
  if(!grid)return
  const cards=[...grid.querySelectorAll('.place')]
  if(!cards.length)return
  if(grid.dataset.lit==='1'){cards.forEach(c=>c.classList.add('lit'));return}
  if(grid.dataset.lit||calm)return
  grid.dataset.lit='0';grid.classList.add('dark')
  const light=()=>{grid.dataset.lit='1';[...grid.querySelectorAll('.place')].forEach((c,i)=>setTimeout(()=>c.classList.add('lit'),220+i*230))}
  try{const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();light()}},{threshold:.3});io.observe(grid)}catch{light()}
  // Never leave a world dark because an observer misfired.
  setTimeout(()=>{if(grid.dataset.lit==='0'&&grid.getBoundingClientRect().top<innerHeight*.9)light()},4000)
 }
 // The landing page is stamped from a template, so pictures can arrive late.
 function dress(root){
  worlds()
  root.querySelectorAll?.('canvas[data-art]').forEach(el=>el.dataset.art==='horizon'?horizon(el):vignette(el))
 }
 function begin(){
  dress(document)
  try{new MutationObserver(list=>{for(const m of list){
   if(m.type==='attributes'){
    const p=m.target
    if(m.attributeName==='class'){if(p.classList?.contains('gift-ready'))release(p)}
    else if(p.classList?.contains('scene-studio')&&p.getAttribute('aria-busy')==='true')workshop(p)
    continue
   }
   for(const n of m.addedNodes)if(n.nodeType===1){if(n.matches?.('canvas[data-art]'))dress(n.parentNode);else dress(n)}
  }}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-busy','class']})}catch{}
 }
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',begin);else begin()
})()
