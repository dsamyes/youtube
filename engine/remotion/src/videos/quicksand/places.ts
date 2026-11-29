// This video's own places. "beach": yellow sand to a blue sea under the kit's sky (the pit of quicksand, the sign and
// everything else are cards, staging.ts). "blank": nothing but the sky; the cutaway of the ground is one big card
// that fills the frame.
import * as THREE from "three";
import { build, NOINK, PlaceFactory } from "../../toon/kit";

const basic = (color: string) => new THREE.MeshBasicMaterial({ color, fog: false });

export const beach: PlaceFactory = () => {
  const G = new THREE.Group();
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), build.lam("qs_sand", () => ({ color: "#f0d58a" })));
  sand.receiveShadow = true; G.add(sand);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 500).rotateX(-Math.PI / 2).translate(0, 0.02, -268), basic("#2f9fd6")); sea.layers.set(NOINK); G.add(sea);
  const deep = new THREE.Mesh(new THREE.PlaneGeometry(900, 440).rotateX(-Math.PI / 2).translate(0, 0.03, -304), basic("#2380c4")); deep.layers.set(NOINK); G.add(deep);
  const foam = new THREE.Mesh(new THREE.PlaneGeometry(900, 0.5).rotateX(-Math.PI / 2).translate(0, 0.04, -18), basic("#f4fbff")); foam.layers.set(NOINK); G.add(foam);
  // the patch of quicksand at the origin: two flat ellipses, pushed toward the lens in depth so they never fight the sand
  const pit = new THREE.Group();
  const disc = (rx: number, rz: number, y: number, color: string, order: number) => {
    const mat = new THREE.MeshBasicMaterial({ color, fog: false, polygonOffset: true, polygonOffsetFactor: -4 * order, polygonOffsetUnits: -4 * order });
    const m = new THREE.Mesh(new THREE.CircleGeometry(1, 64).rotateX(-Math.PI / 2), mat);
    m.scale.set(rx, 1, rz); m.position.set(0, y, 0.05); m.layers.set(NOINK); m.renderOrder = -1 + 0.1 * order; pit.add(m);
  };
  disc(0.98, 0.68, 0.006, "#a57b3f", 1); disc(0.92, 0.62, 0.009, "#c9a35f", 2);
  G.add(pit);
  return { group: G, sky: true, shadows: true, pose(c) { foam.position.z = 0.25 * Math.sin(c.f * 0.06); pit.visible = c.shot.place === "beach"; } };
};

export const blank: PlaceFactory = () => ({ group: new THREE.Group(), sky: true, shadows: false, pose() {} });
