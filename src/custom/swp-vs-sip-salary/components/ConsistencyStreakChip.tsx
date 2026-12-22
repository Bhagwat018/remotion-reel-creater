import React from "react";
import { interpolate } from "remotion";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const ConsistencyStreakChip: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const slideY = interpolate(spr, [0, 1], [40, 0]);
  const scale = 1 + Math.sin(localFrame * 0.16) * 0.02;

  return (
    <div
      style={{
        position: "absolute",
        top: 892,
        left: 0,
        width: 984,
        height: 162,
        borderRadius: 30,
        backgroundColor: PALETTE.copperSoft,
        border: `3px solid ${PALETTE.copper}`,
        transform: `translateY(${slideY}px) scale(${scale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 44px",
      }}
    >
      <SfxCue file="click.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 38, color: PALETTE.ink }}>
        300 MONTHLY INSTALLMENTS
      </span>
      <span
        style={{
          padding: "12px 24px",
          borderRadius: 18,
          backgroundColor: PALETTE.copper,
          color: "#FFFFFF",
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 28,
        }}
      >
        STREAK
      </span>
    </div>
  );
};
