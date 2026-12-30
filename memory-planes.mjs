// A contact sheet keeps three separately drawn planes in the existing
// capped JPEG slot. It is internal artwork. Thumbnails and gameplay always
// use the decoded composite. No changes to link serialization or vault size.
// Layout (600x360 tiles) is far, middle / near, masks. The signature is
// separate from the pictures and is robust to JPEG quantization.
export function memoryPlanes(stage){
 if(!stage?.complete||stage.naturalWidth!==1200||stage.naturalHeight!==736)return null
 const cache=memoryPlanes.cache??=new WeakMap()
 if(cache.has(stage))return cache.get(stage)
 const make=(w=600,h=360)=>{
  const c=document.createElement('canvas');c.width=w;c.height=h
  return c.getContext('2d',{willReadFrequently:true})
 }
 try{
  const check=make(80,1)
  check.drawImage(stage,0,724,80,1,0,0,80,1)
  const row=check.getImageData(0,0,80,1).data
  if([1,0,1,1,0].some((b,i)=>Math.abs(row[(16*i+8)*4]-b*255)>60))return null
  const far=make()
  far.drawImage(stage,0,0,600,360,0,0,600,360)
  const plane=(x,y,strip)=>{
   const ink=make(),mask=make()
   ink.drawImage(stage,x,y,600,360,0,0,600,360)
   mask.drawImage(stage,600,strip,600,180,0,0,600,360)
   const shot=ink.getImageData(0,0,600,360),a=mask.getImageData(0,0,600,360).data
   let visible=0
   for(let i=0;i<a.length;i+=4){
    const v=a[i+1],x=i/4%600,y=Math.floor(i/2400)
    // Protect the play corridor even for an untrusted imported image.
    const crop=strip===540?y>=264&&(x<150||x>=450):y>=32&&y<257&&(x<173||x>=427)
    const alpha=crop&&v>34?Math.min(255,Math.round((v-34)*1.3)):0
    shot.data[i+3]=alpha
    if(alpha>80)visible++
   }
   if(visible<100||visible>(strip===540?25500:66000))return null
   ink.putImageData(shot,0,0)
   return ink.canvas
  }
  const result={far:far.canvas,middle:plane(600,0,360),near:plane(0,360,540)}
  cache.set(stage,result)
  return result
 }catch{return null}
}

// The foreground and middle artists each return two groups, arranged as
// separate left and right islands. Find the gutter instead of cutting a
// silhouette in half. A malformed painting cannot cover the play area.
export async function memoryGroups(image){
 if(typeof image!=='string'||!image.startsWith('iVBOR')||image.length>6000000)return []
 const art=new Image();art.src='data:image/png;base64,'+image
 try{await art.decode()}catch{return []}
 const W=640,H=640
 const page=document.createElement('canvas');page.width=W;page.height=H
 const pen=page.getContext('2d',{willReadFrequently:true})
 if(!pen?.getImageData||!pen.putImageData)return []
 pen.imageSmoothingQuality='high';pen.drawImage(art,0,0,W,H)
 const shot=pen.getImageData(0,0,W,H),d=shot.data,columns=new Uint16Array(W)
 let rim=0
 for(let i=0;i<d.length;i+=4){
  const x=i/4%W,y=Math.floor(i/4/W),[r,g,b]=[d[i],d[i+1],d[i+2]]
  const clear=d[i+3]<132||r>105&&b>105&&Math.min(r,b)>g*1.35+39&&Math.abs(r-b)<80
  if(x<3||x>W-4||y<3||y>H-4)rim+=clear
  d[i+3]=clear?0:255
  if(!clear)columns[x]++
 }
 if(rim<7200)return []
 let cut=320,loss=Infinity
 for(let x=249;x<=391;x++){
  const overlap=columns[x-1]+columns[x]+columns[x+1]+Math.abs(x-320)*.18
  if(overlap<loss){cut=x;loss=overlap}
 }
 if(loss>68)return []
 pen.putImageData(shot,0,0)
 const side=(start,end)=>{
  let l=W,t=H,r=-1,b=-1,n=0
  const cols=new Uint16Array(W),rows=new Uint16Array(H)
  for(let y=0;y<H;y++)for(let x=start;x<end;x++){
   if(!d[(y*W+x)*4+3])continue
   cols[x]++;rows[y]++;n++
  }
  // Ignore isolated flecks in the key color.
  for(let x=start;x<end;x++)if(cols[x]>=5){l=Math.min(l,x);r=x}
  for(let y=0;y<H;y++)if(rows[y]>=5){t=Math.min(t,y);b=y}
  const w=r-l+1,h=b-t+1
  if(w<60||h<58||n<4500||n>.97*w*h||n<.11*w*h||w>h*4||h>w*3.5)return null
  return {page,x:l,y:t,w,h}
 }
 return [side(0,cut),side(cut,W)]
}

// Decode once on the editor, compose in world coordinates, and store just
// enough resolution for a 600x360 logical canvas. Reserve both HUD bands,
// the two character faces, and the central gesture corridor.
export async function memoryAtlas(far,layers,framing){
 if(!far||!layers?.middle&&!layers?.near)return ''
 const make=(w,h)=>{
  const page=document.createElement('canvas');page.width=w;page.height=h
  return page.getContext('2d',{willReadFrequently:true})
 }
 const atlas=make(1200,736)
 if(!atlas?.putImageData||!atlas?.getImageData||!atlas?.canvas)return ''
 atlas.fillStyle='#000';atlas.fillRect(0,0,1200,736)
 atlas.fillStyle='#fff'
 for(const x of [0,32,48])atlas.fillRect(x,720,16,16)
 atlas.imageSmoothingQuality='high';atlas.drawImage(far,0,0,600,360)
 const groups=await Promise.all([memoryGroups(layers.middle),memoryGroups(layers.near)])
 let placed=0
 for(const [index,pair] of groups.entries()){
  const near=index===1,layer=make(600,360)
  for(const [i,group] of pair.entries()){
   if(!group)continue
   const {page,x,y,w,h}=group
   const busy=framing?.paths?.filter(p=>p.includes(i?'right':'left')).length>=2
   const wide=near?147:busy?115:153,tall=near?90:busy?122:153
   const k=Math.min(wide/w,tall/h),W=Math.round(w*k),H=Math.round(h*k)
   const X=i?600-W+(near?12:2):near?-12:-2
   const bottom=near?367:i?205:216
   layer.imageSmoothingQuality='high'
   layer.drawImage(page,x,y,w,h,X,bottom-H,W,H)
   placed++
  }
  const pixels=layer.getImageData(0,0,600,360),p=pixels.data
  const mask=make(600,360),m=mask.getImageData(0,0,600,360)
  const side=near?0:600,top=near?360:0
  for(let j=0;j<p.length;j+=4){
   const x=j/4%600,y=Math.floor(j/2400),edge=Math.min(x,599-x)
   let a=p[j+3]
   if(near)a*=Math.max(0,Math.min(1,(y-264)/21,(150-edge)/30))
   else a*=Math.min(.9,Math.max(0,(173-edge)/35))
   m.data[j]=m.data[j+1]=m.data[j+2]=Math.round(a);m.data[j+3]=255
   // An opaque color plane plus a separate mask avoids chroma-key fringes
   // in the gift. Use a plum contour wherever a JPEG block touches air.
   if(p[j+3]<56){p[j]=53;p[j+1]=32;p[j+2]=58}
   p[j+3]=255
  }
  mask.putImageData(m,0,0);atlas.putImageData(pixels,side,top)
  atlas.drawImage(mask.canvas,600,near?540:360,600,180)
 }
 if(!placed)return ''
 for(const q of [.91,.86,.8,.74,.67,.59,.51,.44]){
  const url=atlas.canvas.toDataURL('image/jpeg',q)
  if(url.length<=146691&&(typeof FlightLinks==='undefined'||FlightLinks.validPhoto?.(url)))return url
 }
 return ''
}

export function memoryPoster(image){
 const planes=memoryPlanes(image)
 if(!planes)return ''
 const page=document.createElement('canvas')
 page.width=600;page.height=360
 const ink=page.getContext('2d')
 for(const layer of Object.values(planes))if(layer)ink.drawImage(layer,0,0)
 return page.toDataURL('image/jpeg',.86)
}
