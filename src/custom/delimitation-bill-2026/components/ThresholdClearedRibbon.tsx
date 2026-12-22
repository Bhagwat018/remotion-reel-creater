import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const ThresholdClearedRibbon: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const glow = 1 + Math.sin(elapsed * 0.16) * 0.02;

  return (
    <div
      data-el="ThresholdClearedRibbon"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 310,
        backgroundColor: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.forest}`,
        boxShadow: `8px 8px 0px ${PALETTE.forest}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 32}px) scale(${glow})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest }}>
          SPECIAL MAJORITY CLEARED
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 700, color: PALETTE.ink }}>
          353 Chahiye, Mile 363!
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Zaroorat se 10 vote zyada paksh mein pade
        </div>
      </div>

      <div
        style={{
          backgroundColor: PALETTE.forestSoft,
          border: `3px solid ${PALETTE.forest}`,
          borderRadius: 22,
          padding: "20px 30px",
          fontFamily: FONT_HEADING,
          fontSize: 48,
          fontWeight: 700,
          color: PALETTE.forest,
        }}
      >
        +10
      </div>
    </div>
  );
};
