const {out,paths,load}=require('./env.cjs')
const esbuild=load('esbuild')
esbuild.buildSync({stdin:{contents:`
import {landscape} from './games/star-isles/landscape.js'
import {sites,roads,ports,islands,route,valid,lerp,dist,shift} from './games/star-isles/routes.js'
import {rendezvous} from './games/star-isles/neighbors.js'
import {life} from './games/star-isles/life.js'
import * as T from 'three'
global.PACK={tribes:islands.map(o=>({habitat:''+o.i}))}
landscape(new T.Scene())
let tries=0,failed=0
function test(p,q,label) {
  tries++
  let points=route(p,q)
  if(!valid(p)||!valid(q)||!points.length){console.log('invalid',label,p,q);failed++;return}
  let last=p
  for(const next of points){
    let iters=Math.ceil(dist(last,next)/.08)
    for(let i=1;i<=iters;i++)if(!valid(lerp(last,next,i/iters))){console.log('blocked',label,lerp(last,next,i/iters));failed++;return}
    last=next
  }
}
for(let i=0;i<9;i++)for(let j=0;j<9;j++)test(ports[i],ports[j],i+' to '+j)
for(const s of sites){
  const peer=sites[life[s.num-1].to-1]
  const r=Array.from({length:72},(_,i)=>rendezvous(s,10+i/30)).find(x=>x)
  for(const place of ['work','home','dusk','gate','counter'])test(ports[s.i],s[place],s.num+' '+place)
  test(s.work,r.at,s.num+' chat')
  test(s.work,peer.work,s.num+' delivery')
}
console.log(tries+' tests '+failed+' failed')
if(failed)process.exitCode=1`,resolveDir:process.cwd()},format:'cjs',platform:'node',bundle:true,nodePaths:paths,outfile:out+'/routes.check.cjs'})
require(out+'/routes.check.cjs')