import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_HEADING, PALETTE, SAFE } from "../theme";

export const OversubscribedStamp: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 248);
  if (!visible) return null;

  const tilt = -2.5 + Math.sin(elapsed * 0.2) * 1.2;

  return (
    <div
      data-el="OversubscribedStamp"
      style={{
        position: "absolute",
        top: 1148,
        left: SAFE.left + 90,
        right: SAFE.right + 90,
        padding: "22px 34px",
        borderRadius: 22,
        backgroundColor: PALETTE.jadeSoft,
        border: `4px solid ${PALETTE.jade}`,
        textAlign: "center",
        transform: `scale(${spr}) rotate(${tilt}deg)`,
        opacity: spr,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.jade, letterSpacing: "0.02em" }}>
        218.26x OVERSUBSCRIBED
      </span>
    </div>
  );
};
