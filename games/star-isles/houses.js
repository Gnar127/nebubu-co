// The eight neighbourhoods. Local front +Z, one metre per unit.
// Bake the little components into two coloured meshes per address, not one draw per tile.
import * as THREE from 'three'

const PI = Math.PI, TAU = PI * 2, { sin, cos } = Math
const porcelain=0xfff7dc, vanilla=0xffe3a6, gold=0xffbe4a, honey=0xdb863a, biscuit=0xb26b40,
  dark=0x483345, beam=0x824443, red=0xe94b46, berry=0xbe3156, pink=0xff93ab, rose=0xffc0af,
  coral=0xf77a50, navy=0x283b69, blue=0x4369b5, ice=0x95deff, sky=0x4cbaf1, plum=0x5b3c7c, lilac=0xaf88eb,
  kelp=0x226363, leaf=0x41a570, sprout=0x9bdc64, mint=0x81e0bf, steel=0x486080,
  lit=-0xffd474, glow=-0xfff4af, neon=-0x69efff, candy=-0xff7293
const tealClock=0x2e777d
const enamel=new THREE.MeshStandardMaterial({name:'Enamel',vertexColors:true,roughness:.78,metalness:.025})
const light=new THREE.MeshStandardMaterial({name:'Lamplight',vertexColors:true,roughness:.48,emissive:0xffd58c,emissiveIntensity:.38})
const palette=new Map(), shapes=new Map()
function form(key,fn){
  if(!shapes.has(key))shapes.set(key,fn())
  return shapes.get(key)
}
const cube=new THREE.BoxGeometry()
const ball=form('pearl',()=>new THREE.SphereGeometry(1,10,6))
const disk=form('disc',()=>new THREE.SphereGeometry(1,18,9))
const bead=form('seed',()=>new THREE.SphereGeometry(1,7,4))

// Flat extruded outline, oriented along Z. Circle-like outlines are wound counter-clockwise.
function relief(points){
  const pos=[],idx=[],n=points.length
  for(const z of [.5,-.5])for(const [x,y] of points)pos.push(x,y,z)
  pos.push(0,0,.5,0,0,-.5)
  for(let i=0;i<n;i++){
    const j=(i+1)%n, a=pos.length/3
    idx.push(2*n,i,j,2*n+1,n+j,n+i)
    for(const v of [i,n+i,n+j,j])pos.push(pos[v*3],pos[v*3+1],pos[v*3+2])
    idx.push(a,a+1,a+2,a,a+2,a+3)
  }
  const g=new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
  g.setIndex(idx);g.computeVertexNormals()
  return g
}
const spark=relief(Array.from({length:8},(_,i)=>[cos(i*PI/4)*(i%2?.35:1),sin(i*PI/4)*(i%2?.4:1.15)]))

function shop(name){
  const groups=[0,1].map(()=>({pos:[],col:[],norm:[],idx:[]}))
  const mat=new THREE.Matrix4(), basis=new THREE.Matrix4(), norm=new THREE.Matrix3()
  const spin=new THREE.Quaternion(), rotation=new THREE.Euler(), v=new THREE.Vector3(), scale=new THREE.Vector3(), up=new THREE.Vector3(0,1,0)
  function part(geo,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    if(!palette.has(c))palette.set(c,new THREE.Color(Math.abs(c)))
    const color=palette.get(c), target=groups[c<0?1:0], start=target.pos.length/3
    if(typeof rx==='number')spin.setFromEuler(rotation.set(rx,ry,rz))
    else spin.copy(rx)
    mat.compose(v.set(x,y,z),spin,scale.set(w,h,d)).premultiply(basis)
    norm.getNormalMatrix(mat)
    const {position,normal}=geo.attributes
    for(let i=0;i<position.count;i++){
      v.fromBufferAttribute(position,i).applyMatrix4(mat)
      target.pos.push(v.x,v.y,v.z)
      v.fromBufferAttribute(normal,i).applyNormalMatrix(norm)
      target.norm.push(v.x,v.y,v.z); target.col.push(color.r,color.g,color.b)
    }
    for(const i of geo.index.array)target.idx.push(start+i)
  }
  function local(x,y,z,fn,ry=0,s=1,rz=0,rx=0){
    const before=basis.clone()
    basis.multiply(mat.compose(v.set(x,y,z),spin.setFromEuler(rotation.set(rx,ry,rz)),scale.setScalar(s)))
    fn();basis.copy(before)
  }
  function box(c,x,y,z,w,h,d,rz=0,ry=0,rx=0){part(cube,c,x,y,z,w,h,d,rx,ry,rz)}
  function oval(c,x,y,z,w,h=w,d=w,rz=0,ry=0,rx=0){
    part(Math.max(w,h,d)>.85 ? disk : Math.max(w,h,d)<.121 ? bead : ball,c,x,y,z,w,h,d,rx,ry,rz)
  }
  function rect(c,x,y,z,w,h,d,r=.15,rz=0,ry=0,rx=0){
    r=Math.min(r,w/2-.0001,h/2-.0001)
    const geom=form('round'+[w,h,r].join('/'),()=>{
      const points=[]
      for(let j=0;j<4;j++)for(let i=0;i<=3;i++){
        const a=(j+i/3)*PI/2
        points.push(([(j===0||j===3?1:-1)*(w*.5-r)+r*cos(a),(j<2?1:-1)*(h*.5-r)+r*sin(a)]))
      }
      return relief(points)
    })
    part(geom,c,x,y,z,1,1,d,rx,ry,rz)
  }
  function star(c,x,y,z,r,rz=0,ry=0,rx=0){part(spark,c,x,y,z,r,r,r*.27,rx,ry,rz)}
  function pipe(c,x,y,z,r,h,t=r,n=12,rz=0,ry=0,rx=0){
    const ratio=+(t/r).toFixed(4)
    part(form('pipe'+[n,ratio],()=>new THREE.CylinderGeometry(ratio,1,1,n)),c,x,y,z,r,h,r,rx,ry,rz)
  }
  function rim(c,x,y,z,r,t,rz=0,ry=0,rx=0){
    const ratio=+(t/r).toFixed(3)
    part(form('ring'+ratio,()=>new THREE.TorusGeometry(1,ratio,5,18)),c,x,y,z,r,r,r,rx,ry,rz)
  }
  function stick(c,x,y,z,X,Y,Z,r=.036,n=7){
    v.set(X-x,Y-y,Z-z);const len=v.length()
    spin.setFromUnitVectors(up,v.normalize())
    const geom=form('stick'+n,()=>new THREE.CylinderGeometry(1,1,1,n))
    part(geom,c,(x+X)/2,(y+Y)/2,(z+Z)/2,r,len,r,spin)
  }
  function build(){
    const root=new THREE.Group()
    root.name=name
    groups.forEach(({pos,col,norm,idx},i)=>{
      if(!idx.length)return
      const geo=new THREE.BufferGeometry()
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
      geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3))
      geo.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3))
      geo.setIndex(idx);geo.computeBoundingSphere()
      const mesh=new THREE.Mesh(geo,i?light:enamel)
      mesh.name=name+(i?' • lights':' • shell')
      mesh.castShadow=mesh.receiveShadow=!i
      root.add(mesh)
    })
    return root
  }
  return {local,box,rect,oval,pipe,rim,stick,star,build}
}

function clock(b,c){
  const {oval,rim,box}=b
  oval(porcelain,0,0,0,.51,.51,.11)
  rim(c,0,0,.055,.49,.064)
  for(let i=0;i<12;i++)box(honey,.37*sin(i*PI/6),.37*cos(i*PI/6),.13,.043,i%3?.06:.11,.04,-i*PI/6)
  box(navy,-.085,.074,.161,.226,.055,.054,-.73)
  box(navy,.123,.107,.164,.33,.048,.05,.72)
  oval(c,0,0,.2,.056)
}

function lamp(b,x,y,z,c=red,h=1){
  b.local(x,y,z,()=>{
    b.oval(c,0,0,0,.214,.273,.214)
    for(const s of [-1,1])b.pipe(gold,0,s*.233,0,.119,.067)
    b.pipe(gold,0,-.335,0,.04,.137)
    b.star(glow,0,0,.207,.079)
  },0,h)
}

function flower(b,x,y,z,s,c=pink){
  b.local(x,y,z,()=>{
    for(let j=0;j<6;j++){
      const t=j*PI/3
      b.oval(c,.23*cos(t),.23*sin(t),0,.224,.133,.136,t)
    }
    b.oval(gold,0,0,.114,.187,.187,.094)
  },0,s)
}

function rocket(b,accent){
  const {oval,pipe,box,star,rim}=b
  pipe(porcelain,0,0,0,.279,.71,.267)
  pipe(accent,0,.481,0,.276,.34,.044)
  oval(accent,0,.619,0,.062,.094,.062)
  pipe(navy,0,-.365,0,.205,.172,.165)
  pipe(gold,0,-.457,0,.219,.039)
  for(const s of [-1,1])box(accent,s*.298,-.222,0,.132,.377,.112,.34*s)
  oval(navy,0,.076,.246,.136,.136,.066)
  rim(gold,0,.076,.28,.136,.024)
  star(neon,0,.076,.31,.079)
}

function clouds(b,c=porcelain){
  b.oval(c,-.296,-.084,.04,.327,.232,.289)
  b.oval(c,.271,-.09,.031,.34,.245,.316)
  b.oval(c,0,.047,0,.36,.345,.375)
}

function mug(b,c,handle=true){
  b.pipe(c,0,-.026,0,.291,.596,.416,16)
  b.rim(vanilla,0,.265,0,.406,.032,0,0,PI/2)
  b.pipe(dark,0,.275,0,.38,.016)
  if(handle)b.rim(c,.38,.006,.016,.179,.05)
  b.star(gold,0,-.04,.355,.132)
}

function fish(b,c){
  b.oval(c,0,0,0,.459,.29,.233)
  b.pipe(c,-.469,0,0,.25,.36,.044,3,-PI/2)
  b.oval(navy,.24,.06,.203,.053)
  b.oval(red,.094,.228,0,.16,.073,.147)
  b.oval(red,-.18,-.042,.186,.103,.073,.041)
}

function leafPair(b,x,y,z,s){
  for(const side of [-1,1])b.oval(side<0?leaf:sprout,x+side*.209*s,y+.08*s,z,.256*s,.113*s,.146*s,side*.5)
}

function parcel(b,c){
  b.box(porcelain,0,0,0,1,.625,.256)
  for(const s of [-1,1]){
    b.stick(c,0,-.072,.165,s*.49,.282,.165,.024)
    b.stick(c,s*.144,.037,.14,s*.49,-.271,.14,.023)
  }
  b.star(red,0,-.051,.217,.134)
}

function signature(b,num,accent){
  const {local,box,rect,pipe,oval,stick,rim,star}=b
  const both=fn=>{for(const s of [-1,1])fn(s)}
  switch(num){
    case 1: rocket(b,coral);break
    case 2:
      both(s=>local(s*.228,.033,0,()=>{
        box(dark,0,0,0,.435,.821,.064)
        for(let i=0;i<4;i++)for(let j=0;j<2;j++)if((i+j)%2)box(porcelain,(j-.5)*.214,(i-1.5)*.204,.044,.211,.201,.044)
        box(gold,-s*.213,-.083,0,.042,1.062,.063)
      },0,1,-.49*s))
      break
    case 3:
      rect(steel,0,0,0,.95,.742,.453,.183)
      rect(navy,0,.058,.235,.792,.342,.065,.143)
      both(s=>{rect(neon,s*.2,.079,.287,.204,.089,.021,.042);box(sky,s*.494,0,0,.137,.264,.305)})
      stick(steel,0,.213,0,0,.639,0,.041);oval(red,0,.65,0,.088);break
    case 4:
      oval(0x271e45,0,0,0,.389)
      rim(-0xd796ff,0,0,0,.55,.065,.39,0,1.162)
      rim(lilac,0,0,0,.648,.021,.39,0,1.162);break
    case 5:
      rect(berry,0,0,0,1.286,.744,.29,.296)
      rect(navy,0,0,.137,.605,.55,.06,.067)
      box(neon,-.071,.023,.173,.201,.21,.048)
      box(neon,.045,-.095,.173,.201,.067,.048)
      box(porcelain,-.441,0,.187,.246,.086,.064);box(porcelain,-.441,0,.187,.085,.248,.064)
      oval(gold,.401,-.05,.172,.067);oval(ice,.524,.051,.171,.072);break
    case 6:
      local(0,0,0,()=>{
        rect(blue,0,0,0,1.295,.23,.415,.114)
        box(neon,0,0,.22,1.134,.046,.031)
        both(s=>{oval(gold,s*.411,-.157,.11,.11);oval(gold,s*.411,-.157,-.11,.11)})
        star(gold,0,.176,.228,.187)
      },0,1,.414)
      break
    case 7:
      rim(gold,0,0,0,.358,.122)
      for(let i=0;i<9;i++)box(honey,.474*cos(i*TAU/9),.474*sin(i*TAU/9),0,.223,.145,.165,i*TAU/9)
      star(neon,0,0,.141,.198);break
    case 8:
      local(-.04,.05,0,()=>{
        pipe(ice,0,0,0,.196,.36,.577)
        pipe(navy,0,.178,0,.538,.023)
        rim(neon,0,.205,0,.539,.04,0,0,PI/2)
        pipe(gold,0,.298,0,.043,.48)
        oval(red,0,.543,0,.109)
      },0,1,-.55,.532);break
    case 9:
      oval(red,0,-.021,0,.534,.431,.305)
      both(s=>{oval(gold,s*.239,.088,.22,.253);oval(porcelain,s*.239,.089,.299,.188);oval(dark,s*.214,.084,.443,.10)})
      oval(rose,0,-.142,.357,.097)
      oval(porcelain,0,-.31,.245,.303,.113,.089)
      star(gold,0,.365,.307,.182);break
    case 10:
      oval(porcelain,0,-.127,0,.391,.378,.391)
      pipe(porcelain,0,.275,0,.239,.423,.123);pipe(blue,0,.492,0,.228,.07)
      rim(blue,0,-.259,0,.358,.042,0,0,PI/2)
      star(blue,0,-.093,.387,.173);break
    case 11: case 34:
      both(s=>local(0,0,s*.076,()=>{
        box(gold,0,-.249,0,.537,.083,.123);box(beam,0,-.431,0,.107,.41,.114)
        box(ice,0,.165,0,.146,.742,.102)
        pipe(porcelain,0,.579,0,.112,.205,.009,4)
      },0,1,s*.785))
      if(num===34){oval(kelp,0,-.034,.176,.374,.428,.147);star(gold,0,0,.332,.224)}
      break
    case 12:
      oval(gold,0,0,0,.341)
      pipe(honey,0,-.162,0,.326,.382,.624,8)
      both(s=>oval(gold,s*.406,.023,0,.272,.127,.29,s*.502));break
    case 13: lamp(b,0,0,0,red,1.72);break
    case 14: case 49:
      oval(gold,0,0,0,.467,.467,.137)
      if(num===14){
        oval(porcelain,0,-.136,.14,.283,.224,.104)
        both(s=>{oval(porcelain,s*.093,.128,.138,.085,.257,.077,-.172*s);oval(dark,s*.107,-.105,.235,.029)})
      }else{oval(plum,.129,.143,.085,.371,.362,.117);star(glow,.309,.156,.255,.184)}
      break
    case 15:fish(b,porcelain);break
    case 16:
      oval(mint,0,-.043,0,.431,.36,.359)
      rim(leaf,-.366,.015,0,.209,.061)
      pipe(mint,.411,.058,0,.14,.462,.094,10,-.727)
      oval(kelp,0,.276,0,.306,.074,.306);oval(gold,0,.361,0,.081)
      star(porcelain,0,-.068,.353,.143);break
    case 17:
      oval(red,0,0,0,.439,.452,.392)
      pipe(red,0,-.292,0,.086,.5,.394)
      for(let k=0;k<6;k++)oval(vanilla,.194*((k%3)-1)+.047*(k%2),.14-.278*Math.floor(k/3),.369,.029,.041,.039)
      leafPair(b,0,.423,0,1);break
    case 18:
      pipe(gold,0,-.039,0,.547,.603,.382,18);pipe(beam,0,.282,0,.417,.11,.39,18)
      oval(porcelain,0,.353,0,.193,.107,.187);oval(red,.047,.479,0,.116);break
    case 19:case 24:
      pipe(num===19?ice:lilac,0,-.092,0,.279,.795,.354,16)
      oval(porcelain,0,.312,0,.388,.149,.372)
      pipe(num===19?red:dark,.167,.44,0,.05,.591,.05,9,-.364)
      if(num===19){oval(gold,-.213,.331,.22,.236,.236,.067);star(glow,-.213,.332,.289,.143)}
      else for(let j=0;j<5;j++)oval(dark,.218*cos(j*2.27),-.31+.067*sin(j*2.27),.263,.059)
      break
    case 20:
      pipe(red,0,-.165,0,.29,.455,.567,20)
      rim(vanilla,0,.078,0,.523,.053,0,0,PI/2)
      oval(gold,0,.08,0,.451,.135,.409)
      oval(porcelain,-.138,.206,.135,.183,.202,.086);oval(gold,-.139,.19,.229,.114,.126,.048)
      for(let i=0;i<2;i++)box(beam,.234+i*.126,.351,0,.056,.764,.056,-.432-i*.112)
      break
    case 21:case 52:
      mug(b,num===21?beam:rose)
      for(let j=0;j<3;j++)oval(porcelain,(j-1)*.185,.352,.026,.112,.095,.108)
      break
    case 22:
      rect(honey,0,0,0,.905,.81,.293,.115)
      for(let j=0;j<4;j++){box(gold,(j-1.5)*.246,0,.15,.068,.812,.048);box(gold,0,(j-1.5)*.217,.154,.901,.068,.046)}
      box(vanilla,.141,.113,.19,.245,.244,.062,.223);break
    case 23:
      rect(porcelain,0,-.092,0,.971,.669,.412,.296)
      oval(porcelain,0,.16,0,.358,.341,.238)
      box(kelp,0,-.226,.207,.378,.425,.051);break
    case 25:
      pipe(honey,0,-.206,0,.226,.446,.32)
      pipe(biscuit,0,.032,0,.361,.105)
      pipe(leaf,0,.223,0,.049,.353)
      leafPair(b,0,.276,0,1.11);break
    case 26:case 43:
      oval(num===26?ice:gold,0,.087,0,.54,.361,.541)
      if(num===26)for(let i=-2;i<3;i++)pipe(i%2?sky:neon,i*.171,-.278,0,.048,.542+(i%2)*.116,.048,7,-i*.127)
      else{pipe(blue,0,-.118,0,.049,.832);oval(blue,0,.498,0,.061);rim(blue,.101,-.5,0,.109,.045)}
      break
    case 27:
      oval(vanilla,0,-.241,0,.23,.356,.211)
      oval(red,0,.155,0,.569,.348,.563)
      for(let j=-1;j<=1;j++)oval(porcelain,j*.281,.213-j*j*.096,.457-j*j*.036,.102)
      break
    case 28:
      rim(red,0,0,0,.396,.13)
      for(let j=0;j<4;j++)box(porcelain,.394*cos(j*PI/2),.394*sin(j*PI/2),0,.274,.133,.258,j*PI/2)
      break
    case 29: clouds(b);star(gold,.355,.281,.073,.201);break
    case 30:
      for(let j=0;j<6;j++){
        const t=j*PI/3
        box(neon,.237*cos(t),.237*sin(t),0,.631,.081,.081,t)
        box(ice,.345*cos(t),.345*sin(t),0,.17,.176,.136,t+PI/4)
      }
      break
    case 31:
      oval(leaf,0,0,0,.207,.519,.22)
      both(s=>{oval(leaf,s*.192,-.074,0,.276,.099,.115);oval(leaf,s*.393,.071,0,.097,.246,.117)})
      flower(b,.043,.489,.076,.423);break
    case 32:
      flower(b,0,0,0,1.244,gold)
      oval(beam,0,0,.168,.23,.23,.138);break
    case 33:
      rim(gold,0,.039,0,.461,.056)
      star(neon,0,.047,.037,.36);oval(lilac,.391,.325,.119,.099);break
    case 35:case 62:
      pipe(navy,0,.056,0,.325,.663,.399)
      pipe(berry,0,-.171,0,.357,.154,.376);pipe(dark,0,-.309,0,.551,.091)
      if(num===35)star(glow,0,.071,.378,.176)
      else both(s=>oval(porcelain,s*.159,.501,0,.109,.229,.138,-.293*s))
      break
    case 36:
      for(let j=-1;j<2;j++)local(.273*j,.053-j*j*.111,-j*j*.096,()=>{
        rect(gold,0,0,0,.468,.739,.067,.039)
        box(berry,0,0,.047,.389,.647,.043)
        star(glow,0,0,.087,.18)
      },0,1,-.39*j);break
    case 37:
      both(s=>{for(let i=0;i<3;i++)oval(porcelain,(.246+.038*i)*s,.133-i*.116,0,.381-.035*i,.078,.115,s*(.678-i*.208))})
      star(gold,0,0,.148,.249);rim(gold,0,.465,0,.211,.034,0,0,PI/2);break
    case 38:
      local(0,0,0,()=>{
        rect(red,0,0,0,.815,.809,.584,.114)
        for(let i=0;i<5;i++)oval(porcelain,(i===4?0:i%2-.5)*.477,(i===4?0:Math.floor(i/2)-.5)*.477,.297,.059)
      },-.312,1,.321,.15);break
    case 39:
      pipe(lilac,0,-.167,0,.005,.798,.454,5);pipe(neon,0,.371,0,.454,.289,.211,5);break
    case 40:
      oval(0x65e49c,0,-.116,0,.414,.414,.398)
      pipe(mint,0,.396,0,.177,.379,.159);pipe(gold,0,.538,0,.242,.108)
      pipe(biscuit,0,.652,0,.137,.142);star(glow,0,-.11,.406,.181);break
    case 41:
      for(let j=-1;j<2;j++)local(j*.298,.044-.106*j*j,-.156*j*j,()=>{
        pipe([pink,sprout,gold][j+1],0,-.094,0,.169,.731)
        pipe(steel,0,.312,0,.166,.116,.079)
        pipe(dark,0,.417,0,.063,.114)
      },0,1,-j*.286);break
    case 42:
      oval(navy,0,0,0,.523,.523,.087)
      for(const r of [.272,.344,.414])rim(steel,0,0,.069,r,.012)
      oval(candy,0,0,.116,.157,.157,.039)
      box(gold,.339,.13,.148,.047,.497,.038,-.356);break
    case 44:
      oval(rose,0,0,0,.435)
      for(let j=-1;j<2;j++)rim(red,0,0,0,.44,.025,-.597,.388*j,.366)
      both(s=>{box(honey,s*.215,.177,0,.044,1.02,.059,-s*.455);oval(gold,s*.433,.624,0,.068)})
      break
    case 45:
      rect(blue,0,0,0,1.039,.711,.431,.098);box(navy,0,.389,0,.411,.178,.304)
      oval(navy,0,0,.273,.275,.275,.165);rim(gold,0,0,.337,.249,.037)
      oval(neon,.089,.123,.431,.055);box(porcelain,.375,.211,.221,.125,.081,.063);break
    case 46:
      both(s=>local(s*.242,.063,0,()=>{
        oval(red,0,.127,0,.267,.287,.231);oval(red,-.184,-.041,.134,.112,.157,.12)
        box(red,0,-.168,0,.336,.341,.359)
        box(porcelain,0,-.287,0,.384,.132,.378)
      },0,1,-s*.281));break
    case 47:
      both(s=>{oval(pink,s*.229,.142,0,.351,.213,.165,s*.452);box(berry,s*.129,-.195,0,.151,.578,.112,.43*s)})
      oval(gold,0,0,.084,.149);break
    case 48:
      for(const [x,y,r,c] of [[-.21,-.061,.356,lilac],[.245,.18,.298,pink],[.254,-.244,.207,ice]]){
        oval(c,x,y,0,r);oval(glow,x-r*.288,y+r*.42,r*.851,.052)
      } break
    case 50:
      oval(leaf,-.113,0,0,.439,.296,.204)
      oval(mint,.22,.115,.016,.321,.236,.207);oval(navy,.25,.175,.22,.042)
      for(let j=0;j<3;j++)pipe(sprout,-.436+j*.164,.317,0,.108,.266,.008,5)
      break
    case 51:
      box(honey,0,-.048,0,.863,.645,.627);box(vanilla,0,-.047,.318,.153,.648,.039)
      both(s=>box(biscuit,s*.427,.342,0,.428,.056,.633,-s*.359));star(glow,0,0,.368,.217);break
    case 53:
      oval(gold,0,-.137,0,.483,.297,.297);oval(gold,.219,.189,0,.275)
      oval(coral,.485,.125,.068,.193,.084,.127);oval(dark,.26,.248,.25,.033)
      oval(vanilla,-.146,-.115,.263,.209,.121,.078,.12);break
    case 54:
      clock(b,red)
      both(s=>oval(coral,s*.355,.41,0,.218,.113,.12,-.54*s))
      break
    case 55:
      rect(leaf,0,0,0,.917,.749,.521,.223);box(dark,0,.117,.286,.529,.056,.042)
      local(0,-.104,.287,()=>parcel(b,honey),0,.393)
      break
    case 56:
      pipe(gold,0,-.333,0,.261,.08,.258)
      pipe(beam,0,-.058,0,.037,.495);pipe(lit,0,.249,0,.389,.393,.195)
      oval(vanilla,0,.478,0,.073);break
    case 57:
      for(let i=0;i<3;i++)pipe(gold,(i-1)*.329,-.247+i*.116,0,.166,.383+.229*i)
      stick(sprout,-.537,.071,.153,.511,.522,.153,.057)
      star(glow,.466,.517,.17,.147);break
    case 58:
      rect(leaf,0,0,0,.748,.961,.346,.085)
      box(vanilla,-.258,0,.175,.04,.91,.025);box(gold,.241,.09,.184,.075,.779,.046)
      star(gold,-.024,0,.229,.175);break
    case 59:
      oval(biscuit,0,0,0,.543,.383,.123,.483)
      for(let j=0;j<5;j++)oval([red,gold,leaf,sky,pink][j],.363*cos(j*TAU/5),.229*sin(j*TAU/5),.123,.083)
      box(beam,.127,.017,.215,.069,1.117,.056,-.721);oval(neon,.51,.467,.217,.087,.159,.092,-.715);break
    case 60:
      oval(ice,-.14,.126,0,.352,.352,.079);rim(honey,-.14,.126,0,.364,.041)
      box(dark,.296,-.342,0,.119,.584,.107,.72);star(glow,-.193,.134,.085,.153);break
    case 61: parcel(b,red);break
    case 63:
      both(s=>{box(blue,s*.292,0,0,.568,.793,.151,-s*.156);box(porcelain,s*.261,.032,.097,.512,.757,.081,-s*.156)})
      star(gold,0,.061,.163,.159);break
    case 64:
      oval(coral,0,.059,0,.463,.409,.454)
      oval(gold,0,-.127,.042,.541,.084,.557)
      box(gold,0,.233,.05,.071,.536,.425)
      star(glow,0,.076,.485,.143);break
    default:star(accent,0,0,0,.531)
  }
}

// Canopies, bay windows and gardens are modelled on all sides because there is no fixed camera.
function sash(b,x,y,z,w,h,paint,frame=beam,curved=false){
  const {box,rect}=b
  const r=curved?w/2:.096
  rect(frame,x,y,z,w+.176,h+.168,.123,r)
  rect(paint,x,y,z+.068,w,h,.065,r*.86)
  box(porcelain,x,y,z+.107,w-.017,.048,.049)
  box(porcelain,x,y,z+.107,.053,h-.016,.049)
  rect(frame,x,y-h*.5-.086,z+.021,w+.282,.11,.236,.039)
}

function roundWindow(b,x,y,z,r,c,frame=beam){
  b.oval(c,x,y,z,r,r,.092)
  b.rim(frame,x,y,z+.029,r,.058)
  b.star(glow,x,y,z+.112,r*.506)
}

function bed(b,x,y,z,w,c,m){
  b.box(m,x,y,z,w,.227,.309)
  b.box(honey,x,y+.102,z,w+.053,.057,.34)
  for(let i=-1;i<2;i++){
    const px=x+i*w*.318
    b.oval(i%2?sprout:leaf,px,y+.197,z,.192,.148,.168,i*.39)
    b.oval(i%2?c:gold,px,y+.264,z+.105,.085)
    b.oval(i%2?porcelain:pink,px+.092,y+.222,z+.125,.066)
  }
}

function awning(b,x,y,z,w,c,m=porcelain,n=9,length=.445){
  b.local(x,y,z,()=>{
    const dx=w/n
    for(let j=0;j<n;j++){
      const a=dx*(j-(n-1)/2),shade=j%2?m:c
      b.box(shade,a,.072,0,dx+.003,.093,length,0,0,.321)
      b.oval(shade,a,0,length*.473,dx*.505,.128,.065)
    }
  })
}

function chimney(b,x,y,z,c=beam,top=honey,sz=1){
  b.local(x,y,z,()=>{
    b.rect(c,0,0,0,.471,1.204,.433,.021)
    for(const j of [-1,0,1])b.box(top,0,.292+j*.161,0,.484,.066,.462)
    b.box(top,0,.608,0,.589,.151,.584)
    b.box(dark,0,.686,0,.419,.022,.398)
  },0,sz)
}

// Outward-rising eaves made from a bank of beams. Concave roof with ceramic ridge caps.
function pavilion(b,w,d,y,h,c,m){
  const {local,box,pipe,oval,stick}=b
  box(c,0,y-.045,0,w*.888,.171,d*.86)
  for(const side of [-1,1]){
    local(0,y,0,()=>{
      box(m,0,-.091,d*.421,w*.955,.126,.192)
      const h0=h*.906,run=d*.461
      const profile=[[0,1],[.32,.38],[.75,.058],[1,.004]]
      for(let i=0;i<3;i++){
        const [a,u]=profile[i],[e,f]=profile[i+1]
        const l=Math.hypot((e-a)*run,(u-f)*h0), pitch=Math.atan2((u-f)*h0,(e-a)*run)
        const py=(u+f)*.5*h0,pz=(e+a)*.5*run
        box(c,0,py,pz,w,.119,l+.075,0,0,pitch)
        for(let j=-6;j<=6;j++){
          const x=j*w*.0795
          stick(Math.abs(j)===6?m:c,x,h0*u+.056,run*a,x,h0*f+.056,run*e,.036)
          if(i===2)oval(j%3===0?m:c,x,h0*f+.018,run*e+.041,.069)
        }
      }
      for(const s of [-1,1]){
        stick(m,s*w*.471,.048,run*.891,s*w*.511,.293,run*1.062,.076)
        oval(m,s*w*.511,.303,run*1.062,.091)
      }
    },side>0?0:PI)
  }
  stick(m,-w*.5,y+h*.951,0,w*.5,y+h*.951,0,.089,8)
  for(const s of [-1,1])stick(m,s*w*.391,y+h*.933,0,s*w*.501,y+h*1.135,0,.087)
  // Closed triangular gables with a bright ridge.
  box(c,0,y+h*.176,0,w*.914,h*.341,d*.338)
  box(c,0,y+h*.447,0,w*.916,h*.431,d*.15)
  pipe(m,0,y+h,0,.124,.248,.065,8)
}

function gable(b,w,d,y,h,c,m,alternate){
  const {box,stick}=b
  const slope=Math.atan2(h,w*.5)
  for(let j=0;j<14;j++)box(m,0,y+h*((j+.5)/14),0,w*.905*(1-j/14),h/14+.009,d*.868)
  for(const side of [-1,1]){
    box(c,w*.252*side,y+h*.5,0,Math.hypot(h,w*.505)+.06,.17,d,-side*slope)
    for(let i=0;i<5;i++){
      const t=(i+.5)*.2
      box(i%2===0?alternate:c,side*w*.5*t,y+h*(1-t)+.094,0,Math.hypot(h,w*.5)*.216,.092,d+.007,-side*(slope-.081))
    }
    for(const sign of [-1,1]){
      box(vanilla,w*.251*side,y+h*.5+.061,d*.497*sign,Math.hypot(h,w*.5)+.125,.143,.129,-side*slope)
      stick(c,side*w*.472,y+.053,d*.423*sign,side*w*.344,y-.324,d*.423*sign,.057)
    }
  }
  stick(c,0,y+h+.123,-d*.515,0,y+h+.123,d*.515,.122,10)
}

const trims=[
  [coral,red,sky,lilac,pink,gold,honey,mint],
  [red,blue,kelp,honey,berry,steel,coral,leaf],
  [red,gold,sky,0x994a38,0x774344,honey,kelp,lilac],
  [leaf,0x6f9fdd,red,coral,ice,0x69b6d5,0x73ad4a,gold],
  [0x4a57a1,kelp,0x8874ca,0x9f365b,0xe4ac4b,0x8e3865,0x5b75c9,0x428c69],
  [0x20d7ad,0xff60a8,0xf8be3c,coral,sky,red,pink,0xc183f0],
  [lilac,leaf,biscuit,0xe19c68,ice,rose,0x56845c,honey],
  [blue,kelp,coral,biscuit,leaf,berry,0x5475a8,0x25888e]
]
const nearWhite=[0xffedd5,0xfff3dc,0xffe4e6,0xffdea4,0xc4e6ef,0xffd1be,0xbce6d7,0xf1d5fc]
function panel(b,style,trim,c,num){
  const {box,rect,pipe,rim,stick,star,oval}=b
  const z=1.619
  const windowColor=(style===0||style===5)?neon:style===4?glow:lit
  const entrance=style===0?navy:style===1?beam:style===2?kelp:style===3?beam:style===4?plum:style===5?steel:style===6?trim:0x56384a
  const frame=[steel,beam,beam,biscuit,navy,navy,biscuit,beam][style]
  rect(frame,0,1.091,z+.063,1.214,2.149,.161,.576)
  rect(style===5?c:vanilla,0,1.097,z+.124,1.089,2.001,.156,.523)
  rect(entrance,0,1.071,z+.209,.946,1.9,.112,.466)
  rect(entrance,0,.386,z+.212,.946,.604,.116,.018)
  if(style===1||style===7||style===2){
    for(let j=-2;j<3;j++)box(dark,j*.178,.579,z+.274,.014,.839,.021)
    box(honey,0,.241,z+.291,.938,.092,.054)
  }
  roundWindow(b,0,1.488,z+.291,.297,windowColor,style===5?c:gold)
  oval(gold,.347,.915,z+.327,.064,.06,.053)
  rect(frame,0,.084,1.803,1.463,.157,.579,.072)
  rect(vanilla,0,.171,1.909,1.335,.054,.439,.024)
  for(const s of [-1,1]){
    const x=s*1.192
    if(style===0 || style===3){
      roundWindow(b,x,1.364,z+.111,.408,windowColor,style===0?trim:biscuit)
      if(style===0)for(let j=-1;j<=1;j++)rect(j?trim:neon,x+.247*j,.642,z+.085,.184,.096,.14,.044)
      else bed(b,x,.705,z+.178,.884,c,beam)
    }else if(style===5){
      rect(navy,x,1.357,z+.069,.892,1.48,.109,.11)
      for(const t of [-1,1]){
        const y=1.354+t*.351,r=t<0?.262:.157
        oval(steel,x,y,z+.151,r+.036,r+.036,.097)
        rim(t<0?c:neon,x,y,z+.202,r,.035)
        oval(dark,x,y,z+.209,r*.51,r*.51,.074)
      }
      box(c,x,2.298,z+.12,.816,.088,.12)
    }else{
      sash(b,x,1.347,z+.076,.718,style===4?1.254:1.045,windowColor,frame,style===4||style===6||style===7)
      if(style===1){
        for(const u of [-1,1])box(frame,x+.163*u,1.399,z+.19,.029,.986,.03)
        lamp(b,x*.765,2.154,z+.258,c,.716)
      }
      if(style===2||style===6||style===7)bed(b,x,.621,z+.194,.917,c,trim)
      if(style===4){
        oval(gold,x,2.162,z+.149,.14)
        star(neon,x,2.155,z+.298,.126)
      }
    }
  }
  if(style===2)awning(b,0,2.312,1.858,3.682,c,porcelain,13,.563)
  if(style===6)awning(b,0,2.332,1.897,1.674,c,porcelain,7,.423)
  if(style===5||style===0){
    box(frame,0,2.231,z+.179,1.582,.143,.462)
    rect(style===0?neon:candy,0,2.238,z+.411,1.478,.048,.043,.016)
  }
  if(style===1)box(gold,0,2.306,z+.165,1.828,.086,.203)
  // Street-facing maker's crest.
  const cy=style===2?3.207:style===5?3.198:style===1?3.102:style===3?3.052:style===4?3.211:3.205
  const crest=style===0?navy:style===5?0x192e4a:style===4?0x332250:style===7?0x244559:style===3?0x285853:style===1?0x753c3a:0x69414e
  const dz=(style===3||style===4) ? .235 : 0
  oval(crest,0,cy,1.843+dz,.857,.821,.166)
  rim(style===5?neon:gold,0,cy,1.973+dz,.803,.066)
  b.local(0,cy,2.01+dz,()=>signature(b,num,c),0,1.018)
}

function shell(b,style,k,wall,c,trim,h){
  const {local,box,rect,oval,pipe,stick}=b
  const frame=[steel,beam,beam,biscuit,navy,navy,biscuit,beam][style]
  rect(wall,0,h*.5,0,3.688,h,3.258,style===0||style===6?.41:.12)
  rect(trim,0,.184,0,3.815,.363,3.366,.131)
  rect(frame,0,.397,0,3.815,.098,3.356,.033)
  rect(trim,0,h-.12,0,3.82,.258,3.41,.089)
  if(style!==0&&style!==6){
    for(const x of [-1.789,1.789])for(const z of [-1.604,1.604]){
      box(frame,x,h*.51,z,.157,h*.978,.142)
      box(honey,x,h-.407,z,.222,.154,.217)
    }
  }
  // Side and rear windows.
  for(const t of [-PI/2,PI/2,PI]){
    local(0,0,0,()=>{
      const z=t===PI?1.667:1.864
      for(const s of [-1,1]){
        const x=s*.722
        if(style===0||style===3)roundWindow(b,x,1.434,z+.027,.364,style===0?neon:lit,frame)
        else sash(b,x,1.423,z,.656,h*.327,style===5?neon:lit,frame,style===4||style===7)
        if(style===2 || style===6)box(c,x,2.107,z+.067,.923,.098,.211)
      }
      if(style===1||style===7)box(frame,0,1.424,z,.147,h*.746,.15)
      if(style===5){
        box(navy,0,2.479,z,3.081,.449,.072)
        for(let j=0;j<12;j++)box(j%3?c:neon,(j-5.5)*.238,2.396,z+.062,.139,.096+.24*Math.abs(cos(k+j*1.63)),.079)
      }
    },t)
  }
}

function pod(b,k,c,h){
  const {box,rect,pipe,rim,oval,stick}=b
  rect(navy,0,h+.02,0,4.052,.331,3.687,.135)
  rect(c,0,h+.202,0,3.925,.11,3.58,.044)
  oval(k%2?steel:blue,0,h+.223,0,1.692,.869,1.631)
  rim(porcelain,0,h+.406,0,1.631,.119,0,0,PI/2)
  rim(neon,0,h+.633,0,1.463,.051,0,0,PI/2)
  pipe(navy,0,h+1.008,0,.558,.257,.511)
  for(const s of [-1,1]){
    const x=s*1.636
    pipe(porcelain,x,h*.489,1.36,.265,h*.934,.253)
    pipe(c,x,h*.682,1.36,.271,.523)
    pipe(navy,x,h*.327,1.36,.279,.135)
    box(neon,x*1.14,1.001,1.408,.054,.691,.053)
    const px=x*.831, z=-.792
    rect(navy,px,h+.765,z,.723,1.187,.104,.073,s*.141,0,-1.144)
    for(let j=-2;j<=2;j++)box(blue,px,h+.838+.073*j,z+.058-.19*j,.599,.152,.093,0,0,-1.159)
  }
  const a=k%2?1:-1
  if(k===0||k===2||k===7){
    b.local(.222,h+1.618,0,()=>rocket(b,c),0,.77)
  }else{
    stick(steel,0,h+.94,0,0,h+1.762,0,.062)
    oval(neon,0,h+1.79,0,.118)
    rim(c,0,h+1.396,0,.467,.059,.25*a,0,1.043)
    if(k%2)rim(sky,0,h+1.396,0,.612,.033,-.34,0,1.194)
  }
}

function eastern(b,k,c,h){
  const {box,stick,pipe,star}=b
  const tile=[0x317079,blue,0x347668,red,navy,0x617bab,0xb54546,0x2a7760][k]
  const lintel=k===1?blue:0xba4237
  for(const s of [-1,1]){
    pipe(lintel,s*1.733,h*.5,1.664,.115,h,.118,10)
    pipe(gold,s*1.733,.444,1.664,.153,.167)
    lamp(b,s*1.714,2.087,1.913,c,.92)
    stick(gold,s*1.714,2.31,1.913,s*1.714,h-.056,1.913,.017)
  }
  box(lintel,0,h-.202,1.732,3.904,.29,.188)
  pavilion(b,4.21,4.021,h+.163,1.327,tile,gold)
  star(gold,0,h+1.839,0,.306)
  if(k%3===0){
    for(const s of [-1,1])pipe(lintel,s*1.716,h+1.584,0,.093,.323,.049)
  }
}

function patisserie(b,k,c,h){
  const {rect,pipe,oval,rim,star}=b
  rect(c,0,h+.156,0,4.118,.398,3.741,.151)
  rect(porcelain,0,h+.386,0,4.228,.24,3.908,.109)
  for(const s of [-1,1]){
    for(let j=-5;j<=5;j++)oval(porcelain,j*.365,h+.286,s*1.803,.212,.19+.059*cos(j*4+k),.21)
    for(let j=-4;j<=4;j++)oval(porcelain,s*1.965,h+.286,j*.388,.203,.22,.214)
  }
  if(k%2===0){
    pipe(rose,0,h+.694,0,1.517,.469,1.426,20)
    pipe(porcelain,0,h+.94,0,1.501,.167,1.501,20)
    for(let j=0;j<10;j++){
      const a=j*TAU/10
      oval((j+k)%2?c:porcelain,1.18*cos(a),h+1.135,1.18*sin(a),.21,.224,.214)
    }
    b.local(0,h+1.483,0,()=>signature(b,k+17,c),0,1.132)
  }else{
    oval(c,0,h+.461,0,1.804,.817,1.66)
    oval(vanilla,0,h+1.072,0,1.117,.268,1.072)
    if(k===1)return
    oval(red,0,h+1.377,0,.374)
    stickLeaf(b,0,h+1.579,0)
  }
}
function stickLeaf(b,x,y,z){
  b.stick(kelp,x,y,z,x+.121,y+.371,z,.037)
  b.oval(leaf,x+.286,y+.308,z,.216,.088,.11,.31)
}

function wild(b,k,c,h){
  const {oval,pipe,rim,stick}=b
  const marine=[1,3,5].includes(k)
  for(const s of [-1,1]){
    pipe(beam,1.743*s,1.339,1.669,.161,2.678,.102,7)
    stick(biscuit,1.747*s,1.871,1.671,1.29*s,2.633,1.671,.082)
    if(!marine)leafPair(b,1.669*s,2.101,1.813,.761)
    else for(const n of [0,1,2])oval(n%2?neon:ice,s*(1.693+.072*sin(n*3.6)),.618+n*.245,1.911,.102-.017*n)
  }
  if(k===2||k===1){
    oval(c,0,h+.177,0,2.34,1.393,2.094)
    oval(vanilla,0,h-.179,0,2.204,.391,1.974)
    for(let j=0;j<12;j++){
      const t=j*TAU/12
      oval(k===1?neon:porcelain,1.875*sin(t),h+.972,1.671*cos(t),.217,.183,.254)
    }
    if(k===1)rim(ice,0,h+.281,0,2.198,.053,0,0,PI/2)
    else oval(porcelain,0,h+1.536,0,.523,.088,.422)
  }else{
    for(let i=0;i<3;i++){
      const r=2.21-i*.452
      pipe(i%2===0?c:marine?sky:leaf,0,h+.218+i*.451,0,r,.621,r*.732,12)
      if(i===0)rim(vanilla,0,h-.086,0,2.154,.061,0,0,PI/2)
    }
    oval(c,0,h+1.387,0,1.151,.294,1.111)
    if(k===4)b.local(0,h+1.925,0,()=>clouds(b),0,1.204)
    else if(marine)b.local(0,h+2.004,0,()=>fish(b,coral),0,1.318)
    else{leafPair(b,0,h+1.801,0,1.667);flower(b,.027,h+1.94,.175,1.017,k===7?gold:pink)}
  }
}

function turret(b,x,y,z,h,r,c,m){
  b.pipe(m,x,y+h*.5,z,r,h,r*.899,10)
  b.pipe(gold,x,y+h,z,r*1.131,r*.147,r*1.103,10)
  b.pipe(c,x,y+h+r*.897,z,r*1.281,r*1.897,.029,12)
  b.oval(gold,x,y+h+1.87*r,z,.101)
  b.oval(lit,x,y+h*.691,z+r*.92,r*.346,r*.628,.072)
}

function mystic(b,k,c,h){
  const {oval,pipe,rim,star}=b
  const cap=[navy,kelp,plum,berry,blue,0x512553,0x3e4f93,0x3c7354][k]
  const side=k%2===0?1:-1
  for(const s of [-1,1]){
    turret(b,s*1.712,0,1.118,h+(s===side?.704:.167),.449,cap,c)
    turret(b,s*1.702,0,-1.111,h+.31,.471,cap,c)
  }
  pipe(cap,0,h+.372,0,2.223,.851,1.116,10)
  rim(gold,0,h+.013,0,2.103,.056,0,0,PI/2)
  pipe(c,0,h+1.028,0,1.062,.547,.893,10)
  for(let i=0;i<8;i++)oval(lit,.946*sin(i*PI/4),h+1.036,.946*cos(i*PI/4),.123,.211,.095)
  pipe(cap,0,h+1.843,0,1.228,1.202,.068,12)
  pipe(gold,0,h+1.755,0,.832,.068,.797,12)
  star(glow,0,h+2.602,0,.224)
}

function district(b,k,c,h){
  const {box,rect,oval,rim,star,stick}=b
  box(navy,0,h+.178,0,4.136,.677,3.717)
  rect(c,0,h+.486,0,4.211,.19,3.828,.074)
  for(let i=0;i<13;i++)rect(i%2?c:neon,(i-6)*.293,h+.188,1.878,.175,.131+.247*Math.abs(sin(i*1.49+k)),.064,.046)
  const sign=k%2===0?-1:1
  for(const s of [-1,1]){
    rect(c,1.807*s,1.573,1.692,.152,2.799,.149,.06)
    rect(neon,1.799*s,1.573,1.78,.065,2.638,.036,.03)
    const x=1.374*s
    const y=h+.981+(sign===s?.313:0)
    rect(dark,x,y,0,.98,y-h+.398,1.047,.109)
    oval(steel,x,y,.552,.319,.319,.114)
    rim(sign===s?neon:candy,x,y,.63,.302,.038)
    oval(navy,x,y,.697,.146,.146,.072)
  }
  for(let j=0;j<5;j++){
    const y=h+1.069+.351*Math.abs(sin(k*2.41+j*1.537))
    box(j%2?c:mint,(j-2)*.326,y-.183,-.573,.257,2*(y-h-.734),.378)
  }
  b.local(0,h+1.402,.248,()=>signature(b,41+k,c),0,1.19)
}

function duvet(b,k,c,h){
  const {oval,rect,pipe,rim,star}=b
  rect(c,0,h+.19,0,3.992,.638,3.591,.284)
  oval(c,0,h+.366,0,2.184,1.022,1.894)
  for(let j=0;j<17;j++){
    const t=TAU*j/17
    oval(porcelain,1.897*sin(t),h+.224+.048*sin(j*1.668),1.717*cos(t),.419,.355,.433)
  }
  for(let j=0;j<10;j++){
    const t=TAU*j/10
    oval(j%2?vanilla:porcelain,1.309*sin(t),h+1.101,1.059*cos(t),.133)
  }
  chimney(b,k%2?1.212:-1.212,h+1.085,-.426,berry,vanilla,.894)
  b.local(.062,h+1.477,.063,()=>clouds(b),0,1.124)
  star(glow,.215,h+1.966,.047,.295,-.302)
}

function campus(b,k,c,h){
  const tile=[navy,kelp,coral,0xae5744,0x177165,navy,0x4c5591,steel][k]
  const shade=[blue,leaf,red,beam,0x2b9376,plum,blue,0x5490a9][k]
  gable(b,4.197,3.831,h+.191,1.223+.079*(k%3),tile,c,shade)
  chimney(b,(k%2?1:-1)*1.073,h+1.197,-.849,beam,honey,1.14)
  for(const s of [-1,1]){
    for(let i=0;i<4;i++)b.box(vanilla,1.816*s,1.017+i*.414,1.651,.201,.16,.171)
    b.box(tile,s*1.192,2.137,1.77,.964,.115,.317,0,0,.189)
  }
  if(k%2===0)b.star(gold,0,h+1.733,0,.186)
  else b.oval(gold,0,h+1.598,0,.121)
}

const roofs=[pod,eastern,patisserie,wild,mystic,district,duvet,campus]
export function house(num){
  if(!Number.isInteger(num)||num<1||num>64)throw new RangeError('Expected address 1..64')
  const style=(num-1)>>3,k=(num-1)%8, c=trims[style][k]
  const b=shop('NBB-'+String(num).padStart(2,'0')+' • Home')
  const shade=[0xe2eef3,porcelain,nearWhite[k],nearWhite[(k+1)%8],nearWhite[(k+2)%8],0x3b5472,nearWhite[k],0xffddbb][style]
  const trim=[steel,k===1?blue:red,c,biscuit,c,navy,c,c][style]
  const h=[2.796,2.723,2.694,2.822,2.91,2.842,2.781,2.976][style]+(k%3)*.05
  shell(b,style,k,shade,c,trim,h)
  roofs[style](b,k,c,h)
  panel(b,style,trim,c,num)
  finishingTouches(b,num,k,style,c,h)
  return b.build()
}

// A four-faced monument can be approached from all directions.
function cake(b){
  for(let i=0;i<3;i++){
    const r=3.07-i*.664, y=1.069+1.841*i
    b.pipe(i%2?vanilla:pink,0,y,0,r,1.917,r,24)
    b.pipe(porcelain,0,y+.891,0,r+.136,.346,r+.136,24)
    for(let j=0;j<16;j++){
      const a=TAU*j/16
      b.oval(porcelain,cos(a)*r,y+.775,sin(a)*r,.297,.352,.278)
      b.oval(j%2?red:porcelain,cos(a)*(r-.304),y+1.242,sin(a)*(r-.304),.206,.287,.186)
    }
  }
  b.local(0,6.667,0,()=>signature(b,17,red),0,2.182)
  for(let j=0;j<8;j++)b.local(0,0,0,()=>{
    if(j%2)roundWindow(b,0,1.033,3.065,.464,lit,honey)
    else{
      b.rect(beam,0,.981,3.004,1.166,1.659,.16,.519)
      b.rect(kelp,0,.963,3.105,1.052,1.487,.073,.506)
      b.star(glow,0,1.217,3.172,.298)
      b.oval(gold,.352,.866,3.182,.056)
    }
  },j*TAU/8)
}

const sights=[port,tower,cake,fountain,observatory,club,cradle,academy]
export function landmark(index){
  const b=shop('Beacon '+(index+1))
  b.pipe(honey,0,.079,0,3.241,.158,3.218,36)
  b.pipe(vanilla,0,.158,0,3.115,.104,3.115,36)
  sights[index](b)
  return b.build()
}

// Three-stage starport rocket. The stabilizer fins and the crew hatch are modelled on all sides.
function port(b){
  const {pipe,local,oval,rim,star,rect,box}=b
  pipe(navy,0,.508,0,3.091,.609,2.92,32)
  pipe(neon,0,.687,0,3.066,.065,3.016,32)
  pipe(steel,0,.854,0,2.896,.239,2.752,32)
  for(let i=0;i<16;i++){
    const t=i*TAU/16
    box(i%4?gold:neon,2.513*sin(t),.995,2.513*cos(t),i%4?.162:.37,.058,.392,0,t)
  }
  for(const [c,r,r2,y,h] of [
    [steel,1.018,.668,1.466,1.038],[coral,.948,1.038,1.951,.606],
    [porcelain,1.14,1.055,4.226,3.981],[navy,1.112,1.104,4.359,.374],
    [gold,1.137,1.137,3.945,.09],[coral,1.069,1.072,6.17,.219],
    [porcelain,1.062,.787,6.708,1.039],[coral,.797,.248,7.99,1.587],
    [gold,.25,.078,8.938,.41],[navy,.065,.059,9.395,.701]
  ])pipe(c,0,y,0,r,h,r2,24)
  oval(lit,0,9.82,0,.16)
  for(let i=0;i<4;i++){
    local(0,0,0,()=>{
      oval(navy,0,5.327,1.015,.548,.548,.2)
      rim(gold,0,5.327,1.088,.539,.064)
      oval(sky,0,5.327,1.108,.411,.411,.151)
      star(neon,0,5.327,1.291,.244)
      rect(steel,0,2.867,1.087,.873,1.318,.191,.342)
      for(const j of [0,1,2])rect(neon,0,2.579+.28*j,1.195,.586,.077,.022,.031)
    },i*PI/2)
    local(0,0,0,()=>{
      pipe(steel,0,1.267,1.417,.544,.584,.332)
      pipe(coral,0,2.688,1.417,.474,2.385,.438)
      pipe(porcelain,0,3.994,1.417,.442,.431,.361)
      pipe(coral,0,4.44,1.417,.366,.563,.047)
      box(navy,0,2.04,1.885,.176,2.26,.497,0,0,-.27)
      box(sky,0,1.972,2.144,.181,1.839,.115,0,0,-.274)
    },(i+.5)*PI/2)
  }
  rim(sky,0,6.818,0,2.557,.064,0,.319,1.984)
  oval(gold,2.424,6.818,-.799,.31)
  star(glow,-2.424,6.818,.799,.438)
}

function tower(b){
  const {pipe,local,box,rect,star,oval,stick}=b
  pipe(beam,0,.33,0,3.003,.268,2.914,12)
  pipe(honey,0,.499,0,2.908,.131,2.781,12)
  for(let j=0;j<3;j++){
    const z=1.571-.32*j, w=z*2, y=[.563,3.88,6.33][j], h=[2.46,1.627,1.418][j]
    box(vanilla,0,y+h*.5,0,w,h,w)
    for(let i=0;i<4;i++){
      local(0,y,0,()=>{
        for(const s of [-1,1]){
          const x=s*(z-.104)
          pipe(red,x,h*.48,z,.149,h,.152)
          pipe(gold,x,h-.188,z,.203,.127)
          if(j===0){
            lamp(b,1.646*s,h-.457,1.828,red,1.358)
            stick(gold,1.646*s,h-.472,1.828,1.646*s,h,1.828,.036)
          }
        }
        if(j===0){
          rect(beam,0,1.051,z+.038,1.766,2.102,.166,.683)
          rect(red,0,1.033,z+.129,1.622,1.923,.111,.627)
          box(beam,0,.994,z+.194,.073,1.984,.061)
          for(const s of [-1,1]){oval(gold,s*.17,.863,z+.246,.093);star(glow,s*.454,1.441,z+.202,.218)}
        }else{
          const n=j===1?2:1
          for(let a=0;a<n;a++)sash(b,(a-(n-1)*.5)*.774,h*.499,z,.48,h*.638,lit,beam)
        }
        if(j>0){
          box(beam,0,.039,z+.135,2*z+.49,.164,.452)
          box(red,0,.45,z+.307,2*z+.637,.089,.09)
          for(let m=0;m<7;m++)box(red,(m-3)*(z+.227)/3,.276,z+.302,.08,.51,.08)
        }
        // A four-sided sweep with turned-up gold corners.
        const edge=z+.596
        for(let r=0;r<3;r++){
          const fit=[.98,.641,.326,.087]
          const rise=[0,.037,.243,.749]
          const a=fit[r],c=fit[r+1],p=rise[r],q=rise[r+1]
          const len=Math.hypot((a-c)*edge,q-p)
          const pitch=Math.atan2(q-p,(a-c)*edge)
          box(r===0?0x216674:kelp,0,h+(p+q)*.5,(a+c)*edge*.5,2*a*edge,.143,len+.09,0,0,pitch)
          for(let k=-4;k<5;k++){
            const u=k*.246
            stick(k===4||k===-4?gold:0x247980,u*a*edge,h+p+.075,a*edge,u*c*edge,h+q+.075,c*edge,.041)
          }
        }
        box(gold,0,h-.033,edge*.984,edge*1.999,.115,.114)
        const e=edge*.988
        stick(gold,e*.846,h,e*.846,e+.082,h+.304,e+.082,.083)
        oval(gold,e+.092,h+.33,e+.092,.103)
      },i*PI/2)
    }
  }
  pipe(gold,0,8.844,0,.334,.657,.088)
  pipe(red,0,9.09,0,.082,.624,.038)
  oval(gold,0,9.276,0,.162)
  star(glow,0,9.798,0,.471)
  star(gold,0,9.798,0,.471,0,PI/2)
}

function fountain(b){
  const {local,pipe,box,oval,stick,rim,star}=b
  const water=0x42cae0
  pipe(kelp,0,.47,0,3.001,.588,3.178,28)
  pipe(gold,0,.743,0,3.189,.071,3.211,28)
  pipe(water,0,.823,0,3.089,.145,3.115,28)
  rim(porcelain,0,.874,0,3.163,.133,0,0,PI/2)
  pipe(leaf,0,1.528,0,1.511,1.42,.743,16)
  for(let i=0;i<12;i++)local(0,0,0,()=>{
    const y=.968+(i%3)*.193
    const c=[pink,coral,gold][i%3]
    oval(c,0,y+.123,1.644,.103,.814,.126)
    for(const s of [-1,1]){
      oval(c,.162*s,y+.291,1.666,.333,.097,.108,s*.262)
      oval(c,.401*s,y+.534,1.661,.101,.328,.092)
    }
    if(i%2===0){
      oval(sprout,-.095,1.002,2.451,.554,.094,.437)
      flower(b,-.103,1.141,2.58,.843,rose)
    }
  },i*PI/6)
  pipe(kelp,0,2.367,0,1.022,.574,2.113,20)
  pipe(water,0,2.659,0,2.094,.134,2.095,20)
  rim(gold,0,2.69,0,2.11,.111,0,0,PI/2)
  pipe(leaf,0,3.226,0,.836,1.173,.478,14)
  pipe(kelp,0,3.922,0,.503,.403,1.294,16)
  pipe(water,0,4.142,0,1.293,.131,1.306,16)
  rim(vanilla,0,4.187,0,1.283,.088,0,0,PI/2)
  for(let i=0;i<8;i++)local(0,0,0,()=>{
    if(i%2){
      for(const [y,z] of [[2.68,2.134],[4.18,1.296]]){
        let x=z,u=y
        for(let j=1;j<7;j++){
          const Z=z+.738*j/6,Y=y+.118*j-.0678*j*j
          stick(j%2?ice:water,0,u,x,0,Y,Z,.077)
          x=Z;u=Y
        }
        oval(neon,0,u,x,.132,.202,.125)
      }
    }else{
      local(0,3.106,1.232,()=>fish(b,i%4===0?coral:gold),0,.972,.354)
      star(glow,0,.482,3.123,.221)
    }
  },i*PI/4)
  for(let i=-4;i<=4;i++)oval(i%2?rose:pink,.796*sin(i*.363),5.124-.088*Math.abs(i),-.48,.374,1.233,.355,-i*.249)
  oval(porcelain,0,4.858,.226,.629)
  star(neon,0,5.045,.846,.223)
  for(let j=0;j<6;j++)oval(j%2?neon:ice,cos(2*j)*.473,6.149+.21*j,sin(j)*.529,.133+.075*sin(j))
}

function observatory(b){
  const {local,pipe,rim,star,oval,stick}=b
  pipe(navy,0,.445,0,2.992,.511,2.676,12)
  pipe(plum,0,2.451,0,2.103,3.59,1.691,12)
  for(const y of [.64,3.684,4.094])pipe(gold,0,y,0,y<1?2.684:1.857,.127,undefined,12)
  for(let i=0;i<8;i++)local(0,0,0,()=>{
    if(i%2===0){
      b.rect(0x4a306e,0,1.997,1.942,1.537,2.72,.302,.711)
      b.rect(lilac,0,1.916,2.04,1.361,2.535,.234,.666)
      b.rect(navy,0,1.916,2.1,1.231,2.394,.218,.616)
      star(neon,0,2.135,2.231,.501)
      oval(gold,0,1.279,2.291,.091)
    }else{
      turret(b,0,.429,2.063,3.93,.772,blue,0x775098)
      rim(gold,0,3.691,2.063,.804,.07,0,0,PI/2)
      star(glow,0,6.147,2.062,.305)
    }
  },i*PI/4)
  pipe(navy,0,4.893,0,1.966,1.57,.162,18)
  for(let j=0;j<4;j++)pipe(j%2?gold:blue,0,4.345+j*.295,0,1.936-.35*j,.113,1.815-.35*j,18)
  pipe(gold,0,5.664,0,.243,.922,.116,16)
  rim(gold,0,7.344,0,2.078,.096,0,.449,-.313)
  rim(lilac,0,7.344,0,1.911,.098,-.53,.277,1.238)
  rim(gold,0,7.344,0,1.656,.071,1.437,1.028,.694)
  pipe(0x6bdbf3,0,6.912,0,.027,1.393,.837,6)
  pipe(lilac,0,7.991,0,.837,.768,.232,6)
  oval(glow,1.695,6.172,-.361,.194)
  oval(neon,-1.373,8.932,.302,.168)
  for(const a of [0,PI/2])star(glow,0,9.804,0,.389,0,a)
}

function club(b){
  const {pipe,local,box,rect,rim,oval,star}=b
  pipe(navy,0,.417,0,3.057,.503,3.03,20)
  pipe(candy,0,.592,0,3.065,.057,3.065,20)
  for(let i=0;i<24;i++)local(0,0,0,()=>{
    box(i%3===0?neon:porcelain,0,.743,2.511,.481,.156,.867)
    if(i%3)box(navy,.277,.851,2.317,.177,.172,.47)
  },i*TAU/24)
  rect(0x263254,0,2.144,0,4.546,2.82,2.64,.374)
  for(const a of [0,PI])local(0,0,0,()=>{
    for(const s of [-1,1]){
      const x=s*1.218
      oval(dark,x,2.059,1.347,.934,.933,.117)
      for(const i of [0,1,2])rim([candy,steel,neon][i],x,2.059,1.438,.884-i*.263,.06)
      oval(blue,x,2.059,1.478,.339,.339,.231)
      star(glow,x,2.059,1.729,.243)
    }
    for(let j=-6;j<=6;j++)box(j%2?neon:candy,j*.264,3.232,1.362,.207,.093+.196*Math.abs(sin(j*1.771)),.077)
    oval(navy,0,5.093,.041,1.855,1.855,.246)
    rim(candy,0,5.093,.097,1.893,.077)
    for(let j=0;j<4;j++)rim(steel,0,5.093,.266,1.601-j*.189,.024)
    oval(berry,0,5.093,.269,.755,.755,.074)
    star(glow,0,5.093,.347,.507)
  },a)
  // The central headphones use an open arc, so the keyboard below is reachable visually.
  for(let i=0;i<18;i++){
    const a=i*PI/18,t=(i+1)*PI/18
    b.stick(0x2abaaf,2.217*cos(a),5.247+2.472*sin(a),0,2.217*cos(t),5.247+2.472*sin(t),0,.177,9)
  }
  for(const s of [-1,1]){
    rect(dark,s*2.173,5.12,0,.667,1.772,1.327,.319)
    rect(pink,s*2.511,5.119,0,.359,1.287,.939,.17)
    rect(neon,s*2.231,5.12,.679,.104,1.219,.063,.05)
    local(s*2.313,2.146,0,()=>{
      for(let i=0;i<7;i++)box(i%2?candy:neon,(i-3)*.255,0,0,.117,.49+1.318*Math.abs(sin(i*1.624)),.122)
    },s*PI/2)
  }
}

function cradle(b){
  const {pipe,local,oval,stick,star,rim}=b
  pipe(0x6862ad,0,.842,0,2.793,1.322,2.971,24)
  rim(gold,0,.613,0,2.874,.073,0,0,PI/2)
  for(let i=0;i<10;i++)local(0,0,0,()=>{
    oval(i%3?lilac:ice,0,1.398,2.707,.697,.619,.542)
    star(glow,0,1.433,3.233,.203,.226)
  },i*TAU/10)
  oval(0xffcaca,0,1.619,0,2.948,.468,2.943)
  for(let i=0;i<12;i++)local(0,0,0,()=>{
    oval(porcelain,0,2.127+.132*cos(i),2.249,.844,.562,.764)
  },i*PI/6)
  // Crescent drawn as overlapping golden pearls, turned slightly towards the waterfront.
  for(let j=0;j<23;j++){
    const t=1.159+j*4.112/22
    const w=.082+.819*sin(j*PI/22)
    oval(j<2||j>21?lit:gold,2.201*cos(t),4.898+2.2*sin(t),0,w,w,w*.864)
  }
  star(glow,.651,5.237,0,.79,-.176)
  star(gold,.652,5.237,0,.791,-.176,PI/2)
  stick(gold,.851,6.93,0,.713,5.817,0,.044)
  for(const s of [-1,1]){
    local(s*.544,2.828,s*.753,()=>clouds(b),s<0?PI:0,2.23)
    star(glow,s*1.662,3.504,s*.887,.371)
    oval(ice,s*1.581,7.283,s*.35,.148)
  }
  star(glow,-.133,7.578,0,.293)
}

function academy(b){
  const {pipe,box,oval,star,stick,local,rim}=b
  for(const [c,w,y,h] of [
    [beam,4.226,.597,.812],[vanilla,3.98,2.443,3.414],[kelp,4.26,4.177,.387],
    [gold,4.336,4.357,.148],[biscuit,3.461,5.547,2.36],[navy,3.814,6.754,.214]
  ])box(c,0,y,0,w,h,w)
  for(let j=0;j<4;j++)local(0,0,0,()=>{
    b.rect(beam,0,2.014,1.998,1.309,2.657,.206,.649)
    b.rect(lit,0,1.965,2.113,1.113,2.428,.056,.55)
    b.rect(kelp,0,1.383,2.164,1.078,1.437,.062,.093)
    roundWindow(b,0,2.306,2.223,.297,lit,gold)
    star(gold,0,3.61,2.077,.294)
    for(const s of [-1,1]){
      sash(b,s*1.231,2.339,2.058,.546,1.836,lit,kelp,true)
      pipe(beam,s*1.87,2.409,1.948,.123,3.394)
      pipe(gold,s*1.87,3.836,1.948,.183,.228)
      pipe(kelp,s*1.563,5.525,1.691,.134,2.266)
    }
    box(kelp,0,3.322,2.211,1.655,.142,.727,0,0,.339)
    local(0,5.518,1.823,()=>clock(b,navy),0,1.842)
    if(j===0)box(gold,0,6.934,0,3.772,.144,3.779)
  },j*PI/2)
  pipe(navy,0,7.155,0,2.226,.328,1.987,16)
  oval(0x3a7493,0,7.296,0,1.894,1.786,1.897)
  for(let j=0;j<10;j++){
    const a=TAU*j/10
    for(let i=0;i<8;i++){
      const t=i*PI/16,u=(i+1)*PI/16
      stick(gold,1.941*cos(t)*sin(a),7.27+1.817*sin(t),1.941*cos(t)*cos(a),
        1.941*cos(u)*sin(a),7.27+1.817*sin(u),1.941*cos(u)*cos(a),.035)
    }
  }
  pipe(gold,0,9.041,0,.335,.227,.212)
  pipe(beam,0,9.538,0,.067,.89)
  star(glow,0,10.014,0,.494)
  star(gold,0,10.014,0,.494,0,PI/2)
}



// Small signs of work at the individual addresses. They stay inside the house collider.
function finishingTouches(b,n,k,i,c,h){
  const {local,oval,pipe,rect,box,rim,star,stick}=b
  const s=k%2?-1:1
  function mast(x,z,y,len,flag){
    pipe(beam,x,y+len/2,z,.041,len)
    oval(gold,x,y+len,z,.078)
    if(flag)box(flag,x-.273*s,y+len-.285,z,.546,.357,.045,.105*s)
  }
  function urn(x,z,w,paint,greens){
    pipe(paint,x,.221*w,z,.174*w,.44*w,.26*w)
    pipe(honey,x,.412*w,z,.277*w,.081*w)
    if(greens){
      leafPair(b,x,.558*w,z,.564*w)
      oval(leaf,x,.69*w,z-.093*w,.126*w,.293*w,.093*w,s*.36)
    }
  }
  if(i===0){
    for(const side of [-1,1]){
      rect(navy,side*1.841,1.977,-.028,.982,.243,.134,.103,0,PI/2)
      for(let j=0;j<3;j++)box(j===k%3?c:neon,1.914*side,1.987,.289*(j-1),.044,.093,.201)
      box(steel,1.831*side,.657,.041,.189,.206,2.501)
    }
    if(n===2){
      mast(1.08,.731,h+.25,1.48)
      for(let a=0;a<4;a++)for(let j=0;j<3;j++)box((a+j)%2?navy:porcelain,1.18+.163*a,h+1.291+.144*j,.73,.163,.144,.055)
    }else if(n===5){
      for(let j=0;j<7;j++)box([neon,red,gold,leaf][j%4],1.411-.176*(j%4),h+.591+.173*Math.floor(j/4),1.107,.174,.174,.173)
    }else if(n===7){
      chimney(b,1.163,.976+h,.012,beam,gold,.724)
      chimney(b,.894,.961+h,.351,biscuit,gold,.551)
    }else if(n===8){
      local(-.923,h+.856,.537,()=>signature(b,8,c),0,.663)
    }
  }
  if(i===1){
    if(n===11||n===16){
      for(let j=0;j<3;j++){
        const x=2.024*s,z=1.542-j*.243,y=1.464+.181*(j%2)+.348*sin(j)
        pipe(kelp,x,y*.5,z,.063,y)
        for(let l=0;l<3;l++)pipe(sprout,x,y*(.21+.342*l),z,.076,.052)
        for(const sign of [-1,1])oval(leaf,x+sign*.073,y-.076,z+.123*sign,.068,.231,.074,sign*.594)
      }
      urn(2.013*s,1.256,1.012,biscuit)
    }else if(n===9||n===12){
      for(const sign of [-1,1]){
        pipe(red,1.557*sign,.428,1.917,.199,.48)
        pipe(gold,1.557*sign,.646,1.917,.212,.079)
        pipe(gold,1.557*sign,.227,1.917,.214,.071)
        box(beam,1.557*sign,.116,1.917,.358,.214,.367)
        oval(vanilla,1.557*sign,.686,1.917,.187,.045,.184)
      }
    }else if(n===10){
      local(-1.531,.381,1.879,()=>signature(b,n,c),0,.729)
      local(-1.182,.251,1.998,()=>signature(b,n,c),0,.483)
    }else{
      for(const side of [-1,1]){
        mast(side*1.467,0,h+1.128,.659)
        if(n===14)star(lit,side*1.467,h+1.787,0,.209)
        else lamp(b,side*1.467,h+1.629,0,n===13?red:coral,.842)
      }
    }
  }
  if(i===2){
    const x=s*1.241
    box(beam,x,.304,1.889,.861,.599,.42)
    box(vanilla,x,.618,1.889,.972,.077,.453)
    for(let j=-1;j<2;j++){
      const xx=x+j*.25
      if(n===17||n===18||n===22||n===21){
        for(let a=0;a<3;a++)oval(a%2?porcelain:[rose,c,honey][j+1],xx,.698+a*.066,1.987,.114,.046,.122)
      }else local(xx,.784,1.971,()=>signature(b,n,c),0,.211)
    }
    if(n===18){
      local(0,h+1.083,0,()=>{
        box(biscuit,0,.598,0,.936,1.087,.939)
        for(let j=0;j<4;j++)local(0,0,0,()=>local(0,.625,.472,()=>clock(b,tealClock),0,.774),j*PI/2)
        box(gold,0,1.141,0,1.173,.104,1.163)
        pipe(tealClock,0,1.471,0,.832,.617,.096,4,0,PI/4)
        star(glow,0,1.817,0,.138)
      },0,1)
    }
  }
  if(i===3){
    if(n===26||n===28||n===30){
      for(let j=0;j<4;j++){
        const x=-1.534+j*.179,y=.089+j*.113
        oval(j%2?ice:0x76dacc,x,y,1.933,.087)
        oval(glow,x+.021,y+.031,2.01,.023)
      }
      for(const side of [-1,1])stick(kelp,1.77*side,.17,-1.502,1.77*side,.174,1.515,.062)
    }else{
      urn(1.472*s,1.938,.813,biscuit,true)
      if(n===27)for(const t of [-1,1])local(1.196*s+t*.116,.19,1.997,()=>signature(b,27,c),0,.312)
      else if(n===31)local(1.476*s,.833,1.952,()=>signature(b,31,c),0,.78)
      else flower(b,1.447*s,.71,1.987,.462,c)
    }
  }
  if(i===4){
    for(const side of [-1,1]){
      pipe(gold,side*1.71,.235,1.112,.48,.094,.483)
      pipe(honey,side*1.71,h-.854,1.112,.442,.088,.445)
      for(let j=0;j<3;j++){
        const x=side*(1.28+j*.168),len=.548+.272*(j%2)
        pipe(j%2===0?lilac:ice,x,len*.46,1.878,.139,len*.913,.142,6)
        pipe(j%2===0?candy:neon,x,len*.914,1.878,.141,.238,.002,6)
      }
    }
    if(n===33||n===37||n===39)rim(gold,0,h+2.23,0,.689,.046,0,0,1.082)
    if(n===34||n===36)for(const side of [-1,1])mast(side*1.709,1.124,h+.596+(side===-s?.534:0),.872,red)
  }
  if(i===5){
    const x=1.451*s
    if(n===41){
      for(let j=0;j<5;j++){
        box([pink,sprout,ice,gold,red][j],x-.248*s+j*s*.113,.284,1.884,.083,.076+.316*Math.abs(cos(j)),.103)
        star(j%2?candy:neon,1.998*s,1.537+.118*sin(j),-.596+j*.304,.136+j*.024,0,PI/2)
      }
    }else if(n===42||n===46){
      for(const side of [-1,1]){
        pipe(navy,side*1.941,.591,1.812,.122,1.112)
        pipe(c,side*1.941,1.168,1.812,.142,.069)
        oval(sky,side*1.941,1.299,1.812,.146)
      }
    }else{
      // Illuminated footboard and entrance sticker.
      rect(c,0,.093,2.098,1.138,.071,.054,.029)
      star(candy,x,.304,1.715,.172)
    }
    box(navy,0,h+.664,.192,1.029,.238,1.11)
    box(c,0,h+.797,.192,.971,.04,1.04)
    pipe(steel,0,h+1.123,.166,.078,.632)
  }
  if(i===6){
    const x=-1.72*s
    if(n===55||n===51){
      box(biscuit,x,.376,1.887,.114,.751,.124)
      local(x,.893,1.878,()=>signature(b,n,c),0,.461)
    }else{
      urn(x,1.935,.91,c,true)
      lamp(b,x,1.127,1.924,lit,.518)
    }
    for(let j=0;j<7;j++){
      const x=(j-3)*.523
      const y=h-.17-.148*sin(j*.524)
      star(j%2?gold:glow,x,y,1.914,j%2?.096:.081)
      pipe(honey,x,y+.199,1.914,.012,.372)
    }
  }
  if(i===7){
    for(const side of [-1,1]){
      box(beam,1.755*side,1.499,1.781,.076,1.911,.086)
      box(gold,1.755*side,2.397,1.911,.058,.06,.352)
      lamp(b,1.755*side,2.184,2.044,lit,.613)
    }
    if(n===61)local(1.456,.631,1.926,()=>{
      pipe(kelp,0,-.083,0,.171,1.086)
      pipe(red,0,.327,0,.205,.514)
      oval(red,0,.586,0,.24,.159,.239)
      box(navy,0,.389,.2,.215,.052,.013)
    })
    else if(n===57||n===63||n===58){
      for(let j=0;j<4;j++)box([kelp,berry,gold,blue][j],1.364*s,.072+j*.143,1.941,.468,.143,.299,0,sin(j*3.74)*.183)
    }
  }
}
