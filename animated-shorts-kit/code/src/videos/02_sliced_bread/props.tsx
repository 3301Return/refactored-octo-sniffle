// STORY props for "The Sliced Bread Ban": hero bread slicer (3D), loaves (whole / sliced / wrapped), papers (newspapers, letter,
// government order, blueprints), in-world signs, fire + smoke, a kitchen corner and a museum niche. Same style as the engine
// kits: flat toon materials (lookToon), procedural canvas textures, the ink pass outlines everything.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {drawWallpaper, drawDay, drawTiles, drawWood} from '../../engine/look/draw';

type V3 = [number, number, number];
const toon = lookToon;
const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const box = new THREE.BoxGeometry(1, 1, 1), plane = new THREE.PlaneGeometry(1, 1), cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 20);
const cone = new THREE.ConeGeometry(0.5, 1, 16, 1, true), taper = new THREE.CylinderGeometry(0.03, 0.05, 1, 10), sph = new THREE.SphereGeometry(0.5, 14, 10), torus = new THREE.TorusGeometry(0.5, 0.06, 8, 28);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const pop = (t: number) => { t = cl(t); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- canvas helpers ----------
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return {c, g: c.getContext('2d')!}; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
/** text that shrinks to fit maxW */
const fit = (g: CanvasRenderingContext2D, s: string, x: number, y: number, maxW: number, size: number) => {
  let fs = size; g.font = `900 ${fs}px ${FONT}`; while (g.measureText(s).width > maxW && fs > 8) { fs -= 2; g.font = `900 ${fs}px ${FONT}`; } g.fillText(s, x, y); };
const grain = (g: CanvasRenderingContext2D, w: number, h: number, n = 700, a = 0.035) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(90,60,30,${a * (0.5 + hash(i * 7.1))})`; g.fillRect(hash(i * 3.3) * w, hash(i * 5.7) * h, 2, 2); } };
const sheet = (w: number, h: number, col = '#f2ead4', border = 10) => { const r = cv(w, h); r.g.fillStyle = col; r.g.fillRect(0, 0, w, h); grain(r.g, w, h); r.g.lineWidth = border; r.g.strokeStyle = INK; r.g.strokeRect(border / 2, border / 2, w - border, h - border); return r; };
const lines = (g: CanvasRenderingContext2D, x: number, y: number, w: number, n: number, gap = 24, col = '#9a917c') => { g.fillStyle = col; for (let r = 0; r < n; r++) g.fillRect(x, y + r * gap, w - (r % 3) * w * 0.14, 8); };

const newsTex = (head: string[], date: string) => { const {c, g} = sheet(512, 680, '#efe6d0', 8); g.fillStyle = INK; g.textAlign = 'center';
  fit(g, 'THE EVENING STAR', 256, 64, 460, 48); g.fillRect(24, 80, 464, 6); g.font = `900 22px ${FONT}`; g.fillText(date, 256, 112); g.fillRect(24, 124, 464, 3);
  head.forEach((t, i) => { g.fillStyle = i === 0 ? '#b2391f' : INK; fit(g, t, 256, 210 + i * 96, 470, 92); });
  lines(g, 28, 220 + head.length * 96, 216, 8); lines(g, 268, 220 + head.length * 96, 216, 8); return tex(c); };
const letterTex = () => { const {c, g} = sheet(512, 680, '#f6f0e0'); g.fillStyle = INK; g.textAlign = 'left';
  g.font = `900 28px ${FONT}`; g.fillText('To the Editor,', 44, 78); lines(g, 44, 104, 424, 2);
  g.fillStyle = '#2a4a7a'; g.font = `900 30px ${FONT}`; ['"...how important', 'sliced bread is to', 'the morale and', 'saneness of a', 'household."'].forEach((t, i) => g.fillText(t, 44, 190 + i * 40));
  lines(g, 44, 400, 424, 3); g.fillStyle = '#b2391f'; fit(g, 'TWENTY-TWO SLICES', 44, 520, 424, 42); g.fillStyle = '#b2391f'; fit(g, 'IN A HURRY!', 44, 572, 424, 42);
  g.fillStyle = INK; g.font = `900 24px ${FONT}`; g.fillText('- a housewife, Jan. 26, 1943', 44, 636); return tex(c); };
const orderTex = () => { const {c, g} = sheet(512, 680, '#f4ecd6'); g.textAlign = 'center'; g.fillStyle = INK;
  g.font = `900 26px ${FONT}`; g.fillText('U.S. FOOD ADMINISTRATOR', 256, 70); g.fillRect(40, 86, 432, 5);
  g.fillStyle = '#b2391f'; fit(g, 'ORDER', 256, 186, 420, 104);
  g.fillStyle = INK; fit(g, 'NO SLICED', 256, 290, 440, 80); fit(g, 'BREAD', 256, 374, 440, 80);
  g.font = `900 24px ${FONT}`; g.fillText('EFFECTIVE JAN. 18, 1943', 256, 430); lines(g, 60, 470, 392, 4);
  g.beginPath(); g.arc(400, 600, 44, 0, 7); g.fillStyle = '#c8432a'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); return tex(c); };
const blueprintTex = () => { const {c, g} = cv(640, 480); g.fillStyle = '#2f5f9a'; g.fillRect(0, 0, 640, 480);
  g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 1; for (let x = 0; x < 640; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 480); g.stroke(); } for (let y = 0; y < 480; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(640, y); g.stroke(); }
  g.strokeStyle = '#eaf2ff'; g.lineWidth = 6; g.strokeRect(110, 170, 420, 150); g.strokeRect(250, 110, 140, 210); for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(268 + i * 13, 125); g.lineTo(268 + i * 13, 300); g.lineWidth = 3; g.stroke(); }
  g.lineWidth = 5; g.beginPath(); g.arc(470, 250, 56, 0, 7); g.stroke(); g.fillStyle = '#eaf2ff'; g.font = `900 34px ${FONT}`; g.textAlign = 'center'; g.fillText('BREAD SLICER', 320, 400);
  g.lineWidth = 10; g.strokeStyle = '#eaf2ff'; g.strokeRect(5, 5, 630, 470); return tex(c); };
const signTex = (l: [string, number, string][], o: {w: number; h: number; bg: string; border: string}) => { const {c, g} = cv(o.w, o.h); g.fillStyle = o.bg; g.fillRect(0, 0, o.w, o.h); grain(g, o.w, o.h, 400, 0.05);
  g.lineWidth = o.h * 0.05; g.strokeStyle = o.border; g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, o.w - g.lineWidth, o.h - g.lineWidth);
  const tot = l.reduce((s, q) => s + q[1], 0), H = o.h * 0.78; let y = o.h * 0.11; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const [t, k, col] of l) { const h = H * k / tot; g.fillStyle = col; fit(g, t, o.w / 2, y + h / 2, o.w * 0.86, h * 0.8); y += h; } return tex(c); };
const calTex = (year: number) => { const {c, g} = sheet(384, 512, '#fbf3e0'); g.fillStyle = '#b2391f'; g.fillRect(10, 10, 364, 96);
  g.fillStyle = '#fbf3e0'; g.textAlign = 'center'; g.font = `900 40px ${FONT}`; g.fillText('CALENDAR', 192, 74);
  g.fillStyle = INK; g.font = `900 124px ${FONT}`; g.fillText(String(year), 192, 262);
  g.fillStyle = '#9a917c'; for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) g.fillRect(40 + k * 44, 320 + r * 40, 28, 22); return tex(c); };
const flameTex = (glow = false) => { const {c, g} = cv(128, 256); const gr = g.createRadialGradient(64, 200, 4, 64, 170, 130);
  if (glow) { gr.addColorStop(0, 'rgba(255,200,90,0.9)'); gr.addColorStop(0.5, 'rgba(255,110,30,0.45)'); gr.addColorStop(1, 'rgba(200,40,10,0)'); }
  else { gr.addColorStop(0, 'rgba(255,246,190,1)'); gr.addColorStop(0.3, 'rgba(255,196,60,1)'); gr.addColorStop(0.62, 'rgba(242,96,28,1)'); gr.addColorStop(0.9, 'rgba(178,40,20,0.95)'); gr.addColorStop(1, 'rgba(150,30,16,0)'); }
  g.fillStyle = gr; g.beginPath(); g.moveTo(64, 4); g.bezierCurveTo(96, 80, 124, 150, 112, 206); g.bezierCurveTo(100, 250, 28, 250, 16, 206); g.bezierCurveTo(4, 150, 32, 80, 64, 4); g.fill(); return tex(c); };
const puffTex = () => { const {c, g} = cv(128, 128); const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); };
const clothTex = () => { const {c, g} = cv(256, 256); g.fillStyle = '#f4ecd6'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(200,67,42,0.55)';
  for (let i = 0; i < 8; i++) { g.fillRect(i * 32, 0, 16, 256); g.fillRect(0, i * 32, 256, 16); } const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); return t; };
const wrapTex = () => { const {c, g} = cv(256, 128); g.fillStyle = '#f3efe4'; g.fillRect(0, 0, 256, 128); g.fillStyle = 'rgba(180,170,150,0.25)'; for (let i = 0; i < 20; i++) g.fillRect(hash(i) * 256, 0, 3, 128);
  g.fillStyle = '#c8432a'; g.fillRect(0, 40, 256, 48); g.fillStyle = '#2a5f9a'; g.fillRect(0, 34, 256, 6); g.fillRect(0, 88, 256, 6);
  g.fillStyle = '#fbf3e0'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'SLICED', 128, 65, 200, 36); return tex(c); };

/** all story materials, built once (after the fonts are ready: Video renders only then) */
export const useStoryMats = () => useMemo(() => {
  const S = (l: [string, number, string][], o: {w: number; h: number; bg: string; border: string}) => toon({map: signTex(l, o)});
  const wp = drawWallpaper(1.333); wp.repeat.set(2, 1);
  const tiles = drawTiles(); tiles.repeat.set(3, 3);
  const dark = drawWood('#5a2a1e', {planks: 2, seed: 33}); dark.repeat.set(1, 1);
  const kwp = drawWallpaper(1.333); kwp.repeat.set(4.5, 1); const kws = drawWallpaper(1.333); kws.repeat.set(6.4, 1);
  const kt = drawTiles(); kt.repeat.set(6, 8.5); const mf = drawWood('#3a2420', {planks: 8, seed: 7}); mf.repeat.set(3, 4);
  return {
    green: toon({color: '#2e6a58'}, 1.0), greenD: toon({color: '#234639'}, 0.6), iron: toon({color: '#2e2a33'}, 0.8), chrome: toon({color: '#c9ccd4'}, 1.5),
    brass: toon({color: '#d8a040', emissive: '#3a2a10'}, 1.2), cream: toon({color: '#f2e3c0'}), red: toon({color: '#c8432a'}), slot: toon({color: '#1c1a22'}),
    crust: toon({color: '#c9843a'}), crumb: toon({color: '#f6e2b0'}), wrap: toon({map: wrapTex()}), waxRoll: toon({color: '#f3efe4'}),
    news1: toon({map: newsTex(['SLICED', 'BREAD', 'BANNED!'], 'MONDAY, JAN. 18, 1943'), side: THREE.DoubleSide}),
    news2: toon({map: newsTex(['BAN', 'LIFTED!', 'SLICED BREAD'], 'MONDAY, MARCH 8, 1943'), side: THREE.DoubleSide}),
    letter: toon({map: letterTex(), side: THREE.DoubleSide}), order: toon({map: orderTex(), side: THREE.DoubleSide}), blue: toon({map: blueprintTex(), side: THREE.DoubleSide}),
    sold: S([['SOLD', 3, '#b2391f'], ['ALL 3 STORES', 1, INK]], {w: 512, h: 320, bg: '#f4ecd6', border: '#b2391f'}),
    bakery: S([['CHILLICOTHE', 1.2, '#f6e7b4'], ['BAKING CO.', 1.6, '#f6e7b4']], {w: 1024, h: 384, bg: '#2a5f9a', border: '#f6e7b4'}),
    poster: S([['KLEEN MAID', 1.6, '#b2391f'], ['SLICED BREAD', 1.6, '#2a5f9a'], ['"THE GREATEST', 0.62, INK], ['FORWARD STEP IN', 0.62, INK], ['THE BAKING INDUSTRY', 0.62, INK], ['SINCE BREAD', 0.62, INK], ['WAS WRAPPED"', 0.62, INK]], {w: 512, h: 768, bg: '#f6efd8', border: '#b2391f'}),
    plaque: S([['FIRST BREAD-SLICING', 1, '#f6e7b4'], ['MACHINE', 1.3, '#f6e7b4'], ['O. F. ROHWEDDER', 0.8, '#e9b64a']], {w: 768, h: 384, bg: '#2b2a33', border: '#d8a040'}),
    nameplate: S([['BREAD SLICER', 1, INK]], {w: 512, h: 96, bg: '#d8a040', border: INK}),
    cal: new Map<number, THREE.Material>([1917, 1927, 1943].map((y) => [y, toon({map: calTex(y)})])),
    flame: new THREE.MeshBasicMaterial({map: flameTex(), transparent: true, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide}),
    flameGlow: new THREE.MeshBasicMaterial({map: flameTex(true), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false, side: THREE.DoubleSide}),
    smoke: new THREE.MeshBasicMaterial({map: puffTex(), color: '#4a4450', transparent: true, opacity: 0.5, depthWrite: false, fog: false}),
    char: toon({color: '#2a2024'}), cloth: toon({map: clothTex()}), wall: toon({map: wp}), tiles: toon({map: tiles}),
    window: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.2, 1.15, 1.05)}), wood: toon({color: '#8a5a32'}), woodL: toon({color: '#b07a44'}),
    plate: toon({color: '#f8f4ea'}), stove: toon({color: '#3a3644'}, 0.8), velvet: toon({color: '#8a2030'}), museumWall: toon({color: '#3a2a3a'}), plinth: toon({map: dark}),
    knife: toon({color: '#d8dce4'}, 1.5), board: toon({color: '#b98a52'}),
    kWall: toon({map: kwp}), kWallS: toon({map: kws}), kTiles: toon({map: kt}), mFloor: toon({map: mf}), shade: toon({color: '#2f6f53'}),
    bulb: new THREE.MeshBasicMaterial({color: '#fff2c8', toneMapped: false}),
  };
}, []);
export type SMats = ReturnType<typeof useStoryMats>;

const M: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; g?: THREE.BufferGeometry; sh?: boolean}> = ({m, p, s, r = [0, 0, 0], g = box, sh = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow />;

// ---------- bread ----------
/** loaf cross-section (z, y): a pan loaf with a domed top; extruded along +x (geometry rotated so the slices face +-x) */
const LW = 0.2, LH = 0.17, LL = 0.42;
const loafShape = (() => { const s = new THREE.Shape(), w = LW / 2; s.moveTo(-w + 0.01, 0); s.lineTo(w - 0.01, 0); s.quadraticCurveTo(w, 0, w, 0.012); s.lineTo(w, LH * 0.62);
  s.bezierCurveTo(w + 0.01, LH * 1.02, -w - 0.01, LH * 1.02, -w, LH * 0.62); s.lineTo(-w, 0.012); s.quadraticCurveTo(-w, 0, -w + 0.01, 0); return s; })();
const extr = (d: number) => { const g = new THREE.ExtrudeGeometry(loafShape, {depth: d, bevelEnabled: false, curveSegments: 10}); g.rotateY(Math.PI / 2); g.translate(-d / 2, 0, 0); return g; };
const loafG = extr(LL), sliceG = extr(LL / 12 - 0.004);
export type LoafKind = 'whole' | 'sliced' | 'wrapped' | 'fat';
/** a loaf standing on y=0 at its origin, long axis = local x. fan = gap between slices (0..1). k = pop-in scale */
export const Loaf: React.FC<{m: SMats; kind: LoafKind; fan?: number; k?: number; n?: number}> = ({m, kind, fan = 0, k = 1, n = 12}) => {
  if (k < 0.01) return null;
  if (kind === 'whole') return <mesh geometry={loafG} material={[m.crumb, m.crust]} scale={k} castShadow />;
  if (kind === 'wrapped' || kind === 'fat') { const f = kind === 'fat' ? 1.9 : 1;
    return <group scale={k}><M m={m.wrap} p={[0, LH * 0.5 * f, 0]} s={[LL * 1.04 * f, LH * 1.02 * f, LW * 1.06 * f]} />
      {kind === 'fat' && [0, 1, 2].map((i) => <M key={i} m={m.waxRoll} p={[0, LH * f + 0.01 + i * 0.022, 0]} s={[LL * (1.7 - i * 0.2), 0.02, LW * (1.7 - i * 0.2)]} r={[0, i * 0.4, 0]} />)}</group>; }
  const t = LL / 12, gap = 0.004 + fan * 0.03;
  return <group scale={k}>{Array.from({length: n}, (_, i) => <mesh key={i} geometry={sliceG} material={[m.crumb, m.crust]} position={[(i - (n - 1) / 2) * (t + gap), 0, 0]} rotation={[0, 0, fan * 0.05 * (i - (n - 1) / 2)]} castShadow />)}</group>;
};
/** a stack of n flat slices (kitchen: "twenty-two slices") */
export const SliceStack: React.FC<{m: SMats; n: number}> = ({m, n}) => (<group>
  {Array.from({length: Math.floor(n)}, (_, i) => { const col = i % 11, row = Math.floor(i / 11);
    return <mesh key={i} geometry={sliceG} material={[m.crumb, m.crust]} position={[(row - 0.5) * 0.24 + (hash(i) - 0.5) * 0.035, 0.012 + col * 0.021, (hash(i + 40) - 0.5) * 0.035]} rotation={[0, (hash(i + 7) - 0.5) * 0.7, -Math.PI / 2]} scale={[1, 1, 1]} castShadow />; })}
</group>);

// ---------- hero prop: the bread slicer ----------
/** Rohwedder-style slicer: cast-iron legs, green enamel table, blade housing with a window onto the reciprocating blades, flywheel,
 *  motor, wax-paper wrapper at the outfeed. Local frame: x = length (infeed -x -> outfeed +x), front = +z, floor y = 0.
 *  run 0..1 = machine running (blades + flywheel move); loafT 0..1 = one loaf from infeed to wrapped; f = frame */
export const Slicer: React.FC<{m: SMats; f: number; run?: number; loafT?: number}> = ({m, f, run = 0, loafT = -1}) => {
  const ph = f * 0.9 * run, TOP = 0.82;
  const t = loafT;
  return (<group>
    {[[-0.62, -0.22], [0.62, -0.22], [-0.62, 0.22], [0.62, 0.22]].map(([x, z], i) => <M key={i} m={m.iron} g={taper} p={[x, 0.36, z]} s={[1, 0.72, 1]} />)}
    {[[-0.62], [0.62]].map(([x], i) => <M key={'b' + i} m={m.iron} p={[x, 0.12, 0]} s={[0.07, 0.05, 0.5]} sh={false} />)}
    <M m={m.greenD} p={[0, 0.62, 0]} s={[1.36, 0.24, 0.5]} /><M m={m.green} p={[0, TOP - 0.04, 0]} s={[1.52, 0.08, 0.6]} />
    <M m={m.brass} p={[0, TOP - 0.04, 0.302]} s={[1.52, 0.02, 0.006]} sh={false} />
    {/* infeed tray: rails + rollers */}
    {[-0.17, 0.17].map((z) => <M key={z} m={m.chrome} p={[-0.47, TOP + 0.03, z]} s={[0.56, 0.05, 0.02]} />)}
    {Array.from({length: 6}, (_, i) => <M key={'r' + i} m={m.iron} g={cyl} p={[-0.7 + i * 0.09, TOP + 0.012, 0]} s={[0.03, 0.32, 0.03]} r={[Math.PI / 2, 0, 0]} sh={false} />)}
    {/* blade housing with a dark window and the blades */}
    <M m={m.green} p={[0, TOP + 0.3, 0]} s={[0.42, 0.6, 0.56]} /><M m={m.greenD} p={[0, TOP + 0.62, 0]} s={[0.5, 0.06, 0.62]} />
    <M m={m.brass} p={[0, TOP + 0.66, 0]} s={[0.12, 0.04, 0.12]} r={[0, 0.78, 0]} />
    <M m={m.slot} g={plane} p={[0, TOP + 0.24, 0.282]} s={[0.32, 0.34, 1]} sh={false} />
    {Array.from({length: 9}, (_, i) => <M key={'bl' + i} m={m.chrome} p={[-0.13 + i * 0.0325, TOP + 0.24 + Math.sin(ph + i * 0.7) * 0.035 * run, 0.27]} s={[0.006, 0.3, 0.02]} sh={false} />)}
    <M m={m.nameplate} g={plane} p={[0, TOP + 0.5, 0.282]} s={[0.34, 0.065, 1]} sh={false} />
    {/* flywheel on the front-right, motor underneath */}
    <group position={[0.52, TOP + 0.2, 0.33]} rotation={[0, 0, -ph * 0.6]}>
      <mesh geometry={torus} material={m.iron} scale={[0.5, 0.5, 0.5]} castShadow />
      {Array.from({length: 6}, (_, i) => <M key={i} m={m.iron} p={[0, 0, 0]} s={[0.025, 0.48, 0.025]} r={[0, 0, (i * Math.PI) / 6]} sh={false} />)}
      <M m={m.brass} g={cyl} p={[0, 0, 0.02]} s={[0.07, 0.06, 0.07]} r={[Math.PI / 2, 0, 0]} sh={false} />
    </group>
    <M m={m.iron} g={cyl} p={[0.25, 0.4, -0.02]} s={[0.24, 0.34, 0.24]} r={[0, 0, Math.PI / 2]} />
    <M m={m.slot} p={[0.4, 0.6, 0.29]} s={[0.02, 0.42, 0.02]} r={[0, 0, 0.5]} sh={false} />
    {/* wrapper: wax-paper roll over the outfeed */}
    <M m={m.greenD} p={[0.48, TOP + 0.12, -0.12]} s={[0.4, 0.24, 0.3]} />
    <group position={[0.48, TOP + 0.34, -0.12]} rotation={[0, 0, -ph * 0.4]}><M m={m.waxRoll} g={cyl} p={[0, 0, 0]} s={[0.16, 0.34, 0.16]} r={[Math.PI / 2, 0, 0]} /><M m={m.iron} g={cyl} p={[0, 0, 0]} s={[0.03, 0.4, 0.03]} r={[Math.PI / 2, 0, 0]} sh={false} /></group>
    {/* crank */}
    <group position={[-0.76, TOP - 0.1, 0.2]} rotation={[0, 0, ph * 0.3]}><M m={m.iron} p={[0, 0.07, 0]} s={[0.025, 0.16, 0.025]} /><M m={m.red} g={sph} p={[0, 0.16, 0.02]} s={[0.05, 0.05, 0.05]} /></group>
    {/* the loaf going through */}
    {t >= 0 && t < 0.5 && <group position={[-0.66 + (t / 0.5) * 0.5, TOP + 0.04, 0]}><Loaf m={m} kind="whole" /></group>}
    {t >= 0.5 && t < 0.8 && <group position={[0.32 + (t - 0.5) * 0.3, TOP + 0.24, 0.08]}><Loaf m={m} kind="sliced" fan={sm((t - 0.5) / 0.12) * 0.7} /></group>}
    {t >= 0.8 && <group position={[0.42, TOP + 0.24, 0.08]}><Loaf m={m} kind="wrapped" k={pop((t - 0.8) / 0.12)} /></group>}
  </group>);
};

// ---------- papers + signs ----------
export type PaperK = 'news1' | 'news2' | 'letter' | 'order' | 'blue';
const PAPER_WH: Record<PaperK, [number, number]> = {news1: [0.753, 1], news2: [0.753, 1], letter: [0.753, 1], order: [0.753, 1], blue: [1.333, 1]};
export const PaperSheet: React.FC<{m: SMats; k: PaperK; p: V3; r?: V3; s?: number; pop?: number}> = ({m, k, p, r = [0, 0, 0], s = 0.4, pop: pp = 1}) => {
  const [w, h] = PAPER_WH[k], q = s * pop(pp); if (q < 0.005) return null;
  return <mesh geometry={plane} material={m[k]} position={p} rotation={r} scale={[w * q, h * q, 1]} castShadow />;
};
export const Sign: React.FC<{m: THREE.Material; p: V3; ry: number; w: number; h: number; k?: number; frame?: THREE.Material}> = ({m, p, ry, w, h, k = 1, frame}) => {
  const q = pop(k); if (q < 0.01) return null;
  return <group position={p} rotation={[0, ry, 0]} scale={[q, q, 1]}>{frame && <M m={frame} p={[0, 0, -0.02]} s={[w + 0.06, h + 0.06, 0.03]} />}<mesh geometry={plane} material={m} scale={[w, h, 1]} position={[0, 0, 0.002]} /></group>;
};
export const YearCalendar: React.FC<{m: SMats; p: V3; ry: number; year: number; prev?: number; flip?: number; s?: number}> = ({m, p, ry, year, prev, flip = 1, s = 0.5}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.iron} p={[0, s * 0.56, -0.01]} s={[s * 0.1, s * 0.06, 0.02]} sh={false} />
    <mesh geometry={plane} material={m.cal.get(year)!} scale={[s * 0.75, s, 1]} position={[0, 0, 0.002]} />
    {prev !== undefined && flip < 1 && <group position={[0, s * 0.5, 0.006]} rotation={[-sm(flip) * 1.9, 0, sm(flip) * 0.5]}>
      <mesh geometry={plane} material={m.cal.get(prev)!} position={[0, -s * 0.5, 0]} scale={[s * 0.75, s, 1]} /></group>}
  </group>);

// ---------- fire ----------
/** flames along a line (a..b), k = 0..1 strength; billboards face the camera; smoke rises; light flickers */
export const Fire: React.FC<{m: SMats; f: number; k: number; spots: V3[]; cam: THREE.Vector3}> = ({m, f, k, spots, cam}) => {
  if (k <= 0.01) return null;
  const fl = 0.85 + 0.15 * Math.sin(f * 1.7) + 0.1 * Math.sin(f * 3.1 + 1);
  return (<>
    {spots.map((s, i) => { const ry = Math.atan2(cam.x - s[0], cam.z - s[2]), h = (0.8 + 0.45 * hash(i)) * k * (0.85 + 0.2 * Math.sin(f * 0.9 + i * 2.1));
      return <group key={i} position={s} rotation={[0, ry, 0]}>
        <mesh geometry={plane} material={m.flameGlow} position={[0, h * 0.5, -0.02]} scale={[h * 1.1, h * 1.4, 1]} />
        <mesh geometry={plane} material={m.flame} position={[0, h * 0.45, 0]} scale={[h * 0.55, h, 1]} />
        <mesh geometry={plane} material={m.flame} position={[0.05, h * 0.3, 0.01]} scale={[h * 0.35, h * 0.7 * (0.9 + 0.2 * Math.sin(f * 1.3 + i)), 1]} />
      </group>; })}
    {spots.flatMap((s, i) => [0, 1, 2].map((j) => { const u = ((f * 0.012 + j / 3 + hash(i) * 0.3) % 1), ry = Math.atan2(cam.x - s[0], cam.z - s[2]);
      return <mesh key={i + '_' + j} geometry={plane} material={m.smoke} position={[s[0] + Math.sin(u * 5 + i) * 0.1, s[1] + 0.4 + u * 1.8, s[2]]} rotation={[0, ry, 0]} scale={(0.25 + u * 0.7) * k} />; }))}
    <pointLight position={[spots[0][0], spots[0][1] + 0.5, spots[0][2] + 0.6]} intensity={11 * k * fl} distance={7} decay={1.5} color="#ff7a24" />
  </>);
};

// ---------- sets built for the story: two closed rooms away from the town (nothing of the street can show) ----------
/** room shell: floor, 4 walls, ceiling. Local x -hw..hw, z z0..z1, height h; walls face inward */
const Room: React.FC<{hw: number; z0: number; z1: number; h: number; wall: THREE.Material; wallS?: THREE.Material; floor: THREE.Material; ceil: THREE.Material}> = ({hw, z0, z1, h, wall, wallS, floor, ceil}) => {
  const d = z1 - z0, zc = (z0 + z1) / 2;
  return (<group>
    <M m={floor} g={plane} p={[0, 0.004, zc]} s={[hw * 2, d, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
    <M m={ceil} g={plane} p={[0, h, zc]} s={[hw * 2, d, 1]} r={[Math.PI / 2, 0, 0]} sh={false} />
    <M m={wall} g={plane} p={[0, h / 2, z0]} s={[hw * 2, h, 1]} sh={false} />
    <M m={wall} g={plane} p={[0, h / 2, z1]} s={[hw * 2, h, 1]} r={[0, Math.PI, 0]} sh={false} />
    <M m={wallS ?? wall} g={plane} p={[-hw, h / 2, zc]} s={[d, h, 1]} r={[0, Math.PI / 2, 0]} sh={false} />
    <M m={wallS ?? wall} g={plane} p={[hw, h / 2, zc]} s={[d, h, 1]} r={[0, -Math.PI / 2, 0]} sh={false} />
  </group>);
};
const Frame: React.FC<{m: SMats; p: V3; ry?: number; w: number; h: number; glass: THREE.Material}> = ({m, p, ry = 0, w, h, glass}) => (
  <group position={p} rotation={[0, ry, 0]}><mesh geometry={plane} material={glass} scale={[w, h, 1]} position={[0, 0, 0.01]} />
    {[[0, h / 2, w + 0.1, 0.06], [0, -h / 2, w + 0.1, 0.06], [-w / 2, 0, 0.06, h], [w / 2, 0, 0.06, h], [0, 0, 0.04, h], [0, 0, w, 0.04]].map(([x, y, ww, hh], i) => <M key={i} m={m.wood} p={[x, y, 0.03]} s={[ww, hh, 0.05]} sh={false} />)}
  </group>);
/** KITCHEN (1943): local origin = the table centre. Room x -3..3, z -2.5..6 (camera side), 3.6 high.
 *  back wall: window (left), door (right), plate shelf; stove back-left; hanging lamp over the table. */
export const KROOM = {hw: 3, z0: -2.5, z1: 6, h: 3.6, door: [2.1, 0, -2.45] as V3, stove: [-2.35, 0, -1.95] as V3, top: 0.66};
export const Kitchen: React.FC<{m: SMats; p: V3}> = ({m, p}) => {
  const R = KROOM;
  return (<group position={p}>
    <Room hw={R.hw} z0={R.z0} z1={R.z1} h={R.h} wall={m.kWall} wallS={m.kWallS} floor={m.kTiles} ceil={m.cream} />
    <Frame m={m} p={[-0.9, 1.85, R.z0 + 0.01]} w={1.2} h={1.0} glass={m.window} />
    <M m={m.wood} p={[-0.9, 1.3, R.z0 + 0.08]} s={[1.35, 0.05, 0.14]} />
    {/* door to the hall (right) */}
    <group position={[R.door[0], 0, R.z0 + 0.02]}><M m={m.woodL} p={[0, 1.05, 0]} s={[0.9, 2.1, 0.04]} sh={false} /><M m={m.wood} p={[0, 2.13, 0.03]} s={[1.02, 0.08, 0.06]} sh={false} />
      <M m={m.wood} p={[-0.48, 1.05, 0.03]} s={[0.06, 2.1, 0.06]} sh={false} /><M m={m.wood} p={[0.48, 1.05, 0.03]} s={[0.06, 2.1, 0.06]} sh={false} /><M m={m.brass} g={sph} p={[-0.32, 1.0, 0.06]} s={[0.06, 0.06, 0.06]} sh={false} /></group>
    {/* plate shelf */}
    <group position={[0.75, 1.75, R.z0 + 0.12]}><M m={m.wood} p={[0, 0, 0]} s={[1.1, 0.04, 0.22]} />{[-0.36, 0, 0.36].map((x, i) => <M key={i} m={m.plate} g={cyl} p={[x, 0.15, -0.03]} s={[0.24, 0.022, 0.24]} r={[Math.PI / 2 - 0.15, 0, 0]} />)}</group>
    {/* stove + pipe */}
    <group position={R.stove}><M m={m.stove} p={[0, 0.42, 0]} s={[0.7, 0.84, 0.6]} /><M m={m.iron} p={[0, 0.86, 0]} s={[0.76, 0.04, 0.64]} /><M m={m.iron} g={cyl} p={[-0.2, 2.2, -0.15]} s={[0.12, 2.8, 0.12]} />
      <M m={m.red} g={cyl} p={[0.12, 0.96, 0.1]} s={[0.24, 0.16, 0.24]} /><M m={m.iron} p={[0, 0.45, 0.305]} s={[0.4, 0.3, 0.02]} sh={false} /></group>
    {/* table + chairs */}
    <M m={m.cloth} p={[0, R.top - 0.02, 0]} s={[1.3, 0.04, 0.8]} />
    {[[-0.58, -0.33], [0.58, -0.33], [-0.58, 0.33], [0.58, 0.33]].map(([x, z], i) => <M key={i} m={m.woodL} p={[x, (R.top - 0.04) / 2, z]} s={[0.05, R.top - 0.04, 0.05]} />)}
    <group position={[1.0, 0, -0.65]}><M m={m.woodL} p={[0, 0.42, 0]} s={[0.4, 0.04, 0.4]} /><M m={m.woodL} p={[0, 0.75, -0.19]} s={[0.4, 0.62, 0.04]} />
      {[[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].map(([x, z], i) => <M key={i} m={m.wood} p={[x, 0.21, z]} s={[0.035, 0.42, 0.035]} />)}</group>
    {/* hanging lamp + warm practical light, cool window fill */}
    <M m={m.iron} g={cyl} p={[0, 3.1, 0]} s={[0.012, 1.0, 0.012]} sh={false} />
    <M m={m.shade} g={cone} p={[0, 2.52, 0]} s={[0.5, 0.2, 0.5]} sh={false} /><M m={m.bulb} g={sph} p={[0, 2.42, 0]} s={[0.1, 0.1, 0.1]} sh={false} />
    <pointLight position={[0, 2.3, 0.1]} intensity={9} distance={7} decay={1.4} color="#ffd59a" castShadow shadow-bias={-0.0004} />
    <pointLight position={[-0.9, 1.9, R.z0 + 0.7]} intensity={3} distance={5} decay={1.6} color="#a9c0f2" />
  </group>);
};
/** MUSEUM (today): local origin = the plinth centre. A closed dark gallery (x -3..3, z -1.6..7), spotlit plinth, velvet ropes, plaque. */
export const MROOM = {hw: 3, z0: -1.6, z1: 7, h: 3.8};
export const Museum: React.FC<{m: SMats; p: V3}> = ({m, p}) => {
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(p[0], p[1] + 0.7, p[2]); return o; }, [p]);
  const R = MROOM;
  return (<group>
    <primitive object={tgt} />
    <spotLight position={[p[0] + 0.7, p[1] + 3.6, p[2] + 2.0]} target={tgt} angle={0.42} penumbra={0.75} intensity={60} distance={12} decay={1.2} color="#fff0d4" castShadow shadow-bias={-0.0004} />
    <pointLight position={[p[0], p[1] + 2.4, p[2] + 4.5]} intensity={2.5} distance={9} decay={1.5} color="#8f9fd8" />
    <group position={p}>
      <Room hw={R.hw} z0={R.z0} z1={R.z1} h={R.h} wall={m.museumWall} floor={m.mFloor} ceil={m.museumWall} />
      <M m={m.iron} p={[0, 0.06, R.z0 + 0.03]} s={[R.hw * 2, 0.12, 0.04]} sh={false} />
      {[-1, 1].map((sx) => <group key={sx} position={[sx * (R.hw - 0.02), 1.7, 2.6]} rotation={[0, -sx * Math.PI / 2, 0]}>
        <M m={m.brass} p={[0, 0, 0]} s={[1.3, 0.95, 0.04]} /><mesh geometry={plane} material={m.blue} scale={[1.15, 0.82, 1]} position={[0, 0, 0.025]} /></group>)}
      <M m={m.plinth} p={[0, 0.17, 0]} s={[1.8, 0.34, 0.8]} /><M m={m.brass} p={[0, 0.345, 0]} s={[1.82, 0.012, 0.82]} sh={false} />
      {[[-1.15, 0.75], [1.15, 0.75], [-1.15, -0.55], [1.15, -0.55]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><M m={m.brass} g={cyl} p={[0, 0.4, 0]} s={[0.05, 0.8, 0.05]} /><M m={m.brass} g={sph} p={[0, 0.82, 0]} s={[0.08, 0.08, 0.08]} /><M m={m.iron} g={cyl} p={[0, 0.02, 0]} s={[0.2, 0.04, 0.2]} /></group>)}
      {[[[-1.15, 0.72, 0.75], [1.15, 0.72, 0.75]], [[-1.15, 0.72, -0.55], [-1.15, 0.72, 0.75]], [[1.15, 0.72, -0.55], [1.15, 0.72, 0.75]]].map(([a, b], i) => {
        const A = new THREE.Vector3(...(a as V3)), B = new THREE.Vector3(...(b as V3)), d = B.clone().sub(A), L = d.length();
        return <mesh key={'v' + i} geometry={cyl} material={m.velvet} position={A.clone().lerp(B, 0.5).add(new THREE.Vector3(0, -0.06, 0))} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())} scale={[0.035, L, 0.035]} castShadow />; })}
      <group position={[0.95, 0, 1.3]} rotation={[0, -0.35, 0]}><M m={m.iron} p={[0, 0.45, 0]} s={[0.05, 0.9, 0.05]} /><group position={[0, 0.95, 0]} rotation={[-0.6, 0, 0]}><M m={m.brass} p={[0, 0, -0.012]} s={[0.66, 0.34, 0.02]} /><mesh geometry={plane} material={m.plaque} scale={[0.6, 0.3, 1]} position={[0, 0, 0.002]} /></group></group>
    </group>
  </group>);
};
/** a kitchen knife; held: position = hand, chop = 0..1 phase */
export const Knife: React.FC<{m: SMats; p: V3; ry: number; chop: number}> = ({m, p, ry, chop}) => (
  <group position={p} rotation={[0, ry, -0.4 - Math.sin(chop * Math.PI * 2) * 0.35]}><M m={m.wood} p={[0, 0, 0]} s={[0.035, 0.11, 0.035]} /><M m={m.knife} p={[0, -0.13, 0]} s={[0.012, 0.18, 0.05]} /></group>);
export {pop as popK, sm as smK};
