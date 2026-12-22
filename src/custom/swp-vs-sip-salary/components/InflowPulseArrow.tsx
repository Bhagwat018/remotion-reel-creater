import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const InflowPulseArrow: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const slideY = interpolate(spr, [0, 1], [60, 0]);
  const dash = -localFrame * 5;

  return (
    <div
      style={{
        position: "absolute",
        top: 794,
        left: 0,
        width: 984,
        height: 260,
        padding: "32px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.ultramarineSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ultramarine }}>
          INFLOW MECHANISM
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 44, color: PALETTE.ink }}>
          BANK ➔ MUTUAL FUND
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted }}>
          Har month thoda-thoda paisa fund mein jama hota hai
        </div>
      </div>

      <svg width="160" height="140" viewBox="0 0 160 140">
        <path
          d="M 15 100 Q 80 100 135 30"
          fill="none"
          stroke={PALETTE.ultramarine}
          strokeWidth="10"
          strokeDasharray="16 10"
          strokeDashoffset={dash}
          strokeLinecap="round"
        />
        <polygon points="116,24 146,18 142,48" fill={PALETTE.ultramarine} />
      </svg>
    </div>
  );
};
