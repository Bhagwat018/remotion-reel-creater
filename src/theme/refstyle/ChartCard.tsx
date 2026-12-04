import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_CANVAS, REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface ChartCardProps {
  x?: number;
  y: number;
  w?: number;
  h?: number;
  badge?: string;
  startSec: number;
  endSec: number;
}

export const ChartCard: React.FC<ChartCardProps> = ({
  x = 0.5,
  y,
  w = 880,
  h = 450,
  badge,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.36);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);

  return (
    <div
      style={{
        position: "absolute",
        left: x <= 1.05 ? x * REF_CANVAS.width : resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: w,
        height: h,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 22,
        boxShadow: "0 20px 32px rgba(28, 40, 38, 0.22)",
        overflow: "visible",
        zIndex: 16,
      }}
    >
      {/* Clean horizontal reference gridlines matching reference style */}
      {[0.24, 0.41, 0.59, 0.76].map((f, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: 34,
            right: 34,
            top: `${f * 100}%`,
            height: 2,
            backgroundColor: REF_COLORS.gridLine,
          }}
        />
      ))}

      {/* Optional top-left pill badge (e.g. SILVER chart in ref_12) */}
      {badge && (
        <div
          style={{
            position: "absolute",
            left: 26,
            top: -22,
            backgroundColor: REF_COLORS.silverPillBg,
            color: REF_COLORS.silverPillText,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 38,
            padding: "8px 34px",
            borderRadius: 12,
            boxShadow: "0 10px 18px rgba(28, 40, 38, 0.18)",
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
};
