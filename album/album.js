(()=>{
'use strict'
const photos=window.NEBUBU_ALBUM
const $=id=>document.getElementById(id)
const two=n=>String(n).padStart(2,'0')
const src=(item,small=false)=>'../assets/team/'+(small?'thumb/':'')+item.id+'.webp'
const photo=$('photo'),strip=$('thumbs'),reader=$('reader'),catalog=$('catalog'),large=$('large')
const spread=document.querySelector('.spread'),search=$('search')
const tribes=[...new Set(photos.map(item=>item.tribe).filter(Boolean))]
const names=['星际','东方','美味','森海','魔法','街头','居家','学院']
tribes.forEach((tribe,i)=>{
  const b=document.createElement('button')
  b.dataset.tribe=tribe
  b.textContent=names[i]
  b.setAttribute('aria-label',tribe)
  b.setAttribute('aria-pressed','false')
  $('tribes').append(b)
})
const narrow=matchMedia('(max-width:760px)')
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const wrap=n=>(n+photos.length)%photos.length
let index=0,tribe='',start=null,toastTimer

function thumb(item,labeled=false){
  const button=document.createElement('button'),img=new Image()
  button.type='button'
  button.dataset.photo=item.num
  button.setAttribute('aria-label',item.name+' · '+item.story)
  if(item.num===index)button.setAttribute('aria-current','true')
  img.width=img.height=320
  img.alt=''
  if(labeled)img.loading='lazy'
  img.decoding='async'
  img.src=src(item,true)
  button.append(img)
  if(labeled){
    const label=document.createElement('span')
    label.textContent=item.name
    button.append(label)
  }
  return button
}
function neighbors(focus=false){
  const count=narrow.matches?5:11
  const offset=Math.max(0,Math.min(index-Math.floor(count/2),photos.length-count))
  strip.replaceChildren(...photos.slice(offset,offset+count).map(item=>thumb(item)))
  if(focus)strip.querySelector('[aria-current]').focus({preventScroll:true})
}
function display(n,update=true){
  const focused=strip.contains(document.activeElement)
  const item=photos[index=wrap(n)]
  if(update){
    try{history.replaceState(null,'','#'+item.id)}catch{location.hash=item.id}
  }
  document.title=item.name+' · '+item.story+'｜星卜卜入队相册'
  const path=src(item)
  photo.alt=item.name+' · '+item.story
  $('expand').style.backgroundImage='url("'+src(item,true)+'")'
  photo.style.opacity=0
  photo.onload=()=>{photo.style.opacity=1}
  photo.onerror=()=>toast('大图未加载，点照片再试一次')
  photo.src=path
  $('expand').href=path
  $('name').textContent=item.name
  $('code').textContent='NBB-'+two(index)
  $('stamp').textContent=item.tribe||'扉页'
  $('island').textContent=item.habitat
  $('title').textContent=item.story
  $('story').replaceChildren(...item.lines.map(line=>{
    const p=document.createElement('p')
    if(line.startsWith('「'))p.className='spoken'
    p.textContent=line
    return p
  }))
  $('profile').href=index?'../index.html#'+item.id:'../index.html#home'
  $('profile').textContent=index?'居民档案':'去看队长'
  $('savePhoto').href=path
  $('savePhoto').download=item.name+'_'+item.story+'.webp'
  $('progress').firstElementChild.textContent=two(index+1)
  $('progress').lastElementChild.textContent='/ '+photos.length
  if(large.open)zoom()
  neighbors(focused)
  if(update&&!reduce.matches&&$('expand').animate){
    $('expand').animate([{opacity:.35,transform:'scale(.98)'},{opacity:1,transform:'scale(1)'}],{duration:220,easing:'ease-out'})
  }
}
function fromUrl(){
  const i=photos.findIndex(item=>item.id===location.hash.slice(1))
  display(i<0?0:i,false)
}
function turn(delta){
  display(index+delta)
}
function grid(){
  const q=search.value.trim().toLowerCase().replace(/^#/,'')
  const list=photos.filter(item=>(!tribe||tribe===item.tribe)&&
    [item.name,item.tribe,item.habitat,item.story,item.id,'nbb-'+two(item.num)].join(' ').toLowerCase().includes(q))
  $('matches').textContent=list.length?'共 '+list.length+' 张':'没有匹配的照片，换个名字或编号试试。'
  $('gridList').replaceChildren(...list.map(item=>thumb(item,true)))
}
function browse(open){
  catalog.hidden=!open
  reader.hidden=open
  $('sharePhoto').hidden=open
  $('browse').setAttribute('aria-expanded',String(open))
  $('browse').querySelector('span').textContent=open?'返回相册':'全部照片'
  $('browse').querySelector('use').setAttribute('href',open?'#cross':'#grid')
  window.scrollTo(0,0)
  if(open)grid()
  else if(matchMedia('(hover:hover)').matches)spread.focus({preventScroll:true})
}
function zoom(){
  const image=large.querySelector('img')
  image.src=photo.src
  image.alt=photo.alt
  if(!large.open)large.showModal()
}
function toast(text){
  $('toast').textContent=text
  $('toast').hidden=false
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>{$('toast').hidden=true},2300)
}
$('browse').onclick=()=>browse(catalog.hidden)
$('expand').onclick=e=>{
  if(!large.showModal||e.metaKey||e.ctrlKey)return
  e.preventDefault()
  zoom()
}
large.querySelector('button').onclick=()=>large.close()
large.onclick=e=>{if(e.target===large)large.close()}
document.querySelector('.prev').onclick=()=>turn(-1)
document.querySelector('.next').onclick=()=>turn(1)
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-photo]')
  if(!b)return
  display(+b.dataset.photo)
  if(!catalog.hidden)browse(false)
})
for(const b of $('tribes').children)b.onclick=()=>{
  tribe=b.dataset.tribe
  for(const other of $('tribes').children)other.setAttribute('aria-pressed',String(other===b))
  grid()
}
search.oninput=grid
document.addEventListener('keydown',e=>{
  if(e.target===search||e.altKey||e.metaKey||e.ctrlKey)return
  if(!catalog.hidden){if(e.key==='Escape')browse(false);return}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    turn(e.key==='ArrowLeft'?-1:1)
  }
})
for(const area of [spread,large]){
  area.addEventListener('touchstart',e=>{
    start=e.touches.length===1&&(window.visualViewport?.scale??1)<=1&&!e.target.closest('button')?e.touches[0]:null
  },{passive:true})
  area.addEventListener('touchcancel',()=>{start=null})
  area.addEventListener('touchend',e=>{
    if(!start||!e.changedTouches.length)return
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
    start=null
    if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.5){
      if(e.cancelable)e.preventDefault()
      turn(dx<0?1:-1)
    }
  },{passive:false})
}
$('sharePhoto').onclick=async()=>{
  const item=photos[index]
  if(location.protocol==='file:'){toast('本地预览可直接保存照片');return}
  const url=location.href.split('#')[0]+'#'+item.id
  if(navigator.share){
    try{await navigator.share({title:document.title,url});return}
    catch(e){if(e.name==='AbortError')return}
  }
  try{await navigator.clipboard.writeText(url);toast('已复制这张照片的链接')}
  catch{window.prompt('复制照片链接',url)}
}
$('savePhoto').onclick=()=>{if(/MicroMessenger/i.test(navigator.userAgent)&&large.showModal){zoom();return false}}
narrow.addEventListener?.('change',()=>neighbors())
window.addEventListener('hashchange',fromUrl)
fromUrl()
})()
