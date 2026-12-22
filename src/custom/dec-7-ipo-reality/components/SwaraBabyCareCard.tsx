import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const SwaraBabyCareCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, spr } = useWordTrigger(shotStart, 564);
  if (!visible) return null;

  return (
    <div
      data-el="SwaraBabyCareCard"
      style={{
        position: "absolute",
        top: 526,
        left: SAFE.left,
        right: SAFE.right,
        padding: "36px 40px",
        borderRadius: 28,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        display: "flex",
        alignItems: "center",
        gap: 24,
        transform: `translateX(${interpolate(spr, [0, 1], [-44, 0])}px) scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <svg width="96" height="96" viewBox="0 0 96 96" style={{ flexShrink: 0 }}>
        <path d="M 48 10 L 82 24 V 50 C 82 70 66 82 48 88 C 30 82 14 70 14 50 V 24 Z" fill={PALETTE.vermilionSoft} stroke={PALETTE.vermilion} strokeWidth="4" />
        <circle cx="48" cy="48" r="16" fill={PALETTE.vermilion} />
        <path d="M 41 48 L 46 53 L 56 42" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.vermilion }}>
          IPO #4 • HYGIENE & DIAPERS
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
          SWARA BABY PRODUCTS
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
          Issue Price: ₹111 • Listed Today Dec 9
        </div>
      </div>
    </div>
  );
};
