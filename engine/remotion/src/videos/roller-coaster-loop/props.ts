// This video's own drawings: 2D cards drawn with the kit's Pen and placed with fx(). No letters anywhere (the
// speedometer carries numbers, as an instrument does). Two views of the same coaster: "ride" (the car at the top of
// the loop, close, from the side) and "loop" (the whole teardrop loop over the fairground).
import { Pen, INK, P2, toon, hash } from "../../toon/kit";

const { ellPts, rrect } = toon;
export const RAIL = "#2f4a9a", RAIL_L = "#7fa2f0", SPINE = "#22346e", CAR = "#e8402f", CAR_D = "#b82a22", CAR_L = "#ff8a6e", STEEL = "#c9d2e2", DARK = "#39424f";
export const YELLOW = "#ffd22e", GRASS = "#7cc65a", GRASS_D = "#5aa843", SODA = "#ff9a2e";

// ---------------- ride: the top of the loop, 6 x 1.5 m (1800 x 450), arc of radius 8 m ----------------
const TX = (x: number) => 900 + 300 * x, TY = (y: number) => (0.6 - y) * 300;
const arcPts = (r: number, x0 = -3, x1 = 3): P2[] => { const t: P2[] = []; for (let x = x0; x <= x1 + 1e-6; x += 0.1) t.push([TX(x * (r / 8)), TY(Math.sqrt(r * r - (x * r / 8) ** 2) - 8)]); return t; };
export const fxTrack = (p: Pen) => {
  // ties between the spine (outside, radius 8.4) and the rail (radius 8)
  for (let x = -2.9; x <= 2.91; x += 0.4) {
    const a = Math.asin(x / 8), s = Math.sin(a), c = Math.cos(a);
    const pa: P2 = [TX(8.0 * s), TY(8.0 * c - 8)], pb: P2 = [TX(8.4 * s), TY(8.4 * c - 8)];
    p.stroke([pa, pb], 34); p.stroke([pa, pb], 16, STEEL);
  }
  const sp = arcPts(8.42); p.stroke(sp, 86); p.stroke(sp, 62, SPINE); p.stroke(arcPts(8.47), 12, "#4a66b8");
  const r = arcPts(8.0); p.stroke(r, 56); p.stroke(r, 34, RAIL); p.stroke(arcPts(7.975), 9, RAIL_L);
};

// ---------------- the car from the side, 2.6 x 1.0 m (1040 x 400); local origin = seat floor, the rail at y -0.45 ----------------
const CX = (x: number) => 520 + 400 * x, CY = (y: number) => (0.3 - y) * 400;
export const fxCar = (p: Pen) => {
  // wheel bogies gripping the rail (above and under it)
  for (const x of [-0.72, 0.72]) {
    p.poly(rrect(CX(x - 0.2), CY(-0.22), CX(x + 0.2), CY(-0.62), 14), DARK, 10);
    for (const dx of [-0.11, 0.11]) { p.ell(CX(x + dx), CY(-0.335), 26, 26, "#20242e", 8); p.ell(CX(x + dx), CY(-0.335), 9, 9, STEEL, 0); p.ell(CX(x + dx), CY(-0.57), 15, 15, "#20242e", 7); }
  }
  // the body: a low sled, nose toward +x
  const body: P2[] = [[CX(-1.16), CY(0.15)], [CX(-1.2), CY(-0.05)], [CX(-1.1), CY(-0.27)], [CX(0.95), CY(-0.27)], [CX(1.2), CY(-0.16)], [CX(1.24), CY(0.0)], [CX(1.05), CY(0.13)], [CX(0.8), CY(0.15)]];
  p.poly(body, CAR, 14);
  p.clip(body, () => {
    const g = p.g; g.fillStyle = CAR_D; g.fillRect(0, CY(-0.14), 1040, 200);
    g.fillStyle = "#ffffff"; g.fillRect(0, CY(0.02), 1040, 22);
    g.fillStyle = CAR_L; g.fillRect(0, CY(0.13), 1040, 9);
  });
  p.poly(body, null, 14);
  p.ell(CX(1.08), CY(-0.02), 16, 22, "#ffe98a", 8);
  p.stroke([[CX(0.0), CY(0.13)], [CX(0.0), CY(-0.25)]], 9);
  // coupling to the next car
  p.stroke([[CX(-1.2), CY(-0.12)], [CX(-1.3), CY(-0.12)]], 30); p.stroke([[CX(-1.2), CY(-0.12)], [CX(-1.3), CY(-0.12)]], 14, STEEL);
};
/** seat back with a head rest, behind a rider: 0.66 x 1.2 m (264 x 480), bottom at the seat floor */
export const fxSeat = (p: Pen) => {
  const back = rrect(26, 150, 238, 474, 40);
  p.poly(back, "#7f8cb0", 12);
  p.clip(back, () => { p.g.fillStyle = "#9aa7c8"; p.g.fillRect(56, 150, 152, 330); });
  p.poly(back, null, 12);
  p.poly(rrect(66, 14, 198, 170, 44), "#9aa7c8", 12);
};
/** over-the-shoulder harness in front of a rider: 0.5 x 0.66 m (300 x 396); glint 0..1 brightens the handle */
export const fxHarness = (p: Pen) => {
  for (const s of [-1, 1]) {
    const bar: P2[] = [[150 + s * 96, 10], [150 + s * 100, 150], [150 + s * 70, 290], [150 + s * 34, 350]];
    p.stroke(bar, 46); p.stroke(bar, 26, "#ffb31a"); p.stroke([[150 + s * 100, 30], [150 + s * 103, 140]], 7, "#ffe08a");
  }
  p.poly(rrect(92, 318, 208, 388, 26), DARK, 11);
  p.stroke([[118, 352], [182, 352]], 16, YELLOW);
};
/** an open cup of orange soda with a straw: 0.26 x 0.44 m (260 x 440); the straw's tip is at (196, 20) */
export const fxCup = (p: Pen) => {
  p.stroke([[150, 330], [196, 22]], 26); p.stroke([[150, 330], [196, 22]], 12, "#ff5f7a");
  const cup: P2[] = [[52, 150], [208, 150], [188, 420], [72, 420]];
  p.poly(cup, "#eaf6ff", 0);
  p.clip(cup, () => { const g = p.g; g.fillStyle = SODA; g.fillRect(0, 232, 260, 220); g.fillStyle = "#ffc46b"; g.fillRect(0, 232, 260, 16); for (let i = 0; i < 6; i++) p.dot(84 + 20 * i + 8 * hash(i, 3), 290 + 100 * hash(i, 5), 7, "#ffd9a0"); });
  p.poly(cup, null, 12);
  p.stroke([[78, 180], [84, 260]], 9, "#ffffff");
  p.ell(130, 150, 78, 13, "#f6fbff", 10);
};

// ---------------- the far ground under the top of the loop, 7 x 4.5 m (1400 x 900): the horizon on its top edge ----------------
const tent = (p: Pen, x: number, y: number, s: number, col: string) => {
  const roof: P2[] = [[x - 40 * s, y], [x, y - 44 * s], [x + 40 * s, y]];
  p.poly([[x - 34 * s, y], [x + 34 * s, y], [x + 34 * s, y + 26 * s], [x - 34 * s, y + 26 * s]], "#fff4dc", 4 * s);
  p.poly(roof, col, 4 * s);
  p.clip(roof, () => { for (let i = -1; i <= 1; i++) p.poly([[x + i * 28 * s - 7 * s, y], [x, y - 44 * s], [x + i * 28 * s + 7 * s, y]], "#ffffff", 0); });
  p.poly(roof, null, 4 * s);
  p.stroke([[x, y - 44 * s], [x, y - 58 * s]], 3 * s); p.poly([[x, y - 58 * s], [x + 14 * s, y - 53 * s], [x, y - 48 * s]], YELLOW, 2 * s);
};
const wheel = (p: Pen, x: number, y: number, r: number, ol: number) => {
  p.stroke([[x - 0.55 * r, y + 1.25 * r], [x, y], [x + 0.55 * r, y + 1.25 * r]], ol * 2.2); p.stroke([[x - 0.55 * r, y + 1.25 * r], [x, y], [x + 0.55 * r, y + 1.25 * r]], ol, "#f4f6fb");
  p.ell(x, y, r, r, null, ol * 1.6); p.arc(x, y, r, r, 0, 360, ol * 0.7, "#ff5f7a");
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, q: P2 = [x + r * Math.cos(a), y + r * Math.sin(a)]; p.stroke([[x, y], q], ol * 0.45); p.dot(q[0], q[1], ol * 1.25, [YELLOW, "#46b0e6", "#ff8a2e", "#7cd05a"][i % 4]); p.arc(q[0], q[1], ol * 1.25, ol * 1.25, 0, 360, ol * 0.4); }
  p.dot(x, y, ol * 1.1);
};
const tree = (p: Pen, x: number, y: number, s: number) => { p.stroke([[x, y], [x, y - 14 * s]], 5 * s, "#6b4a2a"); p.ell(x, y - 26 * s, 15 * s, 17 * s, "#3f9a45", 3.5 * s); };
export const fxFar = (p: Pen) => {
  const g = p.g;
  // distant hills on the horizon
  const hills: P2[] = [[0, 70]]; for (let x = 0; x <= 1400; x += 50) hills.push([x, 52 - 26 * Math.sin(x * 0.006 + 1) - 14 * Math.sin(x * 0.017)]); hills.push([1400, 70]);
  p.poly(hills, "#9fc7dc", 0);
  const gr = g.createLinearGradient(0, 60, 0, 900); gr.addColorStop(0, "#b5dfae"); gr.addColorStop(0.3, "#8fd070"); gr.addColorStop(1, GRASS_D);
  g.fillStyle = gr; g.fillRect(0, 60, 1400, 840);
  // fields and paths, smaller toward the horizon
  for (let i = 0; i < 16; i++) { const y = 90 + 46 * i + 3 * i * i * 0.4, x = 1400 * hash(i, 11), w = 120 + 26 * i, h = 14 + 4 * i; p.poly([[x - w, y], [x + w * 0.7, y - h * 0.4], [x + w, y + h], [x - w * 0.8, y + h * 1.3]], i % 3 ? "#a2d96f" : "#d9e58a", 0); }
  p.stroke([[-20, 520], [300, 470], [640, 500], [980, 440], [1420, 470]], 22, "#f0e2b4");
  p.stroke([[640, 500], [700, 700], [660, 920]], 30, "#f0e2b4");
  for (let i = 0; i < 26; i++) tree(p, 1400 * hash(i, 21), 150 + 700 * hash(i, 22) ** 1.3, 0.5 + 1.0 * hash(i, 22) ** 1.3);
  // the fairground, tiny, far below
  wheel(p, 400, 300, 62, 5);
  tent(p, 560, 400, 1.0, "#e8402f"); tent(p, 250, 420, 0.8, "#46b0e6"); tent(p, 830, 350, 0.75, "#ffb52e"); tent(p, 1010, 430, 1.1, "#e8402f"); tent(p, 690, 330, 0.6, "#9b6be0"); tent(p, 1180, 360, 0.7, "#46b0e6");
  for (let i = 0; i < 40; i++) p.dot(180 + 1000 * hash(i, 31), 440 + 60 * hash(i, 32), 3.4, ["#e8402f", "#2f4a9a", "#ffffff", YELLOW][i % 4]);
  // haze toward the horizon
  const hz = g.createLinearGradient(0, 0, 0, 380); hz.addColorStop(0, "rgba(200,226,244,0.85)"); hz.addColorStop(1, "rgba(200,226,244,0)");
  g.fillStyle = hz; g.fillRect(0, 0, 1400, 380);
};

// ---------------- loop: the whole teardrop from the side ----------------
/** the fairground the loop stands on, 6 x 3.6 m (1500 x 900): the ground line at canvas y 300 */
export const fxFair = (p: Pen) => {
  const g = p.g;
  const hills: P2[] = [[0, 310]]; for (let x = 0; x <= 1500; x += 50) hills.push([x, 250 - 30 * Math.sin(x * 0.005 + 2) - 12 * Math.sin(x * 0.013)]); hills.push([1500, 310]);
  p.poly(hills, "#a9d3c0", 0);
  for (let i = 0; i < 9; i++) tree(p, 60 + 170 * i + 60 * hash(i, 3), 304, 1.7 + 0.8 * hash(i, 4));
  wheel(p, 430, 150, 112, 7);
  tent(p, 1150, 300, 1.9, "#e8402f"); tent(p, 985, 304, 1.3, "#46b0e6"); tent(p, 650, 304, 1.4, "#ffb52e");
  const gr = g.createLinearGradient(0, 296, 0, 900); gr.addColorStop(0, "#8fd070"); gr.addColorStop(1, GRASS_D);
  g.fillStyle = gr; g.fillRect(0, 296, 1500, 610);
  p.stroke([[0, 298], [1500, 298]], 7);
  p.stroke([[-20, 470], [400, 430], [800, 470], [1520, 420]], 34, "#f0e2b4");
  for (let i = 0; i < 30; i++) p.ell(1500 * hash(i, 41), 340 + 540 * hash(i, 42), 16, 6, i % 2 ? "#a2d96f" : "#6fba50", 0);
  for (let i = 0; i < 24; i++) { const x = 1500 * hash(i, 51), y = 360 + 480 * hash(i, 52); p.dot(x, y, 5, ["#ffffff", YELLOW, "#ff8fb0"][i % 3]); }
};
/** the track of the loop: pts in canvas pixels (the caller scales the path); supports first, then the tube */
export const fxLoopTrack = (p: Pen, pts: P2[], ground: number, posts: number[]) => {
  for (const i of posts) { const q = pts[i]; p.stroke([q, [q[0], ground]], 20); p.stroke([q, [q[0], ground]], 9, "#f4f6fb"); }
  p.stroke(pts, 34); p.stroke(pts, 19, RAIL); p.stroke(pts, 5, RAIL_L);
};
/** one little car of the train on the wide view, 0.4 x 0.4 m (200 x 200): the rail runs through canvas y 170, the
 *  riders' heads point up the canvas. kind 0 = Gus and his wife, 1 = two other riders, 2 = white ghost */
export const fxMiniCar = (p: Pen, kind: number) => {
  const ghost = kind === 2, ol = 8;
  const heads: [number, string][] = kind === 0 ? [[128, "#ffe2c2"], [70, "#ffe2c2"]] : [[128, "#f5c9a0"], [70, "#c99067"]];
  heads.forEach(([x, col], i) => {
    if (ghost) { p.ell(x, 80, 22, 23, "#ffffff", ol); return; }
    p.ell(x, 80, 22, 23, col, ol);
    if (kind === 0 && i === 0) { p.arc(x, 78, 31, 31, 120, 420, 6); p.arc(x, 78, 25, 25, 200, 250, 6, "#ffffff"); }
    if (kind === 0 && i === 1) p.ell(x, 52, 13, 11, "#6b4a2a", 6);
    if (kind === 1) p.arc(x, 74, 21, 20, 180, 360, 9, i ? "#3b2a20" : "#d98a2e");
    p.dot(x - 7, 80, 3.4); p.dot(x + 9, 80, 3.4);
  });
  const body: P2[] = [[30, 100], [24, 140], [40, 156], [160, 156], [182, 138], [176, 108], [150, 100]];
  p.poly(body, ghost ? "#eaf4ff" : CAR, ol);
  if (!ghost) { p.clip(body, () => { p.g.fillStyle = "#ffffff"; p.g.fillRect(0, 118, 200, 9); }); p.poly(body, null, ol); for (const x of [62, 140]) p.ell(x, 162, 11, 11, "#20242e", 5); }
};
/** a dash of the ghost's straight path, 120 x 40 */
export const fxDash = (p: Pen) => { p.stroke([[16, 20], [104, 20]], 30); p.stroke([[16, 20], [104, 20]], 15, "#ffffff"); };

/** speedometer, 520 x 520: 0 to 40 (miles an hour) over 270 degrees; a = needle 0..1 */
export const fxGauge = (p: Pen, a: number) => {
  const g = p.g;
  p.ell(260, 260, 246, 246, DARK, 14); p.ell(260, 260, 206, 206, "#ffffff", 10);
  p.arc(260, 260, 176, 176, 135, 270, 26, "#ffb0a0");
  g.font = "bold 54px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = INK;
  for (let i = 0; i <= 8; i++) {
    const t = ((135 + i * 33.75) * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t), big = i % 2 === 0;
    p.stroke([[260 + (big ? 170 : 182) * c, 260 + (big ? 170 : 182) * s], [260 + 198 * c, 260 + 198 * s]], big ? 12 : 7);
    if (big) g.fillText(String(i * 5), 260 + 128 * c, 260 + 128 * s);
  }
  const t = ((135 + 270 * a) * Math.PI) / 180, n: [P2, P2] = [[260 - 30 * Math.cos(t), 260 - 30 * Math.sin(t)], [260 + 162 * Math.cos(t), 260 + 162 * Math.sin(t)]];
  p.stroke(n, 24); p.stroke(n, 12, CAR);
  p.dot(260, 260, 26); p.dot(260, 260, 13, STEEL);
};

// ---------------- aside: the hill and the bicycle ----------------
/** the hill, 5 x 5 m (1000 x 1000): the slope falls from (0, 300) to (1000, 660) */
export const hillY = (x: number) => 300 + 0.36 * x + 14 * Math.sin(x * 0.011);
export const fxHill = (p: Pen) => {
  const top: P2[] = []; for (let x = 0; x <= 1000; x += 25) top.push([x, hillY(x)]);
  const pts: P2[] = [...top, [1000, 1000], [0, 1000]];
  const g = p.g, gr = g.createLinearGradient(0, 300, 0, 1000); gr.addColorStop(0, "#96d86a"); gr.addColorStop(1, GRASS_D);
  p.path(pts, true); g.fillStyle = gr; g.fill();
  p.clip(pts, () => {
    for (let i = 0; i < 40; i++) { const x = 1000 * hash(i, 61), y = hillY(x) + 40 + 500 * hash(i, 62); p.ell(x, y, 22, 7, i % 2 ? "#a9e37a" : "#6fba50", 0); }
    for (let i = 0; i < 18; i++) { const x = 1000 * hash(i, 71), y = hillY(x) + 60 + 480 * hash(i, 72); p.dot(x, y, 7, ["#ffffff", YELLOW, "#ff8fb0"][i % 3]); p.dot(x, y, 3, "#ffb52e"); }
  });
  p.stroke(top, 10);
};
/** the bicycle frame without its wheels, 1.7 x 1.1 m (680 x 440); hubs at (130, 330) and (550, 330), saddle at (250, 120) */
export const fxBike = (p: Pen) => {
  const tube = (pts: P2[], w = 16) => { p.stroke(pts, w + 14); p.stroke(pts, w, CAR); };
  tube([[130, 330], [270, 150], [470, 170], [330, 330], [130, 330]]);
  tube([[270, 150], [330, 330]]);
  tube([[470, 170], [550, 330]]);
  tube([[470, 170], [456, 110]], 12);
  p.stroke([[430, 96], [500, 110]], 24); p.stroke([[430, 96], [500, 110]], 10, DARK);
  p.stroke([[262, 150], [252, 124]], 18);
  p.poly([[200, 110], [300, 112], [290, 132], [214, 130]], DARK, 8);
  p.ell(330, 330, 24, 24, STEEL, 8); p.stroke([[330, 330], [352, 372]], 14); p.stroke([[336, 374], [370, 374]], 16);
  p.ell(482, 84, 17, 15, STEEL, 7); p.dot(482, 84, 5);
};
/** a bicycle wheel, 0.68 m (272 x 272) */
export const fxWheel = (p: Pen) => {
  p.ell(136, 136, 118, 118, null, 30); p.arc(136, 136, 118, 118, 0, 360, 13, "#4a5060");
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; p.stroke([[136, 136], [136 + 110 * Math.cos(a), 136 + 110 * Math.sin(a)]], 4, "#8a93a6"); }
  p.dot(136 + 80, 136, 9, YELLOW); p.dot(136, 136, 13);
};
/** speed dashes behind the bicycle, 300 x 200 */
export const fxSpeed = (p: Pen) => { for (const [x, y, w] of [[20, 40, 220], [70, 100, 200], [10, 160, 180]]) { p.stroke([[x, y], [x + w, y]], 22); p.stroke([[x, y], [x + w, y]], 10, "#ffffff"); } };

// ---------------- aside: the living room and the couch ----------------
/** the room, 3.4 x 6 m (850 x 1500): wallpaper down to the skirting at canvas y 930, floor below */
export const fxRoom = (p: Pen) => {
  const g = p.g;
  g.fillStyle = "#f6dcae"; g.fillRect(0, 0, 850, 940);
  for (let x = 20; x < 850; x += 70) { g.fillStyle = "#f0cf98"; g.fillRect(x, 0, 30, 940); }
  g.fillStyle = "#b9763f"; g.fillRect(0, 930, 850, 580);
  for (let i = 0; i < 8; i++) p.stroke([[0, 1000 + i * 70], [850, 1000 + i * 70]], 4, "#9a5c2c");
  g.fillStyle = "#fff4dc"; g.fillRect(0, 900, 850, 34); p.stroke([[0, 900], [850, 900]], 6); p.stroke([[0, 934], [850, 934]], 6);
  // a picture: the loop
  p.poly(rrect(140, 250, 330, 420, 6), "#bfe3fa", 12); p.arc(235, 345, 34, 44, 0, 360, 10, RAIL); p.stroke([[160, 396], [310, 396]], 8, RAIL);
  // a floor lamp
  p.stroke([[700, 930], [700, 470]], 16); p.stroke([[700, 930], [700, 470]], 7, STEEL); p.ell(700, 934, 46, 10, DARK, 8);
  p.poly([[650, 480], [750, 480], [726, 370], [674, 370]], "#ffd98a", 10);
};
/** the couch, 2.2 x 1.3 m (880 x 520): seat top at canvas y 300, floor at 500 */
export const fxCouch = (p: Pen) => {
  const C = "#f08a3c", CD = "#cf6a22", CL = "#ffb06a";
  for (const x of [90, 790]) p.poly(rrect(x - 22, 470, x + 22, 512, 6), "#6b4a2a", 8);
  p.poly(rrect(110, 30, 770, 380, 60), C, 13); p.stroke([[440, 60], [440, 300]], 8, CD);
  p.poly(rrect(100, 292, 780, 400, 34), CL, 12); p.stroke([[440, 300], [440, 392]], 8, CD);
  p.poly(rrect(90, 380, 790, 480, 20), CD, 12);
  for (const x of [30, 730]) p.poly(rrect(x, 200, x + 120, 480, 46), C, 13);
};

// ---------------- garden: the bucket ----------------
/** the bucket cut open, 0.44 x 0.56 m (220 x 280), hanging from its handle at (110, 20); water = 0..1 how full */
export const fxBucket = (p: Pen, water: number) => {
  p.arc(110, 118, 74, 98, 180, 360, 20); p.arc(110, 118, 74, 98, 180, 360, 8, STEEL);
  const body: P2[] = [[30, 112], [190, 112], [168, 262], [52, 262]];
  p.poly(body, "#dfe6f0", 0);
  if (water > 0.02) p.clip(body, () => { const g = p.g, y = 262 - 118 * water; g.fillStyle = "#3aa6ea"; g.fillRect(0, y, 220, 280); g.fillStyle = "#9bd8ff"; g.fillRect(0, y, 220, 10); });
  p.poly(body, null, 13);
  p.stroke([[30, 112], [190, 112]], 18); p.stroke([[30, 112], [190, 112]], 7, STEEL);
  p.stroke([[150, 140], [140, 240]], 8, "#ffffff");
};
/** a lump of water falling, 300 x 360 */
export const fxLump = (p: Pen) => {
  const pts: P2[] = [...ellPts(150, 210, 110, 120, 0, 180), [70, 150], [100, 60], [150, 20], [200, 60], [230, 150]];
  p.poly(pts, "#3aa6ea", 14); p.arc(150, 200, 70, 80, 110, 170, 14, "#c8ecff");
  for (const [x, y] of [[40, 60], [262, 90], [250, 20]]) p.ell(x, y, 16, 22, "#3aa6ea", 8);
};
/** drops running off him, 400 x 300; t = phase 0..1 */
export const fxDrips = (p: Pen, t: number) => {
  for (let i = 0; i < 7; i++) { const u = (t + hash(i, 81)) % 1, x = 40 + 53 * i + 10 * hash(i, 82), y = 20 + 250 * u; p.ell(x, y, 11, 17, "#3aa6ea", 7); }
};
/** scream marks beside a head, 300 x 300: three wedges fanning to the right */
export const fxShout = (p: Pen) => { for (const a of [-0.6, 0, 0.6]) { const c = Math.cos(a), s = Math.sin(a), q: P2[] = [[40 + 60 * c - 16 * s, 150 + 60 * s + 16 * c], [40 + 240 * c, 150 + 240 * s], [40 + 60 * c + 16 * s, 150 + 60 * s - 16 * c]]; p.poly(q, "#ffffff", 12); } };
