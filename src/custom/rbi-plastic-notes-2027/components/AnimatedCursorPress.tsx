import React from "react";
import { interpolate } from "remotion";
import { PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const AnimatedCursorPress: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const moveX = interpolate(elapsed, [0, 14], [120, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const moveY = interpolate(elapsed, [0, 14], [110, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tapScale = elapsed >= 14 && elapsed <= 20 ? 0.86 : 1.0;
  const rippleScale = elapsed >= 14 ? interpolate(elapsed, [14, 28], [0.5, 2.2], { extrapolateRight: "clamp" }) : 0;
  const rippleOp = elapsed >= 14 ? interpolate(elapsed, [14, 28], [0.7, 0], { extrapolateRight: "clamp" }) : 0;

  return (
    <div
      data-el="AnimatedCursorPress"
      style={{
        position: "absolute",
        top: 635,
        left: 740,
        width: 120,
        height: 120,
        pointerEvents: "none",
        opacity: spr,
      }}
    >
      <SfxTrigger file="click.mp3" volume={0.16} />
      {rippleScale > 0 && (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            width: 64,
            height: 64,
            borderRadius: "50%",
            border: `4px solid ${PALETTE.ochreSoft}`,
            transform: `scale(${rippleScale})`,
            opacity: rippleOp,
          }}
        />
      )}
      <svg
        width="84"
        height="84"
        viewBox="0 0 84 84"
        style={{ transform: `translate(${moveX}px, ${moveY}px) scale(${tapScale})` }}
      >
        <path
          d="M 16 12 L 66 40 L 42 48 L 32 72 Z"
          fill={PALETTE.ochreSoft}
          stroke={PALETTE.darkBorder}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
