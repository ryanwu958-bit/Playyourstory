// Draw tiny original pixel sprites from horizontal color runs.
function winterFriends(){
 const colors={k:'#43253a',b:'#a8593e',c:'#dd8c52',o:'#f9ad5d',w:'#fff6dd',s:'#ffda9d',r:'#cf2b44',p:'#ff7983',g:'#206354',t:'#4a9a7e',y:'#ffd458',l:'#e3bdd1'}
// Reconstruct the original hand-authored stamps on a four-times finer grid.
// Match touching contour colors across a diagonal without rounding corners
// of a solitary pixel, scoring dot or an animal's eye.
const inkwell=new Map()
function fineGrid(rows,id){
 const cached=inkwell.get(id)
 if(cached)return cached
 let a=rows
 for(let round=0;round<2;round++){
  const cols=Math.max(...a.map(r=>r.length)),newGrid=[]
  for(let y=0;y<a.length;y++){
   let top='',bottom=''
   for(let x=0;x<cols;x++){
    const n=a[y-1]?.[x]||'.',s=a[y+1]?.[x]||'.',w=a[y][x-1]||'.',e=a[y][x+1]||'.'
    const mid=a[y][x]||'.'
    if(n!==s&&w!==e){
     top+=(n===w?n:mid)+(n===e?n:mid);bottom+=(s===w?s:mid)+(s===e?s:mid)
    }else top+=mid+mid,bottom+=mid+mid
   }
   newGrid.push(top,bottom)
  }
  a=newGrid
 }
 if(inkwell.size>480)inkwell.delete(inkwell.keys().next().value)
 inkwell.set(id,a);return a
}

 function art(rows,x=0,y=0,cl=''){
  const paths={}
  const art=fineGrid(rows.trim().split('/'),rows)
  art.forEach((r,j)=>{
   for(let m of r.matchAll(/([a-z])\1*/g)){
    const color=colors[m[1]]
    if(!color)continue
    const u=x+m.index*.25,v=y+j*.25,w=m[0].length*.25
    paths[color]=(paths[color]||'')+'M'+u+' '+v+'h'+w+'v.25h-'+w+'Z'
   }
  })
  return '<g class="'+cl+'">'+Object.entries(paths).map(([ink,d])=>'<path fill="'+ink+'" d="'+d+'"/>').join('')+'</g>'
 }
 function sprite(name,size,content){
  let e=document.querySelector('[data-friend="'+name+'"]')
  if(name==='bear'||name==='bunny'){
  if(name==='sled')content+='<path fill="#43253a" d="M12 9.15h1v1.5h-1zM16 9.15h1v1.5h-1z"/>'
   const fur=name==='bear'
   content+='<path fill="#fffdf4" d="M6.25 15.2h.42v.55h-.42zM14.2 15.2h.42v.55h-.42zM5 17.2h1.2v.28H5zM15 17.2h1.2v.28H15z"/>'
   if(fur)content+='<path fill="#ffc879" d="M7 7h1v.5H7zM9 6h2v.25H9zM4 12h1.4v.5H4zM5.4 11.5H7v.3H5.4z"/>'
   else content+='<path fill="#ec7b86" d="M13 3h.6v3H13zM6 3h.6v3H6z"/>'
  }
  e.innerHTML='<svg viewBox="0 0 '+size+'" aria-hidden="true" shape-rendering="crispEdges">'+content+'</svg>'
 }
 const parcel=art('..kk..kk../.kyykkyyk./.kkyyyyk../kkkkkkkkkk/krpryyrprk/krrryyrrrk/kkkkkkkkkk/.kpkyyrk../.krkyyrk../.krkyyrk../.kkkkkkk..',11,20)
 const face=art('...kkkkkkkkk.../..kwwwwwwwwwk../.kwwwwwwwwwwwk./kwwwwwwwwwwwwwk/kwwwwwwwwwwwwwk/kwwkwwwwwwwkwwk/kwwkwwwwwwwkwwk/kwpppwkkk wpppwk/klwwwwwkwwwwwlk/.klwwwkwkwwwlk./..kklllllllkk../....kkkkkkk....'.replace(' ', 'w'),3,10)
 const scarf=art('..kkkkkkkkkkk../.krrppppprrrrk./..krrrrrrrrkk../..krrpkkkkk..../..krrpk......../..kwwwk......../..kkkkk........',3,20)
 sprite('bunny','26 32',art('...kk.....kk../..kwwk...kwwk./..kpwk...kwpk./..kpwk...kwpk./..kpwk...kwpk./..kpwk...kwpk./..kpwk...kwpk./..kpwk...kwpk./..kwwk...kwwk./..kwwk...kwwk./..kwwk...kwwk.',3,1,'ears')+art('...kkkkkkkk.../..kwwwwwwwwk../.kwwwwwwwwwwk./.kwwwwwwwwwwk./.kwwwwwwwwwwk./.kllwwwwwwllk./..kkllllllkk../.kwwkkkkkkwwk./.kkkk....kkkk.',3,22)+face+scarf+parcel+art('kkk/kwwk/kwlk/.kk.',9,23))
 sprite('bear','26 32',art('.kkkk......kkkk./kcccck....kcccck/kcbbckkkkkkcbbck/kcccccccccccccck/.kcccccccccccck./.kcccccccccccck.',2,7)+art('..kkkkkkkkkkk../.kccccccccccck./kccccccccccccck/kccccccccccccck/kccccccccccccck/kcckccccccckcck/kcckcsssssckcck/kpppsskkksspppk/kcccsssksssccck/.kbcssksksscbk./..kbbsssssbbk../...kkbbbbkkk...',3,10)+art('..kkkkkkkkkk../.kcccccccccck./kcccccssssccck/kcckcsssssscck/kbbkcssssssbbk/.kkkbbssssbbk./..kbbbkkkkbbk./..kkkk...kkkk.',3,23)+scarf+art('....kkkkk.../...krrrrrk../..krprrrprk./.krprrrprrrk/kwwwwwwwwwwk/kkkkkkkkkkkk',5,5)+art('kk/kwwk/kwwk/.kk',9,2)+art('.kk./kcck/kcbk/kcbk/kbbk/kkk.',16,19,'wave'))
 const wing=art('kkkkkk.. /kwwwwwkk/kkwwwwwk/.kllllwk/.kkwwwlk/..klllk./...kkk..',0,5,'flutter')
 sprite('letter','29 20',wing+'<g transform="translate(29 0) scale(-1 1)">'+wing+'</g>'+art('kkkkkkkkkkkkkkk/kwwwwwwwwwwwwwk/kskwwwwwwwwwksk/ksskwwwwwwwkssk/kssskwwwwwksssk/ksssskkkkkssssk/kssskwwwwwksssk/ksskwwwwwwwkssk/kskwwwwwwwwwksk/kwwwwwwwwwwwwwk/kkkkkkkkkkkkkkk',7,6)+art('.rr.rr./rwpprrr/rpprrrr/.rrrrr./..rrr../...r...',11,9))
 sprite('mail','32 35',art('kbbk/kcck/kcck/kbbk/kcck/kcck/kcck/kbbk/kcck/kcck/kcck/kkkk',13,23)+art('....kkkkkkkkkkkkkkkk..../..kkrrrrrrrrrrrrrrrrkk../.krrrrrrrrrrrrrrrrrrrrk./krrrkkkkkrrrrrrrrrrrrrrk/krrkbbbbbkrrrrrrrrrrrrrk/krkbbbbbbbkrrrrrrrrrrrrk/krkbbbbbbbkrrrrrrrrrrrrk/krkbbbbbbbkrrrwwrrrrrrrk/krkbbbbbbbkrrrwwrrrrrrrk/krkbbbbbbbkrrrrrrrrrrrrk/krkbbbbbbbkrrrrrrrrrrrrk/krkbbbbbbbkrrrrrrrrrrrrk/krrkkkkkkkrrrrrrrrrrrrrk/kkkkkkkkkkkkkkkkkkkkkkkk',4,10)+art('...kkkkkkkkkkkkkkkkk.../.kkwwwwwwwwwwwwwwwwwkk./kwwwwwwwwwwwwwwwwwwwwwk/kwwwkkwwwwwkkkwwkkwwwkk/.kkk..kwwwk...kk..kkk../.......kkk.............',4,9)+art('kkkkkkkk/kyyyyyyk/kyyyyyyk/kykkkkkk/kyk...../kyk...../kyk...../kyk...../kyk...../kyk...../kyk.....',19,5,'wave')+art('kkkkkkkkkkkk/kwkwwwwwwkwk/kwwkwwwwkwwk/kwwwkrrkwwwk/kwwwwrrwwwwk/kwwwwwwwwwwk/kkkkkkkkkkkk',1,16,'mailbox'))
 sprite('sled','40 25',art('...kkkkkkkk........../..krrrrrrrrk........./.krprrrrrrrrk......../kwwwwwwwwwwwwk......./kkkkkkkkkkkkkk......./.kssks ssks ssk......../.kwsskrrksswk......../.kwwwwwwwwwwk......../..kwwwwwwwwk........./...kkwwwwkkk........./..krrkkkkrrrk......../.krrrrrrrrrrrk......./.krrkrrrrrkrrk.......'.replaceAll(' ', 's'),8,4)+art('kk....................kk/kpkkkkkkkkkkkkkkkkkkkkpk/krprrrrrrrrrrrrrrrrrrrrk/.krrrrrrrrrrrrrrrrrrrrk./..kkkkkkkkkkkkkkkkkkkk../....kyk........kyk....../..kyyyyyyyyyyyyyyyyyyyk.',3,16)+art('..rr..rr./.rwwrrprr/.rprrrrrr/..rrrrrr./...rrrr../....rr...',27,5,'flutter'))
 const bank='<svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 35Q150 -7 324 40T661 46T1019 37T1440 22V92H0Z" fill="currentColor" opacity=".46"/><path d="M0 53Q152 7 329 54T674 57T1024 53T1440 41V92H0Z" fill="currentColor"/></svg>'
 for(let el of document.querySelectorAll('.drift'))el.innerHTML=bank
 const bulbs=['#e53b50','#ffce52','#4bb296','#f77d58']
 const cord='<path d="M-8 19Q140 153 320 -12" fill="none" stroke="#534035" stroke-width="3"/>'+Array.from({length:9},(_,i)=>{
  let t=.035+i*.113,x=-8+296*t+32*t*t,y=19+268*t-299*t*t
  return '<g transform="translate('+x+' '+y+')"><g class="bulb" style="animation-delay:-'+i*.42+'s;color:'+bulbs[i%4]+'"><rect x="-4" y="-1" width="8" height="10" rx="2" fill="#304739"/><ellipse cy="15" rx="7" ry="10" fill="currentColor" stroke="#4a2636" stroke-width="1.6"/><ellipse cx="-2" cy="12" rx="2" ry="3" fill="#fff8bf"/></g></g>'
 }).join('')
 for(let el of document.querySelectorAll('.string'))el.innerHTML='<svg viewBox="0 0 310 120" aria-hidden="true">'+cord+'</svg>'

 // Winter keepsakes. Keep artwork inside the existing headings and step numbers.
 if(!document.getElementById('winter-keepsake-style')){
  const sheet=document.createElement('style')
  sheet.id='winter-keepsake-style'
  sheet.textContent=`
   .worldHead [data-friend=bear]{left:auto}
   .pys-stamp{display:block;pointer-events:none;overflow:visible;flex:none;filter:drop-shadow(0 3px 0 #5720371c)}
   .chapters>button b{position:relative}
   .chapters .pys-stamp{position:absolute;top:calc(100% + 5px);width:34px;height:32px;left:50%;margin-left:-17px}
   .gallery .kicker{gap:clamp(6px,3vw,42px)}
   .gallery .pys-stamp{width:clamp(44px,6vw,80px);height:auto}
   @media(max-width:380px){
    .gallery .kicker{letter-spacing:.12em;gap:5px}
    .gallery .pys-stamp{width:11vw}
   }
   @media(max-width:319px){.gallery .pys-stamp{display:none}}
   .pys-blink{opacity:0}
   @media(prefers-reduced-motion:no-preference){
    .pys-bob{animation:pys-bob 3.8s steps(5) infinite}
    .pys-lift{animation:pys-lift 4.6s steps(8) infinite}
    .pys-shine{animation:pys-shine 3.2s steps(4) infinite}
    .pys-peck{animation:pys-peck 5s steps(4) infinite;transform-origin:12px 9px}
    .pys-tail{animation:pys-tail 3s steps(5) infinite;transform-origin:23px 24px}
    .pys-blink{animation:pys-blink 5.3s steps(1) infinite}
    .pys-waddle{animation:pys-waddle 4.1s steps(5) infinite;transform-origin:15px 28px}
    .chapters>button:not([aria-pressed=true]) .pys-stamp *{animation:none}
    .gallery .pys-stamp:last-child .pys-blink{animation-delay:-1.8s}
   }
   @keyframes pys-bob{0%,65%,100%{transform:translateY(0)}78%{transform:translateY(-2px)}92%{transform:translateY(.5px)}}
   @keyframes pys-lift{0%,20%{opacity:0;transform:translateY(3px)}35%,61%{opacity:1}80%,100%{opacity:0;transform:translateY(-3px)}}
   @keyframes pys-shine{0%,45%,75%,100%{opacity:.28}56%,64%{opacity:1}}
   @keyframes pys-peck{0%,54%,72%,100%{transform:rotate(0)}63%{transform:rotate(25deg)}}
   @keyframes pys-tail{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(14deg)}}
   @keyframes pys-blink{0%,89%,94%,100%{opacity:0}90%{opacity:1}}
   @keyframes pys-waddle{0%,45%,85%,100%{transform:rotate(0)}58%{transform:rotate(-6deg)}72%{transform:rotate(4deg)}}
  `
  document.head.append(sheet)
 }
 const stamp=(body,size=32)=>'<svg class="pys-stamp" aria-hidden="true" focusable="false" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges">'+body+'</svg>'
 const group=(motion,body)=>'<g class="pys-'+motion+'">'+body+'</g>'
 const shine=art('..y../..y../yywyy/..y../..y..',15,0,'pys-shine')
 const heart=art('.rr.rr./rpprrrr/rwprrrr/.rrrrr./..rrr../...r...',0,0)
 const camera=group('bob',art('..kkk..kkkkkk.../.krrk..kwwwwk.../kkkkkkkkkkkkkkkk/kwwwwwwwwwwwwwwk/kwwwwkkkkkkwrrwk/kssskgttttkssssk/kggktwkggktkgggk/kttktwggggtktttk/kttktgggggtktttk/kggktggggttkgggk/ksssktttttkssssk/kwwwwkkkkkkwwwwk/kkkkkkkkkkkkkkkk',1,5))+shine
 const pad=group('bob',art('..kkkkkk..kkkkkk../.kwwwwwkkkkwwwwwk./kwwwwwwwwwwwwwwwwk/kwwwkkwwwwwwwrrwwk/kwwwkkwwwwwwwrrwwk/kwkkkkkkwwwggwwwwk/kwkkkkkkwwwggwwwsk/kswwkkwwwwwwwwwssk/kswwkksskksssssssk/kssssskk..kksssssk/kssskk......kksssk/.kkk..........kkk.',1,5)+'<path fill="#fff6dd" d="M4 10h1v.5H4zM14 8h.6v.6H14zM12 10h.6v.6H12z"/><path fill="#43253a" d="M5 8h2v6H5zM3 10h6v2H3z"/>')+art('..y../yyyyy/..y..',7,1,'pys-shine')
 const seal=group('bob',art('kkkkkkkkkkkkkkkk/kwkwwwwwwwwwwkwk/kwwkwwwwwwwwkwwk/kwwwkwwwwwwkwwwk/kwwwwkwwwwkwwwwk/kwwwwskwwkswwwwk/kwwwswwkkwwswwwk/kwwswwwwwwwwswwk/kwsswwwwwwwwsswk/kssssssssssssssk/kkkkkkkkkkkkkkkk',2,7)+'<g transform="translate(6.5 10)">'+heart+'</g>')+shine
 const steps=document.querySelectorAll('.chapters>button b')
 ;[camera,pad,seal].forEach((icon,i)=>steps[i]?.insertAdjacentHTML('beforeend',stamp(icon,20)))

 // Pippin carries a letter. Marmalade waits inside a ribboned box.
 const gallery=document.querySelector('.gallery .kicker')
 if(gallery){
  const ground='<ellipse cx="16" cy="29.5" rx="11" ry="1.6" fill="#dfa3a5" opacity=".36"/>'
  const penguin=ground+group('waddle',
   art('.kkkk...kkkk./kyyyyk.kyyyyk/koooookooooook/.kkkkk.kkkkk.',9,26)+
   art('......kkkkkkkk....../....kkkkkkkkkkkk..../...kkkkkkkkkkkkkk.../..kkkkkkkkkkkkkkkk../..kkkkkwwwkwwwkkkk../.kkkkwwwwwwwwwwwkkk./.kkkwwwwwwwwwwwwwkk./.kkkwwwkwwwwwkwwwkk./.kkkwwwkwwwwwkwwwkk./.kkwwppwwyyywwppwwk./.kkwwwwwwwowwwwwwwk./..kkwwwwwwwwwwwwwk../..kkkkwwwwwwwwwkkk../.kkkkkkkkkkkkkkkkkk./kkkkwwwwwwwwwwwwkkkk/kkkwwwwwwwwwwwwwwkkk/kkkwwwwwwwwwwwwwwkkk/.kkwwwwwwwwwwwwwwkk./.kkkwwwwwwwwwwwwkkk./..kkkllllllllllkkk../....kkkkkkkkkkkk....',5,7)+
   '<g class="pys-blink"><path fill="#fff6dd" d="M11 14h9v2h-9z"/><path fill="#43253a" d="M11.5 15h2v.55h-2zM17.5 15h2v.55h-2z"/></g>'+
   art('...kkkkkkkkk...../..krrrrrrprrk..../.krrprrprrprrk.../.krrprrprrprrk.../kkkkkkkkkkkkkkkk./kwwwwwwwwwwwwwwk/kwllwwwwwwwwllwk/.kkkkkkkkkkkkkk.',7,1)+
   art('.kkk./kwwwk/kwlwk/.kkk.',5,1,'pys-bob')+
   art('kkkkkkkkkkkkkkkkkk/krprrrrryrrprrrrrk/krrrrrrryrrrrrrrpk/.kkkkkkkkkkkkkkkk./..krryk.........../..kyyrk.........../..krrrk.........../..kkkkk...........',6,18)+
   art('kkkkkkkkkk/kwkwwwwkwk/kwwkrrkwwk/kwwwrrwwwk/kwwwwwwwwk/kkkkkkkkkk',12,21)+
   art('....kk/..kkkk/kkkkk./.kkk..',20,21))+
   art('.y./ywy/.y.',26,8,'pys-shine')
  const kitten=ground+
   art('..kkk./.koook/kookok/kookk./kcck../kook../koook./.kook./kook../ook...',24,16,'pys-tail')+
   group('bob',
    art('..kk..........kk../.kook........kook./.kopokkkkkkkkopok./.koppococoocopppk./.koooocococoooook./kooooocococooooook/kooooooooooooooook/koookooooooookoook/koookoowwwwookoook/kopppwwwkkwwwpppok/kowwwwwwwwwwwwwwok/.kwwwwwwwwwwwwwwk./..kkwwwwwwwwwwkk../....kkkkkkkkkk....',6,7)+
    '<path fill="#43253a" d="M12.5 17h1v.65h1v-.65h1v.65h1v-.65h1v1h-1v.5h-1.5v-.5h-1v.5H13z"/>'+
    '<g class="pys-blink"><path fill="#f9ad5d" d="M9 14h3v2H9zM18 14h3v2h-3z"/><path fill="#43253a" d="M9.5 15h2v.55h-2zM18.5 15h2v.55h-2z"/></g>'+
    art('kkkkkkkkkkkkkk/kgtttgtttgttgk/kggggggggggggk/kkkkkkyykkkkkk/.....kyyk...../......kk......',8,19))+
   art('kkkkkkkkkkkkkkkkkkkk/krprrrrrkyykrrrrrprk/krrrrrrrkyykrrrrrrrk/kkkkkkkkkkkkkkkkkkkk/.krrrrrrkyykrrrrrrk./.krrprrrkyykrrrprrk./.krrrrrrkyykrrrrrrk./.kkkkkkkkkkkkkkkkkk.',5,22)+
   art('.kkk.......kkk./kwwwk.....kwwwk/kwlwk.....kwlwk/.kkk.......kkk.',7,20)+
   group('lift','<g transform="translate(13 1) scale(.78)">'+heart+'</g>')+
   art('.y./ywy/.y.',2,12,'pys-shine')
  gallery.insertAdjacentHTML('afterbegin',stamp(penguin))
  gallery.insertAdjacentHTML('beforeend',stamp(kitten))
 }
 const box=document.querySelector('[data-friend=mail] svg')
 if(box){
  const bird=art('k.k/k.k',10,8)+group('peck',
   art('....kkkk..../...kcccck.../..kcccccck../.kcccckckyyk/.kcccccrrk../kkcbbbrprk../.kkbbwwwwk../...kkkkkk...',6,1)+
   '<path fill="#43253a" d="M12 3.6h1v1.3h-1z"/>'+art('...kkk../..kgttk./.kgggggk/kwwwwwwwk/.kkkkkkk.',7,-2)+
   art('.k./kwk/.k.',6,-1))
  box.insertAdjacentHTML('beforeend',bird)
 }
}
