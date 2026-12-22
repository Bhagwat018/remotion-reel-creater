import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const Seats543Hemicycle: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const num = useCountUpValue(elapsed, 0, 543, 22);
  const lit = Math.round(interpolate(elapsed, [0, 26], [6, 48], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  const dots: Array<{ cx: number; cy: number; i: number }> = [];
  const rings = [
    { r: 125, c: 12 },
    { r: 165, c: 16 },
    { r: 205, c: 20 },
  ];
  let idx = 0;
  for (const ring of rings) {
    for (let i = 0; i < ring.c; i++) {
      const a = Math.PI + (Math.PI * (i + 0.5)) / ring.c;
      dots.push({ cx: 260 + Math.cos(a) * ring.r, cy: 255 + Math.sin(a) * ring.r, i: idx++ });
    }
  }

  return (
    <div
      data-el="Seats543Hemicycle"
      style={{
        position: "absolute",
        top: 235,
        left: 0,
        width: 984,
        height: 525,
        backgroundColor: PALETTE.surface,
        borderRadius: 32,
        border: `4px solid ${PALETTE.borderDark}`,
        boxShadow: `10px 10px 0px ${PALETTE.forest}`,
        padding: 40,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />

      <svg width="520" height="310" viewBox="0 0 520 310" style={{ flexShrink: 0 }}>
        {dots.map((d) => (
          <circle
            key={d.i}
            cx={d.cx}
            cy={d.cy}
            r={d.i < lit ? 8.5 : 6}
            fill={d.i < lit ? PALETTE.forest : PALETTE.border}
          />
        ))}
        <rect x="36" y="272" width="448" height="14" rx="7" fill={PALETTE.marigold} />
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.muted }}>
          AAJ KI SEATS
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 700, color: PALETTE.ink, fontVariantNumeric: "tabular-nums", lineHeight: 0.95 }}>
          {num}
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.forest }}>
          Total Elected Seats
        </div>
      </div>
    </div>
  );
};
