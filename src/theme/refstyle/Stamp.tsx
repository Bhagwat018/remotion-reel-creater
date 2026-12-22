import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { exitFactor, popIn, pulseScale } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface StampProps {
  text: string;
  x: number;
  y: number;
  startSec: number;
  endSec: number;
  tilt?: number;
  color?: string;
  size?: number;
}

export const Stamp: React.FC<StampProps> = ({
  text,
  x,
  y,
  startSec,
  endSec,
  tilt = 5,
  color = "red",
  size = 72,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.36);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const pulse = pulseScale(frame, fps, startSec, 0.035);
  const ink = resolveRefColor(color, REF_COLORS.red);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y),
        transform: `translate(-50%, -50%) rotate(${tilt}deg) scale(${scale * pulse * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        backgroundColor: "rgba(255, 244, 240, 0.94)",
        border: `8px solid ${ink}`,
        borderRadius: 16,
        padding: "18px 52px",
        boxShadow: "0 18px 30px rgba(28, 40, 38, 0.25)",
        zIndex: 32,
      }}
    >
      <div
        style={{
          fontFamily: REF_FONT,
          fontWeight: 800,
          fontSize: size,
          letterSpacing: "0.03em",
          color: ink,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </div>
  );
};
