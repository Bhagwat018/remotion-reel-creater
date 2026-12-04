import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor } from "./anim";
import { REF_CANVAS, REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface LineChartProps {
  points: [number, number][];
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  color?: string;
  startSec: number;
  endSec: number;
  drawDur?: number;
  dots?: number[];
}

export const LineChart: React.FC<LineChartProps> = ({
  points,
  x = 0.5,
  y = 0.35,
  w = 880,
  h = 450,
  color = "red",
  startSec,
  endSec,
  drawDur = 2.0,
  dots = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec || !points || points.length < 2) return null;

  const p = Math.min(Math.max((t - startSec) / Math.max(drawDur, 0.1), 0), 1);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);

  const mx = w * 0.06;
  const xy: [number, number][] = points.map(([px, py]) => [
    mx + px * (w - 2 * mx),
    h * 0.12 + py * h * 0.76,
  ]);
  const pathD = xy.map(([px, py], idx) => `${idx === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`).join(" ");

  // Compute polyline arc-length progress position for leading tip dot
  const segLens: number[] = [];
  let totalLen = 0;
  for (let i = 0; i < xy.length - 1; i++) {
    const d = Math.hypot(xy[i + 1][0] - xy[i][0], xy[i + 1][1] - xy[i][1]);
    segLens.push(d);
    totalLen += d;
  }
  let targetDist = p * totalLen;
  let tipX = xy[0][0];
  let tipY = xy[0][1];
  for (let i = 0; i < segLens.length; i++) {
    if (targetDist <= segLens[i] || i === segLens.length - 1) {
      const ratio = segLens[i] > 0 ? Math.min(Math.max(targetDist / segLens[i], 0), 1) : 1;
      tipX = xy[i][0] + (xy[i + 1][0] - xy[i][0]) * ratio;
      tipY = xy[i][1] + (xy[i + 1][1] - xy[i][1]) * ratio;
      break;
    }
    targetDist -= segLens[i];
  }

  const strokeHex = resolveRefColor(color, REF_COLORS.red);

  return (
    <div
      style={{
        position: "absolute",
        left: x <= 1.05 ? x * REF_CANVAS.width : resolveFracX(x),
        top: resolveFracY(y) + dy,
        width: w,
        height: h,
        transform: `translate(-50%, -50%) scale(${0.96 + 0.04 * ex})`,
        opacity: ex,
        zIndex: 17,
        pointerEvents: "none",
      }}
    >
      <svg width={w} height={h} style={{ overflow: "visible" }}>
        <path
          d={pathD}
          fill="none"
          stroke={strokeHex}
          strokeWidth={13}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - p}
        />
        {/* Active drawing leading dot */}
        <circle cx={tipX} cy={tipY} r={16} fill={strokeHex} />
        {/* Optional numbered green dip markers */}
        {dots.map((ptIdx, n) => {
          const pt = points[ptIdx];
          if (!pt || pt[0] > p + 0.02) return null;
          return (
            <g key={ptIdx}>
              <circle
                cx={xy[ptIdx][0]}
                cy={xy[ptIdx][1]}
                r={30}
                fill={REF_COLORS.green}
                stroke={REF_COLORS.offwhite}
                strokeWidth={6}
              />
              <text
                x={xy[ptIdx][0]}
                y={xy[ptIdx][1] + 12}
                textAnchor="middle"
                fontFamily={REF_FONT}
                fontWeight={800}
                fontSize={36}
                fill={REF_COLORS.offwhite}
              >
                {n + 1}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
