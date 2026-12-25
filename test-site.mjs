// Checks the pages a stranger or a message app meets first: occasion pages,
// share previews, the sitemap, the not-found page, caching and source counts.
// Run after node build-stories.mjs. Needs no keys and no network.
import assert from 'node:assert/strict'
import {readFileSync,existsSync,statSync} from 'node:fs'
import {pages,ORIGIN} from './site-pages.mjs'
const out='.wrangler/story/'
const read=name=>readFileSync(out+'dist/'+name,'utf8')
const cents=Number(readFileSync('worker.js','utf8').match(/^const AMOUNT = (\d+)$/m)[1])
const price='$'+(cents/100).toFixed(2)
const meta=(html,key)=>html.match(new RegExp('<meta (?:name|property)="'+key+'" content="([^"]*)"'))?.[1]

// Occasion pages
const titles=new Set(),descriptions=new Set()
assert.ok(pages.length>=8)
for(const page of pages){
 const html=read(page.slug+'.html')
 const title=html.match(/<title>([^<]+)<\/title>/)[1],description=meta(html,'description')
 assert.ok(!titles.has(title)&&!descriptions.has(description),'Duplicate title or description on '+page.slug)
 titles.add(title);descriptions.add(description)
 assert.ok(title.length<=75,'Long title on '+page.slug+': '+title.length)
 assert.ok(description.length>=70&&description.length<=165,'Description length on '+page.slug+': '+description.length)
 assert.ok(html.includes('<link rel="canonical" href="'+ORIGIN+'/'+page.slug+'">'))
 assert.equal(html.match(/<h1[ >]/g).length,1)
 assert.ok(html.includes('href="/?from='+page.slug+'#create"'),'Missing editor link on '+page.slug)
 assert.ok(html.includes('#sample/'+page.sample+'"'))
 assert.ok(html.includes(price+' USD')&&!html.includes('$PRICE'),'Price on '+page.slug)
 assert.equal(meta(html,'og:image'),ORIGIN+'/share.jpg')
 assert.equal(meta(html,'twitter:card'),'summary_large_image')
 assert.ok(!/noindex/.test(html))
 // Nothing but styles and data runs on these pages.
 const scripts=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
 assert.ok(scripts.length>=3&&scripts.every(s=>s[1]===' type="application/ld+json"'))
 const data=scripts.map(s=>JSON.parse(s[2]))
 const product=data.find(d=>d['@type']==='Product'),faq=data.find(d=>d['@type']==='FAQPage')
 assert.equal(product.offers.price,(cents/100).toFixed(2))
 assert.equal(product.offers.priceCurrency,'USD')
 assert.ok(!product.aggregateRating&&!product.review,'Never publish ratings that customers did not give')
 assert.ok(faq.mainEntity.length>=4)
 for(const item of faq.mainEntity)assert.ok(html.includes(item.name.replace(/&/g,'&amp;')),'FAQ data must match the visible page')
 // Every picture the page names is shipped.
 for(const [,file] of html.matchAll(/(?:src|href)="\/(pages\/[^"?]+\.webp)"/g))assert.ok(existsSync(out+'dist/'+file),'Missing '+file)
 for(const other of pages)if(other!==page)assert.ok(html.includes('href="/'+other.slug+'"'),page.slug+' does not link to '+other.slug)
}

// Sitemap, robots and the not-found page
const map=read('sitemap.xml')
for(const address of [ORIGIN+'/',...pages.map(p=>ORIGIN+'/'+p.slug)])assert.ok(map.includes('<loc>'+address+'</loc>'))
assert.equal(map.match(/<loc>/g).length,pages.length+1)
const robots=read('robots.txt')
assert.ok(robots.includes('Sitemap: '+ORIGIN+'/sitemap.xml')&&robots.includes('Disallow: /api/'))
// Message apps must be able to fetch the gift page for its preview.
assert.ok(!/Disallow: \/flight/.test(robots))
const lost=read('404.html')
assert.ok(lost.includes('noindex')&&lost.includes('#open=')&&lost.includes('href="/"'))
assert.match(readFileSync('wrangler.jsonc','utf8'),/"not_found_handling": "404-page"/)

// The key that lets the site tell Bing and other IndexNow engines about new pages.
import {readdirSync} from 'node:fs'
const keys=readdirSync(out+'dist').filter(name=>/^[a-f0-9]{32}\.txt$/.test(name))
assert.equal(keys.length,1)
assert.equal(read(keys[0]),keys[0].slice(0,-4))

// Storefront and gift page previews
const home=read('index.html'),gift=read('flight.html')
assert.equal(meta(home,'og:image'),ORIGIN+'/share.jpg')
assert.equal(meta(home,'twitter:card'),'summary_large_image')
assert.ok(home.includes('rel="icon"')&&home.includes('apple-touch-icon'))
for(const page of pages)assert.ok(home.includes('<a href="/'+page.slug+'">'),'Home does not link to '+page.slug)
const homeData=JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
assert.equal(homeData.offers.price,(cents/100).toFixed(2))
assert.equal(meta(gift,'og:title'),'Someone made you a game')
assert.equal(meta(gift,'og:image'),ORIGIN+'/share-gift.jpg')
assert.equal(meta(gift,'robots'),'noindex,nofollow')
assert.ok(gift.includes('rel="icon"'))
for(const [name,least] of [['share.jpg',40000],['share-gift.jpg',40000],['favicon.ico',500],['icon-192.png',500],['icon-512.png',500],['apple-touch-icon.png',500]]){
 assert.ok(statSync(out+'dist/'+name).size>=least,name)
}
for(const name of ['share.jpg','share-gift.jpg']){
 // Baseline or progressive JPEG, 1200 by 630: the size message apps expect.
 const bytes=readFileSync(out+'dist/'+name)
 assert.equal(bytes.readUInt16BE(0),0xffd8)
 let at=2,size=null
 while(at<bytes.length&&!size){
  const marker=bytes.readUInt16BE(at),length=bytes.readUInt16BE(at+2)
  if(marker>=0xffc0&&marker<=0xffc2)size=[bytes.readUInt16BE(at+7),bytes.readUInt16BE(at+5)]
  at+=2+length
 }
 assert.deepEqual(size,[1200,630],name)
}

// The recipient's letter page invites them to make one. The sender's does not repeat it.
const player=read('pixel-flight.js')
assert.ok(player.includes("const invite=site?'':'<p class=\"make-one\""))
assert.ok(player.includes('href="https://playyourstory.org/?from=gift"'))
assert.ok(player.includes('closeup(letter+souvenir+album+invite,farewell)'))

// Caching
const {default:worker}=await import('./'+out+'worker.js')
const builds=JSON.parse(readFileSync(out+'worker.js','utf8').match(/^const BUILDS = (\[.*\])$/m)[1])
assert.equal(builds.length,2)
assert.ok(home.includes('pixel-flight.js?v='+builds[0])&&read(pages[0].slug+'.html').includes('pages.css?v='+builds[1]))
const basic='public, max-age=0, must-revalidate'
const env={ASSETS:{fetch:async request=>new Response(request.method==='HEAD'?null:'x',{status:new URL(request.url).pathname==='/nope'?404:200,headers:{'Cache-Control':basic,ETag:'"a"'}})}}
const cache=async(path,method='GET')=>{
 const response=await worker.fetch(new Request(ORIGIN+path,{method}),env)
 return [response.status,response.headers.get('Cache-Control'),response.headers.get('ETag')]
}
const forever='public, max-age=31536000, immutable',daily='public, max-age=86400, stale-while-revalidate=604800'
assert.deepEqual(await cache('/pixel-flight.js?v='+builds[0]),[200,forever,'"a"'])
assert.deepEqual(await cache('/pages.css?v='+builds[1]),[200,forever,'"a"'])
// Another build's address, a bare address and a page are never pinned.
for(const path of ['/pixel-flight.js?v=000000000000','/pixel-flight.js','/','/christmas-gift','/flight','/keepsakes.json','/index.html?v='+builds[0],'/sitemap.xml'])
 assert.deepEqual(await cache(path),[200,basic,'"a"'],path)
for(const path of ['/pixel/village.webp','/pages/bay.webp','/winter.webp','/fonts/DMSans_700Bold.ttf','/share.jpg','/share-gift.jpg','/favicon.ico','/icon-192.png','/apple-touch-icon.png'])
 assert.deepEqual(await cache(path),[200,daily,'"a"'],path)
assert.deepEqual(await cache('/pixel-flight.js?v='+builds[0],'HEAD'),[200,basic,'"a"'])
assert.deepEqual(await cache('/nope'),[404,basic,'"a"'])
// The older players keep working but stay out of search results.
for(const path of ['/game','/game.html','/Gift-Studio','/Gift-Studio.html'])
 assert.equal((await worker.fetch(new Request(ORIGIN+path),env)).headers.get('X-Robots-Tag'),'noindex',path)
for(const path of ['/','/christmas-gift','/flight','/games','/pixel-flight.js'])
 assert.equal((await worker.fetch(new Request(ORIGIN+path),env)).headers.get('X-Robots-Tag'),null,path)
// The unbuilt Worker promises nothing.
const {default:plain}=await import('./worker.js')
assert.equal((await plain.fetch(new Request(ORIGIN+'/pixel-flight.js?v='+builds[0]),env)).headers.get('Cache-Control'),basic)

// Source counts: the server takes only names from the list
const {feedback}=await import('./'+out+'feedback.js')
const seen=[]
const DB={prepare:sql=>({bind:(...values)=>({run:async()=>{seen.push(values);return {meta:{changes:1}}},first:async()=>null})}),batch:async()=>[]}
const post=stage=>feedback(new Request(ORIGIN+'/api/feedback',{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/json'},body:JSON.stringify({stage})}),
 {DB,STRIPE_MODE:'live'},ORIGIN,request=>request.text())
for(const stage of ['src_gift','src_page','src_search','src_tiktok','src_direct','buy_gift','buy_instagram','visit','checkout_click','fall_visitor','fall_timeout','fall_network'])assert.equal((await post(stage)).status,200,stage)
for(const stage of ['src_','src_https://example.com','buy_everything','src_Gift','source','fall_','fall_whatever'])assert.equal((await post(stage)).status,400,stage)
assert.deepEqual(seen.map(row=>row[1]).slice(0,3),['src_gift','src_page','src_search'])

// A failed design reports which kind of failure it was, and nothing else.
const editor=readFileSync('scene-editor.mjs','utf8')
for(const name of editor.match(/'fall_[a-z]+'/g))assert.equal((await post(name.slice(1,-1))).status,200,name)
assert.ok(new Set(editor.match(/'fall_[a-z]+'/g)).size>=7)
assert.match(readFileSync('wrangler.jsonc','utf8'),/"observability": \{\s+"enabled": true/)

// Source counts: the browser reduces a visit to one name
const reactions=read('reactions.js')
const source=reactions.match(/  const channels=\[[\s\S]*?\n  function channel\(\)\{[\s\S]*?\n    return name\n  \}\n/)[0]
const channel=(search,referrer='',agent='Mozilla/5.0')=>new Function('log','location','document','navigator',source+';return channel()')(
 {last:0,seen:[]},{search,hostname:'playyourstory.org'},{referrer},{userAgent:agent})
assert.equal(channel(''),'direct')
assert.equal(channel('?from=gift'),'gift')
for(const page of pages)assert.equal(channel('?from='+page.slug),'page',page.slug)
assert.equal(channel('','https://www.google.com/'),'search')
assert.equal(channel('','https://duckduckgo.com/'),'search')
assert.equal(channel('?utm_source=tiktok'),'tiktok')
assert.equal(channel('','','Mozilla/5.0 (iPhone) musical_ly_32.1 BytedanceWebview'),'tiktok')
assert.equal(channel('','','Mozilla/5.0 (iPhone) Instagram 300.0'),'instagram')
assert.equal(channel('','https://l.instagram.com/'),'instagram')
assert.equal(channel('','https://www.reddit.com/r/LongDistance/'),'reddit')
assert.equal(channel('','https://t.co/abc'),'x')
assert.equal(channel('','https://www.youtube.com/watch'),'youtube')
assert.equal(channel('?utm_source=newsletter'),'other')
assert.equal(channel('','https://example.com/a?secret=1'),'other')
assert.equal(channel('','https://playyourstory.org/christmas-gift'),'direct')
// A remembered name is reused, and anything else is worked out again.
assert.equal(new Function('log','location','document','navigator',source+';return channel()')({src:'gift'},{search:'',hostname:'x'},{referrer:''},{userAgent:''}),'gift')
assert.equal(new Function('log','location','document','navigator',source+';return channel()')({src:'<script>'},{search:'',hostname:'x'},{referrer:''},{userAgent:''}),'direct')

console.log('Passed '+pages.length+' occasion pages, sitemap, previews, caching and source counts.')
