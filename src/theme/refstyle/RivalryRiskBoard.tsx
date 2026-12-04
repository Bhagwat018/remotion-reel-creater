import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface RivalryRiskBoardProps {
  title?: string;
  challenger?: string;
  rivals?: string[];
  chipLabel?: string;
  chipStatus?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const RivalryRiskBoard: React.FC<RivalryRiskBoardProps> = ({
  title = "GIANTS SE TAKKAR + CHIP IMPORT",
  challenger = "AIRPRO",
  rivals = ["CISCO", "TP-LINK"],
  chipLabel = "SEMICONDUCTOR CHIPS",
  chipStatus = "IMPORTED!",
  x = 0.5,
  y = 0.38,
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
  const vsScale = 1 + 0.08 * Math.sin(frame * 0.25);
  const arrowPhase = (frame * 3) % 36;

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 460,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "24px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 32, color: REF_COLORS.ink }}>
          {title}
        </span>
        <span
          style={{
            backgroundColor: REF_COLORS.ppink,
            color: REF_COLORS.red,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 28,
            padding: "6px 16px",
            borderRadius: 10,
          }}
        >
          2 RED FLAGS
        </span>
      </div>

      {/* Arena: Challenger vs Global Giants */}
      <div
        style={{
          backgroundColor: "#EFECE0",
          borderRadius: 18,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* Airpro Pod */}
        <div
          style={{
            flex: 1,
            backgroundColor: REF_COLORS.pyellow,
            borderRadius: 14,
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          }}
        >
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 36, color: REF_COLORS.ink }}>
            {challenger}
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: "#57554E" }}>
            SME CHALLENGER
          </span>
        </div>

        {/* Animated VS Badge */}
        <div
          style={{
            width: 78,
            height: 78,
            borderRadius: 999,
            backgroundColor: REF_COLORS.red,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${vsScale})`,
            boxShadow: "0 8px 16px rgba(214, 64, 40, 0.3)",
            flexShrink: 0,
          }}
        >
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 34, color: REF_COLORS.offwhite }}>
            VS
          </span>
        </div>

        {/* Giants Pod */}
        <div
          style={{
            flex: 1.25,
            backgroundColor: REF_COLORS.pblue,
            borderRadius: 14,
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 34, color: REF_COLORS.navy }}>
            {rivals.join(" & ")}
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: REF_COLORS.ink }}>
            GLOBAL TECH GIANTS
          </span>
        </div>
      </div>

      {/* Bottom Supply Chain Risk Strip */}
      <div
        style={{
          backgroundColor: "#EFECE0",
          borderRadius: 18,
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        {/* Microchip IC SVG */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <rect x="16" y="16" width="32" height="32" rx="6" fill={REF_COLORS.navy} />
            <rect x="23" y="23" width="18" height="18" rx="3" fill={REF_COLORS.offwhite} opacity={0.9} />
            {[22, 32, 42].map((pos) => (
              <g key={pos}>
                <line x1={pos} y1="8" x2={pos} y2="16" stroke={REF_COLORS.orange} strokeWidth="3.5" strokeLinecap="round" />
                <line x1={pos} y1="48" x2={pos} y2="56" stroke={REF_COLORS.orange} strokeWidth="3.5" strokeLinecap="round" />
                <line x1="8" y1={pos} x2="16" y2={pos} stroke={REF_COLORS.orange} strokeWidth="3.5" strokeLinecap="round" />
                <line x1="48" y1={pos} x2="56" y2={pos} stroke={REF_COLORS.orange} strokeWidth="3.5" strokeLinecap="round" />
              </g>
            ))}
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 30, color: REF_COLORS.ink }}>
              {chipLabel}
            </span>
            <span style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: "#57554E" }}>
              NO IN-HOUSE FAB
            </span>
          </div>
        </div>

        {/* Animated Cargo Dash + Status */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg width="90" height="24" viewBox="0 0 90 24">
            <line
              x1="4"
              y1="12"
              x2="74"
              y2="12"
              stroke={REF_COLORS.red}
              strokeWidth="4"
              strokeDasharray="10 8"
              strokeDashoffset={-arrowPhase}
              strokeLinecap="round"
            />
            <polygon points="72,4 86,12 72,20" fill={REF_COLORS.red} />
          </svg>
          <span
            style={{
              backgroundColor: REF_COLORS.red,
              color: REF_COLORS.offwhite,
              fontFamily: REF_FONT,
              fontWeight: 800,
              fontSize: 30,
              padding: "10px 20px",
              borderRadius: 12,
            }}
          >
            {chipStatus}
          </span>
        </div>
      </div>
    </div>
  );
};
