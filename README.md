# Meowmeow

A fluffy black ragdoll desktop companion and cursor-following cat playground.

**[Open the live preview](https://raw.githack.com/Tezzaaaaaa/Meowmeow/arena/c2aae2f3-meowmeow/index.html)** · [View this branch on GitHub](https://github.com/Tezzaaaaaa/Meowmeow/tree/arena/c2aae2f3-meowmeow)

## Character

Meowmeow is a single consistent SVG character based on the supplied shaggy ragdoll reference: near-black shaggy coat, enormous plume tail, pointed ears with pink inner fur, large round white eyes with black pupils, tiny dark nose and long whiskers. The character is built as a small articulated rig rather than switching between unrelated image crops.

## Animation system

The playground includes 16 behaviours: idle, walk, run, sit, look around, lie down, sleep, stretch, groom, play, jump, land, roll over, scratch ear, yawn and meow. Pose frames are generated from elapsed animation time, with independent transforms for the head, body, tail, legs, paws and eyes, plus animated mouth shapes for meow and yawn.

Move the pointer around the room to make Meowmeow follow. Movement speed controls whether he walks or runs. Click him to meow, click elsewhere to play, and double-click to roll over. The playground also includes speech bubbles, paw prints, animation previews and optional WebAudio effects.

## Run locally

No build step or dependencies are required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files

- `index.html` — landing page, playground and animation sheet
- `style.css` — responsive layout and visual styling
- `app.js` — SVG character rig, pose-frame renderer, movement state machine and optional sounds
