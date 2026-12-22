import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const EducationOnlyShield: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.16) * 0.02;

  return (
    <div
      data-el="EducationOnlyShield"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 792,
        pointerEvents: "none",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 360,
          backgroundColor: PALETTE.jade,
          color: PALETTE.card,
          borderRadius: 34,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `10px 10px 0px ${PALETTE.darkBorder}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 28,
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jadeSoft }}>
            TRANSPARENCY & COMPLIANCE
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, lineHeight: 1.1, marginTop: 10 }}>
            Ye Sirf Jankari Hai, Koi Salah Nahi
          </div>
        </div>
        <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: `scale(${pulse})`, flexShrink: 0 }}>
          <path d="M60 10 L106 28 V62 C106 88 84 104 60 112 C36 104 14 88 14 62 V28 Z" fill={PALETTE.card} stroke={PALETTE.darkBorder} strokeWidth="5" />
          <path d="M40 62 L54 76 L84 44" fill="none" stroke={PALETTE.jade} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          top: 384,
          left: 0,
          width: 470,
          height: 408,
          backgroundColor: PALETTE.cardAlt,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: 36,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.sapphire }}>
          EDUCATIONAL PURPOSE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
          RBI Ya SEBI Registered Adviser Nahi
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.muted }}>
          Purely factual public awareness
        </div>
      </div>
    </div>
  );
};
