import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const TruthOneInflationCard: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const slideX = interpolate(spr, [0, 1], [-100, 0]);
  const bob = Math.sin(localFrame * 0.16) * 5;

  return (
    <div
      style={{
        position: "absolute",
        top: 238,
        left: 0,
        width: 472,
        height: 816,
        padding: "40px 36px",
        borderRadius: 36,
        backgroundColor: PALETTE.coralSoft,
        border: `3px solid ${PALETTE.coral}`,
        transform: `translate3d(${slideX}px, ${bob}px, 0)`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div
        style={{
          alignSelf: "flex-start",
          padding: "10px 22px",
          borderRadius: 999,
          backgroundColor: PALETTE.coral,
          color: "#FFFFFF",
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 28,
        }}
      >
        SACH #1
      </div>

      <svg width="240" height="240" viewBox="0 0 240 240" style={{ alignSelf: "center" }}>
        <circle cx="120" cy="120" r="102" fill="#FFFFFF" stroke={PALETTE.coral} strokeWidth="6" />
        <path d="M 65 90 L 115 130 L 145 105 L 180 165" fill="none" stroke={PALETTE.coral} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="160,170 188,176 184,146" fill={PALETTE.coral} />
      </svg>

      <div>
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 48, color: PALETTE.ink }}>
          MEHANGAI
        </div>
        <div style={{ marginTop: 10, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted }}>
          25 saal baad ₹1 lakh ki value aaj jaisi nahi rahegi.
        </div>
      </div>
    </div>
  );
};
