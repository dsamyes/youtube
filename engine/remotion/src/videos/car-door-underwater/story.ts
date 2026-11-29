// Timeline of "Why You Can't Open a Car Door Underwater" (33.2 s, 996 f at 30 fps), built on the cartoon-short kit
// (src/toon/kit/README.md). Shot boundaries, places and the action frames come from
// engine/videos/car-door-underwater/shots.json (the sound is built from the same file).
// This file holds the numbers over time: the water levels, the shoves, the cameras. props.ts holds the drawings,
// staging.ts the cast and the cards. Everything is a pure function of the frame.
import { V3, Key, SunDef, readShots, camRig, pushK, dolly, dofTable, sm, lerp, OceanParams } from "../../toon/kit";
import plan from "../../../../videos/car-door-underwater/shots.json";

/** 14 shots: 1 hook (side) | 2 pushing (inside) | 3 the tide (ocean) | 4 shoulder and feet | 5 not an inch |
 *  6 water is heavy | 7 arrows and gauge | 8 the piano | 9 deeper | 10 full of water | 11 nobody waits |
 *  12 the window | 13 his wife | 14 still pushing */
const SUN: Record<number, SunDef> = {};
for (let i = 1; i <= 14; i++) SUN[i] = { az: 110 };
export const T = readShots(plan, SUN);
export const A = (id: number) => T.shots[id - 1].a;

// ---------------- action frames (named events in shots.json) ----------------
export const ROCK1 = T.at("rock1"), ROCK2 = T.at("rock2"), PUSH = T.at("push"), FLIP = T.at("flip"), TIDE = T.at("tide"), WAKE = T.at("wake");
export const SHOVE1 = T.at("shove1"), SHOVE2 = T.at("shove2"), KICK1 = T.at("kick1"), KICK2 = T.at("kick2"), SLIDE = T.at("slide"), BLUB = T.at("blub");
export const SCALE = T.at("scale"), HEAVY = T.at("heavy"), LEVEL = T.at("level"), ARROWS = T.at("arrows"), PRESS = T.at("press"), GAUGE = T.at("gauge"), NEEDLE = T.at("needle"), MAX = T.at("max");
export const SINK = T.at("sink"), PIANO = T.at("piano"), PUSHBACK = T.at("pushback"), RISE = T.at("rise"), HARDER = T.at("harder"), GULP = T.at("gulp");
export const FILL = T.at("fill"), EQUAL = T.at("equal"), OPEN = T.at("open"), NO = T.at("no"), AGAIN = T.at("again"), WIN = T.at("win"), WATCH = T.at("watch"), WORKS = T.at("works");
export const MAG = T.at("mag"), BUTTON = T.at("button"), GLASS = T.at("glass"), CLIMB = T.at("climb"), STILL = T.at("still"), PAGE = T.at("page");

// ---------------- where things are (lens at +z looking toward -z; screen right is +x) ----------------
/** the window sill = the water level in the story; the sea bed under the wheels; the roof */
export const WL = 0.35, BED = -1.0, ROOF = 1.3;
/** soles of someone sitting in the car (the waist is at the top of the dashboard, y 0) */
export const SEAT_Y = -0.75, GX = -0.36, WX = 0.38;
/** Gus in the side window (side view): soles */
export const GUS_SIDE: V3 = [-0.06, -0.64, -0.12];

/** a short impulse around frame f0: 0 .. 1 .. 0 */
export const imp = (f: number, f0: number, up = 4, down = 9) => sm(f, f0 - up, f0) * (1 - sm(f, f0 + 1, f0 + down));
/** the sea outside (inside view): level over the frames */
export const seaAt = (id: number, f: number) => (id === 9 ? lerp(WL, 1.62, sm(f, RISE, RISE + 28)) : id === 10 || id === 11 ? 1.62 : WL);
/** the water inside the car (shots 10 and 11); below 0 = dry */
export const floodAt = (id: number, f: number) => (id === 10 ? lerp(-0.1, 1.22, sm(f, FILL, FILL + 40)) : id === 11 ? 1.22 : -1);
/** shot 3: how far the car still stands out of the sea (metres above its final place) */
export const tideOff = (f: number) => lerp(0.85, 0, sm(f, TIDE - 30, TIDE + 22) * 0.25 + 0.75 * sm(f, TIDE, TIDE + 22));
/** shot 10: the driver's door swinging open, 0..1 */
export const openK = (id: number, f: number) => (id === 10 ? sm(f, OPEN, OPEN + 16) : id === 11 ? 1 : 0);

// ---------------- options of each shot's place ----------------
export const placeAt = (id: number, _f: number): OceanParams | undefined => (id === 3 ? { pipe: false, boat: false, lantern: false } : undefined);

// ---------------- cameras: one list of keys per shot ----------------
const side = (z: number, y: number, f: number, f0: number, rate = 0.0015, x = 0, roll = 0) => dolly([x, y, z], [x, y, 0], pushK(f, f0, rate), { fov: 40, roll });
const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => dolly([0.12, 0.34, 3.6], [0, 0.3, 0], pushK(f, 0, 0.003), { fov: 40, roll: -0.04 }) }],
  2: [{ f: 64, s: (f) => dolly([0, -0.05, 4.6], [0, -0.05, 0], pushK(f, 64, 0.0015, 0.005, 12, PUSH - 2), { fov: 40 }) }],
  3: [{ f: 106, s: (f) => dolly([0.8, 1.25, 9.5], [0, 0.95, 0], pushK(f, 106, 0.001), { fov: 42 }) },
      { f: TIDE - 6, dur: 30, s: (f) => dolly([0.3, 0.95, 5.6], [0, 0.72, 0], pushK(f, TIDE + 24, 0.002), { fov: 40 }) }],
  4: [{ f: 194, s: (f) => side(4.4, 0.08, f, 194, 0.0015, -0.3) }],
  5: [{ f: 273, s: (f) => side(4.2, 0.2, f, 273, 0.002) }],
  6: [{ f: 319, s: (f) => dolly([0, 0.85, 5.2], [0, 0.85, 0], pushK(f, 319, 0.0012, 0.005, 12, HEAVY - 3), { fov: 40 }) }],
  7: [{ f: 371, s: (f) => side(4.6, -0.1, f, 371, 0.0005, -0.62) }],
  8: [{ f: 491, s: (f) => side(5.0, -0.1, f, 491, 0.0015) }],
  9: [{ f: 547, s: (f) => side(4.6, -0.1, f, 547, 0.0015, -0.62) }],
  10: [{ f: 617, s: (f) => side(4.7, -0.05, f, 617, 0.001, -0.24) }],
  11: [{ f: 708, s: (f) => side(4.7, -0.05, f, 617, 0.001, -0.24) }],
  12: [{ f: 750, s: (f) => side(4.7, 0.55, f, 750, 0.0015) }],
  13: [{ f: 843, s: (f) => side(4.6, -0.05, f, 843, 0.0012, 0.0) }],
  14: [{ f: 936, s: (f) => side(5.2, 0.8, f, 936, 0.002) }],
};
/** impact kicks: [frame, strength] */
export const { camAt } = camRig(CAMS, [[0, 1.0], [ROCK1, 0.5], [ROCK2, 0.5], [PIANO, 0.5], [NO, 0.3]]);

// ---------------- depth of field: everything is cards in one plane, so only the wide shot's sea could blur ----------------
export const dofAt = dofTable([{ f: 0, cInf: 0 }]);
