import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const OnePointNineCrHeroCard: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, settleScale, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const cr = useCountUp(elapsed, 0.3, 1.9, 26, 1).toFixed(1);

  return (
    <div
      style={{
        position: "absolute",
        top: 594,
        left: 0,
        width: 984,
        height: 294,
        padding: "36px 48px",
        borderRadius: 36,
        backgroundColor: PALETTE.jade,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 18px 40px rgba(0, 135, 90, 0.24)",
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.jadeSoft }}>
          ESTIMATED FUND VALUE (AT 12% ASSUMED)
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: Math.min(TYPE_CEILING.heroNumMax, 92),
            lineHeight: 1.0,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          ₹{cr} CRORE
        </div>
      </div>

      <div
        style={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          backgroundColor: "rgba(255,255,255,0.18)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "3px solid #FFFFFF",
        }}
      >
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 36 }}>25</span>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24 }}>YEARS</span>
      </div>
    </div>
  );
};
