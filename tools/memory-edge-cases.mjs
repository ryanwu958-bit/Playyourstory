// Synthetic memories created independently for the second offline audit.
// Each proposal is a human-authored input. The label stays out of the Worker.
const rows=[]
const add=(id,locale,memory,proposal,label)=>rows.push({id,locale,memory,proposal,label})
const prop=(mode,id,item,color,scene,source,extra={})=>({mode,id,item,color,scene,source,...extra})
const train=(vehicle,color,stage,source,travel,destination,beats,extra={})=>prop('journey',8,vehicle,color,stage,source,{journey:{travel,destination,beats,pursuer:null},...extra})
const vigil=(item,color,place,source,together,from,to,beats)=>prop('vigil',105,item,color,'home',source,{place,vigil:{together,from,to,beats}})
const rescue=(item,color,scene,source,cause,helper,event,reply,extra={})=>prop('recover',32,item,color,scene,source,{recovery:{cause,helper,event,reply},...extra})
const goal=(measure,expect,rationale)=>({measure,expect,rationale})

add('H01','en','At the boardwalk claw machine we spent our last coin trying for the pink cat. It slipped back into the pile. We went home empty-handed.',
 prop('claw',136,'cat','pink','arcade','pink cat',{trigger:'trying for the pink cat',place:'boardwalk'}),
 goal('prizes',0,'No prizes should leave the machine.'))
add('H02','en','We put a coin into the claw machine at the bowling alley. You won the green frog on the first try, our only prize.',
 prop('claw',136,'frog','green','arcade','green frog',{trigger:'You won the green frog',place:'bowling alley'}),
 goal('prizes',1,'Exactly one toy came out.'))
add('H03','en','We entered the fishing contest on the canal. Not a single fish bit all afternoon. We finished dead last.',
 prop('fish',85,'fish','blue','river','fish bit',{name:'fish',place:'canal'}),
 goal('landed',0,'The rod never brought up a fish.'))
add('H04','en','At the pond I caught exactly one little fish. You helped me unhook it and we let it swim away.',
 prop('fish',85,'fish','green','lake','little fish',{place:'pond'}),
 goal('landed',1,'One catch preceded a release.'))
add('H05','en','We spent all morning searching the bleachers for my watch after graduation. It never turned up.',
 prop('find',32,'watch','yellow','stadium','watch',{trigger:'searching the bleachers for my watch',place:'bleachers'}),
 goal('found',false,'It never turned up.'))
add('H06','es','Buscamos mis gafas rojas por todo el patio del colegio. Nunca las encontramos.',
 prop('find',32,'glasses','red','school','gafas rojas',{trigger:'Buscamos mis gafas rojas',place:'patio del colegio'}),
 goal('found',false,'Nunca las encontramos.'))
add('H07','fr','Après le concert, on a cherché ma clé dans le vestiaire. On ne l’a jamais retrouvée.',
 prop('find',32,'key','yellow','studio','clé',{trigger:'on a cherché ma clé',place:'vestiaire'}),
 goal('found',false,'On ne l’a jamais retrouvée.'))
add('H08','zh','在花市，我们找了半天那只黄色手套，最后也没找到。',
 prop('find',32,'mitten','yellow','market','黄色手套',{trigger:'找了半天那只黄色手套',place:'花市'}),
 goal('found',false,'最后也没找到。'))
add('H09','fr','À Lyon, on a couru pour attraper le dernier métro. Les portes se sont fermées. On l’a raté.',
 train('train','blue','station','dernier métro','run','métro',['À Lyon','Les portes fermées','On l’a raté'],{trigger:'on a couru',place:'Lyon'}),
 goal('transit',{outcome:'missed'},'The train departed without the couple.'))
add('H10','es','Tomamos el tren nocturno a Cádiz. Hablando, nos pasamos dos paradas. Bajamos juntos.',
 train('train','blue','station','tren nocturno','train','Cádiz',['El tren nocturno','Dos paradas de más','Bajamos juntos'],{trigger:'Tomamos el tren',place:'Cádiz'}),
 goal('transit',{extra:2,alight:true},'Two stops too far, then both exit.'))
add('H11','en','You ran for bus 34 after choir rehearsal. The bus left without you, so you waved to the driver.',
 train('bus','red','busstop','bus 34','run','bus stop',['After rehearsal','You ran for bus 34','It left without you'],{trigger:'You ran for bus 34'}),
 goal('transit',{outcome:'missed',runner:'recipient',number:'34'},'Bus 34 left without the recipient.'))
add('H12','es','Tu gata Nube nos persiguió tres vueltas alrededor de la fuente. Terminamos sentados en el suelo.',
 train('cat','white','park','gata Nube','run','fuente',['Nube nos persiguió','Tres vueltas','En el suelo'],{trigger:'nos persiguió',place:'fuente',journey:{travel:'run',destination:'fuente',beats:['Nube nos persiguió','Tres vueltas','En el suelo'],pursuer:{look:'cat',who:'Nube',mood:'playful',source:'Nube nos persiguió'}}}),
 goal('chase',{animal:'cat',chaser:'pet',laps:3},'The cat pursued both people for three circuits.'))
add('H13','fr','Au marché de Noël, mon gant est tombé. Tu l’as ramassé pour moi.',
 rescue('mitten','red','market','gant','drop','recipient','mon gant est tombé','Tu l’as ramassé pour moi',{place:'marché de Noël'}),
 goal('rescue',{helper:'recipient',cause:'drop'},'The recipient picked up a dropped glove.'))
add('H14','es','Perdiste la entrada del concierto. Volví al coche y te la traje.',
 rescue('ticket','white','studio','entrada','lost','sender','Perdiste la entrada del concierto','Volví al coche y te la traje',{place:'concierto'}),
 goal('rescue',{helper:'sender',cause:'lost'},'The sender brought back a ticket.'))
add('H15','en','You saved the very last dumpling for me after my late shift. I ate it whole while you watched.',
 prop('share',76,'dumpling','white','diner','dumpling',{sharing:{kind:'save',who:'sender'},trigger:'You saved the very last dumpling for me'}),
 goal('singlePortion','sender','Only the sender ate.'))
add('H16','en','At the ice rink I split a chocolate bar into quarters. I gave you three pieces and kept just one for myself.',
 prop('share',76,'chocolate','brown','stadium','chocolate bar',{sharing:{kind:'larger',who:'recipient'},trigger:'I gave you three pieces',place:'ice rink'}),
 goal('ratio',[1,3],'The recipient received three quarters of the bar.'))
add('H17','en','In the greenhouse we made lemonade with just lemons, water and honey. You never added sugar.',
 prop('kitchen',74,'lemonade','yellow','garden','lemonade',{kitchen:{method:'mix',list:['lemon','water','honey']},place:'greenhouse'}),
 goal('ingredients',['honey','lemon','water'],'The selected ingredients exclude sugar.'))
add('H18','es','Durante las vacaciones regaste mis dos cactus de la cocina cada domingo.',
 prop('tend',167,'cactus','green','kitchen','cactus',{place:'cocina',count:2}),
 goal('pots',2,'The two cacti should stay two across watering rounds.'))
add('H19','en','At the used bookstore, you stacked exactly four blue books on the counter to reach the shelf.',
 prop('stack',193,'book','blue','library','blue books',{count:4,place:'used bookstore'}),
 goal('stacked',4,'The memorable platform consisted of four books.'))
add('H20','en','Both puppies escaped the garden. We herded the two dogs back through the gate and bolted it behind them.',
 prop('herd',88,'dog','brown','garden','two dogs',{count:2}),
 goal('penned',2,'Only two dogs passed through the gate.'))
add('H21','zh','运动会后我们在操场烤了两根玉米，没有烤肉。',
 prop('catalog',130,'corn','yellow','stadium','玉米',{move:'grill',setting:'grill',trigger:'烤了两根玉米',count:2,place:'操场'}),
 goal('menu',{item:'corn',count:2},'Two ears of corn were grilled without meat.'))
add('H22','en','After the funeral you sat next to me on the porch all night. My phone rang once. Neither of us spoke.',
 vigil('phone','blue','porch','phone','near','night','night',['you sat next to me on the porch all night','My phone rang once','Neither of us spoke']),
 goal('quiet',{together:'near',to:'night'},'A phone ringing does not separate people sitting together.'))
add('H23','fr','Le soir où j’ai perdu mon emploi, tu es resté en ligne avec moi depuis Paris. On est restés au téléphone jusqu’à l’aube.',
 vigil('phone','white','Paris','téléphone','apart','night','dawn',['tu es resté en ligne avec moi depuis Paris','On est restés au téléphone jusqu’à l’aube']),
 goal('quiet',{together:'apart',to:'dawn'},'They stayed on the phone apart until dawn.'))
add('H24','es','Tras la operación, llamaste desde Madrid. Me acompañaste por videollamada hasta el amanecer.',
 vigil('phone','blue','Madrid','videollamada','apart','night','dawn',['llamaste desde Madrid','Me acompañaste por videollamada hasta el amanecer']),
 goal('quiet',{together:'apart',to:'dawn'},'The call spanned locations and lasted to dawn.'))
add('H25','en','We took one photo of the moon through the telescope. It came out completely blurry and we kept it anyway.',
 prop('snap',77,'moon','white','observatory','moon',{place:'telescope'}),
 goal('photo',{shots:1,blur:true},'The intentionally imperfect picture is the keepsake.'))
add('H26','en','You beat me 11 to 0 in our first game of table tennis at the rec center. I never returned a single serve.',
 prop('rally',108,'ball','white','court','table tennis',{move:'sport',name:'ball',trigger:'You beat me 11 to 0',place:'rec center'}),
 goal('shutout',{winner:'recipient',points:[0,11]},'A shutout should stay one-sided.'))

export const memories=rows
