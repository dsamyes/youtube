// Staging of "Why You Can't Open a Car Door Underwater": who sits where in which pose, and every 2D card, for all 14
// shots. stage(c) is a pure function of the shot and the frame; timing comes from story.ts, drawings from props.ts.
import {
  Ctx, V3, Arm, put, fx, armMix, sm, lidAt, q, reach, add, HANG, lerp, hash, draw, easeOut,
  GUS, WIFE, sparkle, burst, splash, ripples, popIn, cloud, arrow, sleepBubble,
} from "../../toon/kit";
import {
  A, ROCK1, ROCK2, PUSH, FLIP, WAKE, SHOVE1, SHOVE2, KICK1, KICK2, SLIDE, BLUB, SCALE, HEAVY, LEVEL, ARROWS, PRESS, GAUGE, NEEDLE, MAX,
  SINK, PIANO, PUSHBACK, HARDER, GULP, EQUAL, NO, AGAIN, WIN, WATCH, WORKS, MAG, BUTTON, GLASS, CLIMB, STILL, PAGE,
  WL, BED, ROOF, SEAT_Y, GX, WX, GUS_SIDE, imp, seaAt, floodAt, tideOff, openK,
} from "./story";
import { fxSea, fxVeil, fxBed, fxBubble, fxStrain, fxFish, fxCarSide, fxPiano, fxScale, fxGauge, fxLevel, fxCross, fxWatch, fxUmbrella, fxGull, fxCabin, fxDoor, fxGlass, fxDash, fxFlood, YELLOW } from "./props";

/** popIn that is 0 before its frame */
const pop = (f: number, f0: number, n = 6) => (f < f0 ? 0 : popIn(f, f0, n));
const GLASS_L: Arm = { h: [0.56, -0.22], bend: -0.2 }, GLASS_R: Arm = { h: [0.56, -0.22], bend: -0.2 }, CHEST: Arm = { h: [0.4, 0.3], bend: -0.2 };
/** the wife reading: the magazine in the hand on screen left, the other hand on its edge */
const READ_L: Arm = { h: [0.02, 0.5], bend: 0.22, front: true, prop: "mag" }, READ_R: Arm = { h: [0.3, 0.42], bend: 0.2 };

// ---------------- the sea, shared by both card views ----------------
const sky = (c: Ctx) => { cloud(c, [-5, 6.5, -30], 9, 3); cloud(c, [7, 9, -40], 11, 5); };
const sea = (c: Ctx, level: number) => {
  const dx = 0.1 * Math.sin(c.f * 0.05), dy = 0.012 * Math.sin(c.f * 0.13);
  fx(c, "cdSea", 1800, 1296, fxSea, [dx, level + 0.083 - 1.8 + dy, -0.45], 5, 3.6);
  fx(c, "cdBed", 1500, 480, fxBed, [0, BED + 0.12 - 0.8, -0.3], 5, 1.6);
  return [dx, dy];
};
const veil = (c: Ctx, level: number, d: number[]) => fx(c, "cdVeil", 1800, 900, fxVeil, [d[0], level + 0.083 - 1.25 + d[1], 0.3], 5, 2.5, { soft: true });
/** drops thrown up from the surface at frame f0 */
const spray = (c: Ctx, x: number, f0: number, n: number, seed: number, v = 1) => {
  const t = (c.f - f0) / 30; if (t < 0 || t > 0.8) return;
  for (let i = 0; i < n; i++) {
    const vx = (hash(i, seed) * 2 - 1) * 0.7 * v, vy = (1.6 + 2.2 * hash(i, seed + 1)) * v, y = WL + vy * t - 4.9 * t * t;
    if (y < WL - 0.02) continue;
    const r = 0.06 + 0.07 * hash(i, seed + 2);
    fx(c, "cdBubble", 120, 120, fxBubble, [x + vx * t, y, 0.36], r, r);
  }
};
const bubble = (c: Ctx, pos: V3, r: number) => fx(c, "cdBubble", 120, 120, fxBubble, pos, r, r);
/** bubbles rising in a column from `from` up to the level `top` */
const bubbles = (c: Ctx, from: V3, top: number, n: number, seed: number, f0 = -1e9) => {
  for (let i = 0; i < n; i++) {
    const u = (c.f * 0.022 + i / n + hash(i, seed)) % 1, y = from[1] + u * (top - from[1]);
    if (c.f - f0 < u * 45) continue;
    bubble(c, [from[0] + 0.05 * Math.sin(c.f * 0.2 + i * 2) + 0.1 * (hash(i, seed + 1) - 0.5), y, from[2]], 0.05 + 0.04 * hash(i, seed + 2));
  }
};
/** yellow arrows in the sea pressing on the driver's door from outside (inside view): longer with the depth */
const lenAt = (level: number, y: number) => Math.max(0, Math.min(0.72, 0.12 + 0.55 * (level - y)));
const arrowAt = (c: Ctx, tip: number, y: number, h: number, dir: number) => { if (h > 0.03) fx(c, "cdArrow", 300, 520, (p) => draw.fxArrow(p, YELLOW), [tip - dir * h * 0.5, y, 0.2], (h * 300) / 520 + 0.04, h, { rot: (dir * Math.PI) / 2 }); };

// ---------------- side view: the driver's door from outside ----------------
type SideOpt = { rock?: number; dip?: number };
const sideSet = (c: Ctx, o: SideOpt = {}) => {
  sky(c);
  const d = sea(c, WL);
  fx(c, "cdCarSideW", 2000, 1300, (p) => fxCarSide(p, true), [0, 0.17 - (o.dip ?? 0), 0], 3.6, 2.34, { rot: o.rock ?? 0 });
  return d;
};
const side = (c: Ctx) => {
  const { id, f } = c;
  if (id === 1 || id === 12 || id === 14) {
    // he shoves the door: three shoves in shot 1, one in 12 and 14
    const s = id === 1 ? imp(f, 3, 5, 13) + imp(f, ROCK1, 5, 12) + imp(f, ROCK2, 5, 12) : id === 12 ? imp(f, AGAIN, 5, 12) + 0.6 * imp(f, AGAIN + 40, 6, 12) : imp(f, STILL, 5, 12) + 0.5 * imp(f, A(14) + 3, 3, 10);
    const rock = -0.03 * s + 0.006 * Math.sin(f * 0.21), d = sideSet(c, { rock });
    put(c, GUS, { expr: s > 0.3 ? "pained" : "stern", blink: lidAt(f, 1), tilt: -3 * s + 1.5 * Math.sin(f * 0.9) * s, headTilt: 4 * s, L: { ...GLASS_L, h: [0.56 + 0.05 * s, -0.22 - 0.08 * s] }, R: { ...GLASS_R, h: [0.56 + 0.05 * s, -0.22 - 0.08 * s] } },
      add(GUS_SIDE, [0.02 * s, 0.03 * s, 0]), { wide: true, noBlob: true });
    bubbles(c, [-0.75, -0.85, 0.2], WL - 0.05, 3, 5); bubbles(c, [0.7, -0.85, 0.2], WL - 0.05, 3, 9);
    if (id === 1) { spray(c, -0.58, -3, 10, 3, 1.1); spray(c, 0.6, -5, 9, 6); spray(c, -0.75, ROCK1 - 1, 8, 13); spray(c, 0.75, ROCK2 - 1, 8, 17); }
    if (id === 12) {
      spray(c, 0.78, AGAIN - 1, 8, 23);
      arrow(c, [0, 1.74 + 0.03 * Math.sin(f * 0.35), 0.1], 0.62, 0, WIN, YELLOW);
      const k = pop(f, WATCH);
      if (k > 0) fx(c, `cdWatch${q(((f - WATCH) / 28) % 1, 28)}`, 420, 480, (p) => fxWatch(p, q(((f - WATCH) / 28) % 1, 28)), [0.52, 1.82, 0.1], 0.46 * k, 0.526 * k, { rot: 0.1 });
      sparkle(c, [0.36, 1.02, 0.25], WORKS, 14, 0.36);
    }
    if (id === 14) {
      spray(c, -0.8, STILL - 1, 8, 29); spray(c, 0.2, A(14) + 1, 6, 31, 0.6);
      const flip = imp(f, PAGE, 4, 8);
      put(c, WIFE, { mode: "sit", expr: "neutral", blink: lidAt(f, 2), look: -0.3, L: READ_L, R: { ...READ_R, h: [0.3 - 0.2 * flip, 0.42 - 0.12 * flip] } }, [0.6, ROOF - 0.03 + 0.9 * rock, 0.06], { wide: true, noBlob: true });
    }
    veil(c, WL, d);
  } else if (id === 5) {
    const d = sideSet(c), dn = sm(f, SLIDE - 2, SLIDE + 30);
    put(c, GUS, { expr: f < SLIDE ? "pained" : "sad", blink: lidAt(f, 1, [SLIDE]), headTilt: 9 * dn, tilt: 3 * dn, L: armMix(GLASS_L, { h: [0.5, 0.1], bend: -0.2 }, dn), R: armMix(GLASS_R, { h: [0.46, 0.2], bend: -0.2 }, dn) },
      add(GUS_SIDE, [0, -0.2 * dn, 0]), { wide: true, noBlob: true });
    const fxx = lerp(-1.5, -0.08, easeOut((f - A(5)) / 26)) + 1.8 * sm(f, BLUB + 8, BLUB + 26) ** 2, t = q(Math.sin(f * (f < A(5) + 26 || f > BLUB + 8 ? 0.9 : 0.25)), 6);
    fx(c, `cdFish${t}`, 260, 160, (p) => fxFish(p, t), [fxx, 0.1 + 0.015 * Math.sin(f * 0.2), 0.15], 0.4, 0.246);
    const b = f - BLUB;
    if (b >= 0 && b < 14) bubble(c, [fxx + 0.24 + 0.02 * Math.sin(b), 0.14 + 0.014 * b, 0.2], 0.07 + 0.004 * b);
    if (b >= 14 && b < 20) burst(c, [fxx + 0.24, 0.34, 0.35], BLUB + 14, 6, 0.25, "#e4f5ff");
    bubbles(c, [-0.8, -0.85, 0.2], WL - 0.05, 3, 5);
    veil(c, WL, d);
  } else if (id === 6) {
    const k = sm(f, HEAVY - 8, HEAVY), dip = 0.045 * imp(f, HEAVY + 2, 5, 14), d = sideSet(c, { dip }), s = pop(f, SCALE);
    put(c, GUS, { expr: f < HEAVY - 1 ? "wow" : "shock", blink: lidAt(f, 1, [HEAVY - 1]), headTilt: -5 * sm(f, SCALE - 2, SCALE + 5), L: GLASS_L, R: GLASS_R }, add(GUS_SIDE, [0, -dip, 0]), { wide: true, noBlob: true });
    if (s > 0) fx(c, `cdScale${q(k, 10)}`, 500, 640, (p) => fxScale(p, q(k, 10)), [0.05, ROOF - 0.02 - dip + 0.384 * s, 0.05], 0.6 * s, 0.768 * s);
    
    veil(c, WL, d);
  } else {
    // 8: the piano
    const land = sm(f, SINK, PIANO) ** 2, lean = sm(f, PIANO - 6, PIANO + 4), pb = imp(f, PUSHBACK, 6, 14), bounce = f >= PIANO ? 0.03 * Math.exp(-(f - PIANO) / 5) * Math.abs(Math.cos((f - PIANO) * 0.5)) : 0;
    const rock = 0.02 * imp(f, PIANO + 2, 3, 12) + 0.02 * pb, d = sideSet(c, { rock });
    put(c, GUS, { expr: f < PIANO - 1 ? "wow" : "jawdrop", blink: lidAt(f, 1, [PIANO - 1]), look: 0.7 * (1 - lean), headTilt: 7 * lean, L: GLASS_L, R: GLASS_R }, add(GUS_SIDE, [-0.02 * pb, 0, 0]), { wide: true, noBlob: true });
    fx(c, "cdPiano", 900, 760, fxPiano, [lerp(0.98, 0.12, lean) - 0.05 * pb, BED + 0.67 + 1.75 * (1 - land) + bounce, 0.14], 1.5, 1.27, { rot: 0.3 * (1 - land) - 0.07 * lean - 0.05 * pb });
    spray(c, 0.8, SINK + 4, 12, 41, 1.1);
    bubbles(c, [0.5, -0.7, 0.2], WL - 0.05, 5, 12, PIANO);
    veil(c, WL, d);
  }
};

// ---------------- inside view: the car cut open ----------------
type InOpt = { level: number; open?: number; glass?: number; flood?: number };
const insideSet = (c: Ctx, o: InOpt) => {
  sky(c); sea(c, o.level);
  const deep = q(sm(o.level, 0.6, 1.3), 8), k = o.open ?? 0;
  fx(c, `cdCabin${deep}`, 1500, 1500, (p) => fxCabin(p, deep), [0, 0.15, -0.2], 2.4, 2.4);
  fx(c, "cdDoor", 200, 1150, fxDoor, [-0.81 - 0.3 * k, 0.3 + 0.03 * k, 0.02], 0.32, 1.84, { rot: 0.12 * k });
  fx(c, "cdGlass", 60, 500, fxGlass, [0.81, 0.71 - 0.7 * (o.glass ?? 0), -0.15], 0.096, 0.8);
  fx(c, "cdDash", 1500, 1000, fxDash, [0, -0.35, 0.05], 2.4, 1.6);
};
const flood = (c: Ctx, lv: number) => { if (lv > -0.04) { const v = q(lv, 50); fx(c, `cdFlood${v}`, 900, 780, (p) => fxFlood(p, v), [0, 0.6, 0.12], 1.5, 1.3, { soft: true }); } };
const WIFE_IN: V3 = [WX, SEAT_Y, -0.1];
/** his wife in her seat, reading */
const wifeReads = (c: Ctx, flip = 0, lift = 0) =>
  put(c, WIFE, { expr: "neutral", blink: lidAt(c.f, 2), L: { ...READ_L, h: [0.02, 0.5 - 0.5 * lift] }, R: { ...READ_R, h: [0.3 - 0.2 * flip, 0.42 - 0.12 * flip - 0.4 * lift] } }, WIFE_IN, { wide: true, noBlob: true });
/** both hands on the door at screen left: k = 0 at the chest .. 1 pressed on it */
const onDoor = (c: Ctx, at: V3, k: number): { L: Arm; R: Arm } => ({
  L: armMix(CHEST, { h: reach(c, at, -1, [-0.76, 0.52, -0.1]), bend: -0.1 }, k),
  R: { ...armMix(CHEST, { h: reach(c, at, 1, [-0.74, 0.3, -0.1]), bend: 0.25 }, k), front: true },
});

const inside = (c: Ctx) => {
  const { id, f } = c, level = seaAt(id, f);
  if (id === 2) {
    insideSet(c, { level });
    const k = sm(f, PUSH - 7, PUSH), s = k * (0.75 + 0.25 * Math.sin((f - PUSH) * 0.9)), at: V3 = [GX - 0.07 * k, SEAT_Y, -0.1];
    put(c, GUS, { expr: f < PUSH - 1 ? "nervous" : "pained", blink: lidAt(f, 1, [PUSH - 1]), tilt: -9 * s, ...onDoor(c, at, k) }, at, { wide: true, noBlob: true });
    const sk = pop(f, PUSH + 1, 5);
    if (sk > 0) fx(c, "cdStrain", 300, 200, fxStrain, [-0.5, 1.08, 0.1], 0.3 * sk, 0.2 * sk, { rot: -0.5 });
    wifeReads(c, imp(f, FLIP, 4, 8));
  } else if (id === 4) {
    insideSet(c, { level });
    const sh = imp(f, SHOVE1, 4, 10) + imp(f, SHOVE2, 4, 10), kk = sm(f, KICK1 - 12, KICK1 - 3), ext = 0.75 + 0.25 * (imp(f, KICK1, 3, 7) + imp(f, KICK2, 3, 7));
    const at: V3 = [GX - 0.15 * sh + 0.1 * kk, SEAT_Y + 0.2 * kk, -0.1];
    const lg: [[number, number], [number, number]] = [[lerp(-0.23, -1.12 * ext, kk), lerp(1.48, 0.5, kk)], [lerp(0.23, -1.06 * ext, kk), lerp(1.48, 0.12, kk)]];
    put(c, GUS, { mode: "air", legs: lg, expr: sh > 0.2 || (kk > 0.5 && ext > 0.8) ? "pained" : "stern", blink: lidAt(f, 1), tilt: -16 * sh + 16 * kk, L: armMix(CHEST, { h: [0.7, 0.5], bend: -0.1 }, kk), R: armMix(CHEST, { h: [0.6, 0.6], bend: -0.1 }, kk) }, at, { wide: true, noBlob: true });
    for (const f0 of [SHOVE1, SHOVE2]) if (f >= f0 && f < f0 + 6) burst(c, [-0.84, 0.3, 0.12], f0, 6, 0.5);
    for (const f0 of [KICK1, KICK2]) if (f >= f0 && f < f0 + 6) burst(c, [-0.8, 0.3, 0.12], f0, 6, 0.55);
    wifeReads(c, 0, 0.5 * sm(f, KICK1 - 10, KICK1 - 2));
  } else if (id === 7) {
    insideSet(c, { level });
    const away = sm(f, PRESS - 5, PRESS + 9);
    put(c, GUS, { expr: f < PRESS - 1 ? "nervous" : "shock", blink: lidAt(f, 1, [PRESS - 1]), tilt: 7 * away, look: -0.8, L: CHEST, R: CHEST }, [GX + 0.05 * away, SEAT_Y, -0.1], { noBlob: true });
    wifeReads(c);
    const lk = pop(f, LEVEL);
    if (lk > 0) fx(c, "cdLevel", 700, 110, fxLevel, [-1.17, WL + 0.03, 0.2], 0.56 * lk, 0.088 * lk);
    const nud = 0.02 * Math.sin(f * 0.45) + 0.03 * imp(f, PRESS, 6, 12);
    [0.2, -0.05, -0.3].forEach((y, i) => arrowAt(c, -0.89 + nud, y, lenAt(level, y) * pop(f, ARROWS + i * 5), 1));
    const gk = pop(f, GAUGE), a = q(0.02 + 0.98 * sm(f, NEEDLE, MAX) + (f >= MAX ? 0.03 * Math.exp(-(f - MAX) / 5) * Math.sin((f - MAX) * 1.2) : 0), 60);
    if (gk > 0) fx(c, `cdGauge${a}`, 520, 520, (p) => fxGauge(p, a), [-1.1, 0.98, 0.2], 0.58 * gk, 0.58 * gk);
    if (f >= MAX && f < MAX + 12) sparkle(c, [-0.86, 1.2, 0.25], MAX, 12, 0.3);
  } else if (id === 9) {
    insideSet(c, { level });
    const g = sm(f, GULP - 3, GULP + 4), hard = 1 + 0.22 * sm(f, HARDER - 2, HARDER + 5);
    put(c, GUS, { expr: f < HARDER - 1 ? "nervous" : "shock", blink: lidAt(f, 1, [HARDER - 1]), tilt: 6, look: -0.8, L: CHEST, R: CHEST }, [GX + 0.05, SEAT_Y - 0.03 * imp(f, GULP, 3, 8) * g, -0.1], { noBlob: true });
    wifeReads(c);
    const nud = 0.02 * Math.sin(f * 0.45) + 0.05 * imp(f, HARDER, 3, 8);
    [1.0, 0.68, 0.35, 0.02, -0.3].forEach((y) => arrowAt(c, -0.89 + nud, y, Math.min(0.68, lenAt(level, y) * sm(level, y + 0.05, y + 0.25) * hard), 1));
  } else if (id === 10 || id === 11) {
    const lv = floodAt(id, f), k = openK(id, f);
    insideSet(c, { level, open: k });
    const under = sm(lv, 0.35, 0.6), shake = id === 11 ? 8 * Math.sin((f - NO) * 0.55) * sm(f, NO, NO + 6) : 0;
    put(c, GUS, { expr: lv < 0.1 ? "nervous" : lv < 0.5 ? "shock" : "chew", chew: 0.3, blink: lidAt(f, 1, [A(10) + 21, A(10) + 33]), headTilt: shake, look: id === 11 ? 0 : -0.6 * (1 - under), L: armMix(CHEST, { h: [0.6, -0.3], bend: -0.2 }, under), R: armMix(CHEST, { h: [0.6, -0.3], bend: -0.2 }, under) },
      [GX + 0.08, SEAT_Y + 0.05 * under + 0.012 * under * Math.sin(f * 0.2), -0.1], { wide: true, noBlob: true });
    wifeReads(c, imp(f, A(10) + 62, 4, 8));
    if (lv > 0.8) { bubbles(c, [GX + 0.1, 0.62, 0.1], 1.16, 3, 21, A(10) + 40); bubbles(c, [WX, 0.62, 0.1], 1.16, 2, 27, A(10) + 46); }
    [0.3, 0.08].forEach((y) => { arrowAt(c, -0.89, y, 0.34 * (1 - k), 1); arrowAt(c, -0.73, y, 0.34 * (id === 11 ? 1 : pop(f, EQUAL)) * (1 - k), -1); });
    [1.0, 0.66].forEach((y) => arrowAt(c, -0.89, y, 0.34 * (1 - k), 1));
    flood(c, lv);
    if (id === 11) { const s = pop(f, NO, 7); if (s > 0) fx(c, "cdCross", 600, 600, fxCross, [-0.02, 0.12, 0.5], 0.8 * s, 0.8 * s); }
  } else {
    // 13: his wife presses one button
    const gd = sm(f, GLASS, GLASS + 16), down = sm(f, MAG - 5, MAG + 3), press = sm(f, BUTTON - 8, BUTTON) * (1 - sm(f, GLASS + 12, CLIMB)), cl = sm(f, CLIMB, CLIMB + 7), out = sm(f, CLIMB + 5, CLIMB + 22);
    insideSet(c, { level, glass: gd });
    const s = 0.5 + 0.5 * Math.sin(f * 0.35), at: V3 = [GX - 0.07, SEAT_Y, -0.1];
    put(c, GUS, { expr: s > 0.6 ? "pained" : "stern", blink: lidAt(f, 1), tilt: -6 - 4 * s, ...onDoor(c, at, 1) }, at, { wide: true, noBlob: true });
    const wp: V3 = [lerp(WX, 2.3, out), SEAT_Y + 0.81 + 0.52 * cl, -0.08];
    put(c, WIFE, { mode: "air", legs: [[-0.23 - 0.2 * cl, 1.48], [0.23, 1.48 - 0.3 * cl]], expr: "neutral", blink: lidAt(f, 2), look: 0.8 * sm(f, BUTTON - 12, BUTTON - 4),
      L: { ...READ_L, h: [0.02 + 0.1 * down, 0.5 + 0.3 * down - 0.5 * cl] }, R: { ...armMix(READ_R, { h: reach(c, [WX, SEAT_Y, -0.08], 1, [0.74, 0.17, -0.08]), bend: 0.1, hand: "point" }, press), front: true } },
      wp, { face: true, roll: -1.35 * cl, wide: true });
    if (f >= BUTTON && f < BUTTON + 10) sparkle(c, [0.7, 0.2, 0.2], BUTTON, 10, 0.2);
  }
};

// ---------------- the wide shot on the kit's sea (water at y 0) ----------------
const ocean = (c: Ctx) => {
  const { f } = c, off = tideOff(f) - WL, awake = f >= WAKE - 2;
  fx(c, "cdUmbrella", 600, 820, fxUmbrella, [-1.5, BED + off + 1.02, -0.9], 1.5, 2.05, { rot: 0.06 });
  fx(c, "cdCarSideD", 2000, 1300, (p) => fxCarSide(p, false), [0, 0.17 + off, 0], 3.6, 2.34);
  const up = sm(f, WAKE - 3, WAKE + 3);
  const g = put(c, GUS, { expr: awake ? "shock" : "asleep", blink: awake ? lidAt(f, 1) : 0, headTilt: 13 * (1 - up), tilt: 4 * (1 - up), L: armMix(HANG, GLASS_L, up), R: armMix(HANG, GLASS_R, up) }, add(GUS_SIDE, [0, off, 0]), { wide: true, noBlob: true });
  if (!awake) sleepBubble(c, add(g.at(g.A.mouth, 0.2), [0.12, 0.05, 0]), 0.3);
  const fly = Math.max(0, f - (WAKE - 2));
  fx(c, "cdGull", 240, 220, fxGull, [0.4 + 0.05 * fly, ROOF + off + 0.1 + 0.012 * fly * fly, 0.02], 0.3, 0.275, { rot: -0.03 * fly });
  ripples(c, [0, 0.012, 0.5], 4.4, 1.6, 60, 0, 0.5);
  if (awake) splash(c, [0.1, 0.02, 0.4], WAKE - 2, 14, 1.6);
};

/** called once per frame and canvas; c.shot is the current shot */
export const stage = (c: Ctx) => {
  const pl = c.shot.place;
  if (pl === "side") side(c); else if (pl === "inside") inside(c); else ocean(c);
};
