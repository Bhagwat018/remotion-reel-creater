import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const FoodlinkCateringCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 336);
  if (!visible) return null;

  const steamLift = Math.sin(elapsed * 0.18) * 5;

  return (
    <div
      data-el="FoodlinkCateringCard"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 28,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 30px rgba(18, 23, 42, 0.08)",
        display: "flex",
        alignItems: "center",
        gap: 26,
        transform: `translateX(${interpolate(spr, [0, 1], [-44, 0])}px) scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <svg width="108" height="108" viewBox="0 0 108 108" style={{ flexShrink: 0 }}>
        <rect x="6" y="6" width="96" height="96" rx="24" fill={PALETTE.saffronSoft} stroke={PALETTE.saffron} strokeWidth="3" />
        <path d="M 38 30 C 35 22, 41 18, 39 12" fill="none" stroke={PALETTE.saffron} strokeWidth="3" strokeLinecap="round" transform={`translate(0, ${steamLift * 0.5})`} />
        <path d="M 54 28 C 51 20, 57 16, 55 10" fill="none" stroke={PALETTE.saffron} strokeWidth="3" strokeLinecap="round" transform={`translate(0, ${-steamLift * 0.5})`} />
        <path d="M 70 30 C 67 22, 73 18, 71 12" fill="none" stroke={PALETTE.saffron} strokeWidth="3" strokeLinecap="round" transform={`translate(0, ${steamLift * 0.5})`} />
        <path d="M 24 72 A 30 30 0 0 1 84 72 Z" fill={PALETTE.saffron} />
        <rect x="20" y="74" width="68" height="8" rx="4" fill={PALETTE.ink} />
        <circle cx="54" cy="40" r="5" fill={PALETTE.ink} />
      </svg>

      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.saffron }}>
          IPO #2 • HOSPITALITY & CATERING
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.12 }}>
          FOODLINK F&B
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted }}>
          Issue ₹191 ➔ Open ₹192 • 3.10x Sub
        </div>
      </div>
    </div>
  );
};
