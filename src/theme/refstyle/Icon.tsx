import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, resolveFracX, resolveFracY } from "./tokens";

export interface IconProps {
  kind: "x" | "check";
  x: number;
  y: number;
  startSec: number;
  endSec: number;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({
  kind = "check",
  x,
  y,
  startSec,
  endSec,
  size = 104,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const bg = kind === "x" ? REF_COLORS.red : REF_COLORS.green;

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        filter: "drop-shadow(0 14px 20px rgba(28, 40, 38, 0.24))",
        zIndex: 22,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill={bg} />
        {kind === "x" ? (
          <path
            d="M33 33 L67 67 M67 33 L33 67"
            stroke={REF_COLORS.offwhite}
            strokeWidth="12"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M28 52 L43 67 L73 35"
            fill="none"
            stroke={REF_COLORS.offwhite}
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </div>
  );
};
