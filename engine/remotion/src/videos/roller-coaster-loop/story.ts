// Timeline of "Why You Can't Fall Out of a Roller Coaster Loop" (34.9 s, 1046 f at 30 fps), built on the cartoon-short
// kit (src/toon/kit/README.md). Shot boundaries, places and the action frames come from
// engine/videos/roller-coaster-loop/shots.json (the sound is built from the same file).
// This file holds the numbers over time: where the car is on the rail, the little train on the wide loop, the bucket,
// the cameras. props.ts holds the drawings, staging.ts the cast and the cards. Everything is a pure function of the frame.
import { V3, Key, SunDef, readShots, camRig, pushK, dolly, dofTable, focusOn, sm, lerp, lin, easeOut, TownParams } from "../../toon/kit";
import plan from "../../../../videos/roller-coaster-loop/shots.json";

/** 15 shots: 1 hook (ride) | 2 Gus screams | 3 the whole loop | 4 his wife sips | 5 nothing falls | 6 straight on,
 *  bends it round (loop) | 7 the seat shoves | 8 twenty (loop) | 9 the bike (aside) | 10 faster (loop) | 11 the seat
 *  pushes | 12 the couch (aside) | 13 the harness | 14 the bucket trick (garden) | 15 too slow */
const SUN: Record<number, SunDef> = {};
for (let i = 1; i <= 15; i++) SUN[i] = { az: 110 };
export const T = readShots(plan, SUN);
export const A = (id: number) => T.shots[id - 1].a;

// ---------------- action frames (named events in shots.json) ----------------
export const YELP = T.at("yelp"), SCREAM = T.at("scream"), MARK = T.at("mark"), DROP = T.at("drop"), SIP = T.at("sip"), NODROP = T.at("nodrop");
export const PEEK = T.at("peek"), PAT = T.at("pat"), GUSF = T.at("gus"), FLY = T.at("fly"), BEND = T.at("bend"), SEAT = T.at("seat"), SHOVE = T.at("shove"), TOP = T.at("top");
export const GAUGE = T.at("gauge"), NEEDLE = T.at("needle"), TWENTY = T.at("twenty"), BELL = T.at("bell"), FAST = T.at("fast"), FASTER = T.at("faster");
export const SEAT2 = T.at("seat2"), PUSH = T.at("push"), SOFA = T.at("sofa"), BAR = T.at("bar"), LATCH = T.at("latch");
export const SW1 = T.at("sw1"), SW4 = T.at("sw4"), DRY = T.at("dry"), TRY = T.at("try"), SOAK = T.at("soak"), TOO = 1012;

/** a short impulse around frame f0: 0 .. 1 .. 0 */
export const imp = (f: number, f0: number, up = 4, down = 9) => sm(f, f0 - up, f0) * (1 - sm(f, f0 + 1, f0 + down));

// ---------------- ride: the top of the loop, close (lens at +z looking toward -z; screen right is +x) ----------------
/** the rail is an arc of radius 8 m whose top is the origin; phi = where the car is, in radians from the top
 *  (positive = screen right, where it comes from: at the top the train runs toward screen left) */
export const R_TOP = 8, RAIL_Y = -0.45;
/** car-local point (x forward along the rail, y from the seat floor toward the riders' heads) -> world; z = toward the lens */
export const loc = (phi: number, lx: number, ly: number, z = 0): V3 => {
  const th = Math.PI - phi, tx = R_TOP * Math.sin(phi), ty = R_TOP * Math.cos(phi) - R_TOP, h = ly - RAIL_Y;
  return [tx + lx * Math.cos(th) - h * Math.sin(th), ty + lx * Math.sin(th) + h * Math.cos(th), z];
};
/** seats: Gus in front (local +x), his wife behind him */
export const GX = 0.48, WX = -0.48;
/** where the car is on the rail, per shot */
export const phiAt = (id: number, f: number) => {
  const drift = -0.0004 * (f - A(id));
  if (id === 1) return 0.062 * (1 - easeOut(f / 13)) - 0.0005 * f;
  if (id === 2 || id === 7 || id === 13) return 0.07 + drift;         // Gus over the middle of the frame
  if (id === 4) return -0.045 + drift;                                 // his wife over the middle
  return 0.012 + drift;                                                // both
};

// ---------------- loop: the whole teardrop from the side ----------------
/** a clothoid loop: the curvature grows evenly to the top and falls again (total turn 360 degrees). N + 1 points,
 *  scaled to LH metres of height, standing on y = Y0, the loop's body centred on x = 0 */
export const LH = 3.0, Y0 = 0.3, NP = 400;
const PATH: [number, number, number][] = (() => {
  const raw: [number, number, number][] = []; let x = 0, y = 0, psi = 0; const ds = 2 / NP;
  for (let i = 0; i <= NP; i++) { raw.push([x, y, psi]); const s = -1 + (i + 0.5) * ds; psi += 2 * Math.PI * (1 - Math.abs(s)) * ds; x += Math.cos(psi) * ds; y += Math.sin(psi) * ds; }
  const H = Math.max(...raw.map((q) => q[1])), k = LH / H;
  return raw.map(([px, py, ps]) => [(px / H - 0.735) * LH + 0 * k, (py / H) * LH + Y0, ps] as [number, number, number]);
})();
export const loopPts = PATH;
/** arc length of the whole path in metres, and the point at u (0 = entry, 0.5 = the top, 1 = exit; beyond: straight) */
export const LOOP_LEN = (2 * LH) / 0.50484;
export const loopAt = (u: number): { x: number; y: number; psi: number } => {
  if (u <= 0) return { x: PATH[0][0] + u * LOOP_LEN, y: Y0, psi: 0 };
  if (u >= 1) return { x: PATH[NP][0] + (u - 1) * LOOP_LEN, y: Y0, psi: 0 };
  const t = u * NP, i = Math.min(NP - 1, Math.floor(t)), k = t - i, a = PATH[i], b = PATH[i + 1];
  return { x: lerp(a[0], b[0], k), y: lerp(a[1], b[1], k), psi: lerp(a[2], b[2], k) };
};
/** the first car of the little train, per shot */
export const U_FLY = 0.31;
export const trainAt = (id: number, f: number) => {
  if (id === 3) return lerp(0.475, 0.535, (f - A(3)) / 75);
  if (id === 6) return lin([[309, 0.16], [FLY, U_FLY], [BEND - 10, 0.36], [421, 0.5]], f);
  if (id === 8) return lerp(0.488, 0.53, (f - A(8)) / 77);
  return lin([[A(10), 0.02], [FAST - 7, 0.16], [FAST + 5, 0.5], [FAST + 17, 0.95], [FAST + 27, 1.5]], f);   // 10: full speed
};
/** the speedometer's needle 0..1 (0 to 40 miles an hour) */
export const needleAt = (id: number, f: number) => {
  if (id === 8) return 0.03 + 0.47 * sm(f, NEEDLE, TWENTY) + (f >= TWENTY ? 0.02 * Math.exp(-(f - TWENTY) / 5) * Math.sin((f - TWENTY) * 1.2) : 0);
  if (id === 9) return 0.5 + 0.008 * Math.sin(f * 0.8);
  return 0.5 + 0.17 * sm(f, FASTER - 4, FASTER + 2) + (f >= FASTER ? 0.03 * Math.exp(-(f - FASTER) / 6) * Math.sin((f - FASTER) * 1.1) : 0);   // 27
};

// ---------------- aside: the hill ----------------
/** the hill card (5 x 5 m, centre [0, 0.6]) falls 0.36 per metre toward screen right */
export const SLOPE = Math.atan(0.36);
export const hillAt = (x: number) => 0.6 + (500 - (300 + 0.36 * (200 * x + 500) + 14 * Math.sin((200 * x + 500) * 0.011))) / 200;
export const bikeX = (f: number) => lerp(-0.85, 0.12, ((f - A(9)) / 51) ** 1.15);

// ---------------- garden: the bucket ----------------
export const WIFE_AT: V3 = [-0.35, 0, -0.55], GUS_AT: V3 = [-0.15, 0, -0.55], WIFE_15: V3 = [0.62, 0, -0.9];
/** centre of the bucket card from the shoulder (the handle is 0.24 nearer) */
export const RB = 0.84;
/** shot 14: the angle of her arm, 0 = hanging, PI = straight up; four turns, over the top on SW1 .. SW4 */
export const swingAt = (f: number) => {
  const P = Math.PI;
  if (f < SW1 - 12) return 0.1 * Math.sin((f - A(14)) * 0.16);
  return lin([[SW1 - 12, 0.1 * Math.sin((SW1 - 12 - A(14)) * 0.16)], [SW1 - 7, -0.35], [SW1 - 3, 0.9], [SW1, P], [SW4, 7 * P], [SW4 + 8, 7.8 * P], [SW4 + 14, 8 * P]], f);
};
/** shot 15: Gus heaves it up slower and slower and it stops over his head */
export const heaveAt = (f: number) => (f < TRY ? -0.3 * sm(f, TRY - 12, TRY - 2) : lerp(-0.3, Math.PI + 0.12, 1 - (1 - Math.min(1, (f - TRY) / (TOO - TRY))) ** 2.2));

// ---------------- options of each shot's place ----------------
export const placeAt = (id: number, _f: number): TownParams | undefined => (id >= 14 ? { hole: false, mound: false, shovel: "none", washing: true, grill: true } : undefined);

// ---------------- cameras: one list of keys per shot ----------------
const flat = (x: number, y: number, z: number, k: number, roll = 0) => dolly([x, y, z], [x, y, 0], k, { fov: 40, roll });
const at2 = (id: number, lx: number, ly: number) => loc(phiAt(id, A(id) + 20), lx, ly);
const G2 = at2(2, GX, 1.0), W4 = at2(4, WX, 1.0), CUP = at2(4, WX + 0.04, 0.42), G7 = at2(7, GX, 0.95), G13 = at2(13, GX, 1.0);
const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => flat(0.03, -1.2, 4.3, pushK(f, 0, 0.002), -0.05) }],
  2: [{ f: 66, s: (f) => flat(G2[0], G2[1], 3.0, pushK(f, 66, 0.003, 0.006, 10, SCREAM - 3), 0.04) }],
  3: [{ f: 105, s: (f) => flat(0, 2.3, 5.2, pushK(f, 105, 0.001)) },
      { f: DROP - 8, dur: 30, s: (f) => flat(0, 1.4, 7.3, pushK(f, DROP + 22, 0.001)) }],
  4: [{ f: 180, s: (f) => flat(W4[0], W4[1], 3.0, pushK(f, 180, 0.0015)) },
      { f: 210, dur: 22, s: (f) => flat(CUP[0], CUP[1] - 0.12, 2.1, pushK(f, 232, 0.002)) }],
  5: [{ f: 255, s: (f) => flat(0, -1.2, 4.3, pushK(f, 255, 0.002), 0.04) }],
  6: [{ f: 309, s: (f) => flat(0.1, 1.4, 7.3, pushK(f, 309, 0.0008)) },
      { f: 374, dur: 24, s: (f) => flat(0, 2.1, 5.8, pushK(f, 398, 0.001)) }],
  7: [{ f: 421, s: (f) => flat(G7[0], G7[1], 3.4, pushK(f, 421, 0.0015, 0.005, 10, SHOVE - 3), -0.03) }],
  8: [{ f: 493, s: (f) => flat(0, 2.05, 5.0, pushK(f, 493, 0.001)) }],
  9: [{ f: 570, s: (f) => flat(0, 1.55, 5.0, pushK(f, 570, 0.0015)) }],
  10: [{ f: 621, s: (f) => flat(0, 2.05, 4.9, pushK(f, 621, 0.001)) }],
  11: [{ f: 670, s: (f) => flat(0, -1.2, 4.3, pushK(f, 670, 0.0012, 0.004, 10, PUSH - 3), -0.03) }],
  12: [{ f: 755, s: (f) => flat(0, 0.6, 4.2, pushK(f, 755, 0.002)) }],
  13: [{ f: 792, s: (f) => flat(G13[0], G13[1], 3.2, pushK(f, 792, 0.002), 0.03) }],
  14: [{ f: 840, s: (f) => dolly([-0.05, 1.25, 4.3], [WIFE_AT[0] + 0.2, 1.12, -0.55], pushK(f, 840, 0.0004), { fov: 40 }) }],
  15: [{ f: 973, s: (f) => dolly([-0.13, 1.35, 4.0], [-0.15, 1.3, -0.6], pushK(f, 973, 0.0012), { fov: 40 }) }],
};
/** impact kicks: [frame, strength] */
export const { camAt } = camRig(CAMS, [[0, 1.0]]);

// ---------------- depth of field: the coaster is cards in one plane; the garden gets a soft background ----------------
export const dofAt = dofTable([{ f: 0, cInf: 0 }, { f: 840, cInf: 7, focus: focusOn(WIFE_AT, 1.3) }, { f: 973, cInf: 7, focus: focusOn(GUS_AT, 1.3) }]);
