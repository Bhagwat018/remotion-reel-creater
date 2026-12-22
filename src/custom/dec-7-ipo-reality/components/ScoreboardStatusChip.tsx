import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const ScoreboardStatusChip: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 185);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.22) * 4;

  return (
    <div
      data-el="ScoreboardStatusChip"
      style={{
        position: "absolute",
        top: 1176,
        left: SAFE.left + 40,
        right: SAFE.right + 40,
        padding: "22px 34px",
        borderRadius: 999,
        backgroundColor: PALETTE.jade,
        border: `3px solid ${PALETTE.borderDark}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: PALETTE.saffronSoft }} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: "#FFFFFF" }}>
        SAME WEEK • WILDLY DIFFERENT LISTINGS
      </span>
    </div>
  );
};
