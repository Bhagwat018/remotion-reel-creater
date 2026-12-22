import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { fitFontSize, SfxCue, useWordTrigger } from "../motion";

export const HookSalaryHeadline: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, settleScale, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    true,
    shotEndFrame
  );
  if (!visible) return null;

  const line1 = "MUTUAL FUND SE";
  const line2 = "MONTHLY SALARY?";
  const fs1 = fitFontSize(line1, FONT_HEADING, 800, 880, 66, 36);
  const fs2 = fitFontSize(line2, FONT_HEADING, 800, 880, 70, 38);
  const floatY = Math.sin(localFrame * 0.08) * 3;
  const slideX = interpolate(spr, [0, 1], [-18, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 228,
        padding: "28px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 16px 36px rgba(27, 28, 48, 0.09)",
        transform: `translate3d(${slideX}px, ${floatY}px, 0) scale(${settleScale})`,
        opacity: exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 10,
      }}
    >
      <SfxCue file="whoosh.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 25,
            color: PALETTE.ultramarine,
            backgroundColor: PALETTE.ultramarineSoft,
            padding: "6px 18px",
            borderRadius: 999,
            letterSpacing: "0.015em",
          }}
        >
          TECH WITH GENZ • SIP VS SWP
        </span>
      </div>
      <div
        style={{
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: fs1,
          lineHeight: 1.04,
          color: PALETTE.ink,
          letterSpacing: "-0.01em",
        }}
      >
        {line1}
      </div>
      <div
        style={{
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: Math.min(TYPE_CEILING.headlineMax, fs2),
          lineHeight: 1.04,
          color: PALETTE.ultramarine,
          letterSpacing: "-0.01em",
        }}
      >
        {line2}
      </div>
    </div>
  );
};
