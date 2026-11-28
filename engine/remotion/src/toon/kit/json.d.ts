// shots.json is imported by each video's story file (the bundler loads JSON natively)
declare module "*/shots.json" {
  const plan: import("./story").ShotsJson;
  export default plan;
}
// voice/words.json (written by engine/toon/voice.py) is imported by each video's entry.tsx: the kit turns it into captions
declare module "*/words.json" {
  const words: import("./captions").Word[];
  export default words;
}
