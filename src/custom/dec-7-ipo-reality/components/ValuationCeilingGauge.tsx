import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const ValuationCeilingGauge: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 957);
  if (!visible) return null;

  const angle = interpolate(elapsed, [0, 24], [-72, 72], { extrapolateRight: "clamp" }) + Math.sin(elapsed * 0.25) * 2.5;

  return (
    <div
      data-el="ValuationCeilingGauge"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "36px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />
      <svg width="240" height="146" viewBox="0 0 240 146" style={{ flexShrink: 0 }}>
        <path d="M 24 126 A 96 96 0 0 1 216 126" fill="none" stroke={PALETTE.bgSand} strokeWidth="22" strokeLinecap="round" />
        <path d="M 140 34 A 96 96 0 0 1 216 126" fill="none" stroke={PALETTE.vermilion} strokeWidth="22" strokeLinecap="round" />
        <g transform={`translate(120, 126) rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="-82" stroke={PALETTE.ink} strokeWidth="7" strokeLinecap="round" />
          <circle cx="0" cy="0" r="12" fill={PALETTE.vermilion} />
        </g>
      </svg>

      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.vermilion }}>
          AHA REASON // VALUATION
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.12 }}>
          PEHLE SE MEHNGA (₹172)
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
          Near-term earnings already priced in
        </div>
      </div>
    </div>
  );
};
