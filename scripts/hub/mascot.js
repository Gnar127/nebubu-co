// Nebubu v1. The stage and the playable traveller share this rig. One head ≈ 2 units.
import * as T from 'three'
import {pinna} from '../../games/star-isles/pinna.js'
const {sin,cos,PI}=Math, V=(...v)=>new T.Vector3(...v)
const add=(parent,o,x,y,z)=>{parent.add(o);o.position.set(x,y,z);return o}
const node=(p,x=0,y=0,z=0)=>add(p,new T.Group(),x,y,z)
const mesh=(p,g,m,x=0,y=0,z=0)=>add(p,new T.Mesh(g,m),x,y,z)
const orb=new T.SphereGeometry(1,32,20),tiny=new T.SphereGeometry(1,14,10)
function oval(p,m,x,y,z,w,h=w,d=w,g=w<.12?tiny:orb){
  const o=mesh(p,g,m,x,y,z);o.scale.set(w,h,d);return o
}
// Interpolate sections [height, half width, depth, lateral offset, forward offset].
// No seam at the meridian. Paired sections sculpt the cheeks, ankles and wrists.
function loft(rows,steps=5,sides=48,deform){
  const pts=[],ix=[],count=(rows.length-1)*steps
  const key=i=>rows[Math.min(rows.length-1,Math.max(0,i))]
  for(let j=0;j<=count;j++){
    const k=Math.floor(j/steps),t=j/steps-k
    const [y,w,d,x,z]=[0,1,2,3,4].map(i=>{
      const [a,b,c,e]=[-1,0,1,2].map(h=>key(k+h)[i]||0)
      return b+.5*t*(c-a+t*(2*a-5*b+4*c-e+t*(3*(b-c)+e-a)))
    })
    for(let l=0;l<sides;l++){
      const a=l*PI*2/sides,xyz=[x+w*sin(a),y,z+d*cos(a)]
      pts.push(...(deform?deform(...xyz,a):xyz))
      if(j){
        const p=j*sides+l,q=j*sides+(l+1)%sides
        ix.push(p-sides,q-sides,p,p,q-sides,q)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  g.computeVertexNormals()
  for(let i=0;i<sides;i++){
    g.attributes.normal.setXYZ(i,0,-1,0)
    g.attributes.normal.setXYZ(count*sides+i,0,1,0)
  }
  return g
}
const daylight={value:1},look={value:new T.Vector2()},lids={value:new T.Vector2(1,1)},grin={value:0}
function shade(code,color=[1,1,1]){
  return new T.ShaderMaterial({uniforms:{base:{value:V(...color)},daylight,look,lids,grin},vertexShader:`
    varying vec3 N,P;
    varying vec2 shell;
    void main(){
      N=normalMatrix*normal;P=position;shell=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 N,P;
    varying vec2 shell;
    uniform vec3 base;
    uniform float daylight,grin;
    uniform vec2 look,lids;
    float sq(float a){return a*a;}
    float ellipse(vec2 p,vec2 r){float t=length(p/r);return 1.-smoothstep(.95-fwidth(t),1.045+fwidth(t),t);}
    float glow(vec2 p,float r){return exp(-dot(p,p)/(r*r));}
    float sparkle(vec2 p){vec2 s=sqrt(abs(p));return 1.-smoothstep(.86,1.13,s.x+s.y);}
    float grain(vec3 a){
      a=fract(a*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
    }
    void main(){
      vec3 n=normalize(N),p=P,col=base;
      vec2 xy=vec2(abs(p.x),p.y);
      ${code}
      gl_FragColor=vec4(col*mix(vec3(.56,.645,.88),vec3(1.),daylight),1.);
    }`})
}
const cream=[1,.948,.86]
function velvet(code='',color=cream,k=.03,finish=''){
  return shade(`
    vec3 patchColor=vec3(.759,.759,.777);
    float ao=1.,fur=${k.toFixed(3)};
    ${code}
    float ndl=dot(n,normalize(vec3(-.57,.86,.64)));
    float edge=1.-clamp(n.z,0.,1.);
    vec3 warm=mix(vec3(.605,.597,.655),vec3(1.018,1.012,1.004),smoothstep(-.97,.84,ndl));
    vec3 bounce=vec3(.059,.059,.077)*smoothstep(.03,.94,-n.y);
    float side=pow(max(dot(n,normalize(vec3(.97,.58,-.27))),0.),3.);
    col=col*(warm+bounce)*ao;
    col+=side*vec3(.155,.205,.27)*ao;
    col+=pow(edge,3.3)*vec3(.94,.98,1.)*(.13+fur*2.3)*ao;
    float lint=grain(floor(p*vec3(244.,318.,247.)));
    col+=(lint-.5)*fur*clamp(.009/max(.001,length(fwidth(p))),.08,1.);
    ${finish}
  `,color)
}
const faceMat=velvet(`
  float front=smoothstep(.16,.57,p.z);
  float scallop=.608-.33*exp(-sq(xy.x*5.52))-.096*exp(-sq((xy.x-.339)*9.))+.24*smoothstep(.36,.54,xy.x);
  float bib=smoothstep(scallop-.019,scallop+.02,p.y);
  float back=ellipse(vec2(p.x,p.y-.59),vec2(.46,.655));
  float spot=ellipse(vec2(p.z-.022,p.y+.327-.58*sq(p.z)),vec2(.383,.16))*smoothstep(.69,.9,xy.x);
  float brow=ellipse(vec2(xy.x-.37,p.y-.26-(xy.x-.37)*.445),vec2(.089,.057));
  col=mix(col,patchColor,max(spot,mix(back,max(brow,bib),smoothstep(-.43,.14,p.z))));
  vec2 cheek=xy-vec2(.683,-.416);
  col=mix(col,vec3(1.,.565,.314),front*(.52*ellipse(cheek,vec2(.121,.07))+.33*glow(cheek,.151)));
  float orbit=length((xy-vec2(.459,-.114))/vec2(.233,.235));
  ao-=front*(.204*(p.x>0.?lids.y:lids.x)*exp(-sq((orbit-.93)*4.1))+.065*glow(xy-vec2(.46,.015),.28));
  ao-=.16*exp(-sq((length(vec2(xy.x-.8,p.y-.635))-.111)*6.))*smoothstep(-.32,.08,p.z);
  col+=.032*glow(xy-vec2(.135,-.371),.21)*front;
`,cream,.044,`
  // Eye pigment sits directly on the sculpted face. Aperture, cornea,
  // catchlights and closing lids share the same coordinates at every yaw.
  float dir=p.x<0.?-1.:1.;
  float open=p.x<0.?lids.x:lids.y;
  vec2 socket=(p.xy-vec2(dir*.455,-.115))/vec2(.233,.231);
  vec2 irisUV=(p.xy-vec2(dir*.438,-.126))/vec2(.199,.219)-look;
  vec2 v=irisUV;
  float opening=max(.02,open);
  float arc=.19-.34*sq(socket.x);
  float centerLine=mix(arc,0.,open);
  float ey=sqrt(max(0.,1.-sq(socket.x)));
  float edgeEye=(socket.y-centerLine);
  float aa=min(.155,.55*length(fwidth(socket)));
  float surround=smoothstep(-aa,aa,ey*opening+.051-abs(edgeEye))*(1.-smoothstep(.985,1.002+aa,abs(socket.x)));
  float lid=smoothstep(-aa,aa,ey*opening-.038-abs(edgeEye+.058));
  float closed=1.-smoothstep(.063,.077+aa,abs(socket.y-arc));
  closed*=1.-smoothstep(.658,.743+aa,abs(socket.x));
  vec3 baseFace=col;
  if (front>.2&&abs(socket.x)<1.22&&abs(socket.y)<1.26) {
    float r=length(v),a=atan(v.y,v.x+.00001);
    float low=smoothstep(-.42,.93,-v.y);
    float ray=.5+.25*sin(a*57.+2.*cos(a*11.))+.25*cos(a*93.+r*3.);
    col=mix(vec3(.067,.084,.196),vec3(.154,.649,.991),low);
    col+=vec3(.117,.175,.138)*ray*smoothstep(.43,.83,r)*low;
    col=mix(col,vec3(.053,.088,.181),1.-smoothstep(.52,.66,length(v-vec2(0.,.065))));
    col=mix(col,vec3(.05,.064,.155),smoothstep(.851,1.,r)*.94);
    col+=vec3(.14,.206,.285)*glow(v-vec2(-.52,.49),.488);
    col+=vec3(.31,.517,.69)*glow(v-vec2(.404,-.43),.151);
    col+=vec3(.15,.28,.32)*glow(v-vec2(-.355,-.632),.169);
    col+=vec3(.201,.297,.37)*glow(v-vec2(-.243,.505),.311);
    col+=vec3(.062,.107,.179)*smoothstep(.26,.72,n.y+.22*n.x);
    col+=vec3(.129,.182,.225)*exp(-sq((r-.819)*32.))*smoothstep(.19,.755,v.y);
    col=mix(col,vec3(1.),ellipse(v-vec2(-.316,.425),vec2(.207,.221)));
    col=mix(col,vec3(.94,1.,1.),ellipse(v-vec2(-.584,.215),vec2(.069)));
    col+=vec3(.78,.912,1.)*sparkle((v-vec2(.46,-.391))/vec2(.208,.257));
    col+=vec3(.93)*ellipse(v-vec2(.384,.086),vec2(.039));
    col+=vec3(.663)*ellipse(v-vec2(-.395,-.56),vec2(.047));

    vec3 sclera=vec3(1.,.977,.938)*(.98-.32*smoothstep(-.24,1.,v.y));
    vec3 lens=mix(col,sclera,smoothstep(.985-aa,1.005+aa,r));
    vec3 lash=mix(baseFace*.64,vec3(.125,.079,.144),max(1.-open,smoothstep(-.77,.17,socket.y)));
    vec3 eye=mix(lash,lens,lid);
    float mask=smoothstep(.025,.33,open);
    col=mix(baseFace,lash,closed*(1.-mask));
    col=mix(col,eye,surround*mask);
  }
  // The curved smile wraps round the projecting snout, including the tongue.
  if(front>.5&&xy.x<.24&&p.y<-.19&&p.y>-.69){
    vec2 mouth=vec2(xy.x,p.y+.41);
    float width=max(.003,fwidth(p.y)*.56);
    vec3 cocoa=vec3(.16,.084,.136);
    if(grin>.01){
      vec2 g=vec2(.084,.092*grin);
      vec2 center=vec2(0.,-.024-.04*grin);
      float laugh=ellipse(mouth-center,g);
      col=mix(col,cocoa,laugh);
      col=mix(col,vec3(1.,.397,.431),laugh*ellipse(mouth-center+vec2(0.,.057*grin),g*.83));
    }
    float curve=3.99*sq(mouth.x-.082)-.027;
    float line=1.-smoothstep(.013-width,.015+width,abs(mouth.y-curve));
    col=mix(col,cocoa,line*(1.-smoothstep(.157,.172+width,mouth.x)));
    vec2 nose=vec2(p.x,p.y+.301);
    float tip=ellipse(vec2(nose.x,nose.y-.151*xy.x),vec2(.058,.028));
    col=mix(col,vec3(.945,.587,.487)+.24*glow(nose-vec2(-.015,.01),.017),tip);
  }
`)
const tummy=velvet(`
  float belly=ellipse(p.xy-vec2(0.,-.982),vec2(.457,.475))*smoothstep(.18,.39,p.z);
  vec2 patchPos=xy-vec2(.357,-1.022);
  float back=ellipse(vec2(patchPos.x,patchPos.y+patchPos.x*.32),vec2(.138,.108))*smoothstep(.15,.34,-p.z);
  col=mix(col,patchColor,belly+back);
  ao-=.28*smoothstep(-.632,-.19,p.y)+.28*glow(vec2(p.x,p.y+.35),.166)*smoothstep(.13,.39,p.z);
  ao-=.125*smoothstep(.43,.661,xy.x)*smoothstep(-1.33,-.9,p.y);
`)
const handMat=velvet(`
  float a=ellipse(vec2(p.z,p.y+.065),vec2(.166,.099));
  float b=ellipse(vec2(p.z+.02,p.y+.427-.21*p.z),vec2(.199,.099));
  col=mix(col,patchColor,max(a,b)*smoothstep(.165,.239,p.x+.246*p.y));
  ao-=.164*smoothstep(-.34,.16,p.y);
`)
const legMat=velvet(`
  vec2 v=vec2(p.z-.009,p.y+.226-.26*p.z);
  float arch=.568+.105*sq(p.x/.264);
  float toe=smoothstep(arch-.012,arch+.016,-p.y)*smoothstep(.135,.215,p.z);
  float crease=exp(-sq((abs(p.x)-.063)*109.))*smoothstep(.23,.32,p.z);
  col=mix(col,patchColor,max(toe,smoothstep(.09,.2,p.x)*ellipse(v,vec2(.267,.113))));
  ao-=.187*crease*smoothstep(.57,.62,-p.y);
  ao-=.23*smoothstep(-.54,-.143,p.y)*(1.-smoothstep(-.15,.19,p.x));
`)
const blue=velvet('',[.123,.205,.383],.012),paws=velvet('',[.706,.711,.738])
// Sparse grazing fibres soften the silhouette on the close-up model. The
// traveller uses only the surface shader when rendered at game-camera scale.
function nap(o,count){
  let seed=193
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const g=o.geometry,v=g.attributes.position,n=g.attributes.normal,pts=[],normals=[]
  const vec=(i,attr)=>V().fromBufferAttribute(attr,i)
  for(let i=0;i<count;i++){
    const k=3*Math.floor(rand()*g.index.count/3)
    const ids=g.index.array.subarray(k,k+3)
    const a=rand(),b=(1-a)*rand()
    const sample=attr=>vec(ids[0],attr).multiplyScalar(a).addScaledVector(vec(ids[1],attr),b).addScaledVector(vec(ids[2],attr),1-a-b)
    const p=sample(v),dir=sample(n).normalize()
    const w=V(rand()-.5,rand()-.5,rand()-.5).cross(dir).normalize()
    if(o.material===faceMat&&p.z>.48&&Math.abs(p.x)<.7&&p.y<.15&&p.y>-.571)continue
    const tip=p.clone().addScaledVector(dir,.004+rand()*.008).addScaledVector(w,.003)
    tip.y-=.004
    p.addScaledVector(dir,-.001)
    for(const t of [p.clone().addScaledVector(w,.0026),p.addScaledVector(w,-.0026),tip]){
      pts.push(...t);normals.push(...dir)
    }
  }
  const hair=new T.BufferGeometry()
  hair.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  hair.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  mesh(o,hair,o.material)
}
const inner=velvet(`
  col=mix(col,vec3(.795,.78,.796)*(.37+.633*shell.y),shell.x);
  ao-=.12*(1.-smoothstep(-.82,.22,p.y));
`)
function ear(head,s,detail){
  const root=node(head,s*.76,.651,-.073)
  const ear=mesh(root,pinna(s,detail,new T.Color('white'),new T.Color('gray')),inner)
  ear.scale.set(.326,.551,.272)
  return root
}
let haze
export function aura(){
  if(haze)return haze
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const ctx=canvas.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
  grad.addColorStop(0,'#ffffff');grad.addColorStop(.34,'#ffffff52');grad.addColorStop(1,'#ffffff00')
  ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
  return haze=new T.CanvasTexture(canvas)
}
// Cut crystal with rounded points, a raised table and two bands of facets.
function jewel(parent,r,x,y,z){
  const holder=node(parent,x,y,z),verts=[],indices=[]
  const outline=[]
  for(let i=0;i<4;i++){
    const mat=PI*.5*i
    for(const [u,v] of [[.985,0],[.93,.073],[.548,.193],[.337,.337],[.193,.548],[.073,.93]]){
      outline.push([cos(mat)*u-sin(mat)*v,sin(mat)*u+cos(mat)*v])
    }
  }
  for(const [scale,height] of [[.001,-.471],[.82,-.158],[1,0],[.87,.156],[.51,.328],[.001,.449]]){
    for(const [u,v] of outline){
      const j=verts.length/3,b=j%24===23?j-23:j+1
      verts.push(scale*u,scale*v*1.06,height)
      if(j>=24)indices.push(j-24,b-24,j,b-24,b,j)
    }
  }
  const g=new T.BufferGeometry()
  g.setIndex(indices);g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  const facets=g.toNonIndexed()
  facets.computeVertexNormals()
  const ice=shade(`
    float light=dot(n,normalize(vec3(-.43,.62,.85)));
    float dist=length(p.xy);
    col=mix(vec3(.096,.202,.737),vec3(.31,.83,1.),.48+.5*light);
    col+=vec3(.35,.24,.215)*exp(-sq(dist*2.6));
    col+=.155*pow(1.-min(1.,abs(n.z)),2.)+.31*pow(max(0.,light),15.);
    col+=vec3(.266,.546,.77)*sparkle(p.xy/.774);
    col+=vec3(.68,.73,.81)*glow(p.xy-vec2(-.21,.249),.08);
    col/=mix(.79,1.,daylight);
  `)
  mesh(holder,facets,ice).scale.setScalar(r)
  const gl=new T.Sprite(new T.SpriteMaterial({map:aura(),color:0x46dfff,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending}))
  holder.add(gl);gl.scale.setScalar(3.98*r);gl.position.z=.37*r
  return holder
}
function tailShape(){
  const c=new T.CatmullRomCurve3([[0,0,0],[.332,-.178,-.242],[.806,-.246,-.571],[1.093,-.079,-.605],[1.064,.205,-.575],[.941,.523,-.518],[1.056,.837,-.488],[1.366,.936,-.442]].map(a=>V(...a)))
  const g=new T.TubeGeometry(c,72,1,32,false),v=g.attributes.position
  for(let j=0;j<v.count;j++){
    const t=Math.floor(j/33)/72,p=c.getPointAt(t)
    const r=.116+.281*Math.exp(-(((t-.376)/.29)**2))-.056*t**6
    const q=V().fromBufferAttribute(v,j).sub(p).multiplyScalar(r).add(p)
    v.setXYZ(j,...q)
  }
  g.computeVertexNormals()
  return g
}
export function mascot(traveller=false){
  const compact=traveller||typeof matchMedia==='function'&&matchMedia('(pointer:coarse), (max-width:760px)').matches
  const actor=new T.Group(),body=node(actor),head=node(body,0,.704,.024)
  const skull=mesh(head,loft([[-.862,0,0,0,.042],[-.848,.369,.316,0,.042],[-.78,.673,.575,0,.043],[-.632,.895,.762,0,.035],[-.425,.99,.863,0,.021],[-.152,.989,.917],[.151,.948,.884],[.413,.835,.779],[.614,.642,.602],[.762,.366,.331],[.811,0,0]],traveller?3:compact?4:6,traveller?48:compact?66:96,(x,y,z)=>{
    const muzzle=.05*Math.exp(-((y+.377)**2/.023+x*x/.097))
    const nose=.019*Math.exp(-((y+.3)**2/.0016+x*x/.0047))
    const orbit=((Math.abs(x)-.455)/.233)**2+((y+.115)/.231)**2
    const inset=-.023*Math.exp(-((orbit-.84)**2/.29))+.012*Math.exp(-orbit*2)
    return [x,y,z+(z>.4?muzzle+nose+inset:0)]
  }),faceMat)
  const ears=[ear(head,-1,!traveller),ear(head,1,!traveller)],arms=[],feet=[]
  const torso=mesh(body,loft([[-1.556,0,0],[-1.497,.428,.374],[-1.354,.654,.569],[-1.122,.768,.662],[-.882,.76,.659],[-.637,.664,.58],[-.29,.502,.467],[-.123,.478,.451],[-.021,0,0]],compact?3:5,compact?34:48),tummy)
  if(!traveller){nap(skull,compact?8700:25500);nap(torso,compact?2600:7600)}
  const collar=mesh(body,new T.TorusGeometry(.474,.069,14,56),blue,0,-.194,0)
  collar.rotation.x=PI/2;collar.scale.z=1.13
  oval(body,blue,0,-.256,.504,.145,.121,.061)
  const badge=jewel(body,.101,0,-.26,.563)
  const sleeve=loft([[-.872,0,0,.36],[-.852,.106,.143,.367],[-.764,.188,.212,.382],[-.603,.21,.232,.37],[-.395,.204,.219,.302],[-.18,.193,.203,.19],[.03,.164,.153,.044],[.1,0,0]],compact?3:5,compact?28:48)
  const leg=loft([[-.708,0,0,0,.068],[-.702,.184,.248,0,.065],[-.654,.229,.277,0,.08],[-.53,.254,.272,0,.023],[-.34,.297,.313],[-.134,.353,.365,-.013], [0,.323,.367,-.037],[.198,0,0,-.082]],compact?3:6,compact?32:64,(x,y,z)=>{
    const groove=Math.exp(-(((Math.abs(x)-.063)*92)**2))
    return [x,y,z-.016*groove*T.MathUtils.smoothstep(z,.25,.342)*T.MathUtils.smoothstep(-y,.563,.639)]
  })
  for(const s of [-1,1]){
    const pivot=node(body,s*.507,-.302,.025)
    pivot.scale.x=s
    const arm=node(pivot)
    mesh(arm,sleeve,handMat)
    for(let j=-1;j<=1;j++){
      oval(arm,paws,.363+j*.104,-.813+Math.abs(j)*.023,.032-.014*Math.abs(j),.077,.083,.145)
    }
    oval(arm,paws,.24,-.711,.159,.077,.095,.064)
    arms.push(arm)
    const ankle=node(body,s*.383,-1.287,-.007)
    ankle.scale.x=s
    const foot=node(ankle)
    mesh(foot,leg,legMat)
    oval(foot,paws,0,-.697,.019,.124,.021,.11)
    feet.push(foot)
  }
  const tail=node(body,.207,-1.047,-.493)
  const plume=mesh(tail,tailShape(),velvet(`ao-=.24*(1.-smoothstep(.25,.935,p.x));`))
  if(!traveller)nap(plume,compact?1330:5000)
  const gem=jewel(tail,.368,1.539,.91,-.427)
  // Shoulder, ear and tail beats are delayed relative to the torso. Keep
  // the shoulder joint inside the body, including during a greeting.
  function expression(t,dx,dy,laugh,wink,perk){
    look.value.set(dx*.094,-dy*.075)
    const blink=1-T.MathUtils.smoothstep(Math.abs(t%4.76-4.611),.031,.13)
    for(let j=0;j<2;j++){
      lids.value.setComponent(j,1-Math.max(blink,laugh,j?wink:0))
      const flick=Math.exp(-(((t%5.9-1.22-j*.176)/.158)**2))
      ears[j].rotation.z=(j===0?1:-1)*(.026+.016*sin(t*2.63+j*.51)+.14*flick+.096*perk)
      ears[j].rotation.x=-.047+.019*sin(t*2.73+j*.7)-.074*perk
    }
    grin.value=laugh
  }
  function pose(t,dx,dy,act,kind){
    const idle=sin(t*1.86),sway=sin(t*1.23),wave=sin(t*6.12),smile=T.MathUtils.smoothstep(act,.12,.62)
    const greeting=kind===1?act:0,spin=kind===3?act:0,wink=kind===2?act:0
    expression(t,dx,dy,kind===1?smile:0,kind===2?smile:0,act)
    body.rotation.set(-.028+.015*idle,.034*sway,.087+.021*sway+.069*wink)
    torso.scale.y=1+.008*idle
    head.position.y=.704+.009*idle
    head.rotation.set(.013+dy*.101+.014*sin(t*1.86-.36)+.086*greeting,
      -.043+dx*.147-.031*sway,-.154+.026*sin(t*1.86-.5)-.185*wink-.055*greeting)
    arms[0].rotation.set(-.59-.177*greeting,-.062,1.25+.082*idle+greeting*(.545+.201*wave)-.17*spin,'ZXY')
    arms[1].rotation.set(-.293-.127*wink,-.064,.155+.064*sway+.538*wink+.49*spin,'ZXY')
    feet[0].rotation.set(-.635+.114*sin(t*1.86-.67)-.154*greeting,0,.171+.071*sway)
    feet[1].rotation.set(.485-.149*sin(t*1.86-.67)+.127*greeting,0,.161-.064*sway)
    tail.rotation.set(.057*idle,-.072+.062*sin(t*1.68-.32),.086*sin(t*1.64-.49)-.028)
    gem.rotation.z=.224+.109*sin(t*1.71-.52)
    gem.rotation.y=.227*sin(t*1.49)
    badge.rotation.z=-body.rotation.z*.61
  }
  const smooth=T.MathUtils.smoothstep
  const heel=V(),sole=V(),toe=V(),shoeToRoot=new T.Matrix4()
  let cycle=0,run=0,flight=0,joy=0,bound=0
  function walk(t,moving,flying,cheer,hour,dt=.016,distance=0,altitude=0,vertical=0){
    daylight.value=smooth(Math.min(hour-4.8,20.25-hour),0,2.9)
    const speed=distance/Math.max(.001,dt),quick=smooth(speed,4.1,10)
    const k=1-Math.exp(-15*dt)
    run+=((moving?1:0)-run)*k
    flight+=((flying?1:0)-flight)*(1-Math.exp(-7*dt))
    joy+=((cheer?1:0)-joy)*k
    bound+=(smooth(altitude,.001,.315)-bound)*k
    // Measured ground displacement controls cadence. Blend to a shorter
    // stride at a stop instead of switching the rig to an unrelated phase.
    cycle+=moving?Math.min(2.06,distance*2*PI/(1.87+quick*.83)):dt*11*run
    const air=Math.max(flight,bound)
    const walk=run*(1-air),stride=sin(cycle)*walk,step=cos(cycle)*walk
    const idle=sin(t*2.04),hop=joy*(1-cos(8*t))*.5,flap=sin(t*4.77)
    expression(t,.046*stride,-.067*step,smooth(joy,.37,.91),0,hop+air*.5)
    body.rotation.set(.082*walk+.28*flight+bound*vertical*.011,.063*stride,
      .012*idle*(1-walk)+.031*stride+.031*flight*flap+.046*hop)
    body.position.set(.044*stride,.068*step*step+.087*hop,.144*walk)
    torso.scale.y=1+.007*idle-.018*walk*(1-step*step)
    head.position.y=.704+.009*idle
    head.rotation.set(-.031-.054*walk-.105*flight+.028*sin(2*cycle-.48)*walk+.015*idle,
      .062*sin(t*1.32)*(1-run)-.072*stride,-.035*idle*(1-walk)-.024*step)
    for(let i=0;i<2;i++){
      const s=i?1:-1,swing=s*stride,lift=Math.max(0,s*step)
      arms[i].rotation.set(-.08-s*.018*idle+swing*(.549+.163*quick)+.1*flight,
        0,.045+.026*idle+.039*walk+flight*(1.09+.084*flap)+bound*.47+joy*(.906+.215*sin(9*t)))
      feet[i].position.y=0
      feet[i].position.z=.095*swing
      feet[i].rotation.set(-swing*(.536+.116*quick)+.225*lift+.48*flight+bound*(.206+s*.24),0,.034+.061*air)
    }
    // Pin the support paw to the floor using the sole's heel, centre and
    // toe. Lift only the passing leg, including while turning on a slope.
    if(traveller){
      body.updateMatrix()
      for(let i=0;i<2;i++){
        const shoe=feet[i]
        shoe.parent.updateMatrix();shoe.updateMatrix()
        const m=shoeToRoot.multiplyMatrices(body.matrix,shoe.parent.matrix).multiply(shoe.matrix)
        heel.set(0,-.669,-.185).applyMatrix4(m)
        sole.set(0,-.715,.058).applyMatrix4(m)
        toe.set(0,-.669,.308).applyMatrix4(m)
        const floorY=Math.min(heel.y,sole.y,toe.y)+.963/.485
        const stepHeight=.227*Math.max(0,(i?1:-1)*step)**2
        shoe.position.y=(stepHeight+.061*hop-floorY)*(1-air)/Math.max(.1,m.elements[5])
      }
    }
    tail.rotation.set(.09*step,.03+.205*sin(t*2.18-.38)-.122*stride,.064*sin(t*2.67)+.094*walk)
    gem.rotation.set(.037*idle,.24*sin(t*2.14-.6),.225+.149*idle)
    badge.rotation.z=-.08*stride
  }
  if(traveller){
    actor.scale.setScalar(.485)
    actor.position.y=.963
  }
  return {actor,pose,walk}
}

