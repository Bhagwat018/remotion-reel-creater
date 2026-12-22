import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETTE, SAFE } from "../theme";
import { PorcelainShieldCanvas } from "./PorcelainShieldCanvas";

export const VaultShotMotion: React.FC<{
  children: React.ReactNode;
  tint?: string;
  accent?: string;
  driftX?: number;
  scaleEnd?: number;
}> = ({
  children,
  tint = PALETTE.bgPorcelain,
  accent = PALETTE.cerulean,
  driftX = 0,
  scaleEnd = 1.055,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 90], [1.0, scaleEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tx = interpolate(frame, [0, 90], [0, driftX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <PorcelainShieldCanvas tint={tint} accent={accent} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: SAFE.left,
          right: SAFE.right,
          bottom: 0,
          transform: `scale(${scale}) translateX(${tx}px)`,
          transformOrigin: "50% 12%",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
