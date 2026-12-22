import React from "react";
import { interpolate } from "remotion";
import { PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const CursorTapClick: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="CursorTapClick"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="mouse-click.wav"
    style={{ top: 530, right: 130, width: 120, height: 120 }}
  >
    {({ elapsed }) => {
      const y = interpolate(elapsed, [0, 14], [70, 0], { extrapolateRight: "clamp" });
      const ring = interpolate(elapsed, [12, 28], [0.4, 1.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const ringOp = interpolate(elapsed, [12, 28], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return (
        <div style={{ position: "relative", width: 120, height: 120 }}>
          {elapsed >= 12 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 64,
                height: 64,
                borderRadius: "50%",
                border: `4px solid ${PALETTE.emerald}`,
                transform: `scale(${ring})`,
                opacity: ringOp,
              }}
            />
          )}
          <svg width="72" height="72" viewBox="0 0 24 24" fill={PALETTE.ink} stroke={PALETTE.surface} strokeWidth="1.5" style={{ transform: `translateY(${y}px)` }}>
            <path d="M5 3l14 9-6 2-3 6-5-17z" />
          </svg>
        </div>
      );
    }}
  </WordRevealBox>
);
