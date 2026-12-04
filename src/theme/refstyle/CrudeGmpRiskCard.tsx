import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface CrudeGmpRiskCardProps {
  title?: string;
  gmpLabel?: string;
  gmpStatus?: string;
  crudeLabel?: string;
  crudeStatus?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const CrudeGmpRiskCard: React.FC<CrudeGmpRiskCardProps> = ({
  title = "DOUBLE RISK RADAR",
  gmpLabel = "GREY MARKET GMP",
  gmpStatus = "~₹4 (THANDA)",
  crudeLabel = "CRUDE OIL DAAM",
  crudeStatus = "UPAR-NEECHE RISK!",
  x = 0.5,
  y = 0.37,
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

  const grow = Math.min(Math.max((t - startSec - 0.15) / 0.9, 0), 1);
  // Low needle angle near left end (~-68 deg)
  const needleDeg = -85 + 22 * grow;
  // Volatile wave Y shift
  const waveShift = Math.sin(frame * 0.25) * 8;

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 420,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "26px 34px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 33, color: REF_COLORS.ink }}>
          {title}
        </span>
        <span
          style={{
            backgroundColor: REF_COLORS.ppink,
            color: REF_COLORS.red,
            fontFamily: REF_FONT,
            fontWeight: 900,
            fontSize: 28,
            padding: "8px 18px",
            borderRadius: 12,
          }}
        >
          LOW GMP + OIL VOLATILITY
        </span>
      </div>

      {/* 2 Side-by-Side Risk Panels */}
      <div style={{ display: "flex", gap: 22, flex: 1, marginTop: 18 }}>
        {/* Left: Low GMP Gauge */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 25, color: "#57554E" }}>
            {gmpLabel}
          </div>
          <svg width="210" height="115" viewBox="0 0 210 115">
            <path d="M25 100 A80 80 0 0 1 185 100" fill="none" stroke="#DAD6C6" strokeWidth="18" strokeLinecap="round" />
            <path d="M25 100 A80 80 0 0 1 42 54" fill="none" stroke={REF_COLORS.red} strokeWidth="18" strokeLinecap="round" />
            <g transform={`translate(105, 100) rotate(${needleDeg})`}>
              <line x1="0" y1="0" x2="0" y2="-66" stroke={REF_COLORS.ink} strokeWidth="6" strokeLinecap="round" />
              <circle cx="0" cy="0" r="10" fill={REF_COLORS.ink} />
            </g>
          </svg>
          <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 36, color: REF_COLORS.red }}>
            {gmpStatus}
          </div>
        </div>

        {/* Right: Crude Oil Volatility */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 25, color: "#57554E" }}>
            {crudeLabel}
          </div>
          <svg width="250" height="115" viewBox="0 0 250 115">
            {/* Oil Barrel */}
            <rect x="18" y="20" width="60" height="82" rx="8" fill={REF_COLORS.ink} />
            <line x1="16" y1="44" x2="80" y2="44" stroke="#868E96" strokeWidth="4" />
            <line x1="16" y1="76" x2="80" y2="76" stroke="#868E96" strokeWidth="4" />
            <path d="M48 49 C56 59, 56 68, 48 72 C40 68, 40 59, 48 49 Z" fill="#E0A62A" />
            {/* Oscillating Price Wave */}
            <polyline
              points={`96,${64 + waveShift} 126,${30 - waveShift} 156,${86 + waveShift} 186,${26 - waveShift} 226,${78 + waveShift}`}
              fill="none"
              stroke={REF_COLORS.orange}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="222,68 242,80 220,90" fill={REF_COLORS.orange} />
          </svg>
          <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 32, color: REF_COLORS.orange }}>
            {crudeStatus}
          </div>
        </div>
      </div>
    </div>
  );
};
