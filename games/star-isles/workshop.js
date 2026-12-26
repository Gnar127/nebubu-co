import { ico } from './icons.js';

// In species order. Each job has its own tools, materials or small piece of local life.
const tasks = [
  '安全带的三枚锁扣松了', '入弯前校正三个路标', '机甲的关节偏了一点', '灯塔的光要穿过三面镜子',
  '把三段电路转到同一方向', '校正板底的磁浮片', '让三枚齿轮的刻线对齐', '雷达天线收到了杂音',

  '给狮鼓排一串对称的灯', '补上瓷瓶另一半的花纹', '剑穗两边各缺一串珠子', '给两串铜钱穿上对称的彩结',
  '补齐鱼灯另一边的鳞片', '给玉臼刻上对称的月纹', '给签筒两边印上吉祥纹', '摆好桥畔两边的茶点碟',

  ['星莓奶油花', '挞底', '奶油', '星莓'],
  ['焦糖布丁', '白糖', '清水', '布丁'],
  ['海盐汽水', '冰块', '汽水', '海盐'],
  ['菌菇汤面', '热汤', '细面', '香菇'],
  ['黑巧松露', '黑巧', '奶油', '可可'],
  ['蜜糖华夫', '华夫饼', '蜂蜜', '果粒'],
  ['三角饭团', '白饭', '鱼松', '海苔'],
  ['芋泥波波', '芋泥', '小芋圆', '奶茶'],

  ['给三株幼苗浇水', '嫩芽', 3],
  ['循着海流寻找三枚贝壳', '贝壳', 'shell'],
  ['标记树根下的三丛菌菇', '蘑菇', 'cap'],
  ['捡起礁石边三颗亮晶晶的海星', '海星', 'star'],
  ['量一量三朵积云的厚度', '白云', 6],
  ['找到三片雪花清出练习道', '雪花', 'snow'],
  ['收集叶尖的三滴星露', '露珠', 'drop'],
  ['找向阳的三块地插上叶签', '太阳', 'sun'],

  '让同源的星晶重新聚在一起', '替盾面补上配对的龙鳞', '找出密室里成双的脚印', '认出牌堆里的两对星牌',
  '给每个许愿瓶找一个伙伴', '把相同的骰面拼到一起', '找出长镜里成对的倒影', '配齐烧瓶上刻的两组符文',

  ['在涂鸦墙两边喷星星', '左墙', '右墙'],
  ['跟着谱子切换两张唱片', '左盘', '右盘'],
  ['穿着雨靴踩一段小调', '左脚', '右脚'],
  ['交替穿过围巾上的彩线', '左针', '右针'],
  ['跟拍划过街角的两道光', '左窗', '右窗'],
  ['跟着狮鼓练一套轻拳', '左拳', '右拳'],
  ['踩着节拍换脚转圈', '左脚', '右脚'],
  ['把糖泡泡弹向两边的圆环', '左环', '右环'],

  ['把松软的云絮填进枕头', '小团', '大团'],
  ['嗷呜，攒满小恐龙的勇气', '轻叫', '大吼'],
  ['给新纸箱贴上星星胶带', '短条', '长条'],
  ['在日历上涂一格温暖的颜色', '细笔', '宽笔'],
  ['把松软的浴巾卷到标记处', '小卷', '大卷'],
  ['慢慢把晨铃调到刚好听得见', '轻调', '重调'],
  ['把空白信笺沿虚线折好', '窄折', '宽折'],
  ['把书签夹到昨晚读完的那一页', '翻一页', '翻两页'],

  ['给星市的货价分账', '果摊', '茶庄', '花店'],
  ['给日记盖上对应的日期章', '昨天', '今天', '明天'],
  ['给画册选一抹对应的颜色', '朝霞', '晴空', '松林'],
  ['将线索送回脚印的发现地', '桥头', '客厅', '门口'],
  ['照邮票上的图案分发星信', '空港', '星坊', '海湾'],
  ['给帽子里藏的牌配上花色', '星星', '月亮', '太阳'],
  ['给新词卡选对图案', '书本', '信件', '地图'],
  ['把图纸交到对应的工地', '花园', '剧场', '学院']
];

const art = {
  shell: '<path fill="#ffb196" d="M10 21 3 13Q-1 4 12 3q13 1 9 10l-7 8z"/><path d="M7 6l4 12m1-14v14m5-12-4 12"/>',
  cap: '<path fill="#fff4d6" d="M10 10 8 20q4 2 8 0l-2-10z"/><path fill="#fc8973" d="M3 13q-1-10 9-10t9 10Z"/><path stroke="#fff6cc" stroke-width="3" d="M8 9h.1M13 6h.1M17 10h.1"/>',
  snow: '<path stroke="#3581ac" d="M2 12h20M7 3l10 18M7 21 17 3M4 9l3 3-3 3m16-6-3 3 3 3M8 7h4V3m0 18v-4h4M8 17h4m0-10h4"/>',
  drop: '<path fill="#74cfe9" d="M12 2Q5 10 5 14a7 7 0 0 0 14 0q0-4-7-12Z"/><path stroke="white" d="M8 14q0 3 3 4"/>',
  ok: '<path d="m5 12 5 5 9-10" stroke-width="3"/>',
  berry: '<path fill="#fa8673" d="M12 7C-1 3 3 17 12 22 21 17 25 3 12 7Z"/><path fill="#a1ce73" d="M11 6 5 3l1 5 6-1 6 1 1-5-6 3V2Z"/><path d="M8 12h.1m6-1h.1m-3 5h.1"/>',
  bowl: '<path fill="#9dd6c7" d="M2 10h20q0 8-10 10Q2 18 2 10Z"/><path d="M8 21h8M6 7q6-5 12 0M16 7l5-5"/>',
  dial: '<circle cx="12" cy="12" r="10" fill="#30466d"/><path stroke="#ffdc77" fill="#ffdc77" d="m12 4 4 12-4-2-4 2z"/><circle cx="12" cy="12" r="1.3" fill="#fff7d6"/>'
};
const mark = key => art[key]
  ? '<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + art[key] + '</svg>'
  : ico(key);

const style = `<style>
.workshop{margin:12px 0 6px;text-align:center;color:#293858;container-type:inline-size}
.workshop .wk-guide{min-height:45px;padding:5px 8px;border-radius:14px;background:#f5e9ce;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px;font-weight:800;line-height:1.4}
.workshop .wk-prompt{font-size:15px;font-weight:800;line-height:1.4;margin:0 0 8px}
.workshop .wk-tip{margin-top:9px;font-size:13px;font-weight:650;line-height:1.4;color:#5e584c;min-height:19px}
.workshop .wk-tip[data-warn]{color:#a34137}
.workshop .wk-keys{margin-top:9px;display:flex;gap:7px;justify-content:center}
.workshop .wk-key{flex:1;min-width:0;max-width:116px;min-height:66px;font-size:14px;font-weight:800;background:#fffef7;border:1px solid #d7cba9;border-bottom:3px solid #ccb78b;border-radius:15px;display:flex;flex-direction:column;line-height:1.2;align-items:center;justify-content:center;gap:3px;padding:4px 0;touch-action:manipulation}
.workshop .wk-key:not(:disabled):hover,.workshop .wk-lit{background:#ffecad;border-color:#dfad56}
.workshop .wk-key:disabled,.workshop .wk-ok{color:#155950;background:#c5e6d6;border-color:#88bea6;opacity:1;transform:none}
.workshop svg{vertical-align:middle;height:24px;width:24px;flex-shrink:0}
.workshop .wk-key svg{height:30px;width:30px}
.workshop .wk-key[data-symbol="3"] svg,.workshop .wk-key[data-symbol="6"] svg{color:#247166}
.workshop .wk-step,.workshop .wk-bar{display:inline-grid;place-items:center;min-width:32px;height:33px;border-radius:10px;padding:0 5px}
.workshop .wk-step svg{width:21px;height:21px}
.workshop .wk-now{background:#ffda73;color:#513118;box-shadow:0 2px 0 #d89535}
.workshop .wk-bar{min-width:0;flex:1;max-width:52px;background:#dccda9;box-shadow:inset 0 2px 1px #6f581922}
.workshop .wk-bar.wk-full{background:#2d817b;color:#fff7ce}
.workshop .wk-dial svg{transform:rotate(var(--angle));transition:transform .24s}
.workshop .wk-mirror{border-left:2px dashed #a18c68;height:26px}
.workshop .wk-card{color:#fff8df;background:#344c72;padding:5px 10px;border-radius:10px}
@container(max-width:320px){.workshop .wk-guide{font-size:13px;gap:4px;padding:5px}.workshop .wk-keys{gap:5px}.workshop .wk-key{font-size:13px}.workshop .wk-step{min-width:29px;padding:0 3px}}
</style>`;


// Stable DOM buttons retain keyboard focus. All handlers belong to this instance.
export function workshop(el, num, done) {
  const tribe = Math.floor((num - 1) / 8);
  const slot = (num - 1) % 8;
  const task = tasks[num - 1];
  el.innerHTML = style + `<section class="workshop">
    <div class="wk-prompt"></div><div class="wk-guide"></div>
    <div class="wk-keys"></div><div class="wk-tip" role="status"></div>
  </section>`;
  const box = el.querySelector('.workshop');
  const guide = box.querySelector('.wk-guide');
  const keys = box.querySelector('.wk-keys');
  const tip = box.querySelector('.wk-tip');
  const text = typeof task === 'string' ? task : task[0];
  box.querySelector('.wk-prompt').textContent = text;
  const buttons = [];
  let finished = false;
  function say(message, warn = false) {
    tip.textContent = message;
    tip.toggleAttribute('data-warn', warn);
  }
  function complete() {
    if (finished) return;
    finished = true;
    buttons.forEach(b => { b.disabled = true; });
    say('完成啦，谢谢你搭把爪！');
    done();
  }
  function add(symbol, label, html, onTap) {
    const button = el.ownerDocument.createElement('button');
    button.type = 'button';
    button.className = 'wk-key';
    button.dataset.key = buttons.length;
    button.dataset.symbol = symbol;
    button.setAttribute('aria-label', label);
    button.innerHTML = html;
    button.addEventListener('click', () => {
      if (!finished && !button.disabled) onTap(button);
    });
    keys.appendChild(button);
    buttons.push(button);
    return button;
  }
  const step = (s, cls = '') => '<span class="wk-step ' + cls + '">' + s + '</span>';

  if (tribe === 0) {
    // A quarter turn each tap. Aligned dials latch.
    let aligned = 0;
    const paint = () => {
      guide.innerHTML = mark('star') + '将三枚指针都转向上方　' + aligned + ' / 3';
      say('轻点表盘，指针会顺时针转四分之一圈');
    };
    for (let i = 0; i < 3; i++) {
      let angle = i === slot % 3 ? 180 : 270;
      const b = add('dial', '', mark('dial'), () => {
        angle += 90;
        update();
        if (angle === 360) {
          b.disabled = true;
          aligned++;
          paint();
          if (aligned === 3) complete();
        }
      });
      b.classList.add('wk-dial');
      function update() {
        b.style.setProperty('--angle', angle + 'deg');
        b.setAttribute('aria-label', '第' + (i+1) + '枚指针，朝' + ['下', '左', '上'][angle/90-2]);
      }
      update();
    }
    paint();
    return;
  }

  if (tribe === 3) {
    // Find all three specimens among two distractors.
    const [, name, target] = task;
    const symbols = ['berry', 'cap', 'drop', 'shell', 'sun', 'star', 'snow', 6, 3];
    const ids = symbols.filter(s => s !== target);
    const labels = ['星莓', '蘑菇', '露珠', '贝壳', '太阳', '海星', '雪花', '白云', '嫩芽'];
    const picks = [target, ids[slot], target, target, ids[(slot + 3) % ids.length]];
    let found = 0;
    guide.dataset.symbol = target;
    const paint = () => {
      guide.innerHTML = '找出图中的' + mark(target) + name + '　' + found + ' / 3';
      say('点出三个和上方一样的图案');
    };
    for (let i = 0; i < 5; i++) {
      const symbol = picks[(i + slot) % 5];
      add(symbol, labels[symbols.indexOf(symbol)], mark(symbol), b => {
        if (target !== symbol) return say('再看看轮廓，找一找' + name + '。', true);
        b.innerHTML = mark('ok');
        b.disabled = true;
        found++;
        paint();
        if (found === 3) complete();
      });
    }
    paint();
    return;
  }

  if (tribe === 4) {
    // Pair exposed runes. A mismatched tap moves selection to the new rune.
    const runes = ['star', 'walk', 'heart', 'moon', 'sun', 'berry', 'snow', 'drop'];
    const names = ['星辰', '箭羽', '心形', '月亮', '日光', '星莓', '雪花', '水滴'];
    const layouts = [[0,1,0,1],[1,0,0,1],[0,1,1,0]];
    let first = null, pairs = 0;
    const paint = () => {
      guide.innerHTML = '两两配对　' + [0,1].map(i => step(mark(i < pairs ? 'ok' : 4), i < pairs ? 'wk-ok' : '')).join('');
      say('连续点两枚相同的图案');
    };
    layouts[slot % 3].forEach((kind, i) => {
      const id = (slot + kind * 3) % runes.length;
      const b = add(runes[id], '第' + (i + 1) + '枚，' + names[id], mark(runes[id]), () => {
        if (first) {
          first.classList.remove('wk-lit');
          first.setAttribute('aria-pressed','false');
          if (first === b) { first = null; paint(); return; }
          if (first.dataset.symbol === b.dataset.symbol) {
            b.disabled = first.disabled = true;
            first = null;
            pairs++;
            paint();
            if (pairs === 2) complete();
            return;
          }
          say('换一组，给刚点亮的图案找个伴。', true);
        } else {
          say('再找一枚一样的。');
        }
        first = b;
        b.setAttribute('aria-pressed','true');
        b.classList.add('wk-lit');
      });
      b.setAttribute('aria-pressed','false');
    });
    paint();
    return;
  }

  if (tribe === 6) {
    // A gentle counting puzzle. The meter never resets on a mistake.
    let count = 0;
    const paint = () => {
      guide.innerHTML = Array.from({length:5}, (_,i) =>
        '<span class="wk-bar' + (i < count ? ' wk-full' : '') + '">' + (i < count ? mark('star') : '') + '</span>'
      ).join('');
      say('刚好填满五格就好，还差 ' + (5-count) + ' 格');
    };
    task.slice(1).forEach((label,i) => {
      add(i, label + '，加' + (i+1) + '格', mark(i ? 'moon' : 6) + '<b>' + label + '　+' + (i+1) + '</b>', () => {
        if (count + i + 1 > 5) return say('只差一格了，试试「' + task[1] + '」。', true);
        count += i + 1;
        paint();
        if (count === 5) complete();
      });
    });
    paint();
    return;
  }


  // Mirror, recipe, rhythm and mail sorting each show a different kind of visual cue.
  let order, labels, symbols, draw, hint, retry;
  let n = 0;
  const seq = render => order.map((key,i) => step(
    render(key,i), i < n ? 'wk-ok' : i === n ? 'wk-now' : ''
  )).join('');
  if (tribe === 1) {
    symbols = ['star', 'moon', 'sun'];
    labels = ['星', '月', '日'];
    order = [slot % 3, (slot + (slot%2 ? 1 : 2)) % 3];
    draw = () => order.slice().reverse().map(k => step(mark(symbols[k]))).join('') +
      '<span class="wk-mirror"></span>' +
      seq((k,i) => i < n ? mark(symbols[k]) : '？');
    hint = '像照镜子一样，从中间向右补齐图案';
    retry = () => '看看虚线左边第' + (n+1) + '个图案。';
  } else if (tribe === 2) {
    labels = task.slice(1);
    symbols = [
      ['bowl',2,'berry'],['star','drop',2],['snow','drop','star'],['drop','bowl','cap'],
      ['bowl',2,'cap'],[2,'drop','berry'],['bowl','star',3],['cap','berry','drop']
    ][slot];
    const shuffle = [[1,2,0],[2,0,1],[2,1,0],[1,0,2]][slot%4];
    order = [0,1,2].map(i => shuffle.indexOf(i));
    labels = shuffle.map(i => labels[i]);
    symbols = shuffle.map(i => symbols[i]);
    draw = () => seq(k => labels[k]);
    hint = '按食谱从左到右加入食材';
    retry = () => '下一样是' + labels[order[n]] + '，别放错啦。';
  } else if (tribe === 5) {
    labels = task.slice(1);
    symbols = ['arrow','arrow'];
    order = [...['0101','1101','0110','1001','0010','1011','0100','1010'][slot]].map(Number);
    draw = () => seq(k => (k ? '右' : '左'));
    hint = '按上面的顺序点左右两边，快慢都可以';
    retry = () => '不用重来，下一拍点「' + labels[order[n]] + '」。';
  } else {
    labels = task.slice(1);
    symbols = [
      ['berry',3,'sun'],['moon','sun','star'],['heart','drop',3],['map','heart','walk'],
      [0,1,'shell'],['star','moon','sun'],['book','mail','map'],[3,'music',7]
    ][slot];
    order = [slot%3, (slot+2)%3, (slot+1)%3];
    draw = () => '第 ' + (n+1) + ' 件　' + '<span class="wk-card">' + mark(symbols[order[n]]) + '</span>' +
      '　共三件';
    hint = '看清上面的印记，点下方对应的格子';
    retry = () => '印记没对上，再看一眼。';
  }
  function paint() {
    guide.dataset.next = order[n];
    guide.innerHTML = draw();
    say(hint);
  }
  labels.forEach((label, i) => {
    const button = add(symbols[i], label, mark(symbols[i]) + '<b>' + label + '</b>', b => {
      if (i !== order[n]) return say(retry(),true);
      if (tribe !== 5) b.disabled = true;
      n++;
      if (n === order.length) {
        guide.innerHTML = mark('ok') + '完成';
        complete();
      } else paint();
    });
    if (tribe === 5 && i === 0) button.querySelector('svg').style.transform = 'scaleX(-1)';
  });
  paint();
}
