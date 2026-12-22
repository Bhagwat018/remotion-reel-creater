import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const BjpStrengthCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const mpCount = useCountUpValue(elapsed, 0, 240, 24);
  const floatY = Math.sin(elapsed * 0.1) * 5;

  return (
    <div
      data-el="BjpStrengthCard"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.marigold}`,
          boxShadow: `8px 8px 0px ${PALETTE.borderDark}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 28,
          transform: `translateY(${floatY}px)`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span
            style={{
              alignSelf: "flex-start",
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.marigold,
              backgroundColor: PALETTE.marigoldSoft,
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            SARKAR KE APNE MP
          </span>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 62, fontWeight: 700, color: PALETTE.ink }}>
            BJP: Sirf {mpCount} MP
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
            Akele 353 tak pahunchna mumkin nahi tha
          </div>
        </div>

        <svg width="100" height="100" viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
          <circle cx="50" cy="50" r="44" fill={PALETTE.marigoldSoft} stroke={PALETTE.marigold} strokeWidth="4" />
          <text
            x="50"
            y="61"
            textAnchor="middle"
            fontFamily={FONT_HEADING}
            fontWeight="700"
            fontSize="36"
            fill={PALETTE.ink}
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {mpCount}
          </text>
        </svg>
      </div>

      {/* Lower TENSION Frame (held until ShortfallGapChart pops at f=280) */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.terracottaSoft,
          borderRadius: 30,
          border: `3.5px solid ${PALETTE.terracotta}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 18,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.terracotta }}>
          MATH PROBLEM
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: PALETTE.ink }}>
          353 Chahiye vs 240 Apne Paas
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Bina doosre dalon ke bill pass hona namumkin tha
        </div>
      </div>
    </div>
  );
};
