import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_HEADING, PALETTE, SAFE } from "../theme";

export const PausedGrowthStamp: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 997);
  if (!visible) return null;

  const tilt = -2 + Math.sin(elapsed * 0.22) * 1;

  return (
    <div
      data-el="PausedGrowthStamp"
      style={{
        position: "absolute",
        top: 1094,
        left: SAFE.left + 84,
        right: SAFE.right + 84,
        padding: "24px 36px",
        borderRadius: 24,
        backgroundColor: PALETTE.vermilion,
        border: `4px solid ${PALETTE.borderDark}`,
        textAlign: "center",
        transform: `scale(${spr}) rotate(${tilt}deg)`,
        opacity: spr,
      }}
    >
      <SfxHit file="switch.wav" volume={0.14} />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: "#FFFFFF" }}>
        BADHAT RUKI • 0% ON NSE
      </span>
    </div>
  );
};
