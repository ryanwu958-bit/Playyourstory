// A printable card for the gift link. Drawn on this device, never uploaded.
const GiftCard=(()=>{
  const W=1500,H=2100   // 5 x 7 inches at 300 dpi
  const looks={
    dusk:{name:'Dusk',paper:'#fff6e4',ink:'#46203a',accent:'#b3263f',line:'#e6b985'},
    rose:{name:'Rose',paper:'#ffe3e0',ink:'#5a1f3a',accent:'#b3263f',line:'#eda6a4'},
    forest:{name:'Forest',paper:'#eaf3e3',ink:'#173f38',accent:'#17624f',line:'#a9c9a4'}
  }
  const fonts=()=>Promise.all(['700 90px Story','italic 700 90px Story','400 40px DM','700 40px DM'].map(f=>document.fonts?.load(f).catch(()=>{})))
  function library(){
    if(typeof qrcode==='function')return Promise.resolve()
    return new Promise((resolve,reject)=>{
      const tag=document.createElement('script')
      tag.src='qrcode.js';tag.onload=resolve;tag.onerror=()=>reject(Error('QR unavailable'))
      document.head.append(tag)
    })
  }
  // Level Q survives a fold or a smudge. Modules land on whole pixels.
  function code(ctx,url,x,y,size,ink){
    const qr=qrcode(0,'Q');qr.addData(url);qr.make()
    const n=qr.getModuleCount(),cell=Math.floor(size/(n+8)),full=cell*(n+8),X=x-full/2,Y=y
    ctx.fillStyle='#ffffff';ctx.fillRect(X,Y,full,full)
    ctx.fillStyle=ink
    for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))ctx.fillRect(X+(c+4)*cell,Y+(r+4)*cell,cell,cell)
    return full
  }
  function wrap(ctx,text,width,most=3){
    const chars=/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(text)
    const words=chars?Array.from(text):text.split(/\s+/),glue=chars?'':' ',lines=['']
    for(const word of words){
      const next=lines.at(-1)?lines.at(-1)+glue+word:word
      if(ctx.measureText(next).width<=width||!lines.at(-1))lines[lines.length-1]=next
      else lines.push(word)
    }
    return lines.slice(0,most)
  }
  function fitted(ctx,text,style,size,width,least=44){
    do ctx.font=style.replace('%',size)
    while(ctx.measureText(text).width>width&&(size-=4)>least)
    return size
  }
  // --- trimmings, all on whole pixels so they print as crisply as the code -----
  const blend=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')
  function stamp(ctx,rows,keys,x,y,u){
    rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const k=keys[row[i]];if(k){ctx.fillStyle=k;ctx.fillRect(Math.round(x+i*u),Math.round(y+j*u),u,u)}}})
  }
  const bowArt=['..KKK.........KKK..','.KRRRKK.....KKRRRK.','KRHRRRRK...KRRRRDRK','KRHRRRRRK.KRRRRRDRK','KRRRRRRRRKRRRRRRDRK','KRRRRRRRKDKRRRRRDRK','KRRRRRRRKDKRRRRRDRK','KRRRRRRRRKRRRRRRDRK','KRDRRRRRK.KRRRRRDRK','KRDDRRRK...KRRRDDRK','.KDDDKK.....KKDDDK.','..KKK.KRK.KRK.KKK..','.....KRRK.KRRK.....','....KRRK...KRRK....','...KRDK.....KDRK...','...KKK.......KKK...']
  const heartArt=['.RR.RR.','RHRRRRD','RRRRRRD','.RRRRD.','..RRD..','...D...']
  const sparkArt=['..S..','..S..','SSWSS','..S..','..S..']
  // A ribbon tied on the corner of the photo, like the one on every card in the game.
  function bow(ctx,c,x,y,u,turn=0){
    ctx.save();ctx.translate(x,y);ctx.rotate(turn)
    stamp(ctx,bowArt,{K:blend(c.accent,'#2b1330',.72),R:c.accent,H:blend(c.accent,'#ffffff',.5),D:blend(c.accent,'#2b1330',.3)},-9.5*u,-6*u,u)
    ctx.restore()
  }
  // The slanted stripes of an airmail envelope, in the card's own colours.
  function airmail(ctx,c,W,H,inset=34,deep=26){
    const band=(x,y,w,h,flat)=>{
      ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip()
      ctx.fillStyle=c.paper;ctx.fillRect(x,y,w,h)
      const step=46,long=flat?w:h
      for(let n=-2;n*step<long+deep;n++){
        ctx.fillStyle=n%2?c.line:c.accent
        const a=n*step
        ctx.beginPath()
        if(flat){ctx.moveTo(x+a,y+h);ctx.lineTo(x+a+deep,y);ctx.lineTo(x+a+deep+step*.56,y);ctx.lineTo(x+a+step*.56,y+h)}
        else{ctx.moveTo(x,y+a+deep);ctx.lineTo(x+w,y+a);ctx.lineTo(x+w,y+a+step*.56);ctx.lineTo(x,y+a+deep+step*.56)}
        ctx.closePath();ctx.fill()
      }
      ctx.restore()
    }
    band(inset,inset,W-inset*2,deep,true);band(inset,H-inset-deep,W-inset*2,deep,true)
    band(inset,inset,deep,H-inset*2,false);band(W-inset-deep,inset,deep,H-inset*2,false)
    ctx.strokeStyle=blend(c.line,c.ink,.25);ctx.lineWidth=3;ctx.setLineDash([])
    ctx.strokeRect(inset+deep+10,inset+deep+10,W-(inset+deep+10)*2,H-(inset+deep+10)*2)
  }
  // A few small lights in the margins beside the code. Kept clear of the names.
  function glints(ctx,c,W,from,to){
    const spots=[[.09,.06,7,0],[.16,.34,5,1],[.11,.62,6,0],[.2,.9,5,0],[.9,.1,6,0],[.84,.4,7,1],[.91,.7,5,0],[.82,.95,6,0],[.24,.16,4,0],[.77,.22,4,0]]
    for(const [u,v,size,love] of spots){
      const x=W*u,y=from+(to-from)*v
      if(love)stamp(ctx,heartArt,{R:c.accent,H:blend(c.accent,'#ffffff',.5),D:blend(c.accent,'#2b1330',.3)},x-3.5*size,y-3*size,size)
      else stamp(ctx,sparkArt,{S:c.line,W:blend(c.line,'#ffffff',.6)},x-2.5*size,y-2.5*size,size)
    }
  }
  const serif='700 %px Story, Georgia, "Noto Serif CJK SC", "Songti SC", serif'
  const sans='400 %px DM, system-ui, "PingFang SC", sans-serif'
  const when=at=>new Date(at*1000).toLocaleString(undefined,{weekday:'long',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})
  async function front(gift,{look='dusk',line='',opensAt=null,url}){
    await Promise.all([fonts(),library()])
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),c=looks[look]||looks.dusk
    canvas.width=W;canvas.height=H
    ctx.fillStyle=c.paper;ctx.fillRect(0,0,W,H)
    airmail(ctx,c,W,H)
    const art=document.createElement('canvas');art.width=1380;art.height=828
    await studio.portrait(art,gift)
    ctx.save();ctx.translate(W/2,500);ctx.rotate(-.012)
    ctx.shadowColor='#3b142844';ctx.shadowBlur=34;ctx.shadowOffsetY=14
    ctx.fillStyle='#fffdf8';ctx.fillRect(-660,-410,1320,836);ctx.shadowColor='transparent'
    ctx.imageSmoothingQuality='high';ctx.drawImage(art,-630,-380,1260,756);ctx.restore()
    bow(ctx,c,W/2+590,126,10,.16)
    ctx.textAlign='center';ctx.textBaseline='alphabetic'
    ctx.fillStyle=c.ink
    const to='For '+gift.to.trim();fitted(ctx,to,serif,132,1300);ctx.fillText(to,W/2,1130)
    const message=line.trim()||'I made you a game about us.'
    ctx.fillStyle=c.accent;ctx.font=serif.replace('700','italic 700').replace('%',62)
    const rows=wrap(ctx,message,1240,2)
    rows.forEach((row,i)=>ctx.fillText(row,W/2,1226+i*76))
    const top=1226+rows.length*76-28
    const size=code(ctx,url,W/2,top,Math.min(560,H-top-270),'#2b1330')
    glints(ctx,c,W,top+10,top+size-10)
    ctx.fillStyle=c.ink;ctx.font=sans.replace('400','700').replace('%',42)
    ctx.fillText('Scan with your phone camera to open it',W/2,top+size+66)
    ctx.font=sans.replace('%',38)
    if(opensAt)ctx.fillText('Opens '+when(opensAt),W/2,top+size+118)
    ctx.fillText('from '+gift.from.trim(),W/2,top+size+(opensAt?170:122))
    return canvas
  }
  // One sheet, printed on one side and folded twice. Cover at lower right,
  // the code upside down at upper left so it reads correctly once folded.
  async function folded(gift,options){
    await Promise.all([fonts(),library()])
    const c=looks[options.look]||looks.dusk,P=2550,Q=3300,w=P/2,h=Q/2
    const page=document.createElement('canvas'),ctx=page.getContext('2d')
    page.width=P;page.height=Q;ctx.fillStyle='#fff';ctx.fillRect(0,0,P,Q)
    const art=document.createElement('canvas');art.width=1100;art.height=660
    await studio.portrait(art,gift)
    ctx.textAlign='center'
    ctx.save();ctx.translate(w,h)   // cover
    ctx.fillStyle=c.paper;ctx.fillRect(0,0,w,h);ctx.drawImage(art,88,250,1100,660)
    bow(ctx,c,88+1100-30,250+10,10,.16)
    ctx.fillStyle=c.ink;const to='For '+gift.to.trim();fitted(ctx,to,serif,120,1080);ctx.fillText(to,w/2,1090)
    ctx.fillStyle=c.accent;ctx.font=sans.replace('%',42);ctx.fillText('Open me',w/2,1180)
    ctx.restore()
    ctx.save();ctx.translate(0,h);ctx.fillStyle=c.paper;ctx.fillRect(0,0,w,h)   // back
    ctx.fillStyle=c.ink;ctx.font=sans.replace('%',32);ctx.fillText('Made at playyourstory.org',w/2,h-120);ctx.restore()
    ctx.save();ctx.translate(w,h);ctx.rotate(Math.PI)   // inside right, printed at upper left
    ctx.fillStyle=c.ink;ctx.font=serif.replace('700','italic 700').replace('%',66)
    const rows=wrap(ctx,options.line.trim()||'I made you a game about us.',1050,4)
    ctx.fillStyle=c.accent;rows.forEach((row,i)=>ctx.fillText(row,w/2,270+i*84))
    const top=270+rows.length*84,size=code(ctx,options.url,w/2,top,680,'#2b1330')
    ctx.fillStyle=c.ink;ctx.font=sans.replace('400','700').replace('%',38);ctx.fillText('Scan with your phone camera',w/2,top+size+66)
    ctx.font=sans.replace('%',34)
    if(options.opensAt)ctx.fillText('Opens '+when(options.opensAt),w/2,top+size+118)
    ctx.fillText('from '+gift.from.trim(),w/2,top+size+(options.opensAt?172:122));ctx.restore()
    ctx.strokeStyle='#c9b9ac';ctx.lineWidth=2;ctx.setLineDash([10,16])
    for(const [a,b,x,y] of [[0,h,70,h],[P-70,h,P,h],[w,0,w,70],[w,Q-70,w,Q]]){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.stroke()}
    return page
  }
  const blob=canvas=>new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Card unavailable')),'image/png'))
  async function save(canvas,name){
    const a=document.createElement('a'),url=URL.createObjectURL(await blob(canvas))
    a.href=url;a.download=name;document.body.append(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
  }
  async function print(canvas,full){
    const url=URL.createObjectURL(await blob(canvas)),frame=document.createElement('iframe')
    frame.title='Gift card';frame.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0'
    document.body.append(frame)
    const doc=frame.contentDocument
    doc.open();doc.write('<!doctype html><title>Gift card</title><style>@page{margin:0}html,body{margin:0;height:100%}body{display:grid;place-items:center}img{'+(full?'width:100vw;height:100vh;object-fit:contain':'width:5in;height:7in')+'}</style><img alt="Gift card">');doc.close()
    const image=doc.querySelector('img');image.src=url
    await image.decode()
    frame.contentWindow.focus();frame.contentWindow.print()
    setTimeout(()=>{frame.remove();URL.revokeObjectURL(url)},60000)
  }
  return {front,folded,save,print,looks,when}
})()
