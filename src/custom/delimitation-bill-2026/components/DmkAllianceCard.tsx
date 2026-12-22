import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const DmkAllianceCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slideX = (1 - spr) * -120;
  const sunLift = Math.sin(elapsed * 0.12) * 4;

  return (
    <div
      data-el="DmkAllianceCard"
      style={{
        position: "absolute",
        top: 210,
        left: 0,
        width: 478,
        height: 340,
        backgroundColor: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.civicBlue}`,
        boxShadow: `8px 8px 0px ${PALETTE.civicBlue}`,
        padding: 40,
        transform: `translateX(${slideX}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Custom drawn rising-sun civic emblem */}
        <svg width="88" height="88" viewBox="0 0 88 88" style={{ transform: `translateY(${sunLift}px)` }}>
          <rect x="4" y="4" width="80" height="80" rx="20" fill={PALETTE.civicBlueSoft} stroke={PALETTE.civicBlue} strokeWidth="3.5" />
          <path d="M 16 60 H 72" stroke={PALETTE.ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M 24 60 A 20 20 0 0 1 64 60 Z" fill={PALETTE.terracotta} />
          <line x1="44" y1="18" x2="44" y2="30" stroke={PALETTE.marigold} strokeWidth="4" strokeLinecap="round" />
          <line x1="22" y1="28" x2="30" y2="36" stroke={PALETTE.marigold} strokeWidth="4" strokeLinecap="round" />
          <line x1="66" y1="28" x2="58" y2="36" stroke={PALETTE.marigold} strokeWidth="4" strokeLinecap="round" />
        </svg>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: PALETTE.forest,
            backgroundColor: PALETTE.forestSoft,
            padding: "8px 18px",
            borderRadius: 999,
          }}
        >
          HAAN ✓
        </span>
      </div>

      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 700, color: PALETTE.ink }}>
          DMK
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Tamil Nadu party ne saath diya
        </div>
      </div>
    </div>
  );
};
