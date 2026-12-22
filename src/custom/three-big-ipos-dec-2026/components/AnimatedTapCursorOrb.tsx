import React from "react";
import { interpolate } from "remotion";
import { PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const AnimatedTapCursorOrb: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const moveX = interpolate(elapsed, [0, 14], [140, 0], { extrapolateRight: "clamp" });
  const moveY = interpolate(elapsed, [0, 14], [140, 0], { extrapolateRight: "clamp" });
  const tapScale = elapsed >= 14 && elapsed <= 20 ? 0.85 : 1;

  return (
    <div data-el="AnimatedTapCursorOrb" style={{ position: "absolute", top: 360, left: 520, width: 140, height: 140, transform: `translate(${moveX}px, ${moveY}px) scale(${settleScale * tapScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="mouse-click.wav" volume={0.16} />
      <svg width="110" height="110" viewBox="0 0 110 110">
        <circle cx="55" cy="55" r="46" fill={PALETTE.vermilionSoft} stroke={PALETTE.vermilion} strokeWidth="5" opacity="0.85" />
        <polygon points="40,30 82,58 58,64 52,86" fill={PALETTE.surface} stroke={PALETTE.borderDark} strokeWidth="5" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
