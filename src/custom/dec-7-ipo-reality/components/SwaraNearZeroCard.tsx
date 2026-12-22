import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const SwaraNearZeroCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, spr } = useWordTrigger(shotStart, 640);
  if (!visible) return null;

  return (
    <div
      data-el="SwaraNearZeroCard"
      style={{
        position: "absolute",
        top: 760,
        left: SAFE.left,
        right: SAFE.right,
        padding: "36px 42px",
        borderRadius: 28,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderDark}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.inkMuted }}>
          DEC 9 LISTING PRICE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink }}>
          ₹111 ➔ ₹112.10
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
          NSE +0.99% • BSE ₹111 (0.00%)
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.saffron, fontVariantNumeric: "tabular-nums" }}>
        ~0%
      </div>
    </div>
  );
};
