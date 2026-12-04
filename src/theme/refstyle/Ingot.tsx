import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { INGOT_METALS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface IngotProps {
  metal?: "gold" | "silver" | "custom";
  label?: string;
  customColors?: { front: string; top: string; side: string; text: string };
  x: number;
  y: number;
  startSec: number;
  endSec: number;
  scaleFactor?: number;
}

export const Ingot: React.FC<IngotProps> = ({
  metal = "gold",
  label,
  customColors,
  x,
  y,
  startSec,
  endSec,
  scaleFactor = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 5);
  const palette =
    metal === "custom" && customColors
      ? customColors
      : metal === "silver"
        ? INGOT_METALS.silver
        : INGOT_METALS.gold;

  const textLabel = label ?? (metal === "silver" ? "SILVER" : "GOLD");

  // Exact trapezoidal prism proportions observed from reference frames (width 390, height 200)
  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * scaleFactor * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        filter: "drop-shadow(0 20px 22px rgba(28, 40, 38, 0.25))",
        zIndex: 18,
      }}
    >
      <svg width={380} height={195} viewBox="0 0 380 195" style={{ overflow: "visible" }}>
        {/* Top bright bevel face */}
        <polygon points="62,12 362,12 316,66 16,66" fill={palette.top} />
        {/* Right shaded bevel face */}
        <polygon points="316,66 362,12 372,134 328,186" fill={palette.side} />
        {/* Front trapezoidal face */}
        <polygon points="16,66 316,66 328,186 2,186" fill={palette.front} />
        {/* Centered metal stamp text */}
        <text
          x="166"
          y="140"
          textAnchor="middle"
          fontFamily={REF_FONT}
          fontWeight={800}
          fontSize={44}
          letterSpacing="1"
          fill={palette.text}
        >
          {textLabel}
        </text>
      </svg>
    </div>
  );
};
