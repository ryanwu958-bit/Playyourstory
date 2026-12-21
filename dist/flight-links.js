// The version and tuple ordering are permanent for links sent from this site.
// The fragment is read on the recipient's device. It is not access control.
const FlightLinks = (() => {
  const maxBytes = 65536
  const str = (value, length) => {
    if (typeof value !== 'string' || value.length > length) throw Error('Invalid field')
    return value
  }
  const index = (n, limit) => {
    if (!Number.isInteger(n) || n < 0 || n >= limit) throw Error('Invalid selection')
    return n
  }
  function unpack(data) {
    if (!Array.isArray(data) || data.length !== 11 || data[0] !== 1) throw Error('Unknown version')
    const [,to,from,place,pet,suit,tone,item,joke,note,stops] = data
    if (!Array.isArray(stops) || stops.length !== 3) throw Error('Incomplete trip')
    const gift = {
      to:str(to,36), from:str(from,36), place:index(place,6), pet:index(pet,4),
      suit:index(suit,5), tone:index(tone,5), item:index(item,7),
      joke:str(joke,38), note:str(note,5000),
      stops:stops.map(row => {
        if (!Array.isArray(row) || row.length !== 3) throw Error('Invalid memory')
        return {id:index(row[0],206),place:str(row[1],48),body:str(row[2],1100)}
      })
    }
    if (![to,from,note,...gift.stops.map(m=>m.body)].every(s=>s.trim())) throw Error('Incomplete gift')
    return gift
  }
  async function transform(bytes, stream) {
    const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader()
    let size = 0
    const out = new Uint8Array(maxBytes)
    while (true) {
      const {value,done} = await reader.read()
      if (done) return out.subarray(0,size)
      if (size+value.length > maxBytes) { await reader.cancel(); throw Error('Excess data') }
      out.set(value,size)
      size += value.length
    }
  }
  async function encode(d) {
    const data = [1,d.to,d.from,d.place,d.pet,d.suit,d.tone,d.item??0,d.joke,d.note,d.stops.map(m=>[m.id,m.place,m.body])]
    unpack(data)
    let bytes = new TextEncoder().encode(JSON.stringify(data)), tag='p'
    if (bytes.length > 850 && typeof CompressionStream === 'function') {
      try {
        const short = await transform(bytes,new CompressionStream('deflate'))
        if (short.length < bytes.length) { tag='z'; bytes=short }
      } catch {}
    }
    return tag+btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
  }
  async function decode(token) {
    if (typeof token !== 'string' || token.length > 90000 || !/^[pz][A-Za-z0-9_-]+$/.test(token)) throw Error('Invalid link')
    let bytes=Uint8Array.from(atob(token.slice(1).replaceAll('-','+').replaceAll('_','/')),s=>s.charCodeAt(0))
    if (token[0]==='z') {
      if (typeof DecompressionStream !== 'function') throw Error('Update browser')
      bytes=await transform(bytes,new DecompressionStream('deflate'))
    }
    return unpack(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)))
  }
  return {encode,decode}
})()
