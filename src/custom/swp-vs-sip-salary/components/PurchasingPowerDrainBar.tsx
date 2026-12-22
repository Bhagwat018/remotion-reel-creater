import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const PurchasingPowerDrainBar: React.FC<{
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

  const pct = interpolate(elapsed, [0, 28], [100, 23.3], { extrapolateClamp: true });

  return (
    <div
      style={{
        position: "absolute",
        top: 674,
        left: 0,
        width: 984,
        height: 380,
        padding: "36px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.coralSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.coral }}>
          BUYING POWER LEFT
        </span>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 48, color: PALETTE.coral, fontVariantNumeric: "tabular-nums" }}>
          {pct.toFixed(1)}%
        </span>
      </div>

      <div
        style={{
          width: "100%",
          height: 54,
          borderRadius: 999,
          backgroundColor: "#FFFFFF",
          border: `3px solid ${PALETTE.ink}`,
          overflow: "hidden",
          padding: 5,
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: 999,
            backgroundColor: PALETTE.coral,
          }}
        />
      </div>

      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted }}>
        Mehangai har saal aapke paise ki kharidne ki taqat kam karti hai.
      </div>
    </div>
  );
};
