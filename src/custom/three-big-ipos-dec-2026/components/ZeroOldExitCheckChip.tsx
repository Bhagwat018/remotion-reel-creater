import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useWordTrigger } from "../motion";

export const ZeroOldExitCheckChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slideX = interpolate(elapsed, [0, 12], [-40, 0], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="ZeroOldExitCheckChip"
      style={{
        position: "absolute",
        top: 510,
        left: 0,
        width: 984,
        height: 185,
        transform: `translateX(${slideX}px) scale(${settleScale})`,
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `3.5px solid ${PALETTE.borderDark}`,
          borderRadius: 26,
          padding: "28px 40px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>
            0% Purane Malik Exit
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
            Koi OFS nahi — poora paisa company mein aayega
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.cobalt }}>
          ✓
        </div>
      </div>
    </div>
  );
};
