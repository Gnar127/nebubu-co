// Read only the published data and images. No source folder, browser or encoder required.
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const {species}=require('../../data/species-64.json')
const root=path.resolve(__dirname,'../..')
const source=fs.readFileSync(path.join(root,'album/collection.js'),'utf8')
const match=source.match(/^\s*window\.NEBUBU_ALBUM\s*=\s*(\[[\s\S]*\]);?\s*$/)
assert.ok(match,'Expected window.NEBUBU_ALBUM array')
const photos=JSON.parse(match[1])
const cast=[{num:0,id:'founder',name:'创始星卜卜',habitat:'星屿大世界'},...species]
const titles=new Set(),hashes=new Map()
assert.equal(photos.length,65)
assert.equal(cast.length,65)
for(const [n,photo] of photos.entries()){
  const character=cast.find(s=>s.num===n)
  assert.equal(photo.num,n,'Album order at '+n)
  for(const key of ['id','name','habitat'])assert.equal(photo[key],character[key],n+' '+key)
  assert.equal(photo.tribe,character.tribeName||'',photo.id+' tribe')
  assert.ok(Array.isArray(photo.lines)&&photo.lines.length,photo.id+' missing story')
  for(const text of [photo.story,...photo.lines]){
    assert.ok(typeof text==='string'&&text.trim(),photo.id+' empty text')
    assert.doesNotMatch(text,/[<>]|🐾|🚀|可出战|图鉴预告|招募|打过第|通关第|金爪|游戏圈|评论区|发帖|提示词|!\[/u,photo.id)
  }
  const title=photo.story.trim()
  assert.ok(!titles.has(title),'Repeated title '+title)
  titles.add(title)
}
for(const [dir,edge] of [['assets/team',1254],['assets/team/thumb',320]]){
  const folder=path.join(root,dir)
  const files=fs.readdirSync(folder).filter(f=>/\.webp$/i.test(f)).sort()
  assert.deepEqual(files,cast.map(s=>s.id+'.webp').sort(),dir+' roster')
  for(const file of files){
    const bytes=fs.readFileSync(path.join(folder,file))
    // libwebp yuv420p produces one VP8 key frame in a RIFF container.
    assert.equal(bytes.toString('ascii',0,4),'RIFF',file)
    assert.equal(bytes.readUInt32LE(4)+8,bytes.length,file)
    assert.equal(bytes.toString('ascii',8,16),'WEBPVP8 ',file)
    const size=bytes.readUInt32LE(16)
    assert.equal(20+size+(size%2),bytes.length,file)
    assert.equal(bytes.readUIntBE(23,3),0x9d012a,file)
    for(const offset of [26,28])assert.equal(bytes.readUInt16LE(offset)&0x3fff,edge,dir+'/'+file)
    const hash=createHash('sha256').update(bytes).digest('hex')
    assert.ok(!hashes.has(hash),file+' duplicates '+hashes.get(hash))
    hashes.set(hash,file)
  }
}
console.log('PASS founder and 64 resident stories, 130 distinct WebP files')
