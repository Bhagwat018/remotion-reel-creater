import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const HemicycleSeatArc: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const activeDots = Math.round(
    interpolate(elapsed, [0, 30], [6, 36], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const dots: Array<{ cx: number; cy: number; idx: number }> = [];
  const rows = [
    { r: 78, count: 9 },
    { r: 108, count: 12 },
    { r: 138, count: 15 },
  ];
  let k = 0;
  for (const row of rows) {
    for (let i = 0; i < row.count; i++) {
      const ang = Math.PI + (Math.PI * (i + 0.5)) / row.count;
      dots.push({
        cx: 175 + Math.cos(ang) * row.r,
        cy: 168 + Math.sin(ang) * row.r,
        idx: k++,
      });
    }
  }

  return (
    <div
      data-el="HemicycleSeatArc"
      style={{
        position: "absolute",
        top: 506,
        left: 0,
        width: 984,
        height: 245,
        backgroundColor: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.forest}`,
        boxShadow: "0 14px 34px rgba(10,123,86,0.18)",
        padding: "24px 40px",
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <svg width="350" height="190" viewBox="0 0 350 190" style={{ flexShrink: 0 }}>
        {dots.map((d) => {
          const lit = d.idx < activeDots;
          return (
            <circle
              key={d.idx}
              cx={d.cx}
              cy={d.cy}
              r={lit ? 7.5 : 5.5}
              fill={lit ? (d.idx >= 24 ? PALETTE.terracotta : PALETTE.forest) : PALETTE.border}
            />
          );
        })}
        <rect x="24" y="176" width="302" height="10" rx="5" fill={PALETTE.marigold} />
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.forest }}>
          PARLIAMENT EXPANSION
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: PALETTE.ink }}>
          543 → 816 Seats
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Chunaav seaton mein bada badlav
        </div>
      </div>
    </div>
  );
};
