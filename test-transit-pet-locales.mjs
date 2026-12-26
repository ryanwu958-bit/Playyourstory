// Local-only regression checks for verbs, word order, direction and outcomes.
// Keep the recognizers usable as self-contained functions in offline games.
import assert from 'node:assert/strict'
import {transitRideFacts,transitRide} from './transit-ride.mjs'
import {petCircuitFacts,petCircuit} from './pet-circuit.mjs'
const ride=Function('return '+transitRideFacts.toString())()
const pet=Function('return '+petCircuitFacts.toString())()
const validRides=[
 ['Tu as pris le métro, pas le dernier métro.',{last:false,runner:'recipient'}],
 ['Nous avons pris le train, sans pluie ni neige.',{rain:false,snow:false,runner:'both'}],
 ['On a pris le mauvais train.',{wrong:true,last:false,runner:'both'}],
 ['Tomamos el metro. Bajamos en la parada equivocada.',{wrongStop:true,alight:true,missedStop:false}],
 ['On a pris le métro. On est descendus au mauvais arrêt.',{wrongStop:true,alight:true}],
 ['À Nantes, on a couru pour attraper le dernier métro. On l’a raté.',{vehicle:'subway',mode:'run',last:true,runner:'both',outcome:'missed',departure:'Nantes',night:false}],
 ['Sous la pluie, tu as couru après le bus 43. Tu l’as attrapé.',{vehicle:'bus',runner:'recipient',outcome:'caught',rain:true,number:'43'}],
 ['J’ai couru pour prendre le train rouge mais je l’ai raté.',{runner:'sender',color:'red',mode:'run',outcome:'missed'}],
 ['Nous avons pris le train de nuit à Tours. Nous avons raté notre arrêt. Nous sommes descendus deux stations plus loin.',{runner:'both',extra:2,missedStop:true,alight:true,night:true}],
 ['Tu as pris le métro. Tu as raté ta station.',{missedStop:true,extra:0,alight:false,runner:'recipient',last:false}],
 ['Dans le métro, j’ai raté mon arrêt. Je suis descendu à la station suivante.',{runner:'sender',extra:1,alight:true}],
 ['Le dernier train est parti sans nous.',{mode:'platform',outcome:'missed',last:true,runner:'both'}],
 ['On a pris le train bleu de Paris à Nice. On est descendus ensemble.',{departure:'Paris',arrival:'Nice',runner:'both',alight:true,vehicle:'train',color:'blue'}],
 ['On a pris le métro. On n’a pas raté notre arrêt.',{missedStop:false,extra:0}],
 ['J’ai couru pour attraper le bus, sans l’avoir raté.',{mode:'run',outcome:'unsaid',runner:'sender'}],
 ['Nous avons pris le train, puis nous avons dépassé trois stations.',{extra:3,missedStop:true,runner:'both'}],
 ['Tu as pris le train. Tu es descendu après trois arrêts.',{extra:0,missedStop:false,alight:true}],
 ['Tomamos el tren nocturno a Málaga. Nos pasamos tres paradas. Bajamos juntos.',{vehicle:'train',mode:'ride',runner:'both',night:true,arrival:'Málaga',extra:3,alight:true}],
 ['Corriste para alcanzar el último metro, pero lo perdiste.',{mode:'run',runner:'recipient',outcome:'missed',last:true,vehicle:'subway'}],
 ['Corrí tras el autobús 7 y lo alcancé.',{runner:'sender',number:'7',mode:'run',outcome:'caught'}],
 ['Corrimos detrás del autobús, pero se fue sin nosotros.',{runner:'both',outcome:'missed',mode:'run'}],
 ['El autobús 38 se fue sin ti.',{number:'38',mode:'platform',outcome:'missed',runner:'recipient'}],
 ['Tomé el metro. Me pasé una parada y me bajé.',{extra:1,alight:true,runner:'sender'}],
 ['En el metro te pasaste tres estaciones. Te bajaste en Sol.',{extra:3,alight:true,runner:'recipient',arrival:'Sol'}],
 ['En el tren nos pasamos la parada. Bajamos dos paradas después.',{extra:2,alight:true,runner:'both'}],
 ['En el metro nos pasamos la parada. Bajamos en la siguiente.',{extra:1,alight:true}],
 ['Tomamos el tren. Viajamos cuatro paradas. Nos pasamos la nuestra y bajamos dos paradas después.',{extra:2,alight:true}],
 ['Tomamos el tren. No nos pasamos dos paradas. Bajamos juntos.',{extra:0,missedStop:false,alight:true}],
 ['Tomaste el tren a Madrid y no bajaste en la primera parada.',{runner:'recipient',alight:false,extra:0}],
 ['Perdí el autobús bajo la lluvia.',{rain:true,outcome:'missed',mode:'platform',runner:'sender'}],
 ['No alcanzaste el último tren.',{runner:'recipient',outcome:'missed',last:true}],
 ['En el tren no llovía. Tomamos el tren verde.',{rain:false,color:'green'}]
]
const noRides=[
 'El tren se fue sin mi perro.', 'El metro se fue sin mi boleto.',
 'Dans le train, nous sommes descendus de notre couchette.', 'En el tren bajamos del ascensor.',
 'Nous avons photographié la gare du dernier métro.', 'J’ai pris une photo du dernier train.',
 'Je suis en train de courir pour attraper le chien.', 'Tu as pris le train en photo.',
 'Si on a raté le métro, c’est dans le film.', 'On a failli rater le train.',
 'Tu n’as pas pris le métro.', 'Nous avons rêvé que nous avons pris le train.',
 'J’ai raté le bus miniature.', 'Au musée du train, on a pris des photos.',
 'Dans le métro, elle a pris une photo de notre gâteau.', 'Le train est parti sans Paul.',
 'J’ai pris le train et nous avons partagé un sandwich.', 'On a couru sur le quai de la gare.',
 'Tu as raté la photo du train.', 'Tu as pris le dernier ticket de métro.',
 'Tu as pris le métro. Nous avons raté le bus.', 'On a raté le train et on a attrapé le train.',
 'Nous sommes descendus du vélo près de la station de métro.', 'Dans le train, tu as dormi sur mon épaule.',
 'Nos hicimos una foto en el tren.', 'No perdí el tren.', 'Casi perdimos el tren.',
 'Tomé una foto del metro.', 'Corrimos por la estación de tren para hacer ejercicio.',
 'Tomaste el tren de juguete de mi primo.', 'No corrimos tras el autobús.',
 'Soñamos que tomamos el tren.', 'El tren se fue sin nuestra maleta.',
 'El tren de aterrizaje bajó.', 'Bajamos las maletas del tren.', 'Pasamos dos paradas en el metro.',
 'Nos pasamos dos horas en el tren.', 'Perdimos la foto del tren.',
 'En el tren compartimos un bocadillo.', 'Tomamos el tren para compartir un bocadillo.',
 'Perdimos el tren pero lo alcanzamos.', 'Nuestro perro persiguió el autobús.',
 'En el andén del tren, bajamos de la bici.', 'Te quedaste en el tren y yo bajé el volumen.',
 'Tomamos el autobús escolar.', 'No nos pasamos ninguna parada del tren.'
]
const validPets=[
 ['Mi gato, Mico, nos persiguió alrededor de la silla.',{petName:'Mico',landmark:'chair',runner:'both'}],
 ['Mon chien blanc Pablo nous a poursuivis autour du banc.',{petName:'Pablo',coat:'white',landmark:'bench',runner:'both'}],
 ['Je courais après mon chien autour du banc.',{chaser:'person',runner:'sender',landmark:'bench'}],
 ['Tu gata me persiguió alrededor de una silla.',{chaser:'pet',runner:'sender',landmark:'chair'}],
 ['Tu gata Brisa nos persiguió tres vueltas alrededor de la fuente. Terminamos sentados en el suelo.',{lang:'es',animal:'cat',petName:'Brisa',chaser:'pet',runner:'both',laps:3,landmark:'fountain',sit:true,ending:'sit'}],
 ['Perseguimos a tu gata Brisa tres vueltas alrededor de la fuente.',{chaser:'person',runner:'both',laps:3,landmark:'fountain'}],
 ['Mi perro negro te persiguió dos veces alrededor del banco azul.',{animal:'dog',chaser:'pet',runner:'recipient',landmarkColor:'blue',landmark:'bench',coat:'black',laps:2}],
 ['Perseguiste a mi perro alrededor del banco azul dos veces.',{runner:'recipient',chaser:'person',laps:2,explicitLaps:true}],
 ['Mi perrita Luna corrió detrás de mí alrededor de la silla amarilla.',{petName:'Luna',runner:'sender',chaser:'pet',landmark:'chair',landmarkColor:'yellow'}],
 ['Mi gato me persiguió una vuelta alrededor del árbol. Nos reímos.',{runner:'sender',laps:1,landmark:'tree',ending:'laugh'}],
 ['Mi perro Lima robó mi bufanda roja. Lo perseguí dos vueltas alrededor de la mesa blanca.',{chaser:'person',runner:'sender',carries:'scarf',carryColor:'red',landmark:'table',landmarkColor:'white'}],
 ['Tu gato me persiguió alrededor de la fuente. No nos sentamos ni nos reímos.',{ending:'pause',sit:false,explicitLaps:false}],
 ['Mon chat Milo nous a poursuivis deux fois autour de la fontaine. On a ri.',{lang:'fr',animal:'cat',petName:'Milo',chaser:'pet',runner:'both',laps:2,landmark:'fountain',ending:'laugh'}],
 ['Nous avons poursuivi ton chat Milo trois tours autour de la fontaine.',{chaser:'person',runner:'both',laps:3}],
 ['Ton chien bleu m’a poursuivie trois fois autour du banc jaune et je me suis assise.',{runner:'sender',chaser:'pet',laps:3,landmark:'bench',landmarkColor:'yellow',coat:'blue',sit:true}],
 ['Tu as poursuivi ma chienne autour de la table deux fois. On s’est assis.',{runner:'recipient',chaser:'person',landmark:'table',laps:2,sit:true}],
 ['Mon chat t’a couru après autour de l’arbre. Nous avons ri.',{runner:'recipient',chaser:'pet',landmark:'tree',ending:'laugh'}],
 ['J’ai couru après ton chien autour de la chaise. Je n’ai pas ri.',{chaser:'person',runner:'sender',landmark:'chair',ending:'pause'}],
 ['Mon chien Éclair a volé ma chaussette rouge. Nous l’avons poursuivi autour du rocher quatre fois.',{petName:'Éclair',runner:'both',chaser:'person',carries:'sock',carryColor:'red',laps:4,landmark:'rock'}],
 ['Notre chien nous a poursuivis autour de la table sans jamais rire.',{chaser:'pet',runner:'both',ending:'pause'}]
]
const noPets=[
 'Notre chien a dormi. Notre voisin est sorti. Nous l’avons poursuivi autour du banc.',
 'Mi gato me persiguió alrededor de la mesa veinte veces.',
 'Tu gata no nos persiguió alrededor de la fuente.', 'Tu gata casi nos persiguió alrededor de la fuente.',
 'La amiga de mi perro me persiguió alrededor del banco.', 'Mi gata persiguió su cola alrededor de la fuente.',
 'Mi perro persiguió una pelota alrededor de la mesa.', 'Perseguí a mi gato por la calle hasta la fuente.',
 'Mi gato me persiguió por el parque hasta la fuente.', 'Mi gato me persiguió tres vueltas alrededor del autobús.',
 'Mi perro me persiguió nueve vueltas alrededor de la silla.', 'Mi perro me persiguió cero vueltas alrededor de la silla.',
 'Mi gato de peluche nos persiguió alrededor de la mesa.', 'El perro y el gato nos persiguieron alrededor del banco.',
 'Mon chien ne nous a jamais poursuivis autour du banc.', 'Ton chat a poursuivi une balle autour de la fontaine.',
 'La voisine de mon chien m’a poursuivi autour de la table.', 'Je n’ai pas poursuivi ton chien autour du rocher.',
 'Je voulais poursuivre ton chat autour du jardin.', 'J’ai couru avec mon chien autour de la fontaine.',
 'Le chien m’a poursuivi trois rues plus loin.', 'Mon chat m’a poursuivi autour de la voiture.',
 'Mon chien nous a poursuivis dix tours autour de la table.', 'Mon chien ne me courait pas après autour du banc.',
 'Je rêvais que mon chat me poursuivait autour du jardin.', 'Ma chienne et ton chat couraient autour du banc.'
]
const failures=[]
for(const [read,valid,invalid] of [[ride,validRides,noRides],[pet,validPets,noPets]]){
 for(const [m,expected] of valid){
  const result=read(m)
  for(const [key,value] of Object.entries(expected))if(result?.[key]!==value){failures.push([m,key,value,result?.[key]]);break}
 }
 for(const m of invalid)if(read(m))failures.push([m,'false positive'])
}
for(const f of failures)console.log('FAIL',JSON.stringify(f))
assert.equal(failures.length,0)
for(const [m] of validRides){
 const s=transitRide({memory:m,reducedMotion:true})
 assert.ok(s.tip.length<=90&&s.goal.length<600)
 assert.doesNotMatch(s.goal,/gold arrow|left and right|trace ahead|follow the/i)
}
for(const [m] of validPets){
 const s=petCircuit({memory:m,reducedMotion:true},m)
 assert.ok(s.tip.length<=90&&s.goal.length<480)
 assert.doesNotMatch(s.goal,/chase|stay ahead|glowing paw/i)
}
console.log('French and Spanish checks passed:',validRides.length,'journeys,',validPets.length,'chases,',noRides.length+noPets.length,'exclusions.')
