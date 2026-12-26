# Meowmeow

Meowmeow is a fluffy black ragdoll desktop companion and cursor-following cat.

## Character and animation

The character is drawn as one inline SVG illustration, so the same black coat, fluffy tail, ear tufts, whiskers and icy-blue eyes remain consistent in every pose. CSS motion is driven by the animation state machine; there are no mismatched extracted sprite crops or image-loading dependencies.

The playground supports idle, walk, run, sit, look around, lie down, sleep, stretch, groom, play, jump, land, roll, scratch, yawn and meow states. The cat follows the pointer, changes speed based on pointer distance, leaves paw prints and reacts to clicks.

## Run locally

No build step or dependencies are required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files

- `index.html` — page structure and controls
- `style.css` — layout, character artwork styling and animation keyframes
- `app.js` — character SVG, state machine, cursor-following behaviour and optional WebAudio sounds
