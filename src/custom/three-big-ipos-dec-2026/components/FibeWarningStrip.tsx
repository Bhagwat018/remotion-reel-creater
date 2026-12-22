import React from "react";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const FibeWarningStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.02;

  return (
    <div
      data-el="FibeWarningStrip"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 145,
        transform: `scale(${settleScale * pulse})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="switch.wav" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.vermilion,
          color: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 24,
          padding: "28px 40px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_HEADING,
          fontSize: 42,
          fontWeight: 800,
        }}
      >
        <span>PAR FIBE MEIN TWIST!</span>
        <span>OFS EXIT</span>
      </div>
    </div>
  );
};
