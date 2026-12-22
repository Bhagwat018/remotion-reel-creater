import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const Target353DialGauge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const count = useCountUpValue(elapsed, 0, 353, 24);
  const sweepDeg = interpolate(elapsed, [0, 24], [-115, 65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const microTick = Math.sin(elapsed * 0.25) * 2.5;

  return (
    <div
      data-el="Target353DialGauge"
      style={{
        position: "absolute",
        top: 255,
        left: 48,
        width: 888,
        height: 460,
        backgroundColor: PALETTE.surface,
        borderRadius: 32,
        border: `4px solid ${PALETTE.borderDark}`,
        boxShadow: `10px 10px 0px ${PALETTE.marigold}`,
        padding: 40,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />

      <svg width="390" height="320" viewBox="0 0 390 320" style={{ flexShrink: 0 }}>
        <path
          d="M 55 245 A 145 145 0 1 1 335 245"
          fill="none"
          stroke={PALETTE.bgAlt}
          strokeWidth="30"
          strokeLinecap="round"
        />
        <path
          d="M 55 245 A 145 145 0 1 1 312 135"
          fill="none"
          stroke={PALETTE.marigold}
          strokeWidth="30"
          strokeLinecap="round"
        />
        <g transform={`translate(195, 200) rotate(${sweepDeg + microTick})`}>
          <polygon points="-8,12 8,12 2,-125 -2,-125" fill={PALETTE.terracotta} />
          <circle cx="0" cy="0" r="18" fill={PALETTE.ink} />
          <circle cx="0" cy="0" r="8" fill={PALETTE.surface} />
        </g>
        <text x="195" y="295" textAnchor="middle" fontFamily={FONT_BODY} fontWeight="700" fontSize="26" fill={PALETTE.muted}>
          2/3 PASS MARK
        </text>
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.marigold }}>
          REQUIRED VOTES
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 92,
            fontWeight: 700,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 0.95,
          }}
        >
          {count}
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
          353 vote ke bina bill fail maana jata hai
        </div>
      </div>
    </div>
  );
};
