import React from "react";
import { interpolate } from "remotion";
import { PALETTE } from "../theme";
import { useWordTrigger } from "../motion";

export const ShieldActivateGlow: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 183,
  triggerFrame = 232,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const radiusScale = 1 + (elapsed % 30) * 0.012;
  const opacity = interpolate(spr, [0, 1], [0, 0.9]);

  return (
    <div
      data-el="ShieldActivateGlow"
      style={{
        position: "absolute",
        top: 660,
        left: 340,
        width: 300,
        height: 220,
        pointerEvents: "none",
        opacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={280} height={200} viewBox="0 0 280 200">
        <g transform={`translate(140,100) scale(${radiusScale})`}>
          <polygon
            points="0,-78 68,-39 68,39 0,78 -68,39 -68,-39"
            fill={PALETTE.ceruleanSoft}
            stroke={PALETTE.cerulean}
            strokeWidth={4}
          />
          <polygon
            points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27"
            fill="#FFFFFF"
            stroke={PALETTE.jade}
            strokeWidth={4}
          />
          <path
            d="M-20 2 L-5 17 L24 -14"
            fill="none"
            stroke={PALETTE.jade}
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};
