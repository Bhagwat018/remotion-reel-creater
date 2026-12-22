import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const TruthTwoTaxCard: React.FC<{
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

  const slideX = interpolate(spr, [0, 1], [100, 0]);
  const bob = Math.cos(localFrame * 0.16) * 5;

  return (
    <div
      style={{
        position: "absolute",
        top: 238,
        left: 512,
        width: 472,
        height: 816,
        padding: "40px 36px",
        borderRadius: 36,
        backgroundColor: PALETTE.jadeSoft,
        border: `3px solid ${PALETTE.jade}`,
        transform: `translate3d(${slideX}px, ${bob}px, 0)`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="click.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div
        style={{
          alignSelf: "flex-start",
          padding: "10px 22px",
          borderRadius: 999,
          backgroundColor: PALETTE.jade,
          color: "#FFFFFF",
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 28,
        }}
      >
        SACH #2
      </div>

      <svg width="240" height="240" viewBox="0 0 240 240" style={{ alignSelf: "center" }}>
        <rect x="46" y="34" width="148" height="172" rx="24" fill="#FFFFFF" stroke={PALETTE.jade} strokeWidth="6" />
        <line x1="76" y1="84" x2="164" y2="84" stroke={PALETTE.ink} strokeWidth="8" strokeLinecap="round" />
        <line x1="76" y1="118" x2="146" y2="118" stroke={PALETTE.jade} strokeWidth="8" strokeLinecap="round" />
        <circle cx="152" cy="162" r="24" fill={PALETTE.jade} />
        <path d="M 142 162 L 150 170 L 164 154" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      </svg>

      <div>
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 48, color: PALETTE.ink }}>
          TAX RULE
        </div>
        <div style={{ marginTop: 10, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted }}>
          Poore ₹1 lakh par nahi, sirf munafe par tax lagta hai.
        </div>
      </div>
    </div>
  );
};
