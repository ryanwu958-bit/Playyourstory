let stopWinter=()=>{}
function winterScene(){
 winterFriends()
 const hero=document.querySelector('.holiday'),weather=document.getElementById('weather'),snow=hero.querySelector('.snow')
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,frame=0
 try{paused=paused||localStorage.pauseWinter==='yes'}catch{}
 const cards=[...document.querySelectorAll('.place')],guide=document.querySelector('.guide'),chapters=[...document.querySelectorAll('.chapters>button')]
 const clamp=v=>Math.max(0,Math.min(1,v))
 for(let i=0;i<81;i++){
  let flake=document.createElement('i')
  flake.style.cssText='left:'+(i*61.618%100)+'%;animation-delay:-'+(i*7.82%21)+'s;animation-duration:'+(9+i*17%15)+'s;--size:'+(2+i*7%5)+'px;opacity:'+(0.36+i*3.51%0.58)
  if(i%12===0)flake.textContent='✦'
  snow.append(flake)
 }
 const sections=[...document.querySelectorAll('.pick .gamebox,.faq details,.end .wrap')]
 let selected=-1
 function select(n){
  guide.dataset.active=n
  chapters.forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
 }
 chapters.forEach((el,i)=>el.onclick=()=>{selected=i;select(i)})
 const lights=document.querySelector('.glints')
 for(let j=0;j<43;j++){
  const l=document.createElement('i')
  l.style.cssText='top:'+((j*19.92)%89)+'%;left:'+((j*27.11)%99)+'%;animation-delay:-'+(j*.77)+'s'
  lights.append(l)
 }
 let ctx=document.querySelector('.pilotLetter canvas').getContext('2d')
 studio.cameo(ctx.canvas,null,true)
 function draw(){
  frame=0
  let h=innerHeight,y=Math.max(0,scrollY)
  document.body.classList.toggle('scrolled',y>35)
  if(selected===-1){
   let bounds=guide.getBoundingClientRect()
   let current=Math.min(2,Math.floor(3*clamp((h*.63-bounds.top)/bounds.height)))
   if(guide.dataset.active!==String(current)||!chapters[0].hasAttribute('aria-pressed'))select(current)
  }
  if(paused)return
  hero.style.setProperty('--depth',Math.min(y,hero.offsetHeight)*.16+'px')
  hero.style.setProperty('--shift',Math.min(y,hero.offsetHeight)*-.085+'px')
  // Keep each row legible and tappable as it settles, including the last pair.
  const top=document.getElementById('worlds').getBoundingClientRect().top
  const columns=matchMedia('(max-width:680px)').matches?2:3
  cards.forEach((el,i)=>{
   const side=i%columns-(columns-1)/2
   const f=clamp((h-top-el.offsetTop)/Math.min(210,h*.34)-.05*(i%columns))
   el.style.setProperty('--fan','translateY('+((1-f)*18)+'px) rotate('+side*(1.4+(1-f)*2)+'deg)')
  })
  sections.forEach((el,i)=>{
   let p=clamp((h-el.getBoundingClientRect().top)/(h*.24))
   el.style.setProperty('--lift',((1-p)*(i<3?32+i*15:18))+'px')
   el.style.setProperty('--fade',.22+p*.78)
  })
 }
 function change(){
  document.body.classList.toggle('stillPage',paused)
  weather.title=paused?'Resume motion':'Pause motion'
  weather.setAttribute('aria-label',weather.title)
  weather.innerHTML=paused?'▶':'<span></span><span></span>'
  draw()
 }
 function update(){if(!frame)frame=requestAnimationFrame(draw)}
 weather.onclick=()=>{paused=!paused;try{localStorage.pauseWinter=paused?'yes':'no'}catch{}change()}
 change();addEventListener('scroll',update,{passive:true});addEventListener('resize',update)
 stopWinter=()=>{removeEventListener('scroll',update);removeEventListener('resize',update);cancelAnimationFrame(frame);document.body.classList.remove('scrolled','stillPage')}
}
