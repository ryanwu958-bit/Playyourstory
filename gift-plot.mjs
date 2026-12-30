// The occasion is optional. No personal writing, URLs or pictures go into the
// story catalogue. New plots get permanent IDs because purchased gifts use them.
const catalogue={
  "birthday": {
    "label": "Birthday",
    "title": "Three Runaway Flames",
    "hook": "Three candle flames have flown off the cake. Bring them back in time for a wish.",
    "lines": [
      "{to}, don’t blow!",
      "Hold this birthday letter for me.",
      "Did I miss the candles?",
      "They’re right here. It’s the flames I’ve lost.",
      "Look up. See those three little lights?",
      "Each one’s hiding in a memory of ours.",
      "I can get them. How tall’s your ladder?",
      "Depends how much air I put in it.",
      "That’s a hot air balloon.",
      "You asked how tall."
    ],
    "goal": "Bring back one candle flame from each memory.",
    "stops": [
      "One flame settles on a wick. It leans away from you.",
      "The second keeps trying to light the third candle.",
      "There. Three steady flames. Now you can take a breath."
    ],
    "ending": "Make a wish. I’ll close my eyes too.",
    "prompts": [
      "What did you do together that you’d love to repeat?",
      "What went a little wrong and made you both laugh?",
      "When did you catch them doing something worth celebrating?"
    ],
    "letter": "If I could give you one day all over again, I’d pick…",
    "action": "Make a wish",
    "done": "The last wisp of smoke curls into a heart."
  },
  "anniversary": {
    "label": "Anniversary",
    "title": "One More Picture",
    "hook": "Recover three missing pictures from a photo strip. The last frame is still yours to take.",
    "lines": [
      "{to}, come a little closer.",
      "I tucked a photo strip inside your anniversary letter.",
      "Why’s the whole strip blank?",
      "The first three pictures slipped out.",
      "See those lights? One picture in each of our memories.",
      "The fourth frame I left blank on purpose.",
      "For tonight? Give me a second to fix my hair.",
      "You might want to wait until you land.",
      "You’re sending me up in a balloon?",
      "I’ll have the camera ready when you get back."
    ],
    "goal": "Find the three missing pictures in your memories.",
    "stops": [
      "The first frame fills in, starting at the corners.",
      "Two pictures. The strip curls up like a little smile.",
      "Three pictures back in place. One frame still to fill."
    ],
    "ending": "A little closer. There. That’s the one I wanted.",
    "prompts": [
      "What tiny detail do you remember from the beginning?",
      "What ordinary thing became a ritual for you two?",
      "Which recent moment do you wish you’d taken a picture of?"
    ],
    "letter": "Of all the things we’ve done together, I keep coming back to…",
    "action": "Take one more picture",
    "done": "There you are, together in the last frame."
  },
  "friends": {
    "label": "Friendship",
    "title": "The Map With No X",
    "hook": "Piece together a treasure map and find out why the trail leads right back to the dock.",
    "lines": [
      "{to}, can you keep a secret?",
      "I buried your letter.",
      "You’re holding it.",
      "Right. So I dug it up again.",
      "But the treasure map is still out there in three pieces.",
      "I hid a piece in each of our memories.",
      "Hang on. What do I get if I find them all?",
      "For a start, you get to drive.",
      "You can’t drive a balloon.",
      "Good point. You’re in charge of up and down."
    ],
    "goal": "Find one piece of the treasure map in each memory.",
    "stops": [
      "A dotted line starts at the edge of the paper.",
      "The next piece bends the trail back toward the water.",
      "The last piece fits. The X is right here on the dock."
    ],
    "ending": "There you are. The X was for where to meet you.",
    "prompts": [
      "When did you first get into trouble together?",
      "What’s the story behind a joke nobody else gets?",
      "When did your friend show up just when you needed them?"
    ],
    "letter": "I knew we were going to be friends when…",
    "action": "Open the treasure chest",
    "done": "It’s the letter. The X was where you’d meet."
  },
  "distance": {
    "label": "Long distance",
    "title": "A Bridge of Stars",
    "hook": "Build a bridge out of three stars so you’ll have a place to meet on nights apart.",
    "lines": [
      "{to}, before you go…",
      "I wrote down a place we can meet.",
      "On which side of the water?",
      "Right in the middle.",
      "I’ve started a bridge. It needs three more stars.",
      "There’s one in each of our memories.",
      "I’ll get them. You stay here so I can find my way back.",
      "I’ll leave this light on.",
      "Will I see it from that balloon?",
      "I’ll blink it twice. You’ll know it’s me."
    ],
    "goal": "Collect a star in each memory to finish the bridge.",
    "stops": [
      "One star hangs above the water, just past the dock.",
      "A second glows on the far shore. There’s still a gap.",
      "The third star slips between them. Both shores light up."
    ],
    "ending": "See those two blinks? I’m on my way to the middle.",
    "prompts": [
      "What did you do with your last hour together?",
      "What little thing made them feel close from far away?",
      "When did it finally feel like you were together again?"
    ],
    "letter": "The next time we’re in the same room, I want to…",
    "action": "Send two blinks",
    "done": "Two little lights answer from across the water."
  },
  "christmas": {
    "label": "Christmas",
    "title": "The Silent Sleigh",
    "hook": "Track down three missing sleigh bells and bring the sound of Christmas back to the dock.",
    "lines": [
      "{to}, listen.",
      "I’m sending your Christmas letter by sleigh.",
      "I don’t hear anything.",
      "Exactly. All three bells fell off.",
      "The sleigh took a few detours through our memories.",
      "It lost a bell at every stop.",
      "I’ll follow the tracks. Where do they start?",
      "About six feet above your head.",
      "Oh. Is the balloon for me?",
      "Yes. And if you hear a jingle, look down."
    ],
    "goal": "Find a missing sleigh bell in each of three memories.",
    "stops": [
      "One golden bell. It rings every time the basket sways.",
      "The second bell rings a little lower than the first.",
      "All three bells are back. The sleigh is easy to find now."
    ],
    "ending": "Hear that? Your Christmas letter’s here.",
    "prompts": [
      "What did you make, bake or decorate together?",
      "Which holiday mishap still makes you laugh?",
      "What’s one tradition you hope you’ll keep?"
    ],
    "letter": "If I could wrap up one moment for you, it would be…",
    "action": "Ring the bells",
    "done": "Three bells swing together. Special delivery!"
  },
  "valentine": {
    "label": "Valentine’s Day",
    "title": "Three Paper Hearts",
    "hook": "Chase the paper hearts the wind peeled off a valentine and put the envelope back together.",
    "lines": [
      "{to}, quick. Put your hand here.",
      "On the flap of this envelope.",
      "Are you trying to sneak me a valentine?",
      "I was. Then the wind took all three paper hearts.",
      "They were holding the flap shut.",
      "Look, they’ve landed in three of our memories.",
      "You hold the letter. I’ll go after them.",
      "I think the wind owes us a ride.",
      "In that balloon? What if it takes me too?",
      "I’ve got the other end of the string."
    ],
    "goal": "Catch one paper heart in each memory to seal the letter.",
    "stops": [
      "One red heart sticks to the left corner of the flap.",
      "A pink one holds the other corner. The middle flutters.",
      "The little crooked heart fits right over the point."
    ],
    "ending": "I went to all that trouble to seal it. Go on, open it.",
    "prompts": [
      "When did you first hope they’d stay a little longer?",
      "What did they do that gave you butterflies?",
      "What’s a small way they make you feel loved?"
    ],
    "letter": "I don’t think you noticed, but I fell a little harder when…",
    "action": "Break the seal",
    "done": "The paper hearts flutter out of the way."
  },
  "graduation": {
    "label": "Graduation",
    "title": "Cleared for Takeoff",
    "hook": "Collect three stamps on a boarding pass with a blank destination.",
    "lines": [
      "{to}, boarding pass, please.",
      "It’s tucked inside your graduation letter.",
      "You left the destination blank.",
      "That part’s yours to fill in.",
      "See the three circles along the bottom?",
      "Each of our memories holds a stamp.",
      "What if I haven’t picked a destination by then?",
      "Then we’ll start with a sightseeing trip.",
      "In a balloon? How long’s the trip?",
      "As long as you like. I saved you the window seat."
    ],
    "goal": "Earn one stamp for your boarding pass in each memory.",
    "stops": [
      "A red paper plane stamps the first circle on your pass.",
      "Two stamps. The paper plane starts to lift off.",
      "Three stamps. Your pass is good for any destination."
    ],
    "ending": "We can leave that line blank a little longer. I’m proud of you.",
    "prompts": [
      "What do you remember about their first day?",
      "What did you see them keep trying when it got hard?",
      "When did you realize how far they’d come?"
    ],
    "letter": "There’s a moment you might have forgotten that made me so proud…",
    "action": "Launch the plane",
    "done": "The plane lifts off. The next stop is yours to choose."
  },
  "thanks": {
    "label": "Thank you",
    "title": "A Pocketful of Seeds",
    "hook": "Grow a thank-you bouquet from three seeds tucked into memories of kindness.",
    "lines": [
      "{to}, could you hold something?",
      "It’s a thank-you letter. There should be flowers too.",
      "A letter’s plenty.",
      "I thought you’d say that.",
      "So I planted a seed in each of three memories instead.",
      "You can see them from here, just starting to glow.",
      "Can I go see what’s growing?",
      "Here. You’ll get a better view from up there.",
      "A whole balloon? How big are these flowers?",
      "You’ll see. I had a lot to thank you for."
    ],
    "goal": "Bring back a seed from each memory to grow a bouquet.",
    "stops": [
      "The first seed opens into a pink flower.",
      "A yellow flower leans in close to the pink one.",
      "The last seed sprouts and the whole bouquet opens."
    ],
    "ending": "I know you said a letter was plenty. These are yours too.",
    "prompts": [
      "What did they notice before you had to ask?",
      "What did they actually do or say that helped?",
      "What could you do afterward that had felt impossible before?"
    ],
    "letter": "You may have thought it was a small thing when you…",
    "action": "Send the flowers",
    "done": "A little flurry of petals, just for you."
  },
  "family": {
    "label": "Family",
    "title": "Leave a Light On",
    "hook": "Light three windows of a little house and discover who’s waiting at the kitchen table.",
    "lines": [
      "{to}, can you see the house from here?",
      "I put a drawing of it in your letter.",
      "The one with the three dark windows?",
      "That’s it. I’ve got the table set inside.",
      "Each window lights up when we remember something together.",
      "One for the hall, one upstairs, one in the kitchen.",
      "I’ll get the lights. Save me a seat?",
      "Right by the window.",
      "And the balloon?",
      "So you can see the whole house light up on your way home."
    ],
    "goal": "Light one window of the house with each memory.",
    "stops": [
      "A light comes on in the hall. You can see the coat hooks.",
      "A curtain lifts in the warm light upstairs.",
      "The kitchen lights up. There are two places at the table."
    ],
    "ending": "I saved you the window seat. Come sit with me.",
    "prompts": [
      "What smell or sound takes you back to a day together?",
      "What everyday job did you turn into a game?",
      "When did they make you feel at home?"
    ],
    "letter": "Whenever I think of home, I picture…",
    "action": "Knock on the door",
    "done": "The light is on. There’s a place for you."
  },
  "newyear": {
    "label": "New Year",
    "title": "One Minute to Midnight",
    "hook": "Hold the clock at 11:59 while three memories turn into a private fireworks show.",
    "lines": [
      "{to}, I borrowed a minute.",
      "I needed it to finish your New Year’s letter.",
      "Is that why the clock’s stuck?",
      "I’ll give it back. I just want one last look at this year.",
      "I saved three memories to send up as fireworks.",
      "One for each of those lights.",
      "I’ll get them. Can you keep it at 11:59?",
      "I’ve got my thumb on the minute hand.",
      "Then who’s flying that balloon?",
      "You are. Give me a wave when you’re ready for midnight."
    ],
    "goal": "Turn three memories into fireworks for midnight.",
    "stops": [
      "A pink burst hangs in the air. It’s still 11:59.",
      "A second spark turns gold. Even the clock is watching.",
      "Three fireworks. Give me a wave and it’s midnight."
    ],
    "ending": "Happy New Year. This is what I wanted the extra minute for.",
    "prompts": [
      "What happened this year that you never saw coming?",
      "Which ordinary day together deserves its own firework?",
      "What did you try together for the first time?"
    ],
    "letter": "One thing I want us to carry into the new year is…",
    "action": "Count down to midnight",
    "done": "Midnight. A whole new year to fill together."
  }
}
function plotPicture(ctx,id,count,time,quiet,opened=false,age=0){
  // Each scene fits a 160 × 80 grid in the editor, on the journey
  // and in a saved gift. Nothing depends on a network, font or frame rate.
  const ink='#401f3a',wine='#8b354d',rose='#e75062',pink='#ff9890',shell='#ffd1ac',
    cream='#fff0c5',white='#fffbe7',amber='#ed863b',gold='#ffc55a',cocoa='#a4563e',
    pine='#235058',sea='#238781',mint='#75d9ba',ice='#bcf4da',blue='#416391',
    sky='#73b3dc',night='#3b3458',dusk='#795579',lilac='#c799af',sand='#da9570'
  const t=quiet?0:time,done=count===3,sin=Math.sin,cos=Math.cos,R=Math.round
  const box=(x,y,w,h,k)=>{ctx.fillStyle=k;ctx.fillRect(R(x),R(y),w,h)}
  const dot=(x,y,k,s=1)=>box(x,y,s,s,k)
  // Horizontal steps keep all edges hard, including on high-density screens.
  function pill(x,y,w,h,k,r=2){
    r=Math.min(r,w>>1,h>>1)
    box(x+r,y,w-2*r,h,k)
    for(let i=0;i<r;i++){
      const v=r-i
      box(x+i,y+v,1,h-v*2,k);box(x+w-1-i,y+v,1,h-v*2,k)
    }
  }
  function panel(x,y,w,h,k,r=3){
    pill(x,y,w,h,ink,r);pill(x+2,y+2,w-4,h-4,k,Math.max(1,r-1))
  }
  function line(x,y,X,Y,k,s=1){
    const n=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))))
    for(let i=0;i<=n;i++)dot(x+(X-x)*i/n,y+(Y-y)*i/n,k,s)
  }
  function glint(x,y,k=gold,phase=0){
    const a=2+(sin(t*3+phase)>0?1:0)
    box(x-a,y,a*2+1,1,k);box(x,y-a,1,a*2+1,k);dot(x,y,white)
  }
  function heart(x,y,k=rose,bright=pink,s=1){
    const put=(dx,dy,w,color)=>box(x+dx*s,y+dy*s,w*s,s,color)
    for(const [row,w] of [3,4,4,4,3,2,1,0].entries()){
      put(-w-1,row,2*w+3,ink)
      if(row<7)put(-w,row,2*w+1,k)
    }
    put(-3,-1,3,ink);put(1,-1,3,ink);put(0,0,1,ink)
    put(-3,1,2,bright)
  }
  function gem(x,y,lit){
    const color=lit?gold:lilac
    const rows=[1,1,2,2,6,5,4,3,3,4,4]
    for(let i=0;i<11;i++){
      const w=rows[i]
      box(x-w-1,y-6+i,w*2+3,3,ink)
    }
    for(let i=0;i<11;i++){
      const w=rows[i]
      box(x-w,y-5+i,w*2+1,1,i>7&&lit?amber:color)
    }
    box(x-1,y-4,2,5,lit?cream:dusk);box(x-4,y-1,6,2,lit?cream:dusk)
    line(x,y+3,x-3,y+6,ink);line(x,y+3,x+3,y+6,ink)
    line(x-2,y+6,x+2,y+6,ink);dot(x,y+4,ink,2)
    dot(x-1,y-1,lit?white:night,2)
  }
  function bow(x,y){
    for(const s of [-1,1]){
      line(x,y,x+5*s,y+6,wine,3)
      panel(x+(s<0?-10:1),y-5,10,9,rose,2)
      box(x+(s<0?-7:4),y-3,4,1,pink)
    }
    pill(x-3,y-3,7,7,wine,1);dot(x-2,y-2,pink,4)
  }
  function sparkle(){
    for(const [x,y,f] of [[13,46,0],[26,16,2],[133,12,4],[146,43,6]]){
      glint(x,y+R(2*sin(t*2+f)),f%4?rose:gold,f)
      if(done)dot(x+5,y-6,amber,2)
    }
  }
  const wave=i=>R((done?2:1)*sin(2.3*t+i))
  ctx.save()
  if(id==='birthday'){
    sparkle()
    pill(34,70,92,5,sand)
    panel(27,61,106,11,sea,4);box(32,63,96,3,ice);box(47,67,66,2,mint)
    for(let i=0;i<3;i++){
      const x=57+23*i,y=i===1?16:20,k=[rose,sea,dusk][i]
      box(x-1,y-4,2,5,ink);panel(x-4,y,9,19,k,2)
      for(let j=0;j<3;j++)line(x-2,y+4+5*j,x+2,y+2+5*j,cream,2)
      if(i<count){
        const u=wave(i*2)
        pill(x-5,y-12,11,10,wine,4);pill(x-4,y-12,9,9,amber,3)
        line(x+u,y-15,x-1,y-10,wine,3);line(x+u+1,y-14,x,y-9,gold,2)
        pill(x-2,y-9,5,6,cream,2);dot(x,y-6,white,2)
      }
    }
    panel(37,32,86,33,cocoa,5)
    box(40,40,80,19,sand);box(40,51,80,6,wine);box(40,52,80,3,rose)
    for(let i=0;i<7;i++){
      const x=42+i*11
      pill(x,38,10,i%2?10:13,cocoa,3);pill(x,37,10,i%2?9:12,cream,3)
      if(i%2===0)dot(x+3,43,pink,3)
    }
    panel(35,30,90,14,cream,5);box(40,34,80,6,cream);box(43,32,74,2,white)
    for(let i=0;i<4;i++){
      const x=44+i*24
      pill(x-5,25,11,10,wine,3);pill(x-4,25,9,8,rose,3)
      dot(x-2,27,white,2);line(x,24,x+3,21,pine,2)
    }
    for(let x=42;x<=114;x+=6)pill(x,58,6,5,cream,2)
    heart(80,49)
  }else if(id==='anniversary'){
    panel(11,10,138,59,night,4);box(16,13,128,1,dusk)
    for(let x=17;x<142;x+=8)for(const y of [15,61])box(x,y,5,3,cream)
    for(let i=0;i<3;i++){
      const x=17+43*i
      panel(x,20,40,39,i<count?[pink,sky,blue][i]:dusk,2)
      if(i>=count){
        for(let j=0;j<4;j++){
          const a=x+(j%2?32:6),b=j<2?6:31
          box(a-(j%2?4:0),20+b,6,1,lilac);box(a,20+b-(j>=2?4:0),1,6,lilac)
        }
        heart(x+20,36,night,dusk)
      }else if(i===0){
        box(x+2,33,36,12,shell);pill(x+13,28,13,14,cream,5)
        for(let j=0;j<36;j++){
          const h=4+R(Math.abs(18-j)*.45)
          box(x+2+j,49-h,1,h,wine)
        }
        box(x+2,46,36,11,sea)
        for(let j=0;j<4;j++)box(x+17+j%2*2,46+j*3,8-j,1,cream)
      }else if(i===1){
        for(let j=0;j<10;j++)line(x+6+j*3,24+(j*7+R(t*8))%25,x+4+j*3,27+(j*7+R(t*8))%25,ice)
        box(x+2,51,36,6,pine);box(x+19,30,2,22,ink)
        for(let j=0;j<=28;j++){
          const h=R(Math.sqrt(196-(j-14)**2)*.7)
          box(x+6+j,40-h,1,h+2,wine);if(h>1)box(x+6+j,41-h,1,h-1,j%9<4?pink:rose)
        }
        for(const off of [12,22]){pill(x+off,43,6,6,ink);box(x+off,48,6,6,off===12?cream:amber)}
      }else{
        pill(x+22,25,12,12,cream,4);pill(x+19,23,12,12,blue,4)
        glint(x+9,29,cream);glint(x+16,36,ice,2)
        for(let j=0;j<6;j++){
          const y=42+(j*7)%9
          box(x+2+6*j,y,6,57-y,ink);box(x+4+6*j,y+3,2,3,gold)
        }
      }
    }
    if(done){heart(80,62);glint(149,10);glint(9,61,rose)}
  }else if(id==='friends'){
    sparkle()
    panel(24,15,108,53,cocoa,5);panel(20,12,109,54,dusk,4)
    for(let i=0;i<3;i++){
      const x=24+i*34,lit=i<count
      box(x,15,33,48,lit?cream:lilac);box(x,59,33,4,lit?shell:dusk)
      box(x,15,2,48,lit?sand:dusk)
      for(let j=0;j<6;j++)box(x+3+(j*7)%23,18+(j*13)%39,2,1,lit?sand:dusk)
      if(!lit)continue
      for(let j=0;j<31;j+=5)dot(x+j+2,41+R(8*sin((x+j)*.126)),wine,2)
    }
    for(const x of [16,124]){
      panel(x,9,13,60,sand);box(x+3,12,5,54,cream);box(x+8,12,2,54,gold)
      pill(x,61,13,9,ink);pill(x+2,62,9,6,shell);box(x+5,64,5,2,cocoa)
    }
    if(count>0){
      dot(27,40,sea,4)
      line(42,22,42,36,pine,2);line(36,28,49,28,pine,2);dot(41,27,gold,4)
    }
    if(count>1){
      for(const x of [65,74]){
        line(x,30,x+6,21,pine,2);line(x+6,21,x+13,30,pine,2)
        box(x+4,24,5,2,mint)
      }
    }
    if(done){line(85,40,94,49,rose,3);line(85,49,94,40,rose,3)}
    const y=opened?28+wave(0):37
    panel(98,y,42,19,wine,6);box(102,y+3,34,3,amber);box(101,y+9,36,3,cocoa)
    for(const x of [104,130])box(x,y+3,4,14,gold)
    if(opened){
      box(100,39,38,13,wine);box(102,42,34,10,amber)
      for(let i=0;i<6;i++)panel(101+6*i,42-wave(i),9,9,gold,3)
      glint(119,34,white);glint(106,27);gem(119,21+wave(0),true)
    }
    panel(98,50,42,19,cocoa);box(100,52,38,4,gold);box(100,57,38,2,wine)
    for(const x of [104,130])box(x,53,4,14,amber)
    panel(113,52,12,12,gold);box(118,56,2,4,ink)
  }else if(id==='distance'){
    for(let j=0;j<3;j++){
      const x=49+21*j,lit=[0,2,1][j]<count
      for(let n=0;n<21;n++){
        const y=45-R(8*sin(Math.PI*(x+n-49)/63))
        if(lit){box(x+n,y,1,6,wine);box(x+n,y,1,3,gold)}
        else if(n%5<2)box(x+n,y,1,2,dusk)
      }
      gem(x+10,27+(j===1?-3:0)+wave(j),lit)
    }
    for(let i=0;i<2;i++){
      const x=i?108:5,y=i?36:35,k=i?sea:rose
      for(let j=0;j<47;j++){
        const h=R(24-Math.abs(23-j)*.7+2*sin(j*.5))
        box(x+j,43,1,h,ink);if(h>8)box(x+j,45,1,h-5,j%9<4?cocoa:wine)
      }
      panel(x,y+5,47,11,pine);box(x+3,y+7,41,5,mint);box(x+7,y+7,30,2,ice)
      panel(x+10,y-16,25,24,cream);box(x+14,y-9,5,6,amber);box(x+23,y-4,7,10,wine)
      for(let j=0;j<12;j++){
        box(x+21-j,y-26+j,4+j*2,4,ink)
        if(j>1)box(x+23-j,y-26+j,j*2,2,j%4===0?wine:k)
      }
      box(x+10,y-12,26,2,ink);dot(x+15,y-8,white,2)
      for(let j=0;j<3;j++)pill(x+3+j*15,57+wave(j+i),4,4,sea,1)
    }
    for(let x=50;x<110;x+=9)box(x+wave(x),55+(x%2)*4,7,2,x%2?mint:sky)
    for(const x of [40,120])glint(x,19+wave(x),gold,x)
    if(done)heart(81,8+wave(2))
  }else if(id==='christmas'){
    for(let x=14;x<146;x+=3){
      const y=7+R(5*sin((x-14)*Math.PI/132))
      line(x,y,x+3,y+8,pine,3);line(x,y,x-4,y+5,sea,2)
      if(x%2===0)dot(x-2,y+2,mint,2)
      if(x%15===2)dot(x,y+6,rose,4)
    }
    for(let i=0;i<3;i++){
      const x=38+i*42,y=i===1?33:27,lit=i<count
      box(x-1,14,3,y-12,wine);bow(x,y-3)
      const swing=lit?wave(i*2):0
      pill(x-5+swing*2,y+25,11,10,ink,4);pill(x-3+swing*2,y+26,7,7,lit?amber:dusk)
      for(let j=0;j<24;j++){
        const w=13-Math.max(0,6-j)+Math.max(0,j-18),X=x+R(swing*j/20)
        box(X-w,y+j,2*w+1,2,ink)
        if(j>1)box(X-w+2,y+j,2*w-3,1,lit?amber:dusk)
        if(j>2)box(X-w+3,y+j,Math.floor(1.36*w),1,lit?gold:lilac)
      }
      pill(x-8,y+6,4,12,lit?cream:shell,1)
      panel(x-18+swing,y+22,37,8,lit?gold:lilac)
      if(lit)glint(x+7,y+10,white,i*2)
    }
    if(done){glint(13,31);glint(145,47);glint(61,63,rose)}
  }else if(id==='valentine'){
    sparkle()
    const y=done?wave(0):0
    for(let j=0;j<19;j++)box(80-j*2,12+j+y,1+4*j,3,ink)
    for(let j=0;j<16;j++)box(80-j*2,15+j+y,1+4*j,2,sand)
    panel(41,29+y,79,40,shell)
    panel(48,20+y,65,39,white)
    for(let j=0;j<34;j++){
      const w=Math.min(36,Math.round(j*1.55))
      const k=j<15?cream:shell
      box(43,32+j+y,w,1,k);box(118-w,32+j+y,w,1,k)
    }
    line(43,32+y,80,53+y,sand,2);line(80,53+y,116,32+y,sand,2)
    line(44,65+y,70,48+y,sand);line(116,65+y,90,48+y,sand)
    if(!opened){panel(71,44+y,19,17,wine,5);heart(80,49+y,cream,white)}
    for(let i=0;i<3;i++){
      const lit=[0,2,1][i]<count,x=53+27*i,h=R(10*sin(Math.PI*i/2)),u=lit?wave(i):0
      heart(x+u,20-h+u,lit?[rose,wine,pink][i]:shell,lit?white:cream,2)
    }
    for(const s of [-1,1])for(let j=0;j<2;j++)box(80+52*s-7,36+j*5+y,14-j*5,2,sand)
  }else if(id==='graduation'){
    panel(18,26,124,44,cream,4);box(21,29,118,8,sea);box(21,35,118,2,mint)
    for(let y=30;y<=64;y+=5)box(118,y,2,3,cocoa)
    for(let x=123;x<137;x+=3)box(x,42,x%2?2:1,20,ink)
    for(let i=0;i<3;i++){
      const x=37+32*i,lit=i<count,k=lit?[rose,sea,dusk][i]:sand
      for(let j=0;j<38;j++)if(lit||j%4<2)dot(x+12*cos(j/6),52+12*sin(j/6),k,2)
      if(lit){
        for(let j=0;j<16;j++)box(x+7-j,46+R(j*.23),1,R(j*.54)+1,k)
        line(x+5,47,x-8,57,white);line(x-2,54,x-2,60,k,2)
      }
    }
    const u=opened?(quiet?1:Math.min(1,age/1.55)):0
    const x=94+R(u*35)+wave(1)*2,y=5-R(u*3)+R(5*sin(u*6.28))+wave(0)
    for(let j=0;j<12+R(u*7);j++)dot(19+5*j,17+R(4*sin(j*.45+t*.3)),sea,2)
    for(let j=0;j<46;j++){
      const h=R(j*.35)
      box(x+23-j,y+R(j*.13),1,h+2,ink)
      if(j>6)box(x+23-j,y+R(j*.13)+2,1,h-2,white)
    }
    for(let j=0;j<10;j++)box(x-10,y+15+j,10-j,1,sky)
    line(x+21,y+1,x-10,y+15,blue,2);line(x-10,y+15,x-9,y+23,blue,2)
    line(x-9,y+23,x+2,y+14,ink,2);line(x+2,y+14,x+22,y+1,ink,2)
    line(x-22,y+6,x-10,y+15,ink,2);line(x-10,y+15,x-22,y+22,ink,2)
    if(done){glint(x-29,y+5);glint(x-42,y+19,rose)}
  }else if(id==='thanks'){
    sparkle()
    panel(39,47,82,25,cocoa,5);box(44,51,69,16,sand);box(46,57,3,8,shell)
    panel(33,43,94,12,amber);box(37,45,86,3,gold);heart(80,59)
    for(let i=0;i<3;i++){
      const x=52+i*28,y=i===1?15:23,X=x+wave(i)
      if(i<count){
        line(x,42,X,y,pine,3)
        for(const s of [-1,1]){
          const v=s===-1?34:30
          line(x,v+5,x+s*8,v,pine,4);line(x,v+4,x+s*9,v-1,mint,3)
        }
        for(let j=0;j<6;j++){
          const u=X+R(8*cos(j*Math.PI/3)),v=y+R(8*sin(j*Math.PI/3))
          panel(u-5,v-5,11,11,[pink,cream,mint][i],4)
        }
        panel(X-5,y-5,11,11,gold,4);dot(X-2,y-2,white,3)
      }else{
        line(x,40,x-6,35,pine,3);line(x,40,x+6,34,pine,3)
        pill(x-8,33,7,5,mint);pill(x+3,32,7,5,sea)
        panel(x-5,37,11,9,gold,3);dot(x-2,39,white,2)
      }
    }
    if(done)glint(105,6+wave(2),gold)
  }else if(id==='family'){
    sparkle()
    for(let i=0;i<2;i++)pill(102+R(3*sin(i+t)),6-i*5,8-i*2,4,lilac,1)
    panel(99,10,14,24,cocoa);panel(97,10,18,8,sand)
    panel(32,32,96,38,sand)
    for(let j=0;j<22;j++){
      const w=7+2*j
      box(80-w,10+j,w*2,6,ink)
      if(j>1)box(84-w,10+j,w*2-8,2,j%5===0?wine:rose)
    }
    box(31,34,98,3,ink);heart(80,21,cream,pink)
    for(let i=0;i<3;i++){
      const x=40+28*i,lit=i<count
      panel(x,40,24,23,lit?gold:night)
      box(x+3,42,18,6,lit?cream:blue);box(x+2,49,20,2,wine)
      box(x+11,42,2,19,wine);box(x-2,61,28,4,ink);box(x,62,24,2,shell)
      if(lit){
        glint(x+6,45,white,i)
        if(i===0){box(x+3,55,14,2,cocoa);box(x+5,57,2,3,wine);box(x+15,57,2,3,wine)}
        if(i===1)for(let j=0;j<6;j++)box(x+2,42+j*2,7-j,2,rose)
        if(i===2){box(x+3,56,18,4,cocoa);box(x+5,54,5,2,white);box(x+14,54,5,2,white)}
      }
    }
    for(const x of [23,119]){pill(x,60,20,12,pine,4);pill(x+1,57,14,10,sea,4);box(x+5,58,5,2,mint)}
    pill(18,69,124,5,ink);box(23,70,114,2,mint)
  }else if(id==='newyear'){
    for(let j=0;j<15;j++){
      const x=13+9*j,y=47+(j*7)%12
      box(x,y,10,68-y,night);box(x+1,y+1,4,66-y,dusk)
      for(let r=y+3;r<64;r+=5)dot(x+(r%2?2:6),r,j<count*5?gold:cream,2)
      box(x,68,9,3,sea);box(x+wave(j),72,7,1,mint)
    }
    for(let i=0;i<3;i++){
      const x=38+i*42,y=i===1?22:30,k=[rose,gold,sea][i]
      if(i>=count){
        for(let j=0;j<8;j++)dot(x+15*cos(.7854*j),y+15*sin(.7854*j),lilac,2)
        glint(x,y,gold,i)
      }else{
        const radius=quiet?18:15+R(3*sin(t*2+i*2))
        for(let j=0;j<12;j++){
          const a=j*Math.PI/6+i*.25,r=j%2?radius:radius-4,u=cos(a),v=sin(a)
          line(x+u*6,y+v*6,x+u*r,y+v*r,k,2)
          dot(x+(r+2)*u,y+(r+2)*v,ink,2)
          dot(x+u*4,y+v*4,amber,2)
        }
        glint(x,y,cream,i);if(done)glint(x+12,y-12,k,i)
      }
    }
  }
  ctx.restore()
}

function plotCharm(ctx,id,x,y,size,time,quiet,index=0){
 // A tiny enamel pendant. Each sprite has a 15-pixel bounding square.
 // The parent handles the swing. Two glints change on the enamel itself.
 const beat=quiet?0:Math.floor(time*3+index*1.5)%6
 let art
 switch(id){
  case 'birthday': art=[
   '.......K.......',
   '......KAK......',
   '......KYGK.....',
   '.....KAAKK..K..',
   '..K.KAAGK..KRK.',
   '..KRKAGGKKKRAK.',
   '.KRAAGGWGGAARK.',
   '.KAGGGWWYGGARK.',
   '.KAGGYWWYYGARK.',
   '.KRAGYWWYYGARK.',
   '..KRAGYYYGGAK..',
   '...KRAAGAAAK...',
   '....KKRRRKK....',
   '......KKK......'
  ];break
  case 'anniversary': art=[
   '...............',
   '.KKKKKKKKKKKKK.',
   'KWWWWWWWWWWWWWK',
   'KWKKKKKKKKKKKWK',
   'KWKPPPPPPPPPKWK',
   'KWKPPPGGGPPPKWK',
   'KWKRPYGWGYPRKWK',
   'KWKDRRGGGRRDKWK',
   'KWKDDDRRRDDDKWK',
   'KWKTTTYYTTTTKWK',
   'KWKKKKKKKKKKKWK',
   'KWWWWWWWWWWWWWK',
   'KYYYYYYYYYYSYYK',
   '.KKKKKKKKKKKKK.'
  ];break
  case 'friends': art=[
   '...............',
   '.KKKK....KKKKK.',
   'KWSWWKKKKWWWYGK',
   'KWGGYWWWWYGGYAK',
   'KWYTYGGYYGGYYAK',
   'KWYMYGDYGGRYRKK',
   'KKYDYGDGYGYRGK.',
   '.KGGGDYDYGRYRK.',
   '.KWGGYGYDYYGGK.',
   '.KWWGGYGGDGGYAK',
   '.KYGGYGGYYYGGAK',
   '.KAAAKYGGKKAAAK',
   '..KKK.KKK..KKK.'
  ];break
  case 'distance': art=[
   '.......K.......',
   '......KGK......',
   '......KWK......',
   '.....KWYGK.....',
   '.KKKKKWYGKKKKK.',
   'KWSWWWYYGGGGGAK',
   '.KGYYYYYGGGGAK.',
   '..KGYYYGGGGAK..',
   '...KGGGGGGAK...',
   '...KYGGGGGAK...',
   '..KYGGAAAGGAK..',
   '..KGAAKKKAAGK..',
   '..KAKK...KKAK..',
   '..KK.......KK..'
  ];break
  case 'christmas': art=[
   '....KK...KK....',
   '...KPPKKKPRK...',
   '...KRRPRRRRK...',
   '....KKRRRKK....',
   '....KKKKKKK....',
   '...KGWWWGGAK...',
   '...KSYGGGGAK...',
   '...KWYGGGGAK...',
   '...KYGGGGGAK...',
   '..KYGAGGGGAAK..',
   '.KKKKKKKKKKKKK.',
   '.KWYYGGGGGGAAK.',
   '..KKKKGAGKKKK..',
   '......KKK......'
  ];break
  case 'valentine': art=[
   '...............',
   '...KKK...KKK...',
   '..KPPPK.KPPPK..',
   '.KPSWPPKPPPRRK.',
   '.KPWPPPRPPRRRK.',
   '.KPPPPRRRRRRDK.',
   '.KRPPRRRRRRDDK.',
   '..KRRRRRRRDDK..',
   '...KRRRRRDDK...',
   '....KRRRDDK....',
   '.....KRRDK.....',
   '......KDK......',
   '.......K.......'
  ];break
  case 'graduation': art=[
   '...............',
   '............KKK',
   '.........KKKWWK',
   '......KKKWWWYBK',
   '...KKKSWWYYBYK.',
   'KKKWWWYYYBBYYK.',
   'KWWWWYYBBYYYSK.',
   '.KKWWBBKYYYBK..',
   '...KBBMKYYYSK..',
   '....KMTKKYYK...',
   '....KTK..KSK...',
   '....KK....K....'
  ];break
  case 'thanks': art=[
   '......KKK......',
   '.....KWWWK.....',
   '...KKKPPPKKK...',
   '..KSPPPPPPPWK..',
   '..KPPKKKKKPPK..',
   '...KKKYGAKKK...',
   '..KPPKKKKKPPK..',
   '..KPPPPPPPPPK..',
   '...KKKPPPKKK...',
   '.KK..KKKKK..KK.',
   '.KMMKKKTMKKMMK.',
   '..KMTTKTTTTMK..',
   '...KKKTTTKKK...',
   '......KKK......'
  ];break
  case 'family': art=[
   '.......K.......',
   '......KPK.KKK..',
   '.....KPPRKKAK..',
   '....KPRRRRKAK..',
   '...KPSRRRRRRK..',
   '..KPRRRRRRRRDK.',
   '.KKKKKKKKKKKKK.',
   '..KYYKKKKKYYK..',
   '..KYAKWGAKAYK..',
   '..KYYKGGAKYYK..',
   '..KYAKAAAKAYK..',
   '..KYYKKKKKYYK..',
   '..KAAAAAAAAAK..',
   '..KKKKKKKKKKK..'
  ];break
  case 'newyear': art=[
   '.......S.......',
   '..K....Y....K..',
   '..KG...G...GK..',
   '...KA..R..AK...',
   '....KP.K.PK....',
   '.....KRYRK.....',
   'SKAGRKYWYKRGAKS',
   '.....KRYRK.....',
   '....KP.K.PK....',
   '...KA..R..AK...',
   '..KG...G...GK..',
   '..K....Y....K..',
   '.......S.......'
  ];break
  default:return
 }
 const palette={K:'#401c3c',D:'#9e2742',R:'#ef4850',P:'#ff9e91',
  A:'#ed8136',G:'#ffc553',Y:'#fff0b0',W:'#fffef3',B:'#6f9ecc',
  M:'#74ebbc',T:'#1b8878',S:beat<2?'#fffef3':'#ffc553'}
 if(id==='thanks')palette.P=['#fc8b94','#fed761','#8be4c6'][index%3]
 if(id==='valentine')palette.R=['#ee3549','#f57387','#bd2a54'][index%3]
 if(id==='newyear')palette.R=['#ff5678','#f69e32','#33caa9'][index%3]
 if(id==='birthday'&&beat>2)art[0]='........K......'
 const unit=size/15,top=y-art.length*unit/2
 ctx.save()
 for(let j=0;j<art.length;j++){
  const row=art[j]
  for(let i=0;i<row.length;){
   const color=row[i],start=i
   while(i<row.length&&row[i]===color)i++
   if(color==='.')continue
   ctx.fillStyle=palette[color]
   ctx.fillRect(x+(start-7.5)*unit,top+j*unit,(i-start)*unit+.03,unit+.03)
  }
 }
 ctx.restore()
}

// These declarations run inside lantern. The export includes their source,
// so a downloaded gift never needs to load a second script or an image URL.
function currentPlot(){
 const id=d?.plot
 return typeof id==='string'&&Object.hasOwn(storyPlots,id)?storyPlots[id]:null
}
function plotScript(lines){
 const plot=currentPlot()
 if(!plot)return lines
 let i=0
 return lines.map(beat=>beat.say?{...beat,say:plot.lines[i++].replace('{to}',()=>d.to)}:beat)
}
function plotCanvas(n){
 return '<canvas width="320" height="160" class="plot-icon" aria-hidden="true" data-plot-count="'+n+'"></canvas>'
}
function plotPanel(n,mode){
 const plot=currentPlot()
 if(!plot||route?.solo||route?.albumHome)return ''
 const final=mode==='end',note=mode==='letter',map=mode==='map'
 const line=map?plot.goal:note?plot.done:final?plot.ending:plot.stops[n-1]
 const by=final?'<bdi>'+esc(d.from)+'</bdi>':esc(plot.title)
 const caption=final?'“'+esc(line)+'”':esc(line)
 const act=final?'<button type="button" class="plot-act">'+esc(plot.action)+'</button>':''
 return '<div class="plot-event plot-'+mode+'">'+plotCanvas(n)+'<div><b>'+by+'</b><span'+(final?' role="status"':'')+'>'+caption+'</span>'+act+'</div></div>'
}
function plotOptions(){
 const options=Object.entries(storyPlots).map(([id,p])=>'<option value="'+id+'"'+(d.plot===id?' selected':'')+'>'+esc(p.label)+'</option>').join('')
 return '<section class="plot-pick"><label for="lf-occasion">What’s the occasion?</label><select id="lf-occasion" aria-describedby="lf-plot-summary"><option value="">Just because</option>'+options+'</select><div id="lf-plot-summary" aria-live="polite"></div></section>'
}
function attachPlotPicker(){
 const select=$('occasion'),summary=$('plot-summary')
 if(!select||!summary)return
 function describe(){
  const p=currentPlot()
  summary.innerHTML=p?'<div class="plot-event plot-sample">'+plotCanvas(3)+'<div><b>'+esc(p.title)+'</b><span>'+esc(p.hook)+'</span><button type="button" class="plot-sneak">Preview this story</button></div></div>':
   '<p>Light three lanterns, or choose an occasion for a different story.</p>'
  if(!p)return
  const see=summary.querySelector?.('.plot-sneak')
  if(see)see.onclick=()=>{
   // The visitor can check a whole plot before writing. It always runs as
   // a separate fictional gift, never a partial or modified version of d.
   const demo=site?.plotSample?.(d.plot)||sample()
   demo.plot=d.plot;demo.place=d.place
   wake();start(demo,()=>edit(0))
  }
  animatePlot(summary)
 }
 select.onchange=()=>{
  if(select.value&&Object.hasOwn(storyPlots,select.value))d.plot=select.value
  else delete d.plot
  introSeen.delete(d)
  save();describe()
 }
 describe()
}
// Fill the anniversary strip with this gift's existing photos where available.
// Crop each one to its own window. Missing photos retain the illustrated scene.
function plotPhotos(gift,n){
 if(gift.plot!=='anniversary'||typeof Image==='undefined')return []
 return gift.stops.slice(0,n).map(m=>{
  const url=imageSource(m)
  if(!url)return null
  const image=new Image()
  image.src=url
  return image
 })
}
function plotFrames(ctx,photos){
 for(const [i,image] of photos.entries()){
  if(!image?.complete||!image.naturalWidth||!image.naturalHeight)continue
  const w=image.naturalWidth,h=image.naturalHeight,s=Math.min(w,h)
  ctx.drawImage(image,(w-s)/2,(h-s)/2,s,s,19+43*i,22,36,35)
 }
}
function plotFinale(ctx,id,age,quiet,gift){
 // Optional last gesture. Finishing the game never depends on doing it.
 const u=quiet?1:Math.min(1,age/1.5),r=Math.round
 const dot=(x,y,k,s=2)=>{ctx.fillStyle=k;ctx.fillRect(r(x),r(y),s,s)}
 const burst=(x,y,hue)=>{
  for(let j=0;j<14;j++){
   const a=Math.PI*2*j/14,b=(j%2?16:23)*(.45+u*.55)
   dot(x+b*Math.cos(a),y+b*Math.sin(a),hue,j%2?2:3)
  }
 }
 if(id==='birthday'){
  ctx.clearRect(0,0,160,80)
  plotPicture(ctx,id,0,0,true)
  for(const x of [56,80,104])for(let i=0;i<5;i++)dot(x+Math.sin((u+i)*3)*2,15-i*2-6*u,'#987595')
  for(let j=0;j<24;j++){const a=j*Math.PI/12;dot(79+9*Math.sin(a)**3,10-6*Math.cos(a)+2*Math.cos(2*a)+Math.cos(3*a),'#d94656')}
 }else if(id==='anniversary'){
  ctx.fillStyle='#44223e';ctx.fillRect(49,2,62,76)
  ctx.fillStyle='#fff9da';ctx.fillRect(51,4,58,72)
  ctx.save();ctx.beginPath();ctx.rect(54,7,52,53);ctx.clip()
  ctx.fillStyle='#f6ad92';ctx.fillRect(54,7,52,53)
  ctx.fillStyle='#8e6585';ctx.fillRect(54,49,52,12)
  const prev=c
  try{
   c=ctx
   pilot(68,58,.78,'cheer',1,false)
   pilot(91,58,.78,'cheer',-1,true)
  }finally{c=prev;ctx.restore()}
  for(const [x,y] of [[78,66],[82,66],[79,67],[81,67],[80,69]])dot(x,y,'#d83850',3)
 }else if(id==='distance'){
  const x=u<.28||u>.48&&u<.72?33:126
  for(const dx of [-1,1])for(const dy of [-1,1])dot(x+dx*9,17+dy*7,'#e49232',3)
  if(u>.75)for(let j=0;j<2;j++)dot(75+8*j,14,'#c73e56',4)
 }else if(id==='newyear'){
  for(let j=0;j<3;j++)burst(37+43*j,28-7*(j%2),['#eb5962','#e89930','#2b8f83'][j])
 }else if(id==='christmas'){
  for(const x of [39,80,121])for(const s of [-1,1]){
   const y=35+5*Math.sin(u*16+x)
   dot(x+s*20,y,'#c44941',3);dot(x+s*22,y-4,'#d79935',3);dot(x+s*21,y+4,'#d79935',2)
  }
 }else if(id==='graduation'){
  for(let j=0;j<10;j++)dot(15+10*j,9+4*Math.sin(u*4+j),j%2?'#e35f63':'#eca148')
 }else if(id==='family'){
  ctx.fillStyle='#512547';ctx.fillRect(71,38,18,27)
  ctx.fillStyle='#ffdf88';ctx.fillRect(73,40,14,25)
  ctx.fillStyle='#984061';ctx.fillRect(73,40,Math.max(3,r(14*(1-u))),25)
  for(let j=0;j<4;j++)dot(79,64+j*3,'#e59a40',3)
 }else{
  const shade=id==='friends'?'#f2a428':id==='thanks'?'#ed7772':'#df4563'
  for(let i=0;i<17;i++){
   const x=10+(i*59)%137+4*Math.sin(i+u*4),y=68-((i*37+u*55)%65)
   dot(x,y,shade,3)
   if(id==='valentine'){dot(x+3,y,shade,3);dot(x+2,y+3,shade,2)}
   else dot(x+1,y-1,'#ffd478')
  }
 }
}
function animatePlot(section){
 const canvas=section?.querySelector?.('.plot-icon')
 if(!canvas?.getContext)return
 const p=currentPlot(),gift=d
 if(!p)return
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const count=Number(canvas.dataset.plotCount),id=gift.plot
 const isSample=!!canvas.closest?.('.plot-sample'),settled=!!canvas.closest?.('.plot-letter')
 const line=section.querySelector('.plot-end [role="status"]')
 const photos=isSample?[]:plotPhotos(gift,count)
 const action=section.querySelector('.plot-act')
 let prev=-1,started=null,celebrate=null,frame=0
 function draw(ms){
  frame=0
  if(!canvas.isConnected||d!==gift||gift.plot!==id)return
  started??=ms
  const t=(ms-started)/1000,elapsed=celebrate===null?null:Math.max(0,ms-celebrate)/1000
  const delay=id==='newyear'&&!instant?1.8:0
  const age=settled?3:elapsed===null||elapsed<delay?null:elapsed-delay
  const anim=!instant&&!settled&&(t<6||elapsed!==null&&elapsed<delay+2.2)
  if(prev<0||ms-prev>=85||!anim){
   prev=ms
   ctx.save()
   try{
    ctx.clearRect(0,0,canvas.width,canvas.height)
    ctx.scale(canvas.width/160,canvas.height/80)
    ctx.imageSmoothingEnabled=false
    if(elapsed!==null&&line){
     const text=age===null?Math.max(1,3-Math.floor(elapsed/.6))+'…':p.done
     if(line.textContent!==text)line.textContent=text
    }
    plotPicture(ctx,id,count,t,!anim,age!==null,age??0)
    plotFrames(ctx,photos)
    if(age!==null)plotFinale(ctx,id,age,instant||settled,gift)
   }finally{ctx.restore()}
  }
  if(anim)frame=requestAnimationFrame(draw)
 }
 const redraw=()=>{if(!frame)frame=requestAnimationFrame(draw)}
 if(action)action.onclick=()=>{
  if(celebrate!==null)return
  celebrate=performance.now()
  action.disabled=true
  action.textContent='✓'
  const next=$('open-final')
  if(next){next.focus({preventScroll:true});action.hidden=true}
  redraw()
 }
 for(const img of photos)if(img)img.onload=redraw
 redraw()
}

// A shelf on the public page lets the buyer compare plots without starting
// a draft. There is only one row of controls and one selected illustration.
function plotShelf(node,preview,create,hasDraft){
 const ids=Object.keys(storyPlots)
 const active=['birthday','friends','anniversary','distance','christmas']
 const box=document.createElement('details')
 box.className='plot-shelf'
 box.innerHTML='<summary>Explore all '+ids.length+' occasion stories</summary><div><div role="group" aria-label="Choose a story"></div><section><canvas width="320" height="160" aria-hidden="true"></canvas><div aria-live="polite"><h3></h3><p></p></div></section><div class="plot-choices"><button type="button">Play sample</button><button type="button"></button></div></div>'
 node.after(box)
 const row=box.querySelector('[role="group"]'),canvas=box.querySelector('canvas')
 const [play,make]=box.querySelectorAll('.plot-choices button')
 let choice=''
 function pick(id){
  const plot=storyPlots[id]
  choice=id
  for(const option of row.children)option.setAttribute('aria-pressed',String(option.value===id))
  const ctx=canvas.getContext('2d')
  if(ctx){
   ctx.setTransform(2,0,0,2,0,0)
   ctx.clearRect(0,0,160,80)
   plotPicture(ctx,id,3,0,true,id==='friends')
  }
  box.querySelector('h3').textContent=plot.title
  box.querySelector('p').textContent=plot.hook
  make.textContent=hasDraft?'Continue my gift':'Use this story'
 }
 ids.forEach(id=>{
  const b=document.createElement('button')
  b.type='button';b.textContent=storyPlots[id].label;b.value=id
  b.onclick=()=>pick(id)
  row.append(b)
 })
 play.onclick=()=>preview(choice)
 make.onclick=()=>create(choice)
 box.ontoggle=()=>{if(box.open&&!choice)pick(active.find((id,i)=>document.getElementById('occasions')?.children[i]?.getAttribute('aria-pressed')==='true')||'birthday')}
 return id=>{if(Object.hasOwn(storyPlots,id)){box.open=true;pick(id);box.scrollIntoView({block:'center'});play.focus({preventScroll:true})}}
}
function sampleForPlot(id){
 const index=({birthday:0,friends:1,anniversary:2,distance:3,christmas:4,valentine:2,graduation:1,thanks:1,family:4,newyear:3})[id]
 return Number.isInteger(index)?index:0
}

// Sample stories reuse the shop's five illustrated casts and their activities.
// Only the occasion ID crosses from a sample to a fresh draft.
function occasionExample(id){
 const sample=example(studio.sampleForPlot(id))
 const pages={
  valentine:[
   'You tried to pour a heart in my coffee. It looked like a potato. I asked for another one.',
   'We planted the seeds from your valentine on the kitchen sill. You turned the pot every morning so the stems would grow straight.',
   'I sat beside you at the piano and played the same four notes. You made up a whole song around them.',
   'You asked if I wanted to do anything special tonight. I want two coffees, that crooked piano bench and your knee next to mine. Happy Valentine’s Day.'
  ],
  graduation:[
   'We biked across campus looking for our first class. We rode past the right door three times.',
   'You bought us two enormous sundaes after the last exam. We were halfway through before we remembered to check our grades.',
   'On move-out day the little cat outside our building stole the tassel from your cap. You let her keep it.',
   'I sat down next to a stranger four years ago. Today I got to watch my best friend cross the stage. Save me a seat wherever you go next.'
  ],
  thanks:[
   'The first time I tried that hill, I had to walk my bike. You got off yours before I could ask.',
   'After the interview you met me outside with a sundae and two spoons. You waited until I was ready to talk.',
   'When my cat went missing, you walked around the block dragging her favorite bit of yarn. At midnight we heard a tiny bell.',
   'I keep thinking about how you got off your bike. You always know when to stay beside me. Thank you for that.'
  ],
  family:[
   'We stood on the same chair to cut cookies at the kitchen counter. You always gave me the star.',
   'You used to tuck my mittens into your sleeves on the walk home so they’d be warm when I put them on.',
   'Every year we untied the ribbons carefully and wound them around an old spoon. I found it in the kitchen drawer yesterday.',
   'I have my own kitchen now. The star cutter is in the top drawer and I still save the ribbons. Come over soon. I’ll pull up a chair.'
  ],
  newyear:[
   'We squeezed onto the last train of the year. You held our two paper cups above the crowd and didn’t spill a drop.',
   'At 11:59 we called everyone we could. Your brother picked up just in time to count down with us.',
   'After the fireworks we stayed on the roof tracing constellations. You found a little fox with a very long tail.',
   'My favorite part of last year was the quiet bit on the roof. Let’s go up there again tonight. I’ll bring the cups. Happy New Year.'
  ]
 }[id]
 sample.plot=id
 if(pages){
  sample.stops.forEach((m,i)=>{m.body=pages[i]})
  sample.note=pages[3]
 }
 return sample
}

// Keep the memory quoted on an occasion page when entering through its
// sample link. A direct visit to #sample/N always gets the original album.
function pageExample(n,page){
 const gift=example(n)
 if(n===2&&page==='valentines-day-gift'){
  const valentine=occasionExample('valentine')
  valentine.stops[0].body=gift.stops[0].body
  return valentine
 }
 if(n===0&&page==='gift-for-dad'){
  gift.plot='family';gift.to='Dad';gift.from='Mia'
  gift.stops[1].body='You taught me how to pipe icing around a birthday cake. You spun the plate while I tried to keep my hand still.'
  gift.stops[2].body='On recital night I forgot what came next. You played the first four notes on your knee from the front row.'
  gift.note='Dad, every time I say “one more”, you stay. I know how lucky I am. I left the ball by the door.'
 }else if(n===1&&page==='gift-for-mom'){
  gift.plot='family';gift.to='Mom'
  gift.stops[1].body='When I finally learned to ride without training wheels, we split a sundae. You gave me the cherry.'
  gift.stops[2].body='You said we absolutely couldn’t keep that stray cat. An hour later you were teaching him to pounce on a ball of yarn.'
  gift.note='Mom, I used to think all those detours were my idea. Now I know how often you took the long way so we could have a little more time.'
 }
 return gift
}

const theme=`
body #lantern .plot-pick{display:grid;gap:6px;min-width:0}
body #lantern .plot-pick label{font:700 15px/1.4 DM,system-ui,sans-serif;color:#552540}
body #lantern .plot-pick select{min-height:46px;width:100%;font-size:16px;border:1px solid #dcbca9;background-color:#fffdf7;border-radius:12px;color:#462036}
body #lantern #lf-plot-summary>p{font:14px/1.45 DM,system-ui,sans-serif;margin:0;color:#754c56}
body #lantern .plot-event{display:grid;grid-template-columns:clamp(82px,14vw,155px) minmax(0,1fr);align-items:center;gap:12px;min-width:0;padding:10px 12px;background:#fff0db;color:#4b253b;border:1px solid #e5c6a4;border-radius:15px;text-align:left}
body #lantern .plot-event b{display:block;margin-bottom:3px;font:700 17px/1.22 Story,Georgia,serif;color:#8a2543;overflow-wrap:anywhere;letter-spacing:-.02em}
body #lantern .plot-event span{display:block;font:500 15px/1.38 DM,system-ui,sans-serif;color:#4b253b;overflow-wrap:anywhere}
body #lantern .plot-event button{display:block;background:none;box-shadow:none;color:#156451;border:0;border-radius:6px;font:700 15px/1.3 DM,system-ui,sans-serif;min-height:40px;padding:7px 0;margin:2px 0 0;text-align:left}
body #lantern .plot-event button[hidden]{display:none!important}
body #lantern .flight .plot-event button.plot-act{border:0;box-shadow:none;background:#176457;color:#fffaf0;padding:8px 13px;margin-top:7px}
body #lantern .plot-event .plot-icon{box-sizing:border-box;width:100%;height:auto;aspect-ratio:2;max-width:170px;min-width:0;position:static;margin:0;border:0;box-shadow:none;border-radius:0;background:none;image-rendering:pixelated;display:block;transform:none}
body #lantern .plot-event.plot-step,body #lantern .plot-event.plot-letter{padding:8px 11px;grid-template-columns:clamp(84px,19vw,118px) minmax(0,1fr);background:#fff4df}
body #lantern .plot-event.plot-end{grid-template-columns:minmax(88px,34%) minmax(0,1fr)}
body #lantern .plot-pick .plot-event{grid-template-columns:minmax(94px,31%) minmax(0,1fr);margin-top:4px}
body #lantern .plot-title{font:700 14px/1.4 DM,system-ui,sans-serif;color:#883450;letter-spacing:.02em}
body #lantern .plot-memo{margin:0;font:500 16px/1.45 DM,system-ui,sans-serif;color:#6a4251}
body #lantern .plot-review{font:600 15px/1.4 DM,system-ui,sans-serif;color:#7b425a}
@media(max-width:490px),(max-height:500px){
 body #lantern .plot-event{padding:7px;gap:8px}
 body #lantern .plot-event b{font-size:16px}
 body #lantern .plot-event span{font-size:14px}
 body #lantern .plot-pick .plot-event{grid-template-columns:84px minmax(0,1fr)}
 body #lantern .flight .plot-event button.plot-act{border:0;box-shadow:none;padding:8px}
}
`
const shelfStyle=`
#examples .plot-shelf{max-width:840px;margin:8px auto 6px}
#examples .plot-shelf summary{font:700 16px/1.4 DM,system-ui,sans-serif;color:#89293f;padding:14px 0;cursor:pointer}
#examples .plot-shelf>div{padding:14px clamp(12px,2vw,28px) 24px;border-radius:22px;border:1px solid #e8cbb2;background:#fff3e3}
#examples .plot-shelf [role=group]{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
#examples .plot-shelf button{font:700 15px/1.3 DM,system-ui,sans-serif;min-height:42px;border-radius:12px;padding:9px 13px;color:#643447}
#examples .plot-shelf button[aria-pressed=true]{background:#5a2542;color:#fff9eb}
#examples .plot-shelf button:hover{box-shadow:inset 0 0 0 1px #aa7780}
#examples .plot-shelf section{margin:17px auto 20px;display:grid;grid-template-columns:34% 1fr;gap:5%;align-items:center;text-align:left;max-width:610px}
#examples .plot-shelf section canvas{width:100%;height:auto;image-rendering:pixelated}
#examples .plot-shelf section p{font-size:16px;margin:6px 0 0}
#examples .plot-choices{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}
#examples .plot-choices button{padding:12px 20px;border:1px solid #811b34;border-radius:24px;color:#811b34}
#examples .plot-choices button:last-child{background:#a81e38;color:#fff}
@media(max-width:570px){
 #examples .plot-shelf button{font-size:14px;padding-inline:10px}
 #examples .plot-shelf section{grid-template-columns:1fr;gap:12px;text-align:center}
 #examples .plot-shelf section canvas{width:170px;margin:auto}
}
`

// Reuse the builder's fail-on-mismatch substitutions. The player needs to
// contain the drawings and dialogue in its own function for offline replay.
export function installOccasions(name,replace){
 const ids=JSON.stringify(Object.keys(catalogue))
 if(name==='dist/flight-links.js'){
  // Keep v1/v2 untouched. Only an explicit story choice creates v3.
  replace('data[0]===2 && data.length===12','data[0]===2 && data.length===12 || data[0]===3 && data.length===13')
  replace('if (data[0]===2) {',`if (data[0]===3) {
      if (!${ids}.includes(data[12])) throw Error('Invalid occasion')
      gift.plot=data[12]
    }
    if (data[0]===2 || (data[0]===3 && data[11]!==null)) {`)
  replace('if (d.crew!=null) { data[0]=2; data.push(d.crew) }',`if (d.crew!=null) { data[0]=2; data.push(d.crew) }
    if (d.plot!==undefined) { data[0]=3; data[11]=d.crew??null; data[12]=d.plot }`)
 }
 if(name==='dist/index.html'){
  replace('</head>','<style>'+shelfStyle+'</style></head>')
 }
 if(name==='dist/pixel-flight.js'){
  const declarations=[currentPlot,plotScript,plotCanvas,plotOptions,attachPlotPicker,plotPanel,plotPicture,plotCharm,plotPhotos,plotFrames,plotFinale,animatePlot,plotShelf,sampleForPlot]
  replace('const newMoment=()=>',`const storyPlots=${JSON.stringify(catalogue)},plotTheme=${JSON.stringify(theme)}
${declarations.map(f=>f.toString()).join('\n')}
const newMoment=()=>`)
  replace('if(!validCrew(draft.crew))delete draft.crew',`if(!validCrew(draft.crew))delete draft.crew
 if(typeof draft.plot!=='string'||!Object.hasOwn(storyPlots,draft.plot))delete draft.plot`)
  replace('hasDraft(){return !!(unsavedNotes()','hasDraft(){return !!(draft.plot||unsavedNotes()')
  replace('  gifts(){',`  plotShelf, sampleForPlot,
  prepareOccasion(id){
   if(typeof id!=='string'||!Object.hasOwn(storyPlots,id)||this.hasDraft())return
   draft.plot=id
   save()
  },
  gifts(){`)
  replace('printStyles+giftTrim()', "printStyles+giftTrim()+((mode==='style'||currentPlot())?plotTheme:'')")
  replace(' transition?.()\n if(cine&&root.querySelector)',` transition?.()
 if(currentPlot()&&cine&&root.querySelector)animatePlot(root.querySelector('.enter:not(.departed)'))
 if(cine&&root.querySelector)`)
  // Fit the opening dialogue inside its padded parent on narrow screens.
  replace('width:min(780px,calc(100vw - 28px));max-width:none;display:grid;', 'width:min(780px,100%);max-width:100%;display:grid;')
  // The opening panel and the three writing steps.
  replace("field('from','From',d.from,36,'Your name')+'</div></div>'","field('from','From',d.from,36,'Your name')+'</div>'+plotOptions()+'</div>'")
  replace('  dressing.mount()','  dressing.mount()\n  attachPlotPicker()')
  replace("const fields='<label>Your memory",`const fields=(currentPlot()?'<p class="plot-memo">'+esc(currentPlot().prompts[of])+'</p>':'')+'<label>Your memory`)
  replace('placeholder="I wish we could do that day all over again…"','placeholder="'+ "'+esc(currentPlot()?.letter||'I wish we could do that day all over again…')+'" + '"')
  replace("const starters=['I still think about '","const starters=[currentPlot()?.letter||'I still think about '")
  replace("+' · '+esc(places[d.place])+'</p></div>'+btn('Change names &amp; looks'",`+' · '+esc(places[d.place])+'</p>'+(currentPlot()?'<div class="plot-review">'+esc(currentPlot().label)+' · '+esc(currentPlot().title)+'</div>':'')+'</div>'+btn('Change names &amp; looks'`)
  // A pendant instead of a tassel. Leave the memory badge, numbering,
  // hitboxes, and very small chart markers untouched.
  replace("  poly(dark,tail,30,tail+5,39,tail-4,39)\n  poly(cloth,tail,32,tail+3,38,tail-2,38)",`  if(size>=.72&&currentPlot()&&!route?.solo){
    plotCharm(c,d.plot,tail,32,15,T,instant,index)
  }else{
   poly(dark,tail,30,tail+5,39,tail-4,39)
   poly(cloth,tail,32,tail+3,38,tail-2,38)
  }`)
  // In the chart, only replace the two crystal ornaments in the middle
  // of each span. Their glow and the four smaller stars remain in place.
  replace("  star(0,Y,R+1,'#863744');star(0,Y,R,'#ffbe44');star(0,Y,R*.61,'#fffbd2')",`  if(mid&&currentPlot())plotCharm(c,d.plot,0,Y+2,18,offset,instant,u<1?0:1)
  else{star(0,Y,R+1,'#863744');star(0,Y,R,'#ffbe44');star(0,Y,R*.61,'#fffbd2')}`)
  // When the three lights are introduced at the dock, give each unlit
  // lantern the charm it will carry later. Its highlight replaces it
  // briefly, so the same pendant is never drawn twice in the same spot.
  replace("   lamp(X,Y,.74,false)",`   lamp(X,Y,.74,false)
   if(currentPlot()&&z<1){
    c.save();c.globalAlpha*=1-z
    plotCharm(c,d.plot,X,Y+22,15,t,instant,j)
    c.restore()
   }`)

  // Public samples and private previews get the same acts and ending.
  replace("btn('Make a gift',()=>site.go('create'),'bare')", "btn(currentPlot()&&!site.hasDraft?.()?'Make a gift like this':'Make a gift',()=>currentPlot()&&site.makeOccasion?site.makeOccasion(d.plot):site.go('create'),'bare')")
  replace("const label=route.albumHome?'Replaying memory '", "const label=currentPlot()&&!route.albumHome&&!between&&(complete||booking||kind==='memory')?currentPlot().title+' · '+lit+' of 3 memories':route.albumHome?'Replaying memory '")
  replace("const next=n<3?'Next · Memory '+(n+1)+' of 3':'All three lanterns lit'", "const next=n<3?'Next · Memory '+(n+1)+' of 3':currentPlot()?'All three memories complete':'All three lanterns lit'")
  replace("const beats=script()","const beats=plotScript(script())")
  replace(":'Three memories, three little games, and a letter at the end.'",":currentPlot()?esc(currentPlot().title)+' · '+esc(currentPlot().goal):'Three memories, three little games, and a letter at the end.'")
  replace("'<p class=\"writing\">Win a game to bring each light back. All three open the letter.</p>'","currentPlot()?plotPanel(0,'map'):'<p class=\"writing\">Win a game to bring each light back. All three open the letter.</p>'")
  replace("const line=pin?'<div class=\"souvenir\">'+pin+goal+'</div>':goal","const line=pin?'<div class=\"souvenir\">'+pin+(currentPlot()?'':goal)+'</div>'+(currentPlot()?goal:''):goal")
  replace("titlebar('Light the three lanterns',","titlebar(currentPlot()?.title||'Light the three lanterns',")
  replace("const label=route.solo?'Game preview':skip||route.reading?", "const label=route.solo?'Game preview':skip||route.reading||currentPlot()?")
  replace("closeup(ending+card+cue,action)","closeup(ending+card+plotPanel(n,'step')+cue,action)")
  replace("function homeLine(){","function homeLine(){\n if(currentPlot())return plotPanel(3,'end')")
  replace("titlebar('Bringing the lights home',","titlebar(currentPlot()?.title||'Bringing the lights home',")
  replace("btn('Open the letter',readLetter,'hot')),'flight',t=>landing(t)",`btn('Open the letter',readLetter,'hot','id="lf-open-final"')),'flight',t=>landing(t)`)
  replace("const album=keepsakeCard()+", "const album=plotPanel(3,'letter')+keepsakeCard()+")
  replace("const s=d.to+'\\n'+d.from+'\\n'+d.note","const s=d.to+'\\n'+d.from+'\\n'+d.note+(currentPlot()?'\\n'+d.plot:'')")
  replace("+'<"+"/em></h1><p>Three stops. One letter.</p>'+btn(",`+'</em></h1><p>'+esc(currentPlot()?.title||'Three stops. One letter.')+'</p>'+btn(`)
  replace("k.fillText(day.toUpperCase(),M+6,y+44)", "k.fillText((currentPlot()?currentPlot().label+'  ·  ':'').toUpperCase()+day.toUpperCase(),M+6,y+44,sw-(src?290:0))")
 }
 if(name==='dist/pixel-store.js'){
  // Keep sample pins only where the memory mentions them.
  replace("item:[6,1,3,0,1][n]", "item:[0,0,3,0,1][n]")
  replace("return {from:'Leo',to:'Mia',place:", "return {plot:['birthday','friends','anniversary','distance','christmas'][n],from:'Leo',to:'Mia',place:")
  replace('  share:reviewGift',`  hasDraft:()=>studio.hasDraft(),
  plotSample:occasionExample,
  makeOccasion(id){
   studio.prepareOccasion(id)
   const step=studio.resumeStep()
   host.go(step>0?'create/'+step:'create')
  },
  share:reviewGift`)
  replace("function showcase(){",occasionExample.toString()+'\n'+pageExample.toString()+'\nfunction showcase(){')
  replace("const studio=lantern(null,host)",`const studio=lantern(null,host)
const occasionPage=new URLSearchParams(location.search).get('from')
if(location.hash==='#create'){
 const suggested={
  'birthday-gift':'birthday','best-friend-gift':'friends','christmas-gift':'christmas',
  'valentines-day-gift':'valentine','anniversary-gift':'anniversary',
  'long-distance-gift':'distance','gift-for-mom':'family','gift-for-dad':'family'
 }[occasionPage]
 if(suggested)studio.prepareOccasion(suggested)
}`)
  replace("previewAlbum(path.at(-1),example(+path.at(-1)))","previewAlbum(path.at(-1),pageExample(+path.at(-1),occasionPage))")
  replace("  function go(hash){",`  const restorePlot=studio.plotShelf(box.parentElement.querySelector('.fiction'),id=>go('story/'+id,id),host.makeOccasion,studio.hasDraft())
  function go(hash,plot){`)
  replace("returnSample={hash,words:$('try-memory').value}", "returnSample={hash,words:$('try-memory').value,plot}")
  replace("  open(sampleView.album,true)",`  open(sampleView.album,true)
  if(restoringPlot){restorePlot(restoringPlot);restoringPlot=null}`)
  replace('let sampleView=null, returnSample=null','let sampleView=null, returnSample=null, restoringPlot=null')
  replace("    if(make&&studio.resumeStep()>=0){",`    if(make&&!studio.hasDraft()){
      make.textContent='Make a gift like this'
      make.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)studio.prepareOccasion(gift.plot)}
    }
    if(make&&studio.resumeStep()>=0){`)
  replace("  else if(path==='demo')previewAlbum('demo',demoGift())",`  else if(path==='demo')previewAlbum('demo',demoGift())
  else if(path.startsWith('story/')&&${ids}.includes(path.slice(6))){
    const plot=path.slice(6),n=studio.sampleForPlot(plot)
    previewAlbum(String(n),occasionExample(plot))
  }`)
  replace("    landing()\n    if(resume){",`    restoringPlot=resume?.plot||null
    landing()
    if(resume&&resume.plot)$('try-memory').value=resume.words
    else if(resume){`)
 }
}
