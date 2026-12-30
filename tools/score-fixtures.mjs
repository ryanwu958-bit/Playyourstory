// Fictional, hand-authored programs for renderer, editor and network-free Worker tests.
// Never included in the site's build or offered as a default design.
const obj=(name,item,color,rows=null)=>({name,source:name,item,color,rows})
const beat=(source,action,control,subject,target,who,from,to,curve,effect,count=1,pace='steady')=>({source,action,control,subject,target,who,from,to,curve,effect,count,pace})
function story(memory,title,place,scene,backdrop,light,sky,tone,objects,beats,ending){
 const {item,color,name,source,rows}=objects[0]
 return [memory,{id:0,title,mode:'composed',scene,item,color,actor:'none',place,name,
  intro:beats[0].action,ending,count:beats[0].count,edition:2,
  challenge:{pace:beats[0].pace,rounds:Math.min(4,beats.length),twist:'trail',setup:beats[0].action,payoff:beats.at(-1).action},
  illustration:{light,sky,pose:'auto',details:[],icon:rows?{source,rows}:null},
  score:{tone,backdrop,objects,beats}}]
}
export const plate=['............','............','............','...111111...','.1177777711.','177888888771','1787EEEE7871','177888888771','.1177777711.','...111111...','............','............']
export const samples=[
 story('At the backyard barbecue I flipped the chicken twice. You slid the blue plate under it and the dog ran away with it.',
  'The second flip','Backyard barbecue','garden','garden','natural','clear','playful',
  [obj('chicken','chicken','brown'),obj('blue plate','memento','blue',plate),obj('dog','dog','brown')],[
   beat('I flipped the chicken twice','Flip the chicken twice','release',0,-1,'sender','left','center','arc','spin',2),
   beat('You slid the blue plate under it','Slide the plate underneath','intercept',1,0,'recipient','bottom','center','straight','meet'),
   beat('the dog ran away with it','Follow the dog','trace',2,1,'alone','center','right','zigzag','leave',1,'brisk')
  ],'the dog ran away with it.'),
 story('On the last train at night, I lost my green scarf. You found it under a backpack and wrapped it around me.',
  'Under the backpack','Last train','trainhall','transit','night','clear','gentle',
  [obj('green scarf','scarf','green'),obj('backpack','backpack','brown')],[
   beat('You found it under a backpack','Find the green scarf','uncover',0,1,'recipient','left','center','straight','reveal'),
   beat('wrapped it around me','Wrap the scarf around me','carry',0,-1,'recipient','right','left','loop','give',1,'relaxed')
  ],'You found it under a backpack and wrapped it around me.'),
 story('那天傍晚在海边，你帮我撑着红伞，陪我听雨，直到雨停了。',
  '雨停以前','傍晚的海边','beach','coast','dusk','rain','tender',[obj('红伞','umbrella','red')],[
   beat('你帮我撑着红伞','靠近红伞','carry',0,-1,'recipient','right','center','arc','meet',1,'relaxed'),
   beat('陪我听雨','在伞下听雨','stay',0,-1,'together','center','left','wave','settle',1,'relaxed')
  ],'陪我听雨，直到雨停了。'),
 story('In the kitchen you steadied the cup while I poured the lemonade. We tapped the cup twice like a drum.',
  'A tiny drum','Kitchen','kitchen','kitchen','natural','clear','playful',
  [obj('cup','cup','blue'),obj('lemonade','lemonade','yellow')],[
   beat('you steadied the cup','Keep the cup still','steady',0,-1,'recipient','left','center','wave','settle'),
   beat('I poured the lemonade','Pour the lemonade','carry',1,0,'sender','top','center','arc','meet'),
   beat('We tapped the cup twice','Tap the cup twice','echo',0,-1,'together','center','right','straight','lift',2)
  ],'We tapped the cup twice like a drum.')
]
