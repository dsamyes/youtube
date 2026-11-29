// SPIKE staging: only the flat Gus card (the 3D characters are scene objects, posed in cast3d.ts through `dress`).
import { Ctx, put, lidAt, sm, armMix, HANG, HIP, GUS } from "../../toon/kit";
import { GUS_AT } from "./story";
import { OPTS } from "./rig3d";

export const stage = (c: Ctx) => {
  const { id, f } = c;
  if (OPTS.cast === "rig") return;
  if (id === 1) {
    // watches the newcomer walk in, then waves
    const w = sm(f, 30, 36) - sm(f, 70, 76);
    put(c, GUS, { expr: f < 30 ? "wow" : "smile", blink: lidAt(f, 1, [30]), look: 1, facing: 1,
      R: HIP, L: armMix(HANG, { h: [0.62, -0.6 + 0.05 * Math.sin(f * 0.6)], bend: -0.25 }, w) }, GUS_AT);
  } else if (OPTS.cast === "card") {
    put(c, GUS, { expr: "smile", blink: lidAt(f, 1), L: HANG, R: HIP }, [0, 0, 0]);
  }
};
