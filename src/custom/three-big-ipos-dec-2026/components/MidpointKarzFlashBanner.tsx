import React from "react";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const MidpointKarzFlashBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.02;

  return (
    <div
      data-el="MidpointKarzFlashBanner"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 160,
        transform: `scale(${settleScale * pulse})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="switch.wav" volume={0.15} />
      <div
        style={{
          backgroundColor: PALETTE.vermilion,
          color: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 26,
          padding: "28px 40px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: `8px 8px 0px ${PALETTE.borderDark}`,
        }}
      >
        <span style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800 }}>
          OYO KA BADA TWIST!
        </span>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, backgroundColor: PALETTE.surface, color: PALETTE.vermilion, padding: "8px 20px", borderRadius: 99 }}>
          75% KARZ
        </span>
      </div>
    </div>
  );
};
