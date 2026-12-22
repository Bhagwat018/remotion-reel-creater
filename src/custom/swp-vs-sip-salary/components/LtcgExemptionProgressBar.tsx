import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const LtcgExemptionProgressBar: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const pct = interpolate(elapsed, [0, 26], [10, 72], { extrapolateClamp: true });

  return (
    <div
      style={{
        position: "absolute",
        top: 584,
        left: 0,
        width: 984,
        height: 290,
        padding: "32px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 32, color: PALETTE.jade }}>
          ₹0 – ₹1.25L: 0% TAX
        </span>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 30, color: PALETTE.copper }}>
          &gt;₹1.25L: 12.5% LTCG
        </span>
      </div>

      <div
        style={{
          width: "100%",
          height: 48,
          borderRadius: 999,
          backgroundColor: PALETTE.copperSoft,
          border: `2px solid ${PALETTE.ink}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            backgroundColor: PALETTE.jade,
          }}
        />
      </div>

      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 26, color: PALETTE.inkMuted }}>
        (Short-term &lt;=12m gains: 20% | Debt funds: slab rate)
      </div>
    </div>
  );
};
