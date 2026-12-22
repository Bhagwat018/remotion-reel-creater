import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const MarketOpenBellRing: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 436);
  if (!visible) return null;

  const swing = Math.sin(elapsed * 0.45) * 9;

  return (
    <div
      data-el="MarketOpenBellRing"
      style={{
        position: "absolute",
        top: 1094,
        left: SAFE.left + 44,
        right: SAFE.right + 44,
        padding: "24px 36px",
        borderRadius: 26,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.jade}`,
        boxShadow: "0 10px 26px rgba(11, 138, 95, 0.14)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width="58" height="58" viewBox="0 0 58 58" style={{ transform: `rotate(${swing}deg)`, transformOrigin: "29px 10px" }}>
          <path d="M 29 10 C 18 10, 14 20, 14 34 L 8 42 L 50 42 L 44 34 C 44 20, 40 10, 29 10 Z" fill={PALETTE.saffron} stroke={PALETTE.ink} strokeWidth="3" />
          <circle cx="29" cy="46" r="5" fill={PALETTE.ink} />
        </svg>
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.ink }}>
            BSE / NSE OPEN TODAY
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.jade }}>
            Strong institutional & retail demand
          </div>
        </div>
      </div>
    </div>
  );
};
