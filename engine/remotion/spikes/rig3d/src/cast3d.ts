// SPIKE: the rigged characters of the garden. `dress` is called once when the town is built (per canvas), adds the
// rigs to the place's group and returns the function that poses them for one frame: pose = f(shot id, frame) only.
import * as THREE from "three";
import { PlaceCtx } from "../../toon/kit";
import { Rig, beatsAt, model, dressMeshes, OPTS } from "./rig3d";
import { ROGUE_AT, ROBOT_AT, rogueX, rogueYaw, ROGUE_1, ROGUE_2, ROBOT_2, robotFace } from "./story";

export const dress = (place: string, group: THREE.Group): void | ((c: PlaceCtx) => void) => {
  if (place !== "town" || OPTS.cast === "card") return;
  // KayKit Rogue (humanoid, 76 clips): hide the weapons that sit in its hand slots, give it the pack's mug instead
  const rogue = new Rig(model("rogue"), 1.38, ["Knife", "Knife_Offhand", "1H_Crossbow", "2H_Crossbow", "Throwable"]);
  const mug = model("mug").scene.clone(true);
  dressMeshes(mug);
  rogue.node("handslot.r").add(mug);
  // RobotExpressive (14 clips, 3 face morph targets)
  const robot = new Rig(model("robot"), 1.25);
  group.add(rogue.root, robot.root);
  const frame = (id: number, f: number) => {
    if (id === 1) {
      rogue.root.position.set(rogueX(f), ROGUE_AT[1], ROGUE_AT[2]);
      rogue.root.rotation.y = rogueYaw(f, 1);
      rogue.pose(beatsAt(ROGUE_1, f));
      mug.visible = false;
      robot.root.visible = false;
    } else {
      rogue.root.position.set(...ROGUE_AT);
      rogue.root.rotation.y = rogueYaw(f, 2);
      rogue.pose(beatsAt(ROGUE_2, f));
      mug.visible = true;
      robot.root.visible = true;
      robot.root.position.set(...ROBOT_AT);
      robot.root.rotation.y = 0.35;
      robot.pose(beatsAt(ROBOT_2, f));
      robot.face(robotFace(f));
    }
  };
  /** every node world matrix of the visible rigs (the pose as the renderer will see it) */
  const snapshot = () => {
    const out: number[] = [];
    for (const r of [rogue, robot]) { if (!r.root.visible) continue; r.root.updateMatrixWorld(true); r.root.traverse((o) => { out.push(...o.matrixWorld.elements); }); }
    return out;
  };
  return ({ id, f }: PlaceCtx) => {
    frame(id, f);
    if (!OPTS.log) return;
    // determinism self-test (TOON_PROPS spike.log): the pose of frame f, posed fresh, against the pose of frame f
    // after this same rig has posed other frames first (what a browser tab that renders several frames does)
    const a = snapshot();
    for (const g of [f - 14, f + 9, f - 10, 100, f - 6, 3, f - 2]) frame(g < 90 ? 1 : 2, Math.max(0, g));
    frame(id, f);
    const b = snapshot();
    let worst = 0, n = 0;
    for (let i = 0; i < a.length; i++) { const d = Math.abs(a[i] - b[i]); if (d > 0) n++; worst = Math.max(worst, d); }
    console.warn(`[spike3d] history test f=${f}: ${a.length} matrix elements, ${n} differ, max |diff| ${worst}`);
  };
};
