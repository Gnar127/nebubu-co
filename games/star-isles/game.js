import {createWorld,phase} from './world.js'
import {ico,souvenir} from './icons.js'
import {smallTalk} from './talk.js'
import {life,legends,prologue} from './life.js'
import {workshop} from './workshop.js'
import {sites,islands,dist,ports} from './routes.js'
const $=id=>document.getElementById(id),hud=$('hud'),panel=$('panel'),tags=$('tags')
const {cast,tribes}=PACK
const names=tribes.map(t=>t.habitat).concat('星屿观星台')
const tones=['#227d99','#b8453d','#cb535a','#28835b','#7852b6','#237e80','#8564a9','#4b5c9f','#435587']
const store='nebubu.star-isles.v1'
let state={hour:10,island:2,locked:false,seen:[],helped:[],sent:[],track:0,visited:[]}
try{const old=JSON.parse(localStorage.getItem(store));if(old&&old.visited)Object.assign(state,old)}catch{}
let cannotSave=false
const remember=()=>{
  try{localStorage.setItem(store,JSON.stringify(state));cannotSave=false}
  catch{
    if(!cannotSave)message('浏览器未允许存档，关闭页面后本次进度会丢失')
    cannotSave=true
  }
}
const add=(key,n)=>{if(!state[key].includes(n))state[key].push(n);remember()}
const has=(key,n)=>state[key].includes(n)
const item=n=>life[n-1],who=n=>cast[n-1],region=n=>Math.floor((n-1)/8)
const received=n=>state.sent.find(j=>item(j).to===n)
const waiting=n=>state.helped.find(j=>item(j).to===n&&!has('sent',j))
const pending=()=>state.helped.filter(n=>!has('sent',n))
const digits=h=>String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor(h%1*60+.00001)).padStart(2,'0')
const showTime=()=>phase(state.hour)+' '+digits(state.hour)
const seal=i=>'<span class="seal" style="--tone:'+tones[i]+'">'+ico(i)+'</span>'
const btn=(label,id,type='')=>'<button class="btn '+type+'" data-act="'+id+'">'+label+'</button>'
const actions=(...a)=>'<div class="options">'+a.join('')+'</div>'
let engine,audio,music,toastTimer,photo=false,closest=0,lastDelivery=false,lastMark='',lastTime='',backPage=null
function message(msg){
  $('hint').textContent=msg;$('hint').classList.add('show')
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('hint').classList.remove('show'),2600)
}
function chirp(hz=710){
  if(!music||music.paused)return
  try{
    audio??=new AudioContext()
    const t=audio.currentTime,s=audio.createOscillator(),g=audio.createGain()
    s.frequency.value=hz;s.frequency.exponentialRampToValueAtTime(hz*1.5,t+.14)
    g.gain.value=.0001;g.gain.exponentialRampToValueAtTime(.046,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.28)
    s.connect(g).connect(audio.destination);s.start();s.stop(t+.29)
  }catch{}
}
function musicToggle(){
  if(!music){music=new Audio('data:audio/mpeg;base64,'+PACK.music);music.volume=.235;music.loop=true}
  if(music.paused)music.play().then(settings).catch(()=>message('浏览器没有允许音乐播放'))
  else {music.pause();settings()}
}
function arrive(i,announce=true){
  add('visited',i)
  $('location').textContent=names[i];$('clan').textContent=tribes[i]?.name||'八族共用的星港'
  const badge=$('where').querySelector('.badge')
  badge.style.setProperty('--tone',tones[i]);badge.innerHTML=ico(i)
  if(announce){message(names[i]);chirp(600)}
}
function counters(){
  const c=pending().length
  $('letters').innerHTML=c?'<em>'+c+'</em>':''
  $('keys').classList.toggle('familiar',!!state.seen.length)
  remember()
}
function openPage(title,body,small=true,count='',back=null){
  backPage=back
  engine.focus(0)
  panel.className=small?'compact':''
  panel.innerHTML='<header class="head"><div>'+(back?'<button class="x" data-act="prev" aria-label="返回" style="rotate:180deg">'+ico('arrow')+'</button>':'')+'<h2>'+title+'</h2>'+(count?'<span class="count">'+count+'</span>':'')+'</div><button class="x" data-act="close" aria-label="关闭">'+ico('close')+'</button></header>'+body
  panel.setAttribute('aria-label',title)
  if(!panel.open)panel.showModal()
  panel.scrollTop=0
  panel.focus({preventScroll:true})
}
function close(){
  if(panel.open)panel.close()
  backPage=null;engine.focus(0);$('field').focus({preventScroll:true})
}
panel.oncancel=e=>{e.preventDefault();close()}
function sheet(content){return '<section class="sheet">'+content+'</section>'}
function map(){
  const stops=islands.map(({x,z},i)=>{
    const here=i===state.island
    const marked=state.track&&region(state.track)===i
    return '<button class="stop '+(here?'here':'')+'" style="left:'+(50+x/224*100)+'%;top:'+(50+z/224*100)+'%" data-act="isle'+i+'"><span class="sign">'+ico(i)+names[i]+'</span>'+(here||marked?'<span class="dot">'+(here?'当前位置':'目的地')+'</span>':'')+'</button>'
  }).join('')
  openPage('星屿航图','<div class="map"><div class="chart"><img alt="八座浮岛和中央观星台的星桥路线" src="data:image/webp;base64,'+PACK.chart+'">'+stops+'</div></div>'+sheet('<div class="row"><small>想去哪座岛？</small>'+btn('星屿故事','lore','quiet')+'</div>'),false,state.visited.length+' / 9 已到访')
}
function lore(){
  openPage('尾尖的星核',sheet('<p class="caption">'+prologue+'</p>'+legends.map((l,i)=>'<button class="job" data-act="isle'+i+'"><b>'+seal(i)+names[i]+'</b><span class="sub">'+l.story+'</span><small>'+tribes[i].name+'　'+l.ceremony+'</small></button>').join('')),false,'八族纪事',map)
}
function isle(i){
  const l=legends[i]
  const seen=state.seen.filter(n=>region(n)===i).length
  openPage(names[i],sheet('<div class="flex" style="justify-content:start">'+seal(i)+'<div><b>'+(tribes[i]?.name||'八族共同的天文台')+'</b><small>'+(l?.motto||'每一颗星都是一个归处')+'</small></div></div><p class="caption">'+(l?.story||prologue)+'</p>'+(l?'<p class="sub">19:30　'+l.ceremony+'　相识 '+seen+' / 8</p>':'')+actions(btn(ico('star')+'飞过去','fly'+i),btn('走星桥','walk'+i,'teal'),l?btn('翻手账','tribe'+i,'quiet'):btn('尾星接力','letters','quiet'))),true,'',map)
}
let selected=-1,query=''
function book(filter=-1,word=''){
  selected=filter;query=word
  openPage('居民手账',sheet('<input id="search" class="search" autocomplete="off" placeholder="搜索名字、家、工作或礼物" aria-label="搜索居民"><div class="chapters">'+['全部',...names.slice(0,8)].map((k,j)=>'<button class="'+(j-1===filter?'active':'')+'" data-act="tribe'+(j-1)+'">'+k+'</button>').join('')+'</div><div id="book" class="book"></div>'),false,'已相识 '+state.seen.length+' / 64')
  $('search').value=word
  $('search').oninput=e=>{query=e.target.value;fillBook()}
  fillBook()
}
function fillBook(){
  const rows=cast.filter(c=>{
    const j=item(c.num)
    return (selected<0||region(c.num)===selected)&&[c.name,c.tribe,c.habitat,c.archetype,c.look,j.work,j.home,j.doing,j.item].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  })
  $('book').innerHTML=rows.map(c=>'<button class="entry" data-act="friend'+c.num+'"><img alt="" src="'+c.art+'"><b>'+c.name+'</b><small>'+item(c.num).work+'</small><span>'+(waiting(c.num)?ico('mail'):has('sent',c.num)?ico('star'):has('seen',c.num)?ico('heart'):'')+'</span></button>').join('')||'<p>没找到这位居民，试试其他名字。</p>'
}
function profile(n,back=()=>book(selected,query)){
  const j=item(n),c=who(n),from=received(n),r=engine.npcs[n-1]
  const places='<div class="addresses"><button data-act="door'+n+'"><small>家</small>'+j.home+ico('arrow')+'</button><button data-act="work'+n+'"><small>工作</small>'+j.work+ico('arrow')+'</button></div>'
  const delivery=from?'<button class="job" data-act="receipt'+from+'"><b>'+ico('mail')+who(from).name+'送来的'+item(from).item+ico('arrow')+'</b></button>':''
  const day=['morning','doing','evening'].map((k,i)=>'<li class="'+(k===r.key?'on':'')+'"><small>'+['清晨','白天','夜晚'][i]+'</small>'+j[k]+'</li>').join('')
  openPage('居民手账',sheet('<div class="face"><img alt="" src="'+c.art+'"><div><small>'+c.habitat+'</small><h3>'+c.name+'</h3><p>'+c.voice+'</p></div></div>'+
    places+'<ul class="steps">'+day+'</ul>'+delivery+
    '<div class="whereabouts">'+ico('walk')+'现在在'+r.site+(day.includes(r.status)?'':'<small>'+r.status+'</small>')+'</div>'+
    actions(btn('去找它','visit'+n),btn('带路吧','guide'+n,'quiet'))),true,'第 '+n+' 页',back)
}
function mail(){
  const gifts=pending(),first=state.sent.length?item(state.sent.at(-1)).to:17
  const candidate=Array.from({length:64},(_,i)=>(first+i-1)%64+1).find(n=>!has('helped',n))
  const intro=state.sent.length===64?'最后一件也送到了！今晚在观星台抬头看，64 颗尾星正好绕成一圈。':gifts.length?'这些包裹还在等你捎个顺风。':state.sent.length?'包裹都送完啦。':'包里还是空的。找个朋友搭把手，也许它有东西托你捎给谁。'
  openPage('随身包裹',sheet('<div class="mailbag">'+souvenir('letters')+'<p>'+intro+'</p></div>'+gifts.map(n=>{
    const j=item(n),c=who(j.to)
    return '<button class="job" data-act="visit'+c.num+'"><b><img alt="" src="'+c.art+'"><span>'+j.item+' 送给'+c.name+'<small>'+who(n).name+'托你送到'+c.habitat+'</small></span>'+ico('arrow')+'</b></button>'
  }).join('')+(state.sent.length===64?actions(btn('去观星台','fly8')):'')+
  (candidate?actions(btn('去找'+who(candidate).name,'visit'+candidate),btn('翻手账','book','quiet')):'')+
  (state.sent.length?'<h3>收到的回信</h3>'+state.sent.slice().reverse().map(n=>'<button class="job" data-act="receipt'+n+'"><b>'+ico('mail')+who(item(n).to).name+'<small>'+item(n).item+'</small></b></button>').join(''):'')),true,'已送达 '+state.sent.length+' / 64')
}
// The travel journal and a conversation use different compositions. Keep the
// current exchange when the player glances at the speaker's journal page.
let returnToChat,speechHeight=0
new ResizeObserver(()=>{
  if(panel.open&&panel.classList.contains('speech'))speechHeight=panel.offsetHeight
}).observe(panel)
function say(n,words,replies,ending=''){
  const c=who(n)
  backPage=null
  returnToChat=()=>say(n,words,replies,ending)
  panel.className='speech'
  panel.style.setProperty('--ribbon',tones[region(n)])
  panel.setAttribute('aria-label','和'+c.name+'说话')
  panel.innerHTML=sheet(
    '<div class="face"><h3><button data-act="details'+n+'" aria-label="翻看'+c.name+'的手账">'+ico(region(n))+c.name+'</button></h3></div>'+
    '<p class="caption" aria-live="polite">'+words+'</p>'+
    actions(...replies.map(([label,id])=>btn(label,id,id==='close'?'leave':'')))+
    (ending?'<h2 class="sr">'+ending+'</h2>':''))
  if(!panel.open)panel.showModal()
  speechHeight=panel.offsetHeight
  engine.focus(n)
  panel.scrollTop=0
  panel.querySelector('.options button').focus({preventScroll:true})
}
panel.addEventListener('keydown',e=>{
  if(!panel.classList.contains('speech'))return
  const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key]
  if(!dir)return
  const choices=[...panel.querySelectorAll('.options button')]
  const start=choices.indexOf(document.activeElement)
  e.preventDefault()
  choices[(start+dir+choices.length)%choices.length].focus()
})
function meet(n,answer=false){
  if(!n)return
  engine.stop()
  if(state.track===n)state.track=0
  const j=item(n),incoming=waiting(n),helped=has('helped',n),sent=has('sent',n)
  const v=smallTalk(n,state.hour,has('seen',n))
  const words=answer?v.answer:helped&&!sent?j.give:engine.npcs[n-1].chat||v.line
  add('seen',n);counters()
  const replies=[]
  if(incoming)replies.push([ico('mail')+'给你，'+item(incoming).item,'give'+incoming])
  if(!answer&&!incoming)replies.push([v.ask,'ask'+n])
  if(!helped)replies.push(['一起'+j.act,'help'+n])
  else if(!sent)replies.push(['去找'+who(j.to).name,'visit'+j.to])
  else replies.push(['再来'+j.act,'help'+n])
  replies.push([answer?'知道啦':'回头见','close'])
  say(n,words,replies)
}
function help(n){
  const j=item(n)
  const previous=returnToChat
  openPage(j.act,sheet('<div id="work"></div>'),true,j.work,previous)
  workshop($('work'),n,()=>{
    chirp(841);engine.cheer(n)
    const repeat=has('helped',n)
    add('helped',n);counters()
    const replies=[]
    if(!has('sent',n))replies.push(['我去找'+who(j.to).name,'visit'+j.to])
    replies.push([has('sent',n)?'明天见':'等会儿送','close'])
    say(n,repeat?smallTalk(n,state.hour,true).line:j.give,replies,repeat?'谢谢你又来帮忙':'')
  })
}
function receipt(n,inPerson=false){
  const j=item(n),to=who(j.to)
  if(inPerson){
    say(j.to,j.thanks,[['再聊一会儿','talk'+j.to],['去'+item(j.to).work,'work'+j.to],['回头见','close']])
    return
  }
  openPage(to.name+'的回信',sheet('<article class="letter"><small>收到'+who(n).name+'的'+j.item+'</small><p class="caption">'+j.thanks+'</p><b>'+to.name+'</b></article>'+actions(btn('去'+item(j.to).work,'work'+j.to),btn('收好回信','close','quiet'))),true,'',mail)
}
function clock(){
  const times=[[7,'清晨','在家门口'],[10,'上午','店铺开张'],[12.7,'午后','广场碰面'],[17.8,'傍晚','收工了'],[19.5,'灯会',legends[state.island]?.ceremony||'八岛点灯'],[23,'深夜','夜班开始']]
  const now=state.hour
  openPage('岛上的一天',sheet('<div class="schedule">'+times.map(([h,label,tip],i)=>
    '<button class="'+(now>=h&&now<(times[i+1]?.[0]||24)?'now':'')+'" data-act="hour'+h+'"><time>'+digits(h)+'</time><b>'+label+'</b><span>'+tip+'</span>'+ico('arrow')+'</button>').join('')+'</div>'+
    '<div class="row"><small>'+(state.locked?'钟停在了 '+digits(now):'岛上一小时，现实里半分钟')+'</small>'+btn(state.locked?'继续走时':'暂停走时','freeze','quiet')+'</div>'),true,showTime())
}
function settings(){
  const standalone=location.protocol==='file:'&&!/\/games\/star-isles\/[^/]*$/i.test(location.pathname)
  const home=standalone?'':'<a class="home" href="../../index.html#islands">回星卜卜主站'+ico('arrow')+'</a>'
  const items=[['music','music',music&&!music.paused?'关掉音乐':'打开音乐'],['time','sun','拨动时钟'],['camera','camera','取景'],['snap','star','保存照片'],['center','walk','摆正镜头'],['lore','book','星屿故事']]
  openPage('旅行背包',sheet('<div class="kit">'+items.map(([id,icon,title])=>'<button data-act="'+id+'">'+ico(icon)+title+'</button>').join('')+'</div>'+
    '<details><summary>怎么走，怎么飞？</summary><p>点地面往前走，点居民和它说话。拖动画面转身，双指或滚轮拉近拉远。手机上也可以推左下角的摇杆。</p>'+
    '<p>WASD 移动，Shift 快跑，空格跳跃，F 起飞或降落，Q 和 R 转向，E 交谈，Esc 停止导航。</p><p>M 星图，B 手账，J 包裹，T 时钟，P 取景。</p></details>'+
    '<div class="row"><small>'+(cannotSave?'本次进度无法存档':'进度自动存在这台设备上')+'</small>'+home+'</div>'))
}
function cameraMode(on){
  photo=on;engine.photo(on)
  $('world').classList.toggle('photo',on);$('back').hidden=!on
}
function saveShot(){
  close()
  const a=document.createElement('a')
  a.download='星卜卜-'+names[state.island]+'-'+Date.now()+'.png'
  a.href=engine.snapshot();a.click()
}
function landmark(n,work){
  close();engine.stop();state.track=0;remember()
  const s=sites[n-1]
  if(state.island!==s.i)engine.travel(s.i)
  engine.go(work?s.counter:s.gate,0,work?s.angle:s.angle+Math.PI)
  message(work?item(n).work:item(n).home)
}
function navigate(n,fast=true){
  close();state.track=n;remember();engine.visit(n,fast)
}
const pages={close,map,book:()=>book(),letters:mail,menu:settings,time:clock,lore,music:musicToggle,
  snap:saveShot,prev:()=>backPage?.(),center:()=>{close();engine.center()},
  camera:()=>{close();cameraMode(true)},freeze:()=>{state.locked=!state.locked;remember();clock()}}
const numbered={isle,tribe:book,friend:n=>profile(n),details:n=>profile(n,returnToChat),ask:n=>meet(n,true),receipt:n=>receipt(n),help,talk:meet,
  fly:i=>{close();engine.travel(i)},walk:i=>{close();engine.stop();engine.go(ports[i])},
  visit:n=>navigate(n),guide:n=>navigate(n,false),
  door:n=>landmark(n,false),work:n=>landmark(n,true),
  give:n=>{if(!has('helped',n)||has('sent',n))return;add('sent',n);counters();engine.cheer(item(n).to);chirp(963);receipt(n,true)},
  hour:h=>{engine.setHour(h);remember();close();message(h===19.5?(legends[state.island]?.ceremony||'八岛灯会'):showTime())}
}
function act(k){
  if(!engine)return
  if(pages[k])pages[k]()
  else{
    const match=/^([a-z]+)(-?[0-9.]+)$/.exec(k)
    if(match)numbered[match[1]]?.(+match[2])
  }
}
panel.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]')
  if(b)act(b.dataset.act)
  else if(e.target===panel){
    const r=panel.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
  }
})
$('tools').innerHTML=[['map','星图','M'],['book','手账','B'],['letters','包裹','J'],['menu','背包','']].map(([id,title,key])=>
  '<button class="tool" data-act="'+id+'" title="'+title+(key?' ('+key+')':'')+'">'+souvenir(id)+'<span>'+title+'</span>'+(id==='letters'?'<span id="letters"></span>':'')+'</button>').join('')
$('tools').onclick=e=>{const b=e.target.closest('[data-act]');if(b)act(b.dataset.act)}
$('where').onclick=map;$('clock').onclick=clock
$('keys').innerHTML='<kbd>WASD</kbd> 走动　<kbd>E</kbd> 聊天　<kbd>F</kbd> 飞行'
$('keys').onclick=settings
$('back').onclick=()=>cameraMode(false)
function flip(flying){
  $('flight').innerHTML=souvenir(flying?'down':'flight')+'<span>'+(flying?'落地':'飞行')+'</span>'
  $('flight').classList.toggle('on',flying)
  $('flight').setAttribute('aria-label',flying?'落地':'自由飞行')
  $('jump').hidden=flying
  if(flying)message('拖动转向，点地面降落')
}
flip(false)
$('flight').onclick=()=>engine.flight()
$('jump').innerHTML=souvenir('jump')+'<span>跳跃</span>';$('jump').onclick=()=>engine.jump()
$('interact').onclick=()=>meet(closest)
$('target').onclick=()=>{engine.stop();state.track=0;remember();message('已停止导航')}
const labels=new Map()
function frame(rows,near,follow,time){
  const text=showTime()
  if(text!==lastTime){
    $('clock').innerHTML=ico((state.hour<6||state.hour>=19)?'moon':'sun')+text
    lastTime=text
  }
  const delivery=!!(near&&waiting(near))
  if(near!==closest||lastDelivery!==delivery){
    closest=near;lastDelivery=delivery
    $('interact').hidden=!closest
    if(near)$('interact').innerHTML='<kbd>E</kbd>'+(delivery?'送礼物':'和'+who(near).name.replace('卜卜','')+'聊聊')
  }
  const name=follow||state.track
  const dest=name?Math.round(dist(engine.player.pos,engine.npcs[name-1].pos)):0
  const mark=name+'-'+dest
  if(lastMark!==mark){
    lastMark=mark
    $('target').hidden=!name
    if(name)$('target').innerHTML=ico('walk')+'<span><b>'+who(name).name+'　'+dest+' m</b><small>'+who(name).habitat+'　取消</small></span>'+ico('close')
  }
  const placed=[],used=new Set()
  for(const {c,x,y,d,isle:i} of rows){
    if(i!=null){
      const id='isle'+i
      if(placed.some(p=>Math.abs(p.x-x)<112&&Math.abs(p.y-y)<36))continue
      placed.push({x,y});used.add(id)
      let tag=labels.get(id)
      if(!tag){
        tag=document.createElement('button');tags.appendChild(tag)
        tag.innerHTML=ico(i)+names[i]
        tag.onclick=()=>isle(i);labels.set(id,tag)
      }
      tag.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0) translate(-50%,-100%)'
      tag.hidden=false
      continue
    }
    const n=c.n
    if(placed.length>=3||placed.some(p=>Math.abs(p.x-x)<147&&Math.abs(p.y-y)<54))continue
    if(innerWidth<620&&y>innerHeight-122)continue
    placed.push({x,y});used.add(n)
    let tag=labels.get(n)
    if(!tag){
      tag=document.createElement('button');tag.dataset.n=n;tags.appendChild(tag)
      tag.onclick=()=>navigate(n,false)
      labels.set(n,tag)
    }
    tag.hidden=false
    const packed=!!waiting(n),remark=d<6&&c.chat&&Math.floor(time/3)%2===n%2?c.chat:''
    const margin=remark?94:packed?66:54
    const left=Math.max(margin,Math.min(innerWidth-margin,x))
    const memo=[packed,remark,c.action,state.track===n,has('seen',n)].join()
    if(tag.dataset.memo!==memo){
      tag.dataset.memo=memo
      tag.innerHTML=(packed?ico('mail'):c.action==='sleep'?ico('moon'):'')+who(n).name+(remark?'<small>'+remark+'</small>':'')
      tag.className=(remark?'speak ':'')+(packed||state.track===n?'pin':'')
      tag.setAttribute('aria-label','去找'+who(n).name)
    }
    tag.style.transform='translate3d('+Math.round(left)+'px,'+Math.round(y)+'px,0) translate(-50%,-100%)'
  }
  for(const [n,tag] of labels)if(!used.has(n))tag.hidden=true
}
const key=code=>{
  if(photo&&(code==='Escape'||code==='KeyP')){cameraMode(false);return}
  const k={KeyM:'map',KeyB:'book',KeyJ:'letters',KeyP:'camera',KeyT:'time'}[code]
  if(k)act(k)
  if(code==='Escape'){state.track=0;remember()}
}
async function start(){
  // Select the arrival port before spawning, so an unrelated island isn't
  // recorded as visited on a first trip from the main site.
  const query=new URLSearchParams(location.search)
  const visit=query.get('visit'),isle=query.get('isle')
  if(/^\d{1,2}$/.test(visit)&&+visit>0&&+visit<=cast.length){
    state.island=region(+visit)
    state.track=+visit
  }else if(/^\d$/.test(isle)&&+isle<islands.length){
    state.island=+isle
    state.track=0
  }
  engine=await createWorld($('field'),state,{frame,arrive,key,flip,paused:()=>panel.open,speechHeight:()=>speechHeight,meet,message,chirp})
  arrive(state.island,false);counters()
  if(state.track)engine.visit(state.track)
  addEventListener('pagehide',remember)
  requestAnimationFrame(()=>{$('loading').hidden=true;$('field').focus({preventScroll:true})})
  if(location.hash==='#test')window.testIsles={engine,state,act,life,sites,phase,close}
}
start().catch(e=>{
  console.error(e)
  $('loading').querySelector('p').textContent='星屿暂时无法打开，请在支持 WebGL 2 的浏览器中启用硬件加速后重试。'
})
