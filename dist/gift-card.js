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
  const serif='700 %px Story, Georgia, "Noto Serif CJK SC", "Songti SC", serif'
  const sans='400 %px DM, system-ui, "PingFang SC", sans-serif'
  const when=at=>new Date(at*1000).toLocaleString(undefined,{weekday:'long',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})
  async function front(gift,{look='dusk',line='',opensAt=null,url}){
    await Promise.all([fonts(),library()])
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),c=looks[look]||looks.dusk
    canvas.width=W;canvas.height=H
    ctx.fillStyle=c.paper;ctx.fillRect(0,0,W,H)
    const art=document.createElement('canvas');art.width=1380;art.height=828
    await studio.portrait(art,gift)
    ctx.save();ctx.translate(W/2,500);ctx.rotate(-.012)
    ctx.shadowColor='#3b142844';ctx.shadowBlur=34;ctx.shadowOffsetY=14
    ctx.fillStyle='#fffdf8';ctx.fillRect(-690,-422,1380,868);ctx.shadowColor='transparent'
    ctx.imageSmoothingQuality='high';ctx.drawImage(art,-660,-392,1320,792);ctx.restore()
    ctx.textAlign='center';ctx.textBaseline='alphabetic'
    ctx.fillStyle=c.ink
    const to='For '+gift.to.trim();fitted(ctx,to,serif,132,1300);ctx.fillText(to,W/2,1130)
    const message=line.trim()||'I made you a game about us.'
    ctx.fillStyle=c.accent;ctx.font=serif.replace('700','italic 700').replace('%',62)
    const rows=wrap(ctx,message,1240,2)
    rows.forEach((row,i)=>ctx.fillText(row,W/2,1226+i*76))
    const top=1226+rows.length*76-28
    const size=code(ctx,url,W/2,top,Math.min(560,H-top-250),'#2b1330')
    ctx.fillStyle=c.ink;ctx.font=sans.replace('400','700').replace('%',42)
    ctx.fillText('Scan with your phone camera to open it',W/2,top+size+66)
    ctx.font=sans.replace('%',38)
    if(opensAt)ctx.fillText('Opens '+when(opensAt),W/2,top+size+118)
    ctx.fillText('from '+gift.from.trim(),W/2,top+size+(opensAt?170:122))
    ctx.strokeStyle=c.line;ctx.lineWidth=4;ctx.setLineDash([2,14]);ctx.lineCap='round'
    ctx.strokeRect(38,38,W-76,H-76)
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
