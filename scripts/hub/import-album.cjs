// Offline import. The source index owns both the NBB codes and the selected image versions.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const {species}=require('../../data/species-64.json')
const base=process.argv[2]
if(!base)throw Error('Pass the folder containing 星卜卜入队照索引.html')
const root=path.join(__dirname,'../..')
const out=path.join(root,'assets/team')
const html=fs.readFileSync(path.resolve(base,'星卜卜入队照索引.html'),'utf8')
const photos=JSON.parse(html.match(/const data=(\[.*\])/)[1])
const codes=new Set()
const roster=photos.map(({code,src,name,habitat,story,body})=>{
  assert.match(code,/^NBB-\d\d$/)
  assert(!codes.has(code),code)
  codes.add(code)
  const n=Number(code.slice(-2))
  const s=n===0?{name:'创始星卜卜',id:'founder',habitat:'星屿大世界'}:species.find(s=>s.code===code)
  assert.equal(s.name,name,code)
  assert.equal(s.habitat,habitat,code)
  const file=path.resolve(base,src),b=fs.readFileSync(file)
  assert.equal(b.readUInt32BE(16),1254,src)
  assert.equal(b.readUInt32BE(20),1254,src)
  // Last paragraph asks for game-circle comments. Keep the scene and dialogue only.
  const lines=body.trim().split(/\n+/).filter(s=>!/^(🐾|🚀)/u.test(s)).slice(0,-1)
  assert(lines.length&&!/招募|打过第|图鉴预告|<|>/.test(lines.join('')),code)
  return {file,entry:{num:n,id:s.id,name,habitat,tribe:s.tribeName||'',story,lines}}
}).sort((a,b)=>a.entry.num-b.entry.num)
assert.equal(roster.length,65)
fs.mkdirSync(path.join(out,'thumb'),{recursive:true})
for (const {file,entry} of roster){
  const target=path.join(out,entry.id+'.webp'),thumb=path.join(out,'thumb',entry.id+'.webp')
  if(process.argv.includes('--stories-only')&&fs.existsSync(target)&&fs.existsSync(thumb))continue
  const flags=['-loglevel','error','-y','-i',file]
  const encode=['-frames:v','1','-c:v','libwebp','-compression_level','5','-pix_fmt','yuv420p']
  execFileSync('ffmpeg',[...flags,...encode,'-quality','88',target,'-vf','scale=320:320:flags=lanczos',...encode,'-quality','80',thumb],{windowsHide:true})
}
fs.writeFileSync(path.join(root,'album/collection.js'),'window.NEBUBU_ALBUM = [\n'+roster.map(r=>'  '+JSON.stringify(r.entry)).join(',\n')+'\n];\n')
console.log('Imported',roster.length,'photos and stories')
