import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const EducationalShieldCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const shine = Math.sin(elapsed * 0.16) * 0.03 + 1;

  return (
    <div
      data-el="EducationalShieldCard"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.marigoldSoft,
          borderRadius: 32,
          border: `4px solid ${PALETTE.marigold}`,
          boxShadow: `10px 10px 0px ${PALETTE.borderDark}`,
          padding: 40,
          height: 535,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "center",
        }}
      >
        <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: `scale(${shine})` }}>
          <path d="M 55 10 L 94 26 V 54 C 94 78 76 96 55 102 C 34 96 16 78 16 54 V 26 Z" fill={PALETTE.surface} stroke={PALETTE.forest} strokeWidth="6" strokeLinejoin="round" />
          <path d="M 38 56 L 50 68 L 74 42" fill="none" stroke={PALETTE.forest} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
          Ye Sirf Jankari Hai
        </div>

        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: PALETTE.terracotta }}>
          Koi Salah Ya Rai Nahi!
        </div>

        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Sirf educational & verified parliamentary facts
        </div>
      </div>

      {/* Teaser covered by PrimarySourceStrip */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.surface,
          borderRadius: 28,
          border: `3.5px solid ${PALETTE.borderDark}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
          Source: Sansad.in • PRS India • PIB (Dec 2026)
        </div>
      </div>
    </div>
  );
};
