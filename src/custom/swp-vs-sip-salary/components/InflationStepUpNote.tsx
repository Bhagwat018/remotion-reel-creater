import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const InflationStepUpNote: React.FC<{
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

  const slideY = interpolate(spr, [0, 1], [40, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 754,
        left: 0,
        width: 984,
        height: 300,
        padding: "32px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="click.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ultramarine }}>
        OFFICIAL BENCHMARK • RBI CPI TARGET
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 40, color: PALETTE.ink }}>
        4% TARGET (2%–6% BAND)
      </div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 27, color: PALETTE.inkMuted }}>
        6% upper inflation par 25 saal mein buying power ~1/4th ho jaati hai.
      </div>
    </div>
  );
};
