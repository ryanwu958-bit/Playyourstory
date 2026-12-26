// Keep a remembered outfit local to one stop. The only inputs used are an
// explicit wearer, a wearing verb, and a supported garment. Never infer skin,
// face, hair, body shape or gender. Rows use the dressing room's palette.
export function memoryOutfits(memory){
 const t=String(memory||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[ \t]+/g,' ')
 const looks=[{},{}],conflict=[new Set(),new Set()]
 const colors=[['red','cherry','crimson','红','紅'],['teal','turquoise','mint','青','薄荷'],['purple','lavender','lilac','紫'],['yellow','gold','golden','黄','黃','金'],['blue','navy','indigo','蓝','藍'],['black','charcoal','grey','gray','黑','灰'],['white','cream','ivory','白','米白'],['green','forest','绿','綠'],['pink','rose','粉红','粉紅','粉']]
 const tint=word=>colors.findIndex(row=>row.includes(word))
 const record=(who,key,val)=>{
  if(val==null||val<0||conflict[who].has(key))return
  const row=looks[who]
  if(Object.hasOwn(row,key)&&row[key]!==val){delete row[key];conflict[who].add(key);return}
  row[key]=val
 }
 function put(person,dye,item){
  const color=tint(dye)
  for(const who of /^(?:we|我们|我們|咱们|咱們)$/.test(person)?[0,1]:[/^(?:i|我)$/.test(person)?1:0]){
   if(/scarf|围巾|圍巾/.test(item))record(who,'scarf',[2,1,4,3,5,null,null,1][color])
   else if(/beanie|knit|毛线帽|毛線帽/.test(item))record(who,'hat',1)
   else if(/cap|棒球帽|鸭舌帽|鴨舌帽/.test(item))record(who,'hat',5)
   else if(/headphones|耳机|耳機/.test(item))record(who,'hat',4)
   else if(/sunglasses|墨镜|墨鏡|太阳镜|太陽鏡/.test(item))record(who,'specs',4)
   else if(/glasses|眼镜|眼鏡/.test(item))record(who,'specs',/square|方/.test(item)?2:1)
   else{
    record(who,'suit',color)
    if(/jersey|t[- ]?shirt|tee|球衣|短袖|t恤/.test(item))record(who,'shirt',1)
    else if(/coat|jumper|sweater|hoodie|jacket|外套|大衣|毛衣|卫衣|衛衣/.test(item))record(who,'shirt',0)
   }
  }
 }
 const names=colors.flat().filter(n=>/^[a-z]/.test(n)).join('|')
 const en=new RegExp("\\b(i|you|we) (?:both |each |still )?(?:wore|put on|were wearing|was wearing|had on|were dressed in|was dressed in|showed up in|arrived in|played in|ran in|was in|were in) (?:my |your |our |the |an? |matching |our matching )?(?:old |favorite |favourite |bright |dark |light |little |matching |oversized )?(?:("+names+") )?((?:rain)?coats?|jumpers?|sweaters?|hoodies?|jackets?|t[- ]?shirts?|jerseys?|tees?|shirts?|scar(?:f|ves)|beanies?|knit(?:ted)? hats?|(?:baseball )?caps?|headphones|sunglasses|(?:round |square )glasses)\\b","gu")
 const cn=/([你我咱][们們]?)(?:俩|倆|都|还|還|那天)?(?:穿|戴)(?:着|著|了|上|上了)?(?:我的|你的|那件|一件|那条|一条|一顶|一副|同款的?)?(粉红|粉紅|米白|薄荷|[红紅黃黄蓝藍青黑白紫粉金灰绿綠])?色?的?(外套|大衣|毛衣|卫衣|衛衣|短袖|球衣|t恤|围巾|圍巾|墨镜|墨鏡|太阳镜|太陽鏡|毛线帽|毛線帽|棒球帽|鸭舌帽|鴨舌帽|耳机|耳機|[圆圓方]框眼[镜鏡])/gu
 for(const rx of [en,cn])for(const match of t.matchAll(rx)){
  const before=t.slice(0,match.index).split(/[.!?,;\n，。！？；]|\b(?:but|then)\b|后来|後來|但是/).at(-1)
  if(/\b(?:if|wish|wished|without|pretend|pretended|dreamed|imagined|pictured|maybe|thought|hoped|whether|didn't think|neither|never|not|only if|remember when you said)\b|如果|假如|假装|假裝|以为|以為|梦到|夢到|想象|不是|并非|沒有|没有|希望|可能|要是|因为不|因為不/u.test(before))continue
  if(/^(?:\s+(?:on (?:my|your|our) (?:bag|backpack|dog|cat)|for (?:my|your|our) (?:dog|cat))|给|給|的狗|的猫|的貓)/u.test(t.slice(match.index+match[0].length)))continue
  put(match[1],match[2],match[3].replace(/scarves/,'scarf'))
 }
 return looks.some(row=>Object.keys(row).length)?looks:null
}

// Canvas draws are synchronous. Each wrapper restores its caller's palette
// even when two previews are painted in the same frame or a draw fails.
export function dressMemory(card,m){
 if(!card||m?.plan?.edition!==2)return card
 const clothes=memoryOutfits(m.body)
 if(!clothes)return card
 const styled={...card,rememberedOutfit:true}
 if(m.plan.outfit==='usual')return styled
 const wrap=fn=>function(...args){
  const previous=sceneClothing
  try{sceneClothing=clothes;return fn.apply(this,args)}
  finally{sceneClothing=previous}
 }
 for(const name of ['cameo','framedScene','worldInk'])if(typeof card[name]==='function')styled[name]=wrap(card[name])
 if(typeof card.preview==='function')styled.preview=function(...args){
  const preview=wrap(card.preview).apply(this,args)
  return typeof preview==='function'?wrap(preview):preview
 }
 if(typeof card.build==='function')styled.build=function(...args){
  const run=wrap(card.build).apply(this,args)
  for(const name of ['draw','solvedView','reviewFrame'])if(typeof run?.[name]==='function')run[name]=wrap(run[name])
  return run
 }
 return styled
}
