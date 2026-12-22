import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const FivePointSixCrPayoffHero: React.FC<{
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

  const cr = useCountUp(elapsed, 1.9, 5.6, 26, 1).toFixed(1);
  const pulse = 1 + Math.sin(localFrame * 0.16) * 0.015;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 540,
        padding: "44px 48px",
        borderRadius: 38,
        background: `linear-gradient(135deg, ${PALETTE.jade} 0%, ${PALETTE.ultramarine} 100%)`,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 22px 48px rgba(0, 135, 90, 0.25)",
        transform: `scale(${settleScale * pulse})`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div
        style={{
          alignSelf: "flex-start",
          padding: "10px 24px",
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.2)",
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 26,
        }}
      >
        PAYOFF • STILL LEFT IN FUND
      </div>

      <div
        style={{
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: Math.min(TYPE_CEILING.heroNumMax, 92),
          lineHeight: 1.0,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        ₹{cr} CRORE BACHE!
      </div>

      <div
        style={{
          padding: "22px 30px",
          borderRadius: 24,
          backgroundColor: "rgba(255,255,255,0.16)",
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 30,
        }}
      >
        ₹2.4 Cr nikalne ke baad bhi fund 3× badh sakta hai (if 10% holds).
      </div>
    </div>
  );
};
