import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const CuriosityPulseBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const ringScale = 1 + Math.sin(elapsed * 0.2) * 0.06;

  return (
    <div
      data-el="CuriosityPulseBadge"
      style={{
        position: "absolute",
        bottom: 6,
        right: 0,
        width: 404,
        height: 224,
        backgroundColor: PALETTE.forest,
        color: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: 36,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div
        style={{
          width: 82,
          height: 82,
          borderRadius: "50%",
          backgroundColor: PALETTE.marigoldSoft,
          border: `4px solid ${PALETTE.marigold}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_HEADING,
          fontSize: 48,
          fontWeight: 700,
          color: PALETTE.terracotta,
          transform: `scale(${ringScale})`,
        }}
      >
        ?
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, textAlign: "center" }}>
        KAISE PASS HUA?
      </div>
    </div>
  );
};
