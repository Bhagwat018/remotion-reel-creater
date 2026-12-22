import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { exitFactor } from "./anim";
import { REF_COLORS, resolveFracX, resolveFracY } from "./tokens";

export interface CursorWaypoint {
  x: number;
  y: number;
  t?: number;
}

export interface CursorProps {
  path?: CursorWaypoint[];
  clickAt?: number;
  startSec: number;
  endSec: number;
}

export const Cursor: React.FC<CursorProps> = ({
  path = [
    { x: 0.78, y: 0.68, t: 0 },
    { x: 0.56, y: 0.60, t: 1.1 },
  ],
  clickAt,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec || path.length === 0) return null;

  const relT = t - startSec;
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const entranceOp = Math.min(Math.max(relT / 0.18, 0), 1);

  // Interpolate smoothly along cursor waypoints (points store t relative to startSec)
  const pts = path.map((p, idx) => ({
    x: resolveFracX(p.x),
    y: resolveFracY(p.y),
    t: p.t ?? idx * 1.0,
  }));

  let cx = pts[0].x;
  let cy = pts[0].y;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (relT >= a.t && relT <= b.t) {
      const span = Math.max(b.t - a.t, 0.05);
      const u = (relT - a.t) / span;
      const eased = 1 - Math.pow(1 - u, 3);
      cx = a.x + (b.x - a.x) * eased;
      cy = a.y + (b.y - a.y) * eased;
      break;
    } else if (relT > b.t) {
      cx = b.x;
      cy = b.y;
    }
  }

  const cTime = clickAt ?? startSec + 1.4;
  const dtClick = t - cTime;
  const clickScale =
    dtClick >= 0 && dtClick < 0.22 ? 1 - 0.18 * Math.sin((dtClick / 0.22) * Math.PI) : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: cx,
        top: cy,
        transform: `translate(-20%, -15%) scale(${clickScale * Math.max(ex, 0.01)})`,
        opacity: entranceOp * ex,
        filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.30))",
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <svg width={76} height={86} viewBox="0 0 64 72">
        <path
          d="M8 6 L56 36 L34 42 L45 64 L36 68 L25 46 L10 58 Z"
          fill={REF_COLORS.offwhite}
          stroke={REF_COLORS.ink}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
