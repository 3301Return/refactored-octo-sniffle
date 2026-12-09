// STAGING for "The Sliced Bread Ban": who / what is where per (old = real) frame. Locations:
//   street   far sidewalk at the JEWELER (x -35.5..-30, facade z 22) | near sidewalk at the BAKERY (x -9.6..-4.1) / BANK (x 19.4..25.4)
//   workshop the kit's workshop room x 9.95..14.05, z -1.5..3.9 (fire, the new machine)
//   store    the kit's grocery (x -4..4) as the Chillicothe Baking Co.
//   kitchen  + museum: two closed rooms built in props.tsx far behind the town (z -40), so the 9:16 camera has room to stand back
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {LoafKind, PaperK} from './props';
export {TOTAL, shotAt};

/** story props per frame (rendered by set.tsx). `hand` = carried in that character's right hand. */
export type SP = {
  slicer?: {p: V3; ry: number; run: number; loafT: number};
  loaves: {kind: LoafKind; p?: V3; ry?: number; fan?: number; k?: number; hand?: string}[];
  papers: {k: PaperK; p: V3; r?: V3; s?: number; pop?: number}[];
  signs: {sold?: number; bakery?: boolean; poster?: boolean; order?: boolean};
  cal?: {year: number; prev?: number; flip?: number};
  fire?: number; kitchen?: boolean; museum?: boolean; stack?: number; knife?: {who: string; chop: number}; crate?: V3;
};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; sp: SP};

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
/** linear walk from a to b between local frames f0..f1 (eased ends) */
const walk = (lf: number, f0: number, f1: number, a: V3, b: V3): V3 => { const u = sm((lf - f0) / (f1 - f0)); return [a[0] + (b[0] - a[0]) * u, 0, a[2] + (b[2] - a[2]) * u]; };
const walking = (lf: number, f0: number, f1: number) => lf > f0 && lf < f1;

// fixed marks (also used by takes.ts PROPS and solids.ts)
const KIT: V3 = [20, 0, -40], MUS: V3 = [0, 0, -40];   // the two closed rooms built for this story (props.tsx Kitchen / Museum)
const k = (x: number, y: number, z: number): V3 => [KIT[0] + x, y, KIT[2] + z];
export const MARK = {
  jeweler: [-33.1, 0, 21.2] as V3, soldSign: [-32.45, 1.45, 21.86] as V3,
  wsMachine: [11.0, 0, 0.3] as V3, calendar: [13.97, 1.95, -0.35] as V3,   // on the east wall (faces -x)
  storeMachine: [2.3, 0, 0.0] as V3, bakerySign: [2.55, 2.05, 0.55] as V3, poster: [-3.9, 1.75, 0.35] as V3,
  kitchen: KIT, board: k(-0.3, 0.66, 0.05), stack: k(0.08, 0.66, 0.12), letter: k(0.38, 0.663, 0.1),
  order: [23.2, 1.0, 5.65] as V3, fatLoaf: [21.45, 0.44, 5.75] as V3, crate: [21.45, 0, 5.75] as V3,
  museum: MUS,
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const sp: SP = {loaves: [], papers: [], signs: {}};
  const extra: string[] = [];
  const th: Things = {};
  switch (s.name) {
    case 'hook': {   // far sidewalk: the jeweler sells his stores; the idea bulb pops on "machine"
      const wS = W('hook', 'sold'), wM = W('hook', 'machine');
      P.push({who: 'magee', p: MARK.jeweler, ...seq(lf, [[0, 'idle', 'smug'], [wS - 4, 'present', 'proud'], [wM - 6, 'eureka', 'happy']]),
        gaze: lf < wS - 4 ? 'cam' : lf < wM - 6 ? [MARK.soldSign[0], 1.4, MARK.soldSign[2]] : 'cam'});
      sp.signs.sold = (lf - wS + 2) / 8;
      th.bulb = {p: [MARK.jeweler[0] - 0.05, 1.82, MARK.jeweler[2] - 0.1], k: cl((lf - wM + 2) / 6)};
      break; }
    case 'fire': {   // night: the workshop burns, prototype + blueprints on the bench
      const wD = W('fire', 'destroyed'), wB = W('fire', 'blueprint');
      P.push({who: 'magee', p: [11.6, 0, 0.45], ...seq(lf, [[0, 'idle', 'surprised'], [wD - 2, 'cross', 'shock'], [wB, 'slump', 'sad']]), gaze: [11.4, 1.1, -1.0]});
      sp.fire = sm(lf / 14);
      sp.papers.push({k: 'blue', p: [11.75, 0.93, -0.95], r: [-Math.PI / 2, 0, 0.25], s: 0.42}, {k: 'blue', p: [11.05, 0.935, -1.05], r: [-Math.PI / 2, 0, -0.4], s: 0.36});
      sp.cal = {year: 1917};
      break; }
    case 'restart': {   // day: he starts over, the calendar flips 1917 -> 1927, the new machine slices + wraps a loaf
      const wT = W('restart', 'Ten'), wN = W('restart', 'new'), wS = W('restart', 'slice'), wW = W('restart', 'wrap'), wSo = W('restart', 'so');
      P.push({who: 'magee', p: [12.3, 0, 1.2], ...seq(lf, [[0, 'think', 'worried'], [wN - 4, 'present', 'proud'], [wSo - 2, 'proud', 'happy']]),
        gaze: lf < wN - 4 ? [13.97, 1.95, -0.35] : lf < wSo - 2 ? [11.0, 0.95, 0.3] : 'cam'});
      sp.cal = {year: 1927, prev: 1917, flip: cl((lf - wT + 2) / 12)};
      sp.slicer = {p: MARK.wsMachine, ry: 0, run: cl((lf - wN) / 10), loafT: lf < wS - 4 ? -1 : cl((lf - wS + 4) / (wW - wS + 14))};
      if (lf >= wSo - 2) sp.loaves.push({kind: 'wrapped', hand: 'magee', k: cl((lf - wSo + 2) / 6)});
      break; }
    case 'bench': {   // the first machine goes to his friend Frank Bench (store = Chillicothe Baking Co.)
      const wF = W('bench', 'friend');
      P.push({who: 'magee', p: [2.0, 0, 2.05], ...seq(lf, [[0, 'present', 'proud']]), gaze: [2.0, 1.4, 1.15]});
      P.push({who: 'goldman', p: [2.0, 0, 1.15], ...seq(lf, [[0, 'idle', 'surprised'], [wF - 3, 'cheer', 'grin']])});
      sp.slicer = {p: MARK.storeMachine, ry: 0, run: 1, loafT: (lf % 50) / 50};
      sp.signs.bakery = true; sp.signs.poster = true;
      break; }
    case 'ad': {   // the ad poster, then the first customer gets her wrapped sliced loaf
      const wSi = W('ad', 'since');
      P.push({who: 'goldman', p: [-2.4, 0, 0.8], ...seq(lf, [[0, 'idle', 'happy'], [wSi - 6, 'present', 'proud']]), gaze: [-1.3, 1.1, 1.75]});
      P.push({who: 'woman', p: [-1.3, 0, 1.75], ...seq(lf, [[0, 'idle', 'neutral'], [wSi, 'proud', 'happy']]), gaze: lf < wSi ? [-2.4, 1.3, 0.8] : 'cam'});
      sp.loaves.push({kind: 'wrapped', hand: 'woman', k: cl((lf - wSi + 2) / 6)});
      sp.slicer = {p: MARK.storeMachine, ry: 0, run: 1, loafT: (lf % 50) / 50};
      sp.signs.bakery = true; sp.signs.poster = true;
      break; }
    case 'boom': {   // five years later: everybody on the street carries sliced bread
      const L = s.len;
      P.push({who: 'woman', p: walk(lf, 0, L, [-6.2, 0, 6.0], [-4.9, 0, 6.0]), act: 'walk', expr: 'happy', pace: 1});
      P.push({who: 'kid', p: [-3.8, 0, 5.45], act: 'bounce', expr: 'grin', gaze: 'cam'});
      P.push({who: 'youngwoman', p: walk(lf, 0, L, [-2.9, 0, 4.75], [-5.0, 0, 4.75]), act: 'walk', expr: 'happy', bg: true});
      P.push({who: 'grandma', p: [-6.3, 0, 4.7], act: 'idle', expr: 'happy', basket: true, bg: true});
      for (const w of ['woman', 'youngwoman', 'kid']) sp.loaves.push({kind: 'wrapped', hand: w});
      break; }
    case 'ban': {   // the paperboy shouts the headline, the street is shocked
      const wB = W('ban', 'banned'), wW = W('ban', 'war');
      P.push({who: 'paperboy', p: [-4.6, 0, 6.15], ...seq(lf, [[0, 'talk', 'surprised'], [wB - 4, 'talk', 'shock']]), talk: true, gaze: 'cam'});
      P.push({who: 'woman', p: [-5.4, 0, 5.7], ...seq(lf, [[0, 'idle', 'neutral'], [wW, 'idle', 'surprised'], [wB, 'cross', 'shock']]), gaze: [-4.6, 0.8, 6.15]});
      P.push({who: 'shopper2', p: [-3.85, 0, 5.6], ...seq(lf, [[0, 'idle', 'neutral'], [wB + 2, 'shrug', 'shock']]), gaze: [-4.6, 0.8, 6.15]});
      sp.papers.push({k: 'news1', p: [-4.6, 0.82, 6.48], r: [0, 0.06, Math.sin(lf * 0.3) * 0.03], s: 0.56, pop: cl(lf / 6)});
      sp.loaves.push({kind: 'wrapped', hand: 'woman'});
      break; }
    case 'why': {   // the official: "a sliced loaf needs heavier wrapping"
      const wH = W('why', 'heavier');
      P.push({who: 'banker', p: [22.35, 0, 5.4], ...seq(lf, [[0, 'talk', 'smug'], [wH - 6, 'point', 'smug']]), talk: lf < wH - 6, gaze: lf < wH - 6 ? 'cam' : [MARK.fatLoaf[0], 0.6, MARK.fatLoaf[2]]});
      sp.signs.order = true; sp.crate = MARK.crate;
      sp.loaves.push({kind: lf < wH ? 'wrapped' : 'fat', p: MARK.fatLoaf, ry: 0.3, k: 1});
      break; }
    case 'kitchen': {   // the mother writes to the Times; husband + kids in a rush
      const wHu = W('kitchen', 'husband'), wR = W('kitchen', 'rush');
      sp.kitchen = true;
      P.push({who: 'shopper', p: k(-0.85, 0, 0.2), ...seq(lf, [[0, 'think', 'worried'], [wR, 'tired', 'tired']]), gaze: lf < wHu ? MARK.letter : k(1.6, 1.4, 0.5)});
      P.push({who: 'man', p: walk(lf, wHu - 8, wHu + 30, k(2.1, 0, -2.0), k(0.35, 0, -0.95)), act: walking(lf, wHu - 8, wHu + 30) ? 'walk' : 'idle', expr: 'worried', pace: 1.6});
      P.push({who: 'kid', p: k(0.75, 0, 0.8), ...seq(lf, [[0, 'idle', 'happy'], [wHu + 6, 'bounce', 'grin']])});
      P.push({who: 'paperboy', p: k(-1.85, 0, -0.75), ...seq(lf, [[0, 'idle', 'happy'], [wHu + 10, 'bounce', 'grin']])});
      sp.papers.push({k: 'letter', p: MARK.letter, r: [-Math.PI / 2, 0, -0.25], s: 0.34});
      sp.loaves.push({kind: 'whole', p: [MARK.board[0], MARK.board[1] + 0.02, MARK.board[2]], ry: Math.PI / 2});
      break; }
    case 'slices': {   // "Twenty-two slices of bread to be cut in a hurry!"
      sp.kitchen = true;
      const end = W('slices', 'hurry');
      P.push({who: 'shopper', p: k(-0.85, 0, 0.2), ...seq(lf, [[0, 'pull', 'tired'], [end, 'pull', 'shock']]), sweat: true, gaze: MARK.board});
      sp.stack = Math.min(22, 1 + Math.floor(lf / Math.max(1, end) * 21.99));
      sp.knife = {who: 'shopper', chop: lf / 6};
      sp.loaves.push({kind: 'whole', p: [MARK.board[0], MARK.board[1] + 0.02, MARK.board[2]], ry: Math.PI / 2, k: Math.max(0.45, 1 - lf / (end * 1.6))});
      sp.papers.push({k: 'letter', p: MARK.letter, r: [-Math.PI / 2, 0, -0.25], s: 0.3});
      break; }
    case 'stern': {   // a policeman warns the bakery that keeps slicing
      const wSt = W('stern', 'stern'), wW = W('stern', 'warned');
      P.push({who: 'baker', p: [-5.9, 0, 5.45], ...seq(lf, [[0, 'idle', 'happy'], [wW - 4, 'cross', 'worried']]), gaze: [-5.0, 1.4, 6.0]});
      P.push({who: 'cop', p: [-5.0, 0, 6.0], ...seq(lf, [[0, 'idle', 'smug'], [wW - 6, 'point', 'angry'], [wSt, 'point', 'rage']]), gaze: lf < wSt ? [-5.9, 1.4, 5.45] : 'cam'});
      sp.loaves.push({kind: 'sliced', hand: 'baker', fan: 0.3});
      break; }
    case 'repeal': {   // seven weeks later: the ban is gone (crowd cheers); the official shrugs
      const wT = W('repeal', 'man'), wA = W('repeal', 'admitted');
      P.push({who: 'paperboy', p: [-4.4, 0, 5.4], ...seq(lf, [[0, 'cheer', 'grin']]), gaze: 'cam'});
      P.push({who: 'woman', p: [-5.25, 0, 5.75], ...seq(lf, [[0, 'cheer', 'grin']])});
      P.push({who: 'youngwoman', p: [-3.55, 0, 5.8], ...seq(lf, [[3, 'cheer', 'happy']])});
      P.push({who: 'kid', p: [-2.75, 0, 6.5], act: 'bounce', expr: 'grin'});
      P.push({who: 'grandma', p: [-6.2, 0, 4.95], act: 'idle', expr: 'happy', bg: true});
      P.push({who: 'shopper2', p: [-2.2, 0, 5.0], ...seq(lf, [[6, 'cheer', 'grin']]), bg: true});
      P.push({who: 'banker', p: [-0.2, 0, 6.4], ...seq(lf, [[0, 'idle', 'smug'], [wT, 'shrug', 'worried'], [wA + 8, 'slump', 'sad']]), gaze: lf < wT ? [-4.4, 1, 5.6] : 'cam'});
      sp.papers.push({k: 'news2', p: [-4.4, 1.02, 5.71], r: [0, 0, Math.sin(lf * 0.4) * 0.06], s: 0.5});
      for (const w of ['woman', 'youngwoman']) sp.loaves.push({kind: 'wrapped', hand: w});
      break; }
    case 'museum': {   // today: the first machine in the museum, under a spotlight
      sp.museum = true;
      sp.slicer = {p: [MARK.museum[0], 0.35, MARK.museum[2]], ry: 0, run: 0, loafT: -1};
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: th, clock: 9 + f / 30 / 120, nStoryCars: K.length, sp};
}
