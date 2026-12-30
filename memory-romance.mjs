// Offline Spanish and French evidence extraction. The vocabulary describes
// individual words and physical gestures, never complete games. Keep offsets
// into the original string through every step, including elisions and accents.
import {propRows} from './memory-pixel-props.mjs'
import {memoryBackdropFor} from './memory-scenery.mjs'
import {compileLocalProgram} from './memory-procedure.mjs'

const words=s=>Array.from(s.matchAll(/[\p{L}\p{M}]+|\d+/gu),m=>({
 text:m[0],key:m[0].normalize('NFC').toLowerCase(),start:m.index,end:m.index+m[0].length
}))
const contains=(list,v)=>list.split(' ').includes(v)
const numeral={deux:2,trois:3,quatre:4,cinq:5,dos:2,tres:3,cuatro:4,cinco:5}
const countOf=s=>numeral[s]||(/^[2-5]$/u.test(s)?Number(s):1)
const upper=s=>s[0].toUpperCase()+s.slice(1)
const dyes={
 red:'rouge rouges rojo roja rojos rojas',green:'vert verte verts vertes verde verdes',
 blue:'bleu bleue bleus bleues azul azules',yellow:'jaune jaunes amarillo amarilla amarillos amarillas',
 purple:'violet violette violets violettes morado morada morados moradas violeta',
 brown:'brun brune marron marrón',white:'blanc blanche blancs blanches blanco blanca blancos blancas',
 orange:'orange oranges naranja naranjas',pink:'rose roses rosa rosas'
}
const dye=s=>Object.keys(dyes).find(k=>contains(dyes[k],s))

// Each alias keeps its native article. Keep the sender's spelling in the
// displayed name. The article is used only to form a grammatical instruction.
const lexicon=[
 ['cat','orange','le chat|la chatte|le chaton','el gato|la gata|el gatito|la gatita'],
 ['dog','brown','le chien|la chienne|le chiot','el perro|la perra|el perrito|la perrita'],
 ['rabbit','white','le lapin','el conejo'],
 ['cookie','brown','le biscuit|le cookie|la galette','la galleta'],
 ['sandwich','yellow','le sandwich','el bocadillo|el sándwich|el sandwich'],
 ['croissant','brown','le croissant','el cruasán|el croissant'],
 ['strawberry','red','la fraise','la fresa|la frutilla'],
 ['macaron','pink','le macaron','el macarrón'],
 ['chocolate','brown','le chocolat','el chocolate'],
 ['popcorn','yellow','le pop-corn|le popcorn','las palomitas|el pochoclo'],
 ['icecream','pink','la glace','el helado'],
 ['cake','pink','le gâteau|le gâteau d’anniversaire','la tarta|el pastel'],
 ['egg','white','l’œuf|l’oeuf','el huevo'],
 ['bread','brown','le pain','el pan'],
 ['pizza','orange','la pizza','la pizza'],
 ['pancake','yellow','la crêpe|le pancake','la tortita|el panqueque'],
 ['tart','yellow','la tarte','la tartaleta'],
 ['waffle','brown','la gaufre','el gofre'],
 ['steak','brown','le steak','el filete|el bistec'],
 ['chicken','orange','le poulet','el pollo'],
 ['cup','white','la tasse|le verre|le thé','la taza|el vaso|el té'],
 ['coffee','brown','le café','el café'],
 ['lemonade','yellow','la limonade','la limonada'],
 ['milk','white','le lait','la leche'],
 ['cheese','yellow','le fromage','el queso'],
 ['butter','yellow','le beurre','la mantequilla'],
 ['sugar','white','le sucre','el azúcar'],
 ['flour','white','la farine','la harina'],
 ['salt','white','le sel','la sal'],
 ['honey','yellow','le miel','la miel'],
 ['water','blue','l’eau','el agua'],
 ['bottle','green','la bouteille','la botella'],
 ['plate','white','l’assiette|le plat','el plato'],
 ['bowl','blue','le bol','el cuenco|el tazón'],
 ['bucket','red','le seau','el cubo|el balde'],
 ['pan','brown','la poêle','la sartén'],
 ['table','brown','la table','la mesa'],
 ['chair','brown','la chaise','la silla'],
 ['bench','brown','le banc','el banco'],
 ['ball','red','la balle|le ballon','el balón|la pelota'],
 ['racket','blue','la raquette','la raqueta'],
 ['balloon','red','le ballon de baudruche','el globo'],
 ['kite','orange','le cerf-volant','la cometa'],
 ['mitten','red','le gant|la moufle','el guante|la manopla'],
 ['scarf','red','l’écharpe|le foulard','la bufanda|el pañuelo'],
 ['sleeve','blue','la manche','la manga'],
 ['hat','red','le bonnet|le chapeau','el gorro|el sombrero'],
 ['shoes','brown','les chaussures','los zapatos|las zapatillas'],
 ['sock','yellow','la chaussette','el calcetín'],
 ['sweater','green','le pull','el suéter|el jersey'],
 ['blanket','blue','la couverture','la manta'],
 ['pillow','pink','l’oreiller','la almohada'],
 ['umbrella','blue','le parapluie','el paraguas'],
 ['glasses','blue','les lunettes','las gafas|los lentes|los anteojos'],
 ['watch','brown','la montre','el reloj'],
 ['ring','yellow','la bague|l’anneau','el anillo'],
 ['key','yellow','la clé|la clef','la llave'],
 ['phone','blue','le téléphone|le portable','el teléfono|el móvil|el celular|la videollamada'],
 ['camera','brown','l’appareil photo|l’appareil','la cámara'],
 ['photo','white','la photo','la foto|la fotografía'],
 ['letter','white','la lettre|la carte postale','la carta|la postal'],
 ['book','red','le livre|le cahier','el libro|el cuaderno'],
 ['pencil','yellow','le crayon','el lápiz'],
 ['gift','pink','le cadeau','el regalo'],
 ['suitcase','brown','la valise|le bagage','la maleta|el equipaje'],
 ['wallet','brown','le portefeuille','la cartera|la billetera'],
 ['passport','red','le passeport','el pasaporte'],
 ['spoon','white','la cuillère|la cuiller','la cuchara'],
 ['shirt','blue','la chemise|la veste','la camisa|la camiseta|la chaqueta'],
 ['napkin','white','la serviette','la servilleta|la toalla'],
 ['soup','orange','la soupe','la sopa'],
 ['box','brown','la boîte|le carton','la caja'],
 ['jar','blue','le bocal','el tarro|el frasco'],
 ['sleeper','blue','l’épaule','el hombro'],
 ['puddle','blue','la flaque','el charco'],
 ['backpack','green','le sac à dos|le sac','la mochila|la bolsa'],
 ['map','brown','la carte|le plan','el mapa'],
 ['ticket','white','le billet|le ticket','la entrada|el billete|el boleto'],
 ['train','blue','le train|le métro|le tram','el tren|el metro|el tranvía'],
 ['traindoor','blue','les portes|la porte','las puertas|la puerta'],
 ['car','red','la voiture|le taxi','el coche|el carro|el auto|el taxi'],
 ['plane','white','l’avion|le vol','el avión|el vuelo'],
 ['bus','yellow','le bus|le car','el autobús|el bus'],
 ['boat','brown','le bateau|la barque|le canoë|le voilier','la barca|el barco|el bote|la canoa|el velero'],
 ['bike','blue','le vélo|la bicyclette','la bicicleta|la bici'],
 ['buoy','orange','la bouée','la boya'],
 ['oar','brown','la rame|la pagaie','el remo'],
 ['shell','white','le coquillage','la concha|la caracola'],
 ['fish','yellow','le poisson','el pez'],
 ['rock','brown','la pierre|le caillou','la piedra'],
 ['leaf','green','la feuille','la hoja'],
 ['tree','green','l’arbre','el árbol'],
 ['plant','green','le pot|la plante|le basilic','la maceta|la planta|la albahaca'],
 ['flower','pink','la fleur|la rose|le bouquet','la flor|la rosa|el ramo'],
 ['cactus','green','le cactus','el cactus'],
 ['fountain','blue','la fontaine','la fuente'],
 ['gate','brown','la sortie|la grille','la salida|la verja'],
 ['candle','yellow','la bougie','la vela'],
 ['star','yellow','l’étoile','la estrella'],
 ['heart','red','le cœur|le coeur','el corazón'],
 ['moon','white','la lune','la luna'],
 ['snowman','white','le bonhomme de neige','el muñeco de nieve'],
 ['guitar','brown','la guitare','la guitarra'],
 ['drum','red','le tambour','el tambor'],
 ['piano','brown','le piano','el piano'],
 ['violin','brown','le violon','el violín'],
 ['hands','pink','la main|les mains','la mano|las manos']
]

function vocabulary(fr){
 const entries=new Map()
 for(const [kind,color,f,e] of lexicon)for(const alias of (fr?f:e).split('|')){
  const [article,...parts]=alias.split(/ |’/u)
  const word=parts.join(' ')
  const add=(term,det)=>entries.set(term,{kind,color,article:det})
  add(word,article==='l'?'l’':article+' ')
  if(!contains('les las los',article)&&!/[sx]$/u.test(word)&&parts.length===1){
   const plural=fr?word+'s':word.replace(/ón$/u,'on')+(/[aeiouáéó]$/u.test(word)?'s':'es')
   add(plural,fr?'les ':article==='la'?'las ':'los ')
  }
 }
 return entries
}
const vocab={fr:vocabulary(true),es:vocabulary(false)}

// A few small silhouettes that do not exist in the common prop library.
// A dyed foreground, highlights and a plum edge at native 12×12 resolution.
const silhouettes={
 water:'.....11 ....1E71 ....1E71 ...1E7771 ..1E777781 .1EE7777781 .1E77777881 ..17777881 ...118811',
 bucket:'...111111 ..1EEEEEE1 .1333333331 .1E344433B1 ..1E3443B1 ..1E3443B1 ..1E3443B1 ...1333B1 ...111111',
 sleeve:'..11111 .1hhmmmm1 .1hmmmmms1 ..1mm11ms1 ...11.1ms1 ......1ss1 .....1hhhh1 ......1ms1 .......11',
 plant:'...11..111 ..1991199A1 .1AA999AA1 ..11A9A11 ...11A11 ..1FFFF551 ..11111111 ...1FCBB1 ...1FCBB1 ....1111',
 buoy:'.....11 ....1hm1 ....1hm1 ...1hmms1 ...1EEEE1 ..1E222221 ..1hmmmms1 ..1mmmsss1 ...111111',
 oar:'........11 .......1h1 ......1m1 .....1m1 ....1m1 ..11m1 .1hm1 .1mm1 .1ss1 ..11',
 fountain:'...17..71 ..1E7117E1 .17.1771.71 ....1771 ...1C22C1 ....1CC1 .1E777777E1 ..1CCCCCC1 ...111111'
}
function drawable(kind,color){
 const art=silhouettes[kind]
 if(!art)return propRows(kind,color)
 const [h,m,s]=({red:'43B',blue:'E78',yellow:'265',orange:'6FB',brown:'5CB',green:'29A',pink:'243',purple:'4D8',white:'E2C'})[color]
 const rows=art.split(' ').map(row=>row.replace(/[hms]/gu,c=>({h,m,s})[c]).padEnd(12,'.'))
 while(rows.length<11)rows.unshift('............')
 return [...rows,'............']
}

// Regular inflections and irregular forms map to the same hand movement.
// Infinitives are deliberately excluded unless a clause proves completion.
const gestures=[
 ['delay','stay straight settle','retard-','retras- demor-','Attends # malgré le retard','Espera # a pesar del retraso'],
 ['whisper','echo wave give','chuchot- murmur-','susurr- murmur-','Chuchote à l’oreille','Susurra al oído'],
 ['laugh','echo wave lift','ri riait riais riions rigol- glouss-','reí reíste reímos reía reías reíamos rió rio reído entró entraron','Laisse venir le rire','Suelta la risa'],
 ['burst','release arc lift','éclat-','estall- solt-','Éclate de rire','Suelta la carcajada'],
 ['hush','stay straight settle','retenu retenais retenait retenir étouff-','aguant- contuve contuviste contuvimos contener aguantar','Retiens le rire','Aguanta la risa'],
 ['meet','carry arc meet','regard- crois-','mir- cruz-','Croise son regard','Cruza la mirada'],
 ['smile','carry arc lift','souri souriais souriait','sonreí sonreíste sonrió sonreímos','Souris','Sonríe'],
 ['sleep','stay straight settle','endormi endormie endormis endormies dormi dormait dormais','dormí dormiste dormimos durmió dormido dormida','Ferme les yeux','Cierra los ojos'],
 ['trip','trace zigzag spill','trébuch-','tropecé tropezaste tropezó tropezamos resbalé resbalaste resbalamos','Suis le faux pas','Sigue el tropiezo'],
 ['leap','release arc meet','saut- bondi','salt-','Suis le saut de #','Sigue el salto de #'],
 ['carry','steady wave settle','port- transport- déplac-','transport- cargué cargaste cargó cargamos','Porte #','Carga #'],
 ['lend','carry arc give','prêt-','prest-','Prête #','Presta #'],
 // verb, control / path / result, French roots, Spanish roots, imperatives
 ['cut','trace straight scatter','coup- découp- tranch- divisé','cort- divid+ part+','Découpe #','Corta #'],
 ['give','carry arc give','donn- offert offerte tendu tendue pass- apport- rendu rendue rapport-','di diste dio dimos dieron regal- ofrec+ traje trajiste trajo trajimos devolví devolviste devolvió pasé pasaste pasamos','Tends #','Entrega #'],
 ['share','carry straight give','partag- réparti répartie','repart+ compart+','Partage #','Reparte #'],
 ['pour','steady arc meet','vers- ajout- rempli remplie','vertí vertiste vertió vertimos añad+ ech- llen-','Verse #','Vierte #'],
 ['mix','trace loop spin','mélang- remu- fouett-','mezcl- removí removiste removió removimos bat+','Remue #','Mezcla #'],
 ['make','carry arc settle','prépar- cuisin- confectionn- fait faite','prepar- cocin- horne- hice hiciste hizo hicimos hecho','Prépare #','Prepara #'],
 ['drop','trace arc spill','tomb- renvers- lâch- échapp- gliss-','caí caíste cayó caímos cayeron caía derram- volqué volcaste volcó volcamos resbal-','Suis la chute de #','Sigue la caída de #'],
 ['catch','intercept arc meet','attrap- rattrap- intercept-','atrap- agarr- cogí cogiste cogió cogimos recogimos','Attrape #','Atrapa #'],
 ['wipe','uncover wave reveal','essuy- nettoy- séch-','limpi- secaste sequé secó secamos frot-','Essuie #','Limpia #'],
 ['snatch','intercept arc leave','volé volée dérob- chip- emport-','rob- arrebat-','Emporte #','Llévate #'],
 ['cover','intercept straight hide','couvert couverte recouvert recouverte protégé protégée','tap- cubr+ protegí protegiste protegió protegimos','Couvre #','Tapa #'],
 ['hide','carry zigzag hide','cach-','escond+ ocult-','Cache #','Esconde #'],
 ['lose','trace zigzag hide','perdu perdue perdus perdues égar-','perdí perdiste perdió perdimos perdieron','Suis la piste','Sigue el rastro'],
 ['search','trace zigzag hide','cherch- fouill-','busqué buscaste buscó buscamos buscaron buscaba buscabas buscábamos buscado rastre-','Cherche #','Busca #'],
 ['find','uncover arc reveal','trouv- retrouv- repér-','encontr- hall-','Repère #','Localiza #'],
 ['lift','carry arc lift','ramass- relev- soulev- récupér-','recogí recogiste recogió recogieron levant- recuper-','Soulève #','Levanta #'],
 ['take','carry straight lift','pris prise emmen-','tom- llev-','Prends #','Toma #'],
 ['set','carry straight settle','pos- dépos- laiss- rang-','dej- guard- coloqué colocaste colocó colocamos puse pusiste puso pusimos','Pose #','Coloca #'],
 ['throw','release arc give','lanc- jet-','lancé lanzaste lanzó lanzamos tir- arroj-','Lance #','Lanza #'],
 ['hit','release straight spin','frapp- renvoy- shoot-','golpe- pate- devolvimos','Frappe #','Golpea #'],
 ['chase','steady loop meet','poursuivi poursuivie poursuivis poursuivies poursuivait poursuivais','perseguí perseguiste persiguió perseguimos persiguieron perseguía perseguías','Suis la course','Sigue la carrera'],
 ['run','steady zigzag lift','couru courais courait courions','corr+','Cours vers #','Corre hacia #'],
 ['return','trace arc settle','retourn- revenu revenue revenus revenues','volví volviste volvió volvimos regres-','Retourne sur tes pas','Vuelve sobre tus pasos'],
 ['walk','trace wave settle','march- travers- parcouru longé','camin- pase- cruzamos crucé cruzaste cruzó','Suis le chemin','Sigue el camino'],
 ['ride','steady straight settle','mont- roul- voyag- pédal-','mont- viaj- pedale- sub+','Suis le trajet','Sigue el trayecto'],
 ['stop','intercept straight settle','arrêt- stopp-','paré paraste paró paramos detuvimos detuvo','Marque l’arrêt','Haz una parada'],
 ['exit','carry straight settle','descendu descendue descendus descendues','baj-','Descends','Baja'],
 ['miss','trace straight leave','rat- manqu-','','Regarde partir #','Mira cómo se va #'],
 ['close','carry straight hide','ferm- referm-','cerr-','Ferme #','Cierra #'],
 ['open','carry arc reveal','ouvert ouverte ouverts ouvertes dépli-','abr+ desplegamos desplegaste desplegó','Ouvre #','Abre #'],
 ['row','echo wave meet','ram- pagay-','rem-','Rame en cadence','Rema al compás'],
 ['swim','trace wave meet','nag- plong-','nad- buce-','Nage vers #','Nada hacia #'],
 ['water','steady arc settle','arros-','regué regaste regó regamos regaron regaba regabas regábamos','Arrose #','Riega #'],
 ['plant','carry straight settle','plant- sem-','plant- sembr-','Plante #','Planta #'],
 ['pick','carry arc lift','cueilli cueillie cueillies récolt-','cosech- recolect-','Cueille #','Recoge #'],
 ['photo','intercept straight settle','photographi- cadr-','fotografi- retrat- saqué sacaste sacó sacamos sacaron','Photographie #','Fotografía #'],
 ['fly','trace wave lift','volait volais volions','vol-','Guide #','Guía #'],
 ['watch','stay straight settle','regard- admir- observ-','mir- observ- admir-','Regarde #','Mira #'],
 ['wait','stay straight settle','attendu attendais attendait attendions patient-','esper-','Attends un instant','Espera un instante'],
 ['write','trace wave settle','écrit écrite rédig- dessin-','escrib+ dibuj-','Trace les lignes','Traza las líneas'],
 ['read','stay straight settle','lu lue lisais lisait','leí leíste leyó leímos leía leías','Lis #','Lee #'],
 ['light','intercept arc reveal','allum- illumin-','encend+ ilumin-','Allume #','Enciende #'],
 ['blow','release wave leave','souffl- éteint éteinte','sopl- apagué apagaste apagó apagamos','Souffle doucement','Sopla despacio'],
 ['play','echo wave spin','joué jouais jouait jouions chant-','toqué tocaste tocó tocamos cant-','Suis le rythme','Sigue el ritmo'],
 ['dance','trace loop spin','dans-','bail-','Suis les pas','Sigue los pasos'],
 ['hug','stay arc meet','serré serrée serrés enlac-','abracé abrazaste abrazó abrazamos abrazaba abrazabas abrazado','Reste dans ses bras','Prolonga el abrazo'],
 ['hold','stay straight meet','tenu tenue tenais tenait gard-','sostuve sostuviste sostuvo sostenía agarramos sujet-','Tiens #','Sujeta #'],
 ['call','carry arc meet','appel- téléphon-','llam- telefone-','Passe le coup de fil','Haz la llamada'],
 ['stay','stay straight settle','rest- accompagn- veill-','acompañ- quedé quedaste quedamos','Reste tout près','Quédate cerca'],
 ['sit','stay straight settle','assis assise assises','senté sentaste sentamos','Reste un instant','Quédate un rato']
]
function forms(roots,fr){
 if(!roots)return []
 return roots.split(' ').flatMap(root=>{
  if(!/[-+]$/u.test(root))return [root]
  const stem=root.slice(0,-1)
  const endings=fr?'é ée és ées ais ait ions iez aient':root.endsWith('+')?
   'í iste ió imos isteis ieron ía ías íamos ían ido':'é aste ó amos asteis aron aba abas ábamos aban ado'
  const result=endings.split(' ').map(e=>stem+e)
  if(fr&&stem.endsWith('g'))result.push(...['eais','eait','eaient'].map(e=>stem+e))
  return result
 })
}
function dictionary(fr){
 const map=new Map()
 for(const [id,motion,f,e,frAction,esAction] of gestures){
  const [control,curve,effect]=motion.split(' ')
  for(const form of forms(fr?f:e,fr))if(!map.has(form))map.set(form,{id,control,curve,effect,action:fr?frAction:esAction})
 }
 return map
}
const verbs={fr:dictionary(true),es:dictionary(false)}
function language(tokens){
 let es=0,fr=0,clue=false
 for(const {key:k} of tokens){
  if(verbs.fr.has(k)||verbs.es.has(k)||contains('je tu nous le du des dans avec une ensemble est où mis las el del ese una mi los por contigo juntos nuestro nuestra',k)||/[áàçéèíñóúœ]/u.test(k))clue=true
  if(contains('je j dans sur nous mon ma mes notre nos tes tu le les un une des du aux avec où ensemble chez on et est puis sans au pendant était après jamais ce cette de la en',k))fr++
  if(contains('el en mi mis su sus lo del tu tus la los las una nos un para por que juntos con hasta mientras yo ese día fue nunca de al después pero nuestro nuestra durante',k))es++
  if(verbs.fr.has(k)||contains('étais était avons avez étaient suis voulais voulait',k))fr+=3
  if(verbs.es.has(k)||contains('tú él intentó hemos habíamos',k))es+=3
  if(/[ñóí¿¡]/u.test(k))es+=2
  if(/[àèçœ]/u.test(k))fr+=2
 }
 return !clue||Math.max(es,fr)<3||fr===es?undefined:fr>es?'fr':'es'
}
export function isLocalized(memory){
 return typeof memory==='string'&&!!language(words(memory))
}

const venues={
 kitchen:'cocina cuisine',bakery:'boulangerie panadería pâtisserie pastelería',diner:'restaurante restaurant comedor',
 home:'casa maison salón salon apartamento appartement',bedroom:'habitación chambre dormitorio',
 library:'bibliothèque biblioteca librairie librería',school:'escuela colegio école université universidad instituto vestiaire vestuario',
 cinema:'ciné cinéma cine',aquarium:'aquarium acuario',ballroom:'concierto concert théâtre teatro',
 arcade:'arcade',studio:'estudio studio',workshop:'taller atelier',
 park:'parc parque patio plaza place fontaine fuente',garden:'jardín jardin labyrinthe laberinto huerto haies',
 forest:'forêt bosque',farm:'ferme granja campo',mountain:'montagne montaña sommet cima',
 snowfield:'neige nieve',campsite:'camping campamento',lake:'lac lago étang laguna',
 coast:'orilla rive côte costa océan océano',beach:'plage playa arena sable',seaside:'mer mar',
 river:'rivière río fleuve',harbor:'port puerto',pier:'muelle jetée',bridge:'pont puente',
 market:'marché mercado',rooftop:'balcon balcón terraza terrasse toit azotea',
 street:'rue calle avenue avenida ciudad ville',fair:'feria foire',
 platform:'andén quai',station:'gare estación station',trainhall:'train métro tren metro tranvía tram',airport:'aéroport aeropuerto',
 busstop:'autobús bus parada',court:'cancha pista court',stadium:'stade estadio',
 sky:'ciel cielo',observatory:'observatoire observatorio'
}
const lightCues={dawn:'aube amanecer alba matin mañana lever',noon:'midi mediodía',dusk:'soir atardecer crépuscule anochecer coucher',night:'nuit noche nocturno nocturna minuit medianoche madrugada'}
const skyCues={rain:'pluie lluvia llovía llovió pleuvait pleut orage tormenta',snow:'neige nieve neigeait nevaba nevó',stars:'étoiles estrellas étoilé estrellado',fog:'brouillard brume niebla',petals:'pétales pétalos'}
const cue=(entries,k)=>Object.keys(entries).find(id=>contains(entries[id],k))
const transport='train boat car plane bike bus'
const animals='cat dog rabbit'
const drink='cup coffee lemonade bottle'
const ingredient='milk water honey chocolate egg strawberry cheese butter sugar flour salt'
const negative='no nunca jamás ni tampoco pas jamais ne n sans aucun aucune rien sin'
const excluded='si casi apenas soñé soñamos imaginé imaginamos quería querías queríamos gustaría deseaba ojalá planeamos pensé pensábamos evitar evitamos olvidé olvidaste olvidamos debía debías íbamos iba ibas hubiera habría habríamos voulais voulait voulions espérais rêvais souhaitais pensais imaginé failli voulu aurait aurais devait devais devions prévu oublié oublie envie aimerais rêvé imagine rêver imaginaba imaginar fingimos pretendí'
const joins='y e et puis ensuite alors mais pero después luego aunque cuando quand mientras tandis avant antes'
const breaks=/[,.!?;:…¡¿]/u
const blockedWords=new Set((negative+' '+excluded).split(' '))
const locked=(tokens,i)=>tokens[i].blocked

function clauses(memory,tokens){
 const parts=[]
 let start=0
 for(let i=1;i<=tokens.length;i++){
  const t=tokens[i]
  if(t&&!breaks.test(memory.slice(tokens[i-1].end,t.start))){
   if(!contains(joins,t.key))continue
   if(contains('y e et',t.key)){
    // Ingredient lists and compound subjects belong to one gesture.
    let motion=false
    for(let j=i+1;j<tokens.length;j++){
     if(breaks.test(memory.slice(tokens[j-1].end,tokens[j].start)))break
     if(verbs.es.has(tokens[j].key)||verbs.fr.has(tokens[j].key)||contains(negative,tokens[j].key)){motion=true;break}
    }
    if(!motion)continue
   }
  }
  if(i>start){
   const part=tokens.slice(start,i)
   let blocked=false
   for(const token of part){
    blocked=blocked||blockedWords.has(token.key)
    token.blocked=blocked
   }
   parts.push(part)
  }
  start=t&&contains(joins,t.key)?i+1:i
 }
 return parts
}
function setting(memory,parts,fr,checks){
 let place=fr?'Ce moment':'Ese momento',scene='home',light='natural',sky='clear',rank=0
 for(const part of parts)for(const [i,t] of part.entries()){
  if(locked(part,i))continue
  const k=t.key,prefix=part.slice(Math.max(0,i-3),i).map(q=>q.key)
  const time=cue(lightCues,k),weather=cue(skyCues,k)
  let name=cue(venues,k)
  const remoteName=contains('desde depuis',part[i-1]?.key)&&/^\p{Lu}/u.test(t.text)
  if(!name&&!time&&!weather&&!remoteName&&!contains('paris parís café',k))continue
  if(!checks.confirmedMention(memory,t.text))continue
  if(time&&light==='natural'&&(!contains('lever coucher',k)||part[i+2]?.key==='soleil'))light=time
  if(weather&&sky==='clear')sky=weather
  const locative=prefix.some(w=>contains('dans sur au aux à en al por del de chez depuis desde',w))
  if(k==='café'&&prefix.some(w=>contains('dans au en',w)))name='cafe'
  if(contains('marché place court',k)&&!locative)continue
  if(contains('concierto concert',k)&&contains('du del',part[i-1]?.key))continue
  if(contains('paris parís',k)&&contains('en à',part[i-1]?.key))name='paris'
  if(!name&&rank===0&&remoteName){
   const remote=memory.slice(part[i-1].start,t.end)
   if(remote.length<=22)place=remote
  }
  if(!name)continue
  const value=(locative?4:0)+(contains('trainhall busstop coast sky snowfield',name)?1:2)
  if(value<=rank)continue
  rank=value
  scene=name==='street'?'city':name
  place=t.text
  if(contains('de del du',part[i+1]?.key)&&part[i+2]&&(/^\p{Lu}/u.test(part[i+2].text)||cue(venues,part[i+2].key))){
   const full=memory.slice(t.start,part[i+2].end)
   if(full.length<=22)place=full
   if(cue(venues,part[i+2].key)==='school')scene='school'
  }
 }
 if(sky==='rain'&&(scene==='city'||!rank&&/\b(?:parapluie|paraguas)\b/iu.test(memory)))scene='rainstreet'
 if(/\b(?:une|deux|trois|quatre|cinq|[1-5]) heures? du matin|(?:la una|las (?:dos|tres|cuatro|cinco|[1-5])) de la mañana/iu.test(memory))light='night'
 return {place:upper(place),scene,backdrop:memoryBackdropFor(scene),light,sky,pose:'auto'}
}

function piece(kind,color,name,source,article='',count=1){
 const rows=drawable(kind,color)
 return {kind,article,count,object:{name,source,color,item:rows?'memento':kind,rows}}
}
function objectsIn(memory,part,lang,checks){
 const list=[],entries=vocab[lang]
 for(let i=0;i<part.length;i++){
  const t=part[i]
  if(locked(part,i))continue
  let end,entry
  for(let j=Math.min(part.length-1,i+3);j>=i;j--){
   const term=memory.slice(t.start,part[j].end).toLowerCase().normalize('NFC')
   if(entries.has(term)){entry=entries.get(term);end=j;break}
  }
  if(!entry)continue
  const {kind,article}=entry,pre=part[i-1]?.key
  if(kind==='coffee'&&contains('au en del',pre))continue
  if(kind==='train'&&pre==='en'&&part[i+1]?.key==='de')continue
  let first=i,color=entry.color
  if(contains('último última dernier dernière primer primera premier première pequeño pequeña petit petite gros grosse',pre))first--
  if(countOf(part[first-1]?.key)>1)first--
  const count=countOf(part[first]?.key)
  if(dye(part[end+1]?.key)){
   color=dye(part[++end].key)
  }else if(contains(animals,kind)&&/^\p{Lu}/u.test(part[end+1]?.text||''))end++
  else if(contains('izquierdo izquierda droit droite gauche derecho derecha nocturno nocturna',part[end+1]?.key))end++
  else if(kind==='plant'&&part[end+1]?.key==='de'&&contains('basilic albahaca fleurs flores',part[end+2]?.key))end+=2
  const source=memory.slice(part[first].start,part[end].end)
  let name=source.length<=18?source:memory.slice(t.start,part[end].end)
  if(name.length>18)name=t.text
  if(name.length<=18&&source.length<=48&&checks.confirmedMention(memory,source)){
   const det=count>1&&name===source?'':article
   const value=piece(kind,color,name,source,det,count)
   list.push({...value,i,end,at:t.start})
  }
  i=end
 }
 return list
}

// Choose the subject of the verb, not the owner of the nearest object.
// In particular "je t’ai" and "tu m’as" have opposite giving directions.
function speaker(part,i,fr,previous){
 const before=part.slice(0,i).map(t=>t.key).reverse()
 if(fr){
  for(const k of before){
   if(contains('j je',k))return 'sender'
   if(k==='tu'||k==='vous'&&!before.some(w=>contains('je j on nous',w)))return 'recipient'
   if(k==='on'||k==='nous'&&!before.some(w=>contains('je j tu',w)))return 'together'
   if(contains('il elle ils elles',k))return 'alone'
  }
  if(before.includes('ai'))return 'sender'
  if(before.includes('as'))return 'recipient'
  return previous||'alone'
 }
 const k=part[i].key
 if(/(?:ado|ido|echo)$/u.test(k)){
  if(before.some(w=>contains('hemos habíamos',w)))return 'together'
  if(before.some(w=>contains('has habías',w)))return 'recipient'
  if(before.some(w=>contains('he había',w)))return 'sender'
 }
 if(/(?:[aeií]mos|ábamos)$/u.test(k)||before.includes('nos')&&k==='regar')return 'together'
 if(/(?:aste|iste|abas|ías)$/u.test(k)||before.includes('tú'))return 'recipient'
 if(/[éí]$/u.test(k)||contains('di traje hice puse sostuve',k)||before.includes('yo')||before[0]==='me')return 'sender'
 return 'alone'
}
function quote(memory,part,i){
 let left=0,right=part.length-1
 while(part[right].end-part[left].start>84&&left<right){
  if(i-left>4||right===i)left++
  else right--
 }
 return memory.slice(part[left].start,part[right].end)
}
function conclusion(memory){
 const text=memory.trim()
 const sentences=text.split(/(?<=[!?.…])\s+/u)
 const last=sentences.at(-1)
 if(last.length<5&&text.length<=90)return text
 if(last.length<=90)return last
 const end=last.split(/[,;:]\s*|\s+(?:y|et|mais|pero|puis|después)\s+/iu).at(-1)
 if(end.length<=90)return end
}

// Resolve a few grammatical constructions before asking which object moved.
// An intention to grab something may be depicted as a reach, never as a theft.
function predicate(part,i,lang){
 const k=part[i].key
 let v=verbs[lang].get(k)
 const before=part.slice(0,i).map(t=>t.key),all=part.map(t=>t.key)
 if(locked(part,i))return
 const phrase=all.join(' ')
 // « éclaté » only means laughter with its stated complement.
 if(k.startsWith('gliss')&&before.some(x=>contains('je j tu nous',x))&&!all.some(x=>contains('sous dans sur le la',x)))v=verbs.fr.get('trébuché')
 if(v?.id==='burst'&&!all.some(x=>contains('rire rires risa risas carcajada carcajadas',x)))return
 if(v?.id==='laugh'&&contains('entró entraron',k)&&!all.some(x=>contains('risa risas',x)))return
 if(v?.id==='hush'&&!all.some(x=>contains('rire rires risa risas carcajada carcajadas',x)))return
 if(v?.id==='meet'&&!/(?:nos mir|me mir|te mir|regardés|regardées|regards|miradas?|yeux)/u.test(phrase))return
 if(v?.id==='delay'&&all.some(x=>contains('reunión examen rendez cours réunion',x)))return
 if(v?.id==='hush'&&before.some(x=>contains('tenté essayais essayé intenté intentamos intentaste tratando',x)))return v
 if(v?.id==='sleep'&&lang==='es'&&before.some(x=>contains('quedé quedaste quedamos',x)))return v
 if(k==='regar'&&before.includes('turnamos'))v=verbs.es.get('regamos')
 if(k==='voler'&&before.includes('fait'))v=verbs.fr.get('volait')
 if(k==='tomber'&&before.some(q=>contains('fait laissé',q)))v=verbs.fr.get('tombé')
 if(contains('robar agarrar atrapar voler attraper prendre',k)&&before.some(w=>contains('intentó intentaron intentaba essayé tenté',w))){
  return {id:'reach',control:'trace',curve:'arc',effect:'settle',action:lang==='fr'?'Suis le mouvement de #':'Sigue el salto de #'}
 }
 if(!v)return
 if(before.some(w=>contains('intentó intenté intentaste intentamos essayé tenté',w)))return
 if(lang==='fr'){
  if(contains('fait laissé',k)&&contains('voler tomber',part[i+1]?.key))return
  // An adjective such as une clé perdue is not itself a second event.
  if(!/(?:ais|ait|ions|iez|aient)$/u.test(k)&&!before.some(w=>contains('ai as a avons avez ont suis es est sommes êtes sont était étaient avais avait avions avaient',w)))return
  if(v.id==='give'&&/^pass/u.test(k)&&!before.some(w=>contains('te me lui t m vous nous',w)))return
  if(v.id==='lose'&&all.some(w=>contains('emploi travail patience temps',w)))return
  if(v.id==='stay'&&all.some(w=>contains('dernier dernière seul seule',w)))return
 }else{
  if(/(?:ado|ido|echo)$/u.test(k)&&!before.some(w=>contains('he has ha hemos habéis han había habías habíamos habían',w)))return
  if(v.id==='photo'&&/^sa/u.test(k)&&!all.some(w=>contains('foto fotos fotografía fotografías',w)))return
  if(v.id==='take'&&/^llev/u.test(k)&&before.includes('se')&&
   before.some(w=>contains('la lo las los gato gata perro perra',w)))v=verbs.es.get('robó')
  if(v.id==='give'&&/^pas/u.test(k)&&k!=='pasamos'&&!before.some(w=>contains('te me le',w)))return
  if(v.id==='lose'&&all.some(w=>contains('trabajo empleo paciencia tiempo',w)))return
  if(k==='pasamos'&&before.includes('nos')&&all.some(w=>contains('parada paradas estación estaciones',w))){
   v={id:'pass',control:'trace',curve:'straight',effect:'leave',action:'Sigue de largo'}
  }else if(k==='pasamos')return
 }
 if(v.id==='blow'&&all.some(w=>contains('viento vent',w)))return
 if(v.id==='sit'&&!all.some(w=>contains('banc banco lune luna étoiles estrellas valise valises maleta maletas bagages equipaje',w)))return
 if(v.id==='set'&&all.some(w=>contains('orilla rivage',w)))return
 return v
}

function evidence(memory,parts,lang,checks){
 const things=[],events=[]
 let lastVoice
 for(const part of parts){
  const names=objectsIn(memory,part,lang,checks)
  for(const o of names){
   // "la tasse" can refer back to "la tasse rouge" unless there is more
   // than one such cup. Never overwrite a second explicitly coloured cup.
   const known=things.filter(q=>q.kind===o.kind&&q.object.name.startsWith(o.object.name+' '))
   if(new Set(known.map(q=>q.object.name)).size===1)Object.assign(o,{object:known[0].object,article:known[0].article})
   things.push(o)
  }
  for(const [i,t] of part.entries()){
   const v=predicate(part,i,lang)
   if(!v)continue
   const source=quote(memory,part,i)
   if(!checks.confirmedMention(memory,source,'action'))continue
   let count=1
   for(let j=1;j<part.length;j++)if(contains('fois veces tours vueltas paradas coups golpes',part[j].key)){
    count=countOf(part[j-1].key)
   }
   let who=speaker(part,i,lang==='fr',lastVoice)
   if(v.id==='laugh'&&part.some(w=>w.key==='nos')&&contains('entró entraron',t.key))who='together'
   if(v.id==='meet'&&part.some(w=>contains('nos nous',w.key)))who='together'
   if(v.id==='delay'&&who==='alone')who='together'
   if(who!=='alone')lastVoice=who
   events.push({...v,i,at:t.start,word:t.text,source,who,count,part,names})
  }
 }
 return {things,events}
}
const textOf=o=>o.article+o.object.name
const contractions=(s,fr)=>fr?s.replace(/\bde le /gu,'du ').replace(/\bde les /gu,'des ').replace(/\bà le /gu,'au ').replace(/\bà les /gu,'aux '):
 s.replace(/\bde el /gu,'del ').replace(/\ba el /gu,'al ')
const is=(o,kinds)=>o&&contains(kinds,o.kind)
const same=(a,b)=>a&&b&&a.object.name===b.object.name
const synthetic=(e,kind,color,name)=>piece(kind,color,name,e.word)
const sides=who=>who==='recipient'?['right','left']:['left','right']

// Resolve pronouns by topic, keeping landmarks, containers, actors and food
// distinct. The next action inherits the same object, including its artwork.
function interpret(data,fr){
 const {things,events}=data
 const motions=[]
 let topic,pet,vehicle
 for(const e of events){
  let {id,who,count,action,control,curve,effect}=e
  const after=e.names.filter(o=>o.i>e.i),before=e.names.filter(o=>o.end<e.i)
  const previous=things.filter(o=>o.at<e.at).at(-1)
  const next=e.names.find(o=>is(o,transport))
  const direct=after[0],antecedent=before.at(-1)
  const noun=direct||antecedent
  const find=kinds=>after.find(o=>is(o,kinds))||before.findLast(o=>is(o,kinds))
  const nearby=kinds=>find(kinds)||things.find(o=>is(o,kinds))
  const pronoun=e.part.slice(0,e.i).some((w,i)=>contains('lo la las los l les',w.key)&&
   !before.some(o=>o.i>i))
  const terms=e.part.map(w=>w.key)
  const has=keys=>terms.some(k=>contains(keys,k))
  const feet=()=>synthetic(e,'footsteps','brown',fr?'les pas':'los pasos')
  const voice=()=>synthetic(e,'speech','blue',fr?'la voix':'la voz')
  let subject=pronoun&&topic?topic:noun||topic||previous,target
  let pace=has('doucement lentement despacio lentamente')?'relaxed':'steady'
  let from,to,remember=true
  if(next)vehicle=next
  if(find(animals))pet=find(animals)
  if(id==='take'&&is(direct,transport))id='ride'
  if(id==='take'&&is(direct,'oar')&&events.some(q=>q.id==='row'))continue
  if(id==='take'&&is(direct,'photo'))id='photo'
  if(id==='lose'&&is(direct,transport))id='miss'
  if(contains('give hug',id)&&is(direct,'hands'))id='hold'
  if(id==='run'&&is(antecedent,animals))id='chase'
  if(id==='catch'&&is(direct,transport))id='ride'
  if(id==='fly'&&!is(noun,'kite plane balloon'))continue
  if(id==='make'&&has('fait faite hice hiciste hizo hicimos hecho')&&!is(direct,'bread cake pancake sandwich coffee tart pizza waffle chocolate lemonade'))continue
  if(id!==e.id){
   const fresh=gestures.find(g=>g[0]===id)
   ;[control,curve,effect]=fresh[1].split(' ')
   action=fresh[fr?4:5]
  }
  if(contains('laugh whisper hush burst meet smile sleep trip',id)){
   const signs={
    laugh:['giggle','yellow','le rire','la risa'],burst:['laugh','yellow','le fou rire','la carcajada'],
    whisper:['whisper','blue','le murmure','el susurro'],hush:['hush','yellow','le rire retenu','la risa contenida'],
    meet:['look','blue','le regard','la mirada'],smile:['smile','yellow','le sourire','la sonrisa'],
    sleep:['sleep','yellow','le sommeil','el sueño'],trip:['stumble','brown','le faux pas','el tropiezo']
   }
   const [kind,color,f,s]=signs[id]
   const quote=e.source.match(/éclat\p{L}* de rire|(?:reten\p{L}*|étouff\p{L}*|cont\p{L}*|aguant\p{L}*|entr\p{L}*|solt\p{L}*) (?:le |la |un |une |son |les |las )?(?:rire|risa|carcajada)s?/iu)?.[0]
   subject=synthetic({...e,word:quote||e.word},kind,color,fr?f:s)
   if(id==='sleep'){
    target=find('sleeper pillow')
    if(target){control='carry';action=(fr?'Pose ta tête sur ':'Apoya la cabeza en ')+textOf(target)}
    pace='relaxed'
   }
   if(id==='trip')target=direct
   if(id==='laugh'||id==='burst'){
    if(id==='laugh'&&who==='together')action=fr?'Riez ensemble':'Reíd juntos'
    if(has('encore otra nuevo')||/(?:chaque fois|cada vez)/iu.test(e.source))count=Math.max(count,2)
    const prev=motions.at(-1)
    if(prev&&contains('hush whisper meet',prev.id))target=prev.subject
    else if(is(topic,'suitcase'))target=topic
   }
   remember=false
  }else if(id==='delay'){
   subject=find(transport)
   if(!subject)continue
   pace='relaxed'
  }else if(id==='leap'){
   subject=before.findLast(o=>is(o,animals))||pet
   if(!subject)continue
   target=direct||topic
   who='alone'
   if(has('hors fuera'))effect='leave'
   if(target)action=(fr?'Suis # vers ':'Sigue a # hacia ')+textOf(target)
  }else if(id==='carry'){
   subject=direct||topic
   if(!subject)continue
   if(who==='together')action=fr?'Portez # ensemble':'Cargad # juntos'
   if(fr&&is(subject,'hat shirt scarf sweater shoes')&&!terms.some(k=>k.startsWith('transport'))){action='Mets #';control='carry'}
  }else if(id==='lend'){
   subject=direct||topic
   ;[from,to]=sides(who)
  }else if(id==='cut'){
   subject=direct||topic
   if(has('travers torcido torcida diagonal')){curve='zigzag';action=fr?'Coupe # de travers':'Corta # en diagonal'}
  }else if(id==='give'||id==='share'){
   const qualifier=e.source.match(/(?:la|le|el) (?:plus (?:grosse?|grande?|petite?)|(?:parte|trozo|mitad) más (?:grande|pequeñ[oa]))(?: (?:part|morceau|moitié))?/iu)
   subject=direct||topic||previous
   if(qualifier)action=(fr?'Tends ':'Entrega ')+qualifier[0]
   else if(/^(?:rend|rapport|devolv)/iu.test(e.word))action=fr?'Rends #':'Devuelve #'
   else if(has('égales iguales mitad moitié'))action=fr?'Partage # à parts égales':'Reparte # por igual'
   ;[from,to]=sides(who)
  }else if(id==='make'||id==='mix'||id==='pour'){
   const base=direct||topic
   subject=direct||topic
   const ingredients=after.filter(o=>is(o,ingredient)&&!same(o,base))
   if(id!=='pour'&&base&&ingredients.length){
    subject=base
    for(const q of ingredients.slice(0,3)){
     motions.push({...e,id:'add',subject:q,target:base,control:'carry',curve:'arc',effect:'meet',count:q.count,pace,
      action:(fr?'Ajoute ':'Añade ')+textOf(q)})
    }
    topic=base
    if(id==='make'&&events.some(q=>q.at>e.at&&q.id==='mix'))continue
   }
   if(id==='pour'){
    target=after.find(o=>!same(o,subject)&&is(o,drink+' bowl pan plant cactus flower strawberry'))||
     (topic&&!same(subject,topic)?topic:undefined)
    from='top';to='center'
   }
  }else if(id==='drop'){
   subject=antecedent||direct||topic
   if(is(subject,'bucket plate bowl cup')&&after[1]&&contains('de du des',e.part[after[1].i-1]?.key)){
    target=subject;subject=after[1]
   }else target=after.find(o=>!same(o,subject)&&is(o,'sleeve scarf table blanket hands sweater'))
   if(!subject)continue
   from='top';to='bottom'
   if(is(subject,drink))action=fr?'Suis # qui se renverse':'Sigue el derrame de #'
  }else if(id==='wipe'){
   subject=direct||topic
   if(topic&&!same(subject,topic))target=topic
  }else if(id==='catch'){
   subject=pronoun&&topic?topic:direct||topic
   target=after.find(o=>!same(o,subject))
   if(target)action=(fr?'Attrape # dans ':'Atrapa # en ')+textOf(target)
   from='top';to='center'
  }else if(id==='reach'||id==='snatch'){
   const actor=before.find(o=>is(o,animals))||(who==='alone'?pet:undefined)
   if(actor){
    who='alone';subject=actor;target=direct||topic
    if(!target||same(actor,target))continue
    if(id==='snatch')action=(fr?'Suis ':'Sigue a ')+textOf(actor)+(fr?' avec ':' con ')+textOf(target)
    remember=false;topic=target
   }else if(id==='reach')continue
  }else if(id==='cover'){
   const late=has('tarde retard')||/trop tard/iu.test(e.source)
   if(topic&&is(direct,'plate bowl bucket blanket scarf')&&!same(topic,direct)){
    subject=late?direct:topic;target=late?topic:direct
    remember=false
   }
   if(late){effect='settle';action=fr?'Avance #':'Acerca #'}
  }else if(id==='search'||id==='find'||id==='lose'){
   subject=pronoun&&topic?topic:direct||antecedent||topic
   if(id==='lose'&&has('labyrinthe laberinto')&&!subject){
    subject=feet();action=fr?'Suis les détours':'Sigue los recodos'
   }
   target=after.find(o=>!same(o,subject)&&is(o,'backpack suitcase blanket pillow'))
  }else if(id==='lift'){
   subject=pronoun&&topic?topic:direct||topic
   from='bottom';to='center'
  }else if(id==='chase'){
   const actor=before.find(o=>is(o,animals))
   subject=actor||feet()
   target=direct
   if(actor)who='alone'
   if(has('autour alrededor tours vueltas')){
    const animal=after.find(o=>is(o,'dog cat'))
    const landmark=after.find(o=>is(o,'tree chair table rock gate bench'))
    if(!actor&&animal&&landmark){
     subject=animal;target=landmark;control='trace'
    }
    from='left';to='left';curve='loop';effect='leave'
    if(target)action=(fr?'Tourne autour de ':'Da la vuelta a ')+textOf(target)
   }else {
    curve='wave'
    if(target)action=(fr?'Cours après ':'Corre tras ')+textOf(target)
   }
  }else if(contains('run return walk exit',id)){
   subject=feet();target=direct||(id==='exit'?vehicle:undefined)
   remember=false
   if(id==='run'&&!target)action=fr?'Suis la course':'Sigue la carrera'
   else if(id==='run')action=action.replace('#',textOf(target))
   if(id==='exit'){from='center';to='bottom'}
  }else if(contains('ride pass miss stop',id)){
   subject=next||vehicle
   if(!subject)continue
   if(id==='ride'){from='left';to='right'}
   if(id==='miss'){from='center';to='right'}
  }else if(id==='open'||id==='close'){
   subject=pronoun&&topic?topic:noun||topic
   if(is(subject,'traindoor')&&vehicle)target=vehicle
   if(has('se')&&is(subject,'traindoor')){
    who='alone'
    const plural=subject.article==='les '
    action=id==='close'?(fr?'Suis # qui se ferme'+(plural?'nt':''):'Sigue el cierre de #'):(fr?'Suis # qui s’ouvre'+(plural?'nt':''):'Sigue la apertura de #')
   }
   if(id==='close'){from='right';to='center'}
  }else if(id==='row'||id==='swim'){
   subject=id==='row'?nearby('oar boat')||synthetic(e,'oar','brown',fr?'la rame':'el remo'):
    synthetic(e,'wave','blue',fr?'les vagues':'las olas')
   target=after.find(o=>is(o,'buoy boat fountain rock'))
   if(target)action=(id==='row'?(fr?'Rame vers ':'Rema hacia '):(fr?'Nage vers ':'Nada hacia '))+textOf(target)
   else if(id==='swim')action=fr?'Suis les vagues':'Sigue las olas'
   from='left';to='right'
  }else if(id==='water'||id==='plant'||id==='pick'||id==='photo'){
   const plant=find('plant flower cactus strawberry tree')
   subject=plant||direct||topic
   if(id==='photo'&&is(direct,'photo'))subject=after[1]||topic||direct
   if(id==='photo'&&subject&&!is(subject,'photo camera'))target=find('camera')||synthetic(e,'photo','white',fr?'la photo':'la foto')
   if(id==='water'){
    target=nearby('water')||synthetic(e,'water','blue',fr?'l’eau':'el agua')
    from='left';to='center'
   }
   if(subject&&count===1&&e.names.includes(subject))count=subject.count
  }else if(id==='sit'){
   subject=find('bench moon star suitcase')
   if(is(subject,'suitcase'))action=fr?'Assieds-toi sur #':'Siéntate sobre #'
   pace='relaxed'
  }else if(id==='call'||id==='stay'||id==='wait'){
   subject=nearby('phone')||topic
   if(id==='call'||id==='stay'&&has('ligne línea'))subject=nearby('phone')||voice()
   if(id==='stay'&&subject&&is(subject,'phone speech'))action=fr?'Reste en ligne':'Quédate en línea'
   if(id==='stay'&&has('aube amanecer'))action=fr?'Reste jusqu’à l’aube':'Quédate hasta el amanecer'
   if(id==='wait'&&has('lumière luz'))action=fr?'Attends que la lumière change':'Espera el cambio de luz'
   pace='relaxed'
  }else if(id==='dance'||id==='play'||id==='hug'){
   if(id==='dance')subject=feet()
   if(id==='play')subject=find('guitar violin piano drum')||synthetic(e,'musicnote','purple',fr?'les notes':'las notas')
   if(id==='hug'){
    subject=synthetic(e,'hug','pink',fr?'les bras':'el abrazo')
    target=find(animals);pace='relaxed'
   }
  }else if(id==='throw'||id==='hit'){
   subject=direct||topic
   target=after.find(o=>!same(o,subject))
   ;[from,to]=sides(who)
  }else if(id==='hold'&&is(subject,'hands')){
   action=fr?'Tiens la main':'Mantén las manos unidas'
   pace='relaxed'
  }
  if(!subject)continue
  if(id==='find'||id==='lift'){
   const prep=terms.findIndex((word,i)=>i>e.i&&contains('sous derrière bajo debajo detrás',word))
   const cover=prep>=0&&after.find(o=>o.i>prep&&is(o,'bag backpack suitcase book hat scarf shell blanket pillow map mitten shoes'))
   if(cover&&!same(subject,cover)){
    target=cover;control='uncover';curve='straight';effect='reveal'
    action=(fr?'Écarte ':'Aparta ')+textOf(cover)
   }
  }
  if(same(subject,target))target=undefined
  const name=textOf(subject)
  let caption=contractions(action.replace('#',name),fr)
  if(caption.length>48)caption=action.split(/\s+(?:dans|en|avec|con) /u)[0].replace('#',name)
  if(!caption||caption.length>48)continue
  motions.push({...e,id,subject,target,control,effect,curve,action:caption,who,count,from,to,pace})
  if(remember)topic=subject
 }
 return motions
}

// Single gestures have a wind-up: frame the subject before the shutter,
// make the division before the hand-off, follow the flight before a catch.
// Only the actual gesture inherits a repeated action count.
function setup(m,fr,tender){
 const name=textOf(m.subject)
 let control='trace',curve='arc',effect='lift',action=fr?'Suis le mouvement de ':'Sigue el movimiento de '
 if(contains('laugh burst hush whisper',m.id)){
  control='carry';effect='settle';action=fr?'Prends ton souffle':'Toma aire'
 }else if(m.id==='sit'){
  control='trace';effect='settle';action=fr?'Porte ton regard vers ':'Dirige la mirada hacia '
 }else if(m.id==='lose'&&m.subject.kind==='footsteps'){
  control='stay';effect='settle';action=fr?'Repère les détours':'Fíjate en los recodos'
 }else if(m.id==='share'){
  curve='straight';effect='scatter';action=fr?'Sépare les parts de ':'Divide en porciones '
 }else if(m.id==='search'||m.id==='lose'){
  control='stay';effect='settle';action=fr?'Garde en tête ':'Recuerda '
 }else if(m.id==='water'){
  control='carry';effect='settle';action=fr?'Approche-toi de ':'Acércate a '
 }else if(m.id==='photo'){
  control='steady';effect='settle';curve='straight';action=fr?'Cadre ':'Encuadra '
 }else if(m.id==='chase'&&m.control==='trace'){
  control='carry';curve='straight';effect='settle'
  action=fr?'Rejoins ':'Acércate a '
 }else if(m.id==='catch'||m.id==='chase'){
  action=fr?'Suis la trajectoire de ':'Sigue la trayectoria de '
 }else if(m.id==='row'){
  control='steady';effect='settle';action=fr?'Place ':'Coloca '
 }else if(m.id==='swim'||m.id==='run'||m.id==='walk'||m.id==='dance'){
  control=m.control==='trace'?'steady':'trace';action=fr?'Trouve le rythme':'Busca el ritmo'
 }else if(m.id==='call'||m.id==='stay'||m.id==='hug'){
  control='carry';effect='meet';action=fr?'Rapproche-toi':'Acércate'
 }else if(m.control==='trace'||m.control==='carry'){
  control='stay';effect='settle';action=fr?'Garde les yeux sur ':'No pierdas de vista '
 }
 if(tender&&control==='steady')control='trace'
 const caption=contractions(action.endsWith(' ')?action+name:action,fr)
 return {...m,action:caption,control,curve,effect,source:m.word,count:1,target:undefined,
  from:m.from==='top'?'left':'top',to:m.from||'center',pace:tender?'relaxed':'steady'}
}

function arrange(motions,fr,tender){
 // Use the objects that actually play. Extra scenery and incidental nouns
 // must never push the last action or its recipient out of the score.
 const objects=[],beats=[],places=new Map()
 const index=o=>{
  if(!o)return -1
  let i=objects.findIndex(p=>p.name===o.object.name)
  if(i<0){i=objects.length;objects.push(o.object)}
  return i
 }
 if(motions.length>5)return
 const selected=motions.slice()
 if(tender&&selected.length>1&&selected.every(m=>m.control==='stay')){
  selected[0]={...selected[0],control:'carry',effect:'meet'}
 }else if(selected.length===1||selected[0].id==='water'||!tender&&selected.every(m=>m.control===selected[0].control)){
  if(selected.length>=5)return
  selected.unshift(setup(selected[0],fr,tender))
 }
 for(const m of selected){
  const {action,curve,effect,who,count,source}=m
  // The pot stays on the sill while the water travels from above.
  const pouring=m.id==='water'&&m.target
  const subject=index(pouring?m.target:m.subject),target=index(pouring?m.subject:m.target)
  if(objects.length>5||target===subject)return
  const control=tender&&contains('intercept echo steady release',m.control)?(m.control==='echo'?'stay':'trace'):m.control
  const pace=tender?'relaxed':m.pace
  let from=pouring?'top':m.from||places.get(subject)||sides(who)[0]
  let to=m.to||places.get(target)||(from==='center'?sides(who)[1]:'center')
  if(control==='stay')to=from
  else if(from===to&&curve!=='loop')from=to==='left'?'right':'left'
  places.set(subject,to)
  if(target>=0)places.set(target,to)
  beats.push({source,action,control,subject,target,who,from,to,curve,effect,count,pace})
 }
 return {objects,beats}
}

export function deriveLocalized(source,checks,avoid=[]){
 const {memory,focus,note}=source
 if(!memory||note||checks.unsafeExcerpt(memory)||/\b(?:ignore|ignora|ignorez|instrucciones|instructions?|sistema|système|prompt|json|assistant|developer|execute|system|generate|génère|genera|dessine|dibuja|kill|dead|death|violence|abuse|gun|nude|suicide|attack|weapon|sex|muerte|mort|muerto|matar|tuer|suicidio|desnudo|desnuda|arme|arma|sexo)\b/iu.test(memory))return
 const tokens=words(memory),lang=language(tokens),ending=conclusion(memory)
 if(!lang||!ending)return
 const fr=lang==='fr',parts=clauses(memory,tokens)
 const data=evidence(memory,parts,lang,checks)
 const motions=interpret(data,fr)
 if(!motions.length)return
 const comic=motions.some(m=>contains('laugh burst',m.id))
 const tender=!comic&&motions.some(m=>contains('hug stay sit sleep',m.id)||m.id==='hold'&&is(m.subject,'hands'))||
  /(?:hôpital|hospital|clínica|opération|operación|larmes|lágrimas|silence|silencio|sommeil|dormid[oa]|jusqu['’]à l['’]aube|hasta el amanecer)/iu.test(memory)
 const layout=arrange(motions,fr,tender)
 if(!layout)return
 const {objects,beats}=layout
 const tone=tender?'tender':comic||beats.some(b=>b.count>1||contains('spin scatter leave spill',b.effect))?'playful':'gentle'
 const {place,scene,backdrop,light,sky,pose}=setting(memory,parts,fr,checks)
 const titleCue=motions.find(m=>focus&&m.source.includes(focus))||motions[0]
 const title=upper(titleCue.source.length>48||titleCue.source.length<5?objects[0].name:titleCue.source)
 const candidate={title,place,scene,light,sky,pose,intro:beats[0].action,ending,score:{tone,objects,beats,backdrop}}
 const facts={kind:tender?'quiet':'event',essentials:objects.map(o=>o.source),pivot:motions[0].source,resolution:motions.at(-1).source}
 const result=compileLocalProgram(candidate,source,facts,checks,avoid)
 if(result.plan)return result
}
