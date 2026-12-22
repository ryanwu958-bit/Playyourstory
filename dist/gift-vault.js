// Only the box goes to the server. Keep the key in the gift URL fragment.
const GiftVault = (() => {
  const utf8 = new TextEncoder()
  function encode(bytes) {
    // Limit function arguments and temporary allocations on phones.
    let binary=''
    for (let i=0;i<bytes.length;i+=8192) binary+=String.fromCharCode(...bytes.subarray(i,i+8192))
    return btoa(binary)
      .replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
  }
  function decode(value, min, max) {
    if (typeof value !== 'string' || value.length < min || value.length > max ||
        !/^[A-Za-z0-9_-]+$/.test(value)) throw Error('Invalid gift data')
    const binary = atob(value.replaceAll('-','+').replaceAll('_','/'))
    const bytes = new Uint8Array(binary.length)
    for (let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i)
    if (encode(bytes) !== value) throw Error('Invalid gift encoding')
    return bytes
  }
  function options(id, iv) {
    if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id)) throw Error('Invalid order')
    return {name:'AES-GCM', iv, additionalData:utf8.encode(id), tagLength:128}
  }
  function check(token) {
    if (typeof token !== 'string' || (token[0]==='j'
      ? token.length > 680000 || !/^j[pz][A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]*){4}$/.test(token)
      : token.length > 90000 || !/^[pz][A-Za-z0-9_-]+$/.test(token)))
      throw Error('Invalid gift')
    return token
  }
  async function seal(id, token) {
    const data = utf8.encode(check(token))
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const params = options(id, iv)
    const key = await crypto.subtle.generateKey({name:'AES-GCM',length:256}, true, ['encrypt'])
    const cipher = await crypto.subtle.encrypt(params, key, data)
    const bytes = new Uint8Array(iv.length + cipher.byteLength)
    bytes.set(iv)
    bytes.set(new Uint8Array(cipher), iv.length)
    return {box:encode(bytes), key:encode(new Uint8Array(await crypto.subtle.exportKey('raw', key)))}
  }
  async function open(id, box, key) {
    // Up to 680,000 ASCII bytes plus 12-byte IV and 16-byte authentication tag.
    const bytes = decode(box, 40, 906704)
    const params = options(id, bytes.subarray(0,12))
    const secret = await crypto.subtle.importKey('raw', decode(key, 43, 43), 'AES-GCM', false, ['decrypt'])
    const data = await crypto.subtle.decrypt(params, secret, bytes.subarray(12))
    return check(new TextDecoder('utf-8',{fatal:true}).decode(data))
  }
  return {seal,open}
})()
