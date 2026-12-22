import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const EducationalDisclaimerShield: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, settleScale, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 620,
        padding: "42px 48px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.copper}`,
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="page-turn.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div
        style={{
          alignSelf: "flex-start",
          padding: "10px 24px",
          borderRadius: 999,
          backgroundColor: PALETTE.copperSoft,
          color: PALETTE.copper,
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 26,
        }}
      >
        IMPORTANT DISCLOSURE
      </div>

      <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 54, lineHeight: 1.08, color: PALETTE.ink }}>
        RETURNS FIX NAHI — SIRF JANKARI HAI, SALAH NAHI.
      </div>

      <div
        style={{
          padding: "24px 28px",
          borderRadius: 24,
          backgroundColor: PALETTE.surfaceSubtle,
          border: `2px solid ${PALETTE.border}`,
          fontFamily: FONT_BODY,
          fontWeight: 600,
          fontSize: 28,
          color: PALETTE.inkMuted,
        }}
      >
        Mutual fund investments market risks ke adheen hain. Hum SEBI-registered adviser nahi hain.
      </div>
    </div>
  );
};
