import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {islands,ports,sites,nearIsland,shift,lerp,dist,route,valid,floor,TAU,sin,cos,clamp} from './routes.js'
import {mascot} from '../../scripts/hub/mascot.js'
import {makeCat,poseCat,catScale} from './cast.js'
import {landscape} from './landscape.js'
import {firmament} from './sky.js'
import {life} from './life.js'
import {keepsakes} from './gifts.js'
import {festivals} from './festivals.js'
import {rendezvous} from './neighbors.js'

const toward=(a,b,k)=>a+Math.atan2(sin(b-a),cos(b-a))*k
const at=(q,v)=>{q.x=v.x;q.z=v.z}
const aTo=(p,q)=>Math.atan2(q.x-p.x,q.z-p.z)
export function phase(hour){
  return hour<5?'夜深':hour<9?'清晨':hour<16?'白昼':hour<19?'黄昏':hour<21?'灯会':'星夜'
}
function routine(s,h){
  const hour=(h+24-(s.num*17%23)/55)%24
  const nocturnal=[4,8,13,14,20,26,33,35,42,49,52,53,55,56,60].includes(s.num)
  if(hour>=19&&hour<20.62)return 'festival'
  if(hour<5||hour>=22)return nocturnal?'evening':'sleep'
  if(hour<8.33)return 'morning'
  if(hour>17)return 'evening'
  if(hour>=12&&hour<=13.24)return 'lunch'
  return 'doing'
}
function locationAt(s,key){
  switch(key){
    case 'sleep':case 'morning': return s.home
    case 'festival': case 'lunch':return s.dusk
    case 'evening':return s.j%2===0?s.gate:s.work
    default:return s.work
  }
}
function stepRoute(pos,path,amount){
  let a
  while(path.length&&amount>0){
    const target=path[0],d=dist(pos,target)
    if(d>.01)a=aTo(pos,target)
    if(d>amount){at(pos,lerp(pos,target,amount/d));break}
    at(pos,path.shift());amount-=d
  }
  return a
}
async function cake(){
  if(!window.DecompressionStream)return null
  const bytes=Uint8Array.from(atob(PACK.bakery),s=>s.charCodeAt(0))
  const source=new Response(bytes).body.pipeThrough(new DecompressionStream('gzip'))
  const {scene}=await new GLTFLoader().parseAsync(await new Response(source).arrayBuffer(),'')
  scene.name='Nebubu • the original patisserie'
  scene.traverse(o=>{
    if(!o.isMesh)return
    if(o.material.transparent)o.material.depthWrite=false
    if(o.material.emissiveIntensity>1)o.material.emissiveIntensity=.55
  })
  return scene
}
export async function createWorld(canvas,state,hooks){
  const touch=matchMedia('(pointer:coarse), (max-width:760px)').matches
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.08,440)
  const {chunks,bridges,buildings}=landscape(scene,await cake())
  const setSky=firmament(scene,renderer)
  const updateFete=festivals(scene)
  const gifts=keepsakes(scene,state)
  const catGroup=new T.Group();catGroup.name='Residents';scene.add(catGroup)
  const shadowTex=document.createElement('canvas');shadowTex.width=shadowTex.height=96
  const ctx=shadowTex.getContext('2d'),grad=ctx.createRadialGradient(48,48,0,48,48,48)
  grad.addColorStop(0,'#692626aa');grad.addColorStop(.46,'#59204568');grad.addColorStop(1,'#53382a00')
  ctx.fillStyle=grad;ctx.fillRect(0,0,96,96)
  const blobMaterial=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadowTex),transparent:true,depthWrite:false})
  const disk=new T.PlaneGeometry(1,1)
  const traveller=mascot(true)
  function actor(n,p){
    const m=new T.Group()
    if(!n)m.add(traveller.actor)
    m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=false}})
    m.userData.num=n
    m.position.set(p.x,.025,p.z)
    const shadow=new T.Mesh(disk,blobMaterial)
    shadow.rotation.x=-Math.PI/2;shadow.scale.setScalar(1.82*catScale[n])
    catGroup.add(m,shadow)
    return {m,pos:m.position,shadow,n,path:[],action:'idle',status:'',key:'',talkUntil:0}
  }
  const player=actor(0,ports[state.island])
  const npcs=sites.map(s=>{
    const c=actor(s.num,locationAt(s,routine(s,state.hour)))
    c.s=s;c.m.rotation.y=s.angle
    return c
  })
  const pointer=new T.Mesh(new T.RingGeometry(.38,.46,30),new T.MeshBasicMaterial({color:0xffffd6,side:T.DoubleSide}))
  pointer.rotation.x=-Math.PI/2;pointer.visible=false;scene.add(pointer)
  const ray=new T.Raycaster(),up=new T.Vector3(0,1,0),ground=new T.Plane(up,0)
  const pos=player.pos
  let yaw=islands[state.island].a,pitch=.214,zoom=9.35,air=0,v=0,joy={x:0,y:0},keys=new Set(),tap=null
  let flying=false,lift=0,follow=0,elapsed=0,last=0,quality=1,frame=0,prevTick=0,nearest=0,photo=false,dialogNpc=0
  const target=new T.Vector3(),look=new T.Vector3(),temp=new T.Vector3()
  // Dialogue uses a separate lens. The walking camera and its controls never
  // inherit the portrait's yaw, distance or crop when the conversation ends.
  const portraitCamera=new T.PerspectiveCamera(36,1,.08,440)
  const studio=new T.Scene()
  const fill=new T.HemisphereLight(0xfff7ee,0xffdfda,1.77)
  const keyLight=new T.DirectionalLight(0xffefd5,2.04)
  const edgeLight=new T.DirectionalLight(0xbce8ff,1.58)
  studio.add(fill,keyLight,edgeLight)
  const backdrop=new T.WebGLRenderTarget(1,1,{minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true})
  const background=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{image:{value:backdrop.texture},softness:{value:0}},
    vertexShader:'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader:`varying vec2 coord;uniform sampler2D image;uniform float softness;
      void main(){
        vec2 r=vec2(softness)/vec2(textureSize(image,0));
        vec3 c=(textureLod(image,coord+r,softness).rgb+textureLod(image,coord-r,softness).rgb+
                textureLod(image,coord+r*vec2(-1.,1.),softness).rgb+
                textureLod(image,coord+r*vec2(1.,-1.),softness).rgb)*.25;
        float edge=smoothstep(.12,.77,length(coord-vec2(.54,.63)));
        c*=1.-softness*(.022+.087*edge);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
    depthWrite:false,depthTest:false
  }))
  background.renderOrder=-10;background.frustumCulled=false
  // A contact shadow under the paws stays sharp while the street behind softens.
  const contact=new T.Mesh(disk,blobMaterial.clone())
  contact.rotation.x=-Math.PI/2
  contact.material.depthWrite=false
  studio.add(background,contact)
  const subject=new T.Vector3(),eye=new T.Vector3()
  const quiet=matchMedia('(prefers-reduced-motion: reduce)')
  let shot=null
  function resize(){
    const w=innerWidth,h=innerHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio,touch?1.38:1.65,Math.sqrt((touch?1280000:2380000)/(w*h)))*quality)
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    camera.fov=camera.aspect<.9?60:48
    camera.updateProjectionMatrix()
    if(shot){shot.cached=false;shot.space=undefined}
  }
  resize();addEventListener('resize',resize)
  const wake=new T.Group()
  const vane=new T.OctahedronGeometry(1)
  const material=new T.MeshBasicMaterial({color:0xacf8ff})
  for(let i=0;i<18;i++)wake.add(new T.Mesh(vane,material))
  scene.add(wake)
  function landing(p){
    if(valid(p))return p
    for(let r=.5;r<9;r+=.5)for(let j=0;j<24;j++){
      const q=shift(p,j*TAU/24,r)
      if(valid(q))return q
    }
    return null
  }
  function flight(landAt=null,force=false){
    if(hooks.paused())return
    if(flying){
      let p=landing(landAt||pos)
      if(!p&&!force){hooks.message('这里是云海，飞到岛屿或星桥上方再落地吧');return}
      p??=ports[nearIsland(pos).i]
      at(pos,p);pos.y=floor(pos)+.026
      pitch=.28;zoom=9.35
    }else{
      pitch=.64;zoom=16
      wake.children.forEach(m=>m.position.copy(pos))
    }
    stop();flying=!flying;air=v=0
    hooks.flip(flying);hooks.chirp(flying?830:465)
  }
  let finalView=null
  function stop(){
    finalView=null;follow=0;player.path.length=0;pointer.visible=false
  }
  function go(q,id=0,view=null){
    if(flying)flight(null,true)
    const path=route(pos,q)
    if(!path.length){hooks.message('这里走不到，换条路试试');return false}
    player.path=path;follow=id;finalView=view
    pointer.position.set(q.x,floor(q)+.087,q.z);pointer.visible=true
    return true
  }
  function travel(i){
    if(flying)flight(null,true)
    stop();air=v=lift=0
    at(pos,ports[i]);pos.y=.024;yaw=islands[i].a;player.m.rotation.y=yaw
    pitch=.214;zoom=9.35;renderer.shadowMap.needsUpdate=true
    state.island=i;hooks.arrive(i)
  }
  function visit(n,fast=false){
    if(flying)flight(null,true)
    const c=npcs[n-1]
    if(fast&&nearIsland(pos).i!==c.s.i)travel(c.s.i)
    if(dist(pos,c.pos)<3.2){hooks.meet(n);return}
    go(c.pos.clone(),n)
  }
  function jump(){if(!flying&&air<=0&&!hooks.paused()){v=6.2;hooks.chirp(530)}}
  function setHour(h){
    state.hour=h
    for(const c of npcs){
      at(c.pos,locationAt(c.s,routine(c.s,h)));c.key='';c.path=[]
    }
    if(follow)visit(follow)
  }
  function castTap(x,y){
    ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},camera)
    if(flying){
      const dest=ray.ray.intersectPlane(ground,temp)
      if(dest)flight(dest)
      return
    }
    let best=Infinity,pick=null
    for(const c of npcs){
      if(!c.m.visible)continue
      const d=ray.ray.intersectSphere(new T.Sphere(temp.copy(c.pos).addScaledVector(up,catScale[c.n]*.98),.92*catScale[c.n]),look)
      if(d&&d.distanceTo(camera.position)<best){best=d.distanceTo(camera.position);pick=c}
    }
    const p=ray.ray.intersectPlane(ground,temp)
    if(pick&&(!p||best<p.distanceTo(camera.position)+.6)){visit(pick.n);return}
    if(!p)return
    if(valid(p)){go(p.clone());return}
    for(const s of sites)if(dist(s.pos,p)<3.6){go(s.gate);return}
    for(let i=.5;i<4;i+=.5){
      const q=shift(p,aTo(p,pos),i)
      if(valid(q)){go(q);return}
    }
  }
  const pointers=new Map()
  let span=0
  const gesture=()=>{
    const a=[...pointers.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)
  }
  canvas.addEventListener('pointerdown',e=>{
    if(hooks.paused())return
    finalView=null
    canvas.setPointerCapture(e.pointerId)
    const p={x:e.clientX,y:e.clientY}
    pointers.set(e.pointerId,p)
    if(pointers.size>1){span=gesture();tap=null}else tap=p
  })
  canvas.addEventListener('pointermove',e=>{
    const p=pointers.get(e.pointerId)
    if(!p)return
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
    if(pointers.size>1){
      const n=gesture();zoom=clamp(zoom+(span-n)*.056,4.6,32);span=n;return
    }
    if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>6)tap=null
    if(!tap){yaw-=(e.clientX-p.x)*.006;pitch=clamp(pitch+(e.clientY-p.y)*.004,-.058,1.22)}
  })
  canvas.addEventListener('pointerup',e=>{
    if(tap&&!hooks.paused())castTap(e.clientX,e.clientY)
    tap=null;pointers.delete(e.pointerId)
  })
  canvas.addEventListener('pointercancel',e=>{tap=null;pointers.delete(e.pointerId)})
  canvas.addEventListener('wheel',e=>{
    if(hooks.paused())return
    e.preventDefault();zoom=clamp(zoom+e.deltaY*.008,4.6,32)
  },{passive:false})
  canvas.oncontextmenu=e=>e.preventDefault()
  const stick=document.querySelector('#stick')
  let stickId
  function steer(e){
    if(e.pointerId!==stickId)return
    const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,m=Math.max(r.width*.31,Math.hypot(x,y))
    joy.x=x/m;joy.y=y/m
    stick.firstElementChild.style.transform='translate('+(joy.x*30)+'px,'+(joy.y*30)+'px)'
  }
  stick.onpointerdown=e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);steer(e)}
  stick.onpointermove=steer
  function release(){keys.clear();stickId=null;joy.x=joy.y=0;stick.firstElementChild.style.transform='none'}
  function releasePortrait(){
    if(shot?.model){
      studio.remove(shot.model)
      // Portrait meshes own their vertex buffers. Materials, textures and
      // the tail's sprite geometry are shared with other residents.
      shot.model.traverse(o=>{if(o.isMesh)o.geometry.dispose()})
    }
    shot=null
  }
  function focus(n){
    release();tap=null;pointers.clear()
    dialogNpc=n
    if(n&&shot?.cat!==npcs[n-1]){
      const cat=npcs[n-1]
      let angle=yaw
      if(dist(cat.pos,cat.s.pos)<5.7){
        // At a doorway, keep the camera on the street side of the hedges.
        const house=aTo(cat.pos,cat.s.pos)
        const delta=Math.atan2(sin(yaw-house),cos(yaw-house))
        if(Math.abs(delta)<1.47)angle=house+(delta>0?1.47:-1.47)
      }
      releasePortrait()
      shot={cat,age:0,progress:0,cached:false,angle,initial:cat.m.rotation.y}
    }
  }
  stick.onpointerup=stick.onpointercancel=release
  addEventListener('blur',release)
  addEventListener('keydown',e=>{
    if(hooks.paused()||e.ctrlKey||e.metaKey||e.altKey)return
    const k=e.code
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(k))e.preventDefault()
    keys.add(k)
    if(e.repeat)return
    if(k==='KeyF')flight()
    if(k==='Space')jump()
    if(k==='Escape')stop()
    if(k==='KeyE'&&nearest)hooks.meet(nearest)
    hooks.key(k)
  })
  addEventListener('keyup',e=>keys.delete(e.code))
  function updatePlayer(dt){
    const startX=pos.x,startZ=pos.z
    const press=(...list)=>+list.some(k=>keys.has(k))
    const X=press('KeyD','ArrowRight')-press('KeyA','ArrowLeft')+joy.x
    const Z=press('KeyS','ArrowDown')-press('KeyW','ArrowUp')+joy.y
    const power=Math.hypot(X,Z),speed=(press('ShiftLeft','ShiftRight')?10.55:5.47)
    if(press('KeyQ','KeyR'))finalView=null
    yaw+=(press('KeyQ')-press('KeyR'))*dt*1.91
    let moving=false,dir
    if(flying){
      if(power>.06){
        const d=dt*(speed*2.56)/Math.max(1,power)
        const dx=(X*cos(yaw)+Z*sin(yaw))*d,dz=(Z*cos(yaw)-X*sin(yaw))*d
        pos.x+=dx;pos.z+=dz
        const l=Math.hypot(pos.x,pos.z)
        if(l>113){pos.x*=113/l;pos.z*=113/l}
        moving=true;dir=Math.atan2(dx,dz)
      }
    }else if(power>.06){
      stop()
      const d=dt*speed/Math.max(1,power)
      const dx=(X*cos(yaw)+Z*sin(yaw))*d,dz=(Z*cos(yaw)-X*sin(yaw))*d
      dir=Math.atan2(dx,dz)
      const steps=Math.ceil(Math.hypot(dx,dz)/.115)
      for(let j=0;j<steps;j++){
        if(valid({x:pos.x+dx/steps,z:pos.z})){pos.x+=dx/steps;moving=true}
        if(valid({x:pos.x,z:pos.z+dz/steps})){pos.z+=dz/steps;moving=true}
      }
    }else if(player.path.length||follow){
      const npc=follow?npcs[follow-1]:null
      if(npc&&dist(pos,npc.pos)<2.18){stop();hooks.meet(npc.n)}
      else{
        if(npc&&(!player.path.length||dist(player.path.at(-1),npc.pos)>.65))go(npc.pos.clone(),npc.n)
        dir=stepRoute(pos,player.path,dt*(follow?8.48:6.84))
        moving=dir!==undefined
        if(moving&&player.path.length&&!pointers.size){
          const goal=player.path[0]
          yaw=toward(yaw,aTo(goal,pos),Math.min(1,dt*2.7))
          pitch+=dt*3*(.365-pitch)
        }
        if(!player.path.length&&!follow)pointer.visible=false
      }
    }
    if(finalView!==null&&!player.path.length){
      const k=1-Math.exp(-dt*5.6)
      yaw=toward(yaw,finalView,k);pitch+=(.29-pitch)*k
      player.m.rotation.y=toward(player.m.rotation.y,finalView+Math.PI,k)
      if(cos(yaw-finalView)>.99995&&cos(player.m.rotation.y-finalView-Math.PI)>.99995)finalView=null
    }
    if(dir!==undefined)player.m.rotation.y=toward(player.m.rotation.y,dir,Math.min(1,dt*14))
    if(v!==0||air>0){v-=15*dt;air+=v*dt;if(air<0){air=0;v=0}}
    lift+=((flying?13.7:0)-lift)*(1-Math.exp(-dt*5.7))
    pos.y=(flying?0:floor(pos))+.026+air+lift+(flying?.18*sin(elapsed*3):0)
    player.shadow.visible=!flying
    wake.visible=flying
    if(flying){
      for(let i=wake.children.length-1;i>=0;i--){
        const m=wake.children[i]
        if(i)m.position.copy(wake.children[i-1].position)
        else m.position.set(pos.x,pos.y+.45,pos.z)
        m.scale.setScalar(.116*(1-i/18))
        m.scale.y*=1.5
      }
    }
    player.shadow.position.set(pos.x,floor(pos)+.06,pos.z)
    traveller.walk(elapsed,moving&&!flying,flying,elapsed<player.talkUntil,state.hour,dt,Math.hypot(pos.x-startX,pos.z-startZ),air,v)
    const o=nearIsland(pos)
    if(state.island!==o.i&&dist(o,pos)<o.r+.7){state.island=o.i;hooks.arrive(o.i)}
  }
  // Residents continue their routes off screen. Only nearby puppets occupy
  // vertex buffers. Use two distances so walking back and forth near a
  // bridge never rebuilds the same resident on consecutive frames.
  function residentLOD(c,d){
    const reach=touch?32:43
    if(c.rig&&d>reach+14){
      c.m.remove(c.rig)
      c.rig.traverse(o=>{if(o.isMesh)o.geometry.dispose()})
      c.rig=null
    }
    c.m.visible=c.shadow.visible=d<reach
    if(!c.m.visible)return false
    if(!c.rig){
      c.rig=makeCat(c.n)
      c.m.add(c.rig)
      if(!touch)c.rig.traverse(o=>{if(o.isMesh)o.castShadow=true})
    }
    return true
  }
  function updateResident(c,dt){
    const {s,n}=c,r=routine(s,state.hour),close=dist(pos,c.pos),job=life[n-1]
    const visit=r==='doing'&&rendezvous(s,state.hour)
    const key=visit?'chat':r
    if(c.key!==key){
      c.key=key
      c.path=route(c.pos,visit?visit.at:locationAt(s,r))
    }
    const mood=r==='sleep'?'sleep':r==='festival'?'dance':r==='doing'?'work':'idle'
    let dir,walking=false
    if(c.path.length&&(close>2.55||r==='festival')&&dialogNpc!==n){
      dir=stepRoute(c.pos,c.path,dt*(visit?1.98:1.2+(n%6)*.09))
      walking=dir!==undefined
    }
    const time=elapsed+n*2.43
    c.action=elapsed<c.talkUntil?'dance':dialogNpc===n?'wave':walking?'idle':close<3.1&&r!=='sleep'?'wave':mood
    c.site=r==='sleep'||r==='morning'?job.home:r==='festival'||r==='lunch'?'星核广场':r==='evening'&&s.j%2===0?job.home:job.work
    c.status=walking?'前往'+c.site:({sleep:'在家门口打盹',lunch:'和街坊分享午餐',festival:'围着星光跳舞'})[r]||job[r]
    c.chat=null
    if(visit){
      const friend=npcs[visit.friend-1]
      const talking=dist(c.pos,friend.pos)<3.2
      c.site='星核广场'
      if(talking&&!walking){
        c.chat=visit.say
        c.status='和'+PACK.cast[visit.friend-1].name+'聊天'
        c.action='wave'
      }else c.status='去找'+PACK.cast[visit.friend-1].name
    }
    if(flying&&!walking&&c.action==='wave'&&!c.chat)c.action=mood
    if(!residentLOD(c,close))return
    if(!walking)dir=close<4.5?aTo(c.pos,pos):s.angle+((r==='morning'||r==='sleep')?Math.PI:r==='lunch'?(s.j%2?1.45:-1.45):r==='doing'?.5*sin(time*.84):0)
    if(visit&&!walking&&close>2.2)dir=visit.look
    c.m.rotation.y=toward(c.m.rotation.y,dir,Math.min(1,dt*6))
    c.shadow.position.set(c.pos.x,.056,c.pos.z)
    poseCat(c.rig,time,walking,c.action,true)
  }
  function closeUp(dt){
    const p=shot,c=p.cat,s=catScale[c.n],cam=portraitCamera
    const t=p.progress*p.progress*(3-2*p.progress)
    p.age+=dt
    // Preserve the original approach direction. A slightly off-centre lens
    // leaves room for the tail on the left and the dialogue sheet below.
    const a=p.angle,dx=sin(a),dz=cos(a)
    // Give the wizard hat, umbrella, wings and bright tails a safe margin.
    // Leave the speaker's feet above wrapped dialogue on short screens.
    const space=Math.min(p.space??1,clamp((.945-hooks.speechHeight()/innerHeight)/.748,.58,1))
    if(p.space!==space){
      p.space=space;p.cached=false
    }
    const span=Math.max((c.n===33?3.72:3.42)/space,(c.n===37||c.n===43?2.77:2.43)/camera.aspect)
    const bias=c.n===43?-.055:c.n===37?.003:.037
    const side=clamp(bias*span*camera.aspect,-.19,.28)
    const h=1.27-(.5-(camera.aspect<.8?.324:.344)*space)*span
    const distance=span/(2*Math.tan(Math.PI/10))
    subject.set(c.pos.x-side*s*dz,c.pos.y+h*s,c.pos.z+side*s*dx)
    eye.set(subject.x+dx*distance*s,c.pos.y+1.73*s,subject.z+dz*distance*s)
    cam.position.copy(camera.position).lerp(eye,t)
    cam.aspect=camera.aspect;cam.fov=camera.fov+(36-camera.fov)*t
    cam.lookAt(subject.lerpVectors(target,subject,t))
    cam.updateMatrixWorld()
    if(!p.model){
      p.model=makeCat(c.n,true)
      studio.add(p.model)
    }
    contact.position.copy(c.pos);contact.position.y+=.018
    contact.scale.set(1.57*s,1.07*s,1);contact.material.opacity=.68*t
    p.model.position.copy(c.pos)
    p.model.rotation.y=toward(p.initial,a-.11,t)
    // Ease the greeting back to a resting paw, without resetting the blink.
    const phase=p.age%7,time=elapsed+c.n*2.43+p.age
    const wave=T.MathUtils.smoothstep(Math.min(phase,2.1-phase),0,.4)
    poseCat(p.model,time,false,'wave',false,wave)
    if(!p.cached){
      // The island is still while talking. Photograph it once after the
      // camera move, then animate only the speaker, keeping the face clear
      // of trees, shop counters and passers-by in every camera direction.
      const size=Math.min(1,1080/canvas.height,1770/canvas.width)
      backdrop.setSize(Math.round(canvas.width*size),Math.round(canvas.height*size))
      // Trim foreground props while keeping the ground under the bottom
      // screen edge, even at the steeper phone crop.
      const down=-cam.getWorldDirection(temp).y
      const bottom=down+Math.sqrt(Math.max(0,1-down*down))*Math.tan(cam.fov*Math.PI/360)
      const groundDepth=cam.position.y/Math.max(.01,bottom)
      cam.near=.08+Math.max(0,Math.min(dist(cam.position,c.pos)-1.32*s,groundDepth*.91))*t
      cam.updateProjectionMatrix()
      const hidden=[player.m,player.shadow,c.m,pointer,wake].filter(o=>o.visible)
      const ground=lerp(pos,c.pos,t)
      const depth=dist(ground,cam.position)
      const blocks=(q,r)=>{
        const d=(q.x-ground.x)*dx+(q.z-ground.z)*dz
        const side=Math.abs((q.x-ground.x)*dz-(q.z-ground.z)*dx)
        return d>0&&d<depth+r&&side<r
      }
      for(const b of buildings)b.g.visible=!blocks(b.p,b.r*1.14)
      for(const friend of npcs){
        const {store,bench}=friend.s
        if(store.visible&&blocks(bench,1.66*s))hidden.push(store)
        if(friend!==c&&friend.m.visible&&blocks(friend.pos,1.54*s))hidden.push(friend.m,friend.shadow)
      }
      for(const o of hidden)o.visible=false
      gifts(elapsed,pos);updateFete(elapsed,state.hour,pos)
      setSky(cam,pos,state.hour,elapsed,false)
      renderer.setRenderTarget(backdrop)
      renderer.render(scene,cam)
      renderer.setRenderTarget(null)
      for(const o of hidden)o.visible=true
      p.cached=t===1
    }
    cam.near=.08;cam.updateProjectionMatrix()
    keyLight.position.set(dx-.52*dz,.91,dz+.52*dx)
    edgeLight.position.set(-dx+.83*dz,.44,-dz-.83*dx)
    background.material.uniforms.softness.value=t*clamp(Math.log2(backdrop.height/120),1.6,3.2)
    renderer.render(studio,cam)
  }
  function draw(dt){
    const mobile=camera.aspect<.9
    const r=zoom*(mobile?1.11:1),dy=pitch+(mobile?.06:0)
    target.set(pos.x,(flying?.1:1.63)+.36*air+(flying?0:floor(pos))+.069*zoom+lift,pos.z)
    camera.position.set(target.x+r*sin(yaw)*cos(dy),target.y+r*sin(dy),target.z+r*cos(yaw)*cos(dy))
    camera.lookAt(target);camera.updateMatrixWorld()
    for(const {g,p} of chunks)g.visible=dist(p,pos)<(flying?120:zoom>19?122:76)
    if(touch)for(const c of npcs)c.s.store.visible=dist(pos,c.s.bench)<48
    for(const {g,r} of bridges)g.visible=dist(r.mid,pos)<(flying?135:zoom>19?136:84)
    if(shot){
      const step=quiet.matches||!dt?1:dt/(dialogNpc?.54:.34)
      shot.progress=clamp(shot.progress+(dialogNpc?step:-step),0,1)
      if(!dialogNpc)shot.cached=false
      if(shot.progress&&(dialogNpc||dt&&dist(pos,shot.cat.pos)<5))return closeUp(dt)
      releasePortrait();renderer.shadowMap.needsUpdate=true
    }
    // Unroof a building only when it obscures the player.
    for(const b of buildings){
      const d=(b.p.x-pos.x)*sin(yaw)+(b.p.z-pos.z)*cos(yaw)
      const side=Math.abs((b.p.x-pos.x)*cos(yaw)-(b.p.z-pos.z)*sin(yaw))
      b.g.visible=(!touch||b.r>3||dist(pos,b.p)<62)&&(flying||!(d>0&&d<r*cos(dy)+b.r*.79&&side<b.r*.91&&1.3+Math.max(0,d-2)*Math.tan(dy)<b.h))
    }
    gifts(elapsed,pos)
    updateFete(elapsed,state.hour,pos)
    setSky(camera,pos,state.hour,elapsed,flying||zoom>19)
    renderer.render(scene,camera)
    // Only expose nearby residents that project in front of the camera.
    let labels=[],mind=flying?-1:3.61
    nearest=0
    const above=(.5-.5*temp.copy(pos).addScaledVector(up,2.39).project(camera).y)*innerHeight
    for(const c of npcs){
      if(flying)continue
      const d=dist(c.pos,pos)
      if(d<mind){nearest=c.n;mind=d}
      if(d>13.5&&follow!==c.n&&state.track!==c.n)continue
      if(d>47)continue
      const project=temp.copy(c.pos).addScaledVector(up,catScale[c.n]*2.36+.19).project(camera)
      if(project.z>1||project.z<0||Math.abs(project.x)>.93||Math.abs(project.y)>.83)continue
      const x=(.5+.5*project.x)*innerWidth,y=(.5-.5*project.y)*innerHeight
      if(y<74||(x<202&&y<152)||(x>innerWidth-292&&y<123))continue
      if(d>8.6&&follow!==c.n&&state.track!==c.n)continue
      const top=Math.abs(x-innerWidth*.5)<110&&y<innerHeight*.82?Math.min(above,y):y
      labels.push({c,x,y:top,d})
    }
    labels.sort((a,b)=>a.d-b.d)
    if(flying)for(const o of islands){
      const p=temp.set(o.x,10.8,o.z).project(camera)
      if(p.z>=1||p.z<=0||Math.abs(p.x)>.85||Math.abs(p.y)>.72)continue
      const x=(.5+.5*p.x)*innerWidth,y=(.5-.5*p.y)*innerHeight
      if(y>112&&Math.abs(x-innerWidth*.5)+Math.abs(y-innerHeight*.55)>116)labels.push({isle:o.i,x,y,d:dist(o,pos)})
    }
    hooks.frame(labels,nearest,follow,elapsed)
  }
  function animate(now){
    const dt=clamp((now-last)*.001,.001,.12)
    last=now
    if(!dialogNpc&&(!hooks.paused()||frame===0)){
      elapsed+=dt
      if(!state.locked)state.hour=(state.hour+dt/30)%24
      updatePlayer(dt)
      for(const c of npcs)updateResident(c,dt)
      draw(dt)
    }else if(shot)draw(dt)
    frame++
    const sample=touch?36:90
    if(frame%sample===0){
      const fps=sample*1000/(now-prevTick)
      if(prevTick&&!hooks.paused()&&fps<28&&quality>.67){quality=Math.max(.67,quality*.85);resize()}
      else if(prevTick&&!hooks.paused()&&fps>54&&quality<1){quality=Math.min(1,quality+.05);resize()}
      prevTick=now
    }
    requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
  return {player,npcs,travel,visit,go,flight,setHour,stop,release,jump,draw,
    focus,
    cheer(n){npcs[n-1].talkUntil=elapsed+3;player.talkUntil=elapsed+2.68},
    get following(){return follow},
    photo(b){photo=b},
    center(){yaw=nearIsland(pos).a;pitch=.214;zoom=9.35},
    snapshot(){draw(0);return canvas.toDataURL('image/png')},
    stats(){return {x:pos.x,z:pos.z,flying,follow,nearest,yaw,elapsed,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,geometries:renderer.info.memory.geometries,residents:npcs.filter(c=>c.rig).length}}
  }
}
