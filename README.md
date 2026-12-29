# Lanterns of the Shadow Ridge

A browser-playable, stylized 3D adventure vignette. Open `index.html` from a local web server to play (the scene imports Three.js as an ES module from unpkg).

## Run locally

```sh
python3 -m http.server 3002
```

Then open <http://localhost:3002>.

## Chapter 1 · The Whispering Bridge at Dusk

Explore the broken span, listen for Noori’s cues, and choose how to cross. Brave, Smart, and Heart choices lead to distinct story outcomes and status changes. The story pauses after your choice until you elect to continue.

### Controls

- **W A S D** or **Arrow keys** — Move
- **Mouse drag** — Look around
- **Shift** — Sprint (uses stamina)
- **E** — Interact with the rune marker / continue
- **Q** — Call Noori
- **1 / 2 / 3** — Choose Brave / Smart / Heart
- **G** — Open the Field Guide
- **Touch** — Drag the scene to look; use the on-screen stick and action buttons

## Technical art notes

Procedural Three.js scene with generated cliffs, stone bridge, arch ruins, characters, emissive runes and lanterns, shadows, ACES tone mapping, a perspective follow camera, fog, procedural cloud banks, moving rain and embers, and a synthesized Web Audio ambience score. The Field Guide in-game lists the visual, lighting, camera, audio, and control specification.
