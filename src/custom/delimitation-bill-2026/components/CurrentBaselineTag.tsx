import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const CurrentBaselineTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const floatY = Math.sin(elapsed * 0.14) * 4;

  return (
    <div
      data-el="CurrentBaselineTag"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 225,
        backgroundColor: PALETTE.marigoldSoft,
        borderRadius: 28,
        border: `3.5px solid ${PALETTE.marigold}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 30 + floatY}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: PALETTE.ink }}>
          Ab 543 Se Aage Badhne Ka Waqt
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Har rajya mein barabar badhotri hogi
        </div>
      </div>
      <span
        style={{
          fontFamily: FONT_BODY,
          fontSize: 28,
          fontWeight: 700,
          color: PALETTE.surface,
          backgroundColor: PALETTE.marigold,
          padding: "12px 24px",
          borderRadius: 999,
        }}
      >
        BASELINE
      </span>
    </div>
  );
};
