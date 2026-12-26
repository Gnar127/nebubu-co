const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../..')
const routes=JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8')).assets.run_worker_first
const sizes=Object.fromEntries(routes.filter(r=>r.endsWith('.mp4')).map(r=>[r,fs.statSync(path.join(root,r)).size]))
const output=path.join(__dirname,'film-sizes.json')
const json=JSON.stringify(sizes,null,2)+'\n'
if(!fs.existsSync(output)||fs.readFileSync(output,'utf8')!==json)fs.writeFileSync(output,json)
