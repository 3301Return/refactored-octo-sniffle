# 2.5D shorts studio: house rules for this kit

Claude Code reads this file whenever it works under `animated-shorts-kit/`. Every episode starts from these rules.
This is the "2.5D shorts" course format, adapted to this kit. Where the course uses Blender, the kit's Three.js + Remotion engine (`code/`) builds and renders the 3D sets.
Read `SKILL.md` first, then `references/01_WORKFLOW.md`.

## Format
- 1080x1920, 30 fps, 45–65 s (voice length). Render at exactly this size; never crop or upscale.
- Flat 2D cut-out characters (white ball heads, ink outline) inside lit 3D sets. Characters never get realistic shading.
- A new framing on every new idea in the script, roughly every 2 s. Make it by **moving the camera inside a take** and landing on the narration word (`takes.ts`, `references/03_CAMERA_GRAMMAR.md`). Hard cuts only on a change of place or time.
- Every camera move has a reason (push-in on the key word, travel to the next subject). No random drift, no constant orbit.

## Story
- True stories only. Every claim in the script has a source and a verbatim quote in `SOURCES.md`.
- The first line is the hook and makes a promise. The last line pays it off. Put a twist around 2/3 of the way in.
- Spoken English, short sentences, one narrator, about 3.5–3.9 words/s (≈ 150–180 words for a 45–50 s short).
- Write `script.txt` with `[beat]` tags, one beat per idea. The beats are the shot list's ids.

## Look
- Sets: one motivated key light plus warm practicals (lamp, window, fire, spotlight). Use the kit's two light tiers (Lite / Full, `references/08_PREMIUM_LIGHT.md`).
- Materials have wear and variation (procedural canvas textures, `engine/look/draw.ts`). Nothing perfectly clean.
- Characters: flat colour, thick dark outline, contact shadow on the floor (the engine's FX does this).
- Hero props are built in 3D in the same style (`props.tsx`), never drawn flat. In-world text (signs, papers, posters) is the on-screen text.
- Reuse sets: 3–5 locations per episode. A new room is a closed box far from the town, so nothing leaks in.

## Banned
- A centred title on a gradient. Corner labels, timecodes, frame borders.
- Everything fading in. A whoosh on every cut.
- Any number, date or claim on screen that is not in `SOURCES.md`.

## Build loop (per episode, in `code/src/videos/<NN_name>/`)
1. `script.txt` → `estimate_timeline.py` (no voice yet) or Whisper + `timeline.py` (real voice) → `timeline.ts`.
2. `SCRIPT.md`, `SOURCES.md`, `SHOTLIST.md`: per beat, the words, duration, set, camera (size, move, reason), cast (pose, expression), hero prop, and a sound only when something physical happens.
3. `stage.ts`, `takes.ts`, `set.tsx`, `props.tsx`, `look.ts`, `solids.ts`.
4. Gates must be 0 hard before any render:
   `VIDEO=<id> npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/gates.ts`.
   Fix staging or camera; waive only with a written reason in `solids.ts`.

## Review before the user sees anything
1. Contact sheet, one frame per second (or one per beat plus every landing word). Look at it, in both light tiers.
2. List every problem with a timestamp. Fix the 3 worst. Run the gates again. Repeat.
3. Keep every version (`VERSION` v1, v2, …) and its sheets under `review/<id>/`.
4. The user is the final judge. The fact check is the one step never handed off completely; tell them which claims to re-open.
