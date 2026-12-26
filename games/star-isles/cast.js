// Hand modelled from main.png, side.png and the 64 individual species portraits.
// All shapes are local geometry. Eyes, paws, tails and hats stay attached to the rig.
import * as T from 'three';
import {pinna} from './pinna.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const catScale = [
  1,
  1,1.2,1.35,1.1,.8,1.25,1,.75,
  1.4,1.15,1.25,.85,1,.95,1.05,1.1,
  .75,1.05,.85,1.2,.95,1.1,.75,.85,
  1,.8,.75,1.05,1.45,.95,.9,1,
  1.2,1.3,1.05,1.15,1.15,.9,1.15,.95,
  1.25,1.15,.8,1,1.1,1.15,1.15,.9,
  1,1.05,.8,.95,1,.85,1,1.05,
  1.1,1,1.05,1,1.05,1.2,.95,1.3
];

// fur, markings, outer fabric, trim, starlit iris, terminal crystal
const coats = [
  'fff2d9 b6b8c1 fbe8cd 253f74 2089cd 6edcff',
  'd4dfef ff7625 fff9f0 f5751e 207cc7 ff9128',
  'ff5938 342737 ae2531 392b37 f2911a ffc228',
  '8295af 4de4ed 485e84 c8dbeb 1ebdd5 37e9ff',
  '272339 a773e7 2d2144 8464d3 4afaf6 9a63ff',
  'e74e9a 77ffb5 faf6df 37d7bf 6654c9 57ffcd',
  '425cd5 f3e226 d9ee36 334eaa 48a0fa ffff4f',
  'a96543 f6d384 743827 db974c cf7926 ffc144',
  'ded3f2 94e7fc ebf7ff 58acdb 4287e1 75ddff',
  'ffebbf e23829 dc3028 ffbe38 d58329 ffe254',
  'f9fbff 396db1 3162a5 e4f4fc 2477c7 5abafa',
  '838b96 95cb86 293635 719858 48b77f 55e2be',
  'f5b543 ef4323 c62620 ffce33 9b4c25 ffd543',
  'ffca9b 36446c c67535 394772 354791 f78b38',
  'ffeeb0 c7c0b9 c5e5c8 fff2d7 d6a82c ffea8b',
  'f36256 ffe7d3 d43530 ffa041 df8625 ffdd61',
  'bfdfc0 8f5031 91a883 41604b 67a05f 68efbd',
  'ffa4bd fff5db fff3e0 ed4568 c64273 ff4c71',
  'ffdc79 995427 b16a39 fffbf3 c06422 ffcb43',
  '9ce4ea fff9b9 54bccc fffaf0 1dc3dd 77ecff',
  'eab071 934528 233665 ece4c8 9f531e ffac34',
  '642e2d f3cb87 651934 f9e5cb d29b33 ffe7ad',
  'f6ab2b a85828 e99b45 ffe0a7 d57416 ffd83f',
  'fff4e3 2e473a 486650 ffe1cc 637936 ffc460',
  'd9acf2 5b3149 9660b8 fce5f5 8051bc e8a5ff',
  '86cf99 fff4cf 577952 e2c077 398565 65ffc5',
  'b3e5ff 596aa7 82abd8 dab6ff 7076cb 82e8ff',
  'ac5733 e73321 426b32 9eca59 a16025 ff8f21',
  'ff8676 166264 f1c787 327b7a 2e9ca3 43f8f7',
  'fff9f3 a6c8e8 97bdeb ffffff 6db7f1 78ccff',
  '84a6ca ffd958 283d67 fff0d5 2e73cf ffc83e',
  'e6c59e 4a8c51 759452 a22d31 428f43 fb8399',
  'ffdb43 7bb04c 6eab38 ffe18d 9b5725 ffc33f',
  '293a84 fcc958 27336b e1aa47 e5a831 ffdf45',
  '196042 dbdced 8a9ba6 b81d34 d79a33 96f4d4',
  'ece7ff 4f326d 36204f 9b65b7 5e3ac6 b678ff',
  '861d43 f2a483 5c254a e9a77e a25ed7 ff806e',
  'fffdf9 f3dda6 fff8e8 e9be72 5b9dcc fff3ae',
  '982449 322135 3a213a c54064 b73783 f447ef',
  'c1c4d9 7560bc 4d4893 ebebff 467adc 91dbfe',
  '58c4a0 c36931 663625 bc7146 bf7329 9bff75',
  '414459 c9fa34 201e33 b6ff45 79d844 b1ff50',
  'f952a7 331841 251834 b539ad 9256cf ee34d9',
  'ffdb35 4275d0 ffb92e 347fde 266cd5 6dd7ff',
  'efd9b0 b55535 bd6245 f8d295 b16e32 ffb650',
  '90bbc9 b96532 49719c c4dae0 346daf fead47',
  'd5192a fffff6 ba1d22 fcd375 2c74da ff6d19',
  'ffccd3 b67758 ff89ab fff0ef a2573e ffd0df',
  'edaaf3 7fdcfe fbb7da 9de6f6 6558cb 7bf0ff',
  'b5a2dd 52458c 675ea7 b687fd 7766bb 8ddeff',
  'fae2a0 53b599 64c7ae fbf0c6 208e7d 64efbe',
  'f0c99d b87849 ba814e fffff6 689648 f3b242',
  'bb805a fff1c5 cc8e5d fff2d6 ad531c fcd488',
  'd5e9f2 80dad3 ffffff 78b8de 4198ea 70ebff',
  'ffb986 9e8ec6 f19a6f ffeacf 9f5332 ee987a',
  'ce9660 6f9055 75945b f5bb5e 41984c 81f685',
  'ab9a87 e2ad51 b36b24 ffdaa3 b77020 ffc939',
  'f5e8cc 38527a 202d59 f8ecd6 1e77bd 77cafa',
  'dfcca2 547456 709d76 fff6d7 469458 94d499',
  '8296bd fea469 e5cda4 557197 356ad6 ffc858',
  'c48046 61342a 826044 93233b c06a26 ffaf22',
  '367356 ffd15d 244e38 e3ac5a d79d34 ffce3c',
  '2c2838 d33140 231d33 ab2146 2786c7 ff5259',
  'a2a9bc f3ae33 263c75 ffc632 d8a429 ffd456',
  '226084 ff8228 f2efe2 304f69 239acb ffa634'
].map(row=>row.split(' '));

const PI=Math.PI, TAU=2*PI, {sin,cos}=Math;
const snow='fffaf2', ivory='fff0cd', gold='ffba3e', ink='291d37', red='db3232', rose='ff91a3', blue='3466bf', mint='68ca98', choc='78342c';
const cache = new Map();
const shape=(key,create)=>{
  if(!cache.has(key)) cache.set(key,create());
  return cache.get(key);
};
const paint=new Map();
const pigment=c=>{
  if(typeof c!=='string') return c;
  if(!paint.has(c)) paint.set(c,new T.Color('#'+c));
  return paint.get(c);
};
const bright=(c,k=1.85)=>pigment(c).clone().multiplyScalar(k);
const pastel=(c,p=.4)=>pigment(c).clone().lerp(pigment(snow),p);
const shadow=(c,p=.46)=>pigment(c).clone().multiplyScalar(p);
const plush=new T.MeshStandardMaterial({vertexColors:true,roughness:.84,metalness:0});
plush.name='Nebubu / spun cotton';
const white = new T.Color(1.95,1.95,1.96);
const vec=p=>new T.Vector3(...p);
const pt=new T.Vector3(), normal=new T.Vector3(), matrix=new T.Matrix4(), nm=new T.Matrix3();
const quat=new T.Quaternion(), pivot=new T.Vector3(), xyz=new T.Euler(), unit=new T.Vector3(0,1,0);
const cube=shape('cube',()=>new T.BoxGeometry(1,1,1));

// The spatially varying tint also travels with the geometry into Blender.
// The portrait rig keeps fabric, metal, luminous inlays and fur in one draw per joint.
const softBox=new RoundedBoxGeometry(1,1,1,1,.086);
const lens=new T.MeshBasicMaterial({name:'Nebubu / starlight glass',vertexColors:true,toneMapped:false});
const velvet=new T.ShaderMaterial({
  name:'Nebubu / portrait nap',vertexColors:true,
  vertexShader:`
    attribute float surface;
    varying float fabric;
    varying vec3 dye, point, nView;
    void main(){
      fabric=surface;
      dye=color;
      point=position;
      nView=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
  fragmentShader:`
    varying float fabric;
    varying vec3 dye, point, nView;
    float nap(vec3 p) {
      p=fract(p*vec3(.1031,.103,.0973));
      p+=dot(p,p.yzx+33.33);
      return fract((p.x+p.y)*p.z);
    }
    void main(){
      vec3 N=normalize(nView);
      float edge=1.-clamp(N.z,0.,1.);
      float fur=step(2.5,fabric);
      float silver=float(fabric>.5&&fabric<1.5);
      float key=dot(N,normalize(vec3(-.596,.913,.815)));
      float beam=smoothstep(-.81,1.03,key);
      vec3 shade=mix(vec3(.396,.339,.417),vec3(1.031,1.001,.957),beam);
      vec3 result=dye*shade;
      float rim=pow(max(0.,dot(N,normalize(vec3(1.,.58,-.1)))),3.9);
      float highlight=pow(max(0.,dot(N,normalize(vec3(-.413,.53,1.)))),mix(22.,52.,silver));
      result+=vec3(.59,.759,1.)*pow(edge,2.6)*(.051+.158*fur);
      result+=vec3(1.,.808,.568)*rim*.342;
      result+=vec3(.046,.064,.112)*smoothstep(.23,1.,-N.y)*(.31+.69*edge);
      result+=vec3(1.,.904,.786)*highlight*(.046+.18*silver);
      // Band-limit the fibre pattern at grazing incidence and on small screens.
      float grain=clamp(.003/max(.0008,length(fwidth(point))),0.,1.);
      vec3 thread=point*vec3(479.,168.,479.);
      thread.y+=2.5*sin(point.x*48.+point.z*22.);
      float textureA=nap(floor(thread))-.5;
      float textureB=nap(floor(point*vec3(237.,222.,258.)))-.5;
      float satin=.46+.54*highlight;
      float fibre=mix(textureA,textureB,.39);
      float cloth=(1.-fur)*(1.-silver);
      float weave=sin(point.y*960.+sin(point.x*118.))*sin((point.x+point.z)*900.);
      result+=(sqrt(dye)+.06)*grain*(fibre*(.048+.194*fur)+.06*cloth*weave*satin);
      float fuzz=nap(floor(thread*vec3(.37,.45,.41)))-.5;
      result+=fur*dye*(.065*fuzz+.032*sin(point.y*289.+16.*textureB))*sqrt(grain);
      result+=fur*dye*.157*smoothstep(.22,.85,edge)*smoothstep(-.4,.6,key);
      result+=silver*vec3(.315,.268,.218)*pow(abs(N.y*.87-N.z*.449),18.);
      if(fabric>1.5&&fabric<2.5)result=dye;
      gl_FragColor=vec4(max(vec3(0.),result),1.);
      #include <colorspace_fragment>
    }`
});
const neutral=new T.Color(1,1,1);
const saturate=t=>Math.max(0,Math.min(1,t));
const smooth=(t,lo,hi)=>T.MathUtils.smoothstep(t,lo,hi);
function skinGrid(cols,rows,sample,surface=3,inward=false) {
  const v=[],f=[],tints=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const [x,y,z,c=neutral]=sample(i/cols,j/rows);
    v.push(x,y,z);tints.push(c.r,c.g,c.b);
    if(i&&j){
      const d=v.length/3-1,a=d-cols-2,b=a+1,c0=d-1;
      if(inward)f.push(a,c0,b,b,c0,d);
      else f.push(a,b,c0,b,d,c0);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));
  g.setAttribute('color',new T.Float32BufferAttribute(tints,3));
  g.setIndex(f);g.computeVertexNormals();g.userData.surface=surface;
  return g;
}
// A stitched lathe, joining both ends of the seam so nap doesn't break across the back.
function revolve(n,rows,paint,surface=3){
  const g=skinGrid(n,rows,(u,v)=>paint((u-.5)*TAU,v),surface);
  return joinSeam(g,n,rows);
}
function joinSeam(g,n,rows){
  const nrm=g.attributes.normal;
  for(let i=0;i<=rows;i++){
    const a=i*(n+1),b=a+n;
    const seam=new T.Vector3().fromBufferAttribute(nrm,a).add(normal.fromBufferAttribute(nrm,b)).normalize();
    nrm.setXYZ(a,...seam);nrm.setXYZ(b,...seam);
  }
  return g;
}
function disk(n,rings,fn,surface=3){
  return skinGrid(n,rings.length-1,(u,v)=>{
    const r=rings[Math.round(v*(rings.length-1))],a=u*TAU;
    return fn(r*cos(a),r*sin(a),r,a);
  },surface,true);
}
function lay(part,g,c=neutral){part.add(g,c,0,0,0);g.dispose()}
function puff(part,c,x,y,z,sx,sy,sz,angle=0){
  const n=part.detail?(sx>.11?24:14):(sx>.11?12:8);
  part.add(shape('cotton'+n,()=>{
    const g=new T.SphereGeometry(1,n,Math.floor(n*.625));
    g.userData.surface=3;return g;
  }),c,x,y,z,sx,sy,sz,angle);
}

// A rig part uses a single indexed draw, including decorations and eyes.
class Part {
  constructor(name,origin=[0,0,0],detail=false) {
    this.detail=detail;this.surfaces=[];
    this.name=name; this.origin=origin;
    this.p=[]; this.n=[]; this.c=[]; this.i=[];
  }
  add(geo,col,x,y,z,w=1,h=1,d=1,rz=0,ry=0,rx=0){
    const rot = rz?.isQuaternion ? rz : quat.setFromEuler(xyz.set(rx,ry,rz));
    matrix.compose(pivot.set(x-this.origin[0],y-this.origin[1],z-this.origin[2]),rot,pt.set(w,h,d));
    nm.getNormalMatrix(matrix);
    const offset=this.p.length/3, base=pigment(col);
    const {position,normal:norms,color:tint}=geo.attributes;
    const surface=geo.userData.surface??(col===white||base.r>1.02||base.g>1.02||base.b>1.02?2:col===gold?1:0);
    const idx=geo.index?.array;
    for(let i=0;i<position.count;i++){
      pt.fromBufferAttribute(position,i).applyMatrix4(matrix);
      normal.fromBufferAttribute(norms,i).applyMatrix3(nm).normalize();
      this.p.push(pt.x,pt.y,pt.z);
      this.n.push(normal.x,normal.y,normal.z);
      const k=this.detail||this.name==='Glints'||surface===2?1:.949+.051*normal.y;
      if(this.detail)this.surfaces.push(surface);
      this.c.push(base.r*k*(tint?tint.getX(i):1),base.g*k*(tint?tint.getY(i):1),base.b*k*(tint?tint.getZ(i):1));
    }
    for(let i=0;i<(idx?.length??position.count);i++) this.i.push((idx?idx[i]:i)+offset);
  }
  ball(c,x,y,z,w,h=w,d=w,rz=0,n=10,ry=0,rx=0){
    if(this.detail)n=Math.max(n,w>=.31?36:w>=.092?20:w>=.035?13:10);
    else n=Math.min(n,w>=.14?14:w>.063?9:7);
    this.add(shape('o'+n,()=>new T.SphereGeometry(1,n,Math.max(5,n*.625|0))),c,x,y,z,w,h,d,rz,ry,rx);
  }
  box(c,x,y,z,w,h,d,rz=0,ry=0,rx=0){this.add(this.detail?softBox:cube,c,x,y,z,w,h,d,rz,ry,rx)}
  cup(c,x,y,z,bottom,top,h,rz=0,n=14,rx=0){
    if(this.detail&&n>7)n=Math.max(n,Math.max(bottom,top)>.15?36:15);
    else if(!this.detail)n=Math.min(n,Math.max(bottom,top)>.12?14:9);
    this.add(shape('c'+[bottom,top,n],()=>new T.CylinderGeometry(top,bottom,1,n)),c,x,y,z,1,h,1,rz,0,rx);
  }
  loop(c,x,y,z,r,th=.018,rx=0,rz=0,sy=1){
    const fine=this.detail;
    this.add(shape('r'+[r,th,fine],()=>new T.TorusGeometry(r,th,fine?8:5,fine?(r>.35?52:r>.11?32:21):r>.35?22:12)),c,x,y,z,1,sy,1,rz,0,rx);
  }
  rod(c,a,b,r,top=r){
    const axis=vec(b).sub(vec(a)), d=axis.length();
    const q=new T.Quaternion().setFromUnitVectors(unit,axis.normalize());
    this.cup(c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,top,d,q,8);
  }
  tube(c,points,r,n=12,k=6){
    if(this.detail){n=Math.max(Math.round(n*1.58),16);k=Math.max(k,8)}
    else{n=Math.min(n,9);k=Math.min(k,5)}
    const geo=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vec)),n,r,k,false);
    this.add(geo,c,0,0,0);
    geo.dispose();
  }
  star(c,x,y,z,r,tilt=0){
    const cut=shape('four-point',()=>{
      const a=[],ind=[];
      for(let i=0;i<8;i++){
        const k=i%2 ? .355:1;
        a.push(cos(i*PI/4)*k,sin(i*PI/4)*k*1.18,0);
        ind.push(i,(i+1)%8,8,(i+1)%8,i,9);
      }
      a.push(0,0,.46,0,0,-.46);
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(a,3));
      g.setIndex(ind);g.computeVertexNormals();
      return g;
    });
    this.add(cut,c,x,y,z,r,r,r,tilt);
  }
  mesh(parent){
    const g=new T.BufferGeometry();
    for (const [name,vals] of [['position',this.p],['normal',this.n],['color',this.c]]) {
      g.setAttribute(name,new T.Float32BufferAttribute(vals,3));
    }
    g.setIndex(this.i);
    if(this.detail)g.setAttribute('surface',new T.Float32BufferAttribute(this.surfaces,1));
    const m=new T.Mesh(g,this.name==='Glints'?lens:this.detail?velvet:plush);
    m.name=this.name;
    m.position.set(...this.origin);
    parent?.add(m);
    return m;
  }
}

// Small tapered tufts in the same draw as the face or tail. Sample the real
// coat, including its dye and normal, so the nap turns with the model. Never
// grow strands over the eyes, lip, or sockets. No tufts in the walking LOD.
const compactDisplay=typeof matchMedia==='function'&&matchMedia('(pointer:coarse), (max-width: 760px)').matches;
function pile(part,g,density,length,face=false){
  if(!part.detail)return;
  const {position,normal,color}=g.attributes,idx=g.index.array;
  const p=position.array,n=normal.array,c=color.array;
  let seed=3711;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const point=new T.Vector3(),axis=new T.Vector3(),across=new T.Vector3(),tone=new T.Color();
  const count=compactDisplay?Math.floor(.42*density):density;
  for(let k=0;k<count;k++){
    const j=3*Math.floor(rand()*idx.length/3),a=idx[j]*3,b=idx[j+1]*3,d=idx[j+2]*3;
    const u=rand(),v=(1-u)*rand(),w=1-u-v;
    const read=(data,i)=>data[a+i]*u+data[b+i]*v+data[d+i]*w;
    point.set(read(p,0),read(p,1),read(p,2));
    if(face&&point.z>.16&&Math.abs(point.x)<.423&&point.y<1.516&&point.y>.985)continue;
    axis.set(read(n,0),read(n,1),read(n,2)).normalize();
    across.set(rand()-.5,rand()-.5,rand()-.5).cross(axis).normalize();
    tone.setRGB(read(c,0),read(c,1),read(c,2));
    const start=part.p.length/3,span=.0011+.0011*rand(),h=length*(.31+.69*rand());
    point.x-=part.origin[0];point.y-=part.origin[1];point.z-=part.origin[2];
    for(let i=0;i<3;i++){
      const spread=i===2?span*(rand()-.5):i===0?span:-span,step=i===2?h:-.00083;
      part.p.push(point.x+across.x*spread+axis.x*step,point.y+across.y*spread+(axis.y-.31)*step,point.z+across.z*spread+axis.z*step);
      part.n.push(axis.x,axis.y,axis.z);
      const tip=i===2?1.19:.94;
      part.c.push(tone.r*tip,tone.g*tip,tone.b*tip);
      part.surfaces.push(3);
    }
    part.i.push(start,start+1,start+2);
  }
}

const center=1.286;
function features(num,palette,H,E,S) {
  const [fur,mark,,,iris]=palette;
  const detail=H.detail,rx=num===37?.564:.534,ry=.465,rz=.463;
  const pigmentF=pigment(fur),pigmentM=pigment(mark);
  const fold=[14,17,24].includes(num);
  const tender=[5,8,12,14,15,16,17,18,22,23,24,25,26,29,32,35,37,38,43,47,48,49,50,51,52,53,54,55,56,58,62].includes(num);
  const fierce=[2,11,21,31,38,41,46].includes(num);
  const muzzle=[15,17,23,51].includes(num);
  const dark=shadow(fur,.275);
  const salmon=[0,1,2,7,8,10,14,15,18,25,32,34,40,50,56,57,58,61,64].includes(num)?'ff894e':'f8838e';
  const radial=y=>Math.sqrt(Math.max(0,1-y*y))*(1-.112*y);
  const dz=(x,y)=>.024*Math.exp(-((x/.163)**2+((y-1.151)/.104)**2));
  const faceZ=(x,y)=>rz*Math.sqrt(Math.max(0,radial((y-center)/ry)**2-(x/rx)**2))+dz(x,y);
  const n=detail?88:28;
  const cheek=neutral.clone();
  // A pear-shaped head with broad lower cheeks and a little more depth at the muzzle.
  const skull=revolve(n,detail?58:20,(a,v)=>{
    const y=sin((v-.5)*3.139),u=radial(y),x=u*sin(a),z=u*cos(a);
    const X=x*rx,Y=center+y*ry;
    const shade=.99-.31*smooth(-y,.58,1)-.132*smooth(-z,.15,.9)-.114*smooth(y,.57,.96);
    cheek.copy(pigmentF);
    if(z>0){
      const snout=(X/.157)**2+((Y-1.145)/.122)**2;
      const eye=Math.hypot((Math.abs(X)-.208)/.129,(Y-1.263)/.14);
      cheek.lerp(pigment('fff3d7'),(muzzle?.87:.105)*(1-smooth(snout,.34,1.39)));
      cheek.multiplyScalar(1-([16,24,29].includes(num)?.027:.185)*Math.exp(-(((eye-.97)*4.25)**2)));
    }
    return [X,Y,z*rz+(z>0?dz(X,Y):0),cheek.multiplyScalar(shade)];
  });
  const fluffy=[9,14,29,37,40,44,48,52].includes(num);
  pile(H,skull,fluffy?13100:7900,fluffy?.014:.008,true);
  lay(H,skull);
  // Reference-specific pinnae, from the cat's helix to sleepy folded ears.
  const cavity={1:'e59870',2:'28212a',3:'42aec8',4:'60418d',5:'72ea9a',6:'c9ad35',7:'583220',8:'9abedf',9:'ad4322',10:'364e85',11:'524134',12:'c76226',13:'394676',15:'f99c73',16:'76432d',18:'9e5126',19:'87a0ac',20:'693226',21:'281922',22:'b45926',23:'454d39',25:'ffbf9d',26:'3a4686',28:'21576b',29:'4d709d',30:'ecc27e',31:'2b604b',32:'5f8b43',33:'d59b33',34:'c5afb7',35:'583850',36:'781a30',37:'d9a58b',38:'231832',39:'545484',40:'aa5a35',41:'393343',42:'3a1d59',43:'2a519b',44:'cf7650',45:'d9926b',46:'f4dfd5',47:'dc8d93',48:'71d1e1',49:'654889',51:'bc7456',52:'6a3926',55:'325b39',56:'dc7c39',57:'252e52',58:'ab7433',59:'af7248',60:'703c24',61:'eca650',62:'cb3764',63:'d78a3f',64:'ec7831'};
  const inner=cavity[num]?pigment(cavity[num]):dark;
  for(const s of [-1,1]){
    if(fold||num===6&&s===1){
      const len=num===14?.32:num===24?.174:.147;
      const y=num===14?1.419:1.589;
      const droop=num===14?.27:num===6?.94:.681;
      puff(H,fur,s*.462,y-.016,.068,.132,len,.123,s*droop);
      puff(H,num===14?pastel(fur,.117):shadow(fur,.848),s*.485,y-.031,.119,.101,len*.868,.065,s*droop);
      if(num===14)puff(H,mark,s*.552,y-.303,.075,.11,.111,.099);
    }else if(![11,27,50,53].includes(num)){
      const round=num===22,small=num===29||num===37,large=num===51,sag=num===54;
      const topHat=num===35||num===62;
      const x=s*(topHat?.419:large?.381:sag?.42:num===45||num===59?.403:.357);
      const g=pinna(s,detail,pigmentF,inner,round);
      const h=topHat?.203:large?.351:small?.212:round?.161:sag?.179:num===59?.257:.281;
      H.add(g,neutral,x,topHat?1.509:sag?1.48:small?1.591:large?1.608:1.575,-.049,
        large?.205:small?.131:round?.147:.163,h,large?.156:round?.115:.133,
        -s*(topHat?.362:sag?1.02:round?.28:large?.104:.039),s*.094,-.045);
      g.dispose();
    }
    // The brows, two curved side stripes, and peach cheek highlights are
    // projected on the head to avoid floating facial features on side views.
    const slant=fierce?.605:tender?.317:.409;
    const ring=detail?[.001,.42,.78,.923,1]:[.001,.68,1];
    lay(H,disk(detail?36:16,ring,(u,v)=>{
      const x=s*(.19-v*.013)+u*.047,y=1.457+v*.031+s*u*.044*slant;
      return [x,y,faceZ(x,y)+.006,pigmentM];
    }));
    lay(H,disk(detail?42:18,detail?[.001,.32,.55,.66,.746,.83,.947,1]:[.001,.56,.71,.93,1],(u,v,r)=>{
      const x=s*.341+.088*u,y=1.139+v*.048+.006*u*s;
      const color=pigmentF.clone().lerp(pigment(salmon),.886*(1-smooth(r,.179,.993))).multiplyScalar(.948);
      return [x,y,faceZ(x,y)+.006,color];
    }));
    for(let j=0;j<2;j++){
      lay(H,disk(detail?24:12,ring,(u,v)=>{
        const q=s*(j?1.279:1.378)+(j?.153:.231)*u;
        const Y=1.225-.081*j+v*(j?.028:.039)+u*.012*s;
        const r=radial((Y-center)/ry);
        return [(rx+.005)*r*sin(q),Y,(rz+.005)*r*cos(q),pigmentM];
      }));
    }
    const tone=num===36&&s===-1?'ffb32e':num===4&&s===1?'9754ed':iris;
    const ex=s*.208,ey=1.265,wx=tender?.125:.122,hy=fierce?.117:tender?.136:.129;
    const curve=dx=>ey+(fierce?dx*s*.015:0);
    const eyeXYZ=(u,v)=>{
      const x=ex+wx*u,y=curve(u)+hy*v;
      return [x,y,faceZ(x,y)+(detail?.003:.008)+.0045*Math.max(0,1-u*u-v*v)];
    };
    const wink=(s===1&&[5,12,17,35,38,62].includes(num))||[16,24,29].includes(num);
    const liner=[4,38,41,62].includes(num)?'ab89be':ink;
    const lash=(part,down=false)=>{
      // A curved ribbon, including the tapered flick, sits on the cheek.
      const dye=pigment(liner);
      lay(part,skinGrid(detail?28:14,2,(u,v)=>{
        const p=2*u-1,k=Math.abs(p),flick=!down&&tender&&s*p>.81;
        const x=ex+.11*p;
        const h=.015*Math.sqrt(Math.max(.0001,1-smoothstep(k,.81,1)));
        const y=ey-.009+(down?-1:1)*.049*(1-(p/.91)**2)
          +(flick?.033*((k-.81)/.19)**2:0)+(2*v-1)*h;
        return [x,y,faceZ(x,y)+(detail?.003:.008),dye];
      },0));
    };
    lash(S,true);
    if(wink){lash(E,num===29);continue}
    const chroma=pigment(tone);
    const twilight=chroma.clone().multiplyScalar(.141).lerp(pigment('150e28'),.6);
    const pupil=chroma.clone().multiplyScalar(.052).lerp(pigment('100b23'),.67);
    const water=chroma.clone().multiplyScalar(1.4).lerp(pigment('fff8cd'),.239);
    const sky=chroma.clone().lerp(pigment('bcdcff'),.294),cornea=chroma.clone();
    const rings=detail?[.0001,.13,.243,.332,.411,.487,.54,.62,.693,.753,.827,.871,.896,.926,.965,.989,1]:[.0001,.263,.432,.58,.696,.801,.88,.928,1];
    // Thin conforming lenses. Pigment, limbal ring, pupil and lower
    // caustic are baked into the glass rather than stacked eye pieces.
    lay(E,disk(detail?72:24,rings,(u,v,r,a)=>{
      const point=eyeXYZ(u,v);
      const cut=fierce?.701+u*s*.383:num===49?.423-u*s*.11:num===54?.227+u*s*.041:1;
      const light=smooth(-v+.188*r,-.38,.887);
      const depth=Math.hypot(u,v-.154);
      cornea.copy(twilight).lerp(chroma,light**2).lerp(water,smooth(-v,.35,.85)*.68);
      const facet=1+(.099+.062*sin(3*a))*sin(24*a+sin(a)*3)*smooth(r,.46,.83);
      cornea.multiplyScalar(facet);
      cornea.lerp(pupil,(1-smooth(depth,.582,.694))*.93);
      cornea.lerp(sky,.226*Math.exp(-(((u+.22)/.553)**2+((v-.47)/.344)**2)));
      cornea.lerp(sky,.508*Math.exp(-(((u-.52)/.36)**2+((v-.258)/.249)**2)));
      cornea.lerp(pigment('130d27'),smooth(r,.841,.962));
      if(r>.875&&-u*s>.409)cornea.lerp(pigment(snow),.78*smooth(r,.872,.975)*saturate(-u*s+.031)*smooth(-v,-.22,.398));
      if(v>cut-.124){
        const pointY=Math.min(v,cut+.046*(v+1));
        point.splice(0,3,...eyeXYZ(u,pointY));
        cornea.lerp(pigment('1e102a'),smooth(v,cut-.14,cut));
      }
      return [...point,cornea];
    },2));
    // Inlaid reflections share the curved cornea. Thick balls and extruded
    // star meshes would detach from the lens in profile.
    const sparkle=(u,v,r,star=false)=>{
      const size=r/wx;
      lay(E,disk(star?8:detail?20:10,[.0001,1],(a,b,d,angle)=>{
        const w=star&&Math.round(angle*4/PI)%2?.35:1;
        const xyz=eyeXYZ(u+a*size*w,v+b*r*w*(star?1.16:.965)/hy);
        xyz[2]+=detail?.00165:.0036;
        return [...xyz,white];
      },2));
    };
    sparkle(-.298,fierce?.15:num===54?.073:.412,fierce?.021:.025);
    sparkle(.37,fierce?.092:num===54?.09:.247,.009);
    if(detail)sparkle(-.507,.062,.0052);
    sparkle(.287,-.456,.021,true);
    sparkle(-.396,-.59,.012,true);
  }
  // Scalloped crown follows the curve over the forehead, ears and nape.
  const rows=detail?20:8;
  const crown=skinGrid(detail?108:48,rows,(u,v)=>{
    const a=u*TAU;
    const lobes=.687+(.191+.111*cos(10*a))*Math.max(0,cos(a))+.049*cos(a*6)+.16*Math.max(0,-cos(a));
    const k=lobes*(v+.001)/1.001,X=.689*sin(a)*sin(k),Z=cos(a)*sin(k),Y=Math.sqrt(1-X*X-Z*Z);
    const bulge=1-.112*Y;
    return [(rx+.005)*X*bulge,center+(ry+.005)*Y,(rz+.005)*Z*bulge,pigmentM];
  },3,true);
  lay(H,crown);
  const laugh=[2,8,9,12,18,19,28,32,38,42].includes(num);
  if(laugh){
    for(const tongue of [false,true]){
      const c=pigment(tongue?'ff8991':'4c1d2c');
      lay(H,disk(detail?32:14,[.001,.47,1],(u,v)=>{
        const x=(tongue?.043:.059)*u,y=(tongue?1.085:1.102)+(tongue?.026:.054)*v;
        return [x,y,faceZ(x,y)+(tongue?.011:.007),c];
      },0));
    }
  }
  const smile=[[-.078,1.145],[-.061,1.125],[-.032,1.121],[0,1.142],[.032,1.121],[.061,1.125],[.078,1.145]];
  const lip=smile.map(([x,y])=>[x,y,faceZ(x,y)+.0055]);
  H.tube(num===4||num===62?'dbc6ee':ink,lip,.0095,14,6);
  for(const k of [0,lip.length-1])H.ball(ink,...lip[k],.0095);
  const noseZ=faceZ(0,1.18);
  H.ball(['f8a888','f3a795','eb9174'][num%3],0,1.18,noseZ+.005,.029,.018,.018,0,12);
  if(detail)H.ball('ffddca',-.008,1.187,noseZ+.02,.008,.004,.004);
}
function dress(num,p,H,B,L,R,feet){
  const bespoke=num>=25;
  if(bespoke&&num<=44){
    // Dyes picked separately for cloth and trim. Leave the face/tail palettes alone.
    const colors=['88c89a 8ed09c','90d9ee d7c3ff','8a4d2a 854727','fae1b6 267a79',
      '93b5d2 aec7dd','253b63 152c51','d6ab79 e5bc8e','fff9e0 82b64e',
      '141e56 bd9044','237450 438550','30234a 7964c1','691731 7f1c36',
      'fff6da f7e0a7','382037 451a33','473d79 949dbf','58bb96 67c699',
      '20202d 282839','23172e 21152f','ffca1a 457fd8','d99357 f8dda1'][num-25].split(' ');
    p=[...p];p[2]=colors[0];p[3]=colors[1];
  }
  const [fur,mark,coat,trim,iris,gem]=p;
  const skirt=[10,11,13,14,15,16,17,26,33,37,39,47,48,52,53,60].includes(num);
  const boot=[1,2,3,5,6,28,30,34,41,43].includes(num);
  const bare=[4,7,9,12,22].includes(num);
  const base=pigment(num&&!bare?coat:fur),shadowed=base.clone();
  const detail=B.detail;
  // The wider waist carries a stitched inlay. Keeping the piping in its
  // surface avoids layers of coincident cloth when the figure moves.
  const belted=!bespoke&&!bare&&num&&![18,21,23,24].includes(num)&&!skirt;
  const beltDye=pigment(trim),piping=pastel(trim,.195);
  const fit=y=>Math.sqrt(Math.max(0,1-y*y))*(1-.101*y-.16*smooth(-y,.42,1));
  const suitY=[-.999,-.958,-.837,-.681,-.585,-.539,-.493,-.413,-.315,-.298,-.27,-.17,.039,.25,.48,.62,.751,.893,.983,.999];
  if(detail)for(let i=suitY.length-1;i>0;i--)suitY.splice(i,0,(suitY[i]+suitY[i-1])/2);
  lay(B,revolve(detail?56:24,suitY.length-1,(a,t)=>{
    const y=suitY[Math.round(t*(suitY.length-1))],u=fit(y);
    const w=belted?smooth(y,-.585,-.539)*(1-smooth(y,-.298,-.27)):0;
    const mix=.878+.122*smooth(y,-1,-.46)-.359*smooth(y,.258,.842);
    shadowed.copy(base).lerp(beltDye,w).lerp(piping,w*(1-smooth(y,-.54,-.49))).multiplyScalar(mix);
    return [(.35*u+.008*w)*sin(a),.564+.372*y,(.298*u+.008*w)*cos(a),shadowed];
  },0));
  const suitZ=(x,y)=>{
    const a=fit((y-.564)/.372);
    return .298*Math.sqrt(Math.max(0,a*a-(x/.35)**2));
  };
  const seam=(shade,a,b,c,r)=>{
    const path=[a,b,c].map(([x,y])=>[x,y,suitZ(x,y)+r*.37]);
    B.tube(shade,path,r,10,6);
    B.ball(shade,...path[0],r);B.ball(shade,...path[2],r);
  };
  if(bespoke){
    // Each costume has its own closure, embroidery and silhouette in accessories().
  } else if(!num){
    B.ball(mark,0,.5,.265,.2,.216,.054,0,16);
  } else if(skirt){
    const fancy=[14,17,26,37,47,48,53].includes(num);
    const widen=num===17||num===47?.036:0;
    const hem=(y,r,length,tone,edge,count,depth,phase=0)=>{
      const dye=pigment(tone),lace=pigment(edge),thread=dye.clone();
      const levels=[0,.047,.096,.13,.18,.252,.404,.65,.86,1];
      const columns=fancy?(detail?100:40):(detail?72:32);
      lay(B,revolve(columns,levels.length-1,(a,v)=>{
        const u=levels[Math.round((levels.length-1)*v)],fall=1-u;
        const fold=cos(count*a+phase);
        const skirtR=(.298+(r-.298)*fall**1.41+depth*fall*fold)*(1-.086*smooth(u,.65,1));
        const band=1-smooth(u,.095,.14);
        thread.copy(dye).lerp(lace,band).multiplyScalar(.891+.101*fold*fall-.24*u**5);
        return [skirtR*sin(a),y+length*u+fall*(.011-.011*fold),skirtR*cos(a),thread];
      },0));
    };
    hem(.224,.424+widen,.413,coat,fancy?ivory:trim,fancy?10:8,fancy?.029:.012);
    if(fancy){
      hem(.318,.426+widen,.245,num===17?fur:pastel(coat,.25),ivory,10,.031,PI*.68);
      hem(.423,.372+widen,.143,num===17?ivory:coat,trim,10,.028);
      if(detail)for(let j=0;j<20;j++){
        const a=j*PI/10,fold=cos(10*a+PI*.68),r=.431+widen+.032*fold;
        B.ball(ivory,r*sin(a),.333+.011*(1-fold),r*cos(a),.0165);
      }
    }
    if(num===17){
      for(const s of [-1,1])seam(rose,[s*.156,.808],[s*.118,.665],[s*.12,.522],.018);
    }else for(const s of [-1,1]){
      seam(s>0?trim:pastel(trim,.3),[s*.171,.812],[s*.029,.686],[-s*.139,.55],.032);
    }
  } else if(!bare){
    if([1,2,3,6,8,19].includes(num)){
      for(const s of [-1,1]){
        const x=s*.125,y=.526;
        seam(trim,[s*.18,.775],[s*.157,.635],[x,y],.037);
        B.ball(gold,x,y,suitZ(x,y)+.046,.028);
      }
    }
    if(belted){
      B.box(gold,0,.41,.29,.099,.073,.028);
      if(detail)B.box(shadow(trim,.68),0,.41,.303,.056,.037,.008);
    }
  }
  if(detail&&[10,11,13].includes(num)){
    const facing=num===10?'eff8ff':num===11?'e8e1cb':'203e6b';
    for(const side of [-1,1]){
      const trimPath=[[.163,.802],[.089,.705],[.006,.626],[-.113,.554]].map(([x,y])=>[x*side,y,suitZ(x,y)+.033]);
      B.tube(facing,trimPath,.014);
    }
  }
  if(!bespoke&&[0,1,2,6,8,10,11,14].includes(num)){
  B.ball(trim,0,.859,0,.319,.069,.275,0,18);
  B.loop(pastel(trim,.126),0,.83,0,.277,.017,PI/2,0,.925);
  B.ball(num?gold:trim,0,.812,.278,.089,.09,.04,0,14);
  B.star(pastel(gem,.475),0,.812,.322,.071);
  }
  for(const s of [-1,1]){
    const A=s<0?L:R,F=s<0?feet[0]:feet[1];
    const cuff=num?trim:mark;
    // Soft tapered sleeve aligned to the forearm. The curve continues into
    // the paw, so its silhouette remains joined through a full wave.
    const boxing=num===46;
    const gloved=[1,2,3,30,41,46].includes(num);
    const sleeve=({4:fur,7:fur,12:fur,15:fur,18:fur,19:snow,21:ivory,22:fur,23:snow})[num];
    const armDye=pigment(sleeve||(num?coat:fur)),handDye=pigment(boxing?red:gloved?trim:fur);
    const thread=armDye.clone();
    const tank=[4,7,8,12,18,22,27,37,48,50,51].includes(num);
    lay(A,revolve(detail?30:14,detail?36:14,(a,v)=>{
      const y=sin((v-.5)*3.135),r=Math.sqrt(1-y*y)*(.142-.018*y);
      const patch=num&&y>-.241?1:0;
      const edging=sleeve===fur?0:smooth(y,-.332,-.258)*(1-smooth(y,-.185,-.107));
      const wrist=boxing?1.12:tank?.936:1;
      const dx=sin(a)*r*wrist,dy=.254*y;
      const color=thread.copy(handDye).lerp(armDye,patch).lerp(pigment(cuff),edging)
        .multiplyScalar(.896+.104*smooth(y,-1,-.34));
      return [s*.352+dx*.935-s*dy*.358,.605+dy*.935+dx*.358*s,.042-.049*y+cos(a)*r*wrist,color];
    },gloved?0:3));
    if(!boxing){
      const toeDye=gloved?pastel(trim,.29):pastel(fur,.132);
      for(const k of [-1,0,1]){
        const x=s*.413+.052*k,y=.408+Math.abs(k)*.013+s*k*.012;
        puff(A,toeDye,x,y,.127,.048,.047,.052);
      }
      if(detail){
        const pad=gloved?shadow(trim,.647):pastel('ff8c8a',.21);
        A.ball(pad,s*.408,.466,.192,.041,.028,.009,s*.31);
        for(const k of [-1,0,1])A.ball(pad,s*.413+.05*k,.406+.015*Math.abs(k)+s*.01*k,.173,.014,.015,.007);
      }
    }
    const shoe=pigment(boot?trim:fur),sole=pigment(boot?ink:mark);
    lay(F,revolve(detail?36:14,detail?32:13,(a,v)=>{
      const y=sin((v-.5)*3.139),r=Math.sqrt(1-y*y)*(.126-.016*y);
      const x=sin(a)*r,z=cos(a)*r+.026-.031*y;
      const badge=Math.exp(-(((x*s-.078)/.049)**2+((y-.03)/.25)**2));
      const tint=thread.copy(shoe).lerp(sole,[33,34,39,42].includes(num)?0:saturate(badge)*smooth(z,.039,.109));
      return [s*.166+x,.207+.193*y,z,tint.multiplyScalar(1-.168*smooth(y,.158,.812))];
    },boot?0:3));
    puff(F,boot?trim:fur,s*.165,.095,.049,.138,.095,.161);
    if([25,32].includes(num)){
      const dye=num===25?'bcac79':'7aa347';
      F.ball(dye,s*.17,.262,.011,.162,.145,.155,0,12);
      F.cup(pastel(dye,.2),s*.17,.166,.028,.149,.149,.058);
    }
    if(num===28){
      F.ball('176466',s*.165,.063,.153,.148,.054,.309,0,14);
      for(let j=-1;j<=1;j++)
        F.rod('ffdfaa',[s*.165+j*.039,.098,.159],[s*.165+j*.102,.059,.428-.05*Math.abs(j)],.014,.025);
      F.loop('2b928c',s*.166,.22,.02,.13,.019,PI/2);
    }else if([30,41,42,43].includes(num)){
      const sole={30:'152443',41:'aaca26',42:'301c43',43:'4d90ea'}[num];
      F.ball(sole,s*.165,.039,.064,.149,.039,.178,0,14);
      F.ball(trim,s*.165,.107,.117,.139,.08,.125,0,14);
      F.loop(num===30?snow:sole,s*.166,.197,.027,.123,.023,PI/2);
      F.cup(trim,s*.166,.179,.027,.126,.13,.058);
      if(detail&&[41,42].includes(num))for(const y of [.123,.151])F.rod(sole,[s*.165-.056,y,.217],[s*.165+.056,y,.217],.009);
    }else if(boot&&!bespoke){
      F.ball(ink,s*.165,.036,.058,.143,.035,.168,0,14);
      F.ball(coat,s*.165,.102,.143,.129,.067,.093,0,14);
      F.loop(coat,s*.166,.232,.018,.125,.012,PI/2);
      if(detail)for(const y of [.145,.181])F.rod(pastel(trim,.63),[s*.165-.06,y,.164],[s*.165+.06,y,.164],.01);
    }else{
      const toes=pastel(fur,.109);
      for(const k of [-1,0,1])puff(F,toes,s*.164+k*.063,.071,.177-.016*Math.abs(k),.052,.053,.05);
    }

  }
}

function accessories(num,p,H,B,L,R,F){
  const [fur,m,c,t,iris,gem]=p;
  const blush=bright(gem), duo=[-1,1];
  const tophat=(color,band)=>{
    H.cup(color,.06,1.932,-.024,.267,.316,.447,-.124);
    H.ball(color,.036,1.735,0,.5,.053,.403,-.124,16);
    H.cup(band,.045,1.802,-.021,.277,.29,.094,-.124);
    H.star(gold,.108,1.81,.268,.064);
  };
  const flower=(x,y,z,color)=>{
    for(let j=0;j<6;j++){
      const a=TAU*j/6;
      H.ball(color,x+.073*cos(a),y+.073*sin(a),z,.056,.066,.056,a);
    }
    H.ball(gold,x,y,z+.045,.062);
  };
  const bow=(shade,y=.804)=>{
    for(const s of duo) B.ball(shade,s*.081,y,.34,.088,.069,.045,-s*.37);
    B.ball(pastel(shade),0,y,.387,.053);
  };
  const gemVial=(shade,x=.46,y=.615,z=.26)=>{
    R.ball(shade,x,y,z,.121,.128,.12);
    R.cup(pastel(shade),x,y+.128,z,.059,.045,.129);
    R.ball(gold,x,y+.202,z,.059,.024,.059);
    R.star(white,x,y,z+.127,.053);
  };
  if(!num){ B.star(gem,0,.824,-.275,.084);return; }
  if(num<25){
    // Small, shared meshes keep embroidered detail in its parent joint's draw.
    const close=H.detail;
    function bead(part,color,x,y,z,w,h=w,d=w,rz=0,ry=0,rx=0){
      const n=close?(w>.072?16:9):7;
      part.add(shape('beadA'+n,()=>new T.SphereGeometry(1,n,n>12?10:6)),color,x,y,z,w,h,d,rz,ry,rx);
    }
    function stud(part,color,x,y,z,w,h,d,rz=0,ry=0,rx=0){
      part.add(cube,color,x,y,z,w,h,d,rz,ry,rx);
    }
    function seamLine(part,color,pts,r=.006,segments=12){
      const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(vec)),segments,r,5,false);
      part.add(g,color,0,0,0);g.dispose();
    }
    function hoop(part,color,x,y,z,r,wire=.007,sx=1,sy=1,rx=0,rz=0,ry=0){
      const n=close?(r>.14?36:20):14;
      const k=wire/r;
      const g=shape('loopA'+[n,k],()=>new T.TorusGeometry(1,k,6,n));
      const q=new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'ZYX'));
      part.add(g,color,x,y,z,r*sx,r*sy,r,q);
    }
    // Wheel-thrown pottery, turned brass, neck rings and pleats. Bottom to top.
    function turned(part,x,y,z,rows,metal=0,d=1,rz=0){
      const g=revolve(close?36:14,rows.length-1,(a,v)=>{
        const [h,r,dye]=rows[Math.round(v*(rows.length-1))];
        return [r*sin(a),h,r*cos(a)*d,pigment(dye)];
      },metal);
      part.add(g,neutral,x,y,z,1,1,1,rz);g.dispose();
    }
    function plate(part,color,points,z,depth=.022,bevel=.005){
      const p=new T.Shape();
      points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();
      const g=new T.ExtrudeGeometry(p,{depth,bevelSize:bevel,bevelThickness:bevel,bevelEnabled:close,bevelSegments:2});
      part.add(g,color,0,0,z);g.dispose();
    }
    function spokes(part,color,x,y,z,r,n=10){
      hoop(part,color,x,y,z,.77*r,r*.127);
      hoop(part,color,x,y,z,.23*r,r*.083);
      for(let j=0;j<n;j++){
        const a=TAU*j/n;
        stud(part,color,x+r*.896*cos(a),y+r*.896*sin(a),z,.237*r,.18*r,.21*r,a);
        if(j%2===0)stud(part,color,x+r*.45*cos(a),y+r*.45*sin(a),z,.52*r,.09*r,.1*r,a);
      }
    }
    function wrapBand(part,color,y,r,h,d=.87,wire=null){
      const g=revolve(close?48:20,2,(a,v)=>[r*sin(a),y+(v-.5)*h,d*r*cos(a),pigment(color)],0);
      lay(part,g);
      if(wire)for(const s of duo)hoop(part,wire,0,y+s*.5*h,0,r,.005,1,d,PI/2);
    }
    function flaredSleeves(color,lining,edge){
      for(const s of duo){
        const part=s<0?L:R;
        turned(part,s*.35,.6,.043,[
          [-.127,.138,lining],[-.18,.194,lining],[-.18,.215,edge],
          [-.154,.212,edge],[-.148,.21,color],[.065,.144,color],[.13,.131,color],[.188,.087,color]
        ],0,.985,s*.344);
        if(close)hoop(part,edge,s*.386,.494,.043,.2,.004,1,1,PI/2,s*.344);
      }
    }
    function chestPoint(a,y,ease=.011){
      const v=(y-.564)/.372;
      const r=Math.sqrt(Math.max(0,1-v*v))*(1-.101*v-.16*smooth(-v,.42,1));
      return [(.35*r+ease)*sin(a),y,(.298*r+ease)*cos(a)];
    }
    switch(num){
      case 1: { // A pearled pressure suit with an enamel star and segmented hoses.
        const metal='a1afbe',shadowRim='516178';
        for(const s of duo){
          H.ball(metal,s*.558,1.285,-.036,.072,.127,.137);
          hoop(H,'d4f1ff',s*.567,1.285,-.036,.116,.012,1,1,0,0,PI/2);
          const arm=s<0?L:R;
          hoop(arm,t,s*.309,.711,.035,.133,.023,1,1,PI/2,s*.355);
          hoop(arm,metal,s*.387,.513,.068,.144,.016,1,1,PI/2,s*.355);
          if(close){
            hoop(arm,'f6ffff',s*.357,.589,.05,.145,.009,1,1,PI/2,s*.355);
            B.ball(metal,s*.271,.716,-.19,.079,.115,.084);
            seamLine(B,metal,[[s*.24,.688,-.259],[s*.32,.581,-.232],[s*.321,.345,-.176],[s*.205,.337,-.307]],.025);
            seamLine(B,'c1ccdb',[[s*.055,.744,.261],[s*.067,.625,.295],[s*.066,.47,.293]],.005);
            for(let j=0;j<3;j++)stud(B,j===0?t:'75879c',s*.103,.647-.041*j,-.433,.098,.014,.011);
          }
        }
        B.box(metal,0,.58,-.303,.393,.398,.213);
        if(close)B.box('eff5ff',0,.588,-.418,.313,.354,.048);
        turned(B,0,.841,0,[[-.06,.32,t],[-.036,.361,t],[-.023,.369,metal],[0,.397,shadowRim],[.019,.408,'eefaff']],1);
        B.star('99571d',0,.596,.322,.119,.18);
        B.star(gold,0,.598,.338,.103,.18);
        if(close)B.star('ffec86',0,.609,.359,.047,.18);
        break;
      }
      case 2: { // Raised, continuous amber visor and a leather three-spoke wheel.
        H.ball(c,0,1.527,-.129,.555,.403,.411,0,18);
        for(const s of duo){
          H.ball(c,s*.497,1.362,-.077,.092,.207,.167,-s*.16);
          H.ball(t,s*.554,1.314,-.071,.044,.084,.088);
          seamLine(H,t,[[s*.547,1.283,.068],[s*.431,1.496,.211],[s*.36,1.657,.196]],.039);
          if(close){
            hoop(H,'c65c37',s*.588,1.314,-.071,.048,.009,1,1,0,0,PI/2);
            const hand=s===1?R:L;
            for(let k=0;k<3;k++)hand.star(gold,s*(.354+k*.019),.727-k*.061,.162,.022);
            B.star(gold,s*.149,.41,.286,.024);
          }
        }
        const stripe=skinGrid(close?10:5,close?32:14,(u,v)=>{
          const x=(u-.5)*.158,r=Math.sqrt(1-(x/.555)**2),a=.543+2.626*v;
          return [x,1.527+.408*r*sin(a),-.129+.417*r*cos(a),pigment(Math.abs(u-.5)>.46?'bd853e':t)];
        },0);
        lay(H,stripe);
        const profile=(x,v)=>{
          const u=x/.354;
          return [x,1.579+.069*Math.exp(-u*u*30)+.153*v-.056*u*u,.389-.153*u*u-.079*v];
        };
        const g=skinGrid(close?42:12,close?6:2,(u,v)=>{
          const x=(2*u-1)*.354;
          const streak=close&&Math.abs(Math.abs(x)-.17)<.014;
          return [...profile(x,v),pigment(streak?'ffd276':v>.66?'973c1f':'ed862e')];
        },1);
        lay(H,g);
        for(const i of [0,1])seamLine(H,ink,Array.from({length:15},(_,n)=>profile((n-7)*.0506,i)),.019,26);
        for(const s of duo)H.rod(ink,profile(s*.354,0),profile(s*.354,1),.025);
        hoop(B,t,0,.54,.359,.243,.037);
        for(const s of duo){
          B.rod(t,[0,.536,.358],[s*.241,.587,.36],.026);
          hoop(B,c,s*.23,.547,.358,.048,.011,1,1,PI/2);
        }
        B.rod(t,[0,.523,.361],[0,.303,.36],.029);
        B.ball(c,0,.537,.381,.086,.086,.045);
        hoop(B,'bc7437',0,.537,.419,.057,.008);
        break;
      }
      case 3: { // Chamfered titanium armour with cyan seams and a targeting lens.
        const steel='a7bbc8',edge='627482',whiteSteel='d9e8ed';
        for(const s of duo){
          const arm=s===1?R:L;
          B.ball(edge,s*.349,.708,0,.164,.128,.183);
          B.ball(steel,s*.347,.735,0,.161,.107,.189);
          hoop(B,m,s*.351,.684,0,.156,.008,1,1.19,PI/2,s*.18);
          turned(arm,s*.375,.522,.052,[[-.097,.133,edge],[-.077,.155,whiteSteel],[.067,.159,steel],[.128,.132,edge]],1,1,s*.35);
          H.rod(m,[s*.52,1.465,-.093],[s*.622,1.673,-.172],.06,.012);
          H.ball(steel,s*.524,1.33,-.024,.085,.183,.15);
          hoop(H,edge,s*.599,1.329,-.024,.104,.024,1,1.063,0,0,PI/2);
          if(close){
            hoop(H,blush,s*.616,1.329,-.024,.086,.009,1,1.063,0,0,PI/2);
            arm.box(m,s*.444,.521,.209,.034,.093,.013,s*.3);
            seamLine(B,blush,[[s*.284,.646,.23],[s*.174,.557,.337],[s*.14,.433,.341]],.009);
            B.rod(edge,[s*.263,.525,.244],[s*.161,.454,.303],.012);
          }
        }
        plate(B,steel,[[-.234,.693],[-.202,.779],[0,.734],[.202,.779],[.234,.693],[.116,.531],[0,.491],[-.116,.531]],.272,.046);
        B.star(edge,0,.638,.336,.139);
        B.star(blush,0,.638,.364,.115);
        B.star(white,0,.638,.417,.055);
        hoop(H,m,.206,1.285,.464,.142,.01);
        if(close){
          hoop(H,'ccfcff',.207,1.285,.467,.11,.003);
          for(const s of duo)stud(H,blush,.224,1.285+.153*s,.452,.331,.009,.014);
          H.rod(m,[.392,1.435,.452],[.438,1.168,.362],.009);
          H.rod(m,[.438,1.168,.362],[.56,1.292,.092],.015);
          hoop(H,m,.39,1.302,.431,.044,.006);
        }
        break;
      }
      case 4: { // Obsidian velvet, high lapels and an orbital star chart.
        for(let j=0;j<(close?3:1);j++){
          hoop(H,j===1?'baa8de':'67607f',0,1.39,-.297,.753+.026*j,.008,1,1.02,.16*j,.066*j);
        }
        for(const s of duo){
          H.star(blush,s*.747,1.226,-.268,.043);
          B.rod(c,[s*.105,.763,-.071],[s*.575,1.03,-.25],.134,.017);
          const edge='9e82df';
          const shapeAt=(u,v)=>{
            const x=.118+.423*u+.375*u*v;
            return [s*x,.855+.173*u-.657*v+.091*cos(1.65*u*TAU)*v,-.172-.239*v-.099*sin(u*PI)+.066*cos(3*PI*u)*v];
          };
          const cape=skinGrid(close?36:12,close?14:4,(u,v)=>[...shapeAt(u,v),pigment(c).clone().lerp(pigment(t),.53*u+.118*sin(7*PI*u))],0,s===1);
          lay(B,cape);
          if(close){
            const back=skinGrid(28,8,(u,v)=>{const [x,y,z]=shapeAt(u,v);return [x,y,z-.006,pigment(c)]},0,s<0);lay(B,back);
            seamLine(B,edge,Array.from({length:14},(_,j)=>shapeAt(j/13,1)),.008,28);
            for(let k=0;k<23;k++){
              const [x,y,z]=shapeAt(.21+((k*7)%23)/30,.13+((k*13)%23)/29);
              B.star(k%4===0?white:t,x,y,z+.007,k%4===0?.018:.009);
            }
          }
        }
        turned(B,0,.785,-.134,[[0,.253,c],[.084,.449,c],[.238,.58,c],[.249,.586,t]],0,.656);
        break;
      }
      case 5: { // Stepped frames, four-button jacket and light cube.
        for(const s of duo){
          stud(H,ink,s*.207,1.423,.441,.384,.041,.038);
          stud(H,ink,s*.38,1.321,.451,.037,.205,.035);
          stud(H,ink,s*.051,1.321,.451,.038,.205,.038);
          stud(H,'795577',s*.217,1.132,.447,.258,.019,.022);
          for(const j of duo)stud(H,ink,s*.217+j*.129,1.177,.452,.024,.078,.022);
          H.rod(ink,[s*.384,1.415,.443],[s*.516,1.362,-.013],.022);
          if(close){
            stud(H,'e5deff',s*.309,1.323,.453,.014,.106,.013,-.24);
            stud(H,'e5deff',s*.278,1.343,.454,.011,.064,.012,-.24);
            stud(B,ink,s*.219,.461,.252,.077,.024,.021,-s*.91);
          }
        }
        stud(H,ink,0,1.385,.447,.086,.042,.038);
        B.rod('48404a',[0,.757,.263],[0,.405,.317],.014);
        for(const s of duo){
          stud(B,ink,-.133,.583,.304,s>0?.055:.145,s>0?.145:.055,.016);
          for(let j=0;j<2;j++){
            const sign=j?1:-1;
            stud(B,sign===s?m:rose,-.133+.035*s*(1-j),.583+.035*s*j,.321,.036,.036,.018);
            bead(B,[gold,'4bd1ea',rose,m][j+(s+1)],.14+.055*s*(1-j),.588+.052*s*j,.294,.025);
          }
        }
        const x=.492,y=.571,z=.26;
        bead(R,fur,.426,.503,.147,.075,.071,.079);
        R.box('46ccb6',x,y,z,.206,.206,.206,0,.603);
        if(close){
          for(const a of [-.968,.603]){
            for(const s of duo){
              const local=(u,v)=>[x+u*cos(a)+.106*sin(a),y+v,z+.106*cos(a)-u*sin(a)];
              R.rod(blush,local(s*.074,-.073),local(s*.074,.073),.008);
              R.rod(blush,local(-.074,s*.073),local(.074,s*.073),.008);
            }
            R.star(white,x+.109*sin(a),y,z+.109*cos(a),.049);
          }
        }
        break;
      }
      case 6: { // Raised nose and tail, magnetic thrusters and collar headphones.
        const rubber='222849',metal='718cce',lemon='dff442';
        const board=(u,v,h=0)=>{
          const a=2*u-1,b=2*v-1;
          return [a*.72+.031*b,.036+.095*a**4+.058*a+.048*b+h,.032-.249*b*(1-.31*a**8)];
        };
        lay(B,skinGrid(close?39:15,4,(u,v)=>[...board(u,v),pigment(rubber)],1));
        lay(B,skinGrid(close?39:15,4,(u,v)=>[...board(u,v,-.055),pigment(metal)],1,true));
        for(const s of duo){
          const v=s>0?1:0;
          seamLine(B,metal,Array.from({length:15},(_,j)=>board(j/14,v,-.024)),.03,24);
          seamLine(B,blush,Array.from({length:15},(_,j)=>board(j/14,v-.08*s,.006)),.008,24);
          B.rod(metal,board(v,0,-.023),board(v,1,-.023),.028);
          B.ball(rubber,s*.437,-.006+s*.036,.022,.143,.079,.133);
          B.ball(blush,s*.437,-.041+s*.036,.022,.112,.053,.127);
          const a=s>0?R:L;
          hoop(a,t,s*.372,.543,.059,.144,.018,1,1,PI/2,s*.355);
          B.ball(rubber,s*.169,.714,.249,.111,.124,.072,.32*s);
          hoop(B,'577bad',s*.171,.711,.302,.082,.009);
          if(close){
            hoop(B,lemon,s*.171,.711,.314,.055,.005);
            a.rod(blush,[s*.277,.73,.131],[s*.376,.571,.201],.014);
            B.rod('77eaf5',[s*.205,.549,.265],[s*.293,.63,.178],.015);
            hoop(B,lemon,s*.436,-.065+s*.036,.026,.106,.011,1,1,PI/2);
          }
        }
        B.rod(t,[-.061,.756,.274],[.055,.422,.32],.018);
        seamLine(B,rubber,[[-.186,.74,.191],[0,.877,-.273],[.186,.74,.191]],.04,29);
        break;
      }
      case 7: { // Bronze eyewear, two usable spanners and a hand-cut cog.
        const brass='c99045',shine='ffdf84',leather='522e23';
        // Curved collar, wide saddle belt and brass-trimmed leather waistcoat.
        lay(B,revolve(close?48:16,close?16:7,(a,v)=>{
          const y=.341+.492*v+.034*cos(7*a)*(1-v);
          return [...chestPoint(a,y,.019),pigment(c).clone().multiplyScalar(.88+.072*cos(9*a))];
        },0));
        wrapBand(B,leather,.444,.364,.07,.857,brass);
        for(const s of duo){
          const strap=[chestPoint(0,.637,.034),chestPoint(.483*s,.701,.032),chestPoint(.872*s,.805,.034)];
          seamLine(B,leather,strap,.033);
          if(close){
            seamLine(B,brass,strap.map(([x,y,z])=>[x,y,z+.031]),.005);
            for(let j=0;j<5;j++){
              const u=(j+1)*.093;
              bead(B,shine,...chestPoint(s*u,.368-.012*j,.021),.005);
            }
          }
        }
        for(const s of duo){
          H.ball(leather,s*.204,1.656,.242,.145,.128,.061,-s*.247);
          H.ball('9b653f',s*.204,1.666,.29,.111,.093,.037,-s*.247);
          hoop(H,brass,s*.204,1.663,.301,.127,.02,1,.863,-.395,-s*.247);
          seamLine(H,leather,[[s*.316,1.634,.238],[s*.432,1.518,.173],[s*.516,1.423,.031],[s*.493,1.405,-.144]],.035);
          B.box(leather,s*.186,.45,.259,.147,.133,.045,0,s*.53);
          if(close){
            hoop(H,shine,s*.204,1.672,.316,.096,.006,1,.863,-.326,-s*.247);
            bead(H,'ffcf93',s*.194-.027,1.701,.317,.031,.017,.008,.35);
            H.box(brass,s*.416,1.542,.199,.041,.064,.045,-s*.61);
            B.rod(brass,[s*.259,.397,.212],[s*.259,.483,.219],.011);
            spokes(B,brass,s*.207,.652,.261,.052,8);
            for(let j=0;j<3;j++){
              const x=s*(.15+.033*j);
              B.rod(j===2?brass:'c5c5bd',[x,.51,.253],[x+.01,.566+.016*(j%2),.257],.009);
              hoop(B,brass,x+.01,.572+.016*(j%2),.258,.015,.005);
            }
          }
        }
        H.rod(brass,[-.088,1.667,.308],[.088,1.667,.308],.023);
        B.box(brass,0,.454,.324,.102,.082,.025);
        stud(B,leather,0,.454,.342,.063,.042,.012);
        if(close)spokes(B,shine,0,.715,.283,.083);
        spokes(L,brass,-.471,.605,.22,.109,12);
        bead(L,fur,-.44,.51,.154,.075,.087,.082);
        // Open jaws at both ends instead of a closed ring.
        R.rod(brass,[.285,.251,.217],[.65,.539,.198],.038);
        for(const s of duo){
          const x=s>0?.653:.283,y=s>0?.541:.248;
          seamLine(R,brass,[[x+s*.079,y-s*.016,.208],[x+s*.043,y-s*.048,.208],[x-s*.028,y-s*.035,.208],[x-s*.058,y+s*.033,.208],[x-s*.015,y+s*.084,.208]],.026);
        }
        bead(R,fur,.44,.411,.206,.09,.069,.075);
        break;
      }
      case 8: { // Twin radio dishes, illuminated aerials and a wireframe radar.
        const frost='c4efff',steel='97bfd8';
        seamLine(H,steel,[[-.511,1.362,.117],[-.329,1.68,.057],[0,1.773,.047],[.329,1.68,.057],[.511,1.362,.117]],.019,30);
        for(const s of duo){
          H.rod(steel,[s*.098,1.73,0],[s*.185,2.026,0],.012);
          hoop(H,frost,s*.161,1.95,0,.091,.009,1,1,PI/2,-s*.335);
          H.star(blush,s*.19,2.056,0,.05);
          H.ball(m,s*.495,1.357,.103,.045,.081,.043);
          if(close)H.rod(m,[s*.454,1.479,.096],[s*.516,1.389,.077],.012);
          B.star(white,s*.215,.412,.248,.031);
          if(close){
            H.rod(m,[s*.103,1.734,0],[s*.234,1.975,0],.006);
            B.rod(t,[s*.233,.74,.174],[s*.167,.487,.297],.014);
            for(let j=0;j<3;j++){
              const d=j*.067;
              seamLine(H,bright('9af7ff',1.25),[[s*(.574+d),1.269-.054*j,-.023],[s*(.616+d),1.381,0],[s*(.595+d),1.506+.054*j,.014]],.009);
            }
          }
        }
        // The four-sided frame meets the right palm. Inner circles are open.
        const point=(x,y)=>[.472+x+.1*y,.605+y,.319-.17*x];
        for(const s of duo){
          R.rod(frost,point(.236*s,-.215),point(.236*s,.215),.009);
          R.rod(frost,point(-.236,s*.215),point(.236,s*.215),.009);
        }
        for(let j=1;j<=(close?4:2);j++)hoop(R,blush,.472,.605,.319,j*.039,.004,1,1,0,0,.17);
        R.rod(frost,point(-.13,-.102),point(.128,.095),.005);
        R.rod(frost,point(-.101,.128),point(.085,-.144),.005);
        R.star(white,...point(.155,.144),.032);
        R.star(white,...point(-.166,-.132),.027);
        break;
      }
      case 9: { // A soft lion ruff encircles the ears, with embroidered red panels.
        const honey='e4ae61',mane='fff0cc',edge='ffe194';
        for(let k=0;k<(close?28:15);k++){
          const a=-.48+(PI+.96)*k/(close?27:14),x=.516*cos(a),y=1.34+.427*sin(a),z=.069+.052*sin(a);
          const bias=.061*sin(k*13);
          bead(H,k%3?mane:'f4d49e',x,y,z,.143,.122,.161,a+.31*sin(k*2));
          if(close)bead(H,k%2?ivory:mane,x*.997,y-.029,z-.145,.145,.108,.119,a+PI*.38);
          if(close){
            for(let j=-1;j<=1;j++){
              const w=.025*j;
              bead(H,j===1?mane:ivory,x+w*cos(a),y+w*sin(a),z+.07+bias,.101,.042,.066,a+PI*.25+.065*j);
            }
          }
        }
        for(const s of duo){
          const arm=s<0?L:R;
          hoop(arm,gold,s*.378,.526,.07,.148,.019,1,1,PI/2,s*.35);
          const flap=(u,v)=>{
            const a=.055+1.391*u+.394*(1-v);
            const r=.411-.188*v+.046*sin(PI*v)+.015*cos(8*a);
            return [s*r*sin(a),.364+.421*v+.042*sin(PI*u),r*cos(a)];
          };
          lay(B,skinGrid(close?24:10,close?16:5,(u,v)=>[...flap(u,v),pigment(c)],0,s<0));
          for(const k of [0,1]){
            const bound=Array.from({length:15},(_,j)=>k?flap(.017,j/14):flap(j/14,.011));
            seamLine(B,gold,bound,.013,24);
          }
          seamLine(B,honey,[[s*.026,.716,.348],[s*.193,.512,.325],[s*.437,.337,.254],[s*.567,.284,.281]],.026);
          if(close){
            for(const v of [.221,.569]){
              for(const i of duo){
                const pts=Array.from({length:18},(_,j)=>{
                  const a=(j/17)*TAU*1.2,eps=.021+.05*j/17;
                  const [x,y,z]=flap((v<.5?.292:.314)+i*(.068+eps*cos(a)),v+eps*sin(a));
                  return [x+s*.008,y,z+.006];
                });
                seamLine(B,edge,pts,.005,22);
              }
            }
            seamLine(B,edge,Array.from({length:14},(_,j)=>flap(j/13,.072)),.004);
          }
        }
        B.ball(gold,0,.698,.346,.109,.117,.103);
        hoop(B,honey,0,.689,.346,.109,.009,1,1,PI/2);
        stud(B,'683a22',0,.645,.438,.015,.052,.012);
        bead(B,choc,0,.633,.435,.018,.016,.009);
        if(close)bead(B,'fff4a9',-.034,.741,.437,.02,.011,.006,.26);
        break;
      }
      case 10: { // Qinghua glaze and the same blue wave stitch across the hem.
        const cobalt='244d96',cornflower='7bace4',glaze='f1f9ff';
        flaredSleeves(glaze,cobalt,cobalt);
        turned(L,-.452,.523,.21,[
          [-.046,.001,cobalt],[-.044,.082,cobalt],[-.023,.085,glaze],[.016,.117,glaze],[.084,.121,glaze],
          [.127,.105,cornflower],[.159,.057,cobalt],[.193,.042,glaze],[.228,.04,glaze],
          [.248,.066,cobalt],[.261,.058,cobalt],[.251,.032,cornflower],[.221,.025,cobalt]
        ]);
        bead(L,fur,-.408,.467,.211,.092,.065,.088);
        hoop(L,cobalt,-.452,.52,.21,.109,.007,1,1,PI/2);
        hoop(L,cobalt,-.452,.637,.21,.112,.007,1,1,PI/2);
        wrapBand(B,cobalt,.537,.352,.061,.899,glaze);
        if(close){
          for(let i=0;i<8;i++){
            const a=i*PI/4;
            bead(L,cobalt,-.452+.12*sin(a),.585,.21+.12*cos(a),.017,.039,.017,.44);
            bead(B,glaze,.361*sin(a),.533,.328*cos(a),.023);
          }
          for(let j=-3;j<=3;j++){
            const center=j*.353;
            for(let k=0;k<3;k++){
              const pts=Array.from({length:10},(_,i)=>{
                const a=PI*i/9,h=.023+(.041+.018*k)*sin(a);
                const u=center+.173*cos(a),r=.418-h*.417+.012*cos(8*u);
                return [r*sin(u),.244+h+.011*(1-cos(8*u)),r*cos(u)];
              });
              seamLine(B,k===1?cornflower:glaze,pts,k===1?.005:.008);
            }
            if(j%2===0)B.star(glaze,.383*sin(center),.398,.383*cos(center),.029);
          }
          for(const s of duo){
            B.rod(glaze,[s*.173,.522,.288],[s*.171,.428,.325],.006);
            bead(B,cobalt,s*.171,.403,.331,.032);
            hoop(B,glaze,s*.171,.401,.332,.033,.004,1,1,PI/2);
          }
        }
        break;
      }
      case 11: { // Woven bamboo crown with a finished underside and wood grain.
        const reed='bea06a',weave='876239',stock='94512a';
        const canopy=(u,v,under=false)=>{
          const a=u*TAU,h=1-v;
          const r=.039+.722*v;
          const y=1.615+.398*h**1.153-.095*r*sin(a)-(under?.026:0);
          return [r*sin(a),y,r*cos(a)-.032];
        };
        for(const inside of [false,true]){
          const cap=skinGrid(close?96:25,close?24:7,(u,v)=>{
            const k=Math.round(u*96),j=Math.round(v*24);
            return [...canopy(u,v,inside),pigment(inside?weave:reed).clone().multiplyScalar(close?(.88+.134*cos(PI*(k+j))):1)];
          },0,!inside);
          lay(H,cap);
        }
        hoop(H,weave,0,1.603,-.032,.759,.024,1,1,PI/2,-.095);
        if(close){
          for(let i=1;i<9;i++){
            const v=i*.109,r=.039+.722*v;
            hoop(H,weave,0,1.615+.398*(1-v)**1.153,-.032,r,.004,1,1,PI/2,-.095);
          }
          for(let i=0;i<22;i++){
            const pts=Array.from({length:8},(_,j)=>canopy(i/22,j/7));
            seamLine(H,i%2?weave:'e4c98d',pts,.005,8);
          }
        }
        H.ball(weave,0,2.012,-.032,.052,.019,.052);
        H.ball(weave,0,1.739,-.028,.24,.09,.241);
        wrapBand(B,'88a761',.529,.358,.091,.892,'d7ddb3');
        for(const s of duo)hoop(s<0?L:R,'d7d8cf',s*.379,.541,.057,.15,.039,1,1,PI/2,s*.35);
        plate(L,stock,[[-.746,.089],[-.725,.177],[-.382,.53],[-.321,.485],[-.663,.127]],.186,.051);
        bead(L,fur,-.407,.473,.195,.07,.059,.076);
        L.rod('704525',[-.362,.502,.213],[-.189,.706,.231],.035);
        L.rod(choc,[-.461,.579,.217],[-.271,.408,.213],.039);
        if(close){
          L.rod('ce915b',[-.387,.472,.248],[-.712,.135,.248],.006);
          for(const p of [[-.208,.68,.269],[-.415,.537,.25]])L.star(mint,...p,.021);
        }
        break;
      }
      case 12: { // Ingot, hongbao knot, raised paw and a pierced cash coin.
        const yellow='ffdf76',honey='cb8127',wire='ffda75';
        const bibPoint=(u,v)=>{
          const h=.295+.492*v+.192*Math.abs(u)*(1-v);
          return chestPoint(u*(1.148-.428*v),h,.016);
        };
        lay(B,skinGrid(close?32:12,close?24:8,(u,v)=>[...bibPoint(u*2-1,v),pigment(c)],0));
        H.cup(gold,0,1.785,.012,.113,.17,.103);
        H.ball(yellow,0,1.834,.014,.11,.08,.097);
        for(const s of duo){
          H.ball(gold,s*.133,1.826,.017,.051,.104,.087,-s*.754);
          seamLine(B,wire,Array.from({length:13},(_,j)=>bibPoint(s*j/12,.006)),.009);
          seamLine(B,wire,Array.from({length:13},(_,j)=>bibPoint(s*.991,j/12)),.009);
          if(close){
            for(let i=0;i<17;i++){
              const [x,y,z]=bibPoint(s*.921,i/17);
              bead(B,'e48836',x,y,z+.002,.005);
            }
          }
        }
        const x=.478,y=.304,z=.233;
        const face=(u,v)=>{
          const a=u*TAU,inside=.081/Math.max(Math.abs(cos(a)),Math.abs(sin(a)));
          const r=inside+(.246-inside)*v;
          return [x+r*cos(a),y+r*sin(a)];
        };
        for(const s of duo){
          lay(R,skinGrid(close?48:16,1,(u,v)=>[...face(u,v),z+.022*s,pigment(gold)],1,s>0));
          stud(R,yellow,x+s*.083,y,z,.014,.172,.064);
          stud(R,yellow,x,y+s*.083,z,.172,.014,.064);
        }
        hoop(R,honey,x,y,z,.244,.024);
        hoop(R,yellow,x,y,z+.02,.235,.012);
        bead(R,fur,.417,.51,.224,.089,.067,.081);
        if(close){
          for(let k=0;k<4;k++){
            const a=PI*.5*k;
            hoop(B,wire,.045*sin(a),.659+.045*cos(a),.303,.03,.009);
          }
          B.cup(gold,0,.508,.333,.032,.014,.153);
          for(const s of duo){
            hoop(B,yellow,s*.14,.501,.291,.031,.008);
            B.star(gold,s*.188,.492,.267,.028);
          }
        }
        break;
      }
      case 13: { // Ink-spattered robe, bamboo pole and warm ribbed paper lantern.
        const navy='233967',paper='f69342',rim='9a492b';
        flaredSleeves(c,navy,navy);
        wrapBand(B,navy,.526,.355,.054,.9,'f2c59a');
        bead(R,fur,.418,.47,.154,.066,.065,.066);
        R.rod(choc,[.39,.417,.148],[.865,1.014,.159],.019);
        R.rod(ink,[.834,.968,.158],[.834,.854,.158],.009);
        R.ball(paper,.834,.674,.159,.159,.188,.159);
        R.ball(bright('ffb032',1.3),.834,.652,.173,.153,.144,.153);
        for(const y of [.504,.837])R.cup(rim,.834,y,.159,.077,.077,.038);
        R.cup('c9572f',.834,.399,.159,.034,.01,.137);
        R.star(bright('ffd559'),.834,.661,.326,.052);
        if(close){
          for(let i=-4;i<=4;i++){
            const r=.16*Math.sqrt(1-(i*.19)**2);
            hoop(R,'cf6031',.834,.674+.0356*i,.159,r,.004,1,1,PI/2);
          }
          for(const a of [-.682,.499,1.186]){
            const y=.355+.03*sin(6*a),r=.395;
            for(let k=0;k<7;k++){
              const h=k*2.4;
              bead(B,'1b253a',r*sin(a)+.049*cos(h),y+.042*sin(h),r*cos(a)-.023*cos(h),.008+.003*(k%3));
            }
            bead(B,'1b253a',r*sin(a),y,r*cos(a),.034,.038,.025);
          }
          for(const s of duo)bead(s<0?L:R,navy,s*.379,.617,.223,.023,.021,.022);
        }
        break;
      }
      case 14: { // Osmanthus blossoms, a glazed pestle and broad trailing silk.
        const jade='acd3ad',glaze='e0ebbe';
        for(const s of duo){
          for(let k=0;k<5;k++){
            const a=k*TAU/5;
            bead(H,k%2?ivory:'ffd07b',s*.405+.034*cos(a),1.623+.034*sin(a),.186,.027);
          }
          bead(H,gold,s*.405,1.623,.204,.021);
          const curve=new T.CatmullRomCurve3([[s*.157,.767,-.178],[s*.751,1.415,-.212],[s*.727,.873,-.239],[s*.537,.488,-.293],[s*.815,.228,-.254]].map(vec));
          for(const front of (close?[false,true]:[true])){
            const silk=skinGrid(close?48:18,3,(u,v)=>{
              const p=curve.getPoint(u),d=curve.getTangent(u);
              const w=.106*(v-.5)*(.79+.47*sin(u*11.7)**2);
              return [p.x+w*d.y,p.y-w*d.x,p.z+.043*sin(u*TAU*2+v)+(front?0:.002),pigment(v===0?jade:'f7f0dd')];
            },0,front);
            lay(B,silk);
          }
        }
        bead(R,fur,.402,.478,.199,.081,.072,.089);
        turned(R,.445,.46,.266,[[0,.012,jade],[.012,.101,jade],[.04,.097,glaze],[.069,.149,jade],[.164,.186,jade],[.178,.19,glaze],[.177,.161,jade],[.071,.083,jade]]);
        R.rod(glaze,[.419,.53,.267],[.589,.836,.269],.039,.026);
        R.ball('f2e1ac',.594,.851,.269,.045);
        if(close)hoop(R,'e7f1dd',.445,.629,.266,.188,.008,1,1,PI/2);
        break;
      }
      case 15: { // Scalloped scales, filigree fins and two orbiting koi.
        const peach='f9ae86',coral='e1472f';
        for(const s of duo){
          const sail=[[s*.426,1.769],[s*.641,1.866],[s*.611,1.746],[s*.641,1.671],[s*.477,1.591]];
          plate(H,peach,sail,.016,.017);
          if(close){
            for(const j of [1,2,3])H.rod('ffdca3',[s*.433,1.602,.049],[...sail[j],.049],.006);
          }
          const x=s*.757,y=s>0?.47:1.337;
          bead(B,ivory,x,y,-.018,.109,.052,.065,s*.71);
          bead(B,coral,x+s*.033,y+.03,.018,.064,.048,.05,s*.71);
          bead(B,ink,x+s*.066,y+.051,.066,.009);
          for(const k of duo)bead(B,peach,x-s*(.104+k*.023),y-.1+k*.014,0,.024,.078,.021,-s*.58+k*.55);
          const arm=s>0?R:L;
          turned(arm,s*.362,.578,.05,[[-.103,.125,peach],[-.077,.168,'f7b7a5'],[.027,.139,'f5a898'],[.109,.169,'ffe4d0'],[.132,.129,coral]],0,1,s*.35);
        }
        if(close){
          for(let j=0;j<4;j++)for(let k=-4;k<5;k++){
            const a=(k+(j%2)*.5)*.305;
            seamLine(B,'ffd38d',Array.from({length:9},(_,i)=>{
              const u=a+.159*cos(i*PI/8),v=.275+.065*j-.034*sin(i*PI/8);
              const r=.43-.435*(v-.251)+.012*cos(8*u);
              return [r*sin(u),v,r*cos(u)];
            }),.005,9);
          }
        }
        break;
      }
      case 16: { // Bamboo leaf, stone bracelet and lidded celadon gaiwan.
        const tea='6e9578',rim='c4d3b2';
        flaredSleeves('d6c5a2','6c8969',tea);
        for(const j of [-1,0,1])H.ball('689238',-.478-.04*(j+1),1.586-.061*j,.12,.032,.108,.024,.846+j*.42);
        turned(B,0,.45,.376,[
          [-.02,.01,tea],[0,.103,tea],[.029,.1,tea],[.05,.135,rim],[.15,.198,tea],[.171,.205,rim],
          [.169,.17,'634329'],[.19,.144,rim],[.216,.079,tea],[.221,.013,tea]
        ],1);
        B.ball(tea,0,.68,.377,.037,.026,.037);
        if(close){
          for(let j=0;j<14;j++){
            const a=TAU*j/14;
            bead(L,j%2?'946740':'ba8b52',-.412+.123*sin(a),.431+.038*sin(a),.079+.123*cos(a),.029);
          }
          seamLine(B,'e7ead3',[[.018,.666,.374],[.098,.755,.352],[.037,.806,.332]],.006);
        }
        break;
      }
      case 17: { // Lacquered strawberry beret and two tiers of picot-edged cream.
        const berry='ca1c3b',jam='a01b38',icing='fff7de',pip='ffdc88';
        const hat=revolve(close?56:21,close?23:9,(a,v)=>{
          const e=PI*(v-.5)*.999,r=cos(e)*(1-.151*sin(e));
          return [.345*r*sin(a),.177*sin(e),.292*r*cos(a),pigment(jam).clone().lerp(pigment(berry),smooth(v,.246,.53))];
        },1);
        H.add(hat,neutral,.093,1.73,.058,1,1,1,-.215);hat.dispose();
        hoop(H,jam,.077,1.654,.058,.336,.013,1,.85,PI/2,-.215);
        const place=(a,e)=>{
          const r=cos(e)*(1-.151*sin(e)),x=.345*r*sin(a),y=.177*sin(e);
          return [.093+x*.977+y*.213,1.73+y*.977-x*.213,.058+.292*r*cos(a)];
        };
        const n=close?17:10;
        for(let i=0;i<n;i++){
          const a=i*TAU/n;
          bead(H,pip,...place(a,.078),.008,.014,.009,-.215);
          if(close)bead(H,pip,...place(a+PI/n,.583),.008,.014,.009,-.215);
        }
        for(let i=0;i<4;i++){
          const a=TAU*i/4;
          bead(H,'56792c',.128+.05*sin(a),1.902,.057+.05*cos(a),.038,.027,.081,.225,a);
        }
        H.rod('477329',[.13,1.875,.051],[.194,1.978,.037],.023,.017);
        if(close){
          seamLine(H,'ff9a9d',[place(-.666,.383),place(-.518,.446),place(-.375,.448)],.009);
          bead(H,'ffe3d7',...place(-.301,.455),.015,.013,.01);
          for(let j=0;j<48;j++){
            const a=TAU*j/48,fold=cos(10*a),r=.457+.029*fold;
            bead(B,icing,r*sin(a),.226+.012*(1-fold),r*cos(a),.032,.023,.032);
          }
          for(const s of duo){
            const arm=s<0?L:R;
            for(let j=0;j<12;j++){
              const a=TAU*j/12;
              bead(arm,s*sin(a)>0?icing:'ffcfbe',s*.324+.131*sin(a),.68+.044*s*sin(a),.022+.13*cos(a),.04,.025,.038);
            }
          }
        }
        for(const y of [.672,.568]){
          B.ball(berry,0,y,.31,.032,.038,.029);
          hoop(B,'ec9f90',0,y,.319,.036,.005);
          if(close)bead(B,icing,-.01,y+.012,.34,.007);
        }
        break;
      }
      case 18: { // Puffed chef's toque, wire whisk and caramel pudding on silver.
        const caramel='8e3a1b',custard='ffc358',band='ba7041',silver='bac4cf';
        turned(H,0,1.776,0,[[-.083,.165,snow],[-.06,.183,snow],[.047,.181,snow],[.06,.193,'e3e4e9'],[.087,.191,snow]]);
        for(let j=0;j<8;j++){
          const a=TAU*j/8;
          bead(H,snow,.128*sin(a),1.948,.127*cos(a),.131,.149,.124);
        }
        H.ball(snow,0,1.97,0,.163,.15,.162);
        const apron=(u,v)=>{
          const a=(u*2-1)*(.792-.078*v);
          const h=.207+.274*v+.052*(1-v)*Math.abs(u*2-1)**8;
          const r=.207+.117*Math.sin(v*PI*.5);
          return [(r+.064)*sin(a),h,r*cos(a)];
        };
        lay(B,skinGrid(close?22:12,8,(u,v)=>[...apron(u,v),pigment(snow)],0));
        for(const i of [0,1]){
          seamLine(B,band,Array.from({length:11},(_,j)=>apron(j/10,i)),.012,12);
          seamLine(B,band,Array.from({length:11},(_,j)=>apron(i,j/10)),.012,12);
        }
        wrapBand(B,band,.481,.365,.035,.867);
        const x=.527,y=.57,z=.224;
        turned(R,x,y,z,[[0,.01,silver],[.011,.186,silver],[.038,.216,'e7ebf3'],[.028,.116,silver],[.024,.002,silver]],1);
        turned(R,x,y,z,[[.021,.145,custard],[.042,.148,custard],[.159,.112,custard],[.183,.114,caramel],[.196,.106,caramel],[.199,.001,caramel]],1);
        bead(R,fur,.432,.516,.189,.093,.091,.115);
        L.rod(silver,[-.375,.339,.16],[-.58,.672,.182],.024);
        for(let j=0;j<(close?7:3);j++){
          const a=TAU*j/7;
          seamLine(L,'a0a0a5',[[-.58,.672,.182],[-.659+.048*cos(a),.806+.029*cos(a),.183+.057*sin(a)],[-.744+.088*cos(a),.94+.051*cos(a),.192+.103*sin(a)],[-.783,1.007,.197]],.007,18);
        }
        if(close){
          for(const s of duo)bead(R,caramel,x+.066*s,y+.157,z+.097,.021,s>0?.043:.028,.012);
          for(const j of [0,1])bead(B,gold,.031,.558+j*.095,.306,.016);
          hoop(L,'515960',-.567,.65,.181,.026,.006,1,1,PI/2,.521);
        }
        break;
      }
      case 19: { // Curled stripe straw, lemon pin, soda bubbles and suspended ice.
        const ice='e4ffff',sea='56cfd4',lemon='ffe77c';
        const curl=u=>[.033+.096*sin(TAU*u)+.043*u,1.75+.208*u+.063*(1-cos(TAU*u)),.059+.04*sin(PI*u)];
        const twist=[...Array.from({length:20},(_,j)=>curl(j/19)),[.157,2.063,.045]];
        seamLine(H,ice,twist,.023,45);
        if(close){
          for(let j=0;j<19;j+=2)H.rod(sea,twist[j],twist[j+1],.024);
        }
        H.ball(lemon,-.407,1.514,.237,.091,.091,.027);
        hoop(H,'ffc645',-.407,1.514,.26,.084,.009);
        for(let j=0;j<8;j++){
          const a=j*PI/4;
          H.rod(ice,[-.407,1.514,.266],[-.407+.077*cos(a),1.514+.077*sin(a),.266],.004);
        }
        const x=.462,y=.397,z=.258;
        turned(R,x,y,z,[
          [0,.002,ice],[.006,.108,ice],[.038,.116,'bbecff'],[.07,.11,'78cee5'],[.274,.132,'63c8de'],
          [.293,.132,'99f1f3'],[.302,.129,'befffe'],[.305,.001,'7addf2']
        ],1);
        hoop(R,'b4d9df',x,y+.36,z,.14,.009,1,1,PI/2);
        for(const s of duo)R.rod(ice,[x+s*.108,y+.042,z],[x+s*.14,y+.36,z],.006);
        R.star('c8fbff',x-.023,y+.151,z+.126,.052);
        if(close){
          for(let i=0;i<14;i++){
            const a=i*1.927,h=.073+.185*((i*7)%13)/13,r=.107+.074*h;
            hoop(R,ice,x+r*sin(a),y+h,z+r*cos(a),.009+.006*(i%2),.0035,1,1,0,0,a);
            if(a%TAU<PI)hoop(B,'c8f1ff',.19*sin(a),.566+.115*cos(a),.31,.009+.005*(i%3),.0035);
          }
          for(let i=0;i<4;i++)hoop(R,'b5eff8',x+.027*i,y+.391+.064*i,z,.019+.006*(i%2),.004);
          seamLine(R,'dcfcff',[[x-.048,y+.038,z+.104],[x-.048,y+.204,z+.116],[x-.049,y+.35,z+.126]],.006);
        }
        break;
      }
      case 20: { // Ramen: egg, scallions, narutomaki, fine noodles and rising steam.
        const broth='ae6530',navy='252e54',rice='fff8e4';
        const headband=revolve(close?64:21,4,(a,v)=>{
          const y=1.477+.107*v,yn=(y-1.286)/.465;
          const r=Math.sqrt(1-yn*yn)*(1-.112*yn);
          return [(.535*r+.018)*sin(a),y,(.465*r+.017)*cos(a),pigment(rice)];
        },0);
        lay(H,headband);
        for(const s of duo)bead(H,rice,-.454,1.529+s*.053,-.22,.137,.05,.037,-s*.637);
        const y=.41,z=.431;
        turned(B,0,y,z,[
          [0,.001,t],[.005,.141,t],[.031,.14,snow],[.076,.194,snow],[.128,.243,snow],[.167,.263,navy],
          [.182,.267,navy],[.192,.262,rice],[.205,.266,navy],[.207,.249,navy],[.189,.246,rice],[.179,.001,broth]
        ]);
        bead(B,broth,0,.607,z,.249,.014,.249);
        B.ball(rice,-.116,.634,.485,.075,.023,.091,-.28,12,0,.37);
        bead(B,'ef8b35',-.12,.666,.486,.041,.016,.05);
        bead(B,rice,.111,.634,.51,.06,.026,.068);
        const apron=(u,v)=>{
          const a=u*.925,r=.328+.022*(1-v);
          return [r*sin(a),.218+.244*v,r*cos(a)*.88];
        };
        lay(B,skinGrid(close?36:14,3,(u,v)=>[...apron(2*u-1,v),pigment(navy)],0));
        if(close){
          for(let j=0;j<3;j++)for(let k=-2;k<3;k++)for(const radius of [.026,.047]){
            const pts=Array.from({length:9},(_,i)=>{
              const a=i*PI/8;
              const [x,y,z]=apron(k*.36+(j%2)*.109+radius*3.45*cos(a),.06+j*.287+radius*4.03*sin(a));
              return [x,y,z+.004];
            });
            seamLine(B,rice,pts,.0034,8);
          }
          for(let k=0;k<4;k++){
            seamLine(B,'ffcd73',Array.from({length:24},(_,i)=>[.064*sin(i*.881)+.017*k,.634+.002*k,z-.029+.122*cos(i*.552)]),.006,26);
            hoop(B,'89b350',-.058+.029*k,.649,.349,.019,.007,1,1,PI/2);
          }
          seamLine(B,'eb7a92',Array.from({length:18},(_,i)=>[.11+.0021*i*sin(i*.611),.661,.51+.0021*i*cos(i*.611)]),.005,22);
          seamLine(B,'e4d9cd',[[.178,.642,.356],[.121,.72,.35],[.175,.799,.328]],.007);
        }
        break;
      }
      case 21: { // A fluted cravat, polished spoon and six gold-flecked truffles.
        const cocoa='562e24',bronze='d69a4d',silver='c2c0bc';
        bow(ivory);
        for(const s of duo){
          bead(B,c,s*.079,.531,.288,.099,.168,.039,-s*.19);
          seamLine(B,'b47854',[[s*.131,.698,.277],[s*.157,.55,.293],[s*.144,.422,.254]],.006);
        }
        for(let i=-2;i<=2;i++)bead(B,'fff5de',.027*i,.722,.343,.023,.079,.022,i*.108);
        R.rod(silver,[.394,.33,.219],[.548,.741,.249],.017);
        R.ball(silver,.561,.794,.259,.059,.108,.026,-.36,14,.25);
        bead(R,'827277',.561,.798,.279,.047,.086,.012,-.36);
        const tray='462626';
        L.box(tray,-.455,.517,.232,.434,.093,.263,.014,.022);
        for(const s of duo)L.rod(bronze,[-.666,.554,.228+s*.126],[-.24,.554,.228+s*.126],.005);
        bead(L,fur,-.433,.462,.192,.084,.072,.091);
        if(close){
          for(let i=0;i<4;i++)bead(B,gold,0,.626-.057*i,.311,.017);
          seamLine(R,ivory,[[.549,.728,.279],[.528,.809,.287],[.567,.867,.281]],.006);
        }
        for(let j=0;j<6;j++){
          const x=-.455+((j%3)-1)*.136,z=.234+((j<3)?-.069:.069);
          bead(L,j%2?'824934':cocoa,x,.605,z,.068);
          if(close){
            for(let k=0;k<4;k++)stud(L,k===0?gold:'bc8768',x+.029*sin(k*2.43),.662+.009*cos(k*.942),z+.026*cos(k*2.43),.017,.019,.016,k);
          }
        }
        break;
      }
      case 22: { // Crosshatched waffle cape, melting butter and a twin-colour honey pot.
        const waffle='e6b877',cream='ffe4ae',syrup='d97c21';
        const cape=(a,v)=>{
          const r=.285+.234*(1-v)**1.243+.014*cos(a*9);
          return [r*sin(a),.45+.371*v+.021*cos(9*a)*(1-v),r*cos(a)*.871];
        };
        lay(B,revolve(close?72:26,close?13:5,(a,v)=>[...cape(a,v),pigment(waffle).clone().multiplyScalar(.926+.058*cos(9*a))],0));
        for(const sign of duo)seamLine(B,syrup,Array.from({length:18},(_,j)=>cape(sign*j*PI/17,.016)),.017,42);
        B.box('ffda59',0,.727,.308,.131,.129,.091,-.071,.15,.025);
        if(close){
          for(let i=0;i<29;i++){
            const a=TAU*i/29;
            seamLine(B,cream,Array.from({length:8},(_,k)=>cape(a,k/7)),.009,8);
            if(i%4===2){
              const [x,y,z]=cape(a,.021);
              bead(B,syrup,x,y-.028,z,.02,.059,.02);
            }
          }
          for(let i=0;i<6;i++)seamLine(B,cream,Array.from({length:40},(_,k)=>cape(k*TAU/39,.105+i*.151)),.008,62);
        }
        turned(B,0,.115,.438,[
          [0,.002,'bb7125'],[.029,.153,'d88e38'],[.12,.218,'e9a348'],[.124,.218,cream],[.239,.225,cream],
          [.243,.226,waffle],[.33,.207,waffle],[.393,.15,waffle],[.408,.167,cream],[.442,.183,cream],[.446,.129,waffle],
          [.415,.123,'bd5b17'],[.409,.001,syrup]
        ],1);
        if(close)hoop(B,'ffeccc',0,.559,.438,.164,.009,1,1,PI/2);
        break;
      }
      case 23: { // A checked bento apron, red dispatch satchel and a wooden spoon.
        const leaf='304637',sash='b42e27';
        plate(H,leaf,[[-.221,1.68],[0,1.962],[.221,1.68]],.031,.124);
        H.ball('c4392f',0,1.787,.179,.056);
        const apron=(a,v)=>{
          const r=.382+.013*(1-v)**1.2-.032*v*v;
          return [r*sin(a),.229+.486*v,r*cos(a)*.889];
        };
        const checked=skinGrid(close?72:22,close?44:12,(u,v)=>{
          const a=(u*2-1)*(.62+.611*(1-v));
          const d=pigment('fffdf1').clone();
          const warp=Math.floor(a*7.8)%2!==0,weft=Math.floor(v*11)%2===1;
          d.lerp(pigment(leaf),warp&&weft?.999:warp||weft?.775:0);
          return [...apron(a,v),d];
        },0);
        lay(B,checked);
        for(const s of duo)B.rod(leaf,[s*.129,.692,.279],[s*.181,.83,.166],.02);
        seamLine(B,sash,[[.223,.831,.124],[.191,.72,.255],[.081,.581,.352],[-.237,.401,.298],[-.383,.362,.203]],.023);
        B.box(sash,-.363,.336,.196,.227,.207,.162,-.115,-.48);
        B.box('d24636',-.351,.381,.257,.223,.112,.086,-.115,-.48);
        if(close)B.ball(gold,-.341,.361,.311,.016);
        R.rod('ad6940',[.284,.329,.217],[.544,.76,.235],.024);
        R.ball('b67b4e',.578,.824,.235,.074,.118,.039,-.577);
        bead(R,'99592f',.575,.822,.263,.052,.083,.021,-.577);
        bead(R,fur,.408,.501,.209,.085,.101,.061);
        break;
      }
      case 24: { // An oversized milk-tea straw with pearls visible through a cutaway.
        const violet='c190e9',shine='ead6ff';
        for(const s of duo)for(let j=0;j<3;j++){
          const x=s*(.369+.035*j),y=1.671-.05*j;
          bead(H,m,x,y,.165,.036);
          if(close)bead(H,ivory,x-.009,y+.009,.202,.007);
        }
        for(let j=0;j<7;j++){
          const a=(j-3)*.413;
          bead(B,m,.349*sin(a),.428+.064*(j%2),.313*cos(a),.044);
        }
        for(let j=0;j<12;j++){
          const a=TAU*j/12;
          bead(B,'fff1e5',.31*sin(a),.781,.278*cos(a),.092,.078,.075);
        }
        const bottom=[.128,.164,.378],top=[.846,1.752,.378];
        const pipe=(u,y=0)=>[bottom[0]+u*(top[0]-bottom[0])-.913*y,bottom[1]+u*(top[1]-bottom[1])+.41*y,bottom[2]];
        for(const inner of [false,true]){
          const r=inner?.092:.097;
          const straw=skinGrid(close?22:12,6,(u,v)=>{
            const a=PI-.581+PI*1.37*u;
            const [x,y,z]=pipe(v,r*cos(a));
            return [x,y,z+r*sin(a),pigment(violet).clone().lerp(pigment(shine),.45+.36*cos(a*2.75))];
          },1,inner);
          lay(R,straw);
        }
        for(const u of [0,1])hoop(R,shine,...pipe(u),.097,.012,1,1,PI/2,-.424);
        for(let j=0;j<5;j++){
          const [x,y,z]=pipe(.077+j*.093);
          bead(R,'b678d8',x,y,z,.069);
          if(close)bead(R,shine,x-.018,y+.021,z+.058,.016);
        }
        for(const s of duo)R.rod(shine,pipe(0,s*.095),pipe(1,s*.095),.008);
        bead(R,fur,.388,.579,.29,.102,.089,.122);
        break;
      }
    }
    return;
  }
  if(num<45){
    // Lightweight embroidery and trims. All stitches, crystals and inlay are
    // appended into the existing joint, without extra materials or draw calls.
    const Bhd=H.detail;
    const Bbead=(part,tone,x,y,z,w,h=w,d=w,rz=0,ry=0,rx=0,n=8)=>{
      const k=Bhd?n:6;
      part.add(shape('bead'+k,()=>new T.SphereGeometry(1,k,Math.max(4,k*.58|0))),tone,x,y,z,w,h,d,rz,ry,rx);
    };
    const Bthread=(part,tone,knots,w=.008,n=9,rad=5)=>{
      const g=new T.TubeGeometry(new T.CatmullRomCurve3(knots.map(vec)),Bhd?n:Math.max(4,n>>1),w,Bhd?rad:4,false);
      lay(part,g,tone);
    };
    const Bring=(part,tone,x,y,z,w,h,r=.011,flat=false)=>{
      const n=Bhd?28:16, k=Bhd?6:4;
      part.add(shape('b-ring'+[n,w,r],()=>new T.TorusGeometry(w,r,k,n)),tone,x,y,z,1,h/w,1,0,0,flat?PI/2:0);
    };
    const Bbar=(part,tone,x,y,z,w,h,d,rz=0,ry=0,rx=0)=>part.add(cube,tone,x,y,z,w,h,d,rz,ry,rx);
    const Bpatch=(part,tone,x,y,z,normal,w,h,d)=>{
      const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),vec(normal).normalize());
      Bbead(part,tone,x,y,z,w,h,d,q,0,0,16);
    };
    const Bgem=(part,tone,x,y,z,r,turn=0)=>{
      const body=shape('b-gem',()=>new T.IcosahedronGeometry(1,0));
      part.add(body,tone,x,y,z,r,r,r,turn,.23,.17);
    };
    // Continuous wrap with a folded lower edge. Coordinates are before the
    // forepaw and shoulder transforms so silhouettes work in profile, too.
    const Bwrap=(tone,edge,y0,y1,base,neck,fall=0,sway=0,pattern=null)=>{
      const ys=Bhd?[0,.025,.047,.074,.112,.181,.26,.34,.45,.57,.7,.86,.946,1]:[0,.07,.164,.49,.77,1];
      const dark=pigment(tone),rim=pigment(edge),dye=dark.clone();
      lay(B,revolve(Bhd?88:28,ys.length-1,(a,b)=>{
        const v=ys[Math.round(b*(ys.length-1))],pleat=cos(10*a);
        const swell=[27,31,36].includes(num)?.031:0;
        const cuff=[25,29,32,41,44].includes(num)?.125:0;
        const r=base+(neck-base)*v+sway*(1-v)*pleat+swell*sin(v*PI)-cuff*(1-smooth(v,0,.16));
        const low=typeof fall==='function'?fall(a):fall*cos(a)**2;
        const y=y0+(y1-y0)*v-(1-v)*(low+.29*sway*pleat);
        const color=pattern?pattern(a,v):dark;
        dye.copy(color).lerp(rim,1-smooth(v,.049,.087)).multiplyScalar(.96+pleat*sway*5*(1-v)-.15*v**7);
        return [r*sin(a),y,r*.894*cos(a),dye];
      },0));
    };
    const Bcrescent=(part,x,y,z,r,tone,turn=0)=>{
      const g=skinGrid(Bhd?20:10,2,(u,v)=>{
        const a=1.19+u*(TAU-2.38),q=cos(a)+.624*(1-v)*sin(PI*u),s=sin(a);
        return [x+r*(q*cos(turn)-s*sin(turn)),y+r*(s*cos(turn)+q*sin(turn)),z+.007*sin(PI*v)];
      },1,true);
      lay(part,g,tone);
    };
    const Bbutton=(part,x,y,z,r,tone)=>{
      Bbead(part,tone,x,y,z,r,r,.015,0,0,0,12);
      if(Bhd)for(const d of duo)Bbead(part,shadow(tone,.26),x+d*r*.331,y,z+.014,r*.157,r*.19,.004);
    };
    const Bbib=(dye,brass)=>{
      Bwrap(dye,dye,.229,.604,.377,.364,0,.002);
      B.ball(dye,0,.583,.247,.209,.166,.077);
      Bbead(B,dye,0,.309,.02,.32,.102,.256,0,0,0,19);
      for(const s of duo){
        Bthread(B,pastel(dye,.18),[[s*.179,.858,-.047],[s*.206,.809,.138],[s*.162,.704,.256],[s*.139,.641,.309]],.041,12,7);
        Bbutton(B,s*.138,.65,.33,.042,brass);
      }
    };
    // High standing collars open into a curved back panel, front and back
    // together so the lining shows in profile without a double-sided material.
    const Bmantle=(tone,lining,edging,drop=.161,w=.564,gap=1.006)=>{
      const boundary=(u,v,inset=0)=>{
        const open=.252+gap*(1-v)**.584;
        const a=open+u*(TAU-2*open),fold=.027*cos(a*7);
        const r=.247+(w-.247+fold)*(1-v)**.853+.066*sin(v*PI)-inset;
        return [r*sin(a),drop+(.869-drop)*v-.027*cos(a*7)*(1-v),-.052+r*.863*cos(a)];
      };
      for(const inner of [false,true]){
        lay(B,skinGrid(Bhd?62:20,Bhd?15:6,(u,v)=>{
          const col=pigment(inner?lining:tone).clone().multiplyScalar(.93+.079*cos(u*14*PI));
          return [...boundary(u,v,inner?.011:0),col];
        },0,inner));
      }
      for(const side of [0,1])Bthread(B,edging,Array.from({length:11},(_,j)=>boundary(side,j/10)),.013,16);
      if(Bhd)Bthread(B,edging,Array.from({length:32},(_,j)=>boundary(j/31,0)),.011,47);
      Bring(B,tone,0,.803,0,.302,.257,.044,true);
      return boundary;
    };
    const Blens=(s,x,y,offset=.016)=>{
      const h=(y-1.286)/.465,rad=Math.sqrt(Math.max(.001,1-h*h))*(1-.112*h);
      return [s*x,y,.463*Math.sqrt(Math.max(.001,rad*rad-(x/.534)**2))+offset];
    };
    const BeyeRim=(s,tone,width=.153,r=.014)=>{
      Bthread(H,tone,Array.from({length:27},(_,i)=>{
        const a=i*TAU/26;
        return Blens(s,.208+width*sin(a),1.265+.158*cos(a),.032);
      }),r,34,7);
    };
    switch(num){
      case 25: { // Bamboo harvest basket, buttoned overalls and a living shoot.
        Bbib('bba873','bd8340');
        H.rod('409c66',[0,1.691,0],[0,1.868,0],.018,.012);
        for(const s of duo){
          H.ball('4cc783',s*.087,1.907,.006,.122,.054,.061,s*.598);
          if(Bhd)Bthread(H,'9ce899',[[0,1.858,.037],[s*.096,1.916,.063],[s*.157,1.956,.041]],.006);
        }
        const straw=pigment('cc8d48'),sun=pigment('ffe69e');
        lay(B,revolve(Bhd?84:20,Bhd?28:6,(a,v)=>{
          const braid=sin(PI*11*v+.78*sin(14*a+PI*6*v)),r=.175+.068*v+.008*braid;
          return [r*sin(a),.34+.216*v,.399+r*.751*cos(a),straw.clone().lerp(sun,.316+.289*braid)];
        },0));
        Bring(B,'ab6a34',0,.555,.399,.245,.185,.022,true);
        Bring(B,'f1c785',0,.567,.399,.247,.185,.014,true);
        if(Bhd)for(let j=0;j<32;j++){
          const a=j*PI/16;
          Bbead(B,'ffda8b',.245*sin(a),.566,.399+.185*cos(a),.012,.015,.024,.23,a);
        }
        for(const s of duo)Bthread(B,'a46e3e',[[s*.191,.514,.397],[s*.232,.504,.38],[s*.254,.485,.364]],.019);
        Bbead(B,'bb7339',0,.54,.399,.218,.043,.155);
        for(let j=-2;j<=2;j++){
          const x=j*.084,y=.638-.014*j*j,z=.476-.019*j*j;
          Bbead(B,'e88824',x,y-.009,z-.024,.072,.069,.066);
          B.star(bright(j%2?'ffdf42':'ffd74f',1.37),x,y,z+.037,.079,.19*j);
          if(Bhd)Bbead(B,white,x-.013,y+.013,z+.074,.011);
        }
        break;
      }
      case 26: { // Spectral jellyfish bell. The bell's hem echoes the skirt.
        const cyan=pigment('7aceff'),rose=pigment('f2aff1'),pearl=pigment('f0fbff');
        const opal=(a,v)=>cyan.clone().lerp(rose,.45+.32*cos(a*4+v*6)).lerp(pearl,.31+.21*cos(a*3-v*4));
        lay(H,revolve(Bhd?80:28,Bhd?30:11,(a,v)=>{
          const h=v*PI*.5,fall=1-v,r=.603*cos(h)+fall**8*(.055+.014*cos(9*a));
          const y=1.543+.574*sin(h)-fall**5*(.092-.124*cos(a)-.052*cos(5*a));
          const col=opal(a,v).lerp(pearl,v**2*.72).lerp(rose,(1-smooth(v,0,.07))*.7);
          return [r*sin(a),y,r*.943*cos(a),col];
        },1));
        Bwrap('77c9fb','dfbdf3',.163,.886,.518,.249,a=>.073*(1-cos(a))-.019*cos(a*5),.055,opal);
        Bring(B,'b894d1',0,.823,0,.32,.31,.026,true);
        for(const s of duo){
          H.tube('9ae3f7',[[s*.573,1.575,.061],[s*.606,1.154,.091],[s*.726,.833,.012],[s*.597,.561,-.082],[s*.728,.349,-.012]],.018);
          Bthread(H,'e6c3f1',[[s*.477,1.541,-.189],[s*.482,1.127,-.289],[s*.644,.743,-.202],[s*.835,.571,-.263],[s*.822,.374,-.187]],.016,19);
          if(Bhd)Bthread(H,'e9fdff',[[s*.52,1.554,.286],[s*.528,1.24,.277],[s*.629,.947,.239],[s*.532,.729,.236],[s*.653,.608,.187]],.009,19);
        }
        if(Bhd){
          Bthread(H,white,[[-.39,1.887,.353],[-.263,2.012,.269],[-.18,2.05,.239]],.016);
          H.ball(white,.256,1.954,.348,.052,.032,.013,0,10,.58,-.71);
          for(let i=0;i<17;i++){
            const a=i*.91,v=.23+(i*43%13)*.047,r=.519+(.249-.519)*v+.055*(1-v)*cos(10*a);
            B.star(white,r*sin(a),.163+.72*v-(1-v)*(.073*(1-cos(a))-.019*cos(5*a)),.9*r*cos(a),i%3?.013:.024,.11*i);
          }
        }
        break;
      }
      case 27: { // Brushed gills, wild cap, leaf mantle and brass magnifier.
        const cream=pigment('ffe7c2'),rust=pigment('c3855b');
        lay(H,revolve(Bhd?120:32,5,(a,v)=>{
          const r=.746-.428*v,k=cos((Bhd?30:10)*a)*(1-v);
          return [r*sin(a),1.477+.067*v-.009*k,.89*r*cos(a),cream.clone().lerp(rust,.36-.26*k)];
        },0));
        lay(H,revolve(Bhd?64:22,Bhd?24:10,(a,v)=>{
          const h=(v-.057)*1.666,r=.752*cos(h);
          return [r*sin(a),1.542+.646*sin(h),.889*r*cos(a),pigment('c02520').clone().lerp(pigment('ee4730'),v)];
        },0));
        for(let i=0;i<12;i++){
          const a=i*TAU/12+(i%3)*.14-.17,h=.306+.182*(i*7%4),r=.752*cos(h);
          Bpatch(H,'fff2d8',r*sin(a),1.545+.646*sin(h),.889*r*cos(a),[sin(a)*cos(h),sin(h)*1.16,cos(a)*cos(h)*1.12],.092,.077,.012);
        }
        H.ball(ivory,0,2.184,0,.078,.011,.078);
        if(Bhd)for(let j=0;j<6;j++){
          const a=j*PI/3+.68,h=1.093+(j%2)*.104,r=.752*cos(h);
          Bpatch(H,'fff2d8',r*sin(a),1.545+.646*sin(h),.889*r*cos(a),[sin(a)*cos(h),sin(h)*1.16,cos(a)*cos(h)*1.12],.079,.074,.011);
        }
        Bwrap('58853f','84a847',.508,.89,.469,.248,.162,.009);
        Bthread(B,'754425',[[.195,.851,.164],[.071,.675,.326],[-.176,.555,.368],[-.316,.446,.287]],.032);
        B.box('8a4729',-.323,.391,.179,.194,.189,.131,.112,-.522);
        B.box('a25932',-.329,.416,.229,.206,.098,.063,.112,-.522);
        Bbutton(B,-.373,.409,.26,.021,gold);
        R.rod('592e21',[.38,.362,.231],[.545,.687,.273],.033,.026);
        R.rod(gold,[.51,.617,.259],[.546,.69,.274],.039,.036);
        Bring(R,'aa7537',.63,.821,.275,.166,.179,.032);
        Bring(R,'ffe2a3',.63,.821,.294,.15,.159,.011);
        if(Bhd)Bthread(R,white,[[.53,.877,.301],[.559,.917,.302],[.598,.937,.302]],.011);
        break;
      }
      case 28: { // Diving helmet collar, twin tanks and one swept bronze mask.
        H.ball('1c716c',0,1.606,.306,.344,.117,.074,0,18);
        for(const s of duo){
          H.ball('408d94',s*.129,1.639,.351,.151,.072,.059,-.112*s,13);
          Bthread(H,'12675f',[[s*.279,1.577,.26],[s*.481,1.439,.141],[s*.51,1.386,-.076],[s*.338,1.372,-.361]],.037);
          const x=s*.157;
          B.cup('256b69',x,.591,-.335,.112,.112,.481);
          Bbead(B,'65b3b6',x,.83,-.335,.113,.087,.113);
          Bbead(B,'15565f',x,.351,-.335,.113,.067,.113);
          B.cup('ab763d',x,.903,-.335,.044,.044,.064);
          Bthread(B,'12585c',[[x,.895,-.324],[s*.302,.851,-.146],[s*.266,.756,.095],[s*.221,.64,.223]],.037);
          if(Bhd)for(const y of [.472,.733])Bring(B,'caa36a',x,y,-.335,.113,.113,.014,true);
        }
        H.tube('be8b50',[[-.282,1.636,.358],[-.21,1.703,.375],[0,1.729,.409],[.21,1.703,.375],[.282,1.636,.358],[.214,1.561,.374],[.118,1.557,.398],[0,1.606,.413],[-.118,1.557,.398],[-.214,1.561,.374],[-.282,1.636,.358]],.018,24);
        B.cup('ad783d',0,.83,0,.286,.347,.119);
        for(const y of [.779,.87])Bring(B,'f1ce89',0,y,0,y>.8?.319:.293,.286,.022,true);
        Bthread(B,'216662',[[0,.417,.302],[0,.623,.298],[0,.77,.246]],.024);
        Bring(B,'176461',0,.429,0,.363,.301,.038,true);
        if(Bhd)for(let j=-2;j<=2;j++)Bbead(B,'f9df97',.314*sin(j*.513),.824,.301*cos(j*.513),.015);
        break;
      }
      case 29: { // Wool cap, spiral horns, looped scarf and tiny weather doll.
        for(let j=0;j<=12;j++){
          const a=j*PI/12;
          Bbead(H,'fff9ec',.453*cos(a),1.413+.31*sin(a),.043,.116,.103,.124,0,0,0,14);
        }
        for(const s of duo){
          const curls=Array.from({length:18},(_,i)=>{
            const a=.41+i*.487,r=.138-.0068*i;
            return [s*(.534+r*sin(a)),1.531+r*cos(a),.162+i*.0043];
          });
          H.tube('e1ceb8',curls,.046,28);
          if(Bhd)for(let i=0;i<9;i++)Bbead(H,'f2ebdd',...curls[i],.061,.061,.056);
        }
        Bwrap('92b5d6','6e98c5',.287,.876,.353,.275,.014,.009);
        for(let j=0;j<13;j++){
          const a=j*TAU/13;
          Bbead(B,'fffdf8',.297*sin(a),.824-.048*cos(a),.282*cos(a),.115,.103,.122,0,0,0,15);
        }
        B.rod('fffadf',[0,.788,.364],[0,.655,.359],.014);
        B.cup('fcf6ed',0,.524,.349,.089,.036,.147);
        B.ball(snow,0,.651,.355,.073);
        for(const s of duo)Bbead(B,ink,s*.028,.652,.419,.007);
        Bbead(B,'ffb02e',0,.632,.426,.013);
        if(Bhd)for(let i=-6;i<=6;i++){
          const a=i*.22,r=.349+.009*cos(a*10);
          Bthread(B,'b0cfe9',[[r*sin(a),.372,.896*r*cos(a)],[.358*sin(a),.46,.296*cos(a)],[.325*sin(a),.65,.288*cos(a)]],.007,5);
        }
        break;
      }
      case 30: { // Padded hood, scarf, penguin flippers and snowball.
        H.ball(c,0,1.32,-.114,.586,.533,.497,0,18);
        Bthread(H,'f6f5ef',Array.from({length:31},(_,i)=>{
          const a=i*TAU/30;
          return [.509*sin(a),1.29+.43*cos(a),.145+.043*cos(a)];
        }),.068,65,10);
        if(Bhd)for(let i=0;i<16;i++){
          const a=i*TAU/16;
          Bbead(H,'fcf8ef',.506*sin(a),1.29+.43*cos(a),.158+.04*cos(a),.139,.071,.072,-a,0,0,16);
        }
        for(const y of [.773,.841])Bring(B,'edb743',0,y,0,.347,.328,.048,true);
        B.ball('fff6e6',0,.492,.235,.218,.216,.074);
        for(const s of duo)Bbead(B,'1f3354',s*.367,.596,-.159,.113,.276,.124,s*.627,0,0,16);
        R.ball('e0f5ff',.297,.519,.333,.168);
        if(Bhd)for(let i=0;i<12;i++){
          const a=i*2.36,r=.133*Math.sqrt((i+1)/12);
          B.star(white,.297+r*cos(a),.519+r*sin(a),.336+Math.sqrt(.168**2-r*r),.016);
        }
        break;
      }
      case 31: { // Desert blossom, woven diamond poncho and tied neckerchief.
        flower(.179,1.775,.079,'d62974');
        for(let i=0;i<7;i++)Bbead(H,'ff559c',.169+.075*sin(i*.897),1.811,.067+.065*cos(i*.897),.035,.082,.03,-.72*sin(i*.897));
        Bwrap('85975c','b2b579',.467,.877,.483,.25,a=>.2*Math.max(0,1-Math.abs(sin(a))),.009);
        Bwrap('a33a2e','f06744',.763,.892,.366,.283,a=>.13*Math.max(0,1-Math.abs(sin(a))),.004);
        for(const s of duo)Bthread(B,'ebc581',[[s*.311,.851,.093],[s*.117,.778,.311],[0,.732,.345],[s*.053,.655,.359]],.013);
        Bbead(B,'d0925d',0,.731,.348,.033);
        B.ball('754526',0,.563,-.322,.297,.292,.116);
        if(Bhd)for(let i=-4;i<=4;i++)for(let j=0;j<2;j++){
          const a=i*.336+j*.149,v=.224+j*.224,d=.483-.233*v+.031*sin(PI*v)+.009*(1-v)*cos(a*10);
          const y=.467+.41*v-.2*(1-v)*(1-Math.abs(sin(a)));
          Bbead(B,'edd591',d*sin(a),y,.897*d*cos(a),.014);
        }
        break;
      }
      case 32: { // Sunflower opening around the face, miniature solar watering can.
        Bbib('74a23f','d9ae31');
        for(let j=0;j<16;j++){
          const a=j*PI/8;
          Bbead(H,j%2?'e99e21':'ffcb38',.565*cos(a),1.352+.522*sin(a),.022*(j%2),.201,.126,.097,a,0,0,20);
        }
        H.loop('ffcb47',0,1.301,.14,.518,.041,0,0,.923);
        R.ball('d99112',.485,.569,.333,.171,.175,.109);
        for(let j=0;j<10;j++){
          const a=j*PI/5;
          R.rod('ffc13c',[.485+.131*sin(a),.569+.131*cos(a),.351],[.485+.218*sin(a),.569+.218*cos(a),.351],.053,.011);
        }
        R.rod('dea525',[.576,.547,.31],[.821,.727,.293],.054,.026);
        R.rod(gold,[.812,.721,.293],[.868,.763,.289],.034,.076);
        Bring(R,'f2b020',.317,.574,.245,.116,.117,.021);
        R.ball(bright('ffe46b',1.43),.485,.569,.409,.135,.135,.047);
        Bring(R,gold,.485,.569,.415,.145,.145,.017);
        break;
      }
      case 33: { // A single bent velvet cone and a rolled two-sided brim.
        const navy='141d55',cream='ffdb85';
        const bends=[[0,1.654,0,.431],[-.011,1.718,0,.408],[-.024,1.825,0,.365],[-.063,1.95,0,.298],[-.143,2.073,0,.244],[-.244,2.145,0,.179],[-.377,2.155,0,.114],[-.506,2.081,0,.065],[-.63,1.916,0,.003]];
        const spine=new T.CatmullRomCurve3(bends.map(q=>vec(q.slice(0,3))));
        const cone=(a,v)=>{
          const j=v*(bends.length-1),i=Math.min(bends.length-2,Math.floor(j)),u=j-i;
          const radius=(bends[i][3]*(1-u)+bends[i+1][3]*u)*(1+.023*cos(a*7));
          const pos=spine.getPoint(v),tangent=spine.getTangent(v);
          return [pos.x+radius*sin(a)*tangent.y,pos.y-radius*sin(a)*tangent.x,pos.z+radius*cos(a)];
        };
        lay(H,revolve(Bhd?48:20,Bhd?52:16,(a,v)=>[...cone(a,v),pigment(v>.09&&v<.157?'28336c':navy)],0));
        const rim=(a,v)=>{
          const r=.328+.399*v;
          return [r*sin(a),1.65+.154*r*sin(a)+.031*cos(3*a)*v+.027*v*v,.92*r*cos(a)];
        };
        for(const lower of [false,true])lay(H,skinGrid(Bhd?68:24,Bhd?12:4,(q,v)=>{
          const [x,y,z]=rim(q*TAU,v);
          return [x,y-(lower?.041:0),z,pigment(lower?'13173c':'172059')];
        },0,!lower));
        Bthread(H,navy,Array.from({length:35},(_,i)=>rim(i*TAU/34,1)),.026,63,7);
        Bcrescent(H,.061,1.945,.319,.063,cream,-.58);
        const cloak=Bmantle(navy,'203369','ebb955',.104,.631,.495);
        if(Bhd){
          for(const side of duo)for(let i=1;i<=5;i++){
            const j=side<0?1-.018:.018;
            const [x,y,z]=cloak(j,i*.122);
            B.star(gold,x,y,z+.021,i%3?.021:.034,.23*i);
          }
          for(let i=0;i<44;i++){
            const a=i*2.409,v=.178+.574*((i*17)%43)/43;
            const [x,y,z]=cone(a,v);
            H.star(i%4?gold:cream,x,y,z+.007,.014+i%3*.008,.23*i);
          }
          for(let i=0;i<20;i++){
            const a=i*2.399,q=rim(a,.46+.401*(i%3)/2);
            H.star(cream,q[0],q[1]-.046,q[2],.017,.15);
          }
        }
        H.star(gold,-.625,1.894,.003,.047);
        B.star(bright(gold),0,.793,.305,.082);
        // Bound spellbook. The raised spine nests in the left palm.
        for(const s of duo){
          const x=-.415+s*.105,y=.582,z=.274+.022*s;
          const angle=.454*s;
          Bbar(L,'9f7430',x,y,z,.235,.273,.061,0,-angle,-.22);
          Bbar(L,'f5dda6',x,y+.005,z+.018,.221,.262,.059,0,-angle,-.22);
          Bbar(L,navy,x,y+.005,z+.054,.218,.265,.012,0,-angle,-.22);
          if(Bhd)L.star(cream,x,y+.011,z+.077,.042,.21*s);
        }
        L.rod('d5a64c',[-.415,.448,.251],[-.415,.714,.309],.022);
        Bbead(L,navy,-.409,.466,.208,.095,.08,.082,0,0,0,14);
        R.rod('d9a64b',[.381,.265,.186],[.629,.959,.264],.027,.021);
        R.star(bright('ffe15e'),.643,1.011,.262,.138,-.237);
        Bgem(R,'fffabb',.643,1.011,.286,.069);
        break;
      }
      case 34: { // Jointed horn, overlapping steel plates, leaf blade and shield.
        const steel='cbd0d0',dark='67707c',brass='cdaa60';
        Bmantle('ac1d31','d84442','c62433',.233,.647,1.358);
        for(const s of duo){
          const horn=[[s*.196,1.584,.217],[s*.244,1.739,.212],[s*.294,1.835,.177],[s*.253,1.932,.141],[s*.246,2.022,.193]];
          for(let j=0;j<4;j++){
            H.rod(j%2?'ded2aa':'baa578',horn[j],horn[j+1],.094-.02*j,j===3?.003:.072-.019*j);
            if(j<3)Bbead(H,'c0ad87',...horn[j+1],.074-.019*j,.048-.008*j,.073-.019*j);
          }
          Bbead(B,dark,s*.313,.727,.039,.177,.101,.192,-s*.284,0,0,19);
          Bbead(B,steel,s*.311,.766,.049,.175,.115,.193,-s*.284,0,0,20);
          Bbead(B,red,s*.207,.83,.167,.044);
          Bthread(B,'858d98',[[0,.428,.348],[s*.153,.472,.316],[s*.319,.56,.19]],.014);
          Bthread(B,'f5f2df',[[0,.461,.354],[s*.147,.503,.323],[s*.321,.585,.19]],.012);
        }
        Bwrap(steel,'e2e4df',.518,.848,.391,.301,.097,.003);
        // Strap the shield to the breast harness, so it is never swept across the face.
        const shield=(u,v,z)=>{
          const width=.192*(.057+.94*Math.sin(Math.pow(v,.765)*1.58)),q=2*u-1;
          return [-.321+q*width,.231+.561*v+.072*v*(1-q*q),z+.052*(1-q*q)];
        };
        for(const back of [false,true])lay(B,skinGrid(Bhd?20:8,Bhd?16:6,(u,v)=>{
          const p=shield(u,v,back?.218:.27),border=u<.107||u>.893||v<.114||v>.918;
          return [...p,pigment(back||border?'dae0e1':'176545')];
        },1,back));
        for(const u of [0,1])Bthread(B,steel,Array.from({length:10},(_,k)=>shield(u,k/9,.253)),.026,16);
        Bthread(B,steel,Array.from({length:9},(_,k)=>shield(k/8,1,.248)),.028);
        // A center ridge overlaps the two articulated breast plates.
        Bthread(B,'e8e8e1',[[0,.767,.298],[0,.674,.323],[0,.466,.354]],.009,9);
        for(const s of duo){
          Bbead(B,'bcc7ca',s*.155,.706,.264,.051,.072,.021,-.367*s);
          Bbead(B,'cf474a',s*.155,.713,.286,.026,.028,.013);
          Bthread(B,'8c939c',[[s*.178,.755,.269],[s*.089,.698,.306],[0,.665,.327]],.011,7);
        }
        B.rod(dark,[-.364,.524,.014],[-.326,.533,.273],.048);B.star(snow,-.326,.621,.339,.149,.055);Bgem(B,steel,-.326,.621,.36,.067);
        R.rod('8d6131',[.372,.335,.224],[.521,.679,.229],.028);
        R.rod(brass,[.379,.731,.228],[.669,.604,.228],.027);
        Bgem(R,'ffcb5c',.516,.669,.232,.052);
        for(const s of duo)R.rod(s>0?'fff0ba':'ecd691',[.52+s*.025,.675,.226],[.81,1.344,.227],.043,.004);
        Bgem(R,brass,.375,.336,.224,.04);
        break;
      }
      case 35: { // Plum top hat, luminous monocle, arc-cut cape and calling card.
        tophat('352043','6843a9');
        Bmantle('744cbc','bba5fd','b286e3',.144,.632,1.024);
        BeyeRim(-1,'f4f2ff',.154,.021);
        Bthread(H,'d2cef1',[[-.369,1.253,.357],[-.433,1.093,.279],[-.498,1.206,.203],[-.524,1.314,.078]],.009,16);
        for(const s of duo){
          Bthread(B,'704b96',[[s*.176,.81,.164],[s*.113,.688,.259],[0,.559,.305]],.043);
          Bbead(B,'f9f0ff',s*.066,.762,.291,.091,.054,.043,-.272*s);
        }
        Bgem(B,'9360eb',0,.744,.336,.049);
        for(let i=0;i<2;i++)Bbutton(B,0,.55-i*.085,.306,.022,gold);
        for(const s of duo){
          const x=s>0?.483:-.357,y=s>0?.638:.568,z=.242;
          const hand=s>0?R:L;
          Bbead(hand,fur,s*.396,.467,.188,.097,.068,.08,0,0,0,13);
          Bbar(hand,'fffdfb',x,y,z,.23,.309,.027,-.153*s);
          Bgem(hand,'9952ff',x,y,z+.023,.052);
          hand.star(white,x,y,z+.069,.027);
        }
        break;
      }
      case 36: { // Coin-fringed brocade, tulle hood and a moon-star-sun reading.
        const wine='491c39',roseGold='f9b76c';
        Bwrap(wine,roseGold,.409,.882,.463,.268,a=>.124*Math.abs(cos(a)),.01,(a,v)=>{
          const threads=.188*Math.cos(18*a+v*17)**42+.122*Math.cos(18*a-v*17)**42;
          return pigment('461933').clone().lerp(pigment('f7a65e'),threads);
        });
        for(let j=0;j<(Bhd?32:16);j++){
          const a=j*TAU/(Bhd?32:16),y=.391-.123*Math.abs(cos(a));
          Bbead(B,'e8a651',.463*sin(a),y-.026,.414*cos(a),.028,.038,.017,0,a);
          if(Bhd)Bthread(B,'f2cb77',[[.436*sin(a),y+.056,.393*cos(a)],[.454*sin(a),y+.031,.402*cos(a)],[.463*sin(a),y,.414*cos(a)]],.006,5);
        }
        const hood=Array.from({length:26},(_,i)=>{
          const a=(i/25-.5)*PI;
          return [.531*sin(a),1.207+.493*cos(a),.098+.139*cos(a)];
        });
        Bthread(H,'79416c',hood,.048,38,9);
        for(const s of duo){
          Bthread(H,'79416c',[[s*.53,1.214,.102],[s*.547,1.034,.081],[s*.558,.934,.046]],.046);
          Bthread(H,roseGold,[[s*.5,1.61,.051],[s*.55,1.552,.126],[s*.544,1.437,.122]],.005);
          H.star(roseGold,s*.544,1.43,.122,.032);
        }
        if(Bhd)for(let j=2;j<24;j+=2){const [x,y,z]=hood[j];H.star(roseGold,x,y,z+.049,.023,.2*j)}
        for(let j=-1;j<=1;j++){
          const x=.324+j*.264,y=.667-.024*j*j,z=.477-.073*j*j;
          Bbar(R,roseGold,x,y,z,.221,.324,.023,-j*.103);
          Bbar(R,wine,x,y,z+.014,.206,.307,.012,-j*.103);
          if(Bhd)Bring(R,'b98368',x,y,z+.022,.086,.126,.005);
          if(j<0)Bcrescent(R,x,y,z+.026,.073,roseGold,-.4);
          else if(j===0)R.star(bright(roseGold),x,y,z+.031,.078,.09);
          else{
            Bbead(R,roseGold,x,y,z+.023,.043,.043,.007);
            for(let i=0;i<8;i++){const a=i*PI/4;R.rod(roseGold,[x+.052*sin(a),y+.052*cos(a),z+.026],[x+.078*sin(a),y+.078*cos(a),z+.026],.006,.001)}
          }
        }
        break;
      }
      case 37: { // Two ranks of white feathers, gold circlet with suspended star.
        Bring(H,bright('ffe49a'),0,2.027,0,.268,.221,.012,true);
        H.star(gold,0,2.03,.228,.082);
        Bwrap('fff4d6','dfbe6a',.216,.88,.474,.241,.008,.019);
        for(const s of duo){
          for(let i=0;i<6;i++){
            const x=s*(.631+.023*i),y=1.044-.086*i;
            Bbead(B,i%2?'fff9ed':'f8ecd8',x,y,-.316,.108,.471-i*.03,.082,-s*(.724+i*.122),0,0,18);
            Bbead(B,'fffefa',s*(.432+.033*i),.993-.054*i,-.234,.091,.321-i*.026,.087,-s*(.709+i*.116),0,0,14);
          }
          Bbead(B,'fff3db',s*.364,.526,.116,.128,.169,.134,-.254*s,0,0,20);
          Bthread(B,'dfb870',[[s*.124,.761,.221],[s*.149,.551,.312],[s*.224,.281,.367]],.009,11);
          if(Bhd)for(let i=0;i<3;i++)B.star('e5b568',s*(.239+.062*i),.353+.018*i,.34-.047*i,.022);
        }
        for(let j=0;j<18;j++){
          const a=j*PI/9;
          Bbead(B,'fffdf9',.317*sin(a),.798-.038*cos(a),.292*cos(a),.099,.112,.106,.23*sin(a),0,0,16);
        }
        B.star('ecba56',0,.667,.365,.099);
        Bbead(B,bright('fff6d9'),0,.667,.342,.053);
        break;
      }
      case 38: { // Charcoal curved horns, bat wings, berry vest and cut d20.
        for(const s of duo){
          const path=[[s*.226,1.613,.133],[s*.264,1.723,.179],[s*.371,1.818,.166],[s*.388,1.919,.086]];
          for(let i=0;i<3;i++){
            const r=.106-i*.033;
            H.rod(i%2?'24162b':'382332',path[i],path[i+1],r,i===2?.001:r-.027);
            if(i!==2)Bbead(H,'2d1c27',...path[i+1],r-.019);
          }
          for(const rear of [false,true])lay(B,skinGrid(Bhd?42:14,5,(u,v)=>{
            const x=.201+.522*u;
            const bottom=.433+.11*Math.abs(sin(3*PI*u))-.042*u,top=.879+.122*sin(PI*u)-.44*u;
            return [s*x,bottom+(top-bottom)*v,-.194-.151*sin(PI*u)-(rear?.016:0),pigment(rear?'2a1a29':'4b2537')];
          },0,rear===(s>0)));
          Bthread(B,ink,[[s*.197,.871,-.193],[s*.446,.795,-.337],[s*.723,.439,-.191]],.021);
          Bthread(B,'6f2950',[[s*.167,.812,.201],[s*.114,.678,.258],[0,.582,.296]],.036);
        }
        bow('771e4c',.762);
        for(let i=0;i<2;i++)Bbutton(B,0,.52-.088*i,.307,.018,'ac6d80');
        Bgem(R,'b556fb',.478,.631,.362,.306,.167);
        if(Bhd){
          const wire=shape('b-die',()=>new T.IcosahedronGeometry(1,0));
          const v=wire.attributes.position,rot=new T.Euler(.17,.23,.167);
          const seen=new Set();
          for(let i=0;i<v.count;i++){
            const j=i%3===2?i-2:i+1;
            const at=k=>new T.Vector3().fromBufferAttribute(v,k).applyEuler(rot).multiplyScalar(.307).add(vec([.478,.631,.362])).toArray();
            const a=at(i),b=at(j),key=[a.join(),b.join()].sort().join('|');
            if(!seen.has(key))Bthread(R,'e7a9fe',[a,b],.004,2,4);
            seen.add(key);
          }
        }
        break;
      }
      case 39: { // Half-mask hugs the brow; silver and violet crystal prism.
        const silver='dfebfb',lilac='9377d8';
        BeyeRim(1,silver,.146,.022);
        BeyeRim(1,lilac,.17,.01);
        const tint=['86dcff','dad4ff','9764db','91cdf5'];
        for(let i=0;i<9;i++){
          const a=-1.47+i*.431,q=.208+.172*cos(a),y=1.274+.168*sin(a);
          const [x,,z]=Blens(1,q,y,.059);
          Bgem(H,tint[i%4],x,y,z,.028+i%3*.006);
        }
        for(let i=0;i<4;i++){
          const [x,y,z]=Blens(1,.288+i*.058,1.423+.039*i,.039);
          H.star(pastel(tint[i],.31),x,y,z,.092-.014*i,-.511);
        }
        Bmantle('3b3272','aab2ca','dad7fc',.098,.512,.99);
        Bwrap('8585a2','e9e7f9',.257,.787,.393,.3,.025,.004);
        Bring(B,'e0dfe9',0,.464,0,.386,.336,.026,true);
        Bthread(B,'372e69',[[-.365,.302,.185],[-.104,.535,.319],[.216,.816,.196]],.076,15,8);
        Bthread(B,'d6d6f5',[[-.361,.337,.241],[-.097,.572,.383],[.227,.812,.278]],.021,15);
        Bgem(B,snow,.226,.792,.293,.067);
        R.cup('b5edff',.526,.94,.239,.164,.001,.268,0,4);
        R.cup('b194dd',.526,.666,.239,.001,.164,.28,0,4);
        for(let i=0;i<4;i++){
          const a=i*PI/2,q=[.526+.165*sin(a),.806,.239+.165*cos(a)];
          for(const y of [1.073,.528])Bthread(R,tint[i],[[.526,y,.239],q],.007,2,4);
        }
        R.star(white,.521,.878,.377,.036);
        break;
      }
      case 40: { // Bronze spectacles, crossed leather apron and bubbling flask.
        for(const s of duo){
          const x=s*.173;
          H.ball('946d3e',x,1.609,.305,.161,.144,.076,0,16);
          H.ball('53665c',x,1.614,.344,.144,.121,.051,0,14);
          Bring(H,'d19554',x,1.614,.382,.135,.113,.016);
          Bthread(H,'79412c',[[s*.302,1.602,.292],[s*.445,1.437,.201],[s*.517,1.344,-.083]],.036);
          if(Bhd)Bthread(H,'ffdfb4',[[x-.094,1.626,.394],[x-.05,1.669,.399],[x-.018,1.677,.399]],.008);
          Bthread(B,'834e32',[[s*.197,.843,.121],[s*.14,.722,.254],[-s*.038,.585,.333],[-s*.231,.472,.273]],.032);
          Bbead(B,gold,s*.124,.716,.285,.022);
        }
        H.rod('a16735',[-.078,1.612,.306],[.078,1.612,.31],.027);
        for(const s of duo)for(let k=0;k<3;k++)H.rod('56b28b',[s*.414,1.694-.051*k,-.039],[s*(.495+.038*k),1.851-.089*k,.007],.044,.003);
        Bwrap('6e3f32','aa693f',.216,.71,.422,.314,.029,.003);
        Bbead(B,'895334',0,.333,.345,.123,.081,.021,0,0,0,16);
        Bthread(B,'e99f67',[[-.127,.376,.351],[0,.339,.374],[.127,.376,.351]],.006,9);
        if(Bhd)for(let i=-7;i<=7;i++){
          const a=i*.175;
          Bbead(B,'ce8954',.419*sin(a),.235-.026*cos(a)**2,.369*cos(a),.012,.005,.01);
        }
        Bring(B,'74422c',0,.495,0,.387,.336,.033,true);
        for(let j=0;j<6;j++){
          const a=(j-2.5)*.462,x=.393*sin(a),z=.348*cos(a),y=.461+.021*cos(5*a);
          const potion=['ff9a2e','ffb636','a764df','53adfb','4ae7e6','b7fc48'][j];
          Bbead(B,potion,x,y,z,.064,.069,.063,0,0,0,14);
          B.cup('97603b',x,y+.068,z,.026,.025,.047);
          Bring(B,'d9ad6a',x,y+.061,z,.034,.034,.009,true);
          if(Bhd)Bbead(B,white,x-.019,y+.014,z+.06,.008);
        }
        gemVial('61d596',.475,.576,.279);
        for(let i=0;i<6;i++)R.star(bright('c4fff6'),.483+.041*sin(i*1.71),.854+.046*i,.273,.017+.006*(i%3),.31*i);
        R.ball(white,.425,.637,.376,.018);
        break;
      }
      case 41: { // Backwards cap, tufted ears and acid ink stains.
        const black='21202b',lime='bcf42e',acid='e631bd';
        H.ball('191922',0,1.657,-.043,.503,.267,.459,0,17);
        H.ball('21202c',-.092,1.598,-.399,.471,.039,.391,.134,16);
        H.ball(black,0,1.917,-.031,.044,.016,.047);
        H.ball(lime,0,1.674,.41,.129,.061,.032);
        Bbar(H,'383742',0,1.63,.441,.299,.043,.023);
        for(const s of duo){
          for(let i=0;i<3;i++)H.rod('22212d',[s*(.403+.018*i),1.816-.019*i,.021],[s*(.452+.061*i),2.018-.047*i,.011],.037,.002);
          if(Bhd){
            Bthread(H,'3b3b43',[[s*.266,1.603,.346],[s*.218,1.748,.342],[s*.197,1.862,.197],[0,1.918,-.023]],.005);
            for(let j=1;j<4;j++)Bbead(H,'181827',s*.033*j,1.634,.458,.008);
          }
        }
        Bwrap(black,'261e32',.306,.864,.405,.27,.005,.008);
        Bring(B,'191826',0,.829,0,.3,.268,.062,true);
        B.ball(black,0,.724,-.248,.391,.238,.157);
        for(const s of duo)Bthread(B,'16131d',[[s*.069,.84,.316],[s*.083,.706,.292],[s*.097,.544,.306]],.013);
        const splash=(part,x,y,z,r,tone)=>{
          Bbead(part,tone,x,y,z,r*.734,r,.013,.287);
          if(Bhd)for(let i=0;i<9;i++){
            const a=i*TAU/9,s=r*(1.28+.69*sin(61*i));
            Bthread(part,tone,[[x,y,z],[x+sin(a)*s*.76,y+cos(a)*s*.85,z+.002],[x+sin(a)*s,y+cos(a)*s,z-.004]],r*(i%3?.095:.153),4,4);
            Bbead(part,tone,x+sin(a)*s*1.16,y+cos(a)*s*1.13,z,r*.125);
          }
        };
        splash(B,.116,.437,.329,.073,acid);
        splash(B,-.129,.49,.327,.043,lime);
        splash(L,-.379,.637,.174,.056,acid);
        splash(R,.369,.646,.173,.042,lime);
        Bthread(B,lime,[[-.051,.786,.318],[.002,.774,.333],[.008,.624,.302]],.014);
        Bthread(B,lime,[[-.038,.777,.322],[-.038,.715,.31],[-.028,.667,.296]],.009);
        L.cup('91c21b',-.475,.599,.239,.105,.105,.347,.116);
        L.cup(ink,-.5,.798,.239,.093,.053,.068);
        for(const j of duo)Bring(L,'ff39cc',-.475-j*.021,.599+j*.171,.239,.105,.105,.017,true);
        L.cup('ec49ac',-.507,.843,.239,.036,.036,.043);
        L.ball('c7f72b',-.505,.85,.276,.017,.012,.008);
        if(Bhd)Bthread(L,'d4eb54',[[-.405,.473,.322],[-.428,.602,.333],[-.442,.749,.342]],.008);
        break;
      }
      case 42: { // Vinyl deck, luminous earcups and holographic gilet.
        const aqua=bright('3aeaff'),pink=bright('f937ce'),matte='271936';
        Bthread(H,'6697d1',[[-.526,1.392,0],[-.457,1.689,.012],[0,1.889,.007],[.457,1.689,.012],[.526,1.392,0]],.036,29,7);
        for(const s of duo){
          H.ball(matte,s*.546,1.326,.036,.128,.221,.191);
          Bthread(H,aqua,Array.from({length:25},(_,i)=>[s*(.568-.011*cos(i*PI/12)),1.326+.212*sin(i*PI/12),.036+.193*cos(i*PI/12)]),.016,28);
          for(let i=0;i<3;i++){
            const k=[.154,.115,.073][i],q=s*(.636+.024*i);
            Bthread(H,[aqua,'c557eb',pink][i],Array.from({length:23},(_,j)=>{
              const a=j*PI/11;
              return [q-.033*s*cos(a),1.326+k*1.117*sin(a),.034+k*cos(a)];
            }),i===0?.018:.012,30);
          }
          Bthread(H,'8f4d98',[[s*.509,1.383,.17],[s*.321,1.401,.386],[0,1.396,.464]],.012);
          Bthread(H,'a154a7',[[s*.503,1.294,.18],[s*.419,1.17,.309],[s*.189,1.104,.416],[0,1.199,.477]],.009);
          const hue=pigment('4ff6fe'),warm=pigment('ffa8f3');
          lay(B,skinGrid(Bhd?21:8,Bhd?30:8,(u,v)=>{
            const a=(.246+v*.211+u*1.821)*s,r=.379-.067*v**2;
            const col=hue.clone().lerp(warm,.5+.49*sin(v*13+3*u));
            return [r*sin(a),.341+.516*v,.87*r*cos(a),col];
          },1,s<0));
          Bbead(s<0?L:R,fur,s*.313,.553,.269,.114,.072,.147,.043,0,0,15);
          if(Bhd)for(let i=0;i<14;i++){
            const v=i/13,a=.245+.211*v,r=.383-.067*v*v;
            Bbar(B,snow,s*r*sin(a),.346+.493*v,.87*r*cos(a),.024,.014,.016);
          }
        }
        B.box('33284a',0,.436,.383,1.044,.102,.396,0,0,.203);
        Bbar(B,'28203d',0,.208,.286,.085,.374,.073);
        Bbar(B,'17152c',0,.031,.286,.203,.038,.231);
        Bbar(B,'bc6fd8',0,.216,.326,.012,.322,.012);
        for(const s of duo){
          const x=s*.286;
          B.cup('191631',x,.513,.398,.177,.177,.038,0,28,.203);
          Bthread(B,aqua,Array.from({length:22},(_,i)=>{
            const a=i*TAU/21;
            return [x+.162*sin(a),.532-.033*cos(a),.398+.159*cos(a)];
          }),.009,26);
          B.cup('ee40d0',x,.532,.398,.053,.053,.017,0,16,.203);
          for(let j=0;j<3;j++)Bbar(B,j===1?aqua:pink,s*(.411+.036*j),.46,.496,.025,.018,.033,0,0,.203);
        }
        for(let i=-1;i<=1;i++){
          Bbar(B,'0c081b',i*.039,.496,.369,.011,.017,.245,0,0,.203);
          Bbar(B,i===0?pink:aqua,i*.039,.506+i*.012,.363-i*.041,.032,.022,.037,0,0,.203);
        }
        Bbar(B,'ab61c4',0,.41,.59,.988,.018,.012);
        break;
      }
      case 43: { // Curved ribbed umbrella, slicker and bright blue wellingtons.
        const sky='90bed9',pvc='d2edfb',lemon='ffca1b';
        H.ball(lemon,0,1.312,-.142,.569,.518,.469,0,19);
        H.loop('f2c62a',0,1.283,.166,.497,.05,0,0,.886);
        H.loop('ffef9f',0,1.292,.184,.501,.014,0,0,.889);
        Bwrap('ffc81b','fce37c',.221,.88,.413,.243,0,.011,(a,v)=>{
          const light=Math.max(0,sin(5*a+v*.46))**26;
          return pigment('ffc212').clone().lerp(pigment('fff7c5'),.448*light);
        });
        Bthread(B,'d59210',[[0,.739,.243],[0,.476,.321],[0,.259,.371]],.009);
        for(let j=0;j<3;j++)Bbutton(B,.037,.391+.126*j,.361-.031*j,.027,'ffdc51');
        // The shaft remains on the holding side as the paw turns.
        const project=(a,v)=>{
          const f=sin(v*1.426),r=.635*f;
          return [-.736+r*sin(a),2.181-.298*(1-cos(v*1.426))+.106*sin(a)*f-.046*Math.cos(8*a)*f**7,-.063+.632*f*cos(a)];
        };
        L.rod('a4bccc',[-.473,.442,.18],[-.735,2.186,-.063],.016);
        Bthread(L,t,[[-.404,.521,.209],[-.396,.412,.221],[-.437,.39,.21],[-.477,.438,.181],[-.489,.56,.155]],.032);
        // Thin metal ribs read through the opalescent upper half.
        lay(L,skinGrid(Bhd?64:32,Bhd?12:5,(u,v)=>{
          const a=TAU*u,k=.41+.38*cos(a*8);
          return [...project(a,v),pigment(sky).clone().lerp(pigment(pvc),k)];
        },1,true));
        for(let j=0;j<8;j++){
          const a=j*PI/4;
          Bthread(L,'789bbe',Array.from({length:11},(_,k)=>project(a,k/10)),.009,15);
          Bbead(L,'5a89ac',...project(a,1),.018,.033,.018);
        }
        L.ball('629ac6',-.736,2.191,-.063,.026,.058,.026);
        Bthread(L,pvc,Array.from({length:49},(_,k)=>project(k*TAU/48,1)),.009,57);
        break;
      }
      case 44: { // Patchwork cardigan. The knitted squares follow the arm taper.
        const wool=['a6aa80','cf8151','e5a643','e19d87','ffe3b4','bb623c'].map(pigment);
        const knit=(a,v)=>{
          const index=Math.floor((a+PI)*16/TAU),row=Math.floor(v*4.01);
          return wool[(index+row*2+(row===2?1:0))%6].clone().multiplyScalar(.971+.067*cos(a*48));
        };
        Bwrap('cc945c','8c976b',.243,.841,.391,.287,.011,.003,knit);
        for(const s of duo){
          const arm=s<0?L:R;
          lay(arm,revolve(Bhd?32:12,Bhd?24:8,(a,v)=>{
            const y=v*.31-.144,dx=.151*sin(a);
            const color=v<.115?pigment('ce7947'):wool[(Math.floor((a+PI)*8/TAU)+Math.floor(3*v)*2)%6];
            return [s*.354+dx*.935-s*y*.358,.615+y*.935+dx*.358*s,.051-.19*y+.151*cos(a),color];
          },0));
        }
        Bring(B,'dec191',0,.811,0,.31,.271,.07,true);
        Bthread(B,'ffe4b1',[[0,.793,.271],[0,.523,.32],[0,.252,.35]],.034);
        for(let i=0;i<3;i++){
          const y=.376+i*.142,z=.366-i*.016;
          Bbead(B,'ad6138',0,y,z,.061,.025,.023,.07);
          if(Bhd)for(const s of duo)Bbead(B,'7b4928',s*.019,y,z+.026,.006);
        }
        Bthread(B,'f1d4aa',[[-.208,.834,.13],[-.152,.697,.282],[.096,.529,.341],[.266,.428,.296]],.016,15);
        if(Bhd)for(let i=-10;i<=10;i++){
          const a=i*.207;
          Bthread(B,'e2c697',[[.379*sin(a),.336,.341*cos(a)],[.351*sin(a),.5,.312*cos(a)],[.309*sin(a),.724,.278*cos(a)]],.004,6);
        }
        B.ball('d7aa70',.273,.437,.302,.126,.135,.089);
        if(Bhd){
          for(let j=-3;j<=3;j++){
            const b=j*.162;
            Bthread(B,'ffe4b2',Array.from({length:10},(_,k)=>{
              const a=(k/9-.5)*2.51;
              return [.273+.127*(sin(a)*.69+cos(a)*sin(b)*.73),.437+.132*(sin(a)*.73-cos(a)*sin(b)*.69),.302+.09*cos(a)*cos(b)];
            }),.007,12);
          }
          for(let j=-5;j<=5;j++){
            const a=j*.257;
            Bthread(B,'f6d59e',[[.316*sin(a),.746,.271*cos(a)],[.381*sin(a),.795,.338*cos(a)],[.344*sin(a),.87,.293*cos(a)]],.011,8);
          }
        }
        break;
      }
    }
    return;
  }
  {  // Residents 45–64
    // The field models use only their distinctive silhouettes. Dense stitches,
    // woven checks and reflections are baked into the portrait's joint buffers.
    const fineC=B.detail;
    const cutsC=(piece,col,x,y,z,w,h=w,d=w,rz=0,ry=0,rx=0)=>{
      piece.add(shape('tailor-c-gem',()=>new T.SphereGeometry(1,9,6)),col,x,y,z,w,h,d,rz,ry,rx);
    };
    const stitchC=(piece,col,a,b,r=.006,n=6)=>{
      if(!fineC)return;
      for(let i=0;i<n;i++){
        const at=t=>a.map((v,k)=>v+(b[k]-v)*t/n);
        piece.rod(col,at(i+.06),at(i+.59),r);
      }
    };
    const shellC=(piece,rows,col,dye=null,fluff=false)=>{
      // Each section lists height, width, depth, forward offset, lateral offset.
      const g=revolve(fineC?56:18,rows.length-1,(a,v)=>{
        const [y,w,d,z=0,x=0]=rows[Math.round(v*(rows.length-1))];
        const tone=dye?dye(a,v,y):col;
        return [x+w*sin(a),y,z+d*cos(a),pigment(tone)];
      },fluff?3:0);
      lay(piece,g);
    };
    const jacketC=(col,bottom=.303,flare=.027,pattern=null,plushC=false)=>{
      const count=fineC?(pattern?46:20):9;
      const g=revolve(fineC?(pattern?96:44):18,count,(a,v)=>{
        const y=bottom+v*(.863-bottom);
        const u=(y-.564)/.372;
        const r=Math.sqrt(1-u*u)*(1-.101*u-.16*smooth(-u,.42,1));
        const wrap=.021+flare*(1-v)**2+Math.max(0,.317-y)*1.08;
        const x=(r*.351+wrap)*sin(a),z=(r*.301+wrap)*cos(a);
        const tone=pattern?pattern(a,x,y,v):col;
        return [x,y,z,pigment(tone).clone().multiplyScalar(.954+.053*cos(a)-.166*v**5)];
      },plushC?3:0);
      lay(B,g);
    };
    const sleeveC=(tone,edge,waffle=0)=>{
      for(const [part,s] of [[L,-1],[R,1]]){
        const g=revolve(fineC?22:11,fineC?24:8,(a,v)=>{
          const y=sin((v*.702-.21)*PI),r=Math.sqrt(1-y*y)*(.15-.019*y);
          const dx=sin(a)*r,dy=.259*y;
          const cloth=v<.145?edge:tone;
          const weave=waffle*(cos(9*a)+cos(32*v));
          return [s*.352+dx*.935-s*dy*.358,.605+dy*.935+dx*.358*s,.042-.049*y+cos(a)*r,pigment(cloth).clone().multiplyScalar(1+weave)];
        },waffle?3:0);
        lay(part,g);
      }
    };
    const gripC=(part,x,y,z,r=.08)=>{
      const s=x<0?-1:1,shade=num===62?'f3ebdf':fur;
      part.ball(shade,(x+.413*s)*.5,(y+.459)*.5,(z+.162)*.5,r*1.1,r*.99,r+.023);
      part.ball(shade,x,y,z,r,r*.89,r*.88);
      if(fineC)cutsC(part,pastel(shade,.18),x-.052*s,y+.047,z+.056,r*.55,r*.47,r*.53,-s*.417);
    };
    const pantsC=(tone,edge,y=.156)=>{
      for(const s of duo){
        const leg=F[s<0?0:1];
        shellC(leg,[[y,.126,.141,.029,s*.165],[y+.016,.157,.163,.025,s*.165],[y+.053,.159,.162,.024,s*.165],[.256,.147,.158,.018,s*.165],[.355,.129,.137,.005,s*.16]],tone,(a,v)=>v<.47?edge:tone);
      }
    };
    const shoesC=(tone,sole,lace)=>{
      for(const s of duo){
        const leg=F[s<0?0:1];
        leg.ball(sole,s*.165,.037,.079,.15,.036,.168,0,12);
        leg.ball(tone,s*.165,.086,.086,.148,.089,.171,0,14);
        if(fineC){
          for(const j of duo)leg.rod(lace,[.165*s+.061*j,.204,.145],[.165*s-.044*j,.126,.22],.009);
          leg.loop(lace,.165*s,.191,.033,.124,.01,PI/2,0,1.08);
        }
      }
    };
    const lapelC=(col,shirt=snow,edge=gold)=>{
      // Taper the shirt to the buttons. A fold throws a narrow shadow at each lapel.
      for(const s of duo){
        const surf=skinGrid(fineC?13:5,fineC?18:6,(u,v)=>{
          const x=s*u*(.022+.213*v);
          const y=.487+.37*v;
          const w=(y-.564)/.372;
          const h=.335*Math.sqrt(Math.max(.013,(1-w*w)*(1-.101*w)**2-(x/.38)**2));
          const ridge=.036*Math.sin((u-.63)*PI/.37);
          const tone=u<.638?shirt:col;
          return [x,y,h+.054+(u>.638?ridge:0),pigment(tone).clone().multiplyScalar(1-.18*smooth(u,.69,1))];
        },0,s<0);
        lay(B,surf);
        if(fineC)B.tube(edge,[[.018*s,.512,.387],[.092*s,.687,.363],[.152*s,.811,.26]],.006);
      }
    };
    const tieC=(shade,button)=>{
      for(const s of duo){
        B.ball(shade,s*.08,.773,.292,.084,.066,.046,-s*.24);
        if(fineC)B.rod(shadow(shade,.52),[s*.032,.776,.326],[s*.105,.795,.326],.008);
      }
      B.ball(button,0,.776,.335,.041,.051,.034);
    };
    const specsC=(metal,r=.161)=>{
      for(const s of duo){
        H.tube(metal,Array.from({length:27},(_,i)=>{
          const a=TAU*i/26,x=s*.211+r*cos(a);
          return [x,1.262+r*sin(a),.479-.53*x*x];
        }),.014,23);
        H.rod(metal,[s*(.209+r),1.278,.405],[s*.527,1.288,.121],.011);
        if(fineC){
          for(const a of [1.79,2.04,2.29])cutsC(H,white,s*.211+r*cos(a),1.262+r*sin(a),.486-.53*(s*.211+r*cos(a))**2,.009);
          H.tube(metal,[[s*.527,1.288,.121],[s*.549,1.274,-.017],[s*.517,1.246,-.133]],.009);
        }
      }
      H.tube(metal,[[-.063,1.27,.465],[0,1.292,.482],[.063,1.27,.465]],.012);
    };
    const bookC=(leather,paper,foil)=>{
      for(const s of duo){
        B.box(leather,s*.143,.548,.435,.314,.366,.049,0,-s*.35);
        B.box(paper,s*.148,.552,.402,.286,.354,.059,0,-s*.35);
        if(fineC){
          for(const k of [-1,1])B.rod(foil,[s*.032,.553+k*.157,.433],[s*.281,.553+k*.157,.516],.005);
          B.rod(foil,[s*.281,.396,.516],[s*.281,.71,.516],.005);
          for(let j=0;j<4;j++)B.rod('c6a88d',[.293*s,.419+.043*j,.427],[.293*s,.422+.043*j,.451],.003);
        }
      }
      B.cup(leather,0,.547,.408,.037,.037,.386);
      for(const y of [.39,.694])B.loop(foil,0,y,.408,.038,.005,PI/2);
      B.star(foil,.153,.55,.472,.073);
      if(fineC)B.box(leather,.018,.328,.367,.047,.11,.013,.11);
    };
    switch(num){
      case 45: { // Washed denim, camel lapels and a two-tone rangefinder.
        const wash='6c93b6',thread='e9c8a0',hide='a66a40';
        shellC(H,[[1.564,.367,.302],[1.56,.607,.535],[1.586,.616,.546],[1.685,.461,.413],[1.71,.453,.402],[1.849,.416,.389],[1.898,.36,.327],[1.909,.241,.235],[1.902,.001,.001]],wash,(a,v)=>v>.319&&v<.634?c:wash);
        pantsC(wash,'93b6d1',.133);jacketC(wash,.31,.054);sleeveC(wash,'bbd2df');
        lapelC(hide,ivory,thread);
        for(const s of duo){
          B.rod('593427',[s*.198,.824,.171],[s*.164,.512,.38],.021);
          if(fineC){
            B.box(c,s*.24,.398,.269,.124,.115,.022,.032,-s*.68);
            stitchC(B,thread,[s*.178,.35,.322],[s*.28,.35,.255],.004,4);
            B.star(s===1?rose:gold,.248*s,.55,.269,.046);
            B.star(s===1?mint:'ba9aca',.291*s,.47,.235,.032);
          }
        }
        B.box('323145',0,.477,.387,.398,.236,.145);
        B.box(hide,0,.474,.451,.4,.153,.035);
        for(const y of [.377,.577]) B.box('c9d2d6',0,y,.389,.408,.042,.156);
        B.loop('44465c',0,.477,.493,.098,.024);
        B.ball('101532',0,.477,.494,.089,.089,.047);
        B.loop('e4d8bf',0,.477,.524,.089,.009);
        cutsC(B,white,-.03,.51,.538,.016);
        if(fineC){
          B.box('232332',.133,.567,.47,.082,.038,.011);
          B.cup('343044',-.133,.608,.388,.038,.038,.026);
          B.loop('496095',0,.477,.53,.048,.006);
          H.loop(thread,0,1.683,0,.467,.006,PI/2,0,.92);
          H.tube(thread,[[-.466,1.68,-.01],[-.345,1.668,.299],[0,1.67,.43],[.347,1.668,.299],[.468,1.68,-.011]],.005);
        }
        break;
      }
      case 46: { // Boxing wraps, piped satin shorts and thumbed training gloves.
        shellC(H,[[1.459,.493,.429],[1.471,.495,.43],[1.55,.439,.376],[1.581,.398,.345]],snow);
        jacketC(fur,.329,.031);
        shellC(B,[[.237,.337,.275],[.251,.371,.311],[.28,.375,.316],[.412,.393,.341],[.444,.397,.347],[.509,.39,.342]],c,(a,v)=>v>=.7?'efac34':v<.32||Math.abs(cos(a))<.17?snow:'d71726');
        B.box('efab37',0,.459,.352,.154,.103,.027);
        B.star('fff192',0,.459,.375,.046);
        for(const [part,s] of [[L,-1],[R,1]]){
          part.ball('b81b32',s*.407,.524,.179,.178,.189,.164);
          part.ball('d92732',s*.345,.703,.037,.137,.122,.131);
          part.ball('e81934',s*.43,.513,.235,.173,.18,.159,s*.17);
          part.ball('bc1128',s*.297,.481,.251,.084,.114,.093,s*.44);
          part.ball(snow,s*.366,.659,.109,.17,.077,.167,s*.324);
          if(fineC){
            part.tube('961731',[[s*.525,.399,.221],[s*.582,.464,.247],[s*.597,.56,.233],[s*.514,.666,.189]],.008);
            part.loop('d88a30',s*.376,.662,.104,.147,.009,PI/2,s*.32);
            part.star('fff6ce',s*.381,.645,.265,.036);
            cutsC(part,'ff686d',s*.478,.585,.369,.037,.015,.006,-s*.467);
            B.rod('ffe197',[s*.103,.459,.322],[s*.261,.459,.236],.009);
          }
        }
        break;
      }
      case 47: { // Ballet bows and a layered, scalloped tulle tutu.
        for(const s of duo){
          for(const k of duo)H.ball(k>0?'ffadbe':'ffe1e3',s*.375+k*.039,1.694,.149,.037,.085,.035,-k*.81);
          H.ball('ffdae6',s*.375,1.692,.181,.032);
          for(const k of (fineC?duo:[1])){
            const strip=skinGrid(3,fineC?24:8,(u,v)=>{
              const q=(u-.5)*.034;
              return [s*(.377+.276*v+.047*sin(5*v)+.036*k*v+q),1.676-.411*v+.042*k*v+.025*sin(v*6),.156+.142*sin(3*v)+q*cos(v*6),pigment(k===1?'fcabc1':'ffd2cd')];
            });
            strip.setIndex([...strip.index.array,...Array.from(strip.index.array).reverse()]);
            lay(H,strip);
          }
        }
        shoesC('f7adba','e390aa','ffe6ea');jacketC('ffc2cc',.425);sleeveC(fur,'ffd7da');
        for(let i=0;i<(fineC?3:2);i++){
          const pink=['ffded9','ffe9d3','f595af'][i];
          const tutu=revolve(fineC?96:32,fineC?12:5,(a,v)=>{
            const fold=cos(13*a+.71*i),r=.323+(.239-.014*i)*(1-v)+(.045+.01*i)*fold*(1-v);
            return [r*sin(a),.239+.068*i+v*(.306-.064*i)+.025*fold*(1-v),r*cos(a),pigment(v<.088?'fff4e9':pink).clone().multiplyScalar(.94+.121*fold)];
          },0);
          lay(B,tutu);
        }
        B.loop('da7498',0,.539,0,.372,.015,PI/2,0,.913);
        tieC('ffadc3','fff2cb');
        if(fineC)for(let j=-2;j<=2;j++)B.star('fff6cd',j*.086,.695-.026*Math.abs(j),.314-.009*j*j,.022);
        break;
      }
      case 48: { // Rainbow bubble satin, candy floss buns, bubble wand.
        for(const s of duo){
          const x=s*.466;
          puff(H,'d196e2',x,1.689,-.107,.244,.227,.188);
          if(fineC)for(let i=0;i<9;i++)puff(H,i%2?'deb2ed':'d39fe0',x+.138*cos(TAU*i/9),1.694+.137*sin(TAU*i/9),-.096,.109,.103,.149);
          H.star('f7cef9',s*.39,1.652,.148,.076,s*.29);
          H.star('99f3fe',s*.383,1.655,.176,.043);
          B.tube('f48fc3',[[.149*s,.798,.232],[.16*s,.663,.308],[.174*s,.518,.325]],.021);
          B.star('80d5eb',.174*s,.554,.353,.052);
        }
        shoesC('e6b7f3','a486cf','94d6f6');jacketC('fff0bc',.42);sleeveC('fff0bf','e697b1');
        for(let j=0;j<2;j++)B.star(j?'98e5ef':'e9aac7',0,.635+j*.071,.339-j*.025,.025);
        const candy=['ffa6d1','c29df1','c1eeef','fff4c1','f6a3d5','bfeadb'];
        lay(B,revolve(fineC?104:36,fineC?18:7,(a,v)=>{
          const u=(v-.5)*PI,fold=cos(a*12),r=.327+.124*cos(u)+.026*fold;
          const dye=candy[Math.floor((a/TAU+.5)*12)%6];
          return [r*sin(a),.383+.169*sin(u)+.013*fold,r*cos(a),pigment(dye).clone().multiplyScalar(.91+.145*fold)];
        },0));
        gripC(R,.422,.478,.235);
        R.rod('db84d2',[.414,.441,.218],[.53,.995,.271],.014);
        R.loop('96eaf5',.545,1.046,.271,.093,.016);
        R.star('fcdb95',.545,1.046,.285,.078);
        const radius=.225;
        const pearl=disk(fineC?50:22,[.001,.6,.82,.923,.982,1],(u,v,r,a)=>{
          const color=pigment(candy[Math.floor((a/TAU)*6)%6]).clone().lerp(pigment('fff0ef'),1-r**4);
          return [.827+u*radius,1.229+v*radius,.258+.187*Math.sqrt(1-r*r),color];
        },0);
        lay(R,pearl);
        R.loop('ffa9da',.827,1.229,.258,radius,.008);
        R.ball('e9d2e8',.827,1.229,.252,.22,.22,.156);
        cutsC(R,white,.731,1.341,.414,.057,.037,.016,.51);
        if(fineC){cutsC(R,white,.673,1.274,.405,.02);R.star(white,.924,1.141,.431,.051)}
        break;
      }
      case 49: {
        const violet='a396d1',edge='d2beed';
        jacketC(violet,.298,.034,null,true);sleeveC(violet,edge,.042);
        pantsC(violet,edge,.105);B.loop(edge,0,.798,0,.255,.041,PI/2);
        H.tube('ffeeae',[[.336,1.742,.141],[.27,1.699,.194],[.262,1.637,.224],[.313,1.597,.24],[.379,1.605,.224]],.029);
        if(fineC){
          for(let j=0;j<15;j++){
            const a=TAU*j*.382;
            B.star('655795',.367*sin(a),.384+(j%3)*.114,.327*cos(a),.033+.012*(j%2),a);
          }
          for(const [part,s] of [[L,-1],[R,1]])for(let i=0;i<3;i++)part.star('655795',s*(.359+.065*sin(2*i)),.62+.06*cos(2*i),.19,.028);
        }
        // Down-filled four-point pillow. The front and back meet at a piped seam.
        for(const s of duo)lay(B,disk(fineC?64:24,fineC?[.001,.27,.47,.66,.8,.91,1]:[.001,.55,.82,1],(u,v,r,a)=>{
          const k=.255*(1+.179*cos(4*a+.731));
          return [u*k,.536+s*v*k,.437+s*.151*Math.sqrt(1-r*r),pigment('a9dfff').clone().lerp(pigment('ffdbfa'),.932*(1-r))];
        },3));
        if(fineC)for(const [x,y] of [[.066,.591],[-.082,.493],[-.041,.668]])B.star(white,x,y,.587,.025);
        break;
      }
      case 50: {
        // Plush hood with a real side and back, not a floating brow.
        const teal='74cbb8';
        lay(H,skinGrid(fineC?64:22,fineC?28:11,(a,v)=>{
          const u=TAU*a,q=1.017+2.122*v;
          return [.619*cos(u)*sin(q),1.303+.556*sin(u)*sin(q),-.029+.549*cos(q),pigment(teal).clone().multiplyScalar(.82+.174*cos(2*v))];
        },3,true));
        H.loop(teal,0,1.298,.254,.509,.065,0,0,.887);
        puff(H,teal,0,1.774,.168,.419,.136,.254);
        for(const s of duo){
          H.ball(snow,s*.215,1.805,.328,.077,.072,.067);
          H.ball('153931',s*.215,1.81,.38,.046);
          cutsC(H,white,s*.202,1.83,.418,.013);
          cutsC(H,'356658',s*.072,1.777,.416,.018,.012,.012);
        }
        for(let j=-2;j<=2;j++)H.cup(ivory,j*.112,1.617-.009*j*j,.367-.011*j*j,.013,.048,.092);
        for(let j=0;j<5;j++)H.cup('ffc767',0,1.99-.121*j,-.079-.14*j,.111,.028,.172,0,9,-j*.33);
        for(let j=0;j<2;j++)B.cup('ffcd71',0,.666-.197*j,-.354,.097,.018,.164,0,8,-1.32);
        pantsC(teal,teal,.125);jacketC(teal,.326,.005,null,true);
        lay(B,skinGrid(fineC?18:8,fineC?34:11,(a,b)=>{
          const v=2*b-1,u=(a*2-1)*Math.sqrt(1-v*v);
          const Y=.553+v*.258,X=u*.205;
          const z=.358-.078*u*u-.098*v*v;
          return [X,Y,z,pigment(Math.cos(7.51*v)>.361?'7acca9':'ffefcd')];
        },3));
        break;
      }
      case 51: { // Corrugated carton, tape patches and gingham scarf.
        const tan='cf9b65',seam='855434',tape='f7e6c7';
        B.box(tan,0,.342,0,.949,.659,.744);
        B.box('784a2e',0,.659,0,.946,.043,.742);
        for(const s of duo){
          B.box('ddad70',s*.578,.607,0,.282,.024,.744,-s*.433);
          B.box('eac184',0,.6,s*.503,.929,.026,.324,0,0,s*.473);
          B.box(tape,s*.27,.121,.373,.094,.215,.013);
          B.star(s>0?'ffc155':'efb6ce',s*.27,.111,.387,.036);
          if(fineC){
            B.rod(seam,[-.45,.523,s*.651],[.454,.523,s*.651],.008);
            for(let i=0;i<11;i++)cutsC(B,'f6d7a5',-.411+.082*i,.529,s*.65,.025,.006,.006);
            B.box(tape,s*.336,.606,.518,.166,.012,.119,.01,-s*.22,.474);
            B.star(s>0?'efc0cf':'ffd15c',s*.338,.608,.534,.04,.32);
            stitchC(B,'be814d',[s*.455,.082,.374],[s*.455,.478,.374],.003,11);
          }
        }
        jacketC('d99465',.684,.15,(a,x,y,v)=>{
          const d=Math.cos(16*a)>.05,e=v>.5;
          return d===e?'e1bb93':d?'b77a50':'f5e5cf';
        },true);
        break;
      }
      case 52: { // Woven throw with a rolled fleece hood and cocoa.
        const fleece='ffebc8';
        const plaid=(a,y)=>{
          const long=Math.cos(a*9)>.09,high=sin(y*25)>.04;
          return long&&high?'ac6b3a':long||high?'d19764':'f5d5a7';
        };
        const count=fineC?47:10;
        const blanket=revolve(fineC?96:24,count,(a,v)=>{
          const y=.083+.829*v;
          const flare=.44+.062*(1-v)+.031*cos(a*7+.8)+.014*sin(19*v);
          return [flare*sin(a),y,(flare-.054)*cos(a),pigment(v<.084||Math.abs(a)<.125?fleece:plaid(a,y))];
        },3);
        lay(B,blanket);
        puff(H,'c98e55',0,1.257,-.159,.602,.606,.439);
        H.loop(fleece,0,1.24,.054,.538,.058,0,0,1.05);
        for(const s of duo){
          B.tube(fleece,[[s*.031,.083,.442],[s*.026,.512,.42],[s*.082,.836,.332],[s*.389,.895,.247],[s*.479,1.086,.115]],.042);
        }
        if(fineC)for(let i=0;i<39;i++){
          const a=TAU*i/39;
          if(cos(a)<.76)cutsC(H,i%2?fleece:'eac8a4',.555*sin(a),1.24+.548*cos(a),.077,.053,.046,.053);
        }
        sleeveC('bb845a',fleece,.056);
        B.cup('a26a41',0,.511,.486,.131,.164,.26);
        B.loop('f0c597',0,.641,.486,.161,.013,PI/2);
        B.loop('a26a41',.155,.512,.483,.075,.021);
        B.ball('5d2e20',0,.632,.489,.15,.022,.147);
        for(let i=0;i<(fineC?9:3);i++)cutsC(B,i%3?snow:'f7c3b6',.099*sin(i*2.39),.657,.475+.1*cos(i*2.39),.028,.022,.024);
        break;
      }
      case 53: { // Crossed towel turban and waffle robe with flat belt ties.
        const cloth='f7f5ed',sash='6fb7d9';
        puff(H,cloth,0,1.728,-.055,.551,.321,.463);
        for(const s of duo){
          H.tube(cloth,[[s*.511,1.495,.066],[s*.362,1.706,.251],[s*.112,1.836,.298],[-s*.191,1.927,.127],[-s*.342,1.818,-.187]],.103);
          if(fineC){
            H.tube('e1e2e7',[[s*.491,1.519,.136],[s*.34,1.725,.339],[s*.121,1.85,.397],[-s*.173,1.944,.217]],.011);
            H.tube('ffffff',[[s*.451,1.547,.198],[s*.323,1.724,.346],[s*.092,1.864,.391]],.013);
          }
        }
        jacketC(cloth,.211,.127,(a,x,y)=>pigment(cloth).clone().multiplyScalar(.931+.052*cos(a*42)*cos(y*212)),true);
        sleeveC(cloth,'e1e6e7',.032);
        for(const s of duo){
          B.tube('fffdf7',[[s*.199,.835,.145],[s*.134,.719,.293],[0,.549,.339],[-s*.088,.462,.341]],.044);
          B.box(sash,s*.058,.39,.371,.06,.24,.035,s*.209);
        }
        B.loop(sash,0,.524,0,.373,.036,PI/2,0,.94);
        B.ball(sash,0,.528,.39,.077,.052,.038);
        gripC(R,.442,.473,.256,.091);
        R.ball('ffcb2b',.475,.579,.278,.159,.095,.109);
        R.ball('ffce36',.508,.69,.304,.103);
        R.ball('ff7631',.534,.666,.393,.057,.019,.042);
        for(const s of duo){
          cutsC(R,ink,.527+s*.037,.712,.388,.015);
          cutsC(R,white,.522+s*.037,.718,.4,.005);
        }
        if(fineC)R.ball('ffdc52',.393,.582,.359,.061,.048,.029,-.34);
        break;
      }
      case 54: { // Striped sleep mask and twin-bell clock.
        jacketC('f59663',.297,.039,(a)=>cos(20*a)>.1?'e88351':'ffba89',true);
        sleeveC('f29b6a','ffccb0',.06);
        H.tube('f7ddd8',Array.from({length:17},(_,i)=>{
          const a=.814+i*(TAU-1.628)/16;
          return [.434*sin(a),1.557-.055*sin(a),.349*cos(a)];
        }),.022,21);
        for(const s of duo){
          const mask=disk(fineC?44:18,fineC?[.001,.31,.52,.68,.84,.93,.961,1]:[.001,.7,.937,1],(u,v,r)=>{
            const X=s*.137+.217*u,Y=1.613+.121*v-.248*X;
            const Z=.359-.964*X*X+.047*(1-r*r);
            return [X,Y,Z,pigment(r>.953?'d69fc9':cos(30*(X-.03*v))>.13?'ffdfeb':'c1dcb8')];
          },3);
          lay(H,mask);
          H.ball('dbbbdb',s*.141,1.615-s*.034,.273,.207,.12,.084,-.224);
        }
        gripC(R,.456,.477,.243);
        const x=.456,y=.512;
        R.ball('81bba2',x,y,.319,.216,.22,.097);
        R.ball('fff1d1',x,y,.387,.18,.18,.043);
        R.loop('d8ce9e',x,y,.413,.178,.011);
        for(const s of duo){
          R.rod('846f48',[x+s*.089,y+.156,.318],[x+s*.133,y+.22,.318],.013);
          R.ball('a8d5ac',x+s*.129,.701,.318,.082,.045,.069,-s*.529);
          R.rod('986742',[x+s*.107,y-.142,.327],[x+s*.142,y-.213,.329],.016);
        }
        if(fineC){
          for(let j=0;j<12;j++)cutsC(R,'754c34',x+.141*sin(PI*j/6),y+.141*cos(PI*j/6),.418,.008);
          R.tube('b98950',[[x-.063,.7,.318],[x,.789,.318],[x+.063,.7,.318]],.012);
        }
        R.rod('6d4d3f',[x,y,.433],[x-.079,.579,.431],.01);
        R.rod('6d4d3f',[x,y,.434],[x+.112,.591,.431],.009);
        cutsC(R,gold,x,y,.446,.013);
        break;
      }
      case 55: { // Glass wish jar with parchment envelopes and a ribbed cardigan.
        const sage='809762';
        jacketC(sage,.331,.043,(a,x,y)=>pigment(sage).clone().multiplyScalar(.91+.084*cos(32*a+1.36*sin(y*28))),true);
        sleeveC(sage,'aab57d',.071);
        B.loop('788758',0,.811,0,.256,.044,PI/2);
        if(fineC)for(let i=0;i<36;i++)cutsC(B,'8ba36e',.26*cos(i*PI/18),.811,.26*sin(i*PI/18),.035,.046,.039);
        const glassC='a5dbb2';
        // Open wire edges keep the paper visible as the jar turns.
        for(const [y,r] of [[.345,.169],[.369,.183],[.712,.145],[.732,.147]])B.loop(glassC,0,y,.437,r,.015,PI/2);
        for(const s of duo){
          B.tube(glassC,[[.157*s,.35,.43],[.184*s,.41,.43],[.184*s,.626,.43],[.131*s,.692,.43],[.138*s,.73,.43]],.014);
          if(fineC)B.tube('edfff8',[[.137*s,.597,.562],[.137*s,.632,.548],[.118*s,.661,.523]],.006);
        }
        B.cup('c6e6c1',0,.352,.437,.179,.174,.023);
        B.cup('d1e9c5',0,.721,.437,.134,.128,.022);
        for(let j=-1;j<=1;j++){
          const x=.058*j,y=.533+.067*j,z=.471-.036*j;
          B.box(j===0?'fff0b5':'ffdbb5',x,y,z,.167,.105,.023,.265*j);
          if(fineC)for(const s of duo)B.rod('c89663',[x+.076*s,y+.044+.02*s*j,z+.012],[x,y-.009,z+.013],.004);
          B.star(bright('fff7a4'),x,y,z+.024,.024);
        }
        B.star(bright('ffc341'),.047,.409,.54,.042);
        break;
      }
      case 56: {
        const ochre='bf762c';
        jacketC(ochre,.344,.04,(a)=>pigment(ochre).clone().multiplyScalar(.884+.123*cos(40*a)),true);
        sleeveC(ochre,'ce8c47',.065);
        B.loop('b56a27',0,.822,0,.261,.042,PI/2);
        specsC('6e4328',.174);
        bookC('f2d6a8','ffedcb','d4a977');
        // The lamp stands beside the book and shares its steady pivot.
        const x=-.682;
        B.cup('ca8f42',x,.059,.21,.157,.132,.044);
        B.cup('edb85b',x,.241,.21,.024,.021,.354);
        B.ball(bright('ffde7c'),x,.398,.209,.076);
        shellC(B,[[.411,.223,.223,.21,x],[.439,.222,.222,.21,x],[.53,.192,.192,.21,x],[.599,.128,.128,.21,x],[.633,.055,.055,.21,x],[.634,.001,.001,.21,x]],'ffbe36');
        B.loop('fff28e',x,.413,.21,.218,.014,PI/2);
        cutsC(B,'a96b25',x,.642,.21,.025,.019,.025);
        break;
      }
      case 57: { // Pointed waistcoat, luminous chart and folded tablet stand.
        pantsC('24355a','24355a',.106);jacketC('24355a',.301);sleeveC('f6f5f0','fffef6');
        lapelC('243658','faf8f4','405483');
        B.box('293b75',0,.699,.38,.064,.224,.039);
        B.star(bright('70edff'),0,.748,.41,.056);
        B.box('1a2a4a',0,.533,.437,.604,.382,.047,0,0,-.205);
        B.box('344f7c',0,.539,.459,.57,.342,.018,0,0,-.205);
        if(fineC)for(let j=-2;j<=2;j++){
          B.rod('516894',[j*.092,.416,.498],[j*.092,.673,.45],.002);
          B.rod('516894',[-.24,.537+j*.054,.484-j*.011],[.24,.537+j*.054,.484-j*.011],.002);
        }
        const values=[[-.205,.459,.508],[-.084,.565,.492],[.016,.486,.508],[.191,.634,.476]];
        for(let i=1;i<4;i++)B.rod(bright('a7f5ff'),values[i-1],values[i],.016);
        B.rod(bright('bdffff'),[.144,.598,.49],[.219,.659,.469],.048,.002);
        B.box('233352',0,.435,.338,.496,.227,.025,0,0,.59);
        break;
      }
      case 58: {
        const green='769968';
        jacketC(green,.354,.056,a=>pigment(green).clone().multiplyScalar(.914+.104*cos(28*a)),true);
        sleeveC('f1e6c8','e1cca0',.048);
        lapelC(green,'ffefd6','b8c9a1');
        tieC('628152','9eb48b');
        specsC('bf9d57',.168);
        bookC('58734f','f7ebc9',bright('adffbf'));
        B.star('acf8bc',.017,.306,.392,.039);
        break;
      }
      case 59: { // Brushed wool beret and oil-spattered linen apron.
        const wool='83add7',canvas='f3d9b4';
        puff(H,wool,.058,1.763,-.013,.509,.213,.455,-.302);
        H.ball('617caa',0,1.709,0,.448,.099,.406,-.222,14);
        H.ball('5e83b7',.138,1.971,-.026,.031,.061,.03,-.514);
        jacketC(canvas,.228,.102);
        sleeveC('bdc6de',canvas);
        for(const s of duo){
          B.rod('d9b286',[s*.198,.837,.157],[s*.169,.628,.316],.031);
          cutsC(B,'5991b6',.167*s,.661,.337,.034,.034,.012);
        }
        B.box('f1d2ae',0,.45,.374,.276,.139,.027);
        stitchC(B,'b28563',[-.128,.394,.392],[.128,.394,.392],.004,8);
        const paint=['d873a6','7ca4e7','ffbf45','67c5b6','b499db'];
        if(fineC)for(let i=0;i<17;i++){
          const x=.249*sin(i*13.19),y=.292+.317*(i%7)/7;
          const z=Math.abs(x)<.135&&y>.38&&y<.516?.386:.368-1.02*x*x-.29*(y-.46)**2;
          cutsC(B,paint[i%5],x,y,z,.013+.009*(i%3),.018,.013,.49*i,-1.67*x);
        }
        gripC(L,-.43,.484,.231);
        gripC(R,.416,.489,.281);
        L.rod('b88146',[-.374,.365,.217],[-.659,1.105,.224],.023,.031);
        L.rod('c89761',[-.613,.988,.224],[-.679,1.146,.224],.035,.042);
        L.ball('efb862',-.703,1.211,.224,.047,.104,.049,.392);
        L.star(bright('ffda8e'),-.745,1.308,.231,.064);
        if(fineC)for(let i=0;i<4;i++)L.star(paint[i],-.763+.054*sin(i*1.38),1.37+i*.045,.228,.02);
        R.ball('d59750',.489,.554,.342,.245,.143,.05,.357,14,0,.196);
        cutsC(R,'895130',.37,.544,.366,.044,.034,.022);
        for(let j=0;j<5;j++){
          const angle=-2.16+.981*j;
          cutsC(R,paint[j],.504+.149*cos(angle),.551+.087*sin(angle)+.046*cos(angle),.384,.037,.026,.018,.265);
        }
        break;
      }
      case 60: { // Deerstalker, plaid shoulder cape and brass magnifier.
        const check=(a,y)=>{
          const q=cos(31*a),r=cos(96*y);
          return (q<-.66||r<-.65)?'654332':(q<.19)!==(r<.19)?'94653e':'b58b57';
        };
        const dome=revolve(fineC?96:24,fineC?32:10,(a,u)=>{
          const r=.325*cos(u*1.568),Y=1.681+.276*sin(u*1.56);
          return [r*sin(a),Y,.107+r*cos(a),pigment(check(a,Y))];
        },0);
        lay(H,dome);
        H.ball('75462b',0,1.684,.333,.321,.035,.187,0,16,0,.161);
        for(const s of duo){
          H.ball('946d47',s*.292,1.73,.089,.053,.133,.168,.408*s);
          H.loop('64412c',s*.047,1.978,.12,.049,.011,0,s*.41,.62);
        }
        jacketC(c,.205,.095,(a,x,y)=>check(a,y));
        sleeveC('856040','efe0ba',.05);
        const cape=revolve(fineC?96:24,fineC?29:9,(a,u)=>{
          const r=.495-.263*u,y=.54+.308*u+.046*cos(a*3);
          return [r*sin(a),y,r*.836*cos(a),pigment(u<.062?'63432b':check(a,y))];
        },0);
        lay(B,cape);
        lapelC('875f38',ivory,'513524');
        tieC('a22739','822335');
        for(let i=0;i<3;i++)cutsC(B,'503026',.044,.34+i*.085,.343,.016);
        gripC(R,.45,.47,.255);
        R.loop('ba823f',.609,.893,.288,.184,.026);
        R.loop('fbe3a6',.609,.893,.304,.168,.011);
        R.rod('744127',[.402,.341,.22],[.548,.726,.283],.034);
        R.rod(gold,[.527,.68,.281],[.556,.735,.283],.04);
        if(fineC)R.tube('fff7da',[[.463,.903,.306],[.498,.982,.306],[.567,1.031,.306]],.008);
        break;
      }
      case 61: {
        const green='286146',strap='885034';
        shellC(H,[[1.586,.365,.375],[1.62,.367,.377],[1.693,.383,.379],[1.708,.388,.378],[1.834,.403,.367],[1.875,.389,.336],[1.932,.318,.264],[1.958,.001,.001]],green,(a,v)=>v>.128&&v<.398?'efe0ad':green);
        H.ball('184431',0,1.619,.265,.393,.031,.234,0,16,0,.202);
        H.loop('17422e',0,1.803,0,.402,.011,PI/2,0,.915);
        jacketC(green,.327,.039,(a,x,y)=>y<.354?'f6d998':green);
        sleeveC('f7ebc6',green);
        B.tube('efdcb5',[[0,.36,.319],[0,.544,.337],[0,.725,.295],[.04,.819,.219]],.012);
        B.loop('d1bb8d',0,.794,0,.253,.017,PI/2);
        for(let i=0;i<3;i++)cutsC(B,'ffd059',.035,.52+i*.09,.339-i*.012,.015);
        B.tube(strap,[[-.256,.827,.071],[-.14,.701,.307],[.085,.549,.373],[.242,.427,.31],[.332,.457,.092],[.306,.511,-.188],[-.11,.732,-.284],[-.256,.827,.071]],.032);
        B.box('824225',.245,.402,.346,.344,.266,.148,-.184);
        B.box('a5603b',.252,.439,.439,.356,.13,.049,-.185);
        B.star(gold,.253,.413,.475,.054);
        for(let j=-1;j<=1;j++){
          const x=.221+.083*j,y=.567+j*.022,z=.335-j*.021;
          B.box(ivory,x,y,z,.153,.17,.019,-.308*j);
          if(fineC)for(const s of duo)B.rod('dbb276',[x+.068*s,y+.079-j*.024*s,z+.012],[x,y+.012,z+.012],.005);
          B.star(gold,x,y+.012,z+.023,.021);
        }
        stitchC(B,'d9a46d',[.092,.421,.463],[.415,.36,.463],.004,9);
        break;
      }
      case 62: { // Silk top hat, red-lined tails and arcing cards.
        const black='181526';
        shellC(H,[[1.705,.218,.209,0,.021],[1.72,.422,.367,0,.032],[1.753,.419,.354,0,.037],[1.774,.259,.236,0,.04],[1.863,.261,.237,0,.051],[1.877,.262,.239,0,.055],[2.128,.291,.269,0,.085],[2.149,.304,.274,0,.089],[2.152,.001,.001,0,.09]],black,(a,v)=>v>.34&&v<.59?'c11a40':black);
        jacketC(black,.328,.018);sleeveC(black,snow);
        const cloak=skinGrid(fineC?52:19,fineC?23:8,(u,v)=>{
          const a=(u-.5)*3.45,r=.336+.296*(1-v)**1.23+.032*cos(10*a)*(1-v);
          return [r*sin(a),.151+.669*v+.047*cos(a*4)*(1-v),-r*.75*cos(a)-.074,pigment(Math.abs(a)>1.55?black:'a11332')];
        });
        lay(B,cloak);
        const lining=cloak.clone();
        lining.translate(0,0,-.019);
        lining.setIndex(Array.from(lining.index.array).reverse());lining.computeVertexNormals();lay(B,lining,pigment(black));
        lapelC(black,snow,'514454');
        tieC(snow,'d8d2be');
        for(let i=0;i<3;i++)cutsC(B,black,0,.552+i*.058,.369-i*.007,.012);
        gripC(L,-.446,.489,.239);
        L.rod('613322',[-.411,.344,.223],[-.597,.982,.233],.021);
        L.rod('c5c4be',[-.583,.93,.233],[-.621,1.061,.233],.023);
        L.rod('d8c6ae',[-.389,.264,.222],[-.42,.366,.222],.022);
        for(let j=0;j<(fineC?6:3);j++){
          const a=(j/(fineC?5:2)-.5)*2.279,x=-.442-.355*cos(a),y=.963+.639*sin(a),z=.164+.082*sin(a);
          L.box('e5c89c',x,y,z,.139,.195,.013,-a*.68);
          if(fineC)L.box('6e4360',x,y,z+.009,.124,.176,.005,-a*.68);
          L.star('fff1cf',x,y,z+.017,.044,-a*.68);
        }
        break;
      }
      case 63: {
        jacketC('2c4279',.279,.056);sleeveC(c,snow);
        lapelC('263968',snow,'1c2e57');
        H.rod('fcbd42',[.381,1.765,.129],[.334,1.669,.167],.032,.013);
        H.rod('fcbd42',[.343,1.672,.167],[.425,1.691,.143],.029,.018);
        H.rod('fcbd42',[.414,1.699,.144],[.355,1.577,.224],.025,.004);
        B.box('1d3466',0,.629,.394,.073,.23,.022);
        for(let i=0;i<3;i++) B.box('ffd054',0,.564+i*.062,.407,.075,.021,.013,.539);
        for(const s of duo){
          B.box('203163',s*.211,.435,.28,.126,.019,.032,0,-s*.614);
          cutsC(B,'dba232',0,.423+.054*s,.365,.016);
        }
        B.loop('dfac4a',.184,.561,.306,.059,.006);
        B.star('ffd970',.184,.563,.321,.043);
        gripC(L,-.44,.538,.233,.098);
        L.box(bright('56dfff'),-.506,.735,.242,.254,.323,.021,.26);
        L.box('4cbde8',-.506,.746,.255,.222,.292,.009,.26);
        L.star(white,-.506,.746,.266,.081,.242);
        if(fineC)for(const s of duo)L.star('abfaff',-.506+.072*s,.746-.086*s,.268,.018);
        break;
      }
      case 64: { // Molded safety helmet, rolled plan, utility belt and tabletop island.
        const orange='f38129',steel='31526a';
        const cap=revolve(fineC?56:18,fineC?22:9,(a,u)=>{
          const r=.494*cos(u*1.568);
          return [r*sin(a),1.578+.381*sin(u*1.56),r*.978*cos(a),pigment(orange)];
        },0);
        lay(H,cap);
        H.ball('f88f27',0,1.596,.102,.514,.048,.479,0,16);
        for(const s of duo)H.tube('cc581d',[[s*.129,1.639,.459],[s*.136,1.843,.318],[s*.096,1.953,0],[s*.091,1.832,-.337],[s*.144,1.611,-.45]],.013);
        H.ball('81432d',0,1.734,.443,.094,.092,.031);
        H.star('fff2b4',0,1.734,.478,.067);
        pantsC(steel,'71848c',.145);shoesC(steel,'1b3441','6f9ca5');jacketC('f5f2e6',.29,.028,(a,x,y)=>y<.449?steel:'f4f1ed');
        sleeveC('f5f5e9','cfdeeb');lapelC('d8e4e5','f4f5ef','859ca6');
        B.loop(steel,0,.454,0,.357,.033,PI/2,0,.927);
        B.box('9eaeaf',0,.457,.351,.106,.081,.028);
        B.box('293d4a',0,.458,.368,.073,.042,.019);
        for(const s of duo){
          B.tube(steel,[[s*.216,.805,.116],[s*.179,.684,.287],[s*.179,.48,.31]],.027);
          B.box(steel,s*.292,.371,.187,.121,.16,.123);
          if(fineC){
            B.box('aac4c8',s*.179,.612,.324,.063,.052,.021);
            B.rod(orange,[s*.304,.431,.21],[s*.316,.558,.206],.013);
          }
        }
        B.rod('3b87c9',[-.473,.257,-.327],[.438,1.165,-.394],.091);
        for(const i of [.14,.188,.5,.71,.8,.85,.94]){
          if(!fineC&&i!==.14&&i!==.85)continue;
          const at=k=>[-.473+.911*k,.257+.908*k,-.327-.067*k];
          B.rod(i===.188||i===.8?steel:'99dff6',at(i),at(i+.018),.092);
        }
        gripC(R,.467,.498,.224,.094);
        R.cup('806344',.524,.628,.27,.043,.238,.157);
        R.ball('d8b867',.524,.707,.269,.244,.04,.239);
        for(let j=-1;j<=1;j++){
          const X=.524+j*.105,Y=.831-.036*Math.abs(j);
          R.cup('c5a96f',X,Y,.273,.051,.041,.198-.057*Math.abs(j),0,6);
          R.cup('fff1a9',X,Y+.125-.025*Math.abs(j),.273,.064,.002,.099,0,6);
          if(fineC){
            R.box('6e5037',X,Y,.318,.021,.047,.012);
            R.star(bright('fff5b2'),X,Y+.19-.022*Math.abs(j),.275,j?.016:.031);
          }
        }
        break;
      }
    }
    return;
  }
}

// Pearlescent visor only in the close view. An oblique reflection moves as
// the helmet turns. The eyes remain legible through the center of the dome.
const glass=new T.ShaderMaterial({
  name:'Nebubu / glass',transparent:true,depthWrite:false,
  vertexShader:`
    varying vec3 N;
    void main(){
      N=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
  fragmentShader:`
    varying vec3 N;
    void main(){
      vec3 n=normalize(N);
      float rim=pow(1.-max(0.,n.z),2.28);
      float slash=exp(-dot((n.xy-vec2(-.521,.59))*vec2(6.,8.),(n.xy-vec2(-.521,.59))*vec2(6.,8.)));
      float pin=exp(-dot(n.xy-vec2(-.344,.618),n.xy-vec2(-.344,.618))*616.);
      float arc=smoothstep(.848,.886,length(n.xy))*(1.-smoothstep(.886,.909,length(n.xy)))*smoothstep(.02,.59,n.y);
      vec3 tint=mix(vec3(.446,.799,1.),vec3(1.,.952,.938),slash+pin+arc);
      gl_FragColor=vec4(tint,.026+.61*rim+.726*slash+.92*pin+.48*arc);
      #include <colorspace_fragment>
    }`
});
function visor(head){
  const dome=new T.Mesh(new T.SphereGeometry(1,64,44),glass);
  dome.name='Astro / visor';dome.renderOrder=2;
  dome.scale.set(.634,.662,.618);
  dome.position.set(0,.066,0);
  head.add(dome);
  for(const s of [-1,1]){
    const cup=new T.Mesh(new T.SphereGeometry(1,32,20),glass);
    cup.name='Astro / ear cover';cup.renderOrder=2;
    cup.scale.set(.194,.314,.173);
    cup.rotation.z=-.372*s;cup.position.set(s*.363,.327,-.051);
    head.add(cup);
  }
}
let haloTexture;
function lightGem(tail,tone){
  if(!haloTexture){
    const size=64,pixels=new Uint8Array(size*size*4);
    for(let i=0;i<size*size;i++){
      const r2=((i%size-31.5)/31.5)**2+((Math.floor(i/size)-31.5)/31.5)**2;
      pixels.set([255,255,255,Math.round(255*Math.exp(-5.75*r2)*(1-smooth(r2,.75,1)))],i*4);
    }
    haloTexture=new T.DataTexture(pixels,size,size,T.RGBAFormat);
    haloTexture.magFilter=T.LinearFilter;haloTexture.needsUpdate=true;
  }
  const haze=new T.Sprite(shape('halo'+tone,()=>new T.SpriteMaterial({
    map:haloTexture,color:pigment(tone),blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.68
  })));
  haze.scale.setScalar(.824);
  haze.position.set(-.959,.662,-.548);
  tail.add(haze);
}
const rigs=new WeakMap();
export function makeCat(num=0,detail=false){
  if(!coats[num]) throw new RangeError('Unknown Nebubu id '+num);
  const group=new T.Group();
  group.name='NBB-'+String(num).padStart(2,'0');
  const frame=new T.Group();
  frame.name='Puppet';
  group.add(frame);
  frame.scale.setScalar(catScale[num]);
  const part=(name,origin)=>new Part(name,origin,detail);
  const p=coats[num], H=part('Face',[0,center,0]), E=part('Glints',[0,1.279,0]), S=part('Smile',[0,1.279,0]);
  const B=part('Coat'), A=[-1,1].map(s=>part('Paw '+s,[s*.266,.778,0]));
  const F=[-1,1].map(s=>part('Shoe '+s,[s*.185,.284,0]));
  const TAIL=part('Plume',[0,.4,-.193]);
  features(num,p,H,E,S);
  dress(num,p,H,B,A[0],A[1],F);
  accessories(num,p,H,B,A[0],A[1],F);
  const [fur,,,,,gem]=p;
  const trail=new T.CatmullRomCurve3([[0,.418,-.215],[-.223,.321,-.509],[-.543,.398,-.789],[-.728,.568,-.824],[-.703,.833,-.716],[-.811,1.029,-.722],[-.955,1.062,-.773]].map(vec));
  const count=detail?46:21,radial=detail?22:10;
  const curves=trail.computeFrenetFrames(count,false);
  const fibers=pigment(fur),glint=pigment(gem);
  const fluffy=[9,14,29,37,48].includes(num);
  const tailMesh=skinGrid(radial,count,(a,t)=>{
    const i=Math.round(t*count),v=a*TAU;
    const size=(fluffy?.156:.119)*(.76+.48*sin(PI*t))*(1-.52*smooth(t,.893,1));
    const pos=trail.getPointAt(t);
    pos.addScaledVector(curves.normals[i],cos(v)*size);
    pos.addScaledVector(curves.binormals[i],sin(v)*size);
    return [...pos,fibers.clone().lerp(glint,smooth(t,.782,1)*.629)];
  });
  joinSeam(tailMesh,radial,count);
  pile(TAIL,tailMesh,fluffy?2670:1860,fluffy?.017:.009);
  lay(TAIL,tailMesh);
  const starX=-.959,starY=1.062,starZ=-.773;
  const glow=glint.clone().multiplyScalar(1.74),shade=glint.clone().multiplyScalar(.67);
  // Cut facets catch the key light. The tiny center pin is visible from the back too.
  for(const side of [-1,1]){
    const gemMesh=disk(8,[.001,.197,.616,.828,1],(u,v,r,a)=>{
      const k=Math.round(a*4/PI),m=k%2?.39:1;
      const z=(1-r)*.095,dx=.201*u*m;
      const color=(k+8)%3===0?glow.clone():glint.clone();
      color.lerp(shade,.12+.303*r).lerp(neutral,(1-smooth(r,.123,.622))*.92);
      return [starX+.929*dx-.37*z*side,starY+.208*v*m*side,starZ+.929*z*side+.37*dx,color];
    },2);
    lay(TAIL,gemMesh);
  }
  if([8,10,12,19,21,24,27,32,34,36,38,39,40].includes(num)){
    const paw=[1,2,3,7,41,46].includes(num)?p[3]:fur;
    puff(A[1],paw,.394,.452,.21,.092,.083,.13,-.172);
    puff(A[1],paw,.338,.491,.265,.044,.056,.064);
  }
  const head=H.mesh(frame);
  if(detail&&num===1)visor(head);
  const eyes=E.mesh(head), blink=S.mesh(head);
  eyes.position.sub(head.position); blink.position.sub(head.position);
  // Animate eyelid closure along the face, never by squashing the eye
  // mesh through the head. Only the portrait LOD needs sub-frame blinking.
  if(detail){
    const attr=eyes.geometry.attributes.position;
    const shut=attr.clone();
    for(let i=0;i<attr.count;i++){
      const x=attr.getX(i),y=1.251-.038*(1-((Math.abs(x)-.208)/.127)**2);
      const v=(y-center)/.465,u=Math.sqrt(1-v*v)*(1-.112*v);
      const z=.463*Math.sqrt(Math.max(0,u*u-(x/(num===37?.564:.534))**2));
      shut.setXYZ(i,x,y-1.279,z+.006);
    }
    eyes.geometry.morphAttributes.position=[shut];eyes.updateMorphTargets();
  }
  const tail=TAIL.mesh(frame);
  if(detail)lightGem(tail,gem);
  rigs.set(group,{
    frame,head,eyes,blink,body:B.mesh(frame),tail,detail,grips:[handPose(num,-1),handPose(num,1)],
    arms:A.map(a=>a.mesh(frame)), feet:F.map(f=>f.mesh(frame)), num, scale:catScale[num],
  });
  poseCat(group,0,false,'idle');
  return group;
}

// Items attached to the coat need both paws to stay on the object, even if
// the head turns. Local hand coordinates are measured from the shoulder.
const carries=new Map([
  [2,[.24,.538,.347]], [16,[.253,.49,.321]], [20,[.25,.49,.321]],
  [22,[.255,.487,.313]], [25,[.238,.503,.382]], [29,[.109,.633,.293]],
  [49,[.26,.49,.342]], [51,[.238,.73,.477]], [52,[.192,.493,.345]],
  [55,[.202,.489,.361]], [56,[.253,.474,.354]], [57,[.238,.492,.352]],
  [58,[.261,.476,.354]]
]);
// Limited wrist excursion is particularly important for long and fragile props.
const bothHands=new Set([9,18,21,23,24,33,34,35,42]);
const leftTool=new Set([5,10,11,28,41,43,59,62,63]);
const rightTool=new Set([7,8,12,13,14,19,27,30,31,32,33,36,38,39,40,48,53,54,59,60,64]);
function handPose(num,s){
  const target=carries.get(num);
  if(!target)return null;
  const from=vec([s*.147,-.324,.101]);
  const to=vec([s*(target[0]-.266),target[1]-.778,target[2]]);
  const q=new T.Quaternion().setFromUnitVectors(from.clone().normalize(),to.clone().normalize());
  const offset=to.sub(from.applyQuaternion(q));
  return {q,offset};
}
const smoothstep=T.MathUtils.smoothstep;
export function poseCat(group,t,moving=false,action='idle',live=false,gesture=1){
  const rig=rigs.get(group);
  if(!rig)return;
  const {head,arms,num,grips,frame,feet,scale}=rig;
  const greeting=action==='wave'?gesture:0;
  animatePose(rig,t,moving,action,live,greeting);
  const now=t+num*1.864,breath=sin(now*2.1);
  // A smaller head nod acknowledges a visitor without lifting the prop.
  if(grips[0]||bothHands.has(num)){
    head.rotation.x+=greeting*(.077+.055*sin(now*3.14));
    head.rotation.z-=.053*greeting;
  }
  for(let i=0;i<2;i++){
    const s=i?1:-1,arm=arms[i],grip=grips[i];
    if(grip){
      arm.position.set(.266*s,.778,0).add(grip.offset);
      arm.quaternion.copy(grip.q);
    }else if(bothHands.has(num)||(i?rightTool:leftTool).has(num)){
      const work=action==='work'&&live;
      arm.position.z=0;
      arm.rotation.z=T.MathUtils.clamp(arm.rotation.z*.26,-.115,.115);
      arm.rotation.x=work?-.135+.28*arm.rotation.x:-.057+.033*breath+.055*arm.rotation.x;
    }
  }
  if(num===47&&!moving&&action!=='sleep'&&!live){
    const arabesque=.5+.5*sin(now*1.68);
    arms[0].rotation.set(-.16,0,-.74-.198*arabesque);
    arms[1].rotation.set(-.11,0,.93+.756*arabesque);
    feet[1].rotation.z=.69*arabesque;
    feet[1].position.y+=.076*arabesque;
    frame.rotation.z=.072*(1-arabesque);
    frame.position.y+=scale*.017*arabesque;
  }
  if(live)blendMotion(rig,t,moving?'walk':action);
}
// Cross-fade the outgoing joint transforms, not the incoming time. This
// keeps a held object rigid in the paw while the owner lowers it to walk.
function blendMotion(rig,t,state){
  if(!rig.joints){
    rig.joints=[rig.head,...rig.arms,...rig.feet,rig.tail,rig.frame].map(node=>({
      node,from:node.position.clone(),rot:node.quaternion.clone(),
      last:node.position.clone(),orientation:node.quaternion.clone()
    }));
    rig.lastHeight=rig.fromHeight=rig.frame.scale.y;
    rig.state=state;
    rig.changed=t-1;
  }
  if(state!==rig.state){
    rig.state=state;rig.changed=t;
    rig.fromHeight=rig.lastHeight;
    for(const j of rig.joints){
      j.from.copy(j.last);j.rot.copy(j.orientation);
    }
  }
  const ease=smoothstep(t-rig.changed,0,.232);
  rig.lastHeight=rig.frame.scale.y=T.MathUtils.lerp(rig.fromHeight,rig.frame.scale.y,ease);
  for(const j of rig.joints){
    if(ease<1){
      j.node.position.lerp(j.from,1-ease);
      j.node.quaternion.slerp(j.rot,1-ease);
    }
    j.last.copy(j.node.position);j.orientation.copy(j.node.quaternion);
  }
}
function animatePose(rig,t,moving,action,live,greeting){
  const {frame,head,eyes,blink,arms,feet,tail,num,scale}=rig;
  const sleep=action==='sleep'&&!moving, work=action==='work', dance=action==='dance';
  const now=t+num*1.864;
  const phase=now*(dance?8.5:10.25), pace=sin(phase);
  const breath=sin(now*(sleep?1.55:2.65)), idle=sin(now*1.7);
  const blinkT=(now+1.52)%(3.16+(num%6)*.162);
  const distanceToBlink=Math.min(blinkT,3.16+(num%6)*.162-blinkT);
  const closure=sleep?1:1-smoothstep(distanceToBlink,.039,.136);
  eyes.visible=closure<.885;blink.visible=!eyes.visible;
  if(eyes.morphTargetInfluences)eyes.morphTargetInfluences[0]=closure;
  const rise=moving?.044*pace*pace:dance?.102*pace*pace:sleep?0:.004*(1+breath);
  frame.position.y=scale*rise;
  frame.scale.y=scale*(sleep?.866+.016*breath:1+.005*breath);
  frame.rotation.y=moving?.052*pace:.014*idle;
  frame.rotation.z=sleep?.061:dance?.089*pace:moving?.025*pace:0;
  head.rotation.z=sleep?.103:dance?-.105*pace:.032*idle+.081*greeting;
  head.rotation.x=sleep?.177:work?.085+.057*sin(now*5):moving?.016:-.033+.023*breath;
  head.rotation.y=moving?-.039*pace:.085*sin(now*1.246);
  tail.rotation.x=.085*sin(now*2.08-.3);
  tail.rotation.z=sleep?.253:.108*sin(now*2.47-.51);
  tail.rotation.y=.085*cos(now*1.82);
  const rightGreeting=leftTool.has(num)&&!rightTool.has(num)?1:0;
  for(let j=0;j<2;j++){
    const s=j?1:-1,shoe=feet[j],arm=arms[j];
    const step=moving&&num!==6?pace*s:0,lift=moving&&num!==6?Math.max(0,cos(phase)*s):0;
    shoe.position.y=.284+.096*lift*lift-.057*step*step+(num===6?.041+.014*s:dance?.04*Math.max(0,pace*s):0);
    shoe.position.z=.046*step;
    shoe.rotation.set(-.49*step+.127*lift,0,.016*s*lift);
    const reach=j===rightGreeting?greeting:0;
    const swing=moving?.448*pace*s:work?-.518+.245*sin(now*5+s):-.094+.044*idle;
    arm.position.set(s*.266,.778,.069*reach);
    arm.rotation.x=swing+(-.424-swing)*reach;
    arm.rotation.z=s*((1-reach)*(dance?.519+.353*pace:sleep?-.211:.034*breath)+reach*(1.178+.162*sin(now*6.53)));
  }
  // The static cast and Blender portraits keep their original poses. All live
  // offsets below use joints reset above, including when a resident walks away.
  if(!live || !work || moving || !num)return;
  const slow=now*(1.32+.073*(num%7)), sway=sin(slow), turn=cos(slow);
  const beat=now*(3.62+.179*(num%11)), a=sin(beat), b=cos(beat);
  const tap=(.5+.5*b)**3, rest=(.5-.5*sway)**3;
  let left=.34, right=.34, liftL=0, liftR=0, lean=0;
  head.rotation.x=.11+.034*sway;
  switch(num){
    case 2: // Lean into a turn, hands following opposite sides of the wheel.
      lean=.069*sway; left=.86-.14*turn; right=.86+.14*turn;
      head.rotation.y=.31*sin(slow+.45); head.rotation.z=-lean*.7;
      break;
    case 3: case 34: case 50: // Heavy alternating steps.
      left=.41+.32*a; right=.41-.32*a; lean=.045*a;
      feet[0].position.y+=.06*Math.max(0,a);
      feet[1].position.y+=.06*Math.max(0,-a);
      head.rotation.x=.12+.064*b*b;
      break;
    case 6: // Carve and crouch on the board.
      lean=.082*sway; liftL=.54+.19*turn; liftR=.54-.19*turn;
      left=.16+.23*sway; right=.16-.23*sway;
      frame.scale.y-=scale*.046*sway*sway;
      head.rotation.y=.33*turn; tail.rotation.z=.41*sway;
      break;
    case 9: // A pair of short drum accents and a deeper bow.
      left=.71-.39*tap; right=.72-.41*(.5+.5*a)**3;
      liftL=.19*(1-tap); liftR=.14*(1-a);
      frame.scale.y-=scale*(.034*tap+.042*rest);
      head.rotation.x=.07+.15*tap+.16*rest; lean=.045*sway;
      break;
    case 7: case 11: case 14: case 33: // Wrench, blade, pestle, staff.
      right=.54+.27*b-.16*tap; liftR=.21+.16*a;
      left=.35+.13*a; lean=-.039*a;
      head.rotation.x=.11+.09*tap; head.rotation.y=.16+.07*sway;
      break;
    case 16: case 19: case 24: case 52: // Lift the drink, pause, lower.
      right=.22+.49*rest; left=.38+.27*rest; liftR=.105*turn;
      head.rotation.y=.14+.095*rest; head.rotation.x=.21-.17*rest;
      head.rotation.z=-.077*rest;
      break;
    case 17: case 20: case 25: case 32: // Two paws push and draw back together.
      left=.62+.27*a; right=left+.041*b;
      frame.scale.y-=scale*.026*(1+b);
      head.rotation.x=.19+.068*b;
      break;
    case 18: case 22: case 23: case 40: // Stir with the right paw.
      left=.54+.043*sway; right=.59+.23*a; liftR=.035+.19*b;
      head.rotation.y=.17+.08*b; head.rotation.x=.19+.057*a;
      break;
    case 10: case 13: case 21: case 27: case 43: case 53: // Balance a fragile prop.
      left=.54+.099*turn; right=.22+.071*sway; liftL=.113-.11*sway;
      lean=.029*sway; head.rotation.z=-.075*sway;
      break;
    case 26: case 28: case 29: case 35: case 37: // Slow, buoyant strokes.
      liftL=liftR=.41+.32*turn; left=right=.18+.23*sway;
      frame.position.y+=scale*.044*(1+sway);
      head.rotation.x=-.066+.064*turn; tail.rotation.x=.24*turn;
      break;
    case 4: case 12: case 36: case 38: case 39: case 48: case 62: // Toss and follow a charm.
      right=.48+.27*a; left=.54-.16*a; liftR=.18+.18*b;
      head.rotation.x=.056-.151*sin(beat-.46); head.rotation.y=.18*sway;
      break;
    case 41: case 59: case 64: // Broad brushstroke with smaller corrections.
      right=.58+.19*turn+.071*a; liftR=.19+.24*sway+.057*b;
      left=.43+.073*sway; head.rotation.y=.16+.15*sin(slow-.26);
      head.rotation.z=.087*turn;
      break;
    case 42: // Left deck scratches in double time, right paw rides the mixer.
      left=.71+.18*sin(2*beat); right=.61+.14*a;
      liftL=.112*b; liftR=.087*sway;
      head.rotation.x=.12+.136*tap; lean=.048*a;
      break;
    case 45: case 60: // Look for a subject, steady the camera, click.
      left=.52+.31*rest; right=.47+.38*rest;
      head.rotation.y=.33*turn*(1-rest); head.rotation.z=.099*rest;
      head.rotation.x=.038+.141*rest+.043*rest*tap;
      frame.scale.y-=scale*.03*rest;
      break;
    case 46: // Alternating punches.
      left=.46+.57*(.5+.5*a)**3; right=.46+.57*(.5-.5*a)**3;
      lean=.059*a; head.rotation.y=.124*b; frame.position.y+=scale*.032*b*b;
      break;
    case 47: // Ballet balance with a pointed foot.
      liftL=.94+.46*sway; liftR=.94-.46*sway;
      left=.14+.16*turn; right=.14-.16*turn;
      lean=.061*sway; head.rotation.z=.13*sway;
      feet[1].position.y+=.092*rest; feet[1].position.z+=.13*rest;
      feet[1].rotation.x=.47*rest;
      break;
    case 49: case 51: // Stretch and settle back down.
      liftL=liftR=.08+.89*rest; left=right=.14+.18*rest;
      head.rotation.x=.19-.31*rest; frame.scale.y+=scale*.032*rest;
      break;
    case 56: case 57: case 58: case 63: // Read a line, reach to turn the page.
      left=.61+.04*turn; right=.53+.26*rest;
      head.rotation.x=.246+.028*a-.098*rest;
      head.rotation.y=.162*sway; liftR=.11*rest;
      break;
    case 5: case 44: case 54: // Quick taps and knitting.
      left=.67+.128*sin(beat*1.6); right=.65-.127*sin(beat*1.6+.46);
      head.rotation.x=.19+.047*b; liftL=liftR=-.066+.035*a;
      break;
    case 1: case 8: case 15: case 30: case 31: case 55: case 61: // Scan the horizon and signal.
      head.rotation.y=.35*sway; head.rotation.x=.047-.115*turn;
      left=.29+.27*rest; liftL=.095+.62*rest; right=.33+.12*sway;
      lean=.034*turn;
      break;
  }
  arms[0].rotation.x=-left; arms[1].rotation.x=-right;
  arms[0].rotation.z-=liftL; arms[1].rotation.z+=liftR;
  frame.rotation.z=lean;
}
