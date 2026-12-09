// SOLIDS for the checkers: the town (engine), the kit's grocery + workshop rooms (hand-built in store.tsx) and this story's furniture.
// [x0, x1, y0, y1, z0, z1, name]. LOGIC_SOLIDS = what people must not walk through.
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const STORE: Box[] = [
  [-4.05, -3.95, 0, 3.6, -14, 4.05, 'store wall W'], [3.95, 4.05, 0, 3.6, -14, 4.05, 'store wall E'], [-4, 4, 0, 3.6, -14.05, -13.95, 'store back wall'],
  [-4, -1.2, 0, 3.6, 3.95, 4.05, 'store front W'], [1.2, 4, 0, 3.6, 3.95, 4.05, 'store front E'], [-1.2, 1.2, 2.6, 3.6, 3.95, 4.05, 'store door header'],
  [-3.26, -1.54, 0, 1.06, 1.18, 2.02, 'counter'], [-2.45, -1.95, 0, 0.5, -1.65, -1.15, 'cans W'], [1.95, 2.45, 0, 0.5, -1.65, -1.15, 'cans E'],
  [3.3, 3.9, 0, 0.6, 3.25, 3.85, 'barrel'],
];
const WORKSHOP: Box[] = [
  [9.9, 10.0, 0, 3.2, -1.55, 3.95, 'workshop wall W'], [14.0, 14.1, 0, 3.2, -1.55, 3.95, 'workshop wall E'], [9.95, 14.05, 0, 3.2, -1.6, -1.45, 'workshop back wall'],
  [10.25, 12.55, 0, 0.92, -1.46, -0.74, 'workbench'], [12.75, 13.85, 0, 1.75, -1.4, -0.9, 'shelf'], [9.85, 11.15, 0, 0.8, 0.78, 1.02, 'sawhorse'], [13.3, 13.8, 0, 0.65, 0.7, 1.1, 'crates'],
];
const KIT = [20, -40], MUS = [0, -40];
const room = (c: number[], hw: number, z0: number, z1: number, h: number, n: string): Box[] => [
  [c[0] - hw - 0.1, c[0] - hw, 0, h, c[1] + z0, c[1] + z1, n + ' wall W'], [c[0] + hw, c[0] + hw + 0.1, 0, h, c[1] + z0, c[1] + z1, n + ' wall E'],
  [c[0] - hw, c[0] + hw, 0, h, c[1] + z0 - 0.1, c[1] + z0, n + ' back wall'], [c[0] - hw, c[0] + hw, 0, h, c[1] + z1, c[1] + z1 + 0.1, n + ' front wall']];
const STORY: Box[] = [
  [10.32, 11.68, 0, 0.62, 0.05, 0.6, 'slicer (workshop)'], [1.54, 3.06, 0, 1.45, -0.3, 0.45, 'slicer (store)'],
  ...room(KIT, 3, -2.5, 6, 3.6, 'kitchen'), [KIT[0] - 0.65, KIT[0] + 0.65, 0, 0.66, KIT[1] - 0.4, KIT[1] + 0.4, 'kitchen table'],
  [KIT[0] - 2.73, KIT[0] - 1.97, 0, 0.9, KIT[1] - 2.27, KIT[1] - 1.63, 'stove'], [KIT[0] + 0.8, KIT[0] + 1.2, 0, 1.06, KIT[1] - 0.85, KIT[1] - 0.45, 'chair'],
  ...room(MUS, 3, -1.6, 7, 3.8, 'museum'), [MUS[0] - 0.9, MUS[0] + 0.9, 0, 0.35, MUS[1] - 0.4, MUS[1] + 0.4, 'museum plinth'],
  [21.25, 21.65, 0, 0.4, 5.55, 5.95, 'crate'], [22.95, 23.45, 0, 1.3, 5.45, 5.75, 'easel'],
];
export const SOLIDS: Box[] = [...townSolids(), ...STORE, ...WORKSHOP, ...STORY];
// the workshop slicer is only on set in 'restart' (nobody walks there): left out of the walk-through check so 'fire' can use the floor
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...STORE, ...WORKSHOP, ...STORY.filter((b) => b[6] !== 'slicer (workshop)')];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
