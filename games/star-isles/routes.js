// Local +Z points outwards, so every island has a sea-facing promenade.
export const TAU=2*Math.PI, sin=Math.sin,cos=Math.cos, clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
export const islands=Array.from({length:9},(_,i)=>{
  const a=(i-2)*TAU/8
  return i===8?{x:0,z:0,a:0,r:14,i}:{x:sin(a)*78,z:cos(a)*78,a,r:23.5,i}
})
export const dist=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
export const shift=(p,a,r)=>({x:p.x+sin(a)*r,z:p.z+cos(a)*r})
export const lerp=(p,q,k)=>({x:p.x*(1-k)+q.x*k,z:p.z*(1-k)+q.z*k})
export const sites=Array.from({length:64},(_,n)=>{
  const i=n>>3,j=n%8,o=islands[i]
  const angle=o.a+[18,-18,51,-51,88,-88,152,-152][j]*Math.PI/180
  const pos=shift(o,angle,16.4)
  const work=shift(o,angle,8.35+(j%3)*.37)
  const home=shift(o,angle,13.26)
  const bench=shift(work,angle+Math.PI/2,1.24)
  return {i,j,num:n+1,o,angle,pos,home,work,
    bench,counter:shift(bench,angle,2.82),dusk:shift(o,angle+(j%2?1:-1)*.106,6.55),gate:shift(o,angle,11.8)}
})
export const ports=islands.map(o=>shift(o,o.a,o.i===8?8:11.7))
export const roads=[]
for(let i=0;i<8;i++){
  for(const j of [8,(i+1)%8]){
    const a=islands[i],b=islands[j]
    const yaw=Math.atan2(b.x-a.x,b.z-a.z)
    const p=shift(a,yaw,a.r-.85),q=shift(b,yaw+Math.PI,b.r-.85)
    roads.push({i,j,p,q,yaw,l:dist(p,q),dx:sin(yaw),dz:cos(yaw),mid:lerp(p,q,.5)})
  }
}
export function nearIsland(p){
  let best=Infinity,out=null
  for(const o of islands){ const d=(p.x-o.x)**2+(p.z-o.z)**2;if(d<best){best=d;out=o} }
  return out
}
export function floor(p){
  const o=nearIsland(p)
  if(dist(o,p)<=o.r-.55)return 0
  for(const r of roads){
    const u=(p.x-r.p.x)*r.dx+(p.z-r.p.z)*r.dz
    if(u<0||u>r.l||Math.abs((p.x-r.p.x)*r.dz-(p.z-r.p.z)*r.dx)>1.94)continue
    return .68*Math.sin(Math.PI*u/r.l)**2
  }
  return -10
}
export const solid=islands.map(o=>({...o,r:o.i===2?3.96:o.i===8?2.26:3.56}))
for(const s of sites){
  solid.push({...s.pos,r:3.12},{...s.bench,r:.9})
}
export function valid(p){
  if(floor(p)<-1)return false
  for(const o of solid)if((p.x-o.x)**2+(p.z-o.z)**2<o.r**2)return false
  return true
}
// Use the whole segment. Uniform samples can skip a tiny gap at a bridge corner.
function clear(p,q){
  const dx=q.x-p.x,dz=q.z-p.z,l2=dx*dx+dz*dz
  if(l2<1e-13)return true
  for(const o of solid){
    const a=o.x-p.x,b=o.z-p.z
    if(Math.abs(a)>Math.abs(dx)+o.r||Math.abs(b)>Math.abs(dz)+o.r)continue
    const f=clamp((a*dx+b*dz)/l2,0,1)
    if((a-f*dx)**2+(b-f*dz)**2<o.r**2-1e-9)return false
  }
  const intervals=[]
  for(const o of islands){
    const a=o.x-p.x,b=o.z-p.z
    const m=(a*dx+b*dz)/l2
    const d=((o.r-.55)**2-(a-m*dx)**2-(b-m*dz)**2)/l2
    if(d<0)continue
    const r=Math.sqrt(d)
    if(m-r<=1e-9&&m+r>=1-1e-9)return true
    if(m+r>=0&&m-r<=1)intervals.push([m-r,m+r])
  }
  for(const r of roads){
    const a=p.x-r.p.x,b=p.z-r.p.z
    let lo=0,hi=1
    const clip=(x,d,min,max)=>{
      if(Math.abs(d)<1e-9)return x>=min&&x<=max
      const u=(min-x)/d,v=(max-x)/d
      lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v))
      return lo<=hi
    }
    if(clip(a*r.dx+b*r.dz,dx*r.dx+dz*r.dz,0,r.l)&&clip(a*r.dz-b*r.dx,dx*r.dz-dz*r.dx,-1.94,1.94))intervals.push([lo,hi])
  }
  let cover=0
  for(const [a,b] of intervals.sort((x,y)=>x[0]-y[0])){
    if(a>cover+1e-9)break
    cover=Math.max(cover,b)
  }
  return cover>=1-1e-9
}
// A* on a metre grid, then smooth into clear sight lines. All bridges share the same walkable mask.
const W=213, H=106, size=W*W
let walk
const point=i=>({x:i%W-H,z:Math.floor(i/W)-H})
function nearest(p){
  let k=Infinity,res=-1
  for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){
    const i=(Math.round(p.z)+H+z)*W+Math.round(p.x)+H+x
    if(!walk[i])continue
    const q=point(i),d=dist(q,p)
    if(d<k&&clear(p,q)){res=i;k=d}
  }
  return res
}
export function route(start,end){
  if(!valid(start)||!valid(end))return []
  if(clear(start,end))return [end]
  if(!walk)walk=Uint8Array.from({length:size},(_,i)=>+valid(point(i)))
  const s=nearest(start),goal=nearest(end)
  if(s<0||goal<0)return []
  const parent=new Int32Array(size).fill(-1),g=new Float32Array(size).fill(Infinity)
  const f=new Float32Array(size).fill(Infinity),open=new Set([s])
  g[s]=f[s]=0
  const target=point(goal)
  while(open.size){
    let best=Infinity,u
    for(const i of open)if(f[i]<best){best=f[i];u=i}
    open.delete(u)
    if(u===goal){
      const rev=[end]
      for(let a=u;a!==-1;a=parent[a])rev.push(point(a))
      const ret=[]
      let ref=start
      for(let i=rev.length-1;i>=0;i--){
        if(i>0&&clear(ref,rev[i-1]))continue
        ref=rev[i];ret.push(ref)
      }
      return ret
    }
    for(const d of [-1,1,W,-W,W+1,W-1,-W+1,-W-1]){
      const v=u+d,b=g[u]+(Math.abs(d)===1||Math.abs(d)===W?1:1.414214)
      if(!walk[v]||b+.001>=g[v]||!clear(point(u),point(v)))continue
      g[v]=b;f[v]=b+dist(point(v),target);parent[v]=u;open.add(v)
    }
  }
  return []
}