import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { PALETTE } from "../theme";

export const CtaTapCursor: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 1255);
  if (!visible) return null;

  const cx = interpolate(elapsed, [0, 18], [820, 680], { extrapolateRight: "clamp" });
  const cy = interpolate(elapsed, [0, 18], [720, 610], { extrapolateRight: "clamp" });
  const tapScale = elapsed >= 18 && elapsed <= 26 ? 0.84 : 1;
  const rippleR = elapsed >= 18 ? interpolate(elapsed, [18, 34], [8, 42], { extrapolateRight: "clamp" }) : 0;
  const rippleOp = elapsed >= 18 ? interpolate(elapsed, [18, 34], [0.85, 0], { extrapolateRight: "clamp" }) : 0;

  return (
    <div
      data-el="CtaTapCursor"
      style={{
        position: "absolute",
        top: cy,
        left: cx,
        pointerEvents: "none",
        opacity: spr,
      }}
    >
      <SfxHit file="mouse-click.wav" volume={0.14} />
      <svg width="90" height="90" viewBox="0 0 90 90">
        {rippleR > 0 && (
          <circle cx="24" cy="24" r={rippleR} fill="none" stroke={PALETTE.saffron} strokeWidth="4" opacity={rippleOp} />
        )}
        <g transform={`scale(${tapScale})`} style={{ transformOrigin: "24px 24px" }}>
          <polygon points="18,14 18,64 32,50 44,72 54,67 42,45 62,45" fill="#FFFFFF" stroke={PALETTE.ink} strokeWidth="4" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
};
