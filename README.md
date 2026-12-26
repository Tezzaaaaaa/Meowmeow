# Meowmeow

A **black ragdoll cat cursor** — replicated from the [cat-cursor sheet](https://cat-cursor-xi.vercel.app/#sheet) (16 animations) and re-drawn as Meowmeow: a long-haired black ragdoll with a white chest ruff, plume tail, ear tufts and ice-blue eyes.

He follows your cursor around a little room: walks when you move slowly, runs when you move fast, sits, lies down and sleeps when you stop. Click the floor for a paw, click him for a meow, double-click to spin & fall.

## Animations (the sheet)

| Animation | Frames | Duration |
|---|---|---|
| Idle | 16 of 32 | 4s |
| Walk | 16 | 0.72s |
| Run | 12 | 0.44s |
| Sit | 16 of 32 | 4s |
| Loading | 16 of 32 | 3.2s |
| Lie down | 16 of 32 | 2.1s |
| Sleep | 16 of 32 | 3.6s |
| Wake up | 16 of 42 | 2.8s |
| Left paw | 16 | 0.42s |
| Right paw | 16 | 0.42s |
| Both paws | 16 of 20 | 0.52s |
| Spin & fall | 16 of 48 | 3.6s |
| Purr & turn | 16 of 40 | 2.6s |
| Stretch | 16 of 24 | 2.8s |
| Meow | 16 of 28 | 1.1s |
| Roll | 16 of 24 | 0.64s |

The `#sheet` section shows every animation as a live, looping preview.

## Run it

Static site — no build step, no images, no dependencies.

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or deploy the folder to Vercel / Netlify / GitHub Pages as-is.

## How it works

- One procedural **SVG cat** (`catSVG()` in `app.js`), posed per-frame in JS: leg swing, tail sway, blink, breathing, sit/lie morphs, spin/roll, purr vibration, stretch, meow mouth, etc.
- The main cat is a tiny AI: pointer distance → walk/run, idle time → sit → lie → sleep, pointer movement while asleep → wake up.
- Paw-print trail, speech bubbles, Zzz / hearts / star particles, and optional synthesised meow/purr sounds (WebAudio, no audio files).
- Controls: follow / sound / trail toggles, speed slider, and a button for every animation. Keyboard: `Space` meow, `P` purr & turn, `R` roll, `S` stretch, `Esc` wake.

## Files

- `index.html` — page, playground room, controls, sheet section
- `style.css` — room, cat, sheet cards, paw cursor
- `app.js` — cat renderer, animation state machine, cursor-following AI, sound
