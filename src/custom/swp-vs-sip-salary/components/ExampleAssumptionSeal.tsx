import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const ExampleAssumptionSeal: React.FC<{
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

  const slamScale = interpolate(spr, [0, 0.7, 1], [1.6, 0.94, 1]);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 170,
        padding: "26px 40px",
        borderRadius: 30,
        backgroundColor: PALETTE.copperSoft,
        border: `3px solid ${PALETTE.copper}`,
        transform: `scale(${slamScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="click.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 25, color: PALETTE.copper }}>
          HYPOTHETICAL MATH EXAMPLE
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 44, color: PALETTE.ink }}>
          MAAN LIJIYE YE NUMBERS
        </div>
      </div>
      <div
        style={{
          padding: "12px 24px",
          borderRadius: 18,
          backgroundColor: PALETTE.copper,
          color: "#FFFFFF",
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 28,
          transform: "rotate(-3deg)",
        }}
      >
        EXAMPLE ONLY
      </div>
    </div>
  );
};
