import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const RuleOneHeaderChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.16) * 0.02;

  return (
    <div
      data-el="RuleOneHeaderChip"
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

      {/* Top Rule #1 Banner (0..180) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 180,
          backgroundColor: PALETTE.jade,
          color: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `8px 8px 0px ${PALETTE.darkBorder}`,
          padding: "28px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.jadeSoft }}>
            NIYAM #1 • SABSE BADA SAWAL
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800 }}>
            Purane Note Band Honge?
          </div>
        </div>
        <div style={{ backgroundColor: PALETTE.card, color: PALETTE.jade, fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, padding: "12px 24px", borderRadius: 18, transform: `scale(${pulse})` }}>
          NAHI!
        </div>
      </div>

      {/* Left Rule Summary Pillar (204..792) leaving Right (344..984) for PaperNote, Stamp & Chat */}
      <div
        style={{
          position: "absolute",
          top: 204,
          left: 0,
          width: 320,
          height: 588,
          backgroundColor: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.jade}`,
          padding: "36px 28px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.jade }}>
          RBI CLARIFICATION
        </div>
        <svg width="240" height="190" viewBox="0 0 240 190">
          <rect x="20" y="24" width="200" height="140" rx="22" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="4" />
          <path d="M 85 95 L 110 120 L 160 66" fill="none" stroke={PALETTE.jade} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.18 }}>
          Kagaz Ke Note Chalte Rahenge
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.muted }}>
          Ghar ke bujurgon ko zaroor batayein
        </div>
      </div>
    </div>
  );
};
