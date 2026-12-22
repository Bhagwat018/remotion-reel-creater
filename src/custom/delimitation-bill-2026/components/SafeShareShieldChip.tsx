import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const SafeShareShieldChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const floatY = Math.sin(elapsed * 0.14) * 3;

  return (
    <div
      data-el="SafeShareShieldChip"
      style={{
        position: "absolute",
        bottom: 0,
        left: 72,
        width: 840,
        height: 152,
        backgroundColor: PALETTE.surface,
        borderRadius: 26,
        border: `4px solid ${PALETTE.marigold}`,
        padding: "24px 40px",
        transform: `scale(${spr}) translateY(${floatY}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.ink }}>
        Sabhi Rajyon Ka Bharosa Jeeta
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest, backgroundColor: PALETTE.forestSoft, padding: "10px 20px", borderRadius: 999 }}>
        PROTECTED
      </span>
    </div>
  );
};
