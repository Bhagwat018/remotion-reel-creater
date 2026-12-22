import React from "react";
import { interpolate } from "remotion";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const KahaniAlagWarningSeal: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slam = interpolate(elapsed, [0, 8], [1.22, 1], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="KahaniAlagWarningSeal"
      style={{
        position: "absolute",
        top: 726,
        left: 60,
        width: 864,
        height: 280,
        transform: `scale(${settleScale * slam}) rotate(-2deg)`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.vermilion,
          color: PALETTE.surface,
          border: `5px solid ${PALETTE.borderDark}`,
          borderRadius: 28,
          padding: 40,
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          boxShadow: `10px 10px 0px ${PALETTE.borderDark}`,
          fontFamily: FONT_HEADING,
          fontSize: 58,
          fontWeight: 800,
        }}
      >
        KAHANI BILKUL ALAG HAI!
      </div>
    </div>
  );
};
