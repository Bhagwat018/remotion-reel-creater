import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CANVAS_SAFE } from "../theme";

export const BullionCameraShell: React.FC<{
  duration: number;
  zoomTo?: number;
  panX?: number;
  children: React.ReactNode;
}> = ({ duration, zoomTo = 1.045, panX = 0, children }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, Math.max(1, duration)], [1.0, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tx = interpolate(frame, [0, Math.max(1, duration)], [0, panX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: CANVAS_SAFE.stageTop,
          left: CANVAS_SAFE.sidePad,
          width: CANVAS_SAFE.stageWidth,
          height: CANVAS_SAFE.stageBottom - CANVAS_SAFE.stageTop,
          transform: `translateX(${tx}px) scale(${scale})`,
          transformOrigin: "50% 48%",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
