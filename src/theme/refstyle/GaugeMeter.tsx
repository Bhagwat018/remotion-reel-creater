import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface GaugeMeterProps {
  label?: string;
  value?: number;
  max?: number;
  suffix?: string;
  prefix?: string;
  sublabel?: string;
  color?: string;
  decimals?: number;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const GaugeMeter: React.FC<GaugeMeterProps> = ({
  label = "GMP",
  value = 27,
  max = 50,
  suffix = "%",
  prefix = "+",
  sublabel = "Expected Listing Gain",
  color = "green",
  decimals = 0,
  x = 0.5,
  y = 0.52,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const { value: curVal, progress } = countValue(frame, fps, startSec + 0.12, 1.3, 0, value);

  const fill = resolveRefColor(color, REF_COLORS.green);
  const frac = Math.min(Math.max((value / Math.max(max, 1)) * progress, 0), 1);
  // Semicircle path length for r=120: pi * 120 = 376.99
  const arcLen = Math.PI * 120;
  const dashOffset = arcLen * (1 - frac);
  // Angle from -90deg (left) to +90deg (right)
  const needleDeg = -90 + frac * 180;

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 780,
        height: 360,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "24px 36px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      <div
        style={{
          fontFamily: REF_FONT,
          fontWeight: 800,
          fontSize: 38,
          color: REF_COLORS.ink,
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </div>

      <div style={{ position: "relative", width: 320, height: 155 }}>
        <svg width="320" height="155" viewBox="0 0 320 165">
          {/* Background track arc */}
          <path
            d="M 40 150 A 120 120 0 0 1 280 150"
            fill="none"
            stroke="#DFDCD0"
            strokeWidth="26"
            strokeLinecap="round"
          />
          {/* Active animated arc */}
          <path
            d="M 40 150 A 120 120 0 0 1 280 150"
            fill="none"
            stroke={fill}
            strokeWidth="26"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={dashOffset}
          />
          {/* Needle */}
          <g transform={`translate(160, 150) rotate(${needleDeg})`}>
            <polygon points="-7,0 7,0 0,-102" fill={REF_COLORS.ink} />
            <circle cx="0" cy="0" r="14" fill={REF_COLORS.ink} />
          </g>
        </svg>
      </div>

      <div
        style={{
          textAlign: "center",
          fontFamily: REF_FONT,
          fontWeight: 800,
          fontSize: 56,
          lineHeight: 1.0,
          color: fill,
        }}
      >
        {`${prefix}${decimals > 0 ? curVal.toFixed(decimals) : Math.round(curVal)}${suffix}`}
      </div>

      <div
        style={{
          fontFamily: REF_FONT,
          fontWeight: 700,
          fontSize: 36,
          color: "#57554E",
        }}
      >
        {sublabel}
      </div>
    </div>
  );
};
