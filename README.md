# Meowmeow

A fluffy black ragdoll-inspired desktop companion with a plume tail, ear tufts, silver-white chest ruff and icy-blue eyes.

## Animation system

Meowmeow uses a single consistent SVG character rig with independently posed body, head, tail, legs, paws, eyes, whiskers and mouth. Each animation advances through discrete pose frames based on elapsed time; the character does not swap between unrelated generated images.

The animation sheet includes 16 behaviours: idle, walk, run, sit, look around, lie down, sleep, stretch, groom, play, jump, land, roll over, scratch ear, yawn and meow. The pointer-following companion, speed response, paw-print trail, speech bubbles and optional WebAudio sounds remain part of the playground.

## Run locally

No build step or dependencies are required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files

- `index.html` — page structure and controls
- `style.css` — layout and character presentation
- `app.js` — SVG character rig, pose-frame renderer, movement state machine and optional sounds
