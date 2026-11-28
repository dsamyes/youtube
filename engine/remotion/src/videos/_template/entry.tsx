// TEMPLATE entry: registers ONE composition, "Short" (1080x1920, 30 fps, length from shots.json). Keep it as it is,
// with both import paths pointing at your video (shots.json in story.ts, voice/words.json here).
import { Composition, registerRoot } from "remotion";
import { makeShort } from "../../toon/kit";
import { T, camAt, dofAt, placeAt } from "./story";
import { stage } from "./staging";
import words from "../../../../videos/_template/voice/words.json";   // the narration's words: the kit burns them in as captions

const Short = makeShort({ total: T.total, shots: T.shots, xfade: T.xfade, flash: T.flash, cam: camAt, dof: dofAt, place: placeAt, stage, captions: words });
registerRoot(() => <Composition id="Short" component={Short} durationInFrames={T.total} fps={30} width={1080} height={1920} />);
