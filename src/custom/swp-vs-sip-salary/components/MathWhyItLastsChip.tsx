import React from "react";
import { interpolate } from "remotion";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const MathWhyItLastsChip: React.FC<{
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

  const scale = interpolate(spr, [0, 1], [0.85, 1]);

  return (
    <div
      style={{
        position: "absolute",
        top: 900,
        left: 0,
        width: 984,
        height: 154,
        padding: "0 44px",
        borderRadius: 28,
        backgroundColor: PALETTE.ultramarineSoft,
        border: `3px solid ${PALETTE.ultramarine}`,
        transform: `scale(${scale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <SfxCue file="click.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 36, color: PALETTE.ultramarine }}>
        GROWTH RATE (10%) &gt; WITHDRAWAL RATE (~6.3%)
      </span>
    </div>
  );
};
