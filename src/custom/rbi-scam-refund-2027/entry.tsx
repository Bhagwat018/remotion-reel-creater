import { Composition, registerRoot } from "remotion";
import { RbiScamRefund2027Reel } from "./RbiScamRefund2027Reel";

const RbiScamRoot = () => (
  <Composition
    id="RbiScamRefund2027"
    component={RbiScamRefund2027Reel}
    durationInFrames={1290}
    fps={30}
    width={1080}
    height={1920}
  />
);

registerRoot(RbiScamRoot);
