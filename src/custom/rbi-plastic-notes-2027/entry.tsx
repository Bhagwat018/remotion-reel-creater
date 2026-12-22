import React from "react";
import { Composition, registerRoot } from "remotion";
import { RbiPlasticNotes2027Reel } from "./RbiPlasticNotes2027Reel";

const Root: React.FC = () => (
  <Composition
    id="RbiPlasticNotes2027"
    component={RbiPlasticNotes2027Reel}
    durationInFrames={1233}
    fps={30}
    width={1080}
    height={1920}
  />
);

registerRoot(Root);
