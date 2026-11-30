// This video's own place: an empty stage under the kit's sky. The coaster ("ride" and "loop") and the two
// comparisons ("aside") are built from cards in staging.ts; the last two shots use the kit's garden.
import * as THREE from "three";
import { PlaceFactory } from "../../toon/kit";

export const blank: PlaceFactory = () => ({ group: new THREE.Group(), sky: true, shadows: false, pose() {} });
