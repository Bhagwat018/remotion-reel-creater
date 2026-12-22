import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const CompoundingCurveSweep: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const drawProg = interpolate(elapsed, [0, 30], [0, 1], { extrapolateClamp: true });
  const dashOffset = (1 - drawProg) * 980;
  const pulseR = 14 + Math.sin(localFrame * 0.25) * 4;

  return (
    <div
      style={{
        position: "absolute",
        top: 400,
        left: 0,
        width: 984,
        height: 468,
        padding: "32px 40px",
        borderRadius: 34,
        backgroundColor: PALETTE.ultramarineSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="whoosh.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 34, color: PALETTE.ink }}>
          COMPOUNDING CURVE
        </span>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ultramarine }}>
          25-YEAR EXPONENTIAL LIFT
        </span>
      </div>

      <svg width="900" height="330" viewBox="0 0 900 330">
        {[70, 145, 220, 295].map((y) => (
          <line key={y} x1="20" y1={y} x2="880" y2={y} stroke={PALETTE.border} strokeWidth="2" strokeDasharray="8 8" />
        ))}
        {/* Linear deposit reference line */}
        <line x1="30" y1="295" x2="860" y2="215" stroke={PALETTE.inkMuted} strokeWidth="5" strokeDasharray="10 8" />
        <text x="720" y="205" fill={PALETTE.inkMuted} fontFamily={FONT_BODY} fontWeight="700" fontSize="22">
          ₹30L Cost
        </text>

        {/* Compounding curve */}
        <path
          d="M 30 295 Q 380 280 610 190 T 860 35"
          fill="none"
          stroke={PALETTE.ultramarine}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="980"
          strokeDashoffset={dashOffset}
        />
        {drawProg > 0.85 && (
          <circle cx="860" cy="35" r={pulseR} fill={PALETTE.jade} stroke="#FFFFFF" strokeWidth="4" />
        )}
      </svg>
    </div>
  );
};
