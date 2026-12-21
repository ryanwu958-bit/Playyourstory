// Sample stories double as editable starting points. They never replace an existing draft.
const albums=[
 ['Birthday','One last game',2,1,[24,26,12],['You let me take one more shot after the court lights went out. It went in. You still owe me a rematch.','We had a birthday cake and no candles, so everyone held up their phone flashlights.','You sang the wrong name on purpose. It took me three tries to blow out the candles because I was laughing.'],'I hope we’re still playing first to eleven on your eightieth birthday. I’ll bring the cake this time.'],
 ['Best friends','The scenic route',0,2,[30,196,20],['We got lost on our bikes and decided to call it a tour.','You asked for the tallest gelato they could make. We used the whole stack of napkins.','The cat followed us down three streets. You named her Map because at least one of us knew the way.'],'Nobody else could turn a wrong turn into my favorite day of the summer.'],
 ['Anniversary','Our table for two',1,0,[1,10,207],['Our coffee went cold. You kept drawing little faces in the foam.','I pressed the flowers from our first date in a book. They’re still on page 42.','You played four notes on the piano and I knew exactly what song it was.'],'I’m saving us a table by the window. Let’s stay until they put the chairs up again.'],
 ['Long distance','Same night sky',3,2,[16,8,13],['The train pulled away. You ran alongside my window until you ran out of platform.','I called you just so you could hear the rain hitting our old roof.','We pointed at the same stars from different cities and argued about which one was brightest.'],'One more sleep and I get to see your face without a screen around it.'],
 ['Christmas','Midnight in the village',3,0,[0,9,12],['We forgot the sugar in the cookies. You called them crackers and found some cheese.','You made tiny snowmen all the way down the porch rail.','We played the same song until the tree was finally standing straight.'],'I’d make those terrible cookies every December if I could hear you laugh like that again.']
]
function showcase(){
 let selected=0
 function open(n){
  selected=n
  const [category,title,world,pet,ids,stories,note]=albums[n]
  for(let [j,el] of [...$('occasions').children].entries())el.setAttribute('aria-pressed',j===n)
  $('sampler').innerHTML='<div class="miniWorld"><img alt="'+places[world]+'" src="'+art[world]+'.png"><canvas width=310 height=95 aria-hidden=true></canvas><span>'+places[world]+'</span></div><div class=sampleCopy><small>FOR MIA &nbsp; · &nbsp; FROM LEO</small><h3>'+title+'</h3><p>“'+stories[0]+'”</p><div class=sampleRoute>'+ids.map(i=>'<button title="Play '+labels[themes[i][2]]+'" onclick="tryGame('+i+')">'+themes[i][1]+' '+themes[i][0]+'</button>').join('')+'</div><div class=buttons><button class=btn id=playSample>▶ Play gift</button><button class=link id=startSample>Use this story →</button></div></div>'
  const c=$('sampler').querySelector('canvas').getContext('2d')
  aviator(c,145,92,3,2,false,1,1,{suit:n%4,tone:n})
  c.font='38px serif';c.fillText(['🐈','🐕','🐇'][pet],176,87)
  const draft={...blank(),to:'Mia',from:'Leo',world,pet,ids,stories,note,suit:n%4,tone:n,pinned:[true,true,true]}
  $('playSample').onclick=()=>showPop('game.html#gift='+encodeGift(draft),title)
  $('startSample').onclick=()=>{
   if((d.stories.some(v=>v.trim())||d.note.trim())&&!confirm('Replace your three memories and letter with this editable example? Your names will stay.'))return
   d={...draft,ids:ids.slice(),stories:stories.slice(),pinned:[],from:d.from,to:d.to};step=0;momentIndex=0;matched=false;store();location.hash='create'
  }
 }
 $('occasions').innerHTML=albums.map(a=>'<button>'+a[0]+'</button>').join('')
 ;[...$('occasions').children].forEach((el,i)=>el.onclick=()=>open(i))
 open(selected)
}
function suggestions(area,i){
 const el=$('ideas'),mix=[0,24,12,10,1,16,20,13,196,26,8,23,30,3,207,11,21,2]
 let page=0
 const list=[...new Set([...mix.slice(i*6),...mix,...themes.map((v,n)=>n)])]
 el.innerHTML='<summary>Need ideas? <b>Browse '+themes.length+' examples</b></summary><input type=search aria-label="Search examples" placeholder="Try basketball, cat, or music…"><div id=ideasList></div><button class=link type=button id=shuffle>More examples ↻</button>'
 const q=el.querySelector('input')
 q.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}
 function draw(){
  let s=q.value.toLowerCase().trim(),ranks=rankGames(s).map(v=>v.i)
  let all=s?[...new Set([...ranks,...list.filter(n=>[themes[n][0],themes[n][6],labels[themes[n][2]]].join(' ').toLowerCase().includes(s))])]:list
  if(page>=all.length)page=0
  $('shuffle').hidden=all.length<=4
  $('ideasList').innerHTML=all.length?all.slice(page,page+4).map(j=>'<button type=button data-idea="'+j+'"><span>'+themes[j][1]+'</span>'+safe(themes[j][6])+'</button>').join(''):'<p>Try a shorter search or write your own moment.</p>'
 }
 $('ideasList').onclick=e=>{
  const btn=e.target.closest('button');if(!btn)return
  let j=+btn.dataset.idea
  if(area.value.trim()&&!confirm('Replace this memory with the example?'))return
  d.pinned[i]=false;area.value=themes[j][6];area.oninput();area.setCustomValidity('');el.open=false;area.focus();area.select()
 }
 $('shuffle').onclick=()=>{page+=4;draw()}
 q.oninput=()=>{page=0;draw()};draw()
}
function pilotChooser(){
 const tones=['Light','Warm','Medium','Brown','Deep'],fits=['Cherry','Lilac','Ocean','Honey']
 function row(key,names,swatches){
  return '<div class=swatches>'+names.map((name,i)=>'<button type=button aria-label="'+name+' '+(key==='suit'?'outfit':'skin tone')+'" title="'+name+'" aria-pressed="'+(d[key]===i)+'" style="--sample:'+swatches[i]+'" data-choice="'+key+'" data-n="'+i+'"></button>').join('')+'</div>'
 }
 return '<fieldset id=dresser><legend>Dress your pilot</legend><div class=closet><canvas width=112 height=128 aria-label="Your pilot"></canvas><div>Flight suit'+row('suit',fits,uniforms.map(v=>v.r))+'Skin tone'+row('tone',tones,skin.map(v=>v.s))+'</div></div></fieldset>'
}
function dress(){
 const canvas=$('dresser').querySelector('canvas'),c=canvas.getContext('2d')
 function draw(){c.clearRect(0,0,112,128);aviator(c,59,119,4.35,2,false,1,1,d)}
 draw()
 for(let b of $('dresser').querySelectorAll('button'))b.onclick=()=>{setStyleChoice(b,b.dataset.choice,+b.dataset.n);draw()}
}
