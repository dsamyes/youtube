// Burned-in captions: the narration as one to three big words at a time, the spoken word lit up.
// Half of a Shorts audience watches with the sound off, and the channels that lead this genre all do this.
// The kit draws them by itself from voice/words.json (entry.tsx passes the words in the story object);
// a film never places text itself. They sit at 68 % of the height: under the action, above the Shorts buttons.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, getInputProps, staticFile, useCurrentFrame } from "remotion";

/** one entry of engine/videos/<id>/voice/words.json (seconds) */
export type Word = { w: string; s: number; e: number; line: number };
type Piece = { t: string; a: number; b: number };
export type Chunk = { a: number; b: number; pieces: Piece[]; chars: number };

/** rows of the picture the captions can cover, as fractions of the height (the frame checker leaves them out) */
export const CAPTION_BAND: [number, number] = [0.615, 0.745];

const MAX_WORDS = 3, MAX_CHARS = 15, FPS = 30;
const show = (w: string) => w.replace(/^["'“‘(]+/, "").replace(/["'”’)]+$/, "").replace(/[,.;:]+$/, "").toUpperCase();
const ends = (w: string) => /[,.;:?!]["'”’)]*$/.test(w);

/** words -> caption chunks: at most three words and fifteen letters, never across a comma, a full stop, a pause
 *  or a script line; each stays up until the next one starts (or half a beat after its last word before a pause) */
export const chunksOf = (words: Word[]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (!cur.length) return;
    const pieces = cur.map((w, i) => ({ t: show(w.w), a: Math.floor(w.s * FPS), b: cur[i + 1] ? Math.floor(cur[i + 1].s * FPS) : 1e9 }));
    out.push({ a: pieces[0].a, b: Math.ceil(cur[cur.length - 1].e * FPS) + 5, pieces, chars: pieces.reduce((n, p) => n + p.t.length + 1, -1) });
    cur = [];
  };
  for (let i = 0; i < words.length; i++) {
    const w = words[i], t = show(w.w);
    if (!t) continue;
    const len = cur.reduce((n, x) => n + show(x.w).length + 1, 0) + t.length;
    if (cur.length && (cur.length >= MAX_WORDS || len > MAX_CHARS)) flush();
    cur.push(w);
    const next = words[i + 1];
    if (!next || ends(w.w) || next.line !== w.line || next.s - w.e > 0.28) flush();
  }
  flush();
  for (let i = 0; i < out.length - 1; i++) if (out[i + 1].a - out[i].b < 12) out[i].b = out[i + 1].a;   // no flicker between chunks
  return out;
};

let font: Promise<unknown> | null = null;
const loadFont = () => (font ??= (async () => {
  const face = new FontFace("ToonCaption", `url(${staticFile("fonts/InterDisplay-Black.otf")})`);
  await face.load();
  (document as unknown as { fonts: { add: (f: FontFace) => void } }).fonts.add(face);
})());

const base: React.CSSProperties = {
  position: "absolute", left: 0, right: 0, top: `${((CAPTION_BAND[0] + CAPTION_BAND[1]) / 2) * 100}%`, textAlign: "center",
  fontFamily: "ToonCaption, Inter, 'DejaVu Sans', sans-serif", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.01em", wordSpacing: "0.14em", whiteSpace: "nowrap",
};

/** the caption of this frame; test stills can switch it off with inputProps `{ captions: false }` */
export const Captions: React.FC<{ chunks: Chunk[] }> = ({ chunks }) => {
  const f = useCurrentFrame();
  const [hold] = useState(() => delayRender("caption font"));
  useEffect(() => { loadFont().then(() => continueRender(hold), () => continueRender(hold)); }, [hold]);
  if ((getInputProps() as { captions?: boolean }).captions === false) return null;
  const c = chunks.find((x) => f >= x.a && f < x.b);
  if (!c) return null;
  const size = c.chars > 12 ? 92 : 108;
  const k = Math.min(1, (f - c.a + 1) / 3), pop = 0.9 + 0.1 * (1 - (1 - k) * (1 - k));   // eases in over three frames
  const line = (front: boolean) => (
    <div style={{ ...base, fontSize: size, transform: `translateY(-50%) scale(${pop})`,
      ...(front ? {} : { WebkitTextStroke: `${Math.round(size * 0.17)}px #0d0d14`, filter: "drop-shadow(0 6px 0 rgba(0,0,0,0.35))" }) }}>
      {c.pieces.map((p, i) => (
        <span key={i} style={{ color: front ? (f >= p.a && f < p.b ? "#ffd92e" : "#ffffff") : "#0d0d14" }}>{i ? " " : ""}{p.t}</span>
      ))}
    </div>
  );
  return <AbsoluteFill style={{ pointerEvents: "none" }}>{line(false)}{line(true)}</AbsoluteFill>;
};
