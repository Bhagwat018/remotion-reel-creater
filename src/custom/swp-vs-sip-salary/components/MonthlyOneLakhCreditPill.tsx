import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const MonthlyOneLakhCreditPill: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const slideY = interpolate(spr, [0, 1], [50, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 826,
        left: 0,
        width: 984,
        height: 228,
        padding: "28px 44px",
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
          SMS ALERT • CREDITED TO BANK
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 46, color: PALETTE.ink }}>
          + ₹1,00,000 / MONTH
        </div>
      </div>
      <div
        style={{
          padding: "16px 28px",
          borderRadius: 22,
          backgroundColor: PALETTE.jade,
          color: "#FFFFFF",
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 30,
        }}
      >
        SWP PAY
      </div>
    </div>
  );
};
