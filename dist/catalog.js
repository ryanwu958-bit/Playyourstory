const themes=[
['Cookies','🍪','catch','cookies',/cookies?|biscuits?|baking|bakery/],
['Café','☕','catch','coffees',/coffee|café|cafe|latte|espresso|cappuccino|咖啡/],
['Boba','🧋','catch','bubble teas',/boba|milk tea|bubble tea|奶茶/],
['Ice cream','🍦','catch','cones',/ice cream|gelato|sundae|冰淇淋/],
['Pizza','🍕','catch','slices',/pizza|pepperoni/],
['Sushi','🍣','catch','pieces of sushi',/sushi|sashimi|omakase|寿司/],
['Picnic','🍓','catch','berries',/picnic|strawberr|fruit|berry|berries/],
['Dinner','🍜','pairs','dinner',/dinner|noodles|ramen|restaurant|lunch|breakfast|cooking|hotpot|吃饭/,'🍜🥢🍚🥟'],
['Rain','💧','catch','raindrops',/rain|umbrella|drizzle|monsoon|下雨/],
['Snow','❄️','catch','snowflakes',/snow|skiing|winter|blizzard|christmas|下雪/],
['Flowers','🌸','catch','blossoms',/blossom|flower|roses|sunflower|garden|bouquet|樱花/],
['Beach','🐚','catch','shells',/beach|shells|ocean|sandcastle|seaside|海边/],
['Music','🎵','tune','melody',/song|concert|singing|sang|piano|guitar|melody|music|karaoke|dance|dancing|chopsticks|playlist|唱歌|音乐/],
['Stars','⭐','align','stars',/stars?|constellation|stargaz|night sky|星星/],
['Sky','🏮','align','lanterns',/lantern|festival|firework|灯笼/],
['Flight','✈️','pairs','airport',/plane|flight|flying|airport|boarding|flew|飞机/,'✈🧳🌍🎫'],
['Train','🚆','pairs','station',/train|subway|railway|metro|火车/,'🚆🎫🧳🕰'],
['Road trip','🚗','pairs','road trip',/road trip|drive|driving|drove|car ride|travel|vacation|trip|旅行/,'🚗🗺⛽📷'],
['Trail','⛰️','pairs','trail',/hike|hiking|mountain|trail|camping|campfire|爬山/,'🌲🥾⛺🔥'],
['Cinema','🎬','pairs','cinema',/movie|film|cinema|theater|theatre|电影/,'🎬🎥🍿🎫'],
['Cats','🐱','pairs','cat',/cats?|kitten|kitty|猫/,'🐈🐾🐟🧶'],
['Dogs','🐶','pairs','dog',/dogs?|pupp(?:y|ies)|retriever|狗/,'🐶🦴🐾🎾'],
['School','📚','pairs','school',/school|college|graduat|classroom|library|studying|university|exam|学校/,'📚✏🎓🎒'],
['Court','🎾','aim','rallies',/squash|tennis|badminton|racket|racquet|网球/],
['Hoops','🏀','aim','baskets',/basketball|hoops|nba|篮球/],
['Pitch','⚽','aim','goals',/football|soccer|goalkeeper|足球/],
['Birthday','🎂','catch','cakes',/birthday|cake|生日/],
['Ocean','🐠','pairs','ocean',/aquarium|dolphin|whale|snorkel|diving|fish/,'🐠🐬🐙🐳'],
['Postcard','💌','words','secret word',/$^/],
['Hearts','💗','catch','hearts',/$^/]
];
const labels={catch:'Catch',pairs:'Match pairs',align:'Line up',tune:'Play back',aim:'Time the shot',words:'Unscramble'};
const valid=k=>Number.isInteger(k)&&k>=0&&k<themes.length;
const examples=[
'You saved the last chocolate chip cookie for me.','Our first coffee went cold while we talked.','You ordered boba with half the sugar and twice the pearls.','We shared an ice cream by the pier.','You gave me the last slice of pizza.','We tried sushi for the first time together.','Our picnic blanket was too small for two.','I still remember our first dinner.','We ran home through the rain.','We caught snowflakes on our sleeves.','You tucked a flower behind my ear.','We collected shells at the beach.','You played our song on guitar.','We made up names for the stars.','We watched the lanterns rise together.','Our flight was delayed until sunrise.','We missed the train by ten seconds.','Our first road trip took us to the wrong town.','You sang all the way up the trail.','We stayed until the movie credits ended.','The kitten chose your lap.','The dog stole one of my shoes.','We met after school by the library.','You taught me to play squash.','Our basketball game lasted until dark.','You celebrated my first soccer goal.','I forgot the birthday candles.','We spent hours at the aquarium.','Our secret word was marmalade.','You drew a heart on the foggy glass.']
themes.forEach((a,i)=>a[6]=examples[i])
let group
for(let line of `@maze|Find a route
🚲Bike ride|cycling,bicycles,biking,bikes|You kept ringing your bell so I could find you around the bends.
🚇Last subway|last train,underground|We ran down the wrong stairs and made the very last carriage.
🛶Canoe|kayak,paddling|We paddled in circles until we switched seats.
🏰Castle|palace,fortress|We got lost looking for the tower with the blue roof.
🛵Scooter|moped,vespa|We followed a scooter through Rome because it looked like ours.
🌽Corn maze|hayride|We were the only two adults who asked for a rescue.
🛒Supermarket|groceries,grocery|We went in for milk and came out with a pineapple.
🏙️New York|nyc,manhattan,brooklyn|We walked eleven blocks before you unfolded the map.
🗼Paris|eiffel,louvre|We found the best little bakery on our way back to the hotel.
🏮Chinatown|singapore,hawker|We took the long way through Chinatown for a second dinner.
🗻Kyoto|japan,tokyo|You found our tiny hotel by remembering the red bicycle outside.
@order|Put in order
🏃Marathon|running,5k,10k,jogging|You waited at every mile marker with a different sign.
🚩Scavenger hunt|treasure hunt|The last clue was tucked into my shoe.
🧗Rock climbing|bouldering,climbed|You talked me through the final three holds.
🚌Bus stops|bus ride,double decker|We counted stops in a language neither of us spoke.
🎿Ski gates|ski trip,ski slope,slalom|You waited at every gate while I learned how to turn.
📸Photo booth|photobooth,photo strip|We finally got the timing right on the fourth flash.
🪜Treehouse|tree house,ladder|You painted a different color on every rung.
🎓Graduation day|graduated,diploma|My name came right after yours for once.
🚢Cruise|ferry,ship|We counted the decks twice trying to find breakfast.
🧳Packing|suitcase,moving day|We numbered the boxes and forgot which one held the kettle.
🎡Ferris wheel|fairground,carnival|We counted every carriage until our blue one came around.
@odd|Spot the difference
🦆Duck pond|ducks,ducklings|One goose insisted it belonged with the ducklings.
🐧Penguins|penguin,zoo|One penguin followed your green scarf the entire way.
🦋Butterflies|butterfly|A blue butterfly landed on your orange sleeve.
🍁Autumn|fall leaves,maple|You saved the only red leaf on the whole street.
💐Bouquet|tulips,daisies|You hid a single daisy in a dozen roses.
🍩Donuts|doughnuts,donut|You picked out the last one with sprinkles for me.
🧦Laundry|socks,washer|We still have no idea where the striped sock came from.
🐑Sheep|farm,lamb|We spotted the black lamb just as the train pulled away.
🦩Flamingos|flamingo|We found the one standing on both legs.
🎃Halloween|pumpkin,trick or treat|You carved one crooked tooth so I could recognize ours.
🏖️Sandcastle|sand castle|We used a green pebble for the front door.
@recipe|Follow a recipe
🥞Pancakes|waffles,brunch|The first pancake hit the floor. We ate the next six.
🍝Pasta|spaghetti,carbonara|You read the recipe out loud in a terrible accent.
🌮Tacos|taco,mexican|We made a salsa so hot we both started laughing.
🥪Sandwich|toastie,grilled cheese|You cut my sandwich diagonally without asking.
🍔Burgers|burger,bbq,barbecue|We built a burger so tall we had to share it sideways.
🍱Bento|lunchbox,packed lunch|You put a tiny carrot heart on top of the rice.
🍰Cheesecake|dessert,tiramisu|We forgot the sugar and called it a breakfast cake.
🥟Dumplings|gyoza,饺子|We could always tell which dumplings were mine.
🍛Curry|biryani|You taught me the trick with the toasted spices.
🥗Salad|vegetables|We made dinner entirely out of things from the garden.
🍳Omelet|omelette,scrambled eggs|You flipped the eggs perfectly when nobody was looking.
@balance|Balance the scale
⚖️Seesaw|playground,teeter totter|We stayed perfectly still for one whole second.
🎒Backpacking|backpacks|You took the heavy books while I carried the snacks.
🛍️Shopping|shopping bags,mall|We divided the bags equally and I still got the shoes.
🥐Croissants|pastry,patisserie|We weighed the two halves to settle an argument.
🍎Apple picking|orchard,apples|We filled two baskets to exactly the same weight.
🍉Watermelon|summer fruit|You insisted we split the last slice fairly.
🪨Pebbles|rock stacking,stones|We built a little tower that lasted until the tide came in.
📦Moving in|first apartment,new apartment|We balanced a mattress on top of the smallest car.
🏋️Gym|weightlifting,workout|You added one plate when I said I was ready.
🥇Medals|trophy,competition|We tied for first and both got a medal.
🧺Market|farmers market,fruit stand|We bought exactly a kilo of peaches by guessing.
@lights|Toggle lights
🌉Bridge|golden gate|The lights came on halfway across the bridge.
🏙️Skyline|city lights,skyscraper|We tried to find our window from across the river.
🎄Christmas tree|xmas,holiday lights|You untangled the lights while I pretended to help.
🕯️Candlelight|candles,power outage|We ate cereal by candlelight during the blackout.
🏕️Campsite|camping tent|Your tent glowed like a little paper lantern.
🌌Aurora|northern lights,iceland|The sky turned green just as we were giving up.
💡Light show|neon,light festival|You found the one street where every sign was pink.
🎆Fireworks|new year,sparklers|We lit our sparklers together at midnight.
🏠First home|new house,housewarming|We turned on every light before we unpacked.
🪩Disco|dance floor,club night|You danced until they switched the lights back on.
🪔Diwali|Deepavali|We lined the whole balcony with little lamps.
@trace|Remember a path
👣Footprints|footsteps|We followed our own footprints back before the snow melted.
🐾Puppy walk|dog walk,walk the dog|You let our puppy choose every turn on Sunday mornings.
💃Waltz|dance lesson,ballroom,tango|You drew the steps on the kitchen floor.
🏂Snowboard|snowboarding|I followed your tracks all the way down.
🛼Roller skating|roller rink,rollerblading|We held hands for every corner of the rink.
🐎Horse ride|horseback,horses|I followed your horse through the lavender field.
🛹Skatepark|skateboard|You showed me the exact line to take down the ramp.
🥾Nature walk|forest walk,woodland|We followed little yellow markers through the trees.
🌊Tide pools|rock pools|You showed me which rocks were safe to step on.
🦀Crabbing|crab|We followed a crab sideways until we both fell over.
🐢Turtle trail|sea turtle,turtles|We watched tiny tracks disappear into the sea.
@slide|Slide tiles
🧩Jigsaw|puzzle night,puzzles|We found the last piece under your mug.
🖼️Gallery|art museum,painting,exhibit|We spent an hour arguing about which way was up.
📷Snapshot|photography,camera|We printed our blurry first photo anyway.
🏯Temple|shrine|We pieced together a map of the temple grounds.
🪟Window seat|window view|You took nine pictures of the view through the glass.
🏔️Alps|switzerland,mountains|We made a panorama from two different cameras.
🧱Building blocks|lego,bricks|We rebuilt the crooked wall three times.
🏛️Museum|history museum,ruins|You reconstructed a whole vase in the kids’ room.
📮Postcards|postcard collection|We lined up all the places we had been.
🧵Quilt|sewing,patchwork|You stitched a little square from my old shirt.
🧊Frozen lake|ice skating,ice rink|We slid in tiny squares until we could skate straight.
@count|Count the icons
🌠Meteor shower|shooting stars,shooting star|We lost count after the sky lit up twice in a row.
🐬Dolphins|dolphin|We counted fins from the hotel balcony.
🐳Whale watching|whales|You spotted three tails before I saw one.
🦢Swans|swan|We counted swans from our bench every Sunday.
🐚Seashells|shell collecting|You kept a shell for every day of the trip.
🎈Balloons|balloon|You filled our room with balloons before I woke up.
🧁Cupcakes|cupcake|We counted the cupcakes twice and still ate an extra one.
🐟Koi pond|koi,goldfish|You gave every orange fish a name.
🌻Sunflowers|sunflower field|We tried to count all the flowers taller than you.
🕊️Pigeons|pigeon,birdwatching|You counted birds while I guarded the sandwich.
🦌Deer|reindeer|We sat quietly counting deer in the clearing.
@sort|Sort into bins
♻️Beach cleanup|recycling,cleanup|We sorted bottles until the sun went down.
🍬Candy shop|sweets,gummies|We sorted the candy and traded all the red ones.
🃏Card night|card game,poker|We sorted the deck and discovered two extra queens.
📚Bookshop|bookstore,books|We split the pile into yours and mine.
🧸Toys|stuffed animals,plushies|We sorted the toys and kept the lopsided bear.
🍒Cherries|cherry picking|You picked out the ripest cherries for me.
☕Tea time|afternoon tea,teacup|I still remember which cup was yours.
🎁Presents|gift exchange,wrapping gifts|We mixed up the parcels and had to redo the bows.
🧤Mittens|gloves|You sorted all the gloves until we had two matching pairs.
💿Records|vinyl,record shop|We sorted your records into rainy days and road trips.
🪙Coins|coin collection,piggy bank|We emptied our change jars to pay for a day out.
@code|Crack the code
🔐Love lock|padlock,combination lock|We set the lock to a date only we knew.
🚪Escape room|escape game|You solved the final code with two seconds left.
🏨Hotel room|room number,hotel|We forgot the room number and tried every floor.
🧳Luggage lock|lost luggage|You guessed the suitcase code before I did.
📞Phone number|first call,phone call|You wrote your number on the back of my hand.
🛎️Check-in|check in,reception desk|They gave us the same room as last time.
🎟️Tickets|ticket number,seat number|We swapped seats to sit beside each other.
💍Proposal|engaged,engagement,proposed|You hid the ring inside a little combination box.
📅Anniversary|wedding date|You put our date into every puzzle that night.
🏦Vault|safe deposit|Our secret vault was a tin under the bed.
📫Mailbox|mail box,postal code|We still remember the number on our first mailbox.
@target|Tap moving targets
🫧Bubbles|bubble wand|We raced to pop the biggest bubble.
🪰Fireflies|firefly,lightning bugs|We pointed at every little flash in the grass.
🎯Darts|dartboard|You hit the bullseye with your eyes closed.
🏹Archery|bow and arrow|My first arrow landed on your target.
🕹️Arcade|whack a mole|You spent all your tokens on the same machine.
🎣Fishing|caught a fish|You got a bite the moment I looked away.
📸Paparazzi|candid photos,selfies|We kept trying to catch each other smiling.
🐹Hamster|hamsters|Our hamster kept popping out of the tiny tunnels.
🐸Frog pond|frogs|We watched a frog jump from pad to pad.
🪁Kite|kite flying|You chased the kite across the entire park.
🍿Popcorn|pop corn|We tried to catch the kernels as the lid came off.
@pour|Fill to the line
🫖Tea ceremony|matcha,green tea|You taught me exactly how much water to add.
🥤Lemonade|lemon juice|You poured just enough to make the sour face go away.
🧋Smoothie|milkshake|We measured the mango with our eyes closed.
🥛Hot chocolate|cocoa|We left just enough room for marshmallows.
🌱Plant care|houseplant,watering plants|You drew a line on the watering can so I wouldn’t drown it.
🧇Waffle iron|waffle maker|We learned the hard way how much batter fits.
🥣Soup|hot pot,stew|You filled my bowl before you filled yours.
🛁Bathtub|bubble bath|We almost flooded the bathroom with bubbles.
🏺Pottery|ceramics,clay|You showed me how much glaze to pour.
🧴Perfume|fragrance|We mixed a tiny bottle of our own scent.
🥥Coconut|coconut water|We poured one coconut into two little cups.
@path|Connect the dots
✏️Sketch|drawing,sketching|You drew me in one line without looking down.
🪡Embroidery|needlepoint,cross stitch|We stitched our initials on the corner.
🗺️World map|bucket list,travel map|We drew a line between every city we wanted to visit.
🛰️Long distance|long-distance,time zones|We traced the miles between our two windows.
🌐Online date|video call,facetime|We connected from opposite ends of the world.
🛫Layover|connecting flight,stopover|We drew our route on a napkin at the gate.
🎨Art class|paint night,watercolor|We joined our drawings into one long picture.
🦕Dinosaur|fossil|You connected the little bones before I read the sign.
🐝Honeybee|beehive,bees|We traced a bee from blossom to blossom.
🌈Rainbow|double rainbow|You traced the arc on a foggy window.
🧶Knitting|crochet,yarn|We followed the loose thread across the room.
@match|Find complements
🔑Lost keys|keys,keychain|You remembered the one pocket I never checked.
👟Sneakers|shoes,shoelaces|We wore matching sneakers by accident.
🧀Cheese board|cheese and crackers|You taught me which crackers went with which cheese.
🧂Seasoning|salt and pepper|You never passed the salt without the pepper.
☔Umbrellas|shared umbrella|We fit two people under one very small umbrella.
🎤Duet|sing together,open mic|You sang the high part so I could take the low one.
🐱Pet adoption|adopted,rescue shelter|We went in for one and came home with two.
🍫Chocolate box|chocolates,truffles|We swapped our favorites without saying a word.
🌙Goodnight|good night,bedtime|You sent a moon and I sent a sun.
🎭Costumes|cosplay,masquerade|We planned our matching outfits a year in advance.
🪥Toothbrush|bathroom shelf|You made room for a second toothbrush.
@stack|Stack in order
🗼Tower|block tower,stacking|Our tower reached the height of the table.
🍦Gelato tower|triple scoop|You ordered three scoops and somehow saved all of them.
🥯Bagels|bagel|We stacked them on a wooden spoon to carry them home.
🧳Suitcases|moving boxes|We built a wall of luggage by the door.
🪵Campfire|bonfire,firewood|You stacked the logs exactly like your grandpa taught you.
🍽️Dishes|washing up,plates|We balanced every plate on one arm.
📖Library stack|library books,textbooks|You carried a pile of books taller than your chin.
🥞Pancake stack|stack of pancakes|We made a stack taller than the syrup bottle.
⛄Snowman|built a snowman|We rolled the biggest snowball first.
🧢Hats|caps|You tried on all the hats at once.
🪆Nesting dolls|matryoshka|We lined up the little dolls by height.
@rhythm|Keep the beat
🥁Drums|drumming,drummer|You taught me the beat on the dashboard.
🎹Piano lesson|piano keys|You tapped the rhythm on my wrist.
🎸Guitar solo|guitar lesson|We practiced the same four bars all night.
🎷Jazz|saxophone|We kept time with our feet under the table.
🎻Orchestra|violin,symphony|We tried to follow the conductor from the back row.
🎧Headphones|earbuds,spotify|We shared one pair of earbuds on the bus.
🎶Festival set|music festival,live music|We clapped in time with a thousand strangers.
🩰Ballet|recital|You counted me in from the wings.
💓Heartbeat|pulse|We tried to make our heartbeats match.
🏓Table tennis|ping pong|We kept the rally going to the beat of the radio.
👏Clapping game|handshake,high five|Our secret handshake always ended with three claps.
@pick|Choose a safe lane
🏎️Go-karts|go kart,karting,racing|You slipped past me on the last corner.
🚙Highway|roadtrip,freeway|We changed lanes three times for the right exit.
🏊Swimming|swim,pool|You waved from the next lane after every lap.
🏄Surfing|surf,waves|You showed me how to pick a wave.
⛵Sailing|sailboat|We steered around the little red buoys.
🏍️Motorcycle|motorbike|We took the coast road all the way down.
🛷Sledding|sled,toboggan|We steered between two snowbanks and landed laughing.
🎳Bowling|bowled|You picked the lucky lane by the broken vending machine.
⛳Mini golf|golf,putt|We waited for the windmill to turn before we putted.
🏈Touchdown|american football,super bowl|You found a gap where I only saw jerseys.
⚾Baseball|softball,home run|You pointed to the open side of the field.
`.trim().split('\n')){
 let [a,b,c]=line.split('|')
 if(a.startsWith('@')){group=a.slice(1);labels[group]=b;continue}
 let icon=Array.from(a)[0],title=a.slice(icon.length).replace(/^️/,'')
 themes.push([title,icon,group,title,[title,...b.split(',')].map(k=>k.toLowerCase()),null,c])
}
function rankGames(s){
 let q=s.toLowerCase().normalize('NFKC').replace(/[’]/g,"'").replace(/[-–]/g,' ')
 return themes.map((a,i)=>{
 let points=0
 if(i<30){
 let matches=q.matchAll(new RegExp(a[4].source,'gu'))
 for(let m of matches){let word=m[0];if(/[a-z]/.test(word)&&(/[a-z]/.test(q[m.index-1]||'')||!/^(s|ed|ing|y|es|ies|ball|ation|ated|uation|uate)?($|[^a-z])/.test(q.slice(m.index+word.length))))continue
 points=Math.max(points,word.length+5+(word.includes(' ')?9:0))}
 }else for(let term of a[4]){
 let k=term.replace(/-/g,' '),p=q.indexOf(k)
 if(p<0)continue
 if(/^[a-z]/.test(k)&&(/[a-z]/.test(q[p-1]||'')||!/^(s|es|ing|ed)?($|[^a-z])/.test(q.slice(p+k.length))))continue
 points=Math.max(points,4+k.length+(k.includes(' ')?12:0))}
 if(q.includes(a[1]))points+=17
 if(a[6].toLowerCase()===s.toLowerCase())points+=100
 if([7,17,22].includes(i))points*=.61
 return {i,points}
 }).filter(o=>o.points>0).sort((a,b)=>b.points-a.points)
}
function suggest(s){return rankGames(s)[0]?.i??28}
function hash(s){let n=0;for(let c of s)n=(31*n+c.codePointAt(0))>>>0;return n}
function wordOf(s){let words=s.match(/[\p{L}\p{N}]{3,10}/gu)||[];return words.sort((a,b)=>b.length-a.length)[0]||''}
function plan(s){let n=suggest(s);return n===28&&!wordOf(s)?29:n}

// Keep the stable numeric theme IDs for gifts sent before this release.
const originals={
 slideTin:['Cookie slide',[0,3,5,57,130,134,191],'Slide across a tray, pick up three treats and stop at the box.'],
 melody:['Neon duet',[12,98,206,208,209,210,212,213],'Play falling notes in time with the illuminated keys.'],
 starscape:['Untangle the sky',[13,90,118,174,176,182,183],'Move stars until no two threads cross.'],
 measure:['Perfect pour',[1,2,135,162,163,164,165,172],'Use two cups to measure an exact order.'],
 railway:['Track switch',[16,31,44,85,145,146,178],'Rotate the tracks to link two stations through the ticket.'],
 rally:['Racket rally',[23,155,215],'Aim your rebounds to break the glowing targets.'],
 arc:['Trick shot',[24,25,80,153,154,224,225,226],'Set a launch angle and power to land on a moving target.'],
 rescue:['Push puzzle',[20,21,53,97,106,158,159,190],'Push two crates onto their matching paw prints.'],
 bloom:['Petal chains',[10,54,56,125,126,166,181],'Link neighboring flowers to grow a bouquet.'],
 glide:['Night flight',[8,9,15,32,45,99,160,188,219,220,221,223],'Steer through gaps and collect the floating sparks.']
}
for(const [kind,[label,ids]] of Object.entries(originals)){
 labels[kind]=label
 for(const i of ids)themes[i][2]=kind
}
themes[207][2]='tune'
themes[227][2]='aim';themes[227][3]='hits'
const variants=['arc','rally','glide','starscape','melody','railway']
function lineUp(ids,pinned=[]){
 const kinds=ids.map((i,j)=>variants.includes(pinned[j])?pinned[j]:themes[i][2]), reserved=new Set(kinds), used=new Set(kinds.filter((_,i)=>pinned[i]))
 return kinds.map((kind,i)=>{
  if(pinned[i])return kind
  if(used.has(kind)){
   const alts=({
    slideTin:['rally','arc'],measure:['arc','rally'],recipe:['arc','rally'],pairs:['railway','starscape'],
    tune:['melody','rally'],melody:['rally','starscape'],catch:['glide','arc'],maze:['railway','starscape'],
    path:['starscape','railway'],words:['glide','starscape']
   }[kind]||[]).concat(['starscape','railway','rally','glide','melody','arc'])
   kind=alts.find(k=>!reserved.has(k)&&!used.has(k))
  }
  used.add(kind);return kind
 })
}

// Every mechanic is registered exactly once, including automatic substitutions.
const shelves={
 Arcade:['#141837','#573960','#ff9fa8','rally arc glide aim catch target pick stack'],
 Puzzles:['#10263e','#205367','#8fecd9','starscape railway rescue slideTin maze path lights slide code'],
 Memory:['#341d46','#6c436a','#ffbade','pairs trace match order odd count words'],
 Music:['#211646','#383b81','#c7c0ff','melody tune rhythm'],
 Workshop:['#342036','#744135','#ffcf80','bloom measure recipe sort balance pour align']
}
const family={}
for(let [key,v] of Object.entries(shelves))for(let kind of v[3].split(' ')){
 if(family[kind])throw Error('Duplicate collection')
 family[kind]=key
}
const remixes={
 maze:['Key quest','Explore the snowy maze. Collect both keys before you reach the gate.'],
 order:['Vanishing tiles','Memorize a shuffled sequence before it fades. Find the numbers in order.'],
 path:['One stroke','Trace the whole pattern without using any bridge twice.'],
 odd:['Mirror garden','Compare two gardens and find the changes in the right one.'],
 target:['Shooting gallery','Track moving targets and build a streak without hitting a decoy.'],
 recipe:['Midnight kitchen','Memorize each order and rebuild it from the ingredients.'],
 balance:['Balancing act','Move weights between two pans to level the beam.'],
 count:['Firefly watch','Watch the lights blink, then identify how many different ones lit up.'],
 sort:['Parcel shuffle','Use a spare tube to separate mixed stacks by color.'],
 code:['Secret combination','Crack a three-symbol lock using clues from your guesses.'],
 match:['Ribbon pairs','Trace matching ribbons across the board without crossing paths.'],
 stack:['Skyline stack','Drop moving floors onto the tower. Only the overlapping part stays.'],
 pick:['Midnight dash','Switch lanes to dodge roadblocks and collect five shining stars.']
}
for(let [key,[name]] of Object.entries(remixes))labels[key]=name
function sceneInfo(kind){return originals[kind]||remixes[kind]}

Object.assign(remixes,{
 stack:['Sky courier','Jump from island to island. Collect three parcels and bring them to the flag.'],
 catch:['Orchard rush','Move the basket to catch six falling items. Avoid the red crosses.'],
 aim:['Sunset swing','Watch the pitch. Swing when the ball reaches the striped zone.'],
 pairs:['Lost luggage','Open suitcases two at a time to match the four pairs.'],
 align:['Starlight lenses','Tune the three linked lenses until each star rests inside its ring.'],
 trace:['Echo path','Watch the glowing steps. Guide your pilot back along the same path.'],
 words:['Lost letters','Pick up the missing letters from your memory in order.'],
 tune:['Moonlit piano','Listen to each phrase, then play the same keys.'],
 rhythm:['Drum parade','Play the drum as the gold notes cross the star.'],
 lights:['Lamplighter','Light all nine lamps. Each switch also changes the neighboring lamps.'],
 slide:['Mosaic station','Move tiles into the empty space. Restore the map in order from 1 to 8.'],
 pour:['Barista shift','Press and hold to fill each cup. Allow for the last drops before letting go.']
})
originals.arc[0]='Sunset shootout'
originals.arc[2]='Line up three shots, from the free throw line to a moving hoop.'
originals.melody[0]='Moonlight duet'
originals.melody[2]='Play a four-key melody with a live piano accompaniment.'
for(let k of Object.keys(family))labels[k]=sceneInfo(k)[0]
