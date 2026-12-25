// The version and tuple ordering are permanent for links sent from this site.
// The fragment is read on the recipient's device. It is not access control.
const FlightLinks = (() => {
  const maxBytes = 65536
  const prefix = 'data:image/jpeg;base64,'
  const photoBytes = 110000
  // The compact envelope holds a story token and four JPEGs, in
  // stop order followed by the letter. Don't deflate or JSON-wrap JPEG bytes.
  // A gift whose games play on a stage painted for the memory adds three
  // more, in stop order. Older links have four and stay valid.
  const photoTokenLimit = 1199972
  function validPhoto(url) {
    if (typeof url !== 'string' || !url.startsWith(prefix) ||
        url.length > prefix.length + 4*Math.ceil(photoBytes/3)) return false
    const base64 = url.slice(prefix.length)
    let data
    try { data = atob(base64) } catch { return false }
    if (data.length > photoBytes || btoa(data) !== base64) return false

    // Bound the frame size before an image reaches the browser's decoder.
    // Canvas JPEGs may be baseline or progressive, with multiple scans.
    const byte = i => data.charCodeAt(i)
    const word = i => (byte(i)<<8) | byte(i+1)
    if (word(0)!==0xffd8) return false
    let frame=false, scanned=false, quant=false, huffman=false, i=2
    while (i<data.length) {
      if (byte(i++)!==0xff) return false
      while (byte(i)===0xff) i++
      const marker=byte(i++)
      if (marker===0xd9) return scanned && i===data.length
      const size=word(i)
      if (size<2 || i+size>data.length) return false
      if (marker===0xc0 || marker===0xc1 || marker===0xc2) {
        const h=word(i+3), w=word(i+5), channels=byte(i+7)
        if (frame || byte(i+2)!==8 || !w || !h || w>1200 || h>1200 ||
            ![1,3].includes(channels) || size!==8+3*channels) return false
        frame=true
      } else if (marker===0xdb && size>=67) quant=true
      else if (marker===0xc4 && size>=19) huffman=true
      else if (marker===0xda) {
        const channels=byte(i+2)
        if (!frame || !quant || !huffman || channels<1 || channels>3 ||
            size!==6+2*channels) return false
        scanned=true
        // Skip byte-stuffed image data and restart markers.
        i+=size
        const start=i
        while (i<data.length) {
          if (byte(i)!==0xff) { i++; continue }
          const next=byte(i+1)
          if (next!==0 && !(next>=0xd0 && next<=0xd7)) break
          i+=2
        }
        if (i===start) return false
        continue
      } else if (!(marker===0xdd && size===4) && marker!==0xfe && !(marker>=0xe0 && marker<=0xef)) return false
      i+=size
    }
    return false
  }
  function packPhoto(value) {
    if (value==null || value==='') return ''
    if (!validPhoto(value)) throw Error('Invalid photo')
    return value.slice(prefix.length).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
  }
  function unpackPhoto(value) {
    if (value.length > 4*Math.ceil(photoBytes/3) || !/^[a-zA-Z0-9_-]+$/.test(value))
      throw Error('Invalid photo')
    const url = prefix + value.replaceAll('-','+').replaceAll('_','/').padEnd(4*Math.ceil(value.length/4),'=')
    if (!validPhoto(url)) throw Error('Invalid photo')
    return url
  }
  const str = (value, length) => {
    if (typeof value !== 'string' || value.length > length) throw Error('Invalid field')
    return value
  }
  const index = (n, limit) => {
    if (!Number.isInteger(n) || n < 0 || n >= limit) throw Error('Invalid selection')
    return n
  }
  function unpack(data) {
    // v1 keeps its exact wire format. v2 appends a two-person wardrobe
    // after the same eleven slots. Both versions use the same photo wrapper.
    if (!Array.isArray(data) ||
        !(data[0]===1 && data.length===11 || data[0]===2 && data.length===12)) throw Error('Unknown version')
    const [,to,from,place,pet,suit,tone,item,joke,note,stops] = data
    if (!Array.isArray(stops) || stops.length !== 3) throw Error('Incomplete trip')
    const gift = {
      to:str(to,36), from:str(from,36), place:index(place,6), pet:index(pet,4),
      suit:index(suit,9), tone:index(tone,8), item:index(item,7),
      joke:str(joke,38), note:str(note,5000),
      stops:stops.map(row => {
        if (!Array.isArray(row) || row.length !== 3) throw Error('Invalid memory')
        return {id:index(row[0],206),place:str(row[1],48),body:str(row[2],1100)}
      })
    }
    if (data[0]===2) {
      // Cap, hair style, hair color, glasses, scarf. The second character
      // also has a coat and a skin tone, before those same five fields. The last
      // slot chooses a travel buddy fur pattern.
      // Rows made since photo characters add one facial detail per person.
      const limits=[7,14,10,5,6, 9,8, 7,14,10,5,6, 6, 6,6], crew=data[11]
      if (!Array.isArray(crew) || crew.length!==13 && crew.length!==15) throw Error('Invalid characters')
      gift.crew=Array.from(crew,(value,i)=>index(value,limits[i]))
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
    if (d.crew!=null) { data[0]=2; data.push(d.crew) }
    unpack(data)
    const photos = [...d.stops,d].map(m=>packPhoto(m.photo))
    // A stage belongs to the words it was painted for.
    const stages = d.stops.map(m=>m.stage&&m.stageOf===String(m.body??'').trim()?packPhoto(m.stage):'')
    let bytes = new TextEncoder().encode(JSON.stringify(data)), tag='p'
    if (bytes.length > 850 && typeof CompressionStream === 'function') {
      try {
        const short = await transform(bytes,new CompressionStream('deflate'))
        if (short.length < bytes.length) { tag='z'; bytes=short }
      } catch {}
    }
    const token = tag+btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
    return stages.some(Boolean) ? 'j'+[token,...photos,...stages].join('.') : photos.some(Boolean) ? 'j'+[token,...photos].join('.') : token
  }
  async function decode(token) {
    let photos
    if (typeof token==='string' && token[0]==='j') {
      if (token.length > photoTokenLimit) throw Error('Excess data')
      const parts = token.slice(1).split('.',9)
      token=parts.shift()
      if ((parts.length!==4 && parts.length!==7) || !parts.some(Boolean)) throw Error('Invalid photos')
      photos=parts
    }
    if (typeof token !== 'string' || token.length > 90000 || !/^[pz][A-Za-z0-9_-]+$/.test(token)) throw Error('Invalid link')
    let bytes=Uint8Array.from(atob(token.slice(1).replaceAll('-','+').replaceAll('_','/')),s=>s.charCodeAt(0))
    if (token[0]==='z') {
      if (typeof DecompressionStream !== 'function') throw Error('Update browser')
      bytes=await transform(bytes,new DecompressionStream('deflate'))
    }
    const gift = unpack(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)))
    if (photos) {
      const slots = [...gift.stops,gift]
      photos.slice(0,4).forEach((value,i)=>{if(value)slots[i].photo=unpackPhoto(value)})
      photos.slice(4).forEach((value,i)=>{if(value){gift.stops[i].stage=unpackPhoto(value);gift.stops[i].stageOf=String(gift.stops[i].body??'').trim()}})
    }
    return gift
  }
  return {encode,decode,validPhoto}
})()
