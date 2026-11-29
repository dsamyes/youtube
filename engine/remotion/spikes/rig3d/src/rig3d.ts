// SPIKE (scratch, not part of the kit): rigged glTF characters with library clips inside a kit place.
//  - preload(): loads the GLBs once per browser tab (entry.tsx holds the render with delayRender until it resolves)
//  - Rig: one clone of a model (own skeleton), scaled to a height in metres, soles on y = 0 of its root group.
//    pose(layers) sets the skeleton from clips as a PURE function of its arguments: every call stops all actions
//    (three restores the bind state), re-plays the wanted clips at explicit times and weights and calls
//    mixer.update(0). Nothing is accumulated between frames, so frames can be rendered in any order.
//  - beatsAt(): a per-shot list of { f, clip, fade } -> the layers of one frame (crossfade between two clips).
//  - inkSkinPatch(): the kit's ink pass draws the world with ONE override ShaderMaterial whose vertex shader has no
//    skinning / morph chunks, so a SkinnedMesh is outlined in its bind pose (T-pose ghost lines). The fix belongs in
//    kit/ink.ts NORMAL_VERT (three includes); the spike must not edit the kit, so it adds the same includes to that
//    material at run time, the first time the ink pass draws one of our meshes.
// Test switches (Remotion inputProps, TOON_PROPS='{"spike":{...}}'):
//   cast: "both" | "card" | "rig"     who is on stage (cost A/B: card = the flat Gus only, nothing 3D is even loaded)
//   mat:  "toon" | "asis"             kit two-tone Lambert (like every world material) | the asset's own PBR material
//   ink:  "patch" | "raw" | "off"     skinning-aware ink | the kit's ink as it is | characters on the no-ink layer
//   self: true | false               the character receives cast shadows (its own included) | form shading only
import * as THREE from "three";
import { GLTFLoader, GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { getInputProps, staticFile } from "remotion";
import { twoTone, NOINK, smooth } from "../../toon/kit";

export type SpikeOpts = { cast: "both" | "card" | "rig"; mat: "toon" | "asis"; ink: "patch" | "raw" | "off"; self: boolean; log: boolean };
export const OPTS: SpikeOpts = { cast: "both", mat: "toon", ink: "patch", self: true, log: false, ...((getInputProps() as { spike?: Partial<SpikeOpts> }).spike ?? {}) };

// ---------------- loading ----------------
const FILES = { rogue: "spike3d/Rogue.glb", robot: "spike3d/RobotExpressive.glb", mug: "spike3d/mug_full.gltf" } as const;
export type ModelName = keyof typeof FILES;
const loaded = new Map<ModelName, GLTF>();
let loading: Promise<void> | null = null;
/** load every model once (cached for the life of the tab); resolves when all are parsed, textures included */
export const preload = () => {
  if (!loading) {
    if (OPTS.cast === "card") loading = Promise.resolve();
    else {
      const loader = new GLTFLoader();
      loading = Promise.all((Object.keys(FILES) as ModelName[]).map((n) => loader.loadAsync(staticFile(FILES[n])).then((g) => { loaded.set(n, g); }))).then(() => undefined);
    }
  }
  return loading;
};
export const model = (n: ModelName) => {
  const g = loaded.get(n);
  if (!g) throw new Error(`spike3d: model "${n}" is not loaded (preload() must resolve before the first frame is drawn)`);
  return g;
};

// ---------------- materials + ink ----------------
const toonOf = new Map<string, THREE.Material>();
/** the asset's PBR material -> the kit's two-tone Lambert (albedo colour and map kept) */
const toToon = (m: THREE.Material) => {
  let l = toonOf.get(m.uuid);
  if (!l) {
    const s = m as THREE.MeshStandardMaterial;
    l = twoTone(new THREE.MeshLambertMaterial({ color: s.color?.clone() ?? new THREE.Color("#ffffff"), map: s.map ?? null, side: s.side, alphaTest: s.alphaTest }));
    l.name = m.name;
    toonOf.set(m.uuid, l);
  }
  return l;
};
/** add three's skinning + morph-target includes to the ink pass's override material (see the header) */
const inkSkinPatch = (mesh: THREE.Mesh) => {
  mesh.onBeforeRender = (_r, _s, _c, _g, material) => {
    const m = material as THREE.ShaderMaterial;
    if (!m.isShaderMaterial || !m.vertexShader.includes("vCut") || m.vertexShader.includes("skinning_vertex")) return;
    m.vertexShader = m.vertexShader
      .replace("#include <common>", "#include <common>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>")
      .replace("#include <defaultnormal_vertex>", "#include <morphnormal_vertex>\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\n#include <defaultnormal_vertex>")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n#include <morphtarget_vertex>\n#include <skinning_vertex>");
    m.needsUpdate = true;
  };
};
/** shadows, material, ink layer of every mesh under o */
export const dressMeshes = (o: THREE.Object3D) => {
  o.traverse((x) => {
    const m = x as THREE.Mesh;
    if (!m.isMesh) return;
    m.castShadow = true; m.receiveShadow = OPTS.self; // self: false = no cast shadows ON the character (form shading only)
    m.frustumCulled = false; // a skinned mesh's bounding sphere is the bind pose's
    if (OPTS.mat === "toon") m.material = Array.isArray(m.material) ? m.material.map(toToon) : toToon(m.material);
    if (OPTS.ink === "off") m.layers.set(NOINK);
    else if (OPTS.ink === "patch" && ((m as THREE.SkinnedMesh).isSkinnedMesh || m.morphTargetInfluences)) inkSkinPatch(m);
  });
};

// ---------------- the rig ----------------
/** one clip at an explicit time (seconds) and weight; loop false = hold the last pose after the end */
export type Layer = { clip: string; t: number; w: number; loop?: boolean };
export class Rig {
  /** place, turn and scale THIS group; the soles are at its origin, the model faces +z */
  root = new THREE.Group();
  readonly body: THREE.Object3D;
  readonly height: number;
  private mixer: THREE.AnimationMixer;
  private clips = new Map<string, THREE.AnimationClip>();
  private morphs: THREE.Mesh[] = [];
  constructor(gltf: GLTF, height: number, hide: string[] = []) {
    this.body = cloneSkinned(gltf.scene);
    for (const n of hide) { const o = this.body.getObjectByName(n); if (o) o.visible = false; }
    this.body.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(this.body);
    const s = height / Math.max(1e-3, box.max.y - box.min.y);
    this.body.scale.multiplyScalar(s); this.body.position.y -= box.min.y * s;
    this.height = height;
    this.root.add(this.body);
    this.mixer = new THREE.AnimationMixer(this.body);
    for (const c of gltf.animations) this.clips.set(c.name, c);
    dressMeshes(this.body);
    this.body.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh && m.morphTargetDictionary) this.morphs.push(m); });
    if (OPTS.log) console.warn(`[spike3d] rig: raw height ${(box.max.y - box.min.y).toFixed(2)}, clips ${[...this.clips.keys()].join(" ")}, morphs ${this.morphs.map((m) => Object.keys(m.morphTargetDictionary!).join("/")).join(" | ")}`);
  }
  duration(clip: string) { return this.clips.get(clip)?.duration ?? 0; }
  /** skeleton = f(layers): no state survives from the previous call */
  pose(layers: Layer[]) {
    const mx = this.mixer;
    mx.stopAllAction();
    for (const l of layers) {
      if (l.w <= 0) continue;
      const clip = this.clips.get(l.clip);
      if (!clip) throw new Error(`spike3d: no clip "${l.clip}" (have: ${[...this.clips.keys()].join(", ")})`);
      const a = mx.clipAction(clip), d = clip.duration;
      a.reset(); a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true;
      a.setEffectiveTimeScale(1); a.setEffectiveWeight(l.w); a.play();
      a.time = d <= 0 ? 0 : l.loop === false ? Math.min(Math.max(l.t, 0), d) : ((l.t % d) + d) % d;
    }
    mx.update(0);
  }
  /** facial expression: morph targets by name, 0..1 (call after pose(): clips carry their own weight tracks) */
  face(weights: Record<string, number>) {
    for (const m of this.morphs) for (const [n, v] of Object.entries(weights)) {
      const i = m.morphTargetDictionary![n];
      if (i !== undefined) m.morphTargetInfluences![i] = v;
    }
  }
  /** a bone or attachment node by its glTF name (three strips dots: "handslot.r" -> "handslotr") */
  node(name: string) {
    const o = this.body.getObjectByName(name.replace(/\./g, ""));
    if (!o) throw new Error(`spike3d: no node "${name}"`);
    return o;
  }
}

// ---------------- a shot's performance ----------------
/** from frame f on play `clip` (from = start second inside the clip); fade = frames of crossfade from the beat before */
export type Beat = { f: number; clip: string; loop?: boolean; fade?: number; speed?: number; from?: number };
export const beatsAt = (beats: Beat[], f: number): Layer[] => {
  let i = 0; while (i + 1 < beats.length && beats[i + 1].f <= f) i++;
  const t = (b: Beat) => (b.from ?? 0) + ((f - b.f) / 30) * (b.speed ?? 1);
  const cur = beats[i], w = cur.fade && i > 0 ? smooth((f - cur.f) / cur.fade) : 1;
  const out: Layer[] = [];
  if (w < 1) { const p = beats[i - 1]; out.push({ clip: p.clip, t: t(p), w: 1 - w, loop: p.loop }); }
  out.push({ clip: cur.clip, t: t(cur), w, loop: cur.loop });
  return out;
};
