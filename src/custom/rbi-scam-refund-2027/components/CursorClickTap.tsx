import React from "react";
import { interpolate } from "remotion";
import { PALETTE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const CursorClickTap: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1224,
  triggerFrame = 1228,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const tx = interpolate(spr, [0, 1], [140, 0]);
  const ty = interpolate(spr, [0, 1], [120, 0]);
  const tap = elapsed >= 14 && elapsed <= 24 ? 0.85 : 1.0;

  return (
    <div
      data-el="CursorClickTap"
      style={{
        position: "absolute",
        top: 660,
        right: 90,
        pointerEvents: "none",
        transform: `translate(${tx}px, ${ty}px) scale(${tap})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="mouse-click.wav" />
      <svg width={96} height={96} viewBox="0 0 96 96">
        <path
          d="M20 12 L78 46 L48 54 L36 82 Z"
          fill="#FFFFFF"
          stroke={PALETTE.borderDark}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
