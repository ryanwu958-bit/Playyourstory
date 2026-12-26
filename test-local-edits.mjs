// Offline. Run after node build-stories.mjs. Exercise the actual bundled
// editor and validated game preview with synthetic pointer events.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=f=>readFileSync('.wrangler/story/dist/'+f,'utf8')
const editor=read('pixel-store.js'),player=read('pixel-flight.js'),noop=()=>{}
const begin=editor.indexOf('function playAs('),end=editor.indexOf('const quietPlan=',begin)
const showAt=player.indexOf('  show:plan=>{'),showEnd=player.indexOf('\n  }})',showAt)
const marker='if(payload){\n d=payload;'
assert(begin>=0&&end>begin&&showAt>0&&showEnd>showAt&&player.includes(marker))
const expose=`{
 d.to="Mia";d.from="Leo";route={n:0}
 let pick,ranking,untouched,offer
 const m={},canDesign=()=>true,draw=()=>{}
 return {m,game:plan=>storyGame({...m,id:plan.id,plan}),accepted:()=>pick?.plan,sceneArt,
 `+player.slice(showAt,showEnd+4)+'}}\n'
const buildPlayer=new Function('document','requestAnimationFrame','Image',player.replace(marker,()=>expose+marker)+'\nreturn lantern(null,{})')
const buildEditor=new Function('document','fetch','localStorage',editor.slice(begin,end)+'\nreturn createDesigner()')
function node(tag='div'){
 const fields=new Map(),attr=new Map()
 return {tag,children:[],style:{},dataset:{},textContent:'',value:'',isConnected:true,hidden:false,focus:noop,scrollIntoView:noop,addEventListener:noop,
  append(item){this.children.push(item)},insertBefore(item,ref){this.children.splice(this.children.indexOf(ref),0,item)},
  remove(){this.isConnected=false},after(el){this.panel=el},replaceChildren(){this.children=[]},
  *items(){yield this;for(const child of this.children)yield*child.items()},
  get childElementCount(){return this.children.length},
  get firstElementChild(){return this.children[0]},get lastElementChild(){return this.children.at(-1)},
  querySelector(q){if(!fields.has(q))fields.set(q,node());return fields.get(q)},
  setAttribute(k,v){attr.set(k,v)},getAttribute:k=>attr.get(k),removeAttribute:k=>attr.delete(k),
  getContext:()=>({fillRect:noop,clearRect:noop}),setPointerCapture:noop}
}
const base={edition:2,id:17,mode:'catch',play:null,count:3,color:'red',actor:'none',scene:'park',
 title:'That day',place:'Home',name:'Cup',item:'cup',intro:'Remember this?',ending:'We laughed.',
 illustration:{light:'natural',sky:'clear',details:[],icon:null,pose:'auto'},
 challenge:{pace:'steady',rounds:3,twist:'drift',setup:'Ready?',payoff:'Done.'}}
async function open(plan,words='I drew the lantern.',{reply,painted=false}={}){
 const requests=[],log=[],images=[]
 const doc={createElement:node,getElementById:()=>node(),addEventListener:noop,dispatchEvent:e=>log.push(e.detail)}
 const app=buildPlayer(doc,noop,class {})
 app.m.body=words
 if(painted)app.m.cast={of:words,way:plan.play||plan.mode,object:plan.name,parts:[{name:plan.name,role:'main',art:'data:image/png;base64,iVBORtest'}]}
 const anchor=node(),input=node()
 input.value=words
 const send=(url,init)=>{
  const body=JSON.parse(init.body);requests.push(body.action)
  assert.equal(body.action,'draw')
  return reply()
 }
 const studio=buildEditor(doc,send,{getItem:()=>null})
 studio.mount({input,anchor,show:app.show,existing:structuredClone(plan),current:()=>true,artScope:app.sceneArt,peek:p=>images.push(structuredClone(p)),
  cast:painted?{get:()=>app.m.cast,set:()=>assert.fail('edit overwrote artwork')}:null})
 await new Promise(done=>setImmediate(done))
 const draft=anchor.panel.querySelector('.scene-draft')
 const get=(tag,text)=>[...draft.items()].find(el=>el.tag===tag&&el.textContent===text)
 const label=key=>get('label',key)?.children[0]
 const change=(key,value)=>{
  const el=label(key);assert(el,key)
  assert(el.children.some(q=>q.value===value),key+' '+value)
  el.value=value;el.onchange()
 }
 const current=()=>images.at(-1)
 assert.deepEqual(current(),plan)
 return {app,draft,get,label,change,current,game:()=>app.game(current()),requests,log,
  save(){get('button','Use this game').onclick();return app.accepted()}}
}
const rows=['............','....1111....','...133331...','..13333331..','..13322331..','..13333331..','..13333331..','...133331...','....1111....','.....11.....','....1111....','............']
const lantern={...base,item:'memento',name:'Lantern',illustration:{...base.illustration,icon:{source:'lantern',rows}}}
async function pad(width,options,plan=lantern){
 const form=await open(plan,undefined,options)
 form.get('button',plan===lantern?'Touch it up':'Draw it yourself').onclick()
 const grid=[...form.draft.items()].find(el=>el.tag==='canvas'&&el.width===288)
 const bounds={left:19,top:25,width,height:width}
 grid.getBoundingClientRect=()=>bounds
 const point=([i,j])=>({clientX:bounds.left+(i+.5)*width/12,clientY:bounds.top+(j+.5)*width/12})
 const finger=(type,x,y,id=1,samples=[])=>grid['onpointer'+type]({button:0,pointerType:'touch',pointerId:id,preventDefault:noop,
  ...point([x,y]),getCoalescedEvents:()=>samples.map(point)})
 return {...form,finger,rows:()=>form.current().illustration.icon.rows}
}
for(const width of [144,209,288]){
 const p=await pad(width)
 p.finger('down',0,0)
 p.finger('move',11,11,1,[[5,0],[11,0]])
 p.finger('up',11,11)
 assert.equal(p.rows()[0],'1'.repeat(12))
 assert(p.rows().every(row=>row.endsWith('1')),'follow the complete path, not a diagonal shortcut')
 assert.equal(p.rows()[4][4],rows[4][4])
 p.get('button','Undo').onclick()
 assert.deepEqual(p.rows(),rows)
 p.finger('down',0,0)
 p.finger('move',5,0)
 p.finger('cancel',5,0)
 p.finger('down',5,0);[...p.draft.items()].find(el=>el.width===288).onlostpointercapture({pointerId:1})
 assert.deepEqual(p.rows(),rows,'a canceled stroke restores its starting cells')
 p.finger('down',0,0)
 p.finger('down',0,11,2)
 p.finger('up',11,11,2)
 p.finger('up',11,0)
 assert.equal(p.rows()[0],'1'.repeat(12))
 assert.equal(p.rows()[11],rows[11])
 assert.deepEqual(p.save().illustration.icon.rows,p.rows())
 assert.deepEqual(p.requests,[])
}
{
 let finish
 const wait=new Promise(resolve=>finish=resolve)
 const p=await pad(200,{reply:async()=>({ok:true,json:()=>wait})})
 const drawing=p.get('button','Redraw').onclick()
 await Promise.resolve()
 p.finger('down',0,11);p.finger('up',11,11)
 finish({icon:{rows:rows.slice().reverse()}})
 await drawing
 assert.equal(p.rows()[11],'1'.repeat(12),'a delayed redraw cannot replace a hand edit')
 assert.deepEqual(p.requests,['draw'])
}
{
 const p=await pad(204,undefined,base)
 for(let j=0;j<3;j++){
  const button=[...p.draft.items()].find(el=>el.getAttribute('aria-label')==='Colour '+(j+1))
  button.onclick();p.finger('down',1,j+1);p.finger('up',10,j+1)
 }
 assert.equal(p.current().item,'memento')
 p.change('Weather','rain')
 p.get('button','Use the original').onclick()
 assert.equal(p.current().item,base.item)
 assert.equal(p.current().illustration.sky,'rain')
 assert.deepEqual(p.requests,[])
}
console.log('Drawing passed for fast strokes, coalesced touch, second fingers, cancellation, undo, save and delayed redraw.')
