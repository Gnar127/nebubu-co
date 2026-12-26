// Run against local Wrangler or the deployed site. Verify the actual bytes,
// since a 200 full response can appear to work in desktop video players.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const sizes=require('./film-sizes.json')
const home=process.argv[2]||'http://127.0.0.1:8773'
async function check(file){
  const data=fs.readFileSync(path.join(__dirname,'../..',file)),size=data.length
  assert.equal(size,sizes[file])
  for(const [range,start,end] of [['0-1',0,1],['78000-91000',78000,91000],['-512',size-512,size-1],[(size-1024)+'-',size-1024,size-1],[size+'-',size]]){
    const r=await fetch(new URL(file,home),{headers:{Range:'bytes='+range},signal:AbortSignal.timeout(18000)})
    if(start===size){
      assert.equal(r.status,416)
      assert.equal(r.headers.get('Content-Range'),'bytes */'+size)
      continue
    }
    assert.equal(r.status,206,file+' '+range)
    assert.equal(r.headers.get('Content-Range'),'bytes '+start+'-'+end+'/'+size)
    assert.equal(r.headers.get('Content-Length'),String(end-start+1))
    assert.ok(data.subarray(start,end+1).equals(Buffer.from(await r.arrayBuffer())),file+' '+range)
  }
  console.log('PASS',file,'probe, seek, suffix, open-ended, invalid range')
}
Promise.all(Object.keys(sizes).map(check)).catch(e=>{console.error(e);process.exitCode=1})
