import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const RetailMythTopChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slideX = interpolate(elapsed, [0, 12], [-40, 0], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="RetailMythTopChip"
      style={{
        position: "absolute",
        top: 0,
        left: -48,
        width: 660,
        height: 120,
        transform: `translateX(${slideX}px) scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.cobalt,
          color: PALETTE.surface,
          borderRadius: "0 999px 999px 0",
          padding: "28px 44px 28px 72px",
          fontFamily: FONT_BODY,
          fontSize: 32,
          fontWeight: 700,
          border: `3.5px solid ${PALETTE.borderDark}`,
          boxShadow: "0 10px 24px rgba(29,78,216,0.22)",
        }}
      >
        AAM SOCH • IPO = GROWTH?
      </div>
    </div>
  );
};
