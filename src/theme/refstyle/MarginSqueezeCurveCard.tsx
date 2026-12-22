import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface MarginSqueezeCurveCardProps {
  title?: string;
  salesText?: string;
  fromPct?: number;
  toPct?: number;
  bottomText?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const MarginSqueezeCurveCard: React.FC<MarginSqueezeCurveCardProps> = ({
  title = "DHANDHA ↑ PAR MUNAFA ↓",
  salesText = "SALES: ₹1,164 Cr ↑",
  fromPct = 18.3,
  toPct = 9.4,
  bottomText = "EBITDA MARGIN LAGATAR DAB RAHA HAI!",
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
  const { value: curTo, progress } = countValue(frame, fps, startSec + 0.4, 1.4, fromPct, toPct);
  const lineLen = 280;
  const dashOffset = lineLen * (1 - progress);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 520,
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
      {/* Top Row: Sales Green Pill */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 36, color: REF_COLORS.ink }}>
          {title}
        </span>
        <span
          style={{
            backgroundColor: REF_COLORS.pgreen,
            color: REF_COLORS.green,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 28,
            padding: "8px 18px",
            borderRadius: 12,
          }}
        >
          {salesText}
        </span>
      </div>

      {/* Middle Falling Margin Curve */}
      <div
        style={{
          backgroundColor: "#EFECE0",
          borderRadius: 18,
          padding: "20px 28px",
          flex: 1,
          marginTop: 16,
          marginBottom: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Start Point: 18.3% */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 32, color: "#57554E" }}>
            PEHLE
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 92, color: REF_COLORS.navy }}>
            {fromPct.toFixed(1)}%
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 30, color: REF_COLORS.navy }}>
            EBITDA
          </span>
        </div>

        {/* Animated Descending Red Arrow Curve */}
        <svg width="190" height="140" viewBox="0 0 260 120" preserveAspectRatio="none">
          <line x1="16" y1="22" x2="244" y2="22" stroke="#DCD8C9" strokeWidth="2" strokeDasharray="6 6" />
          <line x1="16" y1="98" x2="244" y2="98" stroke="#DCD8C9" strokeWidth="2" strokeDasharray="6 6" />
          <path
            d="M 24 26 C 95 26, 145 94, 224 94"
            fill="none"
            stroke={REF_COLORS.red}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={lineLen}
            strokeDashoffset={dashOffset}
          />
          {progress > 0.85 && <polygon points="216,80 242,95 214,108" fill={REF_COLORS.red} />}
        </svg>

        {/* End Point: Q1 9.4% */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <span
            style={{
              backgroundColor: REF_COLORS.ppink,
              color: REF_COLORS.red,
              fontFamily: REF_FONT,
              fontWeight: 800,
              fontSize: 28,
              padding: "6px 14px",
              borderRadius: 8,
            }}
          >
            AB Q1 MEIN
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 100, color: REF_COLORS.red }}>
            {curTo.toFixed(1)}%
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 30, color: REF_COLORS.red }}>
            NEARLY HALF!
          </span>
        </div>
      </div>

      {/* Bottom Warning Bar */}
      <div
        style={{
          backgroundColor: REF_COLORS.red,
          color: REF_COLORS.offwhite,
          borderRadius: 12,
          padding: "16px 20px",
          fontFamily: REF_FONT,
          fontWeight: 800,
          fontSize: 34,
          textAlign: "center",
        }}
      >
        {bottomText}
      </div>
    </div>
  );
};
