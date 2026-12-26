(()=>{
'use strict'
const $=id=>document.getElementById(id),{species,tribes}=window.NEBUBU_DATA
const art=n=>species[n-1]?.artWebp||'assets/nebubu-original-hero.webp'
const name=n=>species[n-1]?.name||'原型卜卜'
const icon=id=>'<svg aria-hidden="true"><use href="#i-'+id+'"/></svg>'
const photo=(n,lazy=true)=>'<img '+(lazy?'loading="lazy" ':'')+'width="144" height="144" alt="" src="'+art(n)+'">'
const mast=$('mast'),toggle=$('burger'),nav=Array.from($('links').querySelectorAll('a'))
const sections=nav.map(a=>$(a.hash.slice(1)))
let prev,frame,notifyId
function notify(title){
  $('toast').textContent=title;$('toast').classList.add('show')
  clearTimeout(notifyId);notifyId=setTimeout(()=>$('toast').classList.remove('show'),2500)
}
function sync(){
  frame=null;mast.classList.toggle('stuck',scrollY>68)
  const index=sections.reduce((a,b,i)=>b.getBoundingClientRect().top<innerHeight*.43?i:a,0)
  if(index!==prev){
    nav[prev]?.removeAttribute('aria-current')
    nav[index].setAttribute('aria-current','page')
    prev=index
  }
}
sync();addEventListener('scroll',()=>{frame??=requestAnimationFrame(sync)},{passive:true})
function menu(on){
  mast.classList.toggle('open',on)
  toggle.setAttribute('aria-expanded',String(on));toggle.setAttribute('aria-label',on?'收起菜单':'展开菜单')
}
toggle.onclick=()=>menu(!mast.classList.contains('open'))
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('open')){menu(false);toggle.focus()}})
mast.addEventListener('focusout',e=>{if(e.relatedTarget&&!mast.contains(e.relatedTarget))menu(false)})
addEventListener('resize',()=>{if(innerWidth>960)menu(false);sync()})
for(let i=0;i<52;i++){
  const star=document.createElement('i'),size=i%6===0?12+i%12:1+i%4
  star.className=size>6?'large':''
  star.style.cssText='top:'+((i*173+14)%83)+'%;left:'+((i*37+8)%99)+'%;width:'+size+'px;height:'+size+'px;animation-delay:-'+i%8*.52+'s'
  document.querySelector('.stardust').append(star)
}
// Switch the live rig without reloading the world. A surprise slot also reaches the other residents.
let current=0,sayId,webgl=true
function greet(mode){
  const b=$('hello')
  b.dataset.library=current||'book'
  b.innerHTML=(current?'认识'+name(current):['','嗨，我是星卜卜！','要一起去串门吗？','认识我的朋友们'][mode])+icon('right')
  b.hidden=false
  clearTimeout(sayId);sayId=setTimeout(()=>{if(document.activeElement!==b)b.hidden=true},3100)
}
document.addEventListener('nebubuhello',e=>greet(e.detail))
document.addEventListener('nebubustatic',()=>{
  document.body.classList.add('static');webgl=false
  $('explore').href='#islands'
  $('explore').innerHTML=icon('compass')+'探索星屿'
  $('actor').querySelector('img').onclick=()=>greet(1)
  select(chosen)
})
const cast=[0,1,9,17,33]
$('avatars').innerHTML=cast.map(n=>'<button type="button" data-id="'+n+'" title="'+name(n)+'" aria-label="换成'+name(n)+'" aria-pressed="'+(n===0)+'">'+photo(n,false)+'</button>').join('')
function swap(n){
  current=n
  if(!webgl)greet(1)
  for(const b of $('avatars').children)b.setAttribute('aria-pressed',String(+b.dataset.id===n))
  $('appearanceName').textContent=name(n)
  $('appearance').dataset.library=n||'book'
  $('appearance').setAttribute('aria-label',n?'认识'+name(n):'查看居民图鉴')
  const img=$('actor').querySelector('img')
  img.src=art(n);img.alt=name(n)
  $('actor').classList.toggle('alternate',n!==0)
  document.dispatchEvent(new CustomEvent('nebubuswap',{detail:n}))
}
$('avatars').onclick=e=>{const b=e.target.closest('button');if(b)swap(+b.dataset.id)}
$('random').onclick=()=>swap((current+Math.floor(Math.random()*63))%64+1)
const notes=[
 '沿着琥珀行星的轨道起跳，霓虹滑手正为晚归的飞船引路。等到夜航时分，八颗尾星会在跑道上依次亮起。',
 '小桥上挂起一排鱼灯，醒狮的鼓点从街角传来。青花卜卜已经沏好了茶，给你留了靠窗的座位。',
 '每天清早，第一篮星莓都会从珊瑚湾送到这里。跟着奶油香走，草莓奶油卜卜正在等人一起给蛋糕裱花。',
 '退潮后，树根下露出一条贝壳小径。跟园丁去摘星莓，再到浅湾找潜水员，听它说今天遇见的水母。',
 '观月殿的长镜能照见整片星光镜海。法师把八座岛的灯影炼进纸灯，送给雾里护送许愿瓶的骑士。',
 '一场雨刚停，雨衣卜卜就把收集到的雨声送到了唱片台。听一听，滑板的轮子也踩着鼓点来了。',
 '窗帘用柔软的云絮织成，清晨的光进不来。等到夜里，带上最喜欢的枕头，去参加云枕故事会。',
 '星筑师的第一张地图上只有八座岛。邮差每敲开一扇门，史官就添上一枚爪印。今天，你想拜访哪一位？'
]
let chosen=0
$('isleTabs').innerHTML=tribes.map((t,i)=>'<button data-idx="'+i+'">'+t.habitat+'</button>').join('')
function select(i){
  chosen=(i+8)%8
  try{sessionStorage.setItem('nebubu.atlas',String(chosen))}catch{}
  const t=tribes[chosen]
  $('isleCounter').textContent='0'+(chosen+1)+' / 08'
  $('clan').textContent=t.name;$('legend').textContent=notes[chosen];$('isleName').textContent=t.habitat
  if(webgl)$('travel').href='games/star-isles/index.html?isle='+chosen
  else{
    $('travel').href='#index'
    $('travel').dataset.library='book'
    $('travel').dataset.tribe=t.key
    $('travel').innerHTML='认识岛上居民'+icon('right')
  }
  $('islanders').innerHTML=species.filter(s=>s.habitat===t.habitat).map(s=>'<button title="'+s.name+'" aria-label="'+s.name+'" data-library="'+s.num+'">'+photo(s.num)+'</button>').join('')
  for(const b of $('isleTabs').children)b.setAttribute('aria-pressed',String(+b.dataset.idx===chosen))
  $('planet').dataset.island=chosen
  document.dispatchEvent(new CustomEvent('nebubuisle',{detail:chosen}))
}
$('isleTabs').onclick=e=>{if(e.target.matches('button'))select(+e.target.dataset.idx)}
document.querySelector('.pager .next').onclick=()=>select(chosen+1)
document.querySelector('.pager .prev').onclick=()=>select(chosen-1)
try{
  const last=sessionStorage.getItem('nebubu.atlas')
  if(/^[0-7]$/.test(last))chosen=Number(last)
}catch{}
select(chosen)
$('sidegames').innerHTML=[[1,'星轨跃迁','太空跳跃'],[17,'星光蛋糕屋','甜品消除'],[42,'星光打碟','节奏音游']].map(([n,title,desc])=>'<a href="'+species[n-1].liveHref+'">'+photo(n)+'<span>'+title+'<small>'+desc+'</small></span>'+icon('right')+'</a>').join('')
const resident=n=>'<button data-library="'+n+'" aria-label="认识'+name(n)+'">'+photo(n)+name(n)+'</button>'
$('parade').innerHTML=[[17,9,33,1,54,42,26,59,18,61,37,50],[47,14,32,51,10,6,28,62,20,35,25,45]].map(row=>'<div class="belt">'+row.map(resident).join('')+row.map(n=>resident(n).replace('<button','<button aria-hidden="true" tabindex="-1"')).join('')+'</div>').join('')
// Media is local. Only the active clip or the user's music selection should be audible.
if('IntersectionObserver' in window){
  const paradeIO=new IntersectionObserver(([e])=>$('parade').classList.toggle('rail-off',!e.isIntersecting))
  paradeIO.observe($('parade'))
}
const movies=$('reels').querySelectorAll('a[data-movie]')
const sound=$('sound'),media=$('media'),video=$('movie')
const player=$('player'),direct=$('openFilm'),retry=$('retryFilm'),cover=$('filmCover')
let music,playing=false
function musicUI(on){
  playing=on
  const s=on?'暂停音乐':'播放音乐'
  sound.setAttribute('aria-label',s);sound.title=s;sound.setAttribute('aria-pressed',String(on))
}
function resume(){
  if(playing&&!document.hidden&&!media.open)music.play().catch(err=>{
    if(err.name==='AbortError'||!playing||media.open||document.hidden)return
    musicUI(false);notify('请点一下音乐键重新播放')
  })
}
sound.onclick=()=>{
  if(!music){music=new Audio('assets/hub/stars.mp3');music.loop=true;music.volume=.34}
  musicUI(!playing);if(playing)resume();else music.pause()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){music?.pause();video.pause()}else resume()})
addEventListener('pagehide',()=>{music?.pause();video.pause()})
addEventListener('pageshow',resume)
const stills=[['defenders.jpg','四位伙伴出发'],['20-bay.webp','翠屿珊瑚湾'],['21-squad.webp','小队图鉴'],['22-reef.webp','果冻军团来袭'],['23-pair.webp','羁绊强化'],['24-king.webp','迎战果冻王']]
let viewed=0,startX=0
function showScreen(i){
  viewed=(i+stills.length)%stills.length
  const [file,title]=stills[viewed]
  $('gameStill').src='assets/defense/'+file
  $('gameStill').alt=title
  $('photoName').textContent=title+'　'+(viewed+1)+' / '+stills.length
}
$('toBay').onclick=()=>select(3)
for(const b of document.querySelectorAll('[data-screen]'))b.onclick=()=>{
  music?.pause();$('howto').hidden=player.hidden=direct.hidden=true
  $('screens').hidden=false
  $('clipTitle').textContent='星卜卜防卫队 · 开发中画面'
  showScreen(+b.dataset.screen);media.showModal()
}
$('screens').querySelector('.prev').onclick=()=>showScreen(viewed-1)
$('screens').querySelector('.next').onclick=()=>showScreen(viewed+1)
$('screens').addEventListener('touchstart',e=>{startX=e.touches[0].clientX},{passive:true})
$('screens').addEventListener('touchend',e=>{
  const delta=e.changedTouches[0].clientX-startX
  if(Math.abs(delta)>53)showScreen(viewed-Math.sign(delta))
},{passive:true})
media.onkeydown=e=>{
  if(!$('screens').hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();showScreen(viewed+(e.key==='ArrowRight'?1:-1))
  }
}
function offerRetry(){
  if(!media.open||player.hidden||!video.paused)return
  cover.hidden=true
  retry.textContent=video.error?'加载失败，点此重试':'点此播放'
  retry.hidden=false
}
function playFilm(){
  retry.hidden=true
  if(video.error)video.load()
  const play=video.play()
  play?.catch(error=>{if(error.name!=='AbortError')offerRetry()})
}
video.addEventListener('error',offerRetry)
video.addEventListener('playing',()=>{retry.hidden=cover.hidden=true})
video.addEventListener('pause',()=>{if(!cover.hidden)offerRetry()})
retry.onclick=playFilm
function display(film){
  music?.pause()
  $('screens').hidden=retry.hidden=true
  $('howto').hidden=!!film;player.hidden=direct.hidden=!film
  $('clipTitle').textContent=film?film.querySelector('b').textContent:'喵喵冲锋队'
  if(film){
    direct.href=film.href
    video.poster=film.querySelector('img').src
    cover.querySelector('img').src=video.poster
    cover.hidden=false
    video.width=Number(film.dataset.width);video.height=Number(film.dataset.height)
    player.style.setProperty('--ratio',video.width/video.height)
    video.src=film.href
  }else $('howto').querySelector('img').src='assets/rush/gameplay.jpg'
  media.showModal()
  if(film)playFilm()
}
for(const b of document.querySelectorAll('[data-movie]'))b.onclick=e=>{
  const film=movies[+b.dataset.movie]
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  if(typeof media.showModal!=='function'){
    if(b.tagName!=='A')location.href=film.href
    return
  }
  display(film)
  e.preventDefault()
}
$('tutorial').onclick=()=>display(null)
media.querySelector('.bar button').onclick=()=>media.close()
media.onclose=()=>{if(media.open)return;cover.hidden=true;video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();resume()}
addEventListener('pageshow',()=>{if(!player.hidden&&media.open&&video.paused)offerRetry()})
media.onclick=e=>{
  const r=media.getBoundingClientRect()
  if(e.target===media&&(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom))media.close()
}
const aliases={'#ch-arrival':'home','#ch-cosmos':'islands','#ch-bazaar':'islands','#ch-rain':'islands','#ch-theater':'cinema','#ch-finale':'friends'}
function oldRoutes(){const id=aliases[location.hash];if(id)$(id).scrollIntoView({behavior:'instant'})}
addEventListener('hashchange',oldRoutes);oldRoutes()
})()
