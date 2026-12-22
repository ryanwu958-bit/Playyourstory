const assert = require('node:assert/strict')
const fs = require('node:fs')
const src=fs.readFileSync('dist/pixel-flight.js','utf8')
const noop=()=>{}
const doc={getElementById:()=>({addEventListener:noop}),addEventListener:noop}
const key='lantern.flight.3'
const preload=new Function('document','requestAnimationFrame','localStorage',src.replace('if(payload){\n d=payload;', 'return {draft,saved,sample};if(payload){\n d=payload;')+'\nreturn lantern(null,{})')
const read=val=>preload(doc,noop,{getItem:k=>k===key?JSON.stringify(val):null})
let {sample}=read(null),v=sample()
for(let id=0;id<206;id++){
 v.stops[1].id=id
 const result=read(v)
 assert.ok(result.saved,'Lost saved game '+id)
 assert.equal(result.draft.stops[1].id,id)
 assert.equal(result.draft.note,v.note)
}
for(let id of [null,1.4,-2,206,999,'101']){
 v.stops[1].id=id
 assert.equal(read(v).saved,false,'Should reject unsound ID '+id)
}
console.log('Saved drafts survived reloading all 206 games. Invalid selections were rejected.')
