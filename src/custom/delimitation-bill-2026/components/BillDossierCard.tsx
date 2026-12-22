import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const BillDossierCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const tilt = -2 + Math.sin(elapsed * 0.09) * 1.4;

  return (
    <div
      data-el="BillDossierCard"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 550,
        height: 235,
        backgroundColor: PALETTE.surface,
        borderRadius: 28,
        border: `3.5px solid ${PALETTE.borderDark}`,
        boxShadow: `8px 8px 0px ${PALETTE.marigold}`,
        padding: 36,
        transform: `scale(${spr}) rotate(${tilt}deg)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        gap: 24,
      }}
    >
      <SfxHit file="page-turn.wav" volume={0.14} />
      <svg width="88" height="96" viewBox="0 0 88 96" style={{ flexShrink: 0 }}>
        <rect x="8" y="6" width="66" height="82" rx="10" fill={PALETTE.marigoldSoft} stroke={PALETTE.borderDark} strokeWidth="4" />
        <line x1="22" y1="28" x2="60" y2="28" stroke={PALETTE.ink} strokeWidth="4" strokeLinecap="round" />
        <line x1="22" y1="44" x2="60" y2="44" stroke={PALETTE.ink} strokeWidth="4" strokeLinecap="round" />
        <line x1="22" y1="60" x2="48" y2="60" stroke={PALETTE.terracotta} strokeWidth="4" strokeLinecap="round" />
        <circle cx="62" cy="70" r="16" fill={PALETTE.forest} stroke={PALETTE.surface} strokeWidth="3" />
        <path d="M 55 70 L 60 75 L 70 64" fill="none" stroke={PALETTE.surface} strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.marigold }}>
          132ND AMENDMENT
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
          Delimitation Bill
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Chunaav seats badhane ka bill
        </div>
      </div>
    </div>
  );
};
