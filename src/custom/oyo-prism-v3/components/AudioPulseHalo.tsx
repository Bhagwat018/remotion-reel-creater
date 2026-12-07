import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE } from "../tokens";

export const AudioPulseHalo: React.FC<{ color?: string }> = ({ color = PALETTE.crimson }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.25) * 0.06;

  return (
    <div
      data-el="AudioPulseHalo"
      data-role="decor"
      style={{
        position: "absolute",
        left: 110,
        top: 260,
        width: 790,
        height: 790,
        borderRadius: "50%",
        border: `6px dashed ${color}`,
        opacity: 0.28,
        transform: `scale(${pulse}) rotate(${frame * 0.4}deg)`,
        pointerEvents: "none",
      }}
    />
  );
};
