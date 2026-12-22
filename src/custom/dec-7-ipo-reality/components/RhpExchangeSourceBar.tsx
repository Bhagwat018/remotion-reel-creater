import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const RhpExchangeSourceBar: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, spr } = useWordTrigger(shotStart, 1136);
  if (!visible) return null;

  return (
    <div
      data-el="RhpExchangeSourceBar"
      style={{
        position: "absolute",
        top: 794,
        left: SAFE.left,
        right: SAFE.right,
        padding: "36px 40px",
        borderRadius: 28,
        backgroundColor: PALETTE.bgSand,
        border: `3px solid ${PALETTE.borderDark}`,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.ink, marginBottom: 10 }}>
        VERIFIED SOURCES (DEC 2026)
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: PALETTE.inkMuted }}>
        Source: RHP / NSE / BSE / Chittorgarh / Groww (Dec 3–9, 2026)
      </div>
    </div>
  );
};
