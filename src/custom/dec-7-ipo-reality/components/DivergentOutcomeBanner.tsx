import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const DivergentOutcomeBanner: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 180);
  if (!visible) return null;

  return (
    <div
      data-el="DivergentOutcomeBanner"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "36px 40px",
        borderRadius: 28,
        backgroundColor: PALETTE.ink,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 28px rgba(18, 23, 42, 0.14)",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="switch.wav" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.saffronSoft }}>
            PLOT TWIST // DEC LISTINGS
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.1 }}>
            HAR NATEEJA ALAG RAHA
          </div>
        </div>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 20,
            backgroundColor: PALETTE.saffron,
            transform: `rotate(${elapsed * 2.5}deg)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="36" height="36" viewBox="0 0 36 36">
            <path d="M 6 18 L 18 6 L 30 18 M 18 6 L 18 30" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
};
