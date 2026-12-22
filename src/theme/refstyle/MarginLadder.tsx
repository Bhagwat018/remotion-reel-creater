import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface MarginStep {
  label: string;
  value: number;
  color?: string;
}

export interface MarginLadderProps {
  title?: string;
  steps: MarginStep[];
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const MarginLadder: React.FC<MarginLadderProps> = ({
  title = "EBITDA MARGIN DROP",
  steps = [],
  x = 0.5,
  y = 0.45,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec || !steps || steps.length === 0) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const maxVal = Math.max(...steps.map((s) => s.value), 1);
  const grow = Math.min(Math.max((t - startSec) / 1.1, 0), 1);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 860,
        height: 440,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "26px 40px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 38, color: REF_COLORS.ink }}>
          {title}
        </div>
        <svg width="48" height="48" viewBox="0 0 48 48">
          <path d="M10 14 L34 34 M34 34 L34 18 M34 34 L18 34" stroke={REF_COLORS.red} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-around", gap: 28, height: 270 }}>
        {steps.map((st, idx) => {
          const stepProgress = Math.min(Math.max((grow * steps.length) - idx * 0.45, 0), 1);
          const barH = Math.max(28, Math.round((st.value / maxVal) * 185 * stepProgress));
          const fill = resolveRefColor(st.color, idx === 0 ? REF_COLORS.navy : idx === 1 ? REF_COLORS.orange : REF_COLORS.red);
          return (
            <div key={idx} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 40, color: fill }}>
                {`${(st.value * stepProgress).toFixed(1)}%`}
              </div>
              <div
                style={{
                  width: "70%",
                  height: barH,
                  backgroundColor: fill,
                  borderRadius: "14px 14px 6px 6px",
                  boxShadow: "8px 0 0 rgba(28,40,38,0.14)",
                }}
              />
              <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 36, color: REF_COLORS.ink }}>
                {st.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
