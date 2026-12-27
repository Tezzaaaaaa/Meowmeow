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

class Cat {
  constructor(slot, { mini=false, loopId=null, onDone=null } = {}){
    this.mini = mini; this.loopId = loopId; this.onDone = onDone;
    this.el = document.createElement('div');
    this.el.className = 'cat' + (mini ? ' mini' : '');
    
    // One consistent, scalable cat illustration. The previous sprite extraction mixed
    // head-only crops, captions and unrelated poses, so animations changed the cat.
    this.el.innerHTML = `<div class="cat-bubble"></div><div class="cat-spin"><div class="cat-flip">
      <svg class="cat-art" viewBox="0 0 280 210" role="img" aria-label="Fluffy shaggy black ragdoll cat">
        <defs>
          <linearGradient id="coat" x2=".2" y2="1"><stop stop-color="#242329"/><stop offset=".55" stop-color="#111115"/><stop offset="1" stop-color="#08080b"/></linearGradient>
          <linearGradient id="fur" x2="0" y2="1"><stop stop-color="#29282e"/><stop offset="1" stop-color="#0b0b0e"/></linearGradient>
        </defs>
        <g id="tail">
          <path d="M104 169 C79 190 43 192 24 170 C5 149 12 119 31 105 C47 92 69 99 73 116 C77 132 63 145 50 139 C39 134 43 120 51 119 C31 113 23 139 39 157 C54 174 78 168 96 150Z" fill="url(#coat)" stroke="#050507" stroke-width="4" stroke-linejoin="round"/>
          <path d="M20 137l-9-15 17 8m-8 30-7-14 17 8m24 32-17-2 13-9m25-70-12-13 18 7" fill="#111115" stroke="#050507" stroke-width="2"/>
        </g>
        <g id="body">
          <path d="M91 179 C79 157 87 126 105 112 C119 99 145 94 166 101 C193 110 207 137 207 169 L202 190 Q194 198 179 194 L107 194 Q91 192 91 179Z" fill="url(#coat)" stroke="#050507" stroke-width="4" stroke-linejoin="round"/>
          <path d="M102 145l-13 12 18-4-5 18 17-13 4 19 12-17 10 19 7-19 14 16 2-19 15 9-7-22" fill="url(#fur)" stroke="#08080a" stroke-width="2"/>
          <path d="M113 181q-9 10-3 15m20-14q-7 9-3 14m39-15q7 8 4 14" fill="none" stroke="#333238" stroke-width="2" opacity=".55"/>
        </g>
        <g id="legs" fill="url(#coat)" stroke="#050507" stroke-width="3.5" stroke-linejoin="round">
          <path id="leg-back" d="M111 153 Q95 166 99 188 Q103 200 127 197 L143 188 L139 168Z"/>
          <path id="leg-front" d="M158 145 Q148 167 153 190 Q158 202 181 197 L191 187 L181 166Z"/>
          <path id="paw-back" d="M98 186q-8 12 8 14h29q13-3 5-14l-17-5Z"/>
          <path id="paw-front" d="M151 187q-7 13 10 15h29q13-4 4-15l-17-5Z"/>
        </g>
        <g id="head">
          <path d="M78 76 L69 12 Q68 1 81 10 L126 48Z" fill="url(#coat)" stroke="#050507" stroke-width="4" stroke-linejoin="round"/>
          <path d="M157 49 L202 8 Q215 0 212 17 L205 83Z" fill="url(#coat)" stroke="#050507" stroke-width="4" stroke-linejoin="round"/>
          <path d="M82 25L79 14L113 50Z" fill="#bd8290"/><path d="M169 48L204 14L197 65Z" fill="#bd8290"/>
          <path d="M69 84l-13 7 17 1-16 15 21-5-11 18 22-9-5 19 20-12 10 18 8-18 17 18 5-20 18 14 1-20 19 11-5-20 18 8-10-18 15 1-14-15 C211 52 182 33 141 34 C99 32 72 51 69 84Z" fill="url(#coat)" stroke="#050507" stroke-width="4" stroke-linejoin="round"/>
          <path d="M75 115l-18 18 22-6-8 20 22-14 5 18 14-18m89-18 17 18-21-6 8 20-22-14-5 18-14-18" fill="#111115" stroke="#050507" stroke-width="2"/>
          <path d="M82 62l-10-12m112 10 13-13" stroke="#39383e" stroke-width="2" opacity=".55"/>
        </g>
        <g id="face">
          <g id="eyes">
            <ellipse cx="111" cy="86" rx="16" ry="19" fill="#fff"/><ellipse cx="170" cy="86" rx="16" ry="19" fill="#fff"/>
            <ellipse cx="117" cy="89" rx="4.5" ry="6" fill="#08080a"/><ellipse cx="176" cy="89" rx="4.5" ry="6" fill="#08080a"/>
            <circle cx="119" cy="84" r="2.5" fill="#fff"/><circle cx="178" cy="84" r="2.5" fill="#fff"/>
          </g>
          <path id="nose" d="M135 111q6-5 12 0l-6 7Z" fill="#171216" stroke="#050507" stroke-width="1.5"/>
          <path id="mouth" d="M141 118q-7 8-14 3m14-3q8 8 15 3" fill="none" stroke="#050507" stroke-width="2.5" stroke-linecap="round"/>
          <g id="whiskers" fill="none" stroke="#08080a" stroke-width="1.7" stroke-linecap="round"><path d="M101 112L53 105M102 119L48 122M181 112L228 104M180 119L234 122"/></g>
        </g>
        <g id="fur-detail" fill="none" stroke="#39383e" stroke-width="1.8" stroke-linecap="round" opacity=".6"><path d="M88 135l-8 12m23-5-5 13m91-20 8 12m-23-5 5 13M121 162l-5 11m47-11 5 11"/></g>
      </svg>
    </div></div><div class="cat-shadow"></div>`;
    slot.appendChild(this.el);
    this.spinEl = this.el.querySelector('.cat-spin');
    this.flipEl = this.el.querySelector('.cat-flip');
    this.bubbleEl = this.el.querySelector('.cat-bubble');
    this.artEl = this.el.querySelector('.cat-art');
    this.parts = Object.fromEntries(['tail','body','head','legs','leg-back','leg-front','paw-back','paw-front','eyes','mouth','whiskers'].map(id => [id, this.el.querySelector('#'+id)]));
    this.frameIndex = -1;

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
    this.state = id; this.stateTime = 0; this.particleT = 0.4; this.frameIndex = -1;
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

  renderPose(progress, anim){
    const id=this.state, frameCount=anim.frames;
    const frame=Math.min(frameCount-1,Math.floor(progress*frameCount));
    if(frame===this.frameIndex && id!=='walk' && id!=='run') return;
    this.frameIndex=frame;
    const t=frame/frameCount, wave=Math.sin(t*Math.PI*2), half=Math.sin(t*Math.PI);
    const set=(part,transform)=>{if(this.parts[part])this.parts[part].setAttribute('transform',transform);};
    let bodyY=0, bodyX=0, bodyR=0, headY=0, headR=0, tailR=wave*10, tailY=0;
    let legA=0,legB=0,pawA=0,pawB=0,eyeScale=1,mouthOpen=0,whiskerR=0;
    switch(id){
      case 'idle': bodyY=-1.5*wave; headY=-1.2*wave; tailR=wave*13; eyeScale=(frame%13===0?.12:1); break;
      case 'walk': bodyY=-3*Math.abs(wave); bodyR=wave*1.4; legA=wave*18; legB=-wave*18; tailR=wave*17; break;
      case 'run': bodyY=-6*Math.abs(wave); bodyR=wave*3; legA=wave*34; legB=-wave*34; pawA=-wave*18; pawB=wave*18; tailR=wave*24; break;
      case 'sit': bodyY=3; bodyR=-2; headY=-2*wave; tailR=wave*8; legA=-10;legB=-10; break;
      case 'look': headR=Math.sin(t*Math.PI*4)*12; headY=-2*Math.abs(wave); eyeScale=frame%12===0?.15:1; tailR=wave*9; break;
      case 'lie': bodyY=12*half; bodyR=8*half; headY=6*half; legA=24*half;legB=22*half;tailR=-10+wave*7; break;
      case 'sleep': bodyY=5+2*wave; headY=4+wave; headR=-5; eyeScale=.08; tailR=wave*5; break;
      case 'stretch': bodyY=12*half; bodyX=10*half; bodyR=12*half; headY=8*half; headR=-14*half;legA=35*half;legB=30*half;tailR=30*half;break;
      case 'groom': headR=10+Math.sin(t*Math.PI*6)*8; headY=4; pawA=-40+Math.sin(t*Math.PI*6)*8; eyeScale=.25;break;
      case 'play': bodyY=-12*half; bodyR=-10*half; headR=12*wave; pawA=-48*half; pawB=20*half;tailR=wave*32;break;
      case 'jump': bodyY=-28*half; bodyR=-5*half; headY=-4*half;legA=-25*half;legB=25*half;tailR=wave*25;break;
      case 'land': bodyY=10*half; bodyR=8*half;legA=20*half;legB=20*half;tailR=-15*half;break;
      case 'roll': bodyR=360*t; headR=wave*15; bodyY=-5*half;tailR=wave*25;break;
      case 'scratch': headR=-4; legB=-55+Math.abs(wave)*15; pawB=-30+Math.abs(wave)*12;eyeScale=.5;break;
      case 'yawn': headY=-4*half; mouthOpen=half;eyeScale=.4+half*.6;whiskerR=wave*3;break;
      case 'meow': headY=-3*half; mouthOpen=half;headR=wave*3;whiskerR=wave*2;break;
    }
    set('body',`translate(${bodyX} ${bodyY}) rotate(${bodyR} 140 140)`);
    set('head',`translate(0 ${headY}) rotate(${headR} 140 100)`);
    set('tail',`rotate(${tailR} 86 145) translate(0 ${tailY})`);
    set('legs',`translate(0 ${bodyY*.3})`);
    set('leg-back',`rotate(${legA} 91 158)`);
    set('paw-back',`rotate(${pawA} 91 188)`);
    set('leg-front',`rotate(${legB} 166 158)`);
    set('paw-front',`rotate(${pawB} 166 188)`);
    set('eyes',`translate(0 ${(1-eyeScale)*90}) scale(1 ${eyeScale})`);
    if(this.parts.mouth){
      this.parts.mouth.setAttribute('d',mouthOpen>0.05
        ? `M140 114q-7 ${9+mouthOpen*15} 0 ${mouthOpen*18}q8 ${-mouthOpen*18} 15 ${-mouthOpen*18}`
        : 'M140 114q-7 9-15 3m15-3q8 9 15 3');
    }
    set('whiskers',`rotate(${whiskerR} 140 110)`);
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
    this.renderPose(p, anim);
    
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
