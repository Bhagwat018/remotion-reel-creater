import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SAFE } from "../theme";

export const CivicShotTransition: React.FC<{
  children: React.ReactNode;
  durationFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
}> = ({ children, durationFrames, zoomFrom = 1.0, zoomTo = 1.05, panX = 0 }) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, Math.max(30, durationFrames)], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dx = interpolate(frame, [0, Math.max(30, durationFrames)], [0, panX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: SAFE.contentTop,
          left: SAFE.left,
          width: SAFE.contentWidth,
          height: SAFE.contentBottom - SAFE.contentTop,
          transform: `scale(${s}) translateX(${dx}px)`,
          transformOrigin: "50% 50%",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
