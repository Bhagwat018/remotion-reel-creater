import React from "react";
import { Composition, registerRoot } from "remotion";
import { SwpVsSipSalaryReel } from "./SwpVsSipSalaryReel";

const SwpRoot: React.FC = () => (
  <Composition
    id="SwpVsSipSalaryReel"
    component={SwpVsSipSalaryReel}
    durationInFrames={1466}
    fps={30}
    width={1080}
    height={1920}
  />
);

registerRoot(SwpRoot);
