// Winter residents of the storefront. The drawings live in critters.js.
// This file only places them, and lays the living layer over each painting.
function winterFriends(){
 const put=(name,el)=>{const box=document.querySelector('[data-friend="'+name+'"]');if(box)box.replaceChildren(el)}
 put('bunny',winterArt.sprite('bunny'))
 put('bear',winterArt.sprite('bear',.7))
 put('letter',winterArt.sprite('letter'))
 put('sled',winterArt.sprite('balloon',.4))
 put('mail',winterArt.sprite('mail'))
 for(const el of document.querySelectorAll('.drift'))el.innerHTML=winterArt.bank()
 for(const el of document.querySelectorAll('.string'))el.replaceChildren(winterArt.garland())
 document.querySelectorAll('.chapters>button b').forEach((el,i)=>{
  if(el.querySelector('.px')||i>2)return
  const icon=winterArt.sprite(['camera','pad','seal'][i],i*.4)
  icon.classList.add('step-icon');el.append(icon)
 })
 // Pippin carries a letter. Marmalade waits inside a ribboned box.
 const kicker=document.querySelector('.gallery .kicker')
 if(kicker&&!kicker.querySelector('.px')){
  if((document.documentElement.dataset.season||'christmas')==='christmas')kicker.prepend(winterArt.sprite('penguin'))
  kicker.append(winterArt.sprite('kitten',.9))
 }
 livingLayers()
}
// The overlay copies the painting's own crop, so lights stay on their bulbs.
function overlay(img,key){
 const life=winterArt.living(key)
 if(!life)return null
 const fit=getComputedStyle(img)
 life.style.objectFit=fit.objectFit;life.style.objectPosition=fit.objectPosition
 return life
}
function livingLayers(){
 const picture=document.querySelector('.holiday picture')
 if(picture){
  const narrow=matchMedia('(max-width:680px)')
  const dress=()=>{
   if(!picture.isConnected){narrow.removeEventListener('change',dress);return}
   picture.querySelector('.living')?.remove()
   const img=picture.querySelector('img'),winter=(document.documentElement.dataset.season||'christmas')==='christmas'
   const life=overlay(img,winter?narrow.matches?'phone':'winter':(img.currentSrc||img.src).match(/([\w-]+)\.webp/)?.[1])
   if(life)picture.append(life)
  }
  dress();narrow.addEventListener('change',dress)
 }
 for(const img of document.querySelectorAll('#worlds .place>img')){
  const key=img.src.match(/([\w-]+)\.webp/)?.[1],life=overlay(img,key)
  if(!life)continue
  const frame=document.createElement('span')
  frame.className='world-frame';img.replaceWith(frame);frame.append(img,life)
 }
 const market=document.querySelector('.market .glints')
 if(market&&(document.documentElement.dataset.season||'christmas')==='christmas'){const life=winterArt.living('market');if(life){life.style.objectPosition='center bottom';market.replaceChildren(life)}}
}
