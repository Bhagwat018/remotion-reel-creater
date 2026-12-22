import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const WeakDemandChip: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 646);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.22) * 3;

  return (
    <div
      data-el="WeakDemandChip"
      style={{
        position: "absolute",
        top: 1126,
        left: SAFE.left + 84,
        right: SAFE.right + 84,
        padding: "22px 34px",
        borderRadius: 999,
        backgroundColor: PALETTE.ink,
        border: `3px solid ${PALETTE.borderDark}`,
        textAlign: "center",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: "#FFFFFF" }}>
        KAM BHEED • LAGBHAG FLAT DEBUT
      </span>
    </div>
  );
};
