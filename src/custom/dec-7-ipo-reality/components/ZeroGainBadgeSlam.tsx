import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const ZeroGainBadgeSlam: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 292);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.25) * 0.03;

  return (
    <div
      data-el="ZeroGainBadgeSlam"
      style={{
        position: "absolute",
        top: 848,
        left: SAFE.left + 80,
        right: SAFE.right + 80,
        padding: "36px 40px",
        borderRadius: 28,
        backgroundColor: PALETTE.vermilion,
        border: `4px solid ${PALETTE.borderDark}`,
        boxShadow: "0 14px 30px rgba(229, 62, 48, 0.28)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr * pulse}) rotate(${(1 - spr) * 5}deg)`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.vermilionSoft }}>
          NSE LISTING CHANGE
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 500, color: "#FFFFFF" }}>
          BSE opened at ₹173 (+0.58%)
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 800, color: "#FFFFFF", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
        0%
      </div>
    </div>
  );
};
