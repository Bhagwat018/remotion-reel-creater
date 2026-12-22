import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const InflationErosionMeter: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const noteScale = interpolate(elapsed, [0, 30], [1.0, 0.56], { extrapolateClamp: true });
  const wobble = Math.sin(localFrame * 0.35) * 2;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 640,
        padding: "40px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.coral}`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="page-turn.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.coral }}>
          INFLATION EROSION (25 YRS)
        </span>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 30, color: PALETTE.ink }}>
          ~6% CPI / YR
        </span>
      </div>

      {/* Shrinking ₹1,00,000 note */}
      <div
        style={{
          width: 720,
          height: 290,
          borderRadius: 30,
          backgroundColor: PALETTE.coralSoft,
          border: `4px dashed ${PALETTE.coral}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 580,
            height: 210,
            borderRadius: 24,
            backgroundColor: PALETTE.coral,
            color: "#FFFFFF",
            transform: `scale(${noteScale}) rotate(${wobble}deg)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 14px 32px rgba(216, 67, 21, 0.28)",
          }}
        >
          <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 66 }}>₹1,00,000</span>
          <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26 }}>FUTURE VALUE SHRINKS</span>
        </div>
      </div>

      <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 36, color: PALETTE.ink }}>
        TAB KA 1 LAKH GHATTA HAI
      </div>
    </div>
  );
};
