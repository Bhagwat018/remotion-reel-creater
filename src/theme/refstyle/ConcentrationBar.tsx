import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface ConcentrationBarProps {
  title?: string;
  primaryLabel?: string;
  primaryPct?: number;
  secondaryLabel?: string;
  color?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const ConcentrationBar: React.FC<ConcentrationBarProps> = ({
  title = "CLIENT DEPENDENCY",
  primaryLabel = "Top 10 Clients",
  primaryPct = 75,
  secondaryLabel = "Others",
  color = "red",
  x = 0.5,
  y = 0.28,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const grow = Math.min(Math.max((t - startSec - 0.1) / 0.85, 0), 1);

  const fill = resolveRefColor(color, REF_COLORS.red);
  const pct = Math.round(primaryPct * grow);
  const otherPct = Math.max(0, 100 - primaryPct);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 860,
        height: 240,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 22,
        boxShadow: "0 20px 32px rgba(28, 40, 38, 0.22)",
        padding: "24px 36px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 36, color: REF_COLORS.ink }}>{title}</span>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 40, color: fill }}>{`${pct}%+`}</span>
      </div>

      {/* Segmented Bar */}
      <div
        style={{
          width: "100%",
          height: 54,
          backgroundColor: "#E5E2D6",
          borderRadius: 14,
          overflow: "hidden",
          display: "flex",
        }}
      >
        <div
          style={{
            width: `${primaryPct * grow}%`,
            height: "100%",
            backgroundColor: fill,
            borderRadius: "14px 0 0 14px",
          }}
        />
        <div
          style={{
            flex: 1,
            height: "100%",
            backgroundColor: REF_COLORS.pblue,
          }}
        />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: REF_FONT, fontWeight: 700, fontSize: 36 }}>
        <span style={{ color: fill }}>{`${primaryLabel}: ${primaryPct}%+`}</span>
        <span style={{ color: REF_COLORS.navy }}>{`${secondaryLabel}: <${otherPct}%`}</span>
      </div>
    </div>
  );
};
