// SPIKE story: the numbers over time (pure functions of the frame). Two shots in the kit garden, plain lawn.
import { V3, Key, SunDef, readShots, camRig, pushK, dolly, dofTable, focusOn, lin, sm, TownParams } from "../../toon/kit";
import plan from "../../../../videos/_spike3d/shots.json";
import { Beat } from "./rig3d";

const SUN: Record<number, SunDef> = { 1: { az: 110 }, 2: { az: 110 } };
export const T = readShots(plan, SUN);

// ---------------- where things are (the lens looks toward -z: screen right is +x) ----------------
export const GUS_AT: V3 = [-0.52, 0, 0];
export const ROGUE_AT: V3 = [0.45, 0, 0.05];
export const ROBOT_AT: V3 = [-0.47, 0, 0.05];
/** shot 1: the Rogue walks in from screen right and stops beside Gus */
export const rogueX = (f: number) => lin([[0, 1.05], [24, ROGUE_AT[0]]], f);
/** his heading: walking toward -x (yaw -90 deg), then turned three-quarters to the lens */
export const rogueYaw = (f: number, id: number) => (id === 1 ? -1.45 + 1.15 * sm(f, 20, 32) : -0.3);
/** the Rogue's clips, shot 1 and shot 2 (crossfades of 6-8 frames) */
export const ROGUE_1: Beat[] = [{ f: 0, clip: "Walking_A", speed: 0.8 }, { f: 22, clip: "Idle", fade: 8 }, { f: 46, clip: "Cheer", fade: 6, loop: false }];
export const ROGUE_2: Beat[] = [{ f: 84, clip: "Idle" }, { f: 100, clip: "Use_Item", fade: 6, loop: false }];
/** the robot's clips in shot 2 and its face: morph targets 0..1 */
export const ROBOT_2: Beat[] = [{ f: 90, clip: "Wave", loop: false }, { f: 122, clip: "ThumbsUp", fade: 6, loop: false }];
export const robotFace = (f: number) => ({ Surprised: sm(f, 98, 104) - sm(f, 116, 122), Angry: 0, Sad: sm(f, 142, 148) });

export const placeAt = (_id: number, _f: number): TownParams => ({ hole: false, mound: false, shovel: "none" });

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => dolly([0.05, 1.25, 4.6], [-0.02, 0.95, 0], pushK(f, 0, 0.0015), { fov: 40 }) }],     // two-shot, full figures
  2: [{ f: 90, s: (f) => dolly([0.05, 1.0, 5.3], [-0.03, 0.72, 0], pushK(f, 90, 0.002), { fov: 38 }) }],       // closer two-shot
};
export const { camAt } = camRig(CAMS, []);
export const dofAt = dofTable([
  { f: 0, cInf: 8, focus: focusOn([0, 0, 0], 1.0) },
  { f: 90, cInf: 12, focus: focusOn([0, 0, 0], 0.8) },
]);
