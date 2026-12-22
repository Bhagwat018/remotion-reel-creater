import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const FollowTechWithGenzCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 1230);
  if (!visible) return null;

  const bellTilt = Math.sin(elapsed * 0.3) * 8;

  return (
    <div
      data-el="FollowTechWithGenzCard"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "42px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 14px 34px rgba(18, 23, 42, 0.10)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 22,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.inkMuted }}>
        DAILY FACT-CHECKED IPO UPDATES
      </div>

      <div
        style={{
          padding: "24px 52px",
          borderRadius: 999,
          backgroundColor: PALETTE.indigo,
          border: `3px solid ${PALETTE.borderDark}`,
          boxShadow: "0 10px 24px rgba(43, 52, 184, 0.25)",
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <svg width="42" height="42" viewBox="0 0 42 42" style={{ transform: `rotate(${bellTilt}deg)` }}>
          <path d="M 21 6 C 13 6, 10 13, 10 24 L 6 30 H 36 L 32 24 C 32 13, 29 6, 21 6 Z" fill={PALETTE.saffronSoft} stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="21" cy="34" r="4" fill="#FFFFFF" />
        </svg>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: "#FFFFFF" }}>
          Follow Tech With GenZ
        </span>
      </div>
    </div>
  );
};
