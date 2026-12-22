import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const NcpAllianceCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slideX = (1 - spr) * 120;
  const handDeg = (elapsed * 6) % 360;

  return (
    <div
      data-el="NcpAllianceCard"
      style={{
        position: "absolute",
        top: 210,
        right: 0,
        width: 478,
        height: 340,
        backgroundColor: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.forest}`,
        boxShadow: `8px 8px 0px ${PALETTE.forest}`,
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
        <svg width="88" height="88" viewBox="0 0 88 88">
          <circle cx="44" cy="44" r="38" fill={PALETTE.forestSoft} stroke={PALETTE.forest} strokeWidth="4" />
          <line x1="44" y1="44" x2="44" y2="20" stroke={PALETTE.ink} strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${handDeg}, 44, 44)`} />
          <line x1="44" y1="44" x2="62" y2="44" stroke={PALETTE.forest} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="44" cy="44" r="5" fill={PALETTE.terracotta} />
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
          NCP (SP)
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Virodhi kheme se samarthan mila
        </div>
      </div>
    </div>
  );
};
