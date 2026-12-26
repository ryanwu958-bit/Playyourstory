// Static pages with real addresses: one per occasion, a not-found page, the
// sitemap and robots.txt. build-stories.mjs writes them beside the storefront.
// They load no game code, so they open quickly from a search result or a
// social app, then hand over to the editor at /#create.
//
// Every claim here must stay true of the product. Sample quotes come from the
// playable sample gifts in dist/flight-stories.js. Never add reviews, counts or
// customer names that are not real.
export const ORIGIN='https://playyourstory.org'
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')

// slug, art, sample: index into the sample gifts (0 birthday, 1 best friends,
// 2 anniversary, 3 long distance, 4 christmas).
export const pages=[
{slug:'christmas-gift',nav:'Christmas',art:'village',sample:4,
 title:'A Christmas gift you can make tonight · PlayYourStory',
 description:'Turn three memories into a little pixel game they play on Christmas morning. No shipping. Free to make and preview, $PRICE to send.',
 kicker:'A Christmas gift with no shipping date',
 h1:['A Christmas gift','made from your year together.'],
 lede:'Write three things you remember. Each one becomes a mini-game with the two of you in it, and your letter opens when they win all three. It is ready the same evening you start.',
 why:['Why it works for Christmas',[
  ['It arrives on time','There is nothing to post. Pay, and the link works straight away. Set an opening time and it shows a countdown until Christmas morning.'],
  ['It can go under the tree','Print the card with the two of you on the front and a code to scan. Slip it in an envelope or a stocking.'],
  ['It is about them, not about stuff','They play the night you forgot the sugar, the walk home with one mitten, the lights that tangled. Then they read what you wrote.']]],
 ideas:['Memories that suit a Christmas gift','One sentence is enough. Small and specific beats big and vague.',[
  'The first Christmas you spent together, and what went wrong with dinner.',
  'A tradition only your family has, and who started it.',
  'The present they pretended to like.',
  'The drive home through snow, and what was on the radio.',
  'The year the tree fell over.']],
 faqs:[
  ['Is it too late to send for Christmas?','No. Nothing is shipped. Most of the time goes on choosing your three memories and writing the letter. Once you pay, the gift link works immediately.'],
  ['Can it open on Christmas morning?','Yes. Choose an opening time after you buy. Until then the link shows a countdown, so you can send it early.'],
  ['Can I wrap it?','You can print a card with your two characters on the front and a code to scan. Put it in an envelope under the tree.'],
  ['Does it work for parents or grandparents?','Yes. It opens in a phone or computer browser with nothing to install. If a game is too hard they can choose Story only, read the memory and move on.']]},

{slug:'valentines-day-gift',nav:'Valentine’s Day',art:'paris',sample:2,
 title:'A Valentine’s Day gift made from your memories · PlayYourStory',
 description:'Skip the gas-station roses. Turn three memories into a pixel game about you two, with a love letter waiting at the end. $PRICE to send.',
 kicker:'For Valentine’s Day',
 h1:['A Valentine’s gift','only you could give.'],
 lede:'Three memories become three mini-games starring the two of you. When they win the last one, your letter opens. It takes one evening and it cannot be bought by anyone else.',
 why:['Why it works for Valentine’s Day',[
  ['It proves you were paying attention','Flowers say you remembered the date. A game about the cold coffee and the faces drawn in the foam says you remember them.'],
  ['The letter is the point','Most people never write one. Here it is the prize: three small wins, then your words.'],
  ['It suits any stage','Three months or thirty years. You choose the memories, so it is as light or as serious as you two are.']]],
 ideas:['Memories that suit a Valentine’s gift','Choose moments, not milestones. The small ones land hardest.',[
  'What you were both doing the minute before you first spoke.',
  'The first meal one of you cooked for the other.',
  'A song that only makes sense to you two.',
  'The worst date you ever had together, and why you stayed.',
  'The moment you knew.']],
 faqs:[
  ['When should I start?','Any time. Drafts save in your browser and previews are free. You pay only when you are ready to send, and you can set the gift to open on February 14.'],
  ['Is it only for couples?','No. People make them for friends, siblings and parents too. The characters and the letter are yours to write.'],
  ['Can I add our photos?','Yes. One photo for each memory and one for the letter. They appear after each game, and the player can tap to see them larger.'],
  ['What if I spot a typo after sending?','For 30 days after you buy you can change words, photos or games for free. The link stays the same.']]},

{slug:'anniversary-gift',nav:'Anniversary',art:'bay',sample:2,
 title:'An anniversary gift they can play · PlayYourStory',
 description:'A personalized anniversary gift: three of your memories become mini-games starring you both, with your letter at the end. Free to preview, $PRICE to send.',
 kicker:'For an anniversary',
 h1:['An anniversary gift','about the years, not the number.'],
 lede:'Pick three moments from your time together. Each becomes a small game with the two of you as the characters. Win all three and the letter opens.',
 why:['Why it works for an anniversary',[
  ['It is made of your history','The pressed flowers on page 42. Four notes on a piano. Nobody else has those, so nobody else can give this.'],
  ['It grows with you','Make one for the first year and another for the tenth. Each gift keeps its own link and an offline copy you can save.'],
  ['They can keep it','It is not used up in an evening. They can replay any memory from the letter page whenever they like.']]],
 ideas:['Memories that suit an anniversary','Try one from the start, one from the middle and one from last month.',[
  'The table, bench or doorway where it started.',
  'A trip where everything went wrong and you laughed anyway.',
  'Something they did for you that they think you never noticed.',
  'The first home you shared, and what was wrong with it.',
  'An ordinary Tuesday you would live again.']],
 faqs:[
  ['How long does it take to make?','Designing each game takes about 40 seconds. The rest is up to you: three memories and a letter. Most people finish in one sitting.'],
  ['Can I schedule it for the day?','Yes. After you buy, choose the minute it opens. Before then the link shows a countdown.'],
  ['Will the characters look like us?','Add a photo and two pixel characters are dressed to match: hair, glasses, beard, a favorite coat. You can change anything by hand.'],
  ['What does it cost?','Making and playing your draft is free. Sending it is a one-time $PRICE USD plus any tax. There is no subscription.']]},

{slug:'long-distance-gift',nav:'Long distance',art:'crosswind',sample:3,
 title:'A long-distance relationship gift that arrives instantly · PlayYourStory',
 description:'No customs forms, no shipping. Send a game made from three of your memories, with a letter at the end. It opens in their browser. $PRICE to send.',
 kicker:'For long distance',
 h1:['A long-distance gift','that crosses any border in a second.'],
 lede:'In the game, their character flies a balloon across the map to reach yours. Along the way they play three of your memories, and your letter is waiting when they land.',
 why:['Why it works across distance',[
  ['Nothing to ship','It is a link. It arrives in the same second in Seoul, Lagos or Toronto, with no customs form and no missed delivery.'],
  ['Time zones are handled','Choose the exact minute it opens. Send it while they sleep and let the countdown do the waiting.'],
  ['It is about being together','The platform you ran along. The rain on the old roof. The same stars from two cities. They play the moments you shared in person.']]],
 ideas:['Memories that suit a long-distance gift','The airport ones are good. The ordinary ones are better.',[
  'The last thing you did together before the flight.',
  'A call that went on until one of you fell asleep.',
  'Something you both did on the same night, far apart.',
  'The first five minutes after arrivals.',
  'The thing you will do first next time.']],
 faqs:[
  ['Does it work in their country?','It opens in any modern phone or computer browser. There is no app and no account for them to create.'],
  ['What currency do I pay in?','The price is $PRICE USD plus any tax. The checkout may show the amount in your local currency.'],
  ['Can we play it together on a call?','Yes. They can share their screen while they play, or you can open your own copy from My gifts and play along.'],
  ['Can I write in our own language?','Yes. Write your memories and letter in the language you share and the game keeps it.']]},

{slug:'birthday-gift',nav:'Birthday',art:'set-1',sample:0,
 title:'A personalized birthday gift they can play · PlayYourStory',
 description:'A birthday gift made from three memories: each becomes a mini-game starring you both, with your message at the end. Free to preview, $PRICE to send.',
 kicker:'For a birthday',
 h1:['A birthday gift','that could only be for them.'],
 lede:'Three memories you share become three mini-games with both of you in them. They win all three and your birthday letter opens.',
 why:['Why it works for a birthday',[
  ['It is not another object','No size to guess, nothing to return. Just the night the court lights went out and the shot still went in.'],
  ['It suits anyone','A partner, a best friend, a sister, a dad. You write the memories and the letter, so the tone is yours.'],
  ['It is ready today','If the birthday is tomorrow, you still have time. Nothing is shipped.']]],
 ideas:['Memories that suit a birthday gift','Think of the stories you two always end up telling.',[
  'A birthday of theirs that did not go to plan.',
  'The game you still argue about who won.',
  'A thing they taught you without meaning to.',
  'The cake with no candles.',
  'The trip you keep saying you will repeat.']],
 faqs:[
  ['Can a group make one together?','One person builds it, but the memories can come from everyone. Collect three stories from the group and sign the letter from all of you.'],
  ['Can it open at midnight on their birthday?','Yes. Pick the opening minute after you buy. The link shows a countdown until then.'],
  ['Are the games hard?','They are short and forgiving. A run that goes badly restarts a little easier, and Story only lets them read the memory and move on.'],
  ['Is there a charge to try it?','No. Create and play your whole draft for free. Sending it costs a one-time $PRICE USD plus any tax.']]},

{slug:'gift-for-girlfriend',nav:'For her',art:'a0-0',sample:2,
 title:'A thoughtful gift for your girlfriend · PlayYourStory',
 description:'She has enough candles. Give her a little game made from three memories of you two, with a letter she unlocks at the end. $PRICE to send.',
 kicker:'A gift for her',
 h1:['A gift for her','that shows you remember.'],
 lede:'Tell it three moments in a sentence each. It builds three mini-games with the two of you as the characters. She plays them, and then she reads your letter.',
 why:['Why she will keep it',[
  ['It is specific','Not jewelry in general. The coffee that went cold while she drew faces in the foam. Specific is what thoughtful means.'],
  ['It took you an evening, and it shows','You chose the memories, the world, the outfits and the words. She will notice every choice.'],
  ['She can come back to it','The gift keeps its link, and she can save an offline copy that works without the site.']]],
 ideas:['Where to start','If you are stuck, the editor offers openers like these.',[
  'We got lost.',
  'We couldn’t stop laughing.',
  'Something you did for me.',
  'A quiet night.',
  'Something we ate.']],
 faqs:[
  ['I am not a good writer. Does that matter?','No. A plain sentence works: where you were and what happened. Writing help can polish a memory or suggest a detail, and you approve every word.'],
  ['Will it look like us?','Add a photo and the two characters are dressed to match. You can change hair, glasses, coat and more by hand.'],
  ['Who can see what I write?','Your photos and letter stay in your browser until checkout, then are encrypted before they are stored. Only someone with the full gift link can open them.'],
  ['What if she does not play games?','The games are one-finger simple and take under a minute each. She can also choose Story only and go straight to the memories and the letter.']]},

{slug:'gift-for-boyfriend',nav:'For him',art:'set-0',sample:0,
 title:'A gift for your boyfriend that is not a wallet · PlayYourStory',
 description:'Make him a small game out of three memories of you two. He plays as himself, you are in it, and your letter opens at the end. $PRICE to send.',
 kicker:'A gift for him',
 h1:['A gift for him','he will not see coming.'],
 lede:'Three memories become three mini-games, like a last shot at dusk or a walk home under one umbrella. He plays as himself, wins all three and your letter opens.',
 why:['Why it lands',[
  ['He gets to play it','It is a gift with something to do. Three quick games, a score and stars to beat on a replay.'],
  ['It says the thing','The letter at the end does the talking, and he has earned it by the time he reads it.'],
  ['It is yours alone','You let him take one more shot after the lights went out. Nobody sells that in a shop.']]],
 ideas:['Memories that make good games','Anything with a little action in it.',[
  'A match, race or bet one of you lost badly.',
  'The first thing you cooked together.',
  'A road trip, a wrong turn and who was navigating.',
  'The night you stayed up far too late.',
  'The moment he made you laugh when you did not want to.']],
 faqs:[
  ['What kind of games are they?','Short arcade-style games: shooting hoops, catching, dodging, keeping time. Each is drawn around your memory and lasts about a minute.'],
  ['Does he need a console or an app?','No. It opens from a link in a phone or computer browser.'],
  ['Can I try before paying?','Yes. Build the whole gift and play it yourself for free. You pay $PRICE USD plus any tax only to send it.'],
  ['Can I change it after sending?','For 30 days you can change words, photos or games for free, on the same link.']]},

{slug:'best-friend-gift',nav:'Best friend',art:'kitten-loft',sample:1,
 title:'A best friend gift made from your inside jokes · PlayYourStory',
 description:'Turn three stories only you two understand into a little pixel game, with a note at the end. Free to make and preview, $PRICE to send.',
 kicker:'For a best friend',
 h1:['A best friend gift','made of inside jokes.'],
 lede:'Three stories nobody else would get become three mini-games with both of you in them. At the end they open your note.',
 why:['Why it works for a friend',[
  ['It is not romantic unless you make it so','You write every word. The bike ride you got lost on and called a tour is a perfect memory.'],
  ['It is funny','Choose how each game should feel: funny, exciting or quiet. A cat named Map belongs in a funny one.'],
  ['It is a keepsake of the friendship','Years on, the link and the offline copy still open the same three stories.']]],
 ideas:['Memories that suit a friend','Start with the story you two tell at every party.',[
  'The trip where you got completely lost.',
  'A dare that went too far.',
  'The class, job or flat where you met.',
  'Food that was a mistake.',
  'The night you still cannot explain to anyone else.']],
 faqs:[
  ['Is this only for couples?','No. The site talks about “you two”, and that can be any two people. Friends, siblings, a parent and child.'],
  ['Can I include a pet?','Yes. You can add a pet companion and a keepsake that appear alongside the two characters.'],
  ['Can I send it to a friend abroad?','Yes. It is a link, so it arrives instantly anywhere, and you can set the minute it opens.'],
  ['What does it cost?','Free to make and preview. $PRICE USD plus any tax to send. One payment, no subscription.']]},

{slug:'last-minute-gift',nav:'Last minute',art:'singapore',sample:4,
 title:'A last-minute gift that does not look last-minute · PlayYourStory',
 description:'Forgot? Make a personal gift in one sitting: three memories become a pixel game with your letter at the end. Sent by link the moment you pay. $PRICE.',
 kicker:'Ready today',
 h1:['A last-minute gift','that looks like you planned it.'],
 lede:'Nothing ships. Write three memories, let each become a mini-game, add a letter and send the link. It works the moment you pay.',
 why:['Why it saves the day',[
  ['Delivered in seconds','The gift is a private link. Send it by message, or print the card and hand it over.'],
  ['Personal, not panicked','A gift card says you ran out of time. Three true memories and a letter say the opposite.'],
  ['You can test it first','Play every game yourself before paying. If one misses the point, redesign it.']]],
 ideas:['The fast way through','You can finish in one sitting if you start with the memories.',[
  'Write one sentence for each of three moments before you open the editor.',
  'Add a photo of you both so the characters match.',
  'Let each game design itself. It takes about 40 seconds.',
  'Write the letter last. Four honest lines are plenty.',
  'Pay, then send the link or print the card.']],
 faqs:[
  ['How fast can I really do this?','Each game takes about 40 seconds to design. The rest is your typing. With three memories in mind you can be done in one sitting.'],
  ['How do I hand it over?','Send the private link in a message, or print the card with a code to scan and put it in an envelope.'],
  ['What if I made a mistake in the rush?','Fix it for free. For 30 days you can change words, photos or games and the link stays the same.'],
  ['Can I get a refund?','If the gift has not been opened, you can get a full refund within 14 days. See the refund policy on the site.']]},

{slug:'personalized-game-gift',nav:'Custom game gift',art:'a0-1',sample:1,
 title:'A personalized video game gift, made in an evening · PlayYourStory',
 description:'Custom games used to mean hiring a developer. Make one yourself from three memories, starring you both, for $PRICE. Free to preview.',
 kicker:'A custom game without hiring a developer',
 h1:['A personalized game','starring the two of you.'],
 lede:'Describe three memories. Each one is turned into a playable pixel mini-game with your two characters, set in a world you choose. Your letter is the final reward.',
 why:['What makes it different',[
  ['You make it yourself, the same day','A commissioned game takes a developer and days of back and forth. This takes one sitting and you see every game before you pay.'],
  ['Each game is drawn from your words','A memory about one tiny umbrella in the rain becomes a game about one tiny umbrella in the rain, not a stock level with your name on it.'],
  ['It plays anywhere','No download, no console, no account. One link opens it in a phone or computer browser, and an offline copy keeps it safe.']]],
 ideas:['What goes into a gift','Everything is optional except the three memories and the letter.',[
  'Two characters, matched from a photo or dressed by hand.',
  'One of six worlds, from a snowy village to a bay in blossom.',
  'Three memories, each with its own mini-game.',
  'A photo for each memory, shown after its game.',
  'A letter that opens when all three games are won.']],
 faqs:[
  ['How is a game made from a memory?','You write what happened. The editor picks the heart of it, chooses a game that fits, and stages it with your characters. You can ask for another design or pick a game by hand.'],
  ['How many games are there?','Every game is made for your memory. Its rules come from one of 40 tested games, and its place and its pieces are drawn new for what you wrote.'],
  ['Can I see an example first?','Yes. Play a full sample gift on the site, or type one memory on the home page and get a free preview game.'],
  ['What does it cost?','$PRICE USD plus any tax, once, when you send it. Making and previewing are free.']]},

{slug:'gift-for-wife',nav:'For your wife',art:'paris',sample:2,
 title:'A gift for your wife that took thought · PlayYourStory',
 description:'Turn three memories from your marriage into a small pixel game starring you both, with a letter she opens at the end. $PRICE to send.',
 kicker:'A gift for your wife',
 h1:['A gift for your wife','made from the years you share.'],
 lede:'Choose three moments from your life together. Each becomes a mini-game with the two of you in it. When she wins the third, your letter opens.',
 why:['Why it works after years together',[
  ['She has heard “I love you”','She has not heard which Tuesday you still think about. Three specific memories say more than a card ever does.'],
  ['You have the material','A first flat, a wrong turn on a road trip, the night a child finally slept. A long marriage is full of scenes worth staging.'],
  ['It gets you to write the letter','Most people mean to write one and never do. Here the letter is the prize at the end, so it gets written.']]],
 ideas:['Memories worth choosing','One from the early days, one from the hard middle, one from this year.',[
  'The day you moved in together, and what broke.',
  'Something she did that held the family together.',
  'A holiday that went wrong in a way you still laugh about.',
  'An ordinary evening you would not trade.',
  'What you noticed about her the first time you met.']],
 faqs:[
  ['Can I include the children or a pet?','The two characters are you and her. You can add a pet companion, and you can mention anyone you like in the memories and the letter.'],
  ['Will she manage the games?','Yes. They are short and forgiving, and Story only lets her read each memory and go straight on to the letter.'],
  ['Can it open on our anniversary?','Yes. After you buy, choose the minute it opens. Before then the link shows a countdown.'],
  ['What does it cost?','Making and previewing are free. Sending it is a one-time $PRICE USD plus any tax.']]},

{slug:'gift-for-husband',nav:'For your husband',art:'a0-1',sample:2,
 title:'A gift for your husband he has not got already · PlayYourStory',
 description:'He buys what he wants. Give him what he cannot buy: a little game made from three memories of you two, with your letter at the end. $PRICE.',
 kicker:'A gift for your husband',
 h1:['A gift for your husband','that he could not buy himself.'],
 lede:'Three memories from your marriage become three mini-games with both of you as the characters. He plays them, and then he reads your letter.',
 why:['Why it works for him',[
  ['He is hard to shop for','Anything he wanted he already ordered. A game about the two of you is not in any shop.'],
  ['He gets to play','Three quick games with a score and stars. It is a gift he does something with, on his phone, in five minutes.'],
  ['The letter says what goes unsaid','After years together the big things get said less often. The last screen is where you say them.']]],
 ideas:['Memories that make good games','Pick the ones he tells differently from you.',[
  'The trip where the car, the tent or the map let you down.',
  'A project around the house that took three times as long.',
  'The first meal he cooked for you.',
  'A game or a bet he still claims he won.',
  'The night you both stayed up with a new baby or a new puppy.']],
 faqs:[
  ['He is not sentimental. Will he like it?','The games come first and they are fun on their own. The sentiment is in the letter, which he opens after he has won.'],
  ['Does he need to install anything?','No. One link opens it in the browser on his phone or computer.'],
  ['Can I make the characters look like us?','Yes. Add a photo and the two characters are dressed to match, or set hair, beard, glasses and coat by hand.'],
  ['Can I fix something after sending it?','For 30 days you can change words, photos or games for free, on the same link.']]},

{slug:'gift-for-mom',nav:'For Mom',art:'kitten-loft',sample:1,
 title:'A gift for Mom made from your memories of her · PlayYourStory',
 description:'A gift for your mom that is not flowers: three memories of the two of you become a small game, and your letter opens at the end. $PRICE to send.',
 kicker:'A gift for your mom',
 h1:['A gift for Mom','made from what she did for you.'],
 lede:'Write three things you remember doing with her. Each becomes a mini-game with the two of you in it. When she finishes, she reads your letter.',
 why:['Why it works for a mother',[
  ['She kept everything you made','The drawings, the cards, the clay bowl. This is the grown-up version, and it is still made by you.'],
  ['It tells her what you remember','She may not know which afternoons stayed with you. Naming three of them is the gift.'],
  ['It is easy for her to open','A link or a printed card to scan. It opens in her phone’s browser, and Story only skips the games if she prefers.']]],
 ideas:['Memories worth choosing','The small routines often mean the most.',[
  'What she cooked when you were ill.',
  'A drive to school, practice or lessons, and what you talked about.',
  'The time she covered for you.',
  'Something she taught you that you now do without thinking.',
  'A holiday morning in the house you grew up in.']],
 faqs:[
  ['Is this only for couples?','No. The two characters can be any two people. Here they are you and your mom.'],
  ['My mom is not good with technology. Will it work?','It opens from one link with nothing to install. If a game is too fiddly she can choose Story only and read the memories and the letter.'],
  ['Can my siblings and I make one together?','One person builds it, but the memories can come from all of you. Sign the letter from everyone.'],
  ['Can it arrive on Mother’s Day or her birthday?','Yes. After you buy, set the minute it opens, or print the card and hand it to her.']]},

{slug:'gift-for-dad',nav:'For Dad',art:'set-0',sample:0,
 title:'A gift for Dad that is not another tie · PlayYourStory',
 description:'Turn three memories of you and your dad into a small game he can play, with a letter from you at the end. Free to preview, $PRICE to send.',
 kicker:'A gift for your dad',
 h1:['A gift for Dad','about the time he spent with you.'],
 lede:'Three memories of the two of you become three mini-games. He plays as himself, you are in it, and your letter opens when he wins.',
 why:['Why it works for a father',[
  ['He says he needs nothing','So give him a memory instead: the last shot after the court lights went out, and the rematch he is still owed.'],
  ['It says thank you without a speech','Some things are easier to write than to say across a table. The letter waits until he has finished playing.'],
  ['He will show it to people','It is a game with him in it. Expect it to be passed around at the next family dinner.']]],
 ideas:['Memories worth choosing','Think of what he taught you by doing it next to you.',[
  'Learning to ride a bike, drive a car or cast a line.',
  'A match you watched together, and how it ended.',
  'A repair you “helped” with.',
  'The longest drive you ever took together.',
  'The advice you ignored and later used.']],
 faqs:[
  ['Is there a sample made for a dad?','Yes. The sample gift on this page was written for a dad. Play it to see how it reads.'],
  ['Can it be ready for Father’s Day or his birthday?','Yes. Nothing is shipped. Send the link, or print the card, and choose the minute it opens.'],
  ['Does he need an account or an app?','No. He opens one link in a browser.'],
  ['What does it cost?','Free to make and preview. A one-time $PRICE USD plus any tax to send it.']]}
]

const steps=[
 ['Start with a memory','A sentence is enough. Add a photo if you like.'],
 ['Make it playable','A game is designed from each memory. Play it before you send it.'],
 ['Seal it with a letter','When all three games are won, your letter opens.']]
const givings=[
 ['Print the card','A card with the two of you on the front and a code to scan.'],
 ['Choose the moment','Send the link early. It shows a countdown and opens at the minute you pick.'],
 ['Fix it for free','Change words, photos or games for 30 days. Same link.']]
// Covers of three built-in games, captured from the player. Ids match /#game/<id>.
const games=[
 [0,'hoops','Last light hoops','Hold to build power, then release to shoot.'],
 [51,'duet','Moonlight Duet','Play the matching key as each note crosses gold.'],
 [103,'umbrella','Room for two','Slide the umbrella and keep you both dry.']]
// Quotes from the playable sample gifts, in dist/flight-stories.js order.
const samples=[
 ['One last game','You let me take one more shot after the court lights went out. It went in. You still owe me a rematch.'],
 ['The scenic route','We got lost on our bikes and decided to call it a tour.'],
 ['Our table for two','Our coffee went cold. You kept drawing little faces in the foam.'],
 ['Same night sky','The train pulled away. You ran alongside my window until you ran out of platform.'],
 ['Midnight in the village','We forgot the sugar in the cookies. You called them crackers and found some cheese.']]

export const pagesCSS=`@font-face{font-family:Story;src:url(/fonts/Fraunces_700Bold.ttf);font-weight:700;font-display:swap}
@font-face{font-family:Story;src:url(/fonts/Fraunces_700Bold_Italic.ttf);font-weight:700;font-style:italic;font-display:swap}
@font-face{font-family:DM;src:url(/fonts/DMSans_400Regular.ttf);font-display:swap}
@font-face{font-family:DM;src:url(/fonts/DMSans_700Bold.ttf);font-weight:700;font-display:swap}
:root{--ink:#401f31;--red:#c3304a;--line:#e9d6cf;--cream:#fffaf3;--green:#16574c}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--cream);color:var(--ink);font:17px/1.55 DM,system-ui,Arial,sans-serif}
a{color:inherit}
h1,h2,h3,.brand{font-family:Story,Georgia,serif;font-weight:700;letter-spacing:-.03em;line-height:1.08;margin:0}
h2{font-size:clamp(30px,4.6vw,44px)}
h3{font-size:22px;letter-spacing:-.02em}
em{font-style:italic;color:var(--red)}
p{margin:0;color:#6a4b55}
.wrap{width:min(1100px,88%);margin:0 auto}
header{background:#fff8f1;border-bottom:1px solid var(--line)}
header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:72px}
.brand{display:inline-flex;align-items:center;gap:10px;font-size:25px;text-decoration:none}
.heart{width:32px;height:28px;background:#ec4863;box-shadow:inset 0 -7px #bf2542;flex:none;clip-path:polygon(0 14%,14% 14%,14% 0,42% 0,42% 14%,57% 14%,57% 0,86% 0,86% 14%,100% 14%,100% 56%,86% 56%,86% 70%,72% 70%,72% 84%,58% 84%,58% 100%,42% 100%,42% 84%,28% 84%,28% 70%,14% 70%,14% 56%,0 56%)}
.heart:before{content:'';display:block;width:5px;height:5px;background:#ffd7be;margin:6px}
header nav{display:flex;align-items:center;gap:26px;font-weight:700;font-size:15px}
header nav a{text-decoration:none}
header nav a:hover,footer a:hover{color:var(--red)}
.shot{display:block;text-decoration:none;padding:14px 14px 20px}
.shot img{display:block;width:100%;height:auto;border-radius:10px;image-rendering:pixelated;margin-bottom:14px}
.shot span{display:inline-block;margin-top:10px;font-weight:700;color:var(--red)}
.shot:hover{border-color:var(--red)}
.btn,.soft{white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:14px 26px;border-radius:40px;font-weight:700;text-decoration:none;text-align:center}
.btn{background:var(--red);color:#fff;box-shadow:0 3px #8f1f37}
.btn:hover{background:#ae243d}
.soft{background:#fffaf4;color:var(--ink);border:1.5px solid #6a3947;box-shadow:0 2px #572b3a}
.soft:hover{background:#ffe3dc}
.btn.small{min-height:44px;padding:9px 20px;font-size:15px}
.hero{position:relative;color:#fff;background:#3a1836 center/cover no-repeat;image-rendering:auto}
.hero:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#2e1030e8 0,#2e1030c2 38%,#2e103033 78%,#2e103000)}
.hero .wrap{position:relative;padding:clamp(54px,9vw,112px) 0 clamp(60px,9vw,118px)}
.hero .inner{max-width:640px}
.kicker{font-weight:700;font-size:13px;letter-spacing:.13em;text-transform:uppercase;color:#ffcdaa}
.hero h1{font-size:clamp(38px,6.4vw,68px);margin:14px 0 18px;color:#fffaf3}
.hero h1 em{display:block;color:#ffaab4}
.hero p{color:#ffece2;font-size:clamp(17px,2vw,20px);max-width:560px}
.buttons{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.price{display:inline-block;margin-top:18px;padding:6px 14px;border-radius:30px;background:#fff8f1;color:var(--ink);font-weight:700;font-size:14px}
section{padding:clamp(48px,7vw,84px) 0}
section.tint{background:#fff0ec}
section.green{background:var(--green);color:#fff8ef}
section.green h2,section.green h3{color:#fff8ef}
section.green p{color:#d9ece4}
.lead{max-width:640px;margin-top:12px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:34px}
.card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:24px;box-shadow:0 3px #edd6bc}
.card p{margin-top:8px}
section.green .card{background:#1d6a5c;border-color:#2b7d6e;box-shadow:none}
.num{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;border:1.5px dashed currentColor;font-weight:700;margin-bottom:12px}
.quote{display:grid;grid-template-columns:1.1fr 1fr;gap:34px;align-items:center}
.quote blockquote{margin:0;font:italic 700 clamp(24px,3.4vw,34px)/1.25 Story,Georgia,serif;letter-spacing:-.02em;color:var(--ink)}
.quote small{display:block;margin-top:14px;font-size:14px;color:#785264}
.quote .side p{margin-bottom:18px}
ul.ideas{margin:26px 0 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(2,1fr);gap:12px 22px}
ul.ideas li{padding:14px 18px;border-radius:14px;background:#fff;border:1px dashed #d9b9a8;color:#59343f}
details{border-bottom:1px solid var(--line)}
summary{cursor:pointer;font-weight:700;padding:18px 0;list-style-position:outside}
details p{padding:0 0 18px}
.faq .list{max-width:760px;margin-top:18px}
.more{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.more a{padding:9px 16px;border-radius:30px;border:1.5px solid #d9b9a8;background:#fff;text-decoration:none;font-weight:700;font-size:15px}
.more a:hover{border-color:var(--red);color:var(--red)}
.end{text-align:center}
.end .buttons{justify-content:center}
footer{padding:240px 0 34px;font-size:15px;color:#f6e3cf;background:#2b1433 url(/pages/night-village.png) 70% 0/auto 228px repeat-x;image-rendering:pixelated}
footer .wrap{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px}
footer a,footer .brand{text-decoration:none;color:#fbe9d6}
footer a:hover{color:#ffd98a}
footer .brand{font-size:22px;margin-right:auto}
@media(max-width:899px){footer{padding-top:164px;background-size:auto 152px}}
.gift-art{display:block;width:144px;height:108px;margin:-6px 0 10px -6px;image-rendering:pixelated}
.adrift{display:block;width:104px;height:136px;margin:0 auto 26px;image-rendering:pixelated;animation:adrift 5s ease-in-out infinite}
@keyframes adrift{0%,100%{transform:translate(-14px,4px) rotate(-4deg)}50%{transform:translate(14px,-8px) rotate(4deg)}}
@media(prefers-reduced-motion:reduce){.adrift{animation:none}}
.lost{min-height:62vh;display:grid;place-items:center;text-align:center}
.lost h1{font-size:clamp(36px,6vw,58px);margin-bottom:14px}
.lost p{max-width:520px;margin:0 auto}
a:focus-visible,summary:focus-visible{outline:3px solid #f2a33c;outline-offset:3px}
@media(max-width:760px){
 header nav a:not(.btn){display:none}
 .brand{font-size:22px}
 .btn,.soft{white-space:normal}
 header .btn{white-space:nowrap}
 .grid,.quote,ul.ideas{grid-template-columns:1fr}
 .hero:before{background:linear-gradient(180deg,#2e1030d9 0,#2e1030b8 60%,#2e103066)}
 .buttons .btn,.buttons .soft{flex:1 1 100%}
}`

const icons=`<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#7e3550">`
const header=cta=>`<header><div class="wrap"><a class="brand" href="/"><i class="heart"></i>PlayYourStory</a>
<nav><a href="/#how">How it works</a><a href="/#demo">Play a sample</a><a href="/#faq">FAQ</a><a class="btn small" href="${cta}">Create a gift</a></nav></div></header>`
const footer=()=>`<footer><div class="wrap"><a class="brand" href="/"><i class="heart"></i>PlayYourStory</a><a href="/#games">Games</a><a href="/#gifts">My gifts</a><a href="/#help">Help</a><a href="/#refunds">Refunds</a><a href="/#terms">Terms</a><a href="/#privacy">Privacy</a><a href="mailto:support@playyourstory.org">support@playyourstory.org</a></div></footer>`
const json=o=>JSON.stringify(o).replace(/</g,'\\u003c')

export function renderPage(page,{price,css}){
 const fill=s=>s.replaceAll('$PRICE',price)
 const url=ORIGIN+'/'+page.slug
 const cta='/?from='+page.slug+'#create'
 const sample=samples[page.sample]
 const description=fill(page.description)
 const faqs=page.faqs.map(([q,a])=>[q,fill(a)])
 const data=[
  {'@context':'https://schema.org','@type':'Product',name:'PlayYourStory personalized game gift',
   description,image:ORIGIN+'/share.jpg',brand:{'@type':'Brand',name:'PlayYourStory'},
   offers:{'@type':'Offer',price:price.replace('$',''),priceCurrency:'USD',availability:'https://schema.org/InStock',url}},
  {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:'PlayYourStory',item:ORIGIN+'/'},
   {'@type':'ListItem',position:2,name:page.nav,item:url}]}]
 const others=pages.filter(p=>p!==page).map(p=>`<a href="/${p.slug}">${esc(p.nav)}</a>`).join('')
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:site_name" content="PlayYourStory">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(page.title.replace(' · PlayYourStory',''))}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${ORIGIN}/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Give them a game about you two. PlayYourStory.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${ORIGIN}/share.jpg">
${icons}
<link rel="preload" as="image" href="/pages/${page.art}-s.webp" media="(max-width:760px)" fetchpriority="high">
<link rel="preload" as="image" href="/pages/${page.art}.webp" media="(min-width:761px)" fetchpriority="high">
<link rel="stylesheet" href="/pages.css?v=${css}">
<style>.hero{background-image:url(/pages/${page.art}.webp)}@media(max-width:760px){.hero{background-image:url(/pages/${page.art}-s.webp)}}</style>
${data.map(d=>'<script type="application/ld+json">'+json(d)+'</script>').join('\n')}
</head>
<body>
${header(cta)}
<main>
<div class="hero"><div class="wrap"><div class="inner">
<div class="kicker">${esc(page.kicker)}</div>
<h1>${esc(page.h1[0])} <em>${esc(page.h1[1])}</em></h1>
<p>${esc(page.lede)}</p>
<div class="buttons"><a class="btn" href="${cta}">Create your gift</a><a class="soft" href="/?from=${page.slug}#sample/${page.sample}">Play a sample gift</a></div>
<div class="price">Free to make and preview · ${price} USD to send</div>
</div></div></div>

<section><div class="wrap">
<h2>${esc(page.why[0])}</h2>
<div class="grid">${page.why[1].map(([h,p])=>`<div class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
</div></section>

<section class="green"><div class="wrap">
<h2>How it works</h2>
<div class="grid">${steps.map(([h,p],i)=>`<div class="card"><span class="num">${i+1}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
</div></section>

<section><div class="wrap">
<h2>What they <em>play</em></h2>
<p class="lead">Three of the built-in games. Yours are designed around your own memories, with your two characters in them.</p>
<div class="grid shots">${games.map(([id,file,name,how])=>`<a class="card shot" href="/?from=${page.slug}#game/${id}"><img src="/pages/game-${file}.webp" width="715" height="429" loading="lazy" alt="${name}, one of the mini-games"><h3>${name}</h3><p>${how}</p><span>Play it</span></a>`).join('')}</div>
</div></section>

<section class="tint"><div class="wrap quote">
<div><blockquote>“${esc(sample[1])}”</blockquote><small>One memory from “${esc(sample[0])}”, a sample gift you can play. The people in it are fictional.</small></div>
<div class="side"><h2>A sentence becomes a <em>game</em></h2><p class="lead">That one line is enough to design a mini-game from. Play the sample to see how three memories and a letter fit together.</p><div class="buttons"><a class="soft" href="/?from=${page.slug}#sample/${page.sample}">Play this sample</a></div></div>
</div></section>

<section><div class="wrap">
<h2>${esc(page.ideas[0])}</h2>
<p class="lead">${esc(page.ideas[1])}</p>
<ul class="ideas">${page.ideas[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
</div></section>

<section class="tint"><div class="wrap">
<h2>Give it like a <em>real gift</em></h2>
<div class="grid">${givings.map(([h,p],i)=>`<div class="card"><img class="gift-art" src="/pages/gift-${['card','moment','fix'][i]}.png" width="144" height="108" alt="" loading="lazy"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
<p class="lead" style="margin-top:26px">Not opened yet? Full refund within 14 days. <a href="/#refunds">Refund policy</a></p>
</div></section>

<section><div class="wrap faq">
<h2>Good to <em>know</em></h2>
<div class="list">${faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>

<section class="tint end"><div class="wrap">
<h2>Three memories. <em>One game made just for them.</em></h2>
<div class="buttons"><a class="btn" href="${cta}">Create your gift</a></div>
<div class="price">Free to make and preview · ${price} USD to send</div>
<h3 style="margin-top:44px">More occasions</h3>
<div class="more" style="justify-content:center">${others}</div>
</div></section>
</main>
${footer()}
</body>
</html>
`
}

export function renderNotFound({css}){
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Page not found · PlayYourStory</title>
${icons}
<link rel="stylesheet" href="/pages.css?v=${css}">
</head>
<body>
${header('/#create')}
<main><section class="lost"><div class="wrap">
<img class="adrift" src="/pages/balloon.png" width="104" height="136" alt="">
<h1>This page <em>drifted off course.</em></h1>
<p>The address may be mistyped or out of date. If you are opening a gift, use the whole link you were sent, including everything after <b>#open=</b>.</p>
<div class="buttons" style="justify-content:center"><a class="btn" href="/">Go to the home page</a><a class="soft" href="/#gifts">My gifts</a><a class="soft" href="/#help">Gift help</a></div>
</div></section></main>
${footer()}
</body>
</html>
`
}

export const occasionLinks=()=>pages.map(p=>`<a href="/${p.slug}">${esc(p.nav)}</a>`).join('')

export function sitemap(day){
 const urls=[ORIGIN+'/',...pages.map(p=>ORIGIN+'/'+p.slug)]
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  urls.map(u=>' <url><loc>'+u+'</loc><lastmod>'+day+'</lastmod></url>').join('\n')+'\n</urlset>\n'
}
// Gift pages stay crawlable so that message apps can fetch their preview.
// They carry noindex themselves.
export const robots=()=>'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: '+ORIGIN+'/sitemap.xml\n'
