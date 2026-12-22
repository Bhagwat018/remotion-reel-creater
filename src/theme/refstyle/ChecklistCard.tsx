import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface ChecklistRow {
  icon: "check" | "x";
  text: string;
  status?: string;
}

export interface ChecklistCardProps {
  rows: ChecklistRow[];
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

/** One big card, rows reveal one by one. Every row always shows icon + text (+ optional status pill). */
export const ChecklistCard: React.FC<ChecklistCardProps> = ({ rows, x = 0.5, y = 0.32, startSec, endSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 940,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 28,
        boxShadow: "0 22px 36px rgba(28, 40, 38, 0.24)",
        padding: "30px 34px",
        display: "flex",
        flexDirection: "column",
        gap: 20,
        zIndex: 18,
      }}
    >
      {rows.map((row, i) => {
        const rs = startSec + 0.25 + i * 0.7;
        const p = t >= rs ? popIn(frame, fps, rs, 0.38) : { scale: 0.9, opacity: 0 };
        const bad = row.icon === "x";
        const tone = bad ? REF_COLORS.red : REF_COLORS.green;
        return (
          <div
            key={i}
            style={{
              height: 130,
              display: "flex",
              alignItems: "center",
              gap: 24,
              backgroundColor: bad ? REF_COLORS.ppink : REF_COLORS.pgreen,
              borderRadius: 22,
              padding: "0 28px",
              transform: `scale(${p.scale})`,
              opacity: p.opacity,
            }}
          >
            <svg width={88} height={88} viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill={tone} />
              {bad ? (
                <path d="M33 33 L67 67 M67 33 L33 67" stroke={REF_COLORS.offwhite} strokeWidth="12" strokeLinecap="round" />
              ) : (
                <path d="M28 52 L43 67 L73 35" fill="none" stroke={REF_COLORS.offwhite} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
            <span style={{ flex: 1, fontFamily: REF_FONT, fontWeight: 800, fontSize: 46, color: tone, lineHeight: 1.1 }}>
              {row.text}
            </span>
            {row.status ? (
              <span
                style={{
                  backgroundColor: tone,
                  color: REF_COLORS.offwhite,
                  fontFamily: REF_FONT,
                  fontWeight: 800,
                  fontSize: 34,
                  padding: "8px 22px",
                  borderRadius: 14,
                }}
              >
                {row.status}
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
