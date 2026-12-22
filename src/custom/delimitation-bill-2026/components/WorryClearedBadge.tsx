import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const WorryClearedBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.16) * 0.02;

  return (
    <div
      data-el="WorryClearedBadge"
      style={{
        position: "absolute",
        bottom: 0,
        left: 40,
        width: 904,
        height: 180,
        backgroundColor: PALETTE.forest,
        color: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: "28px 40px",
        transform: `translateY(${(1 - spr) * 28}px) scale(${pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 700 }}>
        Regional Balance Maintained ✓
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, backgroundColor: PALETTE.surface, color: PALETTE.forest, padding: "10px 20px", borderRadius: 999 }}>
        AGREED
      </span>
    </div>
  );
};
