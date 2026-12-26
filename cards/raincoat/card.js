'use strict';

const card = document.querySelector('#card');
const field = document.querySelector('#field');
const umbrella = field.querySelector('.umbrella');
const cat = field.querySelector('.cat');
const canvas = field.querySelector('canvas');
const ctx = canvas.getContext('2d');
const pauseButton = document.querySelector('#pause');
const againButton = document.querySelector('#again');
const hint = document.querySelector('#hint');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const goal = 5;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const rain = Array.from({ length: 42 }, () => ({
  x: Math.random(), y: Math.random(), speed: 0.18 + Math.random() * 0.35
}));
let width, height, radius, roofTop, catWidth;
let target = 0.5, center = 0.5, follower = 0.5, caught = 0, pointer = null;
let elapsed = 0, lastFrame = 0, nextDrop = 0;
let drop = null, beads = [], rings = [];

function resize() {
  width = field.clientWidth;
  height = field.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  radius = umbrella.offsetWidth * 0.483;
  roofTop = umbrella.offsetTop + umbrella.offsetWidth * 0.067;
  catWidth = cat.offsetWidth;
  positionActors();
}

function positionActors() {
  umbrella.style.transform = 'translateX(' + (center * width - umbrella.offsetWidth / 2) + 'px)';
  const catLeft = clamp(follower * width - catWidth * 0.47, 3, width - catWidth - 3);
  cat.style.transform = 'translateX(' + catLeft + 'px)';
}

function roofY(offset) {
  return roofTop + radius * 0.69 * (1 - Math.sqrt(Math.max(0, 1 - offset * offset)));
}

function setState(state) {
  card.dataset.state = state;
  pauseButton.hidden = state === 'ready' || state === 'finished';
  pauseButton.setAttribute('aria-label', state === 'paused' ? '继续游戏' : '暂停游戏');
  pauseButton.firstElementChild.textContent = state === 'paused' ? '▷' : 'Ⅱ';
  againButton.hidden = state !== 'finished';
  hint.textContent = {
    ready: '左右滑动雨伞，接住发光的雨滴',
    playing: '移动雨伞，接住下一滴星雨',
    paused: '已暂停',
    finished: '五滴星雨，接满啦'
  }[state];
}

function reset() {
  target = center = follower = 0.5;
  caught = 0;
  beads = [];
  rings = [];
  drop = { x: 0.37, y: 0.32, speed: 0.20 };
  updateScore();
  setState('ready');
  field.setAttribute('aria-valuenow', '50');
}

function updateScore() {
  document.querySelector('#score').textContent = String(caught);
  const label = '已接住 ' + caught + ' 滴，共 ' + goal + ' 滴';
  document.querySelector('.progress').setAttribute('aria-label', label);
  document.querySelector('#announcement').textContent = caught ? label : '';
}

function moveTo(x) {
  if (card.dataset.state === 'paused' || card.dataset.state === 'finished') return;
  if (card.dataset.state === 'ready') setState('playing');
  target = clamp(x, 0.22, 0.78);
  field.setAttribute('aria-valuenow', String(Math.round((target - 0.22) / 0.56 * 100)));
}

field.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  pointer = event.pointerId;
  field.setPointerCapture(pointer);
  moveTo((event.clientX - field.getBoundingClientRect().left) / width);
});
field.addEventListener('pointermove', event => {
  if (event.pointerId === pointer) moveTo((event.clientX - field.getBoundingClientRect().left) / width);
});
field.addEventListener('lostpointercapture', () => { pointer = null; });
field.addEventListener('keydown', event => {
  const positions = { ArrowLeft: target - 0.07, ArrowRight: target + 0.07, Home: 0.22, End: 0.78 };
  if (Object.hasOwn(positions, event.key)) {
    event.preventDefault();
    moveTo(positions[event.key]);
  }
});
pauseButton.addEventListener('click', () => {
  setState(card.dataset.state === 'paused' ? 'playing' : 'paused');
});
againButton.addEventListener('click', () => { reset(); field.focus(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden && card.dataset.state === 'playing') setState('paused');
  lastFrame = 0;
});

function land(offset) {
  caught++;
  beads.push({ start: offset, end: offset < 0 ? -1 : 1, age: 0 });
  rings.push({ x: drop.x, y: roofY(offset) / height, age: 0 });
  if (!reduced.matches) {
    cat.querySelector('.tail').animate([
      { opacity: 1, scale: 1.6 }, { opacity: 0.55, scale: 1 }
    ], { duration: 650, easing: 'ease-out' });
  }
  updateScore();
  drop = null;
  nextDrop = 0.55;
  if (caught === goal) setState('finished');
}

function advance(dt) {
  const oldCenter = center;
  center += (target - center) * (1 - Math.exp(-25 * dt));
  follower += (center - follower) * (1 - Math.exp(-8 * dt));
  positionActors();
  if (card.dataset.state !== 'playing') return;
  if (!drop) {
    nextDrop -= dt;
    if (nextDrop <= 0) drop = { x: 0.10 + Math.random() * 0.80, y: 0.20, speed: 0.18 + Math.random() * 0.05 };
    return;
  }
  const previousY = drop.y * height;
  drop.y += dt * drop.speed;
  const offset = (drop.x - center) * width / radius;
  const oldOffset = (drop.x - oldCenter) * width / radius;
  if (Math.abs(offset) <= 1 && previousY <= roofY(oldOffset) + 1 && drop.y * height >= roofY(offset)) {
    land(offset);
  } else if (drop.y > 0.89) {
    rings.push({ x: drop.x, y: 0.89, age: 0 });
    drop = null;
    nextDrop = 0.28;
  }
}

function drawDrop() {
  if (!drop) return;
  const idle = card.dataset.state === 'ready' && !reduced.matches;
  const x = drop.x * width, y = drop.y * height + (idle ? 3 * Math.sin(elapsed * 2) : 0);
  const size = clamp(width * 0.025, 8, 13);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.shadowColor = '#78fcff';
  ctx.shadowBlur = 16;
  const glow = ctx.createLinearGradient(0, -1.8, 0, 1);
  glow.addColorStop(0, '#eafffa');
  glow.addColorStop(0.55, '#87edff');
  glow.addColorStop(1, '#368acf');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.moveTo(0, -1.8);
  ctx.bezierCurveTo(0.15, -1, 0.95, -0.45, 0.82, 0.18);
  ctx.bezierCurveTo(0.62, 1.23, -0.75, 1.18, -0.83, 0.16);
  ctx.bezierCurveTo(-0.88, -0.48, -0.25, -1.04, 0, -1.8);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#fffbe0';
  ctx.beginPath();
  ctx.moveTo(0,-0.66); ctx.lineTo(0.14,-0.16); ctx.lineTo(0.52,0);
  ctx.lineTo(0.14,0.13); ctx.lineTo(0,0.55); ctx.lineTo(-0.13,0.13);
  ctx.lineTo(-0.51,0); ctx.lineTo(-0.13,-0.15); ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function draw(dt) {
  ctx.clearRect(0, 0, width, height);
  if (!reduced.matches) {
    ctx.strokeStyle = 'rgba(209,245,255,.25)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    for (const streak of rain) {
      const y = (streak.y + elapsed * streak.speed) % 1;
      const x = ((streak.x - y * 0.08 + 1) % 1) * width;
      ctx.moveTo(x, y * height);
      ctx.lineTo(x - 1, y * height + 8);
    }
    ctx.stroke();
  }
  drawDrop();
  for (const bead of beads) {
    bead.age += dt;
    const progress = Math.min(1, bead.age / 0.54);
    const offset = bead.start + (bead.end - bead.start) * progress * progress;
    const fall = Math.max(0, bead.age - 0.54);
    const x = center + offset * radius / width;
    if (progress === 1 && bead.edgeX === undefined) bead.edgeX = x;
    ctx.fillStyle = 'rgba(212,252,255,' + Math.max(0, 1 - fall * 2) + ')';
    ctx.beginPath();
    ctx.arc((bead.edgeX ?? x) * width, roofY(offset) + fall * fall * height, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  beads = beads.filter(bead => bead.age < 1.04);
  for (const ring of rings) {
    ring.age += dt;
    ctx.strokeStyle = 'rgba(183,247,255,' + Math.max(0, 0.9 - ring.age) + ')';
    ctx.beginPath();
    ctx.ellipse(ring.x * width, ring.y * height, 4 + ring.age * 35, 2 + ring.age * 8, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rings = rings.filter(ring => ring.age < 0.9);
}

function frame(now) {
  const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0;
  lastFrame = now;
  if (card.dataset.state !== 'paused') {
    elapsed += dt;
    advance(dt);
    draw(dt);
  }
  requestAnimationFrame(frame);
}

new ResizeObserver(resize).observe(field);
cat.querySelector('img').addEventListener('load', resize);
resize();
reset();
requestAnimationFrame(frame);
