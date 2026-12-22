import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const Dec3ListingTag: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 364);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.2) * 3;

  return (
    <div
      data-el="Dec3ListingTag"
      style={{
        position: "absolute",
        top: 1126,
        left: SAFE.left + 84,
        right: SAFE.right + 84,
        padding: "24px 36px",
        borderRadius: 999,
        backgroundColor: PALETTE.saffronSoft,
        border: `3px solid ${PALETTE.saffron}`,
        textAlign: "center",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
        LISTED DEC 3 • BARELY +₹1 MOVE
      </span>
    </div>
  );
};
