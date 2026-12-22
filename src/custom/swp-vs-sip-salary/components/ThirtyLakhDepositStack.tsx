import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const ThirtyLakhDepositStack: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, settleScale, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const lakhs = useCountUp(elapsed, 0, 30, 22, 0);
  const barsLit = Math.round((lakhs / 30) * 6);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 676,
        padding: "42px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 18px 40px rgba(27, 28, 48, 0.08)",
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ width: 510, display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            alignSelf: "flex-start",
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: PALETTE.ultramarineSoft,
            color: PALETTE.ultramarine,
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 25,
          }}
        >
          TOTAL INVESTED CAPITAL
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: Math.min(TYPE_CEILING.heroNumMax, 90),
            lineHeight: 1.0,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          ₹{lakhs} LAKH
        </div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 30, color: PALETTE.inkMuted }}>
          ₹10,000 × 300 mahine = ₹30,00,000 aapki jeb se lage
        </div>
      </div>

      {/* 6-tier coin block pillar */}
      <svg width="350" height="520" viewBox="0 0 350 520">
        {Array.from({ length: 6 }).map((_, idx) => {
          const y = 420 - idx * 72;
          const active = idx < barsLit;
          const bob = active ? Math.sin(localFrame * 0.14 + idx) * 2.5 : 0;
          return (
            <g key={idx} transform={`translate(0, ${bob})`} opacity={active ? 1 : 0.22}>
              <rect
                x="35"
                y={y}
                width="280"
                height="56"
                rx="18"
                fill={active ? PALETTE.ultramarine : PALETTE.surfaceSubtle}
                stroke={PALETTE.ink}
                strokeWidth="3"
              />
              <text
                x="175"
                y={y + 37}
                textAnchor="middle"
                fill={active ? "#FFFFFF" : PALETTE.inkMuted}
                fontFamily={FONT_HEADING}
                fontWeight="800"
                fontSize="26"
              >
                + ₹5 LAKH
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
