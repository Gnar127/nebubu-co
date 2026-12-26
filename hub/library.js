// Character handbook, daily card and original six-question match. Loads artwork on demand.
(() => {
  'use strict';
  const {species, tribes} = window.NEBUBU_DATA;
  const byNum = num => species.find(s => s.num === Number(num));
  const two = n => String(n).padStart(2, '0');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));

  // Match scoring, questions, daily prompts and quiz QR retained from the story edition.
  const ARCHETYPE_OMENS = {
    "热血行动派": { doText: "把拖了三天的那件小事今天先开个头", avoidText: "在还没出发前就反复纠结完美方案" },
    "冷静推演派": { doText: "把复杂思绪列成三条清晰清单再做决定", avoidText: "被外界临时噪音打乱原本的节奏" },
    "细腻共情派": { doText: "给自己泡一杯热饮、认真夸奖今天的自己", avoidText: "把别人的情绪重担全都揽在自己肩上" },
    "深夜慢游派": { doText: "今晚提早半小时放下手机，留一段安静空白", avoidText: "深夜反复翻看让人焦虑的信息流" },
    "好奇收藏派": { doText: "顺手记下今天冒出来的第一个新奇灵感", avoidText: "觉得日常小点子不值一提而随手放过" },
    "松弛禅意派": { doText: "允许自己慢半拍，去窗边吹吹风发呆五分钟", avoidText: "拿别人的进度条来催促自己的步调" },
    "元气管家派": { doText: "只挑今天最重要的一件事稳稳做完就够棒了", avoidText: "把日程塞得太满忘了留出呼吸缝隙" },
    "古灵精怪派": { doText: "换一种好玩的新角度去解决眼前的老问题", avoidText: "被一成不变的惯例困住想象力" }
  };

  function todayStamp() {
    const d = new Date();
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
  }

  function getOmenFor(s) {
    return (
      ARCHETYPE_OMENS[s.archetype] || {
        doText: "保持温柔与好奇，把手头的小事稳稳做好",
        avoidText: "在疲惫时对自己过于苛刻"
      }
    );
  }

  const QR_QUIZ_ROWS = [
    "1111111010011010101111111", "1000001010111000101000001", "1011101011000110001011101",
    "1011101001101111101011101", "1011101011100010101011101", "1000001001010100001000001",
    "1111111010101010101111111", "0000000000011101000000000", "1001111111111011110010111",
    "0000000101010001000111110", "1111001101100011001001001", "1110110010110011001111111",
    "0101101110001000101100001", "1011000100100101000010010", "1110001011011111001011111",
    "1010110010010000000101101", "1010001010100101111110110", "0000000010011101100010110",
    "1111111011110110101010001", "1000001011101101100010010", "1011101010001011111110011",
    "1011101011000100011000011", "1011101001101111000011111", "1000001000000000001110111",
    "1111111011001110101001001"
  ];

  const QUIZ_QUESTIONS = [
    {
      title: "推开星屿任意门，你最想降落到哪片风景里？",
      sub: "第一眼心动的宇宙坐标，往往藏着你的灵魂底色。",
      options: [
        { label: "霓虹闪烁的失重太空港与赛博滑道", hint: "未来感 · 机械 · 光速穿行", t: { cosmos: 5, street: 4 }, e: 14, l: 10 },
        { label: "青花飞檐的东方夜坊与薄雾森林", hint: "雅韵 · 东方 · 灵动自然", t: { eastern: 5, nature: 4 }, c: 14, l: 8 },
        { label: "飘着烤松饼香气的云朵糖果小镇", hint: "治愈 · 甜点 · 暖灯小屋", t: { gourmet: 5, cozy: 4 }, c: 16, e: -4 },
        { label: "飘浮着魔药星尘与古老卷轴的高塔", hint: "神秘 · 秩序 · 占星秘境", t: { arcane: 5, academy: 4 }, l: 14, c: 6 }
      ]
    },
    {
      title: "挑一样随身带着的小物件，你会选哪样？",
      sub: "它能折射出你最舒服的生活质感。",
      options: [
        { label: "一枚能看见星座轨迹的透明水晶仪", hint: "星辰与神秘共鸣", t: { cosmos: 4, arcane: 4, gourmet: 3 }, e: 10, c: 6 },
        { label: "一把刻着朱砂云纹与潮酷贴纸的小折扇", hint: "国风锋芒与街头态度", t: { eastern: 4, street: 4, academy: 3 }, e: 14, l: 10 },
        { label: "一本夹着晒干树叶的柔软棉布手账本", hint: "森海呼吸与睡衣温柔", t: { nature: 4, cozy: 4, cosmos: 3 }, c: 14, e: -6 },
        { label: "一只装满日程卡和微甜水果糖的铁皮盒", hint: "学院秩序与烟火美味", t: { academy: 4, gourmet: 4, street: 3 }, l: 12, e: 6 }
      ]
    },
    {
      title: "难得清闲的周六深夜，你通常会怎么给自己充电？",
      sub: "没有任何催促的时候，灵魂就会露出身形。",
      options: [
        { label: "戴上耳机把节奏拉满，去兜风或挑战高分", hint: "高能释放 · 热血直球", a: { "热血行动派": 5, "古灵精怪派": 3 }, e: 34, l: -12, c: -20, sc: 0.25 },
        { label: "泡杯饮品独自拆解有趣的新点子或看书", hint: "冷静推演 · 好奇收藏", a: { "冷静推演派": 5, "好奇收藏派": 3 }, e: -16, l: 34, c: 4, sc: 0.05 },
        { label: "钻进蓬松被窝听风听雨，彻底放空发呆", hint: "深夜慢游 · 松弛禅意", a: { "深夜慢游派": 5, "松弛禅意派": 4 }, e: -32, l: 4, c: 34, sc: -0.15 },
        { label: "收拾好书桌顺手记下今天的温柔碎片", hint: "细腻共情 · 元气管家", a: { "细腻共情派": 5, "元气管家派": 4 }, e: -4, l: 14, c: 24, sc: -0.05 }
      ]
    },
    {
      title: "突然遇到一件完全没预料到的麻烦事，你第一反应是？",
      sub: "直觉比理性更快一步亮出你的底牌。",
      options: [
        { label: "迅速拆成三步清单，冷静找出最优突破口", hint: "秩序感与全局掌控", a: { "冷静推演派": 4, "元气管家派": 4 }, l: 24, c: 8, trk: 2 },
        { label: "管他那么多，先冲上去试一回合再说！", hint: "行动力比犹豫重要", a: { "热血行动派": 4, "好奇收藏派": 4 }, e: 24, l: -4, trk: -2 },
        { label: "突然脑洞大开，用大家想不到的奇招绕过去", hint: "灵感跳跃 · 拒绝套路", a: { "古灵精怪派": 4, "深夜慢游派": 4 }, e: 6, c: 14, sc: -0.1 },
        { label: "先深呼吸安抚好心情，天塌下来也有办法", hint: "情绪稳定 · 温柔托底", a: { "细腻共情派": 4, "松弛禅意派": 5 }, c: 26, e: -14, sc: 0.1 }
      ]
    },
    {
      title: "理想中贴身陪伴你的小猫搭子，最希望它是哪种气场？",
      sub: "选一个最想把它揣进口袋或放在桌面的模样。",
      options: [
        { label: "袖珍软萌团子，能乖乖窝在掌心眨眼睛", hint: "娇小可爱 · 轻盈无压力", sc_pref: 0.8, trk: -1, slotMod: [0, 4] },
        { label: "全副武装大只佬，带在身边安全感直接拉满", hint: "气场霸气 · 存在感爆棚", sc_pref: 1.35, trk: -1, slotMod: [1, 5] },
        { label: "干净利落小帮手，稳稳蹲在键盘或笔记本旁", hint: "实用日常 · 细腻敏锐", sc_pref: 0.98, trk: 3, slotMod: [2, 6] },
        { label: "带着反差萌与一点神秘故事感的独特伙伴", hint: "个性鲜明 · 越相处越甜", sc_pref: 1.12, trk: 1, slotMod: [3, 7] }
      ]
    },
    {
      title: "你最喜欢哪种颜色的尾尖星核？",
      sub: "四束不同颜色的星光正在与你的电波共振。",
      options: [
        { label: "炽金火花 · 点燃当下的行动力与好运气", hint: "活力充能 · 勇往直前", a: { "热血行动派": 2, "元气管家派": 2 } },
        { label: "深空冰蓝 · 让杂乱的思绪瞬间清澈透亮", hint: "冷静笃定 · 自在笃行", a: { "冷静推演派": 2, "松弛禅意派": 2 } },
        { label: "晚霞甜桃 · 把一整天的疲惫揉成棉花糖", hint: "温柔贴贴 · 满血回蓝", a: { "细腻共情派": 2, "好奇收藏派": 2 } },
        { label: "极光幻紫 · 召唤今天意想不到的浪漫彩蛋", hint: "古灵精怪 · 奇妙频率", a: { "古灵精怪派": 2, "深夜慢游派": 2 } }
      ]
    }
  ];

  const ARCHETYPE_INSIGHTS = {
    "热血行动派": "你身上有极强的开机即战力，不喜欢在原地内耗，只要认定一件事就会发光冲刺。你的星卜卜搭子正是你最好的加速助推器。",
    "冷静推演派": "你在嘈杂世界里总能保持一丝清醒的观测角度，擅长在细节与规律里拼出全局蓝图。这只冷静同频的小猫最懂你的步调。",
    "细腻共情派": "你能精准察觉空气里微妙的情绪起伏，看似平静却总在悄悄照顾身边人。你需要一只同样温柔懂分寸的星卜卜互相取暖。",
    "深夜慢游派": "白天把能量分给世界后，夜晚才是你真正的宇宙主场。这只陪你在凌晨宇宙慢飘的星卜卜，永远不催你赶进度。",
    "好奇收藏派": "你的眼睛对一切新鲜事物都亮晶晶的，哪怕一只独特的配色、一枚小贴纸都能让你开心半天——它和你一样爱收集闪光。",
    "松弛禅意派": "你天生带一点“随他去吧”的可贵松弛感，知道不必按别人的时钟赶路。这只高治愈属性的星卜卜会为你守住每天的发呆时间。",
    "元气管家派": "你既保留了孩子气的热忱，又能把乱糟糟的日常整理出清晰秩序。这只可靠搭子会陪你稳稳拿捏生活的节奏。",
    "古灵精怪派": "脑回路从不按常规出牌就是你的超能力！枯燥的规则留给别人，这只鬼马精灵星卜卜专程来陪你把日常玩出新花样。"
  };

  function computeQuizMatch(answers) {
    const tW = {}, aW = {};
    let eT = 62, lT = 66, cT = 74, scT = 1.0, trkPref = 0;

    answers.forEach((choice, qIdx) => {
      const eff = QUIZ_QUESTIONS[qIdx].options[choice];
      if (eff.t) Object.entries(eff.t).forEach(([k, v]) => { tW[k] = (tW[k] || 0) + v; });
      if (eff.a) Object.entries(eff.a).forEach(([k, v]) => { aW[k] = (aW[k] || 0) + v; });
      eT += eff.e || 0;
      lT += eff.l || 0;
      cT += eff.c || 0;
      scT += eff.sc || 0;
      if (typeof eff.sc_pref === "number") scT = (scT + eff.sc_pref) / 2;
      trkPref += eff.trk || 0;
    });

    const q5 = answers[4], q6 = answers[5];
    const slotMods = QUIZ_QUESTIONS[4].options[q5].slotMod;
    const halfPref = eT > cT || answers[3] === 1 || answers[3] === 3 ? 1 : 0;

    let best = species[0];
    let bestScore = -1e9;

    for (const s of species) {
      let sc = (tW[s.tribe] || 0) * 3.8 + (aW[s.archetype] || 0) * 2.2;
      const st = s.stats;
      const dist =
        Math.abs(st.energy - clamp(eT, 20, 98)) +
        Math.abs(st.logic - clamp(lT, 20, 98)) +
        Math.abs(st.calm - clamp(cT, 20, 98));
      sc -= dist * 0.08;
      const scaleNum = parseFloat(String(s.scale).replace("×", "")) || 1;
      sc -= Math.abs(scaleNum - scT) * 6.0;
      if (trkPref > 0 && s.track === "miniprogram") sc += 2.2;
      if (trkPref < 0 && s.track === "minigame") sc += 1.8;
      const inTribe = (s.num - 1) % 8;
      if (slotMods.includes(inTribe)) sc += 11.0;
      if (inTribe % 4 === q6) sc += 8.0;
      if (Math.floor(inTribe / 4) === halfPref) sc += 4.5;
      if (sc > bestScore) {
        bestScore = sc;
        best = s;
      }
    }

    return { s: best };
  }

  function pickQuizBesties(match) {
    const sameTribe = species.find((x) => x.tribe === match.tribe && x.id !== match.id) || species[0];
    const alt = species.find((x) => x.tribe !== match.tribe && x.archetype !== match.archetype && x.num !== sameTribe.num) || species[1];
    return [
      { tag: "同频死党 · 同族", item: sameTribe },
      { tag: "反差互补 · 异族", item: alt }
    ];
  }

  function drawQuizQr(c, ox, oy, size) {
    const n = QR_QUIZ_ROWS.length;
    const quiet = Math.round(size * 0.08);
    const mod = (size - quiet * 2) / n;
    c.fillStyle = "#FFFFFF";
    c.fillRect(ox, oy, size, size);
    c.fillStyle = "#070B17";
    for (let r = 0; r < n; r++) {
      const row = QR_QUIZ_ROWS[r];
      for (let col = 0; col < n; col++) {
        if (row[col] === "1") c.fillRect(ox + quiet + col * mod, oy + quiet + r * mod, Math.ceil(mod), Math.ceil(mod));
      }
    }
  }

  const paths = {
    close: '<path d="M6 6l12 12M6 18 18 6"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right:'<path d="m9 5 7 7-7 7"/>',
    book: '<path d="M12 6a12 12 0 0 0-10-2v15c3-1 7-1 10 1 3-2 7-2 10-1V4a12 12 0 0 0-10 2Zm0 0v14"/>',
    heart: '<path d="M12 21C9 19 2 14 2 8.4 2 3.6 8 1 12 6c4-5 10-2.4 10 2.4C22 14 15 19 12 21Z"/>',
    search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    share:'<path d="M6 11H4v10h16V11h-2M12 15V3m-5 5 5-5 5 5"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    shuffle:'<path d="M3 6h2q4 0 7 6t7 6h2m-3-3 3 3-3 3M3 18h2q2 0 4-2m6-8q2-2 4-2h2m-3-3 3 3-3 3"/>',
    arrow:'<path d="m5 19 14-14M6 5h13v13"/>',
    star:'<path d="M12 1c1.2 7.8 3.2 9.8 11 11-7.8 1.2-9.8 3.2-11 11C10.8 15.2 8.8 13.2 1 12 8.8 10.8 10.8 8.8 12 1Z" fill="currentColor" stroke="none"/>',
    pick:'<path d="M6 3h12l3 3v15H3V6z"/><path d="M6 3v5h12V3M9 15l3-4 3 4-3 3z"/>',
    save:'<path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4"/>'
  };
  const ico = k => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[k]}</svg>`;
  const btn = (action,label,css='',attrs='') => `<button type="button" class="${css}" data-do="${action}" ${attrs}>${label}</button>`;
  const pic = (s,lazy=true) => `<img src="${s.artWebp}" alt="" width="720" height="720" ${lazy?'loading="lazy"':''} decoding="async">`;
  const shortNames = ['星际','东方','美味','森海','魔法','街头','居家','学院'];
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem('nebubu.library.'+key)) ?? fallback; }
    catch { return fallback; }
  };
  const write = (key,value) => {
    try { localStorage.setItem('nebubu.library.'+key, JSON.stringify(value)); return true; }
    catch { return false; }
  };
  const saved = read('likes',[]);
  const likes = new Set(Array.isArray(saved)?saved.filter(n=>byNum(n)):[]);
  const dialog = document.createElement('dialog');
  const opened = () => dialog.hasAttribute('open');
  dialog.setAttribute('role','dialog');
  dialog.id = 'nb-library';
  dialog.setAttribute('aria-labelledby','nbl-title');
  dialog.setAttribute('aria-modal','true');
  const $ = sel => dialog.querySelector(sel);
  const $$ = sel => [...dialog.querySelectorAll(sel)];
  let tab='book', detail=0, tribe='', query='', onlyLiked=false, lastTile=0, y=0, gridScroll=0;
  let quizAnswers=[], question=0, nick='', fortune=null, draftDay='';
  let trigger, lock, origHash='', hasEntry=false, messageTimer, posterId=0;
  let swipe=null;
  const chosen = () => tab==='fortune'?fortune:tab==='quiz'&&question===QUIZ_QUESTIONS.length?computeQuizMatch(quizAnswers).s:null;
  const filtered = () => {
    const q=query.toLowerCase().trim().replace(/^#/,'');
    return species.filter(s => (!tribe||s.tribe===tribe) && (!onlyLiked||likes.has(s.num)) &&
      (!q||[s.name,s.archetype,s.tribeName,s.habitat,s.id,s.codename,s.colorDna,s.surfaceRole].join(' ').toLowerCase().includes(q)));
  };
  const asPage = id => {
    const key=String(id).toLowerCase();
    if (['codex','index','book'].includes(key)) return 'book';
    if (['quiz','fortune'].includes(key)) return key;
    return species.find(s => s.id===key||s.code.toLowerCase()===key||String(s.num)===key)?.num;
  };
  function setHash(push=false) {
    const id=detail?byNum(detail).id:tab==='book'?'codex':tab;
    try {
      if (push) {
        history.pushState(history.state, '', '#'+id);
        hasEntry=true;
      } else history.replaceState(history.state, '', '#'+id);
    } catch {}
  }
  function open(id='book',group='',viaHash=false) {
    const page=asPage(id);
    if (!page) return;
    const isNew=!opened();
    if (isNew) {
      if (!dialog.parentNode) document.body.append(dialog);
      trigger=document.activeElement;
      origHash=viaHash?'':location.hash;
      hasEntry=false;
      lock=document.documentElement.style.overflow;
      document.documentElement.style.overflow='hidden';
      if (dialog.showModal) dialog.showModal();
      else dialog.setAttribute('open','');
    }
    query=''; onlyLiked=false; lastTile=gridScroll=y=0;
    tribe=tribes.some(t=>t.key===group)?group:'';
    detail=typeof page==='number'?page:0;
    tab=detail?'book':page;
    if (tab==='fortune') drawFortune();
    if (tab==='quiz') {question=0;quizAnswers=[];nick='';}
    render();
    if (!viaHash) setHash(isNew);
  }
  function close(viaHash=false) {
    if (!opened()) return;
    if (dialog.close) dialog.close(); else dialog.removeAttribute('open');
    document.documentElement.style.overflow=lock;
    dialog.replaceChildren();
    if (trigger?.isConnected) trigger.focus({preventScroll:true});
    if (!viaHash) {
      if (hasEntry) history.back();
      else try { history.replaceState(history.state,'',location.pathname+location.search+origHash); } catch {}
    }
  }
  function readHash() {
    const hash=location.hash.slice(1);
    const page=/^\d+$/.test(hash)?null:asPage(hash);
    if (page && (!opened()||page!==(detail||tab))) open(page,'',true);
    else if (!page) close(true);
  }
  function drawFortune(redraw=false) {
    draftDay=todayStamp();
    const record=read('fortune',{});
    const pool=species.filter(s=>s!==fortune);
    fortune=(!redraw&&record.day===draftDay&&byNum(record.num)) || pool[Math.floor(Math.random()*pool.length)];
    write('fortune',{day:draftDay,num:fortune.num});
  }
  function notice(msg) {
    clearTimeout(messageTimer);
    const n=$('.note');
    if (!n) return;
    n.textContent=msg; n.hidden=false;
    messageTimer=setTimeout(()=>n.hidden=true,2500);
  }
  function header() {
    const names={book:'居民图鉴',quiz:'本命测试',fortune:'今日陪伴签'};
    const title=detail?'居民档案':names[tab];
    const nav=detail?btn('back',ico('left')+names[tab],'go-back'):
      ['book','quiz','fortune'].filter(k=>k!==tab).map(k=>btn(k,names[k],'top-link')).join('');
    return `<div class="bar">
      <h2 id="nbl-title">${ico('star')}${title}</h2>
      <div class="nav">${nav}${btn('close',ico('close'),'circle close','aria-label="关闭"')}</div>
    </div>`;
  }
  function book() {
    return `<div class="filters">
      <div class="finder">
        <label>${ico('search')}<input type="search" autocomplete="off" placeholder="找名字、编号或岛屿" aria-label="搜索居民" value="${esc(query)}"></label>
        ${btn('likes',ico('heart')+'喜欢 <span>'+likes.size+'</span>','filter-heart','aria-pressed="'+onlyLiked+'"')}
        ${btn('random',ico('shuffle')+'<span>随机遇见</span>','random','aria-label="随机遇见一只卜卜"')}
      </div>
      <div class="chips" role="group" aria-label="按族群筛选">
        ${btn('tribe','全部','chip','data-key="" aria-pressed="'+(!tribe)+'"')}
        ${tribes.map((t,i)=>btn('tribe',`<i style="background:${t.themeHex}"></i>${shortNames[i]}`, 'chip',`aria-label="${t.name}" data-key="${t.key}" aria-pressed="${t.key===tribe}"`)).join('')}
      </div>
    </div>
    <div class="grid-head" role="status"></div>
    <div class="roster"></div>`;
  }
  function fillBook() {
    const list=filtered();
    const caption=tribes.find(t=>t.key===tribe);
    $('.grid-head').innerHTML=`<b>${caption?caption.name+' · '+caption.habitat:onlyLiked?'我的收藏':query?'搜索结果':'八族伙伴'}</b><span>${list.length} / 64</span>`;
    $('.roster').innerHTML=list.map(s=>btn('show',`<span class="num">${two(s.num)}</span>${likes.has(s.num)?ico('heart'):''}
      ${pic(s)}<strong>${s.name}</strong><small>${s.archetype}</small>`, 'tile',`data-num="${s.num}" style="--tribe:${s.themeHex}"`)).join('') ||
      `<div class="empty"><p>${onlyLiked&&!likes.size?'打开一位居民的档案，点爱心收藏它。':'没有找到这位居民，试试其他名字或族群。'}</p>${btn('reset','查看全部居民','main-btn')}</div>`;
    $('.filter-heart span').textContent=likes.size;
    $('.filter-heart').setAttribute('aria-pressed',String(onlyLiked));
    $$('.chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===tribe)));
  }
  function art(s,arrows=false) {
    const labeled=(key,label)=>btn(key,ico(key),'circle turn '+key,'aria-label="'+label+'"');
    return `<div class="art" style="--tribe:${s.themeHex}">
      <div class="stamp">${s.code}</div>
      ${favButton(s)}
      ${arrows?labeled('left','上一只'):''}
      ${pic(s,false)}
      ${arrows?labeled('right','下一只'):''}
      <strong>${s.codename} · ${s.scale}</strong>
      <a class="photo-pin" href="album/index.html#${s.id}" aria-label="看${s.name}的入队照"><img width="64" height="64" src="assets/team/thumb/${s.id}.webp" alt="">入队照</a>
    </div>`;
  }
  function favButton(s) {
    return btn('like',ico('heart'),'circle like',`aria-pressed="${likes.has(s.num)}" aria-label="收藏${s.name}" data-num="${s.num}"`);
  }
  function stats(s) {
    const labels={energy:'活力',logic:'逻辑',calm:'平静'};
    return `<dl class="traits">${Object.entries(s.stats).map(([k,v])=>
      `<div><dt>${labels[k]}</dt><dd><b>${v}</b><span><i style="width:${v}%"></i></span></dd></div>`).join('')}</dl>`;
  }
  function link(s) {
    if(document.body.classList.contains('static'))return '<a class="main-btn" href="story.html#'+s.id+'">在星屿绘本中查看</a>';
    return `<a class="main-btn" href="games/star-isles/index.html?visit=${s.num}">${ico('globe')}去星屿找它</a>`;
  }
  function links(s) {
    const url=s.num===43?'cards/raincoat/index.html':s.liveHref;
    if (!url) return '';
    const external=url.startsWith('http')?'target="_blank" rel="noreferrer"':'';
    const action=({1:'星轨跃迁',17:'星光蛋糕屋',42:'星光打碟',43:'接住星雨',57:'Nebubu Invest',58:'Nebubu Diary'})[s.num]||'打开作品';
    return `<a href="${url}" class="inline-link" ${external}>${action}${ico('arrow')}</a>`;
  }
  function profile(s) {
    const mates=species.filter(x=>x.tribe===s.tribe);
    return `<div class="spread">
      ${art(s,true)}
      <div class="bio">
        <p class="eyebrow">${s.tribeName} · ${s.archetype}</p>
        <h3>${s.name}</h3>
        <blockquote>${s.voiceLine}</blockquote>
        ${stats(s)}
        <div class="facts"><p><b>住在</b>${s.habitat}</p><p><b>毛色</b>${s.colorDna}</p>
          <p><b>装扮</b>${s.visualSpec.split('｜').at(-1).split('，').slice(1).join('，') || s.visualSpec.split('｜').at(-1)}</p></div>
        <div class="actions">${link(s)}${btn('share',ico('share')+'分享','soft-btn')}${links(s)}</div>
      </div>
    </div>
    <div class="family" aria-label="同族伙伴">
      ${mates.map(x=>btn('show',pic(x,false)+'<span>'+x.name+'</span>','mate',`data-num="${x.num}" aria-current="${x.num===s.num}"`)).join('')}
    </div>`;
  }
  function quiz() {
    if (question===QUIZ_QUESTIONS.length) return result();
    const q=QUIZ_QUESTIONS[question], mascot=byNum([1,43,49,60,51,33][question]);
    return `<div class="spread questions">
      <div class="mascot">${pic(mascot,false)}<span>${mascot.name}</span></div>
      <div class="bio">
        <div class="meter" aria-label="第 ${question+1} 题，共 6 题">
          <strong>${two(question+1)} / 06</strong>${QUIZ_QUESTIONS.map((_,i)=>`<i class="${i<=question?'done':''}"></i>`).join('')}
        </div>
        <h3>${q.title}</h3>
        <div class="options">${q.options.map((item,i)=>
          btn('answer','<b>'+String.fromCharCode(65+i)+'</b>'+item.label,'choice',`data-index="${i}" aria-pressed="${quizAnswers[question]===i}"`)).join('')}</div>
        ${question?btn('previous',ico('left')+'上一题','inline-link'):'<p class="discreet">选最像你的那一个，凭直觉就好。</p>'}
      </div>
    </div>`;
  }
  function result() {
    const {s}=computeQuizMatch(quizAnswers);
    return `<div class="spread">
      ${art(s)}
      <div class="bio">
        <p class="eyebrow">你的本命星卜卜 · ${s.archetype}</p>
        <h3>${s.name}</h3>
        <blockquote>${s.voiceLine}</blockquote>
        ${stats(s)}
        <p class="insight">${ARCHETYPE_INSIGHTS[s.archetype]}</p>
        <label class="nick">海报署名<input type="text" autocomplete="off" maxlength="12" aria-label="海报署名" placeholder="昵称，可留空" value="${esc(nick)}"></label>
        <div class="actions">${btn('poster',ico('save')+'生成海报','main-btn')}${btn('show','查看档案','soft-btn','data-num="'+s.num+'"')}${btn('again','重测','inline-link')}</div>
      </div>
    </div>
    <div class="besties">${pickQuizBesties(s).map(({tag,item})=>btn('show',pic(item,false)+'<span><small>'+tag+'</small>'+item.name+'</span>'+ico('right'),'bestie','data-num="'+item.num+'"')).join('')}</div>`;
  }
  function daily() {
    const s=fortune, omen=getOmenFor(s);
    return `<div class="spread fortune">
      ${art(s)}
      <div class="bio">
        <p class="eyebrow">${draftDay} · ${s.habitat}</p>
        <h3>${s.name}</h3>
        <blockquote>${s.voiceLine}</blockquote>
        <div class="omens"><p><b>宜</b>${omen.doText}</p><p><b>忌</b>${omen.avoidText}</p></div>
        <div class="actions">${btn('poster',ico('save')+'生成签图','main-btn')}${btn('show','查看档案','soft-btn','data-num="'+s.num+'"')}${btn('redraw',ico('shuffle')+'换一签','inline-link')}</div>
      </div>
    </div>`;
  }
  function render(restore=false, focus='') {
    posterId++;
    const html=detail?profile(byNum(detail)):tab==='book'?book():tab==='quiz'?quiz():daily();
    dialog.dataset.page=detail?'profile':tab;
    dialog.innerHTML=header()+`<div class="pages" tabindex="-1" role="region" aria-label="${detail?byNum(detail).name:tab==='quiz'?'本命测试':'星卜卜'}">${html}</div><div class="note" role="status" hidden></div>`;
    const pages=$('.pages');
    if (tab==='book'&&!detail) {
      fillBook();
      if (restore) {
        pages.scrollTop=y;
        $('.chips').scrollLeft=gridScroll;
      } else if (tribe) {
        const chip=$('.chip[aria-pressed="true"]');
        $('.chips').scrollLeft=chip.offsetLeft-16;
      }
    }
    if (detail) {
      const family=$('.family');
      const active=$('.mate[aria-current="true"]');
      family.scrollLeft=active.offsetLeft-family.clientWidth/2+active.clientWidth/2;
    }
    if (tab==='quiz'&&!detail&&question<QUIZ_QUESTIONS.length) {
      dialog.setAttribute('aria-label','本命测试，第 '+(question+1)+' 题');
      $('.pages').setAttribute('aria-label',$('.bio h3').textContent);
    } else dialog.removeAttribute('aria-label');
    const target=focus&&$(focus);
    (target||pages).focus({preventScroll:true});
  }
  function view(n) {
    if (!detail) {
      lastTile=n;
      y=$('.pages').scrollTop;
      gridScroll=$('.chips')?.scrollLeft||0;
    }
    detail=n;
    render();setHash();
  }
  function step(direction) {
    const listed=tab==='book'?filtered():species;
    const pool=listed.some(s=>s.num===detail)&&listed.length>1?listed:species;
    const i=pool.findIndex(s=>s.num===detail);
    detail=pool[(i+direction+pool.length)%pool.length].num;
    render(false,'.turn.'+(direction>0?'right':'left'));setHash();
  }
  function back() {
    detail=0;
    render(true,`[data-do="show"][data-num="${lastTile}"]`);
    setHash();
  }
  function like(b) {
    const n=Number(b.dataset.num);
    if (likes.has(n)) likes.delete(n); else likes.add(n);
    b.setAttribute('aria-pressed',String(likes.has(n)));
    if (!write('likes',[...likes])) notice('浏览器未允许存储，本次收藏仅在当前页面保留。');
    else notice(likes.has(n)?'已收藏 '+byNum(n).name:'已移出收藏');
  }
  async function share() {
    const s=byNum(detail);
    const root=location.protocol==='file:'?'https://nebubu.co/':location.href.split('#')[0];
    const url=root+'#'+s.id;
    if (navigator.share) {
      try { await navigator.share({url,title:'星卜卜 · '+s.name,text:s.voiceLine});return; }
      catch (e) { if (e.name==='AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url);notice('已复制 '+s.name+' 的档案链接'); }
    catch {
      if (!$('.bio')) return;
      let field=$('.share-url');
      if (!field) {
        field=document.createElement('input');
        field.className='share-url';field.readOnly=true;
        field.setAttribute('aria-label','分享链接');
        $('.bio').append(field);
      }
      field.value=url;field.select();notice('选中链接后即可复制');
    }
  }

  // Render a 3:4 card locally. The nickname stays inside the browser.
  async function poster() {
    const s=chosen(), quizCard=tab==='quiz', generation=++posterId;
    const b=$('[data-do="poster"]');
    b.disabled=true;
    try {
      const image=$('.art img');
      if (image.decode) await image.decode();
      if (generation!==posterId) return;
      const cv=document.createElement('canvas');
      cv.width=1080;cv.height=1440;
      const c=cv.getContext('2d');
      const deep='#173a63', paper='#fff8e9', tint=s.themeHex;
      const text=(line,x,y,size,fill=deep,max=900,weight=800)=>{
        c.fillStyle=fill;
        c.font=weight+' '+size+'px "NebuRound","Microsoft YaHei",sans-serif';
        c.fillText(line,x,y,max);
      };
      const sparkle=(x,y,r,col)=>{
        c.save();c.translate(x,y);c.beginPath();
        c.moveTo(0,-r);
        for(let i=0;i<4;i++){c.quadraticCurveTo(.115*r,-.115*r,r,0);c.rotate(Math.PI/2);}
        c.fillStyle=col;c.fill();c.restore();
      };
      c.fillStyle=paper;c.fillRect(0,0,1080,1440);
      c.fillStyle=tint+'24';c.fillRect(0,0,1080,860);
      c.fillStyle=paper;c.beginPath();c.arc(540,446,345,0,2*Math.PI);c.fill();
      c.save();c.clip();c.globalCompositeOperation='multiply';
      c.drawImage(image,180,86,720,720);c.restore();
      text('NEBUBU',64,90,46);
      c.textAlign='right';text(s.code,1016,90,38,tint);c.textAlign='center';
      sparkle(143,297,55,'#ffbe34');sparkle(906,638,42,tint);sparkle(939,566,26,'#ffbe34');
      text(quizCard?(nick.trim()||'我')+'的本命星卜卜':draftDay+'  ·  今日陪伴签',540,844,32);
      text(s.name,540,965,80);
      text(s.tribeName+' · '+s.archetype+' · '+s.habitat,540,1028,32);
      if (quizCard) {
        text(s.voiceLine,540,1110,31,deep,960,600);
        text('活力 '+s.stats.energy+'       逻辑 '+s.stats.logic+'       平静 '+s.stats.calm,540,1184,34,tint);
      } else {
        const omen=getOmenFor(s);
        text('宜   '+omen.doText,540,1113,34);
        text('忌   '+omen.avoidText,540,1180,34);
      }
      c.fillStyle=tint+'1c';c.fillRect(62,1230,956,4);
      c.textAlign='left';
      text(quizCard?'扫码测测你的本命星卜卜':'你和哪只星卜卜最合拍？',70,1322,38);
      text('NEBUBU.CO/#QUIZ',70,1374,27,deep);
      drawQuizQr(c,868,1256,154);
      const src=cv.toDataURL('image/png');
      if (!opened()||generation!==posterId) return;
      const url=`nebubu-${quizCard?'soul':'fortune'}-${s.id}.png`;
      dialog.innerHTML=header()+`<div class="pages poster"><img alt="${s.name}分享海报" src="${src}"><div class="actions">${btn('result','返回','soft-btn')}<a class="main-btn" download="${url}" href="${src}">${ico('save')}保存图片</a></div><p>手机也可以长按图片保存</p></div>`;
      $('[data-do="result"]').focus({preventScroll:true});
    } catch {
      if (generation!==posterId) return;
      if (location.protocol==='file:') {
        b.outerHTML=`<a class="main-btn" href="${s.artWebp}" download="${s.id}.webp">${ico('save')}保存原画</a>`;
        notice('本地文件模式限制海报合成，可先保存角色原画。');
      } else notice('图片暂未加载，请稍后再试。');
    } finally {b.disabled=false;}
  }
  dialog.addEventListener('click',e=>{
    if (e.target===dialog) {
      const r=dialog.getBoundingClientRect();
      if (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) close();
      return;
    }
    const b=e.target.closest('[data-do]');
    if (!b) return;
    const action=b.dataset.do;
    switch (action) {
      case 'book':case 'quiz':case 'fortune': open(action);break;
      case 'back':back();break;
      case 'close':close();break;
      case 'likes': onlyLiked=!onlyLiked;fillBook();$('.pages').scrollTop=0;break;
      case 'random': {
        const list=filtered();
        const pool=list.length?list:species;
        view(pool[Math.floor(Math.random()*pool.length)].num);break;
      }
      case 'reset':open('book');break;
      case 'show':view(Number(b.dataset.num));break;
      case 'tribe':tribe=b.dataset.key;fillBook();$('.pages').scrollTop=0;b.scrollIntoView({block:'nearest',inline:'nearest'});break;
      case 'like':like(b);break;
      case 'left':step(-1);break;
      case 'right':step(1);break;
      case 'share':share();break;
      case 'answer':
        quizAnswers[question++]=Number(b.dataset.index);
        render();break;
      case 'previous':if (question>0) {question--;render();}break;
      case 'again':open('quiz');break;
      case 'redraw':drawFortune(true);render(false,'[data-do="redraw"]');break;
      case 'result':render(false,'[data-do="poster"]');break;
      case 'poster':poster();break;
    }
  });
  dialog.addEventListener('input',e=>{
    if (e.target.type==='search') {query=e.target.value;fillBook();$('.pages').scrollTop=0;}
    if (e.target.closest('.nick')) nick=e.target.value;
  });
  dialog.addEventListener('cancel',e=>{
    e.preventDefault();
    if ($('.poster')) render(false,'[data-do="poster"]');
    else if (detail) back();
    else close();
  });
  dialog.addEventListener('keydown',e=>{
    e.stopPropagation();
    if (!dialog.showModal) {
      if (e.key==='Escape') {close();return;}
      if (e.key==='Tab') {
        const items=$('button:not([disabled]),input,a[href]');
        const i=items.indexOf(e.target);
        if (i<0||(e.shiftKey?i===0:i===items.length-1)) {
          e.preventDefault();
          items[e.shiftKey?items.length-1:0]?.focus();
        }
      }
    }
    if (e.target.matches('input')||e.metaKey||e.ctrlKey||e.altKey) return;
    if (detail&&['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();step(e.key==='ArrowLeft'?-1:1);return;
    }
    if (tab==='quiz'&&!detail&&question<QUIZ_QUESTIONS.length&&/^[1-4]$/.test(e.key)) {
      e.preventDefault();$$('.choice')[Number(e.key)-1]?.click();return;
    }
    if (e.target.matches('.tile,.chip')&&/^Arrow/.test(e.key)) {
      const chip=e.target.matches('.chip');
      const cells=$$(chip?'.chip':'.tile');
      const count=chip?1:getComputedStyle($('.roster')).gridTemplateColumns.split(' ').length;
      const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-count,ArrowDown:count}[e.key];
      const next=cells[cells.indexOf(e.target)+delta];
      e.preventDefault();next?.focus();
    }
  });
  dialog.addEventListener('touchstart',e=>{
    if (!detail||e.touches.length!==1||!e.target.closest('.art')||e.target.closest('button,a')) {swipe=null;return;}
    swipe=e.touches[0];
  },{passive:true});
  dialog.addEventListener('touchend',e=>{
    if (!swipe||!e.changedTouches[0])return;
    const x=e.changedTouches[0].clientX-swipe.clientX;
    const y=e.changedTouches[0].clientY-swipe.clientY;
    swipe=null;
    if (Math.abs(x)>44&&Math.abs(x)>Math.abs(y)*1.6&&detail) step(x>0?-1:1);
  },{passive:true});
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-library]');
    if (!b||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
    e.preventDefault();open(b.dataset.library,b.dataset.tribe);
  });
  window.NebuLibrary={open,close:()=>close(),get isOpen(){return opened();}};
  window.addEventListener('hashchange',readHash);
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',readHash,{once:true});
  else readHash();
})();
