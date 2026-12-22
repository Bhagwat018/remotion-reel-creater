import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const ResearchOwnBadge: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, spr } = useWordTrigger(shotStart, 1141);
  if (!visible) return null;

  return (
    <div
      data-el="ResearchOwnBadge"
      style={{
        position: "absolute",
        top: 1094,
        left: SAFE.left + 84,
        right: SAFE.right + 84,
        padding: "22px 34px",
        borderRadius: 999,
        backgroundColor: PALETTE.indigo,
        border: `3px solid ${PALETTE.borderDark}`,
        textAlign: "center",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: "#FFFFFF" }}>
        DECISION AAPKA • RESEARCH AAPKI
      </span>
    </div>
  );
};
