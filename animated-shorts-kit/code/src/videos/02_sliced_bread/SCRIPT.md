# The Sliced Bread Ban: script (v1)

**Format:** vertical short (9:16, 1080×1920, 30 fps), about 48 s. There's no voice yet; the timing comes from `estimate_timeline.py` at 3.74 words/s.
**Length:** 178 words. That's a little over the course's 150–170 target but inside the kit's 45–65 s window, so it stays.
**Facts:** every line is checked against two Wikipedia articles. The claims, quotes and what was left out are in `SOURCES.md`.

## Narration (the text in `script.txt`; beat names drive the timeline)

| # | beat | line | start (s) |
|---|---|---|---|
| 1 | hook | A jeweler sold all three of his stores to build a machine that cuts bread. | 0.15 |
| 2 | fire | Then a fire destroyed his prototype and every blueprint. | 3.57 |
| 3 | restart | He started over. Ten years later, his new machine could slice a whole loaf and wrap it, so the slices wouldn't dry out. | 6.32 |
| 4 | bench | The first one went to his friend Frank Bench, a baker in Chillicothe, Missouri. | 11.96 |
| 5 | ad | The ads called it the greatest forward step in the baking industry since bread was wrapped. | 15.82 |
| 6 | boom | Five years later, most bread in America came sliced. | 19.89 |
| 7 | ban | Then, in the middle of the war, the government banned it. | 22.62 |
| 8 | why | A sliced loaf, officials said, needs heavier wrapping. | 25.66 |
| 9 | kitchen | One mother wrote to the New York Times. Her husband and four kids were all in a rush every breakfast. | 28.37 |
| 10 | slices | "Twenty-two slices of bread to be cut in a hurry!" | 33.40 |
| 11 | stern | In New York, stores that kept slicing were warned of stern measures. | 35.99 |
| 12 | repeal | Seven weeks later, the ban was gone. The man who ordered it admitted the savings were not as much as he expected. | 39.22 |
| 13 | museum | And the jeweler's first machine? It's in the Smithsonian. | 45.04 |

## Why it is built this way (story formula, `references/02_STORY_FORMULA.md`)
- **Hook (≤ 3 s):** one strange sentence: a jeweler sells everything for a *bread* machine. It doesn't open on a year or on "once upon a time".
- **Arc:** setback (fire) → comeback (machine) → success (sliced bread everywhere) → twist (the government bans it) → absurd human detail (22 slices in a hurry) → payoff (the ban collapses, and the official admits it saved little).
- **Ending:** the question ("And the jeweler's first machine?") pays off the hook, which makes the video loop back on rewatch.
- **Concrete details on screen:** SOLD / ALL 3 STORES sign, the 1917 → 1927 calendar, the KLEEN MAID poster with the real slogan, the headline "SLICED BREAD BANNED!", the order "NO SLICED BREAD / EFFECTIVE JAN. 18, 1943", the letter, the 22-slice stack, and the museum plaque.

## Recording notes for the voice
- Read it at a natural pace of about 3.5–3.9 words/s. If the take runs long, cut the pause before "Then, in the middle of the war", not the words.
- Lean on these words: *jeweler*, *fire*, *Ten years later*, *banned*, *Twenty-two slices*, *Smithsonian*.
- Line 10 is the mother's own words, read as a quote with a little exasperation.
- Afterwards run Whisper to get `words.json`, then:
  `python3 src/engine/tools/timeline.py src/videos/02_sliced_bread/script.txt words.json voice.wav src/videos/02_sliced_bread/timeline.ts`.
  Camera and staging re-time themselves because every move lands on a word (`W()` / `T()`).
