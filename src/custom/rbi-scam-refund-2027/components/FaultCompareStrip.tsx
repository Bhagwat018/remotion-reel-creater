import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const FaultCompareStrip: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 282,
  triggerFrame = 319,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="FaultCompareStrip"
      style={{
        position: "absolute",
        top: 1068,
        left: 0,
        right: 0,
        height: 256,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxSizing: "border-box",
        transform: `translateY(${interpolate(spr, [0, 1], [90, 0])}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <div style={{ flex: 1, backgroundColor: PALETTE.vermilionSoft, borderRadius: 20, padding: "20px 26px", border: `2.5px solid ${PALETTE.vermilion}` }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.vermilion }}>2017 RULE</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink, marginTop: 4 }}>Zero Refund</div>
      </div>

      <svg width={56} height={40} viewBox="0 0 56 40">
        <path d="M4 20 H44 M32 8 L48 20 L32 32" fill="none" stroke={PALETTE.cerulean} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div style={{ flex: 1, backgroundColor: PALETTE.jadeSoft, borderRadius: 20, padding: "20px 26px", border: `2.5px solid ${PALETTE.jade}` }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.jade }}>2027 RULE</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink, marginTop: 4 }}>Mil Sakta Hai</div>
      </div>
    </div>
  );
};
