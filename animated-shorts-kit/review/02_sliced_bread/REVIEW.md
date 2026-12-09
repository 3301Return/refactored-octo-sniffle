# The Sliced Bread Ban: review log

Every version is reviewed on contact sheets (one frame per beat plus every landing word, about 1 per 1.6 s) in both light tiers, Lite and Full. Hard gates must be 0 before any render. The estimated timeline (no voice yet) gives 47.94 s and 1438 frames.

## Gates
| run | hard | what was wrong | fix |
|---|---|---|---|
| first build | 967 | Cameras stood outside the rooms. The 9:16 frame is narrow: about 23° horizontal at fov 40, so two people side by side need about 4 m of camera distance. Cameras ended up inside the newspaper facade, the store front wall and the far parked cars, and groups were spread over 3 m. | Tighter groups (0.8–1.0 m apart), fov 45–55 indoors, the store shot across its 8 m width (az −78/88) instead of from the front. The kitchen and museum became closed rooms of their own (z −40). Street action moved east of the lamp post at x −6.75. |
| v1 | 0 | — | Rendered v1. |
| v2 | 0 | — | Warnings only: EDGE (bystander faces at the frame edge) and SIZE bench1, a checker artefact for a sign turned 90°. |

## v1 → v2: the 3 worst problems on the sheets, fixed
1. **The fire (3.6–6.3 s) didn't read.** No flames were visible: they were small additive sprites hidden behind magee, and the practical-lamp interior rig kept the room day-bright.
   → Flames are now solid shapes with a glow layer, about 2× taller, with 8 spots on the bench. The night rig is in use (the workshop interior rig now applies only to 'restart'). The fire light is dimmer so the night blue survives. magee stands clear of the sawhorse, and the blueprint close-up comes from the left so his hat isn't in the foreground.
2. **The bench shot (12–15.8 s) had a candy jar blurred across the foreground, and the CHILLICOTHE sign was cropped.** The camera stood just behind the counter's jars, and the sign's prop box didn't match its 90° rotation.
   → The camera now stands at az −78, el 12, past the counter. The prop box was swapped to match the rotated sign. Both men, the running machine and the full sign are in frame.
3. **Unreadable details:** the "1927" calendar was cropped, and the 22-slice stack read as two loaves.
   → The calendar hung where the pegboard, the shelf post and the back window overlap. It now hangs on the plain east wall, with the close-up shot across the room. Slices in the stack are staggered and turned so each crust edge shows.

## Open notes for the user (taste calls, not gate failures)
- **Hook (0–3.6 s):** the JEWELER storefront is on the shaded far side of the street, so it's darker and more purple than the rest. To change it, light it with a story light or restage the hook on the sunny near side (no near-side unit is a jeweler).
- **Repeal (41–45 s):** the official stands in front of the grocery door, with the store's interior visible behind him. That works, but a bank facade would match the earlier "why" beat.
- **Museum (45–48 s):** the plaque sits under the caption band at the end. Move it left if the caption should never touch it.
- **Lite vs Full:** they're close. Full adds the face light (sun-side shading) and the brush line weight, which shows best in the close-ups (calendar, newspaper, mother CU). Pick one for the final render.

## Files
- `v1/sheet_lite.jpg`, `v1/sheet_full.jpg`: first renders.
- `v2/sheet_lite.jpg`, `v2/sheet_full.jpg`: after the fixes above.
- `gates_v2.txt`: gate report for v2.
- `../tools/`: `stills_local.mjs` (batch stills in one bundle in a Linux container) and `stillsheet.py` (labelled contact sheet).
