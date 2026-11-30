// Staging of "Why You Can't Fall Out of a Roller Coaster Loop": who sits where in which pose, and every 2D card, for
// all 15 shots. stage(c) is a pure function of the shot and the frame; timing comes from story.ts, drawings from props.ts.
import {
  Ctx, V3, Arm, Pose, P2, Pen, put, fx, armMix, sm, lidAt, q, reach, add, HANG, HIP, lerp, hash, draw,
  GUS, WIFE, NEIGHBOR, sparkle, splash, popIn, cloud,
} from "../../toon/kit";
import {
  YELP, SCREAM, MARK, SIP, NODROP, PEEK, PAT, GUSF, FLY, BEND, SEAT, SHOVE, TOP, GAUGE, BELL, SEAT2, PUSH, SOFA, BAR, LATCH,
  SW1, SW4, DRY, TRY, SOAK, TOO, imp, loc, GX, WX, phiAt, loopPts, loopAt, LOOP_LEN, U_FLY, trainAt, needleAt, Y0,
  SLOPE, hillAt, bikeX, WIFE_AT, GUS_AT, WIFE_15, RB, swingAt, heaveAt,
} from "./story";
import {
  fxTrack, fxCar, fxSeat, fxHarness, fxCup, fxFar, fxFair, fxLoopTrack, fxMiniCar, fxDash, fxGauge, fxHill, fxBike, fxWheel, fxSpeed,
  fxRoom, fxCouch, fxBucket, fxLump, fxDrips, fxShout, YELLOW,
} from "./props";

/** popIn that is 0 before its frame */
const pop = (f: number, f0: number, n = 6) => (f < f0 ? 0 : popIn(f, f0, n));
/** a card that keeps its angle `th` in the world whatever the camera's roll (cards face the lens and roll with it) */
const card = (c: Ctx, key: string, cw: number, ch: number, d: (p: Pen) => void, pos: V3, w: number, h: number, th = 0, o: { soft?: boolean; gain?: number } = {}) =>
  fx(c, key, cw, ch, d, pos, w, h, { rot: th - c.cam.roll, ...o });
/** yellow arrow of length h whose tip points along the world angle `dir` (0 = screen right, PI/2 = up) */
const arrowTo = (c: Ctx, pos: V3, h: number, dir: number) => { if (h > 0.03) card(c, `rcArrow`, 300, 520, (p) => draw.fxArrow(p, YELLOW), pos, (h * 300) / 520 + 0.03, h, dir + Math.PI / 2); };
const clouds = (c: Ctx, v: number) => {
  for (let i = 0; i < 3; i++) { const x = ((c.f * v + 9 * hash(i, 5) + 300) % 16) - 8; cloud(c, [x, [-0.2, 1.6, -1.6][i], -9 - i], 4.5 + i, 3 + i); }
};

// ---------------- ride: the top of the loop, close ----------------
const HOLD_L: Arm = { h: [0.2, 0.32], bend: -0.25, front: true }, HOLD_R: Arm = { h: [0.2, 0.32], bend: -0.25, front: true };
const CUP_ARM: Arm = { h: [0.2, 0.2], bend: -0.3, front: true }, LAP: Arm = { h: [0.24, 0.6], bend: 0.1 };
const TUCK: [[number, number], [number, number]] = [[-0.2, 0.3], [0.2, 0.3]];
type RideOpt = { gus: Pose; wife?: Pose; dy?: number; sip?: number };
/** the rail, the car hanging under it and the two riders; returns Gus's and his wife's anchors */
const ride = (c: Ctx, o: RideOpt) => {
  const { id, f } = c, phi = phiAt(id, f), th = Math.PI - phi, roll = th - c.cam.roll;
  card(c, "rcFar", 1400, 900, fxFar, [0, -3.75, -6], 7, 4.5);
  clouds(c, id === 1 ? 0.07 : 0.03);
  card(c, "rcTrack", 1800, 450, fxTrack, [0, -0.15, -0.1], 6, 1.5);
  for (const k of [-1, 0, 1]) {
    const ph = phi + k * 0.335, t = Math.PI - ph;
    for (const x of [GX, WX]) card(c, "rcSeat", 264, 480, fxSeat, loc(ph, x, 0.6, -0.06), 0.66, 1.2, t);
    card(c, "rcCar", 1040, 400, fxCar, loc(ph, 0, -0.2, 0.09), 2.6, 1.0, t);
  }
  const g = put(c, GUS, { mode: "air", legs: TUCK, ...o.gus }, loc(phi, GX, 0.09 + (o.dy ?? 0), 0), { face: true, roll, wide: true });
  const w = put(c, WIFE, { mode: "air", legs: TUCK, expr: "neutral", blink: lidAt(f, 2), L: LAP, R: CUP_ARM, ...(o.wife ?? {}) }, loc(phi, WX, 0.09, 0), { face: true, roll, wide: true });
  for (const x of [GX, WX]) card(c, "rcHarness", 300, 396, fxHarness, loc(phi, x, 0.3 + (x === GX ? o.dy ?? 0 : 0), 0.045), 0.5, 0.66, th);
  // her soda: the straw's tip at her mouth, the cup upside down with the rest of her
  const m = w.at(w.A.mouth, 0.07), cupAt: V3 = [m[0] - 0.066 * Math.cos(th) + 0.2 * Math.sin(th), m[1] - 0.066 * Math.sin(th) - 0.2 * Math.cos(th), 0.07];
  card(c, "rcCup", 260, 440, fxCup, cupAt, 0.26, 0.44, th);
  return { g, w, phi, th, cupAt };
};
/** Gus flailing: arms out to both sides, jaw dropped */
const flailArms = (f: number, amp = 1): { L: Arm; R: Arm } => ({
  L: { h: [0.72 + 0.08 * Math.sin(f * 0.7), -0.05 + 0.3 * amp * Math.sin(f * 0.9 + 1)], bend: -0.2 },
  R: { h: [0.72 + 0.08 * Math.sin(f * 0.7 + 2), -0.1 + 0.3 * amp * Math.sin(f * 0.8 + 2.6)], bend: -0.2 },
});
const rideShots = (c: Ctx) => {
  const { id, f } = c;
  if (id === 1) {
    ride(c, { gus: { expr: f < YELP - 2 ? "shock" : "jawdrop", blink: 0, tilt: 3 * Math.sin(f * 0.8), ...flailArms(f) } });
  } else if (id === 2) {
    const s = sm(f, SCREAM - 4, SCREAM), sh = s * Math.sin(f * 1.5);
    const r = ride(c, { gus: { expr: f < SCREAM - 2 ? "shock" : "jawdrop", blink: 0, tilt: 2.5 * sh, headTilt: 3 * sh, L: HOLD_L, R: HOLD_R } });
    const k = pop(f, SCREAM, 5), h = r.g.at(r.g.A.head, 0.1);
    if (k > 0) for (const sd of [-1, 1]) card(c, "rcShout", 300, 300, fxShout, [h[0] + sd * (0.44 + 0.03 * Math.sin(f * 1.2)), h[1] - 0.02, 0.2], 0.34 * k, 0.34 * k, sd > 0 ? 0 : Math.PI);
  } else if (id === 4) {
    const s = imp(f, SIP + 3, 4, 14);
    const r = ride(c, { gus: { expr: "jawdrop", blink: 0, ...flailArms(f, 0.6) }, wife: { expr: s > 0.3 ? "whistle" : "neutral", blink: lidAt(f, 2, [SIP, SIP + 14]), look: 0.3 } });
    sparkle(c, [r.cupAt[0] - 0.1, r.cupAt[1] - 0.16, 0.2], NODROP, 16, 0.26);
    sparkle(c, [r.cupAt[0] + 0.12, r.cupAt[1] - 0.05, 0.2], NODROP + 5, 12, 0.18);
  } else if (id === 5) {
    const calm = sm(f, PEEK - 3, PEEK + 4), pat = sm(f, PAT - 5, PAT), tap = 0.05 * Math.abs(Math.sin((f - PAT) * 0.55)) * (f >= PAT ? 1 : 0);
    const fl = flailArms(f, 1 - calm);
    const r = ride(c, { gus: { expr: f < PEEK - 1 ? "jawdrop" : f < PAT - 1 ? "nervous" : "wow", blink: lidAt(f, 1, [PEEK - 1, PAT - 1]), headTilt: 8 * calm * (1 - pat),
      L: armMix(fl.L, HOLD_L, calm), R: { ...armMix(armMix(fl.R, HOLD_R, calm), { h: [0.02, 0.5 + tap], bend: -0.3 }, pat), front: true } } });
    const h = r.g.at(r.g.A.head, 0.1);
    sparkle(c, [h[0] - 0.42, h[1] + 0.2, 0.2], GUSF, 14, 0.34);
  } else if (id === 7 || id === 11) {
    const f0 = id === 7 ? SEAT : SEAT2, f1 = id === 7 ? SHOVE : PUSH;
    const k = pop(f, f0), sh = imp(f, f1, 3, 10) + (id === 7 ? 0.7 * imp(f, TOP, 3, 9) : 0), held = sm(f, f1 - 2, f1 + 5);
    const r = ride(c, { dy: 0.04 * sh, gus: { expr: f < f1 - 1 ? "nervous" : id === 7 && sh > 0.3 ? "pained" : "wow", blink: lidAt(f, 1, [f1 - 1]), squash: 0, headTilt: -6 * held * (id === 11 ? 1 : 0.4), L: HOLD_L, R: HOLD_R },
      wife: id === 11 ? { expr: "smile_closed", headTilt: 4 * Math.sin(f * 0.25) * sm(f, PUSH + 8, PUSH + 14) } : undefined });
    arrowTo(c, loc(r.phi, GX, 0.2 + 0.07 * sh, 0.16), 0.62 * k * (1 + 0.12 * sh), r.th + Math.PI / 2);
  } else {
    // 13: the harness
    const tug = imp(f, LATCH, 4, 8), ok = sm(f, LATCH + 2, LATCH + 8);
    const r = ride(c, { dy: -0.03 * tug, gus: { expr: f < LATCH + 2 ? "nervous" : "relief", blink: lidAt(f, 1, [LATCH + 2]), L: { ...HOLD_L, h: [0.2, 0.32 + 0.06 * tug] }, R: { ...HOLD_R, h: [0.2, 0.32 + 0.06 * tug] }, headTilt: 4 * ok } });
    const hp = loc(r.phi, GX, 0.3, 0.2);
    sparkle(c, [hp[0] + 0.14, hp[1] + 0.12, 0.2], BAR, 16, 0.4); sparkle(c, [hp[0] - 0.16, hp[1] - 0.1, 0.2], BAR + 6, 12, 0.26);
  }
};

// ---------------- loop: the whole teardrop over the fairground ----------------
const LPX = (x: number) => (x + 2.5) * 360, LPY = (y: number) => (3.6 - y) * 360;
const TRACK_PTS: P2[] = [[LPX(-2.5), LPY(Y0)], ...loopPts.filter((_p, i) => i % 4 === 0).map(([x, y]) => [LPX(x), LPY(y)] as P2), [LPX(2.5), LPY(Y0)]];
const POSTS = [8, 14, 20, 30, 40, 60, 70, 81, 88, 94];
const miniCar = (c: Ctx, u: number, kind: number) => {
  const { x, y, psi } = loopAt(u);
  card(c, `rcMini${kind}`, 200, 200, (p) => fxMiniCar(p, kind), [x - 0.14 * Math.sin(psi), y + 0.14 * Math.cos(psi), 0.05], 0.4, 0.4, psi);
};
const DU = 0.34 / LOOP_LEN;
const loopSet = (c: Ctx, u: number | null) => {
  card(c, "rcFair", 1500, 900, fxFair, [0, -0.6, -0.5], 6, 3.6);
  cloud(c, [-1.6 + 0.004 * c.f, 3.3, -2], 2.2, 3); cloud(c, [1.5 + 0.003 * c.f, 2.1, -2.5], 1.8, 5);
  card(c, "rcLoop", 1800, 1296, (p) => fxLoopTrack(p, TRACK_PTS, 1296, POSTS), [0, 1.8, 0], 5, 3.6);
  if (u !== null) for (let k = 2; k >= 0; k--) miniCar(c, u - k * DU, k === 0 ? 0 : 1);
};
const gauge = (c: Ctx, pos: V3, size: number, f0: number) => {
  const k = pop(c.f, f0), a = q(needleAt(c.id, c.f), 200);
  if (k > 0) card(c, `rcGauge${a}`, 520, 520, (p) => fxGauge(p, a), pos, size * k, size * k);
};
const loopShots = (c: Ctx) => {
  const { id, f } = c, u = trainAt(id, f);
  loopSet(c, u);
  if (id === 3) {
    const t = loopAt(u - DU), k = pop(f, MARK);
    arrowTo(c, [t.x + 0.02, t.y + 0.5 + 0.03 * Math.sin(f * 0.35), 0.1], 0.5 * k, -Math.PI / 2);
  } else if (id === 6) {
    // the ghost: where the train would go without the track
    if (f >= FLY) {
      const g0 = loopAt(U_FLY), d = 0.012 * (f - FLY) ** 1.7 + 0.06 * (f - FLY), cs = Math.cos(g0.psi), sn = Math.sin(g0.psi);
      for (let k = 0; k < 3; k++) { const dd = d - k * 0.34; if (dd > 0) card(c, "rcMini2", 200, 200, (p) => fxMiniCar(p, 2), [g0.x + cs * dd - 0.14 * sn, g0.y + sn * dd + 0.14 * cs, 0.04], 0.4, 0.4, g0.psi); }
      for (let i = 0; i < 9; i++) { const dd = 0.1 + i * 0.26; if (dd < d - 0.9) card(c, "rcDash", 120, 40, fxDash, [g0.x + cs * dd - 0.14 * sn, g0.y + sn * dd + 0.14 * cs, 0.03], 0.2, 0.066, g0.psi); }
    }
    // the track pushes the train round: arrows on the inside of the rail, toward the middle of the loop
    [0.36, 0.43, 0.5].forEach((uu, i) => {
      const t = loopAt(uu), k = pop(f, BEND + i * 4), n: [number, number] = [-Math.sin(t.psi), Math.cos(t.psi)], nud = 0.03 * Math.sin(f * 0.4 + i);
      arrowTo(c, [t.x + n[0] * (0.52 + nud), t.y + n[1] * (0.52 + nud), 0.12], 0.42 * k, Math.atan2(n[1], n[0]));
    });
  } else {
    gauge(c, [0, 2.3, 0.2], 0.84, id === 8 ? GAUGE : -100);
  }
};

// ---------------- aside: the hill with the bicycle, the living room with the couch ----------------
const rot2 = (x: number, y: number, a: number): [number, number] => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const hill = (c: Ctx) => {
  const { f } = c, a = -SLOPE, x = bikeX(f), bump = 0.012 * Math.sin(f * 1.1);
  cloud(c, [-0.9, 3.0, -3], 2.6, 3); cloud(c, [1.6, 2.2, -4], 2.2, 5);
  card(c, "rcHill", 1000, 1000, fxHill, [0, 0.6, -0.4], 5, 5);
  const cx = x + 0.615 * Math.sin(SLOPE), cy = hillAt(x) + 0.615 * Math.cos(SLOPE) + bump, spin = -((x + 0.72) / 0.34) * 1.0;
  for (const sx of [-0.525, 0.525]) { const [dx, dy] = rot2(sx, -0.275, a); card(c, "rcWheel", 272, 272, fxWheel, [cx + dx, cy + dy, 0.0], 0.68, 0.68, spin + sx); }
  card(c, "rcBike", 680, 440, fxBike, [cx, cy, 0.03], 1.7, 1.1, a);
  const [sx, sy] = rot2(-0.2, 0.36, a);
  put(c, NEIGHBOR, { mode: "air", legs: [[-0.62, 0.5 + 0.06 * Math.sin(f * 0.5)], [0.66, 0.42 + 0.06 * Math.sin(f * 0.5 + 2)]], expr: "laugh", blink: lidAt(f, 3),
    L: { h: [0.66, -0.5 + 0.08 * Math.sin(f * 0.6)], bend: -0.25 }, R: { h: [0.84, 0.36], bend: 0.1, front: true } }, [cx + sx, cy + sy, 0.06], { face: true, roll: a - c.cam.roll, wide: true });
  const [tx, ty] = rot2(-1.25, 0.25, a);
  card(c, "rcSpeed", 300, 200, fxSpeed, [cx + tx, cy + ty + 0.03 * Math.sin(f * 0.9), 0.02], 0.6, 0.4, a);
  if (f >= BELL && f < BELL + 12) sparkle(c, [cx + rot2(0.36, 0.42, a)[0], cy + rot2(0.36, 0.42, a)[1], 0.2], BELL, 12, 0.3);
  gauge(c, [0.6, 2.98, 0.2], 0.6, -100);
};
const couch = (c: Ctx) => {
  const { f } = c, land = sm(f, SOFA - 7, SOFA) ** 2, b = f >= SOFA ? 0.07 * Math.exp(-(f - SOFA) / 5) * Math.abs(Math.sin((f - SOFA) * 0.55)) : 0;
  const y = 0.05 + 0.5 * (1 - land) + b, k = pop(f, SOFA + 2);
  card(c, "rcRoom", 850, 1500, fxRoom, [0, 0.97, -0.5], 3.4, 6);
  card(c, "rcCouch", 880, 520, fxCouch, [0, 0.66 - 0.02 * imp(f, SOFA + 1, 2, 6), -0.2], 2.2, 1.3);
  put(c, GUS, { mode: "chair", expr: f < SOFA - 1 ? "wow" : "relief", blink: lidAt(f, 1, [SOFA - 1]), L: { h: [0.6, 0.35], bend: 0.2 }, R: { h: [0.6, 0.35], bend: 0.2 } }, [0, y, 0], { wide: true, noBlob: true });
  arrowTo(c, [0, 0.36 + 0.03 * Math.sin(f * 0.5) + b, 0.16], 0.72 * k, Math.PI / 2);
};

// ---------------- garden: the bucket trick ----------------
const bucket = (c: Ctx, sh: V3, a: number, dir: number, water: number, RB: number) => {
  const w = q(water, 12), p: V3 = [sh[0] + dir * RB * Math.sin(a), sh[1] - RB * Math.cos(a), sh[2] + 0.06];
  fx(c, `rcBucket${w}`, 220, 280, (pp) => fxBucket(pp, w), p, 0.44, 0.56, { rot: dir * a });
  const hand: V3 = [sh[0] + dir * (RB - 0.24) * Math.sin(a), sh[1] - (RB - 0.24) * Math.cos(a), sh[2]];
  return { p, hand };
};
const garden = (c: Ctx) => {
  const { id, f } = c;
  if (id === 14) {
    const a = swingAt(f), spinning = f >= SW1 - 7 && f < SW4 + 14, sh: V3 = [WIFE_AT[0] + 0.163, 1.14, WIFE_AT[2]];
    const b = bucket(c, sh, a, 1, 1, RB);
    put(c, WIFE, { expr: spinning ? "smile" : f >= DRY - 2 ? "smile_closed" : "neutral", blink: lidAt(f, 2, [SW1 - 7, DRY - 2]), L: HIP,
      R: { h: reach(c, WIFE_AT, 1, b.hand), bend: 0.04, front: true } }, WIFE_AT, { wide: true, tall: true });
    sparkle(c, [WIFE_AT[0] - 0.3, 1.75, WIFE_AT[2] + 0.2], DRY, 16, 0.4); sparkle(c, [WIFE_AT[0] + 0.34, 1.2, WIFE_AT[2] + 0.2], DRY + 5, 12, 0.26);
  } else {
    const a = heaveAt(f), sh: V3 = [GUS_AT[0] - 0.163, 1.14, GUS_AT[2]], wet = f >= SOAK, pour = sm(f, TOO + 1, SOAK - 1);
    const b = bucket(c, sh, a, -1, 1 - pour, 0.68 + 0.24 * sm(a, 1.9, 3.1));
    const g = put(c, GUS, { expr: f < TRY - 1 ? "grin" : f < TOO - 2 ? "stern" : wet ? "neutral" : "wow", blink: lidAt(f, 1, [TRY - 1, TOO - 2, SOAK]), headTilt: -6 * sm(f, TOO - 5, TOO) * (1 - sm(f, SOAK, SOAK + 6)), tilt: 3 * sm(f, TRY, TOO) * (1 - sm(f, SOAK, SOAK + 5)),
      L: { h: reach(c, GUS_AT, -1, b.hand), bend: 0.04, front: true }, R: armMix(HANG, { h: [0.5, 0.5], bend: -0.2 }, sm(f, TRY, TOO) * (1 - sm(f, SOAK + 3, SOAK + 10))) }, GUS_AT, { wide: true, tall: true });
    put(c, WIFE, { expr: "neutral", blink: lidAt(f, 2), look: -0.6, L: HIP, R: HIP }, WIFE_15);
    const top = add(g.at(g.A.head, 0.1), [0, 0.3, 0]);
    if (f >= TOO + 1 && f < SOAK + 2) { const k = sm(f, TOO + 1, SOAK); fx(c, "rcLump", 300, 360, fxLump, [lerp(b.p[0], top[0], k), lerp(b.p[1] - 0.2, top[1] + 0.12, k), top[2] + 0.02], 0.34 + 0.12 * k, 0.4 + 0.14 * k); }
    if (wet) {
      splash(c, [top[0], top[1] + 0.22, top[2] + 0.05], SOAK, 12, 1.1);
      const t = q(((f - SOAK) / 22) % 1, 22), fade = 1 - sm(f, SOAK + 16, SOAK + 27);
      if (fade > 0.05) fx(c, `rcDrips${t}`, 400, 300, (p) => fxDrips(p, t), [top[0], top[1] - 0.55, top[2] + 0.04], 0.9, 0.68);
    }
  }
};

/** called once per frame and canvas; c.shot is the current shot */
export const stage = (c: Ctx) => {
  const pl = c.shot.place;
  if (pl === "ride") rideShots(c); else if (pl === "loop") loopShots(c); else if (pl === "aside") (c.id === 9 ? hill(c) : couch(c)); else garden(c);
};
