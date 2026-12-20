const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches

const places=['Sakura Bay','Paris','Singapore','Snowfall Village']
const map=$('map'),main=document.querySelector('main')
let flightTo=0,finalStart=0
function nameAt(i){return gift.titles[i]?.trim()||(names.indexOf(names[i])!==i?labels[gift.kinds[i]]:names[i])}
function effect(i){
 let n=gift.ids[i],k=gift.kinds[i]
 if(k!==themes[n][2])return ({starscape:'comets',railway:'planes',rally:'fireflies',glide:'planes',melody:'music',arc:'balloons'})[k]
 if(n===8||n===188)return 'rain'
 if([9,45,99,117,137,203,223].includes(n))return 'snow'
 if([26,51,92,123,136,147,148].includes(n))return 'balloons'
 if([11,27,32,49,52,104,105,119,120,121,122,125,129,151,156,219,220,221].includes(n))return 'bubbles'
 if([12,94,98,138,189].includes(n)||['melody','rhythm','tune'].includes(k))return 'music'
 if(['starscape','lights','align','arc'].includes(k))return 'comets'
 if(['slideTin','measure','recipe','pour','balance','stack'].includes(k))return 'lanterns'
 if(['bloom','rescue','odd','count','match'].includes(k))return 'flowers'
 if(['glide','railway','pick','maze','trace','path'].includes(k))return 'planes'
 return ['hearts','fireflies','aurora'][n%3]
}
const captions={rain:'Rain ripples across the bay',snow:'Snow falls over the rooftops',balloons:'Balloons sail into the sky',bubbles:'Pearls rise from the water',music:'Your melody drifts across the sky',comets:'Stars streak across the night',lanterns:'Lanterns rise above the water',flowers:'Blossoms dance in the breeze',planes:'Paper planes ride the wind',hearts:'Little hearts float up',fireflies:'Fireflies light the shore',aurora:'An aurora wakes above the city'}
function paintEffects(t){
 let tau=Math.PI*2
 for(let j=0;j<level;j++){
  let kind=effect(j),off=hash(memories[j])%313
  g.save();g.globalAlpha*=.85
  for(let i=0;i<(kind==='rain'?85:kind==='comets'?4:kind==='planes'?4:kind==='lanterns'?11:kind==='balloons'?7:kind==='aurora'?1:25);i++){
   let z=i*137.31+off,s=.5+(z%1)*.65,X=(z*3.46)%w,Y=228-((z*8+t*12*s)%240)
   let x=Math.round(X+Math.sin(t*.7+i)*6),y=Math.round(Y)
   g.save();g.translate(x,y);g.scale(s,s)
   if(kind==='lanterns'){
    g.shadowColor='#ff7928';g.shadowBlur=13;g.fillStyle='#ff7e54';g.fillRect(-5,-6,10,11);g.fillStyle='#ffd471';g.fillRect(-4,-6,8,9);g.fillStyle='#fff3b4';g.fillRect(-2,-5,4,7);g.fillStyle='#7c3651';g.fillRect(-3,5,6,2)
   }else if(kind==='hearts')heart(0,0)
   else if(kind==='music'){
    g.rotate(Math.sin(i+t)*.25);g.fillStyle=['#ffbdcf','#bfffee','#ffe48c'][i%3];g.font='bold 15px Georgia';g.fillText(i%2?'♫':'♪',0,0)
   }else if(kind==='bubbles'){
    g.strokeStyle='#96fff5';g.beginPath();g.arc(0,0,5,0,tau);g.stroke();g.fillStyle='#ffffff';g.fillRect(-3,-3,2,2)
   }else if(kind==='balloons'){
    g.fillStyle=['#fa6590','#ffc879','#85dbdd'][i%3];g.fillRect(-5,-7,10,14);g.fillRect(-7,-5,14,10);g.fillRect(-1,7,2,2);g.fillStyle='#ffe7c4';g.fillRect(-4,-4,2,3);g.fillRect(0,9,1,13)
   }else if(kind==='fireflies'){g.shadowBlur=12;g.shadowColor='#f9f187';g.globalAlpha=.58+.37*Math.cos(t*2+i);g.fillStyle='#fff893';g.fillRect(0,0,3,3)}
   g.restore()
   if(kind==='snow'||kind==='flowers'||kind==='rain'){
    let rain=kind==='rain',u=(z*1.3+t*(rain?-24:9)+w*10000)%w,v=(z+t*(rain?136:17)*s)%300
    g.fillStyle=rain?'#c2e9ff88':kind==='flowers'?'#ffb8c8':'#fff'
    if(rain){g.fillRect(u,v,1,8);if(v>200&&v<240)g.fillRect(u-5,440-v,10,1)}
    else{g.fillRect(u-2,v,5,2);g.fillRect(u,v-2,1,6);if(kind==='flowers'){g.fillStyle='#ffd466';g.fillRect(u,v,2,2)}}
   }else if(kind==='comets'){
    let h=(t*77+z)%(w+180),v=12+(i*29)%70+65*h/w
    for(let k=0;k<33;k++){g.fillStyle='rgba(255,226,148,'+(1-k/33)+')';g.fillRect(w-h+k*1.8,v-k*.72,2,1)}
    g.fillStyle='#fff';g.fillRect(w-h,v-2,2,5)
   }else if(kind==='planes'){
    let u=(t*32+z)%(w+55)-30,v=35+i*39+16*Math.sin(t+i)
    g.fillStyle='#fff3c2';g.beginPath();g.moveTo(u,v);g.lineTo(u-17,v-5);g.lineTo(u-12,v+6);g.fill();g.fillStyle='#ff8ea6';g.fillRect(u-12,v,8,1)
   }else if(kind==='aurora'){
    for(let q=0;q<w;q+=2){let v=28+12*Math.sin(q*.03+t*.5);let gr=g.createLinearGradient(q,v,q,v+70);gr.addColorStop(0,'#73fcd000');gr.addColorStop(.7,'#73fcd068');gr.addColorStop(1,'#9a7afa00');g.fillStyle=gr;g.fillRect(q,v,2,70)}
   }
  }
  g.restore()
 }
}
function fireworks(t){
 for(let j=0;j<starCount;j++){
  let u=(j+1)/(starCount+1)*w,v=30+Math.sin(t*1.6+j)*9
  tinyStar(u,v,1+.3*Math.cos(t*4+j),'#ffdc6f')
 }

 let palette=['#ff98ba','#ffe08c','#93fff2','#eeaeff','#fff5c9']
 for(let i=0;i<5;i++){
  let age=t-i*.59;if(age<0)continue
  let n=Math.floor(age/3.35),u=age%3.35;if(u>2.66)continue
  let X=w*([.19,.79,.42,.09,.91][i]+.049*Math.sin(n*4+i)),Y=54+(i*37+n*29)%65,c=palette[(i+n)%5]
  g.save();g.fillStyle=c
  if(u<.52){
   let y=210-(210-Y)*(1-(1-u/.52)**2)
   for(let k=0;k<9;k++){g.globalAlpha=1-k/9;g.fillRect(X,y+k*2,1.5,2)}
  }else{
   let d=u-.52,f=Math.max(0,1-(d/2.14)**2)
   if(d<.22){let glow=g.createRadialGradient(X,Y,0,X,Y,29);glow.addColorStop(0,c+'a0');glow.addColorStop(1,c+'00');g.fillStyle=glow;g.fillRect(X-30,Y-30,60,60)}
   for(let k=0;k<54;k++){
    let a=k*2.39996,L=(k%3===0?27:49)+Math.sin(k*23)*5
    for(let l=0;l<4;l++){
     let v=Math.max(0,d-.047*l),R=L*(1-Math.exp(-2.1*v))
     let heartBurst=i===2||i===0&&n%2,dx=heartBurst?Math.sin(a)**3:Math.cos(a),dy=heartBurst?(-13*Math.cos(a)+5*Math.cos(2*a)+2*Math.cos(3*a)+Math.cos(4*a))/16:Math.sin(a)
     g.fillStyle=k%4?c:'#fff5dc';g.globalAlpha=f*(1-l*.22)*(.92+.08*Math.sin(k+17*d))
     g.fillRect(Math.round(X+R*dx),Math.round(Y+R*dy+v*v*14),l===0?2.3:1,l===0?2:1.2)
    }
   }
   for(let k=0;k<16;k++){g.globalAlpha=f*.67;g.fillStyle=c;g.fillRect(X+Math.sin(t*7+k*45)*9-k*.6,203+k*1.9,3+k*1.1,1)}
  }
  g.restore()
 }
}
function world(t){
 if(reduce)t=1
 if(gift.world===3){
  g.save();g.fillStyle='#fff6ef'
  for(let i=0;i<82;i++){let a=i%3;g.globalAlpha=.4+.17*a;g.fillRect((i*134.8+Math.sin(t*.8+i)*6+w)%w,(i*147.2+t*(6+a*5))%320,1+a*.32,1+a*.32)}
  g.restore()
 }
 if(level&&!trip){
  for(let j=0;j<level;j++){
   let x=w*(.16+.34*j),y=207+Math.sin(t*2+j)*2
   g.save();g.shadowColor='#ffbc49';g.shadowBlur=10;g.fillStyle='#ff9451';g.fillRect(x-4,y,8,11)
   g.fillStyle='#fff5b3';g.fillRect(x-2,y+1,4,9);g.fillStyle='#5b2951';g.fillRect(x-5,y-1,10,2);g.fillRect(x-5,y+10,10,2);g.restore()
  }
 }
 if(level){g.save();if(ending)g.globalAlpha=.44;paintEffects(t);g.restore()}
 if(playing&&!ending){
  if(trip)flightFrame(t)
  else balloon(...homePos(flightTo,t),t)
 }else{
  pet(w/2+37,289,t);person(w/2-13,289,true,false,false,t);person(w/2+13,289,false,true,false,t);heart(w/2,235+Math.sin(t*3)*2)
 }
 if(ending){g.save();fireworks(reduce?2.5:(performance.now()-finalStart)/1000);g.restore()}
}
function drawMap(){
 main.dataset.chapter=level
 $('hint').innerHTML='<div class="town">✦ &nbsp; '+places[gift.world]+' &nbsp; ✦</div><h1>Our little journey</h1><div class="progress"></div>'
 document.querySelector('.progress').textContent=gifts[gift.item]+'  '+(gift.joke||giftNames[gift.item])+'   ·   '+level+' / 3'+(starCount?'   ·   ★ '+starCount:'')
 $('stops').replaceChildren()
 for(let i=0;i<3;i++){
  let b=document.createElement('button')
  b.className='pin '+(level===i?'now':i<level?'done':'later');b.style.left=[16,50,84][i]+'%';b.style.top=[54,38,54][i]+'%'
  b.disabled=i>level;b.setAttribute('aria-label',nameAt(i));b.onclick=()=>visit(i)
  b.innerHTML='<span class="placeIcon">'+themes[gift.ids[i]][1]+'<b>'+(i<level?'✓':i+1)+'</b></span><span class="placeName"></span>'
  b.lastChild.textContent=nameAt(i)
  $('stops').append(b)
 }
 $('go').textContent=level===3?'Read the letter':'Play '+labels[gift.kinds[level]]
 $('go').onclick=()=>level===3?finale():visit(level)
}
function visit(i){
 if(task||i>level)return
 note(67)
 if(i<level)memory(i,true);else briefing()
}
function memory(i,old=false){
 if(trial){show('<div class=tag>✦</div><h2>Challenge complete!</h2><button class=big onclick="location.reload()">Play again</button>',false);return}
 if(!old){level++;drawMap()}
 show('<div class=stamp>'+themes[gift.ids[i]][1]+'</div><div class=postmark>'+places[gift.world]+' &nbsp; / &nbsp; Memory 0'+(i+1)+'</div><h2></h2><p id=story></p><div id=reward></div><button class=big id=next></button>',false)
 P.className='paper postcard'
 P.querySelector('h2').textContent=gift.stories[i]===sample.stories[i]?['One to share','The pier song','The Small Spoon'][i]:nameAt(i)
 $('story').textContent=memories[i]
 $('reward').textContent=(old?'':gifts[gift.item]+'  +1   ·   ')+captions[effect(i)]
 if(!old)$('reward').textContent+=' · '+(level===3?'All three beacons lit. Welcome home!':'Beacon '+level+' lit')
 $('next').textContent=old?'Back to the sky':level===3?'Watch the finale':'Fly on'
 $('next').onclick=()=>{hide();if(old)return;if(level===3)return finale();fly()}
 $('next').focus({preventScroll:true});[72,76,79,84].forEach((n,j)=>later(()=>note(n,.95),j*120))
}
function finale(){
 hide();map.hidden=true;ending=true;finalStart=performance.now();main.classList.add('finale')
 $('reveal').hidden=false
 $('reveal').onclick=()=>{
  $('reveal').hidden=true
  show('<div class="postmark">♥ &nbsp; A letter for you &nbsp; ♥</div><p id=letter></p><button class=big id=sky>Enjoy the fireworks</button><button class=again onclick="reset()">Play again</button>',false)
  P.className='paper'
  $('letter').textContent='Dear '+gift.to+',\n\n'+gift.note+'\n\n'+gift.sign+',\n'+gift.from
  $('sky').onclick=()=>{hide();$('reveal').hidden=false}
 }
 later(()=>{$('reveal').click()},reduce?1000:5100)
}
function reset(){
 briefed.clear()
 hide();$("dispatch").hidden=true;level=0;playing=ending=false;trip=null;sail.hidden=true;main.classList.remove('inFlight');starCount=0;flightTo=0;main.dataset.chapter=0;main.classList.remove('finale');$('home').hidden=false;map.hidden=$('reveal').hidden=true;header()
}
$('start').onclick=()=>{
 playing=true;header();$('home').hidden=true;note(72)
 $('postmark').textContent='Flight school  ·  '+places[gift.world]
 $('greeting').textContent='Ready, Pilot '+gift.to.trim()+'?'
 $('invitation').textContent='“The wind blew out the three lights that guide us home. I’ll read the map. You fly the balloon and help each station light its beacon.”  — '+gift.from.trim()
 $('tickets').replaceChildren(...gift.ids.map((id,i)=>{
  let ticket=document.createElement('span')
  ticket.textContent=themes[id][1];ticket.style.animationDelay=(.28+.19*i)+'s'
  return ticket
 }))
 $('dispatch').hidden=false;$('depart').focus()
}
$('depart').onclick=()=>{
 $('dispatch').hidden=true;map.hidden=false;drawMap();note(76);$('go').focus()
}
