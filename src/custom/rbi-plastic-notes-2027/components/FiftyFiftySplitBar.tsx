import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const FiftyFiftySplitBar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const w = interpolate(elapsed, [0, 20], [10, 50], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="FiftyFiftySplitBar"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 792,
        pointerEvents: "none",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="switch.wav" volume={0.14} />

      {/* Top Split Header (0..226) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 226,
          backgroundColor: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `8px 8px 0px ${PALETTE.ochre}`,
          padding: "28px 40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
            200 Crore Notes Ka Batwara
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.sapphire, backgroundColor: PALETTE.sapphireSoft, padding: "8px 18px", borderRadius: 999 }}>
            50% : 50%
          </span>
        </div>
        <div style={{ display: "flex", height: 40, borderRadius: 999, overflow: "hidden", border: `3px solid ${PALETTE.darkBorder}` }}>
          <div style={{ width: `${w}%`, backgroundColor: PALETTE.ochre, display: "flex", alignItems: "center", justifyContent: "center", color: PALETTE.card, fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700 }}>
            100 Cr (₹10)
          </div>
          <div style={{ flex: 1, backgroundColor: PALETTE.jade, display: "flex", alignItems: "center", justifyContent: "center", color: PALETTE.card, fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700 }}>
            100 Cr (₹20)
          </div>
        </div>
      </div>

      {/* Center Scale Fulcrum Pillar (250..792) leaving Left (0..404) & Right (580..984) for ₹10 & ₹20 vectors */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 422,
          width: 140,
          height: 542,
          backgroundColor: PALETTE.cardAlt,
          borderRadius: 28,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: "24px 14px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.sapphire }}>50%</div>
        <svg width="88" height="300" viewBox="0 0 88 300">
          <rect x="38" y="10" width="12" height="280" rx="6" fill={PALETTE.stoneBorder} />
          <circle cx="44" cy="150" r="30" fill={PALETTE.sapphire} stroke={PALETTE.darkBorder} strokeWidth="4" />
          <text x="44" y="159" textAnchor="middle" fill={PALETTE.card} fontFamily={FONT_HEADING} fontSize="24" fontWeight="800">EQ</text>
        </svg>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.jade }}>50%</div>
      </div>
    </div>
  );
};
