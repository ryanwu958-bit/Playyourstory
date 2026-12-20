const mode=location.hash.slice(1),mini=mode==='scene',trial=mode.startsWith('trial='),packed=document.querySelector('meta[name=present]')?.content
const gifts=['🍪','🧋','🌷','🍓','🎾','🧸'],giftNames=['Cookie','Boba','Tulip','Strawberry','Tennis ball','Teddy']
function option(n,max){return Number.isInteger(n)&&n>=0&&n<max?n:0}
function cleanLook(v){return {world:option(v.world,3),pet:option(v.pet,4),item:option(v.item,6),joke:typeof v.joke==='string'?v.joke.slice(0,32).trim():'',sign:typeof v.sign==='string'?v.sign.slice(0,35):'Love'}}
function pet(px,py,t){
 if(gift.pet===3)return
 const pets=[
 ['.k.....k.','.kk...kk.','.kokkkok.','.kooooook','koooooook','kokoookok','koowwwoOk','kkoowoook','.kkkkkkk.','..kooowk.','k.koowwk.','kkkoowwk.','.kkk.kkk.'],
 ['..kkkkk..','.ksssssK.','kksssssKk','kbksSskbK','kbkskskbk','kkwwkwwkk','.kwwwwwk.','..krrrk..','..kssswk.','k.ksswwk.','kkksswwk.','.kkk.kkk.'],
 ['.kk...kk.','.kwk.kwk.','.kpk.kpk.','.kpk.kpk.','.kwkkkwk.','kwwwwwwwk','kwkwwwkwk','kwwwpwwwk','.kwwwwwk.','..kpppk..','..kwwwk..','.kwwwwwk.','.kkk.kkk.']]
 g.save();g.translate(Math.round(px),py+Math.round(Math.sin(t*4)));g.scale(1.6,1.6);sprite(pets[gift.pet].map(s=>s.toLowerCase()),-4,-12);g.restore()
}
function applyWorld(){
 let el=document.querySelector('main')
 if(!packed)el.style.backgroundImage='url('+['bay','paris','singapore'][gift.world]+'.png)'
 el.dataset.world=gift.world
 $('dedication').textContent='For '+(gift.to.trim()||'you')
 $('sender').textContent='From '+(gift.from.trim()||'someone special')
 $('keepsake').textContent=gifts[gift.item]+' '+(gift.joke||giftNames[gift.item])
}
let invalid=false
try{
 let raw=packed||(mode.startsWith('gift=')?mode.slice(5):'')
 if(mode==='gift='&&!packed)throw Error();if(raw){if(raw.length>24000)throw Error();use(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(raw.replace(/-/g,'+').replace(/_/g,'/')),v=>v.charCodeAt(0)))))}
 else use(sample)
}catch{invalid=true;use(sample)}
received=true
function current(){return themes[gift.ids[level]]}
function header(){$('edit').hidden=!playing;$('edit').textContent='‹ Restart';$('make').hidden=true;$('start').textContent='Open your gift'}
function exitTry(){location.reload()}
function site(){
 header();applyWorld()
 if(invalid){$('home').textContent='This gift link is incomplete. Ask the sender for the full link.';return}
 if(mini){
 document.body.className='mini'
 window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||e.data?.type!=='scene')return
 let v=e.data.gift;Object.assign(gift,cleanLook(v),{to:String(v.to||'you').slice(0,24),from:String(v.from||'').slice(0,24)});applyWorld()})
 parent.postMessage('sceneReady',location.origin)
 }
 if(trial){let n=+mode.slice(6);if(valid(n)){gift.ids[0]=n;memories[0]=themes[n][6];$('home').hidden=true;launch()}}
}

