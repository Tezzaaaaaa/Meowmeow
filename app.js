/* Meowmeow — black ragdoll cat cursor
   16 animations replicated from the reference sheet, re-drawn as SVG.
   No images: one procedural SVG cat, posed per-frame in JS. */

const ANIMATIONS = [
  { id:'idle',      label:'Idle',         frames:16, total:32, duration:4,    loop:true,  desc:'Breathing, blinking, tail sway. His default state.' },
  { id:'walk',      label:'Walk',         frames:16, total:16, duration:0.72, loop:true,  desc:'Diagonal leg cycle, gentle bob. Shown when you move slowly.' },
  { id:'run',       label:'Run',          frames:12, total:12, duration:0.44, loop:true,  desc:'Gallop gait, ears back, body stretched. Shown when you move fast.' },
  { id:'sit',       label:'Sit',          frames:16, total:32, duration:4,    loop:true,  desc:'Sits up, tail wrapped round, watches you.' },
  { id:'loading',   label:'Loading',      frames:16, total:32, duration:3.2,  loop:true,  desc:'Sitting with a paw up, waiting for the page.' },
  { id:'lie',       label:'Lie down',     frames:16, total:32, duration:2.1,  loop:true,  desc:'Flops down, legs tucked, head low.' },
  { id:'sleep',     label:'Sleep',        frames:16, total:32, duration:3.6,  loop:true,  desc:'Eyes shut, slow deep breathing, Zzz.' },
  { id:'wake',      label:'Wake up',      frames:16, total:42, duration:2.8,  loop:false, desc:'Lie → sit → stand, with a big yawn and a shake.' },
  { id:'leftPaw',   label:'Left paw',     frames:16, total:16, duration:0.42, loop:false, desc:'Raises his left front paw. Click the floor.' },
  { id:'rightPaw',  label:'Right paw',    frames:16, total:16, duration:0.42, loop:false, desc:'Raises his right front paw. Click again.' },
  { id:'bothPaws',  label:'Both paws',    frames:16, total:20, duration:0.52, loop:false, desc:'Both paws up — begging for treats.' },
  { id:'spinFall',  label:'Spin & fall',  frames:16, total:48, duration:3.6,  loop:false, desc:'Spins 360°, then flops over. Double-click him.' },
  { id:'purrTurn',  label:'Purr & turn',  frames:16, total:40, duration:2.6,  loop:false, desc:'Vibrates with purrs, hearts, and turns around.' },
  { id:'stretch',   label:'Stretch',      frames:16, total:24, duration:2.8,  loop:false, desc:'Front-leg stretch, body long, tail up.' },
  { id:'meow',      label:'Meow',         frames:16, total:28, duration:1.1,  loop:false, desc:'Head up, mouth wide, “meow!” Click him.' },
  { id:'roll',      label:'Roll',         frames:16, total:24, duration:0.64, loop:false, desc:'Rolls right over onto his back.' },
];
const ANIM = Object.fromEntries(ANIMATIONS.map(a => [a.id, a]));
const BUBBLES = {
  idle:'', walk:'', run:'', sit:'…', loading:'loading…', lie:'', sleep:'Zzz',
  wake:'yawn…', leftPaw:'paw!', rightPaw:'paw!', bothPaws:'please?', spinFall:'whee!',
  purrTurn:'purrr…', stretch:'stretch~', meow:'meow!', roll:'roll!',
};

const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const lerp = (a,b,t)=>a+(b-a)*t;
const TAU = Math.PI*2;

function legSVG(cls, fill){
  return `<g class="c-leg ${cls}"><rect x="-8" y="0" width="16" height="30" rx="8" fill="${fill}"/><ellipse cx="2" cy="32" rx="11" ry="6" fill="${fill}"/></g>`;
}
function catSVG(){
  return `
  <svg class="cat-svg" viewBox="0 0 240 180" aria-hidden="true">
    <g class="c-body">
      <g class="c-tail">
        <path d="M62 100 C34 96 14 74 18 44 C20 28 30 14 44 10 C40 24 42 36 50 46 C60 58 72 66 80 74 C86 86 78 100 62 100 Z" fill="url(#furGrad)"/>
        <path d="M30 58 Q40 50 52 54 M26 38 Q36 30 46 34" stroke="#454552" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
      </g>
      ${legSVG('leg-bf','url(#furFar)')}
      ${legSVG('leg-ff','url(#furFar)')}
      <path d="M58 108 Q50 80 80 66 Q110 52 142 62 Q170 72 174 96 Q178 122 152 136 Q118 150 86 140 Q60 132 58 108 Z" fill="url(#furGrad)"/>
      <ellipse cx="105" cy="126" rx="38" ry="15" fill="#26262f" opacity=".55"/>
      <path d="M148 92 Q170 100 168 122 Q162 140 144 134 Q136 118 142 104 Q145 96 148 92 Z" fill="url(#chestGrad)"/>
      <path d="M150 108 L160 114 L150 120 L158 126" stroke="#b9b9c8" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${legSVG('leg-bn','url(#furGrad)')}
      ${legSVG('leg-fn','url(#furGrad)')}
      <g class="c-head">
        <g class="c-ear ear-l"><path d="M152 40 L140 10 L170 26 Z" fill="url(#furGrad)"/><path d="M152 34 L146 18 L162 28 Z" fill="#7a5566"/></g>
        <g class="c-ear ear-r"><path d="M186 34 L192 6 L210 28 Z" fill="url(#furGrad)"/><path d="M192 28 L196 14 L204 26 Z" fill="#7a5566"/></g>
        <path d="M140 70 Q138 40 168 32 Q200 24 214 48 Q226 70 210 92 Q192 110 168 102 Q144 94 140 70 Z" fill="url(#furGrad)"/>
        <path d="M142 84 L128 92 L144 96 L132 104 L150 104 Z" fill="url(#furGrad)"/>
        <path d="M206 84 L220 90 L206 96 L218 102 L204 102 Z" fill="url(#furGrad)"/>
        <path d="M168 32 L176 18 L184 30 L192 20 L198 34 Z" fill="#1e1e26"/>
        <ellipse cx="182" cy="80" rx="7" ry="4" fill="#e88aa0" opacity=".35"/>
        <ellipse cx="160" cy="82" rx="6" ry="3.5" fill="#e88aa0" opacity=".28"/>
        <g class="c-eye2"><ellipse cx="166" cy="64" rx="6" ry="8" fill="url(#eyeGrad)" stroke="#121218" stroke-width="1.2"/><ellipse cx="166" cy="64" rx="2" ry="5" fill="#0a0a0f"/><circle cx="164" cy="61" r="1.6" fill="#fff"/></g>
        <g class="c-eye"><ellipse cx="190" cy="62" rx="8" ry="10" fill="url(#eyeGrad)" stroke="#121218" stroke-width="1.5"/><ellipse cx="190" cy="62" rx="2.6" ry="6.5" fill="#0a0a0f"/><circle cx="187" cy="58" r="2.2" fill="#fff"/><circle cx="193" cy="66" r="1.2" fill="#fff" opacity=".8"/></g>
        <ellipse cx="202" cy="84" rx="10" ry="7" fill="#3a3a46"/>
        <path d="M202 76 L210 76 L206 82 Z" fill="#e88aa0" stroke="#b85a70" stroke-width="1"/>
        <path d="M206 84 Q202 90 196 88 M206 84 Q210 90 214 88" stroke="#0f0f13" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <g class="c-mouth"><ellipse cx="205" cy="90" rx="7" ry="6" fill="#5a1f2e"/><ellipse cx="205" cy="93" rx="4" ry="3" fill="#e88aa0"/></g>
        <path d="M214 80 L232 76 M214 84 L234 84 M214 88 L232 92" stroke="#d9d9e3" stroke-width="1" opacity=".8" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`;
}

const HIPS = { 'leg-bf':[80,128], 'leg-bn':[100,132], 'leg-ff':[146,128], 'leg-fn':[162,132] };
const LEG_ORDER = ['leg-bf','leg-bn','leg-ff','leg-fn'];

class Cat {
  constructor(slot, { mini=false, loopId=null, onDone=null } = {}){
    this.mini = mini; this.loopId = loopId; this.onDone = onDone;
    this.el = document.createElement('div');
    this.el.className = 'cat' + (mini ? ' mini' : '');
    this.el.innerHTML = `<div class="cat-bubble"></div><div class="cat-spin"><div class="cat-flip">${catSVG()}</div></div><div class="cat-shadow"></div>`;
    slot.appendChild(this.el);
    this.spinEl = this.el.querySelector('.cat-spin');
    this.flipEl = this.el.querySelector('.cat-flip');
    this.bubbleEl = this.el.querySelector('.cat-bubble');
    this.bodyEl = this.el.querySelector('.c-body');
    this.tailEl = this.el.querySelector('.c-tail');
    this.headEl = this.el.querySelector('.c-head');
    this.earL = this.el.querySelector('.ear-l');
    this.earR = this.el.querySelector('.ear-r');
    this.eyeEl = this.el.querySelector('.c-eye');
    this.eye2El = this.el.querySelector('.c-eye2');
    this.mouthEl = this.el.querySelector('.c-mouth');
    this.legs = {};
    LEG_ORDER.forEach(k => this.legs[k] = this.el.querySelector('.'+k));

    this.state = loopId || 'idle';
    this.stateTime = 0;
    this.locked = false;       // one-shot animation in progress (main cat)
    this.facing = 1;
    this.sitAmt = 0; this.lieAmt = 0;
    this.blinkT = 1 + Math.random()*2; this.blink = 0;
    this.particleT = 0.5;
    this.bubbleText = '';
    this.progressEl = null;
    this.setState(this.state, true);
  }

  setState(id, silent=false){
    if(!ANIM[id]) return;
    this.state = id; this.stateTime = 0; this.particleT = 0.4;
    this.locked = !ANIM[id].loop;
    if(id === 'meow' && !silent) playMeow();
    if(id === 'purrTurn' && !silent) playPurr();
    if(id === 'roll' && !silent) playRoll();
    this.updateBubble();
    if(this.onDone) this.onDone(id);
  }

  updateBubble(){
    const txt = this.state === 'loading'
      ? 'loading' + '.'.repeat(1 + Math.floor(this.stateTime*2) % 3)
      : (BUBBLES[this.state] || '');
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
        this.updateBubble();
      } else {
        this.locked = false;
        this.setState('idle');
        p = 0;
      }
    }
    if(this.state === 'loading') this.updateBubble();

    const t = this.stateTime;
    // pose defaults
    let bobY=0, bodyRot=0, bodySX=1, bodySY=1, headRot=0, headX=0, headY=0;
    let tailRot=0, earL=0, earR=0, mouth=0.02, eyeSY=1, eyeSX=1, spin=0, vibrate=0;
    let legRot=[0,0,0,0], legSY=[1,1,1,1], legLift=[0,0,0,0];
    let targetSit=0, targetLie=0;

    switch(this.state){
      case 'idle': {
        bobY = Math.sin(t*2.2)*2; bodySY = 1 + Math.sin(t*2.2)*0.015;
        tailRot = Math.sin(t*1.4)*10; headRot = Math.sin(t*0.9)*4;
        if(Math.sin(t*0.53) > 0.985) earL = -14;
        break;
      }
      case 'walk': {
        const ph = (t/0.72)*TAU;
        legRot = [Math.sin(ph)*28, Math.sin(ph+Math.PI)*28, Math.sin(ph+Math.PI)*28, Math.sin(ph)*28];
        bobY = -Math.abs(Math.sin(ph))*3; bodyRot = Math.sin(ph)*3;
        tailRot = -8 + Math.sin(ph)*8; headRot = Math.sin(ph)*3; headY = Math.abs(Math.sin(ph))*2;
        break;
      }
      case 'run': {
        const ph = (t/0.44)*TAU;
        legRot = [Math.sin(ph+0.7)*42, Math.sin(ph)*42, Math.sin(ph)*42, Math.sin(ph+0.7)*42];
        bobY = -Math.abs(Math.sin(ph*2))*5; bodyRot = Math.sin(ph)*6;
        bodySX = 1 + Math.sin(ph*2)*0.06; earL = earR = -18;
        tailRot = -24 + Math.sin(ph)*6; headRot = -6 + Math.sin(ph)*4;
        break;
      }
      case 'sit': {
        targetSit = 1; bobY = Math.sin(t*2)*1.5; bodySY = 1 + Math.sin(t*2)*0.012;
        tailRot = 16 + Math.sin(t*1.2)*6; headRot = Math.sin(t*0.8)*3;
        break;
      }
      case 'loading': {
        targetSit = 1; headRot = 8 + Math.sin(t*2)*3;
        legRot[3] = -52 + Math.sin(t*4)*16; legLift[3] = -8 + Math.sin(t*4)*4;
        tailRot = 10; eyeSX = 1.1;
        break;
      }
      case 'lie': {
        targetLie = 1; bodySY = 1 + Math.sin(t*1.6)*0.02;
        tailRot = 12; headY = 6; headRot = 4;
        break;
      }
      case 'sleep': {
        targetLie = 1; bodySY = 1 + Math.sin(t*1.1)*0.03;
        eyeSY = 0.08; headY = 8; headRot = 6; earL = earR = -10; tailRot = 4;
        this.particleT -= dt;
        if(this.particleT <= 0){ this.particleT = 1.3; this.spawnParticle('Z', '#2a7ab8', 18, -14); }
        break;
      }
      case 'wake': {
        if(p < 0.4){ targetLie = 1; mouth = Math.sin(p/0.4*Math.PI); eyeSY = 0.15; }
        else if(p < 0.7){ targetSit = 1; mouth = Math.sin((p-0.4)/0.3*Math.PI)*0.9;
          legRot[2] = legRot[3] = -30*Math.sin((p-0.4)/0.3*Math.PI); eyeSY = 0.5; }
        else { headRot = Math.sin((p-0.7)*22)*7*(1-p); eyeSY = 1; }
        break;
      }
      case 'leftPaw': {
        const r = Math.sin(p*Math.PI);
        legRot[3] = -58*r; legLift[3] = -12*r; headRot = -10*r; targetSit = 0.3;
        break;
      }
      case 'rightPaw': {
        const r = Math.sin(p*Math.PI);
        legRot[2] = -58*r; legLift[2] = -12*r; headRot = 10*r; targetSit = 0.3;
        break;
      }
      case 'bothPaws': {
        const r = Math.sin(p*Math.PI);
        legRot[2] = legRot[3] = -52*r; legLift[2] = legLift[3] = -10*r;
        targetSit = 0.7; headRot = -12*r; eyeSX = eyeSY = 1.18; mouth = 0.25*r;
        break;
      }
      case 'spinFall': {
        if(p < 0.35){ spin = (p/0.35)*360; bobY = -Math.sin(p/0.35*Math.PI)*10; }
        else { spin = 360; targetLie = (p-0.35)/0.65; bobY = Math.sin((p-0.35)*9)*2*(1-p);
          this.particleT -= dt;
          if(this.particleT <= 0){ this.particleT = 0.5; this.spawnParticle('✦', '#e8a13a', 24, -6); } }
        break;
      }
      case 'purrTurn': {
        vibrate = Math.sin(t*42)*1.4; eyeSY = 0.55; mouth = 0.3;
        tailRot = Math.sin(t*10)*16; headRot = Math.sin(t*3)*5;
        if(p > 0.4 && p < 0.62) spin = ((p-0.4)/0.22)*360;
        else if(p >= 0.62) spin = 360;
        this.particleT -= dt;
        if(this.particleT <= 0){ this.particleT = 0.45; this.spawnParticle('♥', '#e88aa0', Math.random()*30-10, -8); }
        break;
      }
      case 'stretch': {
        const s = Math.sin(p*Math.PI);
        bodySX = 1 + s*0.22; bodyRot = s*8; bobY = s*4;
        legRot[2] = legRot[3] = -38*s; headY = s*10; headRot = s*14; tailRot = -20*s;
        break;
      }
      case 'meow': {
        const s = Math.sin(p*Math.PI);
        headRot = -18*s; headY = -6*s; mouth = s; tailRot = -16*s; earL = earR = -6*s;
        break;
      }
      case 'roll': {
        spin = p*360; bobY = -Math.sin(p*Math.PI)*8;
        legRot = [40,40,40,40]; legSY = [0.6,0.6,0.6,0.6]; bodySY = 0.92;
        break;
      }
    }

    // blink
    this.blinkT -= dt;
    if(this.blinkT <= 0){ this.blinkT = 1.4 + Math.random()*2.6; this.blink = 0.13; }
    if(this.blink > 0){ this.blink -= dt; eyeSY *= 0.12; }

    // smooth sit / lie morphs
    const k = Math.min(1, dt*4.5);
    this.sitAmt += (targetSit - this.sitAmt)*k;
    this.lieAmt += (targetLie - this.lieAmt)*k;
    const sit = this.sitAmt, lie = this.lieAmt;

    bodyRot += sit*-18 + lie*4;
    bobY += sit*2 + lie*12;
    bodySX *= (1 - sit*0.08 + lie*0.08);
    bodySY *= (1 + sit*0.08 - lie*0.35);
    headY += -sit*10 + lie*8; headX += -sit*6;
    tailRot += sit*28 + lie*10;
    legRot[0] += sit*65 + lie*70; legRot[1] += sit*65 + lie*70;
    legRot[2] += lie*70; legRot[3] += lie*70;
    legSY[0] *= (1 - sit*0.4 - lie*0.5); legSY[1] *= (1 - sit*0.4 - lie*0.5);
    legSY[2] *= (1 - lie*0.5); legSY[3] *= (1 - lie*0.5);
    if(sit > 0.5){ legRot[2] = legRot[3] = 0; }

    // apply transforms
    this.spinEl.style.transform = `rotate(${spin}deg)`;
    this.flipEl.style.transform = `scaleX(${this.facing})`;
    this.bodyEl.setAttribute('transform',
      `translate(${112+vibrate} ${102+bobY}) rotate(${bodyRot}) scale(${bodySX} ${bodySY}) translate(-112 -102)`);
    this.tailEl.setAttribute('transform', `translate(58 98) rotate(${tailRot}) translate(-58 -98)`);
    this.headEl.setAttribute('transform', `translate(${168+headX} ${78+headY}) rotate(${headRot}) translate(-168 -78)`);
    this.earL.setAttribute('transform', `translate(152 38) rotate(${earL}) translate(-152 -38)`);
    this.earR.setAttribute('transform', `translate(192 32) rotate(${earR}) translate(-192 -32)`);
    this.eyeEl.setAttribute('transform', `translate(190 62) scale(${eyeSX} ${eyeSY}) translate(-190 -62)`);
    this.eye2El.setAttribute('transform', `translate(166 64) scale(${eyeSX} ${eyeSY}) translate(-166 -64)`);
    this.mouthEl.setAttribute('transform', `translate(205 90) scale(1 ${Math.max(0.02, mouth)}) translate(-205 -90)`);
    LEG_ORDER.forEach((key, i)=>{
      const [hx, hy] = HIPS[key];
      this.legs[key].setAttribute('transform',
        `translate(${hx} ${hy+legLift[i]}) rotate(${legRot[i]}) scale(1 ${legSY[i]})`);
    });

    if(this.progressEl) this.progressEl.style.width = (p*100) + '%';
    return p;
  }
}

/* ---------- sound (synthesised, no files) ---------- */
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
function playPurr(){
  if(!soundOn) return;
  try{
    const ctx = audio(), t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type='sine'; o.frequency.value = 52;
    lfo.type='sine'; lfo.frequency.value = 24; lg.gain.value = 0.07;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.1, t+0.15);
    g.gain.setValueAtTime(0.1, t+1.1); g.gain.linearRampToValueAtTime(0, t+1.5);
    lfo.connect(lg); lg.connect(g.gain);
    o.connect(g); g.connect(ctx.destination); o.start(t); lfo.start(t); o.stop(t+1.6); lfo.stop(t+1.6);
  }catch(e){}
}
function playRoll(){ /* soft whoosh */ 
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
let idleTime = 0, manualTimer = 0, pawSide = 0, trailT = 0, hasMoved = false;
let pointerInside = false;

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
  pointerInside = true; hasMoved = true;
  roomHint.classList.add('gone');
  const r = room.getBoundingClientRect();
  const px = e.clientX - r.left, py = e.clientY - r.top;
  target = clampPos({ x: px - CAT_W/2, y: py - CAT_H*0.55 });
  if(mainCat.state === 'sleep' && !mainCat.locked){
    trigger('wake');
  }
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
    pawSide = 1 - pawSide;
    trigger(pawSide ? 'rightPaw' : 'leftPaw');
  }
});
room.addEventListener('dblclick', ()=> trigger('spinFall'));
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
document.getElementById('btnWake').addEventListener('click', ()=>trigger('wake'));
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
  else if(k === 'p') trigger('purrTurn');
  else if(k === 'r') trigger('roll');
  else if(k === 's') trigger('stretch');
  else if(k === 'escape') trigger('wake');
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

  // paw trail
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

  // sheet cats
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
document.getElementById('sheetFrames').textContent =
  ANIMATIONS.reduce((s,a)=>s+a.frames,0);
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

/* boot: loading, then idle */
mainCat.setState('loading');
manualTimer = 3.3;
setTimeout(()=>{ if(mainCat.state === 'loading'){ mainCat.setState('idle'); manualTimer = 0; } }, 3400);
requestAnimationFrame(frame);
