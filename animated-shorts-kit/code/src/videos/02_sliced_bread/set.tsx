// SET for "The Sliced Bread Ban": the kit's grocery (+ workshop) and the 1930s downtown block, plus this story's props (props.tsx).
// SetBefore = static sets; SetAfter = story props, some carried in a character's hand (positions from the rig via charPts).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {charPts, findPerson} from '../../engine/camera/camera';
import {useStoryMats, Slicer, Loaf, SliceStack, PaperSheet, Sign, YearCalendar, Fire, Kitchen, Museum, Knife} from './props';
import {MARK, type Stage} from './stage';

type V3 = [number, number, number];
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => ({k: useMats(), s: useStoryMats()});
type D = ReturnType<typeof useSetData>;
type P = {d: D; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
const FIRE_SPOTS: V3[] = [[10.6, 0.92, -1.0], [11.2, 0.93, -1.08], [11.8, 0.93, -0.98], [12.3, 0.92, -1.12], [11.0, 1.55, -1.38], [12.0, 1.7, -1.38], [10.9, 0.92, -0.85], [12.05, 0.92, -0.86]];

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d.k} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
</>);

/** right-hand position of the first character with that look (null if not on stage) */
const handOf = (st: Stage, who: string, f: number, cam: THREE.Vector3, vel: (THREE.Vector3 | null)[]) => {
  const i = findPerson(st as any, who); if (i < 0) return null;
  return charPts(st.people[i], f, cam, vel[i]).handR;
};
const faceCam = (p: {x: number; z: number} | V3, cam: THREE.Vector3) => { const x = Array.isArray(p) ? p[0] : p.x, z = Array.isArray(p) ? p[2] : p.z; return Math.atan2(cam.x - x, cam.z - z); };

export const SetAfter: React.FC<P> = ({d, f, st, cam, vel}) => {
  const m = d.s, sp = st.sp;
  return (<>
    <ThingsView t={st.things} f={f} cam={cam} />
    {/* in-world signs */}
    {sp.signs.sold !== undefined && <Sign m={m.sold} p={MARK.soldSign} ry={Math.PI} w={0.8} h={0.5} k={sp.signs.sold} frame={m.wood} />}
    {sp.signs.bakery && <group><Sign m={m.bakery} p={MARK.bakerySign} ry={-Math.PI / 2} w={1.4} h={0.52} frame={m.greenD} />
      {[-0.55, 0.55].map((x) => <mesh key={x} geometry={cyl} material={m.iron} position={[MARK.bakerySign[0], (MARK.bakerySign[1] + 0.26 + 3.6) / 2, MARK.bakerySign[2] + x]} scale={[0.015, 3.6 - MARK.bakerySign[1] - 0.26, 0.015]} />)}</group>}
    {sp.signs.poster && <Sign m={m.poster} p={MARK.poster} ry={Math.PI / 2} w={0.5} h={0.75} frame={m.wood} />}
    {sp.signs.order && <group>
      {[[-0.22, 0.12], [0.22, 0.12], [0, -0.22]].map(([x, z], i) => <mesh key={i} geometry={box} material={m.wood} position={[MARK.order[0] + x * 0.9, 0.62, MARK.order[2] + z * 0.4]} rotation={[z * 0.5, 0, -x * 0.5]} scale={[0.04, 1.28, 0.04]} castShadow />)}
      <PaperSheet m={m} k="order" p={[MARK.order[0], MARK.order[1], MARK.order[2] + 0.05]} r={[-0.12, 0, 0]} s={0.62} /></group>}
    {sp.crate && <mesh geometry={box} material={m.woodL} position={[sp.crate[0], 0.2, sp.crate[2]]} scale={[0.4, 0.4, 0.4]} castShadow receiveShadow />}
    {sp.cal && <YearCalendar m={m} p={MARK.calendar} ry={-Math.PI / 2} year={sp.cal.year} prev={sp.cal.prev} flip={sp.cal.flip} s={0.5} />}
    {/* rooms dressed for the story */}
    {sp.kitchen && <Kitchen m={m} p={MARK.kitchen} />}
    {sp.kitchen && <mesh geometry={box} material={m.board} position={[MARK.board[0], MARK.board[1] + 0.01, MARK.board[2]]} scale={[0.52, 0.02, 0.3]} castShadow />}
    {sp.museum && <Museum m={m} p={MARK.museum} />}
    {sp.stack !== undefined && <group position={MARK.stack}><SliceStack m={m} n={sp.stack} /></group>}
    <Fire m={m} f={f} k={sp.fire ?? 0} spots={FIRE_SPOTS} cam={cam} />
    {/* hero prop */}
    {sp.slicer && <group position={sp.slicer.p} rotation={[0, sp.slicer.ry, 0]}><Slicer m={m} f={f} run={sp.slicer.run} loafT={sp.slicer.loafT} /></group>}
    {/* papers */}
    {sp.papers.map((q, i) => <PaperSheet key={'p' + i} m={m} k={q.k} p={q.p} r={q.r} s={q.s} pop={q.pop} />)}
    {/* loaves: on a mark or in a hand */}
    {sp.loaves.map((l, i) => {
      if (l.hand) { const h = handOf(st, l.hand, f, cam, vel); if (!h) return null;
        return <group key={'l' + i} position={[h.x, h.y - 0.1, h.z]} rotation={[0, faceCam(h, cam), 0]} scale={0.8}><Loaf m={m} kind={l.kind} fan={l.fan} k={l.k ?? 1} /></group>; }
      return <group key={'l' + i} position={l.p} rotation={[0, l.ry ?? 0, 0]}><Loaf m={m} kind={l.kind} fan={l.fan} k={l.k ?? 1} /></group>;
    })}
    {sp.knife && (() => { const h = handOf(st, sp.knife.who, f, cam, vel); return h ? <Knife m={m} p={[h.x, h.y, h.z]} ry={faceCam(h, cam)} chop={sp.knife.chop} /> : null; })()}
  </>);
};
