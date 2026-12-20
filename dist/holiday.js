let stopWinter=()=>{}
function winterScene(){
 winterFriends()
 const hero=document.querySelector('.holiday'),weather=document.getElementById('weather'),snow=hero.querySelector('.snow')
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,frame=0
 try{paused=paused||localStorage.pauseWinter==='yes'}catch{}
 const cards=[...document.querySelectorAll('.place')],guide=document.querySelector('.guide'),chapters=[...document.querySelectorAll('.chapters>div')]
 const clamp=v=>Math.max(0,Math.min(1,v))
 for(let i=0;i<81;i++){
  let flake=document.createElement('i')
  flake.style.cssText='left:'+(i*61.618%100)+'%;animation-delay:-'+(i*7.82%21)+'s;animation-duration:'+(9+i*17%15)+'s;--size:'+(2+i*7%5)+'px;opacity:'+(0.36+i*3.51%0.58)
  if(i%12===0)flake.textContent='✦'
  snow.append(flake)
 }
 const sections=[...document.querySelectorAll('.pick .gamebox,.faq details,.end .wrap')]
 function draw(){
  frame=0
  let h=innerHeight,y=Math.max(0,scrollY)
  document.body.classList.toggle('scrolled',y>35)
  let current=0
  chapters.forEach((v,i)=>{if(v.getBoundingClientRect().top<h*.60)current=i})
  if(guide.dataset.active!==String(current))guide.dataset.active=current
  if(paused)return
  hero.style.setProperty('--depth',Math.min(y,hero.offsetHeight)*.16+'px')
  hero.style.setProperty('--shift',Math.min(y,hero.offsetHeight)*-.085+'px')
  let progress=clamp((h-document.getElementById('worlds').getBoundingClientRect().top)/(h*.48))
  cards.forEach((el,i)=>{
   let side=i-1.5,f=clamp(progress*1.35-i*.09)
   el.style.setProperty('--fan','translate('+(-side*(1-f)*78)+'%,'+((1-f)*64)+'px) rotate('+side*(2.8+(1-f)*8)+'deg)')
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
