import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const EquityTaxShieldHero: React.FC<{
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

  const aura = 1 + Math.sin(localFrame * 0.16) * 0.025;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 552,
        padding: "40px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.jade,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 20px 44px rgba(0, 135, 90, 0.24)",
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <svg width="260" height="300" viewBox="0 0 260 300" style={{ transform: `scale(${aura})` }}>
        <path
          d="M 130 16 L 236 60 V 148 C 236 218 188 266 130 286 C 72 266 24 218 24 148 V 60 Z"
          fill="#FFFFFF"
          stroke={PALETTE.ink}
          strokeWidth="6"
        />
        <text x="130" y="138" textAnchor="middle" fill={PALETTE.jade} fontFamily={FONT_HEADING} fontWeight="800" fontSize="42">
          TAX
        </text>
        <text x="130" y="186" textAnchor="middle" fill={PALETTE.jade} fontFamily={FONT_HEADING} fontWeight="800" fontSize="42">
          FREE
        </text>
      </svg>

      <div style={{ width: 590, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.jadeSoft }}>
          EQUITY FUNDS (HELD &gt; 12 MONTHS)
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: Math.min(TYPE_CEILING.heroNumMax, 84),
            lineHeight: 1.0,
          }}
        >
          ₹1.25 LAKH
        </div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 32, color: "#FFFFFF" }}>
          Saalana LTCG munafa 100% tax-free!
        </div>
      </div>
    </div>
  );
};
