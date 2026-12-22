import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const VishwasRefoilsCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 834);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.2) * 4;

  return (
    <div
      data-el="VishwasRefoilsCard"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 28,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 28px rgba(18, 23, 42, 0.08)",
        display: "flex",
        alignItems: "center",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <svg width="104" height="104" viewBox="0 0 104 104" style={{ flexShrink: 0, transform: `translateY(${bob}px)` }}>
        <rect x="6" y="6" width="92" height="92" rx="22" fill={PALETTE.saffronSoft} stroke={PALETTE.saffron} strokeWidth="3" />
        <path d="M 52 22 C 36 44, 30 56, 30 66 A 22 22 0 0 0 74 66 C 74 56, 68 44, 52 22 Z" fill={PALETTE.saffron} />
        <circle cx="45" cy="64" r="5" fill="#FFFFFF" opacity="0.7" />
      </svg>
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.saffron }}>
          IPO #7 • EDIBLE OILS (BSE SME)
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
          VISHWAS REFOILS
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: PALETTE.inkMuted }}>
          ₹25.78 Cr • Subscribed 9.65x
        </div>
      </div>
    </div>
  );
};
