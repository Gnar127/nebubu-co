// Optional art review page. Keep its renderer and reference images off the public site.
const fs=require('node:fs')
const {load,paths}=require('./env.cjs')
const {species}=require('../../../data/species-64.json')
const directory='nebubu-animate/star-isles/'
const items=[{num:0,name:'灰白原型卜卜',artWebp:'assets/nebubu-original-hero.webp'},...species]
const rows=fs.readFileSync('games/star-isles/Wardrobe.md','utf8').split('\n').filter(s=>/^\| \d/.test(s))
const cast=items.map(({name,artWebp,num,tribeName})=>{
  const fields=rows[num-1]?.split('|')
  if(!fs.existsSync(artWebp)||num&&Number(fields[1])!==num)throw Error(name)
  return {name,src:'../../'+artWebp,note:fields?.[3].trim()||'灰白绒毛、额头花纹、蓝色星星项圈与水晶尾星。',tribe:tribeName||'星卜卜'}
})
const script=load('esbuild').buildSync({
  entryPoints:['games/star-isles/tests/lookbook.js'],write:false,bundle:true,minify:true,
  nodePaths:paths,define:{RESIDENTS:JSON.stringify(cast)},target:'es2020'
}).outputFiles[0].text
const page=fs.readFileSync('games/star-isles/tests/lookbook.html','utf8')
fs.mkdirSync(directory,{recursive:true})
fs.writeFileSync(directory+'Lookbook.html',page.replace('/* bundle */',()=>script))
