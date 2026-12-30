import * as continuity from './memory-continuity.mjs'

// Install once after the player, editor, wardrobe and letter hooks. The
// standalone HTML copy gets the identical local pass and no new requests.
export function installMemoryContinuity(replace){
 const source=Object.values(continuity).map(fn=>fn.toString()).join('\n')
 replace('let route=null;',source+'\nlet route=null;')
 replace('return validStory(m.plan,m.id)?dressMemory(directGame(g,m),m):g',
  'return validStory(m.plan,m.id)?memoryStoryStamp(dressMemory(directGame(g,m),m),m):g')
 replace('+reviewLetter+keeps+share',"+reviewLetter+(missing<0&&pendingNotes<0?memoryGiftReview(d):'')+keeps+share")
 replace('route={back,solo:false,n:0,passes:[],q:null}', 'route={back,solo:false,n:0,passes:[],q:null,book:directMemoryGift(d)}')
 replace('route={n:0,solo:false,passes:[],back:null}', 'route={n:0,solo:false,passes:[],back:null,book:directMemoryGift(d)}')

 replace('const g=current(),checkpoint=route.n;', 'const g=current(),checkpoint=route.n;let playedArt=null;')
 replace('route.mark=r;route.marks=Object.assign([],route.marks);route.marks[checkpoint]=r','playedArt=memoryReport(route,checkpoint,r)')
 replace('if(over&&freeze>.71)winScene(false)','if(over&&freeze>.71)winScene(false,playedArt)')
 replace('function winScene(skip){','function winScene(skip,playedArt=null){')
 replace('route.passes[n-1]=skip;', 'route.passes[n-1]=skip;if(!skip)keepMemoryResult(route,g,playedArt);')

 // Existing avatars keep their six numeric swatches. The gift scarf has
 // a named dye and a second end folded down in front of the jacket.
 replace('scarves=[null,teal,cherry,amber,violet,blue]',`scarves=[null,teal,cherry,amber,violet,blue]
 Object.assign(scarves,{green:leaf,pink:blush,red:cherry,white:cream,black:coal,brown:leather,
  orange:coral,grey:denim,purple:violet,blue,yellow:amber})`)
 replace('pebble(bx+1,by-8,9,3.2,3);ink(f,',`if(typeof st.scarf==='string'){
   box(bx-4,by-7,6,16)
   ink(f,(x,y)=>y===by+6?cream[4]:x===bx-4?4:x===bx+1?2:3)
   for(let i=0;i<3;i++)dab(bx-4+i*2,by+9,f[4])
  }
  pebble(bx+1,by-8,9,3.2,3);ink(f,`)
 replace('at(X,Y+bob,1,()=>balloon(0,51,.51,true,n),lean)',`memoryPassage(n,()=>{
   memoryFlightTag(n,X,Y+bob,clock)
   at(X,Y+bob,1,()=>balloon(0,51,.51,true,n),lean)
  })`)
 replace('function landing(elapsed,letter=false,carry=0,album=null){',`function landing(elapsed,letter=false,carry=0,album=null){
 if(letter&&!album)return paintLanding(elapsed,letter,carry,album)
 return memoryPassage(3,()=>paintLanding(elapsed,letter,carry,album))
}
function paintLanding(elapsed,letter,carry,album){`)

 replace("esc(d.from)+'</h3>')+'</article>'\n const pins=giftPin()", "esc(d.from)+'</h3>')+memoryLetterMarks()+'</article>'\n const pins=giftPin()")
 replace('// First reading only: the letter arrives alone, and the rest follows.', 'paintMemoryLetters()\n // First reading only: the letter arrives alone, and the rest follows.')
 replace('async function keepsakePrint(){','async function keepsakePrint(preview=false){')
 replace('const page=await keepsakePrint()','const page=await keepsakePrint(preview)')
 replace('const wide=sw-84', 'const wide=sw-84-(preview?0:printMemoryDrawing(k,i,W-M-8,cy,row-6))')
}
