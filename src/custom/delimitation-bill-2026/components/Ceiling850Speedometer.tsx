import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const Ceiling850Speedometer: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const capVal = useCountUpValue(elapsed, 550, 850, 24);
  const needleDeg = interpolate(elapsed, [0, 24], [-65, 76], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hover = Math.sin(elapsed * 0.2) * 2;

  return (
    <div
      data-el="Ceiling850Speedometer"
      style={{
        position: "absolute",
        top: 205,
        left: 0,
        width: 984,
        height: 530,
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
        gap: 28,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <svg width="420" height="360" viewBox="0 0 420 360" style={{ flexShrink: 0 }}>
        <path d="M 55 270 A 155 155 0 1 1 365 270" fill="none" stroke={PALETTE.bgAlt} strokeWidth="34" strokeLinecap="round" />
        <path d="M 55 270 A 155 155 0 1 1 348 160" fill="none" stroke={PALETTE.forest} strokeWidth="34" strokeLinecap="round" />
        <g transform={`translate(210, 225) rotate(${needleDeg + hover})`}>
          <polygon points="-10,14 10,14 3,-135 -3,-135" fill={PALETTE.terracotta} />
          <circle cx="0" cy="0" r="20" fill={PALETTE.ink} />
          <circle cx="0" cy="0" r="9" fill={PALETTE.surface} />
        </g>
        <text x="72" y="325" fontFamily={FONT_BODY} fontWeight="700" fontSize="26" fill={PALETTE.muted}>
          550 OLD
        </text>
        <text x="348" y="325" textAnchor="end" fontFamily={FONT_BODY} fontWeight="700" fontSize="26" fill={PALETTE.forest}>
          850 CAP
        </text>
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest }}>
          MAX CEILING
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 94, fontWeight: 700, color: PALETTE.ink, fontVariantNumeric: "tabular-nums", lineHeight: 0.95 }}>
          {capVal}
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
          Pehle cap 550 tha, ab limit 850 tak jayegi
        </div>
      </div>
    </div>
  );
};
