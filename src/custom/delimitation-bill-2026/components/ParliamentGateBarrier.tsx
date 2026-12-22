import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const ParliamentGateBarrier: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const lockBounce = Math.sin(elapsed * 0.16) * 3;

  return (
    <div
      data-el="ParliamentGateBarrier"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 266,
        backgroundColor: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 32}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <svg width="98" height="98" viewBox="0 0 98 98" style={{ flexShrink: 0, transform: `translateY(${lockBounce}px)` }}>
        <path d="M 14 78 H 84 V 86 H 14 Z" fill={PALETTE.ink} />
        <path d="M 22 46 H 76 V 76 H 22 Z" fill={PALETTE.bgAlt} stroke={PALETTE.ink} strokeWidth="3.5" />
        <path d="M 24 46 A 25 25 0 0 1 74 46 Z" fill={PALETTE.marigoldSoft} stroke={PALETTE.ink} strokeWidth="3.5" />
        <line x1="34" y1="46" x2="34" y2="76" stroke={PALETTE.ink} strokeWidth="4" />
        <line x1="49" y1="46" x2="49" y2="76" stroke={PALETTE.ink} strokeWidth="4" />
        <line x1="64" y1="46" x2="64" y2="76" stroke={PALETTE.ink} strokeWidth="4" />
        <rect x="16" y="54" width="66" height="12" rx="6" fill={PALETTE.terracotta} />
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 700, color: PALETTE.ink }}>
          Samvidhan Badlav Ka Niyam
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Bina special majority ke koi bill aage nahi badh sakta
        </div>
      </div>

      <div
        style={{
          backgroundColor: PALETTE.terracottaSoft,
          border: `3px solid ${PALETTE.terracotta}`,
          borderRadius: 18,
          padding: "14px 22px",
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
          color: PALETTE.terracotta,
        }}
      >
        HOLD
      </div>
    </div>
  );
};
