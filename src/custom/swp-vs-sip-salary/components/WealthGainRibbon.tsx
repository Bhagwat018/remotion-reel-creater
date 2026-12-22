import React from "react";
import { interpolate } from "remotion";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const WealthGainRibbon: React.FC<{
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

  const scaleX = interpolate(spr, [0, 1], [0.6, 1]);

  return (
    <div
      style={{
        position: "absolute",
        top: 922,
        left: 0,
        width: 984,
        height: 134,
        borderRadius: 28,
        backgroundColor: PALETTE.jadeSoft,
        border: `3px solid ${PALETTE.jade}`,
        transform: `scaleX(${scaleX})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 40px",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 36, color: PALETTE.ink }}>
        AB IS CORPUS SE SHURU HOGA SWP ➔
      </span>
    </div>
  );
};
