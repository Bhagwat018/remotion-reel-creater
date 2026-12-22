import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const DAYS = [1, 2, 3, 4, 5, 6, 7];

export const DecWeek1CalendarBar: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 96);
  if (!visible) return null;

  const activeCount = Math.min(7, Math.floor(interpolate(elapsed, [0, 32], [1, 7.9], { extrapolateRight: "clamp" })));

  return (
    <div
      data-el="DecWeek1CalendarBar"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "28px 40px",
        borderRadius: 28,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 10px 26px rgba(18, 23, 42, 0.08)",
        transform: `translateY(${interpolate(spr, [0, 1], [-28, 0])}px) scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="page-turn.wav" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
          DECEMBER WEEK 1
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.indigo }}>
          1 – 7 DEC 2026
        </span>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        {DAYS.map((d, idx) => {
          const lit = idx < activeCount;
          return (
            <div
              key={d}
              style={{
                flex: 1,
                height: 72,
                borderRadius: 16,
                backgroundColor: lit ? PALETTE.indigo : PALETTE.bgSand,
                border: `2.5px solid ${lit ? PALETTE.indigo : PALETTE.border}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                transform: lit ? "translateY(-3px)" : "none",
              }}
            >
              <span style={{ fontFamily: FONT_HEADING, fontSize: 30, fontWeight: 800, color: lit ? "#FFFFFF" : PALETTE.inkMuted, fontVariantNumeric: "tabular-nums" }}>
                {d}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
