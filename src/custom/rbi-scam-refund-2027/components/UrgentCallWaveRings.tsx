import React from "react";
import { interpolate } from "remotion";
import { PALETTE } from "../theme";
import { useWordTrigger } from "../motion";

export const UrgentCallWaveRings: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 621,
  triggerFrame = 640,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const r1 = 22 + (elapsed % 24) * 1.4;
  const op1 = interpolate(elapsed % 24, [0, 24], [0.85, 0.1]);

  return (
    <div
      data-el="UrgentCallWaveRings"
      style={{
        position: "absolute",
        top: 525,
        right: 52,
        width: 140,
        height: 140,
        pointerEvents: "none",
        opacity: spr,
      }}
    >
      <svg width={140} height={140} viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={r1} fill="none" stroke={PALETTE.jade} strokeWidth={5} opacity={op1} />
        <circle cx="70" cy="70" r={30} fill={PALETTE.jade} stroke={PALETTE.borderDark} strokeWidth={4} />
        <path
          d="M57 56 C57 54 62 52 64 55 L67 61 C68 63 65 65 64 67 C66 71 69 74 73 76 C75 75 77 72 79 73 L85 76 C88 78 86 83 84 83 C72 84 56 68 57 56 Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};
