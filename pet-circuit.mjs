import {petTheft} from './scene-design.mjs'

// A lap is a circuit of a real landmark. The animal can be either the
// pursuer or the one being chased. Don't infer either from a pet keyword.
// Uses the same theft evidence as the planner and offline player.
export function petCircuitFacts(memory){
 if(typeof memory!=='string')return null
 // An older standalone player may have just the circuit recognizer.
 const evidence=typeof petTheft==='function'?petTheft:null
 const raw=memory.normalize('NFKC').slice(0,2500).replace(/\s+/g,' ').trim(),t=raw.toLowerCase()
 // Bind the person directly to the chase. Possessives such as "tu gata"
 // or "ton chien" say whose pet it is, not who is running.
 const subjectWord=/\b(?:chien(?:ne)?|chiot|chat(?:te|on)?|perr(?:it)?[oa]|cachorr[oa]|gat(?:it)?[oa])\b/i
 if(subjectWord.test(t)&&/\b(?:persigui|persegu|poursuiv|couru|courai|corri)/.test(t.normalize('NFD').replace(/\p{M}/gu,'')))return chaseInWords()
 function chaseInWords(){
  const strip=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’‘]/g,"'")
  const word=subjectWord.exec(raw),kind=strip(word[0]),v=strip(raw)
  const es=/^(?:perr|gat|cachorr)/.test(kind),animal=/^(?:perr|chien|chiot|cachorr)/.test(kind)?'dog':'cat'
  if([...v.matchAll(new RegExp(subjectWord.source,'g'))].some(m=>m[0]!==kind))return null
  if(/\b(?:jouet|peluche|juguete|maquette|miniatura|dibujo|dessin|pelicula|film|videojuego|jeu video|imaginaire|imaginario)\b/.test(v))return null
  const colors={rouge:'red',rojo:'red',roja:'red',bleu:'blue',bleue:'blue',azul:'blue',vert:'green',verte:'green',verde:'green',amarillo:'yellow',amarilla:'yellow',jaune:'yellow',blanco:'white',blanca:'white',blanc:'white',blanche:'white',negro:'black',negra:'black',noir:'black',noire:'black',gris:'gray',grise:'gray',marron:'brown',rosa:'pink',rose:'pink',orange:'orange',naranja:'orange'}
  const color=s=>colors[s.trim().split(' ')[0]]||''
  const tail=raw.slice(word.index+word[0].length)
  const coat=color(strip(tail)),after=coat?tail.trimStart().replace(/^\S+/,''):tail
  const petName=after.match(/^,? (?:nommé[e]? |appelé[e]? |llamad[oa] )?(\p{Lu}[\p{Ll}'’-]{1,15})(?= |[.,;!?]|$)/u)?.[1]||''
  const alias=strip(petName)
  const ref='(?:(?:el|la|al|mi|tu|nuestr[oa]|un|una|le|mon|ma|ton|ta|notre|une) )?'+kind+(coat?' '+strip(tail).trim().split(' ')[0]:'')+(alias?'(?: (?:nommee? |appelee? |llamad[oa] )?'+alias+')?':'')
  const pet='(?:'+ref+(alias?'|'+alias:'')+')'
  const phrases=alias?v.replace(', '+alias+',',' '+alias):v
  const parts=phrases.split(/[.!?;,]|\b(?:mais|pero|luego|puis)\b/).map(s=>s.trim()).filter(Boolean)
  const loop=es?/\balrededor (?:del? (?:la |el |un |una |mi |tu |nuestr[oa] )?)/:/\bautour (?:du |de (?:la |ma |mon |ta |ton |notre |l')?|d'un(?:e)? )/
  const blocked=/\b(?:nunca|no|ni|sin|casi|apenas|si|pas|jamais|ne|sans|presque|failli|imagine|imaginamos|queria|sonamos|reve)\b|\bn'/
  const marks={fuente:'fountain',fontaine:'fountain',banco:'bench',banca:'bench',banc:'bench',silla:'chair',chaise:'chair',fauteuil:'chair',arbol:'tree',arbre:'tree',roble:'tree',chene:'tree',mesa:'table',table:'table',rocher:'rock',roca:'rock',cono:'cone',cone:'cone'}
  const nums='un|una|une|dos|deux|tres|trois|cuatro|quatre|cinco|cinq|seis|six|siete|sept|ocho|huit|nueve|neuf|diez|dix|once|onze|doce|douze|cero|zero'
  const amount='('+nums+'|[0-9]+) (?:vueltas?|veces|vez|tours?|fois)(?: complet[oa]s?| complets?)?'
  const value=n=>['un','una','une'].includes(n)?1:Number(n)||Math.floor((nums.split('|').indexOf(n)+1)/2)
  let chase='',run='',anchor='',index=-1,stolen=''
  for(const [j,s] of parts.entries()){
   if(blocked.test(s.split(loop)[0]))continue
   const theft=s.match(new RegExp('^'+pet+' (?:a vole|a attrape|robo|agarro|se llevo) (.+)$'))
   if(theft)stolen=theft[1]
   const [a,b]=s.split(loop)
   if(!b||!a)continue
   const clean=a.trim().replace(new RegExp('(?: (?:durante |pendant |dando |en faisant )?'+amount+')$'),'')
   const chasing=es?'(?:persiguio|perseguia)':'(?:a poursuivi[e]?s?|poursuivait)'
   const caught=es?clean.match(new RegExp('^'+pet+' (me|te|nos) '+chasing+'$'))||clean.match(new RegExp('^'+pet+' corrio (?:tras|detras de) (mi|ti|nosotr[oa]s)$')):
    clean.match(new RegExp('^'+pet+" (m'|t'|nous |vous |me |te )"+chasing+'$'))||clean.match(new RegExp('^'+pet+" (m'|t'|nous |vous |me |te )(?:a couru|courait) apres$"))
   const agent=es?'(persegui|perseguiste|perseguimos|corrimos (?:tras|detras de)|corri (?:tras|detras de)|corriste (?:tras|detras de))':"((?:j'ai|tu as|on a|nous avons|vous avez) (?:poursuivi|couru apres)|(?:(?:je|tu) courais|on courait|nous courions|vous couriez) apres)"
   const pursuit=clean.match(new RegExp('^(?:(?:yo|tu|nosotr[oa]s) )?'+agent+' (?:a )?'+pet+'$'))
   // A short outcome can sit between “la gata ...” and “la perseguí”.
   const reply=/^(?:(?:tapaste|tape) el plato (?:a tiempo|demasiado tarde) y )?(?:no )?se (?:la|lo) llevo$|^(?:il|elle) (?:ne l'a pas |l'a )(?:prise?|emportee?)$/
   const prior=j>0&&new RegExp('^'+pet+'(?: |$)').test(parts[j-1-(j>1&&reply.test(parts[j-1])?1:0)])
   const pronoun=prior&&(es?clean.match(/^(?:lo|la) (persegui|perseguiste|perseguimos)$/):clean.match(/^(je l'ai|tu l'as|on l'a|nous l'avons|vous l'avez) poursuivie?s?$/))
   if(!caught&&!pursuit&&!pronoun)continue
   const person=(caught||pursuit||pronoun)[1].trim()
   chase=caught?'pet':'person'
   run=/^(?:nous|nos|on |perseguimos|corrimos)/.test(person)?'both':/^(?:t'|tu |te|ti|vous|perseguiste|corriste)/.test(person)?'recipient':'sender'
   anchor=b.trim();index=j;break
  }
  if(!chase)return null
  const item=anchor.match(/^(?:(?:petit[e]?|vieux|vieille|gran|pequen[oa]) )?([a-z]+)\b(.*)$/)
  const landmark=marks[item?.[1]]||'',landmarkColor=landmark?color(item[2]):''
  if(!landmark&&!/^(?:jardin|parc|parque|plage|playa|patio|cuisine|cocina|maison|casa)\b/.test(anchor))return null
  const lap=parts[index].match(new RegExp('\\b'+amount+'\\b'))
  if(!lap&&/\b(?:vueltas?|veces|tours?|fois)\b/.test(parts[index]))return null
  const laps=lap?value(lap[1]):2
  if(laps<1||laps>8)return null
  const final=parts.slice(index).join('. ').split(/\b(?:et|y)\b|[.]/).filter(s=>!blocked.test(s)).join('. ')
  const sit=/\b(?:nos sentamos|me sente|te sentaste|terminamos sentad[oa]s|acabamos sentad[oa]s|on s'est assis(?:es?)?|nous nous sommes assis(?:es?)?|je me suis assise?|tu t'es assise?|on a fini assis(?:es?)?)\b/.test(final)
  const laugh=/\b(?:reimos|riendo|me rei|te reiste|a ri|avons ri|ai ri|as ri|de rire|en riant)\b/.test(final)
  const props={calcetin:'sock',chaussette:'sock',bufanda:'scarf',echarpe:'scarf',galleta:'cookie',biscuit:'cookie',pelota:'ball',balle:'ball',ala:'chicken',aile:'chicken'}
  const held=chase==='person'&&stolen.match(new RegExp('\\b('+Object.keys(props).join('|')+')\\b(.*)$'))
  // 'Intentó robar' alone doesn't put food in its mouth. A later
  // explicit success can, even when the object is then just a pronoun.
  const event=chase==='person'&&!held&&evidence?.(raw.slice(0,v.search(/\b(?:persigui|persegu|poursuiv|couru|courai|corri)/)))
  const took=event&&event.actor===animal&&event.outcome==='stole'&&Object.values(props).includes(event.item)
  const carries=held?props[held[1]]:took?event.item:'',carryColor=held?color(held[2]):''
  const ground=/\b(?:playa|plage|sable|arena)\b/.test(v)?'sand':/\b(?:cocina|salon|cuisine|maison|casa)\b/.test(v)?'floor':'grass'
  return {lang:es?'es':'fr',animal,petName,coat,chaser:chase,runner:run,laps,explicitLaps:!!lap,landmark,landmarkColor,plate:false,plateColor:'',
   carries,carryColor,wing:carries==='chicken',ending:laugh?'laugh':sit?'sit':'pause',sit,ground,stole:!!carries,grill:/\b(?:barbecue|barbacoa|parrilla)\b/.test(v)}
 }
 const dog=/\b(?:dog|puppy|pup|doggy|hound|beagle|collie|corgi|poodle|retriever|terrier|labrador|husky|dachshund|spaniel)\b|狗|犬|比格|柯基|金毛|哈士奇/i
 const cat=/\b(?:cat|kitten|kitty|tabby|calico)\b|猫|貓/i
 if(dog.test(t)===cat.test(t))return null
 const animal=dog.test(t)?'dog':'cat',pet=animal==='dog'?dog:cat,first=pet.exec(raw)
 const chase=/\b(?:chase[d]?|chasing|(?:run|ran|running|raced|racing|went) after)\b|追(?:着|著|赶|趕|了)?/i.exec(t)
 if(!chase||/追忆|追憶|追剧|追劇|追求|追悼|追星/.test(t))return null
 const left=t.slice(Math.max(0,chase.index-96),chase.index).split(/[.?!;。？！；]|\bbut\b|不过|但是/).pop().trim()
 const right=t.slice(chase.index+chase[0].length,chase.index+180).split(/[.?!;。？！；]/)[0].trim()
 if(/\b(?:neither|never|not|no|didn['’]t|couldn['’]t|wasn['’]t|would|wish|dream|pretend|imagine|if|without|stop|stopped|instead of|tried to stop|refused to|avoided)\b|没|沒有|別|别|不|并非|假如|如果/.test(left))return null
 const chaseLead=left.split(/[,，]|\b(?:but|then|so|and)\b/).at(-1)
 if(/\b(?:almost|nearly|barely avoided|considered)\b|从未|從未|差[点點]|[险險]些/.test(chaseLead))return null
 const after=raw.slice(first.index+first[0].length),before=raw.slice(0,first.index)
 const candidate=after.match(/^(?: named| called|,)? [“"]?([A-Z][a-z]{1,14})\b/)?.[1]||before.match(/\b([A-Z][a-z]{1,14})(?: is| was|’s|'s| the|,)? (?:my |our |your |the |a |an )?(?:[a-z]+ ){0,2}$/)?.[1]||before.match(/\b([A-Z][a-z]{1,14}), (?:our |my |your |a |an |the )?(?:\w+ ){0,3}$/)?.[1]||''
 // A name sometimes precedes the animal's first description, as in
 // 'Fennel took off with my sock. I chased our cat around the table.'
 const earlier=first.index>chase.index&&before.match(/(?:^|[.!?,;] )([A-Z][a-z]{1,14}) (?=stole|snatched|grabbed|took off with|ran off with|swiped|nabbed|bolted with)/)?.[1]
 const petName=/^(?:Our|My|The|You|We|Your|They|He|She|It|At|Then|His|Her|After|And|In|As|One|When|Their|With|An|On|Dad|Mom|Mum|Grandma|Grandpa|Uncle|Aunt)$/.test(earlier||candidate)?'':earlier||candidate
 const alias=petName.toLowerCase(),stop=left.split(/\b(?:and|then|while|when|but|so)\b|[，,]/).pop().trim()
 const subject=stop||left,object=right.replace(/\bblack and white\b/,'black white').split(/\b(?:round|around|in|for|and|while|as|to|past|on|back|with)\b|[,，]|绕|繞|跑|转|轉/)[0].trim()
 const human=s=>/\b(?:i|me|we|us|you|both)\b|[我你咱]/.test(s)
 const introduced=first.index<chase.index||alias&&t.slice(0,chase.index).split(/[^a-z]+/).includes(alias)
 const petRef=s=>pet.test(s)||!!alias&&s.split(/[^a-z]+/).includes(alias)||introduced&&/^(?:he|she|it|him|her|它|它们|牠|牠們|它們)(?:\s+(?:kept|started|just|still|even|also|both|once|twice|thrice|(?:one|two|three|four|five|six|seven|eight|\d+)\s+times?))?$/.test(s)
 const received=right.match(/^(?:me|us|you|the two of us|both of us|我(?:们|們)?|你(?:们|們)?|咱们)(?!(?:[们們])?的)(?:\b|(?=[^\x00-\x7f])|$)/)?.[0]||''
 const self=/\b(?:each other|one another|his tail|her tail|its tail|a ball|his ball|her ball|the ball|our tails|your tail|my tail)\b|互相|彼此|尾巴|小球/.test(object)
 // In passive descriptions the agent can follow the lap or landmark.
 const passive=/\b(?:was|were|got|being|been)\s*$/.test(left)
 const by=passive?right.match(/\bby ([^,;.!?]+)/)?.[1]?.split(/\b(?:round|around|then|while|and)\b/)[0].trim()||'':''
 const [target,agent]=subject.split('被')
 if(self)return null
 let h='',chaser=''
 // Preserve the direction even for a passive construction.
 if(agent&&petRef(target)&&human(agent)){chaser='person';h=agent}
 else if(agent&&human(target)&&petRef(agent)){chaser='pet';h=target}
 else if(passive&&human(subject)&&petRef(by)){chaser='pet';h=subject}
 else if(passive&&petRef(subject)&&human(by)){chaser='person';h=by}
 else if(passive)return null
 else if((petRef(subject)||pet.test(left)&&!human(subject))&&received){chaser='pet';h=received}
 else if(human(subject)&&!petRef(subject)&&petRef(object)&&!received){chaser='person';h=subject}
 else return null
 // A chase along a street still belongs to the journey game.
 const run=/\b(?:round|around|circling)\b|[绕繞]|[围圍](?!巾)/.test(right)?right:(left.slice(-45)+' '+right).trim()
 const loop=run.match(/(?:\b(?:round|around|circling|in circles around)\b|(?:[绕繞]|[围圍](?!巾))(?:着|著)?)([^.,;!?，。？！；]{0,66})/)
 if(!loop||/\b(?:car|truck|van|train|highway|motorway|bus|bike|bicycle|street|block|road)\b|卡车|单车|汽車|汽车|马路|馬路/.test(run))return null
 const colors=[['yellow',/\b(?:yellow|gold|golden)\b|黄|黃/],['blue',/\b(?:blue|cobalt|navy|azure)\b|蓝|藍/],['green',/\b(?:green|lime|sage|mint)\b|绿|綠/],
  ['red',/\b(?:red|scarlet|crimson)\b|红|紅/],['pink',/\b(?:pink|rose)\b|粉/],['orange',/\borange\b|橙|橘/],
  ['white',/\bwhite\b|白/],['purple',/\b(?:purple|violet|lilac)\b|紫/],['black',/\bblack\b|黑/],['gray',/\b(?:grey|gray|silver)\b|灰/],['brown',/\b(?:brown|tan|chocolate|wooden)\b|棕|褐/]]
 const colorBefore=(s,i)=>{const words=s.slice(Math.max(0,i-31),i).split(/\b(?:and|its|her|his|our|my|off|by|the|that|a|an|your|on|from|by|under)\b|[,.，。]/).pop()
  return colors.find(([,re])=>re.test(words))?.[0]||''}
 const marks=[['bench',/\bbench\b|[长長石木]凳|[长長]椅/],['chair',/\b(?:chair|lawnchair|deckchair)\b|椅/],['tree',/\btree\b|\b(?:oak|willow|pine|maple)\b(?![ -](?:(?:wood|wooden|picnic|folding|kitchen|garden)[ -])?(?:bench|chair|table)\b)|树|樹/],
  ['table',/\btable\b|桌/],['cone',/\bcone\b|路锥|路錐/],['rock',/\b(?:rock|boulder)\b|石头|石頭/],['fountain',/\bfountain\b|喷泉|噴泉/]]
 const route=loop[1].split(/\b(?:then|and|before|after|until)\b|后来|然後|然后/)[0]
 let landmark='',landmarkColor='',nearest=Infinity
 for(const [id,re] of marks){const hit=re.exec(route);if(hit&&hit.index<nearest){landmark=id;landmarkColor=colorBefore(route,hit.index);nearest=hit.index}}
 if(!landmark&&!/\b(?:yard|backyard|garden|lawn|grass|field|park|beach|room|sand|patio|courtyard|kitchen|house)\b|草地|球场|花园|院|公园|公園|客厅|客廳|沙滩|沙灘/.test(route))return null
 const counts={once:1,one:1,twice:2,two:2,thrice:3,three:3,four:4,five:5,six:6,seven:7,eight:8,一:1,两:2,兩:2,二:2,三:3,四:4,五:5,六:6,七:7,八:8}
 const lapClause=right.split(/\b(?:then|until|because|after|before|when|while|but)\b|[,，]|然后|然後/)[0]
 const token=(lapClause+' '+route+' '+left.split(/\b(?:and|when|while|before|after)\b|[,，]/).pop().replace(/\bonce upon a time\b/,'')).match(/\b(once|twice|thrice)\b|\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d+)\s+(?:whole |full )?(?:times?|laps?|circuits?|loops?|rounds?)\b|([一二三四五六七八九十两兩\d]+)\s*圈/)
 const letter=token?.[1]||token?.[2]||token?.[3],laps=token?(counts[letter]??Number(letter)):2
 if(!Number.isInteger(laps)||laps<1||laps>8)return null
 const theft=t.match(/\b(?:stole|stealing|snatched|nabbed|grabbed|swiped|bolted with|ran off with|took off with|carrying|grabbed hold of)\b([^.,;!?]{1,78})|(?:叼走|偷走|叼起|叼着|叼著|抢走|搶走)([^，。；！？]{1,38})/)
 const thief=theft?t.slice(0,theft.index).split(/[,.!?;，。；！？]|\b(?:then|and|but)\b/).pop().trim():''
 const denied=/\b(?:didn['’]t|did not|not|never|without|refused to|stopped|almost|nearly)\b|没|沒|不|别|別|[从從]未|差[点點]|[险險]些/.test(thief)
 const stolen=!denied&&(!thief||petRef(thief))?theft?.[1]||theft?.[2]||'':''
 const attempt=chaser==='person'&&!stolen&&evidence?.(raw.slice(0,chase.index))
 const carriedLater=attempt&&attempt.actor===animal&&attempt.outcome==='stole'?attempt.item:''
 const carries=chaser==='person'&&stolen?(/\b(?:chicken|wing|drumstick)\b|鸡翅|鸡腿|雞翅|雞腿/.test(stolen)?'chicken':
  /\b(?:cookie|biscuit)\b|饼干|餅乾/.test(stolen)?'cookie':/\b(?:tennis )?ball\b|球/.test(stolen)?'ball':/\b(?:sock|socks)\b|袜|襪/.test(stolen)?'sock':/\bscarf\b|围巾|圍巾/.test(stolen)?'scarf':'object'):['chicken','cookie','sock','scarf','ball'].includes(carriedLater)?carriedLater:''
 const carried=/\b(?:sock|socks|scarf|ball|wing|chicken|drumstick|cookie|biscuit)\b|袜|襪|围巾|圍巾|球|雞|鸡|饼干|餅乾/.exec(stolen)
 const carryColor=carries&&carried?colorBefore(stolen,carried.index):'',wing=carries==='chicken'&&/\bwing\b|翅/.test(stolen)
 const plate=/\bplate\b|盘|盤/.exec(t),mixed=before.slice(-25)
 const coat=/beagle|比格/.test(t)?'beagle':/calico|三花/.test(t)?'calico':/black[- &]+(?:and )?white|黑白/i.test(mixed)?'blackwhite':/tabby|狸花/.test(t)?'tabby':colorBefore(t,first.index)
 const runner=/\b(?:we|us|both)\b|我们|我們|咱们|咱們/.test(h)?'both':/\b(?:you)\b|你/.test(h)?'recipient':'sender'
 const tail=t.slice(chase.index).replace(/\b(?:without|never|not|didn['’]t|avoided)\b[^,.!?;]{0,28}\b(?:sit|sat|sitting|laugh|laughing|laughed|giggling|giggled)\b|(?:没|沒|不)(?:有)?(?:笑|坐)/g,'')
 const sit=/\b(?:sat|sitting|sat down|sank|flopped)\b|坐/.test(tail)
 const ending=/\b(?:laugh(?:ed|ing|ter)?|giggled?|giggling|cracked up)\b|笑/.test(tail)?'laugh':sit?'sit':'pause'
 const grill=/\b(?:bbq|cookout|grill|grilling|barbecue|barbeque)\b|烧烤|燒烤|烤肉/.test(t)
 const ground=/\b(?:beach|sand|seaside)\b|沙滩|沙灘/.test(route+' '+t)?'sand':
  /\b(?:indoors|inside|kitchen|living room|dining room|bedroom|house|hallway)\b|客厅|廚房|厨房|客廳|室内|室內/.test(route+' '+t)&&!/\b(?:yard|lawn|garden|backyard|outdoors|park)\b|院|草地/.test(route)?'floor':'grass'
 return {animal,petName,coat,chaser,runner,laps,explicitLaps:!!token,landmark,landmarkColor,plateColor:plate?colorBefore(t,plate.index):'',plate:!!plate,carries,carryColor,wing,ending,grill,ground,sit,stole:!!carries&&!/carrying|叼着|叼著/.test(theft?.[0]||'')}
}

// Original sprites in local foot coordinates. Chair and pet geometry are
// shared with quiet scenes so a pet can also sleep under the same chair.
export function petCircuitArt(g){
 const {round,abs,min,max,sin,cos,PI}=Math
 const ink='#311d32',cream='#fff5da',white='#fff9e9',shade='#241f2c65'
 const tones={yellow:['#fffca2','#ffd43e','#f09421','#a15126'],blue:['#b3f9fd','#54b9ef','#3460b2','#24376c'],
  green:['#c8f698','#8dcc65','#438e61','#2a4c41'],red:['#ffcd95','#ff6c50','#c33540','#772740'],orange:['#ffdc8b','#ff9940','#db582d','#812d28'],
  purple:['#e3c5fb','#b592df','#714d9f','#433068'],pink:['#ffdecc','#ff95a7','#df5075','#8e304c'],white:['#ffffff','#fff3d5','#e6bfb6','#a98b93'],
  black:['#747491','#4e5167','#38364d','#242130'],gray:['#e1e3da','#a9adbd','#74758a','#464456'],brown:['#ffcf80','#d58341','#944630','#532a28']}
 const box=(x,y,w,h,fill)=>{g.fillStyle=fill;g.fillRect(round(x),round(y),round(w),round(h))}
 const oval=(x,y,a,b,fill,border=null,w=2)=>{
  g.beginPath();g.ellipse(round(x),round(y),a,b,0,0,2*PI);g.fillStyle=fill;g.fill()
  if(border){g.lineWidth=w;g.strokeStyle=border;g.stroke()}
 }
 function path(points,fill=null,stroke=ink,w=2){
  g.beginPath();g.moveTo(round(points[0]),round(points[1]))
  for(let j=2;j<points.length;j+=2)g.lineTo(round(points[j]),round(points[j+1]))
  if(fill){g.closePath();g.fillStyle=fill;g.fill()}
  if(stroke){g.lineJoin='round';g.lineCap='round';g.lineWidth=w;g.strokeStyle=stroke;g.stroke()}
 }
 function pen(p,color=ink,w=2){path(p,null,color,w)}
 function tube(p,w=6,tint='#bdb5ae',light=white){
  pen(p,ink,w+3);pen(p,tint,w);pen(p.map((v,i)=>v-(i?1:0)),light,w*.4)
 }
 function foldChair(x,y,z,color,phase=0){
  const [shine,fabric,deep,seam]=tones[color]||tones.yellow
  g.save();g.translate(round(x),round(y));g.scale(z,z)
  if(phase!==2){
   oval(4,-4,51,9,shade)
   path([-45,-3,22,-23,62,-23,79,-16,76,-13,56,-12,64,-8,29,0],'#23253966',null)
   path([-40,-3,8,-14,49,-14,39,-9,58,-7,32,-2],'#17293c47',null)
   // Far hinge and the feet are behind a sleeping pet.
   tube([-25,-39,-15,-14,28,-9,46,-40],5)
   tube([-39,-9,-16,-47,37,-48,27,-6],5)
   tube([-34,-39,-16,-96,-12,-101,45,-101,49,-97,32,-38],7)
   const back=(u,v)=>[-15+u*59-v*16,-99+v*55]
   const seat=(u,v)=>[-31+u*60-v*17,-45+u*2+v*15]
   function weave(point,cols,rows,flip){
    const quad=(a,b,h,v,col)=>path([...point(a,b),...point(h,b),...point(h,v),...point(a,v)],col,null)
    quad(0,0,1,1,seam)
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
     const a=(i+.025)/cols,b=(j+.025)/rows,h=(i+.996)/cols,v=(j+.99)/rows,over=(i+j+flip)%2
     quad(a,b,h,v,over?fabric:deep)
     quad(a+.008,b+.02,h-.009,v-.018,over?shine:fabric)
     quad(a+.02,b+.04,h-.014,v-.018,over?fabric:deep)
     if(over)quad(a+.02,b+.05,h-.024,v-.04,fabric)
     else quad(a+.04,b+.04,h-.03,v-.05,fabric)
    }
   }
   weave(back,5,5,0);path([-31,-47,28,-47,30,-42,-33,-42],deep,ink,1.5)
   tube([-47,-29,-27,-46,33,-44,18,-27],6)
   weave(seat,5,2,1)
   path([-49,-30,17,-28,17,-22,-49,-25],deep,ink,2)
   pen([-47,-29,15,-27],shine,2)
   for(const x of [-40,-29,-17,-6,7])pen([x,-29,x,-25],seam,1)
  }
  if(phase!==1){
   tube([-41,-53,-48,-5,-44,-1,18,1,22,-2,27,-52],5)
   tube([22,-3,40,-41,39,-56],5)
   for(const [a,b] of [[-39,-54],[29,-52]]){
    path([a-10,b+3,a+6,b-9,a+17,b-9,a+17,b-5,a+3,b+6,a-10,b+6],seam,ink,2)
    path([a-8,b+2,a+6,b-8,a+15,b-8,a+1,b+3],fabric,null)
    pen([a-7,b+1,a+6,b-8,a+13,b-8],shine,2)
   }
   for(const a of [-45,25])oval(a,-31,3.5,3.5,'#80879c',ink,1.5)
   for(const a of [-46,24])box(a-1,-33,2,2,white)
  }
  g.restore()
 }
 function colors(spec){
  const cat=spec.animal==='cat',coat=spec.coat,beagle=coat==='beagle'
  const [light,body,dark]=tones[coat==='blackwhite'?'black':coat]||(cat?tones.orange:tones.brown)
  const tips=coat==='black'||coat==='gray'?body:white
  return {cat,coat,light,body,dark,tips,back:beagle||coat==='calico'?'#3f2a30':body,ear:beagle?'#984726':dark}
 }
 function face(fur,asleep,t,swing,glee){
  const {cat,light,body,dark,tips,ear,coat}=fur
  if(cat){
   path([-16,-5,-17,-22,-5,-13,5,-12,15,-21,15,-6],body,ink,2.4)
   path([-14,-8,-15,-17,-8,-11], '#ff9891',null);path([9,-11,13,-16,13,-9],'#ff9891',null)
  }else path([4,-12,11,-14,17,-9,15,-1,8,3],ear,ink,2)
  oval(0,-1,17,14.5,body,ink,2.5)
  oval(2,-3,14,11,light)
  oval(1,0,15.5,12.5,body)
  if(cat){
   for(let j=-1;j<=1;j++)path([j*5-3,-13,j*5+2,-14,j*5,-7+abs(j)],dark,null)
   if(coat==='calico')oval(-8,-6,7,6,'#43333a')
  }else if(['beagle','blackwhite'].includes(coat)){
   path([-2,-14,4,-14,6,-9,5,-6,8,-1,2,3,-5,1,0,-5],white,null)
  }
  if(!cat){
   const ex=asleep?-18:-20-9*swing,ey=asleep?7:5-13*swing
   path([-10,-11,-15,-12,ex-4,ey-5,ex-4,ey,ex,ey+4,ex+5,ey+5,-12,6,-9,1],ear,ink,2.3)
   pen([-13,-10,ex-1,ey-4,ex-2,ey],light,1.9)
  }
  const x=cat?4:6
  for(const j of [-1,1]){
   const u=x+j*(cat?7:6),v=-2
   if(asleep||glee||t%4.83>4.67)pen([u-2.7,v,u,v+(asleep?2:-2),u+2.7,v],ink,2.1)
   else{oval(u,v,2.1,3.25,ink);box(u-1,v-2,1.8,1.7,white)}
   oval(u-j*1.8,v+5,3,1.6,'#f58273')
  }
  if(cat){
   for(let j of [-1,1])for(let v of [1,5])pen([x+j*8,v+2,x+j*17,v+2+(v>1?2:-1)],ink,1.1)
   oval(x-3,6,5,4,tips);oval(x+3,6,5,4,tips)
   path([x-2,3,x+2,3,x,5],'#ad4756',ink,1.1)
   pen([x-4,7,x-2,8,x,6,x+2,8,x+4,7],ink,1.3)
  }else{
   path([-4,4,5,1,17,2,20,5,19,9,14,13,3,13,-3,9],tips,ink,1.7)
   oval(5,6,9,5,tips);oval(16,3,4.5,3.4,ink);box(15,1,2,1.5,white)
   pen([5,6,8,9,14,8,16,6],ink,1.7)
   if(!asleep&&glee)path([8,9,13,8,13,12,11,14,9,12],'#fb7f87',ink,1.4)
  }
 }
 function carry(kind,t,draw,spec={}){
  const hue=tones[spec.carryColor]
  if(kind==='chicken'&&spec.wing){
   g.rotate(.17+.085*sin(t*8))
   // A folded, glazed wing has a second, narrower joint.
   oval(23,-10,2.8,2.6,cream,ink,1.5)
   path([-3,-4,5,-7,11,-3,16,-4,20,-9,23,-8,23,-3,17,4,12,5,7,8,2,8,-4,3],'#914025',ink,2)
   path([-2,-3,4,-6,9,-3,11,2,7,6,1,6,-3,2],'#ec7830',null)
   path([11,-2,16,-2,21,-8,21,-4,17,1,12,3],'#ffc15a',null)
   pen([0,-2,4,-4,6,-3],'#ffdd75',2.5);pen([14,-1,17,-2,21,-7],'#ffdf90',1.6)
   for(const j of [0,1])pen([3+j*4,0,5+j*4,3],'#9c4628',1.4)
  }else if(kind==='chicken'){
   g.rotate(.21+.09*sin(t*8))
   tube([8,2,21,-1],3,'#e4c29c',white)
   oval(21,-3,3.2,3.4,cream,ink,1.5);oval(22,1,3.2,3.4,cream,ink,1.5)
   path([-3,-3,3,-7,10,-6,14,-3,14,2,11,6,6,8,0,7,-4,3],'#bd4f22',ink,2)
   oval(5,-1,7,5,'#f29636');pen([0,-3,4,-5,7,-4],'#ffe584',2.3)
   for(const j of [0,1])pen([3+j*4,0,5+j*4,3],'#9c4628',1.4)
  }else if(kind==='ball'){oval(9,3,9,9,hue?.[1]||'#d9e149',ink);pen([4,-3,9,0,11,6,15,8],white,1.6)}
  else if(kind==='cookie'){oval(7,5,9,8,'#d27834',ink);oval(7,3,8,6,'#fec466');for(const [x,y] of [[5,0],[11,4],[5,7],[1,3]])box(x,y,3,3,'#7a4029')}
  else if(kind==='scarf'){
   const a=sin(t*7)*2.5,[shine,mid,dark]=hue||tones.red
   path([0,0,5,-2,9,3,6,10,-5,12,-16,8+a,-25,9+a,-23,3+a,-15,2+a,0,5],dark,ink)
   path([0,0,8,-3,11,0,12,11,1,15,-9,13+a,-11,7+a,0,9,5,8],mid,ink)
   pen([-8,9+a,-6,13+a],shine,2)
   for(let i=0;i<3;i++)pen([-11+i,8+2*i+a,-14+i,9+2*i+a],ink,1.3)
  }else if(kind==='sock'){
   const a=sin(t*8)*3
   path([-1,0,4,-3,10,3,10+a,10,18+a,9,20+a,14,8+a,17,2,8,-2,5],hue?.[1]||cream,ink)
   pen([3,4,7,3],hue?.[2]||'#4f86bf',2)
  }else if(kind&&draw)draw(11,5,24,0,t)
 }
 function pet(x,y,z,dir,t,running,spec,held=false,prop=null,glee=false){
  const fur=colors(spec),{cat,body,tips,back,light,dark}=fur
  const p=running?t*14:0,bob=running?abs(sin(p))*4:sin(t*3.4),stretch=sin(p),tuck=max(0,cos(p))
  g.save();g.translate(round(x),round(y));g.scale(dir*z,z)
  oval(dir*8,-1,33-bob,4.7,shade)
  oval(0,0,23-bob,3,'#32122a35')
  g.translate(0,-bob)
  const tx=-35+4*sin(6*t),ty=(cat?-39:-29)+5*sin(9*t)
  const tail=[-13,-18,-23,-18,-30,-21,tx+1,-24,tx-1,ty,tx+1,ty-6]
  pen(tail,ink,10);pen(tail,body,6.2);pen([tx-1,ty-2,tx,ty-6],tips,6)
  for(const front of [false,true]){
   for(const j of [-1,1]){
    const a=front?1:-1,x0=13*j,v=running?max(0,cos(p+j*a*.66))*6:0
    const foot=x0+(running?(stretch*j*14+4*a+4*tuck):1.6*a),heel=foot-3*j
    const path=[x0,-16,heel,-9-v,foot,-4-v,foot+4,-3-v]
    pen(path,ink,10);pen(path,front?body:dark,6.4)
    pen([foot-1,-4-v,foot+4,-3-v],front?tips:'#d4b69f',5.8)
   }
   if(!front){
    oval(0,-18,22,12,body,ink,2.6)
    oval(2,-14,18,7,tips)
    path([-20,-20,-17,-25,-10,-28,4,-29,12,-26,13,-21,7,-17,-4,-16,-14,-17],back,null)
    if(cat)for(let j=-1;j<=1;j++)pen([j*7-4,-26+abs(j)*2,j*7-2,-21],dark,2.4)
    pen([-13,-26,-6,-28,4,-28],back===body?light:'#82524a',1.9)
   }
  }
  g.translate(19,-26+sin(p)*1.7)
  g.rotate(running?.04*stretch:0)
  face(fur,false,t,running?.6+.4*sin(p-.6):.1,glee&&!held)
  if(held){g.translate(cat?6:12,9);carry(spec.carries,t,prop,spec)}
  g.restore()
 }
 function sleep(x,y,z,t,opt={}){
  const f=colors(opt),chair=opt.landmark===undefined||opt.landmark==='chair'
  if(chair)foldChair(x,y,z,opt.landmarkColor,1)
  const front=()=>{
   g.save();g.translate(round(x-(chair?23*z:0)),round(y-(chair?0:5)*z));g.scale(z,z)
  }
  front()
  oval(3,0,38,5,shade)
  g.scale(1,1+.022*sin(t*2.5));oval(6,-11,25,13,f.body,ink,2.3)
  oval(9,-16,19,7,f.back);pen([21,-19,29,-17,34,-9,32,-4,26,-2,12,-2],ink,10)
  pen([21,-19,29,-17,34,-9,32,-4,26,-2,12,-2],f.body,6)
  pen([19,-2,12,-2],f.tips,6);g.restore()
  if(chair)foldChair(x,y,z,opt.landmarkColor,2)
  // The paws and cheek rest across the near leg of the chair.
  front()
  for(const j of [-1,1])oval(-17+8*j,0,9,4,f.tips,ink,2)
  g.save();g.translate(-16,-13);g.scale(-1,1);face(f,true,t,0,false);g.restore()
  for(let j=0;j<2;j++){
   const X=-45-11*j,Y=-24-j*11-2*sin(t*2+j),r=5+j
   const line=[X,Y,X+r,Y,X,Y+r,X+r,Y+r]
   pen(line,ink,4);pen(line,white,1.7)
  }
  g.restore()
 }
 return {ink,white,cream,tones,box,oval,pen,path,tube,pet,sleep,foldChair,carry}
}

// Single continuous circuit. The dog or cat actually runs in front of the
// person who chased it, or behind the person it chased. The player's path
// bends through the marked turns and tightens with a well-timed input.
// No extra copies of the stolen object are ever spawned as rewards.
export function petCircuit(k,memory){
 const f=petCircuitFacts(memory)
 if(!f)return null
 const {sin,cos,abs,round,floor,max,min,PI}=Math,clamp=n=>max(0,min(1,n)),ease=n=>clamp(n)**2*(3-2*clamp(n)),mix=(a,b,u)=>a+(b-a)*u
 const t2=2*PI,tr=k.tr||((a,b)=>k.zh?b:a),who=f.petName||tr(f.animal==='dog'?'the dog':'the cat',f.animal==='dog'?'小狗':'小猫')
 const chasing=f.chaser==='person',roles=f.runner==='sender',still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const turns=[0,14,10,8,7,6,5,5,4][f.laps],total=f.laps*turns
 const pace=({relaxed:1.12,steady:1,brisk:.92}[k.p?.challenge?.pace]||1)*(still?1.16:1)
 const open=still?.55:f.stole?1.75:1.1,seconds=round(open+.45+total*(f.laps>3?1.13:1.28)*pace)
 // Scale the hard star to the actual number of turns, combos and rush.
 let best=0
 for(let j=0;j<total;j++){
  const left=seconds-open-(j+.6)*(seconds-open-.34)/total
  best+=50*min(5,1+floor((j+1)/6))*(left<=6?2:1)
 }
 const goals=[max(12*total,best/12),best*.39,best*.69].map(v=>round(v/5)*5)
 const fr=f.lang==='fr',es=f.lang==='es',dog=f.animal==='dog'
 const name=f.petName||(fr?dog?'le chien':'le chat':dog?'el perro':'el gato')
 const lead=fr?(chasing?'Poursuis ':'Reste devant ')+name+' pendant '+f.laps+(f.laps===1?' tour. ':' tours. '):
  (chasing?'Persigue a':'Ve por delante de')+(f.petName?' '+f.petName:dog?'l perro':'l gato')+' durante '+f.laps+(f.laps===1?' vuelta. ':' vueltas. ')
 const prefix=chasing?tr('Chase '+who,'追上'+who):tr('Stay ahead of '+who,'别让'+who+'追上')
 const goal=fr?lead+'Touche chaque empreinte ou appuie sur la flèche indiquée. Vise le cercle doré pour marquer plus.':
  es?lead+'Toca cada huella o pulsa la flecha indicada. Acertar en el aro dorado da más puntos.':tr(prefix+' for '+f.laps+(f.laps===1?' lap. ':' laps. ')+'Tap each glowing paw or press the arrow it shows. Hit the gold ring for extra points.',
  prefix+'，跑完'+f.laps+'圈。按发光的爪印或对应的方向键，在金圈合拢时按得分更高。')
 const tip=fr?'Touche la patte ou appuie sur sa flèche. Attends le doré pour accélérer.':
  es?'Toca la huella o pulsa su flecha. Acelera cuando se vuelva dorada.':tr('Tap a paw or press its arrow. Wait for gold to sprint.','按爪印或对应的方向键。变成金色时按下可加速。')
 const backdrop=petCircuitYard(k,{...f,route:true},memory)
 const spot=(u,way=0)=>{
  const a=(.33+u)*t2,s=sin(a),v=cos(a)
  return {x:300+v*(186+way*18),y:219+s*(85+way*13),z:1+s*.17,dir:s>0?-1:1}
 }
 function landmark(g,a,t){
  const {box,oval,pen,path,tube,foldChair,tones,ink,cream}=a
  if(!f.landmark)return
  const [shine,mid,dark,edge]=tones[f.landmarkColor]||(f.landmark==='cone'?tones.orange:f.landmark==='rock'?tones.gray:tones.brown)
  if(f.landmark==='chair'){foldChair(300,244,.94,f.landmarkColor);return}
  g.save();g.translate(300,242)
  oval(3,-2,57,10,'#35274452')
  if(f.landmark==='bench'||f.landmark==='table'){
   for(const x of [-37,35]){
    tube([x,-44,x+9,-5],6,dark,shine);tube([x+8,-31,x-8,-1],7,mid,shine)
   }
   const bench=f.landmark==='bench'
   if(bench){
    for(const x of [-34,44])tube([x,-65,x-7,-35],4,edge,mid)
    for(let j=0;j<2;j++){const y=-65+j*13;path([-46,y,55,y,54,y+10,-47,y+10],mid,ink);pen([-45,y+1,54,y+1],shine,2);for(const v of [-35,44])box(v,y+4,3,3,edge)}
   }
   const y=bench?-30:-42
   path([-60,y,-45,y-15,60,y-15,46,y,46,y+6,-60,y+6],dark,ink)
   path([-60,y,-45,y-15,60,y-15,46,y],mid,ink)
   pen([-57,y-1,44,y-1],shine,2);pen([-51,y-9,50,y-9],dark,1)
  }else if(f.landmark==='tree'){
   path([-24,0,-11,-12,-12,-45,-31,-71,-20,-75,-8,-61,-8,-82,11,-79,9,-58,28,-74,33,-66,11,-42,14,-13,25,-1,7,-4,-4,1,-7,-5],dark,ink,3)
   pen([-18,-3,-7,-13,-8,-46,-18,-62],mid,4);pen([15,-5,5,-16,4,-55],edge,3)
   for(const [x,y,r] of [[-32,-72,23],[31,-72,25],[0,-90,28],[-10,-68,21],[10,-66,17]]){
    const bounce=still?0:sin(t*2+x)*1.5
    oval(x,y+bounce,r,r*.88,'#17504a',ink,2);oval(x-1,y-4+bounce,r*.93,r*.67,'#48974f')
    oval(x-4,y-9+bounce,r*.79,r*.45,'#91bd45');box(x-r*.58,y-14,10,4,'#d7ed78')
   }
  }else if(f.landmark==='rock'){
   path([-46,-9,-40,-30,-20,-48,8,-53,32,-41,45,-12,23,0,-20,1],dark,ink,3)
   path([-43,-10,-35,-29,-17,-46,2,-48,0,-23,-21,-9],mid,null)
   pen([-28,-32,-16,-43,-8,-44],shine,3)
  }else if(f.landmark==='cone'){
   path([-31,0,-40,-7,-36,-15,33,-15,40,-7,30,0],dark,ink)
   path([-24,-10,-8,-62,7,-62,24,-10],mid,ink,3)
   for(let j=0;j<2;j++){const w=10+6*j,y=-49+20*j;path([-w,y,w,y,w+3,y+10,-w-3,y+10],cream,null)}
   pen([-4,-58,-18,-12],shine,2)
  }else{
   oval(0,-13,51,18,'#8b7794',ink);oval(0,-21,54,17,cream,ink,3);oval(0,-22,47,12,'#4bb6cd')
   tube([0,-21,0,-55],12,'#857797','#f7d6b0')
   oval(0,-52,25,10,'#b29da1',ink);oval(0,-55,25,8,cream,ink);oval(0,-56,19,5,'#4bb6cd')
   for(let j=0;j<5;j++){const q=(j*.2+t*.74)%1
    for(const d of [-1,1])oval(d*22*q,-60-26*sin(q*PI),2.3,3,'#cefffb','#4f90ac',1)}
  }
  g.restore()
 }
 function paw(a,x,y,z,col){
  const {oval}=a
  oval(x,y+3*z,5.6*z,4.25*z,col)
  for(const i of [-1.5,-.5,.5,1.5])oval(x+i*4*z,y+(-6+2.2*abs(i))*z,1.7*z,2.6*z,col)
 }
 function cue(g,a,turn,u,t){
  const {oval,pen,ink,cream}=a,{x,y,arrow}=turn
  const ideal=u>=.47&&u<=.82,ring=ideal?'#ffd650':'#fff7dd'
  const r=still?22:28-10*clamp(u/.68),w=still?0:sin(t*6)*1.4
  oval(x,y,30+w,30+w,'#fff5bd47')
  oval(x,y,19,19,ink);oval(x,y,16.5,16.5,ideal?'#ffcd39':'#87f0d7')
  g.lineWidth=3;g.strokeStyle=ring;g.beginPath();g.arc(x,y,r,-PI*.5,-PI*.5+t2*max(.05,1-u));g.stroke()
  paw(a,x,y,1.35,ink)
  g.save();g.translate(x+(x>300?-28:28),y-14);g.rotate({ArrowUp:0,ArrowRight:PI/2,ArrowDown:PI,ArrowLeft:-PI/2}[arrow])
  oval(0,0,10.5,10.5,ink,cream,1.7);pen([-4,-1,0,-5,4,-1],cream,2.4);pen([0,-4,0,5],cream,2.4);g.restore()
 }
 function headsUp(g,a,s,progress){
  const {box,oval,path,ink,cream}=a,lap=min(f.laps,1+floor(progress))
  const badge=(x,y,w,h,fill)=>{
   path([x+5,y,x+w-5,y,x+w,y+5,x+w,y+h-5,x+w-5,y+h,x+5,y+h,x,y+h-5,x,y+5],fill,'#542638',2)
   box(x+5,y+2,w-10,1,'#ffffff33')
  }
  badge(12,11,119,32,'#381d39ed');paw(a,30,27,1.2,'#ffcd44')
  g.fillStyle=cream;g.textAlign='center';g.textBaseline='middle';g.font='bold 16px sans-serif'
  g.fillText(fr?'TOUR '+lap+'/'+f.laps:es?'VUELTA '+lap+'/'+f.laps:tr('LAP '+lap+'/'+f.laps,'第 '+lap+'/'+f.laps+' 圈'),81,28,82)
  const rush=s.left>0&&s.left<=6,mult=(s.mult||1)*(rush?2:1)
  if(mult>1){
   badge(384,11,54,32,rush?'#a12e44':'#381d39ed')
   g.fillStyle=cream;g.fillText('×'+mult,411,28,42)
  }
  badge(443,11,145,32,'#381d39ed')
  const n=s.stars?.()||0
  for(let j=0;j<3;j++){
   const poly=[]
   for(let q=0;q<10;q++){const h=PI*q*.2-PI/2,r=q%2?4.6:9;poly.push(460+j*21+cos(h)*r,27+sin(h)*r)}
   path(poly,j<n?'#ffd33d':'#84516a',j<n?'#ffefa4':'#99617d',1)
  }
  g.fillStyle=cream;g.fillText(String(round(s.score||0)),548,28,59)
 }
 function draw(T,game,end=0,card=false,hideHud=false){
  // c changes when an offline card or frame check uses a private canvas.
  const g=k.circuitCtx||c,person=k.drawPilot||pilot
  const {progress,bend,lean,boost,gap,opening,s,active,fraction,flash}=game,t=still?0:T
  const a=petCircuitArt(g),{oval,box,pen,tones,ink,white,pet,carry}=a
  const action=clamp(opening),final=ease(end/1.32),inPlay=action>=1&&!end
  const leader=chasing?spot(progress,bend):spot(progress+gap-.125,lean)
  const follower=chasing?spot(progress-gap,lean):spot(progress-.125,bend)
  // In the narrow ends of the oval keep heads apart in projection.
  follower.x+=(follower.x-300)*.084*abs((follower.x-300)/186)**2
  const dog=chasing?leader:follower,human=chasing?follower:leader
  // A projected oval gets narrow end-on. Keep the nearer runner a stride
  // lower at the bends so the other face stays visible behind them.
  const dy=human.y-dog.y,room=1-clamp(abs(dog.x-human.x)/75)
  const space=room*max(0,(dy>0?90:64)-abs(dy))*(dy>0?1:-1)
  dog.y-=space*.59;human.y+=space*.41
  const reach=ease((action-.11)/.42),leave=ease((action-.54)/.46)
  const start=spot(0,0),pickup=f.stole&&f.plate
  let px=dog.x,py=dog.y,dir=dog.dir
  if(pickup&&action<1){
   px=start.x+48*(1-reach);py=start.y-13*(1-reach)-(still?0:sin(reach*PI)*12)
   dir=-1
  }
  const X=mix(px,206,final),Y=mix(py,304,final)
  const runnerX=mix(human.x,325,final),runnerY=mix(human.y,288,final)
  const pair=f.runner==='both',runsTogether=pair?ease((action-.44)/.56):0
  const homeX=pickup?mix(start.x-97,43,leave):44,homeY=pickup?mix(start.y,288,leave):284
  const companionX=mix(mix(homeX,human.x+44,runsTogether),pair?419:93,final)
  const companionY=mix(mix(homeY,human.y-12,runsTogether),pair?284:282,final)
  const hx=pair?mix(start.x-54,95,leave):companionX+36+final*9,hy=pair?mix(start.y-25,312,leave):companionY-24+final*35
  const took=!pickup||action>.48
  const joy=!!end&&final>.68&&f.ending==='laugh'
  const laugh=(x,y,d)=>{
   for(let j=0;j<3;j++){const a=(j-1)*.58,v=9+(still?0:3*sin(7*t+j))
    pen([x+d*10*cos(a),y+10*sin(a),x+d*(10+v)*cos(a),y+(10+v)*sin(a)],ink,4);pen([x+d*10*cos(a),y+10*sin(a),x+d*(10+v)*cos(a),y+(10+v)*sin(a)],'#ffcf31',2.1)}
  }
  g.save();g.beginPath();g.rect(0,0,600,360);g.clip();backdrop(g,t)
  const layers=[]
  layers.push([235,()=>landmark(g,a,t)])
  const movePerson=(x,y,r,d,alt,run)=>{
   const laughHop=joy&&!still?4*abs(sin(t*10+(alt?1:0))):0,skid=inPlay&&boost<0&&run
   const pose=final>.72?(f.sit?'tuck':joy?'cheer':'idle'):run&&(inPlay||leave>0||end)?skid?'jump':'run':pickup&&!run?'throw':'idle'
   oval(x+r*8,y,26*r,4.5*r,'#32243b5c')
   oval(x,y+1,16*r,3.3*r,'#37223d43')
   person(x,y-laughHop,r,pose,d,alt)
   if(joy)laugh(x+(d<0?24:-24),y-r*(f.sit?36:47),-d)
  }
  layers.push([runnerY,()=>movePerson(runnerX,runnerY,1.55*human.z,final>.5?-1:human.dir,roles,true)])
  layers.push([companionY,()=>movePerson(companionX,companionY,1.45*(f.runner==='both'?human.z:1),pair?(final>.5?-1:inPlay?human.dir:1):1,!roles,pair||end>0&&final<.72)])
  if(f.plate){
   const [bright,tint,dark]=tones[f.plateColor]||tones.white
   layers.push([hy+32,()=>{
    oval(hx,hy+5,33,8,'#492d3255');oval(hx,hy,30,10,dark,ink,2.5);oval(hx,hy-3,29,9,tint,ink)
    oval(hx,hy-3,24,6,dark,bright,1.6);pen([hx-18,hy-4,hx-13,hy-6,hx-8,hy-6],white,1.8)
    if(!took){g.save();g.translate(hx+7,hy-9);g.scale(-1,1);carry(f.carries,t,k.prop,f);g.restore()}
   }])
  }
  layers.push([Y,()=>{
   const running=inPlay||pickup&&reach<1||end>0&&final<.8
   pet(X,Y,1.22*dog.z,final>.35?1:dir,t,running,f,took&&!!f.carries,k.prop,joy)
   if(pickup&&action>.42&&action<.83)laugh(X-30,Y-51,-1)
  }])
  layers.sort((a,b)=>a[0]-b[0]);for(const [,fn] of layers)fn()
  if(!still&&inPlay){
   for(const q of [dog,human])for(let j=0;j<3;j++){
    const u=(t*2.5+j/3)%1
    box(q.x-q.dir*(24+22*u),q.y-4-7*u,4-3*u,2,'#ffeeb69c')
   }
   if(boost>.12)for(let j=0;j<3;j++){
    const x=human.x-human.dir*32,y=human.y-12-j*8
    pen([x,y,x-human.dir*(15+j*4)*boost,y],'#ffef9d',2.5)
   }
  }
  if(!card&&inPlay&&active)cue(g,a,active,fraction,t)
  if(!card&&!end){
   if(flash?.life>0&&!still){g.save();g.globalAlpha=min(1,flash.life*4)
    const r=18+(.4-flash.life)*41;g.strokeStyle=flash.good?'#fff3a2':'#fd7958';g.lineWidth=3;g.beginPath();g.arc(flash.x,flash.y,r,0,t2);g.stroke();g.restore()}
   if(!hideHud)headsUp(g,a,s,progress)
  }
  g.restore()
 }
 function turn(i,radius){
  const mark=(i+.5)/turns+.144
  const a=spot(mark,radius),dx=a.x-300,dy=(a.y-219)*2.18
  a.arrow=abs(dx)>abs(dy)?(dx<0?'ArrowLeft':'ArrowRight'):(dy<0?'ArrowUp':'ArrowDown')
  return {...a,radius}
 }
 function stillFrame(which,t=2.1,hideHud=false){
  const middle=which==='play',final=which==='finale',progress=middle?.91:final?f.laps:0
  draw(t,{s:{score:0},progress,opening:middle||final?1:still?.36:clamp(t/2.35),gap:.125,bend:0,lean:0,boost:0,
   active:middle?turn(floor(progress*turns),-.55):null,fraction:.59},final?still?2:clamp(t/1.4)*2:0,!middle,hideHud)
 }
 return {
  id:'petCircuit',artScope:f.carries==='object'?'main':'stage',ownSet:true,noBurst:true,tip,goal,goals,waves:[seconds],names:[''],facts:f,
  cameo:(t,finish=false)=>stillFrame(finish?'finale':'intro',t),inspect:()=>stillFrame('play'),
  make(s){
   const span=s.left>0?s.left:seconds,lapTime=max(1,span-open-.34)
   const state={s,opening:0,progress:0,bend:0,lean:0,boost:0,gap:.125,active:null,fraction:0,flash:null}
   let index=-1,settled=false,drag=false,grace=0,good=0,confidence=.34
   const marks=Array.from({length:total},(_,i)=>turn(i,(s.rnd()<.5?-1:1)*(.52+.39*s.rnd())))
   const hitSize=37+min(9,3*(s.assist||0))+(still?5:0)
   function award(hit){
    if(settled||!state.active||!s.live)return
    const {x,y,radius}=state.active
    settled=true;grace=.16
    const perfect=hit&&state.fraction>=.47&&state.fraction<=.82
    state.flash={x,y,life:.4,good:hit}
    if(hit){
     good++;confidence=mix(confidence,perfect?1:.75,.39)
     state.boost=perfect?1:.55;state.lean=radius
     s.add(perfect?50:29,x,y-21,perfect?fr?'Sprint !':es?'¡Acelera!':tr('Sprint!','冲刺！'):'')
    }else{
     confidence*=.52;state.boost=-.46;state.lean=-radius
     s.slip(x,y-15,fr?'Écart':es?'Desvío':tr('Wide turn','跑偏了'))
    }
    state.active=null
   }
   function tap(x,y,held=false){
    if(!s.live||!Number.isFinite(x)||!Number.isFinite(y))return
    if(!held)drag=true
    if(!state.active||grace>0)return
    const hit=Math.hypot(x-state.active.x,y-state.active.y)<=hitSize
    if(hit||!held)award(hit)
   }
   return {
    finale:still?1.65:2.75,
    tap,move(x,y){if(drag)tap(x,y,true)},up(){drag=false},cancel(){drag=false},
    key(q){if(!/^Arrow(?:Left|Right|Up|Down)$/.test(q))return false
     if(state.active&&grace<=0)award(q===state.active.arrow);return true},
    bot(){if(state.active&&state.fraction>.57)award(true)},
    step(dt){
     if(!dt||!s.live)return
     const age=s.age,elapsed=age-open
     state.opening=clamp(age/open)
     if(state.flash)state.flash.life-=dt
     grace=max(0,grace-dt);state.boost*=Math.exp(-dt*3.1)
     if(elapsed<0)return
     const u=clamp(elapsed/lapTime),seq=u*total,i=floor(seq)
     if(i!==index){
      if(index>=0&&!settled&&state.active)award(false)
      index=i;settled=false;state.active=marks[i]||null
     }
     state.fraction=seq-i
     // Hold the start and finish exactly in place, even if a late turn is missed.
     const taper=min(1,u*15,(1-u)*15),targetGap=chasing?.194-.079*confidence:.095+.095*confidence
     state.gap=mix(state.gap,mix(.125,targetGap,taper),clamp(dt*4))
     state.progress=u*f.laps
     state.bend=mix(state.bend,(marks[i]?.radius||0)*taper,clamp(dt*2.5))
     state.lean*=Math.exp(-dt*.69)
     if(i>=total){state.active=null;state.gap=.125;state.bend=state.lean=0}
    },
    paint(t,dt,end=0){draw(t,state,end)},
    inspect:which=>stillFrame(which,2.1,true),
    status:()=>({lap:min(f.laps,1+floor(state.progress)),progress:state.progress,good,total,active:state.active&&{...state.active},fraction:state.fraction})
   }
  }
 }
}

// A single cached field can also back the sharing table or the opening shot.
export function petCircuitYard(k,options={},memory=k.memory||''){
 const f={ground:'grass',grill:false,route:false,...options},still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const {sin,cos,abs,round,floor,max,min,PI}=Math,t2=2*PI
 const spot=(u,way=0)=>{
  const a=(.33+u)*t2,s=sin(a),v=cos(a)
  return {x:300+v*(186+way*18),y:219+s*(85+way*13),z:1+s*.17,dir:s>0?-1:1}
 }
 const sky=k.p?.illustration?.sky,night=k.p?.illustration?.light==='night',dusk=k.p?.illustration?.light==='dusk'
 // The field and its stationary details are painted only once per game.
 let field=null,staged=false
 function terrain(g,custom){
  const {box,oval,pen,path,tube,ink,white,cream}=petCircuitArt(g)
  let seed=1977+(k.arrangement||0)
  const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)/16777216
  const grass=f.ground==='grass',sand=f.ground==='sand'
  function wash(x,y,w,h,colors){
   const grad=g.createLinearGradient(x,y,x,y+h)
   colors.forEach((q,j)=>grad.addColorStop(j/(colors.length-1),q))
   box(x,y,w,h,grad)
  }
  function leaves(x,y,r,i){
   const seed=round(r*1.4)
   const shades=i?['#183e3f','#2b6552','#459363','#6eb04a','#b9d55b']:['#203944','#30664d','#538d3d','#8ebb34','#e1d55b']
   for(let j=0;j<seed;j++){
    const a=rnd()*2*PI,h=rnd(),u=x+cos(a)*h*r,v=y+sin(a)*h*r*.77
    const b=round((.16+.28*rnd())*r),tone=shades[min(4,max(0,floor(1.4+(y-v)/r*2.7+rnd()*1.7)))]
    if(j<seed*.25)oval(u,v,b,b*.83,shades[0])
    else{box(u-b*.5,v-b*.29,b,b*.58,tone);box(u-b*.36,v-b*.41,b*.72,b*.84,tone)}
   }
  }
  function flower(x,y,z,sun){
   const a=round(3*z),col=sun?['#fbac77','#ffe4be','#fff5dc']:['#a873c1','#ec8eab','#ffe2f0']
   for(let j=0;j<11;j++){
    const X=x+(rnd()-.5)*10*z,Y=y+(rnd()-.5)*8*z
    box(X,Y,a+1,a+1,col[0]);box(X,Y-1,a,a,col[1]);if(rnd()>.5)box(X,Y-1,2,2,col[2])
   }
  }
  function cluster(x,y,z=1){
   // Layered petals retain a readable silhouette at phone size.
   g.save();g.translate(round(x),round(y));g.scale(z,z)
   for(let j=0;j<16;j++){
    const r=(j%8-3.5)*.57,dx=(19+rnd()*15)*sin(r),dy=-(16+rnd()*14)*cos(r)
    path([0,0,dx*.37+dy*.27,dy*.56-dx*.27,dx,dy,dx*.47-dy*.25,dy*.54+dx*.25],j<8?'#215849':'#48863d','#184339',1)
    pen([dx*.27,dy*.27,dx*.74,dy*.74],j<8?'#528b45':'#9cbe49',1)
   }
   for(const [u,v,i] of [[-14,-17,0],[1,-25,1],[13,-13,0],[-6,-10,1]]){
    const colors=i?['#723e74','#c067a0','#ef93b8','#ffe1c3']:['#403c79','#7163bd','#76a1e1','#deedfa']
    oval(u,v,10,8,colors[0])
    for(let j=0;j<32;j++){
     const a=rnd()*t2,l=rnd()*9,b=cos(a)*l,h=sin(a)*l*.88
     const q=floor(1.65-h*.105+rnd()*.56)
     box(u+b-3,v+h-1,5,4,colors[min(2,q)])
     if(h<=0||j%4===0)box(u+b-2,v+h-2,3,2,colors[min(3,q+1)])
    }
   }
   g.restore()
  }
  if(custom){
   // The stage is a background only. Keep the route and playable object live.
   g.save();g.imageSmoothingEnabled=true;g.drawImage(k.stage,0,0,600,360);g.restore()
  }else if(grass){
   wash(0,0,600,126,night?['#22204f','#63435e','#e58a6c']:['#76bad3','#fae0a3','#ffaf5b'])
   for(let j=0;j<24;j++)leaves(j*28,39+rnd()*16,23+rnd()*22,j%2)
   // Wood grain and uneven planks break up the fence silhouette.
   if(f.grill||/\b(?:backyard|yard|garden|patio)\b|院子|花园|花園/i.test(memory)){
    box(0,43,600,67,'#542f2d')
    for(let x=-8;x<600;x+=14){
     const y=35+round(4*rnd())
     path([x,y+2,x+3,y,x+10,y,x+13,y+3,x+13,109,x,109],rnd()<.6?'#bb6951':'#cb7755','#6e3a36',1.7)
     box(x+1,y+3,2,61,'#ee9d69');box(x+10,y+6,2,51,'#9f4a3e')
     for(let j=0;j<3;j++)box(x+3+rnd()*6,y+6+rnd()*32,1,6+rnd()*18,'#6b342d4c')
    }
    for(const y of [54,90]){box(0,y,600,8,'#643431');box(0,y,600,5,'#b25c39');box(0,y,600,2,'#edac69')}
    for(let j=0;j<6;j++){const X=20+107*j;box(X-2,32,14,70,'#5a3333');box(X,34,10,69,'#c56e43');box(X,34,3,66,'#eaa364');box(X-3,29,16,6,'#7c4036');box(X-3,29,16,2,'#f4ae66')}
   }
   wash(0,99,600,261,['#47662f','#85a63b','#adbb42','#b2c545','#8aaa40'])
   // Dappled sunlight and the long, broken shadows of the canopy.
   for(let side=0;side<2;side++){
    g.save();if(side){g.translate(600,0);g.scale(-1,1)}
    path([0,98,251,99,214,106,228,109,165,122,200,122,159,133,84,147,110,149,45,170,58,173,0,211],'#173e306c',null)
    for(let j=0;j<440;j++){
     const x=rnd()*210,y=105+(1-x/250)**1.5*rnd()*105
     box(x,y,2+rnd()*13,1+rnd()*2,j%5?'#224d3337':'#e7cf5173')
    }
    for(let j=0;j<90;j++){
     const x=rnd()*180,y=104+(1-x/200)*rnd()*38
     box(x,y,4+rnd()*7,2,'#dfce53a3');box(x+1,y-1,3,1,'#ffeb7d')
    }
    g.restore()
   }
   for(let j=0;j<4200;j++){
    const x=rnd()*600,y=98+rnd()*262,n=rnd()
    box(x,y,n*5+1,1+n, n<.58?'#29652d38':'#fff59570')
    if(rnd()<.09)box(x+2,y-2,1,3,'#71843f55')
   }
   for(let j=0;j<290;j++){
    const x=rnd()*600,y=rnd()*206+143
    pen([x-3,y-3,x,y,x+2,y-5],'#45883b62',1.4);box(x+3,y-2,2,1,'#efe76983')
   }
   for(let j=0;j<26;j++){
    const x=j*24,y=99-(j%5),r=j<3||j>22?25:13
    leaves(x,y,r+rnd()*6,j%2)
    if(j%3===1)flower(x,y-3,1+rnd(),j%2)
   }
   for(const [x,y,z] of [[54,100,.75],[213,98,.81],[391,102,.56],[518,106,1.1]])cluster(x,y,z)
   for(let j=0;j<2;j++){
    const x=j?578:15
    path([x-15,115,x-11,77,x-18,11,x+7,0,x+12,77,x+20,113],'#673d36',ink,3)
    const dir=j?-1:1
    pen([x+8,99,x+1,64,x+4,37],'#ab6042',4)
    pen([x,78,x+dir*18,38,x+dir*55,17],'#562f34',15)
    pen([x+dir*5,78,x+dir*22,40,x+dir*56,20],'#a86037',4)
    for(let a=0;a<10;a++)leaves(x+dir*(a*15-12),a<4?15:-8,35+rnd()*13,a%2)
    leaves(x+dir*5,116,31,j)
    for(let a=0;a<7;a++){
     const u=x+dir*(8+rnd()*85),v=17+rnd()*13
     for(let q=0;q<12;q++)box(u+rnd()*19,v+rnd()*9,3,3,q%3?'#8dad3f':'#e0d45f')
    }
   }
   if(f.grill||night||dusk){
    for(let a=0;a<2;a++){
     const left=35+255*a
     let u=left,v=12
     for(let i=1;i<=26;i++){
      const x=left+i*10,y=12+23*sin(i*PI/26)
      pen([u,v,x,y],'#4d2831',1.6);u=x;v=y
      if(i%5===3){
       for(const r of [14,10,7])oval(x,y+8,r,r,'#ffd84025')
       box(x-1,y,3,5,ink);box(x-5,y+4,10,12,'#7c3036');box(x-4,y+5,8,10,'#ff9d26');box(x-3,y+6,5,8,'#ffe785');box(x-2,y+6,2,6,'#fffdd3')
      }
     }
    }
   }
   if(f.grill){
    oval(109,126,35,6,'#3942296e')
    for(const a of [-1,1])tube([108+11*a,95,106+18*a,125],3)
    for(const q of [-1,1])oval(106+q*18,124,5,5,'#392736',ink,1.5)
    path([82,82,83,92,90,101,103,105,117,104,127,98,133,89,133,82],'#2c2b3c',ink,3)
    pen([85,88,91,98,103,101],'#6b6474',3);pen([90,92,96,97],'#b6ada5',2)
    path([83,80,84,70,90,60,104,56,119,58,129,67,132,79],'#393448',ink,3)
    pen([86,72,92,63,104,59],'#8b8090',3);pen([102,56,102,51,113,51,113,57],ink,3)
    oval(108,82,25,5,'#6d3132',ink,2.4);oval(108,82,21,3,'#ee693d')
    for(let j=0;j<7;j++)box(90+6*j,80,2,5,'#462638')
    box(79,85,58,3,'#dfb3a4');box(80,85,19,1,white)
   }
   for(let side=0;side<2;side++)for(let j=0;j<9;j++){
    const x=side?604-j*16:j*16,y=349+2.7*j
    leaves(x,y,27-j,side)
    if(!(j%3))flower(x,y-10,1.7,side)
   }
   for(let side=0;side<2;side++){
    g.save();if(side){g.translate(600,0);g.scale(-1,1)}
    for(let j=0;j<53;j++){
     const x=rnd()*104,h=(1-x/190)*(15+30*rnd()),d=rnd()*42-21
     path([x-5,361,x+d*.38-3,360-h*.69,x+d,360-h,x+d*.62+3,360-h*.7,x+4,361],j%3?'#296644':'#7a9930','#204b36',1)
     pen([x,357,x+d*.47,360-h*.7,x+d,360-h],j%3?'#529144':'#d8ce50',2)
    }
    for(const [x,y,z] of [[18,334,1.1],[60,346,.94],[96,355,.7]]){
     pen([x+2,363,x,y],'#174b31',3)
     for(let a=0;a<5;a++)oval(x+cos(a*t2/5)*z*5,y+sin(a*t2/5)*z*4,z*3.2,z*3,white,'#f5bc6b',1)
     oval(x,y,z*3.5,z*2.8,'#ffb323','#ab4c32',1.3)
    }
    g.restore()
   }
   if(night||dusk)box(0,0,600,360,night?'#3022647a':'#df592326')
  }else if(sand){
   wash(0,0,600,54,night?['#142d4f','#ed7b78']:['#63bfe1','#ffffc1'])
   wash(0,53,600,70,['#166c94','#54d8d1','#baf5cf'])
   wash(0,120,600,240,['#ffd893','#ffdf9c','#edb178'])
   for(let j=0;j<270;j++)box(rnd()*600,56+rnd()*63,rnd()*17+1,2,'#fffadc8c')
   for(let j=0;j<880;j++)box(rnd()*600,128+rnd()*232,rnd()*3+1,1.5,j%2?'#b1673f4d':'#ffffcea2')
   for(let j=0;j<42;j++)oval(15*j,120+2*sin(j*.7),11,4,cream)
  }else{
   wash(0,0,600,123,['#7f4551','#f4b880']);box(0,103,600,17,'#6c3641');box(0,104,600,3,'#fdd895')
   for(let i=0;i<2;i++){
    const X=i?448:48
    box(X-4,6,102,92,ink);box(X,10,94,84,'#ffdf9d');box(X+4,14,86,76,night?'#425993':'#68a3bb')
    box(X+46,11,4,82,'#c78257');box(X,49,96,4,'#c78257')
    for(let j=0;j<2;j++){const a=X+j*78;path([a-6,8,a+22,8,a+14,48,a+21,101,a-6,99],'#c65552','#782c42',2);box(a+4,10,4,84,'#f38a63')}
    box(X-10,94,112,5,'#603046')
   }
   box(0,119,600,241,'#985747')
   for(let j=0;j<12;j++)for(let x=j%2?-78:0;x<611;x+=131){
    box(x,120+j*22,129,20,j%3?'#e8a366':'#db8c59')
    box(x,121+j*22,128,2,'#fac484');for(let a=0;a<3;a++)box(x+6+rnd()*70,124+j*22+rnd()*11,30+rnd()*18,1,'#ac57576a')
   }
  }
  if(!f.route)return
  // The path stays visible on a busy custom stage without obscuring the scene.
  for(const [a,w] of [[.18,20],[.37,12]]){
   g.save();g.globalAlpha=a;g.beginPath();g.ellipse(300,219,186,85,0,0,t2);g.lineWidth=w;g.strokeStyle=grass?'#ffbe63':'#fff7ce';g.stroke();g.restore()
  }
  if(grass)for(let i=0;i<760;i++){
   const k=spot(i/760,rnd()*1.25-.625)
   box(k.x,k.y,1+3*rnd(),1+rnd(),i%3?'#fad0527a':'#814d3048')
  }
  for(let i=0;i<38;i++){const r=spot(i/38,i%2?.14:-.14)
   g.save();g.translate(r.x,r.y);g.rotate(t2*i/38+PI);oval(0,1,3,2.2,'#69301fb8')
   for(const a of [-2.6,0,2.6])oval(a,-2+abs(a)*.32,1.1,1,'#69301fb8');g.restore()
  }
 }
 function backdrop(g,T){
  const has=!!(k.stage?.complete&&k.stage.naturalWidth)
  if(!field||has!==staged){
   const layer=k.newCanvas?.(600,360)||(typeof document!=='undefined'&&document.createElement?document.createElement('canvas'):null)
   if(layer?.getContext&&layer!==g.canvas){layer.width=600;layer.height=360;const ctx=layer.getContext('2d');if(ctx&&ctx!==g){terrain(ctx,has);field=layer;staged=has}}
  }
  if(field){g.save();g.imageSmoothingEnabled=false;g.drawImage(field,0,0,600,360);g.restore()}
  else terrain(g,has)
  const {oval,box}=petCircuitArt(g)
  if(f.grill&&!has&&f.ground==='grass'&&!still)for(let j=0;j<7;j++){const h=(j/7+T*.38)%1;oval(119+sin(h*8+T)*5+h*10,77-h*53,1+7*h,1+6*h,'#fff4da44')}
  if(!still&&['rain','snow','petals','leaves'].includes(sky)){
   const rain=sky==='rain'
   for(let j=0;j<32;j++){let x=(j*113+T*16+8*sin(T+j))%600,y=(j*87+T*(rain?139:24))%360;box(x,y,2,rain?9:3,rain?'#ceeaff77':sky==='snow'?'#ffffffaa':sky==='leaves'?'#e98d44cc':'#ffbfcecc')}
  }
 }

 return backdrop
}
