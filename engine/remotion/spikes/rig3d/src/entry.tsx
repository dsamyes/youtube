// SPIKE entry (scratch): the kit's template entry plus (1) `dress` = rigged glTF characters in the garden and (2) a
// wrapper that holds the render until the models are loaded. No captions (no voice for this test).
// Loading: preload() is async (GLTFLoader + texture decode). The wrapper takes a delayRender handle when it mounts,
// mounts the kit's <Short> only once the models are in memory, and releases the handle in an effect AFTER that
// commit, when <Short> has already taken its own handles (kit + post chain). So `dress`, which the kit calls
// synchronously while it builds the place, always finds the parsed models.
import React, { useEffect, useState } from "react";
import { Composition, registerRoot, continueRender, delayRender } from "remotion";
import { makeShort } from "../../toon/kit";
import { T, camAt, dofAt, placeAt } from "./story";
import { stage } from "./staging";
import { dress } from "./cast3d";
import { preload } from "./rig3d";

const Film = makeShort({ total: T.total, shots: T.shots, xfade: T.xfade, flash: T.flash, cam: camAt, dof: dofAt, place: placeAt, stage, dress });
const Short: React.FC = () => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender("spike3d models", { timeoutInMilliseconds: 120000 }));
  useEffect(() => { preload().then(() => setReady(true)); }, []);
  useEffect(() => { if (ready) continueRender(handle); }, [ready, handle]);
  return ready ? <Film /> : null;
};
registerRoot(() => <Composition id="Short" component={Short} durationInFrames={T.total} fps={30} width={1080} height={1920} />);
