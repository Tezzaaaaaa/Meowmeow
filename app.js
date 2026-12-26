const ANIMATIONS = [
  { id:'idle',      label:'Idle',         frames:16, total:32, duration:4,    loop:true,  desc:'Sits quietly, breathing and blinking.' },
  { id:'walk',      label:'Walk',         frames:16, total:16, duration:0.72, loop:true,  desc:'Walking smoothly.' },
  { id:'run',       label:'Run',          frames:12, total:12, duration:0.44, loop:true,  desc:'Running fast to catch the cursor.' },
  { id:'sit',       label:'Sit',          frames:16, total:32, duration:4,    loop:true,  desc:'Sits up attentively.' },
  { id:'look',      label:'Look Around',  frames:16, total:32, duration:3.2,  loop:true,  desc:'Looks left, right, and up.' },
  { id:'lie',       label:'Lie down',     frames:16, total:32, duration:2.1,  loop:true,  desc:'Flops down, ready to rest.' },
  { id:'sleep',     label:'Sleep',        frames:16, total:32, duration:3.6,  loop:true,  desc:'Sleeping peacefully (Zzz).' },
  { id:'stretch',   label:'Stretch',      frames:16, total:24, duration:2.8,  loop:false, desc:'Big downward-dog stretch.' },
  { id:'groom',     label:'Groom',        frames:16, total:32, duration:3.0,  loop:true,  desc:'Licks paw and washes face.' },
  { id:'play',      label:'Play',         frames:16, total:24, duration:1.2,  loop:false, desc:'Swipes paw playfully.' },
  { id:'jump',      label:'Jump',         frames:12, total:12, duration:0.6,  loop:false, desc:'Leaps up into the air.' },
  { id:'land',      label:'Land',         frames:10, total:10, duration:0.5,  loop:false, desc:'Lands on paws softly.' },
  { id:'roll',      label:'Roll Over',    frames:16, total:32, duration:1.5,  loop:false, desc:'Rolls onto his back for a belly rub.' },
  { id:'scratch',   label:'Scratch Ear',  frames:16, total:20, duration:1.0,  loop:true,  desc:'Scratches ear with hind leg.' },
  { id:'yawn',      label:'Yawn',         frames:16, total:42, duration:2.8,  loop:false, desc:'Wide open mouth and big yawn.' },
  { id:'meow',      label:'Meow',         frames:16, total:28, duration:1.1,  loop:false, desc:'Happy little meow.' },
];
const ANIM = Object.fromEntries(ANIMATIONS.map(a => [a.id, a]));
const BUBBLES = {
  idle:'', walk:'', run:'', sit:'…', look:'?', lie:'', sleep:'Zzz',
  stretch:'stretch~', groom:'mlem', play:'swish!', jump:'hup!', land:'plop',
  roll:'belly rub?', scratch:'scritch', yawn:'yawn…', meow:'meow!'
};

const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const lerp = (a,b,t)=>a+(b-a)*t;

// Map animations to the extracted sprite images from the sheet.
// We have assets/cat_0.png through assets/cat_26.png, plus cat1.gif (animated)
const STATE_IMGS = {
  idle: ['cat1.gif'], // use the animated gif for idle!
  sit: ['assets/cat_0.png', 'assets/cat_1.png'],
  look: ['assets/cat_2.png', 'assets/cat_3.png', 'assets/cat_4.png'],
  walk: ['assets/cat_8.png', 'assets/cat_9.png', 'assets/cat_10.png', 'assets/cat_11.png'],
  run: ['assets/cat_12.png', 'assets/cat_13.png'],
  jump: ['assets/cat_14.png'],
  land: ['assets/cat_15.png'],
  lie: ['assets/cat_16.png'],
  sleep: ['assets/cat_17.png'],
  stretch: ['assets/cat_18.png'],
  groom: ['assets/cat_19.png'],
  play: ['assets/cat_20.png', 'assets/cat_21.png'],
  roll: ['assets/cat_23.png', 'assets/cat_24.png'],
  scratch: ['assets/cat_25.png'],
  yawn: ['assets/cat_26.png'],
  meow: ['assets/cat_5.png', 'assets/cat_6.png']
};

// Preload all images to prevent flickering
const PRELOADED = {};
Object.values(STATE_IMGS).flat().forEach(src => {
  if(!PRELOADED[src]){
    const img = new Image();
    img.src = src;
    PRELOADED[src] = img;
  }
});

class Cat {
  constructor(slot, { mini=false, loopId=null, onDone=null } = {}){
    this.mini = mini; this.loopId = loopId; this.onDone = onDone;
    this.el = document.createElement('div');
    this.el.className = 'cat' + (mini ? ' mini' : '');
    
    // One consistent, scalable cat illustration. The previous sprite extraction mixed
    // head-only crops, captions and unrelated poses, so animations changed the cat.
    this.el.innerHTML = `<div class="cat-bubble"></div><div class="cat-spin"><div class="cat-flip">
      <svg class="cat-art" viewBox="0 0 260 190" role="img" aria-label="Fluffy black ragdoll cat">
        <defs>
          <linearGradient id="fur" x2="0" y2="1"><stop stop-color="#303039"/><stop offset=".55" stop-color="#17171e"/><stop offset="1" stop-color="#09090d"/></linearGradient>
          <linearGradient id="ruff" x2="0" y2="1"><stop stop-color="#41414b"/><stop offset="1" stop-color="#17171e"/></linearGradient>
        </defs>
        <path class="cat-tail" d="M73 133 C34 147 18 126 25 98 C29 79 48 77 59 91 C69 104 53 113 45 105 C38 99 43 91 49 94 C35 71 12 82 10 105 C5 147 37 169 81 153Z" fill="url(#fur)" stroke="#08080b" stroke-width="3" stroke-linejoin="round"/>
        <path d="M55 145 C53 112 75 91 119 89 C163 87 195 107 205 151 L199 165 L62 165Z" fill="url(#fur)" stroke="#08080b" stroke-width="3"/>
        <path d="M105 99 C91 119 91 145 111 165 L147 165 C164 143 165 119 149 99 C140 87 117 87 105 99Z" fill="url(#ruff)" opacity=".95"/>
        <path d="M81 75 L76 25 Q75 14 86 23 L116 50Z" fill="#17171e" stroke="#08080b" stroke-width="4" stroke-linejoin="round"/>
        <path d="M151 49 L183 21 Q194 14 192 29 L185 78Z" fill="#17171e" stroke="#08080b" stroke-width="4" stroke-linejoin="round"/>
        <path d="M84 36 L85 25 L106 49Z M166 47 L188 26 L181 61Z" fill="#a9788c"/>
        <path d="M70 81 C71 48 97 36 132 37 C168 36 194 55 194 88 C194 121 168 137 132 137 C96 137 69 116 70 81Z" fill="url(#fur)" stroke="#08080b" stroke-width="3"/>
        <path d="M78 98 Q64 119 78 124 L91 111 M184 99 Q199 119 185 125 L173 111" fill="none" stroke="#393943" stroke-width="7" stroke-linecap="round"/>
        <path d="M99 83 Q111 72 123 84" fill="none" stroke="#07070a" stroke-width="4" stroke-linecap="round"/>
        <path d="M143 84 Q155 72 168 83" fill="none" stroke="#07070a" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="111" cy="91" rx="9" ry="12" fill="#9edcff"/><ellipse cx="156" cy="91" rx="9" ry="12" fill="#9edcff"/>
        <ellipse cx="113" cy="92" rx="3" ry="7" fill="#101018"/><ellipse cx="158" cy="92" rx="3" ry="7" fill="#101018"/>
        <circle cx="115" cy="87" r="2.5" fill="#fff"/><circle cx="160" cy="87" r="2.5" fill="#fff"/>
        <path d="M130 105 L137 105 L133.5 110Z" fill="#d88d9f"/><path d="M133 110 Q127 117 120 113 M134 110 Q141 117 148 113" fill="none" stroke="#08080b" stroke-width="2.5" stroke-linecap="round"/>
        <g fill="none" stroke="#777783" stroke-width="1.8" stroke-linecap="round"><path d="M91 108 L57 101 M91 114 L54 116 M174 108 L211 100 M174 114 L215 116"/></g>
        <path d="M79 124 l-8 13 13-5 4 13 8-13 M177 124 l8 13-13-5-4 13-8-13" fill="#202029"/>
        <path d="M90 151 Q104 162 115 151 M151 151 Q164 162 176 151" fill="none" stroke="#08080b" stroke-width="5" stroke-linecap="round"/>
        <path d="M104 164 Q132 173 160 164" fill="none" stroke="#09090d" stroke-width="4" stroke-linecap="round"/>
      </svg>
    </div></div><div class="cat-shadow"></div>`;
    slot.appendChild(this.el);
    this.spinEl = this.el.querySelector('.cat-spin');
    this.flipEl = this.el.querySelector('.cat-flip');
    this.bubbleEl = this.el.querySelector('.cat-bubble');
    this.artEl = this.el.querySelector('.cat-art');

    this.state = loopId || 'idle';
    this.stateTime = 0;
    this.locked = false;
    this.facing = 1;
    this.particleT = 0.5;
    this.bubbleText = '';
    this.progressEl = null;
    this.setState(this.state, true);
  }

  setState(id, silent=false){
    if(!ANIM[id]) return;
    this.state = id; this.stateTime = 0; this.particleT = 0.4;
    this.el.className = 'cat' + (this.mini ? ' mini' : '') + ' state-' + id;
    this.locked = !ANIM[id].loop;
    
    if(id === 'meow' && !silent) playMeow();
    if(id === 'roll' && !silent) playRoll();
    this.updateBubble();
    if(this.onDone) this.onDone(id);
  }

  updateBubble(){
    const txt = BUBBLES[this.state] || '';
    if(txt !== this.bubbleText){
      this.bubbleText = txt;
      this.bubbleEl.textContent = txt;
      this.bubbleEl.classList.toggle('show', !!txt);
    }
  }

  spawnParticle(text, color, dx=0, dy=-10){
    const s = document.createElement('span');
    s.className = 'cat-particle'; s.textContent = text;
    s.style.color = color; s.style.left = `calc(58% + ${dx}px)`; s.style.top = dy + 'px';
    s.style.fontSize = (this.mini ? '13px' : '18px');
    this.el.appendChild(s);
    setTimeout(()=>s.remove(), 1700);
  }

  update(dt){
    const anim = ANIM[this.state];
    this.stateTime += dt;
    let p = clamp(this.stateTime / anim.duration, 0, 1);

    if(this.stateTime >= anim.duration){
      if(anim.loop || this.loopId){
        this.stateTime %= anim.duration; p = clamp(this.stateTime / anim.duration, 0, 1);
      } else {
        this.locked = false;
        this.setState('idle');
        p = 0;
      }
    }

    let spin = 0, bobY = 0;
    
    if(this.state === 'sleep'){
      this.particleT -= dt;
      if(this.particleT <= 0){ this.particleT = 1.3; this.spawnParticle('Z', '#2a7ab8', 18, -14); }
    } else if (this.state === 'roll'){
      spin = p * 360;
      bobY = -Math.sin(p*Math.PI)*10;
    } else if (this.state === 'walk' || this.state === 'run'){
      bobY = -Math.abs(Math.sin(p*Math.PI*4))*6;
    } else if (this.state === 'jump'){
      bobY = -Math.sin(p*Math.PI)*40;
    }

    this.spinEl.style.transform = `translateY(${bobY}px) rotate(${spin}deg)`;
    this.flipEl.style.transform = `scaleX(${this.facing})`;
    
    if(this.progressEl) this.progressEl.style.width = (p*100) + '%';
    return p;
  }
}

/* ---------- sound ---------- */
let actx = null, soundOn = false;
function audio(){ if(!actx) actx = new (window.AudioContext||window.webkitAudioContext)(); if(actx.state==='suspended') actx.resume(); return actx; }
function playMeow(){
  if(!soundOn) return;
  try{
    const ctx = audio(), t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(520, t);
    o.frequency.linearRampToValueAtTime(820, t+0.12);
    o.frequency.linearRampToValueAtTime(310, t+0.38);
    f.type='lowpass'; f.frequency.value = 1400;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.16, t+0.06);
    g.gain.exponentialRampToValueAtTime(0.001, t+0.42);
    o.connect(f); f.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+0.45);
  }catch(e){}
}
function playRoll(){
  if(!soundOn) return;
  try{
    const ctx = audio(), t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type='triangle'; o.frequency.setValueAtTime(300,t); o.frequency.exponentialRampToValueAtTime(700,t+0.3);
    g.gain.setValueAtTime(0.05,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.35);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+0.4);
  }catch(e){}
}

/* ---------- main cat + playground ---------- */
const room = document.getElementById('room');
const trail = document.getElementById('trail');
const mainSlot = document.getElementById('mainCatSlot');
const hudState = document.getElementById('hudState');
const hudSpeed = document.getElementById('hudSpeed');
const hudPos = document.getElementById('hudPos');
const roomHint = document.getElementById('roomHint');

const mainCat = new Cat(mainSlot, { mini:false });
const CAT_W = 190, CAT_H = 150;
let pos = { x: 120, y: 300 }, vel = { x:0, y:0 };
let target = { x: pos.x, y: pos.y };
let followOn = true, trailOn = true, speedFactor = 1;
let idleTime = 0, manualTimer = 0, trailT = 0, pointerInside = false;

function roomSize(){ return { w: room.clientWidth, h: room.clientHeight }; }
function clampPos(p){
  const { w, h } = roomSize();
  p.x = clamp(p.x, 6, Math.max(6, w - CAT_W - 6));
  p.y = clamp(p.y, 120, Math.max(120, h - CAT_H - 8));
  return p;
}
function placeCat(){
  clampPos(pos);
  mainCat.el.style.left = '0px'; mainCat.el.style.top = '0px';
  mainCat.el.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
}
placeCat();

function spawnPawPrint(){
  if(!trailOn) return;
  const d = document.createElement('div');
  d.className = 'paw-print';
  d.style.left = (pos.x + CAT_W/2 + (mainCat.facing*18)) + 'px';
  d.style.top = (pos.y + CAT_H - 8) + 'px';
  d.style.setProperty('--r', (Math.random()*30-15) + 'deg');
  d.innerHTML = `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="68" rx="26" ry="20" fill="#17171d"/><circle cx="22" cy="38" r="10" fill="#17171d"/><circle cx="42" cy="26" r="11" fill="#17171d"/><circle cx="62" cy="26" r="11" fill="#17171d"/><circle cx="80" cy="38" r="10" fill="#17171d"/></svg>`;
  trail.appendChild(d);
  setTimeout(()=>d.remove(), 1500);
}

function trigger(id){
  mainCat.setState(id);
  manualTimer = ANIM[id].loop ? 4 : ANIM[id].duration + 0.1;
  idleTime = 0;
  syncButtons();
}

room.addEventListener('pointermove', (e)=>{
  pointerInside = true; roomHint.classList.add('gone');
  const r = room.getBoundingClientRect();
  const px = e.clientX - r.left, py = e.clientY - r.top;
  target = clampPos({ x: px - CAT_W/2, y: py - CAT_H*0.55 });
  if(mainCat.state === 'sleep' && !mainCat.locked){ trigger('yawn'); }
});
room.addEventListener('pointerleave', ()=>{ pointerInside = false; });
room.addEventListener('pointerdown', (e)=>{
  const r = room.getBoundingClientRect();
  const px = e.clientX - r.left, py = e.clientY - r.top;
  const cx = pos.x + CAT_W/2, cy = pos.y + CAT_H/2;
  const dist = Math.hypot(px-cx, py-cy);
  if(dist < 78){
    trigger('meow');
    mainCat.spawnParticle('♥', '#e88aa0', 10, -12);
  } else {
    mainCat.facing = px >= cx ? 1 : -1;
    trigger('play');
  }
});
room.addEventListener('dblclick', ()=> trigger('roll'));
window.addEventListener('resize', placeCat);

/* controls */
const animButtons = document.getElementById('animButtons');
ANIMATIONS.forEach(a=>{
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = a.label; b.dataset.id = a.id;
  b.addEventListener('click', ()=>trigger(a.id));
  animButtons.appendChild(b);
});
function syncButtons(){
  animButtons.querySelectorAll('button').forEach(b=>{
    b.classList.toggle('active', b.dataset.id === mainCat.state);
  });
}
document.getElementById('optFollow').addEventListener('change', e=>{ followOn = e.target.checked; });
document.getElementById('optTrail').addEventListener('change', e=>{ trailOn = e.target.checked; });
document.getElementById('optSound').addEventListener('change', e=>{ soundOn = e.target.checked; if(soundOn) audio(); });
const speedInput = document.getElementById('optSpeed');
speedInput.addEventListener('input', ()=>{
  speedFactor = speedInput.value / 100;
  document.getElementById('speedVal').textContent = speedInput.value + '%';
});
document.getElementById('btnWake').addEventListener('click', ()=>trigger('yawn'));
document.getElementById('btnReset').addEventListener('click', ()=>{
  const { w, h } = roomSize();
  pos = { x: w/2 - CAT_W/2, y: h - CAT_H - 40 }; target = { ...pos }; vel = {x:0,y:0};
  trigger('idle');
});
document.getElementById('heroMeow').addEventListener('click', ()=>{
  document.getElementById('playground').scrollIntoView({ behavior:'smooth' });
  setTimeout(()=>trigger('meow'), 350);
});
window.addEventListener('keydown', (e)=>{
  if(e.target.matches('input,textarea')) return;
  const k = e.key.toLowerCase();
  if(e.key === ' '){ e.preventDefault(); trigger('meow'); }
  else if(k === 'r') trigger('roll');
  else if(k === 's') trigger('stretch');
  else if(k === 'j') trigger('jump');
  else if(k === 'p') trigger('play');
  else if(k === 'escape') trigger('yawn');
});

/* main loop */
let last = performance.now();
function frame(now){
  const dt = Math.min(0.05, (now - last)/1000); last = now;

  if(manualTimer > 0) manualTimer -= dt;

  // --- movement AI ---
  let speed = Math.hypot(vel.x, vel.y);
  if(!mainCat.locked && manualTimer <= 0){
    const dx = target.x - pos.x, dy = target.y - pos.y;
    const dist = Math.hypot(dx, dy);
    if(followOn && pointerInside && dist > 14){
      idleTime = 0;
      const maxSpeed = 340 * speedFactor;
      const want = clamp(dist * 4.2, 55, maxSpeed);
      const vx = (dx/dist)*want, vy = (dy/dist)*want;
      vel.x = lerp(vel.x, vx, Math.min(1, dt*7));
      vel.y = lerp(vel.y, vy, Math.min(1, dt*7));
      const st = Math.hypot(vel.x, vel.y) > 165 ? 'run' : 'walk';
      if(mainCat.state !== st) mainCat.setState(st);
    } else {
      vel.x = lerp(vel.x, 0, Math.min(1, dt*8));
      vel.y = lerp(vel.y, 0, Math.min(1, dt*8));
      if(followOn && pointerInside){
        idleTime += dt;
        if(idleTime > 11 && mainCat.state !== 'sleep') mainCat.setState('sleep');
        else if(idleTime > 7 && mainCat.state !== 'lie') mainCat.setState('lie');
        else if(idleTime > 3.5 && mainCat.state !== 'sit') mainCat.setState('sit');
        else if(idleTime <= 3.5 && mainCat.state !== 'idle' && ['sit','lie','sleep'].includes(mainCat.state)) mainCat.setState('idle');
      }
    }
  } else {
    vel.x = lerp(vel.x, 0, Math.min(1, dt*8));
    vel.y = lerp(vel.y, 0, Math.min(1, dt*8));
  }
  speed = Math.hypot(vel.x, vel.y);
  pos.x += vel.x*dt; pos.y += vel.y*dt;
  if(Math.abs(vel.x) > 12) mainCat.facing = vel.x > 0 ? 1 : -1;

  if(speed > 40 && (mainCat.state === 'walk' || mainCat.state === 'run')){
    trailT -= dt;
    if(trailT <= 0){ trailT = mainCat.state === 'run' ? 0.09 : 0.16; spawnPawPrint(); }
  }

  placeCat();
  mainCat.update(dt);
  syncButtons();

  hudState.textContent = mainCat.state;
  hudSpeed.textContent = Math.round(speed) + ' px/s';
  hudPos.textContent = `${Math.round(pos.x)}, ${Math.round(pos.y)}`;

  sheetCats.forEach(c => c.update(dt));
  heroCats.forEach(c => c.update(dt));

  requestAnimationFrame(frame);
}

/* ---------- sheet + hero previews ---------- */
const sheetGrid = document.getElementById('sheetGrid');
const sheetCats = [];
ANIMATIONS.forEach(a=>{
  const card = document.createElement('article');
  card.className = 'sheet-card';
  card.innerHTML = `
    <div class="sheet-stage"></div>
    <h3>${a.label}</h3>
    <p class="meta">${a.frames} of ${a.total} frames · ${a.duration}s</p>
    <p class="desc">${a.desc}</p>
    <div class="progress"><i></i></div>`;
  sheetGrid.appendChild(card);
  const cat = new Cat(card.querySelector('.sheet-stage'), { mini:true, loopId:a.id });
  cat.progressEl = card.querySelector('.progress i');
  sheetCats.push(cat);
});
document.getElementById('sheetFrames').textContent = ANIMATIONS.reduce((s,a)=>s+a.frames,0);
document.getElementById('sheetCount').textContent = ANIMATIONS.length;

const heroStrip = document.getElementById('heroStrip');
const heroCats = [];
['idle','walk','meow','sleep'].forEach(id=>{
  const d = document.createElement('div');
  d.className = 'mini';
  d.innerHTML = `<p>${ANIM[id].label}</p>`;
  heroStrip.appendChild(d);
  heroCats.push(new Cat(d, { mini:true, loopId:id }));
});

/* boot */
mainCat.setState('sit');
manualTimer = 1.0;
setTimeout(()=>{ if(mainCat.state === 'sit'){ mainCat.setState('idle'); manualTimer = 0; } }, 1000);
requestAnimationFrame(frame);
