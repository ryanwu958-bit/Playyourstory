// Run after build-stories.mjs. The player, editor and gift codec are all
// exercised offline. No photos or artist credentials are required.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import * as planes from './memory-planes.mjs'
import * as scenery from './memory-scenery.mjs'
import {confirmedMention} from './scene-design.mjs'
import {samples} from './tools/score-fixtures.mjs'

const links=Function(readFileSync(new URL('./.wrangler/story/dist/flight-links.js',import.meta.url),'utf8')+'\nreturn FlightLinks')()
let graphics
try{
 if(!process.env.PYS_MOCK_CANVAS)graphics=createRequire(import.meta.url)('@napi-rs/canvas')
}catch(error){if(error.code!=='MODULE_NOT_FOUND')throw error}

// A dependency-free RGBA surface for node installations without a native
// canvas. Keep the same crop, alpha, signature and packing checks. Only the
// JPEG codec itself is replaced with a 1×1 JPEG carrying a fixture number.
function software(){
 const files=new Map()
 const tiny=Buffer.from('/9j/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AJVAA//Z','base64')
 function createCanvas(width,height){
  const canvas={width,height,toDataURL(type='image/png'){
   const id=files.size
   const code=type==='image/jpeg'?Buffer.concat([tiny.subarray(0,2),Buffer.from([255,254,0,3,id]),tiny.subarray(2)]).toString('base64'):'iVBOR'+id
   const url='data:'+type+';base64,'+code
   files.set(url,canvas)
   return url
  }}
  const ctx={canvas,globalAlpha:1,fillStyle:'#000',save(){},restore(){},
   getImageData(x,y,w,h){
    const data=new Uint8ClampedArray(w*h*4)
    for(let j=0;j<h;j++){
     const n=((j+y)*canvas.width+x)*4
     data.set(canvas.data.subarray(n,n+4*w),j*4*w)
    }
    return {data,width:w,height:h}
   },
   putImageData(shot,x,y){
    for(let j=0;j<shot.height;j++)canvas.data.set(shot.data.subarray(j*4*shot.width,(j+1)*4*shot.width),((y+j)*canvas.width+x)*4)
   },
   fillRect(x,y,w,h){
    const s=this.fillStyle.slice(1),hex=s.length===3?Array.from(s,v=>v+v).join(''):s
    const v=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)).concat(255)
    for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)canvas.data.set(v,4*(j*canvas.width+i))
   },
   drawImage(im,...args){
    const [sx,sy,sw,sh,x,y,w,h]=args.length===8?args:[0,0,im.width,im.height,args[0],args[1],args[2]??im.width,args[3]??im.height]
    for(let j=Math.max(0,-y);j<h&&y+j<canvas.height;j++)for(let i=Math.max(0,-x);i<w&&x+i<canvas.width;i++){
     const src=4*((sy+Math.floor(j*sh/h))*im.width+sx+Math.floor(i*sw/w))
     if(im.data[src+3])canvas.data.set(im.data.subarray(src,src+4),4*((j+y)*canvas.width+x+i))
    }
   }}
  canvas.getContext=()=>{canvas.data??=new Uint8ClampedArray(canvas.width*canvas.height*4);return ctx}
  return canvas
 }
 class Image{
  async decode(){
   const im=files.get(this.src)
   if(!im)throw Error('Undecodable')
   Object.assign(this,{data:im.data,complete:true,width:im.width,naturalWidth:im.width,height:im.height,naturalHeight:im.height})
  }
 }
 return {createCanvas,Image}
}
const {createCanvas,Image}=graphics||software()
const document={createElement:()=>createCanvas(1,1)}
const art=Function('document','Image','FlightLinks',Object.values(planes).join('\n')+
 '\nreturn {memoryGroups,memoryAtlas,memoryPlanes,memoryPoster}')(document,Image,links)
async function decode(url){
 const im=new Image()
 im.src=url
 await im.decode()
 return im
}
const box=(ctx,x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
const pixel=(plate,x,y)=>[...plate.getContext('2d').getImageData(x,y,1,1).data]
// A sky, irregular roofline, windows and a broken amber reflection on
// water. The central color is different from both outer groups.
function landscape(){
 const c=createCanvas(600,360).getContext('2d')
 box(c,0,0,600,360,'#315478')
 for(let i=0;i<19;i++){
  const x=i*31,top=65+(i*97%109)
  box(c,x,top,31,225-top,i%3?'#182948':'#697fc6')
  for(let j=top+9;j<210;j+=17)box(c,x+6,j,11,7,'#f4c46c')
 }
 for(let j=0;j<17;j++)box(c,0,226+7*j,600,2,'#447a91')
 for(let j=0;j<38;j++)box(c,270+j%5*13,226+j*3,14+j%11,2,'#e5a557')
 return c.canvas
}
function groups(kind){
 const c=createCanvas(640,640).getContext('2d')
 if(kind!=='near')box(c,0,0,640,640,'#ff00ff')
 if(kind==='joined')box(c,49,110,543,340,'#687b4d')
 else if(kind==='opaque')box(c,0,0,640,640,'#5577bf')
 else for(const x of [37,396]){
  box(c,x,233,203,160,kind==='near'?'#cc4536':'#45bb66')
  box(c,x+44,193,122,48,'#dfb845')
  for(let j=0;j<5;j++)box(c,x+8+j*36,259,21,72,kind==='near'?'#e76034':'#529c55')
 }
 return c.canvas.toDataURL().split(',')[1]
}
const far=landscape(),middle=groups('middle'),near=groups('near')
const header={paths:[['left','right'],['top','left']]}
const atlas=await art.memoryAtlas(far,{middle,near},header)
const image=await decode(atlas)
const parts=art.memoryPlanes(image)

test('two separate drawings trim the key color and transparent margins and preserve the natural crop',async()=>{
 for(const source of [middle,near]){
  const pair=await art.memoryGroups(source)
  assert.deepEqual(pair.map(({x,y,w,h})=>[x,y,w,h]),[[37,193,203,200],[396,193,203,200]])
  assert.equal(pixel(pair[0].page,38,203)[3],0)
  assert.equal(pixel(pair[1].page,421,367)[3],255)
 }
 for(const bad of [null,'','iVBOR!','not png',groups('opaque'),groups('joined')])assert.deepEqual(await art.memoryGroups(bad),[])
 assert.equal(await art.memoryAtlas(null,{middle,near},header),'')
 assert.equal(await art.memoryAtlas(far,{middle:'not an image'},header),'')
})
test('signature and masks survive packing while the horizon and player corridor remain unobstructed',()=>{
 assert.equal(image.naturalWidth,1200)
 assert.equal(image.naturalHeight,736)
 assert.ok(atlas.length<=146691&&links.validPhoto(atlas))
 assert.ok(parts?.far&&parts.middle&&parts.near)
 assert.equal(art.memoryPlanes(image),parts)
 assert.equal(art.memoryPlanes(far),null)
 assert.equal(art.memoryPoster(far),'')
 for(const layer of Object.values(parts))assert.deepEqual([layer.width,layer.height],[600,360])
 for(const [name,layer] of [['middle',parts.middle],['near',parts.near]]){
  const data=layer.getContext('2d').getImageData(0,0,600,360).data
  const counts=[0,0]
  for(let i=3;i<data.length;i+=4)if(data[i]){
   const x=Math.floor(i/4)%600,y=Math.floor(i/2400)
   const safe=name==='middle'?y>=32&&y<257&&(x<173||x>=427):y>=264&&(x<150||x>=450)
   if(!safe)assert.fail(name+' leaked at '+x+','+y)
   counts[Number(x>300)]++
  }
  assert.ok(counts.every(n=>n>1500))
  if(name==='middle')assert.ok(counts[0]<counts[1]*.85,'the twice-used left edge needs a smaller silhouette')
 }
 assert.ok(pixel(parts.middle,40,182)[1]>125)
 assert.ok(pixel(parts.near,29,332)[0]>145)
 const thumbnail=createCanvas(16,10).getContext('2d')
 thumbnail.drawImage(parts.far,0,0,16,10)
 assert.ok(scenery.visibleMemoryStage(thumbnail.getImageData(0,0,16,10).data))
})
test('an invalid signature or opaque mask cannot turn the contact sheet into a game background',async()=>{
 const bad=createCanvas(1200,736).getContext('2d')
 bad.drawImage(image,0,0)
 box(bad,0,720,16,16,'#000')
 assert.equal(art.memoryPlanes(await decode(bad.canvas.toDataURL())),null)
 bad.drawImage(image,0,0)
 box(bad,600,360,600,360,'#fff')
 const rejected=art.memoryPlanes(await decode(bad.canvas.toDataURL()))
 assert.ok(rejected?.far&&!rejected.middle&&!rejected.near)
 for(const key of ['near','middle']){
  const one=await art.memoryAtlas(far,{middle,near,[key]:'failed'},header)
  const decoded=art.memoryPlanes(await decode(one))
  assert.ok(decoded.far&&decoded[key==='near'?'middle':'near'])
  assert.equal(decoded[key],null)
 }
})
test('the preview is a 600×360 composite with both groups, never the raw contact sheet',async()=>{
 const thumb=await decode(art.memoryPoster(image))
 assert.deepEqual([thumb.naturalWidth,thumb.naturalHeight],[600,360])
 const page=createCanvas(600,360),c=page.getContext('2d')
 c.drawImage(thumb,0,0)
 const [mr,mg,mb]=pixel(page,40,182),[nr,ng,nb]=pixel(page,29,332)
 assert.ok(mg>mr&&mg>mb)
 assert.ok(nr>ng&&nr>nb)
 for(const [x,y] of [[301,175],[281,298],[551,250],[27,241]]){
  const mid=pixel(page,x,y),src=pixel(parts.far,x,y)
  assert.ok(mid.slice(0,3).every((n,i)=>Math.abs(src[i]-n)<36))
 }
})
test('an offline gift keeps the packed JPEG intact and drops stale artwork',async()=>{
 const [body,plan]=samples[1]
 const stop={body,id:plan.id,plan,place:'Station',stage:atlas,stageOf:body}
 const gift={to:'Ari',from:'Lee',pet:0,item:0,place:0,suit:0,tone:0,joke:'',note:'Here.',stops:[stop,{id:2,body:'Two',place:''},{id:3,body:'Three',place:''}]}
 const restored=await links.decode(await links.encode(gift))
 assert.equal(restored.stops[0].stage,atlas)
 const replay=art.memoryPlanes(await decode(restored.stops[0].stage))
 assert.ok(replay.far&&replay.near&&replay.middle)
 stop.stageOf='Old words'
 assert.equal((await links.decode(await links.encode(gift))).stops[0].stage,undefined)
})
test('decoded layers move independently with no zoom and freeze under reduced motion',()=>{
 const calls=[]
 const c={globalAlpha:1,save(){},restore(){},drawImage(...args){calls.push(args)}}
 const noop=()=>{},view={x:0,y:0,w:600,h:360}
 const frame=Function('document','confirmedMention','memoryPlanes','paintStage','c','view','instant','glow','airFx',
   Object.values(scenery).join('\n')+'\nreturn (kit,t)=>{drawMemoryScenery(kit,t);memoryForeground(kit,t)}')(
    document,confirmedMention,art.memoryPlanes,()=>assert.fail('packed image reached legacy painter'),c,view,false,noop,noop)
 const [memory,p]=structuredClone(samples[1])
 p.illustration.light='natural';p.illustration.sky='clear'
 const kit={p,memory,stage:image,newCanvas:createCanvas}
 function position(time){
  calls.length=0;frame(kit,time)
  const far=calls.find(row=>row[0]===parts.far&&row.length===5)
  const mid=calls.find(row=>row[0]===parts.middle&&row.length===5)
  const near=calls.find(row=>row[0]===parts.near&&row[3]===148)
  assert.deepEqual(far.slice(3),[600,360]);assert.deepEqual(mid.slice(3),[600,360])
  return [far[1],mid[1],near[5]]
 }
 assert.deepEqual(position(0),[0,0,0])
 assert.deepEqual(position(5),[2,4,7])
 assert.deepEqual(position(15),[-2,-4,-7])
 kit.reducedMotion=true
 assert.deepEqual(position(5),[0,0,0])
})
test('JPEG encoding and actual pixel decoding',{skip:graphics?false:'@napi-rs/canvas is not installed'},()=>{
 assert.ok(atlas.length>10000,'encoded texture was lost')
 assert.match(atlas,/^data:image\/jpeg;base64,\/9j/)
})
