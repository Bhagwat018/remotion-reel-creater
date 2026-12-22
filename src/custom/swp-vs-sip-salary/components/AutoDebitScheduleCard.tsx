import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const AutoDebitScheduleCard: React.FC<{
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

  const slideX = interpolate(spr, [0, 1], [-80, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 792,
        left: 0,
        width: 984,
        height: 262,
        padding: "32px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.ultramarineSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `translateX(${slideX}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ultramarine }}>
          SIP SCHEDULE • BANK AUTO-DEBIT
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 42, color: PALETTE.ink }}>
          1st OF EVERY MONTH
        </div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted }}>
          Discipline compounding bina tension ke
        </div>
      </div>

      <div
        style={{
          padding: "24px 36px",
          borderRadius: 26,
          backgroundColor: PALETTE.surfaceElevated,
          border: `3px solid ${PALETTE.ultramarine}`,
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 44, color: PALETTE.ultramarine }}>
          ₹10K
        </div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24, color: PALETTE.inkMuted }}>
          MONTHLY
        </div>
      </div>
    </div>
  );
};
