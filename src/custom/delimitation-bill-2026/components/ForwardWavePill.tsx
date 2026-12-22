import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const ForwardWavePill: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.03;

  return (
    <div
      data-el="ForwardWavePill"
      style={{
        position: "absolute",
        bottom: 0,
        left: 72,
        width: 840,
        height: 175,
        backgroundColor: PALETTE.terracotta,
        color: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: "28px 40px",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 700 }}>
        Forward Karo Abhi →
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, backgroundColor: PALETTE.surface, color: PALETTE.terracotta, padding: "10px 22px", borderRadius: 999 }}>
        SAVE & SHARE
      </span>
    </div>
  );
};
