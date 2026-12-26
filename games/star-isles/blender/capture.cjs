// Capture the exact live-world mesh recipe without starting a browser or WebGL.
// Run with node games/star-isles/blender/capture.cjs before assemble.py.
const fs = require('fs');
const path = require('path');
const parent = path.resolve(__dirname,'..');
const repo = path.resolve(parent,'../..');
const cache = path.join(repo,'.verification/isles-blend');
const paths = [path.join(parent,'node_modules'),path.join(repo,'.verification/isles/node_modules')];
const bundler = require(require.resolve('esbuild',{paths}));
fs.mkdirSync(cache,{recursive:true});
const source = fs.readFileSync(path.join(repo,'data/species-64.json'),'utf8').replace(/^\uFEFF/,'');
const meta = JSON.parse(source);
global.PACK = {tribes:meta.tribes};
const out = path.join(cache,'builders.cjs');
bundler.buildSync({
  stdin:{
    contents:`
      export * as T from 'three';
      export {landscape} from './landscape.js';
      export {islands,sites,ports} from './routes.js';
      export {makeCat,poseCat,catScale} from './cast.js';
      export {life,prologue,legends} from './life.js';
    `,
    resolveDir:parent
  },
  platform:'node',bundle:true,format:'cjs',nodePaths:paths,outfile:out
});
const {T,landscape,islands,sites,ports,makeCat,poseCat,catScale,life,legends,prologue} = require(out);
const scene = new T.Scene();
// The bakery's native mesh creator will be called in Blender at this same transform.
const bakery = new T.Group();
const {chunks,bridges,buildings} = landscape(scene,bakery);
const cats=Array.from({length:65},(_,num)=>{
  const s=sites[num-1],p=s?s.work:ports[2],g=makeCat(num);
  g.position.set(p.x,.02,p.z);g.rotation.y=s?s.angle:0;
  poseCat(g,num,false,num?'work':'idle');
  scene.add(g);
  return g;
});
scene.updateMatrixWorld(true);
const stream=fs.openSync(path.join(cache,'geometry.dat'),'w');
let cursor=0, triangles=0;
function buffer(data){
  const bytes=Buffer.from(data.buffer,data.byteOffset,data.byteLength);
  const start=cursor;
  cursor+=fs.writeSync(stream,bytes);
  return [start,data.length];
}
const geometry = [], lookup = new Map(), nodes=[];
function getGeo(g){
  if(lookup.has(g))return lookup.get(g);
  const {position,color}=g.attributes, count = position.count;
  if(position.itemSize!==3||color&&color.itemSize!==3)throw Error('Unexpected mesh attribute');
  const v=buffer(position.array);
  const rgb=color?buffer(color.array):null;
  const idx=buffer(g.index?Uint32Array.from(g.index.array):Uint32Array.from({length:count},(_,i)=>i));
  lookup.set(g,geometry.length);
  geometry.push({v,rgb,idx});
  return geometry.length-1;
}
function record(root,i,kind,name,pos,details=null){
  const parts=[];
  root.traverseVisible(m=>{
    if(!m.isMesh)return;
    const geom=getGeo(m.geometry);
    const matrix=new T.Matrix4();
    const count=m.isInstancedMesh?m.count:1;
    const transforms=new Float32Array(count*16);
    for(let j=0;j<count;j++){
      if(m.isInstancedMesh){m.getMatrixAt(j,matrix);matrix.premultiply(m.matrixWorld);}
      else matrix.copy(m.matrixWorld);
      matrix.toArray(transforms,j*16);
    }
    const lit=m.material.isMeshBasicMaterial || !!m.material.emissive?.getHex();
    parts.push({geom,lit,matrices:buffer(transforms),tint:m.instanceColor?buffer(m.instanceColor.array):null,
      label:m.name.split(' • ').at(-1),origin:m.getWorldPosition(new T.Vector3()).toArray()});
    triangles+=geometry[geom].idx[1]/3*count;
  });
  nodes.push({i,kind,name,pos:[pos.x,0,pos.z],parts,details});
}
for(const {g,p} of chunks){
  for(const child of g.children.slice(0,2))record(child,p.i,'garden',child.name,p);
}
for(const {g,r} of bridges)record(g,9,'bridge',g.name,r.mid);
for(const {g,p} of buildings){
  const s=sites.find(s=>s.pos===p);
  if(!s)record(g,p.i,'landmark',g.name,p);
  else{
    const entry=life[s.num-1];
    record(g,s.i,'house',entry.home,p,{num:s.num});
    record(s.store,s.i,'station',entry.work,s.bench,{num:s.num});
  }
}
for(let num=0;num<65;num++){
  const s=sites[num-1],actor=meta.species[num-1];
  record(cats[num],s?s.i:2,'actor',num?actor.name:'原型卜卜',s?s.work:ports[2],
    num?{num,scale:catScale[num],...life[num-1],trait:actor.archetype,voice:actor.voiceLine}:{num});
}
fs.closeSync(stream);
const state={geometry,nodes,islands,tribes:meta.tribes,legends,prologue,
  bakery:{p:bakery.position.toArray(),angle:bakery.rotation.y}};
fs.writeFileSync(path.join(cache,'inventory.json'),JSON.stringify(state));
console.log('Star Isles capture',nodes.length,'assemblies,',triangles,'triangles,',(cursor/1e6).toFixed(2),'MB');


