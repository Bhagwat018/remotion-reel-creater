import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface ProfitMultiplierCardProps {
  title?: string;
  badge?: string;
  startVal?: number;
  endVal?: number;
  multiplierText?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const ProfitMultiplierCard: React.FC<ProfitMultiplierCardProps> = ({
  title = "2 SAAL MEIN PROFIT JUMP",
  badge = "5X MULTIPLIER",
  startVal = 4.8,
  endVal = 22.3,
  multiplierText = "5x",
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

  const { value: curEnd, progress: growProg } = countValue(frame, fps, startSec + 0.35, 1.4, startVal, endVal);
  const fmtVal = (v: number) => (Number.isInteger(startVal) && Number.isInteger(endVal) ? Math.round(v).toString() : v.toFixed(1));
  const bar1Height = 44;
  const bar2Height = 44 + Math.round(108 * growProg);
  const multPulse = 1 + 0.08 * Math.sin(frame * 0.25);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 430,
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
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 34, color: REF_COLORS.ink }}>
          {title}
        </span>
        <span
          style={{
            backgroundColor: REF_COLORS.pgreen,
            color: REF_COLORS.green,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 30,
            padding: "8px 18px",
            borderRadius: 12,
          }}
        >
          {badge}
        </span>
      </div>

      {/* 2-Bar Multiplier Arena */}
      <div
        style={{
          backgroundColor: "#EFECE0",
          borderRadius: 18,
          padding: "16px 40px",
          flex: 1,
          marginTop: 16,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        {/* Before Bar */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width: 220 }}>
          <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 40, color: REF_COLORS.navy }}>
            ₹{fmtVal(startVal)} Cr
          </div>
          <div
            style={{
              width: 140,
              height: bar1Height,
              backgroundColor: REF_COLORS.pblue,
              border: `4px solid ${REF_COLORS.navy}`,
              borderRadius: "14px 14px 6px 6px",
            }}
          />
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 26, color: "#57554E" }}>
            2 SAAL PEHLE
          </div>
        </div>

        {/* Center Animated 5x Leap */}
        <div
          style={{
            alignSelf: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              backgroundColor: REF_COLORS.green,
              color: REF_COLORS.offwhite,
              fontFamily: REF_FONT,
              fontWeight: 900,
              fontSize: 44,
              padding: "12px 28px",
              borderRadius: 999,
              transform: `scale(${multPulse})`,
              boxShadow: "0 10px 22px rgba(30, 110, 60, 0.28)",
            }}
          >
            {multiplierText} ↑
          </div>
          <svg width="120" height="28" viewBox="0 0 120 28">
            <path d="M8 22 Q60 2 104 12" fill="none" stroke={REF_COLORS.green} strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="100,4 116,13 98,20" fill={REF_COLORS.green} />
          </svg>
        </div>

        {/* After Bar */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width: 240 }}>
          <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 44, color: REF_COLORS.green }}>
            ₹{fmtVal(curEnd)} Cr
          </div>
          <div
            style={{
              width: 150,
              height: bar2Height,
              backgroundColor: REF_COLORS.green,
              borderRadius: "14px 14px 6px 6px",
              boxShadow: "0 10px 20px rgba(30, 110, 60, 0.22)",
            }}
          />
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 26, color: REF_COLORS.ink }}>
            ABHI (LATEST)
          </div>
        </div>
      </div>
    </div>
  );
};
