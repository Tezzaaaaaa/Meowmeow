# Meowmeow

A fluffy black ragdoll desktop companion and cursor-following cat playground.

**[Open the live preview](https://raw.githack.com/Tezzaaaaaa/Meowmeow/arena/c2aae2f3-meowmeow/index.html)** · [View this branch on GitHub](https://github.com/Tezzaaaaaa/Meowmeow/tree/arena/c2aae2f3-meowmeow)

## Character

Meowmeow uses the original supplied nine-frame animated ragdoll GIF at `assets/C24951A4-5C27-4954-B76E-847FD8ECDD02.gif`? No—the canonical artwork file is `assets/C24951A4-A1D1-4315-AFEB-DAECCF366CFC.gif`. This preserves the exact shaggy silhouette, plume tail, pink inner ears, round white eyes, whiskers and facial expressions from the reference instead of approximating the cat with generated SVG shapes.

## Animation system

The playground includes 16 behaviours: idle, walk, run, sit, look around, lie down, sleep, stretch, groom, play, jump, land, roll over, scratch ear, yawn and meow. The supplied GIF provides the character's original animated expressions; the companion adds state-specific movement, cursor-following, flipping, speech bubbles and optional sound effects around that artwork. The same exact character is used in the playground, hero previews and animation sheet.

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
- `app.js` — original GIF character, movement state machine and optional sounds
