/* Meowmeow — Kefe black ragdoll cat cursor
   Re-drawn as an American Dad style shaggy black ragdoll (no white chest, huge white eyes). */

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
const TAU = Math.PI*2;

function catSVG(){
  return `
  <svg class="cat-svg" viewBox="0 0 240 180" aria-hidden="true">
    <g class="c-body">
      <!-- Tail -->
      <g class="c-tail">
        <path class="tail-shape" d="M80 85 C60 115 15 120 5 80 C-5 40 20 5 60 15 C85 20 95 60 80 85 Z" fill="#151515"/>
        <path class="tail-fluff" d="M75 80 L65 100 L70 85 L50 115 L55 95 L25 105 L35 85 L5 80 L20 70 L0 50 L25 45 L15 25 L40 30 L45 5 L60 25 L75 10 L75 30 L95 35 L80 50 L95 70 Z" fill="#151515" stroke="#151515" stroke-width="4" stroke-linejoin="round"/>
      </g>
      
      <!-- Back legs -->
      <g class="c-leg leg-bf"><rect x="-8" y="0" width="18" height="35" rx="9" fill="#0d0d0d"/><ellipse cx="1" cy="35" rx="14" ry="7" fill="#0d0d0d"/></g>
      <g class="c-leg leg-bn"><rect x="-8" y="0" width="18" height="35" rx="9" fill="#151515"/><ellipse cx="1" cy="35" rx="14" ry="7" fill="#151515"/></g>

      <!-- Front legs -->
      <g class="c-leg leg-ff"><rect x="-7" y="0" width="16" height="30" rx="8" fill="#0d0d0d"/><ellipse cx="1" cy="30" rx="12" ry="6" fill="#0d0d0d"/></g>
      <g class="c-leg leg-fn"><rect x="-7" y="0" width="16" height="30" rx="8" fill="#151515"/><ellipse cx="1" cy="30" rx="12" ry="6" fill="#151515"/></g>

      <!-- Main body shaggy -->
      <path class="body-shape" d="M60 125 C45 80 80 55 120 55 C160 55 180 80 185 120 C190 145 150 155 120 150 C80 145 65 140 60 125 Z" fill="#151515"/>
      <path class="body-fluff" d="M60 125 L45 135 L55 115 L40 100 L65 90 L60 70 L80 65 L80 45 L105 55 L125 45 L145 55 L165 45 L170 65 L190 70 L180 90 L200 110 L185 125 L195 145 L175 140 L160 155 L140 145 Z" fill="#151515" stroke="#151515" stroke-width="6" stroke-linejoin="round"/>
      
      <!-- Head -->
      <g class="c-head">
        <!-- Ears -->
        <g class="c-ear ear-l"><path d="M135 45 L120 10 L155 20 Z" fill="#151515"/><path d="M137 38 L126 18 L150 26 Z" fill="#e69eb2"/></g>
        <g class="c-ear ear-r"><path d="M175 30 L195 5 L210 35 Z" fill="#151515"/><path d="M178 28 L191 14 L203 30 Z" fill="#e69eb2"/></g>
        
        <!-- Head base shaggy -->
        <circle cx="165" cy="65" r="42" fill="#151515"/>
        <path class="head-fluff" d="M125 65 L105 55 L128 75 L110 85 L135 95 L125 115 L155 105 L175 120 L190 100 L215 110 L200 85 L225 75 L195 60 Z" fill="#151515" stroke="#151515" stroke-width="4" stroke-linejoin="round"/>

        <!-- Eyes -->
        <g class="c-eye2"><circle cx="145" cy="55" r="16" fill="#fff" stroke="#111" stroke-width="1.5"/><circle class="pupil" cx="150" cy="55" r="3.5" fill="#111"/></g>
        <g class="c-eye"><circle cx="180" cy="55" r="18" fill="#fff" stroke="#111" stroke-width="1.5"/><circle class="pupil" cx="175" cy="55" r="4" fill="#111"/></g>
        
        <g class="c-eyelids" style="display:none;">
          <path d="M125 50 Q145 35 165 50 Q145 55 125 50 Z" fill="#151515"/>
          <path d="M160 50 Q180 35 200 50 Q180 55 160 50 Z" fill="#151515"/>
        </g>

        <!-- Nose & Mouth -->
        <path d="M160 70 L166 70 L163 74 Z" fill="#222"/>
        <g class="c-mouth-group">
          <!-- closed mouth -->
          <path class="c-mouth-closed" d="M163 74 Q157 80 151 78 M163 74 Q169 80 175 78" stroke="#222" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <!-- open mouth (for yawn/meow) -->
          <g class="c-mouth-open" opacity="0">
             <ellipse cx="163" cy="82" rx="7" ry="9" fill="#30151c"/>
             <path d="M157 86 Q163 80 169 86 Q163 92 157 86 Z" fill="#e69eb2"/>
          </g>
        </g>

        <!-- Whiskers -->
        <g class="c-whiskers" stroke="#333" stroke-width="1.5" fill="none" stroke-linecap="round">
          <path d="M132 70 L102 65 M132 75 L97 75 M135 80 L102 85"/>
          <path d="M193 70 L223 65 M193 75 L228 75 M190 80 L223 85"/>
        </g>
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
    this.eyelidsEl = this.el.querySelector('.c-eyelids');
    this.mouthClosed = this.el.querySelector('.c-mouth-closed');
    this.mouthOpen = this.el.querySelector('.c-mouth-open');
    this.legs = {};
    LEG_ORDER.forEach(k => this.legs[k] = this.el.querySelector('.'+k));

    this.state = loopId || 'idle';
    this.stateTime = 0;
    this.locked = false;       // one-shot animation in progress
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

    const t = this.stateTime;
    let bobY=0, bodyRot=0, bodySX=1, bodySY=1, headRot=0, headX=0, headY=0;
    let tailRot=0, earL=0, earR=0, mouthO=0, eyeSY=1, eyeSX=1, spin=0, vibrate=0;
    let legRot=[0,0,0,0], legSY=[1,1,1,1], legLift=[0,0,0,0], legX=[0,0,0,0];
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
      case 'look': {
        targetSit = 1; tailRot = 16;
        headRot = Math.sin(t*1.5)*15; headY = Math.sin(t*3)*5 - 5;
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
      case 'stretch': {
        const s = Math.sin(p*Math.PI);
        bodySX = 1 + s*0.22; bodyRot = s*8; bobY = s*4;
        legRot[2] = legRot[3] = -38*s; headY = s*10; headRot = s*14; tailRot = -20*s;
        break;
      }
      case 'groom': {
        targetSit = 1;
        const lick = Math.abs(Math.sin(t*6));
        legRot[3] = -50 - lick*15; legLift[3] = -20;
        headRot = -10 - lick*8; headY = lick*5; headX = -10; mouthO = lick;
        break;
      }
      case 'play': {
        targetSit = 0.4;
        const swipe = Math.sin(p*Math.PI);
        legRot[3] = -70*swipe; legLift[3] = -25*swipe;
        headRot = -10*swipe; headY = -5*swipe; tailRot = swipe*20;
        break;
      }
      case 'jump': {
        const up = Math.sin(p*Math.PI);
        bobY = -up*40; bodyRot = -up*15; legRot = [30*up, 30*up, -20*up, -20*up];
        tailRot = -30*up; headRot = -up*10; headY = -up*10;
        break;
      }
      case 'land': {
        const down = Math.sin(p*Math.PI);
        bobY = down*10; legSY = [1-down*0.3, 1-down*0.3, 1-down*0.3, 1-down*0.3];
        headY = down*5; tailRot = down*15;
        break;
      }
      case 'roll': {
        spin = p*360; bobY = -Math.sin(p*Math.PI)*8;
        legRot = [40,40,40,40]; legSY = [0.6,0.6,0.6,0.6]; bodySY = 0.92;
        break;
      }
      case 'scratch': {
        targetSit = 0.8;
        const s = Math.abs(Math.sin(t*15));
        legRot[0] = -50 - s*20; legLift[0] = -15; legX[0] = 20;
        headRot = 15; headY = 10; earL = -20*s;
        break;
      }
      case 'yawn': {
        targetLie = 1; 
        const s = Math.sin(p*Math.PI);
        headRot = -15*s; headY = -8*s; mouthO = s; eyeSY = 1 - 0.9*s;
        earL = earR = -10*s;
        break;
      }
      case 'meow': {
        const s = Math.sin(p*Math.PI);
        headRot = -18*s; headY = -6*s; mouthO = s; tailRot = -16*s; earL = earR = -6*s;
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
    this.headEl.setAttribute('transform', `translate(${165+headX} ${65+headY}) rotate(${headRot}) translate(-165 -65)`);
    this.earL.setAttribute('transform', `translate(135 45) rotate(${earL}) translate(-135 -45)`);
    this.earR.setAttribute('transform', `translate(175 30) rotate(${earR}) translate(-175 -30)`);
    this.eyeEl.setAttribute('transform', `translate(180 55) scale(${eyeSX} ${eyeSY}) translate(-180 -55)`);
    this.eye2El.setAttribute('transform', `translate(145 55) scale(${eyeSX} ${eyeSY}) translate(-145 -55)`);
    
    if(mouthO > 0.1){
      this.mouthClosed.style.display = 'none';
      this.mouthOpen.setAttribute('opacity', mouthO);
      this.mouthOpen.setAttribute('transform', `translate(163 82) scale(1 ${mouthO}) translate(-163 -82)`);
    } else {
      this.mouthClosed.style.display = 'block';
      this.mouthOpen.setAttribute('opacity', 0);
    }

    LEG_ORDER.forEach((key, i)=>{
      const [hx, hy] = HIPS[key];
      this.legs[key].setAttribute('transform',
        `translate(${hx+legX[i]} ${hy+legLift[i]}) rotate(${legRot[i]}) scale(1 ${legSY[i]})`);
    });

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
