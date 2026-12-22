import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useWordTrigger } from "../motion";

export const AssumedGrowthFootnote: React.FC<{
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

  const slideY = interpolate(spr, [0, 1], [34, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 902,
        left: 0,
        width: 984,
        height: 152,
        padding: "24px 40px",
        borderRadius: 28,
        backgroundColor: PALETTE.copperSoft,
        border: `3px solid ${PALETTE.copper}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 30, color: PALETTE.ink }}>
          EXAMPLE CALCULATION NOTE
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 26, color: PALETTE.inkMuted }}>
          Market returns upar-neeche hote hain — 12% fixed nahi hai.
        </div>
      </div>
      <div
        style={{
          padding: "10px 22px",
          borderRadius: 16,
          backgroundColor: PALETTE.copper,
          color: "#FFFFFF",
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 24,
        }}
      >
        HYPOTHETICAL
      </div>
    </div>
  );
};
