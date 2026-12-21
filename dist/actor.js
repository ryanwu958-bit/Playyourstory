// One travelling aviator from the front door to the last beacon.
const atlas=typeof Image==='undefined'?null:new Image()
if(atlas)atlas.src="scenes.webp"
const venues={
 arc:0,rally:0,aim:0,pick:0,melody:1,rhythm:1,tune:1,starscape:1,align:1,code:1,order:1,trace:1,count:1,path:1,lights:1,match:1,
 recipe:2,slideTin:2,pour:2,measure:2,pairs:2,words:2,sort:2,balance:2,slide:2,target:2,catch:2
}
function paintSet(a,k,x=0,y=0,w=360,h=270){
 if(!atlas?.naturalWidth)return
 let n=venues[k]??3,W=atlas.naturalWidth/2,H=atlas.naturalHeight/2
 let sh=Math.min(H-6,(W-6)*h/w),sw=sh*w/h
 a.drawImage(atlas,n%2*W+(W-sw)/2,Math.floor(n/2)*H+(H-sh)*.65,sw,sh,x,y,w,h)
}
const helmet=[
'.....kkkkkk.....',
'...kkrrrrrrkk...',
'..kprrppprrrdk..',
'.kprrrrrrrrrddk.',
'.kddkkkkkkkkkkk.',
'kkkkyyyykkyyyyk.',
'kddkywcckykwccyk',
'koukyccbkkyccbyk',
'kookkyyykkyyykk.',
'.kbbbsbsssssssk.',
'.kbbsssksssskss k'.replace(' ',''),
'.kbsusskssssksk.',
'..kbuuppssssppk.',
'...kbuusssrssk..',
'....kkkkkkkkk...']
const leather={k:'#28162c',d:'#932147',r:'#e93650',p:'#ff8a83',o:'#cf753c',b:'#583044',y:'#ffcb62',w:'#fffbd6',c:'#6acbdd',s:'#ffdcad',u:'#ee975f'}
const uniforms=[
 {r:'#e93650',p:'#ff8a83',d:'#a91e44',coat:'#27718a',sleeve:'#62b6c3'},
 {r:'#9060de',p:'#e1c1ff',d:'#582d8e',coat:'#ba427e',sleeve:'#ff88c7'},
 {r:'#1584bd',p:'#80eeff',d:'#1f4376',coat:'#3062a0',sleeve:'#78bfff'},
 {r:'#f39c24',p:'#ffdd83',d:'#b94521',coat:'#24774f',sleeve:'#73da84'}]
const skin=[{s:'#ffdcad',u:'#ee975f'},{s:'#f9b783',u:'#de8057'},{s:'#db9365',u:'#b56748'},{s:'#ae6b47',u:'#8e493e'},{s:'#824c37',u:'#673d35'}]
function aviator(a,x,y,size,t,walk=false,face=1,action=0,look=typeof gift!=='undefined'?gift:{}){
 const paint={...leather,...(uniforms[look.suit]||uniforms[0]),...skin[look.tone]}
 a.save();a.translate(Math.round(x),Math.round(y));a.scale(size*face,size)
 const q=(x,y,w,h,col)=>{a.fillStyle=paint[col]||col;a.fillRect(x,y,w,h)}
 let gait=walk?Math.round(Math.sin(t*17)*2):0,bob=walk?Math.abs(gait)*.6:Math.round(Math.sin(t*3)*.55)
 q(-7,-1,14,2,'#22122c60')
 for(let s of [-1,1]){
  let leg=s*(3+gait),lift=walk&&gait*s<0?2:0
  q(leg-2,-6-lift,5,6,'k');q(leg-1,-5-lift,3,3,'#455078');q(leg-1,-2-lift,4,1,'w')
 }
 a.translate(0,-bob)
 for(let i=0;i<10;i++){
  let v=Math.round(Math.sin(i*.57+t*6)*1.45)
  q(-5-i,-10+v,1,5,'k');q(-5-i,-9+v,1,3,i===7?'w':'r')
 }
 q(-5,-11,11,8,'k');q(-4,-10,9,6,'coat');q(1,-10,2,6,'#7acac6');q(-6,-10,6,4,'k');q(-5,-9,4,2,'o')
 for(let s of [-1,1]){
  let reach=s===1?Math.round(action*3):-gait
  q(s*5-2,-9-reach,5,6,'k');q(s*5-1,-8-reach,3,2,'sleeve');q(s*5-1,-6-reach,3,2,'s')
 }
 q(-6,-12,13,4,'k');q(-5,-11,11,2,'r');q(-4,-11,7,1,'p')
 helmet.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]!=='.')q(i-8,j-25,1,1,row[i]==='p'&&j===12?'#ec7966':j===11&&row[i]==='k'&&i>5&&i<14&&t%4<.15?'s':row[i])})
 a.restore()
}
