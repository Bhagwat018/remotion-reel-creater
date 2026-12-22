import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const StateSeatEscalator: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const grow = interpolate(elapsed, [0, 24], [0.55, 1.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const tiers = [
    { label: "Small States", base: 95, color: PALETTE.civicBlue },
    { label: "Mid States", base: 145, color: PALETTE.marigold },
    { label: "Large States", base: 195, color: PALETTE.forest },
  ];

  return (
    <div
      data-el="StateSeatEscalator"
      style={{
        position: "absolute",
        top: 368,
        left: 0,
        width: 984,
        height: 405,
        backgroundColor: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.borderDark}`,
        boxShadow: `8px 8px 0px ${PALETTE.marigold}`,
        padding: 40,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-around",
        gap: 28,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />

      {tiers.map((t) => (
        <div key={t.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: t.color }}>
            +50% ↑
          </div>
          <div
            style={{
              width: "100%",
              height: Math.round(t.base * grow),
              borderRadius: "18px 18px 8px 8px",
              backgroundColor: t.color,
              border: `3px solid ${PALETTE.borderDark}`,
            }}
          />
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
            {t.label}
          </div>
        </div>
      ))}
    </div>
  );
};
