import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SAFE } from "../theme";

export const BanknoteShotFrame: React.FC<{
  children: React.ReactNode;
  durFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
}> = ({
  children,
  durFrames,
  zoomFrom = 1.0,
  zoomTo = 1.06,
  panX = 0,
  panY = -10,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, Math.max(1, durFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - progress, 2);
  const scale = interpolate(eased, [0, 1], [zoomFrom, zoomTo]);
  const tx = interpolate(eased, [0, 1], [0, panX]);
  const ty = interpolate(eased, [0, 1], [0, panY]);

  return (
    <AbsoluteFill data-el="BanknoteShotFrame">
      <div
        style={{
          position: "absolute",
          top: SAFE.contentTop,
          left: SAFE.left,
          width: SAFE.contentWidth,
          height: SAFE.contentBottom - SAFE.contentTop,
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
          transformOrigin: "50% 48%",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
