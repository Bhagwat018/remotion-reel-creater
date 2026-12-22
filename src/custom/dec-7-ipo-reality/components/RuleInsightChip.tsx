import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const RuleInsightChip: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, spr } = useWordTrigger(shotStart, 912);
  if (!visible) return null;

  return (
    <div
      data-el="RuleInsightChip"
      style={{
        position: "absolute",
        top: 1126,
        left: SAFE.left + 84,
        right: SAFE.right + 84,
        padding: "22px 34px",
        borderRadius: 999,
        backgroundColor: PALETTE.vermilionSoft,
        border: `3px solid ${PALETTE.vermilion}`,
        textAlign: "center",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.vermilion }}>
        HYPE VS REAL VALUATION
      </span>
    </div>
  );
};
