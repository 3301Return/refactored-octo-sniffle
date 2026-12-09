# The Sliced Bread Ban: shot list (v1)

One continuous take per beat (13 takes). Cuts fall only on a change of place or time, and within a take the camera travels from subject to subject, landing on the narration word (`references/03_CAMERA_GRAMMAR.md`). Times are in real seconds from the estimated timeline; frames are at 30 fps. Code: `stage.ts` (who and what is where), `takes.ts` (camera keys), `set.tsx` / `props.tsx` (sets and props).

**Locations**
- **Far sidewalk:** JEWELER storefront in the downtown kit.
- **Workshop:** the kit's workshop room, x 9.95..14.05.
- **Store:** the kit's grocery, dressed as the Chillicothe Baking Co.
- **Near sidewalk:** in front of the BAKERY and the FIRST NATIONAL BANK.
- **Kitchen and museum:** two closed rooms built for this story behind the town (z −40), so the 9:16 camera can stand back far enough.

| # | beat | time (s) / frames | place, light | cast | action (landing word → event) | camera keys (size, az°, el°, fov) | on screen |
|---|---|---|---|---|---|---|---|
| 1 | hook | 0.15–3.57 / f4–107 | far sidewalk, day | magee (the jeweler) | "sold" → SOLD sign pops in the window, he presents it; "machine" → eureka pose plus the idea bulb | FS magee+sign 186/8/50 → **"machine"** arc to MCU magee | SOLD / ALL 3 STORES |
| 2 | fire | 3.57–6.32 / f107–190 | workshop, night (MOOD 1), fire light | magee | the bench burns (flames, smoke, flicker light); "destroyed" → shock, "blueprint" → slump | FS magee+fire 16/12/55 → **"blueprint"** crane to CU of the burning blueprints | calendar 1917 |
| 3 | restart | 6.32–11.96 / f190–359 | workshop, day, practical lamp | magee | "Ten" → the calendar flips 1917 → 1927; "new" → the slicer appears and runs; "slice" → the loaf goes through the blades; "wrap" → it comes out wrapped; "so" → wrapped loaf in his hand | MS magee −35/8/50 → **"Ten"** CU calendar on the east wall (−90) → **"new"** FS machine (el 25) → **"slice"** CU blades → **"so"** MCU arms:magee | 1927, BREAD SLICER nameplate |
| 4 | bench | 11.96–15.82 / f359–475 | store, indoor | goldman (Frank Bench), magee | machine running behind them; "friend" → goldman cheers | MS both −90/6/50 (across the store) → **"Chillicothe"** CU of the hanging sign | CHILLICOTHE BAKING CO. |
| 5 | ad | 15.82–19.89 / f475–597 | store, indoor | goldman, woman (first customer) | poster on the wall; "since" → she lifts her wrapped loaf | CU poster 105/2/40 → **"since"** arc to MS woman+goldman 88/6/50 | KLEEN MAID poster with the 1928 slogan |
| 6 | boom | 19.89–22.62 / f597–679 | near sidewalk (bakery), day | woman, kid, youngwoman (bg), grandma (bg) | everyone carries a wrapped sliced loaf; the woman walks | FS woman 15/6/45, follow | — |
| 7 | ban | 22.62–25.66 / f679–770 | near sidewalk (bakery), day | paperboy, woman, shopper2 | paperboy shouts the headline; "war" → surprise; "banned" → shock, cross, shrug | MS trio 4/6/45 → **"banned"** push to CU newspaper | SLICED BREAD BANNED! (Jan. 18, 1943) |
| 8 | why | 25.66–28.37 / f770–851 | near sidewalk (bank), day | banker (official) | talks beside the order on an easel; "heavier" → points, and the loaf on the crate swells into a fat wrap | MS banker+order −10/6/45 → **"heavier"** arc to CU loaf | ORDER / NO SLICED BREAD |
| 9 | kitchen | 28.37–33.40 / f851–1002 | kitchen room, indoor, hanging lamp | shopper (mother), man (husband), kid, paperboy (2nd kid) | she thinks over her letter; "husband" → he rushes in from the hall door; the kids bounce; "rush" → she slumps tired | MS mother 15/8/45 → **"husband"** arc out to FS mother+husband 12/8/50 | the letter |
| 10 | slices | 33.40–35.99 / f1002–1080 | kitchen room | shopper | sweaty, chopping; the stack grows 1 → 22 by "hurry"; the loaf shrinks | MCU arms 20/14/45 → **"bread"** crane to CU stack (el 32) → **"hurry"** CU her face | 22 slices |
| 11 | stern | 35.99–39.22 / f1080–1177 | near sidewalk (bakery), day | baker (with a sliced loaf), cop | "warned" → the cop points, angry; "stern" → rage | MS cop+baker 15/5/45 → **"stern"** push to MCU cop | — |
| 12 | repeal | 39.22–45.04 / f1177–1351 | near sidewalk, golden hour | paperboy (BAN LIFTED!), woman, youngwoman, kid, grandma, shopper2, banker | crowd cheers; "man" → the official shrugs; "admitted" → slump | FS crowd 6/6/45 → **"man"** travel to MS banker → **"expected"** push to MCU | BAN LIFTED! (March 8, 1943) |
| 13 | museum | 45.04–47.94 / f1351–1438 | museum room, dim (MOOD 0.82) + spotlight | — | the first machine on a plinth, velvet ropes, plaque | FS machine 14/12/40, slow push 1.1× to the end | FIRST BREAD-SLICING MACHINE / O. F. ROHWEDDER |

## Cue list (sound and visual hits; put the sfx on the word frame once the real voice is timed)
| frame | word | cue |
|---|---|---|
| f24 | sold | sign pop (paper thwap) |
| f73 | machine | idea "ding" plus bulb glow |
| f122 | destroyed | fire whoosh up; night blue grade |
| f171 | blueprint | paper crackle |
| f223 | Ten | calendar page flip |
| f252 | new | machine motor starts (loop until the end of the beat) |
| f272 | slice | blade chatter |
| f301 | wrap | wax-paper crinkle |
| f393 | friend | small crowd "hey!" |
| f563 | since | register "ka-ching" |
| f746 | banned | stamp thud plus the paperboy's shout |
| f823 | heavier | balloon-stretch squeak (the fat loaf) |
| f919 | husband | door bang, fast footsteps |
| f1031 | bread / f1061 hurry | knife chops speed up |
| f1148 | stern | police whistle |
| f1177 | (cut) | cheer swell, golden hour |
| f1268 | admitted | deflating trombone (keep it subtle) |
| f1414 | Smithsonian | quiet museum room tone, music resolves |

## Continuity notes
- magee (the jeweler, O. F. Rohwedder) wears the same look in beats 1–4. The official (banker) is the same character in beats 8 and 12.
- The mother is `shopper` in beats 9–10 and is on screen only in the kitchen. Street extras change between the 1933 boom and the 1943 ban, which is fine because ten years pass.
- Captions sit at 70 % of the frame height. CU/MCU framings keep eyes and mouth above the caption band (the CAPT gate).
