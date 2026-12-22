import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const BudgetSec112AChip: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const slideY = interpolate(spr, [0, 1], [32, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 906,
        left: 0,
        width: 984,
        height: 148,
        padding: "0 44px",
        borderRadius: 28,
        backgroundColor: PALETTE.jadeSoft,
        border: `3px solid ${PALETTE.jade}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="click.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 32, color: PALETTE.ink }}>
        SECTION 112A • BUDGET 2026 UNCHANGED
      </span>
      <span
        style={{
          padding: "10px 22px",
          borderRadius: 16,
          backgroundColor: PALETTE.jade,
          color: "#FFFFFF",
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 25,
        }}
      >
        VERIFIED
      </span>
    </div>
  );
};
