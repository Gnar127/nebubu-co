const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs')
const {pathToFileURL}=require('node:url')
const server=require('../preview.cjs')
const root=path.resolve(__dirname,'../..')
const paths=[__dirname,path.join(root,'.verification/isles')]
const {chromium}=require(require.resolve('playwright-core',{paths}))
const exe=process.env.PORTFOLIO_BROWSER||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync)
const out=path.join(root,'.verification/hub')
fs.mkdirSync(out,{recursive:true})
const issues=[]
async function check(browser,home,noGL=false){
  const p=await browser.newPage({viewport:{width:1440,height:900},hasTouch:true,reducedMotion:'reduce'})
  p.setDefaultTimeout(15000)
  p.on('pageerror',e=>issues.push(e.message.slice(0,350)))
  p.on('console',m=>{if(m.type()==='error')issues.push(m.text().slice(0,300))})
  p.on('response',r=>{if(r.status()>=400)issues.push(r.url().slice(0,150))})
  p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(home))issues.push(r.url())})
  const snap=async id=>p.screenshot({path:path.join(out,id+'.jpg'),quality:94})
  const wait=selector=>p.locator(selector).first().waitFor()
  await p.goto(home)
  await p.waitForFunction(()=>document.fonts.ready)
  if(noGL){
    await wait('.static #actor img')
    assert.equal(await p.getAttribute('#explore','href'),'#islands')
    await p.click('#explore');await p.click('#travel')
    assert.equal(await p.locator('#nb-library .tile').count(),8)
    console.log('PASS non-WebGL navigation and roster')
    return
  }
  await wait('#actor.ready')
  for(const [width,height] of [[1440,900],[1366,768],[1024,768],[820,1180],[844,390],[640,360],[320,568],[375,667],[390,844]]){
    await p.setViewportSize({width,height})
    await p.waitForTimeout(135)
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width)
    for(const id of ['#explore','#lucky','#avatars','#sound','h1']){
      const box=await p.locator(id).boundingBox()
      assert.ok(box&&box.x>=-1&&box.x+box.width<=width+1,id+' at '+width)
    }
    await snap('hero-'+width)
  }
  await p.tap('#actor canvas')
  await wait('#hello')
  for(const n of [1,9,17,33,0]){
    await p.tap('#avatars [data-id="'+n+'"]')
    await p.waitForFunction(i=>document.querySelector('#appearanceName').textContent===(i?NEBUBU_DATA.species[i-1].name:'原型卜卜'),n)
    await snap('swap-'+n)
  }
  await p.tap('#random')
  await p.tap('#hello')
  await wait('#nb-library[open] .main-btn')
  await p.evaluate(()=>NebuLibrary.close())
  await p.waitForFunction(()=>location.hash==='')
  await p.tap('#sound')
  assert.equal(await p.getAttribute('#sound','aria-pressed'),'true')
  await p.tap('#burger');await p.tap('#links a[href="#cinema"]')
  const oldLayout=await p.addStyleTag({content:'#reels *{aspect-ratio:auto!important}'})
  await p.waitForFunction(()=>[...document.querySelectorAll('#reels img')].every(img=>img.naturalWidth>0))
  const cards=await p.locator('#reels a').evaluateAll(items=>items.map(el=>el.getBoundingClientRect().height))
  assert.equal(cards.length,3)
  assert.ok(cards.every(h=>h>=138),'collapsed movie posters: '+cards)
  await snap('cinema-mobile')
  await oldLayout.evaluate(node=>node.remove())
  for(const n of [0,1,2]){
    await p.locator('#reels [data-movie="'+n+'"]').tap()
    await p.waitForFunction(()=>{
      const v=document.getElementById('movie')
      return v.videoWidth>0&&v.readyState>=2&&v.currentTime>.15&&document.getElementById('filmCover').hidden
    })
    assert.equal(await p.getAttribute('#openFilm','href'),await p.locator('#movie').evaluate(v=>v.src))
    const box=await p.locator('#movie').boundingBox()
    assert.ok(box.width>300&&box.height>180&&box.y>0&&box.y+box.height<=844,'movie outside mobile viewport')
    await snap('cinema-film-'+n)
    await p.tap('#media .bar button')
    await p.waitForFunction(()=>document.getElementById('movie').paused)
  }
  await p.tap('#sound')
  await p.tap('#defense .pill')
  for(let i=0;i<6;i++){
    await p.waitForFunction(()=>document.querySelector('#gameStill').naturalWidth>0)
    await p.tap('#screens .next')
  }
  await p.tap('#media .bar button')
  await p.tap('#burger');await p.tap('#links a[href="#islands"]')
  await wait('#planet.ready')
  for(let n=0;n<8;n++){
    await p.tap('#isleTabs button[data-idx="'+n+'"]')
    assert.equal(await p.locator('#islanders button').count(),8)
    assert.equal(await p.getAttribute('#travel','href'),'games/star-isles/index.html?isle='+n)
    await p.waitForTimeout(155)
    await snap('isle-'+n)
  }
  await p.reload();await wait('#planet.ready')
  assert.equal(await p.getAttribute('#travel','href'),'games/star-isles/index.html?isle=7')
  await p.tap('#islanders button:last-child')
  await wait('#nb-library a[href$="visit=64"]')
  await p.evaluate(()=>NebuLibrary.close())
  await p.waitForFunction(()=>location.hash==='#islands')
  await p.tap('#friends [data-library=book]')
  await wait('#nb-library .tile')
  assert.equal(await p.locator('#nb-library .tile').count(),64)
  await p.fill('#nb-library input[type=search]','草莓奶油')
  assert.equal(await p.locator('#nb-library .tile').count(),1)
  await p.evaluate(()=>NebuLibrary.close())
  await p.tap('#lucky');await wait('#nb-library [data-do=redraw]');await p.keyboard.press('Escape')
  await p.goto(home+'#nbb-51-box');await wait('#nb-library a[href$="visit=51"]')
  console.log('PASS sizes, swaps, dialogs, 3 films, 8 islands, selection memory, search, archive links')
  await p.close()
}
;(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const home='http://127.0.0.1:'+server.address().port+'/'
  for(const noGL of [false,true]){
    const browser=await chromium.launch({executablePath:exe,args:noGL?['--disable-webgl']:['--enable-unsafe-swiftshader']})
    try{await check(browser,noGL?pathToFileURL(path.join(root,'index.html')).href:home,noGL)}finally{await browser.close()}
  }
  assert.deepEqual(issues,[])
})().catch(e=>{console.error(e,issues);process.exitCode=1}).finally(()=>server.close())
