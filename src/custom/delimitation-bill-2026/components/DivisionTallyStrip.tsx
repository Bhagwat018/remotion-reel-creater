import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const DivisionTallyStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.16) * 0.02;

  return (
    <div
      data-el="DivisionTallyStrip"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 170,
        backgroundColor: PALETTE.ink,
        color: PALETTE.surface,
        borderRadius: 26,
        padding: "28px 40px",
        transform: `translateY(${(1 - spr) * 28}px) scale(${pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 700, color: PALETTE.forestSoft }}>
        363 HAAN
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.marigoldSoft }}>
        VS
      </span>
      <span style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 700, color: PALETTE.terracottaSoft }}>
        166 KHILAF
      </span>
    </div>
  );
};
