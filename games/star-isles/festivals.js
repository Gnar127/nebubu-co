// Eight moving street decorations. Only nearby islands upload transforms.
// Negative colour IDs select the unlit batch for lanterns, stars and neon trim.
import * as T from 'three'
import {islands,shift,sites,TAU,sin,cos} from './routes.js'

const {PI}=Math
const lit=-0xffdb76, pearl=-0xffffdc, cyan=-0x74f8ff, neon=-0xff8ab9, ember=-0xff9355,
  red=0xf84746, peach=0xff979b, gold=0xffbc40, milk=0xfff7db, mint=0x6ce7bd,
  leaf=0x3aa669, blue=0x3199ed, navy=0x213c67, lavender=0xb08bea, cocoa=0x894055
const starlight=[lit,ember,neon,cyan,-0xe2bbff,neon,lit,cyan]
const names=['琥珀环夜航','朱雀桥灯会','钟楼长桌宴','荧潮赶海日','观月许愿夜','星雨街头节','云枕故事会','星屿开卷日']

function paperPlane(){
  // Sharp nose +X, folded keel and flared trailing edges.
  const g=new T.BufferGeometry()
  const p=[.87,.095,0,-.69,.051,.731,-.519,0,.096,-.536,-.346,0,-.519,0,-.096,-.69,.051,-.731]
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]);g.computeVertexNormals()
  return g
}
const parts={
  globe:new T.SphereGeometry(1,8,5),
  fleck:new T.OctahedronGeometry(1),
  box:new T.BoxGeometry(),
  pot:new T.CylinderGeometry(1,.71,1,10),
  tube:new T.CylinderGeometry(1,1,1,9),
  tip:new T.ConeGeometry(1,1,9),
  loop:new T.TorusGeometry(1,.066,4,18),
  slim:new T.TorusGeometry(1,.005,4,68),
  wing:paperPlane()
}
const paint=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide})
const radiant=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide})
const tint=new Map()
const tmp=new T.Object3D(),basis=new T.Object3D()
const seedColor=c=>{
  if(!tint.has(c))tint.set(c,new T.Color(Math.abs(c)))
  return tint.get(c)
}

// Fixed ceilings per shape. Arrays stay on the GPU even as evening adds more instances.
const budgets={globe:172,fleck:448,box:192,pot:48,tube:84,tip:24,loop:56,slim:2,wing:20}
function kit(group){
  const bins=new Map()
  function batch(key,bright){
    const id=key+(bright?'*':'')
    if(!bins.has(id)){
      const obj=new T.InstancedMesh(parts[key],bright?radiant:paint,budgets[key])
      obj.name=id
      obj.frustumCulled=false;obj.instanceMatrix.setUsage(T.DynamicDrawUsage)
      obj.count=0
      group.add(obj);bins.set(id,obj)
    }
    return bins.get(id)
  }
  function place(x,y,z,yaw=0,roll=0,tilt=0,s=1){
    basis.position.set(x,y,z);basis.scale.setScalar(s)
    basis.rotation.set(tilt,yaw,roll,'YXZ')
    basis.updateMatrix()
  }
  function put(shape,c,x,y,z,w,h=w,d=w,roll=0,yaw=0,tilt=0){
    const m=batch(shape,c<0)
    const j=m.count++
    tmp.position.set(x,y,z);tmp.scale.set(w,h,d)
    tmp.rotation.set(tilt,yaw,roll,'YXZ');tmp.updateMatrix()
    tmp.matrix.premultiply(basis.matrix)
    m.setMatrixAt(j,tmp.matrix);m.setColorAt(j,seedColor(c))
  }
  function star(c,x,y,z,s,twist=0){
    put('fleck',c,x,y,z,s,.275*s,.41*s,twist)
    put('fleck',c,x,y,z,.331*s,s*1.21,.326*s,twist)
  }
  function start(){
    for(const m of bins.values())m.count=0
    place(0,0,0)
  }
  function finish(){
    for(const m of bins.values()){
      m.visible=m.count>0
      if(!m.visible)continue
      m.instanceMatrix.needsUpdate=true
      m.instanceColor.needsUpdate=true
    }
  }
  return {place,put,star,start,finish}
}

// Each trail follows the earlier positions of its rocket.
function nightFlight({place,put,star},t,fete){
  for(let j=0;j<(fete?4:2);j++){
    const a=t*(.237+.013*j)+j*PI+(j>1?PI/2:.95)
    const r=j<2?6.85:9.8
    const y=j<2?4.819:7.665
    place(0,0,0)
    for(let l=0;l<17;l++){
      const q=a-.192-l*.025
      const s=.083*(1-l/18)
      put('fleck',l%3===0?lit:cyan,r*sin(q),y+.638*sin(2*q+.521),r*cos(q),s,s,s*1.18)
    }
    place(r*sin(a),y+.638*sin(2*a+.521),r*cos(a),a,.192*cos(2*a+.521),.192*sin(a),j<2?.964:.762)
    const c=j%2?blue:red
    put('tube',milk,.03,0,0,.297,1.076,.297,-PI/2)
    put('tip',c,.776,0,0,.305,.526,.305,-PI/2)
    put('tube',navy,-.505,0,0,.253,.241,.253,-PI/2)
    put('tip',lit,-.841,0,0,.177,.561+.102*sin(17*t),.171,PI/2)
    for(const side of [-1,1]){
      put('globe',navy,.135,0,side*.254,.159,.159,.079)
      put('globe',cyan,.145,.01,side*.28,.123,.111,.087)
      put('box',c,-.344,side*.324,0,.417,.152,.119,side*.39)
    }
  }
  if(fete){
    place(0,6.853,0,.168*t,.15,.23)
    put('slim',lit,0,0,0,5.244,5.244,5.244,0,0,PI/2)
    for(let i=0;i<12;i++){
      const a=i*TAU/12
      star(i%2?pearl:lit,sin(a)*5.244,0,cos(a)*5.244,.199+.042*sin(i*2+t))
    }
  }
}

function lanterns({place,put,star},t,fete){
  for(const s of [-1,1]){
    place(s*(6.6+.787*sin(t*.51+s)),5.81+.391*sin(t*.888+s),-1.613+cos(.354*t+s),.27*s,.206*sin(.9*t+s)-.108*s,.11)
    put('fleck',s<0?red:mint,0,0,0,.703,.929,.071)
    put('box',gold,0,0,.025,1.451,.041,.064)
    put('box',gold,0,0,.017,.056,1.891,.11)
    star(lit,0,.027,.104,.392)
    for(let j=0;j<9;j++){
      const x=.025*j*sin(t*1.885-.58*j+s)
      put('box',gold,x,-.916-j*.161,0,.016,.184,.023,.087*j*cos(t*1.885-.58*j+s))
      if(j%3===1)for(const side of [-1,1])put('fleck',side>0?red:gold,x+side*.085,-.924-j*.161,0,.146,.086,.035,.311*side)
    }
  }
  const count=fete?20:5
  for(let i=0;i<count;i++){
    const a=TAU*i/count+.04*t+.584
    const r=8.71+(i%3)*1.53
    const u=(t*.059+i*.618)%1
    const size=fete?Math.min(1,u*6,(1-u)*6)*(.718+.21*(i%3)):.843
    place(r*sin(a),fete?3.47+6.77*u:4.94+.29*sin(t+i),r*cos(a),a,.093*sin(t*1.13+i),0,size+.001)
    put('globe',i%3===2?lit:ember,0,0,0,.319,.468,.319)
    for(const s of [-1,1])put('tube',red,0,.365*s,0,.237,.067)
    put('tube',gold,0,-.567,0,.043,.292)
    for(const s of [-1,1])star(pearl,0,.043,s*.323,.128)
  }
}

function supper({place,put,star},t,fete){
  // Twin strawberry and lemon hot-air balloons. The baked goods sit in the gondolas.
  for(const s of [-1,1]){
    place(s*(6.26+.673*cos(.26*t+s)),5.158+.362*sin(t*.59+s),1.648*sin(.4*t+s),.192*sin(.53*t+s),.066*cos(t+s),0,s<0?1:.856)
    put('globe',s<0?red:gold,0,.183,0,.842,.946,.842)
    for(let j=0;j<8;j++){
      const a=j*PI/4
      put('globe',j%2===0?milk:s<0?peach:lit,.568*sin(a),.171,.568*cos(a),.353,.868,.353)
      if(j%2===1)put('tube',gold,.285*sin(a),-.88,.285*cos(a),.016,.857)
    }
    put('pot',cocoa,0,-1.359,0,.372,.397)
    put('tube',gold,0,-1.2,0,.38,.09)
    put('globe',milk,0,-1.132,0,.314,.144,.314)
    put('globe',red,0,-.955,0,.132)
    put('globe',milk,0,1.019,0,.339,.174,.339)
    put('globe',red,0,1.242,0,.216)
    put('globe',leaf,.183,1.438,0,.208,.072,.117,.342)
    star(pearl,0,.133,.877,.296)
  }
  place(0,0,0)
  for(let i=0;i<(fete?87:21);i++){
    const q=i*2.398
    const y=3.017+((i*.681+t*.154)%1)*4.428
    const r=5.931+1.901*cos(i*.444)
    put('box',[peach,lit,mint,neon,cyan][i%5],r*sin(q)+.323*sin(.863*t+i),10-y,r*cos(q),.068,.146,.049,i+t*.89,i+.432*t)
  }
  if(!fete)return
  for(let i=0;i<8;i++){
    const a=TAU*i/8+.173*t
    place(sin(a)*7.294,4.572+.314*cos(t*1.2+2*a),cos(a)*7.294,a,.063*sin(t+i),0,.824)
    put('tube',lit,0,-.149,0,.512,.073)
    put('tube',i%2?peach:cocoa,0,.044,0,.327,.302)
    put('tube',milk,0,.232,0,.351,.109)
    put('globe',red,0,.387,0,.116)
    star(pearl,0,.756,0,.128)
  }
}

function tide({place,put,star},t,fete){
  for(let j=0;j<6;j++){
    const a=j*TAU/6+.19
    place(sin(a)*2.72,1.012+.044*sin(1.44*t+j),cos(a)*2.72,a+t*.163,.03)
    put('globe',leaf,0,0,0,.439,.06,.436)
    for(let k=0;k<5;k++)put('globe',k%2?peach:milk,.212*sin(k*TAU/5),.133,.218*cos(k*TAU/5),.134,.124,.126)
    put('globe',lit,0,.184,0,.129)
  }
  for(let j=0;j<(fete?9:4);j++){
    const a=TAU*j/(fete?9:4)+t*.199+.686,r=5.41+.662*sin(1.142*t+j)
    const speed=.665*sin(2.74*a+j)
    place(sin(a)*r,4.148+speed,cos(a)*r,a,.162*cos(a*2.74+j),.128*sin(t*2+j),j<4?.91:.621)
    put('globe',milk,0,0,0,.661,.306,.235)
    put('globe',j%2?gold:red,.217,.099,0,.352,.206,.232)
    put('globe',j%2?gold:red,-.306,.066,0,.131,.217,.23)
    for(const s of [-1,1]){
      put('globe',navy,.421,.091,.155*s,.041)
      put('globe',j%2?gold:red,-.782,.147*s,.094*cos(5*t+j),.263,.117,.107,-.601*s)
    }
  }
  place(0,0,0)
  for(let j=0;j<(fete?46:15);j++){
    const a=2.399*j+.147*t, u=(t*.099+.609*j)%1,r=3.593+sin(a*3.12)
    const s=.055+.126*sin(u*PI)**2
    put('loop',j%3?cyan:pearl,r*cos(a),1.036+5.917*u,r*sin(a),s,s,s,0,.671*sin(j))
  }
  if(fete)for(let j=0;j<16;j++){
    const a=j*TAU/16
    star(j%3===0?pearl:cyan,7.181*sin(a),.124+.127*(1+sin(3*t+2*a)),7.181*cos(a),.143+.067*sin(3*t+2*a))
  }
}


function storybook({put,star},t,c){
  const flutter=.292+.128*sin(t*2.59)
  for(const sign of [-1,1]){
    put('box',c,.366*sign,.065,0,.764,.086,.845,sign*.176)
    put('box',milk,.363*sign,.133,0,.682,.108,.778,sign*.176)
    put('box',pearl,.348*sign,.191,0,.681,.029,.728,flutter*sign)
  }
  put('box',red,.097,.208,.413,.071,.043,.45)
  star(lit,.068,.746,0,.199,.148*sin(t))
}
function spells(b,t,fete){
  const {place,put,star}=b
  for(let j=0;j<4;j++){
    const a=TAU*j/4+t*.117+.931
    place(5.753*sin(a),4.748+.42*cos(t*.96+j),5.753*cos(a),a,.107*sin(1.51*t+j),.278,.964)
    storybook(b,t+j,lavender)
  }
  for(let j=0;j<(fete?16:6);j++){
    const a=TAU*j/(fete?16:6)-t*.232+.421,r=4.543+.692*sin(3.107*j)
    place(r*sin(a),5.995+.622*cos(t*1.16+j*.884),r*cos(a),a+.518*t,.128*sin(t+j),0,.946)
    put('fleck',j%2?lavender:mint,0,0,0,.23,.611,.231)
    put('loop',lit,0,0,0,.293,.293,.3,0,0,PI/2)
    star(j%2?neon:cyan,.11,.193,.131,.104)
  }
  if(fete){
    for(let j=0;j<8;j++){
      const a=j*PI/4-.167*t
      place(8.799*sin(a),4.19+.517*cos(t+j),8.799*cos(a),a,.144*sin(t+j),0,.843)
      put('tube',cyan,0,.097,0,.244,.512)
      put('globe',cyan,0,.313,0,.248,.164,.247)
      put('tube',gold,0,.502,0,.129,.192)
      put('tube',cocoa,0,.647,0,.129,.104)
      for(const s of [-1,1]){
        put('globe',milk,.369*s,.201,0,.284,.119,.087,s*(.55+.41*sin(t*3.482+j)))
        star(pearl,0,.126,.257*s,.152)
      }
    }
  }
}

function street({place,put,star},t,fete){
  const beat=fete?5.236:2.91
  // Blocks grow from the stage, leaving the central walking path open.
  for(let i=0;i<40;i++){
    const a=i*TAU/40, rad=3.068
    const amp=(1+sin(beat*t+i*.739)*.517+cos(12*a-t*beat*.48)*.476)*(fete?.797:.456)
    const y=amp+.118, c=[cyan,neon,lit,pearl,neon][i%5]
    place(rad*sin(a),.141,rad*cos(a),a)
    put('box',navy,0,y*.524,0,.287,y+.103,.223)
    put('box',c,0,y*.54,.121,.241,y,.043)
    put('box',c,0,y+.113,0,.267,.058,.241)
  }
  for(let j=0;j<(fete?11:5);j++){
    const a=j*TAU/(fete?11:5)+.233*t+1.014
    const r=6.093+(j%2)*.424
    place(sin(a)*r,4.641+.403*sin(t*1.63+2*j),cos(a)*r,a+.19,.256*sin(t+j),0,.743+.098*cos(beat*t+j))
    const c=[neon,cyan,lit][j%3]
    for(let k=0;k<2;k++){
      put('globe',c,k*.521-.397,-.24+k*.116,0,.218,.139,.116,.326)
      put('box',c,k*.521-.236,.194+k*.119,0,.086,.866,.087)
    }
    put('box',c,.019,.585,0,.617,.201,.093,.22)
  }
  if(fete){
    for(let j=0;j<14;j++){
      const a=TAU*j/14-t*.217
      place(sin(a)*4.963,6.875+.617*sin(beat*t*.573+j*.981),cos(a)*4.963,a)
      star(j%2?neon:cyan,0,0,0,.22+.091*sin(beat*t+j),a)
    }
  }
}

function blanket(b,t,fete){
  const {place,put,star}=b
  // Two drifting wool clouds tow mobiles. The pendulums have staggered periods.
  for(const side of [-1,1]){
    place(side*(5.71+.763*sin(t*.499+side)),5.415+.421*cos(.69*t+side),.46+1.666*sin(t*.265+side),0,.054*sin(t*.822),0,.975)
    for(let i=0;i<5;i++)put('globe',i%2===0?milk:0xffdcea,(i-2)*.424,.36-.051*(i-2)**2,.104*cos(i),.578,.666-.073*(i-2)**2,.45)
    for(let j=-1;j<=1;j++){
      const w=1.55-.42*Math.abs(j),theta=.173*sin(t*(1.451+.211*j)+j)
      const x=j*.832+w*sin(theta)
      put('tube',lit,(j*.832+x)*.5,-.49*w,0,.015,w,.015,theta)
      star(j===0?lit:neon,x,-w,0,j===0?.321:.205,.177*sin(t+j))
    }
  }
  for(let j=0;j<3;j++){
    const a=j*2.094+.137*t+1.058
    place(7.112*sin(a),4.033+sin(t*.91+j*.827)*.388,7.112*cos(a),a,.236*sin(.857*t+j),0,.69)
    for(let k=0;k<9;k++){
      const v=k*.521+1.063
      put('globe',lit,.542*cos(v),.542*sin(v),0,.091+.172*sin(k*.392))
    }
    star(pearl,.139,.07,0,.173)
  }
  if(fete){
    for(let j=0;j<6;j++){
      const a=j*TAU/6-t*.192
      place(8.136*sin(a),5.119+.319*sin(t+j),8.136*cos(a),a,.072*sin(t+j),.327,.671)
      storybook(b,t+j,lavender)
    }
    place(0,0,0)
    for(let j=0;j<23;j++){
      const a=j*TAU/23+t*.105
      star(j%3?lit:pearl,sin(a)*6.66,7.41+.877*cos(3*a+t*.412),cos(a)*6.66,.092+.081*(1+sin(1.673*t+j)),a)
    }
  }
}

function academy(b,t,fete){
  const {put,place,star}=b
  for(let j=0;j<(fete?8:4);j++){
    const a=j*2.402+t*(j<4?.262:.159)
    const up=j<4?4.628:7.11, r=j<4?6.276:10.38
    const y=up+.439*cos(2*a+j)
    place(sin(a)*r,y,cos(a)*r,a,-.14*sin(2*a+j),.374*cos(t+j),j%2?.878:1.144)
    put('wing',j%2?milk:cyan,0,0,0,1,1,1)
    put('wing',j%2?peach:blue,-.019,.011,0,.784,1.045,.731)
    put('box',gold,-.194,-.042,0,.519,.052,.075)
    if(fete){
      place(0,0,0)
      for(let k=0;k<8;k++){
        const v=a-(.861+.403*k)/r
        const scale=(9-k)*.011
        star(k%2?lit:pearl,sin(v)*r,up+.439*cos(2*v+j),cos(v)*r,scale,k)
      }
    }
  }
  for(const s of [-1,1]){
    place(s*(5.29+.338*cos(.539*t+s)),5.776+.261*cos(.946*t+s),.951,.214*s,.154*sin(t),.376,1.203)
    storybook(b,t+s,navy)
    if(fete){
      put('box',milk,0,1.093,0,.765,.486,.161,.171*s)
      for(const side of [-1,1]){
        put('box',gold,side*.168,1.194+.041*side*s,.089,.462,.039,.061,.626*side+.171*s)
        put('globe',pearl,side*.466,1.241,.01,.301,.074,.126,side*(.31+.422*sin(t*3.66)))
      }
      star(red,0,1.092,.112,.103)
    }
  }
}

const programmes=[nightFlight,lanterns,supper,tide,spells,street,blanket,academy]
export function festivals(scene){
  const bands=islands.slice(0,8).map((o,i)=>{
    const group=new T.Group()
    group.name=names[i];group.position.set(o.x,0,o.z);group.rotation.y=o.a
    group.visible=false;scene.add(group)
    const b=kit(group)
    // Eight homeward paths in local coordinates, one for each resident.
    const paths=sites.filter(s=>s.i===i).map(s=>shift({x:0,z:0},s.angle-o.a,1))
    return {o,i,group,b,paths}
  })
  return function updateFete(t,hour,player){
    const fete=hour>=19&&hour<21, night=hour<5||hour>=18
    for(const {o,i,group,b,paths} of bands){
      const dx=o.x-player.x,dz=o.z-player.z
      group.visible=dx*dx+dz*dz<48*48
      if(!group.visible)continue
      b.start()
      programmes[i](b,t,fete)
      if(night){
        b.place(0,0,0)
        for(let j=0;j<paths.length;j++){
          const q=paths[j]
          for(let k=0;k<(fete?8:2);k++){
            const u=(t*.113+k*.123+j*.348)%1
            const radius=4.67+u*8.55
            const wave=t*1.715+j*.978+k*.395
            const y=fete?3.674+1.651*sin(PI*u)+.273*sin(wave):3.497+.43*sin(wave+u*1.571)
            const size=(.024+.071*sin(wave)**2)*sin(PI*u)
            b.star(k%3===2?pearl:starlight[i],q.x*radius+q.z*.263*sin(wave),y,q.z*radius-q.x*.263*sin(wave),size+.001,.381*cos(wave))
          }
        }
      }
      b.finish()
    }
  }
}


