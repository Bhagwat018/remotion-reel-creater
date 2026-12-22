import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const TwelvePercentNeedleGauge: React.FC<{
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

  const pct = useCountUp(elapsed, 0, 12, 22, 0);
  const needleDeg = interpolate(Math.min(1, elapsed / 22), [0, 1], [-85, 32]) + Math.sin(localFrame * 0.25) * 1.4;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 368,
        padding: "32px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="switch.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <svg width="360" height="260" viewBox="0 0 360 260">
        <path d="M 40 210 A 140 140 0 0 1 320 210" fill="none" stroke={PALETTE.surfaceSubtle} strokeWidth="28" strokeLinecap="round" />
        <path d="M 40 210 A 140 140 0 0 1 268 100" fill="none" stroke={PALETTE.ultramarine} strokeWidth="28" strokeLinecap="round" />
        <g transform={`translate(180,210) rotate(${needleDeg})`}>
          <line x1="0" y1="0" x2="0" y2="-122" stroke={PALETTE.coral} strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="16" fill={PALETTE.ink} />
        </g>
        <text x="180" y="246" textAnchor="middle" fill={PALETTE.inkMuted} fontFamily={FONT_BODY} fontWeight="700" fontSize="22">
          0% — 12% — 20%
        </text>
      </svg>

      <div style={{ width: 490 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ultramarine }}>
          ASSUMED ANNUAL GROWTH
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: Math.min(TYPE_CEILING.heroNumMax, 88),
            lineHeight: 1.0,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {pct}% P.A.
        </div>
        <div style={{ marginTop: 12, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted }}>
          Saalana 12% badhotri ka example
        </div>
      </div>
    </div>
  );
};
