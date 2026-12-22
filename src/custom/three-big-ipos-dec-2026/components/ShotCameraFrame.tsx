import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SAFE } from "../theme";

export const ShotCameraFrame: React.FC<{
  children: React.ReactNode;
  durationFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
}> = ({ children, durationFrames, zoomFrom = 1.0, zoomTo = 1.03, panX = 0 }) => {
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
    <AbsoluteFill style={{ overflow: "hidden", boxSizing: "border-box" }}>
      <style>{`[data-el], [data-el] * { box-sizing: border-box; }`}</style>
      <div
        style={{
          position: "absolute",
          top: SAFE.topClip,
          left: 0,
          width: SAFE.width,
          height: 1090,
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: SAFE.contentTop - SAFE.topClip,
            left: SAFE.left,
            width: SAFE.contentWidth,
            height: SAFE.contentBottom - SAFE.contentTop,
            transform: `scale(${Math.min(1.035, s)}) translateX(${dx}px)`,
            transformOrigin: "50% 45%",
            boxSizing: "border-box",
          }}
        >
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};
