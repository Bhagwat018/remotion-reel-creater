import React from "react";
import { interpolate } from "remotion";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const PrincipalExemptStamp: React.FC<{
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

  const slam = interpolate(spr, [0, 0.7, 1], [1.45, 0.96, 1]);

  return (
    <div
      style={{
        position: "absolute",
        top: 764,
        left: 0,
        width: 984,
        height: 290,
        padding: "32px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.jadeSoft,
        border: `3px solid ${PALETTE.jade}`,
        transform: `scale(${slam})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 44, color: PALETTE.ink }}>
        PRINCIPAL = 0% TAX
      </div>
      <div
        style={{
          padding: "16px 32px",
          borderRadius: 22,
          backgroundColor: PALETTE.jade,
          color: "#FFFFFF",
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 32,
          transform: "rotate(-3deg)",
        }}
      >
        FIFO VERIFIED
      </div>
    </div>
  );
};
