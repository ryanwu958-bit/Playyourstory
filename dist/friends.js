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
}
