const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../../..')
process.chdir(root)
const out=path.join(root,'.verification/isles')
fs.mkdirSync(out,{recursive:true})
const paths=[path.resolve('games/star-isles/node_modules'),path.join(out,'node_modules')]
const load=name=>require(require.resolve(name,{paths}))
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe'
const edge='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const executable=(preferred=chrome)=>process.env.PORTFOLIO_BROWSER||[preferred,chrome,edge].find(p=>fs.existsSync(p))
module.exports={out,load,paths,executable,edge}