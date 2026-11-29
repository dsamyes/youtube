// This video's own drawings: 2D cards drawn with the kit's Pen and placed with fx(). No letters anywhere (the gauge
// carries numbers, as an instrument does). Two views of the same small yellow car: "side" (the driver's door from
// outside) and "inside" (the car cut open, seen from the front).
import { Pen, INK, P2, toon, hash, PROPS } from "../../toon/kit";

const { ellPts, rrect, curve, mix } = toon;
export const CAR = "#ffcf3f", CAR_D = "#e6a41e", CAR_L = "#ffe994", STEEL = "#c9d2e2", GLASS = "#c6e8fa", TYRE = "#2a2d38";
export const SEA_T = "#46b0e6", SEA_B = "#1b5fb0", YELLOW = "#ffd22e", RED = "#e8452f";

// ---------------- the sea (both views) ----------------
/** wave line of the surface: canvas y at canvas x (360 px per metre, base line on y = 30) */
const wave = (x: number) => 30 + 9 * Math.sin(x * 0.024) + 4 * Math.sin(x * 0.057 + 1);
const waveTop = (w: number): P2[] => { const t: P2[] = []; for (let x = 0; x <= w; x += 20) t.push([x, wave(x)]); return t; };
/** the body of the sea behind the car, 1800 x 1296 (5 x 3.6 m): opaque, lighter at the top */
export const fxSea = (p: Pen) => {
  const g = p.g, top = waveTop(1800);
  p.clip([...top, [1800, 1296], [0, 1296]], () => {
    const gr = g.createLinearGradient(0, 0, 0, 1296); gr.addColorStop(0, SEA_T); gr.addColorStop(0.6, SEA_B); gr.addColorStop(1, "#164c94");
    g.fillStyle = gr; g.fillRect(0, 0, 1800, 1296);
    for (let i = 0; i < 7; i++) { const x = 120 + i * 260; p.poly([[x, 20], [x + 70, 20], [x - 60, 620], [x - 150, 620]], "rgba(255,255,255,0.07)", 0); }
  });
};
/** the water in front of the car (side view), 1800 x 900 (5 x 2.5 m): see-through blue with the surface line */
export const fxVeil = (p: Pen) => {
  const g = p.g, top = waveTop(1800);
  p.clip([...top, [1800, 900], [0, 900]], () => { g.fillStyle = "rgba(60,150,235,0.1)"; g.fillRect(0, 0, 1800, 900); g.fillStyle = "rgba(200,240,255,0.3)"; g.fillRect(0, 0, 1800, 60); });
  p.stroke(top, 16); p.stroke(top, 8, "#f2fbff");
};
/** the sandy sea bed, 1500 x 480 (5 x 1.6 m) */
export const fxBed = (p: Pen) => {
  const top: P2[] = []; for (let x = 0; x <= 1500; x += 25) top.push([x, 22 + 7 * Math.sin(x * 0.02)]);
  const pts: P2[] = [...top, [1500, 480], [0, 480]];
  p.poly(pts, "#e3cb8b", 0);
  p.clip(pts, () => { for (let i = 0; i < 60; i++) p.ell(1500 * hash(i, 71), 50 + 420 * hash(i, 72), 9 + 8 * hash(i, 73), 5, i % 3 ? "#c9ae6c" : "#f2e2b0", 0); });
  p.stroke(top, 9);
  const s: P2[] = []; for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 13 : 32; s.push([1180 + r * Math.cos(a), 74 + r * 0.8 * Math.sin(a)]); }
  p.poly(s, "#f08a5a", 6);
};
/** a bubble, 120 x 120 */
export const fxBubble = (p: Pen) => { p.ell(60, 60, 44, 44, "rgba(226,244,255,0.75)", 8); p.arc(60, 60, 28, 28, 200, 260, 7, "#ffffff"); };
/** strain marks, 300 x 200 */
export const fxStrain = (p: Pen) => { for (const [a, b] of [[[60, 150], [30, 70]], [[150, 130], [150, 40]], [[240, 150], [270, 70]]] as [P2, P2][]) { p.stroke([a, b], 22); p.stroke([a, b], 10, "#ffffff"); } };
/** a small fish swimming to screen right, 260 x 160; t = tail phase -1..1 */
export const fxFish = (p: Pen, t: number) => {
  p.poly([[70, 80], [14, 30 + 14 * t], [30, 80], [14, 130 + 14 * t]], "#ffb52e", 9);
  const body = ellPts(140, 80, 86, 50);
  p.poly(body, "#ffb52e", 10); p.clip(body, () => { p.g.fillStyle = "#ffffff"; p.g.fillRect(118, 0, 26, 160); }); p.poly(body, null, 10);
  p.dot(190, 68, 13, "#ffffff"); p.dot(193, 68, 7); p.stroke([[196, 98], [214, 96]], 6);
};

/** tint everything already drawn below canvas line y as if seen through sea water */
const under = (p: Pen, y: number, w: number, h: number) => { const g = p.g; g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(26,120,226,0.45)"; g.fillRect(0, y, w, h - y); g.restore(); };

// ---------------- side view: the car from outside, 2000 x 1300 (3.6 x 2.34 m) ----------------
const PX = 2000 / 3.6, X = (x: number) => (x + 1.8) * PX, Y = (y: number) => (1.34 - y) * PX;
/** wet = true: everything below the window sill is tinted, as seen through the water */
export const fxCarSide = (p: Pen, wet = true) => {
  const g = p.g;
  p.poly(rrect(X(-0.8), Y(-0.4), X(0.82), Y(-0.74), 20), "#4a5060", 12);
  for (const x of [-1.05, 1.08]) { p.ell(X(x), Y(-0.68), 0.32 * PX, 0.32 * PX, TYRE, 14); p.ell(X(x), Y(-0.68), 0.14 * PX, 0.14 * PX, STEEL, 8); }
  const cab: P2[] = [[X(-1.25), Y(0.3)], ...curve([X(-1.25), Y(0.3)], [X(-1.1), Y(1.3)], [X(-0.55), Y(1.3)], 10), [X(0.5), Y(1.3)], ...curve([X(0.5), Y(1.3)], [X(0.9), Y(1.28)], [X(1.2), Y(0.3)], 10)];
  p.poly(cab, CAR, 14);
  p.stroke([[X(-0.5), Y(1.25)], [X(0.45), Y(1.25)]], 10, CAR_L);
  const body = rrect(X(-1.72), Y(0.38), X(1.72), Y(-0.55), 80);
  p.poly(body, CAR, 14);
  p.clip(body, () => { g.fillStyle = CAR_D; g.fillRect(0, Y(-0.28), 2000, 400); g.fillStyle = CAR_L; g.fillRect(0, Y(0.32), 2000, 12); });
  p.poly(body, null, 14);
  const win: P2[] = [[X(-0.5), Y(0.38)], [X(-0.5), Y(1.0)], ...curve([X(-0.5), Y(1.0)], [X(-0.5), Y(1.16)], [X(-0.34), Y(1.16)], 6), [X(0.34), Y(1.16)], ...curve([X(0.34), Y(1.16)], [X(0.5), Y(1.16)], [X(0.5), Y(1.0)], 6), [X(0.5), Y(0.38)]];
  g.save(); g.globalCompositeOperation = "destination-out"; p.path(win, true); g.fillStyle = "#000"; g.fill(); g.restore();
  p.poly(win, null, 16);
  p.poly([[X(-1.06), Y(0.42)], [X(-0.96), Y(0.98)], [X(-0.8), Y(1.14)], [X(-0.64), Y(1.14)], [X(-0.64), Y(0.42)]], GLASS, 10);
  p.poly([[X(0.64), Y(0.42)], [X(0.64), Y(1.14)], [X(0.8), Y(1.1)], [X(1.04), Y(0.42)]], GLASS, 10);
  p.stroke([[X(-0.92), Y(0.6)], [X(-0.78), Y(0.95)]], 9, "#ffffff"); p.stroke([[X(0.72), Y(0.6)], [X(0.8), Y(0.9)]], 9, "#ffffff");
  p.stroke([[X(-0.44), Y(1.0)], [X(-0.36), Y(1.1)]], 8, "#ffffff"); p.stroke([[X(-0.44), Y(0.86)], [X(-0.28), Y(1.1)]], 6, "#ffffff");
  p.stroke([[X(-0.57), Y(0.36)], [X(-0.57), Y(-0.42)], [X(-0.5), Y(-0.48)], [X(0.5), Y(-0.48)], [X(0.57), Y(-0.42)], [X(0.57), Y(0.36)]], 8);
  p.poly(rrect(X(0.24), Y(0.22), X(0.46), Y(0.12), 10), STEEL, 9);
  p.poly(ellPts(X(0.6), Y(0.47), 46, 34), CAR, 10);
  p.ell(X(1.66), Y(0.12), 22, 38, "#ffe98a", 9); p.poly(rrect(X(-1.72), Y(0.2), X(-1.66), Y(0.02), 6), RED, 8);
  if (wet) under(p, Y(0.37), 2000, 1300);
};
/** a black grand piano from the side, 900 x 760 (1.5 x 1.27 m), its legs on the bottom edge */
export const fxPiano = (p: Pen) => {
  const B = "#25252e", B2 = "#3d3d4a";
  for (const x of [130, 480, 800]) { p.poly([[x - 24, 470], [x + 24, 470], [x + 14, 730], [x - 14, 730]], B, 11); p.ell(x, 742, 20, 12, "#b08a3c", 7); }
  p.poly([[300, 470], [330, 470], [326, 640], [304, 640]], B, 9); p.poly(rrect(270, 636, 360, 660, 8), "#b08a3c", 8);
  p.poly([[250, 322], [850, 322], [800, 96], [352, 150]], B2, 12); p.stroke([[330, 300], [790, 130]], 8, "#5a5a6a");
  p.stroke([[640, 326], [700, 150]], 12); p.stroke([[640, 326], [700, 150]], 5, "#b08a3c");
  const body: P2[] = [[50, 330], [820, 330], ...curve([820, 330], [880, 340], [870, 420], 6), ...curve([870, 420], [860, 474], [800, 474], 6), [50, 474]];
  p.poly(body, B, 13); p.stroke([[80, 352], [820, 352]], 8, "#55556a");
  p.poly([[40, 386], [236, 386], [236, 430], [40, 430]], "#ffffff", 9);
  for (let i = 1; i < 9; i++) p.stroke([[40 + i * 22, 388], [40 + i * 22, 428]], 4);
  for (const i of [1, 2, 4, 5, 6, 8]) p.poly([[32 + i * 22, 386], [46 + i * 22, 386], [46 + i * 22, 412], [32 + i * 22, 412]], INK, 0);
  p.poly([[110, 330], [230, 330], [222, 250], [118, 250]], "#f4ecd2", 9);
  for (const y of [272, 292, 310]) p.stroke([[134, y], [208, y]], 4);
  under(p, 0, 900, 760);
};
/** kitchen scale with a cube of water, 500 x 640 (0.6 x 0.768 m), standing on the bottom edge. k 0..1: the cube
 *  has come down on the tray and the needle has swung round */
export const fxScale = (p: Pen, k: number) => {
  const sq = 12 * k, tray = 420 + sq, drop = (1 - k) * 110;
  p.poly(rrect(110, 470 + sq, 390, 632, 26), RED, 12);
  p.ell(250, 556 + sq * 0.5, 62, 62, "#ffffff", 10);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; p.stroke([[250 + 46 * Math.cos(a), 556 + sq * 0.5 + 46 * Math.sin(a)], [250 + 56 * Math.cos(a), 556 + sq * 0.5 + 56 * Math.sin(a)]], 5); }
  const a = -Math.PI / 2 + k * 4.4; p.stroke([[250, 556 + sq * 0.5], [250 + 48 * Math.cos(a), 556 + sq * 0.5 + 48 * Math.sin(a)]], 9, RED); p.dot(250, 556 + sq * 0.5, 9);
  p.poly([[60, tray], [440, tray], [410, tray + 46], [90, tray + 46]], STEEL, 12);
  const w = 150 + 14 * k, h = 300 - 26 * k, y1 = tray - drop, cube = rrect(250 - w, y1 - h, 250 + w, y1, 30);
  p.poly(cube, "#5cbcf2", 13);
  p.clip(cube, () => { p.g.fillStyle = "#9bdcff"; p.g.fillRect(0, y1 - h, 500, 46); p.stroke([[250 - w + 36, y1 - h + 80], [250 - w + 36, y1 - 60]], 16, "#c9efff"); for (const [x, y, r] of [[300, y1 - 90, 14], [340, y1 - 170, 9], [210, y1 - 60, 10]] as const) p.ell(x, y, r, r, "#c9efff", 5); });
  p.poly(cube, null, 13);
};
/** round gauge, 520 x 520; a 0..1 = the needle from 0 to 500 (numbers on the dial, as on an instrument) */
export const fxGauge = (p: Pen, a: number) => {
  const g = p.g;
  p.ell(260, 260, 246, 246, "#39424f", 14); p.ell(260, 260, 206, 206, "#ffffff", 10);
  p.arc(260, 260, 176, 176, 12, 45, 26, RED);
  g.font = "bold 46px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = INK;
  for (let i = 0; i <= 5; i++) {
    const t = ((135 + i * 54) * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t);
    p.stroke([[260 + 176 * c, 260 + 176 * s], [260 + 198 * c, 260 + 198 * s]], 10);
    g.fillText(String(i * 100), 260 + 132 * c, 260 + 132 * s);
  }
  const t = ((135 + 270 * a) * Math.PI) / 180;
  p.stroke([[260 - 30 * Math.cos(t), 260 - 30 * Math.sin(t)], [260 + 160 * Math.cos(t), 260 + 160 * Math.sin(t)]], 22); p.stroke([[260 - 30 * Math.cos(t), 260 - 30 * Math.sin(t)], [260 + 160 * Math.cos(t), 260 + 160 * Math.sin(t)]], 11, RED);
  p.dot(260, 260, 24); p.dot(260, 260, 12, STEEL);
};
/** dashed level line with a marker, 700 x 110 (the line on y = 70) */
export const fxLevel = (p: Pen) => {
  for (let x = 110; x < 690; x += 84) { p.stroke([[x, 70], [x + 48, 70]], 34); p.stroke([[x, 70], [x + 48, 70]], 17, "#ffffff"); }
  p.poly([[14, 22], [86, 70], [14, 104]], YELLOW, 10);
};
/** big red cross, 600 x 600 */
export const fxCross = (p: Pen) => { for (const s of [[[90, 90], [510, 510]], [[510, 90], [90, 510]]] as [P2, P2][]) p.stroke(s, 124); for (const s of [[[90, 90], [510, 510]], [[510, 90], [90, 510]]] as [P2, P2][]) p.stroke(s, 88, RED); };
/** stopwatch, 420 x 480; a = angle of the hand in turns */
export const fxWatch = (p: Pen, a: number) => {
  p.poly(rrect(182, 16, 238, 80, 10), STEEL, 10); p.stroke([[300, 96], [334, 62]], 30); p.stroke([[300, 96], [334, 62]], 14, STEEL);
  p.ell(210, 270, 186, 186, STEEL, 13); p.ell(210, 270, 150, 150, "#ffffff", 9);
  for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; p.stroke([[210 + 124 * Math.cos(t), 270 + 124 * Math.sin(t)], [210 + 142 * Math.cos(t), 270 + 142 * Math.sin(t)]], i % 3 ? 5 : 10); }
  const t = a * Math.PI * 2 - Math.PI / 2; p.stroke([[210, 270], [210 + 122 * Math.cos(t), 270 + 122 * Math.sin(t)]], 12, RED); p.dot(210, 270, 15);
};
/** beach umbrella, 600 x 820 (1.5 x 2.05 m), the pole's foot on the bottom edge */
export const fxUmbrella = (p: Pen) => {
  p.stroke([[300, 812], [300, 150]], 26); p.stroke([[300, 808], [300, 150]], 12, "#f4e9cf");
  const top: P2[] = [[20, 260], ...curve([20, 260], [300, -150], [580, 260], 16)];
  p.poly(top, "#ffffff", 13);
  p.clip(top, () => { for (const [a, b] of [[20, 130], [240, 360], [470, 580]] as const) p.poly([[a, 262], [b, 262], [300 + (b - 300) * 0.25, 20], [300 + (a - 300) * 0.25, 20]], RED, 0); });
  p.poly(top, null, 13); p.dot(300, 52, 16, YELLOW);
};
/** a gull standing, 240 x 220 (feet on the bottom edge), looking to screen left */
export const fxGull = (p: Pen) => {
  p.stroke([[110, 150], [104, 212]], 7, "#f0a030"); p.stroke([[136, 150], [140, 212]], 7, "#f0a030");
  p.poly([[60, 110], ...curve([60, 110], [120, 40], [200, 100], 8), [232, 96], ...curve([232, 96], [150, 180], [60, 110], 8)], "#ffffff", 9);
  p.poly([[120, 104], [214, 100], [150, 140]], "#aab4c4", 7);
  p.ell(66, 70, 34, 32, "#ffffff", 9); p.poly([[36, 66], [4, 78], [38, 84]], "#f0a030", 7); p.dot(58, 62, 6);
};
/** a bucket floating, 220 x 200 */
export const fxBucket = (p: Pen) => { p.arc(110, 70, 70, 60, 180, 360, 9); p.poly([[30, 70], [190, 70], [168, 190], [52, 190]], "#3f8cf0", 11); p.stroke([[44, 96], [176, 96]], 8, "#9cc6ff"); };

// ---------------- inside view: the car cut open, from the front ----------------
// back card 1500 x 1500 = 2.4 x 2.4 m centred on (0, 0.15); front card 1500 x 1000 = 2.4 x 1.6 m centred on (0, -0.35)
const QX = 625, X2 = (x: number) => (x + 1.2) * QX, Y2 = (y: number) => (1.35 - y) * QX, Y3 = (y: number) => (0.45 - y) * QX;
/** shell, cabin wall, rear window, seats. deep 0..1 = how blue the rear window is (the sea over the roof) */
export const fxCabin = (p: Pen, deep: number) => {
  const g = p.g;
  const outer: P2[] = [[X2(-0.75), Y2(-0.55)], [X2(-0.75), Y2(1.3)], [X2(0.68), Y2(1.3)], ...curve([X2(0.68), Y2(1.3)], [X2(0.87), Y2(1.3)], [X2(0.87), Y2(1.1)], 6), [X2(0.87), Y2(-0.55)]];
  p.poly(outer, CAR, 14);
  const inner: P2[] = [[X2(-0.75), Y2(-0.5)], [X2(-0.75), Y2(1.2)], [X2(0.6), Y2(1.2)], ...curve([X2(0.6), Y2(1.2)], [X2(0.75), Y2(1.2)], [X2(0.75), Y2(1.05)], 6), [X2(0.75), Y2(-0.5)]];
  p.poly(inner, "#f1e4c6", 10);
  p.poly([[X2(-0.52), Y2(0.5)], [X2(-0.44), Y2(1.08)], [X2(0.44), Y2(1.08)], [X2(0.52), Y2(0.5)]], mix("#bfe4fb", "#2f86d2", deep), 10);
  for (const s of [-1, 1]) {
    p.poly(rrect(X2(s * 0.37 - 0.25), Y2(0.74), X2(s * 0.37 + 0.25), Y2(-0.3), 40), "#5f7391", 11);
    p.poly(rrect(X2(s * 0.37 - 0.15), Y2(1.02), X2(s * 0.37 + 0.15), Y2(0.8), 30), "#5f7391", 10);
    p.stroke([[X2(s * 0.37 - 0.17), Y2(0.62)], [X2(s * 0.37 - 0.17), Y2(0.1)]], 9, "#7d91ae");
  }
  // the passenger window is an opening: its glass is a card of its own
  g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.fillRect(X2(0.752), Y2(1.06), 200, Y2(0.36) - Y2(1.06)); g.restore();
  p.stroke([[X2(0.862), Y2(1.06)], [X2(0.862), Y2(0.36)]], 16); p.stroke([[X2(0.862), Y2(1.06)], [X2(0.862), Y2(0.36)]], 6, CAR);
  p.stroke([[X2(0.75), Y2(1.06)], [X2(0.875), Y2(1.06)]], 12); p.stroke([[X2(0.75), Y2(0.36)], [X2(0.875), Y2(0.36)]], 12);
  // the driver's side is open too (the door is a card): close the roof end
  p.stroke([[X2(-0.75), Y2(1.3)], [X2(-0.75), Y2(1.2)]], 14);
};
/** the driver's door in section, 200 x 1150 (0.32 x 1.84 m, world y 1.22 .. -0.62): glass above, the door below */
export const fxDoor = (p: Pen) => {
  const y = (v: number) => (1.22 - v) * QX;
  p.poly(rrect(88, y(1.2), 112, y(0.3), 8), GLASS, 9);
  p.poly(rrect(62, y(0.36), 138, y(-0.55), 14), CAR, 12); p.stroke([[120, y(0.26)], [120, y(-0.44)]], 9, CAR_D);
  p.poly(rrect(132, y(0.2), 160, y(0.06), 8), "#39424f", 8);
};
/** the passenger window's glass, 60 x 500 (0.096 x 0.8 m) */
export const fxGlass = (p: Pen) => p.poly(rrect(18, 8, 42, 492, 8), GLASS, 9);
/** front of the car below the cut: dashboard, steering wheel, the passenger door's lower half, bumper, wheels */
export const fxDash = (p: Pen) => {
  for (const s of [-1, 1]) p.poly(rrect(X2(s * 0.66 - 0.15), Y3(-0.4), X2(s * 0.66 + 0.15), Y3(-1.0), 30), TYRE, 12);
  p.poly(rrect(X2(0.75), Y3(0.36), X2(0.87), Y3(-0.55), 14), CAR, 12);
  p.poly(rrect(X2(0.71), Y3(0.2), X2(0.76), Y3(0.1), 6), "#39424f", 7);
  const bump = rrect(X2(-0.87), Y3(-0.22), X2(0.87), Y3(-0.66), 50);
  p.poly(bump, CAR, 13); p.clip(bump, () => { p.g.fillStyle = CAR_D; p.g.fillRect(0, Y3(-0.5), 1500, 200); }); p.poly(bump, null, 13);
  for (const s of [-1, 1]) { p.ell(X2(s * 0.6), Y3(-0.4), 58, 58, "#ffe98a", 10); p.arc(X2(s * 0.6) - 10, Y3(-0.4) - 10, 26, 26, 190, 260, 7, "#ffffff"); }
  p.poly(rrect(X2(-0.3), Y3(-0.34), X2(0.3), Y3(-0.48), 14), "#39424f", 9);
  for (let i = -2; i <= 2; i++) p.stroke([[X2(i * 0.1), Y3(-0.36)], [X2(i * 0.1), Y3(-0.46)]], 6, STEEL);
  const dash: P2[] = [[X2(-0.75), Y3(-0.24)], [X2(-0.75), Y3(-0.02)], ...curve([X2(-0.75), Y3(-0.02)], [X2(0), Y3(0.06)], [X2(0.75), Y3(-0.02)], 12), [X2(0.75), Y3(-0.24)]];
  p.poly(dash, "#39424f", 12); p.stroke([[X2(-0.66), Y3(-0.06)], [X2(0.66), Y3(-0.06)]], 8, "#566273");
  const ring = ellPts(X2(-0.36), Y3(0.02), 130, 96);
  p.stroke([...ring, ring[0]], 44); p.stroke([...ring, ring[0]], 22, "#566273");
  p.stroke([[X2(-0.36), Y3(0.02)], [X2(-0.36), Y3(-0.12)]], 26); p.dot(X2(-0.36), Y3(0.02), 30);
};
/** water inside the cabin, 900 x 780 (1.5 x 1.3 m, world y 1.25 .. -0.05); lv = level in metres */
export const fxFlood = (p: Pen, lv: number) => {
  const y = (1.25 - lv) * 600, top: P2[] = []; for (let x = 0; x <= 900; x += 30) top.push([x, y + 6 * Math.sin(x * 0.03 + lv * 9)]);
  p.clip([...top, [900, 780], [0, 780]], () => { p.g.fillStyle = "rgba(34,128,214,0.42)"; p.g.fillRect(0, 0, 900, 780); });
  if (lv < 1.17) { p.stroke(top, 12); p.stroke(top, 6, "#f2fbff"); }
};

/** the wife's magazine (hand prop): held at its lower edge */
PROPS.mag = (p, hx, hy, _side, u) => {
  const w = 52 * u, h = 76 * u;
  p.poly([[hx - w, hy - h], [hx + w, hy - h - 6 * u], [hx + w, hy + 8 * u], [hx - w, hy + 14 * u]], "#ea5d9c", 9 * u);
  p.stroke([[hx, hy - h - 2 * u], [hx, hy + 10 * u]], 6 * u); p.ell(hx + 42 * u, hy - 44 * u, 14 * u, 14 * u, YELLOW, 5 * u); p.stroke([[hx - 40 * u, hy - 54 * u], [hx - 12 * u, hy - 55 * u]], 7 * u, "#ffffff"); p.stroke([[hx - 40 * u, hy - 34 * u], [hx - 12 * u, hy - 35 * u]], 7 * u, "#ffffff");
  return [hx, hy - h];
};
