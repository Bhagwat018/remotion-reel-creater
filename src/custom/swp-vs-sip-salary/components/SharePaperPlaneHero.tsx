import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const SharePaperPlaneHero: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, settleScale, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const flyX = interpolate(spr, [0, 1], [-120, 0]);
  const flyY = Math.sin(localFrame * 0.16) * 10;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 630,
        padding: "42px 48px",
        borderRadius: 36,
        background: `linear-gradient(135deg, ${PALETTE.ultramarine} 0%, #3E4FF0 100%)`,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="whoosh.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.ultramarineSoft }}>
        SHARE WITH A FRIEND
      </div>

      <svg width="420" height="280" viewBox="0 0 420 280" style={{ transform: `translate3d(${flyX}px, ${flyY}px, 0)` }}>
        <path
          d="M 20 220 Q 120 220 180 140"
          fill="none"
          stroke={PALETTE.ultramarineSoft}
          strokeWidth="6"
          strokeDasharray="12 10"
        />
        <polygon points="155,140 375,55 245,220 212,162" fill="#FFFFFF" stroke={PALETTE.ink} strokeWidth="5" />
        <polygon points="212,162 375,55 232,188" fill={PALETTE.jadeSoft} />
      </svg>

      <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 48, textAlign: "center" }}>
        SIP WALE DOST KO BHEJIYE!
      </div>
    </div>
  );
};
