import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useTickerNumber, useWordCue } from "../motion";

export const Note200CroreCounter: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const count = useTickerNumber(elapsed, 0, 200, 28);
  const barH = interpolate(elapsed, [0, 28], [20, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="Note200CroreCounter"
      style={{
        position: "absolute",
        top: 250,
        left: 434,
        width: 550,
        height: 542,
        backgroundColor: PALETTE.card,
        borderRadius: 30,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `10px 10px 0px ${PALETTE.jade}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="ding.mp3" volume={0.16} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade }}>
          APPROVED TRIAL SCALE
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 92,
            fontWeight: 800,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1.0,
            marginTop: 10,
          }}
        >
          {count} CRORE
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>
          2 Billion Plastic Banknotes
        </div>
      </div>

      {/* Rising Vault Stack Bars */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 190, padding: "16px 24px", backgroundColor: PALETTE.jadeSoft, borderRadius: 22, border: `3px solid ${PALETTE.jade}` }}>
        {[0.38, 0.56, 0.78, 1.0].map((ratio, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              height: `${Math.round(barH * ratio)}%`,
              backgroundColor: idx === 3 ? PALETTE.jade : PALETTE.sapphire,
              borderRadius: 12,
              border: `2px solid ${PALETTE.darkBorder}`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
