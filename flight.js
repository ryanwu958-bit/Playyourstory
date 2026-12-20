// Two short playable flights. Coordinates are in the 320-high pixel scene.
let trip=null,starCount=0
const sail=$('sail')
function tinyStar(x,y,s,c){
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(s,s)
 g.fillStyle=c;g.fillRect(-1,-5,2,10);g.fillRect(-5,-1,10,2);g.fillRect(-2,-2,4,4);g.restore()
}
function balloon(x,y,size,t,slope=0){
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(size,size)
 let bob=Math.sin(t*2),dark='#351837'
 function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 g.save();g.rotate(slope*.08+bob*.025)
 // Shaded panels, gold braiding and a stitched heart.
 for(let j=0;j<46;j++){
  let a=(j-21)/22,W=Math.round(23*Math.sqrt(Math.max(.01,1-a*a))*(j>24?1-(j-24)*.009:1))
  if(j>39)W=Math.max(6,W)
  let y=j-48
  box(-W-1,y,2*W+2,1,dark)
  if(j===0)continue
  let light=j<12?'#ff9c90':j>32?'#c12750':'#f04962'
  box(-W,y,W*2,1,'#9c1b45')
  box(-W+2,y,Math.max(1,W*2-5),1,light)
  for(let sign of [-1,1]){
   let x0=Math.round(W*(sign===1?.44:-.76)),width=Math.max(1,Math.round(.32*W))
   box(x0,y,width,1,j<21?'#ffeaba':'#f2b478')
   box(x0,y,1,1,'#cc644c')
  }
  if(j<19&&j>6)box(-W+5,y,2,1,'#fff1cf')
  if(j>40)box(-W,y,W*2,1,j%3?'#eb8652':'#ffc268')
 }
 for(let i=-20;i<=20;i++){
  let y=-22+Math.round(4*Math.cos(i*.4))
  box(i,y,1,1,'#ffde84')
  if(i%8===0)box(i-1,y+1,3,3,'#ffeda2')
 }
 g.save();g.translate(0,-32);g.scale(1.6,1.6)
 sprite(['.ww.ww.','wwwwwww','wwwwwww','.wwwww.','..www..','...w...'],-3,-3)
 g.restore()
 box(-7,-5,14,3,dark);box(-6,-5,12,1,'#ffc562')
 g.restore()
 g.rotate(-slope*.12-bob*.045)
 for(let side of [-1,1]){box(9*side,-7,1,25,'#ffe290');box(9*side+1,-7,1,25,dark)}
 let f=g.createRadialGradient(0,0,0,0,0,10)
 f.addColorStop(0,'#fff7b2');f.addColorStop(1,'#ff6b1d00');g.fillStyle=f;g.fillRect(-10,-10,20,20)
 box(-2,-6,4,7,'#ffb342');box(-1,-4+bob,2,6,'#fffad6')
 if(gift.pet===3)heart(0,9)
 else pet(0,21,t)
 box(-13,15,26,5,dark);box(-11,19,22,9,dark);box(-12,16,24,2,'#ffe9ae');box(-10,20,20,6,'#a75036')
 for(let j=0;j<3;j++)for(let i=-9;i<9;i+=4)box(i+j%2,20+2*j,3,1,'#f6b161')
 for(let i of [-8,7])box(i,16,2,11,'#542a3b')
 box(-3,18,6,6,dark);heart(0,18)
 for(let i=0;i<15;i++){
  let s=Math.sin(i*.55+t*5)
  box(-11-i,15+s*2,1,4,i%5<2?'#ffeba8':'#e5434e')
 }
 g.restore();g.restore()
}
function homePos(i,t){return [(.16+i*.34)*w,256-24*(i%2)+Math.sin(t*2)*2,Math.max(.35,Math.min(.75,w/218,innerHeight/995))]}
function fly(){
 flightTo=level
 if(reduce){drawMap();return}
 let now=performance.now()
 trip={elapsed:0,last:now,y:162,aim:162,vy:0,score:0,stars:[],burst:[]}
 for(let i=0;i<5;i++)trip.stars.push({time:2+i*1.32,y:[157,110,176,129,185][i]+(level===2?20:-12),hit:false})
 map.hidden=true;sail.hidden=false;main.classList.add('inFlight')
 $('destination').textContent='Flying to '+nameAt(level)
 $('collected').textContent='☆ ☆ ☆ ☆ ☆'
 $('land').focus({preventScroll:true})
 task=k=>{if(trip&&['ArrowUp','ArrowDown'].includes(k))trip.aim=Math.max(92,Math.min(224,trip.aim+(k==='ArrowUp'?-32:32)))}
}
function arrive(){
 if(!trip)return
 trip=null;sail.hidden=true;map.hidden=false;main.classList.remove('inFlight')
 task=null;drawMap();note(76);later(()=>note(83),190);$('go').focus({preventScroll:true})
}
$('land').onclick=arrive
function steerBalloon(e){
 if(!trip||e.target.closest('button'))return
 trip.aim=Math.max(92,Math.min(224,e.clientY*320/innerHeight))
}
sail.onpointerdown=steerBalloon
sail.onpointermove=e=>{if(e.buttons)steerBalloon(e)}
function skies(t,dt){
 const a=trip,T=a.elapsed,night=level===2
 let grad=g.createLinearGradient(0,0,0,300)
 let stops=night?['#130f42','#373373','#8b69b4','#ffb9bc']:['#33225e','#87548c','#f3928a','#ffe3ac']
 stops.forEach((c,i)=>grad.addColorStop(i/3,c));g.fillStyle=grad;g.fillRect(0,0,w,320)
 let X=w*.79-T*w*.022,Y=110-T*2
 let haze=g.createRadialGradient(X,Y,0,X,Y,72);haze.addColorStop(0,'#fff4b59a');haze.addColorStop(1,'#ffcd8400');g.fillStyle=haze;g.fillRect(X-72,Y-72,144,144)
 g.fillStyle=night?'#fff4d4':'#ffd99a';g.beginPath();g.arc(X,Y,night?19:28,0,7);g.fill()
 if(night){g.fillStyle='#433977';g.beginPath();g.arc(X+7,Y-6,17,0,7);g.fill()}
 for(let i=0;i<96;i++)tinyStar((w*5+i*137.51+i*i*3.29-T*2)%w,8+i*47%176,.25+.18*Math.sin(i+t*3),'#ffefd2')
 function cloud(i,spd,span,y,tone){
  let x=((i*174.3-T*spd+8*(w+170))%(w+170))-82
  g.save();g.translate(Math.floor(x),y);g.scale(span,span)
  for(let k=0;k<6;k++){let H=Math.floor(5+12*Math.abs(Math.sin(i*2+k*.6)))
   g.fillStyle=tone;g.fillRect(k*12-35,-H,17,H);g.fillStyle='#ffeddc4a';g.fillRect(k*12-35,-H,17,3)}
  g.restore()
 }
 for(let j=0;j<7;j++)cloud(j,10,.76,60+j*37%139,night?'#a199d755':'#ffd2bb80')
 for(let z=0;z<3;z++){
  for(let x=0;x<w;x+=2){
   let d=x+T*(9+z*19)+z*78
   let y=Math.round(221+z*35-28*Math.abs(Math.sin(d/55))-19*Math.sin(d/24)-6*Math.cos(d/9))
   g.fillStyle=['#b77d9f','#644678','#29244c'][z]
   if(night)g.fillStyle=['#675895','#413873','#1c2045'][z]
   g.fillRect(x,y,2,320-y)
   if(z===0){g.fillStyle='#ffe7eea3';g.fillRect(x,y,2,Math.max(1,215-y)*.27)}
   if(z===2&&Math.floor(d/7)%6===0){g.fillStyle='#ffbd71';g.fillRect(x,y+6,2,2)}
  }
 }
 for(let j=0;j<6;j++)cloud(j,60,1.42,270+j*27%63,night?'#6467a5bd':'#ae729bb3')
 if(gift.world===3)for(let i=0;i<54;i++){g.fillStyle='#fff9eeaa';g.fillRect((w*8+i*17+i*i*.37-T*54)%w,(i*73+T*19)%300,1.4,1.4)}
 let x=w*.31
 for(let v of a.stars){
  if(v.hit)continue
  let u=x+(v.time-T)*Math.max(55,w*.245),y=v.y+3*Math.sin(t*3)
  if(u<-15||u>w+18)continue
  if(Math.abs(u-x)<Math.min(24,w*.10)&&Math.abs(y-a.y)<29){
   v.hit=true;a.score++;starCount++;note(65+3*a.score)
   $('collected').textContent='★ '.repeat(a.score)+'☆ '.repeat(5-a.score)
   a.burst.push({u,y,start:T});continue
  }
  g.save();g.shadowBlur=12;g.shadowColor='#ffaf29';g.fillStyle='#ffc333';g.strokeStyle='#fff1bd';g.lineWidth=1.5;g.beginPath()
  for(let i=0;i<10;i++){let theta=i*Math.PI/5-.5*Math.PI,R=i%2?5:11;g.lineTo(u+Math.cos(theta)*R,y+Math.sin(theta)*R)}
  g.closePath();g.fill();g.stroke();g.restore()
 }
 for(let v of a.burst){let d=T-v.start;if(d>.65)continue
  for(let j=0;j<10;j++)tinyStar(v.u+Math.cos(j*4.4)*d*48,v.y+Math.sin(j*4.4)*d*48,.72-d,'#fff3b2')
 }
}
function flightFrame(t){
 let a=trip,now=performance.now(),dt=Math.min(.06,(now-a.last)/1000);a.last=now;a.elapsed+=dt
 let T=a.elapsed,p=Math.min(1,T/.95,(9-T)/.95);p=Math.max(0,p);p=p*p*(3-2*p)
 a.vy+=(a.aim-a.y)*dt*34;a.vy*=Math.exp(-dt*8);a.y+=a.vy*dt
 g.save();g.globalAlpha=p;skies(t,dt);g.restore()
 let [x,y,s]=homePos(T<4?level-1:level,t)
 let mix=(u,v)=>u+(v-u)*p
 balloon(mix(x,w*.31),mix(y,a.y+10),mix(s,Math.min(w/153,1.32)),t,a.vy/165)
 $('journeyBar').style.transform='scaleX('+Math.min(1,T/9)+')'
 if(T>8.08){$('destination').textContent='Arriving at '+nameAt(level)}
 if(T>=9)arrive()
}
