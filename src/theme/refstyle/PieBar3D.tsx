import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface PieBarSlice {
  label: string;
  value: number;
  color?: string;
}

export interface PieBar3DProps {
  data: PieBarSlice[];
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const PieBar3D: React.FC<PieBar3DProps> = ({
  data,
  x = 0.5,
  y = 0.36,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec || !data || data.length === 0) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const grow = Math.min(Math.max((t - startSec) / 0.9, 0), 1);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 860,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 22,
        padding: "36px 44px",
        boxShadow: "0 20px 32px rgba(28, 40, 38, 0.22)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-around",
        gap: 28,
        height: 410,
        zIndex: 18,
      }}
    >
      {data.map((slice, idx) => {
        const barH = Math.max(36, Math.round((slice.value / maxVal) * 230 * grow));
        const fill = resolveRefColor(slice.color, idx === 0 ? REF_COLORS.navy : REF_COLORS.orange);
        return (
          <div
            key={idx}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                fontFamily: REF_FONT,
                fontWeight: 800,
                fontSize: 40,
                color: fill,
              }}
            >
              {`${Math.round(slice.value * grow)}%`}
            </div>
            <div
              style={{
                width: "75%",
                height: barH,
                backgroundColor: fill,
                borderRadius: "14px 14px 6px 6px",
                boxShadow: "8px 0 0 rgba(28,40,38,0.18)",
              }}
            />
            <div
              style={{
                fontFamily: REF_FONT,
                fontWeight: 700,
                fontSize: 36,
                color: REF_COLORS.ink,
                textAlign: "center",
              }}
            >
              {slice.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
