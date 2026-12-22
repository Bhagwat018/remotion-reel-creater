import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const MidpointTwistBanner: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, spr } = useWordTrigger(shotStart, 558);
  if (!visible) return null;

  return (
    <div
      data-el="MidpointTwistBanner"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "28px 38px",
        borderRadius: 24,
        backgroundColor: PALETTE.vermilion,
        border: `3px solid ${PALETTE.borderDark}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="switch.wav" volume={0.14} />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: "#FFFFFF" }}>
        MIDPOINT TWIST // SWARA BABY
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.vermilionSoft }}>
        SIZE CUT
      </span>
    </div>
  );
};
