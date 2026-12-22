import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const FreshWinnerRibbon: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 520);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.22) * 3;

  return (
    <div
      data-el="FreshWinnerRibbon"
      style={{
        position: "absolute",
        top: 1136,
        left: SAFE.left + 72,
        right: SAFE.right + 72,
        padding: "22px 34px",
        borderRadius: 999,
        backgroundColor: PALETTE.jade,
        border: `3px solid ${PALETTE.borderDark}`,
        textAlign: "center",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: "#FFFFFF" }}>
        +24% LISTING POP TODAY (DEC 9)
      </span>
    </div>
  );
};
