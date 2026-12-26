// Generate a readable companion to the in-game handbook from the same two sources.
import fs from 'node:fs'
import {life,legends,prologue} from './life.js'
const {tribes,species}=JSON.parse(fs.readFileSync(new URL('../../data/species-64.json',import.meta.url),'utf8').replace(/^\uFEFF/,''))
const rows=['# 星光镜海居民录','',prologue,'',
'八族、栖息地、编号、名字与人格沿用[星卜卜物种档案](../../data/species-64.json)。家、工位、作息、故事和岛间来往是这版游戏的扩写。按手账里的名字搜索，就可以去找它或拜访家门。','',
'[进入星屿大世界](index.html) · [八岛全景](../../nebubu-animate/star-isles/World.png) · [居民合影](../../nebubu-animate/star-isles/Residents.png) · [全部房屋](../../nebubu-animate/star-isles/Homes.png)','']
if(life.length!==species.length||tribes.length!==legends.length)throw Error('Resident or island count mismatch')
const seen=new Set()
for(let n=1;!seen.has(n);n=life[n-1].to)seen.add(n)
if(seen.size!==64||life[[...seen].at(-1)-1].to!==1)throw Error('Broken gift route')
for(const [i,t] of tribes.entries()){
  const l=legends[i]
  rows.push('## '+t.habitat+' · '+t.name,'',l.story,'','每天 19:30 的庆典是「'+l.ceremony+'」。','',
    '| 编号 | 居民与人格 | 住处 | 工作地点 | 一起做的事 | 送给谁 |',
    '|---|---|---|---|---|---|')
  const local=species.slice(i*8,i*8+8)
  for(const c of local){
    const j=life[c.num-1]
    if(c.habitat!==t.habitat)throw Error(c.name+' habitat mismatch')
    rows.push('| '+[String(c.num).padStart(2,'0'),c.name+' · '+c.archetype,j.home,j.work,j.act,j.item+' → '+species[j.to-1].name].join(' | ')+' |')
  }
  rows.push('','| 居民 | 早上 | 白天 | 傍晚 |','|---|---|---|---|')
  for(const c of local){
    const j=life[c.num-1]
    rows.push('| '+[c.name,j.morning,j.doing,j.evening].join(' | ')+' |')
  }
  rows.push('')
}
fs.writeFileSync(new URL('./Residents.md',import.meta.url),rows.join('\n'))
