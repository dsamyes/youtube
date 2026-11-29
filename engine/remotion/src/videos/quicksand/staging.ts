// Staging of "Why Quicksand Can't Swallow You": who stands where in which pose, and every 2D card, for all 15 shots.
// stage(c) is a pure function of the shot and the frame; the timing comes from story.ts, the drawings from props.ts.
import {
  Ctx, V3, Arm, Look, put, fx, armMix, sm, lidAt, q, reach, behind, add, flail, HANG, HIP, lerp, hash, draw, toon,
  GUS, WIFE, sparkle, burst, ripples, popIn, cloud,
} from "../../toon/kit";
import {
  A, HEAVE, SUCK, LOOKDOWN, THINK, GULP, GRAB, PULL, SLIP, HIPS, LENS, WET, CUP1, CUP2, TIP, BOB, CORK, WAIST, PACK, TIGHT,
  YANK, ARROW, BACK, LIFT, HONK, STOP, WIG, SEEP, LOOSE, FREE, LEAN, FLOAT, TOY, THUMB, FEET, BLUP,
  SINK, WIFE_AT, GUS14, WIFE14, PIVOT, BEAM, PAN_H, gusY, pullK, packAt, beamAt, leanK, upK,
} from "./story";
import { fxCollar, fxBlob, fxSign, fxThought, fxStrain, fxDrop, fxBackdrop, fxVeil, Veil, fxLens, fxCork, fxScaleBase, fxBeam, fxPan, fxCup, fxCar, fxSlipper, fxBubble, RED, YELLOW } from "./props";
import { fxPalm } from "../immortal-snail/props";

/** popIn that is 0 before its frame */
const pop = (f: number, f0: number, n = 6) => (f < f0 ? 0 : popIn(f, f0, n));
/** Gus without his slippers (the last beach shot) */
const GUS_BARE: Look = { ...GUS, id: "gusbare", foot: toon.SKIN };
/** standing legs for the "air" pose (foot offsets from the hips in head heights) */
const legs = (sx = 0, liftR = 0, liftL = 0): [[number, number], [number, number]] => [[-0.23 + sx, 1.48 - liftL], [0.23 + sx, 1.48 - liftR]];
const OUT: Arm = { h: [0.8, 0.1], bend: -0.12 }, CHEST: Arm = { h: [0.46, 0.22], bend: -0.22 };

// ---------------- the beach ----------------
const scenery = (c: Ctx, _pit = true, signX = -1.0) => {
  fx(c, "qsSign", 300, 520, fxSign, [signX, 0.66, -1.7], 0.76, 1.32, { rot: 0.07 });
  fx(c, "qsPalm", 600, 920, fxPalm, [3.4, 2.3, -9], 3.0, 4.6);
  cloud(c, [-7, 9.5, -42], 10, 3); cloud(c, [9, 13, -52], 12, 5);
};
/** the wet sand heaped round his waist; x = sideways sway, k = wobble */
const collar = (c: Ctx, x = 0, k = 0) => fx(c, `qsCollar${q(k, 6)}`, 500, 160, (p) => fxCollar(p, q(k, 6)), behind(c, [x, 0.035, 0], -0.07), 0.8, 0.256);
/** blobs of wet sand thrown out from the pit at f0 */
const blobs = (c: Ctx, f0: number, n: number, seed: number, v = 1) => {
  const t = (c.f - f0) / 30; if (t < 0) return;
  for (let i = 0; i < n; i++) {
    const vx = (hash(i, seed) * 2 - 1) * 1.7 * v, vy = (2.6 + 1.8 * hash(i, seed + 1)) * v, y = 0.05 + vy * t - 4.9 * t * t;
    if (y < 0.03) continue;
    const s = 0.1 + 0.1 * hash(i, seed + 2);
    fx(c, `qsBlob${i % 3}`, 120, 120, (p) => fxBlob(p, i % 3), [vx * t + (vx > 0 ? 0.2 : -0.2), y, 0.12 + 0.2 * hash(i, seed + 3)], s, s, { rot: t * 6 * (i % 2 ? 1 : -1) });
  }
};

const beach = (c: Ctx) => {
  const { id, f } = c, y = gusY(id, f), at: V3 = [0, y, 0];
  if (id === 1) {
    scenery(c);
    put(c, GUS, { ...flail(f + 7, 1), expr: f < 30 ? "shock" : "jawdrop", blink: lidAt(f, 1, [30]), tilt: 5 * Math.sin(f * 0.45) }, at, { wide: true, noBlob: true });
    collar(c, 0, Math.sin(f * 0.5)); blobs(c, -1, 9, 3); blobs(c, 22, 4, 9, 0.7);
  } else if (id === 2) {
    scenery(c);
    const strain = sm(f, HEAVE - 2, HEAVE + 4) * (1 - sm(f, SUCK - 2, SUCK + 2));
    const press: Arm = { h: [0.52, 0.62 + 0.12 * strain], bend: -0.2 - 0.15 * strain };
    put(c, GUS, { expr: f < HEAVE - 1 ? "nervous" : f < SUCK ? "pained" : "sad", blink: lidAt(f, 1, [HEAVE - 1, SUCK]), tilt: 1.2 * strain * Math.sin(f * 1.9), L: press, R: press }, at, { wide: true, noBlob: true });
    collar(c, 0, 1 + 2 * strain); blobs(c, SUCK, 4, 14, 0.5);
  } else if (id === 3) {
    scenery(c);
    const down = sm(f, LOOKDOWN - 4, LOOKDOWN + 3) * (1 - sm(f, 112, 120)), th = sm(f, THINK - 3, THINK + 3), gp = f >= GULP - 3 && f < GULP + 11 ? Math.sin(((f - GULP + 3) / 14) * Math.PI) ** 2 : 0;
    put(c, GUS, { expr: f < THINK - 1 ? "nervous" : "wow", blink: lidAt(f, 1, [THINK - 1]), headTilt: 7 * down - 4 * th, look: 0.9 * th, L: CHEST, R: CHEST }, [0, y - 0.025 * gp, 0], { noBlob: true });
    collar(c, 0, Math.sin(f * 0.12));
    const s = pop(f, THINK);
    if (s > 0) fx(c, "qsThought", 480, 440, fxThought, [0.66, 1.0 + 0.012 * Math.sin(f * 0.15), -0.05], 0.66 * s, 0.605 * s);
  } else if (id === 4) {
    scenery(c);
    const grab = sm(f, GRAB - 8, GRAB), pk = pullK(f), slip = sm(f, SLIP - 2, SLIP + 13), rest = sm(f, SLIP - 1, HIPS + 5);
    const upR: Arm = { h: [0.74, -0.42], bend: -0.08 }, upL: Arm = { h: [-0.22, -0.5], bend: 0.3, front: true };
    const g = put(c, GUS, { expr: f < PULL - 1 ? "nervous" : f < SLIP + 1 ? "pained" : "sad", blink: lidAt(f, 1, [PULL - 1, SLIP + 1]), tilt: 7 * pk, look: 0.6,
      R: armMix(armMix(CHEST, upR, grab), HANG, slip), L: { ...armMix(armMix(CHEST, upL, grab), CHEST, slip), front: true } }, [0, y, 0], { wide: true, noBlob: true });
    collar(c, 0, 1 + 2 * pk);
    const tilt = lerp(lerp(-11, 13, pk), 0, rest), hold = grab * (1 - slip), sh = 0.47 * Math.sin((tilt * Math.PI) / 180);
    const hand = g.at(g.A.R), tgt: V3 = [hand[0] - sh, hand[1] + 0.03, hand[2]];
    const wl = reach(c, WIFE_AT, -1, tgt), wr = reach(c, WIFE_AT, 1, add(tgt, [0.02, -0.06, 0]));
    put(c, WIFE, { expr: f < PULL - 1 ? "neutral" : f < SLIP + 1 ? "stern" : "neutral", blink: lidAt(f, 2, [PULL - 1, SLIP + 1]), tilt, look: -0.7,
      L: { ...armMix(HIP, { h: wl, bend: 0.05 }, hold), front: true }, R: { ...armMix(HIP, { h: wr, bend: 0.1 }, hold), front: true } }, WIFE_AT, { wide: true });
    const sk = pop(f, PULL + 1, 5) * (1 - sm(f, SLIP - 2, SLIP + 3));
    if (sk > 0.02) fx(c, "qsStrain", 300, 200, fxStrain, [0.42, 1.42, 0.05], 0.36 * sk, 0.24 * sk);
    blobs(c, SLIP + 2, 3, 21, 0.5);
  } else if (id === 11) {
    scenery(c);
    const stop = sm(f, STOP - 6, STOP), wig = sm(f, WIG - 4, WIG + 6), ph = (f - WIG) * 0.21, sx = 0.05 * wig * Math.sin(ph);
    const palm: Arm = { h: [0.6, -0.3], bend: -0.26 };
    put(c, GUS, { expr: f < STOP + 10 ? "nervous" : "relief", blink: lidAt(f, 1, [STOP + 10]), tilt: -5 * wig * Math.sin(ph), headTilt: 3 * wig * Math.sin(ph),
      L: armMix(armMix(CHEST, palm, stop), OUT, wig), R: armMix(armMix(CHEST, palm, stop), OUT, wig) }, [sx, y, 0], { wide: true, noBlob: true });
    collar(c, sx, Math.sin(ph));
    if (wig > 0.1) ripples(c, [0, 0.012, 0.05], 1.7, 1.15, 48, 0, 0.5);
  } else if (id === 13) {
    scenery(c, true, -1.75);
    const lk = leanK(f), up = upK(f), bob = up * 0.014 * Math.sin(f * 0.22), roll = 1.22 * lk + 0.2 * up;
    const behindHead: Arm = { h: [0.3, -0.64], bend: -0.42 }, rest = sm(f, FLOAT + 12, FLOAT + 24);
    put(c, GUS, { mode: "air", legs: legs(), expr: f < FLOAT + 2 ? "nervous" : "relief", blink: lidAt(f, 1, [FLOAT + 2]), L: armMix(OUT, behindHead, rest), R: armMix(OUT, behindHead, rest) },
      [0.1 - 0.05 * lk, -SINK + 0.81 + 0.02 * lk + 0.13 * up + bob, 0], { face: true, roll, wide: true });
    if (lk < 0.6) collar(c, 0, Math.sin(f * 0.3));
    blobs(c, LEAN + 18, 5, 33, 0.6);
    ripples(c, [0, 0.012, 0.05], 1.8, 1.2, 54, 0, 0.5);
    if (f >= TOY) sparkle(c, [-0.2, 0.85, 0.1], TOY, 12, 0.34);
  } else {
    // 14: free, on the firm sand
    scenery(c, true, -2.4);
    const th = sm(f, THUMB - 6, THUMB), dn = sm(f, FEET - 3, FEET + 5);
    const g = put(c, GUS_BARE, { expr: f < FEET ? "grin" : "nervous", blink: lidAt(f, 1, [FEET]), headTilt: 6 * dn, look: 0.5 * (1 - dn),
      L: { ...armMix(HANG, { h: [0.36, 0.12], bend: -0.3 }, th), front: true, hand: th > 0.5 ? "thumb" : "dot" }, R: HANG }, GUS14);
    sparkle(c, add(g.at(g.A.L, 0.06), [-0.02, 0.16, 0]), THUMB, 14, 0.24);
    put(c, WIFE, { expr: "neutral", blink: lidAt(f, 2), look: -0.8, headTilt: -5 * dn, L: armMix(HIP, { h: [0.5, 0.62], bend: 0.05, front: true, hand: "point" }, dn), R: HIP }, WIFE14);
  }
};

// ---------------- the cutaway ----------------
const underSet = (c: Ctx, o: Veil) => {
  fx(c, "qsBackdrop", 2000, 2800, fxBackdrop, [0, -0.6, -0.25], 3.0, 4.2);
  const k: Veil = { pack: q(o.pack, 16), wet: q(o.wet, 10), seep: o.seep < 0 ? -1 : Math.round(o.seep), squeeze: q(o.squeeze, 16), sway: q(o.sway, 200) };
  fx(c, `qsVeil${k.pack}|${k.wet}|${k.seep}|${k.squeeze}|${k.sway}`, 1064, 1344, (p) => fxVeil(p, k), [0, -1.14, 0.12], 1.9, 2.4, { soft: true });
};
/** an arrow inside the sand (soft, so that it shows through the veil) */
const sandArrow = (c: Ctx, pos: V3, h: number, rot: number, col: string) => { if (h > 0.01) fx(c, `qsArrow${col}`, 300, 520, (p) => draw.fxArrow(p, col), pos, (h * 300) / 520, h, { rot, soft: true }); };

const under = (c: Ctx) => {
  const { id, f } = c, y = gusY(id, f), pack = packAt(id, f);
  if (id === 5) {
    underSet(c, { pack, wet: 0, seep: -1, squeeze: 0, sway: 0 });
    put(c, GUS, { mode: "air", legs: legs(), expr: "nervous", blink: lidAt(f, 1), look: 0.7 * sm(f, LENS - 2, LENS + 4), L: CHEST, R: CHEST }, [0, y, 0], { noBlob: true });
    const s = pop(f, LENS);
    if (s > 0) { const w = q(sm(f, WET - 2, WET + 9), 10); fx(c, `qsLens${w}`, 520, 600, (p) => fxLens(p, w), [0.52, 0.55, 0.2], 0.52 * s, 0.6 * s, { rot: 0.05 * Math.sin(f * 0.1) }); }
    if (f >= WET - 8 && f < WET + 1) fx(c, "qsDrop", 80, 120, fxDrop, [0.52, 0.66 + 0.07 * (WET - f), 0.25], 0.11, 0.165);
  } else if (id === 7) {
    underSet(c, { pack, wet: 0, seep: -1, squeeze: 0, sway: 0 });
    const calm = sm(f, BOB + 16, BOB + 24);
    put(c, GUS, { mode: "air", legs: legs(), expr: f < BOB + 18 ? "wow" : "smile", blink: lidAt(f, 1, [BOB + 18]), look: 0.7 * sm(f, CORK - 2, CORK + 4) * (1 - sm(f, WAIST - 6, WAIST)), tilt: 3 * calm * Math.sin(f * 0.16), L: CHEST, R: CHEST }, [0, y, 0], { wide: true, noBlob: true });
    const s = pop(f, CORK);
    if (s > 0) { const b = q(Math.sin(f * 0.2), 6); fx(c, `qsCork${b}`, 380, 480, (p) => fxCork(p, b), [0.56, 0.5, 0.2], 0.44 * s, 0.556 * s); }
    const a = pop(f, WAIST), nud = 0.03 * Math.sin(f * 0.4);
    if (a > 0) { sandArrow(c, [-0.4 + nud, 0.05, 0.3], 0.26 * a, Math.PI / 2, YELLOW); sandArrow(c, [0.4 - nud, 0.05, 0.3], 0.26 * a, -Math.PI / 2, YELLOW); }
  } else if (id === 8) {
    const sh = f >= TIGHT && f < TIGHT + 10 ? 0.02 * Math.sin((f - TIGHT) * 2.4) * (1 - (f - TIGHT) / 10) : 0;
    underSet(c, { pack, wet: 0, seep: -1, squeeze: sm(f, PACK - 2, PACK + 22), sway: 0 });
    put(c, GUS, { mode: "air", legs: legs(sh), expr: f < PACK ? "smile" : "nervous", blink: lidAt(f, 1, [PACK]), L: OUT, R: OUT }, [0, y, 0], { wide: true, noBlob: true });
    const a = pop(f, PACK), nud = 0.025 * Math.sin(f * 0.5);
    if (a > 0) for (const s of [-1, 1]) for (const yy of [-0.3, -0.62]) sandArrow(c, [s * (0.34 - nud), yy, 0.3], 0.2 * a, -s * (Math.PI / 2), RED);
  } else if (id === 9) {
    const up = sm(f, YANK, YANK + 7) * (1 - sm(f, BACK - 1, BACK + 3)), jit = up * 0.012 * Math.sin(f * 2.6);
    underSet(c, { pack, wet: 0, seep: -1, squeeze: 0, sway: 0 });
    put(c, GUS, { mode: "air", legs: legs(0, 0.13 * up + jit), L: OUT, R: OUT }, [0, y, 0], { wide: true, noBlob: true });
    const a = pop(f, ARROW), fall = sm(f, BACK - 1, BACK + 6);
    sandArrow(c, [0.3, -0.74 + 0.03 * up * Math.sin(f * 1.3) - 0.14 * fall, 0.3], 0.36 * a, Math.PI * (1 - fall), RED);
    if (up > 0.5) fx(c, "qsStrainS", 300, 200, fxStrain, [0.12, -0.5, 0.32], 0.26, 0.17, { soft: true });
    if (f >= BACK && f < BACK + 6) burst(c, [0.13, -0.84, 0.35], BACK, 6, 0.4);
  } else if (id === 12) {
    const loose = 1 - pack, amp = 0.035 + 0.11 * loose, sx = amp * Math.sin((f - A(12)) * 0.21), free = sm(f, FREE - 2, FREE + 8);
    underSet(c, { pack, wet: sm(f, SEEP - 3, SEEP + 26), seep: f < LOOSE + 10 ? f - (SEEP - 5) : -1, squeeze: 0, sway: sx * 0.479 * 0.5 });
    put(c, GUS, { mode: "air", legs: legs(sx, 0.1 * free, 0.14 * free), L: OUT, R: OUT }, [0, y + 0.04 * free, 0], { wide: true, noBlob: true });
    if (f >= FREE && f < FREE + 6) burst(c, [0, -0.78, 0.35], FREE, 6, 0.7);
  } else {
    // 15: the slippers stay
    underSet(c, { pack: 1, wet: 0, seep: -1, squeeze: 0, sway: 0 });
    for (const s of [-1, 1]) fx(c, `qsSlipper${s}`, 320, 180, (p) => fxSlipper(p, s < 0), [s * 0.2, -0.84 + (s > 0 ? 0.03 : 0), 0.3], 0.34, 0.19, { soft: true, rot: s * 0.14 });
    const t = f - (BLUP - 12);
    if (t >= 0 && f < BLUP) { const r = 0.07 + 0.004 * t; fx(c, "qsBubble", 120, 120, fxBubble, [0.2 + 0.02 * Math.sin(t * 0.8), -0.72 + 0.03 * t, 0.32], r, r, { soft: true }); }
    if (f >= BLUP && f < BLUP + 6) burst(c, [0.2, -0.36, 0.34], BLUP, 6, 0.3, "#e4f5ff");
    const t2 = f - (BLUP + 8);
    if (t2 >= 0) { const r = 0.05; fx(c, "qsBubble", 120, 120, fxBubble, [-0.15 + 0.02 * Math.sin(t2 * 0.8), -0.74 + 0.022 * t2, 0.32], r, r, { soft: true }); }
  }
};

// ---------------- the open sand: the scale, the car ----------------
const board = (c: Ctx) => {
  const { id, f } = c;
  fx(c, "qsPalm", 600, 920, fxPalm, [-4.2, 2.3, -11], 3.0, 4.6); cloud(c, [6, 10, -42], 10, 3);
  if (id === 6) {
    const th = beamAt(f), P = PIVOT;
    fx(c, "qsScaleBase", 400, 1000, fxScaleBase, [P[0], P[1] + (60 - 500) / 442.9, P[2] - 0.03], 0.903, 2.258);
    fx(c, "qsBeam", 900, 90, fxBeam, [P[0], P[1], P[2] + 0.02], 2 * BEAM + 0.1, 0.13, { rot: th });
    [-1, 1].forEach((s, i) => {
      const end: V3 = [P[0] + s * BEAM * Math.cos(th), P[1] + s * BEAM * Math.sin(th), P[2] + 0.04];
      fx(c, "qsPan", 360, 400, fxPan, [end[0], end[1] - PAN_H / 2, end[2]], 0.56, PAN_H);
      const f0 = i ? CUP2 : CUP1, k = pop(f, f0), kind = i ? (f >= TIP - 4 ? 2 : 1) : 0;
      if (k > 0) fx(c, `qsCup${kind}`, 300, 420, (p) => fxCup(p, kind), [end[0], end[1] - PAN_H * (330 / 400) + 0.602 * k * (402 / 420 - 0.5), end[2] + 0.03], 0.43 * k, 0.602 * k);
    });
    blobs(c, TIP, 3, 41, 0.35);
  } else {
    const drop = (1 - sm(f, A(10), LIFT)) ** 2 * 1.5, land = sm(f, LIFT - 3, LIFT + 1) * Math.exp(-Math.max(0, f - LIFT) / 6), held = sm(f, LIFT - 1, LIFT + 2);
    const upArm: Arm = { h: [0.5, -0.74 + 0.1 * land], bend: -0.12 };
    const g = put(c, WIFE, { expr: f < LIFT - 1 ? "wow" : "stern", blink: lidAt(f, 2, [LIFT - 1]), squash: 0.34 * land + 0.1 * held + 0.03 * held * Math.sin(f * 0.9), L: upArm, R: upArm }, [0, 0, 0], { tall: true });
    const hl = g.at(g.A.L), hr = g.at(g.A.R), cy = (hl[1] + hr[1]) / 2;
    fx(c, "qsCar", 720, 400, fxCar, [0, cy + 0.345 * (372 / 400) + drop - 0.0 + 0.0, 0.06], 1.25, 0.69, { rot: 0.03 * held * Math.sin(f * 0.6) });
    if (f >= HONK && f < HONK + 10) fx(c, "qsStrain", 300, 200, fxStrain, [0.72, cy + 0.75, 0.08], 0.3, 0.2, { rot: -0.7 });
    const t = (f - (LIFT + 3)) / 30;
    if (t >= 0 && t < 0.5) fx(c, "qsDrop", 80, 120, fxDrop, [-0.34 - 0.7 * t, 1.55 + 0.8 * t - 4.9 * t * t, 0.08], 0.09, 0.135, { rot: 0.6 });
  }
};

/** called once per frame and canvas; c.shot is the current shot */
export const stage = (c: Ctx) => {
  const pl = c.shot.place;
  if (pl === "under") under(c); else if (pl === "board") board(c); else beach(c);
};
