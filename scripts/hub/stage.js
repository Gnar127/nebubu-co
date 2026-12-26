import * as T from 'three'
import {mascot} from './mascot.js'
import {makeCat,poseCat} from '../../games/star-isles/cast.js'
import {house,landmark} from '../../games/star-isles/houses.js'
const $=id=>document.getElementById(id)
const {sin,cos,PI}=Math, TAU=2*PI
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=T.MathUtils.clamp
const shared={dx:0,dy:0}
window.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){
    shared.dx=clamp((e.clientX/innerWidth-.64)*2,-1,1)
    shared.dy=clamp(e.clientY/innerHeight*2-1,-1,1)
  }
})
function bgLight(scene,power){
  const key=new T.DirectionalLight(0xffeed7,2.3*power),rim=new T.DirectionalLight(0xffdcf1,2.5*power)
  key.position.set(-4,6,4);rim.position.set(3,2,-4)
  scene.add(key,rim,new T.HemisphereLight(0xeefaff,0xe8cde9,1.85*power))
}
function stage(slot,create,diameter){
  const canvas=slot.querySelector('canvas')
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
  if(!context){
    canvas.tabIndex=-1
    if(slot.id==='actor')document.dispatchEvent(new Event('nebubustatic'))
    return
  }
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
  const scene=new T.Scene(),cam=new T.OrthographicCamera()
  let visible=true,quality=1,t=0,then=0,drag=null,base=0,moved=false,frame=0,slow=0
  const controls={yaw:0,vel:0,pitch:0,dirty:true,active:false}
  const refresh=()=>{controls.dirty=true}
  function resize(){
    const w=slot.clientWidth,h=slot.clientHeight
    if(!w||!h)return
    const ratio=Math.min(Math.max(devicePixelRatio,1.2),2,Math.sqrt(1470000/(w*h)))*quality
    renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)
    const d=diameter/2
    Object.assign(cam,{left:-d*w/h,right:d*w/h,top:d,bottom:-d,near:.01,far:320})
    cam.updateProjectionMatrix();refresh()
  }
  resize()
  const content=create(scene,cam,controls)
  new ResizeObserver(resize).observe(slot)
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh()})
  io.observe(slot)
  function action(){content.tap();refresh()}
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return
    drag={x:e.clientX,y:e.clientY,prior:e.clientX};base=controls.yaw;moved=false
    controls.active=true;controls.vel=0
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove',e=>{
    if(!drag||!e.isPrimary)return
    if(Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)>6)moved=true
    if(moved){
      controls.vel=clamp((e.clientX-drag.prior)*.005,-.11,.11)
      controls.yaw=base+(e.clientX-drag.x)*5.9/canvas.clientWidth
      controls.pitch=clamp((e.clientY-drag.y)*.0035,-.31,.33)
      drag.prior=e.clientX;refresh()
    }
  })
  function end(e){
    if(!drag||!e.isPrimary)return
    drag=null;controls.active=false;refresh()
    if(e.type==='pointerup'&&!moved)action()
  }
  canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end)
  canvas.addEventListener('keydown',e=>{
    const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
    if(step){controls.yaw+=step*.45;refresh();e.preventDefault()}
    if(e.key==='Enter'||e.key===' '){action();e.preventDefault()}
    if(e.key==='Home'){controls.yaw=0;refresh();e.preventDefault()}
  })
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();slot.classList.remove('ready')})
  canvas.addEventListener('webglcontextrestored',()=>{refresh()})
  reduce.addEventListener?.('change',refresh)
  function update(now){
    requestAnimationFrame(update)
    if(!visible||document.hidden||document.querySelector('dialog[open]')){then=now;return}
    const calm=reduce.matches
    if(calm&&!controls.dirty)return
    const dt=Math.min(.066,(now-then)*.001)
    if(!controls.dirty&&dt<1/61)return
    then=now
    if(!calm)t+=dt
    if(!drag&&!calm){
      controls.yaw+=controls.vel*dt*60
      controls.vel*=Math.exp(-dt*6)
      controls.pitch*=Math.exp(-dt*5)
    }
    content.update(t,dt,calm)
    renderer.render(scene,cam)
    controls.dirty=false
    if(!slot.classList.contains('ready'))slot.classList.add('ready')
    if(++frame>8&&dt>.05&&++slow>14&&quality>.69){quality*=.8;resize();slow=0}
    else if(dt<.035)slow=Math.max(0,slow-1)
  }
  requestAnimationFrame(update)
  return content
}
function sparkShape(){
  const g=new T.Shape()
  g.moveTo(0,1.01)
  g.bezierCurveTo(.24,1.01,.18,.27,.81,.19)
  g.bezierCurveTo(1.1,.13,1.1,-.13,.81,-.19)
  g.bezierCurveTo(.18,-.27,.24,-1.01,0,-1.01)
  g.bezierCurveTo(-.24,-1.01,-.18,-.27,-.81,-.19)
  g.bezierCurveTo(-1.1,-.13,-1.1,.13,-.81,.19)
  g.bezierCurveTo(-.18,.27,-.24,1.01,0,1.01)
  const geo=new T.ExtrudeGeometry(g,{depth:.22,bevelEnabled:true,bevelThickness:.16,bevelSize:.075,bevelSegments:5,curveSegments:7})
  geo.center();return geo
}
function welcome(scene,cam,ctrl){
  cam.position.z=12;bgLight(scene,1)
  const rig=mascot(),wrap=new T.Group(),extras=new Map(),stars=[]
  scene.add(wrap);wrap.add(rig.actor)
  const pieces=sparkShape()
  const yellow=new T.MeshStandardMaterial({color:0xffb50b,roughness:.305,emissive:0xff9809,emissiveIntensity:.23})
  const pearl=new T.MeshStandardMaterial({color:0xfff8dc,roughness:.25})
  for(const [x,y,z,r,a,c] of [[-1.94,1.43,-.2,.173,-.23,0],[1.44,1.52,-.34,.115,.05,1],[1.79,-1.28,1,.214,-.15,0],[-1.78,-1.23,0,.089,.18,1],[1.98,.926,0,.062,.21,0],[-2.09,1.03,.2,.071,.12,1]]){
    const mesh=new T.Mesh(pieces,c?pearl:yellow)
    scene.add(mesh);mesh.scale.set(r,r*1.21,r);stars.push({mesh,x,y,z,r,a})
  }
  let last=-15,mode=0,n=0,time=0,dx=0,dy=0
  const dust=[]
  for(let i=0;i<19;i++){
    const d=new T.Mesh(pieces,i%3?yellow:pearl);d.visible=false;scene.add(d);dust.push(d)
  }
  function act(){
    mode=mode%3+1;last=time;ctrl.dirty=true
    document.dispatchEvent(new CustomEvent('nebubuhello',{detail:mode}))
  }
  function change(to){
    if(to===n){ctrl.yaw=0;act();return}
    n=to
    wrap.clear()
    if(!to)wrap.add(rig.actor)
    else{
      if(!extras.has(to)){
        const o=makeCat(to,true),m=new T.Group()
        const bounds=new T.Box3().setFromObject(o,true)
        const fit=3.5/(bounds.max.y-bounds.min.y)
        o.scale.setScalar(fit)
        o.position.y=-1.75-bounds.min.y*fit;m.add(o)
        // Keep a small wardrobe in memory on phones, even after many rolls.
        if(extras.size>=5){
          const first=extras.keys().next().value
          extras.get(first).traverse(child=>{if(child.isMesh)child.geometry.dispose()})
          extras.delete(first)
        }
        extras.set(to,m)
      }
      wrap.add(extras.get(to))
    }
    ctrl.pitch=ctrl.vel=ctrl.yaw=0;act()
  }
  document.addEventListener('nebubuswap',e=>change(e.detail))
  return {tap:act,update(t,dt,calm){
    time=t
    const since=t-last,act=calm||since>1.16?0:sin(PI*since/1.16)
    dx+=(shared.dx-dx)*.122;dy+=(shared.dy-dy)*.122
    if(!ctrl.active&&!calm&&Math.abs(ctrl.vel)<.011){
      const rest=Math.round(ctrl.yaw/TAU)*TAU
      ctrl.yaw+=(rest-ctrl.yaw)*(1-Math.exp(-1.5*dt))
    }
    wrap.rotation.set(ctrl.pitch+.028*dy,ctrl.yaw-.235+.046*dx+.026*sin(t*1.6)+(mode===3&&act?TAU*(1-cos(PI*since/1.16))*.5:0),.018*sin(t*1.87))
    wrap.position.set(n?.074:-.108,.075*sin(t*2.08)+act*(n?.045:.149),0)
    if(!n)rig.pose(t,dx,dy,act,mode)
    else{
      const beat=t%6.6
      const wave=T.MathUtils.smoothstep(Math.min(beat,2.4-beat),0,.54)
      poseCat(extras.get(n).children[0],t,false,'wave',false,Math.max(wave,act))
    }
    stars.forEach(({mesh,x,y,z,a},i)=>{
      mesh.position.set(x+.074*sin(t+i)+dx*.14,y+.09*sin(t*1.85+i)+dy*.096,z)
      mesh.rotation.set(.09,.31*sin(t+i)+a*.8,a+.19*cos(t+i))
    })
    dust.forEach((d,i)=>{
      d.visible=act>.008
      if(!d.visible)return
      const a=i*2.4,r=1+(1.35+i%3*.31)*(1-(1-since/1.16)**3)
      d.position.set(r*cos(a),r*sin(a),1.5)
      d.rotation.z=a+t*2;d.scale.setScalar((.034+.025*(i%3))*act)
    })
  }}
}

if(document.querySelector('#actor'))try{stage($('actor'),welcome,5.13)}catch(e){document.dispatchEvent(new Event('nebubustatic'));console.warn('3D unavailable',e)}

// The atlas uses the same eight landmarks and all 64 individual homes as Star Isles.
// Larger landmarks and shorter streets make the miniature readable at phone sizes.
function buildIsle(i){
  const all=new T.Group()
  const land=[0x78d9e6,0x87c774,0xf9a4ae,0x6ed79b,0xb998e2,0x7dc9bf,0xbfc6ff,0x8edabb][i]
  const trim=[0x337cce,0xde4037,0xec5963,0x139f91,0x7f5ad6,0x3760cd,0x9966ce,0x4774b2][i]
  const g=new T.IcosahedronGeometry(1,1)
  const mat=new T.MeshStandardMaterial({roughness:.72})
  const spheres=[]
  function bead(x,y,z,w,h,d,color){
    const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion(),new T.Vector3(w,h,d))
    spheres.push([m,color])
  }
  function layer(top,base,h,y,c){
    const m=new T.Mesh(new T.CylinderGeometry(top,base,h,80),new T.MeshStandardMaterial({color:c}))
    m.position.y=y;all.add(m)
  }
  layer(14,12.97,1.5,-1.48,trim)
  layer(14.27,14,.3,-.835,0xfcc359)
  layer(14.4,14.32,.79,-.44,land)
  layer(12.1,12.1,.081,-.035,0xffe3bc)
  layer(7.67,7.67,.083,-.013,land)
  layer(7.49,7.49,.075,.013,0xffcd83)
  layer(7.22,7.22,.091,.034,0xffefcb)
  const b=landmark(i)
  b.scale.setScalar(1.58);all.add(b)
  for(let j=0;j<8;j++){
    const a=(j+.5)*TAU/8,s=sin(a),c=cos(a)
    const h=house(i*8+j+1);h.position.set(10.16*s,0,10.16*c)
    h.rotation.y=a+(c>0?0:PI);h.scale.setScalar(.946)
    all.add(h)
    for(let k=-1;k<=1;k++){
      const ang=j*PI/4+k*.079,x=sin(ang)*(11.45+k*1.42),z=cos(ang)*(11.45+k*1.42)
      const r=k!==0?1.22:1.65,y=k===0?2.83:1.77
      bead(x,y*.5,z,.244,y*.52,.238,0x9d5947)
      bead(x,y,z,r,r*1.18,r,k%2===0?trim:j%2?0x73c855:0x39be9c)
      for(let l=0;l<6;l++){
        const t=l*PI/3
        bead(x+.82*r*sin(t),y+.48*r,z+.82*r*cos(t),.222,.24,.24,l%2?0xffed95:0xfff7cb)
      }
    }
  }
  for(let j=0;j<72;j++){
    const a=j*TAU/72,s=sin(a),c=cos(a)
    bead(s*13.67,.05,c*13.67,.86,.68+.36*sin(a*11),.88,j%4?land:0x92d071)
    if(j%2===0)bead(s*13.86,.79,c*13.86,.257,.291,.257,j%3?0xffefc8:0xffc218)
    if(j%3===0){
      const r=(j%5)*.35+2
      bead(s*10.9,-2,c*10.9,2.03,r,1.89,[0x3a85c3,0x7086dc,0x95b3ed,0x4979bc][j%4])
    }
    if(j%12===1){
      for(let k=-1;k<=1;k++)bead(s*(14.16+.13*cos(k))+.36*k*c,-1.73,c*(14.16+.13*cos(k))-.36*k*s,.308,k===0?3.8:2.68,.29,k?0x52c4ff:0xa6ebfb)
    }
  }
  for(let j=0;j<14;j++){
    const a=j*TAU/14
    bead(7*sin(a),-4,7*cos(a),4,2+sin(a),4,j%2?0x91bcf4:0x729cdc)
  }
  bead(0,-4.42,0,6,3.17,6,0x7cb7f6)
  const m=new T.InstancedMesh(g,mat,spheres.length)
  spheres.forEach(([matrix,c],j)=>{m.setMatrixAt(j,matrix);m.setColorAt(j,new T.Color(c))})
  all.add(m)
  return all
}
function atlas(scene,cam,ctrl){
  bgLight(scene,.969)
  const cache=new Map()
  let index=-1,now=0,selected=-2,obj,close=false
  function show(i){
    if(i===index)return
    if(obj)scene.remove(obj)
    index=i
    if(!cache.has(i)){
      if(cache.size>=3){
        const old=cache.keys().next().value
        cache.get(old).traverse(child=>{
          if(child.isInstancedMesh)child.dispose()
          child.geometry?.dispose()
          if(child.material&&!child.material.vertexColors)child.material.dispose()
        })
        cache.delete(old)
      }
      cache.set(i,buildIsle(i))
    }
    obj=cache.get(i);scene.add(obj)
    ctrl.yaw=0;ctrl.pitch=0;ctrl.dirty=true;ctrl.vel=0;close=false
    selected=now
  }
  show(+$('planet').dataset.island)
  document.addEventListener('nebubuisle',e=>show(e.detail))
  cam.position.set(0,34,55);cam.lookAt(0,2,0)
  return {tap(){close=!close},update(t,dt,calm){
    now=t
    const progress=calm?1:1-Math.pow(1-clamp((t-selected)*1.67,0,1),3)
    obj.rotation.y=ctrl.yaw+sin(t*.328)*.286+.106+.89*(1-progress)
    obj.rotation.x=ctrl.pitch
    obj.position.y=sin(t*1.78)*.26
    obj.scale.setScalar((.86+.14*progress)*(close?1.21:1))
    const goal=close?1.085:1
    if(Math.abs(cam.zoom-goal)>.0001){
      cam.zoom+=(goal-cam.zoom)*(calm?1:1-Math.exp(-dt*7))
      cam.updateProjectionMatrix()
    }
  }}
}
const observe=new IntersectionObserver(([e])=>{
  if(!e.isIntersecting)return
  observe.disconnect()
  try{stage($('planet'),atlas,26.8)}catch(e){console.warn('Island preview unavailable',e)}
},{rootMargin:'100px'})
if($('planet'))observe.observe($('planet'))
