import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const LawStepTracker: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const blink = Math.sin(elapsed * 0.25) > 0 ? 1 : 0.6;

  return (
    <div
      data-el="LawStepTracker"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 175,
        backgroundColor: PALETTE.surface,
        borderRadius: 26,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: "26px 40px",
        transform: `translateY(${(1 - spr) * 28}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest, backgroundColor: PALETTE.forestSoft, padding: "12px 22px", borderRadius: 16 }}>
        1. Lok Sabha ✓
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest, backgroundColor: PALETTE.forestSoft, padding: "12px 22px", borderRadius: 16 }}>
        2. Rajya Sabha ✓
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.terracotta, backgroundColor: PALETTE.terracottaSoft, padding: "12px 22px", borderRadius: 16, opacity: blink }}>
        3. 14 States ...
      </span>
    </div>
  );
};
