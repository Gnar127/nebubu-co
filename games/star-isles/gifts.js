// A tiny keepsake above each recipient's stall, indexed by the giver's species number.
import * as T from 'three'
import {life} from './life.js'
import {sites,dist,sin,cos,TAU} from './routes.js'
import {Kit,palettes} from './landscape.js'
const milk='#fff2d5',gold='#ffc04f',pink='#f4516c',fern='#42b881',sea='#44c8ee',ink='#464873',jam='#9d5035'
function miniature(n,parent){
  const p=palettes[(n-1)>>3],k=new Kit(),o={x:0,z:0}
  const ball=(x,y,z,r,c,sy=1)=>k.orb({x,z},y,r,c,sy)
  const box=(x,y,z,w,h,d,c,a=0)=>k.box({x,z},y,w,h,d,c,a,'bun')
  const rod=(x,y,z,X,Y,Z,r,c)=>k.beam({x,z},{x:X,z:Z},y,Y,r,c)
  const ring=(r,c,z=0)=>k.add('band',c,{x:0,z},0,r,r,r)
  const star=(x,y,z,r,c)=>k.star({x,z},y,r,c)
  const card=(c,edge=p[2])=>{
    box(0,0,0,.84,.98,.116,edge)
    box(0,0,0,.74,.88,.13,c)
    for(const s of [-1,1]){
      star(0,.13,.078*s,.211,edge)
      box(0,-.241,.074*s,.49,.066,.021,edge)
    }
  }
  const bottle=(c,cap=jam)=>{
    k.post(o,-.36,.32,.58,c,'pot')
    k.post(o,.185,.195,.22,milk)
    k.post(o,.364,.23,.124,cap)
    star(0,-.04,.298,.135,milk)
    ball(-.172,.066,.232,.056,milk,1.53)
  }
  const parcel=(c,tie)=>{
    box(0,-.09,0,.96,.51,.62,c)
    box(0,.16,0,1.02,.11,.67,tie)
    box(0,-.022,0,.182,.606,.68,tie)
    for(const s of [-1,1])ball(s*.16,.292,0,.156,tie,.66)
    ball(0,.28,0,.098,gold)
  }
  const leaf=(x,y,z,c=fern)=>{
    for(const s of [-1,1])ball(x+s*.109,y,z,.134,c,.54)
  }
  switch(n){
    case 1: case 19: case 24: case 28: case 31: case 40: case 43:
      bottle(({1:gold,19:sea,24:'#b183f2',28:'#9ae4da',31:'#a2defd',40:pink,43:'#5075bf'})[n])
      if(n===19||n===43)rod(.031,.43,0,.21,.67,0,.036,pink)
      if(n===40||n===31)for(let j=0;j<3;j++)ball(-.28+.23*j,.58+.143*(j%2),.05,.103,j===1?gold:sea)
      break
    case 3: case 5: case 34: case 38: case 41:
      ball(0,0,0,.472,p[1],n===34?1.15:.93)
      ring(.39,gold,.247)
      if(n===38){for(const s of [-1,1])ball(s*.153,.105,.443,.051,ink);ball(0,-.104,.46,.081,milk,.51)}
      else star(0,0,.471,.289,milk)
      break
    case 4: case 7: case 39: case 42: case 48:{
      const c=n===7?'#e89735':n===42?'#32253f':n===4?'#575a98':sea
      if(n!==48)ball(0,0,0,.462,c)
      ring(.49,n===4?gold:c)
      if(n===7)for(let i=0;i<8;i++){const a=i*TAU/8;box(.47*sin(a),.47*cos(a),0,.163,.163,.22,c)}
      if(n===42||n===7)ball(0,0,.40,.161,n===42?pink:jam)
      if(n===48)rod(0,-.467,0,0,-.806,0,.083,pink)
      if(n===39||n===4)star(.09,.086,.451,.174,milk)
      break
    }
    case 6: case 11: case 37: case 46:
      rod(-.362,-.368,0,.341,.43,0,.04,gold)
      for(let i=0;i<5;i++)ball(-.141+.116*i,-.18+.133*i,0,.17,n===37?milk:n===11?fern:p[1],1.29)
      break
    case 8: case 33: case 54: case 62: case 35:
      rod(0,-.472,0,0,.271,0,.055,n===62?milk:gold)
      if(n===35||n===62){
        if(n===35){k.add('band',gold,o,.323,.217,.217,.217);box(.095,-.39,0,.26,.112,.118,gold)}
        else ball(0,.268,0,.217,milk,1.36)
      }else if(n===33){k.post(o,-.406,.215,.582,milk);ball(0,.342,0,.149,gold,1.45)}
      else {k.post(o,-.216,.387,.504,gold,'cone');ball(0,-.24,0,.122,jam);ring(.384,milk)}
      break
    case 10: case 20: case 21: case 52:
      k.post(o,-.354,.431,.539,n===10?'#456aaa':n===52?pink:milk,'pot')
      k.post(o,.182,.383,.032,n===20?gold:jam)
      if(n===20){for(const x of [.07,.21])rod(x,.13,0,x+.219,.62,0,.034,jam);ball(-.167,.203,0,.124,milk,.41)}
      else k.add('band',n===10?sea:gold,{x:.39,z:0},-.03,.22,.201,.19)
      star(0,-.095,.39,.137,n===10?milk:pink)
      break
    case 13:
      ball(0,0,0,.408,pink,.91);ball(.42,0,0,.21,gold,1.33)
      ball(-.211,.12,.32,.096,milk);ball(-.226,.125,.398,.055,ink)
      rod(0,.338,0,0,.57,0,.025,gold)
      break
    case 15:
      k.post(o,-.41,.332,.598,pink,'pot')
      for(const x of [-.143,0,.143])rod(x,.12,0,x*1.78,.53-Math.abs(x),0,.055,gold)
      star(0,-.084,.305,.116,milk)
      break
    case 17:
      for(let j=-1;j<=1;j++)ball(j*.224,0,0,.274,j?'#ed9742':'#ffb44c',j?1:1.22)
      for(let s of [-1,1])ball(s*.112,.04,.253,.037,jam)
      ball(0,-.053,.265,.052,jam,.57);star(0,.314,0,.129,milk)
      break
    case 18:
      k.post(o,-.314,.472,.085,milk);k.post(o,-.246,.361,.412,gold)
      k.post(o,.154,.365,.075,jam);ball(0,.246,0,.165,milk,.68);ball(0,.376,0,.085,pink)
      break
    case 22:
      box(0,-.073,0,.696,.6,.562,gold);k.post(o,.216,.562,.379,jam,'cone')
      box(0,-.143,.281,.224,.391,.043,p[1]);star(0,.203,.302,.108,milk)
      break
    case 25: case 27:
      for(const j of [-1,1]){
        const x=j*.187, h=.127*j
        if(n===25){ball(x,h,0,.263,pink,1.16);leaf(x,h+.261,0);ball(x,h,.251,.042,milk)}
        else {ball(x,h-.175,0,.141,milk,1.61);ball(x,h+.082,0,.267,jam,.783);ball(x-.067,h+.141,.239,.056,milk)}
      }
      break
    case 26:
      for(let i=-2;i<=2;i++)ball(i*.157,.105-i*i*.045,0,.167,i%2?'#ffb6b5':milk,1.796)
      ball(0,-.216,.089,.186,gold,.722)
      break
    case 30: case 32:
      if(n===32)for(let i=0;i<9;i++)ball(.35*sin(i*TAU/9),.35*cos(i*TAU/9),0,.155,gold)
      if(n===30){star(0,0,0,.497,'#71dffd');star(0,0,.117,.267,milk)}
      else ball(0,0,.07,.27,jam)
      break
    case 50:
      ball(0,0,0,.347,fern,1.128)
      for(const x of [-.196,0,.196])ball(x,.398-Math.abs(x)*.54,0,.124,gold)
      for(const x of [-.123,.123])ball(x,.113,.31,.049,ink)
      ball(0,-.09,.296,.194,'#d9f6ce',.711)
      break
    case 14: case 16: case 23: case 44: case 49: case 51: case 53:
      parcel(n===16?fern:p[4],n===23?ink:milk);break
    case 59:
      for(let i=0;i<4;i++)box(-.28+i*.186,0,0,.227,.84,.142,[ink,pink,gold,milk][i],.18*i)
      break
    default:
      card(n===64?'#477bb8':n===36?'#754db7':milk,[64,36].includes(n)?milk:p[1])
  }
  return k.bake(parent,life[n-1].item)
}

export function keepsakes(scene,state){
  const made=new Map()
  const ring=new T.Group()
  ring.name='尾星接力'
  scene.add(ring)
  // Eight groups of eight lights form a full orbit as the islanders trade.
  const lamps=new T.InstancedMesh(new T.OctahedronGeometry(.119),new T.MeshBasicMaterial(),64)
  lamps.frustumCulled=false;lamps.count=0;ring.add(lamps)
  const m=new T.Matrix4()
  return function update(t,player){
    if(made.size!==state.sent.length){
      for(const n of state.sent){
        if(made.has(n))continue
        const s=sites[life[n-1].to-1]
        const g=miniature(n,s.store)
        made.set(n,{s,g})
        const a=(n-1)*TAU/64
        m.makeScale(.93,1.67,1).setPosition(3.46*sin(a),3.85+.65*cos(a*2),3.46*cos(a))
        const i=lamps.count++
        lamps.setMatrixAt(i,m);lamps.setColorAt(i,new T.Color(palettes[(n-1)>>3][4]))
      }
      lamps.instanceMatrix.needsUpdate=lamps.instanceColor.needsUpdate=true
    }
    ring.visible=dist(player,{x:0,z:0})<45;ring.rotation.y=.15*t
    for(const [n,{s,g}] of made){
      g.visible=dist(player,s.bench)<27
      if(!g.visible)continue
      g.position.y=2.24+.068*sin(t*2+n);g.rotation.y=Math.PI+.53*sin(t*.94+n)
      g.scale.setScalar(.82)
    }
  }
}
