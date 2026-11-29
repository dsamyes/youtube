// This video's own drawings: 2D cards drawn with the kit's Pen on a canvas of the stated size and placed with fx().
// No letters anywhere. The cutaway of the ground is two cards: the backdrop (sky, firm sand, the bowl of quicksand)
// behind Gus, and the veil (the wet sand itself: a pale wash, grains and water) in front of his legs.
import { Pen, INK, P2, toon, miniGus, hash } from "../../toon/kit";

const { ellPts, rrect, curve, mix } = toon;
export const RED = "#e8452f", YELLOW = "#ffd22e", WATER = "#58b6f2", WATER_D = "#2c7fd4", STEEL = "#c9d2e2", IRON = "#7d8596";
export const WET = "#c9a35f", WET_D = "#a57b3f", WET_L = "#dcbd80", PALE = "#ecd7a0", FIRM = "#b07f45", FIRM_D = "#96683a";
const GRAIN = ["#c89a52", "#b88443", "#d8b06a", "#c08e4a"];

// ---------------- the beach ----------------
/** the patch of quicksand seen from above, 900 x 600 (lies flat) */
export const fxPit = (p: Pen) => {
  p.ell(450, 300, 436, 286, WET_D, 0); p.ell(450, 300, 410, 262, WET, 0);
  for (const [x, y, rx, a0, a1] of [[450, 300, 330, 200, 250], [450, 300, 250, 20, 80], [450, 300, 170, 190, 300], [450, 300, 360, 100, 150]] as const) p.arc(x, y, rx, rx * 0.64, a0, a1, 10, WET_L);
  for (const [x, y, r] of [[250, 220, 16], [640, 380, 20], [600, 180, 12], [300, 420, 13]] as const) { p.ell(x, y, r, r * 0.7, WET_L, 5); }
};
/** the wet sand heaped around his waist, 500 x 160: only the upper half shows over the ground; k = wobble phase */
export const fxCollar = (p: Pen, k = 0) => {
  const pts: P2[] = ellPts(250, 84, 236, 62 + 8 * k);
  p.poly(pts, WET, 10); p.arc(250, 84, 170, 36, 200, 250, 9, WET_L); p.arc(250, 84, 190, 44, 290, 335, 9, WET_L);
};
/** a blob of wet sand in the air, 120 x 120 */
export const fxBlob = (p: Pen, seed = 0) => {
  const pts: P2[] = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, r = 38 + 12 * hash(i, 30 + seed); pts.push([60 + r * Math.cos(a), 60 + r * Math.sin(a)]); }
  p.poly(pts, WET, 10); p.arc(54, 52, 16, 12, 190, 280, 7, WET_L);
};
/** the warning sign, 300 x 520 (post foot at the bottom centre): a yellow diamond, a figure sinking into a wavy line */
export const fxSign = (p: Pen) => {
  p.poly(rrect(136, 220, 164, 512, 4), "#a8743c", 9);
  const d: P2[] = [[150, 12], [288, 150], [150, 288], [12, 150]];
  p.poly(d, YELLOW, 13); p.poly([[150, 40], [260, 150], [150, 260], [40, 150]], null, 6);
  p.stroke(curve([150, 118], [150, 150], [150, 182], 4), 15); p.dot(150, 98, 21);
  p.stroke([[150, 132], [110, 100]], 12); p.stroke([[150, 132], [190, 100]], 12);
  const w: P2[] = []; for (let i = 0; i <= 16; i++) w.push([78 + i * 9, 186 + 7 * Math.sin(i * 1.1)]);
  p.stroke(w, 10);
};
/** thought bubble, 480 x 440, its tail at the lower left: only a hand left above the sand */
export const fxThought = (p: Pen) => {
  const blobs: [number, number, number][] = [[150, 170, 92], [250, 130, 104], [340, 180, 88], [300, 240, 84], [190, 244, 86]];
  for (const [x, y, r] of blobs) p.ell(x, y, r + 9, (r + 9) * 0.82, INK, 0);
  for (const [x, y, r] of blobs) p.ell(x, y, r, r * 0.82, "#ffffff", 0);
  p.ell(112, 340, 30, 25, "#ffffff", 8); p.ell(62, 392, 17, 14, "#ffffff", 7);
  p.stroke([[248, 250], [252, 138]], 22); p.stroke([[248, 250], [252, 138]], 11, "#2c4f8c"); p.dot(253, 126, 17);
  for (const dx of [-16, 0, 16]) p.stroke([[253 + dx * 0.5, 120], [253 + dx, 98]], 7);
  p.ell(246, 262, 112, 30, WET, 8); p.arc(246, 262, 70, 14, 200, 330, 6, WET_L);
  for (const [x, y, r] of [[176, 214, 12], [318, 206, 15], [334, 168, 8]] as const) p.ell(x, y, r, r, "#dff1ff", 5);
};
/** strain marks, 300 x 200 */
export const fxStrain = (p: Pen) => { for (const [a, b] of [[[60, 150], [30, 70]], [[150, 130], [150, 40]], [[240, 150], [270, 70]]] as [P2, P2][]) { p.stroke([a, b], 22); p.stroke([a, b], 10, "#ffffff"); } };
/** a water drop, 80 x 120 */
export const fxDrop = (p: Pen) => p.poly([[40, 8], [66, 70], [56, 100], [40, 108], [24, 100], [14, 70]], "#8fd0f4", 8);

// ---------------- the cutaway ----------------
// backdrop: 3.0 x 4.2 m on a 2000 x 2800 canvas; the ground line is on y = 1000, the middle of the pit on x = 1000
const BPX = 2000 / 3;
const BASIN: P2[] = [[367, 1000], ...curve([367, 1000], [380, 2050], [700, 2440], 14), ...curve([700, 2440], [1000, 2600], [1300, 2440], 10), ...curve([1300, 2440], [1620, 2050], [1633, 1000], 14)];
export const fxBackdrop = (p: Pen) => {
  const g = p.g;
  const sky = g.createLinearGradient(0, 0, 0, 1000); sky.addColorStop(0, "#4f9ae6"); sky.addColorStop(1, "#bfe0f7");
  g.fillStyle = sky; g.fillRect(0, 0, 2000, 1000);
  g.fillStyle = "#2f9fd6"; g.fillRect(0, 880, 2000, 80); g.fillStyle = "#f4fbff"; g.fillRect(0, 954, 2000, 8); g.fillStyle = "#f0d58a"; g.fillRect(0, 962, 2000, 40);
  g.fillStyle = FIRM; g.fillRect(0, 1000, 2000, 1800);
  for (let k = 0; k < 7; k++) {                                     // strata of the firm sand
    const y0 = 1130 + k * 250, pts: P2[] = [];
    for (let i = 0; i <= 40; i++) pts.push([i * 50, y0 + 26 * Math.sin(i * 0.5 + k * 1.7)]);
    p.stroke(pts, 20 + 8 * (k % 2), k % 2 ? FIRM_D : "#bd8c50");
  }
  for (let i = 0; i < 90; i++) { const x = 2000 * hash(i, 61), y = 1040 + 1720 * hash(i, 62), r = 10 + 16 * hash(i, 63); p.ell(x, y, r, r * 0.7, i % 3 ? "#8a5f33" : "#cfa56c", 5); }
  p.poly(BASIN, PALE, 0);
  p.stroke(BASIN, 16);
  p.stroke([[0, 1000], [367, 1000]], 16); p.stroke([[1633, 1000], [2000, 1000]], 16);
  for (const [x, w] of [[90, 60], [230, 40], [1760, 70], [1900, 36]] as const) p.stroke([[x, 985], [x + w, 985]], 8, "#fff3c4");   // glints on the beach
};
// veil: the pit itself, 1.9 x 2.4 m on a 1064 x 1344 canvas: world x -0.95 .. 0.95, y 0.06 .. -2.34
const VPX = 560, vx = (x: number) => (x + 0.95) * VPX, vy = (y: number) => (0.06 - y) * VPX;
const VBASIN: P2[] = BASIN.map(([x, y]) => [vx((x - 1000) / BPX), vy((1000 - y) / BPX)] as P2);
export const LEG_X = 0.095;
export type Veil = { pack: number; wet: number; seep: number; squeeze: number; sway: number };
/** where grain i lies: loose, and crowded against the nearest leg when packed */
const grainAt = (i: number, pack: number, sway: number): [number, number] | null => {
  const x = (hash(i, 1) * 2 - 1) * 0.92, y = -0.07 - hash(i, 2) * 2.2, d = -y;
  if (Math.abs(x) > 0.93 * Math.sqrt(Math.max(0, 1 - (d / 2.42) ** 2.6)) - 0.04) return null;
  if (y < -1.02 || pack <= 0) return [x, y];
  const lx = (x < 0 ? -LEG_X : LEG_X) + sway, dx = x - lx, s = dx < 0 ? -1 : 1;
  const tx = lx + s * (0.05 + 0.3 * Math.abs(dx)), ty = -0.5 + (y + 0.5) * 0.92;
  return [x + (tx - x) * pack, y + (ty - y) * pack];
};
export const fxVeil = (p: Pen, o: Veil) => {
  const g = p.g;
  p.clip(VBASIN, () => {
    g.fillStyle = "rgba(236,215,160,0.3)"; g.fillRect(0, vy(0), 1064, 1344);
    // water around his legs once it has seeped back in
    if (o.wet > 0.02) for (const s of [-1, 1]) p.stroke([[vx(s * 0.078 + o.sway * 0.3), vy(-0.04)], [vx(s * 0.112 + o.sway), vy(-0.84)]], (0.07 + 0.11 * o.wet) * VPX, `rgba(88,182,242,${0.25 + 0.4 * o.wet})`);
    // water between the grains: flecks everywhere, squeezed out of the packed zone
    for (let i = 0; i < 150; i++) {
      const x = (hash(i, 11) * 2 - 1) * 0.9, y = -0.08 - hash(i, 12) * 2.15;
      if (y > -1.05 && Math.abs(x) < 0.62 && hash(i, 13) < o.pack * 1.2) continue;
      p.stroke([[vx(x) - 9, vy(y)], [vx(x) + 9, vy(y) + 3]], 9, "rgba(88,182,242,0.9)");
    }
    if (o.pack > 0.02) for (const s of [-1, 1]) p.stroke([[vx(s * 0.078), vy(-0.1)], [vx(s * 0.112 + o.sway), vy(-0.84)]], 0.5 * VPX, `rgba(150,100,44,${0.3 * o.pack})`);
    for (let i = 0; i < 520; i++) {
      const at = grainAt(i, o.pack, o.sway); if (!at) continue;
      const r = (0.016 + 0.012 * hash(i, 3)) * VPX;
      p.ell(vx(at[0]), vy(at[1]), r, r * (0.78 + 0.2 * hash(i, 4)), GRAIN[i % 4], 4.5, 0, 360, hash(i, 5) * 3);
    }
  });
  // drops running down along the legs
  if (o.seep >= 0) for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
    const u = (o.seep * 0.028 + k / 4 + (s > 0 ? 0.13 : 0)) % 1, n = Math.floor(o.seep * 0.028 + k / 4 + (s > 0 ? 0.13 : 0));
    if (n < 1 && u < k / 4) continue;
    const x = vx(s * (0.2 - 0.05 * u) + o.sway * u), y = vy(-0.02 - 0.78 * u), r = 20;
    p.poly([[x, y - 2.1 * r], [x + r, y - 0.1 * r], [x + 0.75 * r, y + 0.75 * r], [x, y + r], [x - 0.75 * r, y + 0.75 * r], [x - r, y - 0.1 * r]], WATER, 6);
  }
  // water squeezed out upward as the grains lock
  if (o.squeeze > 0.01 && o.squeeze < 0.99) for (let k = 0; k < 6; k++) {
    const s = k % 2 ? 1 : -1, x = vx(s * (0.3 + 0.09 * k)), y = vy(-0.62 + (0.5 + 0.1 * hash(k, 21)) * o.squeeze + 0.05 * k), r = 18 * (1 - 0.6 * o.squeeze);
    p.poly([[x, y - 2.1 * r], [x + r, y - 0.1 * r], [x + 0.75 * r, y + 0.75 * r], [x, y + r], [x - 0.75 * r, y + 0.75 * r], [x - r, y - 0.1 * r]], WATER, 6);
  }
  // the surface
  const top: P2[] = []; for (let i = 0; i <= 38; i++) top.push([vx(-0.95 + i * 0.05), vy(0) + 5 * Math.sin(i * 0.9)]);
  p.stroke(top, 15); p.stroke(top, 6, WET_L);
};
/** a magnifier, 520 x 600: big grains; wet 0..1 fills the gaps with water */
export const fxLens = (p: Pen, wet: number) => {
  p.stroke([[360, 390], [476, 552]], 60); p.stroke([[360, 390], [476, 552]], 36, "#8a5a2c");
  const ring = ellPts(230, 230, 205, 205);
  p.poly(ring, mix("#f7efd9", WATER, wet), 0);
  p.clip(ring, () => {
    const G: [number, number, number][] = [[120, 130, 60], [250, 100, 54], [360, 170, 58], [110, 260, 56], [232, 232, 62], [350, 300, 56], [150, 370, 58], [270, 362, 52], [40, 190, 40], [400, 60, 44], [60, 60, 40], [400, 400, 44]];
    G.forEach(([x, y, r], i) => { const pts: P2[] = []; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, rr = r * (0.86 + 0.2 * hash(k, 40 + i)); pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); } p.poly(pts, GRAIN[i % 4], 9); p.arc(x - r * 0.2, y - r * 0.2, r * 0.4, r * 0.34, 190, 270, 8, "#ecd09a"); });
    if (wet > 0.4) for (const [x, y] of [[182, 176], [300, 232], [176, 300], [300, 150], [220, 300]] as const) p.arc(x, y, 16, 8, 200, 340, 7, "#e4f5ff");
  });
  p.poly(ring, null, 24); p.arc(230, 230, 176, 176, 205, 250, 12, "#ffffff");
};
/** a glass of water with a cork floating in it, 380 x 480; bob -1..1 */
export const fxCork = (p: Pen, bob: number) => {
  const glass: P2[] = [[50, 90], [330, 90], [300, 450], [80, 450]];
  p.poly(glass, "#eaf6ff", 12);
  const y = 196 + 10 * bob, cork = rrect(146, y - 62, 234, y + 62, 14);
  p.poly(cork, "#c98f4e", 10); for (const [dx, dy] of [[-18, -30], [16, -8], [-8, 22], [20, 40]] as const) p.dot(190 + dx, y + dy, 6, "#9a6a34");
  p.clip(glass, () => { p.g.fillStyle = "rgba(60,160,236,0.72)"; p.g.fillRect(0, 200, 380, 300); p.stroke([[60, 202], [140, 202]], 8, "#e4f5ff"); p.stroke([[240, 202], [320, 202]], 8, "#e4f5ff"); });
  p.poly(glass, null, 12); p.stroke([[42, 90], [338, 90]], 14);
};

// ---------------- the scale ----------------
/** post and foot, 400 x 1000: the pivot on (200, 60), the ground on y = 990 */
export const fxScaleBase = (p: Pen) => { p.poly([[70, 990], [330, 990], [286, 926], [114, 926]], IRON, 12); p.poly(rrect(182, 60, 218, 930, 6), "#aeb6c4", 10); p.stroke([[190, 90], [190, 900]], 6, "#e7ecf5"); };
/** the beam, 900 x 90 (pivot at the centre) */
export const fxBeam = (p: Pen) => { p.poly(rrect(12, 26, 888, 64, 16), RED, 11); p.stroke([[40, 37], [860, 37]], 6, "#ff9a84"); p.dot(450, 45, 26); p.dot(450, 45, 14, STEEL); };
/** a pan on its strings, 360 x 400: hangs from (180, 8), the dish top on y = 330 */
export const fxPan = (p: Pen) => { p.stroke([[180, 8], [34, 332]], 7); p.stroke([[180, 8], [326, 332]], 7); p.poly([[12, 330], [348, 330], [300, 388], [60, 388]], STEEL, 11); p.stroke([[40, 346], [300, 346]], 6, "#f1f4fa"); };
/** a glass cup, 300 x 420, standing on y = 402. kind 0 = full of quicksand; 1, 2 = tiny Gus sitting in it (calm / lifted) */
export const fxCup = (p: Pen, kind: number) => {
  const glass: P2[] = [[38, 190], [262, 190], [238, 402], [62, 402]];
  if (kind > 0) { const g = p.g; g.save(); g.translate(150 - 0.92 * 150, -6); g.scale(0.92, 0.92); miniGus(p, kind === 2 ? 1 : 0, kind === 2 ? "o" : "smile"); g.restore(); }
  p.poly(glass, "#eaf6ff", 11);
  if (kind === 0) p.clip(glass, () => {
    p.g.fillStyle = WET; p.g.fillRect(0, 214, 300, 240);
    for (let i = 0; i < 26; i++) p.ell(60 + 180 * hash(i, 51), 234 + 150 * hash(i, 52), 9, 7, GRAIN[i % 4], 3.5);
    for (let i = 0; i < 12; i++) p.stroke([[60 + 170 * hash(i, 53), 236 + 150 * hash(i, 54)], [72 + 170 * hash(i, 53), 238 + 150 * hash(i, 54)]], 7, WATER);
    p.stroke([[40, 216], [260, 216]], 8, WET_L);
  });
  else p.clip(glass, () => p.stroke([[214, 184], [200, 390]], 16, "#ffffff"));
  p.poly(glass, null, 11); p.stroke([[30, 190], [270, 190]], 13);
};

// ---------------- the car and the slippers ----------------
/** a small blue car from the side, 720 x 400 (wheels on y = 372) */
export const fxCar = (p: Pen) => {
  const cab: P2[] = [[176, 200], [246, 84], [470, 84], [556, 200]];
  p.poly(cab, "#3f8cf0", 13);
  p.poly([[226, 190], [268, 108], [346, 108], [346, 190]], "#cfeaff", 8); p.poly([[370, 108], [454, 108], [512, 190], [370, 190]], "#cfeaff", 8);
  const body = rrect(36, 190, 684, 312, 44);
  p.poly(body, "#3f8cf0", 13); p.clip(body, () => { p.g.fillStyle = "#2c6fd0"; p.g.fillRect(0, 262, 720, 60); }); p.poly(body, null, 13);
  p.ell(664, 232, 15, 22, "#ffe98a", 7); p.poly(rrect(40, 222, 62, 256, 5), RED, 6); p.stroke([[330, 232], [366, 232]], 9);
  for (const x of [196, 524]) { p.ell(x, 310, 62, 62, "#2a2d38", 12); p.ell(x, 310, 26, 26, STEEL, 6); }
};
/** one red slipper from the side, 320 x 180 */
export const fxSlipper = (p: Pen, mirror = false) => {
  if (mirror) { p.g.translate(320, 0); p.g.scale(-1, 1); }
  p.poly(rrect(18, 118, 302, 160, 20), "#b3261f", 10);
  const up: P2[] = [[130, 124], ...curve([130, 124], [150, 40], [240, 42], 8), ...curve([240, 42], [300, 60], [300, 124], 8)];
  p.poly(up, "#e23b32", 10); p.arc(226, 92, 44, 30, 200, 300, 8, "#ff8a7c");
};
/** a bubble, 120 x 120 */
export const fxBubble = (p: Pen) => { p.ell(60, 60, 44, 44, "rgba(226,244,255,0.75)", 8); p.arc(60, 60, 28, 28, 200, 260, 7, "#ffffff"); };
