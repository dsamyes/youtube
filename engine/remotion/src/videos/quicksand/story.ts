// Timeline of "Why Quicksand Can't Swallow You" (34.3 s, 1028 f at 30 fps), built on the cartoon-short kit
// (src/toon/kit/README.md). Shot boundaries, places and the action frames come from
// engine/videos/quicksand/shots.json (the sound is built from the same file).
// This file holds the numbers over time: how deep Gus stands, how tightly the sand is packed, the cameras and the
// depth of field. props.ts holds the drawings, places.ts the beach, staging.ts the cast and the cards.
// Everything is a pure function of the frame.
import { V3, Key, SunDef, readShots, camRig, pushK, dolly, dofTable, focusOn, easeOut, clamp01, sm } from "../../toon/kit";
import plan from "../../../../videos/quicksand/shots.json";

/** 15 shots: 1 hook | 2 he heaves | 3 going under? | 4 his wife pulls | 5 cutaway: sand and water | 6 the scale |
 *  7 he floats | 8 packed tight | 9 one foot | 10 the car | 11 he wiggles | 12 water seeps in | 13 he floats up |
 *  14 free | 15 the slippers */
const SUN: Record<number, SunDef> = {};
for (let i = 1; i <= 15; i++) SUN[i] = { az: 110 };
export const T = readShots(plan, SUN);
export const S = (id: number) => T.shots[id - 1];
export const A = (id: number) => S(id).a;

// ---------------- action frames (named events in shots.json) ----------------
export const HEAVE = T.at("heave"), SUCK = T.at("suck"), LOOKDOWN = T.at("lookdown"), THINK = T.at("think"), GULP = T.at("gulp");
export const GRAB = T.at("grab"), PULL = T.at("pull"), SLIP = T.at("slip"), HIPS = T.at("hips");
export const LENS = T.at("lens"), WET = T.at("wet"), CUP1 = T.at("cup1"), CUP2 = T.at("cup2"), TIP = T.at("tip");
export const BOB = T.at("bob"), CORK = T.at("cork"), WAIST = T.at("waist"), DOWN = T.at("down"), PACK = T.at("pack"), TIGHT = T.at("tight");
export const YANK = T.at("yank"), ARROW = T.at("arrow"), BACK = T.at("back"), LIFT = T.at("lift"), HONK = T.at("honk");
export const STOP = T.at("stop"), WIG = T.at("wig1"), SEEP = T.at("seep1"), LOOSE = T.at("loose"), FREE = T.at("free");
export const LEAN = T.at("lean"), FLOAT = T.at("float"), TOY = T.at("toy"), THUMB = T.at("thumb"), FEET = T.at("feet"), BLUP = T.at("blup");

// ---------------- where things are (lens south of the subject, looking north = -z; screen right is +x) ----------------
/** how deep he stands: the sand is at his waist */
export const SINK = 0.8;
export const WIFE_AT: V3 = [0.74, 0, -0.05];
export const GUS14: V3 = [-0.38, 0, 0.4], WIFE14: V3 = [0.5, 0, 0.4];
/** the scale (shot 6): pivot of the beam, half length of the beam, length of a pan with its strings */
export const PIVOT: V3 = [0, 2.1, 0], BEAM = 0.52, PAN_H = 0.62;

/** Gus's soles over the frames of each shot in the pit */
export const gusY = (id: number, f: number): number => {
  if (id === 1) return f <= 10 ? -0.64 - 0.22 * easeOut(f / 10) : -SINK - 0.06 * Math.exp(-(f - 10) / 6) * Math.cos((f - 10) * 0.6);
  if (id === 2) return -SINK + 0.1 * sm(f, HEAVE - 2, HEAVE + 6) * (1 - sm(f, SUCK - 3, SUCK + 1)) - (f >= SUCK ? 0.03 * Math.exp(-(f - SUCK) / 4) * Math.cos((f - SUCK) * 0.8) : 0);
  if (id === 4) return -SINK + 0.07 * pullK(f) - (f >= SLIP + 2 ? 0.03 * Math.exp(-(f - SLIP - 2) / 6) * Math.sin((f - SLIP - 2) * 0.55) : 0);
  if (id === 7) return f < BOB ? -1.15 : -SINK - 0.35 * Math.exp(-(f - BOB) / 7) * Math.cos((f - BOB) * 0.33);
  return -SINK;
};
/** shot 4: 0..1 while she pulls */
export const pullK = (f: number) => sm(f, PULL - 3, PULL + 8) * (1 - sm(f, SLIP - 2, SLIP + 10));
/** how tightly the grains are packed around his legs, 0 loose .. 1 locked */
export const packAt = (id: number, f: number) => (id < 8 ? 0 : id === 8 ? sm(f, PACK - 2, PACK + 9) : id === 12 ? 1 - sm(f, LOOSE, FREE) : 1);
/** shot 6: angle of the beam (rad, the sand cup's side down) */
export const beamAt = (f: number) => (f < CUP2 + 4 ? 0 : 0.3 * sm(f, CUP2 + 4, TIP + 2) + (f >= TIP ? 0.05 * Math.exp(-(f - TIP) / 6) * Math.sin((f - TIP) * 0.7) : 0));
/** shot 13: how far he has leant back, how far he has floated up (0..1) */
export const leanK = (f: number) => sm(f, LEAN, LEAN + 22), upK = (f: number) => sm(f, FLOAT, FLOAT + 20);

// ---------------- options of each shot's place ----------------
export const placeAt = (_id: number, _f: number) => ({});

// ---------------- cameras: one list of keys per shot ----------------
const UNDER_WIDE = (f: number, f0: number) => dolly([0.12, -0.1, 3.7], [0.12, -0.15, 0], pushK(f, f0, 0.0012), { fov: 40 });
const LEGS = (f: number, f0: number) => dolly([0.05, -0.72, 2.6], [0, -0.78, 0], pushK(f, f0, 0.0015), { fov: 40 });
const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => dolly([0.35, 0.62, 3.0], [0, 0.28, 0], pushK(f, 0, 0.003), { fov: 40, roll: -0.05 }) }],
  2: [{ f: 45, s: (f) => dolly([-0.25, 0.74, 2.5], [0, 0.42, 0], pushK(f, 45, 0.002, 0.006, 14, HEAVE - 2), { fov: 38, roll: 0.03 }) }],
  3: [{ f: 88, s: (f) => dolly([0.36, 0.8, 3.0], [0.24, 0.45, 0], pushK(f, 88, 0.0015), { fov: 40 }) }],
  4: [{ f: 157, s: (f) => dolly([0.45, 1.05, 4.7], [0.36, 0.8, 0], pushK(f, 157, 0.0012, 0.005, 20, PULL - 2), { fov: 40 }) }],
  5: [{ f: 252, s: (f) => UNDER_WIDE(f, 252) }],
  6: [{ f: 330, s: (f) => dolly([0, 1.35, 4.6], [0, 1.3, 0], pushK(f, 330, 0.0012, 0.005, 16, TIP - 5), { fov: 40 }) }],
  7: [{ f: 399, s: (f) => UNDER_WIDE(f, 399) }],
  8: [{ f: 482, s: (f) => UNDER_WIDE(f, 399) }, { f: DOWN - 2, dur: 26, s: (f) => LEGS(f, DOWN + 24) }],
  9: [{ f: 594, s: (f) => dolly([0.18, -0.85, 1.8], [0.1, -0.95, 0], pushK(f, 594, 0.0015), { fov: 40 }) }],
  10: [{ f: 642, s: (f) => dolly([0.1, 1.6, 4.3], [0, 1.55, 0], pushK(f, 642, 0.0015, 0.006, 12, LIFT), { fov: 40 }) }],
  11: [{ f: 681, s: (f) => dolly([0.3, 0.78, 2.6], [0, 0.42, 0], pushK(f, 681, 0.0015), { fov: 40 }) }],
  12: [{ f: 765, s: (f) => dolly([0.05, -0.72, 2.4], [0, -0.78, 0], pushK(f, 765, 0.0015), { fov: 40 }) }],
  13: [{ f: 841, s: (f) => dolly([0.06, 1.05, 5.1], [-0.08, 0.5, 0], pushK(f, 841, 0.0015), { fov: 40 }) }],
  14: [{ f: 914, s: (f) => dolly([0.0, 1.4, 4.7], [-0.02, 1.27, 0.4], pushK(f, 914, 0.0015), { fov: 40 }) }],
  15: [{ f: 973, s: (f) => dolly([0, -0.72, 2.5], [0, -0.82, 0], pushK(f, 973, 0.0025), { fov: 40 }) }],
};
/** impact kicks: [frame, strength] */
export const { camAt } = camRig(CAMS, [[0, 1.0], [SUCK, 0.4], [PACK, 0.3], [TIP, 0.3]]);

// ---------------- depth of field: blur radius at infinity per stretch (0 = all sharp) ----------------
const GUS_HEAD = focusOn([0, 0.6, 0]);
export const dofAt = dofTable([
  { f: 0, cInf: 8, focus: GUS_HEAD },
  { f: 45, cInf: 12, focus: GUS_HEAD },
  { f: 88, cInf: 10, focus: GUS_HEAD },
  { f: 157, cInf: 8, focus: GUS_HEAD },
  { f: 252, cInf: 0 },
  { f: 681, cInf: 10, focus: GUS_HEAD },
  { f: 765, cInf: 0 },
  { f: 841, cInf: 6, focus: focusOn([0, 0.3, 0]) },
  { f: 914, cInf: 9, focus: focusOn(GUS14, 1.4) },
  { f: 973, cInf: 0 },
]);
export { clamp01 };
