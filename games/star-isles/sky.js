import * as T from 'three'
import {TAU,sin,cos,clamp} from './routes.js'
const C=c=>new T.Color(c)
// A whole sky used to share one bounding sphere. Compact the visible
// cloud instances in place, with identical transforms and colors. Only
// upload a buffer when the list of selected instances actually changes.
function cloudDeck(mesh){
  mesh.frustumCulled=false
  const count=mesh.count,source=mesh.instanceMatrix.array.slice()
  const colors=mesh.instanceColor?.array.slice()
  const m=new T.Matrix4(),frustum=new T.Frustum(),ids=new Int16Array(count).fill(-1)
  const spheres=Array.from({length:count},(_,i)=>{
    m.fromArray(source,16*i)
    return new T.Sphere(new T.Vector3().setFromMatrixPosition(m),m.getMaxScaleOnAxis()+.06)
  })
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.instanceColor?.setUsage(T.DynamicDrawUsage)
  return camera=>{
    mesh.updateWorldMatrix(true,false)
    m.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(mesh.matrixWorld)
    frustum.setFromProjectionMatrix(m)
    let k=0,changed=false
    for(let i=0;i<count;i++)if(frustum.intersectsSphere(spheres[i])){
      if(ids[k]!==i){
        ids[k]=i;changed=true
        for(let j=0;j<16;j++)mesh.instanceMatrix.array[k*16+j]=source[i*16+j]
        if(colors)for(let j=0;j<3;j++)mesh.instanceColor.array[k*3+j]=colors[i*3+j]
      }
      k++
    }
    mesh.count=k
    if(changed){
      mesh.instanceMatrix.needsUpdate=true
      if(colors)mesh.instanceColor.needsUpdate=true
    }
  }
}
export function firmament(scene,renderer){
  const sky=new T.Group();sky.name='Sky';scene.add(sky)
  const mat=new T.ShaderMaterial({
    uniforms:{top:{value:C('#5997dd')},base:{value:C('#FFECBD')},soft:{value:C('#FFBEC5')}},
    vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader:`varying vec3 p;uniform vec3 top;uniform vec3 base;uniform vec3 soft;
      void main(){vec3 d=normalize(p);float a=smoothstep(-.05,.345,d.y);
      vec3 c=mix(base,top,pow(a,.62));c=mix(c,soft,.75*(1.-smoothstep(-.34,.14,d.y)));
      c+=vec3(1.,.6,.19)*pow(max(dot(d,normalize(vec3(-.5,.42,-1.))),0.),40.)*.15;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
    side:T.BackSide,depthWrite:false})
  const dome=new T.Mesh(new T.SphereGeometry(375,32,18),mat)
  dome.renderOrder=-5;sky.add(dome)
  let seed=231
  const rand=()=>((seed=(seed*16807)%2147483647)/2147483647)
  const cloudMat=new T.MeshLambertMaterial({color:0xffeedf,fog:false})
  const puff=new T.InstancedMesh(new T.SphereGeometry(1,12,9),cloudMat,384)
  const ob=new T.Object3D()
  for(let i=0;i<384;i++){
    if(i%6===0){
      const a=TAU*i/384,r=113+rand()*30
      ob.position.set(sin(a)*r,rand()*23-24,cos(a)*r)
      ob.name=JSON.stringify(ob.position)
    }
    const pos=JSON.parse(ob.name)
    ob.position.set(pos.x+rand()*20-10,pos.y+rand()*7-4,pos.z+rand()*20-10)
    const w=6+rand()*10
    ob.scale.set(w,w*.76,w);ob.updateMatrix()
    puff.setMatrixAt(i,ob.matrix)
  }
  sky.add(puff)
  // A lower, stationary cloud deck provides parallax and an actual horizon under the bridges.
  const low=new T.InstancedMesh(new T.SphereGeometry(1,11,7),cloudMat,27*27)
  for(let x=0;x<27;x++)for(let z=0;z<27;z++){
    const w=7+rand()*5,idx=x*27+z
    ob.position.set((x-13)*12+rand()*4,rand()*7-28,(z-13)*12+rand()*4)
    ob.scale.set(w*1.26,w*.8,w)
    ob.updateMatrix();low.setMatrixAt(idx,ob.matrix)
    low.setColorAt(idx,new T.Color(['#b8afee','#ccb8ff','#ffcee7','#b3d3ff'][idx%4]))
  }
  scene.add(low)
  const sphere=new T.SphereGeometry(1,40,24)
  const planet=new T.Group()
  planet.position.set(-46,10.4,-109);planet.rotation.z=.32
  const marble=new T.Mesh(sphere,new T.MeshLambertMaterial({color:0xffb182,emissive:0x642540,fog:false}))
  marble.scale.setScalar(9.42)
  planet.add(marble)
  for(const [r,w,c] of [[14.2,1,'#fee3a0'],[15.61,1.9,'#ffbf91'],[17.95,.28,'#fff9dd'],[18.65,.41,'#f9e2a0']]){
    const band=new T.Mesh(new T.RingGeometry(r,r+w,84),new T.MeshBasicMaterial({color:c,side:T.DoubleSide,fog:false}))
    band.rotation.x=1.42;band.scale.setScalar(.82)
    planet.add(band)
  }
  sky.add(planet)
  const moon=new T.Mesh(sphere,new T.MeshBasicMaterial({color:0xffedb6,fog:false}))
  moon.position.set(-71,33,81);moon.scale.setScalar(6.8);sky.add(moon)
  const stars=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xfffce0,transparent:true,fog:false,depthWrite:false}),1550)
  for(let i=0;i<1550;i++){
    const a=rand()*TAU,d=132+rand()*33
    ob.position.set(d*sin(a),rand()**2*142+2,d*cos(a))
    const r=.059+rand()**6*.44
    ob.scale.set(r,r*1.58,r);ob.updateMatrix();stars.setMatrixAt(i,ob.matrix)
  }
  sky.add(stars)
  const dots=new T.BufferGeometry(),pos=new Float32Array(780*3)
  for(let j=0;j<pos.length;j+=3){pos[j]=rand()*208-104;pos[j+1]=rand()*7+.24;pos[j+2]=rand()*208-104}
  dots.setAttribute('position',new T.BufferAttribute(pos,3))
  const pollen=new T.Points(dots,new T.PointsMaterial({size:.103,color:0xfffcb6}))
  sky.add(pollen)
  const sun=new T.DirectionalLight(0xffedd4,2),hemi=new T.HemisphereLight(0xfffafa,0xffd8da,1.41)
  const rim=new T.DirectionalLight(0xffd4ad,.7);rim.position.set(3,5,-9)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-26,right:26,bottom:-26,top:26,near:.1,far:119})
  sun.shadow.camera.updateProjectionMatrix()
  const mobileShadow=renderer.domElement.clientWidth<=760||matchMedia('(pointer:coarse)').matches
  sun.shadow.mapSize.setScalar(mobileShadow?1024:1536);sun.shadow.normalBias=.043;sun.shadow.bias=-.00045;sun.shadow.radius=3
  scene.add(sun,sun.target,hemi,rim)
  scene.fog=new T.FogExp2(0xffefd9,.0175)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  const lamps=new Set()
  scene.traverse(o=>{if(o.isMesh&&o.material.name==='Lamplight')lamps.add(o.material)})
  const shades=['#4092ee','#ffe1bb','#c0bfef','#fff0d5','#4773ca','#ee986f','#fa9aa5','#ffc4a4','#142763','#6b68ad','#ac8ace','#97acf3'].map(C)
  const skyClouds=cloudDeck(puff),lowerClouds=cloudDeck(low)
  let prev=-1, count=0
  return (camera,p,hour,t,far)=>{
    const eye=camera.position
    sky.position.copy(eye)
    pollen.position.set(-eye.x+sin(t*.38),-eye.y+.46*sin(t*.65),-eye.z+cos(t*.2))
    puff.rotation.y=t*.0017;low.position.x=sin(t*.019)*5
    skyClouds(camera);lowerClouds(camera)
    const sunFactor=sin((hour-6)/24*TAU)
    const night=clamp((.044-sunFactor)*3.85,0,1),dawn=clamp(1-Math.abs(sunFactor)*2.34,0,1)
    const mix=(dst,i)=>dst.copy(shades[i]).lerp(shades[4+i],dawn).lerp(shades[8+i],night)
    mix(mat.uniforms.top.value,0);mix(mat.uniforms.base.value,1);mix(mat.uniforms.soft.value,2)
    mix(scene.fog.color,3)
    scene.fog.density=far?.0101:.017
    cloudMat.color.setRGB(1-night*.4,.9-night*.47,.87-night*.14)
    stars.material.opacity=.49+.51*night
    sun.target.position.set(p.x,0,p.z)
    sun.position.set(p.x-22,31-16*dawn,p.z+21)
    sun.intensity=(2.17-.45*dawn)*(1-.66*night)
    sun.color.setRGB(1-.62*night,.863-.35*dawn-.37*night,.698-.4*dawn+.302*night)
    hemi.color.setRGB(.92-night*.63,.96-night*.59,1)
    hemi.groundColor.setRGB(1-.67*night,.8-.56*night,.75-.31*night)
    hemi.intensity=1.68
    rim.intensity=.69+night*.39
    rim.color.setRGB(1-.7*night,.76-.33*night,.54+.44*night)
    for(const m of lamps)m.emissiveIntensity=.26+night*1.56
    if(++count%(mobileShadow?5:3)===0||Math.abs(prev-hour)>.16){renderer.shadowMap.needsUpdate=true;prev=hour}
  }
}