import React from "react";
import { Composition, registerRoot } from "remotion";
import { CanalLockScene } from "./scenes/CanalLockScene";

export const RemotionRoot3D: React.FC = () => {
  return (
    <Composition
      id="CanalLock3D"
      component={CanalLockScene}
      durationInFrames={1116}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

registerRoot(RemotionRoot3D);
