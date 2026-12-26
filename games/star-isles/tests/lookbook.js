import * as T from 'three'
import {mascot} from '../../../scripts/hub/mascot.js'
import {makeCat,poseCat,catScale} from '../cast.js'

const list=RESIDENTS
const $=q=>document.querySelector(q)
const canvas=$('canvas'),select=$('#cast'),action=$('#action')
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1.34,1.34,1.34,-1.34,.1,40)
camera.position.z=10
const key=new T.DirectionalLight(0xffeed7,2.3),rim=new T.DirectionalLight(0xffdcf1,2.5)
key.position.set(-4,6,4)
rim.position.set(3,2,-4)
const base=new T.Group()
scene.add(key,rim,new T.HemisphereLight(0xeefaff,0xe8cde9,1.85),base)
let n,model,hero,time=0,last=0,drag,dirty=true
const active=q=>$(q).getAttribute('aria-pressed')==='true'
const toggle=(q,value=!active(q))=>{$(q).setAttribute('aria-pressed',value);dirty=true}

list.forEach(({name,tribe},i)=>{
  if(i===0||i%8===1)select.appendChild(Object.assign(document.createElement('optgroup'),{label:tribe}))
  select.lastElementChild.appendChild(new Option(String(i).padStart(2,'0')+'　'+name,String(i)))
})

function show(){
  n=Number(select.value)
  const {name,src,note}=list[n]
  const far=active('#world')
  $('#art').src=src
  $('#art').alt=name+'原画'
  $('h2').textContent=name
  $('p').textContent=note
  $('#level').textContent=far?'街景':'近景'
  base.traverse(node=>node.geometry?.dispose())
  base.clear()
  for(const x of ['work','sleep'])action.querySelector('[value='+x+']').disabled=!n
  if(action.selectedOptions[0].disabled)action.value='idle'
  if(n){
    model=makeCat(n,!far)
    model.scale.setScalar(1/catScale[n])
    model.position.y=-1.07
    const eyes=model.getObjectByName('Glints')
    poseCat(model,time,false,'idle')
    if(!eyes.visible||eyes.morphTargetInfluences?.[0]>.1)time+=.24
  }else{
    hero=mascot(far)
    model=hero.actor
    model.position.y=0
    model.scale.setScalar(.52)
  }
  base.add(model)
  dirty=true
}
function readHash(){
  const num=Number(location.hash.slice(1))
  select.value=String(list[num]?num:0)
  show()
}
function step(k){
  location.hash=String((n+list.length+k)%list.length)
}
select.onchange=()=>{location.hash=select.value}
$('#next').onclick=()=>step(1)
$('#prev').onclick=()=>step(-1)
window.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT')return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')step(e.key==='ArrowLeft'?-1:1)
})
action.onchange=()=>{toggle('#pause',false)}
$('#world').onclick=()=>{toggle('#world');show()}
$('#turn').onclick=()=>toggle('#turn')
$('#pause').onclick=()=>toggle('#pause')
document.querySelectorAll('[data-angle]').forEach(b=>b.onclick=()=>{
  toggle('#turn',false)
  base.rotation.set(0,T.MathUtils.degToRad(Number(b.dataset.angle)),0)
})
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId)
  toggle('#turn',false)
  drag={x:e.clientX,y:e.clientY,pitch:base.rotation.x,yaw:base.rotation.y}
}
canvas.onlostpointercapture=()=>{drag=null}
canvas.onpointermove=e=>{
  if(!drag)return
  base.rotation.y=drag.yaw+(e.clientX-drag.x)*6/canvas.clientWidth
  base.rotation.x=T.MathUtils.clamp(drag.pitch+(e.clientY-drag.y)*3/canvas.clientHeight,-.92,.92)
  dirty=true
}
new ResizeObserver(()=>{
  const w=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2.5))
  renderer.setSize(w,w,false)
  dirty=true
}).observe(canvas)
window.addEventListener('hashchange',readHash)
readHash()
function render(now){
  requestAnimationFrame(render)
  const paused=active('#pause'),spin=active('#turn')
  const dt=Math.min(.055,(now-last)/1000)
  last=now
  if(document.hidden||paused&&!dirty&&!spin)return
  if(spin)base.rotation.y-=dt*.85
  if(!paused||dirty){
    const delta=paused?0:dt
    time+=delta
    const walk=action.value==='walk',wave=action.value==='wave'
    if(n)poseCat(model,time,walk,action.value,true)
    else hero.walk(time,walk,false,wave,10,delta,walk?3.5*delta:0)
  }
  renderer.render(scene,camera)
  dirty=false
}
requestAnimationFrame(render)
