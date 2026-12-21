const $=id=>document.getElementById(id),app=$('app'),pop=$('popup')
const places=['Sakura Bay','Paris','Singapore','Snowfall Village'],art=['bay','paris','singapore','village'],pets=['Tabby','Puppy','Bunny','None'],items=['🍪','🧋','🌷','🍓','🎾','🧸'],colors=['#ffdecf','#eee2fc','#dcefe5','#ffecbe','#fde0ea']
const blank=()=>({to:'',from:'',suit:0,tone:0,stories:['','',''],ids:[0,12,13],pinned:[],note:'',titles:['','',''],world:3,pet:0,item:0,joke:'',sign:'Love'})
let momentIndex=0,matched=false
let tabMode='allGames',d=blank(),step=0,query='',filter='',limit=12,returnTo=null
try{let saved=JSON.parse(localStorage.pysDraft||localStorage.longway);if(saved&&saved.stories?.length===3)d={...d,...saved}}catch{}
function store(){try{localStorage.pysDraft=JSON.stringify(d)}catch{if($('saving'))$('saving').textContent='Browser storage unavailable. Keep this tab open until you copy your link.'}}
function safe(str){return String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function encodeGift(draft=d){
 let clean={...draft,to:draft.to.trim()||'Mia',from:draft.from.trim()||'Leo',stories:draft.stories.map((s,i)=>s.trim()||themes[draft.ids[i]][6]),note:draft.note.trim()||'Your letter will appear here.'}
 return btoa(Array.from(new TextEncoder().encode(JSON.stringify(clean)),v=>String.fromCharCode(v)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function gameUrl(){return new URL('game.html#gift='+encodeGift(),location.href).href}
function showPop(src,title){$('popname').textContent=title;$('inside').innerHTML='<iframe title="Game preview" src="'+src+'"></iframe>';pop.showModal();document.body.style.overflow='hidden'}
function closePop(){pop.close()}
pop.onclose=()=>{$('inside').replaceChildren();document.body.style.overflow=''}
function demo(){showPop('game.html#christmas','A Christmas gift for Mia')}
function tryGame(i,slot){
 let kind=slot===undefined?themes[i][2]:lineUp(d.ids,d.pinned)[slot]
 showPop('game.html#trial='+i+'~'+kind+(slot===undefined?'':'~'+[d.suit,d.tone,d.pet,d.world].join('~')),themes[i][0]+' · '+labels[kind])
}
function preview(){showPop(gameUrl(),'Recipient preview')}
function choosePlace(i){d.world=i;store();step=0;location.hash='create'}
function useGame(i,slot){momentIndex=d.stories.slice(0,slot).every(v=>v.trim())?slot:0;matched=!!d.stories[momentIndex].trim();d.ids[slot]=i;d.pinned[slot]=true;store();step=d.to.trim()&&d.from.trim()?1:0;returnTo=null;location.hash='create'}
function selectSlot(i){
 if(returnTo!==null)return useGame(i,returnTo)
 $('popname').textContent='Add '+themes[i][0]+' to your gift'
 $('inside').innerHTML='<div style="padding:14px 20px 24px;display:grid;gap:12px">'+d.stories.map((s,j)=>'<button class="soft" onclick="closePop();useGame('+i+','+j+')">Memory '+(j+1)+' · '+safe(s.slice(0,25)||'Empty')+'</button>').join('')+'</div>';pop.showModal()
}
function card(i){
 let [name,ic,kind,,,,example]=themes[i],collection=family[kind],tone=shelves[collection]
 return '<article data-shelf="'+collection+'" style="--tone:'+tone[2]+';--dark:'+tone[0]+';--light:'+tone[1]+'" class="gamebox '+(sceneInfo(kind)?'special':'')+'"><button aria-label="Preview '+safe(name)+'" class="mini" style="--tint:'+colors[i%5]+'" onclick="tryGame('+i+')">'+(sceneInfo(kind)?'<canvas width="720" height="540" data-theme="'+i+'"></canvas>':'<span>'+ic+'</span>')+'</button><div><div class=badgeName>'+collection+'</div><h3>'+safe(name)+'</h3><small>'+labels[kind]+'</small></div><p>'+(sceneInfo(kind)?sceneInfo(kind).at(-1):'“'+safe(example)+'”')+'</p><div class=line><button class=link onclick="tryGame('+i+')">▶ Play</button><button onclick="selectSlot('+i+')">Use game ＋</button></div></article>'
}
function boards(){
 document.querySelectorAll('canvas[data-theme]').forEach(c=>arcade(themes[+c.dataset.theme][2],c))
}
function landing(){app.replaceChildren($('landing').content.cloneNode(true));$('worlds').innerHTML=[3,0,1,2].map(i=>'<button class="place" onclick="choosePlace('+i+')"><img src="'+art[i]+'.png" loading="lazy" alt="'+places[i]+' at twilight"><div class=line><h3>'+places[i]+'</h3></div></button>').join('');$('picks').innerHTML=[24,12,196].map(card).join('');boards();winterScene();showcase()}
function games(){
 app.innerHTML='<div class="page wrap"><div class=gamesHead><h1>Preview <em>games</em></h1><p>Explore 228 games across five collections and 34 ways to play.</p>'+(returnTo!==null?'<a href="#create" class=link>← Return to memory '+(returnTo+1)+'</a>':'')+'</div><div class=filters><input type=search id=q placeholder="Search games or describe a memory" aria-label="Search games"><select id=kind aria-label="Filter by gameplay"><option value="">All game types</option>'+Object.entries(labels).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></div><div class=tabs><button id=allGames>All games</button>'+Object.keys(shelves).map(f=>'<button id="'+f+'">'+f+'</button>').join('')+'<button id=varied>One of each</button></div><div class=gamesTotal id=count></div><div id=tiles class=three></div><button id=more class="soft moreBtn">Load more ↓</button></div>'
 $('q').value=query;$('kind').value=filter
 function results(){let ranks=new Map(rankGames(query).map(x=>[x.i,x.points]));let ids=themes.map((_,i)=>i).filter(i=>{let a=themes[i];return (!shelves[tabMode]||family[a[2]]===tabMode)&&(!filter||filter===a[2])&&(!query||ranks.has(i)||[a[0],labels[a[2]],a[6]].join(' ').toLowerCase().includes(query.toLowerCase()))})
 if(query)ids.sort((a,b)=>(ranks.get(b)||0)-(ranks.get(a)||0));else {
 const lead=[24,12,196,0,13,16,23,1,140,30,196,125,191,217,32,50,66,156,80,208,105,36,120,182,43,134]
 const order=n=>lead.includes(n)?lead.indexOf(n):10+(n*83)%228
 ids.sort((a,b)=>order(a)-order(b))
 }
 if(!query&&!filter){
 let seen=new Set(),rest=[],first=[]
 for(let i of ids){let k=themes[i][2];(seen.has(k)?rest:first).push(i);seen.add(k)}
 ids=first.concat(rest)
 }
 if(tabMode==='varied'){let seen=new Set();ids=ids.filter(i=>{let k=themes[i][2];if(seen.has(k))return false;seen.add(k);return true})}
 for(let opt of $('kind').options)opt.hidden=!!(opt.value&&shelves[tabMode]&&family[opt.value]!==tabMode)
 for(let b of document.querySelectorAll('.tabs button')){b.setAttribute('aria-pressed',b.id===tabMode);b.onclick=()=>{tabMode=b.id;limit=tabMode==='varied'?34:12;$('q').value=query='';$('kind').value=filter='';results()}}
 $('count').textContent=ids.length?ids.length+(ids.length===1?' game':' games'):'No games found. Try another word or game type.';$('tiles').innerHTML=ids.slice(0,limit).map(card).join('');$('more').hidden=ids.length<=limit;boards()}
 $('q').oninput=$('kind').onchange=()=>{query=$('q').value.trim();filter=$('kind').value;limit=12;results()};$('more').onclick=()=>{limit+=12;results()};results()
}
function field(key,name,placeholder,max=20,lines=0,req=true){return '<label>'+name+(lines?'<textarea rows="'+lines+'"':'<input type="text"')+' data-key="'+key+'" maxlength="'+max+'" '+(req?'required':'')+' placeholder="'+safe(placeholder)+'" '+(lines?'>'+safe(d[key])+'</textarea>':'value="'+safe(d[key])+'">')+'</label>'}
function options(key,title,list,icons){
 return '<fieldset><legend>'+title+'</legend><div class=options>'+list.map((v,i)=>'<button type=button class=choice aria-label="'+v+'" aria-pressed="'+(d[key]===i)+'" onclick="setStyleChoice(this,\''+key+'\','+i+')">'+(key==='world'?'<img src="'+art[i]+'.png" alt="">':'<span>'+icons[i]+'</span>')+(key==='item'?'':v)+'</button>').join('')+'</div></fieldset>'
}
function setStyleChoice(btn,key,i){d[key]=i;store();for(let b of btn.parentElement.children)b.setAttribute('aria-pressed',b===btn);updateScene()}
function updateScene(){let f=$('live');if(f?.contentWindow)f.contentWindow.postMessage({type:'scene',gift:{tone:d.tone,suit:d.suit,world:d.world,pet:d.pet,item:d.item,joke:d.joke,to:d.to,from:d.from}},location.origin)}
function proceed(n){
 if(n===1&&step!==1){momentIndex=step===2?2:0;matched=step===2}
 step=n;editor();scrollTo(0,0)}
function browseFor(i){returnTo=i;tabMode="allGames";filter='';query='';location.hash='games'}
function memoryStep(i){
 const area=$('story'),next=$('nextMoment'),box=$('matchArea')
 suggestions(area,i)
 let timer
 function choices(){
  const picked=lineUp(d.ids,d.pinned),k=picked[i]
  const order=({Music:['melody','rally'],Workshop:['arc','rally'],Puzzles:['rally','starscape'],Memory:['starscape','melody'],Arcade:['glide','arc']})[family[k]]
  return [k,...new Set([...order,...variants].filter(t=>!picked.includes(t)))].slice(0,3)
 }
 function show(){
  clearTimeout(timer);next.disabled=false
  next.textContent=matched?(i===2?'Write your letter →':'Next memory →'):d.pinned[i]?'Confirm game →':'Lock & match ✦'
  if(!matched){box.replaceChildren();return}
  let k=lineUp(d.ids,d.pinned)[i], [name,ic]=themes[d.ids[i]]
  box.innerHTML='<div class=found><span>'+ic+'</span><div><small>'+(d.pinned[i]?'YOUR PICK':'MATCH FOUND')+' · '+family[k]+'</small><strong>'+name+'</strong>'+labels[k]+'</div><button type=button class=link id=tryMatch>▶ Play</button></div><div class=line><button type=button id=auto>'+(d.pinned[i]?'Use auto match':'Try another')+'</button><button type=button id=browse>Browse games ↗</button></div>'
  $('tryMatch').onclick=()=>tryGame(d.ids[i],i)
  $('browse').onclick=()=>browseFor(i)
  $('auto').onclick=()=>{
   d.pinned[i]=d.pinned[i]?false:choices()[1]
   search()
  }
 }
 function search(){
  clearTimeout(timer)
  if(!d.pinned[i])d.ids[i]=plan(area.value)
  store();matched=false;next.disabled=true
  area.readOnly=true;$('ideas').open=false;$('ideas').hidden=true;next.textContent='Choosing…'
  const [pick,left,right]=choices(),[subject,icon]=themes[d.ids[i]]
  const slots=[left,pick,right].map(k=>'<div><span>'+icon+'</span>'+labels[k]+'</div>').join('')
  box.innerHTML='<div class=selecting><small>'+(d.pinned[i]?'Packing your pick…':'Finding a game for '+subject+'…')+'</small><div aria-hidden=true>'+slots+'</div></div>'
  box.scrollIntoView({block:'nearest'})
  timer=setTimeout(()=>{if(!box.isConnected)return;area.readOnly=false;$('ideas').hidden=false;matched=true;show();next.scrollIntoView({block:'nearest'})},matchMedia('(prefers-reduced-motion: reduce)').matches?0:1750)
 }
 area.oninput=()=>{d.stories[i]=area.value;if(typeof d.pinned[i]==='string')d.pinned[i]=false;if(!d.pinned[i])d.ids[i]=plan(area.value);matched=false;show();store()}
 area.addEventListener('input',()=>area.setCustomValidity(''))
 $('stopTitle').oninput=e=>{d.titles[i]=e.target.value;store()}
 $('prevMoment').onclick=()=>{if(!i)return proceed(0);momentIndex--;matched=true;proceed(1)}
 $('form').onsubmit=e=>{
  e.preventDefault()
  if(!area.value.trim()){area.setCustomValidity('Write a memory first.');area.reportValidity();return}
  if(next.disabled)return
  if(!matched)return search()
  if(i===2)return proceed(2)
  momentIndex++;matched=false;proceed(1)
 }
 show()
}
function editor(){
 let steps=['Your world','Memories','Letter','Share']
 app.innerHTML='<div class="wrap page"><div class=route>'+steps.map((v,i)=>'<button '+(i===step?'class=active':'')+(i>step?' disabled':'')+' onclick="proceed('+i+')">'+(i+1)+'. '+v+'</button>').join('')+'</div><div class=studio><div class=editor><form id=form></form></div><div class="preview '+(step===1?'miniPreview':'')+'"><iframe id=live title="Live world preview" src="game.html#scene"></iframe><div class=line><strong id=caption>Live preview</strong><button class=link onclick="preview()">Play preview ↗</button></div></div></div></div>'
 $('live').onload=updateScene
 let html=''
 if(step===0)html='<h2>Make it <em>theirs.</em></h2><p>Start with a place you know or one you dream about.</p><div class=two>'+field('to','For','Their name')+field('from','From','Your name')+'</div>'+options('world','Where does the story happen?',places)+pilotChooser()+options('pet','Who tags along?',pets,['🐈','🐶','🐇','—'])+options('item','Collect a little inside joke',['Cookie','Boba','Tulip','Strawberry','Tennis ball','Teddy'],items)+field('joke','Name your collectible (optional)','Our midnight snack',32,0,false)
 const i=momentIndex
 if(step===1){
 let prompts=['What did you do together?','What still makes you laugh?','Which moment would you replay?']
 html='<div class="stamps" aria-label="Memory '+(i+1)+' of 3">'+d.stories.map((_,j)=>'<span class="'+(j===i?'here':j<i?'past':'')+'">'+(j<i?'✓':j+1)+'</span>').join('')+'</div><h2>Memory <em>'+['one','two','three'][i]+'</em></h2><section class=memo><details id=ideas></details><label>'+prompts[i]+'<textarea rows=4 required id=story maxlength=500 placeholder="'+['We shared the last cookie at the café…','We got lost on our bikes…','You invented a constellation…'][i]+'">'+safe(d.stories[i])+'</textarea></label><input aria-label="Stop title" id=stopTitle maxlength=32 placeholder="Optional name for this stop" value="'+safe(d.titles[i])+'"><div id=matchArea aria-live=polite></div></section>'
 }
 if(step===2)html='<h2>A letter for <em>'+safe(d.to)+'</em></h2><p>They’ll unlock it after the last game.</p><p>Dear '+safe(d.to)+',</p>'+field('note','Your message','The thing I never told you…',1200,8)+field('sign','Sign off','Love',35)+'<p>'+safe(d.from)+'</p>'
 if(step===3)html='<div class=ready><h2>Your gift is <em>ready.</em></h2><p>Send the complete link to '+safe(d.to)+' or keep an offline copy.</p><label>Gift link<input id=url readonly value="'+gameUrl()+'"></label><div class=buttons><button type=button id=copy class=btn>Copy link</button><a class=soft href="'+gameUrl()+'" target=_blank rel=noopener>Open gift ↗</a></div><button class=link type=button id=export>↓ Download offline game</button><div id=feedback role=status></div><p class=small>Anyone with the link or file can read the memories and letter. Share privately. Edits create a new link.</p><button class=link type=button onclick="proceed(0)">Edit this gift</button> · <button type=button onclick="clearGift()">Start over</button></div>'
 if(step<3&&step!==1)html+='<div class=buttons>'+(step?'<button class=link type=button onclick="proceed('+(step-1)+')">← Back</button>':'')+'<button class=btn>'+['Add memories','Write your letter','Make gift link'][step]+' →</button></div><p class=small id=saving>Draft auto-saves in this browser.</p>'
 if(step===1)html+='<div class=buttons><button id=prevMoment type=button class=link>← Back</button><button class=btn id=nextMoment></button></div><p class=small id=saving>Draft auto-saves in this browser.</p>'
 $('form').innerHTML=html
 if(step===0)dress()
 for(let el of document.querySelectorAll('[data-key]'))el.oninput=()=>{d[el.dataset.key]=el.value;store();updateScene()}
 if(step===1)memoryStep(i)
 else $('form').onsubmit=e=>{e.preventDefault();for(let el of document.querySelectorAll('#form [required]'))if(!el.value.trim()){el.value='';el.reportValidity();return}if(step<3)proceed(step+1)}
 if(step<3)store()
 if(step===3){
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(gameUrl());$('feedback').textContent='Link copied.'}catch{$('url').select();$('feedback').textContent='Copy the selected link using your browser.'}}
 $('export').onclick=async()=>{let msg=$('feedback');msg.textContent='Preparing game…';try{let [res,im,scenes,sky]=await Promise.all([fetch('game.html'),fetch(art[d.world]+'.png'),fetch('scenes.webp'),fetch('horizon.webp')]);if(!im.ok||!res.ok||!scenes.ok||!sky.ok)throw Error();let html=await res.text(),blob=await im.blob(),reader=new FileReader();let url=await new Promise((ok,err)=>{reader.onload=()=>ok(reader.result);reader.onerror=err;reader.readAsDataURL(blob)});let sc=await new Promise((ok,err)=>{reader.onload=()=>ok(reader.result);reader.onerror=err;scenes.blob().then(blob=>reader.readAsDataURL(blob),err)})
 let bg=await new Promise((ok,err)=>{reader.onload=()=>ok(reader.result);reader.onerror=err;sky.blob().then(blob=>reader.readAsDataURL(blob),err)})
 html=html.replace('horizon.src="horizon.webp"','horizon.src="'+bg+'"').replace('atlas.src="scenes.webp"','atlas.src="'+sc+'"').replace('<meta charset=utf-8>','<meta charset=utf-8><meta name=present content="'+encodeGift()+'">').replace('url(bay.png)','url('+url+')');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='PlayYourStory.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);msg.textContent='Open the downloaded HTML in your browser.'}catch{msg.textContent='Could not download. Try the link or check your connection.'}}
 }
}
function clearGift(){if(confirm('Clear this browser’s saved draft? Existing links will keep working.')){d=blank();try{localStorage.removeItem('longway');localStorage.removeItem('pysDraft')}catch{}proceed(0)}}
function route(){
 stopWinter();let path=location.hash.slice(1);$('menu').classList.remove('open');$('toggle').setAttribute('aria-expanded',false);scrollTo(0,0)
 if(path!=='games')returnTo=null
 if(path==='create'){editor()}else if(path==='games')games();else if(path==='privacy')app.innerHTML='<section class="faq wrap"><h1>Your stories</h1><p>Drafts are saved on this browser. Clear the draft below if you share this device. The game matches your text locally.</p><p>Gift links carry the names, game choices and full letter after the #. They can be read by anyone with the link, including anyone who can access your messages or browser history. Avoid sensitive details. We cannot revoke a shared copy.</p><a class=link href="#create" onclick="if(confirm(\'Clear your local draft?\')){d=blank();step=0;localStorage.removeItem(\'pysDraft\');localStorage.removeItem(\'longway\')}else return false">Clear saved draft</a></section>'
 else{landing();if(['how','faq','worldsSection'].includes(path))$(path).scrollIntoView()}
}
$('toggle').onclick=()=>$('toggle').setAttribute('aria-expanded',$('menu').classList.toggle('open'))
document.addEventListener('click',event=>{
 const a=event.target.closest('a[href^="#"]')
 if(a&&a.hash===location.hash){event.preventDefault();route()}
})
onhashchange=route;route()
