import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_FONT, resolveFracX, resolveFracY, resolveRefColor, REF_COLORS } from "./tokens";

export interface StickyTagProps {
  text: string;
  fill?: string;
  color?: string;
  x: number;
  y: number;
  startSec: number;
  endSec: number;
  tilt?: number;
  size?: number;
}

export const StickyTag: React.FC<StickyTagProps> = ({
  text,
  fill = "cream",
  color = "ink",
  x,
  y,
  startSec,
  endSec,
  tilt = -2,
  size = 46,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 5);
  const safeSize = Math.max(36, size);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) rotate(${tilt}deg) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        backgroundColor: resolveRefColor(fill, REF_COLORS.cream),
        color: resolveRefColor(color, REF_COLORS.ink),
        fontFamily: REF_FONT,
        fontWeight: 700,
        fontSize: safeSize,
        lineHeight: 1.28,
        padding: "25px 42px",
        borderRadius: 15,
        width: "max-content",
        maxWidth: 880,
        whiteSpace: "pre-line",
        textAlign: "center",
        boxShadow: "0 22px 30px rgba(28, 40, 38, 0.28)",
        zIndex: 20,
      }}
    >
      {text}
    </div>
  );
};
