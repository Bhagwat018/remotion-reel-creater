import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useWordTrigger } from "../motion";

export const ExpandExpectationCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slideY = interpolate(elapsed, [0, 12], [40, 0], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="ExpandExpectationCard"
      style={{
        position: "absolute",
        top: 695,
        left: 0,
        width: 984,
        height: 340,
        transform: `translateY(${slideY}px) scale(${settleScale})`,
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.surfaceTint,
          border: `3.5px solid ${PALETTE.borderDark}`,
          borderRadius: 28,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.ink }}>
          Naye Factory • Naye Product • Zyada Kaam
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Log maante hain ki poora paisa business badhane mein lagta hai.
        </div>
      </div>
    </div>
  );
};
