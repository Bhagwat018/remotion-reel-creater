import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const HypeGapWarningBar: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 296);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.22) * 3;

  return (
    <div
      data-el="HypeGapWarningBar"
      style={{
        position: "absolute",
        top: 1132,
        left: SAFE.left + 44,
        right: SAFE.right + 44,
        padding: "22px 36px",
        borderRadius: 999,
        backgroundColor: PALETTE.ink,
        border: `3px solid ${PALETTE.borderDark}`,
        textAlign: "center",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: "#FFFFFF" }}>
        218x BHEED ≠ AUTOMATIC POP
      </span>
    </div>
  );
};
