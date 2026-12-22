// Local, dependency-free smoke test for scenes and self-contained gift exports.
const fs=require('node:fs'),assert=require('node:assert/strict')
const player=fs.readFileSync('dist/pixel-flight.js','utf8')
let saved,root={addEventListener(){},querySelectorAll(){return []},querySelector(){return true},textContent:''}
const fakeDoc={body:{appendChild(){}},addEventListener(){},getElementById:name=>name==='lf-world'?null:root,createElement:()=>({click(){},remove(){}})}
const fakeURL={createObjectURL(blob){saved=blob},revokeObjectURL(){}}
class Reader {
 async readAsDataURL(file){this.result='data:'+file.type+';base64,'+Buffer.from(await file.arrayBuffer()).toString('base64');this.onload()}
}
const get=async path=>({ok:true,async blob(){return new Blob([fs.readFileSync('dist/'+path)],{type:'image/webp'})}})
const build=new Function('document','URL','FileReader','fetch','setTimeout','requestAnimationFrame',
 player.replace('if(payload){\n d=payload;', 'return {sample,plateNames,venues,games,exportFile,charmDesign,badgeSymbol};if(payload){\n d=payload;')+'\nreturn lantern(null,{})')
const app=build(fakeDoc,fakeURL,Reader,get,()=>{},()=>{})
assert.equal(app.venues.length,206)
assert.equal(new Set(app.plateNames).size,66)
for(let id of app.venues)assert(app.plateNames[id])
for(let g of app.games)assert(app.charmDesign(app.badgeSymbol(g.id)),g.title)
for(let p of app.plateNames)assert.equal(fs.readFileSync('dist/pixel/'+p+'.webp').toString('ascii',8,12),'WEBP',p)
async function main(){
 for(let place=0;place<6;place++){
  const gift=app.sample()
  gift.place=place
  gift.to='Mia </script> & 星'
  gift.stops[0].id=[205,106,126,146,166,186][place]
  gift.stops[2].id=[102,105,32,51,103,0][place]
  const unique=new Set([26,27,65,place,...gift.stops.map(m=>app.venues[m.id])])
  saved=null
  await app.exportFile(gift)
  assert(saved,root.textContent)
  const html=await saved.text()
  assert.equal(html.match(/<\/script>/g).length,1)
  const code=html.split('<script>')[1].split('</script>')[0].replace('return {sample,plateNames,venues,games,exportFile,charmDesign,badgeSymbol};','')
  assert.equal((code.match(/data:image\/webp;base64,/g)||[]).length,unique.size)
  const files=JSON.parse(code.slice(code.lastIndexOf(',null,{')+6,-1))
  for(let id of unique)assert(files[id].startsWith('data:image/webp;base64,UklGR'))
  const seen=[]
  class LocalImage{set src(url){seen.push(url)}}
  new Function('document','requestAnimationFrame','Image',code)(fakeDoc,()=>{},LocalImage)
  assert(root.innerHTML.includes('Open my gift'))
  assert(root.innerHTML.includes('Mia &lt;/script&gt; &amp; 星'))
  assert(seen.every(src=>src.startsWith('data:image/webp;base64,')))
  assert.equal(seen.length,unique.size)
 }
 console.log('All 66 paintings, 206 badges and six offline destinations passed. Only the selected backdrops are included per gift.')
}
main().catch(e=>{console.error(e);process.exitCode=1})
