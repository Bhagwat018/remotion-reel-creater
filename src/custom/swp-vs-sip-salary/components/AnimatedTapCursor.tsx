import React from "react";
import { interpolate } from "remotion";
import { PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const AnimatedTapCursor: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame, false, shotEndFrame);
  if (!visible) return null;

  const x = interpolate(elapsed, [0, 14], [910, 815], { extrapolateClamp: true });
  const y = interpolate(elapsed, [0, 14], [710, 588], { extrapolateClamp: true });
  const clickScale = elapsed >= 14 && elapsed <= 20 ? 0.84 : 1.0;
  const rippleScale = elapsed >= 14 ? interpolate(elapsed, [14, 28], [0.4, 2.2], { extrapolateClamp: true }) : 0;
  const rippleOp = elapsed >= 14 ? interpolate(elapsed, [14, 28], [0.8, 0], { extrapolateClamp: true }) : 0;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: spr }}>
      <SfxCue file="mouse-click.wav" triggerLocalFrame={triggerFrame - shotStart + 14} volume={0.18} />
      {elapsed >= 14 && (
        <div
          style={{
            position: "absolute",
            left: 815 - 32,
            top: 588 - 32,
            width: 64,
            height: 64,
            borderRadius: "50%",
            border: `4px solid ${PALETTE.ink}`,
            transform: `scale(${rippleScale})`,
            opacity: rippleOp,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `scale(${clickScale})`,
          transformOrigin: "top left",
        }}
      >
        <svg width="68" height="68" viewBox="0 0 68 68">
          <path
            d="M 10 8 L 54 30 L 34 36 L 26 56 Z"
            fill="#FFFFFF"
            stroke={PALETTE.ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
