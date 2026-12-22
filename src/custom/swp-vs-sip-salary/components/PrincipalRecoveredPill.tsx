import React from "react";
import { interpolate } from "remotion";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const PrincipalRecoveredPill: React.FC<{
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

  const slideX = interpolate(spr, [0, 1], [-80, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 896,
        left: 0,
        width: 984,
        height: 158,
        padding: "0 44px",
        borderRadius: 30,
        backgroundColor: PALETTE.copperSoft,
        border: `3px solid ${PALETTE.copper}`,
        transform: `translateX(${slideX}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 36, color: PALETTE.ink }}>
        8× AAPKE ₹30L SE ZYADA NIKLE
      </span>
      <span
        style={{
          padding: "10px 22px",
          borderRadius: 16,
          backgroundColor: PALETTE.copper,
          color: "#FFFFFF",
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 28,
        }}
      >
        8.0x
      </span>
    </div>
  );
};
