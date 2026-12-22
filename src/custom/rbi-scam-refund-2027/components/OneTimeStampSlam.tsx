import React from "react";
import { interpolate } from "remotion";
import { FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const OneTimeStampSlam: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 687,
  triggerFrame = 691,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slamScale = interpolate(spr, [0, 1], [1.9, 1]);
  const shake = elapsed < 8 ? Math.sin(elapsed * 2.2) * 5 : 0;

  return (
    <div
      data-el="OneTimeStampSlam"
      style={{
        position: "absolute",
        top: 615,
        right: 40,
        border: `6px solid ${PALETTE.vermilion}`,
        backgroundColor: "rgba(255,255,255,0.95)",
        color: PALETTE.vermilion,
        borderRadius: 22,
        padding: "18px 34px",
        transform: `rotate(10deg) scale(${slamScale}) translateX(${shake}px)`,
        opacity: spr,
        boxShadow: `6px 6px 0px ${PALETTE.ink}`,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="switch.wav" />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
        1X ONLY!
      </div>
    </div>
  );
};
