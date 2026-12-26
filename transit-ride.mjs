// A platform can be the setting of another story. Only take over when a
// journey or a departure is itself an action that the sender described.
export function transitRideFacts(memory){
 if(typeof memory!=='string')return null
 const raw=memory.normalize('NFKC').slice(0,2800).trim().replace(/\s+/g,' ')
 const t=raw.toLowerCase()
 // French and Spanish express the rider in auxiliaries, clitics and
 // conjugations. Read the local syntax before the English/Chinese rules.
 if(/\b(?:tren|autob[uú]s|autocar|métro)\b|(?:^|\s)(?:le|du|au|un|mon|ton|notre|ce|dernier|mauvais|el|al|del|en|mi|nuestro|[uú]ltimo) (?:train|bus|metro)\b/i.test(t)){
  const folded=t.normalize('NFD').replace(/\p{M}/gu,'').replace(/[’‘]/g,"'")
  const es=/\b(?:tren|autobus|tomamos|tomaste|corri(?:mos|ste)?|perdimos|bajamos|nos pasamos|(?:el|al|del|en|mi|nuestro|ultimo) (?:bus|metro))\b/.test(folded)
  const fr=/\b(?:train|bus|metro|autocar)\b/.test(folded)&&/\b(?:le|du|au|mon|ton|notre|ce|dernier|mauvais|couru|nous avons|on a|tu as|je suis|nous sommes|on est|j'ai)\b/.test(folded)
  if(es||fr)return journeyInWords(folded,es)
 }
 function journeyInWords(v,es){
  const names={tren:'train',train:'train',metro:'subway',autobus:'bus',bus:'bus',autocar:'bus'}
  const vehicles=[...v.matchAll(/\b(tren|train|metro|autobus|bus|autocar)\b/g)]
  const vehicle=names[vehicles[0]?.[0]]
  if(!vehicle||vehicles.some(m=>names[m[0]]!==vehicle))return null
  if(/\b(?:jouet|miniature|maquette|miniatura|juguete|lego|en papier|de papel|en train de|tren de aterrizaje|tren de mercancias|peluche|tapis roulant|teleserie|pelicula|film|simulation|videojuego|jeu video)\b/.test(v))return null
  const noun=vehicle==='train'?'(?:tren|train)':vehicle==='bus'?'(?:autobus|bus|autocar)':'metro'
  const object="(?:(?:le|un|mon|ton|notre|ce|du|au|el|al|del|mi|tu|nuestro|ese|este) |l')?(?:(?:dernier|ultimo|mauvais|proximo|primer|premier) )?"+noun+'\\b'
  const match=(s,pattern)=>s.match(new RegExp('\\b(?:'+pattern+')\\b'))
  const direct=(s,verb)=>match(s,'(?:'+verb+') '+object)
  const parts=v.split(/[.!?;,]|\b(?:mais|pero|et|y)\b/).map(s=>s.trim()).filter(Boolean)
  const possible=/\b(?:si|jamais|nunca|presque|failli|casi|apenas|imagine|imagino|imaginamos|sonamos|queriamos|queria|reve|voulait|voulais|voulions|aurais|aurait|aurions|pensamos|esperabamos|au lieu de|en vez de|sin quererlo)\b/
  const positive=parts.map(s=>s.split(/\b(?:sans|sin)\b/)[0].trim()).filter(s=>!possible.test(s)&&!/(?:\b(?:pas|no|ni|nada|ne)\b|\bn')/.test(s))
  const aux="(?:j'ai|tu as|on a|nous avons|vous avez)"
  const etre='(?:je suis|tu es|on est|nous sommes|vous etes)'
  const run=es?'(?:corri|corriste|corrimos|salimos corriendo|sali corriendo|saliste corriendo) (?:deprisa |rapido )?(?:para (?:alcanzar|tomar|coger|subir a)|tras|a por|detras(?: de)?|a alcanzar)':aux+" (?:couru|sprinte|fonce) (?:vite |jusqu'a la gare |a la gare )?(?:pour (?:attraper|prendre|rattraper|monter dans)|apres|vers)"
  const ride=es?'(?:tome|tomaste|tomamos|cogi|cogiste|cogimos|viaje en|viajaste en|viajamos en|fuimos en|fui en|fuiste en)':aux+' pris|(?:'+etre+') alle(?:e?s?) en'
  const catchIt=es?'(?:alcance|alcanzaste|alcanzamos|subi|subiste|subimos|logramos subir)':'(?:'+aux+' (?:attrape|rattrape)|'+etre+' monte[e]?s? dans)'
  const lose=es?'(?:perdi|perdiste|perdimos|se (?:me|te|nos) escapo)':aux+' (?:rate|manque|loupe)'
  const stop=es?'(?:paradas?|estacion(?:es)?)':'(?:arrets?|stations?)'
  const quantity=es?'un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce':'un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze'
  const amount='('+quantity+'|[0-9]{1,4}) '+stop
  const count=m=>m?Number(m[1])||Math.max(1,quantity.split('|').indexOf(m[1])):0
  const stopVerb=es?'(?:nos pasamos|me pase|te pasaste|nos saltamos|se (?:me|te|nos) paso|perdimos|perdi|perdiste)':aux+' (?:rate|manque|depasse|loupe|laisse passer)'
  const intended=es?'(?:de |de la |la |mi |tu |nuestra )?':"(?:notre |mon |ton |ma |ta |la |l')?"
  const exit=es?'(?:nos bajamos|me baje|te bajaste|bajamos|baje|bajaste)(?=$| (?:junt[oa]s|en|del (?:autobus|tren|metro|bus)|a la|al anden|por fin|dos paradas|una parada))':etre+' descendu[e]?s?(?! (?:de|du|des) (?!(?:train|bus|metro|autocar)\\b))'
  const actor=m=>!m?'':/\b(?:on|nous|nos|ensemble|junt[oa]s|[a-z]+mos)\b/.test(m[0])?'both':/\b(?:vous|tu|te|[a-z]+ste)\b/.test(m[0])?'recipient':'sender'
  let ran,rideEvent,missed,caught,overshot,alight,extra=0
  for(const s of positive){
   ran ||= direct(s,run)
   rideEvent ||= direct(s,ride)
   missed ||= direct(s,lose)
   caught ||= direct(s,catchIt)
   const past=match(s,stopVerb+' '+amount)
   const further=match(s,amount+(es?' (?:de mas|mas alla)':' (?:de trop|trop loin)'))
   overshot ||= past||match(s,stopVerb+' '+intended+stop)||further
   if(!overshot&&rideEvent&&es)overshot=match(s,'(?:nos pasamos la nuestra|me pase la mia|te pasaste la tuya)')
   alight ||= match(s,exit)
   if(overshot&&!extra){
    extra=count(past||further||match(s,amount+(es?' (?:despues|mas tarde)':' (?:apres|plus loin|plus tard)')))
    if(!extra&&alight&&/\b(?:a la siguiente|en la siguiente|a la prochaine|a la station suivante|a l'arret suivant)\b/.test(s))extra=1
   }
   if(ran||missed||caught){
    missed ||= match(s,es?'(?:lo|la) (?:perdi|perdiste|perdimos)':"(?:je l'ai|tu l'as|on l'a|nous l'avons|vous l'avez) (?:rate|loupe|manque)")
    caught ||= match(s,es?'(?:lo (?:alcance|alcanzaste|alcanzamos)|(?:subi|subiste|subimos) a tiempo)':"(?:je l'ai|tu l'as|on l'a|nous l'avons|vous l'avez) (?:attrape|rattrape)|"+etre+' monte[e]?s? a temps')
   }
  }
  for(const s of parts.filter(s=>!possible.test(s))){
   missed ||= direct(s,es?'no (?:alcance|alcanzaste|alcanzamos|pude subir|pudiste subir|pudimos subir)':"(?:je n'ai|tu n'as|on n'a|nous n'avons|vous n'avez) pas (?:pu |reussi a )?(?:attraper|prendre|rattraper)")
   missed ||= match(s,object+' (?:[0-9]{1,3} )?'+(es?'(?:se fue|salio|partio) sin (?:mi|ti|nosotros|nosotras)$':'est parti sans (?:moi|toi|nous)'))
   if(ran)missed ||= match(s,es?'no (?:lo (?:alcance|alcanzaste|alcanzamos)|pudimos subir|pude subir|pudiste subir)|se fue sin (?:mi|ti|nosotros|nosotras)$':"(?:je ne l'ai|on ne l'a|tu ne l'as|nous ne l'avons) pas (?:attrape|rattrape)|est parti sans (?:moi|toi|nous)")
  }
  if(missed&&(caught||alight||overshot||rideEvent))return null
  if(!ran&&!missed&&!caught&&!rideEvent&&!overshot&&!alight)return null
  if(!rideEvent&&!caught&&!ran&&!missed&&!new RegExp('\\b(?:dans |en |a bord de |du |del |sur )'+object).test(v))return null
  if(/\b(?:photo|selfie|foto|ticket|billet|boleto|mapa|affiche|maquette|partage|compartimos|embrasse|besamos|mariage|demande en mariage|gouter|bocadillo|sandwich)\b/.test(v)&&!ran&&!overshot&&!missed)return null
  if(/\b(?:conducteur|chofer|conductora|chauffeur|quai|anden|cartel|plan de|panneau|horaire|modelo)\b/.test(v)&&!ran&&!missed&&!rideEvent&&!caught)return null
  const past=!!overshot,off=!!alight
  const subject=actor(alight||ran||rideEvent||caught||missed||overshot)
  const plural=positive.some(s=>/\b(?:ensemble|junt[oa]s|toi et moi|tu y yo|los dos|las dos)\b/.test(s))
  const runner=plural||subject==='both'||/\bsin nosotr[oa]s\b/.test(v)?'both':subject==='recipient'||/\b(?:sin ti|sans toi)\b/.test(v)?'recipient':'sender'
  const evidence=positive.concat(missed?.[0]||'').join('. ')
  const line=evidence.match(new RegExp('\\b'+noun+' (?:n[°o] ?|numero )?([a-z]?\\d{1,3}[a-z]?)\\b(?! (?:paradas?|arrets?|stations?|estaciones|minutes?|minutos?))'))
  const number=(line?.[1]||'').toUpperCase()
  if(vehicle==='bus'&&!ran&&!missed&&!caught&&!past&&!off&&!number)return null
  const last=!!match(evidence,'(?:dernier|ultimo) '+noun)
  const wrong=!!match(evidence,'mauvais '+noun+'|'+noun+' equivocado')
  const wrongStop=off&&/\b(?:mauvais arret|mauvaise station|parada equivocada|estacion equivocada)\b/.test(evidence)
  const night=/\b(?:noche|nocturno|medianoche|nuit|minuit|nocturne)\b/.test(evidence)
  const rain=/\b(?:pluie|pleuvait|lluvia|llovia|lloviendo)\b/.test(evidence)&&!/\b(?:sans pluie|sin lluvia|no llovia|pleuvait pas)\b/.test(evidence)
  const snow=/\b(?:neige|nieve|nevaba|neigeait)\b/.test(evidence)
  const sunset=/\b(?:atardecer|crepuscule|puesta del sol|coucher du soleil)\b/.test(evidence)
  const lights=/\b(?:luces|lumieres|neones|neons)\b/.test(evidence)
  const landmarks=[['bridge',/\b(?:pont|puente)\b/],['river',/\b(?:riviere|fleuve|rio|mer|mar|lac|lago)\b/],['mountain',/\b(?:montanas?|montagnes?)\b/],['trees',/\b(?:arbres?|arboles?|parque|parc)\b/],['tunnel',/\b(?:tunnel|tunel)\b/]].filter(([,re])=>re.test(evidence)).map(([item])=>item)
  const colors={rojo:'red',rouge:'red',azul:'blue',bleu:'blue',vert:'green',verde:'green',amarillo:'yellow',jaune:'yellow',blanco:'white',blanc:'white',noir:'black',negro:'black'}
  const color=colors[match(evidence,noun+' ('+Object.keys(colors).join('|')+')')?.[1]]||''
  const cities=[...raw.matchAll(/(?:^|[\s,])(?:[ÀàAa]|[Dd]e|[Dd]esde|[Ee]n|[Vv]ers|[Hh]asta|[Pp]our|[Pp]ara) (\p{Lu}[\p{L}’'-]{1,17}(?: \p{Lu}[\p{L}’'-]{1,15})?)(?=$|[\s.,;!?])/gu)].map(m=>m[1]).filter(n=>n.length<=24)
  const departure=cities[0]||'',arrival=cities.at(-1)||''
  return {lang:es?'es':'fr',vehicle,runner,joint:runner==='both',last,night,rain,snow,sunset,lights,landmarks,number,color,departure,arrival,
   wave:false,laugh:positive.some(s=>/\b(?:avons ri|a ri|riendo|reimos)\b/.test(s)),suitcase:'',wrong,wrongStop,
   mode:ran&&!past&&!off?'run':missed?'platform':'ride',outcome:missed?'missed':caught?'caught':'unsaid',missedStop:past,extra,alight:off}
 }
 const rail=/\b(?:train|bullet train|commuter train|high speed train|express train|shinkansen)\b|火[车車]|列[车車]|高[铁鐵]|[动動][车車]|新[干幹][线線]/i
 const metro=/\b(?:subway|metro|underground|tube|mrt|mtr|bart)\b|地[铁鐵]|捷[运運]|[轻輕][轨軌]/i
 const bus=/\b(?:bus|double[- ]decker)\b|巴士|公交(?:[车車])?|公[车車]|大巴/i
 // 末班车 names the last service without specifying a bus or a train.
 // Require a travel verb adjacent to it, excluding tickets and metaphors.
 const service=/(?:末班|最[后後]一班)[车車]/
 const lastRide=/(?:追[赶趕着著]?|[赶趕]上?|[错錯][过過]|[坐搭登]上)(?:了|那趟|那班)?(?:末班|最[后後]一班)[车車](?![站票卡]|模型)/.test(t)
 if(!rail.test(t)&&!metro.test(t)&&!bus.test(t)&&!lastRide)return null
 if(bus.test(t)&&(rail.test(t)||metro.test(t)))return null
 const vehicle=bus.test(t)?'bus':metro.test(t)?'subway':rail.test(t)?'train':'service'
 const vehicleRe=vehicle==='bus'?bus:vehicle==='subway'?metro:vehicle==='train'?rail:service
 if(/\b(?:toy|model|miniature|lego|paper|wedding|dress|bridal|freight|food)\s+(?:train|bus)|\b(?:train|bus|subway)\s+(?:cake|model|museum|sandwich|toy)\b|玩具[小火巴公]|火车模型/.test(t))return null
 const noun=String.raw`(?:\b(?:train|bus|metro|subway|tube|underground|mrt|mtr|bart|shinkansen|double[- ]decker)\b|火[车車]|列[车車]|高[铁鐵]|[动動][车車]|新[干幹][线線]|地[铁鐵]|捷[运運]|[轻輕][轨軌]|巴士|公交(?:[车車])?|公[车車]|大巴|(?:末班|最[后後]一班)[车車])`
 const concrete=noun+String.raw`(?!\s+(?:station|platform|stop|ticket|map|timetable|pass|museum|driver|sign|route|schedule|terminal)\b|站|票|卡|模型)`
 const action=(verb,thing=concrete,span=34)=>{
  const bind=thing===concrete?'(?![^.!?;,。！？；，]{0,24}(?:\\b(?:you|me|him|her|them|friend|photo|picture|selfie|ticket|video|nap|cold|stops?|stations?|on|at|into|in|of|near|under|beside|with)\\b|[票站])[^.!?;,。！？；，]{0,14}'+noun+')':'(?![^.!?;,。！？；，]{0,17}'+noun+'(?!\\s+(?:stop|station)\\b|站)[^.!?;,。！？；，]{0,22}'+thing+')'
  return new RegExp('(?:'+verb+')'+bind+'[^.!?;,。！？；，]{0,'+span+'}?'+thing,'iu')
 }
 const clauses=t.split(/[.!?;。！？；]|\bbut\b|不过|不過|但是/).filter(s=>s.trim())
 const positive=clauses.filter(s=>!/\b(?:if only|if we|if you|if i|pretend|imagined|dreamed|dreamt|planned to|wanted to|wish(?:ed)?|hope(?:d)? to|never|refused to|instead of|without(?! (?:us|me|you|them))|didn['’]t|did not|couldn['’]t|could not)\b|希望|假如|如果|本来想|曾想|没有|沒有|沒能|没能/.test(s)).join('. ')
 const stop=String.raw`(?:\b(?:stop|station|exit)\b|[车車]站|站|下[车車])`
 const ran=action(String.raw`\b(?:run|ran|running|race|raced|racing|rushed|rushing|sprinted|sprinting|dashed|dashing|hurried|hurrying|chased|chasing|bolted)\b(?:\s+\w+){0,6}?\s+(?:for|after|to catch|to make|to board|to reach|to get on)\b|\b(?:chasing|chased)\b|(?:追[着著赶趕上]?|[赶趕](?=(?:末班|最[后後]一班)[车車])|[赶趕]去[搭坐]|奔[向跑]|冲向|衝向|(?:[冲衝]出|跑出)[^，。！？；]{0,8}去?[赶趕追]|跑去[赶趕追]|狂奔去[赶趕搭])`).test(positive)
 const described=positive.replace(/\b(?:nearly|almost|barely|just about)\s+missed\b|(?:差[点點](?:[儿兒])?|[险險]些)(?:[错錯]|坐|睡|[开開])[过過]/g,'')
 const wrongStop=/\b(?:got off|alighted|stepped off)[^.!?]{0,22} at the wrong (?:stop|station)\b|下[错錯]站/.test(described)
 const enStops=String.raw`\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,4}) (?:extra |more )?(?:stops?|stations?)\b`
 const far=described.match(new RegExp(enStops+' (?:too far|late|past|beyond)\\b'))
 const missedStop=/\b(?:missed|skipped|forgot to get off at|slept through|overshot|(?:went|rode|sailed|rolled|talked|went right|talked right|flew) past)\s+(?:(?:the|our|your|my|his|her|their|that|this|next|right|actual|usual|bus|subway|train|metro|last|own)\s+){0,3}(?:stop|exit|station)\b|\b(?:passed|past) (?:our|my|your) (?:stop|station)\b/.test(described)
  ||action(String.raw`(?:[错錯][过過]|坐[过過](?:了)?|睡[过過](?:了)?|[开開][过過](?:了)?|忘了)`,stop,12).test(described)
  ||!!far||/(?:坐|睡)[过過][头頭]/.test(described)
 const passedVehicle=action(String.raw`\bmissed\b|[错錯][过過]`).test(described)
 const leftWithout=new RegExp(noun+String.raw`[^.!?;。！？；]{0,20}(?:\b(?:pulled away|drove away|left without|left before|left as we|had (?:already )?left|departed without|was already gone)\b|[开開]走了|[开開]了|走[远遠]了|[已早]经[开開]走)`,'iu').test(positive)
 // 差点没赶上 is a near miss. Resolve the actual boarding independently.
 const near=(s)=>s.replace(/(?:差[点點][儿兒]?|[险險]些)(?:就)?(?:[没沒](?:有|能)?)?[赶趕]上了?/g,'')
 const missed=passedVehicle||leftWithout||ran&&/\b(?:it (?:pulled away|drove away|left without|was gone|had (?:already )?left)|missed it|didn['’]t make it|couldn['’]t catch it)\b|[车車]已[经經]走|[没沒](?:有|能)?[赶趕]上/.test(near(positive))||ran&&/[没沒](?:有|能)?[赶趕]上(?=$|[，。！？；.?!,;])/.test(near(t))||action(String.raw`\b(?:(?:didn['’]t|couldn['’]t|did not|could not|failed to|never managed to)\s+(?:make|catch|board|get on)|too late for)\b|(?:[没沒](?:有|能)?[赶趕]上|[没沒]坐上|[赶趕]不上)`).test(near(t))
 const boardAction=action(String.raw`\b(?:caught|made it (?:onto|to)|made|boarded|got on|stepped (?:onto|on)|hopped (?:on|onto)|managed to catch|jumped (?:on|onto))\b|(?:[赶趕]上|登上|跳上|坐上|搭上|上了)`)
 const caught=boardAction.test(near(positive).replace(/[没沒][赶趕]上/g,''))
  ||action(String.raw`\b(?:didn['’]t|did not)\s+miss\b`).test(t)
  ||ran&&/\b(?:made it|caught it|got on|boarded|just in time)\b|(?<![没沒有能])[赶趕]上了|(?<![没沒])上了[车車]/.test(near(positive))
 const alight=wrongStop||/\b(?:got off|got out of|hopped off|stepped off|alighted|disembarked|jumped off|stepped out of the carriage|exited the train)\b(?! (?:[a-z]+ )?(?:work|school|duty|shift|phone|call|bike|bicycle|car|taxi|sofa|bed|couch|plane|boat|stage)\b)|(?:下了?[车車]|出站|下了?(?:地[铁鐵]|火[车車]|列[车車]|高[铁鐵]|公交[车車]?|巴士|公[车車]))/.test(positive.replace(/(?:忘了|忘[记記]了?)下[车車]/g,''))
 const rideAction=action(String.raw`\b(?:rode|took|travelled on|traveled on|went on|riding|taking|travelled by|traveled by)\b|(?:一起坐|坐了?|乘[坐搭]?|搭[乘上]?|坐著|坐着)`)
 const ride=rideAction.test(positive)
 const wrong=action(String.raw`\bwrong\b|坐[错錯](?:了)?|搭[错錯](?:了)?`,concrete,17).test(positive)
 if(!ran&&!missedStop&&!missed&&!caught&&!alight&&!ride&&!wrong)return null
 if(missed&&caught||missed&&(alight||missedStop))return null
 if(vehicle==='bus'&&!ran&&!missedStop&&!missed&&!caught&&!alight&&!wrong&&!/\b(?:bus stop|route|number|line|bus \d+|\d+ bus)\b|[车車]站|路[公巴]/.test(t))return null
 // Do not turn a nap, a meal, a rescue, or a photo on a train into a race.
 const secondary=/\b(?:shared|split|gave (?:you|me)|divided)\b[^.?!]{0,28}\b(?:bun|cake|slice|sandwich|food|portion|half|piece|drink|snack|dumpling)\b|(?:分了|分[给給]|[给給][你我]).{0,9}(?:一半|面包|包子|蛋糕)|(?:一半|半[块塊]|大[的那]|馒头|饅頭|蛋糕|[饺餃]子|包子).{0,9}[给給]了?[我你]/.test(t)
 if(secondary||/\b(?:claw machine|crane game)\b|抓娃娃|娃娃机/.test(t))return null
 if(!missedStop&&!missed&&!ran&&!wrong&&/\b(?:asleep|slept|napped|dozed|on (?:your|my) shoulder|kissed|proposed|first kiss|selfie|photograph|lost my|lost your)\b|睡[着著]|[亲親]吻|靠在|肩膀|合影|求婚/.test(t))return null
 const actor=t.match(/\b(we|i|you)\s+(?:(?:both|finally|just|almost|still|even|accidentally|already|barely|actually)\s+){0,3}(?:ran|raced|rushed|sprinted|chased|missed|caught|rode|took|got (?:off|on)|boarded|stepped off)\b|([你我][们們]?|咱们)(?:都|差点|已经|终于|还是)?(?:追|[赶趕]|[错錯][过過]|坐|搭|乘|下[车車])/)
 const alighter=alight&&t.match(/([你我][们們]?|咱们)(?:在[^，。；！？你我]{1,15})?下了?(?:[车車]|地[铁鐵]|火[车車]|列[车車]|公交|巴士|公[车車])/)
 const subject=alighter?.[1]||actor?.[1]||actor?.[2]||''
 const joint=/\b(?:together|both|you and i|i and you|you and me|you with me|with you|with me|side by side)\b|[俩倆]|你和我|我和你|一起|一[块塊]|[陪跟][我你]/.test(t)||/\b(?:we|us)\b|[我咱][们們]/.test(subject||t)
 if(!joint&&!/\b(?:i|me|you|my|your|our)\b|[你我]/.test(t))return null
 const runner=joint?'both':/\b(?:you|your)\b|你/.test(subject||t)?'recipient':'sender'
 const last=vehicle==='service'||action(String.raw`\blast(?:[- ]ever)?\b(?! (?:week|month|year|night we|night i|night you|tuesday|wednesday|friday|time|summer|winter|sunday|saturday|monday|thursday|day|stop)\b)|末[班趟]|最后一(?:班|趟)|最後一(?:班|趟)`,concrete,19).test(t)
 const night=/\b(?:night(?:time)?|midnight|after dark|late evening|moonlight|nocturnal|at (?:[1-5] ?a|(?:8|9|10|11) ?p)\.?m\.?)\b|夜|[晚傍]上|[晚深]间|凌晨|深夜/.test(t)
 const sunset=/\b(?:sunset|dusk|twilight|evening|golden hour)\b|[黄黃]昏|夕[阳陽]|日落|傍晚/.test(t)
 const rain=/\b(?:rain|rained|rainfall|rainy|raining|drizzled|drizzle|drizzling|downpour|pouring|storm|stormy|monsoon)\b|雨/.test(t)&&!/\b(?:not|no|wasn['’]t) (?:any )?rain|[没沒]下雨/.test(t)
 const snow=/\b(?:snow|snowed|snowy|snowing|snowfall|blizzard)\b|雪/.test(t)
 const wave=vehicle==='bus'&&/\b(?:driver|busman)\b[^.;!?]{0,21}\b(?:waved|waving)\b|(?<![向朝给給对對])司[机機][^，。；！？]{0,10}(?:招手|[挥揮]手)/.test(positive)
 const laugh=/\b(?:laughed|laughing|giggled|cracked up)\b|[大苦偷傻]笑|笑了/.test(positive)
 const lights=/\b(?:city lights|neon|skyline|skyscraper)\b|霓虹|夜景|灯光|燈光/.test(t)
 const scenery=t.replace(/(?:在|从|從|到|经过|經過|过了|過了|错过|錯過)(?:了)?[\u3400-\u9fff]{2,7}?站/g,'')
 const landmarks=[['bridge',/\bbridges?\b|[桥橋]/],['river',/\b(?:river|bay|coast|sea|waterfront|ocean|lake|harbou?r)\b|河流|河边|江边|沿江|湖泊|海[岸边邊面景]|大海/],
  ['mountain',/\b(?:mountains?|hills?|alps|fuji)\b|群山|山脉|高山|雪山|山峰|山[坡谷景峦]|富士山/],['tower',/\b(?:clock tower|tower|big ben)\b|钟塔|高塔|[钟鐘][楼樓]/],['trees',/\b(?:trees?|forest|woods|park|country(?:side)?|cherry blossom)\b|树林|樹林|森林|公园|公園|[樱櫻]花/],
  ['wheel',/\bferris wheel\b|摩天[轮輪]/],['tunnel',/\btunnels?\b|隧道/]].filter(([,q])=>q.test(scenery)).map(([v])=>v)
 // A distance before the missed stop is not the number of extra stops.
 const counts={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,一:1,两:2,兩:2,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9}
 const zhStops=String.raw`([一二三四五六七八九十两兩]{1,3}|\d{1,4})站`
 const past=described.match(new RegExp('(?:(?:坐|睡|[开開])[过過]|多[坐搭])了?'+zhStops))
 const after=described.split(/\b(?:missed|passed|past|overshot|slept through)\b[^.?!]{0,28}\b(?:stop|station)\b|(?:坐|睡|[错錯])[过過](?:了)?站/)[1]?.slice(0,90)
 const later=after?.match(new RegExp('\\b(?:by |(?:rode|went)(?: for)? (?:another |(?=\\w+ (?:more|extra) )))'+enStops+'|'+enStops+' (?:later|afterwards?)\\b|'+zhStops+'(?:后|後|以[后後])(?:才)?(?:一起)?下[车車]'))
 const next=after&&/\b(?:got off|stepped off|alighted) (?:together )?at the next (?:stop|station)\b|下一站(?:才)?(?:一起)?下[车車]/.test(after)
 const count=far?.[1]||past?.[1]||later?.slice(1).find(Boolean)||(next?'1':'')
 const tens=count.match(/^([一二三四五六七八九]?)十([一二三四五六七八九]?)$/)
 const extra=missedStop?(tens?(counts[tens[1]]||1)*10+(counts[tens[2]]||0):counts[count]||Number(count)):0
 // Bind a landmark to a boarded service, excluding missed destinations,
 // posters and station names. A second leg by bike is a different journey.
 const halted=/\b(?:never (?:made it|got there|arrived|reached)|(?:didn['’]t|did not|couldn['’]t|could not) (?:make it|reach|get there|arrive)|missed it|turned back|cancell?ed|got off early)\b|[没沒](?:有|能)?[到去]|取消|折返/.test(t)
 const onboard=(ride||caught)&&!(ran||missed||wrong||wrongStop||missedStop)
 const leg=onboard&&!halted&&positive.split(/[,.!?;，。！？；]/).map(s=>s.trim()).find(s=>(rideAction.test(s)||boardAction.test(s))&&!/\b(?:ticket|poster|almost|nearly|picture|photo|model)\b|差[点點]|照片|海[报報]/.test(s))
 const bound=leg&&leg.match(new RegExp('(?:'+vehicleRe.source+')'+String.raw`(?: #?\d{1,3})?(?: (?:from|out of)(?: (?!and |then |but |we |i |you |after |before |walked |walking |rode |biked |biking |cycled |cycling |drove |driving )[a-z'-]+){1,3})? (?:to|all the way to) (?:the |a |an )?(?:old |little )?(lighthouse|windmill)(?=$| (?:and|at|with|by|in|near|on|before|after|where|for)\b)`))
 const cnBound=leg&&leg.match(new RegExp('(?:'+vehicleRe.source+')'+String.raw`(?:一起|一路|直接)?(?:去|到了?|[开開]到|前往)(?:了|那座|一座)?([灯燈]塔|[风風][车車])(?=$|附近|[旁边邊下了看时時])`))
 const landmark=bound?.[1]||cnBound?.[1]||''
 const destination=/^(?:lighthouse|[灯燈]塔)$/.test(landmark)?'lighthouse':landmark?'windmill':''
 if(destination)landmarks.push(destination)
 const colors='red|green|yellow|blue|orange|teal|purple|silver|pink|white|black'
 const pigment=new RegExp('(?:\\b('+colors+')\\s+(?:(?:city|little|local|double[- ]decker|night|last)\\s+){0,2}|([红紅绿綠黄黃蓝藍紫橙白黑粉银銀])色?(?:的)?)'+'(?:'+vehicleRe.source+')','i').exec(t)
 const colorOf=m=>m?.[1]||({红:'red',紅:'red',绿:'green',綠:'green',黄:'yellow',黃:'yellow',蓝:'blue',藍:'blue',紫:'purple',橙:'orange',白:'white',黑:'black',粉:'pink',银:'silver',銀:'silver'})[m?.[2]]||''
 const color=colorOf(pigment)
 const carried=(ran||missed)&&new RegExp('(?:\\b(?:rolling|pulling|dragging|pulled|wheeled|dragged|rolled|with) (?:a |the |my |your |our )?(?:('+colors+') )?(?:suitcase|roller bag)\\b|(?:拖|拉|提|推|[带帶])[着著了]?(?:[我你]的)?(?:一[个個])?(?:([红紅绿綠黄黃蓝藍紫橙白黑粉银銀])色?的?)?(?:行李箱|拉[杆桿]箱))').exec(positive)
 // Only add a scarf to onboard luggage when it is attached to the bag.
 // Bind each color to its own noun, including on a shared suitcase.
 const tie='(?:tied|knotted|looped|wrapped|fastened|secured)'
 const scarfName='(?:(?:a|my|your|our|the) )?(?:('+colors+') )?scarf'
 const enKnot=new RegExp('\\b(?:'+scarfName+' (?:was )?'+tie+'|'+tie+' '+scarfName+') (?:to|on|around) (?:the handle of )?(?:(my|your|our|the|a) )?(?:('+colors+') )?(?:suitcase|roller bag)\\b(?! (?:tag|label))')
 const tint='(?:([红紅绿綠黄黃蓝藍紫橙白黑粉银銀])色?的?)?'
 const cnKnot=new RegExp(tint+'[围圍]巾(?:被[我你])?[系繫绑綁拴扎缠纏]了?(?:在|到)([我你]的|我[们們]的)?'+tint+'(?:行李箱|拉[杆桿]箱)')
 const leftBehind=/\b(?:left (?:it|the (?:bag|suitcase)) (?:at home|behind)|untied|left behind)\b|[落留]在家|解[开開]/.test(t)
 const tieClause=onboard&&!leftBehind&&positive.split(/[,.!?;，。！？；]/).find(s=>!/\b(?:not|almost|nearly|left|forgot|missing|lost|photo|picture|poster|packed away|stayed)\b|[没沒不忘丢丟]|留在|差[点點]|照片/.test(s)&&(enKnot.test(s)||cnKnot.test(s)))
 const en=tieClause&&tieClause.match(enKnot),cnTie=tieClause&&tieClause.match(cnKnot)
 const scarf=en?(en[1]||en[2]||'plain'):cnTie?(colorOf([0,'',cnTie[1]])||'plain'):''
 const bagColor=en?.[4]||colorOf([0,'',cnTie?.[3]])
 const owner=en?.[3]||cnTie?.[2]
 const bagOwner=({my:'sender',your:'recipient',our:'both',我的:'sender',你的:'recipient',我们的:'both',我們的:'both'})[owner]
 const suitcase=scarf?bagColor||'plain':carried?colorOf(carried)||'plain':''
 const line=raw.match(/\b(?:bus|train|route|line|number)\s+(?:no\.? ?|#)?([A-Z]?\d{1,3}[A-Z]?)\b(?! (?:hours?|minutes?|stops?|days?|times?|stations?)\b)|\b(?:number |#)?([A-Z]?\d{1,3}[A-Z]?)\s+(?:train|bus|line)\b|(\d{1,3}(?:路|[号號][线線]))/i)
 const number=line?.slice(1).find(Boolean)||''
 // Preserve written place names. Never use a generated place as evidence.
 function name(a){
  const m=a?.trim().replace(/\s+(?:Stop|Station|Platform)$/,'')||''
  return /^(?:The|I|We|You|Last|Our|My|Your|In|One|Two|On|That|Night|It|Then|There|Home|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Train|Bus|Metro|Subway|Stop|Station|Platform|一起|火车|地铁|公交|公车|自己[的]?|[你我][们們]的|地鐵|公車|[我你]的)$/.test(m)||m.length>24?'':m
 }
 const places=[...raw.matchAll(/\b(?:[Aa]t|[Ff]rom|to|[Ii]n|past|near|through|off at|called|for|missed) (?:the )?([A-Z][\p{L}’'-]{1,14}(?: (?:[A-Z][\p{L}’'-]{1,14}|de|of)){0,3})\b/gu)].map(v=>name(v[1])).filter(Boolean)
 const cn=[...raw.matchAll(/(?:在|从|從|到了?|经过|經過|过了|過了|错过|錯過|到达)(?:了)?([\u3400-\u9fff]{2,7}?)站/gu)].map(v=>name(v[1])).filter(Boolean)
 const labels=Array.from(new Set([...places,...cn]))
 const departure=landmark&&labels.length===1&&labels[0].toLowerCase()===landmark?'':labels[0]||''
 const arrival=landmark||labels.at(-1)||''
 return {vehicle,runner,last,night,rain,snow,sunset,wave,laugh,lights,landmarks,number,color,suitcase,departure,arrival,
  ...(destination?{destination}:{}),...(scarf?{scarf}:{}),...(bagOwner?{bagOwner}:{}),
  mode:ran&&!alight&&!missedStop?'run':missed?'platform':'ride',outcome:missed?'missed':caught?'caught':'unsaid',missedStop,extra:extra||0,alight,wrong,wrongStop,joint}
}


// A race follows the vehicle. A missed stop follows the route map inside it.
// Scoring never changes the remembered departure or arrival.
export function transitRide(k){
 const f=transitRideFacts(k.memory)
 if(!f)return null
 const {round,floor,min,max,abs,sin,cos,PI}=Math,tau=2*PI
 const clamp=(u,a=0,b=1)=>max(a,min(u,b)),mix=(a,b,u)=>a+(b-a)*u,ease=u=>clamp(u)**2*(3-2*clamp(u))
 const translate=k.tr||((a,b)=>k.zh?b:a),still=!!(k.reducedMotion??(typeof instant!=='undefined'&&instant))
 const fr=f.lang==='fr',es=f.lang==='es'
 const labels=fr?{
  train:'train',bus:'bus',subway:'métro','Last ':'Dernier ','Wrong ':'Mauvais ','Wrong stop':'Mauvais arrêt','Past our stop':'Arrêt dépassé','Past the stop':'Arrêt dépassé','Missed it':'Déjà parti',
  'Off together':'Descente à deux','Getting off':'La descente','On board':'À bord',stop:'arrêt',stops:'arrêts',Exit:'Sortie',
  'OUR STOP':'NOTRE ARRÊT','THE STOP':'L’ARRÊT','Our stop':'Notre arrêt','The stop':'L’arrêt',up:'haut',down:'bas',right:'droite',
  'Slide, tap or press Enter':'Glisse, touche ou Entrée','Trace the gold arrows':'Suis les flèches dorées','Too late':'Trop tard','Wrong turn':'Mauvais sens',Drifted:'Écart'
 }:es?{
  train:'tren',bus:'autobús',subway:'metro','Last ':'Último ','Wrong ':'Otro ','Wrong stop':'Otra parada','Past our stop':'Nos pasamos','Past the stop':'Parada pasada','Missed it':'Ya se fue',
  'Off together':'Bajamos juntos','Getting off':'Al bajar','On board':'A bordo',stop:'parada',stops:'paradas',Exit:'Salida',
  'OUR STOP':'NUESTRA PARADA','THE STOP':'LA PARADA','Our stop':'Nuestra parada','The stop':'La parada',up:'arriba',down:'abajo',right:'derecha',
  'Slide, tap or press Enter':'Desliza, toca o pulsa Intro','Trace the gold arrows':'Sigue las flechas doradas','Too late':'Tarde','Wrong turn':'Otro giro',Drifted:'Desvío'
 }:null
 const tr=(a,b)=>labels?.[a]??translate(a,b)
 const bus=f.vehicle==='bus',service=f.vehicle==='service',sub=f.vehicle==='subway',run=f.mode==='run',ride=f.mode==='ride'
 const mapped=ride&&f.missedStop
 const missed=f.outcome==='missed',caught=f.outcome==='caught'
 const noun=service?tr('ride','车'):bus?tr('bus','公交车'):sub?tr('subway','地铁'):tr('train','火车')
 const route=(f.last?tr('Last ','末班'):f.wrong?tr('Wrong ','坐错的'):'')+noun+(f.number?' '+f.number:'')
 const sign=typeof k.place==='string'&&String(k.memory).toLowerCase().includes(k.place.toLowerCase())?k.place:''
 const source=f.departure||sign,dest=f.arrival||sign
 const joint=f.runner==='both',who=f.runner==='sender',station=f.missedStop?tr(joint?'Past our stop':'Past the stop','坐过站了'):missed?tr('Missed it','没赶上'):f.alight?tr(joint?'Off together':'Getting off',joint?'一起下车':'下车'):caught?tr('On board','上车了'):''
 const beyondNumber=f.extra?f.extra+' '+tr(f.extra===1?'stop':'stops','站'):''
 const intro=fr?(run?'Suis le '+route.toLowerCase()+'.':mapped&&beyondNumber?'Encore '+beyondNumber+' après notre arrêt.':'Suis le trajet du '+noun+'.'):
  es?(run?'Sigue al '+route.toLowerCase()+'.':mapped&&beyondNumber?beyondNumber+' de más.':'Sigue el trayecto del '+noun+'.'):run?tr('Keep pace with the '+route.toLowerCase()+'.','跟上'+route+'。'):f.missedStop?tr('Follow the ride '+(f.extra?f.extra+(f.extra===1?' stop ':' stops '):'')+'past '+(joint?'our':'the')+' stop.','重走坐过'+(f.extra||'')+'站的那段路。'):tr('Follow the light along the '+route.toLowerCase()+' route.','跟着'+route+'的灯光走。')
 const tip=fr?(mapped?'Suis le tracé ou touche les flèches dorées. Au clavier, commence par ↑.':'Garde la flèche dans la lumière. Appuie pour aller à droite, relâche pour aller à gauche.'):
  es?(mapped?'Traza la ruta o toca cada flecha dorada. Con el teclado, empieza con ↑.':'Mantén la flecha en la luz. Pulsa para ir a la derecha y suelta para ir a la izquierda.'):mapped?tr('Trace ahead of the '+noun+' or tap each gold arrow. On a keyboard, start with Up.','沿线画到车前面，或点金色箭头。用方向键时，先按向上键。'):tr('Hold to move right. Release to go left. Keep the arrow inside the gold light.','按住向右，松开向左。让箭头留在金色光圈里。')
 const instructions=intro+' '+tip+(fr?(mapped?f.alight?' À la fin, touche les portes ou appuie sur Entrée.':'':' Au clavier, utilise ← et →.'):
  es?(mapped?f.alight?' Al final, toca las puertas o pulsa Intro.':'':' En el teclado, usa ← y →.'):mapped?(f.alight?tr(' At the end, slide or tap the doors, or press Enter.','最后滑开或轻点车门，也可以按回车键。'):''):tr(' Or use the left and right arrow keys.','也可以使用左右方向键。'))
 const colors={
  red:['#ff9474','#df4454','#882b52'],blue:['#80dbff','#418bdf','#334d9c'],yellow:['#ffe58c','#fcbb4d','#bf5a38'],orange:['#ffcf84','#ff8850','#b84445'],
  green:['#86e3a8','#30b48d','#157277'],teal:['#8dfde5','#31bfc2','#216287'],purple:['#d3adff','#9261d5','#5b368d'],pink:['#ffd2cf','#ff799f','#b44071'],
  silver:['#fff6e2','#c0cadd','#6f779f'],white:['#fffee8','#efdfd7','#ab99ac'],black:['#686685','#414567','#292748']
 }
 const [shine,pigment,edge]=colors[f.color]||(bus?colors.red:sub?colors.orange:colors.teal)
 const ink='#211d3d',mid='#433560',pale='#fff6d7',gold='#ffdb61',mint='#72f6d8'
 const night=f.night,dark=night||f.rain
 const pace={brisk:.9,steady:1,relaxed:1.12}[k.p?.challenge?.pace]||1
 const beats=run?19:ride?21:17,lead=still?.45:1.35
 const seconds=round(lead+.4+(mapped&&f.alight?3.6:0)+(mapped?14+min(5,f.extra):beats*1.18)*pace*(still?1.15:1))
 // Both retries and a saved gift see the same route.
 function sequence(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)/16777216
 }
 const routeSeed=Array.from(String(k.memory)).reduce((s,q)=>Math.imul(31,s)+q.codePointAt(0)|0,17)
 const rng=sequence(routeSeed),knots=[.32]
 for(let i=1;i<=8;i++)knots.push(i===8?.5:i%2?.66+.18*rng():.16+.19*rng())
 const track=(u,count=8)=>{
  const t=clamp(u)*count,j=min(count-1,floor(t))
  return mix(knots[j],j+1===count?.5:knots[j+1],ease((t-j)*1.11))
 }
 const sight=1.5/7
 const beyond=u=>floor(clamp((u-sight)/(1-sight))*f.extra)
 const base={u:0,opening:0,x:knots[0],target:knots[0],hold:false,inside:false,good:0,width:.112,flash:0}
 const has=item=>f.landmarks.includes(item)
 let horizon=null
 function brushes(g){
  function box(x,y,w,h,col){g.fillStyle=col;g.fillRect(round(x),round(y),round(w),round(h))}
  function oval(x,y,w,h,col,border=null,stroke=2){
   g.beginPath();g.ellipse(round(x),round(y),w,h,0,0,tau);g.fillStyle=col;g.fill()
   if(border){g.strokeStyle=border;g.lineWidth=stroke;g.stroke()}
  }
  function path(pts,fill=null,stroke=ink,w=2){
   g.beginPath();g.moveTo(round(pts[0]),round(pts[1]))
   for(let i=2;i<pts.length;i+=2)g.lineTo(round(pts[i]),round(pts[i+1]))
   if(fill){g.closePath();g.fillStyle=fill;g.fill()}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.stroke()}
  }
  function line(pts,col=ink,w=2){path(pts,null,col,w)}
  function slab(x,y,w,h,r,col,border=ink,weight=2){
   path([x+r,y,x+w-r,y,x+w,y+r,x+w,y+h-r,x+w-r,y+h,x+r,y+h,x,y+h-r,x,y+r],col,border,weight)
  }
  function wash(x,y,w,h,colors){
   const grad=g.createLinearGradient(0,y,0,y+h)
   colors.forEach((q,i)=>grad.addColorStop(i/(colors.length-1),q));box(x,y,w,h,grad)
  }
  function light(x,y,size,col){
   for(let i=2;i<=5;i++)oval(x,y,size*i,size*i,col+'15')
   oval(x,y,size,size,col);box(x-1,y-1,3,3,pale)
  }
  function text(s,x,y,size,w,color=pale){
   if(!s)return
   g.fillStyle=color;g.font='bold '+size+'px '+(k.zh?'"Noto Sans CJK SC","PingFang SC","Microsoft YaHei",':'')+'sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,w)
  }
  function clip(x,y,w,h,fn){
   g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore()
  }
  return {box,oval,line,path,slab,wash,light,text,clip}
 }
 // A wraparound scene is cached once. The foreground rail, overhead cables,
 // passing stop, weather and people move on separate planes.
 function skyline(g,width){
  const {box,path,oval,line,light,wash}=brushes(g),q=sequence(routeSeed+149)
  const backdrop=night?['#151639','#352c6d','#925492','#f2957b']:f.rain?['#395278','#7275a5','#e18b8f','#ffc989']:f.sunset?['#584595','#b0679e','#ffa174','#ffe792']:['#5a97ce','#7ce2e9','#ffe6a1','#ffb17b']
  wash(0,0,width,205,backdrop)
  if(night)for(let j=0;j<155;j++)box(q()*width,4+124*q(),q()<.85?1:2,2,'#ffe3b3ba')
  if(!f.rain){
   const x=417,y=night?68:110
   for(let r=28;r<53;r+=7)oval(x,y,r,r,'#ffe1a41c')
   oval(x,y,24,24,night?'#fff3bf':'#fffcc6')
   if(night){oval(x+8,y-5,18,19,'#37306d');box(x+1,y+19,5,3,'#ffcf95')}
  }
  for(let j=0;j<27;j++){
   const x=q()*width,y=16+q()*119
   for(let a=0;a<8;a++)box(x+q()*100,y-q()*13,10+q()*49,1+q()*5,night?'#a886c141':'#fff5dc55')
  }
  if(has('mountain'))for(let j=0;j<8;j++){
   const x=j*163+53,h=43+56*q(),z=106+q()*106
   path([x-z,164,x,h,x+z,165],dark?'#37366a':'#758bb8',null)
   path([x-z,164,x,h,x-z*.21,126,x+z*.11,164],dark?'#545485':'#889bca',null)
   path([x-36,h+24,x,h,x+34,h+22,x+14,h+16,x+5,h+21,x-8,h+14],dark?'#aaa5d8':'#f4eedb',null)
  }
  const quiet=has('trees')||has('mountain')||!!f.destination
  const windows=night||f.lights?['#ff9255','#feef99','#9deaed','#df6188']:['#def8ff','#ffe6a3','#c5ecee','#a9b5d0']
  for(let layer=0;layer<2;layer++){
   for(let x=0;x<width;){
    const w=14+floor(q()*46),y=round((quiet?137:69)+q()*(quiet?25:82)+layer*14)
    const color=dark?(layer?'#272247':'#494175'):(layer?'#54689a':'#7c81b5')
    box(x,y,w,199-y,color);box(x+2,y+2,3,195-y,dark?'#635181':'#9aa4c5')
    if(q()>.35){box(x+6,y-7,w*.42,7,color);box(x+12,y-17,2,15,color);box(x+12,y-17,2,2,'#ff7184')}
    for(let Y=y+7;Y<188;Y+=8)for(let X=x+6;X<x+w-3;X+=7)if(q()>.46){
     box(X,Y,3,4,windows[floor(q()*windows.length)]+(layer?'d8':'80'))
     if(q()<.1)box(X,Y+4,3,2,'#ff885444')
    }
    x+=w+3
   }
  }
  box(0,184,width,176,dark?'#201e42':'#454b72')
  if(has('lighthouse')){
   wash(0,154,width,56,dark?['#8d7391','#366a8a','#263354']:['#67b4c6','#4586b6','#344f87'])
   for(let j=0;j<394;j++)box(q()*width,155+q()*31,1+q()*21,1+q(),j%4?'#ffdc9a9c':'#a0f7ffab')
  }else if(has('windmill')){
   wash(0,157,width,50,dark?['#546180','#334662']:['#b9ca74','#528a70'])
   for(let j=0;j<44;j++)oval(q()*width,170+q()*21,q()*50,3+q()*14,dark?'#293c56':'#609475')
  }else if(has('river')){
   wash(0,173,width,88,['#724f81','#327d9e','#263354'])
   for(let j=0;j<370;j++)box(q()*width,174+q()*54,1+q()*24,1+2*q(),j%4?'#ffb2818c':'#7beaeaab')
  }
  for(let offset=0;offset<width;offset+=600){
   if(has('tower')){
    const x=offset+154
    path([x-16,183,x-11,93,x-14,74,x,42,x+14,74,x+11,93,x+16,183],mid,ink,2)
    box(x-9,93,4,81,'#ce7884');box(x+4,93,3,81,'#735582')
    oval(x,83,10,10,'#fff9c1',ink);line([x,77,x,83,x+4,84],ink,1.5)
    light(x,44,2,'#ff5579')
   }
   if(has('wheel')){
    const x=offset+397,y=115,r=54
    line([x-r*.55,y+r*1.3,x,y,x+r*.55,y+r*1.3],ink,6)
    oval(x,y,r,r,'#ffa5f619','#eca0cc',3)
    for(let j=0;j<16;j++){
     const a=j*tau/16,u=x+r*cos(a),v=y+r*sin(a)
     line([x,y,u,v],'#ffa7b4',1);box(u-4,v,8,6,'#ffc57a');light(u,v,2,j%2?'#ff78c4':'#ffd67e')
    }
   }
   if(has('bridge')){
    for(const X of [offset+44,offset+553]){
     box(X-4,83,8,112,ink);box(X-3,85,2,100,'#d56970');light(X,84,2,'#ffc877')
    }
    for(let j=0;j<22;j++){
     const t=j/22,h=83+70*sin(PI*t),x=offset+44+t*509
     line([x,h,x+509/22,83+70*sin((j+1)/22*PI)],ink,3);box(x,h,2,160-h,ink)
     box(x,159,4,2,gold)
    }
    box(offset,160,600,9,ink);box(offset,162,600,2,'#d56474')
   }
  }
  if(has('trees'))for(let j=0;j<80;j++){
   const x=q()*width,y=111+q()*64
   box(x-2,y,5,182-y,ink)
   for(let h=0;h<16;h++){
    const a=q()*tau,r=q()*24
    box(x+r*cos(a)-7,y+r*sin(a)-6,17,14,night?['#171d39','#213954','#326669'][h%3]:['#354773','#469e81','#78b96c'][h%3])
   }
  }
 }
 // The final stretch of a confirmed route passes the right window.
 // Keep the silhouette clear of the grab handles and the controls.
 function approach(g,a,u,t){
  if(!f.destination||u<.23)return
  const {box,line,path,oval,light}=a
  g.save()
  g.globalAlpha=still?1:ease((u-.23)/.15)
  g.translate(still?520:530-12*ease((u-.24)/.76),0)
  if(f.destination==='lighthouse'){
   path([-61,175,-41,164,-23,166,-15,157,12,155,24,163,35,161,58,174,19,180,-47,179],'#51466d',ink,2)
   line([-46,169,-24,168,-16,160,9,159,29,166],'#b58082',3)
   path([-17,161,-11,111,11,111,17,161],pale,ink,3)
   path([4,113,10,113,16,159,7,159],'#bfa7ae',null)
   for(const y of [115,140])box(-11-(y-115)/10,y,22+(y-115)/5,10,'#d4434c')
   box(-3,129,6,7,ink);box(-2,130,3,5,'#ffbe58')
   box(-4,151,8,9,ink)
   const offset=still?0:9*sin(t*1.7)
   path([0,104,-89,85+offset,-89,115+offset],dark?'#ffe17c90':'#fff6a867',null)
   box(-17,110,34,5,ink);box(-10,95,20,15,ink);box(-7,97,14,12,'#ffad48')
   path([-14,95,0,85,14,95],'#e05354',ink,2)
   box(-1,81,3,5,ink);light(0,103,3,'#ffe268')
   for(let j=0;j<7;j++)box(-59+j*17+3*sin(t+j),176+j%3*2,12,2,'#daf6ff')
  }else{
   oval(0,169,70,10,'#558776',ink);oval(-6,166,55,7,'#90ac72')
   path([-20,166,-9,115,9,115,20,166],'#ffcf88',ink,3)
   path([-13,118,0,104,13,118],'#c55252',ink,3)
   box(-4,149,8,16,ink)
   box(-11,140,5,7,ink);box(6,140,5,7,ink)
   g.translate(0,123);g.rotate(.6+(still?0:t*.53))
   for(let j=0;j<4;j++){
    g.rotate(PI/2)
    line([0,0,37,0],ink,4);box(11,-8,23,9,pale)
    for(let n=0;n<4;n++)box(11+n*6,-8,2,10,'#b67d66')
   }
   oval(0,0,5,5,gold,ink)
  }
  g.restore()
 }
 function distance(g,a,u,t){
  const {box,oval,line,slab,light,text,wash}=a,offset=still?0:u*710
  if(!horizon){
   const layer=k.newCanvas?.(1200,360)||(typeof document!=='undefined'&&document.createElement?document.createElement('canvas'):null)
   if(layer?.getContext&&layer!==g.canvas){
    layer.width=1200;layer.height=360;const scene=layer.getContext('2d')
    if(scene&&scene!==g){skyline(scene,1200);horizon=layer}
   }
  }
  if(horizon){g.save();g.imageSmoothingEnabled=false;g.drawImage(horizon,-round(offset),0);if(offset>599)g.drawImage(horizon,1200-round(offset),0);g.restore()}
  else{g.save();g.translate(-round(offset),0);skyline(g,1500);g.restore()}
  // The sender's city is the distant plane. Keep the nearby poles,
  // landmarks, rain and vehicles moving independently and the rail clear.
  if(k.stage?.complete&&k.stage.naturalWidth){
   g.save()
   g.beginPath();g.rect(0,0,600,184);g.clip()
   g.globalAlpha=f.landmarks?.length ? .58 : .89
   g.imageSmoothingEnabled=true
   g.drawImage(k.stage,-round(still?30:60*min(1,u)),-69,660,396)
   g.restore()
  }
  if(has('tunnel')&&u>.24&&u<.54){
   g.save();g.globalAlpha=still?1:ease((u-.24)/.08)*ease((.54-u)/.08);box(0,0,600,240,'#15152c')
   for(let j=0;j<6;j++){const x=(j*120-offset*2%120);box(x,97,58,6,'#fa9559');box(x,99,54,2,pale)}
   g.restore()
  }
  approach(g,a,u,t)
  const shift=still?51:u*2140
  for(let j=0;j<4;j++){
   const x=212*j-shift%212
   if(bus){
    box(x,73,5,140,ink);box(x+1,75,1,138,'#9b709a')
    line([x+2,78,x+10,69,x+34,69],ink,5)
    box(x+16,68,19,5,'#ffc878');box(x+18,69,14,2,pale)
    if(dark)light(x+25,71,4,'#ffca80')
   }else if(!sub&&!service){
    box(x,48,7,172,ink);box(x+1,48,2,165,'#887096')
    line([x-12,59,x+31,59],ink,5)
    line([x+4,53,x+66,62,x+135,64,x+216,53],ink,1.6)
    if(night||f.rain){box(x+18,57,14,5,'#ffc666');light(x+25,63,3,'#ffd277')}
   }
   box(x,184,4,21,ink)
  }
  box(0,184,600,4,ink)
  box(0,196,600,4,ink)
  if(f.rain||f.snow){
   for(let i=0;i<108;i++){
    const x=(i*181-t*(f.rain?72:18)%600+600)%600,y=(i*97+t*(f.rain?165:27))%254
    if(f.rain)line([x,y,x-3,y+9],'#caeaff66',1.3)
    else box(x,y,i%3+1,3,'#fffceabb')
   }
  }
 }


 function street(g,a,u,t){
  const {box,line,oval,wash,light,slab}=a,shift=still?0:u*(run?2330:840)
  wash(0,201,600,159,bus?['#494161','#252641','#584362']:['#343354','#252344','#614965'])
  if(!bus&&!service){
   for(let j=0;j<20;j++){const x=37*j-shift%37;line([x,213,x-9,243],'#805862',8)}
   for(const y of [219,238]){box(0,y,600,5,ink);box(0,y,600,2,'#ac8b90')}
  }else if(bus){
   for(let i=0;i<11;i++)box(i*68-shift%68,240,33,3,'#ffd0839b')
  }
  const paving=dark?['#9f7592','#6c567c','#323653']:['#ebba91','#9a7492','#494566']
  wash(0,248,600,112,paving)
  box(0,246,600,6,'#342245');box(0,248,600,3,'#ffd591')
  for(let j=0;j<14;j++){
   const x=j*58-shift%58
   line([x,252,x+20,360],'#3a29485e',2)
   if(!bus){
    box(x,253,56,8,'#f2b54f');for(let i=0;i<8;i++)box(x+2+7*i,256,4,2,'#bb7137')
   }
  }
  for(let y=268;y<359;y+=27){box(0,y,600,2,'#4933547e');box(0,y+2,600,1,'#e7a48380')}
  if(f.rain){
   for(let j=0;j<84;j++){
    const x=(j*167+600-shift%600)%600,y=249+(j*5.73)%107
    box(x,y,3+(j*13)%34,j%3?1:2,j%3?'#ffc58099':'#7eeeff96')
    if(j<18){const r=still?.6:(j*.166+t*1.75)%1;oval(x,y,r*9,r*2,'#21234522','#f1cfff88',1)}
   }
  }
  if(!bus&&!sub){
   for(const X of [-24,564]){
    line([X,-2,X+34,62,X+34,248],ink,11)
    line([X+34,62,X+77,14],ink,6)
    box(X+31,68,2,178,'#756088');box(X+26,234,17,13,ink)
   }
   slab(-10,-6,620,25,4,ink,ink)
   box(0,12,600,2,'#91748e')
  }
  if(f.rain&&night)for(let j=0;j<3;j++)light(77+j*233,252,5,'#ffad72')
 }
 function vehicle(g,a,x,t,opening,roll,inside,aboard=null){
  const {box,oval,line,path,slab,light,text,clip,wash}=a
  const b=bus,darkGlass=dark?'#2b305b':'#36658b'
  const y=b?82:75,bottom=b?225:218
  g.save();g.translate(round(x),!still&&b?round(sin(t*7)):0)
  oval(-62,239,212,11,'#17152d8e')
  box(-245,bottom-4,380,16,ink)
  if(f.rain)for(let j=0;j<48;j++){
   const x=-263+(j*67)%387,Y=240+(j*23)%44
   box(x,Y,6+(j%5)*4,2,(j%4?shine:'#ffc66e')+'4a')
  }
  if(service)for(const x of [-202,79]){
   oval(x,228,16,16,ink);oval(x,228,9,9,'#8a8297');oval(x,228,5,5,ink)
  }
  if(!b&&!service)for(const x of [-218,-187,48,79]){
   const r=14
   oval(x,227,r,r,'#171632',ink,2);oval(x,227,r*.69,r*.69,'#a597aa',ink,2)
   oval(x,227,r*.43,r*.43,'#39395a',ink,2)
   for(let j=0;j<5;j++){
    const h=j*tau/5+(still?0:roll*11)
    oval(x+cos(h)*r*.5,227+sin(h)*r*.5,1.4,1.4,pale)
   }
   oval(x,227,r*.23,r*.23,'#ddccb8')
  }
  if(!b&&!service){
   box(-301,123,45,82,'#40334e')
   for(let i=0;i<5;i++)box(-300+i*6,127,3,76,ink)
   slab(-891,y+2,596,140,8,'#bbe3e5',ink,4)
   box(-891,98,588,74,darkGlass);box(-891,176,588,28,pigment)
   for(let j=0;j<6;j++)slab(-887+j*98,110,86,54,5,'#f3bd73',ink)
   if(bus){
    box(x,73,5,140,ink);box(x+1,75,1,138,'#9b709a')
    line([x+2,78,x+10,69,x+34,69],ink,5)
    box(x+16,68,19,5,'#ffc878');box(x+18,69,14,2,pale)
    if(dark)light(x+25,71,4,'#ffca80')
   }else if(!sub){
    line([-180,y-1,-151,48,-90,65,-119,y-1],ink,4);line([-165,48,-139,48],ink,4)
   }
  }
  slab(-197,y-7,125,10,4,'#737793',ink,3)
  for(let i=0;i<13;i++)box(-189+i*9,y-5,5,3,'#443e63')
  if(b){slab(25,y-6,62,7,3,'#a59ab0',ink);box(32,y-4,46,2,'#e0d8c7')}
  slab(-272,y,406,bottom-y,14,b?pigment:'#e7e3e4',ink,4)
  box(-258,y+3,378,5,b?shine:pale);box(-269,y+12,400,4,b?edge:'#b2c2d0')
  box(-269,y+18,399,73,darkGlass)
  box(-267,bottom-13,397,9,b?edge:'#796982')
  if(!b){
   box(-268,bottom-44,399,25,pigment);box(-268,bottom-44,399,4,shine)
   box(-268,bottom-19,399,4,edge)
  }
  for(const dx of [-259,-185,-111]){
   slab(dx,104,66,59,5,ink,ink,2)
   clip(dx+4,109,58,48,()=>{
    wash(dx+4,108,58,51,['#ffedb1','#f8ac67','#93526a'])
    box(dx+7,112,52,3,pale);box(dx+27,108,3,51,'#c1745f')
    for(let k=0;k<2;k++){const u=dx+10+k*22;slab(u,143,18,26,4,'#ad4f60',ink,1.6);box(u+3,144,11,3,'#de796d')}
    if(aboard)aboard(dx)
    path([dx+22,107,dx+34,107,dx+6,159,dx-6,159],'#fff4e361',null)
   })
   box(dx+1,160,65,2,'#806a82')
   if(b){box(dx+5,181,42,2,shine);box(dx+5,187,31,2,edge)}
  }
  if(b){
   for(let n=0;n<4;n++)box(-257,193+4*n,34,2,edge)
   line([-270,174,129,174],pale,4)
   for(let side of [-206,86]){
    path([side-27,224,side-26,212,side-16,203,side+13,203,side+25,212,side+27,224],ink,null)
    oval(side,226,20,20,'#201a35',ink,2);oval(side,226,13,13,'#988da4',ink)
    oval(side,226,8,8,'#302a4b');oval(side,226,4,4,'#e9d6cb')
    for(let i=0;i<6;i++){const h=i*PI/3+(still?0:roll*11);box(side+10*cos(h)-1,226+10*sin(h)-1,2,2,pale)}
   }
  }
  if(service){box(125,174,6,9,pale);light(128,178,3,'#ffd467')}
  if(!b&&!service){
   // A short cab nose and sloped windshield distinguish a rail vehicle.
   path([119,82,128,82,134,89,151,164,151,202,144,215,123,218,123,165],'#dad7e3',ink,3)
   path([124,102,132,102,146,164,124,164],darkGlass,ink,2)
   path([125,109,130,109,140,152,136,152],'#bce2e4',null)
   box(126,174,23,25,pigment);box(126,174,23,4,shine)
   box(146,178,4,10,pale);box(125,207,18,5,'#827e94')
   light(148,183,3,'#ffcf67')
  }
  // Cab and front destination display.
  slab(49,100,73,24,4,ink,edge,1.7);text(f.number||source||route,85,113,14,65,gold)
  slab(48,126,76,39,5,'#385177',ink,3)
  clip(51,128,69,34,()=>{
   wash(51,128,70,34,dark?['#98536c','#ffb063']:['#80cde3','#d4eef0'])
   if(f.wave){
    oval(86,165,16,14,'#4e5f98',ink)
    path([78,153,84,160,87,157,91,160,95,153],pale,null)
    slab(73,133,26,22,6,'#efac75',ink)
    box(75,138,20,12,'#ffd494');box(73,137,4,9,'#683e46')
    slab(71,129,26,10,3,'#455589',ink);box(74,134,22,2,'#6e83c8')
    box(76,137,26,3,ink);box(84,131,5,5,gold)
    for(const X of [80,91]){
     box(X,143,3,4,ink);box(X,143,1,1,pale);box(X-2,148,4,2,'#f57b79')
    }
    line([84,149,86,151,89,149],ink,1.6)
    const x=65+(still?0:sin(t*8)*5)
    line([75,160,x,146],ink,10);line([75,160,x,146],'#546eae',6)
    oval(x,143,5,5,'#ffd494',ink,1.6)
    for(let i=0;i<3;i++)box(x-4+i*3,137+i%2,2,5,'#ffd494')
   }
   path([116,126,127,126,104,166,93,166],'#fff8db62',null)
  })
  if(b){box(125,142,3,49,edge);box(128,174,6,9,pale);light(131,178,3,'#ffd467')}
  if(b){line([117,122,139,119,139,137],ink,3);slab(136,134,8,12,2,'#65697a');box(111,210,24,5,'#f2c6a6')}
  box(-272,179,5,11,'#fd5361');light(-270,185,2,'#ff513e')
  // Two door panels retract in opposite directions. People disappear into
  // the same carriage only when boarding actually happened.
  slab(-40,99,80,bottom-100,5,'#29253f',ink,3)
  clip(-37,103,74,bottom-105,()=>{
   wash(-37,103,74,bottom-105,['#ffd890','#bd7363','#593154'])
   box(-35,199,71,5,'#ab7387');box(-35,208,71,4,'#f0a55b')
   inside?.()
   for(const d of [-1,1]){
    const x=(d<0?-37:0)+d*37*opening
    slab(x,101,37,bottom-102,3,b?edge:'#aba8bd',ink,2)
    slab(x+4,107,29,65,3,'#3d577a',ink,2)
    path([x+18,110,x+27,110,x+11,162,x+6,162],'#e4fbff37',null)
    box(x+6,181,25,5,shine);box(x+6,194,25,2,ink)
   }
  })
  box(-42,bottom-3,84,4,'#ffd37c')
  g.restore()
 }


 function cabin(g,a,u,t,open,exit){
  const {box,oval,line,slab,path,wash,text,clip,light}=a
  const wall=night?'#7e81a8':'#dfd8c8',metal=night?'#615276':'#96788a'
  const beam=(x,y,h)=>{
   box(x-4,y,9,h,ink);box(x-2,y,5,h,'#aca1ab');box(x-1,y,2,h,pale)
  }
  wash(0,267,600,93,['#815967','#624462','#342848'])
  for(let i=0;i<14;i++)line([300+(i-7)*55,268,300+(i-7)*80,360],'#46294586',2)
  box(0,0,600,60,ink);box(0,4,600,46,metal)
  for(let x=0;x<610;x+=21){box(x,22,16,4,ink);box(x,27,16,1,wall)}
  box(0,49,600,6,'#ffba69');box(0,50,600,3,pale)
  box(0,44,600,5,'#ffc56b3b')
  for(let side=0;side<2;side++){
   const x=side?394:-3,w=209
   // Interior frames, stitched seat backs, armrests and the reflected light.
   box(x,55,w,17,wall);box(x,183,w,84,wall)
   box(x,70,12,124,wall);box(x+w-12,70,12,124,wall)
   slab(x+9,69,w-18,119,5,null,ink,7)
   slab(x+6,67,w-12,124,6,null,metal,2)
   box(x+12,184,w-24,5,metal)
   path([x+49,74,x+82,74,x+35,183,x+14,183,x+14,155],'#fffae82b',null)
   path([x+88,74,x+98,74,x+51,183,x+41,183],'#fffae824',null)
   slab(x+6,230,w-12,48,6,'#3f3150',ink,3)
   for(let j=0;j<3;j++){
    const X=x+7+j*65
    if(bus){
     slab(X+3,178,57,76,10,edge,ink,3)
     slab(X+6,182,51,53,8,pigment,edge)
     box(X+14,186,36,4,shine);slab(X+15,190,34,6,2,ink,ink)
    }else slab(X,198,63,43,8,edge,ink,2)
    slab(X+3,200,57,35,5,pigment,edge,2);box(X+8,202,46,3,shine)
    for(let i=0;i<4;i++){box(X+12+i*11,209,2,18,edge);box(X+14+i*11,210,1,15,shine)}
    slab(X-2,235,66,18,5,pigment,ink);box(X+3,237,56,4,shine)
   }
   beam(x+(side?5:w-6),58,224)
   if(bus){
    const p=x+(side?6:w-7)
    box(p-2,62,4,209,gold)
    slab(p-8,162,16,26,3,'#d93751')
    oval(p,173,4,4,gold,ink)
   }
   line([x+8,70,x+w-9,70],ink,6);line([x+8,69,x+w-9,69],pale,2)
   for(let i=0;i<3;i++){
    const X=x+33+i*64,dx=still?0:4*sin(t*2.1+i*.25)
    line([X,69,X+dx,90],ink,5);line([X,69,X+dx,90],gold,2)
    if(bus){oval(X+dx,95,8,8,ink,pale,3);continue}
    const pts=[X+dx,88,X+dx-9,101,X+dx+9,101,X+dx,88]
    line(pts,ink,6);line(pts,pale,3)
   }
  }
  if(exit>0){
   box(209,189,182,78,'#a86f7b');box(209,223,182,8,'#fdcc79')
   box(209,202,182,2,'#f9b47c');box(209,242,182,2,pale)
  }
  // The centre doors stay closed as a missed stop passes by.
  clip(206,57,188,212,()=>{
   for(const d of [-1,1]){
    const x=(d<0?208:300)+d*92*open
    box(x,58,92,29,wall);box(x,185,92,80,wall)
    box(x,87,11,100,wall);box(x+81,87,11,100,wall)
    slab(x,58,92,210,3,null,ink,3)
    slab(x+8,85,76,104,7,null,ink,6)
    clip(x+11,88,70,97,()=>{
     path([x+56,88,x+74,88,x+31,186,x+14,186],'#fffcde3a',null)
    })
    box(x+3,198,86,12,pigment);box(x+3,198,86,3,shine)
    box(x+7,252,78,4,metal)
    for(let j=0;j<4;j++)box(x+17+j*15,234,10,3,metal)
   }
  })
  // Rain is outside, so it streaks only the glass.
  if(f.rain||f.snow){
   for(const [x,w] of [[10,182],[407,181],...(open>.1?[]:[[219,69],[312,69]])]){
    clip(x,89,w,93,()=>{
     for(let i=0;i<35;i++){
      const y=82+(i*43+t*(f.snow?9:17))%105,X=x+(i*61+7)%w
      if(f.snow)box(X,y,2,2,'#fffeeecc')
      else{line([X,y,X-1,y+6],'#aaf2ff97',1.1);box(X-2,y+6,2,2,'#faffe6c1')}
     }
    })
   }
  }
  const passed=beyond(u)
  let banner=mapped&&u>=sight?(passed?'+'+passed+' '+tr(passed===1?'stop':'stops','站'):station):u<.36?source:dest
  if(mapped&&u<sight&&source===dest)banner=route
  if(f.alight&&u>=(mapped?1:.9))banner=f.wrongStop?tr('Wrong stop','下错站了'):dest||tr('Exit','下车')
  slab(213,54,174,24,3,ink,metal,2)
  if(banner||f.number||f.last)text(banner||route,300,67,15,160,gold)
  else{
   box(241,65,118,3,pigment)
   for(let n=0;n<6;n++)oval(241+n*23.5,66,4,4,n/6<=u?gold:'#8a788f',ink,1)
  }
  // Each remembered station crosses the left window on its map mark.
  // Only nearby signs can be visible, regardless of the number of stops.
  if(mapped){
   const i=beyond(u)
   for(let n=max(0,i-1);n<=min(f.extra,i+1);n++){
    const at=sight+(f.extra?n*(1-sight)/f.extra:0)
    if(still&&(n!==i||u<sight))continue
    const x=102-(still?0:(u-at)*max(2200,f.extra*920))
    if(x< -60||x>660)continue
    const label=n?('+'+n):tr(joint?'OUR STOP':'THE STOP','本站')
    for(const [left,w] of [[10,182],[407,181],[219,69],[312,69]])clip(left,100,w,83,()=>{
     box(x-3,130,6,55,ink);slab(x-51,113,102,28,4,ink,pale,2);text(label,x,128,14,95,gold)
    })
   }
  }
  box(206,266,188,6,ink);box(208,266,184,2,gold)
  box(210,275,180,2,'#ecb47e')
  if(open>.2)light(300,267,4,'#ffb653')
 }
 function score(g,a,s,state){
  const {slab,text,box,path}=a,n=s?.stars?.()||0
  slab(10,10,164,34,5,'#191731f5','#8878ab',1.4)
  slab(14,14,27,25,4,pigment,ink)
  box(18,19,19,10,pale);box(26,19,2,10,pigment)
  for(let j=0;j<2;j++){box(19+j*13,32,4,3,ink);box(19+j*13,31,4,1,pale)}
  text(route.toUpperCase(),106,27,16,118,pale)
  if(state.u>0)box(16,40,round(150*state.u),2,mint)
  slab(438,10,151,34,5,'#191731f5','#8878ab',1.4)
  for(let j=0;j<3;j++){
   const star=[]
   for(let i=0;i<10;i++){const h=i*PI/5-PI/2,r=i%2?4:9;star.push(455+j*22+cos(h)*r,27+sin(h)*r)}
   path(star,j<n?gold:'#584467',j<n?'#fff3bf':'#816384',1.4)
  }
  text(''+(s?.score||0),547,28,18,65)
 }
 const mark=u=>88+424*u
 function guide(g,a,state,t){
  const {oval,box,slab,line,path}=a,X=mark(state.x),G=mark(state.target),r=state.width*424,Y=322,ok=state.inside
  const glow=ok?mint:gold
  slab(22,298,556,50,8,'#181732f2','#887cac',2)
  box(82,Y-3,436,7,'#403759');box(82,Y,436,1,'#a08db0')
  for(let j=0;j<=20;j++)box(89+j*21,Y-(j%5?2:5),2,j%5?5:11,'#9a87b8')
  for(const side of [-1,1]){
   const x=300+side*244
   for(let i=0;i<2;i++){
    const u=x+side*i*9
    line([u-side*6,Y-7,u+side,Y,u-side*6,Y+7],(state.hold?1:-1)===side?pale:'#817390',3.5)
   }
  }
  const pulse=still?0:sin(t*6)*1.4
  slab(G-r-4,Y-16-pulse,2*r+8,32+pulse*2,8,glow+'34',null)
  slab(G-r,Y-13,2*r,26,5,glow+'7a',glow,2.5)
  for(const d of [-1,1])line([G+d*(r-10),Y-6,G+d*(r-16),Y,G+d*(r-10),Y+6],glow,2)
  oval(X,Y+2,10,9,ink,pale,2);oval(X,Y+2,5,5,ok?mint:'#ff8a6c')
  path([X-9,Y-19,X+9,Y-19,X,Y-7],pale,ink,2)
  if(state.flash>.02&&!still)oval(X,Y+2,11+18*(1-state.flash),11+18*(1-state.flash),'#fff8a622','#fff7bb',2)
 }
 // Diamonds are bends, not additional stops. Only an explicit number gets
 // station lights. The red cross always lies between the first two inputs.
 const bends=mapped?[322,282,282,322,...(routeSeed&1?[322,282,322,282]:[282,322,322,282])].map((y,j,p)=>({
  x:48+72*j,y,key:y<p[j-1]?'ArrowUp':y>p[j-1]?'ArrowDown':'ArrowRight'
 })):[]
 // The player also exposes this full sequence as the canvas's text label.
 const arrows=bends.slice(1).map(({key})=>key==='ArrowUp'?tr('up','上'):key==='ArrowDown'?tr('down','下'):tr('right','右'))
 const goal=instructions+(mapped?fr?' Ordre : '+arrows.join(', ')+'.':es?' Orden: '+arrows.join(', ')+'.':tr(' The arrows go '+arrows.join(', ')+'.','方向键顺序为'+arrows.join('、')+'。'):'')
 function mapPosition(u){
  const v=still?floor(u*7):u*7,j=min(6,floor(v)),p=bends[j],q=bends[j+1]
  return {x:mix(p.x,q.x,v-j),y:mix(p.y,q.y,v-j)-4}
 }
 function routeMap(a,state,t,review){
  const {box,oval,line,path,slab,text}=a,{u,n,hit,door}=state
  const pulse=still?0:sin(6*t)*1.5
  slab(12,252,576,100,10,'#181732fa','#988dbb',2)
  for(let i=0;i<22;i++)for(let j=0;j<4;j++)box(27+i*26,263+j*26,2,2,'#897fab3d')
  const diamond=(x,y,z,q,border)=>path([x-z,y,x,y-z,x+z,y,x,y+z],q,border,2)
  for(let i=1;i<=7;i++){
   const p=bends[i-1],q=bends[i],seg=[p.x,p.y,q.x,q.y],on=hit&(1<<(i-1))
   line(seg,ink,15);line(seg,on?mint:i<=n?'#e67367':'#716994',10)
   line(seg,on?'#ddfff3':'#c5bbe0',2)
  }
  for(let i=0;i<=7;i++){
   const {x,y}=bends[i],on=!i||hit&(1<<(i-1))
   diamond(x,y,9,on?mint:i<=n?'#ff8a77':'#cbc2e9',ink)
   if(!on)diamond(x,y,4,ink,null)
  }
  line([156,286,156,306],'#ff9380',3)
  oval(156,306,11,11,'#ac3451',pale,2)
  for(const d of [-1,1])line([151,306-d*5,161,306+d*5],pale,3)
  if(!review){
   slab(108,318,96,25,5,'#75304a','#ff9182',1.5)
   text(tr(joint?'Our stop':'The stop','原定站'),156,331,15,88)
  }
  // The small vehicle traverses the same line as the finger.
  const {x,y}=mapPosition(u)
  slab(x-15,y-16,30,31,5,pigment,ink,3)
  box(x-10,y-14,20,2,shine);box(x-11,y-10,22,13,ink)
  box(x-9,y-8,18,8,'#c1f4ff');box(x-1,y-8,2,9,ink)
  for(const d of [-1,1]){box(x+d*8-2,y+6,5,4,pale);box(x+d*9-3,y+16,6,3,ink)}
  if(n<7){
   const {x,y,key}=bends[n+1],right=key==='ArrowRight',dx=right?1:0,dy=right?0:key==='ArrowDown'?1:-1
   oval(x,y,25+pulse,25+pulse,'#ffe67330')
   oval(x,y,20,20,gold,pale,2)
   line([x-dx*9,y-dy*9,x+dx*9,y+dy*9],ink,4)
   for(const d of [-1,1])line([x+dx*9,y+dy*9,x+dy*d*8,y+dx*d*8],ink,4)
  }
  if(review)return
  slab(182,10,248,34,5,'#191731f5','#8878ab',1.4)
  const extras=beyond(u)
  if(door){
   text(tr('Slide, tap or press Enter','滑开或轻点车门 · 回车'),306,27,16,224,gold)
   slab(237,98,126,45,8,'#261d42ee',pale,2)
   for(const d of [-1,1]){
    const x=300+d*(50+pulse)
    line([300+18*d,121,x,121],gold,4)
    line([x-d*10,112,x,121,x-d*10,130],gold,4)
    box(298+d*6,108,4,26,pale)
   }
   box(241,138,118*state.time,3,mint)
  }else if(f.extra){
   const dots=f.extra<=6?f.extra:0
   text('+'+extras+' / '+f.extra+' '+tr(f.extra===1?'stop':'stops','站'),306-8*dots,27,16,212-16*dots,gold)
   for(let i=0;i<dots;i++)oval(407-(dots-i-1)*16,27,5,5,i<extras?mint:ink,i<extras?mint:'#a69dcc',2)
  }else text(n===7&&u>=sight?station:tr('Trace the gold arrows','跟着金色箭头画线'),306,27,16,220,gold)
 }
 function luggage(g,a,x,y,z,rolling){
  const {box,slab,line,oval}=a,[glint,body,trim]=colors[f.suitcase]||colors.silver
  g.save();g.translate(x-z*(z<1?15:24),y);g.scale(z,z)
  oval(0,1,12,2,'#26153973')
  if(rolling)g.rotate(.25)
  line([-4,-18,-4,-28,6,-28,6,-18],ink,3)
  line([-4,-18,-4,-28,6,-28,6,-18],pale,1)
  box(-5,-30,12,3,ink)
  for(const j of [-7,7])oval(j,-1,2.5,2.5,ink)
  slab(-10,-22,20,20,3,body,ink,2)
  box(-8,-21,16,2,glint);box(-8,-6,16,3,trim)
  for(const j of [-6,-2,2,6]){box(j,-17,2,10,trim);box(j,-17,1,10,glint)}
  box(2,-19,6,5,pale);box(3,-18,4,1,ink)
  if(f.scarf){
   const [light,cloth,shade]=colors[f.scarf]||colors.red
   for(const [end,drop] of [[-15,15],[-8,19]]){
    const path=[-4,-27,-10,-25,end,-27+drop]
    line(path,ink,6);line(path,shade,4);line([end,-31+drop,end,-28+drop],light,4)
   }
   line([-6,-26,-3,-29,2,-28],ink,7);line([-6,-26,-3,-29,2,-28],cloth,5)
   box(-5,-30,4,2,light)
  }
  g.restore()
 }
 function frame(T,state,s,finish=0,card=false,review=false){
  const g=k.transitCtx||c,person=k.drawPilot||pilot
  const a=brushes(g),{box,oval,slab,text,line,light}=a
  const t=still?0:T,{u,target,x,inside}=state,ending=finish>0,out=still&&ending?1:ease(finish/1.8)
  const foot=mark(x),lightX=mark(target)
  g.save();g.beginPath();g.rect(0,0,600,360);g.clip()
  distance(g,a,u,t)
  const duo=(X,Y,z,pose,faces=false)=>{
   for(const d of joint?[-1,1]:[0]){
    const tx=X+d*z*17,ty=Y+(d<0?-5:0)
    oval(tx,ty+1,17*z,3.6*z,'#241a4288')
    if(f.suitcase&&d<=0)luggage(g,a,tx,ty,z,pose==='run')
    person(tx,ty,z,pose,faces&&d>0?-1:1,joint?d<0:who)
   }
  }
  const exterior=ride&&!ending&&state.opening<.6
  if(exterior){
   street(g,a,0,t)
   vehicle(g,a,370,t,0,t,null,dx=>{
    if(dx===-185||dx===-111&&joint){
     person(dx+32,166,.93,'idle',dx===-185?1:-1,joint?dx===-185:who)
    }
   })
  }else if(ride){
   const leave=f.alight?out:0,open=max(state.open||0,ease(leave*3))
   cabin(g,a,u,t,open,max(open,leave))
   if(f.scarf){
    const right=(f.bagOwner||f.runner)==='recipient'
    luggage(g,a,mix(right?598:107,right?398:268,leave),288-55*leave,mix(2.14,1.32,leave),leave>0&&leave<1)
   }
   const lift=mapped?1-out:0
   const z=mix(1.75,1.2,leave)-lift*.27,shift=still?0:sin(t*2)*2
   const actor=(x,y,z,alt,d,delta)=>{
    oval(x,y+1,17*z,3.6*z,'#241a4288')
    const pose=ending?leave>.18&&leave<.91?'run':f.laugh&&out>.6?'cheer':'idle':abs(delta)>25?'run':'idle'
    person(x,y,z,pose,d,alt)
   }
   const pair=joint?z*18:0,close=1-ease(abs(foot-lightX+2*pair)/54)
   const delta=lightX-foot,walk=abs(delta)>25
   if(joint)actor(mix(lightX,300,out)+shift-pair,283-54*leave-close*43*(1-out)-lift*43,z,true,1,0)
   actor(mix(foot,300,out)+pair,289-54*leave-lift*43,z,joint?false:who,!ending&&walk?(delta>0?1:-1):joint?-1:1,delta)
  }else{
   street(g,a,u,t)
   const boarding=run&&caught,away=missed?out*out*(bus||service?665:1330):0
   const door=lightX+away,open=boarding?ease(out*3):0
   vehicle(g,a,door,t,open,t,boarding&&out>.76?()=>duo(0,212,.82,'idle'):null)
   if(!ending&&!card){
    box(lightX-21,239,42,4,inside?mint:gold)
    light(lightX,241,3,inside?mint:gold)
   }
   const done=ending&&out>.75,go=run&&(!done||!missed&&out<.99)
   if(!boarding||out<=.76){
    const tx=run?mix(foot,door,boarding?ease(out/.73):0):300
    duo(tx,289-(boarding?ease(out/.8)*74:0),boarding?mix(1.63,.82,ease(out/.8)):1.62,done&&f.laugh?'cheer':go?'run':'idle',done&&f.laugh)
    if(go&&!still&&inside&&!ending)for(let j=0;j<3;j++){
     const u=(t*2+j/3)%1,X=tx-42-u*29,Y=282-6*j
     line([X,Y,X-10+u*8,Y],j===1?gold:'#e1ffec',2)
    }
   }
  }
  if(ride&&!ending&&!still&&state.opening>.31&&state.opening<.89){
   const wave=1-abs(.6-state.opening)/.29
   g.save();g.globalAlpha=ease(wave);box(0,0,600,360,'#211b36');g.restore()
  }
  if(f.rain&&!ride){
   for(let j=0;j<43;j++){
    const x=(j*337+600-(t*122)%600)%600,y=(j*73+t*244)%320
    line([x,y,x-4,y+12],'#d0edff75',1)
   }
  }
  if(!card&&!ending){
   if(mapped){if(state.opening>.8)routeMap(a,state,t,review)}
   else if(!ride||state.opening>.8)guide(g,a,state,t)
   if(!review)score(g,a,s,state)
  }
  const caption=ending&&out>.58?(f.alight?tr(joint?'Off together':'Getting off',joint?'一起下车':'下车'):station):''
  if(!review&&caption){
   slab(202,298,196,36,8,ink,gold,2);text(caption,300,317,17,174,pale)
  }
  g.restore()
 }


 function stillFrame(which,t=1.4,review=false){
  const play=which==='play',end=which==='finale',u=play?(mapped?sight+.008:.41):end?1:0
  if(mapped)return frame(t,{...base,x:.5,target:.5,u,opening:play||end?1:0,n:play?2:0,hit:3},null,end?2.4:0,!play,review)
  const target=track(u)
  frame(t,{...base,u,opening:play||end?1:0,target,x:play?target+.12:target,hold:false},null,end?2.4:0,!play,review)
 }
 function routeGame(s){
  const duration=max(3,(s.left||seconds)-lead-.4-(f.alight?3.6:0))
  const assist=min(3,s.assist||0),r=min(35,31+assist*2+(still?2:0))
  const state={...base,x:.5,target:.5,n:0,hit:0,door:false,open:0,time:1}
  let drag=null,arrival=0,done=false,settled=false,started=false
  const ready=()=>s.live&&state.opening>.8&&!done
  const near=(a,x,y,d)=>Math.hypot(x-a.x,y-a.y)<=d
  function bend(ok,late=false){
   const {x}=bends[++state.n]
   if(ok){
    state.hit|=1<<(state.n-1)
    state.good++;started=true;s.add(60,x,243)
   }else if(started)s.slip(x,243,late?tr('Too late','慢了一步'):tr('Wrong turn','转错了'))
  }
  function exit(ok){
   done=true;drag=null;state.door=false
   if(ok){
    state.open=1
    if(state.good){state.good++;s.add(90,300,115)}
   }
  }
  function tap(x,y){
   if(!ready())return
   cancel()
   if(state.door){
    if(abs(x-300)<=80&&abs(y-121)<=38)drag={x,y,door:true}
   }else if(state.n<7){
    if(near(bends[state.n+1],x,y,r)){bend(true);drag={x,y}}
    else if(near(bends[state.n],x,y,r)||near(mapPosition(state.u),x,y,r))drag={x,y}
   }
  }
  function move(x,y){
   if(!drag||!ready()||!Number.isFinite(x+y))return
   if(drag.door){
    if(abs(y-drag.y)>60)return cancel()
    if(abs(y-drag.y)>18||abs(x-drag.x)>16)drag.moved=true
    state.open=clamp(abs(x-drag.x)/67)
    if(state.open>=1)exit(true)
    return
   }
   // Sweep every segment between touch samples. Sparse pointer events still
   // register a bend; a single straight swipe cannot cut across the line.
   const dx=x-drag.x,dy=y-drag.y
   while(state.n<7){
    const p=bends[state.n+1],d=clamp(((p.x-drag.x)*dx+(p.y-drag.y)*dy)/(dx*dx+dy*dy||1))
    if(!near(p,drag.x+d*dx,drag.y+d*dy,16+assist))break
    bend(true)
   }
   drag={x,y}
  }
  function cancel(){
   if(drag?.door)state.open=0
   drag=null
  }
  function up(x,y){
   move(x,y)
   if(ready()&&drag?.door&&!drag.moved)exit(true)
   cancel()
  }
  function key(q){
   if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter',' '].includes(q))return false
   if(ready()){
    if(state.door&&(q==='Enter'||q===' '))exit(true)
    else if(state.n<7&&q.startsWith('Arrow')){
     started=true
     bend(q===bends[state.n+1].key)
    }
   }
   return true
  }
  function step(dt){
   if(!s.live||dt<=0||settled)return
   state.opening=clamp(s.age/lead)
   if(s.age<=lead)return
   // The train always completes the remembered trip. Getting ahead of it
   // speeds up the ride. Falling behind costs a bend but never changes a stop.
   if(state.u<1){
    const ahead=clamp((state.n/7-state.u)*3)
    const rate=max(1/duration,state.n===7?1/(2.8+min(6,f.extra)*.45):ahead/4.8)
    state.u=clamp(max((s.age-lead)/duration,state.u+dt*rate))
    while(state.n<floor(state.u*7))bend(false,true)
    if(state.u<1)return
    cancel()
    if(f.alight)state.door=true
    else done=true
   }
   arrival+=dt
   if(state.door){
    state.time=clamp(1-arrival/3.6)
    if(!state.time)exit(false)
   }
   if(done&&arrival>.28){
    settled=true
    // The time bonus can reward a successful trip, never win one by itself.
    if(s.stars?.())s.finishWave?.()
    else s.left=0
   }
  }
  return {
   finale:still?1.55:3.1,tap,move,up,cancel,key,step,
   bot(){
    if(!ready())return
    if(state.door&&arrival>.6)key('Enter')
    else if(state.n<7&&state.n/7-state.u<.05)key(bends[state.n+1].key)
   },
   paint:(t,dt,end=0)=>frame(t,state,s,end),
   inspect:which=>stillFrame(which,1.4,true),
   status:()=>({...state,map:true,velocity:0,started,total:7+Number(f.alight),judged:state.n+Number(done&&f.alight),
    past:state.u>=sight,passed:beyond(state.u),point:state.n<7?{...bends[state.n+1]}:null})
  }
 }
 const goals=mapped?(f.alight?[275,420,650]:[225,335,485]):[round(beats*15),round(beats*31),round(beats*58)]
 return {
  id:'transitRide',artScope:'stage',ownSet:true,noBurst:true,noRush:true,tip,goal,names:[''],goals,waves:[seconds],facts:f,
  cameo:(t,end=false)=>stillFrame(end?'finale':'intro',t),inspect:()=>stillFrame('play'),
  make(s){
   if(mapped)return routeGame(s)
   const duration=max(3,(s.left||seconds)-lead-.35)
   const steps=max(8,round(beats*min(1,(s.left||seconds)/seconds)))
   const assist=min(3,s.assist||0),count=assist>=2?6:8
   const current={...base,width:.108+assist*.009+(still?.014:0)}
   const speed=max(.45,1.45*count/duration)*(still?.94:1)
   let velocity=0,elapsed=0,near=0,n=0,started=false,auto=false
   function drive(on){if(!s.live)return;current.hold=on;started=true;auto=false}
   function release(){current.hold=false;auto=false}
   function step(dt){
    if(!s.live||dt<=0)return
    current.opening=clamp(s.age/lead)
    const u=clamp((s.age-lead)/duration)
    current.flash=max(0,current.flash-dt*3.4)
    if(u===0)return
    current.u=u;current.target=track(u,count)
    if(auto){
     const next=track(u+.14/duration,count)
     current.hold=current.x+velocity*.09<next
    }
    if(started){
     const desired=(current.hold?1:-1)*speed
     velocity=mix(velocity,desired,1-Math.exp(-dt*10))
     current.x=clamp(current.x+velocity*dt)
    }
    const dist=abs(current.x-current.target)
    current.inside=started&&dist<=current.width
    if(n>=steps)return
    elapsed+=dt
    if(current.inside)near+=dt
    if(u*steps>=n+1||u===1){
     const coverage=near/elapsed,X=mark(current.x)
     if(coverage>=.65){
      current.good++;current.flash=1
      s.add(coverage>=.87?50:29,X,293)
     }else if(started)s.slip(X,293,tr('Drifted','偏了'))
     n++;elapsed=near=0
    }
   }
   return {
    finale:still?1.55:3.1,
    tap(){drive(true)},up:release,cancel:release,
    key(q){if(q==='ArrowLeft')drive(false);else if(q==='ArrowRight')drive(true);else if(q===' '||q==='Enter')drive(!current.hold);else return false;return true},
    bot(){started=true;auto=true},
    step,paint:(t,dt,end=0)=>frame(t,current,s,end),
    inspect:which=>stillFrame(which,1.4,true),
    status:()=>({...current,velocity,total:steps,judged:n,started,past:f.missedStop&&current.u>=sight})
   }
  }
 }
}
