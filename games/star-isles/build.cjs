// Pack the game for offline use, including the original art, music and bakery.
const fs=require('fs'), path=require('path')
process.chdir(__dirname)
const libs=[__dirname+'/node_modules',path.resolve('../../.verification/isles/node_modules')]
const esbuild=require(require.resolve('esbuild',{paths:libs}))
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')
const b64=p=>fs.readFileSync(p).toString('base64')
const data=JSON.parse(read('../../data/species-64.json'))
const cast=data.species.map(s=>({num:s.num,name:s.name,slug:s.slug,tribe:s.tribeName,habitat:s.habitat,archetype:s.archetype,voice:s.voiceLine,stats:s.stats,scale:s.scale,look:s.visualSpec,art:'data:image/webp;base64,'+b64('../../'+s.artWebp)}))
if(cast.length!==64||cast.some((s,i)=>s.num!==i+1))throw Error('Expect 64 species in order')
const defs={cast,tribes:data.tribes,chart:b64('chart.webp'),bakery:b64('bakery.glb.gz'),music:b64('../../assets/hub/stars.mp3')}
const code=esbuild.buildSync({entryPoints:['game.js'],bundle:true,minify:true,format:'iife',target:'es2021',legalComments:'inline',nodePaths:libs,write:false}).outputFiles[0].text
const license=path.resolve(path.dirname(require.resolve('three',{paths:libs})),'../LICENSE')
const styles='/* '+read('../../assets/hub/NotoSansSC-OFL.txt')+' */\n'+read('ui.css').replace('Island.woff2','data:font/woff2;base64,'+b64('Island.woff2'))
const html=read('shell.html').replace('/*STYLE*/',()=>styles).replace('/*GAME*/',()=>('/*! '+read(license)+' */\nconst PACK='+JSON.stringify(defs)+';\n'+code).replace(/<\/script/gi,'<\\/script'))
fs.writeFileSync('index.html',html)
require('node:child_process').execFileSync(process.execPath,['directory.js'],{stdio:'inherit'})
fs.copyFileSync(license,'THREE-LICENSE.txt')
console.log('Star Isles · '+(fs.statSync('index.html').size/1048576).toFixed(2)+' MiB')