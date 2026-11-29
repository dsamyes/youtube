# Parked experiment: rigged 3D characters in the toon kit (2026-11-29)

Not part of production. Nothing here is built, type-checked or rendered by the daily pipeline.

**Question.** Can free (CC0) rigged 3D characters with library motion clips stand in the kit's world, rendered
headless on software WebGL, deterministically and at acceptable cost?

**Answer.** Yes, technically. `sheet.jpg` shows the result: a KayKit "Rogue" (76 clips) and the three.js
"RobotExpressive" (14 clips, 3 face morphs) in the garden, next to the flat Gus card.

- Render cost: no measurable change (a 40-frame full-size chunk: 163 s with the card, 157 s with the rig).
- Pose is a pure function of the frame (`mixer.stopAllAction()`, every clip re-played at an explicit time and
  weight, `mixer.update(0)`); stills repeat byte for byte.
- The kit's ink pass needs three skinning shader includes for skinned meshes (without them it draws bind-pose
  ghost lines); the assets' own PBR materials come out muddy and are swapped for the kit's two-tone Lambert.
- What is missing is not engineering but acting and cast: these rigs have no facial expressions (the flat cast has
  twenty), no rigs of Gus, his wife or the neighbor exist, there is no reach or aim (no IK), and the clips are
  generic game moves. A rig beside a flat card clashes; it would have to be an all-3D cast.

**Effort to make it a supported part of the kit:** about 25 to 32 hours plus designing a cast (ink fix 0.5 h,
rig module and stage API 8-10 h, clip catalogue and docs 5-6 h, a face system 8-12 h, checks 3-4 h).

**Decision for now.** Not adopted. The channel's plateau (every short near 1,200 views whatever the topic) points
at the first second, the length and missing captions rather than at flat characters; format v2 addresses those
first. Revisit when v2's numbers are in.

**To run it again:** copy `src/` to `src/videos/_spike3d/` (and `src/shots.json` to
`engine/videos/_spike3d/shots.json`), copy `assets/` to `public-toon/spike3d/`, then
`node scripts/toon-stills.mjs _spike3d 8,36,60,112 0.5`. Test switches:
`TOON_PROPS='{"spike":{"cast":"card|rig|both","mat":"toon|asis","ink":"patch|raw|off","self":false}}'`.

Assets and their licences (all CC0): see `assets/SOURCES.txt`.
