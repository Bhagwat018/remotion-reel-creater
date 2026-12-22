import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const DebtOfsFootprintChip: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, spr } = useWordTrigger(shotStart, 795);
  if (!visible) return null;

  return (
    <div
      data-el="DebtOfsFootprintChip"
      style={{
        position: "absolute",
        top: 1126,
        left: SAFE.left + 44,
        right: SAFE.right + 44,
        padding: "22px 34px",
        borderRadius: 999,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        textAlign: "center",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
        ₹600 Cr Fresh + ₹512.6 Cr OFS • Band ₹450–₹473
      </span>
    </div>
  );
};
