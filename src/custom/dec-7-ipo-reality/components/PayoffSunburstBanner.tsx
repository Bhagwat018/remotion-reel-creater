import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const PayoffSunburstBanner: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 885);
  if (!visible) return null;

  const spin = elapsed * 1.8;

  return (
    <div
      data-el="PayoffSunburstBanner"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "30px 40px",
        borderRadius: 28,
        backgroundColor: PALETTE.indigo,
        border: `3px solid ${PALETTE.borderDark}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.saffronSoft }}>
          ASLI SACCHAI // PAYOFF
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.1 }}>
          BHEED SE KAMAI NAHI HOTI
        </div>
      </div>

      <svg width="72" height="72" viewBox="0 0 72 72" style={{ flexShrink: 0, transform: `rotate(${spin}deg)` }}>
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
          <line key={a} x1="36" y1="6" x2="36" y2="16" stroke={PALETTE.saffronSoft} strokeWidth="4" strokeLinecap="round" transform={`rotate(${a} 36 36)`} />
        ))}
        <circle cx="36" cy="36" r="14" fill={PALETTE.saffron} />
      </svg>
    </div>
  );
};
