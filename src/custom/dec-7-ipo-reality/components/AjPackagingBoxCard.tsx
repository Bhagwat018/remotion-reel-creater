import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const AjPackagingBoxCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 724);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.2) * 4;

  return (
    <div
      data-el="AjPackagingBoxCard"
      style={{
        position: "absolute",
        top: 540,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 28,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 28px rgba(18, 23, 42, 0.08)",
        display: "flex",
        alignItems: "center",
        gap: 26,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <svg width="104" height="104" viewBox="0 0 104 104" style={{ flexShrink: 0, transform: `translateY(${bob}px)` }}>
        <rect x="14" y="22" width="76" height="62" rx="14" fill={PALETTE.plumSoft} stroke={PALETTE.plum} strokeWidth="4" />
        <rect x="24" y="12" width="56" height="16" rx="6" fill={PALETTE.plum} />
        <line x1="30" y1="50" x2="74" y2="50" stroke={PALETTE.plum} strokeWidth="4" strokeLinecap="round" />
        <line x1="30" y1="64" x2="62" y2="64" stroke={PALETTE.inkMuted} strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.plum }}>
          IPO #5 • METAL CONTAINERS
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
          A J PACKAGING LTD
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: PALETTE.inkMuted }}>
          ₹54 Cr SME • Subscribed 28.71x
        </div>
      </div>
    </div>
  );
};
