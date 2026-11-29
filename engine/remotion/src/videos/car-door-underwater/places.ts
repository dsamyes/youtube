// This video's own place: an empty stage under the kit's sky. Both views of the car ("side" and "inside") are built
// from cards in staging.ts; the wide shot uses the kit's ocean.
import * as THREE from "three";
import { PlaceFactory } from "../../toon/kit";

export const blank: PlaceFactory = () => ({ group: new THREE.Group(), sky: true, shadows: false, pose() {} });
