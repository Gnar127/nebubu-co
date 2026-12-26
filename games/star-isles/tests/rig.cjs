const path=require('node:path')
const assert=require('node:assert/strict')
const {out,load,paths}=require('./env.cjs')
const file=path.join(out,'rig.cjs')
load('esbuild').buildSync({
  entryPoints:['games/star-isles/cast.js'],nodePaths:paths,
  platform:'node',bundle:true,format:'cjs',outfile:file
})
const {makeCat,poseCat}=require(file)

// Reconstruct the bare cheek at each lens sample in head coordinates.
// The test includes the catchlights, winks and the closed eyelids.
function checkProfile(cat,n,detail){
  const rx=n===37?.564:.534
  for(const name of ['Glints','Smile']){
    const mesh=cat.getObjectByName(name),p=mesh.geometry.attributes.position
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i)+mesh.position.y+mesh.parent.position.y
      const v=(y-1.286)/.465,r2=(1-v*v)*(1-.112*v)**2
      const z=.463*Math.sqrt(Math.max(0,r2-(x/rx)**2))+.024*Math.exp(-((x/.163)**2+((y-1.151)/.104)**2))
      const depth=p.getZ(i)-z
      assert.ok(depth>0 && depth<(detail?.011:.018),n+' '+name+' at '+depth)
    }
  }
}

for(const detail of [false,true]){
  let triangles=0,peak=0
  for(let n=1;n<=64;n++){
    const cat=makeCat(n,detail)
    checkProfile(cat,n,detail)
    let count=0
    cat.traverse(({geometry:g})=>{
      if(!g)return
      for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite),n)
      const vertices=g.attributes.position.count
      if(g.index)assert.ok(g.index.array.every(i=>i<vertices),n)
      count+=(g.index?.count??vertices)/3
    })
    if(!detail)assert.ok(count<14000,'World mesh too dense for #'+n)
    triangles+=count
    peak=Math.max(peak,count)
    const puppet=cat.getObjectByName('Puppet')
    for(let frame=0;frame<240;frame++){
      const previousHeight=puppet.scale.y
      const action=['idle','dance','wave','work','sleep','idle'][Math.floor(frame/40)]
      poseCat(cat,frame/60,frame<40,action,true)
      if(frame&&frame%40===0)assert.equal(puppet.scale.y,previousHeight,'height popped on '+n+' '+action)
      cat.updateMatrixWorld(true)
      cat.traverse(node=>assert.ok(node.matrixWorld.elements.every(Number.isFinite),n))
    }
  }
  console.log(detail?'Portrait':'World', '64 rigs × 240 frames, triangles per rig', {mean:Math.round(triangles/64),peak})
}
