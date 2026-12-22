import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const TwoPointFourCrWithdrawnCard: React.FC<{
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

  const cr = useCountUp(elapsed, 0.2, 2.4, 28, 1).toFixed(1);
  const fillPct = interpolate(elapsed, [0, 28], [10, 100], { extrapolateClamp: true });

  return (
    <div
      style={{
        position: "absolute",
        top: 444,
        left: 0,
        width: 984,
        height: 418,
        padding: "38px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.jade,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 18px 40px rgba(0, 135, 90, 0.22)",
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.jadeSoft }}>
        TOTAL CASH WITHDRAWN IN 20 YEARS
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
        ₹{cr} CRORE NIKLE
      </div>

      <div
        style={{
          width: "100%",
          height: 36,
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.22)",
          overflow: "hidden",
          padding: 4,
        }}
      >
        <div
          style={{
            width: `${fillPct}%`,
            height: "100%",
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
          }}
        />
      </div>
    </div>
  );
};
