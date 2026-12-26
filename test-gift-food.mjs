// After node build-stories.mjs. A synthetic artist supplied three ingredients
// with no built-in food stamp. Exercise dispatch, gift roundtrip and live art.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=path=>readFileSync('.wrangler/story/dist/'+path,'utf8')
const links=new Function(read('flight-links.js')+'\nreturn FlightLinks')()
const body='We dipped pineapple, pears and marshmallows in the chocolate fondue.'
const plan={edition:2,id:130,mode:'catalog',play:'simmer',count:3,color:'brown',actor:'none',scene:'diner',title:'Three dips',place:'The diner',name:'Chocolate',item:'chocolate',
 intro:'Three dips.',ending:'The chocolate fondue.',illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},
 challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
const art=['pineapple','pears','marshmallows'].map((name,i)=>({name,role:'thing',art:'data:image/png;base64,iVBORtest'+i}))
const m={id:plan.id,body,place:'',plan,cast:{of:body,way:'simmer',air:'steam',parts:art}}
async function receive(stop){
 const v={to:'Mia',from:'Leo',place:0,pet:0,suit:0,tone:0,item:0,joke:'',note:'For you.',stops:[stop,stop,stop]}
 return (await links.decode(await links.encode(v))).stops[0]
}
const frames=[],noop=()=>{},makeGradient=()=>({addColorStop:noop})
const ctx=new Proxy({canvas:{width:600,height:360},createLinearGradient:makeGradient,createRadialGradient:makeGradient,
 // Observe the plating area only. Legacy decorative art elsewhere is unrelated.
 translate(x,y){this.atPlate=x>150&&x<450&&y>=304&&y<=320},
 drawImage(img){if(this.atPlate)frames.push(img?.src)},measureText:t=>({width:String(t).length*10})},{get:(o,k)=>k in o?o[k]:noop})
const doc={getElementById:()=>({addEventListener:noop}),addEventListener:noop,createElement(){
 const canvas={},ink=Object.create(ctx);ink.canvas=canvas;ink.createImageData=ink.getImageData=undefined;canvas.getContext=()=>ink;return canvas
}}
class Image {complete=true;naturalWidth=24;naturalHeight=24;width=24;height=24}
const mark='if(payload){\n d=payload;'
const source=read('pixel-flight.js').replace(mark,()=>`c=ctx;d.from='Leo';d.to='Mia';route={n:0};return storyGame;`+mark)
const game=new Function('document','ctx','Image','requestAnimationFrame',source+'\nreturn lantern(null,{})')(doc,ctx,Image,noop)
const drawn=stop=>{
 frames.length=0
 const g=game(stop)
 assert.ok(g.preview)
 g.preview()(5.1,.05,true)
 return art.filter(p=>frames.includes(p.art)).map(p=>p.name)
}
const expected=art.map(p=>p.name)
assert.deepEqual(drawn(m),expected)
assert.deepEqual(drawn(await receive(m)),expected,'lost ingredients in the gift')
assert.deepEqual(drawn({...m,cast:{...m.cast,way:'find'}}),[],'conflicting artist instructions')
const switched={...m,plan:{...plan,chosenPlay:'simmer'},cast:{...m.cast,way:'snap'}}
assert.deepEqual(drawn(await receive(switched)),[],'a different game’s props must stay out of the pot')
const incomplete={...m,body:'Pineapple and pears in the chocolate fondue.'}
incomplete.cast={...m.cast,of:incomplete.body}
assert.deepEqual(drawn(await receive(incomplete)),[],'unconfirmed ingredients')
assert.deepEqual(drawn(await receive({...m,cast:{...m.cast,of:'Another day.'}})),[],'stale art')
const old={...m,plan:{...plan}};delete old.plan.edition
assert.deepEqual(drawn(await receive(old)),[],'sealed pre-edition gifts')
console.log('Three painted ingredients survive the gift codec. Manual swaps, unmentioned props, stale art and legacy gifts are excluded.')
