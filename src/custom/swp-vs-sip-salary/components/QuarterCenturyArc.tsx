import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const QuarterCenturyArc: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, settleScale, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const years = useCountUp(elapsed, 0, 25, 24, 0);
  const frac = Math.min(1, elapsed / 24);
  const arcLen = frac * 848;
  const glow = 1 + Math.sin(localFrame * 0.16) * 0.02;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 580,
        padding: "38px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 18px 40px rgba(27, 28, 48, 0.08)",
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="whoosh.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <svg width="420" height="420" viewBox="0 0 420 420" style={{ transform: `scale(${glow})` }}>
        <circle cx="210" cy="210" r="165" fill={PALETTE.copperSoft} stroke={PALETTE.border} strokeWidth="22" />
        <circle
          cx="210"
          cy="210"
          r="165"
          fill="none"
          stroke={PALETTE.copper}
          strokeWidth="22"
          strokeDasharray={`${arcLen} 1040`}
          strokeLinecap="round"
          transform="rotate(-90 210 210)"
        />
        <text x="210" y="172" textAnchor="middle" fill={PALETTE.inkMuted} fontFamily={FONT_BODY} fontWeight="700" fontSize="26">
          TIME HORIZON
        </text>
        <text x="210" y="246" textAnchor="middle" fill={PALETTE.copper} fontFamily={FONT_HEADING} fontWeight="800" fontSize="86">
          {years}
        </text>
        <text x="210" y="294" textAnchor="middle" fill={PALETTE.ink} fontFamily={FONT_HEADING} fontWeight="800" fontSize="32">
          SAAL
        </text>
      </svg>

      <div style={{ width: 440, display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.copper }}>
          COMPOUNDING DURATION
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: Math.min(TYPE_CEILING.headlineMax, 68),
            lineHeight: 1.04,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {years} SAAL LAGATAR
        </div>
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 22,
            backgroundColor: PALETTE.surfaceSubtle,
            border: `2px solid ${PALETTE.border}`,
            fontFamily: FONT_BODY,
            fontWeight: 600,
            fontSize: 28,
            color: PALETTE.inkMuted,
          }}
        >
          Samay hi compounding ka sabse bada engine hai.
        </div>
      </div>
    </div>
  );
};
