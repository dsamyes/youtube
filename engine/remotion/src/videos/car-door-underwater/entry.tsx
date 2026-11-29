// Entry: registers ONE composition, "Short" (1080x1920, 30 fps, length from shots.json). As the kit's template, plus
// `places`: the empty stage on which both card views of the car are built.
import { Composition, registerRoot } from "remotion";
import { makeShort } from "../../toon/kit";
import { T, camAt, dofAt, placeAt } from "./story";
import { stage } from "./staging";
import { blank } from "./places";
import words from "../../../../videos/car-door-underwater/voice/words.json";   // the narration's words: the kit burns them in as captions

const Short = makeShort({ total: T.total, shots: T.shots, xfade: T.xfade, flash: T.flash, cam: camAt, dof: dofAt, place: placeAt, stage, captions: words, places: { side: blank, inside: blank } });
registerRoot(() => <Composition id="Short" component={Short} durationInFrames={T.total} fps={30} width={1080} height={1920} />);
