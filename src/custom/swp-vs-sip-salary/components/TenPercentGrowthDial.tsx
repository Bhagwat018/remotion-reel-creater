import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const TenPercentGrowthDial: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const rate = useCountUp(elapsed, 0, 10, 20, 0);
  const slideY = interpolate(spr, [0, 1], [44, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 786,
        left: 0,
        width: 984,
        height: 268,
        padding: "30px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.jadeSoft,
        border: `3px solid ${PALETTE.jade}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.jade }}>
          ASSUMED SWP-PHASE RETURN
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 56, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
          {rate}% P.A. GROWTH
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 26, color: PALETTE.inkMuted }}>
          (Illustrative assumed rate on remaining balance)
        </div>
      </div>

      <div
        style={{
          padding: "18px 30px",
          borderRadius: 24,
          backgroundColor: PALETTE.jade,
          color: "#FFFFFF",
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 40,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        +{rate}%
      </div>
    </div>
  );
};
