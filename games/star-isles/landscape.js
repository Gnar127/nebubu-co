import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {islands,roads,sites,TAU,sin,cos,shift,lerp,solid,dist,floor} from './routes.js'
import {house,landmark} from './houses.js'

export const palettes=[
  ['#9ae2ee','#527daf','#305585','#ffe48c','#6eaada','#a0efff'],
  ['#95cb8c','#c24033','#62384b','#ffcb58','#ea8373','#ffc2ae'],
  ['#a4d976','#ee697b','#91424d','#ffd16b','#ff98aa','#ffcfb7'],
  ['#7bd078','#258e7f','#237065','#fff08f','#53c5ab','#a8e682'],
  ['#af9ada','#835abd','#493879','#ffe290','#c897f0','#88d6ed'],
  ['#70cac2','#e4508b','#373773','#fefa68','#18cbd3','#ff83ad'],
  ['#dbbdda','#9882cf','#695498','#ffd7ab','#ffa9c4','#c89dfa'],
  ['#89c282','#395690','#51405c','#ffc76f','#e49353','#edba69'],
  ['#90d6ab','#4a9fa3','#344777','#ffcc70','#7fd7d2','#f9a4bc']]
const cream='#fff3ca',white='#fffbea',wood='#984f46',gold='#ffba49',brown='#7a3b40'
const geo={
  ball:new T.SphereGeometry(1,12,9),bud:new T.IcosahedronGeometry(1,1),gem:new T.OctahedronGeometry(1),
  box:new T.BoxGeometry(),bun:new RoundedBoxGeometry(1,1,1,1,.13),
  pipe:new T.CylinderGeometry(1,1,1,10),pot:new T.CylinderGeometry(1,.72,1,10),cone:new T.ConeGeometry(1,1,10),
  rock:new T.CylinderGeometry(1,.58,1,7),disk:new T.CylinderGeometry(1,1,1,72),
  rim:new T.TorusGeometry(1,.024,5,64),band:new T.TorusGeometry(1,.074,5,24)
}
const frost=new T.MeshStandardMaterial({name:'Painted sugar',roughness:.83})
const glow=new T.MeshBasicMaterial({name:'Glazed light'})
let seed=1902
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[Math.floor(rand()*a.length)]
const obj=new T.Object3D(),axis=new T.Vector3(0,1,0)
function group(name,p,y=0,a=0){
  const g=new T.Group()
  g.name=name;g.position.set(p.x,y,p.z);g.rotation.y=a
  return g
}
export class Kit {
  bins=new Map()
  add(key,color,p,height,x,y,z,r=0,tilt=0,light=false){
    obj.position.set(p.x,height,p.z)
    obj.scale.set(x,y,z)
    obj.rotation.set(tilt,r,0,'YXZ');obj.updateMatrix()
    const id=key+(light?'!':'')
    if(!this.bins.has(id))this.bins.set(id,[])
    this.bins.get(id).push([obj.matrix.clone(),color])
  }
  post(p,h,r,l,color,key='pipe'){this.add(key,color,p,h+l/2,r,l,r)}
  orb(p,y,r,c,sy=1,key='ball',light=false){this.add(key,c,p,y,r,sy*r,r,0,0,light)}
  box(p,h,x,y,z,c,r=0,k='box'){this.add(k,c,p,h,x,y,z,r)}
  beam(p,q,y1,y2,r,c,light=false){
    const v=new T.Vector3(q.x-p.x,y2-y1,q.z-p.z)
    this.add('pipe',c,lerp(p,q,.5),(y1+y2)/2,r,v.length(),r,0,0,light)
    const row=this.bins.get(light?'pipe!':'pipe').at(-1)
    obj.quaternion.setFromUnitVectors(axis,v.normalize());obj.updateMatrix();row[0].copy(obj.matrix)
  }
  star(p,h,r,color,a=0){
    for(let i=0;i<2;i++)this.add('gem',color,p,h,r*(i?1:.39),r*(i?.39:1.2),r*.35,a,0,true)
  }
  bake(parent,name){
    const g=group(name,{x:0,z:0})
    for(const [k,rows] of this.bins){
      const lit=k.endsWith('!'),m=new T.InstancedMesh(geo[k.replace('!','')],lit?glow:frost,rows.length)
      m.name=name+' • '+k
      rows.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,new T.Color(c))})
      m.castShadow=!lit&&!['disk','rock'].includes(k)
      m.receiveShadow=!lit
      m.computeBoundingSphere()
      g.add(m)
    }
    parent.add(g);return g
  }
}

function tree(k,p,h,i,pal){
  const a=rand()*TAU
  k.post(p,0,.089*h,.59*h,wood,'pot')
  if((i===7||i===2||i===3||i===6||i===8)&&rand()<.34){
    for(let j=0;j<3;j++){
      const u=.18+.21*j
      k.post(p,h*u,h*(.31-j*.05),h*.5,['#2a9281','#41b18a','#7eca87'][j],'cone')
    }
    if(i===6)k.star(p,h*1.11,.26,cream)
    return
  }
  const shade=pick([pal[4],pal[5],pal[4],'#73c885'])
  for(let j=0;j<5;j++){
    const u=a+j*1.56,t=shift(p,u,h*(j?.217:0)),r=(j?.241:.34)*h
    const y=h*(j?.61+rand()*.14:.875)
    if(j)k.beam(p,t,h*.27,y,h*.041,wood)
    k.orb(t,y,r,shade,1.07)
    for(let l=0;l<5;l++){
      const b=u+rand()*3-1.5,v=shift(t,b,r*.924)
      k.orb(v,y+rand()*r*.45,r*(.104+.04*rand()),l%2?pal[3]:cream,1,'bud')
    }
  }
}
function lamp(k,p,i,pal,size=1){
  const c=pal[2]
  k.post(p,0,.21,.32,c);k.post(p,.23,.077,size*2.07,c)
  k.post(p,size*1.86,.16,.19,gold,'pot')
  k.post(p,size*2,.31,.12,c,'pot')
  k.orb(p,size*2.36,.294,'#fff2af',1.2,'ball',true)
  k.post(p,size*2.59,.425,.367,i===1?pal[1]:c,'cone')
  k.star(p,size*3.03,.21,'#ffe881')
}
function islandGround(g,o){
  const {i,r}=o,pal=palettes[i],k=new Kit(),rim=new Kit()
  k.post(o,-.64,r,.61,pal[0],'disk')
  k.post(o,-.97,r-.22,.34,pal[2],'disk')
  k.post(o,-1.19,r-.52,.24,gold,'disk')
  k.post(o,-8.7,r-.78,7.56,pal[2],'rock')
  k.post(o,-.058,i===8?8.1:10.2,.061,['#b7dee9','#f2ba8f','#f5d5a8','#abdfa9','#ddc3f1','#96b5cc','#ffdfdf','#e2c993','#c0d8db'][i],'disk')
  const radius=i===8?7.2:7.35
  for(let j=0;j<2;j++)k.add('rim',j?white:pal[1],o,.008,radius-j*.36,radius-j*.36,.64,0,Math.PI/2)
  const spokes=sites.filter(s=>s.o===o)
  for(let j=0;j<(i===8?8:12);j++){
    const a=i===8?j*Math.PI/4:j<8?spokes[j].angle:[0,112.5,-112.5,180][j-8]*Math.PI/180+o.a
    if(!Number.isFinite(a))continue
    const bridge=i===8||j>=8
    const start=i===8?7.5:9.85,l=(bridge?r-.32:15)-start
    const p=shift(o,a,start+l/2),w=bridge?4.21:2.94
    k.box(p,-.027+(bridge?.001:0),w,.055,l+.22,'#f6d1a3',a)
    for(let b=-1;b<=1;b+=2)k.box(shift(p,a+b*Math.PI/2,w*.5),.006+(bridge?.006:0),.15,.065,l,cream,a)
    for(let t=0;t<l-.4;t+=.82){
      const m=shift(o,a,start+t+.34)
      if(dist(m,o)<10.3&&i!==8)continue
      k.box(m,.005+(bridge?.004:0),w-.36,.02,.738,pick(['#f7d6aa','#f3c999','#ffdfb4']),a,'bun')
    }
  }
  for(let j=0;j<54;j++){
    const a=TAU*j/54
    const p=shift(o,a,r*.925)
    rim.add('rock',pick(['#60527b','#514e79',pal[2]]),p,-3.07,2.18,3.85+rand()*2,1.8,a)
    rim.orb(shift(o,a,r-.67),-.65,1.15,pal[0],.58,'bud')
    if(j%13===4){
      for(let v=-2;v<=2;v++){
        const c=shift(shift(o,a,r+.12),a+Math.PI/2,v*.39)
        rim.orb(c,-.49,.45,'#98efff',1.15)
        rim.post(c,-15+v*.48,.218,14.5-v*.48,v%2?'#44ceef':'#80effa')
      }
    }
    if(i===8)continue
    const angle=a+o.a
    if([0,112.5,-112.5,180].some(b=>cos(a-b*Math.PI/180)>.979))continue
    const pos=shift(o,angle,20.42+rand()*1.67)
    if(j%3!==2){
      const h=rand()*3.18+2.73
      tree(k,pos,h,i,pal);solid.push({...pos,r:.63})
    }
    k.orb(shift(o,angle,r-1),.26,1.07,pick(['#51b578','#5eb990',pal[4]]),.78,'bud')
  }
  const pond=i===3
  for(let j=0;j<8;j++){
    const a=o.a+j*TAU/8,p=shift(o,a+.39,i===8?11:5.25)
    if(i===8)lamp(k,p,i,pal)
    else{
      const q=shift(o,a+.22,4.92)
      k.orb(q,.044,.49,pond?'#5de1ed':pal[4],.22)
      for(let v=0;v<4;v++)k.orb(shift(q,v*TAU/4,.21),.16,.095,v%2?cream:pal[3],.75,'bud')
    }
  }
  for(let j=0;j<140;j++){
    const a=rand()*TAU,r0=(i===8?8.6:10.5)+rand()*(i===8?4.55:11.9)
    const p=shift(o,a,r0)
    if(roads.some(l=>(l.i===i||l.j===i)&&Math.abs((p.x-o.x)*l.dz-(p.z-o.z)*l.dx)<2.56))continue
    if(spokes.some(s=>cos(s.angle-a)>.984))continue
    if(j%3===0)k.orb(p,.17,.34+rand()*.52,pick(['#62b271',pal[5],'#89c964']),.78,'bud')
    for(let u=0;u<3;u++){
      const q=shift(p,rand()*TAU,rand()*.77)
      k.orb(q,.175,.114,'#589e62',1.4,'bud')
      k.orb(q,.321,.14,pick(['#ffed87',white,pal[4]]),.95,'bud')
    }
  }
  for(const s of spokes){
    const a=s.angle
    const p=shift(s.pos,a+Math.PI/2,2.73)
    const q=shift(s.pos,a-Math.PI/2,2.74)
    for(const v of [p,q]){
      k.orb(v,.44,.86,'#57ad68',1.07,'bud')
      for(let j=0;j<7;j++)k.orb(shift(v,j*.89,.54),.94,.159,j%3?pal[4]:cream,1,'bud')
    }
    const c=shift(s.home,a+Math.PI/2,1.99)
    lamp(k,c,i,pal)
    solid.push({...c,r:.46})
    // A strand of sugar lights from each porch to its companion lamp.
    for(let j=0;j<2;j++){
      const t=shift(s.pos,a+(j?1:-1)*Math.PI/2,1.96)
      const end=shift(t,a,-2.07)
      let prev=end,y=3.43
      for(let l=1;l<=7;l++){
        const m=l/7,cur=lerp(end,c,m),h=3.43-.56*m-1.54*m*(1-m)
        k.beam(prev,cur,y,h,.019,brown)
        if(l<7)k.orb(cur,h-.089,.086,l%2?cream:'#ffcb6e',1.19,'ball',true)
        prev=cur;y=h
      }
    }
  }
  if(i===8){
    k.post(o,0,2.22,.51,pal[2],'disk')
    k.post(o,.5,2.12,.14,gold,'disk')
    k.post(o,.64,1.84,.31,'#61d3df','disk')
    k.orb(o,2.7,1.23,'#518fdf')
    k.star(o,4.65,.78,'#fff194')
    for(let j=0;j<3;j++)k.add('rim',gold,o,2.7,1.78,1.78,1.78,j*1.2,Math.PI/2+j*.44)
    for(let j=0;j<8;j++){
      const p=shift(o,j*TAU/8,4.63)
      k.orb(p,.05,.68,palettes[j][1],.17)
      k.orb(p,.077,.45,cream,.24)
    }
  }
  rim.bake(g,'Cliffs and falls')
  k.bake(g,'Gardens and plaza')
}
function makeRoad(r){
  const k=new Kit(),groupNode=group('Starlight bridge '+r.i+' to '+r.j,{x:0,z:0})
  const steps=Math.ceil(r.l/.72)
  const n=Math.ceil(r.l/3)
  const y=t=>.68*sin(Math.PI*t)**2
  for(let j=0;j<steps;j++){
    const t=(j+.5)/steps,p=lerp(r.p,r.q,t)
    const shade=r.j===8?['#68bade','#7accdf']:['#dfa06b','#edae78']
    const slope=Math.atan(.68*Math.PI*sin(2*Math.PI*t)/r.l)
    k.add('box',shade[j%2],p,y(t)-.15,4.7,.31,r.l/steps+.02,r.yaw,-slope)
  }
  for(let dir of [-1,1]){
    const get=t=>shift(lerp(r.p,r.q,t),r.yaw+dir*Math.PI/2,2.22)
    for(let j=0;j<=n;j++){
      const t=j/n,p=get(t)
      k.post(p,y(t)-.48,.126,1.5,'#40537b')
      k.post(p,y(t)+.92,.19,.23,gold,'pot')
      k.orb(p,y(t)+1.22,.16,cream,1,'ball',true)
      if(j%4===0)k.star(p,y(t)+1.63,.276,'#ffeb76',r.yaw)
      if(j===n)continue
      const q=get((j+1)/n)
      for(const [h,c] of [[-.33,'#334e76'],[.51,gold],[.928,'#bd6558']])k.beam(p,q,y(t)+h,y((j+1)/n)+h,h<0?.184:.066,c)
    }
  }
  k.bake(groupNode,'Promenade')
  return groupNode
}
function stall(s){
  const i=s.i, a=s.angle, pal=palettes[i], g=group('Atelier '+s.num,s.bench,0,a+Math.PI)
  const k=new Kit(),q={x:0,z:0}
  k.box(q,.34,1.15,.67,.73,pal[2],0,'bun')
  k.box(q,.72,1.31,.147,.87,cream,0,'bun')
  k.box(q,.35,.96,.39,.75,pal[1],0,'bun')
  k.star({x:0,z:.4},.35,.15,pal[3])
  for(const j of [-1,1])k.post({x:j*.45,z:.318},0,.073,.706,gold)
  const {num:n}=s
  if([17,18,21,22,23].includes(n)){
    k.post(q,.793,.434,.041,white)
    for(let u=0;u<3;u++)k.post(q,.83+u*.114,.34-u*.046,.122,u%2?cream:pal[1])
    k.orb(q,1.23,.139,'#f42946')
  }else if([16,19,20,24,26,28,31,40,53].includes(n)){
    k.post(q,.78,.35,.36,pal[4],'pot');k.post(q,1.137,.327,.024,n===20?gold:'#6bcfd6')
    k.beam({x:.06,z:0},{x:.29,z:.04},1.07,1.59,.038,brown)
    for(let l=0;l<3;l++)k.orb({x:-.13+l*.11,z:.05},1.22+l*.14,.07,'#c2f7ff',1.1,'ball',true)
  }else if([15,25,27,29,30,32,37,43,48,55].includes(n)){
    k.post(q,.78,.345,.32,'#de8964','pot')
    for(let l=-1;l<=1;l++){
      const t={x:l*.23,z:.06}
      k.beam(q,t,1,1.52-Math.abs(l)*.17,.038,'#51b96e')
      k.orb(t,1.52-Math.abs(l)*.17,.165,l?pal[3]:pal[4],.99,'bud')
    }
  }else if([10,13,14,35,44,49,50,51,52,54,56,57,58,59,60,61,63,64].includes(n)){
    for(let l=0;l<4;l++)k.box(q,.87+.129*l,.76,.12,.49,[pal[4],gold,pal[2],pal[1]][l],l*.139,'bun')
    k.orb({x:.145,z:0},1.491,.185,gold,.99,'ball',true)
  }else{
    k.post(q,.797,.373,.08,pal[1]);k.add('band',gold,q,1.31,.436,.436,.436)
    k.star(q,1.31,.26,pal[3])
  }
  k.bake(g,'Tools')
  return g
}
export function landscape(scene,bakery){
  const chunks=[],buildings=[],bridges=[]
  for(const o of islands){
    const g=group(o.i===8?'星屿观星台':PACK.tribes[o.i].habitat,{x:0,z:0})
    scene.add(g)
    islandGround(g,o)
    if(o.i<8){
      const mark=o.i===2&&bakery?bakery:landmark(o.i)
      mark.position.set(o.x,.018,o.z)
      mark.rotation.y=o.a
      mark.traverse(c=>{if(c.isMesh){c.castShadow=true;c.receiveShadow=true}})
      g.add(mark)
      buildings.push({g:mark,p:o,r:3.7,h:8})
    }
    for(const s of sites.filter(s=>s.o===o)){
      const h=house(s.num)
      h.position.set(s.pos.x,0,s.pos.z)
      h.rotation.y=s.angle+Math.PI
      h.traverse(c=>{if(c.isMesh){c.castShadow=true;c.receiveShadow=true}})
      g.add(h);buildings.push({g:h,p:s.pos,r:2.89,h:5.1})
      s.store=stall(s)
      g.add(s.store)
    }
    chunks.push({g,p:o})
  }
  for(const r of roads){
    const g=makeRoad(r)
    bridges.push({g,r})
    scene.add(g)
  }
  return {chunks,buildings,bridges}
}