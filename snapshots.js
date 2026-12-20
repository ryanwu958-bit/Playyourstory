// Each challenge gets a short scene before its timer starts.
const radio={
 slideTin:'A gust sent the snacks skidding. Quick, pack them before the next one!',
 melody:'That tune on the radio… I know the first few notes. Can you play along?',
 starscape:'Those crossing lines! No wonder we lost our way. Let’s fix the star chart.',
 measure:'The café is closing. One last order, and we can take a warm cup up with us.',
 railway:'The supply train has our fuel, but someone turned the tracks around.',
 rally:'The court lights are still on. Bet we can hit every last target before takeoff.',
 arc:'The wind blew our landing marker out of reach. Think you can make the shot?',
 rescue:'Two little passengers left their crates on the dock. Let’s get them home.',
 bloom:'The flower seller saved us a handful of blooms. Let’s tie them together.',
 glide:'The clouds are closing in. Follow the sparks and I’ll look out for gaps.',
 maze:'The gatekeeper dropped both keys in the snow. We’ll need them to get through.',
 order:'There’s a landing code on that sign. Read it before the fog rolls in!',
 path:'The bridge keeper has one rule. Cross each bridge just once.',
 odd:'I took the same photo twice. Three things changed while I blinked.',
 target:'Our targets are on the move. Watch out for the decoys!',
 recipe:'Two hungry pilots just landed. Can you remember their orders?',
 balance:'Our basket is tipping. Help me shift the cargo before we lift off.',
 count:'Fireflies are flashing by the dock. How many are sending signals?',
 sort:'Our parcels got mixed up in the wind. Let’s put each color back together.',
 code:'The supply locker needs three symbols. Every guess leaves us a clue.',
 match:'Loose ribbons everywhere! Tie the pairs together before they get tangled.',
 stack:'We need a taller lookout. Drop the next floor when the edges line up.',
 pick:'Road closed! Take the open lane and gather the stars along the way.',
 catch:'A strap snapped and our cargo is falling. Get the basket under it!',
 aim:'The wind keeps shifting. Wait for the perfect moment to strike.',
 pairs:'The station keeper mixed up the luggage tags. Can you find the pairs?',
 trace:'Those blinking lights are a signal. Send it back in the same order.',
 words:'Rain washed a word off our logbook. Help me put the letters back.',
 tune:'Four notes came through the radio. Play them back to let them know we’re here.',
 rhythm:'Hear the engine sputter? A few taps on the beat should get it humming.',
 lights:'The lamps share a wire. Switch one and the ones beside it change too.',
 slide:'Our map fell apart in the basket. Slide the pieces back into order.',
 pour:'The tank is almost full. A steady hand will keep it from spilling.',
 align:'The guide lights are too low. Let’s lift them into the rings.'
}
const briefed=new Set()
function briefing(){
 const k=gift.kinds[level], [name,icon]=current(),group=family[k],hue=shelves[group][2]
 if(briefed.has(level))return launch()
 show('<div class=postmark id=station></div><div id=photo><canvas id=crew width=220 height=92></canvas><span id=cargo></span></div><h2 id=mission></h2><p id=call></p><button id=begin class=big></button>',!trial)
 P.className='paper briefing'
 $('station').textContent=(trial?'Test flight':'Landing 0'+(level+1))+' · '+group
 $('mission').textContent=trial?name:nameAt(level)
 $('call').textContent='“'+radio[k]+'”'
 $('begin').textContent='Play '+labels[k]+' →'
 $('cargo').textContent=icon
 const photo=$('photo')
 photo.style.backgroundImage=getComputedStyle(main).backgroundImage
 photo.style.setProperty('--tint',hue)
 photo.dataset.act=group
 const c=$('crew').getContext('2d'),id=token,started=performance.now()
 function pose(ms){
  if(id!==token)return
  let t=reduce?2:Math.min(2,(ms-started)/1000),p=1-Math.pow(1-Math.min(t,1),3)
  c.clearRect(0,0,220,92)
  function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  const rim='#321f3d'
  box(0,76,220,16,rim)
  for(let j=0;j<14;j++){box(j*16,76,15,5,'#cb8a66');box(j*16,81,15,9,'#74465b');box(j*16+4,78,2,1,rim)}
  for(let j=0;j<2;j++){
   let x=10+192*j
   box(x,43,4,33,rim);box(x-5,39,14,17,rim);box(x-3,41,10,12,'#ffc077');box(x-1,43,6,8,'#fff8cd');box(x-2,36,8,3,rim)
  }
  person(30+35*p,76,true,false,p<1,t,c);person(196-43*p,76,false,true,p<1,t,c)
  pet(83,76,t,c)
  for(let j=0;j<13;j++){
   let x=110+Math.cos(j*2.4)*(14+19*t),y=29+Math.sin(j*2.4)*(12+6*t)
   if(Math.cos(t*6+j)>.2){box(Math.round(x)-2,Math.round(y),5,1,hue);box(Math.round(x),Math.round(y)-2,1,5,'#fff8c7')}
  }
  if(t<2)requestAnimationFrame(pose)
 }
 pose(started)
 $('begin').onclick=()=>{briefed.add(level);note(76);launch()}
 $('begin').focus({preventScroll:true})
}
