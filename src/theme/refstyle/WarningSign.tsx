import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { exitFactor, popIn, pulseScale } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface WarningSignProps {
  x: number;
  y: number;
  startSec: number;
  endSec: number;
  size?: number;
  text?: string;
}

export const WarningSign: React.FC<WarningSignProps> = ({
  x,
  y,
  startSec,
  endSec,
  size = 280,
  text,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const pulse = pulseScale(frame, fps, startSec, 0.045);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y),
        transform: `translate(-50%, -50%) scale(${scale * pulse * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        filter: "drop-shadow(0 18px 26px rgba(28, 40, 38, 0.28))",
        zIndex: 24,
      }}
    >
      <svg width={size} height={size * 0.9} viewBox="0 0 240 216">
        <path
          d="M107 14 C113 4 127 4 133 14 L228 184 C234 195 226 208 214 208 L26 208 C14 208 6 195 12 184 Z"
          fill={REF_COLORS.red}
        />
        <text
          x="120"
          y="168"
          textAnchor="middle"
          fontFamily={REF_FONT}
          fontWeight={800}
          fontSize="126"
          fill={REF_COLORS.offwhite}
        >
          !
        </text>
      </svg>
      {text ? (
        <div
          style={{
            marginTop: 14,
            backgroundColor: REF_COLORS.red,
            color: REF_COLORS.offwhite,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: Math.round(size * 0.17),
            padding: "10px 26px",
            borderRadius: 14,
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </div>
      ) : null}
    </div>
  );
};
