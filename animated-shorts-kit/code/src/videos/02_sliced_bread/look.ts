// LIGHT story for "The Sliced Bread Ban": [start seconds, tod]. Street = day, the bakery store = indoor, the workshop/kitchen = practical-lit
// interior, the repeal = golden hour. MOOD: the fire is at night (blue), the museum is dim around its spotlight.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.fire, 'workshop'], [R.bench, 'indoor'], [R.boom, 'day'], [R.kitchen, 'indoor'], [R.stern, 'day'], [R.repeal, 'golden'], [R.museum, 'indoor']];
export const INTERIOR = {shots: ['restart'] as string[], centre: [12, 1.0] as [number, number], pool: [11.6, 0, 1.3] as [number, number, number],
  lamp: [11.7, 2.4, -0.4] as [number, number, number], lampPt: [11.7, 2.25, -0.4] as [number, number, number], cool: [13.25, 2.3, -1.0] as [number, number, number], warm: [12, 2.7, 1.5] as [number, number, number]};
/** night mood 0..1 (old frame) */
export const MOOD = (f: number) => { const t = f / 30; return t >= R.fire && t < R.restart ? 1 : t >= R.museum ? 0.82 : 0; };
