import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn, slideInX } from "./anim";
import { REF_COLORS, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface ArrowProps {
  dir?: "right" | "left" | "up" | "down";
  color?: string;
  x: number;
  y: number;
  startSec: number;
  endSec: number;
  size?: number;
}

const ROTATE_BY_DIR: Record<string, number> = {
  right: 0,
  down: 90,
  left: 180,
  up: 270,
};

export const Arrow: React.FC<ArrowProps> = ({
  dir = "right",
  color = "orange",
  x,
  y,
  startSec,
  endSec,
  size = 155,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { dx, opacity: sOp } = slideInX(frame, fps, startSec, 0.42, dir === "left" ? 110 : -110);
  const { scale, opacity: pOp } = popIn(frame, fps, startSec, 0.35);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 3);
  const rot = ROTATE_BY_DIR[dir] ?? 0;
  const fill = resolveRefColor(color, REF_COLORS.orange);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x) + (dir === "left" || dir === "right" ? dx : 0),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${Math.min(scale, 1.06) * Math.max(ex, 0.01)})`,
        opacity: Math.min(sOp, pOp) * ex,
        filter: "drop-shadow(0 12px 18px rgba(28, 40, 38, 0.25))",
        zIndex: 28,
      }}
    >
      <svg width={size} height={size * 0.68} viewBox="0 0 160 108">
        <path
          d="M10 38 H92 V10 L152 54 L92 98 V70 H10 Z"
          fill={fill}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
