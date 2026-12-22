import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const GapAlertChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.03;

  return (
    <div
      data-el="GapAlertChip"
      style={{
        position: "absolute",
        bottom: 0,
        left: 48,
        width: 888,
        height: 228,
        backgroundColor: PALETTE.terracotta,
        color: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: 40,
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      <SfxHit file="switch.wav" volume={0.14} />
      <svg width="86" height="86" viewBox="0 0 86 86" style={{ flexShrink: 0 }}>
        <polygon points="43,8 80,74 6,74" fill={PALETTE.marigoldSoft} stroke={PALETTE.borderDark} strokeWidth="4" strokeLinejoin="round" />
        <line x1="43" y1="30" x2="43" y2="52" stroke={PALETTE.terracotta} strokeWidth="7" strokeLinecap="round" />
        <circle cx="43" cy="64" r="4.5" fill={PALETTE.terracotta} />
      </svg>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, lineHeight: 1.1 }}>
          113 Votes Aur Chahiye The!
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, marginTop: 8, opacity: 0.94 }}>
          Toh phir 363 votes kaise jud gaye?
        </div>
      </div>
    </div>
  );
};
